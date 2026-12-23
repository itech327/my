"""Accroches et défis, 2AC ordre et opérations."""
LECON = 'maths-2ac-ordre'
T = {}
card = lambda x, c, txt, w=140: f'<rect x="{x}" y="55" width="{w}" height="70" rx="12" class="{c}"/><text x="{x+w/2}" y="97" text-anchor="middle" style="font-size:22px">{txt}</text>'
T[1] = dict(
 aria="Deux fractions très proches : 999 sur 1000 et 1000 sur 1001",
 svg=card(30, 'c1', '999/1000') + card(190, 'c2', '1000/1001') + '<text class="q" x="180" y="175" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="180" y="162" text-anchor="middle">a − b = (999 999 − 1 000 000) / 1 001 000</text><text class="m2" x="180" y="192" text-anchor="middle">a − b &lt; 0</text><text class="m3" x="180" y="218" text-anchor="middle">999/1000 &lt; 1000/1001</text></g>',
 tease="Ces deux nombres se ressemblent beaucoup. Un seul est le plus grand.",
 teaseAr="العددان متقاربان جدًا. واحد منهما فقط هو الأكبر.",
 q="le plus grand est…", opts=['999/1000', '1000/1001', 'égaux'],
 rev="On calcule la différence : a − b = −1/1 001 000. Elle est négative, donc a est plus petit que b.",
 revAr="الفرق سالب، إذن العدد الأول أصغر.",
 voix=["تسعمية وتسعة وتسعين على ألف، ولا ألف على ألف وواحد؟ بحال بحال، ياك؟ ما تزربش!"], qui=['إلياس'])

T[2] = dict(
 aria="On sait que x est plus petit que 4 ; on multiplie par moins 3",
 svg=card(30, 'c2', 'x &lt; 4', 130) + '<text x="180" y="97" text-anchor="middle">→</text>' + card(200, 'c1', '−3x ? −12', 130) + '<text x="180" y="40" text-anchor="middle">× (−3)</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">x = 1 : −3 × 1 = −3</text><text class="m2" x="180" y="192" text-anchor="middle">−3 &gt; −12</text><text class="m3" x="180" y="218" text-anchor="middle">x &lt; 4 ⇒ −3x &gt; −12</text></g>',
 tease="On multiplie les deux côtés par un nombre négatif. Le sens reste-t-il le même ?",
 teaseAr="نضرب الطرفين في عدد سالب. هل يبقى المنحى نفسه؟",
 q="on obtient…", opts=['−3x &lt; −12', '−3x &lt; 12', '−3x &gt; −12'],
 rev="Multiplier par un nombre négatif change le sens. Essaie avec x = 1 : −3 est bien plus grand que −12.",
 revAr="الضرب في عدد سالب يغيّر منحى المتفاوتة.",
 voix=["إكس صغر من ربعة. ضربو فناقص تلاتة، وعنداك الإشارة تغدرك!"], qui=['سلمى'])

T[3] = dict(
 aria="Un rectangle dont la longueur est entre 4,2 et 4,3 et la largeur entre 2,1 et 2,2",
 svg='<rect x="70" y="50" width="220" height="110" class="l"/><text x="180" y="36" text-anchor="middle">4,2 &lt; L &lt; 4,3</text><text x="180" y="185" text-anchor="middle">2,1 &lt; l &lt; 2,2</text><text class="q" x="180" y="115" text-anchor="middle">P ?</text><g class="scn-rev"><text class="m1" x="180" y="88" text-anchor="middle">6,3 &lt; L + l &lt; 6,5</text><text class="m2" x="180" y="138" text-anchor="middle">12,6 &lt; P &lt; 13</text></g>',
 tease="Tu ne connais aucune mesure exacte. Tu peux quand même encadrer le périmètre.",
 teaseAr="لا تعرف أي قياس بالضبط، ومع ذلك يمكنك تأطير المحيط.",
 q="le périmètre P est entre…", opts=['12,6 et 13', '6,3 et 6,5', '12,6 et 12,8'],
 rev="On additionne membre à membre : 6,3 < L + l < 6,5, puis on multiplie par 2 : 12,6 < P < 13.",
 revAr="نجمع طرفًا بطرف، ثم نضرب في 2.",
 voix=["الطول ما عارفينوش بالضبط، والعرض حتى هو. واش تقدر تحصر المحيط؟"], qui=['إلياس'])
