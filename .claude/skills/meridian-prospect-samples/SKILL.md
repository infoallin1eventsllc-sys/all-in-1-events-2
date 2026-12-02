---
name: meridian-prospect-samples
description: Build watermarked sample packages (website mockup with a slow walk-through video, 15 s vertical video ad with music, digital business card) for Meridian Interface leads, a few a day, and put them on one review page with Keep or Fix buttons. Use when Otis asks to make samples for leads, "do the next 3", "run the leads", or to build a mockup website, video ad and digital card for a business before emailing them.
---

# Prospect sample packages

Otis's process (30 Nov 2026): for each lead with an email address, look at their site,
build three samples, show him all of them on one review page, fix what he marks, then
make Gmail drafts for the ones he keeps. Nothing goes to a business until he says "send it".
He chose **3 leads a day** so he is not overwhelmed.

## Rules that always apply (see CLAUDE.md)
- Only leads with an email address.
- Every sample carries the SAMPLE / MERIDIAN INTERFACE watermark (the kit builds it in).
- No prices anywhere. No em dashes in copy.
- **Higgsfield: tell him and get his OK before any use**, free parts included (sandbox,
  storage). Credits only with his yes to the exact job and cost.
- Adobe Stock: free-collection photos and songs only with his OK; mark stock photos as
  stock on the review page.
- Prospect data (configs, photos, findings) stays out of git. Only this kit lives here.

## Steps
1. **Read the site** (Higgsfield sandbox has internet; this workspace's proxy blocks most
   small-business sites). Take desktop and phone screenshots, page text, every photo over
   about 15 KB at full size (WordPress: strip `-WxH` from file names). Zip and bring it over
   through his Higgsfield storage (media_upload, PUT, media_confirm, then curl here), only
   with his OK.
2. **Pick photos**: contact-sheet them with `montage`, choose 10 to 15, resize to 1600 px
   (`convert -resize '1600x1600>' -quality 82`). Few photos of their own: fill with
   Adobe Stock free photos (search `pricing: free`, license, download within the hour).
3. **Write `config.json`** per lead (copy a past one): name, wordmark split `mark_a`/`mark_b`,
   theme colors from their brand (dark `ink` ground, `acc` buttons, `hi` highlight,
   `paper_hi` for highlights on light sections), hero, 4-item strip, sections
   (`feature`, `cards`, `services`, `reviews`, `gallery`, `quote`), contact rows, 4 ad
   scenes, card (face photo, 4 round buttons from `phone mail cal doc bag pin pic menu save web tag`),
   music (`file` from the licensed songs, `start` seconds). Only facts from their own site.
4. **Build**: `python3 scripts/build.py lead/config.json lead/out` writes `out/site/index.html`,
   `out/ad/ad.html`, `out/card/card.html`.
5. **Check**: `node scripts/shots.cjs /abs/lead` (desktop, phone, card pictures; prints
   OVERFLOW if anything scrolls sideways). Look at every picture before showing him.
6. **Videos**: `MUSIC_DIR=/path/to/wavs scripts/videos.sh /abs/lead` renders the ad
   (1080x1920, 15 s, music faded) and the website walk-through (stops 2.6 s on each
   section, glides 1.4 s; about 30 s; Otis said the first 14 s version was "too fast").
   Run it in the background; about a minute per lead.
7. **Review page**: one artifact per batch with what you found, the three samples and Keep or
   Fix buttons saved in the artifact database (`review/<lead>` docs). Read them back with
   ArtifactData `list` on `review` when he says he is done.
8. **For each Keep**: store the two videos on his Higgsfield storage (with his OK) for direct
   play links, make email pictures with a play button, send him a test copy, then a Gmail
   draft to the business. The email must say clearly near the top and again at the end:
   free samples, no obligation, reply with the ones you like and we will send a quote.

## The card is always live (2 Dec 2026)
Otis: every digital card carries a live video promoting that business. Build a short reel in the card's video
area (their own video if it can be had, otherwise a clip from their own photos with captions), render the card
with the reel playing (see the salon lead: `reel.html` at the reel's size, frames fed into `card-live.html`,
24 fps, 12 s loop, encoded with music as `sample-card-live.mp4`) and show that video, not a still picture.
A lead whose niche needs its own look (a salon, a restaurant) can get hand-built `site/index.html`, `ad/ad.html`
and `card/card.html` instead of `build.py`, as long as they keep the same contracts so the scripts still work.

## Licensed songs on his Adobe account (free collection)
Dirty Hot Rods 487400052 (his pick for body shops), Garage Indie Rock 372214408 (start 16 s),
Epic Rock Trailer 513024860, Epic Energy Trap 526743236, Retro Groove 2244550836 (start 10 s),
Sunshine State 353745496 (start 24 s).

## Traps
- The Google Drive connector refuses uploads over about 3 MB per call: pictures back up
  fine, videos do not.
- The walk-through script needs every section as a direct child of `body`; a fixed
  watermark and tag bar are skipped on purpose.
- Some sites show a loading spinner on desktop after load (Midway BBQ): wait longer or
  read the phone view.

## The outreach email (2 Dec 2026)

Otis wants the email "Fortune 500 professional" and wants to see it before it goes. What it carries, in order:

1. Logo header (his lockup on a white plate) with "Prepared for <business>".
2. A short introduction, one real compliment, at most two findings, then the quote line in a box: free samples, no obligation, reply with the ones you like and I will send you a quote.
3. The samples, each with a play picture and a button.
4. "See it live": his own two cards side by side, `meridianinterface.com/card/` and `meridianinterface.com/card/?v=b` (the animated one).
5. "Want something different?": upgrades and other designs are available; whatever they want (website, digital cards, video ads), he builds it and sends a quote for exactly what they asked for.
6. A closing box with the quote line again and a "Reply for a quote" button, his signature, the footer.

Rules learned building it:

- Only put a finding in the email after checking it in the page's own HTML, scripts included. A booking button that looks like it links to the booking software's sales page can be a pop-up widget that works fine.
- Build with tables and inline styles; every picture is an inline attachment (`cid:attN`). Use percentage widths so it holds on a phone, and `white-space:nowrap` on buttons and phone numbers.
- No `tel:` links: Gmail strips them. Write the phone number as plain text.
- Render the email at 760 and 390 wide and look at both before sending the test copy. Then read the delivered test copy back and confirm every picture and link survived.
- Python's simple web server cannot serve part of a file, so a browser cannot skip ahead in a video served by it. To photograph a card at a chosen moment, let the video play to that time and pause it.
