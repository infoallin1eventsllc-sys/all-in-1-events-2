#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the poster ad (ad.html#v=first&look=ink|paper|shops|wall, render.cjs with LOOK= SKY=<out>).
# use: posterframes.sh <folder with the .mov files> <out>        (9:16, 30 fps; the clips are not kept in git)
# Free collection, licensed 21 Dec 2026. wall: leaves 921356227. paper: orange 727903038.
# shops: baker 1173674740 (opening and close), garden 624566137, florist 790160597, mechanic 1361764686, barber 522257825, carpenter 521446884.
# ink: 780582479 (replaced the wall look, 21 Dec: Otis did not like the sunlit wall).
# Also licensed, unused: 393899902 ink, 750870014 blue fabric, 792347110 water, 541366920 palm shadow, 1191589081 and 786388729 printing press, 507337351 open sign.
set -e
D=$1;O=$2;V="fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920"
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -stream_loop ${6:-0} -ss $3 -i $D/$2.mov -frames:v $5 -vf "setpts=PTS/$4,$V${7:+,$7}" -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name file start speed frames loops grade
cut wall  leaves    0   1    770 4 "curves=all='0/0.42 0.35/0.62 0.85/0.9 1/0.97',colorchannelmixer=rr=1.05:bb=0.9" &      # shadows lifted so black type stays sharp over them
cut paper orange    0   1    770 4 "" &
cut ink   inkdark   3.0 0.735 765 0 "eq=contrast=1.12:brightness=-0.05:saturation=1.2,hue=h=9" &      # starts as the ink enters; slowed so it still billows at the last word
wait
cut hook  baker     0.2 1    110 0 "" & cut web  garden   2.0 1 110 0 "" & cut ad   florist  1.0 1 110 0 "" & cut card mechanic 4.6 1 110 0 "eq=brightness=0.07:contrast=1.08" & wait
cut crm   barber    0.2 1    150 0 "eq=brightness=0.1:contrast=1.1:saturation=1.15" & cut hire carpenter 0.2 1 140 0 "eq=brightness=0.13:contrast=1.12:saturation=1.2" & cut all  baker 6.0 1 140 0 "" & wait
