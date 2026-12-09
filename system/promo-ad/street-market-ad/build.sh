#!/bin/bash
# build.sh: Street Market Owner ad, 9:16. Clip + overlay (0-14.5 s), push-in and fade to navy, clean logo ending + text, music + effects.
S=/tmp/claude-0/-home-user-all-in-1-events-2/f81b4974-2063-5e90-85c0-6919ead1699b/scratchpad; export PATH=$S/bin:$PATH
D=$S/sm/ad; E=/home/user/all-in-1-events-2/system/promo-ad/end-card; CLIP=$S/hf/raw/b7ac3339.mp4
SFX=/home/user/all-in-1-events-2/.claude/skills/meridian-prospect-samples/assets/sfx
SONG=$S/songs/c-summerhouse.m4a; SST=${SST:-0}
A=14.5; L=6.4; T=$(python3 -c "print($A+$L)")
V="-c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 20 -pix_fmt yuv420p"
cd $D
# picture
ffmpeg -nostdin -loglevel error -y -t $A -i $CLIP -framerate 24 -i fr/%04d.png -loop 1 -t $A -i $E/meridian-ending-plate-9x16.png \
 -i $E/meridian-logo-ending-clean-9x16.mp4 -loop 1 -t $L -i endtext.png -filter_complex "
[0:v]fps=24,setpts=PTS-STARTPTS[c];[1:v]trim=end=$A,setpts=PTS-STARTPTS[o];[c][o]overlay=0:0:shortest=1[co];
[co]scale=w='trunc(1080*(1+0.07*min(max((t-13.85)/0.65,0),1))/2)*2':h=-2:eval=frame,crop=1080:1920[pz];
[2:v]fps=24,format=rgba,fade=t=in:st=13.9:d=0.6:alpha=1[pl];[pz][pl]overlay=0:0:shortest=1,format=yuv420p,setsar=1[a];
[3:v]fps=24,trim=end=$L,setpts=PTS-STARTPTS,scale=1080:1920,setsar=1[e];[4:v]fps=24,format=rgba,fade=t=in:st=2.0:d=0.55:alpha=1[tx];[e][tx]overlay=0:0:shortest=1,format=yuv420p[b];
[a][b]concat=n=2:v=1:a=0[v]" -map "[v]" $V -t $T video.mp4 || exit 1
# sound: song (long raised-cosine fade under the logo) + effects
ffmpeg -nostdin -loglevel error -y -ss $SST -t $T -i $SONG \
 -i $SFX/pop.wav -i $SFX/pop.wav -i $SFX/whoosh.wav -i $SFX/pop.wav -i $SFX/whoosh.wav -i $SFX/pop.wav -i $SFX/whoosh.wav -i $SFX/pop.wav -i $SFX/whoosh.wav -i $SFX/shine.wav -filter_complex "
[0:a]loudnorm=I=-17:TP=-2:LRA=11,afade=t=in:st=0:d=0.3,afade=t=out:st=$(python3 -c "print($T-4.2)"):d=3.9:curve=qsin,aformat=sample_rates=48000:channel_layouts=stereo[m];
[1:a]volume=-9dB,adelay=350|350[s1];[2:a]volume=-9dB,adelay=2900|2900[s2];
[3:a]volume=-8dB,adelay=5950|5950[s3];[4:a]volume=-8dB,adelay=6150|6150[s4];
[5:a]volume=-8dB,adelay=8550|8550[s5];[6:a]volume=-8dB,adelay=8750|8750[s6];
[7:a]volume=-8dB,adelay=11150|11150[s7];[8:a]volume=-8dB,adelay=11350|11350[s8];
[9:a]volume=-8dB,adelay=13850|13850[s9];[10:a]volume=-9dB,adelay=15500|15500[s10];
[m][s1][s2][s3][s4][s5][s6][s7][s8][s9][s10]amix=inputs=11:normalize=0:duration=first,volume=0dB[x]" -map "[x]" -t $T -ar 48000 -c:a aac -b:a 192k audio.m4a || exit 1
ffmpeg -nostdin -loglevel error -y -i video.mp4 -i audio.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart -color_primaries bt709 -color_trc bt709 -colorspace bt709 street-market-9x16.mp4 && echo ok $(stat -c%s street-market-9x16.mp4)
