const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,dir,out]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1026,height:999}});
for(const [n,o] of [['color','spectrum'],...['aurora','electric','sunrise','chrome','gold','ivory'].map(x=>[x,x])]){await p.setContent('<style>*{margin:0}svg{display:block;width:1026px;height:999px}</style>'+fs.readFileSync(`${dir}/meridian-mark-${n}.svg`,'utf8'));await p.screenshot({path:`${out}/mark-${o}.png`,omitBackground:true})}
await b.close()})()
