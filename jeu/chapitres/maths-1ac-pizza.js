/* Carte de chapitre « الباب الموالي » · Maths 1AC · La pizza de la classe (nombres décimaux, fractions égales, angles, puis la somme des angles du triangle).
   Les trois portes et le coffre : leçons Pro (créée le 13 décembre ; porte 3, les angles, depuis le 14 décembre), sans « url ».
   Fil rouge : la fête de la classe : deux bouteilles de jus, deux pizzas, les parts égales, puis une part triangulaire.
   Valeurs vérifiées par test/verif-maths-1ac-pizza.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-1ac-pizza',
  storageKey: 'bab_mowali_maths1ac_pizza_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 1AC · La fête de la classe',
  kickerAr: 'الرياضيات · الأولى إعدادي · حفلة القسم',
  levelLabel: 'Les 1APIC ensemble', levelLabelAr: 'تلاميذ الأولى إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'La somme des angles d’un triangle',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: { donePct: [83, 58, 29], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    var B=function(x,lvl,lab,c){return '<path d="M'+(x+14)+' 22 h20 v14 l10 12 v84 a6 6 0 0 1 -6 6 h-38 a6 6 0 0 1 -6 -6 v-84 l10 -12 z" fill="none" stroke="#f2eff9" stroke-width="2"/>'+
      '<rect x="'+(x+6)+'" y="'+(138-lvl)+'" width="36" height="'+lvl+'" fill="'+c+'" fill-opacity=".55"/>'+T(x+24,154,lab,c,12,1)};
    var P=function(cx,cy,n,k,c){var s='<circle cx="'+cx+'" cy="'+cy+'" r="44" fill="#2f2942" stroke="#ffcf5c" stroke-width="2"/>';
      for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+44*Math.cos(a)).toFixed(1)+'" y2="'+(cy+44*Math.sin(a)).toFixed(1)+'" stroke="#ffcf5c"/>'}
      var a1=-Math.PI/2,a2=-Math.PI/2+k*2*Math.PI/n;
      s+='<path d="M'+cx+' '+cy+' L'+(cx+44*Math.cos(a1)).toFixed(1)+' '+(cy+44*Math.sin(a1)).toFixed(1)+' A44 44 0 '+(k*2>n?1:0)+' 1 '+(cx+44*Math.cos(a2)).toFixed(1)+' '+(cy+44*Math.sin(a2)).toFixed(1)+' Z" fill="'+c+'" fill-opacity=".55"/>';return s};
    return {
 jus:'<svg class="illu" '+W+'>'+B(60,88,'1,75 L','#ffcf5c')+B(190,92,'1,8 L','#6ccdb6')+
  '<g class="scn-pre a-pulse">'+T(160,60,'?','#f27b60',22,1)+'</g>'+'<g class="scn-pre">'+T(160,84,'« 75 > 8 »','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(160,56,'1,80','#ffcf5c',12,1)+T(160,72,'>','#ffcf5c',12,1)+T(160,88,'1,75','#ffcf5c',12,1)+'</g>'+'</svg>',
 pizzas:'<svg class="illu" '+W+'>'+P(80,74,6,3,'#e371cb')+P(240,74,2,1,'#9b92dc')+
  T(80,142,'Adam : 3 parts sur 6','#e371cb',11,1)+T(240,142,'Nora : 1 part sur 2','#9b92dc',11,1)+'<g class="scn-pre a-pulse">'+T(160,78,'?','#f27b60',22,1)+'</g>'+'<g class="scn-rev">'+T(160,78,'=','#ffcf5c',22,1)+T(160,100,'3/6 = 1/2','#ffcf5c',11,1)+'</g>'+'</svg>',
 parts:'<svg class="illu" '+W+'>'+P(110,78,8,1,'#6ccdb6')+
  '<path d="M110 78 m0 -22 a22 22 0 0 1 15.6 6.4" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(230,60,'8 parts égales','#f2eff9',13,1)+T(230,84,'angle au centre','#aaa3bf',11)+'<g class="scn-pre">'+T(230,106,'de chaque part ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(230,106,'360 ÷ 8 = 45° : aigu','#ffcf5c',11,1)+'</g>'+'</svg>',
 triangle:'<svg class="illu" '+W+'>'+
  '<polygon points="160,20 110,140 210,140" fill="#ffcf5c" fill-opacity=".35" stroke="#ffcf5c" stroke-width="2"/>'+
  T(160,62,'45°','#f2eff9',12,1)+T(128,132,'?','#f27b60',14,1)+T(192,132,'?','#f27b60',14,1)+
  T(262,70,'les deux angles','#aaa3bf',11)+T(262,88,'du bas sont égaux','#aaa3bf',11)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "La bouteille qui contient le plus de jus :", "qAr": "القنينة التي فيها عصير أكثر:", "o": [["1,75 L, car 75 > 8", "1,75 L، لأن 75 أكبر من 8"], ["1,8 L", "1,8 L"]], "cap": "1,8 = 1,80 : 8 dixièmes contre 7.", "capAr": "1,8 = 1,80: 8 أعشار مقابل 7."},id:'maths-1ac-nombres-decimaux',title:'Les nombres décimaux',ar:'الأعداد العشرية',ill:'jus',
 hook:'Pour la fête de la classe, il reste deux bouteilles de jus : l’une contient 1,75 L, l’autre 1,8 L. Karim prend la première : « Elle en a plus, 75 c’est plus que 8 ! ». A-t-il raison ?',
 hookAr:'لحفلة القسم بقيت قنينتان من العصير: إحداهما فيها 1,75 L، والأخرى 1,8 L. يأخذ كريم الأولى: «فيها أكثر، 75 أكبر من 8!». هل هو محق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'2,5 = 2,50.',v:true,h:'On peut ajouter un zéro à la fin de la partie décimale.'},
   {s:'0,7 < 0,65.',v:false,h:'0,70 > 0,65 : 70 centièmes contre 65 centièmes.'},
   {s:'3,09 < 3,1.',v:true,h:'3,09 = 3 + 9 centièmes et 3,1 = 3 + 10 centièmes.'}]},
  {t:'num',title:'Exercice',q:'Quel nombre décimal est exactement au milieu de 2,4 et 2,5 ?',
   ans:2.45,tol:0.001,unit:'',ph:'2,…',h:'Écris 2,40 et 2,50 : le milieu a deux chiffres après la virgule.'},
  {t:'qcm',title:'Je fais seul',q:'Le plus grand de ces nombres est :',
   o:['0,9','0,89','0,099'],a:0,h:'Compare les dixièmes : 9, 8 et 0.'}],
 reveal:'Karim se trompe. Les parties entières sont égales (1). On compare ensuite les dixièmes : 1,75 a 7 dixièmes, 1,8 en a 8. Avec deux chiffres : 1,80 > 1,75. La deuxième bouteille contient plus de jus.',
 revealAr:'كريم مخطئ. الجزءان الصحيحان متساويان (1). نقارن بعد ذلك الأعشار: في 1,75 سبعة أعشار، وفي 1,8 ثمانية. وبرقمين: 1,80 > 1,75. القنينة الثانية فيها عصير أكثر.',
 cliff:'Deux pizzas identiques. Adam coupe la sienne en 6 et mange 3 parts. Nora coupe la sienne en 2 et mange 1 part. Qui a mangé le plus ?',
 cliffAr:'بيتزا متماثلتان. قطع آدم بيتزاه إلى 6 أجزاء وأكل 3. وقطعت نورة بيتزاها إلى جزأين وأكلت جزءا واحدا. من أكل أكثر؟'},
{bet:{"q": "Qui a mangé le plus de pizza ?", "qAr": "من أكل بيتزا أكثر؟", "o": [["Adam : 3 parts", "آدم: 3 أجزاء"], ["Nora", "نورة"], ["autant tous les deux", "الاثنان بالتساوي"]], "cap": "3/6 = 1/2 : autant. Les parts d’Adam sont trois fois plus petites.", "capAr": "3/6 = 1/2: بالتساوي. أجزاء آدم أصغر بثلاث مرات."},id:'maths-1ac-fractions-egales',title:'Les fractions égales',ar:'الكسور المتساوية',ill:'pizzas',
 key:{q:'La bouteille qui contient le plus de jus est :',o:['1,8 L','1,75 L','les deux pareil'],a:0,h:'1,80 > 1,75.'},
 hook:'Deux pizzas identiques. Adam coupe la sienne en 6 parts égales et en mange 3. Nora coupe la sienne en 2 et en mange 1. Adam dit : « J’ai mangé plus, j’ai 3 parts ! ». Qui a mangé le plus ?',
 hookAr:'بيتزا متماثلتان. قطع آدم بيتزاه إلى 6 أجزاء متساوية وأكل 3. وقطعت نورة بيتزاها إلى جزأين وأكلت جزءا واحدا. قال آدم: «أكلت أكثر، عندي 3 أجزاء!». من أكل أكثر؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'2/4 = 1/2.',v:true,h:'On divise le numérateur et le dénominateur par 2.'},
   {s:'3/5 = 6/10.',v:true,h:'On multiplie le numérateur et le dénominateur par 2.'},
   {s:'2/3 = 3/4, car on a ajouté 1 en haut et en bas.',v:false,h:'Ajouter le même nombre change la fraction ; il faut multiplier ou diviser.'}]},
  {t:'num',title:'Exercice',q:'Complète : 3/4 = ?/12.',
   ans:9,tol:0.001,unit:'',ph:'numérateur',h:'4 × 3 = 12, donc on multiplie aussi 3 par 3.'},
  {t:'qcm',title:'Je fais seul',q:'La fraction 8/12 simplifiée au maximum est :',
   o:['2/3','4/6','3/4'],a:0,h:'On divise 8 et 12 par 4.'}],
 reveal:'Ils ont mangé autant. 3/6 = 1/2, car 3 ÷ 3 = 1 et 6 ÷ 3 = 2. Adam a plus de parts, mais chacune est trois fois plus petite.',
 revealAr:'أكلا القدر نفسه. 3/6 = 1/2، لأن 3 ÷ 3 = 1 و 6 ÷ 3 = 2. عند آدم أجزاء أكثر، لكن كل جزء أصغر بثلاث مرات.',
 cliff:'La troisième pizza est coupée en 8 parts égales, depuis le centre. Quel angle fait chaque part au centre ?',
 cliffAr:'البيتزا الثالثة مقطوعة إلى 8 أجزاء متساوية انطلاقا من المركز. ما قياس زاوية كل جزء عند المركز؟'},
{bet:{"q": "Chaque part de la pizza de 8 parts fait :", "qAr": "كل جزء من البيتزا ذات 8 أجزاء زاويته:", "o": [["8°", "8°"], ["45°", "45°"], ["90°", "90°"]], "cap": "360 ÷ 8 = 45° : un angle aigu.", "capAr": "360 ÷ 8 = 45°: زاوية حادة."},id:'maths-1ac-angles',title:'Les angles',ar:'الزوايا',ill:'parts',
 key:{q:'Complète : 3/4 = ?/12.',o:['9','3','12'],a:0,h:'On multiplie 3 et 4 par 3.'},
 hook:'La troisième pizza est coupée en 8 parts égales, toutes depuis le centre. Le tour complet fait 360°. Quel angle fait chaque part au centre ? Est-ce un angle aigu, droit ou obtus ?',
 hookAr:'البيتزا الثالثة مقطوعة إلى 8 أجزاء متساوية، كلها من المركز. الدورة الكاملة 360°. ما قياس زاوية كل جزء عند المركز؟ هل هي حادة أم قائمة أم منفرجة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Un angle droit mesure 90°.',v:true,h:'C’est le coin d’une feuille.'},
   {s:'Un angle aigu mesure plus de 90°.',v:false,h:'Un angle aigu mesure moins de 90° ; plus de 90°, il est obtus.'},
   {s:'Un angle plat mesure 180°.',v:true,h:'Ses deux côtés forment une ligne droite.'}]},
  {t:'num',title:'Exercice',q:'Une pizza est coupée en 6 parts égales depuis le centre. Quel angle fait chaque part, en degrés ?',
   ans:60,tol:0.01,unit:'°',ph:'en degrés',h:'360 ÷ 6.'},
  {t:'qcm',title:'Je fais seul',q:'Un angle de 120° est :',
   o:['obtus','aigu','droit'],a:0,h:'Il est entre 90° et 180°.'}],
 reveal:'Le tour complet fait 360°, partagé en 8 parts égales : 360 ÷ 8 = 45°. Chaque part fait un angle de 45° au centre, plus petit qu’un angle droit : c’est un angle aigu.',
 revealAr:'الدورة الكاملة 360°، مقسمة إلى 8 أجزاء متساوية: 360 ÷ 8 = 45°. كل جزء يصنع عند المركز زاوية 45°، أصغر من الزاوية القائمة: إنها زاوية حادة.',
 cliff:'Une part de pizza est un triangle : l’angle du centre fait 45°, et les deux autres angles sont égaux. Combien mesure chacun d’eux ?',
 cliffAr:'جزء البيتزا مثلث: زاوية المركز 45°، والزاويتان الأخريان متساويتان. كم قياس كل واحدة منهما؟'},
{id:'maths-1ac-somme-angles',chest:true,title:'Chapitre suivant : les angles du triangle',ar:'الفصل الموالي: زوايا المثلث',ill:'triangle',
 key:{q:'Une pizza coupée en 8 parts égales : chaque part fait au centre un angle de :',o:['45°','8°','90°'],a:0,h:'360 ÷ 8.'},
 hook:'Une part de pizza a la forme d’un triangle : l’angle au centre fait 45°, et les deux angles du bord sont égaux. Combien mesure chacun d’eux ? Pour le savoir, il faut connaître un secret que partagent tous les triangles.',
 hookAr:'جزء البيتزا على شكل مثلث: زاوية المركز 45°، وزاويتا الحافة متساويتان. كم قياس كل واحدة منهما؟ لمعرفة ذلك يجب أن نعرف سرا تشترك فيه كل المثلثات.'}
  ],
  audio: ['audio/p1ac-bab1.mp3','audio/p1ac-bab2.mp3','audio/p1ac-bab3.mp3','audio/p1ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"On peut ajouter un zéro à la fin de la partie décimale.": "يمكن إضافة صفر في آخر الجزء العشري.",
"0,70 > 0,65 : 70 centièmes contre 65 centièmes.": "0,70 > 0,65: سبعون جزءا من مئة مقابل خمسة وستين.",
"3,09 = 3 + 9 centièmes et 3,1 = 3 + 10 centièmes.": "3,09 = 3 + 9 أجزاء من مئة، و 3,1 = 3 + 10 أجزاء من مئة.",
"Quel nombre décimal est exactement au milieu de 2,4 et 2,5 ?": "ما العدد العشري الذي يوجد تماما في منتصف 2,4 و 2,5؟",
"Écris 2,40 et 2,50 : le milieu a deux chiffres après la virgule.": "اكتب 2,40 و 2,50: المنتصف له رقمان بعد الفاصلة.",
"Le plus grand de ces nombres est :": "أكبر هذه الأعداد هو:",
"Compare les dixièmes : 9, 8 et 0.": "قارن الأجزاء من عشرة: 9 و 8 و 0.",
"La bouteille qui contient le plus de jus est :": "القارورة التي فيها أكثر عصير هي:",
"les deux pareil": "الاثنتان متساويتان",
"On divise le numérateur et le dénominateur par 2.": "نقسم البسط والمقام على 2.",
"On multiplie le numérateur et le dénominateur par 2.": "نضرب البسط والمقام في 2.",
"2/3 = 3/4, car on a ajouté 1 en haut et en bas.": "2/3 = 3/4، لأننا أضفنا 1 في الأعلى والأسفل.",
"Ajouter le même nombre change la fraction ; il faut multiplier ou diviser.": "إضافة نفس العدد تغيّر الكسر؛ يجب الضرب أو القسمة.",
"Complète : 3/4 = ?/12.": "أكمل: 3/4 = ?/12.",
"4 × 3 = 12, donc on multiplie aussi 3 par 3.": "4 × 3 = 12، إذن نضرب 3 أيضا في 3.",
"La fraction 8/12 simplifiée au maximum est :": "الكسر 8/12 بعد اختزاله إلى أقصى حد هو:",
"On divise 8 et 12 par 4.": "نقسم 8 و 12 على 4.",
"On multiplie 3 et 4 par 3.": "نضرب 3 و 4 في 3.",
"Un angle droit mesure 90°.": "قياس الزاوية القائمة 90°.",
"C’est le coin d’une feuille.": "إنها ركن الورقة.",
"Un angle aigu mesure plus de 90°.": "قياس الزاوية الحادة أكبر من 90°.",
"Un angle aigu mesure moins de 90° ; plus de 90°, il est obtus.": "الزاوية الحادة أصغر من 90°؛ إذا كانت أكبر من 90° فهي منفرجة.",
"Un angle plat mesure 180°.": "قياس الزاوية المستقيمية 180°.",
"Ses deux côtés forment une ligne droite.": "ضلعاها يكوّنان خطا مستقيما.",
"Une pizza est coupée en 6 parts égales depuis le centre. Quel angle fait chaque part, en degrés ?": "بيتزا مقسمة إلى 6 أجزاء متساوية انطلاقا من المركز. ما قياس زاوية كل جزء بالدرجات؟",
"Un angle de 120° est :": "زاوية قياسها 120° هي:",
"Il est entre 90° et 180°.": "قياسها بين 90° و 180°.",
"obtus": "منفرجة",
"aigu": "حادة",
"droit": "قائمة",
"Une pizza coupée en 8 parts égales : chaque part fait au centre un angle de :": "بيتزا مقسمة إلى 8 أجزاء متساوية: زاوية كل جزء عند المركز هي:"
});
