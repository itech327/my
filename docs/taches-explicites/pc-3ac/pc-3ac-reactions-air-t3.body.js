const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux et l’air', tache: 3, total: 3, app: 'pc',
    title: 'Ajuster une équation', titleAr: 'موازنة معادلة',
    objective: 'Ajuster une équation chimique pour conserver les atomes, et utiliser la conservation de la masse.', objectiveAr: 'موازنة معادلة كيميائية لانحفاظ الذرات، واستعمال انحفاظ الكتلة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    indice: { fr: 'On ne change JAMAIS les indices d’une formule : on ajuste avec les coefficients.', ar: 'لا نغير أبدا أدلة الصيغة: نوازن بالمعاملات.' },
    conserv: { fr: 'Chaque sorte d’atome est aussi nombreuse à gauche qu’à droite.', ar: 'كل نوع من الذرات له نفس العدد في اليسار واليمين.' },
    masse: { fr: 'La masse se conserve : masse des réactifs = masse des produits.', ar: 'الكتلة تنحفظ: كتلة المتفاعلات = كتلة النواتج.' },
    coef: { fr: 'Le coefficient multiplie toute la molécule.', ar: 'المعامل يضرب الجزيئة كلها.' },
  },
  keywords: [
    { fr: 'Réactifs', ar: 'المتفاعلات', def: 'Corps qui disparaissent, à gauche de la flèche.', ex: '' },
    { fr: 'Produits', ar: 'النواتج', def: 'Corps qui se forment, à droite.', ex: '' },
    { fr: 'Équation ajustée', ar: 'معادلة موزونة', def: 'Même nombre de chaque atome des deux côtés.', ex: '2 Cu + O₂ → 2 CuO' },
    { fr: 'Coefficient', ar: 'المعامل', def: 'Le seul nombre qu’on a le droit de changer.', ex: '' },
    { fr: 'Conservation des atomes', ar: 'انحفاظ الذرات', def: 'Les atomes se réarrangent, aucun ne disparaît.', ex: '' },
    { fr: 'Conservation de la masse', ar: 'انحفاظ الكتلة', def: 'm(réactifs) = m(produits).', ex: '' },
  ],
  prepare: [
    { q: 'Atomes O dans 2 CuO ?', ar: 'ذرات O في 2 CuO؟', options: [['2', ''], ['1', 'coef']] },
    { q: 'Pour ajuster, on peut changer…', ar: 'للموازنة يمكن تغيير…', options: [['les coefficients', ''], ['les indices', 'indice']] },
    { q: '5,4 + 4,8 = ?', ar: '5,4 + 4,8 = ؟', options: [['10,2', ''], ['0,6', 'masse']] },
  ],
  target: { task: 'Trouver les coefficients qui ajustent une équation, et calculer une masse de produit.', ar: 'إيجاد المعاملات التي توازن معادلة، وحساب كتلة ناتج.',
    criteria: ['Compter chaque atome des deux côtés.', 'Changer seulement les coefficients.', 'm(réactifs) = m(produits).'],
    method: ['Compter les atomes à gauche et à droite.', 'Ajuster un élément à la fois.', 'Revérifier tous les atomes.', 'Additionner les masses des réactifs.'] },
  retiens: [
    { title: 'Ajuster', ar: 'الموازنة', lines: ['Cu + O₂ → CuO : 2 O à gauche, 1 O à droite.', 'On met 2 devant CuO : il faut alors 2 Cu.', '2 Cu + O₂ → 2 CuO : 2 Cu et 2 O de chaque côté.'],
      check: { q: 'C + O₂ → CO₂ est-elle ajustée ?', ar: 'هل C + O₂ → CO₂ موزونة؟', options: [['oui', ''], ['non, il faut 2 CO₂', 'conserv']] } },
    { title: 'La masse se conserve', ar: 'الكتلة تنحفظ', lines: ['5,4 g d’aluminium brûlent avec 4,8 g de dioxygène.', 'Masse d’alumine formée : 5,4 + 4,8 = 10,2 g.', 'Les atomes ne disparaissent pas : la masse non plus.'],
      check: { q: '12 g de carbone + 32 g de dioxygène donnent … de CO₂ ?', ar: '12 g من الكربون + 32 g من ثنائي الأكسجين تعطي … من CO₂؟', options: [['44 g', ''], ['20 g', 'masse']] },
      blanks: [
        { text: 'Pour ajuster, on change les {0}.', answers: [0], code: 'indice' },
        { text: 'Chaque atome est aussi nombreux des deux {0}.', answers: [2], code: 'conserv' },
        { text: 'm(réactifs) {0} m(produits).', answers: [4], code: 'masse' },
      ],
      bank: ['coefficients', 'indices', 'côtés', 'flèches', '=', '>'] },
  ],
  example: { intro: 'L’aluminium réagit avec le dioxygène : Al + O₂ → Al₂O₃. Ajuster :', expr: '… Al + … O₂ → … Al₂O₃',
    methods: [ { name: 'O d’abord, puis Al', ar: 'O أولا ثم Al', steps: [
      { predict: { q: 'O : 2 à gauche, 3 à droite. Plus petit multiple commun ?', options: [['6', ''], ['5', 'conserv']] }, op: '3 O₂ et 2 Al₂O₃', lines: ['… Al + 3 O₂ → 2 Al₂O₃ (6 O de chaque côté)'], why: 'On ne touche pas aux indices.' },
      { predict: { q: 'Al à droite ?', options: [['4', ''], ['2', 'coef']] }, op: '2 × 2', lines: ['4 Al + 3 O₂ → 2 Al₂O₃'], why: '' },
      { lines: ['Vérification : 4 Al et 6 O de chaque côté.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Pour ajuster Cu + O₂ → CuO, on écrit Cu + O₂ → CuO₂.', ar: 'لموازنة Cu + O₂ → CuO نكتب Cu + O₂ → CuO₂.', truth: false, code: 'indice', why: 'CuO₂ n’est pas l’oxyde de cuivre : on écrit 2 Cu + O₂ → 2 CuO.' },
    { claim: '4 Fe + 3 O₂ → 2 Fe₂O₃ est ajustée.', ar: '4 Fe + 3 O₂ → 2 Fe₂O₃ موزونة.', truth: true, code: 'conserv', why: '4 Fe et 6 O de chaque côté.' },
    { claim: 'Quand un morceau de bois brûle, sa matière disparaît.', ar: 'عندما يحترق الخشب تختفي مادته.', truth: false, code: 'masse', why: 'Elle part surtout en gaz (CO₂, vapeur d’eau) : la masse totale se conserve.' },
  ],
  ensemble: { intro: 'Le fer rouille simplement selon : … Fe + … O₂ → … Fe₂O₃.', expr: '… Fe + … O₂ → … Fe₂O₃',
    steps: [
      { type: 'num', q: 'A. Coefficient de O₂ = …', ans: 3, traps: [[2, 'conserv'], [1, 'conserv']], hint: '6 O des deux côtés.' },
      { type: 'num', q: 'B. Coefficient de Fe₂O₃ = …', ans: 2, traps: [[3, 'conserv'], [1, 'conserv']], hint: '2 × 3 = 6 O.' },
      { type: 'num', q: 'C. Coefficient de Fe = …', ans: 4, traps: [[2, 'coef'], [1, 'coef']], hint: '2 × 2 Fe à droite.' },
      { type: 'num', q: 'D. 11,2 g de fer fixent 4,8 g de dioxygène : masse d’oxyde = … g', ans: 16, traps: [[6.4, 'masse']], hint: '11,2 + 4,8.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle équation', levels: [
    { label: 'Niveau 1 · Coefficient manquant', make(R) { const [e, a, tr] = R.pick([['2 Cu + O₂ → ? CuO', 2, 1], ['? Mg + O₂ → 2 MgO', 2, 1], ['C + O₂ → ? CO₂', 1, 2], ['2 H₂ + ? O₂ → 2 H₂O', 1, 2], ['4 Al + ? O₂ → 2 Al₂O₃', 3, 2], ['4 Fe + 3 O₂ → ? Fe₂O₃', 2, 4]]);
      return numQ({ text: `Quel coefficient remplace le ? : ${e}`, label: '?', unit: '', ans: a, traps: [[tr, 'conserv']], hint: 'Compte l’élément qui apparaît des deux côtés.' }); } },
    { label: 'Niveau 2 · Masse de produit', make(R) { const [a, b, n] = R.pick([[2.4, 1.6, 'magnésium'], [4.8, 3.2, 'magnésium'], [5.4, 4.8, 'aluminium'], [11.2, 4.8, 'fer'], [6.35, 1.6, 'cuivre']]);
      return numQ({ text: `${N(a)} g de ${n} réagissent avec ${N(b)} g de dioxygène. Quelle masse d’oxyde se forme ?`, label: 'm', unit: 'g', ans: r2(a + b), traps: [[r2(Math.abs(a - b)), 'masse'], [r2(a * b), 'masse']], hint: `${N(a)} + ${N(b)}.` }); } },
    { label: 'Niveau 3 · Réactif manquant', make(R) { const a = R.pick([3, 6, 12, 24]), m = a * 11 / 3;
      return numQ({ text: `${a} g de carbone brûlent et donnent ${m} g de dioxyde de carbone. Quelle masse de dioxygène a réagi ?`, label: 'm(O₂)', unit: 'g', ans: m - a, traps: [[m + a, 'masse'], [m, 'masse']], hint: `${m} − ${a}.` }); } } ] },
  life: { q: 'Une bonbonne contient 12 kg de butane. En brûlant, il réagit avec 43 kg de dioxygène. Quelle masse de produits (CO₂ et eau) se forme, en kg ?', ar: 'تحتوي قنينة على 12 kg من البوتان. عند احتراقه يتفاعل مع 43 kg من ثنائي الأكسجين. ما كتلة النواتج بالكيلوغرام؟',
    label: 'm', unit: 'kg', ans: 55, traps: [[31, 'masse'], [12, 'masse']], hint: '12 + 43 : bien plus lourd que le gaz de départ.' },
  check: [
    { type: 'mcq', q: 'Pour ajuster une équation, on modifie…', ar: 'لموازنة معادلة نغير…', options: [['les coefficients', ''], ['les indices', 'indice']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans une réaction chimique, la masse totale…', ar: 'في تفاعل كيميائي، الكتلة الكلية…', options: [['se conserve', ''], ['diminue toujours', 'masse']] } ],
  pass: 4,
  challenge: { text: 'Combustion du propane : C₃H₈ + 5 O₂ → 3 CO₂ + ? H₂O. Quel coefficient devant H₂O ?', label: '?', unit: '', ans: 4, hint: '8 H à gauche ; chaque H₂O en a 2.' },
  summary: [
    { text: 'Je trouve un coefficient manquant.', from: ['p0', 'c1'] },
    { text: 'J’applique la conservation de la masse.', from: ['p1', 'c2'] },
    { text: 'Je calcule un réactif manquant.', from: ['p2', 'c3'] },
    { text: 'Je ne change jamais les indices.', from: ['c0', 'c4', 'blanks'] } ],
};
