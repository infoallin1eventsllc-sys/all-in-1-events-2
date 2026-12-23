#!/bin/bash
# join.sh <Dominic 13 s.mp4 from pan.py> <s3 frames dir> <crm frames dir> <ending frames dir> <approved 9:16 ad, for its sound> <out.mp4>
# Same timeline as merge-crm.sh (13.0 screens, 15.1 CRM, 33.8 ending, 40.4 s); the sound is the approved mix, copied untouched.
set -e
T="setsar=1,format=yuv420p,settb=AVTB"
ffmpeg -nostdin -v error -y -i $1 -framerate 30 -i $2/f%04d.jpg -framerate 30 -i $3/f%04d.jpg -framerate 30 -i $4/f%04d.jpg -i $5 -filter_complex "
[0:v]setpts=PTS-STARTPTS,fps=30,$T[a];[1:v]setpts=PTS-STARTPTS,$T[c];[a][c]concat=n=2:v=1:a=0,fps=30,settb=AVTB[h];
[2:v]trim=start=2.1:end=21.2,setpts=PTS-STARTPTS,$T[d];[3:v]setpts=PTS-STARTPTS,$T[e];
[h][d]xfade=transition=fade:duration=0.2:offset=15.1,format=yuv420p,settb=AVTB[hd];[hd][e]xfade=transition=fade:duration=0.4:offset=33.8,format=yuv420p[v]" \
 -map "[v]" -map 4:a -c:a copy -t 40.4 -c:v libx264 -profile:v high -level 4.1 -preset medium -crf ${CRF:-18} -maxrate ${MAXRATE:-6500k} -bufsize 13000k -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -movflags +faststart $6
echo built $6
