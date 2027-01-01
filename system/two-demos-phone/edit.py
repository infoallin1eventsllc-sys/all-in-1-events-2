# the 19 phone fixes, applied to a fresh copy of main every time
import subprocess,sys
R='/home/user/meridian-interface-website/';P='public/demos/'
def src(f):return subprocess.check_output(['git','-C',R,'show','origin/main:'+P+f]).decode()
def put(f,s,E):
    for a,b in E:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(R+P+f,'w').write(s)
J=src('outburst/app.js')
put('outburst/app.js',J,[
# 1 the tag hangs clear of the color buttons
("room=vh-(tall?128:16)-Y,s=cl(room/148,.62,1.12);tagAt=`translate(${X}px,${Y+26*s-out*out*vh*.4}px)`",
 "room=vh-(tall?128:16)-Y,s=cl(room/148,tall?.74:.62,1.12),top=tall?Math.min(Y,vh-122-115*s):Y;tagAt=`translate(${X}px,${top+26*s-out*out*vh*.4}px)`"),
# 2 the sky is mixed from one row only: shrinking the whole picture let the jacket under it bleed in
("const soft=document.createElement('canvas');","const row1=document.createElement('canvas');row1.width=W;row1.height=1;const r1=row1.getContext('2d');\nconst soft=document.createElement('canvas');"),
("tx.imageSmoothingQuality='high';tx.drawImage(b,0,row,W,3,0,0,7,1);","r1.drawImage(b,0,row,W,1,0,0,W,1);tx.imageSmoothingQuality='high';tx.drawImage(row1,0,0,7,1);"),
# 4, 5 on a phone the menu has its own ground once the first screen is gone
("i=j});if(i!==bw){bw=i;bar.style.backgroundColor=parts[i][1];",
 "i=j});const z=i?0:zipP(),g=!i&&phone.matches&&prog()>.03?z>.22?'var(--p)':'rgba(187,198,204,.94)':parts[i][1],k=i+g;if(k!==bw){bw=k;bar.style.backgroundColor=g;"),
("utx.style.translate=`0 ${(1-z)*vh*.16}px`;","utx.style.translate=`0 ${((1-z)*.16+(phone.matches?cl(z*2-1,0,1)*.15:0))*vh}px`;"),
# 5 the jump sits lower so both fists clear the menu
("[102,1,.5,1],[138,1,.5,1],","[102,.74,.5,1],[138,.74,.5,1],"),
# 11 the clip starts bigger on a phone, so there is less empty black around it
("cw=mix(w*(tall?.62:.3),w,e),ch=mix(h*(tall?.34:.46),h,e),x=(w-cw)/2,y=(h-ch)/2+(1-lead)*h*.16;",
 "cw=mix(w*(tall?.9:.3),w,e),ch=mix(h*(tall?.64:.46),h,e),x=(w-cw)/2,y=(h-ch)/2+(1-lead)*h*(tall?-.06:.16);"),
# 3 the bar drops its color menu while the color buttons are on the screen
("addEventListener('scroll',buybar,{passive:true});",
 "const inView=new Set();new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?inView.add(x.target):inView.delete(x.target));document.body.classList.toggle('hues',inView.size>0)}).observe($('#stageMoods'));\nnew IntersectionObserver(e=>document.body.classList.toggle('post',e[0].isIntersecting),{rootMargin:'-45% 0px -45%'}).observe(pin2);\naddEventListener('scroll',buybar,{passive:true});"),
])
put('outburst/index.html',src('outburst/index.html'),[])
C=src('outburst/style.css')+'''
/* ---------- phone fixes, 1 Jan 2027 ---------- */
@media(max-width:899px){
 .hues #bC{display:none}
 #poster{height:calc(var(--ph2,100vh) + 100vh);margin-top:-8svh}#sheetb{margin-top:-70vh}
 .post #buybar{transform:translateY(130%);visibility:hidden}
 .pin2{padding:78px var(--r) 20px var(--l)}
 .pw{--pw:clamp(128px,calc((100svh - var(--bar) - 342px)*.5625),230px);grid-template:"h h" auto "p l" auto "p f" auto "p d" auto "p m" auto "p g" 1fr "c c" auto "s s" auto/var(--pw) minmax(0,1fr);gap:10px 20px;align-items:start;max-width:560px}
 .pshow,.field,.pform .row{display:contents}
 #ph{grid-area:h;font-size:clamp(34px,10vw,56px);margin-bottom:4px}#pc{grid-area:p;width:100%}
 .pform label{grid-area:l;margin:0 0 -8px}#word{grid-area:f;width:100%;font-size:clamp(28px,8vw,44px);border-bottom:4px solid var(--ink)}
 .field #dice{grid-area:d;padding:0 10px}#mix{grid-area:m;padding:0 10px;font-size:15px;min-height:44px!important}
 .drag{grid-area:g;margin:0;align-self:center;justify-self:center}
 #posterMoods{grid-area:c;width:100%;height:54px;margin-top:6px}#posterMoods button{height:54px}#save{grid-area:s;width:100%;min-height:52px!important}
 .js #poster .row>*{opacity:1;translate:none}
 #sizeMsg:empty{min-height:0;margin:-18px 0 0}.gbuy{gap:14px}#sizeMsg:empty+#fit{margin-top:-6px}
 #get{padding-bottom:26px}#facts{padding-top:20px}
}
@media(max-width:719px){
 #s1 .demo{text-wrap:balance}#fill{display:block;min-height:44px;margin:0 0 -10px}
 #tabs{gap:5px}#tabs button{flex:1 1 auto;padding:0 8px;font-size:15px}
}
@media(max-width:359px){#tabs button{padding:0 4px;font-size:13px}.say{font-size:24px}#mix{font-size:14px}}
@media(max-width:899px) and (prefers-reduced-motion:reduce){#poster{height:auto;margin-top:0}#sheetb{margin-top:0}}
'''
open(R+P+'outburst/style.css','w').write(C)
# ---------------- Big Boy Subs
h=src('big-boy-subs/index.html')
css='''
/* phone fixes, 1 Jan 2027 */
.planner[hidden]{display:none}.only{display:none}
@media(max-width:959px){
 .brand img{transform-origin:0 0;transition:transform .25s}.down .brand img{transform:translateY(5px) scale(.6)}
 .hero .wrap{padding-block:20px 22px;grid-template-areas:"head" "stage" "panel" "ctl"}
 .head h1{font-size:clamp(38px,11vw,72px)}.head p{margin-top:8px;font-size:16px;line-height:1.4}
 .stage{height:calc(52vw + 6px);max-height:420px;margin-top:0}.film{transform:translate(-50%,-50%)}
 .panel{padding:14px;border-radius:22px;display:grid;gap:8px}.panel fieldset{margin:0}
 .panel legend{float:left;width:58px;margin:0;line-height:50px;font-size:15px}.panel .two{gap:8px}
 .panel .opt{min-height:50px;padding:4px 6px 4px 5px;gap:8px;font-size:15px;border-radius:13px}.panel .opt i{width:38px;height:38px;border-radius:9px}
 .panel .btn{margin-top:4px}.with{order:1;margin:2px 0 0;font-size:14px;line-height:1.4;text-align:center}
 .ctl{grid-area:ctl;position:static;justify-content:center;gap:22px;margin-top:8px}.ctl button{border:0;background:none;padding:0 6px;text-decoration:underline;text-underline-offset:4px}
}
@media(max-width:619px){
 .pc{display:none}.only{display:inline}
 .cards{gap:0;margin-top:20px}.card{display:grid;grid-template-columns:126px minmax(0,1fr);gap:0 18px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}
 .card[data-k=club]{display:none}
 .card .art{grid-row:1/4;height:118px;border-radius:18px;align-self:center}.card .art img{width:106%;max-width:none;max-height:118px;bottom:auto;top:50%;transform:translate(-50%,-50%);object-position:50% 50%}.card:hover .art img{transform:translate(-50%,-50%)}
 .card .tag{position:static;display:none}.card h3{font-size:26px;margin:0 0 4px}.card p{font-size:15px;line-height:1.4}.card .buy{margin-top:8px;gap:8px}.card .buy .pr{font-size:26px}.card .btn{min-width:0;padding:0 18px;min-height:44px}
 .card:first-child{display:block;border:0;padding-top:0}.card:first-child .art{height:170px}.card:first-child .art img{width:104%;max-height:210px;top:46%}.card:first-child .tag{display:block;position:absolute}.card:first-child h3{font-size:32px;margin:14px 0 4px}.card:first-child p{font-size:16px}
 .planner .btn{width:100%}
 .quote .wrap{gap:18px}.quote img{width:76px;height:76px;padding:9px;border-radius:18px}.quote .wrap>div{display:flex;flex-direction:column}.quote h2{font-size:42px}.quote p{font-size:17px;margin-top:10px}
 .quote .act{margin-top:20px}.quote .act .btn{width:100%}.quote ul{order:1;margin-top:26px}.quote .num{display:none}
 .act .tel{flex-direction:column;padding-block:10px;line-height:1.25}.act .tel .only{display:block;font-size:24px;font-variant-numeric:tabular-nums}
}
@media(max-width:359px){
 .panel{padding:12px 10px}.panel legend{width:50px;font-size:13px}.panel .two{gap:6px}.panel .opt{gap:6px;font-size:13px;padding:4px}.panel .opt i{width:30px;height:32px}
 .card{grid-template-columns:100px minmax(0,1fr);gap:0 14px}.card .art{height:96px}.card .buy .pr{font-size:22px}.card .buy .btn{padding:0 12px;font-size:14px}.card:first-child .buy .btn{padding:0 18px;font-size:16px}
 .tray li img{width:52px}.more4 button{grid-template-columns:28px 1fr;font-size:13px;padding:6px}.more4 img{width:30px}
}
'''
i=h.rindex('</style>');h=h[:i]+css+h[i:]
put('big-boy-subs/index.html',h,[
('<p class="lead">Six subs people drive down the coast for.','<p class="lead"><span class="pc">Six</span><span class="only">Five</span> subs people drive down the coast for.'),
('<a class="btn" href="tel:+12818829198">Call now and get a quote</a>','<a class="btn tel" href="tel:+12818829198">Call now and get a quote<b class="only">281-882-9198</b></a>'),
])
put('big-boy-subs/app.js',src('big-boy-subs/app.js'),[
('`<article class="card">','`<article class="card" data-k="${k}">'),
# 41 the order button stays at the foot of the panel while the form scrolls behind it
('${sums()}<button class="btn" type="submit">Place order, ${usd(bill().t)}</button>','${sums()}<div class="pay"><button class="btn" type="submit">Place order, ${usd(bill().t)}</button></div>'),
# 34 the button opens and closes the planner, and says which
("e.target.setAttribute('aria-expanded',on);if(on){$('planner').scrollIntoView({block:'center'});","e.target.setAttribute('aria-expanded',on);e.target.textContent=on?'Close the planner':'Plan your catering';if(on){$('planner').scrollIntoView({block:innerHeight>900?'center':'start'});"),
# 24 the film's own controls sit under the choices on a phone; 37 the logo tucks into the bar on the way down
("setBg('deck');\n","setBg('deck');\nconst ctl=document.querySelector('.ctl'),narrow=matchMedia('(max-width:959px)'),seat=()=>narrow.matches?panel.after(ctl):document.querySelector('.stage').append(ctl);seat();narrow.addEventListener('change',seat);\nconst tuck=()=>document.body.classList.toggle('down',scrollY>24);addEventListener('scroll',tuck,{passive:true});tuck();\n"),
])
print('ok')
