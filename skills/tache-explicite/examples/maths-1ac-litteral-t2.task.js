/* TASK:BEGIN · the only block that changes from one task to another */
const ax = a => a === 1 ? 'x' : a + 'x';

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul littéral',
    tache: 2, total: 3,
    title: 'Développer avec la distributivité',
    titleAr: 'النشر بخاصية التوزيع',
    objective: 'Comprendre k(a + b) = ka + kb avec l’aire d’un rectangle, et développer k(x + a) et k(x − a).',
    objectiveAr: 'فهم k(a + b) = ka + kb بمساحة مستطيل، ونشر k(x + a) و k(x − a).',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    distrib: { fr: 'Le nombre devant la parenthèse multiplie CHAQUE terme : 4(x + 3) = 4x + 12, pas 4x + 3.', ar: 'العدد أمام القوس يضرب كل حد: 4(x + 3) = 4x + 12 وليس 4x + 3.' },
    somme: { fr: 'On multiplie, on n’additionne pas : 4 × 3 = 12, pas 4 + 3.', ar: 'نضرب ولا نجمع: 4 × 3 = 12 وليس 4 + 3.' },
    signe: { fr: 'Dans k(x − a), le second terme garde le signe − : 5(x − 2) = 5x − 10.', ar: 'في k(x − a) يحتفظ الحد الثاني بالإشارة −: 5(x − 2) = 5x − 10.' },
    rectangle: { fr: 'L’aire d’un rectangle de côtés k et (a + b) est k × a + k × b : deux petits rectangles.', ar: 'مساحة مستطيل بُعداه k و (a + b) هي k × a + k × b: مستطيلان صغيران.' },
    calcul: { fr: 'Pour calculer 7 × 103 de tête : 7 × 100 + 7 × 3 = 721.', ar: 'لحساب 7 × 103 ذهنيًا: 7 × 100 + 7 × 3 = 721.' },
  },
  keywords: [
    { fr: 'Développer', ar: 'نشر', def: 'Transformer un produit en somme.', ex: '3(x + 2) = 3x + 6' },
    { fr: 'Distributivité', ar: 'خاصية التوزيع', def: 'k(a + b) = ka + kb.', ex: '5(2 + 4) = 10 + 20' },
    { fr: 'Facteur', ar: 'عامل', def: 'Le nombre devant la parenthèse.', ex: '3 dans 3(x + 2)' },
    { fr: 'Terme', ar: 'حد', def: 'Chaque partie de la somme.', ex: '3x et 6' },
    { fr: 'Aire d’un rectangle', ar: 'مساحة مستطيل', def: 'Longueur × largeur.', ex: '3 × (x + 2)' },
    { fr: 'Calcul astucieux', ar: 'حساب ذكي', def: 'Utiliser la distributivité pour calculer vite.', ex: '6 × 99 = 600 − 6' },
  ],
  prepare: [
    { q: '6 × 8 = ?', ar: '6 × 8 = ؟', options: [['48', ''], ['14', 'somme']] },
    { q: 'L’aire d’un rectangle de 5 cm sur 7 cm ?', ar: 'مساحة مستطيل بعداه 5 cm و 7 cm؟', options: [['35 cm²', ''], ['12 cm²', 'somme'], ['24 cm²', 'rectangle']] },
    { q: '3 × 2x = ?', ar: '3 × 2x = ؟', options: [['6x', ''], ['5x', 'somme']] },
  ],
  target: {
    task: 'Développer une expression de la forme k(x + a) ou k(x − a).',
    ar: 'نشر تعبير من الشكل k(x + a) أو k(x − a).',
    criteria: ['Je multiplie k par le premier terme.', 'Je multiplie k par le second terme.', 'Je garde le signe + ou − entre les deux.'],
    method: ['Tracer deux flèches depuis k.', 'Calculer k × x.', 'Calculer k × a.', 'Écrire kx + ka ou kx − ka.'],
  },
  retiens: [
    { title: 'Le rectangle', ar: 'المستطيل', lines: ['Un rectangle de largeur 3 et de longueur x + 2 se coupe en deux : 3 × x et 3 × 2.', 'Son aire : 3(x + 2) = 3x + 6.', 'k(a + b) = ka + kb.'],
      check: { q: '6(x + 4) = ?', ar: '6(x + 4) = ؟', options: [['6x + 24', ''], ['6x + 4', 'distrib'], ['6x + 10', 'somme']] } },
    { title: 'Avec une soustraction', ar: 'مع الطرح', lines: ['k(a − b) = ka − kb.', '7(x − 3) = 7x − 21.', 'Calcul astucieux : 8 × 99 = 8 × (100 − 1) = 800 − 8 = 792.'],
      check: { q: '2(5x − 1) = ?', ar: '2(5x − 1) = ؟', options: [['10x − 2', ''], ['10x − 1', 'distrib'], ['10x + 2', 'signe']] },
      blanks: [
        { text: '5(x + 6) = 5x + {0}.', answers: [0], code: 'distrib' },
        { text: '4(x − 2) = 4x {0}.', answers: [3], code: 'signe' },
        { text: '9 × 102 = 900 + {0}.', answers: [4], code: 'calcul' },
      ],
      bank: ['30', '11', '+ 8', '− 8', '18', '2'] },
  ],
  example: {
    intro: 'Développer :', expr: '8(2x − 5)',
    methods: [
      { name: 'Deux flèches', ar: 'سهمان', steps: [
        { predict: { q: '8 × 2x = ?', options: [['16x', ''], ['10x', 'somme']] }, op: '1re flèche', lines: ['8 × 2x = 16x'], why: '8 × 2 = 16.' },
        { predict: { q: '8 × 5 = ?', options: [['40', ''], ['5', 'distrib'], ['13', 'somme']] }, op: '2e flèche', lines: ['8 × 5 = 40'], why: 'On n’oublie pas le second terme.' },
        { lines: ['8(2x − 5) = 16x − 40'], why: 'Le signe − reste entre les deux. Vérification avec x = 3 : 8 × 1 = 8 et 48 − 40 = 8 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '3(x + 7) = 3x + 7', ar: '3(x + 7) = 3x + 7', truth: false, code: 'distrib', why: '3 multiplie aussi 7 : 3x + 21.' },
    { claim: '5(x − 4) = 5x − 20', ar: '5(x − 4) = 5x − 20', truth: true, code: 'signe', why: '5 × 4 = 20, avec le signe −.' },
    { claim: '4(2x + 3) = 6x + 7', ar: '4(2x + 3) = 6x + 7', truth: false, code: 'somme', why: 'on multiplie : 8x + 12.' },
  ],
  ensemble: {
    intro: 'Développons ensemble :', expr: '9(3x + 4)',
    steps: [
      { type: 'num', q: 'A. 9 × 3x = ?x', ans: 27, traps: [[12, 'somme']], hint: '9 × 3.' },
      { type: 'num', q: 'B. 9 × 4 = …', ans: 36, traps: [[4, 'distrib'], [13, 'somme']], hint: 'Le second terme aussi.' },
      { type: 'mcq', q: 'C. 9(3x + 4) = ?', options: [['27x + 36', ''], ['27x + 4', 'distrib']] },
    ],
  },
  practice: {
    prompt: 'Développe et donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · k(x + a)', make(R) { const k = R.int(2, 9), a = R.int(1, 12);
        return numQ({ expr: `${k}(x + ${a}) = ${k}x + c`, label: 'c', ans: k * a, traps: [[a, 'distrib'], [k + a, 'somme']], hint: `c = ${k} × ${a}.` }); } },
      { label: 'Niveau 2 · k(bx − a)', make(R) { const k = R.int(2, 9), b = R.int(2, 6), a = R.int(1, 12), ask = R.pick(['m', 'c']);
        return numQ({ expr: `${k}(${ax(b)} − ${a}) = ${ask === 'm' ? 'm' : k * b}x − ${ask === 'c' ? 'c' : k * a}`, label: ask, ans: ask === 'm' ? k * b : k * a, traps: ask === 'm' ? [[k + b, 'somme'], [b, 'distrib']] : [[a, 'distrib'], [k + a, 'somme'], [-k * a, 'signe']], hint: 'Multiplie chaque terme par le facteur.' }); } },
      { label: 'Niveau 3 · Calcul astucieux', make(R) { const k = R.int(3, 9), base = R.pick([10, 100, 1000]), d = R.int(1, 5) * R.pick([1, -1]), N = base + d;
        return numQ({ expr: `${k} × ${N}`, label: 'Résultat', ans: k * N, traps: [[k * base + d, 'distrib'], [k * base - k * d, 'signe']], hint: `${k} × (${base} ${d < 0 ? '−' : '+'} ${Math.abs(d)}).` }); } },
    ],
  },
  life: {
    q: 'Une famille achète 4 billets de train à (x + 15) DH chacun. Le prix total s’écrit 4x + c. Combien vaut c ?',
    ar: 'اشترت عائلة 4 تذاكر قطار ثمن كل واحدة (x + 15) درهمًا. الثمن الكلي يُكتب 4x + c. كم يساوي c؟',
    label: 'c', unit: 'DH', ans: 60, traps: [[15, 'distrib'], [19, 'somme']],
    hint: '4 × 15.',
  },
  check: [
    { type: 'mcq', q: 'Quelle égalité illustre l’aire d’un rectangle coupé en deux ?', ar: 'أي مساواة توضح مساحة مستطيل مقسوم إلى قسمين؟', options: [['5(x + 3) = 5x + 15', ''], ['5(x + 3) = 5x + 3', 'distrib']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '7 × 98 = ?', ar: '7 × 98 = ؟', options: [['686', ''], ['698', 'distrib'], ['714', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Développe et réduis : 3(x + 4) + 2(x − 1) = 5x + c. Combien vaut c ?', label: 'c', ans: 10,
    hint: '3x + 12 + 2x − 2.' },
  summary: [
    { text: 'Je développe k(x + a).', from: ['p0', 'ret0'] },
    { text: 'Je développe avec un signe −.', from: ['p1', 'c2'] },
    { text: 'Je calcule astucieusement.', from: ['p2', 'c3'] },
    { text: 'Je relie la distributivité à l’aire d’un rectangle.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
