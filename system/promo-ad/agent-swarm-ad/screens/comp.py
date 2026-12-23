import cv2,numpy as np,json,sys,os
W,H=1280,800;T=json.load(open('t.json'));A=cv2.imread('art.png',-1)[157:634,228:1053].astype('f4')/255
import wave
w=wave.open('ai48.wav');v=np.frombuffer(w.readframes(w.getnframes()),'i2')/32768.;ENV=lambda t:0 if not 0<=t-4.15<len(v)/48000 else min(1,np.sqrt((v[max(0,int((t-4.15-.03)*48000)):int((t-4.15+.03)*48000)]**2).mean())*5)
sm=lambda x,a,b:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b-a),0,1))
def art(t,cx,wd,cy=.46,col=(255,214,64),wavey=.86,amp=1):
    P=np.zeros((H,W,4),'f4');s=W*wd/A.shape[1];a=cv2.resize(A,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);h,b=a.shape[:2];x=int(W*cx-b/2);y=int(H*cy-h/2)
    P[y:y+h,x:x+b]=a;P[...,:3]*=P[...,3:]
    # the voice line: a calm ripple while it listens, taller while the AI talks
    xs=np.linspace(W*.1,W*.9,400);e=ENV(t)*amp;win=np.sin(np.linspace(0,np.pi,400))**.8
    L=np.zeros((H,W),'f4')
    for k,(f,p,g) in enumerate(((.021,7,1),(.033,-9,.6),(.013,5,.45))):
        y=H*wavey+win*(4+58*e)*g*np.sin(xs*f+t*p)*(.7+.3*np.sin(xs*.007+t*3))
        l=np.zeros((H,W),'u1');cv2.polylines(l,[np.round(np.c_[xs,y]*8).astype(int)],False,255,3 if k==0 else 2,cv2.LINE_AA,3);L=np.maximum(L,l/255*(1 if k==0 else .55))
    for c in range(3):P[...,c]=np.maximum(P[...,c],L*col[c]/255)
    P[...,3]=np.maximum(P[...,3],L*.9);return P
def warp(P,q):
    M=cv2.getPerspectiveTransform(np.array([[0,0],[W,0],[W,H],[0,H]],'f4'),np.array(q,'f4').reshape(4,2)*1.5)
    return cv2.warpPerspective(P,M,(1080,1920),flags=cv2.INTER_AREA)
def frame(i):
    t=i/24;f=cv2.resize(cv2.imread(f'f/{i:03d}.png'),(1080,1920),interpolation=cv2.INTER_LANCZOS4).astype('f4')/255
    m=cv2.resize(cv2.imread(f'm/{i:03d}.png',0),(1080,1920),interpolation=cv2.INTER_CUBIC).astype('f4')/255;m=np.clip((m-.06)/.88,0,1)
    O=np.zeros((1920,1080,4),'f4');dark=np.zeros((1920,1080),'f4');k=i-T['pur']['a']
    if 0<=k<len(T['pur']['q']):O=np.maximum(O,warp(art(t,.5,.56,col=(255,120,190),amp=.6),T['pur']['q'][k])*.92)
    k=i-T['big']['a']
    if 0<=k<len(T['big']['q']):O=np.maximum(O,warp(art(t,.42,.5),T['big']['q'][k]))
    on=sm(t,5.55,6.35)
    if on>0:      # the glass screen that slides in front of his face
        L=T['L'][i];vx=L-900;hy=330.  # far edge on the left, coming toward us on the right
        x0,x1=L+48,L+48+232;g=lambda x,s:hy+s*(x-vx)/900*118
        X=[x0-40*0,x1];q=[(x0,g(x0,-1)-22),(x1,g(x1,-1)-34),(x1,g(x1,1)-14),(x0,g(x0,1)-22)]
        P=np.zeros((H,W,4),'f4');P[:]=art(t,.5,.84,cy=.42,wavey=.93)
        O=np.maximum(O,warp(P,q)*on)
        yy,xx=np.mgrid[0:1920,0:1080].astype('f4');left=(L-22+yy/1.5*.055)*1.5
        dark=np.clip((xx-left)/150,0,1)*on*np.clip((960-yy)/330,0,1)*.62
    a=O[...,3]
    glow=cv2.GaussianBlur(O[...,:3],(0,0),16)*.55+cv2.GaussianBlur(O[...,:3],(0,0),46)*.35
    tint=np.array([.42,.20,.06],'f4')
    b=f*(1-dark[...,None])+tint*dark[...,None]*.8
    b=b*(1-a[...,None])+O[...,:3]
    b=1-(1-np.clip(b,0,1))*(1-np.clip(glow,0,1))
    return (np.clip(b*(1-m[...,None])+f*m[...,None],0,1)*255+.5).astype('u1')
if __name__=='__main__':
    ids=[int(x) for x in sys.argv[2].split(',')] if ',' in sys.argv[2] else range(*map(int,sys.argv[2].split(':')))
    os.makedirs(sys.argv[1],exist_ok=True)
    for i in ids:cv2.imwrite(f'{sys.argv[1]}/{i:03d}.png',frame(i),[cv2.IMWRITE_PNG_COMPRESSION,1])
