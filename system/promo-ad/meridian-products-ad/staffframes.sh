#!/bin/bash
# Frames for the staffing agency ad (ad.html#v=first&look=staffing, staffing.js). use: staffframes.sh <work folder> <out>   (render with LOOK=staffing SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026: <work>/src/<id>.mov (HD or 4K), <work>/k/<id>.mov (720).
#   fork 522890356 forklift driver (HD)   nurse 746939823 nurse, arms crossed (720, upright)   desk 1868875511 hotel front desk (720, upright)
#   hat 603299211 woman in a yellow hard hat (4K)   meet 502074776 recruiter in an interview (4K)   weld 755271072 welder (HD, upright)
#   call 2021707441 receptionist on the phone (4K)   crm 755642640 office worker typing (HD, upright)   hire 491356249 a candidate shakes hands at the interview (4K)
#   ware 628908807 warehouse worker with a scanner (HD)   med 1959496369 healthcare team (720, upright)   office 751692920 woman at a laptop who looks up and smiles (HD, upright)
#   chef 624258909 chef at the pan (HD)   team 598557110 three workers, arms crossed (4K)   also: 496253177 two workers (HD), 312971706 nurse close up (720)
# Clips filmed at 50 or 60 play slower here. staffing.js knows each clip's playing speed.
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/$6/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames filter folder
G="eq=contrast=1.04:saturation=1.06"; K="scale=720:1280:flags=lanczos:force_original_aspect_ratio=increase:out_range=tv,crop=720:1280,$G"; V="scale=1080:1920:flags=lanczos:force_original_aspect_ratio=increase:out_range=tv,crop=1080:1920,$G"
# room for the badge above the head: the picture moves down and a soft mirror of its own top fills the space
up(){ echo "split[a][b];[b]crop=1080:$1:0:0,vflip,gblur=sigma=22[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
cut fork 522890356 0.2 90 "crop=607:1080:960:0,$K" src & cut nurse 746939823 0.5 90 "$K" k & cut desk 1868875511 8 90 "$K" k & cut med 1959496369 4 90 "$K" k & wait
cut ware 628908807 9.2 90 "crop=607:1080:250:0,$K" src & cut office 751692920 9 90 "$K,eq=gamma=1.18" src & cut chef 624258909 0.3 80 "crop=607:1080:492:0,$K" src & cut weld 755271072 2 145 "$V" src & wait
cut hat 603299211 0 125 "crop=1215:2160:1006:0,$V" src & cut meet 502074776 0.3 175 "crop=1215:2160:2080:0,$V,$(up 300)" src & cut call 2021707441 0.2 180 "crop=1215:2160:845:0,$V,$(up 220)" src & wait
cut crm 755642640 0.5 195 "$V,$(up 130)" src & cut hire 491356249 2.5 175 "crop=1215:2160:1000:0,$V,$(up 150)" src & cut team 598557110 1 140 "crop=1215:2160:1152:0,$V" src & wait
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 0.5 -t 4 -i $W/src/522890356.mov -ss 1 -t 2 -i $W/k/746939823.mov -ss 1 -t 2.4 -i $W/k/603299211.mov -filter_complex "[0:v]crop=607:1080:960:0,$P,setpts=N/25/TB,fps=25,trim=duration=2[a];[1:v]$P,fps=25[b];[2:v]crop=405:720:335:0,$P,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 155 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 3 -t 2 -i $W/src/496253177.mov -ss 3 -t 2 -i $W/k/312971706.mov -ss 0.5 -t 2.6 -i $W/src/624258909.mov -filter_complex "[0:v]crop=1296:1080:312:0,$C,fps=25[a];[1:v]crop=864:720:208:0,$C,fps=25[b];[2:v]crop=1296:1080:150:0,$C,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 160 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 3 -i $W/src/496253177.mov -frames:v 1 -vf "crop=1650:1080:135:0,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
