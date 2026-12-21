/** Simple moon-phase maths (good to within about a day). */
const SYNODIC = 29.530588853;
const KNOWN_NEW = Date.UTC(2000, 0, 6, 18, 14); // a reference new moon

export function moonInfo(date: Date) {
  const age = (((date.getTime() - KNOWN_NEW) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;
  const f = age / SYNODIC; // 0 = new, 0.5 = full
  const illumination = (1 - Math.cos(2 * Math.PI * f)) / 2;
  return {
    age,
    illumination,
    phaseIndex: Math.round(f * 8) % 8,
    daysToFull: (SYNODIC / 2 - age + SYNODIC) % SYNODIC,
    daysToNew: SYNODIC - age,
    /** SVG path for the lit part of a moon of radius r centred at (c, c). Lit side on the right while waxing. */
    path(c: number, r: number) {
      const k = Math.cos(2 * Math.PI * f);
      const waxing = f < 0.5;
      const rx = Math.abs(k) * r;
      return `M${c} ${c - r} A${r} ${r} 0 0 ${waxing ? 1 : 0} ${c} ${c + r} A${rx} ${r} 0 0 ${waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0)} ${c} ${c - r}Z`;
    },
  };
}
