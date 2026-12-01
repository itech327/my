/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Géométrie dans l’espace',
    tache: 2, total: 3,
    title: 'Agrandissement et réduction',
    titleAr: 'التكبير والتصغير',
    objective: 'Dans un agrandissement ou une réduction de rapport k : longueurs × k, aires × k², volumes × k³.',
    objectiveAr: 'في تكبير أو تصغير نسبته k: الأطوال × k، المساحات × k²، الحجوم × k³.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    cube: { fr: 'Les VOLUMES sont multipliés par k³ (k × k × k).', ar: 'الحجوم تضرب في k³ (k × k × k).' },
    carre: { fr: 'Les AIRES sont multipliées par k².', ar: 'المساحات تضرب في k².' },
    lineaire: { fr: 'Les longueurs sont multipliées par k seulement.', ar: 'الأطوال تضرب في k فقط.' },
    puissance: { fr: 'k³ = k × k × k, pas 3 × k.', ar: 'k³ = k × k × k وليس 3 × k.' },
  },
  keywords: [
    { fr: 'Rapport k', ar: 'النسبة k', def: 'k > 1 agrandissement, 0 < k < 1 réduction.', ex: '' },
    { fr: 'Longueurs', ar: 'الأطوال', def: '× k.', ex: '' },
    { fr: 'Aires', ar: 'المساحات', def: '× k².', ex: '' },
    { fr: 'Volumes', ar: 'الحجوم', def: '× k³.', ex: '' },
    { fr: 'k³', ar: 'k³', def: 'k × k × k.', ex: '2³ = 8' },
    { fr: 'Maquette', ar: 'مجسم', def: 'Une réduction.', ex: '' },
  ],
  prepare: [
    { q: '2³ = ?', ar: '2³ = ؟', options: [['8', ''], ['6', 'puissance']] },
    { q: '0,5³ = ?', ar: '0,5³ = ؟', options: [['0,125', ''], ['1,5', 'puissance']] },
    { q: 'k = 3 : une aire de 5 devient…', ar: 'k = 3: مساحة 5 تصبح…', options: [['45', ''], ['15', 'carre']] },
  ],
  target: {
    task: 'Calculer une longueur, une aire ou un volume après agrandissement ou réduction.',
    ar: 'حساب طول أو مساحة أو حجم بعد تكبير أو تصغير.',
    criteria: ['Je trouve k.', 'Je choisis k, k² ou k³ selon la grandeur.', 'Je calcule.'],
    method: ['Longueur × k.', 'Aire × k².', 'Volume × k³.', 'Vérifier : agrandissement → plus grand.'],
  },
  retiens: [
    { title: 'k, k², k³', ar: 'k و k² و k³', lines: ['Cube de 2 cm agrandi avec k = 3.', 'Arête : 6 cm ; aire d’une face : 4 × 9 = 36 cm².', 'Volume : 8 × 27 = 216 cm³.'],
      check: { q: 'k = 2, volume 10 cm³. Nouveau volume ?', ar: 'k = 2 والحجم 10 cm³. الحجم الجديد؟', options: [['80 cm³', ''], ['20 cm³', 'cube'], ['40 cm³', 'carre']] } },
    { title: 'Réduction', ar: 'التصغير', lines: ['k = 0,5 : longueurs ÷ 2.', 'Aires × 0,25, volumes × 0,125.', 'Volume 400 → 50.'],
      check: { q: 'k = 0,5, volume 240 cm³. Nouveau volume ?', ar: 'k = 0,5 والحجم 240 cm³. الحجم الجديد؟', options: [['30 cm³', ''], ['120 cm³', 'cube'], ['60 cm³', 'carre']] },
      blanks: [
        { text: 'Les volumes sont multipliés par {0}.', answers: [0], code: 'cube' },
        { text: 'Les aires sont multipliées par {0}.', answers: [1], code: 'carre' },
        { text: 'k³ = k × k {0} k.', answers: [3], code: 'puissance' },
      ],
      bank: ['k³', 'k²', 'k', '×', '+'] },
  ],
  example: {
    intro: 'Une maquette de réservoir est à l’échelle k = 0,1. Le vrai réservoir contient 6 000 L. Calculer :', expr: 'le volume de la maquette',
    methods: [
      { name: 'k³', ar: 'k³', steps: [
        { predict: { q: 'k³ = ?', options: [['0,001', ''], ['0,3', 'puissance'], ['0,01', 'carre']] }, op: 'k³', lines: ['k³ = 0,001'], why: '' },
        { predict: { q: 'Volume maquette :', options: [['6 L', ''], ['600 L', 'cube']] }, op: '× k³', lines: ['6 000 × 0,001 = 6 L'], why: '' },
        { lines: ['La maquette contient 6 L.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'k = 3 : un volume est multiplié par 9.', ar: 'k = 3: الحجم يضرب في 9.', truth: false, code: 'cube', why: 'par 27.' },
    { claim: 'k = 2 : une longueur de 5 devient 10.', ar: 'k = 2: طول 5 يصبح 10.', truth: true, code: 'lineaire', why: '' },
    { claim: 'k = 4 : une aire est multipliée par 8.', ar: 'k = 4: المساحة تضرب في 8.', truth: false, code: 'carre', why: 'par 16.' },
  ],
  ensemble: {
    intro: 'Une boîte (volume 150 cm³, aire totale 170 cm²) est agrandie avec k = 2.', expr: 'k = 2',
    steps: [
      { type: 'num', q: 'A. Nouvelle aire = …', ans: 680, traps: [[340, 'carre'], [1360, 'cube']], hint: '170 × 4.' },
      { type: 'num', q: 'B. k³ = …', ans: 8, traps: [[6, 'puissance'], [4, 'carre']], hint: '2 × 2 × 2.' },
      { type: 'num', q: 'C. Nouveau volume = …', ans: 1200, traps: [[300, 'cube'], [600, 'carre']], hint: '150 × 8.' },
    ],
  },
  practice: {
    prompt: 'Agrandissement ou réduction de rapport k. Calcule.', newLabel: 'Nouveau solide',
    levels: [
      { label: 'Niveau 1 · Volume (k entier)', make(R) { const k = R.pick([2, 3, 4, 5]), v = R.int(2, 40);
        return numQ({ text: `k = ${k}, volume initial ${v} cm³. Nouveau volume ?`, label: 'V′', unit: 'cm³', ans: v * k ** 3, traps: [[v * k, 'cube'], [v * k * k, 'carre'], [3 * k * v, 'puissance']].filter(t => t[0] !== v * k ** 3), hint: `k³ = ${k ** 3}.` }); } },
      { label: 'Niveau 2 · Aire', make(R) { const k = R.pick([0.5, 1.5, 2, 3, 4]), a = R.int(2, 30) * 4;
        return numQ({ text: `k = ${N(k)}, aire initiale ${a} cm². Nouvelle aire ?`, label: 'A′', unit: 'cm²', ans: r2(a * k * k), traps: [[r2(a * k), 'carre'], [r2(a * k ** 3), 'cube']].filter((t, i, A) => t[0] !== r2(a * k * k) && A.findIndex(u => u[0] === t[0]) === i), hint: `k² = ${N(r2(k * k))}.` }); } },
      { label: 'Niveau 3 · Réduction d’un volume', make(R) { const k = R.pick([0.5, 0.2, 0.1]), v = R.int(1, 30) * 1000;
        return numQ({ text: `Réduction de rapport k = ${N(k)}, volume initial ${v} cm³. Nouveau volume ?`, label: 'V′', unit: 'cm³', ans: r2(v * k ** 3), traps: [[r2(v * k), 'cube'], [r2(v * k * k), 'carre']], hint: `k³ = ${N(r2(k ** 3 * 1000) / 1000)}.` }); } },
    ],
  },
  life: {
    q: 'Une petite bouteille de parfum est une réduction de rapport 0,5 d’une grande bouteille de 200 mL. Contenance de la petite, en mL ?',
    ar: 'قنينة عطر صغيرة تصغير بنسبة 0,5 لقنينة كبيرة سعتها 200 mL. سعة الصغيرة بـ mL؟',
    label: 'V', unit: 'mL', ans: 25, traps: [[100, 'cube'], [50, 'carre']],
    hint: '200 × 0,125.',
  },
  check: [
    { type: 'mcq', q: 'k = 10 : les volumes sont multipliés par…', ar: 'k = 10: الحجوم تضرب في…', options: [['1 000', ''], ['100', 'carre'], ['30', 'puissance']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'k = 0,5 : c’est…', ar: 'k = 0,5: إنه…', options: [['une réduction', ''], ['un agrandissement', 'lineaire']] },
  ],
  pass: 4,
  challenge: { text: 'Un solide de 54 cm³ devient 2 cm³ après réduction. Quel est le rapport k ? (arrondi au centième)', label: 'k', ans: 0.33,
    hint: 'k³ = 2 ÷ 54 = 1/27.' },
  summary: [
    { text: 'Je calcule un volume avec k³.', from: ['p0', 'ret0'] },
    { text: 'Je calcule une aire avec k².', from: ['p1', 'c2'] },
    { text: 'Je réduis un volume.', from: ['p2', 'c3'] },
    { text: 'Je choisis k, k² ou k³.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
