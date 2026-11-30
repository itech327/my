/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fs = (n, d) => d === 1 ? String(n) : `${n}/${d}`;
function irr(R, dmin, dmax, max = 2) {   // an irreducible fraction n/d, 0 < n < max·d, not an integer
  for (;;) { const d = R.int(dmin, dmax), n = R.int(1, max * d - 1); if (gcd(n, d) === 1 && n % d) return [n, d]; }
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les fractions',
    tache: 1, total: 3,
    title: 'Fractions égales, simplifier, comparer',
    titleAr: 'كسور متساوية، الاختزال، المقارنة',
    objective: 'Écrire une fraction égale, rendre une fraction irréductible, et comparer deux fractions.',
    objectiveAr: 'كتابة كسر مساوٍ، وجعل كسر غير قابل للاختزال، ومقارنة كسرين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    hautbas: { fr: 'On multiplie (ou on divise) le numérateur ET le dénominateur par le même nombre. Sinon la fraction change.', ar: 'نضرب (أو نقسم) البسط والمقام معًا في نفس العدد. وإلا يتغيّر الكسر.' },
    ajout: { fr: 'On n’ajoute pas le même nombre en haut et en bas : 1/2 et 3/4 ne sont pas égales. On multiplie.', ar: 'لا نضيف نفس العدد للبسط والمقام: 1/2 و 3/4 ليسا متساويين. نضرب.' },
    pasfini: { fr: 'C’est juste mais pas fini : la fraction se simplifie encore. Divise par le plus grand diviseur commun.', ar: 'صحيح لكن لم ينته: الكسر ما زال قابلًا للاختزال. اقسم على أكبر قاسم مشترك.' },
    numer: { fr: 'Quand les dénominateurs sont différents, on ne compare pas les numérateurs seuls. On met au même dénominateur.', ar: 'إذا اختلف المقامان لا نقارن البسطين وحدهما. نوحّد المقامات.' },
    denom: { fr: 'Un plus grand dénominateur fait des parts plus petites : 1/8 < 1/3.', ar: 'المقام الأكبر يعطي أجزاء أصغر: 1/8 < 1/3.' },
    table: { fr: 'Revois les tables de multiplication.', ar: 'راجع جداول الضرب.' },
  },
  keywords: [
    { fr: 'Fraction', ar: 'كسر', def: 'a/b : on partage en b parts et on en prend a.', ex: '3/4' },
    { fr: 'Numérateur', ar: 'بسط', def: 'Le nombre du haut : les parts prises.', ex: '3 dans 3/4' },
    { fr: 'Dénominateur', ar: 'مقام', def: 'Le nombre du bas : en combien de parts.', ex: '4 dans 3/4' },
    { fr: 'Fractions égales', ar: 'كسور متساوية', def: 'Haut et bas multipliés par le même nombre.', ex: '3/4 = 6/8' },
    { fr: 'Simplifier', ar: 'اختزال', def: 'Diviser haut et bas par un même diviseur.', ex: '6/8 = 3/4' },
    { fr: 'Irréductible', ar: 'غير قابل للاختزال', def: 'On ne peut plus simplifier.', ex: '3/4' },
  ],
  prepare: [
    { q: 'Combien font 7 × 6 ?', ar: 'كم يساوي 7 × 6؟', options: [['42', ''], ['36', 'table'], ['48', 'table']] },
    { q: 'Quel nombre divise à la fois 12 et 18 ?', ar: 'أي عدد يقسم 12 و 18 معًا؟', options: [['6', ''], ['4', 'table'], ['5', 'table']] },
    { q: 'Sur une pizza coupée en 8, on mange 3 parts. Quelle fraction ?', ar: 'بيتزا مقسمة إلى 8 أجزاء أكلنا منها 3. ما الكسر؟', options: [['3/8', ''], ['8/3', 'hautbas'], ['3/5', 'denom']] },
  ],
  target: {
    task: 'Écrire des fractions égales, simplifier une fraction, comparer deux fractions.',
    ar: 'كتابة كسور متساوية، واختزال كسر، ومقارنة كسرين.',
    criteria: ['Je fais toujours la même opération en haut et en bas.', 'Je simplifie jusqu’à ce que ce soit irréductible.', 'Pour comparer, je mets au même dénominateur.'],
    method: ['Chercher par quoi on multiplie (ou divise) le dénominateur.', 'Faire la même chose au numérateur.', 'Pour simplifier : diviser par un diviseur commun, recommencer si besoin.', 'Pour comparer : même dénominateur, puis comparer les numérateurs.'],
  },
  retiens: [
    { title: 'Fractions égales', ar: 'كسور متساوية', lines: ['On ne change pas une fraction en multipliant haut et bas par le même nombre : 2/5 = 6/15.', 'Ni en divisant haut et bas par le même nombre : 12/16 = 3/4.', 'Une fraction est irréductible quand haut et bas n’ont plus de diviseur commun.'],
      check: { q: '4/7 = ?/21', ar: '4/7 = ?/21', options: [['12', ''], ['4', 'hautbas'], ['18', 'ajout']] } },
    { title: 'Comparer', ar: 'المقارنة', lines: ['Même dénominateur : la plus grande a le plus grand numérateur.', 'Sinon, on met au même dénominateur : 2/3 = 10/15 et 3/5 = 9/15.', 'Donc 2/3 > 3/5.'],
      check: { q: 'Quelle est la plus grande : 5/8 ou 3/4 ?', ar: 'أيهما أكبر: 5/8 أم 3/4؟', options: [['3/4, car 3/4 = 6/8', ''], ['5/8, car 5 > 3', 'numer'], ['5/8, car 8 > 4', 'denom']] },
      blanks: [
        { text: 'Pour passer de 3/4 à ?/12, je multiplie {0} par 3.', answers: [0], code: 'hautbas' },
        { text: '10/15 n’est pas fini : je divise encore par {0}.', answers: [2], code: 'pasfini' },
        { text: 'Entre 1/5 et 1/9, la plus grande est {0}.', answers: [4], code: 'denom' },
      ],
      bank: ['le haut et le bas', 'le bas seulement', '5', '3', '1/5', '1/9'] },
  ],
  example: {
    intro: 'Rendre irréductible :', expr: '36/48',
    methods: [
      { name: 'Par étapes', ar: 'على مراحل', steps: [
        { predict: { q: 'Par quel nombre diviser d’abord ?', options: [['2, ou 3, ou 4… un diviseur commun', ''], ['5', 'table']] }, op: '÷ 4', lines: ['36/48 = 9/12'], why: '36 ÷ 4 = 9 et 48 ÷ 4 = 12.' },
        { predict: { q: '9/12, c’est fini ?', options: [['Non, 9 et 12 se divisent par 3', ''], ['Oui', 'pasfini']] }, op: '÷ 3', lines: ['9/12 = 3/4'], why: '9 ÷ 3 = 3 et 12 ÷ 3 = 4.' },
        { lines: ['36/48 = 3/4'], why: '3 et 4 n’ont plus de diviseur commun. En divisant tout de suite par 12, on arrive au même résultat.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2/3 = 4/5, on a ajouté 2 en haut et en bas.', ar: '2/3 = 4/5، أضفنا 2 للبسط والمقام.', truth: false, code: 'ajout', why: '2/3 = 4/6 : on multiplie par 2, on n’ajoute pas.' },
    { claim: '18/24 = 9/12, c’est irréductible.', ar: '18/24 = 9/12، وهو غير قابل للاختزال.', truth: false, code: 'pasfini', why: '9/12 = 3/4 : on peut encore diviser par 3.' },
    { claim: '2/7 < 2/5', ar: '2/7 < 2/5', truth: true, code: 'denom', why: 'des septièmes sont plus petits que des cinquièmes.' },
  ],
  ensemble: {
    intro: 'Comparons ensemble :', expr: '5/6   et   7/9',
    steps: [
      { type: 'mcq', q: 'A. Quel dénominateur commun ?', options: [['18', ''], ['15', 'ajout'], ['9', 'hautbas']] },
      { type: 'num', q: 'B. 5/6 = ?/18. Le numérateur est…', ans: 15, traps: [[5, 'hautbas'], [17, 'ajout']], hint: '6 × 3 = 18 : multiplie 5 par 3.' },
      { type: 'num', q: 'C. 7/9 = ?/18. Le numérateur est…', ans: 14, traps: [[7, 'hautbas'], [16, 'ajout']], hint: '9 × 2 = 18.' },
    ],
  },
  practice: {
    prompt: 'Écris le nombre demandé.', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · Compléter', make(R) {
        const [n, d] = irr(R, 2, 9), k = R.int(2, 7);
        return numQ({ expr: `${n}/${d} = ?/${d * k}`, label: 'Numérateur', ans: n * k, traps: [[n, 'hautbas'], [n + d * k - d, 'ajout']], hint: `${d} × ${k} = ${d * k} : multiplie aussi ${n} par ${k}.` });
      } },
      { label: 'Niveau 2 · Simplifier', make(R) {
        const [n, d] = irr(R, 2, 9), k = R.pick([4, 6, 8, 9, 10, 12]);
        const traps = [[n / (d * k), 'hautbas'], [n * k / d, 'hautbas']];   // only one of the two divided
        return numQ({ expr: `${n * k}/${d * k}`, label: 'Fraction irréductible', ans: n / d, ansText: fs(n, d), irr: 'pasfini', traps, hint: `${n * k} et ${d * k} se divisent tous les deux par ${k}.` });
      } },
      { label: 'Niveau 3 · Comparer', make(R) {
        return retry(R => { const a = irr(R, 2, 9, 1), b = irr(R, 2, 9, 1); if (a[0] * b[1] === b[0] * a[1] || a[1] === b[1]) return null;
          const big = a[0] / a[1] > b[0] / b[1] ? a : b, small = big === a ? b : a, traps = [];
          if (small[0] > big[0]) traps.push([small[0] / small[1], 'numer']); else if (small[1] > big[1]) traps.push([small[0] / small[1], 'denom']);
          return numQ({ expr: `${fs(...a)}   ;   ${fs(...b)}`, label: 'La plus grande', text: 'Écris la plus grande des deux fractions.', ans: big[0] / big[1], ansText: fs(...big), traps, hint: 'Mets au même dénominateur.' }); }, R);
      } },
    ],
  },
  life: {
    q: 'Youssef a lu 12 pages sur 30 de son livre. Écris, en fraction irréductible, la part lue par Youssef.',
    ar: 'قرأ يوسف 12 صفحة من 30 من كتابه. اكتب على شكل كسر غير قابل للاختزال الجزء الذي قرأه يوسف.',
    label: 'Part lue', ans: 2 / 5, ansText: '2/5', irr: 'pasfini', traps: [[30 / 12, 'hautbas']],
    hint: '12/30 : divise haut et bas par 6.',
  },
  check: [
    { type: 'mcq', q: 'Quelle fraction est égale à 3/5 ?', ar: 'أي كسر يساوي 3/5؟', options: [['12/20', ''], ['5/7', 'ajout'], ['3/10', 'hautbas']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Range : 1/2 ; 2/5 ; 3/4', ar: 'رتّب: 1/2 ؛ 2/5 ؛ 3/4', options: [['2/5 < 1/2 < 3/4', ''], ['1/2 < 2/5 < 3/4', 'numer'], ['3/4 < 2/5 < 1/2', 'denom']] },
  ],
  pass: 4,
  challenge: { text: 'Écris en fraction irréductible : 84/126.', label: 'Fraction irréductible', ans: 2 / 3, ansText: '2/3', irr: 'pasfini',
    hint: '84 et 126 se divisent par 42.' },
  summary: [
    { text: 'J’écris des fractions égales en multipliant haut et bas.', from: ['p0', 'ret0'] },
    { text: 'Je simplifie jusqu’à la fraction irréductible.', from: ['p1', 'c2'] },
    { text: 'Je compare en mettant au même dénominateur.', from: ['p2', 'c3'] },
    { text: 'Je range des fractions.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
