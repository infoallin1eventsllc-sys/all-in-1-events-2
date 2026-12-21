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
- Seven polish rules, ad research before the ad, and the portal or dolly effect where it fits: playbook
  section 12 (Otis, 12 Dec). They apply to Meridian's own work too.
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
4. **Build**: the website sample is a scroll-scene site (section below, `scrollscene/`). The ad and card:
   `python3 scripts/build.py lead/config.json lead/out` writes `out/site/index.html` (older flat site),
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

## Scroll-scene websites: the default website sample (Otis, 16 Dec 2026)
"Build a sample and make it part of my skill. I would like to use in all my sessions." Every website sample is now a
scroll-scene site in the style he picked from rashadashur.com (design playbook section 13): one 3D object or scene on the
right that changes as you scroll, told in 3 to 6 numbered scenes ("02 / 05 . Brakes"), a huge headline with the last
line in grey, proof numbers under it, near-white page, one accent, a "Motion off" switch, Call and the second action in
a sticky header at all times, then the ordinary sections (services, why us, reviews, contact). All drawn in code with
three.js: free, no Higgsfield, no third-party artwork. The kit is `scrollscene/` in this skill folder:
- `build.py site.json OUT` builds the page (copies three.js, fonts, models and the pictures named in site.json).
- `record.cjs OUT OUT/sample-website.mp4` records the walk-through (about 35 s at 1280x720: a pause on every scene, then
  every section) and encodes it iPhone-safe (H.264 High 4.1, yuv420p, faststart, silent). Add `--phone` for 390-wide.
- `models.js` holds the 3D presets. `wheel`: auto repair, tires, brakes, detailing (tire, alloy wheel, drilled rotor and a
  caliper in the accent colour; scenes: wheel, tires and alignment with a light beam, brakes seen from behind the wheel,
  exploded view with part labels and a scan ring, back together). `photos`: any business, from 3 to 6 of its own photos
  floating in depth, the camera gliding to one per scene. `acunit`: heating and air (an outdoor condenser: top grille,
  fan, louvered panels, coil, compressor in the accent colour, capacitor, cool-air rings; labels FAN GRILLE, FAN MOTOR,
  CONDENSER COIL, COMPRESSOR, CAPACITOR). `panel`: electricians (a breaker panel whose door swings open, dead front,
  breakers, main breaker in the accent colour, a glowing current line; labels PANEL DOOR, DEAD FRONT, MAIN BREAKER,
  BREAKER, CIRCUITS). Both first used 21 Dec. Use `photos` until a niche has its own model.
- `example-site.json` shows every field. Write the lead's `site.json` in the scratch work folder, never in this repo.
- Choose the story before the scenes: design playbook 13g (the patterns) and 13h (which story for which trade). The first
  and last headlines answer each other; `"hint"` is the scroll hint and says what scrolling does ("Scroll to see the repair").
Rules that come with it:
- Only facts from their own site in the words; scene titles name real services. Watermark is built in (`.wm`).
- Check stills before recording: `stills` at laptop and phone size (see the 16 Dec session notes: render each scene,
  look at every one). Words and object must never overlap; the object sits right of the words on wide screens and on the
  top half on phones.
- A niche model (a water heater coming apart for a plumber, an AC unit for HVAC, a layered cake for a bakery, clippers
  for a barber) is a new builder in `models.js`: parts as simple shapes, one part in the accent colour, a pose per scene
  (`keys`), part labels for the exploded scene. Add it once, reuse it for every lead in that trade.
- A photo-real AI hero (like his portrait) needs a Higgsfield clip: tell Otis the job and the exact cost and wait for his
  yes every time. The code version is the default.
- The same object is the opening shot of the video ad and can play on the live card, so the three samples match.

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
Use the `meridian-design-playbook` skill on every sample: one accent on one thing, a named style matched to the
niche (never the previous lead's), two or three motion effects chosen for the trade, nothing copied from anyone
else's artwork. Name the style in the lead's `design` line.

## Kit upgrades: layouts, motion library, sound effects (4 Dec 2026)
- **Website hero layouts:** `hero.layout` in config.json, one per lead, never the previous lead's:
  `default` (words left, framed photo right), `split` (photo fills the right half edge to edge), `central` (one
  product in the middle with space around it, one line, one button: best with a cut-out product photo), `splittype`
  (two giant words `hero.words: [a, b]`, the photo between them, `hero.left` / `hero.right` small lines),
  `circle` (photo fills the hero, a clear circle of it in the middle; `hero.pos` sets the focus), `frame` (photo fills
  the hero, every word inside a plain frame), `editorial` (big headline left, four picture columns with titles above
  some and below others: `hero.tiles: [[photo, title] x4]`). Checked at desktop and phone width (4 Dec).
- **Editorial gallery:** a `gallery` section with `"style": "editorial"` lays pictures out in mixed sizes, and
  `"big": "WORD"` adds a huge word cropped off the bottom edge.
- **Motion library:** `scripts/motion.js` (copied into `out/ad/` by build.py; copy it next to any hand-built ad.html
  and load it with `<script src="motion.js">`). `M.pop, rise, count, shake, draw, sweep, type, scramble, wave, mask,
  blinds, flip, push, glitch, wiggle, explode, along, burst`, plus the easings. Every call is a pure function of `t`,
  so frames render in any order. Pick two or three per ad from the design playbook.
- **Sound effects (ours, synthesised, free):** `assets/sfx/` holds pop, whoosh, hit, tick, count, shine, glitch,
  riser, flash, flip, type (`python3 scripts/sfx.py make` rebuilds them, all levelled to the same peak). In an ad,
  declare cues once at load (not inside render): `M.cue(3.1,'whoosh',-3)`. `render-ad.cjs` saves `cues.json`;
  `videos.sh` then mixes the effects over the song automatically (`sfx.py mix`). Template ads get a whoosh on each
  scene change, a shine and a pop on the end card (`"ad": {"sfx": false}` turns them off). Gains: -1 to -5 dB reads
  clearly over the music without clipping (measured 4 Dec). Hand-built ads: same `M.cue` calls, then
  `python3 scripts/sfx.py mix <ad_dir> <song> <start> <audio.m4a>` and mux that audio.
- Ads already sent or waiting are not re-made with these (Otis, 4 Dec: upgrades are for the next projects).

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

## Covers (Otis, 18 Dec 2026)
Every sample video ad gets a cover picture in the business's own look, with SAMPLE on the plate, made by
`meridian-social-video/scripts/cover.cjs` (through the `"cover"` entry in the lead's `email.json`). New ads open on a
finished-looking frame, never an empty backdrop, because many apps show the first frame as the picture. Rules:
`meridian-social-video`, "A cover for every video".
