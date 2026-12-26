/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’immunité', tache: 1, total: 3, app: 'svt',
    title: 'Les bactéries se multiplient', titleAr: 'البكتيريا تتكاثر',
    objective: 'Calculer le nombre de bactéries après plusieurs doublements.', objectiveAr: 'حساب عدد البكتيريا بعد عدة تضاعفات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Doublement toutes les 20 min : conditions idéales de laboratoire ; dans le corps, les défenses freinent cette croissance.' },
  misconceptions: {
    double: { fr: 'Doubler, c’est multiplier par 2 à chaque fois : 1, 2, 4, 8, 16… et non ajouter 2.', ar: 'التضاعف هو الضرب في 2 كل مرة: 1، 2، 4، 8، 16… وليس إضافة 2.' },
    nb: { fr: 'Nombre de doublements = durée ÷ temps d’un doublement.', ar: 'عدد التضاعفات = المدة ÷ زمن التضاعف الواحد.' },
    unite: { fr: '1 h = 60 min : on met la durée et le temps de doublement dans la même unité.', ar: '1 h = 60 min: نضع المدة وزمن التضاعف بنفس الوحدة.' },
    puiss: { fr: 'Après k doublements : N = N₀ × 2 × 2 × … (k fois) = N₀ × 2ᵏ.', ar: 'بعد k تضاعفا: N = N₀ × 2 × 2 × … (k مرة) = N₀ × 2ᵏ.' },
    antib: { fr: 'Les antibiotiques agissent sur les bactéries, pas sur les virus.', ar: 'المضادات الحيوية تؤثر في البكتيريا، لا في الفيروسات.' },
  },
  keywords: [
    { fr: 'Microbe', ar: 'الميكروب', def: 'Être vivant microscopique : bactérie, virus, champignon.', ex: '' },
    { fr: 'Bactérie', ar: 'البكتيريا', def: 'Cellule simple qui se divise en deux.', ex: '' },
    { fr: 'Virus', ar: 'الفيروس', def: 'Plus petit ; il ne se multiplie que dans nos cellules.', ex: '' },
    { fr: 'Infection', ar: 'التعفن', def: 'Microbes qui pénètrent et se multiplient dans le corps.', ex: '' },
    { fr: 'Antiseptique', ar: 'المطهر', def: 'Produit qui tue les microbes sur une plaie.', ex: '' },
    { fr: 'Antibiotique', ar: 'المضاد الحيوي', def: 'Médicament contre les bactéries, inutile contre les virus.', ex: '' },
  ],
  prepare: [
    { q: '2 × 2 × 2 = ?', ar: '2 × 2 × 2 = ؟', options: [['8', ''], ['6', 'double']] },
    { q: '60 min ÷ 20 min = ?', ar: '60 min ÷ 20 min = ؟', options: [['3', ''], ['40', 'nb']] },
    { q: 'Un antibiotique soigne-t-il la grippe (virus) ?', ar: 'هل يعالج المضاد الحيوي الزكام (فيروس)؟', options: [['non', ''], ['oui', 'antib']] },
  ],
  target: {
    task: 'Calculer combien de bactéries naissent d’une seule, en quelques heures, sur une plaie mal nettoyée.',
    ar: 'حساب عدد البكتيريا الناتجة عن بكتيريا واحدة في بضع ساعات، على جرح غير منظف.',
    criteria: ['Nombre de doublements = durée ÷ temps de doublement.', 'Chaque doublement : × 2.', 'N = N₀ × 2ᵏ.'],
    method: ['Mettre les durées en minutes.', 'Calculer le nombre de doublements.', 'Multiplier par 2 autant de fois.', 'Multiplier par le nombre de départ.'],
  },
  retiens: [
    { title: 'Compter les doublements', ar: 'عد التضاعفات', lines: ['Une bactérie se divise en deux toutes les 20 min (conditions idéales).', 'En 1 h = 60 min : 60 ÷ 20 = 3 doublements.', '1 → 2 → 4 → 8 bactéries.'],
      check: { q: 'En 2 h, combien de doublements de 20 min ?', ar: 'في 2 h، كم تضاعفا من 20 min؟', options: [['6', ''], ['100', 'nb']] } },
    { title: 'Calculer le nombre', ar: 'حساب العدد', lines: ['Après k doublements : N = N₀ × 2ᵏ.', '2³ = 8 ; 2⁶ = 64 ; 2¹⁰ = 1 024.', '1 bactérie, 3 h (9 doublements) : 2⁹ = 512.'],
      check: { q: '5 bactéries, 3 doublements. Combien ?', ar: '5 بكتيريات، 3 تضاعفات. كم؟', options: [['40', ''], ['11', 'double']] },
      blanks: [
        { text: 'À chaque doublement, on multiplie par {0}.', answers: [0], code: 'double' },
        { text: 'Doublements = durée {0} temps d’un doublement.', answers: [2], code: 'nb' },
        { text: 'Un antibiotique agit sur les {0}.', answers: [4], code: 'antib' },
      ],
      bank: ['2', '20', '÷', '×', 'bactéries', 'virus'] },
  ],
  example: {
    intro: 'Une bactérie se pose sur une petite plaie. Elle se divise toutes les 20 min. Calculer :', expr: 'le nombre de bactéries après 2 h',
    methods: [
      { name: 'Doublements puis puissance', ar: 'التضاعفات ثم القوة', steps: [
        { predict: { q: 'Durée en minutes ?', options: [['120 min', ''], ['200 min', 'unite']] }, op: '2 × 60', lines: ['2 h = 120 min'], why: '' },
        { predict: { q: 'Nombre de doublements ?', options: [['6', ''], ['100', 'nb']] }, op: '120 ÷ 20', lines: ['120 ÷ 20 = 6 doublements'], why: '' },
        { op: '2⁶', lines: ['1 → 2 → 4 → 8 → 16 → 32 → 64'], why: 'On multiplie par 2 six fois.' },
        { lines: ['64 bactéries en 2 h, à partir d’une seule : d’où l’intérêt de nettoyer vite la plaie.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Après 3 doublements, 1 bactérie en donne 6.', ar: 'بعد 3 تضاعفات، تعطي بكتيريا واحدة 6.', truth: false, code: 'double', why: '1 → 2 → 4 → 8 : on multiplie, on n’ajoute pas.' },
    { claim: 'En 1 h, une bactérie qui double toutes les 20 min double 3 fois.', ar: 'في 1 h، بكتيريا تتضاعف كل 20 min تتضاعف 3 مرات.', truth: true, code: 'nb', why: '60 ÷ 20 = 3.' },
    { claim: 'Un antibiotique guérit un rhume causé par un virus.', ar: 'المضاد الحيوي يشفي زكاما سببه فيروس.', truth: false, code: 'antib', why: 'Les antibiotiques n’agissent que sur les bactéries.' },
  ],
  ensemble: {
    intro: 'Dans un plat oublié hors du réfrigérateur, 10 bactéries se divisent toutes les 30 min, pendant 2 h 30.', expr: '10 bactéries · toutes les 30 min · 2 h 30',
    steps: [
      { type: 'num', q: 'A. Durée = … min', ans: 150, traps: [[230, 'unite'], [250, 'unite']], hint: '2 × 60 + 30.' },
      { type: 'num', q: 'B. Nombre de doublements = …', ans: 5, traps: [[120, 'nb'], [4500, 'nb']], hint: '150 ÷ 30.' },
      { type: 'num', q: 'C. 2⁵ = …', ans: 32, traps: [[10, 'puiss'], [25, 'puiss']], hint: '2 × 2 × 2 × 2 × 2.' },
      { type: 'num', q: 'D. Nombre de bactéries = …', ans: 320, traps: [[42, 'double'], [32, 'puiss'], [20, 'double']], hint: '10 × 32.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle culture',
    levels: [
      { label: 'Niveau 1 · Nombre de doublements', make(R) { const d = R.pick([15, 20, 30]), [lab, m] = R.pick([['1 h', 60], ['1 h 30', 90], ['2 h', 120], ['3 h', 180], ['4 h', 240]]);
        return numQ({ text: `Une bactérie se divise toutes les ${d} min. Combien de doublements en ${lab} ?`, label: 'k', unit: 'doublements', ans: r2(m / d),
          traps: [[r2(m * d), 'nb'], [r2(m - d), 'nb'], [r2(parseFloat(lab) * 100 / d), 'unite']], hint: `${lab} = ${m} min ; ${m} ÷ ${d}.` }); } },
      { label: 'Niveau 2 · Après k doublements', make(R) { const n0 = R.pick([1, 2, 3, 5, 10]), k = R.int(3, 8);
        return numQ({ text: `On part de ${n0} bactérie${n0 > 1 ? 's' : ''}. Combien y en a-t-il après ${k} doublements ?`, label: 'N', unit: 'bactéries', ans: n0 * 2 ** k,
          traps: [[n0 + 2 * k, 'double'], [n0 * 2 * k, 'puiss'], [n0 === 1 ? NaN : 2 ** k, 'puiss']], hint: `${n0} × 2^${k} = ${n0} × ${2 ** k}.` }); } },
      { label: 'Niveau 3 · Durée et nombre', make(R) { const n0 = R.pick([1, 2, 5, 10]), d = R.pick([20, 30]), k = R.int(3, 7), m = k * d;
        const lab = m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) : ''}` : `${m} min`;
        return numQ({ text: `${n0} bactérie${n0 > 1 ? 's' : ''}, un doublement toutes les ${d} min, pendant ${lab}. Combien de bactéries à la fin ?`, label: 'N', unit: 'bactéries', ans: n0 * 2 ** k,
          traps: [[n0 * 2 * k, 'puiss'], [n0 + 2 * k, 'double'], [n0 === 1 ? NaN : 2 ** k, 'puiss']], hint: `${m} min ÷ ${d} = ${k} doublements ; ${n0} × 2^${k}.` }); } },
    ],
  },
  life: {
    q: 'Tu laisses un sandwich au thon 3 h au soleil. 2 bactéries y doublent toutes les 20 min. Combien de bactéries au bout de 3 h ?',
    ar: 'تترك شطيرة تونة 3 h تحت الشمس. فيها بكتيريتان تتضاعفان كل 20 min. كم بكتيريا بعد 3 h؟',
    label: 'N', unit: 'bactéries', ans: 1024, traps: [[20, 'double'], [36, 'puiss'], [512, 'puiss']],
    hint: '180 ÷ 20 = 9 doublements ; 2 × 2⁹ = 2 × 512. Le froid du réfrigérateur ralentit tout cela.',
  },
  check: [
    { type: 'mcq', q: 'Quel médicament agit contre les bactéries ?', ar: 'أي دواء يؤثر في البكتيريا؟', options: [['un antibiotique', ''], ['aucun, seulement le vaccin', 'antib']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Après 4 doublements, 1 bactérie donne…', ar: 'بعد 4 تضاعفات، تعطي بكتيريا واحدة…', options: [['16', ''], ['8', 'double']] },
  ],
  pass: 4,
  challenge: { text: 'Une bactérie double toutes les 20 min. En combien de minutes atteint-elle plus de 1 000 bactéries (2¹⁰ = 1 024) ?', label: 't', unit: 'min', ans: 200,
    hint: '10 doublements × 20 min.' },
  summary: [
    { text: 'Je compte les doublements.', from: ['p0', 'c1'] },
    { text: 'Je calcule N₀ × 2ᵏ.', from: ['p1', 'c2', 'c4'] },
    { text: 'J’enchaîne durée, doublements et nombre.', from: ['p2', 'c3'] },
    { text: 'Je sais contre quoi agit un antibiotique.', from: ['c0', 'blanks'] } ],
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
