{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=u=>1-Math.pow(1-cl(u,0,1),3);
const usd=n=>'$'+(n%1?n.toFixed(2):n);

/* ---------- the film: pictures fetched coarse to fine, decoded near the playhead ---------- */
const META=/*META*/,N=META.o.length,PACK=29;
const DIM={w:[1280,720],x:[1920,1080],t:[576,1024]};
/* the sharp set only where it shows, and never on a slow or data-saving line */
const net=navigator.connection,slow=!!net&&(net.saveData||/(^|-)[23]g$/.test(net.effectiveType||'')||net.downlink<3);
let set='',blobs=[],bmp=new Map(),want=new Set(),front=[],W=1,H=1,gen=0;
const decode=b=>self.createImageBitmap?createImageBitmap(b):new Promise((y,n)=>{const m=new Image;m.onload=()=>y(m);m.onerror=n;m.src=URL.createObjectURL(b)});
async function pick(s){if(s===set)return;set=s;[W,H]=DIM[s];const g=++gen;bmp.forEach(b=>b.close&&b.close());blobs=[];bmp=new Map();want=new Set();front=[];
 const pack=async k=>{try{const r=await fetch(`f/${s}${k}.webp`);if(!r.ok)return;const b=await r.blob();if(g!==gen)return;let o=0;for(let j=k*PACK;j<Math.min(N,k*PACK+PACK);j++)blobs[META.o[j]]=b.slice(o,o+=META[s].s[j],'image/webp');wake()}catch{}};
 const cut=async()=>{try{const b=await(await fetch(`f/${s}m.webp`)).blob();let o=0;const l=await Promise.all(META[s].m.map(n=>decode(b.slice(o,o+=n,'image/webp'))));if(g===gen){front=l;wake()}}catch{}};
 await Promise.all([pack(0),cut()]);await Promise.all([1,2,3].map(pack));await Promise.all([4,5].map(pack))}
function need(i){if(i<0||i>=N||bmp.has(i)||want.has(i)||!blobs[i])return;const g=gen;want.add(i);decode(blobs[i]).then(b=>{if(g!==gen)return;bmp.set(i,b);want.delete(i);trim();wake()},()=>want.delete(i))}
function trim(){const top=set==='x'?30:44;if(bmp.size>top)[...bmp.keys()].sort((a,b)=>Math.abs(b-at)-Math.abs(a-at)).slice(0,bmp.size-top+6).forEach(i=>{const b=bmp.get(i);b.close&&b.close();bmp.delete(i)})}
function near(i){for(let d=0;d<N;d++){if(bmp.has(i-d))return bmp.get(i-d);if(bmp.has(i+d))return bmp.get(i+d)}}

/* scroll place -> picture number */
const PT=[[0,0],[.08,10],[.2,36],[.245,42],[.37,57],[.41,62],[.432,67],[.512,81],[.545,86],[.573,91],[.69,113],[.725,118],[.752,123],[.85,140],[.882,146],[.902,152],[.94,164],[1,171]];
const pic=p=>{for(let i=1;i<PT.length;i++)if(p<=PT[i][0]){const[a,x]=PT[i-1],[b,y]=PT[i];return mix(x,y,(p-a)/(b-a))}return N-1};
const stage=$('#stage'),cv=$('#film'),cx=cv.getContext('2d'),fc=$('#front'),fx=fc.getContext('2d'),word=$('#word'),lead=$('.lead'),caps=$$('.cap').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b})),top_=$('header'),shade=$('.shade');
const BAR=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar'))||0;
let vw=1,vh=1,dpr=1,at=0,p=0,wordW=1,oX=0,fs=1,raf=0;
const span=()=>stage.offsetHeight-1.72*vh;
const prog=()=>cl((scrollY-stage.offsetTop)/span(),0,1);
function size(){vw=cv.clientWidth;vh=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,1.75);for(const c of[cv,fc]){c.width=vw*dpr;c.height=vh*dpr}
 pick(vw/vh<.9?'t':!slow&&Math.max(vw,vh*16/9)*dpr>1500?'x':'w');word.style.transform='none';word.style.fontSize='100px';const k=word.offsetWidth;fs=Math.min(100*vw*(vw<vh?1.02:.93)/k,vh*.78);word.style.fontSize=fs+'px';wordW=word.offsetWidth;const o=$('#o');oX=o.offsetLeft+o.offsetWidth/2;
 const b=$('footer .name'),f=$('footer'),cs=getComputedStyle(f);b.style.fontSize='100px';b.style.fontSize=100*(f.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))/b.offsetWidth+'px';wake()}
