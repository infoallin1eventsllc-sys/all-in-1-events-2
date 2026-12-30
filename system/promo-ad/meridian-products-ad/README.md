# Meridian products ad: three versions for Otis to choose from (21 Dec 2026)

Otis: "I want to create an ad for Meridian Interface, offering all Meridian Interface products to customers with its own
custom background, voice, and what the product can do for a business... We can do like 3 different markups and see which
one I like and prefer to use to market to clients." He uploaded the New Year's lit-list ad as an example ("but we can go
in a different direction"), then named the products: "add the API hiring portal in the agent CRM dashboard as product for
the ad. Websites. Virtual business cards. And ads."

**Status: three 9:16 mock-ups built, shown to him, nothing posted. He picks one; then the other three shapes, the second
opening, and a song are built for that one.**

**21 Dec, later: "free samples" replaced by "Call now and get a quote" in all three.** Otis: "On the website, I want to
change that to get a quote at Meridian interface, not free samples... Call now and get a quote at Meridian interface. We
need to change it on the website first, then the ads." The website went live first; then these ads were rebuilt. No ad
says "free samples" any more.

**21 Dec, his pick: version 1, The lineup, with the glass ending.** Otis: "The lineup is number one. That ending, I want
to change it. to glass agent ending. Logo flat on the ad." Built: lineup body (cut 26.1) + `glass` ending, preset
`products`, `MARK=aurora`, `END=5.8 BRAND_AT=1.7` (Sarah's line lands as "Get a Quote" and the button appear), 32.4 s
with its cover, -15.7 LUFS. The red carpet (`premiere`) is no longer this ad's ending. Versions 2 and 3 are not being
taken further. On the review page; waiting for his yes on the ending. Then: song options to hear, 4:5 / 1:1 / 16:9,
the second opening, captions. Nothing posted.
```
MARK=aurora node ../product-ads/ending/render.cjs ENDSITE glass 9x16 $FR/end-glass-lineup-9x16 all products
END=5.8 BRAND_AT=1.7 python3 mix.py vo $FR/fr-lineup-9x16/tl.json $FR/fr-lineup-9x16/cues.json $FR/end-glass-lineup-9x16/cues.json $SFX lineup-glass.wav
CUT=26.1 END=5.8 FMTS=9x16 MAXRATE=2500k ../product-ads/crm/build.sh $FR lineup lineup-glass.wav glass OUT
```

**Song options (21 Dec, on the review page, his ear decides):** the lineup + glass ending with three licensed songs from
his free Adobe Stock collection: "That Technology Beat" 470629611, "Stylish Future Bass (loop 30)" 675781854, "Future
Trip-Hop Inspiring (loop)" 526744047. Music at -24 LUFS under the voice (looped where the song is shorter than the ad),
0.25 s fade in, 2.6 s half-sine fade out from 29.7 s, whole mix at -16 LUFS by fixed gain (no limiter). Claude cannot
hear them; chosen by style name. Not offered again: the 14 Dec Agent CRM options (Fluid Data and four others).

**21 Dec, song picked and all shapes built.** Otis: "Let's go with number 1." (That Technology Beat, 470629611; an
.m4a copy is in his private Drive work folder). Built and on the review page, nothing posted:
- Four shapes, each with its own layout (`LAY` in `buildLineup`: three groups, opening words / list panel / product,
  placed per shape; 16:9 puts the list left and the product right, no blurred sides): 9x16, 4x5, 1x1, 16x9.
- Two openings (playbook 12d): A "Running a business?" and B "Five tools. / One studio." (`hook=b`, `l_hook_b.mp3`;
  the `|` in the headline forces the line break so no word sits alone). Body cuts: A 26.1, B 26.23.
- Eight files, 32.4 s (A) and 32.5 s (B), H.264 High 4.1, AAC, -16.0 LUFS, true peak about -1.6 dBTP, each opens on its
  cover. Names: `meridian-products-ad-opening-<a|b>-<shape>.mp4`. They are on the page (under `f/`), not in git.
- Covers "Five tools. / One studio.", `--plate top`: 9x16 `--edge 745`, 4x5 default, 1x1 `--edge 256`, 16x9
  `--edge 270 --shift 130`; `--at 25.2` (A) or `25.33` (B). The four A covers are in `cover/`.
- Captions for Instagram and Facebook, TikTok, YouTube, LinkedIn and X are on the page.
```
for f in 9x16 4x5 1x1 16x9; do node render.cjs lineup $f $FR/fr-lineup-$f all a; node render.cjs lineup $f $FR/fr-lineupb-$f all b
  MARK=aurora node ../product-ads/ending/render.cjs ENDSITE glass $f $FR/end-glass-lineup-$f all products; done   # link end-glass-lineupb-$f to it
END=5.8 BRAND_AT=1.7 python3 mix.py vo $FR/fr-lineupb-9x16/tl.json $FR/fr-lineupb-9x16/cues.json $FR/end-glass-lineup-9x16/cues.json $SFX lineupb-glass.wav
CUT=26.23 END=5.8 MAXRATE=2500k ../product-ads/crm/build.sh $FR lineupb lineupb-glass.wav glass OUT     # all four shapes
node cover.cjs OUT/<file>.mp4 --at 25.33 --headline "Five tools.|One studio." --plate top --bake --maxrate 2500k
./addmusic.sh OUT/<file>-with-cover.mp4 SONG final.mp4                                                  # the song, -16 LUFS
```
Open: which accounts and when (name each account back to him first; TikTok sign-in and LinkedIn are not confirmed as
Meridian's). Hook A's headline still breaks "Running a / business?" (one word on the last line); left as he approved it.

**21 Dec, the song's exit fixed.** Otis, after watching the finished files: "At the end of the video, the song ends
abruptly. It needs to fade out smoothly." Measured: the song was cut to silence at 30.4 s, two seconds before the
picture ends, on every file (and on the three song options he had picked from). Cause: `addmusic.sh` ran `loudnorm`
inside the mixing graph; it hands on 192 kHz sound and the mix dropped the song's tail with no error.
- Now: the song's level is measured first and set with a plain gain. As Sarah's last word lands the song comes up 4 dB,
  then one raised-cosine fade runs from just before her voice ends to 0.15 s before the last frame.
- `addmusic.sh` now measures the last 3 s of every file it writes and stops with "MUSIC EXIT FAIL" on a cut.
- All eight files rebuilt (picture streams identical, -16.1 LUFS, true peak -1.5 / -1.8 dBTP). Level every quarter
  second over the last 3 s of opening A: -17 -18 -20 -22 -26 -24 -26 -28 -36 -40 -53 -77.
- Rule for every ad: never `loudnorm` inside a mix graph (or put `aresample=48000` straight after it), and read the
  last seconds of the finished file by meter before showing it. A loudness number for the whole file does not show a cut.

**21 Dec, a new background is being chosen.** Otis approved the fade ("Okay, the sound fade is good.") and then:
"Let's move to the background with the globe, with the line, meridian line going through it. Let's go in a totally new
direction and come up with a different background that fits the ad."
- `bg.js` holds the lineup's backgrounds; `ad.html#...&bg=globe|ribbon|street|stage` and `BG=<name> node render.cjs ...`
  pick one (globe, the first one, stays the default until he chooses). All drawn in code: free, no Higgsfield.
  - `street` "City lights": a main street at dusk drawn sharp on a hidden canvas, then blurred onto the ad with lens
    discs on top, so it reads as an out-of-focus night photo; windows and shop fronts come on with each product.
  - `ribbon` "Light ribbons": silk bands in the mark's blue and violet, a soft glow under each.
  - `stage` "Spotlight": beams from above meeting on the product, a glossy floor with a horizon line.
- Shown to him as the full 9x16 ad with opening A, glass ending, cover and song 1, three videos on the review page.
  Checked in stills in 16x9 too (all three hold; on `street` the light band runs behind the list and caption in the wide
  shape: dim it there before the final build). A sharp flat skyline looked like clip art; the blur is what fixed it.
- `stage` renders slowly (about 1 to 3 frames a second) because of the canvas blur on the beams.
- Waiting for his pick. Then: that background in four shapes and both openings, new covers, song, page.

**21 Dec, the day ad gets real skies.** Otis: "Okay, let's work on a day in your business ad. The background needs to be
updated. Does Adobe have any motion backgrounds that can fit this ad? If not, let's use Hicksfield." Adobe had them, so
no Higgsfield. `ad.html#v=day&sky=film` drops the drawn hills, shop, clouds and sun and plays licensed time-lapse skies
(Adobe Stock free collection, 1080x1920): sunrise 481719382 (opening), dawn 503221610 (8 AM), noon 807720679, afternoon
841665478 (3 PM), sunset 571777436 (6 PM), night 539347938 (9 PM), pink 709773040 ("All day."). The arc and its hour dots
stay; all words are white with a soft shade behind them. `skyframes.sh` cuts the clips into frames (speed, crop, grade).
The clips are not in git: license again by id (free, already licensed) to download.
```
./skyframes.sh CLIPS SKY                                                    # clips named <word>-<id>.mov, about 15 s
for i in 0 1 2 3; do SKY=SKY PART=$i/4 node render.cjs day 9x16 $FR/fr-day-9x16 all a & done; wait    # about 45 s
CUT=27.8 END=5.8 FMTS=9x16 MAXRATE=3400k ../product-ads/crm/build.sh $FR day day.wav daylight OUT      # then cover.cjs --at 5.7
```
Shown to him in 9x16 with voice and effects, no song yet. After his yes: song options, then the other shapes (day is
only laid out for 9x16; the wide shape needs landscape versions of the skies).

**22 Dec, the day ad's last words flow.** Otis: "at the end of the voiceover, when she says her last few words, it doesn't
sound natural. It needs to flow better ... She needs to say something different and flow within the ad." Cause: "All day.
One studio." and "Call now and get a quote at Meridian Interface." were two separate recordings of clipped phrases. Fix:
one closing thought recorded as ONE take, starting with the last scene and running into the ending: `CLOSE=<file>` in
`mix.py` replaces `d_all.mp3` and the brand line. The picture is untouched. Rule for every ad from now on: record the last
scene and the closing line together, in full sentences, never as separate pieces.
Measured: "All day. One studio." sat at a median pitch of 290 Hz against about 200 for every other line, then dropped back
(`praat-parselmouth`, median pitch per line); the lineup and price ads have no such jump. Two takes shown to him:
- 1 `vo/d_close.mp3` (recommended): "So while you take care of your customers, your business keeps working, all day long.
  Call Meridian Interface now, and get your quote." `CLOSE=d_close.mp3 CLOSE_AT=24.6 END=6.4`; the ending's last still
  frame is held 0.6 s longer (repeat f0173.jpg to f0195).
- 2 `vo/d_close_2.mp3`: "And that's your whole day, taken care of, by one studio. Call now, and get a quote at Meridian
  Interface." `CLOSE=d_close_2.mp3 CLOSE_AT=24.95 END=5.8`.
**Final build (22 Dec, second note).** Otis: "she says, all day, one studio. That's the part that I'm talking about. Can she
say something else different? And ... we need to close the gap." The old mix had 1.9 s of silence between the two pieces.
The screen now says what she says ("Your business keeps working, / all day long."), the last scene is 4.3 s (was 3.2), the
pink sky clip is cut to 164 frames, body cut 28.9. Build: `CLOSE=d_close.mp3 CLOSE_AT=24.5 END=5.5 mix.py`,
`CUT=28.9 END=5.5 build.sh`. No silence over 0.3 s from her last line's first word to its last. 34.9 s with the cover.
Cover `--at 5.7 --headline "Your business,|all day" --bake --maxrate 3400k`, song delicate-3s. After his pick: Drive, `ads.json`
(`day`), daily page `ads/day.mp4`, review page.

**21 Dec, the day ad's ending fixed.** Otis: "The voiceover at the end ends abruptly and this ends weird. It needs to be
readjusted to end smoothly before the video ends." Measured: the last line was rushed (2.3 s for nine words) and then the
ad was silent for almost 3 s; and the whole sound track sat 0.25 s early, because the mix began at the first word.
- `mix.py`: a silent bed as long as the ad goes in first (every line now lands within 0.01 s of its plan).
- `vo/brand_calm.mp3`: the last line read slower (2.9 s, Sarah, 98 ElevenLabs credits for two takes). `BRAND=brand_calm`.
- Day ad: `BRAND=brand_calm END=5.8 BRAND_AT=1.3`; the voice ends 1.7 s before the picture and the song fades over that.
- Three songs shown (free Adobe Stock): 1 Inspiring Motivational Delicate Background 462871480 (from 3 s in),
  2 Inspirational Cinematic 449240551, 3 Happy Bright Morning Loop 513024730. Waiting for his pick.
- **The lineup files made before this carry the same 0.25 s early sound.** Remix with the fixed `mix.py` in the final build.

**21 Dec, "Know the price first" (`first`) brought back.** Otis: "Okay, I like that one too. Pull up the last one from
earlier." Read as: the day ad is liked, show the third ad. Same picture; sound remixed with the fixed `mix.py`:
`BRAND=brand_calm END=6.6 BRAND_AT=2.0`, swarm ending, voice ends 1.8 s before the picture.
- Three songs shown (free Adobe Stock): 1 Stomp Central (instrumental) 2244550503, 2 Get into the groove 526744338,
  3 Fashion Hip Hop Beat Lifestyle Music 519160439. Waiting for his pick.

**21 Dec, three new backgrounds for "Know the price first".** Otis: "these also need new backgrounds. Let's do 3 different
new backgrounds... Let me know what you think. Should we use Adobe or Higgs field." Answer given: Adobe. Real owners read as
more honest than generated ones, it is free, and Higgsfield is worth it only for a scene nobody has filmed.
- `ad.html#v=first&look=shops|paper|ink`, footage cut by `posterframes.sh` (Adobe Stock ids listed in it).
- 1 `shops`: a different trade behind each product, cream type. 2 `paper`: orange stop-motion paper, black stamps.
  3 `ink`: blue ink falling through dark water (780582479, from 3.0 s, slowed to 0.735 so it billows to the last word).
  All three with song 1 (Stomp Central) and their covers baked in. `ink` replaced `wall` (leaf shadows on a warm wall) the
  same day: "Sunlit wall, I don't like it. Replace it with something new and different." Do not offer the wall again.
- Build: `posterframes.sh CLIPS SKYDIR`, then `LOOK=shops SKY=SKYDIR PART=0/4 node render.cjs first 9x16 $FR/fr-shops-9x16 all a`
  (parts 0 to 3 at once), `CUT=24.73 END=6.6 FMTS=9x16 MAXRATE=3200k ../product-ads/crm/build.sh $FR shops first-calm.wav swarm OUT`,
  `cover.cjs ... --at 5.4 --headline "Know the|price first" --plate top --edge 790 --bake --maxrate 3200k`, `addmusic.sh`.

**21 Dec, the ads become the client mail.** Otis ended samples: from 1 January 2027 every new lead gets one of these ads.
- All seven he had seen are used (day, price: shops, paper, ink; lineup: street, ribbon, stage). The three lineup files
  were remixed: their sound ran 0.25 s early and the last line was the rushed take.
- Three trade versions added with `TRADE=home|salon|auto` (`&trade=`; words in `kit.js`): home on blue ink with Stomp
  Central, salon on the lineup's light ribbon with Get into the groove, auto on orange paper with Fashion Hip Hop Beat.
  `TRADE=home LOOK=ink SKY=... node render.cjs first ...`; `TRADE=salon BG=ribbon node render.cjs lineup ...`. Covers taken
  at 4.95 (price) so the website is not caught mid-scroll, and 25.2 (lineup).
- Photos for those three: Unsplash licence (free, commercial use): technician 8RbiLgfqoqQ, salon jsuWg7IXx1k (cropped so
  no product brand shows), headlight polish B7hVEFTFUWs; brightened. No faces.
- `clientcopy.sh`: the copy a client opens, under 7.3 MB at full size. Library and picker: `meridian-client-email`
  (`assets/ads.json`, `scripts/ad_email.py`).

**21 Dec, the ink in other colours.** Otis: "The blue ink ad, I like the blue ink, but can we switch the color, different
color patterns using the ink?" `inkcolors.py` repaints the finished ink frames: brightness picks the shade, two to four
inks drift over the frame and mix where they meet; the billowing is untouched. Free, no new footage, no Higgsfield.
Six patterns exist (sunset, emerald, coral, rainbow, violet, aqua); four built and shown: 1 sunset, 2 green and gold
(emerald), 3 blue and coral, 4 full color (rainbow). Build:
`for i in 0 1 2 3; do python3 inkcolors.py SKY/ink INKS sunset $i/4 & done; wait`, then
`INK=sunset LOOK=ink SKY=INKS PART=i/4 node render.cjs first 9x16 ...` (add `TRADE=home` for the home services ad),
`first-calm.wav`, swarm ending, cover `--at 4.95`, Stomp Central. He took all four ("I like all 4 colors. Add them to the ads list for clients").

**21 Dec, the auto shop ad in new colors.** Otis: "That orange background needs to change to different colors." The same
paper repainted by `inkcolors.py` (red, blue, yellow, carbon with a red panel); buttons on the screens match. Build:
`python3 inkcolors.py SKY/paper INKS red,blue,yellow,carbon`, then `TRADE=auto LOOK=paper INK=red SKY=INKS node render.cjs
first 9x16 ...`, same voice, ending and cover time, Fashion Hip Hop Beat song. All paper frames must exist before a still
renders (the page waits for frame 1). The orange auto ad is retired; the orange landscaping one (`price-paper`) stays.

**22 Dec, the corner marks are gone.** Otis asked what the "4 symbols in each corner" meant (print registration marks,
decoration only), then: "Remove the symbols". Taken out of `buildFirst` and the styles for every look. Do not put
print marks or other unexplained symbols on an ad again. All twelve "Know the price first" client ads rebuilt.

**22 Dec, the spotlight ad becomes a light show.** Otis, ad 11: "Let's keep the spotlight theme, but make the spotlight
better. Effects. Let's make it more fun and appealing." New background `show` in `bg.js` (`stage` stays there, no longer
used once he says yes): six moving lamps on a rig that hunt in the opening, then swing and lock on each product in its own
colour (`SHOWC`: website blue, ad pink, card gold, CRM green, hiring violet; the list and caption match, `SHOWL`), on the
song's 120 beats a minute; LED wall ripple, podium with chasing bulbs, sparks on each arrival, confetti for all five.
Drawn in code, free. No strobe: slow colour changes, small brightness pulses. Fast to render (30 s for the whole ad).
Build: `BG=show PART=i/4 node render.cjs lineup 9x16 $FR/fr-show-9x16 all a`, ending `glass`, `CUT=26.1 END=5.8 MAXRATE=4200k`,
cover `--at 25.2 --headline "Five tools.|One studio." --plate top --edge 745`, sound copied unchanged from the old ad 11.

**22 Dec, ad 10 becomes a home showcase for remodelers and builders.** Otis: "I don't think that background fits that
theme ... Remodelers and builders are all about showcasing their product. Let's make it feel more like a showcase
experience." `BG=rooms` replaces the light ribbons: a remodel under way, wiped by a before and after slider into the
finished kitchen; then each product opens a new room like double doors (bath, staircase, living room, a new house frame
for hiring, terrace and pool for all five). White panel, dark words, one oak accent (`.rooms` in `ad.html`). Adobe Stock
free collection, clips and ids in `roomframes.sh`; take the wide clips in 4K, the phone-shape crop uses a third of them.
Build: `roomframes.sh CLIPS SKY`, `BG=rooms SKY=SKY PART=i/4 node render.cjs lineup 9x16 $FR/fr-rooms-9x16 all a`, ending
`glass`, `CUT=26.1 END=5.8 MAXRATE=5200k`, cover as ad 11, sound copied unchanged from the old ad 10. Rule: when an ad is
"best for" one trade, its background shows that trade's own world.

**22 Dec, ad 9 becomes the California coast.** Otis: "coastline California homes, multi-million-dollar homes ... make it
look really wealthy, generational wealth ... The Golden Gate Bridge, the Pacific coastline, and homes. Looking from a home
on a cliff can see the ocean ... northern, southern, and central coastline homes." `BG=coast` replaces the city lights: you
stand in a cliff home (walnut ceiling, wall of glass, stone floor that mirrors the view, drawn in code) and a glass panel
glides to the next stretch of coast: Golden Gate, Big Sur, Malibu homes, Monterey, Palos Verdes villas, La Jolla, then an
infinity pool over the ocean (Otis did not ask for the pool; its place is not named in the clip, so never call it California).
Clips and ids in `coastframes.sh`, all 4K, free. Serif: Cormorant Garamond (OFL). The mock-ups show a made-up luxury real
estate business (`TRADE.coast`, photo `img/coast.jpg`, Unsplash, Rosemary Media). No place names on screen.
Build: `coastframes.sh CLIPS SKY`, `BG=coast SKY=SKY PART=i/4 node render.cjs lineup 9x16 $FR/fr-coast-9x16 all a`, ending
`glass`, `CUT=26.1 END=5.8 MAXRATE=6500k`, cover as ad 11, sound copied unchanged from the old ad 9 (That Technology Beat).

**22 Dec, ad 14 becomes the car wash.** Otis asked for "a car wash background with ladies in bikinis washing luxury cars.
Make it fun, laughter, joy, excitement." Built with women in everyday and work clothes instead; Claude does not make the
bikini version. `LOOK=wash` (`buildWash` in `ad.html`) is its own layout: a candy-coloured panel on top (pink, aqua, yellow),
suds dripping off it, the footage below, a curtain of foam between scenes, bubbles rising. Lilita One (OFL) for the words.
Mock-ups show a made-up car wash (`TRADE.wash`; its photo is a licensed frame, so it comes from the frames folder, not git).
Clips and ids in `washframes.sh`, all free. Same words, voice, beats and ending as the auto shop ad.
Build: `washframes.sh CLIPS SKY`, `TRADE=wash LOOK=wash SKY=SKY PART=i/4 node render.cjs first 9x16 $FR/fr-wash-9x16 all a`,
`first-calm.wav`, `swarm`, `CUT=24.73 END=6.6 MAXRATE=6500k`, cover `--at 2.7 --edge 800`, `addmusic.sh` Fashion Hip Hop Beat.

**22 Dec, ad 13 becomes six trades.** Otis: "Hair, barber, nails, spa, skin care, fitness studio. Let's make the background fit
that ad to show the client how we draw customers in to their particular niche in business." `BG=niche` (`buildNiche` and `NICHE`
in `ad.html`): a customer is delighted by her phone, then each trade opens out of the screen before it: hair (website), barber
(video ad), nails (live card), spa (Agent CRM), skin care (hiring portal), fitness (the close, with a booking for all six).
Each has its own soft paper colour, one accent, its own mock-up and a "New booking" (made-up examples, no real business).
Headline type: Gloock (OFL). Clips and ids in `nicheframes.sh`, all free; mock-up pictures come from the frames folder, not git.
Build: `nicheframes.sh CLIPS SKY`, `BG=niche SKY=SKY PART=i/4 node render.cjs lineup 9x16 $FR/fr-niche-9x16 all a`, ending
`glass`, `CUT=26.1 END=5.8 MAXRATE=6500k`, cover `--at 0.9 --edge 690`, sound copied unchanged from the old salon ad (Get into
the groove). The old ribbon version stays buildable (`TRADE=salon BG=ribbon`).

