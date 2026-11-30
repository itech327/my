/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const TRI = [[3, 4, 5], [6, 8, 10], [7, 24, 25], [15, 20, 25], [12, 16, 20], [9, 12, 15]];
const COS = [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Pythagore et cosinus',
    tache: 3, total: 3,
    title: 'Le cosinus d’un angle aigu',
    titleAr: 'جيب تمام زاوية حادة',
    objective: 'Dans un triangle rectangle, calculer cos B, puis une longueur à partir de cos B.',
    objectiveAr: 'في مثلث قائم الزاوية، حساب cos B ثم طول انطلاقًا من cos B.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    adjacent: { fr: 'Le côté adjacent à B touche B et n’est pas l’hypoténuse. Ce n’est pas le côté en face de B.', ar: 'الضلع المجاور لـ B يمس B وليس هو الوتر. ليس الضلع المقابل لـ B.' },
    inverse: { fr: 'cos B = adjacent ÷ hypoténuse, pas l’inverse : un cosinus est toujours plus petit que 1.', ar: 'cos B = المجاور ÷ الوتر وليس العكس: جيب التمام دائمًا أصغر من 1.' },
    adj: { fr: 'Pour le côté adjacent : AB = BC × cos B (on multiplie).', ar: 'للضلع المجاور: AB = BC × cos B (نضرب).' },
    hyp: { fr: 'Pour l’hypoténuse : BC = AB ÷ cos B (on divise). Elle doit être plus longue que AB.', ar: 'للوتر: BC = AB ÷ cos B (نقسم). يجب أن يكون أطول من AB.' },
    angle: { fr: 'Chaque angle aigu a son cosinus : cos C utilise [AC], pas [AB].', ar: 'لكل زاوية حادة جيب تمامها: cos C يستعمل [AC] وليس [AB].' },
  },
  keywords: [
    { fr: 'Angle aigu', ar: 'زاوية حادة', def: 'Plus petit que 90°.', ex: 'B et C dans ABC rectangle en A' },
    { fr: 'Hypoténuse', ar: 'الوتر', def: 'En face de l’angle droit.', ex: '[BC]' },
    { fr: 'Côté adjacent à B', ar: 'الضلع المجاور لـ B', def: 'Touche B, n’est pas l’hypoténuse.', ex: '[AB]' },
    { fr: 'cos B', ar: 'cos B', def: 'adjacent ÷ hypoténuse.', ex: 'AB ÷ BC' },
    { fr: 'Entre 0 et 1', ar: 'بين 0 و 1', def: 'Le cosinus d’un angle aigu.', ex: 'cos B = 0,6' },
    { fr: 'Calculatrice', ar: 'الآلة الحاسبة', def: 'Mode degrés pour cos 30°.', ex: 'cos 60° = 0,5' },
  ],
  prepare: [
    { q: 'ABC rectangle en A. Le côté adjacent à B est…', ar: 'ABC قائم في A. الضلع المجاور لـ B هو…', options: [['[AB]', ''], ['[AC]', 'adjacent'], ['[BC]', 'adjacent']] },
    { q: '8 ÷ 10 = ?', ar: '8 ÷ 10 = ؟', options: [['0,8', ''], ['1,25', 'inverse']] },
    { q: '12 × 0,5 = ?', ar: '12 × 0,5 = ؟', options: [['6', ''], ['24', 'hyp']] },
  ],
  target: {
    task: 'Calculer le cosinus d’un angle aigu, et une longueur avec ce cosinus.',
    ar: 'حساب جيب تمام زاوية حادة وطول بواسطته.',
    criteria: ['Je repère l’hypoténuse et le côté adjacent à l’angle.', 'J’écris cos = adjacent ÷ hypoténuse.', 'Je multiplie ou je divise selon la longueur cherchée.'],
    method: ['Repérer l’angle, l’hypoténuse et le côté adjacent.', 'Écrire cos B = AB ÷ BC.', 'Remplacer ce qui est connu.', 'Calculer et vérifier : cos < 1, hypoténuse la plus longue.'],
  },
  retiens: [
    { title: 'Le cosinus', ar: 'جيب التمام', lines: ['ABC rectangle en A, AB = 8, BC = 10.', 'cos B = AB ÷ BC = 8 ÷ 10 = 0,8.', 'Pour C : cos C = AC ÷ BC.'],
      check: { q: 'AB = 5, AC = 12, BC = 13. cos B = ?', ar: 'AB = 5 و AC = 12 و BC = 13. cos B = ؟', options: [['5/13', ''], ['13/5', 'inverse'], ['12/13', 'adjacent']] } },
    { title: 'Une longueur', ar: 'طول', lines: ['cos B = 0,6 et BC = 15 : AB = 15 × 0,6 = 9.', 'cos B = 0,8 et AB = 12 : BC = 12 ÷ 0,8 = 15.', 'Vérifie : l’hypoténuse est la plus longue.'],
      check: { q: 'cos B = 0,5 et AB = 7. BC = ?', ar: 'cos B = 0,5 و AB = 7. BC = ؟', options: [['14', ''], ['3,5', 'hyp']] },
      blanks: [
        { text: 'cos B = {0} ÷ hypoténuse.', answers: [0], code: 'adjacent' },
        { text: 'Pour trouver AB : BC {0} cos B.', answers: [2], code: 'adj' },
        { text: 'Pour trouver BC : AB {0} cos B.', answers: [3], code: 'hyp' },
      ],
      bank: ['adjacent', 'opposé', '×', '÷', '+'] },
  ],
  example: {
    intro: 'ABC rectangle en A, BC = 20 cm et cos B = 0,35. Calculer :', expr: 'AB',
    methods: [
      { name: 'Cosinus', ar: 'جيب التمام', steps: [
        { predict: { q: 'On écrit…', options: [['cos B = AB ÷ BC', ''], ['cos B = BC ÷ AB', 'inverse'], ['cos B = AC ÷ BC', 'adjacent']] }, op: 'formule', lines: ['cos B = AB ÷ BC'], why: '[AB] est adjacent à B.' },
        { predict: { q: 'Donc AB = …', options: [['20 × 0,35', ''], ['20 ÷ 0,35', 'adj']] }, op: '×', lines: ['AB = 20 × 0,35'], why: 'On multiplie l’hypoténuse par le cosinus.' },
        { op: 'calcul', lines: ['AB = 7 cm'], why: '20 × 0,35 = 7.' },
        { lines: ['AB = 7 cm < BC = 20 cm ✓'], why: 'Le côté adjacent est plus court que l’hypoténuse.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'cos B = BC ÷ AB.', ar: 'cos B = BC ÷ AB.', truth: false, code: 'inverse', why: 'c’est AB ÷ BC.' },
    { claim: 'Un cosinus d’angle aigu peut valoir 1,2.', ar: 'جيب تمام زاوية حادة يمكن أن يساوي 1,2.', truth: false, code: 'inverse', why: 'il est entre 0 et 1.' },
    { claim: 'cos B = 0,4 et AB = 6 donnent BC = 15.', ar: 'cos B = 0,4 و AB = 6 يعطيان BC = 15.', truth: true, code: 'hyp', why: '6 ÷ 0,4 = 15.' },
  ],
  ensemble: {
    intro: 'ABC rectangle en A, AB = 9 cm et cos B = 0,75. Calculons :', expr: 'BC',
    steps: [
      { type: 'mcq', q: 'A. BC est l’hypoténuse, donc…', options: [['BC = AB ÷ cos B', ''], ['BC = AB × cos B', 'hyp']] },
      { type: 'num', q: 'B. BC = 9 ÷ 0,75 = …', ans: 12, traps: [[6.75, 'hyp']], hint: '0,75 × 12 = 9.' },
      { type: 'mcq', q: 'C. Vérification : 12 > 9 ?', options: [['oui ✓', ''], ['non', 'hyp']] },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · cos B ou cos C', make(R) {
        const [a, b, c] = R.pick(TRI), s = R.int(0, 1);
        return numQ({ text: `ABC rectangle en A : AB = ${a}, AC = ${b}, BC = ${c}. Calcule cos ${s ? 'C' : 'B'}.`, label: `cos ${s ? 'C' : 'B'}`, ans: r2((s ? b : a) / c), traps: [[r2(c / (s ? b : a)), 'inverse'], [r2((s ? a : b) / c), 'angle']], hint: s ? 'AC ÷ BC.' : 'AB ÷ BC.' });
      } },
      { label: 'Niveau 2 · Le côté adjacent', make(R) {
        const k = R.pick(COS), h = R.int(2, 30) * 5;
        return numQ({ text: `ABC rectangle en A, BC = ${h} cm et cos B = ${R.nf(k, 2)}. Calcule AB.`, label: 'AB', unit: 'cm', ans: r2(h * k), traps: [[r2(h / k), 'adj']], hint: `AB = ${h} × ${R.nf(k, 2)}.` });
      } },
      { label: 'Niveau 3 · L’hypoténuse', make(R) {
        const k = R.pick(COS), h = R.int(2, 30) * 5, a = r2(h * k);
        return numQ({ text: `ABC rectangle en A, AB = ${R.nf(a, 2)} cm et cos B = ${R.nf(k, 2)}. Calcule BC.`, label: 'BC', unit: 'cm', ans: h, traps: [[r2(a * k), 'hyp']], hint: `BC = ${R.nf(a, 2)} ÷ ${R.nf(k, 2)}.` });
      } },
    ],
  },
  life: {
    q: 'Une échelle de 4 m fait avec le sol un angle B tel que cos B = 0,25. À quelle distance du mur est son pied, en m ?',
    ar: 'سلم طوله 4 m يصنع مع الأرض زاوية B بحيث cos B = 0,25. على أي بعد من الحائط توجد قدمه بالمتر؟',
    label: 'Distance', unit: 'm', ans: 1, traps: [[16, 'adj']],
    hint: '4 × 0,25.',
  },
  check: [
    { type: 'mcq', q: 'ABC rectangle en A. cos C = ?', ar: 'ABC قائم في A. cos C = ؟', options: [['AC ÷ BC', ''], ['AB ÷ BC', 'angle'], ['BC ÷ AC', 'inverse']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un élève trouve BC = 4 alors que AB = 6. Que penser ?', ar: 'وجد تلميذ BC = 4 بينما AB = 6. ماذا نستنتج؟', options: [['C’est faux, BC doit être plus long', ''], ['C’est possible', 'hyp']] },
  ],
  pass: 4,
  challenge: { text: 'ABC rectangle en A, BC = 10 et cos B = 0,6. Calcule AB, puis AC avec Pythagore. Donne AC.', label: 'AC', ans: 8,
    hint: 'AB = 6, puis AC² = 100 − 36.' },
  summary: [
    { text: 'Je calcule un cosinus.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le côté adjacent.', from: ['p1', 'c2'] },
    { text: 'Je calcule l’hypoténuse.', from: ['p2', 'c3'] },
    { text: 'Je repère le côté adjacent.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
