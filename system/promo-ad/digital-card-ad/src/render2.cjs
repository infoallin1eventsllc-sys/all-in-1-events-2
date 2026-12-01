// voiceover cut: scenes stretched to the voice. node render2.cjs FMT OUTDIR [times(new)...]
const {chromium}=require('/home/user/mi-color/node_modules/playwright');const fs=require('fs');
const [fmt,out,...ts]=process.argv.slice(2);const S0={'9x16':[540,960],'4x5':[540,675],'1x1':[540,540],'16x9':[960,540]}[fmt];
const A=[0,3,6,9,12,15,18],S=process.env.SCN?process.env.SCN.split(',').map(Number):[0,4.7,8.7,13.7,18.0,22.6,28.7];const SE=S[6];
const old=t=>{for(let k=0;k<6;k++)if(t<S[k+1])return A[k]+(t-S[k])*(A[k+1]-A[k])/(S[k+1]-S[k]);return 18+(t-SE)};
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:S0[0],height:S0[1]},deviceScaleFactor:2});fs.mkdirSync(out,{recursive:true});
await p.goto('file://'+__dirname+'/ad.html#fmt='+fmt);await p.evaluate(()=>window.ready);
await p.evaluate(t0=>{window.REEL={dir:'img/reel2/',t0,n:735}},2.9*S[1]/3);await p.waitForTimeout(200);
const N=Math.round(SE*30);const list=ts.length?ts.map(Number):[...Array(N).keys()].map(f=>f/30);
for(let i=0;i<list.length;i++){await p.evaluate(([a,b])=>window.render(a,b),[old(list[i]),list[i]]);
 await p.screenshot({path:out+'/'+(ts.length?'t'+list[i].toFixed(1):String(i).padStart(4,'0'))+'.jpg',type:'jpeg',quality:93});}
await b.close();console.log(fmt,list.length)})();
