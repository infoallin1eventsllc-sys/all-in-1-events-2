/* ad.html#v=first&look=yard : ad 6, landscaping, lawn care and outdoor living (Otis, 28 Dec 2026: "Build both", after the two directions were named).
   Every scene is a full-screen clip of real yard work. Scenes change the way a mower leaves stripes: six bands of the next clip come down one after another.
   Each product is a yard sign planted in the lawn at the bottom of the frame; its screen floats at the top, and the clip's subject shows between them. Young Serif (open licence, family YS), deep green,
   cream, one marigold accent. BPM and BEATS set the clock. Built from startup.js (ad 5). Frames: yardframes.sh. 9x16 only so far. */
TRADE.yard={photo:'sky/photo.jpg',pos:'50% 50%',tag:'Yards worth coming home to.',svc:['Lawn care','Planting','Patios'],search:'landscaper near me',ad:['A yard','worth coming','home to.'],cta:'Get an estimate',
 leads:[['Dana W.','Asked for an estimate',94],['Oak Hill HOA','Wants weekly lawn care',90],['Chris P.','Asked about a patio',71]],draft:'Hi Dana, thank you for the photos of your yard. I can come by Tuesday at nine to measure, and bring your estimate. Does that work?',job:'Crew member',
 c:{bg:'#fbf8ef',ink:'#12382a',sub:'#55685b',acc:'#12382a',line:'#e3e6d8',soft:'#f0f1e4'}};
