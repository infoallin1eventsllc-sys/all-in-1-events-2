// Intake — public webhook that captures a lead into the CRM, logs the activity,
// and enqueues a follow-up. Accepts either a flat contact shape
//   { name, email, phone, message, source }
// or the Meridian website's booking envelope
//   { type: "appointment", payload: { clientName, clientEmail, clientPhone,
//     companyName, serviceType, serviceTitle, preferredDate, preferredTimeSlot,
//     budgetRange, notes, ... } }
//
// verify_jwt MUST stay false. The website's booking form posts here from a
// visitor's browser with no Supabase session, so requiring a JWT does not add
// security, it just breaks the form — as it did for two and a half minutes on
// 16 Sep when a redeploy silently defaulted it back to true. A shared secret in
// the `x-webhook-secret` header is honoured when WEBHOOK_SECRET is set, but
// that cannot be the whole defence either: a secret a browser can send is a
// secret in the shipped bundle. So the real protection is below — a per-address
// rate limit, a hard daily ceiling on outbound acknowledgements, and length
// caps on every field.
//
// Why this matters more than a messy CRM: a confirmation email goes to whatever
// address the caller supplies, from Meridian's authenticated sending domain.
// Left open, this endpoint is a way to send mail as Meridian to strangers. The
// cost of that is not a few junk contacts, it is the sending reputation of
// meridianinterface.com and a suspended SendGrid account. Verified open on
// 16 Sep 2026 with a single unauthenticated POST.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { serviceClient } from "../_shared/supabase.ts";
import { json, corsHeaders } from "../_shared/cors.ts";
import { sendEmail } from "../_shared/email.ts";
import { withSignature } from "../_shared/signature.ts";
import { allow, callerKey } from "../_shared/ratelimit.ts";

/* ------------------------------------------------------------ the limits --
   Both of these are tunable from `settings` rather than compiled in, the same
   way planner_budget is, because the day one of them bites is the day a real
   client cannot reach the studio — and waiting on a redeploy to fix that is
   the wrong shape of problem. One UPDATE, no deploy:

     update settings set value = '{"per_ip_per_hour": 5, "acks_per_day": 200}'::jsonb
      where key = 'intake_limits';

   PER-ADDRESS, PER HOUR. A real person enquires once; five is already
   generous. It only bites when several people share one connection — an
   office, or a stand at an event — which is exactly when to raise it
   temporarily and put it back afterwards.

   ACKNOWLEDGEMENTS PER DAY, WHOLE SITE. The per-address limit stops one
   machine; this is the ceiling a thousand of them still cannot cross, and it
   is the difference between a bad afternoon and a burned sending domain.

   The default was 60, which fifty saved lists in one day would have very
   nearly exhausted — Otis asked exactly that question on 17 Sep. Now 200:
   comfortably past any real day this studio will have for a long time, and
   still a hard stop on abuse.

   Note the ceiling above this one: the email provider's own daily allowance.
   If SendGrid's plan is lower than this number, SendGrid becomes the real
   limit. That fails safely — the lead is still saved and the error is logged,
   the client just does not get the acknowledgement — but it is the first
   thing to check if acknowledgements stop while this cap says there is room. */
const DEFAULT_PER_IP_PER_HOUR = 5;
const DEFAULT_ACKS_PER_DAY = 200;

async function intakeLimits(sb: ReturnType<typeof serviceClient>): Promise<{
  perIpPerHour: number;
  acksPerDay: number;
}> {
  const { data } = await sb.from("settings").select("value").eq("key", "intake_limits").maybeSingle();
  const v = (data?.value ?? {}) as { per_ip_per_hour?: unknown; acks_per_day?: unknown };
  const ip = Number(v.per_ip_per_hour);
  const acks = Number(v.acks_per_day);
  return {
    // A nonsense or missing value falls back to the default rather than to
    // zero, which would lock the form shut on a typo.
    perIpPerHour: Number.isFinite(ip) && ip > 0 ? ip : DEFAULT_PER_IP_PER_HOUR,
    acksPerDay: Number.isFinite(acks) && acks >= 0 ? acks : DEFAULT_ACKS_PER_DAY,
  };
}

