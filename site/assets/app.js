/* pc2ac · Physique-chimie 2AC · application (one page, hash routes, progress kept in this browser only) */
(() => {
'use strict';
// ordre d'affichage aléatoire des choix (Vrai/Faux et Oui/Non restent en place) ; les indices ne changent pas
function mixIdx(options) {
  const a = options.map((_, i) => i);
  if (options.every(o => /^\s*(vrai|faux|oui|non)\b/i.test(o.fr || ''))) return a;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const PC = window.PC2AC = window.PC2AC || {};
PC.lessons = PC.lessons || [];
PC.sims = PC.sims || {};

/* ---------- text helpers ---------- */
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* Latin runs inside Arabic go into an LTR isolate (same rule as the lesson engine) */
const iso = t => {
  const raw = String(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); let out = '', i = 0;
  raw.replace(/[A-Za-z0-9√(−αδπρΩ][A-Za-z0-9'/²³¹⁰-⁹⁺⁻₀-₉·=+\-−×÷√,.();°αδπρΩ∥→≈≤≥<>≠% ]*[A-Za-z0-9'²³¹⁰-⁹⁺⁻₀-₉)°αδπρΩ%]/g, (m, at) => { let a = 0, b = m.length; const n = c => m.slice(a, b).split(c).length - 1; while (b > a && m[b - 1] === ')' && n(')') > n('(')) b--; while (a < b && m[a] === '(' && n('(') > n(')')) a++; if (b - a < 2) return m; out += esc(raw.slice(i, at + a)) + `<bdi dir="ltr" class="lt">${esc(m.slice(a, b))}</bdi>`; i = at + b; return m; });
  return out + esc(raw.slice(i));
};
const br = h => h.replace(/\n/g, '<br>');
const fr = o => br(esc(o && o.fr != null ? o.fr : o));
const ar = o => (o && o.ar ? br(iso(o.ar)) : '');
const both = (o, tag = 'p') => `<${tag}>${fr(o)}</${tag}>${o && o.ar ? `<${tag} class="ar">${ar(o)}</${tag}>` : ''}`;
const nf = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace('.', ',');
const $ = (s, r = document) => r.querySelector(s);
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
PC.util = { esc, iso, nf, both, fr, ar };

/* ---------- progress (this browser only; no name, no server) ---------- */
const KEY = 'pc2ac.v1';
const today = () => new Date().toISOString().slice(0, 10);
const blank = () => ({ xp: 0, done: {}, quiz: {}, flags: {}, badges: [], days: [], todayCount: 0, todayDate: '' });
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* storage off: progress lives until the tab closes */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const prefs = (() => { try { return JSON.parse(localStorage.getItem('pc2ac.prefs') || '{}'); } catch (e) { return {}; } })();
const savePrefs = () => { try { localStorage.setItem('pc2ac.prefs', JSON.stringify(prefs)); } catch (e) {} };

const LEVELS = [
  { at: 0, fr: 'Débutant', ar: 'مبتدئ' },
  { at: 120, fr: 'Explorateur', ar: 'مستكشف' },
  { at: 320, fr: 'Inventeur', ar: 'مخترع' },
  { at: 640, fr: 'Physicien', ar: 'عالِم فيزياء' },
];
const level = xp => { let i = 0; LEVELS.forEach((l, k) => { if (xp >= l.at) i = k; }); return i; };

const SESS = [
  { key: 'hook', fr: 'Étincelle', ar: 'شرارة الفضول', d: { fr: 'Une énigme du quotidien', ar: 'لغز من الحياة اليومية' }, min: 2 },
  { key: 'lab', fr: 'Labo', ar: 'المختبر', d: { fr: 'Comprendre en manipulant', ar: 'نفهم بالتجريب' }, min: 8 },
  { key: 'lex', fr: 'Lexique', ar: 'المعجم', d: { fr: 'Les mots du cours, FR et AR', ar: 'مصطلحات الدرس بالفرنسية والعربية' }, min: 3 },
  { key: 'quiz', fr: 'Quiz', ar: 'اختبار سريع', d: { fr: 'Cinq questions, une explication chacune', ar: 'خمسة أسئلة مع شرح كل جواب' }, min: 4 },
  { key: 'memo', fr: 'Mémo', ar: 'الخلاصة', d: { fr: 'L’essentiel à retenir', ar: 'ما يجب حفظه' }, min: 2 },
];

const BADGES = [
  { id: 'first', fr: 'Première leçon terminée', ar: 'أول درس مكتمل', test: () => doneLessons() >= 1 },
  { id: 'mol', fr: 'Molécules construites', ar: 'بنيت الجزيئات', test: () => !!S.flags.molLab },
  { id: 'eq', fr: 'Cinq équations équilibrées', ar: 'خمس معادلات موزونة', test: () => (S.flags.eqBalanced || 0) >= 5 },
  { id: 'perfect', fr: 'Quiz sans faute', ar: 'اختبار بلا خطأ', test: () => Object.values(S.quiz).some(q => q.best === q.n && q.n > 0) },
  { id: 'streak3', fr: 'Trois jours d’affilée', ar: 'ثلاثة أيام متتالية', test: () => streak() >= 3 },
  { id: 'sem1', fr: 'Semestre 1 terminé', ar: 'الأسدوس الأول مكتمل', test: () => PC.lessons.filter(l => l.sem === 1 && !l.soon).every(l => lessonDone(l.id)) && PC.lessons.some(l => l.sem === 1 && !l.soon) },
];

const sessDone = (id, k) => !!(S.done[id] && S.done[id][k]);
const lessonDone = id => SESS.every((_, k) => sessDone(id, k));
const doneLessons = () => PC.lessons.filter(l => lessonDone(l.id)).length;
const totalSessions = () => PC.lessons.length * SESS.length;
const doneSessions = () => PC.lessons.reduce((a, l) => a + SESS.filter((_, k) => sessDone(l.id, k)).length, 0);
function streak() {
  const set = new Set(S.days); let n = 0; const d = new Date();
  for (;;) { const k = d.toISOString().slice(0, 10); if (!set.has(k)) break; n++; d.setDate(d.getDate() - 1); }
  return n;
}
function gain(xp, msg) {
  const before = level(S.xp); S.xp += xp; save(); paintBar();
  const after = level(S.xp);
  toast(after > before ? `+${xp} XP · Niveau ${LEVELS[after].fr} · ${LEVELS[after].ar}` : `+${xp} XP${msg ? ' · ' + msg : ''}`);
  if (after > before) burst();
}
function completeSession(id, k) {
  if (sessDone(id, k)) return;
  (S.done[id] = S.done[id] || [])[k] = true;
  const d = today();
  if (S.todayDate !== d) { S.todayDate = d; S.todayCount = 0; }
  S.todayCount++; if (!S.days.includes(d)) S.days.push(d); S.days = S.days.slice(-60);
  save(); gain(10, SESS[k].fr);
  if (lessonDone(id)) { setTimeout(() => { gain(20, 'Leçon terminée'); burst(); }, 900); }
  checkBadges();
}
function checkBadges() {
  BADGES.forEach(b => { if (!S.badges.includes(b.id) && b.test()) { S.badges.push(b.id); save(); setTimeout(() => toast(`Badge · ${b.fr} · ${b.ar}`), 1800); } });
}
PC.flag = (name, val) => { S.flags[name] = val === undefined ? true : val; save(); checkBadges(); };
PC.flagGet = name => S.flags[name];

/* ---------- toast and a short burst of atoms ---------- */
let toastT;
function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600);
}
function burst() {
  if (reduce()) return;
  const c = document.createElement('canvas'); c.className = 'burst'; document.body.append(c);
  const W = c.width = innerWidth * devicePixelRatio, H = c.height = innerHeight * devicePixelRatio, g = c.getContext('2d');
  const cols = ['#2BB6D6', '#E9A23B', '#3DAE7C', '#8C7BF0'];
  const P = Array.from({ length: 46 }, () => ({ x: W / 2, y: H * 0.62, vx: (Math.random() - .5) * 14 * devicePixelRatio, vy: (-Math.random() * 13 - 4) * devicePixelRatio, r: (3 + Math.random() * 5) * devicePixelRatio, c: cols[Math.random() * 4 | 0] }));
  let t = 0;
  (function f() {
    g.clearRect(0, 0, W, H); t++;
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .45 * devicePixelRatio; g.globalAlpha = Math.max(0, 1 - t / 70); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); });
    if (t < 70) requestAnimationFrame(f); else c.remove();
  })();
}

