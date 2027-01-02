#!/bin/bash
# Cuts the licensed Adobe Stock clips (free collection) into frames for ad.html. use: clips.sh <folder with <id>.mov> <out folder> [scene ...]
# name, clip id, start second, frames, crop w:h:x:y (source pixels), frame size, look (night = cold and dark, warm = lamp light)
S=$1;O=$2;shift 2;ONLY=" $* "
night="eq=contrast=1.1:saturation=.85:brightness=-.04,curves=all='0/0 .25/.13 .55/.38 1/.84',colorbalance=rs=-.05:bs=.08:rm=-.08:bm=.07:rh=-.06:bh=.06"
warm="eq=contrast=1.04:saturation=1.12,colorbalance=rm=.07:bm=-.07:rh=.05:bh=-.06"
dark="eq=saturation=.5,curves=all='0/0 .5/.34 1/.78',colorbalance=rm=-.14:bm=.12:rh=-.14:bh=.12"
cut(){ [ "$ONLY" = "  " ] || [[ "$ONLY" = *" $1 "* ]] || return; mkdir -p $O/$1; eval L=\$$7; ffmpeg -nostdin -v error -y -ss $3 -i $S/$2.mov -frames:v $4 -vf "fps=30,crop=$5,scale=$6:flags=lanczos,$L,format=yuvj420p" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1 | wc -l); }
cut pipe 474187129 0.3 56 1215:2160:960:0 1080:1920 night & cut basin 474187129 1.8 62 2160:2160:1230:0 1080:1080 night & wait
cut touch 474187129 4.6 105 1215:2160:2310:0 1080:1920 night & cut next 473646721 1.6 85 1215:2160:2330:0 1080:1920 night & wait
cut she 473646721 9.0 60 1800:796:1930:330 1440:636 warm & cut he 1362586997 9.9 60 2160:954:0:1376 1440:636 warm & wait
cut wait 1362586997 5.0 160 2038:3623:61:90 1080:1920 dark & cut ring 1362586997 5.0 160 2038:3623:61:90 1080:1920 warm & wait
# the same four moments for the wide shape: the clips were filmed wide in 4K
cut w-pipe 474187129 0.3 56 2200:1238:40:330 1920:1080 night & cut w-basin 474187129 1.8 62 3840:2160:0:0 1920:1080 night & wait
cut w-touch 474187129 4.6 105 2880:1620:960:120 1920:1080 night & cut w-next 473646721 1.6 85 2880:1620:960:140 1920:1080 night & wait
# the tradesman is filmed on a plain turquoise wall: the wall is keyed out and a warm one put in
if [ "$ONLY" = "  " ] || [[ "$ONLY" = *" trade "* ]]; then python3 -I $(dirname $0)/key.py $S/573807186.mov $O/trade 7.6 150 1350 140 365; fi
