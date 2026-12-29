# Otis's own digital card: three new looks (28 Dec 2026, waiting for his pick)

Otis: "Meridian interface digital business card needs to be updated. That's my personal one, Otis Williams."
Page: https://claude.ai/artifact/4a3jrnztvw5gh2q3zXWR2i (slug `1ce8a5f8-6605-4887-bccf-8b063cd71c4b`; it holds the videos, pictures and fonts, `index.html` is here).
The live card at meridianinterface.com/card/ is unchanged; going live needs his yes (11 Dec rule).

What was out of date on the live card: the video opens on "404, page not found" and shows the older product list; the title leaves out Agent CRM and the hiring portal;
nothing says "Call now and get a quote" (21 Dec).
1. **The show** (`.k1`): the arena ad edge to edge, everything to tap in a dark panel at the bottom. 2. **Full color** (`.k2`): cream, the Liquid Blob logo's colors, the whole
rainbow ink ad beside the buttons. 3. **Blue, updated** (`.k3`): the card he has, amber main button, the new business owners ad (4:5).
All three: five products in the title, "Call now and get a quote" with 281-882-9198 as the main button, same photo, links, address and QR code.

- Card styles use container units, so the same markup works inside a preview phone and full screen. Only checked at preview size: before going live test 320, 360, 390, tablet, computer and phone on its side.
- Videos: 720 wide, H.264 High 4.0, 4.6 to 5.5 MB, sound copied from the finished masters. The arena and ink ads play **music only** (`MUSIC_ONLY=1 SONG_OK=1 addmusic.sh`),
  because Sarah's lines in them are free ElevenLabs takes that still need re-recording. The business owners ad has its vidIQ voice.
- Going live: build the pick into `tools/card/build_card.py` in the website repo on its own branch, update the note in `otis-williams.vcf`, the page description and `share-card.jpg`,
  keep `/card/?v=b`, run meridian-prelaunch-qa, then his yes.

**28 Dec, "Let's try ad number 9."** `index.html` now shows the California coast ad (`v/coast.mp4`, music only, That Technology Beat, 32.4 s, 5.7 MB) on all three looks.
Look 1 is dressed in walnut and bronze and look 2 in cream and ocean blue, both with his name in Cormorant Garamond (the ad's own face); look 3 keeps its blue.
`first-ads.html` is the first page (arena, ink, business owners); its videos are still on the artifact.

**28 Dec, his pick: look 2, "Light and bright"** with Ad 9, and "I don't want the volume button on it." Built for the website on branch `claude/card-light-bright`, **live since 29 Dec 2026** (website commit 0b182bd, on his "Put new card live"): `tools/card/build_card.py`,
the ad starts by itself and a tap on it turns the sound on, saved contact and link picture (`share-card-2.jpg`, also used on the home page) updated, `/card/?v=b` now opens the old animated card at `/card/animated/`.
Checked at 12 screen sizes from 320x568 to 1440x900: no scroll, no cut labels, nothing under 40 px to tap. `index.html` here is now the card plus the ad about it; `three-looks-ad9.html` and `first-ads.html` are the earlier pages.
