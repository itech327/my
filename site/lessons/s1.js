/* pc2ac · Semestre 1 · La matière (programme 2AC, parcours international) */
(() => {
const PC = window.PC2AC, SP = PC.specs;
/* turn a Pro question (options [[label, code]], code '' = right) into a quiz item; the order of options is mixed by a fixed rule */
PC.fromPro = (spec, item, rot = 1) => {
  const n = item.options.length, order = item.options.map((_, i) => (i + rot) % n);
  const opts = order.map(i => item.options[i]);
  const okIdx = opts.findIndex(o => o[1] === '');
  const mis = spec.misconceptions;
  const wrongCode = (item.options.find(o => o[1]) || [])[1];
  return {
    q: { fr: item.q, ar: item.ar },
    options: opts.map(o => ({ fr: o[0], ar: o[2] || '' })),
    ok: okIdx,
    why: (Object.entries(PC.WHY).find(([k]) => item.q.startsWith(k)) || [])[1] || null,
    whyWrong: opts.map(o => (o[1] ? mis[o[1]] : null)),
  };
};

/* explanation shown after a right answer to a Pro question (the misconception texts explain the wrong ones) */
const WHY = PC.WHY = Object.assign(PC.WHY || {}, {
  "Dans l'air, le gaz le plus abondant": { fr: 'Le diazote représente environ 78 % de l’air, presque quatre fois plus que le dioxygène (21 %).', ar: 'يمثل ثنائي الآزوت حوالي 78 % من الهواء، أي تقريباً أربع مرات أكثر من ثنائي الأكسجين (21 %).' },
  'Une bougie brûle sous une cloche posée': { fr: 'La bougie consomme le dioxygène, environ un cinquième de l’air ; l’eau prend sa place. Le diazote, qui ne brûle pas, reste.', ar: 'تستهلك الشمعة ثنائي الأكسجين، أي حوالي خُمس الهواء، فيأخذ الماء مكانه. ويبقى ثنائي الآزوت الذي لا يحترق.' },
  'On brûle du charbon dans un flacon': { fr: 'L’eau de chaux se trouble en présence de dioxyde de carbone : la combustion du carbone en a produit.', ar: 'يتعكر ماء الجير بوجود ثنائي أكسيد الكربون: لقد أنتجه احتراق الكربون.' },
  'Sur la gazinière, une flamme jaune': { fr: 'Sans assez de dioxygène, une partie du carbone ne brûle pas : il noircit la casserole. C’est une combustion incomplète.', ar: 'بدون ما يكفي من ثنائي الأكسجين لا يحترق جزء من الكربون فيسوّد القدر: إنه احتراق غير كامل.' },
  'Le sulfate de cuivre anhydre bleuit': { fr: 'Le sulfate de cuivre anhydre bleuit au contact de l’eau : la combustion du butane produit de l’eau.', ar: 'تزرقّ كبريتات النحاس اللامائية عند ملامسة الماء: احتراق البوتان ينتج الماء.' },
  'Un chauffe-eau à gaz dans une salle': { fr: 'Dans une pièce fermée, le dioxygène s’épuise : la combustion devient incomplète et produit du monoxyde de carbone, toxique et sans odeur.', ar: 'في غرفة مغلقة ينفد ثنائي الأكسجين: يصير الاحتراق غير كامل وينتج أحادي أكسيد الكربون السام الذي لا رائحة له.' },
  '12 g de carbone brûlent avec 32 g': { fr: 'La masse se conserve : 12 g + 32 g = 44 g de dioxyde de carbone.', ar: 'تنحفظ الكتلة: 12 g + 32 g = 44 g من ثنائي أكسيد الكربون.' },
  "Combien d'atomes d'oxygène y a-t-il": { fr: 'Dans CO₂, l’indice 2 suit le O : 1 atome de carbone et 2 atomes d’oxygène.', ar: 'في CO₂ يأتي المؤشر 2 بعد O: ذرة كربون واحدة وذرتا أكسجين.' },
  'Le dioxygène O₂ est :': { fr: 'Sa molécule contient deux atomes, mais d’une seule sorte (O) : c’est un corps pur simple.', ar: 'جزيئته تحتوي على ذرتين، لكن من نوع واحد (O): إنه جسم خالص بسيط.' },
  'Le groupe 2 H₂O contient :': { fr: '2 molécules × (2 H + 1 O) = 4 atomes H et 2 atomes O.', ar: '2 جزيئتان × (2 H + 1 O) = 4 ذرات H و2 ذرتا O.' },
  "L'eau H₂O est :": { fr: 'Une seule sorte de molécule, faite de deux sortes d’atomes (H et O) : un corps pur composé.', ar: 'نوع واحد من الجزيئات، مكوّن من نوعين من الذرات (H و O): جسم خالص مركب.' },
  "Combien d'atomes au total dans 3": { fr: 'CH₄ a 5 atomes (1 C + 4 H) ; 3 molécules : 3 × 5 = 15 atomes.', ar: 'في CH₄ خمس ذرات (1 C + 4 H)، وفي 3 جزيئات: 3 × 5 = 15 ذرة.' },
  'Dans un flacon bouché, on fait réagir': { fr: 'Le gaz formé reste dans le flacon bouché : rien ne sort, la masse totale ne change pas.', ar: 'يبقى الغاز المتكون في القارورة المسدودة: لا يخرج شيء، فلا تتغير الكتلة الكلية.' },
  "On refait l'expérience avec le flacon": { fr: 'Le dioxyde de carbone formé s’échappe ; il a une masse, donc la balance baisse.', ar: 'يتصاعد ثنائي أكسيد الكربون المتكون، وله كتلة، فينخفض الميزان.' },
  '56 g de fer réagissent complètement': { fr: 'Masse des réactifs = masse du produit : 56 g + 32 g = 88 g de sulfure de fer.', ar: 'كتلة المتفاعلات = كتلة الناتج: 56 g + 32 g = 88 g من كبريتور الحديد.' },
  "On fait brûler plus de carburant": { fr: 'Plus de polluant dans le même volume d’air : la concentration (masse ÷ volume) augmente.', ar: 'ملوث أكثر في نفس حجم الهواء: يزداد التركيز (الكتلة ÷ الحجم).' },
  'Un moteur brûle mal son carburant': { fr: 'Une combustion incomplète produit du monoxyde de carbone CO, toxique et sans odeur.', ar: 'الاحتراق غير الكامل ينتج أحادي أكسيد الكربون CO السام الذي لا رائحة له.' },
  '100 mg de monoxyde de carbone': { fr: 'Concentration = masse ÷ volume = 100 mg ÷ 10 m³ = 10 mg/m³.', ar: 'التركيز = الكتلة ÷ الحجم = 100 mg ÷ 10 m³ = 10 mg/m³.' },
  'Parmi ces gaz, lequel contribue surtout': { fr: 'Le dioxyde de soufre, rejeté par la combustion de carburants soufrés, rend la pluie acide.', ar: 'ثنائي أكسيد الكبريت، الذي يطرحه احتراق الوقود الكبريتي، يجعل المطر حمضياً.' },
  "Dans 100 m³ d'air, le volume": { fr: 'L’air contient environ 21 % de dioxygène : 21 % de 100 m³ = 21 m³.', ar: 'يحتوي الهواء على حوالي 21 % من ثنائي الأكسجين: 21 % من 100 m³ = 21 m³.' },
});
const L = [];


/* 1 · L'air qui nous entoure */
L.push({
  id: 'air', n: 1, sym: 'Air', fam: 'mat', sem: 1,
  title: { fr: 'L’air qui nous entoure', ar: 'الهواء من حولنا' },
  hook: {
    title: { fr: 'Le thé au sommet du Toubkal', ar: 'الشاي فوق قمة توبقال' },
    text: { fr: 'Des randonneurs préparent le thé au sommet du Toubkal, à 4 167 m. Il y fait beaucoup plus froid qu’à Imlil, en bas, le même jour.', ar: 'يحضّر متسلقون الشاي فوق قمة توبقال، على ارتفاع 4167 m. الجو هناك أبرد بكثير منه في إمليل أسفل الجبل، في نفس اليوم.' },
    q: { fr: 'Pourquoi fait-il plus froid en altitude ?', ar: 'لماذا يكون الجو أبرد في الأعالي؟' },
    options: [
      { fr: 'Parce qu’on est plus loin du Soleil.', ar: 'لأننا أبعد عن الشمس.' },
      { fr: 'Parce que, dans la couche d’air où l’on vit, la température baisse quand on monte.', ar: 'لأن درجة الحرارة تنخفض كلما صعدنا في طبقة الهواء التي نعيش فيها.', ok: true },
      { fr: 'Parce qu’il n’y a plus d’air au sommet.', ar: 'لأنه لا يوجد هواء فوق القمة.' },
    ],
    reveal: { fr: 'Quelques kilomètres ne changent rien à la distance au Soleil (150 millions de km). Dans la troposphère, l’air est chauffé par le sol : la température baisse d’environ 6,5 °C par kilomètre. Au sommet il y a encore de l’air, mais moins dense.', ar: 'بضعة كيلومترات لا تغير شيئاً في البعد عن الشمس (150 مليون km). في التروبوسفير، يسخن الهواء بالأرض: تنخفض الحرارة بحوالي 6,5 °C في كل كيلومتر. وفوق القمة ما زال هناك هواء، لكنه أقل كثافة.' },
  },
  cards: [
    { t: { fr: 'L’atmosphère', ar: 'الغلاف الجوي' }, b: { fr: 'L’atmosphère est l’enveloppe d’air qui entoure la Terre, épaisse de plusieurs centaines de kilomètres. Elle devient de moins en moins dense quand on monte.', ar: 'الغلاف الجوي غلاف من الهواء يحيط بالأرض، سمكه عدة مئات من الكيلومترات، ويصير أقل كثافة كلما صعدنا.' } },
    { t: { fr: 'Quatre couches', ar: 'أربع طبقات' }, b: { fr: 'Troposphère (0 à 12 km environ) : on y vit, les nuages et la pluie s’y forment. Stratosphère (12 à 50 km) : elle contient la couche d’ozone. Puis mésosphère (50 à 80 km) et thermosphère.', ar: 'التروبوسفير (من 0 إلى 12 km تقريباً): نعيش فيه وتتكون فيه السحب والأمطار. الستراتوسفير (من 12 إلى 50 km): يحتوي على طبقة الأوزون. ثم الميزوسفير (من 50 إلى 80 km) والترموسفير.' } },
    { t: { fr: 'Le rôle de l’atmosphère', ar: 'دور الغلاف الجوي' }, b: { fr: 'Elle contient le dioxygène que nous respirons, garde une température favorable à la vie, et la couche d’ozone arrête une grande partie des rayons ultraviolets du Soleil.', ar: 'يحتوي على ثنائي الأكسجين الذي نتنفسه، ويحافظ على حرارة مناسبة للحياة، وتوقف طبقة الأوزون جزءاً كبيراً من الأشعة فوق البنفسجية القادمة من الشمس.' } },
    { t: { fr: 'L’air est un mélange', ar: 'الهواء خليط' }, b: { fr: 'L’air est un mélange de gaz : environ 78 % de diazote, 21 % de dioxygène et 1 % d’autres gaz (argon, dioxyde de carbone, vapeur d’eau…).', ar: 'الهواء خليط من الغازات: حوالي 78 % من ثنائي الآزوت، و21 % من ثنائي الأكسجين، و1 % من غازات أخرى (الأرغون، ثنائي أكسيد الكربون، بخار الماء…).' } },
  ],
  labs: [{ tab: { fr: 'Monter dans l’atmosphère', ar: 'الصعود في الغلاف الجوي' }, sim: 'atmosphere',
    intro: { fr: 'Fais monter le curseur d’altitude. Lis la couche, la température et la pression de l’air.', ar: 'حرّك مؤشر الارتفاع نحو الأعلى. اقرأ الطبقة ودرجة الحرارة وضغط الهواء.' },
    missions: [
      { id: 'toubkal', text: 'Place-toi à l’altitude du Toubkal (environ 4 km). Quelle température ?', ar: 'ضع نفسك على ارتفاع توبقال (حوالي 4 km). ما درجة الحرارة؟' },
      { id: 'ozone', text: 'Trouve la couche d’ozone (entre 20 et 30 km). Dans quelle couche est-elle ?', ar: 'جد طبقة الأوزون (بين 20 و30 km). في أي طبقة توجد؟' },
      { id: 'froid', text: 'Trouve l’endroit le plus froid de l’atmosphère.', ar: 'جد أبرد مكان في الغلاف الجوي.' },
      { id: 'espace', text: 'Monte jusqu’à 100 km : que devient la pression ?', ar: 'اصعد حتى 100 km: ماذا يصير الضغط؟' },
    ], required: ['ozone', 'froid'] }],
  lexique: [
    { fr: 'atmosphère', ar: 'الغلاف الجوي', def: { fr: 'Enveloppe d’air qui entoure la Terre.' } },
    { fr: 'troposphère', ar: 'التروبوسفير', def: { fr: 'Couche la plus basse, où l’on vit et où se forment les nuages.' } },
    { fr: 'stratosphère', ar: 'الستراتوسفير', def: { fr: 'Couche de 12 à 50 km qui contient la couche d’ozone.' } },
    { fr: 'couche d’ozone', ar: 'طبقة الأوزون', def: { fr: 'Zone riche en ozone qui arrête une partie des ultraviolets.' } },
    { fr: 'altitude', ar: 'الارتفاع', def: { fr: 'Hauteur au-dessus du niveau de la mer.' } },
    { fr: 'mélange', ar: 'خليط', def: { fr: 'Matière formée de plusieurs constituants.' } },
    { fr: 'diazote', ar: 'ثنائي الآزوت', def: { fr: 'N₂, environ 78 % de l’air.' } },
    { fr: 'dioxygène', ar: 'ثنائي الأكسجين', def: { fr: 'O₂, environ 21 % de l’air, nécessaire à la respiration.' } },
  ],
  quiz: [
    { q: { fr: 'Dans quelle couche de l’atmosphère vivons-nous et se forment les nuages ?', ar: 'في أي طبقة من الغلاف الجوي نعيش وتتكون السحب؟' }, options: [{ fr: 'la stratosphère' }, { fr: 'la troposphère' }, { fr: 'la thermosphère' }], ok: 1,
      why: { fr: 'La troposphère va du sol à environ 12 km : elle contient la plus grande partie de l’air et presque toute la vapeur d’eau.', ar: 'يمتد التروبوسفير من الأرض إلى حوالي 12 km: يحتوي على معظم الهواء وتقريباً كل بخار الماء.' } },
    { q: { fr: 'La couche d’ozone se trouve dans :', ar: 'توجد طبقة الأوزون في:' }, options: [{ fr: 'la troposphère' }, { fr: 'la mésosphère' }, { fr: 'la stratosphère' }], ok: 2,
      why: { fr: 'L’ozone est concentré entre 20 et 30 km environ, dans la stratosphère.', ar: 'يتركز الأوزون بين 20 و30 km تقريباً، في الستراتوسفير.' } },
    { q: { fr: 'Quand on monte dans la troposphère, la température :', ar: 'عندما نصعد في التروبوسفير، درجة الحرارة:' }, options: [{ fr: 'augmente' }, { fr: 'diminue' }, { fr: 'ne change pas' }], ok: 1,
      why: { fr: 'Elle baisse d’environ 6,5 °C par kilomètre : à 10 km, il fait environ −50 °C.', ar: 'تنخفض بحوالي 6,5 °C في كل كيلومتر: على ارتفاع 10 km تكون حوالي −50 °C.' } },
    { q: { fr: 'L’air est :', ar: 'الهواء:' }, options: [{ fr: 'un corps pur' }, { fr: 'un mélange de gaz' }, { fr: 'un seul gaz, le dioxygène' }], ok: 1,
      why: { fr: 'L’air contient surtout du diazote (78 %) et du dioxygène (21 %), avec d’autres gaz : c’est un mélange.', ar: 'يحتوي الهواء أساساً على ثنائي الآزوت (78 %) وثنائي الأكسجين (21 %) مع غازات أخرى: إنه خليط.' } },
    { q: { fr: 'Quand l’altitude augmente, la pression de l’air :', ar: 'عندما يزداد الارتفاع، ضغط الهواء:' }, options: [{ fr: 'diminue' }, { fr: 'augmente' }, { fr: 'reste égale à 1013 hPa' }], ok: 0,
      why: { fr: 'Plus on monte, moins il y a d’air au-dessus de nous : la pression diminue (environ 500 hPa à 5,5 km).', ar: 'كلما صعدنا قلّ الهواء فوقنا: ينخفض الضغط (حوالي 500 hPa على ارتفاع 5,5 km).' } },
  ],
  memo: {
    formula: 'air ≈ 78 % N₂ + 21 % O₂ + 1 % autres',
    points: [
      { fr: 'L’atmosphère est l’enveloppe d’air qui entoure la Terre.', ar: 'الغلاف الجوي غلاف الهواء المحيط بالأرض.' },
      { fr: 'Quatre couches : troposphère, stratosphère (ozone), mésosphère, thermosphère.', ar: 'أربع طبقات: التروبوسفير، الستراتوسفير (الأوزون)، الميزوسفير، الترموسفير.' },
      { fr: 'Dans la troposphère, la température baisse quand on monte ; la pression baisse toujours avec l’altitude.', ar: 'في التروبوسفير تنخفض الحرارة كلما صعدنا، والضغط ينخفض دائماً مع الارتفاع.' },
      { fr: 'Rôles : respiration, température favorable, protection contre les ultraviolets.', ar: 'أدواره: التنفس، حرارة مناسبة، الحماية من الأشعة فوق البنفسجية.' },
    ],
  },
});

/* 2 · Quelques propriétés de l'air et ses constituants */
const airc = SP['pc-2ac-air-composition'];
L.push({
  id: 'proprietes-air', n: 2, sym: 'Pa', fam: 'mat', sem: 1,
  title: { fr: 'Quelques propriétés de l’air et ses constituants', ar: 'بعض خصائص الهواء ومكوناته' },
  hook: {
    title: { fr: 'Le ballon du match', ar: 'كرة المباراة' },
    text: { fr: 'Avant le match, on pèse un ballon dégonflé, puis on le regonfle avec une pompe, sans rien ajouter d’autre.', ar: 'قبل المباراة، نزن كرة فارغة من الهواء، ثم ننفخها بمضخة، دون إضافة أي شيء آخر.' },
    q: { fr: 'Le ballon gonflé est-il plus lourd ?', ar: 'هل الكرة المنفوخة أثقل؟' },
    options: [
      { fr: 'Non, l’air ne pèse rien.', ar: 'لا، الهواء لا يزن شيئاً.' },
      { fr: 'Oui, un peu : l’air ajouté a une masse.', ar: 'نعم، قليلاً: الهواء المضاف له كتلة.', ok: true },
      { fr: 'Non, il est plus léger, car l’air fait flotter.', ar: 'لا، هي أخف، لأن الهواء يجعلها تطفو.' },
    ],
    reveal: { fr: 'L’air a une masse : 1 litre d’air pèse environ 1,3 g. Un ballon regonflé contient quelques litres d’air de plus, donc quelques grammes de plus, que la balance mesure.', ar: 'للهواء كتلة: لتر واحد من الهواء كتلته حوالي 1,3 g. الكرة المنفوخة تحتوي على بضعة لترات إضافية من الهواء، أي بضعة غرامات إضافية يقيسها الميزان.' },
  },
  cards: [
    { t: { fr: 'L’air est compressible et expansible', ar: 'الهواء قابل للانضغاط والتمدد' }, b: { fr: 'Dans une seringue bouchée, on peut réduire le volume de l’air (compression) ou l’augmenter (détente) : l’air occupe tout le volume offert.', ar: 'في محقنة مسدودة، يمكن تقليص حجم الهواء (انضغاط) أو زيادته (تمدد): يشغل الهواء كل الحجم المتاح له.' } },
    { t: { fr: 'La pression de l’air', ar: 'ضغط الهواء' }, b: { fr: 'On la mesure avec un manomètre, en hectopascals (hPa). Au niveau de la mer, la pression atmosphérique vaut environ 1013 hPa. Comprimé, l’air a une pression plus grande.', ar: 'نقيسه بالمانومتر، بالهيكتوباسكال (hPa). عند مستوى البحر، يساوي الضغط الجوي حوالي 1013 hPa. وعند انضغاطه يكبر ضغطه.' } },
    { t: { fr: 'L’air a une masse', ar: 'للهواء كتلة' }, b: { fr: '1 L d’air a une masse d’environ 1,3 g. Dans une seringue bouchée, le volume change mais la masse d’air enfermé reste la même.', ar: 'لتر واحد من الهواء كتلته حوالي 1,3 g. في محقنة مسدودة يتغير الحجم لكن كتلة الهواء المحبوس تبقى نفسها.' } },
    { t: { fr: 'Les constituants de l’air', ar: 'مكونات الهواء' }, b: { fr: 'Une bougie brûle sous une cloche posée sur l’eau, puis s’éteint : l’eau monte d’environ un cinquième. Le dioxygène (21 %) a été consommé ; il reste surtout du diazote (78 %).', ar: 'تشتعل شمعة تحت ناقوس فوق الماء ثم تنطفئ: يرتفع الماء بحوالي الخمس. لقد استُهلك ثنائي الأكسجين (21 %) ويبقى أساساً ثنائي الآزوت (78 %).' } },
  ],
  labs: [
    { tab: { fr: 'Seringue et manomètre', ar: 'المحقنة والمانومتر' }, sim: 'syringe',
      intro: { fr: 'Déplace le piston. Bouche puis débouche l’embout. Lis la pression et la masse de l’air enfermé.', ar: 'حرّك المكبس. سدّ طرف المحقنة ثم افتحه. اقرأ الضغط وكتلة الهواء المحبوس.' },
      missions: [
        { id: 'comprime', text: 'Embout bouché : comprime l’air jusqu’à 20 mL ou moins. Que devient la pression ?', ar: 'الطرف مسدود: اضغط الهواء حتى 20 mL أو أقل. ماذا يصير الضغط؟' },
        { id: 'detend', text: 'Embout bouché : détends l’air jusqu’à 60 mL. Et la masse d’air ?', ar: 'الطرف مسدود: مدّد الهواء حتى 60 mL. وكتلة الهواء؟' },
        { id: 'ouvert', text: 'Embout ouvert : bouge le piston. Pourquoi la pression ne change-t-elle pas ?', ar: 'الطرف مفتوح: حرّك المكبس. لماذا لا يتغير الضغط؟' },
      ], required: ['comprime', 'detend'] },
    { tab: { fr: 'La bougie sous la cloche', ar: 'الشمعة تحت الناقوس' }, spec: airc },
  ],
  lexique: [
    { fr: 'compressible', ar: 'قابل للانضغاط', def: { fr: 'Dont on peut réduire le volume.' } },
    { fr: 'expansible', ar: 'قابل للتمدد', def: { fr: 'Qui occupe tout le volume offert.' } },
    { fr: 'pression', ar: 'الضغط', def: { fr: 'Grandeur mesurée au manomètre, en hPa ou en bar.' } },
    { fr: 'manomètre', ar: 'المانومتر', def: { fr: 'Appareil qui mesure la pression d’un gaz.' } },
    { fr: 'pression atmosphérique', ar: 'الضغط الجوي', def: { fr: 'Pression de l’air ambiant, environ 1013 hPa au niveau de la mer.' } },
    { fr: 'hectopascal (hPa)', ar: 'الهيكتوباسكال', def: { fr: 'Unité de pression : 1013 hPa ≈ 1 bar.' } },
    { fr: 'masse', ar: 'الكتلة', def: { fr: '1 L d’air a une masse d’environ 1,3 g.' } },
    { fr: 'constituant', ar: 'مكوّن', def: { fr: 'Chacun des corps présents dans un mélange.' } },
  ],
  quiz: [
    { q: { fr: 'On pousse le piston d’une seringue bouchée. Le volume d’air diminue et sa pression :', ar: 'ندفع مكبس محقنة مسدودة. ينقص حجم الهواء وضغطه:' }, options: [{ fr: 'augmente' }, { fr: 'diminue' }, { fr: 'ne change pas' }], ok: 0,
      why: { fr: 'La même quantité d’air occupe un volume plus petit : il presse plus fort sur les parois, la pression augmente.', ar: 'نفس كمية الهواء تشغل حجماً أصغر: تضغط أكثر على الجدران، فيزداد الضغط.' } },
    { q: { fr: 'Pendant cette compression, la masse de l’air enfermé :', ar: 'أثناء هذا الانضغاط، كتلة الهواء المحبوس:' }, options: [{ fr: 'augmente' }, { fr: 'reste la même' }, { fr: 'diminue' }], ok: 1,
      why: { fr: 'Aucun air n’entre ni ne sort : la masse ne change pas, seul le volume change.', ar: 'لا يدخل هواء ولا يخرج: الكتلة لا تتغير، والحجم وحده يتغير.' } },
    { q: { fr: 'La masse d’un litre d’air est d’environ :', ar: 'كتلة لتر من الهواء حوالي:' }, options: [{ fr: '0 g' }, { fr: '1,3 g' }, { fr: '1 kg' }], ok: 1,
      why: { fr: 'L’air est léger mais il a une masse : environ 1,3 g par litre.', ar: 'الهواء خفيف لكن له كتلة: حوالي 1,3 g لكل لتر.' } },
    PC.fromPro(airc, airc.predict[0], 1),
    PC.fromPro(airc, airc.predict[1], 2),
  ],
  memo: {
    formula: '1 L d’air ≈ 1,3 g · p₀ ≈ 1013 hPa',
    points: [
      { fr: 'L’air est compressible et expansible ; comprimé, sa pression augmente.', ar: 'الهواء قابل للانضغاط والتمدد، وعند انضغاطه يزداد ضغطه.' },
      { fr: 'La pression se mesure avec un manomètre, en hPa ; la pression atmosphérique vaut environ 1013 hPa.', ar: 'يقاس الضغط بالمانومتر بوحدة hPa، والضغط الجوي حوالي 1013 hPa.' },
      { fr: 'L’air a une masse : environ 1,3 g par litre.', ar: 'للهواء كتلة: حوالي 1,3 g لكل لتر.' },
      { fr: 'L’air contient environ 21 % de dioxygène et 78 % de diazote.', ar: 'يحتوي الهواء على حوالي 21 % من ثنائي الأكسجين و78 % من ثنائي الآزوت.' },
    ],
  },
});

/* 3 · Les molécules et les atomes */
const mol = SP['pc-2ac-molecules-atomes'];
L.push({
  id: 'molecules', n: 3, sym: 'Mo', fam: 'mat', sem: 1, labFlag: 'molLab',
  title: { fr: 'Les molécules et les atomes', ar: 'الجزيئات والذرات' },
  hook: {
    title: { fr: 'Le pain de sucre', ar: 'قالب السكر' },
    svg: `<svg class="simsvg" viewBox="0 0 320 120" role="img" aria-label="Un pain de sucre coupé en morceaux de plus en plus petits">
      <path d="M40 104 L70 20 L100 104 Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
      <path d="M140 104 L156 62 L172 104 Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
      <rect x="200" y="88" width="16" height="16" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
      <rect x="238" y="96" width="8" height="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="268" cy="101" r="2.5" fill="var(--ink)"/><circle cx="284" cy="102" r="1.5" fill="var(--ink)"/><circle cx="296" cy="102.5" r="1" fill="var(--ink)"/>
      <path d="M108 70 h20 m-6 -5 l6 5 -6 5" fill="none" stroke="var(--soft)" stroke-width="2"/></svg>`,
    text: { fr: 'Pour le thé, on casse le pain de sucre en morceaux, puis en morceaux plus petits, puis en grains.', ar: 'من أجل الشاي، نكسر قالب السكر قطعاً، ثم قطعاً أصغر، ثم حبيبات.' },
    q: { fr: 'Si l’on pouvait couper encore et encore, jusqu’où irait-on ?', ar: 'لو استطعنا أن نقطع مرة بعد مرة، إلى أين سنصل؟' },
    options: [
      { fr: 'À l’infini : il reste toujours du sucre à couper.', ar: 'إلى ما لا نهاية: يبقى دائماً سكر نقطعه.' },
      { fr: 'Jusqu’à une particule minuscule qui est encore du sucre : la molécule.', ar: 'إلى دقيقة صغيرة جداً ما زالت سكراً: الجزيئة.', ok: true },
      { fr: 'Jusqu’à ce que le sucre disparaisse.', ar: 'حتى يختفي السكر.' },
    ],
    reveal: { fr: 'La matière est faite de molécules, trop petites pour être vues, même au microscope du collège. Couper une molécule de sucre donne des atomes de carbone, d’hydrogène et d’oxygène : ce n’est plus du sucre.', ar: 'تتكون المادة من جزيئات صغيرة جداً لا تُرى ولو بمجهر الإعدادية. وإذا قطعنا جزيئة سكر حصلنا على ذرات كربون وهيدروجين وأكسجين: لم يعد ذلك سكراً.' },
  },
  cards: [
    { t: { fr: 'L’atome et son symbole', ar: 'الذرة ورمزها' }, b: { fr: 'Un atome est la plus petite particule d’un élément. Chaque sorte d’atome a un symbole : H (hydrogène), C (carbone), N (azote), O (oxygène).', ar: 'الذرة أصغر دقيقة في عنصر. لكل نوع من الذرات رمز: H (الهيدروجين)، C (الكربون)، N (الآزوت)، O (الأكسجين).' } },
    { t: { fr: 'La molécule et sa formule', ar: 'الجزيئة وصيغتها' }, b: { fr: 'Une molécule est un assemblage d’atomes liés. Sa formule écrit les symboles ; l’indice, en bas à droite, compte l’atome écrit juste avant lui. H₂O : 2 atomes H et 1 atome O.', ar: 'الجزيئة مجموعة ذرات مترابطة. تكتب صيغتها الرموز، والمؤشر أسفل اليمين يعد الذرة المكتوبة قبله مباشرة. H₂O: ذرتا H وذرة O.' } },
    { t: { fr: 'Le nombre devant la formule', ar: 'العدد أمام الصيغة' }, b: { fr: 'Le coefficient compte les molécules : 3 H₂O, ce sont 3 molécules, donc 6 H et 3 O.', ar: 'المعامل يعد الجزيئات: 3 H₂O هي 3 جزيئات، أي 6 H و 3 O.' } },
    { t: { fr: 'Corps pur simple ou composé', ar: 'جسم خالص بسيط أو مركب' }, b: { fr: 'Un corps pur est fait d’une seule sorte de molécule. Simple : une seule sorte d’atome (O₂, H₂). Composé : plusieurs sortes (H₂O, CO₂).', ar: 'الجسم الخالص يتكون من نوع واحد من الجزيئات. بسيط: نوع واحد من الذرات (O₂، H₂). مركب: عدة أنواع (H₂O، CO₂).' } },
  ],
  labs: [
    { tab: { fr: 'Atelier des molécules', ar: 'ورشة الجزيئات' }, spec: mol },
    { tab: { fr: 'Modèles moléculaires', ar: 'النماذج الجزيئية' }, sim: 'molmodel',
      intro: { fr: 'Choisis une molécule : son modèle, son nom, son atomicité et la sorte de corps pur s’affichent.', ar: 'اختر جزيئة: يظهر نموذجها واسمها وذريتها ونوع الجسم الخالص.' },
      missions: [
        { id: 'quatre', text: 'Observe au moins quatre molécules différentes.', ar: 'لاحظ أربع جزيئات مختلفة على الأقل.' },
        { id: 'deux', text: 'Trouve un corps pur simple et un corps pur composé.', ar: 'جد جسماً خالصاً بسيطاً وجسماً خالصاً مركباً.' },
        { id: 'co', text: 'Compare CO et CO₂ : un seul atome d’oxygène de différence, deux corps purs différents.', ar: 'قارن CO و CO₂: ذرة أكسجين واحدة من الفرق، وجسمان خالصان مختلفان.' },
      ],
      required: ['quatre', 'deux'] },
  ],
  lexique: [
    { fr: 'atome', ar: 'ذرة', def: { fr: 'Plus petite particule d’un élément chimique.' } },
    { fr: 'molécule', ar: 'جزيئة', def: { fr: 'Assemblage d’atomes liés entre eux.' } },
    { fr: 'symbole', ar: 'رمز', def: { fr: 'Une ou deux lettres qui désignent un atome : H, C, O, N.' } },
    { fr: 'formule chimique', ar: 'صيغة كيميائية', def: { fr: 'Écriture d’une molécule avec symboles et indices : CO₂.' } },
    { fr: 'indice', ar: 'مؤشر', def: { fr: 'Petit chiffre en bas à droite qui compte l’atome précédent.' } },
    { fr: 'atomicité', ar: 'الذرية', def: { fr: 'Nombre total d’atomes dans une molécule.' } },
    { fr: 'corps pur simple', ar: 'جسم خالص بسيط', def: { fr: 'Fait d’une seule sorte d’atome : O₂.' } },
    { fr: 'corps pur composé', ar: 'جسم خالص مركب', def: { fr: 'Fait de plusieurs sortes d’atomes : H₂O.' } },
  ],
  quiz: [
    PC.fromPro(mol, mol.predict[0], 1),
    PC.fromPro(mol, mol.predict[1], 2),
    PC.fromPro(mol, mol.check[0], 1),
    PC.fromPro(mol, mol.check[1], 2),
    PC.fromPro(mol, mol.check[2], 1),
  ],
  memo: {
    formula: '3 H₂O → 6 H + 3 O',
    points: [
      { fr: 'La matière est faite de molécules ; une molécule est un assemblage d’atomes.', ar: 'تتكون المادة من جزيئات، والجزيئة مجموعة ذرات.' },
      { fr: 'Dans une formule, l’indice compte l’atome qui le précède ; sans indice, il y en a un.', ar: 'في الصيغة، يعد المؤشر الذرة التي قبله، وبدون مؤشر توجد ذرة واحدة.' },
      { fr: 'Le coefficient devant la formule compte les molécules : on multiplie.', ar: 'المعامل أمام الصيغة يعد الجزيئات: نضرب.' },
      { fr: 'Corps pur simple : une sorte d’atome (O₂). Composé : plusieurs sortes (H₂O, CO₂).', ar: 'جسم خالص بسيط: نوع واحد من الذرات (O₂). مركب: عدة أنواع (H₂O، CO₂).' },
    ],
  },
});

/* 4 · Les combustions */
const comb = SP['pc-2ac-combustions'];
L.push({
  id: 'combustions', n: 4, sym: 'Cb', fam: 'rx', sem: 1,
  title: { fr: 'Les combustions', ar: 'الاحتراقات' },
  hook: {
    title: { fr: 'La flamme de la gazinière', ar: 'لهب موقد الغاز' },
    text: { fr: 'Chez toi, la flamme du butane est bleue. Un jour, elle devient jaune et noircit le fond de la théière.', ar: 'في البيت، لهب البوتان أزرق. وفي يوم ما يصير أصفر ويسوّد قعر البرّاد.' },
    q: { fr: 'Que se passe-t-il ?', ar: 'ماذا يحدث؟' },
    options: [
      { fr: 'Le gaz brûle mieux : la flamme est plus chaude.', ar: 'يحترق الغاز أفضل: اللهب أسخن.' },
      { fr: 'Il manque de l’air : la combustion est incomplète.', ar: 'ينقص الهواء: الاحتراق غير كامل.', ok: true },
      { fr: 'La bonbonne est presque vide, ce n’est pas grave.', ar: 'القنينة شبه فارغة، وهذا ليس خطيراً.' },
    ],
    reveal: { fr: 'Sans assez de dioxygène, la combustion est incomplète : elle produit du carbone (le noir) et du monoxyde de carbone, un gaz toxique sans odeur. Il faut aérer et faire régler l’appareil.', ar: 'بدون ما يكفي من ثنائي الأكسجين يكون الاحتراق غير كامل: ينتج الكربون (السواد) وأحادي أكسيد الكربون، وهو غاز سام بلا رائحة. يجب التهوية وإصلاح الجهاز.' },
  },
  cards: [
    { t: { fr: 'Le triangle du feu', ar: 'مثلث النار' }, b: { fr: 'Une combustion a besoin de trois choses : un combustible (bois, butane, carbone…), un comburant (le dioxygène de l’air) et de la chaleur pour l’allumer. Si l’une manque, le feu s’éteint.', ar: 'يحتاج الاحتراق إلى ثلاثة أشياء: وقود (خشب، بوتان، كربون…)، ومؤكسد (ثنائي الأكسجين في الهواء)، وحرارة لإشعاله. إذا نقص واحد منها انطفأت النار.' } },
    { t: { fr: 'Combustion du carbone', ar: 'احتراق الكربون' }, b: { fr: 'Le carbone brûle dans le dioxygène et produit du dioxyde de carbone, qui trouble l’eau de chaux. Bilan : carbone + dioxygène → dioxyde de carbone.', ar: 'يحترق الكربون في ثنائي الأكسجين وينتج ثنائي أكسيد الكربون الذي يعكر ماء الجير. الحصيلة: كربون + ثنائي الأكسجين ← ثنائي أكسيد الكربون.' } },
    { t: { fr: 'Combustion du butane', ar: 'احتراق البوتان' }, b: { fr: 'Complète (flamme bleue), elle produit du dioxyde de carbone et de l’eau, qui bleuit le sulfate de cuivre anhydre. Incomplète (flamme jaune), elle produit aussi du carbone et du monoxyde de carbone.', ar: 'الاحتراق الكامل (لهب أزرق) ينتج ثنائي أكسيد الكربون والماء الذي يزرّق كبريتات النحاس اللامائية. وغير الكامل (لهب أصفر) ينتج أيضاً الكربون وأحادي أكسيد الكربون.' } },
    { t: { fr: 'Sécurité', ar: 'السلامة' }, b: { fr: 'Aérer la pièce où brûle un chauffe-eau ou un brasero. Sur de l’huile en feu, ne jamais verser d’eau : couvrir avec un couvercle pour priver le feu de dioxygène.', ar: 'نهوّي الغرفة التي يشتغل فيها سخان الماء أو المجمر. ولا نصب الماء أبداً على زيت مشتعل: نغطيه بغطاء لنحرم النار من ثنائي الأكسجين.' } },
  ],
  labs: [
    { tab: { fr: 'Trois flacons, quatre tests', ar: 'ثلاث قارورات وأربعة روائز' }, spec: comb },
    { tab: { fr: 'Le triangle du feu', ar: 'مثلث النار' }, sim: 'firetriangle',
      intro: { fr: 'Active les trois conditions pour allumer la flamme, puis éteins-la de trois manières différentes.', ar: 'فعّل الشروط الثلاثة لإشعال اللهب، ثم أطفئه بثلاث طرق مختلفة.' },
      missions: [
        { id: 'allume', text: 'Allume la flamme.', ar: 'أشعل اللهب.' },
        { id: 'trois', text: 'Éteins-la trois fois, en retirant chaque fois un côté différent du triangle.', ar: 'أطفئه ثلاث مرات، بإزالة ضلع مختلف من المثلث في كل مرة.' },
      ], required: ['allume', 'trois'] },
  ],
  lexique: [
    { fr: 'combustion', ar: 'احتراق', def: { fr: 'Réaction chimique entre un combustible et le dioxygène.' } },
    { fr: 'combustible', ar: 'وقود', def: { fr: 'Corps qui brûle : bois, carbone, butane.' } },
    { fr: 'comburant', ar: 'مؤكسد', def: { fr: 'Corps qui permet la combustion : le dioxygène.' } },
    { fr: 'combustion complète', ar: 'احتراق كامل', def: { fr: 'Assez de dioxygène : flamme bleue, CO₂ et eau.' } },
    { fr: 'combustion incomplète', ar: 'احتراق غير كامل', def: { fr: 'Pas assez de dioxygène : flamme jaune, carbone et CO.' } },
    { fr: 'eau de chaux', ar: 'ماء الجير', def: { fr: 'Se trouble en présence de dioxyde de carbone.' } },
    { fr: 'sulfate de cuivre anhydre', ar: 'كبريتات النحاس اللامائية', def: { fr: 'Poudre blanche qui bleuit au contact de l’eau.' } },
    { fr: 'monoxyde de carbone', ar: 'أحادي أكسيد الكربون', def: { fr: 'CO, gaz toxique et sans odeur.' } },
  ],
  quiz: [
    PC.fromPro(comb, comb.predict[0], 1), PC.fromPro(comb, comb.predict[1], 2),
    PC.fromPro(comb, comb.check[0], 1), PC.fromPro(comb, comb.check[1], 2), PC.fromPro(comb, comb.check[2], 1),
  ],
  memo: {
    formula: 'carbone + dioxygène → dioxyde de carbone',
    points: [
      { fr: 'Triangle du feu : combustible + comburant (dioxygène) + chaleur.', ar: 'مثلث النار: وقود + مؤكسد (ثنائي الأكسجين) + حرارة.' },
      { fr: 'L’eau de chaux se trouble : il s’est formé du dioxyde de carbone.', ar: 'يتعكر ماء الجير: تكوّن ثنائي أكسيد الكربون.' },
      { fr: 'Le sulfate de cuivre anhydre bleuit : il s’est formé de l’eau.', ar: 'تزرقّ كبريتات النحاس اللامائية: تكوّن الماء.' },
      { fr: 'Flamme jaune = combustion incomplète : carbone et monoxyde de carbone, toxique. Aérer.', ar: 'لهب أصفر = احتراق غير كامل: كربون وأحادي أكسيد الكربون السام. نهوّي.' },
    ],
  },
});

/* 5 · Notion de réaction chimique */
L.push({
  id: 'reaction', n: 5, sym: 'Rx', fam: 'rx', sem: 1,
  title: { fr: 'Notion de réaction chimique', ar: 'مفهوم التفاعل الكيميائي' },
  hook: {
    title: { fr: 'Le pain, la rouille et la vapeur', ar: 'الخبز والصدأ والبخار' },
    text: { fr: 'Le matin : on grille du pain, une grille du balcon rouille, l’eau du thé bout et fait de la vapeur.', ar: 'في الصباح: نحمّص الخبز، وتصدأ شبكة الشرفة، ويغلي ماء الشاي فيتصاعد البخار.' },
    q: { fr: 'Lequel de ces changements ne fabrique aucune nouvelle substance ?', ar: 'أي هذه التحولات لا يصنع أي مادة جديدة؟' },
    options: [
      { fr: 'Le pain qui grille', ar: 'الخبز الذي يتحمص' },
      { fr: 'La grille qui rouille', ar: 'الشبكة التي تصدأ' },
      { fr: 'L’eau qui bout', ar: 'الماء الذي يغلي', ok: true },
    ],
    reveal: { fr: 'La vapeur est toujours de l’eau : c’est une transformation physique, un changement d’état. Le pain grillé et la rouille sont de nouvelles substances : ce sont des réactions chimiques.', ar: 'البخار ما زال ماء: إنه تحول فيزيائي، أي تغير في الحالة. أما الخبز المحمص والصدأ فهما مادتان جديدتان: إنهما تفاعلان كيميائيان.' },
  },
  cards: [
    { t: { fr: 'Réactifs et produits', ar: 'المتفاعلات والنواتج' }, b: { fr: 'Dans une réaction chimique, des corps disparaissent (les réactifs) et de nouveaux corps apparaissent (les produits).', ar: 'في التفاعل الكيميائي تختفي أجسام (المتفاعلات) وتظهر أجسام جديدة (النواتج).' } },
    { t: { fr: 'Le bilan', ar: 'الحصيلة' }, b: { fr: 'On l’écrit avec les noms : réactifs → produits. Exemple : fer + soufre → sulfure de fer. La flèche se lit « donne ».', ar: 'نكتبها بالأسماء: المتفاعلات ← النواتج. مثال: حديد + كبريت ← كبريتور الحديد. يُقرأ السهم «يعطي».' } },
    { t: { fr: 'Transformation physique ou chimique', ar: 'تحول فيزيائي أم كيميائي' }, b: { fr: 'Fusion, vaporisation, dissolution : les molécules restent les mêmes (physique). Combustion, rouille, cuisson : de nouvelles molécules se forment (chimique).', ar: 'الانصهار، التبخر، الذوبان: تبقى الجزيئات نفسها (فيزيائي). الاحتراق، الصدأ، الطهي: تتكون جزيئات جديدة (كيميائي).' } },
    { t: { fr: 'À l’échelle des atomes', ar: 'على مستوى الذرات' }, b: { fr: 'Les molécules des réactifs se cassent et leurs atomes se réarrangent en molécules de produits. Aucun atome n’apparaît ni ne disparaît.', ar: 'تتفكك جزيئات المتفاعلات وتعيد ذراتها ترتيب نفسها في جزيئات النواتج. لا تظهر أي ذرة ولا تختفي.' } },
  ],
  labs: [{ tab: { fr: 'Atomes en réaction', ar: 'ذرات في تفاعل' }, sim: 'reaction',
    intro: { fr: 'Choisis une réaction et fais avancer le curseur. Compte les molécules et les atomes.', ar: 'اختر تفاعلاً وحرّك المؤشر. عُدّ الجزيئات والذرات.' },
    missions: [
      { id: 'fin', text: 'Va jusqu’à la fin d’une réaction (100 %). Que sont devenus les réactifs ?', ar: 'اذهب حتى نهاية تفاعل (100 %). ماذا حدث للمتفاعلات؟' },
      { id: 'deux', text: 'Fais deux réactions différentes jusqu’au bout. Le nombre d’atomes de chaque sorte change-t-il ?', ar: 'أنجز تفاعلين مختلفين حتى النهاية. هل يتغير عدد ذرات كل نوع؟' },
    ], required: ['fin', 'deux'] }],
  lexique: [
    { fr: 'réaction chimique', ar: 'تفاعل كيميائي', def: { fr: 'Transformation où de nouveaux corps se forment.' } },
    { fr: 'réactif', ar: 'متفاعل', def: { fr: 'Corps consommé pendant la réaction.' } },
    { fr: 'produit', ar: 'ناتج', def: { fr: 'Corps formé pendant la réaction.' } },
    { fr: 'bilan de la réaction', ar: 'حصيلة التفاعل', def: { fr: 'Réactifs → produits, écrit avec les noms.' } },
    { fr: 'transformation physique', ar: 'تحول فيزيائي', def: { fr: 'Les molécules restent les mêmes : fusion, dissolution.' } },
    { fr: 'sulfure de fer', ar: 'كبريتور الحديد', def: { fr: 'Produit de la réaction du fer et du soufre.' } },
    { fr: 'réarrangement', ar: 'إعادة الترتيب', def: { fr: 'Les atomes forment de nouvelles molécules.' } },
  ],
  quiz: [
    { q: { fr: 'Pendant une réaction chimique :', ar: 'أثناء تفاعل كيميائي:' }, options: [{ fr: 'les réactifs disparaissent et des produits apparaissent' }, { fr: 'les mêmes corps changent seulement d’état' }, { fr: 'des atomes disparaissent' }], ok: 0,
      why: { fr: 'C’est la définition : de nouveaux corps (produits) se forment à partir des réactifs.', ar: 'هذا هو التعريف: تتكون أجسام جديدة (نواتج) انطلاقاً من المتفاعلات.' } },
    { q: { fr: 'La fusion de la glace est :', ar: 'انصهار الجليد:' }, options: [{ fr: 'une réaction chimique' }, { fr: 'une transformation physique' }, { fr: 'une combustion' }], ok: 1,
      why: { fr: 'L’eau liquide et la glace sont faites des mêmes molécules H₂O : seul l’état change.', ar: 'الماء السائل والجليد يتكونان من نفس جزيئات H₂O: الحالة وحدها تتغير.' } },
    { q: { fr: 'Quel bilan est bien écrit ?', ar: 'أي حصيلة مكتوبة بشكل صحيح؟' }, options: [{ fr: 'dioxyde de carbone → carbone + dioxygène' }, { fr: 'carbone + dioxygène → dioxyde de carbone' }, { fr: 'carbone → dioxygène' }], ok: 1,
      why: { fr: 'Les réactifs (carbone et dioxygène) s’écrivent à gauche de la flèche, le produit à droite.', ar: 'تُكتب المتفاعلات (الكربون وثنائي الأكسجين) على يسار السهم، والناتج على يمينه.' } },
    { q: { fr: 'Pendant la réaction, les atomes :', ar: 'أثناء التفاعل، الذرات:' }, options: [{ fr: 'sont détruits' }, { fr: 'se conservent et se réarrangent' }, { fr: 'se transforment en autres atomes' }], ok: 1,
      why: { fr: 'Les molécules se cassent et se reforment autrement, mais les atomes restent les mêmes et en même nombre.', ar: 'تتفكك الجزيئات وتتكون بشكل آخر، لكن الذرات تبقى نفسها وبنفس العدد.' } },
    { q: { fr: 'On chauffe un mélange de fer et de soufre : il se forme un solide noir que l’aimant n’attire plus. C’est :', ar: 'نسخّن خليطاً من الحديد والكبريت: يتكون جسم صلب أسود لا يجذبه المغناطيس. إنه:' }, options: [{ fr: 'toujours un mélange de fer et de soufre' }, { fr: 'du sulfure de fer, un nouveau corps' }, { fr: 'du fer fondu' }], ok: 1,
      why: { fr: 'Le produit n’a plus les propriétés du fer (attiré par l’aimant) : un nouveau corps s’est formé, le sulfure de fer.', ar: 'لم يعد للناتج خصائص الحديد (الانجذاب للمغناطيس): تكوّن جسم جديد، كبريتور الحديد.' } },
  ],
  memo: {
    formula: 'réactifs → produits',
    points: [
      { fr: 'Réaction chimique : des réactifs disparaissent, des produits apparaissent.', ar: 'التفاعل الكيميائي: تختفي متفاعلات وتظهر نواتج.' },
      { fr: 'Bilan avec les noms : fer + soufre → sulfure de fer.', ar: 'الحصيلة بالأسماء: حديد + كبريت ← كبريتور الحديد.' },
      { fr: 'Transformation physique : mêmes molécules (fusion, dissolution).', ar: 'تحول فيزيائي: نفس الجزيئات (انصهار، ذوبان).' },
      { fr: 'Les atomes se conservent : ils se réarrangent en nouvelles molécules.', ar: 'تنحفظ الذرات: تعيد ترتيب نفسها في جزيئات جديدة.' },
    ],
  },
});

/* 6 · Les lois de la réaction chimique */
const cons = SP['pc-2ac-conservation-masse'];
L.push({
  id: 'lois', n: 6, sym: 'Lv', fam: 'rx', sem: 1, labFlag: 'eqLab',
  title: { fr: 'Les lois de la réaction chimique', ar: 'قوانين التفاعل الكيميائي' },
  hook: {
    title: { fr: 'La bûche du hammam', ar: 'حطب الحمّام' },
    text: { fr: 'Au four du hammam, une bûche de 5 kg brûle. À la fin, il ne reste qu’une petite poignée de cendres.', ar: 'في فرناتشي الحمّام تحترق حطبة كتلتها 5 kg. وفي النهاية لا يبقى إلا قليل من الرماد.' },
    q: { fr: 'Où est passée la matière ?', ar: 'أين ذهبت المادة؟' },
    options: [
      { fr: 'Elle a été détruite par le feu.', ar: 'دمرتها النار.' },
      { fr: 'Elle est partie dans l’air sous forme de gaz.', ar: 'ذهبت في الهواء على شكل غازات.', ok: true },
      { fr: 'Elle est restée dans les cendres, qui sont très denses.', ar: 'بقيت في الرماد الكثيف جداً.' },
    ],
    reveal: { fr: 'Le bois réagit avec le dioxygène de l’air et forme surtout du dioxyde de carbone et de la vapeur d’eau, qui s’échappent. Rien ne se perd : la masse des produits est égale à la masse des réactifs.', ar: 'يتفاعل الخشب مع ثنائي الأكسجين في الهواء ويكوّن أساساً ثنائي أكسيد الكربون وبخار الماء اللذين يتصاعدان. لا شيء يضيع: كتلة النواتج تساوي كتلة المتفاعلات.' },
  },
  cards: [
    { t: { fr: 'Conservation de la masse', ar: 'انحفاظ الكتلة' }, b: { fr: 'Au cours d’une réaction chimique, la masse totale des réactifs consommés est égale à la masse totale des produits formés (loi de Lavoisier). Dans un flacon ouvert, un gaz qui s’échappe fait baisser la balance.', ar: 'خلال تفاعل كيميائي، الكتلة الكلية للمتفاعلات المستهلكة تساوي الكتلة الكلية للنواتج المتكونة (قانون لافوازييه). وفي قارورة مفتوحة، يجعل الغاز المتصاعد الميزان ينخفض.' } },
    { t: { fr: 'Conservation des atomes', ar: 'انحفاظ الذرات' }, b: { fr: 'La masse se conserve parce que les atomes se conservent : il y a autant d’atomes de chaque sorte avant et après la réaction.', ar: 'تنحفظ الكتلة لأن الذرات تنحفظ: يوجد نفس عدد ذرات كل نوع قبل التفاعل وبعده.' } },
    { t: { fr: 'L’équation chimique', ar: 'المعادلة الكيميائية' }, b: { fr: 'On remplace les noms par les formules et on ajoute des coefficients pour que chaque sorte d’atome soit en même nombre des deux côtés : 2 H₂ + O₂ → 2 H₂O.', ar: 'نعوض الأسماء بالصيغ ونضيف معاملات ليكون عدد كل نوع من الذرات متساوياً في الطرفين: 2 H₂ + O₂ → 2 H₂O.' } },
    { t: { fr: 'Ne jamais toucher aux indices', ar: 'لا نغير المؤشرات أبداً' }, b: { fr: 'Pour équilibrer, on change seulement les coefficients devant les formules. Changer un indice changerait la molécule : H₂O₂ n’est pas de l’eau.', ar: 'للموازنة نغير المعاملات أمام الصيغ فقط. تغيير مؤشر يغير الجزيئة: H₂O₂ ليس ماء.' } },
  ],
  labs: [
    { tab: { fr: 'Équilibrer les équations', ar: 'موازنة المعادلات' }, sim: 'balance',
      intro: { fr: 'Change les coefficients avec − et +. Le tableau compte les atomes de chaque côté.', ar: 'غيّر المعاملات بـ − و +. يعد الجدول الذرات في كل طرف.' },
      missions: [
        { id: 'un', text: 'Équilibre une équation avec les plus petits coefficients entiers.', ar: 'وازن معادلة بأصغر المعاملات الصحيحة.' },
        { id: 'trois', text: 'Équilibre trois équations différentes.', ar: 'وازن ثلاث معادلات مختلفة.' },
        { id: 'butane', text: 'Défi : la combustion du butane C₄H₁₀.', ar: 'تحدٍّ: احتراق البوتان C₄H₁₀.' },
      ], required: ['trois'] },
    { tab: { fr: 'Le flacon sur la balance', ar: 'القارورة على الميزان' }, spec: cons },
  ],
  lexique: [
    { fr: 'conservation de la masse', ar: 'انحفاظ الكتلة', def: { fr: 'Masse des réactifs = masse des produits.' } },
    { fr: 'Lavoisier', ar: 'لافوازييه', def: { fr: 'Chimiste qui énonça « rien ne se perd, rien ne se crée ».' } },
    { fr: 'équation chimique', ar: 'معادلة كيميائية', def: { fr: 'Bilan écrit avec les formules et des coefficients.' } },
    { fr: 'coefficient', ar: 'معامل', def: { fr: 'Nombre écrit devant une formule pour équilibrer.' } },
    { fr: 'équation équilibrée', ar: 'معادلة موزونة', def: { fr: 'Autant d’atomes de chaque sorte des deux côtés.' } },
    { fr: 'système fermé', ar: 'مجموعة مغلقة', def: { fr: 'Rien n’entre ni ne sort, comme un flacon bouché.' } },
  ],
  quiz: [
    PC.fromPro(cons, cons.predict[0], 1), PC.fromPro(cons, cons.predict[1], 2), PC.fromPro(cons, cons.check[1], 1),
    { q: { fr: 'Dans 2 H₂ + O₂ → 2 H₂O, combien d’atomes d’hydrogène y a-t-il de chaque côté ?', ar: 'في 2 H₂ + O₂ → 2 H₂O، كم ذرة هيدروجين في كل طرف؟' }, options: [{ fr: '2' }, { fr: '4' }, { fr: '6' }], ok: 1,
      why: { fr: '2 H₂ : 2 × 2 = 4 atomes H à gauche ; 2 H₂O : 2 × 2 = 4 atomes H à droite.', ar: '2 H₂: 2 × 2 = 4 ذرات H على اليسار، و2 H₂O: 2 × 2 = 4 ذرات H على اليمين.' } },
    { q: { fr: 'Pour équilibrer C + O₂ → CO, on écrit :', ar: 'لموازنة C + O₂ → CO نكتب:' }, options: [{ fr: 'C + O₂ → CO₂' }, { fr: '2 C + O₂ → 2 CO' }, { fr: 'C + O → CO' }], ok: 1,
      why: { fr: 'On ne change pas les formules : CO₂ et O sont d’autres corps. Avec 2 C et 2 CO, il y a 2 C et 2 O de chaque côté.', ar: 'لا نغير الصيغ: CO₂ و O جسمان آخران. مع 2 C و2 CO يوجد 2 C و2 O في كل طرف.' } },
  ],
  memo: {
    formula: '2 H₂ + O₂ → 2 H₂O',
    points: [
      { fr: 'La masse se conserve : masse des réactifs consommés = masse des produits formés.', ar: 'تنحفظ الكتلة: كتلة المتفاعلات المستهلكة = كتلة النواتج المتكونة.' },
      { fr: 'Les atomes se conservent : même nombre de chaque sorte avant et après.', ar: 'تنحفظ الذرات: نفس عدد كل نوع قبل وبعد.' },
      { fr: 'Équilibrer : changer seulement les coefficients, jamais les indices.', ar: 'الموازنة: نغير المعاملات فقط، ولا نغير المؤشرات أبداً.' },
      { fr: 'Flacon ouvert : le gaz qui s’échappe a une masse, la balance baisse.', ar: 'قارورة مفتوحة: للغاز المتصاعد كتلة، فينخفض الميزان.' },
    ],
  },
});

/* 7 · Matières naturelles et matières synthétiques */
L.push({
  id: 'matieres', n: 7, sym: 'Sy', fam: 'env', sem: 1,
  title: { fr: 'Matières naturelles et matières synthétiques', ar: 'المواد الطبيعية والمواد المصنعة' },
  hook: {
    title: { fr: 'Le sac du souk', ar: 'كيس السوق' },
    text: { fr: 'Le sac en plastique du souk est fabriqué à partir du pétrole. Le pétrole vient du sous-sol, il est naturel.', ar: 'يُصنع الكيس البلاستيكي في السوق انطلاقاً من البترول. والبترول يأتي من باطن الأرض، فهو طبيعي.' },
    q: { fr: 'Le plastique du sac est-il une matière naturelle ?', ar: 'هل بلاستيك الكيس مادة طبيعية؟' },
    options: [
      { fr: 'Oui, puisqu’il vient du pétrole.', ar: 'نعم، لأنه يأتي من البترول.' },
      { fr: 'Non, il est synthétique : il a été fabriqué par des réactions chimiques.', ar: 'لا، هو مصنع: صُنع بتفاعلات كيميائية.', ok: true },
      { fr: 'Ça dépend de sa couleur.', ar: 'يتوقف ذلك على لونه.' },
    ],
    reveal: { fr: 'Le pétrole est naturel, mais le polyéthylène du sac n’existe pas dans la nature : il est obtenu par des réactions chimiques à partir de dérivés du pétrole. C’est une matière synthétique.', ar: 'البترول طبيعي، لكن البولي إيثيلين الذي صُنع منه الكيس لا يوجد في الطبيعة: يُحصل عليه بتفاعلات كيميائية انطلاقاً من مشتقات البترول. إنه مادة مصنعة.' },
  },
  cards: [
    { t: { fr: 'Naturelle ou synthétique', ar: 'طبيعية أم مصنعة' }, b: { fr: 'Une matière naturelle existe dans la nature (coton, laine, bois, pétrole brut). Une matière synthétique est fabriquée par l’homme grâce à des réactions chimiques (nylon, plastiques, aspirine).', ar: 'المادة الطبيعية توجد في الطبيعة (القطن، الصوف، الخشب، البترول الخام). والمادة المصنعة يصنعها الإنسان بواسطة تفاعلات كيميائية (النايلون، البلاستيك، الأسبرين).' } },
    { t: { fr: 'La synthèse du dioxygène', ar: 'تصنيع ثنائي الأكسجين' }, b: { fr: 'L’eau oxygénée réagit avec le permanganate de potassium et donne du dioxygène, qui ravive une bûchette incandescente. Ce dioxygène synthétique est identique au dioxygène de l’air.', ar: 'يتفاعل الماء الأكسجيني مع برمنغنات البوتاسيوم ويعطي ثنائي الأكسجين الذي يُشعل عوداً متوهجاً. ثنائي الأكسجين المصنع هذا مطابق لثنائي الأكسجين في الهواء.' } },
    { t: { fr: 'Le pétrole et la distillation', ar: 'البترول والتقطير' }, b: { fr: 'Le pétrole brut est un mélange. La distillation fractionnée le sépare, selon les températures d’ébullition, en fractions : gaz, essence, kérosène, gazole, fioul et bitume.', ar: 'البترول الخام خليط. يفصله التقطير التجزيئي، حسب درجات الغليان، إلى أجزاء: الغاز، البنزين، الكيروسين، الغازوال، الفيول والزفت.' } },
    { t: { fr: 'Les dérivés du pétrole', ar: 'مشتقات البترول' }, b: { fr: 'À partir de ces fractions, la pétrochimie fabrique par réactions chimiques des plastiques, des peintures, des fibres textiles, des médicaments.', ar: 'انطلاقاً من هذه الأجزاء، تصنع البتروكيمياء بتفاعلات كيميائية أنواع البلاستيك والصباغة والألياف والأدوية.' } },
  ],
  labs: [
    { tab: { fr: 'Distiller le pétrole', ar: 'تقطير البترول' }, sim: 'distillation',
      intro: { fr: 'Chauffe le pétrole brut. Chaque fraction s’évapore à sa température, monte et se condense à son étage.', ar: 'سخّن البترول الخام. يتبخر كل جزء عند درجة حرارته، ويصعد ويتكثف في طابقه.' },
      missions: [
        { id: 'essence', text: 'Chauffe jusqu’à recueillir l’essence.', ar: 'سخّن حتى تحصل على البنزين.' },
        { id: 'gazole', text: 'Continue jusqu’au gazole. Que reste-t-il au fond ?', ar: 'تابع حتى الغازوال. ماذا يبقى في القعر؟' },
      ], required: ['essence', 'gazole'] },
    { tab: { fr: 'Trier les matières', ar: 'تصنيف المواد' }, sim: 'sort',
      missions: [{ id: 'tri', text: 'Classe correctement les dix matières.', ar: 'صنّف المواد العشر تصنيفاً صحيحاً.' }], required: ['tri'] },
  ],
  lexique: [
    { fr: 'matière naturelle', ar: 'مادة طبيعية', def: { fr: 'Qui existe dans la nature : coton, bois.' } },
    { fr: 'matière synthétique', ar: 'مادة مصنعة', def: { fr: 'Fabriquée par réaction chimique : nylon.' } },
    { fr: 'synthèse', ar: 'تصنيع', def: { fr: 'Fabrication d’un corps par réaction chimique.' } },
    { fr: 'pétrole brut', ar: 'البترول الخام', def: { fr: 'Mélange naturel d’hydrocarbures.' } },
    { fr: 'distillation fractionnée', ar: 'التقطير التجزيئي', def: { fr: 'Séparation selon les températures d’ébullition.' } },
    { fr: 'fraction', ar: 'جزء', def: { fr: 'Partie du pétrole recueillie à un étage de la colonne.' } },
    { fr: 'dérivé du pétrole', ar: 'مشتق بترولي', def: { fr: 'Produit tiré du pétrole : essence, plastiques.' } },
    { fr: 'matière plastique', ar: 'مادة بلاستيكية', def: { fr: 'Matière synthétique fabriquée à partir du pétrole.' } },
  ],
  quiz: [
    { q: { fr: 'Une matière synthétique est :', ar: 'المادة المصنعة:' }, options: [{ fr: 'une matière qui existe dans la nature' }, { fr: 'une matière fabriquée par une réaction chimique' }, { fr: 'une matière toujours dangereuse' }], ok: 1,
      why: { fr: 'Synthétique veut dire obtenue par l’homme grâce à des réactions chimiques ; elle n’est pas forcément dangereuse.', ar: 'مصنعة تعني أن الإنسان حصل عليها بتفاعلات كيميائية، وليست بالضرورة خطيرة.' } },
    { q: { fr: 'La distillation fractionnée du pétrole :', ar: 'التقطير التجزيئي للبترول:' }, options: [{ fr: 'sépare les constituants du mélange' }, { fr: 'fabrique de nouvelles molécules' }, { fr: 'détruit le pétrole' }], ok: 0,
      why: { fr: 'C’est une transformation physique : elle sépare les fractions selon leur température d’ébullition, sans réaction.', ar: 'إنه تحول فيزيائي: يفصل الأجزاء حسب درجة غليانها، دون تفاعل.' } },
    { q: { fr: 'En haut de la colonne de distillation, on recueille :', ar: 'في أعلى عمود التقطير نحصل على:' }, options: [{ fr: 'le bitume' }, { fr: 'le gazole' }, { fr: 'les gaz (butane, propane)' }], ok: 2,
      why: { fr: 'Le haut de la colonne est le plus froid : seuls les corps qui bouillent à basse température, les gaz, y arrivent.', ar: 'أعلى العمود هو الأبرد: لا تصل إليه إلا الأجسام التي تغلي في درجة حرارة منخفضة، أي الغازات.' } },
    { q: { fr: 'Le dioxygène préparé au labo avec de l’eau oxygénée est :', ar: 'ثنائي الأكسجين المحضر في المختبر بالماء الأكسجيني:' }, options: [{ fr: 'synthétique, mais identique au dioxygène de l’air' }, { fr: 'naturel, car il existe dans l’air' }, { fr: 'un autre gaz que celui de l’air' }], ok: 0,
      why: { fr: 'Il est obtenu par une réaction chimique (synthétique), mais ses molécules O₂ sont les mêmes que celles de l’air.', ar: 'يُحصل عليه بتفاعل كيميائي (مصنع)، لكن جزيئاته O₂ هي نفسها جزيئات الهواء.' } },
    { q: { fr: 'Laquelle de ces matières est naturelle ?', ar: 'أي هذه المواد طبيعية؟' }, options: [{ fr: 'le nylon' }, { fr: 'le coton' }, { fr: 'le PVC' }], ok: 1,
      why: { fr: 'Le coton vient d’une plante ; le nylon et le PVC sont fabriqués à partir de dérivés du pétrole.', ar: 'القطن يأتي من نبتة، أما النايلون والبولي فينيل كلوريد فيُصنعان من مشتقات البترول.' } },
  ],
  memo: {
    formula: 'pétrole brut → distillation → fractions → synthèse → plastiques',
    points: [
      { fr: 'Naturelle : existe dans la nature. Synthétique : fabriquée par réaction chimique.', ar: 'طبيعية: توجد في الطبيعة. مصنعة: تُصنع بتفاعل كيميائي.' },
      { fr: 'Un corps synthétique peut être identique à un corps naturel (dioxygène).', ar: 'قد يكون الجسم المصنع مطابقاً لجسم طبيعي (ثنائي الأكسجين).' },
      { fr: 'La distillation fractionnée sépare le pétrole brut en fractions, sans réaction.', ar: 'يفصل التقطير التجزيئي البترول الخام إلى أجزاء، دون تفاعل.' },
      { fr: 'La pétrochimie fabrique plastiques, peintures et fibres à partir des fractions.', ar: 'تصنع البتروكيمياء البلاستيك والصباغة والألياف انطلاقاً من الأجزاء.' },
    ],
  },
});

/* 8 · La pollution de l'air */
const poll = SP['pc-2ac-pollution-air'];
L.push({
  id: 'pollution', n: 8, sym: 'Po', fam: 'env', sem: 1,
  title: { fr: 'La pollution de l’air', ar: 'تلوث الهواء' },
  hook: {
    title: { fr: 'Un jour sans vent', ar: 'يوم بلا ريح' },
    text: { fr: 'Dans une grande ville, les voitures et les usines rejettent à peu près la même quantité de fumées chaque jour. Pourtant, certains jours, l’air est beaucoup plus pollué.', ar: 'في مدينة كبيرة، تطرح السيارات والمصانع تقريباً نفس كمية الدخان كل يوم. ومع ذلك يكون الهواء في بعض الأيام أكثر تلوثاً بكثير.' },
    q: { fr: 'Quels jours ?', ar: 'في أي أيام؟' },
    options: [
      { fr: 'Les jours de grand vent.', ar: 'أيام الرياح القوية.' },
      { fr: 'Les jours sans vent : les polluants restent dans le même volume d’air.', ar: 'الأيام بلا ريح: تبقى الملوثات في نفس حجم الهواء.', ok: true },
      { fr: 'Les jours de pluie.', ar: 'أيام المطر.' },
    ],
    reveal: { fr: 'Sans vent, les polluants ne sont pas dispersés : la même masse de polluants reste dans un petit volume d’air, sa concentration augmente. Le vent et la pluie diluent ou lavent l’air.', ar: 'بدون ريح لا تتشتت الملوثات: تبقى نفس كتلة الملوثات في حجم صغير من الهواء، فيزداد تركيزها. الريح والمطر يخففان الهواء أو يغسلانه.' },
  },
  cards: [
    { t: { fr: 'Les polluants', ar: 'الملوثات' }, b: { fr: 'Monoxyde de carbone (CO, toxique), dioxyde de soufre (SO₂, pluies acides), oxydes d’azote, particules fines (fumées), dioxyde de carbone en excès (effet de serre).', ar: 'أحادي أكسيد الكربون (CO، سام)، ثنائي أكسيد الكبريت (SO₂، الأمطار الحمضية)، أكاسيد الآزوت، الدقائق الدقيقة (الأدخنة)، وثنائي أكسيد الكربون الزائد (الاحتباس الحراري).' } },
    { t: { fr: 'Les sources', ar: 'المصادر' }, b: { fr: 'Surtout les combustions : moteurs des véhicules, usines, centrales électriques, chauffage, feux de déchets.', ar: 'أساساً الاحتراقات: محركات السيارات، المصانع، محطات الكهرباء، التدفئة، حرق النفايات.' } },
    { t: { fr: 'La concentration', ar: 'التركيز' }, b: { fr: 'Concentration = masse de polluant ÷ volume d’air, en mg/m³. Plus de rejets l’augmentent ; plus d’air (vent, aération) la diminue.', ar: 'التركيز = كتلة الملوث ÷ حجم الهواء، بوحدة mg/m³. المزيد من الانبعاثات يزيده، والمزيد من الهواء (الريح، التهوية) يخفضه.' } },
    { t: { fr: 'Effets et protection', ar: 'الآثار والوقاية' }, b: { fr: 'Maladies respiratoires, pluies acides, réchauffement climatique. On réduit les rejets : transports en commun, filtres d’usines, énergies renouvelables, ne pas brûler les déchets.', ar: 'أمراض تنفسية، أمطار حمضية، احترار مناخي. نخفض الانبعاثات: النقل العمومي، مصافي المصانع، الطاقات المتجددة، عدم حرق النفايات.' } },
  ],
  labs: [{ tab: { fr: 'Le polluant dans l’air', ar: 'الملوث في الهواء' }, spec: poll }],
  lexique: [
    { fr: 'polluant', ar: 'ملوث', def: { fr: 'Corps nocif rejeté dans l’air.' } },
    { fr: 'pollution de l’air', ar: 'تلوث الهواء', def: { fr: 'Présence de polluants qui nuisent à la santé ou à l’environnement.' } },
    { fr: 'concentration', ar: 'التركيز', def: { fr: 'Masse de polluant par volume d’air, en mg/m³.' } },
    { fr: 'dilution', ar: 'التخفيف', def: { fr: 'Répartir le polluant dans plus d’air : la concentration baisse.' } },
    { fr: 'pluies acides', ar: 'الأمطار الحمضية', def: { fr: 'Pluies rendues acides surtout par le dioxyde de soufre.' } },
    { fr: 'effet de serre', ar: 'الاحتباس الحراري', def: { fr: 'Réchauffement dû à des gaz comme le CO₂.' } },
    { fr: 'particules fines', ar: 'الدقائق الدقيقة', def: { fr: 'Poussières très petites des fumées, qui entrent dans les poumons.' } },
    { fr: 'monoxyde de carbone', ar: 'أحادي أكسيد الكربون', def: { fr: 'CO, rejeté par les combustions incomplètes, toxique.' } },
  ],
  quiz: [
    PC.fromPro(poll, poll.predict[0], 1), PC.fromPro(poll, poll.predict[1], 2),
    PC.fromPro(poll, poll.check[0], 1), PC.fromPro(poll, poll.check[1], 2), PC.fromPro(poll, poll.check[2], 1),
  ],
  memo: {
    formula: 'concentration = masse ÷ volume (mg/m³)',
    points: [
      { fr: 'Les polluants viennent surtout des combustions (transports, usines, chauffage).', ar: 'تأتي الملوثات أساساً من الاحتراقات (النقل، المصانع، التدفئة).' },
      { fr: 'CO : toxique. SO₂ : pluies acides. CO₂ en excès : effet de serre.', ar: 'CO: سام. SO₂: أمطار حمضية. CO₂ الزائد: احتباس حراري.' },
      { fr: 'Plus de rejets → concentration plus forte ; plus d’air → concentration plus faible.', ar: 'انبعاثات أكثر ← تركيز أكبر، وهواء أكثر ← تركيز أضعف.' },
      { fr: 'Réduire les rejets protège la santé et le climat.', ar: 'تخفيض الانبعاثات يحمي الصحة والمناخ.' },
    ],
  },
});

PC.lessons.push(...L);
})();
