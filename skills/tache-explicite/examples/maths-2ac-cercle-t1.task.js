/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Triangle rectangle et cercle',
    tache: 1, total: 3,
    title: 'La médiane relative à l’hypoténuse',
    titleAr: 'المتوسط المتعلق بالوتر',
    objective: 'Utiliser : dans un triangle rectangle, la médiane relative à l’hypoténuse mesure la moitié de l’hypoténuse.',
    objectiveAr: 'استعمال: في مثلث قائم الزاوية، طول المتوسط المتعلق بالوتر يساوي نصف طول الوتر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    moitie: { fr: 'La médiane vaut la MOITIÉ de l’hypoténuse : AI = BC ÷ 2.', ar: 'المتوسط يساوي نصف الوتر: AI = BC ÷ 2.' },
    double: { fr: 'Si on connaît la médiane, l’hypoténuse est le DOUBLE : BC = 2 × AI.', ar: 'إذا علمنا المتوسط فالوتر ضعفه: BC = 2 × AI.' },
    cote: { fr: 'C’est la médiane relative à l’HYPOTÉNUSE (issue du sommet de l’angle droit), pas à un autre côté.', ar: 'إنه المتوسط المتعلق بالوتر (الصادر من رأس الزاوية القائمة) وليس بضلع آخر.' },
    reciproque: { fr: 'Réciproque : si la médiane AI vaut BC ÷ 2, alors le triangle est rectangle en A.', ar: 'العكس: إذا كان المتوسط AI يساوي BC ÷ 2 فالمثلث قائم في A.' },
  },
  keywords: [
    { fr: 'Médiane', ar: 'متوسط', def: 'Segment d’un sommet au milieu du côté opposé.', ex: '[AI], I milieu de [BC]' },
    { fr: 'Hypoténuse', ar: 'الوتر', def: 'Côté opposé à l’angle droit.', ex: '[BC]' },
    { fr: 'Propriété', ar: 'الخاصية', def: 'AI = BC ÷ 2 si ABC rectangle en A.', ex: '' },
    { fr: 'Réciproque', ar: 'العكس', def: 'AI = BC ÷ 2 ⇒ rectangle en A.', ex: '' },
    { fr: 'Milieu I', ar: 'المنتصف I', def: 'IB = IC = IA.', ex: '' },
    { fr: 'Triangle isocèle', ar: 'مثلث متساوي الساقين', def: 'AIB et AIC sont isocèles en I.', ex: '' },
  ],
  prepare: [
    { q: '13 ÷ 2 = ?', ar: '13 ÷ 2 = ؟', options: [['6,5', ''], ['26', 'moitie']] },
    { q: 'ABC rectangle en A. L’hypoténuse est…', ar: 'ABC قائم في A. الوتر هو…', options: [['[BC]', ''], ['[AB]', 'cote']] },
    { q: 'I milieu de [BC], BC = 10. IB = ?', ar: 'I منتصف [BC] و BC = 10. IB = ؟', options: [['5', ''], ['10', 'moitie']] },
  ],
  target: {
    task: 'Calculer la médiane relative à l’hypoténuse, ou l’hypoténuse à partir de la médiane.',
    ar: 'حساب المتوسط المتعلق بالوتر أو الوتر انطلاقًا من المتوسط.',
    criteria: ['Je repère l’angle droit et l’hypoténuse.', 'Je repère la médiane issue de l’angle droit.', 'AI = BC ÷ 2 ou BC = 2 × AI.'],
    method: ['ABC rectangle en A, I milieu de [BC].', 'Donc AI = BC ÷ 2.', 'Et IA = IB = IC.', 'Réciproque : AI = BC ÷ 2 ⇒ rectangle en A.'],
  },
  retiens: [
    { title: 'La propriété', ar: 'الخاصية', lines: ['ABC rectangle en A, BC = 12, I milieu de [BC].', 'AI = 12 ÷ 2 = 6.', 'IA = IB = IC = 6.'],
      check: { q: 'Rectangle en A, BC = 9. AI = ?', ar: 'قائم في A و BC = 9. AI = ؟', options: [['4,5', ''], ['18', 'moitie'], ['9', 'moitie']] } },
    { title: 'La réciproque', ar: 'العكس', lines: ['I milieu de [BC], BC = 8, IA = 4.', 'IA = BC ÷ 2 : ABC est rectangle en A.', 'Si IA = 5, il ne l’est pas.'],
      check: { q: 'I milieu de [EF], EF = 14, GI = 7. Le triangle EFG est…', ar: 'I منتصف [EF] و EF = 14 و GI = 7. المثلث EFG…', options: [['rectangle en G', ''], ['rectangle en I', 'reciproque'], ['quelconque', 'reciproque']] },
      blanks: [
        { text: 'La médiane relative à l’hypoténuse vaut la {0} de l’hypoténuse.', answers: [0], code: 'moitie' },
        { text: 'Si AI = 7, alors BC = {0}.', answers: [2], code: 'double' },
        { text: 'L’angle droit est au sommet {0} de la médiane.', answers: [4], code: 'reciproque' },
      ],
      bank: ['moitié', 'double', '14', '3,5', 'de départ', 'd’arrivée'] },
  ],
  example: {
    intro: 'ABC est rectangle en A, AB = 6 et AC = 8. I est le milieu de [BC]. Calculer :', expr: 'AI',
    methods: [
      { name: 'Pythagore puis médiane', ar: 'فيثاغورس ثم المتوسط', steps: [
        { predict: { q: 'BC = ?', options: [['10', ''], ['14', 'cote']] }, op: 'Pythagore', lines: ['BC² = 36 + 64 = 100, BC = 10'], why: '' },
        { predict: { q: 'AI = ?', options: [['5', ''], ['20', 'moitie']] }, op: '÷ 2', lines: ['AI = 10 ÷ 2 = 5'], why: 'Médiane relative à l’hypoténuse.' },
        { lines: ['AI = 5'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Rectangle en A, BC = 20 : AI = 10.', ar: 'قائم في A و BC = 20: AI = 10.', truth: true, code: 'moitie', why: '20 ÷ 2.' },
    { claim: 'Rectangle en A : la médiane issue de B vaut AC ÷ 2.', ar: 'قائم في A: المتوسط الصادر من B يساوي AC ÷ 2.', truth: false, code: 'cote', why: 'la propriété concerne la médiane issue de A.' },
    { claim: 'AI = 3 : BC = 1,5.', ar: 'AI = 3: BC = 1,5.', truth: false, code: 'double', why: 'BC = 6.' },
  ],
  ensemble: {
    intro: 'MNP rectangle en M, K milieu de [NP], MK = 7,5.', expr: 'MK = 7,5',
    steps: [
      { type: 'num', q: 'A. NP = …', ans: 15, traps: [[3.75, 'double']], hint: '2 × 7,5.' },
      { type: 'num', q: 'B. KN = …', ans: 7.5, traps: [[15, 'moitie']], hint: 'KN = KM.' },
      { type: 'mcq', q: 'C. Le triangle MKN est…', options: [['isocèle en K', ''], ['rectangle en K', 'reciproque']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · La médiane', make(R) { const h = R.pick([R.int(4, 40), r2(R.int(41, 299) / 10)]);
        return numQ({ text: `ABC est rectangle en A, BC = ${N(h)}. I est le milieu de [BC]. Calcule AI.`, label: 'AI', ans: r2(h / 2), traps: [[r2(h * 2), 'moitie'], [h, 'moitie']], hint: `${N(h)} ÷ 2.` }); } },
      { label: 'Niveau 2 · L’hypoténuse', make(R) { const m = R.pick([R.int(2, 25), r2(R.int(21, 199) / 10)]);
        return numQ({ text: `ABC est rectangle en A, I milieu de [BC] et AI = ${N(m)}. Calcule BC.`, label: 'BC', ans: r2(2 * m), traps: [[r2(m / 2), 'double'], [m, 'double']], hint: `2 × ${N(m)}.` }); } },
      { label: 'Niveau 3 · Pythagore puis médiane', make(R) { const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
        return numQ({ text: `ABC est rectangle en A, AB = ${a}, AC = ${b}. I milieu de [BC]. Calcule AI.`, label: 'AI', ans: c / 2, traps: [[c, 'moitie'], [(a + b) / 2, 'cote'], [b / 2, 'cote']].filter(t => t[0] !== c / 2), hint: `BC = ${c}.` }); } },
    ],
  },
  life: {
    q: 'Une équerre de charpentier forme un triangle rectangle dont l’hypoténuse mesure 1,3 m. Le point au milieu de l’hypoténuse est à quelle distance du coin droit, en m ?',
    ar: 'كوس نجار يشكل مثلثًا قائم الزاوية وتره 1,3 m. على أي مسافة يوجد منتصف الوتر من الزاوية القائمة بالمتر؟',
    label: 'Distance', unit: 'm', ans: 0.65, traps: [[2.6, 'moitie'], [1.3, 'moitie']],
    hint: '1,3 ÷ 2.',
  },
  check: [
    { type: 'mcq', q: 'ABC rectangle en A, I milieu de [BC]. Alors…', ar: 'ABC قائم في A و I منتصف [BC]. إذن…', options: [['IA = IB = IC', ''], ['IA = AB', 'cote']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'I milieu de [BC], BC = 10, AI = 6. ABC est…', ar: 'I منتصف [BC] و BC = 10 و AI = 6. ABC…', options: [['non rectangle en A', ''], ['rectangle en A', 'reciproque']] },
  ],
  pass: 4,
  challenge: { text: 'ABC rectangle en A, I milieu de [BC], AI = 6,5 et AB = 5. Calcule AC.', label: 'AC', ans: 12,
    hint: 'BC = 13, puis Pythagore.' },
  summary: [
    { text: 'Je calcule la médiane.', from: ['p0', 'ret0'] },
    { text: 'Je calcule l’hypoténuse.', from: ['p1', 'c2'] },
    { text: 'Je combine Pythagore et la médiane.', from: ['p2', 'c3'] },
    { text: 'J’utilise la réciproque.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
