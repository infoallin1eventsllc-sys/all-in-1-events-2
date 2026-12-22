// Shared helpers and the five product mock-ups for the Meridian products ad (21 Dec 2026).
// Every mock-up is drawn in code from a made-up sample business called "Your Business"; the only pictures are three licensed photos in img/.
const Q=new URLSearchParams(location.hash.slice(1));
const V=Q.get('v')||'lineup',FMT=Q.get('fmt')||'9x16',HOOK=Q.get('hook')||'a';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const sg=(t,a,d)=>cl((t-a)/d);
const ez=x=>1-Math.pow(1-cl(x),3);
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const mix=(a,b,k)=>a+(b-a)*k;
const el=html=>{const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild};
const rnd=seed=>{let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const lerpC=(a,b,k)=>{const A=hex(a),B=hex(b);return `rgb(${A.map((v,i)=>Math.round(mix(v,B[i],k))).join(',')})`};
const TICK='<svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:-.14em"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Length of each voice line in seconds (Sarah, ElevenLabs, measured from the files in vo/).
const VO={brand:2.53,l_hook_a:3.34,l_hook_b:3.47,l_web:2.40,l_ad:2.22,l_card:3.11,l_crm:3.42,l_hire:4.00,l_all:2.35,
 d_hook_a:2.46,d_web:3.00,d_ad:2.87,d_card:4.00,d_crm:5.02,d_hire:3.11,d_all:1.49,
 s_hook_a:2.51,s_web:2.17,s_ad:2.04,s_card:2.32,s_crm:3.76,s_hire:3.16,s_all:3.42};
const IDS=['hook','web','ad','card','crm','hire','all'];
// Scene starts: each scene lasts as long as its voice line plus a breath, and never less than `min` seconds.
function timeline(pre,min,lastMin){const TL={lines:[]};let t=0;IDS.forEach((id,i)=>{const f=pre+'_'+id+(id==='hook'?'_'+HOOK:'');const d=VO[f]||VO[pre+'_hook_a'];
  TL[id]=t;TL.lines.push([+(t+(i?0.18:0.25)).toFixed(3),f+'.mp3']);t+=Math.max(id==='all'?lastMin:min,d+(i?0.66:0.75));t=+t.toFixed(3)});TL.cut=t;return TL}

// Three made-up sample businesses, one per ad, so the three ads do not look alike.
const TRADE={
 remodel:{photo:'img/kitchen.jpg',pos:'58% 60%',tag:'Kitchens and baths, built right',svc:['Kitchens','Baths','Additions'],search:'kitchen remodel near me',ad:['Your dream','kitchen','starts here'],cta:'Get a quote',
  leads:[['Maria G.','Kitchen remodel',92],['Dan W.','Bath update',78],['Priya S.','Deck quote',64]],draft:'Hi Maria, thanks for reaching out about your kitchen. I can come measure Thursday at 10. Does that work?',job:'Lead carpenter',
  c:{bg:'#ffffff',ink:'#1c2430',sub:'#5b6675',acc:'#b9792d',line:'#e3e7ed',soft:'#f4f6f9'}},
 cafe:{photo:'img/bakery.jpg',pos:'50% 50%',tag:'Fresh baked every morning',svc:['Pastries','Coffee','Catering'],search:'bakery near me',ad:['Warm from','the oven','at 7'],cta:'Order ahead',
  leads:[['Office order','Catering for 40',94],['Jo M.','Birthday cake',81],['Sam R.','Weekly coffee',66]],draft:'Hi! Yes, we can cater Friday for 40. I can send two menu options today. Pastries, coffee, or both?',job:'Barista',
  c:{bg:'#fffaf2',ink:'#3a2418',sub:'#7a6252',acc:'#c8501e',line:'#eedfcb',soft:'#f8eedf'}},
 garden:{photo:'img/garden.jpg',pos:'50% 40%',tag:'Yards worth coming home to',svc:['Design','Planting','Care plans'],search:'landscaper near me',ad:['A yard','worth coming','home to'],cta:'Book a visit',
  leads:[['Alex L.','Backyard redesign',91],['Kim T.','Front beds',76],['Ravi P.','Care plan',62]],draft:'Hi Alex, thanks for the photos of your yard. I can walk it Tuesday at 9 and bring two design ideas. Sound good?',job:'Crew lead',
  c:{bg:'#ffffff',ink:'#16261c',sub:'#55685b',acc:'#1f7a48',line:'#e1e9e3',soft:'#f1f6f2'}},
 // added 21 Dec 2026 for the client ads (ad.html &trade=home|salon|auto)
 home:{photo:'img/home.jpg',pos:'45% 50%',tag:'Heating, cooling and plumbing',svc:['Repair','Install','Tune-ups'],search:'ac repair near me',ad:['Fixed','right, the','first time'],cta:'Book a visit',
  leads:[['Maria G.','AC not cooling',95],['Dan W.','Water heater',82],['Priya S.','Yearly tune-up',63]],draft:'Hi Maria, sorry to hear your AC is out. We can come by today between 2 and 4. Want me to put you down?',job:'Service tech',
  c:{bg:'#ffffff',ink:'#12263f',sub:'#54657a',acc:'#1463c7',line:'#e1e8f1',soft:'#f2f6fb'}},
 salon:{photo:'img/salon.jpg',pos:'40% 55%',tag:'Hair that feels like you',svc:['Cuts','Color','Styling'],search:'hair salon near me',ad:['Your chair','is ready','for you'],cta:'Book now',
  leads:[['Alex L.','Color and cut',93],['Jo M.','Wedding party of 5',86],['Kim T.','Trim',61]],draft:'Hi Alex, yes, we have Thursday at 11 for color and a cut. Want me to hold that chair for you?',job:'Stylist',
  c:{bg:'#ffffff',ink:'#231a2b',sub:'#6b6076',acc:'#8a3f9e',line:'#ebe4ef',soft:'#f8f4fa'}},
 // added 22 Dec 2026 for the California coast ad (ad.html &bg=coast): a made-up luxury real estate business. Photo: Unsplash, Rosemary Media.
 coast:{photo:'img/coast.jpg',pos:'40% 55%',tag:'Homes above the ocean',svc:['Homes','Tours','Selling'],search:'oceanfront homes near me',ad:['Wake up','to the','ocean'],cta:'Book a tour',
  leads:[['Maria G.','Oceanfront, 5 beds',96],['Dan W.','Selling a cliff home',84],['Priya S.','Second home',67]],draft:'Hi Maria, the cliff home you liked is open for a private tour Saturday at 11. Shall I hold that time for you?',job:'Listing agent',
  c:{bg:'#ffffff',ink:'#1b2228',sub:'#5f686e',acc:'#8c6a34',line:'#e8e4dc',soft:'#f7f4ee'}},
 wash:{photo:'sky/photo.jpg',pos:'50% 40%',tag:'Shine that turns heads',svc:['Wash','Wax','Interior'],search:'car wash near me',ad:['Drive in','dirty, leave','shining'],cta:'Book a wash',
  leads:[['Maria G.','Full detail, SUV',95],['Dan W.','Wash and wax',82],['Priya S.','Interior clean',68]],draft:'Hi Maria, a full detail on your SUV takes about three hours. We have Saturday at 10 open. Shall I save it for you?',job:'Wash crew',
  c:{bg:'#ffffff',ink:'#16213d',sub:'#5a6480',acc:'#e3126f',line:'#e3e9f2',soft:'#f1f7fb'}},
 detail:{photo:'sky/photo.jpg',pos:'60% 40%',tag:'Finished by hand',svc:['Detailing','Ceramic coating','Interior'],search:'car detailing near me',ad:['Every line,','every inch,','by hand'],cta:'Reserve a visit',
  leads:[['Maria G.','Ceramic coating',97],['Dan W.','Two cars, monthly',89],['Priya S.','Leather care',74]],draft:'Hi Maria, a full ceramic coating takes two days. We can collect your car Thursday morning. Shall I reserve that for you?',job:'Master detailer',
  c:{bg:'#fdfbf6',ink:'#15130f',sub:'#6b6458',acc:'#8a6726',line:'#e9e2d3',soft:'#f6f1e6'}},
 auto:{photo:'img/auto.jpg',pos:'62% 60%',tag:'Your car, looked after',svc:['Repair','Tires','Detailing'],search:'auto shop near me',ad:['In today,','back on','the road'],cta:'Book a bay',
  leads:[['Sam R.','Brakes squeal',94],['Lee K.','Full detail',79],['Nia B.','Oil change',58]],draft:'Hi Sam, squealing brakes are worth a look soon. We can check them tomorrow at 9. Does that work?',job:'Technician',
  c:{bg:'#ffffff',ink:'#1d2126',sub:'#5d666f',acc:'#c2410c',line:'#e6e8eb',soft:'#f5f6f7'}}
};
const NUM='555-0142';   // a number that cannot be real
function theme(e,T){const c=T.c;e.style.cssText+=`;--mbg:${c.bg};--mink:${c.ink};--msub:${c.sub};--macc:${c.acc};--mline:${c.line};--msoft:${c.soft};--photo:url(${T.photo});--ppos:${T.pos}`;return e}
function qr(seed){const r=rnd(seed);let s='';const n=17;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=(x<5&&y<5)||(x>n-6&&y<5)||(x<5&&y>n-6);if(c)continue;if(r()>.52)s+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 const eye=(x,y)=>`<rect x="${x}" y="${y}" width="5" height="5"/><rect x="${x+1}" y="${y+1}" width="3" height="3" fill="#fff"/><rect x="${x+1.7}" y="${y+1.7}" width="1.6" height="1.6"/>`;
 return `<svg viewBox="0 0 ${n} ${n}" width="100%" height="100%" shape-rendering="crispEdges" fill="currentColor">${s}${eye(0,0)}${eye(n-5,0)}${eye(0,n-5)}</svg>`}

const M={
 // A website in a browser window. The number rides on a bar that stays put while the page scrolls.
 site(T,o={}){const e=theme(el(`<div class="mk win"><div class="bar"><i></i><i></i><i></i><b></b></div><div class="srch"><svg viewBox="0 0 24 24" width="34" height="34"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span></span></div><div class="body"><div class="page">
   <div class="hero"><div class="tx"><div class="nm">YOUR BUSINESS</div><h2>${T.tag}</h2><div class="cta"><span class="call">Call ${NUM}<u class="ring"></u></span><span class="book">Book online</span></div></div></div>
   <div class="svc">${T.svc.map(s=>`<div>${s}<small>See photos and book</small></div>`).join('')}</div>
   <div class="hours"><span>Open today</span><em>7 to 6</em></div></div>
   <div class="stick">Your Business<span>Call ${NUM}</span></div></div></div>`),T);
  const bar=e.querySelector('.bar b'),page=e.querySelector('.page'),ring=e.querySelector('.ring'),body=e.querySelector('.body');const sr=e.querySelector('.srch'),srt=sr.querySelector('span');if(!o.search)sr.style.display='none';
  return {el:e,w:900,h:580,upd(p){
    if(o.search){const n=Math.floor(T.search.length*sg(p,.15,.75));bar.textContent=p<1.0?'':'yourbusiness.com';srt.textContent=T.search.slice(0,n);sr.style.opacity=1-sg(p,.95,.2);const k=io(sg(p,1.0,.45));body.style.clipPath=`inset(0 0 ${100-100*k}% 0)`}
    else bar.textContent='yourbusiness.com';
    const s0=o.search?1.9:1.25;page.style.transform=`translateY(${-205*io(sg(p,s0,1.3))}px)`;
    const k=((p-.5)*1.15)%1;ring.style.opacity=p>.5?(1-k)*.9:0;ring.style.transform=`scale(${1+.5*k},${1+1.1*k})`}}},
 // A phone playing the video ad.
 ad(T,o={}){const e=theme(el(`<div class="mk ph"><div class="scr"><div class="adv"><div class="im"></div><div class="sp"><i>YB</i>Your Business</div>
   <div class="hl">${T.ad.map(s=>`<span>${s}</span>`).join('')}</div><div class="bt">${T.cta}</div><div class="pg"><i></i></div></div></div><div class="isl"></div></div>`),T);
  const im=e.querySelector('.im'),sp=[...e.querySelectorAll('.hl span')],bt=e.querySelector('.bt'),pg=e.querySelector('.pg i');
  return {el:e,w:360,h:740,upd(p){im.style.transform=`scale(${1+.03*p}) translateY(${-6*p}px)`;
    sp.forEach((s,i)=>{const k=ez(sg(p,.3+i*.2,.45));s.style.transform=`translateY(${26*(1-k)}px)`;s.style.opacity=k});
    const b=back(sg(p,1.0,.4));bt.style.transform=`scale(${b})`;bt.style.opacity=sg(p,1.0,.15);pg.style.width=cl(p/4.2)*100+'%'}}},
 // The live digital card: the ad plays at the top, the buttons sit under it.
 card(T,o={}){const e=theme(el(`<div class="mk ph"><div class="scr cardm"><div class="cv"><div class="im"></div><div class="lv"><i></i>PLAYING</div><div class="pg"><i></i></div></div>
   <div class="cb"><div class="lg">YB</div><h4>Your Business</h4><p>${T.tag}</p><div class="bts"><span class="p">Call</span><span class="p">Book</span><span>Directions</span><span>Save contact</span></div><div class="qr">${qr(7)}</div></div></div><div class="isl"></div></div>`),T);
  const im=e.querySelector('.im'),pg=e.querySelector('.pg i'),bs=[...e.querySelectorAll('.bts span')],lg=e.querySelector('.lg'),q=e.querySelector('.qr'),dot=e.querySelector('.lv i');
  return {el:e,w:360,h:740,upd(p){im.style.transform=`scale(${1.02+.035*p}) translateX(${-5*p}px)`;pg.style.width=cl(p/4.5)*100+'%';dot.style.opacity=.45+.55*Math.abs(Math.sin(p*4));
    lg.style.transform=`scale(${back(sg(p,.25,.4))})`;bs.forEach((b,i)=>{const k=back(sg(p,.55+i*.13,.38));b.style.transform=`scale(${k})`;b.style.opacity=sg(p,.55+i*.13,.12)});q.style.opacity=sg(p,1.25,.3)}}},
 // The Agent CRM: leads get a score, an agent writes the follow-up, a person approves it.
 crm(T,o={}){const e=theme(el(`<div class="mk pane crm"><div class="ptop"><b>Agent CRM</b><span>Today's leads</span></div>
   <div class="ld">${T.leads.map(l=>`<div class="r"><b>${l[0]}</b><small>${l[1]}</small><span class="sc">0</span><div class="br"><i></i></div></div>`).join('')}</div>
   <div class="dr"><small>AGENT DRAFT &middot; FOLLOW-UP</small><p></p><div class="ac"><span class="ok">Approve</span><span class="ed">Edit</span></div></div></div>`),T);
  const rs=[...e.querySelectorAll('.r')],p0=e.querySelector('.dr p'),ok=e.querySelector('.ok'),dr=e.querySelector('.dr');
  return {el:e,w:900,h:580,upd(p,D=4.2){rs.forEach((r,i)=>{const a=.2+i*.22,k=ez(sg(p,a,.4));r.style.transform=`translateX(${-40*(1-k)}px)`;r.style.opacity=k;
      const c=ez(sg(p,a+.2,.7));r.querySelector('.sc').textContent=Math.round(T.leads[i][2]*c);r.querySelector('.br i').style.width=T.leads[i][2]*c+'%'});
    const t0=1.0,td=Math.max(1.2,D-2.5);p0.textContent=T.draft.slice(0,Math.floor(T.draft.length*sg(p,t0,td)));dr.style.opacity=sg(p,.7,.3);
    const tap=D-1.05,done=p>tap+.16;ok.innerHTML=done?'Approved '+TICK:'Approve';const k=sg(p,tap,.16);ok.style.transform=`scale(${done?mix(.93,1,back(sg(p,tap+.16,.3))):1-.07*k})`;ok.style.filter=done?'brightness(1.08)':''}}},
 // The hiring portal: one board, a candidate moves from Applied to Interview to Hired.
 hire(T,o={}){const chip=(n,i)=>`<div class="chip"><i>${i}</i>${n}</div>`;
  const e=theme(el(`<div class="mk pane hire"><div class="ptop"><b>Hiring portal</b><span>${T.job}</span></div><div class="bd">
   <div class="cl"><h5>Applied <em class="n0">4</em></h5>${chip('Sam R.','SR')}${chip('Lee K.','LK')}${chip('Nia B.','NB')}</div>
   <div class="cl"><h5>Interview <em class="n1">1</em></h5>${chip('Omar D.','OD')}</div><div class="cl"><h5>Hired <em class="n2">0</em></h5></div></div>
   <div class="chip mv"><i>JT</i>Jordan T.</div><div class="ts">${TICK} Sent to your software</div></div>`),T);
  const mv=e.querySelector('.mv'),ts=e.querySelector('.ts'),n=[0,1,2].map(i=>e.querySelector('.n'+i));const X=[44,330.7,617.3],Y=k=>152+k*74;
  return {el:e,w:900,h:580,upd(p,D=4.4){const a=.95,b=Math.max(2.0,D-2.1),k1=io(sg(p,a,.55)),k2=io(sg(p,b,.55));
    const x=mix(mix(X[0],X[1],k1),X[2],k2),y=mix(mix(Y(3),Y(1),k1),Y(0),k2),lift=Math.sin(Math.PI*k1)*(k1<1?1:0)+Math.sin(Math.PI*k2)*(k2<1&&k2>0?1:0);
    mv.style.transform=`translate(${x}px,${y}px) scale(${1+.06*lift}) rotate(${-3*lift}deg)`;mv.style.opacity=sg(p,.2,.25);
    n[0].textContent=k1>.5?3:4;n[1].textContent=k1>.5&&k2<.5?2:1;n[2].textContent=k2>.5?1:0;
    const t=back(sg(p,b+.6,.35));ts.style.transform=`scale(${t})`;ts.style.opacity=sg(p,b+.6,.12)}}}
};
// A holder puts a mock-up's centre at (x,y) on the stage.
function hold(m,parent){const hh=el(`<div class="a hd" style="width:${m.w}px;height:${m.h}px;left:0;top:0;transform-origin:50% 50%"></div>`);hh.appendChild(m.el);parent.appendChild(hh);m.hd=hh;
  m.at=(x,y,s=1,r=0,o=1,extra='')=>{hh.style.transform=`translate(${x-m.w/2}px,${y-m.h/2}px) ${extra} scale(${s}) rotate(${r}deg)`;hh.style.opacity=o;hh.style.visibility=o<=0.001?'hidden':'visible'};return m}
