#!/usr/bin/env python3
# The cook (Adobe Stock 572622361) lifted off the blue studio wall and stood in front of the charred wood. use: bbqcook.py <clip> <wood.jpg> <out folder> <start> <frames>
import cv2,numpy as np,sys,os,subprocess
from concurrent.futures import ProcessPoolExecutor
clip,wood,out,ss,n=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],int(sys.argv[5]);os.makedirs(out,exist_ok=True)
W,H=1080,1920;K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))
bg=cv2.resize(cv2.imread(wood),(W,H)).astype(np.float32)*.8;y,x=np.mgrid[0:H,0:W];gl=np.exp(-(((x-560)/520)**2+((y-760)/560)**2))[...,None]
bg=np.clip(bg*(.7+1.1*gl)+gl*np.array([10,26,62],np.float32),0,255)
def one(a):
    i,b=a;f=np.frombuffer(b,np.uint8).reshape(H,W,3);lab=cv2.cvtColor(f.astype(np.float32)/255,cv2.COLOR_BGR2LAB)
    ref=np.median(lab[40:200,20:200].reshape(-1,3),0);d=np.hypot(lab[...,1]-ref[1],lab[...,2]-ref[2]);d=cv2.GaussianBlur(d,(3,3),0)
    al=np.clip((d-5.5)/6.5,0,1);k=(al>.6).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,K);m,l,st,_=cv2.connectedComponentsWithStats(k);keep=np.zeros_like(k)
    for j in range(1,m):
        if st[j,4]>2500:keep[l==j]=1
    inv=1-keep;m,l,st,_=cv2.connectedComponentsWithStats(inv)
    for j in range(1,m):
        if st[j,4]<5000 and d[l==j].mean()>4.2:keep[l==j]=1   # a gap that shows the blue wall stays open
    core=cv2.erode(keep,K,iterations=2);near=cv2.dilate(keep,K,iterations=1);al=np.maximum(np.where(near>0,al,0),core);al=cv2.GaussianBlur(al.astype(np.float32),(3,3),0);al=np.clip((al-.18)/.8,0,1)[...,None]
    g=f.astype(np.float32);edge=np.clip(1-cv2.erode(keep,K,iterations=5).astype(np.float32),0,1)[...,None];lim=np.maximum(g[...,2:3],0);b2=np.minimum(g[...,0:1],lim*1.02);g[...,0:1]=g[...,0:1]*(1-edge)+b2*edge;g[...,1:2]=np.where(edge>0,np.minimum(g[...,1:2],lim*1.03),g[...,1:2])
    g=np.clip((g-6)*np.array([.80,.91,1.0],np.float32)*.93,0,255)   # warm lamp light
    cv2.imwrite(f'{out}/{i+1:04d}.jpg',(g*al+bg*(1-al)).astype(np.uint8),[1,93])
p=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',ss,'-i',clip,'-fps_mode','passthrough','-frames:v',str(n),'-vf',f'scale={W}:{H}:flags=lanczos','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE,check=True).stdout
s=W*H*3
with ProcessPoolExecutor(4) as e:list(e.map(one,((i,p[i*s:(i+1)*s]) for i in range(len(p)//s))))
print('cook',len(p)//s)
