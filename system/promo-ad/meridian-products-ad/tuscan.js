/* ad.html#v=day&bg=tuscan : the day ad in an old stone bakery above the Italian sea (22 Dec 2026).
   One place, one day: the baker's hands at dawn, then the camera lifts to the window. The village and the sky outside go from
   morning to night, and what was baked lands on the wooden table: bread, danishes, cupcakes. Frames and cut-outs: tuscanframes.sh. */
TRADE.bakery={photo:'sky/vloaf/0060.jpg',pos:'50% 50%',tag:'Baked by hand, every morning',svc:['Breads','Danishes','Cupcakes'],search:'bakery near me',ad:['Warm from','the oven','at 7'],cta:'Order ahead',
  leads:[['Office order','40 danishes, Friday',94],['Jo M.','Wedding cupcakes',87],['Sam R.','Bread, every week',71]],draft:'Hi! Yes, we can bake 40 danishes for Friday morning. Berry, almond, or a mix of both?',job:'Baker',
  c:{bg:'#fffaf1',ink:'#3b2417',sub:'#7b6350',acc:'#b04a22',line:'#eddcc4',soft:'#f8eedd'}};
function buildTuscan(){
 const T=TRADE.bakery;TL=timeline('d',3.3,4.3);S.className='v2 tus';
 const TM={web:['8:00','AM'],ad:['12:00','PM'],card:['3:00','PM'],crm:['6:00','PM'],hire:['9:00','PM']};
 const MO={web:'A customer searches.',ad:'They scroll.',card:'You meet a customer.',crm:'Leads come in.',hire:'Applications arrive.'};
 const PL={web:'Your <b>website</b> answers.',ad:'Your <b>video ad</b> stops them.',card:'Your <b>live card</b> plays your ad.',crm:'Your <b>Agent CRM</b> drafts the follow&#8209;ups. You&nbsp;approve.',hire:'Your <b>hiring portal</b> tracks every&nbsp;applicant.'};
 // per scene: first village frame, frames a second, village grade, sky grade, wall grade, food grade, light through the window (colour, strength), candle
 const G={hook:[20,30,'brightness(.86) sepia(.28) saturate(1.2)','brightness(1.1)','brightness(.5) sepia(.25) saturate(1.2)','', 'rgba(255,186,120,.5)',.5,0],
  web:[1,24,'brightness(1.02) saturate(1.45) contrast(1.14) sepia(.1)','brightness(1.14) sepia(.14) saturate(1.15)','brightness(.62) sepia(.42) saturate(1.35)','brightness(1)','rgba(255,232,190,.5)',.5,0],
  ad:[70,24,'brightness(1.12) saturate(1.5) contrast(1.14)','brightness(1.1) saturate(1.1)','brightness(.68) sepia(.36) saturate(1.3)','brightness(1.05)','rgba(255,246,222,.5)',.4,0],
  card:[110,24,'brightness(1.05) saturate(1.5) contrast(1.13) sepia(.14)','brightness(1.08) saturate(1.3)','brightness(.62) sepia(.44) saturate(1.4)','brightness(1.02)','rgba(255,226,170,.55)',.5,0],
  crm:[60,26,'brightness(.86) contrast(1.15) sepia(.42) saturate(2) hue-rotate(-10deg)','brightness(1.05)','brightness(.52) sepia(.6) saturate(1.7)','brightness(.95) sepia(.16) saturate(1.15)','rgba(255,150,70,.55)',.6,.25],
  hire:[186,30,'brightness(.98) saturate(1.3) contrast(1.05)','brightness(1.25)','brightness(.32) sepia(.5) saturate(1.5)','brightness(.84) sepia(.2) saturate(1.15)','rgba(90,120,220,.35)',.35,1],
  all:[120,26,'brightness(1) contrast(1.12) sepia(.26) saturate(1.8) hue-rotate(-8deg)','brightness(1.3) saturate(1.2)','brightness(.6) sepia(.52) saturate(1.6)','brightness(1) sepia(.08) saturate(1.1)','rgba(255,170,100,.55)',.6,.2]};
 const SKYCAP={hook:118,web:150,ad:135,card:170,crm:200,hire:140,all:164},order=['hook',...PID,'all'];
 // what is on the table: scene, picture, centre x, where it stands (y), width, turn, delay, in front of the product?
 const F=[['web','basket',190,1826,480,0,.25,1],['web','loaf',884,1838,400,0,.42,1],['web','crois2',560,1880,330,-3,.58,1],
  ['ad','danish',96,1846,510,0,.2,1],['ad','slice',900,1800,330,0,.4,1],['ad','crois2',930,1896,330,4,.56,1],
  ['card','cup1',92,1764,236,0,.2,1],['card','cup4',990,1764,238,0,.3,1],['card','cup2',262,1862,268,0,.42,1],['card','cup3',822,1862,270,0,.54,1],
  ['crm','oil',118,1760,250,0,.2,1],['crm','crois3',352,1868,360,0,.36,1],['crm','slice',905,1846,360,0,.5,1],
  ['hire','candle',150,1808,176,0,.15,1],['hire','loaves',800,1850,560,0,.34,1],['hire','crois1',402,1868,290,0,.5,1],
  ['all','spread',540,1892,840,0,.45,1]];
 S.innerHTML=`<div id="vw" class="a"><div class="vv" id="v0"><img class="sk"><img class="ln"></div><div class="vv" id="v1"><img class="sk"><img class="ln"></div><div id="moon" class="a"></div><div id="glo" class="a"></div></div>
 <img id="ar" class="a" src="sky/cut/arch.webp"><div id="wsh" class="a"></div><div id="shd" class="a"></div>
 <img id="brd" class="a"><div id="tb" class="a"><img src="sky/cut/table.webp"><i></i></div><div id="beam" class="a"><i></i></div>
 <div id="hk" class="a"><h1>${'What if your business kept working <b>while you&rsquo;re busy?</b>'.replace(/(<b>.*<\/b>)|(\S+)/g,(m,b,w)=>b?b.replace(/<b>(.*)<\/b>/,(x,n)=>n.split(' ').map(q=>`<span><b>${q}</b></span>`).join('')):`<span>${w}</span>`)}</h1></div>
 <div id="tm" class="a"><b></b><i></i></div><div id="mo" class="a"></div><div id="pl" class="a"></div><div id="fin" class="a"><i>Your business keeps working,</i><b>all day long.</b></div>
 <div id="pr" class="a" style="inset:0"></div><div id="fd" class="a" style="inset:0"></div><canvas id="mt" class="a" width="1080" height="1920"></canvas><div id="fade" class="a" style="inset:0;background:#fff;opacity:0"></div>`;
 const pr=$('pr'),P={web:hold(M.site(T,{search:1}),pr),ad:hold(M.ad(T),pr),card:hold(M.card(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 // the products play real film: the loaf on the website, danishes in the ad, cupcakes on the card
 const mov=(box,dir,n,f0=0)=>{const im=el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">');box.style.background='none';box.prepend(im);let sh='';return async p=>{let i=Math.floor(p*30)+f0,m=2*(n-1);i=((i%m)+m)%m;if(i>=n)i=m-i;const u=`sky/${dir}/${String(i+1).padStart(4,'0')}.jpg`;if(sh!==u){sh=u;im.src=u;await im.decode()}}};
 const film={web:mov(P.web.el.querySelector('.hero'),'vloaf',180,20),ad:mov(P.ad.el.querySelector('.im'),'vdan',104,30),card:mov(P.card.el.querySelector('.im'),'vcup',240)};
 const fdr=el(`<div style="position:absolute;inset:0;z-index:4;background:${T.c.bg}">${[0,1].map(i=>`<div style="height:358px;box-sizing:border-box;padding:66px 18px 0"><div style="display:flex;gap:10px;align-items:center"><div style="width:34px;height:34px;border-radius:50%;background:#dcc3a3"></div><div style="width:${130-i*30}px;height:12px;border-radius:6px;background:#dcc3a3"></div></div><div style="margin-top:14px;height:210px;border-radius:16px;background:linear-gradient(135deg,#ead7bd,#dcc3a3)"></div></div>`).join('')}</div>`);P.ad.el.querySelector('.scr').appendChild(fdr);
 const BASE={web:[540,1185,.98],ad:[540,1245,1.0],card:[540,1245,1.0],crm:[540,1200,.98],hire:[540,1200,.98]};
 const SLOT={web:[286,850,.5,-3],crm:[794,850,.5,3],ad:[238,1200,.52,-4],card:[462,1214,.52,3],hire:[796,1166,.48,2]};
 const food=F.map(f=>{const e=el(`<div class="a fo"><u></u><img src="sky/cut/${f[1]}.webp"></div>`);e.style.width=f[4]+'px';$('fd').append(e);return {e,f,im:e.querySelector('img'),u:e.querySelector('u')}});
 const flame=el('<div class="a flm"><i></i><b></b></div>');$('fd').append(flame);
 const setI=async(im,u)=>{if(im.dataset.u===u)return;im.dataset.u=u;im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0');
 const vs=[$('v0'),$('v1')].map(v=>({v,s:v.querySelector('.sk'),l:v.querySelector('.ln')}));
 const view=async(q,id,t)=>{const g=G[id],p=t-Math.max(0,TL[id]-.4);await setI(q.s,`sky/${id}/${pad(cl(Math.floor(p*30)+1,1,SKYCAP[id]))}.jpg`);await setI(q.l,`sky/land/${pad(cl(Math.floor(g[0]+p*g[1]),1,344))}.jpg`);q.l.style.filter=g[2];q.s.style.filter=g[3]};
 const r=rnd(9),mo=[...Array(46)].map(()=>[r()*1080,r()*1920,1.2+r()*3,8+r()*22,r()*6.28,.15+r()*.5]),ctx=$('mt').getContext('2d');
 const hw=[...S.querySelectorAll('#hk h1 span')],hk=$('hk'),tm=$('tm'),tmb=tm.firstElementChild,tmi=tm.lastElementChild,moE=$('mo'),pl=$('pl'),fin=$('fin'),fade=$('fade'),ar=$('ar'),wsh=$('wsh'),beam=$('beam'),tb=$('tb'),brd=$('brd'),vw=$('vw'),glo=$('glo');
 const nums=s=>s.match(/[\d.]+/g).map(Number),flt=(a,b,k)=>{const f=s=>Object.fromEntries((s||'').split(/ (?=[a-z])/).filter(Boolean).map(x=>[x.split('(')[0],parseFloat(x.split('(')[1])])),A=f(a),B=f(b),D={sepia:0,brightness:1,contrast:1,saturate:1};return Object.keys(D).map(n=>`${n}(${mix(A[n]??D[n],B[n]??D[n],k).toFixed(3)})`).join(' ')};
 const rg=(a,b,k)=>{const A=nums(a),B=nums(b);return `rgba(${A.map((v,i)=>i<3?Math.round(mix(v,B[i],k)):mix(v,B[i],k).toFixed(3)).join(',')})`};
 PID.forEach(id=>{cue(TL[id]-.1,'shine',-21);cue(TL[id]+.3,'whoosh',-20)});F.forEach(f=>{if(f[0]!=='all')cue(TL[f[0]]+f[6]+.2,'pop',-23)});cue(TL.web+.2,'type',-23);cue(TL.ad+.95,'hit',-23);cue(TL.card+1.2,'pop',-21);
 cue(TL.crm+.5,'count',-22);cue(TL.crm+1.1,'type',-22);cue(TL.hire-1.05+.16,'pop',-17);cue(TL.hire+1.0,'flip',-21);cue(TL.all,'shine',-17);cue(.1,'riser',-25);cue(TL.web-.5,'whoosh',-19);
 renderFn=async t=>{
  let i=0;order.forEach((id,j)=>{if(t>=TL[id]-.4)i=j});const id=order[i],pv=order[Math.max(0,i-1)],k=i?io(sg(t,TL[id]-.4,.9)):1,A=G[pv],B=G[id],zo=io(sg(t,TL.cut-.1,.55));
  // the camera: on the hands, then up to the window (1 = up)
  const up=io(sg(t,TL.web-.72,1.15)),lift=(1-up)*-1850,drift=1+.0022*t;
  await view(vs[1],id,t);vs[1].v.style.opacity=k;if(i&&k<1){await view(vs[0],pv,t);vs[0].v.style.opacity=1}else vs[0].v.style.opacity=0;
  vw.style.transform=`translateY(${lift*.5}px) scale(${1.0+.003*t})`;
  $('moon').style.opacity=(id==='hire'?k:pv==='hire'?1-k:0)*.95;
  glo.style.background=`radial-gradient(closest-side,${rg(A[6],B[6],k)},rgba(255,220,170,0))`;glo.style.opacity=mix(A[7],B[7],k);
  ar.style.transform=`translateY(${lift}px) scale(${drift})`;ar.style.filter=flt(A[4],B[4],k)+' hue-rotate(-14deg)';
  wsh.style.opacity=mix(A[8],B[8],k)*(.86+.09*Math.sin(t*9)+.05*Math.sin(t*23+1));
  // hands and loaf
  if(up<1){await setI(brd,`sky/bread/${pad(Math.floor(t*30)+1)}.jpg`);brd.style.transform=`translateY(${1850*up}px) scale(${1.01+.012*t})`;brd.style.visibility='visible'}else brd.style.visibility='hidden';
  const tk=ez(sg(t,TL.web-.15,.7));tb.style.transform=`translateY(${560*(1-tk)}px)`;tb.style.filter=flt(A[5],B[5],k)+` brightness(${mix(id==='hire'?1:pv==='hire'?.62:1,id==='hire'?.62:1,k)})`;
  beam.style.opacity=mix(A[7],B[7],k)*(id==='hire'?1-k*.9:pv==='hire'?.1+.9*k:1)*.42*tk;beam.firstElementChild.style.background=`linear-gradient(180deg,${rg(A[6],B[6],k)},rgba(255,230,190,0) 92%)`;
  // food lands on the table, one after another
  const fl={x:0,y:0,o:0};food.forEach(({e,f,im,u},q)=>{const [sc,n,x,y,w,ro,dl]=f,a=TL[sc]+dl-(sc==='web'?0:.12),en=sc==='all'?TL.cut+9:TL[nextOf(sc)];
   if(t<a-.02||t>en+.35){e.style.visibility='hidden';return}e.style.visibility='visible';const d=sg(t,a,.42),o=io(sg(t,en-.22,.42)),fall=1-ez(d),sq=Math.sin(Math.PI*sg(t,a+.2,.3))*.035,side=x<540?-1:1;
   const h=w*(im.naturalHeight/im.naturalWidth);im.style.height=h+'px';
   e.style.height=h+'px';e.style.transform=`translate(${x-w/2+(sc==='all'?0:side*560*o)}px,${y-h+(sc==='all'?0:30*o)+260*zo*0}px)`;im.style.transform=`translateY(${-150*fall}px) rotate(${ro+side*5*fall}deg) scale(${1+sq},${1-sq})`;im.style.opacity=sg(t,a,.16)*(1-zo);u.style.opacity=(1-fall)*(1-o)*(1-zo);
   im.style.filter=flt(A[5],B[5],k);if(n==='candle'){fl.x=x-w*.04+side*560*o;fl.y=y-h-150*fall+6;fl.o=sg(t,a+.32,.3)*(1-o)}});
  flame.style.opacity=fl.o;flame.style.transform=`translate(${fl.x}px,${fl.y}px)`;flame.firstElementChild.style.transform=`rotate(${2.5*Math.sin(t*7)+1.5*Math.sin(t*17)}deg) scale(${1+.04*Math.sin(t*13)},${1+.09*Math.sin(t*11+1)})`;
  // flour in the light
  ctx.clearRect(0,0,1080,1920);const hot=mix(A[7],B[7],k);mo.forEach(([x,y,s,v,ph,o])=>{const Y=((y-t*v)%1920+1920)%1920,X=x+Math.sin(t*.7+ph)*26;ctx.globalAlpha=o*hot*(1-zo)*(.6+.4*Math.sin(t*1.6+ph));ctx.fillStyle='#fff1d6';ctx.beginPath();ctx.arc(X,Y,s,0,7);ctx.fill()});
  // words
  const hook=1-io(sg(t,TL.web-.55,.45));hk.style.opacity=hook;hk.style.transform=`translateY(${120*(1-hook)}px)`;hw.forEach((w,q)=>{const a=ez(sg(t,.12+q*.1,.5));w.style.transform=`translateY(${36*(1-a)}px)`;w.style.opacity=a});
  const cur=PID.reduce((a,q)=>t>=TL[q]?q:a,null),inAll=t>=TL.all;
  if(cur&&!inAll){const st=TL[cur],en=TL[nextOf(cur)],a=ez(sg(t,st,.45)),o=sg(t,en-.25,.25);tmb.textContent=TM[cur][0];tmi.textContent=TM[cur][1];moE.textContent=MO[cur];if(pl.dataset.id!==cur){pl.innerHTML=PL[cur];pl.dataset.id=cur}
   tm.style.opacity=a*(1-o);tm.style.transform=`translateY(${40*(1-a)-20*o}px)`;const a2=ez(sg(t,st+.25,.4));moE.style.opacity=a2*(1-o);moE.style.transform=`translateY(${22*(1-a2)}px)`;const a3=ez(sg(t,st+.7,.45));pl.style.opacity=a3*(1-o);pl.style.transform=`translateY(${22*(1-a3)}px)`}
  else tm.style.opacity=moE.style.opacity=pl.style.opacity=0;
  const fa=ez(sg(t,TL.all+.1,.5));fin.style.opacity=fa*(1-zo);fin.style.transform=`translateY(${44*(1-fa)}px)`;
  for(const q of PID){const j=PID.indexOf(q),m=P[q],st=TL[q],en=TL[nextOf(q)],D=en-st,p=t-st-.3,[bx,by,bs]=BASE[q],tilt=`perspective(1900px) rotateY(${-5+2*Math.sin(t*.9+j)}deg) rotateX(${2+Math.cos(t*.7+j)}deg)`;
   if(t<st+.28||(!inAll&&t>en+.02)){m.at(0,0,1,0,0);continue}if(film[q])await film[q](t-st);
   if(!inAll||t<TL.all+.1+j*.08){if(inAll&&q!=='hire'){m.at(0,0,1,0,0);continue}const a=ez(sg(p,0,.6)),o=io(sg(t,en-.3,.3));
    if(q==='ad'){fdr.style.transform=`translateY(${-720*io(sg(p,.1,.8))}px)`;const sh=Math.max(0,1-(p-.9)/.3)*(p>.9?1:0);m.upd(Math.max(0,p-.75),D);m.at(bx+Math.sin(p*80)*6*sh,by+200*(1-a)+80*o,bs*(.9+.1*a),0,sg(p,0,.25)*(1-o),tilt)}
    else{m.upd(p,D-.3);m.at(bx,by+200*(1-a)+80*o,bs*(.9+.1*a),0,sg(p,0,.25)*(1-o),tilt)}}
   else{const [x,y,s,rr]=SLOT[q],a=back(sg(t,TL.all+.1+j*.08,.5));fdr.style.transform='translateY(-720px)';m.upd(D+3+(t-TL.all),D-.3);m.at(x,y+80*(1-a),s*(.8+.2*a),rr,sg(t,TL.all+.1+j*.08,.2)*(1-zo))}}
  fade.style.opacity=zo};
}
