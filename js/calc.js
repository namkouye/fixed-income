// Formules (pures) et générateurs d'exercices à valeurs aléatoires.
export const bondPrice = (coupon, ytm, years, m = 1, fv = 100) => {
  const n = years * m, r = ytm / m, pmt = fv * coupon / m;
  let pv = 0;
  for (let t = 1; t <= n; t++) pv += pmt / (1 + r) ** t;
  return pv + fv / (1 + r) ** n;
};
export const macDuration = (coupon, ytm, years, m = 1) => {
  const n = years * m, r = ytm / m, pmt = 100 * coupon / m;
  let pv = 0, w = 0;
  for (let t = 1; t <= n; t++) {
    const x = (pmt + (t === n ? 100 : 0)) / (1 + r) ** t;
    pv += x; w += t * x;
  }
  return w / pv / m;
};
export const convertPeriodicity = (apr, from, to) => to * ((1 + apr / from) ** (from / to) - 1);
export const forwardRate = (zA, a, zB, b) => ((1 + zB) ** b / (1 + zA) ** a) ** (1 / (b - a)) - 1;
export const discountPrice = (dr, days, year = 360, fv = 100) => fv * (1 - days / year * dr);
export const addOnRate = (pv, fv, days, year = 365) => year / days * (fv - pv) / pv;
export const expectedLoss = (pod, rr) => pod * (1 - rr);
export const cprFromSmm = smm => 1 - (1 - smm) ** 12;
export const psaCpr = (psa, month) => psa / 100 * Math.min(0.002 * month, 0.06);
export const priceChange = (dur, conv, dy) => -dur * dy + 0.5 * conv * dy * dy;

const int = (a, b, rnd) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
export const fmt = (x, d = 2) => x.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const pc = (x, d = 2) => fmt(x * 100, d) + " %";

