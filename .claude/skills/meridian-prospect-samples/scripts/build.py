#!/usr/bin/env python3
"""Meridian prospect sample kit: one config -> website mockup, 15 s vertical ad, digital card.
Every output carries the SAMPLE / MERIDIAN INTERFACE watermark.
usage: build.py config.json outdir   (photos referenced in config are copied from config's photo_dir)"""
import json, sys, os, shutil, html as H

cfg = json.load(open(sys.argv[1])); out = sys.argv[2]
KIT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, KIT); import fx
src_dir = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), cfg.get('photo_dir', 'photos'))
for sub in ('site', 'ad', 'card'):
    os.makedirs(f'{out}/{sub}/img', exist_ok=True)
    for f in ('hanken-grotesk-var-latin.woff2', 'inter-var-latin.woff2', 'instrument-serif-latin.woff2'):
        shutil.copy(f'{KIT}/{f}', f'{out}/{sub}/{f}')

used = set()
def img(name):
    used.add(name); return 'img/' + name
e = H.escape
# theme: cfg "palette" (a name from fx.PALETTES) gives a full theme; cfg "theme" values override it
T = dict(fx.theme_from_palette(cfg['palette'])) if cfg.get('palette') else {}
T.update(cfg.get('theme') or {})
theme_css = (":root{--ink:%(ink)s;--panel:%(panel)s;--line:%(line)s;--text:%(text)s;--soft:%(soft)s;"
             "--acc:%(acc)s;--acctext:%(acc_text)s;--hi:%(hi)s;--paper:%(paper)s;--papertext:%(paper_text)s;--papersoft:%(paper_soft)s;--paperhi:%(paper_hi)s;"
             "--display:\"Hanken Grotesk\",Arial,sans-serif;--body:\"Inter\",Arial,sans-serif}") % T
FONTS = ('@font-face{font-family:"Hanken Grotesk";src:url(hanken-grotesk-var-latin.woff2) format("woff2");font-weight:100 900}'
         '@font-face{font-family:"Inter";src:url(inter-var-latin.woff2) format("woff2");font-weight:100 900}'
         '@font-face{font-family:"Instrument Serif";src:url(instrument-serif-latin.woff2) format("woff2");font-weight:400}')
EDIT = cfg.get('type') == 'editorial'   # big editorial serif headlines (Instrument Serif)
SERIF = '"Instrument Serif",Georgia,serif'
# ---------------- backgrounds (optional cfg['bg']) ----------------
#  {"hero": photo, "texture": photo}   photo backgrounds (Dec 2026 first version)
#  {"style": one of fx.STYLES, "hero": optional photo for landscape/dither/halftone, "texture": optional photo for lower sections}
BG = cfg.get('bg') or {}
rgba = fx.rgba
GRAIN = fx.GRAIN
FX_FILES = []
FX = ''
if BG.get('style') and BG['style'] != 'photo':
    FX, FX_FILES = fx.make_bg(BG['style'], T, f'{out}/fx', os.path.join(src_dir, BG['hero']) if BG.get('hero') else None)
def bg_site_css():
    if not BG: return ''
    ink = T['ink']; k = .62; glow = f'radial-gradient(ellipse at 85% 15%,{rgba(T["acc"], .28)} 0%,transparent 55%)'
    if FX:
        k = {'dither': .86, 'halftone': .8, 'grass': .75, 'landscape': .72, 'thermal': .7}.get(BG['style'], .62)   # busy styles need more shade behind the words
        hero = f'{glow},linear-gradient(90deg,{rgba(ink, k)} 0%,{rgba(ink, k * .6)} 42%,{rgba(ink, 0)} 100%),{FX}'
        low = (f'linear-gradient(180deg,{rgba(ink, .8)},{rgba(ink, .9)}),url({img(BG["texture"])}) center/cover fixed' if BG.get('texture')
               else f'linear-gradient(180deg,{rgba(ink, .55)},{rgba(ink, .75)}),{FX}')
    else:
        hero = f'{glow},linear-gradient(90deg,{rgba(ink, .93)} 0%,{rgba(ink, .76)} 48%,{rgba(ink, .45)} 100%),url({img(BG["hero"])}) center/cover'
        low = f'linear-gradient(180deg,{rgba(ink, .8)},{rgba(ink, .9)}),url({img(BG.get("texture", BG["hero"]))}) center/cover fixed'
    mob = f'@media (max-width:820px){{.hero{{background:linear-gradient({rgba(ink, k)},{rgba(ink, k * .8)}),{FX}}}}}' if FX else ''
    return (f'.hero{{position:relative;background:{hero}}}' + mob +
            f'section.block:not(.light):not(.quote){{background:{low}{";background-attachment:fixed" if FX and not BG.get("texture") else ""}}}'
            '.strip{background-image:linear-gradient(90deg,rgba(0,0,0,.12),rgba(255,255,255,.06),rgba(0,0,0,.12))}'
            f'.grain{{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:.09;background:{GRAIN}}}')
def bg_layer(cls, a_top, a_bot):  # a background layer under a stage or card, tinted with the theme ink
    if not BG: return ''
    if FX: a_top, a_bot = round(a_top * .5, 2), round(a_bot * .72, 2)   # textures are made to be seen
    pic = (f'<b class="fxl" style="position:absolute;inset:-4%;background:{FX};background-size:cover"></b>' if FX else
           f'<img src="{img(BG["hero"])}" alt="" style="position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;filter:saturate(.85)">')
    return (f'<div class="{cls}" style="position:absolute;inset:0;z-index:0;overflow:hidden">{pic}'
            f'<i style="position:absolute;inset:0;background:linear-gradient(180deg,{rgba(T["ink"], a_top)},{rgba(T["ink"], a_bot)})"></i>'
            f'<i style="position:absolute;inset:0;opacity:.1;background:{GRAIN}"></i></div>')

def mark(a, b):  # wordmark: plain part + accent part
    return f'{e(a)} <i>{e(b)}</i>' if b else e(a)

