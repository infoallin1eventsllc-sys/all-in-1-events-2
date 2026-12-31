import math,glob
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
def F(n,file,**ax):
    return inst(TTFont(glob.glob(f'f/*{n}*/package/files/{file}')[0]),ax)
AR=F('archivo','archivo-latin-standard-normal.woff2',wght=850,wdth=122);AT=F('archivo','archivo-latin-standard-normal.woff2',wght=620,wdth=118)
JO=F('jost','jost-latin-wght-normal.woff2',wght=560);SO=F('sora','sora-latin-wght-normal.woff2',wght=640)
fr=TTFont(glob.glob('f/*fraunces*/package/files/fraunces-latin-full-normal.woff2')[0]);FR=inst(fr,{a.axisTag:{'wght':640,'opsz':100,'SOFT':100,'WONK':0}.get(a.axisTag,a.defaultValue) for a in fr['fvar'].axes})
def text(f,s,x,y,size,track=0,width=None,anchor='l'):
    """outlined letters; returns path data and the width"""
    gs=f.getGlyphSet();cm=f.getBestCmap();k=size/f['head'].unitsPerEm;adv=[gs[cm[ord(c)]].width*k for c in s];w=sum(adv)+track*(len(s)-1)
    if width: track+=(width-w)/(len(s)-1);w=width
    if anchor=='m':x-=w/2
    d='';
    for c,a in zip(s,adv):
        p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.'));gs[cm[ord(c)]].draw(TransformPen(p,(k,0,0,-k,x,y)));d+=p.getCommands();x+=a+track
    return d,w
P=lambda d,e='':f'<path d="{d}" {e}/>'
def wave(x0,x1,y,a,L,ph,h0,h1):
    """a fog band: a long soft wave, thin at its ends"""
    n=60;up=[];dn=[]
    for i in range(n+1):
        t=i/n;x=x0+(x1-x0)*t;c=y+a*math.sin(2*math.pi*(x/L)+ph);h=(h0+(h1-h0)*t)/2
        up.append((x,c-h));dn.append((x,c+h))
    pts=up+dn[::-1];return 'M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in pts)+'Z'
L={}
# 1 the fog line: the name with fog rolling through the lower half
a,w1=text(AR,'FOG',0,150,196,-4);W=w1;_,wn=text(AR,'CITY',0,0,100,2);cs=100*(W-4)/wn;ch=AR['OS/2'].sCapHeight/1000*cs;cy0=164+ch;b,_=text(AR,'CITY',2,cy0,cs,0,width=W-4)
bars=''.join(P(wave(-20,W+20,y,7,W*.9,ph,h,h*1.25),'fill="#000"') for y,ph,h in[(164+ch*o,ph,h) for o,ph,h in[(.34,.3,5),(.55,1.1,8),(.77,2.0,11),(1.0,2.9,15)]])
r,_=text(AT,'ROASTERS',W/2,cy0+50,33,0,width=W-4,anchor='m')
L[1]=(f'0 4 {W:.0f} {cy0+50:.0f}',f'<mask id="m1" maskUnits="userSpaceOnUse" x="-20" y="0" width="{W+40:.0f}" height="400"><rect x="-20" width="{W+40:.0f}" height="400" fill="#fff"/>{bars}</mask>'+P(a)+f'<g mask="url(#m1)">{P(b)}</g>'+P(r),None)
i1,_=text(AR,'F',49,80,86,0,anchor='m')
ib=''.join(P(wave(0,100,y,2.4,92,ph,h,h*1.2),'fill="#000"') for y,ph,h in[(55,.3,3.2),(65,1.2,4.8),(77,2.1,6.4)])
I1=('0 0 100 100',f'<mask id="k1" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/>{ib}</mask><g mask="url(#k1)">{P(i1)}</g>')
# 2 the cup: the O is a cup seen from above
def cup(cx,cy,R,mid):
    ang=-34;ca=math.cos(math.radians(ang));sa=math.sin(math.radians(ang))
    h=f'<rect x="{R*.8:.1f}" y="{-R*.2:.1f}" width="{R*.52:.1f}" height="{R*.4:.1f}" rx="{R*.13:.1f}" transform="translate({cx:.1f} {cy:.1f}) rotate({ang})"/>'
    sw=''.join(P(wave(cx-R*.72,cx+R*.72,cy+R*o,R*.13,R*1.5,ph,R*g,R*g),'fill="#000"') for o,ph,g in[(-.12,.4+cx*0,.11),(.2,1.1,.13)])
    return f'<mask id="{mid}" maskUnits="userSpaceOnUse" x="{cx-2*R:.0f}" y="{cy-2*R:.0f}" width="{4*R:.0f}" height="{4*R:.0f}"><rect x="{cx-2*R:.0f}" y="{cy-2*R:.0f}" width="{4*R:.0f}" height="{4*R:.0f}" fill="#fff"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{R*.84:.1f}" fill="#000"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{R*.7:.1f}" fill="#fff"/>{sw}</mask><g mask="url(#{mid})">{h}<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{R:.1f}"/></g>'
