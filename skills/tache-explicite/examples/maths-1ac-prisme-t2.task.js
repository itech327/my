/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Prisme droit et cylindre',
    tache: 2, total: 3,
    title: 'Le prisme droit : aire latérale et volume',
    titleAr: 'الموشور القائم: المساحة الجانبية والحجم',
    objective: 'Calculer l’aire latérale (périmètre de base × hauteur) et le volume (aire de base × hauteur) d’un prisme droit.',
    objectiveAr: 'حساب المساحة الجانبية (محيط القاعدة × الارتفاع) والحجم (مساحة القاعدة × الارتفاع) لموشور قائم.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    lateral: { fr: 'Aire latérale = PÉRIMÈTRE de la base × hauteur.', ar: 'المساحة الجانبية = محيط القاعدة × الارتفاع.' },
    volume: { fr: 'Volume = AIRE de la base × hauteur.', ar: 'الحجم = مساحة القاعدة × الارتفاع.' },
    triangle: { fr: 'Aire d’un triangle = (base × hauteur) ÷ 2.', ar: 'مساحة المثلث = (القاعدة × الارتفاع) ÷ 2.' },
    unite: { fr: 'Aire en cm², volume en cm³.', ar: 'المساحة بـ cm² والحجم بـ cm³.' },
  },
  keywords: [
    { fr: 'Prisme droit', ar: 'موشور قائم', def: 'Deux bases identiques et des faces latérales rectangulaires.', ex: '' },
    { fr: 'Base', ar: 'القاعدة', def: 'Triangle, rectangle…', ex: '' },
    { fr: 'Hauteur', ar: 'الارتفاع', def: 'Distance entre les bases.', ex: '' },
    { fr: 'Aire latérale', ar: 'المساحة الجانبية', def: 'P × h.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: 'B × h.', ex: '' },
    { fr: 'Patron', ar: 'النشر', def: 'Le prisme déplié.', ex: '' },
  ],
  prepare: [
    { q: 'Périmètre d’un triangle 3, 4, 5 :', ar: 'محيط مثلث 3 و 4 و 5:', options: [['12', ''], ['60', 'lateral']] },
    { q: 'Aire d’un triangle de base 6 et de hauteur 4 :', ar: 'مساحة مثلث قاعدته 6 وارتفاعه 4:', options: [['12', ''], ['24', 'triangle']] },
    { q: '12 × 10 = ?', ar: '12 × 10 = ؟', options: [['120', ''], ['22', 'unite']] },
  ],
  target: {
    task: 'Calculer l’aire latérale et le volume d’un prisme droit.',
    ar: 'حساب المساحة الجانبية والحجم لموشور قائم.',
    criteria: ['Je calcule le périmètre ou l’aire de la base selon la question.', 'Je multiplie par la hauteur du prisme.', 'J’écris la bonne unité.'],
    method: ['Al = P × h.', 'V = B × h.', 'Base triangle : B = (b × h′) ÷ 2.', 'cm² pour l’aire, cm³ pour le volume.'],
  },
  retiens: [
    { title: 'Aire latérale', ar: 'المساحة الجانبية', lines: ['Base triangle 3, 4, 5 cm ; hauteur 10 cm.', 'P = 12 cm ; Al = 12 × 10 = 120 cm².', 'Ce sont les 3 rectangles autour.'],
      check: { q: 'Base carrée de côté 5, hauteur 8. Al = ?', ar: 'قاعدة مربعة ضلعها 5 والارتفاع 8. Al = ؟', options: [['160', ''], ['200', 'volume']] } },
    { title: 'Volume', ar: 'الحجم', lines: ['Même prisme : B = (3 × 4) ÷ 2 = 6 cm².', 'V = 6 × 10 = 60 cm³.', 'Pas 12 × 10.'],
      check: { q: 'B = 15 cm², h = 7 cm. V = ?', ar: 'B = 15 cm² و h = 7 cm. V = ؟', options: [['105 cm³', ''], ['22 cm³', 'unite']] },
      blanks: [
        { text: 'Aire latérale = {0} de la base × hauteur.', answers: [0], code: 'lateral' },
        { text: 'Volume = {0} de la base × hauteur.', answers: [1], code: 'volume' },
        { text: 'Aire d’un triangle = (b × h) {0}.', answers: [2], code: 'triangle' },
      ],
      bank: ['périmètre', 'aire', '÷ 2', '× 2'] },
  ],
  example: {
    intro: 'Un prisme droit a pour base un rectangle de 6 cm × 4 cm et une hauteur de 9 cm. Calculer :', expr: 'aire latérale et volume',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'Périmètre de la base :', options: [['20 cm', ''], ['24 cm', 'lateral']] }, op: 'P', lines: ['P = 2 × (6 + 4) = 20 cm'], why: '' },
        { predict: { q: 'Al = ?', options: [['180 cm²', ''], ['216 cm²', 'volume']] }, op: 'Al', lines: ['Al = 20 × 9 = 180 cm²'], why: '' },
        { lines: ['V = 24 × 9 = 216 cm³'], why: 'B = 24 cm².', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Volume = périmètre de la base × hauteur.', ar: 'الحجم = محيط القاعدة × الارتفاع.', truth: false, code: 'volume', why: 'aire de la base.' },
    { claim: 'P = 15 cm, h = 4 cm : Al = 60 cm².', ar: 'P = 15 cm و h = 4 cm: Al = 60 cm².', truth: true, code: 'lateral', why: '' },
    { claim: 'Base triangle 8 × 5 : B = 40.', ar: 'قاعدة مثلث 8 × 5: B = 40.', truth: false, code: 'triangle', why: '20.' },
  ],
  ensemble: {
    intro: 'Prisme à base triangulaire (côtés 6, 8, 10 ; angle droit entre 6 et 8), hauteur 15.', expr: 'côtés 6, 8, 10 · h = 15',
    steps: [
      { type: 'num', q: 'A. P = …', ans: 24, traps: [[480, 'lateral']], hint: '' },
      { type: 'num', q: 'B. Al = …', ans: 360, traps: [[24, 'lateral']], hint: '24 × 15.' },
      { type: 'num', q: 'C. V = … (B = 24)', ans: 360, traps: [[720, 'triangle']], hint: 'B = (6 × 8) ÷ 2 = 24.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau prisme',
    levels: [
      { label: 'Niveau 1 · Aire latérale', make(R) { const P = R.int(8, 50), h = R.int(2, 20), B = R.int(4, 40); if (P === B) return this.make(R);
        return numQ({ text: `Périmètre de la base ${P} cm, aire de la base ${B} cm², hauteur ${h} cm. Aire latérale ?`, label: 'Al', unit: 'cm²', ans: P * h, traps: [[B * h, 'lateral'], [P + h, 'unite']].filter(t => t[0] !== P * h), hint: `${P} × ${h}.` }); } },
      { label: 'Niveau 2 · Volume', make(R) { const P = R.int(8, 50), h = R.int(2, 20), B = R.int(4, 40); if (P === B) return this.make(R);
        return numQ({ text: `Périmètre de la base ${P} cm, aire de la base ${B} cm², hauteur ${h} cm. Volume ?`, label: 'V', unit: 'cm³', ans: B * h, traps: [[P * h, 'volume'], [B + h, 'unite']].filter(t => t[0] !== B * h), hint: `${B} × ${h}.` }); } },
      { label: 'Niveau 3 · Base triangulaire', make(R) { const b = R.int(2, 14), t = R.int(2, 12), h = R.int(3, 20);
        const v = r2(b * t / 2 * h);
        return numQ({ text: `Base : triangle de base ${b} cm et de hauteur ${t} cm. Hauteur du prisme : ${h} cm. Volume ?`, label: 'V', unit: 'cm³', ans: v, traps: [[b * t * h, 'triangle'], [r2(b * t / 2), 'volume']].filter(x => x[0] !== v), hint: `B = (${b} × ${t}) ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Un bloc de fromage en prisme a une base triangulaire de base 8 cm et de hauteur 6 cm ; il est long de 12 cm. Volume, en cm³ ?',
    ar: 'قطعة جبن على شكل موشور قاعدتها مثلث قاعدته 8 cm وارتفاعه 6 cm؛ وطولها 12 cm. الحجم بـ cm³؟',
    label: 'V', unit: 'cm³', ans: 288, traps: [[576, 'triangle'], [24, 'volume']],
    hint: 'B = 24 cm².',
  },
  check: [
    { type: 'mcq', q: 'Aire latérale d’un prisme droit :', ar: 'المساحة الجانبية لموشور قائم:', options: [['P × h', ''], ['B × h', 'lateral']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Volume d’un prisme droit :', ar: 'حجم موشور قائم:', options: [['B × h', ''], ['P × h', 'volume']] },
  ],
  pass: 4,
  challenge: { text: 'Un prisme a une aire latérale de 168 cm² et une hauteur de 12 cm. Quel est le périmètre de sa base ?', label: 'P', unit: 'cm', ans: 14,
    hint: '168 ÷ 12.' },
  summary: [
    { text: 'Je calcule une aire latérale.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un volume.', from: ['p1', 'c2'] },
    { text: 'J’utilise une base triangulaire.', from: ['p2', 'c3'] },
    { text: 'Je distingue périmètre et aire de base.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
