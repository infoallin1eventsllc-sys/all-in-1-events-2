#!/bin/bash
# Frames for the arena show (ad.html#v=lineup&bg=arena, arena.js), ad 11 from 28 Dec 2026. use: arenaframes.sh <folder with src/> <out>   (render with BG=arena SKY=<out>)
# Clips are not kept in git. Adobe Stock free collection, licensed 28 Dec 2026 (size 1080), <folder>/src/<id>.mov:
#   crowd 517066238 hands and phones against a blue stage: turned into a white-and-black cut-out that darkens whatever is behind it (arenamask.py)
#   flame 336000748 a line of real flames on black: two columns of it become the stage flames      burst 294379202 one firework on black      works 615629003 a sky full of fireworks on black
# Sounds, same collection and day: song 1 "Don't Slow Down (instrumental)" 2244551675 from 26.811 s, song 2 "Sport Cyberpunk Synthwave" 481021555 from 14.63 s (both cut 3 dB down, 24 bit, so nothing passes full scale, and so their drop lands as the stage lights up,
#   4.59 s into the file), song 3 "That Technology Beat" (the old ad 11's song). bed 1925625915, crowd 1925581659, firework 1925568724, burst 1925572303.
set -e
W=$1/src;O=$2;P=$(cd $(dirname $0) && pwd);mkdir -p $O/crowd $O/flame0 $O/flame1 $O/burst $O/works
Q="-pix_fmt yuvj420p -q:v 3"
F(){ ffmpeg -nostdin -v error -y -ss $3 -i $W/336000748.mov -vf "setpts=PTS/1.5,fps=30,crop=460:1080:$2:0,scale=300:704" -frames:v 75 $Q $O/flame$1/%04d.jpg; }
F 0 1500 8.2 & F 1 420 8.2 &
ffmpeg -nostdin -v error -y -ss 0.25 -i $W/294379202.mov -vf "fps=30,crop=1060:1060:430:10,scale=640:640,eq=brightness=-.01:contrast=1.15" -frames:v 95 $Q $O/burst/%04d.jpg &
ffmpeg -nostdin -v error -y -ss 5.2 -i $W/615629003.mov -vf "scale=1080:1920,eq=brightness=-.02:contrast=1.12:saturation=1.2" -frames:v 125 $Q $O/works/%04d.jpg &
ffmpeg -nostdin -v error -ss 2.5 -i $W/517066238.mov -vf "setpts=PTS/1.15,fps=30,scale=1080:1920" -f rawvideo -pix_fmt rgb24 - | python3 $P/arenamask.py $O/crowd &
wait; for d in crowd flame0 flame1 burst works; do echo "$d $(ls $O/$d | wc -l)"; done
