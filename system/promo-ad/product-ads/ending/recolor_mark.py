#!/usr/bin/env python3
# Colour versions of the Meridian mark for ad endings (Otis, 14 Dec 2026: "Keep it the same structure, but change the
# color variations to go with the ad ... it's too flat"). The shape and its shading come from his own file
# (meridian-mark.png): only the colours are remapped, then a rim light and a soft gloss are added. Nothing is redrawn.
# use: recolor_mark.py <meridian-mark.png> <out dir>
import sys,cv2,numpy as np
src,out=sys.argv[1:3];K=3
a=cv2.imread(src,cv2.IMREAD_UNCHANGED).astype(np.float32)/255
al=a[...,3:4];pm=np.dstack([a[...,:3]*al,al])                       # premultiply so the upscale leaves no pale fringe
big=cv2.resize(pm,(a.shape[1]*K,a.shape[0]*K),interpolation=cv2.INTER_LANCZOS4);A=np.clip(big[...,3],0,1)
rgb=np.where(A[...,None]>.02,big[...,:3]/np.maximum(A[...,None],.02),0)
A=np.clip((cv2.GaussianBlur(A,(0,0),1.2)-.5)*3.2+.5,0,1)            # crisp, slightly tightened edge
L=rgb[...,2]*.299+rgb[...,1]*.587+rgb[...,0]*.114
t=np.clip((L-.245)/(.70-.245),0,1);t=cv2.bilateralFilter(t.astype(np.float32),9,.08,6)   # his shading, 0..1, smoothed
t=np.clip(.5+(t-.5)*1.25,0,1)                                        # a little more contrast between the folded planes
H,W=A.shape;X=np.tile(np.linspace(0,1,W,dtype=np.float32),(H,1));Y=np.tile(np.linspace(0,1,H,dtype=np.float32)[:,None],(1,W))
hexc=lambda h:np.array([int(h[i:i+2],16) for i in (5,3,1)],np.float32)/255   # BGR
def ramp(stops,x):                                                   # colour along x through evenly spaced stops
    n=len(stops)-1;p=np.clip(x,0,1)*n;i=np.minimum(p.astype(int),n-1);f=(p-i)[...,None];S=np.array([hexc(s) for s in stops]);return S[i]*(1-f)+S[i+1]*f
inner=cv2.erode(A,np.ones((9,9),np.uint8));rim=cv2.GaussianBlur(np.clip(A-inner,0,1),(0,0),1.5)*A
top=np.clip(cv2.Sobel(cv2.GaussianBlur(A,(0,0),2),cv2.CV_32F,0,1,ksize=3)*6,0,1)          # edges that face up catch more light
gloss=np.exp(-((X*.55+Y-.52)/.16)**2)*A
def make(name,mid,deep,hot,rimc,contrast=1.0,chrome=False):
    C=mid if isinstance(mid,np.ndarray) else ramp(mid,X)
    tt=np.clip(.5+(t-.5)*contrast,0,1)[...,None]
    if chrome: tt=np.clip(tt*.75+.25*(1-np.abs(Y[...,None]-.5)*2)+.18*np.sin(Y[...,None]*9+X[...,None]*4),0,1)
    sh=C*.16+hexc(deep)*.84;hi=C*.42+hexc(hot)*.58
    col=np.where(tt<.5,sh+(C-sh)*(tt/.5),C+(hi-C)*((tt-.5)/.5))
    col=col+hexc(rimc)*(rim[...,None]*.5+top[...,None]*rim[...,None]*.7)+gloss[...,None]*.16
    cv2.imwrite(f'{out}/mark-{name}.png',(np.dstack([np.clip(col,0,1),A])*255).astype(np.uint8));print('wrote',name)
make('electric',['#1d4ed8','#2563eb','#3b82f6','#38bdf8'],'#020a2e','#e0f2ff','#bfe3ff',1.1)
make('aurora',['#2563eb','#3b82f6','#6d6cf5','#a855f7','#d946ef'],'#070a33','#f3e8ff','#e9d5ff',1.1)
make('spectrum',['#2563eb','#7c3aed','#db2777','#f97316','#fbbf24'],'#0a0828','#fff1e0','#ffe4f1',1.1)
make('chrome',['#7f9bd8','#a9bbe6','#c9d6f2','#9db2e4'],'#040a24','#ffffff','#ffffff',1.5,True)
# 28 Dec 2026, for the three new endings: warm (dawn), cream on a red poster, and gold on black
make('sunrise',['#ff8a1f','#ff5e62','#ec4899','#a855f7'],'#3b0a2a','#fff3e0','#ffe9d6',1.1)
make('ivory',['#f3ecdc','#fffaf0','#f7f0e2','#e9dfca'],'#4a3f30','#ffffff','#ffffff',1.25)
make('gold',['#b07d12','#e2b13c','#ffd972','#c9971a'],'#1c1303','#fff6cf','#fff1b8',1.35,True)
