/* TASK:BEGIN · the only block that changes from one task to another */
const FREE = [2, 3, 5, 6, 7, 10, 11];
const kr = (k, m) => (k === 1 ? '' : k) + '√' + m;
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Ordre et comparaison',
    tache: 1, total: 3,
    title: 'Comparer des nombres avec des racines carrées',
    titleAr: 'مقارنة أعداد فيها جذور مربعة',
    objective: 'Comparer des nombres comme 3√2 et 2√5 en les écrivant sous un seul radical, et placer √n entre deux entiers.',
    objectiveAr: 'مقارنة أعداد مثل 3√2 و 2√5 بكتابتها تحت جذر واحد، ووضع √n بين عددين صحيحين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    carre: { fr: 'Pour faire entrer k sous le radical, on l’élève au carré : 3√2 = √(9 × 2) = √18, pas √6.', ar: 'لإدخال k تحت الجذر نرفعه للمربع: 3√2 = √(9 × 2) = √18 وليس √6.' },
    somme: { fr: 'On multiplie sous le radical, on n’additionne pas : 3√2 = √(3² × 2).', ar: 'نضرب تحت الجذر ولا نجمع: 3√2 = √(3² × 2).' },
    compare: { fr: 'Pour des nombres positifs, le plus grand a le plus grand carré : √20 > √18, donc 2√5 > 3√2.', ar: 'في الأعداد الموجبة الأكبر له المربع الأكبر: √20 > √18 إذن 2√5 > 3√2.' },
    coef: { fr: 'On ne compare pas seulement les nombres devant : 3√2 < 2√5 même si 3 > 2.', ar: 'لا نقارن المعاملين فقط: 3√2 < 2√5 رغم أن 3 > 2.' },
    moitie: { fr: 'La racine n’est pas la moitié : √40 est entre 6 et 7, car 6² = 36 et 7² = 49.', ar: 'الجذر ليس النصف: √40 بين 6 و 7 لأن 6² = 36 و 7² = 49.' },
    encadre: { fr: 'Cherche les deux carrés qui entourent n : k² ≤ n < (k + 1)², alors k ≤ √n < k + 1.', ar: 'ابحث عن المربعين اللذين يحيطان بـ n: k² ≤ n < (k + 1)² إذن k ≤ √n < k + 1.' },
  },
  keywords: [
    { fr: 'Comparer', ar: 'قارن', def: 'Dire lequel est le plus grand.', ex: '√20 > √18' },
    { fr: 'Faire entrer sous le radical', ar: 'الإدخال تحت الجذر', def: 'k√m = √(k² × m) pour k ≥ 0.', ex: '2√5 = √20' },
    { fr: 'Ordre et carrés', ar: 'الترتيب والمربعات', def: 'Pour a, b ≥ 0 : a < b ⇔ a² < b².', ex: '√18 < √20' },
    { fr: 'Encadrer', ar: 'تأطير', def: 'Trouver deux nombres qui entourent un nombre.', ex: '6 < √40 < 7' },
    { fr: 'Carré parfait', ar: 'مربع كامل', def: 'Le carré d’un entier.', ex: '36, 49' },
    { fr: 'Partie entière', ar: 'الجزء الصحيح', def: 'Le plus grand entier inférieur ou égal.', ex: 'celle de √40 est 6' },
  ],
  prepare: [
    { q: '(3√2)² = ?', ar: '(3√2)² = ؟', options: [['18', ''], ['6', 'carre'], ['36', 'carre']] },
    { q: 'Entre quels carrés est 50 ?', ar: 'بين أي مربعين يقع 50؟', options: [['49 et 64', ''], ['25 et 100', 'moitie']] },
    { q: 'Compare √7 et √11.', ar: 'قارن √7 و √11.', options: [['√7 < √11', ''], ['√7 > √11', 'compare']] },
  ],
  target: {
    task: 'Comparer deux nombres avec des racines et encadrer √n entre deux entiers.',
    ar: 'مقارنة عددين فيهما جذور وتأطير √n بين عددين صحيحين.',
    criteria: ['J’écris chaque nombre sous un seul radical (ou je compare les carrés).', 'Je compare les nombres sous le radical.', 'Pour encadrer √n, je cherche les carrés parfaits autour de n.'],
    method: ['Faire entrer le coefficient : k√m = √(k²m).', 'Comparer k²m et l’autre nombre sous le radical.', 'Conclure avec le même ordre (nombres positifs).', 'Pour encadrer : k² ≤ n < (k + 1)².'],
  },
  retiens: [
    { title: 'Comparer avec les carrés', ar: 'المقارنة بالمربعات', lines: ['Pour a ≥ 0 et b ≥ 0 : a < b équivaut à a² < b².', '3√2 = √18 et 2√5 = √20.', '18 < 20, donc 3√2 < 2√5.'],
      check: { q: 'Compare 2√3 et √11.', ar: 'قارن 2√3 و √11.', options: [['2√3 > √11, car 12 > 11', ''], ['2√3 < √11, car 6 < 11', 'carre']] } },
    { title: 'Encadrer une racine', ar: 'تأطير جذر', lines: ['36 < 40 < 49, donc 6 < √40 < 7.', 'Les carrés parfaits : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100…', 'On peut affiner : 6,3² = 39,69 et 6,4² = 40,96, donc 6,3 < √40 < 6,4.'],
      check: { q: '√75 est entre…', ar: '√75 بين…', options: [['8 et 9', ''], ['37 et 38', 'moitie'], ['7 et 8', 'encadre']] },
      blanks: [
        { text: '4√3 = √{0}.', answers: [0], code: 'carre' },
        { text: '√30 est entre 5 et {0}.', answers: [2], code: 'encadre' },
        { text: 'Entre 5√2 et 4√3, le plus grand est {0}.', answers: [4], code: 'compare' },
      ],
      bank: ['48', '12', '6', '15', '5√2', '4√3'] },
  ],
  example: {
    intro: 'Comparer :', expr: '4√5   et   6√2',
    methods: [
      { name: 'Un seul radical', ar: 'جذر واحد', steps: [
        { predict: { q: '4√5 = √? ', options: [['√80', ''], ['√20', 'carre'], ['√9', 'somme']] }, op: '4² × 5', lines: ['4√5 = √(16 × 5) = √80'], why: 'On élève 4 au carré.' },
        { predict: { q: '6√2 = √?', options: [['√72', ''], ['√12', 'carre']] }, op: '6² × 2', lines: ['6√2 = √(36 × 2) = √72'], why: 'On élève 6 au carré.' },
        { predict: { q: 'Donc…', options: [['4√5 > 6√2', ''], ['4√5 < 6√2, car 4 < 6', 'coef']] }, op: 'comparer', lines: ['80 > 72, donc √80 > √72'], why: 'Même ordre pour des nombres positifs.' },
        { lines: ['4√5 > 6√2'], why: 'Et pourtant 4 < 6 : il faut tout faire entrer sous le radical.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '5√2 = √10', ar: '5√2 = √10', truth: false, code: 'carre', why: '5√2 = √(25 × 2) = √50.' },
    { claim: '7 < √50', ar: '7 < √50', truth: true, code: 'compare', why: '7² = 49 < 50.' },
    { claim: '√60 est entre 30 et 31.', ar: '√60 بين 30 و 31.', truth: false, code: 'moitie', why: '49 < 60 < 64 : entre 7 et 8.' },
  ],
  ensemble: {
    intro: 'Comparons ensemble :', expr: '3√7   et   8',
    steps: [
      { type: 'num', q: 'A. (3√7)² = …', ans: 63, traps: [[21, 'carre'], [10, 'somme']], hint: '9 × 7.' },
      { type: 'num', q: 'B. 8² = …', ans: 64, traps: [[16, 'carre']], hint: '8 × 8.' },
      { type: 'mcq', q: 'C. Donc…', options: [['3√7 < 8', ''], ['3√7 > 8', 'compare']] },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · Faire entrer sous le radical', make(R) {
        const k = R.int(2, 9), m = R.pick(FREE);
        return numQ({ expr: `${kr(k, m)} = √n`, label: 'n', ans: k * k * m, traps: [[k * m, 'carre'], [k * k + m, 'somme'], [k + m, 'somme']], hint: `n = ${k}² × ${m}.` });
      } },
      { label: 'Niveau 2 · Le plus grand des deux', make(R) {
        return retry(R => { const a = R.int(2, 8), b = R.int(2, 8), m = R.pick(FREE), p = R.pick(FREE); const n1 = a * a * m, n2 = b * b * p;
          if (m === p || n1 === n2 || (a > b) === (n1 > n2)) return null;       // the bigger coefficient must not give the bigger number
          const big = n1 > n2 ? [a, m] : [b, p], small = n1 > n2 ? [b, p] : [a, m];
          return numQ({ expr: `${kr(a, m)}   ;   ${kr(b, p)}`, text: 'Écris le plus grand sous la forme √n.', label: 'n', ans: Math.max(n1, n2),
            traps: [[Math.min(n1, n2), 'coef'], [big[0] * big[1], 'carre'], [small[0] * small[1], 'carre']], hint: 'Fais entrer chaque coefficient sous le radical, puis compare.' }); }, R);
      } },
      { label: 'Niveau 3 · Encadrer √n', make(R) {
        let n; do n = R.int(5, 150); while (Number.isInteger(Math.sqrt(n)));
        const k = Math.floor(Math.sqrt(n));
        return numQ({ expr: `k < √${n} < k + 1`, label: 'k', ans: k, traps: [[Math.floor(n / 2), 'moitie'], [k + 1, 'encadre'], [k - 1, 'encadre']], hint: `Cherche le carré parfait juste avant ${n}.` });
      } },
    ],
  },
  life: {
    q: 'Un tapis carré a une aire de 20 m². Son côté mesure √20 m. Entre quels entiers est-il ? Donne le plus petit, k.',
    ar: 'زربية مربعة مساحتها 20 m². طول ضلعها √20 m. بين أي عددين صحيحين يقع؟ أعط الأصغر k.',
    label: 'k', unit: 'm', ans: 4, traps: [[10, 'moitie'], [5, 'encadre']],
    hint: '16 < 20 < 25.',
  },
  check: [
    { type: 'mcq', q: 'Quel est le plus grand ?', ar: 'أيها الأكبر؟', options: [['2√7', ''], ['3√3', 'coef'], ['5', 'compare']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '√90 est entre…', ar: '√90 بين…', options: [['9 et 10', ''], ['45 et 46', 'moitie'], ['8 et 9', 'encadre']] },
  ],
  pass: 4,
  challenge: { text: 'Combien d’entiers n vérifient 3 < √n < 5 ?', label: 'Nombre d’entiers', ans: 15,
    hint: '9 < n < 25 : n va de 10 à 24.' },
  summary: [
    { text: 'Je fais entrer un coefficient sous le radical.', from: ['p0', 'ret0'] },
    { text: 'Je compare deux nombres avec des racines.', from: ['p1', 'c2'] },
    { text: 'J’encadre √n entre deux entiers.', from: ['p2', 'c3'] },
    { text: 'Je ne compare pas seulement les coefficients.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
