#!/bin/bash
# build.sh <work dir> <ig|fb|card>   all frames, then the picture part of the film (no sound yet). The work dir holds ui/ (node ui.cjs <work>/ui), three/ (three 0.180 build folder), ad/ (card ad frames)
set -e
W=$1;K=$2;cd $(dirname $0);F=$W/f-$K;mkdir -p $F;for i in 0 1 2 3; do WORK=$W K=$K SUB=${SUB:-9} PART=$i/4 node render.cjs $F all & done; wait
ffmpeg -nostdin -v error -y -framerate 30 -i $F/f%04d.jpg -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -level 4.1 -preset slow -crf 16 -maxrate 12M -bufsize 24M -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 $W/pic-$K.mp4
echo PIC $K $(ls $F/*.jpg | wc -l)
