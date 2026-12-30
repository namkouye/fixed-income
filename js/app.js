import { MODULES, CARDS, QUESTIONS } from "./content.js";
import { review, dayString, daysBetween, streak, INTERVALS } from "./srs.js";
import { DRILLS, isCorrect, parseNumber, fmt } from "./calc.js";

const KEY = "cfa-fi";
const fresh = () => ({ schema: 1, cards: {}, q: {}, days: [], read: {}, today: null,
  settings: { newPerDay: 6, reviewMax: 20, direction: "mix", exam: "", module: 0 } });
let memoryOnly = false;
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.schema === 1) return { ...fresh(), ...s, settings: { ...fresh().settings, ...s.settings } };
  } catch { memoryOnly = true; }
  return fresh();
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); memoryOnly = false; } catch { memoryOnly = true; }
}

const $ = sel => document.querySelector(sel);
const view = $("#view");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong class="en" lang="en">$1</strong>').replace(/\n/g, "<br>");
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mod = n => MODULES[n - 1];
const today = () => dayString();

function markStudied() { if (!S.days.includes(today())) S.days.push(today()); save(); }
function todayLog() {
  if (!S.today || S.today.day !== today()) S.today = { day: today(), newIds: [], reviews: 0, q: 0, qok: 0, drill: 0, done: false };
  return S.today;
}
// Module en cours : choisi dans les réglages, sinon le premier non entièrement découvert.
function currentModule() {
  if (S.settings.module) return S.settings.module;
  const m = MODULES.find(m => CARDS.some(c => c.m === m.n && !S.cards[c.id]));
  return m ? m.n : MODULES.length;
}
const dueCards = () => CARDS.filter(c => S.cards[c.id] && S.cards[c.id].due <= today());
function newCards(limit) {
  const start = currentModule();
  return CARDS.filter(c => !S.cards[c.id] && c.m >= start).slice(0, Math.max(0, limit));
}
const seenModules = () => new Set([currentModule(), ...CARDS.filter(c => S.cards[c.id]).map(c => c.m)]);
function mastery(n) {
  const cs = CARDS.filter(c => c.m === n), qs = QUESTIONS.filter(q => q.m === n);
  const c = cs.reduce((a, x) => a + Math.min(S.cards[x.id]?.box || 0, 4) / 4, 0);
  const q = qs.filter(x => S.q[x.id]?.last).length;
  return Math.round(100 * (c + q) / (cs.length + qs.length));
}
function pickQuestions(n, modules) {
  const pool = QUESTIONS.filter(q => modules.has(q.m));
  // priorité : ratées, puis jamais vues, puis les plus anciennes
  const rank = q => { const s = S.q[q.id]; return !s ? 1 : !s.last ? 0 : 2; };
  return shuffle(pool).sort((a, b) => rank(a) - rank(b) || (S.q[a.id]?.at || "").localeCompare(S.q[b.id]?.at || "")).slice(0, n);
}

/* ---------- Composants d'exercice ---------- */
function cardFaces(c) {
  if (c.type === "formula") return { kind: "Formule", front: `<p class="prompt">${rich(c.nom)}</p><p class="hint">Écris la formule de tête, puis vérifie.</p>`, back: `<pre class="formula">${esc(c.f)}</pre>${c.quand ? `<p>${rich(c.quand)}</p>` : ""}` };
  if (c.type === "method") return { kind: "Comment l'utiliser", front: `<p class="prompt">${rich(c.sit)}</p><p class="hint">Quelle est ta démarche ?</p>`, back: `<p>${rich(c.how)}</p>` };
  const d = S.settings.direction, reverse = d === "fr" || (d === "mix" && (S.cards[c.id]?.reps || 0) % 2 === 1);
  return reverse
    ? { kind: "Quel est le terme anglais ?", front: `<p class="prompt">${rich(c.fr)}</p>`, back: `<p class="prompt"><strong class="en" lang="en">${esc(c.en)}</strong></p>` }
    : { kind: "Définis ce terme", front: `<p class="prompt"><strong class="en" lang="en">${esc(c.en)}</strong></p>`, back: `<p>${rich(c.fr)}</p>` };
}

