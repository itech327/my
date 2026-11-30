/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fs = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const ax = a => a === 1 ? 'x' : a === -1 ? '−x' : (a < 0 ? '−' + -a : a) + 'x';
const lin = (a, b) => b ? `${ax(a)} ${b < 0 ? '− ' + -b : '+ ' + b}` : ax(a);
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// ax + b = cx + d ; traps: cx moved without changing its sign, b moved without changing its sign, divided the wrong way
function mkE(a, b, c, d, hint) {
  if (a === c) return null;
  const ans = (d - b) / (a - c);
  return numQ({ expr: `${lin(a, b)} = ${lin(c, d)}`, label: 'x', ans, ansText: fs(d - b, a - c), irr: 'simpl',
    traps: [[(d - b) / (a + c), 'cote'], [(d + b) / (a - c), 'signe'], [(a - c) / (d - b || 1), 'operation']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Équations du premier degré',
    tache: 2, total: 3,
    title: 'Résoudre quand x est des deux côtés',
    titleAr: 'الحل عندما يكون x في الطرفين',
    objective: 'Regrouper les termes en x d’un côté et les nombres de l’autre, puis résoudre.',
    objectiveAr: 'تجميع الحدود التي فيها x في طرف والأعداد في الطرف الآخر ثم الحل.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    cote: { fr: 'Pour enlever cx du membre de droite, on SOUSTRAIT cx des deux côtés : 5x = 2x + 9 donne 3x = 9, pas 7x = 9.', ar: 'لحذف cx من الطرف الأيمن نطرح cx من الطرفين: 5x = 2x + 9 يعطي 3x = 9 وليس 7x = 9.' },
    signe: { fr: 'Un nombre qui change de côté change de signe : x + 4 = 10 donne x = 10 − 4.', ar: 'العدد الذي ينتقل إلى الطرف الآخر تتغير إشارته: x + 4 = 10 يعطي x = 10 − 4.' },
    operation: { fr: 'À la fin, x = (nombre) ÷ (coefficient de x), pas l’inverse.', ar: 'في الأخير x = (العدد) ÷ (معامل x) وليس العكس.' },
    simpl: { fr: 'C’est juste mais pas fini : simplifie la fraction.', ar: 'صحيح لكن لم ينته: اختزل الكسر.' },
    paren: { fr: 'Développe d’abord : 2(x − 3) = 2x − 6.', ar: 'انشر أولًا: 2(x − 3) = 2x − 6.' },
  },
  keywords: [
    { fr: 'Regrouper', ar: 'تجميع', def: 'Les x d’un côté, les nombres de l’autre.', ex: '5x − 2x = 9' },
    { fr: 'Transposer', ar: 'نقل', def: 'Faire passer un terme de l’autre côté en changeant son signe.', ex: 'x + 4 = 10 → x = 10 − 4' },
    { fr: 'Réduire', ar: 'تبسيط', def: 'Calculer les termes semblables.', ex: '5x − 2x = 3x' },
    { fr: 'Coefficient', ar: 'معامل', def: 'Le nombre devant x.', ex: '3 dans 3x' },
    { fr: 'Développer', ar: 'نشر', def: 'Supprimer les parenthèses.', ex: '3(x + 1) = 3x + 3' },
    { fr: 'Solution', ar: 'حل', def: 'La valeur qui vérifie l’égalité.', ex: 'x = 3' },
  ],
  prepare: [
    { q: '7x − 3x = ?', ar: '7x − 3x = ؟', options: [['4x', ''], ['10x', 'cote']] },
    { q: '2(x + 5) = ?', ar: '2(x + 5) = ؟', options: [['2x + 10', ''], ['2x + 5', 'paren']] },
    { q: '4x = −12, donc x = …', ar: '4x = −12 إذن x = …', options: [['−3', ''], ['−1/3', 'operation'], ['−48', 'operation']] },
  ],
  target: {
    task: 'Résoudre une équation du type ax + b = cx + d.',
    ar: 'حل معادلة من النوع ax + b = cx + d.',
    criteria: ['Je développe s’il y a des parenthèses.', 'Je regroupe les x à gauche et les nombres à droite en changeant les signes.', 'Je divise par le coefficient de x et je vérifie.'],
    method: ['Développer si besoin.', 'Soustraire cx des deux côtés.', 'Soustraire b des deux côtés.', 'Diviser par (a − c), simplifier, vérifier.'],
  },
  retiens: [
    { title: 'Regrouper', ar: 'التجميع', lines: ['5x + 2 = 2x + 11.', '5x − 2x = 11 − 2 (on change de côté, on change de signe).', '3x = 9, donc x = 3.'],
      check: { q: '7x − 1 = 4x + 8 devient…', ar: '7x − 1 = 4x + 8 يصبح…', options: [['3x = 9', ''], ['11x = 9', 'cote'], ['3x = 7', 'signe']] } },
    { title: 'Avec des parenthèses', ar: 'مع الأقواس', lines: ['3(x − 2) = x + 4.', '3x − 6 = x + 4, puis 2x = 10.', 'x = 5. Vérification : 3 × 3 = 9 et 5 + 4 = 9 ✓.'],
      check: { q: '2(x + 1) = x + 7. x = ?', ar: '2(x + 1) = x + 7. x = ؟', options: [['5', ''], ['6', 'paren'], ['8', 'signe']] },
      blanks: [
        { text: 'x + 3 = 2x − 1 : je soustrais {0} des deux côtés.', answers: [0], code: 'cote' },
        { text: '−x = 4, donc x = {0}.', answers: [3], code: 'operation' },
        { text: '6x = 4, donc x = {0}.', answers: [4], code: 'simpl' },
      ],
      bank: ['x', '2x', '4', '−4', '2/3', '4/6'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '2x − 5 = 7x + 10',
    methods: [
      { name: 'Les x à gauche', ar: 'x في اليسار', steps: [
        { predict: { q: 'On soustrait 7x des deux côtés :', options: [['−5x − 5 = 10', ''], ['9x − 5 = 10', 'cote']] }, op: '− 7x', lines: ['2x − 7x − 5 = 10', '−5x − 5 = 10'], why: '2x − 7x = −5x.' },
        { predict: { q: 'On ajoute 5 :', options: [['−5x = 15', ''], ['−5x = 5', 'signe']] }, op: '+ 5', lines: ['−5x = 15'], why: '10 + 5 = 15.' },
        { op: '÷ (−5)', lines: ['x = −3'], why: '15 ÷ (−5) = −3.' },
        { lines: ['Vérification : 2 × (−3) − 5 = −11 et 7 × (−3) + 10 = −11 ✓'], why: 'Les deux membres sont égaux.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '4x = x + 9 donne 5x = 9.', ar: '4x = x + 9 يعطي 5x = 9.', truth: false, code: 'cote', why: 'on soustrait x : 3x = 9.' },
    { claim: 'x − 6 = 2 donne x = 8.', ar: 'x − 6 = 2 يعطي x = 8.', truth: true, code: 'signe', why: 'on ajoute 6.' },
    { claim: '3x = 2 donne x = 3/2.', ar: '3x = 2 يعطي x = 3/2.', truth: false, code: 'operation', why: 'x = 2 ÷ 3 = 2/3.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: '9x + 4 = 3x − 8',
    steps: [
      { type: 'num', q: 'A. Après − 3x des deux côtés : ?x + 4 = −8. Le coefficient est…', ans: 6, traps: [[12, 'cote']], hint: '9 − 3.' },
      { type: 'num', q: 'B. Après − 4 : 6x = …', ans: -12, traps: [[-4, 'signe']], hint: '−8 − 4.' },
      { type: 'num', q: 'C. x = …', ans: -2, traps: [[-0.5, 'operation'], [2, 'signe']], hint: '−12 ÷ 6.' },
    ],
  },
  practice: {
    prompt: 'Résous. Écris x (entier ou fraction simplifiée).', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · Solutions entières', make(R) { return retry(R => { const a = R.int(2, 9), c = R.int(1, 8), x = R.int(-9, 9), b = nz(R, -15, 15); return mkE(a, b, c, (a - c) * x + b, 'Les x à gauche, les nombres à droite.'); }, R); } },
      { label: 'Niveau 2 · Coefficients négatifs', make(R) { return retry(R => { const a = nz(R, -9, 9), c = nz(R, -9, 9), x = nz(R, -9, 9), b = nz(R, -15, 15); return mkE(a, b, c, (a - c) * x + b, 'Attention aux signes en changeant de côté.'); }, R); } },
      { label: 'Niveau 3 · Solution fractionnaire', make(R) { return retry(R => { const a = nz(R, -9, 9), c = nz(R, -9, 9), b = nz(R, -15, 15), d = nz(R, -15, 15); if (a === c || (d - b) % (a - c) === 0) return null; return mkE(a, b, c, d, 'La solution est une fraction : simplifie.'); }, R); } },
    ],
  },
  life: {
    q: 'Deux forfaits téléphoniques : A coûte 30 DH plus 2 DH par Go, B coûte 10 DH plus 4 DH par Go. Pour combien de Go coûtent-ils pareil ? (30 + 2x = 10 + 4x)',
    ar: 'باقتان هاتفيتان: A بـ 30 درهمًا زائد 2 دراهم لكل Go، و B بـ 10 دراهم زائد 4 دراهم لكل Go. بكم Go يتساوى ثمنهما؟ (30 + 2x = 10 + 4x)',
    label: 'x', unit: 'Go', ans: 10, traps: [[20 / 6, 'cote'], [40 / 2, 'signe']],
    hint: '30 − 10 = 4x − 2x.',
  },
  check: [
    { type: 'mcq', q: 'x + 7 = 3x − 1. Que vaut x ?', ar: 'x + 7 = 3x − 1. كم يساوي x؟', options: [['4', ''], ['2', 'cote'], ['3', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '5(x − 1) = 2x + 4. x = ?', ar: '5(x − 1) = 2x + 4. x = ؟', options: [['3', ''], ['5/3', 'paren'], ['1/3', 'operation']] },
  ],
  pass: 4,
  challenge: { text: 'Résous : 3(2x − 1) − 2(x + 4) = x + 1.', label: 'x', ans: 4,
    hint: '6x − 3 − 2x − 8 = x + 1, donc 3x = 12.' },
  summary: [
    { text: 'Je regroupe les x d’un côté.', from: ['p0', 'ret0'] },
    { text: 'Je change le signe d’un terme qui change de côté.', from: ['p1', 'c2'] },
    { text: 'Je donne une solution fractionnaire simplifiée.', from: ['p2', 'c3'] },
    { text: 'Je développe avant de regrouper.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
