/* TASK:BEGIN · the only block that changes from one task to another */
// exact powers of ten: values are kept as integers over 10^k, then rounded
const P10 = k => 10 ** k, rd6 = x => Math.round(x * 1e6) / 1e6;
const big = x => nf(x, 6).replace(/^(\d+)(\d{3})(?=,|$)/, '$1 $2');   // 1000 → 1 000
const OPN = { mul: '×', div: '÷' };
// a × 10^k or a ÷ 10^k, with the classic slips as traps
function mkP(a, op, k, hint) {
  const f = op === 'mul' ? P10(k) : 1 / P10(k), ans = rd6(a * f);
  const traps = [[rd6(a / f), 'sens'], [rd6(a * f * 10), 'places'], [rd6(a * f / 10), 'places']];
  if (op === 'mul' && !Number.isInteger(a)) traps.push([a, 'zero']);   // « 2,5 × 10 = 2,50 »
  return numQ({ expr: `${nf(a, 6)} ${OPN[op]} ${big(P10(k))}`, ans, traps, hint });
}
// a × 0,1 ; 0,01 ; 0,001
function mkD(a, k, hint) {
  const ans = rd6(a / P10(k));
  return numQ({ expr: `${nf(a, 6)} × ${nf(1 / P10(k), 6)}`, ans, traps: [[rd6(a * P10(k)), 'dixieme'], [rd6(a / P10(k + 1)), 'places'], [rd6(a / P10(k - 1)), 'places']], hint });
}
const dec = (R, maxInt, digits) => rd6(R.int(1, maxInt * P10(digits)) / P10(digits));

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul avec entiers et décimaux',
    tache: 2, total: 3,
    title: 'Multiplier et diviser un décimal par 10, 100, 1 000',
    titleAr: 'ضرب وقسمة عدد عشري على 10 و 100 و 1000',
    objective: 'Calculer sans poser l’opération, en décalant la virgule du bon nombre de rangs, du bon côté.',
    objectiveAr: 'الحساب دون وضع العملية، بإزاحة الفاصلة بالعدد الصحيح من المراتب وفي الاتجاه الصحيح.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    sens: { fr: 'Mauvais côté. Multiplier par 10, 100, 1 000 rend le nombre plus grand : la virgule va vers la droite. Diviser le rend plus petit : elle va vers la gauche.', ar: 'الاتجاه خاطئ. الضرب في 10 أو 100 أو 1000 يكبّر العدد فتنتقل الفاصلة نحو اليمين في الكتابة الفرنسية. القسمة تصغّره فتنتقل نحو اليسار.' },
    places: { fr: 'Mauvais nombre de rangs. On décale la virgule d’autant de rangs qu’il y a de zéros : 1 rang pour 10, 2 pour 100, 3 pour 1 000.', ar: 'عدد المراتب خاطئ. نزيح الفاصلة بعدد الأصفار: مرتبة لـ 10، مرتبتان لـ 100، ثلاث لـ 1000.' },
    zero: { fr: 'Ajouter un zéro à la fin d’un décimal ne change rien : 2,5 = 2,50. Pour × 10, on décale la virgule : 2,5 × 10 = 25.', ar: 'إضافة صفر في آخر عدد عشري لا تغيّر شيئًا: 2,5 = 2,50. للضرب في 10 نزيح الفاصلة: 2,5 × 10 = 25.' },
    dixieme: { fr: 'Multiplier par 0,1, c’est diviser par 10 : le nombre devient plus petit. De même × 0,01 = ÷ 100.', ar: 'الضرب في 0,1 هو القسمة على 10: العدد يصغر. وكذلك الضرب في 0,01 هو القسمة على 100.' },
    rang: { fr: 'Revois les rangs : après la virgule viennent les dixièmes, puis les centièmes, puis les millièmes.', ar: 'راجع المراتب: بعد الفاصلة الأعشار، ثم الأجزاء من مئة، ثم الأجزاء من ألف.' },
  },
  keywords: [
    { fr: 'Nombre décimal', ar: 'عدد عشري', def: 'Un nombre avec une partie entière et une partie décimale.', ex: '37,05' },
    { fr: 'Rang', ar: 'مرتبة', def: 'La place d’un chiffre : unités, dixièmes, centièmes…', ex: 'dans 4,62, le 2 est au rang des centièmes' },
    { fr: 'Dixième', ar: 'جزء من عشرة', def: 'Une unité partagée en 10.', ex: '0,1' },
    { fr: 'Centième', ar: 'جزء من مئة', def: 'Une unité partagée en 100.', ex: '0,01' },
    { fr: 'Décaler la virgule', ar: 'إزاحة الفاصلة', def: 'Changer sa place sans changer les chiffres.', ex: '3,48 × 10 = 34,8' },
    { fr: 'Puissance de dix', ar: 'قوة العدد 10', def: '10, 100, 1 000 : un 1 suivi de zéros.', ex: '1 000 a 3 zéros' },
  ],
  prepare: [
    { q: 'Dans 52,384, quel est le chiffre des centièmes ?', ar: 'في 52,384 ما هو رقم الأجزاء من مئة؟', options: [['8', ''], ['3', 'rang'], ['4', 'rang']] },
    { q: 'Combien vaut 45 ÷ 10 ?', ar: 'كم يساوي 45 ÷ 10؟', options: [['4,5', ''], ['450', 'sens'], ['0,45', 'places']] },
    { q: '6,3 et 6,30 sont…', ar: '6,3 و 6,30 هما…', options: [['le même nombre', ''], ['deux nombres différents', 'zero']] },
  ],
  target: {
    task: 'Multiplier ou diviser un nombre décimal par 10, 100, 1 000, et le multiplier par 0,1 ; 0,01 ; 0,001.',
    ar: 'ضرب أو قسمة عدد عشري على 10 و 100 و 1000، وضربه في 0,1 و 0,01 و 0,001.',
    criteria: ['Je décale la virgule du bon côté.', 'Je la décale d’autant de rangs qu’il y a de zéros.', 'J’ajoute des zéros quand il manque des chiffres.'],
    method: ['Plus grand ou plus petit ? Je choisis le côté.', 'Je compte les zéros : c’est le nombre de rangs.', 'Je décale la virgule, en ajoutant des zéros si besoin.', 'Je vérifie l’ordre de grandeur.'],
  },
  retiens: [
    { title: 'Multiplier par 10, 100, 1 000', ar: 'الضرب في 10 و 100 و 1000', lines: ['Le nombre devient plus grand : la virgule se décale vers la droite.', '1 rang pour 10, 2 rangs pour 100, 3 rangs pour 1 000.', 'S’il manque des chiffres, on ajoute des zéros : 0,7 × 100 = 70.'],
      check: { q: 'Combien vaut 3,75 × 100 ?', ar: 'كم يساوي 3,75 × 100؟', options: [['375', ''], ['3,7500', 'zero'], ['0,0375', 'sens']] } },
    { title: 'Diviser, et multiplier par 0,1', ar: 'القسمة، والضرب في 0,1', lines: ['Diviser par 10, 100, 1 000 : la virgule se décale vers la gauche.', 'On ajoute des zéros devant si besoin : 4 ÷ 100 = 0,04.', 'Multiplier par 0,1 ; 0,01 ; 0,001, c’est diviser par 10 ; 100 ; 1 000.'],
      check: { q: 'Combien vaut 52 × 0,01 ?', ar: 'كم يساوي 52 × 0,01؟', options: [['0,52', ''], ['5 200', 'dixieme'], ['5,2', 'places']] },
      blanks: [
        { text: 'Multiplier par 10 décale la virgule de {0} rang vers la {1}.', answers: [0, 3], code: 'sens' },
        { text: 'Diviser par 1 000 décale la virgule de {0} rangs vers la {1}.', answers: [2, 4], code: 'places' },
        { text: 'Multiplier par 0,1, c’est {0} par 10.', answers: [5], code: 'dixieme' },
      ],
      bank: ['1', '2', '3', 'droite', 'gauche', 'diviser', 'multiplier'] },
  ],
  example: {
    intro: 'Calculer :', expr: '0,46 × 1 000',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Le résultat sera…', options: [['plus grand que 0,46', ''], ['plus petit que 0,46', 'sens']] }, op: '×', lines: ['× 1 000 : le nombre grandit, la virgule va vers la droite'], why: 'On multiplie par un nombre plus grand que 1.' },
        { predict: { q: 'De combien de rangs ?', options: [['3, autant que de zéros dans 1 000', ''], ['1', 'places'], ['4', 'places']] }, op: '3 rangs', lines: ['0,46 → 4,6 → 46 → 460'], why: 'Au troisième rang il n’y a plus de chiffre : on écrit un zéro.' },
        { lines: ['0,46 × 1 000 = 460'], why: 'Ordre de grandeur : un peu moins d’un demi, mille fois, cela fait un peu moins de 500.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2,5 × 10 = 2,50', ar: '2,5 × 10 = 2,50', truth: false, code: 'zero', why: '2,50 est le même nombre que 2,5 : rien n’a été multiplié. 2,5 × 10 = 25.' },
    { claim: '7 ÷ 100 = 0,07', ar: '7 ÷ 100 = 0,07', truth: true, code: 'places', why: '7 = 7,00 : deux rangs vers la gauche donnent 0,07.' },
    { claim: '8,4 × 0,1 = 84', ar: '8,4 × 0,1 = 84', truth: false, code: 'dixieme', why: '× 0,1, c’est ÷ 10 : 8,4 × 0,1 = 0,84.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '13,5 ÷ 1 000',
    steps: [
      { type: 'mcq', q: 'A. Le résultat est-il plus petit ou plus grand que 13,5 ?', options: [['plus petit', ''], ['plus grand', 'sens']] },
      { type: 'num', q: 'B. De combien de rangs décale-t-on la virgule ?', ans: 3, traps: [[2, 'places'], [4, 'places']], hint: 'Compte les zéros de 1 000.' },
      { type: 'num', q: 'C. 13,5 ÷ 1 000 = …', ans: 0.0135, traps: [[13500, 'sens'], [0.135, 'places']], hint: '13,5 → 1,35 → 0,135 → 0,0135.' },
    ],
  },
  practice: {
    prompt: 'Calcule sans poser l’opération.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Par 10', make(R) {
        return mkP(dec(R, 99, 1), R.pick(['mul', 'div']), 1, 'Un seul rang. Plus grand avec ×, plus petit avec ÷.');
      } },
      { label: 'Niveau 2 · Par 100 et 1 000', make(R) {
        const k = R.pick([2, 3]), op = R.pick(['mul', 'div']);
        return mkP(dec(R, op === 'mul' ? 9 : 99, R.pick([1, 2])), op, k, `Autant de rangs que de zéros : ${k}. Ajoute des zéros s’il manque des chiffres.`);
      } },
      { label: 'Niveau 3 · Par 0,1 ; 0,01 ; 0,001', make(R) {
        const k = R.pick([1, 2, 3]);
        return mkD(dec(R, 99, R.pick([0, 1])), k, `× ${nf(1 / P10(k), 6)}, c’est ÷ ${big(P10(k))}.`);
      } },
    ],
  },
  life: {
    q: 'Une artisane de Fès enfile 100 perles identiques sur un collier. Les perles pèsent ensemble 0,35 kg. Quelle est la masse d’une perle, en kg ?',
    ar: 'صانعة تقليدية في فاس تنظم 100 حبة متماثلة في قلادة. كتلة الحبات معًا 0,35 kg. ما كتلة حبة واحدة بالكيلوغرام؟',
    label: 'Masse d’une perle', unit: 'kg', ans: 0.0035, traps: [[35, 'sens'], [0.035, 'places']],
    hint: 'Une perle : on divise par 100, deux rangs vers la gauche.',
  },
  check: [
    { type: 'mcq', q: 'Pour calculer 6,8 ÷ 100, on décale la virgule…', ar: 'لحساب 6,8 ÷ 100 نزيح الفاصلة…', options: [['de 2 rangs vers la gauche', ''], ['de 2 rangs vers la droite', 'sens'], ['d’1 rang vers la gauche', 'places']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel calcul donne le même résultat que 250 × 0,01 ?', ar: 'أي حساب يعطي نفس نتيجة 250 × 0,01؟', options: [['250 ÷ 100', ''], ['250 × 100', 'dixieme'], ['250 ÷ 10', 'places']] },
  ],
  pass: 4,
  challenge: { text: 'Trois opérations à la suite : fais-les dans l’ordre, de gauche à droite.', expr: '4,8 ÷ 100 × 1 000 × 0,1', ans: 4.8,
    hint: '4,8 ÷ 100 = 0,048 ; × 1 000 = 48 ; × 0,1 = 4,8. On retrouve le nombre de départ.' },
  summary: [
    { text: 'Je multiplie par 10, 100, 1 000 en décalant la virgule vers la droite.', from: ['p0', 'ret0'] },
    { text: 'Je divise en décalant la virgule vers la gauche, avec des zéros si besoin.', from: ['p1', 'c0'] },
    { text: 'Je sais que × 0,1 revient à ÷ 10.', from: ['p2', 'c4'] },
    { text: 'Je contrôle l’ordre de grandeur du résultat.', from: ['blanks', 'life'] },
  ],
};
/* TASK:END */
