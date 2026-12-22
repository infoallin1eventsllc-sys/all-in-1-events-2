import cv2,numpy as np
K=np.ones((3,3),np.uint8)
def white(n,out,box=None,mask0=None,keep=1,maxw=1000):
    a=cv2.imread(f'img4/{n}.jpg')
    if box is not None:
        h,w=a.shape[:2];x0,y0,x1,y1=[int(v) for v in (box[0]*w,box[1]*h,box[2]*w,box[3]*h)];a=a[y0:y1,x0:x1]
    hsv=cv2.cvtColor(a,cv2.COLOR_BGR2HSV);S,V=hsv[...,1].astype(int),hsv[...,2].astype(int)
    m=np.full(a.shape[:2],cv2.GC_PR_BGD,np.uint8)
    m[(S>45)|(V<130)]=cv2.GC_PR_FGD
    sure=((S>75)|(V<95)).astype(np.uint8);m[cv2.erode(sure,K,iterations=3)>0]=cv2.GC_FGD
    m[(V>247)&(S<8)]=cv2.GC_BGD
    b,f=np.zeros((1,65)),np.zeros((1,65));cv2.grabCut(a,m,None,b,f,4,cv2.GC_INIT_WITH_MASK)
    k=((m==1)|(m==3)).astype(np.uint8)
    n_,l,st,_=cv2.connectedComponentsWithStats(k);big=sorted(range(1,n_),key=lambda i:-st[i,4])[:keep];k=np.isin(l,big).astype(np.uint8)
    # fill small holes
    inv=1-k;n2,l2,s2,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,n2):
        if s2[i,4]<k.sum()*.004:k[l2==i]=1
    save(a,k,out,maxw)
def save(a,k,out,maxw=1000):
    k=cv2.erode(k,K,iterations=1);al=cv2.GaussianBlur(k.astype(np.float32),(0,0),1.1)
    ys,xs=np.where(k>0);y0,y1,x0,x1=ys.min()-3,ys.max()+4,xs.min()-3,xs.max()+4;y0=max(0,y0);x0=max(0,x0)
    # colour of the edge comes from inside, so no white line
    ins=cv2.erode(k,K,iterations=3);col=a.astype(np.float32);w=ins.astype(np.float32);
    bl=cv2.GaussianBlur(col*w[...,None],(0,0),4)/np.maximum(cv2.GaussianBlur(w,(0,0),4),1e-3)[...,None]
    edge=(1-ins)[...,None];col=np.where(edge>0,np.minimum(col,bl*1.12),col)
    o=np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8)[y0:y1,x0:x1]
    if o.shape[1]>maxw:o=cv2.resize(o,None,fx=maxw/o.shape[1],fy=maxw/o.shape[1],interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'cut/{out}.png',o);print(out,o.shape)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor as P
    J=[('572556819','loaf'),('370744450','basket'),('526919475','crois1'),('750719508','crois2'),('589412597','crois3'),('338532962','slice'),('494774224','rolls'),('182372426','spread'),
     ('237169563','cup1',(0,.0,.29,1)),('237169563','cup2',(.27,0,.51,1)),('237169563','cup3',(.49,0,.755,1)),('237169563','cup4',(.735,0,1,1)),('604384187','oil',(0,0,.62,1)),('413504043','candle'),('309815962','loaves')]
    with P(4) as p:list(p.map(white,*zip(*[(j[0],j[1],j[2] if len(j)>2 else None) for j in J])))
