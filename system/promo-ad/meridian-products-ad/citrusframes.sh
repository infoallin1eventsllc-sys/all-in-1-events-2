#!/bin/bash
# Frames for the event planner ad, citrus supper at golden hour (ad.html#v=first&look=citrus, citrus.js). use: citrusframes.sh <folder with src/> <out>   (render with LOOK=citrus SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026, <folder>/src/<id>.mov (4K) or <id>-hd.mov (the HD copy, already upright):
#   lemon 756022617 lemons and glasses in the sun   table 535941250, web 535941132 a long table set with citrus and greens   flo 778384900 a florist ties a bouquet
#   roof 1686559508 a toast on a roof at golden hour   bulb 477735601 party bulbs at dusk   spark 447726243 friends with sparklers on a roof   dance 560010127 friends dancing under string lights
set -e
W=$1/src;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/$2 -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }
V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1"; G="eq=contrast=1.05:saturation=1.18"; W1="eq=contrast=1.08:saturation=1.35:gamma_r=1.05:gamma_b=.94"
cut lemon 756022617.mov 0.4 110 "$V,$G" & cut table 535941250-hd.mov 0.3 110 "$V,$G" & cut web 535941132-hd.mov 0.2 150 "$V,$G" & cut flo 778384900-hd.mov 1 150 "$V,$G" & wait
cut roof 1686559508-hd.mov 1.2 130 "crop=1080:1920:0:90,$V,$G" & cut bulb 477735601.mov 0.5 120 "crop=1215:2160:1440:0,$V,$G" & cut spark 447726243.mov 1.6 100 "crop=1215:2160:1590:0,$V,$W1" & wait
mkdir -p $O/phone $O/cardad
A="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1"
ffmpeg -nostdin -v error -y -ss 2 -t 1.6 -i $W/756022617.mov -ss 2.2 -t 1.8 -i $W/1686559508-hd.mov -ss 3.5 -t 2 -i $W/447726243.mov -filter_complex "[0:v]$A,$G,fps=25,trim=duration=1.4[a];[1:v]$A,$G,fps=25,trim=duration=1.5[b];[2:v]crop=1051:2160:1660:0,$A,$W1,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 120 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 1 -t 1.6 -i $W/535941250-hd.mov -ss 13 -t 1.8 -i $W/560010127.mov -ss 4 -t 2 -i $W/447726243.mov -filter_complex "[0:v]crop=1080:900:0:700,$C,$G,fps=25,trim=duration=1.4[a];[1:v]crop=2592:2160:900:0,$C,$W1,fps=25,trim=duration=1.5[b];[2:v]crop=2592:2160:1100:0,$C,$W1,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 120 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 3 -i $W/756022617.mov -frames:v 1 -vf "$G" -q:v 2 $O/lemon.jpg & ffmpeg -nostdin -v error -y -ss 3 -i $W/535941250-hd.mov -frames:v 1 -vf "$G" -q:v 2 $O/table.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
