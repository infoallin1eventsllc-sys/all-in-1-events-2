const {chromium}=(()=>{for(const m of ['playwright','/home/user/meridian-interface-website/node_modules/playwright',require('child_process').execSync('npm root -g').toString().trim()+'/playwright']){try{return require(m)}catch(e){}}throw new Error('playwright not found')})();const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const d=process.argv[2];
const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
await p.goto('file://'+d+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const info=await p.evaluate(()=>{const H=document.documentElement.scrollHeight-innerHeight;
 const els=[...document.querySelectorAll('body > *, main > *')].filter(e=>e.offsetHeight>80&&getComputedStyle(e).position!=='fixed');
 let s=[0];for(const e of els){const top=e.getBoundingClientRect().top+scrollY;const h=e.offsetHeight;
  s.push(top);if(h>innerHeight+60)s.push(top+h-innerHeight);}
 s=s.map(y=>Math.max(0,Math.min(H,Math.round(y)))).sort((a,b)=>a-b);const o=[];for(const y of s)if(!o.length||y-o[o.length-1]>150)o.push(y);
 if(H-o[o.length-1]>120)o.push(H);else o[o.length-1]=H;return {H,stops:o,names:els.map(e=>e.tagName+'.'+e.className+'#'+e.id)}});
console.log(JSON.stringify(info));
const fps=24,hold=2.6,first=3.0,move=1.4,last=3.0;const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const seg=[];let t=0;const S=info.stops;
for(let i=0;i<S.length;i++){const h=i==0?first:(i==S.length-1?last:hold);seg.push({a:t,b:t+h,y0:S[i],y1:S[i]});t+=h;if(i<S.length-1){seg.push({a:t,b:t+move,y0:S[i],y1:S[i+1]});t+=move}}
const T=t,N=Math.round(fps*T);fs.rmSync(d+'/fr2',{recursive:true,force:true});fs.mkdirSync(d+'/fr2');
for(let f=0;f<N;f++){const tt=f/fps;const g=seg.find(s=>tt<s.b)||seg[seg.length-1];const x=ease(Math.min(1,(tt-g.a)/(g.b-g.a)));
 await p.evaluate(y=>scrollTo(0,y),Math.round(g.y0+(g.y1-g.y0)*x));await p.screenshot({path:d+'/fr2/'+String(f).padStart(4,'0')+'.jpg',type:'jpeg',quality:88})}
await b.close();console.log('T',T.toFixed(1),'frames',N)})();
