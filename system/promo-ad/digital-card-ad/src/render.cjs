// node render.cjs FMT OUTDIR [times...]  -> frames (jpeg) ; no times = all 540 frames; FMT end -> end text pngs
const {chromium}=require('/home/user/mi-color/node_modules/playwright');const fs=require('fs');
const [fmt,out,...ts]=process.argv.slice(2);const S={'9x16':[540,960],'4x5':[540,675],'1x1':[540,540],'16x9':[960,540]}[fmt];
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:S[0],height:S[1]},deviceScaleFactor:2});fs.mkdirSync(out,{recursive:true});
if(process.env.END){await p.goto('file://'+__dirname+'/ad.html#fmt='+fmt+'&mode=end');await p.evaluate(()=>window.ready);await p.waitForTimeout(200);
 await p.screenshot({path:out+'/end-'+fmt+'.png',omitBackground:true});await b.close();return;}
await p.goto('file://'+__dirname+'/ad.html#fmt='+fmt);await p.evaluate(()=>window.ready);await p.waitForTimeout(200);
const list=ts.length?ts.map(Number):[...Array(540).keys()].map(f=>f/30);
for(let i=0;i<list.length;i++){await p.evaluate(t=>window.render(t),list[i]);
 await p.screenshot({path:out+'/'+(ts.length?'t'+list[i].toFixed(1):String(i).padStart(4,'0'))+'.jpg',type:'jpeg',quality:93});}
await b.close();console.log(fmt,list.length)})();
