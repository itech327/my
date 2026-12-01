/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Prisme droit et cylindre',
    tache: 1, total: 3,
    title: 'Le volume du pavé et du cube',
    titleAr: 'حجم متوازي المستطيلات والمكعب',
    objective: 'Calculer le volume d’un pavé droit (L × l × h) et d’un cube (c × c × c), et convertir en litres.',
    objectiveAr: 'حساب حجم متوازي المستطيلات (L × l × h) والمكعب (c × c × c) والتحويل إلى اللتر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    somme: { fr: 'On MULTIPLIE les trois dimensions, on ne les additionne pas.', ar: 'نضرب الأبعاد الثلاثة ولا نجمعها.' },
    cube: { fr: 'Volume du cube = c × c × c (c³), pas 3 × c ni c × c.', ar: 'حجم المكعب = c × c × c (c³) وليس 3 × c ولا c × c.' },
    litre: { fr: '1 L = 1 dm³ = 1 000 cm³.', ar: '1 L = 1 dm³ = 1 000 cm³.' },
    unite: { fr: 'Un volume s’écrit en cm³ ou m³.', ar: 'الحجم يكتب بـ cm³ أو m³.' },
  },
  keywords: [
    { fr: 'Pavé droit', ar: 'متوازي المستطيلات', def: 'Six faces rectangulaires.', ex: 'une boîte' },
    { fr: 'Cube', ar: 'مكعب', def: 'Six faces carrées.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: 'L’espace occupé.', ex: '' },
    { fr: 'L × l × h', ar: 'L × l × h', def: 'Volume du pavé.', ex: '5 × 4 × 2 = 40' },
    { fr: 'cm³', ar: 'cm³', def: 'Unité de volume.', ex: '' },
    { fr: 'Litre', ar: 'لتر', def: '1 L = 1 000 cm³.', ex: '' },
  ],
  prepare: [
    { q: '4 × 3 × 5 = ?', ar: '4 × 3 × 5 = ؟', options: [['60', ''], ['12', 'somme']] },
    { q: '3³ = ?', ar: '3³ = ؟', options: [['27', ''], ['9', 'cube']] },
    { q: '3 000 cm³ = … L', ar: '3 000 cm³ = … L', options: [['3', ''], ['30', 'litre']] },
  ],
  target: {
    task: 'Calculer le volume d’un pavé ou d’un cube.',
    ar: 'حساب حجم متوازي مستطيلات أو مكعب.',
    criteria: ['Je repère les trois dimensions (même unité).', 'Je multiplie.', 'J’écris cm³, et je convertis en L si demandé.'],
    method: ['V = L × l × h.', 'Cube : V = c × c × c.', 'Unité : cm³.', '1 000 cm³ = 1 L.'],
  },
  retiens: [
    { title: 'Le pavé', ar: 'متوازي المستطيلات', lines: ['L = 8 cm, l = 5 cm, h = 3 cm.', 'V = 8 × 5 × 3 = 120 cm³.', 'Pas 8 + 5 + 3.'],
      check: { q: 'Pavé 10 × 4 × 6 (cm). V = ?', ar: 'متوازي مستطيلات 10 × 4 × 6 (cm). V = ؟', options: [['240 cm³', ''], ['20 cm³', 'somme']] } },
    { title: 'Le cube et le litre', ar: 'المكعب واللتر', lines: ['Cube de 10 cm : V = 1 000 cm³ = 1 L.', 'Cube de 4 cm : V = 64 cm³.', 'Pavé de 2 000 cm³ = 2 L.'],
      check: { q: 'Cube de 5 cm. V = ?', ar: 'مكعب 5 cm. V = ؟', options: [['125 cm³', ''], ['15 cm³', 'cube'], ['25 cm³', 'cube']] },
      blanks: [
        { text: 'Volume du pavé = L {0} l × h.', answers: [0], code: 'somme' },
        { text: '1 L = {0} cm³.', answers: [2], code: 'litre' },
        { text: 'Un volume s’écrit en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['×', '+', '1 000', '100', 'cm³', 'cm²'] },
  ],
  example: {
    intro: 'Un aquarium mesure 50 cm × 30 cm × 40 cm. Calculer :', expr: 'son volume en cm³ puis en litres',
    methods: [
      { name: 'L × l × h', ar: 'L × l × h', steps: [
        { predict: { q: 'V = ?', options: [['60 000 cm³', ''], ['120 cm³', 'somme']] }, op: '×', lines: ['V = 50 × 30 × 40 = 60 000 cm³'], why: '' },
        { predict: { q: 'En litres :', options: [['60 L', ''], ['600 L', 'litre']] }, op: '÷ 1 000', lines: ['60 L'], why: '' },
        { lines: ['L’aquarium contient 60 L.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Cube de 2 cm : V = 6 cm³.', ar: 'مكعب 2 cm: V = 6 cm³.', truth: false, code: 'cube', why: '2 × 2 × 2 = 8.' },
    { claim: '5 000 cm³ = 5 L.', ar: '5 000 cm³ = 5 L.', truth: true, code: 'litre', why: '' },
    { claim: 'Pavé 3 × 4 × 5 : V = 12.', ar: 'متوازي مستطيلات 3 × 4 × 5: V = 12.', truth: false, code: 'somme', why: '60.' },
  ],
  ensemble: {
    intro: 'Une boîte à chaussures : 32 cm × 20 cm × 12 cm.', expr: '32 × 20 × 12',
    steps: [
      { type: 'num', q: 'A. Aire du fond 32 × 20 = …', ans: 640, traps: [[52, 'somme']], hint: '' },
      { type: 'num', q: 'B. V = … cm³', ans: 7680, traps: [[652, 'somme']], hint: '640 × 12.' },
      { type: 'num', q: 'C. En litres : …', ans: 7.68, traps: [[76.8, 'litre'], [768, 'litre']], hint: '÷ 1 000.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau solide',
    levels: [
      { label: 'Niveau 1 · Pavé', make(R) { const L = R.int(3, 20), l = R.int(2, 12), h = R.int(2, 15);
        return numQ({ text: `Pavé droit de ${L} cm × ${l} cm × ${h} cm. Volume ?`, label: 'V', unit: 'cm³', ans: L * l * h, traps: [[L + l + h, 'somme'], [L * l, 'unite']].filter(t => t[0] !== L * l * h), hint: `${L} × ${l} × ${h}.` }); } },
      { label: 'Niveau 2 · Cube', make(R) { const c = R.int(2, 15); if (c === 3) return this.make(R);
        return numQ({ text: `Cube d’arête ${c} cm. Volume ?`, label: 'V', unit: 'cm³', ans: c ** 3, traps: [[3 * c, 'cube'], [c * c, 'cube'], [6 * c * c, 'unite']].filter(t => t[0] !== c ** 3), hint: `${c} × ${c} × ${c}.` }); } },
      { label: 'Niveau 3 · En litres', make(R) { const L = R.int(2, 10) * 10, l = R.int(1, 6) * 10, h = R.int(1, 8) * 10;
        const v = L * l * h / 1000;
        return numQ({ text: `Réservoir de ${L} cm × ${l} cm × ${h} cm. Contenance en litres ?`, label: 'V', unit: 'L', ans: v, traps: [[v * 10, 'litre'], [v / 10, 'litre'], [L * l * h, 'litre']].filter(t => t[0] !== v), hint: `${L * l * h} cm³ ÷ 1 000.` }); } },
    ],
  },
  life: {
    q: 'Une brique de jus mesure 6 cm × 4 cm × 10 cm. Combien de millilitres contient-elle ? (1 cm³ = 1 mL)',
    ar: 'علبة عصير 6 cm × 4 cm × 10 cm. كم ملليلترًا تحتوي؟ (1 cm³ = 1 mL)',
    label: 'V', unit: 'mL', ans: 240, traps: [[20, 'somme'], [24, 'unite']],
    hint: '6 × 4 × 10.',
  },
  check: [
    { type: 'mcq', q: 'Volume d’un pavé :', ar: 'حجم متوازي المستطيلات:', options: [['L × l × h', ''], ['L + l + h', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '1 L = …', ar: '1 L = …', options: [['1 000 cm³', ''], ['100 cm³', 'litre']] },
  ],
  pass: 4,
  challenge: { text: 'Un pavé a un volume de 360 cm³, une longueur de 10 cm et une largeur de 6 cm. Calcule sa hauteur.', label: 'h', unit: 'cm', ans: 6,
    hint: '360 ÷ 60.' },
  summary: [
    { text: 'Je calcule le volume d’un pavé.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le volume d’un cube.', from: ['p1', 'c2'] },
    { text: 'Je convertis en litres.', from: ['p2', 'c3'] },
    { text: 'Je multiplie les dimensions.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
