import { createStage } from './stage.js';

/**
 * Një rrotë me amortizator, sustë dhe krah, që kalon mbi një gropë.
 * S.hits: rritet sa herë shtypet butoni, S.shock: 'good' | 'worn', S.bar: presioni, S.mm: thellësia e gomës, S.wet: ujë në rrugë.
 * @param {HTMLElement} view @param {any} S
 * @param {{ onPart: (p: string) => void, onTick: (s: { swings: number, moving: boolean, trace: number[] }) => void }} hooks
 */
export function createSuspension(view, S, { onPart, onTick }) {
  const st = createStage(view, S, { onPart, frame: { x: 0, y: 0.55, half: 3.15, halfH: 2.85, yaw: 0.5, polar: 1.36 } });
  const { THREE, root, M, steel, add, group } = st, P = Math.PI;
  const cylY = (r, len, seg = 32, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg);
  const cylZ = (r, len, seg = 40, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateX(P / 2);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const ghost = (color, opacity) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.25, metalness: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const dark = steel('#2b3340', 0.6, 0.5), bolt = steel('#64748b', 0.4);
  M.spring = steel('#f59e0b', 0.4, 0.4); M.shock = ghost('#93c5fd', 0.34); M.mount = steel('#a78bfa', 0.5, 0.3); M.arm = steel('#94a3b8', 0.4); M.joint = steel('#f87171', 0.4, 0.4); M.stab = steel('#5eaaa8', 0.4); M.tie = steel('#cbd5e1', 0.3); M.tyre = steel('#3a4350', 0.95, 0); M.rim = steel('#c3cad4', 0.3);

  const R = 1.6, WZ = -0.95, YG = -1.95, U = 5; // 1 metër = 5 njësi
  /* ---------- Rruga me gropën ---------- */
  const NX = 220, X0 = -4.2, X1 = 4.2, Z0 = -2.1, Z1 = 0.35, rp = new Float32Array((NX + 1) * 4 * 3), ri = [];
  for (let i = 0; i <= NX; i++) { const x = X0 + (X1 - X0) * i / NX; [[0, Z0], [0, Z1], [0, Z1], [-0.5, Z1]].forEach(([y, z], k) => rp.set([x, YG + y, z], (i * 4 + k) * 3)); if (i < NX) { const a = i * 4, b = a + 4; ri.push(a, a + 1, b, b, a + 1, b + 1, a + 2, a + 3, b + 2, b + 2, a + 3, b + 3); } }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setIndex(ri); rg.computeVertexNormals();
  const road = add(root, rg, new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.95, side: THREE.DoubleSide }), null); road.frustumCulled = false;
  const marks = Array.from({ length: 5 }, () => add(root, box(0.8, 0.02, 0.1), new THREE.MeshBasicMaterial({ color: '#e5e7eb' }), null, 0, YG, 0.1));
  const wp = new Float32Array((NX + 1) * 2 * 3), wi = []; for (let i = 0; i <= NX; i++) { const x = X0 + (X1 - X0) * i / NX; wp.set([x, YG, Z0, x, YG, Z1], i * 6); if (i < NX) { const a = i * 2; wi.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3)); wg.setIndex(wi); wg.computeVertexNormals();
  const water = add(root, wg, new THREE.MeshStandardMaterial({ color: '#38bdf8', transparent: true, opacity: 0.42, roughness: 0.08, depthWrite: false, side: THREE.DoubleSide }), null); water.frustumCulled = false; water.renderOrder = 4;
  let hole = 99; const smooth = (t) => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };
  const h = (x) => -0.4 * smooth((1.35 - Math.abs(x - hole)) / 0.4);
  const spray = Array.from({ length: 60 }, () => { const m = add(root, new THREE.SphereGeometry(0.035, 6, 5), new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.85 }), null); m.visible = false; return { m, t: 1, v: [0, 0, 0] }; });

  /* ---------- Rrota ---------- */
  const wheel = group(root, 0, YG + R, WZ), spin = group(wheel);
  const prof = [[0.98, -0.36], [1.12, -0.44], [1.36, -0.46], [1.52, -0.42], [1.57, -0.3], [1.58, 0], [1.57, 0.3], [1.52, 0.42], [1.36, 0.46], [1.12, 0.44], [0.98, 0.36]].map(([r, z]) => new THREE.Vector2(r, z));
  const tg = new THREE.LatheGeometry(prof, 96).rotateX(P / 2), t0 = tg.attributes.position.array.slice();
  const tyre = add(wheel, tg, M.tyre, 'tyre'); tyre.frustumCulled = false; M.tyre.side = THREE.DoubleSide;
  const NB = 44, RIBS = [-0.33, -0.165, 0, 0.165, 0.33], blocks = new THREE.InstancedMesh(box(0.17, 1, 0.125), M.tyre, NB * 5); blocks.frustumCulled = false; blocks.userData.part = 'tyre'; wheel.add(blocks);
  add(spin, new THREE.CylinderGeometry(0.99, 0.99, 0.74, 64, 1, true).rotateX(P / 2), M.rim, 'rim'); M.rim.side = THREE.DoubleSide; add(spin, cylZ(0.27, 0.2), M.rim, 'rim', 0, 0, -0.18);
  for (let i = 0; i < 5; i++) { const g = group(spin); g.rotation.z = i * P * 0.4; add(g, box(0.78, 0.2, 0.12), M.rim, 'rim', 0.6, 0, -0.2); add(g, cylZ(0.04, 0.1, 10), dark, 'rim', 0.17, 0, -0.05); }
  add(spin, cylZ(0.62, 0.07, 48), bolt, 'rim', 0, 0, 0.12);
  const o3 = new THREE.Object3D();

  /* ---------- Pjesët që lëvizin me rrotën ---------- */
  const hub = group(root); add(hub, cylZ(0.24, 0.75), dark, 'rim', 0, 0, -0.45); add(hub, box(0.42, 1.0, 0.24), dark, 'joint', 0, 0.02, -0.08); add(hub, box(0.26, 0.5, 0.28), dark, 'joint', 0, 0.6, 0);
  const tube = add(hub, cylY(0.23, 1.55), M.shock, 'shock', 0, 1.3, 0.05); tube.renderOrder = 6; add(hub, cylY(0.24, 0.08), bolt, 'shock', 0, 2.09, 0.05); add(hub, cylY(0.24, 0.08), bolt, 'shock', 0, 0.52, 0.05);
  const oil = add(hub, cylY(0.2, 1.42), new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.34, depthWrite: false }), 'shock', 0, 1.29, 0.05); oil.renderOrder = 5;
  add(hub, cylY(0.52, 0.07, 40), bolt, 'spring', 0, 1.62, 0.05); const leak = add(hub, cylY(0.245, 1.0, 32), new THREE.MeshStandardMaterial({ color: '#3b2a14', roughness: 0.15, transparent: true, opacity: 0.6, depthWrite: false }), 'shock', 0, 1.0, 0.05); leak.renderOrder = 7;
  add(hub, new THREE.SphereGeometry(0.17, 24, 16), M.joint, 'joint', 0, -0.62, 0.05); add(hub, cylY(0.06, 0.25, 14), bolt, 'joint', 0, -0.45, 0.05); add(hub, box(0.5, 0.12, 0.14), dark, 'tie', -0.35, -0.1, 0.02); add(hub, new THREE.SphereGeometry(0.12, 20, 14), M.tie, 'tie', -0.62, -0.1, 0.08);

  /* ---------- Pjesët që lëvizin me karrocerinë ---------- */
  const body = group(root), TOP = 2.95; add(body, cylY(0.42, 0.2, 40, 0.58), M.mount, 'mount', 0, TOP, 0.05); add(body, cylY(0.56, 0.07, 40), bolt, 'mount', 0, TOP - 0.16, 0.05); for (let i = 0; i < 3; i++) add(body, cylY(0.04, 0.16, 10), bolt, 'mount', 0.3 * Math.cos(i * 2.1), TOP + 0.15, 0.05 + 0.3 * Math.sin(i * 2.1));
  add(body, cylY(0.075, 1.85, 20), steel('#eef2f7', 0.15), 'shock', 0, TOP - 0.95, 0.05); const pistonY = TOP - 1.9; add(body, cylY(0.195, 0.13, 28), dark, 'shock', 0, pistonY, 0.05);
  const panel = new THREE.Shape(); panel.moveTo(-2.9, 0.1); panel.lineTo(-2.02, 0.1); panel.absarc(0, -0.1, 2.03, P - 0.1, 0.1, true); panel.lineTo(2.9, 0.1); panel.lineTo(2.75, 2.35); panel.quadraticCurveTo(0, 2.95, -2.9, 2.75); panel.closePath();
  const skin = add(body, new THREE.ExtrudeGeometry(panel, { depth: 0.1, bevelEnabled: false, curveSegments: 40 }), ghost('#60a5fa', 0.16), null, 0, 0, WZ - 0.62); skin.renderOrder = 2;
  const rail = steel('#475569', 0.6, 0.4); [0.75, -0.75].forEach((x) => add(body, box(0.34, 0.34, 0.1), rail, null, x, -0.62, 1.62)); add(body, cylZ(0.13, 0.36, 24), rail, 'arm', 0.75, -0.62, 1.4); add(body, cylZ(0.13, 0.36, 24), rail, 'arm', -0.75, -0.62, 1.4);
  /* lidhëse mes dy pikave që lëvizin */
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const link = (r, m, part) => { const o = add(root, cylY(r, 1, 18), m, part); return (a, b) => { vA.set(...a); vB.set(...b); o.position.copy(vA).add(vB).multiplyScalar(0.5); vB.sub(vA); o.scale.y = vB.length(); o.quaternion.setFromUnitVectors(up, vB.normalize()); }; };
  const armA = link(0.1, M.arm, 'arm'), armB = link(0.1, M.arm, 'arm'), tie = link(0.05, M.tie, 'tie'), stabL = link(0.04, M.stab, 'stab'), stabA = link(0.065, M.stab, 'stab'), stabB = link(0.065, M.stab, 'stab');
  class Helix extends THREE.Curve { getPoint(t, v = new THREE.Vector3()) { const a = t * P * 2 * 5.2; return v.set(0.45 * Math.cos(a), t, 0.45 * Math.sin(a)); } }
  const spring = add(root, new THREE.TubeGeometry(new Helix(), 220, 0.055, 10), M.spring, 'spring', 0, 0, 0.05);
  /* rrathët e telit mbeten të rrumbullakët edhe kur susta shtypet */
  const sp = spring.geometry.attributes.position, s0 = sp.array.slice(), curve = new Helix(), RS = 11; const mid = Array.from({ length: 221 }, (_, i) => curve.getPointAt(i / 220).y);

  /* ---------- Fizika: karroceria, rrota, susta, vaji i amortizatorit dhe goma ---------- */
  const MS = 350, MU = 40, KS = 22000, KT = 200000, SLOW = 0.5, V = 8;
  let zs = 0, zu = 0, vs = 0, vu = 0, hits = S.hits, kind = S.shock, off = 0, ang = 0, beat = 0, idle = 99, swings = 0, side = 0, squash = 0.1, lift = 0, spinV = 1, trace = Array(80).fill(0), flat = true;
  const envelope = () => { let m = -9; for (let i = -16; i <= 16; i++) { const d = i / 16 * 1.2; m = Math.max(m, h(d) + Math.sqrt(R * R - d * d) - R); } return m; };
  st.start((dt) => {
    if (S.hits !== hits) { hits = S.hits; hole = 5.6; swings = 0; side = 0; idle = 0; trace = Array(80).fill(0); zs = zu = vs = vu = 0; }
    if (S.shock !== kind) { kind = S.shock; idle = 99; hole = -9; swings = 0; trace = Array(80).fill(0); zs = zu = vs = vu = 0; onTick({ swings: 0, moving: false, trace }); }
    off += V * dt; hole -= V * dt; idle += dt; if (hole < -9) hole = -9;
    const aqua = S.wet && S.mm < 2; lift += ((aqua ? 0.13 : 0) - lift) * Math.min(1, dt * 4); spinV += ((aqua ? 0.3 : 1) - spinV) * Math.min(1, dt * 3); ang -= V * dt / R * spinV;
    const zr = envelope() / U, C = S.shock === 'worn' ? 190 : 2300, n = 40, q = dt * SLOW / n;
    for (let i = 0; i < n; i++) { const f = KS * (zu - zs) + C * (vu - vs), t = Math.max(-(MS + MU) * 9.81, KT * (zr - zu)); vs += f / MS * q; vu += (t - f) / MU * q; zs += vs * q; zu += vu * q; }
    if (idle < 14 && Math.abs(zs) > 0.007 && Math.sign(zs) !== side) { side = Math.sign(zs); swings += 0.5; }

    squash += (0.1 * (2.3 / S.bar) ** 1.5 - squash) * Math.min(1, dt * 6);
    const yw = YG + R - squash + zu * U + lift, yb = zs * U, wy = yw - (YG + R - 0.1);
    // rruga dhe uji
    for (let i = 0; i <= NX; i++) { const x = X0 + (X1 - X0) * i / NX, y = YG + h(x); rp[i * 12 + 1] = rp[i * 12 + 4] = rp[i * 12 + 7] = y; wp[i * 6 + 1] = wp[i * 6 + 4] = YG + 0.05 + (aqua ? 0.09 * smooth(1 - Math.abs(x - 0.9) / 1.3) : 0); }
    rg.attributes.position.needsUpdate = true; if (Math.abs(hole) < 6.5) rg.computeVertexNormals(); water.visible = S.wet; wg.attributes.position.needsUpdate = S.wet;
    marks.forEach((m, i) => { const w = X1 - X0; const x = X1 - (((off + i * w / 5) % w) + w) % w; m.position.set(x, YG + h(x) + 0.012, 0.1); m.visible = Math.abs(x) < 3.75; });
    // goma shtypet aty ku prek rrugën
    wheel.position.y = yw; spin.rotation.z = ang; const tp = tg.attributes.position.array, tread = 0.02 + 0.1 * S.mm / 8;
    for (let i = 0; i < t0.length; i += 3) { const x = t0[i], y = t0[i + 1], z = t0[i + 2], g = YG + h(x) + lift - yw + tread * 0.8; tp[i + 1] = Math.max(y, g); const low = Math.max(0, -y / R - 0.55) * 2.2, r = Math.hypot(x, y); tp[i + 2] = z * (1 + low * squash * (r > 1.05 && r < 1.56 ? 1.1 : 0)); }
    tg.attributes.position.needsUpdate = true;
    for (let i = 0; i < NB; i++) for (let k = 0; k < 5; k++) { const a = ang + (i + (k % 2) * 0.5) / NB * P * 2, r = 1.575 + tread / 2, x = r * Math.cos(a), y = r * Math.sin(a), g = YG + h(x) + lift - yw + tread / 2, on = y < g; o3.position.set(x, on ? g : y, RIBS[k]); o3.rotation.set(0, 0, on ? 0 : a - P / 2); o3.scale.set(1, tread, 1); o3.updateMatrix(); blocks.setMatrixAt(i * 5 + k, o3.matrix); }
    blocks.instanceMatrix.needsUpdate = true;
    // varja
    const HY = YG + R - 0.1; hub.position.y = HY + wy; body.position.y = yb; leak.visible = S.shock === 'worn';
    const s1 = HY + wy + 1.67, s2 = yb + TOP - 0.22, L = s2 - s1; for (let i = 0; i <= 220; i++) for (let j = 0; j < RS; j++) { const k = (i * RS + j) * 3 + 1; sp.array[k] = s1 + 0.05 + mid[i] * (L - 0.08) + (s0[k] - mid[i]); } sp.needsUpdate = true;
    const J = [0, HY + wy - 0.62, 0.05]; armA(J, [0.75, yb - 0.62, 1.4]); armB(J, [-0.75, yb - 0.62, 1.4]); tie([-0.62, HY + wy - 0.1, 0.08], [-0.95, yb - 0.1, 1.75]);
    const e = (wy + yb) / 2 - 0.3; stabL([0.3, HY + wy + 0.75, 0.1], [0.95, e, 0.35]); stabA([0.95, e, 0.35], [1.35, yb - 0.4, 1.3]); stabB([1.35, yb - 0.4, 1.3], [1.35, yb - 0.4, 1.95]);
    // uji që del nga goma
    spray.forEach((p) => {
      if (p.t >= 1 && S.wet && Math.random() < dt * 14) { p.t = 0; const front = aqua && Math.random() < 0.6; p.m.position.set(front ? 1.0 : -0.75, YG + 0.1, WZ + (Math.random() - 0.5) * 1.1); p.v = front ? [1.2 + Math.random(), 0.8 + Math.random(), (Math.random() - 0.5) * 2.6] : [-2.4 - Math.random() * 1.5, 1.4 + Math.random() * 1.9, (Math.random() - 0.5) * 1.2]; }
      if (p.t < 1) { p.t += dt * 1.5; p.v[1] -= 4.5 * dt; p.m.position.x += p.v[0] * dt; p.m.position.y += p.v[1] * dt; p.m.position.z += p.v[2] * dt; if (p.m.position.y < YG) p.t = 1; } p.m.visible = p.t < 1;
    });
    beat += dt; if (beat > 0.1) { beat = 0; if (idle < 8.1) trace = [...trace.slice(1), zs]; const moving = idle < 14 && (hole > -1.5 || Math.abs(zs) > 0.007 || Math.abs(vs) > 0.06); if (idle < 8.1 || !flat || moving) { flat = !moving && idle >= 8.1; onTick({ swings: Math.ceil(swings), moving, trace }); } }
    S.dirty = true;
  });
  return { paint: st.paint, dolly: st.dolly, dispose: st.dispose };
}
