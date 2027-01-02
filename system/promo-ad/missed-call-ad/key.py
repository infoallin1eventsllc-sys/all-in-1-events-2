#!/usr/bin/env python3
"""The tradesman clip: takes the turquoise wall out, keeps the blue overalls and helmet, puts him on a warm wall.
use: key.py <573807186.mov> <out folder> <start second> <frames> <height> <x> <y>"""
import subprocess,sys,numpy as np,pathlib
src,out,ss,n,h,x,y=sys.argv[1:];n,h,x,y=int(n),int(h),int(x),int(y);w=h*9//16//2*2
W,H=1080,1920;yy,xx=np.mgrid[0:H,0:W].astype(np.float32);g=np.clip(yy/H*.8+xx/W*.2,0,1)[...,None]
wall=(1-g)*np.array([255,228,186],np.float32)+g*np.array([255,176,104],np.float32)
pathlib.Path(out).mkdir(parents=True,exist_ok=True)
a=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-ss',ss,'-i',src,'-frames:v',str(n),'-vf',f'fps=30,scale={w}:{h}:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
b=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-vf','format=yuvj420p','-q:v','3',out+'/%04d.jpg'],stdin=subprocess.PIPE)
e=min(H,y+h)-y;bg=wall[y:y+e,x:x+w]
for i in range(n):
    d=a.stdout.read(w*h*3)
    if len(d)<w*h*3: break
    f=np.frombuffer(d,np.uint8).reshape(h,w,3)[:e].astype(np.float32);R,G,B=f[...,0],f[...,1],f[...,2]
    k=np.minimum(G,B)-R-1.1*np.maximum(0,B-G-34)          # the wall is green and blue in equal parts; overalls and helmet are far more blue
    m=np.clip((k-24)/40,0,1)[...,None]                     # 1 = wall
    lim=R+np.maximum(0,np.minimum(k,24));s=np.maximum(0,k)[...,None]*np.array([0,.8,.8],np.float32)
    c=(f-s-np.array([255*.0,0,0],np.float32))*np.array([1.04,1.0,.95],np.float32)
    fr=wall.copy();fr[y:y+e,x:x+w]=np.clip(c*(1-m)+bg*m,0,255);b.stdin.write(fr.clip(0,255).astype(np.uint8).tobytes())
b.stdin.close();b.wait();print('trade',n)
