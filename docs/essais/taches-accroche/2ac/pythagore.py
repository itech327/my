"""Accroches et défis, 2AC Pythagore et cosinus."""
LECON = 'maths-2ac-pythagore'
T = {}
T[1] = dict(
 aria="Un terrain : longer deux côtés de 30 et 40 mètres, ou couper en diagonale",
 svg='<path class="l" d="M70 40V170H250"/><path class="l thin" d="M70 156h14v14"/><path class="ladder" d="M70 40L250 170"/><text x="30" y="108">30 m</text><text x="160" y="196" text-anchor="middle">40 m</text><text class="q" x="190" y="95">?</text><g class="scn-rev"><text class="m1" x="270" y="60" text-anchor="middle">30² + 40²</text><text class="m2" x="270" y="85" text-anchor="middle">= 50²</text><text class="m3" x="180" y="222" text-anchor="middle">50 m au lieu de 70 m</text></g>',
 tease="Deux murs à angle droit : les longer, ou couper à travers ?",
 teaseAr="جداران متعامدان: نمشي بمحاذاتهما أم نقطع مباشرة؟",
 q="la diagonale mesure…", opts=['70 m', '50 m', '35 m'],
 rev="Triangle rectangle : d² = 30² + 40² = 900 + 1600 = 2500, donc d = 50 m. On gagne 20 m.",
 revAr="بمبرهنة فيثاغورس: طول القطر 50 مترًا.",
 voix=["تلاتين مترو، ومن بعد ربعين. ولا تقطع نيشان؟ شحال طول هاد الطريق المختاصرة؟"], qui=['سلمى'])

T[2] = dict(
 aria="Un cadre de porte de 90 sur 120 centimètres dont la diagonale mesure 152 centimètres",
 svg='<rect x="120" y="30" width="120" height="160" class="l"/><path class="l thin" d="M120 190L240 30"/><text x="180" y="214" text-anchor="middle">90 cm</text><text x="62" y="115">120 cm</text><text x="254" y="80">152 cm</text><text class="q" x="270" y="140">90° ?</text><g class="scn-rev"><text class="m1" x="62" y="50" text-anchor="middle">90² + 120²</text><text class="m2" x="62" y="75" text-anchor="middle">= 22 500</text><text class="m3" x="300" y="180" text-anchor="middle">152² = 23 104</text></g>',
 tease="Le menuisier n’a qu’un mètre ruban. Ce cadre est-il bien d’équerre ?",
 teaseAr="ليس مع النجار إلا شريط القياس. هل زاوية هذا الإطار قائمة؟",
 q="le coin du cadre est…", opts=['pas droit', 'droit', 'impossible à dire'],
 rev="Avec un angle droit, la diagonale ferait 150 cm, car 90² + 120² = 150². Elle fait 152 cm : le coin n’est pas droit.",
 revAr="لو كانت الزاوية قائمة لكان القطر 150 سنتمترًا.",
 voix=["المعلم كيقول: الباب مربع مزيان. إيوا برهن! وعندك غير المتر."], qui=['إلياس'])

T[3] = dict(
 aria="Une échelle de 4 mètres qui fait un angle de 60 degrés avec le sol ; distance au mur inconnue",
 svg='<path class="l" d="M40 190H300M260 190V20"/><path class="ladder" d="M180 190L260 51"/><path class="l thin" d="M208 190A28 28 0 0 0 194 166"/><text x="212" y="176">60°</text><text x="185" y="110">4 m</text><text class="q" x="214" y="220">?</text><g class="scn-rev"><text class="m1" x="100" y="60" text-anchor="middle">cos 60° = 0,5</text><text class="m2" x="100" y="90" text-anchor="middle">d = 4 × 0,5</text><text class="m3" x="220" y="220" text-anchor="middle">2 m</text></g>',
 tease="Sans mesurer au sol : à quelle distance du mur est le pied de l’échelle ? (cos 60° = 0,5)",
 teaseAr="دون قياس على الأرض: كم يبعد أسفل السلم عن الحائط؟",
 q="la distance au mur est…", opts=['4 m', '3,5 m', '2 m'],
 rev="L’échelle est l’hypoténuse, la distance au mur est le côté adjacent : d = 4 × cos 60° = 2 m.",
 revAr="المسافة هي الضلع المجاور: الوتر مضروب في جيب التمام.",
 voix=["سلوم ديال ربعة ميترو، مايل بستين درجة. بلا ما تقيس: شحال بعيد على الحيط؟"], qui=['سلمى'])
