# Otis's working version: Higgsfield's video, spelling corrected, meridianinterface.com under the name. No phone, no button.
# The whole picture sits 188 px (of 2560) higher so the website clears the Reels and TikTok caption area.
import numpy as np, sys
from PIL import Image
UP=188; T=Image.open('site.png').convert('RGBA')
for i in range(1,244):
    if i%4!=int(sys.argv[1]): continue
    a=np.asarray(Image.open(f'n/{i:03d}.png').convert('RGB'))
    b=np.concatenate([a[UP:],a[-UP:][::-1]]); im=Image.fromarray(b)
    x=max(0,min(1,(i-166)/12)); e=1-(1-x)**3
    if e>0:
        t=T.copy(); t.putalpha(T.getchannel('A').point(lambda v:int(v*e)))
        im.paste(t,(0,1572+round(34*(1-e))),t)
    im.resize((1080,1920),Image.LANCZOS).save(f's/{i:03d}.png')
