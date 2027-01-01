# Fog City Roasters: free sketch step (31 Dec 2026)

Portfolio item p5 on meridianinterface.com (`/demos/fog-city/`), to be redone like the Outburst clothing page.
Otis said "Start the free step": four logo ideas and a sketched storyboard. Nothing on the website changed, no credits spent.

- `logos/`: four logo drafts (1 Fog line, 2 The cup, 3 The bridge, 4 The F), full and icon. Drawn by `logos.py`
  from open-licence fonts (Archivo, Jost, Fraunces, Sora, put in `f/` from npm @fontsource-variable).
- `film.js`, `film.html`, `rend.cjs`: a 23 s rough 3D sketch of all six scenes as one take (beans, espresso, milk,
  bloom, pick yours, hero). Needs three.js 0.180 in `three/`. `node rend.cjs OUT all 0/4 3 3` renders a quarter of the
  frames with logo 3; run parts 0 to 3, then ffmpeg at 24 fps.
- `page.py`: the review page (private page, link in `system/SESSION.md`).
- His coffee prompts are not stored here (public repo). They are ideas only: own cup, own logo, own shots.

## The page preview (1 Jan 2027), `page/`

Private page https://claude.ai/artifact/2krSpDhSgUEYVXhneD23GR (slug `0e3897a6-1035-4b35-8f8a-6307959bbc0e`). Free: real footage from the
free Adobe Stock collection, licensed on his account, $0. The website demo is unchanged until he says so.

- Scroll film: 669786781 bridge in fog, 277789323 beans, 1444090134 espresso, 120568037 coffee and milk, 553859477 latte art,
  507291540 swirl; fog between scenes from 399138728. Photos: 386563446 (mug and bags), 555089090 (blank pouch).
- `get.py` downloads the licensed files to `src/`; `film.py 1280 720 w` and `film.py 576 1024 t` cut the wide and tall film;
  `art/lab.cjs`, `art/logo.cjs`, `art/comp.py` put logo 3 on the bags and mug; `pack.py` packs frames and cuts the tower out so
  "Fog" stands behind it; `mkapp.py` writes `site/` from `index.src.html` and `app.src.js`. Fonts: Fraunces and Hanken Grotesk.
- `test.cjs` clicks everything on five screen sizes (serve with `serve.cjs`). To swap the logo: change `art/3-*.svg` and the cup in `app.src.js`.
- Footage, photos and packed frames are not in this public repo.

**The Paper logo is the Fog City logo (Otis, 1 Jan 2027: "Use 2 Paper").** In the page: the opening, the top bar, bags, mug, order screen and the
turning logo near the end. Cut-outs: `logo-3d/logo3d.py paper-full` and `paper-badge`, then `page/art/sticker.py` (cream edge), `art/comp.py`, `pics.py`.

**The five finishing items (Otis, 1 Jan 2027: "Finish the five").** Phone menu; flat logo set in `logo-set/` (`flat.py` draws the SVGs, `png.cjs` the PNG and PDF copies); sharper 1920 film for big
screens (`page/pack_x.py`, off on slow or data-saving lines); link picture, tab icon and Meridian bar (`python3 mkapp.py live` writes the website copy); portfolio pictures and words
(`page/port.cjs`, `page/portfolio/`). Checks: `bash look.sh` runs both copies, `slow.cjs` times it on a slow phone.
Otis, 1 Jan 2027: Fog City is a WEBSITE project, not a logo project: third on the Work page (Outburst, Big Boy Subs, Fog City, The Frame Shop), and the old Fog City site goes completely.
LIVE since 1 Jan 2027 ("Put Fog City live"), website commit 600c147. How it was done: on the website repo's `main`, `git apply page/website.patch`; replace `public/demos/fog-city/` with `live/`; copy `portfolio/fog-city-*.jpg` to `public/images/portfolio/` and take out the five old `fog-city-roasters*.jpg`; `git rm -r fog-city` (old source); then the full pre-launch check.
`page/remat.py` cuts the bridge out again after a change in `pack.py`; `page/site_pics.cjs` takes the card and link pictures. Merch logo buttons use 150 px copies (`m/*-t.webp`, shrunk from `m/*.webp`).

**Merch page (Otis, 1 Jan 2027: "We need to add a merchandise page", "Hats, hoodies, t-shirts, coffee mugs, cups, koozies", "Use all variations of Fog City Roasters logos").**
Opens from the top bar or `#merch`. Six products, five colors, seven logo versions (full color, badge, one color, one-color badge, Puffy, Neon, patch), drawn live in the browser:
blank product pictures (`m/<product>-s` is the part that takes the dye, `-r` is what keeps its own color and the shadow) plus logo cut-outs. Neon is only offered on Night; Puffy changes its colors on orange.
Blanks: free Adobe Stock photos licensed on his account ($0): 314893737 shirt, 1840894277 hoodie, 236439088 hat, 285695059 mug, 1471341962 cup, 182428715 can (the koozie sleeve is drawn in `merch/cut2.py`).
Build: `merch/get.py`, `cut2.py`, `logos.py`, `out.py`; Puffy and Neon cut-outs come from `logo-3d/logo3d.py puff-full|neon-full` (LIGHT=1 for dark cloth, LIGHT=2 for orange). The code is `merch.src.js`, already inside `page/app.src.js`.
