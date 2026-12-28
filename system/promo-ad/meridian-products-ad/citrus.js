/* ad.html#v=first&look=citrus : event planners, second version of the pink "Event Package" ad (Otis, 28 Dec 2026: "let's update the background. Oh, let's update the whole thing").
   One made-up event, "Citrus Supper" by "Poppy Events", from setting the table to sparklers on the roof: lemon yellow, bright blue, cream. Every scene is a full-screen clip that tears like a ticket along
   a slanted, toothed line to show the next one; each of the four pieces is named on a yellow ticket. Caprasimo (open licence, family CP). The voice is Sarah's own event lines (../event-package-ad/vo), so scene lengths follow them.
   Frames: citrusframes.sh. 9x16 only. */
function buildCitrus(){
 const BPM=+Q.get('bpm')||120,B=60/BPM,SEC={hook:4,web:4,ad:4.5,card:3.75,fly:3.25,all:4.75},ORD=Object.keys(SEC),CR=Q.get('cover');S.className='cit';S.style.width='1080px';S.style.height='1920px';
 const VF={hook:'h_any_1',web:'web_1',ad:'ad_1',card:'card_1',fly:'fly_1',all:'all_1'};TL={lines:[],bpm:BPM};let t0=0;ORD.forEach(q=>{TL[q]=+t0.toFixed(3);TL.lines.push([+(t0+.2).toFixed(3),VF[q]+'.mp3']);t0+=SEC[q]});TL.cut=+t0.toFixed(3);
 const A=TL.all,HK=1.75,P=[['lemon',110,24,0],['table',110,30,HK-.3],['web',150,30,TL.web-.3],['roof',130,24,TL.ad-.3],['flo',150,25,TL.card-.3],['bulb',120,30,TL.fly-.3],['spark',100,25,A-.3],['board',0,0,0]];
 const SW=[HK,TL.web,TL.ad,TL.card,TL.fly,A,A+1.75],HF=.3,W=1080,H=1920;
 // the torn line: teeth along a slope; the paper edge is the same line moved 16 px
 const line=(off)=>{const n=36,p=[];for(let i=0;i<=n;i++)p.push([W*i/n,1130-300*i/n+(i%2?13:-13)+off]);return p};
 const poly=(top,off)=>{const l=line(off).map(([x,y])=>`${x.toFixed(1)}px ${y.toFixed(1)}px`);return top?`polygon(0 0,${W}px 0,${l.reverse().join(',')})`:`polygon(${l.join(',')},${W}px ${H}px,0 ${H}px)`};
 const lemon=(s,a)=>`<svg class="sl" data-a="${a}" viewBox="-100 -100 200 200" width="${s}" height="${s}"><circle r="98" fill="#f4b800"/><circle r="90" fill="#fff8d6"/>${[...Array(9)].map((_,i)=>`<path transform="rotate(${i*40})" d="M0 -10 L22 -74 Q0 -92 -22 -74 Z" fill="#ffdf4a" stroke="#ffdf4a" stroke-width="8" stroke-linejoin="round"/><path transform="rotate(${i*40})" d="M-3 -30 L-9 -66 M5 -36 L10 -62" stroke="#ffeb8a" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>`;
 const inner=p=>p[0]==='board'?`<div class="bd" style="position:absolute;inset:0">${lemon(620,1)}${lemon(520,-1)}${lemon(300,-1)}</div>`:'<img class="bg">';
 const TG={web:['Website','Guests save their seat'],ad:['Video ads','Sized for every feed'],card:['Live card','Your ad plays right on it'],fly:['Flyers','One code opens it all']},NM=['web','ad','card','fly'];
 const wave=c=>`<svg class="wv" viewBox="0 0 400 18" preserveAspectRatio="none"><path fill="${c}" d="M0 0H400V6${[...Array(20)].map((_,i)=>`q-5 12 -10 0 t-10 0`).join('')}Z"/></svg>`;
 const poster=(ph,o={})=>`<div class="ct"><div class="ph0" style="height:${ph}%"></div><div style="position:absolute;left:0;right:0;top:${100-ph}%">${wave('#fffdf2')}</div><div class="da" style="top:7%">${o.d||'SAT, MAY 15'}</div><div class="ti" style="top:12%">Citrus<br>Supper</div>${o.s?`<div class="sm" style="top:${o.st}%">${o.s}</div>`:''}</div>`;
 S.innerHTML=`${P.map((p,i)=>`<div class="a sc" data-i="${i}"><div class="hf t"><div class="ed"></div><div class="cn">${inner(p)}</div></div><div class="hf b"><div class="ed"></div><div class="cn">${inner(p)}</div></div></div>`).join('')}<div class="a st"></div>
  <div class="a hd2 h1"><span>Planning</span><span class="y">an event?</span></div><div class="a hd2 h2"><span>Here is everything</span><span class="y">it needs to get seen.</span></div><div class="a hd2 h3"><span class="y">One look,</span></div><div class="a hd2 h4"><span>One look,</span><span>everywhere</span><span>your guests are.</span></div>
  <div class="a pr"></div>${NM.map((q,i)=>`<div class="a tk" style="${q==='card'?'top:560px':''}" data-id="${q}"><div class="pa"><em>${i+1}<small>of 4</small></em><b>${TG[q][0]}</b><span>${TG[q][1]}</span></div></div>`).join('')}<div id="fade" class="a" style="inset:0;background:#05080f;opacity:0"></div>`;
 const L=[...S.querySelectorAll('.sc')].map((e,i)=>({e,t:e.querySelector('.hf.t'),b:e.querySelector('.hf.b'),im:[...e.querySelectorAll('img.bg')],p:P[i]})),pr=S.querySelector('.pr'),st=S.querySelector('.st'),fade=$('fade'),tk={};
 L.forEach(l=>{l.t.children[0].style.clipPath=poly(1,17);l.t.children[1].style.clipPath=poly(1,0);l.b.children[0].style.clipPath=poly(0,-17);l.b.children[1].style.clipPath=poly(0,0)});
 const sl=[...S.querySelectorAll('.sl')],SP=[[-230,1370],[700,1440],[860,-60]];sl.forEach((e,i)=>{const [x,y]=SP[i%3];e.style.left=x+'px';e.style.top=y+'px'});
 S.querySelectorAll('.tk').forEach(e=>tk[e.dataset.id]={e});
 const fitB=(b,px,w)=>{const s=[...b.children];s.forEach(c=>{c.style.fontSize=px+'px';c.style.display='inline-block';const x=c.getBoundingClientRect().width;c.style.display='';c.style.fontSize=Math.min(px,px*w/x)+'px'})};fitB(S.querySelector('.h1'),190,900);fitB(S.querySelector('.h2'),130,930);fitB(S.querySelector('.h3'),200,900);fitB(S.querySelector('.h4'),142,900);
 const HB={};['h1','h2','h3','h4'].forEach(k=>HB[k]=[...S.querySelectorAll('.'+k+' span')]);
 // the four pieces
 const mk=(h,w,hh)=>hold({el:el(h),w,h:hh},pr),phone=x=>`<div class="mk ph"><div class="scr">${x}</div><div class="isl"></div></div>`;
 const M4={web:mk(`<div class="csite"><div class="bar"><i></i><i></i><i></i><b>Citrus Supper &middot; Save your seat</b></div><div class="bo"><div class="pg0"><div class="im0"></div><div class="da">SAT, MAY 15 &middot; 6 TO 10 P.M.</div><div class="ti">Citrus<br>Supper</div><div class="sm">One long table, live music and a rooftop sunset.</div><div class="bk">Save my seat</div><div class="tl"><div>120<small>seats</small></div><div>4<small>courses</small></div><div>1<small>sunset</small></div></div></div></div></div>`,900,580),
  ad:mk(phone(`<div class="cadv"><img><div class="da">SAT, MAY 15 &middot; 6 P.M.</div><div class="ti">Citrus<br>Supper</div><div class="bk">Save my seat</div><div class="pg"><i></i></div></div>`),360,740),
  card:mk(phone(`<div class="ccard"><div class="v"><img><div class="lb">Citrus<br>Supper</div><div class="lv"><i></i>PLAYING</div></div><div class="lg">PE</div><h4>Poppy Events</h4><p>Event planning and design</p><div class="bs"><span class="p">Call</span><span class="p">Save my seat</span><span>Directions</span><span>Save contact</span></div><div class="qr">${qr(11)}</div></div>`),360,740),
  fly:mk(`<div class="cfly">${poster(47,{d:'SATURDAY, MAY 15 &middot; 6 TO 10 P.M.',s:'One long table, live music and a rooftop sunset.',st:42})}<div class="sc0">Scan to save<br>your seat</div><div class="q">${qr(11)}</div></div>`,460,640)};
 const F2=mk(`<div class="cfly">${poster(60)}</div>`,460,640),F3=mk(`<div class="cfly">${poster(60)}</div>`,460,640),SQ=mk(`<div class="cfly" style="width:300px;height:300px">${poster(34)}</div>`,300,300),FE=mk(`<div class="cfly" style="width:300px;height:375px">${poster(48)}</div>`,300,375);[F3,F2].forEach(m=>pr.insertBefore(m.hd,M4.fly.hd));
 const afr=M4.ad.el.querySelector('img'),cfr=M4.card.el.querySelector('img'),pg=M4.ad.el.querySelector('.pg i'),abk=M4.ad.el.querySelector('.bk'),wbk=M4.web.el.querySelector('.bk'),cs=[...M4.card.el.querySelectorAll('.bs span')],dot=M4.card.el.querySelector('.lv i');
 if(CR)S.querySelectorAll('.hd2,.st').forEach(e=>e.style.display='none');
 // sound: a tear at each change, a stamp when a ticket lands, pops for the taps
 SW.forEach((m,i)=>{cue(m-HF,'whoosh',-22);cue(m-HF+.05,'shutter',-30)});NM.forEach(q=>cue(TL[q]+.42,'hit',-25));cue(.1,'pop',-24);cue(TL.web+2.4,'pop',-21);cue(TL.ad+1.7,'pop',-22);cue(TL.card+2.1,'pop',-21);[0,1,2,3].forEach(i=>cue(A+1.95+i*.1,'pop',-24+i));cue(TL.cut-.7,'riser',-25);
 const shown=new Map(),setF=async(im,u)=>{if(shown.get(im)===u)return;shown.set(im,u);im.src=u;await im.decode()},pad=n=>String(n).padStart(4,'0');
 const ln=(a,t,s,d,out=1e9)=>a.forEach((e,i)=>{const k=ez(sg(t,s+i*d,.45)),o=ez(sg(t,out,.2));e.style.opacity=Math.min(sg(t,s+i*d,.14),1-o);e.style.transform=`translateY(${50*(1-k)-30*o}px)`});
 const nx=q=>TL[ORD[ORD.indexOf(q)+1]],FIN={web:[540,1000,.74,-2],fly:[846,1420,.62,5],ad:[250,1440,.74,-5],card:[545,1450,.74,2]};
 renderFn=t=>{const jobs=[];
  L.forEach((l,i)=>{const a=i?t-SW[i-1]+HF:9,b=i<L.length-1?t-SW[i]+HF:-9,on=a>0&&b<2*HF;l.e.style.visibility=on?'visible':'hidden';if(!on)return;const o=b>0?Math.pow(sg(b,0,2*HF),1.9):0,j=b>0?ez(sg(b,0,.12)):0,inn=i?ez(sg(a,0,.9)):1;l.e.style.zIndex=L.length-i;
   const [n,N,fps,s0]=l.p;if(n!=='board'){const f=cl(1+Math.floor(Math.max(0,t-s0)*fps+1e-6),1,N);l.im.forEach(m=>{jobs.push(setF(m,`sky/${n}/${pad(f)}.jpg`));m.style.transform=`scale(${1.02+.1*(1-inn)+.012*Math.max(0,t-s0-.3)})`})}
   l.t.style.transform=`translate(${-60*o}px,${-14*j-1250*o}px) rotate(${-9*o-.5*j}deg)`;l.b.style.transform=`translate(${70*o}px,${14*j+1250*o}px) rotate(${8*o+.4*j}deg)`;
   l.t.style.filter=l.b.style.filter=b>0?'drop-shadow(0 10px 22px rgba(12,20,70,.5))':'';l.t.children[0].style.visibility=l.b.children[0].style.visibility=b>0?'inherit':'hidden';if(b<=0){l.t.children[1].style.clipPath='none';l.b.style.visibility='hidden'}else{l.t.children[1].style.clipPath=poly(1,0);l.b.style.visibility='inherit'}});
  sl.forEach((e,i)=>e.style.transform=`rotate(${e.dataset.a*(t-A)*14+i*20}deg)`);
  ln(HB.h1,t,.12,.32,HK-.4);ln(HB.h2,t,HK+.12,.42,TL.web-.45);ln(HB.h3,t,A+.12,.3,A+1.35);ln(HB.h4,t,A+1.85,.16);
  st.style.opacity=Math.max(1-sg(t,TL.web-.4,.2),sg(t,A-.05,.2)*(1-sg(t,A+1.4,.2)));
  Object.entries(tk).forEach(([q,{e}])=>{const a=t-TL[q],r=nx(q)-t,on=a>.05&&r>-.05;e.style.visibility=on?'visible':'hidden';if(!on)return;const k=ez(sg(a,.18,.26)),ex=ez(sg(.42-r,0,.2)),s=Math.max(0,a-.42);e.style.opacity=Math.min(sg(a,.18,.08),1-ex);e.style.transform=`translateY(${-120*ex}px) rotate(${-3+1.6*Math.exp(-6*s)*Math.cos(22*s)*(a>.42)}deg) scale(${1.7-.7*k})`});
  const end=t>=A+1.7,FI=(m,q,i)=>{const [x,y,s,r]=FIN[q],k=back(sg(t,A+1.9+i*.1,.45));m.at(x,y+260*(1-k),s*(.7+.3*k),r,sg(t,A+1.9+i*.1,.1))};
  Object.entries(M4).forEach(([q,m],i)=>{if(end||CR){CR?m.at(...FIN[q]):FI(m,q,['web','ad','card','fly'].indexOf(q));return}const a=t-TL[q],r=nx(q)-t;if(a<-.05||r<.02||!(q in TL)){m.at(0,0,1,0,0);return}
   const k=back(sg(a,.3,.5)),ex=ez(sg(.42-r,0,.22)),fl=Math.sin(a*1.6)*6,[x,y,s,rr]={web:[540,1080,1.05,0],ad:[330,1080,1.16,-4],card:[540,1225,1.02,2],fly:[540,1070,1.24,-3]}[q];m.at(x,y+fl+420*(1-k)+900*ex*ex,s*(.8+.2*k),rr*(1-ex),sg(a,.3,.12)*(1-sg(ex,.7,.3)))});
  const fa=t-TL.fly,fr=A-t,fo=fa>.3&&fr>.02&&!end&&!CR;[[F2,-150,-13,.12],[F3,150,10,.2]].forEach(([m,dx,rr,d])=>{const k=back(sg(fa,.42+d,.5)),ex=ez(sg(.42-fr,0,.22));m.at(540+dx*k,1080+18+900*ex*ex,1.16,rr*k,fo?sg(fa,.42+d,.1)*(1-sg(ex,.7,.3)):0)});
  const aa=t-TL.ad,ar=TL.card-t,ao=aa>.3&&ar>.02&&!end&&!CR;[[FE,800,930,5,.95],[SQ,800,1330,-4,1.15]].forEach(([m,x,y,rr,d])=>{const k=back(sg(aa,d,.45)),ex=ez(sg(.42-ar,0,.22));m.at(x,y+200*(1-k)+900*ex*ex,1.12*(.7+.3*k),rr,ao?sg(aa,d,.1)*(1-sg(ex,.7,.3)):0)});
  // inside the pieces
  const tp=(e,a)=>e.style.transform=`scale(${1-.1*Math.exp(-70*a*a)})`;tp(wbk,t-TL.web-2.45);tp(abk,t-TL.ad-2.9);tp(cs[1],t-TL.card-2.15);dot.style.opacity=.45+.55*Math.abs(Math.sin(t*4));
  jobs.push(setF(afr,`sky/phone/${pad(CR?52:end?1+Math.floor((t-A)*25)%100:cl(1+Math.floor((t-TL.ad)*25),1,115))}.jpg`));pg.style.width=cl((t-TL.ad)/4.5)*100+'%';jobs.push(setF(cfr,`sky/cardad/${pad(CR?55:end?1+Math.floor((t-A)*25)%100:cl(1+Math.floor((t-TL.card)*25),1,115))}.jpg`));
  const zo=io(sg(t,TL.cut-.06,.46));S.style.transform=`scale(${1+.06*zo})`;fade.style.opacity=zo;return Promise.all(jobs)};
}
