/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les angles du triangle',
    tache: 2, total: 3,
    title: 'Les angles des triangles particuliers',
    titleAr: 'زوايا المثلثات الخاصة',
    objective: 'Calculer les angles d’un triangle isocèle, équilatéral ou rectangle.',
    objectiveAr: 'حساب زوايا مثلث متساوي الساقين أو متساوي الأضلاع أو قائم الزاوية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    base: { fr: 'Dans un triangle isocèle, les deux angles À LA BASE sont égaux, pas l’angle au sommet.', ar: 'في المثلث متساوي الساقين، الزاويتان عند القاعدة متساويتان وليس زاوية الرأس.' },
    moitie: { fr: 'Si on connaît l’angle au sommet : chaque angle à la base = (180 − sommet) ÷ 2.', ar: 'إذا علمنا زاوية الرأس: كل زاوية قاعدة = (180 − الرأس) ÷ 2.' },
    sommet: { fr: 'Si on connaît un angle à la base : angle au sommet = 180 − 2 × base.', ar: 'إذا علمنا زاوية قاعدة: زاوية الرأس = 180 − 2 × القاعدة.' },
    droit: { fr: 'Dans un triangle rectangle, les deux angles aigus font 90° ensemble.', ar: 'في المثلث القائم الزاوية مجموع الزاويتين الحادتين 90°.' },
    equi: { fr: 'Un triangle équilatéral a trois angles de 60°.', ar: 'المثلث متساوي الأضلاع زواياه الثلاث 60°.' },
  },
  keywords: [
    { fr: 'Triangle isocèle', ar: 'مثلث متساوي الساقين', def: 'Deux côtés égaux, deux angles à la base égaux.', ex: 'AB = AC, B̂ = Ĉ' },
    { fr: 'Sommet principal', ar: 'الرأس الرئيسي', def: 'Le sommet entre les deux côtés égaux.', ex: 'A' },
    { fr: 'Angles à la base', ar: 'زاويتا القاعدة', def: 'Les deux angles égaux.', ex: 'B̂ et Ĉ' },
    { fr: 'Triangle équilatéral', ar: 'مثلث متساوي الأضلاع', def: 'Trois côtés égaux, trois angles de 60°.', ex: '60° + 60° + 60°' },
    { fr: 'Triangle rectangle', ar: 'مثلث قائم الزاوية', def: 'Un angle de 90°.', ex: 'Â = 90°' },
    { fr: 'Angles complémentaires', ar: 'زاويتان متتامتان', def: 'Leur somme fait 90°.', ex: '30° et 60°' },
  ],
  prepare: [
    { q: '(180 − 40) ÷ 2 = ?', ar: '(180 − 40) ÷ 2 = ؟', options: [['70', ''], ['160', 'moitie'], ['140', 'moitie']] },
    { q: '180 − 2 × 35 = ?', ar: '180 − 2 × 35 = ؟', options: [['110', ''], ['145', 'sommet'], ['290', 'sommet']] },
    { q: '90 − 28 = ?', ar: '90 − 28 = ؟', options: [['62', ''], ['152', 'droit']] },
  ],
  target: {
    task: 'Calculer les angles manquants d’un triangle particulier.',
    ar: 'حساب الزوايا الناقصة لمثلث خاص.',
    criteria: ['Je reconnais le type de triangle.', 'J’utilise sa propriété (angles égaux, 60°, 90°).', 'Je vérifie que la somme fait 180°.'],
    method: ['Isocèle, sommet connu : base = (180 − sommet) ÷ 2.', 'Isocèle, base connue : sommet = 180 − 2 × base.', 'Rectangle : angle aigu = 90 − l’autre.', 'Équilatéral : 60° partout.'],
  },
  retiens: [
    { title: 'Isocèle', ar: 'متساوي الساقين', lines: ['ABC isocèle en A : B̂ = Ĉ.', 'Â = 50° : B̂ = Ĉ = (180 − 50) ÷ 2 = 65°.', 'B̂ = 70° : Ĉ = 70° et Â = 180 − 140 = 40°.'],
      check: { q: 'ABC isocèle en A, Â = 80°. B̂ = ?', ar: 'ABC متساوي الساقين في A، Â = 80°. B̂ = ؟', options: [['50°', ''], ['80°', 'base'], ['100°', 'moitie']] } },
    { title: 'Rectangle et équilatéral', ar: 'قائم ومتساوي الأضلاع', lines: ['ABC rectangle en A, B̂ = 35° : Ĉ = 90 − 35 = 55°.', 'Équilatéral : 180 ÷ 3 = 60° pour chaque angle.', 'Rectangle isocèle : 45° et 45°.'],
      check: { q: 'DEF rectangle en E, D̂ = 62°. F̂ = ?', ar: 'DEF قائم في E، D̂ = 62°. F̂ = ؟', options: [['28°', ''], ['118°', 'droit']] },
      blanks: [
        { text: 'Dans un triangle isocèle, les angles {0} sont égaux.', answers: [0], code: 'base' },
        { text: 'Dans un triangle rectangle, les angles aigus font {0}.', answers: [2], code: 'droit' },
        { text: 'Un triangle équilatéral a trois angles de {0}.', answers: [4], code: 'equi' },
      ],
      bank: ['à la base', 'au sommet', '90°', '180°', '60°', '45°'] },
  ],
  example: {
    intro: 'MNP est isocèle en M et N̂ = 72°. Calculer :', expr: 'P̂ et M̂',
    methods: [
      { name: 'Propriété', ar: 'الخاصية', steps: [
        { predict: { q: 'P̂ = ?', options: [['72°', ''], ['36°', 'base'], ['108°', 'sommet']] }, op: 'base', lines: ['P̂ = N̂ = 72°'], why: 'Angles à la base d’un triangle isocèle en M.' },
        { predict: { q: 'M̂ = ?', options: [['36°', ''], ['108°', 'sommet'], ['54°', 'moitie']] }, op: 'somme', lines: ['M̂ = 180 − 2 × 72 = 36°'], why: '' },
        { lines: ['P̂ = 72° et M̂ = 36°'], why: '72 + 72 + 36 = 180 ✓', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'ABC isocèle en A avec Â = 30° : B̂ = 30°.', ar: 'ABC متساوي الساقين في A مع Â = 30°: B̂ = 30°.', truth: false, code: 'base', why: 'B̂ = (180 − 30) ÷ 2 = 75°.' },
    { claim: 'Rectangle en C, Â = 54° : B̂ = 36°.', ar: 'قائم في C، Â = 54°: B̂ = 36°.', truth: true, code: 'droit', why: '90 − 54.' },
    { claim: 'Un triangle équilatéral peut avoir un angle de 70°.', ar: 'يمكن لمثلث متساوي الأضلاع أن تكون له زاوية 70°.', truth: false, code: 'equi', why: 'ses angles font tous 60°.' },
  ],
  ensemble: {
    intro: 'Le toit d’une maison forme un triangle isocèle ; l’angle au sommet vaut 110°. Calculons :', expr: 'angles à la base',
    steps: [
      { type: 'num', q: 'A. 180 − 110 = …', ans: 70, traps: [[290, 'moitie']], hint: '' },
      { type: 'num', q: 'B. Chaque angle à la base = …', ans: 35, traps: [[70, 'moitie'], [110, 'base']], hint: '70 ÷ 2.' },
      { type: 'mcq', q: 'C. Vérification : 110 + 35 + 35 = …', options: [['180 ✓', ''], ['145', 'moitie']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · Isocèle, sommet connu', make(R) {
        const s = R.int(10, 160); if (s % 2) return this.make(R);
        return numQ({ text: `ABC est isocèle en A et Â = ${s}°. Calcule B̂.`, label: 'B̂', unit: '°', ans: (180 - s) / 2, traps: [[180 - s, 'moitie'], [s, 'base'], [180 - 2 * s, 'sommet']].filter(t => t[0] !== (180 - s) / 2), hint: `(180 − ${s}) ÷ 2.` });
      } },
      { label: 'Niveau 2 · Isocèle, base connue', make(R) {
        const b = R.int(20, 85);
        return numQ({ text: `ABC est isocèle en A et B̂ = ${b}°. Calcule Â.`, label: 'Â', unit: '°', ans: 180 - 2 * b, traps: [[180 - b, 'sommet'], [b, 'base'], [r1((180 - b) / 2), 'moitie']].filter(t => t[0] !== 180 - 2 * b), hint: `Ĉ = ${b}° aussi.` });
      } },
      { label: 'Niveau 3 · Rectangle', make(R) {
        const a = r1(R.int(100, 800) / 10);
        return numQ({ text: `ABC est rectangle en A et B̂ = ${N(a)}°. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: r1(90 - a), traps: [[r1(180 - a), 'droit'], [r1(270 - a), 'droit']], hint: `90 − ${N(a)}.` });
      } },
    ],
  },
  life: {
    q: 'Une équerre a la forme d’un triangle rectangle avec un angle de 30°. Combien mesure son troisième angle, en degrés ?',
    ar: 'كوس على شكل مثلث قائم الزاوية به زاوية 30°. كم قياس زاويته الثالثة بالدرجات؟',
    label: 'Angle', unit: '°', ans: 60, traps: [[150, 'droit'], [75, 'moitie']],
    hint: '90 − 30.',
  },
  check: [
    { type: 'mcq', q: 'Un triangle rectangle isocèle a des angles aigus de…', ar: 'مثلث قائم الزاوية ومتساوي الساقين زاويتاه الحادتان…', options: [['45°', ''], ['60°', 'equi'], ['90°', 'droit']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'ABC isocèle en B. Les angles égaux sont…', ar: 'ABC متساوي الساقين في B. الزاويتان المتساويتان هما…', options: [['Â et Ĉ', ''], ['Â et B̂', 'base']] },
  ],
  pass: 4,
  challenge: { text: 'Un triangle isocèle a un angle au sommet égal au double d’un angle à la base. Calcule l’angle au sommet.', label: 'Sommet', unit: '°', ans: 90,
    hint: 'x + x + 2x = 180.' },
  summary: [
    { text: 'Je calcule un angle à la base.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’angle au sommet.', from: ['p1', 'c2'] },
    { text: 'J’utilise un angle droit.', from: ['p2', 'c3'] },
    { text: 'Je reconnais les angles égaux.', from: ['c4', 'blanks'] },
  ],
};
/* figures · shared drawing for the angle tasks (G comes from the FIG block) */
const AF = {
  /* triangle body: angles a at P0 and b at P1 on a horizontal base; o.right = index of a right angle, o.iso = equal-side ticks to P2 */
  body(a, b, o = {}) {
    const W = o.w || 320, A = [o.ax ?? 40, o.by ?? 160], B = [W - (o.bx ?? 40), o.by ?? 160], top = o.top ?? 24;
    let C = G.apex(A, B, a, b), Bs = B;
    if (C[1] < top) { const s = (A[1] - top) / (A[1] - C[1]); Bs = [A[0] + (B[0] - A[0]) * s, B[1]]; C = [A[0] + (C[0] - A[0]) * s, A[1] - (A[1] - C[1]) * s]; }
    const dx = ((A[0] + (W - (o.bx ?? 40))) - (Math.min(A[0], C[0]) + Math.max(Bs[0], C[0]))) / 2;   // centre the drawing
    const P = [A, Bs, C].map(p => [p[0] + dx, p[1]]), n = o.names || ['A', 'B', 'C'];
    const lab = [('la' in o) ? o.la : a + '°', ('lb' in o) ? o.lb : b + '°', ('lc' in o) ? o.lc : '?'], fill = [o.fa || 'blue', o.fb || 'heat', o.fc || 'glow'];
    let s = (o.under || '') + G.poly(P, { fill: 'card', c: 'ink', w: 2.2, fx: o.draw ? 'draw' : null });
    for (let i = 0; i < 3; i++) {
      const V = P[i], X = P[(i + 1) % 3], Y = P[(i + 2) % 3];
      if (o.right === i) s += G.right(V, X, Y, 13) + (lab[i] && lab[i] !== '90°' ? '' : '');
      else if (lab[i] !== null) s += G.angle(V, X, Y, { label: lab[i] || null, fill: fill[i], r: i === 2 ? 20 : 26, fx: lab[i] === '?' ? 'pulse' : (o.fx && o.fx[i]) || null });
    }
    if (o.iso) [[P[0], P[2]], [P[1], P[2]]].forEach(([U, V]) => { const m = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2], d = Math.atan2(V[1] - U[1], V[0] - U[0]) + Math.PI / 2;
      s += G.line(m[0] - 6 * Math.cos(d), m[1] - 6 * Math.sin(d), m[0] + 6 * Math.cos(d), m[1] + 6 * Math.sin(d), { w: 2.2 }); });
    if (o.equi) [[P[0], P[1]]].forEach(([U, V]) => { const m = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2]; s += G.line(m[0], m[1] - 6, m[0], m[1] + 6, { w: 2.2 }); });
    s += G.label([P[0][0] - 14, P[0][1] + 6], n[0]) + G.label([P[1][0] + 14, P[1][1] + 6], n[1]) + G.label([P[2][0], P[2][1] - 9], n[2]);
    return s + (o.over || '');
  },
  /* two angles that leave no room for a third: the sides never meet */
  open(a, b, o = {}) { const W = 320, A = [50, 160], B = [270, 160], ea = G.at(A[0], A[1], a, 150), eb = G.at(B[0], B[1], 180 - b, 150);
    return G.svg(W, 190, G.line(30, 160, 290, 160, { w: 2.2 }) + G.seg(A, ea, { dash: 1 }) + G.seg(B, eb, { dash: 1 }) + G.angle(A, B, ea, { label: a + '°' }) + G.angle(B, eb, A, { label: b + '°', fill: 'heat' }) +
      G.text(W / 2, 30, 'Les côtés ne se rejoignent pas', { c: 'heat-text', size: 14, bold: true, fx: 'blink' }), { label: o.label || `Angles de ${a}° et ${b}° : pas de triangle` }); },
  tri(a, b, o = {}) { if (a + b >= 180) return AF.open(a, b, o); return G.svg(o.w || 320, o.h || 190, AF.body(a, b, o), { label: o.label || `Triangle avec des angles de ${a}° et ${b}°`, small: o.small }); },
  /* the three angles of a triangle put side by side on a straight line */
  strip(a, b, c, cx, cy, r) { return G.line(cx - r - 18, cy, cx + r + 18, cy, { c: 'soft' }) +
    G.arc(cx, cy, r, 0, a, { fill: 'blue', op: 0.5 }) + G.arc(cx, cy, r, a, a + b, { fill: 'heat', op: 0.5 }) + G.arc(cx, cy, r, a + b, 180, { fill: 'glow', op: 0.55 }); },
  /* a sector at O from a1 to a2 (degrees) with a label on its bisector */
  sec(O, a1, a2, r, fill, label, o = {}) { const m = (a1 + a2) / 2, L = G.at(O[0], O[1], m, r + (o.lr || 18));
    return `<g${label === '?' ? ' class="fx-pulse"' : ''}>${G.arc(O[0], O[1], r, a1, a2, { fill, op: 0.38 })}${G.arc(O[0], O[1], r, a1, a2, { open: 1, c: fill === 'glow' ? 'heat' : fill, w: 2 })}</g>` +
      (label ? G.text(L[0], L[1] + 5, label, { size: o.size || 14, bold: true }) : ''); },
  ray(O, a, len, o = {}) { const E = G.at(O[0], O[1], a, len); return G.seg(O, E, { w: 2.4, ...o }); },
  /* a ray at angle a on a straight line: two adjacent supplementary angles */
  adj(a, o = {}) { const O = [160, 140], R = 120; return G.svg(320, o.h || 160, G.line(30, 140, 290, 140, { w: 2.4 }) + AF.ray(O, a, R) +
    AF.sec(O, 0, a, o.r1 || 34, 'blue', o.l1 ?? a + '°') + AF.sec(O, a, 180, o.r2 || 28, 'heat', o.l2 ?? (180 - a) + '°') + G.dot(O) + (o.over || ''), { label: o.label || 'Deux angles adjacents sur une droite', small: o.small }); },
  /* a right angle split by a ray at angle a: two complementary angles */
  compl(a, o = {}) { const O = [110, 150], R = 125; return G.svg(320, 170, AF.ray(O, 0, 190) + AF.ray(O, 90, 135) + AF.ray(O, a, R, { c: 'ink' }) + G.right(O, [200, 150], [110, 60], 12) +
    AF.sec(O, 0, a, 44, 'blue', o.l1 ?? a + '°') + AF.sec(O, a, 90, 34, 'heat', o.l2 ?? (90 - a) + '°') + (o.over || ''), { label: o.label || 'Deux angles complémentaires', small: o.small }); },
  /* two crossing lines: the four angles a, 180 − a, a, 180 − a */
  cross(a, L = [], o = {}) { const O = [160, 95], R = 120, d = a; const lab = (i, v) => L[i] === undefined ? v + '°' : L[i];
    return G.svg(320, 190, AF.ray(O, 0, R) + AF.ray(O, 180, R) + AF.ray(O, d, 92) + AF.ray(O, 180 + d, 92) +
      AF.sec(O, 0, d, 30, 'blue', lab(0, a)) + AF.sec(O, d, 180, 24, 'heat', lab(1, 180 - a)) + AF.sec(O, 180, 180 + d, 30, 'blue', lab(2, a)) + AF.sec(O, 180 + d, 360, 24, 'heat', lab(3, 180 - a)) +
      G.dot(O) + G.label([O[0] + 2, O[1] + 26], 'O', { size: 13 }), { label: o.label || 'Deux droites sécantes en O', small: o.small }); },
  degs: t => (String(t).match(/\d+(?:[.,]\d+)?(?=\s*°)/g) || []).map(x => +x.replace(',', '.')),
  n: v => String(v).replace('.', ',') + '°',
};
/* figures · tâche 2 */
{
  const T = TASK, K = T.keywords, n = AF.n;
  const iso = (s, o = {}) => AF.tri((180 - s) / 2, (180 - s) / 2, { iso: 1, names: ['B', 'C', 'A'], la: '', lb: '', lc: n(s), ...o });
  const sm = { w: 200, h: 120, by: 108, ax: 20, bx: 20, top: 14, names: ['', '', ''], small: 1 };
  K[0].fig = AF.tri(65, 65, { ...sm, iso: 1, la: null, lb: null, lc: null, label: 'Deux côtés égaux' });
  K[1].fig = AF.tri(65, 65, { ...sm, iso: 1, la: null, lb: null, lc: '', fx: [0, 0, 'pulse'], label: 'Le sommet principal' });
  K[2].fig = AF.tri(65, 65, { ...sm, iso: 1, la: '', lb: '', lc: null, fb: 'blue', label: 'Les deux angles à la base' });
  K[3].fig = AF.tri(60, 60, { ...sm, iso: 1, equi: 1, la: '', lb: '', lc: '', fb: 'blue', fc: 'blue', label: 'Trois angles de 60°' });
  K[4].fig = AF.tri(90, 35, { ...sm, right: 0, lb: null, lc: null, label: 'Un angle droit' });
  K[5].fig = G.svg(200, 120, AF.ray([30, 106], 0, 150) + AF.ray([30, 106], 90, 96) + AF.ray([30, 106], 30, 120) + AF.sec([30, 106], 0, 30, 48, 'blue', '') + AF.sec([30, 106], 30, 90, 36, 'heat', ''), { small: 1, label: 'Deux angles qui font 90°' });
  T.target.fig = G.svg(320, 130, AF.body(70, 70, { w: 110, by: 118, ax: 8, bx: 8, top: 10, iso: 1, names: ['', '', ''], la: '?', lb: '', lc: '40°' }) +
    `<g transform="translate(108 0)">${AF.body(60, 60, { w: 110, by: 118, ax: 8, bx: 8, top: 10, iso: 1, equi: 1, names: ['', '', ''], la: '', lb: '', lc: '?', fb: 'blue', fc: 'blue' })}</g>` +
    `<g transform="translate(214 0)">${AF.body(90, 50, { w: 106, by: 118, ax: 8, bx: 4, top: 10, right: 0, names: ['', '', ''], lb: '50°', lc: '?' })}</g>`, { label: 'Isocèle, équilatéral, rectangle' });
  /* Je retiens : the live isosceles triangle */
  T.retiens[0].explore = {
    title: 'Ouvre ou ferme l’angle au sommet', ar: 'افتح أو أغلق زاوية الرأس',
    inputs: [{ id: 's', label: 'Â', min: 10, max: 160, step: 2, value: 100, unit: '°' }],
    handles: [{ at: v => { const b = (180 - v.s) / 2, h = 120 * Math.tan(b * Math.PI / 180), k = Math.min(1, 140 / h); return [160, 160 - h * k]; },
      move: (v, x, y) => { const h = Math.max(4, 160 - y); return { s: Math.round(180 - 2 * Math.atan(h / 120) * 180 / Math.PI) }; } }],
    draw: v => iso(v.s, { la: n((180 - v.s) / 2), lb: n((180 - v.s) / 2), top: 20, label: 'Triangle isocèle à déformer' }),
    say: v => `Â = ${n(v.s)} : B̂ = Ĉ = (180 − ${v.s}) ÷ 2 = ${n((180 - v.s) / 2)}.`,
    goal: { text: 'Défi : rends-le équilatéral.', test: v => v.s === 60 },
  };
  T.retiens[1].fig = AF.tri(90, 62, { right: 0, names: ['E', 'D', 'F'], la: '', lb: '62°', lc: '28°', label: 'Triangle rectangle en E' });
  T.example.fig = k => AF.tri(72, 72, { iso: 1, names: ['N', 'P', 'M'], la: '72°', lb: k >= 1 ? '72°' : '?', lc: k >= 2 ? '36°' : '?', fb: k >= 1 ? 'ok' : 'heat', fc: k >= 2 ? 'ok' : 'glow', label: 'Triangle MNP isocèle en M' });
  T.attention[0].fig = iso(30, { la: '?', lb: '?', label: 'Isocèle en A, Â = 30°' });
  T.attention[1].fig = AF.tri(54, 90, { right: 1, names: ['A', 'C', 'B'], lc: '?', label: 'Rectangle en C' });
  T.attention[2].fig = AF.tri(60, 60, { iso: 1, equi: 1, la: '60°', lb: '60°', lc: '60°', fb: 'blue', fc: 'blue', label: 'Triangle équilatéral' });
  T.ensemble.fig = AF.tri(35, 35, { iso: 1, names: ['', '', ''], la: '?', lb: '?', lc: '110°', by: 120, h: 200,
    under: G.rect(72, 120, 176, 70, { fill: 'card', c: 'soft' }) + G.rect(146, 146, 28, 44, { fill: 'line', c: 'soft' }), label: 'Le toit d’une maison' });
  const L = T.practice.levels;
  [0, 1, 2].forEach(i => { const mk = L[i].make; L[i].make = function (R) { const q = mk.call(this, R), d = AF.degs(q.text)[0];
    q.fig = i === 0 ? iso(d, { la: '?', label: 'Triangle isocèle de l’exercice' })
      : i === 1 ? AF.tri(d, d, { iso: 1, names: ['B', 'C', 'A'], la: n(d), lb: '', lc: '?', label: 'Triangle isocèle de l’exercice' })
      : AF.tri(90, d, { right: 0, lb: n(d), lc: '?', label: 'Triangle rectangle de l’exercice' });
    return q; }; });
  T.life.fig = G.svg(320, 200, AF.body(90, 30, { by: 186, ax: 30, bx: 20, top: 16, right: 0, names: ['', '', ''], lb: '30°', lc: '?' }) +
    G.poly([[74, 160], [74, 104], [170, 160]], { c: 'soft', w: 1.6 }), { label: 'Une équerre' });
  T.check[0].fig = AF.tri(45, 45, { iso: 1, right: 2, names: ['B', 'C', 'A'], la: '?', lb: '?', lc: '', label: 'Triangle rectangle isocèle' });
  T.check[4].fig = AF.tri(70, 70, { iso: 1, names: ['A', 'C', 'B'], la: '', lb: '', lc: null, fb: 'blue', label: 'Triangle isocèle en B' });
  T.challenge.fig = AF.tri(45, 45, { iso: 1, names: ['B', 'C', 'A'], la: 'x', lb: 'x', lc: '2x', label: 'Isocèle : x, x et 2x' });
}
/* TASK:END */