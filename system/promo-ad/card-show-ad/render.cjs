// CLIPS=<folder with ad/, hook/, surf/ frames> [PART=0/4] node render.cjs <outdir> <all|t,t,t>     30 fps JPEG frames, cues.json and tl.json
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [out,which]=process.argv.slice(2),M={html:'text/html',js:'text/javascript',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u.startsWith('/sky/')?path.join(process.env.CLIPS,u.slice(5)):path.join(__dirname,u);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':M[f.split('.').pop()]||''});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']}),p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',String(e)));p.on('response',r=>r.status()>=400&&console.log(r.status(),r.url()));await p.goto(`http://127.0.0.1:${srv.address().port}/ad.html${process.env.COVER?"#cover":""}`);await p.waitForFunction('window.READY',null,{timeout:30000});
fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));fs.writeFileSync(path.join(out,'tl.json'),JSON.stringify(await p.evaluate('window.TL')));
const all=which==='all',dur=await p.evaluate('window.DUR'),ts=all?Array.from({length:Math.round(dur*30)},(_,i)=>i/30):which.split(',').map(Number),[a,n]=(process.env.PART||'0/1').split('/').map(Number);
for(let i=a;i<ts.length;i+=n){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,all?`f${String(i).padStart(4,'0')}.jpg`:`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`),type:'jpeg',quality:all?93:80})}
await b.close();srv.close();console.log('done',ts.length,'dur',dur)})();
