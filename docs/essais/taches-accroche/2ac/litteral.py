"""Accroches et défis, 2AC calcul littéral."""
LECON = 'maths-2ac-litteral'
T = {}
T[1] = dict(
 aria="Un rectangle dont les côtés mesurent x plus 2 et x plus 3",
 svg='<rect x="80" y="40" width="200" height="150" class="l"/><text x="180" y="28" text-anchor="middle">x + 3</text><text x="42" y="120" text-anchor="middle">x + 2</text><text class="q" x="180" y="125" text-anchor="middle">?</text><g class="scn-rev"><g class="m1"><rect x="80" y="40" width="110" height="90" class="c2"/><text x="135" y="90" text-anchor="middle">x²</text></g><g class="m2"><rect x="190" y="40" width="90" height="90" class="c1"/><text x="235" y="90" text-anchor="middle">3x</text><rect x="80" y="130" width="110" height="60" class="c1"/><text x="135" y="165" text-anchor="middle">2x</text></g><g class="m3"><rect x="190" y="130" width="90" height="60" class="c3"/><text x="235" y="165" text-anchor="middle">6</text><text x="180" y="218" text-anchor="middle">x² + 5x + 6</text></g></g>',
 tease="Ce rectangle cache quatre morceaux. Les vois-tu tous ?",
 teaseAr="هذا المستطيل يخفي أربعة أجزاء. هل تراها كلها؟",
 q="son aire (x + 2)(x + 3) est égale à…", opts=['x² + 6', '5x + 6', 'x² + 5x + 6'],
 rev="Chaque terme multiplie chaque terme : x² + 3x + 2x + 6 = x² + 5x + 6.",
 revAr="كل حد يُضرب في كل حد.",
 voix=["هاد المستطيل مخبي شي حاجة. واش تقدر تلقا المساحة ديالو كاملة؟"], qui=['سلمى'])

T[2] = dict(
 aria="L'expression neuf moins, entre parenthèses, x moins quatre",
 svg='<rect x="70" y="60" width="220" height="70" rx="12" class="c2"/><text x="180" y="103" text-anchor="middle" style="font-size:28px">9 − (x − 4)</text><text class="q" x="180" y="180" text-anchor="middle">= ?</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">9 − x + 4 = 13 − x</text><text class="m2" x="180" y="200" text-anchor="middle">avec x = 1 : 9 − (−3) = 12</text></g>',
 tease="Un seul signe devant la parenthèse change tout.",
 teaseAr="إشارة واحدة أمام القوس تغيّر كل شيء.",
 q="9 − (x − 4) est égal à…", opts=['13 − x', '5 − x', '13 + x'],
 rev="Le signe moins change les deux signes : 9 − x + 4 = 13 − x. Vérifie avec x = 1 : on trouve 12.",
 revAr="الإشارة ناقص تغيّر إشارتي الحدين معًا.",
 voix=["عندك تسعود، وحيدتي منها إكس ناقص ربعة. شحال بقا ليك؟ رد البال من الإشارة!"], qui=['إلياس'])

T[3] = dict(
 aria="Le calcul trente-sept fois quatre-vingt-dix-huit plus trente-sept fois deux",
 svg='<rect x="30" y="60" width="300" height="70" rx="12" class="c1"/><text x="180" y="103" text-anchor="middle" style="font-size:25px">37 × 98 + 37 × 2</text><text class="q" x="180" y="180" text-anchor="middle">= ?</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">37 × (98 + 2)</text><text class="m2" x="180" y="200" text-anchor="middle">37 × 100 = 3700</text></g>',
 tease="Sans calculatrice, en trois secondes. C’est possible.",
 teaseAr="بلا آلة حاسبة، وفي ثلاث ثوانٍ. هذا ممكن.",
 q="le résultat est…", opts=['3626', '3700', '7400'],
 rev="37 est un facteur commun : 37 × (98 + 2) = 37 × 100 = 3700.",
 revAr="نُخرج العامل المشترك 37.",
 voix=["سبعة وتلاتين فتمنية وتسعين، زائد سبعة وتلاتين فجوج. بلا آلة حاسبة، فتلاتة ديال الثواني!"], qui=['سلمى'])
