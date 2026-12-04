#!/bin/bash
# usage: videos.sh leaddir   (needs out/ built; config.json music). Makes sample-ad.mp4, sample-card-live.mp4 and,
# unless NO_SITE=1, sample-website.mp4. The live card plays the ad's pictures in the card's video area.
L=$1; K=$(dirname $0); M=${MUSIC_DIR:-$K/../kcf/music/dl}
file=$(python3 -c "import json;print(json.load(open('$L/config.json'))['music']['file'])"); st=$(python3 -c "import json;print(json.load(open('$L/config.json'))['music']['start'])")
SONG=$M/$file.wav; [ -f "$SONG" ] || SONG=$M/$file.m4a   # songs come as .wav (old) or .m4a (daily run)
V="-c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 22 -pix_fmt yuv420p"
node $K/render-ad.cjs $L/out/ad >/dev/null && if [ -f $L/out/ad/cues.json ]; then
  # sound effects: the ad declared cues (M.cue), so mix our own effects over the song first
  python3 $K/sfx.py mix $L/out/ad $SONG $st $L/out/ad/audio.m4a >/dev/null && \
  ffmpeg -nostdin -loglevel error -y -framerate 24 -i $L/out/ad/fr/%04d.jpg -i $L/out/ad/audio.m4a -map 0:v -map 1:a -vf "scale=1080:1920:flags=lanczos" $V -c:a copy -shortest -movflags +faststart $L/out/sample-ad.mp4
else
  ffmpeg -nostdin -loglevel error -y -framerate 24 -i $L/out/ad/fr/%04d.jpg -ss $st -t 15 -i $SONG -map 0:v -map 1:a -vf "scale=1080:1920:flags=lanczos" $V -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.15,afade=t=out:st=13.8:d=1.2" -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart $L/out/sample-ad.mp4
fi && rm -rf $L/out/ad/fr
# live card: the ad's full width, centred on its picture band, fills the card's video area; the watermark and sound button go on top
node $K/card-live.cjs $L/out >/dev/null && read X Y W H < <(python3 -c "import json;r=json.load(open('$L/out/card/live-rect.json'));print(r['x'],r['y'],r['w'],r['h'])") && \
ffmpeg -nostdin -loglevel error -y -loop 1 -i $L/out/card/live-under.png -i $L/out/sample-ad.mp4 -loop 1 -i $L/out/card/live-over.png -filter_complex \
"[1:v]crop=1080:trunc(1080*$H/$W/2)*2:0:852-trunc(1080*$H/$W/4)*2,scale=$W:$H,setsar=1[a];[0:v][a]overlay=$X:$Y:shortest=1[b];[b][2:v]overlay=0:0:shortest=1,format=yuv420p" \
-map 1:a -t 15 $V -c:a copy -movflags +faststart $L/out/sample-card-live.mp4
[ "$NO_SITE" = 1 ] || { node $K/scroll.cjs $L/out/site >/dev/null && ffmpeg -nostdin -loglevel error -y -framerate 24 -i $L/out/site/fr2/%04d.jpg $V -movflags +faststart $L/out/sample-website.mp4 && rm -rf $L/out/site/fr2; }
echo "done $L"