### Ad 15, prestige detailing (22 Dec 2026)
Otis: "make this a professional car wash detail ad ... professional, upscale, with high-end clientele background. Very prestigious and
elegant." `LOOK=detail` (`buildDetail` in `ad.html`): a black gallery with a polished floor, champagne lettering (Cinzel, open licence),
and one bar of studio light that crosses the room with the next scene behind it. Scenes: a black hood finished by hand, a silver classic,
a polished black car, cream leather, well-dressed clients in a showroom, a detailer under studio lights, a car beside a private jet.
Mock-ups show a made-up studio (`TRADE.detail`; its photo is a licensed frame, so it comes from the frames folder, not git).
Clips and ids in `detailframes.sh`, all free. Same words, voice, beats and ending as the auto shop ad. Song: "A Touch of Mystique"
(Adobe Stock 513023953, free: calm, elegant), chosen for the niche instead of the hip hop beat; louder option, "Luxury House" (429391694).
Build: `detailframes.sh CLIPS SKY`, then `TRADE=detail LOOK=detail SKY=SKY PART=i/4 node render.cjs first 9x16 $FR/fr-detail-9x16 all a`
with i = 0 to 3, then as Ad 14; cover `--at 4.9 --headline "Know the|price first" --plate top`. Waiting for his yes.

