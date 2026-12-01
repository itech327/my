/* TASK:BEGIN · the only block that changes from one task to another */
const sum = a => a.reduce((x, y) => x + y, 0);

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Statistiques',
    tache: 2, total: 3,
    title: 'Les effectifs cumulés',
    titleAr: 'الحصيصات المتراكمة',
    objective: 'Calculer les effectifs cumulés croissants et répondre à « combien ont au plus… ».',
    objectiveAr: 'حساب الحصيصات المتراكمة التزايدية والإجابة عن «كم عدد من لهم على الأكثر…».',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    cumul: { fr: 'L’effectif cumulé d’une valeur = son effectif + tous les effectifs des valeurs plus petites.', ar: 'الحصيص المتراكم لقيمة = حصيصها + كل حصيصات القيم الأصغر منها.' },
    seul: { fr: 'L’effectif cumulé n’est pas l’effectif seul de la valeur.', ar: 'الحصيص المتراكم ليس حصيص القيمة وحدها.' },
    dernier: { fr: 'Le dernier effectif cumulé est toujours l’effectif total.', ar: 'آخر حصيص متراكم هو دائمًا الحصيص الإجمالي.' },
    auplus: { fr: '« Au plus 12 » veut dire 12 ou moins : on lit l’effectif cumulé de 12.', ar: '«على الأكثر 12» تعني 12 أو أقل: نقرأ الحصيص المتراكم لـ 12.' },
    aumoins: { fr: '« Au moins 14 » = total − effectif cumulé de la valeur juste avant 14.', ar: '«على الأقل 14» = المجموع − الحصيص المتراكم للقيمة التي قبل 14.' },
  },
  keywords: [
    { fr: 'Effectif cumulé croissant', ar: 'الحصيص المتراكم التزايدي', def: 'Somme des effectifs jusqu’à cette valeur.', ex: '4, 4+9 = 13, …' },
    { fr: 'Au plus', ar: 'على الأكثر', def: 'Inférieur ou égal.', ex: 'au plus 12 : ≤ 12' },
    { fr: 'Au moins', ar: 'على الأقل', def: 'Supérieur ou égal.', ex: 'au moins 14 : ≥ 14' },
    { fr: 'Valeurs rangées', ar: 'قيم مرتبة', def: 'Du plus petit au plus grand.', ex: '8, 10, 12' },
    { fr: 'Dernier cumul', ar: 'آخر تراكم', def: 'Égal à l’effectif total.', ex: '30' },
    { fr: 'Médiane', ar: 'الوسيط', def: 'APPRO : la valeur du milieu, lue avec les cumuls.', ex: '' },
  ],
  prepare: [
    { q: '3 + 5 + 8 = ?', ar: '3 + 5 + 8 = ؟', options: [['16', ''], ['8', 'seul']] },
    { q: '« Au plus 10 » veut dire…', ar: '«على الأكثر 10» تعني…', options: [['10 ou moins', ''], ['plus de 10', 'auplus']] },
    { q: '30 − 18 = ?', ar: '30 − 18 = ؟', options: [['12', ''], ['48', 'aumoins']] },
  ],
  target: {
    task: 'Calculer et utiliser les effectifs cumulés.',
    ar: 'حساب واستعمال الحصيصات المتراكمة.',
    criteria: ['Je range les valeurs dans l’ordre croissant.', 'J’additionne les effectifs au fur et à mesure.', 'Je lis le bon cumul pour « au plus » ou « au moins ».'],
    method: ['1er cumul = 1er effectif.', 'Cumul suivant = cumul précédent + effectif.', 'Le dernier cumul = total.', '« Au plus v » : cumul de v. « Au moins v » : total − cumul d’avant.'],
  },
  retiens: [
    { title: 'Calculer les cumuls', ar: 'حساب التراكمات', lines: ['Notes : 8 | 10 | 12 | 14 ; effectifs : 3 | 7 | 6 | 4.', 'Cumuls : 3 | 10 | 16 | 20.', '16 élèves ont au plus 12.'],
      check: { q: 'Effectifs : 2 | 5 | 9 | 4. Le 3e cumul ?', ar: 'الحصيصات: 2 | 5 | 9 | 4. التراكم الثالث؟', options: [['16', ''], ['9', 'seul'], ['14', 'cumul']] } },
    { title: 'Au moins', ar: 'على الأقل', lines: ['Total 20, cumul de 10 = 10.', 'Au moins 12 : 20 − 10 = 10 élèves.', 'Vérification : 6 + 4 = 10 ✓.'],
      check: { q: 'Total 30, cumul jusqu’à 11 = 18. Au moins 12 ?', ar: 'المجموع 30، التراكم حتى 11 = 18. على الأقل 12؟', options: [['12', ''], ['18', 'aumoins'], ['48', 'aumoins']] },
      blanks: [
        { text: 'Le dernier effectif cumulé est égal à {0}.', answers: [0], code: 'dernier' },
        { text: '« Au plus 12 » : je lis le cumul de {0}.', answers: [2], code: 'auplus' },
        { text: 'Cumul suivant = cumul précédent {0} effectif.', answers: [4], code: 'cumul' },
      ],
      bank: ['l’effectif total', 'la plus grande valeur', '12', '14', '+', '×'] },
  ],
  example: {
    intro: 'Nombre de livres lus par mois :', expr: 'Livres : 0 | 1 | 2 | 3 | 4\nEffectif : 5 | 8 | 7 | 4 | 1',
    methods: [
      { name: 'Cumuls', ar: 'التراكمات', steps: [
        { predict: { q: 'Les cumuls sont…', options: [['5 | 13 | 20 | 24 | 25', ''], ['5 | 8 | 7 | 4 | 1', 'seul'], ['5 | 13 | 15 | 11 | 5', 'cumul']] }, op: 'cumuls', lines: ['5 | 13 | 20 | 24 | 25'], why: 'On ajoute chaque effectif au cumul précédent.' },
        { predict: { q: 'Au plus 2 livres :', options: [['20 élèves', ''], ['7 élèves', 'seul']] }, op: 'au plus', lines: ['20 élèves lisent au plus 2 livres'], why: 'Cumul de 2.' },
        { lines: ['Au moins 3 livres : 25 − 20 = 5 élèves'], why: 'Total − cumul de 2.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le dernier cumul vaut l’effectif total.', ar: 'آخر تراكم يساوي الحصيص الإجمالي.', truth: true, code: 'dernier', why: 'on a tout additionné.' },
    { claim: 'Effectifs 4 | 6 | 5 : les cumuls sont 4 | 6 | 5.', ar: 'الحصيصات 4 | 6 | 5: التراكمات 4 | 6 | 5.', truth: false, code: 'seul', why: '4 | 10 | 15.' },
    { claim: 'Au moins 14 = cumul de 14.', ar: 'على الأقل 14 = تراكم 14.', truth: false, code: 'aumoins', why: 'c’est total − cumul de la valeur avant 14.' },
  ],
  ensemble: {
    intro: 'Âges des joueurs d’un club :', expr: 'Âge : 12 | 13 | 14 | 15\nEffectif : 6 | 9 | 10 | 5',
    steps: [
      { type: 'num', q: 'A. Cumul de 13 = …', ans: 15, traps: [[9, 'seul']], hint: '6 + 9.' },
      { type: 'num', q: 'B. Au plus 14 ans : …', ans: 25, traps: [[10, 'seul'], [15, 'auplus']], hint: '15 + 10.' },
      { type: 'num', q: 'C. Au moins 14 ans : …', ans: 15, traps: [[5, 'aumoins'], [25, 'aumoins']], hint: '30 − 15.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle série',
    levels: [
      { label: 'Niveau 1 · Un cumul', make(R) {
        const v = [8, 10, 12, 14, 16], e = v.map(() => R.int(1, 9)), i = R.int(1, 4), c = sum(e.slice(0, i + 1));
        return numQ({ text: `Notes : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Calcule l’effectif cumulé de la note ${v[i]}.`, label: 'Cumul', ans: c, traps: [[e[i], 'seul'], [sum(e.slice(0, i)), 'cumul'], [sum(e.slice(i)), 'cumul']].filter(t => t[0] !== c), hint: `${e.slice(0, i + 1).join(' + ')}.` });
      } },
      { label: 'Niveau 2 · Au plus', make(R) {
        const v = [1, 2, 3, 4, 5], e = v.map(() => R.int(1, 10)), i = R.int(1, 3), c = sum(e.slice(0, i + 1));
        return numQ({ text: `Nombre d’enfants par famille : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Combien de familles ont au plus ${v[i]} enfants ?`, label: 'Familles', ans: c, traps: [[e[i], 'seul'], [sum(e.slice(i)), 'auplus'], [sum(e.slice(0, i)), 'auplus']].filter(t => t[0] !== c), hint: 'Additionne jusqu’à cette valeur.' });
      } },
      { label: 'Niveau 3 · Au moins', make(R) {
        const v = [10, 11, 12, 13, 14], e = v.map(() => R.int(1, 10)), i = R.int(1, 4), T = sum(e), a = T - sum(e.slice(0, i));
        return numQ({ text: `Âges : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Combien ont au moins ${v[i]} ans ?`, label: 'Nombre', ans: a, traps: [[sum(e.slice(0, i + 1)), 'aumoins'], [e[i], 'seul'], [T - sum(e.slice(0, i + 1)), 'aumoins']].filter(t => t[0] !== a), hint: `Total ${T} − cumul de ${v[i - 1]}.` });
      } },
    ],
  },
  life: {
    q: 'Un médecin note la durée d’attente (min) : 10 | 20 | 30 | 40 avec effectifs 12 | 15 | 9 | 4. Combien de patients ont attendu au plus 20 min ?',
    ar: 'طبيب يسجل مدة الانتظار (min): 10 | 20 | 30 | 40 بالحصيصات 12 | 15 | 9 | 4. كم مريضًا انتظر على الأكثر 20 دقيقة؟',
    label: 'Patients', ans: 27, traps: [[15, 'seul'], [28, 'auplus']],
    hint: '12 + 15.',
  },
  check: [
    { type: 'mcq', q: 'Effectifs 3 | 4 | 8. Les cumuls sont…', ar: 'الحصيصات 3 | 4 | 8. التراكمات…', options: [['3 | 7 | 15', ''], ['3 | 4 | 8', 'seul'], ['15 | 12 | 8', 'cumul']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le dernier effectif cumulé d’une série de 32 élèves est…', ar: 'آخر حصيص متراكم لسلسلة من 32 تلميذًا هو…', options: [['32', ''], ['l’effectif de la dernière valeur', 'dernier']] },
  ],
  pass: 4,
  challenge: { text: 'Cumuls : 4 | 11 | 19 | 25. Quel est l’effectif de la 3e valeur ?', label: 'Effectif', ans: 8,
    hint: '19 − 11.' },
  summary: [
    { text: 'Je calcule un effectif cumulé.', from: ['p0', 'ret0'] },
    { text: 'Je réponds à « au plus ».', from: ['p1', 'c2'] },
    { text: 'Je réponds à « au moins ».', from: ['p2', 'c3'] },
    { text: 'Je sais que le dernier cumul est le total.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
