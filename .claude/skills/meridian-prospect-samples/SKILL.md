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
trade for `hero` (a classic barbershop, a dark modern kitchen for a plumber; Otis turned down bright blue water as not
professional) and a quieter pattern for `texture`.

## Styles, palettes and motion (3 Dec 2026)
From five design videos Otis sent (11 "less flat" backgrounds, three-colour palettes, 15 UX laws, a design tool's
glass and scroll effects). Code in `scripts/fx.py` and `scripts/build.py`; all free, nothing generated.

- **Background styles:** `"bg": {"style": "<name>"}`, one of `felt, fluted, thermal, ripples, graphite, landscape,
  blueprint, halftone, grainy, grass, dither`. `landscape` (one-hue photo), `dither` (two-colour 1-bit) and `halftone`
  (dots from the photo) use `bg.hero`; the rest are drawn from noise and gradients. `"texture"` still puts a photo
  behind the lower sections. Without `style` the old photo behaviour is unchanged.
  Fits: blueprint for plumbing, electrical, construction; felt for barbers and bars; graphite for auto and tech;
  ripples for pools and cleaning; thermal for HVAC; grass for lawn care; landscape or dither for any strong photo.
- **Palettes:** `"palette": "<name>"` instead of `theme` (theme values still override). `bottle-green` (bone,
  vermilion), `sand` (terracotta, cobalt), `indigo` (celadon, gold), `sugar-violet` (vanilla, cherry), `pool-blue`
  (cocoa, solar yellow), `porcelain` (carbon, ultramarine). Two colours set the mood, the third is the accent; text
  contrast is checked automatically. Moods are listed in `fx.PALETTES`.
- **Editorial type:** `"type": "editorial"` sets headlines, the wordmark and the ad titles in Instrument Serif (OFL).
- **Website motion and glass (always on):** sticky frosted header, frosted glass review cards, form and hero frame,
  a light sweep on the main button, sections that rise in as you scroll, a slow parallax on the hero picture, hover
  lift. Turned off for people who ask their device for less motion. Screenshots load the page with `#static` so
  everything shows.
- **Ad:** headline words rise in one by one; the background style drifts behind the ad and the card.
- **UX laws in the template:** `hero.proof` puts the star rating under the buttons (social proof at the decision);
  `hero.cta_note` a short line under the buttons; the form's "What do you need?" is tap-to-choose chips from the
  services strip with the first one picked (recognition over recall, default effect; set `form_chips` to a list or to
  `false`); section type `steps` (`items: [{title, text}]`) is a numbered row joined by a line (uniform connectedness).
  Checklist for every sample: the phone and the main button first (Pareto), one clear group per box (common region),
  look-alike things that work alike (similarity), no ad-looking banners near the buttons (banner blindness), no
  instructions needed (paradox of the active user), a standard menu (mental models), three form fields at most
  (Occam's razor). Anchoring needs prices, so it is never used (no prices on samples).
- Don't promise what the business has not said (for example "same-day"): steps and notes only repeat their own claims.

## Accent colour, 20 styles, 20 motion effects (4 Dec 2026)
From three reels Otis sent to sharpen the designs.
- **Accent: less than you think.** Two calm colours set the mood; the accent goes on one thing only (one headline
  word, one stripe, the main button or the product). Examples from the reel: violet and white + electric cyan on one
  word ("where you end up at 2 a.m."), ice blue and navy + cherry red on the product only ("now it looks comfy"),
  white and graphite + one line of signal red ("now you feel the speed"). Check every sample: if the accent covers more
  than about a tenth of the screen, cut it back. When the business's own brand colour is loud, it is the accent, not
  the background (exception: a full-colour slide used as a hit, held for a beat).
- **20 graphic styles, so no two niches look alike:** minimalism, maximalism, futuristic, vector art, collage, retro,
  cyberpunk, pop art, glassmorphism, clay style, pixel art, editorial, Y2K, Swiss design, surreal, bohemian,
  Victorian, graffiti, aurora, handwritten. Starting fits: graffiti or retro for barbers and streetwear; pop art or
  collage for food trucks and BBQ; Swiss or editorial for law, accounting, real estate; clay style for dentists,
  daycares, kids; glassmorphism or futuristic for tech and auto; aurora for spas and wellness; handwritten or
  Victorian for bakeries and cafes; bohemian for florists and yoga; Y2K for salons and nails; maximalism for events;
  minimalism or Swiss for premium trades. Name the chosen style in the lead's `design` line; never repeat the
  previous lead's style.
- **20 motion effects** (what each is for): zoom through (intros), pop-in (new items), liquid transition (switching
  products), count-up (stats), particles (backgrounds), mask transition (opening a project), kinetic typography (big
  headlines), shape morph (icon swaps), parallax (fakes depth), glitch (edgy brands), burst (rewards a tap), shape
  transition and typewriter (hide a load), motion trail (feels fast), flip (saves space, two sides), liquid motion
  (hover), line draw (charts, maps, routes), overshoot (feels less robotic), light sweep (feels premium), impact shake
  (gives weight to a stamp or a big number). Already in the kit: count-up, pop-in with overshoot (the `back` easing),
  shape-transition bar wipes, kinetic headlines, parallax and light sweep on the site, stamps. Use two or three per ad,
  matched to the niche (impact shake for a roofer's "hail damage" stamp, line draw for a plumber's pipe or a mover's
  route, light sweep for a salon or a car detailer, glitch only for edgy brands), never all at once.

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
