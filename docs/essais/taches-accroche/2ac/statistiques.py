"""Accroches et défis, 2AC statistiques."""
LECON = 'maths-2ac-statistiques'
T = {}
card = lambda x, c, a, b: f'<rect x="{x}" y="35" width="140" height="90" rx="12" class="{c}"/><text x="{x+70}" y="70" text-anchor="middle">{a}</text><text x="{x+70}" y="105" text-anchor="middle" style="font-size:20px">{b}</text>'
T[1] = dict(
 aria="Classe A : 9 élèves sur 20 viennent à vélo. Classe B : 12 élèves sur 40",
 svg=card(30, 'c1', 'Classe A', '9 sur 20') + card(190, 'c2', 'Classe B', '12 sur 40') + '<text class="q" x="180" y="175" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="100" y="160" text-anchor="middle">9 ÷ 20 = 0,45</text><text class="m2" x="260" y="160" text-anchor="middle">12 ÷ 40 = 0,30</text><text class="m3" x="180" y="205" text-anchor="middle">45 % &gt; 30 %</text></g>',
 tease="12 cyclistes d’un côté, 9 de l’autre. Où le vélo est-il le plus courant ?",
 teaseAr="12 دراجًا هنا و9 هناك. في أي قسم الدراجة أكثر انتشارًا؟",
 q="le vélo est plus courant en…", opts=['classe B', 'classe A', 'pareil'],
 rev="On compare les fréquences : 9 ÷ 20 = 0,45 et 12 ÷ 40 = 0,30. C’est la classe A.",
 revAr="نقارن الترددين، لا الحصيصين.",
 voix=["قسم فيه طناشر واحد جاي بالبيسكليت، ولاخر غير تسعود. فين البيسكليت كتر؟ ما تزربش!"], qui=['إلياس'])

bars = ''.join(f'<rect x="{62+i*65}" y="{150-n*15}" width="44" height="{n*15}" class="c{i%3+1}"/><text x="{84+i*65}" y="{143-n*15}" text-anchor="middle">{n}</text><text x="{84+i*65}" y="170" text-anchor="middle">{v}</text>' for i, (v, n) in enumerate([(8, 3), (10, 7), (12, 6), (14, 4)]))
T[2] = dict(
 aria="Notes de 20 élèves : 3 ont 8, 7 ont 10, 6 ont 12, 4 ont 14",
 svg=bars + '<g class="scn-rev"><text class="m1" x="180" y="196" text-anchor="middle">au moins 12 : 6 + 4</text><text class="m2" x="180" y="220" text-anchor="middle">= 10 élèves</text></g>',
 tease="20 élèves, 4 notes. Combien ont au moins 12 ?",
 teaseAr="20 تلميذًا وأربع نقط. كم منهم حصل على 12 على الأقل؟",
 q="le nombre d’élèves est…", opts=['16', '6', '10'],
 rev="« Au moins 12 » veut dire 12 ou plus : 6 + 4 = 10. Le cumul 16, lui, compte ceux qui ont au plus 12.",
 revAr="«على الأقل 12» تعني 12 فما فوق.",
 voix=["عشرين تلميذ. شحال فيهم اللي جاب طناشر ولا كتر؟ رد بالك من الفخ!"], qui=['سلمى'])

dots = ''.join(f'<circle cx="{x}" cy="70" r="32" class="{c}"/><text x="{x}" y="76" text-anchor="middle" style="font-size:18px">{n}</text>' for x, c, n in [(60, 'c2', 10), (135, 'c2', 10), (210, 'c2', 10), (300, 'c1', 16)])
T[3] = dict(
 aria="Trois élèves ont 10 et un élève a 16",
 svg=dots + '<text class="q" x="180" y="150" text-anchor="middle">moyenne ?</text><g class="scn-rev"><text class="m1" x="180" y="140" text-anchor="middle">10 × 3 + 16 × 1 = 46</text><text class="m2" x="180" y="175" text-anchor="middle">46 ÷ 4</text><text class="m3" x="180" y="210" text-anchor="middle">moyenne = 11,5</text></g>',
 tease="Trois élèves ont 10, un seul a 16. La moyenne est-elle vraiment au milieu ?",
 teaseAr="ثلاثة تلاميذ حصلوا على 10 وواحد على 16. هل المعدل في الوسط فعلًا؟",
 q="la moyenne est…", opts=['11,5', '13', '14,5'],
 rev="Chaque note compte autant de fois que son effectif : 46 ÷ 4 = 11,5.",
 revAr="كل نقطة تُحسب بعدد حصيصها.",
 voix=["تلاتة جابو عشرة، وواحد جاب سطاشر. واش المعدل تلطاشر؟ فكر مزيان!"], qui=['إلياس'])
