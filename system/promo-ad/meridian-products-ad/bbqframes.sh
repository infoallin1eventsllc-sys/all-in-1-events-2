#!/bin/bash
# Frames for the barbecue and Southern kitchen ad (ad.html#v=first&look=bbq, bbq.js). use: bbqframes.sh <work folder> <out>   (render with LOOK=bbq SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 22 Dec 2026, saved as <work>/src/<id>.mov (4K), <work>/img/<id>.jpg (2400):
#   hook 517129328 couple in aprons two-stepping, then 690113647 dancing in a dashiki   web 563099758 grandmother and children rolling dough, then 120607122 ribs
#   ad 429015550 girl dancing with her mother   card 512962844 friends dancing in the sun   crm 616088219 elders laughing at the stove, then 750888158 ribs with mac and beans
#   hire 572617787 chef dancing with a rolling pin   all 499155614 three generations toasting   phone 804081773 crawfish
#   plates: 496520079 gumbo, 282735112 and 297810498 jambalaya, 512625011 cornbread, 449746853 hot chicken, 334906810 catfish
# People: Otis asked that everyone in this ad is African American. Every clip with people is one its maker labels so (517129328, 429015550, 616088219, 572617787, 512962844, 499155614, 563099758) or shows so.
# Clips shot at 24 or 25 frames a second play one frame per 30 fps frame, so the dancing is a touch livelier than filmed.
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "crop=$5,scale=$6:flags=lanczos:out_range=tv,$7" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames crop size grade
F=1080:960   # the picture at the top of the screen
W1="eq=contrast=1.06:saturation=1.18,colorbalance=rm=.03:bm=-.04"
cut hook 517129328 11.5 90 2430:2160:900:0 $F "eq=contrast=1.04:saturation=1.25,colorbalance=rm=.03:bm=-.05:rh=.03:bh=-.05" & cut hook2 690113647 6.6 80 2160:1920:0:640 $F "eq=contrast=1.05:saturation=1.12" & cut web 563099758 4.6 90 2430:2160:700:0 $F "eq=contrast=1.12:brightness=.03:saturation=1.4,colorbalance=rm=.05:bm=-.05" & wait
cut web2 120607122 2.6 80 2430:2160:600:0 $F "eq=contrast=1.08:brightness=.03:saturation=1.15,colorbalance=rm=.04:bm=-.05" & cut ad 429015550 0.3 110 2430:2160:300:0 $F "eq=contrast=1.08:saturation=1.3,colorbalance=rm=.04:bm=-.06:rh=.03:bh=-.06" & cut card 512962844 6.5 135 2590:2304:960:0 $F "eq=contrast=1.05:saturation=1.2,colorbalance=rm=.03:bm=-.05" & wait
cut crm 616088219 6.4 90 1700:1511:230:700 $F "$W1" & cut crm2 750888158 5 80 2160:1920:0:1500 $F "eq=contrast=1.05:brightness=.03:saturation=1.15" & cut hire 572617787 14.1 125 2160:1920:0:560 $F "eq=contrast=1.05:saturation=1.15" & wait
cut all 499155614 0.9 150 2430:2160:640:0 $F "eq=contrast=1.08:brightness=.05:saturation=1.25:gamma=1.08,colorbalance=rm=.04:bm=-.05" & cut phone 804081773 1 120 1100:2260:320:250 540:1110 "eq=contrast=1.22:brightness=-.09:saturation=1.35,colorbalance=rm=.07:bm=-.06" &
pl(){ ffmpeg -nostdin -v error -y -i $W/img/$2.jpg -vf "crop=${3%%:*}:$3,scale=520:520:flags=lanczos,eq=contrast=1.05:saturation=1.12" -q:v 2 $O/$1.jpg; }
pl p1 496520079 980:300:300 & pl p2 282735112 1250:530:150 & pl p3 512625011 1230:640:140 & pl p4 449746853 1000:270:640 & pl p5 334906810 1200:60:1000 & pl p6 297810498 1300:80:180 &
ffmpeg -nostdin -v error -y -ss 9 -i $W/src/120607122.mov -frames:v 1 -vf "crop=3400:2160:440:0,scale=1400:-2,eq=contrast=1.06:brightness=.05:saturation=1.1" -q:v 2 $O/photo.jpg & ffmpeg -nostdin -v error -y -i $W/img/334906810.jpg -vf "crop=iw:iw*.95:0:ih*.36,scale=1000:-2" -q:v 2 $O/catfish.jpg & wait