// Chaque exercice : { q, a (nombre), unit, dec, steps[] }
export const DRILLS = [
  { id: "price", m: 6, name: "Prix d'une obligation", make(r) {
    const c = int(2, 8, r) / 100, y = (int(4, 18, r) / 2) / 100, n = int(2, 8, r), m = pick([1, 2], r);
    const a = bondPrice(c, y, n, m);
    return { q: `**Coupon** ${pc(c)} payé ${m === 1 ? "annuellement" : "semestriellement"}, **maturity** ${n} ans, **YTM** ${pc(y)}. Prix pour 100 de **par** ?`, a, unit: "", dec: 3,
      steps: [`N = ${n * m}, I/Y = ${fmt(y / m * 100, 3)}, PMT = ${fmt(c * 100 / m, 3)}, FV = 100`, `PV = ${fmt(a, 3)} (${c > y ? "premium" : c < y ? "discount" : "par"})`] };
  }},
  { id: "current", m: 1, name: "Current yield", make(r) {
    const c = int(2, 9, r), p = int(85, 115, r), a = c / p * 100;
    return { q: `Coupon annuel ${c} %, paiement semestriel, prix ${p}. **Current yield** (en %) ?`, a, unit: "%", dec: 2,
      steps: [`Coupon ANNUEL ÷ prix = ${c} ÷ ${p} = ${fmt(a)} %`] };
  }},
  { id: "convert", m: 7, name: "Conversion de périodicité", make(r) {
    const apr = int(12, 36, r) / 400, [f, t] = pick([[2, 4], [4, 2], [2, 1], [1, 2], [12, 2]], r);
    const a = convertPeriodicity(apr, f, t) * 100;
    return { q: `Un yield de ${pc(apr)} (**periodicity** ${f}) équivaut à quel yield en **periodicity** ${t} (en %) ?`, a, unit: "%", dec: 3,
      steps: [`(1 + ${fmt(apr, 5)}/${f})^${f} = (1 + x/${t})^${t}`, `x = ${fmt(a, 3)} %`] };
  }},
  { id: "accrued", m: 6, name: "Accrued interest", make(r) {
    const c = int(2, 9, r), m = pick([1, 2], r), T = 360 / m, t = int(10, T - 10, r), a = t / T * c / m;
    return { q: `Coupon annuel ${c} %, ${m === 1 ? "annuel" : "semestriel"}, base 30/360, ${t} jours écoulés. **Accrued interest** pour 100 ?`, a, unit: "", dec: 3,
      steps: [`AI = ${t}/${T} × ${fmt(c / m)} = ${fmt(a, 3)}`] };
  }},
  { id: "repo", m: 4, name: "Repo : prix de rachat", make(r) {
    const cash = int(2, 20, r) * 1000000, rate = int(8, 24, r) / 400, d = pick([7, 30, 60, 90], r), a = cash * (1 + rate * d / 360);
    return { q: `**Repo** : cash prêté ${fmt(cash, 0)}, **repo rate** ${pc(rate)}, ${d} jours (base 360). **Repurchase price** ?`, a, unit: "", dec: 0,
      steps: [`${fmt(cash, 0)} × (1 + ${pc(rate)} × ${d}/360) = ${fmt(a, 0)}`] };
  }},
  { id: "tbill", m: 8, name: "Discount rate → add-on yield", make(r) {
    const dr = int(8, 28, r) / 400, d = pick([91, 182, 270], r), p = discountPrice(dr, d), a = addOnRate(p, 100, d) * 100;
    return { q: `T-bill ${d} jours, **discount rate** ${pc(dr)} (base 360). **Bond equivalent yield** (add-on, base 365, en %) ?`, a, unit: "%", dec: 3,
      steps: [`PV = 100 × (1 − ${d}/360 × ${pc(dr)}) = ${fmt(p, 4)}`, `BEY = 365/${d} × (100 − PV)/PV = ${fmt(a, 3)} %`] };
  }},
  { id: "spot", m: 9, name: "Prix avec les spot rates", make(r) {
    const c = int(2, 8, r), z1 = int(4, 8, r) / 2, z2 = z1 + int(1, 3, r) / 2, z3 = z2 + int(1, 3, r) / 2;
    const a = c / (1 + z1 / 100) + c / (1 + z2 / 100) ** 2 + (100 + c) / (1 + z3 / 100) ** 3;
    return { q: `Obligation 3 ans, coupon annuel ${c} %. **Spot rates** : ${fmt(z1, 1)} %, ${fmt(z2, 1)} %, ${fmt(z3, 1)} %. Prix pour 100 ?`, a, unit: "", dec: 3,
      steps: [`${c}/(1+${fmt(z1, 1)} %) + ${c}/(1+${fmt(z2, 1)} %)² + ${100 + c}/(1+${fmt(z3, 1)} %)³`, `= ${fmt(a, 3)}`] };
  }},
  { id: "forward", m: 9, name: "Forward rate", make(r) {
    const a_ = int(1, 3, r), b = a_ + int(1, 2, r), zA = int(4, 10, r) / 200, zB = zA + int(1, 4, r) / 400;
    const a = forwardRate(zA, a_, zB, b) * 100;
    return { q: `**Spot rate** ${a_} an(s) = ${pc(zA)}, spot ${b} ans = ${pc(zB)}. **Forward** ${a_}y${b - a_}y (en %) ?`, a, unit: "%", dec: 3,
      steps: [`(1+${pc(zA)})^${a_} × (1+f)^${b - a_} = (1+${pc(zB)})^${b}`, `f = ${fmt(a, 3)} %`] };
  }},
  { id: "macdur", m: 10, name: "Macaulay duration", make(r) {
    const c = int(2, 8, r) / 100, y = int(2, 8, r) / 100, n = int(2, 4, r), a = macDuration(c, y, n);
    return { q: `Obligation ${n} ans, coupon annuel ${pc(c)}, **YTM** ${pc(y)}. **Macaulay duration** ?`, a, unit: "ans", dec: 3,
      steps: [`PV de chaque flux, poids = PV/prix, somme des (t × poids)`, `MacDur = ${fmt(a, 3)}`] };
  }},
  { id: "moddur", m: 11, name: "Approximate modified duration", make(r) {
    const c = int(2, 8, r) / 100, y = int(3, 8, r) / 100, n = int(5, 15, r), dy = 0.0025;
    const p0 = bondPrice(c, y, n), up = bondPrice(c, y + dy, n), dn = bondPrice(c, y - dy, n), a = (dn - up) / (2 * dy * p0);
    return { q: `PV0 = ${fmt(p0, 4)}. À +25 bp : ${fmt(up, 4)} ; à −25 bp : ${fmt(dn, 4)}. **Approximate modified duration** ?`, a, unit: "", dec: 3,
      steps: [`(PV− − PV+) / (2 × 0,0025 × PV0)`, `= ${fmt(a, 3)}`] };
  }},
  { id: "convexity", m: 12, name: "Variation de prix avec convexity", make(r) {
    const d = int(30, 120, r) / 10, cv = int(20, 180, r), bp = pick([-150, -100, -75, 75, 100, 150], r), a = priceChange(d, cv, bp / 10000) * 100;
    return { q: `**Modified duration** ${fmt(d, 1)}, **convexity** ${cv}, yield ${bp > 0 ? "+" : ""}${bp} bp. Variation de prix (en %, avec signe) ?`, a, unit: "%", dec: 3,
      steps: [`Duration : ${fmt(-d * bp / 100, 3)} %`, `Convexity : ½ × ${cv} × (${fmt(bp / 10000, 4)})² = ${fmt(0.5 * cv * (bp / 10000) ** 2 * 100, 3)} %`, `Total = ${fmt(a, 3)} %`] };
  }},
  { id: "moneydur", m: 11, name: "Money duration", make(r) {
    const v = int(1, 20, r) * 500000, d = int(30, 90, r) / 10, bp = pick([10, 25, 50], r), a = v * d * bp / 10000;
    return { q: `Position (**market value**) ${fmt(v, 0)}, **modified duration** ${fmt(d, 1)}. Perte estimée pour +${bp} bp (montant positif) ?`, a, unit: "", dec: 0,
      steps: [`Money duration = ${fmt(d, 1)} × ${fmt(v, 0)} = ${fmt(d * v, 0)}`, `× ${fmt(bp / 10000, 4)} = ${fmt(a, 0)}`] };
  }},
  { id: "el", m: 14, name: "Expected loss", make(r) {
    const pod = int(2, 16, r) / 200, rr = int(2, 7, r) / 10, a = expectedLoss(pod, rr) * 10000;
    return { q: `**POD** ${pc(pod)}, **recovery rate** ${pc(rr, 0)}. **Expected loss** en bp ?`, a, unit: "bp", dec: 0,
      steps: [`POD × (1 − RR) = ${pc(pod)} × ${pc(1 - rr, 0)} = ${fmt(a, 0)} bp`] };
  }},
  { id: "coverage", m: 16, name: "Ratios de crédit", make(r) {
    const e = int(100, 600, r), i = int(15, 80, r), a = e / i;
    return { q: `**EBIT** ${e}, **interest expense** ${i}. **Interest coverage** (×) ?`, a, unit: "×", dec: 2,
      steps: [`${e} ÷ ${i} = ${fmt(a)}×`] };
  }},
  { id: "cpr", m: 19, name: "SMM → CPR", make(r) {
    const s = int(2, 30, r) / 1000, a = cprFromSmm(s) * 100;
    return { q: `**SMM** = ${pc(s, 1)}. **CPR** (en %) ?`, a, unit: "%", dec: 2,
      steps: [`1 − (1 − ${fmt(s, 3)})^12 = ${fmt(a)} %`] };
  }},
  { id: "psa", m: 19, name: "Benchmark PSA", make(r) {
    const psa = pick([50, 75, 125, 150, 200], r), mo = int(5, 50, r), a = psaCpr(psa, mo) * 100;
    return { q: `${psa} **PSA**, mois ${mo}. **CPR** (en %) ?`, a, unit: "%", dec: 2,
      steps: [`100 PSA au mois ${mo} = ${fmt(Math.min(0.2 * mo, 6))} %`, `× ${psa}/100 = ${fmt(a)} %`] };
  }}
];

// Tolérance : un demi-point de la dernière décimale demandée, avec une petite marge.
export const isCorrect = (input, ex) => Number.isFinite(input) && Math.abs(input - ex.a) <= Math.max(1.2 * 10 ** -Math.min(ex.dec, 2), Math.abs(ex.a) * 0.0005);
export const parseNumber = s => {
  let t = String(s).replace(/[\s\u00a0\u202f%×]/g, "").replace("−", "-");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  return t === "" ? NaN : Number(t);
};
