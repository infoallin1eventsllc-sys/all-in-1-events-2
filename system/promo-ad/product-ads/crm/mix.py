#!/usr/bin/env python3
# Sarah's voiceover + a licensed song picked for the ad (never the old Meridian score) + our own effects.
# use: mix.py <voice.mp3> <song.wav> <sfx dir> <ending cues.json> <out.wav>   env MOFF = seconds into the song to start
import subprocess,sys,json,os
VO,MUS,SFX,ECUES,out=sys.argv[1:6]
CUT=20.8;TOT=CUT+float(os.environ.get('END','5.8'));MOFF=float(os.environ.get('MOFF','0.6'));UP=22.4   # Sarah finishes about 22.6 s; the song lifts under the ending
W=lambda t:t*4.5/3.1
cues=[[W(.55+i*.42),'pop',-10] for i in range(5)]+[[4.45,'whoosh',-12],[5.9,'count',-14],[8.6,'whoosh',-12],[10.6,'pop',-10]]
cues+=[[11.0+k*.22,'tick',-20] for k in range(7)]+[[13.9,'pop',-6],[14.0,'shine',-9],[17.6,'whoosh',-13],[CUT+.05,'whoosh',-11]]
cues+=[[CUT+t,n,{'pop':-9,'shine':-10,'type':-17,'whoosh':-13,'hit':-8,'riser':-17,'shutter':-15,'flash':-13,'firework':-10,'crowd':-4}.get(n,-12)] for t,n in json.load(open(ECUES))]
# song: looped once (Fluid Data is a 26.3 s loop), levelled to -24 LUFS so it sits under the voice, lifted after Sarah, long soft fade
inp=['-stream_loop','1','-i',MUS,'-i',VO]
parts=[f"[0:a]atrim={MOFF}:{MOFF+TOT},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-24:TP=-3:LRA=11,"
       f"volume='if(lt(t,{UP}),1,if(lt(t,{UP+1.2}),1+0.78*(t-{UP})/1.2,1.78))':eval=frame,afade=t=out:st={TOT-2.6}:d=2.4:curve=hsin[m]",
       "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.5dB[v]"];lab=['[m]','[v]']
for t,n,g in cues:
    inp+=['-i',f'{SFX}/{n}.wav'];i=len(lab);ms=int(t*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.25}:d=0.25[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',len(lab))
