// Répétition espacée (boîtes de Leitner). Fonctions pures, testables.
export const INTERVALS = [0, 1, 3, 7, 16, 35, 70];

export function dayString(d = new Date()) {
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function addDays(day, n) {
  const [y, m, d] = day.split("-").map(Number);
  return dayString(new Date(y, m - 1, d + n));
}
export function daysBetween(a, b) {
  const t = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 86400000);
}
// grade : 0 = à revoir, 1 = difficile, 2 = bien
export function review(state, grade, today) {
  const s = state ? { ...state } : { box: 0, reps: 0, lapses: 0 };
  s.reps++;
  let wait;
  if (grade === 0) { s.box = 0; s.lapses++; wait = 0; }
  else if (grade === 1) { s.box = Math.max(1, s.box); wait = Math.max(1, Math.floor(INTERVALS[s.box] / 2)); }
  else { s.box = Math.min(INTERVALS.length - 1, s.box + 1); wait = INTERVALS[s.box]; }
  s.due = addDays(today, wait);
  return s;
}
export function streak(days, today) {
  const set = new Set(days);
  let d = set.has(today) ? today : addDays(today, -1), n = 0;
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
