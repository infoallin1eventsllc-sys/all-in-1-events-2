import cv2,numpy as np,os
os.makedirs('l',exist_ok=True);S='../fog4/set/fog-city-'
def trim(p,n,w=900,pad=6):
    ys,xs=np.where(p[...,3]>6);p=p[max(0,ys.min()-pad):ys.max()+pad,max(0,xs.min()-pad):xs.max()+pad].astype(np.float32);a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,p[...,3]]);k=w/max(q.shape[:2]);q=cv2.resize(q,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);a=q[...,3:]/255;q[...,:3]=np.where(a>0,q[...,:3]/np.maximum(a,1e-3),0);cv2.imwrite(f'l/{n}.png',np.clip(q,0,255).astype(np.uint8));print(n,q.shape)
R=lambda f:cv2.imread(f,-1)
for f,n in(('logo-color','full'),('logo-one-color-dark','one-d'),('logo-one-color-light','one-l'),('badge-color','badge'),('badge-one-color-dark','mark-d'),('badge-one-color-light','mark-l')):trim(R(S+f+'.png'),n)
ic=R(S+'icon.png').astype(np.float32);gold=np.float32([0x45,0xae,0xfb]);d=np.abs(ic[...,:3]-gold).max(2);ic[...,3]*=np.clip((d-8)/30,0,1);cv2.imwrite('t-ic.png',ic.astype(np.uint8))
trim(R('../fog3/r4/puff-full/06.png'),'puff')
p=R('../fog3/r4/neon-full/06.png').astype(np.float32);p=cv2.copyMakeBorder(p,60,60,60,60,cv2.BORDER_CONSTANT,value=0);a=p[...,3:]/255;c=p[...,:3]*a;c=np.minimum(c*1.05,255)
g=sum(cv2.GaussianBlur(c,(0,0),s)*k for s,k in((5,.7),(16,.75),(38,.7)));g=np.clip(g,0,255);o=c+g*(1-a);al=np.maximum(a[...,0],np.clip(g.max(2)/255,0,1)**.9);al=np.clip(al,0,1);rgb=o/np.maximum(al,1e-3)[...,None];trim(np.dstack([np.clip(rgb,0,255),al*255]),'neon',1000)
T=[]
for n,bg in(('full',[198,190,169]),('badge',[69,174,251]),('one-d',[214,230,241]),('one-l',[42,83,228]),('puff',[43,32,20]),('neon',[43,32,20])):
    i=R(f'l/{n}.png').astype(np.float32);h=440;a=i[...,3:]/255;q=i[...,:3]*a+np.float32(bg)*(1-a);q=cv2.copyMakeBorder(q,40,40,40,40,0,value=bg);T.append(cv2.resize(q,(int(q.shape[1]*h/q.shape[0]),h),interpolation=3))
cv2.imwrite('t3.jpg',np.hstack(T))
