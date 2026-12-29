# NOT IN USE (29 Dec 2026): Otis keeps the shaded logo in the ad endings
Otis, after the rebuild had started: "I just wanted the digital business card to be fixed ... I actually like the shaded ending on the ads for the clients." The rebuild was stopped; no client ad, Drive file, link or page was changed. `logo/mark-*.png` are back to the shaded versions. `relogo.py` and `liquid/clean.py` stay only as tools; do not run them on his ads without his word. Rule: CLAUDE.md, "The clean logo is for the digital card only".

# Swapping the logo in finished ads (29 Dec 2026)
Otis: "Use fixed logo" (yes to the clean mark on his live card and every Meridian ad and film; `system/brand/logo-color`).
- `logo/mark-*.png` are now renders of the clean vector (`brand/logo-color/png.cjs`), so every ending built from here on has it. `recolor_mark.py` made the smoky ones: do not use it again.
- `liquid/clean.py` puts the mark on the Liquid Blob ending frames; `swarm` and `glass` are rendered again with `MARK=aurora`.
- `relogo.py` swaps only the ending pictures of a finished master: same body, same length, sound copied. Then `clientcopy.sh`.
- Use the right master: the ink, paper, shops, home and auto shop masters in `day/first/out`, `lib/m` and `inkc/m` still have the corner symbols he had removed. The clean ones are `nomark/m`.
  Compare each master with the approved client copy before using it.
