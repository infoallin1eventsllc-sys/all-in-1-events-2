import cv2,numpy as np,os,sys
from concurrent.futures import ProcessPoolExecutor as P
HND=6
# id, seconds from, to, pictures
C=[('669786781',0,11.5,36),('277789323',1.2,11,26),('1444090134',.3,11.5,24),('120568037',.8,24,32),('553859477',.2,11.6,28),('507291540',.2,10.6,26)]
ST=np.cumsum([0]+[c[3] for c in C]);N=int(ST[-1])
def grab(k):
    i,a,b,n=C[k] if k<6 else ('399138728',0,9.5,40)
    v=cv2.VideoCapture(f'src/{i}.mov');fps=v.get(5);tot=int(v.get(7));h=HND if k<6 else 0
    want={}
    for j in range(-h,n+h):
        want.setdefault(int(np.clip(round((a+(b-a)*j/(n-1))*fps),0,tot-2)),[]).append(j)
    f=0;last=max(want);os.makedirs(f'g/{k}',exist_ok=True)
    while f<=last:
        ok,im=v.read()
        if not ok:break
        for j in want.get(f,[]):cv2.imwrite(f'g/{k}/{j+h:03d}.jpg',im,[1,97])
        f+=1
    return k,len(os.listdir(f'g/{k}')),fps,tot
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def crop(im,W,H,fx=.5,fy=.5,z=1):
    h,w=im.shape[:2];s=max(W/w,H/h)*z;cw,ch=W/s,H/s
    x=np.clip(fx*w-cw/2,0,w-cw);y=np.clip(fy*h-ch/2,0,h-ch)
    M=np.float32([[s,0,-x*s],[0,s,-y*s]]);return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def grade(x,con=1.,sat=1.,gain=(1,1,1),lift=0):
    x=x.astype(np.float32)/255;x=x*np.float32(gain);l=x.mean(2,keepdims=True);x=l+(x-l)*sat;x=(x-.5)*con+.5+lift;return np.clip(x,0,1)
CUPX=np.interp(np.arange(-HND,28+HND),[-6,0,4,8,12,16,20,23,27,34],[.47,.47,.45,.47,.48,.52,.54,.58,.72,.76])
def shot(k,j,W,H):
    n=C[k][3];im=cv2.imread(f'g/{k}/{j+HND:03d}.jpg');u=np.clip(j/(n-1),0,1.2);T=H>W
    if k==0 and T:
        y0=int(H*.16);p=crop(im,W,H-y0,np.interp(u,[0,1],[.5,.44]),.5-.06*ss(.6,1,u),1.0+.02*u+.35*ss(.62,1.15,u));o=np.zeros((H,W,3),np.uint8);o[y0:]=p
        o[:y0]=cv2.GaussianBlur(np.repeat(p[1:7].mean(0,keepdims=True).astype(np.uint8),y0,0),(0,0),18)
        a=np.zeros((H,1,1),np.float32);a[:,0,0]=1-ss(y0-4,y0+46,np.arange(H));b=cv2.GaussianBlur(np.vstack([np.repeat(o[y0+2:y0+3],60,0),o[y0:y0+120]]),(0,0),14);x=o.astype(np.float32);x[y0-60:y0+120]=x[y0-60:y0+120]*(1-a[y0-60:y0+120])+b*a[y0-60:y0+120]
        return grade(np.clip(x,0,255).astype(np.uint8),1.06,1.1,(.99,1,1.02))
    if k==0:return grade(crop(im,W,H,np.interp(u,[0,1],[.5,.44]),.5-.06*ss(.6,1,u),1.0+.02*u+.35*ss(.62,1.15,u)),1.06,1.1,(.99,1,1.02))
    if k==1:return grade(crop(im,W,H,.5,.5,1.06+.1*u),1.1,1.15,(.9,.98,1.09))
    if k==2:return grade(crop(im,W,H,.5,.5 if T else .495,1.0+.12*u if T else 1.02+.06*u),1.08,1.08,(.98,1,1.03))
    if k==3:
        if T:
            h=int(H*.84);y0=0;o=np.zeros((H,W,3),np.uint8);p=crop(im,W,h,.5,.5,1.0);o[:h]=p
            r=H-y0-h;ref=cv2.GaussianBlur(p[-r:][::-1],(0,0),14);o[y0+h:]=ref
            a=np.zeros((H,1,1),np.float32);a[:,0,0]=ss(y0+h-90,y0+h+r*.9,np.arange(H));x=o.astype(np.float32);b=cv2.GaussianBlur(o,(0,0),9).astype(np.float32);m=np.zeros((H,1,1),np.float32);m[:,0,0]=ss(y0+h-60,y0+h,np.arange(H));x=x*(1-m)+b*m;x*=1-.75*a;im2=np.clip(x,0,255).astype(np.uint8)
            return grade(im2,1.14,1.16,(.9,.98,1.08),.0)
        return grade(crop(im,W,H,.5,.5,1.0+.07*u),1.14,1.16,(.9,.98,1.08))
    if k==4:return grade(crop(im,W,H,CUPX[j+HND],.52,1.02+(.25 if T else .18)*ss(.3,1.1,u)),1.05,1.08,(.97,1,1.03))
    return grade(crop(im,W,H,.5,.5,1.0+.35*(1-ss(0,.8,u))),1.0,1.0,(.97,.99,1.0))