# ---------------- website ----------------
SITE_CSS = FONTS + theme_css + """
*{box-sizing:border-box}body{margin:0;background:var(--ink);color:var(--text);font:400 16px/1.6 var(--body);-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:0 28px}
.top{background:rgba(0,0,0,.35);color:var(--soft);font-size:13px}.top .wrap{display:flex;justify-content:space-between;gap:16px;padding-block:8px;flex-wrap:wrap}
header.bar{border-bottom:1px solid var(--line);background:var(--ink)}header.bar .wrap{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-block:18px}
.mark{font:800 21px/1 var(--display);letter-spacing:.16em;text-transform:uppercase}.mark i{font-style:normal;color:var(--hi)}
nav.main{display:flex;gap:28px;font:600 14px var(--body);letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}
.btn{white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:6px;font:700 15px var(--body);letter-spacing:.02em}
.btn.acc{background:var(--acc);color:var(--acctext)}.btn.line{box-shadow:inset 0 0 0 1.5px var(--soft);color:var(--text)}
.hero .wrap{display:grid;grid-template-columns:1.05fr 1fr;gap:44px;align-items:center;padding-block:64px 72px}
.eyebrow{font:700 13px var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--hi)}
h1{font:800 54px/1.03 var(--display);letter-spacing:-.015em;margin:14px 0 0;text-wrap:balance}
.lede{margin:18px 0 0;font-size:18px;color:var(--soft);max-width:50ch}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.heroimg{position:relative}.heroimg img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;box-shadow:0 30px 60px -30px #000}
.heroimg span{position:absolute;left:14px;bottom:14px;background:rgba(0,0,0,.72);color:#fff;padding:8px 12px;border-radius:6px;font:600 13px var(--body)}
.strip{background:var(--acc);color:var(--acctext)}.strip .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding-block:18px;font:700 15px var(--body);text-align:center}
section.block{padding:76px 0}
h2{font:800 38px/1.1 var(--display);letter-spacing:-.01em;margin:10px 0 0;text-wrap:balance}
.sub{color:var(--soft);max-width:62ch;margin:12px 0 0}
.feature{display:grid;grid-template-columns:1.25fr 1fr;gap:18px;margin-top:34px}.feature img{width:100%;height:100%;object-fit:cover;border-radius:10px}
.feature>img{aspect-ratio:4/3}.feature .side{display:grid;gap:18px}.feature .side img{aspect-ratio:16/10}
.light{background:var(--paper);color:var(--papertext)}.light .sub,.light .cards p{color:var(--papersoft)}.light .eyebrow,.light .revs .st{color:var(--paperhi)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:34px}
.cards img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px}.cards h3{font:800 20px/1.2 var(--display);margin:14px 0 4px}.cards p{margin:0;font-size:15px;color:var(--soft)}
.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:34px}
.svc div{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:22px}
.svc b{display:block;font:800 18px/1.2 var(--display);margin-bottom:10px}
.svc ul{margin:0;padding:0;list-style:none;color:var(--soft);font-size:15px;display:grid;gap:5px}
.svc div{color:var(--text)}.light .svc div:not(.hot){background:#fff;border-color:rgba(0,0,0,.08);color:var(--papertext)}.light .svc div:not(.hot) ul{color:var(--papersoft)}
.svc .hot{background:var(--acc);border-color:var(--acc);color:var(--acctext)}.svc .hot ul{color:var(--acctext)}
.gal{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:34px}.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px}
.quote{background:var(--panel);border-block:1px solid var(--line);text-align:center}
.quote p{font:800 32px/1.22 var(--display);max-width:26ch;margin:0 auto;text-wrap:balance}.quote span{display:block;margin-top:14px;color:var(--soft);font-size:15px}
.revs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}
.revs div{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:22px;display:grid;gap:12px;align-content:start}
.light .revs div{background:#fff;border-color:rgba(0,0,0,.08)}
.revs .st{color:var(--hi);letter-spacing:.15em}.revs p{margin:0;font-size:15.5px}.revs b{font-size:14px;color:var(--soft)}.light .revs b{color:var(--papersoft)}
.deal{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}.deal span{border:1px solid var(--line);border-radius:999px;padding:9px 16px;font:600 14.5px var(--body)}
.contact{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin-top:34px}
.contact dl{margin:0;display:grid;grid-template-columns:max-content 1fr;gap:10px 22px;font-size:17px}.contact dt{color:var(--soft)}.contact dd{margin:0;font-weight:600}
.form{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:24px;display:grid;gap:12px}
.form label{font:600 13px var(--body);color:var(--soft)}.form i{display:block;height:46px;border-radius:6px;background:var(--ink);border:1px solid var(--line);margin-top:6px}.form i.tall{height:96px}
footer{border-top:1px solid var(--line);color:var(--soft);font-size:13px}footer .wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-block:22px 60px}
.wm{position:fixed;inset:-40%;z-index:50;pointer-events:none;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:120px 90px;transform:rotate(-24deg);opacity:.16}
.wm span{font:800 34px/1 var(--display);letter-spacing:.2em;color:#fff;mix-blend-mode:difference;white-space:nowrap}
.tagbar{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;color:#14171b;text-align:center;font:700 13px var(--body);padding:9px 12px}
@media (max-width:820px){.wrap{padding:0 18px}nav.main{display:none}.mark{font-size:16px;letter-spacing:.12em}header.bar .btn{min-height:42px;padding:0 14px;font-size:14px}
.top .wrap span:last-child{display:none}.hero .wrap{grid-template-columns:1fr;gap:26px;padding-block:36px 44px}h1{font-size:36px}.lede{font-size:16.5px}.cta .btn{flex:1 1 100%}
.strip .wrap{grid-template-columns:1fr 1fr;font-size:14px}section.block{padding:52px 0}h2{font-size:28px}.feature,.contact,.cards,.revs{grid-template-columns:1fr!important}
.svc{grid-template-columns:1fr 1fr;gap:10px}.svc div{padding:16px}.gal{grid-template-columns:1fr 1fr}.quote p{font-size:25px}.contact dl{font-size:16px}.wm{gap:90px 50px}.wm span{font-size:24px}.tagbar{font-size:12px}}
"""
# ---- Dec 2026 upgrades: glass surfaces, motion on scroll, social proof, tap-to-choose form, connected steps ----
SITE_CSS += f"""
header.bar{{position:sticky;top:0;z-index:30;background:{rgba(T['ink'], .88)};backdrop-filter:blur(16px) saturate(1.5);-webkit-backdrop-filter:blur(16px) saturate(1.5);transition:box-shadow .3s}}
header.bar.stuck{{box-shadow:0 12px 30px -18px #000}}
section.block:not(.light) .svc>div:not(.hot),section.block:not(.light) .revs>div,.form,.heroimg{{background:linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.035));backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);border:1px solid rgba(255,255,255,.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 22px 44px -26px rgba(0,0,0,.75)}}
.heroimg{{padding:8px;border-radius:16px}}.heroimg img{{box-shadow:none}}
.btn{{transition:transform .2s,box-shadow .2s}}.btn:hover{{transform:translateY(-2px)}}
.btn.acc{{position:relative;overflow:hidden;box-shadow:0 10px 26px -12px {rgba(T['acc'], .9)}}}
.btn.acc::after{{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.4) 50%,transparent 65%);transform:translateX(-130%);animation:shine 4.8s ease-in-out infinite}}
@keyframes shine{{0%,72%{{transform:translateX(-130%)}}100%{{transform:translateX(130%)}}}}
.svc>div,.revs>div,.cards>div{{transition:transform .35s,box-shadow .35s}}.svc>div:hover,.revs>div:hover,.cards>div:hover{{transform:translateY(-4px)}}
.rv{{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--d,0s),transform .8s cubic-bezier(.2,.7,.2,1) var(--d,0s)}}.rv.in{{opacity:1;transform:none}}
.hero .wrap>div:first-child>*{{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}}.hero .wrap>div:first-child>:nth-child(2){{animation-delay:.08s}}.hero .wrap>div:first-child>:nth-child(3){{animation-delay:.16s}}.hero .wrap>div:first-child>:nth-child(n+4){{animation-delay:.24s}}
@keyframes rise{{from{{opacity:0;transform:translateY(24px)}}to{{opacity:1;transform:none}}}}
@media (prefers-reduced-motion:reduce){{.rv{{opacity:1;transform:none;transition:none}}.hero .wrap>div:first-child>*,.btn.acc::after{{animation:none}}}}
.proof{{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:20px;font:600 14.5px var(--body);color:var(--soft)}}.proof b{{color:var(--hi);letter-spacing:.14em;font-size:15px}}
.note{{margin-top:10px;font:500 13.5px var(--body);color:var(--soft)}}
.chips{{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}}.chips span{{padding:8px 13px;border-radius:999px;border:1px solid var(--line);font:600 13.5px var(--body);color:var(--text)}}.chips span.on{{background:var(--acc);border-color:var(--acc);color:var(--acctext)}}
.steps{{list-style:none;padding:0;margin:38px 0 0;display:grid;gap:26px;position:relative;counter-reset:s}}
.steps::before{{content:"";position:absolute;left:22px;right:22px;top:22px;height:2px;background:linear-gradient(90deg,var(--hi),var(--acc))}}
.steps li{{position:relative;counter-increment:s}}.steps li::before{{content:counter(s);position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--acc);color:var(--acctext);font:800 18px var(--display);box-shadow:0 0 0 7px var(--ink)}}
.light .steps li::before{{box-shadow:0 0 0 7px var(--paper)}}.steps b{{display:block;margin-top:16px;font:800 20px/1.2 var(--display)}}.steps p{{margin:6px 0 0;color:var(--soft);font-size:15px}}.light .steps p{{color:var(--papersoft)}}
@media (max-width:820px){{.steps{{grid-template-columns:1fr!important;gap:22px}}.steps::before{{left:21px;right:auto;top:22px;bottom:22px;width:2px;height:auto;background:linear-gradient(180deg,var(--hi),var(--acc))}}
.steps li{{display:grid;grid-template-columns:44px 1fr;column-gap:16px}}.steps li::before{{grid-row:span 2}}.steps b{{margin-top:8px}}}}
"""
if EDIT:
    SITE_CSS += f"""h1,h2,.mark,.quote p,.steps b,.cards h3{{font-family:{SERIF};font-weight:400;letter-spacing:-.01em}}h1{{font-size:76px;line-height:.96}}h2{{font-size:52px;line-height:1}}
.mark{{letter-spacing:.02em;text-transform:none;font-size:28px}}.steps b{{font-size:26px}}.quote p{{font-size:42px}}
@media (max-width:820px){{h1{{font-size:48px}}h2{{font-size:38px}}.mark{{font-size:22px}}}}"""
REVEAL_JS = """(function(){var st=location.hash=='#static'||matchMedia('(prefers-reduced-motion: reduce)').matches;
var sel='section.block .eyebrow,section.block h2,section.block .sub,.svc>div,.revs>div,.gal>img,.galx>img,.feature>img,.feature .side img,.cards>div,.steps li,.contact>div,.quote p';
document.querySelectorAll(sel).forEach(function(e){var i=[].indexOf.call(e.parentNode.children,e);e.classList.add('rv');e.style.setProperty('--d',Math.min(i,6)*.09+'s')});
var els=document.querySelectorAll('.rv');if(st){els.forEach(function(e){e.classList.add('in')});document.querySelectorAll('.hero *').forEach(function(e){e.style.animation='none'});return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)});
var hi=document.querySelector('.heroimg'),hb=document.querySelector('header.bar');addEventListener('scroll',function(){var y=scrollY;if(hi&&y<900)hi.style.transform='translateY('+(y*-.07)+'px)';hb.classList.toggle('stuck',y>40)},{passive:true})})();"""
# ---- Dec 2026 layouts (design playbook): hero "layout" and an editorial gallery ----
SITE_CSS += """
.hx>*{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}.hx>:nth-child(2){animation-delay:.08s}.hx>:nth-child(3){animation-delay:.16s}.hx>:nth-child(n+4){animation-delay:.24s}
@media (prefers-reduced-motion:reduce){.hx>*{animation:none}}
.hero.central .wrap,.hero.circle .wrap{grid-template-columns:1fr}.hero.central .wrap{gap:0}.hero.central h1{margin-top:10px}.hero.splittype .wrap{display:block}
/* split: picture fills the right half edge to edge, words on the left */
.hero.split{padding:0}.hero.split .hs{display:grid;grid-template-columns:1fr 1fr;min-height:640px}
.hero.split .hx{align-self:center;padding:64px 56px 64px max(28px,calc((100vw - 1160px)/2 + 28px))}.hero.split .pic{position:relative;overflow:hidden}
.hero.split .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
/* central: one product in the middle with space around it, one heading, one line, one button */
.hero.central .wrap{display:grid;justify-items:center;text-align:center;padding-block:56px 72px}.hero.central .pic{width:min(520px,86%);margin:34px 0 30px}
.hero.central .pic img{width:100%;aspect-ratio:1/1;object-fit:contain;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45))}.hero.central h1{font-size:40px;max-width:20ch}.hero.central .lede{margin-inline:auto}
.hero.central .cta{justify-content:center}
/* splittype: two big words, the picture in the gap, small words either side */
.hero.splittype{overflow:hidden}.hero.splittype .wrap{padding-block:40px 56px}.st-w{display:block;font:800 clamp(64px,13.5vw,190px)/.86 var(--display);letter-spacing:-.04em;text-transform:uppercase;white-space:nowrap}
.st-w.b{text-align:right;color:var(--hi)}.st-mid{display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:28px;align-items:center;margin:18px 0}
.st-mid .pic img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px}.st-mid p{margin:0;color:var(--soft);font-size:15px}.st-mid .r{text-align:right}
/* circle: photo fills the frame, a clear circle of it in the middle, small words at the edges */
.hero.circle{position:relative;min-height:680px;overflow:hidden;display:grid}.hero.circle .bgp{position:absolute;inset:0;background-size:cover;background-position:center;filter:brightness(.42) saturate(.8) blur(2px);transform:scale(1.04)}
.hero.circle .ring{position:absolute;left:50%;top:50%;width:min(400px,62vw);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background-size:cover;background-position:center;box-shadow:0 0 0 1.5px rgba(255,255,255,.7),0 40px 80px -30px #000}
.hero.circle .wrap{position:relative;display:grid;grid-template-rows:auto 1fr auto;padding-block:48px;width:100%}.hero.circle h1{font-size:42px;max-width:14ch}
.hero.circle .foot{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;position:relative;z-index:2}.hero.circle{min-height:760px}.hero.circle .ring{top:47%;width:min(360px,58vw)}.hero.circle .lede{max-width:34ch;margin:0}
/* frame: photo fills the screen, a plain frame in the middle holds every word */
.hero.frame{position:relative;min-height:700px;display:grid;place-items:center;overflow:hidden}.hero.frame .bgp{position:absolute;inset:0;background-size:cover;background-position:center;filter:brightness(.5)}
.hero.frame .fr{position:relative;width:min(760px,86%);border:1.5px solid rgba(255,255,255,.85);padding:56px 48px;text-align:center;display:grid;justify-items:center}.hero.frame .cta{justify-content:center}
.hero.frame .fr .eyebrow{color:#fff;opacity:.85}
/* editorial: big headline and one short paragraph on the left, four columns of pictures with titles above some and below others */
.hero.editorial .wrap{display:grid;grid-template-columns:1fr 1.7fr;gap:48px;padding-block:64px 72px;align-items:start}.hero.editorial h1{font-size:60px}
.ed-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.ed-cols figure{margin:0;display:grid;gap:8px;align-content:start}.ed-cols figure:nth-child(even){margin-top:64px}
.ed-cols img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:6px}.ed-cols figcaption{font:700 13px/1.3 var(--body);letter-spacing:.04em;color:var(--soft)}
/* editorial gallery: pictures of different sizes, one short paragraph, huge cropped word at the bottom */
.galx{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:120px;grid-auto-flow:dense;gap:12px;margin-top:34px}.galx img{width:100%;height:100%;object-fit:cover;border-radius:6px}
.galx img:nth-child(6n+1){grid-column:span 3;grid-row:span 3}.galx img:nth-child(6n+2){grid-column:span 3;grid-row:span 2}.galx img:nth-child(6n+3){grid-column:span 2;grid-row:span 2}
.galx img:nth-child(6n+4){grid-column:span 1;grid-row:span 1}.galx img:nth-child(6n+5){grid-column:span 2;grid-row:span 2}.galx img:nth-child(6n){grid-column:span 2;grid-row:span 2}
.bigword{overflow:hidden;margin:34px -28px -76px;line-height:.78}.bigword span{display:block;font:800 clamp(90px,19vw,280px)/.8 var(--display);letter-spacing:-.05em;text-transform:uppercase;white-space:nowrap;transform:translateX(-2%);opacity:.92}
@media (max-width:820px){.hero.split .hs{grid-template-columns:1fr;min-height:0}.hero.split .pic{min-height:320px;order:-1}.hero.split .hx{padding:32px 18px 44px}
.st-mid{grid-template-columns:1fr}.st-mid .r{text-align:left}.hero.circle{min-height:0;padding-top:28px}.hero.circle .ring{position:relative;left:auto;top:auto;transform:none;margin:0 auto;width:64vw}.hero.circle .wrap{padding-block:24px 40px}.hero.circle .wrap>div:nth-child(2){display:none}.hero.circle h1{font-size:32px}.hero.frame .fr{padding:40px 22px}
.hero.editorial .wrap{grid-template-columns:1fr}.hero.editorial h1{font-size:40px}.ed-cols{grid-template-columns:1fr 1fr}.ed-cols figure:nth-child(even){margin-top:32px}
.galx{grid-template-columns:repeat(2,1fr);grid-auto-rows:110px}.galx img{grid-column:span 1!important;grid-row:span 1!important}.galx img:nth-child(3n+1){grid-column:span 2!important;grid-row:span 2!important}.bigword{margin:24px -18px -52px}}
"""

