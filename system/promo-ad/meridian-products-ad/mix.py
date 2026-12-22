#!/usr/bin/env python3
# Sound for the Meridian products ad: Sarah's voice lines + light effects, NO music (the song is Otis's pick, after he chooses a version).
# use: END=<ending seconds> [BRAND_AT=0.9] mix.py <vo dir> <tl.json> <body cues.json> <ending cues.json> <sfx dir> <out.wav>
# The line times come from the ad itself (tl.json, written by render.cjs). The brand line lands on the logo in the ending.
import subprocess,sys,json,os
VO,TLF,BCUES,ECUES,SFX,out=sys.argv[1:7]
tl=json.load(open(TLF));CUT=tl['cut'];TOT=CUT+float(os.environ.get('END','7.4'))
lines=[(t,f) for t,f in tl['lines']]+[(CUT+float(os.environ.get('BRAND_AT','0.9')),os.environ.get('BRAND','brand')+'.mp3')]   # BRAND=brand_calm: the slower read of the last line
# A silent bed as long as the ad goes in first. Without it the mix began at the first word and dropped the 0.25 s of
# silence before it, so every word and effect came a quarter second early (found 21 Dec 2026).
if os.environ.get('CLOSE'):   # CLOSE=<file> [CLOSE_AT=<second>]: the last scene and the ending spoken as ONE recording, in place of <x>_all.mp3 and the brand line
    lines=lines[:-2]+[(float(os.environ.get('CLOSE_AT',lines[-2][0])),os.environ['CLOSE'])]
inp=['-f','lavfi','-t',str(TOT),'-i','anullsrc=r=48000:cl=stereo'];parts=[];lab=['[0:a]']
for t,f in lines:
    i=len(lab);inp+=['-i',f'{VO}/{f}'];ms=int(t*1000)
    parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,adelay={ms}|{ms}[v{i}]');lab.append(f'[v{i}]')
nv=len(lab)-1
cues=[[t,n,g] for t,n,g in json.load(open(BCUES)) if t<CUT]+[[CUT+.05,'whoosh',-20]]
EG={'pop':-18,'shine':-18,'type':-26,'whoosh':-22,'hit':-16,'riser':-26,'shutter':-24,'flash':-22,'firework':-19,'crowd':-14}
cues+=[[CUT+c[0],c[1],EG.get(c[1],-21)] for c in json.load(open(ECUES))]
for t,n,g in cues:
    f=f'{SFX}/{n}.wav'
    if not os.path.exists(f):continue
    i=len(lab);inp+=['-i',f];ms=int(max(0,t)*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,apad,atrim=0:{TOT},alimiter=limit=0.84,afade=t=out:st={TOT-0.3}:d=0.3[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True)
print('mixed',nv,'voice lines,',len(lab)-1-nv,'effects,',round(TOT,2),'s')
