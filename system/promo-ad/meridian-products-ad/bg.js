/* Backgrounds for the lineup ad: ad.html#v=lineup&bg=globe|ribbon|street|stage
   Otis, 21 Dec 2026, about the globe with the meridian line: "Let's go in a totally new direction and come up with a
   different background that fits the ad." Three new ones, all drawn in code (free), none with a globe or a meridian line.
   Each maker gets the canvas context g and o = {W,H, gx (product centre x), cy0 (product centre y at rest), PS (product
   scale), rnd} and returns draw(t, s), s = {cy (product centre y now), al (0.5 calm .. 1 opening), cur (-1 opening,
   0..4 product, 5 all five), since (seconds since this product or the all-five scene began), hook (1..0)}. */
const BGS={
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
  gr=g.createRadialGradient(W/2,H*.52,Math.min(W,H)*.4,W/2,H*.52,Math.max(W,H)*.78);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}
};
