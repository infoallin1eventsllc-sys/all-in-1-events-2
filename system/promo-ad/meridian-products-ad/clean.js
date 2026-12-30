/* ad.html#v=first&look=clean : ad 8, cleaning services: homes, offices, move-outs (Otis, 30 Dec 2026: "let's do the cleaning service").
   Every scene is a full-screen clip of real cleaning work. Scenes change the way a squeegee crosses glass: a slanted blade wipes the next clip in and leaves
   a band of shine behind it. Each product is named on a white card at the bottom that is wiped in the same way and gets one sparkle; its screen floats at
   the top, and the clip's subject shows between them. Outfit 800 (open licence, family OF), white, deep teal, one aqua accent. BPM and BEATS set the clock: his song, Happy Bright Morning, is 112 a minute;
   BEATS follow Sarah's lines (vo/k_*.mp3, cut from one take), 72 beats in all so the ending lands on a bar line; the four quick words keep ad 6's spacing.
   Built from yard.js (ad 6) by gen816.py, then edited by hand. Frames: cleanframes.sh. 9x16 only so far. */
TRADE.clean={photo:'sky/photo.jpg',pos:'50% 35%',tag:'A cleaner home, every time.',svc:['Homes','Offices','Move-outs'],search:'house cleaning near me',ad:['Come home','to a clean','house.'],cta:'Book a cleaning',
 leads:[['Dana W.','Asked for a quote',94],['Oak Hill Dental','Wants weekly office cleaning',90],['Chris P.','Asked about a move-out clean',71]],draft:'Hi Dana, thank you for the details about your home. I can come by Tuesday at nine for a walk-through, and bring your quote. Does that work?',job:'Cleaning technician',
 c:{bg:'#ffffff',ink:'#0b3c49',sub:'#4f6b73',acc:'#0b3c49',line:'#dfeaec',soft:'#eef6f7'}};
