#!/usr/bin/env python3
# music bed + Meridian's own synthesised effects at the page's cue times + "Meridian Interface" voice on the logo
import json,subprocess,sys,os
W=os.path.dirname(os.path.abspath(__file__));cues=json.load(open(sys.argv[1]));SFX=sys.argv[2];VOICE=sys.argv[3];out=sys.argv[4]
CUT=23.1;TOT=28.9
cues+= [[CUT+0.05,'whoosh',-9],[CUT+0.5,'shine',-8]]
inp=['-i',os.path.join(W,'music.wav')];parts=[f'[0:a]volume=-4.5dB,atrim=0:{TOT},afade=t=in:st=0:d=4.5,afade=t=out:st=23.3:d=5.6,aformat=sample_rates=48000:channel_layouts=stereo[m]'];lab=['[m]']
for t,name,g in cues:
    p=os.path.join(SFX,name+'.wav')
    if not os.path.exists(p):print('missing',name);continue
    inp+=['-i',p];n=len(lab);ms=int(t*1000);parts.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{n}]');lab.append(f'[s{n}]')
inp+=['-i',VOICE];n=len(lab);ms=int((CUT+0.47)*1000);parts.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1dB,adelay={ms}|{ms}[s{n}]');lab.append(f'[s{n}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=first,alimiter=limit=0.9,afade=t=out:st={TOT-0.35}:d=0.35[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',len(lab)-1)