function showCard(c, onGrade, head) {
  const f = cardFaces(c);
  view.innerHTML = `${head}
    <article class="card"><p class="kicker">M${c.m} · ${f.kind}</p>${f.front}<div id="back" hidden><hr>${f.back}</div></article>
    <div class="actions" id="act"><button class="btn primary" id="flip">Voir la réponse</button></div>`;
  $("#flip").onclick = () => {
    $("#back").hidden = false;
    const st = S.cards[c.id];
    const label = g => { const d = daysBetween(today(), review(st, g, today()).due); return d === 0 ? "maintenant" : `${d} j`; };
    $("#act").innerHTML = [["À revoir", 0, "bad"], ["Difficile", 1, "mid"], ["Je sais", 2, "good"]]
      .map(([t, g, k]) => `<button class="btn ${k}" data-g="${g}">${t}<small>${label(g)}</small></button>`).join("");
    $("#act").querySelectorAll("button").forEach(b => b.onclick = () => {
      const g = Number(b.dataset.g), log = todayLog();
      if (!S.cards[c.id]) log.newIds.push(c.id);
      S.cards[c.id] = review(S.cards[c.id], g, today());
      log.reviews++; markStudied(); onGrade(g);
    });
  };
}

function showQuestion(q, onDone, head) {
  const choices = shuffle(q.choices);
  view.innerHTML = `${head}
    <article class="card"><p class="kicker">M${q.m} · Question type examen</p><p class="prompt">${rich(q.q)}</p>
    <div class="choices">${choices.map((c, i) => `<button class="choice" data-i="${i}"><b>${"ABC"[i]}</b><span>${rich(c)}</span></button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></article><div class="actions" id="act"></div>`;
  view.querySelectorAll(".choice").forEach(b => b.onclick = () => {
    const ok = choices[b.dataset.i] === q.ok, log = todayLog();
    view.querySelectorAll(".choice").forEach(x => { x.disabled = true; if (choices[x.dataset.i] === q.ok) x.classList.add("good"); });
    if (!ok) b.classList.add("bad");
    S.q[q.id] = { last: ok, at: new Date().toISOString(), n: (S.q[q.id]?.n || 0) + 1 };
    log.q++; if (ok) log.qok++; markStudied();
    $("#fb").innerHTML = `<p class="verdict ${ok ? "good" : "bad"}">${ok ? "Correct" : "Incorrect"}</p><p>${rich(q.ex)}</p>`;
    $("#act").innerHTML = `<button class="btn primary">Continuer</button>`;
    $("#act button").onclick = () => onDone(ok);
  });
}

function showDrill(d, onDone, head, again) {
  const ex = d.make(Math.random);
  view.innerHTML = `${head}
    <article class="card"><p class="kicker">M${d.m} · Calcul · ${esc(d.name)}</p><p class="prompt">${rich(ex.q)}</p>
    <form id="form" autocomplete="off"><label for="ans">Ta réponse ${ex.unit ? `(${ex.unit})` : ""}</label>
    <div class="row"><input id="ans" inputmode="text" enterkeyhint="done"><button class="btn primary" type="submit">Vérifier</button></div></form>
    <div id="fb" aria-live="polite"></div></article><div class="actions" id="act"><button class="btn" id="give">Voir la solution</button></div>`;
  const reveal = ok => {
    $("#form button").disabled = true; $("#ans").disabled = true;
    todayLog().drill++; markStudied();
    $("#fb").innerHTML = `<p class="verdict ${ok ? "good" : "bad"}">${ok ? "Correct" : "Réponse"} : ${fmt(ex.a, ex.dec)} ${ex.unit}</p><ol class="steps">${ex.steps.map(s => `<li>${rich(s)}</li>`).join("")}</ol>`;
    $("#act").innerHTML = (again ? `<button class="btn" id="again">Autres valeurs</button>` : "") + `<button class="btn primary" id="next">Continuer</button>`;
    $("#next").onclick = () => onDone(ok);
    if (again) $("#again").onclick = again;
  };
  $("#form").onsubmit = e => {
    e.preventDefault();
    const v = parseNumber($("#ans").value);
    if (!Number.isFinite(v)) { $("#fb").innerHTML = `<p class="hint">Entre un nombre, par exemple 3,25.</p>`; return; }
    reveal(isCorrect(v, ex));
  };
  $("#give").onclick = () => reveal(false);
}

/* ---------- Séance du jour ---------- */
function buildSession() {
  const log = todayLog();
  const due = shuffle(dueCards()).slice(0, S.settings.reviewMax);
  const fresh_ = newCards(S.settings.newPerDay - log.newIds.length);
  const mods = seenModules();
  fresh_.forEach(c => mods.add(c.m));
  const items = [];
  const cm = fresh_[0]?.m || currentModule();
  items.push({ k: "lesson", m: cm });
  due.forEach(c => items.push({ k: "card", c }));
  fresh_.forEach(c => items.push({ k: "card", c }));
  pickQuestions(3, mods).forEach(q => items.push({ k: "q", q }));
  const drills = DRILLS.filter(d => mods.has(d.m));
  if (drills.length) items.push({ k: "drill", d: shuffle(drills)[0] });
  return items;
}

let session = null;
function runSession() {
  if (!session) return go("#/");
  const { items, i } = session;
  if (i >= items.length) {
    const log = todayLog(); log.done = true; markStudied();
    const n = session.answered, ok = session.ok; session = null;
    view.innerHTML = `<section class="hero"><p class="kicker">Séance terminée</p><h1>${streak(S.days, today())} jour(s) d'affilée</h1>
      <p>${n ? `${ok} bonne(s) réponse(s) sur ${n} en questions et calculs.` : "Cartes révisées."} Reviens demain : la mémoire se construit par l'espacement.</p>
      <a class="btn primary" href="#/">Retour à l'accueil</a></section>`;
    return;
  }
  const item = items[i];
  const head = `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${i}"><span style="width:${100 * i / items.length}%"></span></div>
    <p class="count">${i + 1} / ${items.length} <a href="#/">Quitter</a></p>`;
  const next = () => { session.i++; runSession(); window.scrollTo(0, 0); };
  const score = ok => { session.answered++; if (ok) session.ok++; next(); };
  if (item.k === "card") showCard(item.c, g => { if (g === 0) items.push({ k: "card", c: item.c }); next(); }, head);
  else if (item.k === "q") showQuestion(item.q, score, head);
  else if (item.k === "drill") showDrill(item.d, score, head);
  else {
    const m = mod(item.m), idx = daysBetween("2026-01-01", today());
    const pick = (arr, k = 0) => arr[((idx + k) % arr.length + arr.length) % arr.length];
    view.innerHTML = `${head}<article class="card"><p class="kicker">M${m.n} · L'essentiel du jour</p><h2>${esc(m.titre)}</h2>
      <p>${rich(pick(m.e))}</p><p>${rich(pick(m.e, 1))}</p><div class="trap"><b>Piège</b><p>${rich(pick(m.p))}</p></div>
      <p><a href="#/module/${m.n}">Ouvrir la fiche complète</a></p></article>
      <div class="actions"><button class="btn primary">J'ai compris, à moi de jouer</button></div>`;
    $(".actions button").onclick = next;
  }
}

