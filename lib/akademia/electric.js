import { flowMaker } from './flows.js';

/**
 * Sistemi elektrik mbi motorin 3D. Thirret nga createEngine si `extend`.
 * S.phase: 'off' | 'on' | 'crank' | 'run', S.charge: 0-1, S.fault: 'none' | 'alternator' | 'glow' | 'starter', S.noFire vendoset këtu.
 * @param {any} ctx
 */
export function addElectric({ THREE, S, M, root, add, group, steel, dark, cut, X }) {
  [M.block, M.head, cut].forEach((m) => { m.transparent = true; m.opacity = 0.3; m.depthWrite = false; }); cut.color.set('#64748b');
  M.battery = new THREE.MeshStandardMaterial({ color: '#334155', transparent: true, opacity: 0.45, roughness: 0.4, depthWrite: false });
  M.starter = steel('#aab4c0', 0.35); M.alternator = steel('#d5dbe3', 0.35); M.auxbelt = steel('#222a35', 0.9, 0); M.auxbelt.side = THREE.DoubleSide;
  M.glow = steel('#dbe2ea', 0.25); M.key = steel('#c9a24a', 0.3); M.fuse = steel('#475569', 0.6, 0.2); M.lamp = steel('#cbd5e1', 0.25);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const cylY = (r, h, s = 36, r2 = r) => new THREE.CylinderGeometry(r, r2, h, s);
  const cylX = (r, h, s = 36, r2 = r) => cylY(r, h, s, r2).rotateZ(Math.PI / 2);
  const cylZ = (r, h, s = 36, r2 = r) => cylY(r, h, s, r2).rotateX(Math.PI / 2);
  const red = steel('#dc2626', 0.5, 0.1), black = steel('#0f172a', 0.6, 0.1), copper = steel('#c2703a', 0.35);
  const wireM = (color) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.38, roughness: 0.6, depthWrite: false });
  const wire = (pts, r, color) => { const o = add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.3), 90, r, 12), wireM(color), null); o.renderOrder = 4; return o; };

  /* ---------- Bateria me nivelin e ngarkesës ---------- */
  const CX = -4.2;
  add(root, box(1.5, 0.95, 0.85), M.battery, 'battery', CX, -0.75, 0.6).renderOrder = 5; add(root, box(1.54, 0.1, 0.89), black, 'battery', CX, -0.24, 0.6);
  const cells = Array.from({ length: 6 }, (_, i) => add(root, box(0.19, 0.78, 0.66), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.4 }), 'battery', CX - 0.6 + i * 0.24, -0.76, 0.6));
  add(root, cylY(0.08, 0.16), red, 'battery', CX + 0.5, -0.12, 0.6); add(root, cylY(0.08, 0.16), steel('#94a3b8', 0.4), 'battery', CX - 0.5, -0.12, 0.6);
  [[0.5, true], [-0.5, false]].forEach(([d, plus]) => { add(root, box(0.2, 0.045, 0.045), plus ? red : dark, 'battery', CX + d, -0.45, 1.05); if (plus) add(root, box(0.045, 0.2, 0.045), red, 'battery', CX + d, -0.45, 1.05); });

  /* ---------- Siguresat, çelësi, drita ---------- */
  add(root, box(1.1, 0.7, 0.3), M.fuse, 'fuse', CX, 0.95, 0.6); const fc = ['#ef4444', '#3b82f6', '#eab308', '#22c55e', '#f97316', '#a855f7', '#ef4444', '#eab308'].map((c) => steel(c, 0.4, 0.1)); fc.forEach((m, i) => add(root, box(0.15, 0.2, 0.12), m, 'fuse', CX - 0.36 + (i % 4) * 0.24, 1.1 - Math.floor(i / 4) * 0.3, 0.78));
  add(root, cylZ(0.42, 0.2), dark, 'key', CX, 2.35, 0.6); add(root, cylZ(0.3, 0.06), M.key, 'key', CX, 2.35, 0.73);
  [2.3, 1.57, 0.84].forEach((a) => add(root, cylZ(0.03, 0.04), M.lamp, 'key', CX + 0.37 * Math.cos(a), 2.35 + 0.37 * Math.sin(a), 0.72));
  const key = group(root); key.position.set(CX, 2.35, 0.78); add(key, box(0.09, 0.3, 0.12), M.key, 'key'); add(key, box(0.13, 0.13, 0.34), M.key, 'key', 0, 0, 0.2); add(key, box(0.07, 0.42, 0.34), black, 'key', 0, 0, 0.48);
  add(root, cylZ(0.5, 0.34, 44, 0.26), M.lamp, 'lamp', CX, 3.65, 0.45); const bulbM = new THREE.MeshBasicMaterial({ color: '#1e293b' }); add(root, cylZ(0.45, 0.03, 44), bulbM, 'lamp', CX, 3.65, 0.63);
  const beam = add(root, cylZ(0.62, 0.45, 40, 0.44), new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }), null, CX, 3.65, 0.87); beam.renderOrder = 7;

  /* ---------- Motorino e ndezjes ---------- */
  const SY = -0.62, SZ = 0.9;
  add(root, cylX(0.27, 0.95), M.starter, 'starter', 1.75, SY, SZ); add(root, cylX(0.2, 0.3), dark, 'starter', 2.3, SY, SZ); [1.4, 2.08].forEach((x) => add(root, cylX(0.285, 0.05), dark, 'starter', x, SY, SZ));
  add(root, cylX(0.14, 0.62), M.starter, 'starter', 1.75, SY + 0.4, SZ + 0.02); [-0.06, 0.08].forEach((d) => add(root, cylX(0.035, 0.12, 12), copper, 'starter', 1.4, SY + 0.4 + d, SZ + 0.02));
  const pin = group(root); pin.position.set(2.4, SY, SZ); add(pin, cylX(0.1, 0.16), copper, 'starter'); for (let i = 0; i < 9; i++) { const g = group(pin); g.rotation.x = i * Math.PI * 2 / 9; add(g, box(0.16, 0.06, 0.035), copper, 'starter', 0, 0.12); }

  /* ---------- Alternatori dhe rripi i tij ---------- */
  const AY = 1.45, AZ = 1.12, BX = -2.86;
  add(root, cylX(0.4, 0.55), M.alternator, 'alternator', -2.3, AY, AZ); [-2.55, -2.05].forEach((x) => add(root, cylX(0.36, 0.08), dark, 'alternator', x, AY, AZ)); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; add(root, box(0.5, 0.05, 0.05), dark, 'alternator', -2.3, AY + 0.4 * Math.cos(a), AZ + 0.4 * Math.sin(a)); }
  const coil = add(root, cylX(0.3, 0.6), copper, 'alternator', -2.29, AY, AZ);
  add(root, cylX(0.05, 0.4), dark, null, -2.72, AY, AZ); add(root, cylX(0.12, 0.35), dark, null, -2.72, 0, 0);
  const pulley = (r, y, z) => { const g = group(root); g.position.set(BX, y, z); add(g, cylX(r - 0.015, 0.16, 44), steel('#64748b', 0.4), 'auxbelt'); for (let i = 0; i < 4; i++) { const h = group(g); h.rotation.x = i * Math.PI / 2; add(h, cylX(r * 0.17, 0.18, 16), black, 'auxbelt', 0, r * 0.6); } return g; };
  const p1 = pulley(0.34, 0, 0), p2 = pulley(0.19, AY, AZ);
  { const R1 = 0.34, R2 = 0.19, d = Math.hypot(AY, AZ), ph = Math.atan2(AZ, AY), al = Math.acos((R1 - R2) / d), pts = [];
    for (let i = 0; i <= 30; i++) { const a = ph + al + (2 * Math.PI - 2 * al) * i / 30; pts.push([R1 * Math.cos(a), R1 * Math.sin(a)]); }
    for (let i = 0; i <= 20; i++) { const a = ph - al + 2 * al * i / 20; pts.push([AY + R2 * Math.cos(a), AZ + R2 * Math.sin(a)]); }
    pts.push(pts[0]); const pos = [], idx = []; pts.forEach(([y, z], i) => { pos.push(BX - 0.07, y, z, BX + 0.07, y, z); if (i) { const a = i * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); add(root, g, M.auxbelt, 'auxbelt'); }

  /* ---------- Kandeletat ---------- */
  const tips = X.map((x) => {
    const g = group(root); g.position.set(x + 0.3, 2.2, 0.14); g.rotation.set(0.34, 0, -0.14);
    add(g, cylY(0.05, 0.5, 18), M.glow, 'glow', 0, 0.62); add(g, cylY(0.075, 0.12, 6), M.glow, 'glow', 0, 0.8); add(g, cylY(0.02, 0.2, 10), copper, 'glow', 0, 0.94);
    const m = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.4, metalness: 0.5, emissive: '#ff5a14', emissiveIntensity: 0 }); add(g, cylY(0.028, 0.4, 14), m, 'glow', 0, 0.19); return m;
  });

  /* ---------- Telat dhe rryma ---------- */
  const GY = 3.2, GZ = 0.52;
  const W = {
    start: [[CX + 0.5, -0.08, 0.6], [CX + 0.95, 0.1, 1.1], [-3.0, -1.4, 1.35], [-1.0, -1.55, 1.35], [0.8, -1.4, 1.35], [1.35, -0.3, 1.15], [1.42, SY + 0.44, SZ + 0.02]],
    main: [[CX + 0.5, -0.08, 0.6], [CX + 0.3, 0.35, 0.72], [CX, 0.75, 0.72]], key: [[CX, 1.25, 0.72], [CX - 0.1, 1.7, 0.72], [CX, 2.1, 0.7]],
    lamp: [[CX + 0.4, 1.2, 0.72], [CX + 0.72, 2.0, 0.6], [CX + 0.7, 3.1, 0.45], [CX + 0.2, 3.55, 0.35]],
    glow: [[CX + 0.5, 1.0, 0.72], [-3.45, 1.9, 1.35], [-3.1, 3.0, 1.2], [-2.1, GY, 0.7], [-1.2, GY, GZ], [1.8, GY, GZ]],
    charge: [[-2.02, AY + 0.1, AZ + 0.3], [-2.2, AY - 0.6, AZ + 0.6], [-3.0, 0.15, 1.6], [CX + 0.9, 0.2, 1.2], [CX + 0.5, -0.08, 0.6]],
  };
  wire(W.start, 0.075, '#ef4444'); wire(W.main, 0.07, '#ef4444'); wire(W.key, 0.045, '#f8fafc'); wire(W.lamp, 0.045, '#f8fafc'); wire(W.glow, 0.05, '#fb923c'); wire(W.charge, 0.06, '#38bdf8');
  const make = flowMaker(THREE, root), h = (pts) => pts.map((p) => [...p, 0]);
  const F = { start: make(h(W.start), 0.13, 0.062), main: make(h(W.main), 0.12, 0.058), key: make(h(W.key), 0.12, 0.045), lamp: make(h(W.lamp), 0.14, 0.045), charge: make(h(W.charge), 0.15, 0.055) };
  const glowF = X.map((x) => make(h([...W.glow.slice(0, 5), [x + 0.38, GY, GZ], [x + 0.42, 3.05, 0.44], [x + 0.32, 2.35, 0.2]]), 0.17, 0.042));

  const yel = new THREE.Color('#fde047'), blu = new THREE.Color('#67e8f9'), g1 = new THREE.Color('#22c55e'), g2 = new THREE.Color('#f59e0b'), g3 = new THREE.Color('#dc2626'), off = new THREE.Color('#1e293b'), lit = new THREE.Color('#fff7d1');
  const Y = (c) => c.copy(yel), B = (c) => c.copy(blu);
  let k = 0, heat = 0, light = 0, pinX = 2.4, level = S.charge, clock = 0;
  return (/** @type {number} */ dt) => {
    clock += dt;
    const on = S.phase !== 'off', crank = S.phase === 'crank', run = S.phase === 'run', flat = S.charge < 0.2, stuck = S.fault === 'starter';
    const ease = (a, b, r) => a + (b - a) * Math.min(1, dt * r);
    S.noFire = !run; S.play = run || (crank && !stuck && !flat);
    S.speed = crank ? (S.charge < 0.45 ? 55 : 150) * (0.75 + 0.35 * Math.sin(clock * 13)) : S.fault === 'glow' ? 210 + 90 * Math.sin(clock * 9) : 300;
    k = ease(k, S.phase === 'off' ? 0.73 : crank ? -0.73 : 0, 9); key.rotation.z = k;
    level = ease(level, S.charge, 4);
    cells.forEach((c, i) => { const v = Math.max(0.02, Math.min(1, level * 6 - i)); c.scale.y = v; c.position.y = -0.76 - 0.39 * (1 - v); c.material.color.copy(level > 0.45 ? g1 : level > 0.2 ? g2 : g3); });
    const glowing = (S.phase === 'on' || crank) && S.fault !== 'glow' && !flat;
    heat = ease(heat, glowing ? 1 : 0, glowing ? 1.6 : 0.9); tips.forEach((m) => { m.emissiveIntensity = heat * 2.6; });
    light = ease(light, !on ? 0 : crank ? 0.22 * Math.min(1, level * 2) + (flat ? 0.05 * Math.sin(clock * 40) : 0) : run && S.fault !== 'alternator' ? 1 : 0.15 + level * 0.65, 8);
    bulbM.color.copy(off).lerp(lit, Math.max(0, Math.min(1, light))); beam.material.opacity = Math.max(0, light) * 0.3;
    pinX = ease(pinX, crank && !stuck ? 2.58 : 2.4, 14); pin.position.x = pinX;
    if (crank && !stuck && !flat) pin.rotation.x -= dt * S.speed * 0.14;
    if (S.play) { const w = dt * S.speed * Math.PI / 180; p1.rotation.x += w; p2.rotation.x += w * 1.8; coil.rotation.x += w * 1.8; }
    const out = run && S.fault !== 'alternator';
    F.start.move(dt * 3.4); F.main.move(dt * (out ? -0.6 : 1.4)); F.key.move(dt * 1.1); F.lamp.move(dt * 1.3); F.charge.move(dt * 2); glowF.forEach((f) => f.move(dt * 2.4));
    F.start.draw(crank ? (stuck ? 0.55 : flat ? 0.3 : 1) : 0, Y); F.main.draw(on ? 0.9 : 0, out ? B : Y); F.key.draw(on ? 0.9 : 0, Y); F.lamp.draw(on ? 0.35 + 0.6 * Math.max(0, light) : 0, Y); F.charge.draw(out ? 1 : 0, B); glowF.forEach((f) => f.draw(glowing ? 1 : 0, Y));
    S.dirty = true;
  };
}
