"""Accroches et défis, 1AC cercle."""
LECON = 'maths-1ac-cercle'
T = {}
T[1] = dict(aria='Un plateau rond de 35 cm de rayon et une boîte carrée de 60 cm de côté',
 svg='<path class="l" d="M120 55H240V175H120Z"/><circle class="ladder" cx="180" cy="115" r="70" fill="none"/><path class="l thin" d="M180 115H250"/><text x="215" y="108" text-anchor="middle">35 cm</text><text x="180" y="200" text-anchor="middle">boîte : 60 cm</text><text class="q" x="300" y="70">?</text><g class="scn-rev"><text class="m1" x="60" y="60" text-anchor="middle">D = 2 × 35</text><text class="m2" x="60" y="85" text-anchor="middle">= 70 cm</text><text class="m3" x="300" y="120" text-anchor="middle">70 &gt; 60</text></g>',
 tease='Le plateau de thé tient-il à plat dans la boîte ?', teaseAr='هل تدخل صينية الشاي مسطحة في العلبة؟',
 q='le plateau…', opts=['entre juste', 'n’entre pas', 'entre large'], rev='Le diamètre vaut 2 × 35 = 70 cm, plus que les 60 cm de la boîte : il n’entre pas à plat.', revAr='القطر ضعف الشعاع: 70 سم أكبر من 60 سم.',
 voix=['صينية ديال أتاي، الشعاع ديالها خمسة وتلاتين سونتيم. واش تدخل فكارطونة ديال ستين سونتيم؟'], qui=['سلمى'])
T[2] = dict(aria='Une roue de vélo de 60 cm de diamètre qui fait un tour sur le sol',
 svg='<path class="l" d="M20 190H340"/><circle class="l" cx="90" cy="130" r="60" fill="none"/><path class="l thin" d="M90 70V190M30 130H150M48 88L132 172M48 172L132 88"/><path class="ladder" d="M90 200H278"/><text x="90" y="62" text-anchor="middle">60 cm</text><text class="q" x="290" y="170">?</text><g class="scn-rev"><text class="m1" x="250" y="60" text-anchor="middle">P = π × D</text><text class="m2" x="250" y="85" text-anchor="middle">≈ 3,14 × 60</text><text class="m3" x="250" y="110" text-anchor="middle">≈ 1,88 m</text></g>',
 tease='Un tour de roue, et le vélo avance de combien ?', teaseAr='دورة واحدة للعجلة، كم يتقدم الدراج؟',
 q='en un tour, le vélo avance de…', opts=['60 cm', '1,20 m', '1,88 m'], rev='En un tour, la roue déroule son périmètre : π × D ≈ 3,14 × 60 ≈ 188 cm, soit environ 1,88 m.', revAr='في دورة تقطع العجلة محيطها.',
 voix=['رويضة ديال البشكليط، القطر ديالها ستين سونتيم. دورة وحدة، شحال كتمشي؟'], qui=['إلياس'])
T[3] = dict(aria='Une grande pizza de 30 cm de diamètre face à deux petites de 20 cm',
 svg='<circle class="c1" cx="100" cy="115" r="75" opacity=".55"/><circle class="c2" cx="250" cy="80" r="50" opacity=".55"/><circle class="c2" cx="250" cy="170" r="50" opacity=".55"/><text x="100" y="120" text-anchor="middle">30 cm</text><text x="250" y="85" text-anchor="middle">20 cm</text><text x="250" y="175" text-anchor="middle">20 cm</text><text class="q" x="175" y="125" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="100" y="210" text-anchor="middle">≈ 706 cm²</text><text class="m2" x="300" y="210" text-anchor="middle">≈ 628 cm²</text></g>',
 tease='Même prix : une grande pizza, ou deux petites ?', teaseAr='نفس الثمن: بيتزا كبيرة أم اثنتان صغيرتان؟',
 q='il y a plus à manger dans…', opts=['les deux petites', 'la grande', 'c’est pareil'], rev='Grande : 3,14 × 15 × 15 ≈ 706 cm². Deux petites : 2 × 3,14 × 10 × 10 ≈ 628 cm². La grande gagne.', revAr='المساحة تكبر مع مربع الشعاع.',
 voix=['بيتزا كبيرة ديال تلاتين سونتيم، ولا جوج صغار ديال عشرين؟ نفس الثمن، شنو تختار؟'], qui=['سلمى'])
