/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const F = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fs = f => { const [n, d] = F(f[0], f[1]); return d === 1 ? String(n) : `${n}/${d}`; };
function irr(R, dmin, dmax, max = 2) { for (;;) { const d = R.int(dmin, dmax), n = R.int(1, max * d - 1); if (gcd(n, d) === 1 && n % d) return [n, d]; } }
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les fractions',
    tache: 3, total: 3,
    title: 'Multiplier des fractions, prendre une fraction d’une quantité',
    titleAr: 'ضرب الكسور، وأخذ كسر من كمية',
    objective: 'Calculer un produit de fractions et trouver, par exemple, les 3/4 de 60 DH.',
    objectiveAr: 'حساب جداء كسور، وإيجاد مثلًا 3/4 من 60 درهمًا.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    commun: { fr: 'Pas besoin de même dénominateur pour multiplier : on multiplie haut par haut et bas par bas.', ar: 'لا نحتاج إلى توحيد المقامات في الضرب: نضرب البسط في البسط والمقام في المقام.' },
    croix: { fr: 'On ne croise pas : a/b × c/d = (a × c)/(b × d).', ar: 'لا نضرب بشكل متقاطع: a/b × c/d = (a × c)/(b × d).' },
    entier: { fr: 'Un entier n s’écrit n/1 : 3 × 2/7 = 6/7. On ne multiplie pas le dénominateur.', ar: 'العدد الصحيح n يُكتب n/1: 3 × 2/7 = 6/7. لا نضرب المقام.' },
    partie: { fr: 'Les 3/4 de 60 : on partage 60 en 4 (15), puis on prend 3 parts (45). Tu as pris une seule part, ou tu as oublié de partager.', ar: '3/4 من 60: نقسم 60 على 4 فنجد 15، ثم نأخذ 3 أجزاء فنجد 45. أخذت جزءًا واحدًا أو نسيت القسمة.' },
    pasfini: { fr: 'C’est juste mais pas fini : simplifie jusqu’à la fraction irréductible.', ar: 'صحيح لكن لم ينته: اختزل حتى يصبح الكسر غير قابل للاختزال.' },
    table: { fr: 'Revois les tables de multiplication.', ar: 'راجع جداول الضرب.' },
  },
  keywords: [
    { fr: 'Produit', ar: 'جداء', def: 'Le résultat d’une multiplication.', ex: '2/3 × 4/5 = 8/15' },
    { fr: 'Fraction d’une quantité', ar: 'كسر من كمية', def: 'a/b de Q = Q partagé en b, pris a fois.', ex: '2/5 de 30 = 12' },
    { fr: '« de » = ×', ar: '« من » تعني ×', def: 'Prendre une fraction de, c’est multiplier.', ex: '1/2 de 8 = 1/2 × 8' },
    { fr: 'Partager', ar: 'قسمة', def: 'Diviser en parts égales.', ex: '60 ÷ 4 = 15' },
    { fr: 'Simplifier avant', ar: 'الاختزال قبل الحساب', def: 'On peut simplifier en haut et en bas avant de multiplier.', ex: '3/4 × 8/9 = 2/3' },
    { fr: 'Irréductible', ar: 'غير قابل للاختزال', def: 'On ne peut plus simplifier.', ex: '2/3' },
  ],
  prepare: [
    { q: '60 ÷ 4 = ?', ar: '60 ÷ 4 = ؟', options: [['15', ''], ['14', 'table'], ['240', 'partie']] },
    { q: 'Simplifie 10/15.', ar: 'اختزل 10/15.', options: [['2/3', ''], ['5/15', 'pasfini'], ['10/5', 'pasfini']] },
    { q: 'La moitié de 18 ?', ar: 'نصف 18؟', options: [['9', ''], ['36', 'partie'], ['6', 'table']] },
  ],
  target: {
    task: 'Multiplier des fractions et calculer une fraction d’une quantité.',
    ar: 'ضرب الكسور وحساب كسر من كمية.',
    criteria: ['Je multiplie haut par haut, bas par bas.', 'Pour une fraction de Q : je partage Q, puis je multiplie.', 'Je simplifie le résultat.'],
    method: ['Écrire les entiers sous la forme n/1.', 'Simplifier si possible avant de multiplier.', 'Multiplier les numérateurs, puis les dénominateurs.', 'Rendre la fraction irréductible.'],
  },
  retiens: [
    { title: 'Produit de fractions', ar: 'جداء كسرين', lines: ['a/b × c/d = (a × c)/(b × d).', 'Pas de dénominateur commun.', '2/3 × 5/7 = 10/21.'],
      check: { q: '3/5 × 2/7 = ?', ar: '3/5 × 2/7 = ؟', options: [['6/35', ''], ['21/10', 'croix'], ['6/7', 'commun']] } },
    { title: 'Fraction d’une quantité', ar: 'كسر من كمية', lines: ['Les a/b de Q = (Q ÷ b) × a.', '« de » se traduit par ×.', 'Les 2/5 de 30 = (30 ÷ 5) × 2 = 12.'],
      check: { q: 'Les 3/4 de 20 = ?', ar: '3/4 من 20 = ؟', options: [['15', ''], ['5', 'partie'], ['60', 'partie']] },
      blanks: [
        { text: '2 × 3/7 = {0}.', answers: [0], code: 'entier' },
        { text: 'Les 2/3 de 12, c’est 12 ÷ 3 = 4, puis {0}.', answers: [2], code: 'partie' },
        { text: 'Pour multiplier 1/2 et 1/3, je {0}.', answers: [4], code: 'commun' },
      ],
      bank: ['6/7', '6/14', '4 × 2 = 8', '4 + 2 = 6', 'multiplie haut et bas', 'mets au même dénominateur'] },
  ],
  example: {
    intro: 'Calculer :', expr: '4/9 × 3/10',
    methods: [
      { name: 'Simplifier avant', ar: 'الاختزال قبل الضرب', steps: [
        { predict: { q: 'Faut-il un dénominateur commun ?', options: [['Non, pour × on n’en a pas besoin', ''], ['Oui, 90', 'commun']] }, op: '×', lines: ['4/9 × 3/10 = (4 × 3)/(9 × 10)'], why: 'Haut par haut, bas par bas.' },
        { predict: { q: 'Que peut-on simplifier ?', options: [['3 avec 9, et 4 avec 10', ''], ['rien', 'pasfini']] }, op: '÷ 3 · ÷ 2', lines: ['= (2 × 1)/(3 × 5)'], why: '3 et 9 se divisent par 3 ; 4 et 10 par 2.' },
        { lines: ['4/9 × 3/10 = 2/15'], why: 'Le résultat est déjà irréductible : simplifier avant évite les grands nombres.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2/3 × 3/4 = 8/9', ar: '2/3 × 3/4 = 8/9', truth: false, code: 'croix', why: '(2 × 3)/(3 × 4) = 6/12 = 1/2.' },
    { claim: '4 × 2/9 = 8/36', ar: '4 × 2/9 = 8/36', truth: false, code: 'entier', why: '4 = 4/1 : 4 × 2/9 = 8/9.' },
    { claim: 'Les 3/5 de 40 font 24.', ar: '3/5 من 40 يساوي 24.', truth: true, code: 'partie', why: '40 ÷ 5 = 8 et 8 × 3 = 24.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble les 5/6 de 42 DH :', expr: '5/6 × 42',
    steps: [
      { type: 'num', q: 'A. On partage 42 en 6 : 42 ÷ 6 = …', ans: 7, traps: [[252, 'partie']], hint: '6 × 7 = 42.' },
      { type: 'num', q: 'B. On prend 5 parts : 7 × 5 = …', ans: 35, traps: [[7, 'partie'], [12, 'table']], hint: 'Cinq fois 7.' },
      { type: 'mcq', q: 'C. Donc les 5/6 de 42 DH valent…', options: [['35 DH', ''], ['7 DH', 'partie'], ['210/6 DH, sans simplifier', 'pasfini']] },
    ],
  },
  practice: {
    prompt: 'Calcule et donne la fraction irréductible (ou l’entier).', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Produit de deux fractions', make(R) {
        return retry(R => { const a = irr(R, 2, 9, 1), b = irr(R, 2, 9, 1), res = F(a[0] * b[0], a[1] * b[1]);
          return numQ({ expr: `${fs(a)} × ${fs(b)}`, ans: res[0] / res[1], ansText: fs(res), irr: 'pasfini', traps: [[(a[0] * b[1]) / (a[1] * b[0]), 'croix'], [(a[0] * b[0]) / Math.max(a[1], b[1]), 'commun']], hint: 'Haut par haut, bas par bas. Simplifie avant si tu peux.' }); }, R);
      } },
      { label: 'Niveau 2 · Un entier et une fraction', make(R) {
        return retry(R => { const a = irr(R, 2, 9, 1), n = R.int(2, 9), res = F(n * a[0], a[1]);
          return numQ({ expr: `${n} × ${fs(a)}`, ans: res[0] / res[1], ansText: fs(res), irr: 'pasfini', traps: [[a[0] / a[1], 'entier']], hint: `${n} = ${n}/1 : on multiplie seulement le numérateur.` }); }, R);
      } },
      { label: 'Niveau 3 · Fraction d’une quantité', make(R) {
        const [a, b] = irr(R, 2, 9, 1), k = R.int(2, 12), Q = b * k;
        return numQ({ expr: `les ${a}/${b} de ${Q}`, label: 'Résultat', ans: a * k, traps: [[k, 'partie'], [Q * b / a, 'partie'], [Q * a, 'partie']], hint: `${Q} ÷ ${b} = ${k}, puis × ${a}.` });
      } },
    ],
  },
  life: {
    q: 'Une djellaba coûte 480 DH. Pendant les soldes, on paie les 3/4 du prix. Combien paie-t-on, en DH ?',
    ar: 'ثمن جلابة 480 درهمًا. في التخفيضات ندفع 3/4 من الثمن. كم ندفع بالدرهم؟',
    label: 'Prix payé', unit: 'DH', ans: 360, traps: [[120, 'partie'], [1440, 'partie']],
    hint: '480 ÷ 4 = 120, puis × 3.',
  },
  check: [
    { type: 'mcq', q: '5 × 3/11 = ?', ar: '5 × 3/11 = ؟', options: [['15/11', ''], ['15/55', 'entier'], ['8/11', 'table']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Les 2/3 d’une classe de 36 élèves sont des filles. Combien de filles ?', ar: '2/3 من قسم فيه 36 تلميذًا إناث. كم عدد الإناث؟', options: [['24', ''], ['12', 'partie'], ['54', 'partie']] },
  ],
  pass: 4,
  challenge: { text: 'La moitié des 2/5 de 150 : deux fractions à la suite.', expr: '1/2 × 2/5 × 150', label: 'Résultat', ans: 30,
    hint: '2/5 de 150 = 60, puis la moitié.' },
  summary: [
    { text: 'Je multiplie deux fractions.', from: ['p0', 'ret0'] },
    { text: 'Je multiplie une fraction par un entier.', from: ['p1', 'c2'] },
    { text: 'Je calcule une fraction d’une quantité.', from: ['p2', 'c3'] },
    { text: 'Je simplifie le résultat.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
