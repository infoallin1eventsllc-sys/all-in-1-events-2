# Digital business card ad (1 Dec 2026)

Meridian Interface ad selling digital business cards to entrepreneurs and business owners.
Made in code from Otis's live card (meridianinterface.com/card); no generation credits.
Otis liked both voices and asked to keep both.

| Folder | Voice | Length |
|---|---|---|
| `out/sarah/` | Sarah (vidIQ voice EXAVITQu4vr4xnSDxMaL) | 39 s |
| `out/eric/` | Eric (vidIQ voice cjVigY5qzO86Huf0OWal) | 37.2 s |

Each folder has all four shapes (9x16 Reels/TikTok/Shorts, 4x5 feed, 1x1 square, 16x9 YouTube/LinkedIn/X/web).
Music: Sunshine State (Adobe Stock 353745496, free collection) from 24 s, about 10 dB under the voice; mix -16 LUFS.
Ending: the clean logo ending, then "Digital Business Cards / For entrepreneurs and business owners." and the meridianinterface.com pill.

## What the voice says (one line per scene)
1. Paper business cards get lost, and so do the customers who had them.
2. Meet your digital business card from Meridian Interface.
3. With one tap, customers can call you, email you, or book an appointment.
4. One more tap saves you right in their phone, so they never lose you.
5. Your video plays right on the card, so they see your work before they call.
6. Share it by text, link, or QR code, and update it anytime. No reprinting.
7. Digital business cards, for entrepreneurs and business owners. Get yours at meridianinterface.com.

## Rebuilding
`src/ad.html` is the animation (`#fmt=9x16|4x5|1x1|16x9`, `window.render(t, tReal)`); `src/render2.cjs` renders frames
with the scenes stretched to the voice (`SCN` = scene start times); `src/build3.sh` (Sarah) and `src/build2.sh` (Eric)
make the endings, mix and encode. They expect the working folder layout of the session scratchpad: `img/card.png`
(card screenshot 1170x2532), `img/reel2/` (card-d.mp4 frames from 7.5 s at 30 fps), `img/otis.jpg`, `img/qr.svg`,
`img/ending.mp4` (the clean ending), the two woff2 fonts, and `endt/end-<fmt>.png` (render.cjs with END=1).
Trimmed voice lines are in `voice/<name>/t1..t7.wav`.
