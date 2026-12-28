/* ad.html#v=first&look=startup : ad 5, entrepreneurs and new business owners (Otis, 28 Dec 2026): "Ad number 5. Let's make that one for entrepreneurs and new
   business owners." The ad is a phone feed of people who just opened: every scene is a full-screen clip and the feed swipes up to the next one on the beat.
   A yellow shop-door sign drops in on its cord and names each product. It opens on a CLOSED sign being turned to OPEN. BPM and BEATS set the clock.
   Built from staffing.js (ad 4). Frames: startupframes.sh. */
TRADE.startup={photo:'sky/photo.jpg',pos:'50% 30%',tag:'Baked fresh. Every morning.',svc:['Bread','Pastries','Coffee'],search:'bakery near me',ad:['Now open.','Fresh every day.','Come say hello.'],cta:'Visit us',
  leads:[['Maya R.','Asked for a quote',94],['Corner Cafe','Wants a weekly order',90],['Jordan P.','Asked about pricing',71]],draft:'Hi Maya, thank you for reaching out. Yes, we can help with that. I can send your quote today. Would a short call at two work?',job:'Counter staff',
  c:{bg:'#fffdf8',ink:'#171512',sub:'#6b6257',acc:'#171512',line:'#ece5d8',soft:'#f6f0e4'}};
