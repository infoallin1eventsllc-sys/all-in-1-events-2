const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U='http://127.0.0.1:4832/';
const go=async f=>{const c=await b.newContext({viewport:{width:1600,height:900}}),p=await c.newPage();await p.goto(U);await p.waitForFunction(()=>document.querySelector('#intro').hidden,null,{timeout:15000});await f(p);await c.close()};
const S=f=>({path:`port/${f}.png`});
await Promise.all([
 go(async p=>{await p.waitForTimeout(700);await p.screenshot(S('film'));await p.click('.lead .pill');await p.waitForTimeout(1500);await p.screenshot(S('cup'))}),
 go(async p=>{await p.evaluate(()=>{const s=document.querySelector('#stage');scrollTo(0,(s.offsetHeight-1.72*innerHeight)*.63)});await p.waitForTimeout(2500);await p.screenshot(S('pour'))}),
 go(async p=>{await p.evaluate(()=>document.querySelector('#bags').scrollIntoView());await p.waitForTimeout(1500);await p.addStyleTag({content:'header{display:none}'});await p.evaluate(()=>scrollTo(0,document.querySelector('#bags').getBoundingClientRect().top+scrollY));await p.waitForTimeout(700);await p.screenshot(S('bags'))}),
 go(async p=>{await p.addStyleTag({content:'header{display:none}'});await p.evaluate(()=>document.querySelector('#keep').scrollIntoView());await p.waitForTimeout(1500);await p.screenshot(S('mug'))})]);
const art=async(f,w,h,html)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.goto(U+'style.css');await p.setContent(`<base href="${U}"><link rel=stylesheet href=style.css><style>body{margin:0;width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#fbae45}img{position:absolute;max-width:none}</style>`+html,{waitUntil:'networkidle'});await p.waitForTimeout(300);await p.screenshot(S(f));await p.close()};
const fl=(x,y,w,r,s='26px 34px 22px')=>`left:${x}px;top:${y}px;width:${w}px;rotate:${r}deg;filter:drop-shadow(${s} rgba(92,48,4,.42))`;
await art('card',1600,1000,`<img src="i/bag-a.webp" style="${fl(905,150,400,-7)}"><img src="i/bag-c.webp" style="${fl(1235,190,400,9)}"><img src="i/bag-b.webp" style="${fl(1055,215,440,2)}"><img src="i/logo-full.webp" style="${fl(95,80,770,0)}">`);
await art('share',1200,630,`<img src="i/bag-a.webp" style="${fl(700,70,265,-7)}"><img src="i/bag-c.webp" style="${fl(925,90,265,9)}"><img src="i/bag-b.webp" style="${fl(800,105,290,2)}"><img src="i/logo-full.webp" style="${fl(85,30,520,0)}">`);
const c=(f,bg,t,w)=>`<figure style="background:${bg};display:grid;place-items:center;margin:0"><img style="position:static;width:${w}px;height:auto" src="i/${f}.svg"></figure>`;
await art('set',1600,900,`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr;height:900px">${c('fog-city-logo-color','#c4d3d8','',350)}${c('fog-city-logo-one-color-dark','#fff1df','',330)}${c('fog-city-logo-one-color-light','#e4532a','',330)}${c('fog-city-logo-color','#14202b','',350)}${c('icon','#f7f4ee','',240)}${c('fog-city-logo-one-color-light','#35505f','',330)}</div>`);
await b.close()})()
