"""Accroches et défis, 3AC géométrie dans l'espace."""
LECON = 'maths-3ac-espace'
T = {}
T[1] = dict(aria="Une pyramide et un prisme de même base et même hauteur, remplis de sable",
 svg='<path class="l" d="M40 190H140V80H40Z"/><path class="ladder" d="M200 190H320L260 80Z"/><text x="90" y="210" text-anchor="middle">prisme</text><text x="260" y="210" text-anchor="middle">pyramide</text><text class="q" x="180" y="60" text-anchor="middle">combien de fois ?</text><g class="scn-rev"><text class="m3" x="180" y="120" text-anchor="middle">3 pyramides = 1 prisme</text></g>',
 tease="Même base, même hauteur. Combien de pyramides de sable pour remplir le prisme ?", teaseAr="نفس القاعدة ونفس الارتفاع. كم هرمًا من الرمل نحتاج لملء الموشور؟",
 q="la pyramide contient…", opts=['la moitié', 'le tiers', 'le quart'], rev="V = (aire de la base × hauteur) ÷ 3 : la pyramide contient le tiers du prisme.", revAr="حجم الهرم ثلث حجم الموشور.",
 voix=["هرم وموشور بنفس القاعدة ونفس العلو. شحال من هرم ديال الرملة يعمر الموشور؟"], qui=['سلمى'])
T[2] = dict(aria="Un petit cube et un cube aux arêtes deux fois plus longues",
 svg='<rect class="l" x="50" y="140" width="40" height="40"/><rect class="ladder" x="150" y="100" width="80" height="80"/><path class="l thin" d="M190 100V180M150 140H230"/><text x="70" y="200" text-anchor="middle">a</text><text x="190" y="200" text-anchor="middle">2a</text><text class="q" x="295" y="110" text-anchor="middle">volume ?</text><g class="scn-rev"><text class="m3" x="290" y="150" text-anchor="middle">×8</text></g>',
 tease="Un aquarium deux fois plus grand dans chaque direction. Combien de fois plus d’eau ?", teaseAr="حوض أكبر مرتين في كل اتجاه. كم مرة أكثر من الماء؟",
 q="le volume est multiplié par…", opts=['2', '4', '8'], rev="Les volumes sont multipliés par k³ : 2³ = 8.", revAr="الأحجام تُضرب في مكعب النسبة.",
 voix=["حوض ديال الحوت كبر جوج مرات فكل جيهة. شحال من مرة كبر الما؟"], qui=['إلياس'])
T[3] = dict(aria="Un cône coupé à mi-hauteur parallèlement à sa base",
 svg='<path class="l" d="M110 190L180 40L250 190Z"/><ellipse class="l thin" cx="180" cy="190" rx="70" ry="12"/><path class="ladder" d="M145 115H215"/><ellipse class="l thin" cx="180" cy="115" rx="35" ry="6"/><text x="270" y="190">R</text><text class="q" x="230" y="112">r ?</text><g class="scn-rev"><text class="m1" x="300" y="80" text-anchor="middle">k = 1/2</text><text class="m3" x="300" y="105" text-anchor="middle">r = R ÷ 2</text></g>',
 tease="On coupe un cornet de glace à mi-hauteur, bien à plat. Quel est le rayon du cercle obtenu ?", teaseAr="نقطع قرن مثلجات في منتصف ارتفاعه أفقيًا. كم شعاع الدائرة الناتجة؟",
 q="le rayon de la section est…", opts=['la moitié de R', 'le quart de R', 'égal à R'], rev="La section est une réduction de la base de rapport 1/2 (mi-hauteur) : r = R ÷ 2.", revAr="المقطع تصغير للقاعدة بنسبة النصف.",
 voix=["قطعنا كورني ديال لاكلاص فالنص ديال العلو. الدائرة اللي بانت، شحال الشعاع ديالها؟"], qui=['سلمى'])
