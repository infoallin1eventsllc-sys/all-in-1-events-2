import os,sys
exec(open('logos.py').read().split("for f,n in(('logo-color'")[0])
from PIL import Image
trim(R('../fog3/r4/puff-light/06.png'),'puff-l')
os.replace('l/puff.png','l/puff-d.png') if os.path.exists('l/puff.png') else None
trim(R('../fog3/r4/puff-o/06.png'),'puff-o')
ic=R(S+'icon.png').astype(np.float32);n=ic.shape[0];g=np.zeros((n+120,n+120),np.uint8);r=int(n*14/64)+46;cv2.rectangle(g,(r,0),(n+119-r,n+119),255,-1);cv2.rectangle(g,(0,r),(n+119,n+119-r),255,-1);[cv2.circle(g,(x,y),r,255,-1,cv2.LINE_AA) for x in(r,n+119-r) for y in(r,n+119-r)]
q=np.dstack([np.full(g.shape,v,np.float32) for v in(0xe8,0xf6,0xff)]+[g.astype(np.float32)]);a=ic[...,3:]/255;q[60:-60,60:-60,:3]=q[60:-60,60:-60,:3]*(1-a)+ic[...,:3]*a;trim(q,'patch')
D='../fog2/site/m';os.makedirs(D,exist_ok=True);t=0
for f in sorted(os.listdir('l')):
    if f in('puff.png',):continue
    im=Image.open('l/'+f);im.thumbnail((800,800),3);o=f'{D}/{f[:-4]}.webp';im.save(o,quality=86,method=6,alpha_quality=95);t+=os.path.getsize(o)
for f in sorted(os.listdir('b')):
    if f[:-4][-2:] not in('-s','-r') or f.startswith('cap'):continue
    im=Image.open('b/'+f);o=f'{D}/{f[:-4]}.webp'
    im.save(o,quality=84 if f[-5]=='s' else 80,method=6,alpha_quality=95);t+=os.path.getsize(o)
print(len(os.listdir(D)),t/1e6)
