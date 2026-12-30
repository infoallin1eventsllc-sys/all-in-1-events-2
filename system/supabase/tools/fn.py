#!/usr/bin/env python3
"""Build / check edge-function payloads.
  fn.py build <slug>            -> writes payload/<slug>/<name> (repo HEAD, imports flattened), prints file list
  fn.py drift <slug>            -> latest deployed copy (from session transcripts) vs repo at commit 20f63bc
  fn.py match <slug> <version>  -> deployed copy at <version> must equal payload exactly
"""
import sys, os, re, json, glob, subprocess, difflib, hashlib
REPO='/home/user/all-in-1-events-2'; FN='system/supabase/functions'
OUT=os.environ.get('FN_OUT','/tmp/fnfix/payload')
PROJ='/root/.claude/projects/-home-user-all-in-1-events-2'
BASE=os.environ.get('FN_BASE','HEAD')  # the commit the function was last deployed from

def src(path, rev=None):
    if rev: return subprocess.run(['git','-C',REPO,'show',f'{rev}:{FN}/{path}'],capture_output=True,text=True,check=True).stdout
    return open(f'{REPO}/{FN}/{path}').read()

def closure(slug, rev=None):
    files={}
    idx=src(f'{slug}/index.ts',rev)
    files['index.ts']=idx.replace('"../_shared/','"./_shared/')
    todo=re.findall(r'"\.\./_shared/([a-z]+\.ts)"',idx); seen=[]
    while todo:
        f=todo.pop(0)
        if f in seen: continue
        seen.append(f); c=src(f'_shared/{f}',rev); files[f'_shared/{f}']=c
        todo+=re.findall(r'from "\./([a-z]+\.ts)"',c)
    return files

def deployed(slug, version=None):
    best=None
    for p in glob.glob(PROJ+'/**/*.jsonl',recursive=True):
        for line in open(p,errors='replace'):
            if 'ezbr_sha256' not in line or f'\\"slug\\":\\"{slug}\\"' not in line: continue
            try: obj=json.loads(line)
            except Exception: continue
            def walk(o):
                if isinstance(o,str):
                    if o.startswith('{"id"') and '"files"' in o:
                        try: yield json.loads(o)
                        except Exception: pass
                elif isinstance(o,dict):
                    for v in o.values(): yield from walk(v)
                elif isinstance(o,list):
                    for v in o: yield from walk(v)
            for d in walk(obj):
                if d.get('slug')!=slug or 'files' not in d: continue
                if version is not None and d.get('version')!=version: continue
                if best is None or d['version']>=best['version']: best=d
    # large results are saved whole under tool-results/ instead of inline
    for p in glob.glob(PROJ+'/**/tool-results/*',recursive=True):
        try: t=open(p,errors='replace').read()
        except Exception: continue
        if 'ezbr_sha256' not in t: continue
        cands=[]
        try: cands.append(json.loads(t))
        except Exception: pass
        try:
            o=json.loads(t)
            if isinstance(o,list): cands+=[json.loads(x['text']) for x in o if isinstance(x,dict) and 'text' in x]
        except Exception: pass
        i=t.find('{"id"')
        if i>=0:
            try: cands.append(json.JSONDecoder().raw_decode(t[i:])[0])
            except Exception: pass
        for d in cands:
            if not isinstance(d,dict) or d.get('slug')!=slug or 'files' not in d: continue
            if version is not None and d.get('version')!=version: continue
            if best is None or d['version']>=best['version']: best=d
    return best

def cmp(a,b,la,lb):
    ok=True
    for n in sorted(set(a)|set(b)):
        if n not in a: print(f'  ONLY in {lb}: {n}'); ok=False; continue
        if n not in b: print(f'  ONLY in {la}: {n}'); ok=False; continue
        if a[n]==b[n]: print(f'  same      {n} ({len(a[n])} chars)'); continue
        ok=False; d=list(difflib.unified_diff(a[n].splitlines(),b[n].splitlines(),la,lb,lineterm='',n=0))
        print(f'  DIFFERENT {n}: {sum(1 for x in d if x[:1] in "+-" and x[:3] not in ("+++","---"))} changed lines')
        for x in d[:14]: print('     '+x[:150])
    return ok

cmd,slug=sys.argv[1],sys.argv[2]
if cmd=='build':
    fs=closure(slug); d=f'{OUT}/{slug}'; os.makedirs(d+'/_shared',exist_ok=True)
    for n,c in fs.items(): open(f'{d}/{n}','w').write(c)
    for n,c in fs.items(): print(f'{d}/{n}\t{len(c)} chars\tsha {hashlib.sha256(c.encode()).hexdigest()[:10]}')
    print('total',sum(len(c) for c in fs.values()))
elif cmd=='drift':
    d=deployed(slug)
    if not d: sys.exit('no deployed copy found in transcripts: call get_edge_function first')
    live={f['name']:f['content'] for f in d['files']}
    print(f'{slug}: live version {d["version"]}, verify_jwt {d["verify_jwt"]}, {len(live)} files, vs repo at {BASE}')
    ok=cmp(live,closure(slug,BASE),'live',BASE); print('DRIFT: none' if ok else 'DRIFT: see above')
elif cmd=='match':
    v=int(sys.argv[3]); d=deployed(slug,v)
    if not d: sys.exit(f'no deployed copy of version {v} found: call get_edge_function first')
    live={f['name']:f['content'] for f in d['files']}; want={}
    for root,_,fl in os.walk(f'{OUT}/{slug}'):
        for f in fl:
            p=os.path.join(root,f); want[os.path.relpath(p,f'{OUT}/{slug}')]=open(p).read()
    print(f'{slug}: live version {d["version"]}, verify_jwt {d["verify_jwt"]}, vs payload')
    ok=cmp(live,want,'live','payload'); print('MATCH: exact' if ok else 'MATCH: NO, see above'); sys.exit(0 if ok else 1)
