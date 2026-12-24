"""Accroches et défis, 1AC calcul littéral."""
LECON = 'maths-1ac-litteral'
T = {}
T[1] = dict(aria='Le tarif d’un cybercafé : 3 DH à l’entrée plus 2 DH par heure',
 svg='<rect class="l" x="90" y="40" width="180" height="80" rx="10"/><text x="180" y="75" text-anchor="middle">prix = 3 + 2 × n</text><text x="180" y="102" text-anchor="middle">n = 5 heures</text><text class="q" x="180" y="160" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="180" y="160" text-anchor="middle">3 + 2 × 5 = 3 + 10</text><text class="m3" x="180" y="190" text-anchor="middle">= 13 DH</text></g>',
 tease='Cinq heures au cybercafé. Combien ?', teaseAr='خمس ساعات في السيبير. كم الثمن؟',
 q='tu paies…', opts=['25 DH', '13 DH', '10 DH'], rev='On remplace n par 5, et la multiplication passe avant : 3 + 2 × 5 = 3 + 10 = 13 DH.', revAr='الضرب قبل الجمع.',
 voix=['السيبير: تلاتة دراهم فاللول وجوج دراهم فالساعة. خمسة ديال السوايع بشحال؟'], qui=['إلياس'])
T[2] = dict(aria='Un rectangle de 7 sur 102, coupé en 7 sur 100 et 7 sur 2',
 svg='<rect class="c1" x="40" y="70" width="250" height="80" opacity=".55"/><rect class="c2" x="290" y="70" width="30" height="80" opacity=".7"/><text x="165" y="60" text-anchor="middle">100</text><text x="305" y="60" text-anchor="middle">2</text><text x="28" y="115" text-anchor="end">7</text><text class="q" x="180" y="195" text-anchor="middle">7 × 102 = ?</text><g class="scn-rev"><text class="m1" x="165" y="115" text-anchor="middle">700</text><text class="m2" x="305" y="115" text-anchor="middle">14</text><text class="m3" x="180" y="220" text-anchor="middle">714</text></g>',
 tease='7 × 102 de tête, en cinq secondes. Possible ?', teaseAr='7 × 102 ذهنيًا في خمس ثوانٍ. ممكن؟',
 q='7 × 102 =', opts=['709', '7 102', '714'], rev='7 × 102 = 7 × 100 + 7 × 2 = 700 + 14 = 714 : c’est la distributivité.', revAr='نوزّع الضرب على الجمع.',
 voix=['سبعة فمية وجوج، حسبها فراسك فخمس ثواني.'], qui=['سلمى'])
T[3] = dict(aria='Cinq paquets de cartes d’un côté, trois de l’autre, chacun contient x cartes',
 svg='<rect class="c1" x="30" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c1" x="68" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c1" x="106" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c1" x="144" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c1" x="182" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c2" x="230" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c2" x="268" y="70" width="30" height="44" rx="4" opacity=".7"/><rect class="c2" x="306" y="70" width="30" height="44" rx="4" opacity=".7"/><text x="105" y="140" text-anchor="middle">5 paquets</text><text x="268" y="140" text-anchor="middle">3 paquets</text><text class="q" x="180" y="180" text-anchor="middle">ensemble ?</text><g class="scn-rev"><text class="m1" x="180" y="205" text-anchor="middle">5x + 3x = 8x</text></g>',
 tease='Chaque paquet contient le même nombre x de cartes. Combien en tout ?', teaseAr='كل علبة فيها نفس العدد x. كم المجموع؟',
 q='ensemble, ils ont…', opts=['8 + x', '15x', '8x'], rev='5x + 3x, c’est 5 paquets plus 3 paquets : 8 paquets, donc 8x cartes.', revAr='نجمع العلب: 5 + 3 = 8.',
 voix=['علي عندو خمسة باكيات ديال الكارطات، وعمر عندو تلاتة، كل باكية فيها نفس العدد. شحال عندهم بجوج؟'], qui=['إلياس'])