/* ---------- chrome ---------- */
function applyPrefs() {
  const dark = prefs.theme ? prefs.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.body.classList.toggle('noar', prefs.ar === false);
  $('#theme').setAttribute('aria-pressed', String(dark));
  $('#arbtn').setAttribute('aria-pressed', String(prefs.ar !== false));
}
function paintBar() {
  const i = level(S.xp), L = LEVELS[i], N = LEVELS[i + 1];
  $('#lvl').textContent = L.fr;
  $('#lvlar').textContent = L.ar;
  $('#pts').textContent = S.xp + ' XP';
  const p = N ? (S.xp - L.at) / (N.at - L.at) : 1;
  $('#meter i').style.width = Math.round(p * 100) + '%';
  $('#meter').setAttribute('aria-valuenow', String(Math.round(p * 100)));
}

/* periodic-table tile with its five electrons (the sessions) */
function shell(id, f) {
  const n = SESS.length, R = 15, pts = SESS.map((_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n; return [20 + R * Math.cos(a), 20 + R * Math.sin(a)]; });
  return `<svg class="shell" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle class="orb" cx="20" cy="20" r="${R}"/><circle class="nuc" cx="20" cy="20" r="3.2"/>${pts.map(([x, y], k) => `<circle class="e${id && sessDone(id, k) ? ' on' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`).join('')}</svg>`;
}
function tile(l, tag = 'a') {
  const href = l.soon ? '' : ` href="#/l/${l.id}"`;
  const done = SESS.filter((_, k) => sessDone(l.id, k)).length;
  return `<${tag} class="tile ${l.fam}${l.soon ? ' soon' : ''}"${tag === 'a' ? href : ''} aria-label="${esc(l.n + '. ' + l.title.fr)}${l.soon ? ' (bientôt)' : ` · ${done} sur 5`}">
    ${shell(l.soon ? null : l.id)}
    <div><div class="z">${l.n}</div><div class="sym">${esc(l.sym)}</div></div>
    <div><div class="nm">${esc(l.title.fr)}</div><div class="ar">${iso(l.title.ar)}</div></div></${tag}>`;
}

