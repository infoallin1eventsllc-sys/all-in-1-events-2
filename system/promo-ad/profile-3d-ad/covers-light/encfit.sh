cd /tmp/claude-0/s/469856706621/scratchpad/card3d; mkdir -p v5
C="out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,settb=AVTB,fps=30"
F="[0:v]scale=1080:1920:$C[c];[1:v]scale=in_color_matrix=bt601:in_range=full:$C[m];[c][m]xfade=transition=fade:duration=0.2:offset=0.5[v]"
X="-c:v libx264 -profile:v high -level 4.1 -preset medium -b:v 3650k -maxrate 6000k -bufsize 9000k -pix_fmt yuv420p -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 60"
I="-loop 1 -framerate 30 -t 0.7 -i cov/c.png -framerate 30 -i ff/f%04d.jpg"
ffmpeg -nostdin -v error -y $I -filter_complex "$F" -map "[v]" $X -pass 1 -passlogfile v5/p -f null - && ffmpeg -nostdin -v error -y $I -i tall.mp4 -filter_complex "$F" -map "[v]" -map 2:a -c:a copy $X -pass 2 -passlogfile v5/p -movflags +faststart v5/fit.mp4 && rm -f v5/p*
