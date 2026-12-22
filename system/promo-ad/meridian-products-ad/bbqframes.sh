#!/bin/bash
# Frames for the barbecue restaurant and live band ad (ad.html#v=first&look=bbq, bbq.js). use: bbqframes.sh <work folder> <out>   (render with LOOK=bbq SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 22 Dec 2026, saved as <work>/src/<id>.mov (4K), <work>/k/<id>.mov (720), <work>/img/<id>.jpg (2400):
#   ribs 706182764 slicing ribs   band 911094723 drummer, guiro and conga in a bar   fam 436552753 brothers and sister laughing at supper   sax 1559685284
#   porch 530679350 two families eating   singer 555218554   smoker 702418818 ribs on the pit   card picture 750888158 ribs with mac and beans   pit 436564553 man and girl at the grill   toast 1346999253
#   smoke 578435269, embers 711067730 (720), wood 282590641
# People: Otis asked that everyone in this ad is African American. The crops matter: singer (a drummer and guests stand beside him, use frames 1 to 34) pit (guests behind) and toast (another guest's hand on the right) must stay as they are.
# Frames are kept at each clip's own speed (25 or 30 a second); bbq.js knows which.
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/${8:-src}/$2.mov -fps_mode passthrough -frames:v $4 -vf "crop=$5,scale=$6:flags=lanczos:out_range=tv,$7" -pix_fmt yuvj420p -q:v ${9:-2} $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames crop size grade
F=1080:900; V=1080:1920; WM="colorbalance=rm=.05:gm=.01:bm=-.06:rh=.03:bh=-.05"
cut ribs 706182764 12 48 2592:2160:760:0 $F "eq=contrast=1.06:brightness=.02:saturation=1.12" & cut band 911094723 0.6 130 2592:2160:0:0 $F "eq=contrast=1.2:brightness=.03:gamma=1.32:saturation=1.4" & cut fam 436552753 2 90 2592:2160:620:0 $F "eq=contrast=1.08:brightness=.03:gamma=1.12:saturation=1.25,$WM" & wait
cut sax 1559685284 1 90 2160:3840:0:0 $V "eq=contrast=1.02:brightness=.07:gamma=1.75:saturation=1.1,colorbalance=rm=.05:bm=-.05" & cut porch 530679350 1 90 2592:2160:480:0 $F "eq=contrast=1.14:saturation=1.3,$WM" & cut singer 555218554 1.65 44 1410:1175:860:150 $F "eq=contrast=1.05:brightness=.03:gamma=1.15:saturation=1.1,colorbalance=rm=.07:bm=-.08:rh=.05:bh=-.06" & wait
cut smoker 702418818 1 120 2160:3840:0:0 $V "eq=contrast=1.12:saturation=1.3,colorbalance=rs=.05:bs=-.08:rm=.14:gm=.02:bm=-.16:rh=.06:bh=-.1" & cut pit 436564553 0.4 95 1650:1375:300:240 $F "eq=contrast=1.12:saturation=1.2,$WM" & cut porch2 530679350 5 60 2592:2160:900:0 $F "eq=contrast=1.14:saturation=1.3,$WM" & cut toast 1346999253 4.6 56 1500:1250:0:460 $F "eq=contrast=1.05:brightness=.04:gamma=1.2:saturation=1.15,$WM" & wait
cut smoke 578435269 5 60 720:1280:0:0 720:1280 "eq=contrast=1.2:brightness=-.04:saturation=.35" k 4 & cut embers 711067730 0.5 760 720:1280:0:0 720:1280 null k 5 &
mkdir -p $O/phone; ffmpeg -nostdin -v error -y -ss 9.2 -i $W/src/706182764.mov -r 30 -frames:v 110 -vf "crop=1050:2160:1150:0,scale=540:1110,eq=contrast=1.05:brightness=.02:saturation=1.12" -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 14.5 -i $W/src/706182764.mov -frames:v 1 -vf "scale=1400:-2,eq=contrast=1.05:saturation=1.1" -q:v 2 $O/photo.jpg & ffmpeg -nostdin -v error -y -ss 2 -i $W/src/750888158.mov -frames:v 1 -vf "crop=2160:1900:0:60,scale=1000:-2,eq=contrast=1.05:brightness=.03:saturation=1.15" -q:v 2 $O/plate.jpg &
ffmpeg -nostdin -v error -y -i $W/img/282590641.jpg -vf "scale=1500:-2,eq=contrast=1.1:brightness=-.14:saturation=1.2,colorbalance=rm=.06:bm=-.04" -q:v 3 $O/wood.jpg & wait
