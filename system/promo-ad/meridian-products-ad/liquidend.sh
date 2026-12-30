#!/bin/bash
# Puts the Liquid Blob ending (Higgsfield's logo ad, website only, 5.8 s; ../product-ads/ending/liquid) on a finished ad body, 9:16.
# use: liquidend.sh <ad: fashion|coast|event|yard|fit|citrus|estate|arena|clean|garage> <work dir>
# <work dir>/fr/fr-<name>-9x16 = the ad's rendered frames with tl.json and cues.json; <work dir>/fr/end-liquid = the ending frames with cues.json;
# <work dir>/song/<ad>[-1..3].wav; <work dir>/still/<ad>.jpg = the cover still. The voice ends on "Get a quote at Meridian Interface."
# (brand_quote.mp3: brand_calm.mp3 from "get" on), because this ending shows no phone number. yard, fit and estate: song only until their voices are recorded.
set -e
A=$1;W=$2;P=$(cd $(dirname $0) && pwd);SK=$(cd $P/../../../.claude/skills && pwd);SFX=${SFX:-$SK/meridian-prospect-samples/assets/sfx};E=$W/fr/end-liquid;cd $P
export END=5.8 BRAND=brand_quote BRAND_AT=1.9;MR=6500k;MO=;SONGS=$A
case $A in
 fashion) N=fashion;CUT=36.0;HL="Get your|brand seen";C="--at 2.9";;
 coast) export SONG_OK=1;N=coast;CUT=26.1;HL="Five tools.|One studio.";C="--at 25.2 --plate top --edge 745";;
 # arena: SFX=<folder with the kit's sounds plus bed, crowd, firework and burst.wav> (see arenaframes.sh)
 arena) N=arena;CUT=26.1;HL="Five tools.|One studio.";C="--at 24.4 --plate bottom --edge 1110 --shift -300";STILL=$W/still/arena.jpg;SONGS="arena-1 arena-2 arena-3";;
 event) N=sx;CUT=22.866667;HL="Event Package";C="--at 21.6 --plate top --shift 50 --edge 505";;
 yard) N=yard;CUT=42.5;HL="Win the|whole street";C="--at 1.3 --shift -560";MR=4500k;MO=1;SONGS="yard-1 yard-2 yard-3";;
 fit) N=fit;CUT=41.25;HL="Fill your|classes";C="--at 39.6";MR=4500k;MO=1;SONGS="fit-1 fit-2 fit-3";;
 citrus) N=citrus;CUT=24.25;HL="Event Package";C="--at 23.6 --plate top --edge 560";MR=4500k;STILL=$W/still/citrus.jpg;SONGS="citrus-1 citrus-2 citrus-3";;
 # clean (ad 8) and garage (ad 16): CUT comes from the render's own tl.json; COVER_AT=<second> and COVER_ARGS say where the cover is taken; NOVOICE=1 makes the
 # song-only previews; SONGS_PICK=<name> builds his song only; the voice's last line (k_quote, m_quote) lands 1.5 s into the ending, QLEN = its length
 clean) N=clean;CUT=$(python3 -c "import json;print(json.load(open('$W/fr/fr-clean-9x16/tl.json'))['cut'])");HL="Fill your|schedule";C="--at ${COVER_AT:-1.6} $COVER_ARGS";MR=4500k;SONGS=${SONGS_PICK:-"clean-1 clean-2 clean-3"};if [ -n "$NOVOICE" ]; then MO=1; else export BRAND=k_quote BRAND_AT=1.5;QLEN=${QLEN:-2.0}; fi;;
 garage) N=garage;CUT=$(python3 -c "import json;print(json.load(open('$W/fr/fr-garage-9x16/tl.json'))['cut'])");HL="Keep your|bays full";C="--at ${COVER_AT:-1.6} $COVER_ARGS";MR=4500k;SONGS=${SONGS_PICK:-"garage-1 garage-2 garage-3"};if [ -n "$NOVOICE" ]; then MO=1; else export BRAND=m_quote BRAND_AT=1.5;QLEN=${QLEN:-2.0}; fi;;
 estate) N=estate;CUT=40.5;HL="Open more|doors";C="--at 3.6";MR=4500k;STILL=$W/still/estate.jpg;MO=1;SONGS="estate-1 estate-2 estate-3";;
esac
F=$W/fr/fr-$N-9x16;ln -sfn $E $W/fr/end-liquid-$N-9x16
case $A in
 event) BRAND=$P/vo/brand_quote.mp3 python3 ../event-package-ad/mixvo.py ../event-package-ad/vo sunset $F/tl.json $F/cues.json $E/cues.json $SFX $W/$A.wav;;
 fashion) # c_close_short.mp3 = c_close.mp3 up to "we can help you market it."
   python3 - $F/tl.json $W/$A-tl.json <<'EOF'
import json,sys
t=json.load(open(sys.argv[1]));t['lines'][-1][1]='c_close_short.mp3';json.dump(t,open(sys.argv[2],'w'))
EOF
   python3 mix.py vo $W/$A-tl.json $F/cues.json $E/cues.json $SFX $W/$A.wav;;
 coast|arena) python3 mix.py vo $F/tl.json $F/cues.json $E/cues.json $SFX $W/$A.wav;;
 clean|garage) if [ -n "$NOVOICE" ]; then ffmpeg -nostdin -v error -y -f lavfi -t $(python3 -c "print($CUT+$END)") -i anullsrc=r=48000:cl=stereo $W/$A.wav; else python3 mix.py vo $F/tl.json $F/cues.json $E/cues.json $SFX $W/$A.wav; fi;;
 citrus) BRAND=../../meridian-products-ad/vo/brand_quote python3 mix.py ../event-package-ad/vo $F/tl.json $F/cues.json $E/cues.json $SFX $W/$A.wav;;
 *) ffmpeg -nostdin -v error -y -f lavfi -t $(python3 -c "print($CUT+$END)") -i anullsrc=r=48000:cl=stereo $W/$A.wav;;
esac
CUT=$CUT FMTS=9x16 MAXRATE=$MR CRF=19 ../product-ads/crm/build.sh $W/fr $N $W/$A.wav liquid $W/out
V=$W/out/meridian-$N-liquid-9x16-reels-tiktok-shorts
node $SK/meridian-social-video/scripts/cover.cjs $V.mp4 $C ${STILL:+--still $STILL} --headline "$HL" --bake --maxrate $MR | tail -1
for s in $SONGS; do
 [ $s = arena-3 ] && export SONG_OK=1 # the old Ad 11 song, picked by Otis; songs 1 and 2 pass the check on their own
 { env ${MO:+MUSIC_ONLY=1} VOICE_END=$(python3 -c "print(.5+$CUT+${BRAND_AT}+${QLEN:-2.05})") ./addmusic.sh $V-with-cover.mp4 $W/song/$s.wav $W/$s.mp4 2>&1 || echo "CHECK $s"; if [ -z "$C1" ]; then ./clientcopy.sh $W/$s.mp4 $W/c-$s.mp4; else # same picture as the first song's copy: only the sound changes
  ffmpeg -nostdin -v error -y -i $C1 -i $W/$s.mp4 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -movflags +faststart $W/c-$s.mp4; fi; } > $W/$s.log 2>&1; C1=${C1:-$W/c-$s.mp4}
done
echo "DONE $A"
