"""Accroches et défis, 1AC quadrilatères."""
LECON = 'maths-1ac-quadrilateres'
T = {}
T[1] = dict(aria='Un portail tordu en parallélogramme, avec un angle de 70°',
 svg='<path class="l" d="M80 180L130 50H300L250 180Z"/><path class="l thin" d="M110 180L160 50M140 180L190 50M170 180L220 50M200 180L250 50M230 180L280 50"/><text x="90" y="170">70°</text><text class="q" x="255" y="170">?</text><g class="scn-rev"><text class="m1" x="320" y="110" text-anchor="middle">180 − 70</text><text class="m3" x="320" y="135" text-anchor="middle">= 110°</text></g>',
 tease='Le portail s’est penché. L’angle d’à côté mesure combien ?', teaseAr='مال الباب. كم الزاوية المجاورة؟',
 q='l’angle voisin vaut…', opts=['70°', '110°', '90°'], rev='Dans un parallélogramme, deux angles consécutifs font 180° : 180 − 70 = 110°.', revAr='زاويتان متتاليتان مجموعهما 180°.',
 voix=['باب ديال الحديد تعوج ولا متوازي أضلاع. زاوية وحدة سبعين، اللي حداها شحال؟'], qui=['سلمى'])
T[2] = dict(aria='Un rectangle avec une diagonale de 10 cm',
 svg='<rect class="l" x="70" y="50" width="220" height="130"/><path class="ladder" d="M70 50L290 180"/><path class="l thin" d="M290 50L70 180"/><text x="120" y="96">10 cm</text><text class="q" x="240" y="100">?</text><g class="scn-rev"><text class="m3" x="180" y="210" text-anchor="middle">même longueur : 10 cm</text></g>',
 tease='Une diagonale mesure 10 cm. Et l’autre ?', teaseAr='قطر طوله 10 سم. والقطر الآخر؟',
 q='l’autre diagonale mesure…', opts=['5 cm', '10 cm', 'on ne peut pas savoir'], rev='Les diagonales d’un rectangle ont la même longueur : 10 cm.', revAr='قطرا المستطيل متقايسان.',
 voix=['مستطيل، القطر ديالو عشرة سونتيم. والقطر الآخر شحال؟'], qui=['إلياس'])
T[3] = dict(aria='Un carreau de zellige en losange : diagonales de 12 cm et 8 cm',
 svg='<path class="c1" d="M180 30L300 115L180 200L60 115Z" opacity=".55"/><path class="l thin" d="M60 115H300M180 30V200"/><text x="240" y="108">12 cm</text><text x="186" y="170">8 cm</text><text class="q" x="320" y="60">?</text><g class="scn-rev"><text class="m1" x="70" y="45" text-anchor="middle">12 × 8 ÷ 2</text><text class="m3" x="70" y="70" text-anchor="middle">= 48 cm²</text></g>',
 tease='Quelle surface couvre ce carreau ?', teaseAr='ما المساحة التي تغطيها هذه الزليجة؟',
 q='l’aire est…', opts=['96 cm²', '40 cm²', '48 cm²'], rev='Aire du losange : D × d ÷ 2 = 12 × 8 ÷ 2 = 48 cm².', revAr='مساحة المعين: جداء القطرين على 2.',
 voix=['زليجة على شكل معين، القطرين اتناش وتمنية سونتيم، شحال المساحة؟'], qui=['سلمى'])
