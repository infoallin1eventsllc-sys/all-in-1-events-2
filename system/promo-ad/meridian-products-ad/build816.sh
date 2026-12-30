#!/bin/bash
# use: build816.sh <look: clean|garage> <work dir> <cover second> [cover args]   full 9:16 render, clean cover still, Liquid Blob ending, three song previews
set -e
L=$1;W=$2;CT=$3;CA=$4;P=/home/user/all-in-1-events-2/system/promo-ad/meridian-products-ad;cd $P
F=$W/fr/fr-$L-9x16;rm -rf $F $W/still;mkdir -p $F $W/still $W/out
for i in 0 1 2 3; do PART=$i/4 LOOK=$L SKY=$W/sky node render.cjs first 9x16 $F all a > $W/r$i.log 2>&1 & done; wait
ln -sfn /tmp/claude-0/s/469856706621/scratchpad/liq/fr/end-liquid $W/fr/end-liquid
COVER=1 LOOK=$L SKY=$W/sky node render.cjs first 9x16 $W/still $CT a > $W/rc.log 2>&1
STILL=$(ls $W/still/t*.jpg | head -1) COVER_AT=$CT COVER_ARGS="$CA" SONGS_PICK="$SONGS_PICK" NOVOICE="$NOVOICE" ./liquidend.sh $L $W
echo BUILT $L $(ls $F | grep -c jpg) frames
