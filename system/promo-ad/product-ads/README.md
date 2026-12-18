# Product ads: Agent CRM and Hiring portal (started 14 Dec 2026)

Otis: two ads in the swarm cursor style, "someone talking over it, showing how the product works for their particular niche."
- Voice: Sarah (vidIQ voice EXAVITQu4vr4xnSDxMaL), 28 vidIQ credits, lines in `scripts.json`.
  Listening page: https://claude.ai/artifact/4ZvjygsFf3fLnYUNU5tiHH (audio kept in the session scratchpad, not in git).
- Ad research (playbook 12c, 0 credits): real estate tech, Century 21 Keim "16 AI-powered tools working for you 24/7"
  (418 days, video); hiring software, Back Door Hire Solutions "Death, taxes, and back door hires" (818 days, video,
  one blunt problem line). Ideas only.
- Agent Dashboard repo, branch `claude/realestate-remodel-templates` (commit 451cc45): two new templates,
  "Real estate team" (Harbor Lane Realty) and "Remodeling & roofing" (Stonegate Builders); 43/43 tests pass.
  Not merged, not on the website. Screens: https://claude.ai/artifact/KQYxvewfCnXae5BcYUTxXM
- Next: CRM ad (swarm builds the real estate setup over the hook, then a hot lead is scored, the follow-up is drafted
  and "You" taps Apply, captions from Sarah's lines, logo ending), remodel version, then the Hiring ad (careers page
  + board with a stub API), four shapes each, review page.

## CRM ad build (14 Dec, evening)
- `crm/room-crm.html`: the swarm room (copy of agent-swarm-ad/room.html) with `#preset=realestate|remodel`, the preset's
  agent names on the cursors, Sarah's lines as the typed captions, a time warp (the swarm build plays at about 2x
  under the hook and "Meet your Agent CRM"), and a new phase from 10.6 s: the hottest lead is highlighted, its record
  opens, the demo's own "Draft a follow-up" writes the email (the cursor tag is the agent the demo names), an
  "Approve, save to Gmail drafts" button is clicked by "You" and turns into "Saved to Gmail drafts · nothing sent"
  (what the live Agent Dashboard's Apply does; the public demo itself only offers Copy). Camera reads the email at 2.15x.
- `crm/render.cjs` (SITE, PRESET env), `crm/mix.py` (Sarah + Meridian's own score landing on the cut + own effects,
  -16 LUFS), `crm/build.sh` (cut to the clean logo ending at 20.8 s, Agent CRM plate, 26.6 s, four shapes).
- The render site (room + the dashboard's public build from the templates branch + fonts) lives in the scratchpad.
- First cut, real estate 9:16: https://claude.ai/artifact/GngStEGidhA5yLA9dZ9ps1
- Hiring ad: the hiring API's `npm run dev:local` runs the real API, database and board locally (needed `chmod 777 .local`
  as root); film the real board.

## Hiring portal ad build (15 Dec 2026, `hire/`)
Otis, asked whether a swarm ad exists for the hiring pipeline API: there was none. "Yes, begin now."
- `hire/room-hire.html`: the same dark room, monitor and keyboard as the CRM ad, filming the REAL Meridian Hire board
  (repo `meridian-hiring-api`, `npm run dev:local`, port 8787). 23.0 s of body, Sarah's `hire_hook_a` + `hire_body_staffing` + `hire_end`.
  1. Hook (0 to 4.7 s): a plain mail client fills with 80 unread job applications. This inbox is the only illustration.
  2. Build (4.75 to 6.95 s): the swarm arrives; every email flies off and becomes a card on the board. The five lead cursors
     are named after the parts of the portal (Careers page, Applications, Pipeline board, Stage history, Webhooks), not AI agents:
     the hiring product has no agents and the ad does not claim any.
  3. A candidate applies on a phone (6.95 to 9.9 s): the real apply page of one job, a real submit with a tiny PDF résumé.
  4. The new card lands on the board (10.35 s), then "You" drags it Applied to Interview (13.2 s) and an offer to Hired (14.3 s):
     both are the board's own `moveStage` calls, and its own message is shown after each.
  5. "What the API recorded" (15 to 19 s): the real audit log and the three delivered webhooks, with three chips
     ("Your CRM", "Your HR system", "Your team chat") showing where a firm would point them. The chips are labels of ours.
  6. Wide on the whole board (19 to 23 s), then the ending.
- Hidden for filming: the two-minute guide, the "sandbox · deleted in 24 h" note, Source and Start over, the footer, the
  job's city line on the apply page (no city in Meridian's own ads). The "Sample data" pill stays.
