/* Backgrounds for the lineup ad: ad.html#v=lineup&bg=globe|ribbon|street|stage|show|rooms|coast|niche
   Otis, 21 Dec 2026, about the globe with the meridian line: "Let's go in a totally new direction and come up with a
   different background that fits the ad." Three new ones, all drawn in code (free), none with a globe or a meridian line.
   Each maker gets the canvas context g and o = {W,H, gx (product centre x), cy0 (product centre y at rest), PS (product
   scale), rnd} and returns draw(t, s), s = {cy (product centre y now), al (0.5 calm .. 1 opening), cur (-1 opening,
   0..4 product, 5 all five), since (seconds since this product or the all-five scene began), hook (1..0)}. */
const BGS={
/* California coast, from inside a cliff home (Otis, 22 Dec: "coastline California homes, multi-million-dollar homes ... generational
   wealth ... The Golden Gate Bridge, the Pacific coastline, and homes. Looking from a home on a cliff can see the ocean ... northern,
   southern, and central"). A walnut ceiling with a warm light line, a wall of glass, a polished stone floor that mirrors the view.
   A glass panel glides across and the next stretch of coast is outside. Licensed footage, coastframes.sh. */
coast(g,o){const {W,H,rnd}=o,L={},D=1.05,CY=196,FY=1652,VY=930,cl=x=>Math.max(0,Math.min(1,x)),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 const R=[['hook',0],...['web','ad','card','crm','hire','all'].map(i=>[i,TL[i]-.42])],mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 const im=async(id,t0,t)=>{const n=Math.max(1,Math.floor((t-t0)*30+1e-6)+1),u=`sky/${id}/${String(n).padStart(4,'0')}.jpg`;if(L[id]?.u===u)return L[id].i;const i=new Image;i.src=u;await i.decode();L[id]={u,i};return i};
 const [vc,v]=mk(W,H),[sc,s]=mk(90,44),r=rnd(5);
 // ceiling: walnut boards running to the same far point as the floor joints
 const [cc,c]=mk(W,CY);{const px=(x,y)=>W/2+(x-W/2)*(VY-y)/(VY-CY);const bw=66;for(let x=-8*bw;x<W+8*bw;x+=bw){const k=r(),b=[52+k*20,34+k*13,22+k*8];c.fillStyle=`rgb(${b.map(Math.round)})`;c.beginPath();c.moveTo(px(x,0),0);c.lineTo(px(x+bw,0),0);c.lineTo(x+bw,CY);c.lineTo(x,CY);c.fill();
   for(let i=0;i<7;i++){const u=x+r()*bw;c.strokeStyle=`rgba(${r()>.5?'120,84,54':'18,10,6'},${.1+r()*.16})`;c.lineWidth=.8+r();c.beginPath();c.moveTo(px(u,0),0);c.lineTo(u+(r()-.5)*4,CY);c.stroke()}
   c.strokeStyle='rgba(8,4,2,.75)';c.lineWidth=3;c.beginPath();c.moveTo(px(x,0),0);c.lineTo(x,CY);c.stroke()}
  let q=c.createLinearGradient(0,0,0,CY);q.addColorStop(0,'rgba(6,3,1,.62)');q.addColorStop(.6,'rgba(20,10,4,.15)');q.addColorStop(1,'rgba(255,190,110,.34)');c.fillStyle=q;c.fillRect(0,0,W,CY);
  for(const x of[-.02,.34,.66,1.02]){const X=W/2+(x-.5)*W*1.08,Y=92;q=c.createRadialGradient(X,Y,0,X,Y,120);q.addColorStop(0,'rgba(255,214,150,.5)');q.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=q;c.fillRect(X-120,0,240,CY);c.fillStyle='#fff3da';c.beginPath();c.ellipse(X,Y,17,6,0,0,7);c.fill()}}
 // floor joints, drawn over the reflection
 const [fc,f]=mk(W,H-FY);{const px=(x,y)=>W/2+(x-W/2)*(y+FY-VY)/(FY-VY);f.strokeStyle='rgba(60,50,40,.34)';f.lineWidth=2;for(let x=-540;x<=W+540;x+=270){f.beginPath();f.moveTo(x,0);f.lineTo(px(x,H-FY),H-FY);f.stroke()}for(const y of[52,140]){f.beginPath();f.moveTo(0,y);f.lineTo(W,y);f.stroke()}
  for(let i=0;i<26;i++){f.strokeStyle=`rgba(120,98,70,${.05+r()*.1})`;f.lineWidth=1+r()*2;let x=r()*W,y=r()*(H-FY);f.beginPath();f.moveTo(x,y);for(let j=0;j<5;j++){x+=(r()-.3)*90;y+=(r()-.5)*36;f.lineTo(x,y)}f.stroke()}}
 const put=(i,p,dx,dy=0)=>{const k=1.1+.05*p;v.drawImage(i,W/2-W*k/2+dx,H*.5-H*k*.5+dy,W*k,H*k)};
 const bar=(x,w)=>{const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#0c0b0a');q.addColorStop(.28,'#4a443c');q.addColorStop(.45,'#1d1a17');q.addColorStop(1,'#080706');g.fillStyle=q;g.fillRect(x,CY,w,FY-CY)};
 return async(t,q)=>{let i=0;while(i<R.length-1&&t>=R[i+1][1])i++;const [id,t0]=R[i],nx=R[i+1]?.[1]??TL.cut+.5,A=await im(id,t0,t),age=t-t0,mv=i>0&&age<D,k=mv?io(age/D):1,x=W*(1-k)*1.06-W*.03;
  put(A,cl(age/(nx-t0+D)),mv?46*(1-k):0,id==='hook'?90:0);
  if(mv){const [pi,p0]=R[i-1],B=await im(pi,p0,t);v.save();v.beginPath();v.rect(0,0,Math.max(0,x),H);v.clip();put(B,1,-46*k,pi==='hook'?90:0);v.restore()}
  g.drawImage(vc,0,0);
  // the moving panel: a soft sheen on the new glass, a dark bronze stile, its shadow
  if(mv){let e=g.createLinearGradient(x,0,x+520,0);e.addColorStop(0,'rgba(255,250,238,.26)');e.addColorStop(1,'rgba(255,250,238,0)');g.fillStyle=e;g.fillRect(x,CY,520,FY-CY);e=g.createLinearGradient(x-70,0,x,0);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=e;g.fillRect(x-70,CY,70,FY-CY);bar(x-15,30)}
  bar(-6,22);bar(W-16,22);
  // sky glare at the top of the glass, and a light shade so the words and the product stand off the view
  let e=g.createLinearGradient(0,CY,0,1000);e.addColorStop(0,`rgba(${q.hook>.02?'38,14,34':'12,10,14'},${.38*q.hook+.02})`);e.addColorStop(.6,`rgba(38,14,34,${.28*q.hook})`);e.addColorStop(1,'rgba(12,10,14,0)');g.fillStyle=e;g.fillRect(0,CY,W,1000-CY);
  // floor: pale stone, the view mirrored in it
  s.save();s.translate(0,44);s.scale(1,-1);s.drawImage(vc,0,FY-(H-FY)*2.3,W,(H-FY)*2.3,0,0,90,44);s.restore();
  if(mv){s.fillStyle='rgba(16,14,12,.8)';s.fillRect(x/12-1.3,0,2.6,44)}
  g.fillStyle='#d9d0c2';g.fillRect(0,FY,W,H-FY);g.save();g.globalAlpha=.62;g.imageSmoothingQuality='high';g.drawImage(sc,0,FY,W,H-FY);g.restore();g.drawImage(fc,0,FY);
  e=g.createLinearGradient(0,FY,0,H);e.addColorStop(0,'rgba(255,246,228,.3)');e.addColorStop(.4,'rgba(255,240,215,.05)');e.addColorStop(1,'rgba(24,17,10,.5)');g.fillStyle=e;g.fillRect(0,FY,W,H-FY);
  e=g.createLinearGradient(0,FY-16,0,FY+8);e.addColorStop(0,'#37322b');e.addColorStop(.5,'#12100e');e.addColorStop(1,'#050403');g.fillStyle=e;g.fillRect(0,FY-14,W,20);
  // ceiling and its line of warm light
  g.drawImage(cc,0,0);g.fillStyle='#0f0c09';g.fillRect(0,CY-4,W,16);g.save();g.shadowColor='rgba(255,196,110,.95)';g.shadowBlur=30;g.fillStyle='#ffe3b0';g.fillRect(0,CY-9,W,5);g.restore();
 }},
/* Home showcase, for remodelers and builders (Otis, 22 Dec: "Remodelers and builders are all about showcasing their product.
   Let's make it feel more like a showcase experience."). A remodel under way is wiped by a before and after slider into the
   finished kitchen; after that every product opens a new finished room, like double doors. Licensed footage, roomframes.sh. */
rooms(g,o){const {W,H}=o,L={},D=.8,S0=1.75,S1=3.05,cl=x=>Math.max(0,Math.min(1,x)),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 const R=[['rough',0],['web',S0],...['ad','card','crm','hire','all'].map(i=>[i,TL[i]-.26])];
 const im=async(id,t0,t)=>{const n=Math.max(1,Math.floor((t-t0)*30+1e-6)+1),u=`sky/${id}/${String(n).padStart(4,'0')}.jpg`;if(L[id]?.u===u)return L[id].i;const i=new Image;i.src=u;await i.decode();L[id]={u,i};return i};
 const put=(i,p)=>{const s=1.015+.055*p;g.drawImage(i,W/2-W*s/2,H*.55-H*s*.55,W*s,H*s)};
 const chip=(x,y,s,al,right)=>{g.save();g.globalAlpha=al;g.font='700 40px H';const w=g.measureText(s).width+56,X=right?x:x-w;g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.roundRect(X,y-37,w,74,37);g.fill();g.fillStyle='#1c1a17';g.textBaseline='middle';g.fillText(s,X+28,y+2);g.restore()};
 return async(t,q)=>{let i=0;while(i<R.length-1&&t>=R[i+1][1])i++;const [id,t0]=R[i],nx=R[i+1]?.[1]??TL.cut+.5,A=await im(id,t0,t),age=t-t0;
  put(A,cl(age/(nx-t0+.8)));
  if(i===1&&age<S1-S0){const B=await im('rough',0,t),x=W*io(age/(S1-S0));g.save();g.beginPath();g.rect(x,0,W-x,H);g.clip();put(B,cl(t/3.4));g.restore()}
  if(i>1&&age<D){const [pi,p0]=R[i-1],B=await im(pi,p0,t),k=io(age/D),dx=k*(W/2+40);g.fillStyle=`rgba(12,9,6,${.34*(1-k)})`;g.fillRect(0,0,W,H);
   for(const sd of[-1,1]){g.save();g.translate(sd*dx,0);const e=g.createLinearGradient(W/2,0,W/2-sd*70,0);e.addColorStop(0,'rgba(10,7,4,.5)');e.addColorStop(1,'rgba(10,7,4,0)');g.fillStyle=e;g.fillRect(sd<0?W/2:W/2-70,0,70,H);
    g.beginPath();g.rect(sd<0?-60:W/2,0,W/2+60,H);g.clip();put(B,1);g.fillStyle=`rgba(255,244,226,${.95*cl(age/.12)})`;g.fillRect(sd<0?W/2-7:W/2,0,7,H);g.restore()}}
  // shade: behind the opening words, then a light one that lets the product stand off the room
  let s=g.createLinearGradient(0,0,0,960);s.addColorStop(0,`rgba(14,11,8,${.72*q.hook+.05})`);s.addColorStop(.62,`rgba(14,11,8,${.55*q.hook+.04})`);s.addColorStop(1,'rgba(14,11,8,0)');g.fillStyle=s;g.fillRect(0,0,W,960);
  s=g.createRadialGradient(W/2,1220,240,W/2,1220,900);s.addColorStop(0,`rgba(20,15,10,${.14*(1-q.hook)})`);s.addColorStop(1,'rgba(20,15,10,.03)');g.fillStyle=s;g.fillRect(0,0,W,H);
  // the before and after slider
  const c=t<S0?0:io((t-S0)/(S1-S0)),x=W*c,y=1250,out=1-cl((t-S1+.12)/.2);
  if(t<S1+.1){const a=cl((t-1.0)/.3)*out;if(t>=S0){g.save();g.globalAlpha=out;g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=26;g.fillStyle='#fff';g.fillRect(x-4,0,8,H);g.beginPath();g.arc(x,y,46,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='#ad5a12';g.lineWidth=7;g.lineCap=g.lineJoin='round';for(const d of[-1,1]){g.beginPath();g.moveTo(x+d*12,y-14);g.lineTo(x+d*26,y);g.lineTo(x+d*12,y+14);g.stroke()}g.restore()}
   chip(Math.max(70,x+76),y,'Before',a*(1-cl((x-W+300)/90)),true);if(t>=S0)chip(x-76,y,'After',out*cl((x-210)/90),false)}
 }},
/* 1. Light ribbons: silk bands in the colours of the Meridian mark (blue to violet), flowing behind the product. */
ribbon(g,o){const {W,H,gx,PS}=o,PI=Math.PI;
 const RB=[{off:-30,A:150,k:.0040,sp:.50,wd:330,ph:0,tilt:-.17,n:70,c:['37,99,235','59,130,246','139,92,246']},
  {off:170,A:115,k:.0031,sp:-.36,wd:250,ph:2.1,tilt:.11,n:56,c:['124,58,237','99,102,241','34,211,238']},
  {off:-290,A:95,k:.0053,sp:.41,wd:190,ph:4.2,tilt:-.06,n:44,c:['14,165,233','59,130,246','167,139,250']},
  {off:390,A:130,k:.0026,sp:.30,wd:300,ph:5.6,tilt:.05,n:52,c:['59,130,246','124,58,237','59,130,246']}];
 const cen=(b,X,t)=>b.off+b.A*Math.sin(X*b.k+t*b.sp+b.ph)+b.A*.45*Math.sin(X*b.k*.43-t*b.sp*.6+b.ph*1.7)+b.tilt*X;
 return (t,s)=>{const pulse=Math.exp(-Math.max(0,s.since)*1.6),al=(.62+.38*s.al)*(1+.3*pulse);
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#03050c');gr.addColorStop(.55,'#070c20');gr.addColorStop(1,'#04060e');g.fillStyle=gr;g.fillRect(0,0,W,H);
  gr=g.createRadialGradient(gx,s.cy,0,gx,s.cy,1050*PS);gr.addColorStop(0,`rgba(37,99,235,${.30*al})`);gr.addColorStop(.5,`rgba(88,60,210,${.11*al})`);gr.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.save();g.globalCompositeOperation='lighter';g.filter=`blur(${Math.round(34*PS)}px)`;   // the glow each band throws
  for(const b of RB){g.strokeStyle=`rgba(${b.c[1]},${.20*al})`;g.lineWidth=b.wd*.42*PS;g.beginPath();for(let x=-80;x<=W+80;x+=40){const X=(x-gx)/PS,y=s.cy+cen(b,X,t)*PS;x===-80?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
  g.filter='none';g.lineWidth=1.8*PS;
  for(const b of RB){const R0=860*PS;gr=g.createLinearGradient(gx-R0,0,gx+R0,0);
   gr.addColorStop(0,`rgba(${b.c[0]},.2)`);gr.addColorStop(.28,`rgba(${b.c[0]},.85)`);gr.addColorStop(.5,`rgba(${b.c[1]},1)`);gr.addColorStop(.72,`rgba(${b.c[2]},.85)`);gr.addColorStop(1,`rgba(${b.c[2]},.2)`);g.strokeStyle=gr;
   for(let i=0;i<b.n;i++){const u=i/(b.n-1);g.globalAlpha=Math.min(1,(.07+.17*Math.pow(Math.sin(PI*u),2))*al);g.beginPath();
    for(let x=-40;x<=W+40;x+=20){const X=(x-gx)/PS,c=s.cy+cen(b,X,t)*PS,
      w=b.wd*(.24+.76*(.5+.5*Math.sin(X*b.k*.72+t*b.sp*.55+b.ph*.6)))*PS,y=c+(u-.5)*w+13*PS*Math.sin(X*.006+u*9+t*.6);
     x===-40?g.moveTo(x,y):g.lineTo(x,y)}
    g.stroke()}}
  g.restore();
  gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(0,0,W,H)}},

/* 2. Main street at dusk: the customer's own world, out of focus like a night photo, so the product stays sharp in
   front of it. Windows and shop fronts light up as each product arrives. */
street(G,o){const {W,H,gx,cy0,PS}=o,SC=document.createElement('canvas');SC.width=W;SC.height=H;let g=SC.getContext('2d');const r=o.rnd(23),yh=Math.min(H-120*PS,cy0+360*PS),sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const row=(hmin,hmax,wmin,wmax)=>{const a=[];let x=-60*PS;while(x<W+60*PS){const w=(wmin+r()*(wmax-wmin))*PS,h=(hmin+r()*(hmax-hmin))*PS;a.push({x,w,h,roof:r()});x+=w}return a};
 const far=row(330,600,90,190),near=row(190,400,170,270);
 for(const b of far){b.win=[];const cols=Math.max(2,Math.round(b.w/(38*PS))),fl=Math.floor(b.h/(46*PS))-1,mw=b.w/cols;for(let f=0;f<fl;f++)for(let c=0;c<cols;c++)if(r()<.62)b.win.push({x:b.x+mw*c+mw*.3,y:yh-b.h+26*PS+f*46*PS,w:mw*.4,h:20*PS,o:r()})}
 for(const b of near){b.win=[];const cols=Math.max(2,Math.round(b.w/(62*PS))),fl=Math.max(1,Math.floor((b.h-118*PS)/(66*PS))),mw=b.w/cols;
  for(let f=0;f<fl;f++)for(let c=0;c<cols;c++)b.win.push({x:b.x+mw*c+mw*.24,y:yh-112*PS-(f+1)*66*PS+16*PS,w:mw*.52,h:40*PS,o:r(),cool:r()<.14});
  b.so=r()*.7;b.aw=['#24346f','#2c2a63','#1d3a6a'][Math.floor(r()*3)]}
 const stars=[...Array(70)].map(()=>({x:r()*W,y:r()*yh*.62,s:.6+r()*1.3,p:r()*6}));
 const glow=(c)=>{const k=document.createElement('canvas');k.width=k.height=96;const q=k.getContext('2d'),gr=q.createRadialGradient(48,48,0,48,48,48);gr.addColorStop(0,`rgba(${c},.75)`);gr.addColorStop(.4,`rgba(${c},.22)`);gr.addColorStop(1,`rgba(${c},0)`);q.fillStyle=gr;q.fillRect(0,0,96,96);return k};
 const GW=glow('255,190,105'),GC=glow('150,200,255'),GL=glow('255,236,200');
 const lamps=[];for(let x=(gx%(430*PS))-215*PS;x<W+100;x+=430*PS)lamps.push(x);
 const BC=['255,190,110','255,190,110','255,214,160','150,200,255','255,150,130'],bok=[...Array(34)].map(()=>({x:r()*W,y:yh-420*PS+r()*520*PS,r:(16+r()*38)*PS,c:BC[Math.floor(r()*BC.length)],a:.10+r()*.16,o:r()*.9,p:r()*6}));
 const g0=g;
 return (t,s)=>{g=g0;const f=s.cur<0?.08+.05*sm(t/3):s.cur>4?1:.13+.87*((s.cur+sm(s.since/1.3))/5),all=s.cur>4?sm(s.since/.8):0;
  let gr=g.createLinearGradient(0,0,0,yh);gr.addColorStop(0,'#050818');gr.addColorStop(.45,'#0b1440');gr.addColorStop(.78,'#272c74');gr.addColorStop(.93,'#7a4a86');gr.addColorStop(1,'#e89057');g.fillStyle=gr;g.fillRect(0,0,W,yh);
  for(const d of stars){g.fillStyle=`rgba(210,225,255,${.25+.35*Math.sin(t*1.3+d.p)**2})`;g.beginPath();g.arc(d.x,d.y,d.s,0,7);g.fill()}
  // far row, paler, small windows
  g.fillStyle='#1b2358';for(const b of far)g.fillRect(b.x,yh-b.h,b.w+1,b.h);
  for(const b of far)for(const w of b.win){const L=sm((f*1.15-w.o)/.06);g.fillStyle=`rgba(255,205,135,${.07+.5*L})`;g.fillRect(w.x,w.y,w.w,w.h)}
  gr=g.createLinearGradient(0,yh-330*PS,0,yh);gr.addColorStop(0,'rgba(120,80,150,0)');gr.addColorStop(1,'rgba(214,120,96,.42)');g.fillStyle=gr;g.fillRect(0,yh-330*PS,W,330*PS);
  // near row: the shops
  for(const b of near){g.fillStyle='#090d24';g.fillRect(b.x,yh-b.h,b.w+1,b.h);g.fillStyle='#111738';g.fillRect(b.x-5*PS,yh-b.h-9*PS,b.w+10*PS,13*PS);
   if(b.roof<.3){g.fillStyle='#090d24';g.fillRect(b.x+b.w*.3,yh-b.h-34*PS,b.w*.4,26*PS)}}
  g.save();g.globalCompositeOperation='lighter';
  for(const b of near){for(const w of b.win){const L=sm((f-w.o)/.05);if(L>0){g.globalAlpha=.55*L;g.drawImage(w.cool?GC:GW,w.x-w.w*1.1,w.y-w.h*1.3,w.w*3.2,w.h*3.6)}}
   const L=sm((f-b.so)/.06);if(L>0){g.globalAlpha=.5*L;g.drawImage(GW,b.x-b.w*.15,yh-190*PS,b.w*1.3,230*PS)}}
  g.restore();g.globalAlpha=1;
  for(const b of near){for(const w of b.win){const L=sm((f-w.o)/.05);g.fillStyle=L>0?(w.cool?`rgba(170,212,255,${.2+.75*L})`:`rgba(255,202,120,${.2+.78*L})`):'rgba(130,150,235,.13)';g.fillRect(w.x,w.y,w.w,w.h);
    if(L>.5){g.fillStyle='rgba(9,13,36,.55)';g.fillRect(w.x+w.w*.47,w.y,w.w*.06,w.h)}}
   const L=sm((f-b.so)/.06),sx=b.x+18*PS,sw=b.w-36*PS;g.fillStyle=`rgba(255,${Math.round(196+20*L)},${Math.round(120+40*L)},${.12+.82*L})`;g.fillRect(sx,yh-84*PS,sw*.62,72*PS);
   g.fillStyle=`rgba(255,200,130,${.1+.6*L})`;g.fillRect(sx+sw*.7,yh-96*PS,sw*.3,96*PS);                                     // the door
   g.fillStyle=b.aw;g.beginPath();g.moveTo(sx-8*PS,yh-110*PS);g.lineTo(sx+sw+8*PS,yh-110*PS);g.lineTo(sx+sw+20*PS,yh-88*PS);g.lineTo(sx-20*PS,yh-88*PS);g.fill()}
  // the street: wet ground that mirrors the shop lights
  gr=g.createLinearGradient(0,yh,0,H);gr.addColorStop(0,'#0c1030');gr.addColorStop(1,'#04060e');g.fillStyle=gr;g.fillRect(0,yh,W,H-yh);
  g.fillStyle='rgba(150,165,230,.22)';g.fillRect(0,yh,W,2*PS);
  for(const b of near){const L=sm((f-b.so)/.06);if(L<=0)continue;const sx=b.x+18*PS,sw=(b.w-36*PS);gr=g.createLinearGradient(0,yh,0,yh+(H-yh)*.9);gr.addColorStop(0,`rgba(255,190,110,${.20*L})`);gr.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=gr;g.fillRect(sx+sw*.06,yh+2*PS,sw*.5,(H-yh)*.9)}
  g.save();g.globalCompositeOperation='lighter';for(const x of lamps){g.globalAlpha=.9;g.drawImage(GL,x-70*PS,yh-300*PS,140*PS,140*PS);g.globalAlpha=.25;g.drawImage(GL,x-60*PS,yh+6*PS,120*PS,(H-yh)*.7)}g.restore();g.globalAlpha=1;
  g.fillStyle='#070a1c';for(const x of lamps){g.fillRect(x-2.5*PS,yh-232*PS,5*PS,232*PS);g.fillRect(x-16*PS,yh-240*PS,32*PS,9*PS)}
  // out of focus onto the real canvas, then the lens discs, sharp-edged, the way a camera draws far lights
  G.filter=`blur(${Math.round(15*PS)}px)`;G.drawImage(SC,-24,-24,W+48,H+48);G.filter='none';
  G.save();G.globalCompositeOperation='lighter';for(const d of bok){const L=sm((f-d.o)/.07);if(L<=0)continue;const x=d.x+Math.sin(t*.25+d.p)*8*PS,y=d.y+Math.cos(t*.2+d.p)*5*PS,a=d.a*L*(.8+.2*Math.sin(t*.9+d.p));G.fillStyle=`rgba(${d.c},${a})`;G.beginPath();G.arc(x,y,d.r,0,7);G.fill();G.strokeStyle=`rgba(${d.c},${a*1.25})`;G.lineWidth=1.6*PS;G.stroke()}G.restore();
  g=G;   // the rest is drawn sharp, on the real canvas
  // a cool halo keeps the product clear of the street behind it
  gr=g.createRadialGradient(gx,s.cy,0,gx,s.cy,760*PS);gr.addColorStop(0,`rgba(8,12,40,${.62-.2*s.hook})`);gr.addColorStop(.6,'rgba(8,12,40,.25)');gr.addColorStop(1,'rgba(8,12,40,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  gr=g.createLinearGradient(0,0,0,H*.5);gr.addColorStop(0,'rgba(3,5,14,.55)');gr.addColorStop(1,'rgba(3,5,14,0)');g.fillStyle=gr;g.fillRect(0,0,W,H*.5);
  if(all>0){gr=g.createLinearGradient(0,yh-420*PS,0,yh);gr.addColorStop(0,'rgba(255,170,100,0)');gr.addColorStop(1,`rgba(255,170,100,${.12*all})`);g.fillStyle=gr;g.fillRect(0,yh-420*PS,W,420*PS)}}},

/* 3. Showroom spotlight: a dark stage, beams from above meeting on the product, a glossy floor. */
stage(g,o){const {W,H,gx,cy0,PS}=o,r=o.rnd(5),yf=Math.min(H-96*PS,cy0+478*PS);
 const BM=[{x0:-560,w0:26,x1:-150,w1:430,a:.30,ph:0},{x0:540,w0:26,x1:140,w1:430,a:.30,ph:2.4},{x0:-30,w0:40,x1:0,w1:640,a:.20,ph:4.1}];
 const dust=[...Array(70)].map(()=>({x:(r()-.5)*900,y:r(),s:.8+r()*1.8,v:.012+r()*.03,a:.15+r()*.5,p:r()*6}));
 return (t,s)=>{const pulse=Math.exp(-Math.max(0,s.since)*1.9),al=Math.min(1.25,.72+.28*s.hook+.5*pulse);
  let gr=g.createLinearGradient(0,0,0,yf);gr.addColorStop(0,'#04060c');gr.addColorStop(1,'#0b1230');g.fillStyle=gr;g.fillRect(0,0,W,yf);
  gr=g.createRadialGradient(gx,s.cy-40*PS,0,gx,s.cy-40*PS,820*PS);gr.addColorStop(0,`rgba(58,104,235,${.40*al})`);gr.addColorStop(.55,`rgba(40,60,170,${.13*al})`);gr.addColorStop(1,'rgba(20,30,90,0)');g.fillStyle=gr;g.fillRect(0,0,W,yf);
  g.save();g.globalCompositeOperation='lighter';g.filter=`blur(${Math.round(7*PS)}px)`;
  for(const b of BM){const sw=38*PS*Math.sin(t*.42+b.ph),x0=gx+b.x0*PS,x1=gx+b.x1*PS+sw,y0=-90*PS;
   for(let j=0;j<7;j++){const k=1-j/7.5;gr=g.createLinearGradient(0,y0,0,yf);gr.addColorStop(0,`rgba(170,205,255,${b.a*.26*al})`);gr.addColorStop(.75,`rgba(120,165,255,${b.a*.11*al})`);gr.addColorStop(1,`rgba(120,165,255,${b.a*.05*al})`);g.fillStyle=gr;
    g.beginPath();g.moveTo(x0-b.w0*k*PS,y0);g.lineTo(x0+b.w0*k*PS,y0);g.lineTo(x1+b.w1*k*PS,yf);g.lineTo(x1-b.w1*k*PS,yf);g.fill()}}
  g.filter='none';
  for(const d of dust){const y=((d.y-d.v*t)%1+1)%1*yf,x=gx+d.x*PS+Math.sin(t*.5+d.p)*14*PS,n=Math.max(0,1-Math.abs(d.x)/520);g.fillStyle=`rgba(200,222,255,${d.a*n*.8})`;g.beginPath();g.arc(x,y,d.s*PS,0,7);g.fill()}
  g.restore();
  // the floor
  gr=g.createLinearGradient(0,yf,0,H);gr.addColorStop(0,'#111b40');gr.addColorStop(.5,'#080c1e');gr.addColorStop(1,'#03050a');g.fillStyle=gr;g.fillRect(0,yf,W,H-yf);
  g.save();g.globalCompositeOperation='lighter';g.translate(gx,yf);g.scale(1,.2);gr=g.createRadialGradient(0,(H-yf)*1.6,0,0,(H-yf)*1.6,700*PS);gr.addColorStop(0,`rgba(140,185,255,${.55*al})`);gr.addColorStop(.5,`rgba(70,120,255,${.18*al})`);gr.addColorStop(1,'rgba(70,120,255,0)');g.fillStyle=gr;g.fillRect(-W,0,W*2,(H-yf)*5);g.restore();
  gr=g.createLinearGradient(gx-900*PS,0,gx+900*PS,0);gr.addColorStop(0,'rgba(170,200,255,0)');gr.addColorStop(.5,`rgba(190,215,255,${.7*al})`);gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(0,yf-1.5*PS,W,3*PS);
  gr=g.createRadialGradient(W/2,H*.52,Math.min(W,H)*.4,W/2,H*.52,Math.max(W,H)*.78);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=gr;g.fillRect(0,0,W,H)}},
/* 4. The light show (Otis, 22 Dec 2026, about `stage`: "keep the spotlight theme, but make the spotlight better. Effects.
   Let's make it more fun and appealing"). Six moving lamps on a rig hunt across a dark stage while the question is asked,
   then swing and lock onto each product in that product's own colour, on the song's beat (BPM, 120 for That Technology
   Beat). A lit podium with chasing bulbs, an LED wall that ripples, sparks on every arrival, confetti for all five.
   SHOWC: one colour per product, as r,g,b; ad.html uses SHOWL (lighter) for the list and the caption. */
show(g,o){const {W,H,gx,cy0,PS}=o,PI=Math.PI,r=o.rnd(41),BPM=120,yf=Math.min(H-96*PS,cy0+470*PS),cl=x=>Math.max(0,Math.min(1,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
 const MAIN=SHOWC,HK=['59,130,246','236,72,153','139,92,246','34,211,238','236,72,153','59,130,246'],ALL=['59,130,246','236,72,153','255,170,50','45,222,170','139,92,246','34,211,238'];
 // one soft cone, white, tinted once per colour
 const cone=document.createElement('canvas');cone.width=256;cone.height=768;{const q=cone.getContext('2d'),im=q.createImageData(256,768);
  for(let y=0;y<768;y++){const v=y/767,hw=5+112*v,A=(.72*Math.pow(1-v,1.5)+.30*(1-v)+.17)*Math.min(1,(1-v)*7);for(let x=0;x<256;x++){const u=(x-127.5)/hw,k=Math.abs(u)>1.12?0:Math.exp(-u*u*2.6)*sm((1.12-Math.abs(u))*3.2)+.5*Math.exp(-u*u*26)*(1-v)*(1-v);const i=(y*256+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=255*Math.min(1,A*k)}}q.putImageData(im,0,0)}
 const tint=(src,c)=>{const k=document.createElement('canvas');k.width=src.width;k.height=src.height;const q=k.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=`rgb(${c})`;q.fillRect(0,0,k.width,k.height);return k};
 const CC={},co=c=>CC[c]||(CC[c]=tint(cone,c));
 const blob=document.createElement('canvas');blob.width=blob.height=128;{const q=blob.getContext('2d'),gr=q.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.22,'rgba(255,255,255,.5)');gr.addColorStop(.55,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,128,128)}
 const BC={},bl=c=>BC[c]||(BC[c]=tint(blob,c));
 // haze: soft holes that drift through the light, so the beams look like light in smoke
 const fog=document.createElement('canvas');fog.width=fog.height=512;{const q=fog.getContext('2d');for(let i=0;i<70;i++){const x=r()*512,y=r()*512,R=40+r()*95,a=.10+r()*.20;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){const gr=q.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,R);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(x+dx-R,y+dy-R,R*2,R*2)}}}
 const hs=.5,BL=document.createElement('canvas');BL.width=W*hs;BL.height=Math.ceil(yf*hs);const b=BL.getContext('2d');
 const N=W>1500?8:6,ry=74*Math.min(1,H/1500),LP=[...Array(N)].map((_,i)=>({x:W*(.075+.85*i/(N-1)),y:ry+30,p:r()*6,s:.8+r()*.5,q:(i-(N-1)/2)/((N-1)/2)}));
 const gap=40*Math.max(.8,PS),LED=[];for(let y=ry+90;y<yf-20;y+=gap)for(let x=(W%gap)/2+gap/2-gap/2;x<=W+1;x+=gap)LED.push([x,y,r()]);
 const pcol=['255,255,255','255,236,170'],sp=[...Array(260)].map((_,i)=>({d:i%2?1:-1,a:(r()+r()-1)*.42,v:820+r()*900,t:r()*.8,l:.55+r()*.6,w:2+r()*3.2,c:r()}));
 const CF=['59,130,246','236,72,153','255,190,60','45,222,170','139,92,246','255,255,255'],conf=[...Array(120)].map((_,i)=>({x:r(),d:r()*1.5,v:330+r()*330,sw:20+r()*46,p:r()*6,w:9+r()*11,h:14+r()*12,sp:3+r()*7,c:CF[i%6]}));
 const front=o.front,fc=[...Array(26)].map((_,i)=>({x:r(),d:r()*1.4,v:520+r()*360,sw:30+r()*60,p:r()*6,w:18+r()*14,h:26+r()*16,sp:3+r()*6,c:CF[i%6]}));
 const paper=(q,f,T,y0,y1,al)=>{const y=y0+f.v*PS*T,x=f.x*W+Math.sin(T*2+f.p)*f.sw*PS;if(y<y0||y>y1)return;const k=Math.cos(T*f.sp+f.p);q.save();q.translate(x,y);q.rotate(f.p+T*f.sp*.35);q.globalAlpha=al*(.62+.38*Math.abs(k));q.fillStyle=`rgb(${f.c})`;q.fillRect(-f.w*PS/2,-f.h*PS*k/2,f.w*PS,f.h*PS*k);q.restore()};
 return (t,s)=>{const cur=s.cur,since=Math.max(0,s.since),hook=cur<0,all=cur>4,beat=Math.exp(-((t*BPM/60)%1)*4.2),bar=Math.floor(t*BPM/60);
  const A=hook?null:all?null:MAIN[cur],B=cur<=0?null:MAIN[Math.min(4,cur-1)],mixc=sm(since/.28),hit=hook?0:Math.exp(-since*2.1)*sm(since/.05),on=i=>hook?sm((t-.12-i*.13)/.1):1;
  const col=i=>hook?[[HK[i%6],1]]:all?[[B,1-mixc],[ALL[i%6],mixc]]:cur===0?[[HK[i%6],1-mixc],[A,mixc]]:[[B,1-mixc],[A,mixc]],mc=all?'120,130,255':hook?'90,110,250':A;
  // bump: how far the lamps swing off the product when a new one arrives; they are back on it after about 0.8 s
  const bump=hook?1:sm(since/.16)*(1-sm((since-.16)/.62)),lv=hook?1:s.hook;
  let gr=g.createLinearGradient(0,0,0,yf);gr.addColorStop(0,'#05060f');gr.addColorStop(.6,'#0a0c22');gr.addColorStop(1,'#10122e');g.fillStyle=gr;g.fillRect(0,0,W,yf);
  // LED wall
  const R=since*1500*PS,py=s.cy;for(const d of LED){const dx=d[0]-gx,dy=d[1]-py,D=Math.hypot(dx,dy),ring=hook?0:Math.exp(-Math.pow((D-R)/(95*PS),2))*Math.exp(-since*1.1),wv=.5+.5*Math.sin(D*.011/PS-t*3.1+d[2]*.8),a=.055+.10*wv*(.5+.5*beat)+.85*ring+(all?.14*wv:0);
   g.fillStyle=`rgba(${all?ALL[(Math.floor(D/(170*PS))+bar)%6]:mc},${Math.min(.95,a)})`;const q=(2.6+3.4*ring+.8*wv)*Math.max(.8,PS);g.beginPath();g.arc(d[0],d[1],q,0,7);g.fill()}
  // the glow behind the product
  g.save();g.globalCompositeOperation='lighter';const GL=(1150+260*hit)*PS;for(const [c,w] of hook?[['70,90,240',1]]:all?[['110,100,255',1]]:cur===0?[[A,mixc]]:[[B,1-mixc],[A,mixc]]){g.globalAlpha=(hook?.32:.52+.10*beat+.45*hit)*w;g.drawImage(bl(c),gx-GL,s.cy-GL,GL*2,GL*2)}g.restore();g.globalAlpha=1;
  // beams, drawn small, then thinned by the haze
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,BL.width,BL.height);b.setTransform(hs,0,0,hs,0,0);b.globalCompositeOperation='lighter';
  const ang=[];LP.forEach((L,i)=>{const roam=hook?Math.sin(t*1.15*L.s+L.p)*.62+Math.sin(t*.7+i)*.2:Math.sin(t*2.2*L.s+L.p)*.62*bump+Math.sin(t*.9+L.p)*.035,
    tx=gx+L.q*150*PS,ty=s.cy+150*PS,base=Math.atan2(tx-L.x,ty-L.y),fan=L.q*-.62+Math.sin(t*PI*.5+i*.9)*.24;let a=hook?base*.55+roam:base+roam;if(all)a=a+(fan-a)*sm(since/.5);else if(!hook&&s.hook>0)a+=Math.sin(t*1.15*L.s+L.p)*.3*s.hook;ang.push(a);
    const len=Math.min(2100,(yf-L.y)/Math.max(.35,Math.cos(a)))*1.04,wd=(hook?430:all?380:470)*PS*(len/1500),pw=(hook?.80:all?.78+.22*beat:.66+.16*beat+.34*hit)*on(i)*(all&&(i+bar)%2?.72:1);
    b.save();b.translate(L.x,L.y);b.rotate(-a);for(const [c,w] of col(i)){if(w<.01)continue;b.globalAlpha=Math.min(1,pw*w);b.drawImage(co(c),-wd/2,0,wd,len)}b.restore()});
  b.setTransform(1,0,0,1,0,0);b.globalAlpha=.55;b.globalCompositeOperation='destination-out';const fs=560*Math.max(.7,PS),fx=(t*26)%fs,fy=(t*13)%fs;for(let x=-fs+fx*1;x<BL.width;x+=fs)for(let y=-fs+fy;y<BL.height;y+=fs)b.drawImage(fog,x,y,fs,fs);b.globalAlpha=1;
  g.save();g.globalCompositeOperation='lighter';g.drawImage(BL,0,0,W,BL.height/hs);g.restore();
  // the floor: glossy, it mirrors the light
  gr=g.createLinearGradient(0,yf,0,H);gr.addColorStop(0,'#171a3c');gr.addColorStop(.55,'#0a0c1f');gr.addColorStop(1,'#04050d');g.fillStyle=gr;g.fillRect(0,yf,W,H-yf);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.translate(0,yf);g.scale(1,-1);g.drawImage(BL,0,BL.height*.62,BL.width,BL.height*.38,0,-(H-yf),W,H-yf);g.restore();
  g.save();g.globalCompositeOperation='lighter';LP.forEach((L,i)=>{const x=L.x+Math.tan(ang[i])*(yf-L.y),rw=250*PS;for(const [c,w] of col(i)){g.globalAlpha=(.38+.3*hit+.12*beat)*w*on(i);g.drawImage(bl(c),x-rw,yf-14*PS,rw*2,110*PS)}});g.restore();g.globalAlpha=1;
  // the podium, with bulbs that chase round its edge
  const pyy=yf+44*PS,rx=430*PS,rr=50*PS,th=34*PS,up=hook?0:cur===0?sm(since/.4):1;if(up>0){g.save();g.translate(0,(1-up)*170*PS);g.globalAlpha=up;
   g.fillStyle='#0b0d22';g.beginPath();g.ellipse(gx,pyy+th,rx,rr,0,0,PI);g.lineTo(gx-rx,pyy);g.ellipse(gx,pyy,rx,rr,0,PI,0,true);g.closePath();g.fill();
   gr=g.createRadialGradient(gx,pyy,0,gx,pyy,rx);gr.addColorStop(0,`rgba(${mc},${.75+.25*hit})`);gr.addColorStop(.7,`rgba(${mc},.28)`);gr.addColorStop(1,`rgba(${mc},.12)`);g.fillStyle='#14173a';g.beginPath();g.ellipse(gx,pyy,rx,rr,0,0,7);g.fill();g.fillStyle=gr;g.fill();
   g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(${mc},.95)`;g.lineWidth=4*PS;g.stroke();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.5*PS;g.stroke();
   for(let k=0;k<23;k++){const an=PI*(k+.5)/23,x=gx+Math.cos(an)*rx,y=pyy+th*.56+Math.sin(an)*rr,li=(k+bar*1)%3===0?1:.28,c=all?ALL[k%6]:mc,q=(20+16*li)*PS;g.globalAlpha=up*(.35+.65*li);g.drawImage(bl(c),x-q,y-q,q*2,q*2);g.fillStyle=`rgba(255,255,255,${.35+.65*li})`;g.beginPath();g.arc(x,y,4.6*PS,0,7);g.fill()}
   g.restore();g.globalAlpha=1}
  // sparks from both sides of the podium when a product lands
  if(!hook&&since<2){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';{const k=sm(since/.06)*(1-sm((since-.55)/.5)),q=150*PS;g.globalAlpha=.8*k;for(const d of[-1,1]){g.drawImage(bl('255,225,170'),gx+d*rx*1.06-q,pyy-q,q*2,q*2)}g.globalAlpha=1}for(const q of sp){const T=since-q.t;if(T<0||T>q.l)continue;const x0=gx+q.d*rx*1.06,vx=(q.d*.10+q.a)*q.v*PS,vy=-Math.cos(q.a)*q.v*PS,G=1700*PS,X=x0+vx*T,Y=pyy+vy*T+.5*G*T*T,k=1-T/q.l,dx=vx*.028,dy=(vy+G*T)*.028;g.strokeStyle=q.c<.45?`rgba(255,240,200,${k})`:`rgba(${all?CF[Math.floor(q.c*12)%5]:mc},${k})`;g.lineWidth=q.w*PS*(.5+.7*k);g.beginPath();g.moveTo(X-dx,Y-dy);g.lineTo(X,Y);g.stroke()}g.restore()}
  if(all){for(const f of conf)paper(g,f,since-f.d*.6,-40,yf+60*PS,.95);g.globalAlpha=1}
  // the rig and its lamps
  g.fillStyle='rgba(4,5,12,.85)';g.fillRect(0,0,W,ry-26);g.strokeStyle='#2a2f55';g.lineWidth=5;g.beginPath();g.moveTo(0,ry-26);g.lineTo(W,ry-26);g.moveTo(0,ry);g.lineTo(W,ry);g.stroke();g.lineWidth=2.5;g.beginPath();for(let x=-10;x<W+30;x+=32){g.moveTo(x,ry);g.lineTo(x+16,ry-26);g.lineTo(x+32,ry)}g.stroke();
  LP.forEach((L,i)=>{const a=ang[i],k=on(i),q=Math.max(.72,Math.min(1,H/1500));g.save();g.translate(L.x,L.y);g.fillStyle='#1a1e3c';g.fillRect(-7*q,-34*q,14*q,16*q);g.rotate(-a);g.scale(q,q);g.fillStyle='#22274a';g.beginPath();g.roundRect(-27,-26,54,52,12);g.fill();g.fillStyle='#343a68';g.beginPath();g.roundRect(-27,-26,54,14,8);g.fill();g.fillStyle='#0c0e20';g.beginPath();g.ellipse(0,26,25,9,0,0,7);g.fill();
   if(k>0){g.globalCompositeOperation='lighter';const f=(70+26*beat+60*hit);for(const [c,w] of col(i)){g.globalAlpha=w*k;g.drawImage(bl(c),-f,26-f,f*2,f*2)}g.globalAlpha=k;g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(0,26,20,7,0,0,7);g.fill()}g.restore()});
  // shade behind the words, and the edges
  gr=g.createLinearGradient(0,H*.12,0,H*.46);const sh=hook?.52:.34;gr.addColorStop(0,'rgba(5,6,16,0)');gr.addColorStop(.18,`rgba(5,6,16,${sh})`);gr.addColorStop(.75,`rgba(5,6,16,${sh})`);gr.addColorStop(1,'rgba(5,6,16,0)');if(H>W){g.fillStyle=gr;g.fillRect(0,H*.12,W,H*.34)}
  gr=g.createRadialGradient(W/2,H*.5,Math.min(W,H)*.5,W/2,H*.5,Math.max(W,H)*.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.36)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  // a few big pieces of confetti in front of the products, never over the words
  if(front){front.clearRect(0,0,W,H);if(all)for(const f of fc)paper(front,f,since-f.d*.6,H>W?H*.39:-40,H+40,.92*sm(since/.2))}}}
};
const SHOWC=['59,130,246','236,72,153','255,168,46','34,214,170','147,97,255'],SHOWL=['#7db1ff','#ff8ccb','#ffc766','#5cebc6','#bda2ff','#ffffff'];