function paint(){const i=Math.floor(at),u=at-i;for(let d=0;d<9;d++){need(i+d);need(i-d)}
 const s=Math.max(vw/W,vh/H),w=W*s,h=H*s,x=(vw-w)/2,y=(vh-h)/2,a=bmp.get(i)||near(i);if(a){cx.setTransform(dpr,0,0,dpr,0,0);cx.imageSmoothingQuality='high';cx.globalAlpha=1;cx.drawImage(a,x,y,w,h);const b=u>.03&&(i<35||i>150)&&bmp.get(i+1);if(b&&bmp.has(i)){cx.globalAlpha=u;cx.drawImage(b,x,y,w,h);cx.globalAlpha=1}}
 const on=at<10&&front.length>10;word.style.visibility=at<10?'visible':'hidden';fc.style.visibility=on?'visible':'hidden';
 if(at<10){const c=META[set].c,j=Math.min(i,9),tx=x+mix(c[j],c[j+1],u)*w,out=at/10;word.style.transform=`translate(${cl(tx-oX,Math.min(0,vw-wordW)-fs*.05,Math.max(0,vw-wordW)+fs*.05)}px,${(vw<vh?Math.max(76+BAR-fs*.16,y+h*.235-fs*.66):vh*.09+BAR*.6)+out*vh*.34}px)`;word.style.opacity=1-out*out;
  if(on){fx.setTransform(dpr,0,0,dpr,0,0);fx.clearRect(0,0,vw,vh);fx.globalAlpha=1;fx.drawImage(front[j],x,y,w,h);if(u>.03){fx.globalAlpha=u;fx.drawImage(front[j+1],x,y,w,h)}}}
 lead.style.opacity=1-cl(p/.07,0,1);lead.style.visibility=p<.07?'visible':'hidden';lead.style.transform=`translateY(${-p*vh*1.5}px)`;$('#hint').style.opacity=p<.02?1:0;
 shade.style.opacity=p>.87?cl(1-(p-.87)/.03,0,1):1;
 for(const c of caps){const o=Math.min(cl((p-c.a)/.022,0,1),cl((c.b-p)/.022,0,1)),e=c.e.style;e.opacity=o;e.visibility=o>0?'visible':'hidden';e.transform=`translateY(${(p<(c.a+c.b)/2?1-ease(o):ease(o)-1)*(calm?0:46)}px)`}}
const TONE=[[41,'ink'],[58,'cream'],[91,'ink'],[113,'cream'],[123,'ink'],[145,'cream'],[999,'ink']];
let lastY=0;
function bar(){const y=scrollY,past=y>stage.offsetTop+span()+vh*.5;top_.dataset.tone=TONE.find(t=>at<t[0])[1];top_.classList.toggle('solid',past);if(Math.abs(y-lastY)>6){top_.classList.toggle('away',past&&y>lastY);lastY=y}}
function loop(){raf=0;p=prog();const t=pic(p),d=t-at;at=calm||Math.abs(d)<.02||Math.abs(d)>45?t:at+d*.2;
 if(scrollY<stage.offsetTop+stage.offsetHeight)paint();bar();drift();
 drinks.classList.toggle('on',drinks.getBoundingClientRect().top<=1);
 if(at!==t)wake()}
function wake(){if(!raf)raf=requestAnimationFrame(loop)}

