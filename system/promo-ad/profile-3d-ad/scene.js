// A premium 3D phone film of a profile page, after the prompt Otis sent on 29 Dec 2026: black studio, speed ramps, parts of the page lifting out on springs and
// flying home, motion blur, then the name. window.render(t) draws one finished frame. ?k=ig|fb|card
import * as T from 'three';
const q=new URLSearchParams(location.search),ANI=+(new URLSearchParams(location.search).get("ani")||2),K=q.get('k')||'ig',SUB=+(q.get('sub')||10);
const CF={ig:{B:60/130,name:'Meridian Interface',user:'meridianinterface.com',pill:'#4a5df9',side:'#1b1d22',tint:0x9fb6ff},fb:{B:60/120,name:'Meridian Interface',user:'meridianinterface.com',pill:'#0866ff',side:'#0b1b3f',tint:0x6fa0ff},card:{B:.5,name:'Otis Williams',user:'meridianinterface.com',pill:'#e3c48a',ink:'#241a08',side:'#3b2a12',tint:0xffd9a0}}[K];
// one film, four shapes. sx, sy: how far the parts spread; ring: how wide the thumbnails circle; far: camera distance while they fly;
// end: camera distance, how far down it looks and how far left the phone goes, so the name has its own clear place (9x16: above the apps' own buttons)
// 9x16fit: the tall shape for Instagram (Otis, 31 Dec 2026: "It does not fit in the frame. It's too big"). The whole phone and every part stay inside x 60-1020, y 270-1470,
// clear of the app's own buttons and caption. up: how far the picture sits above the middle (px); dn: the same for the last scene, downwards
// 9x16tt: the same cut set for TikTok (Otis, 1 Jan 2027: "Formatted. For TikTok."): everything inside x 60-930, y 240-1260, clear of its tabs, its buttons on the right and its caption. left: px to the left
const FM=q.get('f')||'9x16',Z={'9x16tt':{w:1080,h:1920,sx:.75,sy:.66,ring:.5,far:1,end:[8.35,-.80,-.575],fit:1,up:210,dn:-32,left:45},'9x16fit':{w:1080,h:1920,sx:.83,sy:.66,ring:.5,far:1,end:[8.35,-.80,-.575],fit:1,up:0,dn:178},'9x16':{w:1080,h:1920,sx:1,sy:1,ring:.54,far:1,end:[7.63,-.852,-.543]},'4x5':{w:1080,h:1350,sx:1.25,sy:.86,ring:.7,far:.95,end:[5.85,-.6,-.57]},'1x1':{w:1080,h:1080,sx:1.5,sy:.8,ring:.86,ps:1.12,far:.9,end:[5.5,-.6,-.615]},'16x9':{w:1920,h:1080,sx:2.1,sy:.7,ring:1.2,ps:1.36,far:.82,end:[3.6,0,-.78]}}[FM];
const W=Z.w,H=Z.h,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,x)=>a+(b-a)*x,io=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)},ramp=x=>{x=cl(x);return x<.5?.5*Math.pow(2*x,3.4):1-.5*Math.pow(2-2*x,3.4)},out=x=>1-Math.pow(1-cl(x),3.2);
const spring=(t,k=5.2,w=9.5)=>t<=0?0:1-Math.exp(-k*t)*(Math.cos(w*t)+k/w*Math.sin(w*t));
const B=CF.B,U=n=>n*B;                                             // everything lands on the song's beat
const at=n=>n*B,DUR=window.DUR=Math.round((at(20)+4.4)*30)/30;  // 20 beats, then the QR code holds still long enough to scan
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,alpha:false});R.setPixelRatio(1);R.setSize(W,H);R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,1);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.05,60);
// studio: strip lights and soft boxes, only seen as reflections
{const e=new T.Scene();const box=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
box(-5,1,2.5,1.1,9,0xffffff,9);box(5,1.5,1.5,.7,9,CF.tint,8);box(0,6,0,7,2,0xffffff,4);box(0,0,-7,1.4,8,0xffffff,5);box(3,-5,3,6,1,CF.tint,2);box(-2.5,3.5,6,1.6,1.6,0xffffff,3);
const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(e,.012).texture}
const key=new T.DirectionalLight(0xffffff,1.2);key.position.set(-2,3,4);sc.add(key);
const tl=new T.TextureLoader(),tex=async s=>{const t=await tl.loadAsync(s);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;return t};
const [full,hole,rects]=await Promise.all([tex(`ui/${K}.png`),tex(`ui/${K}-hole.png`),fetch(`ui/${K}.json`).then(r=>r.json())]);
// FIT: the cut made for Instagram. His photo is bigger and rides just above the card, everything drifts less and smears less, and the screen is brighter, because the app squeezes the
// file and small moving things go soft first (Otis, 31 Dec 2026: "my picture was all blurry")
const FIT=!!Z.fit,CALM=FIT?.32:1,SHUT=FIT?.15:.5,POP=1.32;
const LUM=new T.Color(...Array(3).fill(FIT?.92:.8)),sw=.665,sh=sw*844/390,px=sw/390,rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const phone=new T.Group();sc.add(phone);const metal=new T.MeshPhysicalMaterial({color:K==='card'?0x8d7a5c:0x5b5f67,metalness:1,roughness:.24,clearcoat:.3,clearcoatRoughness:.2}),dark=new T.MeshPhysicalMaterial({color:0x050506,metalness:.2,roughness:.12,clearcoat:1,clearcoatRoughness:.04}),back=new T.MeshPhysicalMaterial({color:K==='card'?0x2a2118:0x14161b,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.12});
const D=.078,add=(g,m,x=0,y=0,z=0,p=phone)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},ex=(w,h,r,d,b)=>{const g=new T.ExtrudeGeometry(rr(w-2*b,h-2*b,r-b),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:28});g.translate(0,0,-(d-2*b)/2);return g};
add(ex(sw+.05,sh+.05,.122,D,.016),metal);add(ex(sw+.034,sh+.034,.114,.01,.003),dark,0,0,D/2-.0035);add(ex(sw+.034,sh+.034,.114,.01,.003),back,0,0,-D/2+.0035);
const flat=(w,h,r)=>{const g=new T.ShapeGeometry(rr(w,h,r),28);return g},uv=(g,fx,fy)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+fx+sw/2)/sw,(p.getY(i)+fy+sh/2)/sh);return g};
const zs=D/2+.0024;const scr=new T.MeshBasicMaterial({map:hole,color:LUM}),screen=add(uv(flat(sw,sh,.098),0,0),scr,0,0,zs);
add(flat(.2,.058,.029),new T.MeshBasicMaterial({color:0}),0,sh/2-.052,zs+.0016);
const glass=add(flat(sw,sh,.098),new T.MeshStandardMaterial({color:0,metalness:0,roughness:.05,transparent:true,opacity:.13,blending:T.AdditiveBlending,depthWrite:false}),0,0,zs+.0030);
for(const[x,y,h]of[[-1,.36,.07],[-1,.2,.12],[-1,.05,.12],[1,.17,.19]])add(ex(.016,h,.008,.026,.004),metal,x*(sw/2+.028),y,0);
{const c=add(ex(.3,.3,.075,.03,.008),back,.165,sh/2-.18,-D/2-.008);[[-.068,.068],[-.068,-.068],[.068,0]].forEach(([x,y])=>{const r=new T.Mesh(new T.CylinderGeometry(.056,.058,.022,48),metal);r.rotation.x=Math.PI/2;r.position.set(-x,y,-.022);c.add(r);const l=new T.Mesh(new T.CylinderGeometry(.045,.045,.024,48),dark);l.rotation.x=Math.PI/2;l.position.set(-x,y,-.0225);c.add(l)});
 const bm=new T.MeshPhysicalMaterial({color:0xd8dde6,metalness:1,roughness:.18});const tx=await tex('img/m-mark.png');bm.alphaMap=null;const m=new T.Mesh(new T.PlaneGeometry(.2,.2),new T.MeshPhysicalMaterial({map:tx,transparent:true,metalness:.6,roughness:.25,envMapIntensity:1.6}));m.rotation.y=Math.PI;m.position.set(0,-.02,-D/2-.0024);phone.add(m)}
