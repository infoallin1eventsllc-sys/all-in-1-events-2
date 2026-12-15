// node render.cjs <fmt> <outdir> [t,t,t | all]   frames at 30 fps as JPEG.
// Films the real Meridian Hire board. Start the hiring API first (in its repo: npm run dev:local, port 8787).
// This server serves the room (SITE: room-hire.html + roomfonts/) and passes every other request to the API,
// so the room and the board share one origin and the room can reach into the board's page.
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=process.env.SITE||path.join(__dirname,'site');const API=new URL(process.env.API||'http://127.0.0.1:8787');
const MIME={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',json:'application/json'};
const DROP=['content-security-policy','x-frame-options','cross-origin-opener-policy','cross-origin-resource-policy','origin-agent-cluster','content-length','content-encoding','transfer-encoding'];
const FONTLINK=/<link[^>]+fonts\.googleapis\.com\/css2[^>]*>/g;
const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]);
 if(p==='/room-hire.html'||p.startsWith('/roomfonts/')){const f=path.join(ROOT,p);return fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream','cache-control':'no-store'});r.end(b)})}
 const h={...q.headers,host:API.host};if(h.origin)h.origin=API.origin;if(h.referer)h.referer=API.origin+'/';delete h['accept-encoding'];
 const up=http.request({hostname:API.hostname,port:API.port,path:q.url,method:q.method,headers:h},u=>{const hd={};for(const[k,v]of Object.entries(u.headers))if(!DROP.includes(k))hd[k]=v;
  if(u.headers.location)hd.location=u.headers.location.replace(API.origin,'');
  const ct=u.headers['content-type']||'';if(ct.includes('text/html')){const ch=[];u.on('data',c=>ch.push(c));u.on('end',()=>{const html=Buffer.concat(ch).toString('utf8').replace(FONTLINK,'<link rel="stylesheet" href="/roomfonts/geist.css">').replace(/<link rel="preconnect"[^>]*>/g,'');r.writeHead(u.statusCode,hd);r.end(html)})}
  else{r.writeHead(u.statusCode,hd);u.pipe(r)}});
 up.on('error',e=>{r.writeHead(502);r.end(String(e))});q.pipe(up)});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const [fmt,out,which]=process.argv.slice(2);const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];
 fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,400)));p.on('console',m=>(m.type()==='error'||/^ROOM/.test(m.text()))&&console.log('CONSOLE',m.text().slice(0,300)));
 await p.goto(`http://127.0.0.1:${port}/room-hire.html#fmt=${fmt}${process.env.HASH?'&'+process.env.HASH:''}`);
 await p.waitForFunction('window.READY||window.ERR',null,{timeout:60000});const err=await p.evaluate('window.ERR');if(err){console.log('ERR',err);process.exit(1)}
 await p.evaluate('document.fonts.ready');
 const dur=await p.evaluate('window.DUR');
 let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else ts=which.split(',').map(Number);
 const t0=Date.now();
 // renderAd returns a promise: the real API calls of that moment (apply, move a stage) finish before the frame is taken
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.renderAd(t),ts[i]);const e2=await p.evaluate('window.ERR');if(e2){console.log('ERR',e2);process.exit(1)}
  const name=which&&which!=='all'?`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`:`f${String(i).padStart(4,'0')}.jpg`;await p.screenshot({path:path.join(out,name),type:'jpeg',quality:93});if(i%100===0)console.log(fmt,i,ts.length,((Date.now()-t0)/1000).toFixed(0)+'s')}
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));
 await b.close();srv.close()})();
