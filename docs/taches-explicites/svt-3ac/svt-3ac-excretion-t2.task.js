/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’excrétion urinaire', tache: 2, total: 3, app: 'svt',
    title: 'Les reins, des filtres géants', titleAr: 'الكليتان مصفاتان عملاقتان',
    objective: 'Comparer le volume filtré par les reins et le volume d’urine, et calculer ce qui est réabsorbé.', objectiveAr: 'مقارنة الحجم الذي ترشحه الكليتان بحجم البول، وحساب ما يُعاد امتصاصه.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeur moyenne arrondie : les reins filtrent environ 125 mL de plasma par minute, soit 180 L par jour.' },
  misconceptions: {
    reabs: { fr: 'Presque tout le liquide filtré retourne dans le sang : c’est la réabsorption (environ 99 %).', ar: 'تقريبا كل السائل المرشَّح يعود إلى الدم: هذا هو إعادة الامتصاص (حوالي 99 %).' },
    soust: { fr: 'Volume réabsorbé = volume filtré − volume d’urine.', ar: 'الحجم المعاد امتصاصه = الحجم المرشَّح − حجم البول.' },
    fois: { fr: '« Combien de fois plus » : on divise le grand volume par le petit.', ar: '« كم مرة أكثر »: نقسم الحجم الكبير على الصغير.' },
    temps: { fr: '1 jour = 1 440 min ; 1 h = 60 min. On multiplie le débit par minute.', ar: '1 يوم = 1 440 min ؛ 1 h = 60 min. نضرب الصبيب في الدقيقة.' },
    ml: { fr: '1 L = 1 000 mL : des mL aux L, on divise par 1 000.', ar: '1 L = 1 000 mL: من mL إلى L نقسم على 1 000.' },
  },
  keywords: [
    { fr: 'Rein', ar: 'الكلية', def: 'Organe en forme de haricot, deux dans le dos.', ex: '' },
    { fr: 'Néphron', ar: 'النفرون', def: 'Minuscule tube du rein qui filtre et fabrique l’urine.', ex: '' },
    { fr: 'Filtration', ar: 'الترشيح', def: 'Une partie du plasma passe du sang dans le néphron.', ex: '' },
    { fr: 'Urine primitive', ar: 'البول الأولي', def: 'Liquide filtré : environ 180 L par jour.', ex: '' },
    { fr: 'Réabsorption', ar: 'إعادة الامتصاص', def: 'L’eau, le glucose et les sels utiles retournent au sang.', ex: '' },
    { fr: 'Urine définitive', ar: 'البول النهائي', def: 'Ce qui reste : environ 1,5 L par jour.', ex: '' },
  ],
  prepare: [
    { q: '125 × 1 440 = ? mL', ar: '125 × 1 440 = ؟ mL', options: [['180 000', ''], ['1 565', 'temps']] },
    { q: '180 − 1,5 = ?', ar: '180 − 1,5 = ؟', options: [['178,5', ''], ['181,5', 'soust']] },
    { q: '180 ÷ 1,5 = ?', ar: '180 ÷ 1,5 = ؟', options: [['120', ''], ['178,5', 'fois']] },
  ],
  target: {
    task: 'Calculer ce que tes reins filtrent en un jour et ce qu’ils rendent au sang.',
    ar: 'حساب ما ترشحه كليتاك في يوم وما تعيدانه إلى الدم.',
    criteria: ['Filtré par jour = débit × 1 440, puis ÷ 1 000.', 'Réabsorbé = filtré − urine.', 'Combien de fois = filtré ÷ urine.'],
    method: ['Calculer le volume filtré.', 'Le convertir en litres.', 'Soustraire le volume d’urine.', 'Comparer par une division.'],
  },
  retiens: [
    { title: 'Filtrer puis récupérer', ar: 'الترشيح ثم الاسترجاع', lines: ['Les reins filtrent environ 125 mL de plasma par minute.', '125 × 1 440 = 180 000 mL = 180 L par jour.', 'Il ne reste que 1,5 L d’urine : le reste est réabsorbé.'],
      check: { q: '180 L filtrés, 1,5 L d’urine. Réabsorbé ?', ar: '180 L مرشحة، 1,5 L بول. المعاد امتصاصه؟', options: [['178,5 L', ''], ['1,5 L', 'reabs']] } },
    { title: 'Comparer', ar: 'المقارنة', lines: ['Réabsorbé = filtré − urine.', 'Filtré ÷ urine = 180 ÷ 1,5 = 120 fois.', 'Réabsorbé en % = réabsorbé ÷ filtré × 100 ≈ 99 %.'],
      check: { q: '150 L filtrés, 1,5 L d’urine. Combien de fois plus ?', ar: '150 L مرشحة، 1,5 L بول. كم مرة أكثر؟', options: [['100', ''], ['148,5', 'fois']] },
      blanks: [
        { text: 'Réabsorbé = filtré {0} urine.', answers: [0], code: 'soust' },
        { text: 'Combien de fois plus : on {0}.', answers: [2], code: 'fois' },
        { text: 'Environ {0} % du filtrat retourne au sang.', answers: [4], code: 'reabs' },
      ],
      bank: ['−', '+', 'divise', 'soustrait', '99', '1'] },
  ],
  example: {
    intro: 'Les reins de Reda filtrent 125 mL de plasma par minute ; il urine 1,5 L par jour. Calculer :', expr: 'le volume filtré par jour et le volume réabsorbé',
    methods: [
      { name: 'Du débit au bilan', ar: 'من الصبيب إلى الحصيلة', steps: [
        { predict: { q: 'Volume filtré par jour ?', options: [['180 L', ''], ['7,5 L', 'temps']] }, op: '× 1 440 ÷ 1 000', lines: ['125 × 1 440 = 180 000 mL = 180 L'], why: '1 440 minutes dans un jour.' },
        { predict: { q: 'Volume réabsorbé ?', options: [['178,5 L', ''], ['181,5 L', 'soust']] }, op: '180 − 1,5', lines: ['180 − 1,5 = 178,5 L'], why: '' },
        { op: '178,5 ÷ 180 × 100', lines: ['178,5 ÷ 180 × 100 ≈ 99,2 %'], why: '' },
        { lines: ['Les reins de Reda rendent au sang plus de 99 % de ce qu’ils filtrent.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Tout le liquide filtré par les reins devient de l’urine.', ar: 'كل السائل الذي ترشحه الكليتان يصير بولا.', truth: false, code: 'reabs', why: 'Plus de 99 % retourne dans le sang.' },
    { claim: 'Les reins filtrent environ 120 fois plus de liquide qu’ils ne fabriquent d’urine.', ar: 'الكليتان ترشحان حوالي 120 مرة أكثر مما تنتجان من البول.', truth: true, code: 'fois', why: '180 ÷ 1,5 = 120.' },
    { claim: '125 mL par minute font 7,5 L par jour.', ar: '125 mL في الدقيقة تعطي 7,5 L في اليوم.', truth: false, code: 'temps', why: '7,5 L, c’est en une heure ; en un jour : 180 L.' },
  ],
  ensemble: {
    intro: 'Les reins de Hiba filtrent 120 mL par minute ; elle urine 1,8 L par jour.', expr: '120 mL/min · urine 1,8 L',
    steps: [
      { type: 'num', q: 'A. Filtré en une heure = … L', ans: 7.2, traps: [[7200, 'ml'], [2, 'temps']], hint: '120 × 60 = 7 200 mL.' },
      { type: 'num', q: 'B. Filtré en un jour = … L', ans: 172.8, traps: [[172800, 'ml'], [7.2, 'temps']], hint: '7,2 × 24.' },
      { type: 'num', q: 'C. Réabsorbé = … L', ans: 171, traps: [[174.6, 'soust'], [1.8, 'reabs']], hint: '172,8 − 1,8.' },
      { type: 'num', q: 'D. Le filtré est … fois plus grand que l’urine', ans: 96, traps: [[171, 'fois']], hint: '172,8 ÷ 1,8.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveaux reins',
    levels: [
      { label: 'Niveau 1 · Filtré par jour', make(R) { const f = R.pick([100, 105, 110, 115, 120, 125, 130]);
        return numQ({ text: `Les reins filtrent ${f} mL de plasma par minute. Combien de litres par jour (1 440 min) ?`, label: 'V', unit: 'L', ans: r2(f * 1440 / 1000),
          traps: [[f * 1440, 'ml'], [r2(f * 60 / 1000), 'temps'], [r2(f * 24 / 1000), 'temps']], hint: `${f} × 1 440 mL, puis ÷ 1 000.` }); } },
      { label: 'Niveau 2 · Réabsorbé', make(R) { const F = R.pick([150, 160, 170, 180, 190]), U = R.pick([1, 1.2, 1.5, 1.8, 2]);
        return numQ({ text: `Les reins filtrent ${F} L par jour et l’urine fait ${N(U)} L. Quel volume retourne dans le sang ?`, label: 'V', unit: 'L', ans: r2(F - U),
          traps: [[r2(F + U), 'soust'], [U, 'reabs'], [r2(F / U), 'fois']], hint: `${F} − ${N(U)}.` }); } },
      { label: 'Niveau 3 · Combien de fois plus', make(R) { const [F, U] = R.pick([[180, 1.5], [150, 1.5], [160, 2], [180, 1.2], [144, 1.8], [170, 1.7], [180, 2]]);
        return numQ({ text: `Filtré : ${F} L par jour. Urine : ${N(U)} L par jour. Le filtré est combien de fois plus grand que l’urine ?`, label: 'k', unit: 'fois', ans: r2(F / U),
          traps: [[r2(F - U), 'fois'], [r2(F * U), 'fois'], [r2(U / F), 'fois']], hint: `${F} ÷ ${N(U)}.` }); } },
    ],
  },
  life: {
    q: 'Tes reins filtrent 180 L par jour. Combien de bouteilles de 1,5 L faudrait-il pour contenir ce volume ?',
    ar: 'كليتاك ترشحان 180 L في اليوم. كم قارورة من 1,5 L نحتاج لاحتواء هذا الحجم؟',
    label: 'n', unit: 'bouteilles', ans: 120, traps: [[270, 'fois'], [178.5, 'fois']],
    hint: '180 ÷ 1,5. Et pourtant, une seule bouteille d’urine en sort.',
  },
  check: [
    { type: 'mcq', q: 'Que devient la plus grande partie du liquide filtré ?', ar: 'ماذا يصير معظم السائل المرشَّح؟', options: [['il retourne dans le sang', ''], ['il devient de l’urine', 'reabs']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Où se fait la filtration du sang ?', ar: 'أين يتم ترشيح الدم؟', options: [['dans les néphrons des reins', ''], ['dans la vessie', 'reabs']] },
  ],
  pass: 4,
  challenge: { text: 'En un an (365 jours), combien de litres de plasma filtrent des reins qui filtrent 180 L par jour ?', label: 'V', unit: 'L', ans: 65700,
    hint: '180 × 365.' },
  summary: [
    { text: 'Je calcule le volume filtré par jour.', from: ['p0', 'c1'] },
    { text: 'Je calcule le volume réabsorbé.', from: ['p1', 'c2'] },
    { text: 'Je compare filtré et urine.', from: ['p2', 'c3'] },
    { text: 'Je sais où va le filtrat.', from: ['c0', 'c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const BLUE = '#3a7fc2', URI = '#d9b23a';
  /* water balance: two stacked columns, entries and exits; a null value shows as ? */
  const bal = (ins, outs, o = {}) => { const tot = Math.max(ins.reduce((s, x) => s + (x[1] || 0), 0), outs.reduce((s, x) => s + (x[1] || 0), 0), o.tot || 0), sc = 120 / tot;
    const col = (x, parts, lab) => { let y = 150, b = '';
      parts.forEach(([nm, v, c]) => { const h = (v === null ? o.gap || 0.5 : v) * sc; y -= h;
        b += G.rect(x, y, 70, h, { fill: c, op: v === null ? 0.12 : 0.5, c: v === null ? 'heat' : c, dash: v === null ? 1 : 0, w: 1.5, fx: v === null ? 'pulse' : null }) +
          (h > 13 ? G.text(x + 35, y + h / 2 + 4, v === null ? `${nm} ?` : `${nm} ${n(v)}`, { size: 10 }) : ''); });
      return b + G.text(x + 35, 166, lab, { size: 12, bold: true }); };
    return G.svg(320, 175, col(55, ins, 'entrées') + col(195, outs, 'sorties') + G.text(160, 90, '=', { size: 22, bold: true }) + G.text(160, 14, o.t || 'en litres, sur une journée', { size: 11, c: 'soft' }), { label: 'Bilan de l’eau : entrées et sorties' }); };
  const IN = (b, a, c) => [['boissons', b, BLUE], ['aliments', a, 'ok'], ['cellules', c, 'glow']];
  const OUT = (u, s, r, f) => [['urine', u, URI], ['sueur', s, 'heat'], ['souffle', r, 'blue'], ['selles', f, 'soft']];
  /* the kidney filter: a big filtered volume, most of it back to the blood, a little urine */
  const kid = (F, U, o = {}) => G.svg(320, 180, G.poly([[60, 60], [45, 80], [48, 120], [70, 140], [95, 128], [92, 100], [100, 78], [85, 58]], { fill: 'heat', op: 0.45, c: 'heat', w: 2 }) + G.text(72, 165, 'rein', { size: 12, c: 'soft' }) +
    G.arrow(105, 70, 175, 50, { c: 'ink', w: 2 }) + G.text(240, 46, o.f || (F === null ? '? L filtrés' : `${S3(F)} L filtrés`), { size: 13, bold: true, fx: pulse(o.f || (F === null ? '?' : '')) }) +
    G.arrow(175, 72, 260, 100, { c: 'heat', w: 3.5, fx: 'drift' }) + G.text(255, 120, o.r || 'retour au sang', { size: 12, bold: !!o.r, fx: pulse(o.r) }) +
    G.arrow(105, 125, 175, 150, { c: URI, w: 1.6 }) + G.rect(180, 138, 22, 34, { fill: URI, op: 0.5, c: URI, rx: 3 }) + G.text(212, 160, o.u || (U === null ? 'urine ?' : `urine ${n(U)} L`), { size: 12, anchor: 'start', fx: pulse(o.u) }), { label: 'Le rein filtre beaucoup et rend presque tout au sang' });
  /* two beakers: plasma and urine, dots for urea */
  const beak = (cp, cu, o = {}) => { const dots = (x, k) => { let b = ''; for (let i = 0; i < k; i++) b += G.circle(x + 14 + (i % 6) * 10, 150 - Math.floor(i / 6) * 10, 3, { fill: 'heat', c: 'none' }); return b; };
    return G.svg(320, 185, G.poly([[40, 60], [40, 160], [120, 160], [120, 60]], { open: 1, c: 'ink' }) + G.rect(42, 80, 76, 78, { fill: 'heat', op: 0.15, c: 'none' }) + dots(40, 1) +
      G.poly([[200, 60], [200, 160], [280, 160], [280, 60]], { open: 1, c: 'ink' }) + G.rect(202, 80, 76, 78, { fill: URI, op: 0.25, c: 'none' }) + dots(200, Math.min(42, o.k ?? 42)) +
      G.text(80, 50, cp === null ? 'plasma ?' : `plasma ${n(cp)} g/L`, { size: 12, bold: true }) + G.text(240, 50, cu === null ? 'urine ?' : `urine ${n(cu)} g/L`, { size: 12, bold: true, fx: cu === null ? 'pulse' : null }) +
      G.text(160, 182, o.t || 'urée : × ? fois', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'Urée dans le plasma et dans l’urine' }); };
  /* one beaker: concentration × volume = mass */
  const mass = (C, V, o = {}) => { const h = Math.min(110, V * 50);
    return G.svg(320, 175, G.poly([[70, 30], [70, 150], [150, 150], [150, 30]], { open: 1, c: 'ink' }) + G.rect(72, 148 - h, 76, h, { fill: URI, op: 0.35, c: 'none' }) +
      G.text(110, 168, V === null ? '? L' : `${n(V)} L`, { size: 13, bold: true, fx: V === null ? 'pulse' : null }) + G.text(240, 60, C === null ? '? g/L' : `${n(C)} g/L`, { size: 14, bold: true, fx: C === null ? 'pulse' : null }) +
      G.text(240, 80, 'd’urée', { size: 12, c: 'soft' }) + G.text(240, 125, o.m ?? '? g', { size: 15, bold: true, fx: pulse(o.m ?? '?') }) + G.text(240, 145, 'en un jour', { size: 12, c: 'soft' }), { label: 'Une urine : concentration, volume et masse d’urée' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = bal(IN(1.4, 0.9, 0.3), OUT(1.5, 0.5, 0.4, 0.2)); T.keywords[1].fig = bal(IN(1.4, 0.9, 0.3), [['', 2.6, 'line']]); T.keywords[2].fig = bal([['', 2.6, 'line']], OUT(1.5, 0.5, 0.4, 0.2));
    T.keywords[3].fig = kid(180, 1.5); T.keywords[4].fig = bal(IN(2.2, 0.8, 0.3), OUT(1.5, 1.2, 0.4, 0.2), { t: 'journée chaude' }); T.keywords[5].fig = kid(180, 1.5);
    T.target.fig = bal(IN(1.4, 0.9, 0.3), OUT(null, 0.5, 0.4, 0.2), { gap: 1.5 });
    T.retiens[0].fig = bal(IN(1.4, 0.9, 0.3), OUT(1.5, 0.5, 0.4, 0.2)); T.retiens[1].fig = bal(IN(1.4, 0.9, 0.3), OUT(null, 0.5, 0.4, 0.2), { gap: 1.5 });
    T.prepare[2].fig = bal([['', 2.6, 'line']], OUT(1.5, 0.5, null, 0.2), { gap: 0.4 });
    T.example.fig = k => bal(IN(1.4, 0.9, 0.3), OUT(k >= 3 ? 1.5 : null, 0.5, 0.4, 0.2), { gap: 1.5, t: k >= 1 ? 'entrées : 2,6 L' : 'en litres, sur une journée' });
    T.attention[0].fig = bal([['', 2.6, 'line']], OUT(1.5, 0.5, 0.4, 0.2)); T.attention[1].fig = bal(IN(2.2, 0.8, 0.3), OUT(1.5, 1.2, 0.4, 0.2), { t: 'chaleur : plus de sueur' });
    T.ensemble.fig = bal(IN(2.2, 0.8, 0.3), OUT(1.5, null, 0.4, 0.2), { gap: 1.2 });
    wrap(P[0], v => bal([['boissons', v[0], BLUE], ['aliments', v[1], 'ok'], ['cellules', v[2], 'glow']], [['total', null, 'line']], { gap: v[0] + v[1] + v[2] }));
    wrap(P[1], v => bal([['', v[0], 'line']], OUT(null, v[1], v[2], v[3]), { gap: Math.max(0.3, v[0] - v[1] - v[2] - v[3]) }));
    wrap(P[2], v => bal([['', v[0], 'line']], [['urine', v[1], URI], ['autres', v[0] - v[1], 'soft']], { t: 'urine : ? %' }));
    T.life.fig = bal([['boissons', 2, BLUE], ['aliments, cellules', 1, 'ok']], OUT(null, 0.6, 0.4, 0.2), { gap: 1.8 });
    T.challenge.fig = kid(null, 1.5, { f: '365 jours', u: 'urine 1,5 L par jour', r: '? L en un an' });
  }
  if (t === 2) {
    T.keywords[0].fig = kid(180, 1.5); T.keywords[1].fig = kid(180, 1.5); T.keywords[2].fig = kid(180, 1.5, { r: '' }); T.keywords[3].fig = kid(180, null, { u: '' });
    T.keywords[4].fig = kid(180, 1.5, { r: '178,5 L au sang' }); T.keywords[5].fig = kid(180, 1.5);
    T.target.fig = kid(null, 1.5, { r: '? L au sang' });
    T.retiens[0].fig = kid(180, 1.5, { r: '178,5 L au sang' }); T.retiens[1].fig = kid(180, 1.5, { r: '× 120' });
    T.example.fig = k => kid(k >= 1 ? 180 : null, 1.5, { r: k >= 2 ? '178,5 L au sang' : '? L au sang' });
    T.attention[0].fig = kid(180, 1.5, { r: '99 % au sang' }); T.attention[2].fig = kid(null, null, { f: '125 mL/min · 1 jour ?', u: 'urine' });
    T.ensemble.fig = kid(null, 1.8, { f: '120 mL/min', r: '? L au sang' });
    wrap(P[0], v => kid(null, null, { f: `${v[0]} mL/min · 1 jour ?`, u: 'urine' }));
    wrap(P[1], v => kid(v[0], v[1], { r: '? L au sang' }));
    wrap(P[2], v => kid(v[0], v[1], { r: 'filtré ÷ urine ?' }));
    T.life.fig = kid(180, 1.5, { r: '? bouteilles' }); T.challenge.fig = kid(180, 1.5, { f: '180 L × 365 ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = beak(0.3, 20, { t: 'urée' }); T.keywords[1].fig = beak(0.3, 20, { t: '≈ 67 fois' }); T.keywords[2].fig = mass(20, 1.5, { m: '30 g' });
    T.keywords[3].fig = beak(1, 0, { k: 0, t: 'glucose : 1 g/L → 0' }); T.keywords[4].fig = mass(20, 1.5, { m: '30 g' }); T.keywords[5].fig = beak(0.3, 20, { t: 'analyse' });
    T.target.fig = mass(20, 1.5);
    T.retiens[0].fig = mass(20, 1.5, { m: '30 g' }); T.retiens[1].fig = beak(0.3, 20, { t: '20 ÷ 0,3 ≈ 67' });
    T.example.fig = k => k >= 2 ? beak(0.3, 21, { t: k >= 2 ? '× 70' : 'urée : × ? fois' }) : mass(21, 1.5, { m: k >= 1 ? '31,5 g' : '? g' });
    T.attention[0].fig = beak(1, 0, { k: 0, t: 'glucose' }); T.attention[1].fig = beak(0.3, 20, { t: 'urée' });
    T.ensemble.fig = mass(24, 1.25);
    wrap(P[0], v => mass(v[0], v[1]));
    wrap(P[1], v => beak(v[0], v[1]));
    wrap(P[2], v => mass(null, v[1], { m: `${v[0]} g` }));
    T.life.fig = mass(18, 1.5); T.challenge.fig = beak(0.3, null, { t: '× 70' });
    T.check[4].fig = beak(1, null, { k: 6, t: 'glucose dans l’urine ?' });
  }
}

/* TASK:END */
