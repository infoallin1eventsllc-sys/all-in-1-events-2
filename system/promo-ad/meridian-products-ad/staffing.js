/* ad.html#v=first&look=staffing : ad 4, staffing agencies (Otis, 28 Dec 2026): "I want to make number 4 add. Make it for staffing agencies. explain what
   Meridian products can do for their particular niche in business."
   A rail of staff ID badges runs through the whole ad. Every scene is a badge on a lanyard; the camera flicks along the rail from one to the next and pushes in
   until the badge photo fills the screen. A badge on an orange lanyard names each product. Everything lands on the beat: BPM and BEATS set the clock.
   Built from fashion.js (ad 3). Frames: staffframes.sh. */
TRADE.staffing={photo:'sky/photo.jpg',pos:'50% 22%',tag:'Good people. Good jobs.',svc:['Warehouse','Healthcare','Office'],search:'staffing agency near me',ad:['Now hiring.','All shifts.','Apply today.'],cta:'Apply now',
  leads:[['Chris M.','12 forklift operators, Monday',95],['Corner Clinic','2 front desk temps',91],['Dana W.','Asked about day shifts',72]],draft:'Hi Chris, yes, we can have twelve forklift operators ready for Monday. I can send their profiles today. Would a short call at two work?',job:'Forklift operator',
  c:{bg:'#ffffff',ink:'#0e1a33',sub:'#5b6577',acc:'#f2541b',line:'#e3e7ee',soft:'#f3f5f8'}};
