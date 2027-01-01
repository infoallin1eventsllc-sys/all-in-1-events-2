"""Blank products -> a shade picture (white = lit cloth) with a clean edge, ready to be dyed in the browser."""
import cv2,numpy as np
from scipy import ndimage as nd
def rd(k):return cv2.imread(f'src/{k}.jpg')
def outside(g,t):
    l,n=nd.label(g>=t);b=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);return np.isin(l,b[b>0])
def big(m):
    l,n=nd.label(m);s=np.bincount(l.ravel());s[0]=0;return nd.binary_fill_holes(l==s.argmax())
def soft(m,er=1.2,s=1.1):
    d=cv2.distanceTransform(m.astype(np.uint8),cv2.DIST_L2,5);return np.clip(d/ s-er,0,1)
def save(nm,im,a,out,mx=99.0,lo=.0,pad=.03,tint=None,gray=True):
    ys,xs=np.where(a>.02);h,w=a.shape;p=int(pad*max(np.ptp(ys),np.ptp(xs)));y0,y1,x0,x1=max(0,ys.min()-p),min(h,ys.max()+p),max(0,xs.min()-p),min(w,xs.max()+p)
    g=cv2.cvtColor(im,6).astype(np.float32);ref=np.percentile(g[a>.9],mx);g=np.clip(g/ref,lo,1)*255
    c=np.dstack([g,g,g]) if gray else im.astype(np.float32);r=np.dstack([c,a*255])[y0:y1,x0:x1]
    k=out/max(r.shape[:2]);al=r[...,3:]/255;r=np.dstack([r[...,:3]*al,r[...,3]]);r=cv2.resize(r,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);al=r[...,3:]/255
    r[...,:3]=np.where(al>0,r[...,:3]/np.maximum(al,1e-3),0);cv2.imwrite(f'b/{nm}.png',np.clip(r,0,255).astype(np.uint8));print(nm,r.shape,ref,(x0,y0,round(k,4)))
    return x0,y0,k
import os;os.makedirs('b',exist_ok=True)
# shirt and hoodie: front views on pure white
for nm,k,x in(('tee',314893737,.5),('hoodie',1840894277,.49)):
    im=rd(k);im=im[:,:int(im.shape[1]*x)];g=im.min(2);m=big(~outside(cv2.GaussianBlur(g,(3,3),0),253));m=big(nd.binary_opening(m,np.ones((5,5)),iterations=2));save(nm,im,soft(m,1.5,1.5),1300,mx=97)
# cap: the same cap shot three times, white minus black is the cap without its shadow
im=rd(384092707);W=im.shape[1]//3;s=cv2.resize(im,None,fx=.1,fy=.1,interpolation=cv2.INTER_AREA);print(s.shape)
a=im[:,:W].astype(np.float32);b=im[:,2*W:3*W].astype(np.float32)
ga,gb=[cv2.resize(cv2.cvtColor(t.astype(np.uint8),6),None,fx=.25,fy=.25,interpolation=3) for t in(a,b)]
# line them up by their outlines
ea,eb=[cv2.GaussianBlur(cv2.Canny(t,40,120),(0,0),2).astype(np.float32) for t in(ga,gb)];(dx,dy),r=cv2.phaseCorrelate(ea,eb,cv2.createHanningWindow(ea.shape[::-1],cv2.CV_32F));print('shift',dx*4,dy*4,r)
M=np.float32([[1,0,-dx*4],[0,1,-dy*4]]);b2=cv2.warpAffine(b,M,(b.shape[1],b.shape[0]),borderMode=1)
d=a.mean(2)-b2.mean(2);cv2.imwrite('t-cap.jpg',cv2.resize(np.clip(d,0,255).astype(np.uint8),None,fx=.15,fy=.15))
m=big(d>32);m=big(nd.binary_opening(m,np.ones((9,9))));save('cap',a.astype(np.uint8),soft(m,1.5,2),1300,mx=99)
# mug: white on white with a shadow under it
im=rd(285695059);g=cv2.GaussianBlur(im.min(2),(5,5),0);cv2.imwrite('t-mug.jpg',cv2.resize(cv2.normalize(np.clip(g.astype(np.float32),200,255),None,0,255,32).astype(np.uint8),None,fx=.3,fy=.3))
# tumbler, can
for k in(1471341962,182428715):cv2.imwrite(f't-{k}.jpg',cv2.resize(rd(k),None,fx=.3,fy=.3,interpolation=3))
