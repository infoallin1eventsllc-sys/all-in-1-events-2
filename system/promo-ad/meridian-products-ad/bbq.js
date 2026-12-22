/* ad.html#v=first&look=bbq : "Know the price first" for barbecue and Southern kitchens (Otis, 22 Dec 2026, ad 17: "turn it to a ad for barbecue and
   Southern cuisine. Texas, Louisiana, Mississippi, Tennessee ... With Southern blues background for music"). A smokehouse wall of charred wood; a neon
   sign of each state lights up over that state's food. Scenes change with a burning edge. Beats as buildFirst. Frames: bbqframes.sh. Shapes: states.js. */
TRADE.bbq={photo:'sky/photo.jpg',pos:'50% 55%',tag:'Smoked low and slow',svc:['Brisket','Ribs','Catering'],search:'barbecue near me',ad:['Hot, fresh','crawfish','tonight'],cta:'Order ahead',
  leads:[['Family reunion','Catering for 120',96],['Dan W.','Two racks of ribs',84],['Nia B.','Office lunch, Friday',73]],draft:'Hi! Yes, we can smoke brisket and ribs for 120 on Saturday. Would you like beans, slaw and cornbread with that?',job:'Line cook',
  c:{bg:'#fff8ec',ink:'#2b1710',sub:'#785f4e',acc:'#b5301c',line:'#ecd9bf',soft:'#f7ead5'}};
