// Stills of every scene, for the check before recording.
//   node stills.cjs SITE_DIR OUT_PREFIX [phone]   writes OUT_PREFIX-0.jpg ... (one per scene, then the first section)
// Look at every picture: words and object must not overlap, every label readable, the watermark present.
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [dir,outp,mode]=process.argv.slice(2);
const srv=http.createServer((q,r)=>{const p=path.join(dir,decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html');fs.readFile(p,(e,b)=>{if(e){r.writeHead(404);return r.end()}const T={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png'};r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await pw.chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(mode==='phone'?{viewport:{width:390,height:844},deviceScaleFactor:1}:{viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.addInitScript(()=>{window.__RECORD=true});await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);await p.waitForFunction(()=>window.__ready===true,null,{timeout:30000}).catch(()=>{});
await p.evaluate(()=>document.fonts.ready);
const ys=await p.evaluate(()=>{const st=document.getElementById('stage');const span=st.offsetHeight-innerHeight;const n=+getComputedStyle(document.documentElement).getPropertyValue('--n');return Array.from({length:n},(_,i)=>Math.round(st.offsetTop+i/(n-1)*span)).concat([document.getElementById('services').offsetTop-70])});
for(let i=0;i<ys.length;i++){await p.evaluate(([y,t])=>{scrollTo(0,y);for(let k=0;k<6;k++)window.__frame(t+k*0.05)},[ys[i],1+i]);await p.screenshot({path:`${outp}-${i}.jpg`,quality:80,type:'jpeg'})}
console.log('errors',JSON.stringify(errs));await b.close();srv.close()})();