/* ---------- views ---------- */
const view = () => $('#view');
function nextStep(only) {
  for (const l of only ? [only] : PC.lessons.filter(x => !x.soon)) { const k = SESS.findIndex((_, j) => !sessDone(l.id, j)); if (k >= 0) return { l, k }; }
  return null;
}
const startBtn = (n, withName) => n ? `<a class="btn primary start" href="#/l/${n.l.id}/${n.k + 1}">${doneSessions() ? 'Continuer <span class="ar">تابع</span>' : 'Commencer ici <span class="ar">ابدأ من هنا</span>'}${withName ? `<small>${esc(n.l.n + '. ' + n.l.title.fr)} · ${esc(SESS[n.k].fr)}</small>` : ''}</a>` : '';
function home() {
  const pct = Math.round(doneSessions() / Math.max(1, totalSessions()) * 100);
  const sem = s => PC.lessons.filter(l => l.sem === s);
  view().innerHTML = `
  <section class="hero wrap">
    <h1>Physique-chimie,<br>2<sup>e</sup> année collège</h1>
    <p class="ar">الفيزياء والكيمياء، السنة الثانية إعدادي (مسار دولي)</p>
    <p>Chaque leçon est un élément du tableau. Ses cinq électrons sont cinq séances courtes : une énigme, un labo, le lexique, un quiz, un mémo.</p>
    <p class="ar">كل درس عنصر في الجدول، وإلكتروناته الخمسة خمس حصص قصيرة: لغز، مختبر، معجم، اختبار، خلاصة.</p>
    ${startBtn(nextStep(), true)}
    <div class="stats">
      <div class="stat"><b>${pct} %</b><span>du programme</span></div>
      <div class="stat"><b>${S.todayDate === today() ? S.todayCount : 0}</b><span>séances aujourd’hui</span></div>
      <div class="stat"><b>${streak()}</b><span>jour${streak() > 1 ? 's' : ''} d’affilée</span></div>
    </div>
  </section>
  <section class="wrap">
    <div class="sem"><h2>Semestre 1 · La matière</h2><small class="ar">الأسدوس الأول: المادة</small></div>
    <div class="table">${sem(1).map(l => tile(l)).join('')}</div>
    <div class="sem"><h2>Semestre 2 · Lumière et électricité</h2><small class="ar">الأسدوس الثاني: الضوء والكهرباء</small></div>
    <div class="table">${sem(2).map(l => tile(l)).join('')}</div>
    <div class="sem"><h2>Badges</h2><small class="ar">الأوسمة</small></div>
    <div class="badges">${BADGES.map(b => `<div class="badge${S.badges.includes(b.id) ? ' on' : ''}">${badgeIcon(S.badges.includes(b.id))}<div>${esc(b.fr)}<div class="ar">${iso(b.ar)}</div></div></div>`).join('')}</div>
  </section>
  <footer class="wrap">Ta progression reste dans ce navigateur, sans nom ni compte. <span class="ar">يبقى تقدمك في هذا المتصفح فقط، بلا اسم ولا حساب.</span><br><button class="reset" id="reset" type="button">Effacer ma progression</button></footer>`;
  $('#reset').onclick = () => { if (confirmReset()) { S = blank(); save(); paintBar(); home(); } };
}
let resetArm = 0;
function confirmReset() { // two taps instead of a blocking dialog
  if (Date.now() - resetArm < 4000) return true;
  resetArm = Date.now(); toast('Touche encore pour tout effacer · اضغط مرة أخرى للمسح'); return false;
}
function badgeIcon(on) {
  return `<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="none" stroke="${on ? 'var(--env-t)' : 'var(--line)'}" stroke-width="2"/><ellipse cx="15" cy="15" rx="12" ry="5" fill="none" stroke="${on ? 'var(--env-t)' : 'var(--line)'}" stroke-width="1.4" transform="rotate(60 15 15)"/><circle cx="15" cy="15" r="3" fill="${on ? 'var(--env-t)' : 'var(--line)'}"/></svg>`;
}

