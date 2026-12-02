#!/usr/bin/env node
// Pictures of the email at computer and phone width, and a check that nothing runs off the side.
//   node preview.cjs /abs/path/email.json     ->  out/preview-computer.png, out/preview-phone.png
const path=require('path');const base=path.dirname(path.resolve(process.argv[2]));
(async()=>{const b=await require('./pw.cjs').launch();let bad=0;
for(const [n,w,dsf] of [['computer',760,1],['phone',390,2]]){
  const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:dsf});
  await p.goto('file://'+path.join(base,'out','preview.html'));await p.waitForTimeout(400);
  const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.alt)}));
  const ok=r.sw<=w&&r.broken.length===0;if(!ok)bad++;
  console.log(`${ok?'PASS':'FAIL'} ${n} ${w}px: content width ${r.sw}px, broken pictures ${r.broken.length}`);
  await p.screenshot({path:path.join(base,'out','preview-'+n+'.png'),fullPage:true});await p.close();}
await b.close();process.exit(bad?1:0)})();
