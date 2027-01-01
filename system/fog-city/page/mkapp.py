import json,re
m=json.load(open('meta.json'));n=[0]
def uni(f):
    s=open(f).read();n[0]+=1;i=f'w{n[0]}'
    w=re.search(r'<path d="([^"]+)" fill="var\(--k,#000\)"/>',s);s=s.replace(w.group(0),f'<mask id="{i}" maskUnits="userSpaceOnUse" x="0" y="90" width="220" height="120"><path fill="#fff" d="M0 90H220V210H0Z"/><path fill="#000" d="{w.group(1)}"/></mask>')
    s=s.replace('<path d="M22 112H178C',f'<path mask="url(#{i})" d="M22 112H178C');assert 'var(--k' not in s,f
    return s.replace('<svg ','<svg aria-hidden="true" ')
h=open('index.src.html').read()
h=re.sub('<!--(FULL|ICON)-->',lambda x:uni(f'art/3-{x.group(1).lower()}.svg'),h);open('site/index.html','w').write(h)
a=open('app.src.js').read().replace('/*META*/',json.dumps(m,separators=(',',':'))).replace('/*ICON*/',json.dumps(uni('art/3-icon.svg')))
open('site/app.js','w').write(a)
