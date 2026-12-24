"""Accroches et défis, 1AC priorités et décimaux."""
LECON = 'maths-1ac-priorites'
T = {}
T[1] = dict(aria='L’addition d’un café : 10 + 3 × 6',
 svg='<rect class="l" x="110" y="30" width="140" height="170" rx="8"/><text x="180" y="65" text-anchor="middle">1 jus : 10</text><text x="180" y="92" text-anchor="middle">3 thés : 6</text><text x="180" y="130" text-anchor="middle">10 + 3 × 6</text><text class="q" x="180" y="175" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="300" y="100" text-anchor="middle">3 × 6 = 18</text><text class="m3" x="300" y="130" text-anchor="middle">10 + 18 = 28</text></g>',
 tease='Le serveur écrit 10 + 3 × 6. Combien tu paies ?', teaseAr='كتب النادل 10 + 3 × 6. كم تدفع؟',
 q='l’addition fait…', opts=['78 DH', '28 DH', '19 DH'], rev='La multiplication passe avant l’addition : 3 × 6 = 18, puis 10 + 18 = 28 DH.', revAr='الضرب قبل الجمع.',
 voix=['تلاتة ديال أتاي بستة دراهم، وعصير بعشرة. الكارسون كتب عشرة زايد تلاتة في ستة، شحال؟'], qui=['إلياس'])
T[2] = dict(aria='Cent carreaux de zellige de 2,35 cm alignés',
 svg='<rect class="c1" x="40" y="90" width="22" height="22" opacity=".7"/><rect class="c2" x="64" y="90" width="22" height="22" opacity=".7"/><rect class="c3" x="88" y="90" width="22" height="22" opacity=".7"/><rect class="c1" x="112" y="90" width="22" height="22" opacity=".7"/><rect class="c2" x="136" y="90" width="22" height="22" opacity=".7"/><rect class="c3" x="160" y="90" width="22" height="22" opacity=".7"/><rect class="c1" x="184" y="90" width="22" height="22" opacity=".7"/><rect class="c2" x="208" y="90" width="22" height="22" opacity=".7"/><rect class="c3" x="232" y="90" width="22" height="22" opacity=".7"/><rect class="c1" x="256" y="90" width="22" height="22" opacity=".7"/><rect class="c2" x="280" y="90" width="22" height="22" opacity=".7"/><rect class="c3" x="304" y="90" width="22" height="22" opacity=".7"/><text x="180" y="80" text-anchor="middle">… 100 carreaux de 2,35 cm</text><text class="q" x="180" y="160" text-anchor="middle">longueur ?</text><g class="scn-rev"><text class="m1" x="180" y="190" text-anchor="middle">2,35 × 100 = 235 cm</text></g>',
 tease='Cent carreaux côte à côte : quelle longueur ?', teaseAr='مئة زليجة متجاورة: كم الطول؟',
 q='la rangée mesure…', opts=['23,5 cm', '235 cm', '2,3500 cm'], rev='Multiplier par 100, c’est décaler la virgule de deux rangs vers la droite : 2,35 × 100 = 235 cm.', revAr='نزيح الفاصلة رتبتين.',
 voix=['زليجة طولها جوج فاصلة خمسة وتلاتين سونتيم. مية وحدة جنب بعضياتهم، شحال الطول؟'], qui=['سلمى'])
T[3] = dict(aria='Trois coureurs : 12,5 s, 12,45 s et 12,409 s',
 svg='<path class="l" d="M40 70H320M40 120H320M40 170H320"/><text x="50" y="62">A : 12,5 s</text><text x="50" y="112">B : 12,45 s</text><text x="50" y="162">C : 12,409 s</text><path class="ladder" d="M320 40V200"/><text class="q" x="300" y="215">?</text><g class="scn-rev"><text class="m1" x="250" y="62">12,500</text><text class="m2" x="250" y="112">12,450</text><text class="m3" x="250" y="162">12,409</text></g>',
 tease='Le plus court temps gagne. Lequel ?', teaseAr='أقصر زمن يفوز. أيّها؟',
 q='le gagnant a couru en…', opts=['12,5 s', '12,45 s', '12,409 s'], rev='On écrit 12,500, 12,450, 12,409 et on compare rang par rang : 12,409 s est le plus petit.', revAr='نقارن رتبة برتبة.',
 voix=['تلاتة ديال العدّائين: اتناش فاصلة خمسة، واتناش فاصلة خمسة وربعين، واتناش فاصلة ربعمية وتسعة، شكون ربح؟'], qui=['إلياس'])
