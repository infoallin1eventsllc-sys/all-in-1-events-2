#!/usr/bin/env node
// Makes the cover picture for a finished video (the picture a profile grid, a feed or an email shows before it plays).
//   node cover.cjs /abs/video.mp4 --at 21.3 --headline "Event|Package" [options]
//   node cover.cjs /abs/video.mp4 --first        only reports whether the video opens on a blank frame
// Writes <video>-cover.jpg (the video's own size) and <video>-cover-check.jpg (how each grid crops it) next to the video.
// Options:
//   --still PATH      a picture of the same size to use instead of the frame at --at (for example the scene without its own headline)
//   --at S            second of the finished video the picture is taken from (required)
//   --headline "A|B"  two to four words; | starts a new line (required)
//   --plate bottom|top  where the name plate sits. bottom is the standard; top when the frame's own words are at the top
//   --edge N          where the plate meets the picture, in px on a 1080-wide frame (default bottom 1198, top 620 for 9:16)
//   --shift N         move the frame up (negative) or down, px on a 1080-wide frame
//   --zoom Z --fx 0.5 --fy 0.5   enlarge the frame around a point (fractions of the frame)
//   --tag "TEXT"      small line above the headline (default MERIDIAN INTERFACE); --sample puts SAMPLE in front of it
//   --mark PATH|none  small logo beside the tag (default: Otis's mark from the brand skill, never redrawn)
//   --ink #0f172a --fg #ffffff --muted #cbd5e1 --font /abs/font.woff2 --weight 800   a client's own brand for paid work
//   --out /abs/cover.jpg
//   --bake [S]        also write <video>-with-cover.mp4: the same video with the cover held for S seconds (default 0.5)
//                     at the very start, sound moved by the same amount, so every app shows the cover before it plays.
//                     The cover dissolves into the ad over --fade seconds (default 0.2; 0 for a cut). --crf, --maxrate set quality.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const a=process.argv.slice(2);if(!a[0]){console.error('usage: cover.cjs video.mp4 --at S --headline "A|B"');process.exit(2)}
const video=path.resolve(a[0]);const o={};for(let i=1;i<a.length;i++){if(a[i].startsWith('--')){const k=a[i].slice(2);if(i+1<a.length&&!/^--[a-z]/.test(a[i+1])){o[k]=a[++i]}else o[k]=true}}
const skills=path.resolve(__dirname,'..','..');
const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',video]).toString());
const VW=probe.streams[0].width,VH=probe.streams[0].height,DUR=parseFloat(probe.format.duration);
// How much is going on in a frame: the spread of its brightness, 0 (one flat colour) to about 80 (a busy photo).
function spread(t){const raw=execFileSync('ffmpeg',['-v','error','-ss',String(t),'-i',video,'-frames:v','1','-vf','scale=96:-2,format=gray','-f','rawvideo','-'],{maxBuffer:1<<24});
  let s=0,s2=0;for(const v of raw){s+=v;s2+=v*v}const m=s/raw.length;return Math.sqrt(Math.max(0,s2/raw.length-m*m))}
