// Record the walk-through video of a scroll-scene sample site.
//   node record.cjs SITE_DIR OUT.mp4 [--phone]
// Serves SITE_DIR over a local web server (modules do not load from file://), scrolls through every 3D scene
// with a pause on each, then down the rest of the page, one frame at a time, and encodes an iPhone-safe MP4
// (H.264 High 4.1, yuv420p, faststart, no sound: website walk-throughs are silent).
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const [dir, out] = process.argv.slice(2);
const phone = process.argv.includes('--phone');
if (!dir || !out) { console.error('usage: node record.cjs SITE_DIR OUT.mp4 [--phone]'); process.exit(1); }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const p = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
  if (!p.startsWith(path.resolve(dir)) && !path.resolve(p).startsWith(path.resolve(dir))) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); });
});
(async () => {
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const port = srv.address().port;
  const b = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.addInitScript(() => { window.__RECORD = true; });
  await p.goto(`http://127.0.0.1:${port}/index.html`);
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 }).catch(() => {});
  if (errs.length) { console.error('page errors:', errs.join(' | ')); }
  if (!(await p.evaluate(() => window.__ready))) { console.error('the 3D page did not start'); process.exit(2); }
  await p.evaluate(() => document.fonts.ready);
  const L = await p.evaluate(() => {
    const st = document.getElementById('stage'); const span = st.offsetHeight - innerHeight; const n = +getComputedStyle(document.documentElement).getPropertyValue('--n');
    const scenes = Array.from({ length: n }, (_, i) => Math.round(st.offsetTop + (i / (n - 1)) * span));
    const H = document.documentElement.scrollHeight - innerHeight;
    const secs = [...document.querySelectorAll('#rest > section')].map((s) => Math.min(H, s.offsetTop - 70));
    return { scenes, secs, H };
  });
  // timeline: hold on each scene, glide between them, then visit each section
  const fps = 24, seg = []; let t = 0;
  const add = (y0, y1, d) => { seg.push({ a: t, b: t + d, y0, y1 }); t += d; };
  const stops = [...L.scenes, ...L.secs, L.H].filter((y, i, a) => i === 0 || Math.abs(y - a[i - 1]) > 40);
  stops.forEach((y, i) => {
    const inStage = i < L.scenes.length;
    add(y, y, i === 0 ? 3.2 : (i === stops.length - 1 ? 2.6 : (inStage ? 2.4 : 2.0)));
    if (i < stops.length - 1) add(y, stops[i + 1], inStage && i < L.scenes.length - 1 ? 2.0 : 1.3);
  });
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const fr = path.join(dir, '_frames'); fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr);
  const N = Math.round(t * fps);
  for (let f = 0; f < N; f++) {
    const tt = f / fps; const g = seg.find((s) => tt < s.b) || seg[seg.length - 1];
    const y = Math.round(g.y0 + (g.y1 - g.y0) * ease(Math.min(1, (tt - g.a) / (g.b - g.a))));
    await p.evaluate(([y, tt]) => { scrollTo(0, y); window.__frame(tt); }, [y, tt]);
    await p.screenshot({ path: path.join(fr, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close(); srv.close();
  const scale = phone ? ['-vf', 'scale=780:1688:flags=lanczos'] : [];
  execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-framerate', String(fps), '-i', path.join(fr, '%04d.jpg'), ...scale,
    '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '4.1', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
  fs.rmSync(fr, { recursive: true, force: true });
  console.log(JSON.stringify({ out, seconds: +t.toFixed(1), frames: N, errors: errs }));
})();
