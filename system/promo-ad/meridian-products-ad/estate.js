/* ad.html#v=first&look=estate : real estate agents and brokers (Otis, 28 Dec 2026: "we can do one for real estate").
   "You open doors": every scene is a full-screen clip that swings open like a door to show the next one. Each product hangs from a house key as a red, house-shaped key tag at the top left;
   its screen stands lower down, and the clip's people show between them. DM Serif Display (open licence, family DS), white, ink navy, one key-tag red. Built from yard.js (ad 6). Frames: estateframes.sh. 9x16 only. */
TRADE.estate={photo:'sky/photo.jpg',pos:'50% 60%',tag:'Find the one that feels like home.',svc:['Listings','Open houses','Sell with us'],search:'homes for sale near me',ad:['Open house','this','Saturday.'],cta:'Book a tour',
 leads:[['Dana W.','Wants a tour, 3 beds',95],['Chris P.','Thinking of selling',88],['Lee K.','Asked about schools',0]],draft:'Hi Dana, the three-bedroom you saved is open Saturday at eleven. I can walk you through it before the open house starts. Shall I hold that time?',job:'Listing agent',
 c:{bg:'#ffffff',ink:'#16233d',sub:'#5b667c',acc:'#c21d2f',line:'#e5e8ee',soft:'#f4f5f8'}};
