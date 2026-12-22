#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the car wash ad (ad.html#v=first&look=wash, render.cjs with TRADE=wash LOOK=wash SKY=<out>).
# use: washframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026. Women at the wash in everyday and work clothes, having fun:
# hook 475403026 woman with the pressure washer (4K), web 401177694 foam on a red car (HD), ad 478833653 (mirrored) laughing high-five at the wash (4K),
# card 1787931193 (mirrored, so the phone does not cover her) woman washing a windshield under a blue sky (4K), crm 811430579 happy woman hugging her clean car (4K),
# hire 511294842 three friends laughing (4K), all 478833653 again, wide: the high-five lands. photo.jpg, for the mock-ups: 787334657 red sports car (HD).
# Also licensed, unused: 1953911751 and 407510842 woman washing a motorcycle, 469761834 wiping glass, 257280769 happy driver, 229440139 sponge, 481487976 foam on a window, 755377731 red convertible, 839064525 red car under the spray.
# Every source frame becomes one 30 fps frame. Each scene is 1080 wide; its height is what the foam leaves open (buildWash, FH).
set -e
D=$1;O=$2
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -fps_mode passthrough -frames:v $4 -vf "crop=$5,scale=$6:flags=lanczos:out_range=tv${7:+,$7}" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames crop size grade
P="eq=contrast=1.05:brightness=0.02:saturation=1.22"
cut hook 475403026  0.6 130 2240:2160:900:0    1080:1042 "$P" & cut web  401177694 7 130 1080:1000:560:60 1080:1000 "$P" & cut ad   478833653 3.4 130 2333:2160:1420:0 1080:1000 "hflip,$P,eq=gamma=1.18" & wait
cut card 1787931193 7   130 1836:1700:1250:0   1080:1000 "hflip,$P" & cut crm  811430579 2 155 2160:2000:0:1090 1080:1000 "$P" & cut hire 511294842 0.3 150 2333:2160:1000:0 1080:1000 "$P" & wait
cut all  478833653 3.55 138 2480:2160:860:0 1080:940 "$P,eq=gamma=1.18" & ffmpeg -nostdin -v error -y -ss 7 -i $D/787334657.mov -frames:v 1 -vf "crop=1080:1500:0:0,$P" -q:v 2 $O/photo.jpg & wait
