/* TASK:BEGIN · the only block that changes from one task to another */
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const r9 = x => Math.round(x * 1e9) / 1e9;
const grp = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');            // 45000000 → 45 000 000
// a number written from its digits and its power of ten: digits '42', p = −4 → 0,00042
function written(digits, p) {
  const int = p + 1;   // number of digits before the comma
  if (int <= 0) return '0,' + '0'.repeat(-int) + digits;
  if (int >= digits.length) return grp(digits + '0'.repeat(int - digits.length));
  return grp(digits.slice(0, int)) + ',' + digits.slice(int);
}
const mant = d => d.length > 1 ? d[0] + ',' + d.slice(1) : d;      // '42' → '4,2'
const digitsOf = R => { let d; do d = String(R.int(1, 9)) + (R.int(0, 1) ? String(R.int(1, 9)) : '') + (R.int(0, 2) ? '' : String(R.int(1, 9))); while (d.endsWith('0')); return d; };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Les puissances',
    tache: 3, total: 3,
    title: 'L’écriture scientifique',
    titleAr: 'الكتابة العلمية',
    objective: 'Écrire un très grand ou un très petit nombre sous la forme a × 10ᵖ, avec 1 ≤ a < 10.',
    objectiveAr: 'كتابة عدد كبير جدًا أو صغير جدًا على الشكل a × 10ᵖ حيث 1 ≤ a < 10.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    zeros: { fr: 'On ne compte pas seulement les zéros : on compte de combien de rangs la virgule se déplace. 45 000 000 = 4,5 × 10⁷ (7 rangs).', ar: 'لا نعدّ الأصفار فقط: نعدّ عدد المراتب التي تنتقل بها الفاصلة. 45 000 000 = 4,5 × 10⁷ (7 مراتب).' },
    chiffres: { fr: 'L’exposant n’est pas le nombre de chiffres : 4,5 × 10⁷ a 8 chiffres avant la virgule, mais l’exposant est 7.', ar: 'الأس ليس عدد الأرقام: 4,5 × 10⁷ فيه 8 أرقام قبل الفاصلة لكن الأس 7.' },
    signe: { fr: 'Un nombre plus petit que 1 a un exposant NÉGATIF : 0,00042 = 4,2 × 10⁻⁴.', ar: 'العدد الأصغر من 1 أسه سالب: 0,00042 = 4,2 × 10⁻⁴.' },
    compte: { fr: 'Compte les rangs jusqu’au premier chiffre non nul : 0,00042 → 4,2, la virgule a bougé de 4 rangs.', ar: 'عُدّ المراتب حتى أول رقم غير منعدم: 0,00042 ← 4,2، تحركت الفاصلة 4 مراتب.' },
    mantisse: { fr: 'Le nombre devant doit être entre 1 et 10 : 15 × 10⁶ = 1,5 × 10⁷. On ajuste l’exposant.', ar: 'العدد في الأمام يجب أن يكون بين 1 و 10: 15 × 10⁶ = 1,5 × 10⁷. نعدّل الأس.' },
    produit: { fr: 'En multipliant, on additionne les exposants de 10 : 10³ × 10⁵ = 10⁸.', ar: 'في الضرب نجمع أسس 10: 10³ × 10⁵ = 10⁸.' },
  },
  keywords: [
    { fr: 'Écriture scientifique', ar: 'الكتابة العلمية', def: 'a × 10ᵖ avec 1 ≤ a < 10 et p entier relatif.', ex: '3,2 × 10⁵' },
    { fr: 'Mantisse', ar: 'الجزء العشري', def: 'Le nombre a, un seul chiffre non nul avant la virgule.', ex: '3,2' },
    { fr: 'Puissance de 10', ar: 'قوة العدد 10', def: '10ᵖ : 1 suivi de p zéros si p > 0.', ex: '10⁵ = 100 000' },
    { fr: '10 négatif', ar: 'قوة 10 السالبة', def: '10⁻ᵖ = 0,0…01 avec p chiffres après la virgule.', ex: '10⁻³ = 0,001' },
    { fr: 'Ordre de grandeur', ar: 'رتبة القدر', def: 'La puissance de 10 la plus proche.', ex: '4,5 × 10⁷ ≈ 10⁷' },
    { fr: 'Décaler la virgule', ar: 'إزاحة الفاصلة', def: 'Chaque rang correspond à un facteur 10.', ex: '320 = 3,2 × 10²' },
  ],
  prepare: [
    { q: '10⁴ = ?', ar: '10⁴ = ؟', options: [['10 000', ''], ['40', 'produit'], ['1 000', 'zeros']] },
    { q: '3,7 × 100 = ?', ar: '3,7 × 100 = ؟', options: [['370', ''], ['3,700', 'zeros'], ['0,037', 'signe']] },
    { q: '10⁻² = ?', ar: '10⁻² = ؟', options: [['0,01', ''], ['−100', 'signe'], ['0,001', 'compte']] },
  ],
  target: {
    task: 'Écrire un nombre en écriture scientifique et calculer avec cette écriture.',
    ar: 'كتابة عدد بالكتابة العلمية والحساب بها.',
    criteria: ['Je place la virgule après le premier chiffre non nul.', 'Je compte les rangs : positif pour un grand nombre, négatif pour un nombre < 1.', 'Dans un calcul, je ramène la mantisse entre 1 et 10.'],
    method: ['Repérer le premier chiffre non nul.', 'Écrire a avec un seul chiffre avant la virgule.', 'Compter de combien de rangs la virgule a bougé : c’est |p|.', 'Le signe de p : + si le nombre est ≥ 10, − s’il est < 1.'],
  },
  retiens: [
    { title: 'Grands nombres', ar: 'الأعداد الكبيرة', lines: ['On déplace la virgule vers la gauche jusqu’après le premier chiffre.', 'Chaque rang compte pour un facteur 10 : l’exposant est positif.', '58 000 = 5,8 × 10⁴.'],
      check: { q: '730 000 = 7,3 × 10ᵖ. p = ?', ar: '730 000 = 7,3 × 10ᵖ. p = ؟', options: [['5', ''], ['4', 'zeros'], ['6', 'chiffres']] } },
    { title: 'Petits nombres', ar: 'الأعداد الصغيرة', lines: ['On déplace la virgule vers la droite jusqu’après le premier chiffre non nul.', 'L’exposant est négatif.', '0,0063 = 6,3 × 10⁻³.'],
      check: { q: '0,09 = 9 × 10ᵖ. p = ?', ar: '0,09 = 9 × 10ᵖ. p = ؟', options: [['−2', ''], ['2', 'signe'], ['−1', 'compte']] },
      blanks: [
        { text: 'Dans l’écriture scientifique, le nombre devant est {0}.', answers: [0], code: 'mantisse' },
        { text: '0,005 = 5 × 10{0}.', answers: [2], code: 'signe' },
        { text: '2 × 10³ × 4 × 10⁵ = 8 × 10{0}.', answers: [4], code: 'produit' },
      ],
      bank: ['entre 1 et 10', 'plus grand que 10', '⁻³', '³', '⁸', '¹⁵'] },
  ],
  example: {
    intro: 'Écrire en écriture scientifique :', expr: '0,000 507',
    methods: [
      { name: 'Compter les rangs', ar: 'عدّ المراتب', steps: [
        { predict: { q: 'Quelle sera la mantisse ?', options: [['5,07', ''], ['507', 'mantisse'], ['0,507', 'mantisse']] }, op: 'mantisse', lines: ['a = 5,07'], why: 'Un seul chiffre non nul avant la virgule.' },
        { predict: { q: 'De combien de rangs la virgule bouge-t-elle ?', options: [['4', ''], ['3', 'compte'], ['6', 'chiffres']] }, op: '4 rangs', lines: ['0,000 507 → 5,07 : 4 rangs vers la droite'], why: '0,0005 07 : il faut passer les quatre chiffres 0, 0, 0, 5.' },
        { predict: { q: 'Le signe de p ?', options: [['négatif, le nombre est < 1', ''], ['positif', 'signe']] }, op: 'signe', lines: ['p = −4'], why: 'Un nombre plus petit que 1.' },
        { lines: ['0,000 507 = 5,07 × 10⁻⁴'], why: 'Vérification : 5,07 ÷ 10 000 = 0,000 507.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '6 200 000 = 6,2 × 10⁵', ar: '6 200 000 = 6,2 × 10⁵', truth: false, code: 'zeros', why: 'la virgule bouge de 6 rangs : 6,2 × 10⁶.' },
    { claim: '0,7 = 7 × 10⁻¹', ar: '0,7 = 7 × 10⁻¹', truth: true, code: 'signe', why: '7 ÷ 10 = 0,7.' },
    { claim: '32 × 10⁴ est une écriture scientifique.', ar: '32 × 10⁴ كتابة علمية.', truth: false, code: 'mantisse', why: '32 n’est pas entre 1 et 10 : 3,2 × 10⁵.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble en écriture scientifique :', expr: '(3 × 10⁴) × (5 × 10²)',
    steps: [
      { type: 'num', q: 'A. 3 × 5 = …', ans: 15, traps: [[8, 'produit']], hint: 'On multiplie les mantisses.' },
      { type: 'num', q: 'B. 10⁴ × 10² = 10ᵏ. k = …', ans: 6, traps: [[8, 'produit']], hint: 'On additionne les exposants.' },
      { type: 'num', q: 'C. 15 × 10⁶ = 1,5 × 10ᵖ. p = …', ans: 7, traps: [[6, 'mantisse'], [5, 'mantisse']], hint: '15 = 1,5 × 10.' },
    ],
  },
  practice: {
    prompt: 'Donne l’exposant p.', newLabel: 'Nouveau nombre',
    levels: [
      { label: 'Niveau 1 · Grands nombres', make(R) {
        const d = digitsOf(R), p = R.int(d.length, 9);
        return numQ({ expr: `${written(d, p)} = ${mant(d)} × 10ᵖ`, label: 'p', ans: p, traps: [[p + 1 - d.length, 'zeros'], [p + 1, 'chiffres']], hint: 'Compte de combien de rangs la virgule va vers la gauche.' });
      } },
      { label: 'Niveau 2 · Petits nombres', make(R) {
        const d = digitsOf(R), p = -R.int(1, 7);
        return numQ({ expr: `${written(d, p)} = ${mant(d)} × 10ᵖ`, label: 'p', ans: p, traps: [[-p, 'signe'], [p + 1, 'compte'], [p - 1, 'compte']], hint: 'Le nombre est plus petit que 1 : p est négatif.' });
      } },
      { label: 'Niveau 3 · Produits', make(R) {
        let a, b; do { a = R.int(2, 9); b = R.int(2, 9); } while (a * b < 10);
        const m = R.int(-5, 8), n = R.int(-5, 8), prod = a * b, ok = m + n + 1;
        return numQ({ expr: `(${a} × 10${sup(m)}) × (${b} × 10${sup(n)}) = ${String(prod / 10).replace('.', ',')} × 10ᵖ`, label: 'p', ans: ok, traps: [[m + n, 'mantisse'], [m * n + 1, 'produit']], hint: `${a} × ${b} = ${prod} = ${String(prod / 10).replace('.', ',')} × 10.` });
      } },
    ],
  },
  life: {
    q: 'La distance Terre-Soleil est d’environ 150 000 000 km. En écriture scientifique : 1,5 × 10ᵖ km. Combien vaut p ?',
    ar: 'المسافة بين الأرض والشمس حوالي 150 000 000 km. بالكتابة العلمية: 1,5 × 10ᵖ km. كم يساوي p؟',
    label: 'p', ans: 8, traps: [[7, 'zeros'], [9, 'chiffres']],
    hint: '150 000 000 → 1,5 : la virgule bouge de 8 rangs.',
  },
  check: [
    { type: 'mcq', q: 'Laquelle est une écriture scientifique ?', ar: 'أيها كتابة علمية؟', options: [['7,02 × 10⁻³', ''], ['70,2 × 10⁻⁴', 'mantisse'], ['0,702 × 10⁻²', 'mantisse']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le diamètre d’un cheveu est environ 7 × 10⁻⁵ m. En décimal :', ar: 'قطر شعرة حوالي 7 × 10⁻⁵ m. بالكتابة العشرية:', options: [['0,000 07 m', ''], ['0,000 007 m', 'compte'], ['700 000 m', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Un quotient en écriture scientifique : 8 × 10³ divisé par 4 × 10⁻²  = 2 × 10ᵖ.', label: 'p', ans: 5,
    hint: '8 ÷ 4 = 2, et 10³ ÷ 10⁻² = 10³⁻⁽⁻²⁾.' },
  summary: [
    { text: 'J’écris un grand nombre en écriture scientifique.', from: ['p0', 'ret0'] },
    { text: 'J’écris un petit nombre avec un exposant négatif.', from: ['p1', 'c2'] },
    { text: 'Je calcule un produit et j’ajuste la mantisse.', from: ['p2', 'c3'] },
    { text: 'Je reconnais une écriture scientifique.', from: ['c1', 'c0'] },
  ],
};
/* TASK:END */
