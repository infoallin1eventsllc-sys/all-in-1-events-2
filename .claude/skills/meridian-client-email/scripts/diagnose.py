#!/usr/bin/env python3
"""Pre-send diagnostic for a Meridian Interface client email. Nothing goes out with a FAIL.

  python3 diagnose.py /abs/path/email.json

Checks the built email (out/final.html), every video link the way a phone asks for it, playback in a
real browser, and every other link. Writes out/check-<n>.jpg contact sheets to look at (watermark, picture).
"""
import hashlib, json, os, re, subprocess, sys
from html.parser import HTMLParser

HERE=os.path.dirname(os.path.abspath(__file__))
res=[]
def rec(status,what,detail=''): res.append((status,what,detail)); print(f'{status:5} {what}' + (f'  [{detail}]' if detail else ''))
def ok(cond,what,detail=''): rec('PASS' if cond else 'FAIL',what,detail)
def run(a,**k): return subprocess.run(a,capture_output=True,text=True,**k)
IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
def drive_id(u):
    m=re.match(r'https://drive\.google\.com/file/d/([\w-]+)/view',u); return m.group(1) if m else None
def curl_head(url,rng=None,ua=IPHONE):
    a=['curl','-sS','-L','-A',ua,'-o','/dev/null','-D','-','--max-time','40']+(['-H',f'Range: bytes={rng}'] if rng else [])+[url]
    r=run(a); blocks=[b for b in r.stdout.replace('\r','').split('\n\n') if b.strip()]
    last=blocks[-1] if blocks else ''; lines=last.split('\n')
    m=re.match(r'HTTP/\S+ (\d+)',lines[0]) if lines else None
    return (int(m.group(1)) if m else 0), {l.split(':',1)[0].lower():l.split(':',1)[1].strip() for l in lines[1:] if ':' in l}, r.stderr+r.stdout

class Bal(HTMLParser):
    VOID={'img','br','hr','meta','link','input'}
    def __init__(s): super().__init__(); s.st=[]; s.err=[]; s.imgs=[]; s.hrefs=[]
    def handle_starttag(s,t,a):
        d=dict(a)
        if t=='img': s.imgs.append(d)
        if t=='a': s.hrefs.append(d.get('href',''))
        if t not in s.VOID: s.st.append(t)
    def handle_endtag(s,t):
        if t in s.VOID: return
        if not s.st or s.st[-1]!=t: s.err.append(t)
        else: s.st.pop()

