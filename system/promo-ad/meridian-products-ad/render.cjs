// node render.cjs <v: lineup|day|first> <fmt> <outdir> [t,t,t | all] [hook a|b]    frames at 30 fps as JPEG; writes cues.json and tl.json beside them
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [v,fmt,out,which,hook]=process.argv.slice(2);const ROOT=__dirname;const MIME={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const S={'9x16':[1080,1920]}[fmt];if(!S){console.log('only 9x16 is laid out so far');process.exit(1)}
 fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]}});
 p.on('pageerror',e=>console.log('PAGEERR',String(e)));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto(`http://127.0.0.1:${srv.address().port}/ad.html#v=${v}&fmt=${fmt}&hook=${hook||'a'}`);await p.waitForFunction('window.READY',null,{timeout:30000});
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));fs.writeFileSync(path.join(out,'tl.json'),JSON.stringify(await p.evaluate('window.TL')));
 const dur=await p.evaluate('window.DUR');let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else if(which==='auto'){const tl=await p.evaluate('window.TL');ts=[];for(const k of ['hook','web','ad','card','crm','hire','all']){ts.push(tl[k]+.9,tl[k]+2.3)}ts.push(tl.cut-.2)}else ts=which.split(',').map(Number);
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,which&&which!=='all'?`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`:`f${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:which&&which!=='all'?80:93})}
 await b.close();srv.close();console.log('done',v,fmt,ts.length,'dur',dur)})();
