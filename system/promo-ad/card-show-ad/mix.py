#!/usr/bin/env python3
"""Song + effects for the digital card ad (no voice yet). use: mix.py <clip frames folder with tl.json, cues.json> <ending cues.json> <sfx dir> <song.wav> <song second that lands on the reveal> <out.wav> [swell]
The file opens on the cover for 0.5 s, so everything sits 0.5 s later than in the ad's own clock. swell: a song with no quiet part is held back
(softer, and only its low half) until the reveal, then opens up on it.
lift: a song whose quiet intro is too quiet for a phone is raised before the reveal. Set to -16 LUFS, peaks kept under -1.5 dB, one smooth fade at the end."""
import sys,json,subprocess,numpy as np
av=[a for a in sys.argv[1:] if a not in('swell','lift')];FR,EC,SFX,SONG,AT,OUT=av;swell='swell' in sys.argv;lift='lift' in sys.argv;r=48000;AT=float(AT)
tl=json.load(open(FR+'/tl.json'));C=.5;END=5.8;T=C+tl['cut']+END;N=int(T*r);R=C+tl['card']
def rd(p,af='anull'):
    return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-af',af,'-ac','2','-ar',str(r),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def cut(x):
    s=int((AT-R)*r);o=np.zeros((N,2));a=max(0,-s);y=x[max(0,s):max(0,s)+N-a];o[a:a+len(y)]=y;return o
t=np.arange(N)/r;song=cut(rd(SONG))
if swell:
    low=cut(rd(SONG,'lowpass=f=420,lowpass=f=420'));k=(np.clip((t-R+.02)/.04,0,1))[:,None];song=low*(1-k)*1.15*(.55+.45*np.clip(t/R,0,1))[:,None]+song*k
if lift: song=song*(10**(np.interp(t,[0,R-1.6,R-.2],[11,8,0])/20))[:,None]
fx=np.zeros((N,2));G={'pop':-20,'shine':-20,'whoosh':-22,'hit':-14,'riser':-24}
cues=[(C+a,n,g) for a,n,g in json.load(open(FR+'/cues.json')) if a<tl['cut']]+[(C+tl['cut']+.05,'whoosh',-20)]+[(C+tl['cut']+a,n,G.get(n,-20)) for a,n in json.load(open(EC))]
for a,n,g in cues:
    y=rd(f'{SFX}/{n}.wav')*10**(g/20);i=int(a*r);y=y[:N-i];fx[i:i+len(y)]+=y
def lufs(x):
    p=subprocess.run(['ffmpeg','-nostdin','-f','f32le','-ar',str(r),'-ac','2','-i','-','-af','loudnorm=print_format=summary','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode()
    g=lambda k:float([l for l in p.split('\n') if k in l][0].split(':')[1].split()[0]);return g('Input Integrated'),g('Input True Peak')
l,_=lufs(song);song*=10**((-18-l)/20)
fs=T-3.3;fade=np.where(t<fs,1,np.where(t<T-.12,.5+.5*np.cos(np.pi*np.clip((t-fs)/(T-.12-fs),0,1)),0))**1.4;m=(song*np.minimum(1,t/.2)[:,None]+fx*1.4)*fade[:,None]
l,p=lufs(m);g=min(-16-l,1.8-p);m*=10**(g/20)                 # hard drum hits may be rounded off by about 3 dB at most, never cut flat
if p+g>-1.6: m=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-f','f32le','-ar',str(r),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=0.8:attack=4:release=90:level=0:latency=1,aresample=48000','-f','f32le','-'],input=m.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)[:N];m=np.vstack([m,np.zeros((N-len(m),2))])
l,p=lufs(m);b=[20*np.log10(np.sqrt((m[int((T-3+q*.25)*r):int((T-2.75+q*.25)*r)]**2).mean())+1e-6) for q in range(12)]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(r),'-ac','2','-i','-','-c:a','pcm_s24le',OUT],input=m.astype(np.float32).tobytes(),check=True)
print(OUT.split('/')[-1],round(T,2),'s',l,'LUFS peak',p,'| last 3 s',[int(q) for q in b]);
assert p<=-1,'peak too high'
