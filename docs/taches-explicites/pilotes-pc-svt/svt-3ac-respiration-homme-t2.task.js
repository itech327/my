/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'SVT · 3e année collège · La respiration chez l’homme',
    tache: 2, total: 3, app: 'svt',
    title: 'Les échanges gazeux dans les poumons',
    titleAr: 'التبادلات الغازية في الرئتين',
    objective: 'Comparer l’air inspiré et l’air expiré, et calculer les volumes de gaz échangés.',
    objectiveAr: 'مقارنة الهواء الشهيقي والهواء الزفيري، وحساب أحجام الغازات المتبادلة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Pourcentages moyens arrondis.'
  },
  misconceptions: {
    pourcent: { fr: 'x % de V = V × x ÷ 100.', ar: 'x % من V = V × x ÷ 100.' },
    tout: { fr: 'Les poumons retiennent environ 21 % − 16 % = 5 % de l’air, pas tout le dioxygène.', ar: 'الرئتان تحتجزان حوالي 21 % − 16 % = 5 % من الهواء، وليس كل ثنائي الأكسجين.' },
    co2: { fr: 'L’air expiré contient environ 4 % de dioxyde de carbone, contre 0,03 % dans l’air inspiré.', ar: 'الهواء الزفيري يحتوي على حوالي 4 % من ثنائي أكسيد الكربون، مقابل 0,03 % في الهواء الشهيقي.' },
    azote: { fr: 'Le diazote (environ 78 %) entre et ressort sans être utilisé.', ar: 'ثنائي الآزوت (حوالي 78 %) يدخل ويخرج دون أن يُستعمل.' },
    sens: { fr: 'Dans l’alvéole, le dioxygène passe de l’air vers le sang ; le dioxyde de carbone, du sang vers l’air.', ar: 'في الحويصلة يمر ثنائي الأكسجين من الهواء إلى الدم، وثنائي أكسيد الكربون من الدم إلى الهواء.' },
    minute: { fr: 'Un débit est par minute : on multiplie par le nombre de minutes.', ar: 'الصبيب في الدقيقة: نضرب في عدد الدقائق.' },
  },
  keywords: [
    { fr: 'Alvéole pulmonaire', ar: 'الحويصلة الرئوية', def: 'Minuscule sac d’air entouré de capillaires sanguins.', ex: '' },
    { fr: 'Dioxygène (O₂)', ar: 'ثنائي الأكسجين', def: '21 % de l’air inspiré, environ 16 % de l’air expiré.', ex: '' },
    { fr: 'Dioxyde de carbone (CO₂)', ar: 'ثنائي أكسيد الكربون', def: '0,03 % de l’air inspiré, environ 4 % de l’air expiré.', ex: '' },
    { fr: 'Diazote (N₂)', ar: 'ثنائي الآزوت', def: 'Environ 78 % de l’air ; il n’est pas utilisé.', ex: '' },
    { fr: 'Eau de chaux', ar: 'ماء الجير', def: 'Elle se trouble en présence de dioxyde de carbone.', ex: '' },
    { fr: 'Échanges gazeux', ar: 'التبادلات الغازية', def: 'O₂ vers le sang, CO₂ vers l’air.', ex: '' },
  ],
  prepare: [
    { q: '21 % de 100 L = ?', ar: '21 % من 100 L = ؟', options: [['21 L', ''], ['2 100 L', 'pourcent']] },
    { q: '4 % de 200 L = ?', ar: '4 % من 200 L = ؟', options: [['8 L', ''], ['800 L', 'pourcent']] },
    { q: 'Le diazote de l’air…', ar: 'ثنائي الآزوت في الهواء…', options: [['ressort sans être utilisé', ''], ['est retenu par le sang', 'azote']] },
  ],
  target: {
    task: 'Calculer le dioxygène retenu et le dioxyde de carbone rejeté par les poumons.',
    ar: 'حساب ثنائي الأكسجين المحتجز وثنائي أكسيد الكربون المطروح من طرف الرئتين.',
    criteria: ['x % de V = V × x ÷ 100.', 'O₂ retenu ≈ 5 % de l’air respiré.', 'CO₂ rejeté ≈ 4 % de l’air expiré.'],
    method: ['Lire le volume d’air.', 'Choisir le bon pourcentage.', 'Calculer V × x ÷ 100.', 'Dire dans quel sens passe chaque gaz.'],
  },
  retiens: [
    { title: 'Air inspiré, air expiré', ar: 'الهواء الشهيقي والزفيري', lines: ['O₂ : 21 % → environ 16 %.', 'CO₂ : 0,03 % → environ 4 %.', 'N₂ : environ 78 % → environ 78 %.'],
      check: { q: 'Quel gaz ne change pas ?', ar: 'أي غاز لا يتغير؟', options: [['le diazote', ''], ['le dioxygène', 'azote']] } },
    { title: 'Calculer un volume de gaz', ar: 'حساب حجم غاز', lines: ['500 L d’air respiré : O₂ retenu ≈ 500 × 5 ÷ 100 = 25 L.', 'CO₂ rejeté ≈ 500 × 4 ÷ 100 = 20 L.', 'Dans l’alvéole : O₂ de l’air vers le sang, CO₂ du sang vers l’air.'],
      check: { q: '300 L d’air expiré. CO₂ ≈ ?', ar: '300 L من الهواء الزفيري. ثنائي أكسيد الكربون ≈ ؟', options: [['12 L', ''], ['1 200 L', 'pourcent']] },
      blanks: [
        { text: 'x % de V = V × x ÷ {0}.', answers: [0], code: 'pourcent' },
        { text: 'Dans l’alvéole, le dioxygène passe de l’air vers {0}.', answers: [2], code: 'sens' },
        { text: 'Le CO₂ trouble {0}.', answers: [4], code: 'co2' },
      ],
      bank: ['100', '10', 'le sang', 'l’air', 'l’eau de chaux', 'le diazote'] },
  ],
  example: {
    intro: 'Au repos, Salma respire 480 L d’air en une heure. Calculer :', expr: 'le dioxygène retenu et le dioxyde de carbone rejeté',
    methods: [
      { name: 'Deux pourcentages', ar: 'نسبتان مئويتان', steps: [
        { predict: { q: 'O₂ retenu ?', options: [['24 L', ''], ['100,8 L', 'tout']] }, op: '× 5 ÷ 100', lines: ['O₂ : 480 × 5 ÷ 100 = 24 L'], why: '5 % = 21 % − 16 %.' },
        { predict: { q: 'CO₂ rejeté ?', options: [['environ 19 L', ''], ['0,14 L', 'co2']] }, op: '× 4 ÷ 100', lines: ['CO₂ : 480 × 4 ÷ 100 ≈ 19 L'], why: '' },
        { lines: ['Le sang prend environ 24 L de dioxygène et rend environ 19 L de dioxyde de carbone en une heure.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le diazote de l’air est utilisé par nos cellules.', ar: 'ثنائي الآزوت في الهواء تستعمله خلايانا.', truth: false, code: 'azote', why: 'Il ressort en même quantité.' },
    { claim: 'L’eau de chaux se trouble davantage avec l’air expiré.', ar: 'ماء الجير يتعكر أكثر مع الهواء الزفيري.', truth: true, code: 'co2', why: 'Il contient environ 4 % de CO₂ contre 0,03 %.' },
    { claim: 'Dans l’alvéole, le dioxygène passe du sang vers l’air.', ar: 'في الحويصلة يمر ثنائي الأكسجين من الدم إلى الهواء.', truth: false, code: 'sens', why: 'C’est l’inverse : de l’air vers le sang.' },
  ],
  ensemble: {
    intro: 'On respire 1 000 L d’air.', expr: 'V = 1 000 L',
    steps: [
      { type: 'num', q: 'A. O₂ dans l’air inspiré = … L', ans: 210, traps: [[21, 'pourcent'], [21000, 'pourcent']], hint: '1 000 × 21 ÷ 100.' },
      { type: 'num', q: 'B. O₂ dans l’air expiré = … L', ans: 160, traps: [[16, 'pourcent']], hint: '1 000 × 16 ÷ 100.' },
      { type: 'num', q: 'C. O₂ retenu = … L', ans: 50, traps: [[210, 'tout'], [370, 'tout']], hint: '210 − 160.' },
      { type: 'num', q: 'D. CO₂ rejeté ≈ … L', ans: 40, traps: [[0.3, 'co2'], [4, 'pourcent']], hint: '1 000 × 4 ÷ 100.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle situation',
    levels: [
      { label: 'Niveau 1 · Un gaz dans l’air', make(R) { const V = R.pick([50, 100, 200, 300, 400, 500, 1000]), [g, p] = R.pick([['dioxygène', 21], ['diazote', 78]]);
        return numQ({ text: `L’air inspiré contient ${p} % de ${g}. Combien de litres de ${g} dans ${SP(V)} L d’air ?`, label: g === 'diazote' ? 'N₂' : 'O₂', unit: 'L', ans: r2(V * p / 100), traps: [[V * p, 'pourcent'], [r2(V * p / 10), 'pourcent']], hint: `${SP(V)} × ${p} ÷ 100.` }); } },
      { label: 'Niveau 2 · CO₂ rejeté', make(R) { const V = R.pick([50, 100, 150, 200, 300, 500, 1000, 1500]);
        return numQ({ text: `Tu expires ${SP(V)} L d’air. L’air expiré contient environ 4 % de dioxyde de carbone. Combien de litres de CO₂ rejettes-tu ?`, label: 'CO₂', unit: 'L', ans: r2(V * 4 / 100), traps: [[V * 4, 'pourcent'], [r2(V * 0.03 / 100), 'co2']], hint: `${SP(V)} × 4 ÷ 100.` }); } },
      { label: 'Niveau 3 · Sur une durée', make(R) { const D = R.pick([6, 7.5, 8, 10, 12]), m = R.pick([10, 20, 30, 60]);
        return numQ({ text: `Ton débit ventilatoire est de ${N(D)} L/min. Environ combien de litres de CO₂ rejettes-tu en ${m} min (4 % de l’air expiré) ?`, label: 'CO₂', unit: 'L', ans: r2(D * m * 4 / 100), traps: [[r2(D * m), 'pourcent'], [r2(D * 4 / 100), 'minute']], hint: `${N(D)} × ${m} L d’air, puis × 4 ÷ 100.` }); } },
    ],
  },
  life: {
    q: 'Dans un bus fermé, 40 voyageurs expirent chacun 8 L d’air par minute. Environ combien de litres de CO₂ rejettent-ils en 30 min de trajet ?',
    ar: 'في حافلة مغلقة، يطرح 40 راكبا كل واحد 8 L من الهواء في الدقيقة. كم لترا تقريبا من ثنائي أكسيد الكربون يطرحون خلال 30 دقيقة؟',
    label: 'CO₂', unit: 'L', ans: 384, traps: [[9600, 'pourcent'], [12.8, 'minute']],
    hint: '40 × 8 × 30 L d’air, puis 4 %. Voilà pourquoi on ouvre les fenêtres.',
  },
  check: [
    { type: 'mcq', q: 'Quel test met en évidence le dioxyde de carbone ?', ar: 'أي اختبار يكشف ثنائي أكسيد الكربون؟', options: [['l’eau de chaux qui se trouble', ''], ['l’air qui sent plus fort', 'co2']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans l’alvéole, le CO₂ passe…', ar: 'في الحويصلة يمر ثنائي أكسيد الكربون…', options: [['du sang vers l’air', ''], ['de l’air vers le sang', 'sens']] },
  ],
  pass: 4,
  challenge: { text: 'En une journée au repos, tu respires environ 10 800 L d’air. Environ combien de litres de CO₂ rejettes-tu (4 %) ?', label: 'CO₂', unit: 'L', ans: 432,
    hint: '10 800 × 4 ÷ 100.' },
  summary: [
    { text: 'Je calcule un volume de gaz dans l’air.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le CO₂ rejeté.', from: ['p1', 'c2'] },
    { text: 'Je calcule sur une durée.', from: ['p2', 'c3'] },
    { text: 'Je connais le sens des échanges.', from: ['c0', 'c4', 'blanks'] },
  ],
};
/* TASK:END */
