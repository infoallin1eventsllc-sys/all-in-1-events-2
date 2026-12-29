// Otis's digital card as an ad: card look 1 (the show) and look 2 (light and bright). 9:16, frame by frame: window.render(t).
// The song's drop lands on R, when the "movie" turns out to be a business card. The whole ad follows the song: SONGS[k] = seconds in one count, then
// how many counts each part lasts (reveal, call, save, book, day card, QR, button) and how many counts after the camera leans in the finger taps.
const SONGS={house:[60/135,10,5,5,5,8,9,6,2],tokyo:[60/158,12,6,6,8,8,12,8,2],epic:[.5,8,4,4,4,8,8,6,2],soul:[30/79.9,12,6,6,8,8,12,8,2],funky:[30/94.02,12,8,8,8,12,12,8,3]},S0=SONGS[new URLSearchParams(location.search).get('song')||'house'];
// one ad, four shapes. px: how far right of the middle the phone stands; y,s: the phone at rest; zs,ty: size and height of the button being tapped; two: both cards (y1 while the
// QR code shows, y2 with the button). The QR code always has its own place and never touches a phone (Otis, 29 Dec).
const FM=new URLSearchParams(location.search).get('f')||'9x16',Z={
'9x16':{W:1080,H:1920,px:0,y:292,s:1.62,zs:2.45,ty:25,two:{x:262,y1:650,y2:340,s:1.2},wy:{hook:560,top:250,tap:250,day:250},fs:[168,142,124],qr:[320,530,440],btn:[150,585,780,132,50],chip:[540,1130],s1:'180deg,rgba(23,17,11,.99) 0,rgba(23,17,11,.985) 545px,rgba(23,17,11,0) 700px',s2:'1040px,rgba(23,17,11,.8) 1150px'},
'4x5':{W:1080,H:1350,px:0,y:245,s:1.35,zs:2.05,ty:50,two:{x:215,y1:484,y2:262,s:1},wy:{hook:470,top:74,tap:74,day:74},fs:[150,118,108],qr:[385,318,310],btn:[200,330,680,112,44],chip:[540,880],s1:'180deg,rgba(23,17,11,.99) 0,rgba(23,17,11,.985) 330px,rgba(23,17,11,0) 450px',s2:'790px,rgba(23,17,11,.8) 890px'},
'1x1':{W:1080,H:1080,px:255,y:0,s:1.15,zs:1.48,ty:-10,two:{x:141,y1:0,y2:0,s:.69},wy:{hook:380,top:420,tap:420,day:230},fs:[140,100,72],qr:[56,450,340],btn:[56,470,430,96,32],chip:[795,680],left:56,s1:'90deg,rgba(23,17,11,.99) 0,rgba(23,17,11,.985) 480px,rgba(23,17,11,0) 560px',s2:'600px,rgba(23,17,11,.7) 720px'},
'16x9':{W:1920,H:1080,px:440,y:0,s:1.2,zs:1.72,ty:-20,two:{x:226,y1:0,y2:0,s:1.03},wy:{hook:360,top:390,tap:390,day:200},fs:[200,170,136],qr:[120,510,400],btn:[120,580,760,136,52],chip:[1400,700],left:120,s1:'90deg,rgba(23,17,11,.99) 0,rgba(23,17,11,.985) 900px,rgba(23,17,11,0) 1010px',s2:'600px,rgba(23,17,11,.7) 720px'}}[FM],WD=Z.W,HT=Z.H,WIDE=FM==='16x9'?'w':'';
const P={call:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',email:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 6L2 7',book:'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18',text:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',save:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM19 8v6M22 11h-6',fb:'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',ig:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01',web:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',card:'M9 2h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM10 18h4M9.5 7.5h5',ok:'M4 12.5l5.2 5.2L20 7'};
const ic=n=>`<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`,b=(n,t,c='b')=>`<div class="${c}" data-b="${n}">${ic(n)}${t}</div>`;
const role='Websites, video ads, digital cards, agent CRM and hiring portals',call=b('call','<span>Call now and get a quote<small>281-882-9198</small></span>','call'),links=`<div class="links">${['web','fb','ig'].map((n,i)=>`<span>${ic(n)}${['Website','Facebook','Instagram'][i]}</span>`).join('')}</div>`;
const K1=`<div class="k k1"><div class="v"><img class="ad"></div><div class="panel"><div class="who"><img class="face" src="img/otis.jpg"><div><h1>Otis Williams</h1><p>Meridian Interface<br>${role}</p></div></div>${call}<div class="three">${b('text','Text')}${b('email','Email')}${b('save','Save')}</div><div class="two">${b('book','Book a 1-on-1','b q')}${b('card','Get a card','b q')}</div>${links}</div></div>`;
const K2=`<div class="k k2"><div class="top"><img src="img/m-color.png">MERIDIAN INTERFACE</div><div class="who"><h1>Otis<br>Williams</h1><img class="face" src="img/otis.jpg"><p>${role}</p></div><div class="mid"><div class="v"><img class="ad"></div><div class="col">${b('save','Save contact','b save')}${b('text','Text')}${b('email','Email')}${b('book','Book a 1-on-1')}</div></div>${call}${b('card','Get a card like this','b get')}${links}</div>`;
const $=s=>document.querySelector(s),cl=(x,a=0,c=1)=>Math.max(a,Math.min(c,x)),out=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},mix=(a,c,x)=>a+(c-a)*x;
const phone=(id,k)=>`<div class="ph" id="${id}"><div class="body"></div><div class="scr">${k}<div class="isl"></div><div class="gl"></div><div class="rip"></div></div></div>`;
$('#stage').innerHTML=phone('p1',K1)+phone('p2',K2);
const U=S0[0],BT=U*S0[2]/5,PR=S0[8]*U,R=3,T1=R+S0[1]*U,T2=T1+S0[2]*U,T3=T2+S0[3]*U,F=T3+S0[4]*U,Q=F+S0[5]*U,G=Q+S0[6]*U,CUT=G+S0[7]*U;
const TL=window.TL={hook:0,card:R,tap1:T1,tap2:T2,tap3:T3,flip:F,qr:Q,get:G,cut:CUT,count:U,lines:[]};window.DUR=CUT+.5;
const CUES=window.CUES=[[.12,'whoosh',-26],[1.25,'whoosh',-26],[R-1.15,'riser',-20],[R,'hit',-9],[R+.05,'shine',-18]];
// words: each line comes up out of its own mask, word by word
const W=[];const say=(a,z,y,lines,o={})=>{const d=document.createElement('div');d.className='w';d.style.top=Z.wy[y]+'px';if(Z.left&&y!=='hook'){d.style.left=Z.left+'px';d.style.right='auto';d.style.textAlign='left'}if(o.size)d.style.fontSize=o.size+'px';d.style.color=o.color||'#fff';if(o.shadow!==0&&!o.color)d.style.textShadow='0 6px 40px rgba(0,0,0,.45)';d.innerHTML=lines.map(l=>'<div>'+l.split(' ').map(w=>{const g=w[0]==='*';return `<span class="m"><i class="${g?'gold':''}">${g?w.slice(1):w}</i></span>`}).join(' ')+'</div>').join('');if(o.gold)d.querySelectorAll('.gold').forEach(e=>e.style.color=o.gold);$('#words').append(d);W.push({a,z,d,i:[...d.querySelectorAll('i')]})};
say(.1,1.2,'hook',['This looks','like a movie.'],{size:Z.fs[0]});
say(1.25,R-.02,'hook',['It’s a','*business *card.'],{size:Z.fs[0]});
say(R+.8,T1-.12,'top',['It plays','*your *ad.'],{size:Z.fs[1]});
say(T1+.38,T2-.1,'tap',['One tap','*to *call.'],{size:Z.fs[1]});
say(T2+.02,T3-.1,'tap',['One tap','*to *save.'],{size:Z.fs[1]});
say(T3+.02,F-.35,'tap',['One tap','*to *book.'],{size:Z.fs[1]});
const INK='#0d2c38',TEAL='#a3671a';
say(F+.55,Q-.1,'day',['Dark or bright.','*Your *colors.'],{size:Z.fs[2],color:INK,gold:TEAL});
say(Q+.05,G-.1,'day',['Try it now.','*Scan *the *code.'],{size:Z.fs[2],color:INK,gold:TEAL});
say(G+.05,CUT+1,'day',['Get a card','*like *this.'],{size:Z.fs[FM==='1x1'?2:1],color:INK,gold:TEAL});
const chips=[[T1,'call','Calling 281-882-9198'],[T2,'ok','Contact saved'],[T3,'book','Pick a day and time']].map(([t,i,x])=>{const d=document.createElement('div');d.className='chip';d.innerHTML=`<b>${ic(i)}</b>${x}`;document.body.append(d);CUES.push([t+.02,'whoosh',-24],[t+PR,'tick',-10],[t+PR+.2,'pop',-13]);return{t,d}});
CUES.push([F,'whoosh',-14],[F+2.4*BT,'shine',-16],[Q-.25+1.7*BT*.72,'pop',-10],[Q-.13+1.7*BT*.72,'shine',-20],[G,'hit',-15],[G+BT*1.2,'pop',-13]);CUES.sort((a,c)=>a[0]-c[0]);
const Pn=(i,p)=>String(Math.max(1,i)).padStart(4,'0');
let L={};const load=(img,src)=>{if(img.dataset.s===src)return null;img.dataset.s=src;img.src=src;return img.decode().catch(()=>{})};
// where a button's centre sits on the screen of a phone, in phone pixels
const at=(ph,sel)=>{const e=$(ph+' '+sel);let x=e.offsetWidth/2,y=e.offsetHeight/2,n=e;while(n&&!n.classList.contains('scr')){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return[x,y]};
const set=(id,x,y,s,ry=0,rx=0,rz=0,o=1)=>{const e=$(id);e.style.opacity=o;e.style.visibility=o<=0?'hidden':'visible';e.style.transform=`translate(${x}px,${y}px) scale(${s}) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`};
const rip=(id,xy,p)=>{const e=$(id+' .rip');e.style.left=xy[0]+'px';e.style.top=xy[1]+'px';e.style.opacity=p<=0||p>=1?0:(p<.25?p/.25:1-(p-.25)/.75);e.style.transform=`scale(${.35+out(p)*1.25})`};
const shine=(id,p)=>{$(id+' .gl').style.transform=`translateX(${-120+240*cl(p)}%)`};
{const c=document.documentElement.style;c.width=document.body.style.width=WD+'px';c.height=document.body.style.height=HT+'px';document.body.className='f'+FM;const q=$('#qr').style,b=$('#btn').style,g='linear-gradient(';[q.left,q.top,q.width]=Z.qr.map(x=>x+'px');q.height=q.width;q.padding=Z.qr[2]*.075+'px';
[b.left,b.top,b.width,b.height]=Z.btn.map(x=>x+'px');b.font=`700 ${Z.btn[4]}px/${Z.btn[3]}px IN`;$('#scr1').style.background=g+Z.s1+')';$('#scr2').style.background=g+'180deg,rgba(23,17,11,0) '+Z.s2+',rgba(23,17,11,.88) 100%)';if(Z.left)$('#wash').style.background=g+'90deg,rgba(251,248,241,.96) 0,rgba(251,248,241,.93) 42%,rgba(251,248,241,.12) 62%,rgba(251,248,241,0) 100%)';chips.forEach(c=>c.d.style.left=Z.chip[0]+'px')}
window.render=async t=>{
 const w=[];const adT=t<R?0:t-R;                                   // the ad on the card starts as the card is revealed
 const n=Math.min(766,Math.floor((adT+1.15)*30)+1);
 document.querySelectorAll('.ad').forEach(i=>{const s=`sky/ad/${Pn(n)}.jpg`;w.push(load(i,s))});
 if(t<R+1)w.push(load($('#sky'),`sky/hook${WIDE}/${Pn(Math.min(150,Math.floor(t*30)+1))}.jpg`));
 if(t>F-.1)w.push(load($('#surf'),`sky/surf${WIDE}/${Pn(Math.min(340,1+Math.floor((t-F+.1)*30)))}.jpg`));
 await Promise.all(w.filter(Boolean));
 // light in the room comes from the ad itself
 const c=$('#amb').getContext('2d');c.filter='blur(5px) saturate(1.25)';c.drawImage($('#p1 .ad'),-6,-10,66,116);
 // hook: the clip fills the frame, then falls back into the phone's own screen on the drop
 const z=out((t-R)/(1.55*BT*1.6)),hc=$('#hookclip');
 const s1=Z.s;                                      // where phone 1 sits once revealed: screen top-left = by-844*s/2
 const sw=t-R,sway=Math.sin(sw*1.1)*7*cl(sw-.6),fl=Math.sin(sw*1.7)*9;
 let ph={x:Z.px,y:Z.y,s:s1*(1+.012*sw),ry:-sway,rx:2*cl(sw),rz:0};
 if(t<R){hc.style.display='block';hc.style.opacity=1;$('#sky').style.transform=`scale(${1.04+t*.03})`;$('#hs').style.opacity=1;hc.style.clipPath='none';}
 const enter=mix(3.05,1,z);
 // taps: the camera leans in on each button
 const SEL=['.call','[data-b=save]','[data-b=book]'],lean=io((t-T1)/(BT*1.7))*(1-io((t-F+.7*BT)/(BT*1.3)));   // one lean in, then the camera glides from button to button
 const cam=(T,sel)=>{const p=at('#p1',sel),k=SEL.indexOf(sel);if(k){const o=at('#p1',SEL[k-1]),g=io((t-T+.25*BT)/(BT*1.5));p[0]=mix(o[0],p[0],g);p[1]=mix(o[1],p[1],g)}return{p,b:at('#p1',sel),i:lean}};
 let tap=null;for(const[T,sel]of[[T1,'.call'],[T2,'[data-b=save]'],[T3,'[data-b=book]']])if(t>=T-(T>T1?.25*BT:0)&&t<(T<T3?T+5*BT-.25*BT:F))tap={T,sel,...cam(T,sel)};
 if(tap){const s=mix(ph.s,Z.zs,tap.i);const dx=Z.px-(tap.p[0]-195)*s*.4,dy=Z.ty-(tap.p[1]-422)*s;ph.x=mix(ph.x,dx,tap.i);ph.y=mix(ph.y,dy,tap.i);ph.s=s;ph.ry=mix(ph.ry,(tap.p[0]-195)*-.05,tap.i);const q=(t-tap.T-PR)/.5;rip('#p1',tap.b,q);const e=$('#p1 '+tap.sel);e.style.transform=`scale(${1-.05*Math.sin(cl(q*1.4)*Math.PI)})`}else{rip('#p1',[0,0],0)}
 document.querySelectorAll('#p1 [data-b]').forEach(e=>{if(!tap||!e.matches(tap.sel))e.style.transform=''});
 const ti=tap?tap.i:0,cu=tap?cl((t-tap.T-PR-.1)/.25)*(1-cl((t-(tap.T<T3?tap.T+4.3*BT:F-.7*BT))/.2)):0;$('#scr1').style.opacity=t<F?ti:0;$('#scr2').style.opacity=t<F?cu:0;
 chips.forEach(({t:T,d})=>{const q=(t-T-PR-.18)/.42,o=cl(q*3)*(1-cl((t-(T<T3?T+4.35*BT:F-.65*BT))/.12));d.style.opacity=o;d.style.transform=`translate(-50%,${Z.chip[1]}px) scale(${.7+.3*back(q)})`});
 // flip: one phone turns and comes back as the bright card; the room turns to daylight with it
 const f=io((t-F)/(3.4*BT)),day=$('#day');day.style.visibility=t>F-.02?'visible':'hidden';day.style.clipPath=`circle(${out((t-F-.55*BT)/(3*BT))*125}% at 50% 60%)`;$('#surf').style.transform=`scale(${1.12-.05*cl((t-F)/8)})`;
 const two=io((t-Q+.25)/(1.7*BT)),end=io((t-G+.04)/(1.5*BT));
 if(t<F){set('#p1',ph.x,ph.y+fl,ph.s*(t<R+2?enter:1),ph.ry,ph.rx);set('#p2',0,0,1,0,0,0,0)}
 else{const turn=f*180,s=mix(ph.s,Z.s,f)*(1-.16*Math.sin(f*Math.PI)),y=mix(ph.y,Z.y,f)+fl*(1-two);
  const p1x=mix(0,-Z.two.x,two),p2x=mix(0,Z.two.x,two),sy=mix(s,Z.two.s,two),yy=mix(y,mix(Z.two.y1,Z.two.y2,end),two),hang=Math.sin((t-Q)*1.6)*7*two;
  const grow=mix(1,1.04,end);
  if(t<Q-.25){set('#p1',Z.px,y,s,turn,2,0,turn<90?1:0);set('#p2',Z.px,y,s,turn-180,2,0,turn<90?0:1)}
  else{set('#p1',Z.px+mix(-1000,p1x*mix(1,.95,end),two),yy+hang+14,sy*grow,16*two*(1-.4*end),2,-4*two);set('#p2',Z.px+p2x*mix(1,.95,end),yy-hang,sy*grow,-16*two*(1-.4*end),2,4*two)}}
 shine('#p1',t<F?(t-R-1.2)/1:(t-G-.5)/.9);shine('#p2',t<Q?(t-F-2.6*BT)/1:(t-G-.7)/.9);
 if(t>=R){const k=z;hc.style.display=k>=.999?'none':'block';                      // the clip shrinks with the phone and melts into the ad on its screen
  const S=ph.s*enter,w0=390*S,h0=844*S,l=WD/2-w0/2+ph.x,tp=HT/2-h0/2+ph.y+fl;const e=cl((t-R)/.42);const a=mix(0,l,1),b2=mix(0,tp,1);
  hc.style.clipPath=`inset(${Math.max(0,b2)}px ${Math.max(0,WD-l-w0)}px ${Math.max(0,HT-tp-h0)}px ${Math.max(0,l)}px round ${53*S*cl(e)}px)`;hc.style.opacity=1-cl((t-R-.12)/.3)}
 if(t>=R)$('#hs').style.opacity=1-cl((t-R)/.2);
 // QR and button
 const q=$('#qr'),qa=Q-.25+1.7*BT*.72,qi=back((t-qa)/.5);q.style.opacity=cl((t-qa)*8)*(1-cl((t-G+.24)/.2));q.style.transform=`scale(${Math.max(0.01,qi)})`;
 const bt=$('#btn'),bi=(t-G-BT*1.1)/.5;bt.style.opacity=cl(bi*4);bt.style.transform=`scale(${.75+.25*back(bi)+.018*Math.sin(cl((t-G-3*BT)/.5)*Math.PI)})`;
 if(location.hash==='#cover'){['#words','#btn','#qr'].forEach(e=>$(e).style.display='none')}
 W.forEach(({a,z,d,i})=>{const on=t>=a-.02&&t<z+.02;d.style.display=on?'block':'none';if(!on)return;i.forEach((e,j)=>{const p=out((t-a-j*.07)/.42),o=io((t-z+.2)/.2);e.style.transform=`translateY(${(1-p)*115-o*115}%)`})});
};
(async()=>{await document.fonts.ready;await Promise.all([...document.fonts].map(f=>f.load()));await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>{})));window.READY=1})();
