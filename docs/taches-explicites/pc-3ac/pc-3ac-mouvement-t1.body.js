const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le mouvement et la vitesse', tache: 1, total: 3, app: 'pc',
    title: 'La vitesse moyenne', titleAr: 'السرعة المتوسطة',
    objective: 'Calculer une vitesse moyenne avec v = d ÷ t, dans la bonne unité.', objectiveAr: 'حساب سرعة متوسطة بالعلاقة v = d ÷ t بالوحدة المناسبة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    mult: { fr: 'La vitesse est un QUOTIENT : v = d ÷ t, pas d × t.', ar: 'السرعة خارج: v = d ÷ t، وليست d × t.' },
    inv: { fr: 'On divise la distance par la durée, pas l’inverse.', ar: 'نقسم المسافة على المدة، وليس العكس.' },
    unite: { fr: 'Pour des m/s : d en mètres et t en secondes. Pour des km/h : d en km et t en heures.', ar: 'للحصول على m/s: المسافة بالمتر والمدة بالثانية. وللحصول على km/h: بالكيلومتر والساعة.' },
    minutes: { fr: 'Une durée en minutes se convertit : 30 min = 0,5 h ; 2 min = 120 s.', ar: 'المدة بالدقائق تُحوَّل: 30 min = 0,5 h و 2 min = 120 s.' },
  },
  keywords: [
    { fr: 'Trajectoire', ar: 'المسار', def: 'L’ensemble des positions occupées par le mobile.', ex: 'droite, courbe, circulaire' },
    { fr: 'Distance parcourue', ar: 'المسافة المقطوعة', def: 'Longueur du trajet, notée d (m ou km).', ex: '' },
    { fr: 'Durée', ar: 'المدة', def: 'Temps du trajet, notée t (s ou h).', ex: '' },
    { fr: 'Vitesse moyenne', ar: 'السرعة المتوسطة', def: 'v = d ÷ t.', ex: '100 m en 20 s : 5 m/s' },
    { fr: 'Mètre par seconde', ar: 'متر في الثانية', def: 'Unité internationale de vitesse : m/s.', ex: '' },
    { fr: 'Kilomètre par heure', ar: 'كيلومتر في الساعة', def: 'Unité usuelle : km/h.', ex: '120 km en 2 h : 60 km/h' },
  ],
  prepare: [
    { q: '120 ÷ 2 = ?', ar: '120 ÷ 2 = ؟', options: [['60', ''], ['240', 'mult']] },
    { q: '30 min = ? h', ar: '30 min = ؟ h', options: [['0,5 h', ''], ['30 h', 'minutes']] },
    { q: '2 min = ? s', ar: '2 min = ؟ s', options: [['120 s', ''], ['2 s', 'minutes']] },
  ],
  target: { task: 'Calculer la vitesse moyenne d’un trajet.', ar: 'حساب السرعة المتوسطة لمسار.',
    criteria: ['v = d ÷ t.', 'd et t dans des unités qui vont ensemble.', 'J’écris l’unité : m/s ou km/h.'],
    method: ['Lire d et t.', 'Convertir si besoin (min → s ou h).', 'Diviser d par t.', 'Écrire l’unité.'] },
  retiens: [
    { title: 'v = d ÷ t', ar: 'v = d ÷ t', lines: ['d en mètres, t en secondes : v en m/s.', 'd en kilomètres, t en heures : v en km/h.', '100 m en 20 s : v = 100 ÷ 20 = 5 m/s.'],
      check: { q: '150 km en 3 h. v = ?', ar: '150 km في 3 h. v = ؟', options: [['50 km/h', ''], ['450 km/h', 'mult']] } },
    { title: 'Les durées', ar: 'المدد', lines: ['30 min = 0,5 h ; 15 min = 0,25 h ; 45 min = 0,75 h.', '1 min = 60 s.', '40 km en 30 min : v = 40 ÷ 0,5 = 80 km/h.'],
      check: { q: '20 km en 15 min. v = ?', ar: '20 km في 15 min. v = ؟', options: [['80 km/h', ''], ['1,33 km/h', 'minutes']] },
      blanks: [
        { text: 'v = d {0} t.', answers: [1], code: 'mult' },
        { text: '30 min = {0} h.', answers: [2], code: 'minutes' },
        { text: 'd en km et t en h donnent v en {0}.', answers: [4], code: 'unite' },
      ],
      bank: ['×', '÷', '0,5', '30', 'km/h', 'm/s'] },
  ],
  example: { intro: 'Un autocar part de Fès à 8 h et arrive à Rabat à 11 h 30. Il a parcouru 210 km. Calculer :', expr: 'sa vitesse moyenne',
    methods: [ { name: 'Durée, puis quotient', ar: 'المدة ثم الخارج', steps: [
      { predict: { q: 'Durée du trajet ?', options: [['3,5 h', ''], ['3,3 h', 'minutes']] }, op: '11 h 30 − 8 h', lines: ['t = 3 h 30 min = 3,5 h'], why: '30 min = 0,5 h.' },
      { predict: { q: 'v = ?', options: [['60 km/h', ''], ['735 km/h', 'mult']] }, op: '÷ 3,5', lines: ['v = 210 ÷ 3,5 = 60 km/h'], why: '' },
      { lines: ['C’est une moyenne : l’autocar a parfois roulé plus vite, parfois plus lentement.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Un cycliste fait 30 km en 2 h : sa vitesse moyenne est 60 km/h.', ar: 'دراج يقطع 30 km في 2 h: سرعته المتوسطة 60 km/h.', truth: false, code: 'mult', why: 'v = 30 ÷ 2 = 15 km/h.' },
    { claim: '400 m en 50 s donnent 8 m/s.', ar: '400 m في 50 s تعطي 8 m/s.', truth: true, code: 'unite', why: '400 ÷ 50 = 8.' },
    { claim: '60 km en 45 min donnent 60 ÷ 45 ≈ 1,3 km/h.', ar: '60 km في 45 min تعطي 60 ÷ 45 ≈ 1,3 km/h.', truth: false, code: 'minutes', why: '45 min = 0,75 h : 60 ÷ 0,75 = 80 km/h.' },
  ],
  ensemble: { intro: 'Salma va au collège à vélo : 2,4 km en 12 min.', expr: 'd = 2,4 km ; t = 12 min',
    steps: [
      { type: 'num', q: 'A. d = … m', ans: 2400, traps: [[24, 'unite'], [240, 'unite']], hint: '1 km = 1 000 m.' },
      { type: 'num', q: 'B. t = … s', ans: 720, traps: [[12, 'minutes'], [1200, 'minutes']], hint: '12 × 60.' },
      { type: 'num', q: 'C. v = … m/s', ans: 3.33, traps: [[0.3, 'inv'], [1728000, 'mult']], hint: '2 400 ÷ 720, arrondi au centième.' },
      { type: 'num', q: 'D. v = … km/h', ans: 12, traps: [[0.2, 'minutes'], [28.8, 'mult']], hint: '12 min = 0,2 h : 2,4 ÷ 0,2.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouveau trajet', levels: [
    { label: 'Niveau 1 · En m/s', make(R) { const v = R.pick([2, 4, 5, 8, 10, 15, 20, 25]), t = R.pick([10, 20, 30, 40, 50, 60]);
      return numQ({ text: `Un mobile parcourt ${SP(v * t)} m en ${t} s. Calcule sa vitesse moyenne.`, label: 'v', unit: 'm/s', ans: v, traps: [[v * t * t, 'mult'], [r2(t / (v * t)), 'inv']], hint: `${SP(v * t)} ÷ ${t}.` }); } },
    { label: 'Niveau 2 · En km/h', make(R) { const v = R.pick([40, 50, 60, 70, 80, 90, 100, 120]), t = R.pick([2, 3, 4, 1.5, 2.5]);
      return numQ({ text: `Une voiture parcourt ${SP(v * t)} km en ${N(t)} h. Calcule sa vitesse moyenne.`, label: 'v', unit: 'km/h', ans: v, traps: [[r2(v * t * t), 'mult'], [r2(t / (v * t)), 'inv']], hint: `${SP(v * t)} ÷ ${N(t)}.` }); } },
    { label: 'Niveau 3 · Durée en minutes', make(R) { const v = R.pick([40, 60, 80, 100, 120]), m = R.pick([15, 30, 45, 90]), d = v * m / 60;
      return numQ({ text: `Un train parcourt ${SP(d)} km en ${m} min. Calcule sa vitesse moyenne en km/h.`, label: 'v', unit: 'km/h', ans: v, traps: [[r2(d / m), 'minutes'], [r2(d * m / 60), 'mult']], hint: `${m} min = ${N(m / 60)} h.` }); } } ] },
  life: { q: 'Le TGV Al Boraq relie Tanger à Kénitra, environ 200 km, en 50 min. Quelle est sa vitesse moyenne en km/h ?', ar: 'يربط قطار البراق طنجة بالقنيطرة، حوالي 200 km، في 50 دقيقة. ما سرعته المتوسطة بـ km/h؟',
    label: 'v', unit: 'km/h', ans: 240, traps: [[4, 'minutes'], [10000, 'mult']], hint: '50 min = 50 ÷ 60 h.' },
  check: [
    { type: 'mcq', q: 'La vitesse moyenne se calcule par…', ar: 'تحسب السرعة المتوسطة بـ…', options: [['d ÷ t', ''], ['d × t', 'mult']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: '90 km en 1 h 30 min donnent…', ar: '90 km في 1 h 30 min تعطي…', options: [['60 km/h', ''], ['69 km/h', 'minutes']] } ],
  pass: 4,
  challenge: { text: 'Un coureur fait le tour d’une piste de 400 m en 80 s, puis un second tour en 100 s. Quelle est sa vitesse moyenne sur les deux tours, en m/s ?', label: 'v', unit: 'm/s', ans: 4.44, hint: '800 m en 180 s (pas la moyenne de 5 et 4).' },
  summary: [
    { text: 'Je calcule v = d ÷ t.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je choisis des unités qui vont ensemble.', from: ['p1', 'c2'] },
    { text: 'Je convertis les minutes.', from: ['p2', 'c3', 'c4'] },
    { text: 'Je ne confonds pas d × t et d ÷ t.', from: ['c0', 'blanks'] } ],
};
