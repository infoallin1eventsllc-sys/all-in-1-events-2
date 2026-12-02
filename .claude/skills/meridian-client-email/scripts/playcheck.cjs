#!/usr/bin/env node
// Plays each video link in a real browser, the way a client's tap would: start, run, jump to the middle, run again.
//   node playcheck.cjs URL [URL ...]      prints one JSON line per link; exit 1 if any fails
(async()=>{const b=await require('./pw.cjs').launch();let bad=0;
for(const url of process.argv.slice(2)){
  const p=await b.newPage({viewport:{width:390,height:844}});
  await p.setContent('<video id="v" muted playsinline></video>');
  let r;try{r=await p.evaluate(async(url)=>{const v=document.getElementById('v');const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
    const until=async(f,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(f())return true;await wait(100)}return false};
    v.src=url;const t0=Date.now();await v.play();
    const started=await until(()=>v.currentTime>1.2,20000);const startMs=Date.now()-t0;
    const mid=v.duration*0.6;v.currentTime=mid;
    const jumped=await until(()=>v.currentTime>mid+0.8,20000);
    v.currentTime=Math.max(0,v.duration-1.2);const ended=await until(()=>v.ended||v.currentTime>=v.duration-0.15,20000);
    return {started,startMs,jumped,ended,duration:+v.duration.toFixed(2),size:v.videoWidth+'x'+v.videoHeight,frames:v.webkitDecodedFrameCount,audioBytes:v.webkitAudioDecodedByteCount,error:v.error&&v.error.message}},url)}
  catch(e){r={error:String(e).slice(0,200)}}
  r.ok=!!(r.started&&r.jumped&&r.ended&&!r.error&&r.frames>10);if(!r.ok)bad++;
  console.log(JSON.stringify({url,...r}));await p.close();}
await b.close();process.exit(bad?1:0)})();
