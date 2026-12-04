const {chromium}=require('/home/user/meridian-interface-website/node_modules/playwright');const fs=require('fs');const d=process.argv[2],fps=24,T=15;
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('file://'+d+'/ad.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);fs.mkdirSync(d+'/fr',{recursive:true});
const cues=await p.evaluate(()=>window.CUES||[]);if(cues.length)fs.writeFileSync(d+'/cues.json',JSON.stringify(cues));else if(fs.existsSync(d+'/cues.json'))fs.unlinkSync(d+'/cues.json');
const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
for(let f=0;f<fps*T;f++){if(only&&!only.includes(f))continue;await p.evaluate(t=>window.render(t),f/fps);await p.screenshot({path:d+'/fr/'+String(f).padStart(4,'0')+'.jpg',type:'jpeg',quality:90})}
await b.close();console.log('done')})();
