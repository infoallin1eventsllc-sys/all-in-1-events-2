/* Meridian motion kit for frame-rendered ads (window.render(t), t in seconds).
   Include with <script src="motion.js"></script> before the ad's own script; build.py copies it into out/ad/.
   Every effect is a pure function of time, so render-ad.cjs can draw any frame in any order.
   Sound: M.cue(t, name, gainDb) adds to window.CUES; render-ad.cjs saves cues.json and videos.sh mixes the
   effects (scripts/sfx.py) over the song. Names: pop whoosh hit tick count shine glitch riser flash flip type. */
(function () {
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const p = (t, a, d) => cl((t - a) / d, 0, 1);                       // progress 0..1 of a step starting at a, lasting d
  const ez = x => 1 - Math.pow(1 - cl(x, 0, 1), 3);                   // ease-out: arrivals
  const io = x => { x = cl(x, 0, 1); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }; // wipes
  const back = x => { x = cl(x, 0, 1); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // overshoot
  const rnd = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); }; // repeatable noise
  window.CUES = window.CUES || [];
  const M = {
    cl, p, ez, io, back, rnd,
    cue(t, name, gain) { window.CUES.push(gain === undefined ? [t, name] : [t, name, gain]); },
    // pop-in with overshoot (scale from s0 to 1)
    pop(el, t, a, d = .45, s0 = .4) { const k = back(p(t, a, d)); el.style.opacity = p(t, a, d * .3); el.style.transform = `scale(${s0 + (1 - s0) * k})`; },
    // rise in from below (px), with fade
    rise(el, t, a, d = .45, px = 26) { const k = ez(p(t, a, d)); el.style.opacity = k; el.style.transform = `translateY(${px * (1 - k)}px)`; },
    // count-up: number lands on n (ease-out); fmt adds separators
    count(el, t, a, n, d = 1.0, fmt = v => v.toLocaleString('en-US')) { el.textContent = fmt(Math.round(n * ez(p(t, a, d)))); },
    // impact shake on el (usually the stage) after a hit at time a
    shake(el, t, a, d = .35, amp = 14) { const k = t >= a ? Math.max(0, 1 - (t - a) / d) : 0; el.style.transform = k ? `translate(${Math.sin(t * 90) * amp * k}px,${Math.cos(t * 70) * amp * .7 * k}px)` : ''; },
    // line draw on an SVG path/line (stroke must be set)
    draw(path, t, a, d = 1.2) { const L = path.getTotalLength ? path.getTotalLength() : 1000; path.style.strokeDasharray = L; path.style.strokeDashoffset = L * (1 - io(p(t, a, d))); },
    // light sweep: band is an absolutely placed white gradient inside an overflow:hidden parent
    sweep(band, t, a, d = .8) { band.style.transform = `translateX(${-120 + 260 * io(p(t, a, d))}%) skewX(-20deg)`; band.style.opacity = t >= a && t <= a + d ? 1 : 0; },
    // typewriter
    type(el, t, a, s, cps = 22) { el.textContent = s.slice(0, Math.floor(cl((t - a) * cps, 0, s.length))); },
    // text scramble: random letters lock into the real word left to right
    scramble(el, t, a, s, d = .8) { const k = p(t, a, d), n = Math.floor(k * s.length), A = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
      el.textContent = s.split('').map((c, i) => i < n || c === ' ' ? c : A[Math.floor(rnd(i * 31 + Math.floor(t * 24)) * A.length)]).join(''); },
    // wave text: wrap letters in spans once with M.letters(el), then call each frame
    letters(el) { if (!el.dataset.split) { el.innerHTML = el.textContent.split('').map(c => `<span style="display:inline-block">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); el.dataset.split = 1; } return el.children; },
    wave(el, t, a, d = .5, px = 30, gap = .04) { [...M.letters(el)].forEach((s, i) => { const k = back(p(t, a + i * gap, d)); s.style.opacity = p(t, a + i * gap, d * .4); s.style.transform = `translateY(${px * (1 - k)}px)`; }); },
    // mask reveal: circle grows from (x%, y%)
    mask(el, t, a, d = .6, x = 50, y = 50) { el.style.clipPath = `circle(${150 * io(p(t, a, d))}% at ${x}% ${y}%)`; },
    // shape/blinds wipe: n strips open left to right
    blinds(el, t, a, d = .6, n = 8) { const k = io(p(t, a, d)), w = 100 / n;
      if (k >= 1) { el.style.webkitMaskImage = el.style.maskImage = 'none'; return; }
      const g = [...Array(n)].map((_, i) => { const x = i * w, o = x + w * cl(k * 1.6 - i / n * .6, 0, 1); return `#000 ${x}%,#000 ${o}%,transparent ${o}%,transparent ${x + w}%`; }).join(',');
      el.style.webkitMaskImage = el.style.maskImage = `linear-gradient(90deg,${g})`; },
    // flip like a card (backface-visibility:hidden on both faces; back face pre-rotated 180deg)
    flip(card, t, a, d = .6) { card.style.transform = `perspective(900px) rotateY(${180 * io(p(t, a, d))}deg)`; },
    // push transition: new scene slides in from the right and shoves the old one left
    push(oldEl, newEl, t, a, d = .5) { const k = io(p(t, a, d)); oldEl.style.transform = `translateX(${-100 * k}%)`; newEl.style.transform = `translateX(${100 * (1 - k)}%)`; },
    // glitch: brief RGB split and jitter around time a
    glitch(el, t, a, d = .25) { const on = t >= a && t < a + d; const j = on ? (rnd(Math.floor(t * 30)) - .5) * 18 : 0;
      el.style.transform = on ? `translateX(${j}px)` : ''; el.style.textShadow = on ? `${-j * .4}px 0 #ff2a6d,${j * .4}px 0 #05d9e8` : ''; },
    // wiggle: small endless shake to draw the eye to a button
    wiggle(el, t, amp = 2.5) { el.style.transform = `rotate(${Math.sin(t * 9) * amp * (Math.sin(t * 1.3) > .6 ? 1 : 0)}deg)`; },
    // exploded view: layers (array of elements) spread apart vertically then settle
    explode(layers, t, a, d = .9, gap = 70) { const k = io(p(t, a, d)); layers.forEach((l, i) => { const off = (i - (layers.length - 1) / 2) * gap * k; l.style.transform = `translateY(${off}px)`; }); },
    // motion path: put el at point along an SVG path
    along(el, path, t, a, d = 1.6) { const L = path.getTotalLength(), pt = path.getPointAtLength(L * io(p(t, a, d))); el.style.transform = `translate(${pt.x}px,${pt.y}px)`; },
    // burst: n rays from the centre of el (rays are children placed at the centre)
    burst(rays, t, a, d = .45, len = 60) { const k = ez(p(t, a, d)); [...rays].forEach((r, i) => { const ang = i / rays.length * 360;
      r.style.transform = `rotate(${ang}deg) translateY(${-len * k}px) scaleY(${1 - k})`; r.style.opacity = t >= a && k < 1 ? 1 : 0; }); },
  };
  window.M = M;
})();
