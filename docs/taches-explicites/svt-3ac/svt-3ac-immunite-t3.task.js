/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’immunité', tache: 3, total: 3, app: 'svt',
    title: 'Le vaccin et la mémoire immunitaire', titleAr: 'اللقاح والذاكرة المناعية',
    objective: 'Comparer la réponse au premier contact et au rappel, et calculer une couverture vaccinale.', objectiveAr: 'مقارنة الاستجابة في الاتصال الأول وعند التذكير، وحساب تغطية تلقيحية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Courbes simplifiées en unités arbitraires ; le seuil de 95 % est un ordre de grandeur pour la rougeole.' },
  misconceptions: {
    memoire: { fr: 'Au deuxième contact, la réponse est plus rapide et plus forte : c’est la mémoire immunitaire.', ar: 'في الاتصال الثاني تكون الاستجابة أسرع وأقوى: هذه هي الذاكرة المناعية.' },
    fois: { fr: '« Combien de fois plus » : on divise le grand nombre par le petit.', ar: '« كم مرة أكثر »: نقسم العدد الكبير على الصغير.' },
    vaccin: { fr: 'Un vaccin contient un microbe affaibli, tué ou un morceau de microbe : il prépare sans rendre malade.', ar: 'اللقاح يحتوي على ميكروب مضعَّف أو مقتول أو جزء منه: يُهيئ الجسم دون أن يمرضه.' },
    serum: { fr: 'Un sérum apporte des anticorps tout faits : action immédiate mais courte, sans mémoire.', ar: 'المصل يمنح مضادات أجسام جاهزة: تأثير فوري لكنه قصير، بلا ذاكرة.' },
    pct: { fr: 'Couverture en % = vaccinés ÷ total × 100.', ar: 'التغطية بـ % = الملقَّحون ÷ المجموع × 100.' },
  },
  keywords: [
    { fr: 'Antigène', ar: 'مولد الضد', def: 'Molécule étrangère reconnue par le corps.', ex: '' },
    { fr: 'Anticorps', ar: 'مضاد الأجسام', def: 'Molécule fabriquée par les lymphocytes contre un antigène précis.', ex: '' },
    { fr: 'Vaccin', ar: 'اللقاح', def: 'Microbe affaibli ou tué : il prépare la mémoire.', ex: '' },
    { fr: 'Rappel', ar: 'التذكير', def: 'Nouvelle dose du vaccin : réponse plus forte.', ex: '' },
    { fr: 'Mémoire immunitaire', ar: 'الذاكرة المناعية', def: 'Lymphocytes qui se souviennent d’un antigène.', ex: '' },
    { fr: 'Sérum', ar: 'المصل', def: 'Anticorps tout faits : action rapide mais courte.', ex: '' },
  ],
  prepare: [
    { q: '100 ÷ 10 = ?', ar: '100 ÷ 10 = ؟', options: [['10', ''], ['90', 'fois']] },
    { q: '28 ÷ 32 × 100 = ?', ar: '28 ÷ 32 × 100 = ؟', options: [['87,5', ''], ['114,3', 'pct']] },
    { q: 'Un vaccin rend-il malade ?', ar: 'هل يمرض اللقاح؟', options: [['non, il prépare le corps', ''], ['oui, c’est le but', 'vaccin']] },
  ],
  target: {
    task: 'Lire les courbes d’anticorps d’une vaccination et calculer la couverture vaccinale de ta classe.',
    ar: 'قراءة منحنيات مضادات الأجسام في تلقيح وحساب التغطية التلقيحية لقسمك.',
    criteria: ['Combien de fois = grand ÷ petit.', 'Écart de délai = soustraction.', 'Couverture = vaccinés ÷ total × 100.'],
    method: ['Lire les maximums sur les deux courbes.', 'Les comparer par une division.', 'Comparer les délais par une soustraction.', 'Calculer un pourcentage.'],
  },
  retiens: [
    { title: 'Premier contact et rappel', ar: 'الاتصال الأول والتذكير', lines: ['1ʳᵉ injection : anticorps max ≈ 10 unités, au bout de 14 jours.', 'Rappel : max ≈ 100 unités, au bout de 5 jours.', '100 ÷ 10 = 10 fois plus, et 9 jours plus tôt.'],
      check: { q: 'Max 8 puis 120. Combien de fois plus ?', ar: 'الحد الأقصى 8 ثم 120. كم مرة أكثر؟', options: [['15', ''], ['112', 'fois']] } },
    { title: 'Protéger tout le monde', ar: 'حماية الجميع', lines: ['Couverture = vaccinés ÷ total × 100.', 'Contre la rougeole, il faut environ 95 % de vaccinés.', 'Alors même ceux qui ne peuvent pas être vaccinés sont protégés.'],
      check: { q: '38 vaccinés sur 40. Couverture ?', ar: '38 ملقحا من 40. التغطية؟', options: [['95 %', ''], ['105 %', 'pct']] },
      blanks: [
        { text: 'Au rappel, la réponse est plus {0}.', answers: [0], code: 'memoire' },
        { text: 'Un vaccin contient un microbe {0}.', answers: [2], code: 'vaccin' },
        { text: 'Un {0} apporte des anticorps tout faits.', answers: [4], code: 'serum' },
      ],
      bank: ['forte', 'faible', 'affaibli', 'dangereux', 'sérum', 'vaccin'] },
  ],
  example: {
    intro: 'Après une 1ʳᵉ injection, les anticorps de Reda atteignent 12 unités au jour 14. Après le rappel : 96 unités au jour 6. Calculer :', expr: 'combien de fois plus d’anticorps, et combien de jours gagnés',
    methods: [
      { name: 'Diviser, soustraire', ar: 'القسمة والطرح', steps: [
        { predict: { q: 'Combien de fois plus ?', options: [['8', ''], ['84', 'fois']] }, op: '96 ÷ 12', lines: ['96 ÷ 12 = 8 fois plus d’anticorps'], why: '' },
        { predict: { q: 'Jours gagnés ?', options: [['8 jours', ''], ['20 jours', 'memoire']] }, op: '14 − 6', lines: ['14 − 6 = 8 jours plus tôt'], why: '' },
        { op: 'mémoire', lines: ['Plus fort et plus rapide : les lymphocytes mémoire reconnaissent l’antigène.'], why: '' },
        { lines: ['Le rappel installe une protection durable.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le rappel donne une réponse plus forte et plus rapide.', ar: 'التذكير يعطي استجابة أقوى وأسرع.', truth: true, code: 'memoire', why: 'Grâce aux lymphocytes mémoire.' },
    { claim: 'Un sérum donne une protection de plusieurs années.', ar: 'المصل يمنح حماية لعدة سنوات.', truth: false, code: 'serum', why: 'Ses anticorps disparaissent en quelques semaines ; il n’y a pas de mémoire.' },
    { claim: 'Un vaccin, c’est donner la maladie pour s’entraîner.', ar: 'اللقاح هو إعطاء المرض للتدرب.', truth: false, code: 'vaccin', why: 'Le microbe est affaibli ou tué : on ne tombe pas malade.' },
  ],
  ensemble: {
    intro: 'Courbes de Hiba : 1ʳᵉ injection, max 5 unités au jour 12 ; rappel, max 75 unités au jour 4. Dans sa classe de 36 élèves, 33 sont vaccinés.', expr: 'max 5 puis 75 · 33 sur 36',
    steps: [
      { type: 'num', q: 'A. Combien de fois plus d’anticorps ? …', ans: 15, traps: [[70, 'fois'], [375, 'fois']], hint: '75 ÷ 5.' },
      { type: 'num', q: 'B. Jours gagnés = …', ans: 8, traps: [[16, 'memoire'], [3, 'fois']], hint: '12 − 4.' },
      { type: 'num', q: 'C. Couverture de la classe = … %', ans: 91.67, traps: [[109.09, 'pct'], [33, 'pct']], hint: '33 ÷ 36 × 100 ≈ 91,67.' },
      { type: 'num', q: 'D. Élèves à vacciner en plus pour 36 sur 36 = …', ans: 3, traps: [[69, 'pct']], hint: '36 − 33.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle courbe',
    levels: [
      { label: 'Niveau 1 · Combien de fois plus', make(R) { const a = R.pick([4, 5, 6, 8, 10, 12]), k = R.pick([5, 8, 10, 12, 15, 20]);
        return numQ({ text: `Maximum d’anticorps : ${a} unités après la 1ʳᵉ injection, ${a * k} unités après le rappel. Combien de fois plus ?`, label: 'k', unit: 'fois', ans: k,
          traps: [[a * k - a, 'fois'], [a * a * k, 'fois']], hint: `${a * k} ÷ ${a}.` }); } },
      { label: 'Niveau 2 · Couverture vaccinale', make(R) { const [v, n] = R.pick([[28, 32], [38, 40], [36, 40], [27, 30], [19, 20], [30, 32], [24, 25], [45, 50]]);
        return numQ({ text: `Dans une classe de ${n} élèves, ${v} sont vaccinés. Quelle est la couverture vaccinale ?`, label: 'p', unit: '%', ans: r2(v / n * 100),
          traps: [[r2(n / v * 100), 'pct'], [r2(v / n), 'pct'], [n - v, 'pct']], hint: `${v} ÷ ${n} × 100.` }); } },
      { label: 'Niveau 3 · Atteindre le seuil', make(R) { const N0 = R.pick([200, 400, 600, 800, 1000]), v = R.int(Math.round(N0 * 0.8), Math.round(N0 * 0.93));
        return numQ({ text: `Un collège de ${N0} élèves compte ${v} vaccinés. Combien d’élèves faut-il encore vacciner pour atteindre 95 % ?`, label: 'n', unit: 'élèves', ans: N0 * 95 / 100 - v,
          traps: [[N0 - v, 'pct'], [N0 * 95 / 100, 'pct'], [r2(95 - v / N0 * 100), 'pct']], hint: `95 % de ${N0} = ${N0 * 95 / 100} ; ${N0 * 95 / 100} − ${v}.` }); } },
    ],
  },
  life: {
    q: 'Le carnet de vaccination de Samir indique un rappel 10 ans après le premier vaccin contre le tétanos. Il a eu le premier à 6 ans. À quel âge doit-il faire le rappel ?',
    ar: 'يشير دفتر تلقيح سمير إلى تذكير بعد 10 سنوات من اللقاح الأول ضد الكزاز. أخذ الأول في سن 6 سنوات. في أي سن يجب أن يأخذ التذكير؟',
    label: 'âge', unit: 'ans', ans: 16, traps: [[4, 'memoire'], [60, 'fois']],
    hint: '6 + 10. Sans rappel, la mémoire s’affaiblit avec les années.',
  },
  check: [
    { type: 'mcq', q: 'Pourquoi fait-on un rappel ?', ar: 'لماذا نقوم بالتذكير؟', options: [['pour une réponse plus forte et plus durable', ''], ['parce que le premier vaccin rend malade', 'vaccin']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Morsure d’un chien inconnu : il faut une protection immédiate. On utilise…', ar: 'عضة كلب مجهول: نحتاج حماية فورية. نستعمل…', options: [['un sérum (et le vaccin)', ''], ['seulement un vaccin, qui agit en 1 heure', 'serum']] },
  ],
  pass: 4,
  challenge: { text: 'Au rappel, les anticorps doublent chaque jour à partir de 3 unités. Combien d’unités au bout de 5 jours ?', label: 'n', unit: 'unités', ans: 96,
    hint: '3 × 2⁵ = 3 × 32.' },
  summary: [
    { text: 'Je compare deux réponses par une division.', from: ['p0', 'c1'] },
    { text: 'Je calcule une couverture vaccinale.', from: ['p1', 'c2'] },
    { text: 'Je calcule ce qu’il manque pour un seuil.', from: ['p2', 'c3'] },
    { text: 'Je distingue vaccin, rappel et sérum.', from: ['c0', 'c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 10000) / 10000).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const BLUE = '#3a7fc2';
  /* doubling: one column of dots per step, up to 6 steps drawn */
  const dbl = (n0, k, o = {}) => { const steps = Math.min(k, 5); let b = '';
    for (let s = 0; s <= steps; s++) { const c = Math.min(n0 * 2 ** s, 32), x = 30 + s * 52, last = s === steps && o.hide;
      for (let i = 0; i < c; i++) b += G.circle(x + (i % 4) * 9, 128 - Math.floor(i / 4) * 9, 3.4, { fill: last ? 'line' : 'ok', op: last ? 0.4 : 0.75, c: 'none' });
      b += G.text(x + 13, 146, last ? '?' : S3(n0 * 2 ** s), { size: 11, bold: true, fx: last ? 'pulse' : null }); if (s) b += G.text(x - 10, 60, '×2', { size: 10, c: 'soft' }); }
    return G.svg(320, 165, b + G.text(160, 22, o.t || (k > steps ? `… ${k} doublements` : `${k} doublements`), { size: 13, bold: true, fx: pulse(o.t) }) + G.text(160, 162, o.b || '', { size: 11, c: 'soft' }), { label: 'Une bactérie qui double à chaque étape' }); };
  /* timeline: duration cut into doubling periods */
  const clock = (m, d, o = {}) => { const k = Math.round(m / d), W = 260 / Math.max(1, Math.min(k, 12)); let b = '';
    for (let i = 0; i < Math.min(k, 12); i++) b += G.rect(30 + i * W, 60, W - 3, 26, { fill: i % 2 ? 'glow' : 'ok', op: 0.5, c: 'none', rx: 3 });
    return G.svg(320, 140, (o.hide ? G.rect(30, 60, 260, 26, { fill: 'line', op: 0.3, c: 'line', dash: 1, rx: 4 }) : b) + G.text(160, 40, `${o.lab || S3(m) + ' min'}`, { size: 13, bold: true }) +
      G.text(160, 110, `une case = ${d} min`, { size: 12, c: 'soft' }) + G.text(160, 132, o.q ?? 'doublements : ?', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'La durée découpée en doublements' }); };
  /* counting grid: cells seen in a small square, with the volume */
  const grid = (c, v, o = {}) => { let b = G.rect(40, 30, 110, 110, { fill: 'card', c: 'ink', w: 1.6 }); for (let i = 1; i < 4; i++) b += G.line(40 + i * 27.5, 30, 40 + i * 27.5, 140, { c: 'line' }) + G.line(40, 30 + i * 27.5, 150, 30 + i * 27.5, { c: 'line' });
    const k = Math.min(c, 40); for (let i = 0; i < k; i++) { const x = 48 + ((i * 37) % 96), y = 38 + ((i * 53) % 96); b += G.circle(x, y, 4, { fill: 'glow', c: 'heat', w: 1 }); }
    return G.svg(320, 160, b + G.text(235, 60, `${c} comptés`, { size: 13, bold: true }) + G.text(235, 84, `dans ${n(v)} mm³`, { size: 13 }) +
      G.text(235, 125, o.q ?? '? par mm³', { size: 14, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Globules blancs comptés dans un petit volume' }); };
  /* range bar 0 to 16 000 with the usual zone */
  const range = (vals, o = {}) => { const X = v => 25 + Math.min(v, 16000) / 16000 * 270; let b = G.rect(25, 70, 270, 16, { fill: 'card', c: 'line', rx: 8 }) + G.rect(X(4000), 70, X(10000) - X(4000), 16, { fill: 'ok', op: 0.4, c: 'none', rx: 8 }) +
    G.text(X(7000), 104, 'habituel 4 000 – 10 000', { size: 10, c: 'soft' });
    vals.forEach(([v, lab], i) => { const x = X(v ?? 12000); b += G.line(x, 60, x, 92, { c: 'heat', w: 2.4 }) + G.text(x, i % 2 ? 126 : 52, v === null ? `${lab} ?` : `${lab} ${S3(v)}`, { size: 11, bold: true, fx: v === null ? 'pulse' : null }); });
    return G.svg(320, 140, b + G.text(160, 22, o.t || '', { size: 13, bold: true, fx: pulse(o.t) }), { label: 'Nombre de globules blancs par mm³ et zone habituelle' }); };
  /* share bar of the types */
  const types = (parts, o = {}) => { let x = 25, b = ''; parts.forEach(([p, lab, c, hi]) => { const w = p * 2.7; b += G.rect(x, 60, w, 30, { fill: c, op: hi ? 0.7 : 0.3, c: 'none', fx: hi ? 'pulse' : null }) + (w > 30 ? G.text(x + w / 2, 80, `${p} %`, { size: 11, bold: true }) : '') + (w > 50 ? G.text(x + w / 2, 108, lab, { size: 10, c: 'soft' }) : ''); x += w; });
    return G.svg(320, 145, b + G.text(160, 36, o.t || '', { size: 13, bold: true }) + G.text(160, 136, o.q ?? '', { size: 13, bold: true, fx: pulse(o.q) }), { label: 'Part de chaque type de globule blanc' }); };
  const TY = (p1 = 60, p2 = 30, hi = '') => [[p1, 'polynucléaires', 'heat', hi === 'p'], [p2, 'lymphocytes', BLUE, hi === 'l'], [100 - p1 - p2, 'autres', 'soft', hi === 'a']];
  /* antibody curves: first injection and booster */
  const curves = (a, ta, b2, tb, o = {}) => { const mx = Math.max(a, b2) * 1.15, Y = v => 130 - v / mx * 100, X = d => 30 + d * 4.6, x2 = X(30);
    const c1 = `M${X(0)} 130 Q${X(ta * 0.7)} 130 ${X(ta)} ${Y(a)} T${X(28)} ${Y(a * 0.3)}`, c2 = `M${x2} ${Y(a * 0.3)} Q${x2 + tb * 2.4} ${Y(a * 0.3)} ${x2 + tb * 4.6} ${Y(b2)} T${X(60)} ${Y(b2 * 0.6)}`;
    return G.svg(320, 165, G.line(30, 130, 305, 130, { c: 'soft' }) + G.line(30, 20, 30, 130, { c: 'soft' }) + `<path d="${c1}" fill="none" stroke="${BLUE}" stroke-width="2.4"/>` + `<path d="${c2}" fill="none" stroke="var(--heat)" stroke-width="2.6"/>` +
      G.arrow(X(0), 150, X(0), 134, { c: 'ink', w: 1.6 }) + G.arrow(x2, 150, x2, 134, { c: 'ink', w: 1.6 }) + G.text(X(0) + 4, 162, '1ʳᵉ injection', { size: 10, anchor: 'start' }) + G.text(x2 + 4, 162, 'rappel', { size: 10, anchor: 'start' }) +
      G.text(X(ta), Y(a) - 6, o.la ?? `${a}`, { size: 11, bold: true }) + G.text(x2 + tb * 4.6, Y(b2) - 6, o.lb ?? `${b2}`, { size: 11, bold: true, fx: pulse(o.lb) }) +
      G.text(110, 28, o.t || '', { size: 12, bold: true, fx: pulse(o.t) }), { label: 'Anticorps après la 1re injection et après le rappel' }); };
  /* a class as a grid of pupils, vaccinated or not */
  const klass = (v, n0, o = {}) => { let b = ''; const cols = 10, sz = Math.min(26, 260 / cols);
    for (let i = 0; i < Math.min(n0, 50); i++) { const x = 30 + (i % cols) * sz, y = 34 + Math.floor(i / cols) * sz; b += G.circle(x + sz / 2, y + sz / 2, sz / 2 - 3, { fill: o.hide ? 'line' : i < v ? 'ok' : 'card', op: o.hide ? 0.3 : 0.7, c: 'line' }); }
    return G.svg(320, 34 + Math.ceil(Math.min(n0, 50) / cols) * sz + 40, b + G.text(160, 22, o.top || `${v} vaccinés sur ${n0}`, { size: 13, bold: true }) +
      G.text(160, 34 + Math.ceil(Math.min(n0, 50) / cols) * sz + 26, o.q ?? 'couverture : ? %', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Les élèves vaccinés d’une classe' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = dbl(1, 3, { t: 'microscopiques' }); T.keywords[1].fig = dbl(1, 4, { t: 'chaque division : × 2' }); T.keywords[2].fig = dbl(1, 2, { t: 'dans nos cellules' });
    T.keywords[3].fig = dbl(1, 5, { t: 'elles se multiplient' }); T.keywords[4].fig = dbl(1, 3, { t: 'nettoyer arrête la croissance' }); T.keywords[5].fig = dbl(1, 3, { t: 'contre les bactéries' });
    T.target.fig = dbl(1, 5, { hide: 1, t: '1 bactérie · quelques heures' });
    T.retiens[0].fig = clock(60, 20, { q: '3 doublements' }); T.retiens[1].fig = dbl(1, 3, { b: '2³ = 8' });
    T.example.fig = k => k >= 2 ? dbl(1, 6, { t: k >= 3 ? '64 bactéries' : '6 doublements', hide: k < 3 }) : clock(120, 20, { lab: k >= 1 ? '2 h = 120 min' : '2 h', q: 'doublements : ?', hide: 1 });
    T.attention[0].fig = dbl(1, 3, { b: '6 ?' }); T.attention[1].fig = clock(60, 20, { q: '3 doublements ?' });
    T.ensemble.fig = clock(150, 30, { lab: '2 h 30', hide: 1 });
    wrap(P[0], (v, q) => clock(v[1] * 60 + (v[2] || 0), v[0], { lab: q.text.match(/doublements en (.*) \?/)[1], hide: 1 }));
    wrap(P[1], v => dbl(v[0], v[1], { hide: 1 }));
    wrap(P[2], v => dbl(v[0], 5, { hide: 1, t: `un doublement toutes les ${v[1]} min` }));
    T.life.fig = dbl(2, 9, { hide: 1, t: '3 h au soleil' }); T.challenge.fig = dbl(1, 10, { hide: 1, t: 'plus de 1 000 ?' });
  }
  if (t === 2) {
    T.keywords[0].fig = range([[7000, 'Reda']]); T.keywords[1].fig = types(TY(60, 30, 'p')); T.keywords[2].fig = types(TY(60, 30, 'l')); T.keywords[3].fig = types(TY(60, 30, 'p'), { t: 'ils avalent les microbes' });
    T.keywords[4].fig = grid(70, 0.01, { q: '7 000 par mm³' }); T.keywords[5].fig = range([[14000, 'infection']]);
    T.target.fig = grid(72, 0.01);
    T.retiens[0].fig = grid(70, 0.01, { q: '7 000 par mm³' }); T.retiens[1].fig = types(TY(), { t: 'formule leucocytaire' });
    T.example.fig = k => k >= 3 ? types(TY(60, 30, 'p'), { t: '7 200 par mm³', q: k >= 3 ? '4 320 polynucléaires' : '' }) : k >= 2 ? range([[7200, 'Reda']]) : grid(72, 0.01, { q: k >= 1 ? '7 200 par mm³' : '? par mm³' });
    T.attention[1].fig = range([[13000, 'angine']]); T.attention[2].fig = types(TY(60, 30, 'l'), { t: '6 000 par mm³', q: '30 % = ?' });
    T.ensemble.fig = grid(60, 0.004);
    wrap(P[0], v => grid(v[0], v[1]));
    wrap(P[1], (v, q) => types(TY(60, 30, /polynucl/.test(q.text) ? 'p' : /lympho/.test(q.text) ? 'l' : 'a'), { t: `${S3(v[0])} par mm³`, q: `${v[1]} % = ?` }));
    wrap(P[2], v => range([[v[0], 'avant'], [v[1], 'pendant']], { t: 'hausse : ? %' }));
    T.life.fig = types(TY(60, 30, 'p'), { t: 'plaie : les polynucléaires arrivent' });
    T.challenge.fig = range([[7000, 'par mm³']], { t: '× 5 000 000 mm³ ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = curves(10, 14, 100, 5, { t: 'antigène reconnu' }); T.keywords[1].fig = curves(10, 14, 100, 5); T.keywords[2].fig = curves(10, 14, 100, 5, { t: 'vaccin' });
    T.keywords[3].fig = curves(10, 14, 100, 5, { t: '× 10 au rappel' }); T.keywords[4].fig = curves(10, 14, 100, 5, { t: 'plus vite, plus fort' }); T.keywords[5].fig = klass(30, 30, { q: '', top: 'anticorps tout faits' });
    T.target.fig = klass(28, 32);
    T.retiens[0].fig = curves(10, 14, 100, 5, { t: '100 ÷ 10 = 10' }); T.retiens[1].fig = klass(38, 40, { q: '95 %' });
    T.example.fig = k => curves(12, 14, 96, 6, { t: k >= 2 ? '× 8 · 8 jours plus tôt' : k >= 1 ? '× 8' : '× ?' });
    T.attention[0].fig = curves(10, 14, 100, 5);
    T.ensemble.fig = curves(5, 12, 75, 4, { t: 'Hiba' });
    wrap(P[0], v => curves(v[0], 14, v[v.length - 1], 5, { t: '× ?' }));
    wrap(P[1], v => klass(v[1], v[0]));
    wrap(P[2], v => klass(Math.round(v[1] / v[0] * 50), 50, { top: `${v[1]} vaccinés sur ${v[0]}`, q: 'pour 95 % : ? de plus' }));
    T.life.fig = curves(10, 14, 100, 5, { t: '6 ans + 10 ans ?' }); T.challenge.fig = dbl(3, 5, { hide: 1, t: 'anticorps × 2 par jour' });
  }
}

/* TASK:END */
