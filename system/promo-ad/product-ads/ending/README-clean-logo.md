# Swapping the logo in finished ads (29 Dec 2026)
Otis: "Use fixed logo" (yes to the clean mark on his live card and every Meridian ad and film; `system/brand/logo-color`).
- `logo/mark-*.png` are now renders of the clean vector (`brand/logo-color/png.cjs`), so every ending built from here on has it. `recolor_mark.py` made the smoky ones: do not use it again.
- `liquid/clean.py` puts the mark on the Liquid Blob ending frames; `swarm` and `glass` are rendered again with `MARK=aurora`.
- `relogo.py` swaps only the ending pictures of a finished master: same body, same length, sound copied. Then `clientcopy.sh`.
- Use the right master: the ink, paper, shops, home and auto shop masters in `day/first/out`, `lib/m` and `inkc/m` still have the corner symbols he had removed. The clean ones are `nomark/m`.
  Compare each master with the approved client copy before using it.