def noise(W,H,seed,ox,oy):
    r=np.random.RandomState(seed);o=np.zeros((H,W),np.float32);a=1;t=0;S=max(W,H)
    for g in(3,6,12,24):
        t_=r.rand(g*3+4,g*3+4).astype(np.float32);M=np.float32([[S/g,0,-ox*S/3],[0,S/g,-oy*S/3]]);o+=a*cv2.warpAffine(t_,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP);t+=a;a*=.55
    return o/t
FOAM=np.float32([0xd6,0xe6,0xf1])/255   # BGR, same as --foam in the page
def frame(a):
    i,W,H,out=a;k=int(np.searchsorted(ST,i,'right')-1);j=i-int(ST[k]);n=C[k][3]
    x=None
    # fog from scene to scene: it climbs, hides the cut, then lifts
    for c,w in((1,6),(2,5),(3,5),(4,5)):
        d=i+.5-ST[c]
        if abs(d)<w:
            s=d/w;A=shot(c-1,i-int(ST[c-1]),W,H) if s<0 else shot(c,i-int(ST[c]),W,H)
            nz=noise(W,H,c*7,.25*s,.5+.35*s);yy=np.linspace(0,1,H,dtype=np.float32)[:,None];e=1-abs(s)
            cov=ss(.0,.55,2.3*e-(1-yy if s<0 else yy)*.75-.75*(nz-.2)) ;cov=np.maximum(cov,ss(.72,.95,e))
            f=cv2.imread(f'g/6/{(c*9+int(d)+8)%40:03d}.jpg')[470:1080,900:1900];f=crop(f,W,H,.5,.5,1.1+.15*s);f=cv2.GaussianBlur(f,(0,0),3).astype(np.float32)/255
            f=np.clip((f-.5)*1.15+.52,0,1)*np.float32([1.0,.985,.965]);cov=cov[...,None]
            x=A*(1-cov)+f*cov;break
    if x is None and abs(i+.5-ST[5])<6:   # into the cup: the swirl opens where the heart was
        s=(i+.5-ST[5]+6)/12;A=shot(4,i-int(ST[4]),W,H);B=shot(5,i-int(ST[5]),W,H);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
        r=np.hypot(xx-W*.5,yy-H*.5)/np.hypot(W,H)*2;nz=noise(W,H,91,.2*s,.1)
        m=1-ss(0,.16,r+.25*(nz-.5)-(1.35*s**1.5-.16));x=A*(1-m[...,None])+B*m[...,None]
    if x is None:x=shot(k,j,W,H)
    if k==5:
        m=ss(16,25,j);x=x*(1-m)+FOAM*m
    x=(np.clip(x,0,1)*255+.5).astype(np.uint8);cv2.imwrite(f'{out}/{i:03d}.png',x,[16,1]);return i
if __name__=='__main__':
    W,H,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];os.makedirs(out,exist_ok=True)
    with P(4) as p:
        if not os.path.exists('g/6'):print(*p.map(grab,range(7)),sep='\n')
        L=range(N) if len(sys.argv)<5 else map(int,sys.argv[4].split(','))
        r=list(p.map(frame,[(i,W,H,out) for i in L],chunksize=4));print(N,len(r),ST)
