#!/bin/bash
# Frames for the new-business ad (ad.html#v=first&look=startup, startup.js). use: startupframes.sh <work folder> <out>   (render with LOOK=startup SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026: <work>/src/<id>.mov (4K, or HD filmed upright).
#   open 507436623 a woman turns her door sign from CLOSED to OPEN   door 316410861 an owner in front of her shop   web 857088856 baker with a tray of pastries
#   ad 511559258 florist with two bouquets   card 480141237 bakery owner behind his counter   crm 1626607202 florist taking an order by phone (HD, upright)   hire 398144840 man at a laptop at home
#   shop 464408649 an OPEN sign on a shop door   studio 464995217 potter at the wheel   truck 461141925 a customer pays at a food truck   store 507955911 online seller with her parcels (filmed at 50)
#   you 575596966 owner in an apron, arms crossed (HD, upright)
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/src/$2.mov -fps_mode passthrough -frames:v $4 -vf "$5" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name clip start frames filter
G="eq=contrast=1.04:saturation=1.06"; V="scale=1080:1920:flags=lanczos:force_original_aspect_ratio=increase:out_range=tv,crop=1080:1920,$G"
# room for the sign above the head: the picture moves down and a soft mirror of its own top fills the space
up(){ echo "split[a][b];[b]crop=1080:$1:0:0,vflip,gblur=sigma=22[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
# the same when the head is near the top: the space is filled from the top rows only (up2 <space> <rows>), so no second head shows
up2(){ echo "split[a][b];[b]crop=1080:$2:0:0,vflip,scale=1080:$1:flags=bilinear,gblur=sigma=40[t];[a]crop=1080:$((1920-$1)):0:0[p];[t][p]vstack"; }
# the picture moves up instead (the mock-up covers the bottom): a mirror of its own bottom fills the space
dn(){ echo "split[a][b];[a]crop=1080:$((1920-$1)):0:$1[p];[b]crop=1080:$1:0:$((1920-$1)),vflip,gblur=sigma=8[t];[p][t]vstack"; }
# The feed and square shapes (use: startupframes.sh <work> <out> 4x5|1x1): the same clips cut wider, full height, so each person sits where the tall one has them,
# only smaller. Frames go to <out>/f45 or <out>/f11. The two clips filmed upright (crm, you) are cut from their own height instead.
if [ "$3" = 4x5 ] || [ "$3" = 1x1 ]; then
 if [ $3 = 4x5 ]; then CW=1728;HH=1350;O=$O/f45;YC=328;YY=130;K=703; else CW=2160;HH=1080;O=$O/f11;YC=540;YY=230;K=562; fi
 mkdir -p $O; x(){ echo $(($1+607-CW/2)); }; VV="scale=1080:$HH:flags=lanczos:out_range=tv,setsar=1,$G"
 u2(){ local sp=$(($1*K/1000/2*2)) r=$(($2*K/1000/2*2)); echo "split[a][b];[b]crop=1080:$r:0:0,vflip,scale=1080:$sp:flags=bilinear,gblur=sigma=30[t];[a]crop=1080:$((HH-sp)):0:0[p];[t][p]vstack"; }
 cut open 507436623 1.15 75 "crop=$CW:2160:$(x 1651):0,$VV" & cut door 316410861 1.6 100 "crop=$CW:2160:$(x 1802):0,$VV" & cut web 857088856 4.4 154 "crop=$CW:2160:$(x 1313):0,$VV,$(u2 420 50)" & wait
 cut ad 511559258 0.2 140 "crop=$CW:2160:$(x 919):0,$VV,eq=gamma=1.3" & cut card 480141237 4.2 145 "crop=$CW:2160:$(x 1430):0,$VV" & cut crm 1626607202 0 161 "crop=1080:$HH:0:$YC,setsar=1,$G" & wait
 cut hire 398144840 1.0 170 "crop=$CW:2160:$(x 1273):0,$VV,$(u2 240 40)" & cut shop 464408649 7.6 45 "crop=$CW:2160:$(x 1248):0,$VV" & cut studio 464995217 5.6 45 "crop=$CW:2160:$(x 1843):0,$VV,eq=gamma=1.35" & wait
 cut truck 461141925 1.0 45 "crop=$CW:2160:$(x 900):0,$VV" & cut store 507955911 4.0 90 "crop=$CW:2160:$(x 1690):0,$VV" & cut you 575596966 0.5 120 "crop=1080:$HH:0:$YY,setsar=1,$G" & wait
 exit 0
fi
cut open 507436623 1.15 75 "crop=1215:2160:1651:0,$V" & cut door 316410861 1.6 100 "crop=1215:2160:1802:0,$V" & cut web 857088856 4.4 154 "crop=1215:2160:1313:0,$V,$(up2 420 50)" & wait
cut ad 511559258 0.2 140 "crop=1215:2160:919:0,$V,eq=gamma=1.3" & cut card 480141237 4.2 145 "crop=1215:2160:1430:0,$V" & cut crm 1626607202 0 161 "$V,$(dn 140)" & wait
cut hire 398144840 1.0 170 "crop=1215:2160:1273:0,$V,$(up2 240 40)" & cut shop 464408649 7.6 45 "crop=1215:2160:1248:0,$V" & cut studio 464995217 5.6 45 "crop=1215:2160:1843:0,$V,eq=gamma=1.35" & wait
cut truck 461141925 1.0 45 "crop=1215:2160:900:0,$V" & cut store 507955911 4.0 90 "crop=1215:2160:1690:0,$V" & cut you 575596966 0.5 120 "$V,$(up 140)" & wait
# the video ad on the phone (the florist) and the commercial on the digital card (the bakery): three shots each, 25 a second
mkdir -p $O/phone $O/cardad
P="scale=540:1110:force_original_aspect_ratio=increase,crop=540:1110,setsar=1,$G"; C="scale=720:600,setsar=1,$G"
ffmpeg -nostdin -v error -y -ss 3.6 -t 2.1 -i $W/src/511559258.mov -ss 1 -t 2 -i $W/src/1626607202.mov -ss 5.3 -t 2.2 -i $W/src/511559258.mov -filter_complex "[0:v]crop=1051:2160:1280:0,$P,eq=gamma=1.3,fps=25,trim=duration=2[a];[1:v]$P,fps=25[b];[2:v]crop=526:1080:1300:1080,$P,eq=gamma=1.25,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 155 -pix_fmt yuvj420p -q:v 2 $O/phone/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 0.2 -t 2 -i $W/src/480141237.mov -ss 6.4 -t 2 -i $W/src/857088856.mov -ss 0.8 -t 2.6 -i $W/src/857088856.mov -filter_complex "[0:v]crop=2592:2160:380:0,$C,fps=25[a];[1:v]crop=2592:2160:700:0,$C,fps=25[b];[2:v]crop=2592:2160:624:0,$C,fps=25[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -frames:v 160 -pix_fmt yuvj420p -q:v 2 $O/cardad/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 6 -i $W/src/480141237.mov -frames:v 1 -vf "crop=3300:2160:270:0,scale=1200:-2:flags=lanczos,$G" -q:v 2 $O/photo.jpg & wait
echo "phone $(ls $O/phone | wc -l) cardad $(ls $O/cardad | wc -l)"