TRADE.estate.leads[2]=['Lee K.','Asked for a home value',74];
function buildEstate(){
 const T=TRADE.estate,BPM=+Q.get('bpm')||120,B=60/BPM,BEATS={hook:9,web:11,ad:10,card:10,crm:13,hire:12,all:16},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='est';S.style.width='1080px';S.style.height='1920px';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'r_'+(q==='all'?'close':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 const A=TL.all,HK=4.5*B,P=[['door',120,42,0],['greet',90,24,HK-.35],['web',180,28,TL.web-.4],['ad',170,25,TL.ad-.4],['card',150,24,TL.card-.4],['crm',190,24,TL.crm-.4],['hire',190,25,TL.hire-.4],['q1',70,25,A-.3],['q2',70,25,A+.7],['q3',70,25,A+1.7],['q4',80,25,A+2.7],['you',160,30,A+3.9]];
 // door swings: [moment, half its length]
 const SW=[[HK,.34],...ORD.slice(1,6).map(q=>[TL[q],.36]),[A,.3],[A+1,.22],[A+2,.22],[A+3,.22],[A+4.25,.32]];
 const TG={web:['Website','Shows every listing','Book a tour'],ad:['Video ad','Walks them through','Book a tour'],card:['Digital card','Plays your commercial','Save my number'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 const BASE={web:[540,1080,1.02],ad:[806,1010,1.0],card:[806,1010,1.0],crm:[540,1090,1.02],hire:[540,1090,1.02]},WD=[['Listings.',.2],['Open houses.',1.17],['Showings.',2.2],['Closings.',3.22]];
 const KEY='<svg class="ky" viewBox="0 0 120 250" width="120" height="250"><g fill="none" stroke="#b98d3e" stroke-width="13"><circle cx="60" cy="52" r="34"/></g><g fill="#b98d3e"><rect x="52" y="84" width="16" height="150" rx="6"/><rect x="66" y="176" width="30" height="16" rx="4"/><rect x="66" y="206" width="22" height="16" rx="4"/></g><path d="M36 34a34 34 0 0 1 40-13" fill="none" stroke="#f3dca3" stroke-width="5" stroke-linecap="round"/><rect x="55" y="90" width="4" height="138" rx="2" fill="#f3dca3"/></svg>';
 const tag=(q,[n,s])=>`<div class="a kt" style="left:${q==='hire'?588:52}px" data-id="${q}"><svg class="rg" viewBox="0 0 200 330" width="200" height="330"><path d="M100 0V176" stroke="#8f97a5" stroke-width="7"/><circle cx="100" cy="222" r="52" fill="none" stroke="#c7ccd6" stroke-width="11"/><path d="M62 192a52 52 0 0 1 50-20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>${KEY}<div class="hs"><i></i><b>${n}</b><span>${s}</span></div></div>`;
 S.innerHTML=`<div class="a dw">${P.map((p,i)=>`<div class="a pn" data-i="${i}"><img><u></u><s></s><em></em></div>`).join('')}</div><div class="a st"></div><div class="a sh"></div>
  <div class="a hw"><span>You open doors</span><span>for everyone else.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}
  <div class="a big b1"><span>Now, let&rsquo;s open</span><span><mark>a few for you.</mark></span></div><div class="a big b2"><span>Whatever you sell,</span><span>we can help you</span><span>market it.</span></div>
  <div class="a pl"><span>Website</span><span>Video ad</span><span>Digital card</span><span>Agent CRM</span><span>Hiring portal</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>tag(q,v)).join('')}${Object.entries(TG).map(([q,v])=>`<div class="a bb" data-id="${q}">${v[2]}</div>`).join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),sh:e.querySelector('u'),ed:e.querySelector('s'),kn:e.querySelector('em'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1>span')],b2=[...S.querySelectorAll('.b2 span')],pl=[...S.querySelectorAll('.pl span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={};
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),150,950);fitB(S.querySelector('.b1'),150,940);fitB(S.querySelector('.b2'),132,950);
 S.querySelectorAll('.kt').forEach(e=>{fit(e.querySelector('b'),84,356);fit(e.querySelector('span'),34,364);tg[e.dataset.id]={e,cl:S.querySelector(`.bb[data-id="${e.dataset.id}"]`),ky:e.querySelector('.ky')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,190,950);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Find the one that<br>feels like home.';w0.querySelector('.book').textContent='Book a tour';w0.querySelectorAll('.svc small').forEach((e,i)=>e.textContent=['See photos and details','Dates near you','What is my home worth?'][i]);w0.querySelector('.hours span').textContent='Tours seven days a week';w0.querySelector('.hours em').textContent='Pick a time';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Book a tour';bt[2].textContent='Listings';M1.card.el.querySelector('.im').style.cssText='background:#111;inset:0;transform-origin:0 50%';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);cf.style.objectPosition='0 50%';
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:74px;z-index:2;color:#fff;font:400 40px/1.02 DS,serif;text-shadow:0 2px 14px rgba(0,0,0,.75)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Come see it.','','Call me.'],CB=[0,50,100];
 const TAP=3.4;
 if(CR)S.querySelectorAll('.hw,.wd,.big,.kt,.bb,.pl,.pr,.sh,.st').forEach(e=>e.style.display='none');
 // sound: a latch and a soft swing at each door, a jingle (two light pops) when a key tag drops in
 SW.forEach(([m,f],i)=>{cue(m-f-.06,'pop',-24);cue(m-f,'whoosh',i&&i<7?-23:-25)});ORD.slice(1,6).forEach(q=>{cue(TL[q]+.5,'pop',-23);cue(TL[q]+.62,'pop',-27);cue(TL[q]+4*B,'pop',-21)});
 cue(A+4.6,'hit',-21);cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B)%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.5)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.16),1-o);e.style.transform=`translateY(${46*(1-k)-30*o}px)`});
 renderFn=t=>{const jobs=[];
  // a clip is a door leaf hinged on the left: it swings toward the wall while the next clip, a little larger, settles behind it
  L.forEach((l,i)=>{const a=i?t-SW[i-1][0]+SW[i-1][1]:9,b=i<L.length-1?t-SW[i][0]+SW[i][1]:-9,D=i<L.length-1?2*SW[i][1]:1,on=a>0&&b<D;l.e.style.visibility=on?'visible':'hidden';if(!on)return;
   const o=b>0?io(b/D):0,inn=i?ez(sg(a,0,2.6*SW[i-1][1])):1,[n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));
   l.e.style.zIndex=L.length-i;l.e.style.transform=`rotateY(${-102*o}deg)`;l.im.style.transform=`scale(${1.02+.13*(1-inn)+.01*Math.max(0,t-s0-.4)})`;l.im.style.filter=inn<1?`brightness(${.55+.45*inn})`:'';
   l.sh.style.opacity=.75*o;l.ed.style.opacity=sg(b,-.16,.12);l.kn.style.opacity=i?sg(b,-.2,.12):0;l.kn.style.transform=`rotate(${28*sg(b,-.08,.1)}deg)`});
  line(hw,t,.16,.42,HK-.4);line(b1,t,HK+.3,.4,TL.web-.55);line(b2,t,A+4.66,.42);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.12:A+4.0,k=ez(sg(t,a-.04,.4)),o=ez(sg(t,n,.12));e.style.opacity=Math.min(sg(t,a-.04,.1),1-o);e.style.transform=`translateY(${60*(1-k)-40*o}px)`});
  pl.forEach((e,i)=>{const a=t-(A+5.6+i*B/2),k=ez(sg(a,0,.4));e.style.opacity=sg(a,0,.12);e.style.transform=`translateY(${26*(1-k)}px)`});
  st.style.opacity=Math.max(1-sg(t,HK-.36,.25),sg(t,A-.05,.25)*(1-sg(t,A+4.1,.3)));sh.style.opacity=Math.max(sg(t,HK+.15,.3)*(1-sg(t,TL.web-.6,.2)),sg(t,A+4.4,.3));
  // the key tag drops in from above, swings and settles; the small button lands on beat four
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.2&&nx>-.1;o.e.style.visibility=o.cl.style.visibility=on?'visible':'hidden';if(!on)return;const k=ez(sg(a,.3,.42)),s=Math.max(0,a-.5),ex=ez(sg(.56-nx,0,.28)),ang=13*Math.exp(-1.7*s)*Math.cos(6.2*s)*sg(a,.42,.12)+1.1*Math.sin(t*1.7);
   o.e.style.transform=`translateY(${-760*(1-k)-760*ex}px) rotate(${ang}deg)`;o.ky.style.transform=`rotate(${-58+ang*-1.4}deg)`;
   const p=back(sg(a,4*B,.32)),[x,y,sc]=BASE[q],ph=q==='ad'||q==='card';o.cl.style.opacity=Math.min(sg(a,4*B,.08),1-sg(ex,.1,.4));o.cl.style.transform=`translate(${ph?x-40:x+430}px,${ph?y+400:y-352}px) translate(${ph?'-50%':'-100%'},-50%) scale(${p*(1+.03*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=ez(sg(a,.36,.6)),ex=ez(sg(.56-nx,0,.28));m.upd(Math.max(0,a-.3),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y+80*(1-k)+1150*ex*ex,s*(.94+.06*k),(q==='ad'?3:q==='card'?-3:0)*(1-ex),sg(a,.36,.2)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,150))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,149),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(194,29,47,${.6*z})`}else save.style.boxShadow='none'}
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
