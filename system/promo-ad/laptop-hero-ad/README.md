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
