k=$1; cd /tmp/claude-0/s/469856706621/scratchpad/card3d
F="[0:v]scale=1080:1920,format=yuv420p,setsar=1,settb=AVTB,fps=30[c];[1:v]format=yuv420p,setsar=1,settb=AVTB,fps=30[m];[c][m]xfade=transition=fade:duration=0.2:offset=0.5[v]"
E="-c:v libx264 -profile:v high -level 4.1 -preset medium -threads 2 -b:v 3650k -maxrate 6000k -bufsize 9000k -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 60"
I="-loop 1 -framerate 30 -t 0.7 -i cov/$k.png -i out/card.pic.mp4"
ffmpeg -nostdin -v error -y $I -filter_complex "$F" -map "[v]" $E -pass 1 -passlogfile v4/p$k -f null - && ffmpeg -nostdin -v error -y $I -i tall.mp4 -filter_complex "$F" -map "[v]" -map 2:a -c:a copy $E -pass 2 -passlogfile v4/p$k -movflags +faststart v4/$k.mp4 && convert cov/$k.png -quality 90 v4/$k.jpg
