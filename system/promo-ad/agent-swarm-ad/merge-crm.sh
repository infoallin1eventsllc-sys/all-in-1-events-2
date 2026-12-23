#!/bin/bash
# 23 Dec 2026: bedroom clip + talking clip + two screens + Agent CRM ad (1080 frames) + cursor ending, 9:16, 40.4 s.
# use: merge-crm.sh <clip1.mp4> <clip2.mp4> <ai-line.wav> <screens frames dir> <crm frames dir> <ending frames dir> <crm ad with its sound.mp4> <sfx dir> <out.mp4>
# The CRM sound starts at 13.0 s, as the screens wake; Sarah's "Good morning, Dominic" goes in the gap at AIAT (clip 2: 2.8 to 3.6 s "Good morning, Meridian", 6.1 to 7.1 s "Pull up the swarm ad").
set -e
A=$1;B=$2;AI=$3;S=$4;F=$5;E=$6;AD=$7;SFX=$8;OUT=$9;AIAT=${AIAT:-9150}
UP="fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB"
ffmpeg -nostdin -v error -y -i $A -i $B -framerate 30 -i $S/f%04d.jpg -framerate 30 -i $F/f%04d.jpg -framerate 30 -i $E/f%04d.jpg -i $AD -i $AI -i $SFX/shine.wav -i $SFX/hit.wav -filter_complex "
[0:v]trim=0:5,setpts=PTS-STARTPTS,$UP[a];[1:v]trim=0:8,setpts=PTS-STARTPTS,$UP[b];[2:v]setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[c];
[a][b][c]concat=n=3:v=1:a=0,fps=30,settb=AVTB[h];
[3:v]trim=start=2.1:end=21.2,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[d];[4:v]setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[e];
[h][d]xfade=transition=fade:duration=0.2:offset=15.1,format=yuv420p,settb=AVTB[hd];[hd][e]xfade=transition=fade:duration=0.4:offset=33.8,format=yuv420p[v];
[0:a]atrim=0:5,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=9dB,afade=t=in:d=0.3[a1];
[1:a]atrim=0:8,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=${MANDB:-7.5}dB,afade=t=out:st=7.7:d=0.3[a2];
[a1][a2]acrossfade=d=0.02,apad=whole_dur=40.4[room];
[6:a]aresample=48000,aformat=channel_layouts=stereo,volume=${AIDB:-5}dB,highpass=f=140,aecho=0.9:0.5:28|46:0.16|0.09,adelay=$AIAT|$AIAT[ai];
[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=13000|13000[ad];
[7:a]aresample=48000,aformat=channel_layouts=stereo,volume=-9dB,adelay=13000|13000[sh];[8:a]aresample=48000,aformat=channel_layouts=stereo,volume=-11dB,adelay=12950|12950[ht];
[room][ai][ad][sh][ht]amix=inputs=5:normalize=0:duration=first,volume=${MASTER:-1.0}dB,alimiter=limit=0.84:level=0[au]" -map "[v]" -map "[au]" -t 40.4 \
 -c:v libx264 -profile:v high -level 4.1 -preset medium -crf ${CRF:-19} -maxrate ${MAXRATE:-6500k} -bufsize 13000k -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $OUT
echo built $OUT
