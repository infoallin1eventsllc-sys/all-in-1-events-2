import cv2,numpy as np,sys
def neon(f,size=None):
    a=cv2.imread(f)[...,:3].astype(np.float32)/255;h,w=a.shape[:2];m=np.clip((a.max(2,keepdims=True)-.62)/.3,0,1)*a;b=sum(cv2.GaussianBlur(m,(0,0),w*s)*k for s,k in((.006,.55),(.02,.5),(.06,.55)));a=1-(1-a)*(1-np.clip(b,0,1))
    yy,xx=np.mgrid[0:h,0:w];r=np.maximum(np.abs(xx/w-.5),np.abs(yy/h-.5))*2;d=np.hypot(xx/w-.5,yy/h-.5)*2;t=np.clip((np.maximum(r,d*.86)-.78)/.21,0,1);t=(t*t*(3-2*t))[...,None];g=np.float32([0x1f,0x16,0x0d])/255;return ((a*(1-t)+g*t)*255).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    o=[]
    for s,c in(('puff',(0xd8,0xd3,0xc4)),('paper',(0x45,0xae,0xfb))):
        i=cv2.imread(f't/{s}/03.png',-1).astype(np.float32);a=i[...,3:]/255;o.append((i[...,:3]*a+np.float32(c)*(1-a)).astype(np.uint8))
    o.append(neon('t/neon/03.png'));cv2.imwrite('t/a.png',np.hstack(o))
