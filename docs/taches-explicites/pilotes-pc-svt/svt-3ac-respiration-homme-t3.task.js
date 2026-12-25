/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'SVT · 3e année collège · La respiration chez l’homme',
    tache: 3, total: 3, app: 'svt',
    title: 'Le sang livre le dioxygène aux organes',
    titleAr: 'الدم يوصل ثنائي الأكسجين إلى الأعضاء',
    objective: 'Calculer le débit cardiaque et le dioxygène que le sang laisse aux organes.',
    objectiveAr: 'حساب الصبيب القلبي وثنائي الأكسجين الذي يتركه الدم للأعضاء.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs moyennes arrondies.'
  },
  misconceptions: {
    addFC: { fr: 'Le débit cardiaque est un PRODUIT : fréquence cardiaque × volume par battement.', ar: 'الصبيب القلبي جداء: التردد القلبي × الحجم في كل نبضة.' },
    mLL: { fr: '1 L = 1 000 mL = 10 × 100 mL.', ar: '1 L = 1 000 mL = 10 × 100 mL.' },
    diff: { fr: 'Le dioxygène laissé aux organes = sang artériel − sang veineux.', ar: 'ثنائي الأكسجين المتروك للأعضاء = الدم الشرياني − الدم الوريدي.' },
    veine: { fr: 'Le sang veineux contient encore du dioxygène, mais moins, et plus de CO₂.', ar: 'الدم الوريدي ما زال يحتوي على ثنائي الأكسجين لكن أقل، وعلى ثنائي أكسيد الكربون أكثر.' },
    energie: { fr: 'Les cellules utilisent le dioxygène pour libérer l’énergie des nutriments : c’est la respiration cellulaire.', ar: 'تستعمل الخلايا ثنائي الأكسجين لتحرير طاقة المغذيات: إنه التنفس الخلوي.' },
    effort: { fr: 'Pendant un effort, le cœur bat plus vite et les muscles prennent plus de dioxygène.', ar: 'أثناء الجهد يدق القلب أسرع وتأخذ العضلات ثنائي أكسجين أكثر.' },
    minute: { fr: 'Un débit est par minute : pour une heure, on multiplie par 60.', ar: 'الصبيب في الدقيقة: لساعة نضرب في 60.' },
  },
  keywords: [
    { fr: 'Sang artériel', ar: 'الدم الشرياني', def: 'Il part vers les organes, riche en O₂.', ex: '20 mL d’O₂ pour 100 mL' },
    { fr: 'Sang veineux', ar: 'الدم الوريدي', def: 'Il revient des organes, plus pauvre en O₂, plus riche en CO₂.', ex: '15 mL d’O₂ pour 100 mL' },
    { fr: 'Fréquence cardiaque', ar: 'التردد القلبي', def: 'Battements par minute.', ex: 'au repos : environ 70' },
    { fr: 'Débit cardiaque', ar: 'الصبيب القلبي', def: 'Sang envoyé par minute = fréquence × volume par battement.', ex: '70 × 70 mL ≈ 5 L/min' },
    { fr: 'Capillaire', ar: 'الشعيرة الدموية', def: 'Vaisseau très fin où se font les échanges avec les cellules.', ex: '' },
    { fr: 'Respiration cellulaire', ar: 'التنفس الخلوي', def: 'Nutriments + O₂ → CO₂ + eau + énergie.', ex: '' },
  ],
  prepare: [
    { q: '70 × 70 = ?', ar: '70 × 70 = ؟', options: [['4 900', ''], ['140', 'addFC']] },
    { q: '5 L = ? × 100 mL', ar: '5 L = ؟ × 100 mL', options: [['50', ''], ['5', 'mLL']] },
    { q: '20 − 15 = ?', ar: '20 − 15 = ؟', options: [['5', ''], ['35', 'diff']] },
  ],
  target: {
    task: 'Calculer le dioxygène que le sang laisse aux organes en une minute.',
    ar: 'حساب ثنائي الأكسجين الذي يتركه الدم للأعضاء في دقيقة.',
    criteria: ['Débit cardiaque = fréquence × volume par battement.', 'O₂ laissé pour 100 mL = artériel − veineux.', 'Je compte combien de fois 100 mL il y a dans le débit.'],
    method: ['Calculer le débit en L/min.', 'Faire la différence artériel − veineux.', 'Convertir les L en paquets de 100 mL.', 'Multiplier.'],
  },
  retiens: [
    { title: 'Le débit cardiaque', ar: 'الصبيب القلبي', lines: ['Au repos : environ 70 battements par minute, 70 mL par battement.', 'Débit = 70 × 70 = 4 900 mL ≈ 5 L par minute.', 'Pendant un effort, il peut dépasser 15 L par minute.'],
      check: { q: '80 battements/min, 60 mL par battement. Débit ?', ar: '80 نبضة في الدقيقة و60 mL لكل نبضة. الصبيب؟', options: [['4,8 L/min', ''], ['140 mL/min', 'addFC']] } },
    { title: 'Ce que le sang laisse', ar: 'ما يتركه الدم', lines: ['100 mL de sang artériel : 20 mL d’O₂. Veineux : 15 mL.', 'Laissé aux organes : 20 − 15 = 5 mL pour 100 mL.', '5 L = 50 × 100 mL : 5 × 50 = 250 mL d’O₂ par minute.'],
      check: { q: 'Artériel 20 mL, veineux 12 mL. Laissé pour 100 mL ?', ar: 'شرياني 20 mL ووريدي 12 mL. المتروك لكل 100 mL؟', options: [['8 mL', ''], ['20 mL', 'diff']] },
      blanks: [
        { text: 'Débit cardiaque = fréquence {0} volume par battement.', answers: [0], code: 'addFC' },
        { text: '1 L = {0} × 100 mL.', answers: [2], code: 'mLL' },
        { text: 'Les cellules utilisent l’O₂ pour libérer de l’{0}.', answers: [4], code: 'energie' },
      ],
      bank: ['×', '+', '10', '100', 'énergie', 'azote'] },
  ],
  example: {
    intro: 'Au repos, le cœur de Yassine envoie 5 L de sang par minute. 100 mL de sang artériel portent 20 mL de dioxygène ; 100 mL de sang veineux, 15 mL. Calculer :', expr: 'le dioxygène laissé aux organes en une minute',
    methods: [
      { name: 'Différence, paquets, produit', ar: 'الفرق، الحصص، الجداء', steps: [
        { predict: { q: 'Laissé pour 100 mL ?', options: [['5 mL', ''], ['20 mL', 'diff']] }, op: '20 − 15', lines: ['5 mL d’O₂ pour 100 mL de sang'], why: '' },
        { predict: { q: '5 L = combien de fois 100 mL ?', options: [['50', ''], ['5', 'mLL']] }, op: '5 000 ÷ 100', lines: ['5 L = 5 000 mL = 50 × 100 mL'], why: '' },
        { op: '× 50', lines: ['O₂ laissé = 5 × 50 = 250 mL par minute'], why: 'Les cellules l’utilisent pour libérer l’énergie des nutriments.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le sang veineux ne contient plus de dioxygène.', ar: 'الدم الوريدي لم يعد يحتوي على ثنائي الأكسجين.', truth: false, code: 'veine', why: 'Au repos, il en garde environ 15 mL pour 100 mL.' },
    { claim: 'Le sang veineux contient plus de CO₂ que le sang artériel.', ar: 'الدم الوريدي يحتوي على ثنائي أكسيد الكربون أكثر من الدم الشرياني.', truth: true, code: 'veine', why: 'Les organes y rejettent leur CO₂.' },
    { claim: 'Pendant un effort, le cœur ralentit pour économiser le sang.', ar: 'أثناء الجهد يتباطأ القلب ليقتصد في الدم.', truth: false, code: 'effort', why: 'Il accélère : les muscles demandent plus d’O₂.' },
  ],
  ensemble: {
    intro: 'Pendant une course, le cœur de Salma envoie 15 L de sang par minute. Artériel : 20 mL d’O₂ pour 100 mL ; veineux : 10 mL.', expr: 'débit = 15 L/min',
    steps: [
      { type: 'num', q: 'A. Laissé pour 100 mL = … mL', ans: 10, traps: [[20, 'diff'], [30, 'diff']], hint: '20 − 10.' },
      { type: 'num', q: 'B. 15 L = … × 100 mL', ans: 150, traps: [[15, 'mLL'], [1500, 'mLL']], hint: '15 000 ÷ 100.' },
      { type: 'num', q: 'C. O₂ laissé par minute = … mL', ans: 1500, traps: [[3000, 'diff'], [150, 'mLL']], hint: '10 × 150.' },
      { type: 'mcq', q: 'D. Au repos, c’était 250 mL/min. Pendant la course, c’est…', options: [['6 fois plus', ''], ['moins', 'effort']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle situation',
    levels: [
      { label: 'Niveau 1 · Débit cardiaque', make(R) { const f = R.int(60, 90), v = R.pick([60, 70, 80]);
        return numQ({ text: `Le cœur bat ${f} fois par minute et envoie ${v} mL à chaque battement. Calcule le débit cardiaque en L/min.`, label: 'Débit', unit: 'L/min', ans: r2(f * v / 1000), traps: [[f * v, 'mLL'], [r2((f + v) / 1000), 'addFC'], [f + v, 'addFC']], hint: `${f} × ${v} mL, puis ÷ 1 000.` }); } },
      { label: 'Niveau 2 · Dans un volume de sang', make(R) { const a = 20, b = R.pick([12, 14, 15, 16]), V = R.pick([1, 2, 3, 5]);
        return numQ({ text: `Pour 100 mL de sang : ${a} mL d’O₂ dans l’artère, ${b} mL dans la veine. Combien de mL d’O₂ laissent ${V} L de sang ?`, label: 'O₂', unit: 'mL', ans: (a - b) * V * 10, traps: [[a * V * 10, 'diff'], [(a - b) * V, 'mLL']], hint: `${a} − ${b}, puis × ${V * 10}.` }); } },
      { label: 'Niveau 3 · En une minute', make(R) { const D = R.pick([5, 6, 10, 15, 20]), b = R.pick([15, 10, 5]);
        return numQ({ text: `Le cœur envoie ${D} L de sang par minute. Artériel : 20 mL d’O₂ pour 100 mL ; veineux : ${b} mL. Combien de mL d’O₂ sont laissés aux organes en une minute ?`, label: 'O₂', unit: 'mL', ans: (20 - b) * D * 10, traps: [[20 * D * 10, 'diff'], [(20 - b) * D, 'mLL']], hint: `${D} L = ${D * 10} × 100 mL.` }); } },
    ],
  },
  life: {
    q: 'Ton cœur bat environ 70 fois par minute et envoie 70 mL de sang à chaque battement. Combien de litres de sang pompe-t-il en une heure ?',
    ar: 'يدق قلبك حوالي 70 مرة في الدقيقة ويرسل 70 mL من الدم في كل نبضة. كم لترا من الدم يضخ في ساعة؟',
    label: 'V', unit: 'L', ans: 294, traps: [[294000, 'mLL'], [4.9, 'minute']],
    hint: '70 × 70 mL par minute, × 60, puis ÷ 1 000.',
  },
  check: [
    { type: 'mcq', q: 'Le sang qui part du cœur vers les organes est…', ar: 'الدم الذي يخرج من القلب نحو الأعضاء…', options: [['riche en dioxygène', ''], ['pauvre en dioxygène', 'veine']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Les organes utilisent le dioxygène pour…', ar: 'تستعمل الأعضاء ثنائي الأكسجين من أجل…', options: [['libérer l’énergie des nutriments', ''], ['fabriquer du dioxygène', 'energie']] },
  ],
  pass: 4,
  challenge: { text: 'Pendant 1 h de football, le cœur envoie 15 L de sang par minute. Combien de litres de sang en tout ?', label: 'V', unit: 'L', ans: 900,
    hint: '15 × 60.' },
  summary: [
    { text: 'Je calcule un débit cardiaque.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le dioxygène laissé par un volume de sang.', from: ['p1', 'c2'] },
    { text: 'Je calcule l’O₂ laissé en une minute.', from: ['p2', 'c3'] },
    { text: 'Je sais à quoi sert le dioxygène.', from: ['c0', 'c4', 'blanks'] },
  ],
};
/* TASK:END */
