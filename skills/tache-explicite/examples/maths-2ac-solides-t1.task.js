/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Le prisme droit et le cône',
    tache: 1, total: 3,
    title: 'Le volume du prisme droit',
    titleAr: 'حجم الموشور القائم',
    objective: 'Calculer le volume d’un prisme droit : aire de la base × hauteur.',
    objectiveAr: 'حساب حجم موشور قائم: مساحة القاعدة × الارتفاع.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    base: { fr: 'On multiplie l’AIRE de la base par la hauteur, pas un côté de la base.', ar: 'نضرب مساحة القاعدة في الارتفاع وليس ضلعًا من القاعدة.' },
    triangle: { fr: 'Base triangulaire : aire = (b × h) ÷ 2. N’oublie pas ÷ 2.', ar: 'قاعدة مثلثة: المساحة = (b × h) ÷ 2. لا تنس ÷ 2.' },
    unite: { fr: 'Un volume s’exprime en unités cubes : cm³, m³.', ar: 'الحجم يعبر عنه بوحدات مكعبة: cm³ و m³.' },
    somme: { fr: 'On multiplie, on n’additionne pas les dimensions.', ar: 'نضرب ولا نجمع الأبعاد.' },
    litre: { fr: '1 dm³ = 1 L et 1 000 cm³ = 1 L.', ar: '1 dm³ = 1 L و 1 000 cm³ = 1 L.' },
  },
  keywords: [
    { fr: 'Prisme droit', ar: 'موشور قائم', def: 'Deux bases identiques et parallèles, faces latérales rectangulaires.', ex: '' },
    { fr: 'Base', ar: 'القاعدة', def: 'Un polygone : triangle, rectangle…', ex: '' },
    { fr: 'Hauteur', ar: 'الارتفاع', def: 'Distance entre les deux bases.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: 'V = aire de la base × hauteur.', ex: '' },
    { fr: 'Pavé droit', ar: 'متوازي المستطيلات', def: 'Prisme à base rectangulaire : L × l × h.', ex: '5 × 4 × 3 = 60' },
    { fr: 'cm³, litre', ar: 'cm³، لتر', def: '1 L = 1 000 cm³.', ex: '' },
  ],
  prepare: [
    { q: '(6 × 4) ÷ 2 = ?', ar: '(6 × 4) ÷ 2 = ؟', options: [['12', ''], ['24', 'triangle']] },
    { q: '5 × 4 × 3 = ?', ar: '5 × 4 × 3 = ؟', options: [['60', ''], ['12', 'somme']] },
    { q: '2 000 cm³ = … L', ar: '2 000 cm³ = … L', options: [['2', ''], ['20', 'litre'], ['2 000', 'litre']] },
  ],
  target: {
    task: 'Calculer le volume d’un prisme droit.',
    ar: 'حساب حجم موشور قائم.',
    criteria: ['Je calcule l’aire de la base.', 'Je multiplie par la hauteur du prisme.', 'J’écris l’unité au cube.'],
    method: ['Reconnaître la forme de la base.', 'Calculer l’aire de la base B.', 'V = B × h.', 'Unité : cm³ (ou L si demandé).'],
  },
  retiens: [
    { title: 'La formule', ar: 'الصيغة', lines: ['V = B × h.', 'Base rectangle 6 × 4 : B = 24 cm².', 'h = 10 cm : V = 240 cm³.'],
      check: { q: 'B = 15 cm², h = 8 cm. V = ?', ar: 'B = 15 cm² و h = 8 cm. V = ؟', options: [['120 cm³', ''], ['23 cm³', 'somme']] } },
    { title: 'Base triangulaire', ar: 'قاعدة مثلثة', lines: ['Triangle de base 6 cm et de hauteur 5 cm : B = 15 cm².', 'Prisme de hauteur 12 cm : V = 15 × 12 = 180 cm³.', 'Attention : deux « hauteurs » différentes !'],
      check: { q: 'Base : triangle 8 × 3 (÷ 2). Hauteur du prisme 10. V = ?', ar: 'القاعدة: مثلث 8 × 3 (÷ 2). ارتفاع الموشور 10. V = ؟', options: [['120', ''], ['240', 'triangle'], ['21', 'somme']] },
      blanks: [
        { text: 'V = aire de la {0} × hauteur.', answers: [0], code: 'base' },
        { text: 'Aire d’un triangle = (b × h) {0}.', answers: [2], code: 'triangle' },
        { text: 'Un volume s’écrit en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['base', 'face', '÷ 2', '× 2', 'cm³', 'cm²'] },
  ],
  example: {
    intro: 'Une tente en forme de prisme droit : base triangulaire de base 2,4 m et de hauteur 1,5 m ; longueur 3 m. Calculer :', expr: 'le volume',
    methods: [
      { name: 'B × h', ar: 'B × h', steps: [
        { predict: { q: 'Aire de la base :', options: [['(2,4 × 1,5) ÷ 2 = 1,8 m²', ''], ['2,4 × 1,5 = 3,6 m²', 'triangle']] }, op: 'B', lines: ['B = 1,8 m²'], why: 'Base triangulaire.' },
        { predict: { q: 'V = ?', options: [['1,8 × 3 = 5,4 m³', ''], ['1,8 + 3 = 4,8', 'somme']] }, op: '× h', lines: ['V = 5,4 m³'], why: '' },
        { lines: ['V = 5,4 m³ = 5 400 L'], why: '1 m³ = 1 000 L.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Pavé 3 × 4 × 5 : volume 12.', ar: 'متوازي مستطيلات 3 × 4 × 5: الحجم 12.', truth: false, code: 'somme', why: '3 × 4 × 5 = 60.' },
    { claim: 'B = 20 cm² et h = 6 cm : V = 120 cm³.', ar: 'B = 20 cm² و h = 6 cm: V = 120 cm³.', truth: true, code: 'base', why: '20 × 6.' },
    { claim: 'Un volume peut s’écrire en cm².', ar: 'يمكن كتابة حجم بـ cm².', truth: false, code: 'unite', why: 'en cm³.' },
  ],
  ensemble: {
    intro: 'Un aquarium est un pavé droit de 60 cm × 30 cm × 40 cm.', expr: '60 × 30 × 40',
    steps: [
      { type: 'num', q: 'A. Aire de la base 60 × 30 = …', ans: 1800, traps: [[90, 'somme']], hint: '' },
      { type: 'num', q: 'B. V = … cm³', ans: 72000, traps: [[1840, 'somme']], hint: '1 800 × 40.' },
      { type: 'num', q: 'C. En litres : …', ans: 72, traps: [[720, 'litre'], [7200, 'litre']], hint: '÷ 1 000.' },
    ],
  },
  practice: {
    prompt: 'Calcule le volume du prisme droit.', newLabel: 'Nouveau prisme',
    levels: [
      { label: 'Niveau 1 · Aire de base donnée', make(R) { const B = R.int(5, 60), h = R.int(2, 25);
        return numQ({ text: `Aire de la base : ${B} cm² ; hauteur : ${h} cm.`, label: 'V', unit: 'cm³', ans: B * h, traps: [[B + h, 'somme'], [B * h / 2, 'triangle']].filter(t => t[0] !== B * h), hint: `${B} × ${h}.` }); } },
      { label: 'Niveau 2 · Pavé droit', make(R) { const L = R.int(3, 20), l = R.int(2, 15), h = R.int(2, 15);
        return numQ({ text: `Pavé droit de ${L} cm × ${l} cm × ${h} cm.`, label: 'V', unit: 'cm³', ans: L * l * h, traps: [[L + l + h, 'somme'], [L * l, 'base']].filter(t => t[0] !== L * l * h), hint: `${L} × ${l} × ${h}.` }); } },
      { label: 'Niveau 3 · Base triangulaire', make(R) { const b = R.int(2, 14), t = R.int(2, 12), h = R.int(3, 20);
        return numQ({ text: `Base : triangle de base ${b} cm et de hauteur ${t} cm. Hauteur du prisme : ${h} cm.`, label: 'V', unit: 'cm³', ans: r2(b * t / 2 * h), traps: [[b * t * h, 'triangle'], [r2(b * t / 2), 'base'], [b + t + h, 'somme']].filter(x => x[0] !== r2(b * t / 2 * h)), hint: `B = (${b} × ${t}) ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Une brique de lait est un pavé de 9 cm × 6 cm × 20 cm. Contient-elle 1 L ? Calcule son volume en cm³.',
    ar: 'علبة حليب على شكل متوازي مستطيلات 9 cm × 6 cm × 20 cm. هل تتسع لـ 1 L؟ احسب حجمها بـ cm³.',
    label: 'V', unit: 'cm³', ans: 1080, traps: [[35, 'somme'], [54, 'base']],
    hint: '9 × 6 × 20 (1 080 cm³ > 1 000 cm³ = 1 L).',
  },
  check: [
    { type: 'mcq', q: 'Volume d’un prisme droit :', ar: 'حجم موشور قائم:', options: [['aire de la base × hauteur', ''], ['périmètre de la base × hauteur', 'base']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '1 L = …', ar: '1 L = …', options: [['1 000 cm³', ''], ['100 cm³', 'litre']] },
  ],
  pass: 4,
  challenge: { text: 'Un prisme a un volume de 360 cm³ et une base de 24 cm². Calcule sa hauteur.', label: 'h', unit: 'cm', ans: 15,
    hint: '360 ÷ 24.' },
  summary: [
    { text: 'J’applique V = B × h.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le volume d’un pavé.', from: ['p1', 'c2'] },
    { text: 'Je calcule avec une base triangulaire.', from: ['p2', 'c3'] },
    { text: 'J’utilise la bonne formule.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
