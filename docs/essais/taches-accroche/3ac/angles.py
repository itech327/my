"""Accroches et défis, 3AC angles inscrits."""
LECON = 'maths-3ac-angles'
T = {}
T[1] = dict(aria="Un cercle, un angle au centre de 100 degrés et un angle inscrit qui intercepte le même arc",
 svg='<circle class="l" cx="180" cy="115" r="85"/><path class="l" d="M110 163L180 115L250 163"/><path class="ladder" d="M110 163L180 30L250 163"/><text x="180" y="140" text-anchor="middle">100°</text><text class="q" x="180" y="22" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="310" y="90" text-anchor="middle">100° ÷ 2</text><text class="m3" x="310" y="115" text-anchor="middle">= 50°</text></g>',
 tease="Même arc vu du centre et vu du bord du cercle : le même angle ?", teaseAr="نفس القوس من المركز ومن حافة الدائرة: هل نفس الزاوية؟",
 q="l’angle inscrit mesure…", opts=['100°', '50°', '200°'], rev="Un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc : 50°.", revAr="الزاوية المحيطية نصف الزاوية المركزية.",
 voix=["من المركز الزاوية مية درجة. ومن الحافة ديال الدائرة، شحال كتشوف؟"], qui=['سلمى'])
T[2] = dict(aria="Deux spectateurs sur un même cercle regardent les mêmes poteaux de but",
 svg='<circle class="l" cx="180" cy="120" r="90"/><path class="l" d="M120 187H240"/><path class="ladder" d="M120 187L120 50L240 187"/><path class="l" d="M120 187L260 70L240 187"/><text x="108" y="44">A</text><text x="264" y="66">B</text><text class="q" x="180" y="226" text-anchor="middle">même angle ?</text><g class="scn-rev"><text class="m3" x="180" y="120" text-anchor="middle">le même</text></g>',
 tease="Deux supporters, deux places sur le même cercle. Lequel voit le but plus large ?", teaseAr="مشجعان في مكانين على نفس الدائرة. أيّهما يرى المرمى أوسع؟",
 q="B voit le but sous un angle…", opts=['plus grand', 'le même', 'plus petit'], rev="Deux angles inscrits qui interceptent le même arc sont égaux : A et B voient le but sous le même angle.", revAr="زاويتان محيطيتان تحصران نفس القوس متقايستان.",
 voix=["جوج مشجعين فجوج بلايص على نفس الدائرة. شكون فيهم كيشوف الكاج كبر؟"], qui=['إلياس'])
T[3] = dict(aria="Un hexagone régulier de zellige inscrit dans un cercle",
 svg='<circle class="l thin" cx="180" cy="115" r="85"/><path class="ladder" d="M265 115L222.5 188.6L137.5 188.6L95 115L137.5 41.4L222.5 41.4Z"/><path class="l" d="M180 115L265 115M180 115L222.5 188.6"/><text class="q" x="214" y="140">?</text><g class="scn-rev"><text class="m1" x="310" y="60" text-anchor="middle">360° ÷ 6</text><text class="m3" x="310" y="85" text-anchor="middle">= 60°</text></g>',
 tease="Le maître zelligeur trace un hexagone parfait au compas. Quel angle au centre entre deux sommets ?", teaseAr="المعلم يرسم سداسيًا منتظمًا بالبركار. ما الزاوية المركزية بين رأسين؟",
 q="l’angle au centre mesure…", opts=['60°', '120°', '45°'], rev="Les 6 angles au centre se partagent le tour : 360° ÷ 6 = 60°.", revAr="الدورة الكاملة مقسومة على عدد الأضلاع.",
 voix=["المعلم ديال الزليج كيرسم سداسي منتظم. شحال الزاوية فالمركز بين جوج روس؟"], qui=['سلمى'])
