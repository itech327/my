/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Triangle rectangle et cercle',
    tache: 3, total: 3,
    title: 'Le triangle inscrit dans un demi-cercle',
    titleAr: 'المثلث المحاط بنصف دائرة',
    objective: 'Si un triangle a pour sommets les extrémités d’un diamètre et un point du cercle, il est rectangle en ce point.',
    objectiveAr: 'إذا كانت رؤوس مثلث هي طرفا قطر ونقطة من الدائرة فهو قائم الزاوية في هذه النقطة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    sommet: { fr: 'L’angle droit est au point M du cercle, pas aux extrémités du diamètre.', ar: 'الزاوية القائمة في النقطة M من الدائرة وليست في طرفي القطر.' },
    diametre: { fr: 'Il faut que [AB] soit un DIAMÈTRE (qu’il passe par le centre).', ar: 'يجب أن يكون [AB] قطرًا (يمر من المركز).' },
    somme: { fr: 'Les deux autres angles font 90° ensemble.', ar: 'مجموع الزاويتين الأخريين 90°.' },
    total: { fr: 'La somme des angles du triangle reste 180°.', ar: 'مجموع زوايا المثلث يبقى 180°.' },
  },
  keywords: [
    { fr: 'Diamètre', ar: 'قطر', def: 'Corde qui passe par le centre.', ex: '[AB]' },
    { fr: 'Point du cercle', ar: 'نقطة من الدائرة', def: 'M sur le cercle, distinct de A et B.', ex: '' },
    { fr: 'Angle droit', ar: 'زاوية قائمة', def: 'AMB = 90°.', ex: '' },
    { fr: 'Demi-cercle', ar: 'نصف دائرة', def: 'Moitié du cercle limitée par un diamètre.', ex: '' },
    { fr: 'Angles complémentaires', ar: 'زاويتان متتامتان', def: 'Somme 90°.', ex: '' },
    { fr: 'Réciproque', ar: 'العكس', def: 'Un triangle rectangle est inscrit dans le cercle de diamètre l’hypoténuse.', ex: '' },
  ],
  prepare: [
    { q: '90 − 35 = ?', ar: '90 − 35 = ؟', options: [['55', ''], ['145', 'somme']] },
    { q: '180 − 90 − 40 = ?', ar: '180 − 90 − 40 = ؟', options: [['50', ''], ['140', 'total']] },
    { q: 'Un diamètre passe par…', ar: 'القطر يمر من…', options: [['le centre', ''], ['un point quelconque', 'diametre']] },
  ],
  target: {
    task: 'Utiliser l’angle droit d’un triangle inscrit dans un demi-cercle.',
    ar: 'استعمال الزاوية القائمة لمثلث محاط بنصف دائرة.',
    criteria: ['Je vérifie que [AB] est un diamètre et M un point du cercle.', 'J’en déduis AMB = 90°.', 'Je calcule l’angle manquant (somme 90°).'],
    method: ['[AB] diamètre, M ∈ cercle.', 'Donc AMB = 90°.', 'MAB + MBA = 90°.', 'Angle cherché = 90° − l’autre.'],
  },
  retiens: [
    { title: 'La propriété', ar: 'الخاصية', lines: ['[AB] diamètre, M sur le cercle.', 'Le triangle AMB est rectangle en M.', 'MAB = 30° : MBA = 60°.'],
      check: { q: '[AB] diamètre, M sur le cercle, MAB = 52°. MBA = ?', ar: '[AB] قطر و M على الدائرة و MAB = 52°. MBA = ؟', options: [['38°', ''], ['128°', 'somme'], ['52°', 'sommet']] } },
    { title: 'Où est l’angle droit ?', ar: 'أين الزاوية القائمة؟', lines: ['L’angle droit est en M, en face du diamètre.', '[AB] est l’hypoténuse.', 'A et B ont des angles aigus.'],
      check: { q: '[EF] diamètre, G sur le cercle. Le triangle EFG est rectangle en…', ar: '[EF] قطر و G على الدائرة. المثلث EFG قائم في…', options: [['G', ''], ['E', 'sommet'], ['F', 'sommet']] },
      blanks: [
        { text: 'Le triangle est rectangle au point {0}.', answers: [0], code: 'sommet' },
        { text: '[AB] doit être un {0}.', answers: [2], code: 'diametre' },
        { text: 'Les deux angles aigus font {0}.', answers: [4], code: 'somme' },
      ],
      bank: ['M', 'A', 'diamètre', 'rayon', '90°', '180°'] },
  ],
  example: {
    intro: '[RS] est un diamètre d’un cercle, T est sur le cercle et RST = 27°. Calculer :', expr: 'RTS et SRT',
    methods: [
      { name: 'Propriété', ar: 'الخاصية', steps: [
        { predict: { q: 'RTS = ?', options: [['90°', ''], ['27°', 'sommet']] }, op: 'angle droit', lines: ['RTS = 90°'], why: 'T est sur le cercle de diamètre [RS].' },
        { predict: { q: 'SRT = ?', options: [['63°', ''], ['153°', 'somme']] }, op: '90 −', lines: ['SRT = 90 − 27 = 63°'], why: '' },
        { lines: ['90 + 27 + 63 = 180 ✓'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '[AB] diamètre, M sur le cercle : l’angle droit est en A.', ar: '[AB] قطر و M على الدائرة: الزاوية القائمة في A.', truth: false, code: 'sommet', why: 'elle est en M.' },
    { claim: 'MAB = 20° donne MBA = 70°.', ar: 'MAB = 20° يعطي MBA = 70°.', truth: true, code: 'somme', why: '90 − 20.' },
    { claim: 'Si [AB] n’est pas un diamètre, AMB vaut quand même 90°.', ar: 'إذا لم يكن [AB] قطرًا فإن AMB تساوي 90° مع ذلك.', truth: false, code: 'diametre', why: 'il faut un diamètre.' },
  ],
  ensemble: {
    intro: '[CD] diamètre, E sur le cercle, ECD = 41,5°.', expr: 'ECD = 41,5°',
    steps: [
      { type: 'num', q: 'A. CED = …', ans: 90, traps: [[41.5, 'sommet']], hint: '' },
      { type: 'num', q: 'B. EDC = …', ans: 48.5, traps: [[138.5, 'somme'], [131.5, 'total']], hint: '90 − 41,5.' },
      { type: 'num', q: 'C. Somme des 3 angles = …', ans: 180, traps: [[90, 'total']], hint: '' },
    ],
  },
  practice: {
    prompt: '[AB] est un diamètre et M un point du cercle. Calcule l’angle demandé, en degrés.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · L’angle en M', make(R) { const a = R.int(10, 80); if (a === 45) return this.make(R);
        return numQ({ text: `MAB = ${a}°. Calcule AMB.`, label: 'AMB', unit: '°', ans: 90, traps: [[a, 'sommet'], [180 - a, 'total'], [90 - a, 'somme']], hint: 'M est sur le cercle.' }); } },
      { label: 'Niveau 2 · Angle aigu', make(R) { const a = R.int(10, 80); if (a === 45) return this.make(R);
        return numQ({ text: `MAB = ${a}°. Calcule MBA.`, label: 'MBA', unit: '°', ans: 90 - a, traps: [[180 - a, 'somme'], [a, 'sommet'], [270 - a, 'total']].filter(t => t[0] !== 90 - a), hint: `90 − ${a}.` }); } },
      { label: 'Niveau 3 · Angle décimal', make(R) { const a = Math.round(R.int(105, 795)) / 10; if (a === 45) return this.make(R);
        const ans = Math.round((90 - a) * 10) / 10;
        return numQ({ text: `MBA = ${String(a).replace('.', ',')}°. Calcule MAB.`, label: 'MAB', unit: '°', ans, traps: [[Math.round((180 - a) * 10) / 10, 'somme'], [a, 'sommet']].filter(t => t[0] !== ans), hint: `90 − ${String(a).replace('.', ',')}.` }); } },
    ],
  },
  life: {
    q: 'Un pont en arc forme un demi-cercle. Deux câbles partent des deux extrémités et se rejoignent en un point de l’arc. L’un fait 34° avec le tablier. Quel angle fait l’autre avec le tablier ?',
    ar: 'جسر على شكل نصف دائرة. حبلان ينطلقان من الطرفين ويلتقيان في نقطة من القوس. أحدهما يصنع 34° مع سطح الجسر. ما الزاوية التي يصنعها الآخر؟',
    label: 'Angle', unit: '°', ans: 56, traps: [[146, 'somme'], [34, 'sommet']],
    hint: 'L’angle au point de l’arc est droit.',
  },
  check: [
    { type: 'mcq', q: '[AB] diamètre, M sur le cercle. AMB = ?', ar: '[AB] قطر و M على الدائرة. AMB = ؟', options: [['90°', ''], ['180°', 'total'], ['60°', 'sommet']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour appliquer la propriété, [AB] doit être…', ar: 'لتطبيق الخاصية يجب أن يكون [AB]…', options: [['un diamètre', ''], ['une corde quelconque', 'diametre']] },
  ],
  pass: 4,
  challenge: { text: '[AB] diamètre, M sur le cercle et MAB = 2 × MBA. Calcule MAB.', label: 'MAB', unit: '°', ans: 60,
    hint: '3 × MBA = 90.' },
  summary: [
    { text: 'Je trouve l’angle droit.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un angle aigu.', from: ['p1', 'c2'] },
    { text: 'Je calcule avec des décimaux.', from: ['p2', 'c3'] },
    { text: 'Je vérifie qu’il y a un diamètre.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
