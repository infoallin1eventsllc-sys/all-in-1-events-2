#!/bin/bash
# ad frames (fr-<name>-<fmt>/f%04d.jpg) + the new Meridian ending frames (end-<style>-<name>-<fmt>/, ending/render.cjs) + mix -> four shapes.
# use: build.sh <frames root> <name> <mix.wav> <ending style: glass|daylight> <out dir>
# env: CUT (seconds of ad body, default 20.8), END (ending seconds), FMTS, CRF, MAXRATE (for example 3800k: keeps each file under the 15 MB a published page allows)
set -e
FR=$1;NAME=$2;MIX=$3;ST=$4;OUT=$5
CUT=${CUT:-20.8}; XF=0.4; TOT=$(python3 -c "print($CUT+${END:-5.8})"); TRIM=$(python3 -c "print($CUT+$XF)")   # CUT: where the ad body hands over to the ending (22.6 for the hiring ad)
TR=fade; case "$ST" in daylight|liquid) TR=circleopen;; esac      # a bright ending opens out of the dark ad
mk(){ ffmpeg -nostdin -v error -y -framerate 30 -i $FR/fr-$NAME-$1/f%04d.jpg -framerate 30 -i $FR/end-$ST-$NAME-$1/f%04d.jpg -i $MIX -filter_complex "
[0:v]trim=0:$TRIM,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[f];
[1:v]setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[e];
[f][e]xfade=transition=$TR:duration=$XF:offset=$CUT,format=yuv420p[v]" \
 -map [v] -map 2:a -t $TOT -c:v libx264 -profile:v high -level 4.1 -preset slow -crf ${CRF:-21} ${MAXRATE:+-maxrate $MAXRATE -bufsize 7600k} -pix_fmt yuv420p \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $OUT/meridian-$NAME-$ST-$2.mp4
echo built $NAME $ST $1; }
mkdir -p $OUT
for f in ${FMTS:-9x16 4x5 1x1 16x9}; do case $f in
 9x16) mk 9x16 9x16-reels-tiktok-shorts;; 4x5) mk 4x5 4x5-instagram-facebook-feed;;
 1x1) mk 1x1 1x1-square;; 16x9) mk 16x9 16x9-youtube-linkedin-x-web;; esac; done
