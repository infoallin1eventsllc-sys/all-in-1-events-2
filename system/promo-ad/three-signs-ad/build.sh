#!/bin/bash
# Frames -> finished 9:16 ad with its cover inside and one copy per song. use: build.sh <work dir>
# work dir: fr/fr-signs-9x16 (render.cjs), fr/end-liquid (Liquid Blob ending frames), sky (clips.sh), vo/raw.mp3, song/signs-1..3.wav
set -e
W=$1;P=$(cd $(dirname $0)&&pwd);PA=$P/..;K=$P/../../../.claude/skills/meridian-social-video/scripts;END=5.8;CUT=28.2
E=$(readlink -f $W/fr/end-liquid);ln -sfn $E $W/fr/end-liquid-signs-9x16
python3 -I $P/mix.py $W/vo/raw.mp3 $W/fr/fr-signs-9x16 $E/cues.json $END $W/signs.wav
[ -n "$SKIP_BODY" ] || CUT=$CUT END=$END FMTS=9x16 MAXRATE=6500k CRF=18 $PA/product-ads/crm/build.sh $W/fr signs $W/signs.wav liquid $W/out
COVER=2 SKY=$W/sky node $P/render.cjs $W/still 1.9
V=$W/out/meridian-signs-liquid-9x16-reels-tiktok-shorts
node $K/cover.cjs $V.mp4 --at 1.9 --still $W/still/t01.90.jpg --headline "Losing|customers?" --plate bottom --bake --maxrate 6500k | tail -2
for i in 1 2 3; do (VOICE_END=27.6 FADE_AT=31.2 $PA/meridian-products-ad/addmusic.sh $V-with-cover.mp4 $W/song/signs-$i.wav $W/signs-$i.mp4 > $W/signs-$i.log 2>&1 || echo "CHECK $i") & done; wait
for i in 1 2 3; do tail -2 $W/signs-$i.log; done
