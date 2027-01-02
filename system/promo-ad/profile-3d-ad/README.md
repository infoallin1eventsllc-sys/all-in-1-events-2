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
- Files: his private Drive work folder, "Profile in 3D, ready to post (29 Dec 2026)" (`1U-WGm9Qqots3rKBct5z-u3F_qye8CUfL`), with the three tall covers. The old phone-number set is in the trash (his word, 29 Dec).
- Run: `node ui.cjs <work>/ui`, link three's build folder to `<work>/three`, the card ad frames to `<work>/ad` and the songs to `<work>/song/<id>.wav`, then `build.sh <work> ig|fb|card 9x16|4x5|1x1|16x9`.
- Nothing is posted without his word and the account named. LinkedIn's right page is still not named; TikTok @kingcali415 is still to be confirmed.

## The card film with the approved logo (31 Dec 2026)
Otis: "I have a 3D phone ad for my digital card. I want to post it onto Instagram." The finished files showed the old, squeezed logo on the card, so the tall one was re-rendered with `img/m-color.png` (his "B same as ads"); every other thing is the same (sound copied, 447 frames, QR read back).
- File: Drive `1MkTcBDhlq7I8KpN1b2SiHCMA06nYnDKD`, 7,056,189 bytes, sha256 `afc28e66...`; preview and caption: https://claude.ai/artifact/D2dTuYrMZFLqu7eqiyXJ5n ; caption `CAPTION-card-instagram.txt`.
- NOT POSTED: waits for his choice (he posts from his phone, or Claude posts to @meridianinterface). The feed, square and wide card files, and the old tall one, still show the old logo: re-render before using them.
- To re-render: card ad frames are `public/card/video/card-coast.mp4` of the website from its 16th frame on (it opens on a half-second cover), at 678x1206; three 0.180.0 from npm; about 4 minutes in four parts. The song need not be fetched: copy the sound from the old file.

## The tall shape that fits Instagram: `F=9x16fit` (31 Dec 2026)
Otis, after loading it on Instagram: "It does not fit in the frame. It's too big. It needs to be readjusted." The first tall cut had close-ups that ran off every side, buttons that were cut off at the edges, and a cover phone under the caption.
- `9x16fit` keeps the whole phone and every part inside x 60-1020, y 270-1470 (right edge 940 below the middle). No close-ups. Use it for every tall post of these films; `9x16` is the old one. Only the card film has its shots set for it; give ig and fb their own before using it for them.
- `node boxes.cjs <this folder> <work folder>` lists where each part goes on the picture and names anything outside.
- Finished file: Drive `1Ra4_BwwtQCJcXUhP2_oQ7hqAVIPOYk3_`, 7,084,100 bytes, sha256 `5e4d1046...`. The one before is renamed "OLD too big".
- The Facebook reel of 31 Dec (1682004142782492) is the old, too big cut: replacing it needs his word.
- **Sharper cut, same day.** "This time when I posted it, my picture was all blurry. It didn't even show clear throughout the ad." His photo was small and always moving, and the file had been held to 3.8 Mbps for Drive's upload limit; Instagram squeezes it again. `9x16fit` now: photo 1.3x on the card, 2.25x when it lifts out, 1.75x on the last screen; drift a third of before; much less motion smear; brighter screen; 6.6 Mbps (`covers-light/enchq.sh`). Checked by squeezing old and new to 720p at 1.2 Mbps and comparing. File: `meridian-3d-card-instagram.mp4`, 12,372,492 bytes, sha256 `cfcf9bd3...`, sent to him in the chat.
- He wants finished videos handed to him **in the chat** to download ("I'd rather download it from the chat"), not through Drive.
- **Fits the computer view too (1 Jan 2027).** His screenshot of the posted reel on a computer: the phone and QR code cut off at the top. Instagram shows the middle square there (y 420-1500). `9x16fit` now keeps everything inside x 60-1020, y 450-1470 (`boxes.cjs` checks that zone): shots a little further back, parts closer together, ending moved down, fly-in no longer leaves the left edge, cover 3 laid out inside the square. Checked on every frame: nothing but background outside the square after the cover; QR code read back from the square. File: `meridian-3d-card-instagram-v2.mp4`, 12,259,904 bytes, sha256 `86143660...`, sent to him in the chat.

## The TikTok shape: `F=9x16tt` (1 Jan 2027)
Otis: "3D business card. Formatted. For TikTok." The Instagram cut put the QR code under TikTok's buttons and "Scan, book a time, get a quote" under its caption.
- Same film, everything inside x 60-930, y 240-1260 (TikTok's own ad template, the strictest of the published figures: 240 top, 660 bottom). Use it on TikTok only; `9x16fit` stays the one for Instagram and Facebook.
- `node boxes.cjs <this folder> <work folder> 9x16tt` checks that zone. Render in four parts (`PART=0/4`), then `covers-light/enchq.sh` with cover `covers-light/covers-tiktok.html` (cover 3 moved up 130 px) and `-crf 11.5`.
- File `meridian-3d-card-tiktok.mp4`, 12,969,323 bytes, 14.9 s, 6.96 Mbps, sha256 `b17d4d72...`, sent to him in the chat with the cover. Words: `CAPTION-card-tiktok.txt`. QR code and face checked after squeezing to 720p at 1.2 Mbps. Not posted.

## The card film's QR code opens the card (1 Jan 2027)
Otis, after posting the TikTok cut: "That QR code is supposed to go to the digital card, not the make an appointment." `img/qr-card.png` now holds `https://meridianinterface.com/card/` and the line under it reads "Scan to open my card" (card film only; the ig and fb films still open the appointment form).
- Both tall cuts re-made from frame 262 on (`FROM=240`; earlier frames identical), code read back at four moments after squeezing to 720p, clear areas checked on every frame. Both sent to him in the chat.
- TikTok: `meridian-3d-card-tiktok-v2.mp4`, 12,751,085 bytes, sha256 `898ece8f...`. Instagram and Facebook: `meridian-3d-card-instagram-v3.mp4`, 12,881,619 bytes, sha256 `a137b529...`. Every earlier card file, and the feed, square and wide shapes, have the wrong code: do not use them.
