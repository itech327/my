const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le mouvement et la vitesse', tache: 3, total: 3, app: 'pc',
    title: 'La distance d’arrêt', titleAr: 'مسافة التوقف',
    objective: 'Calculer la distance d’arrêt : distance de réaction + distance de freinage.', objectiveAr: 'حساب مسافة التوقف: مسافة رد الفعل + مسافة الكبح.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Temps de réaction pris égal à 1 s ; distances de freinage données pour une route sèche.' },
  misconceptions: {
    oubli: { fr: 'La voiture roule encore pendant le temps de réaction : DA = DR + DF.', ar: 'السيارة تستمر في السير خلال مدة رد الفعل: DA = DR + DF.' },
    kmh: { fr: 'Pour DR = v × t avec t en secondes, v doit être en m/s.', ar: 'لحساب DR = v × t والمدة بالثواني، يجب أن تكون السرعة بـ m/s.' },
    produit: { fr: 'On ADDITIONNE les deux distances, on ne les multiplie pas.', ar: 'نجمع المسافتين ولا نضربهما.' },
    double: { fr: 'Quand la vitesse double, la distance de freinage est environ multipliée par 4.', ar: 'عندما تتضاعف السرعة، تتضاعف مسافة الكبح حوالي 4 مرات.' },
  },
  keywords: [
    { fr: 'Temps de réaction', ar: 'مدة رد الفعل', def: 'Du moment où le danger apparaît au moment où le pied appuie sur le frein : environ 1 s.', ex: '' },
    { fr: 'Distance de réaction', ar: 'مسافة رد الفعل', def: 'DR = v × t, v en m/s et t en s.', ex: '20 m/s × 1 s = 20 m' },
    { fr: 'Distance de freinage', ar: 'مسافة الكبح', def: 'Parcourue pendant le freinage ; elle dépend de la vitesse et de la route.', ex: '' },
    { fr: 'Distance d’arrêt', ar: 'مسافة التوقف', def: 'DA = DR + DF.', ex: '' },
    { fr: 'Fatigue, téléphone', ar: 'التعب، الهاتف', def: 'Ils allongent le temps de réaction.', ex: '' },
    { fr: 'Route mouillée', ar: 'طريق مبلل', def: 'Elle allonge la distance de freinage.', ex: '' },
  ],
  prepare: [
    { q: '72 km/h = ? m/s', ar: '72 km/h = ؟ m/s', options: [['20 m/s', ''], ['259,2 m/s', 'kmh']] },
    { q: '20 × 1 = ?', ar: '20 × 1 = ؟', options: [['20', ''], ['21', 'produit']] },
    { q: '20 + 30 = ?', ar: '20 + 30 = ؟', options: [['50', ''], ['600', 'produit']] },
  ],
  target: { task: 'Calculer la distance d’arrêt d’un véhicule.', ar: 'حساب مسافة توقف عربة.',
    criteria: ['v en m/s.', 'DR = v × temps de réaction.', 'DA = DR + DF.'],
    method: ['Convertir v en m/s (÷ 3,6).', 'Calculer DR = v × t.', 'Lire DF.', 'Additionner.'] },
  retiens: [
    { title: 'Deux distances', ar: 'مسافتان', lines: ['DR : la voiture roule à vitesse constante pendant la réaction.', 'DF : la voiture ralentit jusqu’à l’arrêt.', 'DA = DR + DF.'],
      check: { q: 'DR = 25 m et DF = 40 m. DA = ?', ar: 'DR = 25 m و DF = 40 m. DA = ؟', options: [['65 m', ''], ['40 m', 'oubli']] } },
    { title: 'Calculer DR', ar: 'حساب DR', lines: ['90 km/h = 90 ÷ 3,6 = 25 m/s.', 'Temps de réaction 1 s : DR = 25 × 1 = 25 m.', 'Avec le téléphone, 2 s : DR = 50 m.'],
      check: { q: '54 km/h, réaction 1 s. DR = ?', ar: '54 km/h ورد فعل 1 s. DR = ؟', options: [['15 m', ''], ['54 m', 'kmh']] },
      blanks: [
        { text: 'DA = DR {0} DF.', answers: [0], code: 'produit' },
        { text: 'Pour DR, la vitesse est en {0}.', answers: [2], code: 'kmh' },
        { text: 'Vitesse doublée : freinage environ × {0}.', answers: [4], code: 'double' },
      ],
      bank: ['+', '×', 'm/s', 'km/h', '4', '2'] },
  ],
  example: { intro: 'Une voiture roule à 72 km/h. Le conducteur réagit en 1 s. Sur route sèche, sa distance de freinage est 25 m. Calculer :', expr: 'la distance d’arrêt',
    methods: [ { name: 'v en m/s, DR, puis somme', ar: 'السرعة بـ m/s ثم DR ثم المجموع', steps: [
      { predict: { q: 'v en m/s ?', options: [['20 m/s', ''], ['72 m/s', 'kmh']] }, op: '÷ 3,6', lines: ['v = 72 ÷ 3,6 = 20 m/s'], why: '' },
      { predict: { q: 'DR ?', options: [['20 m', ''], ['72 m', 'kmh']] }, op: '× 1 s', lines: ['DR = 20 × 1 = 20 m'], why: '' },
      { predict: { q: 'DA ?', options: [['45 m', ''], ['25 m', 'oubli']] }, op: '+ 25', lines: ['DA = 20 + 25 = 45 m'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'La voiture commence à ralentir dès que le danger apparaît.', ar: 'تبدأ السيارة في التباطؤ بمجرد ظهور الخطر.', truth: false, code: 'oubli', why: 'Pendant le temps de réaction, elle roule encore à la même vitesse.' },
    { claim: 'À 36 km/h, en 1 s de réaction, la voiture parcourt 10 m.', ar: 'بسرعة 36 km/h، وفي ثانية رد فعل، تقطع السيارة 10 m.', truth: true, code: 'kmh', why: '36 ÷ 3,6 = 10 m/s.' },
    { claim: 'Si on roule deux fois plus vite, on freine sur une distance deux fois plus longue.', ar: 'إذا سرنا بضعف السرعة، نكبح على مسافة أطول بمرتين.', truth: false, code: 'double', why: 'Elle est environ quatre fois plus longue.' },
  ],
  ensemble: { intro: 'Yassine conduit son scooter à 54 km/h. Il regarde son téléphone : son temps de réaction passe à 2 s. Freinage : 14 m.', expr: 'v = 54 km/h ; t = 2 s ; DF = 14 m',
    steps: [
      { type: 'num', q: 'A. v = … m/s', ans: 15, traps: [[194.4, 'kmh'], [54, 'kmh']], hint: '54 ÷ 3,6.' },
      { type: 'num', q: 'B. DR = … m', ans: 30, traps: [[108, 'kmh'], [17, 'produit']], hint: '15 × 2.' },
      { type: 'num', q: 'C. DA = … m', ans: 44, traps: [[14, 'oubli'], [420, 'produit']], hint: '30 + 14.' },
      { type: 'num', q: 'D. Avec 1 s de réaction, DA = … m', ans: 29, traps: [[14, 'oubli']], hint: '15 + 14.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle situation', levels: [
    { label: 'Niveau 1 · Distance de réaction', make(R) { const v = R.pick([36, 54, 72, 90, 108, 126]), t = R.pick([1, 1, 2]);
      return numQ({ text: `Un véhicule roule à ${v} km/h. Le temps de réaction est ${t} s. Calcule la distance de réaction.`, label: 'DR', unit: 'm', ans: r2(v / 3.6 * t), traps: [[v * t, 'kmh'], [r2(v * 3.6 * t), 'kmh']], hint: `${v} ÷ 3,6, puis × ${t}.` }); } },
    { label: 'Niveau 2 · Distance d’arrêt', make(R) { const v = R.pick([10, 15, 20, 25, 30]), f = R.pick([8, 14, 25, 40, 55, 80]);
      return numQ({ text: `Vitesse ${v} m/s, temps de réaction 1 s, distance de freinage ${f} m. Calcule la distance d’arrêt.`, label: 'DA', unit: 'm', ans: v + f, traps: [[f, 'oubli'], [v * f, 'produit']], hint: `${v} × 1 + ${f}.` }); } },
    { label: 'Niveau 3 · Tout depuis les km/h', make(R) { const v = R.pick([36, 54, 72, 90, 108]), f = R.pick([10, 20, 30, 45, 60]);
      return numQ({ text: `Une voiture roule à ${v} km/h, le conducteur réagit en 1 s, la distance de freinage est ${f} m. Calcule la distance d’arrêt.`, label: 'DA', unit: 'm', ans: v / 3.6 + f, traps: [[v + f, 'kmh'], [f, 'oubli']], hint: `${v} ÷ 3,6 + ${f}.` }); } } ] },
  life: { q: 'Devant une école, une voiture roule à 36 km/h ; un ballon roule sur la route 20 m devant elle. Réaction 1 s, freinage 6 m. Quelle est la distance d’arrêt, en m ?', ar: 'أمام مدرسة، تسير سيارة بسرعة 36 km/h، وكرة تتدحرج على الطريق على بعد 20 m أمامها. رد الفعل 1 s والكبح 6 m. ما مسافة التوقف بالمتر؟',
    label: 'DA', unit: 'm', ans: 16, traps: [[42, 'kmh'], [6, 'oubli']], hint: '10 + 6 : elle s’arrête avant le ballon.' },
  check: [
    { type: 'mcq', q: 'La distance d’arrêt est…', ar: 'مسافة التوقف هي…', options: [['DR + DF', ''], ['DF seulement', 'oubli']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Vitesse doublée : la distance de freinage est environ…', ar: 'عند مضاعفة السرعة تصبح مسافة الكبح حوالي…', options: [['4 fois plus longue', ''], ['2 fois plus longue', 'double']] } ],
  pass: 4,
  challenge: { text: 'À 50 km/h, une voiture freine sur 14 m. Environ combien de mètres de freinage à 100 km/h ?', label: 'DF', unit: 'm', ans: 56, hint: 'Vitesse × 2 : freinage × 4.' },
  summary: [
    { text: 'Je calcule une distance de réaction.', from: ['p0', 'c1'] },
    { text: 'J’additionne DR et DF.', from: ['p1', 'c0', 'c2'] },
    { text: 'Je pars d’une vitesse en km/h.', from: ['p2', 'c3'] },
    { text: 'Je sais l’effet de la vitesse sur le freinage.', from: ['c4', 'blanks'] } ],
};
