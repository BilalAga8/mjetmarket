/** Dhëmbët e çdo marshi: [boshti hyrës, boshti dalës]. */
export const TEETH = { 1: [10, 35], 2: [15, 30], 3: [19, 26], 4: [23, 22], 5: [26, 19], R: [10, 30] };
export const FINAL = [9, 33];
/** @param {string} g */
export const ratio = (g) => (g === 'N' ? 0 : TEETH[g][1] / TEETH[g][0] * (g === 'R' ? -1 : 1));

/** Simulim i thjeshtë: motori, friksioni dhe makina. rpm në rrotullime/minutë, kmh pozitiv përpara. */
export function newSim() { return { rpm: 850, kmh: 0, input: 850, pedal: 0, gear: 'N', stalled: false, slip: 0 }; }
const KMH = 0.0315; // km/h për 1 rpm të daljes nga kambio
/** @param {ReturnType<typeof newSim>} s @param {number} dt @param {{ gas: number, worn: boolean }} c */
export function step(s, dt, c) {
  const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const r = ratio(s.gear), grip = Math.max(0, 1 - s.pedal * 1.35) ** 1.5 * (c.worn ? 0.2 : 1);
    const want = s.stalled ? 0 : 850 + c.gas * 4200;
    const drive = s.stalled ? -s.rpm * 6 : Math.max(-900, Math.min(1100 + 1500 * Math.min(1, c.gas * 3), (want - s.rpm) * 5));
    const diff = s.rpm - s.input;
    const torque = Math.max(-1, Math.min(1, diff / 90)) * grip;         // -1..1 e forcës më të madhe
    s.rpm = Math.max(0, s.rpm + (drive - torque * 3600) * h);
    if (r) {
      const drag = 1.1 * Math.sign(s.kmh) * Math.min(1, Math.abs(s.kmh)) + s.kmh * 0.012 + s.kmh * Math.abs(s.kmh) * 0.00022;
      s.kmh += (torque * r * 7.2 - drag) * h; s.input = s.kmh / KMH * r;
    } else {
      s.kmh -= (6 * Math.sign(s.kmh) * Math.min(1, Math.abs(s.kmh)) + s.kmh * 0.02) * h; s.input += (diff * grip * 14 - s.input * 0.5 * (1 - grip)) * h;
    }
    s.slip = Math.abs(torque) > 0.05 || grip > 0.05 ? Math.min(1, Math.abs(diff) / 900) * Math.min(1, grip * 5) : 0;
    if (!s.stalled && s.rpm < 380 && grip > 0.1 && r) s.stalled = true;
  }
  return s;
}
