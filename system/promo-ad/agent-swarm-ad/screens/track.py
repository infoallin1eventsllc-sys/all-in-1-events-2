import cv2,numpy as np,json
from scipy.interpolate import PchipInterpolator
from scipy.signal import savgol_filter
N=193
BIG={0:[(12,167),(395,280),(370,528),(-3,521)],8:[(-2,157),(388,278),(364,527),(-14,521)],16:[(-18,147),(388,273),(363,527),(-34,521)],24:[(-25,141),(391,266),(364,526),(-42,520)],32:[(-24,131),(403,260),(377,526),(-42,520)],40:[(-25,123),(414,256),(387,526),(-44,520)],48:[(-23,113),(425,248),(398,526),(-43,519)],56:[(3,110),(459,245),(430,526),(-17,519)],64:[(47,108),(509,240),(479,526),(26,518)],72:[(92,105),(563,234),(532,525),(70,519)],80:[(136,102),(617,227),(586,525),(114,519)],88:[(192,99),(683,221),(648,525),(170,520)],96:[(256,97),(757,217),(722,525),(236,521)],104:[(326,93),(846,201),(812,525),(305,521)],112:[(403,88),(940,188),(905,525),(380,521)],120:[(480,82),(1035,177),(1000,525),(455,521)],128:[(558,75),(1130,156),(1095,526),(528,522)],136:[(642,67),(1230,130),(1195,527),(610,523)],144:[(728,60),(1330,105),(1295,528),(697,526)]}
PUR={0:[(427,330),(712,273),(714,523),(430,527)],8:[(424,328),(714,267),(716,522),(426,526)],16:[(421,324),(715,262),(718,521),(423,525)],24:[(426,322),(725,256),(728,520),(429,525)],32:[(439,317),(745,249),(748,520),(442,524)],40:[(451,312),(762,243),(765,519),(453,523)],48:[(464,308),(782,234),(785,519),(467,523)],56:[(500,305),(822,229),(826,519),(502,524)],64:[(552,301),(880,219),(884,518),(553,522)],72:[(608,295),(940,214),(944,518),(609,522)],80:[(665,292),(1000,210),(1004,518),(666,522)],88:[(735,288),(1075,204),(1079,518),(736,522)]}
def interp(K):
    f=sorted(K);A=np.array([K[i] for i in f],float).reshape(len(f),8);return f[0],f[-1],PchipInterpolator(f,A,axis=0)
def line(p,q):
    a=np.cross([*p,1],[*q,1]);return a/np.hypot(a[0],a[1])
def refine(E,mask,C,R=9):
    L=[];w=[]
    for k in range(4):
        p,q=C[k],C[(k+1)%4];d=q-p;ln=np.hypot(*d);n=np.array([-d[1],d[0]])/ln;pts=[]
        for s in np.linspace(.06,.94,140):
            c=p+d*s
            if not(4<c[0]<715 and 4<c[1]<900):continue
            o=np.arange(-R,R+.01,.5);xy=c+n*o[:,None];x=xy[:,0].astype('f4')[None];y=xy[:,1].astype('f4')[None]
            if cv2.remap(mask,x,y,cv2.INTER_LINEAR).max()>30:continue
            v=cv2.remap(E,x,y,cv2.INTER_LINEAR)[0]
            j=int(np.argmax(v))
            if v[j]<60:continue
            u=np.clip(v-v.max()*.6,0,None);pts.append(c+n*(o*u).sum()/u.sum())
        l0=line(p,q);w.append(len(pts))
        if len(pts)>=12:
            P=np.array(pts,'f4');best=None;rng=np.random.default_rng(0)
            for _ in range(120):
                i,j=rng.choice(len(P),2,replace=False)
                if np.hypot(*(P[i]-P[j]))<20:continue
                l=line(P[i],P[j]);e=abs(P@l[:2]+l[2])<1.2;s=e.sum()
                if best is None or s>best[0]:best=(s,e)
            if best and best[0]>=10:
                Q=P[best[1]];vx,vy,x0,y0=cv2.fitLine(Q,cv2.DIST_HUBER,0,.01,.01).ravel();l=line((x0,y0),(x0+vx*50,y0+vy*50))
                span=np.ptp(Q@(d/ln))/ln
                if span>.12:
                    if span<.3: # short piece: keep the tilt we measured by eye, move the line onto it
                        l=l0.copy();l[2]-=np.mean(Q@l0[:2]+l0[2])
                    l0=l
        L.append(l0)
    O=[]
    for k in range(4):
        x=np.cross(L[k-1],L[k]);O.append(x[:2]/x[2])
    return np.array(O),w
out={}
for name,K in(('big',BIG),('pur',PUR)):
    a,b,F=interp(K);R=[]
    for i in range(a,b+1):
        im=cv2.imread(f'f/{i:03d}.png').astype('f4');m=cv2.dilate(cv2.imread(f'm/{i:03d}.png',0),np.ones((9,9)))
        E=np.minimum(im[...,0],im[...,1])-im[...,2]*.8 if name=='big' else im[...,0]*1.0-im[...,1]*.4
        C=F(i).reshape(4,2);r,w=refine(E,m,C);d=np.abs(r-C).max()
        if d>22:r=C
        R.append(np.r_[r.ravel(),d])
    R=np.array(R);S=savgol_filter(R[:,:8],9,2,axis=0);print(name,'moved from eye estimate: median %.1f max %.1f'%(np.median(R[:,8]),R[:,8].max()),'jitter %.2f'%np.abs(R[:,:8]-S).mean())
    out[name]={'a':a,'q':S.tolist()}
L=PchipInterpolator([112,120,128,136,144,152,160,168,180,192],[-110,-60,-8,46,121,213,255,309,384,455])
out['L']=[float(L(max(112,i))) for i in range(N)]
json.dump(out,open('t.json','w'))
T=[]
for i in(0,24,48,64,88,104):
    a=cv2.imread(f'f/{i:03d}.png')
    for n,c in(('big',(0,255,255)),('pur',(80,255,80))):
        k=i-out[n]['a']
        if 0<=k<len(out[n]['q']):cv2.polylines(a,[np.round(np.array(out[n]['q'][k]).reshape(4,2)*8).astype(int)],True,c,1,cv2.LINE_AA,3)
    T.append(a[40:560])
cv2.imwrite('tk.jpg',np.vstack([np.hstack(T[:3]),np.hstack(T[3:])]))
