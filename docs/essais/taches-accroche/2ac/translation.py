"""Accroches et défis, 2AC vecteurs et translation."""
LECON = 'maths-2ac-translation'
T = {}
T[1] = dict(
 aria="Un triangle pointu glisse vers la droite ; on compare le trajet de sa pointe et de son arrière",
 svg='<path class="c2" d="M30 60L30 150L130 105Z"/><path class="l" d="M200 60L200 150L300 105Z"/><text x="30" y="175">arrière</text><text x="130" y="95">pointe</text><text class="q" x="165" y="45" text-anchor="middle">?</text><g class="scn-rev"><path class="l thin" d="M30 60H200M30 150H200M130 105H300"/><text class="m1" x="180" y="200" text-anchor="middle">chaque point : le même vecteur</text><text class="m2" x="180" y="224" text-anchor="middle">même distance pour tous</text></g>',
 tease="Tout le triangle glisse. La pointe, devant, fait-elle plus de chemin que l’arrière ?",
 teaseAr="المثلث كله ينزلق. هل يقطع الرأس مسافة أطول من الخلف؟",
 q="le plus long trajet…", opts=['la pointe', 'l’arrière', 'tous pareil'],
 rev="Une translation déplace chaque point du même vecteur : même direction, même sens, même longueur.",
 revAr="الإزاحة تنقل كل النقط بالمتجهة نفسها.",
 voix=["المثلث كيزلق كامل. واش الراس كيقطع طريق طول من اللور؟ شوف مزيان!"], qui=['سلمى'])

arrow = lambda x1, x2, y: f'<path class="ladder" d="M{x1} {y}H{x2}"/><path class="l" d="M{x2 - 16 if x2 > x1 else x2 + 16} {y - 12}L{x2} {y}L{x2 - 16 if x2 > x1 else x2 + 16} {y + 12}"/>'
T[2] = dict(
 aria="Deux flèches de même longueur et de même direction mais de sens contraires",
 svg=arrow(70, 270, 70) + arrow(270, 70, 140) + '<text x="50" y="76">u</text><text x="295" y="146">v</text><text class="q" x="180" y="112" text-anchor="middle">u = v ?</text><g class="scn-rev"><text class="m1" x="180" y="190" text-anchor="middle">même direction, même longueur</text><text class="m2" x="180" y="218" text-anchor="middle">sens contraires : u ≠ v</text></g>',
 tease="Même longueur, même direction. Ces deux vecteurs sont-ils égaux ?",
 teaseAr="الطول نفسه والاتجاه نفسه. هل المتجهتان متساويتان؟",
 q="les vecteurs sont-ils égaux ?", opts=['oui', 'non', 'ça dépend'],
 rev="Il manque le sens. Deux vecteurs égaux ont la même direction, le même sens et la même longueur.",
 revAr="لا بد من المنحى أيضًا.",
 voix=["نفس الطول ونفس الاتجاه، ولكن واحد غادي والآخر جاي. واش بحال بحال؟"], qui=['إلياس'])

T[3] = dict(
 aria="Trois kilomètres vers l’est puis quatre kilomètres vers le nord",
 svg='<path class="ladder" d="M110 180H230V30"/><circle cx="110" cy="180" r="8" class="c2"/><circle cx="230" cy="30" r="8" class="c1"/><text x="170" y="208" text-anchor="middle">3 km est</text><text x="244" y="110">4 km nord</text><text x="42" y="185">départ</text><text class="q" x="140" y="100">?</text><g class="scn-rev"><path class="l thin" d="M110 180L230 30"/><text class="m1" x="80" y="55" text-anchor="middle">3² + 4²</text><text class="m2" x="80" y="80" text-anchor="middle">= 5²</text><text class="m3" x="120" y="115" text-anchor="middle">5 km</text></g>',
 tease="Tu marches 3 km, tu tournes, puis 4 km. À quelle distance es-tu du départ ?",
 teaseAr="تمشي 3 كيلومترات ثم تنعطف وتمشي 4. كم تبعد عن نقطة الانطلاق؟",
 q="tu es à…", opts=['5 km', '7 km', '1 km'],
 rev="Les deux déplacements s’ajoutent comme des vecteurs : la somme va droit du départ à l’arrivée, soit 5 km.",
 revAr="مجموع المتجهتين يربط الانطلاق بالوصول مباشرة.",
 voix=["مشيتي تلاتة كيلومتر للشرق، ومن بعد ربعة للشمال. شحال بعدتي على البلاصة اللي بديتي منها؟"], qui=['سلمى'])
