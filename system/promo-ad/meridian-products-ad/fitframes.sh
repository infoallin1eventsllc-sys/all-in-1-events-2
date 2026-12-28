#!/bin/bash
# Frames for the gyms and trainers ad (ad.html#v=first&look=fit, fit.js). use: fitframes.sh <work folder> <out>   (render with LOOK=fit SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026: <work>/src/<id>.mov (4K; "upright" = filmed tall).
#   lift 452840404 a man on the battle ropes   coach 596554557 a man in a hoodie looks at the camera, boxing club   web 513481720 a trainer coaches a pulldown
#   ad 401489526 a class does plank rows   card 1374455597 trainer and client high five (upright)   crm 1903331874 a trainer with a tablet beside a treadmill (upright, punched in)
#   hire 619163203 an instructor with two members (upright)   q1 187826397 a man on the shoulder press   q2 805553405 a yoga class (upright, filmed at 50)
#   q3 226490399 a woman hits the coach's pads   q4 444968062 a trainer corrects a dumbbell row   you 439110123 a pair of trainers, arms crossed, smiling
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames filter
G="eq=contrast=1.05:saturation=1.0"; V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1,$G"; c(){ echo "crop=1215:2160:$1:0,$V"; }
# the product bar sits at the top of this ad, so a clip whose faces are high moves down; the space is filled from its own top rows (up2 <space> <rows>)
up2(){ echo "split[a][b];[b]crop=1080:$2:0:0,vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
cut lift 452840404 1 115 "$(c 700)" & cut coach 596554557 0.4 120 "$(c 1313)" & cut web 513481720 6 225 "$(c 1044),$(up2 120 50)" & wait
cut ad 401489526 3 190 "$(c 1543),$(up2 200 60)" & cut card 1374455597 4.2 155 "$V,$(up2 250 60)" & cut crm 1903331874 8.6 180 "crop=1210:2150:950:0,$V,$(up2 150 60)" & wait
cut hire 619163203 3 240 "crop=2160:3840:0:0,$V" & cut q1 187826397 6 70 "$(c 1774)" & cut q2 805553405 6 70 "fps=25,$V" & wait
cut q3 226490399 1 80 "$(c 1774)" & cut q4 444968062 7 90 "$(c 1031)" & wait
# the closing pair do not fit a tall crop together: they are cut wider (1900 across), set in the middle, and the frame above and below is their own picture, blurred and darkened
mkdir -p $O/you; ffmpeg -nostdin -v error -y -f lavfi -i "color=black:s=1080x1228,format=gray,geq=lum='255*min(1,min(Y,1227-Y)/150)'" -frames:v 1 $O/mask.png
ffmpeg -nostdin -v error -y -ss 6.5 -i $W/src/439110123.mov -loop 1 -i $O/mask.png -fps_mode passthrough -frames:v 180 -filter_complex "[0:v]crop=1900:2160:1150:0,scale=1080:1228:flags=lanczos:out_range=tv,setsar=1,$G,split[s][b];[b]scale=1689:1920,crop=1080:1920,gblur=sigma=45,eq=brightness=-0.22[bg];[1:v]format=gray[m];[s][m]alphamerge[fg];[bg][fg]overlay=0:400:shortest=1" -pix_fmt yuvj420p -q:v 2 $O/you/%04d.jpg; echo "you $(ls $O/you | wc -l)"
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 3 -t 2.1 -i $W/src/452840404.mov -ss 2 -t 2.1 -i $W/src/226490399.mov -ss 7 -t 2.4 -i $W/src/401489526.mov -filter_complex "[0:v]crop=1051:2160:480:0,$P,fps=25,trim=duration=2[a];[1:v]crop=1051:2160:1850:0,$P,fps=25,trim=duration=2[b];[2:v]crop=1051:2160:640:0,$P,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 155 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 9 -t 2 -i $W/src/187826397.mov -ss 9 -t 2 -i $W/src/805553405.mov -ss 9 -t 2.6 -i $W/src/439110123.mov -filter_complex "[0:v]crop=2592:2160:1100:0,$C,fps=25,trim=duration=2[a];[1:v]crop=2160:1800:0:700,$C,fps=25,trim=duration=2[b];[2:v]crop=2100:1750:1050:100,$C,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 160 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 9 -i $W/src/439110123.mov -frames:v 1 -vf "crop=2700:1800:800:60,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