def hero_html(h):
    """hero 'layout': default | split | central | splittype | circle | frame | editorial (see the design playbook)."""
    L = h.get('layout', 'default')
    eb = f'<div class="eyebrow">{e(h["eyebrow"])}</div>' if h.get('eyebrow') else ''
    cta2 = f'<a class="btn line" href="#{h.get("cta2_to","contact")}">{e(h["cta2"])}</a>' if h.get('cta2') else ''
    cta = f'<div class="cta"><a class="btn acc" href="#contact">{e(h["cta1"])}</a>{cta2}</div>'
    extra = (f'<p class="note">{e(h["cta_note"])}</p>' if h.get('cta_note') else '') + (f'<div class="proof"><b>★★★★★</b><span>{e(h["proof"])}</span></div>' if h.get('proof') else '')
    words = f'{eb}<h1>{e(h["h1"])}</h1><p class="lede">{e(h["lede"])}</p>{cta}{extra}'
    pic = f'<img src="{img(h["img"])}" alt="{e(h["alt"])}">'
    if L == 'split':
        return f'<section class="hero split"><div class="hs"><div class="hx">{words}</div><div class="pic">{pic}</div></div></section>'
    if L == 'central':
        return f'<section class="hero central"><div class="wrap hx">{eb}<h1>{e(h["h1"])}</h1><div class="pic">{pic}</div><p class="lede">{e(h["lede"])}</p><div class="cta"><a class="btn acc" href="#contact">{e(h["cta1"])}</a></div></div></section>'
    if L == 'splittype':
        a, b = h['words']
        return (f'<section class="hero splittype"><div class="wrap hx"><span class="st-w">{e(a)}</span>'
                f'<div class="st-mid"><p>{e(h.get("left", h.get("eyebrow", "")))}</p><div class="pic">{pic}</div><p class="r">{e(h.get("right", ""))}</p></div>'
                f'<span class="st-w b">{e(b)}</span><h1 style="font-size:28px;margin-top:26px">{e(h["h1"])}</h1><p class="lede">{e(h["lede"])}</p>{cta}{extra}</div></section>')
    if L == 'circle':
        u = img(h['img']); pos = h.get('pos', '50% 50%')
        return (f'<section class="hero circle"><div class="bgp" style="background-image:url({u});background-position:{pos}"></div>'
                f'<div class="ring" style="background-image:url({u});background-position:{pos}" role="img" aria-label="{e(h["alt"])}"></div>'
                f'<div class="wrap hx"><div>{eb}<h1>{e(h["h1"])}</h1></div><div></div><div class="foot"><p class="lede">{e(h["lede"])}</p>{cta}</div></div></section>')
    if L == 'frame':
        u = img(h['img'])
        return (f'<section class="hero frame"><div class="bgp" style="background-image:url({u});background-position:{h.get("pos", "50% 50%")}" role="img" aria-label="{e(h["alt"])}"></div>'
                f'<div class="fr hx">{eb}<h1>{e(h["h1"])}</h1><p class="lede" style="margin-inline:auto">{e(h["lede"])}</p>{cta}{extra}</div></section>')
    if L == 'editorial':
        figs = ''.join((f'<figure><figcaption>{e(t)}</figcaption><img src="{img(i)}" alt="{e(t)}"></figure>' if k % 2 == 0 else
                        f'<figure><img src="{img(i)}" alt="{e(t)}"><figcaption>{e(t)}</figcaption></figure>') for k, (i, t) in enumerate(h['tiles'][:4]))
        return f'<section class="hero editorial"><div class="wrap"><div class="hx">{words}</div><div class="ed-cols">{figs}</div></div></section>'
    cap = f'<span>{e(h["cap"])}</span>' if h.get('cap') else ''
    return f'<section class="hero"><div class="wrap"><div>{words}</div><div class="heroimg">{pic}{cap}</div></div></section>'

