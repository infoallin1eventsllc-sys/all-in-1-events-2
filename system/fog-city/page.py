import json,re
L=json.load(open('l/logos.json'))
def uniq(s,n):  # every drawing keeps its own mask names
    return re.sub(r'(id="|url\(#)([mk]\d)',lambda m:m[1]+m[2]+n,s).replace('<svg ','<svg aria-hidden="true" ')
SC=[('1','Beans','Beans fall through the dark, get pulled into a swirl and break into grounds.','Coffee preparation'),
('2','Espresso','Fog clears. The coffee pours in two streams and the cup fills.','Top-down, 14 steps'),
('3','Milk','Coffee and milk rise out of the cup, wind around each other and gather into a cloud.','Black gloves, ribbons'),
('4','Bloom','The cloud opens into a flower, then settles on the coffee as latte art.','Milk flower'),
('5','Pick yours','The drink comes apart in layers. On the real page, visitors tap a latte, an espresso or a mocha to change it.','Drink picker'),
('6','Hero','The camera swings around the cup and stops on the logo.','Cup with logo')]
LG=[('1','Fog line','Big letters with fog rolling through the lower half. Bold and modern, best on signs and bags.'),
('2','The cup','The O is a cup seen from above. The name and the coffee in one.'),
('3','The bridge','The bridge rises out of the cup like steam. Coffee and San Francisco at a glance. My pick.'),
('4','The F','An F whose arms are two drifts of fog. The simplest, and the clearest as a small phone icon.')]
s=''.join(f'<li><img src="i/s{n}.jpg" width="960" height="540" alt="Scene {n}: {t}" loading="lazy"><h3><b>{n}</b>{t}</h3><p>{d}</p><small>From your prompt: {p}</small></li>' for n,t,d,p in SC)
l=''.join(f'<li><img src="i/c{n}.jpg" width="1000" height="640" alt="Logo {n} on the cup" loading="lazy"><div class="w"><div class="f">{uniq(L[n]["full"],"f")}</div><div class="r"><span class="ic">{uniq(L[n]["icon"],"i")}</span><span class="ic sm">{uniq(L[n]["icon"],"s")}</span></div></div><h3><b>{n}</b>{t}</h3><p>{d}</p></li>' for n,t,d in LG)
open('page/index.html','w').write('''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Fog City sketch</title>
<meta name="claude:search" content="A rough moving storyboard and four logo ideas for a demo coffee brand called Fog City Roasters. Black page with a 23 second 3D sketch of one cup going from beans to a finished drink, six numbered scenes, and each logo shown on the cup, on its own and as a small icon.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="claude:viewport-fit-sides" content="cover">
<style>:root{color-scheme:dark;--c:#f3e8d6;--g:#e3a457}*{box-sizing:border-box;min-width:0}body{margin:0;background:#050404;color:var(--c);font:17px/1.5 "Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1240px;margin:auto;padding-block:32px 64px;padding-left:max(4vw,16px,env(safe-area-inset-left,0px));padding-right:max(4vw,16px,env(safe-area-inset-right,0px))}
h1{font-size:clamp(32px,5vw,50px);line-height:1.05;letter-spacing:-.03em;margin:0 0 8px}h2{font-size:clamp(26px,3.6vw,36px);line-height:1.1;letter-spacing:-.02em;margin:64px 0 8px}p{margin:0;color:#c9bdaa;max-width:64ch}
video{width:100%;aspect-ratio:16/9;display:block;border-radius:18px;background:#000;margin-top:22px;border:1px solid #2a211a}ul{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:30px 22px;grid-template-columns:repeat(3,minmax(0,1fr))}.l{grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 26px}
li img{width:100%;height:auto;display:block;border-radius:14px}h3{font-size:20px;line-height:1.2;margin:14px 0 4px;display:flex;gap:10px;align-items:baseline}h3 b{color:var(--g)}li p{font-size:16px}small{display:block;font-size:14px;color:#a3957f;margin-top:6px}
.w{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px;align-items:center;background:var(--c);color:#120d09;--k:var(--c);border-radius:14px;padding:22px;margin-top:10px}.f{height:104px}.f svg{height:100%;width:100%;display:block}.r{display:flex;gap:12px;align-items:center}
.ic{width:78px;height:78px;border-radius:50%;background:#120d09;color:var(--c);--k:#120d09;display:grid;place-items:center}.ic svg{width:66%;height:66%}.sm{width:36px;height:36px}:focus-visible{outline:3px solid var(--g);outline-offset:3px}
@media(max-width:760px){ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 14px}.l{grid-template-columns:minmax(0,1fr)}h3{font-size:18px}.w{padding:18px;gap:14px}.f{height:80px}.ic{width:62px;height:62px}.sm{width:30px;height:30px}}</style></head><body><main>
<h1>Your coffee prompts as one take</h1><p>A rough sketch I drew in code, for free, to test the flow. The finished film would look like real coffee. No sound yet.</p>
<video src="film.mp4" poster="i/poster.jpg" controls playsinline loop muted preload="metadata" aria-label="Rough moving storyboard, 23 seconds"></video>
<h2>The six scenes</h2><p>Same cup and same light the whole way. Fog carries one scene into the next.</p><ul>'''+s+'''</ul>
<h2>Four logo ideas</h2><p>Each one on the cup, on its own, and as a small icon.</p><ul class="l">'''+l+'''</ul>
</main></body></html>''')
