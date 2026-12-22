# Event planner ad (16 Dec 2026)

Otis: "An event planner would need a website, ads, digital cards, flyers to promote on their platforms. I need an ad
that showcases that." (He first asked what products help event planners; a live event page was built by mistake, see
`system/products/live-events/`. This ad is what he meant.)

- **Restyled 16 Dec, same day** (Otis: "I don't like the color... It needs to look beautiful, eye-appealing, draw
  customers and clients in", then "it needs to be fun... the blue and yellow just doesn't, it's too dark. It needs to
  be more party planning, event, fun style", and "the information is good"). The night-sky navy and yellow are gone.
  New look: hot pink backdrop with moving confetti; the sample event is now "Sunset Social" by "Poppy Events" on cream
  paper with one big balloon photo, a heavy serif title (Abril Fatface) in the photo's own pink, balloons cut from the
  photo bobbing in front of the title, and a halftone fade (playbook 10n, from the poster reel he uploaded). Words,
  order, timing, songs and the ending are unchanged.
  Photo: Jason Leung on Unsplash (id FAsrFrWSIqA, free licence), `img/balloons.jpg`; the balloon cutout
  `img/balloon.webp` was made here with `cut-balloon.py` (no outside service, no Higgsfield).
- **What it shows:** one made-up event ("Sunset Social", planner "Poppy Events") promoted four ways in one look:
  a website, video ads, a live digital card, flyers. Four empty outlines fill one by one, then all four sit together
  with the ad as Reels, Feed and Square posts. Ends on the red carpet premiere ending (`ending.html#preset=events`,
  "Event Package"). 24.8 s (17.4 s body + 7.4 s ending). No voice; built in code; no Higgsfield.
- **Ad research (playbook 12c, 0 credits):** Meta Ad Library, "event planner" and "event flyer design". Longest runners
  show the finished event as proof (Mariella Santoni Wedding & Events, 982 days, video) and a design shop lists
  everything it makes in one ad (Red Stick Designs, 1,322 days). Idea taken: show all four pieces as one visible list.
- **Two openings (12d):** A "Planning an event? Here is everything it needs to get seen." B "Great event. Empty seats?
  Here is how it gets seen." B is built in 9:16 only.
- **Songs licensed (Adobe Stock, free), his to pick:** "Let's Go Party" 1536841701, "Nu Disco Dance (Loop A)" 1536842481,
  "Energetic Summer Pop Party" 625494438.
- **Flyers are new for Meridian.** `flyer.html` is the first sample flyer (letter size, 2550 x 3300 px); the code on it is
  a drawn stand-in, not a working code.
- Files: `ad.html#fmt=9x16|4x5|1x1|16x9&hook=a|b` (each shape has its own layout; 9:16 keeps words inside the safe area),
  `render.cjs`, `mix.py`. Fonts (hanken5, hanken7, abril) go in `fonts/` and `img/` goes beside ad.html in the render site.
  `ad.html` also takes `&bg=cream` (cream backdrop instead of pink; not used).
- Build:
```
node render.cjs SITE 9x16 FRAMES/fr-ev-9x16 all a          # and 4x5, 1x1, 16x9; hook b: fr-evb-9x16
MARK=aurora node ../product-ads/ending/render.cjs ENDSITE premiere 9x16 FRAMES/end-premiere-ev-9x16 all events
CUT=17.4 END=7.4 python3 mix.py SONG.wav SFX FRAMES/fr-ev-9x16/cues.json FRAMES/end-premiere-ev-9x16/cues.json mix.wav
CUT=17.4 END=7.4 MAXRATE=2500k ../product-ads/crm/build.sh FRAMES ev mix.wav premiere OUT
```
- Checked: stills of every scene in all four shapes, the hand-over to the ending, 15 files at 24.8 s, H.264 High 4.1,
  -14.7 to -15.1 LUFS (the crowd in the ending lifts it about one unit above the usual -16).
- Review page: https://claude.ai/artifact/MKD124dPQrU8XgHearr3UX
- Open: his song and opening line, a voice if he wants one (vidIQ has 14 credits until 6 Jan), posting (nothing posted).

## Three holiday versions with a voiceover, no music (16 Dec 2026, evening)
Otis: "New Year's event, Super Bowl event, Valentine's Day event", "need a voiceover explaining the products", "With no
music, I'll put my own music on it", "and make it ready for social media platforms."
- `ad.html` now takes `theme=sunset|nye|game|love` (one made-up event each: backdrop, paper and title colour, photo, the
  three cut-out things in front of the title, all words) and `vo=1` (each scene lasts as long as its voice line).
  - nye: "Cheers to 2027", violet and gold, disco ball. game: "Game Day" watch party, turf green, football.
    love: "Date Night", blush pink and red, heart balloons and heart confetti.
  - The football version says "big game" and "Game Day", never "Super Bowl" (Claude's reading: the name is an NFL trademark
    and ads that use it get taken down; told Otis, his call to change). Date shown: Sunday, Feb 14 (the real date of the 2027 game).
- Voice: Sarah (voice id EXAVITQu4vr4xnSDxMaL), eight lines made in ElevenLabs (two takes each for six lines, one take for
  two; about 0.9 k credits, about 9 cents; the free plan's per-minute limit stopped the ninth). The closing "Meridian
  Interface." is cut from her earlier `hire_end` line (`product-ads/scripts.json`), same voice. vidIQ was not used (the
  one line would have taken all 14 credits). Lines:
  "Planning a New Year's Eve party? / big game watch party? / Valentine's Day event? Here is everything it needs to get seen."
  "A website, where guests see the details and save their spot." "Video ads, sized for Reels, Stories and every feed."
  "A live digital card. Your ad plays right on it." "And flyers, with a code that opens it all."
  "One look, everywhere your guests are." "Meridian Interface."
- Sound: `mixvo.py` = voice + our effects about 9 dB quieter than the music cut, no music at all.
- Photos, all Adobe Stock free licence: disco ball 535502614, football 363609274, heart balloon 217105403, gold balloons
  382989710, game day snacks 580528520, rose on pink 313383258. Cut out here with `cut-on-white.py` (no outside service).
- Build (per theme TH and shape F; END frames are the same red carpet ending as before):
```
node render.cjs SITE F FRAMES/fr-TH-F all a "theme=TH&vo=1"        # writes cues.json and tl.json beside the frames
python3 mixvo.py VO TH FRAMES/fr-TH-9x16/tl.json FRAMES/fr-TH-9x16/cues.json END/cues.json SFX mix/TH.wav
CUT=<tl.cut> END=7.4 MAXRATE=2500k ../product-ads/crm/build.sh FRAMES TH mix/TH.wav premiere OUT
```
- Lengths: nye 29.8 s, game 29.7 s, love 30.6 s; 12 files, H.264 High 4.1, about -16.7 LUFS. Review page: https://claude.ai/artifact/F1ZPfp2kXn5sH9owQBX7d7
- Disk note: the scratch disk filled during these renders (frames stopped being written, with no error). Delete each set's frames once its videos are built.

## Voiceover on the first ad too (16 Dec 2026, late)
Otis: "Event planner ad needs voiceover." The Sunset Social ad now has the same voice treatment as the holiday three:
`theme=sunset&vo=1`, Sarah's lines, light effects, no music (his words for the holiday set: "I'll put my own music on it").
- New lines (ElevenLabs, same voice, about 370 credits): "Planning an event? Here is everything it needs to get seen."
  (`h_any`), "Great event. Empty seats? Here is how it gets seen." (`h_anyb`, second opening, 9:16 only), and a spoken
  close with the address: "Meridian Interface. Get your event package at meridianinterface.com." (`brand_1`). The holiday
  three still end on the short "Meridian Interface." cut from her hiring line; rebuilding them now picks up `brand_1`.
- **Everything the ad needs now lives in this folder**, after a container change wiped the scratch disk mid-session:
  `fonts/` (Hanken Grotesk 500 and 700, Abril Fatface, open licence, from the @fontsource packages), `img/`, `vo/` (the
  voice lines). So `SITE` is this folder itself: `node render.cjs . 9x16 FRAMES/fr-sun-9x16 all a "theme=sunset&vo=1"`.
- Not in the repo (licensed stock audio, public repo): `crowd.wav`, `firework.wav`, `shutter.wav` for the ending. License
  again from Adobe Stock (ids in `../product-ads/ending/README.md`) or copy from his Drive; the kit's other effects are in
  `.claude/skills/meridian-prospect-samples/assets/sfx/`. The ending site is `ending.html` + `../how-agents-work-v2/fonts/`
  + `ending/logo/` + `meridian-mark.png` and `meridian-lockup.png` from the meridian-brand skill.
- Length 29.1 s (21.7 s body + 7.4 s ending).

## A real balloon clip behind the opening and the last scene (16 Dec 2026, evening)
Otis asked for a Higgsfield price check on this ad, weighed a whole-ad AI pass (112 to 600 credits a shape) against one
real clip, and chose the clip: "Run the 35 credit clip", then "Approve the clip" after watching it.
- Higgsfield job 14f25684-c673-4873-a9ac-c04d7fd81336: Seedance 2.5, text to video, 5 s, 9:16, 720p, no sound, one try,
  35 credits. Kept as `img/balloons-clip.mp4`. Approved for THIS ad only; any other use needs his yes again.
- `ad.html` takes `clip=1`: the clip plays at 0.8 speed (frames blended) behind the opening line and again behind "One
  look. Everywhere.", with a soft pink shade under the words; the code confetti and backdrop circles step aside while it
  shows. Vertical clip, so 9:16, 4:5 and 1:1 only. 16:9 keeps the plain backdrop until he buys a wide clip.
- Frames are not in git. Make them before rendering:
  `mkdir -p clip && ffmpeg -i img/balloons-clip.mp4 -vf "scale=1080:1920:flags=lanczos,eq=saturation=1.28:contrast=1.04,unsharp=5:5:0.5" -q:v 3 clip/c%03d.jpg`
  (the colour lift brings the clip's pink up to the ad's own).
- Render: `node render.cjs . 9x16 FRAMES/fr-sun-9x16 all a "theme=sunset&vo=1&clip=1"`. Same voice mix as before (timing unchanged).

## TikTok commercial ad cut (16 Dec 2026, evening)
Otis: "Can you make this video? Fit TikTok's format." then "Commercial ad." Added `safe=tiktok` (9:16 only): the board is
drawn at 0.88 and moved left so every piece clears TikTok's right-hand buttons (right 150 px from mid-height down) and its
caption, sound and ad button (bottom 380 px). Words were already clear. Checked by shading those areas over five moments.
Render: `node render.cjs . 9x16 FRAMES/fr-tt-9x16 all a "theme=sunset&vo=1&clip=1&safe=tiktok"`, same voice mix.
Files: 1080 x 1920, H.264 High, 30 fps, AAC, 29.1 s, about 9 MB, voice and effects only (he adds the music).
Told him: a TikTok commercial ad can only carry songs from TikTok's Commercial Music Library or music he holds rights to.

## TikTok descriptions (16 Dec 2026)
Otis added his own song in TikTok and asked for a description. No city, no prices.
- Ad text for TikTok Ads Manager (100 characters at most), first opening: "Planning an event? We build the website, video ads, live card and flyers that get it seen."
- Ad text, second opening: "Great event, empty seats? Get a website, video ads, a live card and flyers in one matching look."
- Longer caption for a regular post: "Planning an event? Here is everything it needs to get seen. One matching look across a website
  where guests save their spot, video ads sized for every feed, a live digital card that plays your ad, and flyers with a
  code that opens it all. Tell us about your event at meridianinterface.com" plus
  #eventplanner #eventplanning #partyplanner #eventmarketing #smallbusiness

## Cover (18 Dec 2026)
Otis asked for a cover on this post and on every video from now on (`meridian-social-video`, "A cover for every video").
`cover/event-package-9x16-cover.jpg` ("Event Package", Claude's pick) and `cover/event-package-9x16-cover-option-2.jpg`
("Planning an event?"), both from second 21.3 of the TikTok-safe 9:16 cut with the plate on top:
`node ../../../.claude/skills/meridian-social-video/scripts/cover.cjs VIDEO --at 21.3 --headline "Event Package" --plate top`.
The ad opens on an empty pink frame, which is what the posts showed. Otis picked "Event Package" (18 Dec); the picture went to his Meridian inbox Set on the Facebook reel through his connection the same day, on his word; Instagram: reposted with the cover as https://www.instagram.com/reel/DhF_pZ_tpJh/ (18 Dec); he deletes the old reel (DhB1aTqKvZF) in the app. TikTok: his to redo in the app.


## New Year's Eve, presented as a lit list (18 Dec 2026)
Otis: "On the event planner, you have a New Year's Eve ad. I want to try something different when you present the
information on the ad." He sent Marc Cleroux's reel "17 video effects claude can create" (Instagram Def9pj5TWtA) and said
"apply all skills to my design updates". The reel's format and its 17 effects are now in `meridian-design-playbook`,
section 14 (idea only; none of his footage or words).
- `ad.html` takes `present=list` (used with `theme=nye&vo=1`). Same voice lines, words, timing and ending as the first
  New Year's version; only the way the information is shown changed:
  - Opening: glass type "2027" rises digit by digit behind the disco ball, a sheen runs over it, then it zooms through.
  - A dark glass panel at the top lists Website, Video ads, Live card, Flyers; the current one is lit gold, done ones get
    a drawn tick, a big counter reads 1/4 to 4/4, and one line under the list repeats the voice with its key words gold.
  - Website: pullback reveal (starts close on "Cheers to 2027", pulls back to the whole page, button pressed, page scrolls).
  - Video ads: orbit (the Reels, Feed and Square shapes circle the phone, behind it on the far side).
  - Live card: frame break (the disco ball leaves the card's screen past the phone's edge, glass shards fly).
  - Flyers: paper cut (torn gold, cream and pink paper slides in, the flyer slaps down with a shake, "2027" in ransom
    letters on scraps).
  - Last scene: all four ticked, "One look, everywhere", the pieces together as before; then everything zooms through
    into the red carpet ending. Zoom-through cuts between scenes.
- One accent (gold) on the lit item, the ticks, the counter and the key words. No new pictures, no Higgsfield, no music.
- Second opening: `hook=b` ("Great event. Empty seats?"), voiced with `h_anyb_1` (`mixvo.py` theme `nyeb`), 9:16 only.
- Build (frames root FR; the ending frames are the same as every event version, linked as `end-premiere-nyel-F`):
```
node render.cjs . F FR/fr-nyel-F all a "theme=nye&vo=1&present=list"          # hook b: fr-nyelb-9x16 ... all b
python3 mixvo.py vo nye FR/fr-nyel-9x16/tl.json FR/fr-nyel-9x16/cues.json END/cues.json SFX mix/nyel.wav   # nyeb for hook b
CUT=22.4 END=7.4 MAXRATE=2500k ../product-ads/crm/build.sh FR nyel mix/nyel.wav premiere OUT
node ../../../.claude/skills/meridian-social-video/scripts/cover.cjs OUT/<file>.mp4 --at 21 --headline "New Year's Eve Package" --plate top --bake
```
- Built 18 Dec: 4 shapes plus hook b in 9:16, 30.3 s with the cover held for the first 0.5 s, H.264 High 4.1, -15.9 LUFS.
  Cover "New Year's Eve Package" from second 21 (all four pieces); 16:9 cover zoomed onto the website and flyers
  (`--zoom 1.6 --fx 1 --fy 0.15`) so the list panel's words never sit beside the plate's. Stills checked in every shape.
  Review page: https://claude.ai/artifact/JxpQVaYav3Kmu8BNQUMGrr. Not posted; posting waits for his word on the account.

### Real New Year's clips behind the opening and the last scene (18 Dec 2026)
Otis asked what Higgsfield could add, then "let's go ahead and do it at 70 credits and see what it looks like", then
"Approve both clips" after watching them. Two Seedance 2.5 clips, 5 s, 720p, no sound, 35 credits each (quoted first):
vertical `img/nye-clip-9x16.mp4` (job e6901833-dfd4-4dbf-a116-56b60b76c5dd) and wide `img/nye-clip-16x9.mp4`
(job d53dffe0-a6b0-4b0f-abde-ce97d75e73d3): gold confetti and a turning disco ball on violet, no people or text.
Approved for THIS ad only; any other use needs his yes again.
- `ad.html` takes `clipset=nye` with `clip=1`: the vertical clip for 9:16, 4:5 and 1:1, the wide one for 16:9, played
  at 0.8 speed behind the opening and "One look, everywhere", under a violet shade (left-heavy in 16:9) so the words stay clear.
- Frames are not in git. Make them first:
  `ffmpeg -i img/nye-clip-9x16.mp4 -vf "scale=1080:1920:flags=lanczos,eq=saturation=1.12:brightness=0.02,unsharp=5:5:0.5" -q:v 3 clip-nye/c%03d.jpg`
  and the same from `img/nye-clip-16x9.mp4` at 1920:1080 into `clip-nye-w/`.
- Render: `node render.cjs . F FR/fr-nyel-F all a "theme=nye&vo=1&present=list&clip=1&clipset=nye"`; same voice mix, build and covers as above.
- Fix, 18 Dec: Otis saw a pale box behind the first digit of the glass "2027". The glass fill was clipped on the whole word;
  it now sits on each digit (`.glass span`) and the sheen is each digit brightening in turn. Lesson: with `background-clip:text`
  on a parent whose letters are separate moving spans, put the fill on the spans, and look at the opening close up.
- Change, 18 Dec: Otis: "On the ad where it says a live digital card, your ad plays on it. It should show the ad playing on
  the card." The frame break is gone from the card scene. Now a short cut of the ad plays on the card's screen (the approved
  clip as footage, "Cheers to 2027", then "Live DJ. Midnight toast. Balloon drop.", then a gold "Get tickets", a running
  progress bar and sound bars) and the scene pushes in on the screen (digital zoom). The card keeps playing in the last scene.
  Needs `clip=1&clipset=nye`; without the clip the card scene falls back to the still art.
- Change, 18 Dec: Otis: "when it goes to the purple background, it just seems really dull... That middle section needs
  party atmosphere, people having a good time." Real party footage now plays behind the four product scenes, from the end
  of the opening clip to the start of the closing clip: `party=nye` (with `clip=1&clipset=nye`). One clip per scene, cut on
  the scene changes, at 0.9 speed, under a light violet wash so the products stay the brightest thing.
  - Footage: Adobe Stock, his free collection (licensed, no credits, no Higgsfield). Website and flyers scenes: 110130563
    (friends dancing and throwing gold confetti; from 4.0 s and from 13.0 s). Video ads scene: 296484998 (friends toasting
    with champagne, gold balloons; from 1.0 s). Live card scene: 603740287 (champagne tower poured at a party; from 2.0 s).
    Tried and dropped: 209964783 and 301010533 (hazy, the people disappeared under the tint), 364119954 (a cartoon).
  - Frames are not in git (`party-nye/`, 460 files, 2560x1440, 115 per scene named a, b, c, d). Make them from the 4K
    downloads: `ffmpeg -ss START -i CLIP.mov -frames:v 115 -vf "fps=25,scale=2560:1440:flags=lanczos" -q:v 3 party-nye/a%03d.jpg`
    (crop 110130563 to 3840:2160 first; it is 4096 wide). The ad loads them one at a time (`window.render` returns a promise).
  - Placement: 16:9 fills the frame. Tall shapes start the footage under the list panel and fade it in, which keeps the
    view wide enough for people on both sides of a phone. In 9:16 the website and flyer cover the middle, so those two
    scenes start the footage lower and smaller (`band`), putting the faces in the open space under the product.
  - Lessons: judge stock footage by how it reads small, tinted and half covered, not on its own; hazy backlit clips vanish.
    Check where the faces land against the product in each shape; a face cut in half by the product reads as a mistake.
  - Render: `node render.cjs . F FR/fr-nyel-F all a "theme=nye&vo=1&present=list&clip=1&clipset=nye&party=nye"`; timing
    and sound cues are unchanged, so the same voice mixes, build and covers apply.

### Posting kit (18 Dec 2026)
Otis: "Okay, I like it. Prepare it for all social media platforms. I'll add my own music." He posts it himself (he adds the
song in each app). Kit page with Save and Copy buttons: https://claude.ai/artifact/SP7EGANzdovnPyP8WGoe2f
- Six files, each 30.3 s, -15.9 LUFS, cover held for the first 0.5 s, voice and effects only: tall 9:16 (Reels, Stories,
  Shorts), TikTok cut (`safe=tiktok`, rendered as `fr-nyett-9x16`; checked with TikTok's button areas shaded), 4:5, 1:1,
  16:9, and the second opening in 9:16. A cover picture and the words for each (main caption, TikTok, X, YouTube title).
- The page also says how to add a song in each app (keep the video's own sound up, the song at about a quarter), and that
  LinkedIn, X, regular YouTube and feed posts have no song picker: for those the song must be mixed into the file first.
- No city, no prices in the captions. Nothing posted by Claude.

## In the client ads package (22 Dec 2026)
Otis: "I want to add an ad that I already did before. It's called the Event Planner ad. I want to add it to this package of ads."
The Sunset Social ad (full-size 9:16 with the balloon clip, first opening), pictures and voice unchanged. Changed for client emails: the ending
(preset `events`) now shows "Call now: 281-882-9198" and the web address, his 21 Dec wording for every Meridian ad; the "Event Package" cover is
in the first half second; song "Let's Go Party" (Adobe Stock 1536841701, free) instead of the song he added in TikTok, which is not licensed for this.
Built with `VOICE_END=27.59 addmusic.sh` (the ad pauses before its last line). 29.6 s, -16 LUFS. In `ads.json` as `event-package` (trade `events`),
in the Drive ads folder, on the daily page and as ad 18 on the ads page. The email's words fit it: website, video ads, live card, flyers.
The sample event is dated Saturday, January 16: it will look past after that day (an easy re-render with a later date).

## Six events: the client version, new background (22 Dec 2026, evening)
Otis: "the planner event package, needs to have a background that goes with the theme. Event planners plan weddings, bar mitzvahs, graduations,
birthdays, anniversaries, corporate events, the background needs to have that as its theme, what event planners do, and how these products can
draw in customers or clients to their event."
- New page `events.html` (the pink `ad.html` is untouched). Each event has its own invitation: lettering, colour, gold seal. The invitation shuts
  over the last scene and its two halves swing open on real footage of that event. Opening: all six events in 4 s under "Planning an event?".
  Website = a wedding (guest taps "Save your spot", the guest count climbs, "Olivia said yes"). Video ads = a graduation, then a birthday (the feed
  is swiped; messages ask for a party). Live card = a corporate event (Book, "New booking"). Flyers = a bar mitzvah and a fiftieth anniversary (the
  code is scanned). Close: "One look. Every event.", all four pieces and the six events ticked. Then the red carpet ending with the phone number.
- Names, dates and replies are made up. The two dates (June 12, May 15) are 2027 Saturdays. The codes really open meridianinterface.com.
- Footage: Adobe Stock free collection, ids and crops in `eventframes.sh`. The bar mitzvah is a photo with a slow camera move (321142459, a boy's
  hand reading the Torah at a bar mitzvah); the free collection has no bar mitzvah video. Recognisable photos of a real boy on Unsplash were not used.
- Lettering (all OFL): Great Vibes, Cinzel, Graduate, Chango, Cormorant Garamond italic, Archivo; headlines Abril Fatface, text Hanken Grotesk.
- Voice: Sarah's existing lines (`h_any_1`, `web_1`, `ad_1`, `card_1`, `fly_1`, `all_1`) and `../meridian-products-ad/vo/brand.mp3` ("Call now and
  get a quote at Meridian Interface."). ElevenLabs was down all evening (server error on every try, nothing charged). Written and ready to record:
  "Weddings. Bar mitzvahs. Graduations. Birthdays. Anniversaries. Corporate events." / "You plan the event. We help you bring in the guests, and
  your next client." / "A website, where guests save their spot." / "Video ads, that show people the kind of party you can plan." / "A live digital
  card. One tap, to call or book you." / "And flyers, with a code that opens it all." / "One studio, for every event you plan."
  `events.html` already takes them: VO=<json: words[6 start times], list, plan, bring, hook, web, ad, card, fly, all (seconds)> times every scene
  to the lines and adds a "You plan the event. / We bring them in." scene (that scene has not been looked at yet).
- Song: "Let's Go Party" (1536841701), as before.
- Build:
```
./eventframes.sh CLIPS SKY
for i in 0 1 2 3; do SKY=SKY PART=$i/4 node eventrender.cjs FR/fr-sx-9x16 all & done; wait
END=7.4 BRAND=$PWD/../meridian-products-ad/vo/brand.mp3 BRAND_AT=2.2 python3 mixvo.py vo sunset FR/fr-sx-9x16/tl.json FR/fr-sx-9x16/cues.json END/cues.json SFX mix.wav
CUT=22.866667 END=7.4 FMTS=9x16 MAXRATE=6500k CRF=19 ../product-ads/crm/build.sh FR sx mix.wav premiere OUT
SKY=SKY COVER=1 node eventrender.cjs STILL 21.6
node ../../../.claude/skills/meridian-social-video/scripts/cover.cjs OUT/<file>.mp4 --at 21.6 --still STILL/t21.60.jpg --headline "Event Package" --plate top --shift 50 --edge 505 --bake --maxrate 6500k
VOICE_END=28.1 ../meridian-products-ad/addmusic.sh OUT/<file>-with-cover.mp4 SONG.wav event.mp4 && ../meridian-products-ad/clientcopy.sh event.mp4 c-event.mp4
```
- 30.8 s, H.264 High 4.1, -16.1 LUFS, 7.1 MB. On the ads page as ad 18. Waiting for his yes: Drive, `ads.json` and the daily page still hold the pink one.
