# The redrawn clean colour mark: NOT IN USE (29 Dec 2026)
Otis picked "B same as ads" for his card: the shaded logo from the ad endings, as a sharp cut-out. Rule: CLAUDE.md, "The colour logo: the one from the ads, everywhere". What follows is the record.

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
- Asked A clean or B same as the ads (https://claude.ai/artifact/FnthuuMwoWFELptH7KxywF): he picked B. B is cut from the Liquid Blob ending's held frame (552 x 553, the ads' own proportions; Claude's word "straightened" on the page was wrong, the gain is sharpness and clean edges). Live on the card with its link picture `share-card-4.jpg`; also `meridian-client-email/assets/otis-card.jpg` and the two `m-color.png` files. The finished card ad and 3D card film were made with the older cut-out of this same logo and are not rendered again: at the size the card has on their phone screens the two cannot be told apart.