screen.renderOrder=-2;                                             // the screen first: what sits behind it is then skipped, which halves the work
// the parts that lift out. Each keeps its own crop of the page, so it returns to exactly where it was
const vid=K==='card'?{c:Object.assign(document.createElement('canvas'),{width:678,height:1206})}:null;if(vid){vid.t=new T.CanvasTexture(vid.c);vid.t.colorSpace=T.SRGBColorSpace;vid.t.anisotropy=ANI;vid.i=new Image()}
const edge=new T.MeshPhysicalMaterial({color:CF.side,metalness:.4,roughness:.2,clearcoat:1,clearcoatRoughness:.08});
const parts=rects.map((r,i)=>{const w=r.w*px,h=r.h*px,cx=(r.x+r.w/2)*px-sw/2,cy=sh/2-(r.y+r.h/2)*px,g=new T.Group(),rad=Math.max(.0045,r.r*px),d=.014;
 const m=new T.MeshBasicMaterial({map:full,color:LUM}),f=new T.Mesh(uv(flat(w,h,rad),cx,cy),m);if(r.n==='video'){const u=f.geometry.attributes.uv,p=f.geometry.attributes.position;for(let j=0;j<p.count;j++)u.setXY(j,p.getX(j)/w+.5,p.getY(j)/h+.5);m.map=vid.t}
 f.position.z=.0006;f.renderOrder=-3;const s=new T.Mesh(ex(w,h,rad,d,.0022),edge);s.position.z=-d/2+.0002;const gl=new T.Mesh(flat(w,h,rad),glass.material.clone());gl.position.z=.0014;g.add(s,f,gl);phone.add(g);return{...r,g,s,gl,cx,cy,w,h,i}});
