// Scroll-scene 3D models, all drawn in code (no AI, no third-party artwork).
// Each builder returns { root, parts, keys, labels, labelsAt, tick }. A builder that draws its own shadow adds shadow:false.
//   keys[i]   = pose for scene i: { cam:[x,y,z], look:[x,y,z], parts:{ name:{p:[x,y,z], r:[x,y,z]} } }
//   labels    = { partName: "TEXT" } shown as small mono labels next to the part
//   labelsAt  = scene index where the labels are fully shown
//   tick(t, s, api) = idle motion (t seconds, s = scene progress 0..n-1); api.motion is false when motion is off
// Add a new preset by writing another builder and adding it to MODELS (see SKILL.md, "Scroll-scene websites").

const PI = Math.PI;

function lathe(THREE, pts, seg = 96) {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  g.rotateX(PI / 2); // axis along Z
  return g;
}

function roundedBox(THREE, w, h, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 10 });
  g.translate(0, 0, -d / 2);
  return g;
}

function glowLine(THREE, color, len, radius = 0.006) {
  const g = new THREE.CylinderGeometry(radius, radius, len, 12, 1, true);
  g.rotateZ(PI / 2); // along X
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false });
  const line = new THREE.Mesh(g, m);
  const halo = new THREE.Mesh(new THREE.CylinderGeometry(radius * 5, radius * 5, len, 12, 1, true).rotateZ(PI / 2),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  const grp = new THREE.Group(); grp.add(line, halo);
  grp.userData.set = (o) => { m.opacity = o; halo.material.opacity = o * 0.22; };
  return grp;
}

