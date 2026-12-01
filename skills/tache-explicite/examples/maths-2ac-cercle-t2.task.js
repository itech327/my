/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Triangle rectangle et cercle',
    tache: 2, total: 3,
    title: 'Le cercle circonscrit au triangle rectangle',
    titleAr: 'الدائرة المحيطة بالمثلث القائم الزاوية',
    objective: 'Le centre est le milieu de l’hypoténuse et le rayon vaut la moitié de l’hypoténuse.',
    objectiveAr: 'المركز هو منتصف الوتر والشعاع يساوي نصف الوتر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    centre: { fr: 'Le centre du cercle circonscrit à un triangle rectangle est le MILIEU de l’hypoténuse.', ar: 'مركز الدائرة المحيطة بمثلث قائم الزاوية هو منتصف الوتر.' },
    rayon: { fr: 'Rayon = hypoténuse ÷ 2 (l’hypoténuse est un diamètre).', ar: 'الشعاع = الوتر ÷ 2 (الوتر قطر).' },
    hypo: { fr: 'Calcule d’abord l’hypoténuse avec Pythagore si elle n’est pas donnée.', ar: 'احسب أولًا الوتر بفيثاغورس إذا لم يكن معطى.' },
    perim: { fr: 'Périmètre du cercle = 2 × π × r = π × hypoténuse.', ar: 'محيط الدائرة = 2 × π × r = π × الوتر.' },
  },
  keywords: [
    { fr: 'Cercle circonscrit', ar: 'الدائرة المحيطة', def: 'Passe par les trois sommets.', ex: '' },
    { fr: 'Centre', ar: 'المركز', def: 'Milieu de l’hypoténuse (triangle rectangle).', ex: '' },
    { fr: 'Diamètre', ar: 'القطر', def: 'L’hypoténuse.', ex: '' },
    { fr: 'Rayon', ar: 'الشعاع', def: 'Hypoténuse ÷ 2.', ex: 'BC = 10 : r = 5' },
    { fr: 'Pythagore', ar: 'فيثاغورس', def: 'Pour trouver l’hypoténuse.', ex: '' },
    { fr: 'π ≈ 3,14', ar: 'π ≈ 3,14', def: 'Pour le périmètre.', ex: '' },
  ],
  prepare: [
    { q: '√(81 + 144) = ?', ar: '√(81 + 144) = ؟', options: [['15', ''], ['21', 'hypo']] },
    { q: '17 ÷ 2 = ?', ar: '17 ÷ 2 = ؟', options: [['8,5', ''], ['34', 'rayon']] },
    { q: '3,14 × 10 = ?', ar: '3,14 × 10 = ؟', options: [['31,4', ''], ['62,8', 'perim']] },
  ],
  target: {
    task: 'Trouver le centre et le rayon du cercle circonscrit à un triangle rectangle.',
    ar: 'إيجاد مركز وشعاع الدائرة المحيطة بمثلث قائم الزاوية.',
    criteria: ['Je repère l’hypoténuse.', 'Je la calcule avec Pythagore si besoin.', 'Rayon = hypoténuse ÷ 2.'],
    method: ['Centre : milieu de l’hypoténuse.', 'BC (donné ou par Pythagore).', 'r = BC ÷ 2.', 'Périmètre du cercle si demandé : π × BC.'],
  },
  retiens: [
    { title: 'Centre et rayon', ar: 'المركز والشعاع', lines: ['ABC rectangle en A, BC = 13.', 'Centre : milieu de [BC].', 'Rayon : 6,5.'],
      check: { q: 'Rectangle en A, BC = 22. Rayon ?', ar: 'قائم في A و BC = 22. الشعاع؟', options: [['11', ''], ['22', 'rayon'], ['44', 'rayon']] } },
    { title: 'Avec Pythagore', ar: 'بفيثاغورس', lines: ['AB = 9, AC = 12 : BC = 15.', 'Rayon : 7,5.', 'Périmètre du cercle : 3,14 × 15 = 47,1.'],
      check: { q: 'AB = 6, AC = 8 (rectangle en A). Rayon ?', ar: 'AB = 6 و AC = 8 (قائم في A). الشعاع؟', options: [['5', ''], ['7', 'hypo'], ['10', 'rayon']] },
      blanks: [
        { text: 'Le centre est le {0} de l’hypoténuse.', answers: [0], code: 'centre' },
        { text: 'L’hypoténuse est un {0} du cercle.', answers: [2], code: 'rayon' },
        { text: 'Rayon = hypoténuse {0} 2.', answers: [5], code: 'rayon' },
      ],
      bank: ['milieu', 'sommet', 'diamètre', 'rayon', '×', '÷'] },
  ],
  example: {
    intro: 'EFG rectangle en E, EF = 8, EG = 15. Calculer :', expr: 'le rayon du cercle circonscrit',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'FG = ?', options: [['17', ''], ['23', 'hypo']] }, op: 'Pythagore', lines: ['FG² = 64 + 225 = 289, FG = 17'], why: '' },
        { predict: { q: 'Rayon = ?', options: [['8,5', ''], ['17', 'rayon']] }, op: '÷ 2', lines: ['r = 8,5'], why: 'FG est un diamètre.' },
        { lines: ['Centre : milieu de [FG], rayon 8,5'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le centre du cercle circonscrit est le sommet de l’angle droit.', ar: 'مركز الدائرة المحيطة هو رأس الزاوية القائمة.', truth: false, code: 'centre', why: 'c’est le milieu de l’hypoténuse.' },
    { claim: 'BC = 18 : rayon 9.', ar: 'BC = 18: الشعاع 9.', truth: true, code: 'rayon', why: '18 ÷ 2.' },
    { claim: 'AB = 5, AC = 12 : rayon 8,5.', ar: 'AB = 5 و AC = 12: الشعاع 8,5.', truth: false, code: 'hypo', why: 'BC = 13, r = 6,5.' },
  ],
  ensemble: {
    intro: 'ABC rectangle en A, AB = 12, AC = 16.', expr: 'AB = 12 · AC = 16',
    steps: [
      { type: 'num', q: 'A. BC = …', ans: 20, traps: [[28, 'hypo']], hint: '√(144 + 256).' },
      { type: 'num', q: 'B. Rayon = …', ans: 10, traps: [[20, 'rayon'], [14, 'hypo']], hint: '20 ÷ 2.' },
      { type: 'num', q: 'C. Périmètre du cercle (π ≈ 3,14) = …', ans: 62.8, traps: [[31.4, 'perim'], [125.6, 'perim']], hint: '3,14 × 20.' },
    ],
  },
  practice: {
    prompt: 'ABC est rectangle en A. Calcule.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · Rayon (BC donné)', make(R) { const h = R.int(4, 50);
        return numQ({ text: `BC = ${h}. Rayon du cercle circonscrit ?`, label: 'r', ans: h / 2, traps: [[h, 'rayon'], [2 * h, 'rayon']], hint: `${h} ÷ 2.` }); } },
      { label: 'Niveau 2 · Rayon (AB et AC donnés)', make(R) { const [a, b, c] = R.pick(TRI);
        return numQ({ text: `AB = ${a}, AC = ${b}. Rayon du cercle circonscrit ?`, label: 'r', ans: c / 2, traps: [[c, 'rayon'], [(a + b) / 2, 'hypo']].filter(t => t[0] !== c / 2), hint: `BC = ${c}.` }); } },
      { label: 'Niveau 3 · Périmètre du cercle', make(R) { const [a, b, c] = R.pick(TRI);
        return numQ({ text: `AB = ${a}, AC = ${b}. Périmètre du cercle circonscrit (π ≈ 3,14) ?`, label: 'P', ans: r2(3.14 * c), traps: [[r2(3.14 * c / 2), 'perim'], [r2(2 * 3.14 * c), 'perim'], [r2(3.14 * (a + b)), 'hypo']], hint: `Diamètre ${c}.` }); } },
    ],
  },
  life: {
    q: 'Une table triangulaire rectangle a des côtés de l’angle droit de 0,9 m et 1,2 m. On veut une nappe ronde qui passe par les trois coins. Rayon de la nappe, en m ?',
    ar: 'طاولة على شكل مثلث قائم الزاوية ضلعا زاويته القائمة 0,9 m و 1,2 m. نريد غطاء دائريًا يمر من الزوايا الثلاث. شعاع الغطاء بالمتر؟',
    label: 'r', unit: 'm', ans: 0.75, traps: [[1.5, 'rayon'], [1.05, 'hypo']],
    hint: 'Hypoténuse 1,5 m.',
  },
  check: [
    { type: 'mcq', q: 'Le centre du cercle circonscrit à ABC rectangle en A est…', ar: 'مركز الدائرة المحيطة بـ ABC القائم في A هو…', options: [['le milieu de [BC]', ''], ['le point A', 'centre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans le cercle circonscrit, l’hypoténuse est…', ar: 'في الدائرة المحيطة، الوتر…', options: [['un diamètre', ''], ['un rayon', 'rayon']] },
  ],
  pass: 4,
  challenge: { text: 'Le cercle circonscrit à ABC (rectangle en A) a un rayon de 12,5 et AB = 7. Calcule AC.', label: 'AC', ans: 24,
    hint: 'BC = 25.' },
  summary: [
    { text: 'Je trouve le rayon.', from: ['p0', 'ret0'] },
    { text: 'Je passe par Pythagore.', from: ['p1', 'c2'] },
    { text: 'Je calcule le périmètre du cercle.', from: ['p2', 'c3'] },
    { text: 'Je situe le centre.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
