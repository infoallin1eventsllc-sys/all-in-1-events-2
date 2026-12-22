/* ad.html#v=first&look=bbq : ad 17, barbecue and Southern kitchens (Otis, 22 Dec 2026). Second version, his words: "change the music to Zydeco ... I don't want
   to see the states or naming the states ... fun, family oriented ... Southern hospitality ... the African-American culture. With the food, the cuisine, the
   music, the joy, the love, the rhythm of it all." A hand-stitched quilt: people dancing and cooking on top, a quilt band that two-steps, a stitched cloth
   under it (fan quilting), enamel plates that hop. Scenes change as quilt squares turn over. Everything lands on the beat: BPM and BEATS set the clock.
   Frames: bbqframes.sh. The first version (neon states, blues) is in git history, commit b3dd255. */
TRADE.bbq={photo:'sky/photo.jpg',pos:'50% 55%',tag:'Smoked low and slow',svc:['Brisket','Ribs','Catering'],search:'barbecue near me',ad:['Hot, fresh','crawfish','tonight'],cta:'Order ahead',
  leads:[['Family reunion','Catering for 120',96],['Dan W.','Two racks of ribs',84],['Nia B.','Sunday dinner for 12',73]],draft:'Hi! Yes, we can smoke brisket and ribs for 120 on Saturday. Would you like beans, slaw and cornbread with that?',job:'Line cook',
  c:{bg:'#fff8ec',ink:'#2b1710',sub:'#785f4e',acc:'#c9341c',line:'#ecd9bf',soft:'#f7ead5'}};
