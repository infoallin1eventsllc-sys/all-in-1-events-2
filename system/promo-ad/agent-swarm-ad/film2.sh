#!/bin/bash
# Film with the thinking intro: a held first frame of clip 1 (slow pull-out) under his inner voice, then the film as before.
# usage: film2.sh <take mp3> <hold s> <ad 9:16 mp4> <ad sound wav> <out mp4>   env: SFX dir, SIZE (default 1080:1920), CRF, PRESET
set -e
cd "$(dirname "$0")"
TAKE=$1; H=$2; AD=$3; ADS=$4; OUT=$5; SIZE=${SIZE:-1080:1920}; XF=0.2
N=$(python3 -c "print(round($H*30))"); T3=$(python3 -c "print($H+13.0)"); TOT=$(python3 -c "print($H+41.9)"); XO=$(python3 -c "print($H+15.1)")
MS=$(python3 -c "print(int(($H+13.0)*1000))"); MS2=$(python3 -c "print(int(($H+12.95)*1000))"); HMS=$(python3 -c "print(int($H*1000))")
ffmpeg -nostdin -v error -y -loop 1 -framerate 30 -i think/f0big.png -i char/clip1.mp4 -i char/clip2.mp4 -framerate 30 -i fr-s3/f%04d.jpg -i "$AD" -i "$ADS" -i $SFX/shine.wav -i $SFX/hit.wav -i "$TAKE" -f lavfi -i "anoisesrc=color=brown:amplitude=0.02:sample_rate=48000" -filter_complex "
[0:v]zoompan=z='1.38-0.38*((on/$N)*(on/$N)*(3-2*on/$N))':x='(iw-iw/zoom)*0.16':y='(ih-ih/zoom)*0.40':d=1:s=1080x1920:fps=30,trim=0:$H,setpts=PTS-STARTPTS,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB[v0];
[1:v]fps=30,trim=0:5,setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB[v1];
[2:v]fps=30,trim=0:8,setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,format=yuv420p,settb=AVTB[v2];
[3:v]trim=0:2.3,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[v3];
[4:v]fps=30,trim=start=2.1,setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=AVTB[v4];
[v0][v1][v2][v3]concat=n=4:v=1:a=0,settb=AVTB[head];
[head][v4]xfade=transition=fade:duration=$XF:offset=$XO,format=yuv420p,scale=$SIZE[v];
[9:a]atrim=0:$H,aformat=channel_layouts=stereo,lowpass=f=500,volume=-6dB,afade=t=in:st=0:d=0.5[tone];
[8:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=110,lowpass=f=7000,aecho=0.8:0.6:55|105:0.22|0.12,volume=2dB,adelay=450|450,apad=whole_dur=$H,atrim=0:$H[th];
[tone][th]amix=inputs=2:normalize=0:duration=first[a0];
[1:a]atrim=0:5,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=9dB[a1];
[2:a]atrim=0:8,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=9dB,afade=t=out:st=7.7:d=0.3[a2];
[a0][a1][a2]concat=n=3:v=0:a=1,apad=whole_dur=$TOT[room];
[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=$MS|$MS,apad=whole_dur=$TOT[ads];
[6:a]aresample=48000,aformat=channel_layouts=stereo,volume=-7dB,adelay=$MS|$MS[sh];
[7:a]aresample=48000,aformat=channel_layouts=stereo,volume=-9dB,adelay=$MS2|$MS2[ht];
[room][ads][sh][ht]amix=inputs=4:normalize=0:duration=first,alimiter=limit=0.9,volume=-1.2dB[a]" \
 -map "[v]" -map "[a]" -t $TOT -c:v libx264 -profile:v high -level 4.1 -preset ${PRESET:-slow} -crf ${CRF:-26} -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo built "$OUT" hold=$H total=$TOT
