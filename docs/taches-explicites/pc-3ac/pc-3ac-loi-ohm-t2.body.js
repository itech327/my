const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · La loi d’Ohm', tache: 2, total: 3, app: 'pc',
    title: 'Trouver R ou I', titleAr: 'إيجاد R أو I',
    objective: 'Utiliser la loi d’Ohm à l’envers : R = U ÷ I et I = U ÷ R.', objectiveAr: 'استعمال قانون أوم في الاتجاه المعاكس: R = U ÷ I و I = U ÷ R.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    inv: { fr: 'R = U ÷ I et I = U ÷ R : U est toujours au numérateur.', ar: 'R = U ÷ I و I = U ÷ R: التوتر دائما في البسط.' },
    mult: { fr: 'Pour trouver R ou I, on DIVISE la tension.', ar: 'لإيجاد R أو I نقسم التوتر.' },
    mA: { fr: 'Le résultat de U ÷ R est en ampères ; × 1 000 pour des mA.', ar: 'نتيجة U ÷ R بالأمبير؛ نضرب في 1 000 للحصول على mA.' },
    kohm: { fr: 'R en Ω : 1 kΩ = 1 000 Ω.', ar: 'المقاومة بالأوم: 1 kΩ = 1 000 Ω.' },
  },
  keywords: [
    { fr: 'R = U ÷ I', ar: 'R = U ÷ I', def: 'La résistance depuis deux mesures.', ex: '6 V ÷ 0,02 A = 300 Ω' },
    { fr: 'I = U ÷ R', ar: 'I = U ÷ R', def: 'L’intensité qui traversera le conducteur.', ex: '9 V ÷ 450 Ω = 0,02 A' },
    { fr: 'Ohmmètre', ar: 'الأومتر', def: 'Mesure R directement, hors circuit.', ex: '' },
    { fr: 'Voltmètre', ar: 'الفولطمتر', def: 'En dérivation.', ex: '' },
    { fr: 'Ampèremètre', ar: 'الأمبيرمتر', def: 'En série.', ex: '' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Remonter à U = R × I.', ex: '' },
  ],
  prepare: [
    { q: '6 ÷ 0,02 = ?', ar: '6 ÷ 0,02 = ؟', options: [['300', ''], ['0,12', 'mult']] },
    { q: '12 ÷ 400 = ?', ar: '12 ÷ 400 = ؟', options: [['0,03', ''], ['33,3', 'inv']] },
    { q: '0,045 A = ? mA', ar: '0,045 A = ؟ mA', options: [['45 mA', ''], ['0,045 mA', 'mA']] },
  ],
  target: { task: 'Calculer une résistance ou une intensité avec la loi d’Ohm.', ar: 'حساب مقاومة أو شدة بقانون أوم.',
    criteria: ['R = U ÷ I.', 'I = U ÷ R.', 'Unités : V, A, Ω.'],
    method: ['Repérer l’inconnue.', 'Mettre U au numérateur.', 'Convertir mA et kΩ.', 'Vérifier avec U = R × I.'] },
  retiens: [
    { title: 'Retrouver R', ar: 'إيجاد R', lines: ['Mesures : U = 4,5 V et I = 0,015 A.', 'R = 4,5 ÷ 0,015 = 300 Ω.', 'Vérification : 300 × 0,015 = 4,5 V.'],
      check: { q: 'U = 10 V, I = 0,05 A. R = ?', ar: 'U = 10 V و I = 0,05 A. R = ؟', options: [['200 Ω', ''], ['0,5 Ω', 'mult']] } },
    { title: 'Prévoir I', ar: 'توقع I', lines: ['R = 600 Ω sous U = 12 V.', 'I = 12 ÷ 600 = 0,02 A = 20 mA.', 'Plus R est grande, plus I est petite sous la même tension.'],
      check: { q: 'U = 9 V, R = 300 Ω. I = ?', ar: 'U = 9 V و R = 300 Ω. I = ؟', options: [['0,03 A', ''], ['33,3 A', 'inv']] },
      blanks: [
        { text: 'R = U {0} I.', answers: [1], code: 'mult' },
        { text: 'Dans I = U ÷ R, U est au {0}.', answers: [2], code: 'inv' },
        { text: '0,02 A = {0} mA.', answers: [4], code: 'mA' },
      ],
      bank: ['×', '÷', 'numérateur', 'dénominateur', '20', '0,2'] },
  ],
  example: { intro: 'Une lampe témoin est protégée par un conducteur ohmique. Le voltmètre indique 7 V à ses bornes et l’ampèremètre 14 mA. Calculer :', expr: 'la résistance du conducteur',
    methods: [ { name: 'A, puis R = U ÷ I', ar: 'بالأمبير ثم R = U ÷ I', steps: [
      { predict: { q: 'I en A ?', options: [['0,014 A', ''], ['14 A', 'mA']] }, op: '÷ 1 000', lines: ['I = 0,014 A'], why: '' },
      { predict: { q: 'R ?', options: [['500 Ω', ''], ['0,098 Ω', 'mult']] }, op: '7 ÷ 0,014', lines: ['R = 7 ÷ 0,014 = 500 Ω'], why: '' },
      { lines: ['Vérification : 500 × 0,014 = 7 V.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'U = 12 V et I = 0,04 A donnent R = 0,48 Ω.', ar: 'U = 12 V و I = 0,04 A تعطي R = 0,48 Ω.', truth: false, code: 'mult', why: 'R = 12 ÷ 0,04 = 300 Ω.' },
    { claim: 'Sous 6 V, un conducteur de 200 Ω est traversé par 30 mA.', ar: 'تحت 6 V يمر في موصل من 200 Ω تيار شدته 30 mA.', truth: true, code: 'mA', why: '6 ÷ 200 = 0,03 A = 30 mA.' },
    { claim: 'I = R ÷ U.', ar: 'I = R ÷ U.', truth: false, code: 'inv', why: 'I = U ÷ R.' },
  ],
  ensemble: { intro: 'Sous 9 V, on essaie deux conducteurs : 1,5 kΩ et 300 Ω.', expr: 'U = 9 V',
    steps: [
      { type: 'num', q: 'A. I avec 300 Ω = … A', ans: 0.03, traps: [[33.33, 'inv'], [2700, 'mult']], hint: '9 ÷ 300.' },
      { type: 'num', q: 'B. 1,5 kΩ = … Ω', ans: 1500, traps: [[1.5, 'kohm'], [150, 'kohm']], hint: '1,5 × 1 000.' },
      { type: 'num', q: 'C. I avec 1,5 kΩ = … mA', ans: 6, traps: [[0.006, 'mA'], [6000, 'kohm']], hint: '9 ÷ 1 500 = 0,006 A.' },
      { type: 'mcq', q: 'D. Quand R augmente sous la même tension, I…', options: [['diminue', ''], ['augmente', 'inv']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle mesure', levels: [
    { label: 'Niveau 1 · La résistance', make(R) { const r = R.pick([50, 100, 150, 200, 300, 500]), i = R.pick([0.02, 0.03, 0.05, 0.1]);
      return numQ({ text: `U = ${N(r2(r * i))} V et I = ${N(i)} A. Calcule R.`, label: 'R', unit: 'Ω', ans: r, traps: [[r2(r * i * i), 'mult'], [r2(i / (r * i)), 'inv']], hint: `${N(r2(r * i))} ÷ ${N(i)}.` }); } },
    { label: 'Niveau 2 · L’intensité', make(R) { const r = R.pick([100, 200, 300, 400, 600]), u = R.pick([3, 6, 12]);
      return numQ({ text: `U = ${u} V et R = ${r} Ω. Calcule I en ampères.`, label: 'I', unit: 'A', ans: r2(u / r * 1000) / 1000, traps: [[r2(r / u), 'inv'], [u * r, 'mult']], hint: `${u} ÷ ${r}.` }); } },
    { label: 'Niveau 3 · Des mA', make(R) { const r = R.pick([1000, 1500, 2000, 3000, 6000]), u = R.pick([3, 6, 9, 12]);
      return numQ({ text: `U = ${u} V et R = ${SP(r)} Ω. Calcule I en mA.`, label: 'I', unit: 'mA', ans: r2(u / r * 1000), traps: [[r2(u / r), 'mA'], [r2(r / u), 'inv']], hint: `${u} ÷ ${SP(r)} A, puis × 1 000.` }); } } ] },
  life: { q: 'Une LED supporte au plus 20 mA. Le conducteur de protection reçoit 7 V. Quelle résistance faut-il au minimum, en Ω ?', ar: 'تتحمل الصمامة الضوئية 20 mA على الأكثر. يتلقى موصل الحماية 7 V. ما أصغر مقاومة لازمة بالأوم؟',
    label: 'R', unit: 'Ω', ans: 350, traps: [[0.35, 'mA'], [0.14, 'mult']], hint: '7 ÷ 0,02.' },
  check: [
    { type: 'mcq', q: 'Pour calculer R…', ar: 'لحساب R…', options: [['R = U ÷ I', ''], ['R = U × I', 'mult']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Sous la même tension, une résistance plus grande donne…', ar: 'تحت نفس التوتر، مقاومة أكبر تعطي…', options: [['une intensité plus petite', ''], ['une intensité plus grande', 'inv']] } ],
  pass: 4,
  challenge: { text: 'Sous 12 V, un conducteur est traversé par 40 mA. Quelle intensité le traverserait sous 4,5 V, en mA ?', label: 'I', unit: 'mA', ans: 15, hint: 'R = 300 Ω, puis 4,5 ÷ 300.' },
  summary: [
    { text: 'Je calcule R = U ÷ I.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je calcule I = U ÷ R.', from: ['p1', 'c2'] },
    { text: 'J’exprime I en mA.', from: ['p2', 'c3'] },
    { text: 'Je sais comment I varie avec R.', from: ['c4', 'blanks'] } ],
};
