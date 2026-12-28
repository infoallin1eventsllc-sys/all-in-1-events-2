// [INK=sunset|emerald|coral|rainbow|violet|aqua]  LOOK=ink in other colours (inkcolors.py makes the frames); with LOOK=paper: red|blue|yellow|carbon
// [TRADE=home|salon|auto|remodel|cafe|garden|wash|detail]  whose business the mock-ups show
// [COVER=1]  bbq, fashion, staffing and startup: a still without the words, for the cover
// [LOOK=ink|paper|shops|wall|wash|detail|trades|bbq|fashion|staffing|startup SKY=<posterframes.sh output> for v=first]
// [SKY=<skyframes.sh output> for v=day, <roomframes.sh output> for BG=rooms, <coastframes.sh output> for BG=coast] [PART=0/4 renders one quarter, run four at once]
// [BG=globe|ribbon|street|stage|show|rooms|coast|niche|tuscan (day only, SKY=<work>/sky from tuscanframes.sh)] node render.cjs <v: lineup|day|first> <fmt> <outdir> [t,t,t | all] [hook a|b]    frames at 30 fps as JPEG; writes cues.json and tl.json beside them
const http=require('http'),fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [v,fmt,out,which,hook]=process.argv.slice(2);const ROOT=__dirname;const MIME={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=process.env.SKY&&u.startsWith('/sky/')?path.join(process.env.SKY,u.slice(5)):path.join(ROOT,u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const S={'9x16':[1080,1920],'4x5':[1080,1350],'1x1':[1080,1080],'16x9':[1920,1080]}[fmt];if(!S||(v!=='lineup'&&fmt!=='9x16')){console.log('only lineup is laid out for the other shapes');process.exit(1)}
 fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch({args:['--force-color-profile=srgb']});const p=await b.newPage({viewport:{width:S[0],height:S[1]}});
 p.on('pageerror',e=>console.log('PAGEERR',String(e)));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto(`http://127.0.0.1:${srv.address().port}/ad.html#v=${v}&fmt=${fmt}&hook=${hook||'a'}&bg=${process.env.BG||'globe'}${process.env.SKY?'&sky=film':''}${process.env.LOOK?'&look='+process.env.LOOK:''}${process.env.TRADE?'&trade='+process.env.TRADE:''}${process.env.INK?'&ink='+process.env.INK:''}${process.env.COVER?'&cover=1':''}`);await p.waitForFunction('window.READY',null,{timeout:30000});
 fs.writeFileSync(path.join(out,'cues.json'),JSON.stringify(await p.evaluate('window.CUES')));fs.writeFileSync(path.join(out,'tl.json'),JSON.stringify(await p.evaluate('window.TL')));
 const dur=await p.evaluate('window.DUR');let ts;if(!which||which==='all'){ts=[];for(let i=0;i<Math.round(dur*30);i++)ts.push(i/30)}else if(which==='auto'){const tl=await p.evaluate('window.TL');ts=[];for(const k of ['hook','web','ad','card','crm','hire','all']){ts.push(tl[k]+.9,tl[k]+2.3)}ts.push(tl.cut-.2)}else ts=which.split(',').map(Number);
 const [pn,pc]=(process.env.PART||'0/1').split('/').map(Number);
 for(let i=Math.floor(ts.length*pn/pc);i<Math.floor(ts.length*(pn+1)/pc);i++){await p.evaluate(t=>window.render(t),ts[i]);await p.screenshot({path:path.join(out,which&&which!=='all'?`t${ts[i].toFixed(2).padStart(5,'0')}.jpg`:`f${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:which&&which!=='all'?80:93})}
 await b.close();srv.close();console.log('done',v,fmt,ts.length,'dur',dur)})();
