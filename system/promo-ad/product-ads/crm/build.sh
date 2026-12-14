#!/bin/bash
# frames (fr-<name>-<fmt>/f%04d.jpg, 30 fps) + clean logo ending + Agent CRM plate + mix -> four shapes.
# use: build.sh <frames root> <name> <mix.wav> <plates dir> <out dir>
set -e
FR=$1;NAME=$2;MIX=$3;PL=$4;OUT=$5
E=/home/user/all-in-1-events-2/system/promo-ad/end-card/meridian-logo-ending-clean-9x16.mp4
CUT=20.8; XF=0.4; END=5.8; TOT=26.6
mk(){ ffmpeg -nostdin -v error -y -framerate 30 -i $FR/fr-$NAME-$1/f%04d.jpg -i $E -loop 1 -i $PL/plate-$1.png -i $MIX -filter_complex "
[0:v]trim=0:21.2,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[f];
[1:v]fps=30,trim=0:$END,setpts=PTS-STARTPTS,$2,setsar=1,format=rgba[e0];
[2:v]fps=30,trim=0:$END,setpts=PTS-STARTPTS,format=rgba,fade=in:st=1.6:d=0.5:alpha=1[t];
[e0][t]overlay=0:0,format=yuv420p,settb=AVTB[e];
[f][e]xfade=transition=fade:duration=$XF:offset=$CUT,format=yuv420p[v]" \
 -map [v] -map 3:a -t $TOT -c:v libx264 -profile:v high -level 4.1 -preset slow -crf ${CRF:-21} -pix_fmt yuv420p \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $OUT/meridian-$NAME-$3.mp4
echo built $NAME $3; }
mkdir -p $OUT
for f in ${FMTS:-9x16 4x5 1x1 16x9}; do case $f in
 9x16) mk 9x16 "null" 9x16-reels-tiktok-shorts;;
 4x5) mk 4x5 "crop=1080:1350:0:270" 4x5-instagram-facebook-feed;;
 1x1) mk 1x1 "crop=1080:1080:0:330" 1x1-square;;
 16x9) mk 16x9 "crop=1080:1080:0:330,split=3[c][l0][r0];[l0]crop=4:1080:0:0,scale=420:1080[l];[r0]crop=4:1080:1076:0,scale=420:1080[r];[l][c][r]hstack=3" 16x9-youtube-linkedin-x-web;;
esac; done
