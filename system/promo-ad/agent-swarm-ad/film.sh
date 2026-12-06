#!/bin/bash
# Long film, 9:16: clip 1 (bedroom) + clip 2 (living room, he speaks) + shot 3 (screens wake, frames fr-s3) + swarm ad from 2.1 s + logo ending.
# usage: film.sh <ad 9:16 mp4 for the picture> <ad sound wav, starts when the screens wake> <out mp4>
set -e
cd "$(dirname "$0")"
AD=$1; ADS=$2; OUT=$3; SFX=${SFX:?}; XF=0.2
C1=5.0; C2=8.0; S3=2.3; T3=13.0   # T3 = when the screens wake = ad time 0
ffmpeg -nostdin -v error -y -i char/clip1.mp4 -i char/clip2.mp4 -framerate 30 -i fr-s3/f%04d.jpg -i "$AD" -i "$ADS" -i $SFX/shine.wav -i $SFX/hit.wav -filter_complex "
[0:v]fps=30,trim=0:$C1,setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB[v1];
[1:v]fps=30,trim=0:$C2,setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB[v2];
[2:v]trim=0:$S3,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[v3];
[3:v]fps=30,trim=start=2.1,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[v4];
[v1][v2][v3]concat=n=3:v=1:a=0,settb=AVTB[head];
[head][v4]xfade=transition=fade:duration=$XF:offset=15.1,format=yuv420p[v];
[0:a]atrim=0:$C1,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=9dB,afade=t=in:st=0:d=0.3[a1];
[1:a]atrim=0:$C2,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=9dB,afade=t=out:st=7.7:d=0.3[a2];
[a1][a2]concat=n=2:v=0:a=1,apad=whole_dur=41.9[room];
[4:a]aresample=48000,aformat=channel_layouts=stereo,adelay=13000|13000,apad=whole_dur=41.9[ads];
[5:a]aresample=48000,aformat=channel_layouts=stereo,volume=-7dB,adelay=13000|13000[sh];
[6:a]aresample=48000,aformat=channel_layouts=stereo,volume=-9dB,adelay=12950|12950[ht];
[room][ads][sh][ht]amix=inputs=4:normalize=0:duration=first,alimiter=limit=0.9,volume=-1.2dB[a]" \
 -map "[v]" -map "[a]" -t 41.9 -c:v libx264 -profile:v high -level 4.1 -preset slow -crf ${CRF:-26} -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo built "$OUT"
