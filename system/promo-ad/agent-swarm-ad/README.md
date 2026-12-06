# Agent swarm ad (6 Dec 2026)

Otis sent a TikTok reference (a phone-filmed monitor in a dark room, a swarm of cursors building a web page live,
typed terminal captions, an RGB keyboard) and asked for a Meridian Interface ad in that style: "building out a CRM
agent dashboard ... make it a visual spectacle that's fun and entertaining."

Idea taken, nothing copied: every pixel is drawn in code. The page being built is his real Agent Dashboard demo
(website repo, `public/demos/agent-dashboard/`), in its light theme so the screen glows in the dark room.

## What plays (28.9 s)
- 0 to 3.1 s: empty screen, one cursor tagged "You". "Most CRMs wait for you." Five agent cursors pop in
  (Pipeline Analyst, Account Researcher, Proposal Drafter, Renewal Watch, Meeting Prep).
- 3.1 to 12 s: 38 cursors assemble the shell, the KPI row (count-up), the revenue chart (line draw) and the five agent rows.
- 12 to 19 s: "You" types "Which deals need me today?" into Ask an agent; the needs-attention table, stage bars,
  feed, meetings and inbox fill in.
- 19 to 23.1 s: back to the top, helpers leave, each agent settles on its own row. "Your Agent CRM. Built by Meridian Interface."
- 23.1 s: 0.4 s cross-fade to the clean logo ending (first 5.8 s) with the Agent CRM plate from 2.0 s and voice take 1
  ("Meridian Interface", 0.47 s into the ending).

## How it is built
- `room.html#fmt=9x16|4x5|1x1|16x9[&theme=dark]`: the room. The demo loads in a same-origin 1280x800 iframe that is
  3D-transformed as the filmed monitor; every part of the dashboard is hidden, then revealed on a schedule with a
  selection outline and a cursor. `window.render(t)` draws any moment; `window.CUES` lists the sound cues.
  The agent panel is widened to 480 px inside the iframe so the five agent names read in full.
- `render.cjs <fmt> <outdir> all`: serves `site/` (room.html, `fonts/jetbrains-mono-latin-wght-normal.woff2` and
  `demo/` = the agent-dashboard demo folder) and saves 705 JPEG frames at 30 fps. About 20 minutes for four shapes.
- `mix.py cues.json <sfx dir> <voice> mix.wav`: the score (`../how-agents-work-v2/music.py`, 120 BPM, lands at 23.1 s)
  at -4.5 dB, Meridian's own synthesised effects (prospect-samples kit `assets/sfx`) and the voice. -15.6 LUFS, peak -1.5 dBFS.
- `build.sh`: frames + clean ending + plate (`../laptop-hero-ad/plates.cjs` makes `plate-<fmt>.png`) + mix, four shapes.
- Safe zones: in 9:16 the caption bar sits at y 1046 to 1232; the keyboard fills the bottom band where the apps put their buttons.
- No credits used, no Higgsfield. JetBrains Mono (OFL) for the terminal line.
- Encode: crf 23 (11 to 14 MB each; crf 18 came out 30 to 48 MB because of the film grain). `out/` holds the four finished files.
- Shown to Otis: https://claude.ai/artifact/RncHTXtwFUPYMrHubXim2o (first cut, 6 Dec). Not posted by us; waiting for his changes or his yes.

## Music test with "Lay Low" (6 Dec)
Otis wanted to hear the Dr. Dre "Lay Low" instrumental under the ad, as a private test only. We do not copy the track from
YouTube, Spotify or TikTok. Route used instead: a copy of the 9:16 with our score removed (effects and logo voice kept),
`out/meridian-agent-swarm-ad-9x16-NO-MUSIC.mp4` (`mix.py` with the music at -90 dB), sent to his TikTok drafts so he adds
the song inside TikTok. With his yes: one free upload to Higgsfield storage (media d93fdf33) and his TikTok connection
through Higgsfield, draft mode; no credits. He finishes the draft form himself. Posting with that song needs a licence
or TikTok's own library for his account type.

## Slow music fades and the desk-scene opening (6 Dec, asked, opening not built yet)
Otis: a character walks into his room, sits at his desk (laptop, three screens running code), hits a button and this ad plays;
"the music merges in slowly ... and merges out slower when it says Meridian Interface."
- Fades done on the current cut: `mix-fade.py` (score fades in over 4.5 s, out over 5.6 s from the logo), 9:16 in
  `out/meridian-agent-swarm-ad-9x16-SLOW-FADES.mp4`. Effects and voice unchanged.
- The walk-in scene needs generated video (Higgsfield): waiting for his yes to quote it, then his yes to the exact cost,
  then his approval of every generated picture and clip. Reference pictures of the character and outfit are his uploads
  (not stored in this public repo).
