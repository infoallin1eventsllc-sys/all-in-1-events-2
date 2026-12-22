#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the prestige detailing ad (ad.html#v=first&look=detail, render.cjs with TRADE=detail LOOK=detail SKY=<out>).
# use: detailframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026: hook 557939852 studio lights on a black hood being finished by hand (4K), web 575159403 a silver classic in a showroom (HD, vertical),
# ad 193188813 a polished black car under studio lights (4K), card 762165665 cream leather interior (HD, vertical), crm 495217574 well-dressed clients in a showroom (4K),
# hire 1231323184 a detailer under studio lights (HD, vertical), all 175645400 a car beside a private jet (4K). photo.jpg, for the mock-ups: 557939852, the black hood.
# Also licensed, unused: 557883239 ceramic coating, 277548443, 201544854, 710631618, 710631279 polishing, 466286509 and 480279348 businessmen, 397923736 heels by a black car, 413382154, 430486851, 457435373.
# Every source frame becomes one 30 fps frame. Scenes are 1080 x 1600.
set -e
D=$1;O=$2;P="eq=contrast=1.08:brightness=0.0:saturation=.92,colorbalance=rm=.03:bm=-.03:rh=.02:bh=-.03"
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -fps_mode passthrough -frames:v $4 -vf "crop=$5,scale=1080:1600:flags=lanczos:out_range=tv,${6:-$P}" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames crop grade
cut hook 557939852 2 125 1458:2160:1080:0 & cut web 575159403 0.6 125 1080:1600:0:140 & cut ad 193188813 1 125 1458:2160:1700:0 "eq=contrast=1.06:brightness=0.02:saturation=.75:gamma=1.15,colorbalance=rm=.05:gm=-.02:bm=-.02" & wait
cut card 762165665 1 125 1080:1600:0:120 "eq=contrast=1.04:brightness=-0.07:saturation=.78:gamma=.92" & cut crm 495217574 9.5 160 1458:2160:2110:0 & cut hire 1231323184 0 131 1080:1600:0:60 "eq=contrast=1.06:saturation=.8,colorbalance=rm=.06:gm=-.03:bm=.0" & wait
cut all 175645400 13.5 160 1555:2304:1400:0 "eq=contrast=1.02:brightness=-0.03:saturation=.72,colorbalance=rs=.05:bs=.0:rm=.07:gm=-.04:bm=.02:rh=.03:gh=-.04:bh=.05" & ffmpeg -nostdin -v error -y -ss 6 -i $D/557939852.mov -frames:v 1 -vf "crop=2400:2160:200:0,scale=1200:-2,$P" -q:v 2 $O/photo.jpg & wait
