#!/bin/bash
# Frames for the auto repair and tires ad (ad.html#v=first&look=garage, garage.js). use: garageframes.sh <work folder> <out>   (render with LOOK=garage SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 30 Dec 2026: <work>/src/<id>.mov (4K unless said).
#   lug 679250317 gloved hands, an impact wrench on a wheel nut, tyre tread beside it   lift 511360008 a mechanic works under a car on a lift, bright shop
#   web 332663386 a mechanic in a blue coat leans into an engine bay (from 17.5 s: a car-maker's badge shows before 14 s)   ad 511084918 a wheel spins on a balancer
#     (keep the crop where it is: the machine's maker's name is in the frame to the left of it)   card 251827077 a bearded mechanic, arms crossed, smiles (the camera
#     drifts, so the crop follows him)   crm 651150816 a mechanic works on a tablet beside a car (upright; from 4.6 s: a lift maker's name shows before that)
#   hire 509618010 two mechanics check an engine together (upright)   q1 439370247 oil poured through a funnel   q2 807393824 a brake disc and caliper (upright)
#   q3 786193112 a row of new tyre treads (upright, 50 a second)   q4 511359385 an alignment target fitted to a wheel (crop kept left of the wheel's centre cap)
#   you 493044816 a mechanic in a blue coverall, arms crossed, smiles
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames filter
G="eq=contrast=1.05:saturation=1.06"; D="eq=contrast=1.04:saturation=1.06:gamma=1.14"   # D: the darker clips, lifted to sit with the bright shop
V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1"; c(){ echo "crop=1215:2160:$1:0,$V"; }
# the product screen sits at the top of this ad, so a clip whose subject is high moves down; the space is filled from its own top rows (up2 <space> <rows>)
up2(){ echo "split[a][b];[b]crop=1080:$2:0:0,vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
cut lug 679250317 0.6 120 "$(c 1500),$D" & cut lift 511360008 1.5 130 "$(c 1697),$G" & cut web 332663386 17.5 180 "$(c 622),$G,$(up2 330 60)" & wait
cut ad 511084918 4.0 220 "$(c 1505),$G,$(up2 300 60)" & cut card 251827077 0.5 220 "crop=1215:2160:'1294+61.4*t':0,$V,$G" & cut crm 651150816 4.6 235 "$V,$G,$(up2 450 60)" & wait
cut hire 509618010 2.0 230 "crop=2160:3840:0:128,$V,$D,$(up2 380 60)" & cut q1 439370247 1.0 80 "$(c 929),$G" & cut q2 807393824 8.0 80 "$V,$G" & wait
cut q3 786193112 0.5 80 "fps=25,$V,$D" & cut q4 511359385 5.0 90 "$(c 737),$G" & cut you 493044816 2.5 200 "$(c 698),$G" & wait
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 3 -t 2.1 -i $W/src/511360008.mov -ss 6 -t 2.1 -i $W/src/511084918.mov -ss 5 -t 2.4 -i $W/src/493044816.mov -filter_complex "[0:v]crop=1051:2160:1779:0,$P,fps=25,trim=duration=2.1,setpts=PTS-STARTPTS[a];[1:v]crop=1051:2160:1587:0,$P,fps=25,trim=duration=2.1,setpts=PTS-STARTPTS[b];[2:v]crop=1051:2160:780:0,$P,fps=25,trim=duration=2.4,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1[o]" -map "[o]" -frames:v 160 -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 9 -t 2 -i $W/src/807393824.mov -ss 0.6 -t 2 -i $W/src/786193112.mov -ss 2 -t 2.6 -i $W/src/251827077.mov -filter_complex "[0:v]crop=2160:1800:0:900,$C,fps=25,trim=duration=2,setpts=PTS-STARTPTS[a];[1:v]crop=2160:1800:0:1000,$C,fps=25,trim=duration=2,setpts=PTS-STARTPTS[b];[2:v]crop=2592:2160:1100:0,$C,fps=25,trim=duration=2.6,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1[o]" -map "[o]" -frames:v 165 -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 20 -i $W/src/332663386.mov -frames:v 1 -vf "crop=3300:2160:200:0,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
