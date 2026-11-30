/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const ax = a => a === 1 ? 'x' : a + 'x';
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul littéral',
    tache: 3, total: 3,
    title: 'Réduire et factoriser',
    titleAr: 'التبسيط والتعميل',
    objective: 'Réduire 5x + 3x en 8x, et factoriser 6x + 18 en 6(x + 3).',
    objectiveAr: 'تبسيط 5x + 3x إلى 8x، وتعميل 6x + 18 إلى 6(x + 3).',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    melange: { fr: 'On ne mélange pas les x et les nombres : 3x + 4 ne fait pas 7x.', ar: 'لا نخلط x مع الأعداد: 3x + 4 لا يساوي 7x.' },
    produit: { fr: '5x + 3x = 8x : on additionne les coefficients, on ne les multiplie pas.', ar: '5x + 3x = 8x: نجمع المعاملات ولا نضربها.' },
    coef: { fr: 'x tout seul, c’est 1x : x + 6x = 7x.', ar: 'x وحده يساوي 1x: x + 6x = 7x.' },
    facteur: { fr: 'Dans la parenthèse, on écrit ce qui reste après avoir divisé par le facteur commun : 6x + 18 = 6(x + 3).', ar: 'داخل القوس نكتب ما يبقى بعد القسمة على العامل المشترك: 6x + 18 = 6(x + 3).' },
    plusgrand: { fr: 'Prends le plus grand facteur commun : 12x + 8 = 4(3x + 2).', ar: 'خذ أكبر عامل مشترك: 12x + 8 = 4(3x + 2).' },
  },
  keywords: [
    { fr: 'Réduire', ar: 'تبسيط', def: 'Regrouper les termes semblables.', ex: '4x + 2x = 6x' },
    { fr: 'Termes semblables', ar: 'حدود متشابهة', def: 'Les termes en x ensemble, les nombres ensemble.', ex: '4x et 2x' },
    { fr: 'Factoriser', ar: 'تعميل', def: 'Écrire une somme comme un produit.', ex: '5x + 10 = 5(x + 2)' },
    { fr: 'Facteur commun', ar: 'عامل مشترك', def: 'Un nombre qui divise chaque terme.', ex: '5 pour 5x et 10' },
    { fr: 'ka + kb = k(a + b)', ar: 'ka + kb = k(a + b)', def: 'La distributivité à l’envers.', ex: '3a + 3b = 3(a + b)' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Redévelopper pour retrouver la somme.', ex: '5(x + 2) = 5x + 10' },
  ],
  prepare: [
    { q: 'Quel nombre divise 12 et 30 ?', ar: 'أي عدد يقسم 12 و 30؟', options: [['6', ''], ['5', 'facteur'], ['4', 'facteur']] },
    { q: '4(x + 5) = ?', ar: '4(x + 5) = ؟', options: [['4x + 20', ''], ['4x + 5', 'facteur']] },
    { q: '3 pommes + 4 pommes = ?', ar: '3 تفاحات + 4 تفاحات = ؟', options: [['7 pommes', ''], ['12 pommes', 'produit']] },
  ],
  target: {
    task: 'Réduire une expression et factoriser avec un facteur commun.',
    ar: 'تبسيط تعبير والتعميل بعامل مشترك.',
    criteria: ['J’additionne les coefficients des termes en x.', 'Je ne mélange pas les x et les nombres.', 'Je factorise avec le plus grand facteur commun et je vérifie.'],
    method: ['Souligner les termes en x, entourer les nombres.', 'Additionner chaque famille.', 'Pour factoriser : chercher le plus grand diviseur commun.', 'Diviser chaque terme, écrire k( … ), vérifier.'],
  },
  retiens: [
    { title: 'Réduire', ar: 'التبسيط', lines: ['5x + 3x = (5 + 3)x = 8x.', '9x − 2x + 4 = 7x + 4.', '7x + 4 ne se réduit plus.'],
      check: { q: '2x + 5 + 4x + 1 = ?', ar: '2x + 5 + 4x + 1 = ؟', options: [['6x + 6', ''], ['12x', 'melange'], ['8x + 6', 'produit']] } },
    { title: 'Factoriser', ar: 'التعميل', lines: ['6x + 18 = 6 × x + 6 × 3 = 6(x + 3).', '15x − 10 = 5(3x − 2).', 'Vérification : 5 × 3x − 5 × 2 = 15x − 10 ✓.'],
      check: { q: '8x + 12 = ?', ar: '8x + 12 = ؟', options: [['4(2x + 3)', ''], ['2(4x + 6)', 'plusgrand'], ['4(8x + 12)', 'facteur']] },
      blanks: [
        { text: 'x + 9x = {0}.', answers: [0], code: 'coef' },
        { text: '7x + 21 = 7(x + {0}).', answers: [2], code: 'facteur' },
        { text: '4x + 3 = {0}.', answers: [4], code: 'melange' },
      ],
      bank: ['10x', '9x', '3', '21', '4x + 3, on ne peut pas réduire', '7x'] },
  ],
  example: {
    intro: 'Factoriser :', expr: '24x + 36',
    methods: [
      { name: 'Le plus grand facteur commun', ar: 'أكبر عامل مشترك', steps: [
        { predict: { q: 'Le plus grand diviseur commun de 24 et 36 ?', options: [['12', ''], ['6', 'plusgrand'], ['4', 'plusgrand']] }, op: 'facteur', lines: ['24 = 12 × 2   et   36 = 12 × 3'], why: 'On cherche le plus grand.' },
        { predict: { q: 'On écrit…', options: [['12(2x + 3)', ''], ['12(24x + 36)', 'facteur']] }, op: 'k( … )', lines: ['24x + 36 = 12(2x + 3)'], why: 'Dans la parenthèse : ce qui reste.' },
        { lines: ['Vérification : 12 × 2x + 12 × 3 = 24x + 36 ✓'], why: 'On redéveloppe.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '3x + 5x = 15x', ar: '3x + 5x = 15x', truth: false, code: 'produit', why: '3 + 5 = 8 : 8x.' },
    { claim: '10x + 15 = 5(2x + 3)', ar: '10x + 15 = 5(2x + 3)', truth: true, code: 'facteur', why: '5 × 2x + 5 × 3.' },
    { claim: '6x + 2 = 8x', ar: '6x + 2 = 8x', truth: false, code: 'melange', why: 'on ne réduit pas un terme en x avec un nombre.' },
  ],
  ensemble: {
    intro: 'Réduisons puis factorisons :', expr: '7x + 10 + 2x + 8',
    steps: [
      { type: 'num', q: 'A. 7x + 2x = ?x', ans: 9, traps: [[14, 'produit']], hint: '7 + 2.' },
      { type: 'num', q: 'B. 10 + 8 = …', ans: 18, traps: [[27, 'melange']], hint: 'Les nombres ensemble.' },
      { type: 'mcq', q: 'C. 9x + 18 = ?', options: [['9(x + 2)', ''], ['9(x + 18)', 'facteur'], ['3(3x + 6)', 'plusgrand']] },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · Réduire', make(R) { return retry(R => { const a = R.int(1, 9), b = R.int(1, 9), c = R.int(1, 12), d = R.int(1, 12), ask = R.pick(['a', 'b']);
        return numQ({ expr: `${ax(a)} + ${c} + ${ax(b)} + ${d} = ax + b`, label: ask, ans: ask === 'a' ? a + b : c + d, traps: ask === 'a' ? [[a * b, 'produit'], [a + b + c + d, 'melange']] : [[a + b + c + d, 'melange'], [c * d, 'produit']], hint: 'Les x ensemble, les nombres ensemble.' }); }, R); } },
      { label: 'Niveau 2 · Factoriser, facteur donné', make(R) { return retry(R => { const k = R.int(2, 9), a = R.int(1, 9), b = R.int(1, 9);
        return numQ({ expr: `${k * a}x + ${k * b} = ${k}(${ax(a)} + c)`, label: 'c', ans: b, traps: [[k * b, 'facteur']], hint: `${k * b} ÷ ${k}.` }); }, R); } },
      { label: 'Niveau 3 · Le plus grand facteur commun', make(R) { return retry(R => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (gcd(a, b) !== 1); const k = R.pick([4, 6, 8, 9, 10, 12]);
        const traps = []; for (let d = 2; d < k; d++) if (k % d === 0) traps.push([d, 'plusgrand']);
        return numQ({ expr: `${k * a}x + ${k * b} = k(${ax(a)} + ${b})`, label: 'k', ans: k, traps: [...traps, [k * a, 'facteur']], hint: `Le plus grand nombre qui divise ${k * a} et ${k * b}.` }); }, R); } },
    ],
  },
  life: {
    q: 'Un jardinier achète x plants à 5 DH et x graines à 3 DH, plus un arrosoir à 20 DH. La dépense s’écrit 5x + 3x + 20 = ax + 20. Combien vaut a ?',
    ar: 'اشترى بستاني x شتلة بـ 5 دراهم و x بذرة بـ 3 دراهم ومرشًا بـ 20 درهمًا. المصروف يُكتب 5x + 3x + 20 = ax + 20. كم يساوي a؟',
    label: 'a', ans: 8, traps: [[15, 'produit'], [28, 'melange']],
    hint: '5 + 3.',
  },
  check: [
    { type: 'mcq', q: 'Laquelle est une factorisation ?', ar: 'أيها تعميل؟', options: [['14x + 7 = 7(2x + 1)', ''], ['7(2x + 1) = 14x + 7', 'facteur'], ['14x + 7 = 21x', 'melange']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'x + x + x = ?', ar: 'x + x + x = ؟', options: [['3x', ''], ['x³', 'produit'], ['3', 'coef']] },
  ],
  pass: 4,
  challenge: { text: 'Réduis puis factorise : 9x + 14 + 3x + 22 = k(x + 3). Combien vaut k ?', label: 'k', ans: 12,
    hint: '12x + 36.' },
  summary: [
    { text: 'Je réduis une expression.', from: ['p0', 'ret0'] },
    { text: 'Je factorise avec un facteur donné.', from: ['p1', 'c2'] },
    { text: 'Je trouve le plus grand facteur commun.', from: ['p2', 'c3'] },
    { text: 'Je reconnais une factorisation.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
