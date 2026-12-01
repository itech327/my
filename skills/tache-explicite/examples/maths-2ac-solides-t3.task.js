/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const PI = 3.14;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Le prisme droit et le cône',
    tache: 3, total: 3,
    title: 'Le cône de révolution',
    titleAr: 'المخروط الدوراني',
    objective: 'Calculer le volume d’un cône, V = (π × r² × h) ÷ 3, avec π ≈ 3,14.',
    objectiveAr: 'حساب حجم المخروط V = (π × r² × h) ÷ 3 مع π ≈ 3,14.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    tiers: { fr: 'Le volume du cône est le TIERS du cylindre de même base : on divise par 3.', ar: 'حجم المخروط ثلث حجم الأسطوانة لها نفس القاعدة: نقسم على 3.' },
    carre: { fr: 'L’aire du disque de base est π × r × r (r au carré), pas π × r × 2.', ar: 'مساحة قرص القاعدة π × r × r (r مربع) وليس π × r × 2.' },
    diametre: { fr: 'Utilise le RAYON : r = diamètre ÷ 2.', ar: 'استعمل الشعاع: r = القطر ÷ 2.' },
    generatrice: { fr: 'Dans la formule du volume, h est la hauteur (verticale), pas la génératrice (le côté oblique).', ar: 'في صيغة الحجم h هو الارتفاع (العمودي) وليس المولد (الضلع المائل).' },
  },
  keywords: [
    { fr: 'Cône de révolution', ar: 'مخروط دوراني', def: 'Solide obtenu en faisant tourner un triangle rectangle.', ex: '' },
    { fr: 'Rayon r', ar: 'الشعاع r', def: 'Rayon du disque de base.', ex: 'r = 3 cm' },
    { fr: 'Hauteur h', ar: 'الارتفاع h', def: 'Du sommet au centre de la base.', ex: '' },
    { fr: 'Génératrice', ar: 'المولد', def: 'Segment du sommet au bord de la base.', ex: '' },
    { fr: 'Aire de la base', ar: 'مساحة القاعدة', def: 'π × r².', ex: '3,14 × 9 = 28,26' },
    { fr: 'Volume', ar: 'الحجم', def: '(π × r² × h) ÷ 3.', ex: '' },
  ],
  prepare: [
    { q: '3,14 × 4² = ?', ar: '3,14 × 4² = ؟', options: [['50,24', ''], ['25,12', 'carre']] },
    { q: 'Diamètre 10 cm : r = ?', ar: 'القطر 10 cm: r = ؟', options: [['5 cm', ''], ['10 cm', 'diametre'], ['20 cm', 'diametre']] },
    { q: '90 ÷ 3 = ?', ar: '90 ÷ 3 = ؟', options: [['30', ''], ['270', 'tiers']] },
  ],
  target: {
    task: 'Calculer le volume d’un cône de révolution.',
    ar: 'حساب حجم مخروط دوراني.',
    criteria: ['J’utilise le rayon (pas le diamètre).', 'Je calcule l’aire de la base π × r².', 'Je multiplie par h et je divise par 3.'],
    method: ['r = rayon (diamètre ÷ 2).', 'B = 3,14 × r × r.', 'V = B × h ÷ 3.', 'Unité : cm³.'],
  },
  retiens: [
    { title: 'La formule', ar: 'الصيغة', lines: ['r = 3 cm, h = 10 cm.', 'B = 3,14 × 9 = 28,26 cm².', 'V = 28,26 × 10 ÷ 3 = 94,2 cm³.'],
      check: { q: 'B = 30 cm², h = 6 cm. V = ?', ar: 'B = 30 cm² و h = 6 cm. V = ؟', options: [['60 cm³', ''], ['180 cm³', 'tiers']] } },
    { title: 'Pièges', ar: 'فخاخ', lines: ['Diamètre 8 → r = 4.', 'r² = 16, pas 8.', 'Hauteur, pas génératrice.'],
      check: { q: 'Diamètre 6, h = 5, π ≈ 3,14. V = ?', ar: 'القطر 6 و h = 5 و π ≈ 3,14. V = ؟', options: [['47,1', ''], ['188,4', 'diametre'], ['141,3', 'tiers']] },
      blanks: [
        { text: 'V = (π × r² × h) ÷ {0}.', answers: [0], code: 'tiers' },
        { text: 'r = diamètre {0} 2.', answers: [3], code: 'diametre' },
        { text: 'Dans V, h est la {0}.', answers: [4], code: 'generatrice' },
      ],
      bank: ['3', '2', '×', '÷', 'hauteur', 'génératrice'] },
  ],
  example: {
    intro: 'Un cornet de glace conique : diamètre 6 cm, hauteur 12 cm, génératrice 12,4 cm. Calculer :', expr: 'son volume (π ≈ 3,14)',
    methods: [
      { name: 'Formule', ar: 'الصيغة', steps: [
        { predict: { q: 'r = ?', options: [['3 cm', ''], ['6 cm', 'diametre']] }, op: 'r', lines: ['r = 3 cm'], why: '6 ÷ 2.' },
        { predict: { q: 'B = 3,14 × 3² = ?', options: [['28,26', ''], ['18,84', 'carre']] }, op: 'B', lines: ['B = 28,26 cm²'], why: '' },
        { op: 'V', lines: ['V = 28,26 × 12 ÷ 3 = 113,04 cm³'], why: 'h = 12 (pas 12,4).' },
        { lines: ['V ≈ 113,04 cm³'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le volume d’un cône = π × r² × h.', ar: 'حجم المخروط = π × r² × h.', truth: false, code: 'tiers', why: 'il faut diviser par 3.' },
    { claim: 'r = 5 : r² = 25.', ar: 'r = 5: r² = 25.', truth: true, code: 'carre', why: '5 × 5.' },
    { claim: 'Dans V, on peut utiliser la génératrice à la place de h.', ar: 'في V يمكن استعمال المولد بدل h.', truth: false, code: 'generatrice', why: 'h est la hauteur verticale.' },
  ],
  ensemble: {
    intro: 'Cône : r = 6 cm, h = 5 cm, π ≈ 3,14.', expr: 'r = 6 · h = 5',
    steps: [
      { type: 'num', q: 'A. B = 3,14 × 36 = …', ans: 113.04, traps: [[37.68, 'carre']], hint: '' },
      { type: 'num', q: 'B. B × h = …', ans: 565.2, traps: [[188.4, 'carre']], hint: '113,04 × 5.' },
      { type: 'num', q: 'C. V = …', ans: 188.4, traps: [[565.2, 'tiers']], hint: '÷ 3.' },
    ],
  },
  practice: {
    prompt: 'Calcule le volume du cône (π ≈ 3,14), au centième.', newLabel: 'Nouveau cône',
    levels: [
      { label: 'Niveau 1 · Aire de base donnée', make(R) { const B = R.int(4, 40) * 3, h = R.int(2, 20);
        return numQ({ text: `Aire de la base : ${B} cm² ; hauteur : ${h} cm.`, label: 'V', unit: 'cm³', ans: B * h / 3, traps: [[B * h, 'tiers']], hint: `${B} × ${h} ÷ 3.` }); } },
      { label: 'Niveau 2 · Rayon et hauteur', make(R) { const r = R.int(1, 10), h = R.int(1, 10) * 3; if (r === 2) return this.make(R);
        const v = r2(PI * r * r * h / 3);
        return numQ({ text: `Cône de rayon ${r} cm et de hauteur ${h} cm.`, label: 'V', unit: 'cm³', ans: v, traps: [[r2(PI * r * r * h), 'tiers'], [r2(PI * r * 2 * h / 3), 'carre']].filter(t => t[0] !== v), hint: `3,14 × ${r}² × ${h} ÷ 3.` }); } },
      { label: 'Niveau 3 · Diamètre', make(R) { const r = R.int(1, 8), h = R.int(1, 8) * 3;
        const v = r2(PI * r * r * h / 3);
        return numQ({ text: `Cône de diamètre ${2 * r} cm et de hauteur ${h} cm.`, label: 'V', unit: 'cm³', ans: v, traps: [[r2(PI * 4 * r * r * h / 3), 'diametre'], [r2(PI * r * r * h), 'tiers']].filter(t => t[0] !== v), hint: `r = ${r}.` }); } },
    ],
  },
  life: {
    q: 'Un tas de sable conique a un rayon de 2 m et une hauteur de 1,5 m. Volume de sable, en m³ (π ≈ 3,14) ?',
    ar: 'كومة رمل مخروطية شعاعها 2 m وارتفاعها 1,5 m. حجم الرمل بـ m³ (π ≈ 3,14)؟',
    label: 'V', unit: 'm³', ans: 6.28, traps: [[18.84, 'tiers'], [25.12, 'diametre']],
    hint: '3,14 × 4 × 1,5 ÷ 3.',
  },
  check: [
    { type: 'mcq', q: 'Volume du cône :', ar: 'حجم المخروط:', options: [['(π × r² × h) ÷ 3', ''], ['π × r² × h', 'tiers'], ['π × 2r × h ÷ 3', 'carre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un cône et un cylindre ont même base et même hauteur. Le cône contient…', ar: 'مخروط وأسطوانة لهما نفس القاعدة ونفس الارتفاع. المخروط يتسع لـ…', options: [['le tiers du cylindre', ''], ['la moitié du cylindre', 'tiers']] },
  ],
  pass: 4,
  challenge: { text: 'Un cône a un volume de 314 cm³ et un rayon de 5 cm (π ≈ 3,14). Calcule sa hauteur.', label: 'h', unit: 'cm', ans: 12,
    hint: '3,14 × 25 = 78,5 ; 314 × 3 ÷ 78,5.' },
  summary: [
    { text: 'Je divise par 3.', from: ['p0', 'ret0'] },
    { text: 'Je calcule avec r et h.', from: ['p1', 'c2'] },
    { text: 'Je passe du diamètre au rayon.', from: ['p2', 'c3'] },
    { text: 'Je connais la formule.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
