"""Accroches et défis, 2AC repère dans le plan."""
LECON = 'maths-2ac-repere'
T = {}
grid = lambda ox, oy, u, xs, ys: ''.join(f'<path class="l thin" style="opacity:.18" d="M{ox+i*u} {oy-ys[1]*u}V{oy-ys[0]*u}"/>' for i in range(xs[0], xs[1]+1)) + ''.join(f'<path class="l thin" style="opacity:.18" d="M{ox+xs[0]*u} {oy-j*u}H{ox+xs[1]*u}"/>' for j in range(ys[0], ys[1]+1)) + f'<path class="l" d="M{ox+xs[0]*u} {oy}H{ox+xs[1]*u}M{ox} {oy-ys[1]*u}V{oy-ys[0]*u}"/><text x="{ox+6}" y="{oy+18}">O</text>'
T[1] = dict(
 aria="Un trésor situé trois unités à gauche et deux unités au-dessus de l’origine",
 svg=grid(180, 130, 30, (-5, 5), (-2, 3)) + '<circle cx="90" cy="70" r="9" class="c1"/><text x="56" y="56">trésor</text><text class="q" x="90" y="105" text-anchor="middle">( ? ; ? )</text><g class="scn-rev"><text class="m1" x="260" y="60" text-anchor="middle">x = −3</text><text class="m2" x="260" y="90" text-anchor="middle">y = 2</text><text class="m3" x="180" y="220" text-anchor="middle">(−3 ; 2)</text></g>',
 tease="Le trésor : 3 à gauche, 2 en haut. Quelles coordonnées envoyer à ton ami ?",
 teaseAr="الكنز: 3 يسارًا و2 إلى الأعلى. ما الإحداثيتان اللتان ترسلهما؟",
 q="le trésor est en…", opts=['(3 ; −2)', '(−3 ; 2)', '(2 ; −3)'],
 rev="D’abord l’abscisse (gauche : négative), puis l’ordonnée (haut : positive) : (−3 ; 2).",
 revAr="الأفصول أولًا ثم الأرتوب.",
 voix=["الكنز: تلاتة لليسر، وجوج للفوق. شنو هوما الإحداثيات ديالو؟ رد بالك من الترتيب!"], qui=['إلياس'])

T[2] = dict(
 aria="Le point A de coordonnées 3 et 2 ; on cherche son symétrique par rapport à l’origine",
 svg=grid(180, 115, 30, (-5, 5), (-3, 3)) + '<circle cx="270" cy="55" r="9" class="c2"/><text x="282" y="46">A(3 ; 2)</text><text class="q" x="150" y="100">A′ ?</text><g class="scn-rev"><path class="l thin" d="M270 55L90 175"/><circle cx="90" cy="175" r="9" class="c1"/><text class="m1" x="90" y="205" text-anchor="middle">A′(−3 ; −2)</text><text class="m2" x="270" y="205" text-anchor="middle">O milieu de [AA′]</text></g>',
 tease="Symétrie par rapport à O : un seul signe change, ou les deux ?",
 teaseAr="التماثل بالنسبة لأصل المعلم: تتغير إشارة واحدة أم الاثنتان؟",
 q="A′ a pour coordonnées…", opts=['(−3 ; 2)', '(3 ; −2)', '(−3 ; −2)'],
 rev="O est le milieu de [AA′] : on traverse le centre, les deux signes changent.",
 revAr="تتغير الإشارتان معًا.",
 voix=["النقطة تلاتة، جوج. والمماثلة ديالها بالنسبة لأصل المعلم؟ كتبدل إشارة وحدة ولا بجوج؟"], qui=['سلمى'])

T[3] = dict(
 aria="Deux amis placés aux points de coordonnées 1 et 2, et 7 et 6",
 svg=grid(60, 200, 28, (0, 9), (0, 6)) + '<circle cx="88" cy="144" r="9" class="c2"/><text x="66" y="130">(1 ; 2)</text><circle cx="256" cy="32" r="9" class="c2"/><text x="270" y="38">(7 ; 6)</text><text class="q" x="172" y="96" text-anchor="middle">?</text><g class="scn-rev"><path class="l thin" d="M88 144L256 32"/><circle cx="172" cy="88" r="8" class="c1"/><text class="m1" x="262" y="130" text-anchor="middle">(1 + 7) ÷ 2 = 4</text><text class="m2" x="262" y="158" text-anchor="middle">(2 + 6) ÷ 2 = 4</text><text class="m3" x="262" y="186" text-anchor="middle">I(4 ; 4)</text></g>',
 tease="Deux amis veulent se retrouver exactement à mi-chemin. Où ?",
 teaseAr="صديقان يريدان اللقاء في منتصف الطريق بالضبط. أين؟",
 q="le point de rendez-vous est…", opts=['(4 ; 4)', '(8 ; 8)', '(6 ; 4)'],
 rev="On additionne les abscisses puis les ordonnées, et on divise par 2 : (4 ; 4).",
 revAr="نصف المجموع، لكل إحداثية على حدة.",
 voix=["صاحبك فالنقطة واحد، جوج. ونتا فسبعة، ستة. فين تلاقاو فالنص بالضبط؟"], qui=['إلياس'])
