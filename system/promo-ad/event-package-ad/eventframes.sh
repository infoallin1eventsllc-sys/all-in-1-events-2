#!/bin/bash
# Cuts the licensed Adobe Stock footage into frames for the event planner ad (events.html, eventrender.cjs with SKY=<out>).
# use: eventframes.sh <folder with <id>.mov and torah.jpg> <out>     (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026: wed 624988821 first dance (vertical), bar photo 321142459 "Boy hand reading the Jewish Torah at Bar Mitzvah",
# grad 1879628265 caps in the air (vertical), bday 208143392 children's garden party (4K), anniv 392590648 older couple dancing (4K),
# corp 2075315043 speaker and full hall (4K), plan 535941040 tables being laid, party 110130563 friends throwing confetti (4K).
# Also licensed, unused: 624989588, 1506202748, 623937733, 491296705, 1915816362, 1700639972, 453204182, 494536555, 1331441221, 370710771, 323276431, 506237731, 472858784.
# Every source frame becomes one 30 fps frame. Event scenes are 1080 x 1300, party is 1080 x 1920.
D=$1;O=$2
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -vf "crop=$5,scale=${7:-1080:1300}:flags=lanczos:out_range=tv,eq=$6" -fps_mode passthrough -frames:v $4 -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames crop grade size
G=contrast=1.05:saturation=1.08
cut wed 624988821 0.9 170 1080:1300:0:130 "contrast=1.04:brightness=.03:saturation=1.05" & cut grad 1879628265 3.7 170 1080:1300:0:150 $G & cut bday 208143392 0.2 170 1794:2160:1253:0 $G & cut anniv 392590648 0.1 170 1794:2160:1030:0 $G & wait
cut corp 2075315043 6 170 1794:2160:1230:0 "contrast=1.05:brightness=.03:saturation=1.05" & cut plan 535941040 0.5 170 897:1080:500:0 $G & cut party 110130563 4 190 1215:2160:1450:0 $G 1080:1920 & 
mkdir -p $O/bar; ffmpeg -nostdin -v error -y -i $D/torah.jpg -vf "crop=3722:4480:1450:0,scale=1620:1950:flags=lanczos,eq=contrast=1.05:saturation=1.08" -frames:v 1 -q:v 2 $O/bar/0001.jpg & wait
