/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Physique-chimie · 3e année collège · L’énergie électrique',
    tache: 3, total: 3, app: 'pc',
    title: 'Le joule et le compteur',
    titleAr: 'الجول والعداد',
    objective: 'Exprimer une énergie en joules et calculer une consommation à partir des index du compteur.',
    objectiveAr: 'التعبير عن طاقة بالجول وحساب استهلاك انطلاقا من أرقام العداد.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux ; les prix du kWh sont choisis pour l’exercice.'
  },
  misconceptions: {
    secondes: { fr: 'Pour des joules, la durée est en secondes : 1 min = 60 s, 1 h = 3 600 s.', ar: 'للحصول على الجول، المدة بالثواني: 1 min = 60 s و 1 h = 3 600 s.' },
    joule: { fr: '1 Wh = 3 600 J et 1 kWh = 3 600 000 J.', ar: '1 Wh = 3 600 J و 1 kWh = 3 600 000 J.' },
    index: { fr: 'La consommation est la DIFFÉRENCE des deux index : nouvel index − ancien index.', ar: 'الاستهلاك هو الفرق بين الرقمين: الرقم الجديد − الرقم القديم.' },
    addPt: { fr: 'L’énergie est un PRODUIT : E = P × t.', ar: 'الطاقة جداء: E = P × t.' },
    kwh: { fr: '1 kWh = 1 000 Wh : pour passer des Wh aux kWh, on divise par 1 000.', ar: '1 kWh = 1 000 Wh: للمرور من Wh إلى kWh نقسم على 1 000.' },
    prix: { fr: 'Coût = énergie en kWh × prix d’un kWh.', ar: 'الكلفة = الطاقة بـ kWh × ثمن 1 kWh.' },
    puissance: { fr: 'Le compteur mesure l’énergie (kWh), pas la puissance (W).', ar: 'العداد يقيس الطاقة (kWh)، وليس القدرة (W).' },
  },
  keywords: [
    { fr: 'Joule', ar: 'الجول', def: 'Unité internationale d’énergie : E (J) = P (W) × t (s).', ex: '60 W × 10 s = 600 J' },
    { fr: 'Seconde', ar: 'الثانية', def: '1 h = 60 min = 3 600 s.', ex: '' },
    { fr: 'Wh et J', ar: 'Wh و J', def: '1 Wh = 3 600 J.', ex: '10 Wh = 36 000 J' },
    { fr: 'kWh et J', ar: 'kWh و J', def: '1 kWh = 3 600 000 J = 3,6 × 10⁶ J.', ex: '' },
    { fr: 'Index', ar: 'رقم العداد', def: 'Le nombre affiché par le compteur, en kWh.', ex: '24 615 kWh' },
    { fr: 'Consommation', ar: 'الاستهلاك', def: 'Nouvel index − ancien index.', ex: '24 853 − 24 615 = 238 kWh' },
  ],
  prepare: [
    { q: '5 min = ? s', ar: '5 min = ؟ s', options: [['300 s', ''], ['5 s', 'secondes']] },
    { q: '1 h = ? s', ar: '1 h = ؟ s', options: [['3 600 s', ''], ['60 s', 'secondes']] },
    { q: '12 410 − 12 230 = ?', ar: '12 410 − 12 230 = ؟', options: [['180', ''], ['12 410', 'index']] },
  ],
  target: {
    task: 'Exprimer une énergie en joules et calculer ce qu’indique une facture.',
    ar: 'التعبير عن طاقة بالجول وحساب ما تبينه الفاتورة.',
    criteria: ['Pour des joules : P en W et t en s.', '1 Wh = 3 600 J.', 'Consommation = nouvel index − ancien index.'],
    method: ['Convertir la durée en secondes.', 'E = P × t en joules.', 'Soustraire les deux index du compteur.', 'Multiplier les kWh par le prix.'],
  },
  retiens: [
    { title: 'L’énergie en joules', ar: 'الطاقة بالجول', lines: ['P en W et t en s : E en joules (J).', 'Lampe de 60 W pendant 5 min = 300 s : E = 60 × 300 = 18 000 J.', '1 Wh = 3 600 J ; 1 kWh = 3 600 000 J.'],
      check: { q: '20 W pendant 1 min. E = ?', ar: '20 W لمدة 1 min. E = ؟', options: [['1 200 J', ''], ['20 J', 'secondes']] } },
    { title: 'Lire le compteur', ar: 'قراءة العداد', lines: ['1er mars : 31 240 kWh. 1er avril : 31 420 kWh.', 'Consommation = 31 420 − 31 240 = 180 kWh.', 'À 1,20 DH le kWh : 180 × 1,20 = 216 DH.'],
      check: { q: 'Index : 8 050 puis 8 170. Consommation ?', ar: 'الرقمان: 8 050 ثم 8 170. الاستهلاك؟', options: [['120 kWh', ''], ['8 170 kWh', 'index']] },
      blanks: [
        { text: '1 h = {0} s.', answers: [0], code: 'secondes' },
        { text: '1 kWh = {0} Wh.', answers: [2], code: 'kwh' },
        { text: 'La consommation est la {0} des deux index.', answers: [4], code: 'index' },
      ],
      bank: ['3 600', '60', '1 000', 'somme', 'différence', '100'] },
  ],
  example: {
    intro: 'Le compteur affichait 24 615 kWh le 1er novembre et 24 853 kWh le 1er décembre. Le kWh coûte 1,20 DH. Calculer :', expr: 'la consommation et le coût du mois',
    methods: [
      { name: 'Différence, puis prix', ar: 'الفرق ثم الثمن', steps: [
        { predict: { q: 'Consommation du mois ?', options: [['238 kWh', ''], ['24 853 kWh', 'index']] }, op: '−', lines: ['24 853 − 24 615 = 238 kWh'], why: 'Le compteur compte depuis son installation.' },
        { predict: { q: 'Coût ?', options: [['285,60 DH', ''], ['238 DH', 'prix']] }, op: '× 1,20', lines: ['Coût = 238 × 1,20 = 285,60 DH'], why: '' },
        { lines: ['En joules : 238 × 3 600 000 ≈ 8,6 × 10⁸ J.'], why: 'Le kWh évite d’écrire des nombres géants.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Une lampe de 60 W allumée 10 min consomme 600 J.', ar: 'مصباح 60 W مشتعل 10 min يستهلك 600 J.', truth: false, code: 'secondes', why: '10 min = 600 s : E = 60 × 600 = 36 000 J.' },
    { claim: '2 Wh = 7 200 J.', ar: '2 Wh = 7 200 J.', truth: true, code: 'joule', why: '2 × 3 600 = 7 200.' },
    { claim: 'Le compteur affiche 15 300 : la famille a consommé 15 300 kWh ce mois.', ar: 'العداد يعرض 15 300: استهلكت الأسرة 15 300 kWh هذا الشهر.', truth: false, code: 'index', why: 'il faut soustraire l’index du mois précédent.' },
  ],
  ensemble: {
    intro: 'Une lampe de 60 W reste allumée 10 min.', expr: 'P = 60 W ; t = 10 min',
    steps: [
      { type: 'num', q: 'A. t = … s', ans: 600, traps: [[10, 'secondes'], [1000, 'secondes']], hint: '10 × 60.' },
      { type: 'num', q: 'B. E = … J', ans: 36000, traps: [[600, 'secondes'], [660, 'addPt']], hint: '60 × 600.' },
      { type: 'num', q: 'C. E = … Wh', ans: 10, traps: [[36, 'joule'], [600, 'joule']], hint: '36 000 ÷ 3 600.' },
      { type: 'mcq', q: 'D. Des Wh aux J, on multiplie par…', options: [['3 600', ''], ['1 000', 'joule']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle situation',
    levels: [
      { label: 'Niveau 1 · Joules', make(R) { const P = R.pick([5, 10, 20, 40, 60, 100, 500, 1000]), m = R.int(1, 10);
        return numQ({ text: `Un appareil de ${SP(P)} W fonctionne ${m} min. Calcule l’énergie consommée en joules.`, label: 'E', unit: 'J', ans: P * m * 60, traps: [[P * m, 'secondes'], [P + m * 60, 'addPt'], [P * m * 3600, 'secondes']], hint: `${m} min = ${m * 60} s, puis ${SP(P)} × ${m * 60}.` }); } },
      { label: 'Niveau 2 · Wh en J', make(R) { const w = R.pick([1, 2, 3, 5, 10, 20, 50, 100]);
        return numQ({ text: `Convertis ${w} Wh en joules.`, label: 'E', unit: 'J', ans: w * 3600, traps: [[w * 60, 'joule'], [w * 1000, 'joule']], hint: `${w} × 3 600.` }); } },
      { label: 'Niveau 3 · Facture', make(R) { const a = R.int(10000, 39000), c = R.int(80, 400), px = R.pick([1, 1.2, 1.5]);
        return numQ({ text: `Index du compteur : ${SP(a)} kWh au début du mois, ${SP(a + c)} kWh à la fin. Le kWh coûte ${N(px)} DH. Calcule le coût du mois.`, label: 'Coût', unit: 'DH', ans: r2(c * px), traps: [[r2((a + c) * px), 'index'], [c, 'prix']], hint: `${SP(a + c)} − ${SP(a)}, puis × ${N(px)}.` }); } },
    ],
  },
  life: {
    q: 'Pendant les 15 jours des vacances, ta console de jeux de 150 W tourne 3 h par jour. Quelle énergie consomme-t-elle, en kWh ?',
    ar: 'خلال 15 يوما من العطلة، تشتغل وحدة الألعاب ذات 150 W ثلاث ساعات يوميا. ما الطاقة التي تستهلكها بـ kWh؟',
    label: 'E', unit: 'kWh', ans: 6.75, traps: [[6750, 'kwh'], [168, 'addPt']],
    hint: '150 × 3 × 15 Wh, puis ÷ 1 000.',
  },
  check: [
    { type: 'mcq', q: 'Le compteur électrique mesure…', ar: 'العداد الكهربائي يقيس…', options: [['l’énergie consommée', ''], ['la puissance', 'puissance']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '1 kWh = ?', ar: '1 kWh = ؟', options: [['3 600 000 J', ''], ['1 000 J', 'joule']] },
  ],
  pass: 4,
  challenge: { text: 'Un chauffe-eau de 2 000 W chauffe l’eau en 1 h 30 min. Quelle énergie, en mégajoules (1 MJ = 1 000 000 J) ?', label: 'E', unit: 'MJ', ans: 10.8,
    hint: '1 h 30 min = 5 400 s.' },
  summary: [
    { text: 'Je calcule une énergie en joules.', from: ['p0', 'ret0'] },
    { text: 'Je convertis des Wh en J.', from: ['p1', 'c4'] },
    { text: 'Je lis les index du compteur.', from: ['p2', 'c3'] },
    { text: 'Je sais ce que mesure le compteur.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
