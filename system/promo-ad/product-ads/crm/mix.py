#!/usr/bin/env python3
# Sarah's voiceover + Meridian's own score (landing on the logo) + Meridian's synthesised effects. No licensed music.
# use: mix.py <voice.mp3> <music.wav> <sfx dir> <out.wav>
import subprocess,sys
VO,MUS,SFX,out=sys.argv[1:5]
CUT=20.8;TOT=26.6;MOFF=23.1-CUT   # the score lands at 23.1 s; start it MOFF in so it lands on the cut
W=lambda t:t*4.5/3.1
cues=[[W(.55+i*.42),'pop',-10] for i in range(5)]+[[4.45,'whoosh',-12],[5.9,'count',-14],[8.6,'whoosh',-12],[10.6,'pop',-10]]
cues+=[[11.0+k*.22,'tick',-20] for k in range(7)]+[[13.9,'pop',-6],[14.0,'shine',-9],[17.6,'whoosh',-13],[CUT+.05,'whoosh',-10],[CUT+.5,'shine',-9]]
inp=['-i',MUS,'-i',VO];parts=[f"[0:a]atrim={MOFF}:{MOFF+TOT},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,volume='if(lt(t,{CUT-0.2}),0.224,0.501)':eval=frame[m]",
 "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.5dB[v]"];lab=['[m]','[v]']
for t,n,g in cues:
    inp+=['-i',f'{SFX}/{n}.wav'];i=len(lab);ms=int(t*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.6}:d=0.6[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',len(lab))
