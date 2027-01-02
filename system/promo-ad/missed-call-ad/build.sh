#!/bin/bash
# Frames -> finished 9:16 ad with its cover inside and one copy per song. use: build.sh <work dir>
# work dir: fr/fr-missed-9x16 (render.cjs), fr/end-liquid (Liquid Blob ending frames), sky (clips.sh), sfx (sfx.py), vo/raw.mp3, song/missed-1..3.wav (songs.sh)
set -e
W=$1;P=$(cd $(dirname $0)&&pwd);PA=$P/..;K=$P/../../../.claude/skills/meridian-social-video/scripts;END=5.8;CUT=31.1
E=$(readlink -f $W/fr/end-liquid);ln -sfn $E $W/fr/end-liquid-missed-9x16
SFX2=$W/sfx python3 -I $P/mix.py $W/vo/raw.mp3 $W/fr/fr-missed-9x16 $E/cues.json $END $W/missed.wav
[ -n "$SKIP_BODY" ] || CUT=$CUT END=$END FMTS=9x16 MAXRATE=9000k CRF=10 $PA/product-ads/crm/build.sh $W/fr missed $W/missed.wav liquid $W/out
COVER=2 SKY=$W/sky node $P/render.cjs $W/still 18.7
V=$W/out/meridian-missed-liquid-9x16-reels-tiktok-shorts
node $K/cover.cjs $V.mp4 --at 18.7 --still $W/still/t18.70.jpg --headline "Who did|she call?" --plate bottom --bake --crf 10 --maxrate 9000k | tail -2
for i in 1 2 3; do (VOICE_END=31.4 FADE_AT=34.1 $PA/meridian-products-ad/addmusic.sh $V-with-cover.mp4 $W/song/missed-$i.wav $W/missed-$i.mp4 > $W/missed-$i.log 2>&1 || echo "CHECK $i") & done; wait
for i in 1 2 3; do tail -2 $W/missed-$i.log; done
