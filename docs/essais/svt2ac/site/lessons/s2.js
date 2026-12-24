/* svt2ac · lessons 2 and 3 */
(() => {
const PC = window.PC2AC;
const b = (fr, ar) => ({ fr, ar });
const words = list => list.map(([fr, ar, d]) => ({ fr, ar, def: { fr: d } }));
const q = (fr, ar, options, ok, wfr, war) => ({ q: b(fr, ar), options: options.map(([f, a]) => b(f, a)), ok, why: b(wfr, war) });

PC.VOIX.seismes = 'الأرض تحركات فالحوز، وحسو بيها حتى فمراكش. شنو وقع لتحت؟';
PC.lessons.push({
  id: 'seismes', n: 2, sym: 'Ss', fam: 'env', sem: 1, title: b('Les séismes', 'الزلازل'),
  hook: {
    title: b('La nuit d’Al Haouz', 'ليلة الحوز'),
    tease: b('Le 8 septembre 2023, vers 23 h, le sol a tremblé dans le Haut Atlas.', 'يوم 8 شتنبر 2023، حوالي الساعة 23، اهتزت الأرض في الأطلس الكبير.'),
    text: b('La secousse a été ressentie jusqu’à Marrakech et bien plus loin.', 'أحس الناس بالهزة في مراكش وأبعد منها بكثير.'),
    q: b('Que s’est-il passé sous terre ?', 'ماذا وقع تحت الأرض؟'),
    options: [
      b('Un grand vent souterrain a soulevé le sol.', 'رفعت ريح قوية تحت الأرض سطحها.'),
      { ...b('Des roches ont cassé brusquement en profondeur.', 'تكسرت صخور في العمق بشكل مفاجئ.'), ok: true },
      b('La montagne est devenue trop lourde pour le village.', 'أصبح الجبل ثقيلاً جداً على القرية.'),
    ],
    reveal: b('Les forces des plaques s’accumulent pendant des années le long d’une faille. Puis les roches cassent d’un coup et l’énergie part en ondes.', 'تتراكم قوى الصفائح لسنوات على طول صدع، ثم تتكسر الصخور فجأة وتنتشر الطاقة على شكل موجات.'),
  },
  cards: [
    { t: b('Foyer et épicentre', 'البؤرة والمركز السطحي'), b: b('Le foyer est le point de rupture en profondeur. L’épicentre est le point de la surface situé juste au-dessus.', 'البؤرة هي نقطة التكسر في العمق. والمركز السطحي هو النقطة الواقعة فوقها مباشرة.') },
    { t: b('Magnitude et intensité', 'القوة والشدة'), b: b('La magnitude mesure l’énergie libérée : une seule valeur par séisme. L’intensité mesure les effets en un lieu : elle diminue avec la distance.', 'القوة تقيس الطاقة المحررة: قيمة واحدة لكل زلزال. الشدة تقيس الآثار في مكان معين وتنقص بالابتعاد.') },
    { t: b('Le sismographe', 'جهاز رسم الزلازل'), b: b('Il enregistre les ondes sismiques sous la forme d’un tracé, le sismogramme.', 'يسجل الموجات الزلزالية على شكل خط يسمى مخطط الزلزال.') },
    { t: b('Où se produisent les séismes ?', 'أين تقع الزلازل؟'), b: b('Surtout aux limites des plaques, là où les roches frottent et cassent.', 'خصوصاً عند حدود الصفائح، حيث تحتك الصخور وتتكسر.') },
  ],
  labs: [{ tab: b('La rupture en direct', 'التكسر مباشرة'), sim: 'quake',
    intro: b('Place le village, déclenche la rupture et regarde l’onde arriver.', 'ضع القرية، أطلق التكسر وتابع وصول الموجة.'),
    missions: [
      { id: 'pres', text: 'Déclenche avec le village à 10 km ou moins.', ar: 'أطلق التكسر والقرية على بعد 10 km أو أقل.' },
      { id: 'loin', text: 'Recommence avec le village à 100 km ou plus, et compare.', ar: 'أعد والقرية على بعد 100 km أو أكثر، وقارن.' },
    ], required: ['pres', 'loin'] }],
  lexique: words([
    ['séisme', 'زلزال', 'Secousse du sol due à la rupture brutale de roches.'], ['faille', 'صدع', 'Cassure des roches avec déplacement.'],
    ['foyer', 'البؤرة', 'Point de rupture en profondeur.'], ['épicentre', 'المركز السطحي', 'Point de la surface à la verticale du foyer.'],
    ['onde sismique', 'موجة زلزالية', 'Vibration qui transporte l’énergie du séisme.'], ['magnitude', 'القوة', 'Mesure de l’énergie libérée.'],
    ['intensité', 'الشدة', 'Mesure des effets en un lieu.'], ['sismographe', 'جهاز رسم الزلازل', 'Appareil qui enregistre les ondes.'],
  ]),
  quiz: [
    q('Le point en profondeur où les roches cassent s’appelle :', 'النقطة التي تتكسر فيها الصخور في العمق تسمى:', [['le foyer', 'البؤرة'], ['l’épicentre', 'المركز السطحي'], ['la faille', 'الصدع']], 0, 'L’épicentre est en surface, juste au-dessus du foyer.', 'المركز السطحي يوجد على السطح فوق البؤرة.'),
    q('En s’éloignant de l’épicentre, la magnitude :', 'عند الابتعاد عن المركز السطحي، القوة:', [['diminue', 'تنقص'], ['augmente', 'تزيد'], ['ne change pas', 'لا تتغير']], 2, 'La magnitude mesure l’énergie au foyer ; c’est l’intensité qui diminue.', 'القوة تقيس الطاقة في البؤرة، والشدة هي التي تنقص.'),
    q('Une onde parcourt 6 km par seconde. Une station est à 120 km. L’onde arrive après :', 'تقطع موجة 6 km في الثانية ومحطة على بعد 120 km. تصل بعد:', [['6 s', '6 s'], ['20 s', '20 s'], ['720 s', '720 s']], 1, '120 ÷ 6 = 20 secondes.', '120 ÷ 6 = 20 ثانية.'),
    q('L’intensité d’un séisme mesure :', 'شدة الزلزال تقيس:', [['l’énergie libérée', 'الطاقة المحررة'], ['les effets en un lieu', 'الآثار في مكان معين'], ['la profondeur', 'العمق']], 1, 'Elle dépend du lieu : dégâts, ce que les gens ressentent.', 'تتعلق بالمكان: الأضرار وما يحسه الناس.'),
    q('Les séismes sont fréquents aux limites des plaques parce que :', 'تكثر الزلازل عند حدود الصفائح لأن:', [['il y fait plus chaud', 'الحرارة أكبر هناك'], ['la mer y est profonde', 'البحر عميق هناك'], ['les roches y frottent et cassent', 'الصخور تحتك وتتكسر هناك']], 2, 'Le mouvement des plaques y accumule des forces.', 'حركة الصفائح تراكم القوى هناك.'),
  ],
  memo: { formula: 'foyer → ondes → épicentre', points: [
    b('Un séisme vient de la rupture brutale des roches en profondeur.', 'ينتج الزلزال عن تكسر مفاجئ للصخور في العمق.'),
    b('Foyer en profondeur, épicentre juste au-dessus.', 'البؤرة في العمق والمركز السطحي فوقها.'),
    b('Une seule magnitude ; l’intensité diminue avec la distance.', 'قوة واحدة، وشدة تنقص مع المسافة.'),
  ] },
});

PC.VOIX.volcans = 'كاين بركان كيسيل بشوية، وكاين بركان كيتفركع مرة وحدة. علاش ماشي بحال بحال؟';
PC.lessons.push({
  id: 'volcans', n: 3, sym: 'Vo', fam: 'env', sem: 1, title: b('Les volcans', 'البراكين'),
  hook: {
    title: b('Deux volcans, deux caractères', 'بركانان وطبعان'),
    tease: b('L’un laisse couler sa lave. L’autre explose.', 'أحدهما تسيل لابته، والآخر ينفجر.'),
    text: b('Près d’Azrou, dans le Moyen Atlas, des collines rondes et des pierres noires racontent d’anciens volcans.', 'قرب أزرو بالأطلس المتوسط، تحكي تلال مستديرة وحجارة سوداء عن براكين قديمة.'),
    q: b('Qu’est-ce qui décide qu’un volcan coule ou explose ?', 'ما الذي يجعل بركاناً يسيل أو ينفجر؟'),
    options: [
      { ...b('L’épaisseur de la lave et les gaz qu’elle retient.', 'لزوجة اللابة والغازات التي تحبسها.'), ok: true },
      b('La hauteur de la montagne.', 'ارتفاع الجبل.'),
      b('La saison de l’année.', 'فصل السنة.'),
    ],
    reveal: b('Une lave fluide laisse partir ses gaz et coule. Une lave visqueuse les piège : la pression monte, puis tout explose.', 'اللابة المائعة تترك الغازات تنفلت فتسيل. واللابة اللزجة تحبسها: يرتفع الضغط ثم يقع الانفجار.'),
  },
  cards: [
    { t: b('Les parties d’un volcan', 'أجزاء البركان'), b: b('Une chambre magmatique en profondeur, une cheminée, puis un cratère au sommet.', 'خزان صهاري في العمق، ثم مدخنة، ثم فوهة في القمة.') },
    { t: b('Magma et lave', 'الصهارة واللابة'), b: b('Le magma vient de la fusion de roches en profondeur. Sorti en surface et ayant perdu une partie de ses gaz, on l’appelle la lave.', 'تنتج الصهارة عن انصهار الصخور في العمق. وعندما تخرج إلى السطح وتفقد جزءاً من غازاتها تسمى اللابة.') },
    { t: b('Effusive ou explosive', 'انسيابي أو انفجاري'), b: b('Effusive : lave fluide, longues coulées. Explosive : lave visqueuse, cendres et bombes volcaniques.', 'انسيابي: لابة مائعة وتدفقات طويلة. انفجاري: لابة لزجة ورماد وقنابل بركانية.') },
    { t: b('Où sont les volcans ?', 'أين توجد البراكين؟'), b: b('Surtout aux limites des plaques : là où elles s’écartent et là où l’une plonge sous l’autre.', 'خصوصاً عند حدود الصفائح: حيث تتباعد وحيث تنغرز إحداها تحت الأخرى.') },
  ],
  labs: [{ tab: b('Lance l’éruption', 'أطلق الثوران'), sim: 'volcano',
    intro: b('Règle la viscosité de la lave, puis lance l’éruption.', 'اضبط لزوجة اللابة ثم أطلق الثوران.'),
    missions: [
      { id: 'eff', text: 'Obtiens une éruption effusive.', ar: 'احصل على ثوران انسيابي.' },
      { id: 'exp', text: 'Obtiens une éruption explosive.', ar: 'احصل على ثوران انفجاري.' },
    ], required: ['eff', 'exp'] }],
  lexique: words([
    ['volcan', 'بركان', 'Relief d’où sort du magma.'], ['magma', 'الصهارة', 'Roche fondue en profondeur, avec des gaz.'],
    ['lave', 'اللابة', 'Magma arrivé en surface.'], ['cheminée', 'المدخنة', 'Conduit par où monte le magma.'],
    ['cratère', 'الفوهة', 'Ouverture au sommet.'], ['effusif', 'انسيابي', 'Qui laisse couler la lave.'],
    ['explosif', 'انفجاري', 'Qui projette cendres et bombes.'], ['visqueux', 'لزج', 'Qui coule difficilement.'],
  ]),
  quiz: [
    q('Le magma s’accumule dans :', 'تتجمع الصهارة في:', [['le cratère', 'الفوهة'], ['la chambre magmatique', 'الخزان الصهاري'], ['la coulée', 'التدفق']], 1, 'La chambre est en profondeur ; le cratère est au sommet.', 'الخزان في العمق والفوهة في القمة.'),
    q('Une lave très fluide donne surtout :', 'اللابة المائعة جداً تعطي غالباً:', [['une explosion', 'انفجاراً'], ['aucune sortie', 'لا شيء'], ['de longues coulées', 'تدفقات طويلة']], 2, 'Les gaz s’échappent facilement et la lave coule.', 'تنفلت الغازات بسهولة فتسيل اللابة.'),
    q('Dans une lave visqueuse, les gaz :', 'في اللابة اللزجة، الغازات:', [['restent piégés', 'تبقى محبوسة'], ['partent sans effort', 'تنفلت بسهولة'], ['n’existent pas', 'غير موجودة']], 0, 'Piégés, ils font monter la pression.', 'وهي محبوسة ترفع الضغط.'),
    q('La différence entre magma et lave :', 'الفرق بين الصهارة واللابة:', [['aucune', 'لا فرق'], ['la lave est arrivée en surface', 'اللابة وصلت إلى السطح'], ['le magma est froid', 'الصهارة باردة']], 1, 'En surface, le magma a perdu une partie de ses gaz.', 'عند السطح تفقد الصهارة جزءاً من غازاتها.'),
    q('Bombes et cendres caractérisent une éruption :', 'القنابل والرماد يميزان ثوراناً:', [['explosif', 'انفجارياً'], ['effusif', 'انسيابياً'], ['sous la pluie', 'تحت المطر']], 0, 'L’explosion projette des morceaux de lave.', 'الانفجار يقذف قطعاً من اللابة.'),
  ],
  memo: { formula: 'lave fluide → effusif · lave visqueuse → explosif', points: [
    b('Chambre magmatique, cheminée, cratère.', 'خزان صهاري، مدخنة، فوهة.'),
    b('Le magma sorti en surface s’appelle la lave.', 'الصهارة الخارجة إلى السطح تسمى اللابة.'),
    b('La viscosité et les gaz décident du type d’éruption.', 'اللزوجة والغازات تحددان نوع الثوران.'),
    b('Volcans surtout aux limites des plaques.', 'البراكين خصوصاً عند حدود الصفائح.'),
  ] },
});
})();