// leçons parlées avec missions, ajoutées à côté des cinq séances
const PLUS = { reaction: 'plus/reaction/' };
const plusCard = l => PLUS[l.id] ? `<a class="plus" href="${PLUS[l.id]}"><b class="ar" lang="ar">▶ الدرس بالصوت والمهام</b><span>La leçon parlée, avec des missions</span></a>` : '';

function lessonPage(l) {
  view().innerHTML = `
  <section class="wrap">
    <a class="back" href="#/">← Toutes les leçons</a>
    <div class="lhead">${tile(l, 'div')}<div><h1>${esc(l.title.fr)}</h1><p class="ar">${iso(l.title.ar)}</p></div></div>
    ${startBtn(nextStep(l))}
    ${plusCard(l)}
    <ol class="path">${SESS.map((s, k) => `<li><a href="#/l/${l.id}/${k + 1}" class="${sessDone(l.id, k) ? 'done' : ''}">
      <span class="k">${sessDone(l.id, k) ? '✓' : k + 1}</span>
      <span><span class="t">${s.fr}</span> <span class="ar" style="display:inline">${s.ar}</span><br><span class="d">${s.d.fr}</span><span class="ar d">${s.d.ar}</span></span>
      <span class="min">${s.min} min</span></a></li>`).join('')}</ol>
  </section>`;
}

function sessionPage(l, k) {
  const s = SESS[k];
  view().innerHTML = `
  <section class="wrap">
    <a class="back" href="#/l/${l.id}">← ${esc(l.title.fr)}</a>
    <div class="steps" aria-hidden="true">${SESS.map((_, j) => `<i class="${j === k ? 'cur' : sessDone(l.id, j) ? 'done' : ''}"></i>`).join('')}</div>
    <div class="panel" id="sess"><p class="kicker">Séance ${k + 1} sur 5 · ${s.fr} <span class="ar" style="display:inline">· ${s.ar}</span></p><div id="body"></div></div>
    <div class="actions" id="nav"></div>
    ${k === 0 ? plusCard(l) : ''}
  </section>`;
  const finish = () => { completeSession(l.id, k); nav(true); };
  const nav = ok => {
    const next = k < 4 ? `#/l/${l.id}/${k + 2}` : `#/l/${l.id}`;
    $('#nav').innerHTML = `<a class="btn primary${ok || sessDone(l.id, k) ? '' : ' disabled'}" href="${next}" ${ok || sessDone(l.id, k) ? '' : 'aria-disabled="true" tabindex="-1" style="opacity:.4;pointer-events:none"'}>${k < 4 ? 'Séance suivante <span class="ar">الحصة التالية</span>' : 'Terminer la leçon <span class="ar">أنهيت الدرس</span>'}</a>${ok || sessDone(l.id, k) ? '' : '<p class="need" id="need" aria-live="polite"></p>'}`;
    if (!(ok || sessDone(l.id, k))) need(...NEED[k]);
    else if (k === 4) { const nx = PC.lessons.find(x => x.n === l.n + 1 && !x.soon); if (nx) $('#nav').insertAdjacentHTML('beforeend', `<a class="btn" href="#/l/${nx.id}">Leçon suivante <span class="ar">الدرس التالي</span></a>`); }
  };
  nav(false);
  ({ hook, lab, lex, quiz, memo })[s.key](l, $('#body'), finish);
  window.scrollTo(0, 0);
}

