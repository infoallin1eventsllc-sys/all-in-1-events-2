import cv2,numpy as np
from cut2 import save,K
a=cv2.imread('dan.png');H,W=a.shape[:2];y0=int(.47*H);a=a[y0:];h,w=a.shape[:2];s=.5;b=cv2.resize(a,None,fx=s,fy=s)
m=np.full(b.shape[:2],cv2.GC_PR_BGD,np.uint8);P=lambda p:(np.array(p)*[w*s,h*s]).astype(np.int32)
loose=P([(0,.05),(.25,.02),(.42,.0),(.6,.04),(.93,.09),(1.,.17),(.98,.34),(.9,.38),(.88,.68),(.8,.92),(.78,1),(.3,1),(0,.87)])
core=P([(0,.12),(.2,.08),(.38,.06),(.58,.1),(.88,.15),(.93,.25),(.85,.3),(.82,.6),(.76,.86),(.3,.9),(0,.8)])
m[:]=cv2.GC_BGD;cv2.fillPoly(m,[loose],cv2.GC_PR_FGD);cv2.fillPoly(m,[core],cv2.GC_FGD)
cv2.grabCut(b,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK);k=((m==1)|(m==3)).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));k=cv2.resize(k,(w,h),interpolation=cv2.INTER_LINEAR)
save(a,(k>0).astype(np.uint8),'danish')
# the window
A=cv2.imread('ph/big-photo-1726270421480-d35ff4413f31.jpg');s=1296/2160;A=cv2.resize(A,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);f=1.2
hs=A.astype(int);sky=((hs[...,0]-hs[...,2])>6).astype(np.uint8);sky[int(885*f):]=0;sky[:, :int(180*f)]=0;sky[:,int(1012*f):]=0
sky=cv2.morphologyEx(sky,cv2.MORPH_OPEN,K);cv2.fillPoly(sky,[(np.array([(420,660),(580,660),(660,905),(420,905)])*f).astype(int)],1)
sky[int(620*f):int(885*f),int(840*f):int(886*f)]=1
low=(np.array([(232,860),(231,900),(236,912),(243,918),(242,1000),(243,1080),(241,1195),(200,1200),(190,1232),(206,1242),(208,1288),(232,1300),(241,1340),(243,1402),(420,1403),(480,1408),(720,1418),(850,1422),(862,1408),(875,1395),(876,1366),(886,1356),(887,1000),(886,860)])*f).astype(int);cv2.fillPoly(sky,[low],1)
sky=cv2.morphologyEx(sky,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(sky);k=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
inv=1-k;n,l,st,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n):
    if st[i,4]<20000:k[l==i]=1
k=cv2.dilate(k,K,iterations=2);al=1-cv2.GaussianBlur(k.astype(np.float32),(0,0),1.3)
# rope on the wall: paint it out
rope=np.zeros(A.shape[:2],np.uint8)
for p in ([(0,455),(110,640),(128,695),(160,800),(212,882),(243,950)],[(85,585),(120,660)],[(60,595),(0,570)]):cv2.polylines(rope,[(np.array(p)*f).astype(int)],False,255,20)
cv2.circle(rope,(int(125*f),int(692*f)),26,255,-1);A=cv2.inpaint(A,rope,5,cv2.INPAINT_TELEA)
cv2.imwrite('cut/arch.png',np.dstack([A,(al*255).astype(np.uint8)]));print('arch',A.shape)
# the village against its own sky
F=[cv2.imread(f'sky/land/{i:04d}.jpg') for i in (1,60,120)];M=np.median(F,0).astype(np.uint8);h,w=M.shape[:2];hz=int(.375*h);print(h,w)
L=cv2.cvtColor(M,cv2.COLOR_BGR2LAB).astype(np.float32);ref=np.median(L[:, int(.80*w):int(.97*w)],1)[:,None];d=np.sqrt(((L-ref)**2).sum(2));s=(d<15).astype(np.uint8);s[hz-1:]=0
s=cv2.morphologyEx(s,cv2.MORPH_OPEN,K);n,l,st,_=cv2.connectedComponentsWithStats(s);k=(l==l[5,w//2]).astype(np.uint8);inv=1-k;n,l,st,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n):
    if st[i,4]<3000:k[l==i]=1
al=1-cv2.GaussianBlur(k.astype(np.float32),(0,0),1);cv2.imwrite('sky/landmask.png',np.dstack([np.full((h,w,3),255,np.uint8),(al*255).astype(np.uint8)]))
g=np.full((h,w,3),(60,20,200),np.float32)*(1-al[...,None])+M*al[...,None];cv2.imwrite('lm.jpg',g)
