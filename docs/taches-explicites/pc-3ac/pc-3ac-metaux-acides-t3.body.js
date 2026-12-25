const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Métaux et solutions acides', tache: 3, total: 3, app: 'pc',
    title: 'L’équation de la réaction', titleAr: 'معادلة التفاعل',
    objective: 'Écrire et ajuster l’équation d’un métal avec les ions H⁺, en conservant atomes et charges.', objectiveAr: 'كتابة وموازنة معادلة فلز مع أيونات H⁺، مع انحفاظ الذرات والشحن.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Les ions Cl⁻ ne réagissent pas : on ne les écrit pas dans l’équation.' },
  misconceptions: {
    atomes: { fr: 'Chaque sorte d’atome est aussi nombreuse des deux côtés.', ar: 'كل نوع من الذرات له نفس العدد في الطرفين.' },
    charges: { fr: 'La charge totale est la même à gauche et à droite.', ar: 'الشحنة الكلية هي نفسها في اليسار واليمين.' },
    h2: { fr: 'Chaque molécule H₂ contient 2 atomes H : 2 H⁺ donnent 1 H₂.', ar: 'كل جزيئة H₂ فيها ذرتا هيدروجين: 2 H⁺ تعطي H₂ واحدة.' },
    spect: { fr: 'Les ions Cl⁻ sont spectateurs : ils ne réagissent pas.', ar: 'أيونات Cl⁻ متفرجة: لا تتفاعل.' },
  },
  keywords: [
    { fr: 'Réactifs', ar: 'المتفاعلات', def: 'Métal et ions H⁺.', ex: 'Fe + 2 H⁺' },
    { fr: 'Produits', ar: 'النواتج', def: 'Ion métallique et dihydrogène.', ex: 'Fe²⁺ + H₂' },
    { fr: 'Ion spectateur', ar: 'أيون متفرج', def: 'Présent mais ne réagit pas.', ex: 'Cl⁻' },
    { fr: 'Conservation des atomes', ar: 'انحفاظ الذرات', def: 'Même nombre de Fe, de H…', ex: '' },
    { fr: 'Conservation des charges', ar: 'انحفاظ الشحن', def: 'Même charge totale.', ex: '+2 = +2' },
    { fr: 'Équation ajustée', ar: 'معادلة موزونة', def: 'Atomes et charges conservés.', ex: 'Zn + 2 H⁺ → Zn²⁺ + H₂' },
  ],
  prepare: [
    { q: 'Atomes H dans H₂ ?', ar: 'ذرات H في H₂؟', options: [['2', ''], ['1', 'h2']] },
    { q: 'Charge de 2 H⁺ ?', ar: 'شحنة 2 H⁺؟', options: [['+2', ''], ['+1', 'charges']] },
    { q: 'Les ions Cl⁻ de l’acide…', ar: 'أيونات Cl⁻ في الحمض…', options: [['ne réagissent pas', ''], ['deviennent du dihydrogène', 'spect']] },
  ],
  target: { task: 'Ajuster l’équation de la réaction d’un métal avec un acide.', ar: 'موازنة معادلة تفاعل فلز مع حمض.',
    criteria: ['Mêmes atomes des deux côtés.', 'Même charge totale.', 'On n’écrit pas les ions spectateurs.'],
    method: ['Écrire réactifs et produits.', 'Ajuster le métal.', 'Ajuster H⁺ et H₂.', 'Vérifier atomes et charges.'] },
  retiens: [
    { title: 'Fer et zinc', ar: 'الحديد والزنك', lines: ['Fe + 2 H⁺ → Fe²⁺ + H₂.', 'Zn + 2 H⁺ → Zn²⁺ + H₂.', 'À gauche +2, à droite +2 : charges conservées.'],
      check: { q: 'Zn + ? H⁺ → Zn²⁺ + H₂', ar: 'Zn + ? H⁺ → Zn²⁺ + H₂', options: [['2', ''], ['1', 'charges']] } },
    { title: 'Aluminium', ar: 'الألومنيوم', lines: ['2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂.', 'Atomes : 2 Al et 6 H de chaque côté.', 'Charges : +6 à gauche, 2 × 3 = +6 à droite.'],
      check: { q: 'Dans 3 H₂, combien d’atomes H ?', ar: 'في 3 H₂ كم ذرة H؟', options: [['6', ''], ['3', 'h2']] },
      blanks: [
        { text: 'Fe + 2 H⁺ → Fe²⁺ + {0}.', answers: [0], code: 'h2' },
        { text: 'La charge totale est {0} des deux côtés.', answers: [2], code: 'charges' },
        { text: 'Les ions Cl⁻ sont {0}.', answers: [4], code: 'spect' },
      ],
      bank: ['H₂', 'H', 'la même', 'différente', 'spectateurs', 'consommés'] },
  ],
  example: { intro: 'L’aluminium réagit avec l’acide chlorhydrique : … Al + … H⁺ → … Al³⁺ + … H₂. Ajuster :', expr: '… Al + … H⁺ → … Al³⁺ + … H₂',
    methods: [ { name: 'Charges, puis H', ar: 'الشحن ثم H', steps: [
      { predict: { q: 'Pour équilibrer les charges, plus petit multiple de 3 et 2 ?', options: [['6', ''], ['5', 'charges']] }, op: '2 Al³⁺ et 6 H⁺', lines: ['… Al + 6 H⁺ → 2 Al³⁺ + … H₂ (+6 de chaque côté)'], why: '' },
      { predict: { q: 'Coefficient de H₂ ?', options: [['3', ''], ['6', 'h2']] }, op: '6 H ÷ 2', lines: ['… + 3 H₂'], why: '' },
      { op: '2 Al', lines: ['2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂'], why: 'Vérifié : 2 Al, 6 H, charge +6 des deux côtés.', final: true } ] } ] },
  attention: [
    { claim: 'Fe + H⁺ → Fe²⁺ + H₂ est ajustée.', ar: 'Fe + H⁺ → Fe²⁺ + H₂ موزونة.', truth: false, code: 'charges', why: 'Il faut 2 H⁺ : charges et atomes H.' },
    { claim: 'Dans Zn + 2 H⁺ → Zn²⁺ + H₂, les charges valent +2 de chaque côté.', ar: 'في Zn + 2 H⁺ → Zn²⁺ + H₂ الشحن تساوي +2 في كل طرف.', truth: true, code: 'charges', why: '2 × (+1) = +2.' },
    { claim: 'On doit écrire les ions Cl⁻ dans l’équation, car ils sont dans l’acide.', ar: 'يجب كتابة أيونات Cl⁻ في المعادلة لأنها في الحمض.', truth: false, code: 'spect', why: 'Ils ne réagissent pas : ils sont spectateurs.' },
  ],
  ensemble: { intro: 'Le zinc réagit : … Zn + … H⁺ → … Zn²⁺ + … H₂.', expr: '… Zn + … H⁺ → … Zn²⁺ + … H₂',
    steps: [
      { type: 'num', q: 'A. Coefficient de H⁺ = …', ans: 2, traps: [[1, 'charges'], [4, 'charges']], hint: 'Zn²⁺ porte +2.' },
      { type: 'num', q: 'B. Coefficient de H₂ = …', ans: 1, traps: [[2, 'h2']], hint: '2 H ÷ 2.' },
      { type: 'num', q: 'C. Charge totale à gauche = …', ans: 2, traps: [[1, 'charges'], [0, 'charges']], hint: '2 × (+1).' },
      { type: 'mcq', q: 'D. Le gaz recueilli…', options: [['détone près d’une flamme', ''], ['trouble l’eau de chaux', 'h2']] } ] },
  practice: { prompt: 'Trouve le coefficient.', newLabel: 'Nouvelle équation', levels: [
    { label: 'Niveau 1 · Coefficient de H⁺', make(R) { const [e, a, tr] = R.pick([['Fe + ? H⁺ → Fe²⁺ + H₂', 2, 1], ['Zn + ? H⁺ → Zn²⁺ + H₂', 2, 1], ['2 Al + ? H⁺ → 2 Al³⁺ + 3 H₂', 6, 3], ['Mg + ? H⁺ → Mg²⁺ + H₂', 2, 1]]);
      return numQ({ text: `Quel coefficient remplace le ? : ${e}`, label: '?', unit: '', ans: a, traps: [[tr, 'charges']], hint: 'Compte les charges + à droite.' }); } },
    { label: 'Niveau 2 · Coefficient de H₂', make(R) { const [e, a, tr] = R.pick([['Fe + 2 H⁺ → Fe²⁺ + ? H₂', 1, 2], ['2 Al + 6 H⁺ → 2 Al³⁺ + ? H₂', 3, 6], ['Zn + 2 H⁺ → Zn²⁺ + ? H₂', 1, 2], ['4 Al + 12 H⁺ → 4 Al³⁺ + ? H₂', 6, 12]]);
      return numQ({ text: `Quel coefficient remplace le ? : ${e}`, label: '?', unit: '', ans: a, traps: [[tr, 'h2']], hint: 'Chaque H₂ prend 2 atomes H.' }); } },
    { label: 'Niveau 3 · Charge totale', make(R) { const [e, a, tr] = R.pick([['2 Al³⁺', 6, 3], ['3 Fe²⁺', 6, 2], ['4 H⁺', 4, 1], ['2 Fe³⁺', 6, 3], ['5 Zn²⁺', 10, 2]]);
      return numQ({ text: `Quelle est la charge totale de : ${e} ?`, label: 'charge', unit: '', ans: a, traps: [[tr, 'charges']], hint: 'Coefficient × charge d’un ion.' }); } } ] },
  life: { q: 'Une casserole en aluminium attaquée par un acide : 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂. Combien d’atomes H dans les 3 H₂ formés ?', ar: 'قدر من الألومنيوم يهاجمه حمض: 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂. كم ذرة H في 3 H₂ المتكونة؟',
    label: 'H', unit: 'atomes', ans: 6, traps: [[3, 'h2'], [5, 'h2']], hint: '3 × 2.' },
  check: [
    { type: 'mcq', q: 'Fe + 2 H⁺ → Fe²⁺ + H₂ : les charges…', ar: 'Fe + 2 H⁺ → Fe²⁺ + H₂: الشحن…', options: [['sont conservées (+2 = +2)', ''], ['ne sont pas conservées', 'charges']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Les ions Cl⁻ dans l’équation…', ar: 'أيونات Cl⁻ في المعادلة…', options: [['ne s’écrivent pas', ''], ['deviennent Cl₂', 'spect']] } ],
  pass: 4,
  challenge: { text: 'Pour 4 atomes d’aluminium qui réagissent, combien de molécules de dihydrogène se forment ?', label: 'H₂', unit: 'molécules', ans: 6, hint: '2 Al donnent 3 H₂.' },
  summary: [
    { text: 'Je trouve le coefficient de H⁺.', from: ['p0', 'c1'] },
    { text: 'Je trouve le coefficient de H₂.', from: ['p1', 'c2'] },
    { text: 'Je calcule une charge totale.', from: ['p2', 'c3'] },
    { text: 'Je sais que Cl⁻ est spectateur.', from: ['c0', 'c4', 'blanks'] } ],
};
