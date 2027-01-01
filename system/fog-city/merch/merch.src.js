
/* ---------- merch: blank products dyed in the browser, with any version of the logo printed on ---------- */
const DYE={Night:['#1b2a36',1,'#f9b457'],Orange:['#e4532a',1,'#b9cbd2'],Gold:['#fbae45',0,'#c4d3d8'],Fog:['#b4c7ce',0,'#f2a765'],Cream:['#f7ecdc',0,'#ee8f66']};
const LG=[['full','Full color'],['badge','Badge'],['one','One color',1],['mark','One-color badge',1],['puff','Puffy',1],['neon','Neon'],['patch','Patch']];
/* x, y: middle of the print; w: its width; r: how round the product is (0 is flat); k: how far the print bows */
const TH=[{k:'hat',n:'Hats',one:'hat',p:28,x:.5,y:.305,w:.335,r:.47,b:-.16,t:'Cotton twill, one size, strap at the back.',d:['Night','puff'],bg:'#fbae45'},
 {k:'hoodie',n:'Hoodies',one:'hoodie',p:62,x:.5,y:.385,w:.255,t:'Heavy fleece with a front pocket.',s:1,d:['Fog','full'],bg:'#35505f',c:1},
 {k:'tee',n:'T-shirts',one:'T-shirt',p:30,x:.503,y:.4,w:.32,t:'Heavy cotton, cut loose.',s:1,d:['Orange','one'],bg:'#b9cbd2'},
 {k:'mug',n:'Mugs',one:'coffee mug',p:18,x:.409,y:.484,w:.375,r:.29,b:.05,t:'Ceramic, 11 oz. Dishwasher safe.',d:['Cream','badge'],bg:'#e4532a'},
 {k:'cup',n:'Cups',one:'travel cup',p:32,x:.5,y:.5,w:.42,r:.37,b:.05,t:'Steel, 20 oz, with a clear lid.',d:['Gold','mark'],bg:'#14202b',c:1},
 {k:'can',n:'Koozies',one:'koozie',p:8,x:.5,y:.61,w:.58,r:.375,b:.14,t:'Soft foam. Fits a 12 oz can.',d:['Night','neon'],bg:'#f1dcc0'}];
const pics={},pic_=(d,n)=>pics[n]||(pics[n]=new Promise((y,x)=>{const m=new Image;m.onload=()=>y(m);m.onerror=x;m.src=`${d}/${n}.webp`}));
const file=(l,c)=>l==='puff'&&c==='Orange'?'puff-o':LG.find(x=>x[0]===l)[2]?l+(DYE[c][1]?'-l':'-d'):l;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
async function dress(cv,th,col,lg,size){const[s,r,l]=await Promise.all([pic_('m',th.k+'-s'),pic_('m',th.k+'-r'),pic_('m',file(lg,col))]);
 const f=size/Math.max(s.width,s.height),w=Math.round(s.width*f),h=Math.round(s.height*f),[a,x]=mkc(w,h),[b,y]=mkc(w,h),[c,z]=mkc(w,h);for(const q of[x,y,z])q.imageSmoothingQuality='high';
 /* the cloth */
 x.drawImage(s,0,0,w,h);x.globalCompositeOperation='multiply';x.fillStyle=DYE[col][0];x.fillRect(0,0,w,h);if(col==='Night'){x.globalCompositeOperation='soft-light';x.globalAlpha=.4;x.drawImage(s,0,0,w,h);x.globalAlpha=1}x.globalCompositeOperation='destination-in';x.drawImage(s,0,0,w,h);
 /* the print, wrapped round */
 const tall=l.height/l.width,small={badge:.94,mark:.94,patch:.62,neon:1.1}[lg]||1,pw=th.w*w*small,ph=pw*tall,cx=th.x*w,cy=th.y*h;
 if(!th.r)y.drawImage(l,cx-pw/2,cy-ph/2,pw,ph);else{const R=th.r*w,st=2;for(let X=Math.floor(cx-R);X<cx+R;X+=st){const g=t=>Math.asin(cl((t-cx)/R,-1,1))*R/pw+.5,u0=g(X),u1=g(X+st);if(u1<=0||u0>=1)continue;const o=th.b*R*(1-Math.cos(Math.asin(cl((X+1-cx)/R,-1,1))));y.drawImage(l,Math.max(0,u0)*l.width,0,Math.max(.01,(Math.min(1,u1)-Math.max(0,u0))*l.width),l.height,X+(u0<0?(0-u0)/(u1-u0)*st:0),cy-ph/2-o,(Math.min(1,u1)-Math.max(0,u0))/(u1-u0)*st,ph)}}
 z.drawImage(b,0,0);if(lg!=='neon'){z.globalCompositeOperation='multiply';z.globalAlpha=.62;z.drawImage(s,0,0,w,h);z.globalAlpha=1}z.globalCompositeOperation='destination-in';z.drawImage(b,0,0);z.drawImage(s,0,0,w,h);
 x.globalCompositeOperation='source-over';x.drawImage(c,0,0);
 cv.width=w;cv.height=h;const o=cv.getContext('2d');o.imageSmoothingQuality='high';o.drawImage(r,0,0,w,h);o.drawImage(a,0,0)}
