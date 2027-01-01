"""The Paper logo as flat drawings that print at any size: full colour, and one colour (dark and light)."""
import sys,math,re,subprocess
sys.path.insert(0,'/tmp/claude-0/s/469856706621/scratchpad/fog3')
import geom as G
from geom import *
from shapely.geometry import Point,box,Polygon
from shapely.ops import unary_union
N='#14202b';C='#fff6e8';O='#e8431a';Y='#ffc14f'
S,CX,YY=.66,104,199
b=unary_union([fog,roast]).bounds;TX,TY=CX-(b[0]+b[2])/2*S,YY-b[1]*S
T=f'translate({TX:.3f} {TY:.3f}) scale({S})'
def smooth(y,a,f,ph,x0=0,x1=200,n=22):
    """a soft hill line as true curves"""
    F=lambda x:y+a*math.sin(x*f+ph)+a*.5*math.sin(x*f*1.9+ph*2);D=lambda x:a*f*math.cos(x*f+ph)+a*.95*f*math.cos(x*f*1.9+ph*2)
    h=(x1-x0)/n;d=f'M{x0} {F(x0):.2f}'
    for i in range(n):
        p=x0+i*h;q=p+h;d+=f'C{p+h/3:.2f} {F(p)+D(p)*h/3:.2f} {q-h/3:.2f} {F(q)-D(q)*h/3:.2f} {q:.2f} {F(q):.2f}'
    return d
hill=lambda *a:smooth(*a)+'V230H0Z'
bridge=f'<g fill="none" stroke="{O}" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.6" d="{"".join(hang)}"/><path stroke-width="5" d="{iCable}"/><path stroke-width="9" d="{iTow}"/></g>'
def badge(edge=True):
    return (f'<g fill="none" stroke="{C}" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="116" r="95.5" stroke-width="5" fill="{C}"/><path d="{iHan}" stroke-width="15"/></g>' if edge else '')+f'''<circle cx="100" cy="116" r="94" fill="{N}"/><circle cx="100" cy="116" r="89" fill="{C}"/>
<clipPath id="w"><circle cx="100" cy="116" r="80"/></clipPath><g clip-path="url(#w)"><path fill="#a9cbd6" d="M0 0H200V230H0Z"/><circle cx="100" cy="86" r="37" fill="#ffe2a6"/><circle cx="100" cy="86" r="27" fill="{Y}"/><path fill="#6fa3b4" d="{hill(94,5,.05,.6)}"/><path fill="#3f7385" d="{hill(128,3,.06,1)}"/></g>
{bridge}<path fill="#fff" d="{smooth(103,3.2,.09,.4,22,178,20)}V118H22Z"/>
<path d="{iHan}" fill="none" stroke="{N}" stroke-width="9"/><path d="{iCup}" fill="{N}"/><clipPath id="c"><path d="{iCup}"/></clipPath><path d="{iWave}" fill="{Y}" clip-path="url(#c)"/>'''
def words(edge=True):
    f=lambda d,w,c:f'<path d="{d}" fill="{c}" stroke="{c}" stroke-width="{w/S:.2f}" stroke-linejoin="round" stroke-linecap="round"/>'
    o=f'<g transform="{T}">'
    if edge:o+=f(iFog,15.2,C)+f(iRoa,13.6,C)
    return o+f(iFog,10,N)+f(iRoa,8.4,N)+f'<path d="{iFog}" fill="{C}"/><path d="{iRoa}" fill="{Y}"/></g>'
def svg(body,vb,title):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img"><title>{title}</title>{body}</svg>\n'
w=G.affinity.translate(G.affinity.scale(unary_union([fog,roast]),S,S,origin=(0,0)),TX,TY);x0,y0,x1,y1=w.buffer(8).bounds
FULL=f'{x0-2:.1f} 14 {x1-x0+4:.1f} {y1-12:.1f}';BAD='2 14 206 202'
open('set/fog-city-logo-color.svg','w').write(svg(badge()+words(),FULL,'Fog City Roasters'))
open('set/fog-city-badge-color.svg','w').write(svg(badge(),BAD,'Fog City Roasters badge'))
# one colour: every gap is cut, so it works as a stamp, a cut-out or an engraving
Q=lambda d,n:subpaths(d,n)
def area(d,n=40):
    from shapely.ops import polygonize
    R=[np.array(s) for s in Q(d,n) if len(s)>3];keep=[]
    for f in polygonize(unary_union([LineString(r) for r in R])):
        q=f.representative_point();k=0
        for r in R:a=np.unwrap(np.arctan2(r[:,1]-q.y,r[:,0]-q.x));k+=round((a[-1]-a[0])/(2*math.pi))
        if k:keep.append(f)
    return unary_union(keep).buffer(0)
L=lambda d,wd:unary_union([LineString(s).buffer(wd/2,quad_segs=24) for s in Q(d,40)])
cup1,wav=area(iCup),area(iWave);tw,cb=L(iTow,9),L(iCable,5);hg=unary_union([L(d,2.6) for d in hang]);hn=L(iHan,9)
ring=Point(100,116).buffer(94,quad_segs=90).difference(Point(100,116).buffer(86.5,quad_segs=90))
solid=unary_union([cup1.buffer(4),tw.buffer(4),hn.buffer(4),cb.buffer(3)])
mark=unary_union([ring.difference(solid),tw,cb.difference(cup1.buffer(3)),hg,cup1.difference(wav.buffer(1.2)),hn.difference(cup1.buffer(.01))])
lt=G.affinity.translate(G.affinity.scale(unary_union([area(iFog),area(iRoa)]),S,S,origin=(0,0)),TX,TY+2)
full1=unary_union([mark.difference(lt.buffer(4.5)),lt])
def path(g):
    d=''
    for p in polys(g.simplify(.008)):
        for r in[p.exterior,*p.interiors]:d+='M'+'L'.join(f'{x:.2f} {y:.2f}' for x,y in list(r.coords)[:-1])+'Z'
    return d
for nm,g,vb in(('logo',full1,FULL),('badge',mark,BAD)):
    for c,h in(('dark',N),('light',C)):open(f'set/fog-city-{nm}-one-color-{c}.svg','w').write(svg(f'<path fill="{h}" fill-rule="evenodd" d="{path(g)}"/>',vb,'Fog City Roasters'))
# very small (browser tab, phone icon): cup and bridge only
small=f'<rect width="64" height="64" rx="14" fill="#fbae45"/><g transform="translate(4.2 5.6) scale(.262)"><circle cx="100" cy="86" r="30" fill="#ffe9bd"/><g fill="none" stroke="{O}" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="10" d="{iCable}"/><path stroke-width="17" d="M66 26V106M134 26V106"/></g><path d="{iHan}" fill="none" stroke="{N}" stroke-width="13"/><path d="{iCup}" fill="{N}"/><clipPath id="c"><path d="{iCup}"/></clipPath><path d="{iWave}" fill="{Y}" stroke="{Y}" stroke-width="4" clip-path="url(#c)"/></g>'
open('set/fog-city-icon.svg','w').write(svg(small,'0 0 64 64','Fog City'))
