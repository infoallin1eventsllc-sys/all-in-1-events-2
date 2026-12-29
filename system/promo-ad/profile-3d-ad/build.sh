#!/bin/bash
# build.sh <work dir> <ig|fb|card> <9x16|4x5|1x1|16x9>   one finished file: frames, cover in the first half second, song and effects, under 7.3 MB.
# The work dir holds ui/ (node ui.cjs <work>/ui), three/ (three 0.180 build folder), ad/ (card ad frames), song/<id>.wav
set -e
W=$1;K=$2;S=$3;P=$(cd $(dirname $0)&&pwd);SK=$(cd $P/../../../.claude/skills&&pwd);cd $P;F=$W/f/$K-$S;mkdir -p $F $W/out
[ -n "$KEEP" ] || { for i in 0 1 2 3; do WORK=$W K=$K F=$S SUB=${SUB:-9} PART=$i/4 node render.cjs $F all & done; wait; }
case $K in ig) G="2244551675 31.39";H="See our|work";;fb) G="462873852 18.005";H="Find us on|Facebook";;card) G="449233697 36.03";H="My live|card";;esac;set -- $G
case $S in 9x16) N=reels-tiktok-shorts;A=3.9;Y=-150;;4x5) N=instagram-facebook-feed;A=3.9;Y=-90;;1x1) N=square;A=3.9;Y=-20;;16x9) N=youtube-linkedin-x-web;A=3.9;Y=0;;esac
V=$W/out/meridian-3d-$K-$S-$N
ffmpeg -nostdin -v error -y -framerate 30 -i $F/f%04d.jpg -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -level 4.1 -preset medium -crf 14 -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 $V.pic.mp4
node $SK/meridian-social-video/scripts/cover.cjs $V.pic.mp4 --at $A --shift $Y --headline "$H" --bake --crf 14 --maxrate 20M --out $V-cover.jpg
python3 mix.py $F $SK/meridian-prospect-samples/assets/sfx $W/song/$1.wav $2 $W/out/$K.wav
ffmpeg -nostdin -v error -y -i $V.pic-with-cover.mp4 -i $W/out/$K.wav -map 0:v -map 1:a -c:v copy -c:a pcm_s16le -shortest $V.mov
../meridian-products-ad/clientcopy.sh $V.mov $V.mp4;rm -f $V.pic.mp4 $V.pic-with-cover.mp4 $V.mov
echo BUILT $K $S