const mst={i:0,col:'Night',lg:'puff',sz:'M'},rack=$('#rack'),show_=$('#show');let job=0,built=false;
const nameOf=()=>{const t=TH[mst.i];return`${mst.col} ${t.one}`},lgName=()=>LG.find(l=>l[0]===mst.lg)[1];
const tagT=()=>{const b=$('#addT');clearTimeout(b.tm);delete b.dataset.o;b.textContent=`Add to order, ${usd(TH[mst.i].p)}`};
async function rig(pop){const t=TH[mst.i],j=++job;rack.style.setProperty('--bg',DYE[mst.col][2]);$$('#things button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===mst.i);if(pop&&i===mst.i){const m=$('#things');if(m.scrollWidth>m.clientWidth)m.scrollTo({left:b.offsetLeft-m.offsetLeft-40,behavior:calm?'auto':'smooth'})}});$$('#dyes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===mst.col));$$('#marks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===mst.lg));
 $('#mwhat').textContent=mst.lg==='neon'?t.t+' Neon glows on Night only.':t.t;$('#fit').hidden=!t.s;rack.classList.toggle('sized',!!t.s);$('#dyeN').textContent=mst.col;$('#markN').textContent=lgName();if(!$('#addT').dataset.o||pop)tagT();show_.setAttribute('aria-label',`${nameOf()} with the ${lgName().toLowerCase()} logo`);
 const[c]=mkc(1,1);await dress(c,t,mst.col,mst.lg,Math.min(1100,Math.round(show_.parentElement.clientWidth*Math.min(devicePixelRatio||1,2))||800));if(j!==job)return;show_.width=c.width;show_.height=c.height;show_.getContext('2d').drawImage(c,0,0);show_.dataset.ready=`${t.k} ${mst.col} ${mst.lg}`;if(pop&&!calm&&show_.animate)show_.animate([{transform:'scale(.82) rotate(-3deg)',opacity:.2},{transform:'none',opacity:1}],{duration:620,easing:'cubic-bezier(.2,1.5,.35,1)'})}
function pickT(i,d){mst.i=i;if(d)[mst.col,mst.lg]=TH[i].d;return rig(true)}
function build(){if(built)return;built=true;
 $('#things').innerHTML=TH.map(t=>`<button type="button">${t.n}</button>`).join('');$$('#things button').forEach((b,i)=>b.onclick=()=>pickT(i,true));
 $('#dyes').innerHTML=Object.entries(DYE).map(([n,c])=>`<button type="button" data-c="${n}" aria-label="${n}" style="--c:${c[0]}"></button>`).join('');$$('#dyes button').forEach(b=>b.onclick=()=>{mst.col=b.dataset.c;if(mst.lg==='neon'&&mst.col!=='Night')mst.lg='full';rig()});
 $('#marks').innerHTML=LG.map(l=>`<button type="button" data-l="${l[0]}" aria-label="${l[1]}"${l[0]==='neon'?' class="nt"':''}><img src="m/${l[2]?l[0]+'-d':l[0]}-t.webp" alt=""></button>`).join('');$$('#marks button').forEach(b=>b.onclick=()=>{mst.lg=b.dataset.l;if(mst.lg==='neon')mst.col='Night';rig()});
 seg('#fit',['S','M','L','XL','2XL'],()=>mst.sz,v=>mst.sz=v);
 $('#addT').onclick=e=>{const t=TH[mst.i],n=nameOf();add(n[0]+n.slice(1),lgName()+' logo'+(t.s?', size '+mst.sz:''),t.p,e.currentTarget)};
 $('#every').innerHTML=TH.map((t,i)=>`<button type="button" class="ev${t.c?' lt':''}" style="--bg:${t.bg}"><canvas width="10" height="10" aria-hidden="true"></canvas><b>${t.n}</b><span>${usd(t.p)}</span></button>`).join('');
 const first=pickT(0,true);$$('#every button').forEach((b,i)=>{b.onclick=()=>{pickT(i,true);rack.scrollIntoView({behavior:calm?'auto':'smooth'})};first.then(()=>dress(b.querySelector('canvas'),TH[i],...TH[i].d,Math.min(900,Math.round(Math.min(innerWidth/(innerWidth<861?2:3),520)*Math.min(devicePixelRatio||1,2))))).then(()=>b.dataset.ready=1)});
 if(!calm&&matchMedia('(hover:hover)').matches)rack.addEventListener('pointermove',e=>{const b=rack.getBoundingClientRect();show_.parentElement.style.setProperty('--tx',((e.clientX-b.left)/b.width-.5)*16+'deg');show_.parentElement.style.setProperty('--ty',(.5-(e.clientY-b.top)/b.height)*9+'deg')})}
let inMerch=false;const shop=$('#shop'),merch=$('#merch');
function view(m){if(m===inMerch)return;inMerch=m;shop.hidden=m;merch.hidden=!m;document.body.classList.toggle('merch',m);top_.classList.remove('away');lastY=0;if(m)build();else size();wake()}
const mark=m=>{try{history.pushState(null,'',m?'#merch':location.pathname+location.search)}catch{}};
const byHash=()=>{const m=location.hash==='#merch';if(m!==inMerch){view(m);scrollTo(0,0);size();wake()}};addEventListener('popstate',byHash);addEventListener('hashchange',byHash);
