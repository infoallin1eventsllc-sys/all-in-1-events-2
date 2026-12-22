// node render.cjs <site dir> <style> <fmt> <outdir> [t,t,t | all] [preset]   frames at 30 fps as JPEG
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const [ROOT,style,fmt,out,which,preset]=process.argv.slice(2);
const MIME={html:'text/html',woff2:'font/woff2',png:'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];
 fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]}});
 p.on('pageerror',e=>console.log('PAGEERR',String(e)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/ending.html#style=${style}&fmt=${fmt}&preset=${preset||'realestate'}${process.env.MARK?'&mark='+process.env.MARK:''}`);
 await p.waitForFunction('window.READY',null,{timeout:30000});
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));
 const dur=await p.evaluate('window.DUR');let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else ts=which.split(',').map(Number);
 const [pn,pc]=(process.env.PART||'0/1').split('/').map(Number),from=+(process.env.FROM||0);   // PART=0/4 .. 3/4: one of four at once, every 4th frame; FROM skips frames already made
 for(let i=from+pn;i<ts.length;i+=pc){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,which&&which!=='all'?`t${ts[i].toFixed(2)}.jpg`:`f${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:93})}
 await b.close();srv.close();console.log('done',style,fmt,ts.length)})();
