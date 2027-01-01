import cv2,numpy as np,glob,os
from PIL import Image
from concurrent.futures import ProcessPoolExecutor as P
from post import neon
def one(f):
    s,i=f.split('/')[-2:];i=i[:-4];o=f'site/f/{s}-{i}.webp'
    if s=='neon':Image.fromarray(neon(f)[...,::-1]).save(o,quality=84,method=5)
    else:
        a=cv2.imread(f,-1).astype(np.float32);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))/w;t=np.clip(e/.085,0,1);a[...,3]*=t*t*(3-2*t);Image.fromarray(a[...,[2,1,0,3]].clip(0,255).astype(np.uint8)).save(o,quality=84,method=5)
    return os.path.getsize(o)
if __name__=='__main__':
    L=sorted(glob.glob('r3/*/*.png'))
    with P(4) as p:print(len(L),sum(p.map(one,L))/1e6)