### Ad 12, six home trades (22 Dec 2026)
Otis: "Make this fit the ad ... let the client know that we can produce content that they can use to draw their customers in for their
particular niche. Let's make it professional and interactive." `LOOK=trades` (`buildTrades` and `TR6` in `ad.html`): a white screen with
six trade buttons. A finger taps one and the footage, the product and the customer's message become that trade's: website for plumbing,
video ad for heating and air, live card for electrical, Agent CRM for roofing, hiring portal for cleaning, pest control at the close, where
all six return as a wall marked Booked. The finger also taps Call, Approve, and drags the applicant across the board.
Clips and ids in `tradeframes.sh`, all free; the mock-up photos are frames of the same clips, so they stay out of git. Font Barlow (open licence).
Same voice and ending. `taps.py` lays a soft tap (synthesised, ours) under each touch. Song: Stomp Central, as before.
Build: `tradeframes.sh CLIPS SKY`, `LOOK=trades SKY=SKY PART=i/4 node render.cjs first 9x16 $FR/fr-trades-9x16 all a` (i = 0 to 3), `taps.py`
on the mix, then as Ad 14; cover `--at 2.0 --headline "Know the|price first" --plate top --edge 560`. Waiting for his yes.

## The five products, in every version
Websites, video ads, live digital business cards, the Agent CRM dashboard, the Hiring portal. What each does is taken
from meridianinterface.com as it read on 21 Dec (number and booking on every screen; ads from your own photos in every
shape; the card plays your ad, one tap to call or book; agents draft, a person approves; every applicant, every step).
"Call now and get a quote" is the offer in every ending (the words "Get a Quote", a blue "Call now: 281-882-9198" button,
meridianinterface.com). Version 3 stamps the website, the ad and the card "Get a quote"; the CRM and the hiring portal
are working demos on the site, so those two are stamped "Live demo".

## The three versions (`ad.html#v=...`)
| `v` | Name | Background | How the products are shown | Sample business | Ending |
|---|---|---|---|---|---|
| `lineup` | The lineup | Dark studio, a globe of turning meridian lines, drifting dust | A lit list with a 1/5 counter (the format of his example), one product at a time, all five together at the end | Remodeler (kitchen photo) | `premiere` red carpet |
| `day` | A day in your business | A sky that moves from sunrise to night, the sun crossing an arc that keeps a dot for each hour | Five moments: 8 AM a customer searches, noon they scroll, 3 PM you meet one, 6 PM leads come in, 9 PM applications arrive | Bakery (pastry photo) | `daylight` |
| `first` | Know the price first (was "See it first") | A printed poster: cream paper, halftone dots, huge condensed type | One giant word per product, the mock-up on a black block, a red stamp ("Get a quote" / "Live demo") slammed on each. Opens "Know the / price / first.", closes "One call. / One / quote." | Landscaper (garden photo) | `swarm` |

Every mock-up is drawn in code for a made-up business called "Your Business" (number 555-0142). No Higgsfield, no AI
pictures. Each version uses one accent: blue (lineup), sun gold (day), stamp red (first).

## Ad research (playbook 12c, 0 credits charged)
Meta Ad Library, "website design for small business" and "digital business card", US. Longest runners: an owner's
story of a business changing (Anthony's Lawn Care, 745 days, video); a free strategy session offer (MSW Interactive
Designs, 718 days); a studio opening with a question to the owner and listing what it builds (Divine Flow Digital, 471
days); one product shown working in the hand (Dot.cards, 434 days, video); "Everything your business needs. One trusted
printer" (Rainbow Printing, 174 days). Ideas taken, never their footage or words: list everything from one studio
(lineup), tell a business's day (day), lead with the offer (first: now the written quote, one call).

## Voice (Sarah, ElevenLabs voice id EXAVITQu4vr4xnSDxMaL, model eleven_multilingual_v2, one take each)
22 lines, about 1,070 credits (about 11 cents), plus 3 re-recorded on 21 Dec for the quote wording (139 credits). Files in `vo/`. `l_card.mp3` is her earlier line from the event ad.
- Lineup: "Running a business? Here's everything it needs to get found." / "A website, with your number on every
  screen." / "Video ads, sized for every feed." / "A live digital card. Your ad plays right on it." / "An Agent CRM.
  Agents do the busywork. You approve." / "And a hiring portal, for every applicant, every step." / "One studio.
  Everywhere your customers are."
- Day: "What if your business kept working while you're busy?" / "Eight A.M. A customer searches. Your website
  answers." / "Noon. They scroll. Your video ad stops them." / "Three P.M. You meet a customer. Your live card plays
  your ad." / "Six P.M. Leads come in. Your Agent CRM drafts the follow-ups. You approve." / "Nine P.M. Your hiring
  portal tracks every applicant." / "All day. One studio."
- First: "Know the full price, before you spend a dollar." / "Your website, built from your own photos." / "Your
  video ad, ready for every app." / "Your live card. One tap to call or book." / "Your Agent CRM. It drafts the
  follow-ups. You approve." / "Your hiring portal. Every applicant on one board." / "One call. One written quote. Then
  you decide."
- Close, all three: "Call now and get a quote at Meridian Interface." (`brand.mp3`, his exact phrase, 2.5 s)
- Second openings (playbook 12d). Recorded: lineup "Five tools. One studio. All built around your business."
  (`l_hook_b.mp3`). Not recorded yet (the free plan's per-minute limit): day "Your customers look for you all day. Be
  there every time.", first (to be written for the quote offer; the screen words are "Five tools. / One / quote."). `hook=b` shows the words.

## Sound
`mix.py`: voice + light effects, no music. The retired default score is not used. The song is his pick once he has
chosen a version (licensed, Adobe Stock free collection, two or three options to hear first).

## Photos (Adobe Stock, free licence)
Kitchen 181666488, pastries 561825227, backyard garden 299202721, in `img/`. No people in any of them.

## Build (9:16 only so far; the other shapes need their own layout)
```
FR=<frames root>; SFX=<effects folder: the kit's sfx plus crowd.wav, firework.wav, shutter.wav for the red carpet>
node render.cjs lineup 9x16 $FR/fr-lineup-9x16 all a          # also day, first; writes tl.json and cues.json
MARK=aurora node ../product-ads/ending/render.cjs ENDSITE premiere 9x16 $FR/end-premiere-lineup-9x16 all products
node ../product-ads/ending/render.cjs ENDSITE daylight 9x16 $FR/end-daylight-day-9x16 all products
MARK=aurora node ../product-ads/ending/render.cjs ENDSITE swarm 9x16 $FR/end-swarm-first-9x16 all products
END=7.4 BRAND_AT=2.2 python3 mix.py vo $FR/fr-lineup-9x16/tl.json $FR/fr-lineup-9x16/cues.json $FR/end-premiere-lineup-9x16/cues.json $SFX lineup.wav
CUT=<tl.cut> END=7.4 FMTS=9x16 MAXRATE=2500k ../product-ads/crm/build.sh $FR lineup lineup.wav premiere OUT
node ../../../.claude/skills/meridian-social-video/scripts/cover.cjs OUT/<video>.mp4 --at S --headline "A|B" --plate top --bake
```
Endings: `premiere` END=7.4 BRAND_AT=2.2, `daylight` END=5.8 BRAND_AT=0.9, `swarm` END=6.6 BRAND_AT=2.2 (the short
brand line lands as "Get a Quote" and the button appear). `ending.html` preset `products`: "Get a Quote", "Websites,
video ads, live cards, CRM and hiring. / meridianinterface.com", and the button reads "Call now: 281-882-9198" (`PILL`;
the other presets keep the web address on the button). Body cuts: lineup 26.1, day 27.8, first 24.73.
`render.cjs <v> <fmt> <out> auto` writes two stills per scene for a quick check.