function buildClean(){
 const T=TRADE.clean,BPM=+Q.get('bpm')||112,B=60/BPM,BEATS={hook:8,web:9,ad:9,card:9,crm:13,hire:10,all:14},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='cln';S.style.width='1080px';S.style.height='1920px';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'k_'+(q==='all'?'close_short':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the clips, in order: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,HK=5*B,P=[['wipe',120,25,0],['room',130,25,HK-.4],['web',220,24,TL.web-.4],['ad',220,25,TL.ad-.4],['card',220,25,TL.card-.4],['crm',215,24,TL.crm-.4],['hire',180,25,TL.hire-.4],['q1',80,25,A-.3],['q2',80,25,A+.9],['q3',80,25,A+2.05],['q4',90,30,A+3],['you',118,25,A+4.25]];
 // changes of clip: [moment, half its length]
 const SW=[[HK,.3],...ORD.slice(1,6).map(q=>[TL[q],.3]),[A,.26],[A+1.2,.2],[A+2.35,.2],[A+3.3,.2],[A+4.6,.28]];
 // the squeegee: a slanted edge crosses from left to right; X is where it meets the middle of the frame, OFF how far it leans
 const OFF=110,wx=k=>-170+1420*io(k),wipe=k=>{const X=wx(k);return `polygon(0px 0px,${X+OFF}px 0px,${X-OFF}px 1920px,0px 1920px)`};
 const SPK=[[880,250,110,1.05],[205,470,70,1.3],...ORD.slice(1,6).map(q=>[912,1330,92,TL[q]+.98]),[170,1120,80,A+5.3],[925,1500,100,A+5.6]];
 const TG={web:['Website','Services and easy booking','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 // label [left, top], screen [x, y, size]
 const SG={web:[130,1310],ad:[130,1310],card:[130,1310],crm:[130,1310],hire:[130,1310]},BASE={web:[540,430,.86],ad:[274,530,.92],card:[274,530,.92],crm:[540,430,.86],hire:[540,430,.86]},WD=[['Homes.',.2],['Offices.',1.34],['Move-outs.',2.48],['Deep cleans.',3.43]];
 const sign=(q,[n,s,st])=>`<div class="a lb" data-id="${q}" style="left:${SG[q][0]}px;top:${SG[q][1]}px"><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a pn" data-i="${i}"><img></div>`).join('')}<div class="a st"></div><div class="a sh"></div>
  <div class="a hw"><span>You make every</span><span>room shine.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}
  <div class="a big b1"><span>Now, let&rsquo;s fill</span><span>your schedule.</span></div><div class="a big b2"><span>Whatever you clean,</span><span>we can help you</span><span>market it.</span></div>
  <div class="a pl"><span>Website</span><span>Video ad</span><span>Digital card</span><span>Agent CRM</span><span>Hiring portal</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>sign(q,v)).join('')}<div class="a bl"></div>${[0,1,2,3,4,5,6,7,8,9].map(()=>'<i class="a sp"></i>').join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],pl=[...S.querySelectorAll('.pl span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={},bl=S.querySelector('.bl'),sp=[...S.querySelectorAll('.sp')];
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),150,960);fitB(S.querySelector('.b1'),132,960);fitB(S.querySelector('.b2'),124,960);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.lb').forEach(e=>{fit(e.querySelector('b'),108,640);fit(e.querySelector('span'),40,640);tg[e.dataset.id]={e,st:e.querySelector('em')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,190,960);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='A cleaner home,<br>every time.';w0.querySelector('.book').textContent='Book a cleaning';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See details');w0.querySelector('.hours span').textContent='Serving your neighborhood';w0.querySelector('.hours em').textContent='Service areas';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Book';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:800 40px/1.04 OF,sans-serif;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Fresh rooms.','Spotless floors.','Book your cleaning.'],CB=[0,50,100];
 const TAP=3.6;
 if(CR)S.querySelectorAll('.hw,.wd,.big,.lb,.pl,.pr,.sh,.st,.bl,.sp').forEach(e=>e.style.display='none');
 // sound: a soft pass as the blade crosses, a pop when a card is wiped in, a shine for its sparkle
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-22:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.5,'pop',-23);cue(TL[q]+1.02,'shine',-25);cue(TL[q]+4*B,'pop',-21)});cue(1.0,'shine',-24);
 cue(A+4.75,'hit',-21);cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B)%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.5)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.16),1-o);e.style.transform=`translateY(${46*(1-k)-30*o}px)`});
 renderFn=t=>{const jobs=[];
  L.forEach((l,i)=>{const k=i?cl((t-SW[i-1][0]+SW[i-1][1])/(2*SW[i-1][1])):1,kn=i<L.length-1?cl((t-SW[i][0]+SW[i][1])/(2*SW[i][1])):0,on=k>0&&kn<1;l.e.style.visibility=on?'visible':'hidden';if(!on)return;
   const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));l.e.style.zIndex=i;l.e.style.clipPath=k>=1?'none':wipe(k,i);l.im.style.transform=`scale(${1.02+.011*Math.max(0,t-s0-.4)})`});
  line(hw,t,.16,.42,HK-.3);line(b1,t,HK+.15,.4,TL.web-.5);line(b2,t,A+4.72,.4);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.1:A+4.42,k=ez(sg(t,a-.06,.4)),o=ez(sg(t,n,.14));e.style.opacity=Math.min(sg(t,a-.06,.1),1-o);e.style.transform=`translateY(${60*(1-k)-40*o}px)`});
  pl.forEach((e,i)=>{const a=t-(A+5.75+i*.16),k=ez(sg(a,0,.4));e.style.opacity=sg(a,0,.12);e.style.transform=`translateY(${26*(1-k)}px)`});
  st.style.opacity=Math.max(1-sg(t,HK-.28,.25),sg(t,A-.05,.25)*(1-sg(t,A+4.5,.3)));sh.style.opacity=Math.max(sg(t,HK+.05,.3)*(1-sg(t,TL.web-.55,.2)),sg(t,A+4.65,.3));
  // the card is wiped in from the left once the clip has landed, and wiped away before the next clip
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.3&&nx>-.05;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=io(sg(a,.36,.5)),ex=io(sg(.46-nx,0,.34)),W=820,x0=-90+(W+180)*k,x1=-90+(W+180)*ex;
   o.e.style.clipPath=k>=1&&ex<=0?'none':`polygon(${x1+40}px -60px,${x0+40}px -60px,${x0-40}px 380px,${x1-40}px 380px)`;o.e.style.transform=`translateY(${26*(1-ez(sg(a,.36,.6)))}px)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-4deg) scale(${p*(1+.03*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=ez(sg(a,.34,.6)),ex=ez(sg(.5-nx,0,.3));m.upd(Math.max(0,a-.3),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y-70*(1-k)-760*ex*ex,s*(.94+.06*k),(q==='ad'?3:q==='card'?-3:0)*(1-ex),sg(a,.34,.2)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(63,224,208,${.8*z})`}else save.style.boxShadow='none'}
  // the blade rides the edge of whichever change is under way
  {const j=SW.findIndex(([m,f])=>Math.abs(t-m)<f);if(j<0||CR)bl.style.opacity=0;else{const k=cl((t-SW[j][0]+SW[j][1])/(2*SW[j][1])),X=wx(k);bl.style.opacity=Math.min(1,5*k,5*(1-k));bl.style.transform=`translate(${X-18}px,-190px) rotate(${Math.atan(OFF/960)*180/Math.PI}deg)`}}
  // sparkles: [x, y, size, moment]; each one opens, turns a little and closes in 0.7 s
  SPK.forEach(([x,y,z,m],i)=>{const u=(t-m)/.7,e=sp[i];if(!e)return;if(u<=0||u>=1||CR){e.style.opacity=0;return}e.style.opacity=1;e.style.transform=`translate(${x-z/2}px,${y-z/2}px) scale(${Math.sin(Math.PI*u)}) rotate(${40*u}deg)`;e.style.width=e.style.height=z+'px'});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
