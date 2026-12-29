# Profile in 3D (29 Dec 2026, finished: "Finish all three")

Preview page: https://claude.ai/artifact/9eeu93RcpnFPopiqwWGp1e

Otis, with a screenshot of a prompt Sergey Glov had posted 11 hours earlier: "I want to use this prompt for my ad and my Facebook and Instagram. Can we create some previews or samples?" He thought it might be in his
library; it is not (checked against all 854 video prompts). The prompt itself is not kept in this public repo.
Read as three previews: 1 his Instagram profile, 2 his Facebook page, 3 his ad (his digital card with the coast ad playing on it). 9:16 for Reels; the prompt asks for 16:9, so that shape comes with the one he picks.

- Built in code (three.js 0.180, `scene.js`), free: titanium phone, black studio with strip lights, camera speed ramps, parts of the page lifting out on springs and landing back exactly in place, motion blur
  (up to 36 moments per frame, added in linear light), then the name. The burst lands on the song's drop. A photo-real AI version would need Higgsfield, his yes to the job and its cost.
- Real content only, read (never written) through his connections on 29 Dec: bio, 13 posts / 45 followers / 107 following, the six newest reel covers, Page category, phone, site. The Facebook follower count (5) is left off.
  Facebook's picture server is blocked from the workspace, so the cover and profile picture are the ones made for the Page in `system/social/facebook`.
- Songs (he picked the first two himself before): Don't Slow Down 2244551675 (drop 31.39 s), Upbeat Electronic Corporate 462873852 (18.005 s), Epic And Cinematic 449233697 (36.03 s).
- Finished on his "Finish all three": 12 files (tall 9:16, feed 4:5, square 1:1, wide 16:9), about 14 and 15 s, each opening on its cover for half a second ("See our work", "Find us on Facebook", "My live card"),
  each ending on the name, meridianinterface.com and a QR code ("Scan, book a time, get a quote") that opens the appointment form: Otis, 29 Dec, "It should be a QR code instead of my phone number". The first set ended on the phone number and is replaced. `img/qr-<k>.png` holds the codes. The code has its own place beside the phone and never touches or covers it (Otis, 29 Dec: "The QR code cannot land on the phone at the end of the ad."). In 9:16 the name and number sit above y 1250, clear of the apps' buttons.
  The parts spread wider in the wider shapes (`Z` in `scene.js`); nothing is cropped from the tall one.
- Checks: H.264 High 4.1, 0 decode errors, fast start, -16 LUFS, peak -1.9 dB, 6.9 to 7.1 MB, contact sheets of all shapes looked at.
- Files: his private Drive work folder, "Profile in 3D, ready to post (29 Dec 2026)" (`1U-WGm9Qqots3rKBct5z-u3F_qye8CUfL`), with the three tall covers. Use the names with "QR"; those without it are the old phone-number set.
- Run: `node ui.cjs <work>/ui`, link three's build folder to `<work>/three`, the card ad frames to `<work>/ad` and the songs to `<work>/song/<id>.wav`, then `build.sh <work> ig|fb|card 9x16|4x5|1x1|16x9`.
- Nothing is posted without his word and the account named. LinkedIn's right page is still not named; TikTok @kingcali415 is still to be confirmed.