- `hire/render.cjs`: serves the room and passes every other request to the hiring API on the same origin (it drops the
  board's frame and content-security headers, and serves Geist from `roomfonts/` instead of Google Fonts).
  `renderAd(t)` returns a promise, so each real API call finishes before its frame is taken. Frames must be rendered in order.
- `hire/reset-local-limits.sh`: the demo allows 5 practice companies an hour per network; this clears that counter in the
  LOCAL dev database only, once before each render.
- `hire/mix.py`: Sarah + a licensed song + effects taken from the room's own cue list. `crm/build.sh` now takes `CUT`
  (22.6 for this ad; the logo lands as Sarah says "Meridian Interface").
- Endings: `ending.html` takes `preset=hiring` ("Hiring Portal", its two lines, the five part names). All four styles checked.
- Songs licensed for this ad (Adobe Stock, free): "Positive Corporate Uplift (loop) 1" 526743447 (MOFF 13.4),
  "Great Business Day 18sloop" 675781781 (MOFF 0), "The Signs Of Progress" 511566807 (MOFF 7.4). Otis picks; none is final.
- First cut, Reels shape, with the three songs and ending C: https://claude.ai/artifact/4PhRbReWeg2D9hLqozyfxU
- Build:
```
(in the hiring repo) npm run dev:local
hire/reset-local-limits.sh HIRING_REPO
SITE=SITE node hire/render.cjs 9x16 FRAMES/fr-hire-9x16 all            # SITE holds room-hire.html and roomfonts/
MARK=aurora node ending/render.cjs ENDSITE swarm 9x16 FRAMES/end-swarm-hire-9x16 all hiring
MOFF=13.4 CUT=22.6 END=6.6 python3 hire/mix.py VOICE.mp3 SONG.wav SFX FRAMES/fr-hire-9x16/cues.json FRAMES/end-swarm-hire-9x16/cues.json mix.wav
CUT=22.6 END=6.6 crm/build.sh FRAMES hire mix.wav swarm OUT
```
- Open: his song and ending choice, then the four social shapes. Home care version (Sarah's `hire_body_homecare`) not built.
- Merging the 6 Dec swarm film (Agent CRM) with this hiring ad: Otis asked if it could be done (15 Dec), then put it on hold:
  "Maybe that's too long for an ad. People don't watch that long. Let's hold off on it. I'll come back to it later."
  Do not build it until he asks. Frames of all four shapes of the hiring ad are rendered; song and ending still his to pick.

## Hiring ad in all four shapes (16 Dec 2026)
Otis: "Let's fit the hiring portal ad for all social media platforms."
- Body frames were already rendered per shape (each shape has its own room layout: no crop, no blurred sides). The swarm
  ending (aurora M, `preset=hiring`) was rendered for 4:5, 1:1 and 16:9 to match the 9:16 one.
- Built with `CUT=22.6 END=6.6 MAXRATE=3000k crm/build.sh` and the three existing mixes (same picture, three songs):
  12 files, 29.2 s, H.264 High 4.1, about -16 LUFS, about 11.5 MB each (review size; a posting master is the same build
  without MAXRATE).
- Checked per shape: captions whole and inside the safe area, the hand-over to the ending, the ending's text and button.
- Review page (shape and song switch): https://claude.ai/artifact/Mr5uCKdvaokMKgJeY8d2Ma
- Open: his song pick (then four final files), ending and logo colour if he wants another, posting (nothing is posted).

## Covers for the hiring ad (18 Dec 2026)
Otis: "Let's configure the hiring portal ad for all social media and make sure it has a cover."
- The four shapes were already built (16 Dec). The scratch copies were lost in a container change, so the 12 finished
  files were read back from the 16 Dec review page (https://claude.ai/artifact/Mr5uCKdvaokMKgJeY8d2Ma; its published
  files are the only copies until the ad is rebuilt).
- Covers, one per shape, in `hire/cover/`: the board frame at second 11.6, bottom plate, "Hiring Portal":
  `cover.cjs VIDEO --at 11.6 --headline "Hiring Portal" --edge 1010` (9:16), `--edge 860` (4:5), `--edge 700` (1:1),
  `--edge 800` (16:9). The edge sits just above each shape's caption strip, so the plate hides the ad's own caption.
- The 16:9 file trips the blank-first-frame warning; looked at, it opens on the empty inbox screen, not a blank frame.
- Page with the covers, the three songs and the proposed caption: https://claude.ai/artifact/829Wi2gqypPf23g51xTts5
- Open: his song pick, then posting on his word (Facebook and Instagram through the connections with the cover;
  TikTok, YouTube, LinkedIn and X are not connected, he posts those). Nothing posted.
- Same day, Otis: "I don't see a cover on the front page before it starts... Every time an ad is produced, it has a
  cover for it." The 12 files were rebuilt with `--bake 0.5 --maxrate 3500k`: the cover is the first half second of
  each file (15 frames), sound moved by the same half second, 29.7 s, about -16.4 LUFS, H.264 High 4.1. Checked in
  every shape: frames 0 and 14 are the cover, frame 15 is the ad's first frame. The page now plays these files.
- Same day, Otis picked the song and asked for it posted: "The song I picked was The Signs of Progress. Let's polish it
  and post it on my Meridian Interface social media accounts. Instagram, Facebook, TikTok, LinkedIn."
  Final files: the progress version, `cover.cjs --bake 0.5 --crf 17 --maxrate 4000k`, with the new 0.2 s dissolve from
  cover to ad. Posted with the cover: Instagram https://www.instagram.com/reel/DhGDO5cBdjd/ and Facebook
  https://www.facebook.com/reel/1518163976898510/ . After he connected both: LinkedIn was posted on his own profile, which was the wrong account; he
  deleted it (the sign-in cannot post to a company page, so LinkedIn is open); TikTok refused a direct post, so the
  video is a draft in his @kingcali415 inbox for him to post. The final files are on the review page (9:16) and in scratch only; rebuild the
  other shapes from the 16 Dec page's progress files with the command above.
- He then chose to post TikTok and LinkedIn by hand ("Just print it up for me to do it manually"). Kit page with the
  files, words and steps: https://claude.ai/artifact/TqUXAkiST7ywWVxq7FpzJf . For the next ad, make this kit page from
  the start for any platform that is not connected: files too large for email (over about 7.5 MB) can be saved from a
  page that declares the downloads capability.
