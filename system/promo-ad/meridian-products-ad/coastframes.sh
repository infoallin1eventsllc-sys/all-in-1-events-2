#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the California coast lineup ad (BG=coast SKY=<out>, render.cjs v=lineup). 9:16.
# use: coastframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026, all downloaded in 4K. North to south, then home:
# hook 187868194 Golden Gate Bridge at sunset, web 541041827 Bixby Bridge, Big Sur, ad 681351272 Malibu beach homes,
# card 407878520 Monterey, 17-Mile Drive, crm 2053037072 villas on Palos Verdes, hire 465654863 La Jolla cliffs, all 385776704 infinity pool over the ocean.
# Also licensed, unused: 681265339 and 519583466 Golden Gate, 1966876102 Bixby, 689854416 Santa Barbara, 816527219 Malibu from above,
# 779880183 Del Mar, 1769620013 La Jolla, 1160195607 and 497715041 beach villas, 794774403 hillside homes, 767686683 garden.
# Every source frame becomes one 30 fps frame, so nothing judders.
set -e
D=$1;O=$2
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -fps_mode passthrough -frames:v $5 -vf "scale=-2:1920:flags=lanczos:out_range=tv,crop=1080:1920:(iw-1080)*$4:0${6:+,$6}" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start left-edge frames grade
cut hook 187868194  10.8 .63 150 "eq=contrast=1.06:brightness=0.03:saturation=1.28:gamma=1.14" & cut web 541041827 1 .35 135 "eq=contrast=1.05:brightness=0.02:saturation=1.15" &
cut ad   681351272  3   .47 125 "eq=contrast=1.04:saturation=1.15" & cut card 407878520 4 .3 145 "eq=brightness=0.03:saturation=1.12" & wait
cut crm  2053037072 17  .45 155 "eq=contrast=1.18:brightness=-0.05:saturation=1.35,colorbalance=rs=.02:bs=-.05:rm=.05:bm=-.06:rh=.05:bh=-.05" &
cut hire 465654863  7.5 .7  172 "eq=contrast=1.05:saturation=1.05" & cut all 385776704 2 .75 140 "eq=contrast=1.06:saturation=1.3,colorbalance=rm=.06:bm=-.06:rh=.07:gh=.01:bh=-.09" & wait
