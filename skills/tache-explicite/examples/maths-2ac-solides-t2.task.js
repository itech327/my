/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Le prisme droit et le cône',
    tache: 2, total: 3,
    title: 'Les aires du prisme droit',
    titleAr: 'مساحات الموشور القائم',
    objective: 'Calculer l’aire latérale (périmètre de la base × hauteur) et l’aire totale d’un prisme droit.',
    objectiveAr: 'حساب المساحة الجانبية (محيط القاعدة × الارتفاع) والمساحة الكلية لموشور قائم.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    perim: { fr: 'Aire latérale = PÉRIMÈTRE de la base × hauteur, pas l’aire de la base × hauteur.', ar: 'المساحة الجانبية = محيط القاعدة × الارتفاع وليس مساحة القاعدة × الارتفاع.' },
    deux: { fr: 'Aire totale = aire latérale + 2 × aire de la base (il y a deux bases).', ar: 'المساحة الكلية = المساحة الجانبية + 2 × مساحة القاعدة (هناك قاعدتان).' },
    contour: { fr: 'Le périmètre fait le tour de la base : on additionne TOUS les côtés.', ar: 'المحيط يدور حول القاعدة: نجمع كل الأضلاع.' },
    unite: { fr: 'Une aire s’écrit en cm², un volume en cm³.', ar: 'المساحة بـ cm² والحجم بـ cm³.' },
  },
  keywords: [
    { fr: 'Faces latérales', ar: 'الأوجه الجانبية', def: 'Les rectangles autour du prisme.', ex: '' },
    { fr: 'Patron', ar: 'نشر', def: 'Le prisme déplié à plat.', ex: '' },
    { fr: 'Aire latérale', ar: 'المساحة الجانبية', def: 'P × h (P : périmètre de la base).', ex: '' },
    { fr: 'Aire totale', ar: 'المساحة الكلية', def: 'Aire latérale + 2 × B.', ex: '' },
    { fr: 'Périmètre de la base', ar: 'محيط القاعدة', def: 'Somme des côtés de la base.', ex: '3 + 4 + 5 = 12' },
    { fr: 'cm²', ar: 'cm²', def: 'Unité d’aire.', ex: '' },
  ],
  prepare: [
    { q: 'Périmètre d’un rectangle 5 × 3 :', ar: 'محيط مستطيل 5 × 3:', options: [['16', ''], ['15', 'perim'], ['8', 'contour']] },
    { q: '12 × 10 = ?', ar: '12 × 10 = ؟', options: [['120', ''], ['22', 'unite']] },
    { q: 'Un prisme droit a combien de bases ?', ar: 'كم قاعدة للموشور القائم؟', options: [['2', ''], ['1', 'deux']] },
  ],
  target: {
    task: 'Calculer l’aire latérale et l’aire totale d’un prisme droit.',
    ar: 'حساب المساحة الجانبية والمساحة الكلية لموشور قائم.',
    criteria: ['Je calcule le périmètre de la base.', 'Aire latérale = périmètre × hauteur.', 'Aire totale = aire latérale + 2 bases.'],
    method: ['P = somme des côtés de la base.', 'Al = P × h.', 'B = aire de la base.', 'At = Al + 2B.'],
  },
  retiens: [
    { title: 'Aire latérale', ar: 'المساحة الجانبية', lines: ['Base triangle de côtés 3, 4, 5 : P = 12 cm.', 'Hauteur 10 cm : Al = 12 × 10 = 120 cm².', 'C’est un grand rectangle sur le patron.'],
      check: { q: 'Base carrée de côté 6, hauteur 5. Al = ?', ar: 'قاعدة مربعة ضلعها 6 والارتفاع 5. Al = ؟', options: [['120', ''], ['180', 'perim'], ['30', 'contour']] } },
    { title: 'Aire totale', ar: 'المساحة الكلية', lines: ['Même prisme : B = (3 × 4) ÷ 2 = 6 cm².', 'At = 120 + 2 × 6 = 132 cm².', 'Deux bases, pas une.'],
      check: { q: 'Al = 80 cm², B = 9 cm². At = ?', ar: 'Al = 80 cm² و B = 9 cm². At = ؟', options: [['98', ''], ['89', 'deux']] },
      blanks: [
        { text: 'Aire latérale = {0} de la base × hauteur.', answers: [0], code: 'perim' },
        { text: 'Aire totale = aire latérale + {0} × aire de la base.', answers: [2], code: 'deux' },
        { text: 'Une aire s’écrit en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['périmètre', 'aire', '2', '1', 'cm²', 'cm³'] },
  ],
  example: {
    intro: 'Une boîte est un pavé droit de base 8 cm × 5 cm et de hauteur 12 cm. Calculer :', expr: 'aire latérale et aire totale',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'Périmètre de la base :', options: [['26 cm', ''], ['13 cm', 'contour'], ['40 cm', 'perim']] }, op: 'P', lines: ['P = 2 × (8 + 5) = 26 cm'], why: '' },
        { predict: { q: 'Al = ?', options: [['312 cm²', ''], ['480 cm²', 'perim']] }, op: 'Al', lines: ['Al = 26 × 12 = 312 cm²'], why: '' },
        { lines: ['At = 312 + 2 × 40 = 392 cm²'], why: 'B = 8 × 5 = 40.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Aire latérale = aire de la base × hauteur.', ar: 'المساحة الجانبية = مساحة القاعدة × الارتفاع.', truth: false, code: 'perim', why: 'c’est le volume ; Al = P × h.' },
    { claim: 'At = Al + 2B.', ar: 'At = Al + 2B.', truth: true, code: 'deux', why: 'deux bases.' },
    { claim: 'Base 4 × 3 (rectangle) : P = 7.', ar: 'قاعدة 4 × 3 (مستطيل): P = 7.', truth: false, code: 'contour', why: 'P = 14.' },
  ],
  ensemble: {
    intro: 'Prisme à base triangulaire de côtés 5, 12, 13 (cm), hauteur 20 cm.', expr: 'côtés 5, 12, 13 · h = 20',
    steps: [
      { type: 'num', q: 'A. P = …', ans: 30, traps: [[17, 'contour']], hint: '5 + 12 + 13.' },
      { type: 'num', q: 'B. Al = …', ans: 600, traps: [[30, 'perim']], hint: '30 × 20.' },
      { type: 'num', q: 'C. B = (5 × 12) ÷ 2 = 30. At = …', ans: 660, traps: [[630, 'deux']], hint: '600 + 60.' },
    ],
  },
  practice: {
    prompt: 'Calcule l’aire demandée, en cm².', newLabel: 'Nouveau prisme',
    levels: [
      { label: 'Niveau 1 · Aire latérale (P donné)', make(R) { const P = R.int(8, 60), h = R.int(2, 25);
        return numQ({ text: `Périmètre de la base : ${P} cm ; hauteur : ${h} cm. Aire latérale ?`, label: 'Al', unit: 'cm²', ans: P * h, traps: [[P + h, 'unite']].filter(t => t[0] !== P * h), hint: `${P} × ${h}.` }); } },
      { label: 'Niveau 2 · Aire latérale d’un pavé', make(R) { const L = R.int(3, 15), l = R.int(2, 12), h = R.int(2, 20); if (L === l) return this.make(R);
        const al = 2 * (L + l) * h;
        return numQ({ text: `Pavé droit : base ${L} cm × ${l} cm, hauteur ${h} cm. Aire latérale ?`, label: 'Al', unit: 'cm²', ans: al, traps: [[L * l * h, 'perim'], [(L + l) * h, 'contour']].filter(t => t[0] !== al), hint: `P = 2 × (${L} + ${l}).` }); } },
      { label: 'Niveau 3 · Aire totale d’un pavé', make(R) { const L = R.int(3, 15), l = R.int(2, 12), h = R.int(2, 20); if (L === l) return this.make(R);
        const al = 2 * (L + l) * h, at = al + 2 * L * l;
        return numQ({ text: `Pavé droit : base ${L} cm × ${l} cm, hauteur ${h} cm. Aire totale ?`, label: 'At', unit: 'cm²', ans: at, traps: [[al + L * l, 'deux'], [al, 'deux'], [L * l * h, 'perim']].filter(t => t[0] !== at), hint: `Al = ${al}, B = ${L * l}.` }); } },
    ],
  },
  life: {
    q: 'On veut peindre les 4 murs d’une pièce de 5 m × 4 m, haute de 2,5 m (sans plafond ni sol). Quelle surface, en m² ?',
    ar: 'نريد صباغة الجدران الأربعة لغرفة 5 m × 4 m وارتفاعها 2,5 m (دون السقف والأرضية). ما المساحة بالمتر المربع؟',
    label: 'Surface', unit: 'm²', ans: 45, traps: [[50, 'perim'], [22.5, 'contour'], [85, 'deux']],
    hint: 'P = 18 m, × 2,5.',
  },
  check: [
    { type: 'mcq', q: 'Aire latérale d’un prisme droit :', ar: 'المساحة الجانبية لموشور قائم:', options: [['périmètre de la base × hauteur', ''], ['aire de la base × hauteur', 'perim']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour l’aire totale, on ajoute à l’aire latérale…', ar: 'للمساحة الكلية نضيف إلى المساحة الجانبية…', options: [['2 fois l’aire de la base', ''], ['1 fois l’aire de la base', 'deux']] },
  ],
  pass: 4,
  challenge: { text: 'Un cube a une aire totale de 150 cm². Quelle est la longueur de son arête ?', label: 'Arête', unit: 'cm', ans: 5,
    hint: '6 faces : 150 ÷ 6 = 25.' },
  summary: [
    { text: 'J’applique Al = P × h.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’aire latérale d’un pavé.', from: ['p1', 'c2'] },
    { text: 'Je calcule l’aire totale.', from: ['p2', 'c3'] },
    { text: 'Je distingue aire latérale et volume.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