function buildYard(){
 const T=TRADE.yard,BPM=+Q.get('bpm')||125,B=60/BPM,BEATS={hook:10,web:11,ad:11,card:11,crm:15,hire:12,all:15},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='yard';S.style.width='1080px';S.style.height='1920px';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'g_'+(q==='all'?'close_short':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the clips, in order: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,HK=5*B,P=[['mow',115,25,0],['yard',135,24,HK-.4],['web',215,27,TL.web-.4],['ad',230,25,TL.ad-.4],['card',200,25,TL.card-.4],['crm',250,25,TL.crm-.4],['hire',235,25,TL.hire-.4],['q1',80,30,A-.3],['q2',80,27,A+.9],['q3',75,27,A+2.05],['q4',90,27,A+3],['you',200,27,A+4.25]];
 // stripe changes: [moment, half its length]. Each one brings the next clip down in six bands.
 const SW=[[HK,.3],...ORD.slice(1,6).map(q=>[TL[q],.3]),[A,.26],[A+1.2,.2],[A+2.35,.2],[A+3.3,.2],[A+4.6,.28]],NS=6;
 const comb=k=>{let s='0% 0%,100% 0%';for(let j=NS-1;j>=0;j--){const h=100*io(cl(k*1.62-(j*.08+(j&1)*.12)));s+=`,${(j+1)/NS*100}% ${h}%,${j/NS*100}% ${h}%`}return `polygon(${s})`};
 const TG={web:['Website','Shows your best work','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 // sign [x, top of the board], screen [x, y, size]
 const SG={web:[330,1390],ad:[320,1390],card:[760,1390],crm:[330,1390],hire:[330,1390]},BASE={web:[540,430,.86],ad:[806,530,.92],card:[274,530,.92],crm:[540,430,.86],hire:[540,430,.86]},WD=[['Lawn care.',.2],['Landscaping.',1.34],['Patios.',2.48],['Outdoor lighting.',3.43]];
 const sign=(q,[n,s,st])=>`<div class="a ys" data-id="${q}" style="left:${SG[q][0]-300}px;top:${SG[q][1]}px"><i></i><i></i><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a pn" data-i="${i}"><img></div>`).join('')}<div class="a st"></div><div class="a sh"></div>
  <div class="a hw"><span>You build</span><span>beautiful yards.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}
  <div class="a big b1"><span>Now, let&rsquo;s get you</span><span>the whole street.</span></div><div class="a big b2"><span>Whatever you</span><span>grow or build,</span><span>we can help you</span><span>market it.</span></div>
  <div class="a pl"><span>Website</span><span>Video ad</span><span>Digital card</span><span>Agent CRM</span><span>Hiring portal</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>sign(q,v)).join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],pl=[...S.querySelectorAll('.pl span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={};
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),150,960);fitB(S.querySelector('.b1'),132,960);fitB(S.querySelector('.b2'),124,960);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.ys').forEach(e=>{fit(e.querySelector('b'),104,520);fit(e.querySelector('span'),38,520);tg[e.dataset.id]={e,st:e.querySelector('em')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,190,960);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Yards worth<br>coming home to.';w0.querySelector('.book').textContent='Get an estimate';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See our work');w0.querySelector('.hours span').textContent='Serving your neighborhood';w0.querySelector('.hours em').textContent='Service areas';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Estimate';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:400 42px/1.02 YS,serif;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Fresh cut.','Clean edges.','Call for an estimate.'],CB=[0,50,100];
 const TAP=3.6;
 if(CR)S.querySelectorAll('.hw,.wd,.big,.ys,.pl,.pr,.sh,.st').forEach(e=>e.style.display='none');
 // sound: a soft pass at each change of clip, a knock when a sign is planted, a pop for its tag
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-23:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.62,'hit',-24);cue(TL[q]+4*B,'pop',-21)});
 cue(A+4.75,'hit',-21);cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B)%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.5)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.16),1-o);e.style.transform=`translateY(${46*(1-k)-30*o}px)`});
 renderFn=t=>{const jobs=[];
  L.forEach((l,i)=>{const k=i?cl((t-SW[i-1][0]+SW[i-1][1])/(2*SW[i-1][1])):1,kn=i<L.length-1?cl((t-SW[i][0]+SW[i][1])/(2*SW[i][1])):0,on=k>0&&kn<1;l.e.style.visibility=on?'visible':'hidden';if(!on)return;
   const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));l.e.style.zIndex=i;l.e.style.clipPath=k>=1?'none':comb(k);l.im.style.transform=`scale(${1.02+.011*Math.max(0,t-s0-.4)})`});
  line(hw,t,.16,.42,HK-.3);line(b1,t,HK+.15,.4,TL.web-.5);line(b2,t,A+4.72,.4);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.1:A+4.42,k=ez(sg(t,a-.06,.4)),o=ez(sg(t,n,.14));e.style.opacity=Math.min(sg(t,a-.06,.1),1-o);e.style.transform=`translateY(${60*(1-k)-40*o}px)`});
  pl.forEach((e,i)=>{const a=t-(A+5.75+i*.16),k=ez(sg(a,0,.4));e.style.opacity=sg(a,0,.12);e.style.transform=`translateY(${26*(1-k)}px)`});
  st.style.opacity=Math.max(1-sg(t,HK-.28,.25),sg(t,A-.05,.25)*(1-sg(t,A+4.5,.3)));sh.style.opacity=Math.max(sg(t,HK+.05,.3)*(1-sg(t,TL.web-.55,.2)),sg(t,A+4.65,.3));
  // the sign comes up out of the lawn once the clip has landed, rocks once and settles; it goes back down before the next clip
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.2&&nx>-.1;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=back(sg(a,.32,.55)),s=Math.max(0,a-.6),ex=ez(sg(.42-nx,0,.3)),ang=3.2*Math.exp(-3*s)*Math.cos(8*s)*sg(a,.5,.2);
   o.e.style.transform=`translateY(${900*(1-k)+900*ex}px) rotate(${ang}deg)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-7deg) scale(${p*(1+.03*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=ez(sg(a,.34,.6)),ex=ez(sg(.5-nx,0,.3));m.upd(Math.max(0,a-.3),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y-70*(1-k)-760*ex*ex,s*(.94+.06*k),(q==='ad'?3:q==='card'?-3:0)*(1-ex),sg(a,.34,.2)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(255,159,28,${.75*z})`}else save.style.boxShadow='none'}
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
