import cv2,numpy as np,io,json,os
from PIL import Image
from concurrent.futures import ProcessPoolExecutor as P
from film import ss,N,ST
def enc(a):
    d,i,q=a;b=io.BytesIO();Image.open(f'{d}/{i:03d}.png').convert('RGB').save(b,'webp',quality=q,method=5);return b.getvalue()
def matte(a):
    d,i=a;im=cv2.imread(f'{d}/{i:03d}.png');H,W=im.shape[:2];f=im.astype(np.float32);B,G,R=f[...,0],f[...,1],f[...,2]
    m=ss(26,62,R-(G+B)/2);hard=(m>.5);T=H>W;half=int(W*(.14 if T else .05))
    cols=hard[:int(H*.45)].sum(0);c=int(round((cols*np.arange(W)*(np.abs(np.arange(W)-W/2)<W*.2)).sum()/max(1,(cols*(np.abs(np.arange(W)-W/2)<W*.2)).sum())))
    for y in range(int(H*.44),H):
        r=np.where(hard[y,c-half:c+half])[0]
        if len(r)>3:m[y,c-half+r[0]:c-half+r[-1]+1]=np.maximum(m[y,c-half+r[0]:c-half+r[-1]+1],ss(.44,.5,y/H))
    # left of the tower keep only true bridge orange (no hillside scraps)
    rows=m[int(H*.22):int(H*.42),max(0,c-half):c+1]>.5;L=c-half+int(np.median([np.where(r)[0][0] if r.any() else half for r in rows]))
    xx=np.arange(W)[None];st=ss(66,92,R-(G+B)/2);lim=np.clip((L-3-xx)/3,0,1)*(np.arange(H)[:,None]>H*.3);m=m*(1-lim)+np.minimum(m,st)*lim
    # the scaffold on its left side: gone above the road, so the letter behind has a clean edge
    u=ss(70,100,R-(G+B)/2);body=(u>.5);E=int(np.median([(lambda r:r[0] if len(r) else half)(np.where(np.convolve(body[y,max(0,c-half):c+1],np.ones(max(3,int(W*.008))),'valid')>=max(3,int(W*.008))-.5)[0]) for y in range(int(H*.30),int(H*.60))]))+c-half
    g=W/1920*(2.2 if T else 1);yy=np.arange(H)[:,None]/H;cutL=np.clip((E-1.5*g-xx)/(1.5*g),0,1)*ss(.40,.42,yy)*(1-ss(.655,.67,yy));m=m*(1-cutL)
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),.6);m[int(H*.8):]*=np.linspace(1,0,H-int(H*.8))[:,None]**.5
    # despill the soft edge: take colour from the solid part
    k=cv2.erode((m>.85).astype(np.uint8),np.ones((2,2)));w=cv2.GaussianBlur(k.astype(np.float32),(0,0),3)+1e-4;col=cv2.GaussianBlur(f*k[...,None],(0,0),3)/w[...,None];e=(1-np.clip(m,0,1))[...,None];rgb=f*(1-e)+col*e*(w[...,None]>.02)+f*e*(w[...,None]<=.02)
    b=io.BytesIO();Image.fromarray(np.dstack([rgb[...,::-1],m*255]).clip(0,255).astype(np.uint8)).save(b,'webp',quality=70,method=5);return b.getvalue(),c/W
if __name__=='__main__':
    order=[];seen=set()
    def add(i):
        if 0<=i<N and i not in seen:seen.add(i);order.append(i)
    for i in[0,1,2,3,48,74,102,133,157,171]:add(i)
    for s in(12,6,3,1):
        for i in range(0,N,s):add(i)
    os.makedirs('site/f',exist_ok=True);meta={}
    with P(4) as p:
        for d,q in(('w',58),('t',60)):
            z=list(p.map(enc,[(d,i,q) for i in order],chunksize=8));n=29
            for k in range(0,N,n):open(f'site/f/{d}{k//n}.webp','wb').write(b''.join(z[k:k+n]))
            m=list(p.map(matte,[(d,i) for i in range(11)]));open(f'site/f/{d}m.webp','wb').write(b''.join(x[0] for x in m))
            meta[d]={'s':[len(x) for x in z],'m':[len(x[0]) for x in m],'c':[round(x[1],4) for x in m]};print(d,sum(map(len,z))/1e6,meta[d]['m'],meta[d]['c'])
            a=Image.open(io.BytesIO(m[3][0]));bg=Image.new('RGBA',a.size,(255,255,255,255));bg.paste(a,(0,0),a);bg.convert('RGB').save(f'v/m{d}.jpg')
    meta['o']=order;json.dump(meta,open('meta.json','w'),separators=(',',':'))
    for c in'abc':
        im=Image.open(f'art/bag-{c}.png');im.save(f'site/i/bag-{c}.webp',quality=86,method=6);print(im.size)
    s=Image.open('art/set.png');s.resize((2000,int(2000*s.height/s.width)),3).save('site/i/set.webp',quality=80,method=6)
    f=Image.fromarray(cv2.imread('g/6/020.jpg')[...,::-1]);f.resize((1600,900),3).save('site/i/bridge.webp',quality=78,method=6);f.crop((900,470,1900,1080)).resize((1000,610)).save('site/i/fog.webp',quality=70)
    Image.open('w/000.png').save('site/i/first.webp',quality=60)
