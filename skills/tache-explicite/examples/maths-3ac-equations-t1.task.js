/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fs = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const ax = a => a === 1 ? 'x' : a === -1 ? '−x' : (a < 0 ? '−' + -a : a) + 'x';
const lin = (a, b) => `${ax(a)} ${b < 0 ? '− ' + -b : '+ ' + b}`;
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// (ax + b)(cx + d) = 0 : the student gives the smallest or the largest solution
function mkZ(a, b, c, d, want, hint) {
  const r1 = [-b, a], r2 = [-d, c], v1 = -b / a, v2 = -d / c;
  if (v1 === v2) return null;
  const pick = want === 'min' ? (v1 < v2 ? r1 : r2) : (v1 > v2 ? r1 : r2), other = pick === r1 ? r2 : r1;
  return numQ({ expr: `(${lin(a, b)})(${lin(c, d)}) = 0`, label: want === 'min' ? 'Plus petite solution' : 'Plus grande solution', ans: pick[0] / pick[1], ansText: fs(pick[0], pick[1]), irr: 'simpl',
    text: `Résous, puis écris la ${want === 'min' ? 'plus petite' : 'plus grande'} solution.`,
    traps: [[-pick[0] / pick[1], 'signe'], [pick[1] / pick[0], 'operation'], [other[0] / other[1], 'ordre']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Équations et inéquations',
    tache: 1, total: 3,
    title: 'L’équation produit nul',
    titleAr: 'معادلة جداء منعدم',
    objective: 'Résoudre (ax + b)(cx + d) = 0 : un produit est nul si l’un de ses facteurs est nul.',
    objectiveAr: 'حل (ax + b)(cx + d) = 0: يكون الجداء منعدمًا إذا انعدم أحد عوامله.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'x + 3 = 0 donne x = −3, pas 3 : on soustrait 3 des deux côtés.', ar: 'x + 3 = 0 يعطي x = −3 وليس 3: نطرح 3 من الطرفين.' },
    operation: { fr: '2x − 5 = 0 donne 2x = 5, puis x = 5/2 (on divise par 2), pas 2/5.', ar: '2x − 5 = 0 يعطي 2x = 5 ثم x = 5/2 (نقسم على 2) وليس 2/5.' },
    ordre: { fr: 'Il y a deux solutions : compare-les et choisis celle qui est demandée.', ar: 'هناك حلان: قارن بينهما واختر المطلوب.' },
    developper: { fr: 'Ne développe pas ! Le produit est déjà factorisé : on annule chaque facteur.', ar: 'لا تنشر! الجداء معمل: نجعل كل عامل منعدمًا.' },
    simpl: { fr: 'C’est juste mais pas fini : simplifie la fraction.', ar: 'صحيح لكن لم ينته: اختزل الكسر.' },
    zero: { fr: 'La propriété ne marche qu’avec = 0. Si le produit vaut 6, on ne peut pas conclure facteur par facteur.', ar: 'الخاصية تصلح فقط مع = 0. إذا كان الجداء يساوي 6 لا يمكن الاستنتاج عاملًا بعامل.' },
  },
  keywords: [
    { fr: 'Produit nul', ar: 'جداء منعدم', def: 'A × B = 0 si et seulement si A = 0 ou B = 0.', ex: '(x − 2)(x + 5) = 0' },
    { fr: 'Facteur', ar: 'عامل', def: 'Chaque parenthèse du produit.', ex: 'x − 2' },
    { fr: 'Ou', ar: 'أو', def: 'Il suffit qu’un facteur soit nul.', ex: 'x = 2 ou x = −5' },
    { fr: 'Solutions', ar: 'الحلول', def: 'Ici, il y en a en général deux.', ex: '{−5 ; 2}' },
    { fr: 'Factoriser', ar: 'تعميل', def: 'Écrire sous forme de produit, pour utiliser la propriété.', ex: 'x² − 4 = (x − 2)(x + 2)' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Remplacer x : le produit doit valoir 0.', ex: '(2 − 2)(2 + 5) = 0 ✓' },
  ],
  prepare: [
    { q: 'x − 7 = 0, donc x = …', ar: 'x − 7 = 0 إذن x = …', options: [['7', ''], ['−7', 'signe']] },
    { q: '3x + 2 = 0, donc x = …', ar: '3x + 2 = 0 إذن x = …', options: [['−2/3', ''], ['−3/2', 'operation'], ['2/3', 'signe']] },
    { q: 'Si a × b = 0, alors…', ar: 'إذا كان a × b = 0 فإن…', options: [['a = 0 ou b = 0', ''], ['a = 0 et b = 0 forcément', 'ordre']] },
  ],
  target: {
    task: 'Résoudre une équation produit nul.',
    ar: 'حل معادلة جداء منعدم.',
    criteria: ['Je vérifie que c’est un produit égal à 0.', 'J’écris : premier facteur = 0 ou second facteur = 0.', 'Je résous chaque petite équation et je donne les deux solutions.'],
    method: ['Écrire « ax + b = 0 ou cx + d = 0 ».', 'Résoudre la première.', 'Résoudre la seconde.', 'Conclure : les solutions sont … et … .'],
  },
  retiens: [
    { title: 'La propriété', ar: 'الخاصية', lines: ['Un produit est nul si et seulement si l’un de ses facteurs est nul.', '(x − 4)(x + 1) = 0 : x − 4 = 0 ou x + 1 = 0.', 'x = 4 ou x = −1.'],
      check: { q: 'Les solutions de (x + 6)(x − 2) = 0 sont…', ar: 'حلول (x + 6)(x − 2) = 0 هي…', options: [['−6 et 2', ''], ['6 et −2', 'signe'], ['−12', 'developper']] } },
    { title: 'Avec des coefficients', ar: 'مع المعاملات', lines: ['(2x − 3)(5x + 1) = 0.', '2x = 3 ou 5x = −1.', 'x = 3/2 ou x = −1/5.'],
      check: { q: '4x − 1 = 0 donne x = …', ar: '4x − 1 = 0 يعطي x = …', options: [['1/4', ''], ['4', 'operation'], ['−1/4', 'signe']] },
      blanks: [
        { text: 'A × B = 0 équivaut à A = 0 {0} B = 0.', answers: [0], code: 'ordre' },
        { text: '(x + 9)(x − 9) = 0 a pour solutions {0}.', answers: [2], code: 'signe' },
        { text: '(x − 1)(x − 2) = 6 : la propriété {0}.', answers: [5], code: 'zero' },
      ],
      bank: ['ou', 'et', '−9 et 9', '9 seulement', 's’applique', 'ne s’applique pas'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '(3x + 6)(2x − 7) = 0',
    methods: [
      { name: 'Facteur par facteur', ar: 'عاملًا بعامل', steps: [
        { predict: { q: 'On commence par…', options: [['3x + 6 = 0 ou 2x − 7 = 0', ''], ['développer', 'developper']] }, op: 'propriété', lines: ['3x + 6 = 0   ou   2x − 7 = 0'], why: 'Un produit nul : un facteur nul.' },
        { predict: { q: '3x + 6 = 0 donne x = …', options: [['−2', ''], ['2', 'signe'], ['−1/2', 'operation']] }, op: '1er facteur', lines: ['3x = −6   ·   x = −2'], why: 'On soustrait 6, on divise par 3.' },
        { op: '2e facteur', lines: ['2x = 7   ·   x = 7/2'], why: 'On ajoute 7, on divise par 2.' },
        { lines: ['Les solutions sont −2 et 7/2.'], why: 'Vérification : (−6 + 6)(…) = 0 ✓ et (…)(7 − 7) = 0 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(x − 5)(x + 3) = 0 a pour solutions 5 et −3.', ar: '(x − 5)(x + 3) = 0 حلاه 5 و −3.', truth: true, code: 'signe', why: 'x − 5 = 0 ou x + 3 = 0.' },
    { claim: '(5x − 2)(x + 1) = 0 donne x = 5/2 ou x = −1.', ar: '(5x − 2)(x + 1) = 0 يعطي x = 5/2 أو x = −1.', truth: false, code: 'operation', why: '5x = 2 donne x = 2/5.' },
    { claim: '(x − 3)(x − 4) = 2 donne x = 3 ou x = 4.', ar: '(x − 3)(x − 4) = 2 يعطي x = 3 أو x = 4.', truth: false, code: 'zero', why: 'le produit vaut 2, pas 0.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: '(4x − 2)(x + 8) = 0',
    steps: [
      { type: 'num', q: 'A. 4x − 2 = 0 donne x = … (fraction simplifiée)', ans: 0.5, traps: [[2, 'operation'], [-0.5, 'signe']], hint: '4x = 2.' },
      { type: 'num', q: 'B. x + 8 = 0 donne x = …', ans: -8, traps: [[8, 'signe']], hint: 'On soustrait 8.' },
      { type: 'num', q: 'C. La plus petite solution est…', ans: -8, traps: [[0.5, 'ordre']], hint: 'Compare −8 et 1/2.' },
    ],
  },
  practice: {
    prompt: 'Résous et écris la solution demandée.', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · (x + a)(x + b) = 0', make(R) { return retry(R => mkZ(1, nz(R, -12, 12), 1, nz(R, -12, 12), R.pick(['min', 'max']), 'x + a = 0 donne x = −a.'), R); } },
      { label: 'Niveau 2 · Solutions entières avec coefficients', make(R) { return retry(R => { const a = nz(R, -5, 5), c = nz(R, -5, 5), x1 = nz(R, -6, 6), x2 = nz(R, -6, 6); return mkZ(a, -a * x1, c, -c * x2, R.pick(['min', 'max']), 'ax + b = 0 donne x = −b/a.'); }, R); } },
      { label: 'Niveau 3 · Solutions fractionnaires', make(R) { return retry(R => { const a = R.int(2, 7), c = R.int(2, 7); let b, d; do { b = nz(R, -9, 9); d = nz(R, -9, 9); } while (b % a === 0 || d % c === 0); return mkZ(a, b, c, d, R.pick(['min', 'max']), 'Divise par le coefficient de x et simplifie.'); }, R); } },
    ],
  },
  life: {
    q: 'Un jardin a une aire de x² − 25 m². En factorisant, (x − 5)(x + 5) = 0 donne les valeurs de x pour lesquelles l’aire est nulle. Quelle est la valeur positive ?',
    ar: 'حديقة مساحتها x² − 25 m². بالتعميل، (x − 5)(x + 5) = 0 يعطي قيم x التي تنعدم فيها المساحة. ما القيمة الموجبة؟',
    label: 'x', ans: 5, traps: [[-5, 'signe'], [25, 'developper']],
    hint: 'x − 5 = 0.',
  },
  check: [
    { type: 'mcq', q: 'Laquelle est une équation produit nul ?', ar: 'أيها معادلة جداء منعدم؟', options: [['(x − 1)(2x + 3) = 0', ''], ['(x − 1)(2x + 3) = 5', 'zero'], ['(x − 1) + (2x + 3) = 0', 'zero']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Combien de solutions pour x(x − 4) = 0 ?', ar: 'كم حلًا للمعادلة x(x − 4) = 0؟', options: [['2 : 0 et 4', ''], ['1 : 4', 'ordre']] },
  ],
  pass: 4,
  challenge: { text: 'Factorise puis résous : x² − 6x = 0. Écris la plus grande solution.', label: 'Plus grande solution', ans: 6,
    hint: 'x(x − 6) = 0.' },
  summary: [
    { text: 'J’applique la propriété du produit nul.', from: ['p0', 'ret0'] },
    { text: 'Je résous chaque facteur avec son coefficient.', from: ['p1', 'c2'] },
    { text: 'Je donne des solutions fractionnaires simplifiées.', from: ['p2', 'c3'] },
    { text: 'Je reconnais une équation produit nul.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