const first=spread(0);
if(o.first){console.log(JSON.stringify({video,first_frame_spread:+first.toFixed(1),blank:first<12}));if(first<12)console.log('WARN the video opens on a blank or near-blank frame: apps that choose their own picture will show it.');process.exit(0)}
if(o.at===undefined||!o.headline){console.error('--at and --headline are required');process.exit(2)}
const at=parseFloat(o.at);if(!(at>=0&&at<DUR)){console.error('--at must be inside the video (0 to '+DUR.toFixed(1)+')');process.exit(2)}
const words=String(o.headline).replace(/\|/g,' ').trim().split(/\s+/).length;
if(words>4)console.log('WARN the headline has '+words+' words; the standard is two to four.');
const k=1080/Math.min(VW,VH);const W=Math.round(VW*k),H=Math.round(VH*k),S=1080;   // cover is at least 1080 on its short side
const out=path.resolve(o.out||video.replace(/\.[^.]+$/,'')+'-cover.jpg');const check=out.replace(/\.jpe?g$/i,'')+'-check.jpg';
const tmp=out+'.frame.png';execFileSync('ffmpeg',o.still?['-v','error','-y','-i',path.resolve(o.still),'-frames:v','1',tmp]:['-v','error','-y','-ss',String(at),'-i',video,'-frames:v','1',tmp]);
if(spread(at)<12)console.log('WARN the chosen frame is nearly blank; pick another second.');
const tall=W/H<=0.75, wide=W/H>1.1;
const safe=tall?{x:0,y:(H-W*4/3)/2,w:W,h:W*4/3}:wide?{x:0,y:0,w:W,h:H}:{x:(W-H*.75)/2,y:0,w:H*.75,h:H};   // what a 3:4 profile grid keeps
const plate=o.plate==='top'?'top':'bottom';
const edge=o.edge!==undefined?parseFloat(o.edge):plate==='bottom'?(tall?(H+W)/2-.28*S:H-.30*S):(tall?.574*S:.30*S);
const lim=plate==='bottom'?{t:edge+.02*S,b:tall?(H+W)/2-.03*S:H-.05*S}:{t:safe.y+(tall?.03:.05)*S,b:edge-.045*S};
const mark=o.mark==='none'?null:path.resolve(o.mark||path.join(skills,'meridian-brand/assets/logo/meridian-mark.png'));
const font=path.resolve(o.font||path.join(skills,'meridian-prospect-samples/scripts/hanken-grotesk-var-latin.woff2'));
const tag=(o.sample?'SAMPLE \u00b7 ':'')+(o.tag||'MERIDIAN INTERFACE');
const ink=o.ink||'#0f172a',fg=o.fg||'#ffffff',muted=o.muted||'#cbd5e1';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lines=String(o.headline).split('|').map(s=>s.trim()).filter(Boolean);
const zoom=parseFloat(o.zoom||1),fx=parseFloat(o.fx||.5),fy=parseFloat(o.fy||.5),shift=parseFloat(o.shift||0);
const padX=safe.x+.065*S;
const html=`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:H;src:url("file://${font}");font-weight:100 900}
*{margin:0;box-sizing:border-box}body{background:#000}
#c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${ink}}
#f{position:absolute;left:0;top:${shift}px;width:${W}px;height:${H}px;transform:scale(${zoom});transform-origin:${fx*100}% ${fy*100}%}
#p{position:absolute;left:0;right:0;${plate==='bottom'?`top:${edge-.13*S}px;bottom:0;background:linear-gradient(180deg,transparent,${ink} ${.13*S}px)`:`top:0;height:${edge+.02*S}px;background:linear-gradient(0deg,transparent,${ink} ${.06*S}px)`}}
#t{position:absolute;left:${padX}px;width:${safe.w-.13*S}px;${plate==='bottom'?`top:${lim.t}px`:`bottom:${H-lim.b}px`}}
.tag{display:flex;align-items:center;gap:${.014*S}px;font:700 ${.0215*S}px/1 H,Arial,sans-serif;letter-spacing:.22em;color:${muted};margin-bottom:${.016*S}px;white-space:nowrap}
.tag img{height:${.04*S}px;width:auto;display:block}
h1{font:${o.weight||800} 100px/1.02 H,Arial,sans-serif;letter-spacing:-.02em;color:${fg};white-space:nowrap;display:inline-block}
</style><div id="c"><img id="f" src="file://${tmp}"><div id="p"></div>
<div id="t"><div class="tag">${mark?`<img src="file://${mark}">`:''}<span>${esc(tag)}</span></div><h1>${lines.map(esc).join('<br>')}</h1></div></div>`;
const crops=tall?[['Whole cover (Reels, TikTok, Shorts)',0,0,W,H],['Profile grid, 3:4',0,(H-W*4/3)/2,W,W*4/3],['Square crop, 1:1',0,(H-W)/2,W,W]]
  :wide?[['Whole cover',0,0,W,H]]:[['Whole cover',0,0,W,H],['Profile grid, 3:4',(W-H*.75)/2,0,H*.75,H]];
