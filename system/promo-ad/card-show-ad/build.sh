#!/bin/bash
# The digital card ad in one shape, cut to one song: frames on that song's beat, Liquid Blob ending, cover, music.
# use: build.sh <work dir> <tokyo|epic|soul|funky|house> [9x16|4x5|1x1|16x9]      work dir holds ad/ (his coast ad as 810 px wide frames, from after its cover), hook/, surf/,
#   hookw/ and surfw/ (clips.sh), song2/<id>.wav, and end/ = the Liquid Blob ending frames with cues.json. Writes show-<song>-<shape>.mp4 (master), c-show-<song>-<shape>.mp4 (small copy), cover.
set -e
W=$1;K=$2;Z=${3:-9x16};P=$(cd $(dirname $0) && pwd);SK=$(cd $P/../../../.claude/skills && pwd);SFX=$SK/meridian-prospect-samples/assets/sfx;N=card$K;F=$W/fr/fr-$N-$Z;cd $P;mkdir -p $F $W/out $W/still-$K-$Z
# song file, the second of it that lands on the reveal, extra
case $K in tokyo) S="song2/474695440.wav 12.15 lift";;epic) S="song2/449233697.wav 36.03";;soul) S="song2/2244550449.wav 24.41";;funky) S="song2/495722592.wav 7.98";;house) S="song/449240572.wav 16.0";;esac
export SONG=$K CLIPS=$W
if [ -z "$KEEP" ]; then for i in 0 1 2 3; do F=$Z PART=$i/4 node render.cjs $F all & done; wait; fi
CUT=$(python3 -c "import json;print(json.load(open('$F/tl.json'))['cut'])");E=${ENDF:-$W/end}   # ENDF: the Liquid Blob ending frames with the clean logo (../product-ads/ending/liquid/clean.py)
# the ending is a plain cream ground: 4:5 and 1:1 are cuts of it, 16:9 carries the cream out from its own edge columns (no blurred sides)
case $Z in 4x5) V='crop=1080:1350:0:205';;1x1) V='crop=1080:1080:0:340';;16x9) V='crop=1080:1080:0:340,split=3[a][b][c];[a]crop=4:1080:0:0,scale=422:1080[l];[c]crop=4:1080:1076:0,scale=422:1080[r];[l][b][r]hstack=3,crop=1920:1080';;esac
E0=$E
if [ $Z != 9x16 ];then E=$W/end-$Z;mkdir -p $E;[ -f $E/f0150.jpg ] || ffmpeg -nostdin -v error -y -framerate 30 -i $E0/f%04d.jpg -filter_complex "$V" -start_number 0 -q:v 2 $E/f%04d.jpg;fi
ln -sfn $E $W/fr/end-liquid-$N-$Z
ffmpeg -nostdin -v error -y -f lavfi -t $(python3 -c "print($CUT+5.8)") -i anullsrc=r=48000:cl=stereo $W/quiet-$K-$Z.wav
CUT=$CUT END=5.8 FMTS=$Z MAXRATE=6500k CRF=18 ../product-ads/crm/build.sh $W/fr $N $W/quiet-$K-$Z.wav liquid $W/out & A=$!
python3 mix.py $F $W/end/cues.json $SFX $W/$S $W/m-$K-$Z.wav & B=$!
C=$(python3 -c "import json;print(round(json.load(open('$F/tl.json'))['get']+2.5,2))")
F=$Z COVER=1 node render.cjs $W/still-$K-$Z $C & D=$!
wait $A;wait $B;wait $D
case $Z in 9x16) X=reels-tiktok-shorts;C2="--plate top --edge 745";;4x5) X=instagram-facebook-feed;C2="--plate top --edge 470";;1x1) X=square;C2="--shift -40";;16x9) X=youtube-linkedin-x-web;C2="--shift -40";;esac
V=$W/out/meridian-$N-liquid-$Z-$X
node $SK/meridian-social-video/scripts/cover.cjs $V.mp4 --at $C --still $(ls $W/still-$K-$Z/t*.jpg) --headline "The card|that moves" $C2 --bake --maxrate 6500k
ffmpeg -nostdin -v error -y -i $V-with-cover.mp4 -i $W/m-$K-$Z.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $W/show-$K-$Z.mp4
../meridian-products-ad/clientcopy.sh $W/show-$K-$Z.mp4 $W/c-show-$K-$Z.mp4
echo BUILT $K $Z
