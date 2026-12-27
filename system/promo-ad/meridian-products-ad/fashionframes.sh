#!/bin/bash
# Frames for the clothing brand and accessories ad (ad.html#v=first&look=fashion, fashion.js). use: fashionframes.sh <work folder> <out>   (render with LOOK=fashion SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 27 Dec 2026: <work>/src/<id>.mov (HD or 4K), <work>/k/<id>.mov (720).
#   rack 1782042762 green rack   dress 1782043319 black dress, white bag   flat 1782043446 bag, watch, bracelet, perfume   clutch 1782507968 camel jacket, red clutch
#   suit 1521766337 man in a yellow suit putting on sunglasses, red wall (4K)   store 1782043154 boutique rack (4K)   shoot 1657823210 photographer and model (HD)
#   bag 1782042653 burgundy bag on a chair (4K)   desk 824842470 shop owner with orders (HD)   sew 2000022829 designer fitting a dress on a form (HD)
#   denim 1782042976   podium 1782042800 bag on a plinth   neck 1782042784 gold necklace and bag   shoes 1253369547 white sneakers   joy 368619993 yellow top and sunglasses (4K)
# Clips filmed at 60 play at 30, so they run at half speed. fashion.js knows each clip's playing speed (FPS).
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/$6/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames filter folder
G="eq=contrast=1.05:saturation=1.08"; K="scale=720:1280:flags=lanczos:force_original_aspect_ratio=increase:out_range=tv,crop=720:1280,$G"; V="scale=1080:1920:flags=lanczos:force_original_aspect_ratio=increase:out_range=tv,crop=1080:1920,$G"
# the studio wall carried up: the picture moves down and its own top edge fills the space, so there is room for the tag above the head
up(){ echo "split[a][b];[b]crop=1080:4:0:0,scale=1080:$1[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
cut rack 1782042762 0.5 90 "$K" k & cut dress 1782043319 0.3 90 "$K" k & cut flat 1782043446 1.8 90 "$K" k & cut clutch 1782507968 0.6 90 "$K" k & wait
cut denim 1782042976 1 100 "$K" k & cut podium 1782042800 1 90 "$K" k & cut neck 1782042784 1 90 "crop=420:747:120:0,$K" k & cut shoes 1253369547 6.6 80 "$K" k & wait
cut suit 1521766337 17.2 110 "$V" src & cut store 1782043154 0.4 200 "$V" src & cut shoot 1657823210 24.6 145 "$V,$(up 230)" src & wait
cut bag 1782042653 0.3 190 "$V" src & cut desk 824842470 8 150 "$V" src & cut sew 2000022829 0.3 130 "$V" src & cut joy 368619993 36.4 140 "crop=1215:2160:1290:0,$V,$(up 200)" src & wait
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="crop=iw:iw*5/6:0"
ffmpeg -nostdin -v error -y -ss 8 -t 2 -i $W/k/1521766337.mov -ss 1 -t 2 -i $W/k/1782507968.mov -ss 1 -t 2.4 -i $W/k/1782043319.mov -filter_complex "[0:v]$P,fps=25[a];[1:v]$P,fps=25[b];[2:v]$P,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 155 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 1.5 -t 2 -i $W/k/1782507968.mov -ss 1 -t 2 -i $W/k/1782042784.mov -ss 7 -t 2.6 -i $W/k/1253369547.mov -filter_complex "[0:v]$C:360,scale=720:600,setsar=1,$G,fps=25[a];[1:v]$C:0,scale=720:600,setsar=1,$G,fps=25[b];[2:v]$C:560,scale=720:600,setsar=1,$G,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 160 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 2.5 -i $W/k/1782507968.mov -frames:v 1 -vf "crop=720:470:0:330,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
