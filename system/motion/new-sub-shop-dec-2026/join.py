import cv2,numpy as np,subprocess,scipy.io.wavfile as w
R=48000;rd=lambda f:w.read(f)[1].astype(np.float64)/32768
o,m,v=rd('orig.wav'),rd('mus.wav'),rd('v1.wav');g=np.load('g.npy')[1]
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
A,B=6.38,9.66;S=6.60
# music alone under the new line, ducked the way the film ducks it
def duck(mus,voc):
    w.write('a.wav',R,(np.clip(mus,-1,1)*32767).astype(np.int16));w.write('b.wav',R,(np.clip(voc,-1,1)*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i','a.wav','-i','b.wav','-filter_complex','[0:a][1:a]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=500:makeup=1','c.wav'],check=True);return rd('c.wav')
n=len(o);voc=np.zeros((n,2));i=int(S*R);voc[i:i+len(v)]=v
old=o[int(3.2*R):int(5.9*R)];voc*=10**((-20.3-db(v))/20)*1.0          # same loudness as the line before it
d=duck(m[:n],voc/g);new=d[:n]*g+voc
print('new line level %.1f, line before %.1f, line after %.1f, peak %.2f'%(db(new[int(6.7*R):int(9.2*R)]),db(old),db(o[int(10*R):int(13*R)]),abs(new[int(A*R):int(B*R)]).max()))
f=int(.12*R);k=np.zeros(n);k[int(A*R):int(B*R)]=1;r=np.sin(np.linspace(0,np.pi/2,f))**2;k[int(A*R):int(A*R)+f]=r;k[int(B*R)-f:int(B*R)]=r[::-1]
out=o*(1-k[:,None])+new*k[:,None];w.write('final.wav',R,(np.clip(out,-1,1)*32767).astype(np.int16))
def frames(p):
    c=cv2.VideoCapture(p)
    while 1:
        ok,f=c.read()
        if not ok:return
        yield f
T,P,E=list(frames('title.mp4')),list(frames('phone.mp4')),list(frames('end.mp4'));O=frames('/home/user/all-in-1-events-2/system/motion/renders/meridian-reel.mp4')
org=[None]*928;keep=set(range(337,811))
q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-i','final.wav','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf','14','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','reel.mp4'],stdin=subprocess.PIPE)
fin=None;cap=cv2.VideoCapture('/home/user/all-in-1-events-2/system/motion/renders/meridian-reel.mp4');cap.set(cv2.CAP_PROP_POS_FRAMES,337);_,fin=cap.read()
for n,of in enumerate(O):
    if n<69:f=T[n]
    elif n<84:k=int(round(1080*(n-69+1)/16));f=np.hstack([T[n][:,k:],P[n-69][:,:k]])
    elif n<322:f=P[n-69]
    elif n<337:k=int(round(1920*(n-322+1)/16));f=np.vstack([P[n-69][k:],fin[:k]])
    elif n<809:f=of
    else:f=(E[min(n-802,len(E)-1)].astype(np.float32)*min((n-808)/9,1)).astype(np.uint8)
    q.stdin.write(f.tobytes())
q.stdin.close();q.wait()
