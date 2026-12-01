/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const PI = 3.14;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Le cercle',
    tache: 2, total: 3,
    title: 'Le périmètre du cercle',
    titleAr: 'محيط الدائرة',
    objective: 'Calculer le périmètre d’un cercle : P = 2 × π × r = π × D, avec π ≈ 3,14.',
    objectiveAr: 'حساب محيط الدائرة: P = 2 × π × r = π × D مع π ≈ 3,14.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    deux: { fr: 'Avec le rayon : P = 2 × π × r. N’oublie pas le 2.', ar: 'بالشعاع: P = 2 × π × r. لا تنس العدد 2.' },
    diametre: { fr: 'Avec le diamètre : P = π × D (pas 2 × π × D).', ar: 'بالقطر: P = π × D (وليس 2 × π × D).' },
    aire: { fr: 'Le périmètre n’est pas l’aire : pas de r², c’est une longueur.', ar: 'المحيط ليس المساحة: لا يوجد r²، إنه طول.' },
    pi: { fr: 'π ≈ 3,14 : on multiplie par 3,14, on n’ajoute pas.', ar: 'π ≈ 3,14: نضرب في 3,14 ولا نجمع.' },
  },
  keywords: [
    { fr: 'Périmètre', ar: 'محيط', def: 'Longueur du tour du cercle.', ex: '' },
    { fr: 'π', ar: 'π', def: 'Nombre ≈ 3,14.', ex: '' },
    { fr: 'P = 2πr', ar: 'P = 2πr', def: 'Avec le rayon.', ex: 'r = 5 : 31,4' },
    { fr: 'P = πD', ar: 'P = πD', def: 'Avec le diamètre.', ex: 'D = 10 : 31,4' },
    { fr: 'Arrondi', ar: 'تقريب', def: 'Au centième ou au dixième.', ex: '' },
    { fr: 'Demi-cercle', ar: 'نصف دائرة', def: 'La moitié du périmètre.', ex: '' },
  ],
  prepare: [
    { q: '3,14 × 10 = ?', ar: '3,14 × 10 = ؟', options: [['31,4', ''], ['13,14', 'pi']] },
    { q: '2 × 3,14 × 5 = ?', ar: '2 × 3,14 × 5 = ؟', options: [['31,4', ''], ['15,7', 'deux']] },
    { q: 'Le périmètre s’exprime en…', ar: 'يعبر عن المحيط بـ…', options: [['cm', ''], ['cm²', 'aire']] },
  ],
  target: {
    task: 'Calculer le périmètre d’un cercle.',
    ar: 'حساب محيط دائرة.',
    criteria: ['Je repère rayon ou diamètre.', 'Je choisis 2πr ou πD.', 'J’écris une longueur (cm, m).'],
    method: ['Rayon donné : P = 2 × 3,14 × r.', 'Diamètre donné : P = 3,14 × D.', 'Calculer.', 'Unité de longueur.'],
  },
  retiens: [
    { title: 'Les deux formules', ar: 'الصيغتان', lines: ['r = 3 cm : P = 2 × 3,14 × 3 = 18,84 cm.', 'D = 6 cm : P = 3,14 × 6 = 18,84 cm.', 'Même cercle, même résultat.'],
      check: { q: 'r = 10 cm. P = ?', ar: 'r = 10 cm. P = ؟', options: [['62,8 cm', ''], ['31,4 cm', 'deux'], ['314 cm', 'aire']] } },
    { title: 'Demi-cercle', ar: 'نصف دائرة', lines: ['D = 8 cm : cercle entier 25,12 cm.', 'Demi-cercle (arc seul) : 12,56 cm.', 'Avec le diamètre en plus : 12,56 + 8 = 20,56 cm.'],
      check: { q: 'D = 20 cm. P = ?', ar: 'D = 20 cm. P = ؟', options: [['62,8 cm', ''], ['125,6 cm', 'diametre']] },
      blanks: [
        { text: 'Avec le rayon : P = {0} × π × r.', answers: [0], code: 'deux' },
        { text: 'Avec le diamètre : P = π × {0}.', answers: [2], code: 'diametre' },
        { text: 'Le périmètre est une {0}.', answers: [4], code: 'aire' },
      ],
      bank: ['2', '4', 'D', 'r²', 'longueur', 'aire'] },
  ],
  example: {
    intro: 'Une piste circulaire a un rayon de 35 m. Calculer :', expr: 'la longueur d’un tour (π ≈ 3,14)',
    methods: [
      { name: '2πr', ar: '2πr', steps: [
        { predict: { q: 'P = ?', options: [['2 × 3,14 × 35', ''], ['3,14 × 35', 'deux'], ['3,14 × 35²', 'aire']] }, op: 'formule', lines: ['P = 2 × 3,14 × 35'], why: '' },
        { op: 'calcul', lines: ['P = 219,8 m'], why: '' },
        { lines: ['Un tour ≈ 219,8 m'], why: 'Unité : m.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'r = 4 : P = 3,14 × 4 = 12,56.', ar: 'r = 4: P = 3,14 × 4 = 12,56.', truth: false, code: 'deux', why: 'P = 2 × 3,14 × 4 = 25,12.' },
    { claim: 'D = 4 : P = 12,56.', ar: 'D = 4: P = 12,56.', truth: true, code: 'diametre', why: '3,14 × 4.' },
    { claim: 'Le périmètre s’écrit en cm².', ar: 'المحيط يكتب بـ cm².', truth: false, code: 'aire', why: 'en cm.' },
  ],
  ensemble: {
    intro: 'Un couvercle circulaire de diamètre 12 cm.', expr: 'D = 12 cm',
    steps: [
      { type: 'num', q: 'A. P = 3,14 × 12 = …', ans: 37.68, traps: [[75.36, 'diametre'], [15.14, 'pi']], hint: '' },
      { type: 'num', q: 'B. Le rayon = …', ans: 6, traps: [[24, 'diametre']], hint: '12 ÷ 2.' },
      { type: 'num', q: 'C. Vérif : 2 × 3,14 × 6 = …', ans: 37.68, traps: [[18.84, 'deux']], hint: '' },
    ],
  },
  practice: {
    prompt: 'Calcule le périmètre (π ≈ 3,14).', newLabel: 'Nouveau cercle',
    levels: [
      { label: 'Niveau 1 · Avec le rayon', make(R) { const r = R.int(1, 40);
        return numQ({ text: `Cercle de rayon ${r} cm.`, label: 'P', unit: 'cm', ans: r2(2 * PI * r), traps: [[r2(PI * r), 'deux'], [r2(PI * r * r), 'aire'], [r2(2 + PI + r), 'pi']].filter(t => t[0] !== r2(2 * PI * r)), hint: `2 × 3,14 × ${r}.` }); } },
      { label: 'Niveau 2 · Avec le diamètre', make(R) { const d = R.int(2, 60);
        return numQ({ text: `Cercle de diamètre ${d} cm.`, label: 'P', unit: 'cm', ans: r2(PI * d), traps: [[r2(2 * PI * d), 'diametre'], [r2(PI * d * d / 4), 'aire']].filter(t => t[0] !== r2(PI * d)), hint: `3,14 × ${d}.` }); } },
      { label: 'Niveau 3 · Demi-cercle (arc)', make(R) { const d = R.int(2, 40) * 2;
        return numQ({ text: `Arc d’un demi-cercle de diamètre ${d} cm. Longueur de l’arc ?`, label: 'Arc', unit: 'cm', ans: r2(PI * d / 2), traps: [[r2(PI * d), 'deux'], [r2(PI * d / 2 + d), 'diametre']].filter(t => t[0] !== r2(PI * d / 2)), hint: `3,14 × ${d} ÷ 2.` }); } },
    ],
  },
  life: {
    q: 'Une roue de rayon 30 cm fait un tour complet. Quelle distance parcourt le vélo, en cm ?',
    ar: 'عجلة شعاعها 30 cm تدور دورة كاملة. ما المسافة التي تقطعها الدراجة بالسنتيمتر؟',
    label: 'Distance', unit: 'cm', ans: 188.4, traps: [[94.2, 'deux'], [2826, 'aire']],
    hint: '2 × 3,14 × 30.',
  },
  check: [
    { type: 'mcq', q: 'Périmètre d’un cercle de rayon r :', ar: 'محيط دائرة شعاعها r:', options: [['2 × π × r', ''], ['π × r²', 'aire'], ['π × r', 'deux']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si le diamètre double, le périmètre…', ar: 'إذا تضاعف القطر فإن المحيط…', options: [['double', ''], ['est multiplié par 4', 'aire']] },
  ],
  pass: 4,
  challenge: { text: 'Un cercle a un périmètre de 47,1 cm (π ≈ 3,14). Calcule son diamètre.', label: 'D', unit: 'cm', ans: 15,
    hint: '47,1 ÷ 3,14.' },
  summary: [
    { text: 'J’utilise P = 2πr.', from: ['p0', 'ret0'] },
    { text: 'J’utilise P = πD.', from: ['p1', 'c2'] },
    { text: 'Je calcule un arc de demi-cercle.', from: ['p2', 'c3'] },
    { text: 'Je distingue périmètre et aire.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