## Review page and covers
- Page with the three videos: https://claude.ai/artifact/K2q7Eixs6ux6K2xMhVAbVZ (private to Otis).
- Built: lineup 34.0 s, day 34.1 s, first 31.8 s (each with its cover held for the first half second), 1080 x 1920,
  H.264 High 4.1, 30 fps, AAC, -15.7 to -16.2 LUFS. Stills of every scene and a strip of each finished file were looked at.
- Covers in `cover/` (`cover.cjs --bake --maxrate 2500k`): lineup "Five tools. / One studio." (`--at 25.2 --plate top
  --edge 745`), day "Your business, / all day" (`--at 5.7`), first "Know the / price first" (`--at 5.4 --plate top --edge 790`).
- The videos themselves are not in git (size); they are on the page. Rebuild with the commands above.

## Open
- His pick of the three (or a mix: the look of one with the words of another).
- For the pick: 4:5, 1:1 and 16:9 layouts, the second opening, a song, captions for each platform, then posting on his
  word and only on the account he names.

## Ad 1, the Italian bakery by the sea (22 Dec 2026, evening)
Otis: "Number one ad, I want to change the background into an older Tuscan era of cooking. Like Italy, beautiful environment, overlooking the ocean,
romantic, bakery that bakes bread, cupcakes, danishes. Presenting a beautiful product to clients that they would love to eat. Simple but beautiful."
- One place, one day (`tuscan.js`, `ad.html#v=day&bg=tuscan`): opens full screen on a baker's hands slicing a floured loaf ("while you're busy?"), the
  camera rises to an old stone window above the sea, and the village outside goes from morning to noon, sunset and lit windows at night. One locked
  4K shot of the village, its own sky cut away and the ad's earlier real skies put behind it. On an old wooden table: bread at 8, berry danish at 12,
  cupcakes at 3, oil and croissants at 6, a candle at 9, a full basket at the end. The website, ad and card play real film of the same baking.
- The village is Manarola (Ligurian coast), not Tuscany itself; the ad names no place. Sample business text is bakery text (TRADE.bakery).
- Voice, timing and ending are the ones he already had (d_close.mp3, daylight). Song: "Italian (loopable)" 513024159, 74 bpm.
- Sources and licences: `tuscanframes.sh`. Build:
```
./tuscanframes.sh WORK SKY
for i in 0 1 2 3; do PART=$i/4 BG=tuscan SKY=WORK/sky node render.cjs day 9x16 FR/fr-tus-9x16 all a & done; wait      # about 90 s
CLOSE=d_close.mp3 CLOSE_AT=24.5 END=5.5 python3 mix.py vo FR/fr-tus-9x16/tl.json FR/fr-tus-9x16/cues.json FR/end-daylight-tus-9x16/cues.json SFX mix.wav
CUT=28.9 END=5.5 FMTS=9x16 MAXRATE=6500k CRF=19 ../product-ads/crm/build.sh FR tus mix.wav daylight OUT
cover.cjs OUT/<file>.mp4 --at 28.2 --headline "Your business,|all day" --plate top --edge 540 --bake --maxrate 6500k
VOICE_END=33.0 ./addmusic.sh OUT/<file>-with-cover.mp4 WORK/song/513024159.wav day.mp4 && ./clientcopy.sh day.mp4 c-day.mp4
```
- 34.9 s, H.264 High 4.1, -16.1 LUFS, 7.1 MB. On the ads page as ad 1. Drive, `ads.json` (`day`) and the daily page keep the old one until his yes.

## Ad 17, "Let's fill every table": barbecue restaurant with a live band (22 Dec 2026, third version, DRAFT)
Otis: "We're going to go with warm, soulful, bluesy, zydeco. Sunday super instrumental. But we're going to change the whole entire theme. Let's bring it back to
a barbecue restaurant with a live band and people eating and having a good time." Still in force from earlier versions: "Make sure all the human people ... are
African American", and no states shown or named. Earlier looks: neon states b3dd255, quilt 57da4ff.
- `LOOK=bbq` (`bbq.js`): a night at a barbecue joint. A lit roadside sign with changeable letters says what is on ("Tonight: RIBS HOT / BAND LIVE") and then
  names each product; the band and the tables play behind it; string lights on top, a red checkered tablecloth below, embers in the air. Pit smoke rolls up
  through the frame and the scene changes inside it.
- Beat clock: `BPM=108` (what the picked song was asked for; measure the real file and change BPM if it differs), scene lengths in `BEATS`. Cut at 26.111 s.
- Clips and the people rule: `bbqframes.sh`. The crops keep out everyone who is not African American: do not widen them. Font: Shrikhand (SIL Open Font License).
- **Song picked by Otis: 4, "Sunday supper"** (instrumental, ElevenLabs iSoNHryMcVwnx5VSqsRz).
- If he wants "Sunday supper" or the Louisiana voice later, that waits on him: the ElevenLabs account is on the free plan, whose
  sound may not be used for business (elevenlabs.io help, "Can I publish the content I generate"). Starter is $1 the first month until 29 Dec 2026, then $6.
  Already made on the account, not downloaded or used: two 40 s zydeco takes (flow OkU9ofv66wWaWfZEWmXg) and the opening line by "Jamicia - Louisiana
  Southern Voice" (gKryUNZzRDpaLbPZPsQp, flow ZRC9CTCusHJpp7LMPKjb). Music terms 1.5: music in the account at the upgrade comes under the new plan. Voice
  lines made on the free plan do not, so voice is recorded again after the upgrade.
- Song choices given to Otis on 22 Dec (he picks): five 40 s ElevenLabs takes in flow OkU9ofv66wWaWfZEWmXg, 1 mZ2sL7RVLB415gCFf5gs and 2 0MMvLo6ikLA7GancrMHP two-step
  (may have singing), 3 KtRFKEj0Mb1R5KIJ7Uve house party, 4 iSoNHryMcVwnx5VSqsRz Sunday supper (108 BPM), 5 OhnDbW0LsONChmxqUxZw parade; or real bands on
  PremiumBeat, Standard licence $59 for one web project: Eunice Two-Step (196 BPM), Crawdad Song (240), Liza Jane (183). Another tempo: set BPM in `bbq.js`, render again.
  Free libraries (Openverse, archive.org, ccMixter) searched: no zydeco that is safe to use.
- **Now (22 Dec, night): voice, no music**, at his word ("take that music off and it needs a voiceover"). Voice: Brian, a deep warm man's voice, made in vidIQ
  (`nPczCjzI2devNBz1zQrb`, job job_4f554dd1-b3ef-4168-8f80-6739dd398fab, 14 credits, 0 left until 6 Jan 2027). Lines: `vo/j_*.mp3`. vidIQ's terms (effective
  19 Oct 2026, section 14) allow content made there in "monetized and promotional content", with no active subscription needed. Mixed by `mix.py`, light effects only.
- Scenes follow the voice: hook 9 beats, crm 8, the rest 6; "Let's fill every table" lands on beat 5.5. The song pick stays on file; nothing is added until he asks.
```
./bbqframes.sh WORK WORK/sky
for i in 0 1 2 3; do PART=$i/4 LOOK=bbq SKY=WORK/sky node render.cjs first 9x16 FR/fr-bbq-9x16 all a & done; wait       # about 90 s
BRAND=j_end BRAND_AT=0.8 END=6.6 python3 mix.py vo FR/fr-bbq-9x16/tl.json FR/fr-bbq-9x16/cues.json FR/end-swarm-bbq-9x16/cues.json SFX mix.wav
CUT=26.111 END=6.6 FMTS=9x16 MAXRATE=6500k CRF=19 ../product-ads/crm/build.sh FR bbq mix.wav swarm OUT
COVER=1 LOOK=bbq SKY=WORK/sky node render.cjs first 9x16 STILL 3.45 a
cover.cjs OUT/<file>.mp4 --at 3.45 --still STILL/t03.45.jpg --headline "Fill every|table" --plate top --edge 800 --bake --maxrate 6500k
```
- 33.2 s, H.264 High 4.1, about -15.6 LUFS, page copy 7.9 MB (`-crf 23 -maxrate 1750k`; the Drive and Gmail connectors take about 7.5 MB, so the client copy must be
  smaller). After his yes: Drive, `ads.json` (add `price-bbq`, take out `price-auto-carbon`) and the daily page.

### Ad 17, professional wording and song (recorded and built 23 Dec 2026, evening; waiting for his yes)
Otis: "the voiceover needs to be more professional about what he's talking about when it comes to the products ... when he says the digital card, it needs to state
what it actually does. Is play your commercial or ad on the card ... I like his voice, but what he's saying needs to be accurate to what the product does. No slang."
- New lines: `vo/j_script.json`, recorded as `vo/j_*.mp3` (Brian, vidIQ job job_ce1eda01-db86-4499-91f7-5e2d2763c97e, 14 credits). Every word checked.
- `BEATS` now 11, 11, 9, 15, 12, 9, 7 at 126 BPM, cut at 35.238 s; "Let's fill" lands on beat 7, "every table" on 8.3. Built as above with `CUT=35.238`, cover still at 3.72.
  42.4 s, -16.0 LUFS, fades out. Song laid with `VOICE_END=39.9 addmusic.sh`. On the ads page (`price-bbq`) and in his private Drive folder; not in the client list until he says yes.
- The sign says what each product does (Digital card: "Plays your commercial"), with "Meridian Interface" on its plate over the products and "Tonight" over the restaurant.
- The card's screen plays a commercial (`sky/cardad`), and the card is larger. The hiring scene shows a head cook reading a tablet, not a girl at a grill.
- **Song: Otis picked number 4, "Big Blues Band Background" (Adobe Stock 346968137, free, licensed)**, 23 Dec: "let's do number 4, Big Blues Band." 126.0 BPM; cut from 4.187 s so a
  downbeat falls on the first frame (`-ss 4.187 -c:a pcm_s16le`). `BPM=126` in `bbq.js`, so scenes change on its beat.
  Lay it under the voice with `addmusic.sh` as the last sound step.

## Ad 3, "You made the clothes. Now, let's get them seen.": clothing brands and accessories (27 Dec 2026; in the client list since 28 Dec)
Otis: "Number 3, add. Let's target clothing brands. And accessories that go with clothing. That's what type of background that it needs to let the client or customer
know how to market their brand." It takes the place of the blue ink ad as number 3 on the ads page; `price-ink` stays in the client list until his yes.
- `LOOK=fashion` (`fashion.js`): a boutique rail runs through the whole ad. Each scene is a look on a hanger; the camera flicks along the rail and pushes in. A paper swing tag on a
  red thread names each product. Clothes, bags, jewelry, watches, sunglasses and shoes. Display type Bodoni Moda (SIL Open Font License). One accent: cherry red.
