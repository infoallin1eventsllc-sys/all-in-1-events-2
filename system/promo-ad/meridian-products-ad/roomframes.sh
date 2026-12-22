#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the home showcase lineup ad (BG=rooms SKY=<out>, render.cjs v=lineup). 9:16.
# use: roomframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026, the wide ones downloaded in 4K so the phone-shape crop stays sharp:
# rough 187818441 (4K, a remodel under way), web 277813057 (4K, kitchen), ad 1787844691 (bath), card 607167782 (stairs),
# crm 590658946 (4K, living room), hire 501287642 (4K, a new house frame being measured), all 846481361 (terrace and pool).
# Also licensed, unused: 1969535400 framing and pipes, 504944030 and 369951568 kitchens, 487362452 bath, 478433781 apartment, 787759161 villa, 506032565 house.
# Every source frame becomes one 30 fps frame, so nothing judders (24 and 25 fps clips run a little fast, 48 to 60 fps ones slow).
set -e
D=$1;O=$2
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -fps_mode passthrough -frames:v $5 -vf "scale=-2:1920:flags=lanczos:out_range=tv,crop=1080:1920:iw*$4:0${6:+,$6}" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start left-edge frames grade
cut rough 187818441  3   .44 110 "eq=contrast=1.06:saturation=1.08" & cut web 277813057 0.6 .30 185 "eq=saturation=1.1" &
cut ad    1787844691 0.3  0   125 "eq=brightness=0.02:saturation=1.08" & cut card 607167782 10 0 145 "eq=brightness=-0.05:contrast=1.08:saturation=1.15" &
cut crm   590658946  3   .24 155 "eq=brightness=0.035:contrast=1.07:saturation=1.1,colorbalance=rm=.05:gm=-.02:rh=.03:gh=-.01" & cut hire 501287642 2.2 .54 168 "eq=contrast=1.04" & cut all 846481361 0.5 0 140 "eq=brightness=-0.02:saturation=1.05" & wait
