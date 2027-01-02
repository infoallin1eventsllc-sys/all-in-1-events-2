---
name: meridian-client-email
description: Build, check and send any email that goes from Meridian Interface to a prospect or client, in the one layout Otis approved (2 Dec 2026): logo header with "Prepared for", short introduction, the quote line, each sample or deliverable with a play picture and a button, his own two live digital cards, "Want something different?", a closing box with the quote line again, signature and footer. Use whenever Otis asks to email a lead or a client, send samples, send a finished website, video or card, "draft the email", "send it to the client", or "do it the same way as the last one". Carries the builder, the play-picture maker, the pre-send diagnostic (every video and link tested the way a phone opens them) and the send order: diagnostic, copy to Otis's Meridian address, then the client only on his word.
---

# Meridian client email

Otis, 2 Dec 2026, after seeing the email for a Katy hair salon: "The way you set this up to be sent, make sure we do this on every project. I would like for it to look this way. It's very professional. So when we send something out to a client, make sure it looks just like this one, to make it easier for the customer to understand what we're trying to gain and what we did for them." He also asked for a diagnostic before every send: "make sure all videos are working properly and everything opens properly for the client", and to send it to Meridian Interface first "so I can see what it looks like when it's sent".

So every email to a prospect or client uses this layout, passes the diagnostic, and reaches Otis's own inbox before it reaches theirs.

## New leads get an ad, not samples (from 1 January 2027)

Otis, 21 Dec 2026: no more samples for prospects; every new lead gets one of the finished Meridian ads that fits its
business. Write `lead.json`, run `scripts/ad_email.py /abs/lead/lead.json` (it picks the ad at random from the ones that fit,
fetches the stored video, checks it is the approved file and writes `email.json`), then steps 3 to 7 below as always.
Follow-ups: the same file with `"followup"`. Right after the ad comes his digital card with a QR code (`card_qr`, his
words 21 Dec: "Use Otis Williams digital card, part of the email, and we need to have a QR code so they can download my
business card"): the code and the "Save my card" button both open `meridianinterface.com/card/otis-williams.vcf`, his contact
file with photo (`assets/otis-card-qr.png`). If that file ever moves, remake the code and scan it from the preview. The ads, who each one fits, their songs, Drive links and fingerprints:
`assets/ads.json`. To add an ad: finish it (cover inside the file, song, -16 LUFS), `clientcopy.sh`, store it in the Drive
folder "Meridian Ads for clients (2027)", share by link, add its entry, and put its .mp4 and .jpg on the daily page under `ads/`.
Three ads go only to their own kind of business (added 28 Dec 2026 on his word): `price-fashion` (trade `fashion`), `price-staffing` (`staffing`) and
`price-startup` (`new`, a business that has just opened). No other trade gets them at random.
`lineup-coast` (California coast homes, 28 Dec 2026) goes only to real estate (`realestate`) and builders or remodelers (`remodel`).
Event planners (`events`) have two ads since 28 Dec 2026: `event-package` and `event-citrus`. Same words, different look; a business that had one never gets the other.
Since 30 Dec 2026 (his word, "Update January emails") the list is his numbered ad list, ads 1 to 19 in his order
(`system/promo-ad/ad-list.json`; Ad 20, real estate, waits for its voice), and since 2 Jan 2027 Ad 21, `missed-call` ("The call you never got", home services only,
beside `price-trades`; its `email.why` replaces the "shows what these tools look like" line). Never add or swap an ad from a file's name alone:
match its sha256 to that record first. Two trades were added with it: `fitness` (gyms, trainers, yoga, boxing, fitness
studios: `price-fit`) and `bbq` (barbecue, Southern and soul food: `price-bbq`). A bakery or cafe is still `cafe`; a hair or
nail salon is still `salon`.
30 Dec 2026, his word ("Use new Ads 8 and 16"): `price-clean` (his new Ad 8, cleaning services) took the place of `price-paper`, and
`price-garage` (his new Ad 16, auto repair and tires) the place of `price-auto-yellow`. Claude's reading, not his words: two trades came
with them so each ad goes only to its own kind of business. `cleaning` gets `price-clean` or `price-trades`; `auto` is repair and tire
shops only (`price-garage`); `carwash` (car washes and detailers) gets `price-wash` or `price-detail`.
30 Dec 2026, his words: "make sure you add my flyer to the ad email. Otis Williams Meridian Interface flyer that has my digital business
card on it." Every ad email now carries the light 4:5 flyer (`assets/otis-flyer.jpg`, the file he approved and posted; source
`system/social/flyer`) right after the ad, as "My flyer and digital card": the flyer opens his live card when tapped, its QR code opens the
same card when scanned, and "Save my card" still downloads his contact file. Claude's reading, not his words: the flyer takes the place of
the small card picture and the second QR code, so the email shows one card and one code, not two. `ad_email.py` sets `"flyer": true`;
without it (`card_qr` alone) the older card and QR section is built.
He approved this layout from the test copy in his inbox on 30 Dec 2026 ("Flyer email approved"). It is the layout for every ad email.
Same day, how the ad is picked: "Prep all ad videos to be shipped out to leads, customers, or clients. That's close to their product. If
it does not match their product, it's okay. We'll just pick the ad that's closest to them or that can relate to their business." The pick
is now closest first: an ad made for their trade (at random when there are several); then, if they have had those, one made for the
nearest trade (`NEAR` in `ad_email.py`, or `near` in `lead.json` for a kind of business with no ad of its own); last, one that suits
anyone. This replaces "two times in three". An ad is still never sent twice to the same business.
Paid work for a client still uses the full layout below.

