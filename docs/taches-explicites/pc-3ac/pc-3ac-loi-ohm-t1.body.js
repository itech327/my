const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · La loi d’Ohm', tache: 1, total: 3, app: 'pc',
    title: 'U = R × I', titleAr: 'U = R × I',
    objective: 'Calculer la tension aux bornes d’un conducteur ohmique avec U = R × I.', objectiveAr: 'حساب التوتر بين مربطي موصل أومي بالعلاقة U = R × I.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    add: { fr: 'La loi d’Ohm est un PRODUIT : U = R × I, pas R + I.', ar: 'قانون أوم جداء: U = R × I، وليس R + I.' },
    mA: { fr: 'I doit être en ampères : 20 mA = 0,02 A.', ar: 'الشدة بالأمبير: 20 mA = 0,02 A.' },
    kohm: { fr: 'R doit être en ohms : 1 kΩ = 1 000 Ω.', ar: 'المقاومة بالأوم: 1 kΩ = 1 000 Ω.' },
    div: { fr: 'Pour U, on multiplie R par I ; on ne divise pas.', ar: 'لإيجاد U نضرب R في I ولا نقسم.' },
    appareil: { fr: 'Le voltmètre mesure U, branché en dérivation ; l’ampèremètre mesure I, branché en série.', ar: 'الفولطمتر يقيس U ويركب على التوازي؛ الأمبيرمتر يقيس I ويركب على التوالي.' },
  },
  keywords: [
    { fr: 'Conducteur ohmique', ar: 'الموصل الأومي', def: 'Dipôle caractérisé par sa résistance R.', ex: '' },
    { fr: 'Résistance', ar: 'المقاومة', def: 'R, en ohms (Ω). Mesurée avec un ohmmètre.', ex: '1 kΩ = 1 000 Ω' },
    { fr: 'Tension', ar: 'التوتر', def: 'U, en volts (V). Mesurée avec un voltmètre en dérivation.', ex: '' },
    { fr: 'Intensité', ar: 'الشدة', def: 'I, en ampères (A). Mesurée avec un ampèremètre en série.', ex: '1 A = 1 000 mA' },
    { fr: 'Loi d’Ohm', ar: 'قانون أوم', def: 'U = R × I.', ex: '100 Ω × 0,05 A = 5 V' },
    { fr: 'Code des couleurs', ar: 'رمز الألوان', def: 'Les anneaux indiquent la valeur de R.', ex: '' },
  ],
  prepare: [
    { q: '100 × 0,05 = ?', ar: '100 × 0,05 = ؟', options: [['5', ''], ['100,05', 'add']] },
    { q: '30 mA = ? A', ar: '30 mA = ؟ A', options: [['0,03 A', ''], ['30 A', 'mA']] },
    { q: '2,2 kΩ = ? Ω', ar: '2,2 kΩ = ؟ Ω', options: [['2 200 Ω', ''], ['2,2 Ω', 'kohm']] },
  ],
  target: { task: 'Calculer la tension aux bornes d’un conducteur ohmique.', ar: 'حساب التوتر بين مربطي موصل أومي.',
    criteria: ['R en Ω, I en A.', 'U = R × I.', 'U en volts.'],
    method: ['Lire R et I.', 'Convertir kΩ → Ω et mA → A.', 'Multiplier.', 'Écrire V.'] },
  retiens: [
    { title: 'La loi d’Ohm', ar: 'قانون أوم', lines: ['R en Ω et I en A : U en V.', 'R = 200 Ω, I = 0,03 A : U = 200 × 0,03 = 6 V.', 'Plus R est grande, plus U est grande pour une même intensité.'],
      check: { q: 'R = 50 Ω, I = 0,2 A. U = ?', ar: 'R = 50 Ω و I = 0,2 A. U = ؟', options: [['10 V', ''], ['50,2 V', 'add']] } },
    { title: 'Les unités', ar: 'الوحدات', lines: ['1 kΩ = 1 000 Ω ; 1 A = 1 000 mA.', 'R = 1,5 kΩ et I = 4 mA : 1 500 × 0,004 = 6 V.', 'Sans conversion, on trouve un résultat faux.'],
      check: { q: 'R = 1 kΩ, I = 9 mA. U = ?', ar: 'R = 1 kΩ و I = 9 mA. U = ؟', options: [['9 V', ''], ['9 000 V', 'mA']] },
      blanks: [
        { text: 'U = R {0} I.', answers: [0], code: 'add' },
        { text: '1 kΩ = {0} Ω.', answers: [2], code: 'kohm' },
        { text: '25 mA = {0} A.', answers: [4], code: 'mA' },
      ],
      bank: ['×', '+', '1 000', '100', '0,025', '0,25'] },
  ],
  example: { intro: 'Un conducteur ohmique porte les anneaux d’une résistance de 470 Ω. Un ampèremètre indique 20 mA. Calculer :', expr: 'la tension à ses bornes',
    methods: [ { name: 'A, puis produit', ar: 'بالأمبير ثم الجداء', steps: [
      { predict: { q: 'I en A ?', options: [['0,02 A', ''], ['20 A', 'mA']] }, op: '÷ 1 000', lines: ['I = 20 mA = 0,02 A'], why: '' },
      { predict: { q: 'U ?', options: [['9,4 V', ''], ['9 400 V', 'mA']] }, op: '470 × 0,02', lines: ['U = 470 × 0,02 = 9,4 V'], why: '' },
      { lines: ['Un voltmètre en dérivation afficherait environ 9,4 V.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'R = 100 Ω et I = 0,1 A donnent U = 100,1 V.', ar: 'R = 100 Ω و I = 0,1 A تعطي U = 100,1 V.', truth: false, code: 'add', why: 'U = 100 × 0,1 = 10 V.' },
    { claim: 'R = 2 kΩ et I = 3 mA donnent U = 6 V.', ar: 'R = 2 kΩ و I = 3 mA تعطي U = 6 V.', truth: true, code: 'kohm', why: '2 000 × 0,003 = 6.' },
    { claim: 'On mesure U avec un ampèremètre.', ar: 'نقيس U بالأمبيرمتر.', truth: false, code: 'appareil', why: 'Avec un voltmètre branché en dérivation.' },
  ],
  ensemble: { intro: 'Dans un montage, R = 3,3 kΩ et l’ampèremètre affiche 2 mA.', expr: 'R = 3,3 kΩ ; I = 2 mA',
    steps: [
      { type: 'num', q: 'A. R = … Ω', ans: 3300, traps: [[3.3, 'kohm'], [330, 'kohm']], hint: '3,3 × 1 000.' },
      { type: 'num', q: 'B. I = … A', ans: 0.002, traps: [[2, 'mA'], [0.2, 'mA']], hint: '2 ÷ 1 000.' },
      { type: 'num', q: 'C. U = … V', ans: 6.6, traps: [[6600, 'mA'], [3300.002, 'add']], hint: '3 300 × 0,002.' },
      { type: 'mcq', q: 'D. Pour vérifier, on branche…', options: [['un voltmètre en dérivation', ''], ['un ampèremètre en dérivation', 'appareil']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouveau montage', levels: [
    { label: 'Niveau 1 · Ω et A', make(R) { const r = R.pick([10, 20, 50, 100, 150, 200, 330]), i = R.pick([0.1, 0.2, 0.05, 0.03, 0.5]);
      return numQ({ text: `R = ${r} Ω et I = ${N(i)} A. Calcule U.`, label: 'U', unit: 'V', ans: r2(r * i), traps: [[r2(r + i), 'add'], [r2(r / i), 'div']], hint: `${r} × ${N(i)}.` }); } },
    { label: 'Niveau 2 · Des mA', make(R) { const r = R.pick([100, 220, 470, 500, 1000]), i = R.pick([5, 10, 20, 25, 40]);
      return numQ({ text: `R = ${SP(r)} Ω et I = ${i} mA. Calcule U.`, label: 'U', unit: 'V', ans: r2(r * i / 1000), traps: [[r * i, 'mA'], [r2(r * i / 100), 'mA']], hint: `${i} mA = ${N(i / 1000)} A.` }); } },
    { label: 'Niveau 3 · kΩ et mA', make(R) { const r = R.pick([1, 1.5, 2.2, 3.3, 4.7, 10]), i = R.pick([1, 2, 3, 5]);
      return numQ({ text: `R = ${N(r)} kΩ et I = ${i} mA. Calcule U.`, label: 'U', unit: 'V', ans: r2(r * i), traps: [[r2(r * i / 1000), 'kohm'], [r2(r * i * 1000), 'mA']], hint: `${N(r * 1000)} Ω × ${N(i / 1000)} A.` }); } } ] },
  life: { q: 'Dans la manette de jeu, un conducteur ohmique de 150 Ω est traversé par 20 mA. Quelle est la tension à ses bornes, en V ?', ar: 'في يد التحكم، يمر تيار شدته 20 mA في موصل أومي مقاومته 150 Ω. ما التوتر بين مربطيه بالفولط؟',
    label: 'U', unit: 'V', ans: 3, traps: [[3000, 'mA'], [170, 'add']], hint: '150 × 0,02.' },
  check: [
    { type: 'mcq', q: 'La loi d’Ohm s’écrit…', ar: 'يكتب قانون أوم…', options: [['U = R × I', ''], ['U = R + I', 'add']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: '4,7 kΩ = ?', ar: '4,7 kΩ = ؟', options: [['4 700 Ω', ''], ['47 Ω', 'kohm']] } ],
  pass: 4,
  challenge: { text: 'Deux conducteurs ohmiques de 100 Ω et 220 Ω sont en série, traversés par 25 mA. Quelle est la tension totale à leurs bornes, en V ?', label: 'U', unit: 'V', ans: 8, hint: 'R totale = 320 Ω ; I = 0,025 A.' },
  summary: [
    { text: 'J’applique U = R × I.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je convertis les mA en A.', from: ['p1', 'c2'] },
    { text: 'Je convertis les kΩ en Ω.', from: ['p2', 'c3', 'c4'] },
    { text: 'Je sais quel appareil mesure U.', from: ['blanks', 'c0'] } ],
};
