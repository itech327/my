/* TASK:BEGIN · the only block that changes from one task to another */
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
const P = (n, x, y) => `${n}(${N(x)} ; ${N(y)})`;
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Repère dans le plan',
    tache: 3, total: 3,
    title: 'Coordonnées du milieu',
    titleAr: 'إحداثيتا المنتصف',
    objective: 'Calculer les coordonnées du milieu d’un segment, et retrouver une extrémité.',
    objectiveAr: 'حساب إحداثيتي منتصف قطعة وإيجاد أحد طرفيها.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    somme: { fr: 'Milieu : on ADDITIONNE les abscisses puis on divise par 2.', ar: 'المنتصف: نجمع الأفاصيل ثم نقسم على 2.' },
    melange: { fr: 'Les x avec les x, les y avec les y.', ar: 'الأفاصيل مع الأفاصيل والأراتيب مع الأراتيب.' },
    oubli: { fr: 'N’oublie pas de diviser par 2.', ar: 'لا تنس القسمة على 2.' },
    extremite: { fr: 'Pour trouver B quand on connaît A et le milieu I : x_B = 2 × x_I − x_A.', ar: 'لإيجاد B إذا علمنا A والمنتصف I: x_B = 2 × x_I − x_A.' },
  },
  keywords: [
    { fr: 'Milieu', ar: 'المنتصف', def: 'Point à égale distance des extrémités.', ex: '' },
    { fr: 'Formule', ar: 'الصيغة', def: 'x_I = (x_A + x_B) ÷ 2.', ex: '' },
    { fr: 'Ordonnée du milieu', ar: 'أرتوب المنتصف', def: '(y_A + y_B) ÷ 2.', ex: '' },
    { fr: 'Extrémité', ar: 'طرف', def: 'A ou B.', ex: '' },
    { fr: 'Moyenne', ar: 'المعدل', def: 'Le milieu est la moyenne des coordonnées.', ex: '' },
    { fr: 'Parallélogramme', ar: 'متوازي الأضلاع', def: 'Diagonales de même milieu.', ex: '' },
  ],
  prepare: [
    { q: '(−4 + 10) ÷ 2 = ?', ar: '(−4 + 10) ÷ 2 = ؟', options: [['3', ''], ['7', 'somme'], ['6', 'oubli']] },
    { q: '2 × 3 − 7 = ?', ar: '2 × 3 − 7 = ؟', options: [['−1', ''], ['13', 'extremite']] },
    { q: 'A(1 ; 8), B(5 ; 2). On additionne 1 avec…', ar: 'A(1 ; 8) و B(5 ; 2). نجمع 1 مع…', options: [['5', ''], ['8', 'melange']] },
  ],
  target: {
    task: 'Calculer les coordonnées d’un milieu ou d’une extrémité.',
    ar: 'حساب إحداثيتي منتصف أو طرف.',
    criteria: ['J’additionne les x entre eux, les y entre eux.', 'Je divise par 2.', 'Pour une extrémité : 2 × milieu − autre extrémité.'],
    method: ['x_I = (x_A + x_B) ÷ 2.', 'y_I = (y_A + y_B) ÷ 2.', 'x_B = 2x_I − x_A.', 'Vérifier.'],
  },
  retiens: [
    { title: 'Le milieu', ar: 'المنتصف', lines: ['A(2 ; −3), B(6 ; 5).', 'x_I = (2 + 6) ÷ 2 = 4 ; y_I = (−3 + 5) ÷ 2 = 1.', 'I(4 ; 1).'],
      check: { q: 'A(−2 ; 0), B(8 ; 6). Milieu ?', ar: 'A(−2 ; 0) و B(8 ; 6). المنتصف؟', options: [['(3 ; 3)', ''], ['(6 ; 6)', 'oubli'], ['(5 ; 3)', 'somme']] } },
    { title: 'Une extrémité', ar: 'طرف', lines: ['I(3 ; 1) milieu de [AB], A(1 ; 4).', 'x_B = 2 × 3 − 1 = 5 ; y_B = 2 × 1 − 4 = −2.', 'B(5 ; −2).'],
      check: { q: 'I(0 ; 2), A(−3 ; 1). x_B = ?', ar: 'I(0 ; 2) و A(−3 ; 1). x_B = ؟', options: [['3', ''], ['−1,5', 'extremite']] },
      blanks: [
        { text: 'x_I = (x_A {0} x_B) ÷ 2.', answers: [0], code: 'somme' },
        { text: 'Puis je divise par {0}.', answers: [2], code: 'oubli' },
        { text: 'x_B = 2 × x_I {0} x_A.', answers: [1], code: 'extremite' },
      ],
      bank: ['+', '−', '2', '4'] },
  ],
  example: {
    intro: 'A(−5 ; 4) et B(3 ; −2). Calculer :', expr: 'le milieu I',
    methods: [
      { name: 'Formule', ar: 'الصيغة', steps: [
        { predict: { q: 'x_I = ?', options: [['−1', ''], ['−4', 'somme'], ['−2', 'oubli']] }, op: 'x', lines: ['x_I = (−5 + 3) ÷ 2 = −1'], why: '' },
        { predict: { q: 'y_I = ?', options: [['1', ''], ['3', 'somme']] }, op: 'y', lines: ['y_I = (4 − 2) ÷ 2 = 1'], why: '' },
        { lines: ['I(−1 ; 1)'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'A(2 ; 4), B(6 ; 8) : milieu (8 ; 12).', ar: 'A(2 ; 4) و B(6 ; 8): المنتصف (8 ; 12).', truth: false, code: 'oubli', why: '(4 ; 6).' },
    { claim: 'A(−1 ; 3), B(5 ; 3) : milieu (2 ; 3).', ar: 'A(−1 ; 3) و B(5 ; 3): المنتصف (2 ; 3).', truth: true, code: 'somme', why: '' },
    { claim: 'A(2 ; 4), B(6 ; 8) : milieu (3 ; 7).', ar: 'A(2 ; 4) و B(6 ; 8): المنتصف (3 ; 7).', truth: false, code: 'melange', why: '(4 ; 6).' },
  ],
  ensemble: {
    intro: 'C(7 ; −1) et D(−3 ; 9).', expr: 'C(7 ; −1) · D(−3 ; 9)',
    steps: [
      { type: 'num', q: 'A. x du milieu = …', ans: 2, traps: [[4, 'oubli'], [5, 'somme']], hint: '(7 − 3) ÷ 2.' },
      { type: 'num', q: 'B. y du milieu = …', ans: 4, traps: [[8, 'oubli'], [-5, 'somme']], hint: '(−1 + 9) ÷ 2.' },
      { type: 'num', q: 'C. E est le symétrique de C par rapport à D. x_E = …', ans: -13, traps: [[2, 'extremite']], hint: 'D milieu de [CE] : 2 × (−3) − 7.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveaux points',
    levels: [
      { label: 'Niveau 1 · Abscisse du milieu', make(R) { const a = R.int(-9, 9), b = R.int(-9, 9), c = R.int(-9, 9), d = R.int(-9, 9); if (a === c || a + c === 0) return this.make(R);
        const ans = r2((a + c) / 2);
        return numQ({ text: `${P('A', a, b)} et ${P('B', c, d)}. Abscisse du milieu de [AB] ?`, label: 'x', ans, traps: [[a + c, 'oubli'], [r2((c - a) / 2), 'somme'], [r2((b + d) / 2), 'melange']].filter((t, i, A) => t[0] !== ans && A.findIndex(u => u[0] === t[0]) === i), hint: `(${N(a)} + ${N(c)}) ÷ 2.` }); } },
      { label: 'Niveau 2 · Ordonnée du milieu', make(R) { const a = R.int(-9, 9), b = R.int(-9, 9), c = R.int(-9, 9), d = R.int(-9, 9); if (b === d || b + d === 0) return this.make(R);
        const ans = r2((b + d) / 2);
        return numQ({ text: `${P('A', a, b)} et ${P('B', c, d)}. Ordonnée du milieu de [AB] ?`, label: 'y', ans, traps: [[b + d, 'oubli'], [r2((d - b) / 2), 'somme'], [r2((a + c) / 2), 'melange']].filter((t, i, A) => t[0] !== ans && A.findIndex(u => u[0] === t[0]) === i), hint: `(${N(b)} + ${N(d)}) ÷ 2.` }); } },
      { label: 'Niveau 3 · Retrouver une extrémité', make(R) { const a = R.int(-8, 8), i = R.int(-8, 8); if (a === i) return this.make(R);
        const ans = 2 * i - a;
        return numQ({ text: `I est le milieu de [AB]. x_A = ${N(a)} et x_I = ${N(i)}. Calcule x_B.`, label: 'x_B', ans, traps: [[r2((a + i) / 2), 'extremite'], [i - a, 'extremite'], [2 * i + a, 'somme']].filter((t, k, A) => t[0] !== ans && A.findIndex(u => u[0] === t[0]) === k), hint: `2 × ${N(i)} − ${a < 0 ? '(' + N(a) + ')' : N(a)}.` }); } },
    ],
  },
  life: {
    q: 'Deux villages sont en A(−6 ; 2) et B(10 ; 8) (en km). On construit un puits à mi-chemin. Abscisse du puits ?',
    ar: 'قريتان في A(−6 ; 2) و B(10 ; 8) (بالكيلومتر). نبني بئرًا في منتصف الطريق. أفصول البئر؟',
    label: 'x', ans: 2, traps: [[4, 'oubli'], [8, 'somme'], [5, 'melange']],
    hint: '(−6 + 10) ÷ 2.',
  },
  check: [
    { type: 'mcq', q: 'Milieu de A(0 ; 0) et B(4 ; 6) :', ar: 'منتصف A(0 ; 0) و B(4 ; 6):', options: [['(2 ; 3)', ''], ['(4 ; 6)', 'oubli'], ['(3 ; 2)', 'melange']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'ABCD parallélogramme : [AC] et [BD] ont…', ar: 'ABCD متوازي أضلاع: [AC] و [BD] لهما…', options: [['le même milieu', ''], ['la même longueur toujours', 'somme']] },
  ],
  pass: 4,
  challenge: { text: 'ABCD parallélogramme, A(1 ; 2), B(5 ; 3), C(6 ; 7). Abscisse de D ?', label: 'x_D', ans: 2,
    hint: 'Milieu de [AC] : (3,5 ; 4,5) = milieu de [BD].' },
  summary: [
    { text: 'Je calcule l’abscisse du milieu.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’ordonnée du milieu.', from: ['p1', 'c2'] },
    { text: 'Je retrouve une extrémité.', from: ['p2', 'c3'] },
    { text: 'Je divise par 2.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
