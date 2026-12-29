#!/usr/bin/env node
// Re-takes the two pictures of Otis's own cards (assets/otis-card.jpg, assets/otis-card-animated.jpg)
// from the website repo. Run it after his card changes.
//   node shoot_cards.cjs /abs/path/to/website-repo
// 3.2 s: the Golden Gate opening of the ad on the "Light and bright" card (live since 29 Dec 2026).
// The simple web server cannot serve part of a file, so the video cannot skip ahead: it plays to the moment, then pauses.
const path=require('path'),http=require('http'),fs=require('fs');
const repo=path.resolve(process.argv[2]||'/home/user/mi-color');const root=path.join(repo,'public');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.mp4':'video/mp4','.woff2':'font/woff2','.vcf':'text/vcard'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
  if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;const b=await require('./pw.cjs').launch();
for(const [name,q,t] of [['otis-card','',3.2],['otis-card-animated','?v=b',8.6]]){
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  await p.goto(`http://127.0.0.1:${port}/card/${q}`,{waitUntil:'load'});
  await p.waitForFunction((t)=>{const v=document.querySelector('.reel video');if(v&&v.currentTime>=t){v.pause();return true}return false},t,{timeout:90000,polling:50});
  await p.waitForTimeout(200);const png=await p.screenshot();
  const q2=await b.newPage({viewport:{width:250,height:541},deviceScaleFactor:2});
  await q2.setContent(`<body style="margin:0"><img src="data:image/png;base64,${png.toString('base64')}" style="display:block;width:250px;height:541px">`);
  await q2.screenshot({path:path.join(__dirname,'..','assets',name+'.jpg'),type:'jpeg',quality:86});await q2.close();await p.close();console.log('shot',name);}
await b.close();srv.close()})();
