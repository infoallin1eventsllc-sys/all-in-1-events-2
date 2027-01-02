#!/bin/bash
# Shapes a song to the story: muffled and low while she searches, gone for the phone that never rings, full when the call comes in.
# use: songs.sh <song.wav> <first beat, seconds> <out.wav>   (times are in the finished file, which opens with 0.5 s of cover)
OFF=18.26; ON=24.75; LEN=37.4
ffmpeg -nostdin -v error -y -ss $2 -stream_loop 5 -i "$1" -ss $2 -stream_loop 5 -i "$1" -filter_complex "
[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:$OFF,asetpts=PTS-STARTPTS,lowpass=f=1100,volume=-4dB,afade=t=out:st=$(python3 -c "print($OFF-.14)"):d=0.14[a];
[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:$(python3 -c "print($LEN-$ON+.2)"),asetpts=PTS-STARTPTS,afade=t=in:d=0.02,adelay=$(python3 -c "print(int($ON*1000))"):all=1[b];
[a][b]amix=inputs=2:normalize=0:duration=longest,apad,atrim=0:$LEN[o]" -map "[o]" -c:a pcm_s16le "$3"
