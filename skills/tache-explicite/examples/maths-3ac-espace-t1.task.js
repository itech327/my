/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Géométrie dans l’espace',
    tache: 1, total: 3,
    title: 'Le volume de la pyramide',
    titleAr: 'حجم الهرم',
    objective: 'Calculer le volume d’une pyramide : V = (aire de la base × hauteur) ÷ 3.',
    objectiveAr: 'حساب حجم الهرم: V = (B × h) ÷ 3، حيث B مساحة القاعدة وh الارتفاع.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    tiers: { fr: 'Le volume d’une pyramide est le TIERS du prisme de même base et même hauteur : ÷ 3.', ar: 'حجم الهرم ثلث حجم الموشور له نفس القاعدة ونفس الارتفاع: ÷ 3.' },
    base: { fr: 'B est l’AIRE de la base (carré : c × c ; rectangle : L × l).', ar: 'B هي مساحة القاعدة (مربع: c × c؛ مستطيل: L × l).' },
    hauteur: { fr: 'h est la hauteur (du sommet perpendiculairement à la base), pas l’arête latérale.', ar: 'h هو الارتفاع (من الرأس عموديًا على القاعدة) وليس الحرف الجانبي.' },
    unite: { fr: 'Volume en cm³ ou m³.', ar: 'الحجم بـ cm³ أو m³.' },
  },
  keywords: [
    { fr: 'Pyramide', ar: 'هرم', def: 'Une base polygonale et un sommet.', ex: '' },
    { fr: 'Pyramide régulière', ar: 'هرم منتظم', def: 'Base régulière, sommet au-dessus du centre.', ex: '' },
    { fr: 'Hauteur', ar: 'الارتفاع', def: 'Distance du sommet au plan de base.', ex: '' },
    { fr: 'Arête latérale', ar: 'الحرف الجانبي', def: 'Du sommet à un sommet de la base.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: '(B × h) ÷ 3.', ex: '' },
    { fr: 'Apothème', ar: 'الارتفاع الجانبي', def: 'Hauteur d’une face latérale.', ex: '' },
  ],
  prepare: [
    { q: '(36 × 10) ÷ 3 = ?', ar: '(36 × 10) ÷ 3 = ؟', options: [['120', ''], ['360', 'tiers']] },
    { q: 'Base carrée de côté 6 : B = ?', ar: 'قاعدة مربعة ضلعها 6: B = ؟', options: [['36', ''], ['24', 'base']] },
    { q: 'Le volume s’écrit en…', ar: 'يكتب الحجم بـ…', options: [['cm³', ''], ['cm²', 'unite']] },
  ],
  target: {
    task: 'Calculer le volume d’une pyramide.',
    ar: 'حساب حجم هرم.',
    criteria: ['Je calcule l’aire de la base.', 'Je multiplie par la hauteur (pas l’arête).', 'Je divise par 3.'],
    method: ['B = aire de la base.', 'B × h.', '÷ 3.', 'Unité : cm³.'],
  },
  retiens: [
    { title: 'La formule', ar: 'الصيغة', lines: ['Base carrée de 6 cm, hauteur 10 cm.', 'B = 36 cm² ; V = 36 × 10 ÷ 3 = 120 cm³.', 'Le prisme de même base ferait 360 cm³.'],
      check: { q: 'B = 45 cm², h = 8 cm. V = ?', ar: 'B = 45 cm² و h = 8 cm. V = ؟', options: [['120 cm³', ''], ['360 cm³', 'tiers']] } },
    { title: 'Hauteur ou arête ?', ar: 'الارتفاع أم الحرف؟', lines: ['Pyramide : hauteur SO = 12, arête SA = 13.', 'On utilise 12.', 'L’arête sert à calculer la hauteur (Pythagore).'],
      check: { q: 'Base 5 × 4, hauteur 9, arête 10. V = ?', ar: 'القاعدة 5 × 4 والارتفاع 9 والحرف 10. V = ؟', options: [['60', ''], ['66,67', 'hauteur'], ['180', 'tiers']] },
      blanks: [
        { text: 'V = (B × h) {0}.', answers: [0], code: 'tiers' },
        { text: 'B est l’{0} de la base.', answers: [2], code: 'base' },
        { text: 'h est la {0}.', answers: [4], code: 'hauteur' },
      ],
      bank: ['÷ 3', '÷ 2', 'aire', 'périmètre', 'hauteur', 'arête'] },
  ],
  example: {
    intro: 'La pyramide de Khéops (modèle simplifié) : base carrée de 230 m, hauteur 146 m. Calculer :', expr: 'son volume',
    methods: [
      { name: '(B × h) ÷ 3', ar: '(B × h) ÷ 3', steps: [
        { predict: { q: 'B = ?', options: [['52 900 m²', ''], ['920 m²', 'base']] }, op: 'B', lines: ['B = 230 × 230 = 52 900 m²'], why: '' },
        { predict: { q: 'V = ?', options: [['≈ 2 574 467 m³', ''], ['7 723 400 m³', 'tiers']] }, op: '÷ 3', lines: ['V = 52 900 × 146 ÷ 3 ≈ 2 574 467 m³'], why: '' },
        { lines: ['Environ 2,6 millions de m³'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'V = B × h pour une pyramide.', ar: 'V = B × h بالنسبة للهرم.', truth: false, code: 'tiers', why: '÷ 3.' },
    { claim: 'B = 30, h = 7 : V = 70.', ar: 'B = 30 و h = 7: V = 70.', truth: true, code: 'tiers', why: '210 ÷ 3.' },
    { claim: 'Base carrée de côté 4 : B = 8.', ar: 'قاعدة مربعة ضلعها 4: B = 8.', truth: false, code: 'base', why: '4 × 4 = 16.' },
  ],
  ensemble: {
    intro: 'Pyramide à base rectangulaire 9 cm × 6 cm, hauteur 11 cm.', expr: '9 × 6 · h = 11',
    steps: [
      { type: 'num', q: 'A. B = …', ans: 54, traps: [[30, 'base']], hint: '9 × 6.' },
      { type: 'num', q: 'B. B × h = …', ans: 594, traps: [[65, 'unite']], hint: '54 × 11.' },
      { type: 'num', q: 'C. V = …', ans: 198, traps: [[594, 'tiers']], hint: '594 ÷ 3.' },
    ],
  },
  practice: {
    prompt: 'Calcule le volume de la pyramide.', newLabel: 'Nouvelle pyramide',
    levels: [
      { label: 'Niveau 1 · B et h donnés', make(R) { const B = R.int(4, 40) * 3, h = R.int(2, 20);
        return numQ({ text: `Aire de la base ${B} cm², hauteur ${h} cm.`, label: 'V', unit: 'cm³', ans: B * h / 3, traps: [[B * h, 'tiers'], [r2(B * h / 2), 'tiers']], hint: `${B} × ${h} ÷ 3.` }); } },
      { label: 'Niveau 2 · Base carrée', make(R) { const c = R.int(2, 15), h = R.int(1, 10) * 3;
        return numQ({ text: `Base carrée de côté ${c} cm, hauteur ${h} cm.`, label: 'V', unit: 'cm³', ans: c * c * h / 3, traps: [[c * c * h, 'tiers'], [4 * c * h / 3, 'base']].filter(t => t[0] !== c * c * h / 3), hint: `B = ${c * c}.` }); } },
      { label: 'Niveau 3 · Hauteur et arête', make(R) { const L = R.int(2, 12), l = R.int(2, 12), h = R.int(1, 8) * 3, a = h + R.int(1, 5);
        return numQ({ text: `Base ${L} cm × ${l} cm, hauteur ${h} cm, arête latérale ${a} cm.`, label: 'V', unit: 'cm³', ans: L * l * h / 3, traps: [[r2(L * l * a / 3), 'hauteur'], [L * l * h, 'tiers']].filter(t => t[0] !== L * l * h / 3), hint: 'Utilise la hauteur.' }); } },
    ],
  },
  life: {
    q: 'Un presse-papier en pyramide a une base carrée de 6 cm et une hauteur de 5 cm. Volume de verre, en cm³ ?',
    ar: 'ثقالة ورق على شكل هرم قاعدته مربعة ضلعها 6 cm وارتفاعه 5 cm. حجم الزجاج بـ cm³؟',
    label: 'V', unit: 'cm³', ans: 60, traps: [[180, 'tiers'], [40, 'base']],
    hint: '36 × 5 ÷ 3.',
  },
  check: [
    { type: 'mcq', q: 'Volume d’une pyramide :', ar: 'حجم الهرم:', options: [['(B × h) ÷ 3', ''], ['B × h', 'tiers'], ['(B × h) ÷ 2', 'tiers']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour le volume, h est…', ar: 'في الحجم h هو…', options: [['la hauteur', ''], ['l’arête latérale', 'hauteur']] },
  ],
  pass: 4,
  challenge: { text: 'Une pyramide à base carrée a un volume de 192 cm³ et une hauteur de 9 cm. Côté de la base ?', label: 'Côté', unit: 'cm', ans: 8,
    hint: 'B = 192 × 3 ÷ 9 = 64.' },
  summary: [
    { text: 'J’applique (B × h) ÷ 3.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’aire d’une base carrée.', from: ['p1', 'c2'] },
    { text: 'Je choisis la hauteur, pas l’arête.', from: ['p2', 'c3'] },
    { text: 'Je divise par 3.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
