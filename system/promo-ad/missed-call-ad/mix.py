#!/usr/bin/env python3
"""Voice + light effects for the missed call ad (no music: addmusic.sh lays the song under it).
use: SFX2=<sfx.py output> mix.py <vo/raw.mp3> <frames dir with tl.json, cues.json> <ending cues.json> <ending seconds> <out.wav>
Every line is a cut of one recording, so the voice stays the same from start to finish."""
import json,os,subprocess,sys,pathlib
raw,fr,ec,end,out=sys.argv[1:];tl=json.load(open(fr+'/tl.json'));C=tl['cut'];T=C+float(end)
SFX=pathlib.Path(__file__).resolve().parents[3]/'.claude/skills/meridian-prospect-samples/assets/sfx'
inp=['-f','lavfi','-t',str(T),'-i','anullsrc=r=48000:cl=stereo','-i',raw];p=[];lab=['[0:a]'];n=len(tl['lines'])
p.append('[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=7.2dB,asplit=%d%s'%(n,''.join(f'[r{i}]' for i in range(n))))
for i,(t,a,b) in enumerate(tl['lines']):
    ms=int(t*1000);p.append(f'[r{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.03}:d=0.03,adelay={ms}|{ms}[v{i}]');lab.append(f'[v{i}]')
EG={'pop':-18,'shine':-18,'whoosh':-22,'hit':-16,'riser':-26}
cues=json.load(open(fr+'/cues.json'))+[[C+.05,'whoosh',-20]]+[[C+c[0],c[1],EG.get(c[1],-21)] for c in json.load(open(ec))]
for t,k,g in cues:
    i=sum(x=='-i' for x in inp);inp+=['-i',str(next(p for p in (pathlib.Path(os.environ['SFX2'])/f'{k}.wav',SFX/f'{k}.wav') if p.exists()))];ms=int(max(0,t)*1000);p.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
p.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,apad,atrim=0:{T},alimiter=limit=0.84,afade=t=out:st={T-.3}:d=0.3[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(p),'-map','[a]','-t',str(T),'-ar','48000','-c:a','pcm_s16le',out],check=True)
L=tl['lines'];print('ok',n,'lines; gaps',[round(L[i+1][0]-(L[i][0]+L[i][2]-L[i][1]),2) for i in range(n-1)])
