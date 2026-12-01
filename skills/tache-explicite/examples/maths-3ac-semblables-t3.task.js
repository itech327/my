/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Triangles isométriques et semblables',
    tache: 3, total: 3,
    title: 'Périmètres et aires de triangles semblables',
    titleAr: 'محيطات ومساحات المثلثات المتشابهة',
    objective: 'Si le rapport des longueurs est k, les périmètres sont multipliés par k et les aires par k².',
    objectiveAr: 'إذا كانت نسبة الأطوال k فالمحيطات تضرب في k والمساحات في k².',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    carre: { fr: 'Les AIRES sont multipliées par k², pas par k.', ar: 'المساحات تضرب في k² وليس في k.' },
    perim: { fr: 'Le PÉRIMÈTRE est une longueur : multiplié par k (pas k²).', ar: 'المحيط طول: يضرب في k (وليس k²).' },
    double: { fr: 'k² = k × k, pas 2 × k.', ar: 'k² = k × k وليس 2 × k.' },
    inverse: { fr: 'Pour revenir au premier triangle, on divise par k (ou k²).', ar: 'للرجوع إلى المثلث الأول نقسم على k (أو k²).' },
  },
  keywords: [
    { fr: 'Rapport k', ar: 'النسبة k', def: 'Des longueurs.', ex: '' },
    { fr: 'Périmètre', ar: 'المحيط', def: '× k.', ex: '' },
    { fr: 'Aire', ar: 'المساحة', def: '× k².', ex: 'k = 3 : × 9' },
    { fr: 'k²', ar: 'k²', def: 'k × k.', ex: '' },
    { fr: 'Agrandissement', ar: 'تكبير', def: 'k > 1.', ex: '' },
    { fr: 'Réduction', ar: 'تصغير', def: 'k < 1.', ex: '' },
  ],
  prepare: [
    { q: '3² = ?', ar: '3² = ؟', options: [['9', ''], ['6', 'double']] },
    { q: '0,5² = ?', ar: '0,5² = ؟', options: [['0,25', ''], ['1', 'double']] },
    { q: 'k = 2 : une aire de 10 devient…', ar: 'k = 2: مساحة 10 تصبح…', options: [['40', ''], ['20', 'carre']] },
  ],
  target: {
    task: 'Calculer le périmètre ou l’aire d’un triangle semblable.',
    ar: 'حساب محيط أو مساحة مثلث مشابه.',
    criteria: ['Je trouve k (rapport des longueurs).', 'Périmètre × k.', 'Aire × k².'],
    method: ['k = côté ÷ côté homologue.', 'P′ = k × P.', 'A′ = k² × A.', 'Vérifier : agrandissement ou réduction.'],
  },
  retiens: [
    { title: 'Périmètre et aire', ar: 'المحيط والمساحة', lines: ['k = 3, P = 12 cm, A = 6 cm².', 'P′ = 36 cm.', 'A′ = 9 × 6 = 54 cm².'],
      check: { q: 'k = 2, aire 15 cm². Nouvelle aire ?', ar: 'k = 2 والمساحة 15 cm². المساحة الجديدة؟', options: [['60 cm²', ''], ['30 cm²', 'carre']] } },
    { title: 'Réduction', ar: 'التصغير', lines: ['k = 0,5 : longueurs ÷ 2.', 'Aires × 0,25 : ÷ 4.', 'A = 48 → A′ = 12.'],
      check: { q: 'k = 0,5, périmètre 30. Nouveau périmètre ?', ar: 'k = 0,5 والمحيط 30. المحيط الجديد؟', options: [['15', ''], ['7,5', 'perim']] },
      blanks: [
        { text: 'Les aires sont multipliées par {0}.', answers: [0], code: 'carre' },
        { text: 'Les périmètres sont multipliés par {0}.', answers: [1], code: 'perim' },
        { text: 'k² = k {0} k.', answers: [2], code: 'double' },
      ],
      bank: ['k²', 'k', '×', '+'] },
  ],
  example: {
    intro: 'Deux triangles semblables, rapport k = 1,5. Le premier a un périmètre de 18 cm et une aire de 14 cm². Calculer :', expr: 'P′ et A′',
    methods: [
      { name: 'k et k²', ar: 'k و k²', steps: [
        { predict: { q: 'P′ = ?', options: [['27 cm', ''], ['40,5 cm', 'perim']] }, op: '× k', lines: ['P′ = 18 × 1,5 = 27 cm'], why: '' },
        { predict: { q: 'k² = ?', options: [['2,25', ''], ['3', 'double']] }, op: 'k²', lines: ['k² = 2,25'], why: '' },
        { lines: ['A′ = 14 × 2,25 = 31,5 cm²'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'k = 4 : les aires sont multipliées par 8.', ar: 'k = 4: المساحات تضرب في 8.', truth: false, code: 'double', why: 'par 16.' },
    { claim: 'k = 2 : périmètre 10 → 20.', ar: 'k = 2: المحيط 10 ← 20.', truth: true, code: 'perim', why: '' },
    { claim: 'k = 2 : aire 10 → 20.', ar: 'k = 2: المساحة 10 ← 20.', truth: false, code: 'carre', why: '40.' },
  ],
  ensemble: {
    intro: 'ABC : AB = 5, aire 20 cm². DEF semblable avec DE = 7,5.', expr: 'AB = 5 · DE = 7,5 · A = 20',
    steps: [
      { type: 'num', q: 'A. k = …', ans: 1.5, traps: [[0.67, 'inverse'], [2.5, 'perim']], hint: '7,5 ÷ 5.' },
      { type: 'num', q: 'B. k² = …', ans: 2.25, traps: [[3, 'double']], hint: '1,5 × 1,5.' },
      { type: 'num', q: 'C. Aire de DEF = …', ans: 45, traps: [[30, 'carre'], [60, 'double']], hint: '20 × 2,25.' },
    ],
  },
  practice: {
    prompt: 'Deux triangles semblables, de rapport k. Calcule.', newLabel: 'Nouveau couple',
    levels: [
      { label: 'Niveau 1 · Périmètre', make(R) { const k = R.pick([0.5, 1.5, 2, 2.5, 3, 4]), p = R.int(3, 30) * 2;
        return numQ({ text: `k = ${N(k)}, périmètre du 1er : ${p} cm. Périmètre du 2e ?`, label: 'P′', unit: 'cm', ans: r2(k * p), traps: [[r2(k * k * p), 'perim'], [r2(p / k), 'inverse'], [r2(p + k), 'double']].filter(t => t[0] !== r2(k * p)), hint: `${p} × ${N(k)}.` }); } },
      { label: 'Niveau 2 · Aire', make(R) { const k = R.pick([0.5, 1.5, 3, 4, 5]), a = R.int(2, 30) * 4;
        return numQ({ text: `k = ${N(k)}, aire du 1er : ${a} cm². Aire du 2e ?`, label: 'A′', unit: 'cm²', ans: r2(k * k * a), traps: [[r2(k * a), 'carre'], [r2(2 * k * a), 'double'], [r2(a / (k * k)), 'inverse']].filter(t => t[0] !== r2(k * k * a)), hint: `k² = ${N(r2(k * k))}.` }); } },
      { label: 'Niveau 3 · Trouver k puis l’aire', make(R) { const k = R.pick([2, 3, 1.5, 0.5]), ab = R.int(2, 10) * 2, a = R.int(2, 25) * 4;
        return numQ({ text: `AB = ${ab}, DE = ${N(r2(ab * k))}, aire de ABC = ${a} cm². Aire de DEF ?`, label: 'A′', unit: 'cm²', ans: r2(k * k * a), traps: [[r2(k * a), 'carre'], [r2(a / (k * k)), 'inverse'], [r2(2 * k * a), 'double']].filter(t => t[0] !== r2(k * k * a)), hint: `k = ${N(k)}.` }); } },
    ],
  },
  life: {
    q: 'Un panneau triangulaire de 0,5 m² est agrandi avec un rapport 3 pour une affiche géante. Surface de l’affiche, en m² ?',
    ar: 'لوحة مثلثة مساحتها 0,5 m² تكبر بنسبة 3 لإعلان ضخم. مساحة الإعلان بالمتر المربع؟',
    label: 'Surface', unit: 'm²', ans: 4.5, traps: [[1.5, 'carre'], [3, 'double']],
    hint: '0,5 × 9.',
  },
  check: [
    { type: 'mcq', q: 'k = 5 : les aires sont multipliées par…', ar: 'k = 5: المساحات تضرب في…', options: [['25', ''], ['5', 'carre'], ['10', 'double']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Les périmètres sont multipliés par…', ar: 'المحيطات تضرب في…', options: [['k', ''], ['k²', 'perim']] },
  ],
  pass: 4,
  challenge: { text: 'Deux triangles semblables ont des aires 12 cm² et 75 cm². Quel est le rapport k des longueurs ?', label: 'k', ans: 2.5,
    hint: 'k² = 75 ÷ 12 = 6,25.' },
  summary: [
    { text: 'Je calcule un nouveau périmètre.', from: ['p0', 'ret0'] },
    { text: 'Je calcule une nouvelle aire.', from: ['p1', 'c2'] },
    { text: 'Je trouve k puis l’aire.', from: ['p2', 'c3'] },
    { text: 'Je distingue k et k².', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
