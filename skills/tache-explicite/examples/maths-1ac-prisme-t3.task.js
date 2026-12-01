/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const PI = 3.14;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Prisme droit et cylindre',
    tache: 3, total: 3,
    title: 'Le cylindre',
    titleAr: 'الأسطوانة',
    objective: 'Calculer l’aire latérale (2 × π × r × h) et le volume (π × r² × h) d’un cylindre, avec π ≈ 3,14.',
    objectiveAr: 'حساب المساحة الجانبية (2 × π × r × h) والحجم (π × r² × h) لأسطوانة مع π ≈ 3,14.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    lateral: { fr: 'Aire latérale = périmètre du disque × h = 2 × π × r × h.', ar: 'المساحة الجانبية = محيط القرص × h = 2 × π × r × h.' },
    volume: { fr: 'Volume = aire du disque × h = π × r × r × h.', ar: 'الحجم = مساحة القرص × h = π × r × r × h.' },
    rayon: { fr: 'Utilise le rayon : r = diamètre ÷ 2.', ar: 'استعمل الشعاع: r = القطر ÷ 2.' },
    carre: { fr: 'r² = r × r, pas 2 × r.', ar: 'r² = r × r وليس 2 × r.' },
  },
  keywords: [
    { fr: 'Cylindre', ar: 'أسطوانة', def: 'Deux disques et une face courbe.', ex: 'une boîte de conserve' },
    { fr: 'Rayon r', ar: 'الشعاع r', def: 'Rayon du disque de base.', ex: '' },
    { fr: 'Hauteur h', ar: 'الارتفاع h', def: 'Entre les deux disques.', ex: '' },
    { fr: 'Aire latérale', ar: 'المساحة الجانبية', def: '2πrh : un rectangle une fois déroulé.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: 'πr²h.', ex: '' },
    { fr: 'π ≈ 3,14', ar: 'π ≈ 3,14', def: '', ex: '' },
  ],
  prepare: [
    { q: '3,14 × 3² = ?', ar: '3,14 × 3² = ؟', options: [['28,26', ''], ['18,84', 'carre']] },
    { q: 'Diamètre 10 : r = ?', ar: 'القطر 10: r = ؟', options: [['5', ''], ['20', 'rayon']] },
    { q: '2 × 3,14 × 5 = ?', ar: '2 × 3,14 × 5 = ؟', options: [['31,4', ''], ['78,5', 'volume']] },
  ],
  target: {
    task: 'Calculer l’aire latérale et le volume d’un cylindre.',
    ar: 'حساب المساحة الجانبية والحجم لأسطوانة.',
    criteria: ['Je prends le rayon.', 'Aire latérale : 2 × 3,14 × r × h.', 'Volume : 3,14 × r × r × h.'],
    method: ['r (ou D ÷ 2).', 'Al = 2πrh.', 'V = πr²h.', 'Unités : cm², cm³.'],
  },
  retiens: [
    { title: 'Aire latérale', ar: 'المساحة الجانبية', lines: ['r = 4 cm, h = 10 cm.', 'Al = 2 × 3,14 × 4 × 10 = 251,2 cm².', 'Le rectangle déroulé mesure 25,12 cm × 10 cm.'],
      check: { q: 'r = 5, h = 2. Al = ?', ar: 'r = 5 و h = 2. Al = ؟', options: [['62,8', ''], ['157', 'volume']] } },
    { title: 'Volume', ar: 'الحجم', lines: ['r = 4 cm, h = 10 cm.', 'V = 3,14 × 16 × 10 = 502,4 cm³.', 'Environ 0,5 L.'],
      check: { q: 'r = 2, h = 5. V = ?', ar: 'r = 2 و h = 5. V = ؟', options: [['62,8', ''], ['125,6', 'carre']] },
      blanks: [
        { text: 'Aire latérale = 2 × π × r × {0}.', answers: [0], code: 'lateral' },
        { text: 'Volume = π × {0} × h.', answers: [2], code: 'carre' },
        { text: 'Si on donne D, r = D {0} 2.', answers: [4], code: 'rayon' },
      ],
      bank: ['h', 'r', 'r²', '2r', '÷', '×'] },
  ],
  example: {
    intro: 'Une boîte de conserve : diamètre 8 cm, hauteur 11 cm. Calculer :', expr: 'volume (π ≈ 3,14)',
    methods: [
      { name: 'πr²h', ar: 'πr²h', steps: [
        { predict: { q: 'r = ?', options: [['4 cm', ''], ['8 cm', 'rayon']] }, op: 'r', lines: ['r = 4 cm'], why: '' },
        { predict: { q: 'Aire du disque = ?', options: [['50,24 cm²', ''], ['25,12 cm²', 'carre']] }, op: 'B', lines: ['B = 3,14 × 16 = 50,24 cm²'], why: '' },
        { lines: ['V = 50,24 × 11 = 552,64 cm³'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'r = 3, h = 10 : V = 3,14 × 6 × 10.', ar: 'r = 3 و h = 10: V = 3,14 × 6 × 10.', truth: false, code: 'carre', why: 'r² = 9.' },
    { claim: 'Al = 2 × 3,14 × r × h.', ar: 'Al = 2 × 3,14 × r × h.', truth: true, code: 'lateral', why: '' },
    { claim: 'D = 6 : on utilise r = 6.', ar: 'D = 6: نستعمل r = 6.', truth: false, code: 'rayon', why: 'r = 3.' },
  ],
  ensemble: {
    intro: 'Un verre cylindrique : r = 3 cm, h = 10 cm.', expr: 'r = 3 · h = 10',
    steps: [
      { type: 'num', q: 'A. Aire du fond = …', ans: 28.26, traps: [[18.84, 'carre']], hint: '3,14 × 9.' },
      { type: 'num', q: 'B. V = … cm³', ans: 282.6, traps: [[188.4, 'volume']], hint: '28,26 × 10.' },
      { type: 'num', q: 'C. Aire latérale = …', ans: 188.4, traps: [[282.6, 'lateral']], hint: '2 × 3,14 × 3 × 10.' },
    ],
  },
  practice: {
    prompt: 'Calcule (π ≈ 3,14).', newLabel: 'Nouveau cylindre',
    levels: [
      { label: 'Niveau 1 · Aire latérale', make(R) { const r = R.int(1, 12), h = R.int(2, 20); if (r === 2) return this.make(R);
        return numQ({ text: `Cylindre de rayon ${r} cm et de hauteur ${h} cm. Aire latérale ?`, label: 'Al', unit: 'cm²', ans: r2(2 * PI * r * h), traps: [[r2(PI * r * r * h), 'lateral'], [r2(PI * r * h), 'lateral']].filter(t => t[0] !== r2(2 * PI * r * h)), hint: `2 × 3,14 × ${r} × ${h}.` }); } },
      { label: 'Niveau 2 · Volume', make(R) { const r = R.int(1, 12), h = R.int(2, 20); if (r === 2) return this.make(R);
        return numQ({ text: `Cylindre de rayon ${r} cm et de hauteur ${h} cm. Volume ?`, label: 'V', unit: 'cm³', ans: r2(PI * r * r * h), traps: [[r2(2 * PI * r * h), 'volume'], [r2(PI * 2 * r * h), 'carre']].filter((t, i, A) => t[0] !== r2(PI * r * r * h) && A.findIndex(u => u[0] === t[0]) === i), hint: `3,14 × ${r} × ${r} × ${h}.` }); } },
      { label: 'Niveau 3 · Avec le diamètre', make(R) { const r = R.int(1, 10), h = R.int(2, 20);
        return numQ({ text: `Cylindre de diamètre ${2 * r} cm et de hauteur ${h} cm. Volume ?`, label: 'V', unit: 'cm³', ans: r2(PI * r * r * h), traps: [[r2(PI * 4 * r * r * h), 'rayon'], [r2(2 * PI * r * h), 'volume']].filter(t => t[0] !== r2(PI * r * r * h)), hint: `r = ${r}.` }); } },
    ],
  },
  life: {
    q: 'Un bidon cylindrique a un rayon de 10 cm et une hauteur de 30 cm. Contenance en litres ? (π ≈ 3,14 ; 1 L = 1 000 cm³)',
    ar: 'برميل أسطواني شعاعه 10 cm وارتفاعه 30 cm. سعته باللتر؟ (π ≈ 3,14؛ 1 L = 1 000 cm³)',
    label: 'V', unit: 'L', ans: 9.42, traps: [[1.88, 'volume'], [37.68, 'rayon']],
    hint: '3,14 × 100 × 30 = 9 420 cm³.',
  },
  check: [
    { type: 'mcq', q: 'Volume d’un cylindre :', ar: 'حجم الأسطوانة:', options: [['π × r² × h', ''], ['2 × π × r × h', 'volume']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’aire latérale déroulée est…', ar: 'المساحة الجانبية بعد النشر هي…', options: [['un rectangle', ''], ['un disque', 'lateral']] },
  ],
  pass: 4,
  challenge: { text: 'Un cylindre a un volume de 314 cm³ et un rayon de 5 cm (π ≈ 3,14). Calcule sa hauteur.', label: 'h', unit: 'cm', ans: 4,
    hint: '3,14 × 25 = 78,5.' },
  summary: [
    { text: 'Je calcule l’aire latérale.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le volume.', from: ['p1', 'c2'] },
    { text: 'Je pars du diamètre.', from: ['p2', 'c3'] },
    { text: 'Je distingue les deux formules.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
