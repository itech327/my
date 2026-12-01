/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les quadrilatères particuliers',
    tache: 3, total: 3,
    title: 'Aires des quadrilatères',
    titleAr: 'مساحات الرباعيات',
    objective: 'Calculer l’aire d’un rectangle, d’un parallélogramme et d’un losange.',
    objectiveAr: 'حساب مساحة المستطيل ومتوازي الأضلاع والمعين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    hauteur: { fr: 'Aire du parallélogramme = base × HAUTEUR, pas base × côté oblique.', ar: 'مساحة متوازي الأضلاع = القاعدة × الارتفاع وليس القاعدة × الضلع المائل.' },
    moitie: { fr: 'Aire du losange = (D × d) ÷ 2 : n’oublie pas de diviser par 2.', ar: 'مساحة المعين = (D × d) ÷ 2: لا تنس القسمة على 2.' },
    perim: { fr: 'L’aire n’est pas le périmètre : on multiplie, on n’additionne pas.', ar: 'المساحة ليست المحيط: نضرب ولا نجمع.' },
    unite: { fr: 'Une aire s’exprime en unités carrées : cm², m².', ar: 'المساحة تعبر عنها بوحدات مربعة: cm² و m².' },
  },
  keywords: [
    { fr: 'Aire', ar: 'مساحة', def: 'La surface intérieure, en cm² ou m².', ex: '12 cm²' },
    { fr: 'Rectangle', ar: 'مستطيل', def: 'A = L × l.', ex: '6 × 4 = 24' },
    { fr: 'Parallélogramme', ar: 'متوازي الأضلاع', def: 'A = base × hauteur.', ex: '8 × 3 = 24' },
    { fr: 'Hauteur', ar: 'الارتفاع', def: 'Distance perpendiculaire à la base.', ex: '' },
    { fr: 'Losange', ar: 'معين', def: 'A = (D × d) ÷ 2.', ex: '(10 × 6) ÷ 2 = 30' },
    { fr: 'cm²', ar: 'cm²', def: 'Unité d’aire.', ex: '' },
  ],
  prepare: [
    { q: '7 × 6 = ?', ar: '7 × 6 = ؟', options: [['42', ''], ['13', 'perim']] },
    { q: '(12 × 5) ÷ 2 = ?', ar: '(12 × 5) ÷ 2 = ؟', options: [['30', ''], ['60', 'moitie']] },
    { q: 'L’aire se mesure en…', ar: 'تقاس المساحة بـ…', options: [['cm²', ''], ['cm', 'unite']] },
  ],
  target: {
    task: 'Calculer l’aire d’un quadrilatère particulier.',
    ar: 'حساب مساحة رباعي خاص.',
    criteria: ['Je choisis la bonne formule.', 'Je prends la hauteur (pas le côté oblique).', 'J’écris l’unité au carré.'],
    method: ['Rectangle : L × l.', 'Parallélogramme : base × hauteur.', 'Losange : (D × d) ÷ 2.', 'Unité : cm² ou m².'],
  },
  retiens: [
    { title: 'Parallélogramme', ar: 'متوازي الأضلاع', lines: ['Base 9 cm, côté oblique 5 cm, hauteur 4 cm.', 'A = 9 × 4 = 36 cm².', 'Le côté oblique ne sert pas pour l’aire.'],
      check: { q: 'Base 10, hauteur 3, côté oblique 4. Aire ?', ar: 'القاعدة 10 والارتفاع 3 والضلع المائل 4. المساحة؟', options: [['30', ''], ['40', 'hauteur'], ['26', 'perim']] } },
    { title: 'Losange', ar: 'المعين', lines: ['Diagonales 8 cm et 5 cm.', 'A = (8 × 5) ÷ 2 = 20 cm².', 'C’est la moitié du rectangle 8 × 5.'],
      check: { q: 'Losange de diagonales 14 et 6. Aire ?', ar: 'معين قطراه 14 و 6. المساحة؟', options: [['42', ''], ['84', 'moitie'], ['20', 'perim']] },
      blanks: [
        { text: 'Aire du parallélogramme = base × {0}.', answers: [0], code: 'hauteur' },
        { text: 'Aire du losange = (D × d) {0}.', answers: [2], code: 'moitie' },
        { text: 'Une aire s’écrit en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['hauteur', 'côté', '÷ 2', '× 2', 'cm²', 'cm'] },
  ],
  example: {
    intro: 'Un parallélogramme a une base de 7,5 cm, un côté oblique de 5 cm et une hauteur de 4 cm. Calculer :', expr: 'son aire',
    methods: [
      { name: 'Formule', ar: 'الصيغة', steps: [
        { predict: { q: 'On calcule…', options: [['7,5 × 4', ''], ['7,5 × 5', 'hauteur'], ['7,5 + 4', 'perim']] }, op: 'formule', lines: ['A = base × hauteur = 7,5 × 4'], why: 'La hauteur est perpendiculaire à la base.' },
        { op: 'calcul', lines: ['A = 30'], why: '' },
        { lines: ['A = 30 cm²'], why: 'Unité au carré.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Rectangle 5 × 3 : aire 16.', ar: 'مستطيل 5 × 3: المساحة 16.', truth: false, code: 'perim', why: '16 est le périmètre ; aire 15.' },
    { claim: 'Losange de diagonales 10 et 4 : aire 20.', ar: 'معين قطراه 10 و 4: المساحة 20.', truth: true, code: 'moitie', why: '40 ÷ 2.' },
    { claim: 'Aire du parallélogramme = base × côté oblique.', ar: 'مساحة متوازي الأضلاع = القاعدة × الضلع المائل.', truth: false, code: 'hauteur', why: 'base × hauteur.' },
  ],
  ensemble: {
    intro: 'Un jardin en losange a des diagonales de 18 m et 11 m.', expr: 'D = 18 · d = 11',
    steps: [
      { type: 'num', q: 'A. D × d = …', ans: 198, traps: [[29, 'perim']], hint: '18 × 11.' },
      { type: 'num', q: 'B. Aire = …', ans: 99, traps: [[198, 'moitie']], hint: '198 ÷ 2.' },
      { type: 'mcq', q: 'C. Unité :', options: [['m²', ''], ['m', 'unite']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’aire.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Rectangle', make(R) { const L = R.int(3, 20), l = R.int(2, 15); if (L === l) return this.make(R);
        return numQ({ text: `Rectangle de longueur ${L} cm et de largeur ${l} cm.`, label: 'Aire', unit: 'cm²', ans: L * l, traps: [[2 * (L + l), 'perim'], [L + l, 'perim']].filter(t => t[0] !== L * l), hint: `${L} × ${l}.` }); } },
      { label: 'Niveau 2 · Parallélogramme', make(R) { const b = R.int(4, 20), h = R.int(2, 12), c = h + R.int(1, 5);
        return numQ({ text: `Parallélogramme : base ${b} cm, côté oblique ${c} cm, hauteur ${h} cm.`, label: 'Aire', unit: 'cm²', ans: b * h, traps: [[b * c, 'hauteur'], [(b * h) / 2, 'moitie'], [2 * (b + c), 'perim']].filter(t => t[0] !== b * h), hint: `${b} × ${h}.` }); } },
      { label: 'Niveau 3 · Losange', make(R) { const D = R.int(4, 20), d = R.int(2, 16); if (D === d) return this.make(R);
        return numQ({ text: `Losange de diagonales ${D} cm et ${d} cm.`, label: 'Aire', unit: 'cm²', ans: r2(D * d / 2), traps: [[D * d, 'moitie'], [D + d, 'perim']].filter(t => t[0] !== r2(D * d / 2)), hint: `(${D} × ${d}) ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Un champ en forme de parallélogramme a une base de 120 m et une hauteur de 45 m. Quelle est son aire, en m² ?',
    ar: 'حقل على شكل متوازي أضلاع قاعدته 120 m وارتفاعه 45 m. ما مساحته بالمتر المربع؟',
    label: 'Aire', unit: 'm²', ans: 5400, traps: [[2700, 'moitie'], [330, 'perim']],
    hint: '120 × 45.',
  },
  check: [
    { type: 'mcq', q: 'Aire d’un losange :', ar: 'مساحة المعين:', options: [['(D × d) ÷ 2', ''], ['D × d', 'moitie'], ['4 × côté', 'perim']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour l’aire d’un parallélogramme, j’ai besoin de…', ar: 'لحساب مساحة متوازي الأضلاع أحتاج إلى…', options: [['la base et la hauteur', ''], ['les deux côtés', 'hauteur']] },
  ],
  pass: 4,
  challenge: { text: 'Un parallélogramme a une aire de 54 cm² et une base de 12 cm. Calcule sa hauteur.', label: 'Hauteur', unit: 'cm', ans: 4.5,
    hint: '54 ÷ 12.' },
  summary: [
    { text: 'Je calcule l’aire d’un rectangle.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’aire d’un parallélogramme.', from: ['p1', 'c2'] },
    { text: 'Je calcule l’aire d’un losange.', from: ['p2', 'c3'] },
    { text: 'Je choisis la bonne formule.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
