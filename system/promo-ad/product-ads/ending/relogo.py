#!/usr/bin/env python3
# Swaps the ending pictures of a finished ad for the clean-logo ones and leaves everything else: same length, same sound (copied, not re-encoded).
# use: relogo.py <finished master .mp4> <old ending frames> <new ending frames> <first new frame> <out.mp4> [crf 16] [maxrate]
# The ending is found by matching its old frames against the last seconds of the ad, so a cover at the start or any song version makes no difference.
import sys,subprocess as P,json,numpy as np,cv2,glob,os
src,old,new,first,out=sys.argv[1:6];first=int(first);crf=sys.argv[6] if len(sys.argv)>6 else '16'
j=json.loads(P.check_output(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=width,height,r_frame_rate,nb_read_packets','-of','json',src]))['streams'][0]
W,H,N=j['width'],j['height'],int(j['nb_read_packets']);assert j['r_frame_rate']=='30/1',j
sw,sh=W//6,H//6
def small(vf,a):
    b=P.check_output(['ffmpeg','-nostdin','-v','error']+a+['-vf',vf+f'scale={sw}:{sh}:flags=area','-f','rawvideo','-pix_fmt','bgr24','-']);return np.frombuffer(b,np.uint8).reshape(-1,sh,sw,3).astype(np.int16)
A=max(0,N-260);tail=small(f"select='gte(n,{A})',",['-i',src]) if A else small('',['-i',src])
import tempfile
tail=tail[-(N-A):]
nf=len(glob.glob(old+'/f*.jpg'));E=np.stack([cv2.resize(cv2.imread(f'{old}/f{i:04d}.jpg'),(sw,sh),interpolation=cv2.INTER_AREA) for i in range(nf)]).astype(np.int16)
best=min(((np.mean([np.abs(tail[s+k]-E[k]).mean() for k in range(20,min(nf,len(tail)-s),12)]),s) for s in range(0,len(tail)-120)),key=lambda x:x[0])
S=A+best[1];L=N-S;print(os.path.basename(src),f'{W}x{H} frames {N}, ending starts at frame {S} ({S/30:.2f} s), match error {best[0]:.2f}, ending frames used {L} of {nf}');assert best[0]<4 and L<=nf
a=S+first
flt=f"[0:v]trim=end_frame={a},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[b];[1:v]trim=start_frame={first}:end_frame={L},setpts=PTS-STARTPTS,scale={W}:{H}:out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p[e];[b][e]concat=n=2:v=1:a=0[v]"
mr=['-maxrate',sys.argv[7],'-bufsize','9000k'] if len(sys.argv)>7 else []
P.check_call(['ffmpeg','-nostdin','-v','error','-y','-i',src,'-framerate','30','-i',new+'/f%04d.jpg','-filter_complex',flt,'-map','[v]','-map','0:a','-c:a','copy','-c:v','libx264','-profile:v','high','-level','4.1','-preset','medium','-crf',crf]+mr+['-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','30','-movflags','+faststart',out])
n=int(P.check_output(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',out]).strip())
if n!=N:os.remove(out);sys.exit(f'FAILED: {n} frames, should be {N}')
