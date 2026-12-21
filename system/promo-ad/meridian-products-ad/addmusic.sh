#!/bin/bash
# Lays the song under a finished ad (the file that already opens on its cover) and writes the post-ready copy.
# use: addmusic.sh <video with voice and effects.mp4> <song.wav|m4a> <out.mp4>
# The song sits at -24 LUFS under the voice, is looped when shorter than the ad, fades in over 0.25 s and glides out over
# the last 2.6 s (half-sine, never a chop). The whole mix is set to -16 LUFS with a fixed gain, no limiter. Picture is copied.
set -e
V=$1;SONG=$2;OUT=$3;T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V");FO=$(python3 -c "print($T-2.7)");TMP=$(mktemp -d)
ffmpeg -nostdin -v error -y -stream_loop 3 -i "$SONG" -i "$V" -filter_complex "[0:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-24:TP=-3:LRA=11,afade=t=in:d=0.25,afade=t=out:st=$FO:d=2.6:curve=hsin[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[v];[m][v]amix=inputs=2:normalize=0:duration=longest,atrim=0:$T[a]" -map "[a]" -ar 48000 -c:a pcm_s16le $TMP/pre.wav
L=$(ffmpeg -nostdin -i $TMP/pre.wav -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | grep -o '\-[0-9.]*')
G=$(python3 -c "print(round(-16-($L),2))")
ffmpeg -nostdin -v error -y -i "$V" -i $TMP/pre.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t $T "$OUT"
echo "$(basename $OUT) $(ffmpeg -nostdin -i "$OUT" -af loudnorm=print_format=summary -f null - 2>&1 | grep -E 'Input Integrated|Input True Peak' | tr '\n' ' ')"
