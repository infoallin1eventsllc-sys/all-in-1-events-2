/* ad.html#v=first&look=garage : ad 16, auto repair and tire shops (Otis, 30 Dec 2026: "auto repair. And tires.").
   Every scene is a full-screen clip of real shop work. Scenes change the way a wheel turns: the next clip opens clockwise from the top, behind one yellow spoke.
   Each product is named on a number plate bolted on at the bottom (the tag is its sticker); its screen floats at the top, and the clip's subject shows between
   them. The frame knocks once as a plate lands. Saira Condensed 800 (open licence, family SC), asphalt black, white, one road-yellow accent (his yellow, 21 Dec).
   BPM and BEATS set the clock: his song, Cool Life, is 78 a minute, counted here as 156 so every scene is an even count and changes on its strong beat;
   BEATS follow Brian's lines (vo/m_*.mp3), and the four quick words keep ad 6's spacing (m_close_short.mp3 is cut to it). Built from yard.js (ad 6) by gen816.py, then edited by hand. Frames: garageframes.sh. 9x16 only so far. */
TRADE.garage={photo:'sky/photo.jpg',pos:'50% 30%',tag:'Back on the road, fast.',svc:['Repairs','Tires','Brakes'],search:'auto repair near me',ad:['Back on','the road,','fast.'],cta:'Book a visit',
 leads:[['Jordan K.','Asked for a brake estimate',94],['Priya S.','Needs four new tires',90],['Marcus T.','Asked about an alignment',71]],draft:'Hi Jordan, thank you for reaching out about your brakes. I can get you in Thursday at eight for an inspection, and have your estimate ready that morning. Does that work?',job:'Automotive technician',
 c:{bg:'#ffffff',ink:'#111214',sub:'#5c5f66',acc:'#111214',line:'#e6e7ea',soft:'#f2f3f5'}};
