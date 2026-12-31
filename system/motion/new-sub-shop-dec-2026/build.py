import subprocess,os,sys
from PIL import Image,ImageDraw
import cards
from cards import W,H,PAPER,INK,SLATE,STEEL,SOFT,B,R
FPS=30;X=.5
def layer():return Image.new('RGBA',(W,H),(0,0,0,0))
S=lambda im,n:im.save(f'assets/layers/{n}.png')
Image.new('RGB',(W,H),PAPER).save('assets/layers/paper.png');Image.new('RGB',(W,H),INK).save('assets/layers/ink.png')
# title: same card, no city; the headline a size smaller so it no longer touches the edge
x,y=110,700;im=layer();ImageDraw.Draw(im).text((x,y),'WHAT WE BUILD',font=B(38),fill=STEEL);S(im,'reel-kicker');y+=96
for i,ln in enumerate(['Apps. Dashboards.','AI systems.']):
    im=layer();ImageDraw.Draw(im).text((x,y),ln,font=B(94),fill=INK);S(im,f'reel-head{i}');y+=110
y+=26;RY=y;im=layer();ImageDraw.Draw(im).rounded_rectangle([x,y,x+120,y+10],5,fill=SLATE);S(im,'reel-rule');y+=64
im=layer();ImageDraw.Draw(im).text((x,y),'Meridian Interface',font=R(40),fill=SOFT);S(im,'reel-sub')
# end card: same, without the city line
mark=Image.open('meridian-mark.png').convert('RGBA');mark.thumbnail((250,250),Image.LANCZOS);im=layer();im.paste(mark,((W-mark.width)//2,620),mark);S(im,'end-mark')
im=layer();d=ImageDraw.Draw(im);y=940
for ln,f,c in(('MERIDIAN',B(72),'#FFFFFF'),('INTERFACE',R(40),'#CBD5E1')):
    tr=18 if ln=='MERIDIAN' else 14;tot=sum(d.textlength(ch,font=f) for ch in ln)+tr*(len(ln)-1);cx=(W-tot)/2
    for ch in ln:d.text((cx,y),ch,font=f,fill=c);cx+=d.textlength(ch,font=f)+tr
    y+=100
S(im,'end-wordmark')
im=layer();d=ImageDraw.Draw(im);ln='Websites · Apps · Marketing Systems';d.text(((W-d.textlength(ln,font=R(40)))/2,1204),ln,font=R(40),fill='#94A3B8');S(im,'end-tagline')
im=layer();d=ImageDraw.Draw(im);c='meridianinterface.com';f=B(46);w=d.textlength(c,font=f);y=1330;d.rounded_rectangle([(W-w)/2-46,y-22,(W+w)/2+46,y+78],20,fill=STEEL);d.text(((W-w)/2,y+2),c,font=f,fill='#FFFFFF');S(im,'end-url')
def lt(text,sub,name,top=None):
    im=layer();d=ImageDraw.Draw(im);bh=60+76+58;t=top if top is not None else H-bh-300
    d.rounded_rectangle([70,t,W-70,t+bh],28,fill=(35,38,43,240));d.text((110,t+30),text,font=B(62),fill='#FFFFFF');d.text((110,t+108),sub,font=R(36),fill='#9FB2C9');S(im,name)
lt('Every order, built their way','Bread, meat, cheese and sides','cap0');lt('Ready when they are','Pickup or delivery, with the time','cap1',top=330)
def run(a):subprocess.run(['ffmpeg','-y','-v','error',*a],check=True)
ease=lambda st,d:f'pow(1-min(max(t-{st},0)/{d},1),3)'
L=lambda n:f'assets/layers/{n}.png';T,E=2.8,4.2;Q=['-c:v','libx264','-preset','medium','-crf','12','-r','30']
def title():
    ins=['-loop','1','-t',str(T),'-i',L('paper')]
    for n in('kicker','head0','head1','rule','sub'):ins+=['-loop','1','-t',str(T),'-i',L('reel-'+n)]
    fc=(f"[0:v]fps={FPS},format=yuva420p[b];[1:v]format=yuva420p,fade=in:st=0.05:d=0.35:alpha=1[k];[b][k]overlay=x='-420*{ease(0.05,0.5)}':y=0[b1];"
    f"[2:v]format=yuva420p,fade=in:st=0.30:d=0.4:alpha=1[h0];[b1][h0]overlay=x=0:y='70*{ease(0.30,0.6)}'[b2];[3:v]format=yuva420p,fade=in:st=0.50:d=0.4:alpha=1[h1];[b2][h1]overlay=x=0:y='70*{ease(0.50,0.6)}'[b3];"
    f"[4:v]format=yuva420p[r];[b3][r]overlay=x=0:y=0:enable='gte(t,0.95)'[b4];color=c=#F5F4EF:s=140x24:r={FPS}:d={T}[strip];[b4][strip]overlay=x='104+136*(1-{ease(0.95,0.45)})':y={RY-8}:enable='between(t,0.95,1.45)'[b5];"
    f"[5:v]format=yuva420p,fade=in:st=1.25:d=0.45:alpha=1[s];[b5][s]overlay=x=0:y='40*{ease(1.25,0.6)}'[b6];[b6]zoompan=z='1+0.05*on/{int(T*FPS)}':d=1:s=1080x1920:fps={FPS},format=yuv420p[v]")
    run([*ins,'-filter_complex',fc,'-map','[v]','-t',str(T),*Q,'title.mp4'])
def end():
    ins=['-loop','1','-t',str(E),'-i',L('ink')]
    for n in('mark','wordmark','tagline','url'):ins+=['-loop','1','-t',str(E),'-i',L('end-'+n)]
    fc=(f"[0:v]fps={FPS},format=yuva420p[b];[1:v]format=yuva420p,fade=in:st=0.10:d=0.5:alpha=1[m];[b][m]overlay=x=0:y='60*{ease(0.10,0.7)}'[b1];[2:v]format=yuva420p,fade=in:st=0.55:d=0.5:alpha=1[w];[b1][w]overlay=x=0:y='40*{ease(0.55,0.7)}'[b2];"
    f"[3:v]format=yuva420p,fade=in:st=1.00:d=0.45:alpha=1[tg];[b2][tg]overlay=x=0:y='30*{ease(1.00,0.6)}'[b3];[4:v]format=yuva420p,fade=in:st=1.35:d=0.4:alpha=1[u];[b3][u]overlay=x=0:y='80*{ease(1.35,0.6)}'[b4];[b4]zoompan=z='1+0.04*on/{int(E*FPS)}':d=1:s=1080x1920:fps={FPS},format=yuv420p[v]")
    run([*ins,'-filter_complex',fc,'-map','[v]','-t',str(E),*Q,'end.mp4'])
N=268
def phone():
    import cv2,numpy as np
    F='/tmp/claude-0/s/469856706621/scratchpad/bbs/film/f/';rd=lambda i:cv2.imread(f'{F}{min(max(int(round(i)),0),491):04d}.jpg').astype(np.float32)
    parts=[(16,140,1.),(140,200,1.5),(318,352,1.),(424,491,1.)];idx=[];cuts=[]
    for a,b,s in parts:
        if idx:cuts.append(len(idx))
        idx+=list(np.arange(a,b,s))
    idx+= [491]*(N-len(idx));idx=idx[:N];print('frames',len(idx),'cuts',cuts)
    for n,i in enumerate(idx):
        im=rd(i)
        for c in cuts[1:]:              # a five-frame dissolve where the film skips ahead
            if 0<=n-c<5:k=(n-c+1)/6;im=rd(idx[c-1])*(1-k)+im*k
        cv2.imwrite(f'seg/{n:04d}.jpg',np.clip(im,0,255).astype(np.uint8),[1,96])
    c1=(.7,4.2);c2=((cuts[2]+22)/30,N/30-.45)
    f=lambda k,c:f"[{k}:v]format=yuva420p,fade=in:st={c[0]:.2f}:d=0.35:alpha=1,fade=out:st={c[1]-.35:.2f}:d=0.35:alpha=1[c{k}]"
    run(['-framerate','30','-i','seg/%04d.jpg','-loop','1','-t',str(N/30),'-i',L('cap0'),'-loop','1','-t',str(N/30),'-i',L('cap1'),'-filter_complex',
     f"[0:v]scale=1080:1920:flags=lanczos:out_range=tv,format=yuva420p[b0];{f(1,c1)};{f(2,c2)};[b0][c1]overlay=x=0:y='70*{ease('%.2f'%c1[0],.55)}':enable='between(t,{c1[0]:.2f},{c1[1]:.2f})'[b1];[b1][c2]overlay=x=0:y='-50*{ease('%.2f'%c2[0],.55)}':enable='between(t,{c2[0]:.2f},{c2[1]:.2f})',format=yuv420p[v]",
     '-map','[v]','-t',f'{N/30:.4f}',*Q,'phone.mp4'])
{'t':title,'e':end,'p':phone}[sys.argv[1]]()