const tries=['playwright','/home/user/mi-color/node_modules/playwright','/home/user/meridian-interface-website/node_modules/playwright'];
let pw=null;for(const t of tries){try{pw=require(t);break}catch(e){}}
if(!pw){console.error('Playwright not found. Tried: '+tries.join(', '));process.exit(2)}
(async()=>{const exe='/opt/pw-browsers/chromium';const b=await pw.chromium.launch(fs.existsSync(exe)?{executablePath:exe}:{});
  const page=out+'.page.html';fs.writeFileSync(page,html);
  const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});await p.goto('file://'+page);
  await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));await p.evaluate(()=>document.fonts.ready);
  // Fit the headline: as large as the width and the room between the plate's edge and the safe area allow.
  const fit=await p.evaluate(({n,S,maxW,room})=>{const h=document.querySelector('h1'),tag=document.querySelector('.tag');
    let fs=[0,.15,.112,.086,.07][Math.min(n,4)]*S;const tagH=tag.getBoundingClientRect().height+parseFloat(getComputedStyle(tag).marginBottom);
    for(;fs>24;fs-=2){h.style.fontSize=fs+'px';const hr=h.getBoundingClientRect();if(hr.width<=maxW&&hr.height+tagH<=room)break}
    const r=document.getElementById('t').getBoundingClientRect();return {fs,top:r.top,bottom:r.bottom,right:Math.max(h.getBoundingClientRect().right,tag.querySelector('span').getBoundingClientRect().right)}},
    {n:lines.length,S,maxW:safe.w-.13*S,room:lim.b-lim.t});
  await p.locator('#c').screenshot({path:out,type:'jpeg',quality:92});await p.close();
  const inSafe=fit.top>=safe.y&&fit.bottom<=safe.y+safe.h&&fit.right<=safe.x+safe.w-.04*S;
  const sq=tall?(fit.top>=(H-W)/2&&fit.bottom<=(H+W)/2):true;
  // The check sheet: the cover as each place crops it. For looking at, never for posting.
  const th=520,chtml=`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#e9edf3;font:600 20px/1.2 Arial;color:#0f172a}
#s{display:flex;gap:28px;padding:28px;align-items:flex-start;width:max-content}.b div{overflow:hidden;position:relative;border-radius:10px;background:#000}
.b img{position:absolute;display:block}.b p{margin:12px 0 0}</style><div id="s">${crops.map(([n,x,y,w,h])=>{const s=th/h;
    return `<div class="b"><div style="width:${w*s}px;height:${th}px"><img src="file://${out}" style="width:${W*s}px;left:${-x*s}px;top:${-y*s}px"></div><p>${n}</p></div>`}).join('')}</div>`;
  fs.writeFileSync(page,chtml);const q=await b.newPage({viewport:{width:1500,height:700},deviceScaleFactor:1});await q.goto('file://'+page);
  await q.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));await q.locator('#s').screenshot({path:check,type:'jpeg',quality:88});
  await b.close();fs.unlinkSync(page);fs.unlinkSync(tmp);
  console.log(JSON.stringify({cover:out,check,size:W+'x'+H,from_second:at,plate,edge:Math.round(edge),headline_px:fit.fs,words_inside_grid_crop:inSafe,words_inside_square_crop:sq,video_opens_blank:first<12}));
  if(!inSafe){console.log('FAIL the words leave the 3:4 grid crop. Shorten the headline or move the edge.');process.exit(1)}
  if(o.bake){const d=o.bake===true?0.5:parseFloat(o.bake);const baked=video.replace(/\.[^.]+$/,'')+'-with-cover.mp4';
    const fr=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=r_frame_rate','-of','csv=p=0',video]).toString().trim();
    const hasA=execFileSync('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name','-of','csv=p=0',video]).toString().trim()!=='';
    const ms=Math.round(d*1000);
    const f=o.fade!==undefined?parseFloat(o.fade):0.2;   // the cover dissolves into the ad instead of cutting; --fade 0 for a cut
    const prep=`setsar=1,fps=${fr},format=yuv420p,settb=AVTB`;
    const fc=`[0:v]scale=${VW}:${VH}:flags=lanczos,${prep}[c];[1:v]${prep}[m];`+(f>0?`[c][m]xfade=transition=fade:duration=${f}:offset=${d}[v]`:`[c][m]concat=n=2:v=1:a=0[v]`)+(hasA?`;[1:a]adelay=${ms}:all=1[a]`:'');
    execFileSync('ffmpeg',['-v','error','-y','-loop','1','-framerate',fr,'-t',String(d+f),'-i',out,'-i',video,'-filter_complex',fc,'-map','[v]',...(hasA?['-map','[a]','-c:a','aac','-b:a','192k','-ar','48000']:[]),
      '-c:v','libx264','-profile:v','high','-level:v','4.1','-preset','slow','-crf',String(o.crf||18),...(o.maxrate?['-maxrate',o.maxrate,'-bufsize',String(parseInt(o.maxrate)*2)+'k']:[]),
      '-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',baked],{stdio:'inherit'});
    console.log(JSON.stringify({with_cover:baked,cover_held_seconds:d}))}
  else if(first<12)console.log('NOTE the video itself opens on a blank frame; set this cover when posting, or build with --bake, because apps that choose their own picture take the first frame.');
})();
