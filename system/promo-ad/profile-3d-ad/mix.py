#!/usr/bin/env python3
"""mix.py <frames dir with tl.json, cues.json> <sfx dir> <song.wav> <second of the song that lands as the parts burst out> <out.wav>   song + effects, -16 LUFS, soft end"""
import sys,json,subprocess,numpy as np
F,SFX,SONG,AT,OUT=sys.argv[1:6];r=48000;tl=json.load(open(F+'/tl.json'));C=.5;T=C+tl['dur'];N=int(T*r)  # C: the cover the file opens on
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','2','-ar',str(r),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
s=int((float(AT)-tl['out']-C)*r);m=rd(SONG)[s:s+N].copy();t=np.arange(N)/r
def lufs(x):
    p=subprocess.run(['ffmpeg','-nostdin','-f','f32le','-ar',str(r),'-ac','2','-i','-','-af','loudnorm=print_format=summary','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode()
    g=lambda k:float([l for l in p.split('\n') if k in l][0].split(':')[1].split()[0]);return g('Input Integrated'),g('Input True Peak')
m*=10**((-18-lufs(m)[0])/20);m*=np.minimum(1,t/.15)[:,None]
for a,n,g in json.load(open(F+'/cues.json')):
    y=rd(f'{SFX}/{n}.wav')*10**(g/20)*1.4;i=max(0,int((C+a)*r));y=y[:N-i];m[i:i+len(y)]+=y
fs=T-1.9;m*=(np.where(t<fs,1,.5+.5*np.cos(np.pi*np.clip((t-fs)/(T-.08-fs),0,1)))**1.4)[:,None]
l,p=lufs(m);g=min(-16-l,1.8-p);m*=10**(g/20)
m=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-f','f32le','-ar',str(r),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=0.8:attack=4:release=90:level=0:latency=1,aresample=48000','-f','f32le','-'],input=m.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).reshape(-1,2)[:N]
l,p=lufs(m);subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(r),'-ac','2','-i','-','-c:a','pcm_s24le',OUT],input=m.astype(np.float32).tobytes(),check=True)
print(OUT.split('/')[-1],round(T,2),'s',l,'LUFS peak',p);assert p<=-1
