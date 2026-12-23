"""Accroches et défis, 2AC triangle rectangle et cercle."""
LECON = 'maths-2ac-cercle'
T = {}
T[1] = dict(
 aria="Une échelle de 4 mètres appuyée contre un mur glisse ; on regarde la distance entre son milieu et le coin",
 svg='<path class="l" d="M70 30V190H320"/><path class="ladder" d="M70 70L230 190"/><path class="l thin" d="M70 190L150 130"/><circle cx="150" cy="130" r="6" class="c2"/><text x="175" y="112">milieu</text><text x="205" y="150">4 m</text><text class="q" x="100" y="150">?</text><g class="scn-rev"><text class="m1" x="260" y="55" text-anchor="middle">angle droit au coin</text><text class="m2" x="260" y="82" text-anchor="middle">médiane = 4 ÷ 2</text><text class="m3" x="190" y="220" text-anchor="middle">toujours 2 m</text></g>',
 tease="L’échelle glisse. Son milieu se rapproche-t-il du coin ou s’en éloigne-t-il ?",
 teaseAr="السلم ينزلق. هل يقترب منتصفه من الزاوية أم يبتعد عنها؟",
 q="la distance du milieu au coin est…", opts=['variable', '4 m', 'toujours 2 m'],
 rev="Le coin est droit, l’échelle est l’hypoténuse : la médiane vaut la moitié, 2 m, quelle que soit la position.",
 revAr="المتوسط المتعلق بالوتر يساوي نصفه دائمًا.",
 voix=["سلوم ديال ربعة ميترو كيزلق على الحيط. وسط السلوم، واش كيقرب من القنت ولا كيبعد؟"], qui=['إلياس'])

T[2] = dict(
 aria="Trois maisons aux sommets d’un triangle rectangle de côtés 60, 80 et 100 mètres ; on cherche la place du puits",
 svg='<path class="l" d="M90 50V170H250Z"/><path class="l thin" d="M90 156h14v14"/><circle cx="90" cy="50" r="9" class="c2"/><circle cx="90" cy="170" r="9" class="c2"/><circle cx="250" cy="170" r="9" class="c2"/><text x="44" y="115">60 m</text><text x="170" y="195" text-anchor="middle">80 m</text><text x="185" y="95">100 m</text><text class="q" x="100" y="152">puits ?</text><g class="scn-rev"><circle cx="170" cy="110" r="7" class="c1"/><text class="m1" x="290" y="120" text-anchor="middle">50 m</text><text class="m2" x="290" y="145" text-anchor="middle">de chaque</text><text class="m3" x="180" y="220" text-anchor="middle">centre du cercle circonscrit</text></g>',
 tease="Un seul puits, à la même distance des trois maisons. Où le creuser ?",
 teaseAr="بئر واحدة على المسافة نفسها من المنازل الثلاثة. أين نحفرها؟",
 q="le puits est…", opts=['à l’angle droit', 'au milieu du grand côté', 'au milieu du petit côté'],
 rev="Le milieu de l’hypoténuse est le centre du cercle circonscrit : 50 m de chacune des trois maisons.",
 revAr="منتصف الوتر هو مركز الدائرة المحيطة.",
 voix=["تلاتة ديال الديور على شكل مثلث قائم. فين نحفرو البير باش يكون بعيد عليهم قد قد؟"], qui=['سلمى'])

pl = ''.join(f'<path class="l thin" d="M70 180L{x} {y}L290 180"/><circle cx="{x}" cy="{y}" r="8" class="{c}"/>' for x, y, c in [(95, 111, 'c2'), (180, 70, 'c1'), (269, 115, 'c3')])
T[3] = dict(
 aria="Trois joueurs sur un demi-cercle dont le diamètre est la cage",
 svg='<path class="l" d="M70 180A110 110 0 0 1 290 180Z"/>' + pl + '<text x="180" y="203" text-anchor="middle">la cage (diamètre)</text><text class="q" x="180" y="45" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="180" y="40" text-anchor="middle">les trois angles = 90°</text><text class="m2" x="180" y="225" text-anchor="middle">inscrit dans un demi-cercle</text></g>',
 tease="Trois joueurs sur le demi-cercle. Lequel voit la cage sous le plus grand angle ?",
 teaseAr="ثلاثة لاعبين على نصف الدائرة. من يرى المرمى بأكبر زاوية؟",
 q="le plus grand angle…", opts=['tous pareil', 'celui du milieu', 'celui près d’un poteau'],
 rev="Chaque triangle est inscrit dans un demi-cercle : l’angle vaut 90° pour les trois.",
 revAr="كل زاوية محاطة بنصف دائرة قائمة.",
 voix=["تلاتة ديال اللعابة على نص دائرة، والقطر هو المرمى. شكون فيهم اللي كيشوف المرمى بزاوية كبر؟"], qui=['إلياس'])
