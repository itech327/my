/* TASK:BEGIN · the only block that changes from one task to another */
const ax = a => a === 1 ? 'x' : a + 'x';

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Identités remarquables',
    tache: 3, total: 3,
    title: 'Factoriser avec les identités remarquables',
    titleAr: 'التعميل بالمتطابقات الهامة',
    objective: 'Reconnaître a² − b², a² + 2ab + b² et a² − 2ab + b², et les écrire sous forme de produit.',
    objectiveAr: 'التعرف على a² − b² و a² + 2ab + b² و a² − 2ab + b²، وكتابتها على شكل جداء.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    racine: { fr: 'Dans la forme factorisée, on écrit a et b, pas a² et b² : x² − 49 = (x − 7)(x + 7), car 49 = 7².', ar: 'في الشكل المعمل نكتب a و b وليس a² و b²: x² − 49 = (x − 7)(x + 7) لأن 49 = 7².' },
    moitie: { fr: 'b n’est pas la moitié de b² : 36 = 6², donc b = 6 (pas 18).', ar: 'b ليس نصف b²: 36 = 6²، إذن b = 6 (وليس 18).' },
    double: { fr: 'Dans a² + 2ab + b², le terme du milieu est 2ab : pour x² + 10x + 25, 2 × x × 5 = 10x, donc b = 5 et non 10.', ar: 'في a² + 2ab + b² الحد الأوسط هو 2ab: في x² + 10x + 25 لدينا 2 × x × 5 = 10x، إذن b = 5 وليس 10.' },
    signe: { fr: 'Le signe du terme du milieu donne la forme : − 2ab → (a − b)², + 2ab → (a + b)².', ar: 'إشارة الحد الأوسط تحدد الشكل: − 2ab ← (a − b)²، و + 2ab ← (a + b)².' },
    somme: { fr: 'a² + b² ne se factorise pas avec les identités : x² + 9 n’est pas (x + 3)².', ar: 'a² + b² لا يُعمَّل بالمتطابقات: x² + 9 ليس (x + 3)².' },
    carre: { fr: '9x² = (3x)² : la racine du coefficient. a = 3x, pas 9x.', ar: '9x² = (3x)²: جذر المعامل. a = 3x وليس 9x.' },
  },
  keywords: [
    { fr: 'Factoriser', ar: 'تعميل', def: 'Transformer une somme en produit.', ex: 'x² − 4 = (x − 2)(x + 2)' },
    { fr: 'Différence de carrés', ar: 'فرق مربعين', def: 'a² − b² = (a − b)(a + b).', ex: 'x² − 16' },
    { fr: 'Carré parfait', ar: 'مربع كامل', def: 'a² ± 2ab + b² = (a ± b)².', ex: 'x² + 6x + 9 = (x + 3)²' },
    { fr: 'Reconnaître b', ar: 'التعرف على b', def: 'b est la racine du terme constant.', ex: 'b = 5 pour 25' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Redévelopper le produit pour retrouver la somme.', ex: '(x + 3)² = x² + 6x + 9' },
    { fr: 'Facteur', ar: 'عامل', def: 'Chaque parenthèse du produit.', ex: '(x − 2) et (x + 2)' },
  ],
  prepare: [
    { q: '81 = ?²', ar: '81 = ?²', options: [['9', ''], ['40,5', 'moitie'], ['27', 'racine']] },
    { q: '49x² = (?)²', ar: '49x² = (?)²', options: [['7x', ''], ['49x', 'carre'], ['24,5x', 'moitie']] },
    { q: 'Développe (x − 4)².', ar: 'انشر (x − 4)².', options: [['x² − 8x + 16', ''], ['x² − 16', 'double'], ['x² + 8x + 16', 'signe']] },
  ],
  target: {
    task: 'Factoriser une expression en reconnaissant une identité remarquable.',
    ar: 'تعميل تعبير بالتعرف على متطابقة هامة.',
    criteria: ['Je reconnais la forme : deux termes avec −, ou trois termes.', 'Je trouve a et b en prenant les racines des carrés.', 'Je vérifie le terme du milieu (2ab) et je redéveloppe.'],
    method: ['Compter les termes : 2 → a² − b² ; 3 → carré parfait.', 'Trouver a et b (racines).', 'Trois termes : vérifier que le milieu vaut 2ab, et lire son signe.', 'Écrire le produit, puis vérifier en développant.'],
  },
  retiens: [
    { title: 'Différence de carrés', ar: 'فرق مربعين', lines: ['a² − b² = (a − b)(a + b).', 'x² − 64 = (x − 8)(x + 8).', '25x² − 1 = (5x − 1)(5x + 1).'],
      check: { q: 'x² − 100 = ?', ar: 'x² − 100 = ؟', options: [['(x − 10)(x + 10)', ''], ['(x − 50)(x + 50)', 'moitie'], ['(x − 10)²', 'signe']] } },
    { title: 'Carrés parfaits', ar: 'المربعات الكاملة', lines: ['a² + 2ab + b² = (a + b)².', 'a² − 2ab + b² = (a − b)².', 'x² − 14x + 49 : 49 = 7², et 2 × x × 7 = 14x, donc (x − 7)².'],
      check: { q: 'x² + 12x + 36 = ?', ar: 'x² + 12x + 36 = ؟', options: [['(x + 6)²', ''], ['(x + 12)²', 'double'], ['(x − 6)²', 'signe']] },
      blanks: [
        { text: 'x² − 81 = (x − 9)({0}).', answers: [0], code: 'racine' },
        { text: 'x² − 6x + 9 = {0}.', answers: [2], code: 'signe' },
        { text: 'x² + 25 {0} avec une identité.', answers: [5], code: 'somme' },
      ],
      bank: ['x + 9', 'x + 81', '(x − 3)²', '(x + 3)²', 'se factorise', 'ne se factorise pas'] },
  ],
  example: {
    intro: 'Factoriser :', expr: '9x² − 30x + 25',
    methods: [
      { name: 'Reconnaître', ar: 'التعرف', steps: [
        { predict: { q: 'Quelle forme ?', options: [['trois termes : un carré parfait', ''], ['a² − b²', 'somme']] }, op: 'forme', lines: ['9x² = (3x)²   et   25 = 5²'], why: 'Le premier et le dernier terme sont des carrés.' },
        { predict: { q: 'Le milieu 30x vaut-il 2 × 3x × 5 ?', options: [['Oui : 30x', ''], ['Non', 'double']] }, op: '2ab', lines: ['2 × 3x × 5 = 30x'], why: 'C’est bien le double produit.' },
        { predict: { q: 'Avec le signe − devant 30x, on écrit…', options: [['(3x − 5)²', ''], ['(3x + 5)²', 'signe'], ['(9x − 25)²', 'racine']] }, op: 'signe', lines: ['9x² − 30x + 25 = (3x − 5)²'], why: '− 2ab → (a − b)².' },
        { lines: ['9x² − 30x + 25 = (3x − 5)²'], why: 'Vérification : (3x − 5)² = 9x² − 30x + 25.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'x² − 36 = (x − 18)(x + 18)', ar: 'x² − 36 = (x − 18)(x + 18)', truth: false, code: 'moitie', why: '36 = 6² : (x − 6)(x + 6).' },
    { claim: 'x² + 8x + 16 = (x + 4)²', ar: 'x² + 8x + 16 = (x + 4)²', truth: true, code: 'double', why: '2 × x × 4 = 8x.' },
    { claim: 'x² + 16 = (x + 4)²', ar: 'x² + 16 = (x + 4)²', truth: false, code: 'somme', why: '(x + 4)² = x² + 8x + 16.' },
  ],
  ensemble: {
    intro: 'Factorisons ensemble :', expr: '4x² − 49 = (ax − b)(ax + b)',
    steps: [
      { type: 'mcq', q: 'A. Quelle identité ?', options: [['a² − b²', ''], ['(a − b)²', 'signe']] },
      { type: 'num', q: 'B. 4x² = (ax)². a = …', ans: 2, traps: [[4, 'carre']], hint: '2 × 2 = 4.' },
      { type: 'num', q: 'C. 49 = b². b = …', ans: 7, traps: [[49, 'racine'], [24.5, 'moitie']], hint: '7 × 7 = 49.' },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · x² − b²', make(R) {
        const b = R.int(2, 15);
        return numQ({ expr: `x² − ${b * b} = (x − b)(x + b)`, label: 'b', ans: b, traps: [[b * b, 'racine'], [b * b / 2, 'moitie']], hint: `Quel nombre au carré donne ${b * b} ?` });
      } },
      { label: 'Niveau 2 · x² ± 2bx + b²', make(R) {
        const b = R.int(2, 12), s = R.pick(['+', '−']);
        return numQ({ expr: `x² ${s} ${2 * b}x + ${b * b} = (x ${s} b)²`, label: 'b', ans: b, traps: [[2 * b, 'double'], [b * b, 'racine'], [b * b / 2, 'moitie']], hint: `${b * b} = b², et ${2 * b}x = 2 × x × b.` });
      } },
      { label: 'Niveau 3 · Avec un coefficient', make(R) {
        const a = R.int(2, 7), b = R.int(1, 9), kind = R.pick(['diff', 'sq']);
        if (kind === 'diff') return numQ({ expr: `${a * a}x² − ${b * b} = (ax − ${b})(ax + ${b})`, label: 'a', ans: a, traps: [[a * a, 'carre'], [a * a / 2, 'moitie']], hint: `${a * a}x² = (ax)².` });
        return numQ({ expr: `${a * a}x² + ${2 * a * b}x + ${b * b} = (${ax(a)} + b)²`, label: 'b', ans: b, traps: [[b * b, 'racine'], [2 * a * b, 'double'], [2 * b, 'double']], hint: `${b * b} = b².` });
      } },
    ],
  },
  life: {
    q: 'Un carré de côté x m auquel on enlève un carré de 3 m de côté a une aire x² − 9. On l’écrit (x − 3)(x + b). Combien vaut b ?',
    ar: 'مربع ضلعه x m نزيل منه مربعًا ضلعه 3 m فتصبح المساحة x² − 9. نكتبها (x − 3)(x + b). كم يساوي b؟',
    label: 'b', ans: 3, traps: [[9, 'racine'], [4.5, 'moitie']],
    hint: 'a² − b² = (a − b)(a + b).',
  },
  check: [
    { type: 'mcq', q: 'Laquelle ne se factorise pas avec une identité remarquable ?', ar: 'أيها لا يُعمَّل بمتطابقة هامة؟', options: [['x² + 4', ''], ['x² − 4', 'somme'], ['x² + 4x + 4', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '16x² − 24x + 9 = ?', ar: '16x² − 24x + 9 = ؟', options: [['(4x − 3)²', ''], ['(4x + 3)²', 'signe'], ['(16x − 9)²', 'racine']] },
  ],
  pass: 4,
  challenge: { text: 'Factorise A = (x + 1)² − 25 = (x + 1 − 5)(x + 1 + 5) = (x − 4)(x + k). Combien vaut k ?', label: 'k', ans: 6,
    hint: 'a = x + 1 et b = 5.' },
  summary: [
    { text: 'Je factorise une différence de carrés.', from: ['p0', 'ret0'] },
    { text: 'Je reconnais un carré parfait et son signe.', from: ['p1', 'c2'] },
    { text: 'Je factorise avec un coefficient devant x².', from: ['p2', 'c3'] },
    { text: 'Je sais que a² + b² ne se factorise pas.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
