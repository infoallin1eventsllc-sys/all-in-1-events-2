---
name: meridian-daily-outreach
description: Run Meridian Interface's daily outreach machine. Use when a scheduled task says "morning run", "hourly run" or "Friday numbers", or when Otis asks to run, check, fix or change the daily outreach, the daily page, today's businesses, Send/Fix/Skip, the Facebook and Instagram list (it replaced the call list) or replies. Finds 5 new local businesses with an email address each workday, gives each one of the finished Meridian ads that fits it (from 1 January 2027; samples ended 21 Dec 2026), puts the approved email in Otis's inbox, and sends to a business only after his Send tap on the daily page.
---

# Daily outreach run

Otis (3 Dec 2026): "everything you can do on your own, all I need to do is come in for the approval."
His only job is one tap per business on the daily page: **Send**, **Fix** (with a note) or **Skip**.
Plan and checklist: `system/daily-outreach/PLAN.md`. Standing rules: `CLAUDE.md` (they win over anything here).

## Where things live
- **Daily page** (private to Otis): https://claude.ai/artifact/4neynfkms4r9wk59eXXKjV
  Read it first (`Artifact` action read) so later writes are allowed. Its database (`ArtifactData`):
  - `meta/status`: `message` (one plain line shown at the top), `credits_month` ("YYYY-MM"),
    `credits_used`, `credits_cap` (1200), `address_ok`, `updated_at`, `last_run`.
  - `meta/songs`: song name -> asset id. Each asset is an MP4 with a black picture:
    `Artifact read path=<id> out_dir=$W/assets`, then `ffmpeg -i <id>.mp4 -vn -c:a copy $W/music/<name>.m4a`.
    `videos.sh` takes `.m4a` (`MUSIC_DIR=$W/music`).
  - `leads/<slug>`: one per business. Fields: `name trade city email phone domain site
    found_at stage findings[] videos{site,ad,card} thumbs{site,ad,card} play{site,ad,card} email_pkg{...} copy_sent_at
    decision note decided_at sent_at thread_id reply_at reply_summary followup_at fix_count`.
    Follow-ups add: `followup_pkg{to,subject,html_asset,html_sha256,body_asset,body_sha256,
    inline_pictures_in_order,diagnostic}` (same shape as `email_pkg`), `followup_due_at`,
    `followup_copy_message_id`, and after his Send `followup_sent_at`, `followup_thread_id`.
- Prospect data never goes in git (the repository is public). Work in a scratch folder `$W`.
- The kit: `.claude/skills/meridian-prospect-samples` (build, check, videos) and
  `.claude/skills/meridian-client-email` (email, pictures, diagnostic). Follow both skills.

