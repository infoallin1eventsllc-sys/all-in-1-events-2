const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const F=[['9x16',1080,1920,930,64,34],['4x5',1080,1350,630,60,32],['1x1',1080,1080,560,56,30],['16x9',1920,1080,560,56,30]];
for(const [n,w,h,top,ns,l] of F){const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('file://'+__dirname+'/plate.html#w='+w+'&h='+h+'&top='+top+'&n='+ns+'&l='+l);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const e=document.getElementById('p').getBoundingClientRect();return [e.top,e.bottom]});console.log(n,r);
await p.screenshot({path:'plate-'+n+'.png',omitBackground:true});await p.close();}
await b.close();})();
