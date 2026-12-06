#!/usr/bin/env python3
# ad sound with a chosen song: mix2.py cues.json <sfx dir> <voice> <song> <start s> out.wav
# song levelled to -17 LUFS, fades in over 4.5 s, fades out over 5.6 s under the logo; effects and logo voice as in mix.py
import json,subprocess,sys,os
cues=json.load(open(sys.argv[1]));SFX=sys.argv[2];VOICE=sys.argv[3];SONG=sys.argv[4];START=sys.argv[5];out=sys.argv[6]
CUT=23.1;TOT=28.9
cues+= [[CUT+0.05,'whoosh',-9],[CUT+0.5,'shine',-8]]
inp=['-ss',START,'-t',str(TOT),'-i',SONG];parts=[f'[0:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-17:TP=-2:LRA=11,aresample=48000,afade=t=in:st=0:d=4.5,afade=t=out:st=23.3:d=5.6[m]'];lab=['[m]']
for t,name,g in cues:
    p=os.path.join(SFX,name+'.wav')
    if not os.path.exists(p):continue
    inp+=['-i',p];n=len(lab);ms=int(t*1000);parts.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{n}]');lab.append(f'[s{n}]')
inp+=['-i',VOICE];n=len(lab);ms=int((CUT+0.47)*1000);parts.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1dB,adelay={ms}|{ms}[s{n}]');lab.append(f'[s{n}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,alimiter=limit=0.9,atrim=0:{TOT},afade=t=out:st={TOT-0.35}:d=0.35[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',out)
