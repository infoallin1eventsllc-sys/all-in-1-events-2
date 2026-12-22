#!/bin/bash
# Lays the song under a finished ad (the file that already opens on its cover) and writes the post-ready copy.
# use: addmusic.sh <video with voice and effects.mp4> <song.wav|m4a> <out.mp4>
#
# The song sits at -24 LUFS under the voice (fixed gain, measured first), looped when shorter than the ad, in over 0.25 s.
# The exit (Otis, 21 Dec 2026: "the song ends abruptly. It needs to fade out smoothly"):
#   - as the last spoken word lands the song comes up 4 dB, so it is still heard once the voice stops;
#   - then one raised-cosine fade from just before the voice ends to 0.15 s before the last frame.
# The whole mix is set to -16 LUFS with a fixed gain, no limiter. The picture is copied untouched.
# The script ends by measuring the last seconds and stops with an error if the song is cut instead of faded.
#
# Never put loudnorm inside the mixing graph: it hands on 192 kHz sound, and the mix then lost the song's last two
# seconds without any error (the first build of this script; he heard it as a chop). Measure first, then a plain gain.
set -e
V=$1;SONG=$2;OUT=$3;TMP=$(mktemp -d)
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
# where the ad's own sound (voice and effects) ends
VE=$(ffmpeg -nostdin -i "$V" -af "silencedetect=n=-50dB:d=0.3" -f null - 2>&1 | grep -o 'silence_start: [0-9.]*' | tail -1 | grep -o '[0-9.]*$' || true)
VE=${VOICE_END:-$VE}   # VOICE_END=<second>: say it when the ad has a pause before its last line (the event ad), or the pause is taken for the end
read A FS FD K <<<"$(python3 - "$T" "${VE:-0}" <<'EOF'
import sys
T=float(sys.argv[1]);ve=float(sys.argv[2])
if ve<=0 or T-ve<1.2:            # the ad talks to the end: no lift, a plain 2.6 s fade
    print(0, round(T-2.75,3), 2.6, 0)
else:                             # lift over 0.8 s ending 0.2 s before the voice stops, then the fade
    fs=ve-0.4
    print(round(ve-1.0,3), round(fs,3), round(T-0.15-fs,3), 0.585)
EOF
)"
L=$(ffmpeg -nostdin -stream_loop 3 -t $T -i "$SONG" -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | grep -o '\-[0-9.]*')
G=$(python3 -c "print(round(-24-($L),2))")
ffmpeg -nostdin -v error -y -stream_loop 3 -i "$SONG" -i "$V" -filter_complex "[0:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,volume=${G}dB,volume=eval=frame:volume='1+$K*pow(clip((t-$A)/0.8,0,1),2)*(3-2*clip((t-$A)/0.8,0,1))',afade=t=in:d=0.25,afade=t=out:st=$FS:d=$FD:curve=hsin[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad=whole_dur=$T[v];[m][v]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -t $T -ar 48000 -c:a pcm_s16le $TMP/pre.wav
L2=$(ffmpeg -nostdin -i $TMP/pre.wav -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | grep -o '\-[0-9.]*')
G2=$(python3 -c "print(round(-16-($L2),2))")
ffmpeg -nostdin -v error -y -i "$V" -i $TMP/pre.wav -map 0:v -map 1:a -c:v copy -af "volume=${G2}dB" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t $T "$OUT"
# the check: sound level every quarter second over the last 3 s of the finished file
TAIL=$(ffmpeg -nostdin -v error -ss $(python3 -c "print($T-3)") -i "$OUT" -af "asetnsamples=12000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-" -f null - 2>/dev/null | grep RMS_level | cut -d= -f2 | sed 's/-inf/-120/' | awk '{printf "%.0f ",$1}')
echo "$(basename $OUT) $(ffmpeg -nostdin -i "$OUT" -af loudnorm=print_format=summary -f null - 2>&1 | grep -E 'Input Integrated|Input True Peak' | tr '\n' ' ') | voice ends ${VE:-?} of $T | last 3 s: $TAIL"
python3 - $TAIL <<'EOF'
import sys
v=[float(x) for x in sys.argv[1:]][:12]            # 12 quarter seconds: T-3.0 .. T
bad=[]
if min(v[:9])<-60: bad.append('the sound is gone more than 0.75 s before the end (a cut, not a fade)')
if max(a-b for a,b in zip(v[:8],v[1:9]))>9: bad.append('a drop of more than 9 dB in a quarter second before the last 0.75 s')
if v[-1]>-45: bad.append('the song is still playing on the last frame')
if bad: sys.exit('MUSIC EXIT FAIL: '+'; '.join(bad))
print('music exit ok')
EOF
