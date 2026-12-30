import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { MODULES, CARDS, QUESTIONS } from "../js/content.js";
import * as C from "../js/calc.js";
import { review, addDays, streak } from "../js/srs.js";

const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test("contenu : 19 modules complets", () => {
  assert.equal(MODULES.length, 19);
  MODULES.forEach((m, i) => {
    assert.equal(m.n, i + 1);
    for (const k of ["e", "t", "u", "p", "q"]) assert.ok(m[k].length, `M${m.n}.${k}`);
    m.q.forEach(q => { assert.equal(q.length, 5); assert.equal(new Set(q.slice(1, 4)).size, 3, q[0]); });
  });
});
test("identifiants uniques", () => {
  for (const list of [CARDS, QUESTIONS]) assert.equal(new Set(list.map(x => x.id)).size, list.length);
});
test("formules", () => {
  near(C.bondPrice(0.05, 0.05, 2), 100);
  near(C.bondPrice(0.04, 0.05, 2), 98.14);
  near(C.macDuration(0, 0.06, 8), 8);
  near(C.convertPeriodicity(0.06, 2, 1) * 100, 6.09);
  near(C.forwardRate(0.03, 1, 0.04, 2) * 100, 5.0097, 0.001);
  near(C.discountPrice(0.05, 180), 97.5);
  near(C.addOnRate(98, 100, 180) * 100, 4.138);
  near(C.expectedLoss(0.02, 0.4), 0.012, 1e-9);
  near(C.cprFromSmm(0.01) * 100, 11.36);
  near(C.psaCpr(100, 15), 0.03, 1e-9);
  near(C.psaCpr(150, 40), 0.09, 1e-9);
  near(C.priceChange(7, 60, 0.01) * 100, -6.7);
});
test("exercices : 500 tirages valides, réponse arrondie acceptée", () => {
  for (const d of C.DRILLS) for (let i = 0; i < 500; i++) {
    const ex = d.make(Math.random);
    assert.ok(Number.isFinite(ex.a), d.id);
    assert.ok(C.isCorrect(Number(ex.a.toFixed(ex.dec)), ex), d.id);
    assert.ok(!C.isCorrect(ex.a + Math.max(2, Math.abs(ex.a) * 0.05), ex), d.id);
  }
});
test("saisie française", () => {
  near(C.parseNumber("10 030 000"), 10030000);
  near(C.parseNumber("−6,7 %"), -6.7);
  near(C.parseNumber("1.000,5"), 1000.5);
  near(C.parseNumber("98.14"), 98.14);
  assert.ok(Number.isNaN(C.parseNumber("")));
});
test("répétition espacée", () => {
  let s = review(undefined, 2, "2026-12-30");
  assert.equal(s.due, "2026-12-31");
  s = review(s, 2, s.due);
  assert.equal(s.due, "2027-01-03");
  assert.equal(review(s, 0, s.due).box, 0);
  assert.equal(addDays("2027-02-28", 1), "2027-03-01");
  assert.equal(streak(["2026-12-28", "2026-12-29"], "2026-12-30"), 2);
  assert.equal(streak(["2026-12-27"], "2026-12-30"), 0);
});
test("hors ligne : tous les fichiers du cache existent, version cohérente", () => {
  const sw = readFileSync("sw.js", "utf8");
  const list = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1]);
  list.filter(f => f !== "./").forEach(f => assert.ok(existsSync(f), f));
  const v = JSON.parse(readFileSync("package.json")).version;
  assert.ok(readFileSync("js/version.js", "utf8").includes(`"${v}"`));
});
