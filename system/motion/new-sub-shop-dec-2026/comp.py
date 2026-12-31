import cv2,numpy as np,json,subprocess
V='/home/user/meridian-interface-website/public/video/'
F={i:cv2.imread(f'ph/{i:03d}.png') for i in range(1,102)}
def white(f):
    h=cv2.cvtColor(f,cv2.COLOR_BGR2HSV);return (h[...,2]>150)&(h[...,1]<45)
# exact screen box in the anchor frame, sub-pixel, from the half-way brightness between white and bezel
A=F[52].astype(np.float32).max(2)
def edge(p,up):   # where the profile crosses 130
    s=np.where((p[:-1]<130)&(p[1:]>=130))[0] if up else np.where((p[:-1]>=130)&(p[1:]<130))[0]
    i=s[0] if up else s[-1];return i+(130-p[i])/(p[i+1]-p[i])
L=1130+edge(A[880:890,1130:1290].mean(0),True);R=1300+edge(A[880:890,1300:1450].mean(0),False)
Tp=390+edge(A[390:450,1200:1215].mean(1),True);Bt=900+edge(A[900:1070,1300:1330].mean(1),False)
print('screen box',L,R,Tp,Bt,(Bt-Tp)/(R-L))
W0,H0=R-L,Bt-Tp
T=json.load(open('track.json'));pos={}
for i in range(1,102):
    n,M=T[str(i)]
    if M and n>=25 and 16<=i<=75 or i==75:
        M=np.array(M);s=np.hypot(M[0,0],M[1,0]);u=M@np.array([L,Tp,1.]);pos[i]=(u[0],u[1],s)
GA={k:cv2.GaussianBlur(cv2.cvtColor(F[k],cv2.COLOR_BGR2GRAY),(0,0),2.2).astype(np.float32) for k in range(8,90)}
def find(i,side,frac,guess,scales):
    """where the phone's own top corner (island, header, dark bar) sits in frame i"""
    best=(-1,)
    for s in scales:
        x0=L-8 if side<0 else L+.45*W0;x1=L+.55*W0 if side<0 else R+8;y0=Tp-8;y1=Tp+frac*H0
        t=GA[52][int(y0):int(y1),int(x0):int(x1)];t=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        gx,gy=guess;ox,oy=gx+(x0-L)*s,gy+(y0-Tp)*s;a,b=int(max(ox-70,0)),int(max(oy-60,0));reg=GA[i][b:min(int(oy)+t.shape[0]+70,1080),a:min(int(ox)+t.shape[1]+70,1920)]
        if reg.shape[0]<=t.shape[0] or reg.shape[1]<=t.shape[1]:continue
        r=cv2.matchTemplate(reg,t,cv2.TM_CCOEFF_NORMED);_,v,_,l=cv2.minMaxLoc(r)
        def sub(q):return 0 if q[0]+q[2]-2*q[1]==0 else .5*(q[0]-q[2])/(q[0]+q[2]-2*q[1])
        dx=sub(r[l[1],l[0]-1:l[0]+2]) if 0<l[0]<r.shape[1]-1 else 0;dy=sub(r[l[1]-1:l[1]+2,l[0]]) if 0<l[1]<r.shape[0]-1 else 0
        if v>best[0]:best=(v,a+l[0]+dx-(int(x0)-L)*s,b+l[1]+dy-(int(y0)-Tp)*s,s)
    return best
pos.pop(75,None);log={}
RT=[(542,708),(481,747),(426,780),(380,809),(288,862),(258,885),(230,907),(204,927),(160,963),(141,978),(124,992),(105,1005)]    # measured right edge and top, frames 77 to 88
g=(pos[73][0],pos[73][1]);v=(-46,34)
for i in range(74,89):
    sc=float(np.interp(i,[73,75,80,83,88],[pos[73][2],.914,.865,.83,.80]))
    if i>=77:q=RT[i-77];g=(q[0]-4-W0*sc,q[1]-6)
    b=find(i,1,.35 if i<79 else .26 if i<82 else .14 if i<85 else .06,g,[sc*k for k in(.97,.985,1,1.015,1.03)] if i<82 else [sc]);log[i]=round(b[0],2)
    if b[0]>.6:pos[i]=(b[1],b[2],b[3])
    else:pos[i]=(g[0],g[1],sc)
    p=pos.get(i-1);v=(pos[i][0]-p[0],pos[i][1]-p[1]);g=(pos[i][0]+v[0]*.9,pos[i][1]+v[1]*.9)
