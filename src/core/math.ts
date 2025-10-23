export const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
export const randRange = (min: number, max: number) => Math.random() * (max - min) + min;
export const distance = (x1: number, y1: number, x2: number, y2: number) => Math.hypot(x1 - x2, y1 - y2);
export const circleHit = (x1: number, y1: number, r1: number, x2: number, y2: number, r2: number) =>
  distance(x1, y1, x2, y2) < (r1 + r2);
export const fmtTime = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
};
