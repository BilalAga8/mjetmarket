import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/**
 * Sedan 3D me trup që bëhet i tejdukshëm. Përpara është +x, lart +y, njësia afërsisht 1 metër.
 * @param {HTMLElement} view
 * @param {{ play: boolean, inside: boolean, steer: number, part: string, dirty: boolean, color?: string, mark?: string, marks?: Record<string, string> }} S
 * @param {{ onPart: (part: string) => void, onMark?: (key: string) => void, points?: Record<string, { at: number[] }> }} hooks
 */
export function createCar(view, S, { onPart, onMark, points }) {
  const gl = new THREE.WebGLRenderer({ antialias: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  view.prepend(gl.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#111827');
  const pm = new THREE.PMREMGenerator(gl);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(4, 7, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#9ec5ff', 1.2); rim.position.set(-6, 3, -6); scene.add(rim);

  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 80);
  const orb = new OrbitControls(cam, gl.domElement);
  orb.enablePan = false; orb.enableDamping = true; orb.minPolarAngle = 0.35; orb.maxPolarAngle = 2.35;
  gl.domElement.style.touchAction = 'pan-y';
  /** @param {Event} e */
  const noWheel = (e) => e.stopPropagation();
  view.addEventListener('wheel', noWheel, { capture: true, passive: true });
  orb.addEventListener('change', () => { S.dirty = true; });

  /** @param {string} color @param {number} rough @param {number} metal */
  const mat = (color, rough = 0.4, metal = 0.8) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const M = {
    engine: mat('#a9b2be', 0.38), gearbox: mat('#7f8a99', 0.45), shafts: mat('#cfd5dd', 0.3), battery: mat('#1f2733', 0.6, 0.1),
    radiator: mat('#97a3b2', 0.55, 0.6), brakes: mat('#d5dae1', 0.28), suspension: mat('#e0b23c', 0.4, 0.5), tyres: mat('#1b2028', 0.85, 0),
    steering: mat('#5d6878', 0.5, 0.4), exhaust: mat('#b9a58a', 0.35), tank: mat('#4a5568', 0.6, 0.2),
    body: new THREE.MeshPhysicalMaterial({ color: '#2f66b3', roughness: 0.32, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 }),
  };
  const chrome = mat('#d5dae1', 0.28), caliper = mat('#b3261e', 0.5, 0.2), dark = mat('#242b36', 0.6, 0.4), rimMat = mat('#c4cbd5', 0.3), red = mat('#b3261e', 0.5, 0.2), seat = mat('#46505f', 0.85, 0);
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0d1622', roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  const trim = mat('#10151d', 0.6, 0.2);
  const lamp = new THREE.MeshStandardMaterial({ color: '#f4f8ff', emissive: '#dfeaff', emissiveIntensity: 0.55, roughness: 0.15 });
  const tail = new THREE.MeshStandardMaterial({ color: '#c81e1e', emissive: '#a30d0d', emissiveIntensity: 0.6, roughness: 0.25 });
  const shell = [M.body, glass, trim, lamp, tail];

  const root = new THREE.Group(); scene.add(root);
  /** @type {THREE.Object3D[]} */ const picks = [];
  /** @type {THREE.Mesh[]} */ const shellMeshes = [];
  /** @param {THREE.Object3D} parent @param {THREE.BufferGeometry} geo @param {THREE.Material} m @param {string|null} part */
  const add = (parent, geo, m, part, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.userData.part = part; parent.add(o); if (part) picks.push(o); return o;
  };
  /** @param {THREE.Object3D} parent */
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const box = (x, y, z, r = 0.02) => new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2.1, y / 2.1, z / 2.1));
  const cylZ = (r, len, seg = 32, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateX(Math.PI / 2);
  const cylX = (r, len, seg = 32) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2);
  /** @param {number[][]} pts */
  const tube = (pts, r, seg = 60) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.15), seg, r, 12);

  const AX = 1.36, RX = -1.36, WR = 0.33, TRACK = 0.77;

  /* ---------- Trupi: sipërfaqe e lëmuar nga prerjet tërthore ---------- */
  /** @param {number[][]} k */
  const curve = (k) => (/** @type {number} */ x) => {
    if (x <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (x <= k[i][0]) { const u = (x - k[i - 1][0]) / (k[i][0] - k[i - 1][0]), s = u * u * (3 - 2 * u); return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * s; }
    return k[k.length - 1][1];
  };
  const LEN = 2.28;
  const topY = curve([[-2.3, 0.94], [-1.75, 1.03], [-1.2, 1.01], [0.2, 0.95], [1.0, 0.95], [1.7, 0.85], [2.3, 0.7]]);
  const botY = curve([[-2.3, 0.36], [-1.8, 0.24], [1.8, 0.2], [2.3, 0.26]]);
  const halfW = curve([[-2.3, 0.8], [-1.5, 0.87], [0, 0.89], [1.5, 0.87], [2.3, 0.78]]);
  const pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  // t: 0 = ana e djathtë (+z), pi/2 = lart, pi = ana e majtë, 3pi/2 = poshtë
  const lower = (x, t, off) => {
    const u = Math.max(0, (Math.abs(x) - 1.86) / (LEN - 1.86)), f = Math.max(0, 1 - u ** 3.2) ** 0.42;
    const a = topY(x), b = botY(x), mid = (a + b) / 2 + 0.02, hh = (a - b) / 2 * (0.55 + 0.45 * f), hw = halfW(x) * f;
    const c = Math.cos(t), s = Math.sin(t), y = pw(s, 0.36);
    const tuck = 1 - 0.07 * Math.max(0, -y) - 0.05 * Math.max(0, y) ** 3;
    return [x + off * Math.sign(x) * u, mid + (hh + off) * y, (hw + off) * pw(c, 0.36) * tuck];
  };
  const roofY = curve([[-1.62, 0.99], [-0.78, 1.38], [-0.15, 1.44], [0.22, 1.41], [1.02, 0.94]]);
  const cabin = (x, t, off) => {
    const b = 0.9, h = roofY(x) - b, c = Math.cos(t), s = Math.max(0, Math.sin(t)), v = s ** 0.55;
    const hw = 0.8 - 0.05 * Math.abs(x + 0.2);
    return [x, b + (h + off) * v, (hw * (1 - 0.27 * v * Math.min(1, h / 0.45)) + off) * pw(c, 0.42)];
  };
  /** Copë sipërfaqeje: x nga x0 te x1, këndi nga t0 te t1. */
  const patch = (fn, x0, x1, t0, t1, off, nx, nt) => {
    const pos = [], idx = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nt; j++) pos.push(...fn(x0 + (x1 - x0) * i / nx, t0 + (t1 - t0) * j / nt, off));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nt; j++) { const a = i * (nt + 1) + j, b = a + nt + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const car = group(root);
  const bodyG = group(car);
  const put = (g, m, order = 5) => { const o = add(bodyG, g, m, 'body'); o.renderOrder = order; shellMeshes.push(o); return o; };
  shell.forEach((m) => { m.side = THREE.DoubleSide; m.transparent = true; });
  // Harqet e rrotave: fragmentet pranë boshtit të rrotës nuk vizatohen
  const arch = (m) => {
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>\nif (abs(vP.z) > 0.45 && vP.y < 0.8 && min(length(vP.xy - vec2(${AX}, ${WR})), length(vP.xy - vec2(${RX}, ${WR}))) < 0.395) discard;`);
    };
  };
  arch(M.body); arch(trim);
  const P = Math.PI;
  put(patch(lower, -LEN, LEN, 0, 2 * P, 0, 150, 96), M.body);
  put(patch(cabin, -1.6, 1.0, 0, P, 0, 90, 60), glass);
  put(patch(cabin, -0.86, 0.3, 0.72, P - 0.72, 0.008, 40, 40), M.body, 6);                    // çatia
  [[0.5, 0.78], [P - 0.78, P - 0.5]].forEach(([a, b]) => { put(patch(cabin, 0.28, 0.98, a, b, 0.008, 30, 8), M.body, 6); put(patch(cabin, -1.56, -0.84, a - 0.03, b + 0.03, 0.008, 30, 8), M.body, 6); });
  [[0, 0.75], [P - 0.75, P]].forEach(([a, b]) => { put(patch(cabin, -0.3, -0.2, a, b, 0.009, 4, 20), trim, 6); put(patch(cabin, -1.3, -1.12, a, b, 0.009, 6, 20), M.body, 6); });
  // vijat e dyerve, pragu, dritat, grila
  [[-0.32, 0.2], [P - 0.2, P + 0.32]].forEach(([a, b]) => [0.88, -0.25, -1.05].forEach((x) => put(patch(lower, x - 0.006, x + 0.006, a, b, 0.004, 1, 30), trim, 6)));
  [[-0.5, -0.33], [P + 0.33, P + 0.5]].forEach(([a, b]) => put(patch(lower, -0.98, 0.98, a, b, 0.006, 40, 6), trim, 6));
  [[0.03, 0.42], [P - 0.42, P - 0.03]].forEach(([a, b]) => { put(patch(lower, 1.98, 2.2, a, b, 0.008, 18, 14), lamp, 6); put(patch(lower, -2.24, -2.0, a, b, 0.008, 18, 14), tail, 6); });
  // grila ndjek lakimin e hundës
  const nose = (/** @type {number} */ z) => 1.86 + 0.42 * (1 - (Math.abs(z) / 0.79) ** 2.38) ** 0.3125;
  put(patch((z, y) => [nose(z) + 0.007, y, z], 0.52, -0.52, 0.36, 0.5, 0, 40, 4), trim, 6);
  put(box(0.02, 0.1, 0.42), lamp, 7).position.set(-2.274, 0.62, 0);
  [-1, 1].forEach((s) => { [0.02, -0.92].forEach((x) => { put(box(0.17, 0.025, 0.03, 0.01), trim, 7).position.set(x, 0.8, s * 0.885); }); const mir = put(new THREE.SphereGeometry(0.09, 20, 14).scale(0.75, 0.75, 1.15), M.body, 7); mir.position.set(0.72, 1.0, s * 0.92); });

  /* ---------- Rrotat, frenat, amortizatorët ---------- */
  const tyreGeo = new THREE.LatheGeometry([[0.215, -0.1], [0.27, -0.112], [0.315, -0.1], [WR, -0.07], [WR, 0.07], [0.315, 0.1], [0.27, 0.112], [0.215, 0.1]].map((p) => new THREE.Vector2(...p)), 56).rotateX(P / 2);
  class Coil extends THREE.Curve { getPoint(t, o = new THREE.Vector3()) { const a = t * P * 11; return o.set(0.062 * Math.cos(a), t * 0.28, 0.062 * Math.sin(a)); } }
  const coil = new THREE.TubeGeometry(new Coil(), 110, 0.011, 7);
  /** @type {{ spin: THREE.Group, knuckle: THREE.Group, front: boolean }[]} */ const wheels = [];
  [[AX, 1], [AX, -1], [RX, 1], [RX, -1]].forEach(([x, s]) => {
    const front = x > 0, knuckle = group(car, x, WR, s * TRACK), spin = group(knuckle);
    add(spin, tyreGeo, M.tyres, 'tyres');
    add(spin, new THREE.CylinderGeometry(0.217, 0.217, 0.17, 44, 1, true).rotateX(P / 2), rimMat, 'tyres').material.side = THREE.DoubleSide;
    add(spin, cylZ(0.05, 0.04, 24), rimMat, 'tyres', 0, 0, s * 0.075);
    for (let i = 0; i < 5; i++) { const a = i * P * 0.4, g = group(spin); g.rotation.z = a; [-0.022, 0.022].forEach((d) => add(g, box(0.024, 0.19, 0.022, 0.008), rimMat, 'tyres', d, 0.12, s * 0.075)); }
    add(spin, cylZ(front ? 0.165 : 0.145, 0.022, 48), M.brakes, 'brakes', 0, 0, -s * 0.045);
    add(spin, cylZ(0.075, 0.07, 32), dark, 'brakes', 0, 0, -s * 0.03);
    const cal = add(knuckle, new THREE.TorusGeometry(0.14, 0.036, 10, 18, 1.0).scale(1, 1, 1.35), caliper, 'brakes', 0, 0, -s * 0.045); cal.rotation.z = front ? P - 0.5 : -0.5;
    wheels.push({ spin, knuckle, front });
    const st = group(car, x, WR, s * 0.56); st.rotation.x = -s * 0.1;
    add(st, new THREE.CylinderGeometry(0.028, 0.028, 0.3, 18), dark, 'suspension', 0, 0.1);
    add(st, new THREE.CylinderGeometry(0.013, 0.013, 0.32, 12), chrome, 'suspension', 0, 0.36);
    add(st, coil, M.suspension, 'suspension', 0, 0.18); add(st, new THREE.CylinderGeometry(0.085, 0.085, 0.02, 24), dark, 'suspension', 0, 0.47); add(st, new THREE.CylinderGeometry(0.08, 0.08, 0.015, 24), dark, 'suspension', 0, 0.175);
    add(car, tube([[x - 0.16, 0.24, s * 0.3], [x - 0.02, 0.21, s * 0.62]], 0.018, 8), dark, 'suspension'); add(car, tube([[x + 0.14, 0.24, s * 0.3], [x - 0.02, 0.21, s * 0.62]], 0.018, 8), dark, 'suspension');
  });
  add(car, box(0.09, 0.06, 1.0), dark, 'suspension', RX, 0.26, 0);

  /* ---------- Motori, kambio, gjysmëboshtet ---------- */
  const e = group(car, 1.42, 0, 0.18);
  add(e, box(0.36, 0.3, 0.62), M.engine, 'engine', 0, 0.46); add(e, box(0.3, 0.12, 0.62), M.engine, 'engine', 0, 0.665); add(e, box(0.25, 0.06, 0.58, 0.03), dark, 'engine', 0, 0.75);
  add(e, box(0.3, 0.1, 0.52), dark, 'engine', 0, 0.27);
  for (let i = 0; i < 4; i++) { add(e, new THREE.CylinderGeometry(0.026, 0.026, 0.05, 16), M.engine, 'engine', 0, 0.795, -0.21 + i * 0.14); add(e, tube([[0.13, 0.66, -0.21 + i * 0.14], [0.22, 0.65, -0.21 + i * 0.14], [0.24, 0.56, -0.16 + i * 0.1]], 0.022, 14), M.engine, 'engine'); add(e, box(0.38, 0.018, 0.02, 0.005), M.engine, 'engine', 0, 0.36 + i * 0.065, 0.24); }
  [[0, 0.36, 0.085], [0.1, 0.52, 0.045], [-0.09, 0.6, 0.055]].forEach(([x, y, r]) => add(e, cylZ(r, 0.03), dark, 'engine', x, y, 0.33));
  const gb = group(car, 1.4, 0.4, -0.13);
  add(gb, cylZ(0.17, 0.1, 40, 0.19), M.gearbox, 'gearbox', 0, 0.02, -0.05); add(gb, box(0.3, 0.26, 0.3, 0.05), M.gearbox, 'gearbox', -0.02, 0, -0.23); add(gb, cylZ(0.1, 0.12, 32), M.gearbox, 'gearbox', -0.06, -0.06, -0.28);
  for (let i = 0; i < 4; i++) add(gb, box(0.32, 0.27, 0.012, 0.005), M.gearbox, 'gearbox', -0.02, 0, -0.13 - i * 0.065);
  add(car, tube([[1.3, 0.5, -0.32], [0.9, 0.42, -0.1], [0.45, 0.42, 0]], 0.012, 30), M.gearbox, 'gearbox'); add(car, new THREE.CylinderGeometry(0.011, 0.013, 0.24, 12), M.gearbox, 'gearbox', 0.42, 0.53, 0); add(car, new THREE.SphereGeometry(0.032, 18, 14), dark, 'gearbox', 0.42, 0.66, 0);
  const shafts = [1, -1].map((s) => { const len = s > 0 ? 0.72 : 0.36, g = group(car, AX, WR, s > 0 ? 0.3 : -0.52); add(g, cylZ(0.02, len, 20), M.shafts, 'shafts'); [-1, 1].forEach((k) => add(g, cylZ(k > 0 ? 0.052 : 0.034, 0.09, 6, k > 0 ? 0.034 : 0.052), M.shafts, 'shafts', 0, 0, k * (len / 2 - 0.05))); return g; });

  /* ---------- Bateria, radiatori ---------- */
  const b = group(car, 1.74, 0.62, -0.42);
  add(b, box(0.17, 0.17, 0.25), M.battery, 'battery'); add(b, box(0.172, 0.03, 0.252), mat('#7b8696', 0.6, 0.1), 'battery', 0, 0.075); add(b, new THREE.CylinderGeometry(0.016, 0.018, 0.035, 14), red, 'battery', 0.03, 0.105, 0.08); add(b, new THREE.CylinderGeometry(0.016, 0.018, 0.035, 14), chrome, 'battery', 0.03, 0.105, -0.08);
  const rad = group(car, 1.99, 0.47, 0.03);
  add(rad, box(0.035, 0.34, 0.86), M.radiator, 'radiator'); add(rad, box(0.06, 0.36, 0.05), dark, 'radiator', 0, 0, 0.45); add(rad, box(0.06, 0.36, 0.05), dark, 'radiator', 0, 0, -0.45);
  for (let i = 0; i < 14; i++) add(rad, box(0.045, 0.006, 0.84, 0.002), dark, 'radiator', 0, -0.15 + i * 0.023);
  const fan = group(rad, -0.06, 0, 0.05); add(fan, new THREE.TorusGeometry(0.15, 0.01, 8, 36).rotateY(P / 2), dark, 'radiator'); for (let i = 0; i < 7; i++) { const f = add(group(fan), box(0.008, 0.13, 0.05, 0.003), dark, 'radiator', 0, 0.075); f.parent.rotation.x = i * P * 2 / 7; f.rotation.y = 0.5; }
  add(car, tube([[1.96, 0.62, 0.36], [1.8, 0.72, 0.36], [1.56, 0.68, 0.36]], 0.02, 24), M.radiator, 'radiator');

  /* ---------- Marmita, serbatori ---------- */
  add(car, tube([[1.24, 0.5, 0.14], [1.1, 0.42, 0.12], [1.02, 0.24, 0.1], [0.6, 0.2, 0.08], [-0.3, 0.2, 0.08], [-0.5, 0.2, 0.0], [-1.0, 0.2, -0.05], [-1.25, 0.36, -0.1], [-1.62, 0.34, -0.3], [-1.75, 0.32, -0.35]], 0.024, 140), M.exhaust, 'exhaust');
  add(car, cylX(0.075, 0.26, 36).scale(1, 0.8, 1), M.exhaust, 'exhaust', 0.72, 0.2, 0.085); add(car, new THREE.CapsuleGeometry(0.095, 0.34, 8, 28).rotateX(P / 2).scale(1.3, 0.85, 1), M.exhaust, 'exhaust', -1.87, 0.33, -0.3); add(car, cylX(0.03, 0.3, 20), M.exhaust, 'exhaust', -2.1, 0.29, -0.48);
  add(car, box(0.5, 0.2, 0.98, 0.07), M.tank, 'tank', -0.82, 0.36, 0.02); [-0.25, 0.25].forEach((z) => add(car, box(0.51, 0.205, 0.03, 0.01), dark, 'tank', -0.82, 0.36, z)); add(car, tube([[-1.0, 0.42, -0.4], [-1.3, 0.74, -0.52], [-1.5, 0.82, -0.8]], 0.024, 30), M.tank, 'tank');

  /* ---------- Timoni ---------- */
  const col = group(car, 0.52, 0.9, 0.36); col.rotation.z = 0.38;
  const sw = group(col); add(sw, new THREE.TorusGeometry(0.17, 0.016, 12, 44).rotateY(P / 2), M.steering, 'steering'); [0, 2.1, 4.2].forEach((a) => { const g = group(sw); g.rotation.x = a; add(g, box(0.014, 0.16, 0.03, 0.005), M.steering, 'steering', 0, -0.08); }); add(sw, cylX(0.045, 0.03, 24), M.steering, 'steering');
  add(car, tube([[0.54, 0.9, 0.36], [0.92, 0.72, 0.36], [1.1, 0.34, 0.28]], 0.016, 30), M.steering, 'steering');
  const rack = group(car, 1.12, 0.3, 0); add(rack, cylZ(0.026, 0.72, 20), M.steering, 'steering'); add(rack, cylZ(0.011, 1.3, 12), M.steering, 'steering');

  /* ---------- Dysheme dhe ndenjëse, vetëm për orientim ---------- */
  add(car, box(2.7, 0.03, 1.3), dark, null, -0.35, 0.27, 0).visible = false;
  [[-0.05, 0.34, 0.46], [-0.05, -0.34, 0.46], [-0.86, 0, 1.1]].forEach(([x, z, w]) => { add(car, box(0.48, 0.13, w, 0.05), seat, null, x, 0.55, z); const k = add(car, box(0.13, 0.56, w, 0.06), seat, null, x - 0.27, 0.84, z); k.rotation.z = 0.2; });
  add(car, box(0.22, 0.17, 1.25, 0.06), seat, null, 0.82, 0.84, 0);

  /* hija nën makinë */
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d'); const gr = cx.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(0.6, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.1, 72).rotateX(-P / 2), new THREE.MeshStandardMaterial({ color: '#161f2d', roughness: 1 })); floor.position.y = -0.012; root.add(floor);
  const shTex = new THREE.CanvasTexture(cv); const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.9).rotateX(-P / 2), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false })); shadow.position.y = -0.005; root.add(shadow);

  /* ---------- Pikat me numra (kontrolli para blerjes) ---------- */
  /** @type {THREE.Texture[]} */ const markTex = [];
  const marks = Object.entries(points ?? {}).map(([k, p], i) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 62, 0, P * 2); g.fill(); g.lineWidth = 8; g.strokeStyle = '#111827'; g.beginPath(); g.arc(64, 64, 56, 0, P * 2); g.stroke();
    g.fillStyle = '#111827'; g.font = '800 68px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 64, 69);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; markTex.push(t);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.position.set(p.at[0], p.at[1], p.at[2]); s.renderOrder = 20; s.userData.mark = k; root.add(s); return { k, s };
  });

  /* ---------- Pamja ---------- */
  const target = new THREE.Vector3(0, 0.62, 0);
  let see = 0, fitD = 0;
  const fit = () => {
    const w = view.clientWidth, h = view.clientHeight; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    const t = Math.tan(cam.fov * P / 360); fitD = Math.max(1.3 / t, 2.1 / (t * cam.aspect)) + 0.9;
    orb.minDistance = fitD * 0.3; orb.maxDistance = fitD * 1.5; S.dirty = true; return fitD;
  };
  const d0 = fit(); orb.target.copy(target); cam.position.copy(target).add(new THREE.Vector3().setFromSphericalCoords(d0, 1.24, 0.72)); orb.update();
  const ro = new ResizeObserver(() => { const old = fitD, now = fit(); cam.position.sub(orb.target).multiplyScalar(now / old).add(orb.target); }); ro.observe(view);
  /** @param {number} f */
  const dolly = (f) => { const v = cam.position.clone().sub(orb.target); v.setLength(Math.min(orb.maxDistance, Math.max(orb.minDistance, v.length() * f))); cam.position.copy(v.add(orb.target)); S.dirty = true; };

  const ray = new THREE.Raycaster(); /** @type {number[] | null} */ let down = null;
  gl.domElement.addEventListener('pointerdown', (ev) => { down = [ev.clientX, ev.clientY]; });
  gl.domElement.addEventListener('pointerup', (ev) => {
    if (!down || Math.hypot(ev.clientX - down[0], ev.clientY - down[1]) > 7) return;
    const r = gl.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2), cam);
    const m = ray.intersectObjects(marks.map((x) => x.s), false)[0]; if (m) { onMark?.(m.object.userData.mark); return; }
    if (marks.length) return;
    const hits = ray.intersectObjects(picks, false), hit = (see > 0.5 && hits.find((h) => h.object.userData.part !== 'body')) || hits[0];
    if (hit) onPart(hit.object.userData.part);
  });

  const base = Object.fromEntries(Object.entries(M).map(([k, m]) => [k, m.color.getHex()]));
  const paint = () => {
    if (S.color) base.body = new THREE.Color(S.color).getHex();
    marks.forEach(({ k, s }) => { s.material.color.set({ ok: '#4ade80', fix: '#fbbf24', bad: '#f87171' }[S.marks?.[k] ?? ''] ?? '#ffffff'); s.scale.setScalar(k === S.mark ? 0.4 : 0.31); });
    for (const [k, m] of Object.entries(M)) { const on = k === S.part; m.color.set(on ? '#22c55e' : base[k]); m.emissive.set(on ? '#15803d' : '#000000'); m.emissiveIntensity = k === 'body' ? 0.08 : 0.4; }
    caliper.color.set(S.part === 'brakes' ? '#22c55e' : '#b3261e');
    S.dirty = true;
  };
  paint();

  let turn = 0, st = 0, last = performance.now(), seen = true;
  const io = new IntersectionObserver((x) => { seen = x[0].isIntersecting; last = performance.now(); }); io.observe(view);
  gl.setAnimationLoop((now) => {
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now;
    if (!seen) return;
    if (S.play) { turn -= dt * 5; S.dirty = true; }
    const goal = S.inside ? 1 : 0;
    if (see !== goal) { see += (goal - see) * Math.min(1, dt * 3.5); if (Math.abs(goal - see) < 0.004) see = goal; S.dirty = true; }
    if (st !== S.steer) { st += (S.steer - st) * Math.min(1, dt * 12); if (Math.abs(S.steer - st) < 0.002) st = S.steer; S.dirty = true; }
    orb.update();
    if (!S.dirty) return;
    S.dirty = false;
    wheels.forEach(({ spin, knuckle, front }) => { spin.rotation.z = turn; if (front) knuckle.rotation.y = -st * 0.55; });
    shafts.forEach((g) => { g.rotation.z = turn; }); fan.rotation.x = turn * 2.5; sw.rotation.x = st * 4.5; rack.position.z = st * 0.05;
    const op = [M.body, glass, trim, lamp, tail].map((m) => (m === glass ? 0.12 : m === M.body ? (S.part === 'body' ? 0.34 : 0.15) : 0.3));
    shell.forEach((m, i) => { m.opacity = 1 + (op[i] - 1) * see; m.depthWrite = see < 0.35; m.side = see < 0.35 ? THREE.DoubleSide : THREE.FrontSide; });
    gl.render(scene, cam);
  });

  return {
    paint, dolly,
    dispose() {
      gl.setAnimationLoop(null); ro.disconnect(); io.disconnect(); orb.dispose(); view.removeEventListener('wheel', noWheel, { capture: true });
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
      markTex.forEach((t) => t.dispose()); shTex.dispose(); scene.environment.dispose(); pm.dispose(); gl.dispose(); gl.domElement.remove();
    },
  };
}