const NEED = [
  ['Choisis une réponse pour continuer.', 'اختر جواباً لكي تمر.'],
  ['Fais toutes les missions pour continuer.', 'أنجز كل المهام لكي تمر.'],
  ['Touche toutes les cartes pour continuer.', 'المس كل البطاقات لكي تمر.'],
  ['Réponds aux cinq questions pour continuer.', 'أجب عن الأسئلة الخمسة لكي تمر.'],
  ['Lis, puis touche « C’est retenu ».', 'اقرأ ثم اضغط «حفظته».'],
];
function need(frT, arT) { const n = $('#need'); if (n) n.innerHTML = `${esc(frT)}<span class="ar">${iso(arT)}</span>`; }

/* 1 · hook */
function hook(l, el, finish) {
  const h = l.hook;
  el.innerHTML = `${h.svg ? `<figure class="scene" id="scene">${h.svg}<figcaption id="scap"></figcaption></figure>` : ''}
    <h2 class="htitle">${esc(h.title.fr)}${h.title.ar ? ` <span class="ar">· ${ar(h.title)}</span>` : ''}</h2>
    ${PC.VOIX && PC.VOIX[l.id] ? `<div class="voix"><button type="button" id="vbtn" aria-label="Écouter le défi">▶ <span class="ar">سمع التحدي</span></button><p class="ar" lang="ar">${PC.VOIX[l.id]}</p><audio id="vaud" preload="none" src="voix/${l.id}.mp3?v=20261224a"></audio></div>` : ''}
    ${h.tease ? `<p class="tease">${esc(h.tease.fr)}</p>${h.tease.ar ? `<p class="ar tease-ar">${ar(h.tease)}</p>` : ''}` : ''}
    <div class="ctx">${both(h.text)}</div>
    <div class="bet"><span>Ton estimation</span> <span class="ar">· تقديرك</span></div>
    <div class="hookq">${fr(h.q)}${h.q.ar ? `<div class="ar">${ar(h.q)}</div>` : ''}</div>
    <div class="opts">${mixIdx(h.options).map(i => { const o = h.options[i]; return `<button class="opt" type="button" data-i="${i}">${fr(o)}${o.ar ? `<span class="ar">${ar(o)}</span>` : ''}</button>`; }).join('')}</div>
    <div id="hr"></div>`;
  const au = el.querySelector('#vaud'), vb = el.querySelector('#vbtn');
  if (au) {
    const set = on => vb.firstChild.textContent = on ? '❚❚ ' : '▶ ';
    au.onplay = () => set(true); au.onpause = () => set(false);
    vb.onclick = () => { if (au.paused) au.play().catch(() => set(false)); else au.pause(); };
  }
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (au) au.pause();
    const o = h.options[+b.dataset.i];
    el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (h.options[+x.dataset.i].ok) x.classList.add('right'); });
    if (!o.ok) b.classList.add('wrong');
    const sv = el.querySelector('#scene .scn'); if (sv) sv.classList.add('rev');
    if (h.rev && $('#scap')) $('#scap').innerHTML = both(h.rev);
    $('#hr').innerHTML = `<div class="why ${o.ok ? 'ok' : 'no'}"><b>${o.ok ? 'Bonne intuition. <span class="ar">تقدير جيد</span>' : 'Pas tout à fait. <span class="ar">ليس تماماً</span>'}</b>${both(h.reveal)}</div><p class="kicker">La suite au labo. <span class="ar">التتمة في المختبر: اضغط الزر أسفله.</span></p>`;
    finish();
  });
}

