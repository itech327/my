"""Accroches, 3AC chimie, pc-3ac-acides-bases."""
LECON = 'pc-3ac-acides-bases'
T = {}
T[1] = dict(aria='Lben, eau du robinet et eau de javel',
 svg='<rect class="l" x="40" y="70" width="70" height="100" rx="10"/><rect class="l" x="145" y="70" width="70" height="100" rx="10"/><rect class="l" x="250" y="70" width="70" height="100" rx="10"/><text x="75" y="200" text-anchor="middle">lben</text><text x="180" y="200" text-anchor="middle">robinet</text><text x="285" y="200" text-anchor="middle">javel</text><text class="q" x="180" y="45" text-anchor="middle">basique ?</text><g class="scn-rev"><text class="m1" x="75" y="125" text-anchor="middle">4,5</text><text class="m2" x="180" y="125" text-anchor="middle">7,5</text><text class="m3" x="285" y="125" text-anchor="middle">12</text></g>',
 tease='Lben, eau du robinet, javel : laquelle est vraiment basique ?', teaseAr='اللبن، ماء الصنبور، جافيل: أيها قاعدي فعلا؟',
 q='la plus basique est…', opts=['le lben', 'l’eau du robinet', 'la javel'], rev='Lben pH ≈ 4,5 (acide), robinet ≈ 7,5 (presque neutre), javel ≈ 12 : la plus basique, et corrosive.', revAr='كلما كبر pH فوق 7 كان المحلول أكثر قاعدية.',
 voix=['اللبن، والما ديال الروبيني، وجافيل. شكون فيهم قاعدي بصح؟'], qui=['سلمى'])
T[2] = dict(aria='Du vinaigre de pH 3 qu’on dilue avec beaucoup d’eau',
 svg='<rect class="l" x="60" y="80" width="70" height="100" rx="6"/><rect class="l" x="230" y="40" width="90" height="140" rx="6"/><path class="l thin" d="M140 130H220M210 123L222 130L210 137"/><text x="95" y="200" text-anchor="middle">pH 3</text><text class="q" x="275" y="120" text-anchor="middle">pH 9 ?</text><g class="scn-rev"><text class="m3" x="275" y="120" text-anchor="middle">&lt; 7</text></g>',
 tease='On dilue du vinaigre (pH 3) dans beaucoup d’eau. Peut-il atteindre pH 9 ?', teaseAr='نخفف الخل (<bdi dir="ltr">pH 3</bdi>) في كثير من الماء. هل يمكن أن يصل إلى <bdi dir="ltr">pH 9</bdi>؟',
 q='le pH…', opts=['peut atteindre 9', 'reste sous 7', 'reste à 3'], rev='En diluant, le pH monte vers 7 mais ne le dépasse jamais : un acide dilué reste acide.', revAr='بالتخفيف يقترب pH من 7 دون أن يتجاوزه.',
 voix=['إلا زدنا بزاف ديال الما للخل، واش يقدر يولي قاعدي ويوصل لتسعة؟'], qui=['إلياس'])
T[3] = dict(aria='Une bouteille de javel et un détartrant acide',
 svg='<rect class="l" x="60" y="60" width="70" height="120" rx="12"/><rect class="l" x="230" y="60" width="70" height="120" rx="12"/><text x="95" y="200" text-anchor="middle">javel</text><text x="265" y="200" text-anchor="middle">détartrant</text><text class="q" x="180" y="120" text-anchor="middle">+ ?</text><g class="scn-rev"><text class="m3" x="180" y="120" text-anchor="middle">gaz toxique</text></g>',
 tease='Javel + détartrant acide, pour nettoyer encore mieux : bonne idée ?', teaseAr='جافيل + مزيل الترسبات الحمضي لتنظيف أفضل: فكرة جيدة؟',
 q='mélanger les deux…', opts=['nettoie mieux', 'dégage un gaz toxique', 'ne change rien'], rev='Le mélange dégage du dichlore, un gaz toxique. On n’associe jamais javel et produit acide.', revAr='الخليط يطلق غازا سامّا: لا نخلطهما أبدا.',
 voix=['باش ننقيو مزيان، نخلطو جافيل مع منتوج حامض ديال الجير. واش فكرة مزيانة؟'], qui=['سلمى'])
