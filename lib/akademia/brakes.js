import { createStage } from './stage.js';
import { flowMaker } from './flows.js';
import { decel } from './brakesim.js';

/**
 * Frenat hidraulike: pedali, servo, pompa, ABS, pinca dhe disku.
 * S.phase: 'drive' | 'brake' | 'stop', S.kmh: shpejtësia e nisjes, S.wet, S.fault: 'none' | 'worn' | 'fluid'.
 * @param {HTMLElement} view @param {any} S
 * @param {{ onPart: (p: string) => void, onTick: (s: { kmh: number, temp: number, dist: number }) => void, onStop: (dist: number) => void }} hooks
 */
export function createBrakes(view, S, { onPart, onTick, onStop }) {
  const st = createStage(view, S, { onPart, frame: { x: -0.55, y: -0.05, half: 4.45, halfH: 2.65, yaw: -0.5, polar: 1.3 } });
  const { THREE, root, M, steel, add, group } = st, P = Math.PI;
  const cylX = (r, len, seg = 40, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateZ(P / 2);
  const cylZ = (r, len, seg = 40, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateX(P / 2);
  const cylY = (r, len, seg = 32, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const ghost = (color, opacity) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.25, metalness: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const arc = (r0, r1, a0, a1, w) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 40 }).translate(0, 0, -w / 2); };
  const ring = (r0, r1, w) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, P * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, P * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 72 }).translate(0, 0, -w / 2); };
  const dark = steel('#2b3340', 0.6, 0.5), bolt = steel('#64748b', 0.4);
  M.pedal = steel('#cbd5e1', 0.4); M.booster = steel('#334155', 0.45, 0.4); M.master = ghost('#cbd5e1', 0.38); M.abs = steel('#94a3b8', 0.4); M.line = ghost('#fbbf24', 0.3);
  M.caliper = ghost('#ef4444', 0.36); M.pads = steel('#7c5a3a', 0.9, 0.05); M.disc = steel('#c3cad4', 0.28); M.handbrake = steel('#7fa3c7', 0.4); M.tyre = ghost('#94a3b8', 0.13);

  /* ---------- Disku dhe rrota ---------- */
  const WX = 1.6, R = 1.55, spin = group(root, WX);
  add(spin, ring(0.72, R, 0.09), M.disc, 'disc', 0, 0, 0.1); add(spin, ring(0.72, R, 0.09), M.disc, 'disc', 0, 0, -0.1);
  for (let i = 0; i < 36; i++) { const g = group(spin); g.rotation.z = i * P / 18; add(g, box(0.72, 0.045, 0.12), M.disc, 'disc', 1.14); }
  for (let i = 0; i < 20; i++) [1.0, 1.28].forEach((r, k) => { const a = (i + k * 0.5) * P / 10; add(spin, cylZ(0.035, 0.3, 10), dark, 'disc', r * Math.cos(a), r * Math.sin(a)); });
  add(spin, cylZ(0.74, 0.3, 48), M.disc, 'disc', 0, 0, 0.14); add(spin, cylZ(0.24, 0.52, 32), dark, 'disc', 0, 0, 0.2);
  for (let i = 0; i < 5; i++) { const a = i * P * 0.4; add(spin, cylZ(0.055, 0.6, 14), bolt, 'disc', 0.46 * Math.cos(a), 0.46 * Math.sin(a), 0.25); }
  add(spin, new THREE.TorusGeometry(2.12, 0.38, 20, 72).scale(1, 1, 1.35), M.tyre, 'tyre').renderOrder = 7;
  for (let i = 0; i < 32; i++) { const g = group(spin); g.rotation.z = i * P / 16; add(g, box(0.05, 0.1, 0.8), M.tyre, 'tyre', 2.48).renderOrder = 7; }

  /* ---------- Pinca: jastëkët, pistoni, trupi i tejdukshëm ---------- */
  const cal = group(root, WX), A0 = P - 0.34, A1 = P + 0.34, CXp = -1.2;
  const pad = (s) => { const g = group(cal); const f = add(g, arc(0.92, 1.5, A0, A1, 1), M.pads, 'pads'); add(g, arc(0.88, 1.53, A0 - 0.03, A1 + 0.03, 0.05), dark, 'pads'); return { g, f, back: g.children[1], s }; };
  const padF = pad(1), padB = pad(-1);
  const piston = add(cal, cylZ(0.25, 0.36), steel('#e8edf3', 0.2), 'caliper', CXp, 0, 0.6);
  const oil = add(cal, cylZ(0.24, 1), new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.75, depthWrite: false }), 'caliper', CXp, 0, 0.8);
  [[arc(0.8, 1.72, A0 - 0.1, A1 + 0.1, 0.62), 0.78], [arc(1.62, 1.78, A0 - 0.1, A1 + 0.1, 1.5), 0.25], [arc(0.98, 1.72, A0 - 0.06, A1 + 0.06, 0.18), -0.48]].forEach(([g, z]) => { add(cal, g, M.caliper, 'caliper', 0, 0, z).renderOrder = 6; });
  [A0 - 0.18, A1 + 0.18].forEach((a) => add(cal, cylZ(0.07, 1.0, 18), bolt, 'caliper', 1.4 * Math.cos(a), 1.4 * Math.sin(a), 0.4));

  /* ---------- Pedali, servo, pompa ---------- */
  const HY = 0.95, ped = group(root, -4.25, 2.15, 0);
  add(ped, box(0.13, 2.0, 0.16), M.pedal, 'pedal', 0, -1.0); add(ped, box(0.14, 0.42, 0.62), dark, 'pedal', -0.07, -2.05); for (let i = 0; i < 4; i++) add(ped, box(0.04, 0.03, 0.54), M.pedal, 'pedal', -0.16, -2.19 + i * 0.095); add(root, cylZ(0.09, 0.5, 20), dark, 'pedal', -4.25, 2.15);
  const rod = add(root, cylX(0.05, 0.9, 16), bolt, 'pedal', -3.85, HY);
  add(root, new THREE.SphereGeometry(0.72, 40, 24).scale(0.42, 1, 1), M.booster, 'booster', -3.12, HY); add(root, cylX(0.75, 0.07, 48), bolt, 'booster', -3.12, HY); add(root, cylX(0.2, 0.3), M.booster, 'booster', -3.45, HY);
  add(root, cylX(0.24, 1.25, 32), M.master, 'master', -2.2, HY).renderOrder = 6; const plung = add(root, cylX(0.19, 0.16, 28), steel('#e8edf3', 0.2), 'master', -2.7, HY), plung2 = add(root, cylX(0.19, 0.12, 28), steel('#e8edf3', 0.2), 'master', -2.2, HY); add(root, cylX(0.05, 0.6, 14), bolt, 'master', -2.75, HY);
  add(root, box(0.95, 0.5, 0.5), M.master, 'master', -2.15, HY + 0.62).renderOrder = 6; const lvl = add(root, box(0.89, 0.42, 0.44), new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.6, depthWrite: false }), 'master', -2.15, HY + 0.6); add(root, cylY(0.17, 0.12), dark, 'master', -2.15, HY + 0.93);
  [-2.45, -1.9].forEach((x) => add(root, cylY(0.06, 0.2, 14), M.master, 'master', x, HY + 0.3));

  /* ---------- ABS, tubat, freni i dorës ---------- */
  const AB = [-1.05, 0.05, 0.45]; add(root, box(0.62, 0.52, 0.5), M.abs, 'abs', ...AB); add(root, cylX(0.2, 0.42), dark, 'abs', AB[0] - 0.5, AB[1], AB[2]); const lights = [0, 1, 2, 3].map((i) => { const m = new THREE.MeshBasicMaterial({ color: '#475569' }); add(root, cylZ(0.06, 0.05, 16), m, 'abs', AB[0] - 0.15 + (i % 2) * 0.3, AB[1] + 0.12 - Math.floor(i / 2) * 0.24, AB[2] + 0.27); return m; });
  const L1 = [[-1.75, HY - 0.15, 0.1, 0], [-1.7, 0.5, 0.35, 0], [-1.35, 0.42, 0.45, 0], [-1.05, 0.28, 0.45, 0]], L2 = [[-0.75, 0.05, 0.45, 0], [-0.4, 0.0, 0.85, 0], [-0.1, 0.15, 1.2, 0], [0.25, 0.08, 1.25, 0], [WX + CXp, 0, 0.98, 0]];
  const tube = (pts, r, m, part) => { const o = add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), 50, r, 14), m, part); o.renderOrder = 5; return o; };
  tube(L1, 0.065, M.line, 'line'); tube(L2, 0.08, M.line, 'line');
  const make = flowMaker(THREE, root), f1 = make(L1, 0.13, 0.05), f2 = make(L2, 0.13, 0.055), b2 = make(L2, 0.34, 0.075);
  const hb = group(root, -3.1, -1.55, 0.5); add(hb, cylX(0.07, 1.1, 18), M.handbrake, 'handbrake', -0.5); add(hb, cylX(0.11, 0.5, 20), dark, 'handbrake', -0.95); add(hb, cylX(0.045, 0.12, 14), steel('#dc2626', 0.4, 0.2), 'handbrake', -1.25); add(hb, box(0.3, 0.3, 0.3), dark, 'handbrake'); hb.rotation.z = -0.38;
  tube([[-3.0, -1.6, 0.5], [-1.8, -1.95, 0.6], [-0.6, -1.6, 0.8], [0.1, -0.9, 0.85], [0.3, -0.45, 0.8]], 0.035, M.handbrake, 'handbrake');

  /* shkëndijat kur jastëku ka mbaruar */
  const sparks = Array.from({ length: 26 }, () => ({ m: add(root, new THREE.SphereGeometry(0.028, 6, 5), new THREE.MeshBasicMaterial({ color: '#ffc24a' }), null), t: 1, v: [0, 0, 0] })); sparks.forEach((q) => { q.m.visible = false; });

  const red = new THREE.Color('#ff3b0a'), cold = new THREE.Color('#c3cad4'), hot = new THREE.Color('#5a1206'), amber = (c) => c.set('#ffd166'), white = (c) => c.set('#ffffff');
  let v = S.kmh, temp = 60, dist = 0, press = 0, beat = 0, clock = 0, wear = 0, phase = S.phase;
  const ease = (a, b, k) => a + (b - a) * Math.min(1, k);
  st.start((dt) => {
    clock += dt;
    if (S.phase !== phase) { phase = S.phase; if (phase === 'brake') { v = S.kmh; dist = 0; } }
    const braking = phase === 'brake';
    if (phase === 'drive') v = ease(v, S.kmh, dt * 2.2);
    if (S.cool) { S.cool = false; temp = 60; }
    const was = press; press = ease(press, braking ? 1 : phase === 'stop' ? 0.75 : 0, dt * 9);
    if (braking) {
      const a = decel({ wet: S.wet, fault: S.fault, temp }) * press, v0 = v / 3.6, v1 = Math.max(0, v0 - a * dt);
      dist += (v0 + v1) / 2 * dt; temp += (v0 * v0 - v1 * v1) * 0.17; v = v1 * 3.6;
      if (v1 === 0) { phase = S.phase = 'stop'; onStop(dist); }
    }
    temp += (60 - temp) * dt * (v > 5 ? 0.05 : 0.025);
    spin.rotation.z -= v / 3.6 * dt * 0.42;
    // lëngu e shtyn pistonin, jastëkët shtrëngojnë diskun; me ajër në tuba pedali bie më poshtë
    wear = ease(wear, S.fault === 'worn' ? 1 : 0, dt * 6); const soft = S.fault === 'fluid' ? 1.7 : 1, thick = 0.2 - 0.165 * wear, gap = 0.05 * (1 - press) + 0.147;
    [padF, padB].forEach((p) => { p.f.scale.z = thick; p.f.position.z = p.s * (gap + thick / 2); p.back.position.z = p.s * (gap + thick + 0.025); });
    const pz = gap + thick + 0.05; piston.position.z = pz + 0.18; const end = 1.05, len = Math.max(0.04, end - pz - 0.36); oil.scale.z = len; oil.position.z = end - len / 2;
    ped.rotation.z = press * 0.13 * soft; rod.position.x = -3.85 + press * 0.12 * soft; plung.position.x = -2.7 + press * 0.13 * soft; plung2.position.x = -2.2 + press * 0.12 * soft; lvl.scale.y = 1 - 0.45 * wear; lvl.position.y = HY + 0.6 - 0.21 * (1 - lvl.scale.y);
    const push = (press - was) * 1.6 + (press > 0.1 ? 0.0015 : 0); f1.move(push); f2.move(push); b2.move(push); f1.draw(0.35 + press * 0.7, amber); f2.draw(0.35 + press * 0.7, amber); b2.draw(S.fault === 'fluid' ? 1 : 0, white);
    const pulse = braking && S.wet; lights.forEach((m, i) => m.color.set(pulse && Math.sin(clock * 34 + i * 1.7) > 0 ? '#facc15' : '#475569'));
    const glow = Math.max(0, Math.min(1, (temp - 170) / 420)); M.disc.color.copy(cold); if (S.part !== 'disc') { M.disc.color.lerp(hot, Math.min(1, glow * 1.5)); M.disc.emissive.copy(red); M.disc.emissiveIntensity = glow * 0.95; }
    sparks.forEach((q) => {
      if (q.t >= 1 && braking && wear > 0.6 && v > 4) { q.t = Math.random() * 0.4; q.m.position.set(WX - 1.1 + Math.random() * 0.2, -0.5, (Math.random() - 0.5) * 0.5); q.v = [(Math.random() - 0.2) * 1.4, -2 - Math.random() * 1.6, (Math.random() - 0.3) * 2]; }
      if (q.t < 1) { q.t += dt * 1.9; q.m.position.x += q.v[0] * dt; q.m.position.y += q.v[1] * dt; q.m.position.z += q.v[2] * dt; }
      q.m.visible = q.t < 1;
    });
    beat += dt; if (beat > 0.1) { beat = 0; onTick({ kmh: Math.round(v), temp: Math.round(temp / 5) * 5, dist: Math.round(dist) }); }
    S.dirty = true;
  });
  return { paint: st.paint, dolly: st.dolly, dispose: st.dispose };
}
