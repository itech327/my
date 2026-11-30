/* TASK:BEGIN · the only block that changes from one task to another */
// fractions as [numerator, denominator], denominator > 0
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fv = f => f[0] / f[1];
const fs = f => { const [n, d] = F(f[0], f[1]); return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const fp = f => f[0] < 0 ? `(${fs(f)})` : fs(f);
function irr(R, dmin, dmax, sign = 1) {
  for (;;) { const d = R.int(dmin, dmax), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1 && n % d) return [sign * n, d]; }
}
const sg = R => R.pick([1, -1]);
// product: a × b ; traps: wrong sign, cross product
function mkP(a, b, hint) {
  const res = F(a[0] * b[0], a[1] * b[1]);
  return numQ({ expr: `${fs(a)} × ${fp(b)}`, ans: fv(res), ansText: fs(res), hint,
    traps: [[-fv(res), 'signe'], [(a[0] * b[1]) / (a[1] * b[0]), 'croix']] });
}
// quotient: a ÷ b ; traps: no inverse, the wrong fraction inverted, wrong sign
function mkQ(a, b, hint) {
  const res = F(a[0] * b[1], a[1] * b[0]);
  return numQ({ expr: `${fs(a)} ÷ ${fp(b)}`, ans: fv(res), ansText: fs(res), hint,
    traps: [[fv(a) * fv(b), 'inverse'], [(a[1] * b[0]) / (a[0] * b[1]), 'inverse'], [-fv(res), 'signe']] });
}
// an integer and a fraction
function mkN(n, a, op, hint) {
  if (op === '×') { const res = F(n * a[0], a[1]);
    return numQ({ expr: `${n < 0 ? '−' + -n : n} × ${fp(a)}`, ans: fv(res), ansText: fs(res), hint, traps: [[fv(a), 'entier'], [-fv(res), 'signe']] }); }
  const res = F(a[0], a[1] * n);
  return numQ({ expr: `${fs(a)} ÷ ${n < 0 ? '(−' + -n + ')' : n}`, ans: fv(res), ansText: fs(res), hint, traps: [[fv(a) * n, 'inverse'], [-fv(res), 'signe']] });
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Nombres rationnels',
    tache: 3, total: 3,
    title: 'Multiplier et diviser des rationnels',
    titleAr: 'ضرب وقسمة أعداد جذرية',
    objective: 'Calculer un produit ou un quotient de rationnels, avec la règle des signes, et simplifier.',
    objectiveAr: 'حساب جداء أو خارج أعداد جذرية مع قاعدة الإشارات، ثم الاختزال.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Règle des signes : deux signes pareils donnent +, deux signes contraires donnent −. (−) × (−) = +.', ar: 'قاعدة الإشارات: إشارتان متماثلتان تعطيان +، وإشارتان مختلفتان تعطيان −. (−) × (−) = +.' },
    croix: { fr: 'Pour multiplier, on multiplie numérateur par numérateur et dénominateur par dénominateur. On ne croise pas.', ar: 'للضرب نضرب البسط في البسط والمقام في المقام. لا نضرب بشكل متقاطع.' },
    inverse: { fr: 'Diviser par une fraction, c’est multiplier par son inverse : on retourne la DEUXIÈME fraction. a/b ÷ c/d = a/b × d/c.', ar: 'القسمة على كسر هي الضرب في مقلوبه: نقلب الكسر الثاني فقط. a/b ÷ c/d = a/b × d/c.' },
    entier: { fr: 'Un entier n s’écrit n/1. Donc n × a/b = (n × a)/b : on ne multiplie pas le dénominateur.', ar: 'العدد الصحيح n يُكتب n/1. إذن n × a/b = (n × a)/b: لا نضرب المقام.' },
    denom: { fr: 'Pour multiplier, pas besoin de dénominateur commun : c’est pour l’addition.', ar: 'في الضرب لا نحتاج إلى توحيد المقامات: ذلك للجمع.' },
    simpl: { fr: 'Simplifie avant ou après : on divise haut et bas par le même nombre.', ar: 'اختزل قبل الحساب أو بعده: نقسم البسط والمقام على نفس العدد.' },
  },
  keywords: [
    { fr: 'Produit', ar: 'جداء', def: 'Le résultat d’une multiplication.', ex: '2/3 × 4/5 = 8/15' },
    { fr: 'Quotient', ar: 'خارج', def: 'Le résultat d’une division.', ex: '1/2 ÷ 3 = 1/6' },
    { fr: 'Inverse', ar: 'مقلوب', def: 'On échange numérateur et dénominateur.', ex: 'l’inverse de −3/7 est −7/3' },
    { fr: 'Règle des signes', ar: 'قاعدة الإشارات', def: 'Mêmes signes : +. Signes contraires : −.', ex: '(−2) × (−5) = 10' },
    { fr: 'Simplifier', ar: 'اختزال', def: 'Diviser haut et bas par un diviseur commun.', ex: '6/15 = 2/5' },
    { fr: 'Facteur', ar: 'عامل', def: 'Chacun des nombres d’un produit.', ex: '3 et 4/7 dans 3 × 4/7' },
  ],
  prepare: [
    { q: 'Calcule (−6) × (−4).', ar: 'احسب (−6) × (−4).', options: [['24', ''], ['−24', 'signe'], ['−10', 'signe']] },
    { q: 'Simplifie 12/18.', ar: 'اختزل 12/18.', options: [['2/3', ''], ['6/9, c’est fini', 'simpl'], ['12/18 ne se simplifie pas', 'simpl']] },
    { q: 'L’inverse de 5/2 est…', ar: 'مقلوب 5/2 هو…', options: [['2/5', ''], ['−5/2', 'inverse'], ['5/2', 'inverse']] },
  ],
  target: {
    task: 'Multiplier ou diviser des nombres rationnels, puis simplifier le résultat.',
    ar: 'ضرب أو قسمة أعداد جذرية ثم اختزال النتيجة.',
    criteria: ['Je trouve d’abord le signe du résultat.', 'Je multiplie haut par haut, bas par bas ; pour diviser, je retourne la deuxième fraction.', 'Je donne le résultat simplifié.'],
    method: ['Le signe : compter les facteurs négatifs.', 'Diviser : remplacer par × l’inverse de la deuxième fraction.', 'Multiplier les numérateurs et les dénominateurs.', 'Simplifier.'],
  },
  retiens: [
    { title: 'Le produit', ar: 'الجداء', lines: ['a/b × c/d = (a × c)/(b × d).', 'Pas de dénominateur commun pour multiplier.', 'Le signe : mêmes signes +, signes contraires −.'],
      check: { q: 'Calcule (−2/3) × 5/7.', ar: 'احسب (−2/3) × 5/7.', options: [['−10/21', ''], ['10/21', 'signe'], ['−14/15', 'croix']] } },
    { title: 'Le quotient', ar: 'الخارج', lines: ['Diviser par c/d, c’est multiplier par d/c.', 'On ne retourne que la deuxième fraction.', 'a/b ÷ n = a/(b × n), car l’inverse de n est 1/n.'],
      check: { q: 'Calcule 3/4 ÷ 2/5.', ar: 'احسب 3/4 ÷ 2/5.', options: [['15/8', ''], ['6/20', 'inverse'], ['8/15', 'inverse']] },
      blanks: [
        { text: 'Pour diviser par 2/7, on multiplie par {0}.', answers: [0], code: 'inverse' },
        { text: '(−3/5) × (−1/2) est {0}.', answers: [2], code: 'signe' },
        { text: 'Pour multiplier deux fractions, on {0} les dénominateurs.', answers: [4], code: 'denom' },
      ],
      bank: ['7/2', '−2/7', 'positif', 'négatif', 'multiplie', 'met au même'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−4/9) ÷ (−2/3)',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Le signe du résultat ?', options: [['+, deux négatifs', ''], ['−', 'signe']] }, op: 'signe', lines: ['(−) ÷ (−) donne +'], why: 'Deux signes pareils : le résultat est positif.' },
        { predict: { q: 'On remplace ÷ (−2/3) par…', options: [['× (−3/2)', ''], ['× (−2/3), sans rien changer', 'inverse'], ['on retourne −4/9', 'inverse']] }, op: '× inverse', lines: ['= (−4/9) × (−3/2)'], why: 'On retourne seulement la deuxième fraction.' },
        { op: '×', lines: ['= (4 × 3)/(9 × 2) = 12/18'], why: 'Haut par haut, bas par bas, signe +.' },
        { lines: ['= 2/3'], why: '12 et 18 se divisent par 6.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2/3 × 4/5 = 10/12', ar: '2/3 × 4/5 = 10/12', truth: false, code: 'croix', why: 'on multiplie 2 × 4 et 3 × 5 : 8/15.' },
    { claim: '1/2 ÷ 1/4 = 2', ar: '1/2 ÷ 1/4 = 2', truth: true, code: 'inverse', why: '1/2 × 4/1 = 4/2 = 2 : il y a deux quarts dans une demie.' },
    { claim: '3 × 2/7 = 6/21', ar: '3 × 2/7 = 6/21', truth: false, code: 'entier', why: '3 = 3/1, donc 3 × 2/7 = 6/7.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '5/6 ÷ (−10/9)',
    steps: [
      { type: 'mcq', q: 'A. Le signe du résultat ?', options: [['−', ''], ['+', 'signe']] },
      { type: 'mcq', q: 'B. On écrit…', options: [['5/6 × (−9/10)', ''], ['6/5 × (−10/9)', 'inverse'], ['5/6 × (−10/9)', 'inverse']] },
      { type: 'num', q: 'C. Le résultat simplifié est… (écris la fraction)', ans: -3 / 4, traps: [[3 / 4, 'signe'], [-50 / 54, 'inverse']], hint: '5 × 9 = 45 et 6 × 10 = 60 ; 45/60 = 3/4.' },
    ],
  },
  practice: {
    prompt: 'Calcule et simplifie. Écris une fraction, par exemple −7/12.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Produits', make(R) {
        return retry(R => mkP(irr(R, 2, 9, sg(R)), irr(R, 2, 9, sg(R)), 'Le signe d’abord, puis haut par haut et bas par bas.'), R);
      } },
      { label: 'Niveau 2 · Quotients', make(R) {
        return retry(R => mkQ(irr(R, 2, 9, sg(R)), irr(R, 2, 9, sg(R)), 'Retourne la deuxième fraction, puis multiplie.'), R);
      } },
      { label: 'Niveau 3 · Avec un entier', make(R) {
        let n; do n = R.int(-6, 6); while (Math.abs(n) < 2);
        return retry(R => mkN(n, irr(R, 2, 9, sg(R)), R.pick(['×', '÷']), 'Un entier n s’écrit n/1.'), R);
      } },
    ],
  },
  life: {
    q: 'Un champ de 3/4 d’hectare près de Meknès est partagé en 6 parcelles égales. Quelle est l’aire d’une parcelle, en hectare ?',
    ar: 'حقل مساحته 3/4 هكتار قرب مكناس قُسّم إلى 6 قطع متساوية. ما مساحة قطعة واحدة بالهكتار؟',
    label: 'Aire d’une parcelle', unit: 'ha', ans: 1 / 8, ansText: '1/8', traps: [[9 / 2, 'inverse'], [3 / 4, 'entier']],
    hint: '3/4 ÷ 6 = 3/4 × 1/6.',
  },
  check: [
    { type: 'mcq', q: 'Le signe de (−1/2) × (−3/5) × (−2) est…', ar: 'إشارة (−1/2) × (−3/5) × (−2) هي…', options: [['−, trois facteurs négatifs', ''], ['+', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Diviser par −5/3, c’est multiplier par…', ar: 'القسمة على −5/3 هي الضرب في…', options: [['−3/5', ''], ['3/5', 'signe'], ['−5/3', 'inverse']] },
  ],
  pass: 4,
  challenge: { text: 'Un produit et un quotient : simplifie le plus tôt possible.', expr: '(−7/12) × 18/35 ÷ (−3/10)', ans: 1, ansText: '1',
    hint: '(−7/12) × 18/35 = −3/10, et −3/10 ÷ (−3/10) = 1.' },
  summary: [
    { text: 'Je multiplie haut par haut, bas par bas.', from: ['p0', 'ret0'] },
    { text: 'Pour diviser, je multiplie par l’inverse de la deuxième fraction.', from: ['p1', 'c2'] },
    { text: 'J’applique la règle des signes.', from: ['c1', 'c0'] },
    { text: 'Je calcule avec un entier et je simplifie.', from: ['p2', 'c3'] },
  ],
};
/* TASK:END */
