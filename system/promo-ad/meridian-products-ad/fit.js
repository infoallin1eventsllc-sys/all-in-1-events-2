/* ad.html#v=first&look=fit : ad 7, gyms, personal trainers and fitness studios (Otis, 28 Dec 2026: "Build both", after the two directions were named).
   Every scene is a full-screen clip of real training. Scenes change with a slanted cut and a volt-yellow slash, on the beat. Each product is named on a slanted
   volt bar in tall capitals, and an interval-timer ring counts the five products as rounds. The product screens come up from the bottom.
   Anton (open licence, family AN), black, white, one volt accent. BPM and BEATS set the clock. Built from startup.js (ad 5). Frames: fitframes.sh. 9x16 only so far. */
TRADE.fit={photo:'sky/photo.jpg',pos:'50% 30%',tag:'Stronger every week.',svc:['Classes','Training','Memberships'],search:'gym near me',ad:['Train with','people who','push you.'],cta:'Join today',
 leads:[['Jordan K.','Booked a trial class',94],['Priya S.','Asked about memberships',90],['Marcus T.','Asked about personal training',71]],draft:'Hi Jordan, great to meet you at your trial class. Your next one is Thursday at six. Would you like me to hold your spot?',job:'Personal trainer',
 c:{bg:'#ffffff',ink:'#0b0b0c',sub:'#5c5f66',acc:'#0b0b0c',line:'#e6e7ea',soft:'#f2f3f5'}};
