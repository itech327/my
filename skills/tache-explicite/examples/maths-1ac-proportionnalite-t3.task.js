/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · La proportionnalité',
    tache: 3, total: 3,
    title: 'Calculer avec des pourcentages',
    titleAr: 'الحساب بالنسب المئوية',
    objective: 'Calculer p % d’une quantité, retrouver un pourcentage, et appliquer une réduction ou une augmentation.',
    objectiveAr: 'حساب p % من كمية، وإيجاد نسبة مئوية، وتطبيق تخفيض أو زيادة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    cent: { fr: 'p % veut dire p pour 100 : on multiplie par p puis on divise par 100.', ar: 'p % تعني p من 100: نضرب في p ثم نقسم على 100.' },
    soustrait: { fr: 'Un pourcentage n’est pas un nombre à soustraire directement : 20 % de 150 = 30, pas 20.', ar: 'النسبة المئوية ليست عددًا نطرحه مباشرة: 20 % من 150 = 30 وليس 20.' },
    final: { fr: 'La réduction est la remise ; le prix à payer = prix − remise.', ar: 'التخفيض هو قيمة الخصم؛ الثمن المؤدى = الثمن − الخصم.' },
    inverse: { fr: 'Pourcentage = partie ÷ total × 100, pas total ÷ partie.', ar: 'النسبة المئوية = الجزء ÷ الكل × 100 وليس الكل ÷ الجزء.' },
    sens: { fr: 'Augmentation → on ajoute ; réduction → on enlève.', ar: 'زيادة ← نضيف؛ تخفيض ← نطرح.' },
  },
  keywords: [
    { fr: 'Pourcentage', ar: 'نسبة مئوية', def: 'Une proportion sur 100.', ex: '25 % = 25/100' },
    { fr: 'p % de N', ar: 'p % من N', def: 'N × p ÷ 100.', ex: '10 % de 80 = 8' },
    { fr: 'Remise', ar: 'خصم', def: 'Ce qu’on enlève au prix.', ex: '20 % de 150 DH = 30 DH' },
    { fr: 'Prix final', ar: 'الثمن النهائي', def: 'Prix après remise ou augmentation.', ex: '150 − 30 = 120 DH' },
    { fr: 'Augmentation', ar: 'زيادة', def: 'Ce qu’on ajoute.', ex: '+10 %' },
    { fr: 'Taux', ar: 'نسبة', def: 'Le pourcentage cherché.', ex: '12 sur 48 → 25 %' },
  ],
  prepare: [
    { q: '50 % de 60 = ?', ar: '50 % من 60 = ؟', options: [['30', ''], ['10', 'soustrait']] },
    { q: '10 % de 250 = ?', ar: '10 % من 250 = ؟', options: [['25', ''], ['240', 'soustrait'], ['2500', 'cent']] },
    { q: '15 ÷ 60 × 100 = ?', ar: '15 ÷ 60 × 100 = ؟', options: [['25', ''], ['400', 'inverse']] },
  ],
  target: {
    task: 'Calculer et utiliser un pourcentage dans une situation de la vie.',
    ar: 'حساب واستعمال نسبة مئوية في وضعية من الحياة.',
    criteria: ['Je calcule p % de N par N × p ÷ 100.', 'Je retrouve un pourcentage par partie ÷ total × 100.', 'Pour un prix final, j’enlève ou j’ajoute la part calculée.'],
    method: ['Lire : que cherche-t-on ? la part, le taux ou le prix final ?', 'Part = N × p ÷ 100.', 'Taux = partie ÷ total × 100.', 'Prix final = prix ± part.'],
  },
  retiens: [
    { title: 'p % de N', ar: 'p % من N', lines: ['30 % de 240 = 240 × 30 ÷ 100.', '= 7200 ÷ 100 = 72.', 'Raccourci : 10 % de 240 = 24, donc 30 % = 72.'],
      check: { q: '25 % de 80 = ?', ar: '25 % من 80 = ؟', options: [['20', ''], ['55', 'soustrait'], ['2000', 'cent']] } },
    { title: 'Remise et taux', ar: 'الخصم والنسبة', lines: ['Un sac à 200 DH, remise 15 % : 200 × 15 ÷ 100 = 30 DH.', 'Prix final : 200 − 30 = 170 DH.', '18 élèves sur 30 sont des filles : 18 ÷ 30 × 100 = 60 %.'],
      check: { q: 'Un pull à 120 DH, remise 25 %. Prix final ?', ar: 'كنزة بـ 120 درهمًا، خصم 25 %. الثمن النهائي؟', options: [['90 DH', ''], ['30 DH', 'final'], ['95 DH', 'soustrait']] },
      blanks: [
        { text: '20 % de 50 = 50 × 20 {0} 100.', answers: [0], code: 'cent' },
        { text: 'Après une remise, le prix {0}.', answers: [2], code: 'sens' },
        { text: 'Taux = partie ÷ {0} × 100.', answers: [4], code: 'inverse' },
      ],
      bank: ['÷', '+', 'baisse', 'monte', 'total', 'partie'] },
  ],
  example: {
    intro: 'Un téléphone coûte 1 500 DH. Son prix augmente de 8 %. Nouveau prix ?', expr: '1 500 DH, + 8 %',
    methods: [
      { name: 'Part puis prix', ar: 'الجزء ثم الثمن', steps: [
        { predict: { q: '8 % de 1 500 = ?', options: [['120', ''], ['8', 'soustrait'], ['12 000', 'cent']] }, op: '× 8 ÷ 100', lines: ['Augmentation : 120 DH'], why: '1 500 × 8 ÷ 100.' },
        { predict: { q: 'Nouveau prix :', options: [['1 620 DH', ''], ['1 380 DH', 'sens']] }, op: '+', lines: ['1 500 + 120 = 1 620 DH'], why: 'Augmentation : on ajoute.' },
        { lines: ['Nouveau prix : 1 620 DH'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '20 % de 300 DH, c’est 20 DH.', ar: '20 % من 300 درهم هي 20 درهمًا.', truth: false, code: 'soustrait', why: '300 × 20 ÷ 100 = 60.' },
    { claim: '9 sur 36 représente 25 %.', ar: '9 من 36 تمثل 25 %.', truth: true, code: 'inverse', why: '9 ÷ 36 × 100 = 25.' },
    { claim: 'Après une remise de 10 % sur 80 DH, on paie 8 DH.', ar: 'بعد خصم 10 % من 80 درهمًا نؤدي 8 دراهم.', truth: false, code: 'final', why: '8 DH est la remise ; on paie 72 DH.' },
  ],
  ensemble: {
    intro: 'Des chaussures à 350 DH sont soldées à −30 %.', expr: '350 DH, − 30 %',
    steps: [
      { type: 'num', q: 'A. Remise = 350 × 30 ÷ 100 = …', ans: 105, traps: [[30, 'soustrait'], [10500, 'cent']], hint: '10 % = 35.' },
      { type: 'num', q: 'B. Prix final = …', ans: 245, traps: [[105, 'final'], [455, 'sens'], [320, 'soustrait']], hint: '350 − 105.' },
      { type: 'mcq', q: 'C. On paie donc… % du prix', options: [['70 %', ''], ['30 %', 'final']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · p % de N', make(R) {
        const p = R.pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), n = R.int(2, 40) * 20; if (n === 100) return this.make(R);
        return numQ({ text: `Calcule ${p} % de ${n}.`, label: 'Résultat', ans: r2(n * p / 100), traps: [[p, 'soustrait'], [n * p, 'cent'], [n - p, 'soustrait']], hint: `${n} × ${p} ÷ 100.` });
      } },
      { label: 'Niveau 2 · Retrouver le pourcentage', make(R) {
        const p = R.pick([10, 20, 25, 40, 50, 60, 75, 80]), t = R.int(1, 20) * 20, a = t * p / 100;
        return numQ({ text: `Dans un collège, ${a} élèves sur ${t} viennent à pied. Quel pourcentage ?`, label: 'Pourcentage', unit: '%', ans: p, traps: [[r2(t / a * 100), 'inverse'], [r2(a / t), 'cent']], hint: `${a} ÷ ${t} × 100.` });
      } },
      { label: 'Niveau 3 · Prix final', make(R) {
        const p = R.pick([10, 15, 20, 25, 30, 40, 50]), n = R.int(2, 40) * 20, up = R.int(0, 1), d = n * p / 100;
        return numQ({ text: up ? `Un article à ${n} DH augmente de ${p} %. Nouveau prix ?` : `Un article à ${n} DH a une remise de ${p} %. Prix à payer ?`, label: 'Prix', unit: 'DH', ans: up ? n + d : n - d, traps: [[d, 'final'], [up ? n - d : n + d, 'sens'], [up ? n + p : n - p, 'soustrait']], hint: `${p} % de ${n} = ${R.nf(d, 2)}.` });
      } },
    ],
  },
  life: {
    q: 'Le salaire de Karim est 4 000 DH. Il épargne 15 % chaque mois. Combien épargne-t-il par mois, en DH ?',
    ar: 'راتب كريم 4 000 درهم. يدخر 15 % كل شهر. كم يدخر في الشهر بالدرهم؟',
    label: 'Épargne', unit: 'DH', ans: 600, traps: [[15, 'soustrait'], [3400, 'final'], [60000, 'cent']],
    hint: '10 % = 400, 5 % = 200.',
  },
  check: [
    { type: 'mcq', q: '40 % de 50 = ?', ar: '40 % من 50 = ؟', options: [['20', ''], ['10', 'soustrait'], ['2000', 'cent']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Après une remise de 20 %, on paie…', ar: 'بعد خصم 20 % نؤدي…', options: [['80 % du prix', ''], ['20 % du prix', 'final'], ['120 % du prix', 'sens']] },
  ],
  pass: 4,
  challenge: { text: 'Un prix de 200 DH augmente de 10 %, puis baisse de 10 %. Prix final ?', label: 'Prix', unit: 'DH', ans: 198,
    hint: '220 DH, puis 10 % de 220.' },
  summary: [
    { text: 'Je calcule p % d’une quantité.', from: ['p0', 'ret0'] },
    { text: 'Je retrouve un pourcentage.', from: ['p1', 'c2'] },
    { text: 'Je calcule un prix après remise ou augmentation.', from: ['p2', 'c3'] },
    { text: 'Je distingue remise et prix final.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
