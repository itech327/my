/* TASK:BEGIN · the only block that changes from one task to another */
function poly(terms) {
  return terms.map(([c, v], i) => {
    if (typeof c === 'string') return (i ? ' + ' : '') + c + v;
    const s = c < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : ''), a = Math.abs(c);
    return s + (a === 1 && v ? '' : a) + v;
  }).join('');
}
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Calcul littéral',
    tache: 3, total: 3,
    title: 'Factoriser avec un facteur commun',
    titleAr: 'التعميل بعامل مشترك',
    objective: 'Repérer le facteur commun d’une somme (un nombre, x, ou une parenthèse) et écrire la somme comme un produit.',
    objectiveAr: 'إيجاد العامل المشترك في مجموع (عدد أو x أو قوس) وكتابة المجموع على شكل جداء.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    facteur: { fr: 'Dans la parenthèse, on écrit ce qui reste après avoir divisé par le facteur commun : 6x + 15 = 3(2x + 5), pas 3(6x + 15).', ar: 'داخل القوس نكتب ما يبقى بعد القسمة على العامل المشترك: 6x + 15 = 3(2x + 5) وليس 3(6x + 15).' },
    plusgrand: { fr: 'Prends le PLUS GRAND facteur commun : 12x + 18 = 6(2x + 3). Avec 2 ou 3, on peut encore factoriser.', ar: 'خذ أكبر عامل مشترك: 12x + 18 = 6(2x + 3). مع 2 أو 3 يمكن التعميل مرة أخرى.' },
    signe: { fr: 'Avec un facteur négatif, les signes changent dans la parenthèse : −6x + 15 = −3(2x − 5).', ar: 'مع عامل سالب تتغير الإشارات داخل القوس: −6x + 15 = −3(2x − 5).' },
    un: { fr: 'Quand tout un terme est le facteur commun, il reste 1 : 4x + 4 = 4(x + 1), pas 4(x + 0).', ar: 'عندما يكون الحد كله هو العامل المشترك يبقى 1: 4x + 4 = 4(x + 1) وليس 4(x + 0).' },
    verifie: { fr: 'Vérifie en développant : le produit doit redonner la somme de départ.', ar: 'تحقق بالنشر: يجب أن يعطي الجداء المجموع الأصلي.' },
  },
  keywords: [
    { fr: 'Factoriser', ar: 'تعميل', def: 'Transformer une somme en produit.', ex: '5x + 10 = 5(x + 2)' },
    { fr: 'Facteur commun', ar: 'عامل مشترك', def: 'Un facteur présent dans chaque terme.', ex: '5 dans 5x et 10' },
    { fr: 'Plus grand diviseur commun', ar: 'أكبر قاسم مشترك', def: 'Le plus grand nombre qui divise les deux coefficients.', ex: '6 pour 12 et 18' },
    { fr: 'ka + kb = k(a + b)', ar: 'ka + kb = k(a + b)', def: 'La distributivité lue à l’envers.', ex: '3x + 3y = 3(x + y)' },
    { fr: 'Facteur littéral', ar: 'عامل حرفي', def: 'Une lettre commune.', ex: 'x dans x² + 7x' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Redévelopper pour retrouver la somme.', ex: '5(x + 2) = 5x + 10' },
  ],
  prepare: [
    { q: 'Le plus grand diviseur commun de 12 et 18 ?', ar: 'أكبر قاسم مشترك لـ 12 و 18؟', options: [['6', ''], ['3', 'plusgrand'], ['36', 'facteur']] },
    { q: 'Développe 4(x − 3).', ar: 'انشر 4(x − 3).', options: [['4x − 12', ''], ['4x − 3', 'verifie']] },
    { q: 'x² = x × ?', ar: 'x² = x × ؟', options: [['x', ''], ['2', 'verifie']] },
  ],
  target: {
    task: 'Factoriser une somme avec un facteur commun.',
    ar: 'تعميل مجموع بعامل مشترك.',
    criteria: ['Je trouve le plus grand facteur commun.', 'J’écris dans la parenthèse ce qui reste de chaque terme.', 'Je vérifie en développant.'],
    method: ['Chercher le plus grand facteur commun aux coefficients (et la lettre si elle est partout).', 'Diviser chaque terme par ce facteur.', 'Écrire facteur × (somme des restes).', 'Développer pour vérifier.'],
  },
  retiens: [
    { title: 'Un nombre en facteur', ar: 'عدد كعامل', lines: ['ka + kb = k(a + b).', '12x + 18 = 6 × 2x + 6 × 3 = 6(2x + 3).', 'On prend le plus grand facteur commun.'],
      check: { q: '10x − 25 = ?', ar: '10x − 25 = ؟', options: [['5(2x − 5)', ''], ['5(10x − 25)', 'facteur'], ['5(2x + 5)', 'signe']] } },
    { title: 'x en facteur', ar: 'x كعامل', lines: ['x² + 7x = x × x + 7 × x = x(x + 7).', '3x² − 6x = 3x(x − 2).', 'Si un terme est égal au facteur, il reste 1 : 2x + x² = x(2 + x).'],
      check: { q: 'x² − 9x = ?', ar: 'x² − 9x = ؟', options: [['x(x − 9)', ''], ['x(x² − 9)', 'facteur'], ['x(x − 9x)', 'facteur']] },
      blanks: [
        { text: '8x + 8 = 8(x + {0}).', answers: [0], code: 'un' },
        { text: '14x + 21 = {0}(2x + 3).', answers: [2], code: 'plusgrand' },
        { text: '−4x + 12 = −4(x {0}).', answers: [4], code: 'signe' },
      ],
      bank: ['1', '0', '7', '2', '− 3', '+ 3'] },
  ],
  example: {
    intro: 'Factoriser :', expr: '18x² − 24x',
    methods: [
      { name: 'Chercher le facteur commun', ar: 'البحث عن العامل المشترك', steps: [
        { predict: { q: 'Le plus grand diviseur commun de 18 et 24 ?', options: [['6', ''], ['3', 'plusgrand'], ['2', 'plusgrand']] }, op: 'nombre', lines: ['18 = 6 × 3   et   24 = 6 × 4'], why: 'On cherche le plus grand.' },
        { predict: { q: 'La lettre x est-elle dans les deux termes ?', options: [['Oui', ''], ['Non', 'verifie']] }, op: 'lettre', lines: ['facteur commun : 6x'], why: 'x² = x × x et 24x contient x.' },
        { op: 'restes', lines: ['18x² = 6x × 3x   et   24x = 6x × 4'], why: 'On divise chaque terme par 6x.' },
        { lines: ['18x² − 24x = 6x(3x − 4)'], why: 'Vérification : 6x × 3x − 6x × 4 = 18x² − 24x.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '9x + 12 = 3(9x + 12)', ar: '9x + 12 = 3(9x + 12)', truth: false, code: 'facteur', why: 'on divise par 3 : 3(3x + 4).' },
    { claim: '5x + 5 = 5(x + 1)', ar: '5x + 5 = 5(x + 1)', truth: true, code: 'un', why: '5 = 5 × 1.' },
    { claim: '20x + 30 = 2(10x + 15) est la factorisation la plus poussée.', ar: '20x + 30 = 2(10x + 15) هو التعميل الكامل.', truth: false, code: 'plusgrand', why: '10 est commun : 10(2x + 3).' },
  ],
  ensemble: {
    intro: 'Factorisons ensemble :', expr: '−8x + 20',
    steps: [
      { type: 'num', q: 'A. Le plus grand diviseur commun de 8 et 20 est…', ans: 4, traps: [[2, 'plusgrand']], hint: '8 = 4 × 2 et 20 = 4 × 5.' },
      { type: 'mcq', q: 'B. Avec le facteur −4 :', options: [['−8x + 20 = −4(2x − 5)', ''], ['−8x + 20 = −4(2x + 5)', 'signe'], ['−8x + 20 = −4(−8x + 20)', 'facteur']] },
      { type: 'num', q: 'C. Avec le facteur 4 : −8x + 20 = 4(ax + 5). a = …', ans: -2, traps: [[2, 'signe'], [-8, 'facteur']], hint: '−8x ÷ 4.' },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · Un nombre en facteur', make(R) {
        return retry(R => { let a, b; do { a = R.int(1, 9); b = nz(R, -9, 9); } while (gcd(a, b) !== 1); const k = R.int(2, 9);
          return numQ({ expr: `${poly([[k * a, 'x'], [k * b, '']])} = ${k}(${poly([[a, 'x']])} + c)`, label: 'c', ans: b, traps: [[k * b, 'facteur'], [-b, 'signe'], ...(Math.abs(b) === 1 ? [[0, 'un']] : [])], hint: `${k * b} ÷ ${k}.` }); }, R);
      } },
      { label: 'Niveau 2 · Le plus grand facteur commun', make(R) {
        return retry(R => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (gcd(a, b) !== 1); const k = R.pick([4, 6, 8, 9, 10, 12, 15]);
          const traps = []; for (let d = 2; d < k; d++) if (k % d === 0) traps.push([d, 'plusgrand']);
          return numQ({ expr: `${k * a}x + ${k * b} = k(${poly([[a, 'x'], [b, '']])})`, label: 'k', ans: k, traps: [...traps, [k * a, 'facteur']], hint: `Le plus grand nombre qui divise ${k * a} et ${k * b}.` }); }, R);
      } },
      { label: 'Niveau 3 · x en facteur', make(R) {
        return retry(R => { const a = nz(R, -9, 9), b = nz(R, -9, 9), k = R.int(1, 5); if (gcd(a, b) !== 1) return null;
          return numQ({ expr: `${poly([[k * a, 'x²'], [k * b, 'x']])} = ${k === 1 ? '' : k}x(${poly([[a, 'x']])} + c)`, label: 'c', ans: b, traps: [[k * b, 'facteur'], [-b, 'signe']], hint: `Divise ${poly([[k * b, 'x']])} par ${k === 1 ? '' : k}x.` }); }, R);
      } },
    ],
  },
  life: {
    q: 'Deux terrains côte à côte ont la même largeur x m. Leurs longueurs sont 35 m et 25 m. L’aire totale 35x + 25x s’écrit x × L. Combien vaut L ?',
    ar: 'أرضان متجاورتان لهما نفس العرض x m وطولاهما 35 m و 25 m. المساحة الكلية 35x + 25x تُكتب x × L. كم يساوي L؟',
    label: 'L', unit: 'm', ans: 60, traps: [[875, 'facteur'], [10, 'signe']],
    hint: 'x(35 + 25).',
  },
  check: [
    { type: 'mcq', q: '6x + 6 = ?', ar: '6x + 6 = ؟', options: [['6(x + 1)', ''], ['6(x + 0)', 'un'], ['6x(1 + 1)', 'verifie']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '4x² + 10x = ?', ar: '4x² + 10x = ؟', options: [['2x(2x + 5)', ''], ['2(2x² + 5)', 'facteur'], ['x(4x² + 10)', 'facteur']] },
  ],
  pass: 4,
  challenge: { text: 'Une parenthèse en facteur : (x + 2)(x − 1) + 3(x + 2) = (x + 2)(x + c). Combien vaut c ?', label: 'c', ans: 2,
    hint: 'Facteur commun (x + 2) : il reste (x − 1) + 3.' },
  summary: [
    { text: 'Je mets un nombre en facteur.', from: ['p0', 'ret0'] },
    { text: 'Je prends le plus grand facteur commun.', from: ['p1', 'c2'] },
    { text: 'Je mets x en facteur.', from: ['p2', 'c3'] },
    { text: 'Je vérifie en développant.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
