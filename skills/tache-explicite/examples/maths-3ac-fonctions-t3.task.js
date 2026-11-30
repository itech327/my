/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Fonctions linéaires et affines',
    tache: 3, total: 3,
    title: 'Déterminer une fonction affine',
    titleAr: 'تحديد دالة تآلفية',
    objective: 'Trouver a et b à partir de deux images, et lire une fonction sur sa droite.',
    objectiveAr: 'إيجاد a و b انطلاقًا من صورتين، وقراءة دالة على مستقيمها.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    pente: { fr: 'a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁) : les images en haut, les x en bas.', ar: 'a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁): الصور في الأعلى والأعداد x في الأسفل.' },
    ordre: { fr: 'Garde le même ordre en haut et en bas : (f(x₂) − f(x₁)) avec (x₂ − x₁).', ar: 'حافظ على نفس الترتيب في الأعلى والأسفل.' },
    b: { fr: 'Pour b : b = f(x₁) − a × x₁, après avoir trouvé a.', ar: 'لإيجاد b: b = f(x₁) − a × x₁ بعد إيجاد a.' },
    origine: { fr: 'b se lit là où la droite coupe l’axe des ordonnées (x = 0).', ar: 'نقرأ b حيث يقطع المستقيم محور الأراتيب (x = 0).' },
    signe: { fr: 'Une droite qui descend a un coefficient a négatif.', ar: 'المستقيم النازل معامله a سالب.' },
  },
  keywords: [
    { fr: 'Coefficient directeur a', ar: 'المعامل الموجه a', def: 'Variation de f(x) quand x augmente de 1.', ex: 'a = 2' },
    { fr: 'Ordonnée à l’origine b', ar: 'الأرتوب عند الأصل b', def: 'f(0).', ex: 'b = −1' },
    { fr: 'Accroissements', ar: 'التزايدات', def: 'a = Δf ÷ Δx.', ex: '(11 − 5) ÷ (4 − 1) = 2' },
    { fr: 'Droite', ar: 'مستقيم', def: 'La représentation d’une fonction affine.', ex: 'y = 2x − 1' },
    { fr: 'Point de la droite', ar: 'نقطة من المستقيم', def: 'A(x ; f(x)).', ex: 'A(1 ; 5)' },
    { fr: 'Pente', ar: 'الميل', def: 'a > 0 monte, a < 0 descend.', ex: 'a = −3 descend' },
  ],
  prepare: [
    { q: '(13 − 4) ÷ (5 − 2) = ?', ar: '(13 − 4) ÷ (5 − 2) = ؟', options: [['3', ''], ['0,33', 'pente']] },
    { q: '7 − 2 × 3 = ?', ar: '7 − 2 × 3 = ؟', options: [['1', ''], ['15', 'b']] },
    { q: 'La droite passe par (0 ; −2). Alors b = …', ar: 'المستقيم يمر من (0 ; −2). إذن b = …', options: [['−2', ''], ['0', 'origine']] },
  ],
  target: {
    task: 'Déterminer l’expression f(x) = ax + b d’une fonction affine.',
    ar: 'تحديد التعبير f(x) = ax + b لدالة تآلفية.',
    criteria: ['Je calcule a avec les accroissements.', 'Je calcule b avec un des deux points.', 'Je vérifie avec l’autre point.'],
    method: ['a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).', 'b = f(x₁) − a × x₁.', 'Écrire f(x) = ax + b.', 'Vérifier : f(x₂) = a × x₂ + b ?'],
  },
  retiens: [
    { title: 'Trouver a', ar: 'إيجاد a', lines: ['f(1) = 5 et f(4) = 11.', 'a = (11 − 5) ÷ (4 − 1) = 6 ÷ 3 = 2.', 'Quand x augmente de 1, f(x) augmente de 2.'],
      check: { q: 'f(2) = 1 et f(6) = −7. a = ?', ar: 'f(2) = 1 و f(6) = −7. a = ؟', options: [['−2', ''], ['−0,5', 'pente'], ['2', 'signe']] } },
    { title: 'Trouver b', ar: 'إيجاد b', lines: ['a = 2 et f(1) = 5.', 'b = 5 − 2 × 1 = 3.', 'f(x) = 2x + 3. Vérification : f(4) = 8 + 3 = 11 ✓.'],
      check: { q: 'a = −3 et f(2) = 4. b = ?', ar: 'a = −3 و f(2) = 4. b = ؟', options: [['10', ''], ['−2', 'b'], ['1', 'b']] },
      blanks: [
        { text: 'a = différence des {0} ÷ différence des x.', answers: [0], code: 'pente' },
        { text: 'b = f(x₁) {0} a × x₁.', answers: [3], code: 'b' },
        { text: 'Une droite qui descend a un a {0}.', answers: [4], code: 'signe' },
      ],
      bank: ['images', 'antécédents', '+', '−', 'négatif', 'positif'] },
  ],
  example: {
    intro: 'f est affine, f(−1) = 7 et f(3) = −1. Déterminer :', expr: 'f(x) = ax + b',
    methods: [
      { name: 'a puis b', ar: 'a ثم b', steps: [
        { predict: { q: 'a = ?', options: [['(−1 − 7) ÷ (3 − (−1)) = −2', ''], ['(3 − (−1)) ÷ (−1 − 7) = −0,5', 'pente'], ['(−1 − 7) ÷ (3 − 1) = −4', 'ordre']] }, op: 'a', lines: ['a = −8 ÷ 4 = −2'], why: 'Images en haut, x en bas.' },
        { predict: { q: 'b = 7 − (−2) × (−1) = ?', options: [['5', ''], ['9', 'signe']] }, op: 'b', lines: ['b = 7 − 2 = 5'], why: '(−2) × (−1) = 2.' },
        { op: 'expression', lines: ['f(x) = −2x + 5'], why: '' },
        { lines: ['Vérification : f(3) = −6 + 5 = −1 ✓'], why: 'a < 0 : la droite descend.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'f(0) = 4 et f(2) = 10 donnent f(x) = 3x + 4.', ar: 'f(0) = 4 و f(2) = 10 يعطيان f(x) = 3x + 4.', truth: true, code: 'b', why: 'a = 6 ÷ 2 = 3, b = f(0) = 4.' },
    { claim: 'f(1) = 2 et f(3) = 8 donnent a = 1/3.', ar: 'f(1) = 2 و f(3) = 8 يعطيان a = 1/3.', truth: false, code: 'pente', why: 'a = 6 ÷ 2 = 3.' },
    { claim: 'Une droite qui monte a un coefficient a négatif.', ar: 'المستقيم الصاعد معامله a سالب.', truth: false, code: 'signe', why: 'elle a a > 0.' },
  ],
  ensemble: {
    intro: 'La droite de f passe par A(2 ; 1) et B(5 ; 10).', expr: 'A(2 ; 1) · B(5 ; 10)',
    steps: [
      { type: 'num', q: 'A. a = …', ans: 3, traps: [[0.33, 'pente'], [4.5, 'ordre']], hint: '(10 − 1) ÷ (5 − 2).' },
      { type: 'num', q: 'B. b = …', ans: -5, traps: [[7, 'b'], [5, 'signe']], hint: '1 − 3 × 2.' },
      { type: 'num', q: 'C. f(0) = …', ans: -5, traps: [[0, 'origine']], hint: 'f(0) = b.' },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouvelle fonction',
    levels: [
      { label: 'Niveau 1 · Le coefficient a', make(R) {
        const a = R.pick([-4, -3, -2, -1, 2, 3, 4, 5, 0.5]), b = R.int(-8, 8), x1 = R.int(-5, 4), x2 = x1 + R.int(1, 6);
        const y1 = a * x1 + b, y2 = a * x2 + b;
        return numQ({ text: `f est affine, f(${N(x1)}) = ${R.nf(y1, 2)} et f(${N(x2)}) = ${R.nf(y2, 2)}. Calcule a.`, label: 'a', ans: a, traps: [[r2((x2 - x1) / (y2 - y1)), 'pente'], [-a, 'signe'], [r2((y2 - y1) / (x2 + x1 || 0.5)), 'ordre']], hint: `(${R.nf(y2, 2)} − ${y1 < 0 ? '(' + R.nf(y1, 2) + ')' : R.nf(y1, 2)}) ÷ (${N(x2)} − ${x1 < 0 ? '(' + N(x1) + ')' : x1}).` });
      } },
      { label: 'Niveau 2 · L’ordonnée à l’origine b', make(R) {
        const a = R.pick([-4, -3, -2, 2, 3, 4, 5]), b = R.int(-9, 9), x = R.int(-5, 6); if (!x || !b) return this.make(R);
        const y = a * x + b;
        return numQ({ text: `f(x) = ${N(a)}x + b et f(${N(x)}) = ${N(y)}. Calcule b.`, label: 'b', ans: b, traps: [[y + a * x, 'b'], [y, 'origine'], [r2(y / a), 'b']], hint: `b = ${N(y)} − ${N(a)} × ${x < 0 ? '(' + N(x) + ')' : x}.` });
      } },
      { label: 'Niveau 3 · Une image après avoir trouvé f', make(R) {
        const a = R.pick([-3, -2, 2, 3, 4]), b = R.int(-6, 6), x1 = R.int(-3, 2), x2 = x1 + R.int(2, 4), x3 = R.int(-5, 8);
        if ([x1, x2, 0].includes(x3)) return this.make(R);
        const y1 = a * x1 + b, y2 = a * x2 + b;
        return numQ({ text: `f est affine, f(${N(x1)}) = ${N(y1)} et f(${N(x2)}) = ${N(y2)}. Calcule f(${N(x3)}).`, label: `f(${N(x3)})`, ans: a * x3 + b, traps: [[r2(x3 * (x2 - x1) / (y2 - y1) + b), 'pente'], [a * x3, 'b'], [-a * x3 + b, 'signe']], hint: `a = ${N(a)}, puis b, puis f(${N(x3)}).` });
      } },
    ],
  },
  life: {
    q: 'Un plombier demande 260 DH pour 2 h et 440 DH pour 5 h (tarif affine). Quel est son tarif par heure, en DH ?',
    ar: 'سباك يطلب 260 درهمًا مقابل ساعتين و 440 درهمًا مقابل 5 ساعات (تسعيرة تآلفية). ما تسعيرته للساعة بالدرهم؟',
    label: 'a', unit: 'DH/h', ans: 60, traps: [[130, 'b'], [88, 'b'], [0.02, 'pente']],
    hint: '(440 − 260) ÷ (5 − 2).',
  },
  check: [
    { type: 'mcq', q: 'f(0) = 3 et f(1) = 1. f(x) = ?', ar: 'f(0) = 3 و f(1) = 1. f(x) = ؟', options: [['−2x + 3', ''], ['2x + 3', 'signe'], ['3x + 1', 'origine']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La droite coupe l’axe des ordonnées en (0 ; 6) et descend. Alors…', ar: 'المستقيم يقطع محور الأراتيب في (0 ; 6) وينزل. إذن…', options: [['b = 6 et a < 0', ''], ['b = 6 et a > 0', 'signe'], ['a = 6', 'origine']] },
  ],
  pass: 4,
  challenge: { text: 'Taxi : 7 DH de prise en charge, et 31 DH pour 6 km (tarif affine). Combien coûtent 15 km ?', label: 'Prix', unit: 'DH', ans: 67,
    hint: 'a = (31 − 7) ÷ 6 = 4.' },
  summary: [
    { text: 'Je calcule a avec deux images.', from: ['p0', 'ret0'] },
    { text: 'Je calcule b.', from: ['p1', 'c2'] },
    { text: 'J’écris f et je calcule une image.', from: ['p2', 'c3'] },
    { text: 'Je lis a et b sur une droite.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