/* ---------- fill the cup ---------- */
const drinks=$('#drinks');
/* share of the cup, from the bottom up: chocolate, espresso, milk, foam */
const D=[{n:'Espresso',l:[0,.44,0,0],p:3.5,bg:'#f2a765',t:'Two shots, nothing in the way.'},
 {n:'Cortado',l:[0,.42,.4,.07],p:4.25,bg:'#efc79c',t:'Half espresso, half warm milk.'},
 {n:'Cappuccino',l:[0,.32,.28,.34],p:4.75,bg:'#dfe5e3',t:'Equal parts, with a deep cap of foam.'},
 {n:'Latte',l:[0,.25,.57,.13],p:5,bg:'#f1dcc0',t:'Mostly milk, slow and sweet.'},
 {n:'Mocha',l:[.2,.24,.4,.11],p:5.5,bg:'#e9b3a0',t:'Dark chocolate melted under the espresso.'},
 {n:'The Fog',l:[0,.27,.3,.38],p:5.75,bg:'#c4d3d8',t:'Our own: vanilla foam that rolls over the rim.'}];
const C=['#4a2216','#2b1510','#e3bd92','#fff8ec'],LBL=['Chocolate','Espresso','Milk','Foam'];
const st={d:5,temp:'Hot',size:'12 oz',milk:'Whole'};
const svg=$('#cup'),NS='http://www.w3.org/2000/svg';
svg.insertAdjacentHTML('beforeend',`<defs><clipPath id="bowl"><path d="M22 112H178C178 152 150 184 118 184H82C50 184 22 152 22 112Z"/></clipPath></defs>
<g id="mist" fill="none" stroke="#fff" stroke-linecap="round"></g>
<g stroke="none"><path fill="#ffe2a6" d="M73.4 112A37 37 0 1 1 126.6 112Z"/><path fill="#ffc14f" d="M73 112V90A27 27 0 0 1 127 90V112Z"/></g><g fill="none" stroke="#e4532a" stroke-linecap="round" stroke-linejoin="round"><path d="M22 96C40 92 58 66 66 34C78 84 122 84 134 34C142 66 160 92 178 96" stroke-width="5"/><g stroke-width="2.6"><path d="M82 63V104"/><path d="M94 71V104"/><path d="M106 71V104"/><path d="M118 63V104"/><path d="M50 78V104"/><path d="M150 78V104"/></g><path d="M66 26V106M134 26V106" stroke-width="9"/></g>
<path d="M177 121C205 116 206 158 160 161" fill="none" stroke="currentColor" stroke-width="9"/>
<g clip-path="url(#bowl)"><rect x="20" y="110" width="160" height="76" fill="#fffdf8" opacity=".55"/><g id="lay"></g><g id="ice" fill="#eaf6fa" fill-opacity=".62" stroke="#fff" stroke-width="1.4"></g></g>
<path d="M22 112H178C178 152 150 184 118 184H82C50 184 22 152 22 112Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><g id="roll" fill="#fff8ec"></g><g id="lab"></g>`);
const mk=(par,tag)=>par.appendChild(document.createElementNS(NS,tag));
const lay=C.map(c=>{const e=document.createElementNS(NS,'path');e.setAttribute('fill',c);return e});[...lay].reverse().forEach(e=>$('#lay').append(e));
const lab=C.map((c,i)=>{const e=mk($('#lab'),'text');e.setAttribute('x',100);e.setAttribute('fill',i<2?'#fff1df':'#14202b');e.textContent=LBL[i];return e});
const MI=[[14,128,92,10],[92,204,76,8],[30,112,60,6],[118,186,46,5]],mist=MI.map(()=>mk($('#mist'),'path'));
const PF=[[22,8],[34,10.5],[49,12],[65,10],[81,12.5],[98,11],[114,13],[131,10.5],[147,12],[163,11],[177,8.5]],roll=PF.map(()=>mk($('#roll'),'circle')),brim=mk($('#roll'),'path');
const ice=[0,1,2].map(()=>{const e=mk($('#ice'),'rect');e.setAttribute('width',21);e.setAttribute('height',21);e.setAttribute('rx',4);return e});
const cur=[0,0,0,0],vel=[0,0,0,0];let fog=0,cold=0,slosh=0,cupOn=false,cr=0,prev=0;
const wave=(x0,x1,y,a,f,ph)=>{let d='';for(let x=x0;x<=x1;x+=6)d+=`${d?'L':'M'}${x} ${(y+Math.sin(x*f+ph)*a+Math.sin(x*f*.43+ph*1.3)*a*.6).toFixed(2)}`;return d};
function cup(now){cr=0;const t=calm?0:now/1000,dt=Math.min(.033,(now-prev)/1000||.016);prev=now;const g=D[st.d].l;let y=184.5,mv=0;
 for(let i=0;i<4;i++){if(calm)cur[i]=g[i];else{vel[i]+=((g[i]-cur[i])*70-vel[i]*9.5)*dt;cur[i]+=vel[i]*dt;mv+=Math.abs(vel[i])}}
 slosh=mix(slosh,cl(mv*1.5,0,3.2),.12);const a=1.3+slosh;
 for(let i=0;i<4;i++){const hgt=Math.max(0,cur[i])*69,mid=y-hgt/2;y-=hgt;const on=cur[i]>.005;lay[i].setAttribute('d',on?wave(18,186,y,y<118?Math.min(a,1.1):a,.052,t*(1.1+i*.2)+i*2)+'V190H18Z':'M0 0');lab[i].setAttribute('y',(i?mid:mid-1).toFixed(1));lab[i].style.opacity=cl((cur[i]-.08)/.025,0,1)}
 const sig=st.d===5;fog=calm?+sig:mix(fog,sig?1:0,.05);cold=calm?+(st.temp==='Iced'):mix(cold,st.temp==='Iced'?1:0,.09);
 mist.forEach((e,i)=>{const[x0,x1,yy,w]=MI[i],s=(i%2?-1:1)*(Math.sin(t*.35+i)*7+(1-fog)*50);e.setAttribute('d',wave(x0,x1,yy,2.2,.06,t*.6+i*2));e.setAttribute('transform',`translate(${s.toFixed(2)} 0)`);e.setAttribute('stroke-width',w);e.setAttribute('opacity',(fog*.85).toFixed(3))});
 roll.forEach((e,i)=>{const[x,r]=PF[i];e.setAttribute('cx',x);e.setAttribute('cy',(110+Math.sin(t*1.3+i*1.7)*.8).toFixed(2));e.setAttribute('r',Math.max(0,r*fog).toFixed(2))});
 brim.setAttribute('d','M24 107H176V120H24Z');brim.style.opacity=fog>.6?1:0;
 ice.forEach((e,i)=>{const X=[38,62,132][i],Y=mix(70,y+[2,7,1][i],cold)+Math.sin(t*1.1+i*2)*1.1;e.setAttribute('transform',`translate(${X} ${Y.toFixed(2)}) rotate(${[-14,9,-6][i]+Math.sin(t*.8+i)*3} 10 10)`);e.style.opacity=cold});
 if(cupOn&&!calm)cr=requestAnimationFrame(cup)}
