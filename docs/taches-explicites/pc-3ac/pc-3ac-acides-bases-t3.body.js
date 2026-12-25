const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Solutions acides et basiques', tache: 3, total: 3, app: 'pc',
    title: 'Ions et sécurité', titleAr: 'الأيونات والسلامة',
    objective: 'Relier le pH aux ions H⁺ et OH⁻ et préparer sans danger une solution diluée.', objectiveAr: 'ربط pH بالأيونات H⁺ و OH⁻ وتحضير محلول مخفف دون خطر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    ions: { fr: 'Solution acide : plus d’ions H⁺ que d’ions OH⁻. Basique : plus d’OH⁻. Neutre : autant.', ar: 'المحلول الحمضي: أيونات H⁺ أكثر من OH⁻. القاعدي: OH⁻ أكثر. المحايد: بنفس العدد.' },
    div: { fr: 'Volume de produit à prendre = volume final ÷ facteur de dilution.', ar: 'حجم المنتوج الواجب أخذه = الحجم النهائي ÷ معامل التخفيف.' },
    litre: { fr: '1 L = 1 000 mL : convertir avant de calculer.', ar: '1 L = 1 000 mL: نحول قبل الحساب.' },
    melange: { fr: 'Ne jamais mélanger javel et produit acide : un gaz toxique se dégage.', ar: 'لا نخلط أبدا جافيل مع منتوج حمضي: ينطلق غاز سام.' },
  },
  keywords: [
    { fr: 'Ion H⁺', ar: 'أيون H⁺', def: 'Responsable de l’acidité.', ex: '' },
    { fr: 'Ion OH⁻', ar: 'أيون OH⁻', def: 'Responsable de la basicité.', ex: '' },
    { fr: 'Neutre', ar: 'محايد', def: 'Autant d’ions H⁺ que d’ions OH⁻.', ex: '' },
    { fr: 'Pictogramme corrosif', ar: 'رمز أكّال', def: 'Gants et lunettes obligatoires.', ex: '' },
    { fr: 'Préparer une dilution', ar: 'تحضير تخفيف', def: 'Prendre V ÷ facteur de produit, compléter avec de l’eau.', ex: '' },
    { fr: 'Ne pas mélanger', ar: 'عدم الخلط', def: 'Javel + acide : gaz toxique (dichlore).', ex: '' },
  ],
  prepare: [
    { q: 'Une solution acide contient surtout des ions…', ar: 'يحتوي المحلول الحمضي أساسا على أيونات…', options: [['H⁺', ''], ['OH⁻', 'ions']] },
    { q: '500 ÷ 10 = ?', ar: '500 ÷ 10 = ؟', options: [['50', ''], ['5 000', 'div']] },
    { q: '2 L = ? mL', ar: '2 L = ؟ mL', options: [['2 000 mL', ''], ['200 mL', 'litre']] },
  ],
  target: { task: 'Expliquer le pH par les ions et préparer une solution diluée en sécurité.', ar: 'تفسير pH بالأيونات وتحضير محلول مخفف بأمان.',
    criteria: ['H⁺ majoritaires : acide ; OH⁻ : basique.', 'V produit = V final ÷ facteur.', 'Eau = V final − V produit.'],
    method: ['Lire le facteur et le volume voulu.', 'Convertir en mL.', 'Diviser pour le produit.', 'Compléter avec l’eau, protégé.'] },
  retiens: [
    { title: 'Les ions', ar: 'الأيونات', lines: ['Acide : ions H⁺ plus nombreux que OH⁻.', 'Basique : ions OH⁻ plus nombreux que H⁺.', 'Neutre (pH 7) : autant des deux.'],
      check: { q: 'Plus d’ions OH⁻ que H⁺ : la solution est…', ar: 'أيونات OH⁻ أكثر من H⁺: المحلول…', options: [['basique', ''], ['acide', 'ions']] } },
    { title: 'Préparer', ar: 'التحضير', lines: ['On veut 1 L de détergent dilué 20 fois.', 'Produit : 1 000 ÷ 20 = 50 mL ; eau : 950 mL.', 'Gants, lunettes ; jamais javel avec un acide.'],
      check: { q: '500 mL dilués 5 fois : produit à prendre ?', ar: '500 mL مخففة 5 مرات: المنتوج الواجب أخذه؟', options: [['100 mL', ''], ['2 500 mL', 'div']] },
      blanks: [
        { text: 'Une solution acide contient plus d’ions {0}.', answers: [0], code: 'ions' },
        { text: 'V produit = V final {0} facteur.', answers: [3], code: 'div' },
        { text: 'On ne mélange jamais la javel avec un {0}.', answers: [4], code: 'melange' },
      ],
      bank: ['H⁺', 'OH⁻', '×', '÷', 'acide', 'savon'] },
  ],
  example: { intro: 'On veut 2 L de solution de nettoyage, en diluant 40 fois un produit concentré. Calculer :', expr: 'le volume de produit et d’eau',
    methods: [ { name: 'mL, division, soustraction', ar: 'mL ثم القسمة ثم الطرح', steps: [
      { predict: { q: '2 L = ?', options: [['2 000 mL', ''], ['200 mL', 'litre']] }, op: '× 1 000', lines: ['V final = 2 000 mL'], why: '' },
      { predict: { q: 'Produit ?', options: [['50 mL', ''], ['80 000 mL', 'div']] }, op: '÷ 40', lines: ['V produit = 2 000 ÷ 40 = 50 mL'], why: '' },
      { op: '2 000 − 50', lines: ['Eau = 1 950 mL'], why: 'On verse le produit dans l’eau, avec des gants.', final: true } ] } ] },
  attention: [
    { claim: 'Une solution neutre ne contient aucun ion.', ar: 'المحلول المحايد لا يحتوي على أي أيون.', truth: false, code: 'ions', why: 'Elle contient autant d’ions H⁺ que d’ions OH⁻.' },
    { claim: 'Pour 1 L dilué 10 fois, on prend 100 mL de produit.', ar: 'للحصول على 1 L مخفف 10 مرات نأخذ 100 mL من المنتوج.', truth: true, code: 'div', why: '1 000 ÷ 10 = 100.' },
    { claim: 'Mélanger javel et détartrant acide nettoie mieux.', ar: 'خلط جافيل مع مزيل الترسبات الحمضي ينظف أفضل.', truth: false, code: 'melange', why: 'Un gaz toxique se dégage : c’est dangereux.' },
  ],
  ensemble: { intro: 'Pour laver le sol, on veut 3 L de solution diluée 30 fois.', expr: 'V = 3 L ; facteur 30',
    steps: [
      { type: 'num', q: 'A. V final = … mL', ans: 3000, traps: [[300, 'litre'], [3, 'litre']], hint: '3 × 1 000.' },
      { type: 'num', q: 'B. Produit = … mL', ans: 100, traps: [[90000, 'div'], [10, 'litre']], hint: '3 000 ÷ 30.' },
      { type: 'num', q: 'C. Eau = … mL', ans: 2900, traps: [[3000, 'div'], [3100, 'div']], hint: '3 000 − 100.' },
      { type: 'mcq', q: 'D. Le produit est basique : il contient surtout…', options: [['des ions OH⁻', ''], ['des ions H⁺', 'ions']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle préparation', levels: [
    { label: 'Niveau 1 · Produit à prendre', make(R) { const V = R.pick([200, 500, 1000]), k = R.pick([2, 4, 5, 10, 20]);
      return numQ({ text: `On veut ${V} mL de solution diluée ${k} fois. Quel volume de produit faut-il ?`, label: 'V₀', unit: 'mL', ans: V / k, traps: [[V * k, 'div'], [V - k, 'div']], hint: `${V} ÷ ${k}.` }); } },
    { label: 'Niveau 2 · Eau à ajouter', make(R) { const V = R.pick([200, 500, 1000]), k = R.pick([4, 5, 10, 20]);
      return numQ({ text: `On veut ${V} mL de solution diluée ${k} fois. Quel volume d’eau faut-il ?`, label: 'eau', unit: 'mL', ans: V - V / k, traps: [[V / k, 'div'], [V, 'div']], hint: `${V} − ${V} ÷ ${k}.` }); } },
    { label: 'Niveau 3 · En litres', make(R) { const L = R.pick([1, 2, 5, 10]), k = R.pick([10, 20, 50, 100]);
      return numQ({ text: `On veut ${L} L de solution diluée ${k} fois. Quel volume de produit, en mL ?`, label: 'V₀', unit: 'mL', ans: L * 1000 / k, traps: [[r2(L / k), 'litre'], [L * 100 / k, 'litre']], hint: `${L} L = ${L * 1000} mL, puis ÷ ${k}.` }); } } ] },
  life: { q: 'Au hammam, on prépare un seau de 10 L d’eau savonneuse diluée 50 fois. Combien de mL de savon liquide faut-il ?', ar: 'في الحمام نحضر سطلا من 10 L من الماء الصابوني المخفف 50 مرة. كم mL من الصابون السائل يلزم؟',
    label: 'savon', unit: 'mL', ans: 200, traps: [[0.2, 'litre'], [500000, 'div']], hint: '10 000 ÷ 50.' },
  check: [
    { type: 'mcq', q: 'Une solution de pH 3 contient…', ar: 'محلول pH = 3 يحتوي على…', options: [['plus d’ions H⁺ que d’OH⁻', ''], ['plus d’ions OH⁻ que de H⁺', 'ions']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Javel et détartrant acide :', ar: 'جافيل ومزيل الترسبات الحمضي:', options: [['ne jamais les mélanger', ''], ['on peut les mélanger', 'melange']] } ],
  pass: 4,
  challenge: { text: 'Un flacon contient 250 mL de produit à diluer 40 fois. Combien de litres de solution peut-on préparer en tout ?', label: 'V', unit: 'L', ans: 10, hint: '250 × 40 mL, puis en L.' },
  summary: [
    { text: 'Je calcule le volume de produit.', from: ['p0', 'c1'] },
    { text: 'Je calcule l’eau à ajouter.', from: ['p1', 'c2'] },
    { text: 'Je convertis les litres.', from: ['p2', 'c3'] },
    { text: 'Je relie pH et ions, et je respecte la sécurité.', from: ['c0', 'c4', 'blanks'] } ],
};
