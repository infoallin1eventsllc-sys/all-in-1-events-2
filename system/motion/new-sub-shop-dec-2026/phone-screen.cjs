// frame-by-frame recording: page clock, both films and every css movement are stepped by hand, so no dropped frames
const {chromium}=require('playwright'),fs=require('fs');const PREVIEW=process.argv[2]==='p',K=+process.argv[3]||0,Z=+process.argv[4]||1,O='../reel2/scr';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:823},deviceScaleFactor:1.6});p.on('pageerror',e=>console.log('ERR',e.message));
await p.clock.install({time:new Date('2026-12-30T20:10:00Z')});await p.addInitScript(()=>{window.__v=[];const c=document.createElement.bind(document);document.createElement=(t,...a)=>{const e=c(t,...a);if(String(t).toLowerCase()==='video')__v.push(e);return e};HTMLMediaElement.prototype.play=function(){return Promise.resolve()}});
await p.goto('http://127.0.0.1:4899/demos/big-boy-subs/index.html');await p.addStyleTag({content:'#meridian-demo-bar{display:none!important}body{padding-top:0!important}.nav{top:0!important}html{scroll-behavior:auto!important}#dot{position:fixed;z-index:99;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 0 2px rgba(11,47,66,.55),0 4px 14px rgba(0,0,0,.35);opacity:0;pointer-events:none}'});
await p.evaluate(async()=>{const d=document.createElement('div');d.id='dot';document.body.append(d);document.querySelectorAll('img').forEach(i=>i.loading='eager');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));await Promise.all(__v.map(v=>v.readyState>=3?0:new Promise(r=>v.addEventListener('canplaythrough',r,{once:true}))))});
const io=x=>x<=0?0:x>=1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const y=await p.evaluate(()=>{const t=(s,o)=>Math.round(document.querySelector(s).getBoundingClientRect().top+scrollY-o);return{add:t('#add',560),picks:t('#cards',150),third:t('#cards article:nth-child(3)',150),sides:t('#sides',110)}});console.log(y);
const FPS=24,END=3.6,SP=1.78,fd=8.0,HOLD=.7;
const scroll=[[5.3,6.1,0,y.add],[7.1,8.2,y.add,y.picks],[8.7,9.7,y.picks,y.third],[10.0,10.9,y.third,y.sides]];
const taps=[[6.5,'#add'],[11.3,'#sidelist [data-add=chips]'],[12.1,'#cart'],[13.6,'.pay .btn'],[14.6,'#co [type=submit]']];const done=new Set();let ended=false;
const N=Math.round(END*FPS);for(let i=0;i<N;i++){const t=i/FPS,ft=Math.min(Math.max(0,t-HOLD)*SP,fd-.05);
 let sy=0;for(const[a,z,f,g]of scroll)if(t>=a)sy=f+(g-f)*io((t-a)/(z-a));
 const tap=taps.find(k=>t>=k[0]-.28&&t<k[0]+.3);
 const shot=PREVIEW?i%14===0:(i>=Math.floor(N*K/Z)-1&&i<Math.floor(N*(K+1)/Z));
 await p.evaluate(async([ft,t,sy,ended,sel,dt,tray,shot])=>{const seek=(v,x)=>new Promise(r=>{if(Math.abs(v.currentTime-x)<.004)return r();v.addEventListener('seeked',r,{once:true});v.currentTime=x});
  if(!shot&&!ended)__v.forEach(v=>{if(v.src.includes('sub-cut'))v.currentTime=ft});
  if(shot)await Promise.all(__v.map(v=>v.src.includes('sub-cut')?(ended?0:seek(v,ft)):sy>700?0:seek(v,(t%(v.duration-.05)))));window.scrollTo(0,sy);const T=document.getElementById('tray');if(tray!==null&&!T.hidden)T.scrollTop=tray*(T.scrollHeight-T.clientHeight);
  const d=document.getElementById('dot');if(sel){const q=document.querySelector(sel).getBoundingClientRect();d.style.left=q.left+q.width/2+'px';d.style.top=q.top+q.height/2+'px';d.style.opacity=dt<0?1+dt/.28:1-dt/.3;d.style.transform=`scale(${dt<0?1.25+dt*-.6:.92+dt})`}else d.style.opacity=0},[ft,t,sy,ended,tap&&!(done.has(tap[1])&&['#co [type=submit]','.pay .btn'].includes(tap[1]))?tap[1]:null,tap?t-tap[0]:0,t>13.8&&t<14.75?io((t-13.85)/.45):null,shot]);
 if(!ended&&(t-HOLD)*SP>=fd-.05){ended=true;await p.evaluate(()=>__v.find(v=>v.src.includes('sub-cut')).dispatchEvent(new Event('ended')))}
 for(const k of taps)if(t>=k[0]&&!done.has(k[1])){done.add(k[1]);await p.evaluate(s=>{document.querySelector(s).click();document.activeElement&&document.activeElement.blur()},k[1])}
 if(!PREVIEW&&i>=Math.floor(N*(K+1)/Z)-1)  {if(i>=Math.floor(N*(K+1)/Z)){break}}
 await p.clock.runFor(i%3===2?41:42);await p.evaluate(()=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=(a.__t=(a.__t||0)+41.67)}));
 if(PREVIEW?i%14===0:(i>=Math.floor(N*K/Z)&&i<Math.floor(N*(K+1)/Z)))await p.screenshot({path:`${O}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95});}
console.log('frames',N);await b.close()})()
