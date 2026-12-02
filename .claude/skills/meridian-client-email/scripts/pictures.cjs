#!/usr/bin/env node
// Makes the play-button pictures for the email from the sample videos.
//   node pictures.cjs /abs/path/email.json
// For every sample that has "video" (a local file) it takes the frame at "frame_at" seconds (default 1.5),
// lays a play button and the running time over it, and writes the file named in "image" next to the JSON.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const cfgPath=path.resolve(process.argv[2]);const base=path.dirname(cfgPath);const c=JSON.parse(fs.readFileSync(cfgPath,'utf8'));
const abs=p=>path.isAbsolute(p)?p:path.join(base,p);
(async()=>{const b=await require('./pw.cjs').launch();
for(const s of c.samples||[]){ if(!s.video) continue;
  const v=abs(s.video),out=abs(s.image),tmp=out+'.frame.jpg';
  execFileSync('ffmpeg',['-v','error','-y','-ss',String(s.frame_at??1.5),'-i',v,'-frames:v','1','-q:v','2',tmp]);
  const info=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',v]).toString());
  const W=info.streams[0].width,H=info.streams[0].height,d=Math.round(parseFloat(info.format.duration));
  const wide=(s.layout||'side')==='wide';const w=wide?560:240,h=Math.round(w*H/W);
  const dur=Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
  const html=`<!doctype html><meta charset="utf-8"><style>body{margin:0}#t{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#000}
#t img{display:block;width:100%;height:100%;object-fit:cover}.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,23,42,.10),rgba(15,23,42,.28))}
.pb{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.35)}
.pb:after{content:"";position:absolute;left:30px;top:22px;border-left:25px solid #0f172a;border-top:16px solid transparent;border-bottom:16px solid transparent}
.d{position:absolute;left:12px;bottom:12px;background:rgba(15,23,42,.86);color:#fff;font:700 13px/1 Arial;padding:7px 10px;border-radius:6px}</style>
<div id="t"><img src="file://${tmp}"><div class="sh"></div><div class="pb"></div><div class="d">Watch &middot; ${dur}</div></div>`;
  const page=path.join(base,'out','_pic.html');fs.mkdirSync(path.dirname(page),{recursive:true});fs.writeFileSync(page,html);
  const p=await b.newPage({viewport:{width:700,height:900},deviceScaleFactor:2});
  await p.goto('file://'+page);await p.waitForFunction(()=>document.images[0].complete&&document.images[0].naturalWidth>0);
  await p.locator('#t').screenshot({path:out,type:'jpeg',quality:86});await p.close();fs.unlinkSync(tmp);fs.unlinkSync(page);
  console.log('picture',out,`${w*2}x${h*2}`,dur);
}
await b.close()})();
