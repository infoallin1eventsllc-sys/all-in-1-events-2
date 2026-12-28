/* The arena show: ad.html#v=lineup&bg=arena (ad 11 from 28 Dec 2026). Otis: "I do like the concept on ad 11, but I want to update it and make it more dynamic,
   more of a spectacle." The light show idea stays (one colour per product, lights that lock on it); the small stage becomes a night stadium with a camera that flies.
   Everything stands in one 3D world (x right, y up, z away; metres) drawn on canvas; the product screens hang in it. Real parts, from arenaframes.sh (SKY=<out>):
   the crowd's hands and phones, the flames, the fireworks. Each product has its own showstopper:
   website = the wall flips over tile by tile, flames;  video ad = the phone drops in spinning, lasers;  live card = rises out of the stage in a ring of gold sparks;
   Agent CRM = drones in the sky draw a check mark when you approve;  hiring = follow spots over the crowd, streamers when someone is hired;  all five = fireworks.
   No strobe: one soft flash at the drop, everything else swells. &cover=1 leaves the words out for the cover still. */
function buildArena(){
 const T=TRADE[Q.get('trade')]||TRADE.remodel,COVER=Q.get('cover'),PI=Math.PI,W=1080,H=1920,BPM=128,r=rnd(29);
 TL=timeline('l',3.1,3.3);S.className='ar';S.style.width=W+'px';S.style.height=H+'px';
 const COL={hook:[96,132,255],web:[64,140,255],ad:[255,62,160],card:[255,176,52],crm:[40,226,168],hire:[156,104,255],all:[255,196,96]},LT={web:'#8fc0ff',ad:'#ff94cf',card:'#ffd27a',crm:'#74f2cf',hire:'#c9b0ff',all:'#ffd88a',hook:'#ffffff'};
 const ALL=[COL.web,COL.ad,COL.card,COL.crm,COL.hire,[60,214,255]],ORD=['hook',...PID,'all'];
 const TT={web:['Websites',230],ad:['Video ads',230],card:['Live digital cards',134],crm:['Agent CRM',220],hire:['Hiring portal',180],all:['One studio',226]};
 const CAP={web:'Your <b>number</b> on every screen.',ad:'Sized for <b>every feed</b>.',card:'Your <b>ad plays</b> right on it.',crm:'Agents do the busywork. <b>You approve.</b>',hire:'<b>Every applicant</b>, every step.',all:'<b>Everywhere</b> your customers are.'};
 const led=(s,fs,c)=>`<div class="led" style="font-size:${fs}px;color:${c}"><i>${s}</i><b>${s}</b></div>`;
 S.innerHTML=`<canvas id="g0" class="a" width="${W}" height="${H}"></canvas><div id="pr" class="a" style="inset:0"></div>
 <canvas id="g1" class="a" width="${W}" height="${H}" style="mix-blend-mode:screen"></canvas><canvas id="g2" class="a" width="${W}" height="${H}"></canvas>
 <img id="cw" class="a"><div id="hz" class="a"></div><canvas id="g3" class="a" width="${W}" height="${H}" style="mix-blend-mode:screen"></canvas>
 <div id="fl" class="a"></div><div id="hk" class="a">${led('Running a',250,'#fff')}${led('business?',250,'#fff')}<p>Here&rsquo;s everything it needs to <b>get found</b>.</p></div>
 <div id="sg" class="a"><div class="lamps">${PID.map(()=>'<u></u>').join('')}</div>${[...PID,'all'].map(id=>`<div class="tt" data-id="${id}">${led(TT[id][0],TT[id][1],LT[id])}<p style="--k:${LT[id]}">${CAP[id]}</p></div>`).join('')}</div>
 `;
 const g0=$('g0').getContext('2d'),g1=$('g1').getContext('2d'),g2=$('g2').getContext('2d'),g3=$('g3').getContext('2d'),pr=$('pr'),cw=$('cw'),hz=$('hz'),sgn=$('sg'),fl=$('fl');
 const small=document.createElement('canvas');small.width=180;small.height=320;const gs=small.getContext('2d');
 const rgb=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,mc=(a,b,k)=>[0,1,2].map(i=>mix(a[i],b[i],k)),mv=mc,sm=x=>{x=cl(x);return x*x*(3-2*x)};

 /* ---- camera ---- */
 const cam={c:[0,0,0],sy:0,cy:1,sp:0,cp:1,f:1250,sr:0,cr:1};
 function aim(c,tg,roll,f){const dx=tg[0]-c[0],dy=tg[1]-c[1],dz=tg[2]-c[2],y=Math.atan2(dx,dz),p=Math.atan2(dy,Math.hypot(dx,dz));Object.assign(cam,{c,sy:Math.sin(y),cy:Math.cos(y),sp:Math.sin(p),cp:Math.cos(p),f,sr:Math.sin(roll),cr:Math.cos(roll),roll,yaw:y})}
 function cs(P){const dx=P[0]-cam.c[0],dy=P[1]-cam.c[1],dz=P[2]-cam.c[2],x=dx*cam.cy-dz*cam.sy,z=dx*cam.sy+dz*cam.cy;return[x,dy*cam.cp-z*cam.sp,dy*cam.sp+z*cam.cp]}
 function sc(v){const k=cam.f/v[2],x=v[0]*k,y=-v[1]*k;return[540+x*cam.cr-y*cam.sr,960+x*cam.sr+y*cam.cr,k]}
 const pj=P=>{const v=cs(P);return v[2]>.6?sc(v):null};
 const POSE={   // where the camera stands and looks, p seconds into the scene
  hook:p=>({c:[mix(-9,-3,ez(p/4)),mix(9.5,6.2,sm(p/3.6)),mix(-74,-57,sm(p/3.8))],a:[0,mix(15.5,13.5,sm(p/3)),4]}),
  web:p=>({c:[mix(6.5,1.5,ez(p/3.2)),3.2,mix(-17.5,-19.6,ez(p/3))],a:[0,8.3,3]}),
  ad:p=>({c:[mix(-7.5,-2.2,ez(p/3.2)),2.6,mix(-16.5,-19,ez(p/3))],a:[0,8.3,3]}),
  card:p=>({c:[5.5*Math.cos(.35+p*.5),mix(2.2,4.4,sm(p/3.7)),-18.4+1.2*Math.sin(p*.5)],a:[0,8.2,3]}),
  crm:p=>({c:[mix(-3.5,1.6,sm(p/4)),2.4,mix(-22,-20,sm(p/4))],a:[0,mix(12.6,11.2,sm(p/1.4)),3]}),
  hire:p=>({c:[mix(5,-2.4,ez(p/4.4)),3.6,mix(-17.4,-19.6,ez(p/2))],a:[0,8.3,3]}),
  all:p=>({c:[mix(3,0,ez(p/2)),mix(5,12,ez(p/1.6)),mix(-24,-47,ez(p/1.9))],a:[0,mix(9,14.5,ez(p/1.6)),4]})};
 const LEAD=id=>id==='web'?1.0:.3,DUR=id=>id==='web'?1.08:id==='all'?.8:.62;
 function where(t){let i=0;for(let j=1;j<7;j++)if(t>=TL[ORD[j]]-LEAD(ORD[j]))i=j;const id=ORD[i],pv=ORD[i-1],s=i?TL[id]-LEAD(id):0,k=i?io((t-s)/DUR(id)):1;return{i,id,pv,k,raw:i?cl((t-s)/DUR(id)):1}}
 function setCam(t,q){const at=id=>POSE[id](Math.max(0,t-(id==='hook'?0:TL[id]-LEAD(id)))),A=at(q.id);let c=A.c,a=A.a,ro=0;if(q.k<1){const B=at(q.pv);c=mv(B.c,A.c,q.k);a=mv(B.a,A.a,q.k);ro=Math.sin(PI*q.raw)*(q.i%2?.09:-.09)*(q.id==='web'?.4:1)}
  const b=(t*BPM/60)%1,bump=t>TL.web?.010*Math.exp(-5*b):0;c=[c[0]+.10*Math.sin(t*1.3),c[1]+.07*Math.sin(t*1.7+1),c[2]];aim(c,a,ro+.006*Math.sin(t*.9),1250*(1+bump)*(1+.16*Math.sin(PI*q.raw)*(q.k<1?-1:0)))}

 /* ---- the world ---- */
 const stars=[...Array(150)].map(()=>[(r()-.5)*400,30+r()*230,180,.3+r()*.7,r()*6]);
 const bowl=[];for(let i=0;i<3400;i++){const th=r()*2*PI,row=Math.floor(r()*30);bowl.push([Math.sin(th)*(62+row*1.25),4+row*1.05,-32+Math.cos(th)*(78+row*1.25),r(),r()*20])}
 const rim=[...Array(64)].map((_,i)=>{const th=i/64*2*PI;return[Math.sin(th)*102,38.5,-32+Math.cos(th)*118]});
 const RIG=[...Array(14)].map((_,i)=>[-13+i*2,23.5,-1]),FLR=[...Array(12)].map((_,i)=>[-11+i*2,1.7,7.5]);
 const lis=[...Array(14)].map(()=>[r()*6,r()*6,.7+r()*.7,.8+r()*.8]);
 function target(id,i,t){const x=RIG[i][0];switch(id){
  case'hook':return[x*1.5+11*Math.sin(t*1.05+i*.75),0,-40+16*Math.cos(t*.9+i*1.3)];
  case'web':return[x*2.5+4*Math.sin(t*2+i*.4),0,-15];
  case'ad':return[-x*1.7+7*Math.sin(t*2.2),0,-13+3*Math.sin(t*1.7+i)];
  case'card':return[2.2*Math.cos(t*1.8+i*PI/7),2,1+2.2*Math.sin(t*1.8+i*PI/7)];
  case'crm':return[x*3.2+3*Math.sin(t*1.2+i*.5),0,-9];
  case'hire':{const k=i%3;return[(k-1)*6+3.4*Math.sin(t*1.25+k*2.1),1.6,-7.5-1.6*Math.cos(t*1.0+k*1.7)]}
  default:return[x*1.4+15*Math.sin(t*1.5*lis[i][2]+lis[i][0]),0,-22+16*Math.cos(t*1.3*lis[i][3]+lis[i][1])]}}
 function beam(g,A,B,w0,w1,c,al){let a=cs(A),b=cs(B);if(a[2]<1&&b[2]<1)return;const cut=(p,q)=>{const k=(1-p[2])/(q[2]-p[2]);return mv(p,q,k)};if(a[2]<1)a=cut(a,b);if(b[2]<1)b=cut(b,a);
  const p=sc(a),q=sc(b),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,wa=w0*p[2],wb=Math.min(420,w1*q[2]);
  for(const[m,k]of[[1,.34],[.46,.5],[.13,.6]]){const G=g.createLinearGradient(p[0],p[1],q[0],q[1]),cc=m<.2?mc(c,[255,255,255],.65):c;G.addColorStop(0,rgb(cc,al*k));G.addColorStop(.3,rgb(cc,al*k*.42));G.addColorStop(1,rgb(cc,0));g.fillStyle=G;g.beginPath();g.moveTo(p[0]+nx*wa*m,p[1]+ny*wa*m);g.lineTo(q[0]+nx*wb*m,q[1]+ny*wb*m);g.lineTo(q[0]-nx*wb*m,q[1]-ny*wb*m);g.lineTo(p[0]-nx*wa*m,p[1]-ny*wa*m);g.fill()}}
 const glows={};function glow(g,x,y,R,c,al){if(al<=.004||R<.6)return;const key=c.map(v=>v>>3).join();let s=glows[key];if(!s){s=glows[key]=document.createElement('canvas');s.width=s.height=128;const q=s.getContext('2d'),G=q.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.12,rgb(mc(c,[255,255,255],.55),.9));G.addColorStop(.35,rgb(c,.34));G.addColorStop(1,rgb(c,0));q.fillStyle=G;q.fillRect(0,0,128,128)}
  g.globalAlpha=Math.min(1,al);g.drawImage(s,x-R,y-R,2*R,2*R);g.globalAlpha=1}
 const line=(g,ps,close)=>{let on=0;g.beginPath();for(const P of ps){const p=pj(P);if(!p){on=0;continue}on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=1}if(close)g.closePath()};
 const neon=(g,ps,c,al,w)=>{const m=pj(ps[ps.length>>1])||pj(ps[0]);if(!m)return;const k=Math.max(1,w*m[2]);for(const[a,b]of[[5,.10],[2.2,.24],[1,.9]]){g.strokeStyle=a===1?rgb(mc(c,[255,255,255],.55),al*b):rgb(c,al*b);g.lineWidth=k*a;line(g,ps);g.stroke()}};
 // people: dark cut-outs with a thin edge of light, six poses
 const ppl={};function person(v,c){const key=v+c.map(x=>x>>4).join();if(ppl[key])return ppl[key];const s=ppl[key]=document.createElement('canvas');s.width=270;s.height=450;const q=s.getContext('2d');q.scale(3,3);
  const body=()=>{q.beginPath();q.ellipse(45,66,11,14,0,0,7);q.fill();q.beginPath();q.moveTo(18,150);q.lineTo(20,104);q.quadraticCurveTo(22,88,38,84);q.lineTo(52,84);q.quadraticCurveTo(68,88,70,104);q.lineTo(72,150);q.fill();q.lineWidth=9;q.lineCap='round';q.lineJoin='round';const L=(a)=>{q.beginPath();q.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)q.lineTo(a[i],a[i+1]);q.stroke();const n=a.length,x=a[n-2],y=a[n-1];q.beginPath();q.ellipse(x,y-3,5.6,7.4,0,0,7);q.fill();q.save();q.lineWidth=3;for(const f of[-5,-1.7,1.7,5]){q.beginPath();q.moveTo(x+f*.7,y-6);q.lineTo(x+f*1.25,y-15+Math.abs(f)*.5);q.stroke()}q.restore()};
   if(v===1||v===4)L([24,98,14,62,22,26]);if(v===2||v===4)L([66,98,78,64,70,24]);if(v===3)L([66,98,76,70,62,42]);if(v===5){L([24,98,20,60,38,34]);L([66,98,72,60,52,34])}};
  q.save();q.translate(0,-1.9);q.filter='blur(3px)';q.fillStyle=q.strokeStyle=rgb(c,.62);body();q.restore();q.fillStyle=q.strokeStyle='#05060d';body();q.globalCompositeOperation='destination-out';const f=q.createLinearGradient(0,108,0,149);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');q.fillStyle=f;q.fillRect(0,108,90,42);return s} // the body fades out below the chest: no flat bottoms
 const crowd=[];for(let z=-6;z>-102;z-=1.25)for(let x=-27+r()*.8;x<27;x+=.82+r()*.3){if(Math.abs(x)<2.1&&z>-15)continue;crowd.push([x,z+r()*.7,[0,1,2,3,4,5][Math.floor(r()*6)],r(),r()*6,1.62+r()*.22])}crowd.sort((a,b)=>b[1]-a[1]);
 function people(g,t,c,phones,al){for(const m of crowd){const P=[m[0],0,m[1]],v=cs(P);if(v[2]<2.6||v[2]>110)continue;const p=sc(v),h=m[5]*1.5*p[2],w=h*.6;if(p[0]<-w||p[0]>W+w)continue;const hop=t>TL.web?.10*Math.abs(Math.sin(t*BPM/60*PI+m[4]*.25))*p[2]:0;
   if(h>7){g.globalAlpha=Math.min(1,al*(1.15-v[2]/140));g.drawImage(person(m[2],c),p[0]-w/2,p[1]-h-hop,w,h);g.globalAlpha=1}
   if(m[3]<phones){g.globalCompositeOperation='lighter';const sw=.22*Math.sin(t*1.5+m[0]*.12)*p[2],tw=.55+.45*Math.sin(t*2.3+m[4]*3);glow(g,p[0]+sw,p[1]-h*1.02,Math.max(2.4,.30*p[2]),[205,222,255],.9*tw);g.globalCompositeOperation='source-over'}}}
 // fireworks and flames are real pictures, loaded one frame at a time
 const slot={};async function pic(k,u){const s=slot[k]||(slot[k]={im:new Image(),u:''});if(s.u!==u){s.u=u;s.im.src=u;await s.im.decode().catch(()=>{})}return s.im}
 const pad=n=>String(n).padStart(4,'0');
 const BUR=[[TL.web+.05,205,640,520,190],[TL.web+.35,905,560,440,0]];[[.05,220,760,620,200],[.2,860,640,700,0],[.5,520,560,560,280],[.8,150,520,520,95],[1.0,930,900,560,320],[1.35,360,700,680,150],[1.65,800,520,620,215],[2.0,200,900,560,0],[2.3,640,620,760,265],[2.65,920,760,560,60]].forEach(b=>BUR.push([TL.all+b[0],...b.slice(1)]));
 const FLM=[];const fire=(t,l,hh)=>[[-7,0],[7,1]].forEach(([x,v])=>FLM.push([t,l,x,v,hh]));fire(TL.web-.02,.8,12);[-3.1,3.1].forEach((x,i)=>FLM.push([TL.web+.02,.62,x,1-i,10]));fire(TL.web+1.42,.75,10);fire(TL.ad+.02,.7,8);fire(TL.hire+.02,.7,8);fire(TL.all+.02,.9,10);fire(TL.all+1.5,.9,10);[-11,11].forEach((x,i)=>{FLM.push([TL.all+.3,.9,x,i,9]);FLM.push([TL.all+1.9,.9,x,1-i,9])});
 const tmp=document.createElement('canvas');tmp.width=300;tmp.height=704;const gt=tmp.getContext('2d');
 async function flames(g,t){for(let j=0;j<FLM.length;j++){const[a,l,x,v,hh]=FLM[j],p=t-a;if(p<0||p>l+.35)continue;const b=pj([x,1.7,-1.6]);if(!b)continue;const im=await pic('f'+j,`sky/flame${v}/${pad(1+Math.floor(p*30+j*7)%75)}.jpg`),up=ez(p/.16),dn=1-sm((p-l)/.35),h=hh*b[2]*up*(.55+.45*dn),w=3.6*b[2]*(1.05-.2*dn);
   gt.globalCompositeOperation='source-over';gt.drawImage(im,0,0);gt.globalCompositeOperation='multiply';const G=gt.createLinearGradient(0,0,300,0);G.addColorStop(0,'#000');G.addColorStop(.3,'#fff');G.addColorStop(.7,'#fff');G.addColorStop(1,'#000');gt.fillStyle=G;gt.fillRect(0,0,300,704);const G2=gt.createLinearGradient(0,470,0,700);G2.addColorStop(0,'#fff');G2.addColorStop(1,'#000');gt.fillStyle=G2;gt.fillRect(0,470,300,234); // no hard edge where the flame starts

   g.globalAlpha=dn;g.globalCompositeOperation='lighter';g.drawImage(tmp,b[0]-w/2,b[1]-h,w,h);g.globalAlpha=.5*dn;g.drawImage(tmp,b[0]-w*.32,b[1]-h*.8,w*.64,h*.8);g.globalAlpha=1;glow(g,b[0],b[1]-h*.3,4.6*b[2],[255,140,40],.5*dn)}}
 async function bursts(g,t){for(let j=0;j<BUR.length;j++){const[a,x,y,s,hue]=BUR[j],n=Math.floor((t-a)*30)+1;if(n<1||n>70)continue;const im=await pic('b'+j,`sky/burst/${pad(n+6)}.jpg`);g.globalCompositeOperation='lighter';g.filter=hue?`hue-rotate(${hue}deg) saturate(1.5) brightness(1.5)`:'brightness(1.35)';g.drawImage(im,x-s/2,y-s/2,s,s);g.filter='none'}}
 const portal=(z,w,h)=>[[-w,1.5,z],[-w,h-3,z],[-w+2.6,h,z],[w-2.6,h,z],[w,h-3,z],[w,1.5,z]];
 // gold sparks: fountains along the lip of the stage
 const FNT=[-8.6,-6.2,-3.9,3.9,6.2,8.6];
 function sparks(g,t,a,l,c){const p=t-a;if(p<0||p>l+1)return;const q=rnd(77);g.lineCap='round';for(const fx of FNT)for(let i=0;i<74;i++){const u=q(),v=q(),w=q(),life=.55+.4*w,ph=u*life,n=Math.floor((p-ph)/life),age=(p-ph)-n*life;if(p<ph||n*life+ph>l)continue;const vx=(v-.5)*3.0,vy=10.5+w*3.6,X=fx+vx*age,Y=1.7+vy*age-9.5*age*age,A=pj([X,Y,-1.4]),B=pj([X-vx*.035,Y-(vy-19*age)*.035,-1.4]);if(!A||!B||Y<1.6)continue;const f=1-age/life;g.strokeStyle=rgb(mc(c,[255,255,255],.35+.5*f),.95*f);g.lineWidth=Math.max(1.3,.055*A[2]);g.beginPath();g.moveTo(B[0],B[1]);g.lineTo(A[0],A[1]);g.stroke()}
  for(const fx of FNT){const b=pj([fx,2.6,-1.4]);if(b)glow(g,b[0],b[1],2.2*b[2],c,.42*cl(p*6)*(1-sm((p-l)/.6)))}}
 function lasers(g,t,c,al,flip){for(const sx of[-1,1])for(let i=0;i<15;i++){const a=(i-7)*.085+.30*Math.sin(t*1.9+(flip?PI:0)*(sx>0))*sx,A=[sx*9.3,2.4,2],B=[A[0]-sx*Math.sin(a+.55)*46,A[1]+Math.cos(a+.55)*30,A[2]-20+10*Math.sin(t*.9+i*.2)],p=pj(A),q0=cs(B);if(!p)continue;let q=q0[2]>1?sc(q0):sc(mv(cs(A),q0,.62));g.strokeStyle=rgb(c,.20*al);g.lineWidth=6;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();g.strokeStyle=rgb(mc(c,[255,255,255],.6),.75*al);g.lineWidth=1.8;g.stroke()}}
 // drones: a halo that turns round the screen, then a check mark
 const DR=[...Array(360)].map((_,i)=>({u:i/300,a:r(),b:r(),d:r()*.35}));
 const chk=u=>{const A=[330,1500],B=[480,1650],C=[800,1300],l1=Math.hypot(150,150),l2=Math.hypot(320,350),k=u*(l1+l2);return k<l1?mv([...A,0],[...B,0],k/l1):mv([...B,0],[...C,0],(k-l1)/l2)};
 function drones(g,t){const a=TL.crm,p=t-a,e=TL.hire,tap=e-a-1.05-.22;if(p<.05||t>e+.2)return;const out=sm((t-e+.12)/.3),X=540,Y=mockY.crm;
  DR.forEach((d,i)=>{const th=d.u*2*PI*3+p*.55*(i%2?1:-1),lay=i%3,rx=(516+lay*22)*(1+.03*Math.sin(p*2+i)),ry=(366+lay*26),ring=[X+Math.sign(Math.cos(th))*Math.pow(Math.abs(Math.cos(th)),.62)*rx,Y+Math.sign(Math.sin(th))*Math.pow(Math.abs(Math.sin(th)),.62)*ry];
   const st=[X+(d.a-.5)*2400,1900+d.b*300],k0=ez((p-.05-d.d)/.9),c=chk((i*.6180339)%1),k1=io((p-tap-d.d*.45)/.42),q=[mix(mix(st[0],ring[0],k0),c[0]+(d.a-.5)*46,k1),mix(mix(st[1],ring[1],k0),c[1]+(d.b-.5)*46,k1)];
   const on=k0*(1-out)*(.65+.35*Math.sin(t*3+i));glow(g,q[0],q[1]-600*out*d.a,mix(20,25,k1),k1>.4?[50,255,160]:i%2?[90,255,200]:[120,215,255],Math.min(1,1.3*on))})}
 const CNF=[...Array(330)].map(()=>({x:r(),y:r(),v:260+r()*330,w:9+r()*13,h:5+r()*9,a:r()*6,s:2+r()*5,c:ALL[Math.floor(r()*6)],k:r()}));
 function confetti(g,t,a,n,cs1,i0=0){const p=t-a;if(p<0)return;for(let i=i0;i<n;i++){const c=CNF[i],up=ez(p/.55),y0=1500-(900+c.y*760)*up,y=y0+Math.max(0,p-.3)*c.v*.62,side=i%2?1:-1,x=540+side*mix(600,(c.x*2-1)*620*side,up)+Math.sin(p*c.s*.6+c.a)*36;if(y>H+30)continue;g.save();g.translate(x,y);g.rotate(c.a+p*c.s*.7);g.scale(1,Math.cos(p*c.s*1.6+c.a));g.fillStyle=rgb(cs1?cs1[i%cs1.length]:c.c,.96);g.fillRect(-c.w/2,-c.h/2,c.w,c.h);g.restore()}}

 /* ---- the products ---- */
 const P={web:hold(M.site(T),pr),crm:hold(M.crm(T),pr),hire:hold(M.hire(T),pr)};
 const th1=el(`<div class="a th" style="width:300px;height:375px"><span>Feed</span></div>`),th2=el(`<div class="a th" style="width:300px;height:300px"><span style="left:auto;right:18px">Square</span></div>`);[th1,th2].forEach(e=>{theme(e,T);pr.appendChild(e)});
 P.ad=hold(M.ad(T),pr);P.card=hold(M.card(T),pr);
 ['ad','card'].forEach(k=>{const b=el('<div class="bk"><i></i></div>');P[k].hd.appendChild(b);P[k].bk=b});
 const tiles=el(`<div class="tiles">${'<i></i>'.repeat(24)}</div>`);P.web.hd.appendChild(tiles);const tl=[...tiles.children];
 PID.forEach(k=>{P[k].hd.classList.add('scrn');P[k].hd.style.setProperty('--g',COL[k].join(','))});
 const mockY={web:905,ad:925,card:925,crm:905,hire:905},SZ={web:1.08,ad:1.04,card:1.04,crm:1.06,hire:1.08};
 const SLOT={web:[288,800,.53,-4],crm:[796,838,.53,3],hire:[296,1122,.53,3],ad:[648,1170,.52,-5],card:[872,1186,.52,6]};
 const hkL=[...S.querySelectorAll('#hk .led')],hkp=S.querySelector('#hk p'),hk=$('hk'),lamps=[...S.querySelectorAll('.lamps u')],tts=[...S.querySelectorAll('.tt')];
 // each screen hangs at a fixed place in the world, so it moves with the camera: found once, from the middle of its scene
 const HANG={};PID.forEach(id=>{const o=POSE[id](1.9);aim(o.c,o.a,0,1250);const z=22,v=[0,(960-mockY[id])/1250*z,z],y=v[1]*cam.cp+v[2]*cam.sp,zz=v[2]*cam.cp-v[1]*cam.sp;HANG[id]={P:[cam.c[0]+zz*cam.sy,cam.c[1]+y,cam.c[2]+zz*cam.cy],yaw:cam.yaw}});

 PID.forEach(id=>{cue(TL[id]-.28,'whoosh',-14);cue(TL[id]+.18,'shine',-23)});
 cue(.1,'whoosh',-18);cue(.12,'hit',-19);cue(.62,'hit',-19);cue(TL.web-1.15,'riser',-17);cue(TL.web,'hit',-9);cue(TL.web+.3,'flip',-19);cue(TL.ad+.1,'hit',-15);cue(TL.ad+.95,'pop',-18);cue(TL.card+.1,'hit',-16);cue(TL.crm+.42,'count',-21);cue(TL.crm+1.0,'type',-22);cue(TL.hire-1.05+.16,'pop',-13);cue(TL.hire-.8,'shine',-15);cue(TL.hire+.95,'flip',-20);cue(TL.all-.7,'riser',-21);cue(TL.all,'hit',-10);cue(TL.all+1.5,'hit',-16);
 // real sounds, not in git (Adobe Stock free audio, arenaframes.sh): bed = a concert crowd, crowd = a cheer that swells, firework and burst
 cue(0,'bed',-7);cue(TL.web-.25,'crowd',-8);cue(TL.web+.05,'burst',-13);cue(TL.card+.1,'crowd',-14);cue(TL.hire-1.1,'crowd',-13);cue(TL.hire+3.35,'crowd',-11);cue(TL.all-.1,'crowd',-6);[[0,-11],[.5,-14],[1.0,-15],[1.65,-14],[2.3,-16]].forEach(([d,g],i)=>cue(TL.all+.05+d,i%2?'burst':'firework',g));

 renderFn=async t=>{const q=setQ(t);setCam(t,q);const{id,pv,k,i}=q,c=k<1?mc(COL[pv],COL[id],sm((q.raw-.3)/.5)):COL[id],p=t-(TL[id]||0),live=sm((t-TL.web+.12)/.18),beat=t*BPM/60,pul=Math.exp(-3.2*(beat%1)),inAll=t>=TL.all-.02,blk=1-.8*sm((t-TL.web+.95)/.35)*(1-live);
  /* sky */
  let G=g0.createLinearGradient(0,0,0,H);G.addColorStop(0,'#03040c');G.addColorStop(.42,rgb(mc([8,10,30],c,(.10+.05*live)*(id==='crm'?.6:1)),1));G.addColorStop(.72,rgb(mc([12,12,34],c,(.10+.16*live)*(id==='crm'?.55:1)),1));G.addColorStop(1,'#05060f');g0.globalCompositeOperation='source-over';g0.fillStyle=G;g0.fillRect(0,0,W,H);
  g0.globalCompositeOperation='lighter';
  for(const s of stars){const v=pj(s);if(v){g0.fillStyle=`rgba(210,225,255,${s[3]*(.5+.3*Math.sin(t*2+s[4]))})`;g0.fillRect(v[0],v[1],2.2,2.2)}}
  await bursts(g0,t);
  if(t>TL.all-.05){const im=await pic('w',`sky/works/${pad(Math.min(125,1+Math.floor((t-TL.all+.05)*30)))}.jpg`);g0.globalAlpha=.62*sm((t-TL.all)/.5);g0.drawImage(im,-60,-330,1200,2133);g0.globalAlpha=1}
  /* the stands: thousands of small lights */
  for(const b of bowl){const v=cs(b);if(v[2]<4)continue;const s=sc(v);if(s[0]<-4||s[0]>W+4||s[1]<-4||s[1]>H)continue;const f=b[3],tw=.5+.5*Math.sin(t*(1+f*3)+b[4]),z=Math.max(1.6,.16*s[2]);g0.fillStyle=f<.72?rgb(mc([70,80,120],c,.55*live),.34+.12*tw):`rgba(226,234,255,${.25+.75*tw*tw})`;g0.fillRect(s[0],s[1],z*(f<.72?.9:1.25),z*(f<.72?1.2:1.25));if(f>.965)glow(g0,s[0],s[1],7*z,[190,210,255],.5*tw)}
  for(const b of rim){const v=pj(b);if(v)glow(g0,v[0],v[1],Math.max(5,2.6*v[2]),[214,226,255],.55*blk)}
  g0.globalCompositeOperation='source-over';
  /* ground */
  {const a=pj([-60,0,30]),b=pj([60,0,30]);if(a&&b){G=g0.createLinearGradient(0,a[1],0,H);{const gc=mc([8,9,24],c,.10+.14*live);G.addColorStop(0,rgb(gc,0));G.addColorStop(.09,rgb(gc,1))}G.addColorStop(1,'#04050b');g0.fillStyle=G;g0.beginPath();g0.moveTo(-50,a[1]);g0.lineTo(W+50,b[1]);g0.lineTo(W+50,H);g0.lineTo(-50,H);g0.fill()}}
  /* arches of light, back to front */
  g0.globalCompositeOperation='lighter';g0.lineJoin='round';
  for(let j=6;j>=0;j--){const z=4.5+j*5.5,w=9.6+j*.25,ch=Math.pow(.5+.5*Math.cos((beat*.5-j/7)*2*PI),3),cc=inAll||id==='hook'?ALL[(j+Math.floor(beat/2))%6]:c,al=(id==='hook'?.10+.5*sm((t-.5)/1.0)*(.35+.65*ch):.26+.5*ch*live)*(id==='crm'?.6:1);neon(g0,portal(z,w,19.4+j*.35),cc,al*blk,.11)}
  /* stage */
  g0.globalCompositeOperation='source-over';const dk=[[-12,1.5,-2],[12,1.5,-2],[12,1.5,40],[-12,1.5,40]].map(pj);
  if(dk.every(Boolean)){G=g0.createLinearGradient(0,dk[2][1],0,dk[0][1]);G.addColorStop(0,rgb(mc([10,11,28],c,.45*live+.06),1));G.addColorStop(1,rgb(mc([14,15,36],c,.28*live+.05),1));g0.fillStyle=G;line(g0,[[-12,1.5,-2],[12,1.5,-2],[12,1.5,40],[-12,1.5,40]],1);g0.fill();g0.fillStyle='#070813';line(g0,[[-12,1.5,-2],[12,1.5,-2],[12,0,-2],[-12,0,-2]],1);g0.fill()}
  g0.globalCompositeOperation='lighter';for(let x=-12;x<=12;x+=2){g0.strokeStyle=rgb(c,.22*live+.05);g0.lineWidth=1.6;line(g0,[[x,1.52,-2],[x,1.52,30]]);g0.stroke()}for(let z=0;z<24;z+=2.4){g0.strokeStyle=rgb(c,(.10+.40*Math.pow(.5+.5*Math.sin(beat*PI-z*.5),4))*live+.03);line(g0,[[-12,1.52,z],[12,1.52,z]]);g0.stroke()}
  neon(g0,[[-12,1.5,-2],[0,1.5,-2],[12,1.5,-2]],c,(.55+.45*pul)*live+.18*blk,.09);
  for(const y of[.5,1.0]){neon(g0,[[-12,y,-2.02],[0,y,-2.02],[12,y,-2.02]],inAll?ALL[(Math.floor(beat*2)+(y>.7))%6]:c,.35*live,.05)}
  /* the lift: a ring in the stage floor */
  for(const R of[3.4,4.3]){const ps=[...Array(49)].map((_,j)=>[R*Math.cos(j/48*2*PI),1.56,.6+R*Math.sin(j/48*2*PI)]);neon(g0,ps,c,(id==='card'?1:.4)*live*(.6+.4*pul),.07)}
  /* catwalk */
  for(const x of[-1.3,1.3]){for(let z=-3;z>-15;z-=1.2){const v=pj([x,1.3,z]);if(v)glow(g0,v[0],v[1],Math.max(3,.3*v[2]),c,(.35+.65*Math.pow(.5+.5*Math.sin(beat*PI+z*.6),3))*Math.max(.25*blk,live))}}
  /* rig */
  g0.globalCompositeOperation='source-over';for(const y of[23.9,24.8]){g0.strokeStyle='#23263c';const m=pj([0,y,-1]);if(m){g0.lineWidth=Math.max(1,.16*m[2]);line(g0,[[-15,y,-1],[15,y,-1]]);g0.stroke()}}g0.strokeStyle='#1c1f33';g0.lineWidth=2;for(let x=-15;x<15;x+=1.5){line(g0,[[x,23.9,-1],[x+.75,24.8,-1],[x+1.5,23.9,-1]]);g0.stroke()}for(const x of[-14.6,14.6]){g0.strokeStyle='#23263c';g0.lineWidth=5;line(g0,[[x,0,-1],[x,25,-1]]);g0.stroke()}
  g0.globalCompositeOperation='lighter';
  /* beams */
  const ho=j=>id==='hook'?sm((t-(j%2?.62:.12)-Math.abs(j-6.5)*.03)/.35):1;
  FLR.forEach((A,j)=>{const x=A[0],sw=id==='crm'?2*Math.sin(t*1.1+j*.5):7*Math.sin(t*1.5+j*.45+(id==='ad'?PI*(j%2):0)),cc=inAll?ALL[(j+2)%6]:mc(c,ALL[j%6],id==='hook'?.6:.12);beam(g0,A,[x*(id==='crm'?1.15:2.1)+sw,44,10],.16,2.6,cc,((({crm:.10,card:.2,ad:.26,hire:.26})[id]||.42)+.16*pul)*live)});
  const bc=j=>inAll||id==='hook'?ALL[j%6]:j%4===3?mc(c,[255,255,255],.45):c;
  RIG.forEach((A,j)=>{let B=target(id,j,t);if(k<1)B=mv(target(pv,j,t),B,k);const D=mv(A,B,1.25),al=(id==='hook'?.62*ho(j):(({card:.36,ad:.5,crm:.16,hire:.44,all:.62})[id]||.6)+.14*pul)*blk;beam(g0,A,D,.18,2.5,bc(j),al);const v=pj(A);if(v)glow(g0,v[0],v[1],Math.max(9,1.5*v[2]),bc(j),.95*al)});
  if(id==='ad'||(pv==='ad'&&k<1))lasers(g0,t,[255,96,186],sm((t-TL.ad-.05)/.3)*(1-sm((t-TL.card+.3)/.3)));
  if(inAll)lasers(g0,t,[70,235,255],.8*sm(p/.4),1);
  /* a soft bloom over all of it */
  gs.globalCompositeOperation='source-over';gs.filter='blur(5px) brightness(1.15)';gs.drawImage($('g0'),0,0,180,320);gs.filter='none';g0.globalAlpha=.40;g0.imageSmoothingQuality='high';g0.drawImage(small,0,0,W,H);g0.globalAlpha=1;
  g0.globalCompositeOperation='source-over';people(g0,t,mc(c,[255,255,255],.15),id==='hook'?.62-.4*live:.10,1);

  if(inAll){g0.globalCompositeOperation='lighter';await flames(g0,t);sparks(g0,t,TL.all+.6,2.8,[255,200,110]);g0.globalCompositeOperation='source-over'}
  /* product screens */
  PID.forEach((d,j)=>{const m=P[d],st=TL[d],en=TL[nextOf(d)],D=en-st,u=t-st,ph=d==='ad'||d==='card';if(t<st-.05){m.at(0,0,1,0,0);return}
   if(!inAll){const v=pj(HANG[d].P);if(!v||t>en+.05){m.at(0,0,1,0,0);return}let x=540+cl(v[0]-540,-70,70)*.24,y=mockY[d]+cl(v[1]-mockY[d],-60,60)*.5,s=SZ[d]*(1+(v[2]/(1250/22)-1)*.5),yaw=cl((cam.yaw-HANG[d].yaw)*-57.3*1.1,-13,13),pit=0,o=sg(u,-.02,.10);const out=io((t-en+.24)/.26);
     if(d==='ad'){const a=back(sg(u,-.02,.8));y-=1000*(1-ez(u/.55));yaw+=-540*(1-ez(sg(u,-.02,1.05)))}
     if(d==='card'){y+=900*(1-ez(u/.85));yaw+=360*(1-ez(sg(u,0,1.15)))+9*Math.sin(u*1.5)}
     if(d==='web'){s*=.94+.06*back(sg(u,0,.5))}
     if(d==='crm'){y-=620*(1-back(sg(u,0,.7)));pit=-34*(1-ez(u/.8))}
     if(d==='hire'){const a=back(sg(u,0,.6));x+=760*(1-a);yaw+=70*(1-ez(u/.6))}
     yaw+=80*out*(j%2?1:-1);x+=(j%2?1:-1)*620*out;o*=1-sg(out,.6,.4);
     m.upd(u,D);m.at(x,y,s,cam.roll*57.3,o,`perspective(1700px) rotateX(${pit}deg) rotateY(${yaw}deg)`);
     if(ph){const f=Math.cos(yaw*PI/180);m.bk.style.opacity=f<0?1:0}}
   else{const[x,y,s,rr]=SLOT[d],w=TL.all+.04+j*.09,a=back(sg(t,w,.55)),e=ez(sg(t,w,.55));m.upd(D+3+(t-TL.all),D);if(ph)m.bk.style.opacity=0;const fy=6*Math.sin(t*1.6+j*1.3);m.at(mix(540,x,a),mix(1350,y,a)+fy,s*(.35+.65*a),rr,sg(t,w,.12),`perspective(1500px) rotateY(${(540-x)*.028+200*(1-e)*(j%2?1:-1)}deg)`)}});
  tl.forEach((e,j)=>{const cx=j%6,cy=j/6|0,a=ez(sg(t,TL.web+.42+(cx+cy)*.055,.36));e.style.transform=`perspective(500px) rotateY(${-100*a}deg)`;e.style.opacity=a>.92?0:1});tiles.style.visibility=t>TL.web+1.4?'hidden':'visible';
  {const u=t-TL.ad,oa=io((t-TL.card+.26)/.26),f=back(sg(u,.85,.5)),vis=u>.85&&t<TL.card+.02&&!inAll?sg(u,.85,.12)*(1-sg(oa,.5,.5)):0,v=[540+cl((pj(HANG.ad.P)||[540])[0]-540,-70,70)*.24,mockY.ad];
   th1.style.transform=`translate(${v[0]-150+mix(-900,-352,f)+620*oa}px,${v[1]-210}px) perspective(1200px) rotateY(${mix(80,24,f)}deg)`;th1.style.opacity=vis;th2.style.transform=`translate(${v[0]-150+mix(900,352,f)+620*oa}px,${v[1]-30}px) perspective(1200px) rotateY(${mix(-80,-24,f)}deg)`;th2.style.opacity=vis}

  /* in front of the screens: added light */
  g1.globalCompositeOperation='source-over';g1.fillStyle='#000';g1.fillRect(0,0,W,H);g1.globalCompositeOperation='lighter';
  if(!inAll)await flames(g1,t);sparks(g1,t,TL.card+.02,1.5,[255,186,70]);sparks(g1,t,TL.hire+3.45,.9,[190,150,255]);g3.globalCompositeOperation='source-over';g3.clearRect(0,0,W,H);if(t>TL.crm&&t<TL.hire+.25){g3.fillStyle='#000';g3.fillRect(0,0,W,H);g3.globalCompositeOperation='lighter';drones(g3,t)}
  if(id==='hire'||pv==='hire'&&k<1){const al=sm((t-TL.hire-.1)/.4)*(1-sm((t-TL.all+.3)/.3));for(let j=0;j<3;j++){const B=target('hire',j,t);beam(g1,[(j-1)*9,23.5,-3],B,.16,1.2,[205,186,255],.30*al);const v=pj(B);if(v)glow(g1,v[0],v[1]+30,3.4*v[2],[196,170,255],.6*al)}}
  g2.clearRect(0,0,W,H);confetti(g2,t,TL.web+.02,70,[[120,180,255],[255,255,255],[60,214,255]]);if(t>TL.hire-1)confetti(g2,t,TL.hire+3.4,110,[[190,150,255],[255,255,255],[255,196,96]]);if(inAll){g2.clearRect(0,0,W,H);confetti(g2,t,TL.all+.05,54);confetti(g0,t,TL.all+.05,330,0,54)}
  /* the crowd's hands */
  const seg=[40,0,70,150,95,175,10][i],n=1+Math.floor(seg+Math.max(0,t-(i?TL[id]-LEAD(id):0))*30)%298,flip=i%2?-1:1,up=1,rise=(i===0?mix(520,60,sm((t-TL.web+1)/.8)):0)+(inAll?120*sm(p/.8):id==='crm'?190:0)+26*Math.sin(PI*Math.min(1,q.raw))*0-9*pul*live;
  const cu=`sky/crowd/${pad(n)}.jpg`;if(cw.dataset.u!==cu){cw.dataset.u=cu;cw.src=cu;await cw.decode().catch(()=>{})}cw.style.transform=`translate(${-cam.roll*300}px,${835+rise}px) scale(${1.16*flip},1.16)`;cw.style.visibility=up>0?'visible':'hidden';
  hz.style.background=`radial-gradient(760px 300px at 540px 1560px,${rgb(inAll?[120,96,255]:c,(inAll?.2:.30)*live)},transparent 70%),linear-gradient(180deg,transparent 1500px,${rgb(mc([10,10,26],inAll?[110,90,255]:c,.22),.55*live)} 1920px)`;

  /* words */
  const ho2=1-io(sg(t,TL.web-.95,.4));hk.style.opacity=ho2;hk.style.transform=`scale(${1+.5*(1-ho2)})`;hkL.forEach((e,j)=>wipe(e,sg(t,j?.62:.12,.42),1));const h2=ez(sg(t,1.25,.6));hkp.style.opacity=h2;hkp.style.transform=`translateY(${34*(1-h2)}px)`;
  const si=back(sg(t,TL.web-.06,.6));const sa=1-.16*ez(sg(t,TL.all-.1,.5));sgn.style.transform=`translateY(${-520*(1-si)}px) scale(${sa}) rotate(${.35*Math.sin(t*1.4)}deg)`;const cur=inAll?5:PID.reduce((a,d,j)=>t>=TL[d]?j:a,-1);
  lamps.forEach((u,j)=>{const on=cur>=j,cc=COL[PID[j]],w=on?ez(sg(t,TL[PID[j]],.3)):0,big=cur===j?1+.35*w*(1-.4*pul):1;u.style.background=on?rgb(mc(cc,[255,255,255],.35),1):'#1b1e33';u.style.boxShadow=on?`0 0 ${cur===j?34:16}px ${cur===j?9:3}px ${rgb(cc,.85)}`:'inset 0 0 0 2px #3a3f60';u.style.transform=`scale(${big})`});
  tts.forEach(e=>{const d=e.dataset.id,st=TL[d],en=d==='all'?99:TL[nextOf(d)],on=t>=st-.02&&t<en-.02;e.style.visibility=on?'visible':'hidden';if(!on)return;wipe(e.firstElementChild,sg(t,st,.42),1-sg(t,en-.16,.14));const a=ez(sg(t,st+.32,.4));e.lastElementChild.style.opacity=a*(1-sg(t,en-.16,.14));e.lastElementChild.style.transform=`translateY(${20*(1-a)}px)`});
  if(COVER){sgn.style.visibility='hidden';hk.style.visibility='hidden';tts.forEach(e=>e.style.visibility='hidden')}
  const f1=t-TL.web,f2=t-TL.all,fa=(f1>0?.62*Math.exp(-8*f1):0)+(f2>0?.34*Math.exp(-6*f2):0);fl.style.opacity=fa};
 function setQ(t){return where(t)}
 function wipe(e,k,o){e.style.opacity=o;e.style.clipPath=`inset(-60px ${100-100*io(k)}% -60px -60px)`;e.style.filter=`brightness(${1+.9*(1-cl((k-.5)*2))})`}
}
