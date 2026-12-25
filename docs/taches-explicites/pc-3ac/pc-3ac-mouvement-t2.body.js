const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le mouvement et la vitesse', tache: 2, total: 3, app: 'pc',
    title: 'Passer des m/s aux km/h', titleAr: 'التحويل بين m/s و km/h',
    objective: 'Convertir une vitesse entre m/s et km/h pour comparer des vitesses.', objectiveAr: 'تحويل سرعة بين m/s و km/h لمقارنة السرعات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    sens: { fr: 'm/s → km/h : on MULTIPLIE par 3,6. km/h → m/s : on DIVISE par 3,6.', ar: 'من m/s إلى km/h نضرب في 3,6، ومن km/h إلى m/s نقسم على 3,6.' },
    mille: { fr: '1 m/s = 3 600 m par heure = 3,6 km/h : il faut tenir compte des mètres ET des secondes.', ar: '1 m/s = 3 600 m في الساعة = 3,6 km/h: نراعي الأمتار والثواني معا.' },
    compare: { fr: 'Pour comparer deux vitesses, on les écrit d’abord dans la même unité.', ar: 'لمقارنة سرعتين نكتبهما أولا بنفس الوحدة.' },
  },
  keywords: [
    { fr: 'm/s', ar: 'm/s', def: 'Mètres parcourus en une seconde.', ex: '' },
    { fr: 'km/h', ar: 'km/h', def: 'Kilomètres parcourus en une heure.', ex: '' },
    { fr: '× 3,6', ar: '× 3,6', def: 'De m/s vers km/h.', ex: '10 m/s = 36 km/h' },
    { fr: '÷ 3,6', ar: '÷ 3,6', def: 'De km/h vers m/s.', ex: '72 km/h = 20 m/s' },
    { fr: 'Même unité', ar: 'نفس الوحدة', def: 'Indispensable pour comparer.', ex: '' },
    { fr: '1 h = 3 600 s', ar: '1 h = 3 600 s', def: 'D’où vient 3,6 : 3 600 s ÷ 1 000 m.', ex: '' },
  ],
  prepare: [
    { q: '10 × 3,6 = ?', ar: '10 × 3,6 = ؟', options: [['36', ''], ['2,78', 'sens']] },
    { q: '72 ÷ 3,6 = ?', ar: '72 ÷ 3,6 = ؟', options: [['20', ''], ['259,2', 'sens']] },
    { q: '1 h = ? s', ar: '1 h = ؟ s', options: [['3 600 s', ''], ['60 s', 'mille']] },
  ],
  target: { task: 'Convertir une vitesse et comparer deux vitesses.', ar: 'تحويل سرعة ومقارنة سرعتين.',
    criteria: ['m/s → km/h : × 3,6.', 'km/h → m/s : ÷ 3,6.', 'Même unité avant de comparer.'],
    method: ['Repérer l’unité de départ.', 'Choisir × 3,6 ou ÷ 3,6.', 'Calculer.', 'Comparer dans la même unité.'] },
  retiens: [
    { title: 'Le nombre 3,6', ar: 'العدد 3,6', lines: ['1 m/s = 3 600 m en une heure = 3,6 km/h.', 'm/s → km/h : × 3,6. 10 m/s = 36 km/h.', 'km/h → m/s : ÷ 3,6. 90 km/h = 25 m/s.'],
      check: { q: '25 m/s = ? km/h', ar: '25 m/s = ؟ km/h', options: [['90 km/h', ''], ['6,94 km/h', 'sens']] } },
    { title: 'Comparer', ar: 'المقارنة', lines: ['Un guépard : 30 m/s. Une voiture : 100 km/h.', '30 m/s = 30 × 3,6 = 108 km/h.', '108 > 100 : le guépard est plus rapide.'],
      check: { q: 'Qui va le plus vite : 15 m/s ou 50 km/h ?', ar: 'أيهما أسرع: 15 m/s أم 50 km/h؟', options: [['15 m/s (54 km/h)', ''], ['50 km/h, car 50 > 15', 'compare']] },
      blanks: [
        { text: 'De m/s vers km/h, on {0} par 3,6.', answers: [0], code: 'sens' },
        { text: 'De km/h vers m/s, on {0} par 3,6.', answers: [1], code: 'sens' },
        { text: 'Avant de comparer, on écrit les vitesses dans la même {0}.', answers: [4], code: 'compare' },
      ],
      bank: ['multiplie', 'divise', 'ajoute', 'retire', 'unité', 'durée'] },
  ],
  example: { intro: 'Sur l’autoroute, la vitesse est limitée à 120 km/h. Un radar mesure une voiture à 35 m/s. Déterminer :', expr: 'si la voiture dépasse la limite',
    methods: [ { name: 'Tout en km/h', ar: 'كل شيء بـ km/h', steps: [
      { predict: { q: 'On convertit 35 m/s en km/h par…', options: [['× 3,6', ''], ['÷ 3,6', 'sens']] }, op: '× 3,6', lines: ['35 × 3,6 = 126 km/h'], why: '' },
      { predict: { q: 'Elle dépasse ?', options: [['oui, 126 > 120', ''], ['non, 35 < 120', 'compare']] }, op: 'comparer', lines: ['126 km/h > 120 km/h'], why: 'Même unité, puis comparaison.' },
      { lines: ['La voiture dépasse la limite de 6 km/h.'], why: '', final: true } ] } ] },
  attention: [
    { claim: '20 m/s est moins rapide que 50 km/h, car 20 < 50.', ar: '20 m/s أبطأ من 50 km/h لأن 20 < 50.', truth: false, code: 'compare', why: '20 m/s = 72 km/h, plus que 50 km/h.' },
    { claim: '54 km/h = 15 m/s.', ar: '54 km/h = 15 m/s.', truth: true, code: 'sens', why: '54 ÷ 3,6 = 15.' },
    { claim: 'Pour passer de m/s à km/h, on multiplie par 1 000.', ar: 'للمرور من m/s إلى km/h نضرب في 1 000.', truth: false, code: 'mille', why: 'Les secondes comptent aussi : × 3 600 ÷ 1 000 = × 3,6.' },
  ],
  ensemble: { intro: 'Un footballeur sprinte à 9 m/s ; un scooter roule à 30 km/h.', expr: '9 m/s ; 30 km/h',
    steps: [
      { type: 'num', q: 'A. 9 m/s = … km/h', ans: 32.4, traps: [[2.5, 'sens'], [9000, 'mille']], hint: '9 × 3,6.' },
      { type: 'num', q: 'B. 30 km/h = … m/s (au centième)', ans: 8.33, traps: [[108, 'sens'], [30, 'compare']], hint: '30 ÷ 3,6.' },
      { type: 'mcq', q: 'C. Le plus rapide est…', options: [['le footballeur', ''], ['le scooter, car 30 > 9', 'compare']] },
      { type: 'num', q: 'D. L’écart = … km/h', ans: 2.4, traps: [[21, 'compare']], hint: '32,4 − 30.' } ] },
  practice: { prompt: 'Convertis.', newLabel: 'Nouvelle vitesse', levels: [
    { label: 'Niveau 1 · m/s → km/h', make(R) { const v = R.pick([5, 10, 15, 20, 25, 30, 40]);
      return numQ({ text: `Convertis ${v} m/s en km/h.`, label: 'v', unit: 'km/h', ans: r2(v * 3.6), traps: [[r2(v / 3.6), 'sens'], [v * 1000, 'mille']], hint: `${v} × 3,6.` }); } },
    { label: 'Niveau 2 · km/h → m/s', make(R) { const v = R.pick([18, 36, 54, 72, 90, 108, 126, 144]);
      return numQ({ text: `Convertis ${v} km/h en m/s.`, label: 'v', unit: 'm/s', ans: r2(v / 3.6), traps: [[r2(v * 3.6), 'sens'], [r2(v / 1000), 'mille']], hint: `${v} ÷ 3,6.` }); } },
    { label: 'Niveau 3 · Comparer', make(R) { const a = R.pick([10, 15, 20, 25, 30]), b = R.pick([40, 50, 60, 80, 100]);
      return numQ({ text: `Un mobile A roule à ${a} m/s, un mobile B à ${b} km/h. Écris la vitesse de A en km/h pour les comparer.`, label: 'v(A)', unit: 'km/h', ans: r2(a * 3.6), traps: [[r2(a / 3.6), 'sens'], [a, 'compare']], hint: `${a} × 3,6, puis compare avec ${b}.` }); } } ] },
  life: { q: 'Le guépard court à 30 m/s. Sur l’autoroute marocaine, la limite est 120 km/h. Quelle est la vitesse du guépard en km/h ?', ar: 'يجري الفهد بسرعة 30 m/s. على الطريق السيار المغربي الحد هو 120 km/h. ما سرعة الفهد بـ km/h؟',
    label: 'v', unit: 'km/h', ans: 108, traps: [[8.33, 'sens'], [30, 'compare']], hint: '30 × 3,6. Il resterait juste sous la limite.' },
  check: [
    { type: 'mcq', q: 'De km/h vers m/s, on…', ar: 'من km/h إلى m/s…', options: [['divise par 3,6', ''], ['multiplie par 3,6', 'sens']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le plus rapide : 12 m/s ou 40 km/h ?', ar: 'الأسرع: 12 m/s أم 40 km/h؟', options: [['12 m/s', ''], ['40 km/h', 'compare']] } ],
  pass: 4,
  challenge: { text: 'Le son parcourt 340 m chaque seconde. Quelle est sa vitesse en km/h ?', label: 'v', unit: 'km/h', ans: 1224, hint: '340 × 3,6.' },
  summary: [
    { text: 'Je convertis des m/s en km/h.', from: ['p0', 'c1'] },
    { text: 'Je convertis des km/h en m/s.', from: ['p1', 'c0', 'c2'] },
    { text: 'Je compare dans la même unité.', from: ['p2', 'c3', 'c4'] },
    { text: 'Je sais d’où vient 3,6.', from: ['blanks', 'c0'] } ],
};
