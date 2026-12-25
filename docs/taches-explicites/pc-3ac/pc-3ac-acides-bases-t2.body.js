const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Solutions acides et basiques', tache: 2, total: 3, app: 'pc',
    title: 'La dilution', titleAr: 'التخفيف',
    objective: 'Prévoir l’effet d’une dilution sur le pH et calculer le volume d’eau à ajouter.', objectiveAr: 'توقع تأثير التخفيف على pH وحساب حجم الماء الذي يجب إضافته.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    vers7: { fr: 'En diluant, le pH se rapproche de 7 : il augmente pour un acide, il diminue pour une base.', ar: 'عند التخفيف يقترب pH من 7: يزداد بالنسبة للحمض ويتناقص بالنسبة للقاعدة.' },
    depasse: { fr: 'Par dilution, un acide reste acide : son pH ne dépasse jamais 7.', ar: 'بالتخفيف يبقى الحمض حمضيا: لا يتجاوز pH قيمة 7 أبدا.' },
    total: { fr: 'Diluer 10 fois : le volume FINAL est 10 fois plus grand ; on ajoute 9 fois le volume de départ en eau.', ar: 'التخفيف 10 مرات: الحجم النهائي أكبر بعشر مرات؛ نضيف ماء يعادل 9 مرات الحجم البدئي.' },
    ordre: { fr: 'Sécurité : on verse l’acide dans l’eau, jamais l’eau dans l’acide.', ar: 'السلامة: نصب الحمض في الماء، ولا نصب الماء في الحمض أبدا.' },
  },
  keywords: [
    { fr: 'Diluer', ar: 'تخفيف', def: 'Ajouter de l’eau à une solution.', ex: '' },
    { fr: 'Facteur de dilution', ar: 'معامل التخفيف', def: 'Volume final ÷ volume initial.', ex: '10 mL → 100 mL : 10' },
    { fr: 'Vers 7', ar: 'نحو 7', def: 'Diluer rapproche le pH de 7.', ex: '' },
    { fr: 'Volume d’eau ajouté', ar: 'حجم الماء المضاف', def: 'V final − V initial.', ex: '' },
    { fr: 'Acide dans l’eau', ar: 'الحمض في الماء', def: 'Règle de sécurité.', ex: '' },
    { fr: 'Corrosif', ar: 'أكّال', def: 'Pictogramme : gants et lunettes.', ex: '' },
  ],
  prepare: [
    { q: 'On dilue du vinaigre (pH 3). Son pH…', ar: 'نخفف الخل (pH 3). pH…', options: [['augmente vers 7', ''], ['diminue', 'vers7']] },
    { q: '10 mL dilués 10 fois : volume final ?', ar: 'تخفيف 10 mL عشر مرات: الحجم النهائي؟', options: [['100 mL', ''], ['10 mL', 'total']] },
    { q: 'On verse…', ar: 'نصب…', options: [['l’acide dans l’eau', ''], ['l’eau dans l’acide', 'ordre']] },
  ],
  target: { task: 'Prévoir le pH après dilution et préparer une solution diluée.', ar: 'توقع pH بعد التخفيف وتحضير محلول مخفف.',
    criteria: ['Le pH se rapproche de 7 sans le dépasser.', 'V final = facteur × V initial.', 'Eau ajoutée = V final − V initial.'],
    method: ['Repérer acide ou base.', 'Prévoir le sens du pH.', 'Calculer V final.', 'Soustraire pour l’eau à ajouter.'] },
  retiens: [
    { title: 'Le pH bouge vers 7', ar: 'pH يتجه نحو 7', lines: ['Acide pH 2, dilué : pH 3, puis 4… jamais plus que 7.', 'Base pH 12, diluée : pH 11, puis 10… jamais moins que 7.', 'Plus on dilue, plus on s’approche de 7.'],
      check: { q: 'Base de pH 11 diluée. Nouveau pH possible ?', ar: 'قاعدة pH = 11 مخففة. pH ممكن؟', options: [['10', ''], ['12', 'vers7']] } },
    { title: 'Les volumes', ar: 'الأحجام', lines: ['Diluer 10 fois 20 mL : V final = 200 mL.', 'Eau à ajouter : 200 − 20 = 180 mL.', 'On verse toujours l’acide dans l’eau.'],
      check: { q: 'Diluer 5 fois 50 mL : eau à ajouter ?', ar: 'تخفيف 50 mL خمس مرات: الماء المضاف؟', options: [['200 mL', ''], ['250 mL', 'total']] },
      blanks: [
        { text: 'En diluant, le pH se rapproche de {0}.', answers: [0], code: 'vers7' },
        { text: 'Un acide dilué reste {0}.', answers: [2], code: 'depasse' },
        { text: 'Eau ajoutée = V final {0} V initial.', answers: [5], code: 'total' },
      ],
      bank: ['7', '0', 'acide', 'basique', '+', '−'] },
  ],
  example: { intro: 'On veut diluer 10 fois 25 mL d’un détartrant acide de pH 2. Déterminer :', expr: 'le volume d’eau, puis le sens du pH',
    methods: [ { name: 'Volumes, puis pH', ar: 'الأحجام ثم pH', steps: [
      { predict: { q: 'V final ?', options: [['250 mL', ''], ['35 mL', 'total']] }, op: '25 × 10', lines: ['V final = 250 mL'], why: '' },
      { predict: { q: 'Eau à ajouter ?', options: [['225 mL', ''], ['250 mL', 'total']] }, op: '250 − 25', lines: ['Eau = 225 mL'], why: 'On verse les 25 mL d’acide dans les 225 mL d’eau.' },
      { lines: ['Le pH augmente vers 7 (par exemple 3), mais reste acide.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'En diluant beaucoup un acide, on peut obtenir pH = 9.', ar: 'بتخفيف حمض كثيرا يمكن الحصول على pH = 9.', truth: false, code: 'depasse', why: 'Le pH s’approche de 7 sans le dépasser.' },
    { claim: 'Diluer 10 fois 30 mL demande 270 mL d’eau.', ar: 'تخفيف 30 mL عشر مرات يتطلب 270 mL من الماء.', truth: true, code: 'total', why: '300 − 30 = 270.' },
    { claim: 'Pour diluer un acide, on verse l’eau dans l’acide.', ar: 'لتخفيف حمض نصب الماء في الحمض.', truth: false, code: 'ordre', why: 'Danger de projections : l’acide dans l’eau.' },
  ],
  ensemble: { intro: 'On dilue 40 mL d’un produit ménager basique de pH 12, pour obtenir 400 mL.', expr: 'V₀ = 40 mL ; V = 400 mL',
    steps: [
      { type: 'num', q: 'A. Facteur de dilution = …', ans: 10, traps: [[0.1, 'total'], [360, 'total']], hint: '400 ÷ 40.' },
      { type: 'num', q: 'B. Eau ajoutée = … mL', ans: 360, traps: [[400, 'total'], [440, 'total']], hint: '400 − 40.' },
      { type: 'mcq', q: 'C. Le pH…', options: [['diminue vers 7', ''], ['augmente vers 14', 'vers7']] },
      { type: 'mcq', q: 'D. Le pH peut-il devenir 6 ?', options: [['non, il reste au-dessus de 7', ''], ['oui, avec assez d’eau', 'depasse']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle dilution', levels: [
    { label: 'Niveau 1 · Volume final', make(R) { const v = R.pick([10, 20, 25, 50]), k = R.pick([2, 5, 10, 20]);
      return numQ({ text: `On dilue ${k} fois ${v} mL de solution. Calcule le volume final.`, label: 'V', unit: 'mL', ans: v * k, traps: [[v + k, 'total'], [v * k - v, 'total']], hint: `${v} × ${k}.` }); } },
    { label: 'Niveau 2 · Eau à ajouter', make(R) { const v = R.pick([10, 20, 25, 50]), k = R.pick([2, 5, 10, 20]);
      return numQ({ text: `On dilue ${k} fois ${v} mL de solution. Calcule le volume d’eau à ajouter.`, label: 'eau', unit: 'mL', ans: v * k - v, traps: [[v * k, 'total'], [v * k + v, 'total']], hint: `${v * k} − ${v}.` }); } },
    { label: 'Niveau 3 · Le facteur', make(R) { const v = R.pick([10, 20, 50]), k = R.pick([4, 5, 10, 20]);
      return numQ({ text: `On ajoute ${v * k - v} mL d’eau à ${v} mL de solution. Calcule le facteur de dilution.`, label: 'facteur', unit: '', ans: k, traps: [[k - 1, 'total'], [r2(v / (v * k)), 'total']], hint: `V final = ${v * k} mL, puis ÷ ${v}.` }); } } ] },
  life: { q: 'Pour nettoyer, on dilue 20 fois l’eau de javel. Pour remplir un seau de 5 L de mélange, combien de mL de javel faut-il ?', ar: 'للتنظيف نخفف ماء جافيل 20 مرة. لملء سطل من 5 L من الخليط، كم mL من جافيل يلزم؟',
    label: 'javel', unit: 'mL', ans: 250, traps: [[100000, 'total'], [4750, 'total']], hint: '5 000 mL ÷ 20.' },
  check: [
    { type: 'mcq', q: 'On dilue une base de pH 13. Son pH…', ar: 'نخفف قاعدة pH = 13. pH…', options: [['diminue vers 7', ''], ['augmente', 'vers7']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour diluer un acide concentré…', ar: 'لتخفيف حمض مركز…', options: [['on verse l’acide dans l’eau', ''], ['on verse l’eau dans l’acide', 'ordre']] } ],
  pass: 4,
  challenge: { text: 'On dilue 10 fois 10 mL d’acide, puis on dilue encore 10 fois la nouvelle solution. Quel est le volume final, en mL ?', label: 'V', unit: 'mL', ans: 1000, hint: '10 → 100 → 1 000.' },
  summary: [
    { text: 'Je calcule un volume final.', from: ['p0', 'c1'] },
    { text: 'Je calcule l’eau à ajouter.', from: ['p1', 'c2'] },
    { text: 'Je trouve un facteur de dilution.', from: ['p2', 'c3'] },
    { text: 'Je prévois le pH et je dilue sans danger.', from: ['c0', 'c4', 'blanks'] } ],
};
