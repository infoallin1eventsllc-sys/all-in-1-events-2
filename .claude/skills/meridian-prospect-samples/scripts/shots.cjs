const {chromium}=(()=>{for(const m of ['playwright','/home/user/meridian-interface-website/node_modules/playwright',require('child_process').execSync('npm root -g').toString().trim()+'/playwright']){try{return require(m)}catch(e){}}throw new Error('playwright not found')})();
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
for(const d of process.argv.slice(2)){
 for(const [n,w,h,s,f] of [['desk-top',1280,800,1,'site/index.html'],['phone-top',390,844,2,'site/index.html'],['card',390,844,2,'card/card.html']]){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});await p.goto('file://'+d+'/out/'+f+(f.startsWith('site')?'#static':''));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
  await p.screenshot({path:d+'/out/'+n+'.jpg',type:'jpeg',quality:85});
  if(n==='desk-top'){await p.screenshot({path:d+'/out/desk-full.jpg',type:'jpeg',quality:70,fullPage:true});
   const ow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(ow)console.log('OVERFLOW desk',d)}
  if(n==='phone-top'){const ow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(ow)console.log('OVERFLOW phone',d);
   await p.screenshot({path:d+'/out/phone-full.jpg',type:'jpeg',quality:60,fullPage:true})}
  await p.close()}}
await b.close();console.log('ok')})();
