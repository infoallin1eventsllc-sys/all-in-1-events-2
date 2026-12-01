set -e
cd "$(dirname "$0")"; V=../vo/eric
[ -z "$SKIP" ] && for f in 9x16 4x5 1x1 16x9; do rm -rf fv_$f; node render2.cjs $f fv_$f & done; wait
# endings held 2.5 s longer for the last line
for f in 9x16 4x5 1x1 16x9; do ffmpeg -v error -y -i end_$f.mp4 -vf "tpad=stop_mode=clone:stop_duration=2.5" -c:v libx264 -crf 14 -preset fast end2_$f.mp4; done
# voice: lines placed on the scene clock; ending starts at 28.3
ffmpeg -v error -y -i $V/t1.wav -i $V/t2.wav -i $V/t3.wav -i $V/t4.wav -i $V/t5.wav -i $V/t6.wav -i $V/t7.wav -filter_complex "\
[0]adelay=350:all=1[a];[1]adelay=4900:all=1[b];[2]adelay=8900:all=1[c];[3]adelay=13900:all=1[d];[4]adelay=18200:all=1[e];[5]adelay=22800:all=1[f];[6]adelay=29500:all=1[g];\
[a][b][c][d][e][f][g]amix=inputs=7:normalize=0,apad=whole_dur=37.2,loudnorm=I=-16:TP=-2:LRA=7[v]" -map "[v]" -ar 48000 -ac 2 -t 37.2 voice.wav
# music: Sunshine State from 24 s, about 10 dB under the voice, long fade at the end
ffmpeg -v error -y -ss 24 -i ../kcf/music/dl/sunshine.wav -t 37.2 -af "afade=t=in:d=0.3,loudnorm=I=-26:TP=-6:LRA=11,afade=t=out:st=33.4:d=3.8:curve=qsin" -ar 48000 -ac 2 bed.wav
ffmpeg -v error -y -i voice.wav -i bed.wav -filter_complex "[0][1]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 48000 -c:a pcm_s16le mix_vo.wav
ENC="-c:v libx264 -preset slow -crf 17 -profile:v high -level 4.1 -g 60 -r 30 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
declare -A N=([9x16]=9x16-reels-tiktok-shorts [4x5]=4x5-instagram-facebook-feed [1x1]=1x1-square [16x9]=16x9-youtube-linkedin-x-web)
mkdir -p out2
for f in 9x16 4x5 1x1 16x9; do
 ffmpeg -v error -y -framerate 30 -i fv_$f/%04d.jpg -i end2_$f.mp4 -i mix_vo.wav -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[a];[1:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[b];[a][b]xfade=transition=fade:duration=0.4:offset=28.3[v]" -map "[v]" -map 2:a -t 37.2 $ENC out2/meridian-digital-card-ad-${N[$f]}.mp4
done
ls -la out2