S=190;cap=JO['OS/2'].sCapHeight/1000*S;f_,wf=text(JO,'F',0,150,S);R=cap*.56;cx=wf+4+R;cy=150-cap/2;g_,wg=text(JO,'G',cx+R+16,150,S);W2=cx+R+16+wg-6
c_,_=text(JO,'CITY ROASTERS',13,210,43,0,width=W2-20)
L[2]=(f'0 {150-cap-14:.0f} {W2:.0f} {cap+84:.0f}',P(f_)+cup(cx,cy,R,'m2')+P(g_)+P(c_),None)
I2=('0 0 100 100',cup(46,54,33,'k2'))
# 3 the bridge: two towers and a cable rise from the cup like steam
def bridge(pre=''):
    cab='M22 96C40 92 58 66 66 34C78 84 122 84 134 34C142 66 160 92 178 96'
    sus=''.join(f'<path d="M{x} {y}V104"/>' for x,y in[(82,63),(94,71),(106,71),(118,63),(50,78),(150,78)])
    return f'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="{cab}" stroke-width="5"/><g stroke-width="2.6">{sus}</g><path d="M66 26V106M134 26V106" stroke-width="9"/></g><path d="M22 112H178C178 152 150 184 118 184H82C50 184 22 152 22 112Z"/>'+P(wave(20,176,146,5,104,.6,8,8),'fill="var(--k,#000)"')+'<path d="M177 121C205 116 206 158 160 161" fill="none" stroke="currentColor" stroke-width="9"/>'
t3,w3=text(FR,'Fog City',214,124,104,-1.5);r3,_=text(FR,'Roasters',384,176,40,3)
L[3]=(f'14 14 {200+w3+4:.0f} 176',bridge()+P(t3)+P(r3),None)
I3=('6 6 200 200',f'<g transform="translate(2 2)">{bridge()}</g>')
# 4 the F: its arms are two drifts of fog
def ef(o=''):
    def drift(x0,x1,y,a,h0,ph,Lw):
        n=70;u=[];d=[]
        for i in range(n+1):
            t=i/n;x=x0+(x1-x0)*t;c=y+a*math.sin(2*math.pi*(x-x0)/Lw+ph)*min(1,t*2.2);h=h0/2*(1-t**2.6*.93);u.append((x,c-h));d.append((x,c+h))
        return 'M'+'L'.join(f'{p:.1f} {q:.1f}' for p,q in u+d[::-1])+'Z'
    return '<rect x="22" y="14" width="25" height="122" rx="12.5"/>'+P(drift(34,140,27,7.5,25,0,88))+P(drift(34,112,72,6.5,23,0,74))
t4,w4=text(SO,'Fog City',160,80,74,-2);r4,_=text(SO,'ROASTERS',163,122,27,0,width=w4-8)
L[4]=(f'14 6 {150+w4:.0f} 136',ef()+P(t4)+P(r4),None)
I4=('0 0 160 150',f'<g transform="translate(2 0)">{ef()}</g>')
I={1:I1,2:I2,3:I3,4:I4}
import json;out={}
for n in L:
    svg=lambda v,b:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{v}" fill="currentColor">{b}</svg>'
    out[n]={'full':svg(L[n][0],L[n][1]),'icon':svg(*I[n])};open(f'l/{n}-full.svg','w').write(out[n]['full']);open(f'l/{n}-icon.svg','w').write(out[n]['icon'])
json.dump(out,open('l/logos.json','w'))
cells=''.join(f'<div>{out[n]["full"]}</div><div class=i>{out[n]["icon"]}</div><div class="i s">{out[n]["icon"]}</div>' for n in out)
open('t.html','w').write(f'<style>body{{margin:0;background:#000;color:#efe6d8;display:grid;grid-template-columns:1fr 260px 90px;gap:30px 40px;padding:30px;align-items:center;width:1240px}}div svg{{width:100%;max-height:300px;display:block}}.i{{background:#efe6d8;color:#0b0a09;--k:#efe6d8;border-radius:50%;padding:36px}}.s{{width:22px;height:22px;padding:7px}}</style>'+cells)
