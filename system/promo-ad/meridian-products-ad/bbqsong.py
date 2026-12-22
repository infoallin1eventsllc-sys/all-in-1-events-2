#!/usr/bin/env python3
# "Delta Blues" (Adobe Stock 438224478) cut to the barbecue ad: solo guitar, then the band enters exactly as Texas lights up (3.76 s with the cover).
# The song rests for half a beat right where it should fade, so at 25.3 s (the change to the ending) it moves on by whole bars to a passage that keeps playing.
# The jump is chosen where the drums before and after match best. use: bbqsong.py <438224478.wav> <out.wav>
import numpy as np,subprocess,sys,wave
R=48000;a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-t','150','-i',sys.argv[1],'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
S=8.64;J=25.3;m=np.abs(a.mean(1));h=R//100;e=np.array([np.sqrt((m[i:i+h]**2).mean()) for i in range(0,len(m)-h,h)]);d=np.clip(np.diff(np.log(e+1e-4)),0,None);d=np.convolve(d,np.ones(3)/3,'same')
j=int((S+J)*100);ref=d[j-300:j+300];c=[]
for k in range(j+200,len(d)-1200):
    x=d[k-300:k+300];s=float(np.corrcoef(ref,x)[0,1])
    if s<.35:continue
    q=[20*np.log10(np.sqrt((m[int((k/100+t-J)*R):int((k/100+t-J)*R)+R//4]**2).mean())+1e-6) for t in np.arange(29.3,31.6,.25)]
    c.append((max(np.maximum(0,q[i]-q[i+1]) for i in range(len(q)-1))-6*s,s,k/100))
c.sort();print('best',c[:3]);k=c[0][2]
t=np.arange(int(33*R))/R;o=np.zeros((len(t),2),np.float32);n=int(J*R);x=int(.06*R);o[:n+x]=a[int(S*R):int(S*R)+n+x];f=np.linspace(0,1,x)[:,None];b=a[int(k*R):int(k*R)+len(t)-n];o[n:n+x]=o[n:n+x]*np.cos(f*np.pi/2)+b[:x]*np.sin(f*np.pi/2);o[n+x:]=b[x:]
o[t<3.7]*=1.58;o=np.clip(o*.8,-1,1)
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype(np.int16).tobytes());w.close()
