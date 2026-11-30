/* TASK:BEGIN · the only block that changes from one task to another */
const FREE = [2, 3, 5, 6, 7];
const sgn = (c, first) => c < 0 ? `${first ? '−' : ' − '}${-c === 1 ? '' : -c}` : (first ? (c === 1 ? '' : c) : ` + ${c === 1 ? '' : c}`);
const retry = (make, R) => { for (;;) { const q = make(R); if (q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Les racines carrées',
    tache: 3, total: 3,
    title: 'Réduire une somme de racines carrées',
    titleAr: 'تبسيط مجموع جذور مربعة',
    objective: 'Écrire une somme comme 2√50 − 3√8 sous la forme c√m, en simplifiant chaque racine d’abord.',
    objectiveAr: 'كتابة مجموع مثل 2√50 − 3√8 على الشكل c√m، باختزال كل جذر أولًا.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    radical: { fr: 'On n’additionne pas sous le radical : √2 + √8 n’est pas √10. On additionne les coefficients de la même racine : 3√2 + 5√2 = 8√2.', ar: 'لا نجمع تحت الجذر: √2 + √8 لا يساوي √10. نجمع معاملات نفس الجذر: 3√2 + 5√2 = 8√2.' },
    produit: { fr: 'Pour additionner 3√2 + 5√2, on additionne 3 + 5, on ne multiplie pas : c’est comme 3 pommes + 5 pommes.', ar: 'لجمع 3√2 + 5√2 نجمع 3 + 5 ولا نضرب: مثل 3 تفاحات + 5 تفاحات.' },
    simpl: { fr: 'Simplifie chaque racine d’abord : √8 = 2√2. Sinon, tu additionnes des racines différentes.', ar: 'اختزل كل جذر أولًا: √8 = 2√2. وإلا فأنت تجمع جذورًا مختلفة.' },
    facteur: { fr: 'En sortant un carré, prends sa racine : √50 = √25 × √2 = 5√2, pas 25√2.', ar: 'عند إخراج مربع خذ جذره: √50 = √25 × √2 = 5√2 وليس 25√2.' },
    signe: { fr: 'Attention au signe devant : 2√2 − 3 × 2√2 = 2√2 − 6√2 = −4√2.', ar: 'انتبه للإشارة: 2√2 − 3 × 2√2 = 2√2 − 6√2 = −4√2.' },
    coef: { fr: 'Le coefficient devant se multiplie avec ce qui sort : 3√8 = 3 × 2√2 = 6√2.', ar: 'المعامل في الأمام يُضرب في ما يخرج: 3√8 = 3 × 2√2 = 6√2.' },
  },
  keywords: [
    { fr: 'Coefficient', ar: 'معامل', def: 'Le nombre devant la racine.', ex: '5 dans 5√3' },
    { fr: 'Racines semblables', ar: 'جذور متشابهة', def: 'Des racines avec le même nombre sous le radical.', ex: '2√3 et −7√3' },
    { fr: 'Réduire', ar: 'تبسيط', def: 'Regrouper les termes semblables en un seul.', ex: '2√3 − 7√3 = −5√3' },
    { fr: 'Simplifier', ar: 'اختزال', def: 'Faire sortir le plus grand carré.', ex: '√12 = 2√3' },
    { fr: 'Factoriser', ar: 'تعميل', def: 'Mettre √m en facteur commun.', ex: '2√3 + 4√3 = (2 + 4)√3' },
    { fr: 'Somme algébrique', ar: 'مجموع جبري', def: 'Une suite d’additions et de soustractions.', ex: '√2 − 3√2 + 5√2' },
  ],
  prepare: [
    { q: 'Réduis 4x − 9x.', ar: 'بسّط 4x − 9x.', options: [['−5x', ''], ['5x', 'signe'], ['−36x', 'produit']] },
    { q: '√12 = ?', ar: '√12 = ؟', options: [['2√3', ''], ['4√3', 'facteur'], ['3√2', 'simpl']] },
    { q: '3 × 5√2 = ?', ar: '3 × 5√2 = ؟', options: [['15√2', ''], ['15√6', 'coef'], ['8√2', 'produit']] },
  ],
  target: {
    task: 'Réduire une somme de racines carrées et l’écrire sous la forme c√m.',
    ar: 'تبسيط مجموع جذور مربعة وكتابته على الشكل c√m.',
    criteria: ['Je simplifie chaque racine avec le plus grand carré.', 'Je multiplie le coefficient par ce qui sort du radical.', 'J’additionne les coefficients, avec leurs signes, sans toucher au radical.'],
    method: ['Simplifier chaque racine : √(k²m) = k√m.', 'Multiplier par le coefficient de départ.', 'Vérifier que toutes les racines sont semblables.', 'Additionner les coefficients : c√m.'],
  },
  retiens: [
    { title: 'Racines semblables', ar: 'جذور متشابهة', lines: ['a√m + b√m = (a + b)√m.', 'On additionne les coefficients, le radical reste.', 'Mais √a + √b ne se regroupe pas si a et b sont différents et déjà simplifiés.'],
      check: { q: '7√5 − 9√5 = ?', ar: '7√5 − 9√5 = ؟', options: [['−2√5', ''], ['2√5', 'signe'], ['−2√0', 'radical']] } },
    { title: 'Simplifier d’abord', ar: 'الاختزال أولًا', lines: ['√18 + √50 : les racines ne sont pas semblables.', '√18 = 3√2 et √50 = 5√2.', 'Donc √18 + √50 = 8√2.'],
      check: { q: '√8 + √2 = ?', ar: '√8 + √2 = ؟', options: [['3√2', ''], ['√10', 'radical'], ['5√2', 'facteur']] },
      blanks: [
        { text: '2√3 + 5√3 = {0}.', answers: [0], code: 'produit' },
        { text: 'Avant d’additionner √12 et √3, je {0}.', answers: [2], code: 'simpl' },
        { text: '4√20 = 4 × 2√5 = {0}.', answers: [4], code: 'coef' },
      ],
      bank: ['7√3', '10√3', 'simplifie √12', 'additionne 12 + 3', '8√5', '6√5'] },
  ],
  example: {
    intro: 'Réduire :', expr: '2√50 − 3√8',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Peut-on soustraire tout de suite ?', options: [['Non, 50 et 8 sont différents : on simplifie', ''], ['Oui : 2√50 − 3√8 = −1√42', 'radical']] }, op: 'simplifier', lines: ['√50 = 5√2   et   √8 = 2√2'], why: '50 = 25 × 2 et 8 = 4 × 2.' },
        { predict: { q: '2√50 = 2 × 5√2 = ?', options: [['10√2', ''], ['7√2', 'coef'], ['50√2', 'facteur']] }, op: 'coefficients', lines: ['2√50 − 3√8 = 10√2 − 6√2'], why: '2 × 5 = 10 et 3 × 2 = 6.' },
        { lines: ['= (10 − 6)√2 = 4√2'], why: 'Racines semblables : on soustrait les coefficients.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '√3 + √12 = √15', ar: '√3 + √12 = √15', truth: false, code: 'radical', why: '√12 = 2√3, donc √3 + √12 = 3√3.' },
    { claim: '3√7 + 2√7 = 6√7', ar: '3√7 + 2√7 = 6√7', truth: false, code: 'produit', why: '3 + 2 = 5 : 5√7.' },
    { claim: '√27 − √3 = 2√3', ar: '√27 − √3 = 2√3', truth: true, code: 'simpl', why: '√27 = 3√3, et 3√3 − √3 = 2√3.' },
  ],
  ensemble: {
    intro: 'Réduisons ensemble :', expr: '√45 + 2√20',
    steps: [
      { type: 'num', q: 'A. √45 = a√5. a = …', ans: 3, traps: [[9, 'facteur']], hint: '45 = 9 × 5.' },
      { type: 'num', q: 'B. 2√20 = b√5. b = …', ans: 4, traps: [[2, 'coef'], [8, 'facteur']], hint: '√20 = 2√5, puis × 2.' },
      { type: 'num', q: 'C. √45 + 2√20 = c√5. c = …', ans: 7, traps: [[12, 'produit'], [3, 'simpl']], hint: '3√5 + 4√5.' },
    ],
  },
  practice: {
    prompt: 'Réduis et donne c.', newLabel: 'Nouvelle somme',
    levels: [
      { label: 'Niveau 1 · Racines semblables', make(R) {
        return retry(R => { const m = R.pick(FREE); let a, b; do { a = R.int(-9, 9); b = R.int(-9, 9); } while (!a || !b || a + b === 0);
          const traps = [[a * b, 'produit']]; if (b < 0) traps.push([a - b, 'signe']);
          return numQ({ expr: `${sgn(a, true)}√${m}${sgn(b)}√${m} = c√${m}`, label: 'c', ans: a + b, traps, hint: 'On additionne les coefficients avec leurs signes.' }); }, R);
      } },
      { label: 'Niveau 2 · Simplifier puis additionner', make(R) {
        return retry(R => { const m = R.pick(FREE), k1 = R.int(1, 5), k2 = R.int(2, 6); if (k1 === k2) return { traps: [] };
          return numQ({ expr: `√${k1 * k1 * m} + √${k2 * k2 * m} = c√${m}`, label: 'c', ans: k1 + k2, traps: [[k1 * k1 + k2 * k2, 'facteur'], [k1 * k2, 'produit'], [2, 'simpl']], hint: `Simplifie : √${k1 * k1 * m} = ${k1 === 1 ? '' : k1}√${m}.` }); }, R);
      } },
      { label: 'Niveau 3 · Coefficients et signes', make(R) {
        return retry(R => { const m = R.pick(FREE), k1 = R.int(2, 5), k2 = R.int(2, 5), p = R.int(2, 5), q = R.int(2, 5);
          if (k1 === k2 || p * k1 === q * k2) return { traps: [] };
          return numQ({ expr: `${p}√${k1 * k1 * m} − ${q}√${k2 * k2 * m} = c√${m}`, label: 'c', ans: p * k1 - q * k2,
            traps: [[p - q, 'simpl'], [p * k1 * k1 - q * k2 * k2, 'facteur'], [p * k1 + q * k2, 'signe'], [k1 - k2, 'coef']], hint: 'Simplifie chaque racine, multiplie par son coefficient, puis soustrais.' }); }, R);
      } },
    ],
  },
  life: {
    q: 'Une table de souk a la forme d’un rectangle de côtés √20 m et √45 m. Son périmètre vaut c√5 m. Combien vaut c ?',
    ar: 'طاولة في السوق على شكل مستطيل بُعداه √20 m و √45 m. محيطها c√5 m. كم يساوي c؟',
    label: 'c', unit: '', ans: 10, traps: [[5, 'simpl'], [26, 'facteur']],
    hint: 'Périmètre = 2 × (√20 + √45) = 2 × (2√5 + 3√5).',
  },
  check: [
    { type: 'mcq', q: 'Quelle somme peut-on réduire tout de suite ?', ar: 'أي مجموع يمكن تبسيطه مباشرة؟', options: [['4√3 − √3', ''], ['√3 + √5', 'radical'], ['√2 + 2', 'radical']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '√50 + √18 = ?', ar: '√50 + √18 = ؟', options: [['8√2', ''], ['√68', 'radical'], ['34√2', 'facteur']] },
  ],
  pass: 4,
  challenge: { text: 'Trois racines : simplifie chacune, puis réduis.', expr: '√12 + √27 − √75 = c√3', label: 'c', ans: 0,
    hint: '2√3 + 3√3 − 5√3.' },
  summary: [
    { text: 'J’additionne des racines semblables par leurs coefficients.', from: ['p0', 'ret0'] },
    { text: 'Je simplifie avant d’additionner.', from: ['p1', 'c2'] },
    { text: 'Je gère les coefficients et les signes.', from: ['p2', 'c3'] },
    { text: 'Je n’additionne pas sous le radical.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
