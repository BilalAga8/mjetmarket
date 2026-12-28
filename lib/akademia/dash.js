import { createStage } from './stage.js';
import { flowMaker } from './flows.js';
import { LIGHTS, isLit } from './kroskoti.js';

/**
 * Kroskoti me 12 drita, çelësi, kompjuteri i motorit dhe lexuesi i gabimeve.
 * S.key: 'off' | 'on' | 'run', S.fault: drita e zgjedhur ose null, S.trick, S.obd, S.screen: 3 rreshta teksti.
 * @param {HTMLElement} view @param {any} S @param {{ onPart: (p: string) => void }} hooks
 */
export function createDash(view, S, { onPart }) {
  const st = createStage(view, S, { onPart, frame: { x: 0, y: -0.15, half: 3.75, halfH: 2.6, yaw: 0.16, polar: 1.42 } });
  const { THREE, root, steel, add, group } = st, P = Math.PI;
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cylZ = (r, len, seg = 48, r2 = r) => new THREE.CylinderGeometry(r, r2, len, seg).rotateX(P / 2);
  const dark = steel('#1b2230', 0.75, 0.2), mid = steel('#334155', 0.6, 0.3), bolt = steel('#94a3b8', 0.35);
  const texs = []; const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texs.push(t); return { c, x: /** @type {any} */ (c.getContext('2d')), t }; };
  const plate = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
  const slab = (w, h, r, d) => new THREE.ExtrudeGeometry(plate(w, h, r), { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 16 });

  /* ---------- Kroskoti ---------- */
  const CY = 0.92, cl = group(root, 0, CY, 0);
  add(cl, slab(7.1, 2.9, 0.7, 0.35), dark, null, 0, 0, -0.45); add(cl, new THREE.ShapeGeometry(plate(6.8, 2.62, 0.6), 24), new THREE.MeshStandardMaterial({ color: '#0b101a', roughness: 0.5 }), null, 0, 0, -0.04);
  const dial = (x, max, step, unit, red) => {
    const { c, x: g, t } = canvasTex(512, 512); g.translate(256, 256); g.fillStyle = '#0b101a'; g.beginPath(); g.arc(0, 0, 254, 0, P * 2); g.fill();
    const n = max / step; for (let i = 0; i <= n * 4; i++) { const a = P * 0.75 + P * 1.5 * i / (n * 4), big = i % 4 === 0, v = i / 4 * step; g.strokeStyle = v >= red ? '#ef4444' : '#e2e8f0'; g.lineWidth = big ? 7 : 3; g.beginPath(); g.moveTo(Math.cos(a) * 240, Math.sin(a) * 240); g.lineTo(Math.cos(a) * (big ? 206 : 222), Math.sin(a) * (big ? 206 : 222)); g.stroke(); if (big) { g.fillStyle = v >= red ? '#f87171' : '#e2e8f0'; g.font = '600 38px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(v), Math.cos(a) * 168, Math.sin(a) * 168); } }
    g.fillStyle = '#94a3b8'; g.font = '500 30px system-ui, sans-serif'; g.fillText(unit, 0, 108); void c; t.needsUpdate = true;
    const mat = new THREE.MeshBasicMaterial({ map: t }); add(cl, new THREE.CircleGeometry(1.16, 64), mat, null, x, 0.05, -0.02); add(cl, new THREE.TorusGeometry(1.18, 0.05, 12, 64), bolt, null, x, 0.05, 0);
    const nd = group(cl, x, 0.05, 0.06); add(nd, box(0.92, 0.045, 0.02), new THREE.MeshBasicMaterial({ color: '#f97316' }), null, 0.4); add(cl, cylZ(0.12, 0.1, 28), mid, null, x, 0.05, 0.07);
    return { mat, set: (v) => { nd.rotation.z = P * 1.25 - P * 1.5 * v / max; } };
  };
  const rpm = dial(-2.12, 8, 1, 'x1000', 6), kmh = dial(2.12, 240, 40, 'km/h', 999);
  /* dritat, 3 kolona me 4 rreshta */
  const lamps = Object.entries(LIGHTS).map(([k, l], i) => {
    const { x: g, t } = canvasTex(128, 128); g.scale(128 / 24, 128 / 24); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 1.5; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(l.d)); if ('text' in l) { g.font = '800 5px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l.text, 12, 12.2); } t.needsUpdate = true;
    const x = (i % 3 - 1) * 0.6, y = 0.9 - Math.floor(i / 3) * 0.55, m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
    add(cl, new THREE.PlaneGeometry(0.58, 0.54), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), k, x, y, 0.01); add(cl, new THREE.PlaneGeometry(0.45, 0.45), m, k, x, y, 0.03);
    return { k, m, x, y, on: new THREE.Color(l.red ? '#ff3b30' : '#ffb020') };
  });
  const ring = add(cl, new THREE.ShapeGeometry((() => { const s = plate(0.58, 0.54, 0.12); s.holes.push(plate(0.53, 0.49, 0.1)); return s; })(), 10), new THREE.MeshBasicMaterial({ color: '#4ade80' }), null, 0, 0, 0.02);
  const odo = canvasTex(320, 64); odo.x.fillStyle = '#dbeafe'; odo.x.font = '600 40px system-ui, sans-serif'; odo.x.textAlign = 'center'; odo.x.textBaseline = 'middle'; odo.x.fillText('186 420 km', 160, 34); odo.t.needsUpdate = true;
  const odoM = add(cl, new THREE.PlaneGeometry(1.5, 0.3), new THREE.MeshBasicMaterial({ map: odo.t, transparent: true }), null, 0, -1.12, 0.03);

  /* ---------- Çelësi ---------- */
  const kx = 3.0, ky = -1.65; add(root, cylZ(0.5, 0.25), mid, 'key', kx, ky, -0.1); add(root, cylZ(0.36, 0.1), bolt, 'key', kx, ky, 0.06); const key = group(root, kx, ky, 0.1);
  add(key, box(0.08, 0.3, 0.3), bolt, 'key', 0, 0, 0.1); add(key, slab(0.34, 0.6, 0.14, 0.12), steel('#475569', 0.6, 0.2), 'key', 0, 0, 0.3);
  /* ---------- Kompjuteri i motorit dhe priza ---------- */
  add(root, slab(1.7, 0.95, 0.1, 0.3), steel('#64748b', 0.4), null, 1.0, -1.65, -0.3); for (let i = 0; i < 7; i++) add(root, box(0.05, 0.8, 0.1), bolt, null, 0.4 + i * 0.2, -1.65, 0.07);
  add(root, box(0.55, 0.62, 0.6), dark, 'reader', -0.95, -1.65, 0); add(root, box(0.08, 0.46, 0.46), new THREE.MeshBasicMaterial({ color: '#020617' }), 'reader', -1.21, -1.65, 0);
  /* ---------- Lexuesi ---------- */
  const rd = group(root, -2.95, -1.65, 0.05); add(rd, slab(2.0, 1.25, 0.18, 0.22), steel('#166534', 0.6, 0.1), 'reader', 0, 0, -0.1);
  const sc = canvasTex(640, 360); add(rd, new THREE.PlaneGeometry(1.74, 0.98), new THREE.MeshBasicMaterial({ map: sc.t }), 'reader', 0, 0, 0.18); add(rd, box(0.3, 0.42, 0.42), dark, 'reader', 1.17); for (let i = 0; i < 4; i++) add(rd, box(0.14, 0.03, 0.3), bolt, 'reader', 1.38, -0.12 + i * 0.08);
  let shown = ''; const write = () => {
    const id = S.screen.join('|') + S.obd; if (id === shown) return; shown = id; const g = sc.x, [a, b, c] = S.screen; g.fillStyle = S.obd ? '#052e16' : '#0b101a'; g.fillRect(0, 0, 640, 360); g.textAlign = 'center'; g.textBaseline = 'middle';
    const line = (s, y, size, color) => { if (!s) return; g.fillStyle = color; do { g.font = `700 ${size}px system-ui, sans-serif`; size -= 2; } while (g.measureText(s).width > 590 && size > 18); g.fillText(s, 320, y); };
    line(a, 110, 118, '#f8fafc'); line(b, a ? 226 : 180, 50, S.obd ? '#bbf7d0' : '#94a3b8'); line(c, 300, 44, '#fde68a'); sc.t.needsUpdate = true;
  };
  /* ---------- Telat ---------- */
  const wire = (pts) => { add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), 50, 0.05, 12), new THREE.MeshStandardMaterial({ color: '#64748b', transparent: true, opacity: 0.35, depthWrite: false }), null); return pts; };
  const make = flowMaker(THREE, root), f1 = make(wire([[1.0, -1.1, -0.1, 0], [1.0, -0.85, -0.1, 0], [0.3, -0.75, -0.1, 0], [0.2, -0.45, -0.1, 0]]), 0.16, 0.05), f2 = make(wire([[0.1, -1.65, -0.1, 0], [-0.3, -1.65, -0.05, 0], [-0.7, -1.65, 0, 0]]), 0.16, 0.05);

  const offC = new THREE.Color('#64748b'), blue = (c) => c.set('#7dd3fc'); let clock = 0, was = S.key, sweep = 9, r = 0, k = 0, plug = S.obd ? 1 : 0, ka = 0;
  st.start((dt) => {
    clock += dt; if (S.key !== was) { if (was === 'off') sweep = 0; was = S.key; } sweep += dt;
    const power = S.key !== 'off', sw = sweep < 1.6 && power ? Math.sin(Math.min(1, sweep / 1.6) * P) : 0;
    r += ((S.key === 'run' ? 0.85 + (S.fault === 'engine' && S.trick === 'honest' ? 0.14 * Math.sin(clock * 11) : 0.015 * Math.sin(clock * 9)) : 0) - r) * Math.min(1, dt * 6); k = sw * 240; rpm.set(Math.max(r, sw * 8)); kmh.set(k);
    [rpm, kmh].forEach((d) => d.mat.color.setScalar(power ? 1 : 0.38)); odoM.visible = power;
    lamps.forEach((l) => { const on = isLit(l.k, S); l.m.color.copy(on ? l.on : offC); l.m.opacity = on ? 1 : 0.75; if (l.k === S.fault) ring.position.set(l.x, l.y, 0.02); }); ring.visible = !!S.fault;
    ka += ((S.key === 'off' ? 0 : S.key === 'on' ? -0.8 : -1.4) - ka) * Math.min(1, dt * 8); key.rotation.z = ka;
    plug += ((S.obd ? 1 : 0) - plug) * Math.min(1, dt * 6); rd.position.x = -2.95 + plug * 0.42; write();
    f1.move(dt * 1.1); f1.draw(power ? 1 : 0, blue); f2.move(dt * 1.1); f2.draw(power && S.obd ? 1 : 0, blue); S.dirty = true;
  });
  return { paint: st.paint, dolly: st.dolly, dispose: () => { texs.forEach((t) => t.dispose()); st.dispose(); } };
}
