#!/usr/bin/env python3
"""Makes this ad's own sounds (nothing licensed or copied): a ringtone, a phone buzzing on a desk, a water drip, a splash, a clock tock. use: sfx.py <out folder>"""
import numpy as np,wave,sys,os
R=48000;o=sys.argv[1];os.makedirs(o,exist_ok=True);rng=np.random.default_rng(4)
def save(n,x):
    x=x/np.abs(x).max()*.9;w=wave.open(f'{o}/{n}.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes());w.close()
t=lambda d:np.arange(int(R*d))/R
def bar(f,d=.5):                                   # a soft wooden bar
    x=t(d);return (np.sin(2*np.pi*f*x)*np.exp(-9*x)+.35*np.sin(2*np.pi*f*3.93*x)*np.exp(-26*x)+.12*np.sin(2*np.pi*f*9.2*x)*np.exp(-60*x))*np.minimum(1,x/.002)
ring=np.zeros(int(R*1.5))
for k,(at,f) in enumerate([(0,659.3),(.11,880),(.22,1108.7),(.33,880),(.55,659.3),(.66,880),(.77,1318.5)]):
    b=bar(f);i=int(at*R);ring[i:i+len(b)]+=b[:len(ring)-i]
save('ring',ring)
x=t(1.0);env=((np.sin(2*np.pi*1.45*x)>-.2)).astype(float);env=np.convolve(env,np.ones(900)/900,'same')*np.minimum(1,(1.0-x)/.06)
save('buzz',env*(np.sign(np.sin(2*np.pi*148*x))*.45+np.sin(2*np.pi*74*x)*.5+.12*rng.standard_normal(len(x))))
x=t(.28);f=520+900*np.minimum(1,x/.05)**1.6;save('drip',np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-22*x)*np.minimum(1,x/.004))
x=t(.6);n=rng.standard_normal(len(x));n=np.convolve(n,np.ones(14)/14,'same');save('splash',n*np.minimum(1,x/.02)*np.exp(-9*x))
x=t(.12);save('tock',(np.sin(2*np.pi*1150*x)*np.exp(-90*x)+.5*np.sin(2*np.pi*420*x)*np.exp(-60*x)))
