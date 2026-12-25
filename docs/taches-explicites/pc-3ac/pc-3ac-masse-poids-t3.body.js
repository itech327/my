const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le poids et la masse', tache: 3, total: 3, app: 'pc',
    title: 'Sur la Lune et ailleurs', titleAr: 'على القمر وفي أماكن أخرى',
    objective: 'Comprendre que la masse ne change pas mais que le poids dépend de g.', objectiveAr: 'فهم أن الكتلة لا تتغير بينما يتعلق الوزن بـ g.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs de g arrondies : Terre 10 N/kg, Lune 1,6 N/kg, Mars 3,7 N/kg, Jupiter 24,8 N/kg.' },
  misconceptions: {
    masse: { fr: 'La masse ne change pas d’un astre à l’autre ; seul le poids change.', ar: 'الكتلة لا تتغير من جرم سماوي إلى آخر؛ الوزن وحده يتغير.' },
    gfaux: { fr: 'Il faut utiliser le g du lieu : sur la Lune, g ≈ 1,6 N/kg.', ar: 'يجب استعمال g الخاصة بالمكان: على القمر g ≈ 1,6 N/kg.' },
    zero: { fr: 'Sur la Lune, le poids n’est pas nul : il est environ 6 fois plus petit que sur Terre.', ar: 'على القمر الوزن ليس منعدما: هو أصغر بحوالي 6 مرات منه على الأرض.' },
    div: { fr: 'P = m × g : on multiplie par le g du lieu.', ar: 'P = m × g: نضرب في g الخاصة بالمكان.' },
  },
  keywords: [
    { fr: 'Terre', ar: 'الأرض', def: 'g ≈ 10 N/kg.', ex: '' },
    { fr: 'Lune', ar: 'القمر', def: 'g ≈ 1,6 N/kg : environ 6 fois moins que sur Terre.', ex: '' },
    { fr: 'Mars', ar: 'المريخ', def: 'g ≈ 3,7 N/kg.', ex: '' },
    { fr: 'Jupiter', ar: 'المشتري', def: 'g ≈ 24,8 N/kg.', ex: '' },
    { fr: 'Masse invariable', ar: 'كتلة ثابتة', def: 'La quantité de matière reste la même partout.', ex: '' },
    { fr: 'Poids variable', ar: 'وزن متغير', def: 'Il dépend de l’astre (et un peu de l’altitude).', ex: '' },
  ],
  prepare: [
    { q: '60 × 1,6 = ?', ar: '60 × 1,6 = ؟', options: [['96', ''], ['37,5', 'div']] },
    { q: 'Sur la Lune, la masse d’un astronaute de 80 kg est…', ar: 'على القمر، كتلة رائد فضاء من 80 kg هي…', options: [['80 kg', ''], ['13 kg', 'masse']] },
    { q: '100 × 3,7 = ?', ar: '100 × 3,7 = ؟', options: [['370', ''], ['1 000', 'gfaux']] },
  ],
  target: { task: 'Calculer le poids d’un même objet sur différents astres.', ar: 'حساب وزن نفس الجسم على أجرام مختلفة.',
    criteria: ['La masse reste la même.', 'P = m × g, avec le g du lieu.', 'Comparer les poids.'],
    method: ['Lire la masse (inchangée).', 'Choisir le g de l’astre.', 'Multiplier.', 'Comparer avec la Terre.'] },
  retiens: [
    { title: 'Ce qui change, ce qui reste', ar: 'ما يتغير وما يبقى', lines: ['Astronaute + combinaison : 120 kg, partout.', 'Sur Terre : 120 × 10 = 1 200 N. Sur la Lune : 120 × 1,6 = 192 N.', 'Même masse, poids environ 6 fois plus faible sur la Lune.'],
      check: { q: '50 kg sur la Lune. P = ?', ar: '50 kg على القمر. P = ؟', options: [['80 N', ''], ['500 N', 'gfaux']] } },
    { title: 'Comparer les astres', ar: 'مقارنة الأجرام', lines: ['g Mars ÷ g Terre ≈ 3,7 ÷ 10 = 0,37.', 'Un poids de 600 N sur Terre devient environ 222 N sur Mars.', 'Sur Jupiter, le même corps pèserait 2,5 fois plus.'],
      check: { q: 'Masse sur Mars d’un sac de 10 kg ?', ar: 'كتلة كيس من 10 kg على المريخ؟', options: [['10 kg', ''], ['3,7 kg', 'masse']] },
      blanks: [
        { text: 'D’un astre à l’autre, la {0} ne change pas.', answers: [0], code: 'masse' },
        { text: 'Sur la Lune, g ≈ {0} N/kg.', answers: [2], code: 'gfaux' },
        { text: 'Sur la Lune, le poids est {0}.', answers: [5], code: 'zero' },
      ],
      bank: ['masse', 'poids', '1,6', '10', 'nul', 'plus faible'] },
  ],
  example: { intro: 'Un robot d’exploration a une masse de 900 kg. Calculer :', expr: 'son poids sur Terre, puis sur Mars',
    methods: [ { name: 'Même m, deux g', ar: 'نفس m و g مختلفة', steps: [
      { predict: { q: 'Poids sur Terre ?', options: [['9 000 N', ''], ['90 N', 'div']] }, op: '× 10', lines: ['P(Terre) = 900 × 10 = 9 000 N'], why: '' },
      { predict: { q: 'Masse sur Mars ?', options: [['900 kg', ''], ['333 kg', 'masse']] }, op: 'inchangée', lines: ['m = 900 kg sur Mars aussi'], why: '' },
      { predict: { q: 'Poids sur Mars ?', options: [['3 330 N', ''], ['9 000 N', 'gfaux']] }, op: '× 3,7', lines: ['P(Mars) = 900 × 3,7 = 3 330 N'], why: 'Plus léger à soulever sur Mars, mais toujours aussi difficile à mettre en mouvement.', final: true } ] } ] },
  attention: [
    { claim: 'Sur la Lune, on n’a plus de poids.', ar: 'على القمر لا وزن لنا.', truth: false, code: 'zero', why: 'g ≈ 1,6 N/kg : le poids est plus faible, pas nul.' },
    { claim: 'Une pierre de 3 kg sur Terre a aussi une masse de 3 kg sur la Lune.', ar: 'حجر كتلته 3 kg على الأرض كتلته أيضا 3 kg على القمر.', truth: true, code: 'masse', why: 'La quantité de matière ne change pas.' },
    { claim: 'Un astronaute de 70 kg pèse 700 N sur la Lune.', ar: 'رائد فضاء كتلته 70 kg يزن 700 N على القمر.', truth: false, code: 'gfaux', why: 'Sur la Lune : 70 × 1,6 = 112 N.' },
  ],
  ensemble: { intro: 'Ton sac de sport a une masse de 5 kg.', expr: 'm = 5 kg',
    steps: [
      { type: 'num', q: 'A. Poids sur Terre = … N', ans: 50, traps: [[0.5, 'div'], [15, 'gfaux']], hint: '5 × 10.' },
      { type: 'num', q: 'B. Poids sur la Lune = … N', ans: 8, traps: [[50, 'gfaux'], [0, 'zero']], hint: '5 × 1,6.' },
      { type: 'num', q: 'C. Masse sur la Lune = … kg', ans: 5, traps: [[0.8, 'masse'], [8, 'masse']], hint: 'Elle ne change pas.' },
      { type: 'num', q: 'D. Poids sur Jupiter = … N', ans: 124, traps: [[50, 'gfaux']], hint: '5 × 24,8.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvel objet', levels: [
    { label: 'Niveau 1 · Sur la Lune', make(R) { const m = R.pick([5, 10, 20, 25, 50, 60, 75, 100]);
      return numQ({ text: `Un objet de ${m} kg est posé sur la Lune (g = 1,6 N/kg). Calcule son poids.`, label: 'P', unit: 'N', ans: r2(m * 1.6), traps: [[m * 10, 'gfaux'], [r2(m / 1.6), 'div']], hint: `${m} × 1,6.` }); } },
    { label: 'Niveau 2 · Ailleurs', make(R) { const m = R.pick([10, 20, 40, 50, 80]), [a, g] = R.pick([['Mars', 3.7], ['Jupiter', 24.8], ['la Lune', 1.6]]);
      return numQ({ text: `Un objet de ${m} kg sur ${a} (g = ${N(g)} N/kg). Calcule son poids.`, label: 'P', unit: 'N', ans: r2(m * g), traps: [[m * 10, 'gfaux'], [r2(m / g), 'div']], hint: `${m} × ${N(g)}.` }); } },
    { label: 'Niveau 3 · Depuis le poids terrestre', make(R) { const m = R.pick([20, 40, 50, 60, 80]);
      return numQ({ text: `Un objet pèse ${m * 10} N sur Terre (g = 10 N/kg). Calcule son poids sur la Lune (g = 1,6 N/kg).`, label: 'P', unit: 'N', ans: r2(m * 1.6), traps: [[r2(m * 10 * 1.6), 'masse'], [m * 10, 'gfaux']], hint: `m = ${m * 10} ÷ 10 = ${m} kg, puis × 1,6.` }); } } ] },
  life: { q: 'Sur Terre, un astronaute équipé pèse 1 500 N. Quel serait son poids sur la Lune, en N ? (g Terre = 10 ; g Lune = 1,6)', ar: 'على الأرض يزن رائد فضاء بمعداته 1 500 N. كم سيكون وزنه على القمر بالنيوتن؟',
    label: 'P', unit: 'N', ans: 240, traps: [[2400, 'masse'], [0, 'zero']], hint: 'm = 150 kg, puis × 1,6.' },
  check: [
    { type: 'mcq', q: 'Quand on va sur la Lune…', ar: 'عندما نذهب إلى القمر…', options: [['la masse reste la même', ''], ['la masse diminue', 'masse']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le poids d’un corps sur la Lune est…', ar: 'وزن جسم على القمر…', options: [['environ 6 fois plus faible', ''], ['nul', 'zero']] } ],
  pass: 4,
  challenge: { text: 'Sur Terre, tu soulèves au plus un sac de 20 kg. Sur la Lune, tu peux exercer la même force. Quelle masse maximale pourrais-tu soulever, en kg ?', label: 'm', unit: 'kg', ans: 125, hint: 'Force = 20 × 10 = 200 N ; sur la Lune m = 200 ÷ 1,6.' },
  summary: [
    { text: 'Je calcule un poids sur la Lune.', from: ['p0', 'c1'] },
    { text: 'J’utilise le g du lieu.', from: ['p1', 'c2'] },
    { text: 'Je passe par la masse, qui ne change pas.', from: ['p2', 'c3', 'c0'] },
    { text: 'Je sais que le poids ne s’annule pas.', from: ['c4', 'blanks'] } ],
};
