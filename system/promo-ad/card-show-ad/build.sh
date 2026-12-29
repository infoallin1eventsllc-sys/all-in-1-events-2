#!/bin/bash
# The digital card ad, 9:16: frames, Liquid Blob ending, cover, then one file per song.
# use: build.sh <work dir>      work dir holds ad/ (his coast ad as 810 px wide frames, from after its cover), hook/ and surf/ (clips.sh), song/<id>.wav, and
#   end/ = the Liquid Blob ending frames with cues.json. Writes card-show-1..3.mp4 (masters), c-card-show-1..3.mp4 (small copies) and the cover.
set -e
W=$1;P=$(cd $(dirname $0) && pwd);SK=$(cd $P/../../../.claude/skills && pwd);SFX=$SK/meridian-prospect-samples/assets/sfx;F=$W/fr/fr-cardshow-9x16;cd $P;mkdir -p $F $W/out $W/still
if [ -z "$KEEP" ]; then for i in 0 1 2 3; do PART=$i/4 CLIPS=$W node render.cjs $F all & done; wait; fi
CUT=$(python3 -c "import json;print(json.load(open('$F/tl.json'))['cut'])");ln -sfn $W/end $W/fr/end-liquid-cardshow-9x16
ffmpeg -nostdin -v error -y -f lavfi -t $(python3 -c "print($CUT+5.8)") -i anullsrc=r=48000:cl=stereo $W/quiet.wav
( CUT=$CUT END=5.8 FMTS=9x16 MAXRATE=6500k CRF=18 ../product-ads/crm/build.sh $W/fr cardshow $W/quiet.wav liquid $W/out ) &
python3 mix.py $F $W/end/cues.json $SFX $W/song/449240572.wav 16.0 $W/m1.wav &
python3 mix.py $F $W/end/cues.json $SFX $W/song/462872740.wav 4.48 $W/m2.wav swell &
python3 mix.py $F $W/end/cues.json $SFX $W/song/1536842481.wav 4.55 $W/m3.wav swell &
COVER=1 CLIPS=$W node render.cjs $W/still 24.2 & wait
V=$W/out/meridian-cardshow-liquid-9x16-reels-tiktok-shorts
node $SK/meridian-social-video/scripts/cover.cjs $V.mp4 --at 24.2 --still $W/still/t24.20.jpg --headline "The card|that moves" --plate top --edge 745 --bake --maxrate 6500k
for k in 1 2 3; do ffmpeg -nostdin -v error -y -i $V-with-cover.mp4 -i $W/m$k.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $W/card-show-$k.mp4; done
../meridian-products-ad/clientcopy.sh $W/card-show-1.mp4 $W/c-card-show-1.mp4
for k in 2 3; do ffmpeg -nostdin -v error -y -i $W/c-card-show-1.mp4 -i $W/card-show-$k.mp4 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -movflags +faststart $W/c-card-show-$k.mp4; done
echo BUILT