function buildStaffing(){
 const T=TRADE.staffing,BPM=120,B=60/BPM,BEATS={hook:8,web:12,ad:10,card:10,crm:14,hire:13,all:16},ORD=Object.keys(BEATS),CR=Q.get('cover');S.className='staff';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'||q==='all'?.2:.12)).toFixed(3),'w_'+(q==='all'?'close':q)+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 // the rail, left to right: [frames, how many, playing speed, moment it starts to play]
 const A=TL.all,P=[['fork',90,30,-.1],['nurse',90,25,.1],['desk',90,25,.5],['hat',125,25,.9],['meet',175,25,TL.web-.5],['weld',145,24,TL.ad-.5],['call',180,30,TL.card-.5],['crm',195,25,TL.crm-.5],['hire',175,24,TL.hire-.5],['ware',90,30,A-.5],['med',90,30,A+.5],['office',90,25,A+1.5],['chef',80,25,A+2.5],['team',140,25,A+3.5]];
 const AT={hook:3,web:4,ad:5,card:6,crm:7,hire:8,all:13},PITCH=1190;
 // camera: [second, look on the rail, zoom, height of the rail's looks on screen]. Far = words over the rail; near = the look fills the frame.
 const far=[.64,640],near=[1,0],mid=[.76,186],F=.17,K=[[0,0,...far]],flick=(t,i,z)=>{K.push([t-F,K.at(-1)[1],...z]);K.push([t+F,i,...z])};
 flick(1*B,1,far);flick(2*B,2,far);flick(3*B,3,far);K.push([3.3*B,3,...far],[4.5*B,3,...near]);
 ORD.slice(1,6).forEach(q=>{const t=TL[q],i=AT[q];K.push([t-.46,i-1,...near],[t-.17,i-1,...mid],[t+.17,i,...mid],[t+.5,i,...near])});
 K.push([A-.46,8,...near],[A-.14,8,...far],[A+.16,9,...far]);[[1,10],[2,11],[3,12],[4,13]].forEach(([d,i])=>flick(A+d,i,far));K.push([A+4.2,13,...far],[A+4.8,13,...near]);
 const cam=t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],k=b[0]>a[0]?cl((t-a[0])/(b[0]-a[0])):1,e=io(k),v=(b[1]-a[1])/Math.max(.01,b[0]-a[0])*(k<1&&k>0?Math.sin(Math.PI*k):0);return {x:mix(a[1],b[1],e),s:mix(a[2],b[2],e),y:mix(a[3],b[3],e),v}};
 const lastFlick=t=>{let u=9;for(let i=1;i<K.length;i++)if(K[i][1]!==K[i-1][1]&&t>=K[i][0])u=t-K[i][0];return u};
 const TG={web:['Website','Open jobs and staff requests','Get a quote'],ad:['Video ad','Sized for every platform','Get a quote'],card:['Digital card','Plays your commercial','Get a quote'],crm:['Agent CRM','It drafts. You approve.','Live demo'],hire:['Hiring portal','Every candidate, one board','Live demo']};
 const TX={web:540,ad:330,card:372,crm:372,hire:708},WD=[['Warehouse',.2],['Healthcare',1.18],['Office',2.12],['Hospitality',3.0]];
 const HANG='<svg class="hg" width="760" height="316" viewBox="0 0 760 316"><path d="M352 0h56l-8 178h-40z" fill="#f2541b"/><path d="M352 0h20l-4 178h-8z" fill="#c63d0c"/><path d="M398 0h10l-8 178h-6z" fill="#ff7a45"/><rect x="356" y="170" width="48" height="26" rx="6" fill="#aeb5bf"/><rect x="356" y="170" width="48" height="9" rx="4" fill="#e9edf2"/><circle cx="380" cy="212" r="15" fill="none" stroke="#8a929d" stroke-width="7"/><path d="M366 226h28v62a14 14 0 0 1-28 0z" fill="#c3c9d1"/><path d="M366 226h10v72a14 14 0 0 1-10-10z" fill="#eef1f5"/></svg>';
 const tag=(q,[n,s,st])=>`<div class="a tg" data-id="${q}" style="left:${TX[q]-310}px"><i class="th"></i><div class="pa"><i class="ey"></i><b>${n}</b><span>${s}</span></div><em>${st}</em></div>`;
 S.innerHTML=`<div class="a wall"></div><div class="a rail"></div>${P.map((p,i)=>`<div class="a lk" data-i="${i}">${HANG}<div class="fr"><img><div class="bdg"><i></i></div></div></div>`).join('')}
  <div class="a hw"><span>You fill</span><span>the jobs.</span></div>${WD.map(w=>`<div class="a wd">${w[0]}</div>`).join('')}<div class="a sh"></div>
  <div class="a big b1"><span>Now, let&rsquo;s fill</span><span>your pipeline.</span></div><div class="a big b2"><span>Whatever roles you fill,</span><span>we can help you</span><span>market your agency.</span></div><div class="a pr"></div>
  ${Object.entries(TG).map(([q,v])=>tag(q,v)).join('')}${['Website','Video<br>ad','Digital<br>card','Agent<br>CRM','Hiring<br>portal'].map((n,i)=>`<div class="a mt" style="left:${22+i*210}px"><i></i><div><u></u><b>${n}</b></div></div>`).join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.lk')].map((e,i)=>({e,im:e.querySelector('img'),fr:e.querySelector('.fr'),p:P[i]})),rail=S.querySelector('.rail'),wall=S.querySelector('.wall'),hw=[...S.querySelectorAll('.hw span')],wd=[...S.querySelectorAll('.wd')],b1=[...S.querySelectorAll('.b1 span')],b2=[...S.querySelectorAll('.b2 span')],sh=S.querySelector('.sh'),pr=S.querySelector('.pr'),mt=[...S.querySelectorAll('.mt')],fade=$('fade'),tg={};
 const fitB=(b,px,w)=>{b.style.fontSize=px+'px';const m=Math.max(...[...b.children].map(c=>{c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';return x}));b.style.fontSize=Math.min(px,px*w/m)+'px'};fitB(S.querySelector('.b1'),190,960);fitB(S.querySelector('.b2'),132,980);
 const fit=(e,px,w)=>{e.style.fontSize=px+'px';e.style.fontSize=Math.min(px,px*w/e.getBoundingClientRect().width)+'px'};
 S.querySelectorAll('.tg').forEach(e=>{fit(e.querySelector('b'),150,540);tg[e.dataset.id]={e,st:e.querySelector('em')}});wd.forEach(e=>{e.style.width='auto';e.style.whiteSpace='nowrap';fit(e,300,980);e.style.left=(540-e.getBoundingClientRect().width/2)+'px'});
 const M1={web:hold(M.site(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const w0=M1.web.el;w0.querySelector('h2').innerHTML='Good people.<br>Good jobs.';w0.querySelector('.book').textContent='Apply now';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See open jobs');w0.querySelector('.hours span').textContent='Need staff this week?';w0.querySelector('.hours em').textContent='Request staff';
 const page=w0.querySelector('.page'),bt=M1.card.el.querySelectorAll('.bts span'),shop=bt[1];shop.textContent='Jobs';M1.card.el.querySelector('.im').style.background='#111';
 const full=()=>el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'),pf=full(),cf=full();M1.ad.el.querySelector('.im').appendChild(pf);M1.card.el.querySelector('.im').appendChild(cf);
 const cv=M1.card.el.querySelector('.cv'),cw=el('<div style="position:absolute;left:20px;right:12px;bottom:72px;z-index:2;color:#fff;font:800 50px/1 BS;text-transform:uppercase;letter-spacing:.01em;text-shadow:0 2px 14px rgba(0,0,0,.7)"></div>');cv.insertBefore(cw,cv.querySelector('.lv'));const CW=['Warehouse.','Healthcare.','Hospitality.'],CB=[0,50,100];
 const BASE={web:[540,1462,1.06],ad:[304,1392,1.14],card:[806,1424,1.14],crm:[540,1476,1.06],hire:[540,1476,1.06]};
 if(CR)S.querySelectorAll('.hw,.wd,.big,.tg,.mt,.pr,.sh').forEach(e=>e.style.display='none');
 // sound: a hanger's slide and click at each flick, a soft pop for the tag and the sticker
 cue(.02,'pop',-24);[1,2,3].forEach(n=>{cue(n*B-F,'whoosh',-26);cue(n*B+.1,'flip',-22)});cue(4.4*B,'hit',-20);ORD.slice(1).forEach(q=>{cue(TL[q]-.3,'whoosh',-23);cue(TL[q]+.12,'flip',-21);if(TG[q])cue(TL[q]+4*B,'pop',-21)});
 [1,2,3,4].forEach(d=>{cue(A+d-F,'whoosh',-26);cue(A+d+.1,'flip',-22)});cue(A+4.7,'hit',-21);for(let i=0;i<5;i++)cue(A+5.5+i*B/2,'pop',-23);cue(TL.crm+1.0,'type',-26);cue(TL.card+4.2,'pop',-20);cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0'),kick=t=>Math.exp(-5*((t/B)%1));
 const line=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.42)),o=ez(sg(t,out,.22));e.style.opacity=Math.min(sg(t,s+i*d,.12),1-o);e.style.transform=`translateY(${54*(1-k)-40*o}px)`});
 renderFn=t=>{const jobs=[],c=cam(t),u=lastFlick(t),sw=u<2.2?Math.exp(-3.2*u)*Math.cos(10*u):0,i0=ORD.reduce((a,q,j)=>t>=TL[q]&&j?j:a,0),id=ORD[i0],p=t-TL[id];
  const sx=i=>540+(i-c.x)*PITCH*c.s,hidden=c.s>.999;S.style.setProperty('--far',cl((1-c.s)/.2));
  rail.style.visibility=hidden?'hidden':'visible';rail.style.transform=`translateY(${c.y-236*c.s}px) scaleY(${c.s})`;rail.style.backgroundPosition=`${-c.x*PITCH*c.s}px 0`;wall.style.backgroundPosition=`${-c.x*150}px 0,0 0`;
  L.forEach((l,i)=>{const x=sx(i),on=Math.abs(x-540)<540+640*c.s;l.e.style.visibility=on?'visible':'hidden';if(!on)return;const [n,N,fps,s0]=l.p,f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);jobs.push(setF(l.im,`sky/${n}/${pad(f)}.jpg`));
   const d=(x-540)/1080,turn=cl(-c.v*2.2,-26,26)*(1-Math.min(1,Math.abs(d)*.5)),tilt=hidden?0:sw*1.5*(1-cl((c.s-.8)/.2));
   l.e.style.transform=`translate(${x-540}px,${c.y}px) scale(${c.s}) perspective(2600px) rotateY(${turn}deg) rotate(${tilt}deg)`;l.e.style.zIndex=20-Math.round(Math.abs(i-c.x)*2);
   l.fr.style.borderRadius=mix(0,34,cl((1-c.s)/.1))+'px';l.im.style.transform=`scale(${1.015+(i>2?.012*Math.max(0,t-s0-.5):0)})`});
  line(hw,t,.16,.42,3.2*B);line(b1,t,3.5*B,.42,TL.web-.5);line(b2,t,A+4.62,.42);
  wd.forEach((e,i)=>{const a=A+WD[i][1],n=i<3?A+WD[i+1][1]-.1:A+3.9,k=ez(sg(t,a-.06,.3)),o=ez(sg(t,n,.14));e.style.opacity=Math.min(sg(t,a-.06,.08),1-o);e.style.transform=`translateX(${120*(1-k)-120*o}px)`});
  sh.style.opacity=Math.max(sg(t,3.6*B,.3)*(1-sg(t,TL.web-.55,.2)),sg(t,A+4.4,.3));
  // the tag hangs from the same rail: it rides in with its look, then swings and settles
  Object.entries(tg).forEach(([q,o])=>{const on=t>TL[q]-.3&&t<TL[ORD[ORD.indexOf(q)+1]]+.25;o.e.style.visibility=on?'visible':'hidden';if(!on)return;const a=t-TL[q],dx=(AT[q]-c.x)*PITCH*c.s,s=Math.max(0,a-.17),ang=a<.17?-9*sg(a,-.25,.42):-9*Math.exp(-2.3*s)*Math.cos(7.2*s)+.5*Math.sin(t*1.9);
   o.e.style.transform=`translateX(${dx}px) rotate(${ang}deg)`;const k=back(sg(a,4*B,.32));o.st.style.opacity=sg(a,4*B,.08);o.st.style.transform=`rotate(-10deg) scale(${k*(1+.035*kick(t))})`});
  Object.entries(M1).forEach(([q,m])=>{const a=t-TL[q],nx=TL[ORD[ORD.indexOf(q)+1]]-t;if(a<-.1||nx<0){m.at(0,0,1,0,0);return}const [x,y,s]=BASE[q],k=back(sg(a,.3,.52)),ex=ez(sg(.5-nx,0,.3));{const p=Math.max(0,a-.28);if(q==='hire')m.upd(p<4.3?p*.95/4.3:p<4.85?.95+p-4.3:p<5.3?2:p,7.4);else m.upd(p,BEATS[q]*B-.3)}if(q==='web')page.style.transform=`translateY(${-92*io(sg(a,1.7,1.4))}px)`;if(q==='ad'||q==='card')m.el.querySelector('.pg i').style.width=cl(a/(BEATS[q]*B))*100+'%';
   m.at(x,y+380*(1-k)+760*ex*ex,s,(q==='ad'?-3:q==='card'?3:0)*(1-ex),sg(a,.28,.1)*(1-sg(ex,.75,.25)))});
  jobs.push(setF(pf,`sky/phone/${pad(cl(1+Math.floor((t-TL.ad)*25),1,155))}.jpg`));{const n=cl(Math.floor((t-TL.card)*25),0,159),j=n>=CB[2]?2:n>=CB[1]?1:0;jobs.push(setF(cf,`sky/cardad/${pad(n+1)}.jpg`));cw.textContent=CW[j];cw.style.opacity=ez(sg((n-CB[j])/25,.08,.3));
   const a=t-TL.card-4.2,z=a>0?Math.exp(-5*a):0;if(a>-.05){shop.style.transform=`scale(${1-.12*Math.exp(-60*a*a)+.0*z})`;shop.style.boxShadow=`0 0 0 ${26*(1-z)}px rgba(242,84,27,${.5*z})`}else shop.style.boxShadow='none'}
  mt.forEach((e,i)=>{const a=t-(A+5.5+i*B/2),k=back(sg(a,0,.36));e.style.opacity=sg(a,0,.06);e.style.transform=`translateY(${-330*(1-k)}px) rotate(${a>0?(i&1?-1:1)*(6*Math.exp(-2.6*a)*Math.cos(7*a)+.8*Math.sin(t*2+i)):0}deg)`});
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