const stir=()=>{if(!cr)cr=requestAnimationFrame(cup)};
new IntersectionObserver(e=>{cupOn=e[0].isIntersecting;if(cupOn)stir()}).observe(svg);

function seg(id,list,get,setv){const b=$(id);b.innerHTML=list.map(v=>`<button type="button">${v}</button>`).join('');const k=[...b.children],up=()=>k.forEach((e,i)=>e.setAttribute('aria-pressed',list[i]===get()));k.forEach((e,i)=>e.onclick=()=>{setv(list[i]);up()});up();return{up,off:v=>{b.classList.toggle('off',v);k.forEach(e=>e.disabled=v)}}}
const SZ={'8 oz':0,'12 oz':.75,'16 oz':1.25},MK={Whole:0,Oat:.75,Almond:.75};
seg('#temp',['Hot','Iced'],()=>st.temp,v=>{st.temp=v;show()});
const sSize=seg('#size',Object.keys(SZ),()=>st.size,v=>{st.size=v;show()}),sMilk=seg('#milk',Object.keys(MK),()=>st.milk,v=>{st.milk=v;show()});
const menu=$('#menu');menu.innerHTML=D.map(d=>`<button type="button">${d.n}</button>`).join('');
[...menu.children].forEach((b,i)=>b.onclick=()=>{st.d=i;show();if(menu.scrollWidth>menu.clientWidth)menu.scrollTo({left:b.offsetLeft-menu.offsetLeft-40,behavior:calm?'auto':'smooth'})});
const cost=()=>{const d=D[st.d],e=st.d===0;return d.p+(e?0:SZ[st.size]+MK[st.milk])};
function show(){const d=D[st.d],e=st.d===0;[...menu.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===st.d));$('#what').textContent=d.t;sSize.off(e);sMilk.off(e);lab[2].textContent=st.milk==='Whole'?'Milk':st.milk+' milk';$('#addD').textContent=`Add to order, ${usd(cost())}`;drinks.style.setProperty('--bg',d.bg);$('#cupt').textContent=`${st.temp} ${d.n}: ${d.l.map((v,i)=>v?lab[i].textContent.toLowerCase():'').filter(Boolean).join(', ')}`;stir()}

