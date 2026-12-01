/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Statistiques',
    tache: 1, total: 3,
    title: 'Effectifs et fréquences',
    titleAr: 'الحصيصات والترددات',
    objective: 'Lire un tableau statistique, calculer l’effectif total et la fréquence d’une valeur.',
    objectiveAr: 'قراءة جدول إحصائي، وحساب الحصيص الإجمالي وتردد قيمة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    total: { fr: 'L’effectif total est la somme des EFFECTIFS, pas la somme des valeurs.', ar: 'الحصيص الإجمالي هو مجموع الحصيصات وليس مجموع القيم.' },
    frequence: { fr: 'Fréquence = effectif de la valeur ÷ effectif total.', ar: 'التردد = حصيص القيمة ÷ الحصيص الإجمالي.' },
    inverse: { fr: 'La fréquence est entre 0 et 1 : c’est effectif ÷ total, pas total ÷ effectif.', ar: 'التردد بين 0 و 1: الحصيص ÷ المجموع وليس العكس.' },
    pourcent: { fr: 'En pourcentage, on multiplie la fréquence par 100.', ar: 'بالنسبة المئوية نضرب التردد في 100.' },
    valeur: { fr: 'La valeur est ce qu’on observe (la note), l’effectif est le nombre de fois (le nombre d’élèves).', ar: 'القيمة هي ما نلاحظه (النقطة) والحصيص هو عدد المرات (عدد التلاميذ).' },
  },
  keywords: [
    { fr: 'Population', ar: 'الساكنة الإحصائية', def: 'L’ensemble étudié.', ex: 'les élèves d’une classe' },
    { fr: 'Caractère', ar: 'الميزة', def: 'Ce qu’on étudie.', ex: 'la note, la pointure' },
    { fr: 'Valeur', ar: 'القيمة', def: 'Un résultat possible du caractère.', ex: 'note 12' },
    { fr: 'Effectif', ar: 'الحصيص', def: 'Nombre de fois qu’une valeur apparaît.', ex: '5 élèves ont 12' },
    { fr: 'Effectif total', ar: 'الحصيص الإجمالي', def: 'Somme des effectifs.', ex: '30 élèves' },
    { fr: 'Fréquence', ar: 'التردد', def: 'Effectif ÷ effectif total.', ex: '6/30 = 0,2 = 20 %' },
  ],
  prepare: [
    { q: '3 + 7 + 5 + 5 = ?', ar: '3 + 7 + 5 + 5 = ؟', options: [['20', ''], ['15', 'total']] },
    { q: '6 ÷ 24 = ?', ar: '6 ÷ 24 = ؟', options: [['0,25', ''], ['4', 'inverse']] },
    { q: '0,15 en pourcentage :', ar: '0,15 بالنسبة المئوية:', options: [['15 %', ''], ['0,15 %', 'pourcent']] },
  ],
  target: {
    task: 'Calculer l’effectif total et la fréquence d’une valeur.',
    ar: 'حساب الحصيص الإجمالي وتردد قيمة.',
    criteria: ['Je distingue valeurs et effectifs.', 'J’additionne les effectifs.', 'Je divise l’effectif par le total, et je convertis en % si demandé.'],
    method: ['Repérer la ligne des effectifs.', 'Effectif total = somme des effectifs.', 'Fréquence = effectif ÷ total.', 'Pourcentage = fréquence × 100.'],
  },
  retiens: [
    { title: 'Effectif total', ar: 'الحصيص الإجمالي', lines: ['Pointure : 37 | 38 | 39 | 40.', 'Effectif : 4 | 9 | 5 | 2.', 'Effectif total : 4 + 9 + 5 + 2 = 20.'],
      check: { q: 'Notes : 8 | 10 | 14 ; effectifs : 5 | 12 | 8. Effectif total ?', ar: 'النقط: 8 | 10 | 14؛ الحصيصات: 5 | 12 | 8. الحصيص الإجمالي؟', options: [['25', ''], ['32', 'total'], ['57', 'total']] } },
    { title: 'Fréquence', ar: 'التردد', lines: ['Pointure 38 : effectif 9 sur 20.', 'Fréquence : 9 ÷ 20 = 0,45.', 'En pourcentage : 45 %.'],
      check: { q: 'Effectif 6 sur un total de 30. Fréquence en % ?', ar: 'حصيص 6 من مجموع 30. التردد بالنسبة المئوية؟', options: [['20 %', ''], ['5 %', 'inverse'], ['0,2 %', 'pourcent']] },
      blanks: [
        { text: 'L’effectif total est la somme des {0}.', answers: [0], code: 'total' },
        { text: 'Fréquence = effectif ÷ {0}.', answers: [2], code: 'frequence' },
        { text: 'Pour un pourcentage, je multiplie la fréquence par {0}.', answers: [4], code: 'pourcent' },
      ],
      bank: ['effectifs', 'valeurs', 'effectif total', 'valeur', '100', '10'] },
  ],
  example: {
    intro: 'Nombre de frères et sœurs des élèves d’une classe :', expr: 'Valeur : 0 | 1 | 2 | 3\nEffectif : 4 | 10 | 8 | 3',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'Effectif total = ?', options: [['25', ''], ['6', 'total']] }, op: 'somme', lines: ['4 + 10 + 8 + 3 = 25'], why: 'On additionne les effectifs.' },
        { predict: { q: 'Fréquence de la valeur 2 :', options: [['8 ÷ 25 = 0,32', ''], ['25 ÷ 8', 'inverse'], ['2 ÷ 25', 'valeur']] }, op: '÷', lines: ['f = 8 ÷ 25 = 0,32'], why: '' },
        { lines: ['0,32 = 32 %'], why: '32 % des élèves ont 2 frères et sœurs.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Valeurs 1, 2, 3 avec effectifs 5, 5, 10 : l’effectif total est 6.', ar: 'القيم 1 و 2 و 3 بالحصيصات 5 و 5 و 10: الحصيص الإجمالي 6.', truth: false, code: 'total', why: '5 + 5 + 10 = 20.' },
    { claim: 'Effectif 12 sur 48 : fréquence 0,25.', ar: 'حصيص 12 من 48: التردد 0,25.', truth: true, code: 'frequence', why: '12 ÷ 48.' },
    { claim: 'Une fréquence peut valoir 1,5.', ar: 'يمكن أن يساوي تردد 1,5.', truth: false, code: 'inverse', why: 'une fréquence est entre 0 et 1.' },
  ],
  ensemble: {
    intro: 'Temps de trajet (min) des élèves :', expr: 'Temps : 5 | 10 | 15 | 20\nEffectif : 6 | 14 | 12 | 8',
    steps: [
      { type: 'num', q: 'A. Effectif total = …', ans: 40, traps: [[50, 'total']], hint: '6 + 14 + 12 + 8.' },
      { type: 'num', q: 'B. Fréquence de 15 min = …', ans: 0.3, traps: [[3.33, 'inverse'], [0.38, 'valeur']], hint: '12 ÷ 40.' },
      { type: 'num', q: 'C. En pourcentage : … %', ans: 30, traps: [[0.3, 'pourcent']], hint: '0,3 × 100.' },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouvelle série',
    levels: [
      { label: 'Niveau 1 · Effectif total', make(R) {
        const v = [R.int(6, 9), R.int(10, 12), R.int(13, 16), R.int(17, 20)], e = v.map(() => R.int(1, 12)), T = e.reduce((a, b) => a + b);
        return numQ({ text: `Notes : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Calcule l’effectif total.`, label: 'Total', ans: T, traps: [[v.reduce((a, b) => a + b), 'total'], [T + v.reduce((a, b) => a + b), 'total']].filter(t => t[0] !== T), hint: `${e.join(' + ')}.` });
      } },
      { label: 'Niveau 2 · Fréquence', make(R) {
        const T = R.pick([20, 25, 50]), e = R.int(1, Math.floor(T / 2));
        return numQ({ text: `Dans une classe de ${T} élèves, ${e} ont choisi le football. Calcule la fréquence (décimale).`, label: 'Fréquence', ans: r2(e / T), traps: [[r2(T / e), 'inverse'], [r2(e / T * 100), 'pourcent']].filter(t => t[0] !== r2(e / T)), hint: `${e} ÷ ${T}.` });
      } },
      { label: 'Niveau 3 · Fréquence en %', make(R) {
        const e = [R.int(2, 10), R.int(2, 10), R.int(2, 10), R.int(2, 10)], T = e.reduce((a, b) => a + b); if (![20, 25, 40, 50, 10].includes(T)) return this.make(R);
        const i = R.int(0, 3), v = [36, 37, 38, 39];
        return numQ({ text: `Pointures : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Fréquence de la pointure ${v[i]}, en % ?`, label: 'Fréquence', unit: '%', ans: r1(e[i] / T * 100), traps: [[r2(e[i] / T), 'pourcent'], [r1(T / e[i] * 100), 'inverse'], [r1(v[i] / T * 100), 'valeur']].filter(t => t[0] !== r1(e[i] / T * 100)), hint: `Total : ${T}.` });
      } },
    ],
  },
  life: {
    q: 'Sur 250 personnes interrogées dans un quartier, 85 vont au travail en bus. Quel pourcentage ?',
    ar: 'من بين 250 شخصًا تم استجوابهم في حي، 85 يذهبون إلى العمل بالحافلة. ما النسبة المئوية؟',
    label: 'Pourcentage', unit: '%', ans: 34, traps: [[0.34, 'pourcent'], [294.12, 'inverse']],
    hint: '85 ÷ 250 × 100.',
  },
  check: [
    { type: 'mcq', q: 'Dans « 7 élèves ont eu la note 15 », l’effectif est…', ar: 'في «7 تلاميذ حصلوا على النقطة 15»، الحصيص هو…', options: [['7', ''], ['15', 'valeur']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La somme de toutes les fréquences vaut…', ar: 'مجموع كل الترددات يساوي…', options: [['1 (ou 100 %)', ''], ['l’effectif total', 'frequence']] },
  ],
  pass: 4,
  challenge: { text: 'Dans une classe, 40 % des élèves sont des filles et il y a 15 garçons. Combien d’élèves en tout ?', label: 'Total', ans: 25,
    hint: '15 garçons = 60 %.' },
  summary: [
    { text: 'Je calcule l’effectif total.', from: ['p0', 'ret0'] },
    { text: 'Je calcule une fréquence.', from: ['p1', 'c2'] },
    { text: 'J’écris une fréquence en %.', from: ['p2', 'c3'] },
    { text: 'Je distingue valeur et effectif.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
