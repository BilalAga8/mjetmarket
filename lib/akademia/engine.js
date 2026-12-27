import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OFF, STROKES, phase } from './motori.js';

/**
 * Motori dizel 3D, i prerë. S është gjendja që ndryshon komponenti React; S.dirty = true kërkon rivizatim.
 * @param {HTMLElement} view
 * @param {{ angle: number, play: boolean, open: boolean, cyl: number, part: string, speed: number, dirty: boolean }} S
 * @param {{ onPart: (part: string) => void, onTick: () => void, extend?: (ctx: any) => (dt: number) => void, frame?: { x: number, half: number, yaw: number, y?: number, halfH?: number } }} hooks
 */
export function createEngine(view, S, { onPart, onTick, extend, frame = { x: 0, half: 2.95, yaw: -0.5 } }) {
  const gl = new THREE.WebGLRenderer({ antialias: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.toneMappingExposure = 1.05;
  view.prepend(gl.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#111827');
  const pm = new THREE.PMREMGenerator(gl);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(-4, 7, 8); scene.add(key);
  const rim = new THREE.DirectionalLight('#9ec5ff', 1.1); rim.position.set(6, 3, -6); scene.add(rim);

  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 80);
  const orb = new OrbitControls(cam, gl.domElement);
  orb.enablePan = false; orb.enableDamping = true;
  orb.minPolarAngle = 0.5; orb.maxPolarAngle = 1.95;
  gl.domElement.style.touchAction = 'pan-y';           // gishti lart-poshtë lëviz faqen, anash rrotullon motorin
  const noWheel = (e) => e.stopPropagation();                // rrota e mausit lëviz faqen, jo modelin
  view.addEventListener('wheel', noWheel, { capture: true, passive: true });
  orb.addEventListener('change', () => { S.dirty = true; });

  /* materialet: një për çdo pjesë, që të ndizet kur zgjidhet */
  const steel = (color, rough = 0.32, metal = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const M = {
    piston: steel('#dfe4ea', 0.28), rod: steel('#aeb6c1', 0.4), crank: steel('#8d97a5', 0.3), cam: steel('#c3a468', 0.3),
    valve: steel('#eef1f5', 0.2), injector: steel('#c9d1dc', 0.25), belt: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, side: THREE.DoubleSide }),
    flywheel: steel('#747f8e', 0.42), head: steel('#8a93a0', 0.55, 0.6), block: steel('#5b6675', 0.6, 0.55), pan: steel('#3c4654', 0.5, 0.6)
  };
  M.pan.side = THREE.DoubleSide;
  const cut = new THREE.MeshStandardMaterial({ color: '#8f1d1d', roughness: 0.8 });   // sipërfaqet e prera
  const dark = steel('#2b3340', 0.6, 0.5);
  const root = new THREE.Group(); scene.add(root);
  const picks = [];
  const add = (parent, geo, mat, part, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.userData.part = part; parent.add(m); if (part) picks.push(m); return m;
  };
  const group = (parent) => { const g = new THREE.Group(); parent.add(g); return g; };
  const cylX = (r, len, seg = 40, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateZ(Math.PI / 2);

  /* përmasat */
  const X = [-1.5, -0.5, 0.5, 1.5], R = 0.45, L = 1.5, BORE = 0.41, DECK = 2.33, CAMY = 3.46, RB = 0.14;

  /* blloku i prerë */
  const block = group(root);
  const sh = new THREE.Shape(); sh.moveTo(-2.08, 0);
  X.forEach((x) => { sh.lineTo(x - BORE, 0); sh.absarc(x, 0, BORE, Math.PI, 0, true); });
  sh.lineTo(2.08, 0); sh.lineTo(2.08, 0.64); sh.lineTo(-2.08, 0.64); sh.closePath();
  add(block, new THREE.ExtrudeGeometry(sh, { depth: DECK - 0.72, bevelEnabled: false, curveSegments: 28 }).rotateX(-Math.PI / 2), M.block, 'block', 0, 0.72, 0);
  // rrjeta e poshtme
  add(block, new THREE.BoxGeometry(4.16, 1.0, 0.1), M.block, 'block', 0, 0.22, -0.6);
  [-2, -1, 0, 1, 2].forEach((x) => {
    const w = Math.abs(x) === 2 ? 0.14 : 0.16;
    const c = add(block, new THREE.PlaneGeometry(w === 0.14 ? 0.17 : 0.18, DECK - 0.72), cut, 'block', x === -2 ? -1.995 : x === 2 ? 1.995 : x, (DECK + 0.72) / 2, 0.003); c.renderOrder = 1;
    add(block, new THREE.BoxGeometry(0.13, 0.72, 0.5), M.block, 'block', x * 1.0, 0.44, -0.33);
  });

  /* koka */
  const head = group(root);
  const H0 = DECK + 0.02, H1 = 2.96;
  const hs = new THREE.Shape(); hs.moveTo(-2.08, H0); hs.lineTo(2.08, H0); hs.lineTo(2.08, H1); hs.lineTo(-2.08, H1); hs.closePath();
  X.forEach((x) => [-0.2, 0.2].forEach((d) => {
    const h = new THREE.Path(); h.moveTo(x + d - 0.13, H0 + 0.03); h.lineTo(x + d + 0.13, H0 + 0.03); h.lineTo(x + d + 0.13, H0 + 0.27);
    h.absarc(x + d, H0 + 0.27, 0.13, 0, Math.PI, false); h.closePath(); hs.holes.push(h);
  }));
  add(head, new THREE.ExtrudeGeometry(hs, { depth: 0.63, bevelEnabled: false, curveSegments: 14 }), [cut, M.head], 'head', 0, 0, -0.63);
  X.forEach((x) => [[-0.2, '#1e3a8a'], [0.2, '#44403c']].forEach(([d, c]) =>
    add(head, new THREE.PlaneGeometry(0.27, 0.42), new THREE.MeshBasicMaterial({ color: c }), 'head', x + d, H0 + 0.22, -0.5)));
  [-2.0, -1, 0, 1, 2.0].forEach((x) => add(head, new THREE.BoxGeometry(0.1, 0.52, 0.24), M.head, 'head', x, H1 + 0.24, -0.02));

  /* gunga: profili dhe hapja e valvulës dalin nga e njëjta formë */
  const prof = (g) => { const w = 0.86, a = Math.abs(Math.atan2(Math.sin(g), Math.cos(g))); return RB + (a < w ? 0.165 * Math.cos((a / w) * Math.PI / 2) ** 2 : 0); };
  const LIFT = Array.from({ length: 720 }, (_, i) => {
    const psi = i * Math.PI / 360; let h = RB;
    for (let g = -1.2; g <= 1.2; g += 0.04) h = Math.max(h, prof(g) * Math.cos(g - (psi > Math.PI ? psi - 2 * Math.PI : psi)));
    return h - RB;
  });
  const lobeShape = new THREE.Shape(Array.from({ length: 72 }, (_, i) => { const g = i * Math.PI / 36, r = prof(g); return new THREE.Vector2(-r * Math.sin(g), r * Math.cos(g)); }));
  const lobeGeo = new THREE.ExtrudeGeometry(lobeShape, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07).rotateY(Math.PI / 2);
  const camG = group(head); camG.position.y = CAMY;
  add(camG, cylX(0.085, 5.0), M.cam, 'cam', -0.32);
  const CI = 105, CE = 615, D = Math.PI / 180;

  /* valvulat, sustat, injektorët */
  class Helix extends THREE.Curve { getPoint(t, o = new THREE.Vector3()) { const a = t * Math.PI * 9; return o.set(0.085 * Math.cos(a), t * 0.24, 0.085 * Math.sin(a)); } }
  const springGeo = new THREE.TubeGeometry(new Helix(), 90, 0.015, 6);
  const valveGeo = new THREE.LatheGeometry([[0, 0], [0.165, 0], [0.165, 0.025], [0.07, 0.09], [0.028, 0.18], [0.028, 0.86], [0, 0.86]].map((p) => new THREE.Vector2(...p)), 28);
  const valves = [], gas = [], flash = [];
  const railY = 3.72, railZ = 0.86;
  X.forEach((x, i) => {
    [[-0.2, CI], [0.2, CE]].forEach(([d, centre]) => {
      const g = group(head); g.position.set(x + d, 0, 0);
      const v = group(g);
      add(v, valveGeo, M.valve, 'valve', 0, DECK + 0.01, 0);
      add(v, new THREE.CylinderGeometry(0.115, 0.115, 0.1, 28), M.valve, 'valve', 0, CAMY - RB - 0.05, 0);
      const s = add(g, springGeo, M.valve, 'valve', 0, H1, 0);
      valves.push({ v, s, i, centre });
      const lb = add(camG, lobeGeo, M.cam, 'cam', x + d);
      lb.rotation.x = Math.PI - (centre + OFF[i]) * D / 2;
    });
    const inj = group(head); inj.position.set(x, DECK + 0.01, 0.0); inj.rotation.x = 0.42;
    add(inj, new THREE.CylinderGeometry(0.035, 0.018, 0.5, 18), M.injector, 'injector', 0, 0.27);
    add(inj, new THREE.CylinderGeometry(0.065, 0.065, 0.62, 22), M.injector, 'injector', 0, 0.82);
    add(inj, new THREE.CylinderGeometry(0.085, 0.085, 0.13, 6), M.injector, 'injector', 0, 1.17);
    const a = new THREE.Vector3(x, DECK + 0.01 + 1.23 * Math.cos(0.42), 1.23 * Math.sin(0.42));
    const pipe = new THREE.CatmullRomCurve3([a, a.clone().add(new THREE.Vector3(0, 0.1, 0.06)), new THREE.Vector3(x, railY + 0.02, railZ - 0.1), new THREE.Vector3(x, railY, railZ)]);
    add(head, new THREE.TubeGeometry(pipe, 20, 0.022, 8), M.injector, 'injector');

    const gm = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false });
    const gg = add(root, new THREE.CylinderGeometry(BORE - 0.015, BORE - 0.015, 1, 32).translate(0, -0.5, 0), gm, null, x, DECK, 0); gg.renderOrder = 2; gas.push(gg);
    const fm = new THREE.MeshBasicMaterial({ color: '#ffb020', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const ff = add(root, new THREE.SphereGeometry(0.36, 20, 14), fm, null, x, DECK - 0.06, 0); ff.renderOrder = 3; flash.push(ff);
  });
  add(head, cylX(0.07, 3.7, 24), M.injector, 'injector', 0, railY, railZ);

  /* pistonat dhe bielat */
  const pr = 0.4;
  const pistonGeo = new THREE.LatheGeometry([[0, 0.28], [0.2, 0.28], [0.24, 0.33], [pr - 0.01, 0.33], [pr, 0.32], [pr, 0.26], [pr - 0.025, 0.26], [pr - 0.025, 0.235], [pr, 0.235], [pr, 0.19], [pr - 0.025, 0.19], [pr - 0.025, 0.165], [pr, 0.165], [pr, 0.12], [pr - 0.025, 0.12], [pr - 0.025, 0.085], [pr, 0.085], [pr, -0.2], [pr - 0.05, -0.2], [pr - 0.05, 0.05], [0, 0.05]].map((p) => new THREE.Vector2(...p)).reverse(), 44);
  M.piston.side = THREE.DoubleSide;
  const rs = new THREE.Shape();
  rs.absarc(0, 0, 0.2, Math.PI * 0.5 + 0.42, Math.PI * 2.5 - 0.42, false);
  rs.lineTo(0.055, 0.45); rs.lineTo(0.045, L - 0.16); rs.absarc(0, L, 0.125, -Math.PI / 2 + 0.37, Math.PI * 1.5 - 0.37, false); rs.lineTo(-0.055, 0.45); rs.closePath();
  const rodGeo = new THREE.ExtrudeGeometry(rs, { depth: 0.13, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 22 }).translate(0, 0, -0.065).rotateY(Math.PI / 2);
  const pistons = X.map((x) => { const g = group(root); g.position.x = x; add(g, pistonGeo, M.piston, 'piston'); add(g, cylX(0.085, 0.79, 24), dark, 'piston'); return g; });
  const rods = X.map((x) => { const g = group(root); g.position.x = x; add(g, rodGeo, M.rod, 'rod'); add(g, cylX(0.15, 0.175, 28), dark, 'rod'); return g; });

  /* boshti me bërryla */
  const crank = group(root);
  [-2.2, -1, 0, 1, 2.2].forEach((x) => add(crank, cylX(0.15, Math.abs(x) > 2 ? 0.75 : 0.42), M.crank, 'crank', x));
  const ws = new THREE.Shape();
  ws.absarc(0, R, 0.2, 0, Math.PI, false); ws.lineTo(-0.27, 0); ws.absarc(0, 0, 0.56, Math.PI + 0.6, 2 * Math.PI - 0.6, false); ws.lineTo(0.27, 0); ws.closePath();
  const webGeo = new THREE.ExtrudeGeometry(ws, { depth: 0.12, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 22 }).translate(0, 0, -0.06).rotateY(Math.PI / 2);
  X.forEach((x, i) => {
    const g = group(crank); g.position.x = x; g.rotation.x = -OFF[i] * D;
    add(g, cylX(0.13, 0.4, 28), M.crank, 'crank', 0, R);
    [-0.2, 0.2].forEach((d) => add(g, webGeo, M.crank, 'crank', d));
  });

  /* volani */
  const fly = group(root);
  const flyR = group(fly); flyR.position.x = 2.62;
  add(flyR, cylX(0.92, 0.16, 72), M.flywheel, 'flywheel');
  const ft = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.05, 0.035), M.flywheel, 90); ft.userData.part = 'flywheel'; picks.push(ft); flyR.add(ft);
  const o3 = new THREE.Object3D();
  for (let i = 0; i < 90; i++) { const a = i * Math.PI / 45; o3.position.set(0, 0.94 * Math.cos(a), 0.94 * Math.sin(a)); o3.rotation.set(a, 0, 0); o3.updateMatrix(); ft.setMatrixAt(i, o3.matrix); }
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; add(flyR, cylX(0.05, 0.24, 6), dark, 'flywheel', 0, 0.3 * Math.cos(a), 0.3 * Math.sin(a)); add(flyR, cylX(0.09, 0.17, 24), dark, 'flywheel', 0, 0.64 * Math.cos(a), 0.64 * Math.sin(a)); }

  /* rripi: rrota e sipërme ka dyfishin e dhëmbëve, ndaj rrotullohet me gjysmën e shpejtësisë */
  const belt = group(root); belt.position.x = -2.5;
  const r1 = 0.26, r2 = 0.52, wheel = (r, y) => {
    const g = group(belt); g.position.y = y; add(g, cylX(r - 0.02, 0.22, 48), dark, 'belt'); add(g, cylX(r * 0.34, 0.27, 24), M.valve, 'belt');
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4; add(g, cylX(r * 0.14, 0.24, 16), M.valve, 'belt', 0, r * 0.66 * Math.cos(a), r * 0.66 * Math.sin(a)); }
    return g;
  };
  const w1 = wheel(r1, 0), w2 = wheel(r2, CAMY);
  const al = Math.asin((r2 - r1) / CAMY), pts = [];
  for (let i = 0; i <= 24; i++) { const b = Math.PI / 2 + al + (Math.PI - 2 * al) * i / 24; pts.push([r1 * Math.cos(b), r1 * Math.sin(b)]); }
  for (let i = 0; i <= 36; i++) { const b = -Math.PI / 2 - al + (Math.PI + 2 * al) * i / 36; pts.push([CAMY + r2 * Math.cos(b), r2 * Math.sin(b)]); }
  pts.push(pts[0]);
  const pos = [], uv = [], idx = []; let run = 0;
  pts.forEach(([y, z], i) => { if (i) run += Math.hypot(y - pts[i - 1][0], z - pts[i - 1][1]); pos.push(-0.1, y, z, 0.1, y, z); uv.push(0, run, 1, run); if (i) { const a = i * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); bg.setIndex(idx); bg.computeVertexNormals();
  const cv = document.createElement('canvas'); cv.width = 8; cv.height = 64; const cx = cv.getContext('2d'); cx.fillStyle = '#3a4350'; cx.fillRect(0, 0, 8, 64); cx.fillStyle = '#151a22'; cx.fillRect(0, 0, 8, 30);
  const bt = new THREE.CanvasTexture(cv); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
  const teeth = Math.round(run / 0.09) / run; bt.repeat.set(1, teeth); M.belt.map = bt;
  add(belt, bg, M.belt, 'belt');

  /* karteri dhe vaji */
  const pan = group(root);
  add(pan, new THREE.BoxGeometry(4.16, 0.75, 0.06), M.pan, 'pan', 0, -0.68, -0.62);
  add(pan, new THREE.BoxGeometry(4.16, 0.06, 1.24), M.pan, 'pan', 0, -1.05, 0);
  [-2.05, 2.05].forEach((x) => add(pan, new THREE.BoxGeometry(0.06, 0.62, 1.24), M.pan, 'pan', x, -0.74, 0));
  const oil = add(pan, new THREE.BoxGeometry(4.0, 0.3, 1.16), new THREE.MeshStandardMaterial({ color: '#c26a00', transparent: true, opacity: 0.8, roughness: 0.08, metalness: 0.1, depthWrite: false }), 'pan', 0, -0.87, 0);

  /* pamja */
  const target = new THREE.Vector3(frame.x, frame.y ?? 1.35, 0);
  let ex = 0;
  const fit = () => {
    const w = view.clientWidth, h = view.clientHeight; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    const t = Math.tan(cam.fov * D / 2), d = Math.max((frame.halfH ?? 2.75) / t, frame.half / (t * cam.aspect)) + 1.2;
    fit.d = d; orb.minDistance = d * 0.35; orb.maxDistance = d * 1.6; S.dirty = true; return d;
  };
  const d0 = fit(); orb.target.copy(target);
  cam.position.copy(target).add(new THREE.Vector3().setFromSphericalCoords(d0, 1.33, frame.yaw)); orb.update();
  const ro = new ResizeObserver(() => { const old = fit.d, now = fit(); cam.position.sub(orb.target).multiplyScalar(now / old).add(orb.target); }); ro.observe(view);
  const dolly = (f) => { const v = cam.position.clone().sub(orb.target); v.setLength(Math.min(orb.maxDistance, Math.max(orb.minDistance, v.length() * f))); cam.position.copy(v.add(orb.target)); S.dirty = true; };

  /* prekja e një pjese */
  const ray = new THREE.Raycaster(); /** @type {number[] | null} */ let down = null;
  gl.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  gl.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 7) return;
    const b = gl.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const hit = ray.intersectObjects(picks, false)[0];
    if (hit) { onPart(hit.object.userData.part); }
  });
  const update = extend?.({ THREE, S, M, root, add, group, cylX, steel, dark, cut, oil, X });
  const base = Object.fromEntries(Object.entries(M).map(([k, m]) => [k, m.color.getHex()]));
  const paint = () => { for (const k in M) { const on = k === S.part; M[k].color.set(on ? '#22c55e' : base[k]); M[k].emissive.set(on ? '#15803d' : '#000000'); M[k].emissiveIntensity = 0.35; } };
  paint();

  const colors = STROKES.map((s) => new THREE.Color(s.c).multiplyScalar(1.5));
  function pose() {
    const th = S.angle * D;
    crank.rotation.x = th; flyR.rotation.x = th; w1.rotation.x = th; camG.rotation.x = w2.rotation.x = th / 2;
    bt.offset.y = (th * r1 * teeth) % 1;
    X.forEach((x, i) => {
      const p = phase(S.angle, i), a = p * D, cy = R * Math.cos(a), cz = R * Math.sin(a), pin = cy + Math.sqrt(L * L - cz * cz);
      pistons[i].position.y = pin;
      rods[i].position.set(x, cy, cz); rods[i].rotation.x = -Math.asin(cz / L);
      const k = Math.floor(p / 180), h = Math.max(0.005, DECK - pin - 0.33);
      gas[i].scale.y = h; gas[i].material.color.copy(colors[k]); gas[i].material.opacity = (i === S.cyl ? 0.62 : 0.34) * (1 - ex);
      const f = !S.noFire && p > 352 && p < 450 ? Math.sin((p - 352) / 98 * Math.PI) : 0;
      flash[i].material.opacity = f * 0.95 * (1 - ex); flash[i].scale.set(1, Math.max(0.15, Math.min(1.1, h * 1.5)), 1);
    });
    valves.forEach(({ v, s, i, centre }) => {
      const l = LIFT[Math.round((((phase(S.angle, i) - centre) % 720) + 720) % 720) % 720];
      v.position.y = -l; s.scale.y = 1 - l / 0.26;
    });
    cam.zoom = 1 - 0.27 * ex; cam.updateProjectionMatrix();
    head.position.y = ex * 1.15; block.position.z = -ex * 1.5; pan.position.y = -ex * 0.7; belt.position.x = -2.5 - ex * 0.7; fly.position.x = ex * 0.7;
  }
  let last = performance.now(), seen = true;
  const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; last = performance.now(); }); io.observe(view);
  gl.setAnimationLoop((t) => {
    const dt = Math.min(0.05, Math.max(0, t - last) / 1000); last = t;
    if (!seen) return;
    if (S.play) { S.angle = (S.angle + dt * S.speed) % 720; onTick(); S.dirty = true; }
    update?.(dt);
    const goal = S.open ? 1 : 0;
    if (ex !== goal) { ex += (goal - ex) * Math.min(1, dt * 5); if (Math.abs(goal - ex) < 0.002) ex = goal; S.dirty = true; }
    orb.update();
    if (S.dirty) { S.dirty = false; pose(); gl.render(scene, cam); }
  });
  return {
    paint: () => { paint(); S.dirty = true; },
    dolly,
    dispose() {
      gl.setAnimationLoop(null); ro.disconnect(); io.disconnect(); orb.dispose();
      view.removeEventListener('wheel', noWheel, { capture: true });
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      Object.values(M).forEach((m) => m.dispose()); bt.dispose(); scene.environment.dispose(); pm.dispose();
      gl.dispose(); gl.domElement.remove();
    },
  };
}
