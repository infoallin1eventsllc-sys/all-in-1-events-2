#!/bin/bash
# The copy of a finished ad that a client opens from an email: same picture size and sound, under 7.3 MB, so it stores in
# Otis's Drive and starts quickly on a phone. Two passes, so the bits go where the picture moves.
# use: clientcopy.sh <finished ad.mp4> <out.mp4>
set -e
V=$1;OUT=$2;TMP=$(mktemp -d);T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
if [ $(stat -c %s "$V") -le 7300000 ]; then cp -f "$V" "$OUT"; echo "$(basename $OUT) already small enough: used as it is"; exit 0; fi
VB=$(python3 -c "print(int(7.05*8*1000*1000/$T/1000-160))")
E="-c:v libx264 -profile:v high -level 4.1 -preset slower -b:v ${VB}k -maxrate 4200k -bufsize 8400k -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 60"
ffmpeg -nostdin -v error -y -i "$V" $E -pass 1 -passlogfile $TMP/p -an -f null -
ffmpeg -nostdin -v error -y -i "$V" $E -pass 2 -passlogfile $TMP/p -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$OUT"
rm -rf $TMP
S=$(ffmpeg -nostdin -i "$OUT" -i "$V" -lavfi "[0:v][1:v]ssim" -f null - 2>&1 | grep -o 'All:[0-9.]*')
echo "$(basename $OUT) $(stat -c %s "$OUT") bytes, video ${VB}k, likeness to the original $S"
