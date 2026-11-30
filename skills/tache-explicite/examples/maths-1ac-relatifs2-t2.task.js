/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '+') + nf(Math.abs(x), 6);
const pp = x => `(${sn(x)})`;
const r2 = x => Math.round(x * 100) / 100;
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
// a product of relatives: traps are the wrong sign and an addition instead of a product
function mkP(list, hint) {
  const ans = r2(list.reduce((p, v) => p * v, 1)), neg = list.filter(v => v < 0).length;
  return numQ({ expr: list.map(pp).join(' × '), ans, traps: [[-ans, neg % 2 ? 'pair' : 'signe'], [r2(list.reduce((s, v) => s + v, 0)), 'operation']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Relatifs : soustraire, multiplier',
    tache: 2, total: 3,
    title: 'Multiplier des nombres relatifs',
    titleAr: 'ضرب الأعداد النسبية',
    objective: 'Trouver le signe d’un produit de relatifs, puis calculer sa valeur.',
    objectiveAr: 'إيجاد إشارة جداء أعداد نسبية، ثم حساب قيمته.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Règle des signes : deux signes pareils donnent +, deux signes contraires donnent −. (−3) × (−4) = +12.', ar: 'قاعدة الإشارات: إشارتان متماثلتان تعطيان +، وإشارتان مختلفتان تعطيان −. (−3) × (−4) = +12.' },
    pair: { fr: 'Compte les facteurs négatifs : un nombre pair donne +, un nombre impair donne −. (−1) × (−2) × (−3) = −6.', ar: 'عُدّ العوامل السالبة: عدد زوجي يعطي +، وعدد فردي يعطي −. (−1) × (−2) × (−3) = −6.' },
    operation: { fr: 'C’est une multiplication, pas une addition : (−2) × (+5) = −10, pas +3.', ar: 'إنه ضرب وليس جمعًا: (−2) × (+5) = −10 وليس +3.' },
    zero: { fr: 'Un produit qui contient 0 vaut 0, quel que soit le signe des autres facteurs.', ar: 'جداء فيه 0 يساوي 0 مهما كانت إشارات العوامل الأخرى.' },
    table: { fr: 'Le signe est juste ; revois la multiplication des distances à zéro.', ar: 'الإشارة صحيحة؛ راجع ضرب المسافتين إلى الصفر.' },
  },
  keywords: [
    { fr: 'Produit', ar: 'جداء', def: 'Le résultat d’une multiplication.', ex: '(−2) × (+3) = −6' },
    { fr: 'Facteur', ar: 'عامل', def: 'Chaque nombre multiplié.', ex: '−2 et +3' },
    { fr: 'Règle des signes', ar: 'قاعدة الإشارات', def: 'Pareils : +. Contraires : −.', ex: '(−) × (−) = (+)' },
    { fr: 'Facteurs négatifs', ar: 'عوامل سالبة', def: 'Leur nombre donne le signe.', ex: '3 négatifs : −' },
    { fr: 'Quotient', ar: 'خارج', def: 'Même règle des signes pour la division.', ex: '(−12) ÷ (−4) = +3' },
    { fr: 'Valeur', ar: 'القيمة', def: 'Le produit des distances à zéro.', ex: '2 × 3 = 6' },
  ],
  prepare: [
    { q: '7 × 8 = ?', ar: '7 × 8 = ؟', options: [['56', ''], ['54', 'table'], ['15', 'operation']] },
    { q: '0,5 × 6 = ?', ar: '0,5 × 6 = ؟', options: [['3', ''], ['30', 'table'], ['6,5', 'operation']] },
    { q: 'Le nombre 3 est…', ar: 'العدد 3…', options: [['impair', ''], ['pair', 'pair']] },
  ],
  target: {
    task: 'Calculer un produit (ou un quotient) de nombres relatifs.',
    ar: 'حساب جداء (أو خارج) أعداد نسبية.',
    criteria: ['Je trouve d’abord le signe.', 'Je compte les facteurs négatifs.', 'Je multiplie les distances à zéro.'],
    method: ['Compter les facteurs négatifs.', 'Pair → +, impair → −.', 'Multiplier les distances à zéro.', 'Écrire le signe puis la valeur.'],
  },
  retiens: [
    { title: 'Deux facteurs', ar: 'عاملان', lines: ['(+) × (+) = (+) ; (−) × (−) = (+).', '(+) × (−) = (−) ; (−) × (+) = (−).', 'Même règle pour la division : (−20) ÷ (+4) = −5.'],
      check: { q: '(−6) × (−7) = ?', ar: '(−6) × (−7) = ؟', options: [['+42', ''], ['−42', 'signe'], ['−13', 'operation']] } },
    { title: 'Plusieurs facteurs', ar: 'عدة عوامل', lines: ['On compte les facteurs négatifs.', 'Pair : produit positif. Impair : produit négatif.', '(−1) × (−2) × (−3) × (+4) = −24.'],
      check: { q: 'Le signe de (−2) × (+3) × (−1) × (−5) est…', ar: 'إشارة (−2) × (+3) × (−1) × (−5) هي…', options: [['−', ''], ['+', 'pair']] },
      blanks: [
        { text: '(−8) × (−2) = {0}.', answers: [0], code: 'signe' },
        { text: '(−8) × (+2) = {0}.', answers: [1], code: 'signe' },
        { text: '(−5) × 0 × (−3) = {0}.', answers: [3], code: 'zero' },
      ],
      bank: ['+16', '−16', '−6', '0', '+15'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−2,5) × (+4) × (−3)',
    methods: [
      { name: 'Le signe d’abord', ar: 'الإشارة أولًا', steps: [
        { predict: { q: 'Combien de facteurs négatifs ?', options: [['2', ''], ['3', 'pair']] }, op: 'signe', lines: ['2 facteurs négatifs : nombre pair, produit positif'], why: '−2,5 et −3.' },
        { predict: { q: '2,5 × 4 × 3 = ?', options: [['30', ''], ['9,5', 'operation']] }, op: 'valeur', lines: ['2,5 × 4 = 10 ; 10 × 3 = 30'], why: 'On multiplie les distances à zéro.' },
        { lines: ['(−2,5) × (+4) × (−3) = +30'], why: 'Le signe, puis la valeur.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(−4) × (−5) = −20', ar: '(−4) × (−5) = −20', truth: false, code: 'signe', why: 'deux négatifs : +20.' },
    { claim: '(−1) × (−1) × (−1) = −1', ar: '(−1) × (−1) × (−1) = −1', truth: true, code: 'pair', why: 'trois facteurs négatifs : impair.' },
    { claim: '(−3) × (+4) = +1', ar: '(−3) × (+4) = +1', truth: false, code: 'operation', why: 'on multiplie : −12.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '(−5) × (+2) × (−1) × (−3)',
    steps: [
      { type: 'num', q: 'A. Nombre de facteurs négatifs : …', ans: 3, traps: [[4, 'pair'], [2, 'pair']], hint: '−5, −1, −3.' },
      { type: 'mcq', q: 'B. Le signe du produit est…', options: [['−', ''], ['+', 'pair']] },
      { type: 'num', q: 'C. Le produit vaut…', ans: -30, traps: [[30, 'pair'], [-7, 'operation']], hint: '5 × 2 × 1 × 3 = 30, signe −.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris le résultat avec son signe.', newLabel: 'Nouveau produit',
    levels: [
      { label: 'Niveau 1 · Deux facteurs', make(R) { return mkP([nz(R, -12, 12), nz(R, -12, 12)], 'Pareils : +. Contraires : −.'); } },
      { label: 'Niveau 2 · Trois ou quatre facteurs', make(R) { const n = R.pick([3, 4]); return mkP(Array.from({ length: n }, () => nz(R, -6, 6)), 'Compte les facteurs négatifs.'); } },
      { label: 'Niveau 3 · Décimaux', make(R) { return mkP([r2(nz(R, -50, 50) / 10), nz(R, -9, 9), R.pick([-1, 1]) * R.pick([2, 4, 5])], 'Le signe, puis la valeur.'); } },
    ],
  },
  life: {
    q: 'Un plongeur descend de 3 m chaque minute (−3 m par minute). Où est-il par rapport à la surface après 7 minutes ? (calcule (−3) × (+7))',
    ar: 'غطاس ينزل 3 m كل دقيقة (−3 m في الدقيقة). أين يوجد بالنسبة لسطح الماء بعد 7 دقائق؟ (احسب (−3) × (+7))',
    label: 'Position', unit: 'm', ans: -21, traps: [[21, 'signe'], [4, 'operation']],
    hint: 'Contraires : −.',
  },
  check: [
    { type: 'mcq', q: '(−36) ÷ (−9) = ?', ar: '(−36) ÷ (−9) = ؟', options: [['+4', ''], ['−4', 'signe'], ['−45', 'operation']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(−1)⁵ = ?', ar: '(−1)⁵ = ؟', options: [['−1', ''], ['+1', 'pair'], ['−5', 'operation']] },
  ],
  pass: 4,
  challenge: { text: 'Le produit de 10 facteurs tous égaux à −2 : quel est son signe et sa valeur ?', label: 'Produit', ans: 1024,
    hint: '10 facteurs négatifs : pair. 2¹⁰ = 1 024.' },
  summary: [
    { text: 'J’applique la règle des signes à deux facteurs.', from: ['p0', 'ret0'] },
    { text: 'Je compte les facteurs négatifs.', from: ['p1', 'c2'] },
    { text: 'Je multiplie des décimaux relatifs.', from: ['p2', 'c3'] },
    { text: 'Je ne confonds pas produit et somme.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
