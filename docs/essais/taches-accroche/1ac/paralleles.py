"""Accroches et défis, 1AC parallèles et angles."""
LECON = 'maths-1ac-paralleles'
T = {}
T[1] = dict(aria='Une avenue coupe deux rues parallèles ; à un carrefour l’angle fait 65°',
 svg='<path class="l" d="M20 70H340M20 160H340"/><path class="ladder" d="M120 20L240 210"/><text x="30" y="62">rue 1</text><text x="30" y="152">rue 2</text><text x="176" y="62">65°</text><text class="q" x="232" y="152">?</text><g class="scn-rev"><text class="m3" x="300" y="120" text-anchor="middle">65°</text></g>',
 tease='Même position, à l’autre carrefour : quel angle ?', teaseAr='في نفس الموضع، عند التقاطع الآخر: كم الزاوية؟',
 q='l’angle vaut…', opts=['115°', '65°', '25°'], rev='Les rues sont parallèles : les angles correspondants sont égaux, 65°.', revAr='الزاويتان المتماثلتان متساويتان.',
 voix=['زنقة كتقطع جوج زناقي متوازيين. فالكروازمة الأولى الزاوية خمسة وستين. والتانية فنفس البلاصة؟'], qui=['سلمى'])
T[2] = dict(aria='Deux étagères fixées à un montant, angles intérieurs de 73° et 107°',
 svg='<path class="l" d="M180 20V210"/><path class="ladder" d="M180 70L330 60M180 160L330 150"/><text x="200" y="90">107°</text><text x="200" y="145">73°</text><text class="q" x="300" y="110">// ?</text><g class="scn-rev"><text class="m1" x="80" y="100" text-anchor="middle">73 + 107</text><text class="m3" x="80" y="125" text-anchor="middle">= 180°</text></g>',
 tease='Les deux étagères sont-elles parallèles ?', teaseAr='هل الرفّان متوازيان؟',
 q='les étagères sont…', opts=['parallèles', 'pas parallèles', 'impossible à dire'], rev='Les angles intérieurs du même côté font 73 + 107 = 180° : les étagères sont parallèles.', revAr='مجموع الزاويتين الداخليتين 180°.',
 voix=['جوج رفوف، الزاوية الأولى تلاتة وسبعين، والتانية مية وسبعة، واش متوازيين؟'], qui=['إلياس'])
T[3] = dict(aria='Un toit en triangle avec deux angles de 50° et 65° à la base',
 svg='<path class="l" d="M50 180L310 180L190 50Z"/><rect class="l thin" x="70" y="180" width="220" height="40"/><text x="80" y="172">50°</text><text x="270" y="172">65°</text><text class="q" x="190" y="85" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="300" y="60" text-anchor="middle">180 − 50 − 65</text><text class="m3" x="300" y="85" text-anchor="middle">= 65°</text></g>',
 tease='Quel angle au sommet du toit ?', teaseAr='كم الزاوية في رأس السقف؟',
 q='l’angle au sommet vaut…', opts=['65°', '115°', '75°'], rev='Dans un triangle, les angles font 180° : 180 − 50 − 65 = 65°.', revAr='مجموع زوايا المثلث 180°.',
 voix=['سقف على شكل مثلث، زاويتين ديال القاعدة خمسين وخمسة وستين. شحال الزاوية الفوقانية؟'], qui=['سلمى'])
