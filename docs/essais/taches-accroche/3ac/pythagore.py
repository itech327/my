"""Accroches et défis, 3AC Pythagore et trigonométrie."""
LECON = 'maths-3ac-pythagore'
T = {}
T[1] = dict(aria="Un écran de 80 centimètres de large et 60 de haut, sa diagonale inconnue",
 svg='<rect class="l" x="70" y="40" width="200" height="150" rx="6"/><path class="ladder" d="M70 190L270 40"/><text x="170" y="212" text-anchor="middle">80 cm</text><text x="30" y="118">60 cm</text><text class="q" x="180" y="105">?</text><g class="scn-rev"><text class="m1" x="315" y="80" text-anchor="middle">80² + 60²</text><text class="m2" x="315" y="105" text-anchor="middle">= 10 000</text><text class="m3" x="315" y="130" text-anchor="middle">= 100²</text></g>',
 tease="Les écrans se vendent à la diagonale. Celui-ci fait 80 sur 60 : quelle diagonale ?", teaseAr="الشاشات تُباع بقطرها. هذه 80 في 60: كم قطرها؟",
 q="la diagonale mesure…", opts=['140 cm', '100 cm', '70 cm'], rev="d² = 80² + 60² = 6400 + 3600 = 10 000, donc d = 100 cm.", revAr="بمبرهنة فيثاغورس: القطر 100 سنتمتر.",
 voix=["تلفازة عرضها تمانين وطولها ستين. شحال القطر ديالها؟"], qui=['سلمى'])
T[2] = dict(aria="Un triangle de côtés 5, 12 et 13",
 svg='<path class="l" d="M70 190H250L70 70Z"/><text x="160" y="212" text-anchor="middle">12</text><text x="45" y="135">5</text><text x="170" y="120">13</text><text class="q" x="85" y="182">90° ?</text><g class="scn-rev"><text class="m1" x="290" y="80" text-anchor="middle">5² + 12² = 169</text><text class="m2" x="290" y="105" text-anchor="middle">13² = 169</text><text class="m3" x="290" y="140" text-anchor="middle">rectangle</text></g>',
 tease="Les maçons tendent une corde avec des nœuds 5, 12, 13. Pourquoi ces nombres ?", teaseAr="البنّاؤون يشدّون حبلًا بعُقد 5 و12 و13. لماذا هذه الأعداد؟",
 q="ce triangle est…", opts=['rectangle', 'pas rectangle', 'impossible à dire'], rev="5² + 12² = 25 + 144 = 169 = 13² : d’après la réciproque de Pythagore, il est rectangle.", revAr="المبرهنة العكسية لفيثاغورس: المثلث قائم.",
 voix=["البنّاي كيجبد حبل فيه عقد: خمسة، تناش، تلطاش. علاش هاد الأرقام بالضبط؟"], qui=['إلياس'])
T[3] = dict(aria="Une rampe qui monte de 1 mètre sur 4 mètres de long au sol",
 svg='<path class="l" d="M40 190H320"/><path class="ladder" d="M60 190L300 130"/><path class="l thin" d="M300 190V130"/><text x="180" y="212" text-anchor="middle">4 m</text><text x="308" y="165">1 m</text><path class="l thin" d="M100 190A40 40 0 0 0 99 180"/><text class="q" x="110" y="180">α ?</text><g class="scn-rev"><text class="m1" x="160" y="70" text-anchor="middle">tan α = 1 / 4</text><text class="m3" x="160" y="100" text-anchor="middle">α ≈ 14°</text></g>',
 tease="Une rampe pour fauteuil roulant ne doit pas être trop raide. Quel angle fait celle-ci ?", teaseAr="منحدر للكرسي المتحرك يجب ألا يكون شديدًا. ما زاويته؟",
 q="l’angle avec le sol est…", opts=['environ 14°', 'environ 25°', 'environ 45°'], rev="Côté opposé 1 m, côté adjacent 4 m : tan α = 0,25, donc α ≈ 14°.", revAr="الظل يساوي المقابل على المجاور.",
 voix=["منحدر كيطلع ميترو واحد فربعة ديال الميترو. شحال الزاوية ديالو مع الأرض؟"], qui=['سلمى'])
