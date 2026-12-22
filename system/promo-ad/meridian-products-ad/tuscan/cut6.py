import cv2,numpy as np
from PIL import Image
t=cv2.imread('img4/301103148.jpg')[902:1190,516:2297].astype(np.float32);h=int(560);t=cv2.resize(t,(1480,h),interpolation=cv2.INTER_CUBIC)
g=t/255;g=np.clip((g-.52)*1.35+.5,0,1);wood=np.array([.30,.50,.74],np.float32);g=np.clip(g*wood*1.02,0,1)   # old walnut
rs=np.random.RandomState(4);edge=int((1141-902)/288*h)
for y in (92,214,352):                      # boards
    w=np.cumsum(rs.randn(1480))*.12;w-=np.linspace(0,w[-1],1480)
    for x in range(1480):
        yy=int(y+w[x]);g[yy-1:yy+3,x]*=.28;g[yy+3:yy+6,x]=np.clip(g[yy+3:yy+6,x]*1.25,0,1);g[yy-9:yy-1,x]*=np.linspace(1,.7,8)[:,None]
g[edge-3:edge]=np.clip(g[edge-3:edge]*1.4,0,1);g[edge:]*=.55
Image.fromarray(cv2.cvtColor((g*255).astype(np.uint8),cv2.COLOR_BGR2RGB)).save('sky/cut/table.webp',quality=92)
