/* TASK:BEGIN · the only block that changes from one task to another */
const coef = (a, v = 'x') => a === 1 ? v : a === -1 ? '−' + v : (a < 0 ? '−' + -a : a) + v;   // 3x, x, −x
const sgn = n => n < 0 ? `− ${-n}` : `+ ${n}`;
const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Identités remarquables',
    tache: 1, total: 3,
    title: 'Développer (a + b)² et (a − b)²',
    titleAr: 'نشر (a + b)² و (a − b)²',
    objective: 'Développer un carré de somme ou de différence sans oublier le double produit, et s’en servir pour calculer de tête.',
    objectiveAr: 'نشر مربع مجموع أو فرق دون نسيان ضعف الجداء، واستعماله للحساب الذهني.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    double: { fr: 'Tu as oublié le double produit : (a + b)² = a² + 2ab + b², pas a² + b². (3 + 4)² = 49, alors que 3² + 4² = 25.', ar: 'نسيت ضعف الجداء: (a + b)² = a² + 2ab + b² وليس a² + b². (3 + 4)² = 49 بينما 3² + 4² = 25.' },
    deux: { fr: 'Le terme du milieu est 2ab : n’oublie pas le facteur 2. (x + 5)² = x² + 10x + 25.', ar: 'الحد الأوسط هو 2ab: لا تنس العامل 2. (x + 5)² = x² + 10x + 25.' },
    signe: { fr: 'Dans (a − b)², le double produit est négatif mais b² reste positif : (x − 3)² = x² − 6x + 9.', ar: 'في (a − b)² يكون ضعف الجداء سالبًا لكن b² يبقى موجبًا: (x − 3)² = x² − 6x + 9.' },
    carre: { fr: 'Le carré de 3x est 9x² : on élève le coefficient aussi. (3x)² = 3x × 3x.', ar: 'مربع 3x هو 9x²: نرفع المعامل أيضًا. (3x)² = 3x × 3x.' },
    puissance: { fr: '(a + b)² = (a + b)(a + b) : on ne distribue pas le carré.', ar: '(a + b)² = (a + b)(a + b): لا نوزع المربع.' },
  },
  keywords: [
    { fr: 'Développer', ar: 'نشر', def: 'Transformer un produit en somme.', ex: '(x + 2)² = x² + 4x + 4' },
    { fr: 'Carré d’une somme', ar: 'مربع مجموع', def: '(a + b)² = a² + 2ab + b².', ex: '(x + 3)² = x² + 6x + 9' },
    { fr: 'Carré d’une différence', ar: 'مربع فرق', def: '(a − b)² = a² − 2ab + b².', ex: '(x − 3)² = x² − 6x + 9' },
    { fr: 'Double produit', ar: 'ضعف الجداء', def: 'Le terme 2ab.', ex: '2 × x × 3 = 6x' },
    { fr: 'Réduire', ar: 'تبسيط', def: 'Regrouper les termes semblables.', ex: '3x + 3x = 6x' },
    { fr: 'Identité', ar: 'متطابقة', def: 'Une égalité vraie pour toutes les valeurs.', ex: '(a + b)² = a² + 2ab + b²' },
  ],
  prepare: [
    { q: '(4x)² = ?', ar: '(4x)² = ؟', options: [['16x²', ''], ['4x²', 'carre'], ['8x', 'carre']] },
    { q: 'Développe 3(x + 2).', ar: 'انشر 3(x + 2).', options: [['3x + 6', ''], ['3x + 2', 'puissance']] },
    { q: '2 × 5 × 3x = ?', ar: '2 × 5 × 3x = ؟', options: [['30x', ''], ['15x', 'deux'], ['10x', 'deux']] },
  ],
  target: {
    task: 'Développer et réduire (a + b)² et (a − b)², puis calculer de tête avec ces identités.',
    ar: 'نشر وتبسيط (a + b)² و (a − b)²، ثم الحساب الذهني بهما.',
    criteria: ['Je repère a et b.', 'J’écris les trois termes a², 2ab et b², avec le bon signe.', 'J’élève les coefficients au carré.'],
    method: ['Repérer a et b dans (a ± b)².', 'Calculer a² (coefficient au carré).', 'Calculer 2ab, avec le signe + ou −.', 'Calculer b², toujours positif.'],
  },
  retiens: [
    { title: 'Les deux identités', ar: 'المتطابقتان', lines: ['(a + b)² = a² + 2ab + b².', '(a − b)² = a² − 2ab + b².', 'Pourquoi : (a + b)² = (a + b)(a + b) = a² + ab + ba + b².'],
      check: { q: '(x + 4)² = ?', ar: '(x + 4)² = ؟', options: [['x² + 8x + 16', ''], ['x² + 16', 'double'], ['x² + 4x + 16', 'deux']] } },
    { title: 'Avec des coefficients', ar: 'مع المعاملات', lines: ['(2x − 5)² : a = 2x, b = 5.', 'a² = 4x², 2ab = 2 × 2x × 5 = 20x, b² = 25.', '(2x − 5)² = 4x² − 20x + 25.'],
      check: { q: '(3x − 1)² = ?', ar: '(3x − 1)² = ؟', options: [['9x² − 6x + 1', ''], ['9x² − 6x − 1', 'signe'], ['3x² − 6x + 1', 'carre']] },
      blanks: [
        { text: 'Dans (a + b)², le terme du milieu est {0}.', answers: [0], code: 'deux' },
        { text: 'Dans (x − 6)², le dernier terme est {0}.', answers: [2], code: 'signe' },
        { text: '(5x)² = {0}.', answers: [4], code: 'carre' },
      ],
      bank: ['2ab', 'ab', '+ 36', '− 36', '25x²', '5x²'] },
  ],
  example: {
    intro: 'Développer :', expr: '(3x − 4)²',
    methods: [
      { name: 'Trois termes', ar: 'ثلاثة حدود', steps: [
        { predict: { q: 'a et b ?', options: [['a = 3x, b = 4', ''], ['a = 3, b = 4', 'carre']] }, op: 'a, b', lines: ['(3x − 4)² = (3x)² − 2 × 3x × 4 + 4²'], why: 'Carré d’une différence.' },
        { predict: { q: '(3x)² = ?', options: [['9x²', ''], ['3x²', 'carre']] }, op: 'a²', lines: ['= 9x² − 2 × 3x × 4 + 4²'], why: '3 × 3 = 9.' },
        { predict: { q: '2 × 3x × 4 = ?', options: [['24x', ''], ['12x', 'deux']] }, op: '2ab', lines: ['= 9x² − 24x + 16'], why: 'Le double produit, avec le signe −. Et 4² = 16, positif.' },
        { lines: ['(3x − 4)² = 9x² − 24x + 16'], why: 'Vérification avec x = 1 : (−1)² = 1 et 9 − 24 + 16 = 1.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(x + 7)² = x² + 49', ar: '(x + 7)² = x² + 49', truth: false, code: 'double', why: 'il manque 14x : x² + 14x + 49.' },
    { claim: '(x − 2)² = x² − 4x + 4', ar: '(x − 2)² = x² − 4x + 4', truth: true, code: 'signe', why: 'a² − 2ab + b².' },
    { claim: '(2x + 1)² = 2x² + 4x + 1', ar: '(2x + 1)² = 2x² + 4x + 1', truth: false, code: 'carre', why: '(2x)² = 4x².' },
  ],
  ensemble: {
    intro: 'Calculons 99² de tête :', expr: '99² = (100 − 1)²',
    steps: [
      { type: 'num', q: 'A. 100² = …', ans: 10000, traps: [[200, 'deux']], hint: '100 × 100.' },
      { type: 'num', q: 'B. 2 × 100 × 1 = …', ans: 200, traps: [[100, 'deux']], hint: 'Le double produit.' },
      { type: 'num', q: 'C. 99² = 10 000 − 200 + 1 = …', ans: 9801, traps: [[9999, 'double'], [9799, 'signe'], [10001, 'double']], hint: '10 000 − 200 = 9 800, puis + 1.' },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · (x ± n)²', make(R) {
        const n = R.int(1, 12) * R.pick([1, -1]), ask = R.pick(['b', 'c']);
        const ans = ask === 'b' ? 2 * n : n * n;
        return numQ({ expr: `(x ${sgn(n)})² = x² + bx + c`, label: ask, ans, traps: ask === 'b' ? [[0, 'double'], [n, 'deux'], [-2 * n, 'signe']] : [[-n * n, 'signe'], [2 * n, 'deux'], [Math.abs(n), 'carre']], hint: ask === 'b' ? 'b est le double produit 2 × x × n, avec son signe.' : 'c = n², toujours positif.' });
      } },
      { label: 'Niveau 2 · (ax ± n)²', make(R) {
        const a = R.int(2, 7), n = R.int(1, 9) * R.pick([1, -1]), ask = R.pick(['a', 'b']);
        const ans = ask === 'a' ? a * a : 2 * a * n;
        return numQ({ expr: `(${a}x ${sgn(n)})² = ${ask === 'a' ? 'a' : a * a}x² + ${ask === 'b' ? 'b' : 2 * a * n}x + ${n * n}`.replace('+ -', '− '), label: ask, ans,
          traps: ask === 'a' ? [[a, 'carre'], [2 * a, 'carre']] : [[a * n, 'deux'], [-2 * a * n, 'signe'], [0, 'double']], hint: ask === 'a' ? `(${a}x)² = ${a}x × ${a}x.` : `2 × ${a}x × ${Math.abs(n)}, avec le signe.` });
      } },
      { label: 'Niveau 3 · Calcul mental', make(R) {
        const base = R.pick([10, 20, 30, 50, 100, 200]), d = R.int(1, base >= 100 ? 5 : 3) * R.pick([1, -1]), N = base + d;
        return numQ({ expr: `${grp(N)}² = (${base} ${sgn(d)})²`, label: `${N}²`, ans: N * N, traps: [[base * base + d * d, 'double'], [base * base + base * d + d * d, 'deux'], [base * base + 2 * base * d - d * d, 'signe']], hint: `${base}² ${sgn(2 * base * d)} + ${d * d}.` });
      } },
    ],
  },
  life: {
    q: 'Un carré de terrain de côté x m est agrandi de 3 m sur chaque côté. Son aire devient (x + 3)² = x² + bx + 9. Combien vaut b ?',
    ar: 'أرض مربعة ضلعها x m زيد في ضلعها 3 m. مساحتها تصبح (x + 3)² = x² + bx + 9. كم يساوي b؟',
    label: 'b', ans: 6, traps: [[0, 'double'], [3, 'deux']],
    hint: 'Le double produit : 2 × x × 3.',
  },
  check: [
    { type: 'mcq', q: '(a − b)² = ?', ar: '(a − b)² = ؟', options: [['a² − 2ab + b²', ''], ['a² − b²', 'double'], ['a² − 2ab − b²', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(5x + 2)² = ?', ar: '(5x + 2)² = ؟', options: [['25x² + 20x + 4', ''], ['25x² + 10x + 4', 'deux'], ['5x² + 20x + 4', 'carre']] },
  ],
  pass: 4,
  challenge: { text: 'Développe et réduis A = (x + 3)² − (x − 3)². A = kx.', label: 'k', ans: 12,
    hint: '(x² + 6x + 9) − (x² − 6x + 9).' },
  summary: [
    { text: 'Je développe (x ± n)² avec le double produit.', from: ['p0', 'ret0'] },
    { text: 'J’élève les coefficients au carré.', from: ['p1', 'c2'] },
    { text: 'Je calcule de tête un carré proche d’un nombre rond.', from: ['p2', 'c3'] },
    { text: 'Je garde b² positif dans (a − b)².', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