// ---------- WHEEL: auto repair, tires, brakes, alignment, detailing ----------
export function wheel(THREE, cfg) {
  const acc = new THREE.Color(cfg.accent || '#f2c200');
  const root = new THREE.Group();
  const rubber = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide });
  const groove = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 });
  const alloy = new THREE.MeshStandardMaterial({ color: 0xd3d6db, roughness: 0.22, metalness: 1.0, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.5, metalness: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8f939a, roughness: 0.38, metalness: 0.95 });
  const paint = new THREE.MeshStandardMaterial({ color: acc, roughness: 0.3, metalness: 0.15 });

  // tire
  const tire = new THREE.Group();
  tire.add(new THREE.Mesh(lathe(THREE, [[0.70, -0.27], [0.80, -0.315], [0.93, -0.31], [0.99, -0.25], [1.0, -0.15], [1.0, 0.15], [0.99, 0.25], [0.93, 0.31], [0.80, 0.315], [0.70, 0.27], [0.69, 0.0], [0.70, -0.27]], 128), rubber));
  for (const z of [-0.16, -0.055, 0.055, 0.16]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0015, 0.011, 8, 128), groove); ring.position.z = z; tire.add(ring);
  }
  for (let i = 0; i < 64; i++) { // tread blocks
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.025, 0.5), groove);
    const a = (i / 64) * PI * 2; b.position.set(Math.cos(a) * 1.002, Math.sin(a) * 1.002, 0); b.rotation.z = a; tire.add(b);
  }
  // rim
  const rim = new THREE.Group();
  rim.add(new THREE.Mesh(lathe(THREE, [[0.665, -0.27], [0.705, -0.29], [0.70, -0.2], [0.69, 0.2], [0.705, 0.29], [0.665, 0.27]], 96), alloy));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.022, 12, 96), alloy); lip.position.z = 0.28; rim.add(lip);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2 + PI / 2;
    const sp = new THREE.Group(); sp.rotation.z = a;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.06), alloy); arm.position.set(0.42, 0, 0.2); arm.rotation.y = -0.18; sp.add(arm);
    const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), alloy); arm2.position.set(0.42, 0.075, 0.19); arm2.rotation.set(0, -0.18, 0.12); sp.add(arm2);
    rim.add(sp);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.12, 48).rotateX(PI / 2), alloy); hub.position.z = 0.22; rim.add(hub);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.03, 40).rotateX(PI / 2), dark); cap.position.z = 0.29; rim.add(cap);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2; const n = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 6).rotateX(PI / 2), steel);
    n.position.set(Math.cos(a) * 0.135, Math.sin(a) * 0.135, 0.29); rim.add(n);
  }
  // brake rotor
  const rotor = new THREE.Group();
  rotor.add(new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.05, 96).rotateX(PI / 2), steel));
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.14, 64).rotateX(PI / 2), dark); hat.position.z = 0.06; rotor.add(hat);
  for (let ring = 0; ring < 3; ring++) for (let i = 0; i < 18; i++) {
    const a = (i / 18) * PI * 2 + ring * 0.11; const r = 0.36 + ring * 0.07;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.052, 10).rotateX(PI / 2), groove);
    h.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); rotor.add(h);
  }
  // caliper (the accent: the one thing in colour)
  const caliper = new THREE.Group();
  const body = new THREE.Mesh(roundedBox(THREE, 0.2, 0.46, 0.2, 0.06), paint); caliper.add(body);
  caliper.position.set(0.4, 0.4, 0); caliper.rotation.z = -PI / 4;
  // axle stub
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 32).rotateX(PI / 2), dark); axle.position.z = -0.25;

  const spin = new THREE.Group(); spin.add(tire, rim); // turns together
  root.add(axle, rotor, caliper, spin);
  root.rotation.y = 0.0;

  // alignment beam and scan ring (accent light)
  const beam = glowLine(THREE, acc, 3.4); beam.position.set(2.7, 0.02, 0); root.add(beam);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 16), new THREE.MeshBasicMaterial({ color: acc, transparent: true, opacity: 0 }));
  dot.position.set(1.0, 0.02, 0); root.add(dot);
  const scan = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.005, 8, 160), new THREE.MeshBasicMaterial({ color: acc, transparent: true, opacity: 0 }));
  root.add(scan);

  const parts = { tire: spin.children[0], rim: spin.children[1], spin, rotor, caliper };
  const P = (p, r = [0, 0, 0]) => ({ p, r });
  const keys = [
    { cam: [3.5, 1.0, 4.6], look: [0, 0, 0], parts: { tire: P([0, 0, 0]), rim: P([0, 0, 0]), rotor: P([0, 0, -0.05]), caliper: P([0.4, 0.4, -0.05], [0, 0, -PI / 4]) } },
    { cam: [4.7, 0.55, 2.9], look: [0, 0, 0.55], parts: { tire: P([0, 0, 1.05]), rim: P([0, 0, 0]), rotor: P([0, 0, -0.05]), caliper: P([0.4, 0.4, -0.05], [0, 0, -PI / 4]) } },
    { cam: [2.7, 0.95, -3.7], look: [0, 0.1, -0.2], parts: { tire: P([0, 0, 0]), rim: P([0, 0, 0]), rotor: P([0, 0, -0.42]), caliper: P([0.56, 0.56, -0.62], [0, 0, -PI / 4]) } },
    { cam: [6.4, 2.0, 1.5], look: [0, 0, 0.95], parts: { tire: P([0, 0, 2.25]), rim: P([0, 0, 1.3]), rotor: P([0, 0, 0.4]), caliper: P([0.55, 0.55, -0.3], [0, 0, -PI / 4]) } },
    { cam: [3.2, 0.8, 4.3], look: [0, 0, 0], parts: { tire: P([0, 0, 0]), rim: P([0, 0, 0]), rotor: P([0, 0, -0.05]), caliper: P([0.4, 0.4, -0.05], [0, 0, -PI / 4]) } },
  ];
  const labels = { tire: 'TIRE', rim: 'WHEEL', rotor: 'BRAKE ROTOR', caliper: 'CALIPER' };
  const labelOffset = { tire: [0, 1.15, 0], rim: [0, 0.85, 0], rotor: [0, 0.72, 0], caliper: [0.3, 0.3, 0] };

  function bump(s, at, w = 0.55) { return Math.max(0, 1 - Math.abs(s - at) / w); }
  function tick(t, s, api) {
    const m = api.motion ? 1 : 0;
    const spinAmt = m * (bump(s, 0, 0.9) + bump(s, 4, 0.9)) ;
    spin.userData.a = (spin.userData.a || 0) + spinAmt * api.dt * 0.9;
    spin.rotation.z = -spin.userData.a;
    rotor.rotation.z = -spin.userData.a;
    const b1 = bump(s, 1);
    beam.userData.set(b1); dot.material.opacity = b1;
    beam.position.z = parts.tire.position.z; dot.position.z = parts.tire.position.z;
    const b3 = bump(s, 3);
    scan.material.opacity = b3 * 0.9;
    const k = m ? ((t * 0.45) % 1) : 0.5;
    scan.position.z = -0.4 + k * 3.3;
  }
  return { root, parts, keys, labels, labelOffset, labelsAt: 3, tick };
}

// ---------- PHOTOS: any business, built from its own photos ----------
// Photos float at different depths; each scene flies the camera to the next photo.
export function photos(THREE, cfg, textures) {
  const root = new THREE.Group();
  const parts = {};
  const n = textures.length;
  textures.forEach((tex, i) => {
    const img = tex.image; const ar = img ? img.width / img.height : 0.75;
    const h = 1.9, w = h * ar;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.04, h + 0.04), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }));
    frame.position.z = -0.002;
    const g = new THREE.Group(); g.add(frame, m);
    g.position.set((i % 2 ? 0.25 : -0.25), (i % 3 - 1) * 0.12, -i * 5.5);
    g.rotation.y = (i % 2 ? -0.12 : 0.12);
    root.add(g); parts['p' + i] = g;
  });
  const keys = [];
  const scenes = cfg.scenes.length;
  for (let s = 0; s < scenes; s++) {
    const i = Math.min(n - 1, Math.round((s / Math.max(1, scenes - 1)) * (n - 1)));
    const tgt = parts['p' + i].position;
    keys.push({ cam: [tgt.x * 0.3, tgt.y + 0.05, tgt.z + 4.0], look: [tgt.x, tgt.y, tgt.z], parts: {} });
  }
  function tick(t, s, api) {
    const m = api.motion ? 1 : 0;
    Object.values(parts).forEach((g, i) => {
      g.position.y += m * Math.sin(t * 0.8 + i) * 0.0008;
      const d = api.camera.position.z - g.position.z; // fade a photo out as the camera flies through it
      const o = Math.max(0, Math.min(1, (d - 0.6) / 1.4));
      g.children.forEach((c) => { c.material.opacity = o; }); g.visible = o > 0.01;
    });
  }
  return { root, parts, keys, labels: {}, labelOffset: {}, labelsAt: -1, tick, needsPhotos: true };
}

