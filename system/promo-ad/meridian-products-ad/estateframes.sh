#!/bin/bash
# Frames for the real estate ad (ad.html#v=first&look=estate, estate.js). use: estateframes.sh <folder with src/> <out>   (render with LOOK=estate SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026, <folder>/src/<id>.mov (4K) or <id>-hd.mov (already upright):
#   door 1766839420 a glass door opens onto a yard   greet, card and q2 1526599045 an agent welcomes two buyers at a front door   web 694057894 a living room   ad 277813057 a kitchen
#   crm 320187671 an agent with a tablet in front of a house   q1 792620918 homes from above   hire 1574276935 an agent talks with two people on a lawn
#   q3 498616351 an agent shows a bright room   q4 577276218 keys change hands   you 1149716754 an agent holds up keys   sold 490729823 an agent with a SOLD sign (digital card)
set -e
W=$1/src;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/$2 -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }
V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1"; G="eq=contrast=1.04:saturation=1.08"; c(){ echo "crop=1215:2160:$1:0,$V,$G"; }
cut door 1766839420-hd.mov 4.5 120 "fps=25,$V,$G" & cut greet 1526599045.mov 0.6 90 "$V,$G" & cut web 694057894-hd.mov 0.2 180 "$V,$G" & wait
cut ad 277813057.mov 5 170 "$(c 1500)" & cut card 1526599045.mov 13 150 "$V,$G" & cut crm 320187671.mov 1 190 "$(c 1250)" & wait
cut hire 1574276935-hd.mov 7 190 "crop=1080:1920:0:128,$V,$G" & cut q1 792620918-hd.mov 5 70 "$V,$G" & cut q2 1526599045.mov 4.4 70 "$V,$G" & wait
cut q3 498616351.mov 9 70 "$(c 1200)" & cut q4 577276218.mov 3 80 "$(c 1700)" & cut you 1149716754.mov 5 160 "fps=30,$(c 1540)" & wait
mkdir -p $O/phone $O/cardad
A="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 5 -t 2.2 -i $W/694057894-hd.mov -ss 10 -t 2.2 -i $W/277813057.mov -ss 6 -t 2.4 -i $W/1149716754.mov -filter_complex "[0:v]$A,fps=25,trim=duration=2[a];[1:v]crop=1051:2160:1500:0,$A,fps=25,trim=duration=2[b];[2:v]crop=1051:2160:1380:0,$A,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 150 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 2 -t 2.2 -i $W/694057894-hd.mov -ss 5 -t 2.2 -i $W/490729823.mov -ss 5 -t 2.6 -i $W/1149716754.mov -filter_complex "[0:v]crop=1080:900:0:760,$C,fps=25,trim=duration=2[a];[1:v]crop=2592:2160:0:0,$C,fps=25,trim=duration=2[b];[2:v]crop=2592:2160:760:0,$C,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 150 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 5 -i $W/277813057.mov -frames:v 1 -vf "scale=1400:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
