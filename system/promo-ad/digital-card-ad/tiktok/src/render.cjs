const {chromium}=require('/home/user/mi-color/node_modules/playwright');const fs=require('fs');
const [out,...ts]=process.argv.slice(2);const DUR=+(process.env.DUR||14.6);
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});fs.mkdirSync(out,{recursive:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/tt.html');await p.evaluate(()=>window.ready);await p.waitForTimeout(200);
const list=ts.length?ts.map(Number):[...Array(Math.round(DUR*30)).keys()].map(f=>f/30);
for(let i=0;i<list.length;i++){await p.evaluate(t=>window.render(t),list[i]);
 await p.screenshot({path:out+'/'+(ts.length?'t'+list[i].toFixed(2).padStart(5,'0'):String(i).padStart(4,'0'))+'.jpg',type:'jpeg',quality:93});}
await b.close();console.log(list.length,errs.join('|'))})();
