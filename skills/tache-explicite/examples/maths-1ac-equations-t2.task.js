/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les équations',
    tache: 2, total: 3,
    title: 'Résoudre ax = b et x ÷ a = b',
    titleAr: 'حل ax = b و x ÷ a = b',
    objective: 'Trouver x quand il est multiplié ou divisé par un nombre, en divisant ou en multipliant les deux côtés.',
    objectiveAr: 'إيجاد x عندما يكون مضروبًا أو مقسومًا على عدد، بقسمة أو ضرب الطرفين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    diviser: { fr: '4x = 28 : x est multiplié par 4, on DIVISE les deux côtés par 4. x = 7, pas 112.', ar: '4x = 28: x مضروب في 4، نقسم الطرفين على 4. x = 7 وليس 112.' },
    multiplier: { fr: 'x ÷ 3 = 5 : x est divisé par 3, on MULTIPLIE les deux côtés par 3. x = 15.', ar: 'x ÷ 3 = 5: x مقسوم على 3، نضرب الطرفين في 3. x = 15.' },
    soustraire: { fr: '4x veut dire 4 × x : on divise par 4, on ne soustrait pas 4.', ar: '4x تعني 4 × x: نقسم على 4 ولا نطرح 4.' },
    inverse: { fr: 'x = b ÷ a, pas a ÷ b : 5x = 2 donne x = 2 ÷ 5 = 0,4.', ar: 'x = b ÷ a وليس a ÷ b: 5x = 2 يعطي x = 2 ÷ 5 = 0,4.' },
    verifie: { fr: 'Vérifie : remplace x et calcule les deux côtés.', ar: 'تحقق: عوّض x واحسب الطرفين.' },
  },
  keywords: [
    { fr: '4x', ar: '4x', def: '4 × x.', ex: 'pour x = 3 : 12' },
    { fr: 'x/3', ar: 'x/3', def: 'x ÷ 3.', ex: 'pour x = 12 : 4' },
    { fr: 'Diviser les deux côtés', ar: 'قسمة الطرفين', def: 'Pour enlever un × a.', ex: '4x = 28 → x = 7' },
    { fr: 'Multiplier les deux côtés', ar: 'ضرب الطرفين', def: 'Pour enlever un ÷ a.', ex: 'x/3 = 5 → x = 15' },
    { fr: 'Quotient', ar: 'خارج', def: 'Le résultat d’une division.', ex: '28 ÷ 4 = 7' },
    { fr: 'Solution décimale', ar: 'حل عشري', def: 'La solution peut être un décimal.', ex: '5x = 2 → x = 0,4' },
  ],
  prepare: [
    { q: '4 × ? = 28', ar: '4 × ? = 28', options: [['7', ''], ['24', 'soustraire'], ['112', 'diviser']] },
    { q: '? ÷ 3 = 5', ar: '? ÷ 3 = 5', options: [['15', ''], ['5/3', 'multiplier']] },
    { q: '3 ÷ 4 = ?', ar: '3 ÷ 4 = ؟', options: [['0,75', ''], ['1,33', 'inverse']] },
  ],
  target: {
    task: 'Résoudre une équation ax = b ou x ÷ a = b.',
    ar: 'حل معادلة ax = b أو x ÷ a = b.',
    criteria: ['Je repère l’opération qui touche x (× ou ÷).', 'Je fais l’opération inverse des deux côtés.', 'Je vérifie.'],
    method: ['× a → je divise par a.', '÷ a → je multiplie par a.', 'Je calcule x.', 'Je vérifie dans l’équation.'],
  },
  retiens: [
    { title: 'ax = b', ar: 'ax = b', lines: ['6x = 42.', '6x ÷ 6 = 42 ÷ 6.', 'x = 7. Vérification : 6 × 7 = 42 ✓.'],
      check: { q: '8x = 56. x = ?', ar: '8x = 56. x = ؟', options: [['7', ''], ['48', 'soustraire'], ['448', 'diviser']] } },
    { title: 'x ÷ a = b', ar: 'x ÷ a = b', lines: ['x ÷ 4 = 9.', 'x ÷ 4 × 4 = 9 × 4.', 'x = 36. Vérification : 36 ÷ 4 = 9 ✓.'],
      check: { q: 'x ÷ 5 = 6. x = ?', ar: 'x ÷ 5 = 6. x = ؟', options: [['30', ''], ['1,2', 'multiplier']] },
      blanks: [
        { text: 'Pour résoudre 9x = 27, je {0} par 9.', answers: [0], code: 'diviser' },
        { text: 'Pour résoudre x ÷ 2 = 7, je {0} par 2.', answers: [1], code: 'multiplier' },
        { text: '4x = 3 donne x = {0}.', answers: [2], code: 'inverse' },
      ],
      bank: ['divise', 'multiplie', '0,75', '1,33'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '2,5x = 10',
    methods: [
      { name: 'Opération inverse', ar: 'العملية العكسية', steps: [
        { predict: { q: 'x est multiplié par 2,5. On…', options: [['divise par 2,5', ''], ['soustrait 2,5', 'soustraire'], ['multiplie par 2,5', 'diviser']] }, op: '÷ 2,5', lines: ['x = 10 ÷ 2,5'], why: 'L’inverse de × 2,5.' },
        { predict: { q: '10 ÷ 2,5 = ?', options: [['4', ''], ['0,25', 'inverse'], ['25', 'diviser']] }, op: 'calcul', lines: ['x = 4'], why: '2,5 × 4 = 10.' },
        { lines: ['Vérification : 2,5 × 4 = 10 ✓'], why: 'La solution est x = 4.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '3x = 21 donne x = 18.', ar: '3x = 21 يعطي x = 18.', truth: false, code: 'soustraire', why: 'on divise : x = 7.' },
    { claim: 'x ÷ 6 = 3 donne x = 18.', ar: 'x ÷ 6 = 3 يعطي x = 18.', truth: true, code: 'multiplier', why: '3 × 6.' },
    { claim: '10x = 4 donne x = 2,5.', ar: '10x = 4 يعطي x = 2,5.', truth: false, code: 'inverse', why: '4 ÷ 10 = 0,4.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: 'x ÷ 8 = 1,5',
    steps: [
      { type: 'mcq', q: 'A. On…', options: [['multiplie les deux côtés par 8', ''], ['divise par 8', 'multiplier']] },
      { type: 'num', q: 'B. x = 1,5 × 8 = …', ans: 12, traps: [[0.1875, 'multiplier']], hint: '1 × 8 + 0,5 × 8.' },
      { type: 'mcq', q: 'C. Vérification : 12 ÷ 8 = …', options: [['1,5 ✓', ''], ['96', 'verifie']] },
    ],
  },
  practice: {
    prompt: 'Résous. Écris la valeur de x.', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · ax = b', make(R) { const a = R.int(2, 12), x = R.int(2, 15); return numQ({ expr: `${a}x = ${a * x}`, label: 'x', ans: x, traps: [[a * a * x, 'diviser'], [a * x - a, 'soustraire']], hint: `Divise par ${a}.` }); } },
      { label: 'Niveau 2 · x ÷ a = b', make(R) { const a = R.int(2, 12), b = R.int(2, 15); return numQ({ expr: `x ÷ ${a} = ${b}`, label: 'x', ans: a * b, traps: [[r2(b / a), 'multiplier'], [a + b, 'multiplier']], hint: `Multiplie par ${a}.` }); } },
      { label: 'Niveau 3 · Solution décimale', make(R) { const a = R.pick([2, 4, 5, 10, 20, 25]), b = R.int(1, 30); if (b % a === 0) return this.make(R);
        return numQ({ expr: `${a}x = ${b}`, label: 'x', ans: r2(b / a), traps: [[r2(a / b), 'inverse'], [a * b, 'diviser'], [b - a, 'soustraire']], hint: `x = ${b} ÷ ${a}.` }); } },
    ],
  },
  life: {
    q: '6 cahiers identiques coûtent 45 DH. Quel est le prix d’un cahier ? (6x = 45)',
    ar: '6 دفاتر متماثلة ثمنها 45 درهمًا. ما ثمن دفتر واحد؟ (6x = 45)',
    label: 'x', unit: 'DH', ans: 7.5, traps: [[270, 'diviser'], [39, 'soustraire']],
    hint: '45 ÷ 6.',
  },
  check: [
    { type: 'mcq', q: 'Pour résoudre 7x = 63, on…', ar: 'لحل 7x = 63…', options: [['divise par 7', ''], ['soustrait 7', 'soustraire'], ['multiplie par 7', 'diviser']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La solution de x ÷ 10 = 0,3 est…', ar: 'حل x ÷ 10 = 0,3 هو…', options: [['3', ''], ['0,03', 'multiplier']] },
  ],
  pass: 4,
  challenge: { text: 'Résous : 3x + 2x = 40.', label: 'x', ans: 8,
    hint: '3x + 2x = 5x.' },
  summary: [
    { text: 'Je résous ax = b en divisant.', from: ['p0', 'ret0'] },
    { text: 'Je résous x ÷ a = b en multipliant.', from: ['p1', 'c2'] },
    { text: 'Je trouve une solution décimale.', from: ['p2', 'c3'] },
    { text: 'Je choisis l’opération inverse.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