/* 2 · lab: one or more experiments; each is a lesson-engine widget (spec) or one of our simulations */
function lab(l, el, finish) {
  const labs = l.labs;
  el.innerHTML = `<h2>${esc(l.labTitle ? l.labTitle.fr : 'Le labo')}</h2>
    ${labs.length > 1 ? `<div class="tabs" role="tablist">${labs.map((x, i) => `<button role="tab" type="button" data-t="${i}" aria-selected="${i === 0}">${esc(x.tab.fr)}</button>`).join('')}</div>` : ''}
    <div id="labs">${labs.map((x, i) => `<div class="lab" data-lab="${i}"${i ? ' hidden' : ''}></div>`).join('')}</div>
    ${l.cards ? `<h3 class="kicker" style="margin-top:22px">L’essentiel du cours <span class="ar" style="display:inline">· أساسيات الدرس</span></h3><div class="cards">${l.cards.map(c => `<details class="cc"><summary>${esc(c.t.fr)}</summary><div class="body">${c.t.ar ? `<p class="ar"><b>${ar(c.t)}</b></p>` : ''}${both(c.b)}</div></details>`).join('')}</div>` : ''}`;
  const parts = [], need = new Set(), got = new Set(S.flags['lab:' + l.id] || []);
  const prog = {};
  labs.forEach((x, i) => {
    const root = el.querySelector(`[data-lab="${i}"]`);
    let exp;
    if (x.spec) {
      exp = (typeof FikraSpec !== 'undefined' ? FikraSpec : window.FikraSpec).lessonFromSpec(x.spec).experiment;
    } else {
      const sim = PC.sims[x.sim];
      exp = { html: sim.html(x), mount: (r, api) => sim.mount(r, api, x), missions: x.missions, required: x.required, intro: x.intro && x.intro.fr, introAr: x.intro && x.intro.ar };
    }
    const missions = (x.spec ? exp.missions : x.missions).map(m => ({ id: i + ':' + m.id, text: m.text, ar: m.ar }));
    const req = (x.spec ? exp.required : x.required).map(r => i + ':' + r);
    req.forEach(r => need.add(r));
    root.innerHTML = `${exp.intro ? `<p>${exp.intro}</p>` : ''}${exp.introAr ? `<p class="ar">${iso(exp.introAr)}</p>` : ''}
      <div class="nowm" aria-live="polite"></div>
      <div class="exp">${exp.html}</div>
      <h3 style="margin-top:14px">Missions <span class="ar" style="display:inline">· المهام</span></h3>
      <ul class="missions">${missions.map(m => `<li data-m="${esc(m.id)}" class="${got.has(m.id) ? 'ok' : ''}">${esc(m.text)}${m.ar ? `<span class="ar">${iso(m.ar)}</span>` : ''}</li>`).join('')}</ul>`;
    parts[i] = { root, missions: missions.filter(m => req.includes(m.id)) };
    const done = id => {
      const key = i + ':' + id; if (got.has(key)) return;
      got.add(key); PC.flag('lab:' + l.id, [...got]);
      const li = root.querySelector(`[data-m="${CSS.escape(key)}"]`); if (li) { li.classList.add('ok'); const pg = li.querySelector('.pg'); if (pg) pg.remove(); }
      now();
      if ([...need].every(r => got.has(r))) { if (l.labFlag) PC.flag(l.labFlag); finish(); }
    };
    /* missions à plusieurs étapes : l'élève voit son avancement */
    const step = (id, k, total) => {
      const key = i + ':' + id, li = root.querySelector(`[data-m="${CSS.escape(key)}"]`);
      if (!li || got.has(key)) return;
      prog[key] = `<bdi dir="ltr" class="pg"> ${Math.min(k, total)} / ${total}</bdi>`;
      const old = li.querySelector('.pg'); if (old) old.remove();
      li.insertAdjacentHTML('afterbegin', prog[key]); now();
    };
    try { exp.mount(root.querySelector('.exp'), { done, step, nf, iso, reduce: reduce() }); }
    catch (e) { root.querySelector('.exp').innerHTML = `<p class="why no">Le labo n’a pas pu démarrer : ${esc(e.message)}</p>`; }
  });
  if ([...need].every(r => got.has(r))) finish();
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    el.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    el.querySelectorAll('[data-lab]').forEach(x => x.hidden = x.dataset.lab !== b.dataset.t);
  });
  /* le carnet de mesures est facultatif : replié pour ne pas encombrer */
  el.querySelectorAll('#w-note').forEach(b => {
    const row = b.parentElement, log = row.nextElementSibling, d = document.createElement('details');
    d.className = 'more'; d.innerHTML = '<summary>Mon carnet (facultatif) <span class="ar" lang="ar" dir="rtl">دفتري (اختياري)</span></summary>';
    row.before(d); d.append(row); if (log) d.append(log);
  });
  now();
  /* dit à l'élève quoi faire maintenant : la première mission pas encore réussie */
  function now() {
    parts.forEach((p, i) => {
      if (!p) return;
      const box = p.root.querySelector('.nowm'), left = p.missions.filter(m => !got.has(m.id));
      const tab = el.querySelector(`[data-t="${i}"]`);
      if (tab) tab.textContent = (left.length ? '' : '✓ ') + labs[i].tab.fr;
      if (left.length) {
        const m = left[0];
        box.innerHTML = `<b>Mission ${p.missions.length - left.length + 1} sur ${p.missions.length} <span class="ar">المهمة</span></b>${prog[m.id] || ''}<p>${esc(m.text)}</p>${m.ar ? `<p class="ar">${iso(m.ar)}</p>` : ''}<small>Rien à écrire : manipule, la case se coche seule. <span class="ar">لا تكتب شيئاً: حرّك وجرّب، وتظهر العلامة وحدها.</span></small>`;
        return;
      }
      const o = parts.findIndex(q => q && q.missions.some(m => !got.has(m.id)));
      box.innerHTML = o < 0 ? '<b>✓ Bravo, labo terminé. <span class="ar" lang="ar" dir="rtl" style="display:block">أحسنت، أنهيت المختبر.</span></b><p class="ar">اضغط «الحصة التالية» في الأسفل.</p>'
        : `<b>✓ Missions réussies. Tu peux encore essayer librement. <span class="ar" lang="ar" dir="rtl" style="display:block">أنهيت المهمات، يمكنك التجريب بحرية.</span></b><button class="btn primary" type="button">Expérience suivante <span class="ar">التجربة الموالية</span></button>`;
      const go = box.querySelector('button');
      if (go) go.onclick = () => { el.querySelector(`[data-t="${o}"]`).click(); el.querySelector('.tabs').scrollIntoView(); };
    });
    const n = [...need].filter(r => !got.has(r)).length;
    if (n) { const nd = $('#need'); if (nd) nd.innerHTML = `Encore ${n} mission${n > 1 ? 's' : ''}.<span class="ar">بقي ${iso(String(n))} من المهام.</span>`; }
  }
}

