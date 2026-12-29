/* Carte de chapitre « الباب الموالي » · PC 2AC · La chambre de Salma (propagation, réflexion, ombre et pénombre, puis les lentilles).
   Toutes les portes et le coffre : leçons Pro (créée le 14 décembre).
   Fil rouge : Salma joue avec la lumière dans sa chambre : l’ombre d’une balle, un laser sur le miroir, deux lampes, puis une loupe au soleil.
   Valeurs vérifiées par test/verif-pc-2ac-chambre.mjs (formules des leçons Pro). Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-2ac-chambre',
  storageKey: 'bab_mowali_pc2ac_chambre_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 2AC · La chambre de Salma',
  kickerAr: 'الفيزياء والكيمياء · الثانية إعدادي · غرفة سلمى',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Les lentilles minces',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [80, 51, 24], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 balle:'<svg class="illu" '+W+'>'+
  '<circle cx="30" cy="80" r="6" fill="#ffcf5c"/>'+
  '<path d="M30 80 L290 38 M30 80 L290 122" stroke="#ffcf5c" stroke-opacity=".45" stroke-width="1.2"/>'+
  '<circle cx="117" cy="80" r="14" fill="#9b92dc"/>'+
  '<rect x="288" y="20" width="6" height="120" fill="#aaa3bf" fill-opacity=".5"/><rect x="286" y="38" width="10" height="84" fill="#1e1a2b"/>'+
  T(30,104,'lampe','#ffcf5c',10)+T(117,112,'5 cm','#9b92dc',11,1)+T(74,148,'25 cm','#aaa3bf',10)+T(160,148,'75 cm jusqu’au mur','#aaa3bf',10)+'<g class="scn-pre a-pulse">'+T(250,82,'ombre ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(250,82,'15 cm','#ffcf5c',14,1)+'</g>'+'</svg>',
 miroir:'<svg class="illu" '+W+'>'+
  '<line x1="60" y1="130" x2="260" y2="130" stroke="#6ccdb6" stroke-width="4"/><line x1="160" y1="130" x2="160" y2="30" stroke="#aaa3bf" stroke-dasharray="4 4"/>'+
  '<line class="a-flow" x1="74" y1="80" x2="160" y2="130" stroke="#f27b60" stroke-width="2.5"/><line x1="160" y1="130" x2="246" y2="80" stroke="#f27b60" stroke-width="2.5" stroke-dasharray="6 4"/>'+
  '<path d="M110 130 A50 50 0 0 1 116 116" fill="none" stroke="#ffcf5c" stroke-width="1.5"/>'+
  T(98,124,'30°','#ffcf5c',11,1)+T(160,22,'normale','#aaa3bf',10)+T(70,72,'laser','#f27b60',11,1)+'<g class="scn-pre a-pulse">'+T(260,72,'?','#f27b60',14,1)+'</g>'+T(160,150,'miroir plan','#6ccdb6',11,1)+'<g class="scn-rev">'+T(258,64,'60° / normale','#ffcf5c',10,1)+T(262,78,'30° / miroir','#ffcf5c',10,1)+'</g>'+'</svg>',
 deux:'<svg class="illu" '+W+'>'+
  '<circle cx="34" cy="52" r="6" fill="#ffcf5c"/><circle cx="34" cy="108" r="6" fill="#ffcf5c"/>'+
  '<circle cx="140" cy="80" r="14" fill="#9b92dc"/>'+
  '<rect x="250" y="20" width="10" height="120" fill="#aaa3bf" fill-opacity=".35"/>'+
  '<rect x="250" y="46" width="10" height="26" fill="#2f2942" stroke="#aaa3bf" stroke-width=".8"/><rect x="250" y="88" width="10" height="26" fill="#2f2942" stroke="#aaa3bf" stroke-width=".8"/>'+
  T(34,36,'lampe 1','#ffcf5c',10)+T(34,130,'lampe 2','#ffcf5c',10)+'<g class="scn-pre a-pulse">'+T(290,64,'?','#f27b60',14,1)+'</g>'+'<g class="scn-pre a-pulse">'+T(290,106,'?','#f27b60',14,1)+'</g>'+'<g class="scn-pre">'+T(150,150,'combien d’ombres sur le mur ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(150,150,'2 ombres + pénombre','#ffcf5c',12,1)+'</g>'+'</svg>',
 loupe:'<svg class="illu" '+W+'>'+
  [40,64,88,112].map(function(y){return '<line x1="20" y1="'+y+'" x2="120" y2="'+y+'" stroke="#ffcf5c" stroke-width="1.5"/><line x1="120" y1="'+y+'" x2="220" y2="76" stroke="#ffcf5c" stroke-width="1.5" stroke-opacity=".7"/>'}).join('')+
  '<ellipse cx="120" cy="76" rx="8" ry="46" fill="#6ccdb6" fill-opacity=".35" stroke="#6ccdb6" stroke-width="2"/>'+
  '<circle cx="220" cy="76" r="5" fill="#f27b60"/>'+T(220,100,'F','#f27b60',13,1)+
  T(30,30,'soleil','#ffcf5c',10)+T(170,140,'f = 25 cm','#aaa3bf',12,1)+T(270,60,'ça chauffe !','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Si la balle se rapproche de la lampe, l’ombre :", "qAr": "إذا اقتربت الكرة من المصباح، الظل:", "o": [["rétrécit", "يصغر"], ["grandit", "يكبر"]], "cap": "Ligne droite : mur 3 fois plus loin, ombre 3 fois plus grande, 15 cm.", "capAr": "خط مستقيم: الجدار أبعد بثلاث مرات، الظل أكبر بثلاث مرات، 15 cm."},id:'pc-2ac-propagation-lumiere',title:'La propagation de la lumière',ar:'انتشار الضوء',ill:'balle',
 hook:'Dans sa chambre, Salma éclaire une balle de 5 cm avec une petite lampe. La balle est à 25 cm de la lampe, le mur à 75 cm. Quelle est la taille de l’ombre sur le mur ? Et si elle rapproche la balle de la lampe, l’ombre grandit-elle ou rétrécit-elle ?',
 hookAr:'في غرفتها تضيء سلمى كرة قطرها 5 cm بمصباح صغير. الكرة على بعد 25 cm من المصباح، والجدار على بعد 75 cm. ما قطر الظل على الجدار؟ وإذا قرّبت الكرة من المصباح، هل يكبر الظل أم يصغر؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Dans l’air, la lumière se propage en ligne droite.',v:true,h:'Milieu transparent et homogène : ligne droite.'},
   {s:'L’ombre portée est la partie sombre de la balle elle-même.',v:false,h:'Ça, c’est l’ombre propre ; l’ombre portée est sur le mur.'},
   {s:'Plus la balle est près de la lampe, plus son ombre est grande.',v:true,h:'Elle arrête un cône de lumière plus large.'}]},
  {t:'num',title:'Exercice',q:'Balle de 5 cm à 25 cm de la lampe, mur à 75 cm : quel est le diamètre de l’ombre portée ?',
   ans:15,tol:0.01,unit:'cm',ph:'en cm',h:'Le mur est 3 fois plus loin que la balle : 5 × 75 ÷ 25.'},
  {t:'qcm',title:'Je fais seul',q:'Salma recule la balle à 50 cm de la lampe (mur toujours à 75 cm). L’ombre mesure :',
   o:['7,5 cm','15 cm','2,5 cm'],a:0,h:'5 × 75 ÷ 50.'}],
 reveal:'La lumière va en ligne droite : l’ombre est un agrandissement de la balle. Le mur est 3 fois plus loin que la balle, donc l’ombre mesure 5 × 3 = 15 cm. Si la balle se rapproche de la lampe, l’ombre grandit.',
 revealAr:'الضوء ينتشر وفق خط مستقيم: الظل تكبير للكرة. الجدار أبعد من الكرة بثلاث مرات، إذن قطر الظل 5 × 3 = 15 cm. وإذا اقتربت الكرة من المصباح يكبر الظل.',
 cliff:'Son frère Youssef pointe un laser sur le miroir de l’armoire. Le rayon fait 30° avec le miroir. Il dit : « Le rayon réfléchi fera 30° avec la normale. » A-t-il raison ?',
 cliffAr:'أخوها يوسف يوجه ليزرا نحو مرآة الدولاب. الشعاع يصنع 30° مع المرآة. يقول: «الشعاع المنعكس سيصنع 30° مع الناظم». هل هو محق؟'},
{bet:{"q": "Le rayon réfléchi fait avec la normale :", "qAr": "الشعاع المنعكس يصنع مع الناظم:", "o": [["30°", "30°"], ["60°", "60°"]], "cap": "On mesure depuis la normale : 90 − 30 = 60°.", "capAr": "نقيس من الناظم: 90 − 30 = 60°."},id:'pc-2ac-reflexion-miroir-3d',title:'La réflexion et le miroir plan',ar:'انعكاس الضوء والمرآة المستوية',ill:'miroir',
 key:{q:'Balle de 5 cm à 25 cm d’une lampe, mur à 75 cm : l’ombre mesure',o:['15 cm','5 cm','1,7 cm'],a:0,h:'5 × 75 ÷ 25.'},
 hook:'Youssef pointe un laser sur le miroir de l’armoire. Le rayon fait 30° avec la surface du miroir. Il affirme : « Le rayon réfléchi fera 30° avec la normale. » A-t-il raison ? Où part le rayon ?',
 hookAr:'يوجه يوسف ليزرا نحو مرآة الدولاب. الشعاع يصنع 30° مع سطح المرآة. يقول: «الشعاع المنعكس سيصنع 30° مع الناظم». هل هو محق؟ أين يذهب الشعاع؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Les angles d’incidence et de réflexion se mesurent à partir de la normale.',v:true,h:'Pas à partir du miroir.'},
   {s:'Le rayon réfléchi part du même côté de la normale que le rayon incident.',v:false,h:'Il part de l’autre côté de la normale.'},
   {s:'L’image d’un point est derrière le miroir, à la même distance.',v:true,h:'Le miroir est l’axe de symétrie.'}]},
  {t:'num',title:'Exercice',q:'Le rayon fait 30° avec le miroir. Quel est l’angle d’incidence, mesuré depuis la normale ?',
   ans:60,tol:0.01,unit:'°',ph:'en degrés',h:'La normale est perpendiculaire au miroir : 90 − 30.'},
  {t:'qcm',title:'Je fais seul',q:'Salma se tient à 2 m du miroir. Son image est, par rapport à elle, à :',
   o:['4 m','2 m','1 m'],a:0,h:'2 m devant le miroir, 2 m derrière.'}],
 reveal:'Non. On mesure les angles depuis la normale : l’angle d’incidence vaut 90 − 30 = 60°. L’angle de réflexion est égal : 60°, de l’autre côté de la normale. Le rayon réfléchi fait donc 30° avec le miroir, pas avec la normale.',
 revealAr:'لا. نقيس الزوايا من الناظم: زاوية الورود 90 − 30 = 60°. وزاوية الانعكاس تساويها: 60°، في الجهة الأخرى من الناظم. إذن الشعاع المنعكس يصنع 30° مع المرآة، لا مع الناظم.',
 cliff:'Le soir, Salma allume deux petites lampes de chaque côté de la balle. Sur le mur, elle ne voit pas une ombre, mais plusieurs zones plus ou moins sombres. Combien ?',
 cliffAr:'في المساء تشعل سلمى مصباحين صغيرين من جهتي الكرة. على الجدار لا ترى ظلا واحدا، بل مناطق متفاوتة القتامة. كم عددها؟'},
{bet:{"q": "Avec deux lampes, sur le mur on voit :", "qAr": "بمصباحين نرى على الجدار:", "o": [["une seule ombre", "ظلا واحدا"], ["deux ombres", "ظلين"]], "cap": "Chaque lampe donne son ombre ; une seule lampe : pénombre.", "capAr": "كل مصباح يعطي ظله؛ ومصباح واحد فقط: شبه ظل."},id:'pc-2ac-ombre-penombre-3d',title:'L’ombre et la pénombre',ar:'الظل وشبه الظل',ill:'deux',
 key:{q:'Un rayon arrive avec un angle d’incidence de 60°. L’angle de réflexion vaut :',o:['60°','30°','120°'],a:0,h:'Réflexion = incidence.'},
 hook:'Le soir, Salma allume deux petites lampes placées à deux endroits différents, puis place la balle devant le mur. Elle voit deux taches sombres, et autour, des zones moins sombres. Pourquoi deux ombres ? Et pourquoi sous le néon de la classe, l’ombre de son stylo a-t-elle un bord flou ?',
 hookAr:'في المساء تشعل سلمى مصباحين صغيرين في مكانين مختلفين، ثم تضع الكرة أمام الجدار. ترى بقعتين قاتمتين، وحولهما مناطق أقل قتامة. لماذا ظلان؟ ولماذا يكون لظل قلمها تحت مصباح النيون في القسم حافة غير حادة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Une zone qui ne reçoit la lumière d’aucune source est dans l’ombre.',v:true,h:'Aucun rayon n’y arrive.'},
   {s:'La pénombre est totalement noire.',v:false,h:'Elle reçoit une partie de la lumière : elle est moins sombre que l’ombre.'},
   {s:'Une source étendue, comme un néon, donne une ombre entourée de pénombre.',v:true,h:'C’est comme beaucoup de petites lampes côte à côte.'}]},
  {t:'num',title:'Exercice',q:'Deux petites lampes éclairent la balle depuis deux endroits différents. Combien d’ombres portées de la balle voit-on sur le mur ?',
   ans:2,tol:0.001,unit:'',ph:'nombre d’ombres',h:'Chaque lampe donne sa propre ombre de la balle.'},
  {t:'qcm',title:'Je fais seul',q:'Une zone du mur éclairée par une seule des deux lampes est :',
   o:['dans la pénombre','dans l’ombre','en pleine lumière'],a:0,h:'Elle reçoit une partie de la lumière seulement.'}],
 reveal:'Chaque lampe donne son ombre : deux ombres. Une zone éclairée par une seule lampe est dans la pénombre ; une zone qu’aucune lampe n’éclaire est dans l’ombre. Le néon est une source étendue, comme une rangée de petites lampes : l’ombre est entourée de pénombre, d’où le bord flou.',
 revealAr:'كل مصباح يعطي ظله: ظلان. المنطقة التي يضيئها مصباح واحد فقط في شبه الظل، والمنطقة التي لا يضيئها أي مصباح في الظل. مصباح النيون منبع ممتد، كصف من مصابيح صغيرة: الظل محاط بشبه ظل، ولذلك تكون الحافة غير حادة.',
 cliff:'Dernière expérience : au soleil, Salma tient une loupe au-dessus d’une feuille. À 25 cm, un point très brillant apparaît et la feuille chauffe. Pourquoi juste à cette distance ?',
 cliffAr:'آخر تجربة: في الشمس تمسك سلمى عدسة مكبرة فوق ورقة. على بعد 25 cm تظهر نقطة لامعة جدا وتسخن الورقة. لماذا عند هذا البعد بالضبط؟'},
{id:'pc-2ac-lentilles',chest:true,title:'Chapitre suivant : les lentilles',ar:'الفصل الموالي: العدسات',ill:'loupe',
 key:{q:'Une zone éclairée par une seule des deux lampes est :',o:['dans la pénombre','dans l’ombre','en pleine lumière'],a:0,h:'Elle reçoit une partie de la lumière.'},
 hook:'Au soleil, Salma tient une loupe au-dessus d’une feuille. Quand la loupe est à 25 cm du papier, un point très brillant apparaît et la feuille commence à chauffer. Plus près ou plus loin, la tache est large et pâle. Que se passe-t-il à 25 cm ?',
 hookAr:'في الشمس تمسك سلمى عدسة مكبرة فوق ورقة. حين تكون العدسة على بعد 25 cm من الورق تظهر نقطة لامعة جدا وتبدأ الورقة في السخونة. وأقرب أو أبعد من ذلك تكون البقعة واسعة وباهتة. ماذا يحدث عند 25 cm؟'}
  ],
  audio: ['audio/mi2ac-bab1.mp3','audio/mi2ac-bab2.mp3','audio/mi2ac-bab3.mp3','audio/mi2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Dans l’air, la lumière se propage en ligne droite.": "في الهواء ينتشر الضوء في خط مستقيم.",
"Milieu transparent et homogène : ligne droite.": "وسط شفاف ومتجانس: خط مستقيم.",
"L’ombre portée est la partie sombre de la balle elle-même.": "الظل المحمول هو الجزء المظلم من الكرة نفسها.",
"Ça, c’est l’ombre propre ; l’ombre portée est sur le mur.": "ذاك هو الظل الخاص؛ الظل المحمول على الحائط.",
"Plus la balle est près de la lampe, plus son ombre est grande.": "كلما اقتربت الكرة من المصباح كبر ظلها.",
"Elle arrête un cône de lumière plus large.": "توقف مخروطا أوسع من الضوء.",
"Balle de 5 cm à 25 cm de la lampe, mur à 75 cm : quel est le diamètre de l’ombre portée ?": "كرة قطرها 5 cm على بعد 25 cm من المصباح، والحائط على بعد 75 cm: ما قطر الظل المحمول؟",
"Le mur est 3 fois plus loin que la balle : 5 × 75 ÷ 25.": "الحائط أبعد بـ 3 مرات من الكرة: 5 × 75 ÷ 25.",
"Salma recule la balle à 50 cm de la lampe (mur toujours à 75 cm). L’ombre mesure :": "سلمى تُبعد الكرة إلى 50 cm من المصباح (الحائط دائما على 75 cm). الظل يقيس:",
"Balle de 5 cm à 25 cm d’une lampe, mur à 75 cm : l’ombre mesure": "كرة قطرها 5 cm على بعد 25 cm من مصباح، والحائط على 75 cm: الظل يقيس",
"Les angles d’incidence et de réflexion se mesurent à partir de la normale.": "زاويتا الورود والانعكاس تقاسان انطلاقا من المنظمي.",
"Pas à partir du miroir.": "وليس انطلاقا من المرآة.",
"Le rayon réfléchi part du même côté de la normale que le rayon incident.": "الشعاع المنعكس ينطلق من نفس جهة المنظمي التي جاء منها الشعاع الوارد.",
"Il part de l’autre côté de la normale.": "ينطلق من الجهة الأخرى للمنظمي.",
"L’image d’un point est derrière le miroir, à la même distance.": "صورة نقطة توجد خلف المرآة، على نفس المسافة.",
"Le miroir est l’axe de symétrie.": "المرآة هي محور التماثل.",
"Le rayon fait 30° avec le miroir. Quel est l’angle d’incidence, mesuré depuis la normale ?": "الشعاع يكوّن 30° مع المرآة. ما زاوية الورود المقاسة من المنظمي؟",
"La normale est perpendiculaire au miroir : 90 − 30.": "المنظمي عمودي على المرآة: 90 − 30.",
"Salma se tient à 2 m du miroir. Son image est, par rapport à elle, à :": "سلمى تقف على بعد 2 m من المرآة. صورتها بالنسبة لها على بعد:",
"2 m devant le miroir, 2 m derrière.": "2 m أمام المرآة، و 2 m خلفها.",
"Un rayon arrive avec un angle d’incidence de 60°. L’angle de réflexion vaut :": "يصل شعاع بزاوية ورود 60°. زاوية الانعكاس تساوي:",
"Réflexion = incidence.": "الانعكاس = الورود.",
"Une zone qui ne reçoit la lumière d’aucune source est dans l’ombre.": "المنطقة التي لا تتلقى الضوء من أي منبع توجد في الظل.",
"Aucun rayon n’y arrive.": "لا يصلها أي شعاع.",
"La pénombre est totalement noire.": "شبه الظل مظلم تماما.",
"Elle reçoit une partie de la lumière : elle est moins sombre que l’ombre.": "يتلقى جزءا من الضوء: هو أقل ظلمة من الظل.",
"Une source étendue, comme un néon, donne une ombre entourée de pénombre.": "المنبع الممتد، مثل النيون، يعطي ظلا يحيط به شبه ظل.",
"C’est comme beaucoup de petites lampes côte à côte.": "إنه مثل مصابيح صغيرة كثيرة متجاورة.",
"Deux petites lampes éclairent la balle depuis deux endroits différents. Combien d’ombres portées de la balle voit-on sur le mur ?": "مصباحان صغيران يضيئان الكرة من مكانين مختلفين. كم ظلا محمولا للكرة نرى على الحائط؟",
"Chaque lampe donne sa propre ombre de la balle.": "كل مصباح يعطي ظله الخاص للكرة.",
"Une zone du mur éclairée par une seule des deux lampes est :": "منطقة من الحائط يضيئها مصباح واحد فقط من الاثنين هي:",
"Elle reçoit une partie de la lumière seulement.": "تتلقى جزءا فقط من الضوء.",
"dans la pénombre": "في شبه الظل",
"dans l’ombre": "في الظل",
"en pleine lumière": "في الضوء الكامل",
"Une zone éclairée par une seule des deux lampes est :": "منطقة يضيئها مصباح واحد فقط من الاثنين هي:",
"Elle reçoit une partie de la lumière.": "تتلقى جزءا من الضوء."
});
