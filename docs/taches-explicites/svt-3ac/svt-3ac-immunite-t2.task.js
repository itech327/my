/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’immunité', tache: 2, total: 3, app: 'svt',
    title: 'Compter les globules blancs', titleAr: 'عدّ الكريات البيضاء',
    objective: 'Calculer le nombre de globules blancs par mm³ et la part de chaque type, puis interpréter une analyse.', objectiveAr: 'حساب عدد الكريات البيضاء في كل mm³ ونصيب كل نوع، ثم تفسير تحليل.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Repères arrondis : 4 000 à 10 000 globules blancs par mm³ ; environ 60 % de polynucléaires et 30 % de lymphocytes. Une analyse se lit toujours avec un médecin.' },
  misconceptions: {
    volume: { fr: 'Nombre par mm³ = nombre compté ÷ volume observé (en mm³).', ar: 'العدد في كل mm³ = العدد المحسوب ÷ الحجم الملاحَظ (بـ mm³).' },
    pct: { fr: 'Nombre d’un type = total × pourcentage ÷ 100.', ar: 'عدد نوع ما = المجموع × النسبة ÷ 100.' },
    normal: { fr: 'Valeur habituelle : 4 000 à 10 000 par mm³ ; au-dessus, souvent une infection.', ar: 'القيمة المعتادة: من 4 000 إلى 10 000 في كل mm³؛ وفوقها غالبا تعفن.' },
    role: { fr: 'Les globules blancs défendent le corps ; les globules rouges transportent le dioxygène.', ar: 'الكريات البيضاء تدافع عن الجسم؛ والكريات الحمراء تنقل ثنائي الأكسجين.' },
    hausse: { fr: 'Hausse en % = (après − avant) ÷ avant × 100.', ar: 'نسبة الارتفاع = (بعد − قبل) ÷ قبل × 100.' },
  },
  keywords: [
    { fr: 'Globules blancs', ar: 'الكريات البيضاء', def: 'Cellules du sang qui défendent le corps (leucocytes).', ex: '' },
    { fr: 'Polynucléaires', ar: 'متعددات النوى', def: 'Avalent les microbes : la phagocytose.', ex: '' },
    { fr: 'Lymphocytes', ar: 'اللمفاويات', def: 'Fabriquent les anticorps ou détruisent les cellules infectées.', ex: '' },
    { fr: 'Phagocytose', ar: 'البلعمة', def: 'Un globule blanc englobe et digère un microbe.', ex: '' },
    { fr: 'mm³', ar: 'mm³', def: 'Un millimètre cube : à peu près une petite goutte de sang.', ex: '' },
    { fr: 'Inflammation', ar: 'الالتهاب', def: 'Rougeur, chaleur, gonflement, douleur : les défenses arrivent.', ex: '' },
  ],
  prepare: [
    { q: '70 ÷ 0,01 = ?', ar: '70 ÷ 0,01 = ؟', options: [['7 000', ''], ['0,7', 'volume']] },
    { q: '60 % de 8 000 = ?', ar: '60 % من 8 000 = ؟', options: [['4 800', ''], ['480 000', 'pct']] },
    { q: 'Qui transporte le dioxygène ?', ar: 'من ينقل ثنائي الأكسجين؟', options: [['les globules rouges', ''], ['les globules blancs', 'role']] },
  ],
  target: {
    task: 'Lire une numération sanguine : nombre de globules blancs par mm³ et part de chaque type.',
    ar: 'قراءة تعداد دموي: عدد الكريات البيضاء في كل mm³ ونصيب كل نوع.',
    criteria: ['Par mm³ = compté ÷ volume.', 'Un type = total × % ÷ 100.', 'Comparer à 4 000 – 10 000.'],
    method: ['Lire le nombre compté et le volume.', 'Diviser pour avoir une valeur par mm³.', 'Calculer la part de chaque type.', 'Comparer aux valeurs habituelles.'],
  },
  retiens: [
    { title: 'Compter au microscope', ar: 'العد تحت المجهر', lines: ['On compte les globules blancs dans un petit volume (ex. 0,01 mm³).', 'Par mm³ = compté ÷ volume : 70 ÷ 0,01 = 7 000.', 'Habituel : 4 000 à 10 000 par mm³.'],
      check: { q: '45 comptés dans 0,005 mm³. Par mm³ ?', ar: '45 محسوبة في 0,005 mm³. في كل mm³؟', options: [['9 000', ''], ['0,225', 'volume']] } },
    { title: 'Les types et l’infection', ar: 'الأنواع والتعفن', lines: ['Polynucléaires ≈ 60 % : ils avalent les microbes.', 'Lymphocytes ≈ 30 % : ils fabriquent les anticorps.', 'Infection : le nombre de globules blancs augmente.'],
      check: { q: '15 000 par mm³. C’est…', ar: '15 000 في كل mm³. هذا…', options: [['élevé : signe possible d’infection', ''], ['tout à fait habituel', 'normal']] },
      blanks: [
        { text: 'Par mm³ = compté {0} volume.', answers: [0], code: 'volume' },
        { text: 'Les {0} avalent les microbes.', answers: [2], code: 'role' },
        { text: 'Au-dessus de {0} par mm³, on pense à une infection.', answers: [4], code: 'normal' },
      ],
      bank: ['÷', '×', 'polynucléaires', 'globules rouges', '10 000', '1 000'] },
  ],
  example: {
    intro: 'Dans une goutte de sang de Reda, on compte 72 globules blancs dans 0,01 mm³. Les polynucléaires font 60 %. Calculer :', expr: 'le nombre de globules blancs par mm³ et le nombre de polynucléaires',
    methods: [
      { name: 'Diviser puis prendre le %', ar: 'القسمة ثم النسبة', steps: [
        { predict: { q: 'Globules blancs par mm³ ?', options: [['7 200', ''], ['0,72', 'volume']] }, op: '72 ÷ 0,01', lines: ['72 ÷ 0,01 = 7 200 par mm³'], why: '' },
        { op: 'entre 4 000 et 10 000', lines: ['7 200 : valeur habituelle'], why: '' },
        { predict: { q: 'Polynucléaires par mm³ ?', options: [['4 320', ''], ['432 000', 'pct']] }, op: '× 60 ÷ 100', lines: ['7 200 × 60 ÷ 100 = 4 320'], why: '' },
        { lines: ['Pas de signe d’infection dans cette analyse.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Les globules blancs transportent le dioxygène.', ar: 'الكريات البيضاء تنقل ثنائي الأكسجين.', truth: false, code: 'role', why: 'Ce sont les globules rouges ; les blancs défendent.' },
    { claim: 'Pendant une angine, le nombre de globules blancs peut dépasser 10 000 par mm³.', ar: 'أثناء التهاب اللوزتين قد يتجاوز عدد الكريات البيضاء 10 000 في كل mm³.', truth: true, code: 'normal', why: 'Le corps produit plus de défenseurs.' },
    { claim: '30 % de 6 000 = 180 000.', ar: '30 % من 6 000 = 180 000.', truth: false, code: 'pct', why: '6 000 × 30 ÷ 100 = 1 800.' },
  ],
  ensemble: {
    intro: 'Analyse de Nour pendant une angine : 60 globules blancs dans 0,004 mm³. Lymphocytes : 20 %. Avant l’angine, elle en avait 7 500 par mm³.', expr: '60 dans 0,004 mm³ · lymphocytes 20 %',
    steps: [
      { type: 'num', q: 'A. Globules blancs par mm³ = …', ans: 15000, traps: [[0.24, 'volume'], [240, 'volume']], hint: '60 ÷ 0,004.' },
      { type: 'num', q: 'B. Lymphocytes par mm³ = …', ans: 3000, traps: [[300000, 'pct'], [12000, 'pct']], hint: '15 000 × 20 ÷ 100.' },
      { type: 'num', q: 'C. Hausse depuis avant l’angine = …', ans: 7500, traps: [[22500, 'hausse']], hint: '15 000 − 7 500.' },
      { type: 'num', q: 'D. Hausse en % = … %', ans: 100, traps: [[50, 'hausse'], [200, 'hausse']], hint: '7 500 ÷ 7 500 × 100.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle analyse',
    levels: [
      { label: 'Niveau 1 · Par mm³', make(R) { const [c, v] = R.pick([[70, 0.01], [45, 0.005], [80, 0.01], [36, 0.004], [120, 0.02], [55, 0.01], [90, 0.01], [30, 0.005]]);
        return numQ({ text: `On compte ${c} globules blancs dans ${N(v)} mm³ de sang. Combien par mm³ ?`, label: 'n', unit: 'par mm³', ans: r2(c / v),
          traps: [[r2(c * v), 'volume'], [c, 'volume']], hint: `${c} ÷ ${N(v)}.` }); } },
      { label: 'Niveau 2 · Un type de globule blanc', make(R) { const T0 = R.pick([5000, 6000, 7000, 8000, 9000, 12000]), [nom, p] = R.pick([['polynucléaires', 60], ['lymphocytes', 30], ['lymphocytes', 25], ['polynucléaires', 65], ['monocytes', 5]]);
        return numQ({ text: `${SP(T0)} globules blancs par mm³, dont ${p} % de ${nom}. Combien de ${nom} par mm³ ?`, label: 'n', unit: 'par mm³', ans: T0 * p / 100,
          traps: [[T0 * p, 'pct'], [T0 * p / 10, 'pct'], [T0 - p, 'pct']], hint: `${SP(T0)} × ${p} ÷ 100.` }); } },
      { label: 'Niveau 3 · Une hausse en %', make(R) { const [a, b] = R.pick([[6000, 9000], [8000, 12000], [5000, 10000], [7000, 14000], [6000, 15000], [8000, 10000], [5000, 8000]]);
        return numQ({ text: `Avant l’infection : ${SP(a)} globules blancs par mm³. Pendant : ${SP(b)}. De quel pourcentage ont-ils augmenté ?`, label: 'p', unit: '%', ans: r2((b - a) / a * 100),
          traps: [[b - a, 'hausse'], [r2((b - a) / b * 100), 'hausse'], [r2(b / a * 100), 'hausse']], hint: `(${SP(b)} − ${SP(a)}) ÷ ${SP(a)} × 100.` }); } },
    ],
  },
  life: {
    q: 'Une petite plaie au genou est rouge, chaude et gonflée. Sur place, 1 polynucléaire avale 20 bactéries. Combien en avalent 150 polynucléaires ?',
    ar: 'جرح صغير في الركبة أحمر وساخن ومنتفخ. في المكان يبتلع متعدد نوى واحد 20 بكتيريا. كم تبتلع 150 منها؟',
    label: 'n', unit: 'bactéries', ans: 3000, traps: [[170, 'pct'], [7.5, 'volume']],
    hint: '150 × 20. La rougeur et la chaleur, ce sont les défenses qui arrivent.',
  },
  check: [
    { type: 'mcq', q: 'Comment s’appelle l’action d’avaler un microbe ?', ar: 'ما اسم ابتلاع الميكروب؟', options: [['la phagocytose', ''], ['la respiration', 'role']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '6 500 globules blancs par mm³, c’est…', ar: '6 500 كرية بيضاء في كل mm³، هذا…', options: [['une valeur habituelle', ''], ['une infection grave', 'normal']] },
  ],
  pass: 4,
  challenge: { text: 'Un adulte a environ 5 L de sang, soit 5 000 000 mm³, avec 7 000 globules blancs par mm³. Combien de milliards de globules blancs ? (1 milliard = 1 000 000 000)', label: 'n', unit: 'milliards', ans: 35,
    hint: '7 000 × 5 000 000 = 35 000 000 000.' },
  summary: [
    { text: 'Je calcule un nombre par mm³.', from: ['p0', 'c1'] },
    { text: 'Je calcule la part d’un type.', from: ['p1', 'c2'] },
    { text: 'Je calcule une hausse en %.', from: ['p2', 'c3'] },
    { text: 'Je sais lire une analyse.', from: ['c0', 'c4', 'blanks'] } ],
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
