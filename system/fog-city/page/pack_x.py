"""The sharper set of film pictures for big screens (1920 x 1080), packed in the same order as the others."""
import json,glob,os
from concurrent.futures import ProcessPoolExecutor as P
from pack import enc,matte
if __name__=='__main__':
    m=json.load(open('meta.json'));n=29
    with P(4) as p:
        z=list(p.map(enc,[('x',i,48) for i in m['o']],chunksize=8))
        for k in range(0,len(z),n):open(f'site/f/x{k//n}.webp','wb').write(b''.join(z[k:k+n]))
        t=list(p.map(matte,[('x',i) for i in range(11)]));open('site/f/xm.webp','wb').write(b''.join(a[0] for a in t))
    m['x']={'s':[len(a) for a in z],'m':[len(a[0]) for a in t],'c':[round(a[1],4) for a in t]};json.dump(m,open('meta.json','w'),separators=(',',':'));print(sum(map(len,z))/1e6,sum(m['x']['m'])/1e6,m['x']['c'])
