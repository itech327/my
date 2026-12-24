"""Accroches et défis, 3AC repère."""
LECON = 'maths-3ac-repere'
T = {}
G = '<path class="l thin" d="M40 200H330M60 220V20"/>'
T[1] = dict(aria="Deux amis aux points (1 ; 2) et (7 ; 6) qui se retrouvent à mi-chemin",
 svg=G+'<circle class="c1" cx="90" cy="160" r="6"/><circle class="c1" cx="270" cy="80" r="6"/><path class="l thin" d="M90 160L270 80" stroke-dasharray="5 5"/><text x="70" y="182">A(1 ; 2)</text><text x="230" y="70">B(7 ; 6)</text><text class="q" x="190" y="110">?</text><g class="scn-rev"><circle class="c2 m1" cx="180" cy="120" r="7"/><text class="m3" x="190" y="145">M(4 ; 4)</text></g>',
 tease="Deux amis se donnent rendez-vous exactement au milieu. Où ?", teaseAr="صديقان يلتقيان في المنتصف تمامًا. أين؟",
 q="le milieu est…", opts=['(4 ; 4)', '(3 ; 2)', '(8 ; 8)'], rev="Le milieu a pour coordonnées les moyennes : ((1 + 7)/2 ; (2 + 6)/2) = (4 ; 4).", revAr="إحداثيتا المنتصف هما معدّلا الإحداثيات.",
 voix=["واحد فالنقطة واحد وجوج، والآخر فسبعة وستة، وتلاقاو فالنص بالضبط. فين تلاقاو؟"], qui=['إلياس'])
T[2] = dict(aria="La distance entre les points (1 ; 1) et (4 ; 5)",
 svg=G+'<circle class="c1" cx="90" cy="180" r="6"/><circle class="c1" cx="180" cy="60" r="6"/><path class="ladder" d="M90 180L180 60"/><path class="l thin" d="M90 180H180V60" stroke-dasharray="5 5"/><text x="135" y="196" text-anchor="middle">3</text><text x="188" y="125">4</text><text class="q" x="110" y="110">?</text><g class="scn-rev"><text class="m1" x="270" y="90" text-anchor="middle">3² + 4² = 25</text><text class="m3" x="270" y="115" text-anchor="middle">AB = 5</text></g>',
 tease="Sur le plan, ni règle ni compas. Les coordonnées suffisent pour la distance.", teaseAr="على الخريطة، لا مسطرة ولا بركار. الإحداثيات تكفي لحساب المسافة.",
 q="la distance AB est…", opts=['7', '5', '√7'], rev="AB² = (4 − 1)² + (5 − 1)² = 9 + 16 = 25, donc AB = 5.", revAr="فيثاغورس داخل المعلم.",
 voix=["نقطة فواحد وواحد، وأخرى فربعة وخمسة. شحال بيناتهم بلا مسطرة؟"], qui=['سلمى'])
T[3] = dict(aria="La droite d'équation y égale 2x plus 1 et le point (3 ; 7)",
 svg=G+'<path class="ladder" d="M60 180L250 30"/><text x="200" y="30">y = 2x + 1</text><circle class="c1" cx="206" cy="66" r="6"/><text class="q" x="218" y="80">(3 ; 7) ?</text><g class="scn-rev"><text class="m1" x="250" y="150" text-anchor="middle">2 × 3 + 1 = 7</text><text class="m3" x="250" y="175" text-anchor="middle">sur la droite</text></g>',
 tease="Un point, une droite, une équation. Il suffit d’un calcul pour savoir s’il est dessus.", teaseAr="نقطة ومستقيم ومعادلة. يكفي حساب واحد لنعرف إن كانت عليه.",
 q="le point (3 ; 7) est…", opts=['sur la droite', 'au-dessus', 'au-dessous'], rev="On remplace x par 3 : 2 × 3 + 1 = 7, c’est bien l’ordonnée du point : il est sur la droite.", revAr="نعوض الإحداثية ونقارن.",
 voix=["نقطة فتلاتة وسبعة. واش هي فوق الخط، ولا لتحت، ولا عليه بالضبط؟"], qui=['إلياس'])
