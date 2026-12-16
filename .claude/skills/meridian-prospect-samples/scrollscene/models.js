// Scroll-scene 3D models, all drawn in code (no AI, no third-party artwork).
// Each builder returns { root, parts, keys, labels, labelsAt, tick }.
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

export const MODELS = { wheel, photos };
