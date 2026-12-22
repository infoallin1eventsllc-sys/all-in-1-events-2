#!/bin/bash
# Frames for the barbecue and Southern kitchen ad (ad.html#v=first&look=bbq, bbq.js). use: bbqframes.sh <work folder> <out>   (render with LOOK=bbq SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 22 Dec 2026, saved as <work>/src/<id>.mov (4K; 500413272 comes at 608 x 1080), <work>/k720/<id>.mov, <work>/img/<id>.jpg (2400):
#   hook 120607122 ribs on the grill   web photo 221008350 brisket   ad 804081773 crawfish in the pot   card 500413272 an older man playing guitar on his porch
#   crm 750888158 ribs with mac, beans and slaw   hire 572622361 cook tasting her sauce (bbqcook.py)   all 656895912 family at the table   wall 2004053059 charred wood
#   phones: k720/449097810 crawfish; a frame of the hook ribs (website), img/334906810 fried catfish (card)
# People: Otis asked that everyone in this ad is African American. The three clips with people are the ones their makers label so.
# Licensed, unused: 486535693, 488888150, 530679350, 530654497, 516307599, 705301077, 1559685284, 613335357, 706182764, 752635346, 794805208, 1775103473, 488855105, 485146808, 323769064, 560918589 and photos 193089387 282735112 297810498 322862333 440248532 449746853 496520079 512625011
set -e
W=$1;O=$2;mkdir -p $O
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $W/$2 -fps_mode passthrough -frames:v $4 -vf "${8}crop=$5,scale=${6}:flags=lanczos:out_range=tv,$7" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name file start frames crop size grade [fps]; every source frame is one 30 fps frame unless fps is given
WARM="eq=contrast=1.06:saturation=1.1,colorbalance=rs=.03:bs=-.04:rm=.05:bm=-.06"
cut hook src/120607122.mov 2.6 130 1822:2160:1000:0 1080:1280 "eq=contrast=1.08:brightness=.03:saturation=1.12,colorbalance=rm=.04:bm=-.05" &
cut ad src/804081773.mov 1 130 1383:2300:172:250 1080:1796 "eq=contrast=1.22:brightness=-.09:saturation=1.35,colorbalance=rs=.05:bs=-.05:rm=.07:bm=-.06" & wait
cut card src/500413272.mov 6 130 506:656:0:73 1080:1400 "eq=contrast=1.06:brightness=-.04:saturation=.95,colorbalance=rs=.02:bs=.03:rm=.05:bm=-.05:rh=.04:bh=-.07,unsharp=5:5:.5" fps=30, &
cut crm src/750888158.mov 5 150 2160:3180:0:660 1080:1590 "eq=contrast=1.05:brightness=.03:saturation=1.12,colorbalance=rm=.03:bm=-.03" &
cut all src/656895912.mov 0.2 130 2011:2160:920:0 1080:1160 "eq=contrast=1.05:brightness=-.12:saturation=1.08,colorbalance=rs=.05:bs=-.05:rm=.07:bm=-.08:rh=.07:bh=-.13" & wait
cut pcraw k720/449097810.mov 2 150 352:720:520:0 720:1472 "$WARM" &
ffmpeg -nostdin -v error -y -ss 5 -i $W/src/2004053059.mov -frames:v 1 -vf "crop=1822:2160:900:0,scale=1080:1280,eq=contrast=1.05:brightness=-.02,colorbalance=rs=.05:bs=-.04:rm=.04:bm=-.03" -q:v 2 $O/wood.jpg &
ffmpeg -nostdin -v error -y -i $W/img/221008350.jpg -vf "scale=2000:-2,eq=contrast=1.08:brightness=-.05:saturation=1.12,colorbalance=rs=.05:bs=-.07:rm=.07:bm=-.08" -q:v 2 $O/brisket.jpg & ffmpeg -nostdin -v error -y -ss 9 -i $W/src/120607122.mov -frames:v 1 -vf "crop=3400:2160:440:0,scale=1400:-2,eq=contrast=1.06:brightness=.05:saturation=1.1" -q:v 2 $O/photo.jpg & ffmpeg -nostdin -v error -y -i $W/img/334906810.jpg -vf "crop=iw:iw*.95:0:ih*.36,scale=1000:-2" -q:v 2 $O/catfish.jpg & wait
python3 "$(dirname "$0")/bbqcook.py" $W/src/572622361.mov $O/wood.jpg $O/hire 7.6 140
