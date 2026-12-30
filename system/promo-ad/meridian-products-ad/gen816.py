#!/usr/bin/env python3
# Builds clean.js (ad 8) and garage.js (ad 16) from yard.js (ad 6): same scene plan, a look of their own each.
# use: gen816.py <meridian-products-ad folder>
import sys, re
D = sys.argv[1]
src = open(D + '/yard.js').read()
body = src[src.index('function buildYard(){'):]


def sub(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:70])
    return s.replace(a, b)


COMMON = [
    # the sign's rise and rock becomes each look's own label move (LABEL)
    ("""  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.2&&nx>-.1;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=back(sg(a,.32,.55)),s=Math.max(0,a-.6),ex=ez(sg(.42-nx,0,.3)),ang=3.2*Math.exp(-3*s)*Math.cos(8*s)*sg(a,.5,.2);
   o.e.style.transform=`translateY(${900*(1-k)+900*ex}px) rotate(${ang}deg)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-7deg) scale(${p*(1+.03*kick(t))})`});
""", "@LABEL@\n"),
    ("l.e.style.clipPath=k>=1?'none':comb(k);", "l.e.style.clipPath=k>=1?'none':wipe(k,i);"),
]


def build(name, fn, cls, pre, head, P, wipe, TG, SG, label, HW, B1, B2, WD, w0, bt1, CW, cwfont, glow, hide, extra_html, extra_q, LABEL, AFTER, cues, bpm, beats=None):
    s = body
    for a, b in COMMON:
        s = sub(s, a, b)
    s = sub(s, 'function buildYard(){', 'function %s(){' % fn)
    s = sub(s, "T=TRADE.yard,BPM=+Q.get('bpm')||125", "T=TRADE.%s,BPM=+Q.get('bpm')||%s" % (name, bpm))
    if beats:
        s = sub(s, "BEATS={hook:10,web:11,ad:11,card:11,crm:15,hire:12,all:15}", "BEATS=" + beats)
    s = sub(s, "S.className='yard'", "S.className='%s'" % cls)
    s = sub(s, "'g_'+", "'%s_'+" % pre)
    s = sub(s, "P=[['mow',115,25,0],['yard',135,24,HK-.4],['web',215,27,TL.web-.4],['ad',230,25,TL.ad-.4],['card',200,25,TL.card-.4],['crm',250,25,TL.crm-.4],['hire',235,25,TL.hire-.4],['q1',80,30,A-.3],['q2',80,27,A+.9],['q3',75,27,A+2.05],['q4',90,27,A+3],['you',200,27,A+4.25]];", "P=" + P + ";")
    s = sub(s, " // stripe changes: [moment, half its length]. Each one brings the next clip down in six bands.\n", " // changes of clip: [moment, half its length]\n")
    s = sub(s, ",NS=6;\n const comb=k=>{let s='0% 0%,100% 0%';for(let j=NS-1;j>=0;j--){const h=100*io(cl(k*1.62-(j*.08+(j&1)*.12)));s+=`,${(j+1)/NS*100}% ${h}%,${j/NS*100}% ${h}%`}return `polygon(${s})`};\n", ";\n" + wipe + "\n")
    s = sub(s, "TG={web:['Website','Shows your best work','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};", "TG=" + TG + ";")
    s = sub(s, " // sign [x, top of the board], screen [x, y, size]\n", " // label [left, top], screen [x, y, size]\n")
    s = sub(s, "SG={web:[330,1390],ad:[320,1390],card:[760,1390],crm:[330,1390],hire:[330,1390]}", "SG=" + SG)
    s = sub(s, "WD=[['Lawn care.',.2],['Landscaping.',1.34],['Patios.',2.48],['Outdoor lighting.',3.43]];", "WD=" + WD + ";")
    s = sub(s, """ const sign=(q,[n,s,st])=>`<div class="a ys" data-id="${q}" style="left:${SG[q][0]-300}px;top:${SG[q][1]}px"><i></i><i></i><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;""", " const sign=" + label + ";")
    s = sub(s, '<div class="a hw"><span>You build</span><span>beautiful yards.</span></div>', '<div class="a hw">%s</div>' % ''.join('<span>%s</span>' % x for x in HW))
    s = sub(s, '<div class="a big b1"><span>Now, let&rsquo;s get you</span><span>the whole street.</span></div><div class="a big b2"><span>Whatever you</span><span>grow or build,</span><span>we can help you</span><span>market it.</span></div>',
            '<div class="a big b1">%s</div><div class="a big b2">%s</div>' % (''.join('<span>%s</span>' % x for x in B1), ''.join('<span>%s</span>' % x for x in B2)))
    s = sub(s, """<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;""", extra_html + """<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;""")
    s = sub(s, "sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={};", "sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={}" + extra_q + ";")
    s = sub(s, "S.querySelectorAll('.ys').forEach(e=>{fit(e.querySelector('b'),104,520);fit(e.querySelector('span'),38,520);", "S.querySelectorAll('.lb').forEach(e=>{" + label_fit[name])
    s = sub(s, "w0.querySelector('h2').innerHTML='Yards worth<br>coming home to.';w0.querySelector('.book').textContent='Get an estimate';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See our work');w0.querySelector('.hours span').textContent='Serving your neighborhood';w0.querySelector('.hours em').textContent='Service areas';", w0)
    s = sub(s, "bt[1].textContent='Estimate';", "bt[1].textContent='%s';" % bt1)
    s = sub(s, "font:400 42px/1.02 YS,serif;", cwfont)
    s = sub(s, "CW=['Fresh cut.','Clean edges.','Call for an estimate.']", "CW=" + CW)
    s = sub(s, "S.querySelectorAll('.hw,.wd,.big,.ys,.pl,.pr,.sh,.st')", "S.querySelectorAll('.hw,.wd,.big,.lb,.pl,.pr,.sh,.st%s')" % hide)
    s = sub(s, " // sound: a soft pass at each change of clip, a knock when a sign is planted, a pop for its tag\n cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-23:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.62,'hit',-24);cue(TL[q]+4*B,'pop',-21)});\n", cues)
    s = sub(s, "  // the sign comes up out of the lawn once the clip has landed, rocks once and settles; it goes back down before the next clip\n", "")
    s = sub(s, "@LABEL@\n", LABEL)
    s = sub(s, "rgba(255,159,28,${.75*z})", glow)
    s = sub(s, "  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};", AFTER)
    open('%s/%s.js' % (D, name), 'w').write(head + s)
    print(name, len(s.splitlines()), 'lines')


