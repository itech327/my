/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les quadrilatères particuliers',
    tache: 2, total: 3,
    title: 'Côtés et diagonales',
    titleAr: 'الأضلاع والقطران',
    objective: 'Utiliser les côtés et les diagonales du parallélogramme, du rectangle et du losange pour calculer des longueurs.',
    objectiveAr: 'استعمال أضلاع وقطري متوازي الأضلاع والمستطيل والمعين لحساب أطوال.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    milieu: { fr: 'Les diagonales d’un parallélogramme se coupent en leur MILIEU : OA = AC ÷ 2.', ar: 'قطرا متوازي الأضلاع يتقاطعان في منتصفيهما: OA = AC ÷ 2.' },
    double: { fr: 'Si OA est connu, la diagonale entière est AC = 2 × OA.', ar: 'إذا علمنا OA فالقطر كاملًا AC = 2 × OA.' },
    rect: { fr: 'Dans un rectangle, les diagonales ont la même longueur : AC = BD.', ar: 'في المستطيل القطران متساويان: AC = BD.' },
    losange: { fr: 'Dans un losange, les quatre côtés sont égaux : périmètre = 4 × côté.', ar: 'في المعين الأضلاع الأربعة متساوية: المحيط = 4 × الضلع.' },
    perim: { fr: 'Périmètre d’un parallélogramme = 2 × (a + b), pas a + b.', ar: 'محيط متوازي الأضلاع = 2 × (a + b) وليس a + b.' },
  },
  keywords: [
    { fr: 'Diagonale', ar: 'قطر', def: 'Segment qui joint deux sommets opposés.', ex: '[AC], [BD]' },
    { fr: 'Centre O', ar: 'المركز O', def: 'Point de rencontre des diagonales : leur milieu.', ex: 'OA = OC' },
    { fr: 'Côtés opposés', ar: 'ضلعان متقابلان', def: 'Égaux dans un parallélogramme.', ex: 'AB = CD' },
    { fr: 'Rectangle', ar: 'مستطيل', def: 'Diagonales de même longueur.', ex: 'AC = BD' },
    { fr: 'Losange', ar: 'معين', def: '4 côtés égaux, diagonales perpendiculaires.', ex: '' },
    { fr: 'Périmètre', ar: 'محيط', def: 'Somme des longueurs des côtés.', ex: '2 × (5 + 3) = 16' },
  ],
  prepare: [
    { q: '9 ÷ 2 = ?', ar: '9 ÷ 2 = ؟', options: [['4,5', ''], ['18', 'double']] },
    { q: '2 × (6 + 4) = ?', ar: '2 × (6 + 4) = ؟', options: [['20', ''], ['10', 'perim'], ['16', 'perim']] },
    { q: 'Un losange de côté 5 a un périmètre de…', ar: 'معين ضلعه 5 محيطه…', options: [['20', ''], ['10', 'losange']] },
  ],
  target: {
    task: 'Calculer des longueurs dans un quadrilatère particulier.',
    ar: 'حساب أطوال في رباعي خاص.',
    criteria: ['Je reconnais le quadrilatère.', 'J’utilise la bonne propriété (milieu, diagonales égales, côtés égaux).', 'Je calcule et je vérifie.'],
    method: ['Parallélogramme : côtés opposés égaux, diagonales de même milieu.', 'Rectangle : en plus, diagonales égales.', 'Losange : en plus, 4 côtés égaux.', 'Calculer, puis vérifier.'],
  },
  retiens: [
    { title: 'Diagonales', ar: 'القطران', lines: ['ABCD parallélogramme de centre O, AC = 10.', 'OA = OC = 5.', 'Rectangle : BD = AC = 10, donc OB = 5 aussi.'],
      check: { q: 'Parallélogramme de centre O, OB = 3,5. BD = ?', ar: 'متوازي أضلاع مركزه O، OB = 3,5. BD = ؟', options: [['7', ''], ['1,75', 'double']] } },
    { title: 'Périmètres', ar: 'المحيطات', lines: ['Parallélogramme de côtés 7 et 4 : P = 2 × 11 = 22.', 'Losange de côté 6 : P = 24.', 'Rectangle 8 × 3 : P = 22.'],
      check: { q: 'Parallélogramme de côtés 9 et 5. Périmètre ?', ar: 'متوازي أضلاع ضلعاه 9 و 5. المحيط؟', options: [['28', ''], ['14', 'perim'], ['45', 'perim']] },
      blanks: [
        { text: 'Les diagonales d’un parallélogramme se coupent en leur {0}.', answers: [0], code: 'milieu' },
        { text: 'Dans un rectangle, les diagonales sont {0}.', answers: [2], code: 'rect' },
        { text: 'Dans un losange, les 4 {0} sont égaux.', answers: [4], code: 'losange' },
      ],
      bank: ['milieu', 'extrémité', 'égales', 'parallèles', 'côtés', 'angles'] },
  ],
  example: {
    intro: 'ABCD est un rectangle de centre O. AB = 8, OA = 5. Calculer :', expr: 'AC, BD et OB',
    methods: [
      { name: 'Propriétés', ar: 'الخاصيات', steps: [
        { predict: { q: 'AC = ?', options: [['10', ''], ['2,5', 'double']] }, op: '× 2', lines: ['AC = 2 × OA = 10'], why: 'O est le milieu de [AC].' },
        { predict: { q: 'BD = ?', options: [['10', ''], ['8', 'rect']] }, op: 'rectangle', lines: ['BD = AC = 10'], why: 'Diagonales égales du rectangle.' },
        { lines: ['OB = BD ÷ 2 = 5'], why: 'O milieu de [BD].', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Dans tout parallélogramme, AC = BD.', ar: 'في كل متوازي أضلاع AC = BD.', truth: false, code: 'rect', why: 'seulement dans le rectangle.' },
    { claim: 'Centre O, OA = 4 : AC = 8.', ar: 'المركز O و OA = 4: AC = 8.', truth: true, code: 'double', why: '2 × 4.' },
    { claim: 'Losange de côté 7 : périmètre 14.', ar: 'معين ضلعه 7: المحيط 14.', truth: false, code: 'losange', why: '4 × 7 = 28.' },
  ],
  ensemble: {
    intro: 'EFGH est un losange de centre O, de côté 6,5. EG = 12.', expr: 'EF = 6,5 · EG = 12',
    steps: [
      { type: 'num', q: 'A. Périmètre = …', ans: 26, traps: [[13, 'losange']], hint: '4 × 6,5.' },
      { type: 'num', q: 'B. OE = …', ans: 6, traps: [[24, 'double']], hint: '12 ÷ 2.' },
      { type: 'mcq', q: 'C. Les diagonales d’un losange sont…', options: [['perpendiculaires', ''], ['toujours égales', 'rect']] },
    ],
  },
  practice: {
    prompt: 'Calcule la longueur demandée.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Demi-diagonale', make(R) { const d = r1(R.int(30, 250) / 10);
        if (R.int(0, 1)) return numQ({ text: `ABCD est un parallélogramme de centre O et AC = ${N(d)}. Calcule OA.`, label: 'OA', ans: Math.round(d * 50) / 100, traps: [[r1(d * 2), 'double'], [d, 'milieu']], hint: `${N(d)} ÷ 2.` });
        return numQ({ text: `ABCD est un parallélogramme de centre O et OB = ${N(d)}. Calcule BD.`, label: 'BD', ans: r1(2 * d), traps: [[Math.round(d * 50) / 100, 'double'], [d, 'milieu']], hint: `2 × ${N(d)}.` }); } },
      { label: 'Niveau 2 · Rectangle', make(R) { const o = R.int(2, 15);
        return numQ({ text: `ABCD est un rectangle de centre O et OA = ${o}. Calcule BD.`, label: 'BD', ans: 2 * o, traps: [[o, 'rect'], [o / 2, 'double']], hint: `AC = ${2 * o}, et BD = AC.` }); } },
      { label: 'Niveau 3 · Périmètres', make(R) { const a = R.int(3, 15), b = R.int(2, 12); if (a === b) return this.make(R);
        if (R.int(0, 1)) return numQ({ text: `Un parallélogramme a des côtés de ${a} cm et ${b} cm. Calcule son périmètre.`, label: 'Périmètre', unit: 'cm', ans: 2 * (a + b), traps: [[a + b, 'perim'], [a * b, 'perim'], [4 * a, 'losange']].filter(t => t[0] !== 2 * (a + b)), hint: `2 × (${a} + ${b}).` });
        return numQ({ text: `Un losange a un périmètre de ${4 * a} cm. Calcule son côté.`, label: 'Côté', unit: 'cm', ans: a, traps: [[2 * a, 'losange'], [4 * a * 4, 'losange']], hint: `${4 * a} ÷ 4.` }); } },
    ],
  },
  life: {
    q: 'Un cerf-volant en forme de losange a un côté de 45 cm. Quelle longueur de ruban faut-il pour faire tout le tour, en cm ?',
    ar: 'طائرة ورقية على شكل معين ضلعها 45 cm. ما طول الشريط اللازم لتطويقها كلها بالسنتيمتر؟',
    label: 'Ruban', unit: 'cm', ans: 180, traps: [[90, 'losange'], [2025, 'perim']],
    hint: '4 × 45.',
  },
  check: [
    { type: 'mcq', q: 'Dans quel quadrilatère les diagonales ont-elles toujours la même longueur ?', ar: 'في أي رباعي يكون القطران دائمًا متساويين؟', options: [['le rectangle', ''], ['le parallélogramme', 'rect'], ['le losange', 'rect']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Parallélogramme de centre O : OA = OC car…', ar: 'متوازي أضلاع مركزه O: OA = OC لأن…', options: [['O est le milieu de [AC]', ''], ['les côtés sont égaux', 'losange']] },
  ],
  pass: 4,
  challenge: { text: 'Un rectangle a un périmètre de 34 cm et une longueur de 12 cm. Calcule sa largeur.', label: 'Largeur', unit: 'cm', ans: 5,
    hint: 'L + l = 17.' },
  summary: [
    { text: 'J’utilise le milieu des diagonales.', from: ['p0', 'ret0'] },
    { text: 'J’utilise les diagonales du rectangle.', from: ['p1', 'c2'] },
    { text: 'Je calcule un périmètre.', from: ['p2', 'c3'] },
    { text: 'Je distingue les quadrilatères.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
