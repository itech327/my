/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const sg = (x, nf) => x < 0 ? `(${nf(x, 2)})` : nf(x, 2);
const fx = (a, b, nf) => `${nf(a, 2)}x ${b < 0 ? '−' : '+'} ${nf(Math.abs(b), 2)}`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Fonctions linéaires et affines',
    tache: 2, total: 3,
    title: 'La fonction affine',
    titleAr: 'الدالة التآلفية',
    objective: 'Calculer l’image et l’antécédent d’un nombre par une fonction affine f(x) = ax + b.',
    objectiveAr: 'حساب صورة وسابق عدد بدالة تآلفية f(x) = ax + b.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'Image : on multiplie d’abord par a, puis on ajoute b. Pas (x + b) × a.', ar: 'الصورة: نضرب أولًا في a ثم نضيف b. وليس (x + b) × a.' },
    antecedent: { fr: 'Antécédent : on résout ax + b = y : d’abord on enlève b, puis on divise par a.', ar: 'السابق: نحل ax + b = y: نحذف b أولًا ثم نقسم على a.' },
    signe: { fr: 'Attention aux signes : 3 × (−2) − 4 = −10.', ar: 'انتبه للإشارات: 3 × (−2) − 4 = −10.' },
    confond: { fr: 'Ne confonds pas image et antécédent.', ar: 'لا تخلط بين الصورة والسابق.' },
    lineaire: { fr: 'Une fonction affine n’est pas proportionnelle (sauf si b = 0) : f(2x) ≠ 2f(x).', ar: 'الدالة التآلفية ليست تناسبية (إلا إذا كان b = 0): f(2x) ≠ 2f(x).' },
  },
  keywords: [
    { fr: 'Fonction affine', ar: 'دالة تآلفية', def: 'f(x) = ax + b.', ex: 'f(x) = 2x − 3' },
    { fr: 'Coefficient a', ar: 'المعامل a', def: 'Le nombre qui multiplie x.', ex: 'a = 2' },
    { fr: 'Ordonnée à l’origine b', ar: 'الأرتوب عند الأصل b', def: 'f(0) = b.', ex: 'b = −3' },
    { fr: 'Image', ar: 'صورة', def: 'f(x).', ex: 'f(4) = 5' },
    { fr: 'Antécédent', ar: 'سابق', def: 'Solution de ax + b = y.', ex: '4 est l’antécédent de 5' },
    { fr: 'Cas particulier', ar: 'حالة خاصة', def: 'b = 0 : fonction linéaire ; a = 0 : constante.', ex: 'f(x) = 5' },
  ],
  prepare: [
    { q: '2 × (−3) + 7 = ?', ar: '2 × (−3) + 7 = ؟', options: [['1', ''], ['8', 'ordre'], ['−13', 'signe']] },
    { q: '3x − 5 = 10, donc x = …', ar: '3x − 5 = 10 إذن x = …', options: [['5', ''], ['25', 'antecedent'], ['1,67', 'antecedent']] },
    { q: 'f(x) = 4x + 1. f(0) = ?', ar: 'f(x) = 4x + 1. f(0) = ؟', options: [['1', ''], ['0', 'lineaire'], ['5', 'ordre']] },
  ],
  target: {
    task: 'Calculer images et antécédents par une fonction affine.',
    ar: 'حساب الصور والسوابق بدالة تآلفية.',
    criteria: ['Image : je remplace x et je respecte les priorités.', 'Antécédent : je résous l’équation ax + b = y.', 'Je vérifie en recalculant l’image.'],
    method: ['Image : f(x) = a × x + b.', 'Antécédent : ax + b = y.', 'ax = y − b, puis x = (y − b) ÷ a.', 'Vérifier : f(x) = y ?'],
  },
  retiens: [
    { title: 'Image', ar: 'الصورة', lines: ['f(x) = −2x + 5.', 'f(3) = −2 × 3 + 5 = −6 + 5 = −1.', 'f(−4) = −2 × (−4) + 5 = 8 + 5 = 13.'],
      check: { q: 'f(x) = 3x − 4. f(−2) = ?', ar: 'f(x) = 3x − 4. f(−2) = ؟', options: [['−10', ''], ['−18', 'ordre'], ['2', 'signe']] } },
    { title: 'Antécédent', ar: 'السابق', lines: ['f(x) = 4x + 3. Antécédent de 23 ?', '4x + 3 = 23 → 4x = 20 → x = 5.', 'Vérification : 4 × 5 + 3 = 23 ✓.'],
      check: { q: 'f(x) = 2x − 6. Antécédent de 8 ?', ar: 'f(x) = 2x − 6. سابق 8؟', options: [['7', ''], ['1', 'antecedent'], ['10', 'confond']] },
      blanks: [
        { text: 'Pour l’image, je calcule a × x puis j’{0} b.', answers: [0], code: 'ordre' },
        { text: 'Pour l’antécédent, je commence par {0} b.', answers: [2], code: 'antecedent' },
        { text: 'f(0) = {0}.', answers: [4], code: 'lineaire' },
      ],
      bank: ['ajoute', 'multiplie', 'enlever', 'diviser par', 'b', 'a'] },
  ],
  example: {
    intro: 'Abonnement : 30 DH par mois plus 0,5 DH par minute. f(x) = 0,5x + 30.', expr: 'f(x) = 0,5x + 30',
    methods: [
      { name: 'Image puis antécédent', ar: 'الصورة ثم السابق', steps: [
        { predict: { q: 'f(120) = ?', options: [['90', ''], ['75', 'ordre'], ['60,5', 'signe']] }, op: 'image', lines: ['f(120) = 0,5 × 120 + 30 = 90'], why: '120 min coûtent 90 DH.' },
        { predict: { q: 'Antécédent de 55 : 0,5x = …', options: [['25', ''], ['85', 'antecedent']] }, op: '− 30', lines: ['0,5x + 30 = 55 → 0,5x = 25'], why: 'On enlève 30.' },
        { op: '÷ 0,5', lines: ['x = 50'], why: '25 ÷ 0,5 = 50.' },
        { lines: ['Pour 55 DH, on a parlé 50 min.'], why: 'Vérification : 25 + 30 = 55 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'f(x) = 2x + 3 : f(4) = 14.', ar: 'f(x) = 2x + 3: f(4) = 14.', truth: false, code: 'ordre', why: '2 × 4 + 3 = 11.' },
    { claim: 'f(x) = −x + 6 : l’antécédent de 0 est 6.', ar: 'f(x) = −x + 6: سابق 0 هو 6.', truth: true, code: 'antecedent', why: '−6 + 6 = 0.' },
    { claim: 'f(x) = 3x + 1 : f(2) = 7, donc f(4) = 14.', ar: 'f(x) = 3x + 1: f(2) = 7 إذن f(4) = 14.', truth: false, code: 'lineaire', why: 'f(4) = 13 : pas proportionnel.' },
  ],
  ensemble: {
    intro: 'f(x) = −3x + 2. Calculons :', expr: 'f(x) = −3x + 2',
    steps: [
      { type: 'num', q: 'A. f(−5) = …', ans: 17, traps: [[-13, 'signe'], [9, 'ordre']], hint: '15 + 2.' },
      { type: 'num', q: 'B. Antécédent de −10 : −3x = …', ans: -12, traps: [[-8, 'antecedent']], hint: '−10 − 2.' },
      { type: 'num', q: 'C. x = …', ans: 4, traps: [[-4, 'signe'], [36, 'antecedent']], hint: '−12 ÷ (−3).' },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouvelle fonction',
    levels: [
      { label: 'Niveau 1 · Image', make(R) {
        const a = R.pick([-4, -3, -2, 2, 3, 4, 5, 0.5]), b = R.int(-9, 9), x = R.int(-6, 8); if (!b || !x || x === 1) return this.make(R);
        return numQ({ text: `f(x) = ${fx(a, b, R.nf)}. Calcule f(${R.nf(x, 2)}).`, label: `f(${R.nf(x, 2)})`, ans: r2(a * x + b), traps: [[r2(a * (x + b)), 'ordre'], [r2(-a * x + b), 'signe'], [r2((x - b) / a), 'confond']], hint: `${R.nf(a, 2)} × ${sg(x, R.nf)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}.` });
      } },
      { label: 'Niveau 2 · Antécédent', make(R) {
        const a = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), b = R.int(-9, 9), x = R.int(-8, 8); if (!b || !x) return this.make(R);
        const y = a * x + b;
        return numQ({ text: `f(x) = ${fx(a, b, R.nf)}. Trouve l’antécédent de ${R.nf(y, 2)}.`, label: 'x', ans: x, traps: [[r2((y + b) / a), 'antecedent'], [r2(y / a - b), 'antecedent'], [r2(a * y + b), 'confond']], hint: `${R.nf(a, 2)}x = ${R.nf(y, 2)} ${b < 0 ? '+' : '−'} ${Math.abs(b)}.` });
      } },
      { label: 'Niveau 3 · Situations', make(R) {
        const fixe = R.pick([10, 15, 20, 25, 40]), u = R.pick([2, 3, 5, 8, 12]), n = R.int(2, 20);
        if (R.int(0, 1)) return numQ({ text: `Une salle de sport demande ${fixe} DH d’inscription et ${u} DH par séance : f(x) = ${u}x + ${fixe}. Prix pour ${n} séances ?`, label: 'Prix', unit: 'DH', ans: u * n + fixe, traps: [[u * (n + fixe), 'ordre'], [u * n, 'lineaire']], hint: `${u} × ${n} + ${fixe}.` });
        return numQ({ text: `Une salle de sport demande ${fixe} DH d’inscription et ${u} DH par séance : f(x) = ${u}x + ${fixe}. Avec ${u * n + fixe} DH, combien de séances ?`, label: 'Séances', ans: n, traps: [[r2((u * n + 2 * fixe) / u), 'antecedent'], [r2((u * n + fixe) / u), 'lineaire']], hint: `${u}x = ${u * n + fixe} − ${fixe}.` });
      } },
    ],
  },
  life: {
    q: 'Une bouteille d’eau de 1,5 L se vide de 0,25 L par heure : f(x) = −0,25x + 1,5. Au bout de combien d’heures est-elle vide ? (antécédent de 0)',
    ar: 'قنينة ماء سعتها 1,5 L تفرغ بـ 0,25 L كل ساعة: f(x) = −0,25x + 1,5. بعد كم ساعة تفرغ؟ (سابق 0)',
    label: 'Durée', unit: 'h', ans: 6, traps: [[-6, 'signe'], [1.5, 'confond']],
    hint: '0,25x = 1,5.',
  },
  check: [
    { type: 'mcq', q: 'f(x) = 5x − 2. f(1) = ?', ar: 'f(x) = 5x − 2. f(1) = ؟', options: [['3', ''], ['−5', 'ordre'], ['7', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Laquelle est affine mais pas linéaire ?', ar: 'أيها تآلفية وليست خطية؟', options: [['f(x) = 2x + 7', ''], ['f(x) = 2x', 'lineaire'], ['f(x) = 2/x', 'lineaire']] },
  ],
  pass: 4,
  challenge: { text: 'f(x) = 3x − 4 et g(x) = x + 6. Pour quel x a-t-on f(x) = g(x) ?', label: 'x', ans: 5,
    hint: '3x − 4 = x + 6.' },
  summary: [
    { text: 'Je calcule une image.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un antécédent.', from: ['p1', 'c2'] },
    { text: 'J’utilise une fonction affine dans une situation.', from: ['p2', 'c3'] },
    { text: 'Je distingue affine et linéaire.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
