---
name: meridian-social-video
description: Deliver every Meridian Interface video, ad, reel or commercial in all the social media shapes at once (9:16 Reels/TikTok/Shorts with text clear of the app buttons, 4:5 Instagram/Facebook feed, 1:1 square, 16:9 YouTube/LinkedIn/X/website). Use whenever a video or ad is made, re-cut or exported for Otis or a client, whenever Otis says a video "looks weird" on Instagram or another platform, or asks for a video "for all social media". Carries the safe zones, the layered build that makes four shapes from one render without new credits, the crop offsets, and the posting guide. Also carries the cover standard (18 Dec 2026): every video gets a designed cover picture, made by scripts/cover.cjs and set when posting, so a profile grid reads as one brand; use it whenever Otis mentions a cover, a thumbnail, or how his posts look on his profile.
---

# Every video ships in every social shape

Otis's rule (6 Nov 2026): **any video or ad I make is delivered fitted for all
social media platforms**, not one shape. It came from the seminar ad looking
"really weird" on Instagram: it was 9:16 only, Instagram's feed cropped it to
4:5 and cut the captions, and on Reels the app's caption text and buttons sat
on top of ours.

Re-shaping is free: it is re-rendering, never new generation. Do not spend
Higgsfield credits on it. (A true widescreen shot, where the stage fills a
16:9 frame, needs new landscape clips: quote first and only if Otis wants it.)

## The four deliverables

| File suffix | Size | Post it to |
|---|---|---|
| `-9x16-reels-tiktok-shorts` | 1080 x 1920 | Instagram Reels and Stories, TikTok, YouTube Shorts, Facebook Reels and Stories, Snapchat, Pinterest video |
| `-4x5-instagram-facebook-feed` | 1080 x 1350 | Instagram feed post, Facebook feed, LinkedIn feed |
| `-1x1-square` | 1080 x 1080 | Feed ads, LinkedIn, X, anywhere that squares |
| `-16x9-youtube-linkedin-x-web` | 1920 x 1080 | YouTube (normal video), LinkedIn, X, the website, email links |

All: H.264 High, 30 fps, AAC 192k 48 kHz, `+faststart`, BT.709 tags, about
-16 LUFS. Keep under 60 s for Stories, under 3 min for Shorts.

## Safe zones (where text may go)

- **9:16:** keep captions, banners, phone numbers and URLs out of the top
  ~270 px and the bottom ~670 px (Reels/TikTok/Shorts put the account name,
  caption and buttons there), and away from the right ~140 px below mid-height
  (like/comment buttons). Captions live around y 1030 to 1250.
- **9:16, the whole picture:** on a computer Instagram shows only the middle
  square of a reel (y 420 to 1500 of 1920). Keep the subject, faces, QR codes and
  every word inside x 60-1020, y 450-1470 in every scene, the cover and the
  ending included (Otis, 1 Jan 2027). Check: crop the finished file with
  `crop=1080:1080:0:420`, make a contact sheet and look at all of it; outside that
  square only plain background may show.
- **4:5:** Instagram's profile grid shows the middle 3:4, so keep text 50 px in
  from the left and right edges.
- **1:1 and 16:9:** nothing covers the frame; keep 60 px margins.
- End card: centre it in the safe area (in 9:16, lift it about 200 px).
- Never let a caption sit on the presenter's face: check the frames.
- Footage that carries its own burnt-in captions (the leads reel, client clips):
  switch our captions off while it is full-frame, or the two sets stack. In a
  crop that would cut its captions (1:1), show that stretch whole on the
  blurred fill instead (seminar ad: 28.6 to 31.7 s).

## How to build them (layered, one render)

Split the overlay into two layers:

1. **Scene layer:** everything that belongs to the picture (panels on the
   stage screen, phones, product tiles). Render once at the master size and
   composite onto the footage: `scene.mp4`.
2. **Text layer:** captions, top banner, end card. Render once per format at
   that format's size, laid out for its safe zone.

Then per format: crop (or fit) `scene.mp4` and lay the text layer on top.

- 9:16: scene as is.
- 4:5: `crop=1080:1350:0:Y` and 1:1 `crop=1080:1080:0:Y`. Pick Y so the panels
  and the speaker's head are both inside (seminar ad: 130 and 140).
- 16:9: never black bars. The vertical picture centred at full height over a
  blurred, darkened, stretched copy of itself
  (`scale=1920:-2,crop=1920:1080,boxblur=40:3,eq=brightness=-0.18`).

Working example: `system/promo-ad/seminar-ad/`:
- `panel.html` takes `#fmt=9x16|4x5|1x1|16x9&mode=scene|text`.
- `render.mjs` reads `FMT`, `MODE` and `OUT`.
- `formats.sh` builds all four from `base.mp4`, `reel.mp4` and `mix2.wav`.

