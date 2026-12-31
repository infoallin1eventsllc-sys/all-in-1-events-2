import cv2,numpy as np,sys
S='/tmp/claude-0/s/469856706621/scratchpad/card3d/cv/'
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,1)**(1/2.4)-.055)
for k in sys.argv[1].split(','):
    b=lin(cv2.imread(S+k+'-b.png').astype(np.float32)/255);g=lin(cv2.imread(S+k+'-g.png').astype(np.float32)/255)
    a=np.clip(1-((g-b)/.5).mean(2),0,1);a=np.where(a>.985,1,np.where(a<.012,0,a));c=np.clip(b/np.maximum(a,.02)[...,None],0,1)
    ys,xs=np.where(a>.02);print(k,xs.min(),xs.max(),ys.min(),ys.max(),a.shape)
    cv2.imwrite(S+k+'.png',(np.dstack([srgb(c),a])*255+.5).clip(0,255).astype(np.uint8))
