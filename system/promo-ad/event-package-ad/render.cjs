// node render.cjs <site dir> <fmt> <outdir> [t,t,t | all] [hook a|b] [more settings, e.g. theme=nye&vo=1]    frames at 30 fps as JPEG (the site dir holds ad.html and fonts/)
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [ROOT,fmt,out,which,hook,more]=process.argv.slice(2);const MIME={html:'text/html',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];
 fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]}});
 p.on('pageerror',e=>console.log('PAGEERR',String(e)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/ad.html#fmt=${fmt}&hook=${hook||'a'}${more?'&'+more:''}`);await p.waitForFunction('window.READY',null,{timeout:30000});
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));fs.writeFileSync(path.join(out,'tl.json'),JSON.stringify(await p.evaluate('window.TL')));
 const dur=await p.evaluate('window.DUR');let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else ts=which.split(',').map(Number);
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,which&&which!=='all'?`t${ts[i].toFixed(2)}.jpg`:`f${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:93})}
 await b.close();srv.close();console.log('done',fmt,ts.length)})();
