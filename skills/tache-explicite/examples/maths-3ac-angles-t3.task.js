/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Angles inscrits et angles au centre',
    tache: 3, total: 3,
    title: 'Polygones réguliers',
    titleAr: 'المضلعات المنتظمة',
    objective: 'Calculer l’angle au centre d’un polygone régulier (360° ÷ n) et ses angles.',
    objectiveAr: 'حساب الزاوية المركزية لمضلع منتظم (360° ÷ n) وزواياه.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    tour: { fr: 'Les angles au centre font le tour complet : 360° ÷ n, pas 180° ÷ n.', ar: 'الزوايا المركزية تكمل دورة كاملة: 360° ÷ n وليس 180° ÷ n.' },
    isocele: { fr: 'Chaque triangle OAB est isocèle en O : angles à la base = (180 − angle au centre) ÷ 2.', ar: 'كل مثلث OAB متساوي الساقين في O: زاويتا القاعدة = (180 − الزاوية المركزية) ÷ 2.' },
    sommet: { fr: 'Angle du polygone = 2 × angle à la base = 180° − angle au centre.', ar: 'زاوية المضلع = 2 × زاوية القاعدة = 180° − الزاوية المركزية.' },
    cotes: { fr: 'n est le nombre de côtés : hexagone 6, octogone 8, pentagone 5.', ar: 'n هو عدد الأضلاع: سداسي 6، ثماني 8، خماسي 5.' },
  },
  keywords: [
    { fr: 'Polygone régulier', ar: 'مضلع منتظم', def: 'Côtés égaux et angles égaux.', ex: 'hexagone' },
    { fr: 'Centre O', ar: 'المركز O', def: 'Centre du cercle circonscrit.', ex: '' },
    { fr: 'Angle au centre', ar: 'الزاوية المركزية', def: '360° ÷ n.', ex: 'hexagone : 60°' },
    { fr: 'Triangle OAB', ar: 'المثلث OAB', def: 'Isocèle en O.', ex: '' },
    { fr: 'Angle du polygone', ar: 'زاوية المضلع', def: '180° − angle au centre.', ex: 'hexagone : 120°' },
    { fr: 'n', ar: 'n', def: 'Nombre de côtés.', ex: '' },
  ],
  prepare: [
    { q: '360 ÷ 8 = ?', ar: '360 ÷ 8 = ؟', options: [['45', ''], ['22,5', 'tour']] },
    { q: '(180 − 72) ÷ 2 = ?', ar: '(180 − 72) ÷ 2 = ؟', options: [['54', ''], ['108', 'isocele']] },
    { q: 'Un pentagone a … côtés', ar: 'الخماسي له … أضلاع', options: [['5', ''], ['6', 'cotes']] },
  ],
  target: {
    task: 'Calculer les angles d’un polygone régulier.',
    ar: 'حساب زوايا مضلع منتظم.',
    criteria: ['Je connais n.', 'Angle au centre = 360 ÷ n.', 'Angle du polygone = 180 − angle au centre.'],
    method: ['n côtés.', 'AOB = 360° ÷ n.', 'OAB = (180° − AOB) ÷ 2.', 'Angle du polygone = 2 × OAB.'],
  },
  retiens: [
    { title: 'L’hexagone', ar: 'السداسي', lines: ['n = 6 : AOB = 60°.', 'OAB = (180 − 60) ÷ 2 = 60° : triangles équilatéraux.', 'Angle de l’hexagone : 120°.'],
      check: { q: 'Octogone régulier : angle au centre ?', ar: 'ثماني منتظم: الزاوية المركزية؟', options: [['45°', ''], ['22,5°', 'tour'], ['135°', 'sommet']] } },
    { title: 'Le pentagone', ar: 'الخماسي', lines: ['n = 5 : AOB = 72°.', 'OAB = 54°.', 'Angle du pentagone : 108°.'],
      check: { q: 'Pentagone régulier : angle du polygone ?', ar: 'خماسي منتظم: زاوية المضلع؟', options: [['108°', ''], ['72°', 'sommet'], ['54°', 'isocele']] },
      blanks: [
        { text: 'Angle au centre = {0} ÷ n.', answers: [0], code: 'tour' },
        { text: 'Le triangle OAB est {0} en O.', answers: [2], code: 'isocele' },
        { text: 'Angle du polygone = 180° {0} angle au centre.', answers: [5], code: 'sommet' },
      ],
      bank: ['360°', '180°', 'isocèle', 'rectangle', '+', '−'] },
  ],
  example: {
    intro: 'Un décagone régulier (10 côtés) inscrit dans un cercle de centre O. Calculer :', expr: 'AOB, OAB et l’angle du décagone',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'AOB = ?', options: [['36°', ''], ['18°', 'tour']] }, op: '360 ÷ 10', lines: ['AOB = 36°'], why: '' },
        { predict: { q: 'OAB = ?', options: [['72°', ''], ['144°', 'isocele']] }, op: 'isocèle', lines: ['OAB = (180 − 36) ÷ 2 = 72°'], why: '' },
        { lines: ['Angle du décagone : 2 × 72 = 144°'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Hexagone régulier : angle au centre 30°.', ar: 'سداسي منتظم: الزاوية المركزية 30°.', truth: false, code: 'tour', why: '360 ÷ 6 = 60°.' },
    { claim: 'Carré : angle au centre 90°, angle du carré 90°.', ar: 'مربع: الزاوية المركزية 90° وزاوية المربع 90°.', truth: true, code: 'sommet', why: '180 − 90.' },
    { claim: 'Octogone : angle du polygone 45°.', ar: 'ثماني: زاوية المضلع 45°.', truth: false, code: 'sommet', why: '45° est l’angle au centre ; angle : 135°.' },
  ],
  ensemble: {
    intro: 'Un dodécagone régulier (12 côtés).', expr: 'n = 12',
    steps: [
      { type: 'num', q: 'A. Angle au centre = …', ans: 30, traps: [[15, 'tour']], hint: '360 ÷ 12.' },
      { type: 'num', q: 'B. OAB = …', ans: 75, traps: [[150, 'isocele']], hint: '(180 − 30) ÷ 2.' },
      { type: 'num', q: 'C. Angle du polygone = …', ans: 150, traps: [[30, 'sommet'], [75, 'isocele']], hint: '2 × 75.' },
    ],
  },
  practice: {
    prompt: 'Polygone régulier inscrit dans un cercle de centre O. Calcule, en degrés.', newLabel: 'Nouveau polygone',
    levels: [
      { label: 'Niveau 1 · Angle au centre', make(R) { const n = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
        return numQ({ text: `Polygone régulier à ${n} côtés. Angle au centre ?`, label: 'AOB', unit: '°', ans: 360 / n, traps: [[180 / n, 'tour'], [180 - 360 / n, 'sommet']].filter(t => t[0] !== 360 / n), hint: `360 ÷ ${n}.` }); } },
      { label: 'Niveau 2 · Angle à la base de OAB', make(R) { const n = R.pick([3, 5, 6, 8, 9, 10, 12, 18, 20]);
        const c = 360 / n, b = (180 - c) / 2;
        return numQ({ text: `Polygone régulier à ${n} côtés. Calcule OAB.`, label: 'OAB', unit: '°', ans: b, traps: [[180 - c, 'isocele'], [c, 'sommet']].filter(t => t[0] !== b), hint: `AOB = ${N(c)}°.` }); } },
      { label: 'Niveau 3 · Angle du polygone', make(R) { const n = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
        const c = 360 / n, a = 180 - c;
        return numQ({ text: `Polygone régulier à ${n} côtés. Calcule l’angle du polygone (entre deux côtés consécutifs).`, label: 'Angle', unit: '°', ans: a, traps: [[c, 'sommet'], [a / 2, 'isocele'], [180 - 180 / n, 'tour']].filter(t => t[0] !== a), hint: `180 − ${N(c)}.` }); } },
    ],
  },
  life: {
    q: 'Un écrou a la forme d’un hexagone régulier. Quel est l’angle entre deux faces voisines, en degrés ?',
    ar: 'صامولة على شكل سداسي منتظم. ما الزاوية بين وجهين متجاورين بالدرجات؟',
    label: 'Angle', unit: '°', ans: 120, traps: [[60, 'sommet'], [150, 'tour']],
    hint: '180 − 60.',
  },
  check: [
    { type: 'mcq', q: 'Angle au centre d’un pentagone régulier :', ar: 'الزاوية المركزية لخماسي منتظم:', options: [['72°', ''], ['36°', 'tour'], ['108°', 'sommet']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans un polygone régulier, OAB est…', ar: 'في مضلع منتظم، OAB…', options: [['isocèle en O', ''], ['rectangle en O', 'isocele']] },
  ],
  pass: 4,
  challenge: { text: 'Un polygone régulier a un angle au centre de 24°. Combien de côtés a-t-il ?', label: 'n', ans: 15,
    hint: '360 ÷ 24.' },
  summary: [
    { text: 'Je calcule l’angle au centre.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’angle à la base de OAB.', from: ['p1', 'c2'] },
    { text: 'Je calcule l’angle du polygone.', from: ['p2', 'c3'] },
    { text: 'J’utilise le triangle isocèle.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
