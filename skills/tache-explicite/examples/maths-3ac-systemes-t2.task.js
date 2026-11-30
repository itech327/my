/* TASK:BEGIN · the only block that changes from one task to another */
// a problem: the student writes the system himself (hideSys), then gives the two unknowns
const prob = (text, eqs, ans, names, hint) => ({ ...pairQ(eqs, ans, hint), text, names, hideSys: true });

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Systèmes d’équations',
    tache: 2, total: 3,
    title: 'Mettre un problème en système',
    titleAr: 'وضع مسألة في نظمة',
    objective: 'Choisir deux inconnues, traduire l’énoncé par deux équations, résoudre le système et répondre.',
    objectiveAr: 'اختيار مجهولين، وترجمة النص بمعادلتين، وحل النظمة، والإجابة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Attention au signe en éliminant : des coefficients opposés s’additionnent, des coefficients égaux se soustraient.', ar: 'انتبه للإشارة عند الحذف: المعاملات المتقابلة تُجمع والمتساوية تُطرح.' },
    membre: { fr: 'Quand on multiplie une équation, on multiplie ses DEUX membres.', ar: 'عند ضرب معادلة نضرب طرفيها معًا.' },
    ordre: { fr: 'Tu as inversé les deux inconnues : relis ce que représente chaque lettre.', ar: 'قلبت المجهولين: أعد قراءة ما يمثله كل حرف.' },
    transp: { fr: 'Un terme qui change de membre change de signe.', ar: 'الحد الذي ينتقل إلى الطرف الآخر تتغير إشارته.' },
    verif: { fr: 'La solution doit vérifier les DEUX équations et l’énoncé.', ar: 'يجب أن يحقق الحل المعادلتين معًا والنص.' },
    traduction: { fr: 'Chaque phrase chiffrée de l’énoncé donne une équation : « en tout 40 personnes » donne a + e = 40.', ar: 'كل جملة فيها عدد تعطي معادلة: «40 شخصًا في المجموع» تعطي a + e = 40.' },
    prix: { fr: 'Le prix total = nombre × prix unitaire, pour chaque sorte, puis on additionne : 30a + 15e = 900.', ar: 'الثمن الكلي = العدد × ثمن الوحدة لكل نوع ثم نجمع: 30a + 15e = 900.' },
  },
  keywords: [
    { fr: 'Inconnues', ar: 'مجهولان', def: 'Deux grandeurs cherchées, notées par des lettres.', ex: 'a : adultes, e : enfants' },
    { fr: 'Mettre en système', ar: 'وضع نظمة', def: 'Écrire deux équations qui traduisent l’énoncé.', ex: '{ a + e = 40 ; 30a + 15e = 900 }' },
    { fr: 'Prix unitaire', ar: 'ثمن الوحدة', def: 'Le prix d’un seul objet.', ex: '30 DH par adulte' },
    { fr: 'Somme et différence', ar: 'المجموع والفرق', def: 'x + y et x − y.', ex: 'x + y = 50, x − y = 12' },
    { fr: 'Résoudre', ar: 'حل', def: 'Par substitution ou par combinaison.', ex: 'e = 40 − a' },
    { fr: 'Conclure', ar: 'الاستنتاج', def: 'Répondre par une phrase.', ex: 'Il y a 20 adultes et 20 enfants.' },
  ],
  prepare: [
    { q: '« Le total de 12 places à 25 DH » s’écrit…', ar: '«ثمن 12 مقعدًا بـ 25 درهمًا» يُكتب…', options: [['12 × 25', ''], ['12 + 25', 'prix']] },
    { q: 'x = 30 − y, et x − y = 6. Alors…', ar: 'x = 30 − y و x − y = 6. إذن…', options: [['30 − 2y = 6', ''], ['30 = 6', 'transp']] },
    { q: '(18 ; 12) vérifie x + y = 30 et x − y = 6 ?', ar: 'هل (18 ; 12) يحقق x + y = 30 و x − y = 6؟', options: [['Oui, les deux', ''], ['Seulement la première', 'verif']] },
  ],
  target: {
    task: 'Résoudre un problème en le traduisant par un système.',
    ar: 'حل مسألة بترجمتها إلى نظمة.',
    criteria: ['Je nomme les deux inconnues et je dis ce qu’elles représentent.', 'J’écris une équation par information chiffrée.', 'Je résous, je vérifie avec l’énoncé, je conclus.'],
    method: ['Choisir les inconnues.', 'Traduire chaque information par une équation.', 'Résoudre le système.', 'Vérifier et répondre par une phrase.'],
  },
  retiens: [
    { title: 'Traduire', ar: 'الترجمة', lines: ['40 spectateurs, adultes a et enfants e : a + e = 40.', 'Adulte 30 DH, enfant 15 DH, recette 900 DH : 30a + 15e = 900.', 'Deux informations, deux équations.'],
      check: { q: '25 pièces de 2 DH et 5 DH valent 74 DH. Avec d pièces de 2 DH et c de 5 DH :', ar: '25 قطعة نقدية من 2 و 5 دراهم قيمتها 74 درهمًا. مع d قطعة من 2 و c من 5:', options: [['d + c = 25 et 2d + 5c = 74', ''], ['d + c = 74 et 2d + 5c = 25', 'traduction'], ['2d + 5c = 25 + 74', 'traduction']] } },
    { title: 'Somme et différence', ar: 'المجموع والفرق', lines: ['Deux nombres : leur somme vaut 50, leur différence 12.', 'x + y = 50 et x − y = 12.', 'En additionnant : 2x = 62, donc x = 31 et y = 19.'],
      check: { q: 'x + y = 20 et x − y = 4. Donc x = …', ar: 'x + y = 20 و x − y = 4. إذن x = …', options: [['12', ''], ['8', 'ordre'], ['24', 'signe']] },
      blanks: [
        { text: '« En tout 40 personnes » donne {0}.', answers: [0], code: 'traduction' },
        { text: '« La recette est 900 DH » donne {0}.', answers: [2], code: 'prix' },
        { text: 'La réponse s’écrit {0}.', answers: [4], code: 'verif' },
      ],
      bank: ['a + e = 40', '30a + 15e = 40', '30a + 15e = 900', 'a + e = 900', 'par une phrase avec les unités', 'seulement x = …'] },
  ],
  example: {
    intro: 'Problème :', expr: 'Au cinéma, 40 places sont vendues : adultes à 30 DH,\nenfants à 15 DH. La recette est 900 DH.\nCombien d’adultes et combien d’enfants ?',
    methods: [
      { name: 'Quatre étapes', ar: 'أربع مراحل', steps: [
        { predict: { q: 'Les inconnues :', options: [['a : adultes, e : enfants', ''], ['a : prix adulte, e : prix enfant', 'traduction']] }, op: 'inconnues', lines: ['a = nombre d’adultes, e = nombre d’enfants'], why: 'On cherche deux nombres de personnes.' },
        { predict: { q: 'Le système :', options: [['a + e = 40 et 30a + 15e = 900', ''], ['a + e = 900 et 30a + 15e = 40', 'traduction']] }, op: 'système', lines: ['a + e = 40  ①', '30a + 15e = 900  ②'], why: 'Une équation par information.' },
        { op: 'résoudre', lines: ['② − 15 × ① : 15a = 300, a = 20', 'Dans ① : e = 40 − 20 = 20'], why: 'On élimine e.' },
        { lines: ['Vérification : 20 + 20 = 40 ✓ et 600 + 300 = 900 ✓', 'Il y a 20 adultes et 20 enfants.'], why: 'On vérifie avec l’énoncé, puis on conclut.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '« 3 cahiers et 2 stylos coûtent 31 DH » donne 3c + 2s = 31.', ar: '«3 دفاتر و 2 أقلام بـ 31 درهمًا» تعطي 3c + 2s = 31.', truth: true, code: 'prix', why: 'nombre × prix pour chaque objet.' },
    { claim: '« 15 animaux, poules et lapins » donne p × l = 15.', ar: '«15 حيوانًا، دجاج وأرانب» تعطي p × l = 15.', truth: false, code: 'traduction', why: 'en tout : p + l = 15.' },
    { claim: 'Une solution peut vérifier une seule des deux équations.', ar: 'يمكن للحل أن يحقق معادلة واحدة فقط.', truth: false, code: 'verif', why: 'elle doit vérifier les deux.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: 'Dans une ferme, il y a 15 poules et lapins,\net 46 pattes en tout. Combien de lapins ?',
    steps: [
      { type: 'mcq', q: 'A. Avec p poules et l lapins, le système est…', options: [['p + l = 15 et 2p + 4l = 46', ''], ['p + l = 46 et 2p + 4l = 15', 'traduction'], ['p + l = 15 et p + l = 46', 'prix']] },
      { type: 'num', q: 'B. 2 × ① : 2p + 2l = 30. En soustrayant : 2l = …', ans: 16, traps: [[76, 'signe']], hint: '46 − 30.' },
      { type: 'num', q: 'C. Il y a … lapins', ans: 8, traps: [[7, 'ordre'], [16, 'transp']], hint: '16 ÷ 2.' },
    ],
  },
  practice: {
    prompt: 'Écris le système sur ta feuille, résous-le, puis donne les deux valeurs.', newLabel: 'Nouveau problème',
    levels: [
      { label: 'Niveau 1 · Somme et différence', make(R) {
        const y = R.int(5, 40), x = y + R.int(2, 30), S = x + y, D = x - y;
        return prob(`Deux nombres x et y (x > y) ont pour somme ${S} et pour différence ${D}. Trouve x et y.`, [[1, 1, S], [1, -1, D]], [x, y], ['x', 'y'], 'x + y = S et x − y = D : additionne.');
      } },
      { label: 'Niveau 2 · Billets et prix', make(R) {
        const pa = R.pick([20, 25, 30, 40]), pe = R.pick([10, 12, 15]), a = R.int(5, 40), e = R.int(5, 40), N = a + e, T = pa * a + pe * e;
        return prob(`Pour un spectacle à Agadir, ${N} billets ont été vendus : adultes à ${pa} DH, enfants à ${pe} DH. La recette est ${T} DH. Combien d’adultes (a) et d’enfants (e) ?`, [[1, 1, N], [pa, pe, T]], [a, e], ['a', 'e'], `a + e = ${N} et ${pa}a + ${pe}e = ${T}.`);
      } },
      { label: 'Niveau 3 · Achats', make(R) {
        for (;;) { const px = R.int(3, 15), py = R.int(3, 15), n1 = R.int(1, 5), m1 = R.int(1, 5), n2 = R.int(1, 5), m2 = R.int(1, 5); if (n1 * m2 === n2 * m1 || px === py) continue;
          return prob(`Au souk, ${n1} kg de dattes et ${m1} kg d’amandes coûtent ${n1 * px + m1 * py} DH ; ${n2} kg de dattes et ${m2} kg d’amandes coûtent ${n2 * px + m2 * py} DH. Prix d’un kg de dattes (d) et d’un kg d’amandes (m), en DH ?`, [[n1, m1, n1 * px + m1 * py], [n2, m2, n2 * px + m2 * py]], [px, py], ['d', 'm'], 'Une équation par achat, puis combinaison.'); }
      } },
    ],
  },
  life: {
    q: 'Une caisse contient 30 pièces de 5 DH et de 10 DH, pour 210 DH en tout. Combien de pièces de 5 DH (c) et de 10 DH (d) ?',
    ar: 'صندوق فيه 30 قطعة نقدية من 5 و 10 دراهم قيمتها 210 دراهم. كم قطعة من 5 دراهم (c) ومن 10 دراهم (d)؟',
    names: ['c', 'd'], hideSys: true, sys: [[1, 1, 30], [5, 10, 210]], ans: [18, 12], hint: 'c + d = 30 et 5c + 10d = 210.',
  },
  check: [
    { type: 'mcq', q: '« Le double d’un nombre plus un autre vaut 17 » s’écrit…', ar: '«ضعف عدد زائد عدد آخر يساوي 17» تُكتب…', options: [['2x + y = 17', ''], ['2(x + y) = 17', 'traduction'], ['x + 2 + y = 17', 'traduction']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Après avoir trouvé a = 20 et e = 20, on écrit…', ar: 'بعد إيجاد a = 20 و e = 20 نكتب…', options: [['Il y a 20 adultes et 20 enfants.', ''], ['(20 ; 20)', 'verif']] },
  ],
  pass: 4,
  challenge: { text: 'Un rectangle a un périmètre de 64 cm. Sa longueur L dépasse sa largeur l de 8 cm. Trouve L et l.', names: ['L', 'l'], hideSys: true, sys: [[2, 2, 64], [1, -1, 8]], ans: [20, 12],
    hint: '2L + 2l = 64 et L − l = 8.' },
  summary: [
    { text: 'Je traduis somme et différence.', from: ['p0', 'ret0'] },
    { text: 'Je traduis un problème de prix.', from: ['p1', 'c2'] },
    { text: 'Je résous un problème d’achats.', from: ['p2', 'c3'] },
    { text: 'Je conclus par une phrase.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
