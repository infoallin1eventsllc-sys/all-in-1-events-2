# One ending as a sample clip to show Otis: its frames, its own sound effects and Sarah's brand line, no music.
# use: sample.py <style> <frames dir from render.cjs ... all> <out.mp4>   (-18 LUFS, peaks under -2 dB)
import subprocess,sys,json,re
import os
st,fr,out=sys.argv[1:4];R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../..'))
SFX=R+'/.claude/skills/meridian-prospect-samples/assets/sfx';VO=R+'/system/promo-ad/meridian-products-ad/vo/brand.mp3';T=6.6
EG={'pop':-18,'shine':-18,'type':-26,'whoosh':-22,'hit':-16,'riser':-26}
inp=['-f','lavfi','-t',str(T),'-i','anullsrc=r=48000:cl=stereo','-i',VO];parts=['[1:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,adelay=2300|2300[v]'];lab=['[0:a]','[v]']
for t,n in json.load(open(fr+'/cues.json')):
    i=len(lab);inp+=['-i',f'{SFX}/{n}.wav'];ms=int(t*1000);parts.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={EG.get(n,-21)}dB,adelay={ms}|{ms}[s{i}]');lab.append(f'[s{i}]')
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,apad,atrim=0:{T},afade=t=out:st={T-0.3}:d=0.3[a]')
w=out[:-4]+'.wav';subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','[a]','-t',str(T),'-ar','48000','-c:a','pcm_s16le',w],check=True)
m=subprocess.run(['ffmpeg','-nostdin','-i',w,'-af','loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr
l=float(re.search(r'Input Integrated:\s+(-?[\d.]+)',m)[1]);p=float(re.search(r'Input True Peak:\s+([-+]?[\d.]+)',m)[1]);g=round(min(-18-l,-2-p),2)   # a short clip of voice and effects: -18 LUFS, peaks kept under -2 dB
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-framerate','30','-i',fr+'/f%04d.jpg','-i',w,'-vf','fade=t=in:d=0.35,format=yuv420p','-af',f'volume={g}dB','-t',str(T),'-c:v','libx264','-profile:v','high','-level','4.1','-preset','slow','-crf','20','-maxrate','4200k','-bufsize','8400k','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','30','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],check=True)
print(st,'gain',g,'from',l,'LUFS peak',p)