## Stages
`building` (found, samples in progress) -> `waiting` (copy in Otis's inbox, buttons on the page) -> his tap sets `decision`:
`send` -> `sent` | `fix` -> rebuilt, new copy, back to `waiting` with `decision` removed | `skip`.
After `sent`: `replied` | `optout` (said no thanks: never contact again) | 7 days quiet ->
follow-up built, `followup_ready` -> his Send -> `followup_sent` -> 7 more quiet days -> `social` (a short Facebook or
Instagram message he sends himself; never a phone call) -> no reply within 5 days of that message -> `closed` (off the
list, never contacted again; Otis, 14 Dec, about the Facebook and Instagram follow-ups only: "If no one responds back ...
in 5 days we can take them off the follow-up list"). The 5 days count only from the social message (`social_sent_at`,
`drop_after`), never from an email follow-up. Old leads at `call` count as `social`.
`hold`: blocked (say why in `note`). Otis marks `won`/`lost` by telling Claude.

## Hard rules (from CLAUDE.md, never relaxed by a run)
- Every lead has an email address found on their own site or listing. No email, not a lead.
- Never contact a business twice: check `leads` (name, domain, email) AND Gmail `in:sent to:<email>`.
- Watermark on every sample. No prices anywhere. No em dashes. Only facts from their own site.
- Every email is built with meridian-client-email, passes its diagnostic with **no FAIL**, and
  Otis's copy goes to otis@meridianinterface.com first, exactly as the business gets it.
- **A business gets an email only after his Send tap for that exact copy**, and only when the
  diagnostic has no HOLD. HOLD today means no postal address in
  `.claude/skills/meridian-client-email/postal-address.txt` (US law). While it is empty, set
  `meta/status.address_ok=false`, send nothing to businesses, keep the copies coming.
- Higgsfield: standing yes for the FREE parts on sample work only (sandbox, media_import_url to
  bring a business's photos over). Never credits or generation without his yes to the job and cost.
  If a Higgsfield step is refused or fails, do not retry it or work around it: put the lead on
  `hold` with the reason and say it in `meta/status.message`.
- Search budget: 1,200 Firecrawl credits a month. Add every call's credits to `credits_used`
  (reset when the month changes). Stop finding new leads at 1,150 and say so on the page.
- A step refused by a safety check is never retried another way. Note it and carry on.

## Samples have ended; ads from 1 January 2027 (Otis, 21 Dec 2026)
"I will no longer be making samples for customers ... We're going to send these ads instead ... we will add an ad to that
lead that fits closely to their business. And we can randomly use these ads ... Every business needs an ad when the lead
comes up. We will start doing this on the 1st of 2027." This section wins over every line below that speaks of samples,
website mockups, live cards for prospects, watermarks, verdicts on their site, or photo imports. Those lines stay only as
a record, and for work a paying client orders.
- **Until 1 January 2027:** no lead search, no samples, no follow-ups, no Facebook or Instagram list additions. The hourly
  run checks taps and replies only.
- **Never build a sample for a prospect again**, unless Otis asks for one by name.

## Morning run from 1 January 2027 (ads, no samples)
0. Before 1 January 2027 in Houston: end in one line. On the first January run, set the morning schedule back to every
   month (`update_trigger` trig_01Qko9ry1AH6MiQqTKVF4Gx7, cron `CRON_TZ=America/Chicago 37 4 * * 1-5`; it was set to
   months 1 to 11 only to skip the rest of December 2026).
1. Read the page and `meta/status`. New month: reset `credits_used` to 0 and set `credits_month`. Stop at 1,150 credits.
   The page's tools are `mcp__claude-artifacts__*` (slug 1eab4a84-0e3f-40d1-a399-f9a951f0a9d8; `db_write` needs `ifVersion`).
2. **Find 5 businesses with an email address**, in the area of the old Morning run, step 2. The day's five (Otis, 28 Dec 2026, "Add to
   January search", after ads 3, 4 and 5 joined the client list; the split is Claude's reading, change it when he says so):
   - three from the weekday's usual trades (list in the old Morning run, step 2);
   - one of the day's added kind (four kinds since 28 Dec 2026, when Otis answered "Yes" to adding real estate, home builders and event planners; the split
     is Claude's reading): Monday a staffing or temp agency or a recruiter (trade `staffing`); Tuesday a clothing brand, boutique, or bag, jewelry or shoe
     shop (trade `fashion`); Wednesday a real estate agent or small brokerage (trade `realestate`) or, every other week, a custom home builder (trade
     `remodel`); Thursday an event or party planner (trade `events`); Friday whichever of the four has had fewest leads so far;
   - one business of any kind that has just opened (trade `new`): its own site or listing, or a chamber ribbon cutting, shows it opened
     within about the last twelve months. Its `opener` says so only as far as that page does (for example "You opened your bakery this fall.").
   When one of these cannot be found with an email address, fill the place from the weekday's usual trades and say so in `meta/status.message`.
   Email first, on their own site or listing. Never one already in `leads` or in Gmail `in:sent`. Skip chains, franchises, national
   staffing firms and venture-funded tech startups; a newly opened local business is wanted, not skipped.
3. For each, read only what the email needs: name, city, phone, email, social links, and one true sentence about them for
   `opener` (what they do or are known for, checked on their own page; never a criticism of their site).
4. Write `lead.json` in the scratch folder and pick the ad:
   ```bash
   K=.claude/skills/meridian-client-email/scripts; export ADS_CACHE=$W/ads
   python3 $K/ad_email.py $W/<slug>/lead.json && node $K/pictures.cjs $W/<slug>/email.json && python3 $K/build_email.py $W/<slug>/email.json && node $K/preview.cjs $W/<slug>/email.json && python3 $K/diagnose.py $W/<slug>/email.json
   ```
   `trade` is one of home, cleaning, remodel, realestate, garden, cafe, bbq, salon, fitness, auto, carwash, events, fashion, staffing, new, other (what each covers: `assets/ads.json`, `trades`; since 30 Dec 2026 a cleaning service is `cleaning`, an auto repair or tire shop is `auto`, and a car wash or detailer is `carwash`). In
   `avoid` put the ad the lead just before got; in `had`, any ad this business already received (it never gets that ad
   again, in any color). The pick is the closest ad (Otis, 30 Dec 2026: "close to their product. If it does not match their
   product, it's okay. We'll just pick the ad that's closest to them or that can relate to their business"): one made for
   their trade; when there is none left, one made for the nearest trade; last, one that suits anyone. For a business whose
   kind has no ad of its own, set `trade` to `other` and `near` to the closest trade by what they sell (a tattoo studio:
   `salon`; a dog groomer: `salon`; a pressure washer: `cleaning`; a caterer: `cafe`), and say in `opener` only what their
   own page says. The email carries his flyer with his digital card and its QR code right after the ad (30 Dec 2026).
   The five leads can be built at the same time.
5. 0 FAIL and 0 HOLD, both previews and `check-1.jpg` looked at. No watermark: it is Meridian's own ad. No prices, no
   long dashes, no "sample" anywhere.
6. Send Otis his copy (otis@meridianinterface.com, same subject, html and pictures) and read it back once.
7. Save the email package to the page's asset store with each sha256 in `email_pkg`, as before. On the lead:
   `ad_id`, `ad_title` (title and look, for example "Know the price first (home services)"), `videos: {ad: <Drive url>}`,
   `thumbs: {ad: "ads/<ad_id>.jpg"}`, `play: {ad: "ads/<ad_id>.mp4"}` (every ad in the list is a file of the page), `stage: waiting`,
   `copy_sent_at`, `copy_message_id`.
8. System check: steps b, c, d and f below (d: "Other designs and upgrades" and the quote line). Write `system_check`.
9. `meta/status.message`: "5 new businesses are in your inbox and below, each with one of your ads." Push one notice.

**Follow-ups from January.** The leads emailed in December are due once January starts. At most 10 follow-ups a day beside
the 5 new ones, oldest first, on the page as `followup_ready` with `ad_title`, `thumbs`, `play`. `lead.json` with
`"followup": "the samples I made for <business>"` (December leads) or `"followup": "what Meridian Interface can build for
<business>"` (January leads), and `had` holding the ad they already received. Otis's copy first, his tap sends it. One
follow-up per business, ever: a lead already at `followup_sent` gets no second one, it moves to the Facebook and
Instagram list after 7 quiet days, with a message that points to an ad, not a sample.
**A Fix tap:** change the words or pick another ad (`"ad": "<id>"` in lead.json). Never answer a Fix with a sample.
**A reply that asks to see work for their business:** draft an answer for Otis; he decides what is built and quotes it.

## Old morning run (samples; ended 21 Dec 2026, kept for the trade list, storage and checks)
1. Read the page and `meta`. If yesterday's leads still wait, still add today's 5. If
   `meta/status.batch_ready_for` is today's date, today's 5 were found early: do not search;
   finish any of them still at `stage: building` (steps 3 to 8) and report.
   If today's date is in `meta/status.no_new_leads_on`, Otis asked for no new samples that day
   (17 Dec 2026: "Don't start any new samples tomorrow. Still need to work on the ones for today."):
   do not search, find or build anything new, and spend no credits. Run only the System check on
   the leads already waiting, then end in one short line with no notification.
2. **Find 5 businesses.** Rotate trades by weekday (Mon plumbing, HVAC, electricians; Tue salons,
   barbers, nail and spa; Wed auto repair, detailing, tire shops; Thu restaurants, bakeries,
   caterers, food trucks; Fri cleaning, landscaping, pest control, roofing, fitness studios).
   Area: Katy, Houston, Cypress, Fulshear, Richmond, Sugar Land. Prefer owner-run businesses with
   a weak or old site; skip chains, franchises, directories. Firecrawl search, then read the
   contact or home page for the address. **Find the email before anything else costs money.**
3. For each: read the site (Firecrawl markdown and screenshot; photos through Higgsfield
   `media_import_url` then curl from cloudfront), write 2 or 3 findings that are checked
   against the page's own HTML (see the samples skill: the Minette lesson), build the three
   samples with a look of their own: a different layout, type, colours and motion for each niche,
   never the previous lead's design (Otis, 3 Dec).
   Every sample must be clearly better than what they have now: sharper, larger pictures, clearer
   information, easier to read and reach (Otis, 4 Dec; CLAUDE.md). Compare side by side before the email.
   First judge their current site on a phone: needs an update, or good (Otis, 5 Dec). Needs an update:
   website, ad and card. Good: no website; two video ads that look different from each other, and the card.
   Put the verdict and its reason on the daily page.
   Show Otis their current sites on the "their websites today" page (Otis, 9 Dec: "Every time you
   pull up a client's information or website, pull it up this way"): one scrollable phone screen per
   business, the verdict, the reason, and an "Open their site" button. Build it with
   `scripts/current_sites.py sites.json OUT` (whole-page phone screenshots, 360 to 390 px wide) and
   publish OUT as an Artifact with its `s/*.jpg` files. If a screenshot service breaks a site's
   layout (Wix, 9 Dec: Flour Gals), set `shot` to null rather than show a broken picture.
   Design with the `meridian-design-playbook` skill: a named style for the niche, one accent, two or
   three motion effects for the trade (Otis, 4 Dec).
   Before building, do the playbook's "Sample upgrade pass" (section 10a: accent found in their own
   product and placed on the first thing to look at, chroma check, nested corners) and write it in
   `design` (Otis, 8 Dec: "I think we can do better with these samples").
   Music must fit the business's brand and niche (Otis, 8 Dec; CLAUDE.md): search his free Adobe Stock
   audio (`asset_search` with contentType Audio, pricing free; short queries such as "lofi chill",
   "trap beat", "funk groove", "fashion pop" work, long ones return nothing), license with
   `asset_license_and_download_stock`, and name the song and why it fits in `design`. Do not fall back
   on the general song set in `meta/songs` unless a track there truly suits the trade.
   Before the ad: ad research for the trade (playbook 12c; `scripts/ad_library.py`, then
   `scripts/ad_breakdown.py` on the longest-running video when its file can be had), once per trade per
   batch, credits counted. Apply the seven polish rules (playbook 12a) to every sample and check them in
   the System check; one of the two effects in playbook 12b may be used where it fits the niche (Otis, 12 Dec).
   Start each design from two or three references for the trade (Mobbin, 21st.dev, Raylight; the playbook's
   "Finding more"), and use the kit's hero layouts, motion library and sound effects (samples skill, 4 Dec).
   If their own website is already good, skip the website sample and make two different video
   ads (two kinds of marketing, for example the problem you solve and social proof from their
   own reviews, each with its own look and music) and two different live digital cards (two
   layouts and colour schemes, each playing one of the ads): four samples (Otis, 3 Dec, Mama
   Bear Pest: "They need 2 different variations of video ads and 2 different variations of
   digital business cards"). Otherwise run `shots.cjs` and look at every picture, then `videos.sh`
   (the website sample is a scroll-scene site from `meridian-prospect-samples/scrollscene`, Otis 16 Dec: build it with
   `build.py`, check its stills, record it with `record.cjs` as `out/sample-website.mp4`, and run `videos.sh` with
   `NO_SITE=1` so it does not overwrite it)
   (with `NO_SITE=1` when there is no website sample). A second card: build it in `out/card2/`,
   run `card-live.cjs` on a folder whose `card` points at it, and lay the second ad into it.
   Every card version carries a button with its logo for each social account the business links
   from its own site (Instagram, Facebook, YouTube, TikTok). When one card has it, the other card
   has it too (Otis, 3 Dec: Results PT card 2 went out without the Instagram logo card 1 had).
   Before the email, list each card's buttons side by side and compare them.
4. Store the three MP4s in his Google Drive folder "Meridian Samples" (id 1FE3Eyb5dUsyGt4HC0Y71uBTFzpzwKpKs):
   Google Drive `create_file` with `base64Content` set to `sha256:<hash>:<path>`, `contentMimeType`
   video/mp4, `disableConversionToGoogleType` true, title "<Business> - <website|video ad|live card> sample
   (watermarked).mp4"; then `share_file` permissionId anyoneWithLink, role reader. The email links
   are the viewer links `https://drive.google.com/file/d/<id>/view`. Check each file: a request to
   `https://drive.usercontent.google.com/download?id=<id>&export=download` with an iPhone Safari
   user agent and a Range header answers 206 video/mp4, and the bytes match the local file.
   (Google refuses headless browsers, so the browser playback test cannot run on Drive links;
   Otis's inbox copy is the playback test.)
   Drive needs time to prepare a fresh upload for its player: on 16 Dec, videos uploaded at 8:47 a.m.
   still did not play for Otis an hour later, while older ones did. Upload a batch's videos first, as
   early as possible. If he reports a video that won't play, set that lead's `system_check` to
   `{result: "wait", ...}` (the page shows "waiting on Google Drive" and keeps Send locked; keep the
   old check in `system_check_before`) until he confirms it plays. If it still fails hours later, upload
   a fresh copy, put the new link in the email, rebuild it and send him a new copy.
   Every video ad gets its cover (Otis, 18 Dec 2026; `meridian-social-video`, "A cover for every video"): pick the
   second that shows their product best and a headline of two to four words from their own main service, and put it
   in that sample's `"cover"` entry in email.json, in the business's own colours. Applies to new batches; a package
   already in his inbox is not rebuilt for this unless he asks.
5. Build the email (email.json like the last sent ones: Prepared for, findings, three samples,
   his two cards, "Want something different?", quote line twice, signature "Otis Williams" /
   "Meridian Interface", no Owner). `pictures.cjs`, `build_email.py`, `diagnose.py`.
   Fix and re-run until 0 FAIL.
6. Send Otis his copy (Gmail send_message to otis@meridianinterface.com, same subject, same
   html and inline pictures). Read it back once (all pictures arrived).
7. Upload to the page's asset store: one clean poster per sample (thumbs), taken straight from
   each MP4 with ffmpeg at a frame that shows the design (website 960 px wide, ads and cards
   420 px wide; never the email's play-button pictures, which Otis said looked nothing like the
   samples), and the email package
   (`final.html` saved as `final.txt`, `body.txt`, `subject.txt`, every inline picture). Record
   ids and each file's sha256 in `email_pkg`, set `stage: waiting`, `copy_sent_at`.
   Also upload every sample MP4 itself (the exact Drive bytes) and set `play{site,ad,ad2,card,card2}`
   to each `/_blob/<id>`: the page plays these in its own player when Otis taps a picture. Its Drive
   links opened in a new tab did nothing for him inside the Claude app (16 Dec: "When I click on the
   videos, they're not playing"). `videos` keeps the Drive links, which stay what the email uses.
8. `meta/status.message`: "5 new businesses are in your inbox and below." (or what went wrong).
9. Run the System check (below) on every waiting lead, including yesterday's, and save the
   new batch's work files to the private Drive folder.

## System check (before anything goes to a business; Otis, 3 Dec)
"Before we send anything out, we need to do a system check, diagnostic check, troubleshoot, and
make sure everything is working properly. And let me check everything before we send it to the
client." Run it at the end of every morning run for every lead at `waiting` or `followup_ready`,
again after any Fix, and again (steps b to d) right before a send. Nothing goes to a business
without a `pass`, and the page keeps Send locked until then.
a. Work files present: if the scratchpad lost a lead's build folder, restore it from Otis's
   private Drive folder "Meridian Work Files (private, do not share)" (id
   1oLywiTzWlNTre-8oNKY79qgzvQmdYQPf; one `<batch> - <Business> work files.tar.gz` per lead,
   songs in "Sample songs A/B.tar" as .m4a). Never share that folder. Save each new batch there.
b. The stored package: fetch `final.txt`, `body.txt` and every inline picture from the page's
   asset store; each sha256 matches `email_pkg`; the subject matches.
c. `diagnose.py` on the lead's email.json: 0 FAIL, 0 HOLD. Look at every check-N.jpg (picture and
   SAMPLE watermark on every frame). Every Drive video answers 206 video/mp4 with the approved
   bytes, plays on iPhone (h264, aac, faststart) and has sound.
d. Content read-through of final.html: no prices, no em dashes, only facts from their own site,
   signature "Otis Williams" / "Meridian Interface" (no Owner), "upgrades and other designs" and
   the quote line present, footer "Katy, Texas" with his email and the no-thanks line.
e. Samples: each card's buttons listed side by side (same social buttons on both cards; every
   social account linked from their site has a button); every card has its video playing;
   every poster on the page loads.
   Covers (18 Dec): every video ad has its cover, the words sit inside the 3:4 grid crop, the frame is not blank,
   and the plate hides the ad's own caption (one set of words). No video opens on a blank frame.
   Polish (playbook 12a, Otis 12 Dec): main service enlarged, no lone word on a headline's last line,
   play icons optically centred, one icon style, tabular numbers on prices and hours, tap feedback,
   loading placeholders, a specific headline; the ad's `design` names its ad research (12c).
f. His inbox copy: `copy_message_id` is the latest copy and it arrived with every picture.
g. Write `system_check: {result: pass|fail, at, summary}` on the lead (summary: one plain line,
   for example "All 49 checks passed: videos play, links open, pictures arrive."). On a fail, fix
   it, send Otis a new copy, and run the check again. Put the results in `meta/status.message`.

## Hourly run (workdays, 9 a.m. to 6 p.m. Houston)
1. `decision: send` (and no HOLD): only when the lead's `system_check.result` is `pass` (see
   "System check"); otherwise run the system check first. Then, right before sending, fetch the
   package from the asset store, check every sha256, check every video link answers 206 with the
   approved bytes; if anything fails, do not send: set `system_check` to `fail` with a plain
   summary, clear `decision`, and push-notify Otis. Send with Gmail send_message to the lead's email
   (exact subject, html, inline pictures), then `stage: sent`, `sent_at`, `thread_id`,
   remove `decision`. A follow-up Send works the same with the follow-up package.
   A lead whose `send_not_before` is still in the future is held until then, even with a Send tap.
   When Otis names a send time for a batch (7 Dec and 9 Dec 2026: "8 a.m."), set `send_not_before`
   on those leads, schedule one wake-up for that time, and at that time send every lead of the
   batch with a `pass` that he has not marked Fix or Skip, after steps b to d of the System check.
2. `decision: fix`: rebuild what the note asks (from January: the words or the ad, never a sample), store new videos,
   new diagnostic, new copy to Otis, new package; `stage: waiting`, remove `decision`,
   `fix_count+1`, keep the note history in `findings` only if it is a finding.
3. `decision: skip`: `stage: skip`.
4. Replies: for each `sent`/`followup_sent` lead, `get_thread` on `thread_id`. A message from
   them: "no thanks" or similar -> `optout`. Otherwise `replied`, a one-line `reply_summary`,
   and a Gmail draft answer in that thread for Otis (no prices; he writes every quote).
4b. Replies also arrive as Instagram and Facebook messages. Each hourly run lists the Instagram DMs of
   @meridianinterface (Composio INSTAGRAM_LIST_ALL_CONVERSATIONS / INSTAGRAM_LIST_ALL_MESSAGES, account
   instagram_tidal-steady) and the Meridian Facebook Page's conversations (FACEBOOK_GET_PAGE_CONVERSATIONS,
   page 1483203828202922). A message from a lead's account that is not an automatic reply counts as a reply
   (same handling as an email reply). Read only; never send a DM from here.
5. (From January 2027 follow-ups carry an ad: see "Follow-ups from January" above. The rest of this step is the old way.)
   7 days after `sent` with no reply: build the follow-up with meridian-client-email (same
   samples, short intro "I sent these last week...", subject "Following up: <first subject>"),
   diagnostic, copy to Otis, package, `stage: followup_ready`. 7 days after `followup_sent`
   with no reply: `stage: social`. When Otis taps "Messaged" or says he sent it, set `social_sent_at` and
   `drop_after` = 5 days later. After `drop_after` with no reply by email or DM: `stage: closed`, and say
   so in `meta/status.message`. No phone calls (Otis, 14 Dec: "Most people don't like to be
   bothered by phones"). Find their Facebook page and Instagram: first the links on their own
   website, else one Firecrawl search "<name>" <city> facebook OR instagram (credits counted).
   Keep only pages that match the business's name and town; when the match is not certain, say
   so in `social.note`. Write `social: {facebook, instagram, message, note}`: one short message
   from Otis ("Hi <name or team>, this is Otis Williams with Meridian Interface. I emailed you
   <the samples> I made for you, and I wanted to make sure you saw it. Here's the video ad:
   <their Drive ad link>. It's free with no obligation. If you like it, reply here and I'll send
   you a quote. Thank you!"). No prices, no em dashes. Otis sends it himself from the Meridian
   Interface Facebook page or Instagram (Meta does not let an app start a chat with a business);
   his "Messaged" tap sets `social_sent_at`. No page found: say so in `social.note`.
   That message is the last contact: no more follow-ups after it unless they answer.
   Leads emailed before 3 Dec (old layout): their videos sat on other storage, so download them,
   re-encode any above H.264 level 4.2 to 4.1, store them in Drive "Meridian Samples", and set
   `videos` and `thumbs` so the page shows the follow-up card. Leave out a card sample that was only
   a still picture (every card sample must be live); point to his own two live cards instead. Repeat
   only findings that can be re-checked today. Store the package under `followup_pkg` and set
   `system_check`. A follow-up Send goes to `followup_pkg.to`, then `stage: followup_sent`.
   The Drive connector refuses uploads over about 7.5 MB, so keep a work-files archive under that
   (leave out videos already in "Meridian Samples").
6. Nothing to do: change nothing and end quietly.

## Friday numbers (last hourly run on Friday)
Count from `leads`: samples sent this week, replies, follow-ups, on the Facebook and Instagram list (messaged or not), won.
Put one line in `meta/status.message` and end with a short summary.

## Ending every run
Update `meta/status.updated_at` and `last_run`. End with a two-line summary: what was done and
what waits for Otis. A run that changed nothing says nothing more.