// hides the card's own small photo while the bigger one rides above it
const patch=new T.Mesh(new T.CircleGeometry(.0925,64),new T.MeshBasicMaterial({color:new T.Color('#fbf8f1').multiply(LUM)}));{const f=parts.find(p=>p.n==='face');patch.position.set(f.cx,f.cy,zs+.0012);patch.visible=false;phone.add(patch)}
// where each part flies: thumbnails ride a ring around the phone, the rest come out towards the camera
const th=parts.filter(p=>/^t\d/.test(p.n)),by=n=>parts.find(p=>p.n===n);
const FLY={ig:{face:[-.33,.83,.34,1.3],stats:[.17,.93,.16,1.05],bio:[.03,.3,.24,1.06],b1:[-.36,.06,.42,1.2],b2:[.4,-.1,.34,1.15],b3:[.42,.52,.3,1.15],tabs:[0,-.3,.12,.95],top:[0,1.12,.05,.95]},
fb:{cover:[0,.84,.2,1.04],face:[-.32,.42,.46,1.15],stats:[.18,.36,.3,1.02],b1:[-.3,.02,.42,1.15],b2:[.36,-.1,.34,1.12],b3:[.44,.62,.4,1.2],bio:[.05,-.3,.24,1.04],tabs:[0,.13,.1,.95],top:[0,1.14,.05,.95]},
card:{video:[0,-.02,.36,1.08],face:[.33,.86,.4,1.3],stats:[-.2,.84,.26,1.04],b1:[.46,.38,.5,1.12],b2:[.5,.08,.26,1.12],b3:[.46,-.24,.46,1.12],b4:[-.48,.3,.3,1.12],call:[-.03,-.78,.36,1.08],get:[.06,-.98,.2,1.05],top:[0,1.12,.1,1.05]}}[K];
if(FIT&&K==='card'){FLY.face=[.31,.84,.42,2.25];FLY.top=[-.2,1.13,.1,.72];FLY.stats=[-.23,.8,.26,1.06]}
for(const k in FLY){const f=FLY[k];f[0]*=Z.sx;f[1]*=Z.sy;if(Math.abs(f[0])>.25)f[3]*=Z.ps||1}
parts.forEach(p=>{p.f=FLY[p.n]||null;p.d=p.f?(p.n==='face'?0:.06+.05*(p.i%6)):.1+.055*p.i%.45});
const T1=at(1.6),OUTT=at(6),HOME=at(13),SPIN=at(15.2),END=at(16.6);
// camera: a slow drift inside each shot, a hard speed ramp between shots. [start, az, el, dist, look x, look y, fov | drift per second of az, el, dist, y]
const SH={ig:[[0,-62,8,3.1,0,0,30,16,-2,.0,0],[2,-26,14,1.02,-.12,.5,34,8,-2,-.04,-.1],[4,30,-10,1.02,.02,-.18,34,-9,2,.03,-.07],[5.8,-14,5,5.0,0,0,30,17,1.2,-.1,0],[9.4,34,-7,3.0,-.05,.12,36,-19,3,.05,-.04],[12.6,-5,3,4.1,0,0,30,5,0,.02,0],[16,0,0,5.3,0,-.42,30,0,0,-.02,0]],
fb:[[0,70,-12,2.9,0,0,30,-18,4,0,0],[2,20,10,1.1,.02,.42,34,-8,-2,-.03,-.09],[4,-32,-8,1.02,0,-.3,34,9,2,0,.07],[5.8,16,-6,5.0,0,0,30,-17,1.5,-.1,0],[9.4,-36,8,3.0,.03,.1,36,20,-3,.05,0],[12.6,6,-2,4.1,0,0,30,-5,0,.02,0],[16,0,0,5.3,0,-.42,30,0,0,-.02,0]],
card:[[0,-40,34,3,0,0,30,12,-9,0,0],[2,28,-8,.98,.1,.5,34,-8,2,0,-.08],[4,-24,10,1.1,-.08,0,34,8,-2,0,-.07],[5.8,-18,-5,5.0,0,0,30,17,1.5,-.1,0],[9.4,30,9,3.0,-.03,-.05,36,-18,-3,.05,.03],[12.6,-5,2,4.1,0,0,30,5,0,.02,0],[16,0,0,5.3,0,-.42,30,0,0,-.02,0]]}[K];
if(Z.fit&&K==='card')SH.splice(0,6,[0,-40,26,5.75,0,0,30,12,-8,0,0],[2,36,-9,5.7,0,0,30,-11,3,-.04,0],[4,-34,11,5.7,0,0,30,11,-3,-.04,0],[5.8,-18,-4,6.0,0,.02,30,17,1,-.04,0],[9.4,26,7,5.9,0,.02,30,-15,-2,.02,0],[14,-5,2,5.62,0,0,30,5,0,.02,0]);
const lift=t=>Z.fit?mix(Z.up,-Z.dn,ramp((t-at(16)+.36)/.62)):0;
SH.slice(3,6).forEach(s=>{s[3]*=Z.far});SH[6][3]=Z.end[0];SH[6][5]=Z.end[1];
const pose=(s,t)=>{const d=t-at(s[0]);const c=d*CALM;return[s[1]+s[7]*c,s[2]+s[8]*c,s[3]+s[9]*c,s[4],s[5]+s[10]*c,s[6]]};
const camAt=t=>{let p=pose(SH[0],t);for(let i=1;i<SH.length;i++){const w=ramp((t-at(SH[i][0])+.36)/.62);if(w>0){const n=pose(SH[i],t);p=p.map((v,j)=>mix(v,n[j],w))}}return p};
const v=new T.Vector3(),qa=new T.Quaternion(),qb=new T.Quaternion(),eu=new T.Euler();
const place=t=>{
 const c=camAt(t),a=c[0]*Math.PI/180,e=c[1]*Math.PI/180;cam.fov=c[5];cam.position.set(Math.sin(a)*Math.cos(e)*c[2]+c[3]*.3,Math.sin(e)*c[2]+c[4],Math.cos(a)*Math.cos(e)*c[2]);cam.lookAt(c[3],c[4],0);
 // entrance: out of the dark with a fast turn that settles on a spring; later one full turn before the name
 const en=spring(t-.05,3.4,5.2),sp=ramp((t-SPIN)/(END-SPIN+.25));phone.rotation.set(mix(-1.1,0,en),mix(-5.6,0,en)+sp*Math.PI*2,mix(.5,0,en));phone.position.set(Z.end[2]*ramp((t-SPIN-.1)/(END-SPIN+.2)),mix(FIT?-.1:-1.6,0,out(t/.9))+Math.sin(t*1.5)*.012*CALM,mix(FIT?-.35:-3.5,0,out(t/.8)));
 sc.environmentRotation.set(0,t*.42+.6+en*.4,.15*Math.sin(t*.6));sc.environmentIntensity=mix(.55,1.25,cl(t/1.2));
 patch.visible=false;const any=t>OUTT-.05&&t<HOME+1.6;scr.map=any?hole:full;const ring=(t-OUTT)*.62+.5;
 cam.updateMatrixWorld();phone.updateMatrixWorld();qa.copy(phone.quaternion).invert().multiply(cam.quaternion);
 parts.forEach(p=>{const o=spring(t-OUTT-p.d,4.4,8.4),h=spring(t-HOME-p.d*.9,6.2,8),l=o*(1-h),L=Math.max(0,l);const vis=any;p.g.visible=vis||p.n==='video';if(!vis){p.g.position.set(p.cx,p.cy,zs+.0004);p.g.scale.set(1,1,1);p.g.quaternion.identity();p.s.visible=p.gl.visible=false;if(FIT&&p.n==='face'){p.g.visible=p.s.visible=true;const e=ramp((t-END+.1)/.6);patch.visible=true;p.g.position.set(p.cx+.07*e,p.cy+.014+.036*e,zs+.03);p.g.scale.setScalar(mix(POP,1.75,e))}return}
  let x,y,z,s,rz,tw;if(p.f){[x,y,z,s]=p.f;x+=Math.sin(t*1.1+p.i)*.025*CALM;y+=Math.cos(t*1.3+p.i*2)*.03*CALM;rz=Math.sin(t*.9+p.i)*.05*CALM;tw=Math.sin(t*1.2+p.i*1.7)*.3*CALM;if(FIT&&p.n==='face')rz=tw=0}
  else{const n=th.indexOf(p),A=ring+n/th.length*Math.PI*2;x=Math.sin(A)*Z.ring;z=Math.cos(A)*.6;y=[-.84,-.4,.6,-.66,.08,-.88][n%6]*Z.sy+Math.sin(t+n)*.03;s=1.5*(Z.ps?1+(Z.ps-1)*.6:1);rz=.06*Math.sin(n*2+t);tw=.28*Math.sin(A)}
  // travel in an arc: first straight up from the glass, then out to its place
  const lift=cl(L*3),go=io((L-.12)/.88)*(L>1?1:1)+(L>1?L-1:0);p.g.position.set(mix(p.cx,x,go),mix(p.cy,y,go),zs+.0004+lift*.05+(z-.05)*go);const k=mix(FIT&&p.n==='face'?POP:1,s,cl(go,0,1.1));if(FIT&&p.n==='face'){p.g.position.z+=.03*(1-go);p.g.position.y+=.014*(1-go)}p.g.scale.set(k,k,k);
  eu.set(0,tw*go,rz*go);qb.setFromEuler(eu);p.g.quaternion.identity().slerp(qa,.72*cl(go)).multiply(qb);p.s.visible=L>.004;p.gl.material.opacity=.09;p.gl.visible=L>.02});
};
// motion blur: several moments inside one open shutter, added up in linear light, each nudged a little so edges come out smooth
const opt={type:T.HalfFloatType,depthBuffer:true},ra=new T.WebGLRenderTarget(W,H,opt),rb=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,depthBuffer:false});
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),am=new T.ShaderMaterial({uniforms:{m:{value:ra.texture},k:{value:1/SUB}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D m;uniform float k;void main(){vec3 c=min(texture2D(m,u).rgb,vec3(3.));gl_FragColor=vec4(c*k,1.);}',blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true});
const om=new T.ShaderMaterial({uniforms:{m:{value:rb.texture}},vertexShader:am.vertexShader,fragmentShader:'varying vec2 u;uniform sampler2D m;vec3 s(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));}void main(){vec3 c=texture2D(m,u).rgb;c=mix(c,vec3(1.)-exp(-(c-.9)*2.2)*.1,step(.9,c));gl_FragColor=vec4(s(clamp(c,0.,1.)),1.);}',depthTest:false});
const quad=new T.Mesh(new T.PlaneGeometry(2,2),am);qs.add(quad);R.autoClear=false;
const cx=document.getElementById('cv').getContext('2d'),end=document.getElementById('end');end.className=K+' f'+FM;document.body.style.cssText=`width:${W}px;height:${H}px`;Object.assign(document.getElementById('cv'),{width:W,height:H});
const row=(c,s)=>`<div class="ln ${c}">${[...s].map(x=>`<i>${x}</i>`).join('')}</div>`;end.innerHTML=row('n',CF.name)+row('u',CF.user)+`<div class="qr"><img src="img/qr-${K}.png"></div><div class="q" style="background:${CF.pill};color:${CF.ink||'#fff'}">${K==='card'?'Scan to open my card':'Scan, book a time, get a quote'}</div>`;const pill=end.querySelector('.q'),qr=end.querySelector('.qr');await qr.firstChild.decode();const L1=[...end.querySelectorAll('.n i')],L2=[...end.querySelectorAll('.u i')];
const pj=(t,u)=>{place(Math.max(0,t));cam.aspect=W/H;cam.clearViewOffset();cam.updateProjectionMatrix();cam.updateMatrixWorld();phone.updateMatrixWorld();return[[-.3,.6],[.3,-.6],[.3,.6]].map(([x,y])=>v.set(x,y,zs).applyMatrix4(phone.matrixWorld).project(cam).clone())};
const need=t=>{const a=pj(t-.25/30),b=pj(t+.25/30);let d=0;a.forEach((p,i)=>{const e=Math.hypot((p.x-b[i].x)*W/2,(p.y-b[i].y)*H/2);if(e<4000)d=Math.max(d,e)});const f=t>OUTT&&t<OUTT+.7||t>HOME&&t<HOME+.8;return Math.round(cl(d/4.2,f?SUB*1.5:SUB*.8,SUB*4))};
window.render=async t=>{
 if(vid){const n=String(Math.min(766,Math.floor((t+1)*30)+1)).padStart(4,'0');if(vid.n!==n){vid.n=n;vid.i.src=`ad/${n}.jpg`;await vid.i.decode().catch(()=>{});const g=vid.c.getContext('2d');g.drawImage(vid.i,0,0,678,1206);vid.t.needsUpdate=true}}
 R.setRenderTarget(rb);R.clear();const N=need(t);am.uniforms.k.value=1/N;for(let i=0;i<N;i++){place(Math.max(0,t+(i/N-.5)*(SHUT/30)));cam.aspect=W/H;cam.setViewOffset(W,H,((i*.618)%1)-.5+(Z.left||0),((i*.381+.3)%1)-.5+lift(t),W,H);cam.updateProjectionMatrix();R.setRenderTarget(ra);R.clear();R.render(sc,cam);quad.material=am;R.setRenderTarget(rb);R.render(qs,qc)}
 quad.material=om;R.setRenderTarget(null);R.clear();R.render(qs,qc);
 cx.globalCompositeOperation='source-over';cx.filter='none';cx.drawImage(R.domElement,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=.07;cx.filter='blur(38px) brightness(.9)';cx.drawImage(R.domElement,0,0);cx.globalAlpha=1;
 cx.globalCompositeOperation='source-over';cx.filter='none';const f=1-cl(t/.25)+0;if(f>0){cx.fillStyle=`rgba(0,0,0,${f})`;cx.fillRect(0,0,W,H)}
 L1.forEach((e,i)=>{e.style.transform=`translateY(${(1-Math.min(1.04,spring(t-END-.1-i*.028,7,9)))*125}%)`});L2.forEach((e,i)=>{e.style.transform=`translateY(${(1-out((t-END-.5-i*.012)/.5))*130}%)`});{const g=t-END-.4;qr.style.opacity=cl(g*12);qr.style.transform=`scale(${.6+.4*spring(g,7,9)})`}{const p=t-END-.95;pill.style.opacity=cl(p*8);pill.style.transform=`scale(${.72+.28*spring(p,7,9)})`}end.style.visibility=t>END?'visible':'hidden'};
window.prof=t=>{const g=R.getContext(),b=new Uint8Array(4),fin=()=>g.readPixels(0,0,1,1,g.RGBA,g.HALF_FLOAT||g.UNSIGNED_BYTE,new Uint16Array(4));const o={need:need(t)};const T0=(n,f)=>{f();fin();const a=performance.now();for(let i=0;i<4;i++)f();fin();o[n]=Math.round((performance.now()-a)/4)};place(t);T0('scene',()=>{R.setRenderTarget(ra);R.clear();R.render(sc,cam)});T0('add',()=>{quad.material=am;R.setRenderTarget(rb);R.render(qs,qc)});phone.children.forEach((c,i)=>{if(i>3)return;c.visible=false;T0('no'+i,()=>{R.setRenderTarget(ra);R.clear();R.render(sc,cam)});c.visible=true});glass.visible=false;T0('noglass',()=>{R.setRenderTarget(ra);R.clear();R.render(sc,cam)});glass.visible=true;return o};
// where everything sits on the picture at time t, in pixels: [left, top, right, bottom] of the phone and of every lifted part
window.box=t=>{place(t);cam.aspect=W/H;cam.setViewOffset(W,H,Z.left||0,lift(t),W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();phone.updateMatrixWorld(true);const o={};const add=(n,m,w,h,z)=>{const b=[1e9,1e9,-1e9,-1e9];for(const x of[-1,1])for(const y of[-1,1])for(const k of z){v.set(x*w/2,y*h/2,k).applyMatrix4(m).project(cam);const X=(v.x+1)*W/2,Y=(1-v.y)*H/2;b[0]=Math.min(b[0],X);b[1]=Math.min(b[1],Y);b[2]=Math.max(b[2],X);b[3]=Math.max(b[3],Y)}o[n]=b.map(Math.round)};
 add('phone',phone.matrixWorld,sw+.05,sh+.05,[-D/2,D/2]);if(t>OUTT&&t<HOME+1.6)parts.forEach(p=>add(p.n,p.g.matrixWorld,p.w,p.h,[0]));return o};
window.CUES=[[.02,'riser',-24],[at(1)-.1,'hit',-14],[at(2)-.3,'whoosh',-16],[at(4)-.3,'whoosh',-16],[at(5.8)-.32,'whoosh',-12],[OUTT,'hit',-9],...[0,1,2,3].map(i=>[OUTT+.12+i*.11,'pop',-17]),[at(9.4)-.3,'whoosh',-15],[at(12.6)-.3,'whoosh',-17],...[0,1,2,3].map(i=>[HOME+.14+i*.1,'pop',-18]),[SPIN+.05,'whoosh',-13],[END+.1,'hit',-13],[END+.15,'shine',-17],[END+.97,'pop',-14]];window.TL={dur:DUR,out:OUTT,home:HOME,end:END,beat:B};
await document.fonts.ready;window.READY=1;
