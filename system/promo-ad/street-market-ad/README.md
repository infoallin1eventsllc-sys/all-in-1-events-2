# Street Market ad (9 Dec 2026)

Otis: "the street market owner is incomplete. Let's complete it." Source: his Higgsfield clip
`b7ac3339-fed0-4d8b-bad8-ed91ccab5571` (Kling 3.0, 6 Nov, 15 s, 9:16, no sound): a small-business owner at a
golden-hour street market. The prompt asked for three points and arms wide at the end; the clip came out as smiles
to camera (0 to 5.5 s), then pointing to frame left almost all the way to 14 s, no arms-wide finish.

What it became (21 s, no credits used):
- 0.35 to 5.6 s: "Run a small business?" then "Let's get you seen." (white caption cards, y 1096 to 1240).
- 6.0 / 8.6 / 11.2 s: a phone pops in where she points, each with a tag: "A website / that works on every phone"
  (his Fog City Roasters demo, top part only so no prices show), "Video ads / that stop the scroll" (his Wheatpaste
  Wall ad playing), "A live digital card / with your ad playing on it" (his own card, `otis-card-animated.jpg`
  from the client-email kit, with his PC Flat ad playing in its video window). Whoosh + pop on each.
- 13.85 to 14.5 s: 7 percent push-in and fade to the navy ending plate, then the clean logo ending
  (`../end-card/meridian-logo-ending-clean-9x16.mp4`) with "Your business, seen." / "Websites, video ads and digital
  cards. Book a 1-on-1 appointment." / blue meridianinterface.com pill from 2.0 s (text y 898 to 1240).
- Music: "Summer Upbeat Light House" (Adobe Stock free collection, licensed; not kept in this repo), -17 LUFS,
  4 s raised-cosine fade under the logo. Peak -2.7 dBFS after lowering the effects 3 to 4 dB.

Build: `ad.html` is the overlay (540x960 @2x, `window.render(t)`), rendered as transparent PNGs with the kit's
`rn.cjs ... png`; it needs `hk.woff2`/`in.woff2` (website `public/fonts/`), `base.js`, and frame folders
`w/site.jpg` (Fog City phone screenshot, 780 wide, top 2840 px, scaled to 280), `v/` (Wheatpaste 1.0 to 3.9 s at
24 fps, 280 wide), `c/` (PC Flat 16:9 raw 2.0 to 4.9 s, 280 wide, plus `card.jpg`). `end.html` renders the ending
text (1080x1920 transparent). `build.sh` joins picture and sound.

Safe zones (fixed on review): phones at left 44, top 190 (CSS px), so tags sit below the Reels top 270 px and 50 px in from the 4:5 edge.

Shapes: 4:5 crop y=150; 1:1 crop y=228 for the clip and y=360 for the ending; 16:9 the 9:16 as a rounded 608x1080
card on the navy plate (1:1 ending crop with the outer 4 px columns stretched to the edges, no blur).

Review page: https://claude.ai/artifact/DRW14eWa3ziJrHUFHSVRk8 .

Posted 9 Dec 2026, 23:02 UTC, on his word ("Add the video to my Meridian Interface Instagram account"): Instagram @meridianinterface, Reel 18148242487611425, https://www.instagram.com/reel/DgvtmMcNd_G/ , grid and Reels tab, caption "Post as drafted" (ends "Video made with AI." and six hashtags; read back intact). Posted through Composio (account instagram_tidal-steady) from a 6.45 MB two-pass copy (2.35 Mbps) hosted in his Drive "Meridian Samples" as "Meridian Interface - Street Market Reel (Instagram).mp4" (id 1Yeqf7WinEj7fHqiegNn297WyPiyPu3gw, anyone with the link; the usercontent download link served the exact bytes, no redirect). The API cannot set Instagram's AI label (is_ai_generated reads false): Otis adds it in the app.

Facebook, 9 Dec 2026, 23:11 UTC, on his word ("Let's do the same thing for my Meridian Interface Facebook account"):
Page 1483203828202922 (account meridian-new), Reel 1936110034044192, https://www.facebook.com/reel/1936110034044192/ ,
same Drive copy and caption, published with Facebook's AI label on (`is_ai_generated: true`). Read back: published,
ready, 20.9 s, all 6,450,753 bytes uploaded, copyright check complete with no matches.
