"""Accroches et défis, 3AC Thalès."""
LECON = 'maths-3ac-thales'
T = {}
T[1] = dict(aria="Un bâton d'un mètre et son ombre de 0,8 mètre, un arbre et son ombre de 8 mètres",
 svg='<path class="l" d="M20 190H340"/><path class="ladder" d="M70 190V140"/><path class="l thin" d="M70 140L110 190"/><text x="40" y="170">1 m</text><text x="90" y="210" text-anchor="middle">0,8 m</text><path class="l" d="M230 190V40"/><circle class="c2" cx="230" cy="40" r="26" opacity=".5"/><path class="l thin" d="M230 40L330 190"/><text x="280" y="210" text-anchor="middle">8 m</text><text class="q" x="190" y="120">?</text><g class="scn-rev"><text class="m1" x="150" y="60" text-anchor="middle">h / 1 = 8 / 0,8</text><text class="m3" x="150" y="85" text-anchor="middle">h = 10 m</text></g>',
 tease="Sans grimper : la hauteur d’un arbre se lit dans son ombre.", teaseAr="دون تسلق: طول الشجرة يُقرأ في ظلها.",
 q="l’arbre mesure…", opts=['10 m', '6,4 m', '8,8 m'], rev="Les rayons du soleil sont parallèles : h / 1 = 8 / 0,8, donc h = 10 m.", revAr="أشعة الشمس متوازية: نفس النسبة.",
 voix=["عصا ديال ميترو، الظل ديالها تمانين سونتيم. الشجرة الظل ديالها تمنية ميترو، شحال طولها؟"], qui=['سلمى'])
T[2] = dict(aria="Un triangle et une droite qui coupe deux côtés : AM sur AB égale 3 sur 5, AN sur AC égale 4 sur 7",
 svg='<path class="l" d="M60 200L180 30L320 200Z"/><path class="ladder" d="M108 132L260 128"/><text x="160" y="25">A</text><text x="40" y="214">B</text><text x="322" y="214">C</text><text x="88" y="130">M</text><text x="266" y="126">N</text><text class="q" x="180" y="160" text-anchor="middle">(MN) // (BC) ?</text><g class="scn-rev"><text class="m1" x="70" y="60" text-anchor="middle">3/5 = 0,6</text><text class="m2" x="300" y="60" text-anchor="middle">4/7 ≈ 0,57</text><text class="m3" x="180" y="190" text-anchor="middle">pas parallèles</text></g>',
 tease="À l’œil, la barre semble parallèle à la base. Les nombres sont-ils d’accord ?", teaseAr="بالعين يبدو العارض موازيًا للقاعدة. هل توافق الأعداد؟",
 q="les droites sont…", opts=['parallèles', 'pas parallèles', 'impossible à dire'], rev="AM/AB = 0,6 et AN/AC ≈ 0,57 : les rapports sont différents, donc (MN) n’est pas parallèle à (BC).", revAr="النسبتان مختلفتان، فالمستقيمان غير متوازيين.",
 voix=["بالعين كيبانو متوازيين. ولكن الحساب كيقول حاجة أخرى؟"], qui=['إلياس'])
T[3] = dict(aria="Mesurer la largeur d'un oued sans le traverser, avec deux triangles en papillon",
 svg='<path class="c2" d="M20 46H340V84H20Z" opacity=".25"/><path class="ladder" d="M140 40H200"/><path class="l" d="M140 40L205 190M200 40L115 190"/><path class="l" d="M115 190H205"/><text x="170" y="32" text-anchor="middle">AB = ?</text><text x="160" y="212" text-anchor="middle">CD = 9 m</text><text x="174" y="104">O</text><text x="138" y="76">4</text><text x="196" y="150">6</text><text class="q" x="330" y="72" text-anchor="end">oued</text><g class="scn-rev"><text class="m1" x="290" y="130" text-anchor="middle">AB / 9 = 4 / 6</text><text class="m3" x="290" y="155" text-anchor="middle">AB = 6 m</text></g>',
 tease="On ne peut pas traverser l’oued. Comment connaître sa largeur ?", teaseAr="لا يمكن عبور الوادي. كيف نعرف عرضه؟",
 q="la largeur AB est…", opts=['6 m', '13,5 m', '9 m'], rev="(AB) // (CD) : configuration papillon, AB / CD = OA / OC = 4 / 6, donc AB = 9 × 4 / 6 = 6 m.", revAr="شكل الفراشة: نفس النسب على المستقيمين.",
 voix=["الواد عريض وما تقدرش تقطعو. كيفاش تعرف العرض ديالو؟"], qui=['سلمى'])
