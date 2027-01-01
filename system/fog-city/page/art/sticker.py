"""Cream sticker edge round the Paper logo, even all the way round."""
import cv2,numpy as np,os
from PIL import Image
R='/tmp/claude-0/s/469856706621/scratchpad/fog3/r4/'
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
for s,e,w in(('full',11,760),('badge',15,520)):
    a=cv2.copyMakeBorder(cv2.imread(R+s+'.png',-1),90,90,90,90,cv2.BORDER_CONSTANT).astype(np.float32);on=(a[...,3]>127).astype(np.uint8)
    out=cv2.distanceTransform(1-on,cv2.DIST_L2,5);g=(out<e+14).astype(np.uint8);back=cv2.distanceTransform(g,cv2.DIST_L2,5)   # swell, then shrink: fills small gaps
    m=np.maximum(255*ss(13.2,14.8,back),a[...,3])
    t=a[...,3:]/255;o=np.dstack([a[...,:3]*t+np.float32([0xe8,0xf6,0xff])*(1-t),m]).clip(0,255).astype(np.uint8);y,x=np.where(m>4);o=o[y.min():y.max()+1,x.min():x.max()+1];cv2.imwrite(f'{s}.png',o);h=round(w*o.shape[0]/o.shape[1]);Image.fromarray(o[...,[2,1,0,3]]).resize((w,h),3).save(f'../site/i/logo-{s}.webp',quality=90,method=6);print(s,o.shape,w,h)
