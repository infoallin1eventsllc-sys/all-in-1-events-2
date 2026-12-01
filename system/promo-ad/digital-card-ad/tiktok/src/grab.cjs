const {chromium}=require('/home/user/mi-color/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
await p.goto('http://localhost:4799/card/?v=b',{waitUntil:'networkidle'});
await p.evaluate(()=>{const v=document.querySelector('video');v.pause();v.style.visibility='hidden'});await p.waitForTimeout(500);
await p.screenshot({path:'img/card.png'});
const r=await p.evaluate(()=>{const q=s=>{const e=document.querySelector(s).getBoundingClientRect();return [e.x,e.y,e.width,e.height].map(Math.round)};
 return {reel:q('.reel'),call:q('.pill[href^="tel"]'),email:q('.pill[href^="mailto"]'),book:q('.pill.book'),save:q('.dots a.save'),text:q('.dots a[href^="sms"]'),snd:q('.snd'),cta:q('.cta'),src:document.querySelector('video').getAttribute('src')}});
console.log(JSON.stringify(r));await b.close()})();
