/* svt2ac · lessons. Pilot: tectonique; the others are listed as soon. */
(() => {
const PC = window.PC2AC;
PC.VOIX = { tectonique: 'لقيتي قوقعة ديال البحر فوق جبال الأطلس. شكون اللي طلعها حتى لتما؟' };
const b = (fr, ar) => ({ fr, ar });
PC.lessons.push({
  id: 'tectonique', n: 1, sym: 'Pl', fam: 'env', sem: 1,
  title: b('La tectonique des plaques', 'تكتونية الصفائح'),
  hook: {
    title: b('La coquille du Haut Atlas', 'قوقعة الأطلس الكبير'),
    tease: b('Une coquille d’animal marin, prise dans une roche, haut dans la montagne.', 'قوقعة حيوان بحري محبوسة في صخرة، عالياً في الجبل.'),
    text: b('Dans le Haut Atlas, loin de toute plage, des roches contiennent des ammonites. Ces animaux vivaient dans la mer, il y a plus de 100 millions d’années.', 'في الأطلس الكبير، بعيداً عن أي شاطئ، توجد صخور تحتوي على الأمونيتات. كانت هذه الحيوانات تعيش في البحر منذ أكثر من 100 مليون سنة.'),
    q: b('Comment cette coquille est-elle arrivée si haut ?', 'كيف وصلت هذه القوقعة إلى هذا الارتفاع؟'),
    options: [
      b('La mer montait autrefois jusqu’aux sommets d’aujourd’hui.', 'كان البحر قديماً يصل إلى قمم اليوم.'),
      b('Des animaux ont transporté les coquilles en montagne.', 'نقلت حيوانات القواقع إلى الجبل.'),
      { ...b('La roche s’est formée sous la mer, puis elle a été soulevée.', 'تكونت الصخرة تحت البحر ثم رُفعت.'), ok: true },
    ],
    reveal: b('La roche s’est déposée au fond de la mer, avec la coquille dedans. La plaque africaine et la plaque eurasiatique se sont ensuite rapprochées : les couches se sont plissées et soulevées.', 'ترسبت الصخرة في قاع البحر وبداخلها القوقعة. ثم تقاربت الصفيحة الإفريقية والصفيحة الأوراسية، فانطوت الطبقات وارتفعت.'),
  },
  cards: [
    { t: b('La dérive des continents', 'زحزحة القارات'), b: b('En 1912, Alfred Wegener propose que les continents se déplacent. Ses arguments : les côtes de l’Afrique et de l’Amérique du Sud s’emboîtent, on y trouve les mêmes fossiles et des roches qui se prolongent d’un continent à l’autre.', 'في 1912 اقترح ألفريد فيجنر أن القارات تتحرك. حججه: تطابق ساحلي إفريقيا وأمريكا الجنوبية، ووجود نفس المستحاثات، وامتداد الصخور من قارة إلى أخرى.') },
    { t: b('Les plaques', 'الصفائح'), b: b('La surface de la Terre (la lithosphère, environ 100 km d’épaisseur) est découpée en plaques rigides qui se déplacent sur une couche plus déformable, l’asthénosphère.', 'سطح الأرض (الغلاف الصخري، بسمك حوالي 100 km) مقسم إلى صفائح صلبة تتحرك فوق طبقة أكثر ليونة هي الأستينوسفير.') },
    { t: b('Trois sortes de limites', 'ثلاثة أنواع من الحدود'), b: b('Divergence : les plaques s’écartent, à la dorsale, et un plancher océanique neuf se forme. Convergence : elles se rapprochent ; une plaque océanique plonge sous l’autre (subduction) ou deux continents entrent en collision. Coulissage : elles glissent l’une contre l’autre.', 'التباعد: تبتعد الصفائح عند الذروة المحيطية ويتكون قاع محيطي جديد. التقارب: تنغرز صفيحة محيطية تحت أخرى (الطمر) أو تصطدم قارتان. الانزلاق: تنزلق الواحدة بمحاذاة الأخرى.') },
    { t: b('De la Pangée à l’Atlantique', 'من البانجيا إلى الأطلسي'), b: b('Il y a environ 250 millions d’années, les continents formaient un seul bloc, la Pangée. Au fond de l’Atlantique, les basaltes sont de plus en plus vieux quand on s’éloigne de la dorsale : le plancher océanique se forme à la dorsale puis s’écarte.', 'منذ حوالي 250 مليون سنة كانت القارات كتلة واحدة هي البانجيا. في قاع الأطلسي يزداد عمر البازلت كلما ابتعدنا عن الذروة: يتكون القاع عند الذروة ثم يبتعد عنها.') },
  ],
  labs: [
    { tab: b('Recoller les continents', 'إلصاق القارات'), sim: 'drift',
      intro: b('Remonte le temps avec le curseur. Puis affiche les indices de Wegener.', 'عد بالزمن إلى الوراء بالمؤشر، ثم أظهر أدلة فيجنر.'),
      missions: [
        { id: 'colle', text: 'Remonte le temps jusqu’à refermer l’océan.', ar: 'عد بالزمن حتى يُغلق المحيط.' },
        { id: 'fos', text: 'Affiche les fossiles communs.', ar: 'أظهر المستحاثات المشتركة.' },
        { id: 'roc', text: 'Affiche les roches anciennes.', ar: 'أظهر الصخور القديمة.' },
      ], required: ['colle', 'fos', 'roc'] },
    { tab: b('Les limites des plaques', 'حدود الصفائح'), sim: 'bounds',
      intro: b('Choisis un mouvement, une vitesse et une durée.', 'اختر الحركة والسرعة والمدة.'),
      missions: [
        { id: 'mont', text: 'Fabrique une chaîne de montagnes.', ar: 'كوّن سلسلة جبلية.' },
        { id: 'ocean', text: 'Ouvre un océan d’au moins 200 km.', ar: 'افتح محيطاً عرضه 200 km على الأقل.' },
      ], required: ['mont', 'ocean'] },
  ],
  lexique: [
    ['plaque lithosphérique', 'صفيحة صخرية', 'Grand morceau rigide de la surface de la Terre.'],
    ['dérive des continents', 'زحزحة القارات', 'Déplacement lent des continents au cours du temps.'],
    ['dorsale océanique', 'ذروة محيطية', 'Chaîne sous-marine où deux plaques s’écartent.'],
    ['fosse océanique', 'حفرة محيطية', 'Creux très profond là où une plaque plonge.'],
    ['subduction', 'الطمر', 'Plongée d’une plaque océanique sous une autre plaque.'],
    ['collision', 'اصطدام', 'Affrontement de deux continents qui se rapprochent.'],
    ['convergence', 'تقارب', 'Rapprochement de deux plaques.'],
    ['divergence', 'تباعد', 'Écartement de deux plaques.'],
  ].map(([f, a, d]) => ({ fr: f, ar: a, def: { fr: d } })),
  quiz: [
    { q: b('Lequel est un argument de Wegener ?', 'أي من الآتي حجة من حجج فيجنر؟'), options: [b('La Lune attire les continents.', 'القمر يجذب القارات.'), b('Les mêmes fossiles des deux côtés de l’Atlantique.', 'نفس المستحاثات على ضفتي الأطلسي.'), b('Il pleut autant en Afrique qu’au Brésil.', 'تسقط نفس الأمطار في إفريقيا والبرازيل.')], ok: 1,
      why: b('Un reptile comme Mesosaurus ne pouvait pas traverser un océan : les deux continents étaient réunis.', 'زاحف مثل الميزوزور لا يستطيع عبور محيط: كانت القارتان ملتحمتين.') },
    { q: b('À la dorsale océanique, les plaques :', 'عند الذروة المحيطية، الصفائح:'), options: [b('se rapprochent', 'تتقارب'), b('restent immobiles', 'تبقى ثابتة'), b('s’écartent', 'تتباعد')], ok: 2,
      why: b('Elles s’écartent ; du magma monte et forme un plancher océanique neuf.', 'تتباعد، فتصعد الصهارة ويكوّن قاعاً محيطياً جديداً.') },
    { q: b('Une plaque avance de 2 cm par an. En 1 million d’années, elle parcourt :', 'تتحرك صفيحة بسرعة 2 cm في السنة. في مليون سنة تقطع:'), options: [b('20 km', '20 km'), b('2 km', '2 km'), b('200 km', '200 km')], ok: 0,
      why: b('2 cm × 1 000 000 = 2 000 000 cm = 20 000 m = 20 km.', '2 cm × 1 000 000 = 2 000 000 cm = 20 km.') },
    { q: b('Quand une plaque océanique rencontre une plaque continentale :', 'عندما تلتقي صفيحة محيطية بصفيحة قارية:'), options: [b('la continentale plonge dessous', 'تنغرز القارية تحتها'), b('les deux s’arrêtent', 'تتوقف الصفيحتان'), b('l’océanique plonge dessous', 'تنغرز المحيطية تحتها')], ok: 2,
      why: b('La plaque océanique, plus dense, plonge : c’est la subduction.', 'الصفيحة المحيطية أكثر كثافة فتنغرز: إنه الطمر.') },
    { q: b('L’Atlas s’est soulevé surtout parce que :', 'ارتفع الأطلس أساساً لأن:'), options: [b('l’Atlantique a débordé', 'المحيط الأطلسي فاض'), b('l’Afrique et l’Eurasie se sont rapprochées', 'تقاربت إفريقيا وأوراسيا'), b('la pluie a creusé les vallées', 'حفرت الأمطار الأودية')], ok: 1,
      why: b('La convergence a plissé et soulevé les couches, y compris d’anciens fonds marins.', 'أدى التقارب إلى طي الطبقات ورفعها، ومنها قيعان بحرية قديمة.') },
  ],
  memo: { formula: 'distance = vitesse × durée · 1 cm/an pendant 1 Ma = 10 km', points: [
    b('La lithosphère est découpée en plaques qui bougent de quelques centimètres par an.', 'الغلاف الصخري مقسم إلى صفائح تتحرك ببضعة سنتيمترات في السنة.'),
    b('Wegener : côtes qui s’emboîtent, mêmes fossiles, mêmes roches.', 'فيجنر: تطابق السواحل، نفس المستحاثات، نفس الصخور.'),
    b('Divergence à la dorsale : un océan s’ouvre.', 'التباعد عند الذروة: يتسع المحيط.'),
    b('Convergence : subduction ou collision, montagnes et séismes.', 'التقارب: طمر أو اصطدام، جبال وزلازل.'),
  ] },
});
[[2, 'Ss', 'Les séismes', 'الزلازل', 1], [3, 'Vo', 'Les volcans', 'البراكين', 1], [4, 'Rm', 'Les roches magmatiques', 'الصخور الصهارية', 1], [5, 'Df', 'Les déformations tectoniques', 'التشوهات التكتونية', 1], [6, 'Cm', 'Les chaînes de montagnes', 'السلاسل الجبلية', 1],
 [7, 'An', 'La reproduction chez les animaux', 'التوالد عند الحيوانات', 2], [8, 'Pf', 'La reproduction des plantes', 'التوالد عند النباتات', 2], [9, 'Hu', 'La reproduction chez l’Homme', 'التوالد عند الإنسان', 2], [10, 'Hé', 'L’hérédité', 'الوراثة', 2]]
  .forEach(([n, sym, f, a, sem]) => PC.lessons.push({ id: 'l' + n, n, sym, fam: sem === 1 ? 'env' : 'elec', sem, soon: true, title: b(f, a) }));
})();
