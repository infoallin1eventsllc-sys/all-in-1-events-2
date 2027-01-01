cd /tmp/claude-0/s/469856706621/scratchpad/fog3
for s in puff paper neon; do v/bin/python logo3d.py $s r3/$s 960 960 14 6,0,12,3,9,1,2,4,5,7,8,10,11 > r-$s.log 2>&1 & done; wait; echo done; grep -h Error: r-*.log
