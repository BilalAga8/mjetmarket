import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Skena e përbashkët për modelet 3D: drita, kamera, prekja e pjesëve dhe ngjyrosja e pjesës së zgjedhur.
 * @param {HTMLElement} view
 * @param {{ part: string, dirty: boolean }} S
 * @param {{ onPart: (part: string) => void, frame: { x: number, y: number, half: number, halfH: number, yaw: number, polar?: number } }} opt
 */
export function createStage(view, S, { onPart, frame }) {
  const gl = new THREE.WebGLRenderer({ antialias: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
  view.prepend(gl.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#111827');
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(-4, 7, 8); scene.add(key);
  const rim = new THREE.DirectionalLight('#9ec5ff', 1.1); rim.position.set(6, 3, -6); scene.add(rim);
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 80), orb = new OrbitControls(cam, gl.domElement);
  orb.enablePan = false; orb.enableDamping = true; orb.minPolarAngle = 0.4; orb.maxPolarAngle = 2.2; gl.domElement.style.touchAction = 'pan-y';
  /** @param {Event} e */ const noWheel = (e) => e.stopPropagation();
  view.addEventListener('wheel', noWheel, { capture: true, passive: true });
  orb.addEventListener('change', () => { S.dirty = true; });

  const root = new THREE.Group(); scene.add(root);
  /** @type {Record<string, any>} */ const M = {};
  /** @type {THREE.Object3D[]} */ const picks = [];
  const steel = (/** @type {string} */ color, rough = 0.32, metal = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  /** @param {any} parent @param {any} geo @param {any} m @param {string | null} part */
  const add = (parent, geo, m, part, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.userData.part = part; parent.add(o); if (part) picks.push(o); return o; };
  /** @param {any} parent */
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

  let fitD = 0;
  const target = new THREE.Vector3(frame.x, frame.y, 0);
  const fit = () => {
    const w = view.clientWidth, h = view.clientHeight; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    const t = Math.tan(cam.fov * Math.PI / 360); fitD = Math.max(frame.halfH / t, frame.half / (t * cam.aspect)) + 1.2; orb.minDistance = fitD * 0.3; orb.maxDistance = fitD * 1.6; S.dirty = true; return fitD;
  };
  const d0 = fit(); orb.target.copy(target); cam.position.copy(target).add(new THREE.Vector3().setFromSphericalCoords(d0, frame.polar ?? 1.33, frame.yaw)); orb.update();
  const ro = new ResizeObserver(() => { const old = fitD, now = fit(); cam.position.sub(orb.target).multiplyScalar(now / old).add(orb.target); }); ro.observe(view);
  /** @param {number} f */
  const dolly = (f) => { const v = cam.position.clone().sub(orb.target); v.setLength(Math.min(orb.maxDistance, Math.max(orb.minDistance, v.length() * f))); cam.position.copy(v.add(orb.target)); S.dirty = true; };

  const ray = new THREE.Raycaster(); /** @type {number[] | null} */ let down = null;
  gl.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  gl.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 7) return;
    const b = gl.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const hit = ray.intersectObjects(picks, false)[0]; if (hit) onPart(hit.object.userData.part);
  });

  /** @type {Record<string, number>} */ let base = {};
  const paint = () => { for (const k in M) { const on = k === S.part; M[k].color.set(on ? '#22c55e' : base[k]); M[k].emissive.set(on ? '#15803d' : '#000000'); M[k].emissiveIntensity = 0.35; } S.dirty = true; };
  /** @type {IntersectionObserver | null} */ let io = null;
  return {
    THREE, scene, root, M, steel, add, group, dolly, paint,
    /** Nis animacionin. @param {(dt: number) => void} update */
    start(update) {
      base = Object.fromEntries(Object.entries(M).map(([k, m]) => [k, m.color.getHex()])); paint();
      let last = performance.now(), seen = true;
      io = new IntersectionObserver((x) => { seen = x[0].isIntersecting; last = performance.now(); }); io.observe(view);
      gl.setAnimationLoop((t) => { const dt = Math.min(0.05, Math.max(0, t - last) / 1000); last = t; if (!seen) return; update(dt); orb.update(); if (S.dirty) { S.dirty = false; gl.render(scene, cam); } });
    },
    dispose() {
      gl.setAnimationLoop(null); ro.disconnect(); io?.disconnect(); orb.dispose(); view.removeEventListener('wheel', noWheel, { capture: true });
      scene.traverse((/** @type {any} */ o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((/** @type {any} */ m) => m.dispose()); });
      scene.environment?.dispose(); pm.dispose(); gl.dispose(); gl.domElement.remove();
    },
  };
}
