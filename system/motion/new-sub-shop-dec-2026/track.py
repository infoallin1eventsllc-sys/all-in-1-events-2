# find the phone in every frame: rigid scale + move, from the frame where it is clearest, both ways
import cv2,numpy as np,json
F={i:cv2.imread(f'ph/{i:03d}.png') for i in range(1,102)}
g=lambda i:cv2.cvtColor(F[i],cv2.COLOR_BGR2GRAY)
A=52;a=g(A)
# phone outer box in the anchor, refined below by eye on phz.png (frame 50)
cv2.imwrite('anchor.png',F[A][380:1080,1000:1500])
sift=cv2.SIFT_create(4000,contrastThreshold=.01);
def box(i):return None
m0=np.zeros_like(a);m0[430:1040,1165:1440]=255
ka,da=sift.detectAndCompute(a,m0);bf=cv2.BFMatcher()
out={}
for i in range(1,102):
    k,d=sift.detectAndCompute(g(i),None);mt=[x for x,y in bf.knnMatch(da,d,k=2) if x.distance<.8*y.distance]
    if len(mt)<6:out[i]=(0,None);continue
    s=np.float32([ka[x.queryIdx].pt for x in mt]);t=np.float32([k[x.trainIdx].pt for x in mt])
    M,inl=cv2.estimateAffinePartial2D(s,t,ransacReprojThreshold=2.5,maxIters=5000);n=int(inl.sum()) if inl is not None else 0
    out[i]=(n,M.tolist() if M is not None else None)
    if M is not None and (i%6==0 or n<25):print(i,n,'scale %.3f rot %.2f at %.0f,%.0f'%(np.hypot(M[0,0],M[1,0]),np.degrees(np.arctan2(M[1,0],M[0,0])),*(M@np.array([1300,740,1.]))))
json.dump(out,open('track.json','w'))
