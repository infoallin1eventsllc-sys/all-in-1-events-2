// node render.cjs <fmt> <outdir> [t,t,t | all]   frames at 30 fps as JPEG
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=process.env.SITE||path.join(__dirname,'site');const MIME={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',webp:'image/webp',json:'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const [fmt,out,which]=process.argv.slice(2);const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];
 fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,400)));p.on('console',m=>m.type()==='error'&&console.log('CONSOLE',m.text().slice(0,300)));
 await p.goto(`http://127.0.0.1:${port}/room-crm.html#fmt=${fmt}&preset=${process.env.PRESET||'realestate'}`);
 await p.waitForFunction('window.READY||window.ERR',null,{timeout:30000});const err=await p.evaluate('window.ERR');if(err){console.log('ERR',err);process.exit(1)}
 await p.evaluate('document.fonts.ready');
 const dur=await p.evaluate('window.DUR');fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));
 let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else ts=which.split(',').map(Number);
 const t0=Date.now();
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.renderAd(t),ts[i]);const name=which&&which!=='all'?`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`:`f${String(i).padStart(4,'0')}.jpg`;await p.screenshot({path:path.join(out,name),type:'jpeg',quality:93});if(i%100===0)console.log(fmt,i,ts.length,((Date.now()-t0)/1000).toFixed(0)+'s')}
 console.log('total',await p.evaluate('TOTAL'));await b.close();srv.close()})();
