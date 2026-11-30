/* TASK:BEGIN · the only block that changes from one task to another */
const MULT = { 2: 'Le double', 3: 'Le triple', 4: 'Le quadruple', 5: 'Le quintuple' };
const NAMES = [['Amine', 'Salma'], ['Youssef', 'Hiba'], ['Omar', 'Khadija'], ['Ilyas', 'Nour']];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Équations du premier degré',
    tache: 3, total: 3,
    title: 'Mettre un problème en équation',
    titleAr: 'وضع مسألة في معادلة',
    objective: 'Choisir l’inconnue, traduire l’énoncé par une équation, la résoudre et répondre à la question.',
    objectiveAr: 'اختيار المجهول، وترجمة النص بمعادلة، وحلها، والإجابة عن السؤال.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    traduction: { fr: 'L’équation ne traduit pas l’énoncé. « Le triple d’un nombre augmenté de 7 » s’écrit 3x + 7.', ar: 'المعادلة لا تترجم النص. «ثلاثة أضعاف عدد مضافًا إليه 7» تُكتب 3x + 7.' },
    signe: { fr: 'Pour enlever + b, on soustrait b des deux côtés.', ar: 'لحذف + b نطرح b من الطرفين.' },
    operation: { fr: 'À la fin, on divise par le coefficient de x.', ar: 'في الأخير نقسم على معامل x.' },
    oubli: { fr: 'Les deux personnes ont chacune une part en x : x + (x + 15), donc 2x + 15.', ar: 'لكل شخص جزء فيه x: x + (x + 15) أي 2x + 15.' },
    question: { fr: 'Relis la question : tu as donné une autre grandeur que celle demandée.', ar: 'أعد قراءة السؤال: أعطيت مقدارًا غير المطلوب.' },
    perimetre: { fr: 'Le périmètre d’un rectangle est 2 × (longueur + largeur), pas longueur + largeur.', ar: 'محيط المستطيل هو 2 × (الطول + العرض) وليس الطول + العرض.' },
  },
  keywords: [
    { fr: 'Inconnue', ar: 'مجهول', def: 'La grandeur cherchée, notée x.', ex: 'x : l’âge du fils' },
    { fr: 'Mettre en équation', ar: 'وضع معادلة', def: 'Traduire l’énoncé par une égalité.', ex: '3x + 7 = 31' },
    { fr: 'Le double, le triple', ar: 'الضعف، ثلاثة أضعاف', def: '2x, 3x.', ex: 'le triple de 5 : 15' },
    { fr: 'De plus, de moins', ar: 'زيادة، نقصان', def: '+ et −.', ex: '15 DH de plus : x + 15' },
    { fr: 'Dans n ans', ar: 'بعد n سنوات', def: 'Chaque âge augmente de n.', ex: 'x + 5' },
    { fr: 'Conclure', ar: 'الاستنتاج', def: 'Répondre à la question par une phrase.', ex: 'Le fils a 10 ans.' },
  ],
  prepare: [
    { q: '« Le triple d’un nombre x, diminué de 4 » s’écrit…', ar: '«ثلاثة أضعاف عدد x ناقص 4» تُكتب…', options: [['3x − 4', ''], ['3(x − 4)', 'traduction'], ['x − 12', 'traduction']] },
    { q: 'Résous 2x + 6 = 20.', ar: 'حل 2x + 6 = 20.', options: [['x = 7', ''], ['x = 13', 'signe'], ['x = 28', 'operation']] },
    { q: 'Le périmètre d’un rectangle de 8 cm sur 5 cm est…', ar: 'محيط مستطيل بعداه 8 cm و 5 cm هو…', options: [['26 cm', ''], ['13 cm', 'perimetre'], ['40 cm', 'perimetre']] },
  ],
  target: {
    task: 'Résoudre un problème en le mettant en équation.',
    ar: 'حل مسألة بوضعها في معادلة.',
    criteria: ['Je choisis l’inconnue et je l’écris.', 'J’écris l’équation qui traduit l’énoncé.', 'Je résous et je réponds à la question posée.'],
    method: ['Choisir x : ce que la question demande, ou une grandeur simple.', 'Exprimer les autres grandeurs avec x.', 'Écrire l’égalité donnée par l’énoncé.', 'Résoudre, vérifier, conclure.'],
  },
  retiens: [
    { title: 'Traduire', ar: 'الترجمة', lines: ['le double de x : 2x ; x augmenté de 5 : x + 5.', 'le triple de (x + 2) : 3(x + 2).', '« vaut », « est égal à » : le signe =.'],
      check: { q: '« Un nombre augmenté de 9 vaut le double de ce nombre » :', ar: '«عدد مضافًا إليه 9 يساوي ضعف هذا العدد»:', options: [['x + 9 = 2x', ''], ['9x = 2x', 'traduction'], ['x + 9 = x + 2', 'traduction']] } },
    { title: 'Les âges', ar: 'الأعمار', lines: ['Le fils a x ans, le père x + 30.', 'Dans 5 ans : x + 5 et x + 35.', '« Le père aura le triple » : x + 35 = 3(x + 5).'],
      check: { q: 'x + 35 = 3(x + 5). x = ?', ar: 'x + 35 = 3(x + 5). x = ؟', options: [['10', ''], ['20', 'operation'], ['15', 'question']] },
      blanks: [
        { text: 'Salma a 15 DH de plus qu’Amine, qui a x DH. Salma a {0}.', answers: [0], code: 'traduction' },
        { text: 'Ensemble, ils ont {0}.', answers: [2], code: 'oubli' },
        { text: 'Un rectangle de largeur x et de longueur 2x a pour périmètre {0}.', answers: [3], code: 'perimetre' },
      ],
      bank: ['x + 15', '15x', '2x + 15', '6x', '3x'] },
  ],
  example: {
    intro: 'Problème :', expr: 'Le père a 28 ans de plus que son fils.\nDans 4 ans, il aura le triple de l’âge de son fils.\nQuel est l’âge du fils ?',
    methods: [
      { name: 'Quatre étapes', ar: 'أربع مراحل', steps: [
        { predict: { q: 'On choisit x =', options: [['l’âge du fils aujourd’hui', ''], ['le nombre d’années', 'question']] }, op: 'inconnue', lines: ['fils : x   ·   père : x + 28'], why: 'Le père a 28 ans de plus.' },
        { predict: { q: 'Dans 4 ans, l’âge du père est…', options: [['x + 32', ''], ['x + 28', 'traduction']] }, op: 'dans 4 ans', lines: ['fils : x + 4   ·   père : x + 32'], why: 'Chacun prend 4 ans.' },
        { predict: { q: 'L’équation :', options: [['x + 32 = 3(x + 4)', ''], ['x + 32 = 3x + 4', 'traduction']] }, op: 'équation', lines: ['x + 32 = 3x + 12', '20 = 2x   ·   x = 10'], why: 'On développe, puis on regroupe.' },
        { lines: ['Le fils a 10 ans (le père 38 ; dans 4 ans : 14 et 42 = 3 × 14 ✓).'], why: 'On répond par une phrase et on vérifie.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '« Le double de x augmenté de 3 » s’écrit 2(x + 3).', ar: '«ضعف x مضافًا إليه 3» تُكتب 2(x + 3).', truth: false, code: 'traduction', why: 'c’est 2x + 3 ; 2(x + 3) est « le double de x + 3 ».' },
    { claim: 'Amine a x DH, Salma x + 15 DH. Ensemble : 2x + 15.', ar: 'لأمين x درهمًا ولسلمى x + 15. معًا: 2x + 15.', truth: true, code: 'oubli', why: 'x + x + 15.' },
    { claim: 'Le périmètre d’un rectangle de côtés x et 2x vaut 3x.', ar: 'محيط مستطيل ضلعاه x و 2x يساوي 3x.', truth: false, code: 'perimetre', why: '2(x + 2x) = 6x.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: 'Hiba a 12 DH de plus que Youssef.\nEnsemble, ils ont 70 DH.\nCombien a Youssef ?',
    steps: [
      { type: 'mcq', q: 'A. Avec x l’argent de Youssef, l’équation est…', options: [['x + (x + 12) = 70', ''], ['x + 12 = 70', 'oubli'], ['12x = 70', 'traduction']] },
      { type: 'num', q: 'B. 2x + 12 = 70, donc 2x = …', ans: 58, traps: [[82, 'signe']], hint: '70 − 12.' },
      { type: 'num', q: 'C. Youssef a … DH', ans: 29, traps: [[41, 'question'], [58, 'operation'], [116, 'operation']], hint: '58 ÷ 2.' },
    ],
  },
  practice: {
    prompt: 'Mets en équation, résous, et écris la réponse.', newLabel: 'Nouveau problème',
    levels: [
      { label: 'Niveau 1 · Un nombre', make(R) {
        const k = R.int(2, 5), x = R.int(2, 25), b = R.int(2, 30), plus = R.int(0, 1), c = plus ? k * x + b : k * x - b;
        return numQ({ text: `${MULT[k]} d’un nombre, ${plus ? 'augmenté' : 'diminué'} de ${b}, vaut ${c}. Quel est ce nombre ?`, label: 'Nombre', ans: x,
          traps: [[plus ? (c + b) / k : (c - b) / k, 'signe'], [plus ? (c - b) * k : (c + b) * k, 'operation'], [plus ? c - b : c + b, 'operation']], hint: `${k}x ${plus ? '+' : '−'} ${b} = ${c}.` });
      } },
      { label: 'Niveau 2 · Partages et périmètres', make(R) {
        if (R.int(0, 1)) { const [p, q] = R.pick(NAMES), x = R.int(10, 60), d = R.int(5, 30), t = 2 * x + d;
          return numQ({ text: `${q} a ${d} DH de plus que ${p}. Ensemble, ils ont ${t} DH. Combien a ${p} ?`, label: p, unit: 'DH', ans: x, traps: [[t - d, 'oubli'], [x + d, 'question'], [(t + d) / 2, 'signe']], hint: `x + (x + ${d}) = ${t}.` }); }
        const k = R.int(2, 4), l = R.int(3, 20), P = 2 * (k + 1) * l;
        return numQ({ text: `Un rectangle a une longueur égale à ${k === 2 ? 'deux' : k === 3 ? 'trois' : 'quatre'} fois sa largeur. Son périmètre vaut ${P} cm. Quelle est sa largeur ?`, label: 'Largeur', unit: 'cm', ans: l, traps: [[P / (k + 1), 'perimetre'], [k * l, 'question'], [P / k, 'traduction']], hint: `2(x + ${k}x) = ${P}.` });
      } },
      { label: 'Niveau 3 · Les âges', make(R) {
        for (;;) { const k = R.int(2, 4), x = R.int(3, 15), n = R.int(2, 12), D = (k - 1) * (x + n); if (D > 45 || D < 18) continue;
          return numQ({ text: `Le père a ${D} ans de plus que son fils. Dans ${n} ans, il aura ${k === 2 ? 'le double' : k === 3 ? 'le triple' : 'le quadruple'} de l’âge de son fils. Quel est l’âge du fils aujourd’hui ?`, label: 'Âge du fils', unit: 'ans', ans: x,
            traps: [[x + n, 'question'], [x + D, 'question'], [(D + n - k) / (k - 1), 'traduction']].filter(([v]) => Number.isFinite(v)), hint: `x + ${D + n} = ${k}(x + ${n}).` }); }
      } },
    ],
  },
  life: {
    q: 'Au souk, 3 kg d’oranges et un sac de 6 DH coûtent 27 DH. Quel est le prix d’un kilo d’oranges, en DH ?',
    ar: 'في السوق، 3 kg من البرتقال وكيس بـ 6 دراهم ثمنها 27 درهمًا. ما ثمن كيلو البرتقال بالدرهم؟',
    label: 'Prix du kilo', unit: 'DH', ans: 7, traps: [[11, 'signe'], [63, 'operation'], [21, 'question']],
    hint: '3x + 6 = 27.',
  },
  check: [
    { type: 'mcq', q: '« La somme de trois nombres entiers consécutifs vaut 57. » Avec x le premier :', ar: '«مجموع ثلاثة أعداد صحيحة متتابعة يساوي 57». مع x الأول:', options: [['x + (x + 1) + (x + 2) = 57', ''], ['3x = 57 + 3', 'traduction'], ['x + 1 + 2 = 57', 'oubli']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'On trouve x = 18 pour la largeur. La phrase réponse est…', ar: 'وجدنا x = 18 للعرض. جملة الجواب هي…', options: [['La largeur est 18 cm.', ''], ['x = 18.', 'question']] },
  ],
  pass: 4,
  challenge: { text: 'Trois nombres entiers consécutifs ont pour somme 186. Quel est le plus grand ?', label: 'Le plus grand', ans: 63,
    hint: 'x + (x + 1) + (x + 2) = 186 donne x = 61.' },
  summary: [
    { text: 'Je traduis un énoncé par une équation.', from: ['p0', 'ret0'] },
    { text: 'J’exprime les autres grandeurs avec x.', from: ['p1', 'c2'] },
    { text: 'Je résous un problème d’âges.', from: ['p2', 'c3'] },
    { text: 'Je réponds à la question posée.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