// ---------- BURGER: burger joints, diners, food trucks, grills ----------
// Eight layers stacked on the Y axis. Scrolling lifts the bun, fans out the fresh layers, moves in on the beef and
// cheese, spreads all eight with their names, then drops everything back together with a small bounce.
// The cheese is the accent: the one thing in colour (cfg.accent).
export function burger(THREE, cfg) {
  const acc = new THREE.Color(cfg.accent || '#f5a300');
  const root = new THREE.Group();
  const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
  const crust = mat(0xc97a2b, 0.52), crumb = mat(0xf1dcae, 0.85), seedM = mat(0xf6ecd2, 0.5);
  const beef = mat(0x4b2a17, 0.92), sear = mat(0x2c170c, 0.95);
  const cheeseM = mat(acc.clone().offsetHSL(-0.012, 0.1, -0.15), 0.42, { emissive: acc, emissiveIntensity: 0.2 });
  const leaf = mat(0x3f8f1c, 0.62, { side: THREE.DoubleSide }), leaf2 = mat(0x63ad2c, 0.62, { side: THREE.DoubleSide });
  const tomM = mat(0xb8160c, 0.35), tomIn = mat(0xd63a26, 0.4), onionM = mat(0xf3e6ee, 0.4), onionEdge = mat(0x9c4f86, 0.45);
  const pickM = mat(0x5f8a1f, 0.45), pickEdge = mat(0x3d5a14, 0.5);
  const rnd = (() => { let a = 7; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const lat = (pts, seg = 96) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

  // top bun: a dome with sesame seeds
  const bunT = new THREE.Group();
  const dome = [[0, 0.62]]; for (let i = 1; i <= 16; i++) { const a = (i / 16) * (PI / 2); dome.push([Math.sin(a) * 1.0, 0.1 + Math.cos(a) * 0.52]); }
  dome.push([1.02, 0.04], [0.97, 0.0], [0, 0]);
  bunT.add(new THREE.Mesh(lat(dome), crust));
  const cutT = new THREE.Mesh(new THREE.CircleGeometry(0.955, 64), crumb); cutT.rotation.x = PI / 2; cutT.position.y = -0.002; bunT.add(cutT);
  const seedG = new THREE.SphereGeometry(0.03, 10, 8);
  for (let i = 0; i < 74; i++) {
    const a = rnd() * PI * 2, t = 0.16 + Math.pow(rnd(), 0.75) * 1.1; // angle from the top
    const r = Math.sin(t) * 1.0, y = 0.1 + Math.cos(t) * 0.52;
    const sd = new THREE.Mesh(seedG, seedM); sd.scale.set(1, 1.9, 0.38); // thin along the surface normal
    const px = Math.cos(a) * r, pz = Math.sin(a) * r; sd.position.set(px, y + 0.004, pz);
    sd.lookAt(new THREE.Vector3(px + px, y + (y - 0.1) / (0.52 * 0.52), pz + pz)); sd.rotateZ(rnd() * PI); bunT.add(sd);
  }
  // lettuce: two wavy leaves
  const lettuce = new THREE.Group();
  [[1.16, leaf, 0], [1.02, leaf2, 0.9]].forEach(([R, m, ph], k) => {
    const g = new THREE.RingGeometry(0.02, R, 144, 14); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const d = Math.hypot(x, y) / R, a = Math.atan2(y, x);
      const k = 1 + Math.sin(a * 5 + ph) * 0.05 * d; p.setX(i, x * k); p.setY(i, y * k); // an uneven outline
      p.setZ(i, Math.sin(a * 11 + ph + d * 3.2) * 0.07 * d * d * d + Math.sin(a * 27 + ph * 2 - d * 5) * 0.03 * d * d * d * d + Math.sin(a * 3 + d * 6 + ph) * 0.02 * d - d * d * d * 0.07); }
    g.computeVertexNormals(); const me = new THREE.Mesh(g, m); me.rotation.x = -PI / 2; me.position.y = k * 0.03; me.rotation.z = k * 0.7; lettuce.add(me);
  });
  // tomato: three slices
  const tomato = new THREE.Group();
  [[-0.42, 0.18, 0], [0.4, 0.2, 0.012], [0.02, -0.42, 0.024]].forEach(([x, z, y]) => {
    const sl = new THREE.Group();
    sl.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 48), tomM));
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.074, 48), tomIn); sl.add(inner);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2; const pk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.078, 20), tomM); pk.scale.set(1, 1, 0.6); pk.position.set(Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25); pk.rotation.y = -a; sl.add(pk); }
    sl.position.set(x, y, z); tomato.add(sl);
  });
  // onion: rings
  const onion = new THREE.Group();
  [[-0.35, -0.2, 0.42], [0.3, -0.28, 0.36], [0.05, 0.34, 0.46], [0.1, 0.0, 0.26]].forEach(([x, z, r], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.038, 10, 64), i % 2 ? onionM : onionEdge); ring.rotation.x = PI / 2; ring.scale.z = 0.8; ring.position.set(x, i * 0.012, z); onion.add(ring);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(r - 0.07, 0.03, 10, 64), onionM); inner.rotation.x = PI / 2; inner.scale.z = 0.8; inner.position.set(x, i * 0.012, z); onion.add(inner);
  });
  // pickles: crinkle-cut chips
  const pickles = new THREE.Group();
  [[-0.48, -0.3], [0.46, -0.34], [0.5, 0.32], [-0.44, 0.38], [0.0, 0.02]].forEach(([x, z], i) => {
    const chip = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.04, 28), pickM); chip.position.set(x, i * 0.006, z); pickles.add(chip);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.02, 8, 28), pickEdge); rim.rotation.x = PI / 2; rim.position.copy(chip.position); pickles.add(rim);
  });
  // cheese: a square slice that droops over the edge of the patty (the accent)
  const cheese = new THREE.Group();
  { const g = new THREE.BoxGeometry(1.86, 0.036, 1.86, 36, 1, 36); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const d = Math.hypot(x, z); if (d > 0.98) p.setY(i, p.getY(i) - Math.min(0.24, (d - 0.98) * 0.9)); }
    g.computeVertexNormals(); const me = new THREE.Mesh(g, cheeseM); me.rotation.y = PI / 4; cheese.add(me); }
  // patty: a hand-formed disc with a seared top
  const patty = new THREE.Group();
  { const g = lat([[0, -0.12], [0.96, -0.12], [1.04, -0.07], [1.06, 0], [1.04, 0.07], [0.96, 0.12], [0, 0.12]], 72); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const d = Math.hypot(x, z); if (d > 0.5) { const a = Math.atan2(z, x); const k = 1 + Math.sin(a * 7) * 0.012 + Math.sin(a * 17 + y * 30) * 0.01; p.setX(i, x * k); p.setZ(i, z * k); } }
    g.computeVertexNormals(); patty.add(new THREE.Mesh(g, beef));
    for (let i = -3; i <= 3; i++) { const w = Math.sqrt(Math.max(0.05, 0.9 * 0.9 - (i * 0.25) ** 2)) * 2; const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, 0.05), sear); bar.position.set(0, 0.121, i * 0.25); bar.rotation.y = 0.5; patty.add(bar); }
    patty.children.slice(1).forEach((b) => { const z = b.position.z; b.position.set(-Math.sin(0.5) * z * -1, 0.121, Math.cos(0.5) * z); }); }
  // bottom bun
  const bunB = new THREE.Group();
  bunB.add(new THREE.Mesh(lat([[0, -0.14], [0.9, -0.14], [1.0, -0.08], [1.02, 0.02], [0.99, 0.11], [0.95, 0.14], [0, 0.14]]), crust));
  const cutB = new THREE.Mesh(new THREE.CircleGeometry(0.945, 64), crumb); cutB.rotation.x = -PI / 2; cutB.position.y = 0.142; bunB.add(cutB);

  // soft shadow that follows the bottom bun
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sg = sc.getContext('2d');
  const gr = sg.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, 'rgba(40,20,5,.34)'); gr.addColorStop(1, 'rgba(40,20,5,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -PI / 2;

  const parts = { bunT, lettuce, tomato, onion, pickles, cheese, patty, bunB };
  const turn = new THREE.Group(); turn.add(...Object.values(parts)); root.add(turn, shadow);
  // resting height of every layer, bottom to top
  const Y = { bunB: -0.56, patty: -0.30, cheese: -0.165, pickles: -0.12, onion: -0.07, tomato: 0.0, lettuce: 0.06, bunT: 0.10 };
  const P = (p, r = [0, 0, 0]) => ({ p, r });
  const pose = (o) => { const out = {}; for (const k of Object.keys(Y)) { const v = o[k] || {}; out[k] = P([v.x || 0, Y[k] + (v.y || 0), v.z || 0], v.r || [0, 0, 0]); } return out; };
  const keys = [
    { cam: [2.0, 1.55, 5.9], look: [0, 0.05, 0], parts: pose({}) },
    { cam: [1.7, 3.1, 6.4], look: [0, 0.38, 0], parts: pose({ bunT: { y: 0.95, r: [0.22, 0, 0.1] } }) },
    { cam: [3.0, 1.9, 6.6], look: [0, 0.75, 0], parts: pose({ bunT: { y: 3.6, r: [0.1, 0, 0.05] }, lettuce: { y: 1.5, x: -0.15, r: [0, 0, 0.06] }, tomato: { y: 1.02, x: 0.2 }, onion: { y: 0.6, x: -0.12 }, pickles: { y: 0.24, x: 0.1 } }) },
    { cam: [2.9, 0.8, 5.0], look: [0, -0.2, 0], parts: pose({ bunT: { y: 4.3 }, lettuce: { y: 3.7 }, tomato: { y: 3.3 }, onion: { y: 2.9 }, pickles: { y: 2.5 }, cheese: { y: 0.3, r: [0.12, 0, -0.06] } }) },
    { cam: [3.6, 1.6, 10.6], look: [0, 0.2, 0], parts: pose({ bunT: { y: 1.95 }, lettuce: { y: 1.52 }, tomato: { y: 1.08 }, onion: { y: 0.62 }, pickles: { y: 0.15 }, cheese: { y: -0.3 }, patty: { y: -0.78 }, bunB: { y: -1.28 } }) },
    { cam: [1.3, 1.1, 5.6], look: [0, 0.05, 0], parts: pose({}) },
  ];
  const labels = { bunT: 'SESAME BUN', lettuce: 'LETTUCE', tomato: 'TOMATO', onion: 'ONION', pickles: 'PICKLES', cheese: 'CHEESE', patty: 'BEEF', bunB: 'BUN' };
  const labelOffset = {}; for (const k of Object.keys(Y)) labelOffset[k] = [1.55, k === 'bunT' ? 0.42 : 0.12, 0];

  const order = ['bunB', 'patty', 'cheese', 'pickles', 'onion', 'tomato', 'lettuce', 'bunT'];
  function tick(t, s, api) {
    const m = api.motion ? 1 : 0;
    turn.userData.a = (turn.userData.a || 0) + m * api.dt * 0.32;
    turn.rotation.y = turn.userData.a;
    // layers float a little while they are apart
    const apart = Math.max(0, Math.min(1, s)) * Math.max(0, Math.min(1, (keys.length - 1) - s));
    order.forEach((k, i) => { parts[k].position.y += m * Math.sin(t * 1.3 + i * 0.9) * 0.018 * apart; });
    // the landing: each layer arrives a beat after the one below it and bounces once
    const last = keys.length - 1, f = Math.max(0, Math.min(1, s - (last - 1)));
    if (f > 0.55) {
      order.forEach((k, i) => { const u = Math.max(0, Math.min(1, (f - 0.55 - i * 0.012) / 0.4)); parts[k].position.y += Math.sin(u * PI * 2.2) * (1 - u) * (1 - u) * 0.1 * (0.4 + i * 0.12); });
      const q = Math.max(0, Math.min(1, (f - 0.62) / 0.32)); const sq = Math.sin(q * PI) * 0.06; turn.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6);
    } else turn.scale.set(1, 1, 1);
    shadow.position.y = parts.bunB.position.y - 0.17;
    shadow.material.opacity = 1;
  }
  return { root, parts, keys, labels, labelOffset, labelsAt: 4, tick, shadow: false };
}

