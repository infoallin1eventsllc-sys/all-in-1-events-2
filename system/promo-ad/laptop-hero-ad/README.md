# Laptop hero film as a social ad (4 Dec 2026)

Otis asked for the homepage laptop film (the one that opens up, with its sound) to post as an ad.
He prefers this website version to the earlier Higgsfield cut on his laptop.

- Source: the website's `public/video/hero-laptop.mp4` (slowed, cleaned sound he approved on 13 Nov; see `../../media/hero-laptop/`).
- Film 0 to 12.4 s, 0.6 s cross-fade into the clean logo ending (`../end-card/meridian-logo-ending-clean-9x16.mp4`, first 5.8 s).
- Ending text from 2.0 s: "Agent CRM", the two lines Otis saw on the earlier ad, blue meridianinterface.com pill (`plate.html`, rendered by `plates.cjs`).
- The film's own sound rings out over the logo; +1.5 dB to -16 LUFS, peak -1.4 dBFS. 18.2 s.
- Shapes: 9:16 film at y=180 on #060d1d (labels clear of the Reels zones); 4:5 scaled to 1100x1350 and cropped; 1:1 and 16:9 the film centred on navy;
  ending crops y=270 (4:5) and y=330 (1:1, 16:9 with the outer 4 px columns stretched to the edges, no blur).
- No credits used. Build: `node plates.cjs && ./build.sh` in a work folder holding the two fonts from the website's `public/fonts/`.
- Shown to Otis: https://claude.ai/artifact/Lkq47wKVQVXaA94aFW8kmJ (files also sent in chat). Not posted by us.

## Voice at the logo (4 Dec, round 2)

Otis: "There should be a voice at the end of the ad that says Meridian Interface in a woman's voice when the M lights up."
- vidIQ voice Sarah (`EXAVITQu4vr4xnSDxMaL`), three takes in one job (28 vidIQ credits, 13 left until the 6 Dec reset):
  `voice/take1.mp3` plain, `take2.mp3` with a pause, `take3.mp3` confident ([confident] tag). About -16 LUFS each.
- The M starts to light at 0.43 s into the clean ending and peaks at 0.73 s; the voice starts at 0.47 s (12.87 s in the ad;
  take 3 has 0.14 s of lead-in, so 12.73 s). Cross-fade shortened to 0.4 s so the flash lands on clean navy.
- Voice at 0 dB over the film's ring-out (about -21 dB RMS and falling there). Mix -15.8 LUFS, peak -1.4 dBFS.
- `VOICE=voice/takeN.mp3 VDELAY=ms TAG=-takeN ONLY=9x16 ./build.sh` builds one take; default build uses take 1 for all four shapes.
- Otis kept all three takes (4 Dec): every take built in all four shapes, 12 files, on the page and sent in chat.
