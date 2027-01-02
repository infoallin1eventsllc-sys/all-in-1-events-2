#!/bin/bash
# Cuts the eight licensed Adobe Stock clips (free collection) into frames for ad.html. use: clips.sh <folder with <id>.mov> <out folder>
# One line per scene: name, clip id, start second, frames, scale, left crop, top crop, first canvas row, look (bad = vermilion two-tone, good = own colours, wash = blue two-tone)
S=$1;O=$2
bad="hue=s=0,eq=contrast=1.18,format=rgb24,lutrgb=r='if(lt(val,120),24+val*1.9,min(255,252+(val-120)*.03))':g='if(lt(val,120),8+val*.50,68+(val-120)*1.15)':b='if(lt(val,120),14+val*.10,26+(val-120)*1.35)'"
good="eq=contrast=1.05:saturation=1.12"
wash="gblur=16,hue=s=0,eq=contrast=1.1,format=rgb24,lutrgb=r='8+val*.22':g='14+val*.36':b='70+val*.72'"
cut(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete; eval L=\$$9; ffmpeg -nostdin -v error -y -ss $3 -i $S/$2.mov -frames:v $4 -vf "fps=30,scale=iw*$5:-2:flags=lanczos,crop=1080:$((1920-$8)):$6:$7,$L,format=yuvj420p" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1 | wc -l); }
# landscape clips are 1080 tall; scale 1.6 with the first row at 260 keeps the head inside the middle square
cut hook 486984569 8.2 105 1.6 1300 40 230 bad &
cut s1 367071357 3.0 100 1.6 700 20 230 bad &
cut f1 431502842 3.5 110 1.74 830 40 90 good &
cut s2 879822854 4.6 95 1.6 1400 20 230 bad & wait
cut f2 547782415 3.0 95 1.78 1060 0 0 good &
cut s3 1868371996 19.0 115 1.5 190 130 0 bad &
cut f3 642317878 2.0 125 1.5 120 180 0 good &
cut all 642317878 7.0 95 1.3 160 120 0 wash &
cut call 1296155363 1.2 145 1.5 2500 150 0 good & wait
