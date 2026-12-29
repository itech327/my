/* Carte de chapitre « الباب الموالي » · Maths 2AC · Le triangle (symétrie axiale, droites remarquables, triangle rectangle et cercle, cosinus).
   Les trois portes et le coffre : leçons Pro (symétrie axiale 3D ; droites remarquables et triangle rectangle et cercle depuis le 12 décembre ; cosinus), sans « url ».
   Fil rouge : un puits à égale distance de deux, puis de trois points ; puis le triangle rectangle ; puis l’angle d’une planche.
   Valeurs vérifiées par test/verif-maths-2ac-triangle.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-2ac-triangle',
  storageKey: 'bab_mowali_maths2ac_triangle_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 2AC · Le triangle',
  kickerAr: 'الرياضيات · الثانية إعدادي · المثلث',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Le cosinus d’un angle aigu',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [78, 49, 22], stuck: [0, 2, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'},
    P=function(x,y,c){return '<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/>'};
    return {
 fontaines:'<svg class="illu" '+W+'><rect x="0" y="136" width="320" height="24" fill="#1e1a2b"/>'+
  '<line x1="160" y1="14" x2="160" y2="134" stroke="#e371cb" stroke-width="2" stroke-dasharray="6 5"/>'+
  [[90,'A'],[230,'B']].map(function(f){return '<rect x="'+(f[0]-14)+'" y="104" width="28" height="30" rx="4" fill="#9b92dc"/><path d="M'+(f[0]-6)+' 104 q6 -18 12 0" fill="none" stroke="#6ccdb6" stroke-width="3"/>'+T(f[0],150,f[1],'#f2eff9',13,1)}).join('')+
  P(160,62,'#ffcf5c')+P(160,96,'#ffcf5c')+P(160,30,'#ffcf5c')+
  '<line x1="90" y1="104" x2="160" y2="62" stroke="#aaa3bf" stroke-dasharray="3 4"/><line x1="230" y1="104" x2="160" y2="62" stroke="#aaa3bf" stroke-dasharray="3 4"/>'+
  '<g class="scn-pre a-pulse">'+T(250,40,'même distance ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(250,40,'toute la médiatrice','#ffcf5c',11,1)+'</g>'+'</svg>',
 villages:'<svg class="illu" '+W+'>'+
  '<polygon points="60,128 250,120 150,26" fill="#6ccdb6" fill-opacity=".12" stroke="#6ccdb6" stroke-width="2"/>'+
  [[60,128,'A',-14,4],[250,120,'B',14,4],[150,26,'C',0,-8]].map(function(v){return '<rect x="'+(v[0]-8)+'" y="'+(v[1]-8)+'" width="16" height="14" fill="#9b92dc"/><polygon points="'+(v[0]-10)+','+(v[1]-8)+' '+v[0]+','+(v[1]-17)+' '+(v[0]+10)+','+(v[1]-8)+'" fill="#e371cb"/>'+T(v[0]+v[3],v[1]+v[4]+14,v[2],'#f2eff9',13,1)}).join('')+
  '<g class="scn-pre a-pulse">'+T(154,92,'?','#ffcf5c',26,1)+'</g>'+T(278,40,'un seul puits','#f27b60',12,1)+'<g class="scn-rev">'+T(154,92,'O','#ffcf5c',14,1)+T(278,58,'OA = OB = OC','#ffcf5c',10,1)+'</g>'+'</svg>',
 maisons:'<svg class="illu" '+W+'>'+
  '<circle cx="160" cy="98" r="76" fill="none" stroke="#aaa3bf" stroke-width="1.5" stroke-dasharray="4 5"/>'+
  '<polygon points="84,98 236,98 128,29" fill="#ffcf5c" fill-opacity=".12" stroke="#ffcf5c" stroke-width="2"/>'+
  '<path d="M123 37 L131 41 L136 34" fill="none" stroke="#f2eff9" stroke-width="1.5"/>'+
  T(160,116,'10 km','#f2eff9',13,1)+'<g class="scn-pre a-pulse">'+T(244,24,'? km de chaque maison','#f27b60',12,1)+'</g>'+
  P(84,98,'#9b92dc')+P(236,98,'#9b92dc')+P(128,29,'#9b92dc')+'<g class="scn-rev">'+T(244,24,'5 km : milieu de l’hypoténuse','#ffcf5c',10,1)+'</g>'+'</svg>',
 planche:'<svg class="illu" '+W+'><rect x="0" y="136" width="320" height="24" fill="#1e1a2b"/>'+
  '<rect x="200" y="58" width="104" height="78" rx="4" fill="#9b92dc" fill-opacity=".55"/>'+
  '<line x1="40" y1="136" x2="200" y2="62" stroke="#ffcf5c" stroke-width="7" stroke-linecap="round"/>'+
  '<path d="M80 136 a40 40 0 0 0 -4 -17" fill="none" stroke="#e371cb" stroke-width="2.5"/>'+T(96,128,'?','#e371cb',16,1)+
  '<line x1="40" y1="142" x2="200" y2="142" stroke="#aaa3bf" stroke-width="1.5"/>'+T(112,82,'2,5 m','#f2eff9',13,1)+T(120,156,'2 m au sol','#f2eff9',12,1)+T(250,30,'sans rapporteur','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Combien de places pour le banc ?", "qAr": "كم مكانا للمقعد؟", "o": [["une seule", "مكان واحد"], ["une infinité, sur une droite", "ما لا نهاية، على مستقيم"]], "cap": "Tous les points de la médiatrice de [AB] conviennent.", "capAr": "كل نقط واسط [AB] مناسبة."},id:'maths-2ac-symetrie-axiale-3d',title:'La symétrie axiale',ar:'التماثل المحوري',ill:'fontaines',
 hook:'Deux fontaines A et B sont dans une place. On veut poser un banc exactement à la même distance des deux. Y a-t-il une seule place possible, ou plusieurs ?',
 hookAr:'نافورتان A و B في ساحة. نريد وضع كرسي على نفس المسافة تماما من النافورتين. هل هناك مكان واحد ممكن، أم أماكن كثيرة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le symétrique d’un segment est un segment de même longueur.',v:true,h:'La symétrie axiale conserve les longueurs.'},
   {s:'La symétrie axiale change la mesure des angles.',v:false,h:'Elle conserve aussi les angles : on plie, on ne déforme pas.'},
   {s:'Un point de l’axe est son propre symétrique.',v:true,h:'Quand on plie le long de l’axe, ce point ne bouge pas.'}]},
  {t:'num',title:'Exercice',q:'Le point A est à 3,5 cm de l’axe (d). Quelle est la distance AA′ entre A et son symétrique, en cm ?',
   ans:7,tol:0.01,unit:'cm',ph:'en cm',h:'A′ est de l’autre côté, à la même distance de l’axe : 3,5 + 3,5.'},
  {t:'qcm',title:'Je fais seul',q:'Les points situés à la même distance de A et de B forment :',
   o:['la médiatrice de [AB]','seulement le milieu de [AB]','le cercle de diamètre [AB]'],a:0,h:'Le milieu en fait partie, mais il n’est pas seul : pense à une droite.'}],
 reveal:'Il n’y a pas une seule place : tous les points de la médiatrice de [AB] sont à égale distance de A et de B. Cette médiatrice est l’axe de symétrie qui échange A et B. Le banc peut aller n’importe où sur cette droite.',
 revealAr:'ليس هناك مكان واحد: كل نقط واسط القطعة [AB] تبعد بنفس المسافة عن A و B. هذا الواسط هو محور التماثل الذي يبادل A و B. يمكن وضع الكرسي في أي مكان على هذا المستقيم.',
 cliff:'Trois villages A, B et C veulent creuser un seul puits, à la même distance des trois. Où le creuser ? Et cette place existe-t-elle toujours ?',
 cliffAr:'ثلاثة دواوير A و B و C تريد حفر بئر واحدة، على نفس المسافة من الثلاثة. أين نحفرها؟ وهل هذا المكان موجود دائما؟'},
{bet:{"q": "Le puits doit être :", "qAr": "يجب أن تكون البئر:", "o": [["au milieu de [AB]", "في منتصف [AB]"], ["là où se coupent les médiatrices", "حيث تتقاطع الواسطات"]], "cap": "Point O : OA = OB = OC, centre du cercle circonscrit.", "capAr": "النقطة O: OA = OB = OC، مركز الدائرة المحيطة."},id:'maths-2ac-droites-remarquables',title:'Les droites remarquables',ar:'المستقيمات الهامة في مثلث',ill:'villages',
 key:{q:'A est à 3,5 cm de l’axe. La distance AA′ est :',o:['3,5 cm','7 cm','1,75 cm'],a:1,h:'A′ est à 3,5 cm de l’autre côté.'},
 hook:'Trois villages A, B et C veulent creuser un seul puits, à la même distance des trois villages. Où faut-il le creuser ? Cette place existe-t-elle toujours ?',
 hookAr:'ثلاثة دواوير A و B و C تريد حفر بئر واحدة، على نفس المسافة من الدواوير الثلاثة. أين يجب حفرها؟ وهل هذا المكان موجود دائما؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Les trois médiatrices d’un triangle passent par un même point.',v:true,h:'Elles sont concourantes : c’est le centre du cercle circonscrit.'},
   {s:'Le centre du cercle circonscrit est toujours à l’intérieur du triangle.',v:false,h:'Dans un triangle avec un angle obtus, il est à l’extérieur.'},
   {s:'Une hauteur passe par un sommet et est perpendiculaire au côté opposé.',v:true,h:'La hauteur part d’un sommet et arrive à angle droit sur le côté d’en face.'}]},
  {t:'order',title:'Exercice',q:'Range les étapes pour trouver la place du puits.',
   items:['Tracer la médiatrice de [AB]','Tracer la médiatrice de [BC]','Marquer leur point d’intersection O','Vérifier que OA = OB = OC'],
   h:'Chaque médiatrice donne les points à égale distance de deux villages.'},
  {t:'qcm',title:'Je fais seul',q:'Le point à égale distance des trois sommets d’un triangle est le centre du cercle :',
   o:['circonscrit au triangle','de diamètre [AB]','qui touche les trois côtés'],a:0,h:'Ce cercle passe par les trois sommets.'}],
 reveal:'Le puits est au point O où se coupent les médiatrices : OA = OB = OC. Avec deux médiatrices, on l’a déjà ; la troisième passe aussi par O. O est le centre du cercle qui passe par les trois villages. La place existe toujours, mais si un angle du triangle est obtus, elle est en dehors du triangle.',
 revealAr:'البئر في النقطة O حيث تتقاطع الواسطات: OA = OB = OC. بواسطين نجدها، والواسط الثالث يمر أيضا من O. النقطة O هي مركز الدائرة التي تمر من الدواوير الثلاثة. المكان موجود دائما، لكن إذا كانت إحدى زوايا المثلث منفرجة فهو خارج المثلث.',
 cliff:'Cette fois, les trois maisons forment un triangle rectangle, et le grand côté mesure 10 km. Où tombe le puits ? À quelle distance de chaque maison ?',
 cliffAr:'هذه المرة تكوّن المنازل الثلاثة مثلثا قائم الزاوية، والضلع الأطول طوله 10 km. أين تقع البئر؟ وعلى أي مسافة من كل منزل؟'},
{bet:{"q": "Le puits est à combien de chaque maison ?", "qAr": "على أي بعد البئر من كل منزل؟", "o": [["10 km", "10 km"], ["5 km", "5 km"]], "cap": "Milieu de l’hypoténuse : 10 ÷ 2 = 5 km.", "capAr": "منتصف الوتر: 10 ÷ 2 = 5 km."},id:'maths-2ac-triangle-rectangle-cercle',title:'Triangle rectangle et cercle',ar:'المثلث القائم الزاوية والدائرة',ill:'maisons',
 key:{q:'Le point à égale distance des trois sommets est l’intersection des :',o:['hauteurs','médiatrices','médianes'],a:1,h:'Pense au puits des trois villages.'},
 hook:'Trois maisons forment un triangle rectangle. Le grand côté, l’hypoténuse, mesure 10 km. On veut un puits à la même distance des trois maisons. Où tombe-t-il ? Et à combien de kilomètres de chaque maison ?',
 hookAr:'ثلاثة منازل تكوّن مثلثا قائم الزاوية. الضلع الأطول، أي الوتر، طوله 10 km. نريد بئرا على نفس المسافة من المنازل الثلاثة. أين تقع؟ وكم كيلومترا تبعد عن كل منزل؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse.',v:true,h:'L’hypoténuse est un diamètre de ce cercle.'},
   {s:'Si un côté d’un triangle est un diamètre de son cercle circonscrit, le triangle est rectangle.',v:true,h:'Si [BC] est un diamètre et A un point du cercle, l’angle en A est droit.'},
   {s:'Dans un triangle rectangle, la médiane relative à l’hypoténuse mesure le double de l’hypoténuse.',v:false,h:'Elle mesure la moitié de l’hypoténuse : c’est un rayon du cercle.'}]},
  {t:'num',title:'Exercice',q:'L’hypoténuse d’un triangle rectangle mesure 13 cm. Quel est le rayon de son cercle circonscrit, en cm ?',
   ans:6.5,tol:0.01,unit:'cm',ph:'en cm',h:'L’hypoténuse est un diamètre : le rayon en est la moitié.'},
  {t:'qcm',title:'Je fais seul',q:'ABC est rectangle en A, M est le milieu de [BC] et BC = 8 cm. Alors AM mesure :',
   o:['4 cm','8 cm','16 cm'],a:0,h:'AM est la médiane relative à l’hypoténuse.'}],
 reveal:'Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse. Le puits est donc au milieu du grand côté, à 10 ÷ 2 = 5 km de chacune des trois maisons, même de celle qui est dans l’angle droit.',
 revealAr:'في المثلث القائم الزاوية، مركز الدائرة المحيطة هو منتصف الوتر. إذن البئر في منتصف الضلع الأطول، على بعد 10 ÷ 2 = 5 km من كل منزل من المنازل الثلاثة، حتى المنزل الذي في الزاوية القائمة.',
 cliff:'Une planche de 2,5 m sert à monter une brouette sur un camion. Au sol, elle avance de 2 m. Quel angle fait-elle avec le sol ? Sans rapporteur !',
 cliffAr:'لوح طوله 2,5 m يُستعمل لصعود عربة يدوية إلى شاحنة. على الأرض يتقدم 2 m. ما الزاوية التي يصنعها مع الأرض؟ دون منقلة!'},
{id:'maths-2ac-cosinus',chest:true,title:'Chapitre suivant : le cosinus',ar:'الفصل الموالي: جيب التمام',ill:'planche',
 key:{q:'Hypoténuse 10 km : le puits est à quelle distance de chaque maison ?',o:['10 km','5 km','20 km'],a:1,h:'Le milieu de l’hypoténuse.'},
 hook:'Une planche de 2,5 m sert à monter une brouette sur un camion. Au sol, elle avance de 2 m. Quel angle fait la planche avec le sol ? On n’a pas de rapporteur, seulement les deux longueurs.',
 hookAr:'لوح طوله 2,5 m يُستعمل لصعود عربة يدوية إلى شاحنة. على الأرض يتقدم 2 m. ما الزاوية التي يصنعها اللوح مع الأرض؟ ليست لدينا منقلة، فقط الطولان.'}
  ],
  audio: ['audio/g2ac-bab1.mp3','audio/g2ac-bab2.mp3','audio/g2ac-bab3.mp3','audio/g2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le symétrique d’un segment est un segment de même longueur.": "مماثل قطعة هو قطعة لها نفس الطول.",
"La symétrie axiale conserve les longueurs.": "التماثل المحوري يحافظ على الأطوال.",
"La symétrie axiale change la mesure des angles.": "التماثل المحوري يغيّر قياس الزوايا.",
"Elle conserve aussi les angles : on plie, on ne déforme pas.": "يحافظ أيضا على الزوايا: نطوي ولا نشوّه.",
"Un point de l’axe est son propre symétrique.": "كل نقطة من المحور هي مماثلة نفسها.",
"Quand on plie le long de l’axe, ce point ne bouge pas.": "عندما نطوي على طول المحور لا تتحرك هذه النقطة.",
"Le point A est à 3,5 cm de l’axe (d). Quelle est la distance AA′ entre A et son symétrique, en cm ?": "النقطة A تبعد عن المحور (d) بـ 3,5 cm. ما المسافة AA′ بين A ومماثلتها بالسنتيمتر؟",
"A′ est de l’autre côté, à la même distance de l’axe : 3,5 + 3,5.": "A′ في الجهة الأخرى وعلى نفس المسافة من المحور: 3,5 + 3,5.",
"Les points situés à la même distance de A et de B forment :": "النقط التي تبعد بنفس المسافة عن A و B تكوّن:",
"Le milieu en fait partie, mais il n’est pas seul : pense à une droite.": "المنتصف واحد منها لكنه ليس وحده: فكّر في مستقيم.",
"la médiatrice de [AB]": "واسط [AB]",
"seulement le milieu de [AB]": "منتصف [AB] فقط",
"le cercle de diamètre [AB]": "الدائرة التي قطرها [AB]",
"A est à 3,5 cm de l’axe. La distance AA′ est :": "A تبعد عن المحور بـ 3,5 cm. المسافة AA′ هي:",
"A′ est à 3,5 cm de l’autre côté.": "A′ على بعد 3,5 cm في الجهة الأخرى.",
"Les trois médiatrices d’un triangle passent par un même point.": "واسطات المثلث الثلاثة تمر من نفس النقطة.",
"Elles sont concourantes : c’est le centre du cercle circonscrit.": "إنها متلاقية: نقطة تلاقيها مركز الدائرة المحيطة.",
"Le centre du cercle circonscrit est toujours à l’intérieur du triangle.": "مركز الدائرة المحيطة يوجد دائما داخل المثلث.",
"Dans un triangle avec un angle obtus, il est à l’extérieur.": "في مثلث له زاوية منفرجة يكون خارجه.",
"Une hauteur passe par un sommet et est perpendiculaire au côté opposé.": "الارتفاع يمر من رأس ويكون عموديا على الضلع المقابل.",
"La hauteur part d’un sommet et arrive à angle droit sur le côté d’en face.": "الارتفاع ينطلق من رأس ويصل بزاوية قائمة إلى الضلع المقابل.",
"Range les étapes pour trouver la place du puits.": "رتّب مراحل إيجاد مكان البئر.",
"Chaque médiatrice donne les points à égale distance de deux villages.": "كل واسط يعطي النقط التي تبعد بنفس المسافة عن قريتين.",
"Tracer la médiatrice de [AB]": "ارسم واسط [AB]",
"Tracer la médiatrice de [BC]": "ارسم واسط [BC]",
"Marquer leur point d’intersection O": "عيّن نقطة تقاطعهما O",
"Vérifier que OA = OB = OC": "تحقق أن OA = OB = OC",
"Le point à égale distance des trois sommets d’un triangle est le centre du cercle :": "النقطة التي تبعد بنفس المسافة عن رؤوس المثلث الثلاثة هي مركز الدائرة:",
"Ce cercle passe par les trois sommets.": "هذه الدائرة تمر من الرؤوس الثلاثة.",
"circonscrit au triangle": "المحيطة بالمثلث",
"de diamètre [AB]": "التي قطرها [AB]",
"qui touche les trois côtés": "التي تمس الأضلاع الثلاثة",
"Le point à égale distance des trois sommets est l’intersection des :": "النقطة التي تبعد بنفس المسافة عن الرؤوس الثلاثة هي نقطة تقاطع:",
"Pense au puits des trois villages.": "فكّر في بئر القرى الثلاث.",
"hauteurs": "الارتفاعات",
"médiatrices": "الواسطات",
"médianes": "المتوسطات",
"Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse.": "في المثلث القائم، مركز الدائرة المحيطة هو منتصف الوتر.",
"L’hypoténuse est un diamètre de ce cercle.": "الوتر قطر لهذه الدائرة.",
"Si un côté d’un triangle est un diamètre de son cercle circonscrit, le triangle est rectangle.": "إذا كان ضلع مثلث قطرا لدائرته المحيطة فالمثلث قائم.",
"Si [BC] est un diamètre et A un point du cercle, l’angle en A est droit.": "إذا كان [BC] قطرا و A نقطة من الدائرة فالزاوية عند A قائمة.",
"Dans un triangle rectangle, la médiane relative à l’hypoténuse mesure le double de l’hypoténuse.": "في المثلث القائم، المتوسط المتعلق بالوتر طوله ضعف الوتر.",
"Elle mesure la moitié de l’hypoténuse : c’est un rayon du cercle.": "طوله نصف الوتر: إنه شعاع الدائرة.",
"L’hypoténuse d’un triangle rectangle mesure 13 cm. Quel est le rayon de son cercle circonscrit, en cm ?": "وتر مثلث قائم طوله 13 cm. ما شعاع دائرته المحيطة بالسنتيمتر؟",
"L’hypoténuse est un diamètre : le rayon en est la moitié.": "الوتر قطر: الشعاع نصفه.",
"ABC est rectangle en A, M est le milieu de [BC] et BC = 8 cm. Alors AM mesure :": "ABC قائم في A و M منتصف [BC] و BC = 8 cm. إذن طول AM هو:",
"AM est la médiane relative à l’hypoténuse.": "AM هو المتوسط المتعلق بالوتر.",
"Hypoténuse 10 km : le puits est à quelle distance de chaque maison ?": "الوتر 10 km: على أي بعد يوجد البئر من كل منزل؟",
"Le milieu de l’hypoténuse.": "منتصف الوتر."
});