function buildFit(){
 const T=TRADE.fit,BPM=+Q.get('bpm')||150,B=60/BPM,BEATS={hook:13,web:12,ad:14,card:13,crm:18,hire:14,all:19},ORD=Object.keys(BEATS),PRD=ORD.slice(1,6),CR=Q.get('cover'),VOLT='#d4ff3a';S.className='fit';S.style.width='1080px';S.style.height='1920px';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'f_'+(q==='all'?'close_short':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the clips, in order: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,HK=6*B,P=[['lift',115,30,0],['coach',120,25,HK-.2],['web',225,30,TL.web-.2],['ad',190,25,TL.ad-.2],['card',155,25,TL.card-.2],['crm',180,24,TL.crm-.2],['hire',240,30,TL.hire-.2],['q1',70,24,A-.2],['q2',70,25,A+.95],['q3',80,30,A+2.02],['q4',90,25,A+3.26],['you',180,25,A+4.85-.2]];
 // cuts: [moment, half its length]. A slanted edge crosses the frame and the next clip is behind it.
 const SW=[[HK,.13],...PRD.map(q=>[TL[q],.14]),[A,.12],[A+1.15,.1],[A+2.22,.1],[A+3.46,.1],[A+4.85,.13]];
 const TG={web:['Website','Classes, trainers, how to join','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 const BASE={web:[540,1462,1.06],ad:[304,1392,1.14],card:[806,1424,1.14],crm:[540,1476,1.06],hire:[540,1476,1.06]},WD=[['A gym.',.2],['A studio.',1.16],['A boxing club.',2.24],['A personal trainer.',3.48]];
 const bar=(q,[n,s,st])=>`<div class="a rb" data-id="${q}"><div class="bar"><b>${n}</b></div><span>${s}</span><em>${st}</em></div>`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a pn" data-i="${i}"><img></div>`).join('')}<div class="a sl"></div><div class="a st"></div><div class="a sh"></div>
  <div class="a hw"><span>You change</span><span>lives.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}
  <div class="a big b1"><span>Now, let&rsquo;s fill</span><span>your classes.</span></div><div class="a big b2"><span>However you train,</span><span>we can help you</span><span>market it.</span></div>
  <div class="a pl"><span>Website</span><span>Video ad</span><span>Digital card</span><span>Agent CRM</span><span>Hiring portal</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>bar(q,v)).join('')}
  <div class="a rg"><svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="rgba(11,11,12,.72)"/><circle cx="85" cy="85" r="66" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="11"/><circle id="arc" cx="85" cy="85" r="66" fill="none" stroke="${VOLT}" stroke-width="11" stroke-linecap="round" transform="rotate(-90 85 85)"/></svg><b></b></div>
  <div id="flash" class="a" style="inset:0;background:${VOLT};opacity:0;z-index:58;mix-blend-mode:screen"></div><div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],pl=[...S.querySelectorAll('.pl span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),sl=S.querySelector('.sl'),pr=S.querySelector('.pr'),rg=S.querySelector('.rg'),rgb=rg.querySelector('b'),arc=$('arc'),flash=$('flash'),fade=$('fade'),tg={},CIRC=2*Math.PI*66;
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),300,940);fitB(S.querySelector('.b1'),190,940);fitB(S.querySelector('.b2'),170,940);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.rb').forEach(e=>{const b=e.querySelector('b'),em=e.querySelector('em');fit(b,150,640);em.style.left=Math.min(e.querySelector('.bar').offsetWidth-180,640)+'px';tg[e.dataset.id]={e,st:em,sub:e.querySelector('span')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,230,940);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Stronger<br>every week.';w0.querySelector('.book').textContent='Book a class';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See the schedule');w0.querySelector('.hours span').textContent='Open today, 5 to 10';w0.querySelector('.hours em').textContent='Class schedule';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Join';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:400 54px/1 AN,sans-serif;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Train hard.','Feel strong.','Join today.'],CB=[0,50,100];
 const TAP=3.4,HITS=[HK+.5,...PRD.map(q=>TL[q]+.34),A+4.85+.55];   // moments something heavy lands: the frame shakes once
 if(CR)S.querySelectorAll('.hw,.wd,.big,.rb,.rg,.pl,.pr,.sh,.st,.sl').forEach(e=>e.style.display='none');
 // sound: a pass at each cut, a low hit when a bar or a headline lands, a pop for the tag
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f-.05,'whoosh',i&&i<7?-22:-24));HITS.forEach(h=>cue(h,'hit',-20));PRD.forEach(q=>cue(TL[q]+4*B,'pop',-21));
 cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B/2)%1)) /* the song is 75 a minute: one push every second count */;
 const slam=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const x=t-s-i*d,k=ez(sg(x,0,.22)),o=ez(sg(t,out,.16));e.style.opacity=Math.min(sg(x,0,.06),1-o);e.style.transform=`scale(${1.32-.32*k}) translateY(${-30*o}px)`});
 renderFn=t=>{const jobs=[];let edge=-1;
  L.forEach((l,i)=>{const k=i?cl((t-SW[i-1][0]+SW[i-1][1])/(2*SW[i-1][1])):1,kn=i<L.length-1?cl((t-SW[i][0]+SW[i][1])/(2*SW[i][1])):0,on=k>0&&kn<1;l.e.style.visibility=on?'visible':'hidden';if(!on)return;
   const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));l.e.style.zIndex=i;
   if(k<1){const x=-34+174*io(k);edge=x;l.e.style.clipPath=`polygon(0% 0%,${x}% 0%,${x-34}% 100%,0% 100%)`}else l.e.style.clipPath='none';
   const since=i?t-SW[i-1][0]:t;l.im.style.transform=`scale(${1.03+.06*Math.exp(-6*Math.max(0,since))+.008*Math.max(0,since)})`});
  sl.style.visibility=edge>-1?'visible':'hidden';if(edge>-1)sl.style.transform=`translateX(${edge*10.8-70}px) skewX(-10.8deg)`;
  slam(hw,t,.14,.34,HK-.16);slam(b1,t,HK+.22,.3,TL.web-.3);slam(b2,t,A+4.85+.3,.26);
  wd.forEach((e,i)=>{const a=A+WD[i][1]+.08,n=i<3?A+WD[i+1][1]-.06:A+4.85-.12,x=t-a,k=ez(sg(x,0,.18)),o=sg(t,n,.08);e.style.opacity=Math.min(sg(x,0,.05),1-o);e.style.transform=`scale(${1.25-.25*k}) skewX(-6deg)`});
  pl.forEach((e,i)=>{const a=t-(A+4.85+1.2+i*.15),k=back(sg(a,0,.28));e.style.opacity=sg(a,0,.06);e.style.transform=`translateX(${-60*(1-k)}px) skewX(-9deg)`});
  st.style.opacity=sg(t,A+4.85+.05,.3);sh.style.opacity=Math.max(1-sg(t,TL.web-.3,.2),sg(t,A-.05,.2));
  // the bar slides in from the left as the clip lands, with its line under it; it leaves to the right before the next cut
  let round=0,prog=0;Object.entries(tg).forEach(([q,o],qi)=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.1&&nx>-.05;o.e.style.visibility=on?'visible':'hidden';if(!on)return;round=qi+1;prog=cl(a/(BEATS[q]*B));const k=ez(sg(a,.16,.24)),ex=io(sg(.3-nx,0,.26));
   o.e.style.transform=`translateX(${-1100*(1-k)+1300*ex}px)`;const p=back(sg(a,4*B,.3));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-6deg) scale(${p*(1+.04*kick(t))})`;const u=ez(sg(a,.42,.3));o.sub.style.opacity=u;o.sub.style.transform=`translateX(${-40*(1-u)}px)`});
  rg.style.opacity=round?1:0;if(round){rgb.textContent=round+'/5';arc.setAttribute('stroke-dasharray',`${CIRC*prog} ${CIRC}`);rg.style.transform=`scale(${1+.05*kick(t)})`}
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=back(sg(a,.24,.42)),ex=io(sg(.34-nx,0,.26));m.upd(Math.max(0,a-.24),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x+1200*ex,y+520*(1-k),s,(q==='ad'?-3:q==='card'?3:0)*(1-ex),sg(a,.24,.08)*(1-sg(ex,.8,.2)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(212,255,58,${.8*z})`}else save.style.boxShadow='none'}
  let fl=0,dx=0,dy=0;SW.forEach(([m])=>{const x=t-m;if(x>0&&x<.2)fl=Math.max(fl,.16*(1-x/.2))});HITS.forEach(h=>{const x=t-h;if(x>0&&x<.4){const z=Math.exp(-11*x);dx+=9*z*Math.sin(x*95);dy+=7*z*Math.cos(x*80)}});flash.style.opacity=fl;
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`translate(${dx}px,${dy}px) scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
