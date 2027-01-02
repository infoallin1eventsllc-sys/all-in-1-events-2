// [F=9x16|1x1|16x9] [SKY=<clips.sh output>] [PART=0/4] [COVER=1] node render.cjs <out dir> <t,t,t | all>   frames at 30 fps as JPEG; writes tl.json and cues.json
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [out,which]=process.argv.slice(2),F=process.env.F||'9x16',M={html:'text/html',woff2:'font/woff2',jpg:'image/jpeg',png:'image/png'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=u.startsWith('/sky/')?path.join(process.env.SKY,u.slice(5)):path.join(__dirname,u);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':M[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']}),p=await b.newPage({viewport:F==='16x9'?{width:1920,height:1080}:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',String(e)));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.goto(`http://127.0.0.1:${srv.address().port}/ad.html#f=${F}${process.env.COVER?'&cover='+process.env.COVER:''}`);await p.waitForFunction('window.READY',null,{timeout:20000});
fs.writeFileSync(out+'/cues.json',JSON.stringify(await p.evaluate('CUES')));fs.writeFileSync(out+'/tl.json',JSON.stringify(await p.evaluate('TL')));
const all=which==='all',ts=all?Array.from({length:Math.round(await p.evaluate('DUR')*30)},(_,i)=>i/30):which.split(',').map(Number),[n,c]=(process.env.PART||'0/1').split('/').map(Number);
for(let i=Math.floor(ts.length*n/c);i<Math.floor(ts.length*(n+1)/c);i++){await p.evaluate(t=>render(t),ts[i]);await p.screenshot({path:`${out}/${all?'f'+String(i).padStart(4,'0'):'t'+ts[i].toFixed(2).padStart(5,'0')}.jpg`,...(F==='1x1'?{clip:{x:0,y:420,width:1080,height:1080}}:{}),type:'jpeg',quality:all?93:82})}
await b.close();srv.close()})();
