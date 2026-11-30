/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fs = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const sg = c => c < 0 ? `− ${-c}` : `+ ${c}`;
const ax = a => a === 1 ? 'x' : a === -1 ? '−x' : (a < 0 ? '−' + -a : a) + 'x';
// ax + b = c ; traps: b moved without changing its sign, multiplied instead of divided, divided before subtracting
function mkE(a, b, c, hint) {
  const ans = (c - b) / a;
  return numQ({ expr: `${ax(a)} ${sg(b)} = ${c < 0 ? '−' + -c : c}`, label: 'x', ans, ansText: fs(c - b, a), irr: 'simpl',
    traps: [[(c + b) / a, 'signe'], [(c - b) * a, 'operation'], [c / a - b, 'ordre'], [(c - b) / -a, 'diviser']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Équations du premier degré',
    tache: 1, total: 3,
    title: 'Résoudre ax + b = c',
    titleAr: 'حل المعادلة ax + b = c',
    objective: 'Isoler x en deux étapes : enlever b des deux côtés, puis diviser par a.',
    objectiveAr: 'عزل x في مرحلتين: حذف b من الطرفين ثم القسمة على a.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Pour enlever + b, on soustrait b des DEUX côtés : 3x + 5 = 20 donne 3x = 15. Tu as ajouté au lieu de soustraire.', ar: 'لحذف + b نطرح b من الطرفين: 3x + 5 = 20 يعطي 3x = 15. أضفت بدل أن تطرح.' },
    operation: { fr: 'Pour passer de 3x = 15 à x, on DIVISE par 3 : x = 5. Tu as multiplié.', ar: 'للمرور من 3x = 15 إلى x نقسم على 3: x = 5. ضربت بدل القسمة.' },
    ordre: { fr: 'On enlève d’abord b, puis on divise. Si on divise d’abord, il faut diviser b aussi.', ar: 'نحذف b أولًا ثم نقسم. إذا قسمنا أولًا يجب قسمة b أيضًا.' },
    diviser: { fr: 'On divise par a avec son signe : −4x = 12 donne x = −3.', ar: 'نقسم على a بإشارته: −4x = 12 يعطي x = −3.' },
    simpl: { fr: 'C’est juste mais pas fini : simplifie la fraction.', ar: 'صحيح لكن لم ينته: اختزل الكسر.' },
    verifie: { fr: 'Vérifie en remplaçant x dans l’équation de départ : les deux côtés doivent être égaux.', ar: 'تحقق بتعويض x في المعادلة الأصلية: يجب أن يتساوى الطرفان.' },
  },
  keywords: [
    { fr: 'Équation', ar: 'معادلة', def: 'Une égalité avec une inconnue x.', ex: '3x + 5 = 20' },
    { fr: 'Inconnue', ar: 'مجهول', def: 'Le nombre cherché.', ex: 'x' },
    { fr: 'Solution', ar: 'حل', def: 'La valeur de x qui rend l’égalité vraie.', ex: 'x = 5' },
    { fr: 'Membre', ar: 'طرف', def: 'Chaque côté du signe =.', ex: '3x + 5 et 20' },
    { fr: 'Équilibre', ar: 'التوازن', def: 'Même opération des deux côtés.', ex: '− 5 des deux côtés' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Remplacer x par la solution.', ex: '3 × 5 + 5 = 20 ✓' },
  ],
  prepare: [
    { q: '3 × 7 + 4 = ?', ar: '3 × 7 + 4 = ؟', options: [['25', ''], ['33', 'ordre']] },
    { q: '−18 ÷ 3 = ?', ar: '−18 ÷ 3 = ؟', options: [['−6', ''], ['6', 'diviser'], ['−54', 'operation']] },
    { q: 'x = 4 est-il solution de 2x − 1 = 7 ?', ar: 'هل x = 4 حل لـ 2x − 1 = 7؟', options: [['Oui : 8 − 1 = 7', ''], ['Non', 'verifie']] },
  ],
  target: {
    task: 'Résoudre une équation du type ax + b = c.',
    ar: 'حل معادلة من النوع ax + b = c.',
    criteria: ['Je fais la même opération des deux côtés.', 'J’enlève d’abord b, puis je divise par a (avec son signe).', 'Je vérifie ma solution.'],
    method: ['Soustraire b des deux membres.', 'Diviser les deux membres par a.', 'Simplifier.', 'Vérifier dans l’équation de départ.'],
  },
  retiens: [
    { title: 'La balance', ar: 'الميزان', lines: ['Une équation est comme une balance : on fait la même chose des deux côtés.', '3x + 5 = 20 → 3x = 15 (− 5 des deux côtés).', '3x = 15 → x = 5 (÷ 3 des deux côtés).'],
      check: { q: '2x + 9 = 1. Première étape :', ar: '2x + 9 = 1. المرحلة الأولى:', options: [['2x = −8', ''], ['2x = 10', 'signe'], ['x + 9 = 1/2', 'ordre']] } },
    { title: 'Diviser avec le signe', ar: 'القسمة مع الإشارة', lines: ['−5x = 30 → x = 30 ÷ (−5) = −6.', '4x = 6 → x = 6/4 = 3/2.', 'On vérifie : −5 × (−6) = 30 ✓.'],
      check: { q: '−3x = −21. x = ?', ar: '−3x = −21. x = ؟', options: [['7', ''], ['−7', 'diviser'], ['63', 'operation']] },
      blanks: [
        { text: 'x − 7 = 2, donc x = {0}.', answers: [0], code: 'signe' },
        { text: '6x = 3, donc x = {0}.', answers: [2], code: 'operation' },
        { text: '−x = 4, donc x = {0}.', answers: [4], code: 'diviser' },
      ],
      bank: ['9', '−5', '1/2', '2', '−4', '4'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '−4x + 7 = 19',
    methods: [
      { name: 'Deux étapes', ar: 'مرحلتان', steps: [
        { predict: { q: 'On enlève 7 :', options: [['−4x = 12', ''], ['−4x = 26', 'signe']] }, op: '− 7', lines: ['−4x + 7 − 7 = 19 − 7', '−4x = 12'], why: 'La même opération des deux côtés.' },
        { predict: { q: 'On divise par −4 :', options: [['x = −3', ''], ['x = 3', 'diviser'], ['x = −48', 'operation']] }, op: '÷ (−4)', lines: ['x = 12 ÷ (−4) = −3'], why: 'On divise avec le signe.' },
        { lines: ['Vérification : −4 × (−3) + 7 = 12 + 7 = 19 ✓'], why: 'La solution est x = −3.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2x + 3 = 11 donne 2x = 14.', ar: '2x + 3 = 11 يعطي 2x = 14.', truth: false, code: 'signe', why: 'on soustrait 3 : 2x = 8.' },
    { claim: '5x = 20 donne x = 4.', ar: '5x = 20 يعطي x = 4.', truth: true, code: 'operation', why: '20 ÷ 5 = 4.' },
    { claim: '−2x = 10 donne x = 5.', ar: '−2x = 10 يعطي x = 5.', truth: false, code: 'diviser', why: '10 ÷ (−2) = −5.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: '6x − 4 = 11',
    steps: [
      { type: 'num', q: 'A. On ajoute 4 des deux côtés : 6x = …', ans: 15, traps: [[7, 'signe']], hint: '11 + 4.' },
      { type: 'num', q: 'B. x = 15 ÷ 6 = … (fraction simplifiée)', ans: 2.5, traps: [[90, 'operation']], hint: '15/6, puis simplifie par 3.' },
      { type: 'mcq', q: 'C. Vérification : 6 × 5/2 − 4 = …', options: [['11 ✓', ''], ['26', 'verifie']] },
    ],
  },
  practice: {
    prompt: 'Résous. Écris x (entier ou fraction simplifiée).', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · Solutions entières, a > 0', make(R) { const a = R.int(2, 9), x = R.int(-9, 9), b = nz(R, -15, 15); return mkE(a, b, a * x + b, 'Enlève b, puis divise par a.'); } },
      { label: 'Niveau 2 · a négatif', make(R) { const a = -R.int(2, 9), x = nz(R, -9, 9), b = nz(R, -15, 15); return mkE(a, b, a * x + b, 'Divise avec le signe de a.'); } },
      { label: 'Niveau 3 · Solution fractionnaire', make(R) { let a, k; do { a = nz(R, -9, 9); k = nz(R, -20, 20); } while (Math.abs(a) < 2 || k % a === 0); const b = nz(R, -15, 15); return mkE(a, b, k + b, 'La solution est une fraction : simplifie-la.'); } },
    ],
  },
  life: {
    q: 'Un taxi de Fès compte 5 DH de prise en charge plus 3 DH par kilomètre. Le trajet a coûté 41 DH. Combien de kilomètres ? (3x + 5 = 41)',
    ar: 'سيارة أجرة في فاس تحسب 5 دراهم ثمن الركوب و 3 دراهم لكل كيلومتر. كلفت الرحلة 41 درهمًا. كم كيلومترًا؟ (3x + 5 = 41)',
    label: 'x', unit: 'km', ans: 12, traps: [[46 / 3, 'signe'], [108, 'operation']],
    hint: '3x = 36.',
  },
  check: [
    { type: 'mcq', q: 'Pour résoudre 7x − 2 = 12, on commence par…', ar: 'لحل 7x − 2 = 12 نبدأ بـ…', options: [['ajouter 2 des deux côtés', ''], ['soustraire 2', 'signe'], ['multiplier par 7', 'operation']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La solution de −x + 3 = 0 est…', ar: 'حل −x + 3 = 0 هو…', options: [['3', ''], ['−3', 'diviser']] },
  ],
  pass: 4,
  challenge: { text: 'Résous : x/3 + 2 = 7.', label: 'x', ans: 15,
    hint: 'x/3 = 5, puis on multiplie par 3.' },
  summary: [
    { text: 'J’enlève b des deux côtés.', from: ['p0', 'ret0'] },
    { text: 'Je divise par a avec son signe.', from: ['p1', 'c2'] },
    { text: 'Je donne une solution fractionnaire simplifiée.', from: ['p2', 'c3'] },
    { text: 'Je vérifie ma solution.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