/* ---------- beans ---------- */
const B=[{k:'a',c:'a',n:'Morning Fog',p:19,t:'Light and bright. Good black, good before the sun.'},{k:'b',c:'b2',n:'Sutro Sunset',p:20,t:'Round and sweet. The one we brew all day.'},{k:'c',c:'c',n:'Last Cable Car',p:21,t:'Deep and smooth. Made for milk.'}];
let grind='Whole bean';seg('#grind',['Whole bean','Filter','Espresso'],()=>grind,v=>grind=v);
$('#bags').innerHTML=B.map(b=>`<article class="b ${b.c}"><img src="i/bag-${b.k}.webp" width="850" height="1542" alt="${b.n} coffee bag" loading="lazy"><p>${b.t}</p><button class="pill" type="button">Add ${b.n}, ${usd(b.p)}</button></article>`).join('');
$$('#bags button').forEach((e,i)=>e.onclick=()=>add(B[i].n,`12 oz, ${grind.toLowerCase()}`,B[i].p,e));
$('#addM').onclick=e=>add('Fog City mug','Stoneware, 10 oz',24,e.currentTarget);
$('#addD').onclick=e=>{const d=D[st.d];add(d.n,(st.d?[st.temp,st.size,st.milk+' milk']:[st.temp,'double']).join(', '),cost(),e.currentTarget)};

