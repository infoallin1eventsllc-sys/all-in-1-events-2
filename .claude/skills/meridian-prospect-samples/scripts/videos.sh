#!/bin/bash
# usage: videos.sh leaddir   (needs out/ built; config.json music)
L=$1; K=$(dirname $0); M=${MUSIC_DIR:-$K/../kcf/music/dl}
file=$(python3 -c "import json;print(json.load(open('$L/config.json'))['music']['file'])"); st=$(python3 -c "import json;print(json.load(open('$L/config.json'))['music']['start'])")
node $K/render-ad.cjs $L/out/ad >/dev/null && ffmpeg -loglevel error -y -framerate 24 -i $L/out/ad/fr/%04d.jpg -ss $st -t 15 -i $M/$file.wav -map 0:v -map 1:a -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 22 -pix_fmt yuv420p -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.15,afade=t=out:st=13.8:d=1.2" -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart $L/out/sample-ad.mp4 && rm -rf $L/out/ad/fr
node $K/scroll.cjs $L/out/site >/dev/null && ffmpeg -loglevel error -y -framerate 24 -i $L/out/site/fr2/%04d.jpg -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart $L/out/sample-website.mp4 && rm -rf $L/out/site/fr2
echo "done $L"
