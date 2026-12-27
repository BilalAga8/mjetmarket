import { flowMaker } from './flows.js';

/**
 * Karburanti, turboja dhe shkarkimi mbi motorin 3D. Thirret nga createEngine si `extend`.
 * S.gas: 0-1, S.fault: 'none' | 'filter' | 'hose', S.show: 'both' | 'fuel' | 'air'.
 * @param {any} ctx
 */
export function addFuel({ THREE, S, M, root, add, group, steel, dark, cut, X }) {
  // Motori bëhet i tejdukshëm që të duken tubat prapa tij
  [M.block, M.head, cut].forEach((m) => { m.transparent = true; m.opacity = 0.2; m.depthWrite = false; }); cut.color.set('#64748b');
  M.fueltank = new THREE.MeshStandardMaterial({ color: '#94a3b8', transparent: true, opacity: 0.3, roughness: 0.4, depthWrite: false });
  M.fuelfilter = steel('#d97706', 0.45, 0.3); M.hpump = steel('#c9a24a', 0.35); M.rail = steel('#e8edf3', 0.2); M.airfilter = steel('#3f4b5c', 0.7, 0.2);
  M.turbo = steel('#aeb8c4', 0.35); M.intercooler = steel('#93a4b8', 0.5, 0.6); M.egr = steel('#7fa3c7', 0.35); M.dpf = steel('#b9a58a', 0.35);
  root.traverse((/** @type {any} */ o) => { if (o.userData.part === 'injector' && Math.abs(o.position.y - 3.72) < 0.01) { o.material = M.rail; o.userData.part = 'rail'; } });

  const v = (/** @type {number[]} */ p) => new THREE.Vector3(p[0], p[1], p[2]);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const cylY = (r, h, s = 36, r2 = r) => new THREE.CylinderGeometry(r, r2, h, s);
  const cylZ = (r, h, s = 36, r2 = r) => cylY(r, h, s, r2).rotateX(Math.PI / 2);
  const cylXx = (r, h, s = 36, r2 = r) => cylY(r, h, s, r2).rotateZ(Math.PI / 2);
  const pipeM = (color, opacity) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const airM = pipeM('#7dd3fc', 0.17), exM = pipeM('#fdba74', 0.17), fuelM = pipeM('#fde047', 0.28);
  const pipe = (pts, r, m) => { const o = add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v), false, 'catmullrom', 0.3), 70, r, 16), m, null); o.renderOrder = 4; return o; };

  /* ---------- Karburanti ---------- */
  const TK = [-0.5, -1.95, 0.1], FF = [-2.1, -0.75, 1.05], HP = [-2.05, 1.25, 0.95];
  add(root, box(2.7, 0.6, 1.4), M.fueltank, 'tank', ...TK).renderOrder = 5;
  add(root, box(2.62, 0.36, 1.32), new THREE.MeshStandardMaterial({ color: '#e0a100', transparent: true, opacity: 0.8, roughness: 0.1, depthWrite: false }), 'tank', TK[0], TK[1] - 0.1, TK[2]);
  add(root, cylY(0.13, 0.44), dark, 'tank', -1.25, TK[1], 0.35); add(root, cylY(0.16, 0.05), steel('#94a3b8', 0.4), 'tank', -1.25, TK[1] + 0.32, 0.35);
  add(root, cylY(0.19, 0.46), M.fuelfilter, 'fuelfilter', ...FF); add(root, cylY(0.14, 0.1), dark, 'fuelfilter', FF[0], FF[1] + 0.27, FF[2]);
  add(root, cylZ(0.25, 0.26), M.hpump, 'hpump', ...HP); add(root, cylZ(0.12, 0.42), dark, 'hpump', ...HP); [0, 2.1, 4.2].forEach((a) => { const g = group(root); g.position.set(HP[0], HP[1], HP[2]); g.rotation.z = a; add(g, cylY(0.075, 0.2), M.hpump, 'hpump', 0, 0.28); });
  const LP = [[-1.25, -1.62, 0.35, 0], [-1.7, -1.35, 0.8, 0], [FF[0], -1.05, 1.05, 0], [FF[0], -0.4, 1.05, 0], [-2.2, 0.4, 1.05, 0], [...HP, 0.2]];
  const HL = [[...HP, 1], [-2.12, 2.3, 1.05, 1], [-2.05, 3.4, 1.0, 1], [-1.8, 3.72, 0.86, 1]];
  const RT = [[1.85, 3.72, 0.86, 0.1], [2.25, 3.2, 1.0, 0], [2.3, 1.2, 1.1, 0], [2.2, -1.1, 1.0, 0], [0.9, -1.62, 0.5, 0], [0.5, -1.95, 0.3, 0]];
  pipe(LP, 0.05, fuelM); pipe(HL, 0.045, fuelM); pipe(RT, 0.04, fuelM);

  /* ---------- Ajri dhe turboja ---------- */
  const T = [4.1, 2.25];
  add(root, box(1.0, 0.5, 0.95), M.airfilter, 'airfilter', 4.35, 3.75, 0.1); for (let i = 0; i < 7; i++) add(root, box(0.05, 0.36, 0.02), dark, 'airfilter', 4.0 + i * 0.115, 3.75, 0.585);
  add(root, cylXx(0.17, 0.4), dark, 'airfilter', 5.0, 3.78, 0.1);
  const volute = (z, dir) => {
    for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + i / 25 * Math.PI * 1.85, r = 0.1 + 0.1 * i / 25, m = add(root, new THREE.TorusGeometry(0.44, r, 14, 10, Math.PI * 1.85 / 25 + 0.03), M.turbo, 'turbo', T[0], T[1], z); m.rotation.z = a * dir; if (dir < 0) m.rotation.x = Math.PI; }
    add(root, new THREE.RingGeometry(0.33, 0.45, 48), M.turbo, 'turbo', T[0], T[1], z + 0.09).material.side = THREE.DoubleSide;
    add(root, cylZ(0.42, 0.03, 44), dark, 'turbo', T[0], T[1], z - 0.1);
  };
  volute(0.42, 1); volute(-0.5, 1);
  add(root, cylZ(0.17, 0.72), M.turbo, 'turbo', T[0], T[1], -0.04); add(root, cylZ(0.24, 0.12), dark, 'turbo', T[0], T[1], -0.04);
  const wheel = (z, m) => { const g = group(root); g.position.set(T[0], T[1], z); add(g, cylZ(0.05, 0.3, 20, 0.12), m, 'turbo'); for (let i = 0; i < 11; i++) { const b = group(g); b.rotation.z = i * Math.PI * 2 / 11; const f = add(b, box(0.018, 0.25, 0.17), m, 'turbo', 0, 0.18); f.rotation.y = 0.55; } return g; };
  const bladeA = steel('#e8f4ff', 0.2), bladeB = steel('#f59e5b', 0.35), wA = wheel(0.52, bladeA), wB = wheel(-0.5, bladeB);
  add(root, box(1.45, 0.78, 0.16), M.intercooler, 'intercooler', 4.15, 0.3, 0.75); for (let i = 0; i < 11; i++) add(root, box(1.4, 0.016, 0.19), dark, 'intercooler', 4.15, -0.03 + i * 0.066, 0.75);
  [-0.8, 0.8].forEach((d) => add(root, box(0.17, 0.84, 0.24), dark, 'intercooler', 4.15 + d, 0.3, 0.75));
  const IN = [[5.7, 3.78, 0.1, 0], [4.35, 3.75, 0.1, 0], [4.25, 3.4, 0.75, 0], [T[0], 2.75, 1.25, 0], [T[0], T[1], 1.05, 0], [T[0], T[1], 0.6, 0.2]];
  const CH = [[T[0] + 0.5, T[1], 0.42, 1], [4.95, 1.75, 0.55, 1], [5.1, 0.9, 0.72, 1], [4.95, 0.35, 0.75, 1], [4.15, 0.3, 0.75, 0.5], [3.35, 0.3, 0.75, 0.1], [3.05, 0.9, 0.35, 0.1], [2.98, 2.1, -0.55, 0.1], [2.7, 3.1, -0.95, 0.1]];
  pipe(IN.slice(1), 0.17, airM); pipe(CH, 0.15, airM); pipe([[2.7, 3.1, -0.95], [1, 3.1, -0.95], [-1.75, 3.1, -0.95]], 0.17, airM);
  X.forEach((x) => pipe([[x - 0.2, 3.1, -0.95], [x - 0.2, 2.8, -0.85], [x - 0.2, 2.58, -0.5]], 0.1, airM));

  /* ---------- Shkarkimi ---------- */
  const EX = [[2.6, 2.42, -1.3, 1], [3.4, 2.4, -1.15, 1], [3.75, 2.3, -0.6, 1], [T[0], T[1], -0.5, 0.9]];
  const OUT = [[T[0], T[1], -0.6, 0.7], [T[0], T[1], -1.15, 0.6], [3.95, 1.2, -1.25, 0.5], [3.5, -0.4, -1.0, 0.45], [3.25, -1.15, -0.4, 0.4], [3.5, -1.3, 0.1, 0.4], [4.9, -1.3, 0.1, 0.1], [5.8, -1.3, 0.1, 0]];
  pipe([[-1.35, 2.42, -1.3], [1, 2.42, -1.3], [2.6, 2.42, -1.3]], 0.14, exM); pipe(EX, 0.14, exM); pipe(OUT, 0.14, exM);
  X.forEach((x) => pipe([[x + 0.2, 2.58, -0.5], [x + 0.2, 2.55, -1.0], [x + 0.2, 2.42, -1.3]], 0.09, exM));
  add(root, cylXx(0.36, 0.95, 44), M.dpf, 'dpf', 4.3, -1.3, 0.1); add(root, cylXx(0.36, 0.22, 44, 0.16), M.dpf, 'dpf', 3.72, -1.3, 0.1); add(root, cylXx(0.16, 0.22, 44, 0.36), M.dpf, 'dpf', 4.88, -1.3, 0.1); [-0.42, 0, 0.42].forEach((d) => add(root, cylXx(0.375, 0.04, 44), dark, 'dpf', 4.3 + d, -1.3, 0.1));
  add(root, cylY(0.15, 0.4), M.egr, 'egr', 2.3, 2.77, -1.15); add(root, cylY(0.1, 0.2), dark, 'egr', 2.3, 3.4, -1.05);

  /* ---------- Rrjedhat ---------- */
  const make = flowMaker(THREE, root), fuel = [], air = [], ex = [];
  const low = make(LP, 0.16, 0.042), high = make(HL, 0.1, 0.034), back = make(RT, 0.3, 0.03);
  X.forEach((x) => fuel.push(make([[-1.8, 3.72, 0.86, 1], [x, 3.72, 0.86, 1], [x, 3.5, 0.52, 1], [x, 2.36, 0.01, 1]], 0.13, 0.034)));
  const suck = make(IN, 0.13, 0.05), push = make(CH, 0.1, 0.05), leak = make([[3.05, 0.9, 0.35, 0.1], [2.8, 1.25, 0.9, 0.1], [2.95, 1.7, 1.5, 0.1]], 0.1, 0.05);
  X.forEach((x) => { air.push(make([[2.7, 3.1, -0.95, 0.1], [x - 0.2, 3.1, -0.95, 0.1], [x - 0.2, 2.62, -0.55, 0.1], [x - 0.2, 2.5, -0.05, 0.1], [x - 0.12, 2.0, 0, 0.1]], 0.16, 0.045)); ex.push(make([[x + 0.12, 2.0, 0, 1], [x + 0.2, 2.5, -0.05, 1], [x + 0.2, 2.6, -0.7, 1], [x + 0.2, 2.42, -1.3, 1], [2.6, 2.42, -1.3, 1]], 0.17, 0.045)); });
  const gasA = make(EX, 0.12, 0.05), gasB = make(OUT, 0.13, 0.05), egrF = make([[2.3, 2.42, -1.3, 0.8], [2.3, 2.8, -1.15, 0.6], [2.3, 3.1, -0.95, 0.3], [1.6, 3.1, -0.95, 0.2]], 0.14, 0.04);
  const smoke = Array.from({ length: 16 }, (_, i) => { const m = add(root, new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshBasicMaterial({ color: '#5b6472', transparent: true, opacity: 0, depthWrite: false }), null); m.renderOrder = 8; return { m, t: i / 16, y: Math.random() - 0.5 }; });

  const yel = new THREE.Color('#fde047'), hiP = new THREE.Color('#ff7a1a'), cool = new THREE.Color('#5cc8ff'), warm = new THREE.Color('#c084fc'), hot = new THREE.Color('#ff5a2e'), grey = new THREE.Color('#a8a29e');
  const fuelC = (c, h) => c.copy(yel).lerp(hiP, h), airC = (c, h) => c.copy(cool).lerp(warm, h), exC = (c, h) => c.copy(grey).lerp(hot, h);
  let gas = S.gas, boost = 0;
  return (/** @type {number} */ dt) => {
    gas += (S.gas - gas) * Math.min(1, dt * 3);
    const pinch = S.fault === 'filter' ? 0.35 : 1, torn = S.fault === 'hose';
    const power = gas * (S.fault === 'none' ? 1 : 0.45);
    S.speed = 60 + power * 420;
    boost += (power ** 1.4 * (torn ? 0.25 : 1) - boost) * Math.min(1, dt * 1.6);   // turboja vonon pak pas gazit
    if (S.play) {
      const a = dt * (0.5 + power * 2.4), f = dt * (0.35 + gas * 1.3) * pinch;
      low.move(f); high.move(f * 1.4); back.move(f * 0.8); fuel.forEach((x) => x.move(f * 1.3));
      suck.move(a); push.move(a * 1.1); leak.move(a * 1.6); air.forEach((x) => x.move(a)); ex.forEach((x) => x.move(a * 1.1)); gasA.move(a * 1.3); gasB.move(a * 1.1); egrF.move(a * 0.7);
      const w = dt * (3 + boost * 30); wA.rotation.z -= w; wB.rotation.z -= w;
      smoke.forEach((q) => { q.t = (q.t + dt * 0.5) % 1; });
      S.dirty = true;
    }
    const F = S.show === 'air' ? 0 : 1, A = S.show === 'fuel' ? 0 : 1, sz = 0.8 + boost * 0.35;
    low.draw(F * (0.45 + 0.55 * pinch), fuelC); high.draw(F * (0.4 + 0.6 * pinch), fuelC); back.draw(F * 0.8 * pinch, fuelC); fuel.forEach((x) => x.draw(F * (0.4 + 0.6 * pinch), fuelC));
    suck.draw(A * 0.95, airC); push.draw(A * sz, airC); leak.draw(A * (torn ? 1.1 : 0), airC); air.forEach((x) => x.draw(A * (torn ? 0.5 : sz), airC));
    ex.forEach((x) => x.draw(A, exC)); gasA.draw(A, exC); gasB.draw(A * 0.95, exC); egrF.draw(A * Math.max(0, 1 - gas * 2.2), exC);
    const black = torn ? Math.max(0, gas - 0.25) * 0.75 : 0;
    smoke.forEach((q) => { q.m.position.set(5.65 + q.y * q.t * 0.7, -1.25 + q.t * 2.4, 0.1 + q.y * q.t); q.m.scale.setScalar(0.5 + q.t * 1.7); q.m.material.opacity = black * Math.sin(q.t * Math.PI); });
  };
}