// ---------- ACUNIT: HVAC, AC repair and installation ----------
// An outdoor condenser. Scrolling lifts the fan grille, spins the fan out, opens the louvered panels to the coil,
// spreads every part with its name, then puts it back together. The compressor is the accent (cfg.accent).
export function acunit(THREE, cfg) {
  const acc = new THREE.Color(cfg.accent || '#e8541e');
  const root = new THREE.Group();
  const M = (color, rough = 0.45, metal = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const shellM = M(0xe9eaec, 0.42, 0.35), slatM = M(0xcfd2d6, 0.5, 0.4), darkM = M(0x24272c, 0.6, 0.5), grillM = M(0x2b2e33, 0.4, 0.8);
  const copper = M(0xc27a43, 0.35, 0.95), finM = M(0x9aa1a8, 0.5, 0.9), bladeM = M(0x1c1f23, 0.5, 0.3, { side: THREE.DoubleSide });
  const accM = M(acc, 0.32, 0.25);
  const W = 1.7, H = 1.5;
  // base
  const base = new THREE.Mesh(roundedBox(THREE, W + 0.12, 0.12, W + 0.12, 0.03), darkM); base.position.y = -H / 2 - 0.06;
  // louvered panels: front+left (one part), back+right (other part)
  function panel(len) {
    const g = new THREE.Group();
    const fr = new THREE.Mesh(new THREE.BoxGeometry(len, H, 0.03), shellM); g.add(fr);
    for (let i = 0; i < 15; i++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(len - 0.16, 0.035, 0.05), slatM); sl.position.set(0, -H / 2 + 0.12 + i * 0.087, 0.03); sl.rotation.x = -0.5; g.add(sl); }
    return g;
  }
  const front = new THREE.Group();
  const pf = panel(W); pf.position.z = W / 2; front.add(pf);
  const pl = panel(W); pl.rotation.y = -PI / 2; pl.position.x = -W / 2; front.add(pl);
  const back = new THREE.Group();
  const pb = panel(W); pb.rotation.y = PI; pb.position.z = -W / 2; back.add(pb);
  const pr = panel(W); pr.rotation.y = PI / 2; pr.position.x = W / 2; back.add(pr);
  // corner posts belong to the front part
  for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.07, H, 0.07), shellM); c.position.set(x * W / 2, 0, z * W / 2); (z > 0 ? front : back).add(c); }
  // coil: four walls of fins with copper bends
  const coil = new THREE.Group();
  const cw = W - 0.22;
  for (let side = 0; side < 4; side++) {
    const wall = new THREE.Group();
    for (let i = 0; i < 34; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.008, H - 0.22, 0.06), finM); f.position.x = -cw / 2 + 0.03 + i * (cw - 0.06) / 33; wall.add(f); }
    for (let j = 0; j < 7; j++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, cw, 10), copper); t.rotation.z = PI / 2; t.position.y = -H / 2 + 0.2 + j * 0.18; wall.add(t); }
    wall.rotation.y = side * PI / 2; wall.position.set(Math.sin(side * PI / 2) * cw / 2, 0, Math.cos(side * PI / 2) * cw / 2); coil.add(wall);
  }
  // compressor (accent) with copper lines
  const comp = new THREE.Group();
  const body = new THREE.Mesh(lathe(THREE, [[0, -0.42], [0.3, -0.42], [0.33, -0.35], [0.33, 0.2], [0.28, 0.33], [0.14, 0.4], [0, 0.42]], 64), accM); body.rotation.x = -PI / 2; comp.add(body);
  const line1 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 10, 40, PI), copper); line1.position.set(0.3, 0.25, 0); line1.rotation.y = PI / 2; comp.add(line1);
  comp.position.y = -0.3;
  // capacitor / control board
  const cap = new THREE.Group();
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.32, 32), M(0x8d949c, 0.3, 0.9)); cap.add(cyl);
  const tops = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 6), darkM); tops.position.y = 0.18; cap.add(tops);
  cap.position.set(0.48, -0.35, 0.42);
  // fan and motor
  const fan = new THREE.Group();
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 32), darkM); fan.add(hub);
  const blades = new THREE.Group();
  for (let i = 0; i < 4; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.012, 0.24), bladeM); bl.position.x = 0.38; bl.rotation.x = 0.45; const arm = new THREE.Group(); arm.add(bl); arm.rotation.y = i * PI / 2; blades.add(arm); }
  blades.position.y = 0.04; fan.add(blades);
  fan.position.y = H / 2 - 0.2;
  // top with round grille
  const top = new THREE.Group();
  const lid = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.98, 4, 1, PI / 4), shellM); lid.rotation.x = -PI / 2; lid.scale.set(1.23, 1.23, 1); top.add(lid);
  for (let r = 0; r < 5; r++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16 + r * 0.14, 0.008, 6, 80), grillM); ring.rotation.x = PI / 2; top.add(ring); }
  for (let i = 0; i < 12; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.01, 0.01), grillM); sp.position.x = 0.37; const a = new THREE.Group(); a.add(sp); a.rotation.y = i * PI / 6; top.add(a); }
  top.position.y = H / 2 + 0.01;
  // cool air: small rings that rise off the top while the fan runs
  const airM = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const air = []; for (let i = 0; i < 4; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.012, 8, 80), airM.clone()); a.rotation.x = PI / 2; root.add(a); air.push(a); }

  const turn = new THREE.Group(); root.add(turn);
  const parts = { top, fan, front, back, coil, comp, cap };
  turn.add(base, ...Object.values(parts));
  const P = (p, r = [0, 0, 0]) => ({ p, r });
  const rest = { top: P([0, H / 2 + 0.01, 0]), fan: P([0, H / 2 - 0.2, 0]), front: P([0, 0, 0]), back: P([0, 0, 0]), coil: P([0, 0, 0]), comp: P([0, -0.3, 0]), cap: P([0.48, -0.35, 0.42]) };
  const with_ = (o) => Object.assign({}, rest, o);
  const keys = [
    { cam: [5.58, 2.94, 7.13], look: [0, 0, 0], parts: with_({}) },
    { cam: [4.5, 5.58, 5.58], look: [0, 0.6, 0], parts: with_({ top: P([0, H / 2 + 1.35, 0], [0.15, 0, 0]), fan: P([0, H / 2 + 0.55, 0]) }) },
    { cam: [4.96, 1.86, 6.2], look: [0, -0.1, 0], parts: with_({ top: P([0, H / 2 + 2.2, 0]), fan: P([0, H / 2 + 1.4, 0]), front: P([1.5, 0, 0.7]), back: P([-0.3, 0, -0.6]) }) },
    { cam: [8.37, 3.72, 8.68], look: [0, 0.3, 0], parts: with_({ top: P([0, 2.55, 0]), fan: P([0, 1.75, 0]), front: P([1.2, 0, 2.1]), back: P([-1.1, 0, -1.6]), coil: P([0, 0.1, 0]), comp: P([-0.2, -0.25, 1.1]), cap: P([1.1, 0.1, 1.15]) }) },
    { cam: [5.12, 2.48, 6.82], look: [0, 0, 0], parts: with_({}) },
  ];
  const labels = { top: 'FAN GRILLE', fan: 'FAN MOTOR', coil: 'CONDENSER COIL', comp: 'COMPRESSOR', cap: 'CAPACITOR' };
  const labelOffset = { top: [0.9, 0.15, 0], fan: [0.8, 0.1, 0], coil: [0, 0.95, 0], comp: [0, 0.6, 0], cap: [0.25, 0.3, 0] };
  function bump(s, at, w = 0.6) { return Math.max(0, 1 - Math.abs(s - at) / w); }
  function tick(t, s, api) {
    const m = api.motion ? 1 : 0;
    const run = 0.35 + bump(s, 0, 0.9) + bump(s, 1, 0.8) + bump(s, 4, 0.9);
    blades.userData.a = (blades.userData.a || 0) + m * api.dt * 7 * run; blades.rotation.y = blades.userData.a;
    turn.userData.a = (turn.userData.a || 0) + m * api.dt * 0.18; turn.rotation.y = -0.35 + Math.sin(turn.userData.a) * 0.25;
    const show = (bump(s, 0, 0.9) + bump(s, 4, 0.9));
    air.forEach((a, i) => { const k = ((t * 0.35 + i / air.length) % 1); a.position.y = H / 2 + 0.15 + k * 1.3; a.scale.setScalar(0.7 + k * 0.7); a.material.opacity = m * show * Math.sin(k * PI) * 0.7; });
  }
  return { root, parts, keys, labels, labelOffset, labelsAt: 3, tick };
}

