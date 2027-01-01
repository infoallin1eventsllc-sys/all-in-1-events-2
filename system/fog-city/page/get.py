import re,subprocess,concurrent.futures as c,os
t=open('/root/.claude/projects/-home-user-all-in-1-events-2/f81b4974-2063-5e90-85c0-6919ead1699b.jsonl').read()[-3000000:]
u={}
for m in re.finditer(r'https://[a-z0-9.-]+amazonaws\.com/[^"\\ ]+',t):
    a=re.search(r'AdobeStock_(\d+)',m[0])
    if a and '20270101T' in m[0]: u[a[1]]=m[0]
def g(k):
    f=k+('.jpg' if '.jpg' in u[k].split('?')[0] else '.mov')
    if os.path.exists(f): return k,'have'
    r=subprocess.run(['curl','-sS','-m','100','-o',f,'-w','%{http_code} %{size_download}',u[k]],capture_output=True,text=True);return k,r.stdout+r.stderr[:200]
with c.ThreadPoolExecutor(6) as x:
    for r in x.map(g,u): print(*r)
