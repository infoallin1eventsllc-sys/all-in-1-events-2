#!/bin/bash
# Frames and cut-outs for ad.html#v=day&bg=tuscan (tuscan.js). Licensed files are not kept in git; license again by id (free, already licensed).
# use: tuscanframes.sh <work folder> <SKY from skyframes.sh>     then SKY=<work folder>/sky BG=tuscan node render.cjs day 9x16 OUT all a
# Put in <work folder>, before running (Adobe Stock free collection, named <id>.mov / <id>.jpg):
#   src/   462039349 (Manarola, day to night, 4K, locked camera), 529661614 (artisan bread, 4K), 819320301 (berry danish, 4K)
#   k720/  819320301, 285807556 (cupcakes)                       720 copies, for the phones
#   img4/  (size 1600) 370744450 basket, 572556819 loaf, 309815962 loaves, 526919475 750719508 589412597 croissants, 338532962 raspberry
#          slice, 237169563 cupcakes, 604384187 oil, 413504043 candle, 182372426 bread spread, 494774224; (2400) 301103148 table
#   ph/big-photo-1726270421480-d35ff4413f31.jpg   stone window, Unsplash, by Bernhard (@bernhardbar), ?w=2160&q=92
#   song/513024159.wav   "Italian (loopable)", Adobe Stock free
set -e
HERE=$(cd "$(dirname "$0")" && pwd);W=$(cd "$1" && pwd);SK=$(cd "$2" && pwd);cd $W;mkdir -p cut sky/land sky/bread sky/vdan sky/vcup sky/vloaf sky/cut
for i in hook web ad card crm hire all; do ln -sfn $SK/$i sky/$i; done
F="ffmpeg -nostdin -v error -y"
$F -i src/462039349.mov -vf "crop=iw/2:ih:iw/4:0,scale=1100:-2:flags=lanczos,fps=30" -q:v 2 sky/land/%04d.jpg &
$F -ss 1.5 -t 5 -i src/529661614.mov -vf "scale=-2:2090:flags=lanczos,crop=1500:2090:900:0,fps=30,eq=brightness=0.02:saturation=1.08" -q:v 2 sky/bread/%04d.jpg &
$F -ss 3 -t 6 -i src/529661614.mov -vf "crop=iw*0.86:ih*0.92:iw*0.14:ih*0.08,scale=1000:-2,fps=30" -q:v 3 sky/vloaf/%04d.jpg &
$F -ss 6.5 -t 6 -i k720/819320301.mov -vf "crop=iw:ih*0.86:0:ih*0.14,scale=540:-2,fps=30" -q:v 3 sky/vdan/%04d.jpg &
$F -t 8 -i k720/285807556.mov -vf "crop=ih*0.95:ih,scale=720:-2,fps=30" -q:v 3 sky/vcup/%04d.jpg &
$F -i src/819320301.mov -frames:v 1 -vf scale=1440:-2 dan.png & wait
# food off its white ground; thin parts, candle colour; danish, stone window, village mask; to webp; the old table; the last basket
for n in 2 3 4 5 6 7; do python3 $HERE/tuscan/cut$n.py; done