g=(pos[16][0]+27,pos[16][1]-2)
for i in range(15,8,-1):
    b=find(i,-1,.35,g,[.98,.992,1.])if i>12 else (0,)
    if i<=12:
        # only a slice of the phone is in view: slide a narrow strip of its left edge
        s=.992;w=min(1920-g[0]-12,.5*W0*s)
        if w>14:
            t=GA[52][int(Tp-8):int(Tp+.35*H0),int(L-8):int(L+w/s)];t=cv2.resize(t,None,fx=s,fy=s);y=int(max(g[1]-70,0));x=int(g[0]-60);reg=GA[i][y:y+t.shape[0]+130,x:1920]
            if reg.shape[1]>t.shape[1]:
                r=cv2.matchTemplate(reg,t,cv2.TM_CCOEFF_NORMED);_,vv,_,l=cv2.minMaxLoc(r);b=(vv,x+l[0]+8*s,y+l[1]+8*s,s)
    log[i]=round(float(b[0]),2)
    if b[0]>.6:pos[i]=(b[1],b[2],.992 if i<=12 else b[3])
    else:print('no match',i);break
    g=(2*pos[i][0]-pos[i+1][0],2*pos[i][1]-pos[i+1][1])
print(log)
ks=sorted(pos);print({k:tuple(round(float(x),2) for x in pos[k]) for k in ks if k<19 or k>70})
# light smoothing of the well-tracked stretch only
base=np.array([pos[k] for k in ks])
def screen(j):
    s=cv2.imread(f'scr/{j:04d}.jpg');w=s.shape[1];bar=round(w*47/390);o=np.full((s.shape[0]+bar,w,3),255,np.uint8);o[bar:]=s
    return o
S0=screen(0);sh,sw=S0.shape[:2];print('screen img',sw,sh,sh/sw)
rad=.128*sw;m=np.zeros((sh,sw),np.uint8);r=int(rad);cv2.rectangle(m,(r,0),(sw-r,sh),255,-1);cv2.rectangle(m,(0,r),(sw,sh-r),255,-1)
for c in((r,r),(sw-r,r),(r,sh-r),(sw-r,sh-r)):cv2.circle(m,c,r,255,-1,cv2.LINE_AA)
isl=np.zeros((sh,sw),np.uint8);iw,ih=.302*sw,.083*sw;cx,cy=sw/2,.073*sw
cv2.rectangle(isl,(int(cx-iw/2+ih/2),int(cy-ih/2)),(int(cx+iw/2-ih/2),int(cy+ih/2)),255,-1)
for q in(-1,1):cv2.circle(isl,(int(cx+q*(iw/2-ih/2)),int(cy)),int(ih/2),255,-1,cv2.LINE_AA)
def blurk(img,dx,dy):
    n=int(max(abs(dx),abs(dy)));
    if n<2:return img
    k=np.zeros((2*n+3,)*2,np.float32);c=n+1;cv2.line(k,(int(round(c-dx/2)),int(round(c-dy/2))),(int(round(c+dx/2)),int(round(c+dy/2))),1,1,cv2.LINE_AA);k/=k.sum();return cv2.filter2D(img,-1,k)
G=1.2/274*W0   # reach a hair over the bezel so no old white shows at the edge
import os;os.makedirs('out',exist_ok=True)
for i in range(1,102):
    f=F[i].astype(np.float32)
    if i in pos:
        x,y,s=pos[i];prev=pos.get(i-1);nxt=pos.get(i+1);a=prev or pos[i];b=nxt or pos[i];c=pos[i];st=[(c[0]-a[0],c[1]-a[1])]*bool(prev)+[(b[0]-c[0],b[1]-c[1])]*bool(nxt);d=min(st,key=lambda q:np.hypot(*q)) if st else (0,0);v=(d[0]*.3,d[1]*.3)
        img=screen(min(max(i-9,0),85)).astype(np.float32);
        w,h=W0*s+2*G,H0*s+2*G;x0,y0=x-G,y-G
        # shrink cleanly before warping
        z=max(w*1.0/sw,1e-3);img=cv2.resize(img,None,fx=z*2,fy=z*2,interpolation=cv2.INTER_AREA);mm=cv2.resize(m,(img.shape[1],img.shape[0]),interpolation=cv2.INTER_AREA);ii=cv2.resize(isl,(img.shape[1],img.shape[0]),interpolation=cv2.INTER_AREA).astype(np.float32)[...,None]/255
        img=img*(1-ii)+np.array([6,4,4.])*ii
        P=np.float32([[w/img.shape[1],0,x0],[0,h/img.shape[0],y0]])
        I=cv2.warpAffine(img.astype(np.float32),P,(1920,1080),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE);M=cv2.warpAffine(mm.astype(np.float32)/255,P,(1920,1080),flags=cv2.INTER_LINEAR)
        I,M=blurk(I,*v),blurk(M,*v)
        # match the light on the original screen (it fades up as it slides in)
        Q=cv2.warpAffine(mm.astype(np.float32)/255,P,(1920,1080))>.9;lv=np.percentile(f[...,1][Q],92)/255 if Q.sum()>400 else .95
        I=cv2.GaussianBlur(I,(0,0),.55)*min(lv,.97);f=f*(1-M[...,None])+I*M[...,None]
    cv2.imwrite(f'out/{i:03d}.png',np.clip(f,0,255).astype(np.uint8))