label_fit = {
    'clean': "fit(e.querySelector('b'),108,640);fit(e.querySelector('span'),40,640);",
    'garage': "fit(e.querySelector('b'),150,540);fit(e.querySelector('span'),34,520);",
}

# ---------------------------------------------------------------- ad 8, cleaning services
build('clean', 'buildClean', 'cln', 'k',
head="""/* ad.html#v=first&look=clean : ad 8, cleaning services: homes, offices, move-outs (Otis, 30 Dec 2026: "let's do the cleaning service").
   Every scene is a full-screen clip of real cleaning work. Scenes change the way a squeegee crosses glass: a slanted blade wipes the next clip in and leaves
   a band of shine behind it. Each product is named on a white card at the bottom that is wiped in the same way and gets one sparkle; its screen floats at
   the top, and the clip's subject shows between them. Outfit 800 (open licence, family OF), white, deep teal, one aqua accent. BPM and BEATS set the clock.
   Built from yard.js (ad 6) by gen816.py, then edited by hand. Frames: cleanframes.sh. 9x16 only so far. */
TRADE.clean={photo:'sky/photo.jpg',pos:'50% 35%',tag:'A cleaner home, every time.',svc:['Homes','Offices','Move-outs'],search:'house cleaning near me',ad:['Come home','to a clean','house.'],cta:'Book a cleaning',
 leads:[['Dana W.','Asked for a quote',94],['Oak Hill Dental','Wants weekly office cleaning',90],['Chris P.','Asked about a move-out clean',71]],draft:'Hi Dana, thank you for the details about your home. I can come by Tuesday at nine for a walk-through, and bring your quote. Does that work?',job:'Cleaning technician',
 c:{bg:'#ffffff',ink:'#0b3c49',sub:'#4f6b73',acc:'#0b3c49',line:'#dfeaec',soft:'#eef6f7'}};
""",
P="[['wipe',120,25,0],['room',130,25,HK-.4],['web',220,25,TL.web-.4],['ad',220,25,TL.ad-.4],['card',220,25,TL.card-.4],['crm',250,25,TL.crm-.4],['hire',230,25,TL.hire-.4],['q1',80,25,A-.3],['q2',80,25,A+.9],['q3',80,25,A+2.05],['q4',90,25,A+3],['you',200,25,A+4.25]]",
wipe=""" // the squeegee: a slanted edge crosses from left to right; X is where it meets the middle of the frame, OFF how far it leans
 const OFF=110,wx=k=>-170+1420*io(k),wipe=k=>{const X=wx(k);return `polygon(0px 0px,${X+OFF}px 0px,${X-OFF}px 1920px,0px 1920px)`};
 const SPK=[[880,250,110,1.05],[205,470,70,1.3],...ORD.slice(1,6).map(q=>[912,1330,92,TL[q]+.98]),[170,1120,80,A+5.3],[925,1500,100,A+5.6]];""",
TG="{web:['Website','Services and easy booking','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']}",
SG="{web:[130,1310],ad:[130,1310],card:[130,1310],crm:[130,1310],hire:[130,1310]}",
label="""(q,[n,s,st])=>`<div class="a lb" data-id="${q}" style="left:${SG[q][0]}px;top:${SG[q][1]}px"><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em><u></u></div>`""",
HW=['You make every', 'room shine.'], B1=['Now, let&rsquo;s fill', 'your schedule.'], B2=['Whatever you', 'clean,', 'we can help you', 'market it.'],
WD="[['Homes.',.2],['Offices.',1.34],['Move-outs.',2.48],['Deep cleans.',3.43]]",
w0="w0.querySelector('h2').innerHTML='A cleaner home,<br>every time.';w0.querySelector('.book').textContent='Book a cleaning';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See details');w0.querySelector('.hours span').textContent='Serving your neighborhood';w0.querySelector('.hours em').textContent='Service areas';",
bt1='Book', CW="['Fresh rooms.','Spotless floors.','Book your cleaning.']", cwfont="font:800 40px/1.04 OF,sans-serif;", glow="rgba(63,224,208,${.8*z})",
hide=",.bl,.sp",
extra_html="""<div class="a bl"></div>${[0,1,2,3,4,5,6,7,8,9].map(()=>'<i class="a sp"></i>').join('')}""",
extra_q=",bl=S.querySelector('.bl'),sp=[...S.querySelectorAll('.sp')]",
cues=""" // sound: a soft pass as the blade crosses, a pop when a card is wiped in, a shine for its sparkle
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-22:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.5,'pop',-23);cue(TL[q]+1.02,'shine',-25);cue(TL[q]+4*B,'pop',-21)});cue(1.0,'shine',-24);
""",
LABEL="""  // the card is wiped in from the left once the clip has landed, and wiped away before the next clip
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.3&&nx>-.05;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=io(sg(a,.36,.5)),ex=io(sg(.46-nx,0,.34)),W=820,x0=-90+(W+180)*k,x1=-90+(W+180)*ex;
   o.e.style.clipPath=`polygon(${x1+40}px -60px,${x0+40}px -60px,${x0-40}px 380px,${x1-40}px 380px)`;o.e.style.transform=`translateY(${26*(1-ez(sg(a,.36,.6)))}px)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-4deg) scale(${p*(1+.03*kick(t))})`});
""",
AFTER="""  // the blade rides the edge of whichever change is under way
  {const j=SW.findIndex(([m,f])=>Math.abs(t-m)<f);if(j<0||CR)bl.style.opacity=0;else{const k=cl((t-SW[j][0]+SW[j][1])/(2*SW[j][1])),X=wx(k);bl.style.opacity=Math.min(1,5*k,5*(1-k));bl.style.transform=`translate(${X-18}px,-190px) rotate(${Math.atan(OFF/960)*180/Math.PI}deg)`}}
  // sparkles: [x, y, size, moment]; each one opens, turns a little and closes in 0.7 s
  SPK.forEach(([x,y,z,m],i)=>{const u=(t-m)/.7,e=sp[i];if(!e)return;if(u<=0||u>=1||CR){e.style.opacity=0;return}e.style.opacity=1;e.style.transform=`translate(${x-z/2}px,${y-z/2}px) scale(${Math.sin(Math.PI*u)}) rotate(${40*u}deg)`;e.style.width=e.style.height=z+'px'});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};""",
bpm=126)

