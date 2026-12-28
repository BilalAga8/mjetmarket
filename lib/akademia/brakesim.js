/** Ngadalësimi shembull në m/s², sipas rrugës, gjendjes dhe temperaturës së diskut. @param {{ wet: boolean, fault: string, temp: number }} c */
export function decel(c) {
  const limit = c.fault === 'fluid' ? 260 : 430;
  const fade = Math.max(0.55, 1 - Math.max(0, c.temp - limit) / 500);
  return Math.min(c.wet ? 5 : 7.8, 7.8 * (c.fault === 'worn' ? 0.58 : c.fault === 'fluid' ? 0.5 : 1) * fade) * (c.wet && c.fault !== 'none' ? 0.85 : 1);
}
/** Metrat gjatë 1 sekonde reagim. @param {number} kmh */
export const reactDist = (kmh) => kmh / 3.6;
/** Metrat e frenimit. @param {number} kmh @param {number} a */
export const brakeDist = (kmh, a) => (kmh / 3.6) ** 2 / (2 * a);
