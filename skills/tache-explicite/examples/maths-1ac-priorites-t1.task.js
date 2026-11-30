/* TASK:BEGIN · the only block that changes from one task to another */
// expressions as nested arrays: [3, '+', 4, '×', 5]; a sub-array is a pair of parentheses
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
const flat = e => e.flatMap(x => Array.isArray(x) ? flat(x) : [x]);
function pass(t, set, rtl) {   // one pass over the operators of « set », left to right or right to left
  t = t.slice();
  if (!rtl) { for (let i = 1; i < t.length;) set.includes(t[i]) ? t.splice(i - 1, 3, OPS[t[i]](t[i - 1], t[i + 1])) : i += 2; }
  else { for (let i = t.length - 2; i > 0; i -= 2) if (set.includes(t[i])) t.splice(i - 1, 3, OPS[t[i]](t[i - 1], t[i + 1])); }
  return t;
}
// ok: the rule · gauche: everything left to right · droite: equal priority right to left · paren: parentheses ignored
function ev(e, mode = 'ok') {
  if (mode === 'paren') return ev(flat(e), 'ok');
  let t = e.map(x => Array.isArray(x) ? ev(x, mode) : x);
  t = mode === 'gauche' ? pass(t, ['×', '÷', '+', '−']) : pass(pass(t, ['×', '÷'], mode === 'droite'), ['+', '−'], mode === 'droite');
  return Math.round(t[0] * 1e6) / 1e6;
}
const txt = e => e.map(x => Array.isArray(x) ? `(${txt(x)})` : typeof x === 'number' ? nf(x) : x).join(' ');
const mk = (e, hint) => numQ({ expr: txt(e), ans: ev(e), traps: ['gauche', 'droite', 'paren'].map(m => [ev(e, m), m]), hint });
const d1 = R => R.int(5, 95) / 10;   // a decimal with one digit after the comma

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul avec entiers et décimaux',
    tache: 1, total: 3,
    title: 'Calculer une expression en respectant les priorités',
    titleAr: 'حساب تعبير عددي مع احترام أسبقية العمليات',
    objective: 'Trouver la valeur d’une expression qui mélange +, −, ×, ÷ et des parenthèses, sans se tromper d’ordre.',
    objectiveAr: 'إيجاد قيمة تعبير فيه جمع وطرح وضرب وقسمة وأقواس، دون الخطأ في ترتيب العمليات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    gauche: { fr: 'Tu as tout calculé de gauche à droite. Or × et ÷ passent avant + et −, même s’ils sont plus loin dans la ligne.', ar: 'حسبت كل شيء من اليسار إلى اليمين. لكن الضرب والقسمة يسبقان الجمع والطرح، حتى لو جاءا بعدهما في السطر.' },
    droite: { fr: 'À priorité égale, on calcule de gauche à droite : 20 − 5 + 3 = 15 + 3, et 24 ÷ 4 × 2 = 6 × 2.', ar: 'عند تساوي الأسبقية نحسب من اليسار إلى اليمين: 20 − 5 + 3 = 15 + 3، و 24 ÷ 4 × 2 = 6 × 2.' },
    paren: { fr: 'Tu as oublié les parenthèses. Ce qui est entre parenthèses se calcule en premier.', ar: 'نسيت الأقواس. ما بين الأقواس يُحسب أولًا.' },
    virgule: { fr: 'Pour additionner des décimaux, on aligne les virgules : 4,50 + 2,75. Les dixièmes avec les dixièmes.', ar: 'لجمع أعداد عشرية نضع الفواصل تحت بعضها: 4,50 + 2,75. الأعشار مع الأعشار.' },
    table: { fr: 'Revois la table de multiplication : c’est une erreur de calcul, pas de méthode.', ar: 'راجع جدول الضرب: هذا خطأ في الحساب وليس في الطريقة.' },
    oper: { fr: 'Ce n’est pas la bonne opération : lis bien le signe, ×, ÷, + ou −.', ar: 'ليست العملية المطلوبة: اقرأ الإشارة جيدًا، ضرب أو قسمة أو جمع أو طرح.' },
  },
  keywords: [
    { fr: 'Expression numérique', ar: 'تعبير عددي', def: 'Une suite de nombres et d’opérations à calculer.', ex: '7 + 2 × 5' },
    { fr: 'Priorité', ar: 'أسبقية', def: 'L’opération que l’on fait en premier.', ex: '× avant +' },
    { fr: 'Parenthèses', ar: 'أقواس', def: 'Elles entourent un calcul à faire avant tout le reste.', ex: '(8 − 3) × 2' },
    { fr: 'Produit', ar: 'جداء', def: 'Le résultat d’une multiplication.', ex: '6 × 4 = 24' },
    { fr: 'Quotient', ar: 'خارج', def: 'Le résultat d’une division.', ex: '30 ÷ 5 = 6' },
    { fr: 'Somme · Différence', ar: 'مجموع · فرق', def: 'Le résultat d’une addition, d’une soustraction.', ex: '9 + 3 = 12 · 9 − 3 = 6' },
  ],
  prepare: [
    { q: 'Calcule 6 × 7.', ar: 'احسب 6 × 7.', options: [['42', ''], ['13', 'oper'], ['36', 'table']] },
    { q: 'Calcule 4,5 + 2,75.', ar: 'احسب 4,5 + 2,75.', options: [['7,25', ''], ['6,80', 'virgule'], ['7,7', 'virgule']] },
    { q: 'Calcule 36 ÷ 4.', ar: 'احسب 36 ÷ 4.', options: [['9', ''], ['8', 'table'], ['32', 'oper']] },
  ],
  target: {
    task: 'Calculer une expression numérique en respectant les priorités des opérations.',
    ar: 'حساب تعبير عددي مع احترام أسبقية العمليات.',
    criteria: ['Je commence par les parenthèses.', 'Je fais × et ÷ avant + et −.', 'À priorité égale, je calcule de gauche à droite.'],
    method: ['Repérer les parenthèses et les calculer.', 'Faire les × et ÷, de gauche à droite.', 'Faire les + et −, de gauche à droite.', 'Réécrire la ligne après chaque calcul.'],
  },
  retiens: [
    { title: 'L’ordre des priorités', ar: 'ترتيب الأسبقية', lines: ['D’abord les calculs entre parenthèses.', 'Ensuite les multiplications et les divisions.', 'Enfin les additions et les soustractions.'],
      check: { q: 'Combien vaut 8 + 2 × 5 ?', ar: 'كم يساوي 8 + 2 × 5؟', options: [['18', ''], ['50', 'gauche']] } },
    { title: 'À priorité égale', ar: 'عند تساوي الأسبقية', lines: ['+ et − ont la même priorité : on va de gauche à droite.', '× et ÷ ont la même priorité : on va de gauche à droite.', 'Après chaque calcul, on réécrit toute la ligne avec un signe = au début.'],
      check: { q: 'Combien vaut 18 ÷ 3 × 2 ?', ar: 'كم يساوي 18 ÷ 3 × 2؟', options: [['12', ''], ['3', 'droite']] },
      blanks: [
        { text: 'Dans 7 + 3 × 2, on calcule d’abord {0}.', answers: [0], code: 'gauche' },
        { text: 'Dans 4 × (5 − 2), on calcule d’abord {0}.', answers: [4], code: 'paren' },
        { text: 'Dans 15 − 6 + 1, on calcule {0}.', answers: [2], code: 'droite' },
      ],
      bank: ['la multiplication', 'l’addition', 'de gauche à droite', 'de droite à gauche', 'la soustraction entre parenthèses'] },
  ],
  example: {
    intro: 'Calculer :', expr: '5 + 3 × (12 − 4) ÷ 6',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Par quoi commencer ?', options: [['12 − 4, entre parenthèses', ''], ['5 + 3', 'gauche'], ['3 × 12', 'paren']] }, op: '( )', lines: ['5 + 3 × (12 − 4) ÷ 6', '= 5 + 3 × 8 ÷ 6'], why: 'Les parenthèses d’abord : 12 − 4 = 8.' },
        { predict: { q: 'Il reste 5 + 3 × 8 ÷ 6. Ensuite ?', options: [['3 × 8', ''], ['5 + 3', 'gauche'], ['8 ÷ 6', 'droite']] }, op: '×', lines: ['= 5 + 24 ÷ 6'], why: '× et ÷ avant +. Entre × et ÷, on va de gauche à droite : 3 × 8 = 24.' },
        { op: '÷', lines: ['= 5 + 4'], why: 'La division passe avant l’addition : 24 ÷ 6 = 4.' },
        { lines: ['= 9'], why: 'Il ne reste qu’une addition. On a réécrit la ligne à chaque calcul.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2 + 3 × 4 = 20', ar: '2 + 3 × 4 = 20', truth: false, code: 'gauche', why: 'on fait 3 × 4 = 12 d’abord, puis 2 + 12 = 14.' },
    { claim: '20 − 5 + 3 = 18', ar: '20 − 5 + 3 = 18', truth: true, code: 'droite', why: 'de gauche à droite : 20 − 5 = 15, puis 15 + 3 = 18.' },
    { claim: '2 × (5 + 1) = 2 × 5 + 1', ar: '2 × (5 + 1) = 2 × 5 + 1', truth: false, code: 'paren', why: '2 × 6 = 12, alors que 2 × 5 + 1 = 11.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '40 − 24 ÷ 4 × 2 + (9 − 3)',
    steps: [
      { type: 'mcq', q: 'A. Que calcule-t-on en premier ?', options: [['9 − 3', ''], ['40 − 24', 'gauche'], ['4 × 2', 'droite']] },
      { type: 'num', q: 'B. 9 − 3 = …', ans: 6, hint: 'C’est le calcul entre parenthèses.' },
      { type: 'num', q: 'C. Il reste 40 − 24 ÷ 4 × 2 + 6. Calcule 24 ÷ 4 × 2.', ans: 12, traps: [[3, 'droite']], hint: 'De gauche à droite : 24 ÷ 4 d’abord.' },
      { type: 'num', q: 'D. Il reste 40 − 12 + 6. Le résultat est …', ans: 34, traps: [[22, 'droite']], hint: 'De gauche à droite : 40 − 12 d’abord.' },
    ],
  },
  practice: {
    prompt: 'Calcule en respectant les priorités.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · Sans parenthèses', make(R) {
        const b = R.int(2, 9), c = R.int(2, 9), k = R.int(2, 9);
        return R.pick([
          () => mk([R.int(2, 20), '+', b, '×', c], 'La multiplication d’abord.'),
          () => mk([b * c + R.int(2, 30), '−', b, '×', c], 'La multiplication d’abord.'),
          () => mk([R.int(2, 20), '+', c * k, '÷', c], 'La division d’abord.'),
          () => mk([b + R.int(3, 20), '−', b, '+', c], 'Même priorité : de gauche à droite.'),
          () => mk([b * k * c, '÷', b, '×', c], 'Même priorité : de gauche à droite, la division d’abord.'),
          () => mk([b, '×', c, '+', k, '×', R.int(2, 6)], 'Les deux produits d’abord, puis la somme.'),
        ])();
      } },
      { label: 'Niveau 2 · Avec parenthèses', make(R) {
        const a = R.int(2, 9), b = R.int(2, 12), c = R.int(2, 9);
        return R.pick([
          () => mk([a, '×', [b, '+', c]], 'Les parenthèses d’abord.'),
          () => mk([[a, '+', b], '×', c, '−', R.int(1, (a + b) * c - 1)], 'Les parenthèses, puis ×, puis −.'),
          () => mk([R.int(b + 1, 40), '−', [b + c, '−', c]], 'Les parenthèses d’abord.'),
          () => mk([[a * c, '+', b * c], '÷', c], 'La somme entre parenthèses, puis la division.'),
          () => mk([a, '+', b, '×', [c + R.int(2, 6), '−', c]], 'Les parenthèses, puis ×, puis +.'),
        ])();
      } },
      { label: 'Niveau 3 · Avec des décimaux', make(R) {
        const a = d1(R), b = d1(R), c = R.int(2, 6);
        return R.pick([
          () => mk([a, '+', b, '×', c], 'La multiplication d’abord. Aligne les virgules pour l’addition.'),
          () => mk([c, '×', [a, '+', b]], 'Les parenthèses d’abord.'),
          () => mk([Math.round((b * c + a) * 10) / 10, '−', b, '×', c], 'La multiplication d’abord.'),
        ])();
      } },
    ],
  },
  life: {
    q: 'Au souk, Amine achète 3 kg de pommes à 12 DH le kilo et un melon à 15 DH. Il paie avec un billet de 100 DH. Combien lui rend-on ?',
    ar: 'في السوق، اشترى أمين 3 kg تفاح بـ 12 درهما للكيلو وبطيخة بـ 15 درهما، ودفع ورقة 100 درهم. كم يُرَدّ له؟',
    label: 'Monnaie', unit: 'DH', ans: 49, traps: [[79, 'paren'], [1179, 'gauche']],
    hint: 'Écris 100 − (3 × 12 + 15) : la dépense entière entre parenthèses.',
  },
  check: [
    { type: 'mcq', q: 'Dans 6 + 4 × (8 − 3), quelle opération fait-on en premier ?', ar: 'ما العملية الأولى في 6 + 4 × (8 − 3)؟', options: [['8 − 3', ''], ['6 + 4', 'gauche'], ['4 × 8', 'paren']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel calcul donne 20 ?', ar: 'أي حساب يعطي 20؟', options: [['(2 + 3) × 4', ''], ['2 + 3 × 4', 'gauche'], ['2 × 3 + 4', 'oper']] },
  ],
  pass: 4,
  challenge: { text: 'Des parenthèses dans des parenthèses : commence par celles de l’intérieur.', expr: '3 × (2 + 4 × (10 − 7)) − 18 ÷ (5 − 2)', ans: 36,
    hint: '10 − 7 = 3, puis 2 + 4 × 3 = 14, puis 3 × 14 = 42 ; et 18 ÷ 3 = 6.' },
  summary: [
    { text: 'Je calcule d’abord entre parenthèses.', from: ['p1', 'c0'] },
    { text: 'Je fais × et ÷ avant + et −.', from: ['p0', 'ret0'] },
    { text: 'À priorité égale, je vais de gauche à droite.', from: ['ret1', 'blanks'] },
    { text: 'Je calcule aussi avec des décimaux.', from: ['p2', 'c3'] },
  ],
};
/* TASK:END */
