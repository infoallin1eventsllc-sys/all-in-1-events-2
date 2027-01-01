# Fog City bridge logo in three 3D styles (1 Jan 2027)

Otis: "keep the bridge logo. Give me 3 different markups with this color pattern that you have for this landing page. 3 different styles for the logo. I need the logo to pop off the screen."

1 Puffy (glossy balloon, fog blue), 2 Paper (layered cut-paper badge, sunset gold), 3 Neon (sign on night brick). Same drawing as `../logos/3-full.svg`.
Free: Blender's Python package (`pip install bpy shapely opencv-python-headless scipy pillow`, Python 3.13), no Higgsfield, no credits.

- `geom.py` reads the logo drawing; `mesh.py` turns shapes into balloons, card and tubes; `logo3d.py STYLE OUT W H SAMPLES FRAMES` renders 13 angles
  (`all.sh` runs all three, about 12 minutes at 960 px on 4 cores); `pack.py` adds the neon glow, fades the edges and writes the page's pictures.
- `index.html`: the picking page (logo turns with the pointer, a finger or by itself). `shot.cjs` takes check pictures.

Private page: https://claude.ai/artifact/6NWUNpKh3p2S4hjYcLKtjv (slug `2b7e79a9-1d2e-49f6-a8a9-9b5d847ff885`).