Copy that pattern for new ads. For a video with no overlay layer (a plain
clip), the crop and blur steps alone still apply, but add captions per format.

## Check before handing over

- One frame from each format at the same moments (an opening caption, a
  product panel, the full-frame moment, the end card) in a contact sheet.
  Look for cut-off captions, panels cut by the crop, text on faces, and the
  end card fitting.
- Durations equal, audio present in all four.
- Each shape has its cover beside it and the cover check picture was looked at (see "A cover for every video").
- Upload all four to Otis's Higgsfield library (media_upload, PUT from the
  sandbox, media_confirm) and give him the links with the posting table above.

## Posting guide to give Otis

- Instagram: post the **9:16** as a Reel (it also shows in the feed and
  grid); use the **4:5** only for a regular feed post. Never post the 9:16 as a
  feed post.
- TikTok, Shorts, Stories: **9:16**.
  TikTok gets its own cut when words or a QR code matter: keep them inside x 60-930, y 240-1260 (its buttons sit on the right edge, its caption over the bottom third). Example: `system/promo-ad/profile-3d-ad`, `F=9x16tt`.
- Facebook: Reels/Stories **9:16**, feed **4:5**.
- LinkedIn and X: **4:5** or **1:1** in the feed, **16:9** for a normal video.
- YouTube: **9:16** as a Short, **16:9** as a normal video.
- Website: **16:9** (or 9:16 inside a phone frame).

## A cover for every video (Otis, 18 Dec 2026)

"I noticed on my social media platforms that they don't have this feature, and it looks weird. The last one that we
posted on my social media needs this upgrade. But moving forward, I would like this to happen for all my Meridian
interface products when we're posting on social media, or when we sending out videos to clients or customers."
He sent a creator's reel about one cover rule for every video. Idea only; none of that creator's artwork or wording.

Why it looked weird: an app that is given no cover shows the video's first frame on the profile grid, and our ads open
on an empty backdrop before the first words arrive (the event planner ad showed a blank pink square).

**The standard. A video is not finished until its cover is saved next to it.**
1. **The picture is a frame from the finished video,** never a separate layout. Pick the second that shows the product
   or the result at its best. Never a blank frame, a half-faded caption or the logo ending.
2. **One name plate, one set of words.** A solid plate in the brand's darkest colour carries a small tag line (the mark
   and MERIDIAN INTERFACE) and a headline of two to four words: the product or the promise ("Event Package"), not a
   sentence. The plate goes over the frame's own caption, so the cover never shows two sets of words: `--plate top`
   when the frame's words are at the top (our product ads), bottom otherwise (photo ads, client ads).
3. **Type:** Hanken Grotesk 800, white, tight tracking; the tag in the muted light grey, wide tracking. Same on every
   Meridian cover, so the grid reads as one brand. Never redraw the mark; never recolour it.
4. **Safe area:** every word sits inside the middle 3:4 of a 9:16 cover (y 240 to 1680 on 1080 x 1920), because
   Instagram's and TikTok's profile grids crop to that. A bottom plate also stays inside the middle square.
5. **The cover is inside the video too (Otis, 18 Dec 2026).** "I don't see a cover on the front page before it
   starts. I thought we put that inside the package for skills. Every time an ad is produced, it has a cover for it."
   Every ad is built with `--bake`: the cover is held for the first half second of the file, the sound moved by the
   same half second, so a player, a feed, a text message or a phone gallery shows the cover before the ad starts
   without anyone setting it. The delivered file is `<video>-with-cover.mp4`; the file without it is a working copy.
   The cover dissolves into the ad over 0.2 s (`--fade`, 0 for a hard cut). For a final post use
   `--bake 0.5 --crf 17 --maxrate 4000k`.
6. **Saved next to the video** as `<video>-cover.jpg`, one per shape that will be posted, and named on the review page.
7. **Look before it goes anywhere:** open `<video>-cover-check.jpg` (the whole cover, the 3:4 grid crop, the square
   crop). The script measures; it does not see.

```bash
K=.claude/skills/meridian-social-video/scripts
node $K/cover.cjs /abs/video-9x16.mp4 --at 21.3 --headline "Event Package" --plate top --bake   # Meridian's own
node $K/cover.cjs /abs/video.mp4 --first                                                  # does it open on a blank frame?
```
Options are listed at the top of the script (`--shift`, `--zoom`, `--edge`, `--tag`, `--mark`, `--ink`, `--font`, `--sample`).
The script fails if the words leave the grid crop and warns when the chosen frame, or the video's first frame, is blank.