/* ---------- order ---------- */
const bag=[],dlg=$('#bag'),items=$('#items'),done=$('#done');let slot='';
const count=()=>bag.reduce((s,i)=>s+i.q,0);
function add(n,d,c,btn){const f=bag.find(i=>i.n===n&&i.d===d);f?f.q++:bag.push({n,d,c,q:1});tally();const o=btn.dataset.o||(btn.dataset.o=btn.textContent);btn.textContent='Added';clearTimeout(btn.tm);btn.tm=setTimeout(()=>{delete btn.dataset.o;btn.id==='addD'?show():btn.textContent=o},1100)}
function tally(){$('#bagN').textContent=count();$('#bagOpen').setAttribute('aria-label',`Order, ${count()} items`);top_.classList.remove('away');const b=$('#bagOpen');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
const sf=()=>{const q=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date).map(x=>[x.type,x.value]));return q.hour*60+ +q.minute};
const OPEN=360,SHUT=1080,clock=m=>`${(m/60|0)%12||12}:${String(m%60).padStart(2,'0')} ${m<720?'am':'pm'}`;
function slots(){let m=Math.ceil((sf()+10)/15)*15,tom=false;if(m>SHUT-15||sf()>=SHUT){m=OPEN+15;tom=true}if(m<OPEN+15)m=OPEN+15;const l=[];for(;l.length<6&&m<=SHUT-15;m+=15)l.push(clock(m));return{l,tom}}
function hours(){const m=sf();const t=m>=OPEN&&m<SHUT?'Open now, until 6 pm':'Closed now. Open daily, 6 am to 6 pm';$$('.hrs').forEach(e=>e.textContent=t)}
function draw(){done.hidden=true;items.hidden=false;if(!bag.length){items.innerHTML='<p class="none">Nothing here yet.</p><button class="pill" type="button">Pick a drink</button>';items.querySelector('button').onclick=()=>{dlg.close();go('drinks')};return}
 const s=slots();if(!s.l.includes(slot))slot=s.l[0];
 items.innerHTML=bag.map((i,k)=>`<div class="it"><b>${i.n}</b><span class="p">${usd(i.c*i.q)}</span><small>${i.d}</small><div class="qty"><button type="button" data-k="${k}" data-v="-1" aria-label="One less ${i.n}">−</button><span>${i.q}</span><button type="button" data-k="${k}" data-v="1" aria-label="One more ${i.n}">+</button></div></div>`).join('')+`<p class="tot"><span>Total</span><span>${usd(bag.reduce((a,i)=>a+i.c*i.q,0))}</span></p><h3>Pick it up ${s.tom?'tomorrow':'today'} at</h3><div id="slots">${s.l.map(v=>`<button type="button" aria-pressed="${v===slot}">${v}</button>`).join('')}</div><button class="pill sun big" id="place" type="button">Place order</button><p class="note">Demo shop: no payment, nothing is sent.</p>`;
 items.querySelectorAll('.qty button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,v=b.dataset.v,i=bag[k];i.q+=+v;if(!i.q)bag.splice(k,1);tally();draw();(items.querySelector(`[data-k="${k}"][data-v="${v}"]`)||items.querySelector('button')).focus()});
 $$('#slots button').forEach(b=>b.onclick=()=>{slot=b.textContent;$$('#slots button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('#place').onclick=()=>{items.hidden=true;done.hidden=false;done.innerHTML=`<img src="i/logo-badge.webp" alt="" width="520" height="502"><h3 tabindex="-1">See you at ${slot}</h3><p>That is how a finished order looks. This is a demo, so nothing was sent or charged.</p><button class="pill" type="button">Back to the shop</button>`;done.querySelector('button').onclick=()=>dlg.close();done.querySelector('h3').focus();bag.length=0;tally();dlg.scrollTop=0}}
const openBag=()=>{draw();dlg.showModal();document.documentElement.style.overflow='hidden'};
$('#bagOpen').onclick=openBag;$('#pickup').onclick=()=>count()?openBag():go('drinks');
dlg.addEventListener('close',()=>document.documentElement.style.overflow='');
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left||e.target.closest('[data-close]'))dlg.close()});

/* ---------- jumps: the fog rolls up, and you are somewhere else ---------- */
let rolling=false;
function fogUp(mid){rolling=true;const w=$('#wipe');w.style.visibility='visible';const a=w.animate([{transform:'translateY(105%)'},{transform:'translateY(0)',offset:.45},{transform:'translateY(0)',offset:.58},{transform:'translateY(-105%)'}],{duration:1150,easing:'ease-in-out'});
 setTimeout(mid,570);const end=()=>{w.style.visibility='hidden';rolling=false};a.onfinish=end;a.oncancel=end}
function go(id){const y=()=>id==='top'?0:$('#'+id).getBoundingClientRect().top+scrollY+(id==='drinks'?2:0);if(calm||rolling||!document.body.animate){scrollTo(0,y());return}fogUp(()=>{scrollTo(0,y());wake()})}
const nav=$('#nav');$('#menuOpen').onclick=()=>{nav.showModal();document.documentElement.style.overflow='hidden'};nav.addEventListener('close',()=>document.documentElement.style.overflow='');nav.addEventListener('click',e=>{if(e.target.closest('[data-close]'))nav.close()});
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>{if(nav.open)nav.close();document.documentElement.style.overflow='';go(b.dataset.go)}));$('.logo').addEventListener('click',e=>{e.preventDefault();go('top')});

