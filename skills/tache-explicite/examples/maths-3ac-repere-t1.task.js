/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
const P = (n, x, y) => `${n}(${N(x)} ; ${N(y)})`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Repère dans le plan',
    tache: 1, total: 3,
    title: 'Coordonnées d’un vecteur et du milieu',
    titleAr: 'إحداثيات متجهة ومنتصف قطعة',
    objective: 'Calculer les coordonnées du vecteur AB et du milieu du segment [AB].',
    objectiveAr: 'حساب إحداثيات المتجهة AB ومنتصف القطعة [AB].',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'Vecteur AB : ARRIVÉE moins DÉPART, x_B − x_A (pas x_A − x_B).', ar: 'المتجهة AB: الوصول ناقص الانطلاق، x_B − x_A (وليس x_A − x_B).' },
    milieu: { fr: 'Milieu : on ADDITIONNE puis on divise par 2 : (x_A + x_B) ÷ 2.', ar: 'المنتصف: نجمع ثم نقسم على 2: (x_A + x_B) ÷ 2.' },
    melange: { fr: 'On calcule les x avec les x, les y avec les y.', ar: 'نحسب الأفاصيل مع الأفاصيل والأراتيب مع الأراتيب.' },
    signe: { fr: 'Attention aux nombres négatifs : 3 − (−2) = 5.', ar: 'انتبه للأعداد السالبة: 3 − (−2) = 5.' },
  },
  keywords: [
    { fr: 'Repère', ar: 'معلم', def: 'Origine O et deux axes gradués.', ex: '' },
    { fr: 'Abscisse, ordonnée', ar: 'الأفصول، الأرتوب', def: 'A(x ; y).', ex: 'A(2 ; −1)' },
    { fr: 'Vecteur AB', ar: 'المتجهة AB', def: 'Coordonnées (x_B − x_A ; y_B − y_A).', ex: '' },
    { fr: 'Milieu', ar: 'منتصف', def: '((x_A + x_B) ÷ 2 ; (y_A + y_B) ÷ 2).', ex: '' },
    { fr: 'Départ, arrivée', ar: 'الانطلاق، الوصول', def: 'A départ, B arrivée.', ex: '' },
    { fr: 'Nombres relatifs', ar: 'أعداد نسبية', def: 'Coordonnées positives ou négatives.', ex: '' },
  ],
  prepare: [
    { q: '5 − (−3) = ?', ar: '5 − (−3) = ؟', options: [['8', ''], ['2', 'signe']] },
    { q: '(−4 + 10) ÷ 2 = ?', ar: '(−4 + 10) ÷ 2 = ؟', options: [['3', ''], ['7', 'milieu'], ['−7', 'signe']] },
    { q: 'A(1 ; 2), B(4 ; 7). x_B − x_A = ?', ar: 'A(1 ; 2) و B(4 ; 7). x_B − x_A = ؟', options: [['3', ''], ['−3', 'ordre'], ['5', 'melange']] },
  ],
  target: {
    task: 'Calculer les coordonnées d’un vecteur et d’un milieu.',
    ar: 'حساب إحداثيات متجهة ومنتصف.',
    criteria: ['Je lis les coordonnées de A et de B.', 'Vecteur : arrivée − départ.', 'Milieu : somme ÷ 2.'],
    method: ['Écrire A(x_A ; y_A), B(x_B ; y_B).', 'AB(x_B − x_A ; y_B − y_A).', 'I((x_A + x_B) ÷ 2 ; (y_A + y_B) ÷ 2).', 'Vérifier les signes.'],
  },
  retiens: [
    { title: 'Le vecteur', ar: 'المتجهة', lines: ['A(1 ; −2), B(4 ; 3).', 'AB(4 − 1 ; 3 − (−2)) = AB(3 ; 5).', 'BA est l’opposé : BA(−3 ; −5).'],
      check: { q: 'A(2 ; 5), B(−1 ; 7). Abscisse de AB ?', ar: 'A(2 ; 5) و B(−1 ; 7). أفصول AB؟', options: [['−3', ''], ['3', 'ordre'], ['1', 'milieu']] } },
    { title: 'Le milieu', ar: 'المنتصف', lines: ['A(1 ; −2), B(5 ; 4).', 'I((1 + 5) ÷ 2 ; (−2 + 4) ÷ 2) = I(3 ; 1).', 'Somme ÷ 2, pas différence.'],
      check: { q: 'A(−2 ; 6), B(8 ; 0). Abscisse du milieu ?', ar: 'A(−2 ; 6) و B(8 ; 0). أفصول المنتصف؟', options: [['3', ''], ['5', 'milieu'], ['10', 'milieu']] },
      blanks: [
        { text: 'x du vecteur AB = x_B {0} x_A.', answers: [1], code: 'ordre' },
        { text: 'x du milieu = (x_A {0} x_B) ÷ 2.', answers: [0], code: 'milieu' },
        { text: 'On calcule les x avec les {0}.', answers: [2], code: 'melange' },
      ],
      bank: ['+', '−', 'x', 'y'] },
  ],
  example: {
    intro: 'A(−3 ; 4) et B(5 ; −2). Calculer :', expr: 'AB et le milieu I',
    methods: [
      { name: 'Formules', ar: 'الصيغ', steps: [
        { predict: { q: 'Abscisse de AB :', options: [['5 − (−3) = 8', ''], ['−3 − 5 = −8', 'ordre'], ['5 − 3 = 2', 'signe']] }, op: 'x', lines: ['x = 8'], why: 'Arrivée − départ.' },
        { predict: { q: 'Ordonnée de AB :', options: [['−2 − 4 = −6', ''], ['4 − (−2) = 6', 'ordre']] }, op: 'y', lines: ['AB(8 ; −6)'], why: '' },
        { lines: ['I((−3 + 5) ÷ 2 ; (4 − 2) ÷ 2) = I(1 ; 1)'], why: 'Somme ÷ 2.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'A(2 ; 3), B(6 ; 1) : AB(4 ; −2).', ar: 'A(2 ; 3) و B(6 ; 1): AB(4 ; −2).', truth: true, code: 'ordre', why: '6 − 2 et 1 − 3.' },
    { claim: 'A(2 ; 3), B(6 ; 1) : milieu (2 ; −1).', ar: 'A(2 ; 3) و B(6 ; 1): المنتصف (2 ; −1).', truth: false, code: 'milieu', why: '(4 ; 2) : somme ÷ 2.' },
    { claim: 'A(−1 ; 0), B(3 ; 0) : AB(2 ; 0).', ar: 'A(−1 ; 0) و B(3 ; 0): AB(2 ; 0).', truth: false, code: 'signe', why: '3 − (−1) = 4.' },
  ],
  ensemble: {
    intro: 'E(4 ; −1) et F(−2 ; 5).', expr: 'E(4 ; −1) · F(−2 ; 5)',
    steps: [
      { type: 'num', q: 'A. Abscisse de EF = …', ans: -6, traps: [[6, 'ordre'], [2, 'signe']], hint: '−2 − 4.' },
      { type: 'num', q: 'B. Ordonnée de EF = …', ans: 6, traps: [[-6, 'ordre'], [4, 'signe']], hint: '5 − (−1).' },
      { type: 'num', q: 'C. Ordonnée du milieu = …', ans: 2, traps: [[3, 'milieu'], [4, 'milieu']], hint: '(−1 + 5) ÷ 2.' },
    ],
  },
  practice: {
    prompt: 'Calcule la coordonnée demandée.', newLabel: 'Nouveaux points',
    levels: [
      { label: 'Niveau 1 · Abscisse de AB', make(R) { const a = R.int(-8, 8), b = R.int(-8, 8), c = R.int(-8, 8), d = R.int(-8, 8); if (a === c || b === d || c - a === a - c) return this.make(R);
        return numQ({ text: `${P('A', a, b)} et ${P('B', c, d)}. Abscisse du vecteur AB ?`, label: 'x', ans: c - a, traps: [[a - c, 'ordre'], [d - b, 'melange'], [r2((a + c) / 2), 'milieu']].filter(t => t[0] !== c - a), hint: `${N(c)} − ${a < 0 ? '(' + N(a) + ')' : N(a)}.` }); } },
      { label: 'Niveau 2 · Ordonnée de AB', make(R) { const a = R.int(-8, 8), b = R.int(-8, 8), c = R.int(-8, 8), d = R.int(-8, 8); if (b === d || a === c) return this.make(R);
        return numQ({ text: `${P('A', a, b)} et ${P('B', c, d)}. Ordonnée du vecteur AB ?`, label: 'y', ans: d - b, traps: [[b - d, 'ordre'], [c - a, 'melange'], [d + b, 'signe']].filter(t => t[0] !== d - b), hint: `${N(d)} − ${b < 0 ? '(' + N(b) + ')' : N(b)}.` }); } },
      { label: 'Niveau 3 · Milieu', make(R) { const a = R.int(-9, 9), b = R.int(-9, 9), c = R.int(-9, 9), d = R.int(-9, 9); if (a === c) return this.make(R);
        const x = r2((a + c) / 2);
        return numQ({ text: `${P('A', a, b)} et ${P('B', c, d)}. Abscisse du milieu de [AB] ?`, label: 'x', ans: x, traps: [[r2((c - a) / 2), 'milieu'], [a + c, 'milieu'], [r2((b + d) / 2), 'melange']].filter(t => t[0] !== x), hint: `(${N(a)} + ${N(c)}) ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Sur un plan, l’école est en E(−3 ; 2) et la mosquée en M(5 ; 6) (en hectomètres). Un arrêt de bus est au milieu. Abscisse de l’arrêt ?',
    ar: 'على تصميم، المدرسة في E(−3 ; 2) والمسجد في M(5 ; 6) (بالهكتومتر). محطة الحافلة في المنتصف. أفصول المحطة؟',
    label: 'x', ans: 1, traps: [[4, 'milieu'], [2, 'milieu']],
    hint: '(−3 + 5) ÷ 2.',
  },
  check: [
    { type: 'mcq', q: 'A(1 ; 1), B(3 ; 5). Vecteur AB :', ar: 'A(1 ; 1) و B(3 ; 5). المتجهة AB:', options: [['(2 ; 4)', ''], ['(−2 ; −4)', 'ordre'], ['(2 ; 3)', 'milieu']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'A(0 ; 4), B(6 ; 0). Milieu :', ar: 'A(0 ; 4) و B(6 ; 0). المنتصف:', options: [['(3 ; 2)', ''], ['(6 ; −4)', 'milieu'], ['(2 ; 3)', 'melange']] },
  ],
  pass: 4,
  challenge: { text: 'I(2 ; 1) est le milieu de [AB] avec A(−1 ; 4). Abscisse de B ?', label: 'x_B', ans: 5,
    hint: '(−1 + x_B) ÷ 2 = 2.' },
  summary: [
    { text: 'Je calcule l’abscisse d’un vecteur.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’ordonnée d’un vecteur.', from: ['p1', 'c2'] },
    { text: 'Je calcule un milieu.', from: ['p2', 'c3'] },
    { text: 'Je ne mélange pas x et y.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
