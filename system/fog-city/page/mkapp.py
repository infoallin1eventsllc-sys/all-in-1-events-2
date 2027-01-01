"""Builds the private page (site/) and, with `live`, the copy for meridianinterface.com (live/), which carries the Meridian bar and the link picture."""
import json,re,sys,shutil,os
m=json.load(open('meta.json'));h=open('index.src.html').read();a=open('app.src.js').read().replace('/*META*/',json.dumps(m,separators=(',',':')))
open('site/app.js','w').write(a);open('site/index.html','w').write(h.replace('<!--HEAD-->','').replace('<!--BAR-->',''))
if 'live' in sys.argv:
    os.makedirs('live',exist_ok=True);shutil.copytree('site','live',dirs_exist_ok=True)
    U='https://meridianinterface.com/demos/fog-city/';T='Fog City Roasters: coffee shop website demo by Meridian Interface'
    D='Scroll and the coffee gets made. Fill a cup, pick a roast and design your own merch. A demonstration coffee shop website by Meridian Interface.'
    ld={"@context":"https://schema.org","@type":"WebSite","name":"Fog City Roasters: coffee shop website","url":U,"description":"A working demonstration designed and built by Meridian Interface, a design and development studio. This page is a demonstration hosted on meridianinterface.com.","creator":{"@type":"ProfessionalService","@id":"https://meridianinterface.com/#studio","name":"Meridian Interface","url":"https://meridianinterface.com/"},"isPartOf":{"@type":"WebSite","name":"Meridian Interface","url":"https://meridianinterface.com/"}}
    head=f'''<meta name="description" content="{D}">
<link rel="canonical" href="{U}">
<meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:title" content="Fog City Roasters: fog calls for coffee"><meta property="og:description" content="{D}"><meta property="og:image" content="{U}share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld)}</script>
'''
    bar='<aside id="meridian-demo-bar" aria-label="About this demonstration"><img src="brand/meridian-mark.png" alt="Meridian Interface"><span class="mb-built"><span class="mb-long">Built by Meridian Interface</span><span class="mb-short">Demo by Meridian</span></span><span class="mb-tag">Demonstration</span><a class="mb-home" href="/"><span class="mb-long">meridianinterface.com &rarr;</span><span class="mb-short">Meridian &rarr;</span></a></aside>\n<noscript><p style="padding:70px 20px 20px">This demonstration page needs JavaScript. To talk to Meridian Interface, call 281-882-9198.</p></noscript>\n'
    h=re.sub(r'<meta name="claude:[^>]+>\n','',h).replace('<title>Fog City Roasters</title>',f'<title>{T}</title>').replace('<!--HEAD-->',head).replace('<!--BAR-->',bar)
    open('live/index.html','w').write(h)
    c=open('site/style.css').read().replace('--bar:0px','--bar:46px')+'''
/* the Meridian bar, as on the other demos */
#meridian-demo-bar{position:fixed;top:0;left:0;right:0;height:var(--bar);z-index:60;display:flex;align-items:center;gap:14px;padding:0 max(16px,env(safe-area-inset-right,0px)) 0 max(16px,env(safe-area-inset-left,0px));background:#0f172a;color:#fff;font-size:13px;line-height:1.2}
#meridian-demo-bar img{height:26px;width:auto;flex:none}.mb-built{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mb-tag{color:#cbd5e1;border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:4px 10px;font-size:12px}
.mb-home{margin-left:auto;flex:none;color:#fff;text-decoration:none;font-weight:700;background:#2563eb;padding:0 12px;min-height:44px;display:flex;align-items:center;border-radius:8px}.mb-home:hover{background:#1d4ed8}.mb-short{display:none}#meridian-demo-bar :focus-visible{outline-color:#fff}
@media(max-width:700px){.mb-tag,.mb-long{display:none}.mb-short{display:inline}#meridian-demo-bar{gap:8px;padding-inline:10px;font-size:12px}}
'''
    open('live/style.css','w').write(c)
