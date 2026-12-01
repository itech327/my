/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const PI = 3.14;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Le cercle',
    tache: 3, total: 3,
    title: 'L’aire du disque',
    titleAr: 'مساحة القرص',
    objective: 'Calculer l’aire d’un disque : A = π × r × r, avec π ≈ 3,14.',
    objectiveAr: 'حساب مساحة القرص: A = π × r × r مع π ≈ 3,14.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    carre: { fr: 'r² = r × r, pas 2 × r.', ar: 'r² = r × r وليس 2 × r.' },
    rayon: { fr: 'Utilise le RAYON : si on donne le diamètre, divise d’abord par 2.', ar: 'استعمل الشعاع: إذا أعطي القطر قسّمه أولًا على 2.' },
    perim: { fr: 'L’aire n’est pas le périmètre 2πr.', ar: 'المساحة ليست المحيط 2πr.' },
    unite: { fr: 'Une aire s’écrit en cm² ou m².', ar: 'المساحة تكتب بـ cm² أو m².' },
  },
  keywords: [
    { fr: 'Disque', ar: 'قرص', def: 'L’intérieur du cercle.', ex: '' },
    { fr: 'Aire du disque', ar: 'مساحة القرص', def: 'A = π × r².', ex: 'r = 10 : 314' },
    { fr: 'r²', ar: 'r²', def: 'r × r.', ex: '5² = 25' },
    { fr: 'cm²', ar: 'cm²', def: 'Unité d’aire.', ex: '' },
    { fr: 'Demi-disque', ar: 'نصف قرص', def: 'La moitié de l’aire.', ex: '' },
    { fr: 'Couronne', ar: 'تاج', def: 'Grand disque moins petit disque.', ex: '' },
  ],
  prepare: [
    { q: '6² = ?', ar: '6² = ؟', options: [['36', ''], ['12', 'carre']] },
    { q: '3,14 × 100 = ?', ar: '3,14 × 100 = ؟', options: [['314', ''], ['31,4', 'unite']] },
    { q: 'D = 8 : r = ?', ar: 'D = 8: r = ؟', options: [['4', ''], ['16', 'rayon']] },
  ],
  target: {
    task: 'Calculer l’aire d’un disque.',
    ar: 'حساب مساحة قرص.',
    criteria: ['Je prends le rayon.', 'Je calcule r × r.', 'Je multiplie par 3,14 et j’écris des cm².'],
    method: ['r (ou D ÷ 2).', 'r² = r × r.', 'A = 3,14 × r².', 'Unité : cm².'],
  },
  retiens: [
    { title: 'La formule', ar: 'الصيغة', lines: ['r = 5 cm : r² = 25.', 'A = 3,14 × 25 = 78,5 cm².', 'Le périmètre, lui, vaut 31,4 cm.'],
      check: { q: 'r = 3 cm. A = ?', ar: 'r = 3 cm. A = ؟', options: [['28,26 cm²', ''], ['18,84 cm²', 'perim']] } },
    { title: 'Avec le diamètre', ar: 'بالقطر', lines: ['D = 10 cm : r = 5 cm.', 'A = 3,14 × 25 = 78,5 cm².', 'Pas 3,14 × 100 !'],
      check: { q: 'D = 4 m. A = ?', ar: 'D = 4 m. A = ؟', options: [['12,56 m²', ''], ['50,24 m²', 'rayon']] },
      blanks: [
        { text: 'A = π × {0}.', answers: [0], code: 'carre' },
        { text: 'Si on donne D, r = D {0} 2.', answers: [3], code: 'rayon' },
        { text: 'L’aire s’écrit en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['r²', '2r', '×', '÷', 'cm²', 'cm'] },
  ],
  example: {
    intro: 'Un bassin circulaire a un diamètre de 6 m. Calculer :', expr: 'l’aire de sa surface (π ≈ 3,14)',
    methods: [
      { name: 'πr²', ar: 'πr²', steps: [
        { predict: { q: 'r = ?', options: [['3 m', ''], ['6 m', 'rayon']] }, op: 'r', lines: ['r = 3 m'], why: '' },
        { predict: { q: 'A = ?', options: [['3,14 × 9 = 28,26 m²', ''], ['3,14 × 6 = 18,84 m²', 'carre']] }, op: 'A', lines: ['A = 28,26 m²'], why: '' },
        { lines: ['A ≈ 28,26 m²'], why: 'Unité au carré.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'r = 4 : A = 3,14 × 8 = 25,12.', ar: 'r = 4: A = 3,14 × 8 = 25,12.', truth: false, code: 'carre', why: 'r² = 16 : A = 50,24.' },
    { claim: 'r = 10 : A = 314 cm².', ar: 'r = 10: A = 314 cm².', truth: true, code: 'carre', why: '3,14 × 100.' },
    { claim: 'D = 2 : A = 3,14 × 4.', ar: 'D = 2: A = 3,14 × 4.', truth: false, code: 'rayon', why: 'r = 1 : A = 3,14.' },
  ],
  ensemble: {
    intro: 'Une nappe ronde de rayon 70 cm.', expr: 'r = 70 cm',
    steps: [
      { type: 'num', q: 'A. r² = …', ans: 4900, traps: [[140, 'carre']], hint: '70 × 70.' },
      { type: 'num', q: 'B. A = 3,14 × 4 900 = …', ans: 15386, traps: [[439.6, 'perim']], hint: '' },
      { type: 'mcq', q: 'C. Unité :', options: [['cm²', ''], ['cm', 'unite']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’aire du disque (π ≈ 3,14).', newLabel: 'Nouveau disque',
    levels: [
      { label: 'Niveau 1 · Avec le rayon', make(R) { const r = R.int(1, 25); if (r === 2) return this.make(R);
        return numQ({ text: `Disque de rayon ${r} cm.`, label: 'A', unit: 'cm²', ans: r2(PI * r * r), traps: [[r2(PI * 2 * r), 'carre'], [r2(PI * r), 'carre']].filter(t => t[0] !== r2(PI * r * r)), hint: `3,14 × ${r} × ${r}.` }); } },
      { label: 'Niveau 2 · Avec le diamètre', make(R) { const r = R.int(1, 20);
        return numQ({ text: `Disque de diamètre ${2 * r} cm.`, label: 'A', unit: 'cm²', ans: r2(PI * r * r), traps: [[r2(PI * 4 * r * r), 'rayon'], [r2(PI * 2 * r), 'perim']].filter(t => t[0] !== r2(PI * r * r)), hint: `r = ${r}.` }); } },
      { label: 'Niveau 3 · Demi-disque', make(R) { const r = R.int(2, 20);
        return numQ({ text: `Demi-disque de rayon ${r} cm.`, label: 'A', unit: 'cm²', ans: r2(PI * r * r / 2), traps: [[r2(PI * r * r), 'carre'], [r2(PI * r), 'perim']].filter(t => t[0] !== r2(PI * r * r / 2)), hint: `3,14 × ${r * r} ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Un arroseur tourne et mouille un disque de rayon 5 m. Quelle surface de gazon est arrosée, en m² ?',
    ar: 'مرشة تدور وتسقي قرصًا شعاعه 5 m. ما مساحة العشب المسقي بالمتر المربع؟',
    label: 'Surface', unit: 'm²', ans: 78.5, traps: [[31.4, 'perim'], [314, 'rayon']],
    hint: '3,14 × 25.',
  },
  check: [
    { type: 'mcq', q: 'Aire d’un disque :', ar: 'مساحة القرص:', options: [['π × r²', ''], ['2 × π × r', 'perim']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si le rayon double, l’aire…', ar: 'إذا تضاعف الشعاع فإن المساحة…', options: [['est multipliée par 4', ''], ['double', 'carre']] },
  ],
  pass: 4,
  challenge: { text: 'Une couronne entre deux cercles de même centre, de rayons 5 cm et 3 cm. Aire de la couronne (π ≈ 3,14) ?', label: 'A', unit: 'cm²', ans: 50.24,
    hint: '3,14 × (25 − 9).' },
  summary: [
    { text: 'J’applique A = πr².', from: ['p0', 'ret0'] },
    { text: 'Je pars du diamètre.', from: ['p1', 'c2'] },
    { text: 'Je calcule un demi-disque.', from: ['p2', 'c3'] },
    { text: 'Je distingue aire et périmètre.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
