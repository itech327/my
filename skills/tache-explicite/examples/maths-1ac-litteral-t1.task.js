/* TASK:BEGIN · the only block that changes from one task to another */
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const ax = a => a === 1 ? 'x' : a + 'x';
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul littéral',
    tache: 1, total: 3,
    title: 'Calculer la valeur d’une expression littérale',
    titleAr: 'حساب قيمة تعبير حرفي',
    objective: 'Remplacer la lettre par un nombre et calculer, en respectant les priorités.',
    objectiveAr: 'تعويض الحرف بعدد والحساب مع احترام الأسبقية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    juxta: { fr: '3x veut dire 3 × x. Pour x = 4, 3x = 12, pas 34.', ar: '3x تعني 3 × x. من أجل x = 4 يكون 3x = 12 وليس 34.' },
    priorite: { fr: 'La multiplication passe avant l’addition : 2 + 3x pour x = 5 donne 2 + 15 = 17, pas 25.', ar: 'الضرب قبل الجمع: 2 + 3x من أجل x = 5 يعطي 2 + 15 = 17 وليس 25.' },
    carre: { fr: 'x² = x × x : pour x = 3, x² = 9, pas 6.', ar: 'x² = x × x: من أجل x = 3 يكون x² = 9 وليس 6.' },
    oubli: { fr: 'Remplace la lettre PARTOUT où elle apparaît.', ar: 'عوّض الحرف في كل مكان يظهر فيه.' },
    paren: { fr: 'Les parenthèses d’abord : 2(x + 3) pour x = 4 donne 2 × 7 = 14.', ar: 'الأقواس أولًا: 2(x + 3) من أجل x = 4 يعطي 2 × 7 = 14.' },
  },
  keywords: [
    { fr: 'Expression littérale', ar: 'تعبير حرفي', def: 'Un calcul avec une ou des lettres.', ex: '3x + 2' },
    { fr: 'Lettre', ar: 'حرف', def: 'Elle remplace un nombre qu’on peut changer.', ex: 'x, a, n' },
    { fr: 'Remplacer', ar: 'تعويض', def: 'Mettre un nombre à la place de la lettre.', ex: 'x = 4 : 3 × 4 + 2' },
    { fr: 'Signe × caché', ar: 'علامة × المخفية', def: '3x = 3 × x ; 2(x + 1) = 2 × (x + 1).', ex: '5a = 5 × a' },
    { fr: 'x²', ar: 'x²', def: 'x × x.', ex: 'pour x = 6 : 36' },
    { fr: 'Formule', ar: 'صيغة', def: 'Une expression qui calcule une grandeur.', ex: 'P = 4c' },
  ],
  prepare: [
    { q: '2 + 3 × 5 = ?', ar: '2 + 3 × 5 = ؟', options: [['17', ''], ['25', 'priorite']] },
    { q: '7 × 7 = ?', ar: '7 × 7 = ؟', options: [['49', ''], ['14', 'carre']] },
    { q: '4 × (2 + 6) = ?', ar: '4 × (2 + 6) = ؟', options: [['32', ''], ['14', 'paren']] },
  ],
  target: {
    task: 'Calculer une expression littérale pour une valeur donnée de la lettre.',
    ar: 'حساب تعبير حرفي من أجل قيمة معطاة للحرف.',
    criteria: ['J’écris les signes × cachés.', 'Je remplace la lettre partout.', 'Je calcule en respectant les priorités.'],
    method: ['Réécrire avec les signes ×.', 'Remplacer x par sa valeur, entre parenthèses si besoin.', 'Calculer : parenthèses, puissances, ×, puis +.', 'Écrire le résultat.'],
  },
  retiens: [
    { title: 'Les signes cachés', ar: 'العلامات المخفية', lines: ['3x = 3 × x ; ab = a × b ; 2(x + 1) = 2 × (x + 1).', 'Pour x = 4 : 3x + 2 = 3 × 4 + 2 = 14.', 'x² = x × x.'],
      check: { q: 'Pour x = 6, 5x = ?', ar: 'من أجل x = 6، 5x = ؟', options: [['30', ''], ['56', 'juxta'], ['11', 'priorite']] } },
    { title: 'Les priorités', ar: 'الأسبقية', lines: ['Pour x = 3 : 10 − 2x = 10 − 6 = 4.', 'x² + 1 = 9 + 1 = 10.', '4(x − 1) = 4 × 2 = 8.'],
      check: { q: 'Pour x = 5, 1 + 2x² = ?', ar: 'من أجل x = 5، 1 + 2x² = ؟', options: [['51', ''], ['101', 'priorite'], ['21', 'carre']] },
      blanks: [
        { text: '7y veut dire {0}.', answers: [0], code: 'juxta' },
        { text: 'Pour a = 4, a² = {0}.', answers: [2], code: 'carre' },
        { text: 'Pour x = 2, 3(x + 4) = {0}.', answers: [4], code: 'paren' },
      ],
      bank: ['7 × y', '7 + y', '16', '8', '18', '10'] },
  ],
  example: {
    intro: 'Calculer pour x = 3 :', expr: 'A = 2x² − 5x + 4',
    methods: [
      { name: 'Remplacer puis calculer', ar: 'التعويض ثم الحساب', steps: [
        { predict: { q: 'On écrit…', options: [['2 × 3² − 5 × 3 + 4', ''], ['23² − 53 + 4', 'juxta']] }, op: 'remplacer', lines: ['A = 2 × 3² − 5 × 3 + 4'], why: 'Les signes × réapparaissent.' },
        { predict: { q: '2 × 3² = ?', options: [['18', ''], ['36', 'carre'], ['12', 'carre']] }, op: 'puissance', lines: ['A = 2 × 9 − 15 + 4'], why: 'D’abord 3² = 9.' },
        { op: '× puis + −', lines: ['A = 18 − 15 + 4 = 7'], why: 'De gauche à droite pour + et −.' },
        { lines: ['Pour x = 3, A = 7.'], why: 'On répond avec la valeur de x.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Pour x = 2, 4x = 42.', ar: 'من أجل x = 2، 4x = 42.', truth: false, code: 'juxta', why: '4 × 2 = 8.' },
    { claim: 'Pour x = 4, x² = 16.', ar: 'من أجل x = 4، x² = 16.', truth: true, code: 'carre', why: '4 × 4.' },
    { claim: 'Pour x = 3, 5 + 2x = 21.', ar: 'من أجل x = 3، 5 + 2x = 21.', truth: false, code: 'priorite', why: '5 + 6 = 11.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble pour a = 4 :', expr: 'B = 3(a + 2) − a²',
    steps: [
      { type: 'num', q: 'A. 3(a + 2) = 3 × 6 = …', ans: 18, traps: [[14, 'paren']], hint: 'Parenthèses d’abord.' },
      { type: 'num', q: 'B. a² = …', ans: 16, traps: [[8, 'carre']], hint: '4 × 4.' },
      { type: 'num', q: 'C. B = …', ans: 2, traps: [[10, 'carre'], [-2, 'oubli']], hint: '18 − 16.' },
    ],
  },
  practice: {
    prompt: 'Calcule l’expression pour la valeur donnée.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · ax + b', make(R) { return retry(R => { const a = R.int(2, 9), b = R.int(1, 20), x = R.int(2, 9);
        return numQ({ expr: `${ax(a)} + ${b}   pour x = ${x}`, ans: a * x + b, traps: [[+(String(a) + x) + b, 'juxta'], [a * (x + b), 'priorite']], hint: `${a} × ${x} + ${b}.` }); }, R); } },
      { label: 'Niveau 2 · Avec x²', make(R) { return retry(R => { const a = R.int(1, 5), b = R.int(1, 9), x = R.int(2, 7);
        return numQ({ expr: `${a === 1 ? '' : a}x² + ${b}   pour x = ${x}`, ans: a * x * x + b, traps: [[a * 2 * x + b, 'carre'], [(a * x) ** 2 + b, 'carre'], [a * (x * x + b), 'priorite']].filter(([v]) => v !== a * x * x + b), hint: 'x² = x × x, puis × et +.' }); }, R); } },
      { label: 'Niveau 3 · Avec des parenthèses', make(R) { return retry(R => { const k = R.int(2, 6), b = R.int(1, 9), c = R.int(1, 15), x = R.int(1, 8);
        return numQ({ expr: `${k}(x + ${b}) − ${c}   pour x = ${x}`, ans: k * (x + b) - c, traps: [[k * x + b - c, 'paren'], [k * (x + b - c), 'priorite'], [+(String(k) + x) + b - c, 'juxta']], hint: `${k} × (${x} + ${b}) − ${c}.` }); }, R); } },
    ],
  },
  life: {
    q: 'Le prix d’un taxi est P = 7 + 4d (en DH), où d est la distance en km. Combien coûte un trajet de 6 km ?',
    ar: 'ثمن سيارة أجرة هو P = 7 + 4d (بالدرهم)، حيث d المسافة بالكيلومتر. كم تكلف رحلة 6 km؟',
    label: 'P', unit: 'DH', ans: 31, traps: [[66, 'priorite'], [53, 'juxta']],
    hint: '7 + 4 × 6.',
  },
  check: [
    { type: 'mcq', q: '5ab s’écrit aussi…', ar: '5ab تُكتب أيضًا…', options: [['5 × a × b', ''], ['5 + a + b', 'juxta']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le périmètre d’un carré est P = 4c. Pour c = 2,5 cm :', ar: 'محيط مربع P = 4c. من أجل c = 2,5 cm:', options: [['10 cm', ''], ['42,5 cm', 'juxta'], ['6,5 cm', 'priorite']] },
  ],
  pass: 4,
  challenge: { text: 'Calcule E = x² − 3x + 2 pour x = 1, puis pour x = 2. Quelle est la somme des deux résultats ?', label: 'Somme', ans: 0,
    hint: 'Pour x = 1 : 1 − 3 + 2 ; pour x = 2 : 4 − 6 + 2.' },
  summary: [
    { text: 'Je remplace la lettre et j’écris les signes ×.', from: ['p0', 'ret0'] },
    { text: 'Je calcule x².', from: ['p1', 'c2'] },
    { text: 'Je respecte les parenthèses et les priorités.', from: ['p2', 'c3'] },
    { text: 'J’utilise une formule.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