# ---------------------------------------------------------------- ad 16, auto repair and tires
build('garage', 'buildGarage', 'grg', 'm',
head="""/* ad.html#v=first&look=garage : ad 16, auto repair and tire shops (Otis, 30 Dec 2026: "auto repair. And tires.").
   Every scene is a full-screen clip of real shop work. Scenes change the way a wheel turns: the next clip opens clockwise from the top, behind one yellow spoke.
   Each product is named on a number plate bolted on at the bottom (the tag is its sticker); its screen floats at the top, and the clip's subject shows between
   them. The frame knocks once as a plate lands. Saira Condensed 800 (open licence, family SC), asphalt black, white, one road-yellow accent (his yellow, 21 Dec).
   BPM and BEATS set the clock. Built from yard.js (ad 6) by gen816.py, then edited by hand. Frames: garageframes.sh. 9x16 only so far. */
TRADE.garage={photo:'sky/photo.jpg',pos:'50% 30%',tag:'Back on the road, fast.',svc:['Repairs','Tires','Brakes'],search:'auto repair near me',ad:['Back on','the road,','fast.'],cta:'Book a visit',
 leads:[['Jordan K.','Asked for a brake estimate',94],['Priya S.','Needs four new tires',90],['Marcus T.','Asked about an alignment',71]],draft:'Hi Jordan, thank you for reaching out about your brakes. I can get you in Thursday at eight for an inspection, and have your estimate ready that morning. Does that work?',job:'Automotive technician',
 c:{bg:'#ffffff',ink:'#111214',sub:'#5c5f66',acc:'#111214',line:'#e6e7ea',soft:'#f2f3f5'}};
""",
P="[['lug',120,25,0],['lift',130,25,HK-.4],['web',220,25,TL.web-.4],['ad',220,25,TL.ad-.4],['card',220,25,TL.card-.4],['crm',250,25,TL.crm-.4],['hire',230,25,TL.hire-.4],['q1',80,25,A-.3],['q2',80,25,A+.9],['q3',80,25,A+2.05],['q4',90,25,A+3],['you',200,25,A+4.25]]",
wipe=""" // the wheel: the next clip opens clockwise from twelve o'clock around the middle of the frame; ang is how far it has turned
 const ang=k=>360*io(k),wipe=k=>{const a=ang(k);let s='540px 960px';for(let d=0;d<a;d+=12)s+=`,${540+2400*Math.sin(d*Math.PI/180)}px ${960-2400*Math.cos(d*Math.PI/180)}px`;return `polygon(${s},${540+2400*Math.sin(a*Math.PI/180)}px ${960-2400*Math.cos(a*Math.PI/180)}px)`};""",
TG="{web:['Website','Services, hours, easy booking','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']}",
SG="{web:[210,1290],ad:[210,1290],card:[210,1290],crm:[210,1290],hire:[210,1290]}",
label="""(q,[n,s,st])=>`<div class="a lb" data-id="${q}" style="left:${SG[q][0]}px;top:${SG[q][1]}px"><i></i><i></i><i></i><i></i><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`""",
HW=['You keep them', 'rolling.'], B1=['Now, let&rsquo;s keep', 'your bays full.'], B2=['Whatever you', 'fix,', 'we can help you', 'market it.'],
WD="[['Oil changes.',.2],['Brakes.',1.34],['Tires.',2.48],['Alignments.',3.43]]",
w0="w0.querySelector('h2').innerHTML='Back on the road,<br>fast.';w0.querySelector('.book').textContent='Book a visit';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See details');w0.querySelector('.hours span').textContent='Open six days a week';w0.querySelector('.hours em').textContent='Hours';",
bt1='Book', CW="['Brakes.','Tires.','Book your visit.']", cwfont="font:800 50px/1 SC,sans-serif;text-transform:uppercase;", glow="rgba(255,194,26,${.8*z})",
hide=",.spk",
extra_html="""<div class="a spk"></div>""",
extra_q=",spk=S.querySelector('.spk')",
cues=""" // sound: a soft pass as the wheel turns, a knock when a plate lands, a pop for its sticker
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-22:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.62,'hit',-22);cue(TL[q]+4*B,'pop',-21)});
""",
LABEL="""  // the plate comes up once the clip has landed, rocks once and settles; it drops away before the next clip
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.2&&nx>-.1;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=back(sg(a,.32,.5)),s=Math.max(0,a-.6),ex=ez(sg(.42-nx,0,.3)),rk=2.6*Math.exp(-4*s)*Math.cos(10*s)*sg(a,.5,.2);
   o.e.style.transform=`translateY(${900*(1-k)+900*ex}px) rotate(${rk}deg)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(7deg) scale(${p*(1+.03*kick(t))})`});
""",
AFTER="""  // the spoke rides the edge of whichever change is under way
  {const j=SW.findIndex(([m,f])=>Math.abs(t-m)<f);if(j<0||CR)spk.style.opacity=0;else{const k=cl((t-SW[j][0]+SW[j][1])/(2*SW[j][1]));spk.style.opacity=Math.min(1,6*k,6*(1-k));spk.style.transform=`rotate(${ang(k)}deg)`}}
  // the frame knocks once as each plate lands
  let kx=0,ky=0;ORD.slice(1,6).forEach(q=>{const a=t-TL[q]-.62;if(a>0&&a<.3){const z=1-a/.3;kx=Math.sin(a*95)*9*z;ky=Math.cos(a*70)*7*z}});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`translate(${kx}px,${ky}px) scale(${1+.06*zo+(kx||ky?.012:0)})`;fade.style.opacity=zo;return Promise.all(jobs)};""",
bpm=120)
