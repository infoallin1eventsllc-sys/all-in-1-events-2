# The colour Meridian mark, cleaned up (29 Dec 2026; waiting for Otis's yes)
Otis: "on my digital card, the logo looks funny. It needs to be fixed. Anywhere that it looks like that on all Meridian interface products need to be updated and look properly ... To me, it looks warped."
- Cause: `m-color.png` on the card is a cut-out of a Higgsfield video frame, 296 px, 2.3% too narrow (width/height 1.004; his original is 1.027), ragged edges. Every colour version from
  `promo-ad/product-ads/ending/recolor_mark.py` also has dark smoke across the legs (shading pushed too hard), so small copies look bent.
- Fix: `make.py` draws the same shape from measurements of `meridian-mark.png` (98.9% overlap at 342 px) as vectors with smooth colours. `color` for light grounds, `aurora` for dark.
- His grey mark (website, emails, covers) is the original and stays.
- Before and after: https://claude.ai/artifact/FnthuuMwoWFELptH7KxywF (`index.html`).
## After his yes
1. Live card: replace `public/card/m-color.png` in the website repo with the vector (his yes covers this exact change), check, put live.
2. Card ad (4 sizes): `card-show-ad/img/m-color.png` and the Liquid Blob ending frames.
3. Liquid Blob ending: swap the held logo for the clean one after the drops settle. Ads: fashion, coast, arena, event-package, event-citrus, yard, fit, estate.
4. Dark endings (`swarm`, `glass`): replace `logo/mark-aurora.png` with a 1026 x 999 render of the vector, render the endings again, rejoin the picture with each ad's own sound. All the other ads but `day` (grey, right).
5. New Drive files, `ads.json` ids and sha256, daily page copies, then the ad check, before 1 Jan.
6. Digital card 3D films (`profile-3d-ad/ui.html`). The Instagram and Facebook films use the grey mark: nothing to change on this morning's posts.
