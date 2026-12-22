#!/bin/bash
# Cuts the licensed Adobe Stock clips into frames for the salon and studio ad (ad.html#v=lineup&bg=niche, render.cjs with BG=niche SKY=<out>).
# use: nicheframes.sh <folder with <id>.mov files> <out>      (the clips are not kept in git)
# Free collection, licensed 22 Dec 2026. One trade per product: hook 367525321 a customer delighted by her phone (4K), web 756000172 a blow-dry from above (HD, vertical),
# ad 435640845 barber (4K), card 1207484546 nails (4K), crm 498202304 spa head massage (4K), hire 513405773 skin care studio (4K), all 1939576130 friends arriving at a gym (HD, vertical).
# p-*.jpg are the pictures inside the mock-ups: 383386180 hair salon, 749514545 barber, 1268459950 nails, 645980011 spa, 780037705 skin care.
# Also licensed, unused: 619163203 and 605360319 gym, 509843395 barber, 511231630 massage, 478319758 and 694261957 facials, 822267703 nails, 507436623 open sign, 512882428 and 462081096 customers outside.
# Every source frame becomes one 30 fps frame. Scenes are 1080 x 1440, under the headline.
set -e
D=$1;O=$2;P="eq=contrast=1.03:brightness=0.02:saturation=1.12"
cut(){ mkdir -p $O/$1; ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -fps_mode passthrough -frames:v $4 -vf "crop=$5,scale=1080:1440:flags=lanczos:out_range=tv,${6:-$P}" -pix_fmt yuvj420p -q:v 2 $O/$1/%04d.jpg; echo "$1 $(ls $O/$1 | wc -l)"; }   # name id start frames crop grade
pic(){ ffmpeg -nostdin -v error -y -ss $3 -i $D/$2.mov -frames:v 1 -vf "$4" -q:v 2 $O/p-$1.jpg; }
cut hook 367525321  0   140 1620:2160:1010:0 & cut web 756000172 1.2 125 1080:1440:0:60 "eq=contrast=1.04:brightness=0.03:saturation=1.12" & cut ad 435640845 1 125 1620:2160:1560:0 "eq=contrast=1.02:brightness=0.04:saturation=1.1:gamma=1.22" & wait
cut card 1207484546 1   145 1620:2160:1600:0 & cut crm 498202304  2   155 1620:2160:760:0 & cut hire 513405773  3.4 165 1620:2160:1090:0 "eq=contrast=1.05:brightness=0.02:saturation=1.1,colorbalance=rm=.07:gm=-.02:bm=-.02:rh=.05:rs=.03" & wait
cut all  1939576130 5   135 1080:1440:0:330 & pic hair 383386180 6 "crop=2600:2160:1240:0,scale=1300:-2,eq=brightness=0.05:gamma=1.15" & pic barber 749514545 1.6 null & pic nails 1268459950 6 null & pic spa 645980011 5 "crop=1300:1080:400:0" & pic skin 780037705 2.5 null & wait
