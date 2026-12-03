"""Meridian sample kit: colour palettes and background styles (Dec 2026).

Palettes follow the "two colours set the mood, the third makes it memorable" rule:
each has a base, a partner and one accent. theme_from_palette() turns one into the
kit's theme variables with readable contrast (WCAG 4.5:1 for text, 3:1 for the accent on its ground).

Background styles ("less flat" backgrounds). make_bg() writes any picture the style needs into
the given folder and returns a CSS background value. Photo styles use cfg bg.hero.
  felt, fluted, thermal, ripples, graphite, landscape, blueprint, halftone, grainy, grass, dither, photo
"""
import os, random
from urllib.parse import quote

# ---------------- palettes: (base, partner, accent), mood ----------------
PALETTES = {
    'bottle-green':  (('#0f372b', '#efe7d9', '#e9392a'), 'classic, then bold: barbers, law, finance, restaurants'),
    'sand':          (('#e0bfa0', '#7a3f25', '#0c44b0'), 'warm and relaxed, crisp accent: spas, salons, travel, home'),
    'indigo':        (('#0b1326', '#aacdbe', '#f1b439'), 'cool and quiet, gold glow: premium trades, consulting, tech'),
    'sugar-violet':  (('#9471db', '#fff6d8', '#e52f49'), 'playful with personality: bakeries, sweets, kids, events'),
    'pool-blue':     (('#b9e6ec', '#3f251f', '#ffd43f'), 'fresh and impossible to ignore: pools, cleaning, retail'),
    'porcelain':     (('#e8eced', '#181a1e', '#244cfe'), 'clean and precise: plumbing, auto, electronics, medical'),
}

def _rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def _hex(c): return '#%02x%02x%02x' % tuple(max(0, min(255, round(v))) for v in c)
def mix(a, b, t):
    a, b = _rgb(a), _rgb(b); return _hex([a[i] + (b[i] - a[i]) * t for i in range(3)])
def lum(h):
    def ch(v):
        v /= 255; return v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = _rgb(h); return .2126 * ch(r) + .7152 * ch(g) + .0722 * ch(b)
def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + .05) / (lb + .05)
def readable(c, ground, need=4.5):
    """Nudge c toward white or black until it reads on ground."""
    if contrast(c, ground) >= need: return c
    to = '#ffffff' if lum(ground) < .3 else '#000000'
    for i in range(1, 21):
        d = mix(c, to, i / 20)
        if contrast(d, ground) >= need: return d
    return to
def rgba(hx, a):
    r, g, b = _rgb(hx); return f'rgba({r},{g},{b},{a})'

def theme_from_palette(name):
    (p1, p2, acc), _ = PALETTES[name]
    dark, light = (p1, p2) if lum(p1) < lum(p2) else (p2, p1)
    if lum(dark) > .08: dark = mix(dark, '#000000', .55)        # a mid colour (violet, sand) becomes a deep version of itself
    if lum(light) < .6: light = mix(light, '#ffffff', .75)
    acc_text = '#ffffff' if contrast('#ffffff', acc) >= contrast('#111111', acc) else '#111111'
    return {
        'ink': dark, 'panel': mix(dark, light, .07), 'line': mix(dark, light, .16),
        'text': readable(light, dark, 7), 'soft': readable(mix(light, dark, .28), dark), 'acc': acc, 'acc_text': acc_text,
        'hi': readable(acc, dark, 4.5), 'paper': light, 'paper_text': readable(dark, light, 7),
        'paper_soft': readable(mix(dark, light, .35), light), 'paper_hi': readable(acc, light, 3),
        'base': p1, 'partner': p2,
    }

# ---------------- backgrounds ----------------
STYLES = ['felt', 'fluted', 'thermal', 'ripples', 'graphite', 'landscape', 'blueprint', 'halftone', 'grainy', 'grass', 'dither', 'photo']

