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
Otis: every digital card carries a live video promoting that business. `videos.sh` now makes `sample-card-live.mp4`
for every lead: `card-live.cjs` renders the card with an empty video area plus a top layer (watermark, sound button),
and ffmpeg plays the lead's own 15 s ad in that area (full width, centred on the ad's picture band, with the ad's sound).
Show that video, never a still card. A lead whose niche needs its own look (a salon, a restaurant) can get hand-built
`site/index.html`, `ad/ad.html` and `card/card.html` instead of `build.py`, as long as they keep the same contracts.
`NO_SITE=1 videos.sh` skips the walk-through for a lead that gets no website sample.

## Background texture (2 Dec 2026)
Otis: the builds looked "too plain", they need background texture. Add `"bg": {"hero": "photo.jpg", "texture": "photo.jpg"}` to
`config.json` (photos in the lead's photos folder). The website gets the hero photo behind the top section with an accent glow,
the texture photo behind the dark sections, and a fine film grain; the ad and the card get the hero photo, tinted with the
theme ink, slowly drifting behind everything, and the end card lets it show through. Pick the photos from the Unsplash
connector (search_photos with `plus: "none"`, then download_asset, then fetch from images.unsplash.com): a scene of the
trade for `hero` (a classic barbershop, blue water for a plumber) and a quieter pattern for `texture`.

## Licensed songs on his Adobe account (free collection)
Dirty Hot Rods 487400052 (his pick for body shops), Garage Indie Rock 372214408 (start 16 s),
Epic Rock Trailer 513024860, Epic Energy Trap 526743236, Retro Groove 2244550836 (start 10 s),
Sunshine State 353745496 (start 24 s).

## Traps
- Run ffmpeg with `-nostdin` in background jobs, or it stops reading input and writes an empty file.
- Read sites whose certificate has expired from the Internet Archive copy (web.archive.org via Firecrawl), never with TLS checks off. An expired certificate is itself a finding: visitors get a full-page warning.
- The Google Drive connector refuses uploads over about 3 MB per call: pictures back up
  fine, videos do not.
- The walk-through script needs every section as a direct child of `body`; a fixed
  watermark and tag bar are skipped on purpose.
- Some sites show a loading spinner on desktop after load (Midway BBQ): wait longer or
  read the phone view.

## The outreach email

Build, check and send it with the `meridian-client-email` skill (layout Otis approved 2 Dec 2026, pre-send diagnostic, copy to his Meridian address first). `videos.sh` now encodes at H.264 level 4.1 so the samples pass that diagnostic.
