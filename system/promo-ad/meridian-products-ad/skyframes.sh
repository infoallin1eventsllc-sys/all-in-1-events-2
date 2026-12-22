#!/bin/bash
# Cuts the licensed Adobe Stock sky clips into frames for the day ad (ad.html#v=day&sky=film, render.cjs with SKY=<out>).
# use: skyframes.sh <folder with the .mov files> <out>        (9:16, 1080x1920, 30 fps; the clips are not kept in git)
# Free collection, licensed 21 Dec 2026: sunrise 481719382, dawn 503221610, noon 807720679, afternoon 841665478,
# sunset 571777436, night 539347938, pink 709773040. (Also licensed, unused: 547966630.)
set -e
D=$1;O=$2;V="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920"
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -frames:v $5 -vf "$6setpts=PTS/$4,fps=30,$V${7:+,$7}" -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name file start speed frames pre-crop grade
cut hook sunrise-481719382   0.9 1.55 118 "crop=1215:2160:1720:0," "eq=brightness=0.03:saturation=1.15" &
cut web  dawn-503221610      1.0 2.2  150 "" "" &
cut ad   noon-807720679      0.2 1.3  135 "" "eq=saturation=1.18:contrast=1.1:brightness=0.03" &
cut card afternoon-841665478 0.0 1.4  170 "" "" &
wait
cut crm  sunset-571777436    0.0 1.7  200 "" "" &
cut hire night-539347938     0.0 1.9  140 "" "eq=brightness=0.02:contrast=1.08" &
cut all  pink-709773040      2.0 3.0  164 "" "" &
wait
