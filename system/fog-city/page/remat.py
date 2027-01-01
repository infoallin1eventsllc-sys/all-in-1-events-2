import json,io,numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor as P
from pack import matte
if __name__=='__main__':
    M=json.load(open('meta.json'))
    with P(4) as p:
        for d in 'xwt':
            m=list(p.map(matte,[(d,i) for i in range(11)]));open(f'site/f/{d}m.webp','wb').write(b''.join(a[0] for a in m));M[d]['m']=[len(a[0]) for a in m];M[d]['c']=[round(a[1],4) for a in m]
            for i in(0,6):
                a=Image.open(io.BytesIO(m[i][0]));b=Image.new('RGBA',a.size,(255,255,255,255));b.paste(a,(0,0),a);c=int(m[i][1]*a.width);r=int(a.height*(.16 if d!='t' else .14));b.crop((c-r,int(a.height*.05),c+r,int(a.height*.85))).convert('RGB').resize((int(2*r*900/(a.height*.8)),900)).save(f'v/mm-{d}{i}.png')
    json.dump(M,open('meta.json','w'),separators=(',',':'))
