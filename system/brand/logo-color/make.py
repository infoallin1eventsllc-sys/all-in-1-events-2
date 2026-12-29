#!/usr/bin/env python3
# The colour Meridian mark as a clean vector (Otis, 29 Dec 2026: the logo on his card "looks funny ... warped").
# Same shape as his own file (.claude/skills/meridian-brand/assets/logo/meridian-mark.png, 342 x 333): every edge below was measured from it,
# straight edges and circle arcs only. Same colours as before (blue, violet, pink, orange, gold). Gone: the squeeze, the ragged edges and the dark smoke across the legs.
# use: make.py <out dir>   writes meridian-mark-color.svg (light grounds) meridian-mark-aurora.svg (dark grounds) and five more palettes for ad endings
import sys
# left half; the right half is its mirror about x = 171
leg='M0,64 H74 V260 A72.5,72.5 0 0 1 0,332 Z'
rib='M0,27 A26,26 0 0 1 26,1 H52 A64,64 0 0 1 107.4,33 L171,143.2 V253.5 A39.6,39.6 0 0 1 136.7,233.7 L58.3,98 A64,64 0 0 0 2.9,66 H0 Z'
light='M27.2,1 H52 A64,64 0 0 1 107.4,33 L171,143.2 V218 L54.9,17 A32,32 0 0 0 27.2,1 Z'
def g(i,stops,x1,y1,x2,y2):
    return f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in stops)+'</linearGradient>'
# leg (dark under the fold, bright at the foot), ribbon, light plane: left then right; h = the centre line
C={'color':(['#2a1c9a','#2f45d8','#2f6bff'],['#2f63f5','#6a35e4','#a3167f'],['#8f86ff','#c05cf0','#f0418f'],['#b23a06','#e8730c','#ffb41f'],['#ffb81f','#f7711c','#b3175a'],['#ffdf8a','#ffa55c','#ff5668'],['#ff6fae','#e01f78','#a3125f']),
'aurora':(['#1d2fa8','#2b57e6','#3f8bff'],['#2f6bff','#4a63f2','#5a3fd6'],['#7db4ff','#8fa0ff','#a78bfa'],['#5a1fa8','#9333ea','#e052f5'],['#d65cf7','#a24df0','#5a3fd6'],['#f3b4ff','#d2a0ff','#a78bfa'],['#dcd9ff','#a5a0ff','#6d5cf0']),
# the same palettes as the other five colour versions in promo-ad/product-ads/ending/logo
'electric':(['#0f2fa0','#1d4ed8','#2f7bff'],['#2563eb','#2f6ff0','#1b48c4'],['#6fb0ff','#5a9dff','#3b82f6'],['#0a5a9e','#1286d6','#35c2ff'],['#35b6fa','#2a8df2','#1b48c4'],['#a5e3ff','#74c2ff','#3b82f6'],['#d9ecff','#7db4ff','#2563eb']),
'sunrise':(['#b8340f','#ee5a24','#ff8f2a'],['#ff8a1f','#ff5e62','#c42a72'],['#ffc07a','#ff8f86','#f05597'],['#6a1f96','#9a3fd6','#c06bff'],['#b45cf5','#d94aa8','#c42a72'],['#e2b4ff','#ef8fd0','#f05597'],['#ffd0c4','#ff6a7a','#b82468']),
'chrome':(['#54688f','#7a90ba','#a9bbdc'],['#9db0d6','#8296c0','#5f74a0'],['#dbe5f8','#c0cfec','#96a9d0'],['#54688f','#7a90ba','#a9bbdc'],['#9db0d6','#8296c0','#5f74a0'],['#dbe5f8','#c0cfec','#96a9d0'],['#f2f6ff','#b4c4e6','#6d82ae']),
'gold':(['#7a5508','#a87a14','#dcae3a'],['#e0b03a','#c4921f','#94690c'],['#ffe9a3','#f2cd64','#cf9f2c'],['#7a5508','#a87a14','#dcae3a'],['#e0b03a','#c4921f','#94690c'],['#ffe9a3','#f2cd64','#cf9f2c'],['#fff3c4','#e6ba4a','#8f650b']),
'ivory':(['#a3967c','#c2b69c','#e2d8c2'],['#efe7d5','#ddd2ba','#b9ac90'],['#fffdf6','#f7f0e0','#dfd5be'],['#a3967c','#c2b69c','#e2d8c2'],['#efe7d5','#ddd2ba','#b9ac90'],['#fffdf6','#f7f0e0','#dfd5be'],['#ffffff','#efe6d2','#a3967c'])}
G=dict(a=(0,70,0,332,.45),b=(10,10,165,245,.42),c=(40,0,171,200,.45),d=(0,70,0,332,.45),e=(10,10,165,245,.42),f=(40,0,171,200,.45),h=(0,1,0,332,.55))
for name,cs in C.items():
    defs=''.join(g(i,[(0,c[0]),(G[i][4],c[1]),(1,c[2])],*G[i][:4]) for i,c in zip('abcdefh',cs))
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 342 333" width="342" height="333" role="img" aria-label="Meridian Interface"><defs>{defs}</defs>
<path fill="url(#a)" d="{leg}"/><path fill="url(#b)" d="{rib}"/><path fill="url(#c)" d="{light}"/>
<g transform="matrix(-1 0 0 1 342 0)"><path fill="url(#d)" d="{leg}"/><path fill="url(#e)" d="{rib}"/><path fill="url(#f)" d="{light}"/></g>
<rect x="165" y="1" width="12" height="331" rx="6" fill="url(#h)"/></svg>'''
    open(f'{sys.argv[1]}/meridian-mark-{name}.svg','w').write(svg+'\n')
