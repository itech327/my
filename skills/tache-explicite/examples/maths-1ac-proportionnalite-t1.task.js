/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · La proportionnalité',
    tache: 1, total: 3,
    title: 'Reconnaître un tableau de proportionnalité',
    titleAr: 'التعرف على جدول تناسبية',
    objective: 'Trouver le coefficient de proportionnalité et compléter un tableau.',
    objectiveAr: 'إيجاد معامل التناسب وإتمام جدول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    additif: { fr: 'Proportionnel veut dire qu’on MULTIPLIE toujours par le même nombre, pas qu’on ajoute le même nombre.', ar: 'التناسب يعني أننا نضرب دائمًا في نفس العدد، لا أننا نضيف نفس العدد.' },
    sens: { fr: 'Le coefficient se calcule de la 1re ligne vers la 2e : 2e ligne ÷ 1re ligne.', ar: 'المعامل يُحسب من السطر الأول نحو الثاني: السطر الثاني ÷ السطر الأول.' },
    un: { fr: 'Une seule colonne ne suffit pas : il faut le même quotient dans TOUTES les colonnes.', ar: 'عمود واحد لا يكفي: يجب نفس الخارج في كل الأعمدة.' },
    oubli: { fr: 'On multiplie la valeur de la 1re ligne par le coefficient, on ne recopie pas le coefficient.', ar: 'نضرب قيمة السطر الأول في المعامل ولا ننقل المعامل.' },
  },
  keywords: [
    { fr: 'Proportionnel', ar: 'متناسب', def: 'On passe d’une ligne à l’autre en multipliant par un même nombre.', ex: '2 → 6, 5 → 15' },
    { fr: 'Coefficient', ar: 'المعامل', def: 'Le nombre par lequel on multiplie.', ex: '× 3' },
    { fr: 'Quotient', ar: 'الخارج', def: '2e ligne ÷ 1re ligne.', ex: '15 ÷ 5 = 3' },
    { fr: 'Tableau', ar: 'جدول', def: 'Deux lignes de grandeurs liées.', ex: 'kg | prix' },
    { fr: 'Prix unitaire', ar: 'ثمن الوحدة', def: 'Le prix d’une unité : souvent le coefficient.', ex: '12 DH le kg' },
    { fr: 'Non proportionnel', ar: 'غير متناسب', def: 'Les quotients ne sont pas tous égaux.', ex: 'âge et taille' },
  ],
  prepare: [
    { q: '24 ÷ 4 = ?', ar: '24 ÷ 4 = ؟', options: [['6', ''], ['20', 'additif']] },
    { q: '7 × 2,5 = ?', ar: '7 × 2,5 = ؟', options: [['17,5', ''], ['9,5', 'additif']] },
    { q: '3 kg coûtent 30 DH. 1 kg coûte…', ar: '3 kg ثمنها 30 درهمًا. 1 kg ثمنه…', options: [['10 DH', ''], ['27 DH', 'additif']] },
  ],
  target: {
    task: 'Dire si un tableau est de proportionnalité, et le compléter avec le coefficient.',
    ar: 'تحديد ما إذا كان جدول جدول تناسبية وإتمامه بالمعامل.',
    criteria: ['Je calcule le quotient dans chaque colonne.', 'Je compare les quotients.', 'Je complète en multipliant par le coefficient.'],
    method: ['Quotient = 2e ligne ÷ 1re ligne, colonne par colonne.', 'Tous égaux → proportionnel, c’est le coefficient.', 'Valeur manquante en bas : 1re ligne × coefficient.', 'Valeur manquante en haut : 2e ligne ÷ coefficient.'],
  },
  retiens: [
    { title: 'Le coefficient', ar: 'المعامل', lines: ['Masse (kg) : 2 | 5 | 8.', 'Prix (DH) : 24 | 60 | 96.', '24 ÷ 2 = 60 ÷ 5 = 96 ÷ 8 = 12 : proportionnel, coefficient 12.'],
      check: { q: '3 | 4 | 10 et 9 | 12 | 30. Coefficient ?', ar: '3 | 4 | 10 و 9 | 12 | 30. المعامل؟', options: [['3', ''], ['6', 'additif'], ['1/3', 'sens']] } },
    { title: 'Pas proportionnel', ar: 'غير متناسب', lines: ['Âge : 2 | 4 ; taille (cm) : 86 | 102.', '86 ÷ 2 = 43 et 102 ÷ 4 = 25,5.', 'Les quotients sont différents : pas proportionnel.'],
      check: { q: '2 | 5 et 7 | 10 (on ajoute 5). Proportionnel ?', ar: '2 | 5 و 7 | 10 (نضيف 5). متناسب؟', options: [['non', ''], ['oui', 'additif']] },
      blanks: [
        { text: 'Dans un tableau de proportionnalité, on {0} par le même nombre.', answers: [0], code: 'additif' },
        { text: 'Le coefficient = 2e ligne {0} 1re ligne.', answers: [2], code: 'sens' },
        { text: 'Il faut vérifier {0} les colonnes.', answers: [4], code: 'un' },
      ],
      bank: ['multiplie', 'ajoute', '÷', '−', 'toutes', 'une seule'] },
  ],
  example: {
    intro: 'Compléter le tableau de proportionnalité :', expr: 'Cahiers : 3 | 7 | ?\nPrix (DH) : 13,5 | ? | 45',
    methods: [
      { name: 'Coefficient', ar: 'المعامل', steps: [
        { predict: { q: 'Le coefficient est…', options: [['13,5 ÷ 3 = 4,5', ''], ['13,5 − 3 = 10,5', 'additif'], ['3 ÷ 13,5', 'sens']] }, op: '÷', lines: ['coefficient = 4,5'], why: 'Prix d’un cahier : 4,5 DH.' },
        { predict: { q: 'Prix de 7 cahiers :', options: [['7 × 4,5 = 31,5', ''], ['7 + 10,5 = 17,5', 'additif']] }, op: '×', lines: ['7 × 4,5 = 31,5'], why: 'En bas : on multiplie.' },
        { op: '÷', lines: ['45 ÷ 4,5 = 10 cahiers'], why: 'En haut : on divise par le coefficient.' },
        { lines: ['3 | 7 | 10 et 13,5 | 31,5 | 45'], why: 'Chaque colonne donne 4,5 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '1 | 2 et 5 | 6 : on ajoute 4, donc c’est proportionnel.', ar: '1 | 2 و 5 | 6: نضيف 4 إذن متناسب.', truth: false, code: 'additif', why: '5 ÷ 1 ≠ 6 ÷ 2.' },
    { claim: '4 | 6 et 10 | 15 : proportionnel, coefficient 2,5.', ar: '4 | 6 و 10 | 15: متناسب والمعامل 2,5.', truth: true, code: 'un', why: '10 ÷ 4 = 15 ÷ 6 = 2,5.' },
    { claim: '2 | 3 | 5 et 6 | 9 | 16 est proportionnel car 6 ÷ 2 = 9 ÷ 3.', ar: '2 | 3 | 5 و 6 | 9 | 16 متناسب لأن 6 ÷ 2 = 9 ÷ 3.', truth: false, code: 'un', why: '16 ÷ 5 = 3,2 ≠ 3.' },
  ],
  ensemble: {
    intro: 'Essence : litres et prix (DH). Complétons :', expr: 'Litres : 5 | 12 | ?\nPrix : 62 | ? | 186',
    steps: [
      { type: 'num', q: 'A. Coefficient = 62 ÷ 5 = …', ans: 12.4, traps: [[57, 'additif'], [0.08, 'sens']], hint: '62 ÷ 5.' },
      { type: 'num', q: 'B. Prix de 12 L = …', ans: 148.8, traps: [[69, 'additif'], [12.4, 'oubli']], hint: '12 × 12,4.' },
      { type: 'num', q: 'C. Litres pour 186 DH = …', ans: 15, traps: [[2306.4, 'sens'], [129, 'additif']], hint: '186 ÷ 12,4.' },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouveau tableau',
    levels: [
      { label: 'Niveau 1 · Le coefficient', make(R) {
        const k = R.pick([2, 3, 4, 5, 6, 1.5, 2.5, 0.5]), a = R.int(2, 12), b = R.int(2, 12); if (a === b) return this.make(R);
        return numQ({ text: `Tableau de proportionnalité : ${a} | ${b} et ${R.nf(a * k, 2)} | ${R.nf(b * k, 2)}. Quel est le coefficient ?`, label: 'Coefficient', ans: k, traps: [[r2(a * k - a), 'additif'], [r2(1 / k), 'sens']], hint: `${R.nf(a * k, 2)} ÷ ${a}.` });
      } },
      { label: 'Niveau 2 · Valeur en bas', make(R) {
        const k = R.pick([2, 3, 4, 5, 6, 1.5, 2.5, 12]), a = R.int(2, 9), b = R.int(2, 15); if (a === b) return this.make(R);
        return numQ({ text: `Tableau de proportionnalité : ${a} | ${b} et ${R.nf(a * k, 2)} | ?. Trouve la valeur manquante.`, label: '?', ans: r2(b * k), traps: [[r2(b + a * k - a), 'additif'], [k, 'oubli']], hint: `Coefficient : ${R.nf(a * k, 2)} ÷ ${a}.` });
      } },
      { label: 'Niveau 3 · Valeur en haut', make(R) {
        const k = R.pick([2, 3, 4, 5, 2.5, 8, 12]), a = R.int(2, 9), b = R.int(2, 15); if (a === b) return this.make(R);
        return numQ({ text: `Tableau de proportionnalité : ${a} | ? et ${R.nf(a * k, 2)} | ${R.nf(b * k, 2)}. Trouve la valeur manquante.`, label: '?', ans: b, traps: [[r2(b * k * k), 'sens'], [r2(b * k - a * k + a), 'additif']], hint: `Divise ${R.nf(b * k, 2)} par le coefficient.` });
      } },
    ],
  },
  life: {
    q: 'Au marché, 2 kg de tomates coûtent 9 DH. Combien coûtent 5 kg, en DH ?',
    ar: 'في السوق 2 kg من الطماطم ثمنها 9 دراهم. كم ثمن 5 kg بالدرهم؟',
    label: 'Prix', unit: 'DH', ans: 22.5, traps: [[12, 'additif'], [4.5, 'oubli']],
    hint: '1 kg : 4,5 DH.',
  },
  check: [
    { type: 'mcq', q: 'Lequel est un tableau de proportionnalité ?', ar: 'أيها جدول تناسبية؟', options: [['2 | 6 et 5 | 15', ''], ['2 | 6 et 4 | 8', 'additif'], ['2 | 3 et 6 | 10', 'un']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le coefficient de 4 | 10 vers 6 | 15 est…', ar: 'معامل 4 | 10 نحو 6 | 15 هو…', options: [['1,5', ''], ['2', 'additif'], ['2/3', 'sens']] },
  ],
  pass: 4,
  challenge: { text: 'Une recette : 250 g de farine pour 4 personnes. Combien de grammes pour 10 personnes ?', label: 'Farine', unit: 'g', ans: 625,
    hint: 'Pour 1 personne : 62,5 g.' },
  summary: [
    { text: 'Je calcule le coefficient.', from: ['p0', 'ret0'] },
    { text: 'Je complète en bas en multipliant.', from: ['p1', 'c2'] },
    { text: 'Je complète en haut en divisant.', from: ['p2', 'c3'] },
    { text: 'Je reconnais un tableau proportionnel.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
