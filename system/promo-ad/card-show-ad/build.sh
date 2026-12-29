#!/bin/bash
# The digital card ad, 9:16, cut to one song: frames on that song's beat, Liquid Blob ending, cover, music.
# use: build.sh <work dir> <tokyo|epic|soul|funky|house>      work dir holds ad/ (his coast ad as 810 px wide frames, from after its cover), hook/ and
#   surf/ (clips.sh), song2/<id>.wav, and end/ = the Liquid Blob ending frames with cues.json. Writes show-<song>.mp4 (master), c-show-<song>.mp4 (small copy), cover.
set -e
W=$1;K=$2;P=$(cd $(dirname $0) && pwd);SK=$(cd $P/../../../.claude/skills && pwd);SFX=$SK/meridian-prospect-samples/assets/sfx;N=card$K;F=$W/fr/fr-$N-9x16;cd $P;mkdir -p $F $W/out $W/still-$K
# song file, the second of it that lands on the reveal, extra
case $K in tokyo) S="song2/474695440.wav 12.15 lift";;epic) S="song2/449233697.wav 36.03";;soul) S="song2/2244550449.wav 24.41";;funky) S="song2/495722592.wav 7.98";;house) S="song/449240572.wav 16.0";;esac
export SONG=$K CLIPS=$W
if [ -z "$KEEP" ]; then for i in 0 1 2 3; do PART=$i/4 node render.cjs $F all & done; wait; fi
CUT=$(python3 -c "import json;print(json.load(open('$F/tl.json'))['cut'])");ln -sfn $W/end $W/fr/end-liquid-$N-9x16
ffmpeg -nostdin -v error -y -f lavfi -t $(python3 -c "print($CUT+5.8)") -i anullsrc=r=48000:cl=stereo $W/quiet-$K.wav
CUT=$CUT END=5.8 FMTS=9x16 MAXRATE=6500k CRF=18 ../product-ads/crm/build.sh $W/fr $N $W/quiet-$K.wav liquid $W/out & A=$!
python3 mix.py $F $W/end/cues.json $SFX $W/$S $W/m-$K.wav & B=$!
C=$(python3 -c "import json;print(round(json.load(open('$F/tl.json'))['get']+2.5,2))")
COVER=1 node render.cjs $W/still-$K $C & D=$!
wait $A;wait $B;wait $D
V=$W/out/meridian-$N-liquid-9x16-reels-tiktok-shorts
node $SK/meridian-social-video/scripts/cover.cjs $V.mp4 --at $C --still $(ls $W/still-$K/t*.jpg) --headline "The card|that moves" --plate top --edge 745 --bake --maxrate 6500k
ffmpeg -nostdin -v error -y -i $V-with-cover.mp4 -i $W/m-$K.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $W/show-$K.mp4
../meridian-products-ad/clientcopy.sh $W/show-$K.mp4 $W/c-show-$K.mp4
echo BUILT $K
