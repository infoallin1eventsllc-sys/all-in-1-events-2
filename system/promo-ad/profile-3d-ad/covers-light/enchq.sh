cd /tmp/claude-0/s/469856706621/scratchpad/card3d; mkdir -p v6
C="out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,settb=AVTB,fps=30"
F="[0:v]scale=1080:1920:$C[c];[1:v]scale=in_color_matrix=bt601:in_range=full:$C,unsharp=3:3:0.35[m];[c][m]xfade=transition=fade:duration=0.2:offset=0.5[v]"
ffmpeg -nostdin -v error -y -loop 1 -framerate 30 -t 0.7 -i cov/c.png -framerate 30 -i ff/f%04d.jpg -i tall.mp4 -filter_complex "$F" -map "[v]" -map 2:a -c:a copy -c:v libx264 -profile:v high -level 4.1 -preset medium -crf 13 -maxrate 16M -bufsize 20M -pix_fmt yuv420p -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 30 -movflags +faststart v6/meridian-3d-card-instagram.mp4
