# Profile in 3D (29 Dec 2026, three previews, no pick yet)

Preview page: https://claude.ai/artifact/9eeu93RcpnFPopiqwWGp1e

Otis, with a screenshot of a prompt Sergey Glov had posted 11 hours earlier: "I want to use this prompt for my ad and my Facebook and Instagram. Can we create some previews or samples?" He thought it might be in his
library; it is not (checked against all 854 video prompts). The prompt itself is not kept in this public repo.
Read as three previews: 1 his Instagram profile, 2 his Facebook page, 3 his ad (his digital card with the coast ad playing on it). 9:16 for Reels; the prompt asks for 16:9, so that shape comes with the one he picks.

- Built in code (three.js 0.180, `scene.js`), free: titanium phone, black studio with strip lights, camera speed ramps, parts of the page lifting out on springs and landing back exactly in place, motion blur
  (up to 36 moments per frame, added in linear light), then the name. The burst lands on the song's drop. A photo-real AI version would need Higgsfield, his yes to the job and its cost.
- Real content only, read (never written) through his connections on 29 Dec: bio, 13 posts / 45 followers / 107 following, the six newest reel covers, Page category, phone, site. The Facebook follower count (5) is left off.
  Facebook's picture server is blocked from the workspace, so the cover and profile picture are the ones made for the Page in `system/social/facebook`.
- Songs (he picked the first two himself before): Don't Slow Down 2244551675 (drop 31.39 s), Upbeat Electronic Corporate 462873852 (18.005 s), Epic And Cinematic 449233697 (36.03 s).
- Run: `node ui.cjs <work>/ui`, link three's build folder to `<work>/three` and the card ad frames to `<work>/ad`, `build.sh <work> ig|fb|card`, `mix.py`, `index.html` = the page.
- Not done until he picks: baked cover, 4:5, 1:1 and 16:9, a call to action. Nothing is posted without his word and the account named.