def sec(s):
    t = s['type']; cls = 'block light' if s.get('light') else 'block'
    idp = f' id="{s["id"]}"' if s.get('id') else ''
    head = (f'<div class="eyebrow">{e(s["eyebrow"])}</div>' if s.get('eyebrow') else '') + (f'<h2>{e(s["h2"])}</h2>' if s.get('h2') else '') + (f'<p class="sub">{e(s["sub"])}</p>' if s.get('sub') else '')
    if t == 'feature':
        a, b, c = s['imgs']
        body = f'<div class="feature"><img src="{img(a[0])}" alt="{e(a[1])}"><div class="side"><img src="{img(b[0])}" alt="{e(b[1])}"><img src="{img(c[0])}" alt="{e(c[1])}"></div></div>'
    elif t == 'cards':
        body = '<div class="cards">' + ''.join(f'<div><img src="{img(c["img"])}" alt="{e(c["alt"])}"><h3>{e(c["title"])}</h3><p>{e(c["text"])}</p></div>' for c in s['cards']) + '</div>'
    elif t == 'services':
        body = '<div class="svc">' + ''.join(f'<div{" class=hot" if c.get("hot") else ""}><b>{e(c["title"])}</b><ul>' + ''.join(f'<li>{e(i)}</li>' for i in c['items']) + '</ul></div>' for c in s['cols']) + '</div>'
    elif t == 'gallery' and s.get('style') == 'editorial':
        body = '<div class="galx">' + ''.join(f'<img src="{img(a)}" alt="{e(b)}">' for a, b in s['imgs']) + '</div>' + (f'<div class="bigword" aria-hidden="true"><span>{e(s["big"])}</span></div>' if s.get('big') else '')
    elif t == 'gallery':
        body = '<div class="gal">' + ''.join(f'<img src="{img(a)}" alt="{e(b)}">' for a, b in s['imgs']) + '</div>'
    elif t == 'reviews':
        body = f'<div class="revs" style="grid-template-columns:repeat({len(s["items"])},1fr)">' + ''.join(f'<div><span class="st">★★★★★</span><p>"{e(r["text"])}"</p><b>{e(r["by"])}</b></div>' for r in s['items']) + '</div>'
    elif t == 'steps':
        body = f'<ol class="steps" style="grid-template-columns:repeat({len(s["items"])},1fr)">' + ''.join(f'<li><b>{e(i["title"])}</b><p>{e(i["text"])}</p></li>' for i in s['items']) + '</ol>'
    elif t == 'quote':
        return f'<section class="block quote"><div class="wrap"><p>"{e(s["text"])}"</p><span>{e(s["by"])}</span></div></section>'
    return f'<section class="{cls}"{idp}><div class="wrap">{head}{body}</div></section>'

