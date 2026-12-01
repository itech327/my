/* TASK:BEGIN · the only block that changes from one task to another */
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
const P = (n, x, y) => `${n}(${N(x)} ; ${N(y)})`;
const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [0, 7, 7], [9, 0, 9]];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Repère dans le plan',
    tache: 2, total: 3,
    title: 'La distance entre deux points',
    titleAr: 'المسافة بين نقطتين',
    objective: 'Calculer AB = √((x_B − x_A)² + (y_B − y_A)²) dans un repère orthonormé.',
    objectiveAr: 'حساب AB = √((x_B − x_A)² + (y_B − y_A)²) في معلم متعامد ممنظم.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    carre: { fr: 'On met chaque DIFFÉRENCE au carré, puis on additionne : (Δx)² + (Δy)².', ar: 'نرفع كل فرق إلى المربع ثم نجمع: (Δx)² + (Δy)².' },
    racine: { fr: 'Tu as AB² ; il reste la racine carrée.', ar: 'لديك AB²؛ بقي الجذر المربع.' },
    somme: { fr: 'AB n’est pas Δx + Δy : c’est Pythagore.', ar: 'AB ليس Δx + Δy: إنها مبرهنة فيثاغورس.' },
    signe: { fr: 'Un carré est toujours positif : (−3)² = 9.', ar: 'المربع دائمًا موجب: (−3)² = 9.' },
  },
  keywords: [
    { fr: 'Repère orthonormé', ar: 'معلم متعامد ممنظم', def: 'Axes perpendiculaires, même unité.', ex: '' },
    { fr: 'Distance AB', ar: 'المسافة AB', def: 'Longueur du segment [AB].', ex: '' },
    { fr: 'Δx, Δy', ar: 'Δx، Δy', def: 'x_B − x_A et y_B − y_A.', ex: '' },
    { fr: 'Formule', ar: 'الصيغة', def: 'AB = √(Δx² + Δy²).', ex: '√(9 + 16) = 5' },
    { fr: 'Pythagore', ar: 'فيثاغورس', def: 'La formule vient du triangle rectangle.', ex: '' },
    { fr: 'Valeur exacte', ar: 'قيمة مضبوطة', def: 'AB = √n si n n’est pas un carré parfait.', ex: '√20' },
  ],
  prepare: [
    { q: '(−4)² = ?', ar: '(−4)² = ؟', options: [['16', ''], ['−16', 'signe'], ['−8', 'signe']] },
    { q: '√(36 + 64) = ?', ar: '√(36 + 64) = ؟', options: [['10', ''], ['14', 'somme'], ['100', 'racine']] },
    { q: '7 − (−2) = ?', ar: '7 − (−2) = ؟', options: [['9', ''], ['5', 'signe']] },
  ],
  target: {
    task: 'Calculer la distance entre deux points.',
    ar: 'حساب المسافة بين نقطتين.',
    criteria: ['Je calcule Δx et Δy.', 'Je les mets au carré et j’additionne.', 'Je prends la racine carrée.'],
    method: ['Δx = x_B − x_A, Δy = y_B − y_A.', 'AB² = Δx² + Δy².', 'AB = √(AB²).', 'Valeur exacte ou arrondie.'],
  },
  retiens: [
    { title: 'La formule', ar: 'الصيغة', lines: ['A(1 ; 2), B(4 ; 6).', 'Δx = 3, Δy = 4 ; AB² = 9 + 16 = 25.', 'AB = 5.'],
      check: { q: 'A(0 ; 0), B(6 ; 8). AB = ?', ar: 'A(0 ; 0) و B(6 ; 8). AB = ؟', options: [['10', ''], ['14', 'somme'], ['100', 'racine']] } },
    { title: 'Avec des négatifs', ar: 'مع الأعداد السالبة', lines: ['A(−2 ; 1), B(3 ; −11).', 'Δx = 5, Δy = −12 ; AB² = 25 + 144 = 169.', 'AB = 13.'],
      check: { q: 'Δx = −5, Δy = 12. AB² = ?', ar: 'Δx = −5 و Δy = 12. AB² = ؟', options: [['169', ''], ['119', 'signe'], ['7', 'somme']] },
      blanks: [
        { text: 'AB² = Δx² {0} Δy².', answers: [0], code: 'carre' },
        { text: 'Pour avoir AB, je prends la {0} de AB².', answers: [2], code: 'racine' },
        { text: 'Un carré est toujours {0}.', answers: [4], code: 'signe' },
      ],
      bank: ['+', '−', 'racine carrée', 'moitié', 'positif', 'négatif'] },
  ],
  example: {
    intro: 'C(−1 ; 3) et D(5 ; −5). Calculer :', expr: 'CD',
    methods: [
      { name: 'Formule', ar: 'الصيغة', steps: [
        { predict: { q: 'Δx et Δy :', options: [['6 et −8', ''], ['4 et −2', 'signe']] }, op: 'Δ', lines: ['Δx = 6, Δy = −8'], why: '5 − (−1) ; −5 − 3.' },
        { predict: { q: 'CD² = ?', options: [['100', ''], ['−28', 'signe'], ['−2', 'somme']] }, op: 'carrés', lines: ['CD² = 36 + 64 = 100'], why: '' },
        { lines: ['CD = 10'], why: '√100.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'A(0 ; 0), B(3 ; 4) : AB = 7.', ar: 'A(0 ; 0) و B(3 ; 4): AB = 7.', truth: false, code: 'somme', why: '√25 = 5.' },
    { claim: 'Δx = −6, Δy = 8 : AB = 10.', ar: 'Δx = −6 و Δy = 8: AB = 10.', truth: true, code: 'signe', why: '36 + 64 = 100.' },
    { claim: 'AB² = 20, donc AB = 10.', ar: 'AB² = 20 إذن AB = 10.', truth: false, code: 'racine', why: 'AB = √20.' },
  ],
  ensemble: {
    intro: 'M(2 ; −3) et N(7 ; 9).', expr: 'M(2 ; −3) · N(7 ; 9)',
    steps: [
      { type: 'num', q: 'A. Δy = …', ans: 12, traps: [[6, 'signe']], hint: '9 − (−3).' },
      { type: 'num', q: 'B. MN² = …', ans: 169, traps: [[17, 'somme'], [119, 'signe']], hint: '25 + 144.' },
      { type: 'num', q: 'C. MN = …', ans: 13, traps: [[169, 'racine'], [17, 'somme']], hint: '√169.' },
    ],
  },
  practice: {
    prompt: 'Le repère est orthonormé. Calcule.', newLabel: 'Nouveaux points',
    levels: [
      { label: 'Niveau 1 · AB² à partir de Δx et Δy', make(R) { const dx = R.int(-9, 9), dy = R.int(-9, 9); if (!dx || !dy) return this.make(R);
        const v = dx * dx + dy * dy;
        return numQ({ text: `Δx = ${N(dx)} et Δy = ${N(dy)}. Calcule AB².`, label: 'AB²', ans: v, traps: [[dx + dy, 'somme'], [dx * dx - dy * dy, 'signe'], [(dx + dy) ** 2, 'carre']].filter(t => t[0] !== v), hint: `${N(dx)}² + ${N(dy)}².` }); } },
      { label: 'Niveau 2 · Distance entière', make(R) { const [p, q, d] = R.pick(TRIP), sx = R.pick([1, -1]), sy = R.pick([1, -1]), a = R.int(-6, 6), b = R.int(-6, 6);
        return numQ({ text: `${P('A', a, b)} et ${P('B', a + sx * p, b + sy * q)}. Calcule AB.`, label: 'AB', ans: d, traps: [[p + q, 'somme'], [d * d, 'racine']].filter(t => t[0] !== d), hint: `Δx = ${N(sx * p)}, Δy = ${N(sy * q)}.` }); } },
      { label: 'Niveau 3 · Valeur exacte AB = √n', make(R) { const a = R.int(-6, 6), b = R.int(-6, 6), dx = R.int(1, 7), dy = R.int(1, 7), v = dx * dx + dy * dy;
        if (Number.isInteger(Math.sqrt(v))) return this.make(R);
        return numQ({ text: `${P('A', a, b)} et ${P('B', a - dx, b + dy)}. AB = √n : donne n.`, label: 'n', ans: v, traps: [[dx + dy, 'somme'], [(dx + dy) ** 2, 'carre'], [Math.abs(dx * dx - dy * dy), 'signe']].filter(t => t[0] !== v), hint: `Δx = ${N(-dx)}, Δy = ${dy}.` }); } },
    ],
  },
  life: {
    q: 'Sur une carte quadrillée (unité : 1 km), la maison est en (1 ; 2) et le souk en (7 ; 10). Distance à vol d’oiseau, en km ?',
    ar: 'على خريطة مربعات (الوحدة 1 km)، المنزل في (1 ; 2) والسوق في (7 ; 10). المسافة في خط مستقيم بالكيلومتر؟',
    label: 'Distance', unit: 'km', ans: 10, traps: [[14, 'somme'], [100, 'racine']],
    hint: 'Δx = 6, Δy = 8.',
  },
  check: [
    { type: 'mcq', q: 'AB² = Δx² + Δy² vient de…', ar: 'AB² = Δx² + Δy² مصدرها…', options: [['Pythagore', ''], ['Thalès', 'carre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'A(2 ; 5) et B(2 ; −1). AB = ?', ar: 'A(2 ; 5) و B(2 ; −1). AB = ؟', options: [['6', ''], ['4', 'signe'], ['36', 'racine']] },
  ],
  pass: 4,
  challenge: { text: 'A(1 ; 1), B(4 ; 5), C(8 ; 2). Calcule AB² + BC², puis compare à AC². Donne AC².', label: 'AC²', ans: 50,
    hint: 'AB² = 25, BC² = 25, AC² = 49 + 1 : le triangle est rectangle en B.' },
  summary: [
    { text: 'Je calcule AB².', from: ['p0', 'ret0'] },
    { text: 'Je calcule une distance.', from: ['p1', 'c2'] },
    { text: 'J’écris une valeur exacte.', from: ['p2', 'c3'] },
    { text: 'Je relie la formule à Pythagore.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