- Clips and ids: `fashionframes.sh` (Adobe Stock free collection, licensed 27 Dec). No swimwear or underwear shots. All mock-ups are a made-up "Your Business".
- Ad research (Meta Ad Library, "clothing brand marketing", 0 credits): longest runner speaks straight to the owner, "If you own a clothing brand, you know the struggles of staying
  current" (837 days, video); next, custom hats for a clothing line (220 days, video); how to launch a clothing brand (189 days, video). Idea taken: open by speaking to the maker.
- New voice lines, Sarah in vidIQ (`EXAVITQu4vr4xnSDxMaL`, job job_7adbd347-b6a3-4c3e-9cd8-0e38a1c15b82, 14 credits, 17 left; business use allowed): `vo/c_*.mp3`, words in `vo/c_script.json`.
  The last scene and the closing line are one recording (`CLOSE=c_close.mp3`); the words Clothing, Bags, Jewelry, Shoes land on their pictures (`WD` in `fashion.js`).
- **Song: Otis picked number 3, "Luxury House" (Adobe Stock 429391694, free, licensed)**, 27 Dec: "song # 3." 110 beats a minute, so the ad was re-timed to it: `BEATS` 7, 9, 10, 10, 10, 8, 12,
  cut 36.0 s, every scene change on its beat. The song starts at 14.227 s so its full beat (18.545 s) comes in as the website arrives (4.32 s in the finished file).
  Not picked: 1 Runway 2244550419, 2 House Fashion Show 676139631 (that first version, at 126, is commit 3d85b5b).
- `addmusic.sh` can report MUSIC EXIT FAIL on dance songs: it reads the gaps between drum hits as a cut. Compare the finished sound with the song itself before believing it.
```
./fashionframes.sh WORK WORK/sky
for i in 0 1 2 3; do PART=$i/4 LOOK=fashion SKY=WORK/sky node render.cjs first 9x16 FR/fr-fashion-9x16 all a & done; wait       # about 60 s
CLOSE=c_close.mp3 END=6.6 python3 mix.py vo FR/fr-fashion-9x16/tl.json FR/fr-fashion-9x16/cues.json FR/end-swarm-fashion-9x16/cues.json SFX mix.wav
CUT=36.0 END=6.6 FMTS=9x16 MAXRATE=6500k CRF=19 ../product-ads/crm/build.sh FR fashion mix.wav swarm OUT
COVER=1 LOOK=fashion SKY=WORK/sky node render.cjs first 9x16 STILL 2.4 a
cover.cjs OUT/<file>.mp4 --at 2.4 --still STILL/t02.40.jpg --headline "Get your|brand seen" --bake --maxrate 6500k
VOICE_END=39.2 ./addmusic.sh OUT/<file>-with-cover.mp4 song-from-14.227s.wav ad3.mp4 && ./clientcopy.sh ad3.mp4 c-ad3.mp4
```
- 43.1 s, H.264 High 4.1, -16.0 LUFS, client copy 7.1 MB. After his yes: Drive, `ads.json` (new trade `fashion`: clothing brands, boutiques, jewelry, bags, shoes; decide with him
  whether `price-ink` stays), daily page. Clothing brands are not in the January daily search yet: ask him.

## Ad 4, "You fill the jobs. Now, let's fill your pipeline.": staffing agencies (28 Dec 2026, song picked; in the client list since 28 Dec)
Otis: "I want to make number 4 add. Make it for staffing agencies. explain what Meridian products can do for their particular niche in business."
It takes the place of the sunset ink ad as number 4 on the ads page; `price-ink-sunset` stays in the client list until his yes.
- `LOOK=staffing` (`staffing.js`, built from `fashion.js`): a rail of staff ID badges runs through the whole ad. Each scene is a badge on an orange lanyard; the camera flicks along
  the rail and pushes in until the badge photo fills the screen. A badge names each product. Roles shown: warehouse, healthcare, front desk, industrial, welding, office, kitchen.
  Display type Big Shoulders Display 800 (SIL Open Font License, `fonts/bigshoulders8.woff2`, family `BS`). One accent: safety orange `#f2541b` on navy ink and a light wall.
- What each product does for a staffing agency (the words on screen and in the voice): website lists open jobs, with one form for job seekers and one for employers; video ad shows the
  jobs being filled, sized for every platform; digital card plays their commercial and opens their job page with one tap; Agent CRM tracks every staffing request and drafts the
  follow-ups for approval; hiring portal keeps every candidate on one board, from applied to interview to hired (the card on the board moves on those words).
- Clips and ids: `staffframes.sh` (Adobe Stock free collection, licensed 28 Dec). All mock-ups are a made-up "Your Business"; names on them are made up.
- Ad research (Meta Ad Library, "staffing agency hiring now" and "staffing agency owners", 0 credits): the longest runners are agencies speaking to job seekers and naming the roles
  (Atlas Staffing 347 days, "Apply online or in person"; Fenix Staffing 339 days, a list of trades; Swift Staffing 289 days, "connects hardworking people with immediate openings").
  Ads to agency owners speak to the daily load ("Between filling caregiver shifts, managing schedules...", 39 days). Idea taken: name the roles, and speak to both sides of the business.
- Voice: Brian in vidIQ (`nPczCjzI2devNBz1zQrb`, 14 credits, 23 left; business use allowed): `vo/w_*.mp3`, words in `vo/w_script.json`. The closing line is one recording
  (`CLOSE=w_close.mp3`); Warehouse, Healthcare, Office, Hospitality land on their badges (`WD`), and "Call Meridian Interface now" starts as the ending arrives.
- **Song: Otis picked number 1, "Upbeat Electronic Corporate" (Adobe Stock 462873852, free, licensed)**, 28 Dec: "Use #1 song. Electronic Corporate." The page shows that version only.
- 120 beats a minute, `BEATS` 8, 12, 10, 10, 14, 13, 16, cut 41.5 s. Three songs for him to hear, all free and licensed, all cut to the same beat so no re-timing is needed:
  1 "Upbeat Electronic Corporate" 462873852 (from 13.49 s; its full beat comes in as the website arrives), 2 "Energetic Motivate Funk" 487400178 (from 11.985 s),
  3 "Upbeat Pop Background" 481020657 (118 a minute, played 1.7 percent faster to match, from 7.871 s after the speed change).
  To find a song's beat, look at where its snare and hi-hat fall, not its bass: the funk song's bass plays between the beats, and the first cut sat a quarter second off.
