const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux', tache: 2, total: 3, app: 'pc',
    title: 'Identifier un métal', titleAr: 'التعرف على فلز',
    objective: 'Identifier un métal par sa masse volumique et par des tests simples (aimant, couleur).', objectiveAr: 'التعرف على فلز بكتلته الحجمية وباختبارات بسيطة (المغناطيس، اللون).',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Masses volumiques arrondies : aluminium 2,7 ; zinc 7,1 ; fer 7,9 ; cuivre 8,9 g/cm³.' },
  misconceptions: {
    aimant: { fr: 'Parmi ces métaux, seul le fer est attiré par l’aimant.', ar: 'من بين هذه الفلزات، الحديد وحده يجذبه المغناطيس.' },
    couleur: { fr: 'Le cuivre est rouge-orangé ; fer, zinc et aluminium sont gris.', ar: 'النحاس أحمر برتقالي؛ والحديد والزنك والألومنيوم رمادية.' },
    proche: { fr: 'On choisit le métal dont la masse volumique est la plus PROCHE du résultat.', ar: 'نختار الفلز الذي كتلته الحجمية أقرب إلى النتيجة.' },
    mult: { fr: 'ρ = m ÷ V ; et m = ρ × V.', ar: 'ρ = m ÷ V، و m = ρ × V.' },
    eau: { fr: 'Le volume de l’objet = volume final − volume initial de l’eau.', ar: 'حجم الجسم = الحجم النهائي − الحجم البدئي للماء.' },
  },
  keywords: [
    { fr: 'Aluminium', ar: 'الألومنيوم', def: 'Gris, léger : 2,7 g/cm³. Canettes, fenêtres.', ex: '' },
    { fr: 'Fer', ar: 'الحديد', def: 'Gris, attiré par l’aimant : 7,9 g/cm³.', ex: '' },
    { fr: 'Cuivre', ar: 'النحاس', def: 'Rouge-orangé : 8,9 g/cm³. Fils électriques.', ex: '' },
    { fr: 'Zinc', ar: 'الزنك', def: 'Gris bleuté : 7,1 g/cm³. Gouttières.', ex: '' },
    { fr: 'Test de l’aimant', ar: 'اختبار المغناطيس', def: 'Il sépare le fer des autres.', ex: '' },
    { fr: 'Tableau de référence', ar: 'جدول مرجعي', def: 'On compare la valeur mesurée aux valeurs connues.', ex: '' },
  ],
  prepare: [
    { q: 'Quel métal est attiré par l’aimant ?', ar: 'أي فلز يجذبه المغناطيس؟', options: [['le fer', ''], ['l’aluminium', 'aimant']] },
    { q: 'ρ = 8,8 g/cm³ : le plus proche ?', ar: 'ρ = 8,8 g/cm³: الأقرب؟', options: [['le cuivre (8,9)', ''], ['le fer (7,9)', 'proche']] },
    { q: 'Un métal rouge-orangé est…', ar: 'فلز أحمر برتقالي هو…', options: [['le cuivre', ''], ['le zinc', 'couleur']] },
  ],
  target: { task: 'Identifier le métal d’un objet.', ar: 'التعرف على فلز جسم.',
    criteria: ['Calculer ρ = m ÷ V.', 'Comparer au tableau.', 'Confirmer par un test (aimant, couleur).'],
    method: ['Mesurer m et V.', 'Calculer ρ.', 'Chercher la valeur la plus proche.', 'Vérifier avec un test.'] },
  retiens: [
    { title: 'Le tableau', ar: 'الجدول', lines: ['Aluminium 2,7 ; zinc 7,1 ; fer 7,9 ; cuivre 8,9 (g/cm³).', 'Mesure : 7,8 g/cm³. Plus proche : fer (7,9).', 'Confirmation : l’objet est attiré par l’aimant.'],
      check: { q: 'ρ = 2,6 g/cm³. Métal ?', ar: 'ρ = 2,6 g/cm³. الفلز؟', options: [['aluminium', ''], ['zinc', 'proche']] } },
    { title: 'Les tests rapides', ar: 'الاختبارات السريعة', lines: ['Aimant : seul le fer est attiré.', 'Couleur : le cuivre est rouge-orangé.', 'Au centre de tri, un aimant sépare canettes en fer et en aluminium.'],
      check: { q: 'Un objet gris n’est pas attiré par l’aimant ; ρ = 7,1. C’est…', ar: 'جسم رمادي لا يجذبه المغناطيس؛ ρ = 7,1. إنه…', options: [['du zinc', ''], ['du fer', 'aimant']] },
      blanks: [
        { text: 'Le seul métal attiré par l’aimant est le {0}.', answers: [0], code: 'aimant' },
        { text: 'Le cuivre est de couleur {0}.', answers: [3], code: 'couleur' },
        { text: 'On choisit la valeur la plus {0}.', answers: [4], code: 'proche' },
      ],
      bank: ['fer', 'zinc', 'gris', 'rouge-orangé', 'proche', 'grande'] },
  ],
  example: { intro: 'Une clé pèse 79 g et fait monter l’eau de 10 cm³. Elle est grise. Identifier :', expr: 'son métal',
    methods: [ { name: 'ρ, tableau, test', ar: 'ρ ثم الجدول ثم الاختبار', steps: [
      { predict: { q: 'ρ ?', options: [['7,9 g/cm³', ''], ['790 g/cm³', 'mult']] }, op: '79 ÷ 10', lines: ['ρ = 7,9 g/cm³'], why: '' },
      { predict: { q: 'Métal ?', options: [['fer', ''], ['cuivre', 'proche']] }, op: 'tableau', lines: ['7,9 g/cm³ : fer'], why: '' },
      { lines: ['Test : la clé est attirée par l’aimant. C’est bien du fer.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Une canette attirée par l’aimant est en aluminium.', ar: 'علبة يجذبها المغناطيس مصنوعة من الألومنيوم.', truth: false, code: 'aimant', why: 'L’aluminium n’est pas attiré : elle est en fer.' },
    { claim: 'ρ = 8,9 g/cm³ et couleur rouge-orangé : c’est du cuivre.', ar: 'ρ = 8,9 g/cm³ ولون أحمر برتقالي: إنه نحاس.', truth: true, code: 'couleur', why: 'Les deux indices concordent.' },
    { claim: 'ρ = 7,0 g/cm³ : c’est du fer, car le fer est le plus courant.', ar: 'ρ = 7,0 g/cm³: إنه حديد لأنه الأكثر شيوعا.', truth: false, code: 'proche', why: '7,0 est plus proche du zinc (7,1).' },
  ],
  ensemble: { intro: 'Un bracelet gris pèse 35,5 g ; l’eau monte de 30 à 35 mL ; l’aimant ne l’attire pas.', expr: 'm = 35,5 g',
    steps: [
      { type: 'num', q: 'A. V = … cm³', ans: 5, traps: [[35, 'eau']], hint: '35 − 30.' },
      { type: 'num', q: 'B. ρ = … g/cm³', ans: 7.1, traps: [[177.5, 'mult'], [0.14, 'mult']], hint: '35,5 ÷ 5.' },
      { type: 'mcq', q: 'C. Le métal est…', options: [['le zinc', ''], ['le fer', 'aimant']] },
      { type: 'num', q: 'D. En cuivre, le même bracelet pèserait … g', ans: 44.5, traps: [[35.5, 'proche'], [1.78, 'mult']], hint: '8,9 × 5.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvel objet', levels: [
    { label: 'Niveau 1 · ρ mesurée', make(R) { const r = R.pick([2.7, 7.1, 7.9, 8.9]), V = R.pick([4, 5, 10, 20]);
      return numQ({ text: `Un objet de ${N(r2(r * V))} g a un volume de ${V} cm³. Calcule ρ, puis cherche le métal.`, label: 'ρ', unit: 'g/cm³', ans: r, traps: [[r2(r * V * V), 'mult'], [r2(1 / r), 'mult']], hint: `${N(r2(r * V))} ÷ ${V}.` }); } },
    { label: 'Niveau 2 · La masse attendue', make(R) { const [n0, r] = R.pick([['aluminium', 2.7], ['fer', 7.9], ['cuivre', 8.9], ['zinc', 7.1]]), V = R.pick([2, 5, 10, 15]);
      return numQ({ text: `Quelle est la masse d’un objet en ${n0} de ${V} cm³ ?`, label: 'm', unit: 'g', ans: r2(r * V), traps: [[r2(V / r), 'mult'], [r2(r + V), 'mult']], hint: `${N(r)} × ${V}.` }); } },
    { label: 'Niveau 3 · Le volume attendu', make(R) { const [n0, r] = R.pick([['aluminium', 2.7], ['cuivre', 8.9]]), V = R.pick([10, 20, 30]);
      return numQ({ text: `Une pièce en ${n0} pèse ${N(r2(r * V))} g. Quel est son volume ?`, label: 'V', unit: 'cm³', ans: V, traps: [[r2(r * r * V), 'mult']], hint: `${N(r2(r * V))} ÷ ${N(r)}.` }); } } ] },
  life: { q: 'Un vendeur au souk dit qu’un plateau est en cuivre massif. Il pèse 1 335 g pour 150 cm³. Calcule ρ : est-ce vraiment du cuivre ?', ar: 'يقول بائع في السوق إن صينية من النحاس الخالص. كتلتها 1 335 g وحجمها 150 cm³. احسب ρ: هل هي فعلا نحاس؟',
    label: 'ρ', unit: 'g/cm³', ans: 8.9, traps: [[0.11, 'mult'], [200250, 'mult']], hint: '1 335 ÷ 150.' },
  check: [
    { type: 'mcq', q: 'Pour séparer canettes en fer et en aluminium, on utilise…', ar: 'لفصل علب الحديد عن علب الألومنيوم نستعمل…', options: [['un aimant', ''], ['la couleur', 'aimant']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'ρ mesurée = 2,8 g/cm³. Le métal est…', ar: 'ρ المقيسة = 2,8 g/cm³. الفلز هو…', options: [['l’aluminium', ''], ['le fer', 'proche']] } ],
  pass: 4,
  challenge: { text: 'Deux cubes de même volume, 10 cm³ : l’un en aluminium, l’autre en cuivre. Quelle est la différence de leurs masses, en g ?', label: 'Δm', unit: 'g', ans: 62, hint: '89 − 27.' },
  summary: [
    { text: 'Je calcule ρ et je cherche le métal.', from: ['p0', 'c1'] },
    { text: 'Je calcule une masse avec m = ρ × V.', from: ['p1', 'c2'] },
    { text: 'Je calcule un volume avec V = m ÷ ρ.', from: ['p2', 'c3'] },
    { text: 'J’utilise l’aimant et la couleur.', from: ['c0', 'c4', 'blanks'] } ],
};