## The order, every time

1. **Write `email.json`** for the business (copy `examples/email.json`). Keep it with the lead's other files, outside git: it holds prospect data.
2. **Host the videos.** The email links to them; it cannot hold them. Ask Otis before any use of Higgsfield storage, every time, even though it is free (his rule). Put each hosted link in `url` and the local file in `video`.
3. **Make the pictures and build:**
   ```bash
   K=.claude/skills/meridian-client-email/scripts
   node $K/pictures.cjs /abs/lead/email/email.json      # play-button pictures from the videos
   python3 $K/build_email.py /abs/lead/email/email.json  # out/final.html, body.txt, attachments.json, subject.txt
   node $K/preview.cjs /abs/lead/email/email.json        # out/preview-computer.png, out/preview-phone.png
   ```
   Look at both preview pictures. The script measures; it does not see.
4. **Run the diagnostic.** Nothing is sent with a FAIL.
   ```bash
   python3 $K/diagnose.py /abs/lead/email/email.json
   ```
   - `LOOK` lines: open each `out/check-N.jpg` and confirm the picture is right and the SAMPLE watermark is on every frame.
   - `CHECK` lines: meridianinterface.com cannot be reached from the cloud workspace. Fetch `https://meridianinterface.com/card/` with the Vercel connector (`web_fetch_vercel_url`) and confirm a 200. Do not fetch the video files that way; they are large.
5. **Send the copy to Otis** at otis@meridianinterface.com with Gmail `send_message`: the subject from `out/subject.txt` exactly as the client will see it, `body` from `out/body.txt`, `htmlBody` from `out/final.html`, and `attachments` from `out/attachments.json` in the same order.
6. **Read the delivered copy back** (`get_thread`, `FULL_CONTENT`) and confirm every picture is there and every link survived.
7. **Tell Otis it is in his inbox** and show the two preview pictures on a published page. Send to the client only when he says so, with the same files and no changes. A quote goes out only if they answer.

## What the layout carries, in order

