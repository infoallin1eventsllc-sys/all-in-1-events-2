#!/bin/bash
# Frames for the cleaning services ad (ad.html#v=first&look=clean, clean.js). use: cleanframes.sh <work folder> <out>   (render with LOOK=clean SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 30 Dec 2026: <work>/src/<id>.mov (4K; "upright" = filmed tall).
#   wipe 1882105219 yellow-gloved hands spray and wipe a light wood table (upright)   room 497463325 a bright living room, white sofa, sun on the blinds
#   web 1526478568 a woman in an apron mops a glossy white floor (upright)   ad 514892638 a woman in orange gloves sprays and wipes a table (stay inside 0 to 10 s)
#   card 829437564 a smiling cleaner in a turquoise apron holds a tub of supplies (upright, 9.0 s long)   crm 567903690 a customer on a sofa with a tablet (upright)
#   hire and you 1893773883 three cleaners in green aprons work together (0 to 7 s), then one smiles and gives a thumbs-up to the camera (from 8 s) (upright)
#   q1 833564052 a cleaner makes a bed (upright)   q2 705401615 a window washer with a squeegee by an office glass wall (upright, 50 a second)
#   q3 564655243 two people wash a window in an empty apartment   q4 1844814329 an extraction nozzle pulls foam across upholstery (upright, phone footage)
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames filter
G="eq=contrast=1.04:saturation=1.07"; D="eq=contrast=1.04:saturation=1.07:gamma=1.12"   # D: the dimmer clips
V="scale=1080:1920:flags=lanczos:out_range=tv,setsar=1"; c(){ echo "crop=1215:2160:$1:0,$V"; }
# the product screen sits at the top and the card at the bottom, so a clip's subject is moved to show between them; the space left is filled from the clip's own edge, blurred
up2(){ echo "split[a][b];[b]crop=1080:$2:0:0,vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }                 # down by $1
dn2(){ echo "split[a][b];[b]crop=1080:$2:0:$((1920-$2)),vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:$1[p];[p][t]vstack"; }     # up by $1
rt2(){ echo "split[a][b];[b]crop=$2:1920:0:0,hflip,scale=$1:1920:flags=bilinear,gblur=sigma=40[t];[a]crop=$((1080-$1)):1920:0:0[p];[t][p]hstack"; }                 # right by $1
# ad: her face fills a tall crop, so this clip is shown wider (1822 px of its width), set at 300 to 1580 down the frame, with its own top and bottom rows blurred above and below
WIDE="crop=1822:2160:960:0,scale=1080:1280:flags=lanczos:out_range=tv,setsar=1,split=3[a][b][d];[b]crop=1080:50:0:0,vflip,scale=1080:300:flags=bilinear,gblur=sigma=40[t];[d]crop=1080:50:0:1230,vflip,scale=1080:340:flags=bilinear,gblur=sigma=40[u];[t][a][u]vstack=3"
cut wipe 1882105219 2.2 120 "$V,$G" & cut room 497463325 3.0 130 "$(c 417),$G" & cut web 1526478568 0.5 220 "$V,$G,$(up2 330 60)" & wait
cut ad 514892638 0.2 220 "$WIDE,$G" & cut card 829437564 0 220 "$V,$G,$(rt2 250 60)" & cut crm 567903690 6.5 215 "crop=2160:3840:0:128,$V,$G" & wait
cut hire 1893773883 0 180 "$V,$G,$(up2 300 60)" & cut you 1893773883 8.0 118 "$V,$G" & cut q1 833564052 14.0 80 "$V,$D" & wait
cut q2 705401615 0.5 80 "fps=25,$V,$G" & cut q3 564655243 10.5 80 "$(c 1812),$G" & cut q4 1844814329 0.3 90 "fps=30,$V,$D" & wait
# the video ad on the phone and the commercial on the digital card: three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600:force_original_aspect_ratio=increase,crop=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 4.2 -t 2.1 -i $W/src/1882105219.mov -ss 12 -t 2.1 -i $W/src/564655243.mov -ss 8.6 -t 2.4 -i $W/src/1893773883.mov -filter_complex "[0:v]$P,fps=25,trim=duration=2.1,setpts=PTS-STARTPTS[a];[1:v]crop=1051:2160:1894:0,$P,fps=25,trim=duration=2.1,setpts=PTS-STARTPTS[b];[2:v]$P,fps=25,trim=duration=2.4,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1[o]" -map "[o]" -frames:v 160 -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 5 -t 2 -i $W/src/497463325.mov -ss 4 -t 2 -i $W/src/1526478568.mov -ss 3 -t 2.6 -i $W/src/829437564.mov -filter_complex "[0:v]crop=2592:2160:0:0,$C,fps=25,trim=duration=2,setpts=PTS-STARTPTS[a];[1:v]crop=2160:1800:0:1100,$C,fps=25,trim=duration=2,setpts=PTS-STARTPTS[b];[2:v]crop=2160:1800:0:150,$C,fps=25,trim=duration=2.6,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1[o]" -map "[o]" -frames:v 165 -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 6 -i $W/src/497463325.mov -frames:v 1 -vf "crop=3300:2160:0:0,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
