import cv2,numpy as np,glob,os
from PIL import Image
os.makedirs('sky/cut',exist_ok=True)
o=cv2.imread('cut/danish.png',-1);o[int(.955*o.shape[0]):,:,3]=0;n,l,st,_=cv2.connectedComponentsWithStats((o[...,3]>60).astype(np.uint8));o[...,3]=np.where(l==1+np.argmax(st[1:,4]),o[...,3],0);cv2.imwrite('cut/danish.png',o)
t=cv2.imread('img4/301103148.jpg');h=cv2.cvtColor(t,cv2.COLOR_BGR2HSV);k=(h[...,1]>30);ys,xs=np.where(k);print(t.shape,ys.min(),ys.max(),xs.min(),xs.max())
row=[(y,np.where(k[y])[0].min(),np.where(k[y])[0].max()) for y in range(ys.min(),ys.max(),20)];print(row)
cv2.imwrite('tb.jpg',t[ys.min():ys.max(),xs.min():xs.max()][:, :1400])
for f in glob.glob('cut/*.png'):Image.open(f).save('sky/cut/'+os.path.basename(f)[:-4]+'.webp',quality=93)
Image.open('sky/landmask.png').save('sky/cut/landmask.png')
