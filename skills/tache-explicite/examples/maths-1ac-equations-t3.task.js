/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les équations',
    tache: 3, total: 3,
    title: 'Résoudre ax + b = c et des problèmes',
    titleAr: 'حل ax + b = c ومسائل',
    objective: 'Résoudre en deux étapes, et écrire l’équation d’un problème simple.',
    objectiveAr: 'الحل في مرحلتين، وكتابة معادلة مسألة بسيطة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'On enlève d’abord le nombre ajouté, puis on divise : 3x + 4 = 19 → 3x = 15 → x = 5.', ar: 'نحذف أولًا العدد المضاف ثم نقسم: 3x + 4 = 19 ← 3x = 15 ← x = 5.' },
    sens: { fr: 'Pour enlever + b, on soustrait b des deux côtés.', ar: 'لحذف + b نطرح b من الطرفين.' },
    diviser: { fr: 'À la fin, on divise par le nombre devant x.', ar: 'في الأخير نقسم على العدد الذي أمام x.' },
    traduction: { fr: 'Traduis chaque mot : « le triple » = 3x, « augmenté de 5 » = + 5, « vaut » = =.', ar: 'ترجم كل كلمة: «ثلاثة أضعاف» = 3x، «مضافًا إليه 5» = + 5، «يساوي» = =.' },
    question: { fr: 'Relis la question : donne ce qui est demandé.', ar: 'أعد قراءة السؤال: أعط ما هو مطلوب.' },
  },
  keywords: [
    { fr: 'Deux étapes', ar: 'مرحلتان', def: 'D’abord + ou −, ensuite × ou ÷.', ex: '3x + 4 = 19' },
    { fr: 'Le double, le triple', ar: 'الضعف، ثلاثة أضعاف', def: '2x, 3x.', ex: 'le triple de 6 : 18' },
    { fr: 'Augmenté de', ar: 'مضافًا إليه', def: '+.', ex: 'x augmenté de 5 : x + 5' },
    { fr: 'Diminué de', ar: 'منقوصًا منه', def: '−.', ex: 'x diminué de 2 : x − 2' },
    { fr: 'Mettre en équation', ar: 'وضع معادلة', def: 'Écrire l’égalité qui traduit le problème.', ex: '2x + 10 = 50' },
    { fr: 'Conclure', ar: 'الاستنتاج', def: 'Répondre par une phrase.', ex: 'Le nombre est 20.' },
  ],
  prepare: [
    { q: 'x + 6 = 20, donc x = …', ar: 'x + 6 = 20 إذن x = …', options: [['14', ''], ['26', 'sens']] },
    { q: '5x = 35, donc x = …', ar: '5x = 35 إذن x = …', options: [['7', ''], ['30', 'diviser']] },
    { q: '« Le double de x diminué de 3 » s’écrit…', ar: '«ضعف x منقوصًا منه 3» يُكتب…', options: [['2x − 3', ''], ['2(x − 3)', 'traduction'], ['x − 6', 'traduction']] },
  ],
  target: {
    task: 'Résoudre ax + b = c et traduire un problème par une équation.',
    ar: 'حل ax + b = c وترجمة مسألة بمعادلة.',
    criteria: ['J’enlève d’abord le nombre ajouté ou soustrait.', 'Je divise ensuite par le nombre devant x.', 'Je vérifie et je réponds à la question.'],
    method: ['Écrire l’équation.', 'Enlever + b (ou − b) des deux côtés.', 'Diviser par a.', 'Vérifier et conclure.'],
  },
  retiens: [
    { title: 'Deux étapes', ar: 'مرحلتان', lines: ['3x + 4 = 19.', '3x = 19 − 4 = 15.', 'x = 15 ÷ 3 = 5. Vérification : 15 + 4 = 19 ✓.'],
      check: { q: '2x − 5 = 11. x = ?', ar: '2x − 5 = 11. x = ؟', options: [['8', ''], ['3', 'sens'], ['16', 'diviser']] } },
    { title: 'Un problème', ar: 'مسألة', lines: ['« Le triple d’un nombre augmenté de 7 vaut 31. »', '3x + 7 = 31 → 3x = 24 → x = 8.', 'Le nombre est 8.'],
      check: { q: '« Le double d’un nombre augmenté de 10 vaut 50 » s’écrit…', ar: '«ضعف عدد مضافًا إليه 10 يساوي 50» يُكتب…', options: [['2x + 10 = 50', ''], ['2(x + 10) = 50', 'traduction'], ['x + 12 = 50', 'traduction']] },
      blanks: [
        { text: 'Pour 4x + 3 = 23, je commence par {0}.', answers: [0], code: 'ordre' },
        { text: 'Ensuite 4x = 20, donc x = {0}.', answers: [2], code: 'diviser' },
        { text: 'Je termine par {0}.', answers: [4], code: 'question' },
      ],
      bank: ['soustraire 3', 'diviser par 4', '5', '16', 'une phrase réponse', 'rien'] },
  ],
  example: {
    intro: 'Problème :', expr: 'Yassine achète 4 stylos identiques et une gomme à 3 DH.\nIl paie 23 DH. Quel est le prix d’un stylo ?',
    methods: [
      { name: 'Équation', ar: 'معادلة', steps: [
        { predict: { q: 'Avec x le prix d’un stylo :', options: [['4x + 3 = 23', ''], ['4 + x + 3 = 23', 'traduction'], ['4(x + 3) = 23', 'traduction']] }, op: 'équation', lines: ['4x + 3 = 23'], why: '4 stylos à x DH, plus 3 DH.' },
        { predict: { q: 'Première étape :', options: [['4x = 20', ''], ['4x = 26', 'sens']] }, op: '− 3', lines: ['4x = 20'], why: 'On enlève 3 des deux côtés.' },
        { op: '÷ 4', lines: ['x = 5'], why: '20 ÷ 4.' },
        { lines: ['Vérification : 4 × 5 + 3 = 23 ✓. Un stylo coûte 5 DH.'], why: 'On répond par une phrase.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '5x + 2 = 17 donne x = 3.', ar: '5x + 2 = 17 يعطي x = 3.', truth: true, code: 'ordre', why: '5x = 15, x = 3.' },
    { claim: '2x + 6 = 20 : en divisant seulement 2x par 2, on obtient x + 6 = 10.', ar: '2x + 6 = 20: بقسمة 2x وحده على 2 نحصل على x + 6 = 10.', truth: false, code: 'ordre', why: 'il faudrait diviser aussi 6. Plus simple : 2x = 14, donc x = 7.' },
    { claim: '« x diminué de 4 » s’écrit 4 − x.', ar: '«x منقوصًا منه 4» يُكتب 4 − x.', truth: false, code: 'traduction', why: 'c’est x − 4.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: '6x − 8 = 34',
    steps: [
      { type: 'num', q: 'A. On ajoute 8 : 6x = …', ans: 42, traps: [[26, 'sens']], hint: '34 + 8.' },
      { type: 'num', q: 'B. x = …', ans: 7, traps: [[36, 'diviser']], hint: '42 ÷ 6.' },
      { type: 'mcq', q: 'C. Vérification : 6 × 7 − 8 = …', options: [['34 ✓', ''], ['50', 'sens']] },
    ],
  },
  practice: {
    prompt: 'Résous. Écris la valeur demandée.', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · ax + b = c', make(R) { const a = R.int(2, 9), x = R.int(1, 12), b = R.int(1, 20); return numQ({ expr: `${a}x + ${b} = ${a * x + b}`, label: 'x', ans: x, traps: [[(a * x + 2 * b) / a, 'sens'], [a * x, 'diviser'], [(a * x + b) / a - b, 'ordre']], hint: `Soustrais ${b}, puis divise par ${a}.` }); } },
      { label: 'Niveau 2 · ax − b = c', make(R) { const a = R.int(2, 9), x = R.int(2, 12), b = R.int(1, a * x - 1); return numQ({ expr: `${a}x − ${b} = ${a * x - b}`, label: 'x', ans: x, traps: [[(a * x - 2 * b) / a, 'sens'], [a * x, 'diviser']], hint: `Ajoute ${b}, puis divise par ${a}.` }); } },
      { label: 'Niveau 3 · Problèmes', make(R) {
        const k = R.int(2, 5), x = R.int(2, 25), b = R.int(2, 30), names = { 2: 'Le double', 3: 'Le triple', 4: 'Le quadruple', 5: 'Le quintuple' };
        if (R.int(0, 1)) return numQ({ text: `${names[k]} d’un nombre, augmenté de ${b}, vaut ${k * x + b}. Quel est ce nombre ?`, label: 'Nombre', ans: x, traps: [[(k * x + 2 * b) / k, 'sens'], [k * x, 'diviser'], [k * x + b - b * k, 'traduction']], hint: `${k}x + ${b} = ${k * x + b}.` });
        const p = R.int(3, 15), n = R.int(2, 6), f = R.int(2, 10);
        return numQ({ text: `Sara achète ${n} jus identiques et un sandwich à ${f} DH. Elle paie ${n * p + f} DH. Quel est le prix d’un jus, en DH ?`, label: 'Prix d’un jus', unit: 'DH', ans: p, traps: [[(n * p + 2 * f) / n, 'sens'], [n * p, 'diviser'], [n * p + f - f, 'question']], hint: `${n}x + ${f} = ${n * p + f}.` });
      } },
    ],
  },
  life: {
    q: 'Un taxi compte 6 DH de prise en charge et 3 DH par kilomètre. La course a coûté 42 DH. Combien de kilomètres ? (3x + 6 = 42)',
    ar: 'سيارة أجرة تحسب 6 دراهم ثمن الركوب و 3 دراهم لكل كيلومتر. كلفت الرحلة 42 درهمًا. كم كيلومترًا؟ (3x + 6 = 42)',
    label: 'x', unit: 'km', ans: 12, traps: [[16, 'sens'], [36, 'diviser']],
    hint: '3x = 36.',
  },
  check: [
    { type: 'mcq', q: 'Pour résoudre 5x + 4 = 24, on commence par…', ar: 'لحل 5x + 4 = 24 نبدأ بـ…', options: [['soustraire 4', ''], ['diviser par 5 seulement 5x', 'ordre'], ['ajouter 4', 'sens']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '« Le triple d’un nombre diminué de 2 vaut 13 » s’écrit…', ar: '«ثلاثة أضعاف عدد منقوصًا منه 2 يساوي 13» يُكتب…', options: [['3x − 2 = 13', ''], ['3(x − 2) = 13', 'traduction'], ['x − 6 = 13', 'traduction']] },
  ],
  pass: 4,
  challenge: { text: 'Je pense à un nombre. Je le multiplie par 4, j’enlève 9, et je trouve 35. Quel est mon nombre ?', label: 'Nombre', ans: 11,
    hint: '4x − 9 = 35.' },
  summary: [
    { text: 'Je résous ax + b = c.', from: ['p0', 'ret0'] },
    { text: 'Je résous ax − b = c.', from: ['p1', 'c2'] },
    { text: 'Je mets un problème en équation.', from: ['p2', 'c3'] },
    { text: 'Je traduis un énoncé.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
