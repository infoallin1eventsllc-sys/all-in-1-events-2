set -e
cd "$(dirname "$0")"
[ -z "$SKIP" ] && for f in 9x16 4x5 1x1 16x9; do rm -rf fr_$f; node render.cjs $f fr_$f & done; wait
E=img/ending.mp4
# ending per format: [crop/pad] + end text fading in at 2.0 s
end(){ f=$1; vf=$2; ffmpeg -v error -y -i $E -loop 1 -t 6.4 -i endt/end-$f.png -filter_complex "[0:v]$vf[b];[1:v]format=rgba,fade=t=in:st=2.0:d=0.5:alpha=1[t];[b][t]overlay=0:0,fps=30,format=yuv420p[v]" -map "[v]" -t 6.4 -c:v libx264 -crf 14 -preset fast end_$f.mp4; }
end 9x16 "null"
end 4x5 "crop=1080:1350:0:250"
end 1x1 "crop=1080:1080:0:360"
end 16x9 "crop=1080:1080:0:360,split=3[c][l][r];[l]crop=4:1080:0:0,scale=420:1080[L];[r]crop=4:1080:1076:0,scale=420:1080[R];[L][c][R]hstack=3"
# music: sizzle 0-24 s, long fade
ffmpeg -v error -y -i /home/user/mi-color/public/video/meridian-sizzle.mp4 -vn -t 24 -af "afade=t=in:d=0.08,afade=t=out:st=19.4:d=4.4:curve=qsin,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -ar 48000 -c:a pcm_s16le music.wav
ENC="-c:v libx264 -preset slow -crf 17 -profile:v high -level 4.1 -g 60 -r 30 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
declare -A N=([9x16]=9x16-reels-tiktok-shorts [4x5]=4x5-instagram-facebook-feed [1x1]=1x1-square [16x9]=16x9-youtube-linkedin-x-web)
for f in 9x16 4x5 1x1 16x9; do
 ffmpeg -v error -y -framerate 30 -i fr_$f/%04d.jpg -i end_$f.mp4 -i music.wav -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[a];[1:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[b];[a][b]xfade=transition=fade:duration=0.4:offset=17.6[v]" -map "[v]" -map 2:a -t 24 $ENC meridian-digital-card-ad-${N[$f]}.mp4
done
ls -la meridian-digital-card-ad-*.mp4
