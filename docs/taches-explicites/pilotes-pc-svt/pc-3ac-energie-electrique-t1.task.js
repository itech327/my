/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Physique-chimie · 3e année collège · L’énergie électrique',
    tache: 1, total: 3, app: 'pc',
    title: 'L’énergie consommée et la facture',
    titleAr: 'الطاقة المستهلكة والفاتورة',
    objective: 'Calculer l’énergie consommée par un appareil avec E = P × t, puis son coût.',
    objectiveAr: 'حساب الطاقة التي يستهلكها جهاز بالعلاقة E = P × t، ثم كلفتها.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux ; les prix du kWh sont choisis pour l’exercice.'
  },
  misconceptions: {
    addPt: { fr: 'L’énergie est un PRODUIT : E = P × t, pas P + t.', ar: 'الطاقة جداء: E = P × t، وليست P + t.' },
    minutes: { fr: 'La durée doit être en heures : 30 min = 30 ÷ 60 = 0,5 h.', ar: 'المدة بالساعات: 30 min = 30 ÷ 60 = 0,5 h.' },
    kwh: { fr: '1 kWh = 1 000 Wh : pour passer des Wh aux kWh, on divise par 1 000.', ar: '1 kWh = 1 000 Wh: للمرور من Wh إلى kWh نقسم على 1 000.' },
    prix: { fr: 'Coût = énergie en kWh × prix d’un kWh.', ar: 'الكلفة = الطاقة بـ kWh × ثمن 1 kWh.' },
    puissance: { fr: 'La puissance (W) n’est pas l’énergie (Wh) : l’énergie dépend aussi de la durée.', ar: 'القدرة (W) ليست هي الطاقة (Wh): الطاقة تتعلق أيضا بالمدة.' },
  },
  keywords: [
    { fr: 'Puissance', ar: 'القدرة', def: 'Ce que l’appareil demande à chaque instant, en watts (W).', ex: 'bouilloire : 2 000 W' },
    { fr: 'Durée', ar: 'المدة', def: 'Temps de fonctionnement, en heures (h).', ex: '45 min = 0,75 h' },
    { fr: 'Énergie', ar: 'الطاقة', def: 'E = P × t, en wattheures (Wh).', ex: '100 W × 3 h = 300 Wh' },
    { fr: 'Kilowattheure', ar: 'كيلوواط ساعة', def: '1 kWh = 1 000 Wh.', ex: '2 500 Wh = 2,5 kWh' },
    { fr: 'Compteur', ar: 'العداد', def: 'Il mesure l’énergie consommée par la maison, en kWh.', ex: '' },
    { fr: 'Facture', ar: 'الفاتورة', def: 'Coût = kWh consommés × prix du kWh.', ex: '' },
  ],
  prepare: [
    { q: '30 min = ? h', ar: '30 min = ؟ h', options: [['0,5 h', ''], ['0,3 h', 'minutes']] },
    { q: '1 500 Wh = ? kWh', ar: '1 500 Wh = ؟ kWh', options: [['1,5 kWh', ''], ['1 500 000 kWh', 'kwh']] },
    { q: '2 000 × 3 = ?', ar: '2 000 × 3 = ؟', options: [['6 000', ''], ['2 003', 'addPt']] },
  ],
  target: {
    task: 'Calculer l’énergie consommée par un appareil, puis ce qu’elle coûte.',
    ar: 'حساب الطاقة التي يستهلكها جهاز، ثم كلفتها.',
    criteria: ['J’écris la durée en heures.', 'Je calcule E = P × t en Wh, puis en kWh.', 'Je multiplie les kWh par le prix d’un kWh.'],
    method: ['Lire P (en W) et t.', 'Convertir t en heures.', 'E = P × t, puis ÷ 1 000 pour les kWh.', 'Coût = kWh × prix.'],
  },
  retiens: [
    { title: 'E = P × t', ar: 'E = P × t', lines: ['P en watts (W) et t en heures (h) : E en wattheures (Wh).', 'Bouilloire de 2 000 W pendant 0,25 h : E = 2 000 × 0,25 = 500 Wh.', '1 kWh = 1 000 Wh.'],
      check: { q: 'Lampe de 60 W allumée 5 h. E = ?', ar: 'مصباح 60 W مشتعل 5 h. E = ؟', options: [['300 Wh', ''], ['65 Wh', 'addPt']] } },
    { title: 'Minutes et coût', ar: 'الدقائق والكلفة', lines: ['45 min = 45 ÷ 60 = 0,75 h.', 'Coût = E (en kWh) × prix d’un kWh.', '3 kWh à 1,20 DH le kWh : 3 × 1,20 = 3,60 DH.'],
      check: { q: '20 min = ? h', ar: '20 min = ؟ h', options: [['environ 0,33 h', ''], ['0,2 h', 'minutes']] },
      blanks: [
        { text: 'Pour passer des minutes aux heures, on divise par {0}.', answers: [0], code: 'minutes' },
        { text: 'Pour passer des Wh aux kWh, on divise par {0}.', answers: [2], code: 'kwh' },
        { text: 'Le prix se calcule avec l’énergie en {0}.', answers: [4], code: 'prix' },
      ],
      bank: ['60', '100', '1 000', '10', 'kWh', 'W'] },
  ],
  example: {
    intro: 'Un climatiseur de 1 500 W fonctionne 6 h par jour pendant les 30 jours d’août. Le kWh coûte 1,20 DH. Calculer :', expr: 'le coût du mois',
    methods: [
      { name: 'Jour, mois, coût', ar: 'اليوم، الشهر، الكلفة', steps: [
        { predict: { q: 'Énergie par jour ?', options: [['9 000 Wh', ''], ['1 506 Wh', 'addPt']] }, op: '× 6 h', lines: ['E = 1 500 × 6 = 9 000 Wh = 9 kWh'], why: 'On divise par 1 000 pour passer en kWh.' },
        { predict: { q: 'Énergie du mois ?', options: [['270 kWh', ''], ['270 000 kWh', 'kwh']] }, op: '× 30', lines: ['E = 9 × 30 = 270 kWh'], why: '' },
        { op: '× 1,20', lines: ['Coût = 270 × 1,20 = 324 DH'], why: 'Le prix s’applique aux kWh.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Un four de 2 000 W allumé 30 min consomme 60 000 Wh.', ar: 'فرن 2 000 W مشتعل 30 min يستهلك 60 000 Wh.', truth: false, code: 'minutes', why: '30 min = 0,5 h, donc E = 2 000 × 0,5 = 1 000 Wh.' },
    { claim: 'Un appareil plus puissant consomme toujours plus d’énergie.', ar: 'الجهاز الأقوى يستهلك دائما طاقة أكبر.', truth: false, code: 'puissance', why: '2 000 W pendant 0,1 h = 200 Wh, moins que 100 W pendant 5 h = 500 Wh.' },
    { claim: '2 500 Wh = 2,5 kWh.', ar: '2 500 Wh = 2,5 kWh.', truth: true, code: 'kwh', why: '2 500 ÷ 1 000 = 2,5.' },
  ],
  ensemble: {
    intro: 'Un fer à repasser de 1 200 W sert 45 min. Le kWh coûte 1,20 DH.', expr: 'P = 1 200 W ; t = 45 min',
    steps: [
      { type: 'num', q: 'A. t = … h', ans: 0.75, traps: [[45, 'minutes'], [0.45, 'minutes']], hint: '45 ÷ 60.' },
      { type: 'num', q: 'B. E = … Wh', ans: 900, traps: [[54000, 'minutes'], [1245, 'addPt']], hint: '1 200 × 0,75.' },
      { type: 'num', q: 'C. E = … kWh', ans: 0.9, traps: [[900000, 'kwh'], [9, 'kwh']], hint: '900 ÷ 1 000.' },
      { type: 'num', q: 'D. Coût = … DH', ans: 1.08, traps: [[1080, 'prix'], [0.9, 'prix']], hint: '0,9 × 1,20.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvel appareil',
    levels: [
      { label: 'Niveau 1 · Énergie en Wh', make(R) { const P = R.pick([40, 60, 100, 150, 500, 800, 1000, 1200, 1500, 2000, 2200]), t = R.int(2, 8);
        return numQ({ text: `Un appareil de ${SP(P)} W fonctionne ${t} h. Calcule l’énergie consommée.`, label: 'E', unit: 'Wh', ans: P * t, traps: [[P + t, 'addPt'], [r2(P * t / 1000), 'kwh']], hint: `${SP(P)} × ${t}.` }); } },
      { label: 'Niveau 2 · Durée en minutes', make(R) { const P = R.pick([600, 1200, 1800, 2400, 3000, 900, 1500]), m = R.pick([10, 15, 20, 30, 40, 45, 90]);
        return numQ({ text: `Un appareil de ${SP(P)} W fonctionne ${m} min. Calcule l’énergie consommée.`, label: 'E', unit: 'Wh', ans: r2(P * m / 60), traps: [[P * m, 'minutes'], [r2(P * m / 100), 'minutes'], [P + m, 'addPt']], hint: `${m} min = ${m} ÷ 60 h.` }); } },
      { label: 'Niveau 3 · Coût', make(R) { const P = R.pick([1000, 1500, 2000, 2500]), t = R.int(1, 5), d = R.pick([10, 20, 30]), px = R.pick([1, 1.2, 1.5]), k = P * t * d / 1000;
        return numQ({ text: `Un appareil de ${SP(P)} W fonctionne ${t} h par jour pendant ${d} jours. Le kWh coûte ${N(px)} DH. Calcule le coût.`, label: 'Coût', unit: 'DH', ans: r2(k * px), traps: [[r2(P * t * d * px), 'kwh'], [r2(k), 'prix']], hint: `${SP(P)} × ${t} × ${d} ÷ 1 000 kWh, puis × ${N(px)}.` }); } },
    ],
  },
  life: {
    q: 'Ton téléphone se charge chaque nuit 2 h avec un chargeur de 20 W. Quelle énergie en Wh pour 30 nuits ?',
    ar: 'يُشحن هاتفك كل ليلة ساعتين بشاحن 20 W. ما الطاقة بـ Wh خلال 30 ليلة؟',
    label: 'E', unit: 'Wh', ans: 1200, traps: [[52, 'addPt'], [1.2, 'kwh']],
    hint: '20 W × 2 h × 30 nuits.',
  },
  check: [
    { type: 'mcq', q: 'Quelle unité le compteur électrique de la maison affiche-t-il ?', ar: 'ما الوحدة التي يعرضها عداد الكهرباء في المنزل؟', options: [['le kWh', ''], ['le W', 'puissance']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un radiateur de 1 000 W allumé 15 min consomme…', ar: 'مدفأة 1 000 W مشتعلة 15 min تستهلك…', options: [['250 Wh', ''], ['15 000 Wh', 'minutes']] },
  ],
  pass: 4,
  challenge: { text: 'Une lampe LED de 10 W remplace une lampe de 60 W. Elle brille 5 h par jour pendant 30 jours. Combien de kWh économise-t-on ?', label: 'Économie', unit: 'kWh', ans: 7.5,
    hint: '(60 − 10) × 5 × 30 Wh, puis ÷ 1 000.' },
  summary: [
    { text: 'Je calcule E = P × t en Wh.', from: ['p0', 'ret0'] },
    { text: 'Je convertis les minutes en heures.', from: ['p1', 'c4'] },
    { text: 'Je passe des Wh aux kWh.', from: ['c0', 'blanks'] },
    { text: 'Je calcule le coût d’une consommation.', from: ['p2', 'c3'] },
  ],
};
/* TASK:END */