c = cfg; h = c['hero']; ct = c['contact']
site = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(c['name'])} | Sample design by Meridian Interface</title><style>{SITE_CSS}{bg_site_css()}</style></head><body>
<div class="top"><div class="wrap"><span>{e(c['topbar'][0])}</span><span>{e(c['topbar'][1])}</span></div></div>
<header class="bar"><div class="wrap"><a class="mark" href="#">{mark(c['mark_a'], c.get('mark_b'))}</a>
<nav class="main">{''.join(f'<a href="#{a}">{e(b)}</a>' for a, b in c['nav'])}</nav><a class="btn acc" href="#contact">{e(c['phone'])}</a></div></header>
{hero_html(h)}
<div class="strip"><div class="wrap">{''.join(f'<span>{e(x)}</span>' for x in c['strip'])}</div></div>
{''.join(sec(s) for s in c['sections'])}
<section class="block" id="contact"><div class="wrap"><div class="eyebrow">{e(ct['eyebrow'])}</div><h2>{e(ct['h2'])}</h2>
<div class="contact"><div><dl>{''.join(f'<dt>{e(a)}</dt><dd>{b}</dd>' for a, b in ct['rows'])}</dl>
<div class="cta"><a class="btn acc" href="#">{e(ct['cta1'])}</a><a class="btn line" href="#">{e(ct['cta2'])}</a></div>
{f'<p class="sub" style="margin-top:24px">{e(ct["chips_label"])}</p><div class="deal">' + ''.join(f'<span>{e(x)}</span>' for x in ct['chips']) + '</div>' if ct.get('chips') else ''}</div>
<div class="form"><b style="font:800 20px var(--display)">{e(ct['form_title'])}</b><label>Name<i></i></label><label>Phone or email<i></i></label><label>{e(ct['form_q'])}{('<div class="chips">' + ''.join(f'<span{" class=on" if k == 0 else ""}>{e(x)}</span>' for k, x in enumerate(ct.get('form_chips') or c['strip'])) + '</div><i></i>') if ct.get('form_chips') is not False else '<i class="tall"></i>'}</label><span class="btn acc">Send</span></div></div></div></section>
<footer><div class="wrap"><span>{e(c['name'])} · {e(c.get('city','Katy, Texas'))}</span><span>Sample design by Meridian Interface</span></div></footer>
{'<div class="grain" aria-hidden="true"></div>' if BG else ''}<div class="wm" aria-hidden="true"></div><div class="tagbar">SAMPLE DESIGN by Meridian Interface · not the live website</div>
<script>(function(){{var w=document.querySelector('.wm'),h='';for(var i=0;i<140;i++)h+='<span>SAMPLE · MERIDIAN INTERFACE</span>';w.innerHTML=h}})();</script><script>__REVEAL__</script></body></html>"""
site = site.replace('__REVEAL__', REVEAL_JS)
open(f'{out}/site/index.html', 'w').write(site)

# ---------------- ad (540x960 stage, rendered at 2x) ----------------
A = cfg['ad']; sc = A['scenes']; END = 12.5
dur = END / len(sc)
photos, texts, tags, P, TT, TG = [], [], [], [], [], []
t0 = 0.0; k = 0
for i, s in enumerate(sc):
    ims = s['imgs']; part = dur / len(ims)
    for j, im in enumerate(ims):
        photos.append(f'<img id="p{k}" src="{img(im)}" style="object-position:{s.get("pos", "50% 50%")}">')
        P.append([f'p{k}', round(t0 + j * part, 3), round(t0 + (j + 1) * part, 3)])
        if s.get('tags'):
            tags.append(f'<div class="tagc{" a" if j else ""}" id="g{k}">{e(s["tags"][j])}</div>'); TG.append([f'g{k}', round(t0 + j * part, 3), round(t0 + (j + 1) * part, 3)])
        k += 1
    texts.append(f'<div class="tx" id="t{i}"><b>' + ' '.join(f'<em>{e(w)}</em>' for w in s['title'].split()) + f'</b><span>{e(s["sub"])}</span></div>')
    TT.append([f't{i}', round(t0, 3), round(t0 + dur, 3)]); t0 += dur
ad = f"""<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}{theme_css}
*{{box-sizing:border-box}}html,body{{margin:0;background:var(--ink)}}
#st{{position:relative;width:540px;height:960px;overflow:hidden;background:var(--ink);color:var(--text);font-family:"Inter",sans-serif}}
.mk{{z-index:5;position:absolute;left:0;right:0;top:118px;text-align:center;font:800 19px/1 "Hanken Grotesk";letter-spacing:.2em;text-transform:uppercase}}.mk i{{font-style:normal;color:var(--hi)}}
.ph{{z-index:2;position:absolute;left:0;right:0;top:176px;height:500px;overflow:hidden;background:{'transparent' if BG else '#000'}}}.ph img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}}
.tagc{{position:absolute;left:18px;top:194px;font:800 15px "Inter";letter-spacing:.16em;padding:9px 13px;border-radius:5px;background:#111;color:#fff;opacity:0;z-index:200}}.tagc.a{{background:var(--acc);color:var(--acctext)}}
.tx{{z-index:5;position:absolute;left:34px;right:34px;top:734px;opacity:0}}.tx b{{display:block;font:800 46px/1.05 "Hanken Grotesk";letter-spacing:-.015em}}.tx span{{display:block;margin-top:14px;font:500 23px/1.3 "Inter";color:var(--soft)}}
.bar{{z-index:5;position:absolute;left:34px;top:712px;width:64px;height:5px;background:var(--hi)}}.tx b em{{font-style:normal;display:inline-block}}
.ph{{box-shadow:0 1px 0 rgba(255,255,255,.18),0 -1px 0 rgba(255,255,255,.12)}}
{f'.tx b,#end .w,.mk{{font-family:{SERIF}!important;font-weight:400!important;letter-spacing:0!important}}.tx b{{font-size:60px!important;line-height:.98!important}}#end .w{{font-size:64px!important;text-transform:none!important}}.mk{{font-size:30px!important;text-transform:none!important}}' if EDIT else ''}
#end{{position:absolute;inset:0;background:{rgba(T['ink'], .62) if BG else 'var(--ink)'};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0;padding:0 34px;z-index:300}}
#end .w{{font:800 44px/1.05 "Hanken Grotesk";letter-spacing:.08em;text-transform:uppercase}}#end .w i{{font-style:normal;color:var(--hi);display:block}}
#end .l{{margin-top:18px;font:600 21px "Inter";color:var(--soft)}}#end .p{{margin-top:30px;font:800 46px "Hanken Grotesk";background:var(--acc);color:var(--acctext);padding:14px 26px;border-radius:10px}}#end .s{{margin-top:22px;font:600 21px "Inter"}}
.wm{{position:absolute;inset:-30%;z-index:999;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:120px 60px;transform:rotate(-24deg);opacity:.2;pointer-events:none}}
.wm span{{font:800 40px/1 "Hanken Grotesk";letter-spacing:.2em;color:#fff;white-space:nowrap}}.wm small{{display:block;font:700 15px "Inter";letter-spacing:.3em;margin-top:8px;text-align:center}}
</style><script src="motion.js"></script></head><body><div id="st">{bg_layer("bgx", .6, .86)}<div class="mk">{mark(c['mark_a'], c.get('mark_b'))}</div><div class="ph">{''.join(photos)}</div>{''.join(tags)}<div class="bar"></div>{''.join(texts)}
<div id="end"><div class="w">{e(c['mark_a'])}{f'<i>{e(c["mark_b"])}</i>' if c.get('mark_b') else ''}</div><div class="l">{e(A['end_line'])}</div><div class="p">{e(c['phone'])}</div><div class="s">{e(A['end_cta'])}</div></div>
<div class="wm" id="wm"></div></div><script>
(function(){{var h='';for(var i=0;i<40;i++)h+='<span>SAMPLE<small>MERIDIAN INTERFACE</small></span>';document.getElementById('wm').innerHTML=h}})();
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),ez=x=>1-Math.pow(1-cl(x,0,1),3),$=id=>document.getElementById(id);
const P={json.dumps(P)},T={json.dumps(TT)},G={json.dumps(TG)},END={END};
if(window.M&&{'false' if A.get('sfx') is False else 'true'}){{T.forEach(([id,a],i)=>{{if(i)M.cue(a,'whoosh',-3)}});M.cue(END,'shine',-5);M.cue(END+.4,'pop',-1)}}
window.render=function(t){{
 const bx={'true' if BG.get('style') in ('dither', 'halftone') else 'false'}?null:document.querySelector('.bgx img, .bgx .fxl');if(bx)bx.style.transform='scale('+(1+.06*t/15)+') translateY('+(-1.2*t)+'px)';
 P.forEach(([id,a,b])=>{{const el=$(id);const o=cl((t-a)/.3,0,1);el.style.opacity=t>=a&&t<b+.3?o:0;el.style.zIndex=Math.round(a*10);el.style.transform='scale('+(1.04+.06*cl((t-a)/(b-a),0,1.2))+')'}});
 G.forEach(([id,a,b])=>{{$(id).style.opacity=t>=a&&t<b?1:0}});
 T.forEach(([id,a,b])=>{{const el=$(id);const o=cl((b-t)/.25,0,1);el.style.opacity=t>=a&&t<b?o:0;
  el.querySelectorAll('b em').forEach((w,k)=>{{const i=ez((t-a-.07*k)/.42);w.style.opacity=i;w.style.transform='translateY('+(26*(1-i))+'px)'}});
  const sb=el.querySelector('span'),j=ez((t-a-.35)/.45);sb.style.opacity=j;sb.style.transform='translateY('+(12*(1-j))+'px)'}});
 $('end').style.opacity=cl((t-END)/.35,0,1);document.querySelector('.mk').style.opacity=document.querySelector('.bar').style.opacity=1-cl((t-END)/.35,0,1);const pe=ez((t-END-.4)/.5);const p=document.querySelector('#end .p');p.style.transform='scale('+(.9+.1*pe)+')';p.style.opacity=pe;
}};render(0);</script></body></html>"""
open(f'{out}/ad/ad.html', 'w').write(ad)

# ---------------- digital card (390x844) ----------------
K = cfg['card']
ICON = {
 'phone': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 'cal': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 'doc': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
 'bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
 'pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 'pic': '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
 'menu': '<path d="M4 6h16M4 12h16M4 18h10"/>',
 'save': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
 'web': '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
 'tag': '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
 'star': '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
 'fb': '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
 'yelp': '<path d="M12 2v9M12 11l-7-3M12 11l7-3M12 11l-5 7M12 11l5 7"/>',
 'x': '<path d="M4 4l16 16M20 4 4 20"/>',
 'ig': '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
 'yt': '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
 'tt': '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.8 2.4 4.6 5 5"/>',
 'tool': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
}
def sv(n): return f'<svg viewBox="0 0 24 24">{ICON[n]}</svg>'
rounds = ''.join(f'<a{" class=save" if n == "save" else ""}><span class="dot">{sv(n)}</span>{e(l)}</a>' for n, l in K['round'])
card = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>{FONTS}{theme_css}
*{{box-sizing:border-box}}html,body{{margin:0;background:var(--ink)}}body{{font-family:"Inter",sans-serif;color:var(--text);-webkit-font-smoothing:antialiased}}
svg{{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}}
.page{{position:relative;width:390px;height:844px;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(180deg,var(--panel) 0%,var(--ink) 60%)}}
.top{{position:relative;z-index:1;padding:22px 18px 0;text-align:center}}.dots{{position:relative;z-index:1}}.reel{{z-index:1}}
.face{{width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:{K.get('face_pos', '50% 50%')};box-shadow:0 0 0 3px #fff,0 10px 24px -8px rgba(0,0,0,.7);margin:0 auto;display:block;background:#fff}}
h1{{margin:12px 0 0;font:800 30px/1.05 "Hanken Grotesk";letter-spacing:.01em;text-wrap:balance}}h1 i{{font-style:normal;color:var(--hi)}}{f'h1{{font:400 40px/1 {SERIF}}}' if EDIT else ''}
.role{{margin-top:6px;font:600 14.5px/1.4 "Inter";color:var(--soft)}}
.pills{{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}}
.pill{{position:relative;display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:999px;background:#fff;color:#14171b;font:600 16px "Inter";box-shadow:0 10px 24px -10px rgba(0,0,0,.6)}}
.pill svg{{position:absolute;left:18px;width:20px;height:20px;stroke:#14171b}}.pill.go{{grid-column:1/-1;background:var(--acc);color:var(--acctext)}}.pill.go svg{{stroke:var(--acctext)}}
.dots{{display:flex;justify-content:space-evenly;padding:14px 8px 12px}}.dots a{{display:grid;justify-items:center;gap:4px;min-width:64px;font:500 11.5px/1.2 "Inter";color:var(--soft)}}
.dot{{width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.4)}}.dot svg{{width:21px;height:21px;stroke:#14171b}}
.dots a.save{{color:var(--text);font-weight:700}}.dots a.save .dot{{background:var(--acc);box-shadow:0 0 0 2px #fff,0 6px 16px rgba(0,0,0,.4)}}.dots a.save .dot svg{{stroke:var(--acctext)}}
.reel{{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;background:#000}}.reel img{{width:100%;height:100%;object-fit:cover;object-position:{K.get('video_pos', '50% 55%')};display:block}}
.reel::after{{content:"";position:absolute;inset:auto 0 0 0;height:46%;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.88))}}
.tag{{position:absolute;left:14px;top:14px;font:800 11px "Inter";letter-spacing:.16em;padding:7px 10px;border-radius:4px;background:var(--acc);color:var(--acctext)}}
.cap{{position:absolute;left:18px;right:74px;bottom:18px;z-index:2;color:#fff}}.cap i{{display:block;width:44px;height:4px;background:var(--hi);margin-bottom:9px}}
.cap b{{display:block;font:800 25px/1.08 "Hanken Grotesk"}}.cap span{{display:block;margin-top:5px;font:500 14px/1.35 "Inter";color:#dde2e8}}
.snd{{position:absolute;right:12px;bottom:14px;z-index:2;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.7);display:grid;place-items:center;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)}}.snd svg{{width:22px;height:22px;stroke:#fff}}
.wm{{position:absolute;inset:-30%;z-index:9;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:92px 46px;transform:rotate(-24deg);opacity:.17;pointer-events:none}}
.wm span{{font:800 30px/1 "Hanken Grotesk";letter-spacing:.2em;color:#fff;white-space:nowrap;mix-blend-mode:difference}}.wm small{{display:block;font:700 11.5px "Inter";letter-spacing:.3em;margin-top:6px;text-align:center}}
</style></head><body><div class="page">{bg_layer("bgc", .72, .97)}<div class="top"><img class="face" src="{img(K['face'])}" alt="">
<h1>{e(c['card_name_a'])}{f' <i>{e(c["card_name_b"])}</i>' if c.get('card_name_b') else ''}</h1><div class="role">{K['role']}</div>
<div class="pills"><a class="pill">{sv('phone')}Call</a><a class="pill">{sv('mail')}Email</a><a class="pill go">{sv(K['go_icon'])}{e(K['go'])}</a></div></div>
<div class="dots">{rounds}</div>
<div class="reel"><img src="{img(K['video_img'])}" alt="">
<div class="cap"><i></i><b>{e(K['video_title'])}</b><span>{e(K['video_sub'])}</span></div>
<span class="snd"><svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></span></div>
<div class="wm" id="wm"></div></div><script>var h='';for(var i=0;i<60;i++)h+='<span>SAMPLE<small>MERIDIAN INTERFACE</small></span>';document.getElementById('wm').innerHTML=h</script></body></html>"""
open(f'{out}/card/card.html', 'w').write(card)

for n in used:
    for sub in ('site', 'ad', 'card'):
        shutil.copy(os.path.join(src_dir, n), f'{out}/{sub}/img/{n}')
for n in FX_FILES:
    for sub in ('site', 'ad', 'card'):
        shutil.copy(os.path.join(out, 'fx', n), f'{out}/{sub}/img/{n}')
shutil.copy(f'{KIT}/motion.js', f'{out}/ad/motion.js')
print('built', out, 'photos', len(used))