/* ---------- Pages ---------- */
function home() {
  const log = todayLog(), due = dueCards().length;
  const nb = newCards(S.settings.newPerDay - log.newIds.length).length;
  const m = mod(currentModule()), st = streak(S.days, today());
  const unseen = CARDS.filter(c => !S.cards[c.id]).length;
  let exam = "";
  if (S.settings.exam) {
    const d = daysBetween(today(), S.settings.exam);
    if (d > 0) exam = `<p class="note">Examen dans <b>${d} jours</b>. Rythme conseillé : au moins <b>${Math.max(1, Math.ceil(unseen / Math.max(1, d - 14)))} nouvelles cartes par jour</b> pour garder les 2 dernières semaines en révision.</p>`;
  }
  const minutes = Math.max(3, Math.round((Math.min(due, S.settings.reviewMax) * 15 + nb * 30 + 3 * 60 + 90) / 60));
  view.innerHTML = `<section class="hero"><p class="kicker">CFA Level I · Fixed Income</p>
    <h1>${log.done ? "Objectif du jour atteint" : "Ta séance du jour"}</h1>
    <p>Environ ${minutes} minutes : une fiche, ${Math.min(due, S.settings.reviewMax) + nb} cartes, 3 questions et 1 calcul.</p>
    <button class="btn primary big" id="start">${log.done ? "Faire une séance bonus" : "Commencer"}</button></section>
    <dl class="stats"><div><dt>Série</dt><dd>${st} j</dd></div><div><dt>À réviser</dt><dd>${due}</dd></div><div><dt>Nouvelles</dt><dd>${nb}</dd></div></dl>
    ${exam}${memoryOnly ? `<p class="note">Le stockage du navigateur est bloqué : la progression sera perdue à la fermeture.</p>` : ""}
    <a class="modrow" href="#/module/${m.n}"><span class="num">${m.n}</span><span><b>Module en cours</b><br>${esc(m.titre)}</span><span class="pct">${mastery(m.n)} %</span></a>`;
  $("#start").onclick = () => { session = { items: buildSession(), i: 0, ok: 0, answered: 0 }; go("#/session"); };
}

