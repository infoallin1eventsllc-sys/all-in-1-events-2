exec(open('cut.py').read().split('# shirt and hoodie')[0])
import sys
def blank(nm,rgb,a,rest,box,out):
    """tintable part (grey shade + edge) and the part that keeps its own colour (steel, can, shadow), cut to the same frame"""
    x0,y0,x1,y1=box;k=out/max(x1-x0,y1-y0)
    def fit(p):
        p=p.astype(np.float32)[y0:y1,x0:x1];al=p[...,3:]/255;p=np.dstack([p[...,:3]*al,p[...,3]]);p=cv2.resize(p,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);al=p[...,3:]/255;p[...,:3]=np.where(al>0,p[...,:3]/np.maximum(al,1e-3),0);return np.clip(p,0,255).astype(np.uint8)
    g=np.clip(rgb,0,255);cv2.imwrite(f'b/{nm}-s.png',fit(np.dstack([g,g,g,a*255])));cv2.imwrite(f'b/{nm}-r.png',fit(rest));print(nm,round((x1-x0)*k),round((y1-y0)*k),round(k,4))
def ground(h,w,cx,cy,rx,ry,op,b):
    s=np.zeros((h//4,w//4),np.float32);cv2.ellipse(s,(int(cx/4),int(cy/4)),(int(rx/4),int(ry/4)),0,0,360,1,-1);s=cv2.GaussianBlur(s,(0,0),b/4);return cv2.resize(s,(w,h))*op
def over(bottom,c,a):  # c over bottom (rgba 0..255 / a 0..1)
    ba=bottom[...,3:]/255;a=a[...,None];oa=a+ba*(1-a);rgb=(c*a+bottom[...,:3]*ba*(1-a))/np.maximum(oa,1e-4);return np.dstack([rgb,oa*255])
def drop(a,dx,dy,b,op):
    s=cv2.warpAffine(a.astype(np.float32),np.float32([[1,0,dx],[0,1,dy]]),a.shape[::-1]);sm=cv2.resize(s,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);return cv2.resize(cv2.GaussianBlur(sm,(0,0),b/4),a.shape[::-1])*op
def shadow(m):return np.dstack([np.full(m.shape,24,np.float32),np.full(m.shape,16,np.float32),np.full(m.shape,10,np.float32),m*255])
def pad(im,p,v):return cv2.copyMakeBorder(im,p,p,p,p,cv2.BORDER_CONSTANT,value=v)
def cloth(nm,im,m,er,ref_p,gam=1.0,out=1100,dy=50,b=60,op=.42):
    p=160;im=pad(im,p,(255,)*3);m=np.pad(m,p);a=soft(m,er,1.5);g=cv2.cvtColor(im,6).astype(np.float32);ref=np.percentile(g[a>.9],ref_p);sh=np.clip(g/ref,0,1)**gam*255
    ys,xs=np.where(a>.02);q=int(.075*max(np.ptp(ys),np.ptp(xs)));box=(max(0,xs.min()-q),max(0,ys.min()-q//3),min(im.shape[1],xs.max()+q),min(im.shape[0],ys.max()+int(q*1.5)));print('ref',ref);blank(nm,sh,a,shadow(drop(a,0,dy,b,op)),box,out)
W=sys.argv[1:] or ['tee','hoodie','hat','mug','cup','can']
if 'tee' in W or 'hoodie' in W:
  for nm,k,x in(('tee',314893737,.521),('hoodie',1840894277,.49)):
    if nm not in W:continue
    im=rd(k);im=im[:,:int(im.shape[1]*x)];g=im.min(2);m=big(~outside(cv2.GaussianBlur(g,(3,3),0),253));m=big(nd.binary_opening(m,np.ones((5,5)),iterations=2));cloth(nm,im,m,1.5,97,1.7 if nm=='tee' else 2.3)
if 'hat' in W:
    im=rd(236439088);im=im[:im.shape[0]//2,int(im.shape[1]*.58):];sat=im.max(2).astype(int)-im.min(2);m=big((sat>70)|(im.max(2)<120));m=big(nd.binary_opening(m,np.ones((7,7))));m=big(cv2.GaussianBlur(m.astype(np.float32),(0,0),9)>.5);bl=im[...,0].astype(np.float32);cloth('hat',np.dstack([bl]*3).clip(0,255).astype(np.uint8),m,1.5,99,.9,b=70)
if 'mug' in W:
    im=rd(285695059);h,w=im.shape[:2];z=1/.3;X=np.arange(w)/z;yb=737+22*np.sqrt(np.clip(1-((X-564.5)/213)**2,0,1));Y=np.arange(h)[:,None]/z
    s=.3;d=np.maximum.reduce([354-X[None,:].repeat(h,0),X[None,:].repeat(h,0)-775.2,240.5-Y.repeat(w,1),Y-yb[None]]);r=6;cx=np.clip(np.abs(X-564.5)-(210.5-r),0,None)[None];cy=np.clip(240.5+r-Y,0,None);d=np.where((cx>0)&(cy>0),np.hypot(cx,cy)-r,d);a=np.clip(.5-d*z/2,0,1)
    g=im.min(2);hd=(cv2.GaussianBlur(g,(3,3),0)<252)&(X[None]>770)&(Y<690);hd=big(hd) if 0 else nd.binary_opening(hd,np.ones((3,3)));l,n=nd.label(hd);sz=np.bincount(l.ravel());sz[0]=0;hd=l==sz.argmax();a=np.maximum(a,soft(hd,1.2,1.5)).astype(np.float32)
    L=cv2.cvtColor(im,6).astype(np.float32);L=cv2.bilateralFilter(L,7,6,4);sh=np.clip((L-95)/(240-95),.0,1)*255
    u=(X-564.5)/211;cyl=.93+.07*np.sqrt(np.clip(1-u*u,0,1));inb=(X>353)&(X<776);sh=sh*np.where(inb,cyl,1)[None]
    rest=shadow(np.clip(ground(h,w,565*z,752*z,215*z,15*z,.62,26)+ground(h,w,620*z,758*z,330*z,26*z,.3,90),0,.8));blank('mug',sh,a,rest,(int(225*z),int(205*z),int(1055*z),int(850*z)),1100)
if 'cup' in W:
    im=rd(1471341962);z=1/.3;h,w=im.shape[:2];g=cv2.GaussianBlur(im,(0,0),1.5).min(2).astype(np.float32);ys=np.arange(h)/z
    K=[185,240,350,480,610,706,760];Lx=np.interp(ys,K,[543.5,544,549,556,565,574,578]);Rx=np.interp(ys,K,[835.5,835,831,824,816,808,803]);G=np.abs(cv2.Sobel(g,cv2.CV_32F,1,0,ksize=5));E=[]
    for base in(Lx,Rx):
        pts=[]
        for y in range(int(242*z),int(700*z),8):
            c=int(base[y]*z);s0=G[y-2:y+3,c-22:c+23].mean(0);s0=s0*(1-np.abs(np.arange(-22,23))/40);pts.append((y,c-22+s0.argmax()))
        pts=np.array(pts,float);f=np.polyfit(pts[:,0],pts[:,1],4)
        for _ in range(3):r=pts[:,1]-np.polyval(f,pts[:,0]);f=np.polyfit(pts[abs(r)<4][:,0],pts[abs(r)<4][:,1],4)
        print('edge err',np.abs(r[abs(r)<4]).mean(),(abs(r)<4).mean());E.append(np.polyval(f,np.arange(h)))
    Y,X=np.mgrid[0:h,0:w].astype(np.float32);top=int(160*z);e0,e1=E[0].copy(),E[1].copy();t0=int(238*z);e0[:t0]=543.2*z;e1[:t0]=835.8*z
    side=np.minimum(X-e0[:,None],e1[:,None]-X);cx=(e0+e1)/2;hw=(e1-e0)/2;u=np.clip((X-cx[:,None])/hw[:,None],-1,1);arc=np.sqrt(1-u*u)
    lid=Y-(178-18*arc)*z;bot=(759+15*arc)*z-Y;al=np.clip(np.minimum.reduce([side,lid,bot])-.5,0,1)
    up=Y-(241-10.5*arc)*z;dn=(706+10*arc)*z-Y;body=np.clip(np.minimum.reduce([side-.5,up+.5,dn+.5]),0,1)
    lum=cv2.cvtColor(im,6).astype(np.float32);sh=np.clip((lum-95)/(226-95),.12,1)*255
    rest=shadow(np.clip(ground(h,w,689*z,768*z,112*z,11*z,.7,22)+ground(h,w,700*z,772*z,175*z,20*z,.32,80),0,.85));rest=over(rest,np.clip(im.astype(np.float32)*.96,0,255),al);blank('cup',sh,body,rest,(int(440*z),int(140*z),int(938*z),int(820*z)),1100)
if 'can' in W:
    im=pad(rd(182428715),200,(255,)*3);z=1/.3;h,w=im.shape[:2];o=200/z;Y,X=np.mgrid[0:h,0:w].astype(np.float32);Y=Y/z-o;X=X/z-o
    g=cv2.GaussianBlur(im.min(2),(3,3),0);m=big(~outside(g,246));m&=(Y<400);m=big(m);ca=soft(m,1.2,1.5)
    ca=np.maximum(ca,np.clip((1-np.hypot((X-417.5)/214,(Y-146.5)/25.5))*25*z/1.5+.5,0,1))
    cx,top,bt=416.5,352,1046;R=281-4*(Y-top)/(bt-top);u=np.clip((X-cx)/R,-1,1);arc=np.sqrt(1-u*u);px=lambda d:np.clip(d*z/1.5+.5,0,1)
    f0=Y-(top+33*arc);f1=(bt+46*arc)-Y;sd=(R-np.abs(X-cx));rd_=9;bod=px(np.minimum.reduce([f0,f1,sd]))
    back=px(np.minimum(1-np.hypot((X-cx)/281,(Y-top)/33),1)*33);lip=px(np.minimum((top+33*arc+5.5)-Y,f0))  # opening, and the cut edge of the foam
    th=np.arcsin(u);key=np.exp(-((th+.62)/.5)**2)*.24+np.exp(-((th-1.05)/.28)**2)*.07;s=.70+key+.08*np.cos(th);s*=np.clip(.72+.28*np.clip(sd/22,0,1)**.6,0,1);s*=np.clip(.78+.22*np.clip(f1/40,0,1)**.7,0,1);s*=np.clip(.9+.1*np.clip((f0-5)/10,0,1),0,1)
    rng=np.random.default_rng(3);n=rng.normal(size=(h//3+1,w//3+1)).astype(np.float32);n=cv2.GaussianBlur(n,(0,0),.9);n=cv2.resize(n,(w,h),interpolation=3);n/=n.std();s=s*(1+.022*n)
    for dy in(26,31):s*=1-.10*np.exp(-((f0-dy)/1.1)**2)*(1 if dy==26 else -.5)   # stitch line near the top and the bottom
    s*=1-.10*np.exp(-((f1-24)/1.1)**2);s=s*(1-lip)+np.clip(s*1.0+.16,0,1.12)*lip;s=np.maximum(s,0)
    rest=shadow(np.clip(ground(h,w,(cx+o)*z,(bt+40+o)*z,262*z,30*z,.66,40)+ground(h,w,(cx+o)*z,(bt+44+o)*z,330*z,44*z,.3,120),0,.85))
    foam=np.dstack([np.full(Y.shape,v,np.float32) for v in(44,38,34)]);rest=over(rest,foam,back)
    c=im.astype(np.float32);near=np.clip((top+33*arc-Y)/46,0,1);c=c*(.45+.55*near)[...,None];rest=over(rest,c,ca)
    a=bod;blank('can',np.clip(s/1.06,0,1)*255,a,rest,(int((40+o)*z),int((95+o)*z),int((793+o)*z),int((1190+o)*z)),1100)
