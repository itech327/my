/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fs = f => { const [n, d] = F(f[0], f[1]); return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const irr = (R, dmin, dmax) => { for (;;) { const d = R.int(dmin, dmax), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1 && n % d) return [n, d]; } };
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// a − b for two fractions: the sign of the difference gives the order
function mkD(a, b, hint) {
  const res = F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
  if (!res[0]) return null;
  return numQ({ expr: `a = ${fs(a)}   et   b = ${fs(b)}\ncalcule a − b`, label: 'a − b', ans: res[0] / res[1], ansText: fs(res), irr: 'simpl',
    traps: [[-res[0] / res[1], 'ordre'], [(a[0] - b[0]) / (a[1] - b[1] || 1), 'numer'], [(a[0] - b[0]) / (a[1] * b[1]), 'denom']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Ordre et opérations',
    tache: 1, total: 3,
    title: 'Comparer avec la différence',
    titleAr: 'المقارنة بالفرق',
    objective: 'Comparer deux nombres a et b en étudiant le signe de a − b.',
    objectiveAr: 'مقارنة عددين a و b بدراسة إشارة a − b.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'Tu as calculé b − a. On calcule a − b : si c’est positif, a > b ; si c’est négatif, a < b.', ar: 'حسبت b − a. نحسب a − b: إذا كان موجبًا فإن a > b، وإذا كان سالبًا فإن a < b.' },
    numer: { fr: 'Pour soustraire des fractions, on ne soustrait pas les numérateurs et les dénominateurs : on réduit au même dénominateur.', ar: 'لطرح الكسور لا نطرح البسوط والمقامات: نوحّد المقامات.' },
    denom: { fr: 'En changeant de dénominateur, il faut aussi multiplier le numérateur.', ar: 'عند تغيير المقام يجب ضرب البسط أيضًا.' },
    signe: { fr: 'Si a − b > 0, alors a > b. Si a − b < 0, alors a < b.', ar: 'إذا كان a − b > 0 فإن a > b. وإذا كان a − b < 0 فإن a < b.' },
    simpl: { fr: 'C’est juste mais pas fini : simplifie la fraction.', ar: 'صحيح لكن لم ينته: اختزل الكسر.' },
  },
  keywords: [
    { fr: 'Comparer', ar: 'قارن', def: 'Dire si a < b, a = b ou a > b.', ex: '3/4 > 2/3' },
    { fr: 'Différence', ar: 'فرق', def: 'a − b.', ex: '3/4 − 2/3 = 1/12' },
    { fr: 'Signe', ar: 'إشارة', def: 'Positif, négatif ou nul.', ex: '1/12 > 0' },
    { fr: 'Règle', ar: 'القاعدة', def: 'a − b > 0 ⇔ a > b.', ex: '5 − 3 = 2 > 0, donc 5 > 3' },
    { fr: 'Dénominateur commun', ar: 'مقام مشترك', def: 'Pour soustraire des fractions.', ex: '12 pour 4 et 3' },
    { fr: 'Égalité', ar: 'تساوٍ', def: 'a − b = 0 ⇔ a = b.', ex: '2/4 − 1/2 = 0' },
  ],
  prepare: [
    { q: '3/4 − 2/3 = ?', ar: '3/4 − 2/3 = ؟', options: [['1/12', ''], ['1/1', 'numer'], ['1/12, mais négatif', 'signe']] },
    { q: 'Le signe de −5/8 est…', ar: 'إشارة −5/8 هي…', options: [['négatif', ''], ['positif', 'signe']] },
    { q: '5 − 9 = ?', ar: '5 − 9 = ؟', options: [['−4', ''], ['4', 'ordre']] },
  ],
  target: {
    task: 'Comparer deux nombres en calculant leur différence.',
    ar: 'مقارنة عددين بحساب فرقهما.',
    criteria: ['Je calcule a − b (dans cet ordre).', 'Je trouve le signe du résultat.', 'Je conclus : positif → a > b, négatif → a < b.'],
    method: ['Écrire a − b.', 'Réduire au même dénominateur si besoin.', 'Calculer et simplifier.', 'Conclure avec le signe.'],
  },
  retiens: [
    { title: 'La règle', ar: 'القاعدة', lines: ['a − b > 0 ⇔ a > b.', 'a − b < 0 ⇔ a < b.', 'a − b = 0 ⇔ a = b.'],
      check: { q: 'a − b = −2/15. Donc…', ar: 'a − b = −2/15. إذن…', options: [['a < b', ''], ['a > b', 'signe']] } },
    { title: 'Exemple', ar: 'مثال', lines: ['a = 5/6 et b = 7/9.', 'a − b = 15/18 − 14/18 = 1/18.', '1/18 > 0, donc 5/6 > 7/9.'],
      check: { q: 'a = 2/5 et b = 3/7. a − b = ?', ar: 'a = 2/5 و b = 3/7. a − b = ؟', options: [['−1/35', ''], ['1/35', 'ordre'], ['−1/2', 'numer']] },
      blanks: [
        { text: 'Si a − b = 3, alors a {0} b.', answers: [0], code: 'signe' },
        { text: 'Si a − b = −0,1, alors a {0} b.', answers: [1], code: 'signe' },
        { text: 'Pour soustraire 1/4 et 1/6, je prends le dénominateur {0}.', answers: [2], code: 'numer' },
      ],
      bank: ['>', '<', '12', '2'] },
  ],
  example: {
    intro: 'Comparer :', expr: 'a = 7/12   et   b = 5/8',
    methods: [
      { name: 'Signe de a − b', ar: 'إشارة a − b', steps: [
        { predict: { q: 'Quel dénominateur commun ?', options: [['24', ''], ['4', 'numer'], ['20', 'numer']] }, op: '× 2 · × 3', lines: ['a − b = 14/24 − 15/24'], why: '24 est un multiple de 12 et de 8.' },
        { predict: { q: 'a − b = ?', options: [['−1/24', ''], ['1/24', 'ordre']] }, op: '−', lines: ['a − b = −1/24'], why: '14 − 15 = −1.' },
        { lines: ['−1/24 < 0, donc 7/12 < 5/8.'], why: 'Le signe de la différence donne l’ordre.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Si a − b = −3, alors a > b.', ar: 'إذا كان a − b = −3 فإن a > b.', truth: false, code: 'signe', why: 'négatif : a < b.' },
    { claim: '4/5 − 3/4 = 1/20, donc 4/5 > 3/4.', ar: '4/5 − 3/4 = 1/20 إذن 4/5 > 3/4.', truth: true, code: 'signe', why: '16/20 − 15/20.' },
    { claim: '5/7 − 2/3 = 3/4', ar: '5/7 − 2/3 = 3/4', truth: false, code: 'numer', why: '15/21 − 14/21 = 1/21.' },
  ],
  ensemble: {
    intro: 'Comparons ensemble :', expr: 'a = 3/5   et   b = 5/8',
    steps: [
      { type: 'num', q: 'A. 3/5 = ?/40', ans: 24, traps: [[3, 'denom']], hint: '× 8.' },
      { type: 'num', q: 'B. a − b = 24/40 − 25/40 = …', ans: -1 / 40, traps: [[1 / 40, 'ordre']], hint: '24 − 25.' },
      { type: 'mcq', q: 'C. Donc…', options: [['3/5 < 5/8', ''], ['3/5 > 5/8', 'signe']] },
    ],
  },
  practice: {
    prompt: 'Calcule a − b (fraction simplifiée).', newLabel: 'Nouvelle comparaison',
    levels: [
      { label: 'Niveau 1 · Même dénominateur ou multiple', make(R) { return retry(R => { const a = irr(R, 2, 6), k = R.int(1, 3); let n; do n = R.int(1, a[1] * k * 2); while (gcd(n, a[1] * k) !== 1); return mkD(a, [n, a[1] * k], 'Réduis au même dénominateur.'); }, R); } },
      { label: 'Niveau 2 · Dénominateurs différents', make(R) { return retry(R => { const a = irr(R, 2, 9), b = irr(R, 2, 9); if (a[1] === b[1]) return null; return mkD(a, b, 'Dénominateur commun, puis soustraction.'); }, R); } },
      { label: 'Niveau 3 · Avec des négatifs', make(R) { return retry(R => { const a = irr(R, 2, 9), b = irr(R, 2, 9); if (a[1] === b[1]) return null; return mkD([R.pick([1, -1]) * a[0], a[1]], [-b[0], b[1]], 'a − (−b) = a + b.'); }, R); } },
    ],
  },
  life: {
    q: 'Deux bouteilles d’huile : A contient 3/4 L, B contient 7/10 L. Calcule A − B, en L.',
    ar: 'قنينتا زيت: A فيها 3/4 L و B فيها 7/10 L. احسب A − B باللتر.',
    label: 'A − B', unit: 'L', ans: 1 / 20, ansText: '1/20', irr: 'simpl', traps: [[-1 / 20, 'ordre'], [4 / 6, 'numer']],
    hint: '15/20 − 14/20.',
  },
  check: [
    { type: 'mcq', q: 'Pour comparer a et b, on étudie…', ar: 'لمقارنة a و b ندرس…', options: [['le signe de a − b', ''], ['le signe de a + b', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'a − b = 0. Donc…', ar: 'a − b = 0. إذن…', options: [['a = b', ''], ['a > b', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Compare x + 3 et x + 7 : calcule (x + 3) − (x + 7).', label: 'Différence', ans: -4,
    hint: 'Les x s’annulent.' },
  summary: [
    { text: 'Je calcule a − b.', from: ['p0', 'ret0'] },
    { text: 'Je compare des fractions de dénominateurs différents.', from: ['p1', 'c2'] },
    { text: 'Je compare avec des négatifs.', from: ['p2', 'c3'] },
    { text: 'Je conclus avec le signe.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
