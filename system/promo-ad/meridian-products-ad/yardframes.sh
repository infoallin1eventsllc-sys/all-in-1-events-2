#!/bin/bash
# Frames for the landscaping ad (ad.html#v=first&look=yard, yard.js). use: yardframes.sh <work folder> <out>   (render with LOOK=yard SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026: <work>/src/<id>.mov (4K unless said).
#   mow 574925959 a mower cuts one clean stripe, seen from above   yard 241691771 homes, lawns and pools seen from above   web 484715191 a man trims a hedge
#   ad 574928317 hands set a marigold in the soil   card 586606954 a nursery man smiles beside a young tree   crm 505336610 a hand writes on a tablet outdoors
#   hire 1778079092 two men lay pavers (filmed upright)   q1 959903782 a sprinkler over a bright lawn (upright)   q2 1555299307 a gardener trims shrubs beside a stone path
#   q3 700348737 a finished pergola patio with string lights (HD only, sharpened)   q4 304098305 a jar lantern in the grass at night   you 373700287 a gardener in an apron, arms crossed
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames filter
G="eq=contrast=1.04:saturation=1.08"; V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1,$G"; c(){ echo "crop=1215:2160:$1:0,$V"; }
# the product screen sits at the top of this ad, so a clip whose subject is high moves down; the space is filled from its own top rows (up2 <space> <rows>)
up2(){ echo "split[a][b];[b]crop=1080:$2:0:0,vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
cut mow 574925959 4.0 115 "$(c 1236)" & cut yard 241691771 1.5 135 "$(c 1313)" & cut web 484715191 5 215 "fps=30000/1001,$(c 60),$(up2 330 60)" & wait
cut ad 574928317 2 230 "$(c 1198),$(up2 300 60)" & cut card 586606954 4 200 "$(c 1130),$(up2 150 50)" & cut crm 505336610 3 250 "$(c 1620)" & wait
cut hire 1778079092 2 235 "$V,$(up2 200 60)" & cut q1 959903782 3 80 "crop=2160:3840:0:128,$V" & cut q2 1555299307 5 80 "$(c 775)" & wait
cut q3 700348737 2.9 75 "fps=30000/1001,crop=607:1080:848:0,$V,unsharp=5:5:0.7" & cut q4 304098305 5 90 "$(c 2004)" & cut you 373700287 3 200 "$(c 1006)" & wait
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 5 -t 2.1 -i $W/src/574925959.mov -ss 6 -t 2.1 -i $W/src/1555299307.mov -ss 6 -t 2.4 -i $W/src/373700287.mov -filter_complex "[0:v]crop=1051:2160:1318:0,$P,fps=25,trim=duration=2[a];[1:v]crop=1051:2160:860:0,$P,fps=25,trim=duration=2[b];[2:v]crop=1051:2160:1090:0,$P,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 155 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 7 -t 2 -i $W/src/574925959.mov -ss 9 -t 2 -i $W/src/1555299307.mov -ss 4 -t 2.6 -i $W/src/586606954.mov -filter_complex "[0:v]crop=2592:2160:624:0,$C,fps=25,trim=duration=2[a];[1:v]crop=2592:2160:200:0,$C,fps=25,trim=duration=2[b];[2:v]crop=2592:2160:700:0,$C,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 160 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 6 -i $W/src/373700287.mov -frames:v 1 -vf "crop=3300:2160:270:0,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
