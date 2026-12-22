// [SKY=<eventframes.sh output>] [PART=0/4 renders one quarter, run four at once] [VO=<seconds of each voice line, JSON file>]
// [COVER=1] leaves out the closing headline: the still under the cover's own words
// node eventrender.cjs <outdir> [t,t,t | all]      frames of events.html (the event planner ad, six events) at 30 fps as JPEG; writes cues.json and tl.json beside them
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [out,which]=process.argv.slice(2);const MIME={html:'text/html',svg:'image/svg+xml',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u.startsWith('/sky/')?path.join(process.env.SKY,u.slice(5)):path.join(__dirname,u);fs.readFile(f,(e,b)=>{if(e){console.log('MISSING',u);r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream','cache-control':'max-age=600'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('PAGEERR',String(e)));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto(`http://127.0.0.1:${srv.address().port}/events.html#cover=${process.env.COVER||''}${process.env.VO?'&vo='+encodeURIComponent(fs.readFileSync(process.env.VO,'utf8')):''}`);await p.waitForFunction('window.READY',null,{timeout:30000});
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));fs.writeFileSync(path.join(out,'tl.json'),JSON.stringify(await p.evaluate('window.TL')));
 const dur=await p.evaluate('window.DUR'),all=!which||which==='all';const ts=all?[...Array(Math.round(dur*30))].map((_,i)=>i/30):which.split(',').map(Number);
 const [pn,pc]=(process.env.PART||'0/1').split('/').map(Number);
 for(let i=Math.floor(ts.length*pn/pc);i<Math.floor(ts.length*(pn+1)/pc);i++){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,all?`f${String(i).padStart(4,'0')}.jpg`:`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`),type:'jpeg',quality:all?93:80})}
 await b.close();srv.close();console.log('done',ts.length,'dur',dur)})();
