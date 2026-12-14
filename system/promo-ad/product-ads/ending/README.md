# New Meridian endings and logo colours (14 Dec 2026)

Otis asked for a different ending for the Agent CRM ad ("do something different with the logo ... something new that's
going to draw the client in"), then for two bigger ones ("spectacular like a Super Bowl weekend ad"), then for colour on
the M ("Keep it the same structure, but change the color variations to go with the ad"). His verdict on all of it:
"I like all of them. Let's keep them all. I'll use them for marketing purposes for Meridian Interface on all my social
media platforms. I'm not going to post anything today because I still might need to tweak a few things."

**Status: saved, not posted. Nothing goes on any platform until he says so. He may tweak them first.**

## The four endings (`ending.html#style=...`)
| Style | Length | What happens |
|---|---|---|
| `glass` (A) | 5.8 s | Dark. The five agent cursors click the mark onto a frosted glass tile, light sweep, "You" taps the button. |
| `daylight` (B) | 5.8 s | Bright page. Big AGENT / CRM slide in, the lockup on a white card, a blue meridian line. |
| `swarm` (C) | 6.6 s | About 3,500 tiny cursors pour in and build the mark; a flash makes it solid; the rest orbit it as a ring. |
| `ident` (D) | 6.6 s | The mark as a solid 3D block swings round under searchlights on a mirror floor and lands with a flare. |

## The four logo colours (`&mark=...`, made by `recolor_mark.py`)
`aurora` (blue to violet, Claude's pick), `electric` (blue), `spectrum` (blue, violet, pink, orange), `chrome`.
The shape, folds and centre line come from his own `meridian-mark.png`; only the colours are remapped, with a rim light
and a soft shine. His original file and the brand rules for everything else are unchanged. Leave `mark` out for the
original grey mark. `daylight` uses the lockup file and takes no colour option.

## Build
```bash
python3 ending/recolor_mark.py .claude/skills/meridian-brand/assets/logo/meridian-mark.png SITE/logo   # colour marks
MARK=aurora node ending/render.cjs SITE swarm 9x16 FRAMES/end-swarm-re-9x16 all realestate              # ending frames
END=6.6 python3 crm/mix.py VOICE.mp3 fluid-data.wav SFX FRAMES/end-swarm-re-9x16/cues.json mix.wav       # END=5.8 for A, B
END=6.6 crm/build.sh FRAMES re mix.wav swarm OUT                                                         # four shapes
```
SITE holds `ending.html`, `fonts/` (Hanken Grotesk, Inter, JetBrains Mono) and `logo/` (his mark, lockup, colour marks).
Song: "Fluid Data (Loop) Corporate Ambient", Adobe Stock 526737959 (his pick, 14 Dec). The other four licensed options:
Building the Future 1196747893, Future Bass Chill Corporate 487400250, Upbeat Catchy Hip-Hop 413928474, Ambient
Innovation Corporate Beat 506618463.

## Where the files are
- His private Drive work folder, subfolder "Meridian ads - Agent CRM endings and logo colours (14 Dec)": six preview
  videos (720 wide, real estate ad, Reels shape), Sarah's voiceovers for the CRM and Hiring ads, the song, the colour marks.
- Pages: endings https://claude.ai/artifact/5by81mQ4ivrLWSHYVUCJrt, logo colours https://claude.ai/artifact/WgLYpddgrCoTyCYVUMXq81,
  music choices https://claude.ai/artifact/CFRp3zzVT6AWWXXZ3ZQS3K.

## Still to do when he comes back
- His tweaks, then his pick of ending and colour per ad (he may use several).
- Only the Reels shape (9x16) of the real estate ad is built with these endings. Feed, square and widescreen, the
  remodeling version and the hook B versions wait for his go. The layouts were checked in all four shapes for A and B
  only; check C and D in 4x5, 1x1 and 16x9 before building them.
- The Hiring portal ad (film the local board) and the company samples are not started.
