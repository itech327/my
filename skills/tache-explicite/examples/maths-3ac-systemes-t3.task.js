/* TASK:BEGIN · the only block that changes from one task to another */
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const num = n => (n < 0 ? '−' + -n : String(n));
const line = (m, p) => `y = ${m === 1 ? '' : m === -1 ? '−' : num(m)}x${p ? (p < 0 ? ' − ' + -p : ' + ' + p) : ''}`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Systèmes d’équations',
    tache: 3, total: 3,
    title: 'Systèmes et droites',
    titleAr: 'النظمات والمستقيمات',
    objective: 'Trouver le point d’intersection de deux droites en résolvant un système, et trouver l’équation d’une droite passant par deux points.',
    objectiveAr: 'إيجاد نقطة تقاطع مستقيمين بحل نظمة، وإيجاد معادلة مستقيم يمر من نقطتين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Attention au signe en soustrayant les deux équations.', ar: 'انتبه للإشارة عند طرح المعادلتين.' },
    membre: { fr: 'Quand on multiplie une équation, on multiplie ses deux membres.', ar: 'عند ضرب معادلة نضرب طرفيها.' },
    ordre: { fr: 'Le point s’écrit (x ; y) : l’abscisse d’abord, l’ordonnée ensuite.', ar: 'النقطة تُكتب (x ; y): الأفصول أولًا ثم الأرتوب.' },
    transp: { fr: 'Un terme qui change de membre change de signe.', ar: 'الحد الذي ينتقل إلى الطرف الآخر تتغير إشارته.' },
    verif: { fr: 'Le point commun doit vérifier les deux équations de droites.', ar: 'النقطة المشتركة يجب أن تحقق معادلتي المستقيمين.' },
    egaliser: { fr: 'Au point d’intersection, les deux y sont égaux : on écrit m x + p = m′x + p′.', ar: 'في نقطة التقاطع يتساوى y: نكتب m x + p = m′x + p′.' },
    paralleles: { fr: 'Même coefficient directeur, ordonnées à l’origine différentes : droites parallèles, aucun point commun.', ar: 'نفس المعامل الموجه وأرتوبان مختلفان: مستقيمان متوازيان بلا نقطة مشتركة.' },
    confondues: { fr: 'Mêmes m et même p : la même droite, une infinité de points communs.', ar: 'نفس m ونفس p: نفس المستقيم، عدد لا نهائي من النقط المشتركة.' },
    secantes: { fr: 'Coefficients directeurs différents : un seul point commun.', ar: 'معاملان موجهان مختلفان: نقطة مشتركة واحدة.' },
  },
  keywords: [
    { fr: 'Droite y = mx + p', ar: 'المستقيم y = mx + p', def: 'm : coefficient directeur ; p : ordonnée à l’origine.', ex: 'y = 2x − 1' },
    { fr: 'Point d’intersection', ar: 'نقطة التقاطع', def: 'Le point commun à deux droites.', ex: '(2 ; 3)' },
    { fr: 'Résolution graphique', ar: 'الحل المبياني', def: 'Lire le point commun sur le graphique.', ex: 'les droites se coupent en (2 ; 3)' },
    { fr: 'Résolution algébrique', ar: 'الحل الجبري', def: 'Résoudre le système pour avoir les valeurs exactes.', ex: 'mx + p = m′x + p′' },
    { fr: 'Passer par un point', ar: 'المرور من نقطة', def: 'Les coordonnées vérifient l’équation.', ex: 'A(1 ; 3) sur y = 2x + 1' },
    { fr: 'Inconnues m et p', ar: 'المجهولان m و p', def: 'Deux points donnent deux équations en m et p.', ex: '3 = m + p' },
  ],
  prepare: [
    { q: 'Le point (2 ; 5) est-il sur y = 3x − 1 ?', ar: 'هل النقطة (2 ; 5) تنتمي إلى y = 3x − 1؟', options: [['Oui : 6 − 1 = 5', ''], ['Non', 'verif']] },
    { q: '2x + 1 = −x + 7, donc x = …', ar: '2x + 1 = −x + 7 إذن x = …', options: [['2', ''], ['6', 'transp'], ['8', 'signe']] },
    { q: 'y = 4x + 3 et y = 4x − 2 sont…', ar: 'y = 4x + 3 و y = 4x − 2…', options: [['parallèles', ''], ['sécantes', 'paralleles']] },
  ],
  target: {
    task: 'Relier systèmes et droites : intersection et équation d’une droite.',
    ar: 'ربط النظمات بالمستقيمات: التقاطع ومعادلة مستقيم.',
    criteria: ['Pour l’intersection, j’égalise les deux expressions de y.', 'Pour une droite par deux points, j’écris deux équations en m et p.', 'Je vérifie avec les points ou les équations.'],
    method: ['Écrire le système.', 'Éliminer une inconnue.', 'Trouver la seconde.', 'Vérifier et conclure.'],
  },
  retiens: [
    { title: 'Intersection de deux droites', ar: 'تقاطع مستقيمين', lines: ['y = 2x − 1 et y = −x + 5.', '2x − 1 = −x + 5, donc 3x = 6, x = 2, puis y = 3.', 'Le point d’intersection est (2 ; 3).'],
      check: { q: 'y = x + 4 et y = 3x : x = ?', ar: 'y = x + 4 و y = 3x: x = ؟', options: [['2', ''], ['1', 'egaliser'], ['−2', 'signe']] } },
    { title: 'Droite par deux points', ar: 'مستقيم يمر من نقطتين', graph: true, lines: ['A(1 ; 3) et B(3 ; 7) sur y = mx + p.', '3 = m + p et 7 = 3m + p.', 'En soustrayant : 4 = 2m, m = 2, puis p = 1 : y = 2x + 1.'],
      blanks: [
        { text: 'Si m = m′ et p ≠ p′, les droites sont {0} et le système {1}.', answers: [1, 4], code: 'paralleles' },
        { text: 'Si m = m′ et p = p′, les droites sont {0} et le système {1}.', answers: [2, 5], code: 'confondues' },
        { text: 'Si m ≠ m′, les droites sont {0} et le système {1}.', answers: [0, 3], code: 'secantes' },
      ],
      bank: ['sécantes', 'parallèles', 'confondues', 'a une seule solution', 'n’a pas de solution', 'a une infinité de solutions'] },
  ],
  example: {
    intro: 'Trouver la droite y = mx + p qui passe par :', expr: 'A(2 ; 1)   et   B(5 ; 10)',
    methods: [
      { name: 'Système en m et p', ar: 'نظمة في m و p', steps: [
        { predict: { q: 'A est sur la droite, donc…', options: [['1 = 2m + p', ''], ['2 = m + p', 'ordre']] }, op: 'A', lines: ['2m + p = 1  ①'], why: 'On remplace x par 2 et y par 1.' },
        { op: 'B', lines: ['5m + p = 10  ②'], why: 'On remplace x par 5 et y par 10.' },
        { predict: { q: '② − ① donne…', options: [['3m = 9', ''], ['7m = 11', 'signe']] }, op: '② − ①', lines: ['3m = 9, m = 3'], why: 'p disparaît.' },
        { lines: ['Dans ① : 6 + p = 1, p = −5', 'La droite est y = 3x − 5.'], why: 'Vérification avec B : 15 − 5 = 10 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'L’intersection de y = x + 1 et y = −x + 3 est (1 ; 2).', ar: 'تقاطع y = x + 1 و y = −x + 3 هو (1 ; 2).', truth: true, code: 'verif', why: '1 + 1 = 2 et −1 + 3 = 2.' },
    { claim: 'y = 2x + 1 et y = 2x + 5 se coupent en un point.', ar: 'y = 2x + 1 و y = 2x + 5 يتقاطعان في نقطة.', truth: false, code: 'paralleles', why: 'même m : parallèles.' },
    { claim: 'Le point (3 ; 4) s’écrit x = 4 et y = 3.', ar: 'النقطة (3 ; 4) تعني x = 4 و y = 3.', truth: false, code: 'ordre', why: 'x = 3, y = 4.' },
  ],
  ensemble: {
    intro: 'Trouvons l’intersection de :', expr: 'y = 3x − 4   et   y = −2x + 6',
    steps: [
      { type: 'mcq', q: 'A. On écrit…', options: [['3x − 4 = −2x + 6', ''], ['3x − 4 = 2x + 6', 'signe']] },
      { type: 'num', q: 'B. 5x = 10, donc x = …', ans: 2, traps: [[50, 'transp']], hint: '10 ÷ 5.' },
      { type: 'num', q: 'C. y = 3 × 2 − 4 = …', ans: 2, traps: [[10, 'signe']], hint: '6 − 4.' },
    ],
  },
  practice: {
    prompt: 'Donne les deux valeurs.', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · Intersection de deux droites', make(R) {
        let m1, m2; do { m1 = nz(R, -5, 5); m2 = nz(R, -5, 5); } while (m1 === m2); let x, y; do { x = nz(R, -5, 5); y = nz(R, -6, 6); } while (x === y); const p1 = y - m1 * x, p2 = y - m2 * x;
        return { ...pairQ([[-m1, 1, p1], [-m2, 1, p2]], [x, y], 'Égalise les deux expressions de y.'), text: `Point d’intersection (x ; y) de (D) : ${line(m1, p1)} et (D′) : ${line(m2, p2)}.`, hideSys: true };
      } },
      { label: 'Niveau 2 · Une droite sous la forme ax + by = c', make(R) {
        let m1, a, b; do { m1 = nz(R, -4, 4); a = nz(R, -5, 5); b = nz(R, -4, 4); } while (-a / b === m1);
        let x, y; do { x = nz(R, -5, 5); y = nz(R, -5, 5); } while (x === y); const p1 = y - m1 * x, c = a * x + b * y;
        return { ...pairQ([[-m1, 1, p1], [a, b, c]], [x, y], 'Remplace y par son expression dans la seconde équation.'), text: 'Point d’intersection (x ; y) des deux droites.' };
      } },
      { label: 'Niveau 3 · Trouver m et p', make(R) {
        let m, p; do { m = nz(R, -5, 5); p = nz(R, -8, 8); } while (m === p); let x1, x2; do { x1 = R.int(-4, 5); x2 = R.int(-4, 5); } while (x1 === x2);
        return { ...pairQ([[x1, 1, m * x1 + p], [x2, 1, m * x2 + p]], [m, p], 'Écris y = mx + p pour chaque point, puis soustrais.'), names: ['m', 'p'], hideSys: true,
          text: `Trouve m et p pour que la droite y = mx + p passe par A(${num(x1)} ; ${num(m * x1 + p)}) et B(${num(x2)} ; ${num(m * x2 + p)}).` };
      } },
    ],
  },
  life: {
    q: 'Deux forfaits : A coûte y = 2x + 40 DH, B coûte y = 4x + 10 DH (x en Go). Pour quelle consommation x coûtent-ils pareil, et à quel prix y ?',
    ar: 'باقتان: A ثمنها y = 2x + 40 درهمًا و B ثمنها y = 4x + 10 دراهم (x بالجيغا). عند أي استهلاك x يتساوى ثمنهما، وبأي ثمن y؟',
    names: ['x', 'y'], hideSys: true, sys: [[-2, 1, 40], [-4, 1, 10]], ans: [15, 70], hint: '2x + 40 = 4x + 10.',
  },
  check: [
    { type: 'mcq', q: 'Le système { y = 3x + 1 ; y = 3x − 2 } a…', ar: 'النظمة { y = 3x + 1 ; y = 3x − 2 } لها…', options: [['aucune solution', ''], ['une solution', 'paralleles'], ['une infinité', 'confondues']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La droite passant par (0 ; 2) et (1 ; 5) est…', ar: 'المستقيم المار من (0 ; 2) و (1 ; 5) هو…', options: [['y = 3x + 2', ''], ['y = 2x + 3', 'ordre'], ['y = 5x + 2', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Trois droites : y = x + 1, y = −x + 5 et y = 2x + p. Trouve le point commun aux deux premières (x ; y), sachant que la troisième y passe aussi.', names: ['x', 'y'], hideSys: true, sys: [[-1, 1, 1], [1, 1, 5]], ans: [2, 3],
    hint: 'x + 1 = −x + 5.' },
  summary: [
    { text: 'Je trouve l’intersection de deux droites.', from: ['p0', 'ret0'] },
    { text: 'Je résous avec une droite sous la forme ax + by = c.', from: ['p1', 'c2'] },
    { text: 'Je trouve m et p par deux points.', from: ['p2', 'c3'] },
    { text: 'Je reconnais parallèles, confondues, sécantes.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
