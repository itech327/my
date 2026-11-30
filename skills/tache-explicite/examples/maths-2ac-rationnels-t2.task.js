/* TASK:BEGIN · the only block that changes from one task to another */
// fractions as [numerator, denominator], denominator > 0
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const lcm = (a, b) => a / gcd(a, b) * b;
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fv = f => f[0] / f[1];
const fs = f => { const [n, d] = F(f[0], f[1]); return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const fp = f => f[0] < 0 ? `(${fs(f)})` : fs(f);   // a negative operand after a sign gets parentheses
function irr(R, dmin, dmax, sign = 1) {
  for (;;) { const d = R.int(dmin, dmax), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1 && n % d) return [sign * n, d]; }
}
const sg = R => R.pick([1, -1]);
// a op b, op '+' or '−', with the classic slips as traps
function mkS(a, op, b, hint) {
  const s = op === '+' ? 1 : -1, D = lcm(a[1], b[1]);
  const res = F(a[0] * (D / a[1]) + s * b[0] * (D / b[1]), D);
  const traps = [
    [(a[0] + s * b[0]) / (a[1] + b[1]), 'denom'],                    // numerators together, denominators together
    [(a[0] + s * b[0]) / D, 'numer'],                                // common denominator, numerators not multiplied
  ];
  if (b[0] < 0 && op === '−') traps.push([fv(a) - s * fv(b), 'signe']);           // « − (−) » read as « − »
  if (a[1] === b[1]) traps.push([(a[0] + s * b[0]) / (2 * a[1]), 'denom']);
  return numQ({ expr: `${fs(a)} ${op} ${fp(b)}`, ans: fv(res), ansText: fs(res), traps, hint });
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Nombres rationnels',
    tache: 2, total: 3,
    title: 'Additionner et soustraire des rationnels',
    titleAr: 'جمع وطرح أعداد جذرية',
    objective: 'Calculer une somme ou une différence de deux rationnels, avec les signes, et donner le résultat simplifié.',
    objectiveAr: 'حساب مجموع أو فرق عددين جذريين مع الإشارات، وإعطاء النتيجة مختزلة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    denom: { fr: 'On n’additionne jamais les dénominateurs. On réduit au même dénominateur, puis on additionne seulement les numérateurs : 1/4 + 2/4 = 3/4.', ar: 'لا نجمع المقامات أبدًا. نوحد المقامات ثم نجمع البسوط فقط: 1/4 + 2/4 = 3/4.' },
    numer: { fr: 'En changeant le dénominateur, il faut multiplier aussi le numérateur par le même nombre : 2/3 = 8/12, pas 2/12.', ar: 'عند تغيير المقام نضرب البسط أيضًا في نفس العدد: 2/3 = 8/12 وليس 2/12.' },
    signe: { fr: 'Soustraire un nombre négatif revient à ajouter son opposé : a − (−b) = a + b.', ar: 'طرح عدد سالب يعني إضافة مقابله: a − (−b) = a + b.' },
    commun: { fr: 'Le dénominateur commun est un multiple des deux dénominateurs. Le plus petit est le plus pratique.', ar: 'المقام المشترك مضاعف للمقامين معًا، والأصغر هو الأنسب.' },
    simpl: { fr: 'Pour simplifier, on divise le numérateur et le dénominateur par le même nombre.', ar: 'للاختزال نقسم البسط والمقام على نفس العدد.' },
    relatif: { fr: 'Revois la somme de deux relatifs : −5 + 3 = −2, −5 − 3 = −8.', ar: 'راجع مجموع عددين نسبيين: −5 + 3 = −2 و −5 − 3 = −8.' },
  },
  keywords: [
    { fr: 'Somme', ar: 'مجموع', def: 'Le résultat d’une addition.', ex: '1/6 + 1/3 = 1/2' },
    { fr: 'Différence', ar: 'فرق', def: 'Le résultat d’une soustraction.', ex: '3/4 − 1/4 = 1/2' },
    { fr: 'Dénominateur commun', ar: 'مقام مشترك', def: 'Un multiple commun des dénominateurs.', ex: '12 pour 4 et 6' },
    { fr: 'Réduire au même dénominateur', ar: 'توحيد المقامات', def: 'Écrire les fractions avec le dénominateur commun.', ex: '3/4 = 9/12' },
    { fr: 'Simplifier', ar: 'اختزال', def: 'Diviser haut et bas par un diviseur commun.', ex: '9/12 = 3/4' },
    { fr: 'Opposé', ar: 'مقابل', def: 'Soustraire un nombre, c’est ajouter son opposé.', ex: '2 − (−3) = 2 + 3' },
  ],
  prepare: [
    { q: 'Calcule −7 + 4.', ar: 'احسب −7 + 4.', options: [['−3', ''], ['−11', 'relatif'], ['3', 'relatif']] },
    { q: 'Complète : 2/3 = …/15', ar: 'أتمم: 2/3 = …/15', options: [['10', ''], ['2', 'numer'], ['14', 'numer']] },
    { q: 'Quel est le plus petit multiple commun de 4 et 6 ?', ar: 'ما أصغر مضاعف مشترك لـ 4 و 6؟', options: [['12', ''], ['24', 'commun'], ['10', 'commun']] },
  ],
  target: {
    task: 'Additionner ou soustraire deux nombres rationnels, puis simplifier le résultat.',
    ar: 'جمع أو طرح عددين جذريين ثم اختزال النتيجة.',
    criteria: ['Je réduis au même dénominateur, en multipliant haut et bas.', 'J’additionne ou je soustrais les numérateurs seulement.', 'Je donne le résultat simplifié, avec le bon signe.'],
    method: ['Transformer une soustraction d’un négatif en addition.', 'Chercher le plus petit dénominateur commun.', 'Écrire les fractions avec ce dénominateur.', 'Calculer les numérateurs, garder le dénominateur, simplifier.'],
  },
  retiens: [
    { title: 'Même dénominateur', ar: 'نفس المقام', lines: ['On garde le dénominateur.', 'On additionne ou on soustrait les numérateurs.', 'Exemple : 5/7 − 9/7 = −4/7.'],
      check: { q: 'Calcule 3/8 + 7/8.', ar: 'احسب 3/8 + 7/8.', options: [['10/8 = 5/4', ''], ['10/16', 'denom']] } },
    { title: 'Dénominateurs différents', ar: 'مقامات مختلفة', lines: ['On cherche un dénominateur commun : 12 pour 4 et 6.', 'On multiplie haut et bas : 3/4 = 9/12 et 1/6 = 2/12.', 'On calcule : 9/12 − 2/12 = 7/12.'],
      check: { q: 'Calcule 1/2 + 1/3.', ar: 'احسب 1/2 + 1/3.', options: [['5/6', ''], ['2/5', 'denom'], ['2/6', 'numer']] },
      blanks: [
        { text: 'Pour additionner deux fractions, on additionne {0}.', answers: [0], code: 'denom' },
        { text: 'Pour écrire 3/5 avec le dénominateur 20, on multiplie {0} par 4.', answers: [2], code: 'numer' },
        { text: 'Soustraire −2/9, c’est {0} 2/9.', answers: [4], code: 'signe' },
      ],
      bank: ['les numérateurs seulement', 'les numérateurs et les dénominateurs', 'le haut et le bas', 'le bas seulement', 'ajouter', 'soustraire'] },
  ],
  example: {
    intro: 'Calculer :', expr: '5/6 − (−3/4)',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Que devient « − (−3/4) » ?', options: [['+ 3/4', ''], ['− 3/4', 'signe']] }, op: 'opposé', lines: ['5/6 − (−3/4) = 5/6 + 3/4'], why: 'Soustraire un négatif, c’est ajouter son opposé.' },
        { predict: { q: 'Quel dénominateur commun ?', options: [['12', ''], ['10', 'commun']] }, op: '× 2 · × 3', lines: ['= 10/12 + 9/12'], why: '5/6 = 10/12 (× 2 en haut et en bas) ; 3/4 = 9/12 (× 3).' },
        { predict: { q: '10/12 + 9/12 = ?', options: [['19/12', ''], ['19/24', 'denom']] }, op: '+', lines: ['= 19/12'], why: 'On garde 12, on additionne 10 + 9.' },
        { lines: ['5/6 − (−3/4) = 19/12'], why: '19 et 12 n’ont pas de diviseur commun : la fraction est déjà simplifiée.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2/5 + 1/3 = 3/8', ar: '2/5 + 1/3 = 3/8', truth: false, code: 'denom', why: '2/5 + 1/3 = 6/15 + 5/15 = 11/15.' },
    { claim: '3/4 = 3/12, car on multiplie le dénominateur par 3.', ar: '3/4 = 3/12 لأننا نضرب المقام في 3.', truth: false, code: 'numer', why: 'il faut aussi multiplier le numérateur : 3/4 = 9/12.' },
    { claim: '1/2 − (−1/2) = 1', ar: '1/2 − (−1/2) = 1', truth: true, code: 'signe', why: '1/2 + 1/2 = 1.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '−2/3 + 5/9',
    steps: [
      { type: 'mcq', q: 'A. Quel dénominateur commun ?', options: [['9', ''], ['12', 'commun'], ['27', 'commun']] },
      { type: 'num', q: 'B. −2/3 = −?/9. Le numérateur (avec son signe) est…', ans: -6, traps: [[-2, 'numer'], [6, 'relatif']], hint: '9 = 3 × 3 : multiplie aussi −2 par 3.' },
      { type: 'num', q: 'C. −6/9 + 5/9 = … (écris la fraction)', ans: -1 / 9, traps: [[-1 / 18, 'denom'], [-11 / 9, 'relatif'], [1 / 9, 'relatif']], hint: '−6 + 5 = −1, et on garde 9.' },
    ],
  },
  practice: {
    prompt: 'Calcule et simplifie. Écris une fraction, par exemple −7/12.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Même dénominateur', make(R) {
        return retry(R => { const d = R.int(3, 12); let n1, n2; do { n1 = R.int(-15, 15); n2 = R.int(1, 15); } while (!n1 || gcd(n1, d) !== 1 || gcd(n2, d) !== 1);
          return mkS([n1, d], R.pick(['+', '−']), [sg(R) * n2, d], 'On garde le dénominateur, on calcule les numérateurs.'); }, R);
      } },
      { label: 'Niveau 2 · Un dénominateur multiple de l’autre', make(R) {
        return retry(R => { const a = irr(R, 2, 6, sg(R)), k = R.int(2, 4); let n; do n = R.int(1, a[1] * k * 2); while (gcd(n, a[1] * k) !== 1);
          return mkS(a, R.pick(['+', '−']), [sg(R) * n, a[1] * k], `Le dénominateur commun est ${a[1] * k}.`); }, R);
      } },
      { label: 'Niveau 3 · Dénominateurs différents, signes', make(R) {
        return retry(R => { let a, b; do { a = irr(R, 2, 9, sg(R)); b = irr(R, 2, 9, -1); } while (a[1] === b[1] || (a[1] % b[1] === 0) || (b[1] % a[1] === 0));
          return mkS(a, R.pick(['+', '−']), b, 'D’abord le signe : − (−) donne +. Puis un dénominateur commun.'); }, R);
      } },
    ],
  },
  life: {
    q: 'Dans une bouteille d’huile d’argan, Fatima utilise 1/4 de la bouteille pour un plat et 1/6 pour un autre. Quelle fraction de la bouteille a-t-elle utilisée en tout ?',
    ar: 'استعملت فاطمة 1/4 قنينة زيت أركان لطبق و 1/6 منها لطبق آخر. ما الكسر الذي استعملته في المجموع؟',
    label: 'Fraction utilisée', ans: 5 / 12, ansText: '5/12', traps: [[2 / 10, 'denom'], [2 / 12, 'numer']],
    hint: '1/4 = 3/12 et 1/6 = 2/12.',
  },
  check: [
    { type: 'mcq', q: 'Pour calculer 3/4 + 5/6, on commence par…', ar: 'لحساب 3/4 + 5/6 نبدأ بـ…', options: [['écrire 9/12 + 10/12', ''], ['calculer 8/10', 'denom'], ['écrire 3/12 + 5/12', 'numer']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '−1/3 − (−1/6) = ?', ar: '−1/3 − (−1/6) = ؟', options: [['−1/6', ''], ['−1/2', 'signe'], ['0', 'denom']] },
  ],
  pass: 4,
  challenge: { text: 'Trois fractions à la suite. Cherche un dénominateur commun aux trois.', expr: '1/2 − 2/3 + 5/4', ans: 13 / 12, ansText: '13/12',
    hint: '6/12 − 8/12 + 15/12.' },
  summary: [
    { text: 'J’additionne les numérateurs seulement, avec le même dénominateur.', from: ['p0', 'ret0'] },
    { text: 'Je réduis au même dénominateur en multipliant haut et bas.', from: ['p1', 'c2'] },
    { text: 'Je transforme − (−) en +.', from: ['p2', 'c3'] },
    { text: 'Je simplifie le résultat.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
