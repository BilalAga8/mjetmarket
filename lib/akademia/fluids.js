/**
 * Vaji dhe lëngu ftohës mbi motorin 3D. Thirret nga createEngine si `extend`.
 * S.oil: 0-1, S.temp: gradë C, S.show: 'both' | 'oil' | 'water'.
 * @param {any} ctx
 */
export function addFluids({ THREE, S, M, root, add, group, cylX, steel, dark, cut, oil, X }) {
  cut.color.set('#39424f');
  M.oilpump = steel('#c9a24a', 0.35); M.filter = steel('#d97706', 0.45, 0.3); M.dipstick = steel('#facc15', 0.4, 0.2);
  M.waterpump = steel('#7fa3c7', 0.35); M.thermostat = steel('#b9c2ce', 0.3); M.radiator = steel('#8b97a6', 0.5, 0.6); M.fan = steel('#2f3947', 0.6, 0.2);
  M.tank = new THREE.MeshStandardMaterial({ color: '#dbeafe', transparent: true, opacity: 0.38, roughness: 0.2, depthWrite: false });
  const v = (/** @type {number[]} */ p) => new THREE.Vector3(...p);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const cylY = (r, h, s = 32) => new THREE.CylinderGeometry(r, r, h, s);
  const cylZ = (r, h, s = 32) => cylY(r, h, s).rotateX(Math.PI / 2);

  /* ---------- Pjesët ---------- */
  const OP = [1.95, -0.42, 0.66], OF = [2.12, 0.42, 0.78], WP = [-2.0, 0.95, 0.4], TH = [-1.92, 2.78, 0.34], RADX = -4.15;
  add(root, cylZ(0.2, 0.2), M.oilpump, 'oilpump', ...OP); add(root, cylZ(0.09, 0.26), dark, 'oilpump', ...OP);
  add(root, cylY(0.17, 0.42), M.filter, 'filter', ...OF); add(root, cylY(0.12, 0.07), dark, 'filter', OF[0], OF[1] + 0.24, OF[2]); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; add(root, box(0.02, 0.1, 0.02), dark, 'filter', OF[0] + 0.17 * Math.cos(a), OF[1] - 0.15, OF[2] + 0.17 * Math.sin(a)); }
  add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.25, -0.98, 0.42], [-1.25, -0.3, 0.68], [-1.25, 1.55, 0.86]].map(v)), 30, 0.022, 8), M.dipstick, 'dipstick'); add(root, new THREE.TorusGeometry(0.1, 0.024, 10, 28), M.dipstick, 'dipstick', -1.25, 1.66, 0.86);
  add(root, cylZ(0.24, 0.16), M.waterpump, 'waterpump', ...WP); add(root, cylZ(0.13, 0.26), dark, 'waterpump', ...WP); const imp = group(root); imp.position.set(WP[0], WP[1], WP[2] + 0.14); for (let i = 0; i < 6; i++) { const g = group(imp); g.rotation.z = i * Math.PI / 3; add(g, box(0.03, 0.17, 0.04), M.thermostat, 'waterpump', 0, 0.12); }
  add(root, cylZ(0.16, 0.3), M.thermostat, 'thermostat', ...TH); const flap = add(root, cylZ(0.115, 0.03), M.filter, 'thermostat', TH[0], TH[1], TH[2] + 0.17);
  const rad = group(root); rad.position.set(RADX, 1.5, 0);
  add(rad, box(0.16, 1.9, 1.9), M.radiator, 'radiator'); add(rad, box(0.24, 0.24, 2.0), dark, 'radiator', 0, 1.05); add(rad, box(0.24, 0.24, 2.0), dark, 'radiator', 0, -1.05);
  for (let i = 0; i < 26; i++) add(rad, box(0.18, 0.018, 1.86), dark, 'radiator', 0, -0.88 + i * 0.07);
  const fan = group(root); fan.position.set(RADX + 0.4, 1.5, 0);
  add(root, new THREE.TorusGeometry(0.86, 0.04, 10, 56).rotateY(Math.PI / 2), M.fan, 'fan', RADX + 0.4, 1.5, 0); add(fan, cylX(0.15, 0.16), M.fan, 'fan');
  for (let i = 0; i < 7; i++) { const g = group(fan); g.rotation.x = i * Math.PI * 2 / 7; const b = add(g, box(0.03, 0.68, 0.26), M.fan, 'fan', 0, 0.46); b.rotation.y = 0.55; }
  add(root, box(0.5, 0.5, 0.42), M.tank, 'tank', RADX + 0.35, 3.15, -0.35); const lev = add(root, box(0.46, 0.26, 0.38), new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.65, depthWrite: false }), 'tank', RADX + 0.35, 3.05, -0.35); add(root, cylY(0.12, 0.1), dark, 'tank', RADX + 0.35, 3.45, -0.35);
  const hoseM = new THREE.MeshStandardMaterial({ color: '#94a3b8', transparent: true, opacity: 0.22, roughness: 0.4, depthWrite: false, side: THREE.DoubleSide });
  const HT = [TH, [-2.1, 2.84, 0.86], [-3.1, 2.8, 0.98], [-3.8, 2.65, 0.75], [RADX, 2.55, 0.6]], HB = [[RADX, 0.45, 0.6], [-3.7, 0.36, 0.8], [-3.0, 0.42, 0.98], [-2.3, 0.75, 0.92], WP], HS = [TH, [-1.9, 2.3, 0.72], [-1.95, 1.5, 0.74], WP];
  [[HT, 0.13], [HB, 0.13], [HS, 0.07]].forEach(([p, r]) => { const h = add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v)), 50, r, 16), hoseM, null); h.renderOrder = 4; });

  /* ---------- Rrjedhat: vijë me nxehtësi (0 ftohtë, 1 nxehtë) në çdo pikë ---------- */
  const flows = [];
  const N = 420;
  /** @param {number[][]} pts [x, y, z, h] @param {number} gap @param {number} r @param {'oil'|'full'|'short'} kind */
  const flow = (pts, gap, r, kind) => {
    let p = pts;
    for (let k = 0; k < 2; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; q.push(a.map((x, j) => x * 0.8 + b[j] * 0.2), a.map((x, j) => x * 0.2 + b[j] * 0.8)); } q.push(p[p.length - 1]); p = q; }
    const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]));
    const len = L[L.length - 1], tab = []; let s = 0;
    for (let i = 0; i <= N; i++) { const d = len * i / N; while (s < p.length - 2 && L[s + 1] < d) s++; const u = (d - L[s]) / Math.max(1e-6, L[s + 1] - L[s]); tab.push(p[s].map((x, j) => x + (p[s + 1][j] - x) * u)); }
    const n = Math.max(3, Math.round(len / gap));
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), n);
    m.frustumCulled = false; m.renderOrder = 6; root.add(m);
    flows.push({ m, n, len, tab, kind, at: Math.random() });
  };
  const xs = [-2, -1, 0, 1, 2];
  xs.forEach((x, i) => {
    const up = [[...WP, 0], [-2.05, 0.84, 0.1, 0], [x, 0.84, 0.07, 0.05], [x, 2.2, 0.07, 0.7], [x, 2.86, 0.07, 1], [-1.95, 2.86, 0.1, 1], [...TH, 1]];
    const z = -0.76 + i * 0.38;
    flow([...up, ...HT.slice(1).map((p) => [...p, 1]), [RADX, 2.5, z, 1], [RADX, 0.5, z, 0.08], ...HB.map((p) => [...p, 0])], 0.24, 0.042, 'full');
    flow([...up, ...HS.slice(1).map((p) => [...p, 0.9])], 0.24, 0.042, 'short');
  });
  const rise = [[0.4, -0.93, 0.34, 0], [1.6, -0.93, 0.42, 0], [...OP, 0], [...OF, 0]];
  xs.forEach((x) => flow([...rise, [2.0, 0.72, 0.52, 0], [x, 0.72, 0.52, 0], [x, 0.2, 0.3, 0.4], [x, -0.1, 0.22, 0.8], [x, -0.9, 0.24, 0.8]], 0.2, 0.034, 'oil'));
  X.forEach((x) => flow([...rise, [2.28, 1.4, 0.56, 0], [2.26, 3.1, 0.34, 0], [x, 3.24, 0.3, 0.3], [x - 0.3, 3.02, 0.28, 0.8], [-2.2, 3.0, 0.3, 0.8], [-2.22, 0.4, 0.42, 0.8], [-1.9, -0.9, 0.3, 0.8]], 0.26, 0.034, 'oil'));

  /* avulli kur motori nxehet tej mase */
  const steam = Array.from({ length: 14 }, (_, i) => { const m = add(root, new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: '#e5e7eb', transparent: true, opacity: 0, depthWrite: false }), null); m.renderOrder = 8; return { m, t: i / 14, z: Math.random() - 0.5 }; });

  const cold = new THREE.Color('#38a8ff'), hot = new THREE.Color('#ff4a2e'), oilA = new THREE.Color('#ffc233'), oilB = new THREE.Color('#e08600'), glow = new THREE.Color('#ff3b14'), c = new THREE.Color(), o3 = new THREE.Object3D();
  const clamp = (x) => Math.max(0, Math.min(1, x));
  let drain = 1, spin = 0;
  return (/** @type {number} */ dt) => {
    drain += (S.oil - drain) * Math.min(1, dt * 6);
    const open = clamp((S.temp - 84) / 8), warm = clamp((S.temp - 35) / 60), over = clamp((S.temp - 104) / 14), dry = clamp((0.34 - drain) / 0.24), press = clamp((drain - 0.1) / 0.25);
    if (S.play) {
      const pace = 0.35 + S.speed / 130;
      flows.forEach((f) => { f.at = (f.at + dt * pace * (f.kind === 'oil' ? 0.95 * press : 1.25) / f.len) % 1; });
      imp.rotation.z -= dt * pace * 5;
      spin += ((S.temp >= 100 ? 11 : 0) - spin) * Math.min(1, dt * 1.5); fan.rotation.x += dt * spin;
      steam.forEach((q) => { q.t = (q.t + dt * 0.45) % 1; });
      S.dirty = true;
    }
    flows.forEach((f) => {
      const water = f.kind !== 'oil', on = water ? S.show !== 'oil' : S.show !== 'water';
      const size = !on ? 0 : f.kind === 'full' ? open : f.kind === 'short' ? 1 - open * 0.75 : press;
      f.m.visible = size > 0.02; if (!f.m.visible) return;
      for (let i = 0; i < f.n; i++) {
        const u = (f.at + i / f.n) % 1, p = f.tab[Math.floor(u * N)], q = f.tab[Math.min(N, Math.floor(u * N) + 1)], w = u * N % 1;
        o3.position.set(p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w, p[2] + (q[2] - p[2]) * w); o3.scale.setScalar(size); o3.updateMatrix(); f.m.setMatrixAt(i, o3.matrix);
        f.m.setColorAt(i, water ? c.copy(cold).lerp(hot, clamp(p[3] * warm + over * 0.75)) : c.copy(oilA).lerp(oilB, p[3]));
      }
      f.m.instanceMatrix.needsUpdate = true; if (f.m.instanceColor) f.m.instanceColor.needsUpdate = true;
    });
    oil.scale.y = Math.max(0.02, drain); oil.position.y = -1.02 + 0.15 * oil.scale.y;
    flap.position.z = TH[2] + 0.17 + open * 0.12; lev.scale.y = 1 + over * 0.6; lev.position.y = 2.92 + 0.13 * lev.scale.y; lev.material.color.copy(cold).lerp(hot, over);
    cut.emissive.copy(glow); cut.emissiveIntensity = over * 0.75;
    ['crank', 'cam', 'piston'].forEach((k) => { if (S.part !== k) { M[k].emissive.copy(glow); M[k].emissiveIntensity = dry * 0.8; } });
    steam.forEach((q) => { q.m.position.set(RADX + 0.35 + q.z * 0.5 * q.t, 3.5 + q.t * 1.3, -0.35 + q.z * q.t); q.m.scale.setScalar(0.5 + q.t * 1.8); q.m.material.opacity = S.temp >= 115 ? 0.34 * Math.sin(q.t * Math.PI) : 0; });
  };
}
