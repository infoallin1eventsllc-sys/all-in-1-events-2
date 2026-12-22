#!/usr/bin/env python3
"""New colours for the ink footage (Otis, 21 Dec 2026: "different color patterns using the ink").
Takes the finished blue ink frames and repaints them: brightness picks the shade, and two or three inks drift across the
frame and mix where they meet. The billowing itself is untouched. Free, no new footage.
  inkcolors.py <ink frames folder> <out root> <name[,name]|all> (or, with the paper frames, red|blue|yellow|carbon) [part/parts] [frame,frame]    writes <out root>/ink-<name>/NNNN.jpg
Needs numpy and opencv-python-headless."""
import sys, os, glob, cv2, numpy as np
H=lambda s: np.array([int(s[i:i+2],16) for i in (1,3,5)],np.float32)[::-1]     # BGR
# water (the dark), inks (they mix left to right, slanted), light (the thin bright edges)
P={'sunset': ('#1c0716',['#d81e6e','#ff5a1f','#ffb02e'],'#ffe9c9'),
   'emerald':('#03140f',['#0a8f63','#17b890','#e6b030'],'#fbf3cf'),
   'violet': ('#10082a',['#5b2df5','#a02cf0','#ff3d9a'],'#ffe0f1'),
   'coral':  ('#061229',['#1a5cff','#2f8dff','#ff5b45'],'#ffe9e2'),
   'aqua':   ('#04161c',['#0aa5b8','#19c9a3','#c6f04a'],'#f4ffe0'),
   'rainbow':('#0b0a24',['#1f6bff','#9a35f0','#ff3f8e','#ff9a2e'],'#fff3e2')}
# the folded paper (LOOK=paper) in other colours, for the auto shop ad: writes paper-<name>
PAPER={'red':'#d2121f','blue':'#1257ea','yellow':'#ffc414','carbon':'#2b3038'}
def sheet(f,name):
    g=(f.astype(np.float32)@np.array([.114,.587,.299],np.float32))/131                # 1 = flat paper, folds go up and down
    c=H(PAPER[name]); lo=np.minimum(g,1)[...,None]**1.25; hi=np.clip(g-1,0,.5)[...,None]
    return np.clip(c*lo+(255-c)*hi*(.75 if name=='carbon' else .95),0,255).astype(np.uint8)
def field(w,h,t):
    y,x=np.mgrid[0:h,0:w].astype(np.float32); x/=w; y/=h
    m=.52*x+.42*y+.10*np.sin(5.2*y+3.1*x+t*.50)+.07*np.sin(8.3*x-4.4*y-t*.38)
    return np.clip((m-.12)/.76,0,1)
def paint(f,name,t):
    water,inks,light=P[name]; h,w=f.shape[:2]
    v=(f.astype(np.float32)@np.array([.42,.38,.20],np.float32))/255                 # how much ink is here
    v=np.clip((v-.10)/.72,0,1)
    m=cv2.resize(field(w//8,h//8,t),(w,h),interpolation=cv2.INTER_CUBIC)
    k=np.stack([H(c) for c in inks]); p=np.clip(m,0,1)*(len(k)-1); i=np.minimum(p.astype(int),len(k)-2); a=(p-i)[...,None]
    a=a*a*(3-2*a); ink=np.sqrt(k[i]**2*(1-a)+k[i+1]**2*a)                            # mixed like light, so no muddy grey
    lo=np.clip(v/.62,0,1)[...,None]; lo=lo**1.15; hi=np.clip((v-.62)/.38,0,1)[...,None]**1.3
    o=H(water)*(1-lo)+ink*lo; o=o*(1-.8*hi)+H(light)*.8*hi
    return np.clip(o,0,255).astype(np.uint8)
if __name__=='__main__':
    src,out,names=sys.argv[1:4]; part=sys.argv[4] if len(sys.argv)>4 else '0/1'; only=sys.argv[5].split(',') if len(sys.argv)>5 else None
    a,b=map(int,part.split('/')); cv2.setNumThreads(1); fs=sorted(glob.glob(src+'/*.jpg'))
    for n in (P if names=='all' else names.split(',')):
        d=f'{out}/{"paper" if n in PAPER else "ink"}-{n}'; os.makedirs(d,exist_ok=True)
        for j,p in enumerate(fs):
            s=os.path.basename(p)
            if j%b!=a or (only and s[:-4] not in only): continue
            cv2.imwrite(f'{d}/{s}',sheet(cv2.imread(p),n) if n in PAPER else paint(cv2.imread(p),n,j/30),[cv2.IMWRITE_JPEG_QUALITY,93])
