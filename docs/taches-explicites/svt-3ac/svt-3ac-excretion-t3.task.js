/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’excrétion urinaire', tache: 3, total: 3, app: 'svt',
    title: 'Ce que l’urine emporte', titleAr: 'ما يحمله البول',
    objective: 'Calculer la masse d’urée éliminée et comparer la composition du plasma et de l’urine.', objectiveAr: 'حساب كتلة البولة المطروحة ومقارنة تركيب البلازما والبول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs moyennes arrondies : urée environ 0,3 g/L dans le plasma et 20 g/L dans l’urine ; glucose environ 1 g/L dans le plasma et absent de l’urine normale.' },
  misconceptions: {
    masse: { fr: 'Masse = concentration (g/L) × volume (L) : on multiplie.', ar: 'الكتلة = التركيز (g/L) × الحجم (L): نضرب.' },
    conc: { fr: 'Concentration = masse ÷ volume (g/L).', ar: 'التركيز = الكتلة ÷ الحجم (g/L).' },
    fois: { fr: '« Combien de fois plus concentrée » : concentration de l’urine ÷ concentration du plasma.', ar: '« كم مرة أكثر تركيزا »: تركيز البول ÷ تركيز البلازما.' },
    glucose: { fr: 'Le glucose est entièrement réabsorbé : l’urine normale n’en contient pas.', ar: 'الغلوكوز يُعاد امتصاصه كليا: البول العادي لا يحتوي عليه.' },
    uree: { fr: 'L’urée est un déchet fabriqué par le foie et éliminé par les reins.', ar: 'البولة فضلة يصنعها الكبد وتطرحها الكليتان.' },
  },
  keywords: [
    { fr: 'Plasma', ar: 'البلازما', def: 'Partie liquide du sang.', ex: '' },
    { fr: 'Urée', ar: 'البولة', def: 'Déchet azoté fabriqué par le foie.', ex: '' },
    { fr: 'Concentration', ar: 'التركيز', def: 'Masse dissoute dans un litre (g/L).', ex: '' },
    { fr: 'Glucose', ar: 'الغلوكوز', def: 'Sucre du sang, environ 1 g/L ; absent de l’urine normale.', ex: '' },
    { fr: 'Excrétion', ar: 'الإطراح', def: 'Élimination des déchets hors du corps.', ex: '' },
    { fr: 'Analyse d’urine', ar: 'تحليل البول', def: 'Elle révèle certaines maladies des reins ou le diabète.', ex: '' },
  ],
  prepare: [
    { q: '20 × 1,5 = ?', ar: '20 × 1,5 = ؟', options: [['30', ''], ['21,5', 'masse']] },
    { q: '18 ÷ 0,3 = ?', ar: '18 ÷ 0,3 = ؟', options: [['60', ''], ['5,4', 'fois']] },
    { q: 'L’urine normale contient-elle du glucose ?', ar: 'هل يحتوي البول العادي على الغلوكوز؟', options: [['non', ''], ['oui, autant que le sang', 'glucose']] },
  ],
  target: {
    task: 'Calculer la masse d’urée que tu élimines en un jour et dire combien l’urine la concentre.',
    ar: 'حساب كتلة البولة التي تطرحها في يوم، وتحديد كم مرة يركّزها البول.',
    criteria: ['Masse = concentration × volume.', 'Concentration = masse ÷ volume.', 'Facteur = C urine ÷ C plasma.'],
    method: ['Lire la concentration et le volume.', 'Multiplier pour la masse.', 'Diviser pour une concentration.', 'Comparer urine et plasma par une division.'],
  },
  retiens: [
    { title: 'Masse et concentration', ar: 'الكتلة والتركيز', lines: ['Masse (g) = concentration (g/L) × volume (L).', 'Concentration = masse ÷ volume.', '20 g/L × 1,5 L = 30 g d’urée par jour.'],
      check: { q: 'Urine : 18 g/L d’urée ; 2 L. Masse ?', ar: 'البول: 18 g/L من البولة؛ 2 L. الكتلة؟', options: [['36 g', ''], ['9 g', 'masse']] } },
    { title: 'Plasma et urine', ar: 'البلازما والبول', lines: ['Urée : 0,3 g/L dans le plasma, environ 20 g/L dans l’urine.', 'Le rein concentre l’urée : 20 ÷ 0,3 ≈ 67 fois.', 'Glucose : 1 g/L dans le plasma, 0 dans l’urine normale.'],
      check: { q: 'Plasma 0,4 g/L ; urine 24 g/L. Facteur ?', ar: 'البلازما 0,4 g/L ؛ البول 24 g/L. المعامل؟', options: [['60', ''], ['9,6', 'fois']] },
      blanks: [
        { text: 'Masse = concentration {0} volume.', answers: [0], code: 'masse' },
        { text: 'L’urée est fabriquée par {0}.', answers: [2], code: 'uree' },
        { text: 'L’urine normale contient {0} glucose.', answers: [4], code: 'glucose' },
      ],
      bank: ['×', '÷', 'le foie', 'le rein', 'pas de', 'beaucoup de'] },
  ],
  example: {
    intro: 'Hamza fabrique 1,5 L d’urine par jour ; elle contient 21 g/L d’urée. Son plasma en contient 0,3 g/L. Calculer :', expr: 'la masse d’urée éliminée et le facteur de concentration',
    methods: [
      { name: 'Masse puis facteur', ar: 'الكتلة ثم المعامل', steps: [
        { predict: { q: 'Masse d’urée par jour ?', options: [['31,5 g', ''], ['14 g', 'masse']] }, op: '21 × 1,5', lines: ['21 × 1,5 = 31,5 g d’urée'], why: 'g/L × L = g.' },
        { predict: { q: 'Combien de fois plus concentrée que le plasma ?', options: [['70 fois', ''], ['6,3 fois', 'fois']] }, op: '21 ÷ 0,3', lines: ['21 ÷ 0,3 = 70'], why: '' },
        { op: '0 g', lines: ['Glucose : 1 g/L dans le plasma, 0 g/L dans son urine.'], why: 'Tout le glucose filtré est réabsorbé.' },
        { lines: ['Les reins de Hamza éliminent 31,5 g d’urée par jour, concentrée 70 fois, et gardent tout le glucose.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'L’urine d’une personne en bonne santé contient du glucose.', ar: 'بول شخص سليم يحتوي على الغلوكوز.', truth: false, code: 'glucose', why: 'Le glucose est entièrement réabsorbé ; sa présence fait penser au diabète.' },
    { claim: 'L’urée est plus concentrée dans l’urine que dans le plasma.', ar: 'البولة أكثر تركيزا في البول منها في البلازما.', truth: true, code: 'fois', why: 'Environ 20 g/L contre 0,3 g/L.' },
    { claim: 'L’urée est fabriquée par les reins.', ar: 'البولة تصنعها الكليتان.', truth: false, code: 'uree', why: 'Le foie la fabrique ; les reins l’éliminent.' },
  ],
  ensemble: {
    intro: 'Analyse de Nour : urine 1,25 L par jour avec 24 g/L d’urée ; plasma 0,4 g/L d’urée et 1 g/L de glucose.', expr: 'urine 1,25 L · 24 g/L',
    steps: [
      { type: 'num', q: 'A. Urée éliminée = … g', ans: 30, traps: [[19.2, 'masse'], [25.25, 'masse']], hint: '24 × 1,25.' },
      { type: 'num', q: 'B. Facteur de concentration = …', ans: 60, traps: [[9.6, 'fois'], [23.6, 'fois']], hint: '24 ÷ 0,4.' },
      { type: 'num', q: 'C. Glucose dans 1 L de son urine normale = … g', ans: 0, traps: [[1, 'glucose'], [1.25, 'glucose']], hint: 'Le glucose est réabsorbé.' },
      { type: 'num', q: 'D. Glucose dans 3 L de plasma = … g', ans: 3, traps: [[0.33, 'masse']], hint: '1 × 3.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle analyse',
    levels: [
      { label: 'Niveau 1 · Masse d’urée', make(R) { const C = R.pick([15, 18, 20, 22, 25]), V = R.pick([1, 1.2, 1.5, 1.8, 2]);
        return numQ({ text: `L’urine contient ${C} g/L d’urée. On en fabrique ${N(V)} L par jour. Masse d’urée éliminée par jour ?`, label: 'm', unit: 'g', ans: r2(C * V),
          traps: [[r2(C / V), 'masse'], [r2(C + V), 'masse']], hint: `${C} × ${N(V)}.` }); } },
      { label: 'Niveau 2 · Facteur de concentration', make(R) { const Cp = R.pick([0.25, 0.3, 0.4, 0.5]), k = R.pick([40, 50, 60, 70, 80]), Cu = r2(Cp * k);
        return numQ({ text: `Urée : ${N(Cp)} g/L dans le plasma, ${N(Cu)} g/L dans l’urine. L’urine est combien de fois plus concentrée ?`, label: 'k', unit: 'fois', ans: k,
          traps: [[r2(Cu * Cp), 'fois'], [r2(Cu - Cp), 'fois'], [r2(Cp / Cu), 'fois']], hint: `${N(Cu)} ÷ ${N(Cp)}.` }); } },
      { label: 'Niveau 3 · Concentration de l’urine', make(R) { const [m, V] = R.pick([[30, 1.5], [27, 1.8], [24, 1.2], [36, 1.8], [33, 1.5], [36, 2], [27, 1.5], [40, 2]]);
        return numQ({ text: `En un jour, ${m} g d’urée sont éliminés dans ${N(V)} L d’urine. Quelle est la concentration de l’urée dans l’urine ?`, label: 'C', unit: 'g/L', ans: r2(m / V),
          traps: [[r2(m * V), 'conc'], [r2(V / m), 'conc']], hint: `${m} ÷ ${N(V)}.` }); } },
    ],
  },
  life: {
    q: 'Le médecin lit sur l’analyse de Saïd : urée 18 g/L dans l’urine, 1,5 L par jour. Quelle masse d’urée élimine-t-il par jour ?',
    ar: 'يقرأ الطبيب في تحليل سعيد: البولة 18 g/L في البول، و1,5 L في اليوم. ما كتلة البولة التي يطرحها في اليوم؟',
    label: 'm', unit: 'g', ans: 27, traps: [[12, 'masse'], [19.5, 'masse']],
    hint: '18 × 1,5. S’il y avait du glucose dans cette urine, le médecin chercherait un diabète.',
  },
  check: [
    { type: 'mcq', q: 'Quel organe fabrique l’urée ?', ar: 'أي عضو يصنع البولة؟', options: [['le foie', ''], ['le rein', 'uree']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Du glucose dans l’urine fait penser à…', ar: 'وجود الغلوكوز في البول يجعلنا نفكر في…', options: [['un diabète', ''], ['une bonne santé', 'glucose']] },
  ],
  pass: 4,
  challenge: { text: 'Le plasma contient 0,3 g/L d’urée et l’urine la concentre 70 fois. Quelle est la concentration de l’urée dans l’urine ?', label: 'C', unit: 'g/L', ans: 21,
    hint: '0,3 × 70.' },
  summary: [
    { text: 'Je calcule une masse d’urée.', from: ['p0', 'c1'] },
    { text: 'Je calcule un facteur de concentration.', from: ['p1', 'c2'] },
    { text: 'Je calcule une concentration.', from: ['p2', 'c3'] },
    { text: 'Je sais ce que l’urine contient et ne contient pas.', from: ['c0', 'c4', 'blanks'] } ],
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