function buildStartup(){
 const T=TRADE.startup,BPM=120,B=60/BPM,BEATS={hook:9,web:11,ad:10,card:10,crm:14,hire:12,all:16},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='start';
 // Each shape has its own layout (Otis, 28 Dec 2026: "make ad 5, ready for all social media platforms"). 9x16 is the first one, as sent to clients. safe (&safe=1)
 // is the tall one for Reels, TikTok and Shorts: the product screens and closing words sit above the app's caption and buttons. 4x5 and 1x1 use the same clips cut
 // wider (startupframes.sh <work> <out> 4x5|1x1), so each person sits where the tall one has them, only smaller. 16x9 keeps the feed as a column on the left and
 // hangs the signs and screens on a dark wall beside it (no blurred sides). sg: sign [x, top, size]; mk: screen [x, y, size]; hw b1 wd b2: words [top, size];
 // mt: small signs [first x, step, top, size]; st sh: the dark shades behind the words.
 const TX={web:540,ad:330,card:372,crm:372,hire:708},BASE0={web:[540,1462,1.06],ad:[304,1392,1.14],card:[806,1424,1.14],crm:[540,1476,1.06],hire:[540,1476,1.06]},X=(x,k)=>540+(x-540)*k,PH=q=>q==='ad'||q==='card';
 const LY={'9x16':{W:1080,H:1920,pn:[0,0,1080,1920],dir:'',tl:0,tw:1080,sg:q=>[TX[q],-40,1],mk:q=>BASE0[q],hw:[108,150],b1:[1420,150],wd:[150,210],b2:[1290,126],mt:[22,210,-28,1],st:780,sh:[1040,880]},
  '9x16s':{W:1080,H:1920,pn:[0,0,1080,1920],dir:'',tl:0,tw:1080,sg:q=>[TX[q],q==='hire'?-10:30,.9],mk:q=>({web:[540,1300,.68],ad:[304,1150,.88],card:[740,1150,.88],crm:[540,1290,.72],hire:[540,1300,.7]})[q],hw:[290,150],b1:[1180,150],wd:[250,190],b2:[1030,112],mt:[22,210,60,1],st:900,sh:[860,1060]},
  '4x5':{W:1080,H:1350,pn:[0,0,1080,1350],dir:'f45/',tl:0,tw:1080,sg:q=>[q==='crm'?422:X(TX[q],.703),-40,.78],mk:q=>PH(q)?[q==='ad'?374:727,976,.889]:[540,1060,.827],hw:[70,130],b1:[1025,130],wd:[100,190],b2:[880,100],mt:[32,205,-28,.85],st:560,sh:[700,650]},
  '1x1':{W:1080,H:1080,pn:[0,0,1080,1080],dir:'f11/',tl:0,tw:1080,sg:q=>q==='crm'?[205,-40,.56]:[X(TX[q],.5625),-44,.64],mk:q=>PH(q)?[q==='ad'?407:690,767,.752]:[540,837,.7],hw:[50,118],b1:[785,118],wd:[70,170],b2:[690,84],mt:[142,150,-28,.68],st:440,sh:[560,520]},
  '16x9':{W:1920,H:1080,pn:[0,0,864,1080],dir:'f45/',tl:864,tw:1056,wall:1,sg:q=>PH(q)?[1150,200,.88]:[1392,-30,.8],mk:q=>PH(q)?[1670,545,1.2]:[1392,770,.93],hw:[380,140],b1:[380,140],wd:[440,190],b2:[400,104],mt:[884,205,-28,.9],st:0,sh:[0,0]}}[FMT==='9x16'&&Q.get('safe')?'9x16s':FMT];
 S.style.width=LY.W+'px';S.style.height=LY.H+'px';const TC=LY.tl+LY.tw/2,TW=Math.min(960,LY.tw-110);
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'e_'+(q==='all'?'close':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the feed, top to bottom: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,H=LY.pn[3]+40,P=[['open',75,25,0],['door',100,30,1.7],['web',154,25,TL.web-.4],['ad',140,24,TL.ad-.4],['card',145,25,TL.card-.4],['crm',161,21,TL.crm-.4],['hire',170,25,TL.hire-.4],['shop',45,25,A-.3],['studio',45,25,A+.7],['truck',45,24,A+1.7],['store',90,50,A+2.7],['you',120,25,A+3.9]];
 // swipes: [moment, half its length]. Each one moves the feed up by one clip.
 const SW=[[2,.18],...ORD.slice(1,6).map(q=>[TL[q],.2]),[A,.2],[A+1,.15],[A+2,.15],[A+3,.15],[A+4.25,.18]];
 const cam=t=>{let x=0,tr=0;SW.forEach(([m,f])=>{const k=cl((t-m+f)/(2*f));x+=io(k);if(k>0&&k<1)tr=Math.sin(Math.PI*k)});return {x,tr}};
 const TG={web:['Website','Tells people who you are','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 const WD=[['A shop.',.2],['A studio.',1.17],['A food truck.',2.2],['An online store.',3.22]];
 const INK=LY.wall?'#e6d8b8':'#171512',CORD=`<svg width="620" height="230" viewBox="0 0 620 230"><path d="M74 216L310 56 546 216" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="310" cy="54" r="14" fill="${INK}"/><circle cx="305" cy="49" r="4" fill="#8a8072"/></svg>`;
 const tag=(q,[n,s,st])=>`<div class="a tg" data-id="${q}" style="left:${LY.sg(q)[0]-310}px;top:${LY.sg(q)[1]}px">${CORD}<div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;
 const TS=`left:${LY.tl}px;width:${LY.tw}px;top:`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a pn" data-i="${i}" style="left:${LY.pn[0]}px;top:${LY.pn[1]}px;width:${LY.pn[2]}px;height:${LY.pn[3]}px"><img></div>`).join('')}${LY.wall?`<div class="a wall" style="left:${LY.tl}px;top:0;width:${LY.tw}px;height:${LY.H}px"></div>`:''}<div class="a st" style="height:${LY.st}px;width:${LY.pn[2]}px${LY.st?'':';display:none'}"></div><div class="a sh" style="top:${LY.sh[0]}px;height:${LY.sh[1]}px;width:${LY.pn[2]}px${LY.sh[1]?'':';display:none'}"></div>
  <div class="a hw" style="${TS}${LY.hw[0]}px"><span>You started</span><span>the business.</span></div>${WD.map(w=>`<div class="a wd" style="top:${LY.wd[0]}px">${w[0]}</div>`).join('')}
  <div class="a big b1" style="${TS}${LY.b1[0]}px"><span>Now, let&rsquo;s get</span><span>it noticed.</span></div><div class="a big b2" style="${TS}${LY.b2[0]}px"><span>Whatever you</span><span>are starting,</span><span>we can help you</span><span>market it.</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>tag(q,v)).join('')}${['Website','Video<br>ad','Digital<br>card','Agent<br>CRM','Hiring<br>portal'].map((n,i)=>`<div class="a mt" style="left:${LY.mt[0]+i*LY.mt[1]}px;top:${LY.mt[2]}px"><svg width="196" height="140" viewBox="0 0 196 140"><path d="M28 132L98 42 168 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="98" cy="40" r="9" fill="${INK}"/></svg><div><b>${n}</b></div></div>`).join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),mt=[...S.querySelectorAll('.mt')],fade=$('fade'),tg={};
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),LY.hw[1],TW);fitB(S.querySelector('.b1'),LY.b1[1],TW);fitB(S.querySelector('.b2'),LY.b2[1],TW);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.tg').forEach(e=>{fit(e.querySelector('b'),120,530);fit(e.querySelector('span'),40,530);tg[e.dataset.id]={e,st:e.querySelector('em')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,LY.wd[1],TW);e.style.left=(TC-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Baked fresh.<br>Every morning.';w0.querySelector('.book').textContent='Order online';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See the menu');w0.querySelector('.hours span').textContent='Open today, 7 to 6';w0.querySelector('.hours em').textContent='Get directions';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Order';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:900 44px/1 FR;letter-spacing:-.01em;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Now open.','Baked fresh.','Come say hello.'],CB=[0,50,100];
 const BASE={},SG={};ORD.slice(1,6).forEach(q=>{BASE[q]=LY.mk(q);SG[q]=LY.sg(q)});const FLIP=1.0,TAP=3.95,DROP=760+Math.max(0,...Object.values(SG).map(v=>v[1]));
 if(CR)S.querySelectorAll('.hw,.wd,.big,.tg,.mt,.pr,.sh,.st,.wall').forEach(e=>e.style.display='none');
 // sound: a swipe at each move of the feed, a knock when a sign lands, a soft pop for the sticker
 cue(.02,'pop',-24);cue(FLIP,'flip',-19);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-23:-25));cue(2.3,'hit',-21);ORD.slice(1,6).forEach(q=>{cue(TL[q]+.42,'flip',-21);cue(TL[q]+4*B,'pop',-21)});
 cue(A+4.6,'hit',-21);for(let i=0;i<5;i++)cue(A+5.5+i*B/2,'pop',-23);cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B)%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.42)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.12),1-o);e.style.transform=`translateY(${54*(1-k)-40*o}px)`});
 renderFn=t=>{const jobs=[],c=cam(t);
  L.forEach((l,i)=>{const y=(i-c.x)*H,on=Math.abs(y)<H;l.e.style.visibility=on?'visible':'hidden';if(!on)return;const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${LY.dir}${n}/${pad(f)}.jpg`));
   l.e.style.transform=`translateY(${y}px) scale(${1-.085*c.tr})`;l.e.style.borderRadius=72*c.tr+'px';l.im.style.transform=`scale(${1.015+.012*Math.max(0,t-s0-.4)})`});
  line(hw,t,.16,.42,1.7);line(b1,t,2.12,.4,TL.web-.5);line(b2,t,A+4.62,.42);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.1:A+4.1,k=back(sg(t,a-.06,.3)),o=ez(sg(t,n,.14));e.style.opacity=Math.min(sg(t,a-.06,.08),1-o);e.style.transform=`translateY(${90*(1-k)-70*o}px) rotate(${-2+2*k}deg)`});
  st.style.opacity=Math.max(1-sg(t,1.72,.22),sg(t,A-.05,.25)*(1-.25*sg(t,A+4.2,.3)));sh.style.opacity=Math.max(sg(t,2.05,.3)*(1-sg(t,TL.web-.55,.2)),sg(t,A+4.4,.3));
  // the sign drops in on its cord after the clip lands, swings and settles; it leaves upward with the feed
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.05&&nx>-.2;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=back(sg(a,.12,.5)),s=Math.max(0,a-.36),ex=ez(sg(.3-nx,0,.3)),ang=-8*Math.exp(-2.3*s)*Math.cos(7.2*s)*sg(a,.2,.2)+.5*Math.sin(t*1.9);
   o.e.style.transform=`translateY(${-DROP*(1-k)-(DROP+40)*ex}px) rotate(${ang}deg) scale(${SG[q][2]})`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-8deg) scale(${p*(1+.035*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=back(sg(a,.3,.52)),ex=ez(sg(.5-nx,0,.3));m.upd(Math.max(0,a-.28),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y+380*(1-k)+760*ex*ex,s,(q==='ad'?-3:q==='card'?3:0)*(1-ex),sg(a,.28,.1)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(255,194,26,${.75*z})`}else save.style.boxShadow='none'}
  mt.forEach((e,i)=>{const a=t-(A+5.5+i*B/2),k=back(sg(a,0,.36));e.style.opacity=sg(a,0,.06);e.style.transform=`translateY(${-(330+Math.max(0,LY.mt[2]))*(1-k)}px) rotate(${a>0?(i&1?-1:1)*(6*Math.exp(-2.6*a)*Math.cos(7*a)+.8*Math.sin(t*2+i)):0}deg) scale(${LY.mt[3]})`});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
