# The colour Meridian mark, cleaned up (29 Dec 2026; waiting for Otis's yes)
Otis: "on my digital card, the logo looks funny. It needs to be fixed. Anywhere that it looks like that on all Meridian interface products need to be updated and look properly ... To me, it looks warped."
- Cause: `m-color.png` on the card is a cut-out of a Higgsfield video frame, 296 px, 2.3% too narrow (width/height 1.004; his original is 1.027), ragged edges. Every colour version from
  `promo-ad/product-ads/ending/recolor_mark.py` also has dark smoke across the legs (shading pushed too hard), so small copies look bent.
- Fix: `make.py` draws the same shape from measurements of `meridian-mark.png` (98.9% overlap at 342 px) as vectors with smooth colours. `color` for light grounds, `aurora` for dark.
- His grey mark (website, emails, covers) is the original and stays.
- Before and after: https://claude.ai/artifact/FnthuuMwoWFELptH7KxywF (`index.html`).
## What he decided (29 Dec 2026)
"Use fixed logo", then: "I just wanted the digital business card to be fixed ... We don't have to do all 21. I actually like the shaded ending on the ads for the clients."
- Done: the live card (website commits bb88ff8, f141ce4: logo, link picture `share-card-3.jpg`, and the card's own ad, see the open question), the card picture in the client email (`meridian-client-email/assets/otis-card.jpg`),
  `card-show-ad/img/m-color.png` and `profile-3d-ad/img/m-color.png` (the card on the phone screens).
- Not done, on his word: the endings of the ads. The 21 client ads, their Drive files and links, the daily page and the ads page were never changed.
- Then: "I'm trying to say I like the logo, the way it looks on the ads". The ad on his live card is back to the approved file (`card-coast.mp4`, its shaded ending untouched).
- Open question to him, on https://claude.ai/artifact/FnthuuMwoWFELptH7KxywF: the small logo at the top of his card, A clean (live now) or B the same shaded logo as the ads, straightened. The card ad and the 3D card film wait for that answer before they are rendered again.
