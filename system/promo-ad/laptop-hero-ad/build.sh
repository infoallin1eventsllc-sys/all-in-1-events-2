#!/bin/bash
# Laptop film (website hero version) -> social ad in four shapes, with Otis's clean logo ending.
set -e
V=/home/user/meridian-interface-website/public/video/hero-laptop.mp4
E=/home/user/all-in-1-events-2/system/promo-ad/end-card/meridian-logo-ending-clean-9x16.mp4
CUT=12.4; XF=0.4;
# voice: VOICE=file VDELAY=ms (speech lands as the M lights up, ending t=0.47 s)
VOICE=${VOICE:-voice/take1.mp3}; VDELAY=${VDELAY:-12870}; VGAIN=${VGAIN:-0}; TAG=${TAG:-}
END=5.8; TOT=$(python3 -c "print($CUT+$END)")
G=0x060d1d
mk(){ [ -n "$ONLY" ] && [ "$ONLY" != "$1" ] && return 0; n=$1; W=$2; H=$3; FILM=$4; ENDF=$5
ffmpeg -nostdin -v error -y -i $V -i $E -loop 1 -i plate-$1.png -i $VOICE -filter_complex "
[0:v]fps=30,trim=0:$(python3 -c "print($CUT+$XF)"),setpts=PTS-STARTPTS,$FILM,setsar=1,format=yuv420p,settb=AVTB[f];
[1:v]fps=30,trim=0:$END,setpts=PTS-STARTPTS,$ENDF,setsar=1,format=rgba[e0];
[2:v]fps=30,trim=0:$END,setpts=PTS-STARTPTS,format=rgba,fade=in:st=2.0:d=0.5:alpha=1[t];
[e0][t]overlay=0:0,format=yuv420p,settb=AVTB[e];
[f][e]xfade=transition=fade:duration=$XF:offset=$CUT,format=yuv420p[v];
[0:a]volume=1.5dB,aresample=48000,apad,atrim=0:$TOT[bed];[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=${VGAIN}dB,adelay=$VDELAY|$VDELAY,apad,atrim=0:$TOT[vo];[bed][vo]amix=inputs=2:normalize=0:duration=first,afade=t=out:st=$(python3 -c "print($TOT-0.3)"):d=0.3[a]" \
 -map [v] -map [a] -t $TOT -c:v libx264 -profile:v high -level 4.1 -preset slow -crf 18 -pix_fmt yuv420p \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart out/meridian-laptop-ad$TAG-$6.mp4
echo built $6; }
mkdir -p out
mk 9x16 1080 1920 "scale=1080:1326,pad=1080:1920:0:180:color=$G" "null" 9x16-reels-tiktok-shorts
mk 4x5 1080 1350 "scale=1100:1350,crop=1080:1350" "crop=1080:1350:0:270" 4x5-instagram-facebook-feed
mk 1x1 1080 1080 "scale=880:1080,pad=1080:1080:100:0:color=$G" "crop=1080:1080:0:330" 1x1-square
mk 16x9 1920 1080 "scale=880:1080,pad=1920:1080:520:0:color=$G" "crop=1080:1080:0:330,split=3[c][l0][r0];[l0]crop=4:1080:0:0,scale=420:1080[l];[r0]crop=4:1080:1076:0,scale=420:1080[r];[l][c][r]hstack=3" 16x9-youtube-linkedin-x-web
