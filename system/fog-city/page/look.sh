cd /tmp/claude-0/s/469856706621/scratchpad/fog2
(nohup node serve.cjs 4832 site >/dev/null 2>&1 &);(nohup node serve.cjs 4833 live >/dev/null 2>&1 &);sleep 1;rm -f log.*
for p in ${PORTS:-4832 4833}; do for w in 360 700 1440 390 1180; do echo "$p $w"; done; done | xargs -P4 -L1 sh -c 'timeout 90 node test.cjs $0 $1 > log.$0.$1 2>&1'
cat log.* | grep -c "^ok"
grep -hv "^ok" log.* | cut -c1-170 | head -14
