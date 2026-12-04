#!/usr/bin/env python3
"""Meridian's own sound effects, synthesised with ffmpeg (no samples from anyone else, so we own them).
usage: sfx.py make [outdir]          -> writes pop, whoosh, hit, tick, count, shine, glitch, riser, flash, flip, type .wav
       sfx.py mix ad_dir song.wav start out.m4a [len]
           reads ad_dir/cues.json ([[t, name, gain_db], ...], written by render-ad.cjs from window.CUES),
           lays each effect at its time over the song (from `start`, `len` s, default 15) and writes AAC.
The song stays the bed; effects are short and sit a little under it unless a cue gives its own gain."""
import json, os, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__))
SFX_DIR = os.path.join(KIT, '..', 'assets', 'sfx')
R = 48000

# name: (lavfi source, extra filter chain). Every sound ends with a short fade so nothing clicks.
DEF = {
    # soft bubble pop: a fast falling sine
    'pop':    ("aevalsrc='0.9*sin(2*PI*(900*t-2600*t*t))*exp(-38*t)':d=0.16", 'highpass=f=200'),
    # air whoosh: band-passed noise swelling and fading
    'whoosh': ("anoisesrc=d=0.55:c=pink:a=0.9", "bandpass=f=1400:width_type=o:w=1.6,volume='sin(PI*t/0.55)^2':eval=frame,lowpass=f=5000"),
    # deep impact: a low sine thump with a little noise on the attack
    'hit':    ("aevalsrc='0.95*sin(2*PI*(70*t-40*t*t))*exp(-5*t)+0.3*(random(0)-0.5)*exp(-60*t)':d=0.9", 'lowpass=f=900'),
    # one clock tick
    'tick':   ("aevalsrc='0.7*sin(2*PI*2400*t)*exp(-90*t)':d=0.05", 'highpass=f=800'),
    # counting: 14 ticks speeding up over 1 s
    'count':  ("aevalsrc='0.6*sin(2*PI*2600*t)*exp(-90*mod(sqrt(t)*14\\,1)/14*1.0*30)*lt(mod(sqrt(t)*14\\,1)\\,0.25)':d=1.0", 'highpass=f=900'),
    # sparkle: three bright sines with tremolo
    'shine':  ("aevalsrc='0.25*(sin(2*PI*2093*t)+sin(2*PI*2637*t)+sin(2*PI*3136*t))*exp(-3.2*t)':d=0.9", 'tremolo=f=14:d=0.5,highpass=f=1200'),
    # digital glitch: crushed noise in bursts
    'glitch': ("anoisesrc=d=0.35:c=white:a=0.6", "acrusher=bits=4:samples=12,volume='0.9*lt(mod(t\\,0.07)\\,0.04)':eval=frame,bandpass=f=1800:width_type=o:w=2"),
    # metallic riser: rising tone plus noise, building to the reveal
    'riser':  ("aevalsrc='0.35*sin(2*PI*(300*t+700*t*t))*(t/1.4)+0.25*(random(0)-0.5)*(t/1.4)^2':d=1.4", 'highpass=f=250,aecho=0.6:0.5:40:0.35'),
    # camera flash / shutter: two quick clicks and a high whine fading
    'flash':  ("aevalsrc='0.8*(random(0)-0.5)*(exp(-120*t)+exp(-120*abs(t-0.09))*gt(t\\,0.09))+0.12*sin(2*PI*3800*t)*exp(-7*t)':d=0.45", 'highpass=f=600'),
    # page flip: a short brushed noise with a lift
    'flip':   ("anoisesrc=d=0.3:c=pink:a=0.8", "bandpass=f=2500:width_type=o:w=2,volume='sin(PI*t/0.3)*exp(-4*t)':eval=frame"),
    # typing: soft key clicks, about 11 a second, for 1 s
    'type':   ("aevalsrc='0.6*(random(0)-0.5)*exp(-140*mod(t\\,0.09))':d=1.0", 'bandpass=f=3000:width_type=o:w=1.5'),
}


def make(outdir=SFX_DIR):
    os.makedirs(outdir, exist_ok=True)
    for name, (src, chain) in DEF.items():
        dur = float(src.split('d=')[-1].split(':')[0].strip("'"))
        f = f"{chain},afade=t=out:st={max(dur - 0.04, 0):.2f}:d=0.04,aformat=sample_rates={R}:channel_layouts=stereo"
        out = os.path.join(outdir, name + '.wav')
        raw = out + '.raw.wav'
        subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', src, '-af', f, raw], check=True)
        # level every effect to the same peak (-3 dB) so cue gains mean the same thing for each sound
        det = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', raw, '-af', 'volumedetect', '-f', 'null', '-'],
                             capture_output=True, text=True).stderr
        peak = float(det.split('max_volume:')[1].split('dB')[0])
        subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', raw, '-af', f'volume={-3 - peak:.1f}dB', out], check=True)
        os.remove(raw)
    print('sfx in', os.path.abspath(outdir), ', '.join(DEF))


def mix(ad_dir, song, start, out, length=15.0):
    cues = json.load(open(os.path.join(ad_dir, 'cues.json')))
    inputs = ['-ss', str(start), '-t', str(length), '-i', song]
    parts = ['[0:a]loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.15,'
             f'afade=t=out:st={length - 1.2}:d=1.2,aformat=sample_rates={R}:channel_layouts=stereo[m]']
    labels = ['[m]']
    for i, c in enumerate(cues):
        t, name = float(c[0]), c[1]
        gain = float(c[2]) if len(c) > 2 else -2.0
        path = os.path.join(SFX_DIR, name + '.wav')
        if not os.path.exists(path) or t >= length:
            continue
        inputs += ['-i', path]
        n = len(labels)
        ms = int(t * 1000)
        parts.append(f'[{n}:a]volume={gain}dB,adelay={ms}|{ms}[s{n}]')
        labels.append(f'[s{n}]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0:duration=first,alimiter=limit=0.95[a]')
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(parts),
                    '-map', '[a]', '-t', str(length), '-ar', '44100', '-c:a', 'aac', '-b:a', '160k', out], check=True)
    print('mixed', len(labels) - 1, 'effects into', out)


if __name__ == '__main__':
    if sys.argv[1] == 'make':
        make(sys.argv[2] if len(sys.argv) > 2 else SFX_DIR)
    elif sys.argv[1] == 'mix':
        mix(sys.argv[2], sys.argv[3], float(sys.argv[4]), sys.argv[5], float(sys.argv[6]) if len(sys.argv) > 6 else 15.0)
