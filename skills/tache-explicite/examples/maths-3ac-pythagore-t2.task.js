/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [1.5, 2, 2.5], [2.4, 3.2, 4]];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Pythagore et trigonométrie',
    tache: 2, total: 3,
    title: 'Le triangle est-il rectangle ?',
    titleAr: 'هل المثلث قائم الزاوية؟',
    objective: 'Utiliser la réciproque de Pythagore pour prouver qu’un triangle est rectangle, ou qu’il ne l’est pas.',
    objectiveAr: 'استعمال عكس مبرهنة فيثاغورس لإثبات أن مثلثًا قائم الزاوية أو أنه ليس كذلك.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    grand: { fr: 'On compare le carré du PLUS GRAND côté avec la somme des carrés des deux autres.', ar: 'نقارن مربع أكبر ضلع بمجموع مربعي الضلعين الآخرين.' },
    somme: { fr: 'On compare des carrés, pas des longueurs : 5² et 3² + 4², pas 5 et 3 + 4.', ar: 'نقارن المربعات لا الأطوال: 5² و 3² + 4² وليس 5 و 3 + 4.' },
    egal: { fr: 'Si les deux nombres sont différents, le triangle n’est PAS rectangle.', ar: 'إذا كان العددان مختلفين فالمثلث ليس قائم الزاوية.' },
    sommet: { fr: 'L’angle droit est en face du plus grand côté : si BC est le plus grand, l’angle droit est en A.', ar: 'الزاوية القائمة مقابلة لأكبر ضلع: إذا كان BC الأكبر فالزاوية القائمة في A.' },
    double: { fr: 'Le carré n’est pas le double : 2,5² = 6,25.', ar: 'المربع ليس الضعف: 2,5² = 6,25.' },
  },
  keywords: [
    { fr: 'Réciproque', ar: 'العكس', def: 'Si BC² = AB² + AC², alors ABC est rectangle en A.', ex: '13² = 5² + 12²' },
    { fr: 'Plus grand côté', ar: 'أكبر ضلع', def: 'Le candidat pour être l’hypoténuse.', ex: '17 dans 8, 15, 17' },
    { fr: 'Calculs séparés', ar: 'حسابات منفصلة', def: 'On calcule d’un côté, puis de l’autre, puis on compare.', ex: '169 | 25 + 144 = 169' },
    { fr: 'Égalité', ar: 'تساوٍ', def: 'Les deux résultats sont les mêmes.', ex: '169 = 169' },
    { fr: 'Contraposée', ar: 'المضاد للعكس', def: 'Si BC² ≠ AB² + AC², le triangle n’est pas rectangle.', ex: '49 ≠ 45' },
    { fr: 'Rectangle en A', ar: 'قائم في A', def: 'L’angle droit est au sommet A.', ex: 'en face de [BC]' },
  ],
  prepare: [
    { q: '13² = ?', ar: '13² = ؟', options: [['169', ''], ['26', 'double']] },
    { q: 'Le plus grand côté parmi 9, 12, 15 est…', ar: 'أكبر ضلع من بين 9 و 12 و 15 هو…', options: [['15', ''], ['12', 'grand']] },
    { q: '6² + 8² = ?', ar: '6² + 8² = ؟', options: [['100', ''], ['14', 'somme'], ['196', 'somme']] },
  ],
  target: {
    task: 'Dire si un triangle dont on connaît les trois côtés est rectangle, et en quel sommet.',
    ar: 'تحديد ما إذا كان مثلث معلوم الأضلاع الثلاثة قائم الزاوية وفي أي رأس.',
    criteria: ['Je repère le plus grand côté.', 'Je calcule son carré, puis la somme des deux autres carrés, séparément.', 'Je compare et je conclus avec le bon sommet.'],
    method: ['Plus grand côté : [BC].', 'BC² = … et AB² + AC² = …', 'Égalité → rectangle en A (réciproque).', 'Pas d’égalité → pas rectangle.'],
  },
  retiens: [
    { title: 'La réciproque', ar: 'العكس', lines: ['AB = 8, AC = 15, BC = 17.', 'BC² = 289 ; AB² + AC² = 64 + 225 = 289.', 'BC² = AB² + AC², donc ABC est rectangle en A.'],
      check: { q: 'DE = 5, EF = 12, DF = 13. Le triangle est rectangle en…', ar: 'DE = 5 و EF = 12 و DF = 13. المثلث قائم في…', options: [['E', ''], ['D', 'sommet'], ['F', 'sommet']] } },
    { title: 'Pas rectangle', ar: 'ليس قائمًا', lines: ['AB = 4, AC = 5, BC = 7.', 'BC² = 49 ; AB² + AC² = 16 + 25 = 41.', '49 ≠ 41, donc ABC n’est pas rectangle.'],
      check: { q: 'Côtés 6, 7, 9 : 81 et 36 + 49 = 85. Le triangle…', ar: 'الأضلاع 6 و 7 و 9: 81 و 36 + 49 = 85. المثلث…', options: [['n’est pas rectangle', ''], ['est rectangle', 'egal']] },
      blanks: [
        { text: 'On met au carré le {0} côté.', answers: [0], code: 'grand' },
        { text: 'Si les deux résultats sont égaux, le triangle est {0}.', answers: [2], code: 'egal' },
        { text: 'Si [BC] est le plus grand côté, l’angle droit est en {0}.', answers: [4], code: 'sommet' },
      ],
      bank: ['plus grand', 'plus petit', 'rectangle', 'isocèle', 'A', 'B'] },
  ],
  example: {
    intro: 'RST avec RS = 2,4 cm, ST = 3,2 cm et RT = 4 cm. Est-il rectangle ?', expr: 'RS = 2,4 · ST = 3,2 · RT = 4',
    methods: [
      { name: 'Réciproque', ar: 'العكس', steps: [
        { predict: { q: 'Le plus grand côté est…', options: [['[RT]', ''], ['[ST]', 'grand']] }, op: 'repérer', lines: ['Plus grand côté : [RT]'], why: '4 > 3,2 > 2,4.' },
        { predict: { q: 'RT² = ?', options: [['16', ''], ['8', 'double']] }, op: 'carré', lines: ['RT² = 16'], why: '4 × 4.' },
        { predict: { q: 'RS² + ST² = 5,76 + 10,24 = ?', options: [['16', ''], ['5,6', 'somme']] }, op: 'somme', lines: ['RS² + ST² = 16'], why: '2,4² = 5,76 et 3,2² = 10,24.' },
        { lines: ['RT² = RS² + ST², donc RST est rectangle en S.'], why: 'S est en face de [RT].', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Côtés 3, 4, 5 : 3 + 4 ≠ 5, donc pas rectangle.', ar: 'الأضلاع 3 و 4 و 5: 3 + 4 ≠ 5 إذن ليس قائمًا.', truth: false, code: 'somme', why: '9 + 16 = 25 = 5² : rectangle.' },
    { claim: 'Côtés 10, 24, 26 : le triangle est rectangle.', ar: 'الأضلاع 10 و 24 و 26: المثلث قائم الزاوية.', truth: true, code: 'grand', why: '100 + 576 = 676 = 26².' },
    { claim: 'Avec AB = 26 le plus grand, l’angle droit est en A.', ar: 'إذا كان AB = 26 هو الأكبر فالزاوية القائمة في A.', truth: false, code: 'sommet', why: 'elle est en C, en face de [AB].' },
  ],
  ensemble: {
    intro: 'MNP avec MN = 20, NP = 21, MP = 29. Vérifions :', expr: 'MN = 20 · NP = 21 · MP = 29',
    steps: [
      { type: 'num', q: 'A. MP² = …', ans: 841, traps: [[58, 'double']], hint: '29 × 29.' },
      { type: 'num', q: 'B. MN² + NP² = …', ans: 841, traps: [[41, 'somme'], [1681, 'somme']], hint: '400 + 441.' },
      { type: 'mcq', q: 'C. Conclusion : MNP est…', options: [['rectangle en N', ''], ['rectangle en M', 'sommet'], ['pas rectangle', 'egal']] },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · Carré du plus grand côté', make(R) {
        const [a, b, c] = R.pick(TRIPLES), s = R.pick([[a, c, b], [c, a, b], [b, a, c]]);
        return numQ({ text: `Un triangle a pour côtés ${s.map(v => R.nf(v, 1)).join(' ; ')}. Calcule le carré du plus grand côté.`, label: 'Carré', ans: r2(c * c), traps: [[r2(2 * c), 'double'], [r2(b * b), 'grand']], hint: `Le plus grand : ${R.nf(c, 1)}.` });
      } },
      { label: 'Niveau 2 · Somme des deux autres carrés', make(R) {
        const [a, b, c0] = R.pick(TRIPLES), c = R.pick([c0, c0 + 1]);
        return numQ({ text: `Triangle de côtés ${R.nf(a, 1)} ; ${R.nf(b, 1)} ; ${R.nf(c, 1)}. Calcule la somme des carrés des deux plus petits côtés.`, label: 'Somme', ans: r2(a * a + b * b), traps: [[r2(a + b), 'somme'], [r2((a + b) ** 2), 'somme'], [r2(c * c + b * b), 'grand']], hint: `${R.nf(a, 1)}² + ${R.nf(b, 1)}².` });
      } },
      { label: 'Niveau 3 · Écart (0 = rectangle)', make(R) {
        const [a, b, c0] = R.pick(TRIPLES.slice(0, 6)), c = c0 + R.pick([0, 0, 1, 2]);
        return numQ({ text: `Triangle ABC : AB = ${a}, AC = ${b}, BC = ${c}. Calcule BC² − (AB² + AC²). Si c’est 0, il est rectangle en A.`, label: 'Écart', ans: c * c - a * a - b * b, traps: [[c - a - b, 'somme'], [a * a + b * b - c * c, 'grand']], hint: `${c * c} − (${a * a} + ${b * b}).` });
      } },
    ],
  },
  life: {
    q: 'Un menuisier vérifie un coin de cadre : il mesure 60 cm, 80 cm et la diagonale 100 cm. Calcule 60² + 80². (Si c’est 100², le coin est droit.)',
    ar: 'نجار يتحقق من زاوية إطار: يقيس 60 cm و 80 cm والقطر 100 cm. احسب 60² + 80². (إذا كان 100² فالزاوية قائمة.)',
    label: '60² + 80²', unit: 'cm²', ans: 10000, traps: [[140, 'somme'], [19600, 'somme'], [280, 'double']],
    hint: '3600 + 6400.',
  },
  check: [
    { type: 'mcq', q: 'Côtés 7, 24, 25. Le triangle…', ar: 'الأضلاع 7 و 24 و 25. المثلث…', options: [['est rectangle', ''], ['n’est pas rectangle', 'egal']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'KLM : KM est le plus grand côté et KM² = KL² + LM². L’angle droit est en…', ar: 'KLM: KM أكبر ضلع و KM² = KL² + LM². الزاوية القائمة في…', options: [['L', ''], ['K', 'sommet'], ['M', 'sommet']] },
  ],
  pass: 4,
  challenge: { text: 'Un triangle a pour côtés 9, 40 et x, le plus grand. Pour quel x est-il rectangle ?', label: 'x', ans: 41,
    hint: 'x² = 81 + 1600.' },
  summary: [
    { text: 'Je repère le plus grand côté et je calcule son carré.', from: ['p0', 'ret0'] },
    { text: 'Je calcule la somme des deux autres carrés.', from: ['p1', 'c2'] },
    { text: 'Je compare et je conclus.', from: ['p2', 'c3'] },
    { text: 'Je nomme le sommet de l’angle droit.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
