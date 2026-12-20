/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les angles du triangle',
    tache: 3, total: 3,
    title: 'Angles complémentaires, supplémentaires, opposés',
    titleAr: 'الزوايا المتتامة والمتكاملة والمتقابلة بالرأس',
    objective: 'Reconnaître ces couples d’angles et calculer un angle manquant.',
    objectiveAr: 'التعرف على هذه الأزواج من الزوايا وحساب زاوية ناقصة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    melange: { fr: 'Complémentaires → 90°. Supplémentaires → 180°. Ne les confonds pas.', ar: 'متتامتان ← 90°. متكاملتان ← 180°. لا تخلط بينهما.' },
    oppose: { fr: 'Deux angles opposés par le sommet sont ÉGAUX, ils ne font pas 180°.', ar: 'زاويتان متقابلتان بالرأس متساويتان، ومجموعهما ليس بالضرورة 180°.' },
    adjacent: { fr: 'Deux angles côte à côte sur une droite sont supplémentaires (180°).', ar: 'زاويتان متجاورتان على مستقيم متكاملتان (180°).' },
    calcul: { fr: 'Vérifie ta soustraction : 180 − 47 = 133.', ar: 'تحقق من الطرح: 180 − 47 = 133.' },
  },
  keywords: [
    { fr: 'Complémentaires', ar: 'متتامتان', def: 'Somme = 90°.', ex: '35° et 55°' },
    { fr: 'Supplémentaires', ar: 'متكاملتان', def: 'Somme = 180°.', ex: '110° et 70°' },
    { fr: 'Adjacents', ar: 'متجاورتان', def: 'Même sommet, un côté commun.', ex: '' },
    { fr: 'Opposés par le sommet', ar: 'متقابلتان بالرأس', def: 'Formés par deux droites sécantes : égaux.', ex: '40° et 40°' },
    { fr: 'Angle plat', ar: 'زاوية مستقيمة', def: '180°.', ex: 'une droite' },
    { fr: 'Angle droit', ar: 'زاوية قائمة', def: '90°.', ex: 'coin d’une feuille' },
  ],
  prepare: [
    { q: '90 − 37 = ?', ar: '90 − 37 = ؟', options: [['53', ''], ['143', 'melange']] },
    { q: '180 − 47 = ?', ar: '180 − 47 = ؟', options: [['133', ''], ['143', 'calcul']] },
    { q: 'Un angle plat mesure…', ar: 'الزاوية المستقيمة قياسها…', options: [['180°', ''], ['90°', 'melange']] },
  ],
  target: {
    task: 'Calculer un angle grâce à un angle complémentaire, supplémentaire ou opposé.',
    ar: 'حساب زاوية بواسطة زاوية متتامة أو متكاملة أو متقابلة بالرأس.',
    criteria: ['Je reconnais la relation entre les deux angles.', 'J’utilise 90°, 180° ou l’égalité.', 'Je vérifie mon calcul.'],
    method: ['Complémentaire : 90 − angle.', 'Supplémentaire : 180 − angle.', 'Opposé par le sommet : même mesure.', 'Vérifier la somme.'],
  },
  retiens: [
    { title: 'Complémentaires et supplémentaires', ar: 'المتتامتان والمتكاملتان', lines: ['Complémentaire de 25° : 90 − 25 = 65°.', 'Supplémentaire de 25° : 180 − 25 = 155°.', 'Deux angles adjacents sur une droite : supplémentaires.'],
      check: { q: 'Supplémentaire de 64° ?', ar: 'المكمل لـ 64°؟', options: [['116°', ''], ['26°', 'melange']] } },
    { title: 'Opposés par le sommet', ar: 'المتقابلتان بالرأس', lines: ['Deux droites se coupent en O.', 'Les angles opposés sont égaux : 50° et 50°.', 'Les angles voisins sont supplémentaires : 50° et 130°.'],
      check: { q: 'Deux droites sécantes : un angle mesure 72°. L’angle opposé mesure…', ar: 'مستقيمان متقاطعان: زاوية قياسها 72°. الزاوية المقابلة بالرأس…', options: [['72°', ''], ['108°', 'oppose'], ['18°', 'melange']] },
      blanks: [
        { text: 'Deux angles complémentaires font {0}.', answers: [0], code: 'melange' },
        { text: 'Deux angles supplémentaires font {0}.', answers: [1], code: 'melange' },
        { text: 'Deux angles opposés par le sommet sont {0}.', answers: [2], code: 'oppose' },
      ],
      bank: ['90°', '180°', 'égaux', '360°', 'différents'] },
  ],
  example: {
    intro: 'Deux droites se coupent en O. Un des angles mesure 58°. Calculer :', expr: 'les trois autres angles',
    methods: [
      { name: 'Relations', ar: 'العلاقات', steps: [
        { predict: { q: 'L’angle opposé mesure…', options: [['58°', ''], ['122°', 'oppose']] }, op: 'opposé', lines: ['Opposé : 58°'], why: 'Opposés par le sommet : égaux.' },
        { predict: { q: 'Un angle voisin mesure…', options: [['122°', ''], ['32°', 'melange']] }, op: 'voisin', lines: ['Voisin : 180 − 58 = 122°'], why: 'Adjacents sur une droite.' },
        { lines: ['58°, 122°, 58°, 122° (total 360°)'], why: 'Le 4e est opposé au voisin.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '40° et 50° sont complémentaires.', ar: '40° و 50° متتامتان.', truth: true, code: 'melange', why: '40 + 50 = 90.' },
    { claim: '40° et 50° sont supplémentaires.', ar: '40° و 50° متكاملتان.', truth: false, code: 'melange', why: 'il faudrait 180°.' },
    { claim: 'Deux angles opposés par le sommet font toujours 180°.', ar: 'زاويتان متقابلتان بالرأس مجموعهما دائمًا 180°.', truth: false, code: 'oppose', why: 'ils sont égaux.' },
  ],
  ensemble: {
    intro: 'Sur une droite, deux angles adjacents : l’un mesure 3 fois l’autre. Calculons :', expr: 'x + 3x = 180',
    steps: [
      { type: 'num', q: 'A. 4x = 180, x = …', ans: 45, traps: [[22.5, 'melange']], hint: '180 ÷ 4.' },
      { type: 'num', q: 'B. Le grand angle = …', ans: 135, traps: [[67.5, 'melange']], hint: '3 × 45.' },
      { type: 'mcq', q: 'C. Vérification : 45 + 135 = …', options: [['180 ✓', ''], ['90', 'melange']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouvel angle',
    levels: [
      { label: 'Niveau 1 · Complémentaire', make(R) {
        const a = r1(R.int(50, 850) / 10); if (a === 45) return this.make(R);
        return numQ({ text: `Calcule le complémentaire de ${N(a)}°.`, label: 'Angle', unit: '°', ans: r1(90 - a), traps: [[r1(180 - a), 'melange'], [a, 'oppose']], hint: `90 − ${N(a)}.` });
      } },
      { label: 'Niveau 2 · Supplémentaire', make(R) {
        const a = r1(R.int(50, 1750) / 10); if (a === 90) return this.make(R);
        return numQ({ text: `Calcule le supplémentaire de ${N(a)}°.`, label: 'Angle', unit: '°', ans: r1(180 - a), traps: a < 90 ? [[r1(90 - a), 'melange'], [a, 'oppose']] : [[a, 'oppose'], [r1(360 - a), 'melange']], hint: `180 − ${N(a)}.` });
      } },
      { label: 'Niveau 3 · Droites sécantes', make(R) {
        const a = R.int(15, 165); if (a === 90) return this.make(R);
        if (R.int(0, 1)) return numQ({ text: `Deux droites se coupent en O. Un angle mesure ${a}°. Calcule l’angle qui lui est opposé par le sommet.`, label: 'Opposé', unit: '°', ans: a, traps: [[180 - a, 'oppose'], [360 - a, 'oppose']], hint: 'Opposés : égaux.' });
        return numQ({ text: `Deux droites se coupent en O. Un angle mesure ${a}°. Calcule un angle qui lui est adjacent.`, label: 'Adjacent', unit: '°', ans: 180 - a, traps: [[a, 'adjacent'], [Math.abs(90 - a), 'melange']].filter(t => t[0] !== 180 - a), hint: `180 − ${a}.` });
      } },
    ],
  },
  life: {
    q: 'Une échelle posée au sol fait un angle de 68° avec le sol. Quel angle fait-elle avec le sol de l’autre côté ? (angles adjacents sur une droite)',
    ar: 'سلم موضوع على الأرض يصنع زاوية 68° معها. ما الزاوية التي يصنعها مع الأرض من الجهة الأخرى؟ (زاويتان متجاورتان على مستقيم)',
    label: 'Angle', unit: '°', ans: 112, traps: [[22, 'melange'], [68, 'adjacent']],
    hint: '180 − 68.',
  },
  check: [
    { type: 'mcq', q: '75° et 105° sont…', ar: '75° و 105°…', options: [['supplémentaires', ''], ['complémentaires', 'melange']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Deux droites sécantes forment des angles de 35° et… pour le voisin', ar: 'مستقيمان متقاطعان يكوّنان زاوية 35° و… للمجاورة', options: [['145°', ''], ['35°', 'adjacent'], ['55°', 'melange']] },
  ],
  pass: 4,
  challenge: { text: 'Le complémentaire d’un angle vaut 22°. Calcule son supplémentaire.', label: 'Supplémentaire', unit: '°', ans: 112,
    hint: 'L’angle vaut 68°.' },
  summary: [
    { text: 'Je calcule un complémentaire.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un supplémentaire.', from: ['p1', 'c2'] },
    { text: 'J’utilise les angles de deux droites sécantes.', from: ['p2', 'c3'] },
    { text: 'Je distingue 90° et 180°.', from: ['c0', 'blanks'] },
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
/* figures · tâche 3 */
{
  const T = TASK, K = T.keywords, n = AF.n;
  K[0].fig = AF.compl(35, { small: 1, l1: '', l2: '' });
  K[1].fig = AF.adj(70, { small: 1, l1: '', l2: '' });
  K[2].fig = AF.adj(55, { small: 1, l1: '', l2: '', label: 'Un côté commun' });
  K[3].fig = AF.cross(40, ['', '', '', ''], { small: 1 });
  K[4].fig = G.svg(320, 160, G.line(30, 140, 290, 140, { w: 2.4 }) + AF.sec([160, 140], 0, 180, 40, 'blue', '') + G.dot([160, 140]), { small: 1, label: 'Un angle plat' });
  K[5].fig = G.svg(320, 170, AF.ray([110, 150], 0, 150) + AF.ray([110, 150], 90, 120) + G.right([110, 150], [200, 150], [110, 60], 18), { small: 1, label: 'Un angle droit' });
  T.target.fig = AF.cross(58, ['58°', '?', '?', '?'], { label: 'Un angle connu, les autres à trouver' });
  T.retiens[0].explore = {
    title: 'Tourne la demi-droite', ar: 'أدر نصف المستقيم',
    inputs: [{ id: 'a', label: 'Angle', min: 5, max: 175, value: 30, unit: '°' }],
    handles: [{ at: v => G.at(160, 140, v.a, 110), move: (v, x, y) => ({ a: Math.round(Math.atan2(140 - y, x - 160) * 180 / Math.PI) }) }],
    draw: v => AF.adj(v.a, { h: 160, label: 'Deux angles adjacents sur une droite' }),
    say: v => `${v.a}° + ${180 - v.a}° = 180° : supplémentaires.` + (v.a < 90 ? ` Complémentaire de ${v.a}° : ${90 - v.a}°.` : ' Pas de complémentaire : l’angle n’est pas aigu.'),
    goal: { text: 'Défi : trouve l’angle égal à son supplémentaire.', test: v => v.a === 90 },
  };
  T.retiens[1].explore = {
    title: 'Tourne la deuxième droite', ar: 'أدر المستقيم الثاني',
    inputs: [{ id: 'a', label: 'Angle', min: 10, max: 170, value: 40, unit: '°' }],
    handles: [{ at: v => G.at(160, 95, v.a, 92), move: (v, x, y) => { let a = Math.atan2(95 - y, x - 160) * 180 / Math.PI; if (a < 0) a += 180; return { a: Math.round(a) }; } }],
    draw: v => AF.cross(v.a),
    say: v => `Opposés : ${v.a}° et ${v.a}°, ${180 - v.a}° et ${180 - v.a}°. Voisins : ${v.a} + ${180 - v.a} = 180.`,
    goal: { text: 'Défi : rends les quatre angles égaux.', test: v => v.a === 90 },
  };
  T.example.fig = k => AF.cross(58, ['58°', k >= 2 ? '122°' : '?', k >= 1 ? '58°' : '?', k >= 3 ? '122°' : '?'], { label: 'Deux droites sécantes en O, un angle de 58°' });
  T.attention[0].fig = AF.compl(40, { l2: '50°' });
  T.attention[1].fig = G.svg(320, 160, G.line(30, 140, 290, 140, { w: 2.4 }) + AF.ray([160, 140], 40, 120) + AF.ray([160, 140], 90, 110) +
    AF.sec([160, 140], 0, 40, 40, 'blue', '40°') + AF.sec([160, 140], 40, 90, 32, 'heat', '50°') + G.arc(160, 140, 52, 90, 180, { open: 1, c: 'soft', dash: 1 }) + G.text(80, 78, 'il manque 90°', { c: 'soft', size: 13 }), { label: '40° et 50° sur une droite' });
  T.attention[2].fig = AF.cross(70);
  T.ensemble.fig = AF.adj(45, { l1: 'x', l2: '3x' });
  const L = T.practice.levels;
  [0, 1, 2].forEach(i => { const mk = L[i].make; L[i].make = function (R) { const q = mk.call(this, R), a = AF.degs(q.text)[0];
    q.fig = i === 0 ? AF.compl(a, { l1: n(a), l2: '?' }) : i === 1 ? AF.adj(a, { l1: n(a), l2: '?' })
      : AF.cross(a, /oppos/.test(q.text) ? [n(a), '', '?', ''] : [n(a), '?', '', '']);
    return q; }; });
  T.life.fig = G.svg(320, 170, G.line(20, 150, 300, 150, { w: 3, c: 'soft' }) + G.seg([150, 150], G.at(150, 150, 68, 140), { w: 3, c: 'ink' }) + G.seg([164, 150], G.at(164, 150, 68, 140), { w: 3, c: 'ink' }) +
    [28, 56, 84, 112].map(r => G.seg(G.at(150, 150, 68, r), G.at(164, 150, 68, r), { w: 2 })).join('') +
    AF.sec([150, 150], 0, 68, 34, 'blue', '68°') + AF.sec([150, 150], 68, 180, 28, 'heat', '?'), { label: 'Une échelle posée au sol' });
  T.check[0].fig = AF.adj(75);
  T.check[4].fig = AF.cross(35, ['35°', '?', '', '']);
  T.challenge.fig = AF.compl(68, { l1: '?', l2: '22°' });
}
/* TASK:END */