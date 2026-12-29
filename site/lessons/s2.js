/* pc2ac · Semestre 2 · Lumière et électricité (programme 2AC, parcours international) */
(() => {
const PC = window.PC2AC, SP = PC.specs;
Object.assign(PC.WHY, {
  'On superpose la lumière rouge et la lumière verte': { fr: 'Rouge + vert donne du jaune : c’est la synthèse additive des lumières colorées.', ar: 'الأحمر + الأخضر يعطي الأصفر: إنه التركيب الإضافي للأضواء الملونة.' },
  'Un objet vert éclairé en lumière rouge': { fr: 'Un objet vert ne diffuse que le vert. La lumière rouge ne contient pas de vert : il ne diffuse rien et paraît noir.', ar: 'الجسم الأخضر لا ينشر إلا الأخضر. والضوء الأحمر لا يحتوي على الأخضر: فلا ينشر شيئاً ويبدو أسود.' },
  'On superpose la lumière rouge et la lumière bleue': { fr: 'Rouge + bleu donne du magenta.', ar: 'الأحمر + الأزرق يعطي الأرجواني.' },
  'Un objet rouge éclairé en lumière verte': { fr: 'L’objet rouge ne diffuse que le rouge, absent de la lumière verte : il paraît noir.', ar: 'الجسم الأحمر لا ينشر إلا الأحمر، وهو غير موجود في الضوء الأخضر: فيبدو أسود.' },
  'Les trois projecteurs rouge, vert et bleu': { fr: 'Rouge + vert + bleu donne du blanc : les trois lumières primaires réunies.', ar: 'الأحمر + الأخضر + الأزرق يعطي الأبيض: الأضواء الأساسية الثلاثة مجتمعة.' },
  'Tu rapproches la balle de la lampe': { fr: 'Plus la balle est près de la lampe, plus elle arrête un large cône de lumière : l’ombre portée grandit.', ar: 'كلما اقتربت الكرة من المصباح أوقفت مخروطاً أعرض من الضوء: يكبر الظل المحمول.' },
  'La balle est exactement au milieu': { fr: 'Les rayons partent en ligne droite de la lampe : à une distance double, l’ombre est deux fois plus large que la balle.', ar: 'تنطلق الأشعة في خط مستقيم من المصباح: على مسافة مضاعفة يكون الظل أعرض من الكرة بمرتين.' },
  "Dans l'air, la lumière d'une lampe se propage": { fr: 'Dans un milieu transparent et homogène comme l’air, la lumière se propage en ligne droite.', ar: 'في وسط شفاف ومتجانس كالهواء، ينتشر الضوء في خط مستقيم.' },
  'Une balle de 6 cm est à 30 cm de la lampe': { fr: 'L’écran est 3 fois plus loin que la balle (90 ÷ 30) : l’ombre est 3 fois plus large, 6 × 3 = 18 cm.', ar: 'الشاشة أبعد من الكرة بثلاث مرات (90 ÷ 30): فالظل أعرض بثلاث مرات، 6 × 3 = 18 cm.' },
  "Lors d'une éclipse de Soleil": { fr: 'La Lune est environ 400 fois plus petite que le Soleil mais environ 400 fois plus proche : vus de la Terre, ils ont presque la même taille.', ar: 'القمر أصغر من الشمس بحوالي 400 مرة لكنه أقرب بحوالي 400 مرة: يبدوان من الأرض بنفس الحجم تقريباً.' },
  'Au soleil, pour enflammer un papier': { fr: 'Les rayons du Soleil convergent au foyer de la loupe : c’est là, à la distance focale, que le papier chauffe le plus.', ar: 'تتجمع أشعة الشمس في بؤرة المكبرة: هناك، على المسافة البؤرية، يسخن الورق أكثر.' },
  'Une lentille de 10 δ et une lentille de 2 δ': { fr: 'f = 1 ÷ C : 1 ÷ 10 = 0,1 m pour la lentille de 10 δ, contre 0,5 m pour celle de 2 δ. La plus grande vergence a la plus petite distance focale.', ar: 'f = 1 ÷ C: ‏1 ÷ 10 = 0,1 m للعدسة 10 δ، مقابل 0,5 m للعدسة 2 δ. أكبر قوة لها أصغر مسافة بؤرية.' },
  'Une lentille à bords épais': { fr: 'Bords épais et centre mince : la lentille est divergente.', ar: 'حافتان سميكتان ووسط رقيق: العدسة مفرّقة.' },
  'Une lentille a une distance focale de 25 cm': { fr: 'C = 1 ÷ f = 1 ÷ 0,25 m = 4 δ.', ar: 'C = 1 ÷ f = 1 ÷ 0,25 m = 4 δ.' },
  'Avec une lentille de f = 10 cm, on place un objet à 6 cm': { fr: 'L’objet est plus près que le foyer : pas d’image sur l’écran, la lentille sert de loupe.', ar: 'الجسم أقرب من البؤرة: لا صورة على الشاشة، والعدسة تعمل كمكبرة.' },
  'Samir voit bien de près mais le tableau': { fr: 'Un œil myope converge trop : l’image d’un objet lointain se forme avant la rétine.', ar: 'العين الحسيرة تجمّع أكثر من اللازم: تتكون صورة الجسم البعيد قبل الشبكية.' },
  'Pour observer un objet avec une loupe': { fr: 'Avec une loupe, on place l’objet entre la lentille et son foyer : on voit une image droite et agrandie.', ar: 'بالمكبرة نضع الجسم بين العدسة وبؤرتها: نرى صورة مستقيمة ومكبرة.' },
  'Une loupe a une vergence de 10 δ': { fr: 'f = 1 ÷ C = 1 ÷ 10 = 0,1 m, soit 10 cm.', ar: 'f = 1 ÷ C = 1 ÷ 10 = 0,1 m، أي 10 cm.' },
  'Dans un œil hypermétrope': { fr: 'Un œil hypermétrope ne converge pas assez : l’image se forme après la rétine.', ar: 'العين المديدة لا تجمّع بما يكفي: تتكون الصورة بعد الشبكية.' },
  'Pour corriger un œil myope': { fr: 'L’œil myope converge trop ; une lentille divergente (bords épais) compense.', ar: 'العين الحسيرة تجمّع كثيراً، والعدسة المفرّقة (حافتان سميكتان) تعوّض ذلك.' },
  "Sur l'écran d'un oscilloscope, la tension du secteur": { fr: 'La tension du secteur est alternative sinusoïdale : la courbe monte et descend autour de zéro, positive puis négative.', ar: 'توتر القطاع متناوب جيبي: يصعد المنحنى وينزل حول الصفر، موجباً ثم سالباً.' },
  "L'alternateur d'une centrale tourne deux fois": { fr: 'Chaque tour donne une période : deux fois plus de tours par seconde, deux fois plus de périodes, la fréquence double.', ar: 'كل دورة تعطي دوراً واحداً: دورات أكثر بمرتين في الثانية، أدوار أكثر بمرتين، فيتضاعف التردد.' },
  'La période d\'une tension est 10 ms': { fr: 'f = 1 ÷ T = 1 ÷ 0,010 s = 100 Hz.', ar: 'f = 1 ÷ T = 1 ÷ 0,010 s = 100 Hz.' },
  'Parmi ces tensions, laquelle est alternative': { fr: 'La prise de la maison fournit une tension alternative de 220 V et 50 Hz ; piles et batteries donnent une tension continue.', ar: 'مأخذ البيت يعطي توتراً متناوباً 220 V و50 Hz، أما الأعمدة والبطاريات فتعطي توتراً مستمراً.' },
  'Sur l\'oscilloscope, la sensibilité verticale est 100 V': { fr: 'Umax = nombre de divisions × sensibilité = 3 × 100 V = 300 V.', ar: 'Umax = عدد التدريجات × الحساسية = 3 × 100 V = 300 V.' },
  'Pour un courant alternatif sinusoïdal, la tension maximale': { fr: 'Umax = Ueff × √2 ≈ 1,41 × Ueff : la tension maximale est plus grande que la tension efficace.', ar: 'Umax = Ueff × √2 ≈ 1,41 × Ueff: التوتر الأقصى أكبر من التوتر الفعال.' },
  'Le multimètre en position alternatif': { fr: 'En position alternatif (AC), le voltmètre affiche la tension efficace.', ar: 'في وضع المتناوب (AC) يعرض الفولطمتر التوتر الفعال.' },
  'Ueff = 12 V. La tension maximale': { fr: 'Umax = Ueff × √2 ≈ 12 × 1,41 ≈ 17 V.', ar: 'Umax = Ueff × √2 ≈ 12 × 1,41 ≈ 17 V.' },
  'Le sommet de la courbe est à 4 divisions': { fr: 'Umax = 4 divisions × 10 V/div = 40 V.', ar: 'Umax = 4 تدريجات × 10 V/div = 40 V.' },
  'Une période dure 10 ms': { fr: 'f = 1 ÷ T = 1 ÷ 0,010 s = 100 Hz.', ar: 'f = 1 ÷ T = 1 ÷ 0,010 s = 100 Hz.' },
});
const fp = PC.fromPro, col = SP['pc-2ac-couleurs-lumiere'], prop = SP['pc-2ac-propagation-lumiere'], len = SP['pc-2ac-lentilles'], oeil = SP['pc-2ac-loupe-oeil'], ac = SP['pc-2ac-courant-alternatif'], eff = SP['pc-2ac-tension-efficace'];
const L = [];

/* 9 · Sources et récepteurs de lumière */
L.push({
  id: 'sources', n: 9, sym: 'Sr', fam: 'lum', sem: 2,
  title: { fr: 'Sources et récepteurs de lumière', ar: 'منابع الضوء ومستقبلاته' },
  hook: {
    title: { fr: 'La Lune au-dessus de la médina', ar: 'القمر فوق المدينة العتيقة' },
    text: { fr: 'La nuit, la pleine Lune éclaire les ruelles de la médina. Pourtant, la Lune ne produit aucune lumière.', ar: 'في الليل يضيء البدر أزقة المدينة العتيقة. ومع ذلك فالقمر لا ينتج أي ضوء.' },
    q: { fr: 'Alors, d’où vient la lumière de la Lune ?', ar: 'إذن، من أين يأتي ضوء القمر؟' },
    options: [
      { fr: 'Elle garde la lumière du jour et la rend la nuit.', ar: 'يحتفظ بضوء النهار ويعيده في الليل.' },
      { fr: 'Elle renvoie une partie de la lumière du Soleil.', ar: 'يرسل جزءاً من ضوء الشمس.', ok: true },
      { fr: 'Des volcans de la Lune brillent.', ar: 'براكين القمر تتوهج.' },
    ],
    reveal: { fr: 'Le Soleil est une source primaire : il produit sa lumière. La Lune est une source secondaire : elle diffuse la lumière du Soleil qu’elle reçoit, comme tous les objets que nous voyons.', ar: 'الشمس منبع أولي: تنتج ضوءها. والقمر منبع ثانوي: ينشر ضوء الشمس الذي يتلقاه، مثل كل الأجسام التي نراها.' },
  },
  cards: [
    { t: { fr: 'Sources primaires', ar: 'المنابع الأولية' }, b: { fr: 'Elles produisent leur propre lumière. Naturelles : le Soleil, les étoiles, le feu, la luciole. Artificielles : lampe, bougie, écran.', ar: 'تنتج ضوءها الخاص. طبيعية: الشمس، النجوم، النار، اليراعة. اصطناعية: المصباح، الشمعة، الشاشة.' } },
    { t: { fr: 'Sources secondaires', ar: 'المنابع الثانوية' }, b: { fr: 'Elles ne produisent pas de lumière : elles diffusent une partie de celle qu’elles reçoivent. La Lune, un mur, un livre, une planète.', ar: 'لا تنتج الضوء: تنشر جزءاً مما تتلقاه. القمر، الحائط، الكتاب، الكوكب.' } },
    { t: { fr: 'Condition pour voir un objet', ar: 'شرط رؤية جسم' }, b: { fr: 'On voit un objet si la lumière qui vient de lui entre dans notre œil. Un objet non éclairé, ou caché, n’est pas visible.', ar: 'نرى جسماً إذا دخل الضوء القادم منه إلى عيننا. والجسم غير المضاء أو المحجوب لا يُرى.' } },
    { t: { fr: 'Récepteurs de lumière', ar: 'مستقبلات الضوء' }, b: { fr: 'Ils réagissent à la lumière : l’œil (rétine), la photorésistance et le panneau solaire (électriques), le papier photographique (chimique), la plante (photosynthèse).', ar: 'تتفاعل مع الضوء: العين (الشبكية)، المقاومة الضوئية واللوح الشمسي (كهربائية)، الورق الفوتوغرافي (كيميائي)، النبتة (التركيب الضوئي).' } },
  ],
  labs: [
    { tab: { fr: 'Voir un objet', ar: 'رؤية جسم' }, sim: 'visibility',
      intro: { fr: 'Allume ou éteins la lampe, place ou retire les écrans. L’œil voit-il l’objet ?', ar: 'أشعل المصباح أو أطفئه، وضع الحاجزين أو أزلهما. هل ترى العين الجسم؟' },
      missions: [
        { id: 'voir', text: 'Fais en sorte que l’œil voie l’objet.', ar: 'اجعل العين ترى الجسم.' },
        { id: 'nuit', text: 'Éteins la lampe : l’objet est-il encore visible ?', ar: 'أطفئ المصباح: هل ما زال الجسم مرئياً؟' },
        { id: 'cache', text: 'Lampe allumée, empêche quand même l’œil de voir l’objet.', ar: 'والمصباح مشتعل، امنع العين من رؤية الجسم.' },
      ], required: ['voir', 'nuit', 'cache'] },
    { tab: { fr: 'Trier les sources', ar: 'تصنيف المنابع' }, sim: 'sort',
      ask: { fr: 'Source primaire (produit sa lumière) ou secondaire (diffuse la lumière reçue) ?', ar: 'منبع أولي (ينتج ضوءه) أم ثانوي (ينشر الضوء المتلقى)؟' },
      cats: [['p', 'primaire'], ['s', 'secondaire']], hint: 'Indice : une source primaire brille même dans le noir complet.', hintAr: 'تلميح: المنبع الأولي يضيء حتى في الظلام التام.',
      items: [['le Soleil', 'الشمس', 'p'], ['la Lune', 'القمر', 's'], ['une bougie allumée', 'شمعة مشتعلة', 'p'], ['un mur blanc éclairé', 'حائط أبيض مضاء', 's'], ['l’écran d’un téléphone allumé', 'شاشة هاتف مشتعلة', 'p'], ['la planète Vénus', 'كوكب الزهرة', 's'], ['une luciole', 'يراعة', 'p'], ['un livre ouvert', 'كتاب مفتوح', 's']],
      missions: [{ id: 'tri', text: 'Classe correctement les huit sources.', ar: 'صنّف المنابع الثمانية تصنيفاً صحيحاً.' }], required: ['tri'] },
  ],
  lexique: [
    { fr: 'source primaire', ar: 'منبع أولي', def: { fr: 'Produit sa propre lumière : Soleil, lampe.' } },
    { fr: 'source secondaire', ar: 'منبع ثانوي', def: { fr: 'Diffuse la lumière qu’elle reçoit : Lune, mur.' } },
    { fr: 'diffuser', ar: 'ينشر', def: { fr: 'Renvoyer la lumière dans toutes les directions.' } },
    { fr: 'récepteur de lumière', ar: 'مستقبل ضوئي', def: { fr: 'Objet sensible à la lumière : œil, panneau solaire.' } },
    { fr: 'rétine', ar: 'الشبكية', def: { fr: 'Fond de l’œil, sensible à la lumière.' } },
    { fr: 'photorésistance', ar: 'مقاومة ضوئية', def: { fr: 'Composant dont la résistance baisse à la lumière.' } },
    { fr: 'objet éclairé', ar: 'جسم مضاء', def: { fr: 'Objet qui reçoit de la lumière.' } },
  ],
  quiz: [
    { q: { fr: 'Laquelle est une source primaire de lumière ?', ar: 'أيها منبع أولي للضوء؟' }, options: [{ fr: 'la Lune' }, { fr: 'une étoile' }, { fr: 'un miroir' }], ok: 1,
      why: { fr: 'Une étoile produit sa lumière, comme le Soleil. La Lune et le miroir renvoient une lumière reçue.', ar: 'النجم ينتج ضوءه مثل الشمس. أما القمر والمرآة فيرسلان ضوءاً متلقى.' } },
    { q: { fr: 'Dans une pièce totalement noire, un livre rouge :', ar: 'في غرفة مظلمة تماماً، كتاب أحمر:' }, options: [{ fr: 'est visible, car il est coloré' }, { fr: 'n’est pas visible' }, { fr: 'brille faiblement' }], ok: 1,
      why: { fr: 'Le livre est une source secondaire : sans lumière à diffuser, aucune lumière ne va de lui à l’œil.', ar: 'الكتاب منبع ثانوي: بدون ضوء ينشره، لا يصل أي ضوء منه إلى العين.' } },
    { q: { fr: 'Pour voir un objet, il faut que :', ar: 'لرؤية جسم يجب أن:' }, options: [{ fr: 'l’œil envoie de la lumière vers l’objet' }, { fr: 'la lumière venant de l’objet entre dans l’œil' }, { fr: 'l’objet soit une source primaire' }], ok: 1,
      why: { fr: 'L’œil est un récepteur : il reçoit la lumière, il n’en envoie pas. L’objet peut être une source secondaire.', ar: 'العين مستقبل: تتلقى الضوء ولا ترسله. ويمكن أن يكون الجسم منبعاً ثانوياً.' } },
    { q: { fr: 'Un panneau solaire est :', ar: 'اللوح الشمسي:' }, options: [{ fr: 'une source primaire' }, { fr: 'un récepteur de lumière' }, { fr: 'une source secondaire' }], ok: 1,
      why: { fr: 'Il reçoit la lumière et la transforme en électricité : c’est un récepteur photoélectrique.', ar: 'يتلقى الضوء ويحوله إلى كهرباء: إنه مستقبل كهرضوئي.' } },
    { q: { fr: 'La Lune est visible la nuit parce que :', ar: 'يُرى القمر في الليل لأنه:' }, options: [{ fr: 'elle produit sa lumière' }, { fr: 'elle diffuse la lumière du Soleil' }, { fr: 'elle reflète la lumière des villes' }], ok: 1,
      why: { fr: 'Le Soleil éclaire la Lune, qui en diffuse une partie vers la Terre.', ar: 'تضيء الشمس القمر، فينشر جزءاً من ضوئها نحو الأرض.' } },
  ],
  memo: {
    formula: 'source → objet → œil',
    points: [
      { fr: 'Source primaire : produit sa lumière. Source secondaire : diffuse la lumière reçue.', ar: 'المنبع الأولي ينتج ضوءه، والمنبع الثانوي ينشر الضوء المتلقى.' },
      { fr: 'On voit un objet quand sa lumière entre dans l’œil.', ar: 'نرى الجسم عندما يدخل ضوؤه إلى العين.' },
      { fr: 'Récepteurs : œil, photorésistance, panneau solaire, papier photo, plante.', ar: 'المستقبلات: العين، المقاومة الضوئية، اللوح الشمسي، الورق الفوتوغرافي، النبتة.' },
    ],
  },
});

/* 10 · La lumière et les couleurs */
L.push({
  id: 'couleurs', n: 10, sym: 'Cl', fam: 'lum', sem: 2,
  title: { fr: 'La lumière et les couleurs', ar: 'الضوء والألوان' },
  hook: {
    title: { fr: 'Le caftan de la boutique', ar: 'قفطان المتجر' },
    text: { fr: 'Dans une boutique éclairée en lumière rouge, un caftan vert paraît presque noir. Dehors, au soleil, il est bien vert.', ar: 'في متجر مضاء بضوء أحمر، يبدو قفطان أخضر شبه أسود. وفي الخارج، تحت الشمس، يكون أخضر فعلاً.' },
    q: { fr: 'Pourquoi change-t-il de couleur ?', ar: 'لماذا يتغير لونه؟' },
    options: [
      { fr: 'Le tissu change de couleur avec la chaleur.', ar: 'يتغير لون القماش مع الحرارة.' },
      { fr: 'La couleur vue dépend de la lumière qui l’éclaire.', ar: 'اللون المرئي يتوقف على الضوء الذي يضيئه.', ok: true },
      { fr: 'Nos yeux se fatiguent dans la boutique.', ar: 'تتعب أعيننا داخل المتجر.' },
    ],
    reveal: { fr: 'Le tissu vert diffuse surtout le vert. La lumière blanche du Soleil contient toutes les couleurs, dont le vert ; la lumière rouge n’en contient pas : le tissu ne renvoie presque rien et paraît sombre.', ar: 'القماش الأخضر ينشر أساساً الأخضر. ضوء الشمس الأبيض يحتوي على كل الألوان ومنها الأخضر، أما الضوء الأحمر فلا يحتوي عليه: فلا يرسل القماش تقريباً شيئاً ويبدو داكناً.' },
  },
  cards: [
    { t: { fr: 'La dispersion de la lumière blanche', ar: 'تبدد الضوء الأبيض' }, b: { fr: 'Un prisme décompose la lumière blanche en un spectre continu : rouge, orange, jaune, vert, bleu, indigo, violet. L’arc-en-ciel est la même dispersion par les gouttes de pluie.', ar: 'يحلل الموشور الضوء الأبيض إلى طيف متصل: أحمر، برتقالي، أصفر، أخضر، أزرق، نيلي، بنفسجي. وقوس قزح هو نفس التبدد بقطرات المطر.' } },
    { t: { fr: 'Lumière monochromatique ou polychromatique', ar: 'ضوء أحادي اللون أو متعدد الألوان' }, b: { fr: 'La lumière blanche est polychromatique (plusieurs couleurs). Une lumière qu’un prisme ne décompose plus est monochromatique (une seule couleur), comme celle d’un laser.', ar: 'الضوء الأبيض متعدد الألوان. والضوء الذي لا يحلله الموشور أحادي اللون، مثل ضوء الليزر.' } },
    { t: { fr: 'La synthèse additive', ar: 'التركيب الإضافي' }, b: { fr: 'En superposant des lumières rouge, verte et bleue, on obtient d’autres couleurs : rouge + vert = jaune, et les trois ensemble donnent du blanc. C’est ainsi que fonctionnent les écrans.', ar: 'بتراكب أضواء حمراء وخضراء وزرقاء نحصل على ألوان أخرى: أحمر + أخضر = أصفر، والثلاثة معاً تعطي الأبيض. هكذا تعمل الشاشات.' } },
    { t: { fr: 'La couleur d’un objet', ar: 'لون الجسم' }, b: { fr: 'Un objet diffuse certaines couleurs et absorbe les autres. Il paraît de la couleur qu’il diffuse parmi celles qu’il reçoit ; s’il ne reçoit aucune d’elles, il paraît noir.', ar: 'ينشر الجسم بعض الألوان ويمتص الأخرى. يبدو باللون الذي ينشره من بين الألوان التي يتلقاها، وإذا لم يتلق أياً منها يبدو أسود.' } },
  ],
  labs: [
    { tab: { fr: 'Prisme et objets', ar: 'الموشور والأجسام' }, sim: 'prism',
      intro: { fr: 'Choisis la lumière et l’objet. Observe le spectre et la couleur que prend l’objet.', ar: 'اختر الضوء والجسم. لاحظ الطيف واللون الذي يأخذه الجسم.' },
      missions: [
        { id: 'spectre', text: 'Observe le spectre de la lumière blanche.', ar: 'لاحظ طيف الضوء الأبيض.' },
        { id: 'noir', text: 'Fais paraître noir un objet coloré.', ar: 'اجعل جسماً ملوناً يبدو أسود.' },
        { id: 'blanc', text: 'Éclaire l’objet blanc en lumière colorée : quelle couleur prend-il ?', ar: 'أضئ الجسم الأبيض بضوء ملون: أي لون يأخذ؟' },
      ], required: ['noir', 'blanc'] },
    { tab: { fr: 'Trois projecteurs', ar: 'ثلاثة مسلاط' }, spec: col },
  ],
  lexique: [
    { fr: 'dispersion', ar: 'التبدد', def: { fr: 'Décomposition de la lumière blanche par un prisme.' } },
    { fr: 'prisme', ar: 'موشور', def: { fr: 'Bloc transparent qui disperse la lumière.' } },
    { fr: 'spectre', ar: 'الطيف', def: { fr: 'Ensemble des couleurs obtenues par dispersion.' } },
    { fr: 'lumière polychromatique', ar: 'ضوء متعدد الألوان', def: { fr: 'Faite de plusieurs couleurs : la lumière blanche.' } },
    { fr: 'lumière monochromatique', ar: 'ضوء أحادي اللون', def: { fr: 'Une seule couleur, non décomposable : le laser.' } },
    { fr: 'synthèse additive', ar: 'التركيب الإضافي', def: { fr: 'Superposer des lumières colorées.' } },
    { fr: 'filtre coloré', ar: 'مرشح ملون', def: { fr: 'Ne laisse passer que certaines couleurs.' } },
    { fr: 'absorber', ar: 'يمتص', def: { fr: 'Garder une lumière sans la renvoyer.' } },
  ],
  quiz: [fp(col, col.predict[0], 1), fp(col, col.predict[1], 2), fp(col, col.check[0], 1), fp(col, col.check[1], 2),
    { q: { fr: 'Le passage de la lumière blanche dans un prisme montre que :', ar: 'مرور الضوء الأبيض في موشور يبين أن:' }, options: [{ fr: 'le prisme colore la lumière' }, { fr: 'la lumière blanche est un mélange de couleurs' }, { fr: 'la lumière blanche est monochromatique' }], ok: 1,
      why: { fr: 'Le prisme sépare des couleurs qui étaient déjà dans la lumière blanche : elle est polychromatique.', ar: 'يفصل الموشور ألواناً كانت موجودة في الضوء الأبيض: إنه متعدد الألوان.' } }],
  memo: {
    formula: 'R + V = jaune · R + B = magenta · V + B = cyan · R + V + B = blanc',
    points: [
      { fr: 'Le prisme disperse la lumière blanche en un spectre de couleurs : elle est polychromatique.', ar: 'يبدد الموشور الضوء الأبيض إلى طيف من الألوان: إنه متعدد الألوان.' },
      { fr: 'Synthèse additive : rouge, vert et bleu superposés donnent le blanc.', ar: 'التركيب الإضافي: الأحمر والأخضر والأزرق متراكبة تعطي الأبيض.' },
      { fr: 'Un objet paraît de la couleur qu’il diffuse parmi celles qu’il reçoit, sinon noir.', ar: 'يبدو الجسم باللون الذي ينشره من بين الألوان التي يتلقاها، وإلا يبدو أسود.' },
    ],
  },
});

/* 11 · Propagation de la lumière */
L.push({
  id: 'propagation', n: 11, sym: 'Pr', fam: 'lum', sem: 2,
  title: { fr: 'Propagation de la lumière', ar: 'انتشار الضوء' },
  hook: {
    title: { fr: 'L’orage sur l’Atlas', ar: 'العاصفة فوق الأطلس' },
    text: { fr: 'Pendant un orage, on voit l’éclair, puis on entend le tonnerre quelques secondes plus tard. Pourtant, les deux naissent au même instant.', ar: 'أثناء العاصفة نرى البرق، ثم نسمع الرعد بعد بضع ثوان. ومع ذلك يحدثان في نفس اللحظة.' },
    q: { fr: 'Pourquoi ce décalage ?', ar: 'لماذا هذا التأخر؟' },
    options: [
      { fr: 'La lumière va beaucoup plus vite que le son.', ar: 'الضوء أسرع بكثير من الصوت.', ok: true },
      { fr: 'Le tonnerre part après l’éclair.', ar: 'ينطلق الرعد بعد البرق.' },
      { fr: 'Les yeux réagissent plus vite que les oreilles.', ar: 'تتفاعل العينان أسرع من الأذنين.' },
    ],
    reveal: { fr: 'La lumière parcourt environ 300 000 km par seconde, le son environ 340 m par seconde. L’éclair nous arrive presque instantanément ; le son met environ 3 s par kilomètre.', ar: 'يقطع الضوء حوالي 300000 km في الثانية، والصوت حوالي 340 m في الثانية. يصلنا البرق تقريباً في الحين، أما الصوت فيستغرق حوالي 3 s لكل كيلومتر.' },
  },
  cards: [
    { t: { fr: 'Milieux transparents, translucides, opaques', ar: 'أوساط شفافة وشبه شفافة وغير شفافة' }, b: { fr: 'Transparent : laisse passer la lumière et on voit à travers (air, verre). Translucide : laisse passer la lumière sans voir nettement (papier calque). Opaque : ne la laisse pas passer (bois, métal).', ar: 'شفاف: يمرر الضوء ونرى من خلاله (الهواء، الزجاج). شبه شفاف: يمرر الضوء دون رؤية واضحة (ورق الكالك). غير شفاف: لا يمرره (الخشب، المعدن).' } },
    { t: { fr: 'Propagation rectiligne', ar: 'الانتشار المستقيمي' }, b: { fr: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite. On la représente par un rayon lumineux : une droite fléchée dans le sens de propagation.', ar: 'في وسط شفاف ومتجانس ينتشر الضوء في خط مستقيم. نمثله بشعاع ضوئي: مستقيم يحمل سهماً في منحى الانتشار.' } },
    { t: { fr: 'Faisceaux', ar: 'الحزم الضوئية' }, b: { fr: 'Un faisceau est un ensemble de rayons : divergent (ils s’écartent), convergent (ils se rapprochent) ou parallèle.', ar: 'الحزمة مجموعة أشعة: متباعدة، أو متجمعة، أو متوازية.' } },
    { t: { fr: 'Vitesse de la lumière', ar: 'سرعة الضوء' }, b: { fr: 'Dans le vide et dans l’air, c ≈ 300 000 km/s. L’année-lumière est la distance parcourue par la lumière en une année : environ 9 500 milliards de km.', ar: 'في الفراغ والهواء c ≈ 300000 km/s. والسنة الضوئية هي المسافة التي يقطعها الضوء في سنة: حوالي 9500 مليار km.' } },
  ],
  labs: [
    { tab: { fr: 'Trois cartons troués', ar: 'ثلاثة أوراق مثقوبة' }, sim: 'holes',
      intro: { fr: 'Déplace les trous des trois cartons. Quand l’œil voit-il la lampe ?', ar: 'حرّك ثقوب الأوراق الثلاثة. متى ترى العين المصباح؟' },
      missions: [
        { id: 'aligne', text: 'Fais arriver la lumière jusqu’à l’œil.', ar: 'اجعل الضوء يصل إلى العين.' },
        { id: 'unseul', text: 'Ensuite, déplace un seul carton : que se passe-t-il ?', ar: 'بعد ذلك حرّك ورقة واحدة فقط: ماذا يحدث؟' },
      ], required: ['aligne', 'unseul'] },
    { tab: { fr: 'Le temps de la lumière', ar: 'زمن الضوء' }, sim: 'lightspeed',
      missions: [
        { id: 'soleil', text: 'Combien de temps la lumière du Soleil met-elle pour nous arriver ?', ar: 'كم يستغرق ضوء الشمس ليصل إلينا؟' },
        { id: 'annee', text: 'Trouve un trajet qui dure plus d’une année.', ar: 'جد مساراً يدوم أكثر من سنة.' },
      ], required: ['soleil', 'annee'] },
  ],
  lexique: [
    { fr: 'propagation rectiligne', ar: 'الانتشار المستقيمي', def: { fr: 'La lumière va en ligne droite.' } },
    { fr: 'rayon lumineux', ar: 'شعاع ضوئي', def: { fr: 'Droite fléchée qui représente le trajet de la lumière.' } },
    { fr: 'faisceau lumineux', ar: 'حزمة ضوئية', def: { fr: 'Ensemble de rayons.' } },
    { fr: 'milieu transparent', ar: 'وسط شفاف', def: { fr: 'Laisse passer la lumière : air, verre.' } },
    { fr: 'milieu translucide', ar: 'وسط شبه شفاف', def: { fr: 'Laisse passer la lumière sans voir nettement.' } },
    { fr: 'milieu opaque', ar: 'وسط غير شفاف', def: { fr: 'Arrête la lumière : bois, métal.' } },
    { fr: 'année-lumière', ar: 'السنة الضوئية', def: { fr: 'Distance parcourue par la lumière en un an.' } },
  ],
  quiz: [
    { q: { fr: 'Dans l’air, la lumière se propage :', ar: 'في الهواء ينتشر الضوء:' }, options: [{ fr: 'en ligne droite' }, { fr: 'en contournant les obstacles' }, { fr: 'en zigzag' }], ok: 0,
      why: { fr: 'L’air est transparent et homogène : la lumière y va en ligne droite.', ar: 'الهواء شفاف ومتجانس: ينتشر فيه الضوء في خط مستقيم.' } },
    { q: { fr: 'Le papier calque est :', ar: 'ورق الكالك:' }, options: [{ fr: 'transparent' }, { fr: 'translucide' }, { fr: 'opaque' }], ok: 1,
      why: { fr: 'Il laisse passer la lumière, mais on ne voit pas nettement à travers : il est translucide.', ar: 'يمرر الضوء لكننا لا نرى من خلاله بوضوح: إنه شبه شفاف.' } },
    { q: { fr: 'La vitesse de la lumière dans le vide est environ :', ar: 'سرعة الضوء في الفراغ حوالي:' }, options: [{ fr: '340 m/s' }, { fr: '300 000 km/s' }, { fr: '300 km/h' }], ok: 1,
      why: { fr: 'c ≈ 300 000 km/s ; 340 m/s est la vitesse du son dans l’air.', ar: 'c ≈ 300000 km/s، أما 340 m/s فهي سرعة الصوت في الهواء.' } },
    { q: { fr: 'L’année-lumière est :', ar: 'السنة الضوئية:' }, options: [{ fr: 'une durée' }, { fr: 'une distance' }, { fr: 'une vitesse' }], ok: 1,
      why: { fr: 'C’est la distance que parcourt la lumière en une année, environ 9 500 milliards de km.', ar: 'إنها المسافة التي يقطعها الضوء في سنة، حوالي 9500 مليار km.' } },
    { q: { fr: 'Pour que l’œil voie une lampe à travers trois cartons troués, les trous doivent être :', ar: 'لكي ترى العين مصباحاً عبر ثلاثة أوراق مثقوبة، يجب أن تكون الثقوب:' }, options: [{ fr: 'alignés avec la lampe et l’œil' }, { fr: 'de plus en plus grands' }, { fr: 'à n’importe quelle hauteur' }], ok: 0,
      why: { fr: 'La lumière va en ligne droite : elle ne passe que si tous les trous sont sur la droite lampe–œil.', ar: 'ينتشر الضوء في خط مستقيم: لا يمر إلا إذا كانت كل الثقوب على المستقيم مصباح–عين.' } },
  ],
  memo: {
    formula: 'c ≈ 300 000 km/s',
    points: [
      { fr: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite.', ar: 'في وسط شفاف ومتجانس ينتشر الضوء في خط مستقيم.' },
      { fr: 'Rayon : droite fléchée. Faisceau : divergent, convergent ou parallèle.', ar: 'الشعاع: مستقيم بسهم. الحزمة: متباعدة أو متجمعة أو متوازية.' },
      { fr: 'Milieux transparents, translucides, opaques.', ar: 'أوساط شفافة وشبه شفافة وغير شفافة.' },
      { fr: 'La lumière du Soleil met environ 8 min 20 s pour nous arriver.', ar: 'يستغرق ضوء الشمس حوالي 8 min 20 s ليصل إلينا.' },
    ],
  },
});

/* 12 · Applications de la propagation rectiligne */
L.push({
  id: 'applications', n: 12, sym: 'Ap', fam: 'lum', sem: 2,
  title: { fr: 'Applications de la propagation rectiligne', ar: 'تطبيقات الانتشار المستقيمي للضوء' },
  hook: {
    title: { fr: 'L’ombre à midi et le soir', ar: 'الظل عند الزوال وفي المساء' },
    text: { fr: 'À midi en été à Marrakech, ton ombre est toute petite. Le soir, elle s’étire sur plusieurs mètres.', ar: 'عند الزوال في صيف مراكش يكون ظلك صغيراً جداً. وفي المساء يمتد عدة أمتار.' },
    q: { fr: 'Qu’est-ce qui change la longueur de l’ombre ?', ar: 'ما الذي يغير طول الظل؟' },
    options: [
      { fr: 'La hauteur du Soleil dans le ciel.', ar: 'ارتفاع الشمس في السماء.', ok: true },
      { fr: 'La chaleur de l’après-midi.', ar: 'حرارة الظهيرة.' },
      { fr: 'La distance entre le Soleil et la Terre.', ar: 'المسافة بين الشمس والأرض.' },
    ],
    reveal: { fr: 'Les rayons du Soleil vont en ligne droite. Quand le Soleil est haut, ils arrivent presque verticalement : l’ombre est courte. Le soir, ils arrivent rasants : l’ombre est longue.', ar: 'تنتشر أشعة الشمس في خط مستقيم. عندما تكون الشمس مرتفعة تصل الأشعة شبه عمودية فيكون الظل قصيراً، وفي المساء تصل مائلة فيكون الظل طويلاً.' },
  },
  cards: [
    { t: { fr: 'Ombre propre et ombre portée', ar: 'الظل الذاتي والظل المحمول' }, b: { fr: 'Un objet opaque éclairé a une partie sombre sur lui-même (ombre propre) et projette une zone sombre derrière lui (ombre portée). Une source étendue crée aussi une pénombre.', ar: 'الجسم غير الشفاف المضاء له جزء مظلم عليه (ظل ذاتي) ويلقي منطقة مظلمة خلفه (ظل محمول). والمنبع الممتد يحدث أيضاً شبه ظل.' } },
    { t: { fr: 'La chambre noire', ar: 'الغرفة المظلمة' }, b: { fr: 'Une boîte fermée percée d’un petit trou donne sur le fond une image renversée de l’objet. Taille de l’image = taille de l’objet × profondeur ÷ distance. Un trou plus grand rend l’image plus lumineuse mais floue.', ar: 'علبة مغلقة بها ثقب صغير تعطي في قعرها صورة مقلوبة للجسم. طول الصورة = طول الجسم × العمق ÷ المسافة. والثقب الأكبر يجعل الصورة أكثر إضاءة لكن غير واضحة.' } },
    { t: { fr: 'Les éclipses', ar: 'الكسوف والخسوف' }, b: { fr: 'Éclipse de Soleil : la Lune passe entre le Soleil et la Terre, son ombre touche la Terre. Éclipse de Lune : la Terre passe entre le Soleil et la Lune, la Lune entre dans l’ombre de la Terre.', ar: 'كسوف الشمس: يمر القمر بين الشمس والأرض فيصل ظله إلى الأرض. خسوف القمر: تمر الأرض بين الشمس والقمر فيدخل القمر في ظل الأرض.' } },
    { t: { fr: 'Viser et aligner', ar: 'التسديد والمحاذاة' }, b: { fr: 'Pour aligner des piquets ou viser une cible, on place l’œil, le guidon et la cible sur une même droite : c’est la propagation rectiligne.', ar: 'لمحاذاة أوتاد أو التسديد نحو هدف نضع العين والموجّه والهدف على نفس المستقيم: إنه الانتشار المستقيمي.' } },
  ],
  labs: [
    { tab: { fr: 'L’ombre portée', ar: 'الظل المحمول' }, spec: prop },
    { tab: { fr: 'La chambre noire', ar: 'الغرفة المظلمة' }, sim: 'camera',
      intro: { fr: 'Change la distance de la bougie, la profondeur de la boîte et le diamètre du trou.', ar: 'غيّر مسافة الشمعة وعمق العلبة وقطر الثقب.' },
      missions: [
        { id: 'grand', text: 'Obtiens une image plus grande que la bougie.', ar: 'احصل على صورة أكبر من الشمعة.' },
        { id: 'flou', text: 'Agrandis le trou : que devient l’image ?', ar: 'كبّر الثقب: ماذا تصير الصورة؟' },
      ], required: ['grand', 'flou'] },
  ],
  lexique: [
    { fr: 'ombre propre', ar: 'الظل الذاتي', def: { fr: 'Partie non éclairée de l’objet lui-même.' } },
    { fr: 'ombre portée', ar: 'الظل المحمول', def: { fr: 'Zone sombre derrière l’objet, sur un écran.' } },
    { fr: 'pénombre', ar: 'شبه الظل', def: { fr: 'Zone partiellement éclairée, due à une source étendue.' } },
    { fr: 'chambre noire', ar: 'الغرفة المظلمة', def: { fr: 'Boîte percée d’un trou qui donne une image renversée.' } },
    { fr: 'éclipse de Soleil', ar: 'كسوف الشمس', def: { fr: 'La Lune cache le Soleil.' } },
    { fr: 'éclipse de Lune', ar: 'خسوف القمر', def: { fr: 'La Lune entre dans l’ombre de la Terre.' } },
    { fr: 'image renversée', ar: 'صورة مقلوبة', def: { fr: 'Le haut de l’objet est en bas de l’image.' } },
  ],
  quiz: [fp(prop, prop.predict[0], 1), fp(prop, prop.predict[1], 2), fp(prop, prop.check[1], 1), fp(prop, prop.check[2], 2),
    { q: { fr: 'Dans une chambre noire, l’image d’une bougie est :', ar: 'في الغرفة المظلمة، صورة شمعة:' }, options: [{ fr: 'droite' }, { fr: 'renversée' }, { fr: 'toujours de la même taille que la bougie' }], ok: 1,
      why: { fr: 'Les rayons se croisent au trou en ligne droite : le haut de la bougie donne le bas de l’image.', ar: 'تتقاطع الأشعة عند الثقب في خط مستقيم: أعلى الشمعة يعطي أسفل الصورة.' } }],
  memo: {
    formula: 'image = objet × profondeur ÷ distance',
    points: [
      { fr: 'Ombre propre, ombre portée et pénombre s’expliquent par la propagation rectiligne.', ar: 'الظل الذاتي والظل المحمول وشبه الظل تُفسَّر بالانتشار المستقيمي.' },
      { fr: 'Chambre noire : image renversée ; petit trou, image nette ; grand trou, image floue.', ar: 'الغرفة المظلمة: صورة مقلوبة، ثقب صغير صورة واضحة، ثقب كبير صورة غير واضحة.' },
      { fr: 'Éclipse de Soleil : Soleil, Lune, Terre alignés ; éclipse de Lune : Soleil, Terre, Lune.', ar: 'كسوف الشمس: الشمس والقمر والأرض على استقامة، وخسوف القمر: الشمس والأرض والقمر.' },
    ],
  },
});

/* 13 · Les lentilles minces */
L.push({
  id: 'lentilles', n: 13, sym: 'Le', fam: 'lum', sem: 2,
  title: { fr: 'Les lentilles minces', ar: 'العدسات الرقيقة' },
  hook: {
    title: { fr: 'La goutte sur l’écran', ar: 'القطرة على الشاشة' },
    text: { fr: 'Une goutte d’eau tombe sur l’écran du téléphone. Sous la goutte, les pixels paraissent plus gros.', ar: 'تسقط قطرة ماء على شاشة الهاتف. تحت القطرة تبدو البكسلات أكبر.' },
    q: { fr: 'Que fait la goutte ?', ar: 'ماذا تفعل القطرة؟' },
    options: [
      { fr: 'Elle agit comme une petite loupe : une lentille convergente.', ar: 'تعمل كمكبرة صغيرة: عدسة مجمّعة.', ok: true },
      { fr: 'Elle abîme l’écran.', ar: 'تتلف الشاشة.' },
      { fr: 'Elle ajoute de la lumière.', ar: 'تضيف الضوء.' },
    ],
    reveal: { fr: 'La goutte est bombée, plus épaisse au centre qu’au bord : elle dévie les rayons comme une lentille convergente, et l’objet placé tout près paraît agrandi.', ar: 'القطرة محدّبة، أسمك في الوسط منها في الحافة: تحرف الأشعة مثل عدسة مجمّعة، فيبدو الجسم القريب جداً مكبراً.' },
  },
  cards: [
    { t: { fr: 'Convergente ou divergente', ar: 'مجمّعة أو مفرّقة' }, b: { fr: 'Lentille convergente : bords minces, centre épais ; elle rapproche les rayons. Lentille divergente : bords épais, centre mince ; elle les écarte.', ar: 'العدسة المجمّعة: حافتان رقيقتان ووسط سميك، تقرّب الأشعة. العدسة المفرّقة: حافتان سميكتان ووسط رقيق، تباعد الأشعة.' } },
    { t: { fr: 'Foyer et distance focale', ar: 'البؤرة والمسافة البؤرية' }, b: { fr: 'Des rayons parallèles à l’axe convergent au foyer F. La distance focale f est la distance entre le centre optique O et F.', ar: 'الأشعة الموازية للمحور تتجمع في البؤرة F. والمسافة البؤرية f هي المسافة بين المركز البصري O و F.' } },
    { t: { fr: 'La vergence', ar: 'القوة' }, b: { fr: 'C = 1 ÷ f, avec f en mètres et C en dioptries (δ). Plus la lentille est bombée, plus sa vergence est grande.', ar: 'C = 1 ÷ f، مع f بالمتر و C بالديوبتري (δ). كلما كانت العدسة أكثر تحدباً كانت قوتها أكبر.' } },
    { t: { fr: 'Loupe et correction de la vue', ar: 'المكبرة وتصحيح البصر' }, b: { fr: 'Loupe : objet entre la lentille et son foyer, image droite et agrandie. Œil myope : lentille divergente. Œil hypermétrope : lentille convergente.', ar: 'المكبرة: الجسم بين العدسة وبؤرتها، صورة مستقيمة ومكبرة. العين الحسيرة: عدسة مفرّقة. العين المديدة: عدسة مجمّعة.' } },
  ],
  labs: [
    { tab: { fr: 'Le banc d’optique', ar: 'المقعد البصري' }, spec: len },
    { tab: { fr: 'L’œil et ses lunettes', ar: 'العين ونظارتها' }, spec: oeil },
  ],
  lexique: [
    { fr: 'lentille convergente', ar: 'عدسة مجمّعة', def: { fr: 'Bords minces : rapproche les rayons.' } },
    { fr: 'lentille divergente', ar: 'عدسة مفرّقة', def: { fr: 'Bords épais : écarte les rayons.' } },
    { fr: 'foyer', ar: 'البؤرة', def: { fr: 'Point où convergent les rayons parallèles à l’axe.' } },
    { fr: 'distance focale', ar: 'المسافة البؤرية', def: { fr: 'Distance f entre le centre optique et le foyer.' } },
    { fr: 'vergence', ar: 'القوة', def: { fr: 'C = 1 ÷ f, en dioptries (δ).' } },
    { fr: 'centre optique', ar: 'المركز البصري', def: { fr: 'Centre O de la lentille.' } },
    { fr: 'myopie', ar: 'الحسر', def: { fr: 'L’image d’un objet lointain se forme avant la rétine.' } },
    { fr: 'hypermétropie', ar: 'المد', def: { fr: 'L’image se forme après la rétine.' } },
  ],
  quiz: [fp(len, len.predict[1], 1), fp(len, len.check[0], 2), fp(len, len.check[1], 1), fp(oeil, oeil.predict[0], 2), fp(oeil, oeil.check[2], 1)],
  memo: {
    formula: 'C = 1 ÷ f (f en m, C en δ)',
    points: [
      { fr: 'Convergente : bords minces. Divergente : bords épais.', ar: 'المجمّعة: حافتان رقيقتان. المفرّقة: حافتان سميكتان.' },
      { fr: 'Des rayons parallèles à l’axe convergent au foyer ; f = OF.', ar: 'الأشعة الموازية للمحور تتجمع في البؤرة، و f = OF.' },
      { fr: 'Loupe : objet entre la lentille et le foyer, image droite agrandie.', ar: 'المكبرة: الجسم بين العدسة والبؤرة، صورة مستقيمة مكبرة.' },
      { fr: 'Myopie : verre divergent. Hypermétropie : verre convergent.', ar: 'الحسر: عدسة مفرّقة. المد: عدسة مجمّعة.' },
    ],
  },
});

/* 14 · Le courant électrique alternatif sinusoïdal */
L.push({
  id: 'alternatif', n: 14, sym: 'Ac', fam: 'elec', sem: 2,
  title: { fr: 'Le courant électrique alternatif sinusoïdal', ar: 'التيار الكهربائي المتناوب الجيبي' },
  hook: {
    title: { fr: 'La prise et la pile', ar: 'المأخذ والعمود' },
    text: { fr: 'Sur la prise de la maison, on lit 220 V ~ 50 Hz. Sur une pile, on lit seulement 1,5 V.', ar: 'على مأخذ البيت نقرأ 220 V ~ 50 Hz. وعلى عمود نقرأ فقط 1,5 V.' },
    q: { fr: 'Que signifient le signe ~ et « 50 Hz » ?', ar: 'ماذا يعني الرمز ~ و«50 Hz»؟' },
    options: [
      { fr: 'Que la tension change de sens 50 fois par seconde environ : elle est alternative.', ar: 'أن التوتر يتغير منحاه حوالي 50 مرة في الثانية: إنه متناوب.' },
      { fr: 'Que la tension fait 50 allers-retours par seconde : elle est alternative, de fréquence 50 Hz.', ar: 'أن التوتر ينجز 50 دوراً في الثانية: إنه متناوب، تردده 50 Hz.', ok: true },
      { fr: 'Que la prise peut alimenter 50 appareils.', ar: 'أن المأخذ يمكنه تغذية 50 جهازاً.' },
    ],
    reveal: { fr: 'Le signe ~ veut dire alternatif. La tension du secteur fait 50 périodes par seconde : sa fréquence est 50 Hz, sa période 20 ms. Elle change donc de signe 100 fois par seconde. Une pile donne une tension continue.', ar: 'الرمز ~ يعني متناوب. توتر القطاع ينجز 50 دوراً في الثانية: تردده 50 Hz ودوره 20 ms. فهو يغير إشارته 100 مرة في الثانية. والعمود يعطي توتراً مستمراً.' },
  },
  cards: [
    { t: { fr: 'Tension continue ou alternative', ar: 'توتر مستمر أو متناوب' }, b: { fr: 'Une tension continue garde la même valeur et le même signe (pile). Une tension alternative change de signe régulièrement (secteur, alternateur).', ar: 'التوتر المستمر يحافظ على نفس القيمة ونفس الإشارة (العمود). والتوتر المتناوب يغير إشارته بانتظام (القطاع، المنوِّب).' } },
    { t: { fr: 'Période et fréquence', ar: 'الدور والتردد' }, b: { fr: 'La période T est la durée d’un motif qui se répète, en secondes. La fréquence f est le nombre de périodes par seconde, en hertz : f = 1 ÷ T.', ar: 'الدور T مدة الشكل الذي يتكرر، بالثانية. والتردد f عدد الأدوار في الثانية، بالهرتز: f = 1 ÷ T.' } },
    { t: { fr: 'Tension maximale et efficace', ar: 'التوتر الأقصى والفعال' }, b: { fr: 'L’oscilloscope donne Umax (divisions × sensibilité verticale). Le voltmètre en position ~ mesure la tension efficace : Ueff = Umax ÷ √2. Au Maroc, Ueff = 220 V, donc Umax ≈ 311 V.', ar: 'يعطي راسم التذبذب Umax (التدريجات × الحساسية الرأسية). والفولطمتر في وضع ~ يقيس التوتر الفعال: Ueff = Umax ÷ √2. في المغرب Ueff = 220 V، إذن Umax ≈ 311 V.' } },
    { t: { fr: 'L’alternateur', ar: 'المنوِّب' }, b: { fr: 'Un aimant qui tourne devant une bobine produit une tension alternative. Plus il tourne vite, plus la fréquence est grande.', ar: 'مغناطيس يدور أمام وشيعة ينتج توتراً متناوباً. كلما دار أسرع كان التردد أكبر.' } },
  ],
  labs: [
    { tab: { fr: 'L’alternateur', ar: 'المنوِّب' }, spec: ac },
    { tab: { fr: 'L’oscilloscope', ar: 'راسم التذبذب' }, spec: eff },
  ],
  lexique: [
    { fr: 'tension alternative', ar: 'توتر متناوب', def: { fr: 'Change de signe régulièrement.' } },
    { fr: 'tension continue', ar: 'توتر مستمر', def: { fr: 'Garde la même valeur : pile.' } },
    { fr: 'période', ar: 'الدور', def: { fr: 'Durée d’un motif qui se répète, T en s.' } },
    { fr: 'fréquence', ar: 'التردد', def: { fr: 'Nombre de périodes par seconde, f en Hz.' } },
    { fr: 'oscilloscope', ar: 'راسم التذبذب', def: { fr: 'Appareil qui trace la tension en fonction du temps.' } },
    { fr: 'tension maximale', ar: 'التوتر الأقصى', def: { fr: 'Valeur du sommet de la courbe, Umax.' } },
    { fr: 'tension efficace', ar: 'التوتر الفعال', def: { fr: 'Valeur lue au voltmètre ~ : Umax ÷ √2.' } },
    { fr: 'alternateur', ar: 'المنوِّب', def: { fr: 'Produit une tension alternative.' } },
  ],
  quiz: [fp(ac, ac.predict[1], 1), fp(ac, ac.check[0], 2), fp(ac, ac.check[1], 1), fp(eff, eff.predict[1], 2), fp(eff, eff.check[0], 1)],
  memo: {
    formula: 'f = 1 ÷ T · Ueff = Umax ÷ √2',
    points: [
      { fr: 'Tension alternative : change de signe ; continue : non (pile).', ar: 'التوتر المتناوب يغير إشارته، والمستمر لا (العمود).' },
      { fr: 'f = 1 ÷ T ; au Maroc, le secteur : 220 V, 50 Hz, T = 20 ms.', ar: 'f = 1 ÷ T، والقطاع في المغرب: 220 V و50 Hz و T = 20 ms.' },
      { fr: 'Umax = divisions × sensibilité ; Ueff = Umax ÷ √2 (voltmètre ~).', ar: 'Umax = التدريجات × الحساسية، و Ueff = Umax ÷ √2 (فولطمتر ~).' },
    ],
  },
});

/* 15 · L'installation électrique domestique */
L.push({
  id: 'installation', n: 15, sym: 'In', fam: 'elec', sem: 2,
  title: { fr: 'L’installation électrique domestique', ar: 'التركيب الكهربائي المنزلي' },
  hook: {
    title: { fr: 'Le tournevis testeur', ar: 'المفك الكاشف' },
    text: { fr: 'L’électricien pose la pointe de son tournevis testeur dans un trou de la prise : la petite lampe s’allume. Dans l’autre trou : rien.', ar: 'يضع الكهربائي رأس مفكه الكاشف في ثقب من المأخذ: يضيء المصباح الصغير. وفي الثقب الآخر: لا شيء.' },
    q: { fr: 'Pourquoi un seul des deux trous allume le testeur ?', ar: 'لماذا يضيء المفك الكاشف في ثقب واحد فقط؟' },
    options: [
      { fr: 'L’autre trou est en panne.', ar: 'الثقب الآخر معطل.' },
      { fr: 'Les deux fils sont différents : la phase est dangereuse, le neutre est presque à 0 V.', ar: 'السلكان مختلفان: الطور خطير، والمحايد تقريباً في 0 V.', ok: true },
      { fr: 'Le courant ne passe que dans un sens.', ar: 'لا يمر التيار إلا في منحى واحد.' },
    ],
    reveal: { fr: 'Une prise reçoit deux fils : la phase, à environ 220 V par rapport à la terre, et le neutre, presque à 0 V. Le testeur s’allume sur la phase car un petit courant traverse le testeur et ton corps vers le sol. C’est la phase qui électrocute.', ar: 'يصل إلى المأخذ سلكان: الطور، بحوالي 220 V بالنسبة للأرض، والمحايد، تقريباً في 0 V. يضيء المفك على الطور لأن تياراً ضعيفاً يمر عبر المفك وجسمك نحو الأرض. الطور هو الذي يصعق.' },
  },
  cards: [
    { t: { fr: 'Les fils de la maison', ar: 'أسلاك المنزل' }, b: { fr: 'Phase (marron, rouge ou noir) : environ 220 V, dangereuse. Neutre (bleu) : presque 0 V. Terre (vert et jaune) : reliée au sol, elle protège les personnes.', ar: 'الطور (بني أو أحمر أو أسود): حوالي 220 V، خطير. المحايد (أزرق): تقريباً 0 V. الأرض (أخضر وأصفر): متصلة بالتربة، تحمي الأشخاص.' } },
    { t: { fr: 'De la rue à la prise', ar: 'من الشارع إلى المأخذ' }, b: { fr: 'Le courant passe par le compteur (il mesure l’énergie consommée), le disjoncteur général, puis le tableau où chaque circuit a son disjoncteur ou son fusible. Les appareils sont branchés en dérivation : chacun reçoit 220 V.', ar: 'يمر التيار بالعداد (يقيس الطاقة المستهلكة) ثم القاطع العام، ثم اللوحة حيث لكل دارة قاطعها أو منصهرها. تُركّب الأجهزة على التوازي: يتلقى كل منها 220 V.' } },
    { t: { fr: 'Surintensité et court-circuit', ar: 'فرط الشدة والدارة القصيرة' }, b: { fr: 'En dérivation, les intensités s’ajoutent : I = P ÷ U pour chaque appareil. Trop d’appareils, ou un court-circuit entre phase et neutre, et les fils chauffent : le fusible fond ou le disjoncteur coupe.', ar: 'على التوازي تُجمع الشدات: I = P ÷ U لكل جهاز. أجهزة كثيرة، أو دارة قصيرة بين الطور والمحايد، فتسخن الأسلاك: ينصهر المنصهر أو يقطع القاطع.' } },
    { t: { fr: 'Contre l’électrocution', ar: 'ضد الصعق الكهربائي' }, b: { fr: 'La prise de terre relie les carcasses métalliques au sol, et le disjoncteur différentiel (30 mA) coupe dès qu’un courant fuit. Jamais d’appareil électrique avec les mains mouillées, et on coupe le disjoncteur avant toute réparation.', ar: 'يربط مأخذ الأرض الهياكل المعدنية بالتربة، ويقطع القاطع التفاضلي (30 mA) بمجرد تسرب التيار. لا جهاز كهربائي بأيدٍ مبللة، ونقطع القاطع قبل أي إصلاح.' } },
  ],
  labs: [
    { tab: { fr: 'Le tableau de la maison', ar: 'لوحة المنزل' }, sim: 'maison',
      intro: { fr: 'Allume des appareils, crée un défaut sur le four, débranche ou rebranche la terre, et cherche la phase avec le testeur.', ar: 'شغّل أجهزة، وأحدث عطباً في الفرن، وانزع سلك الأرض أو أعده، وابحث عن الطور بالمفك الكاشف.' },
      missions: [
        { id: 'phase', text: 'Trouve le trou de la phase avec le tournevis testeur.', ar: 'جد ثقب الطور بالمفك الكاشف.' },
        { id: 'surcharge', text: 'Branche assez d’appareils pour faire couper le disjoncteur de 16 A.', ar: 'شغّل ما يكفي من الأجهزة ليقطع القاطع 16 A.' },
        { id: 'danger', text: 'Four allumé et en défaut, débranche la terre : que devient la carcasse ?', ar: 'والفرن مشتغل ومعطوب، انزع سلك الأرض: ماذا يصبح الهيكل؟' },
        { id: 'terre', text: 'Rebranche la terre : que fait le disjoncteur différentiel ?', ar: 'أعد سلك الأرض: ماذا يفعل القاطع التفاضلي؟' },
      ], required: ['phase', 'surcharge', 'danger', 'terre'] },
    { tab: { fr: 'Contre quel danger ?', ar: 'ضد أي خطر؟' }, sim: 'sort',
      ask: { fr: 'Ce dispositif ou ce geste protège surtout contre la surintensité (incendie) ou contre l’électrocution ?', ar: 'هذا الجهاز أو السلوك يحمي أساساً من فرط الشدة (الحريق) أم من الصعق الكهربائي؟' },
      cats: [['i', 'surintensité'], ['e', 'électrocution']], hint: 'Indice : l’électrocution, c’est un courant qui traverse le corps.', hintAr: 'تلميح: الصعق الكهربائي هو مرور التيار عبر الجسم.',
      items: [['le fusible', 'المنصهر', 'i'], ['le disjoncteur différentiel 30 mA', 'القاطع التفاضلي 30 mA', 'e'], ['la prise de terre', 'مأخذ الأرض', 'e'], ['le disjoncteur divisionnaire 16 A', 'القاطع الفرعي 16 A', 'i'], ['ne pas brancher trop d’appareils sur une multiprise', 'عدم ربط أجهزة كثيرة بمأخذ متعدد', 'i'], ['ne pas toucher un appareil avec les mains mouillées', 'عدم لمس جهاز بأيدٍ مبللة', 'e']],
      missions: [{ id: 'tri', text: 'Classe correctement les six protections.', ar: 'صنّف أساليب الحماية الستة تصنيفاً صحيحاً.' }], required: ['tri'] },
  ],
  lexique: [
    { fr: 'phase', ar: 'الطور', def: { fr: 'Fil à environ 220 V : le fil dangereux.' } },
    { fr: 'neutre', ar: 'المحايد', def: { fr: 'Fil presque à 0 V, bleu.' } },
    { fr: 'prise de terre', ar: 'مأخذ الأرض', def: { fr: 'Relie les carcasses métalliques au sol.' } },
    { fr: 'compteur', ar: 'العداد', def: { fr: 'Mesure l’énergie électrique consommée.' } },
    { fr: 'disjoncteur', ar: 'القاطع', def: { fr: 'Coupe le courant en cas de surintensité.' } },
    { fr: 'fusible', ar: 'المنصهر', def: { fr: 'Fil qui fond quand l’intensité est trop grande.' } },
    { fr: 'disjoncteur différentiel', ar: 'القاطع التفاضلي', def: { fr: 'Coupe dès qu’un courant fuit (30 mA).' } },
    { fr: 'court-circuit', ar: 'الدارة القصيرة', def: { fr: 'Phase et neutre reliés sans appareil entre eux.' } },
  ],
  quiz: [
    { q: { fr: 'Le fil vert et jaune d’une installation est :', ar: 'السلك الأخضر والأصفر في التركيب هو:' }, options: [{ fr: 'la phase' }, { fr: 'le neutre' }, { fr: 'la terre' }], ok: 2,
      why: { fr: 'Vert et jaune : c’est toujours le fil de terre, relié au sol.', ar: 'الأخضر والأصفر: دائماً سلك الأرض، المتصل بالتربة.' } },
    { q: { fr: 'Les appareils de la maison sont branchés :', ar: 'أجهزة المنزل مركبة:' }, options: [{ fr: 'en série' }, { fr: 'en dérivation' }, { fr: 'un seul à la fois' }], ok: 1,
      why: { fr: 'En dérivation, chaque appareil reçoit 220 V et fonctionne même si un autre est éteint.', ar: 'على التوازي يتلقى كل جهاز 220 V ويشتغل حتى لو كان جهاز آخر مطفأ.' } },
    { q: { fr: 'Une bouilloire de 2 200 W sous 220 V est traversée par :', ar: 'غلاية قدرتها 2200 W تحت 220 V يمر فيها:' }, options: [{ fr: '0,1 A' }, { fr: '10 A' }, { fr: '484 kA' }], ok: 1,
      why: { fr: 'I = P ÷ U = 2 200 ÷ 220 = 10 A.', ar: 'I = P ÷ U = 2200 ÷ 220 = 10 A.' } },
    { q: { fr: 'Le disjoncteur différentiel protège surtout :', ar: 'القاطع التفاضلي يحمي أساساً:' }, options: [{ fr: 'les personnes contre l’électrocution' }, { fr: 'les fils contre la surchauffe' }, { fr: 'le compteur' }], ok: 0,
      why: { fr: 'Il compare le courant qui part et celui qui revient ; s’il manque 30 mA (une fuite, peut-être à travers une personne), il coupe.', ar: 'يقارن التيار الذاهب والعائد، وإذا نقص 30 mA (تسرب، ربما عبر شخص) يقطع.' } },
    { q: { fr: 'Avant de changer une prise, il faut :', ar: 'قبل تغيير مأخذ يجب:' }, options: [{ fr: 'éteindre la lampe de la pièce' }, { fr: 'couper le disjoncteur du circuit' }, { fr: 'mettre des gants en laine' }], ok: 1,
      why: { fr: 'Seul le disjoncteur coupe vraiment la phase du circuit ; on vérifie ensuite avec un testeur.', ar: 'القاطع وحده يقطع فعلاً طور الدارة، ثم نتحقق بالمفك الكاشف.' } },
  ],
  memo: {
    formula: 'I = P ÷ U · appareils en dérivation',
    points: [
      { fr: 'Phase (≈ 220 V, dangereuse), neutre (≈ 0 V, bleu), terre (vert et jaune).', ar: 'الطور (حوالي 220 V، خطير)، المحايد (حوالي 0 V، أزرق)، الأرض (أخضر وأصفر).' },
      { fr: 'Compteur → disjoncteur général → tableau (disjoncteurs, fusibles) → appareils en dérivation.', ar: 'العداد ← القاطع العام ← اللوحة (قواطع، منصهرات) ← الأجهزة على التوازي.' },
      { fr: 'Surintensité : fusible, disjoncteur. Électrocution : prise de terre, différentiel 30 mA.', ar: 'فرط الشدة: المنصهر، القاطع. الصعق: مأخذ الأرض، التفاضلي 30 mA.' },
    ],
  },
});

PC.lessons.push(...L);
})();