**Whose brand is on the plate**
- Meridian's own videos: navy plate (`#0f172a`), his mark, MERIDIAN INTERFACE. The defaults.
- A client's or prospect's video ad: their look, not his. `--tag "THEIR NAME" --mark none` (or their logo file),
  `--ink` their darkest colour, `--muted` their accent, `--font` their display font if it is in the build. A prospect
  sample adds `--sample`, and the frame keeps the video's own SAMPLE watermark.
- Card and website walk-through videos get no plate: their picture is a clean frame that shows the design.

**Setting it (checked 18 Dec 2026; the apps change, so re-check when it matters)**
- Instagram: when posting through the connection, pass the cover as `cover_url`. After posting, only in the app: the
  reel, the three dots, Edit, Cover, add from camera roll. The connection cannot change a posted reel's cover, and
  cannot delete a reel either (Instagram refuses it, 18 Dec 2026). To replace one on Otis's word: post the same file
  again with `cover_url`, read the new reel's `thumbnail_url` back and look at it, then he deletes the old reel in the app.
- Facebook Page: the connection can set it, before or after posting: `FACEBOOK_SET_VIDEO_THUMBNAIL` (page id, video
  id, the cover file, `is_preferred` true), then `FACEBOOK_LIST_VIDEO_THUMBNAILS` to confirm the new one is preferred.
  The file goes in through the Composio workbench (`upload_local_file` gives the `s3key`). Done this way on the event
  planner reel, 18 Dec 2026, on Otis's word.
- TikTok: only before posting (Edit cover, Upload). A posted video's cover cannot be changed.
- YouTube: the 16:9 cover is the custom thumbnail. Shorts take a frame chosen in the app.
- Every video Meridian posts from now on is posted with its cover; a post without one is not ready.

**Videos sent to clients and customers**
- A paid video is delivered with its covers (one per shape) in the client's own look, and the delivery email says so.
- In a sample email the play picture of a video ad is that ad's cover: give the sample a `"cover"` entry in
  `email.json` and `meridian-client-email`'s `pictures.cjs` builds it (see that skill).
- Sample and client video ads are built with `--bake` as well, so the file they open or download starts on its cover.
  `cover.cjs --first` reports whether a file opens on a blank frame. A video already posted or already approved in
  his inbox is not re-cut for this unless he asks.

## The ending

Every Meridian video ends with Otis's logo light-up. Use the cleaned, silent file `system/promo-ad/end-card/meridian-logo-ending-clean-9x16.mp4` (never the raw cut `meridian-logo-lightup-9x16.mp4`, whose sound and first frames belong to another ad and read as a glitch; see that folder's README) (navy, the M lights up in blue, "MERIDIAN INTERFACE"), then that video's own product line and the blue meridianinterface.com pill, laid out like `reference-agent-crm-ending-9x16.mp4`. Never redraw the mark. See the README in that folder.

## 16:9 from a vertical video: no blurred sides

Otis does not like blurred side fill on 16:9 (12 Nov 2026). When the video sits on a plain ground, centre the 1:1 crop on that same colour (black for a black stage) instead. For the navy end card, crop 1080x1080 at y=360 so the whole M and its light streak are in frame, and carry the navy to both edges by stretching the outer 4 px columns. Use blur fill only when the footage has no plain ground, and tell Otis first.

## Captions on Otis's own posts (9 Dec 2026)
No city or place hashtags (no #katytx, #houstonsmallbusiness and the like). He asked to remove them from the Street
Market Reel caption. Posted captions cannot be edited through the connected Instagram or Facebook tools, so get the
caption right before posting; a fix after posting is his edit in the app.

## Two hook versions per client ad (12 Dec 2026)
A paid client's ad, and every Meridian ad, is made in two versions with different hooks (playbook 12d),
each in all four shapes: eight files. Before writing the hooks, pick two formats from playbook 7b, write the script in the story order of 7c, run the ad research in playbook 12c (with its scene breakdown) and
note which long-running hook idea each version borrows. Headlines in the video break by hand so no
single word sits alone on a line (playbook 12a).


## More endings and colour logos (14 Dec 2026)

Otis asked for new endings and a logo with more colour for the Agent CRM ad, and kept every one: "I like all of them.
Let's keep them all. I'll use them for marketing purposes for Meridian Interface on all my social media platforms."
So the navy light-up above is no longer the only ending. Four more (glass, daylight, swarm, 3D reveal) and four colour
versions of the M (same shape, recoloured from his file) are in `system/promo-ad/product-ads/ending/` with a README.
Show him the choices for each new ad rather than picking one by default. They are saved, not posted: he posts when he
has made his tweaks.