/* ---------- the opening: the logo pops out while the film loads, then the fog takes it away ---------- */
const intro=$('#intro');
if(calm||scrollY>40||!document.body.animate)intro.hidden=true;
else{const t0=performance.now(),EV=['pointerdown','wheel','keydown','touchmove'];let left=false;const leave=()=>{if(left)return;left=true;clearInterval(t);EV.forEach(e=>removeEventListener(e,leave));fogUp(()=>{intro.hidden=true})};
 const t=setInterval(()=>{const s=performance.now()-t0;if((s>2100&&bmp.size&&front.length)||s>4200)leave()},80);EV.forEach(e=>addEventListener(e,leave,{passive:true}))}

/* ---------- the logo turns with the pointer, a finger, or by itself ---------- */
{const c=$('#turn'),x=c.getContext('2d'),box=c.parentElement,f=[];let at=6,to=6,hold=0,on=false,r=0,asked=false;
 const get=async i=>{const m=new Image;m.src=`f/p${String(i).padStart(2,'0')}.webp`;try{await m.decode();f[i]=m;kick()}catch{}};
 const load=async()=>{asked=true;await get(6);if(!calm)for(const l of[[0,12,3,9],[1,2,4,5],[7,8,10,11]])await Promise.all(l.map(get))};
 const draw=()=>{const i=Math.floor(at),u=at-i;let a=f[i];for(let d=1;!a&&d<13;d++)a=f[i-d]||f[i+d];if(!a)return;x.clearRect(0,0,960,960);const b=u>.02&&f[i]&&f[i+1];if(b){x.globalCompositeOperation='lighter';x.globalAlpha=1-u;x.drawImage(a,0,0);x.globalAlpha=u;x.drawImage(b,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}else x.drawImage(a,0,0)};
 const tick=n=>{r=0;if(!calm){if(n>hold)to=6+Math.sin(n/1500)*5.2;at+=(to-at)*.085}draw();if(on&&!calm)kick()},kick=()=>{if(!r)r=requestAnimationFrame(tick)};
 const turn=e=>{const b=box.getBoundingClientRect();to=cl((1-(e.clientX-b.left)/b.width)*12,0,12);hold=performance.now()+1400};box.addEventListener('pointermove',turn);box.addEventListener('pointerdown',turn);
 new IntersectionObserver(l=>{if(l[0].isIntersecting&&!asked)load()},{rootMargin:'120% 0px'}).observe(box);
 new IntersectionObserver(l=>{on=l[0].isIntersecting;box.classList.toggle('in',on);if(on)kick()},{threshold:.2}).observe(box)}

/* ---------- small drift on pictures ---------- */
const mov=[...$$('.b img').map((e,i)=>[e,[26,-14,38][i]]),[$('.vp img'),-46]];
function drift(){if(calm)return;for(const[e,k]of mov){const r=e.parentElement.getBoundingClientRect();if(r.bottom<-80||r.top>vh+80)continue;e.style.setProperty('--y',((r.top+r.height/2-vh/2)/vh*k).toFixed(1)+'px')}}

show();menu.scrollLeft=9999;hours();setInterval(hours,60000);
addEventListener('scroll',wake,{passive:true});let rw=0;addEventListener('resize',()=>{if(innerWidth===rw&&matchMedia('(pointer:coarse)').matches)return;rw=innerWidth;size()});rw=innerWidth;
size();document.fonts&&document.fonts.ready.then(()=>{size();if(st.d===5)menu.scrollLeft=9999});
}
