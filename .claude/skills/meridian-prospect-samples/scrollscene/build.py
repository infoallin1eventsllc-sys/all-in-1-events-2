#!/usr/bin/env python3
"""Build a scroll-scene sample website from a settings file.

    python3 build.py site.json OUT_DIR

site.json (see example-greatwood.json): name, brand, tel, city, accent, model ("wheel" or "photos"),
eyebrow, h1 (list of lines, the last one is grey), lede, proof, cta1, cta2, nav, scenes, sections,
and for model "photos" a list of photos. Paths to pictures are relative to site.json.
Then record the walk-through video with:  node record.cjs OUT_DIR OUT_DIR/sample-website.mp4
"""
import json, os, shutil, sys

KIT = os.path.dirname(os.path.abspath(__file__))


def ink_on(hex_color):
    h = hex_color.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    return '#111111' if lum > 0.45 else '#ffffff'


def main(cfg_path, out):
    cfg = json.load(open(cfg_path))
    base = os.path.dirname(os.path.abspath(cfg_path))
    os.makedirs(os.path.join(out, 'img'), exist_ok=True)
    shutil.copytree(os.path.join(KIT, 'fonts'), os.path.join(out, 'fonts'), dirs_exist_ok=True)
    for f in ('three.module.min.js', 'RoomEnvironment.js'):
        shutil.copy(os.path.join(KIT, 'vendor', f), out)
    shutil.copy(os.path.join(KIT, 'models.js'), out)

    def bring(p):  # copy a picture next to the page and return its new relative path
        src = os.path.join(base, p)
        dst = os.path.join('img', os.path.basename(p))
        shutil.copy(src, os.path.join(out, dst))
        return dst

    cfg['photos'] = [bring(p) for p in cfg.get('photos', [])]
    for s in cfg.get('sections', []):
        if s.get('img'):
            s['img'] = bring(s['img'])
    for k in ('model', 'scenes', 'h1', 'cta1', 'cta2', 'tel', 'brand', 'name', 'city', 'accent'):
        if k not in cfg:
            sys.exit(f'site.json is missing "{k}"')
    if cfg['model'] == 'photos' and not cfg['photos']:
        sys.exit('model "photos" needs a list of photos')

    page = open(os.path.join(KIT, 'template.html')).read()
    data = json.dumps(cfg, ensure_ascii=False).replace('<', '\\u003c')
    rep = {
        '__TITLE__': cfg['name'] + (' | Sample website by Meridian Interface' if cfg.get('watermark', True) else ''),
        '__PAPER__': cfg.get('paper', '#f5f4f0'),
        '__INK__': cfg.get('ink', '#121212'),
        '__ACCENT__': cfg['accent'],
        '__ACC_INK__': cfg.get('accent_ink') or ink_on(cfg['accent']),
        '__CONFIG_JSON__': data,
    }
    for k, v in rep.items():
        page = page.replace(k, v)
    open(os.path.join(out, 'index.html'), 'w').write(page)
    print('built', os.path.join(out, 'index.html'))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
