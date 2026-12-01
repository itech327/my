/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Triangles isométriques et semblables',
    tache: 1, total: 3,
    title: 'Triangles isométriques',
    titleAr: 'المثلثات المتقايسة',
    objective: 'Reconnaître deux triangles isométriques et en déduire des longueurs et des angles égaux.',
    objectiveAr: 'التعرف على مثلثين متقايسين واستنتاج أطوال وزوايا متساوية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    homologue: { fr: 'On associe les éléments HOMOLOGUES : dans ABC ≅ DEF, A ↔ D, B ↔ E, C ↔ F, donc AB = DE.', ar: 'نربط العناصر المتناظرة: في ABC ≅ DEF، A ↔ D و B ↔ E و C ↔ F، إذن AB = DE.' },
    cas: { fr: 'Trois angles égaux ne suffisent PAS : il faut au moins une longueur.', ar: 'ثلاث زوايا متساوية لا تكفي: يلزم طول واحد على الأقل.' },
    angle: { fr: 'Pour le cas « côté-angle-côté », l’angle doit être ENTRE les deux côtés.', ar: 'في حالة «ضلع-زاوية-ضلع» يجب أن تكون الزاوية بين الضلعين.' },
    total: { fr: 'Les angles d’un triangle font 180°.', ar: 'زوايا المثلث مجموعها 180°.' },
  },
  keywords: [
    { fr: 'Isométriques', ar: 'متقايسان', def: 'Superposables : mêmes longueurs, mêmes angles.', ex: '' },
    { fr: 'Homologues', ar: 'متناظرة', def: 'Éléments qui se correspondent.', ex: 'AB et DE' },
    { fr: 'Cas CCC', ar: 'حالة ض.ض.ض', def: 'Trois côtés égaux deux à deux.', ex: '' },
    { fr: 'Cas CAC', ar: 'حالة ض.ز.ض', def: 'Deux côtés et l’angle compris.', ex: '' },
    { fr: 'Cas ACA', ar: 'حالة ز.ض.ز', def: 'Un côté et les deux angles adjacents.', ex: '' },
    { fr: 'Notation', ar: 'الترميز', def: 'L’ordre des lettres indique les homologues.', ex: '' },
  ],
  prepare: [
    { q: 'ABC ≅ DEF. Le côté homologue de [BC] est…', ar: 'ABC ≅ DEF. الضلع المناظر لـ [BC] هو…', options: [['[EF]', ''], ['[DE]', 'homologue']] },
    { q: 'Deux triangles avec les mêmes angles sont forcément isométriques ?', ar: 'مثلثان لهما نفس الزوايا متقايسان بالضرورة؟', options: [['non', ''], ['oui', 'cas']] },
    { q: '180 − 50 − 75 = ?', ar: '180 − 50 − 75 = ؟', options: [['55', ''], ['105', 'total']] },
  ],
  target: {
    task: 'Utiliser deux triangles isométriques pour trouver une mesure.',
    ar: 'استعمال مثلثين متقايسين لإيجاد قياس.',
    criteria: ['Je repère les sommets homologues (ordre des lettres).', 'J’associe côté avec côté, angle avec angle.', 'Je reporte la mesure.'],
    method: ['Écrire ABC ≅ DEF.', 'A ↔ D, B ↔ E, C ↔ F.', 'AB = DE, BC = EF, AC = DF.', 'Â = D̂, B̂ = Ê, Ĉ = F̂.'],
  },
  retiens: [
    { title: 'Les homologues', ar: 'المتناظرات', lines: ['ABC ≅ MNP : AB = MN, BC = NP, AC = MP.', 'Â = M̂, B̂ = N̂, Ĉ = P̂.', 'BC = 7 : NP = 7.'],
      check: { q: 'ABC ≅ MNP, Ĉ = 64°. Quel angle vaut 64° ?', ar: 'ABC ≅ MNP و Ĉ = 64°. أي زاوية تساوي 64°؟', options: [['P̂', ''], ['N̂', 'homologue'], ['M̂', 'homologue']] } },
    { title: 'Les cas', ar: 'الحالات', lines: ['CCC : trois côtés égaux.', 'CAC : deux côtés et l’angle compris.', 'ACA : un côté et ses deux angles.'],
      check: { q: 'AB = DE, AC = DF et Â = D̂. Cas ?', ar: 'AB = DE و AC = DF و Â = D̂. الحالة؟', options: [['CAC', ''], ['CCC', 'angle'], ['aucun', 'cas']] },
      blanks: [
        { text: 'Dans ABC ≅ DEF, [AB] correspond à {0}.', answers: [0], code: 'homologue' },
        { text: 'Trois angles égaux ne {0} pas.', answers: [2], code: 'cas' },
        { text: 'Dans le cas CAC, l’angle est {0} les deux côtés.', answers: [4], code: 'angle' },
      ],
      bank: ['[DE]', '[EF]', 'suffisent', 'comptent', 'entre', 'hors de'] },
  ],
  example: {
    intro: 'RST ≅ UVW. RS = 5, ST = 8, R̂ = 72°, Ŝ = 46°. Calculer :', expr: 'UV, VW et Ŵ',
    methods: [
      { name: 'Homologues', ar: 'المتناظرات', steps: [
        { predict: { q: 'UV = ?', options: [['5', ''], ['8', 'homologue']] }, op: 'RS ↔ UV', lines: ['UV = 5'], why: '' },
        { op: 'ST ↔ VW', lines: ['VW = 8'], why: '' },
        { predict: { q: 'Ŵ = ?', options: [['62°', ''], ['118°', 'total']] }, op: 'T̂ ↔ Ŵ', lines: ['T̂ = 180 − 72 − 46 = 62° = Ŵ'], why: '' },
        { lines: ['UV = 5, VW = 8, Ŵ = 62°'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'ABC ≅ DEF ⇒ AC = EF.', ar: 'ABC ≅ DEF ⇒ AC = EF.', truth: false, code: 'homologue', why: 'AC = DF.' },
    { claim: 'Trois côtés égaux deux à deux ⇒ isométriques.', ar: 'ثلاثة أضلاع متساوية مثنى مثنى ⇒ متقايسان.', truth: true, code: 'cas', why: 'cas CCC.' },
    { claim: 'Deux côtés égaux et un angle non compris suffisent.', ar: 'ضلعان متساويان وزاوية غير محصورة تكفي.', truth: false, code: 'angle', why: 'l’angle doit être compris.' },
  ],
  ensemble: {
    intro: 'KLM ≅ PQR. KL = 9, LM = 12, KM = 10, K̂ = 80°, L̂ = 55°.', expr: 'KLM ≅ PQR',
    steps: [
      { type: 'num', q: 'A. QR = …', ans: 12, traps: [[9, 'homologue'], [10, 'homologue']], hint: 'LM ↔ QR.' },
      { type: 'num', q: 'B. Q̂ = …', ans: 55, traps: [[80, 'homologue']], hint: 'L̂ ↔ Q̂.' },
      { type: 'num', q: 'C. R̂ = …', ans: 45, traps: [[135, 'total']], hint: '180 − 80 − 55.' },
    ],
  },
  practice: {
    prompt: 'ABC ≅ DEF (A ↔ D, B ↔ E, C ↔ F). Calcule.', newLabel: 'Nouveau couple',
    levels: [
      { label: 'Niveau 1 · Un côté', make(R) { const s = [R.int(3, 20), R.int(3, 20), R.int(3, 20)]; if (new Set(s).size < 3) return this.make(R);
        const k = R.int(0, 2), nm = ['AB', 'BC', 'AC'][k], im = ['DE', 'EF', 'DF'][k];
        return numQ({ text: `AB = ${s[0]}, BC = ${s[1]}, AC = ${s[2]}. Calcule ${im}.`, label: im, ans: s[k], traps: [[s[(k + 1) % 3], 'homologue'], [s[(k + 2) % 3], 'homologue']], hint: `${im} ↔ ${nm}.` }); } },
      { label: 'Niveau 2 · Un angle', make(R) { const a = R.int(30, 90), b = R.int(25, 150 - a), c = 180 - a - b; if (new Set([a, b, c]).size < 3) return this.make(R);
        return numQ({ text: `Â = ${a}° et B̂ = ${b}°. Calcule Ê.`, label: 'Ê', unit: '°', ans: b, traps: [[a, 'homologue'], [c, 'homologue']], hint: 'Ê ↔ B̂.' }); } },
      { label: 'Niveau 3 · Angle avec 180°', make(R) { const a = R.int(30, 90), b = R.int(25, 150 - a), c = 180 - a - b; if (new Set([a, b, c]).size < 3) return this.make(R);
        return numQ({ text: `Â = ${a}° et B̂ = ${b}°. Calcule F̂.`, label: 'F̂', unit: '°', ans: c, traps: [[a, 'homologue'], [b, 'homologue'], [360 - a - b, 'total']], hint: `F̂ ↔ Ĉ = 180 − ${a} − ${b}.` }); } },
    ],
  },
  life: {
    q: 'Deux équerres identiques (isométriques) ABC et DEF. Sur la première, l’hypoténuse [BC] mesure 25 cm. Combien mesure [EF] sur la seconde ?',
    ar: 'كوسان متماثلان (متقايسان) ABC و DEF. في الأول الوتر [BC] طوله 25 cm. كم طول [EF] في الثاني؟',
    label: 'EF', unit: 'cm', ans: 25, traps: [[50, 'cas'], [12.5, 'cas']],
    hint: 'EF ↔ BC.',
  },
  check: [
    { type: 'mcq', q: 'ABC ≅ XYZ. Ŷ = ?', ar: 'ABC ≅ XYZ. Ŷ = ؟', options: [['B̂', ''], ['Ĉ', 'homologue']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Lequel n’est PAS un cas d’isométrie ?', ar: 'أي منها ليس حالة تقايس؟', options: [['trois angles égaux', ''], ['trois côtés égaux', 'cas'], ['un côté et ses deux angles', 'cas']] },
  ],
  pass: 4,
  challenge: { text: 'ABC ≅ DEF, périmètre de ABC 36 cm, DE = 10 cm, EF = 15 cm. Calcule AC.', label: 'AC', unit: 'cm', ans: 11,
    hint: 'AB = 10, BC = 15.' },
  summary: [
    { text: 'Je trouve un côté homologue.', from: ['p0', 'ret0'] },
    { text: 'Je trouve un angle homologue.', from: ['p1', 'c2'] },
    { text: 'J’utilise aussi la somme 180°.', from: ['p2', 'c3'] },
    { text: 'Je connais les cas d’isométrie.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
