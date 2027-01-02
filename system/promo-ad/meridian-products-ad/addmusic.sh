#!/bin/bash
# Lays the song under a finished ad (the file that already opens on its cover) and writes the post-ready copy.
# use: addmusic.sh <video with voice and effects.mp4> <song.wav|m4a> <out.mp4>
#
# The song sits at -24 LUFS under the voice (fixed gain, measured first), looped when shorter than the ad, in over 0.25 s.
# The exit (Otis, 21 Dec 2026: "the song ends abruptly. It needs to fade out smoothly"):
#   - as the last spoken word lands the song comes up 4 dB, so it is still heard once the voice stops;
#   - then one raised-cosine fade from just before the voice ends to 0.15 s before the last frame.
# FADE_AT=<second>: hold the lifted song until then and fade from there (an ad whose voice ends well before its logo; three-signs-ad, 2 Jan 2027).
# The whole mix is set to -16 LUFS with a fixed gain, no limiter. The picture is copied untouched.
# The script ends by measuring the last seconds and stops with an error if the song is cut instead of faded.
# It also stops if the finished sound peaks above -1 dB (clipping, heard as popping and clicking). The gain to -16 LUFS is held back where peaks would pass that.
# SONG_OK=1: a song Otis has already picked and heard on this ad is kept when only its peaks touch full scale (That Technology Beat).
# MUSIC_ONLY=1: for a preview made before the voice exists. The ad's own sound is left out and the song alone is set to -16 LUFS. Found 28 Dec 2026:
#   without a voice the mix held only effects, the plain gain to -16 lifted it 8 dB too far, and every preview clipped (Otis: "a popping, clicking through the music").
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
# a song whose own master is clipped (samples stuck at full scale) crackles however it is mixed: refuse it
python3 - "$(ffmpeg -nostdin -t 70 -i "$SONG" -af astats=metadata=0:measure_perchannel=none:measure_overall=Flat_factor+Peak_count -f null - 2>&1 | grep -E 'Flat factor|Peak count' | grep -o '[0-9.]*$' | tr '\n' ' ')" <<'EOF2'
import sys,os
flat,count=[float(x) for x in sys.argv[1].split()]
if os.environ.get('SONG_OK') and flat<0.02: print(f'song kept: Otis picked it and it is on this ad already ({count:.0f} samples at full scale)');sys.exit()
if flat>0.02 or count>1000: sys.exit(f'SONG FAIL: this song is clipped at its source (flat factor {flat}, {count:.0f} samples at full scale). Use another song.')
print('song master ok')
EOF2
L=$(ffmpeg -nostdin -stream_loop 3 -t $T -i "$SONG" -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | grep -o '\-[0-9.]*')
G=$(python3 -c "print(round(-24-($L),2))")
[ -n "$FADE_AT" ] && { FS=$FADE_AT; FD=$(python3 -c "print(round($T-0.15-$FADE_AT,3))"); }
OWN="apad=whole_dur=$T"; [ -n "$MUSIC_ONLY" ] && { OWN="volume=0,apad=whole_dur=$T"; A=0; K=0; FS=$(python3 -c "print($T-2.75)"); FD=2.6; }
ffmpeg -nostdin -v error -y -stream_loop 3 -i "$SONG" -i "$V" -filter_complex "[0:a]atrim=0:$T,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,volume=${G}dB,volume=eval=frame:volume='1+$K*pow(clip((t-$A)/0.8,0,1),2)*(3-2*clip((t-$A)/0.8,0,1))',afade=t=in:d=0.25,afade=t=out:st=$FS:d=$FD:curve=hsin[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,$OWN[v];[m][v]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -t $T -ar 48000 -c:a pcm_s16le $TMP/pre.wav
M2=$(ffmpeg -nostdin -i $TMP/pre.wav -af loudnorm=print_format=summary -f null - 2>&1 | grep -E 'Input Integrated|Input True Peak' | grep -o '[-+][0-9.]*' | tr '\n' ' ')
G2=$(python3 -c "
l,p=[float(x) for x in '$M2'.split()]
g=round(min(-16-l,-1.5-p),2)
if g<-16-l-0.05: import sys; print('held back',round(-16-l-g,1),'dB for peaks: the result is quieter than -16 LUFS',file=sys.stderr)
print(g)")
ffmpeg -nostdin -v error -y -i "$V" -i $TMP/pre.wav -map 0:v -map 1:a -c:v copy -af "volume=${G2}dB" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t $T "$OUT"
# the check: sound level every quarter second over the last 3 s of the finished file
PK=$(ffmpeg -nostdin -i "$OUT" -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input True Peak' | grep -o '[-+][0-9.]*')
python3 -c "import sys; sys.exit('PEAK FAIL: the finished sound peaks at $PK dB, above -1 (it would clip and pop)') if float('$PK')>-1 else print('peak ok $PK')"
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
