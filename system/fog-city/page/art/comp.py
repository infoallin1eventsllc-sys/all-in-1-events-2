import cv2,numpy as np
im=cv2.imread('../src/555089090.jpg');S=im.shape[1]/1000;W,H=1100,2062;PAD=40
q=np.float32([[646.9,63.8],[855.1,121.9],[755.6,518],[536,452.8]])*S
d=np.float32([[0,0],[W,0],[W,H],[0,H]])+PAD
# matte
g=cv2.cvtColor(im,6);m=(g<112).astype(np.uint8)*255;m[:,:int(500*S)]=0;m=cv2.morphologyEx(m,2,np.ones((5,5)));n,l,st,_=cv2.connectedComponentsWithStats(m);k=1+st[1:,4].argmax();m=((l==k)*255).astype(np.uint8);m=cv2.morphologyEx(m,3,np.ones((25,25)));m=cv2.erode(m,np.ones((5,5)));m=cv2.GaussianBlur(m,(0,0),1.6)
M=cv2.getPerspectiveTransform(q,d);sz=(W+2*PAD,H+2*PAD)
b=cv2.warpPerspective(im,M,sz,flags=cv2.INTER_AREA);a=cv2.warpPerspective(m,M,sz).astype(np.float32)/255
L=cv2.cvtColor(b,6).astype(np.float32);L=cv2.bilateralFilter(L,9,8,5);print(np.percentile(L[a>.9],[1,10,50,90,99]))
a=np.clip((a-.45)/.4,0,1);body=np.zeros(L.shape,np.float32);yy,xx=np.mgrid[0:sz[1],0:sz[0]].astype(np.float32)
sh=np.clip(.80+(L-22)/52*.27,.6,1.12)
edge=np.minimum(xx-PAD,W+PAD-xx)/W;sh*=.84+.16*np.clip(edge/.06,0,1)     # the sides turn away
for c,base in zip('abc',([0xd8,0xd3,0xc4],[0x2a,0x53,0xe4],[0x2d,0x21,0x15])):
    lab=cv2.imread(f'l{c}.png');t=np.zeros((*L.shape,3),np.float32);t[:]=base;t[PAD+H-1700:PAD+H,PAD:PAD+W]=lab
    t[PAD+H:]=t[PAD+H-1];t[:,:PAD]=t[:,PAD:PAD+1];t[:,PAD+W:]=t[:,PAD+W-1:PAD+W]
    k={'a':1.0,'b':1.04,'c':1.12}[c];s=sh if c!='c' else .55+sh*.62
    o=t*(s*k)[...,None];hi=np.clip((L-58)/60,0,.35)*(.5 if c=='c' else .25);o=o+(255-o)*hi[...,None]
    o=np.clip(o,0,255).astype(np.uint8);r=np.dstack([o,(a*255).astype(np.uint8)])
    r=cv2.resize(r,None,fx=.72,fy=.72,interpolation=cv2.INTER_AREA);cv2.imwrite(f'bag-{c}.png',r)
# the mug photo
p=cv2.imread('../src/386563446.jpg').astype(np.float32);s=p.shape[1]/1000;h,w=p.shape[:2];lum=cv2.GaussianBlur(cv2.cvtColor(p.astype(np.uint8),6),(0,0),3).astype(np.float32)
def put(mask,col,shade):
    global p;mask=mask[...,None];p=p*(1-mask)+np.float32(col)*shade[...,None]*mask
bd=cv2.imread('badge.png',-1).astype(np.float32);fl=cv2.imread('full.png',-1).astype(np.float32)
Y,X=np.mgrid[0:h,0:w].astype(np.float32);X/=s;Y/=s
# on the mug: wrapped round it
cx,R=648,131;th=np.arcsin(np.clip((X-cx)/R,-.999,.999));th0=-.12;u=(th-th0)*R/100+.5;v=(Y-(530-20*(1-np.cos(th))))/100+.5
r=bd.shape[0]/bd.shape[1];bw=bd.shape[1]
small=cv2.GaussianBlur(bd,(0,0),bw/(108*s)/2.2);im_=cv2.remap(small,(((th-th0)*R/108+.5)*bw).astype(np.float32),(((Y-(534-20*(1-np.cos(th))))/108+r/2)*bw).astype(np.float32),cv2.INTER_LINEAR,borderValue=0);im_[np.abs(X-cx)>R-2]=0
def stick(img,lo,gain):
    global p;a=img[...,3:]/255;p=p*(1-a)+img[...,:3]*np.clip(lo+cv2.GaussianBlur(lum,(0,0),4)/gain,lo,1.06)[...,None]*a
stick(im_,.52,118)
# printed on the tall pouch behind
def quad(src,pts,blur=1.2):
    hh,ww=src.shape[:2];M=cv2.getPerspectiveTransform(np.float32([[0,0],[ww,0],[ww,hh],[0,hh]]),np.float32(pts)*s);sm=cv2.GaussianBlur(src,(0,0),max(.1,ww/((pts[1][0]-pts[0][0])*s)/2.2));return cv2.warpPerspective(sm,M,(w,h),flags=cv2.INTER_LINEAR)
def quad4(src,pts):
    a=quad(src[...,3],pts);return np.dstack([quad(src[...,k],pts) for k in range(3)]+[a])
stick(quad4(fl,[[551,196],[692,203],[686,356],[549,349]]),.34,150)
# paper label on the front bag, and its round seal
lb=cv2.imread('wrap.png').astype(np.float32);pts=[[386,226],[510,231],[509,392],[387,379]];tex=quad(lb,pts);mk=quad(np.ones(lb.shape[:2],np.float32),pts);sh=np.clip(.36+cv2.GaussianBlur(lum,(0,0),4)/150,.3,1.06)
p=p*(1-mk[...,None])+tex*sh[...,None]*1.0
e=np.hypot((X-445)/20.6,(Y-173.2)/28.2);mk=np.clip((1-e)*19*s/2,0,1);put(mk,[0x2a,0x53,0xe4],np.clip(.45+lum/170,.3,1.05))
p=np.clip(p,0,255).astype(np.uint8);cv2.imwrite('set.png',p);cv2.imwrite('set-v.jpg',cv2.resize(p,(1400,int(1400*h/w)),interpolation=3))
