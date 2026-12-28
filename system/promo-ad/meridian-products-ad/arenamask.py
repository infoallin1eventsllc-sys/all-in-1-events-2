#!/usr/bin/env python3
# The concert crowd as a cut-out: the bright stage behind the hands turns white, hands, heads and phones turn black. Laid over the ad with "multiply". Used by arenaframes.sh
import sys,os,numpy as np,cv2
out=sys.argv[1];W,H=1080,1920;n=0;lv=None
yy=np.arange(H,dtype=np.float32)[:,None]
while True:
    b=sys.stdin.buffer.read(W*H*3)
    if len(b)<W*H*3 or n>=300: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3).astype(np.float32);v=f[...,2]*.75+f[...,1]*.25
    top=np.percentile(cv2.resize(v[60:420],(108,36)),35);lv=top if lv is None else lv*.9+top*.1       # how bright the stage is just now
    a,c=lv*.42,lv*.72
    m=np.clip((v-a)/(c-a),0,1)
    m=np.maximum(m,np.clip((330-yy)/60,0,1))                      # above the hands: always clear
    m=m*np.clip((1080-yy)/260,0,1)                                # below the shoulders: always dark
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.1)
    n+=1;cv2.imwrite(f'{out}/{n:04d}.jpg',(m*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,88])