def _svg(path, body, w, h):
    open(path, 'w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'>{body}</svg>")

def noise_uri(freq='.85', octaves=3, alpha=.55, size=220, kind='fractalNoise', light=True):
    v = '1' if light else '0'
    s = (f"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}'><filter id='n'>"
         f"<feTurbulence type='{kind}' baseFrequency='{freq}' numOctaves='{octaves}' stitchTiles='stitch'/>"
         f"<feColorMatrix values='0 0 0 0 {v}  0 0 0 0 {v}  0 0 0 0 {v}  0 0 0 {alpha} 0'/></filter>"
         f"<rect width='100%' height='100%' filter='url(#n)'/></svg>")
    return 'url("data:image/svg+xml,' + quote(s) + '")'

GRAIN = noise_uri()

def make_bg(style, T, img_dir, photo=None):
    """Return (css background value, list of files written to img_dir). Paths in the CSS are img/<file>."""
    ink, acc, hi, paper = T['ink'], T['acc'], T['hi'], T['paper']
    os.makedirs(img_dir, exist_ok=True); files = []
    def out(name): files.append(name); return os.path.join(img_dir, name)

    if style == 'felt':      # soft textile: fine fibres over a deep tint of the accent
        base = mix(mix(ink, '#ffffff', .07), acc, .12)
        return (f"{noise_uri('1.1', 2, .3, 160)}, {noise_uri('1.1', 2, .34, 160, light=False)}, "
                f"{noise_uri('.03', 2, .16, 400)}, radial-gradient(ellipse at 40% 30%, {mix(base, paper, .10)}, {base} 70%)"), files

    if style == 'fluted':    # reeded glass: soft colour blobs seen through vertical ribs
        ribs = ("repeating-linear-gradient(90deg, rgba(255,255,255,.16) 0px, rgba(255,255,255,0) 7px, "
                "rgba(0,0,0,.26) 15px, rgba(255,255,255,.07) 18px)")
        return (f"{ribs}, radial-gradient(circle at 22% 32%, {rgba(acc, .95)} 0, transparent 38%), "
                f"radial-gradient(circle at 72% 62%, {rgba(hi, .85)} 0, transparent 42%), "
                f"radial-gradient(circle at 48% 108%, {rgba(paper, .5)} 0, transparent 40%), {ink}"), files

    if style == 'thermal':   # heat-map glow
        return ("radial-gradient(circle at 68% 42%, #fff6b0 0, #ffb347 9%, #ff4f7b 21%, #a92bd6 34%, transparent 52%), "
                "radial-gradient(circle at 18% 78%, #ffd36b 0, #ff5c5c 10%, #8a2be2 24%, transparent 40%), "
                f"radial-gradient(circle at 92% 92%, #ff7a3d 0, #b0207a 14%, transparent 30%), {mix('#1a0b46', ink, .5)}"), files

    if style == 'ripples':   # lit water surface
        p = out('fx-ripples.svg')
        _svg(p, "<filter id='w' x='0' y='0' width='100%' height='100%'><feTurbulence type='turbulence' baseFrequency='.004 .018' numOctaves='3' seed='7'/>"
                "<feSpecularLighting surfaceScale='5' specularConstant='.95' specularExponent='22' lighting-color='#ffffff'>"
                "<feDistantLight azimuth='235' elevation='42'/></feSpecularLighting>"
                "<feComposite in2='SourceAlpha' operator='in'/></filter><rect width='100%' height='100%' filter='url(#w)' opacity='.55'/>", 1400, 900)
        return f"url(img/fx-ripples.svg) center/cover, linear-gradient(170deg, {mix(hi, ink, .35)}, {mix(acc, ink, .55)} 55%, {ink})", files

    if style == 'graphite':  # speckled dark stone
        sp = lambda f, a, l: noise_uri(f, 1, a, 200, light=l)
        sp_hi = ("<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='s'><feTurbulence baseFrequency='.9' numOctaves='1' seed='3'/>"
                 "<feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 14 -8.6'/></filter><rect width='100%' height='100%' filter='url(#s)' opacity='.8'/></svg>")
        sp_lo = sp_hi.replace("seed='3'", "seed='11'").replace("0 0 0 0 1  0 0 0 0 1  0 0 0 0 1", "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0").replace("opacity='.5'", "opacity='.7'")
        u = lambda s: 'url("data:image/svg+xml,' + quote(s) + '")'
        base = mix('#1b1c1f', ink, .3)
        return (f"{u(sp_hi)}, {u(sp_lo)}, linear-gradient(118deg, rgba(255,255,255,.07), rgba(255,255,255,0) 40%, rgba(255,255,255,.04) 70%, rgba(0,0,0,.15)), "
                f"{sp('.6', .05, True)}, {base}"), files

    if style == 'blueprint':
        base = mix(mix(ink, '#0b3d91', .55), acc, .15)
        return ("linear-gradient(rgba(255,255,255,.22) 1px, transparent 1px) 0 0/120px 120px, "
                "linear-gradient(90deg, rgba(255,255,255,.22) 1px, transparent 1px) 0 0/120px 120px, "
                "linear-gradient(rgba(255,255,255,.09) 1px, transparent 1px) 0 0/24px 24px, "
                "linear-gradient(90deg, rgba(255,255,255,.09) 1px, transparent 1px) 0 0/24px 24px, "
                f"radial-gradient(ellipse at 50% 40%, {mix(base, '#ffffff', .06)}, {base} 75%)"), files

    if style == 'grainy':    # soft mesh gradient with heavy grain
        return (f"{noise_uri('.75', 3, .22)}, {noise_uri('.75', 3, .18, light=False)}, "
                f"radial-gradient(circle at 15% 20%, {rgba(acc, .55)} 0, transparent 45%), "
                f"radial-gradient(circle at 85% 30%, {rgba(mix(ink, paper, .35), .8)} 0, transparent 48%), "
                f"radial-gradient(circle at 60% 95%, {rgba(hi, .35)} 0, transparent 50%), {ink}"), files

    if style == 'grass':     # bright grass texture, made from noise (no photo needed)
        p = out('fx-grass.svg')
        _svg(p, "<filter id='g' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.55 .018' numOctaves='3' seed='4'/>"
                "<feColorMatrix values='0 0 0 .25 .05  0 0 0 .55 .32  0 0 0 .15 .04  0 0 0 0 1'/></filter>"
                "<rect width='100%' height='100%' filter='url(#g)'/>", 1200, 800)
        return "linear-gradient(180deg, rgba(0,0,0,.05), rgba(0,0,0,.35)), url(img/fx-grass.svg) center/cover", files

    # photo styles
    # photo styles, made with ffmpeg (no Python imaging library needed)
    if style in ('landscape', 'dither', 'halftone') and photo:
        import subprocess
        ff = ['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', photo]
        if style == 'landscape':   # one hue, from a deep shade to a pale tint
            lo, md, hi_ = _rgb(mix(acc, '#000000', .78)), _rgb(mix(acc, ink, .15)), _rgb(mix(acc, '#ffffff', .72))
            cv = ':'.join(f"{ch}='0/{lo[i]/255:.3f} 0.5/{md[i]/255:.3f} 1/{hi_[i]/255:.3f}'" for i, ch in enumerate('rgb'))
            subprocess.run(ff + ['-vf', f"scale='min(1800,iw)':-2,format=gray,eq=contrast=1.12,format=rgb24,curves={cv}", '-q:v', '3', out('fx-landscape.jpg')], check=True)
            return "url(img/fx-landscape.jpg) center/cover", files
        if style == 'dither':      # 1-bit Floyd-Steinberg dither in two theme colours, chunky pixels
            pal = out('fx-pal.png'); files.remove('fx-pal.png')
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', f"color=c={ink}:s=16x8,format=rgb24", '-f', 'lavfi', '-i', f"color=c={mix(hi, '#ffffff', .3)}:s=16x8,format=rgb24",
                            '-filter_complex', 'vstack', '-frames:v', '1', pal], check=True)
            subprocess.run(ff + ['-i', pal, '-filter_complex', "[0]scale=600:-2,format=gray,eq=contrast=1.25,format=rgb24[a];[a][1]paletteuse=dither=floyd_steinberg,scale=iw*3:ih*3:flags=neighbor",
                                 '-frames:v', '1', out('fx-dither.png')], check=True)
            return "url(img/fx-dither.png) center/cover", files
        if style == 'halftone':    # dots sized by the photo's brightness
            g, cols = 14, 115
            raw = subprocess.run(ff + ['-vf', f'scale={cols}:-2,format=gray,eq=contrast=1.2', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
            rows = len(raw) // cols; dot = mix(hi, '#ffffff', .15)
            c = ''.join(f"<circle cx='{x * g + g / 2:.0f}' cy='{y * g + g / 2:.0f}' r='{(raw[y * cols + x] / 255) ** 1.1 * g * .58:.1f}'/>"
                        for y in range(rows) for x in range(cols) if raw[y * cols + x] > 40)
            _svg(out('fx-halftone.svg'), f"<rect width='100%' height='100%' fill='{ink}'/><g fill='{dot}'>{c}</g>", cols * g, rows * g)
            return "url(img/fx-halftone.svg) center/cover", files
    if style == 'halftone':      # no photo: a dot gradient
        w, h, g = 1600, 1000, 16
        c = ''.join(f"<circle cx='{x * g}' cy='{y * g}' r='{r:.1f}'/>" for y in range(h // g + 1) for x in range(w // g + 1)
                    for r in [max(0, (x / (w / g)) * .7 + (1 - y / (h / g)) * .3) * g * .5] if r > .7)
        _svg(out('fx-halftone.svg'), f"<rect width='100%' height='100%' fill='{ink}'/><g fill='{hi}'>{c}</g>", w, h)
        return "url(img/fx-halftone.svg) center/cover", files
    if photo:                   # plain photo (the earlier "bg" behaviour)
        return f"url(img/{os.path.basename(photo)}) center/cover", files
    return make_bg('grainy', T, img_dir)
