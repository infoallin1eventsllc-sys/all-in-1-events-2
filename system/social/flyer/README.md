# Meridian flyer with a QR code to his digital card (29 Dec 2026)

Otis: "Create me a flyer for my meridian interface using a QR code on the flyer. that connects to my digital business card. so I can post it on all my social media platforms."

- Preview (private): https://claude.ai/artifact/VB4RMotPqQEdd7J3hnk5Va (slug `e4276d85-6131-4edd-9395-6271ad6b2191`, source `preview.html`). Two looks, light and dark, each in 4:5, 1:1, 9:16 and 16:9. **Not posted: he posts it himself.** Waiting for which look he wants.
- On it: the colour logo (on a light tile in the dark look), "Get your business noticed", the five products, his live card on a phone (a picture of meridianinterface.com/card taken 29 Dec), the QR code with "Scan to open my digital card" and meridianinterface.com/card, "Call now and get a quote 281-882-9198". No city, no prices.
- QR: `qr.svg`, https://meridianinterface.com/card/ , error level Q. Read back by a decoder from all eight pictures at full size and at 540 px wide; the wide one is too small to scan below about 540 px wide.
- Build: put `card.png` (the card at 390 px wide, 3x), `mark.png` (`/brand/meridian-mark-ads.png`) and the two fonts beside `flyer.html`, then `node render.cjs <folder>`. `flyer.html?d=a|b&f=4x5|1x1|9x16|16x9`.
- Files: his private Drive work folder, "Meridian flyer with QR code (29 Dec 2026)" `1h_p9zNLNuqH1cMuQvtE9eHg5D3J6eK-m` (eight JPEGs).
- Caption on the preview page. In 9:16 everything sits between y 270 and 1560, clear of the apps' own buttons.
