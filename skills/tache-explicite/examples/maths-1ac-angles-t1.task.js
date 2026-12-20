/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les angles du triangle',
    tache: 1, total: 3,
    title: 'La somme des angles d’un triangle',
    titleAr: 'مجموع قياسات زوايا مثلث',
    objective: 'Utiliser la somme 180° pour calculer le troisième angle d’un triangle.',
    objectiveAr: 'استعمال المجموع 180° لحساب الزاوية الثالثة في مثلث.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    total: { fr: 'La somme des trois angles d’un triangle vaut 180°, pas 360° (ça, c’est un quadrilatère).', ar: 'مجموع زوايا المثلث 180° وليس 360° (هذا للرباعي).' },
    deux: { fr: 'On enlève LES DEUX angles connus de 180°.', ar: 'نطرح الزاويتين المعلومتين معًا من 180°.' },
    calcul: { fr: 'Additionne d’abord les deux angles, puis soustrais de 180 : 180 − (50 + 70) = 60.', ar: 'اجمع أولًا الزاويتين ثم اطرح من 180: 180 − (50 + 70) = 60.' },
    existe: { fr: 'Si les deux angles font déjà 180° ou plus, le triangle n’existe pas.', ar: 'إذا كان مجموع الزاويتين 180° أو أكثر فالمثلث غير موجود.' },
    degre: { fr: 'Les angles se mesurent en degrés ; la somme ne dépend pas de la taille du triangle.', ar: 'تقاس الزوايا بالدرجات؛ المجموع لا يتعلق بحجم المثلث.' },
  },
  keywords: [
    { fr: 'Angle', ar: 'زاوية', def: 'Mesuré en degrés (°).', ex: '45°' },
    { fr: 'Somme des angles', ar: 'مجموع الزوايا', def: 'Dans tout triangle : 180°.', ex: '50° + 60° + 70°' },
    { fr: 'Troisième angle', ar: 'الزاوية الثالثة', def: '180° − (Â + B̂).', ex: '180 − 110 = 70' },
    { fr: 'Angle aigu', ar: 'زاوية حادة', def: 'Moins de 90°.', ex: '35°' },
    { fr: 'Angle obtus', ar: 'زاوية منفرجة', def: 'Entre 90° et 180°.', ex: '120°' },
    { fr: 'Triangle', ar: 'مثلث', def: 'Trois côtés, trois angles.', ex: 'ABC' },
  ],
  prepare: [
    { q: '180 − 75 = ?', ar: '180 − 75 = ؟', options: [['105', ''], ['115', 'calcul']] },
    { q: '180 − (40 + 65) = ?', ar: '180 − (40 + 65) = ؟', options: [['75', ''], ['205', 'calcul'], ['140', 'deux']] },
    { q: 'La somme des angles d’un triangle vaut…', ar: 'مجموع زوايا مثلث يساوي…', options: [['180°', ''], ['360°', 'total']] },
  ],
  target: {
    task: 'Calculer un angle d’un triangle à partir des deux autres.',
    ar: 'حساب زاوية في مثلث انطلاقًا من الزاويتين الأخريين.',
    criteria: ['Je sais que la somme vaut 180°.', 'J’additionne les deux angles connus.', 'Je soustrais de 180° et je vérifie.'],
    method: ['Â + B̂ + Ĉ = 180°.', 'Ajouter les deux angles connus.', 'Ĉ = 180° − (Â + B̂).', 'Vérifier : la somme fait 180°.'],
  },
  retiens: [
    { title: 'La règle', ar: 'القاعدة', lines: ['Dans tout triangle ABC : Â + B̂ + Ĉ = 180°.', 'Â = 45°, B̂ = 65° : Ĉ = 180 − 110 = 70°.', 'Vérification : 45 + 65 + 70 = 180 ✓.'],
      check: { q: 'Â = 30°, B̂ = 100°. Ĉ = ?', ar: 'Â = 30° و B̂ = 100°. Ĉ = ؟', options: [['50°', ''], ['230°', 'total'], ['80°', 'deux']] } },
    { title: 'Le triangle existe-t-il ?', ar: 'هل المثلث موجود؟', lines: ['Â = 95° et B̂ = 90° : 185° > 180°.', 'Impossible : ce triangle n’existe pas.', 'Les deux angles connus doivent faire moins de 180°.'],
      check: { q: 'Â = 120° et B̂ = 70°. Le triangle…', ar: 'Â = 120° و B̂ = 70°. المثلث…', options: [['n’existe pas', ''], ['a Ĉ = 10°', 'existe']] },
      blanks: [
        { text: 'La somme des angles d’un triangle vaut {0}.', answers: [0], code: 'total' },
        { text: 'Ĉ = 180° − ({0}).', answers: [2], code: 'deux' },
        { text: 'Un grand triangle a une somme de {0}.', answers: [4], code: 'degre' },
      ],
      bank: ['180°', '360°', 'Â + B̂', 'Â', '180° aussi', 'plus de 180°'] },
  ],
  example: {
    intro: 'Dans le triangle RST, R̂ = 38° et Ŝ = 77°. Calculer :', expr: 'T̂',
    methods: [
      { name: 'Somme', ar: 'المجموع', steps: [
        { predict: { q: 'R̂ + Ŝ = ?', options: [['115°', ''], ['105°', 'calcul']] }, op: '+', lines: ['R̂ + Ŝ = 38 + 77 = 115°'], why: '' },
        { predict: { q: 'T̂ = ?', options: [['65°', ''], ['245°', 'total'], ['142°', 'deux']] }, op: '180 −', lines: ['T̂ = 180 − 115 = 65°'], why: 'La somme vaut 180°.' },
        { lines: ['Vérification : 38 + 77 + 65 = 180 ✓'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Â = 60° et B̂ = 60°, donc Ĉ = 240°.', ar: 'Â = 60° و B̂ = 60° إذن Ĉ = 240°.', truth: false, code: 'total', why: 'Ĉ = 180 − 120 = 60°.' },
    { claim: 'Un triangle peut avoir deux angles obtus.', ar: 'يمكن لمثلث أن يحتوي زاويتين منفرجتين.', truth: false, code: 'existe', why: 'deux angles de plus de 90° dépassent déjà 180°.' },
    { claim: 'Â = 25°, B̂ = 35° donnent Ĉ = 120°.', ar: 'Â = 25° و B̂ = 35° يعطيان Ĉ = 120°.', truth: true, code: 'deux', why: '180 − 60.' },
  ],
  ensemble: {
    intro: 'Triangle ABC : Â = 47,5° et B̂ = 82°. Calculons :', expr: 'Ĉ',
    steps: [
      { type: 'num', q: 'A. Â + B̂ = …', ans: 129.5, traps: [[34.5, 'calcul']], hint: '47,5 + 82.' },
      { type: 'num', q: 'B. Ĉ = …', ans: 50.5, traps: [[230.5, 'total'], [132.5, 'deux']], hint: '180 − 129,5.' },
      { type: 'mcq', q: 'C. Ĉ est un angle…', options: [['aigu', ''], ['obtus', 'degre']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · Angles entiers', make(R) {
        const a = R.int(20, 100), b = R.int(15, 150 - a), c = 180 - a - b; if (a === b) return this.make(R);
        return numQ({ text: `Triangle ABC : Â = ${a}° et B̂ = ${b}°. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: c, traps: [[360 - a - b, 'total'], [180 - a, 'deux'], [180 - b, 'deux']], hint: `180 − (${a} + ${b}).` });
      } },
      { label: 'Niveau 2 · Angles décimaux', make(R) {
        const a = r1(R.int(200, 900) / 10), b = r1(R.int(150, 1500 - a * 10) / 10), c = r1(180 - a - b);
        if (c <= 0 || a === b) return this.make(R);
        return numQ({ text: `Triangle DEF : D̂ = ${String(a).replace('.', ',')}° et Ê = ${String(b).replace('.', ',')}°. Calcule F̂.`, label: 'F̂', unit: '°', ans: c, traps: [[r1(360 - a - b), 'total'], [r1(180 - a), 'deux']], hint: 'Additionne, puis enlève de 180.' });
      } },
      { label: 'Niveau 3 · Un angle double', make(R) {
        const a = R.int(15, 50), b = 2 * a; if (a + b >= 170) return this.make(R);
        return numQ({ text: `Triangle ABC : Â = ${a}° et B̂ est le double de Â. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: 180 - 3 * a, traps: [[180 - 2 * a, 'deux'], [360 - 3 * a, 'total']], hint: `B̂ = ${b}°.` });
      } },
    ],
  },
  life: {
    q: 'Une rampe d’accès forme un triangle avec le sol et le mur. L’angle avec le sol mesure 8°, l’angle au mur mesure 90°. Quel est le troisième angle, en degrés ?',
    ar: 'منحدر يشكل مثلثًا مع الأرض والحائط. الزاوية مع الأرض 8° والزاوية عند الحائط 90°. ما قياس الزاوية الثالثة بالدرجات؟',
    label: 'Angle', unit: '°', ans: 82, traps: [[262, 'total'], [172, 'deux']],
    hint: '180 − 98.',
  },
  check: [
    { type: 'mcq', q: 'Â = 50°, B̂ = 50°. Ĉ = ?', ar: 'Â = 50° و B̂ = 50°. Ĉ = ؟', options: [['80°', ''], ['260°', 'total'], ['130°', 'deux']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Â = 100° et B̂ = 85°. Le triangle…', ar: 'Â = 100° و B̂ = 85°. المثلث…', options: [['n’existe pas', ''], ['a Ĉ = −5°', 'existe']] },
  ],
  pass: 4,
  challenge: { text: 'Dans un triangle, les trois angles sont x, 2x et 3x. Calcule le plus grand angle.', label: 'Plus grand', unit: '°', ans: 90,
    hint: '6x = 180.' },
  summary: [
    { text: 'Je calcule le 3e angle.', from: ['p0', 'ret0'] },
    { text: 'Je calcule avec des décimaux.', from: ['p1', 'c2'] },
    { text: 'Je résous un petit problème d’angles.', from: ['p2', 'c3'] },
    { text: 'Je sais si un triangle existe.', from: ['c4', 'blanks'] },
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
/* figures · tâche 1 */
{
  const T = TASK, K = T.keywords;
  K[0].fig = G.svg(120, 80, G.line(14, 66, 106, 66, { w: 2.4 }) + G.line(14, 66, 92, 14, { w: 2.4 }) + G.angle([14, 66], [106, 66], [92, 14], { r: 30, label: '°', lr: 12 }), { small: 1, label: 'Un angle' });
  K[1].fig = G.svg(120, 80, AF.strip(50, 60, 70, 60, 66, 46), { small: 1, label: 'Trois angles qui font un angle plat' });
  K[2].fig = AF.tri(45, 65, { w: 240, h: 150, by: 132, ax: 30, bx: 30, names: ['', '', ''], small: 1, label: 'Le troisième angle' });
  K[3].fig = G.svg(120, 80, G.line(14, 66, 106, 66, { w: 2.4 }) + G.line(14, 66, 14 + 92 * Math.cos(35 * Math.PI / 180), 66 - 92 * Math.sin(35 * Math.PI / 180), { w: 2.4 }) + G.angle([14, 66], [106, 66], G.at(14, 66, 35, 90), { r: 34, label: '35°', lr: 14, size: 12 }), { small: 1 });
  K[4].fig = G.svg(120, 80, G.line(60, 66, 114, 66, { w: 2.4 }) + G.line(60, 66, ...G.at(60, 66, 120, 52), { w: 2.4 }) + G.angle([60, 66], [114, 66], G.at(60, 66, 120, 50), { r: 22, label: '120°', lr: 14, size: 12, fill: 'heat' }), { small: 1 });
  K[5].fig = G.svg(120, 80, G.poly([[14, 70], [106, 70], [70, 12]], { fill: 'card', w: 2.2 }) + G.label([8, 76], 'A', { size: 12 }) + G.label([112, 76], 'B', { size: 12 }) + G.label([70, 10], 'C', { size: 12 }), { small: 1 });
  T.target.fig = AF.tri(50, 70, { draw: 1, label: 'Deux angles connus, le troisième à trouver' });
  /* Je retiens : the live triangle, C is dragged */
  T.retiens[0].explore = {
    title: 'Déplace le sommet C', ar: 'حرّك الرأس C',
    inputs: [{ id: 'cx', label: 'C horizontal', min: 20, max: 300, value: 130 }, { id: 'cy', label: 'C vertical', min: 18, max: 132, value: 20 }],
    handles: [{ at: v => [v.cx, v.cy], move: (v, x, y) => ({ cx: x, cy: y }) }],
    calc(v) { const A = [60, 140], B = [260, 140], C = [v.cx, v.cy], ang = (P, Q, R) => { const a1 = Math.atan2(Q[1] - P[1], Q[0] - P[0]), a2 = Math.atan2(R[1] - P[1], R[0] - P[0]); let d = Math.abs(a1 - a2) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
      const a = Math.round(ang(A, B, C)), b = Math.round(ang(B, A, C)); return { A, B, C, a, b, c: 180 - a - b }; },
    draw(v) { const k = this.calc(v); return G.svg(320, 250, G.poly([k.A, k.B, k.C], { fill: 'card', w: 2.2 }) + G.angle(k.A, k.B, k.C, { label: k.a + '°' }) + G.angle(k.B, k.C, k.A, { label: k.b + '°', fill: 'heat' }) +
      G.angle(k.C, k.A, k.B, { label: k.c + '°', fill: 'glow', r: 20 }) + G.label([k.A[0] - 14, k.A[1] + 6], 'A') + G.label([k.B[0] + 14, k.B[1] + 6], 'B') + G.label([k.C[0], k.C[1] - 10], 'C') +
      AF.strip(k.a, k.b, k.c, 160, 236, 52) + G.text(160, 172, 'Les trois angles, mis côte à côte', { c: 'soft', size: 13 }), { label: 'Triangle à déformer' }); },
    say(v) { const k = this.calc(v); return `Â = ${k.a}°, B̂ = ${k.b}°, Ĉ = ${k.c}° : la somme fait toujours ${k.a + k.b + k.c}°.`; },
    goal: { text: 'Défi : rends l’angle Ĉ obtus (plus de 90°).', test(v) { return this && false; } },
  };
  T.retiens[0].explore.goal.test = v => T.retiens[0].explore.calc(v).c > 90;
  T.retiens[1].fig = AF.tri(95, 90, { label: 'Deux angles de 95° et 90° : pas de triangle' });
  /* the worked example, drawn step by step */
  T.example.fig = k => AF.tri(38, 77, { names: ['R', 'S', 'T'], lc: k >= 2 ? '65°' : '?', fc: k >= 2 ? 'ok' : 'glow', label: 'Triangle RST' }) +
    (k >= 1 ? G.svg(320, 70, AF.strip(38, 77, 65, 160, 62, 46) + G.text(160, 16, k >= 2 ? '38° + 77° + 65° = 180°' : '38° + 77° = 115°', { size: 15, bold: true }), { label: 'Somme des angles' }) : '');
  T.attention[0].fig = AF.tri(60, 60, { lc: '?', label: 'Deux angles de 60°' });
  T.attention[1].fig = AF.tri(100, 95, { label: 'Deux angles obtus' });
  T.ensemble.fig = AF.tri(47.5, 82, { la: '47,5°', label: 'Triangle ABC' });
  /* practice and check: the triangle of each generated exercise */
  T.practice.levels.forEach((L, i) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R), d = AF.degs(q.text);
    const a = d[0], b = i === 2 ? 2 * d[0] : d[1], nm = /DEF/.test(q.text) ? ['D', 'E', 'F'] : ['A', 'B', 'C'];
    q.fig = AF.tri(a, b, { names: nm, la: String(a).replace('.', ',') + '°', lb: i === 2 ? '2 × ' + a + '°' : String(b).replace('.', ',') + '°', label: 'Triangle de l’exercice' }); return q; }; });
  T.check[0].fig = AF.tri(50, 50, { label: 'Deux angles de 50°' });
  T.check[4].fig = AF.tri(100, 85, { label: 'Angles de 100° et 85°' });
  T.life.fig = G.svg(320, 190, G.rect(250, 20, 14, 150, { fill: 'line', c: 'soft' }) + G.line(20, 170, 300, 170, { w: 3, c: 'soft' }) + G.poly([[40, 170], [250, 170], [250, 140]], { fill: 'card', w: 2.4 }) +
    G.angle([40, 170], [250, 170], [250, 140], { r: 70 }) + G.text(188, 166, '8°', { size: 12, bold: true }) + G.right([250, 170], [40, 170], [250, 140], 12) + G.angle([250, 140], [40, 170], [250, 170], { r: 22, fill: 'glow', fx: 'pulse' }) + G.text(232, 128, '?', { size: 15, bold: true }) +
    G.text(130, 145, 'rampe', { c: 'soft', size: 12 }) + G.text(286, 100, 'mur', { c: 'soft', size: 12 }), { label: 'Rampe contre un mur' });
  T.challenge.fig = AF.tri(30, 60, { la: 'x', lb: '2x', lc: '3x', label: 'Angles x, 2x et 3x' });
}
/* TASK:END */