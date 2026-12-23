"""Accroches et défis, 2AC puissances."""
LECON = 'maths-2ac-puissances'
T = {}
card = lambda x, c, txt, w=120: f'<rect x="{x}" y="60" width="{w}" height="70" rx="12" class="{c}"/><text x="{x+w/2}" y="102" text-anchor="middle" style="font-size:24px">{txt}</text>'
T[1] = dict(
 aria="Deux écritures à comparer : moins trois au carré sans parenthèses, et la question de sa valeur",
 svg=card(120, 'c2', '−3²') + '<text class="q" x="180" y="180" text-anchor="middle">= ?</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">−3² = −(3 × 3) = −9</text><text class="m2" x="180" y="200" text-anchor="middle">(−3)² = (−3) × (−3) = 9</text></g>',
 tease="Trois symboles seulement, et beaucoup se trompent.",
 teaseAr="ثلاثة رموز فقط، وكثيرون يخطئون فيها.",
 q="−3² vaut…", opts=['9', '−6', '−9'],
 rev="Sans parenthèses, l’exposant ne porte que sur 3 : −3² = −9. Avec parenthèses, (−3)² = 9.",
 revAr="بدون قوسين، الأس يخص العدد 3 وحده.",
 voix=["ناقص تلاتة أس جوج. جاوبتي دغيا؟ رد البال، راه بزاف كيطيحو هنا!"], qui=['إلياس'])

def pile(x, n, c): return ''.join(f'<rect x="{x}" y="{150-i*9}" width="70" height="7" rx="2" class="{c}" stroke="#1d1733" stroke-width="1"/>' for i in range(n))
T[2] = dict(
 aria="Une feuille pliée trois fois, puis encore quatre fois : combien de couches ?",
 svg=pile(60, 8, 'c2') + '<text x="95" y="180" text-anchor="middle">3 plis : 8 couches</text><text x="200" y="118" text-anchor="middle">+ 4 plis</text><text class="q" x="275" y="125" text-anchor="middle">?</text><g class="scn-rev"><g class="m1"><rect x="235" y="42" width="80" height="115" rx="6" class="c3" stroke="#1d1733" stroke-width="2"/><text x="275" y="105" text-anchor="middle">128</text></g><text class="m2" x="180" y="212" text-anchor="middle">2³ × 2⁴ = 2⁷ = 128</text></g>',
 tease="Plie une feuille 3 fois, puis encore 4 fois. Chaque pli double les couches.",
 teaseAr="اطوِ ورقة 3 مرات ثم 4 مرات أخرى. كل طية تضاعف الطبقات.",
 q="le nombre de couches est…", opts=['2⁷', '2¹²', '4⁷'],
 rev="3 doublements puis 4 doublements font 7 doublements : 2³ × 2⁴ = 2⁷. On additionne les exposants.",
 revAr="نجمع الأسين لأن الأساس هو نفسه.",
 voix=["طوي الورقة تلات مرات، وزيد ربعة. شحال من طبقة غادي تولي؟ ما غاديش تيق!"], qui=['سلمى'])

T[3] = dict(
 aria="Deux nombres en écriture scientifique à comparer",
 svg=card(20, 'c1', '9,8 × 10⁵', 150) + card(190, 'c2', '1,2 × 10⁶', 150) + '<text class="q" x="180" y="180" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="95" y="165" text-anchor="middle">980 000</text><text class="m2" x="265" y="165" text-anchor="middle">1 200 000</text><text class="m3" x="180" y="205" text-anchor="middle">9,8 × 10⁵ &lt; 1,2 × 10⁶</text></g>',
 tease="9,8 est bien plus grand que 1,2. Est-ce que cela suffit pour juger ?",
 teaseAr="العدد 9,8 أكبر بكثير من 1,2. فهل يكفي هذا للحكم؟",
 q="le plus grand des deux est…", opts=['9,8 × 10⁵', '1,2 × 10⁶', 'égaux'],
 rev="On regarde d’abord l’exposant : 10⁶ est dix fois 10⁵. 1,2 × 10⁶ = 1 200 000 et 9,8 × 10⁵ = 980 000.",
 revAr="نقارن الأسس أولًا، ثم الأعداد.",
 voix=["تسعود فاصلة تمنية، كبر من واحد فاصلة جوج. إيوا... واش هادشي كافي باش تحكم؟"], qui=['إلياس'])