// ---------- PANEL: electricians, panel upgrades, generators ----------
// A breaker panel. Scrolling swings the door open, takes the cover off to the breakers, slides the main breaker and
// one breaker out with their names, then closes it again. The main breaker is the accent (cfg.accent).
export function panel(THREE, cfg) {
  const acc = new THREE.Color(cfg.accent || '#2f6bff');
  const root = new THREE.Group();
  const M = (color, rough = 0.4, metal = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const steel = M(0xb9bec4, 0.38, 0.85), steelD = M(0x7d838a, 0.45, 0.85), inner = M(0x1a1c20, 0.8, 0.2);
  const brk = M(0x15171a, 0.55, 0.1), tog = M(0xf2f2ee, 0.4, 0.05), accM = M(acc, 0.35, 0.2), bus = M(0xc9a347, 0.3, 0.95);
  const W = 1.3, H = 2.0, D = 0.32;
  const box = new THREE.Group();
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.03), steelD); back.position.z = -D / 2; box.add(back);
  for (const [w, h, x, y] of [[0.03, H, -W / 2, 0], [0.03, H, W / 2, 0], [W, 0.03, 0, H / 2], [W, 0.03, 0, -H / 2]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, D), steel); s.position.set(x, y, 0); box.add(s); }
  const pan = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, H - 0.06, 0.01), inner); pan.position.z = -D / 2 + 0.03; box.add(pan);
  const busbar = new THREE.Mesh(new THREE.BoxGeometry(0.08, H - 0.5, 0.02), bus); busbar.position.set(0, -0.1, -D / 2 + 0.06); box.add(busbar);
  // breakers: two columns
  const breakers = new THREE.Group();
  const bG = new THREE.BoxGeometry(0.34, 0.11, 0.12), tG = new THREE.BoxGeometry(0.05, 0.05, 0.06);
  for (let c = 0; c < 2; c++) for (let i = 0; i < 9; i++) {
    if (c === 1 && i === 3) continue; // this slot is the "one" breaker
    const b = new THREE.Mesh(bG, brk); b.position.set(c ? 0.2 : -0.2, 0.42 - i * 0.135, -D / 2 + 0.12);
    const tg = new THREE.Mesh(tG, tog); tg.position.set(c ? -0.03 : 0.03, 0, 0.08); b.add(tg); breakers.add(b);
  }
  const one = new THREE.Group();
  const ob = new THREE.Mesh(bG, brk); one.add(ob); const ot = new THREE.Mesh(tG, tog); ot.position.set(-0.03, 0, 0.08); one.add(ot);
  one.position.set(0.2, 0.42 - 3 * 0.135, -D / 2 + 0.12);
  const main = new THREE.Group();
  const mb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.16), brk); main.add(mb);
  const mh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.1), accM); mh.position.z = 0.1; main.add(mh);
  main.position.set(0, 0.74, -D / 2 + 0.13);
  // dead front: cover plate with a window for the breakers
  const dead = new THREE.Group();
  const sh = new THREE.Shape(); sh.moveTo(-W / 2 + 0.04, -H / 2 + 0.04); sh.lineTo(W / 2 - 0.04, -H / 2 + 0.04); sh.lineTo(W / 2 - 0.04, H / 2 - 0.04); sh.lineTo(-W / 2 + 0.04, H / 2 - 0.04); sh.lineTo(-W / 2 + 0.04, -H / 2 + 0.04);
  const hole = new THREE.Path(); hole.moveTo(-0.42, -0.8); hole.lineTo(0.42, -0.8); hole.lineTo(0.42, 0.9); hole.lineTo(-0.42, 0.9); hole.lineTo(-0.42, -0.8); sh.holes.push(hole);
  const dg = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }); const dm = new THREE.Mesh(dg, M(0xd5d9de, 0.35, 0.6)); dead.add(dm);
  dead.position.z = D / 2 - 0.06;
  // door on a hinge at the left edge
  const door = new THREE.Group();
  const dp = new THREE.Mesh(roundedBox(THREE, W + 0.04, H + 0.04, 0.025, 0.02), M(0xe3e6ea, 0.3, 0.55)); dp.position.x = W / 2; door.add(dp);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.04), steelD); latch.position.set(W - 0.08, 0, 0.03); door.add(latch);
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); lbl.position.set(W / 2, 0.45, 0.016); door.add(lbl);
  door.position.set(-W / 2, 0, D / 2 + 0.01);
  // current: a glowing line up the bus bar
  const cur = glowLine(THREE, acc, H - 0.5, 0.008); cur.rotation.z = PI / 2; cur.position.set(0, -0.1, -D / 2 + 0.08); root.add(cur);

  const turn = new THREE.Group(); root.add(turn);
  const parts = { box, breakers, one, main, dead, door };
  turn.add(...Object.values(parts)); turn.add(cur);
  const P = (p, r = [0, 0, 0]) => ({ p, r });
  const rest = { box: P([0, 0, 0]), breakers: P([0, 0, 0]), one: P([0.2, 0.42 - 3 * 0.135, -D / 2 + 0.12]), main: P([0, 0.74, -D / 2 + 0.13]), dead: P([0, 0, D / 2 - 0.06]), door: P([-W / 2, 0, D / 2 + 0.01]) };
  const w = (o) => Object.assign({}, rest, o);
  const open = P([-W / 2, 0, D / 2 + 0.01], [0, -1.95, 0]);
  const keys = [
    { cam: [3.52, 0.96, 7.04], look: [0, 0, 0], parts: w({}) },
    { cam: [4.16, 0.8, 6.4], look: [0, 0, 0], parts: w({ door: open }) },
    { cam: [3.6, 0.5, 5.2], look: [-0.85, 0.1, 0], parts: w({ door: open, dead: P([0.25, -0.1, 1.4], [0, -0.25, 0]) }) },
    { cam: [5.44, 1.44, 6.88], look: [0.2, 0.1, 0.3], parts: w({ door: open, dead: P([0.3, -0.2, 1.9], [0, -0.3, 0]), main: P([0, 1.15, 0.85], [0.2, 0, 0]), one: P([0.9, 0.1, 1.0], [0, -0.4, 0]) }) },
    { cam: [3.2, 0.88, 7.36], look: [0, 0, 0], parts: w({}) },
  ];
  const labels = { door: 'PANEL DOOR', dead: 'DEAD FRONT', main: 'MAIN BREAKER', one: 'BREAKER', breakers: 'CIRCUITS' };
  const labelOffset = { door: [0.7, 0.55, 0], dead: [0.15, -0.65, 0], main: [0, 0.32, 0], one: [0.45, 0.12, 0], breakers: [-0.75, -0.95, 0] };
  function bump(s, at, wd = 0.6) { return Math.max(0, 1 - Math.abs(s - at) / wd); }
  function tick(t, s, api) {
    const m = api.motion ? 1 : 0;
    turn.userData.a = (turn.userData.a || 0) + m * api.dt * 0.2; turn.rotation.y = -0.25 + Math.sin(turn.userData.a) * 0.18;
    const g = bump(s, 2, 0.8) + bump(s, 3, 0.6);
    cur.userData.set(Math.min(1, g) * (m ? 0.65 + 0.35 * Math.sin(t * 9) : 0.8));
  }
  return { root, parts, keys, labels, labelOffset, labelsAt: 3, tick };
}

export const MODELS = { wheel, photos, burger, acunit, panel };