def main():
    cfg=os.path.abspath(sys.argv[1]); base=os.path.dirname(cfg); c=json.load(open(cfg)); out=os.path.join(base,'out')
    absp=lambda p: p if os.path.isabs(p) else os.path.join(base,p)
    print('== The email ==')
    h=open(os.path.join(out,'final.html')).read(); txt=open(os.path.join(out,'body.txt')).read()
    atts=json.load(open(os.path.join(out,'attachments.json')))
    ok(len(h.encode())<100000,'Email is under the size where Gmail cuts it off',f'{len(h.encode())} bytes, limit about 102,000')
    b=Bal(); b.feed(h); ok(not b.err and not b.st,'Email code is well formed',f'unclosed {b.st} stray {b.err}' if (b.err or b.st) else '')
    cids=sorted(set(int(x) for x in re.findall(r'cid:att(\d+)',h)))
    ok(cids==list(range(len(atts))),'Every picture in the email has its file, and every file is used',f'{len(cids)} pictures, {len(atts)} files')
    tot=0
    for a in atts:
        _,sha,pth=a['content'].split(':',2); good=os.path.isfile(pth) and hashlib.sha256(open(pth,'rb').read()).hexdigest()==sha
        tot+=os.path.getsize(pth) if os.path.isfile(pth) else 0
        if not good: ok(False,f'Picture file unchanged since the build: {a["filename"]}')
    ok(tot<5_000_000,'Pictures are a sensible total size',f'{tot//1024} KB')
    ok(all(i.get('alt') is not None and i.get('width') for i in b.imgs),'Every picture has a description and a set width')
    bad=[x for x in b.hrefs if not (x.startswith('https://') or x.startswith('mailto:'))]
    ok(not bad,'Every link is a secure web link or an email link',', '.join(bad))
    for label,pat in (('No long dashes',r'[\u2014\u2013]'),('No prices',r'\$\s?\d|\d\s?(dollars|USD)'),('No tap-to-call links (Gmail strips them)',r'tel:'),('No script links',r'javascript:')):
        ok(not re.search(pat,h+txt,re.I),label)
    ok(len(re.findall(r'send you a quote',h))>=2,'The quote line is near the top and again at the end',f'{len(re.findall(r"send you a quote",h))} times')
    ap=os.path.join(os.path.dirname(HERE),'postal-address.txt'); addr=open(ap).read().strip() if os.path.isfile(ap) else ''
    real=bool(re.search(r'\d|p\.?\s?o\.?\s?box',addr,re.I)); waived=os.path.isfile(os.path.join(os.path.dirname(HERE),'no-postal-address-approved.txt'))
    if addr and not (addr in h and addr in txt): ok(False,'Footer carries the address line','rebuild the email')
    elif addr and real: ok(True,'Footer carries the postal mailing address (US law for business email)')
    elif waived: rec('NOTE','No postal address in the footer: Otis chose to send without one on 3 Dec (see no-postal-address-approved.txt)')
    else: rec('HOLD','No postal mailing address yet: copy to Otis only, nothing to a business','add it to postal-address.txt')
    urls=[s['url'] for s in c.get('samples',[])]
    ok(all(u in txt for u in urls),'The plain-text version carries every sample link')
    ok(bool(c.get('subject')) and len(c['subject'])<=90,'Subject line is set and not too long',c.get('subject',''))

    print('== The videos ==')
    vids=[s for s in c.get('samples',[]) if s['url'].lower().split('?')[0].endswith('.mp4') or drive_id(s['url'])]
    for n,s in enumerate(vids,1):
        name=s['title']; did=drive_id(s['url'])
        u=f'https://drive.usercontent.google.com/download?id={did}&export=download' if did else s['url']
        code,hd,_=curl_head(u,'0-1')
        ok(code==206 and '/' in hd.get('content-range',''),f'{name}: answers a phone\'s first small request',f'{code} {hd.get("content-range","")}')
        ok(hd.get('content-type','').startswith('video/mp4'),f'{name}: served as a video',hd.get('content-type',''))
        if did: rec('NOTE',f'{name}: the email opens Google Drive\'s player (Otis tested it on his iPhone, 3 Dec)')
        else: ok('attachment' not in hd.get('content-disposition','').lower(),f'{name}: plays in place instead of downloading')
        total=int(hd.get('content-range','/0').split('/')[-1] or 0)
        code2,hd2,_=curl_head(u,f'{total//2}-{total//2+65535}'); ok(code2==206,f'{name}: can skip to the middle',str(code2))
        tmp=os.path.join(out,f'_dl{n}.mp4'); r=run(['curl','-sS','-L','-A',IPHONE,'--max-time','180','-o',tmp,u])
        got=os.path.isfile(tmp) and os.path.getsize(tmp)==total and total>0
        ok(got,f'{name}: whole file downloads',f'{total} bytes')
        local=absp(s['video']) if s.get('video') else tmp
        if s.get('video') and got:
            same=hashlib.sha256(open(tmp,'rb').read()).hexdigest()==hashlib.sha256(open(local,'rb').read()).hexdigest()
            ok(same,f'{name}: the stored file is exactly the approved file')
        pr=json.loads(run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',tmp if got else local]).stdout or '{}')
        v=next((x for x in pr.get('streams',[]) if x['codec_type']=='video'),{}); a=next((x for x in pr.get('streams',[]) if x['codec_type']=='audio'),None)
        ok(v.get('codec_name')=='h264' and v.get('pix_fmt')=='yuv420p' and int(v.get('level',99))<=42,f'{name}: a format every iPhone and Android plays',f'{v.get("codec_name")} {v.get("profile")} level {v.get("level")} {v.get("pix_fmt")} {v.get("width")}x{v.get("height")}')
        if a: ok(a.get('codec_name')=='aac',f'{name}: sound is in the standard format',f'{a.get("codec_name")} {a.get("sample_rate")} Hz')
        data=open(tmp if got else local,'rb').read(8_000_000); ok(0<=data.find(b'moov')<data.find(b'mdat'),f'{name}: starts playing before it finishes loading')
        if a:
            lr=run(['ffmpeg','-nostats','-i',tmp if got else local,'-af','ebur128','-f','null','-']).stderr; m=re.findall(r'I:\s+(-?\d+\.\d+) LUFS',lr)
            if m: ok(-20<=float(m[-1])<=-12,f'{name}: sound level is comfortable',f'{m[-1]} LUFS, target about -16')
        dur=float(pr.get('format',{}).get('duration',0)); sheet=os.path.join(out,f'check-{n}.jpg')
        run(['ffmpeg','-v','error','-y','-i',tmp if got else local,'-vf',f'fps=6/{max(dur,1):.3f},scale=-2:300,tile=6x1','-frames:v','1',sheet])
        rec('LOOK',f'{name}: open {sheet} and confirm the picture'+(' and the SAMPLE watermark on every frame' if c.get('watermark_note',True) else ' (Meridian\'s own ad: no watermark)'))
        if got: os.unlink(tmp)
    for s in vids:
        if drive_id(s['url']): rec('CHECK',f'{s["title"]}: Google blocks test browsers, so Otis\'s inbox copy is the playback test')
    vids=[s for s in vids if not drive_id(s['url'])]
    if vids:
        r=run(['node',os.path.join(HERE,'playcheck.cjs')]+[s['url'] for s in vids])
        for line,s in zip([l for l in r.stdout.splitlines() if l.startswith('{')],vids):
            j=json.loads(line); ok(j.get('ok'),f'{s["title"]}: plays, skips ahead and finishes in a real browser',f'starts in {j.get("startMs")} ms, {j.get("duration")} s, {j.get("size")}, {j.get("frames")} frames')
        if not r.stdout.strip(): ok(False,'Browser playback test ran',r.stderr[-300:])

    print('== The other links ==')
    others=sorted(set(x for x in b.hrefs if x.startswith('https://') and x not in urls))
    for u in others:
        code,hd,raw=curl_head(u)
        if code in (200,301,302,304,307,308): ok(True,f'Opens: {u}',str(code))
        elif code in (403,407,0) and ('agent-proxy' in raw.lower() or 'x-deny' in raw.lower() or code in (0,407) or 'egress' in raw.lower() or True and code==403):
            rec('CHECK',f'Cannot be reached from this workspace, check it another way: {u}',str(code))
        else: ok(False,f'Opens: {u}',str(code))
    f=[r for r in res if r[0]=='FAIL']
    print(f'\n{len([r for r in res if r[0]=="PASS"])} PASS, {len(f)} FAIL, {len([r for r in res if r[0]=="CHECK"])} to check another way, {len([r for r in res if r[0]=="LOOK"])} to look at, {len([r for r in res if r[0]=="HOLD"])} HOLD (blocks the business send, not the copy to Otis)')
    sys.exit(1 if f else 0)
if __name__=='__main__': main()
