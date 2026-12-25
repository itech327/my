const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux', tache: 1, total: 3, app: 'pc',
    title: 'La masse volumique d’un métal', titleAr: 'الكتلة الحجمية لفلز',
    objective: 'Calculer une masse volumique avec ρ = m ÷ V pour caractériser un matériau.', objectiveAr: 'حساب الكتلة الحجمية بالعلاقة ρ = m ÷ V لتمييز مادة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Masses volumiques arrondies : aluminium 2,7 ; zinc 7,1 ; fer 7,9 ; cuivre 8,9 g/cm³.' },
  misconceptions: {
    mult: { fr: 'La masse volumique est un QUOTIENT : ρ = m ÷ V, pas m × V.', ar: 'الكتلة الحجمية خارج: ρ = m ÷ V، وليست m × V.' },
    inv: { fr: 'On divise la masse par le volume, pas l’inverse.', ar: 'نقسم الكتلة على الحجم، وليس العكس.' },
    eau: { fr: 'Le volume d’un objet = volume final − volume initial de l’eau dans l’éprouvette.', ar: 'حجم الجسم = الحجم النهائي − الحجم البدئي للماء في المخبار.' },
    taille: { fr: 'La masse volumique ne dépend pas de la taille de l’objet : elle caractérise la matière.', ar: 'الكتلة الحجمية لا تتعلق بحجم الجسم: إنها تميز المادة.' },
  },
  keywords: [
    { fr: 'Masse', ar: 'الكتلة', def: 'Mesurée avec une balance, en g.', ex: '' },
    { fr: 'Volume', ar: 'الحجم', def: 'En cm³ ; 1 mL = 1 cm³.', ex: '' },
    { fr: 'Éprouvette graduée', ar: 'المخبار المدرج', def: 'Le volume d’un solide = montée de l’eau.', ex: '50 → 60 mL : 10 cm³' },
    { fr: 'Masse volumique', ar: 'الكتلة الحجمية', def: 'ρ = m ÷ V, en g/cm³.', ex: '27 g ÷ 10 cm³ = 2,7 g/cm³' },
    { fr: 'Métal', ar: 'الفلز', def: 'Conduit le courant, brille ; fer, aluminium, cuivre, zinc…', ex: '' },
    { fr: 'Caractéristique', ar: 'مميز', def: 'Même valeur pour un clou ou une poutre du même métal.', ex: '' },
  ],
  prepare: [
    { q: '79 ÷ 10 = ?', ar: '79 ÷ 10 = ؟', options: [['7,9', ''], ['790', 'mult']] },
    { q: 'L’eau passe de 40 mL à 55 mL. Volume de l’objet ?', ar: 'ينتقل الماء من 40 mL إلى 55 mL. حجم الجسم؟', options: [['15 cm³', ''], ['55 cm³', 'eau']] },
    { q: '1 mL = ? cm³', ar: '1 mL = ؟ cm³', options: [['1 cm³', ''], ['1 000 cm³', 'eau']] },
  ],
  target: { task: 'Calculer la masse volumique d’un objet métallique.', ar: 'حساب الكتلة الحجمية لجسم فلزي.',
    criteria: ['V = volume final − volume initial.', 'ρ = m ÷ V.', 'Unité : g/cm³.'],
    method: ['Peser l’objet.', 'Mesurer V avec l’éprouvette.', 'Diviser m par V.', 'Écrire g/cm³.'] },
  retiens: [
    { title: 'ρ = m ÷ V', ar: 'ρ = m ÷ V', lines: ['m en g et V en cm³ : ρ en g/cm³.', 'Un cube de 54 g et de 20 cm³ : ρ = 54 ÷ 20 = 2,7 g/cm³.', 'Petit ou grand, un objet du même métal a la même ρ.'],
      check: { q: 'm = 89 g, V = 10 cm³. ρ = ?', ar: 'm = 89 g و V = 10 cm³. ρ = ؟', options: [['8,9 g/cm³', ''], ['890 g/cm³', 'mult']] } },
    { title: 'Le volume par l’eau', ar: 'الحجم بواسطة الماء', lines: ['Éprouvette : 60 mL d’eau.', 'Avec l’objet : 68 mL.', 'V = 68 − 60 = 8 cm³.'],
      check: { q: 'Eau : 30 mL puis 37 mL. V = ?', ar: 'الماء: 30 mL ثم 37 mL. V = ؟', options: [['7 cm³', ''], ['37 cm³', 'eau']] },
      blanks: [
        { text: 'ρ = m {0} V.', answers: [1], code: 'mult' },
        { text: 'V = volume final {0} volume initial.', answers: [3], code: 'eau' },
        { text: 'Un gros et un petit clou de fer ont la {0} masse volumique.', answers: [4], code: 'taille' },
      ],
      bank: ['×', '÷', '+', '−', 'même', 'double'] },
  ],
  example: { intro: 'Une pièce métallique pèse 71 g. Dans une éprouvette, l’eau monte de 50 mL à 60 mL. Calculer :', expr: 'sa masse volumique',
    methods: [ { name: 'V, puis ρ', ar: 'V ثم ρ', steps: [
      { predict: { q: 'V ?', options: [['10 cm³', ''], ['60 cm³', 'eau']] }, op: '60 − 50', lines: ['V = 10 cm³'], why: '1 mL = 1 cm³.' },
      { predict: { q: 'ρ ?', options: [['7,1 g/cm³', ''], ['710 g/cm³', 'mult']] }, op: '71 ÷ 10', lines: ['ρ = 7,1 g/cm³'], why: '' },
      { lines: ['C’est la valeur du zinc.'], why: 'La tâche 2 apprend à identifier le métal.', final: true } ] } ] },
  attention: [
    { claim: 'Un gros bloc de fer a une masse volumique plus grande qu’un petit clou de fer.', ar: 'كتلة حديد كبيرة لها كتلة حجمية أكبر من مسمار صغير من الحديد.', truth: false, code: 'taille', why: 'Les deux ont 7,9 g/cm³ : c’est le même métal.' },
    { claim: 'm = 27 g et V = 10 cm³ donnent ρ = 2,7 g/cm³.', ar: 'm = 27 g و V = 10 cm³ تعطي ρ = 2,7 g/cm³.', truth: true, code: 'mult', why: '27 ÷ 10 = 2,7.' },
    { claim: 'L’eau monte de 70 à 79 mL : le volume de l’objet est 79 cm³.', ar: 'يرتفع الماء من 70 إلى 79 mL: حجم الجسم 79 cm³.', truth: false, code: 'eau', why: 'V = 79 − 70 = 9 cm³.' },
  ],
  ensemble: { intro: 'Une petite statuette pèse 178 g. L’eau de l’éprouvette passe de 100 mL à 120 mL.', expr: 'm = 178 g',
    steps: [
      { type: 'num', q: 'A. V = … cm³', ans: 20, traps: [[120, 'eau'], [220, 'eau']], hint: '120 − 100.' },
      { type: 'num', q: 'B. ρ = … g/cm³', ans: 8.9, traps: [[3560, 'mult'], [0.11, 'inv']], hint: '178 ÷ 20.' },
      { type: 'num', q: 'C. Masse d’un cube de 5 cm³ du même métal = … g', ans: 44.5, traps: [[1.78, 'inv']], hint: '8,9 × 5.' },
      { type: 'mcq', q: 'D. Une statuette deux fois plus grande aurait une ρ…', options: [['identique', ''], ['deux fois plus grande', 'taille']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvel objet', levels: [
    { label: 'Niveau 1 · ρ = m ÷ V', make(R) { const r = R.pick([2.7, 7.1, 7.9, 8.9]), V = R.pick([2, 5, 10, 20, 4]);
      return numQ({ text: `Un objet de ${N(r2(r * V))} g a un volume de ${V} cm³. Calcule sa masse volumique.`, label: 'ρ', unit: 'g/cm³', ans: r, traps: [[r2(r * V * V), 'mult'], [r2(1 / r), 'inv']], hint: `${N(r2(r * V))} ÷ ${V}.` }); } },
    { label: 'Niveau 2 · Volume par l’eau', make(R) { const v0 = R.pick([30, 40, 50, 60]), V = R.pick([5, 8, 10, 12, 15]);
      return numQ({ text: `L’eau d’une éprouvette passe de ${v0} mL à ${v0 + V} mL quand on y plonge un objet. Calcule le volume de l’objet.`, label: 'V', unit: 'cm³', ans: V, traps: [[v0 + V, 'eau'], [2 * v0 + V, 'eau']], hint: `${v0 + V} − ${v0}.` }); } },
    { label: 'Niveau 3 · Tout', make(R) { const r = R.pick([2.7, 7.9, 8.9]), v0 = R.pick([40, 50]), V = R.pick([10, 20]);
      return numQ({ text: `Un objet de ${N(r2(r * V))} g fait monter l’eau de ${v0} mL à ${v0 + V} mL. Calcule sa masse volumique.`, label: 'ρ', unit: 'g/cm³', ans: r, traps: [[r2(r * V / (v0 + V)), 'eau'], [r2(r * V * V), 'mult']], hint: `V = ${V} cm³, puis ${N(r2(r * V))} ÷ ${V}.` }); } } ] },
  life: { q: 'Une canette vide a une masse de 13,5 g. Écrasée et plongée dans l’eau, elle fait monter l’eau de 5 mL. Calcule sa masse volumique.', ar: 'كتلة علبة مشروب فارغة 13,5 g. بعد سحقها وغمرها في الماء، يرتفع الماء 5 mL. احسب كتلتها الحجمية.',
    label: 'ρ', unit: 'g/cm³', ans: 2.7, traps: [[67.5, 'mult'], [0.37, 'inv']], hint: '13,5 ÷ 5 : c’est de l’aluminium.' },
  check: [
    { type: 'mcq', q: 'La masse volumique se calcule par…', ar: 'تحسب الكتلة الحجمية بـ…', options: [['m ÷ V', ''], ['m × V', 'mult']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si on coupe un lingot de cuivre en deux, la masse volumique de chaque morceau…', ar: 'إذا قطعنا سبيكة نحاس إلى نصفين، فالكتلة الحجمية لكل قطعة…', options: [['ne change pas', ''], ['est divisée par 2', 'taille']] } ],
  pass: 4,
  challenge: { text: 'Une plaque d’aluminium (ρ = 2,7 g/cm³) mesure 10 cm × 5 cm × 2 cm. Quelle est sa masse, en g ?', label: 'm', unit: 'g', ans: 270, hint: 'V = 100 cm³, puis m = ρ × V.' },
  summary: [
    { text: 'Je calcule ρ = m ÷ V.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je mesure un volume avec l’eau.', from: ['p1', 'c2'] },
    { text: 'J’enchaîne les deux.', from: ['p2', 'c3'] },
    { text: 'Je sais que ρ caractérise la matière.', from: ['c4', 'blanks'] } ],
};
