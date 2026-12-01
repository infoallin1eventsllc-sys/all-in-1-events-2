set -e
cd "$(dirname "$0")"; V=../vo/sarah; export SCN=0,5.0,9.0,14.3,18.9,23.8,30.2
[ -z "$SKIP" ] && for f in 9x16 4x5 1x1 16x9; do rm -rf fs_$f; node render2.cjs $f fs_$f & done; wait
for f in 9x16 4x5 1x1 16x9; do ffmpeg -v error -y -i end_$f.mp4 -vf "tpad=stop_mode=clone:stop_duration=2.8" -c:v libx264 -crf 14 -preset fast end3_$f.mp4; done
ffmpeg -v error -y -i $V/t1.wav -i $V/t2.wav -i $V/t3.wav -i $V/t4.wav -i $V/t5.wav -i $V/t6.wav -i $V/t7.wav -filter_complex "\
[0]adelay=350:all=1[a];[1]adelay=5200:all=1[b];[2]adelay=9200:all=1[c];[3]adelay=14500:all=1[d];[4]adelay=19100:all=1[e];[5]adelay=24000:all=1[f];[6]adelay=31000:all=1[g];\
[a][b][c][d][e][f][g]amix=inputs=7:normalize=0,apad=whole_dur=39,loudnorm=I=-16:TP=-2:LRA=7[v]" -map "[v]" -ar 48000 -ac 2 -t 39 voice_s.wav
ffmpeg -v error -y -ss 24 -i ../kcf/music/dl/sunshine.wav -t 39 -af "afade=t=in:d=0.3,loudnorm=I=-26:TP=-6:LRA=11,afade=t=out:st=35.2:d=3.8:curve=qsin" -ar 48000 -ac 2 bed_s.wav
ffmpeg -v error -y -i voice_s.wav -i bed_s.wav -filter_complex "[0][1]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 48000 -c:a pcm_s16le mix_s.wav
declare -A N=([9x16]=9x16-reels-tiktok-shorts [4x5]=4x5-instagram-facebook-feed [1x1]=1x1-square [16x9]=16x9-youtube-linkedin-x-web)
declare -A Q=([9x16]=19 [4x5]=17 [1x1]=17 [16x9]=17)
mkdir -p out3
for f in 9x16 4x5 1x1 16x9; do
 ffmpeg -v error -y -framerate 30 -i fs_$f/%04d.jpg -i end3_$f.mp4 -i mix_s.wav -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[a];[1:v]fps=30,format=yuv420p,setsar=1,settb=AVTB[b];[a][b]xfade=transition=fade:duration=0.4:offset=29.8[v]" -map "[v]" -map 2:a -t 39 -c:v libx264 -preset slow -crf ${Q[$f]} -profile:v high -level 4.1 -g 60 -r 30 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart out3/meridian-digital-card-ad-sarah-${N[$f]}.mp4
done
ffmpeg -v error -y -ss 10 -i out3/meridian-digital-card-ad-sarah-9x16-reels-tiktok-shorts.mp4 -frames:v 1 -vf scale=720:-2 -q:v 3 out3/poster.jpg
echo BUILD-DONE; ls -la out3