1. Logo header (his lockup on a white plate, so it holds in dark mode) with "Prepared for <business>".
2. Headline, greeting, a short introduction with one real compliment and at most two findings, then the quote line in a box: free samples, no obligation, reply with the ones you like and I will send you a quote.
3. Each sample or deliverable: a label ("Sample 1 of 3"), a title, one or two sentences, a picture with a play button, up to three points, one button. Use `"layout": "wide"` for a landscape video and leave it out for an upright one.
4. "See it live": his own two cards side by side, `meridianinterface.com/card/` and `meridianinterface.com/card/?v=b`. Turn off with `"show_cards": false`.
5. "Want something different?": upgrades and other designs are available; whatever they want (website, digital business cards, video ads), he builds it and sends a quote for exactly what they asked for. Turn off with `"made_to_order": false`.
6. A dark closing box with the quote line again and a "Reply for a quote" button, his signature with his photo (name, then "Meridian Interface", with no "Owner" title: his request, 3 Dec 2026), and the footer with his email address as the mailing address.

For a paying client (a delivery, not samples) set `"item_word": "Delivery"` or similar, `"watermark_note": false`, and replace `quote_plain`, `quote_bold`, `closing_title`, `closing_bold`, `closing_rest`, `closing_button` and `footer_note` with wording that fits. The look stays the same.

## Rules

- **Most important first and last.** The quote line is near the top and again at the end.
- **No prices** in the email, on a card or on a sample. No long dashes. They/them for third parties.
- **Every prospect sample carries the SAMPLE / MERIDIAN INTERFACE watermark.** A digital card sample is shown as a video of the card with its video playing.
- **Say why a new website was built (Otis, 8 Dec 2026).** When the email carries a website sample, the findings
  paragraph starts "Here is why I built you a new version of your website." It names what was found on their
  current site on a phone and ends with what the sample does about each point. When there is no website sample,
  say their site already reads well, so no new one was built.
- **Only confirmed findings.** Check a finding in the page's own HTML, scripts included, before it goes in. A booking button whose link address points at the booking software's sales page can be a pop-up widget that works fine (this nearly went out wrong once).
- **The lead must have an email address,** confirmed on their own site. Addresses hidden by Cloudflare (`data-cfemail`) can be decoded; never copy one from a search preview.
- **No `tel:` links.** Gmail strips them and leaves a dead link. The phone number is plain text.
- **Pictures are inline attachments** (`cid:attN`); Gmail drops any other picture. Tables and inline styles only, percentage widths, `white-space:nowrap` on buttons and phone numbers.
- **Videos:** H.264 High at level 4.1 or lower, yuv420p, AAC, fast start, about -16 LUFS. The diagnostic fails a video above level 4.2, because some older phones refuse it. Fix with `ffmpeg -i in.mp4 -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 17 -pix_fmt yuv420p -c:a copy -movflags +faststart out.mp4`, host the new file, and put the new link in `email.json`.
- **A video ad's play picture is its cover (Otis, 18 Dec 2026).** Give every video ad sample
  `"cover": {"headline": "Two to four words", "at": <second>, "ink": "<their darkest colour>", "muted": "<their accent>"}`
  in `email.json`. `pictures.cjs` builds the cover in the business's own look (their name on the plate, SAMPLE added
  for a prospect), keeps it as `<image>-cover.jpg`, and makes the play picture from it. Say in that sample's points
  that the ad comes with its cover, so it looks right on their profile. Card and website videos get no plate; set
  `frame_at` to a second that shows the design (the script warns on a blank frame). A paid delivery attaches or links
  the covers for every shape. Rules: `meridian-social-video`, "A cover for every video".
- **Nothing about a prospect goes in git:** `email.json`, their photos and the built email stay in the lead's working folder.

## Files

- `scripts/build_email.py` builds the email from `email.json`.
- `scripts/pictures.cjs` makes the play-button pictures. A sample with a `"cover"` entry gets its cover first and the play picture is made from it.
- `scripts/preview.cjs` renders the email at computer and phone width and fails if it runs off the side or a picture is broken.
- `scripts/diagnose.py` is the pre-send diagnostic; it calls `scripts/playcheck.cjs`, which plays each video link in a real browser (start, skip to the middle, finish).
- `scripts/shoot_cards.cjs` re-takes the two pictures of Otis's cards from the website repo after his card changes.
- `assets/` holds his logo plate, his photo and the two card pictures. The logo comes from the brand skill's lockup; never redraw it.
- `examples/email.json` is a made-up business to copy from.
