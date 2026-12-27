const N = 420;
/**
 * Pika që rrjedhin përgjatë një vije [x, y, z, h]; h është një vlerë e lirë (p.sh. nxehtësia) që i jepet ngjyrës.
 * @param {any} THREE @param {any} root
 */
export function flowMaker(THREE, root) {
  const o3 = new THREE.Object3D(), c = new THREE.Color();
  /** @param {number[][]} pts @param {number} gap @param {number} r */
  return (pts, gap, r) => {
    let p = pts;
    for (let k = 0; k < 2; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; q.push(a.map((x, j) => x * 0.8 + b[j] * 0.2), a.map((x, j) => x * 0.2 + b[j] * 0.8)); } q.push(p[p.length - 1]); p = q; }
    const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]));
    const len = L[L.length - 1], tab = []; let s = 0;
    for (let i = 0; i <= N; i++) { const d = len * i / N; while (s < p.length - 2 && L[s + 1] < d) s++; const u = (d - L[s]) / Math.max(1e-6, L[s + 1] - L[s]); tab.push(p[s].map((x, j) => x + (p[s + 1][j] - x) * u)); }
    const n = Math.max(3, Math.round(len / gap));
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), n);
    m.frustumCulled = false; m.renderOrder = 6; root.add(m);
    return {
      len, at: Math.random(),
      /** @param {number} d */ move(d) { this.at = (((this.at + d / len) % 1) + 1) % 1; },
      /** @param {number} size @param {(c: any, h: number) => void} paint */
      draw(size, paint) {
        m.visible = size > 0.02; if (!m.visible) return;
        for (let i = 0; i < n; i++) {
          const u = (this.at + i / n) % 1, k = Math.floor(u * N), a = tab[k], b = tab[Math.min(N, k + 1)], w = u * N % 1;
          o3.position.set(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w); o3.scale.setScalar(size); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix);
          paint(c, a[3]); m.setColorAt(i, c);
        }
        m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
      },
    };
  };
}
