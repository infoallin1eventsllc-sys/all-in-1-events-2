#!/bin/bash
# The whole 9:16 build for a look of the products ad (yard, fit, ...): render, sound mix, ending, cover held at the start, then three song versions and client copies.
# use: [ENDFR=<frames of the ending>] [CLOSE=<x>_close.mp3] [VOICE_END=<s>] [COVER_ARGS='--shift -420'] buildlook.sh <look> <work dir> <vo dir> <cover second> <headline A|B> <n>
# SONGS=<n>: only that song, once Otis has picked. BRAND=<x>_quote BRAND_AT=1.5: the last line of the closing recording lands on the ending's logo.
# <work dir> holds sky/ (the look's frame script output) and song/s1.wav s2.wav s3.wav. Writes <work dir>/ad<n>-<k>.mp4 and c<n>-<k>.mp4.
# The ending frames come from: MARK=aurora node ../product-ads/ending/render.cjs <endsite> swarm 9x16 <ENDFR> all products
set -e;ES=${ENDST:-swarm};EL=${END:-6.6}   # ENDST=liquid END=5.8: the Liquid Blob ending (28 Dec 2026)
LOOKN=$1;D=$2;VO=$3;CT=$4;HL=$5;N=$6;[ -n "$LOOKN" ] && [ -n "$D" ] || exit 2
P=$(cd $(dirname $0) && pwd);SK=$(cd $P/../../../.claude/skills && pwd);cd $P
F=$D/fr/fr-$LOOKN-9x16;mkdir -p $F $D/out $D/still
for i in 0 1 2 3; do PART=$i/4 LOOK=$LOOKN SKY=$D/sky node render.cjs first 9x16 $F all a > $D/r$i.log 2>&1 & done; wait
ln -sfn ${ENDFR:?say where the ending frames are} $D/fr/end-$ES-$LOOKN-9x16
CUT=$(python3 -c "import json;print(json.load(open('$F/tl.json'))['cut'])")
END=$EL ${CLOSE:+CLOSE=$CLOSE} python3 mix.py $VO $F/tl.json $F/cues.json $D/fr/end-$ES-$LOOKN-9x16/cues.json $SK/meridian-prospect-samples/assets/sfx $D/mix.wav
CUT=$CUT END=$EL FMTS=9x16 MAXRATE=4500k CRF=19 ../product-ads/crm/build.sh $D/fr $LOOKN $D/mix.wav $ES $D/out
COVER=1 LOOK=$LOOKN SKY=$D/sky node render.cjs first 9x16 $D/still $CT a > $D/rc.log 2>&1
ST=$(ls $D/still/t*.jpg | head -1)
node $SK/meridian-social-video/scripts/cover.cjs $D/out/meridian-$LOOKN-$ES-9x16-reels-tiktok-shorts.mp4 --at $CT --still $ST --headline "$HL" ${COVER_ARGS} --bake --maxrate 4500k
for k in ${SONGS:-1 2 3}; do ${VOICE_END:+env VOICE_END=$VOICE_END} ./addmusic.sh $D/out/meridian-$LOOKN-$ES-9x16-reels-tiktok-shorts-with-cover.mp4 $D/song/s$k.wav $D/ad$N-$k.mp4 > $D/am$k.log 2>&1; ./clientcopy.sh $D/ad$N-$k.mp4 $D/c$N-$k.mp4 >> $D/am$k.log 2>&1; done
echo ALLDONE cut $CUT
