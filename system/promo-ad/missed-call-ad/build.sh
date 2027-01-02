#!/bin/bash
# Frames -> the finished ad in four shapes, each opening on its own cover, with his song. use: build.sh <work dir> [shape ...]
# work dir: fr/fr-missed-9x16, -1x1, -16x9 (render.cjs with F=<shape>), fr/end-liquid (Liquid Blob ending frames), sky (clips.sh), sfx (sfx.py), vo/raw.mp3, song/missed-1.wav (songs.sh)
# 4:5 is the middle of the tall frames (everything that matters already sits inside it). Wide: the logo ending stands on its own plain cream ground, carried out to the sides.
set -e
W=$1;shift;P=$(cd $(dirname $0)&&pwd);K=$P/../../../.claude/skills/meridian-social-video/scripts;END=5.8;CUT=31.1;XF=0.4;TOT=36.9
E=$(readlink -f $W/fr/end-liquid);mkdir -p $W/fin
[ -n "$SKIP_MIX" ] || SFX2=$W/sfx python3 -I $P/mix.py $W/vo/raw.mp3 $W/fr/fr-missed-9x16 $E/cues.json $END $W/missed.wav
one(){ local s=$1 f=$1 b=null e=null fmt=$1 n
 case $s in 9x16) n=9x16-reels-tiktok-shorts;; 4x5) n=4x5-instagram-facebook-feed;f=9x16;b=crop=1080:1350:0:285;e=$b;; 1x1) n=1x1-square;e=crop=1080:1080:0:420;;
 16x9) n=16x9-youtube-linkedin-x-web;e="crop=1080:1080:0:420,split=3[m][l][r];[l]crop=4:1080:0:0,scale=420:1080[l2];[r]crop=4:1080:1076:0,scale=420:1080[r2];[l2][m][r2]hstack=3";; esac
 local V=$W/fin/call-you-never-got-$n
 ffmpeg -nostdin -v error -y -framerate 30 -i $W/fr/fr-missed-$f/f%04d.jpg -framerate 30 -i $E/f%04d.jpg -i $W/missed.wav -filter_complex "[0:v]trim=0:31.5,setpts=PTS-STARTPTS,$b,setsar=1,format=yuv420p,settb=AVTB[f];[1:v]setpts=PTS-STARTPTS,$e,setsar=1,format=yuv420p,settb=AVTB[e];[f][e]xfade=transition=circleopen:duration=$XF:offset=$CUT,format=yuv420p[v]" -map [v] -map 2:a -t $TOT -c:v libx264 -threads 2 -profile:v high -level 4.1 -preset medium -crf 9 -maxrate 11000k -bufsize 14000k -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $V.mp4
 mkdir -p $W/cov-$s;COVER=2 F=$f SKY=$W/sky node $P/render.cjs $W/cov-$s 18.7;[ $s = 4x5 ] && convert $W/cov-$s/t18.70.jpg -crop 1080x1350+0+285 +repage $W/cov-$s/t18.70.jpg
 node $K/cover.cjs $V.mp4 --at 18.7 --still $W/cov-$s/t18.70.jpg --headline "Who did|she call?" --plate bottom --bake --crf 11 --maxrate 9000k | tail -2 | cut -c1-60
 VOICE_END=31.4 FADE_AT=34.1 $P/../meridian-products-ad/addmusic.sh $V-with-cover.mp4 $W/song/missed-1.wav $V-final.mp4 2>&1 | tail -3
 echo "DONE $s"; }
for s in ${@:-9x16 4x5 1x1 16x9}; do one $s; done
