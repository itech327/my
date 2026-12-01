/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Vecteurs et translation',
    tache: 2, total: 3,
    title: 'Vecteurs égaux et parallélogramme',
    titleAr: 'المتجهات المتساوية ومتوازي الأضلاع',
    objective: 'AB = DC (vecteurs) si et seulement si ABCD est un parallélogramme ; en déduire des longueurs.',
    objectiveAr: 'AB = DC (متجهات) إذا وفقط إذا كان ABCD متوازي أضلاع؛ واستنتاج أطوال.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'Vecteur AB = vecteur DC donne le parallélogramme ABCD (attention à l’ordre : D C, pas C D).', ar: 'المتجهة AB = المتجهة DC تعطي متوازي الأضلاع ABCD (انتبه للترتيب: D C وليس C D).' },
    sens: { fr: 'Deux vecteurs égaux ont même direction, même SENS et même longueur.', ar: 'متجهتان متساويتان لهما نفس الاتجاه ونفس المنحى ونفس الطول.' },
    longueur: { fr: 'Dans le parallélogramme ABCD : AB = DC et AD = BC.', ar: 'في متوازي الأضلاع ABCD: AB = DC و AD = BC.' },
    perim: { fr: 'Périmètre = 2 × (AB + BC).', ar: 'المحيط = 2 × (AB + BC).' },
  },
  keywords: [
    { fr: 'Vecteurs égaux', ar: 'متجهتان متساويتان', def: 'Même direction, sens, longueur.', ex: '' },
    { fr: 'AB = DC', ar: 'AB = DC', def: 'ABCD parallélogramme.', ex: '' },
    { fr: 'Direction', ar: 'الاتجاه', def: 'La droite (AB).', ex: '' },
    { fr: 'Sens', ar: 'المنحى', def: 'De A vers B.', ex: '' },
    { fr: 'Vecteur opposé', ar: 'متجهة مقابلة', def: 'BA est l’opposé de AB.', ex: '' },
    { fr: 'Milieu', ar: 'المنتصف', def: 'AI = IB (vecteurs) si I milieu de [AB].', ex: '' },
  ],
  prepare: [
    { q: 'ABCD parallélogramme, AB = 7. DC = ?', ar: 'ABCD متوازي أضلاع و AB = 7. DC = ؟', options: [['7', ''], ['14', 'longueur']] },
    { q: 'Vecteurs AB et BA :', ar: 'المتجهتان AB و BA:', options: [['opposés', ''], ['égaux', 'sens']] },
    { q: '2 × (5 + 3) = ?', ar: '2 × (5 + 3) = ؟', options: [['16', ''], ['8', 'perim']] },
  ],
  target: {
    task: 'Utiliser l’égalité de vecteurs pour reconnaître un parallélogramme et calculer des longueurs.',
    ar: 'استعمال تساوي المتجهات للتعرف على متوازي أضلاع وحساب أطوال.',
    criteria: ['Je lis l’égalité de vecteurs dans le bon ordre.', 'J’en déduis le parallélogramme.', 'J’utilise les côtés opposés égaux.'],
    method: ['AB = DC ⇒ ABCD parallélogramme.', 'AB = DC (longueurs) et AD = BC.', 'Périmètre = 2 × (AB + AD).', 'Vérifier le sens.'],
  },
  retiens: [
    { title: 'L’équivalence', ar: 'التكافؤ', lines: ['Vecteur AB = vecteur DC.', 'Donc ABCD est un parallélogramme.', 'Et réciproquement.'],
      check: { q: 'Vecteur EF = vecteur HG. Le parallélogramme est…', ar: 'المتجهة EF = المتجهة HG. متوازي الأضلاع هو…', options: [['EFGH', ''], ['EFHG', 'ordre']] } },
    { title: 'Longueurs', ar: 'الأطوال', lines: ['AB = DC (vecteurs), AB = 8, AD = 5.', 'DC = 8, BC = 5.', 'Périmètre : 26.'],
      check: { q: 'Vecteur AB = vecteur DC, AB = 6, BC = 4. Périmètre ?', ar: 'المتجهة AB = المتجهة DC و AB = 6 و BC = 4. المحيط؟', options: [['20', ''], ['10', 'perim'], ['24', 'longueur']] },
      blanks: [
        { text: 'Vecteur AB = vecteur DC ⇒ ABCD est un {0}.', answers: [0], code: 'ordre' },
        { text: 'Deux vecteurs égaux ont le même {0}.', answers: [2], code: 'sens' },
        { text: 'Dans ABCD, AD = {0}.', answers: [4], code: 'longueur' },
      ],
      bank: ['parallélogramme', 'trapèze', 'sens', 'milieu', 'BC', 'DC'] },
  ],
  example: {
    intro: 'Vecteur MN = vecteur QP, MN = 9 cm et MQ = 4,5 cm. Calculer :', expr: 'QP, NP et le périmètre',
    methods: [
      { name: 'Parallélogramme', ar: 'متوازي الأضلاع', steps: [
        { predict: { q: 'MNPQ est…', options: [['un parallélogramme', ''], ['un trapèze quelconque', 'ordre']] }, op: 'conclure', lines: ['MNPQ parallélogramme'], why: '' },
        { predict: { q: 'NP = ?', options: [['4,5 cm', ''], ['9 cm', 'longueur']] }, op: 'côtés', lines: ['QP = 9 cm, NP = 4,5 cm'], why: '' },
        { lines: ['Périmètre = 2 × (9 + 4,5) = 27 cm'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Vecteur AB = vecteur CD ⇒ ABCD parallélogramme.', ar: 'المتجهة AB = المتجهة CD ⇒ ABCD متوازي أضلاع.', truth: false, code: 'ordre', why: 'c’est ABDC.' },
    { claim: 'Vecteur AB = vecteur DC ⇒ AD = BC.', ar: 'المتجهة AB = المتجهة DC ⇒ AD = BC.', truth: true, code: 'longueur', why: '' },
    { claim: 'AB et BA sont égaux.', ar: 'AB و BA متساويتان.', truth: false, code: 'sens', why: 'sens contraires.' },
  ],
  ensemble: {
    intro: 'Vecteur RS = vecteur UT, RS = 12, RU = 7.', expr: 'RS = 12 · RU = 7',
    steps: [
      { type: 'mcq', q: 'A. Le parallélogramme est…', options: [['RSTU', ''], ['RSUT', 'ordre']] },
      { type: 'num', q: 'B. ST = …', ans: 7, traps: [[12, 'longueur']], hint: 'ST = RU.' },
      { type: 'num', q: 'C. Périmètre = …', ans: 38, traps: [[19, 'perim']], hint: '2 × (12 + 7).' },
    ],
  },
  practice: {
    prompt: 'Vecteur AB = vecteur DC. Calcule.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Côté opposé', make(R) { const a = R.int(2, 25), b = R.int(2, 25); if (a === b) return this.make(R);
        return numQ({ text: `AB = ${a} cm et AD = ${b} cm. Calcule DC.`, label: 'DC', unit: 'cm', ans: a, traps: [[b, 'longueur'], [2 * a, 'perim']], hint: 'DC = AB.' }); } },
      { label: 'Niveau 2 · L’autre côté', make(R) { const a = R.int(2, 25), b = R.int(2, 25); if (a === b) return this.make(R);
        return numQ({ text: `AB = ${a} cm et AD = ${b} cm. Calcule BC.`, label: 'BC', unit: 'cm', ans: b, traps: [[a, 'longueur'], [a + b, 'perim']], hint: 'BC = AD.' }); } },
      { label: 'Niveau 3 · Périmètre', make(R) { const a = R.int(2, 25), b = R.int(2, 25); if (a === b) return this.make(R);
        return numQ({ text: `AB = ${a} cm et BC = ${b} cm. Calcule le périmètre de ABCD.`, label: 'Périmètre', unit: 'cm', ans: 2 * (a + b), traps: [[a + b, 'perim'], [4 * a, 'longueur'], [a * b, 'perim']].filter(t => t[0] !== 2 * (a + b)), hint: `2 × (${a} + ${b}).` }); } },
    ],
  },
  life: {
    q: 'Un cadre est construit avec vecteur AB = vecteur DC ; AB = 45 cm et BC = 30 cm. Longueur de baguette pour tout le tour, en cm ?',
    ar: 'إطار مبني بحيث المتجهة AB = المتجهة DC؛ AB = 45 cm و BC = 30 cm. طول القضيب اللازم للدوران كله بالسنتيمتر؟',
    label: 'Longueur', unit: 'cm', ans: 150, traps: [[75, 'perim'], [180, 'longueur']],
    hint: '2 × 75.',
  },
  check: [
    { type: 'mcq', q: 'Vecteur KL = vecteur NM. Le parallélogramme est…', ar: 'المتجهة KL = المتجهة NM. متوازي الأضلاع هو…', options: [['KLMN', ''], ['KLNM', 'ordre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Deux vecteurs égaux ont…', ar: 'متجهتان متساويتان لهما…', options: [['même direction, sens et longueur', ''], ['seulement la même longueur', 'sens']] },
  ],
  pass: 4,
  challenge: { text: 'Vecteur AB = vecteur DC, périmètre de ABCD 50 cm, AB = 16 cm. Calcule AD.', label: 'AD', unit: 'cm', ans: 9,
    hint: 'AB + AD = 25.' },
  summary: [
    { text: 'Je trouve un côté opposé.', from: ['p0', 'ret0'] },
    { text: 'Je trouve l’autre côté.', from: ['p1', 'c2'] },
    { text: 'Je calcule un périmètre.', from: ['p2', 'c3'] },
    { text: 'Je lis l’ordre des lettres.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