function buildBbq(){
 const T=TRADE.bbq;TL=timeline('s',3.05,3.1);S.className='bbq';const ORD=['hook',...PID,'all'],LEAD=.34,DUR=.62;
 const WD={hook:['Know the','price first.'],web:['Website'],ad:['Video ad'],card:['Live card'],crm:['Agent CRM'],hire:['Hiring portal'],all:['One call.','One quote.']};
 const SUB={web:'Built from your own photos.',ad:'Ready for every app.',card:'One tap to call or order.',crm:'It drafts the follow-ups. You approve.',hire:'Every applicant on one board.',all:'Then you decide.'};
 const ST={hook:'Written quote',web:'Get a quote',ad:'Get a quote',card:'Get a quote',crm:'Live demo',hire:'Live demo'};
 // the neon signs: state, colour, name, what they cook there
 const N={web:['TX','#ff4b2b','Texas','Slow-smoked brisket'],ad:['LA','#ffb52e','Louisiana','Crawfish and gumbo'],card:['MS','#3fb2ff','Mississippi','Fried catfish and the blues'],crm:['TN','#ff7a1c','Tennessee','Ribs, dry or sauced'],hire:['','#ff4b2b','Now hiring','Cooks, servers, pit crew']};
 const MC={TX:'#ff4b2b',LA:'#ffb52e',MS:'#3fb2ff',TN:'#ff7a1c'};
 const tube=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*2.6}" opacity=".5" style="filter:blur(${w*1.6}px)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".82" stroke-width="${w*.36}" stroke-linejoin="round"/>`;
 const map=id=>`<div class="a mp" id="${id}"><svg viewBox="-20 -20 1040 ${STATES.H+40}">${Object.keys(MC).map(a=>`<g data-s="${a}">${tube(STATES.map[a],MC[a],11)}</g>`).join('')}</svg></div>`;
 const sign=q=>{const [a,c,n,d]=N[q],s=a&&STATES[a],W=a==='TN'?390:a==='MS'?190:300,k=s?W/s.w:0;return `<div class="a sg" data-id="${q}" style="--n:${c}">${s?`<svg style="width:${W+40}px" viewBox="${-20/k} ${-20/k} ${s.w+40/k} ${s.h+40/k}">${tube(s.d,c,9/k)}</svg>`:''}<div><b>${n}</b><i>${d}</i></div></div>`};
 S.innerHTML=`<div id="w" class="a" style="inset:0"><img id="wd" class="a" src="sky/wood.jpg"><div id="lt" class="a"></div><div class="fw a" id="wa"><img id="fA"></div><div class="fw a" id="wb"><img id="fB"></div><div id="sh" class="a"></div><canvas id="cv" class="a" width="1080" height="1920"></canvas>
 ${map('m0')}${map('m1')}${PID.map(sign).join('')}
 ${ORD.map(q=>`<div class="a tt" data-id="${q}">${WD[q].map(l=>`<div class="ln"><span>${l}</span></div>`).join('')}${SUB[q]?`<p>${SUB[q]}</p>`:''}</div>`).join('')}
 <div id="st" class="a">${PID.map(()=>'<u><i></i></u>').join('')}</div><div id="pr" class="a" style="inset:0"></div>${Object.keys(ST).map(q=>`<div class="a pl" data-id="${q}">${ST[q]}</div>`).join('')}</div><div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const by=(s,o={})=>{S.querySelectorAll(s).forEach(e=>o[e.dataset.id]=e);return o},tt=by('.tt'),pl=by('.pl'),sgn=by('.sg'),w=$('w'),pr=$('pr'),fade=$('fade'),lt=$('lt'),X=$('cv').getContext('2d'),segs=[...S.querySelectorAll('#st i')];
 Object.values(tt).forEach(e=>e.querySelectorAll('.ln span').forEach(s=>{s.style.fontSize='100px';const f=Math.min(e.dataset.id==='hook'||e.dataset.id==='all'?148:140,950/s.getBoundingClientRect().width*100);s.style.fontSize=f+'px'}));
 Object.values(sgn).forEach(e=>{e.style.left=(540-e.offsetWidth/2)+'px';e.style.top=(388-e.offsetHeight/2)+'px'});
 const P={web:hold(M.site(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr)};
 const w0=P.web.el;w0.querySelector('.book').textContent='Order online';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See photos and order');w0.querySelector('.hours em').textContent='11 to 9';
 P.card.el.querySelectorAll('.bts span')[1].textContent='Order';P.card.el.querySelector('.im').style.background='url(sky/catfish.jpg) 50% 50%/cover';
 const pim=P.ad.el.querySelector('.im'),pf=el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">');pim.appendChild(pf);
 const BASE={web:[540,1112,.9],crm:[540,1112,.9],hire:[540,1536,.8],ad:[540,1240,.98],card:[234,1262,.96]},PY={hook:[540,1500],web:[540,1408],crm:[540,1408],hire:[540,1770],ad:[540,1640],card:[234,1652]},STAMP=1.3;
 // film: where its box starts, its height, push-in
 const FB={hook:[660,1280],web:[880,1140],ad:[560,1796],card:[520,1400],crm:[640,1590],hire:[430,1920],all:[830,1160]};
 let shown={};const setF=async(im,u)=>{if(shown[im.id||'p']===u)return;shown[im.id||'p']=u;im.src=u;await im.decode()};
 const CAP={hook:130,web:130,ad:130,card:130,crm:150,hire:140,all:130},fr=(q,t)=>q==='web'?'sky/brisket.jpg':`sky/${q}/${String(Math.min(CAP[q],Math.max(1,Math.floor((t-Math.max(0,(TL[q]||0)-LEAD))*30)+1))).padStart(4,'0')}.jpg`;
 const put=(im,q,t)=>{const [y,h]=FB[q],z=1.02+(q==='web'?.12:.05)*sg(t,Math.max(0,(TL[q]||0)-LEAD),4.6);im.style.objectPosition=q==='web'?'46% 50%':'50% 50%';im.style.webkitMaskImage=`linear-gradient(180deg,transparent 0,#000 ${q==='all'?330:150}px)`;im.style.top=y+'px';im.style.height=h+'px';im.style.transform=`scale(${z})`};
 const r=rnd(17),EM=[...Array(70)].map(()=>({x:r()*1080,y:r()*1300,s:1.2+r()*3,v:90+r()*210,a:.35+r()*.6,p:r()*6.3,w:10+r()*34})),SM=[...Array(9)].map(()=>({x:r()*1080,y:r(),s:300+r()*340,v:.05+r()*.05,p:r()*6.3,a:.05+r()*.06}));
 const puff=document.createElement('canvas');puff.width=puff.height=256;{const c=puff.getContext('2d');for(let i=0;i<26;i++){const x=128+(r()-.5)*110,y=128+(r()-.5)*110,q=30+r()*44,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,'rgba(236,222,206,.16)');g.addColorStop(1,'rgba(236,222,206,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}}
 const nz=x=>Math.sin(x*1.7)*.5+Math.sin(x*3.9+1.3)*.3+Math.sin(x*9.1+.7)*.2,edge=(k,t)=>[...Array(61)].map((_,i)=>[i*18,mix(1990,640,k)+nz(i*.2+t*2.2)*70+nz(i*.8+t*6)*13]);
 // a neon tube starting: two blinks, then steady with a faint hum
 const lit=p=>p<0?0:p<.05?.9:p<.11?.12:p<.17?.8:p<.24?.2:p<.3?.95:.97+.03*Math.sin(p*31);
 cue(.05,'pop',-20);cue(.35,'hit',-18);cue(.75,'hit',-17);cue(1.5,'pop',-18);PID.forEach(q=>{cue(TL[q]-.3,'whoosh',-17);cue(TL[q]+.02,'pop',-22);cue(TL[q]+STAMP,'pop',-19)});cue(TL.crm+1.0,'type',-24);cue(TL.hire+.95,'flip',-21);cue(TL.all-.3,'whoosh',-17);cue(TL.all+.05,'hit',-19);cue(TL.all+.3,'hit',-18);cue(TL.cut-.7,'riser',-23);
 renderFn=t=>{const zo=io(sg(t,TL.cut-.1,.55)),i=ORD.reduce((a,q,j)=>t>=(TL[q]||0)-LEAD?j:a,0),id=ORD[i],pv=ORD[i-1],raw=i?sg(t,TL[id]-LEAD,DUR):1,k=mix(raw,io(raw),.5);X.clearRect(0,0,1080,1920);
  put($('fB'),id,t);if(pv)put($('fA'),pv,t);
  if(raw<1){const e=edge(k,t);$('wb').style.clipPath=`polygon(${e.map(p=>p[0]+'px '+p[1].toFixed(1)+'px').join(',')},1080px 1920px,0 1920px)`;X.save();X.globalCompositeOperation='lighter';X.lineJoin='round';
   const L=(lw,c,b,dy)=>{X.beginPath();e.forEach((p,j)=>j?X.lineTo(p[0],p[1]+dy):X.moveTo(p[0],p[1]+dy));X.lineWidth=lw;X.strokeStyle=c;X.shadowColor='#ff5a10';X.shadowBlur=b;X.stroke()};L(46,'rgba(255,70,10,.34)',60,6);L(20,'rgba(255,120,20,.8)',34,2);L(7,'#ffe2a0',14,0);
   e.forEach((p,j)=>{if(j%2)return;const h=60+70*Math.abs(nz(j*2.1+t*13)),g=X.createLinearGradient(0,p[1]-h,0,p[1]);g.addColorStop(0,'rgba(255,90,10,0)');g.addColorStop(1,'rgba(255,170,60,.55)');X.fillStyle=g;X.beginPath();X.moveTo(p[0]-24,p[1]+4);X.quadraticCurveTo(p[0]-8,p[1]-h*.4,p[0]+Math.sin(t*20+j)*12,p[1]-h);X.quadraticCurveTo(p[0]+14,p[1]-h*.4,p[0]+24,p[1]+4);X.fill()});X.restore()}else $('wb').style.clipPath='none';
  $('wa').style.visibility=raw<1&&pv?'visible':'hidden';
  SM.forEach(m=>{const u=(m.y+m.v*t)%1,y=1750-u*1500;X.globalAlpha=m.a*Math.sin(Math.PI*u)*4.6;X.save();X.translate(m.x+Math.sin(t*.4+m.p)*60,y);X.rotate(m.p+t*.05);const z=m.s*(1+u);X.drawImage(puff,-z/2,-z/2,z,z);X.restore()});X.globalAlpha=1;
  X.save();X.globalCompositeOperation='lighter';EM.forEach(m=>{const y=1920-((m.y+m.v*t)%1500),a=m.a*Math.min(1,(1920-y)/200)*cl((y-420)/500)*(.6+.4*Math.sin(t*9+m.p));X.fillStyle=`rgba(255,${120+Math.floor(80*Math.abs(Math.sin(m.p)))},40,${a})`;X.beginPath();X.ellipse(m.x+Math.sin(t*1.3+m.p)*m.w,y,m.s*.7,m.s*1.3,0,0,7);X.fill()});X.restore();
  // signs
  let glow=[0,'255,75,43'];const hx=c=>hex(c).join(',');const mps=(e,a,b)=>{const o=1-io(sg(t,b,.2)),on=t>=a-.01&&o>0;e.style.visibility=on?'visible':'hidden';e.style.opacity=o;if(on)e.querySelectorAll('g').forEach((g,j)=>{const l=lit(t-a-j*.13+(a?0:.35));g.style.opacity=.1+.9*l;glow=[Math.max(glow[0],l*o*.8),'255,110,40']})};
  mps($('m0'),0,TL.web-LEAD);mps($('m1'),TL.all-.1,99);
  PID.forEach(q=>{const e=sgn[q],a=TL[q]-.1,b=TL[nextOf(q)]-LEAD,on=t>=a&&t<b+.22;e.style.visibility=on?'visible':'hidden';if(!on)return;const l=lit(t-a),o=1-io(sg(t,b,.2));e.style.opacity=o;[...e.children].forEach((c,j)=>c.style.opacity=.1+.9*lit(t-a-j*.12));e.querySelector('i').style.opacity=ez(sg(t,a+.35,.3));glow=[l*o,hx(N[q][1])]});
  lt.style.background=`radial-gradient(760px 520px at 50% 390px,rgba(${glow[1]},${.42*glow[0]}),rgba(${glow[1]},${.12*glow[0]}) 60%,transparent)`;
  $('st').style.opacity=sg(t,TL.web,.3)*(1-sg(t,TL.all-.3,.2));segs.forEach((g,j)=>{const a=TL[PID[j]],b=TL[nextOf(PID[j])];g.style.width=cl((t-a)/(b-a))*100+'%'});
  ORD.forEach((q,qi)=>{const e=tt[q],a=q==='hook'?0:TL[q]-.04,nx=ORD[qi+1],en=nx?TL[nx]-LEAD:99,on=t>=a&&t<en+.24;e.style.visibility=on?'visible':'hidden';if(!on)return;e.style.opacity=1-io(sg(t,en,.22));
   e.querySelectorAll('.ln span').forEach((s,j)=>{const at=q==='hook'?.02+j*.36:a+.05+j*.24,z=ez(sg(t,at,.26));s.style.opacity=sg(t,at,.1);s.style.transform=`translateY(${34*(1-z)}px) scale(${1.12-.12*z})`});
   const p=e.querySelector('p');if(p){const z=ez(sg(t,a+(q==='all'?.75:.32),.4));p.style.opacity=z;p.style.transform=`translateY(${14*(1-z)}px)`}});
  Object.keys(pl).forEach(q=>{const e=pl[q],a=q==='hook'?1.5:TL[q]+STAMP,nx=q==='hook'?TL.web:TL[nextOf(q)],z=back(sg(t,a,.36)),on=t>=a&&t<nx-LEAD+.24;e.style.visibility=on?'visible':'hidden';e.style.opacity=sg(t,a,.1)*(1-io(sg(t,nx-LEAD,.2)));e.style.transform=`translate(${PY[q][0]-e.offsetWidth/2}px,${PY[q][1]-e.offsetHeight/2}px) scale(${z})`});
  PID.forEach(q=>{const a=TL[q],nx=TL[nextOf(q)],en=nx-LEAD,p=t-a,m=P[q],[bx,bY,bs]=BASE[q];if(p<.1||t>=en+.24){m.at(0,0,1,0,0);return}const z=back(sg(p,.12,.5)),o=io(sg(t,en,.22));m.upd(p,nx-a);m.at(bx,bY+300*(1-z)-40*o,bs,(1-z)*3,sg(p,.12,.14)*(1-o))});
  if(Q.get('cover'))S.querySelectorAll('.tt,.pl,.mp,.sg,#st').forEach(e=>e.style.visibility='hidden');
  w.style.transform=`scale(${1+.08*zo})`;fade.style.opacity=zo;const pj=Math.max(1,Math.min(150,Math.floor((t-TL.ad)*30)+1));
  return Promise.all([setF($('fB'),fr(id,t)),raw<1&&pv?setF($('fA'),fr(pv,t)):0,id==='ad'||pv==='ad'?setF(pf,`sky/pcraw/${String(pj).padStart(4,'0')}.jpg`):0])};
}
