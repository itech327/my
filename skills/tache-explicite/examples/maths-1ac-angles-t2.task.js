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
/* TASK:END */
