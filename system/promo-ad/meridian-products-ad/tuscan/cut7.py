from cut2 import *
import cv2,numpy as np
from PIL import Image
a=cv2.imread('img4/182372426.jpg');hsv=cv2.cvtColor(cv2.GaussianBlur(a,(3,3),0),cv2.COLOR_BGR2HSV);S,V=hsv[...,1],hsv[...,2]
k=((V<232)|(S>26))&~((S<30)&(V>118));k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,K,iterations=2)
n,l,st,_=cv2.connectedComponentsWithStats(k);k=(l==1+np.argmax(st[1:,4])).astype(np.uint8);inv=1-k;n,l,st,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n):
    if st[i,4]<500 or V[l==i].mean()<200:k[l==i]=1
save(a,k,'spread',1000);Image.open('cut/spread.png').save('sky/cut/spread.webp',quality=93)
