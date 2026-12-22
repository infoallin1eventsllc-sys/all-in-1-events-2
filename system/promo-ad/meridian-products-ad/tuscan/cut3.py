import cv2,numpy as np
from cut2 import white,save,K
# simple threshold for things with thin, pale parts
def thr(n,out,box=None,vmax=244,smin=16,shadow=(14,120),maxw=1000):
    a=cv2.imread(f'img4/{n}.jpg')
    if box:h,w=a.shape[:2];a=a[int(box[1]*h):int(box[3]*h),int(box[0]*w):int(box[2]*w)]
    hsv=cv2.cvtColor(cv2.GaussianBlur(a,(3,3),0),cv2.COLOR_BGR2HSV);S,V=hsv[...,1],hsv[...,2]
    k=((V<vmax)|(S>smin))&~((S<shadow[0])&(V>shadow[1]));k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,K,iterations=2)
    n_,l,st,_=cv2.connectedComponentsWithStats(k);k=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
    inv=1-k;n2,l2,s2,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,n2):
        if s2[i,4]<k.sum()*.004:k[l2==i]=1
    save(a,k,out,maxw)
thr('370744450','basket',shadow=(30,60))
thr('604384187','oil',(0,0,.60,1),shadow=(0,300))
white('237169563','cup4',(.715,0,1,1))
# loaves: take the grey shadow between them away
o=cv2.imread('cut/loaves.png',-1);h=cv2.cvtColor(o[...,:3],cv2.COLOR_BGR2HSV);g=(h[...,1]<42)&(h[...,2]>120);g=cv2.morphologyEx(g.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9),np.uint8));o[...,3]=np.where(cv2.dilate(g,K,iterations=2)>0,0,o[...,3]);cv2.imwrite('cut/loaves.png',o)
# red candle to beeswax
o=cv2.imread('cut/candle.png',-1);h=cv2.cvtColor(o[...,:3],cv2.COLOR_BGR2HSV).astype(np.float32);r=((h[...,0]<9)|(h[...,0]>170))&(h[...,1]>120)
r=cv2.GaussianBlur(cv2.dilate(r.astype(np.uint8),K,iterations=2).astype(np.float32),(0,0),1)[...,None];l=h[...,2:]/255;l=np.clip(.35+.75*l,0,1);wax=np.array([176,214,238],np.float32)*l;o[...,:3]=(o[...,:3]*(1-r)+wax*r).astype(np.uint8);cv2.imwrite('cut/candle.png',o)
