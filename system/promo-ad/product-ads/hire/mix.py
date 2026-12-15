#!/usr/bin/env python3
# Hiring ad sound: Sarah's voiceover + a licensed song picked for the ad (never the old Meridian score) + our own effects.
# use: mix.py <voice.mp3> <song.wav> <sfx dir> <body cues.json> <ending cues.json> <out.wav>
# env: CUT (seconds of ad body before the ending, default 22.6), END (ending seconds), MOFF (seconds into the song to start),
#      UP (when the song lifts: just after Sarah's last word, default 24.4)
# body cues come from the room itself ([t, sound, gain dB], written by hire/render.cjs), so every sound sits on its motion.
import subprocess,sys,json,os
VO,MUS,SFX,BCUES,ECUES,out=sys.argv[1:7]
CUT=float(os.environ.get('CUT','22.6'));TOT=CUT+float(os.environ.get('END','6.6'));MOFF=float(os.environ.get('MOFF','0'));UP=float(os.environ.get('UP','24.4'))
cues=[[t,n,g] for t,n,g in json.load(open(BCUES)) if t<CUT]+[[CUT+.05,'whoosh',-11]]
cues+=[[CUT+t,n,{'pop':-9,'shine':-10,'type':-17,'whoosh':-13,'hit':-8,'riser':-17,'shutter':-15,'flash':-13,'firework':-10,'crowd':-4}.get(n,-12)] for t,n in json.load(open(ECUES))]
inp=['-stream_loop','3','-i',MUS,'-i',VO]
parts=[f"[0:a]atrim={MOFF}:{MOFF+TOT},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-24:TP=-3:LRA=11,"
       f"volume='if(lt(t,{UP}),1,if(lt(t,{UP+1.2}),1+0.78*(t-{UP})/1.2,1.78))':eval=frame,afade=t=in:st=0:d=0.25,afade=t=out:st={TOT-2.6}:d=2.4:curve=hsin[m]",
       "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.5dB[v]"];lab=['[m]','[v]']
for t,n,g in cues:
    f=f'{SFX}/{n}.wav'
    if not os.path.exists(f):continue
    inp+=['-i',f];i=len(lab);ms=int(t*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.25}:d=0.25[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',len(lab))
