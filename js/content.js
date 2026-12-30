import p1 from "../content/part1.js";
import p2 from "../content/part2.js";
import p3 from "../content/part3.js";
import p4 from "../content/part4.js";
import p5 from "../content/part5.js";

export const MODULES = [...p1, ...p2, ...p3, ...p4, ...p5];

const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Les identifiants dépendent du texte du titre de la carte (pas de sa position),
// pour que la progression survive aux mises à jour du contenu.
export const CARDS = MODULES.flatMap(m => [
  ...m.t.map(([en, fr]) => ({ id: `m${m.n}-t-${slug(en)}`, m: m.n, type: "term", en, fr })),
  ...m.f.map(([nom, f, quand]) => ({ id: `m${m.n}-f-${slug(nom)}`, m: m.n, type: "formula", nom, f, quand })),
  ...m.u.map(([sit, how]) => ({ id: `m${m.n}-u-${slug(sit)}`, m: m.n, type: "method", sit, how }))
]);

export const QUESTIONS = MODULES.flatMap(m => m.q.map(([q, ok, w1, w2, ex]) =>
  ({ id: `m${m.n}-q-${slug(q)}`, m: m.n, q, ok, choices: [ok, w1, w2], ex })));
