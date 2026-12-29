#!/usr/bin/env python3
# Puts the clean colour mark (system/brand/logo-color) on the Liquid Blob ending in place of Higgsfield's smoky one (Otis, 29 Dec 2026: "Use fixed logo").
# The drops, the swirl, the shine, the name and the website stay theirs. use: clean.py <ending frames f%04d.jpg, 1080x1920> <mark-spectrum.png> <out dir>
import cv2,numpy as np,sys,glob,os,shutil
src,mk,out=sys.argv[1:];os.makedirs(out,exist_ok=True);N=len(glob.glob(src+'/f*.jpg'));A0,A1=57,70
if os.path.exists(src+'/cues.json'):shutil.copy(src+'/cues.json',out)
m=cv2.imread(mk,-1).astype(np.float32)/255;m[...,:3]*=m[...,3:]
rd=lambda i:cv2.imread(f'{src}/f{i:04d}.jpg').astype(np.float32)
def box(i):   # the mark's height grows from 484..1020 to 474..1026 on a slow push-in
    k=max(0,min(1,(i-98)/(170-98)));return 484-10*k,1020.5+6*k
def put(i):
    y0,y1=box(i);h=y1-y0;s=h/999;M=np.float32([[s,0,540-1026*s/2],[0,s,y0]]);b=cv2.GaussianBlur(m,(0,0),.55)   # a touch of blur stands in for the pixel average when it shrinks
    return cv2.warpAffine(b,M,(1080,1920),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT).clip(0,1)
ref=rd(90);io=lambda x:(lambda x:x*x*(3-2*x))(max(0,min(1,x)))
for i in range(N):
    p=f'{out}/f{i:04d}.jpg'
    if i<A0:cv2.imwrite(p,cv2.imread(f'{src}/f{i:04d}.jpg'),[cv2.IMWRITE_JPEG_QUALITY,95]);continue   # written again, not copied: a change of JPEG kind in the middle makes ffmpeg drop the rest
    f=rd(i);bg=np.median(f[60:400,60:1020].reshape(-1,3),0);a=io((i-A0+1)/(A1-A0));w=put(i);al=w[...,3:]
    old=(np.abs(f-bg).sum(2)>14).astype(np.uint8);old[:440]=0;old[1036:]=0;old[:,:200]=0;old[:,880:]=0
    e=cv2.GaussianBlur(cv2.dilate(old,np.ones((13,13),np.uint8)).astype(np.float32),(0,0),3)[...,None]
    c=f*(1-e)+bg*e;c=w[...,:3]*255+c*(1-al)
    if i<90:   # their wet shine, kept while it settles
        g=np.clip(f.min(2)-ref.min(2),0,255)[...,None]*al;g=cv2.GaussianBlur(g,(0,0),1.2)[...,None]*io((90-i)/14);c=c+(255-c)*np.clip(g/255*.9,0,1)
    cv2.imwrite(p,(f*(1-a)+c*a).clip(0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
print('clean',N)