function buildBbq(){
 const T=TRADE.bbq,BPM=126,B=60/BPM,BEATS={hook:8,web:8,ad:6,card:8,crm:8,hire:8,all:6},ORD=Object.keys(BEATS),LEAD=.36,CR=Q.get('cover');S.className='bbq';
 TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+(q==='hook'?.2:.12)).toFixed(3),'z_'+q+'.mp3']);t0+=BEATS[q]*B});TL.cut=+t0.toFixed(3);
 const WD={hook:['Come on in,','y&rsquo;all!'],web:['Website'],ad:['Video','ad'],card:['Live','card'],crm:['Agent CRM'],hire:['Hiring portal'],all:['Pull up','a chair.']};
 const SUB={hook:'Food&rsquo;s hot. Music&rsquo;s jumping.',web:'Makes folks hungry.',ad:'They can almost taste it.',card:'Pass it around like a plate.',crm:'It drafts the reply. You say yes.',hire:'Grow the family.',all:'One call. One quote.'};
 const ST={web:'Get a quote',ad:'Get a quote',card:'Get a quote',crm:'Live demo',hire:'Live demo'};
 const RED='#c9301b',GOLD='#f6ab1c',TEAL='#0f7f83',SKY='#9fd3cf',INDIGO='#22306e',GREEN='#3c7a35',BERRY='#a8255c',CREAM='#fff1d8',ORANGE='#ea6a1e';
 // cloth under each scene, its words, its shout colour
 const CL={hook:[RED,CREAM,GOLD],web:[TEAL,CREAM,GOLD],ad:[GOLD,'#7c1a0d',RED],card:[INDIGO,CREAM,GOLD],crm:[GREEN,CREAM,GOLD],hire:[BERRY,CREAM,GOLD],all:[RED,CREAM,GOLD]};
 // second picture in a scene: [folder, the beat it comes in on]
 const TWO={hook:['hook2',4],web:['web2',4],crm:['crm2',4]},LEN={hook:90,hook2:80,web:90,web2:80,ad:110,card:135,crm:90,crm2:80,hire:125,all:150};
 const PLT={hook:[[178,1640,300,1],[540,1700,340,3],[902,1640,300,5]],web:[[60,1800,230,4],[1020,1800,230,2]],ad:[[70,1770,250,1],[395,1790,220,5]],card:[[1010,1780,250,2],[690,1800,220,3]],crm:[[60,1800,230,3],[1020,1800,230,5]],hire:[[60,1800,230,6],[1020,1800,230,4]],all:[[60,1660,250,4],[300,1740,260,3],[560,1700,280,1],[820,1745,260,2],[1040,1655,250,5]]};
 // fan quilting, the stitch many church quilts are finished with
 const fan=(c)=>{let d='';for(let y=0;y<12;y++)for(let x=-1;x<9;x++)for(let r=1;r<6;r++)d+=`<path d="M${x*150+(y%2)*75} ${y*92-r*26+120}a${r*26} ${r*26} 0 0 1 ${r*26} ${r*26}"/>`;return `<svg class="a fan" width="1080" height="1060" viewBox="0 0 1080 1060"><g fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round">${d}</g></svg>`};
 S.innerHTML=ORD.map(q=>`<div class="a zs" data-id="${q}" style="--w:${CL[q][1]};--k:${CL[q][2]};background:${CL[q][0]}">${fan(CL[q][0]===GOLD?'rgba(124,26,13,.2)':'rgba(255,241,216,.17)')}<div class="a zf"><img class="f1">${TWO[q]?'<img class="f2">':''}</div>
  ${PLT[q].map(p=>`<div class="a zp" style="width:${p[2]}px;height:${p[2]}px;left:${p[0]-p[2]/2}px;top:${p[1]-p[2]/2}px"><img src="sky/p${p[3]}.jpg"></div>`).join('')}<canvas class="a zb" width="1240" height="190"></canvas>
  <div class="a tt">${WD[q].map(l=>`<div class="ln"><span>${l}</span></div>`).join('')}<p>${SUB[q]}</p></div><div class="a pr"></div>${ST[q]?`<div class="a pl">${ST[q]}</div>`:''}</div>`).join('')+`<canvas id="cv" class="a" width="1080" height="1920"></canvas><div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const sc={};S.querySelectorAll('.zs').forEach(e=>{const g=s=>e.querySelector(s);sc[e.dataset.id]={e,f1:g('.f1'),f2:g('.f2'),tt:g('.tt'),ln:[...e.querySelectorAll('.ln span')],p:g('.tt p'),pr:g('.pr'),pl:g('.pl'),pt:[...e.querySelectorAll('.zp')],bd:g('.zb').getContext('2d')}});
 if(CR)S.querySelectorAll('.zs').forEach(e=>{const f=e.querySelector('.zf');f.style.cssText='top:770px;height:1150px';f.querySelectorAll('img').forEach(i=>i.style.cssText='height:1150px;object-fit:cover;object-position:62% 50%');e.querySelector('.zb').style.top='690px';e.querySelector('.fan').style.top='0'});   // the cover: the dancers below, room for the name plate above
 const X=$('cv').getContext('2d'),fade=$('fade');
 // words: panels sit under a centred word, phones sit beside a two-line one
 const TP={hook:['c',1052,0],web:['c',1022,0],ad:['l',1040,70],card:['r',1040,70],crm:['c',1022,0],hire:['c',1022,0],all:['c',1052,0]};
 ORD.forEach(q=>{const [al,y]=TP[q],o=sc[q].tt,W=al==='c'?1080:620;o.style.cssText+=`;top:${y}px;width:${W}px;left:${al==='c'?0:al==='l'?20:440}px;text-align:center`;sc[q].ln.forEach(s=>{s.style.fontSize='100px';s.style.fontSize=Math.min(q==='hook'||q==='all'?178:al==='c'?164:190,(al==='c'?960:520)/s.getBoundingClientRect().width*100)+'px'})});
 const P={web:hold(M.site(T),sc.web.pr),crm:hold(M.crm(T),sc.crm.pr),hire:hold(M.hire(T),sc.hire.pr),ad:hold(M.ad(T),sc.ad.pr),card:hold(M.card(T),sc.card.pr)};
 const w0=P.web.el;w0.querySelector('.book').textContent='Order online';w0.querySelectorAll('.svc small').forEach(e=>e.textContent='See photos and order');w0.querySelector('.hours em').textContent='11 to 9';
 P.card.el.querySelectorAll('.bts span')[1].textContent='Order';P.card.el.querySelector('.im').style.background='url(sky/catfish.jpg) 50% 50%/cover';
 const pf=el('<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">');P.ad.el.querySelector('.im').appendChild(pf);
 const BASE={web:[540,1532,.86],crm:[540,1532,.86],hire:[540,1532,.86],ad:[820,1330,1.02],card:[262,1330,1.02]},PY={web:[540,1796],crm:[540,1796],hire:[540,1796],ad:[330,1540],card:[750,1540]};
 // ---- quilt squares, sewn once and reused ----
 const r=rnd(1865),PAL=[RED,GOLD,TEAL,INDIGO,GREEN,CREAM,ORANGE,BERRY,SKY],pick=(...n)=>{let c;do c=PAL[Math.floor(r()*PAL.length)];while(n.includes(c));return c},SQ=[];
 for(let k=0;k<18;k++){const c=document.createElement('canvas');c.width=c.height=216;const g=c.getContext('2d'),R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},Tq=(f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.fill()};const a=pick(),b=pick(a),d=pick(a,b);R(0,0,216,216,a);
  const ty=k%6;if(ty===0){let i=0,x0=0,y0=0,x1=216,y1=216;while(x1-x0>50){const w=22+r()*8,f=[b,d,CREAM,a][Math.floor(i/1)%4];if(i%4===0){R(x0,y0,x1-x0,w,f);y0+=w}else if(i%4===1){R(x1-w,y0,w,y1-y0,f);x1-=w}else if(i%4===2){R(x0,y1-w,x1-x0,w,f);y1-=w}else{R(x0,y0,w,y1-y0,f);x0+=w}i++}R(x0,y0,x1-x0,y1-y0,RED)}   // log cabin, its red centre the hearth
  else if(ty===1){for(let y=0;y<4;y++)for(let x=0;x<2;x++){const X0=x*108,Y0=y*54;R(X0,Y0,108,54,x+y&1?b:d);Tq(CREAM,[X0,Y0+54],[X0+54,Y0],[X0+108,Y0+54])}}   // flying geese
  else if(ty===2){let x=0;while(x<216){const w=16+r()*30;R(x,0,w+1,216,pick());x+=w}}   // string piecing
  else if(ty===3){for(let y=0;y<3;y++)for(let x=0;x<3;x++)R(x*72,y*72,72,72,(x+y)&1?b:d)}   // nine patch
  else if(ty===4){R(0,0,216,216,CREAM);[[0,0],[1,0],[1,1],[0,1]].forEach(([x,y],i)=>{const cx=108,cy=108,f=i&1?b:d,q=x*216,s=y*216;Tq(f,[cx,cy],[q,s],[x?216:0,108]);Tq(i&1?d:b,[cx,cy],[q,s],[108,y?216:0])})}   // pinwheel
  else{R(0,0,216,216,b);Tq(d,[108,8],[208,108],[108,208],[8,108]);Tq(CREAM,[108,50],[166,108],[108,166],[50,108])}
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${r()>.5?'255,255,255':'0,0,0'},${.03+.05*r()})`;const h=r()>.5;g.fillRect(r()*216,r()*216,h?8+r()*18:1,h?1:8+r()*18)}   // weave
  g.strokeStyle='rgba(255,246,228,.85)';g.lineWidth=2.6;g.setLineDash([9,7]);g.strokeRect(9,9,198,198);g.setLineDash([]);const e=g.createLinearGradient(0,0,0,216);e.addColorStop(0,'rgba(255,255,255,.16)');e.addColorStop(.12,'rgba(255,255,255,0)');e.addColorStop(.88,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(40,10,0,.28)');g.fillStyle=e;g.fillRect(0,0,216,216);SQ.push(c)}
 const COL=5,ROW=9,CW=216,CH=214;
 const beat=t=>t/B,hop=(t,off=0)=>Math.abs(Math.sin(Math.PI*(beat(t)+off)/1)),sway=t=>Math.sin(Math.PI*beat(t)),kick=t=>Math.exp(-5.5*(beat(t)%1));
 cue(.02,'pop',-22);cue(B*2,'hit',-20);ORD.slice(1).forEach(q=>{cue(TL[q]-LEAD,'flip',-19);cue(TL[q]-LEAD+.12,'flip',-22);cue(TL[q]+.02,'pop',-20);if(ST[q])cue(TL[q]+3*B,'pop',-20)});cue(TL.crm+1.0,'type',-25);cue(TL.cut-.7,'riser',-24);
 let shown=new Map();const setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()};
 const file=(n,f)=>`sky/${n}/${String(Math.max(1,Math.min(LEN[n],Math.floor(f)+1))).padStart(4,'0')}.jpg`;
 // the band: quilt squares sewn in a row, sliding a little, every other one up on every other beat
 const band=(g,t)=>{g.clearRect(0,0,1240,190);const n=11,w=124,sl=(beat(t)*14)%w;for(let j=-1;j<n;j++){const id=j-Math.floor(beat(t)*14/w),up=((id%2)+2)%2,h=26*Math.max(0,Math.sin(Math.PI*(beat(t)+up)))*1,x=j*w+sl,y=46-h;g.save();g.shadowColor='rgba(30,8,0,.45)';g.shadowBlur=14;g.shadowOffsetY=9;g.translate(x+w/2,y+w/2);g.rotate((up?1:-1)*.05*sway(t));g.drawImage(SQ[((id*7)%18+18)%18],-w/2,-w/2,w,w);g.restore()}};
 renderFn=t=>{const jobs=[],zo=io(sg(t,TL.cut-.1,.5)),i=ORD.reduce((a,q,j)=>t>=TL[q]-LEAD&&j?j:a,0),id=ORD[i],pv=ORD[i-1],p0=i?t-(TL[id]-LEAD):9,TD=.72,moving=p0<TD&&i>0;X.clearRect(0,0,1080,1920);
  // squares turning over: out of the corner, each one flips up to its patch, holds a breath, flips away
  let open='';if(moving)for(let y=0;y<ROW;y++)for(let x=0;x<COL;x++){const cx=i&1?x:COL-1-x,d=(cx+y)*.021,u=(p0-d)/.4;if(u>=.5)open+=`M${x*CW} ${y*CH}h${CW}v${CH}h-${CW}z`;if(u<=0||u>=1)continue;const s=u<.34?back(u/.34):u<.62?1:1-ez((u-.62)/.38),v=Math.max(.001,Math.min(1.06,s));X.save();X.translate(x*CW+CW/2,y*CH+CH/2);X.shadowColor='rgba(20,5,0,.5)';X.shadowBlur=20;X.scale((x+y)&1?v:1.01,(x+y)&1?1.01:v);X.drawImage(SQ[(x*5+y*7+i*3)%18],-CW/2-1,-CH/2-1,CW+2,CH+2);X.restore()}
  ORD.forEach(q=>{const o=sc[q],on=q===id||(moving&&q===pv);o.e.style.visibility=on?'visible':'hidden';o.e.style.zIndex=q===id?2:1;o.e.style.clipPath=q===id&&moving?`path('${open||'M0 0'}')`:'none';if(!on)return;
   const a=TL[q],p=t-a,st=Math.max(0,a-LEAD),two=TWO[q],cutT=two?a+two[1]*B:1e9,s2=t>=cutT,punch=s2?t-cutT:p+LEAD,z=1.03+.018*kick(t)+.07*Math.exp(-7*Math.max(0,punch))+.02*sg(t,st,4);
   jobs.push(setF(o.f1,file(q,(t-st)*30)));if(two){o.f2.style.visibility=s2&&on?'inherit':'hidden';jobs.push(setF(o.f2,file(two[0],(t-cutT)*30)))}
   o.f1.style.transform=`scale(${z})`;if(o.f2)o.f2.style.transform=`scale(${z})`;band(o.bd,t);
   o.ln.forEach((s,j)=>{const k=back(sg(p,j*B*(q==='hook'?2:1)*.5+(i?.0:.02),.34));s.style.opacity=CR?0:sg(p,j*B*(q==='hook'?2:1)*.5,.08);s.style.transform=`translateY(${46*(1-k)-9*hop(t,j*.5)}px) rotate(${(j&1?-1:1)*1.5*sway(t)}deg) scale(${.7+.3*k})`});
   const kp=ez(sg(p,B*(q==='hook'||q==='all'?2:1.2),.3));o.p.style.opacity=CR?0:kp;o.p.style.transform=`translateY(${18*(1-kp)}px)`;
   o.pt.forEach((e,j)=>{const k=back(sg(p,.08+j*B*.5,.42)),h=hop(t,j*.5);e.style.opacity=CR?0:sg(p,.05+j*B*.5,.08);e.style.transform=`translateY(${240*(1-k)-34*h}px) rotate(${(j&1?-1:1)*(7*sway(t)+2)}deg) scale(${1+.03*(1-h)},${1-.03*(1-h)})`});
   if(o.pl){const k=back(sg(p,3*B,.36));o.pl.style.opacity=sg(p,3*B,.1);o.pl.style.transform=`translate(${PY[q][0]-o.pl.offsetWidth/2}px,${PY[q][1]-o.pl.offsetHeight/2}px) scale(${k*(1+.05*kick(t))}) rotate(${-1.6*sway(t)}deg)`}
   const m=P[q];if(m){const [bx,by,bs]=BASE[q],k=back(sg(p,.06,.5));m.upd(Math.max(0,p),BEATS[q]*B);m.at(bx,by+260*(1-k)-7*hop(t),bs,(q==='ad'?3:q==='card'?-3:0)+.5*sway(t)+(1-k)*4,sg(p,.04,.12))}});
  jobs.push(setF(pf,`sky/phone/${String(Math.max(1,Math.min(120,Math.floor((t-TL.ad)*30)+1))).padStart(4,'0')}.jpg`));
  S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
