#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the home services ad (ad.html#v=first&look=trades, render.cjs with LOOK=trades SKY=<out>).
# use: tradeframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026: web 676175997 plumber at a water heater (4K), ad 618225057 cooling technician with gauges (HD, vertical),
# card 913386998 electrician at a panel (4K), crm 306615819 roofer on the ridge (HD), hire 829437564 smiling cleaner (HD, vertical), all 1320781021 pest control in a kitchen (4K).
# Also licensed, unused: 679854437, 902931791 plumbers, 618240761, 618275146, 617062551 cooling, 479314786, 552003681 electrical, 484729649, 495009089, 754630691 roofs, 468300310, 713071902 cleaning, 321437313 garden spraying.
# Every source frame becomes one 30 fps frame (the 60 fps pest clip keeps every second one). Scenes are 1080 x 1240; t/ holds small ones for the six tiles.
set -e
D=$1;O=$2
cut(){ mkdir -p $O/$1 $O/t/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -filter_complex "${7:+$7,}crop=$5,scale=1080:1240:flags=lanczos:out_range=tv,eq=${6:-contrast=1.05:saturation=1.05},split[a][b];[b]scale=540:-2[c]" -map "[a]" -fps_mode passthrough -frames:v $4 -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg -map "[c]" -fps_mode passthrough -frames:v $4 -pix_fmt yuvj420p -q:v 3 $O/t/$1/%04d.jpg; cp $O/$1/0060.jpg $O/p-$1.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames crop grade first-filter
cut web 676175997 1 220 1881:2160:680:0 "contrast=1.05:brightness=.03:saturation=1.05" & cut ad 618225057 3 160 1080:1240:0:50 & cut card 913386998 2 160 1881:2160:1310:0 "contrast=1.06:brightness=.03:saturation=1.1" & wait
cut crm 306615819 4.1 157 854:980:530:100 "contrast=1.08:saturation=1.1" & cut hire 829437564 0.5 160 1080:1240:0:95 & cut all 1320781021 0.3 150 1881:2160:1610:0 "contrast=1.05:saturation=1.1" "select=not(mod(n\,2))" & wait
