/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’excrétion urinaire', tache: 1, total: 3, app: 'svt',
    title: 'Le bilan de l’eau du corps', titleAr: 'حصيلة الماء في الجسم',
    objective: 'Établir le bilan de l’eau d’une journée : ce qui entre égale ce qui sort.', objectiveAr: 'إنجاز حصيلة الماء ليوم: ما يدخل يساوي ما يخرج.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Volumes moyens arrondis pour un adolescent par temps doux.' },
  misconceptions: {
    bilan: { fr: 'Chez une personne en bonne santé, l’eau qui entre en un jour égale l’eau qui sort.', ar: 'عند شخص سليم، الماء الذي يدخل في يوم يساوي الماء الذي يخرج.' },
    sorties: { fr: 'L’urine n’est pas la seule sortie : sueur, air expiré et selles font aussi perdre de l’eau.', ar: 'البول ليس المخرج الوحيد: العرق والهواء الزفيري والبراز تُفقد الماء أيضا.' },
    entrees: { fr: 'L’eau entre par les boissons, mais aussi par les aliments et par l’eau fabriquée dans les cellules.', ar: 'الماء يدخل بالمشروبات، وأيضا بالأغذية وبالماء الذي تنتجه الخلايا.' },
    ml: { fr: '1 L = 1 000 mL.', ar: '1 L = 1 000 mL.' },
    pct: { fr: 'Part en % = partie ÷ total × 100.', ar: 'النسبة المئوية = الجزء ÷ المجموع × 100.' },
  },
  keywords: [
    { fr: 'Bilan de l’eau', ar: 'حصيلة الماء', def: 'Comparaison de l’eau qui entre et de l’eau qui sort en un jour.', ex: '' },
    { fr: 'Entrées', ar: 'المداخيل', def: 'Boissons, eau des aliments, eau fabriquée par les cellules.', ex: '' },
    { fr: 'Sorties', ar: 'المخارج', def: 'Urine, sueur, air expiré, selles.', ex: '' },
    { fr: 'Urine', ar: 'البول', def: 'Liquide fabriqué par les reins, environ 1,5 L par jour.', ex: '' },
    { fr: 'Sueur', ar: 'العرق', def: 'Eau salée rejetée par la peau ; elle refroidit le corps.', ex: '' },
    { fr: 'Rein', ar: 'الكلية', def: 'Organe qui filtre le sang et fabrique l’urine.', ex: '' },
  ],
  prepare: [
    { q: '1,4 + 0,9 + 0,3 = ?', ar: '1,4 + 0,9 + 0,3 = ؟', options: [['2,6', ''], ['1,6', 'entrees']] },
    { q: '0,4 L = ? mL', ar: '0,4 L = ؟ mL', options: [['400 mL', ''], ['40 mL', 'ml']] },
    { q: 'Perd-on de l’eau en respirant ?', ar: 'هل نفقد الماء عند التنفس؟', options: [['oui', ''], ['non', 'sorties']] },
  ],
  target: {
    task: 'Faire le bilan de l’eau de ta journée et trouver le volume d’urine.',
    ar: 'إنجاز حصيلة الماء ليومك وإيجاد حجم البول.',
    criteria: ['Entrées = boissons + aliments + eau des cellules.', 'Sorties = urine + sueur + air expiré + selles.', 'Entrées = sorties.'],
    method: ['Additionner les entrées.', 'Additionner les sorties connues.', 'Urine = entrées − autres sorties.', 'Vérifier : les deux totaux sont égaux.'],
  },
  retiens: [
    { title: 'Ce qui entre, ce qui sort', ar: 'ما يدخل وما يخرج', lines: ['Entrées : boissons, aliments, eau fabriquée par les cellules.', 'Sorties : urine, sueur, air expiré, selles.', 'En bonne santé : entrées = sorties.'],
      check: { q: 'Entrées 2,6 L. Sorties ?', ar: 'المداخيل 2,6 L. المخارج؟', options: [['2,6 L', ''], ['1,5 L', 'bilan']] } },
    { title: 'Trouver une sortie', ar: 'إيجاد مخرج', lines: ['Sortie inconnue = total − sorties connues.', '2,6 − (0,5 + 0,4 + 0,2) = 1,5 L d’urine.', 'Il fait chaud : plus de sueur, moins d’urine.'],
      check: { q: 'Total 2,5 L ; sueur, souffle et selles : 1 L. Urine ?', ar: 'المجموع 2,5 L ؛ العرق والنفس والبراز: 1 L. البول؟', options: [['1,5 L', ''], ['3,5 L', 'bilan']] },
      blanks: [
        { text: 'Entrées {0} sorties.', answers: [0], code: 'bilan' },
        { text: 'On perd aussi de l’eau par la {0}.', answers: [2], code: 'sorties' },
        { text: '1 L = {0} mL.', answers: [4], code: 'ml' },
      ],
      bank: ['=', '>', 'sueur', 'salive', '1 000', '100'] },
  ],
  example: {
    intro: 'Une journée de Reda : boissons 1,4 L, aliments 0,9 L, eau des cellules 0,3 L. Il perd 0,5 L de sueur, 0,4 L par l’air expiré et 0,2 L dans les selles. Calculer :', expr: 'le volume de son urine',
    methods: [
      { name: 'Le bilan', ar: 'الحصيلة', steps: [
        { predict: { q: 'Total des entrées ?', options: [['2,6 L', ''], ['1,4 L', 'entrees']] }, op: '+', lines: ['Entrées : 1,4 + 0,9 + 0,3 = 2,6 L'], why: 'Les aliments et les cellules apportent aussi de l’eau.' },
        { op: '+', lines: ['Sorties connues : 0,5 + 0,4 + 0,2 = 1,1 L'], why: '' },
        { predict: { q: 'Urine ?', options: [['1,5 L', ''], ['3,7 L', 'bilan']] }, op: '2,6 − 1,1', lines: ['Urine : 2,6 − 1,1 = 1,5 L'], why: 'Entrées = sorties.' },
        { lines: ['Vérification : 1,5 + 0,5 + 0,4 + 0,2 = 2,6 L = entrées.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Toute l’eau que l’on perd sort par l’urine.', ar: 'كل الماء الذي نفقده يخرج مع البول.', truth: false, code: 'sorties', why: 'La sueur, l’air expiré et les selles en emportent aussi.' },
    { claim: 'Par une journée chaude, on urine moins si l’on boit autant.', ar: 'في يوم حار نتبول أقل إذا شربنا القدر نفسه.', truth: true, code: 'bilan', why: 'La sueur augmente ; les sorties restent égales aux entrées.' },
    { claim: 'Seules les boissons apportent de l’eau au corps.', ar: 'المشروبات وحدها تمنح الجسم الماء.', truth: false, code: 'entrees', why: 'Les fruits, la soupe, le pain… et les cellules en fournissent aussi.' },
  ],
  ensemble: {
    intro: 'Journée d’été de Salma : boissons 2,2 L, aliments 0,8 L, eau des cellules 0,3 L. Sorties : air expiré 0,4 L, selles 0,2 L, urine 1,5 L, sueur ?', expr: 'entrées 2,2 · 0,8 · 0,3 L',
    steps: [
      { type: 'num', q: 'A. Entrées = … L', ans: 3.3, traps: [[2.2, 'entrees'], [3, 'entrees']], hint: '2,2 + 0,8 + 0,3.' },
      { type: 'num', q: 'B. Sorties connues = … L', ans: 2.1, traps: [[1.5, 'sorties']], hint: '0,4 + 0,2 + 1,5.' },
      { type: 'num', q: 'C. Sueur = … L', ans: 1.2, traps: [[5.4, 'bilan']], hint: '3,3 − 2,1.' },
      { type: 'num', q: 'D. Sueur = … mL', ans: 1200, traps: [[120, 'ml'], [12, 'ml']], hint: '1,2 × 1 000.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle journée',
    levels: [
      { label: 'Niveau 1 · Les entrées', make(R) { const b = R.int(10, 25) / 10, a = R.int(6, 10) / 10, c = R.pick([0.3, 0.4]);
        return numQ({ text: `Boissons ${N(b)} L, eau des aliments ${N(a)} L, eau fabriquée par les cellules ${N(c)} L. Total des entrées ?`, label: 'E', unit: 'L', ans: r2(b + a + c),
          traps: [[b, 'entrees'], [r2(b + a), 'entrees']], hint: `${N(b)} + ${N(a)} + ${N(c)}.` }); } },
      { label: 'Niveau 2 · Le volume d’urine', make(R) { const u = R.int(10, 18) / 10, s = R.int(3, 12) / 10, o = R.pick([0.4, 0.5]), f = R.pick([0.1, 0.2]), E = r2(u + s + o + f);
        return numQ({ text: `Entrées : ${N(E)} L. Sorties : sueur ${N(s)} L, air expiré ${N(o)} L, selles ${N(f)} L, urine ?`, label: 'urine', unit: 'L', ans: u,
          traps: [[E, 'sorties'], [r2(E + s + o + f), 'bilan'], [r2(E - s), 'sorties']], hint: `${N(E)} − (${N(s)} + ${N(o)} + ${N(f)}).` }); } },
      { label: 'Niveau 3 · La part de l’urine', make(R) { const [u, E] = R.pick([[1.5, 2.5], [1.2, 2], [1.5, 3], [1.8, 3], [1.6, 2], [1.4, 2], [0.9, 3], [1.2, 2.4]]);
        return numQ({ text: `Sur ${N(E)} L d’eau perdue en un jour, l’urine représente ${N(u)} L. Quel pourcentage des sorties ?`, label: 'p', unit: '%', ans: r2(u / E * 100),
          traps: [[r2(u / E), 'pct'], [r2(E / u * 100), 'pct']], hint: `${N(u)} ÷ ${N(E)} × 100.` }); } },
    ],
  },
  life: {
    q: 'Pendant le jeûne, Karim boit 2 L entre le soir et l’aube. Sa journée lui fait perdre 0,6 L de sueur, 0,4 L par l’air expiré et 0,2 L de selles. Combien de litres d’urine si son bilan est équilibré (aliments et cellules : 1 L) ?',
    ar: 'أثناء الصيام يشرب كريم 2 L بين المساء والفجر. ويفقد في يومه 0,6 L عرقا و0,4 L مع الهواء الزفيري و0,2 L مع البراز. كم لترا من البول إذا كانت حصيلته متوازنة (الأغذية والخلايا: 1 L)؟',
    label: 'urine', unit: 'L', ans: 1.8, traps: [[0.8, 'entrees'], [4.2, 'bilan']],
    hint: 'Entrées 2 + 1 = 3 L ; urine = 3 − (0,6 + 0,4 + 0,2).',
  },
  check: [
    { type: 'mcq', q: 'Laquelle de ces sorties d’eau oublie-t-on souvent ?', ar: 'أي من مخارج الماء هذه ننساه غالبا؟', options: [['l’air expiré', ''], ['il n’y a que l’urine', 'sorties']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Chez une personne en bonne santé, sur une journée…', ar: 'عند شخص سليم، خلال يوم…', options: [['entrées = sorties', ''], ['les sorties dépassent toujours les entrées', 'bilan']] },
  ],
  pass: 4,
  challenge: { text: 'En un an (365 jours), environ combien de litres d’urine fabrique un adolescent qui en produit 1,5 L par jour ?', label: 'V', unit: 'L', ans: 547.5,
    hint: '1,5 × 365.' },
  summary: [
    { text: 'J’additionne les entrées d’eau.', from: ['p0', 'c1'] },
    { text: 'Je trouve une sortie avec le bilan.', from: ['p1', 'c2'] },
    { text: 'Je calcule la part de l’urine.', from: ['p2', 'c3'] },
    { text: 'Je connais toutes les sorties d’eau.', from: ['c0', 'c4', 'blanks'] } ],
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
