/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · La proportionnalité',
    tache: 2, total: 3,
    title: 'Calculer une quatrième proportionnelle',
    titleAr: 'حساب الرابع المتناسب',
    objective: 'Trouver une valeur manquante par le passage à l’unité ou par l’égalité des produits en croix.',
    objectiveAr: 'إيجاد قيمة ناقصة بالمرور بالوحدة أو بتساوي الجداءين المتقاطعين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    additif: { fr: 'On ne garde pas le même écart : on garde le même rapport (on multiplie).', ar: 'لا نحافظ على نفس الفرق بل على نفس النسبة (نضرب).' },
    croix: { fr: 'Produits en croix : a/b = c/x donne a × x = b × c, donc x = b × c ÷ a.', ar: 'الجداءان المتقاطعان: a/b = c/x يعطي a × x = b × c إذن x = b × c ÷ a.' },
    unite: { fr: 'Passage à l’unité : d’abord la valeur pour 1, puis on multiplie.', ar: 'المرور بالوحدة: أولًا القيمة لـ 1 ثم نضرب.' },
    question: { fr: 'Relis : quelle grandeur cherche-t-on ?', ar: 'أعد القراءة: ما المقدار المطلوب؟' },
  },
  keywords: [
    { fr: 'Quatrième proportionnelle', ar: 'الرابع المتناسب', def: 'La valeur manquante d’un tableau 2 × 2 proportionnel.', ex: '3 | 5 et 12 | ?' },
    { fr: 'Passage à l’unité', ar: 'المرور بالوحدة', def: 'Calculer pour 1, puis pour n.', ex: '4 stylos 10 DH → 1 stylo 2,5 DH' },
    { fr: 'Produits en croix', ar: 'الجداءان المتقاطعان', def: 'Si a/b = c/d, alors a × d = b × c.', ex: '3/12 = 5/20 : 60 = 60' },
    { fr: 'Rapport', ar: 'نسبة', def: 'Le quotient de deux nombres.', ex: '12/3 = 4' },
    { fr: 'Vitesse constante', ar: 'سرعة ثابتة', def: 'La distance est proportionnelle à la durée.', ex: '60 km en 1 h' },
    { fr: 'Unité', ar: 'وحدة', def: 'Ne pas oublier : DH, km, g…', ex: '22,5 DH' },
  ],
  prepare: [
    { q: '5 stylos coûtent 15 DH. 1 stylo coûte…', ar: '5 أقلام ثمنها 15 درهمًا. قلم واحد ثمنه…', options: [['3 DH', ''], ['10 DH', 'additif']] },
    { q: '6 × 14 ÷ 4 = ?', ar: '6 × 14 ÷ 4 = ؟', options: [['21', ''], ['84', 'croix']] },
    { q: 'Si 3/12 = 5/20, alors 3 × 20 = …', ar: 'إذا كان 3/12 = 5/20 فإن 3 × 20 = …', options: [['12 × 5', ''], ['3 × 5', 'croix']] },
  ],
  target: {
    task: 'Calculer une quatrième proportionnelle dans une situation de proportionnalité.',
    ar: 'حساب رابع متناسب في وضعية تناسبية.',
    criteria: ['Je range les données dans un tableau.', 'Je passe par l’unité ou j’utilise les produits en croix.', 'Je donne la réponse avec son unité.'],
    method: ['Tableau : a | c en haut, b | x en bas.', 'x = b × c ÷ a.', 'Ou : valeur pour 1 = b ÷ a, puis × c.', 'Vérifier que le rapport est le même.'],
  },
  retiens: [
    { title: 'Passage à l’unité', ar: 'المرور بالوحدة', lines: ['4 baguettes coûtent 6 DH.', '1 baguette : 6 ÷ 4 = 1,5 DH.', '9 baguettes : 9 × 1,5 = 13,5 DH.'],
      check: { q: '3 kg → 21 DH. 5 kg → ?', ar: '3 kg ← 21 درهمًا. 5 kg ← ؟', options: [['35 DH', ''], ['23 DH', 'additif'], ['7 DH', 'unite']] } },
    { title: 'Produits en croix', ar: 'الجداءان المتقاطعان', lines: ['6 | 10 et 15 | x.', '6 × x = 15 × 10 = 150.', 'x = 150 ÷ 6 = 25.'],
      check: { q: '4 | 7 et 12 | x. x = ?', ar: '4 | 7 و 12 | x. x = ؟', options: [['21', ''], ['15', 'additif'], ['84', 'croix']] },
      blanks: [
        { text: 'Pour 1 objet, je {0} le prix par le nombre d’objets.', answers: [0], code: 'unite' },
        { text: 'Si a/b = c/d, alors a × d = {0}.', answers: [2], code: 'croix' },
        { text: 'Je termine par la réponse avec {0}.', answers: [4], code: 'question' },
      ],
      bank: ['divise', 'ajoute', 'b × c', 'a × c', 'l’unité', 'rien'] },
  ],
  example: {
    intro: 'Une voiture roule à vitesse constante : 150 km en 2 h. Quelle distance en 5 h ?', expr: 'Durée (h) : 2 | 5\nDistance (km) : 150 | ?',
    methods: [
      { name: 'Unité', ar: 'الوحدة', steps: [
        { predict: { q: 'En 1 h :', options: [['150 ÷ 2 = 75 km', ''], ['150 − 1 = 149 km', 'additif']] }, op: '÷ 2', lines: ['75 km en 1 h'], why: 'Passage à l’unité.' },
        { op: '× 5', lines: ['5 × 75 = 375 km'], why: 'Puis pour 5 h.' },
        { lines: ['375 km'], why: '', final: true },
      ] },
      { name: 'Produits en croix', ar: 'الجداءان المتقاطعان', steps: [
        { predict: { q: '2 × x = …', options: [['150 × 5', ''], ['150 × 2', 'croix']] }, op: 'croix', lines: ['2 × x = 750'], why: '2/150 = 5/x.' },
        { op: '÷ 2', lines: ['x = 375'], why: '750 ÷ 2.' },
        { lines: ['375 km ✓'], why: 'Même résultat.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2 cahiers → 9 DH, donc 5 cahiers → 12 DH.', ar: 'دفتران ← 9 دراهم إذن 5 دفاتر ← 12 درهمًا.', truth: false, code: 'additif', why: '1 cahier 4,5 DH : 22,5 DH.' },
    { claim: '8 | 12 et 10 | x donne x = 15.', ar: '8 | 12 و 10 | x يعطي x = 15.', truth: true, code: 'croix', why: '12 × 10 ÷ 8 = 15.' },
    { claim: '3/9 = 4/x donne x = 3 × 4 ÷ 9.', ar: '3/9 = 4/x يعطي x = 3 × 4 ÷ 9.', truth: false, code: 'croix', why: 'x = 9 × 4 ÷ 3 = 12.' },
  ],
  ensemble: {
    intro: '7 L de peinture couvrent 42 m². Combien de litres pour 60 m² ?', expr: 'Litres : 7 | x\nSurface (m²) : 42 | 60',
    steps: [
      { type: 'num', q: 'A. 1 L couvre … m²', ans: 6, traps: [[35, 'additif'], [0.17, 'unite']], hint: '42 ÷ 7.' },
      { type: 'num', q: 'B. x = 60 ÷ 6 = …', ans: 10, traps: [[360, 'croix'], [25, 'additif']], hint: 'Divise par 6.' },
      { type: 'mcq', q: 'C. Réponse :', options: [['10 L', ''], ['10 m²', 'question']] },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur manquante.', newLabel: 'Nouvelle situation',
    levels: [
      { label: 'Niveau 1 · Passage à l’unité', make(R) {
        const n = R.int(2, 8), u = R.pick([1.5, 2, 2.5, 3, 4, 5, 7, 12]), m = R.int(2, 15); if (m === n) return this.make(R);
        return numQ({ text: `${n} paquets coûtent ${R.nf(n * u, 2)} DH. Combien coûtent ${m} paquets ?`, label: 'Prix', unit: 'DH', ans: r2(m * u), traps: [[r2(n * u + m - n), 'additif'], [u, 'unite'], [r2(n * u * n / m), 'croix']], hint: `1 paquet : ${R.nf(n * u, 2)} ÷ ${n}.` });
      } },
      { label: 'Niveau 2 · Produits en croix', make(R) {
        const a = R.int(2, 12), k = R.pick([1.5, 2, 2.5, 3, 4, 5, 6]), c = R.int(2, 20); if (a === c) return this.make(R);
        const b = r2(a * k);
        return numQ({ text: `Tableau de proportionnalité : ${a} | ${c} et ${R.nf(b, 2)} | x. Calcule x.`, label: 'x', ans: r2(c * k), traps: [[r2(b + c - a), 'additif'], [r2(a * c / b), 'croix'], [r2(b * c), 'croix']], hint: `x = ${R.nf(b, 2)} × ${c} ÷ ${a}.` });
      } },
      { label: 'Niveau 3 · Problèmes', make(R) {
        if (R.int(0, 1)) { const h = R.int(2, 5), v = R.pick([40, 50, 60, 70, 80, 90]), t = R.int(2, 9); if (t === h) return this.make(R);
          return numQ({ text: `Un car roule à vitesse constante : ${h * v} km en ${h} h. Quelle distance en ${t} h ?`, label: 'Distance', unit: 'km', ans: v * t, traps: [[h * v + t - h, 'additif'], [v, 'unite'], [r2(h * v * h / t), 'croix']], hint: `En 1 h : ${v} km.` }); }
        const p = R.pick([4, 6, 8]), g = R.pick([100, 150, 200, 250, 300]), q = R.pick([2, 3, 10, 12, 16]); if (q === p) return this.make(R);
        return numQ({ text: `Recette pour ${p} personnes : ${g} g de semoule. Combien de grammes pour ${q} personnes ?`, label: 'Semoule', unit: 'g', ans: r2(g * q / p), traps: [[g + q - p, 'additif'], [r2(g / p), 'unite'], [r2(g * p / q), 'croix']], hint: `Pour 1 personne : ${g} ÷ ${p}.` });
      } },
    ],
  },
  life: {
    q: 'Sur une carte, 3 cm représentent 15 km. Combien de km représentent 8 cm ?',
    ar: 'على خريطة، 3 cm تمثل 15 km. كم كيلومترًا تمثل 8 cm؟',
    label: 'Distance', unit: 'km', ans: 40, traps: [[20, 'additif'], [5, 'unite'], [5.63, 'croix']],
    hint: '1 cm : 5 km.',
  },
  check: [
    { type: 'mcq', q: '5 | 8 et 20 | x. Le calcul de x est…', ar: '5 | 8 و 20 | x. حساب x هو…', options: [['20 × 8 ÷ 5', ''], ['5 × 8 ÷ 20', 'croix'], ['20 + 3', 'additif']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '6 œufs coûtent 9 DH. La première étape du passage à l’unité est…', ar: '6 بيضات ثمنها 9 دراهم. أول مرحلة في المرور بالوحدة هي…', options: [['9 ÷ 6 = 1,5 DH', ''], ['9 − 6 = 3 DH', 'additif'], ['6 ÷ 9', 'unite']] },
  ],
  pass: 4,
  challenge: { text: '12 ouvriers construisent 30 m de mur par jour. À ce rythme, combien de mètres font 20 ouvriers par jour ?', label: 'Mur', unit: 'm', ans: 50,
    hint: '1 ouvrier : 2,5 m.' },
  summary: [
    { text: 'Je passe par l’unité.', from: ['p0', 'ret0'] },
    { text: 'J’utilise les produits en croix.', from: ['p1', 'c2'] },
    { text: 'Je résous un problème de proportionnalité.', from: ['p2', 'c3'] },
    { text: 'J’écris la bonne opération.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
