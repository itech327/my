/* TASK:BEGIN · the only block that changes from one task to another */
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Les puissances',
    tache: 1, total: 3,
    title: 'Calculer une puissance',
    titleAr: 'حساب قوة',
    objective: 'Calculer aⁿ pour un entier, un négatif ou une fraction, sans confondre (−a)ⁿ et −aⁿ.',
    objectiveAr: 'حساب aⁿ لعدد صحيح أو سالب أو كسر، دون الخلط بين (−a)ⁿ و −aⁿ.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    produit: { fr: 'aⁿ n’est pas a × n : 2⁵ = 2 × 2 × 2 × 2 × 2 = 32, pas 10.', ar: 'aⁿ ليس a × n: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 وليس 10.' },
    compte: { fr: 'Compte bien les facteurs : dans 3⁴, il y a quatre fois 3.', ar: 'عُدّ العوامل جيدًا: في 3⁴ يوجد العدد 3 أربع مرات.' },
    signe: { fr: 'Un négatif à une puissance paire donne un positif, à une puissance impaire un négatif : (−2)⁴ = 16, (−2)³ = −8.', ar: 'عدد سالب مرفوع لقوة زوجية يعطي موجبًا، ولقوة فردية يعطي سالبًا: (−2)⁴ = 16 و (−2)³ = −8.' },
    parenthese: { fr: 'Sans parenthèses, la puissance ne touche pas le signe : −3² = −(3²) = −9, alors que (−3)² = 9.', ar: 'بدون أقواس لا تشمل القوة الإشارة: −3² = −(3²) = −9، بينما (−3)² = 9.' },
    zero: { fr: 'Tout nombre non nul à la puissance 0 vaut 1 : 7⁰ = 1.', ar: 'كل عدد غير منعدم مرفوع للقوة 0 يساوي 1: 7⁰ = 1.' },
    fraction: { fr: 'Pour une fraction, la puissance s’applique en haut ET en bas : (2/3)² = 4/9.', ar: 'في الكسر تُطبق القوة على البسط والمقام معًا: (2/3)² = 4/9.' },
  },
  keywords: [
    { fr: 'Puissance', ar: 'قوة', def: 'aⁿ = a × a × … × a, n fois.', ex: '5³ = 125' },
    { fr: 'Base', ar: 'الأساس', def: 'Le nombre multiplié.', ex: '5 dans 5³' },
    { fr: 'Exposant', ar: 'الأس', def: 'Le nombre de facteurs.', ex: '3 dans 5³' },
    { fr: 'Carré, cube', ar: 'مربع، مكعب', def: 'Puissance 2, puissance 3.', ex: '4² = 16, 2³ = 8' },
    { fr: 'Exposant pair', ar: 'أس زوجي', def: '2, 4, 6… : un négatif devient positif.', ex: '(−1)⁶ = 1' },
    { fr: 'Puissance 0', ar: 'القوة 0', def: 'a⁰ = 1 si a ≠ 0.', ex: '12⁰ = 1' },
  ],
  prepare: [
    { q: '(−4) × (−4) = ?', ar: '(−4) × (−4) = ؟', options: [['16', ''], ['−16', 'signe'], ['−8', 'produit']] },
    { q: '2 × 2 × 2 = ?', ar: '2 × 2 × 2 = ؟', options: [['8', ''], ['6', 'produit']] },
    { q: '(1/2) × (1/2) = ?', ar: '(1/2) × (1/2) = ؟', options: [['1/4', ''], ['1/2', 'fraction'], ['2/4', 'fraction']] },
  ],
  target: {
    task: 'Calculer la valeur d’une puissance d’un entier, d’un négatif ou d’une fraction.',
    ar: 'حساب قيمة قوة لعدد صحيح أو سالب أو كسر.',
    criteria: ['J’écris le produit des facteurs si besoin.', 'Je trouve le signe avec la parité de l’exposant et les parenthèses.', 'Pour une fraction, j’élève le haut et le bas.'],
    method: ['Repérer la base et l’exposant (avec ou sans parenthèses).', 'Trouver le signe.', 'Calculer la puissance de la valeur.', 'Cas spéciaux : a⁰ = 1, a¹ = a.'],
  },
  retiens: [
    { title: 'Définition', ar: 'تعريف', lines: ['aⁿ = a × a × … × a (n facteurs).', 'a¹ = a et a⁰ = 1 (a ≠ 0).', 'Exemple : 10⁴ = 10 000.'],
      check: { q: '3⁴ = ?', ar: '3⁴ = ؟', options: [['81', ''], ['12', 'produit'], ['27', 'compte']] } },
    { title: 'Le signe', ar: 'الإشارة', lines: ['(−a)ⁿ est positif si n est pair, négatif si n est impair.', '−aⁿ = −(aⁿ) : toujours négatif.', '(−5)² = 25 mais −5² = −25.'],
      check: { q: '−2⁴ = ?', ar: '−2⁴ = ؟', options: [['−16', ''], ['16', 'parenthese'], ['−8', 'produit']] },
      blanks: [
        { text: '(−3)³ = {0}.', answers: [0], code: 'signe' },
        { text: '9⁰ = {0}.', answers: [2], code: 'zero' },
        { text: '(3/4)² = {0}.', answers: [4], code: 'fraction' },
      ],
      bank: ['−27', '27', '1', '0', '9/16', '9/4'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−2)⁵',
    methods: [
      { name: 'Signe puis valeur', ar: 'الإشارة ثم القيمة', steps: [
        { predict: { q: 'Le signe du résultat ?', options: [['−, car 5 est impair', ''], ['+', 'signe']] }, op: 'signe', lines: ['5 facteurs négatifs : le résultat est négatif'], why: 'Les facteurs vont par paires, il en reste un.' },
        { predict: { q: '2⁵ = ?', options: [['32', ''], ['10', 'produit'], ['16', 'compte']] }, op: 'valeur', lines: ['2⁵ = 2 × 2 × 2 × 2 × 2 = 32'], why: 'Cinq fois 2.' },
        { lines: ['(−2)⁵ = −32'], why: 'Le signe, puis la valeur.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '4³ = 12', ar: '4³ = 12', truth: false, code: 'produit', why: '4 × 4 × 4 = 64.' },
    { claim: '−6² = −36', ar: '−6² = −36', truth: true, code: 'parenthese', why: 'sans parenthèses, on calcule 6² puis on met le signe −.' },
    { claim: '2026⁰ = 0', ar: '2026⁰ = 0', truth: false, code: 'zero', why: 'un nombre non nul à la puissance 0 vaut 1.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '(−3)⁴ − 3²',
    steps: [
      { type: 'num', q: 'A. (−3)⁴ = …', ans: 81, traps: [[-81, 'signe'], [-12, 'produit'], [12, 'produit']], hint: 'Exposant pair : positif. 3 × 3 × 3 × 3.' },
      { type: 'num', q: 'B. 3² = …', ans: 9, traps: [[6, 'produit']], hint: '3 × 3.' },
      { type: 'num', q: 'C. (−3)⁴ − 3² = …', ans: 72, traps: [[-90, 'signe']], hint: '81 − 9.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris un entier ou une fraction.', newLabel: 'Nouvelle puissance',
    levels: [
      { label: 'Niveau 1 · Entiers positifs', make(R) {
        return retry(R => { const a = R.int(2, 10), n = a <= 3 ? R.int(2, 6) : a <= 5 ? R.int(2, 4) : R.int(2, 3);
          return numQ({ expr: `${a}${sup(n)}`, ans: a ** n, traps: [[a * n, 'produit'], [a ** (n - 1), 'compte'], [a ** (n + 1), 'compte']], hint: `Écris ${n} fois le facteur ${a}.` }); }, R);
      } },
      { label: 'Niveau 2 · Négatifs et parenthèses', make(R) {
        const a = R.int(2, 6), n = R.int(2, a <= 3 ? 5 : 3), par = R.int(0, 1);
        const v = par ? (-a) ** n : -(a ** n);
        return numQ({ expr: par ? `(−${a})${sup(n)}` : `−${a}${sup(n)}`, ans: v, traps: [[-v, par ? 'signe' : 'parenthese'], [-a * n, 'produit']], hint: par ? 'La parité de l’exposant donne le signe.' : 'Sans parenthèses : calcule la puissance, puis mets le signe −.' });
      } },
      { label: 'Niveau 3 · Fractions, exposants 0 et 1', make(R) {
        if (R.int(0, 2) === 0) { const a = R.int(2, 99), n = R.pick([0, 1]); return numQ({ expr: `${a}${sup(n)}`, ans: n ? a : 1, traps: n ? [[1, 'zero']] : [[0, 'zero'], [a, 'zero']], hint: 'a⁰ = 1 et a¹ = a.' }); }
        return retry(R => { let p, q; do { p = R.int(1, 5); q = R.int(2, 6); } while (gcd(p, q) !== 1); const n = R.pick([2, 3]);
          return numQ({ expr: `(${p}/${q})${sup(n)}`, ans: p ** n / q ** n, ansText: `${p ** n}/${q ** n}`, traps: [[p ** n / q, 'fraction'], [p / q ** n, 'fraction'], [p * n / q, 'produit']], hint: 'Élève le numérateur et le dénominateur.' }); }, R);
      } },
    ],
  },
  life: {
    q: 'Une rumeur au collège : chaque élève la répète à 3 nouveaux élèves chaque heure. Au bout de 4 heures, combien d’élèves l’apprennent pendant la 4e heure ?',
    ar: 'إشاعة في الإعدادية: كل تلميذ يحكيها لـ 3 تلاميذ جدد كل ساعة. كم تلميذًا يسمعها خلال الساعة الرابعة؟',
    label: 'Élèves', ans: 81, traps: [[12, 'produit'], [27, 'compte']],
    hint: '3 × 3 × 3 × 3 = 3⁴.',
  },
  check: [
    { type: 'mcq', q: 'Lequel est négatif ?', ar: 'أيها سالب؟', options: [['(−2)³', ''], ['(−2)⁴', 'signe'], ['(−2)⁰', 'zero']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '10⁶ = ?', ar: '10⁶ = ؟', options: [['1 000 000', ''], ['60', 'produit'], ['100 000', 'compte']] },
  ],
  pass: 4,
  challenge: { text: 'Trois puissances dans un calcul.', expr: '(−1)²⁰²⁷ + 2⁵ − 5²', label: 'Résultat', ans: 6,
    hint: '(−1)²⁰²⁷ = −1 car 2027 est impair ; 32 − 25 = 7.' },
  summary: [
    { text: 'Je calcule une puissance d’un entier.', from: ['p0', 'ret0'] },
    { text: 'Je trouve le signe, avec ou sans parenthèses.', from: ['p1', 'c2'] },
    { text: 'Je calcule la puissance d’une fraction, a⁰ et a¹.', from: ['p2', 'c3'] },
    { text: 'Je ne confonds pas aⁿ et a × n.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
