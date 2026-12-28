import numpy as np, sys
from PIL import Image
k=int(sys.argv[1])
for i in (range(1,184) if len(sys.argv)<3 else [54]):
    if i%4!=k: continue
    a=np.asarray(Image.open(f'f/{i:03d}.png').convert('RGB')).copy()
    if 19<=i<=54:
        y0,y1=1190,1530; o=a.copy()
        a[y0:y1,982:1420]=o[y0:y1,982-16:1420-16]      # "ites" moves right 16 px
        r0=1396 if i==54 else y0
        a[r0:y1,901:998]=[251,247,241]
        a[r0:y1,902:998]=o[r0:y1,1211:1307]             # the word's own s
        if i==54: a[1190:1392,976:1004]=[251,247,241]
    Image.fromarray(a).resize((1080,1920),Image.LANCZOS).save(f'g/{i:03d}.png')
