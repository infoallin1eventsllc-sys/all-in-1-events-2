# Higgsfield's own video at full size with one change: "Webtites" -> "Websites" (frames 19 to 54)
import numpy as np, sys, shutil
from PIL import Image
for i in range(1,244):
    if i%4!=int(sys.argv[1]): continue
    if not 19<=i<=54: shutil.copy(f'f/{i:03d}.png',f'n/{i:03d}.png'); continue
    o=np.asarray(Image.open(f'f/{i:03d}.png').convert('RGB')); a=o.copy()
    y0,y1=1190,1530
    a[y0:y1,982:1420]=o[y0:y1,966:1404]
    r0=1396 if i==54 else y0
    a[r0:y1,901:998]=[251,247,241]; a[r0:y1,902:998]=o[r0:y1,1211:1307]
    if i==54: a[1190:1392,976:1004]=[251,247,241]
    Image.fromarray(a).save(f'n/{i:03d}.png')
