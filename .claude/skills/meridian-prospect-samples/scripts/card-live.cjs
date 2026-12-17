// Live card layers: the card with an empty video area (under) and its watermark and sound button (over).
// The card's still caption is left out: the ad playing in the video area carries its own words and end card.
// usage: node card-live.cjs /abs/lead/out   -> card/live-under.png, card/live-over.png, card/live-rect.json (2x pixels)
const {chromium}=(()=>{for(const m of ['playwright','/home/user/meridian-interface-website/node_modules/playwright',require('child_process').execSync('npm root -g').toString().trim()+'/playwright']){try{return require(m)}catch(e){}}throw new Error('playwright not found')})();const fs=require('fs');const d=process.argv[2];
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});await p.goto('file://'+d+'/card/card.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const e=document.querySelector('.reel');const q=e.getBoundingClientRect();return {x:Math.round(q.x*2),y:Math.round(q.y*2),w:Math.round(q.width*2),h:Math.round(q.height*2)}});
await p.addStyleTag({content:'.reel img,.reel .cap,.reel .snd{visibility:hidden}.reel{background:#000}.reel::after{display:none}.wm{visibility:hidden}'});
await p.screenshot({path:d+'/card/live-under.png'});
await p.addStyleTag({content:'html,body,.page{background:transparent!important}.page>*{visibility:hidden}.reel{visibility:visible!important;background:transparent!important}.reel .snd{visibility:visible}.reel::after{display:none}.wm{visibility:visible!important}'});
await p.screenshot({path:d+'/card/live-over.png',omitBackground:true});
fs.writeFileSync(d+'/card/live-rect.json',JSON.stringify(r));await b.close();console.log('card layers',JSON.stringify(r))})();