/* 3 · lexicon flashcards */
function lex(l, el, finish) {
  const seen = new Set();
  el.innerHTML = `<h2>Lexique <span class="ar" style="display:inline;font-size:20px">· المعجم</span></h2>
    <p>Touche chaque carte pour voir le mot en arabe et sa définition.</p><p class="ar">المس كل بطاقة لترى الكلمة بالعربية وتعريفها.</p>
    <div class="flash">${l.lexique.map((w, i) => `<button class="fc" type="button" data-i="${i}" aria-label="${esc(w.fr)}"><span class="in">
      <span class="face front"><span class="term">${esc(w.fr)}</span></span>
      <span class="face back"><span class="arterm">${iso(w.ar)}</span><span class="def">${esc(w.def.fr)}</span>${w.def.ar ? `<span class="ar def">${iso(w.def.ar)}</span>` : ''}</span></span></button>`).join('')}</div>
    <p class="qcount" id="lc">0 sur ${l.lexique.length}</p>`;
  el.querySelectorAll('.fc').forEach(b => b.onclick = () => {
    b.classList.toggle('flip'); b.classList.add('seen'); seen.add(b.dataset.i);
    $('#lc').textContent = `${seen.size} sur ${l.lexique.length}`;
    need(`Encore ${l.lexique.length - seen.size} carte(s) à toucher.`, `البطاقات المتبقية: ${l.lexique.length - seen.size}.`);
    if (seen.size === l.lexique.length) finish();
  });
}