- Lesson: a class named `bd` on the badge frame hid the hiring board (the kit's board uses `.bd`). The frame is `.bdg`. A look named `phone` wrote over the phone ad's frames: it is `call`.
```
./staffframes.sh WORK WORK/sky
for i in 0 1 2 3; do PART=$i/4 LOOK=staffing SKY=WORK/sky node render.cjs first 9x16 FR/fr-staffing-9x16 all a & done; wait       # about 2 minutes
CLOSE=w_close.mp3 END=6.6 python3 mix.py vo FR/fr-staffing-9x16/tl.json FR/fr-staffing-9x16/cues.json FR/end-swarm-staffing-9x16/cues.json SFX mix.wav
CUT=41.5 END=6.6 FMTS=9x16 MAXRATE=6500k CRF=19 ../product-ads/crm/build.sh FR staffing mix.wav swarm OUT
COVER=1 LOOK=staffing SKY=WORK/sky node render.cjs first 9x16 STILL 2.6 a
cover.cjs OUT/<file>.mp4 --at 2.6 --still STILL/t02.60.jpg --headline "Fill your|pipeline" --bake --maxrate 6500k
VOICE_END=44.7 ./addmusic.sh OUT/<file>-with-cover.mp4 song.wav ad4.mp4 && ./clientcopy.sh ad4.mp4 c-ad4.mp4
```
- After his yes and song: Drive, `ads.json` (new trade `staffing`: staffing and temp agencies, recruiters; decide with him whether `price-ink-sunset` stays), daily page.
  Staffing agencies are not in the January daily search yet: ask him.

## Ad 5, "You started the business. Now, let's get it noticed.": entrepreneurs and new business owners (28 Dec 2026, song picked; in the client list since 28 Dec)
Otis: "Ad number 5. Let's make that one for entrepreneurs and new business owners."
- Look (`LOOK=startup`, `startup.js`, `startupframes.sh`): a phone feed of people who just opened. Every scene is a full-screen clip and the feed swipes up to the
  next one on the beat, with a yellow ground showing in the gaps. A yellow shop-door sign drops in on its cord and names each product. It opens on a CLOSED sign
  being turned to OPEN. Made to look unlike ad 3 (clothes rail) and ad 4 (badge rail): no rail, no far view, Fraunces 900 (open licence, family `FR`), one accent.
- Voice (Sarah, vidIQ, 14 credits; files `vo/e_*.mp3`): "You started the business. Now, let's get it noticed." / "Your website tells people who you are, what you
  offer, and how to reach you." / "Your video ad introduces your business, sized for every platform." / "Your digital card plays your commercial, and saves your
  contact with one tap." / "Your Agent CRM tracks your first leads, and drafts each follow-up. You approve every one." / "And when you are ready to grow, your
  hiring portal keeps every applicant on one board." / "A shop. A studio. A food truck. An online store. Whatever you are starting, we can help you market it.
  Call Meridian Interface now, and get your quote."
- Clock: 120 beats a minute. BEATS hook 9, web 11, ad 10, card 10, crm 14, hire 12, all 16; cut 41.0 s, ending 6.6 s, cover 0.5 s: 48.1 s.
- Clips (Adobe Stock free collection, licensed 28 Dec; ids and crops in `startupframes.sh`): sign turned to OPEN, owner at her shop door, baker, florist,
  bakery owner, florist taking an order by phone, man at a laptop, OPEN sign, potter, food truck, online seller, owner in an apron.
  A head near the top of a clip gets room for the sign with `up2` (the top rows stretched and blurred), never a mirror of the head.
- The mock-ups show a new bakery (website, card) and the florist (video ad); the leads and the draft are worded for any new business.
- Ad research (Meta Ad Library, 0 credits): the longest-running ads aimed at business owners open on the owner's own situation, so the hook speaks to
  "you started the business".
- Build: `startupframes.sh WORK WORK/sky`, then `LOOK=startup SKY=WORK/sky node render.cjs first 9x16 FR/fr-startup-9x16 all a` (four parts), `CLOSE=e_close.mp3
  END=6.6 mix.py`, `CUT=41.0 END=6.6 build.sh FR startup`, cover (`--at 3.4 --headline "Just opened?|Get noticed"`, `COVER=1` still), `VOICE_END=44.15 addmusic.sh`.
- Songs to hear (Adobe Stock free audio, each set to 120 so the beat lands on the swipes and its full beat starts as the website arrives):
  1 "Upbeat Happy Pop" (519158851, from 10.806 s, 122 to 120), 2 "Inspiring Corporate Motivational Music Summer Happy" (736749418, from 2.936 s, 122 to 120),
  3 "Uplifting Pop" (519151048, from 13.575 s, 115 to 120).
- Checks: stills of every scene over three rounds and a 30-frame strip of the finished file; all three files H.264 High 4.1, 1080x1920, 48.1 s, -16.0 LUFS,
  0 decode errors, first frame is the cover (0.995), "music exit ok"; drum hits on the half-second grid (song 2: 2 ms, song 3: 16 ms before a 17 ms nudge,
  song 1: hits at 5.0, 5.5, 6.0 s). The voice lines were matched to their files by length, not listened to.
- Song picked (Otis, 28 Dec 2026: "Song 1 Happy Pop"): 1, "Upbeat Happy Pop" (Adobe 519158851). The ads page shows Ad 5 with that song only. Private Drive copy
  id `12imgnW-c4tiJRu-p5XtJL1HSKC_TithE` (sha256 `6bc43e0e1f5855cacb94c242fd367a188c474d0c319f67fcaac39ac956ad4c2f`).
- On the ads page it took slot 5 from the green and gold ink ad, which stays in the client list. Not in the client list until he says yes.
### Ad 5 in every social shape (28 Dec 2026)
Otis: "make # ad 5, ready for all social media platforms for tomorrow." The ad fills the tall frame from top to bottom, so a plain crop cuts off its signs and
product screens. Each shape has its own layout (`LY` in `startup.js`); the first tall one, as sent to clients, is unchanged (three frames compared after the change).
| Shape | File | Layout |
|---|---|---|
| Tall, safe (`SAFE=1`, 9x16) | `ad5-tall` | For Reels, TikTok, Shorts and Stories: screens and closing words end above y 1500, clear of the right-hand buttons |
| Feed 4:5 | `ad5-feed` | Same clips cut wider (`startupframes.sh WORK WORK/sky 4x5`, frames in `sky/f45`), signs and screens at about 0.78 |
| Square 1:1 | `ad5-square` | Clips cut to a square (`... 1x1`, `sky/f11`), signs and screens at about 0.65; the CRM sign sits in the corner beside her head |
| Wide 16:9 | `ad5-wide` | The feed runs as a 4:5 column on the left; signs, screens and words hang on a dark wall beside it. No blurred sides |
- The two clips filmed upright (crm, you) are cut from their own height for 4:5 and 1:1.
- Build: `SAFE=1 LOOK=startup SKY=WORK/sky node render.cjs first 9x16 FR/fr-startupsafe-9x16 all a`, and `first 4x5|1x1|16x9 FR/fr-startup-<shape>`;
  ending `MARK=aurora node ../product-ads/ending/render.cjs ENDSITE swarm <shape> FR/end-swarm-startup-<shape> all products` (the tall one uses the 9x16 ending
  under the name `end-swarm-startupsafe-9x16`); the same `mix.wav`; `CUT=41.0 END=6.6 MAXRATE=4500k CRF=19 build.sh FR startup|startupsafe`;
  cover `--at 3.4 --headline "Just opened?|Get noticed"` with a `COVER=1` still (16:9: one wide frame of the shop-door clip); `VOICE_END=44.15 addmusic.sh`, Happy Pop.
- Checks: every scene looked at in all four shapes before the full render, and a 13-frame strip of each finished file from cover to ending. All four: H.264 High
  4.1, 30 fps, AAC 48 kHz, 48.1 s, -16.0 LUFS, 0 decode errors, opens on its cover (0.997), faststart, "music exit ok", 24 to 28 MB.
- Posting kit page (private): https://claude.ai/artifact/LtiDR7SVwVVAYVov4YQAmt (slug `a115f743-daaa-4c94-9a46-fc1d34eea417`): each video, its cover, the words
  for each app, Save and Copy buttons (downloads capability; the Save buttons need his tap, not tried from here). The same eight files were sent to him in the chat.
- Posted 28 Dec 2026 on his word, tall version: Instagram @meridianinterface https://www.instagram.com/reel/DhfiYOTBeC5/ and the Meridian Interface
  Facebook page https://www.facebook.com/reel/1201527302256290/ . Other platforms: not posted. Any further post needs his word and the named account.


## Ads 3, 4 and 5 in the client list (28 Dec 2026)
Otis: "Add Ads 3, 4 and 5". Stored in his Drive folder "Meridian Ads for clients (2027)", shared by link, and added to
`.claude/skills/meridian-client-email/assets/ads.json` (21 ads) and to the daily page under `ads/`:
- `price-fashion`, trade `fashion`, 43 s, "Luxury House", Drive `1QnNvbW7HGq5Xi0c87wFMab-BJO8vAIsV`
- `price-staffing`, trade `staffing`, 49 s, "Upbeat Electronic Corporate", Drive `1-A2hjp6eOOr5RmFdvWCYe7JNxIAlG4mX`
- `price-startup`, trade `new`, 48 s, "Upbeat Happy Pop", Drive `1acibbw1UwoVOn0cMLxpZOLXduQc386PD`
Each goes only to its own kind of business (`any` is false). Checks: each Drive file answers 206 video/mp4 to an iPhone and matches the approved file;
a test email built for each (to his own address, not sent): 22 PASS, 0 FAIL, 0 HOLD; in 3,000 random picks per trade no other trade got one of the three.
The January daily search looks for those three kinds of business too (his yes, 28 Dec; `meridian-daily-outreach`, January section, step 2).

## Ad 13, new music (28 Dec 2026, song picked; in the client list since 28 Dec)
Otis: "Add 13. Let's update the music." (Ad 13 is the salons and studios ad, `BG=niche`; its sound was still the old salon ad's, with "Get into the groove".)
- The voice and effects were mixed again without music, with the niche picture's own effect cues: `END=5.8 BRAND_AT=1.7 mix.py vo FR/fr-niche-9x16/tl.json
  FR/fr-niche-9x16/cues.json FR/end-glass-niche-9x16/cues.json SFX mix13.wav`, laid under the finished picture half a second in (the cover). The voice
  sits where it was (0 ms apart from the current ad). Then `VOICE_END=30.83 addmusic.sh` and `clientcopy.sh`.
- Songs (Adobe Stock free audio, licensed 28 Dec), each cut so its lift or full beat comes in as the website scene arrives (4.59 s):
  2 "Smooth Upbeat Lounge Soul" (487400332, from 7.41 s, 100 a minute), 3 "Dynamic Fashion House" (500898532, from 11.39 s, 120),
  4 "Chill Trap Beat" (346968248, from 3.39 s, 120). The page also plays the song it has now as number 1.
- Not used: "Lounge House" (429391165): its kick made the fade step down by 10 dB, so `addmusic.sh` failed its ending check.
- Checks: all three H.264 High 4.1, 1080x1920, 32.4 s, -16.0 to -16.1 LUFS, 0 decode errors, first frame is the cover (0.991), "music exit ok".
  The songs were chosen by name, tempo and loudness curve, not by ear.
- Song picked (Otis, 28 Dec 2026: "Song 2 Lounge Soul"): "Smooth Upbeat Lounge Soul" (Adobe 487400332). The ads page shows ad 13 with that song only.
  Client copy sha256 `3c06fb37cc48e524ee160878421c31e2f076f2dffcdcc40843ac7952c261a183`, in his private Drive folder of ads waiting for his yes.
- In the client list (Otis, 28 Dec 2026: "Replace salon ad"): `lineup-niche` took the place of `lineup-salon` in `ads.json` (still 21 ads; trade `salon`
  only). Drive `14sklRBuvux6szv3h7q5M_m5yHPT1KOfw` in "Meridian Ads for clients (2027)", shared by link; on the daily page as `ads/lineup-niche.*`.
  Checks: 206 video/mp4 to an iPhone and the approved bytes; a test salon email (not sent) 22 PASS, 0 FAIL, 0 HOLD; in 3,000 picks salons never got the old ad.
  The old ad's Drive file and its daily page files were left in place, unused.

## Ads 6 and 7: landscaping, and gyms and trainers (28 Dec 2026; finished with voices and his songs; not in the client list)
Otis, after the two directions were named (ad 6 landscaping and outdoor living, ad 7 gyms, trainers and fitness studios): "Build both".
Both are built like ads 3, 4 and 5 (the five products, one scene each, then four quick words and the closing line), each with its own look.
- **Ad 6, `look=yard` (`yard.js`, frames `yardframes.sh`, page id `price-yard`).** Every scene is a full-screen clip of real yard work. Scenes change the way a
  mower leaves stripes: six bands of the next clip come down one after another. Each product is a white yard sign planted in the grass at the bottom, its screen
  floats at the top, and the clip's subject shows between them. Young Serif (open licence, `fonts/youngserif.woff2`, family YS), deep green, cream, one marigold
  accent. Cover: the mower's stripe from above, "Win the whole street" (`cover.cjs --shift -420`; use about -560 next time so the mower's driver shows whole).
- **Ad 7, `look=fit` (`fit.js`, frames `fitframes.sh`, page id `price-fit`).** Hard, slanted cuts with a volt-yellow slash on the beat; each product is named in tall
  capitals on a slanted volt bar at the top with an interval-timer ring counting 1/5 to 5/5; screens come up from the bottom; the frame shakes once when a bar lands.
  Anton (open licence, `fonts/anton.woff2`, family AN), black, white, one volt accent. Cover: the two trainers, "Fill your classes" (`--at 39.6`).
- Clips: Adobe Stock free collection, licensed 28 Dec 2026, ids and what each shows at the top of the two frame scripts. Two helpers previewed about 40 free clips
  for each ad at 720 first. Not used on purpose: shirtless or body-focused gym clips. One patio clip (700348737) exists only in HD and is sharpened.
  The closing pair of trainers do not fit a tall crop, so they are cut wider and set on their own blurred, darkened picture (`fitframes.sh`).
- **Voice (28 Dec, 6:05 p.m.):** ad 6 Brian (`vo/g_*.mp3`), ad 7 Sarah (`vo/f_*.mp3`), vidIQ, 14 credits each. Every word lined up with the script (offline aligner); measured, not heard.
- `BEATS` now follow the real lines, at the speed of his songs: ad 6 "Burst Of Sunshine" 125 a minute, ad 7 "Sport Trap" 75 (counted as 150, pushes on every second count). The four quick words and their clips change as the voice says them.
  The closing recording is cut in two so "Get a quote at Meridian Interface." lands 1.5 s into the Liquid Blob ending, on the logo.
- Build: `ENDST=liquid END=5.8 ENDFR=<liquid ending frames> BRAND_AT=1.5 BRAND=g_quote SONGS=3 VOICE_END=44.82 COVER_ARGS='--shift -560' buildlook.sh yard <work> vo 1.3 'Win the|whole street' 6`
  and `BRAND=f_quote SONGS=2 VOICE_END=45.45 buildlook.sh fit <work> vo 40.98 'Fill your|classes' 7`.
- "Burst Of Sunshine" thins out at 37.5 s, so under the 47 s ad `addmusic.sh` failed its ending check. The cut used now plays the source from 0.46 to 25.87 s, then goes back exactly eight bars (15.36 s, to 10.509 s)
  with an 80 ms crossfade on the beat, and stays full to the end. No click at the join (measured). For other songs: check the loudness across the whole length of the ad first.
- Songs to choose from (Adobe Stock free audio, licensed 28 Dec; each cut so a beat falls as the picture starts after the cover):
  ad 6: 1 "Happy Positive Acoustic" (481021303, 120 a minute), 2 "Peaceful Picking" (676139767, 140), 3 "Burst Of Sunshine" (676139893, 125).
  ad 7: 1 "Active Sport" (511567099, 138), 2 "Sport Trap" (506610450, 75, from 19.908 s so its full beat lands on the website scene, 5.7 s into the file), 3 "Drive Indie Rock" (593906651, 120).
  Not used: "Inspired Workflow" (676139661) on ad 6 and "Trap Beat" (346968159) on ad 7: their sparse beats made the fade step down, so `addmusic.sh` failed its
  ending check. The songs were chosen by name, tempo and loudness curve, not by ear.
- Checks on the six previews: every scene looked at with the real clips before the full render (and four crops fixed: a cleaner aerial for "the whole street",
  the card man clear of the phone, the rope clip clear of wall lettering, the class clip on its faces); a 13-frame strip of each ad from cover to ending looked at;
  H.264 High 4.1, 1080x1920, 30 fps, yuv420p, 49.6 s and 48.4 s, 7.0 to 7.1 MB, -16.0 to -16.5 LUFS, 0 decode errors, "music exit ok" on all six.
- **The first previews popped and clicked (Otis, 28 Dec: "All the songs have a popping sound... a popping, clicking through the music").** Cause: with no voice the
  mix held only the effects (-26 LUFS), so `addmusic.sh`'s plain gain to -16 LUFS lifted everything 8 dB too far and all six files peaked near +8.7 dB: clipping.
  It was the mix, not the video or the songs. Two gym songs were also clipped at their source ("Not Bad (Sport Energy)" 462873841: a third of its peaks flat at
  full scale; "Upbeat Catchy Hip-Hop" 413928474 and "Trap Beat" 346968159 nearly so) and were replaced. Fixes in `addmusic.sh`: `MUSIC_ONLY=1` (a preview before
  the voice: the song alone at -16 LUFS, no effects), the gain is held back where peaks would pass -1.5 dB, and the script now stops on a clipped song
  ("SONG FAIL") or a finished file that peaks above -1 dB ("PEAK FAIL"). The six previews after the fix: -16.0 to -16.1 LUFS, peaks -0.9 to -5.5 dB, no sample at
  full scale, no click-like jump in the waveform (a scan of every 0.1 s). The finished ads with a voice were never affected (ad 5 -0.9 dB, ad 13 -1.7 dB).
  On the page the six files have new names (`price-yard-c1..c3`, `price-fit-c1..c3`) so no browser plays an old copy.
- On the ads page as numbers 6 and 7 with "Pick the song" (the two ink colour ads that held those numbers stay in the client list and their files stay on the page).
  Not in the client list (`ads.json`): that waits for the voice and his yes.
- The disk filled while the 4K clips came down and six files were cut short; they were finished after room was made (raw clips of finished ads deleted from the
  scratch folder: they can be downloaded again). Each file's size was checked against the server's before any frame was cut.

## Event planner "Citrus Supper" and real estate (28 Dec 2026; ad 19 finished and in the client list, ad 20 still a preview)
Otis, with a picture of the pink "Event Package" cover: "Yes, we can do one for real estate. Here's my event planner. Add. On the event planner ad, let's update the background. Oh, let's update
the whole thing and add the new ending logo for both of them." Claude's reading: a new real estate ad, and the pink balloon event ad redone from top to bottom, both with the Liquid Blob ending.
Numbers 19 and 20 on the ads page. Ad 18 (six events) and Ad 9 (California coast) stay as they are.
- **Ad 19, `look=citrus` (`citrus.js`, frames `citrusframes.sh`, page id `event-citrus`).** One made-up event, "Citrus Supper" by "Poppy Events", from lemons and a set table to sparklers on a roof. No pink,
  no balloons: lemon yellow, bright blue, cream; Caprasimo (open licence, `fonts/caprasimo.woff2`, family CP). Scenes tear along a slanted, toothed line like a ticket; each piece is named on a yellow
  ticket (1 of 4 to 4 of 4). **The voice is in it:** Sarah's own event lines (`../event-package-ad/vo`), closing on "Get a quote at Meridian Interface." (`brand_quote.mp3`). Same four pieces and order as before
  (website, video ads, live card, flyers), so the `email` block of `event-package` fits it. 24.25 s + ending. The date on the pieces is Saturday, May 15 (2027).
- **Ad 20, `look=estate` (`estate.js`, frames `estateframes.sh`, page id `price-estate`).** "You open doors for everyone else. Now, let's open a few for you." Each full-screen clip swings open like a door to
  show the next; each of the five products hangs from a house key as a red, house-shaped key tag. DM Serif Display (open licence, `fonts/dmserif.woff2`, family DS), white, ink navy, one red. 40.5 s + ending.
  **Voice not recorded** (vidIQ had 9 credits): the words are in `vo/r_script.json` (Brian). When recorded: set `BEATS` and the `WD` times in `estate.js` to the lines, render again, and take `MO=1` off the estate line
  of `liquidend.sh` with `CLOSE=r_close.mp3`, as for ads 6 and 7. The wording names no kind of buyer (fair housing).
- Build: `<x>frames.sh <work> <work>/sky`, four `PART` renders into `<work>/fr/fr-<look>-9x16`, `COVER=1` still at 23.6 (citrus) and 3.6 (estate), then `liquidend.sh citrus|estate <work>`.
- Songs (Adobe Stock free audio, licensed 28 Dec, each cut to start on a beat; chosen by name, tempo and loudness, not by ear): ad 19: 1 "Summer Chilling" 545964068, 2 "Balearic Sea" 470629857,
  3 "Happy Summer Latin" 513024137 (a 13 s loop). Ad 20: 1 "Inspiring Hopeful" 481021514, 2 "The Signs Of Progress" 511566807, 3 "Inspiring Motivational Optimistic Upbeat Corporate" 413928220.
  Not used: "Nu-Disco Theme" 353741668 (clipped at its source).
- The clips came from Adobe Stock's free collection; ids are at the top of the two frame scripts. The preview-picture host (ftcdn.net) is blocked here, so clips are picked from their own HD copies.
- Checks: strips of both ads from cover to ending looked at; H.264 High 4.1, 1080x1920, 30.6 s and 46.8 s, about 7.1 MB, 0 decode errors, -16.0 to -17.4 LUFS, peaks -1.5 dB or lower, "music exit ok"
  (estate song 2 first peaked at -0.9 dB and was lowered 1.2 dB). Measured, not heard. The ads page reached its 256 MB limit: nine older files it no longer played were taken off (yard and fit `-c1` to `-c3`, and the
  versions of `price-fashion`, `event-package` and `lineup-coast` before the Liquid Blob ending). The next additions need room first.
- **Ad 19's song is chosen (28 Dec, his words: "Song 1 Summer Chilling").** The page plays that version only (`a/event-citrus.mp4`). The finished email-size file is in his private Drive work folder,
  `1s1ICLx97R_p8vgoJJ9uVst8yE21DQs4E` (sha256 ef56dbd8...41a6), not shared.
- **In the client list since 28 Dec** ("Add Ad 19 next to Ad 18"), beside `event-package`: shared copy `1KqP1fAaDOMm1mtgK1w7vss-t-0CWxFnJ` in the client ads folder, `ads.json` id `event-citrus`.
- **Ad 20's song is chosen (28 Dec, his words: "Song 1 Inspiring Hopeful").** The page plays that version only (`a/price-estate.mp4`). The music-only file is kept in his private Drive work folder,
  `1jdAmewpLZ1480jlS0KTXp2DQmDI4o1dE`, not shared. Next: record `vo/r_script.json` when vidIQ has credits (after ads 6 and 7), rebuild to the voice with this song, then ask for the client list.
- **Ad 6's song is chosen (28 Dec, his words: "Ad 6 Burst of Sunshine"):** song 3, "Burst Of Sunshine" (676139893, `BPM` 125). The page plays that version only (`a/price-yard-lb3.mp4`). Use it for the rebuild
  with Brian's voice. Voice order when vidIQ has credits: ad 6, ad 7, ad 20.
- **Ad 7's song is chosen (28 Dec, his words: "Ad 7 Sport Trap"):** song 2, "Sport Trap" (506610450, `BPM` 75, from 20.9 s). He first picked "Active Sport" and took it back ("That was the wrong song I chose."). The page
  plays `a/price-fit-lb2.mp4`; the other two files stay stored there, unlinked, until the ad is finished. Use Sport Trap for the rebuild with Sarah's voice.

## Ad 11 becomes the arena show (28 Dec 2026; finished with song 1, "Don't Slow Down", his pick; in the client list as `lineup-arena`, in place of `lineup-stage`)
Otis: "I do like the concept on add 11, but I want to update it and make it more dynamic, more of a spectacle." then "and also give it the new ending." The light show idea stays (one colour per product, lights that lock on
each one, Sarah's same lines); the small stage becomes a night stadium with a camera that flies. `ad.html#v=lineup&bg=arena`, `arena.js`, frames `arenaframes.sh` + `arenamask.py`, page id `lineup-show`.
- One 3D world drawn on canvas (camera, arches of light, rig and floor beams, lasers, 3,400 lights in the stands, about 3,500 people), product screens hung in it, and real parts from Adobe Stock's free collection: the crowd's hands
  and phones (a cut-out laid over with "multiply"), two columns of real flame, one firework, a sky of fireworks. No Higgsfield, no credits. No strobe: two soft flashes, everything else swells.
- A showstopper for each: opening = phone lights and one lamp after another, the camera rushes over the crowd, lights out; website = flames, the wall flips over tile by tile; video ad = the phone drops in spinning, lasers;
  live card = rises spinning out of the stage in gold sparks; Agent CRM = 360 drones circle the screen and draw a check mark when the draft is approved; hiring = follow spots on the crowd, streamers when Jordan is hired;
  all five = camera pulls back, fireworks, confetti. The sign on top is an LED board (Big Shoulders, dot mask); five lamps on it count the products, in place of the old list.
- Build: `arenaframes.sh <work> <work>/sky`; four `BG=arena SKY=<work>/sky PART=i/4 node render.cjs lineup 9x16 <work>/fr/fr-arena-9x16 all a` (about 6 minutes); `COVER=1 ... 24.4` to `<work>/still/arena.jpg`; `SFX=<sounds> liquidend.sh arena <work>`.
  Sounds that are not the kit's own (concert crowd, cheer, fireworks) are Adobe Stock free audio and are not kept in git.
- Songs: 1 "Don't Slow Down (instrumental)" 2244551675 (130 a minute) and 2 "Sport Cyberpunk Synthwave" 481021555, both cut so the drop lands as the stage lights up (4.59 s into the file); 3 "That Technology Beat", the song ad 11 had.
  Looked at and not used: "Dynamic Beat" 513024354 and "Uplifting Dance" 432788623, both clipped at their source. Always measure the original recording: a turned-down or resampled cut hides the clipping from `addmusic.sh`'s song check.


## Ads 8 and 16 rebuilt: cleaning services, and auto repair and tires (30 Dec 2026; FINISHED the same day with voices and his songs, and in the client list since then; see the end of this section)
Otis: "We have 2 business ads that need to be updated. That would be 8 and 16." then "Okay, let's do the cleaning service and auto repair. And tires."
Both are built like ads 6 and 7 (the five products, one scene each, then four quick words and the closing line), each with its own look. `gen816.py` made
`clean.js` and `garage.js` from `yard.js` (same scene plan and clock); both were then edited by hand, so run it again only to start over.
- **Ad 8, `look=clean` (`clean.js`, frames `cleanframes.sh`, page id `price-clean`).** "You make every room shine. Now, let's fill your schedule." Scenes change the
  way a squeegee crosses glass: a slanted blade wipes the next clip in from the left and leaves a band of shine. Each product is named on a white card at the
  bottom, wiped in the same way, with one sparkle; its screen floats at the top. Outfit 800 (open licence, `fonts/outfit8.woff2`, family OF), white, deep teal
  #0b3c49, one aqua accent #6ff0e0. Quick words: Homes. Offices. Move-outs. Deep cleans. Cover: the cleaner's thumbs-up, "Fill your schedule" (`--at 39.6`).
  The phone sits on the left in both the video ad and the digital card scene, so the person shows on the right.
- **Ad 16, `look=garage` (`garage.js`, frames `garageframes.sh`, page id `price-garage`).** "You keep them rolling. Now, let's keep your bays full." Scenes change the
  way a wheel turns: the next clip opens clockwise from twelve o'clock behind one yellow spoke. Each product is named on a number plate (four bolts, the tag
  is its sticker) that comes up, rocks once and settles; the frame knocks once as it lands. Saira Condensed 800 (open licence, `fonts/sairacond8.woff2`,
  family SC), asphalt black, white, one road-yellow accent #ffc21a (his yellow for the auto shop ad). Quick words: Oil changes. Brakes. Tires. Alignments.
  Cover: the mechanic with arms crossed, "Keep your bays full" (`--at 41.2`).
- Car washes and detailing are not in ad 16 any more: they have ads 14 and 15. Cleaning is still one of the six trades in ad 12.
- Clips: Adobe Stock free collection, licensed 30 Dec 2026, ids and what each shows at the top of the two frame scripts. Two helpers looked through about 85
  free clips for each ad. Kept out on purpose: every clip or part of a clip with a readable maker's name (a car badge before 14 s in the engine-bay clip, a
  balancer's name left of the crop, a lift's name before 4.6 s, a wheel's centre cap). Cleaning: the closing shot is the team clip's thumbs-up, and "Offices."
  is the window washer by an office glass wall; the customer with the tablet stands in for the CRM scene (no free clip shows a cleaner with a checklist).
  The video ad scene's clip is shown wider than the others (`WIDE` in `cleanframes.sh`) so her face is clear of the phone.
- Scripts for the voices: `vo/k_script.json` (ad 8) and `vo/m_script.json` (ad 16). Not recorded: vidIQ had 1 credit (150 return 6 Jan 2027) and the ElevenLabs
  connection asked to be reconnected. BEATS still hold ad 6's line lengths; set them to the real lines once the voices exist (as for ads 6 and 7), and cut each
  closing recording into `_close_short` and `_quote`. Voice order when there are credits: ad 20, ad 8, ad 16.
- Songs to choose from (Adobe Stock free audio, licensed 30 Dec; each cut so a beat falls as the picture starts after the cover; previews are the song alone):
  ad 8: 1 "Upbeat Pop Summer" (511567124, 130 a minute, from 16.347 s), 2 "Groove Along (instrumental)" (2244551611, 126, from 15.181 s; it thins a little
  after 36 s of the ad and peaks high, so its preview sits at -17.3 LUFS), 3 "Happy Bright Morning Loop" (513024730, 112, a 17.1 s loop played through, from 0.268 s).
  ad 16: 1 "Driving Commercial Rock 2" (353740601, 120, from 15.964 s), 2 "Cool Life - Stylish Upbeat Stomp Rock" (526743559, 78 counted as 156, a 49.2 s loop,
  from 0.243 s), 3 "Upbeat Energetic Driving Rock Fun" (413928212, 102.5, from 9.133 s). Licensed, measured and not used: "Feel Good This Summer (Long)"
  (936328327: its name suggests a sung song), "The boys work hard" (675781410, a 24.6 s loop), "Energy Rock" (353755491, dips at 42 to 50 s).
  The songs were chosen by name, tempo and loudness curve, not by ear. The picture runs at 126 (ad 8) and 120 (ad 16) until he picks.
- Build: `<x>frames.sh <work> <work>/sky`; four `PART=i/4 LOOK=<look> SKY=<work>/sky node render.cjs first 9x16 <work>/fr/fr-<look>-9x16 all a`; a `COVER=1` still at
  the cover second; `STILL=<that still> COVER_AT=<second> ./liquidend.sh clean|garage <work>` (`<work>/fr/end-liquid` = the Liquid Blob ending frames,
  `<work>/song/<look>-1..3.wav`). `liquidend.sh` reads the cut from the render's own `tl.json` for these two.
- Checks on the six previews: every scene looked at with the real clips before the full render (one fixed: the phone covered the cleaner's face in ad 8's video ad
  scene); a 16-frame strip of each ad from cover to ending looked at; H.264 High 4.1, 1080x1920, 30 fps, yuv420p, 46.8 s (ad 8) and 48.8 s (ad 16), 7.1 MB each,
  -16.0 to -16.1 LUFS (-17.3 for Groove Along), 0 decode errors, "music exit ok" and "peak ok" on all six. Measured, not heard.
- On the ads page as numbers 8 and 16 with "Pick the song" (page version 1798651753-8e05); a fourth button plays the version in use today (orange paper, yellow
  auto shop), whose files stay on the page. The page test: both ads open on a phone and a desktop width, every song button loads its file, no page errors.
  Not in the client list (`ads.json`) and not on the website: both keep the old ads 8 and 16 until he says so.

### Ads 8 and 16 finished (30 Dec 2026)
Otis: "Song for number add 8. Happy bright morning, number 3. Add 16, song 2, Cool Life, Stomp Rock."
- **Songs.** Ad 8: "Happy Bright Morning Loop" (513024730), `song/clean-3.wav`. Ad 16: "Cool Life - Stylish Upbeat Stomp Rock" (526743559), `song/garage-2.wav`.
- **Voices, ElevenLabs** (his connector; `eleven_multilingual_v2`). Ad 16: Brian, one take per line. Ad 8: Sarah, the whole script as one take, then cut into
  lines at the quietest point between them. Details, cut points and credits in `vo/m_script.json` and `vo/k_script.json`. 1,202 credits in all, about 12 cents'
  worth. Lessons: the connector refuses the usage read but records; the free plan turns away takes started together ("free generations are busy"), so start one
  or two at a time, or record a whole script as one take; the audio host (elevenlabsusercontent.com) is blocked from a cloud session, the backup links
  (storage.googleapis.com) in the same result work.
- **The quick words.** Read in a row they come too fast for one clip each, so `<p>_close_short.mp3` moves them to ad 6's spacing (0, 1.14, 2.28, 3.23 s, the
  closing sentence at 4.52 s); `WD` and the four clips keep those times. "Get a quote at Meridian Interface." is `<p>_quote.mp3`, 1.5 s into the ending
  (`BRAND`, `BRAND_AT=1.5`, `QLEN=2.0` in `liquidend.sh`).
