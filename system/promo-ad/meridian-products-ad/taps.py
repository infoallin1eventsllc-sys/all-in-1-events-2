#!/usr/bin/env python3
"""Lays a soft tap under every touch of the home services ad (ad.html look=trades). Synthesised, owned.
use: taps.py <mix.wav> <tl.json written by render.cjs> <out.wav>"""
import sys,json,wave,numpy as np
w=wave.open(sys.argv[1]);sr,ch,n=w.getframerate(),w.getnchannels(),w.getnframes();assert w.getsampwidth()==2
a=np.frombuffer(w.readframes(n),np.int16).astype(np.float32).reshape(-1,ch)/32768
T=json.load(open(sys.argv[2]));L=.38;taps=[T['web']-L]+[T[k]-L for k in('ad','card','crm','hire','all')]+[T['web']+1.75,T['card']+1.75,T['hire']-.97]+[T['all']+2.1+i*.16 for i in range(6)]
for i,t in enumerate(taps):
    x=np.arange(int(.11*sr))/sr;f=620 if i<9 else 760+60*(i-9)
    s=(np.sin(2*np.pi*(f*x+900*(1-np.exp(-x*60))/60))*np.exp(-x*46)+.35*np.random.default_rng(3).standard_normal(len(x))*np.exp(-x*400))*np.minimum(1,x*900)*(.13 if i<9 else .09)
    k=int(t*sr);a[k:k+len(s)]+=s[:len(a)-k,None]
o=wave.open(sys.argv[3],'wb');o.setnchannels(ch);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes());print(len(taps),'taps, peak',round(float(np.abs(a).max()),2))