/* 4 · quiz: one question at a time, the explanation follows every answer */
function quiz(l, el, finish) {
  const Q = l.quiz; let i = 0, score = 0, missed = [];
  const show = () => {
    if (i >= Q.length) {
      const q = S.quiz[l.id] = S.quiz[l.id] || { best: 0, n: Q.length };
      const first = !q.played; q.played = true; q.best = Math.max(q.best, score); q.n = Q.length; save();
      el.innerHTML = `<h2>Résultat</h2><p class="score">${score}/${Q.length}</p>
        <p>${score === Q.length ? 'Sans faute.' : 'Lis les bonnes réponses ci-dessous, puis rejoue.'}</p>
        <p class="ar">${score === Q.length ? 'بلا خطأ.' : 'اقرأ الأجوبة الصحيحة أسفله، ثم أعد المحاولة.'}</p>
        ${missed.map(m => `<div class="why no">${both(m.q)}<b>La bonne réponse <span class="ar">الجواب الصحيح</span></b>${both(m.options[m.ok])}${m.why ? both(m.why) : ''}</div>`).join('')}
        <div class="actions"><button class="btn" type="button" id="again">Rejouer <span class="ar">أعد المحاولة</span></button></div>`;
      $('#again').onclick = () => { i = 0; score = 0; missed = []; show(); };
      if (first && score) gain(score * 5, 'Quiz');
      finish(); checkBadges(); return;
    }
    const q = Q[i];
    el.innerHTML = `<p class="qcount">Question ${i + 1} sur ${Q.length}</p>
      <div class="hookq">${fr(q.q)}${q.q.ar ? `<div class="ar">${ar(q.q)}</div>` : ''}</div>
      <div class="opts">${mixIdx(q.options).map(j => { const o = q.options[j]; return `<button class="opt" type="button" data-j="${j}">${fr(o)}${o.ar ? `<span class="ar">${ar(o)}</span>` : ''}</button>`; }).join('')}</div>
      <div id="qr"></div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ok = j === q.ok; if (ok) score++; else missed.push(q);
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.j === q.ok) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      const why = (q.whyWrong && !ok && q.whyWrong[j]) || q.why;
      $('#qr').innerHTML = `<div class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Juste. <span class="ar">صحيح</span>' : 'Non. <span class="ar">خطأ</span>'}</b>${both(why)}</div>
        <div class="actions"><button class="btn primary" type="button" id="qn">${i + 1 < Q.length ? 'Question suivante <span class="ar">السؤال التالي</span>' : 'Voir mon score <span class="ar">نقطتي</span>'}</button></div>`;
      $('#qn').onclick = () => { i++; show(); };
      $('#qn').focus();
    });
  };
  show();
}

/* 5 · memo */
function memo(l, el, finish) {
  const m = l.memo;
  el.innerHTML = `<h2>Mémo <span class="ar" style="display:inline;font-size:20px">· الخلاصة</span></h2>
    <div class="memo">${m.formula ? `<div class="formula">${esc(m.formula)}</div>` : ''}${m.svg || ''}
    <ul>${m.points.map(p => `<li>${fr(p)}${p.ar ? `<div class="ar">${ar(p)}</div>` : ''}</li>`).join('')}</ul></div>
    <div class="actions"><button class="btn" type="button" id="got">C’est retenu <span class="ar">حفظته</span></button></div>`;
  $('#got').onclick = () => { finish(); $('#got').disabled = true; };
}

/* ---------- router ---------- */
function route() {
  const p = location.hash.replace(/^#\/?/, '').split('/');
  const l = p[0] === 'l' ? PC.lessons.find(x => x.id === p[1] && !x.soon) : null;
  if (l && p[2]) { const k = +p[2] - 1; if (k >= 0 && k < 5) return sessionPage(l, k); }
  if (l) return lessonPage(l);
  home();
  document.title = 'Physique-chimie 2AC';
}
PC.start = () => {
  if (PC.attachArt) PC.attachArt();
  PC.lessons.sort((a, b) => a.sem - b.sem || a.n - b.n);
  applyPrefs(); paintBar();
  $('#theme').onclick = () => { prefs.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; savePrefs(); applyPrefs(); };
  $('#arbtn').onclick = () => { prefs.ar = prefs.ar === false; savePrefs(); applyPrefs(); };
  addEventListener('hashchange', route);
  route();
};
})();