- **The clock.** Ad 8: 112 a minute, `BEATS={hook:8,web:9,ad:9,card:9,crm:13,hire:10,all:14}`, 72 beats = 38.57 s, so the ending starts on a bar line.
  Ad 16: the song is 78, counted as 156 so every scene is an even count: `BEATS={hook:12,web:14,ad:12,card:14,crm:20,hire:16,all:20}` = 41.54 s; `HK=6*B`,
  the hook line starts 0.45 s in, and the frame's pulse (`kick`) follows the real beat (every second count).
- **Build.** `SONGS_PICK=clean-3 build816.sh clean <work> 37.3` and `SONGS_PICK=garage-2 build816.sh garage <work> 39.4` (`build816.sh`, kept in this folder; its ending-frames link points at a scratch folder, so set that path first:
  four `PART=i/4` renders, a `COVER=1` still at the cover second, then `liquidend.sh`). `liquidend.sh clean|garage` now mixes the voice (`mix.py`);
  `NOVOICE=1` makes the song-only previews again, `SONGS_PICK` names the one song to build.
- **Checks.** A 16-frame strip of each finished ad looked at, cover to ending: every scene and all four quick words sit on their clips. Each voice line ends
  before the next one starts (from `tl.json` and the files' lengths). H.264 High 4.1, 1080x1920, 30 fps, yuv420p, AAC; ad 8 44.9 s, -16.1 LUFS, peak -2.6 dB;
  ad 16 47.9 s, -17.7 LUFS, peak -1.5 dB (the mix has no limiter, so the gain was held back 1.6 dB for its peaks: voice over a stomp beat); 0 decode errors,
  "song master ok", "peak ok" and "music exit ok" on both. Measured, not heard.
- **On the ads page** (version 1798653104-96d5): Ads 8 and 16 open on the finished version (`a/price-clean-v.mp4`, `a/price-garage-v.mp4`), with a second
  button, "In use today", for the old ad; the six song previews are off the page. Fingerprints in `../ad-list.json` under `being_replaced_by`.
- **In the client list since 30 Dec 2026** (his word, "Use new Ads 8 and 16"): stored in his Drive folder "Meridian Ads for clients (2027)" (shared by link;
  a phone's request answers 206 video/mp4 and the stored bytes match), `ads.json` holds `price-clean` and `price-garage` in place of `price-paper` and
  `price-auto-yellow`, with two new trades (`cleaning`, `carwash`; his rule for them is in CLAUDE.md as Claude's reading). Both are on the daily page under
  `ads/`. A test email for each passed the client-email diagnostic (see SESSION.md). On the ads page the old two and the compare buttons are gone.
- **Not done, his word needed:** the website's video ads section (neither old nor new Ad 8 and 16 is there); the other three social shapes of both ads.
- **Heard and approved by Otis, 30 Dec 2026:** "I listened to 8 and 16. I approve them." Until then both had only been measured.