/** Longest accepted value per field, in characters. */
const CAP = { name: 120, email: 254, phone: 40, company: 160, message: 4000 } as const;

/** Trim, drop control characters, and cut to length. Never throws. */
const cap = (v: unknown, n: number): string =>
  String(v ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, n);

/** Shape check only — deliverability is SendGrid's problem, not ours. */
const looksLikeEmail = (v: string) => /^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(v);

/** Largest request body accepted. A real booking is about 2 KB. */
const MAX_BODY_BYTES = 32 * 1024;

/** Acknowledgements one address can receive in a day, whoever asks for them. */
const ACKS_PER_ADDRESS_PER_DAY = 2;

/* ------------------------------------------------- what reaches the email --
   The acknowledgement goes to whatever address the caller typed, from
   Meridian's own domain. Until 22 Oct its subject and body carried the
   caller's preferredDate and preferredTimeSlot verbatim, so anyone could
   write their own sentence into mail sent as Meridian, to anyone. Now the only
   caller-supplied pieces that reach it are these three, each checked against
   the exact shape the booking form produces; anything else is left out of the
   email (it is still kept on the booking for the owner to read). */

/** A real calendar date in the form's YYYY-MM-DD, or null. */
function bookingDate(v: unknown): string | null {
  const s = String(v ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s ? s : null;
}

/** "10:00 AM - 11:00 AM EST" or "To be arranged", as the form sends; else null. */
function bookingSlot(v: unknown): string | null {
  const s = String(v ?? "").trim();
  return s === "To be arranged" || /^\d{2}:\d{2} (AM|PM) - \d{2}:\d{2} (AM|PM) [A-Z]{2,4}$/.test(s) ? s : null;
}

/** First name for the greeting: one word of letters, apostrophes, hyphens. */
function greetingName(fullName: string | null): string {
  const w = String(fullName ?? "").trim().split(/\s+/)[0] ?? "";
  return /^\p{L}[\p{L}'\u2019-]{0,39}$/u.test(w) ? w : "there";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "POST only" }, 405);

  const secret = Deno.env.get("WEBHOOK_SECRET");
  const presentedSecret = secret && req.headers.get("x-webhook-secret") === secret;
  if (secret && !presentedSecret) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  // A caller holding the shared secret is a trusted server-to-server sender and
  // is not throttled. Everyone else — which includes the site's own form — is.
  const sbGate = serviceClient();
  const limits = await intakeLimits(sbGate);
  if (!presentedSecret) {
    // `allow` fails closed on a database error, which is the behaviour this
    // endpoint wants: an enquiry lost to a blip is recoverable, an unthrottled
    // mail relay is not.
    if (!(await allow(sbGate, await callerKey(req, "intake"), limits.perIpPerHour))) {
      return json({
        ok: false,
        error: "too_many_requests",
        message: "We already have a request from you. Email otis@meridianinterface.com if it is urgent.",
      }, 429);
    }
  }

  // Bounded before it is read. A caller otherwise chooses how much memory one
  // request takes, before any of the field caps below get a say.
  if (Number(req.headers.get("content-length") ?? "0") > MAX_BODY_BYTES) {
    return json({ ok: false, error: "request too large" }, 413);
  }
  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json({ ok: false, error: "request too large" }, 413);
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, error: "invalid JSON" }, 400);
  }
  // `null`, a number or an array is valid JSON and used to crash the lines
  // below with a 500.
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return json({ ok: false, error: "expected a JSON object" }, 400);
  }

  // Unwrap the { type, payload } envelope the site uses; else treat as flat.
  const isEnvelope = !!raw && typeof raw === "object" && "payload" in raw && typeof raw.payload === "object";
  const p = (isEnvelope ? raw.payload : raw) as Record<string, unknown>;
  if (!p || Array.isArray(p)) return json({ ok: false, error: "expected a JSON object" }, 400);
  const kind = String((raw.type ?? "") as string);
  const isAppointment = kind === "appointment";
  // The website's "Get a quote" form (21 Dec 2026; it was "Get free samples"
  // before) posts through the same booking envelope with serviceTitle
  // "Quote request: ...". It books no call, so it carries no date or time, and
  // its acknowledgement says so. "Free samples: ..." is still recognised for a
  // page left open from before the change.
  const formTitle = String((p as Record<string, unknown>).serviceTitle ?? "");
  const isQuote = isAppointment && /^quote request\b/i.test(formTitle);
  const isSamples = isAppointment && /^free samples\b/i.test(formTitle);
  const noCall = isQuote || isSamples;

  // Every field is capped before it reaches the database or an email body.
  // Without this an unauthenticated caller chooses how many megabytes of text
  // get stored per request, and what gets pasted into a message sent from
  // Meridian's domain.
  const emailRaw = cap(p.email ?? p.clientEmail ?? "", CAP.email).toLowerCase();
  const email = emailRaw && looksLikeEmail(emailRaw) ? emailRaw : null;
  if (emailRaw && !email) return json({ ok: false, error: "that email address is not valid" }, 400);
  const fullName = cap(p.name ?? p.full_name ?? p.clientName ?? "", CAP.name) || null;
  const phone = cap(p.phone ?? p.clientPhone ?? "", CAP.phone) || null;
  const company = cap(p.company ?? p.companyName ?? "", CAP.company) || null;
  const source = cap(p.source ?? (isAppointment ? "meridian-website:booking" : "meridian-website"), 120);

  // Build a readable message. For bookings, summarise the request.
  const preferredDate = noCall ? null : bookingDate(p.preferredDate);
  const preferredSlot = noCall ? null : bookingSlot(p.preferredTimeSlot);
  let message = cap(p.message ?? p.details ?? p.notes ?? "", CAP.message) || null;
  if (isAppointment) {
    const parts = [
      cap(p.serviceTitle ?? p.serviceType ?? "", 120),
      preferredDate ? `on ${preferredDate}` : null,
      preferredSlot,
      // "Not discussed" is the honest default now that no budget is asked for
      // at booking; printing it back adds a line that says nothing.
      p.budgetRange && !/^not discussed$/i.test(String(p.budgetRange).trim())
        ? `budget ${cap(p.budgetRange, 60)}`
        : null,
    ].filter(Boolean).join(" · ");
    const notes = cap(p.notes ?? "", CAP.message);
    // A quote request's title already starts "Quote request:", so it needs no label.
    const label = isQuote ? "" : isSamples ? "Free samples request: " : "Booking request: ";
    message = [`${label}${parts}`, notes ? `Notes: ${notes}` : null].filter(Boolean).join(" — ");
  }

  if (!email && !phone) return json({ ok: false, error: "email or phone required" }, 400);

  // The same client the rate-limit gate above already opened; one connection,
  // not two, and the name the rest of this function expects.
  const sb = sbGate;

  // `raw` is the caller's entire request body, kept so an odd submission can be
  // read back later. Bounded here for the same reason every other field is: it
  // is attacker-chosen and it goes straight into a row.
  const rawKept = (() => {
    try {
      const text = JSON.stringify(raw);
      return text.length <= 8000 ? raw : { truncated: true, bytes: text.length, head: text.slice(0, 8000) };
    } catch {
      return { unserialisable: true };
    }
  })();

  // Match on email when present; otherwise insert a fresh contact.
  let contactId: string | undefined;
  let existing: {
    id: string; full_name: string | null; phone: string | null; company: string | null;
    meta: Record<string, unknown> | null;
  } | null = null;
  if (email) {
    const { data } = await sb.from("contacts").select("id, full_name, phone, company, meta")
      .eq("email", email).maybeSingle();
    existing = data;
    contactId = data?.id;
  }

  // What this submission says that differs from the record, kept on the
  // activity so the owner can see it. Nothing on the record is replaced.
  const differs: Record<string, string> = {};

  if (!contactId) {
    // Marketing email and texts are opt-in: only an explicit `true` from the
    // form counts. A booking used to sign everyone with an email address up
    // (`consent_email ?? !!email`), which is not consent (22 Oct review). A
    // reply to the person's own enquiry does not need it; 0045 allows that.
    const optInEmail = p.consent_email === true;
    const optInSms = p.consent_sms === true;
    const { data, error } = await sb.from("contacts").insert({
      full_name: fullName, email, phone, company, source,
      lifecycle_stage: "lead",
      consent_email: optInEmail,
      consent_sms: optInSms,
      meta: {
        message, raw: rawKept,
        ...(optInEmail || optInSms
          ? { consent_recorded: { email: optInEmail, sms: optInSms, at: new Date().toISOString(), via: source } }
          : {}),
      },
    }).select("id").single();
    if (error) {
      console.error("contact insert failed:", error.message);
      return json({ ok: false, error: "We could not save that just now. Please try again, or email otis@meridianinterface.com." }, 500);
    }
    contactId = data.id;
  } else if (existing) {
    // A public form keyed on an email address cannot prove who is typing.
    // Until 22 Oct anyone who knew a client's address could replace that
    // client's name, phone and company, and wipe everything else in meta
    // (including an SMS opt-out). Now: blanks are filled, nothing is
    // overwritten, consent is left alone, and meta is merged, not replaced.
    // The latest submission is still kept as meta.message / meta.raw, which
    // the booking alert and the saved-list reply read.
    const fill: Record<string, unknown> = {};
    const compare = { full_name: fullName, phone, company } as const;
    for (const [k, v] of Object.entries(compare)) {
      const onFile = existing[k as keyof typeof compare];
      if (!v) continue;
      if (!onFile) fill[k] = v;
      else if (onFile !== v) differs[k] = v;
    }
    const { error: updErr } = await sb.from("contacts").update({
      ...fill,
      meta: { ...(existing.meta ?? {}), message, raw: rawKept },
    }).eq("id", contactId);
    if (updErr) console.error("contact update failed:", updErr.message);
  }

  await sb.from("activities").insert({
    contact_id: contactId, type: isAppointment ? "booking" : "note", direction: "inbound",
    subject: isQuote ? "New quote request" : isSamples ? "New free samples request" : isAppointment ? "New booking request" : "New inquiry", body: message,
    meta: {
      source,
      ...(existing ? { returning_contact: true } : {}),
      ...(Object.keys(differs).length ? { submitted_details_differ: differs } : {}),
    },
  });

  // For a booking, also open a deal in the pipeline.
  let dealId: string | undefined;
  if (isAppointment) {
    const amount = parseBudget(String(p.budgetRange ?? ""));
    // An empty string is not a date. The saved-list flow has no preferred
    // date and was sending "", which Postgres rejects outright — and because
    // the error below was not checked, the whole deal insert failed in
    // silence. The client got a confirmation, the contact and activity were
    // written, and the studio simply never got the pipeline entry. Blank
    // means null.
    // Anything that is not a real date is null too (22 Oct), and every text
    // field is capped like the contact fields above.
    const eventDate = preferredDate;
    const { data: deal, error: dealErr } = await sb.from("deals").insert({
      contact_id: contactId,
      title: cap(p.serviceTitle ?? p.serviceType ?? "", 120) || "Design project",
      stage: "quoted",
      amount,
      event_date: eventDate,
      details: {
        service_type: cap(p.serviceType ?? "", 120) || null,
        time_slot: preferredSlot,
        budget_range: cap(p.budgetRange ?? "", 60) || null,
        appointment_id: cap(p.id ?? "", 80) || null,
      },
    }).select("id").single();
    // Never silent again. The booking itself is already saved, so this must
    // not fail the request — but a lost deal is a lost job, and it belongs in
    // the log where the System Health panel can find it.
    if (dealErr) console.error("deal insert failed:", dealErr.message);
    dealId = deal?.id;
  }

  // Tell them we got it, now.
  //
  // The follow-up below is written by the agent and waits for the owner to
  // approve it, which is right for a considered reply and wrong for an
  // acknowledgement: someone who books at 11pm should not sit in silence until
  // morning wondering whether the form worked. This is a fixed template, not
  // model output — it needs no approval because it promises nothing and says
  // only what is already true.
  //
  // It never fails the booking. The lead is already saved by this point, and a
  // mail provider being down is not a reason to tell a client their booking
  // did not go through.
  if (email) {
    try {
      const recent = new Date(Date.now() - 10 * 60_000).toISOString();
      const dayAgo = new Date(Date.now() - 24 * 60 * 60_000).toISOString();
      const [toThisAddress, toThisAddressToday, toEveryoneToday] = await Promise.all([
        sb.from("messages").select("id", { count: "exact", head: true })
          .eq("contact_id", contactId).eq("meta->>reason", "booking_confirmation").gte("created_at", recent),
        // Per address, not per contact: a fake booking chooses the recipient,
        // so one inbox must not be able to collect a stream of these.
        sb.from("messages").select("id", { count: "exact", head: true })
          .eq("to_addr", email).eq("meta->>reason", "booking_confirmation").gte("created_at", dayAgo),
        // A ceiling the whole site shares, not just this caller. The
        // per-address limit above stops one machine; this stops a thousand of
        // them, and it is the difference between a bad afternoon and a
        // burned sending domain.
        sb.from("messages").select("id", { count: "exact", head: true })
          .eq("meta->>reason", "booking_confirmation").gte("created_at", dayAgo),
      ]);
      const underDailyCap = (toEveryoneToday.count ?? 0) < limits.acksPerDay;

      // A double-submitted form should not send two confirmations. Every count
      // must have been read: a failed count is not a zero.
      const countsRead = !toThisAddress.error && !toThisAddressToday.error && !toEveryoneToday.error;
      const due = countsRead && !toThisAddress.count &&
        (toThisAddressToday.count ?? 0) < ACKS_PER_ADDRESS_PER_DAY && underDailyCap &&
        // The counts above are read and then written, so a parallel burst
        // could all read "room left". This slot is taken atomically, which
        // makes the daily cap hold whatever the timing.
        await allow(sb, "intake-acks", limits.acksPerDay, "1 day");

      if (due) {
        const profile = await sb.from("settings").select("value").eq("key", "business_profile").maybeSingle();
        const studio = String((profile.data?.value as { name?: string } | null)?.name ?? "Meridian Interface");
        const website = String((profile.data?.value as { website?: string } | null)?.website ?? "");

        const first = greetingName(fullName);
        const when = isAppointment && preferredDate
          ? `${preferredDate}${preferredSlot && preferredSlot !== "To be arranged" ? ` at ${preferredSlot}` : ""}`
          : "";

        const subject = isQuote
          ? "We have your quote request"
          : isSamples
          ? "We have your free samples request"
          : isAppointment
          ? `We have your booking request${when ? ` for ${when}` : ""}`
          : "We have your message";

        const bodyText = [
          `Hi ${first},`,
          "",
          isQuote
            ? `Thanks for asking ${studio} for a quote. We have your request and it is in front of us now.`
            : isSamples
            ? `Thanks for asking ${studio} for free samples. We have your request and it is in front of us now.`
            : isAppointment
            ? `Thanks for booking with ${studio}. We have your request${when ? ` for ${when}` : ""} and it is in front of us now.`
            : `Thanks for getting in touch with ${studio}. Your message is in front of us now.`,
          "",
          isQuote
            ? "This is an automatic acknowledgement so you know the form worked. We will look at what you asked for and email your written quote. That email comes from a person, not this message, and nothing is owed until you agree to it."
            : isSamples
            ? "This is an automatic acknowledgement so you know the form worked. We will look at your business and email you your samples. That email comes from a person, not this message, and there is no cost or obligation."
            : isAppointment
            ? "This is an automatic acknowledgement so you know the form worked. A person will confirm the time with you and answer anything you asked. That reply comes from a human, not this message."
            : "This is an automatic acknowledgement so you know the form worked. A person will read it and reply.",
          "",
          website ? `In the meantime you can see the work, and try the demos, at ${website}.` : "",
          "",
          isQuote
            ? "Your written quote lists every item and what it is for. Rather talk it through? Call 281-882-9198."
            : isSamples
            ? "If you like what you see, the reply after that includes an itemised quote showing what each line is for."
            : "If you asked about a particular piece of work, the reply will include an itemised quote showing what each line is for.",
          "",
          studio,
        ].filter((line) => line !== null).join("\n");
        // Every client email ends with Otis's card: one tap to call, book or
        // save his contact. The card is the first thing a new client gets.
        const body = withSignature(bodyText);

        // Recorded BEFORE it is sent (22 Oct). It used to be sent and then
        // recorded, with the insert's result unchecked: a refused insert meant
        // an email nobody could see, and the caps above, which count these
        // rows, never counted it. No row, no send.
        const { data: ack, error: ackErr } = await sb.from("messages").insert({
          contact_id: contactId,
          channel: "email",
          direction: "outbound",
          to_addr: email,
          subject,
          body,
          status: "draft",
          meta: { reason: "booking_confirmation", automatic: true, sending: true },
        }).select("id").single();

        if (ackErr || !ack) {
          console.error("booking confirmation not recorded, so not sent:", ackErr?.message ?? "no row");
        } else {
          const res = await sendEmail({ to: email, subject, body });
          const sent = res.ok && !res.mocked;
          // Honest either way: `sent` only when a provider took it, `failed`
          // when one refused it, and a draft that says why when none is set.
          const { error: updErr } = await sb.from("messages").update({
            status: sent ? "sent" : res.mocked ? "draft" : "failed",
            sent_at: sent ? new Date().toISOString() : null,
            provider: res.provider ?? null,
            provider_id: res.providerId ?? null,
            error: sent || res.mocked ? null : (res.error ?? "send failed"),
            meta: {
              reason: "booking_confirmation",
              mocked: res.mocked,
              automatic: true,
              ...(res.mocked
                ? { not_connected: "no email provider connected — set RESEND_API_KEY" }
                : {}),
              ...(res.error ? { error: res.error } : {}),
            },
          }).eq("id", ack.id);
          if (updErr) console.error("booking confirmation status not saved:", updErr.message);
        }
      }
    } catch (err) {
      // Logged, never raised: the booking is already safe.
      console.error("booking confirmation failed:", err instanceof Error ? err.message : String(err));
    }
  }

  // Queue a follow-up (deduped so repeat submissions don't stack). Each one
  // is a Claude call, so 0045 also caps how many a day can be queued, in the
  // database, where the orchestrator's follow-ups meet the same cap.
  await sb.from("tasks").upsert(
    { type: "follow_up_lead", payload: { contact_id: contactId }, priority: 50, dedupe_key: `follow_up_lead:${contactId}` },
    { onConflict: "dedupe_key", ignoreDuplicates: true },
  );

  return json({ ok: true, contact_id: contactId, deal_id: dealId ?? null });
});

// Parse the low end of a budget range like "$3,000 - $5,000" -> 3000.
function parseBudget(s: string): number | null {
  const m = s.replace(/,/g, "").match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}
