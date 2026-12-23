const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.join(__dirname,'site');const MIME={html:'text/html',png:'image/png',jpg:'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const [out,which,fmt='9x16']=process.argv.slice(2);const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]},deviceScaleFactor:1});p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,300)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/s3f.html#fmt=${fmt}`);await p.waitForFunction('window.READY',null,{timeout:60000});const dur=await p.evaluate('window.DUR');
 let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else ts=which.split(',').map(Number);
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,which&&which!=='all'?`t${ts[i].toFixed(2)}.jpg`:`f${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:93})}
 console.log('frames',ts.length);await b.close();srv.close()})();
