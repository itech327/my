/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'SVT · 3e année collège · La respiration chez l’homme',
    tache: 1, total: 3, app: 'svt',
    title: 'L’air que je respire',
    titleAr: 'الهواء الذي أتنفسه',
    objective: 'Calculer le débit ventilatoire et estimer le dioxygène retenu par les poumons.',
    objectiveAr: 'حساب الصبيب التنفسي وتقدير ثنائي الأكسجين الذي تحتجزه الرئتان.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs moyennes arrondies pour un adolescent.'
  },
  misconceptions: {
    addFV: { fr: 'Le débit est un PRODUIT : débit = fréquence × volume courant.', ar: 'الصبيب جداء: الصبيب = التردد × الحجم الجاري.' },
    mL: { fr: '1 L = 1 000 mL : 500 mL = 0,5 L.', ar: '1 L = 1 000 mL: 500 mL = 0,5 L.' },
    minute: { fr: 'Le débit est par minute : pour une heure, on multiplie par 60.', ar: 'الصبيب في الدقيقة: لساعة نضرب في 60.' },
    tout: { fr: 'Les poumons ne retiennent pas tout le dioxygène : environ 21 % − 16 % = 5 % de l’air respiré.', ar: 'الرئتان لا تحتجزان كل ثنائي الأكسجين: حوالي 21 % − 16 % = 5 % من الهواء المتنفَّس.' },
    expire: { fr: 'L’air expiré contient encore du dioxygène (environ 16 %) et plus de dioxyde de carbone (environ 4 %).', ar: 'الهواء الزفيري ما زال يحتوي على ثنائي الأكسجين (حوالي 16 %) وعلى ثنائي أكسيد الكربون أكثر (حوالي 4 %).' },
    effort: { fr: 'Pendant un effort, la fréquence et le volume augmentent : les muscles demandent plus de dioxygène.', ar: 'أثناء الجهد يرتفع التردد والحجم: العضلات تحتاج ثنائي أكسجين أكثر.' },
  },
  keywords: [
    { fr: 'Inspiration', ar: 'الشهيق', def: 'L’air entre dans les poumons.', ex: '' },
    { fr: 'Expiration', ar: 'الزفير', def: 'L’air sort des poumons.', ex: '' },
    { fr: 'Fréquence respiratoire', ar: 'التردد التنفسي', def: 'Nombre de cycles par minute.', ex: 'au repos : environ 15 / min' },
    { fr: 'Volume courant', ar: 'الحجم الجاري', def: 'Air entré à chaque inspiration.', ex: 'au repos : environ 0,5 L' },
    { fr: 'Débit ventilatoire', ar: 'الصبيب التنفسي', def: 'Air respiré par minute = fréquence × volume courant.', ex: '15 × 0,5 = 7,5 L/min' },
    { fr: 'Échanges gazeux', ar: 'التبادلات الغازية', def: 'Le sang prend du dioxygène et rejette du dioxyde de carbone.', ex: 'O₂ : 21 % → 16 %' },
  ],
  prepare: [
    { q: '15 × 0,5 = ?', ar: '15 × 0,5 = ؟', options: [['7,5', ''], ['15,5', 'addFV']] },
    { q: '500 mL = ? L', ar: '500 mL = ؟ L', options: [['0,5 L', ''], ['5 L', 'mL']] },
    { q: 'L’air expiré contient-il encore du dioxygène ?', ar: 'هل ما زال الهواء الزفيري يحتوي على ثنائي الأكسجين؟', options: [['oui, environ 16 %', ''], ['non, plus du tout', 'expire']] },
  ],
  target: {
    task: 'Calculer le volume d’air respiré et le dioxygène retenu.',
    ar: 'حساب حجم الهواء المتنفَّس وثنائي الأكسجين المحتجز.',
    criteria: ['J’écris le volume courant en litres.', 'Débit = fréquence × volume courant.', 'Dioxygène retenu ≈ 5 % de l’air respiré.'],
    method: ['Convertir les mL en L.', 'Multiplier fréquence × volume courant.', 'Multiplier par la durée en minutes.', 'Prendre 5 % pour le dioxygène retenu.'],
  },
  retiens: [
    { title: 'Le débit ventilatoire', ar: 'الصبيب التنفسي', lines: ['Au repos : environ 15 cycles par minute et 0,5 L par cycle.', 'Débit = 15 × 0,5 = 7,5 L par minute.', 'Pendant un effort, la fréquence et le volume augmentent.'],
      check: { q: '20 cycles/min, 0,6 L par cycle. Débit = ?', ar: '20 دورة في الدقيقة و0,6 L لكل دورة. الصبيب = ؟', options: [['12 L/min', ''], ['20,6 L/min', 'addFV']] } },
    { title: 'Le dioxygène retenu', ar: 'ثنائي الأكسجين المحتجز', lines: ['Air inspiré : 21 % de dioxygène. Air expiré : environ 16 %.', 'Les poumons retiennent environ 21 − 16 = 5 % de l’air respiré.', '100 L d’air respiré : environ 5 L de dioxygène retenu.'],
      check: { q: '200 L d’air respiré. Dioxygène retenu ≈ ?', ar: '200 L من الهواء المتنفَّس. ثنائي الأكسجين المحتجز ≈ ؟', options: [['10 L', ''], ['42 L', 'tout']] },
      blanks: [
        { text: 'Débit = fréquence {0} volume courant.', answers: [0], code: 'addFV' },
        { text: '1 L = {0} mL.', answers: [2], code: 'mL' },
        { text: 'Le dioxygène retenu vaut environ {0} % de l’air respiré.', answers: [4], code: 'tout' },
      ],
      bank: ['×', '+', '1 000', '100', '5', '21'] },
  ],
  example: {
    intro: 'Pendant un match de football, Yassine respire 40 fois par minute, 2 L d’air à chaque fois. Le match dure 90 min. Calculer :', expr: 'l’air respiré, puis le dioxygène retenu',
    methods: [
      { name: 'Débit, volume, dioxygène', ar: 'الصبيب، الحجم، ثنائي الأكسجين', steps: [
        { predict: { q: 'Débit ?', options: [['80 L/min', ''], ['42 L/min', 'addFV']] }, op: '40 × 2', lines: ['Débit = 40 × 2 = 80 L/min'], why: 'Au repos, c’était environ 7,5 L/min.' },
        { predict: { q: 'Air respiré en 90 min ?', options: [['7 200 L', ''], ['80 L', 'minute']] }, op: '× 90', lines: ['V = 80 × 90 = 7 200 L'], why: '' },
        { predict: { q: 'Dioxygène retenu ?', options: [['environ 360 L', ''], ['environ 1 512 L', 'tout']] }, op: '× 5 %', lines: ['O₂ retenu ≈ 7 200 × 5 ÷ 100 = 360 L'], why: '' },
        { lines: ['Environ 360 L de dioxygène pendant le match.'], why: 'Les muscles en ont besoin pour produire leur énergie.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'L’air expiré ne contient plus de dioxygène.', ar: 'الهواء الزفيري لم يعد يحتوي على ثنائي الأكسجين.', truth: false, code: 'expire', why: 'Il en contient encore environ 16 %.' },
    { claim: 'Au repos, 15 cycles de 500 mL font 7,5 L par minute.', ar: 'في الراحة، 15 دورة من 500 mL تعطي 7,5 L في الدقيقة.', truth: true, code: 'mL', why: '500 mL = 0,5 L et 15 × 0,5 = 7,5.' },
    { claim: 'Pendant un effort, on respire moins souvent pour économiser l’air.', ar: 'أثناء الجهد نتنفس أقل لنقتصد في الهواء.', truth: false, code: 'effort', why: 'La fréquence et le volume augmentent pour apporter plus de dioxygène aux muscles.' },
  ],
  ensemble: {
    intro: 'Au repos, Salma fait 16 cycles par minute, 500 mL par cycle.', expr: 'f = 16 / min ; V = 500 mL',
    steps: [
      { type: 'num', q: 'A. V = … L', ans: 0.5, traps: [[5, 'mL'], [0.05, 'mL']], hint: '500 ÷ 1 000.' },
      { type: 'num', q: 'B. Débit = … L/min', ans: 8, traps: [[16.5, 'addFV'], [8000, 'mL']], hint: '16 × 0,5.' },
      { type: 'num', q: 'C. Air respiré en 1 h = … L', ans: 480, traps: [[8, 'minute'], [68, 'addFV']], hint: '8 × 60.' },
      { type: 'num', q: 'D. Dioxygène retenu en 1 h ≈ … L', ans: 24, traps: [[100.8, 'tout'], [76.8, 'tout']], hint: '480 × 5 ÷ 100.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle situation',
    levels: [
      { label: 'Niveau 1 · Débit', make(R) { const f = R.int(12, 20), V = R.pick([0.4, 0.5, 0.6]);
        return numQ({ text: `${f} cycles par minute, ${N(V)} L par cycle. Calcule le débit ventilatoire.`, label: 'Débit', unit: 'L/min', ans: r2(f * V), traps: [[r2(f + V), 'addFV']], hint: `${f} × ${N(V)}.` }); } },
      { label: 'Niveau 2 · En mL, sur une durée', make(R) { const f = R.int(12, 20), v = R.pick([400, 500, 600]), m = R.pick([5, 10, 30, 60]);
        return numQ({ text: `${f} cycles par minute, ${v} mL par cycle. Quel volume d’air, en litres, est respiré en ${m} min ?`, label: 'V', unit: 'L', ans: r2(f * v / 1000 * m), traps: [[f * v * m, 'mL'], [r2(f * v / 100 * m), 'mL'], [r2(f * v / 1000), 'minute']], hint: `${v} mL = ${N(v / 1000)} L, puis ${f} × ${N(v / 1000)} × ${m}.` }); } },
      { label: 'Niveau 3 · Dioxygène retenu', make(R) { const V = R.pick([60, 100, 120, 240, 300, 450, 600, 900, 1500]);
        return numQ({ text: `Tu respires ${SP(V)} L d’air. Environ combien de litres de dioxygène tes poumons retiennent-ils ?`, label: 'O₂', unit: 'L', ans: r2(V * 0.05), traps: [[r2(V * 0.21), 'tout'], [r2(V * 0.16), 'tout']], hint: `5 % de ${SP(V)} : ${SP(V)} × 5 ÷ 100.` }); } },
    ],
  },
  life: {
    q: 'Une classe de 30 élèves, fenêtres fermées. Chacun respire 7,5 L d’air par minute. Quel volume d’air, en litres, la classe respire-t-elle pendant une heure de cours ?',
    ar: 'قسم من 30 تلميذا، النوافذ مغلقة. كل واحد يتنفس 7,5 L في الدقيقة. ما حجم الهواء باللتر الذي يتنفسه القسم خلال ساعة درس؟',
    label: 'V', unit: 'L', ans: 13500, traps: [[225, 'minute'], [450, 'minute']],
    hint: '30 × 7,5 × 60. Voilà pourquoi on aère la classe.',
  },
  check: [
    { type: 'mcq', q: 'Pendant une course, ta fréquence respiratoire…', ar: 'أثناء الجري، ترددك التنفسي…', options: [['augmente', ''], ['diminue', 'effort']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel gaz l’air expiré contient-il en plus grande proportion que l’air inspiré ?', ar: 'أي غاز يوجد في الهواء الزفيري بنسبة أكبر من الهواء الشهيقي؟', options: [['le dioxyde de carbone', ''], ['le dioxygène', 'expire']] },
  ],
  pass: 4,
  challenge: { text: 'Au repos, tu respires 7,5 L d’air par minute. Combien de litres d’air respires-tu en une journée de 24 h ?', label: 'V', unit: 'L', ans: 10800,
    hint: '7,5 × 60 × 24.' },
  summary: [
    { text: 'Je calcule un débit ventilatoire.', from: ['p0', 'ret0'] },
    { text: 'Je convertis les mL en L et je passe à une durée.', from: ['p1', 'c2'] },
    { text: 'J’estime le dioxygène retenu.', from: ['p2', 'c3'] },
    { text: 'Je sais ce que contient l’air expiré.', from: ['c0', 'c4', 'blanks'] },
  ],
};
/* TASK:END */