function buildGarage(){
 const T=TRADE.garage,BPM=+Q.get('bpm')||156,B=60/BPM,BEATS={hook:12,web:14,ad:12,card:14,crm:20,hire:16,all:20},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='grg';S.style.width='1080px';S.style.height='1920px';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'?.45:q==='all'?.2:.12)).toFixed(3),'m_'+(q==='all'?'close_short':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the clips, in order: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,HK=6*B,P=[['lug',120,25,0],['lift',130,25,HK-.4],['web',180,25,TL.web-.4],['ad',220,25,TL.ad-.4],['card',220,30,TL.card-.4],['crm',235,24,TL.crm-.4],['hire',230,24,TL.hire-.4],['q1',80,30,A-.3],['q2',80,24,A+.9],['q3',80,25,A+2.05],['q4',90,25,A+3],['you',200,25,A+4.25]];
 // changes of clip: [moment, half its length]
 const SW=[[HK,.3],...ORD.slice(1,6).map(q=>[TL[q],.3]),[A,.26],[A+1.2,.2],[A+2.35,.2],[A+3.3,.2],[A+4.6,.28]];
 // the wheel: the next clip opens clockwise from twelve o'clock around the middle of the frame; ang is how far it has turned
 const ang=k=>360*io(k),wipe=k=>{const a=ang(k);let s='540px 960px';for(let d=0;d<a;d+=12)s+=`,${540+2400*Math.sin(d*Math.PI/180)}px ${960-2400*Math.cos(d*Math.PI/180)}px`;return `polygon(${s},${540+2400*Math.sin(a*Math.PI/180)}px ${960-2400*Math.cos(a*Math.PI/180)}px)`};
 const TG={web:['Website','Services, hours, easy booking','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every applicant, one board','Live demo']};
 // label [left, top], screen [x, y, size]
 const SG={web:[210,1290],ad:[210,1290],card:[210,1290],crm:[210,1290],hire:[210,1290]},BASE={web:[540,430,.86],ad:[806,530,.92],card:[274,530,.92],crm:[540,430,.86],hire:[540,430,.86]},WD=[['Oil changes.',.2],['Brakes.',1.34],['Tires.',2.48],['Alignments.',3.43]];
 const sign=(q,[n,s,st])=>`<div class="a lb" data-id="${q}" style="left:${SG[q][0]}px;top:${SG[q][1]}px"><i></i><i></i><i></i><i></i><div class="pa"><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a pn" data-i="${i}"><img></div>`).join('')}<div class="a st"></div><div class="a sh"></div>
  <div class="a hw"><span>You keep them</span><span>rolling.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}
  <div class="a big b1"><span>Now, let&rsquo;s keep</span><span>your bays full.</span></div><div class="a big b2"><span>Whatever you fix,</span><span>we can help you</span><span>market it.</span></div>
  <div class="a pl"><span>Website</span><span>Video ad</span><span>Digital card</span><span>Agent CRM</span><span>Hiring portal</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>sign(q,v)).join('')}<div class="a spk"></div><div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.pn')].map((e,i)=>({e,im:e.querySelector('img'),p:P[i]})),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],pl=[...S.querySelectorAll('.pl span')],st=S.querySelector('.st'),sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),fade=$('fade'),tg={},spk=S.querySelector('.spk');
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.hw'),230,960);fitB(S.querySelector('.b1'),190,960);fitB(S.querySelector('.b2'),176,960);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.lb').forEach(e=>{fit(e.querySelector('b'),150,540);fit(e.querySelector('span'),34,520);tg[e.dataset.id]={e,st:e.querySelector('em')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,250,960);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Back on the road,<br>fast.';w0.querySelector('.book').textContent='Book a visit';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See details');w0.querySelector('.hours span').textContent='Open six days a week';w0.querySelector('.hours em').textContent='Hours';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),save=bt[3];bt[1].textContent='Book';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:800 50px/1 SC,sans-serif;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Brakes.','Tires.','Book your visit.'],CB=[0,50,100];
 const TAP=3.6;
 if(CR)S.querySelectorAll('.hw,.wd,.big,.lb,.pl,.pr,.sh,.st,.spk').forEach(e=>e.style.display='none');
 // sound: a soft pass as the wheel turns, a knock when a plate lands, a pop for its sticker
 cue(.02,'pop',-24);SW.forEach(([m,f],i)=>cue(m-f,'whoosh',i&&i<7?-22:-25));ORD.slice(1,6).forEach(q=>{cue(TL[q]+.62,'hit',-22);cue(TL[q]+4*B,'pop',-21)});
 cue(A+4.75,'hit',-21);cue(TL.crm+1.0,'type',-26);cue(TL.card+TAP,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/(2*B))%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.5)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.16),1-o);e.style.transform=`translateY(${46*(1-k)-30*o}px)`});
 renderFn=t=>{const jobs=[];
  L.forEach((l,i)=>{const k=i?cl((t-SW[i-1][0]+SW[i-1][1])/(2*SW[i-1][1])):1,kn=i<L.length-1?cl((t-SW[i][0]+SW[i][1])/(2*SW[i][1])):0,on=k>0&&kn<1;l.e.style.visibility=on?'visible':'hidden';if(!on)return;
   const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));l.e.style.zIndex=i;l.e.style.clipPath=k>=1?'none':wipe(k,i);l.im.style.transform=`scale(${1.02+.011*Math.max(0,t-s0-.4)})`});
  line(hw,t,.16,.42,HK-.3);line(b1,t,HK+.15,.4,TL.web-.5);line(b2,t,A+4.72,.4);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.1:A+4.42,k=ez(sg(t,a-.06,.4)),o=ez(sg(t,n,.14));e.style.opacity=Math.min(sg(t,a-.06,.1),1-o);e.style.transform=`translateY(${60*(1-k)-40*o}px)`});
  pl.forEach((e,i)=>{const a=t-(A+5.75+i*.16),k=ez(sg(a,0,.4));e.style.opacity=sg(a,0,.12);e.style.transform=`translateY(${26*(1-k)}px)`});
  st.style.opacity=Math.max(1-sg(t,HK-.28,.25),sg(t,A-.05,.25)*(1-sg(t,A+4.5,.3)));sh.style.opacity=Math.max(sg(t,HK+.05,.3)*(1-sg(t,TL.web-.55,.2)),sg(t,A+4.65,.3));
  // the plate comes up once the clip has landed, rocks once and settles; it drops away before the next clip
  Object.entries(tg).forEach(([q,o])=>{const nx=TL[ORD[ORD.indexOf(q)+1]]-t,a=t-TL[q],on=a>.2&&nx>-.1;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const k=back(sg(a,.32,.5)),s=Math.max(0,a-.6),ex=ez(sg(.42-nx,0,.3)),rk=2.6*Math.exp(-4*s)*Math.cos(10*s)*sg(a,.5,.2);
   o.e.style.transform=`translateY(${900*(1-k)+900*ex}px) rotate(${rk}deg)`;const p=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(7deg) scale(${p*(1+.03*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=ez(sg(a,.34,.6)),ex=ez(sg(.5-nx,0,.3));m.upd(Math.max(0,a-.3),BEATS[q]*B-.3);if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y-70*(1-k)-760*ex*ex,s*(.94+.06*k),(q==='ad'?3:q==='card'?-3:0)*(1-ex),sg(a,.34,.2)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-TAP,z=a>0?Math.exp(-5*a):0;if(a>-.05){save.style.transform=`scale(${1-.12*Math.exp(-60*a*a)})`;save.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(255,194,26,${.8*z})`}else save.style.boxShadow='none'}
  // the spoke rides the edge of whichever change is under way
  {const j=SW.findIndex(([m,f])=>Math.abs(t-m)<f);if(j<0||CR)spk.style.opacity=0;else{const k=cl((t-SW[j][0]+SW[j][1])/(2*SW[j][1]));spk.style.opacity=Math.min(1,6*k,6*(1-k));spk.style.transform=`rotate(${ang(k)}deg)`}}
  // the frame knocks once as each plate lands
  let kx=0,ky=0;ORD.slice(1,6).forEach(q=>{const a=t-TL[q]-.62;if(a>0&&a<.3){const z=1-a/.3;kx=Math.sin(a*95)*9*z;ky=Math.cos(a*70)*7*z}});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`translate(${kx}px,${ky}px) scale(${1+.06*zo+(kx||ky?.012:0)})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