function modulesPage() {
  view.innerHTML = `<h1>Les 19 modules</h1><ul class="list">${MODULES.map(m => `<li><a class="modrow" href="#/module/${m.n}">
    <span class="num">${m.n}</span><span><b>${esc(m.titre)}</b><br><span lang="en" class="sub">${esc(m.title)}</span>
    <span class="meter"><i style="width:${mastery(m.n)}%"></i></span></span><span class="pct">${mastery(m.n)} %</span></a></li>`).join("")}</ul>`;
}

function modulePage(n, tab = "essentiel") {
  const m = mod(n);
  if (!m) return go("#/modules");
  const tabs = [["essentiel", "Essentiel"], ["termes", "Termes"], ["formules", "Formules"], ["usage", "Utiliser"], ["quiz", "Quiz"]];
  let body = "";
  if (tab === "essentiel") body = `<ul class="points">${m.e.map(x => `<li>${rich(x)}</li>`).join("")}</ul><div class="trap"><b>Pièges à éviter</b><ul>${m.p.map(x => `<li>${rich(x)}</li>`).join("")}</ul></div>`;
  if (tab === "termes") body = `<dl class="terms">${m.t.map(([en, fr]) => `<div><dt><strong class="en" lang="en">${esc(en)}</strong></dt><dd>${rich(fr)}</dd></div>`).join("")}</dl>`;
  if (tab === "formules") body = m.f.length ? m.f.map(([nom, f, q]) => `<article class="card"><h3>${rich(nom)}</h3><pre class="formula">${esc(f)}</pre>${q ? `<p>${rich(q)}</p>` : ""}</article>`).join("") : `<p>Ce module est conceptuel : pas de formule à mémoriser.</p>`;
  if (tab === "usage") {
    const ds = DRILLS.filter(d => d.m === n);
    body = m.u.map(([s, h]) => `<article class="card"><h3>${rich(s)}</h3><p>${rich(h)}</p></article>`).join("")
      + ds.map(d => `<a class="btn" href="#/calcul/${d.id}">S'exercer : ${esc(d.name)}</a>`).join("");
  }
  if (tab === "quiz") body = `<p>${m.q.length} questions à 3 choix, comme à l'examen.</p><button class="btn primary" id="quiz">Lancer le quiz</button>`;
  view.innerHTML = `<p class="kicker"><a href="#/modules">Modules</a> · ${n}/19</p><h1>${esc(m.titre)}</h1><p class="sub" lang="en">${esc(m.title)}</p>
    <nav class="tabs">${tabs.map(([k, t]) => `<a href="#/module/${n}/${k}" ${k === tab ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>${body}
    <div class="pager">${n > 1 ? `<a href="#/module/${n - 1}">← Module ${n - 1}</a>` : "<span></span>"}${n < MODULES.length ? `<a href="#/module/${n + 1}">Module ${n + 1} →</a>` : ""}</div>`;
  const b = $("#quiz");
  if (b) b.onclick = () => runQuiz(n, shuffle(QUESTIONS.filter(q => q.m === n)), 0, 0);
}

function runQuiz(n, qs, i, ok) {
  if (i >= qs.length) {
    view.innerHTML = `<section class="hero"><p class="kicker">Quiz du module ${n}</p><h1>${ok} / ${qs.length}</h1>
      <p>${ok / qs.length >= 0.7 ? "Bon niveau. Vise la régularité." : "Relis la fiche, les questions ratées reviendront en priorité."}</p>
      <a class="btn primary" href="#/module/${n}/essentiel">Retour au module</a></section>`;
    view.querySelector("a").onclick = () => setTimeout(route);
    return;
  }
  showQuestion(qs[i], good => runQuiz(n, qs, i + 1, ok + (good ? 1 : 0)), `<p class="count">${i + 1} / ${qs.length} <a href="#/module/${n}/essentiel">Quitter</a></p>`);
}

function calcPage(id) {
  const d = DRILLS.find(x => x.id === id);
  if (d) return showDrill(d, () => go("#/calcul"), `<p class="count"><a href="#/calcul">← Tous les exercices</a></p>`, () => calcPage(id));
  view.innerHTML = `<h1>Calculs</h1><p>Les valeurs changent à chaque essai. Garde ta calculatrice à portée de main.</p>
    <ul class="list">${[...DRILLS].sort((a, b) => a.m - b.m).map(d => `<li><a class="modrow" href="#/calcul/${d.id}"><span class="num">${d.m}</span><span><b>${esc(d.name)}</b></span><span class="pct">→</span></a></li>`).join("")}</ul>`;
}

function progressPage() {
  const seen = CARDS.filter(c => S.cards[c.id]);
  const solid = seen.filter(c => S.cards[c.id].box >= 3).length;
  const qs = Object.values(S.q), ok = qs.filter(x => x.last).length;
  const o = S.settings;
  view.innerHTML = `<h1>Progrès</h1>
    <dl class="stats"><div><dt>Cartes vues</dt><dd>${seen.length}/${CARDS.length}</dd></div><div><dt>Acquises</dt><dd>${solid}</dd></div><div><dt>QCM réussis</dt><dd>${ok}/${QUESTIONS.length}</dd></div></dl>
    <p class="hint">Une carte est « acquise » quand son intervalle atteint ${INTERVALS[3]} jours.</p>
    <h2>Réglages</h2><form id="opts" class="opts">
    <label>Nouvelles cartes par jour<input type="number" name="newPerDay" min="0" max="40" value="${o.newPerDay}"></label>
    <label>Révisions maximum par séance<input type="number" name="reviewMax" min="5" max="100" value="${o.reviewMax}"></label>
    <label>Date de l'examen<input type="date" name="exam" value="${esc(o.exam)}"></label>
    <label>Module en cours<select name="module"><option value="0">Automatique (dans l'ordre)</option>${MODULES.map(m => `<option value="${m.n}" ${o.module === m.n ? "selected" : ""}>${m.n}. ${esc(m.titre)}</option>`).join("")}</select></label>
    <label>Sens des cartes de vocabulaire<select name="direction">${[["mix", "Alterné"], ["en", "Anglais → français"], ["fr", "Français → anglais"]].map(([v, t]) => `<option value="${v}" ${o.direction === v ? "selected" : ""}>${t}</option>`).join("")}</select></label></form>
    <h2>Sauvegarde</h2><p>La progression reste sur cet appareil. Exporte-la de temps en temps, surtout avant de changer de téléphone.</p>
    <div class="actions"><button class="btn" id="exp">Exporter</button><label class="btn" for="imp">Importer</label><input id="imp" type="file" accept=".json,application/json" hidden></div>
    <div class="actions"><button class="btn bad" id="reset">Remettre à zéro</button></div>
    <p id="msg" role="status"></p><p class="hint">Version ${self.APP_VERSION}</p>`;
  $("#opts").onsubmit = e => e.preventDefault();
  $("#opts").onchange = e => {
    const { name, value } = e.target;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, Math.round(Number(v) || 0)));
    o[name] = name === "newPerDay" ? clamp(value, 0, 40) : name === "reviewMax" ? clamp(value, 5, 100) : name === "module" ? Number(value) : value;
    save(); $("#msg").textContent = "Réglage enregistré.";
  };
  $("#exp").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" }));
    a.download = `cfa-progression-${today()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#imp").onchange = async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      const isObj = x => x && typeof x === "object" && !Array.isArray(x);
      if (d.schema !== 1 || !isObj(d.cards) || !isObj(d.q) || !Array.isArray(d.days)) throw new Error();
      S = { ...fresh(), ...d, settings: { ...fresh().settings, ...d.settings } };
      save(); progressPage(); $("#msg").textContent = "Progression importée.";
    } catch { $("#msg").textContent = "Ce fichier n'est pas une sauvegarde valide de l'application."; }
  };
  let armed = false;
  $("#reset").onclick = e => {
    if (!armed) { armed = true; e.target.textContent = "Toucher encore pour tout effacer"; return; }
    S = fresh(); save(); progressPage();
  };
}

/* ---------- Navigation ---------- */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  const [, page = "", a, b] = location.hash.split("/");
  if (page === "session") runSession();
  else if (page === "modules") modulesPage();
  else if (page === "module") modulePage(Number(a), b);
  else if (page === "calcul") calcPage(a);
  else if (page === "progres") progressPage();
  else home();
  const tab = page === "module" ? "modules" : page === "session" ? "" : page;
  document.querySelectorAll(".nav a").forEach(x => x.toggleAttribute("aria-current", x.dataset.p === tab));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(reg => {
    const offer = () => {
      if (!reg.waiting || !had) return;
      $("#update").hidden = false;
      $("#update button").onclick = () => reg.waiting.postMessage("skip");
    };
    offer();
    reg.addEventListener("updatefound", () => reg.installing.addEventListener("statechange", offer));
  }).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !reloaded) { reloaded = true; location.reload(); } });
}
