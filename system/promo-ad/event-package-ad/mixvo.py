#!/usr/bin/env python3
# Voice version of the event package ad: Sarah's lines + our own effects, NO music (Otis, 16 Dec: "With no music, I'll put my own music on it").
# use: mixvo.py <vo dir> <theme: sunset|sunsetb|nye|game|love> <tl.json>   (sunsetb = the second opening, "Great event. Empty seats?") <body cues.json> <ending cues.json> <sfx dir> <out.wav>
# Each line starts just after its scene starts (scene times come from the ad itself, tl.json). "Meridian Interface." lands on the logo.
import subprocess,sys,json,os
VO,TH,TLF,BCUES,ECUES,SFX,out=sys.argv[1:8]
tl=json.load(open(TLF));CUT=tl['cut'];TOT=CUT+float(os.environ.get('END','7.4'))
TAKE={'sunset':'h_any_1','sunsetb':'h_anyb_1','nye':'h_nye_1','nyeb':'h_anyb_1','game':'h_game_1','love':'h_love_2'}[TH]
BRAND='brand_1.mp3' if os.path.exists(f'{VO}/brand_1.mp3') else 'brand.wav'   # brand_1: "Meridian Interface. Get your event package at meridianinterface.com."
BRAND=os.environ.get('BRAND',BRAND)
lines=[(0.2,TAKE+'.mp3'),(tl['web']+.15,'web_1.mp3'),(tl['ad']+.15,'ad_1.mp3'),(tl['card']+.15,'card_1.mp3'),(tl['fly']+.15,'fly_1.mp3'),(tl['all']+.15,'all_1.mp3'),(CUT+float(os.environ.get('BRAND_AT','0.9')),BRAND)]   # BRAND=<file> BRAND_AT=<seconds into the ending> (22 Dec 2026: the 'Call now and get a quote' line)
inp=[];parts=[];lab=[]
for t,f in lines:
    i=len(lab);inp+=['-i',f if '/' in f else f'{VO}/{f}'];ms=int(t*1000)
    parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-17:TP=-2:LRA=7,adelay={ms}|{ms}[v{i}]');lab.append(f'[v{i}]')
nv=len(lab)
cues=[[t,n,g-9] for t,n,g in json.load(open(BCUES)) if t<CUT]+[[CUT+.05,'whoosh',-20]]
cues+=[[CUT+t,n,{'pop':-18,'shine':-18,'type':-26,'whoosh':-22,'hit':-16,'riser':-26,'shutter':-24,'flash':-22,'firework':-19,'crowd':-14}.get(n,-21)] for t,n in json.load(open(ECUES))]
for t,n,g in cues:
    f=f'{SFX}/{n}.wav'
    if not os.path.exists(f):continue
    i=len(lab);inp+=['-i',f];ms=int(t*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,apad,atrim=0:{TOT},alimiter=limit=0.84,afade=t=out:st={TOT-0.3}:d=0.3[a]')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(TOT),'-ar','48000','-c:a','pcm_s16le',out],check=True);print('mixed',TH,nv,'voice lines,',len(lab)-nv,'effects,',round(TOT,2),'s')
