# Daily outreach machine: the plan and its checklist

Otis, 3 Dec 2026: "Let's set all this up and close the gap to where it's organized to where
this happens every day. And everything you can do on your own, all I need to do is come in
for the approval."

Goal: every workday, new businesses get a watermarked sample set (website, video ad, live
card) and the approved client email, with Otis's only job being Send, Fix or Skip.
No prospect data in this file or anywhere in git (the repository is public).

## From 1 January 2027: ads, no samples (Otis, 21 Dec 2026)
Samples for prospects ended on 21 Dec 2026. Nothing goes out for the rest of 2026; replies are still checked.
- [x] Morning run stopped until Friday 1 January 2027, 4:37 a.m. Houston.
- [x] Ten finished ads stored for client emails (seven he had seen, three trade versions: home services, salons, auto shops).
- [x] Random picker that fits the trade, ad email in the approved layout, diagnostic 0 FAIL, example copy in his inbox.
- [x] Daily page shows a lead with its one ad, playing on the page.
- [x] All ten ads approved ("Yes, I want to use all the ads").
- [x] Four new ink colors approved and added; the orange auto shop ad replaced by red, blue, yellow and carbon (21 Dec).
- [x] His digital card with a download QR code under the ad in every email.
- [ ] His word on the example email with the QR code.
- [ ] First run, 1 January: five businesses, copies to him, his taps.
The rest of this file describes the sample way it replaced.

## How a day runs (once built)
1. Early morning, on its own: find new businesses that have an email address (never one
   already contacted), read their site, build the three samples, check them, store the
   videos, build each email in the approved layout, run the diagnostic (no FAIL), and send
   Otis his copy exactly as the business will get it.
2. One page for the day: each business with its samples, what was found, and three
   buttons: Send, Fix (with a note), Skip. His phone gets a notice when it is ready.
3. Every hour on workdays: businesses he marked Send go out (links re-checked first);
   Fix notes are rebuilt and come back as a new copy; replies from businesses are
   flagged to him with a drafted answer (he writes every quote himself).
4. Day 7 with no reply: a short follow-up email waits on the page for his Send. 7 more quiet
   days: the business goes on the Facebook and Instagram list with a message ready to copy;
   he sends it from his Meridian Interface page. No phone calls (14 Dec). No reply within 5
   days of that Facebook or Instagram message: the business comes off the list for good (14 Dec).
5. Friday: the five numbers (samples sent, replies, social messages, deals won, monthly recurring
   income) on the same page.

## Build list (this section is done when every box is ticked)
- [ ] Decisions from Otis (below; all in but the postal address).
- [x] Durable private home for the licensed songs: the daily page's private asset store
      (12 songs, read back byte for byte). Fonts and tools are in the repo. A Higgsfield
      upload of the songs was refused by this workspace's safety check on 3 Dec; not retried.
- [x] Lead record outside git: the daily page's private database (read and write for the
      owner only, checked). The 8 businesses emailed before 3 Dec are on it.
- [x] Footer slot for the postal address (`meridian-client-email/postal-address.txt`); the
      diagnostic shows HOLD while it is empty, which blocks business sends, not his copy.
- [ ] The postal address itself (waiting on Otis).
- [x] The daily page with Send / Fix / Skip: https://claude.ai/artifact/4neynfkms4r9wk59eXXKjV
- [x] The runbook skill: `.claude/skills/meridian-daily-outreach`.
- [x] Scheduled tasks (into Otis's main Claude session, which holds Gmail, Firecrawl and
      Higgsfield): morning run 4:37 a.m. Houston on workdays, hourly check 9:13 a.m. to
      6:13 p.m. (Friday numbers in the last one). A separate fresh-session schedule cannot
      carry the connectors when made from here; Otis can make one in claude.ai routines later.
- [ ] First morning run (Fri 4 Dec): copies to Otis only, since no postal address yet. It is
      the end-to-end test; check every step it reports, fix what breaks.
- [ ] First live day with his taps.

## Decisions (Otis, 3 Dec 2026)
- [x] 5 businesses a workday; local trades in Katy and Houston, rotated.
- [x] From January 2027: of the five, one staffing agency or clothing brand and one business that has just opened (28 Dec 2026; runbook, January section, step 2).
- [x] Higgsfield: standing yes for the free parts on sample work only (sandbox to read
      sites, storage for sample videos and the songs). Credits still asked every time.
- [x] Search cap: 1,200 Firecrawl credits a month.
- [ ] Postal mailing address for the footer. He offered his email address, which does not
      meet the law; a PO box or virtual mailbox does. Until it is in, copies go to Otis
      only and nothing is sent to a business.
