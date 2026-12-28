# The Liquid Blob logo ad as the 5.8 s ending of a longer ad: from the drops melting together to the held logo and website.
# Higgsfield's frames 100 to 243 play one for one at 30 fps (a quarter faster, no invented frames); "Video ads" / "Live cards" are taken out,
# because the ad has just shown them; the held logo drifts in by 3%. in: s/ (site.py), out: liqend/f%04d.jpg
import numpy as np, sys
from PIL import Image, ImageFilter
BG=np.array([251,247,241]); N=186
for k in range(N):
    if k%8!=int(sys.argv[1]): continue
    i=min(243,100+k); a=np.asarray(Image.open(f's/{i:03d}.png').convert('RGB')).copy()
    if i<=160:
        y=1000 if i<=151 else 1145
        r=a[y:1340].astype(int); mx=r.max(2); ch=mx-r.min(2)
        m=(mx<236)&(ch<26)
        m=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(13)))>0
        m&=~((ch>45)&(mx>90))
        r[m]=BG; a[y:1340]=r.astype('uint8')
    im=Image.fromarray(a); t=k/30; p=max(0,min(1,(t-2.7)/3.4)); z=1+.03*(p*p*(3-2*p))
    if z>1:
        w,h=1080/z,1920/z; cx,cy=540,800; im=im.resize((1080,1920),Image.BICUBIC,box=(cx-cx/z,cy-cy/z,cx-cx/z+w,cy-cy/z+h))
    im.save(f'liqend/f{k:04d}.jpg',quality=95,subsampling=0)
