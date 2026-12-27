import { createStage } from './stage.js';
import { FINAL, TEETH, newSim, ratio, step } from './gearsim.js';

/**
 * Kambio manual me 5 marshe, friksioni dhe një rrotë. Boshtet janë përgjatë x.
 * S.pedal: 0-1 (i shtypur), S.gear: 'N'|'1'..'5'|'R', S.gas: 0-1, S.worn: friksion i konsumuar, S.reset: rinis motorin.
 * @param {HTMLElement} view @param {any} S @param {{ onPart: (p: string) => void, onTick: (s: any) => void }} hooks
 */
export function createGearbox(view, S, { onPart, onTick }) {
  const st = createStage(view, S, { onPart, frame: { x: 0.4, y: 0.0, half: 4.35, halfH: 2.55, yaw: -0.3, polar: 1.25 } });
  const { THREE, root, M, steel, add, group } = st;
  const cylX = (r, len, seg = 40, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateZ(Math.PI / 2);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const dark = steel('#2b3340', 0.6, 0.5), bolt = steel('#64748b', 0.4), hot = new THREE.Color('#ff5a14');
  M.flywheel = steel('#747f8e', 0.4); M.disc = steel('#8b5e3c', 0.85, 0.1); M.plate = steel('#aab4c0', 0.35); M.bearing = steel('#c9a24a', 0.35); M.pedal = steel('#cbd5e1', 0.4);
  M.input = steel('#d5dbe3', 0.28); M.output = steel('#9aa6b5', 0.32); M.synchro = steel('#d6a73a', 0.3); M.fork = steel('#7fa3c7', 0.4); M.diff = steel('#8b97a6', 0.38);
  const YI = 0.75, YO = -0.65, C = YI - YO, MOD = 2 * C / 45;

  /** Dhëmbëzor i vërtetë me z dhëmbë. */
  const gearGeo = (z, w, hole) => {
    const r = z * MOD / 2, ra = r + MOD * 0.92, rd = r - MOD * 1.12, s = new THREE.Shape(), p = 2 * Math.PI / z;
    for (let i = 0; i < z; i++) { const a = i * p; [[-0.31, rd], [-0.2, r], [-0.105, ra], [0.105, ra], [0.2, r], [0.31, rd]].forEach(([u, q], j) => { const t = a + u * p, x = -q * Math.sin(t), y = q * Math.cos(t); if (i + j === 0) s.moveTo(x, y); else s.lineTo(x, y); }); }
    s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(h);
    if (rd > 0.55) for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = new THREE.Path(), m = (rd + hole + 0.12) / 2; c.absarc(m * Math.cos(a), m * Math.sin(a), (rd - hole) * 0.2, 0, Math.PI * 2, true); s.holes.push(c); }
    return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 24 }).translate(0, 0, -w / 2).rotateY(Math.PI / 2);
  };
  /** Këndi i dhëmbëzorit B që të hyjë mes dhëmbëve të A. d: drejtimi nga A te B (0 = lart, drejt +z). */
  const mesh = (za, zb, a, d) => d + Math.PI + Math.PI / zb - za / zb * (a - d);

  /* ---------- Friksioni ---------- */
  const crank = group(root, 0, YI); add(crank, cylX(0.2, 0.5), dark, 'flywheel', -3.72); add(crank, cylX(1.18, 0.17, 72), M.flywheel, 'flywheel', -3.4); for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36; const t = add(crank, box(0.1, 0.05, 0.05), M.flywheel, 'flywheel', -3.43, 1.2 * Math.cos(a), 1.2 * Math.sin(a)); t.rotation.x = a; }
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; add(crank, cylX(0.07, 0.03, 6), bolt, 'flywheel', -3.3, 0.33 * Math.cos(a), 0.33 * Math.sin(a)); add(crank, cylX(0.045, 0.62, 12), bolt, 'plate', -3.0, 1.06 * Math.cos(a), 1.06 * Math.sin(a)); }
  const disc = group(root, 0, YI);
  const ring = (r0, r1, w) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 48 }).translate(0, 0, -w / 2).rotateY(Math.PI / 2); };
  add(disc, ring(0.58, 0.96, 0.09), M.disc, 'disc'); add(disc, ring(0.16, 0.6, 0.035), bolt, 'disc'); add(disc, cylX(0.2, 0.2), dark, 'disc');
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const s = add(disc, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 14).rotateX(Math.PI / 2), M.synchro, 'disc', 0, 0.4 * Math.cos(a), 0.4 * Math.sin(a)); s.rotation.x = a; }
  const plate = group(root, 0, YI); add(plate, ring(0.56, 0.98, 0.1), M.plate, 'plate');
  const spring = group(root, -2.86, YI); const fingers = Array.from({ length: 16 }, (_, i) => { const g = group(spring); g.rotation.x = i * Math.PI / 8; const h = group(g, 0, 0.92, 0); add(h, box(0.03, 0.66, 0.15), M.plate, 'plate', 0, -0.33, 0); return h; });
  add(spring, ring(0.9, 1.12, 0.05), dark, 'plate', 0.03);
  const bear = group(root, 0, YI); add(bear, ring(0.17, 0.32, 0.16), M.bearing, 'bearing'); add(bear, ring(0.17, 0.25, 0.3), dark, 'bearing', 0.16);
  const arm = group(root, -2.28, 1.5, 0.2); add(arm, box(0.09, 1.5, 0.12), M.bearing, 'bearing', 0, -0.15, 0.1); add(root, new THREE.SphereGeometry(0.09, 18, 14), dark, 'bearing', -2.2, 1.5, 0.3);
  const ped = group(root, -2.55, 2.55, 0.9); add(ped, box(0.09, 1.25, 0.09), M.pedal, 'pedal', 0, -0.6, 0); add(ped, box(0.42, 0.36, 0.09), dark, 'pedal', 0, -1.28, 0.05); for (let i = 0; i < 4; i++) add(ped, box(0.36, 0.03, 0.04), M.pedal, 'pedal', 0, -1.41 + i * 0.085, 0.11); add(root, cylX(0.07, 0.5, 20), dark, 'pedal', -2.55, 2.55, 0.9);

  /* ---------- Dhëmbëzorët ---------- */
  const inS = group(root, 0, YI), outS = group(root, 0, YO);
  add(inS, cylX(0.13, 6.0), M.input, 'input', -0.15); add(outS, cylX(0.15, 4.7), M.output, 'output', 0.55);
  const GX = { 1: -1.55, 2: -0.75, 3: 0.05, 4: 0.85, 5: 1.65, R: 2.4 };
  /** @type {Record<string, { a: any, b: any, i: any, o: any, m: any }>} */ const G = {};
  const force = new THREE.Color('#f59e0b');
  Object.entries(TEETH).forEach(([g, [zi, zo]]) => {
    const m = [M.input.clone(), M.output.clone()], a = group(root, GX[g], YI), b = group(root, GX[g], YO);
    add(a, gearGeo(zi, 0.26, 0.12), m[0], 'input'); add(b, gearGeo(zo, 0.26, 0.17), m[1], 'output');
    const dir = { 1: 1, 2: -1, 3: 1, 4: -1, 5: 1, R: -1 }[g]; add(b, cylX(0.27, 0.12, 28), m[1], 'output', dir * 0.18); for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8; add(b, box(0.07, 0.05, 0.04), m[1], 'output', dir * 0.2, 0.285 * Math.cos(t), 0.285 * Math.sin(t)).rotation.x = t; }
    G[g] = { a, b, m };
  });
  // dhëmbëzori i ndërmjetëm i marshit mbrapa
  const zI = 8, rI = zI * MOD / 2, d1 = TEETH.R[0] * MOD / 2 + rI, d2 = TEETH.R[1] * MOD / 2 + rI, yd = (C * C + d1 * d1 - d2 * d2) / (2 * C), zd = Math.sqrt(Math.max(0, d1 * d1 - yd * yd));
  const idM = M.output.clone(), idle = group(root, GX.R, YI - yd, zd); add(idle, gearGeo(zI, 0.26, 0.06), idM, 'output'); add(idle, cylX(0.06, 0.5, 18), dark, 'output');
  const angI = Math.atan2(zd, -yd), angO = Math.atan2(-zd, yd - C);

  /* ---------- Sinkronizuesit dhe pirunët ---------- */
  const SX = [(GX[1] + GX[2]) / 2, (GX[3] + GX[4]) / 2, (GX[5] + GX.R) / 2], SG = [['1', '2'], ['3', '4'], ['5', 'R']];
  const sleeves = SX.map((x) => {
    const hub = group(outS, x); add(hub, cylX(0.25, 0.16, 32), dark, 'synchro');
    const sl = group(outS, x); add(sl, ring(0.27, 0.38, 0.1), M.synchro, 'synchro', -0.06); add(sl, ring(0.27, 0.38, 0.1), M.synchro, 'synchro', 0.06); add(sl, ring(0.27, 0.33, 0.2), M.synchro, 'synchro'); for (let i = 0; i < 18; i++) { const t = i * Math.PI / 9; add(sl, box(0.18, 0.03, 0.035), dark, 'synchro', 0, 0.385 * Math.cos(t), 0.385 * Math.sin(t)).rotation.x = t; }
    const fk = group(root, x, YO); add(fk, new THREE.TorusGeometry(0.42, 0.045, 10, 26, Math.PI).rotateY(Math.PI / 2).rotateX(Math.PI), M.fork, 'fork'); add(fk, box(0.09, 0.78, 0.12), M.fork, 'fork', 0, -0.8, 0); add(fk, cylX(0.13, 0.22, 24), M.fork, 'fork', 0, -1.2, 0);
    return { sl, fk, x, at: 0 };
  });
  add(root, cylX(0.05, 4.4, 18), bolt, 'fork', 0.6, YO - 1.2, 0);

  /* ---------- Diferenciali dhe rrota ---------- */
  const [zp, zr] = FINAL, DX = 3.1, dF = (zp + zr) * MOD / 2, dy = -0.52, dz = -Math.sqrt(dF * dF - dy * dy), angF = Math.atan2(dz, dy);
  const pin = group(root, DX, YO); add(pin, gearGeo(zp, 0.24, 0.1), M.output, 'output');
  const diff = group(root, DX, YO + dy, dz); add(diff, gearGeo(zr, 0.2, 0.3), M.diff, 'diff'); add(diff, new THREE.SphereGeometry(0.42, 28, 20).scale(1.1, 1, 1), M.diff, 'diff', 0.12); add(diff, cylX(0.09, 1.3, 20), M.input, 'diff', 0.9);
  const wheel = group(root, 4.45, YO + dy, dz); const tyre = steel('#1b2028', 0.9, 0), rimM = steel('#cbd5e1', 0.3);
  add(wheel, new THREE.TorusGeometry(0.95, 0.27, 18, 60).rotateY(Math.PI / 2).scale(1.15, 1, 1), tyre, null); add(wheel, ring(0.62, 0.74, 0.42), rimM, null); add(wheel, cylX(0.2, 0.3), rimM, null, 0.05); for (let i = 0; i < 5; i++) { const g = group(wheel); g.rotation.x = i * Math.PI * 0.4; add(g, box(0.1, 0.62, 0.17), rimM, null, 0.13, 0.38, 0); }
  for (let i = 0; i < 30; i++) { const g = group(wheel); g.rotation.x = i * Math.PI / 15; add(g, box(0.5, 0.05, 0.07), dark, null, 0, 1.215, 0); }

  /* karteri i tejdukshëm */
  const shell = add(root, new THREE.CylinderGeometry(1.42, 1.42, 4.9, 48, 1, true).rotateZ(Math.PI / 2).scale(1, 1.25, 0.95), new THREE.MeshStandardMaterial({ color: '#94a3b8', transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }), null, 0.5, -0.15); shell.renderOrder = 6;
  const puff = Array.from({ length: 10 }, (_, i) => { const m = add(root, new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: '#cbd5e1', transparent: true, opacity: 0, depthWrite: false }), null); m.renderOrder = 8; return { m, t: i / 10, z: Math.random() - 0.5 }; });

  const sim = newSim(); let e = 0, a = 0, w = 0, pedal = 0, gear = 'N', heat = 0, shake = 0, beat = 0;
  const VIS = 0.0021; // rrotullimi në ekran është shumë më i ngadaltë se në të vërtetë
  const lerp = (x, y, k) => x + (y - x) * Math.min(1, k);
  st.start((dt) => {
    pedal = lerp(pedal, S.pedal, dt * (S.pedal > pedal ? 14 : 2.6));
    if (S.reset) { S.reset = false; sim.stalled = false; sim.rpm = 850; }
    sleeves.forEach((s, i) => { const k = SG[i].indexOf(S.gear); s.at = lerp(s.at, k < 0 ? 0 : k === 0 ? -0.17 : 0.17, dt * 9); s.sl.position.x = s.fk.position.x = s.x + s.at; });
    if (S.gear !== gear) { gear = S.gear; sim.gear = gear; }
    sim.pedal = pedal; if (S.play) step(sim, dt, { gas: S.gas, worn: S.worn });
    if (S.play) {
      e += sim.rpm * VIS * dt; a += sim.input * VIS * dt; w += (gear === 'N' ? sim.kmh / 0.0315 : sim.input / ratio(gear)) * VIS * dt;
    }
    crank.rotation.x = e; plate.rotation.x = e; spring.rotation.x = e; disc.rotation.x = inS.rotation.x = a;
    for (const g in G) { const [zi, zo] = TEETH[g]; G[g].a.rotation.x = a; if (g !== 'R') G[g].b.rotation.x = mesh(zi, zo, a, Math.PI); }
    { const q = mesh(TEETH.R[0], zI, a, angI); idle.rotation.x = q; G.R.b.rotation.x = mesh(zI, TEETH.R[1], q, angO); }
    outS.rotation.x = pin.rotation.x = -w; diff.rotation.x = wheel.rotation.x = mesh(zp, zr, -w, angF);
    // friksioni hapet: pllaka tërhiqet, disku mbetet i lirë
    disc.position.x = -3.27 + pedal * 0.09; plate.position.x = -3.17 + pedal * 0.19; bear.position.x = -2.5 - pedal * 0.14; arm.rotation.z = -0.02 + pedal * 0.12; fingers.forEach((f) => { f.rotation.z = 0.28 - pedal * 0.42; }); ped.rotation.x = -0.12 + pedal * 0.5;
    heat = lerp(heat, sim.slip * (S.worn ? 1.5 : 0.5) * (S.gas > 0.05 ? 1 : 0.4), dt * 1.2);
    if (S.part !== 'disc') { M.disc.emissive.copy(hot); M.disc.emissiveIntensity = Math.min(1.6, heat * 1.6); }
    puff.forEach((q) => { if (S.play) q.t = (q.t + dt * 0.5) % 1; q.m.position.set(-3.2 + q.z * 0.3, YI + 1.15 + q.t * 0.9, q.z * 0.5); q.m.scale.setScalar(0.5 + q.t * 1.6); q.m.material.opacity = Math.max(0, heat - 0.55) * 0.5 * Math.sin(q.t * Math.PI); });
    // rruga e forcës
    const live = gear !== 'N';
    for (const g in G) G[g].m.forEach((m, i) => { const sel = S.part === (i ? 'output' : 'input'); m.color.set(g === gear && live ? force : sel ? '#22c55e' : i ? '#9aa6b5' : '#d5dbe3'); m.emissive.set(g === gear && live ? '#b45309' : sel ? '#15803d' : '#000000'); m.emissiveIntensity = 0.4; });
    idM.color.set(gear === 'R' ? force : S.part === 'output' ? '#22c55e' : '#9aa6b5');
    if (S.grind > 0) { S.grind -= dt; shake = Math.sin(performance.now() / 14) * 0.02; } else shake = sim.stalled && sim.rpm > 20 ? Math.sin(performance.now() / 22) * 0.025 : 0;
    root.position.x = shake;
    beat += dt; if (beat > 0.1) { beat = 0; onTick({ rpm: Math.round(sim.rpm / 10) * 10, kmh: Math.round(sim.kmh), stalled: sim.stalled, slip: sim.slip }); }
    S.dirty = true;
  });
  return { paint: st.paint, dolly: st.dolly, dispose: st.dispose };
}
