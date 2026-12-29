/* Carte de chapitre « الباب الموالي » · Maths · 1AC · La place du douar.
   Portes : leçons Pro. Coffre : la leçon Pro suivante, périmètre et aire (créée le 24 décembre).
   Valeurs vérifiées par test/verif-maths-1ac-douar.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "maths-1ac-douar",
  storageKey: "bab_mowali_maths1acdouar_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "Maths · 1AC · La place du douar",
  kickerAr: "الرياضيات · الأولى إعدادي · ساحة الدوار",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Périmètre et aire",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [80, 52, 24], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 maisons:'<svg class="illu" '+W+'>'+
  [[60,'A'],[260,'B']].map(function(h){var x=h[0];return '<path d="M'+(x-18)+' 112 v-22 l18 -16 l18 16 v22 z" fill="#9b92dc" fill-opacity=".4" stroke="#9b92dc" stroke-width="2"/>'+T(x,132,h[1],'#f2eff9',13,1)}).join('')+
  '<line x1="60" y1="116" x2="260" y2="116" stroke="#aaa3bf" stroke-width="2"/><circle cx="160" cy="116" r="4" fill="#ffcf5c"/>'+T(160,150,'AB = 8 m','#aaa3bf',11,1)+
  '<g class="scn-pre a-pulse">'+T(160,104,'I seul ?','#f27b60',12,1)+T(160,30,'Où mettre la fontaine ?','#f2eff9',13,1)+'</g>'+
  '<g class="scn-rev"><line class="a-flow" x1="160" y1="14" x2="160" y2="140" stroke="#6ccdb6" stroke-width="2" stroke-dasharray="6 4"/>'+
  '<circle cx="160" cy="40" r="4" fill="#6ccdb6"/><line x1="160" y1="40" x2="60" y2="112" stroke="#6ccdb6" stroke-dasharray="3 3"/><line x1="160" y1="40" x2="260" y2="112" stroke="#6ccdb6" stroke-dasharray="3 3"/>'+
  T(205,36,'M : MA = MB','#6ccdb6',12,1)+T(95,30,'médiatrice','#6ccdb6',11,1)+'</g>'+'</svg>',
 fontaine:'<svg class="illu" '+W+'>'+
  '<circle cx="160" cy="84" r="56" fill="#6ccdb6" fill-opacity=".15" stroke="#6ccdb6" stroke-width="2"/><circle class="a-pulse" cx="160" cy="84" r="4" fill="#f2eff9"/>'+
  '<path class="a-rise" d="M156 70 q4 -14 0 -26 M164 70 q-4 -14 0 -26" fill="none" stroke="#aaa3bf" stroke-width="1.5"/>'+
  '<line x1="160" y1="84" x2="216" y2="84" stroke="#ffcf5c" stroke-width="2.5"/>'+T(190,100,'r = 3 m','#ffcf5c',11,1)+
  '<g class="scn-pre a-pulse">'+T(270,30,'largeur ?','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev"><line x1="104" y1="84" x2="160" y2="84" stroke="#6ccdb6" stroke-width="2.5"/>'+T(160,156,'diamètre = 2 × 3 = 6 m','#6ccdb6',12,1)+'</g>'+'</svg>',
 portail:'<svg class="illu" '+W+'>'+
  '<path d="M60 130 L220 130 L270 40 L110 40 Z" fill="#9b92dc" fill-opacity=".2" stroke="#9b92dc" stroke-width="2.5"/>'+
  T(50,146,'A','#f2eff9',12,1)+T(228,146,'B','#f2eff9',12,1)+T(282,38,'C','#f2eff9',12,1)+T(100,34,'D','#f2eff9',12,1)+
  T(140,148,'AB = 5 m','#ffcf5c',11,1)+T(276,92,'BC = 3 m','#ffcf5c',11,1)+
  '<g class="scn-pre a-pulse">'+T(190,30,'DC = ?','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev">'+T(190,30,'DC = AB = 5 m','#6ccdb6',12,1)+'<line class="a-flow" x1="60" y1="130" x2="270" y2="40" stroke="#6ccdb6" stroke-dasharray="5 4"/><line x1="220" y1="130" x2="110" y2="40" stroke="#6ccdb6" stroke-dasharray="5 4"/><circle cx="165" cy="85" r="4" fill="#6ccdb6"/>'+T(165,104,'O','#6ccdb6',11,1)+'</g>'+'</svg>',
 potager:'<svg class="illu" '+W+'>'+
  '<rect x="55" y="45" width="210" height="90" fill="#6ccdb6" fill-opacity=".18" stroke="#ffcf5c" stroke-width="3" stroke-dasharray="8 4"/>'+
  [80,120,160,200,240].map(function(x){return '<path class="a-sway" d="M'+x+' 110 q-6 -14 0 -26 q6 12 0 26" fill="#6ccdb6"/>'}).join('')+
  T(160,38,'7 m','#f2eff9',12,1)+T(282,94,'3 m','#f2eff9',12,1)+T(160,154,'clôture : 7 × 3 = 21 m ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{id:"maths-1ac-mediatrice",title:"La médiatrice d’un segment",ar:"واسط قطعة",ill:"maisons",bet:{"q": "Pour être à égale distance de A et de B, la fontaine peut être :", "qAr": "لتكون النافورة على نفس المسافة من A و B يمكن وضعها:", "o": [["seulement au milieu I", "في المنتصف I فقط"], ["sur toute une droite", "على مستقيم كامل"]], "cap": "Tout point de la médiatrice de [AB] est à égale distance de A et de B.", "capAr": "كل نقطة من واسط [AB] تبعد بنفس المسافة عن A و B."},hook:"Sur la place du douar, deux maisons A et B sont à 8 m l’une de l’autre. On veut une fontaine à la même distance des deux maisons. Yassine dit : « Un seul endroit convient : le milieu de [AB]. » A-t-il raison ?",hookAr:"في ساحة الدوار، منزلان A و B تفصل بينهما 8 م. نريد نافورة على نفس المسافة من المنزلين. يقول ياسين: «مكان واحد فقط يصلح: منتصف [AB]». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "La médiatrice de [AB] est perpendiculaire à [AB] en son milieu.", "v": true, "h": "Elle coupe [AB] en son milieu et fait un angle droit avec [AB]."}, {"s": "Le milieu I est le seul point à égale distance de A et de B.", "v": false, "h": "Tous les points de la médiatrice le sont."}, {"s": "Si MA = MB, alors M est sur la médiatrice de [AB].", "v": true, "h": "Un point à la même distance de A et de B est toujours sur la médiatrice de [AB]."}]}, {"t": "num", "title": "Exercice", "q": "M est sur la médiatrice de [AB] et MA = 5 m. Combien mesure MB, en m ?", "ans": 5, "tol": 0.001, "unit": "m", "ph": "en m", "h": "Égale distance."}, {"t": "qcm", "title": "Je fais seul", "q": "I est le milieu de [AB] et AB = 8 m. AI mesure :", "o": ["4 m", "8 m", "16 m"], "a": 0, "h": "La moitié de AB."}],reveal:"Non. Le milieu I convient, mais il n’est pas seul : tous les points de la médiatrice de [AB], la droite perpendiculaire à [AB] en I, sont à égale distance de A et de B. La fontaine peut aller n’importe où sur cette droite.",revealAr:"لا. المنتصف I يصلح لكنه ليس وحده: كل نقط واسط [AB]، المستقيم العمودي على [AB] في I، تبعد بنفس المسافة عن A و B. يمكن وضع النافورة في أي مكان من هذا المستقيم.",cliff:"La fontaine est ronde, de rayon 3 m. Yassine dit : « Elle fait 3 m de large. » Quelle est vraiment sa largeur ?",cliffAr:"النافورة دائرية شعاعها 3 م. يقول ياسين: «عرضها 3 م». ما عرضها فعلا؟"},
{id:"maths-1ac-cercle",title:"Le cercle : rayon, diamètre, corde",ar:"الدائرة: الشعاع، القطر، الوتر",ill:"fontaine",bet:{"q": "La fontaine fait de large :", "qAr": "عرض النافورة:", "o": [["3 m", "3 م"], ["6 m", "6 م"], ["9 m", "9 م"]], "cap": "La largeur est le diamètre : 2 × 3 = 6 m.", "capAr": "العرض هو القطر: 2 × 3 = 6 م."},key:{"q": "M est sur la médiatrice de [AB] et MA = 5 m. MB =", "o": ["5 m", "10 m", "2,5 m"], "a": 0, "h": "Égale distance."},hook:"Au centre de la place, la fontaine est un cercle de rayon 3 m. Yassine veut acheter une bâche pour la couvrir et dit : « Elle fait 3 m de large. » Quelle est vraiment sa largeur ?",hookAr:"في وسط الساحة، النافورة دائرة شعاعها 3 م. يريد ياسين شراء غطاء لها ويقول: «عرضها 3 م». ما عرضها فعلا؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Le diamètre est égal au rayon.", "v": false, "h": "Le diamètre est le double du rayon."}, {"s": "Tous les rayons d’un cercle ont la même longueur.", "v": true, "h": "Le centre est à égale distance de chaque point du cercle."}, {"s": "Une corde est toujours plus courte ou égale au diamètre.", "v": true, "h": "Le diamètre est la plus longue corde."}]}, {"t": "num", "title": "Exercice", "q": "Quel est le diamètre d’un cercle de rayon 7 cm, en cm ?", "ans": 14, "tol": 0.001, "unit": "cm", "ph": "en cm", "h": "2 × rayon."}, {"t": "qcm", "title": "Je fais seul", "q": "Un cercle a un diamètre de 10 cm. Son rayon est :", "o": ["5 cm", "8 cm", "20 cm"], "a": 0, "h": "La moitié du diamètre."}],reveal:"Le rayon va du centre au bord : 3 m. La largeur traverse la fontaine en passant par le centre : c’est le diamètre, 2 × 3 = 6 m. Avec une bâche de 3 m, on ne couvre que la moitié.",revealAr:"الشعاع يذهب من المركز إلى الحافة: 3 م. العرض يقطع النافورة مارا بالمركز: إنه القطر، 2 × 3 = 6 م. بغطاء عرضه 3 م لا نغطي إلا النصف.",cliff:"Le portail de la coopérative est un parallélogramme ABCD avec AB = 5 m et BC = 3 m. Yassine dit : « DC = 3 m. » Combien mesure DC ?",cliffAr:"باب التعاونية متوازي أضلاع ABCD فيه AB = 5 م و BC = 3 م. يقول ياسين: «DC = 3 م». كم يقيس DC؟"},
{id:"maths-1ac-parallelogramme",title:"Le parallélogramme",ar:"متوازي الأضلاع",ill:"portail",bet:{"q": "Le côté DC mesure :", "qAr": "طول الضلع DC:", "o": [["3 m", "3 م"], ["5 m", "5 م"], ["8 m", "8 م"]], "cap": "Les côtés opposés sont égaux : DC = AB = 5 m.", "capAr": "الأضلاع المتقابلة متساوية: DC = AB = 5 م."},key:{"q": "Diamètre d’une fontaine de rayon 3 m :", "o": ["6 m", "3 m", "9 m"], "a": 0, "h": "2 × 3."},hook:"Le portail de la coopérative est un parallélogramme ABCD : AB = 5 m et BC = 3 m. Le menuisier doit couper la barre du haut [DC]. Yassine dit : « DC = 3 m, comme BC. » Combien mesure DC ?",hookAr:"باب التعاونية متوازي أضلاع ABCD: AB = 5 م و BC = 3 م. على النجار أن يقطع القضيب العلوي [DC]. يقول ياسين: «DC = 3 م، مثل BC». كم يقيس DC؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Dans un parallélogramme, les côtés opposés sont égaux.", "v": true, "h": "AB = DC et AD = BC."}, {"s": "Les diagonales d’un parallélogramme se coupent en leur milieu.", "v": true, "h": "O est le milieu de [AC] et de [BD]."}, {"s": "Deux angles voisins d’un parallélogramme sont égaux.", "v": false, "h": "Ils font 180° ensemble ; ce sont les angles opposés qui sont égaux."}]}, {"t": "num", "title": "Exercice", "q": "La diagonale AC mesure 10 dm et O est le centre du parallélogramme. Combien mesure AO, en dm ?", "ans": 5, "tol": 0.001, "unit": "dm", "ph": "en dm", "h": "O est le milieu de [AC]."}, {"t": "qcm", "title": "Je fais seul", "q": "Dans ce parallélogramme, l’angle A mesure 70°. L’angle B mesure :", "o": ["110°", "70°", "20°"], "a": 0, "h": "Angles voisins : 180°."}],reveal:"Non. [DC] est le côté opposé à [AB], pas à [BC] : dans un parallélogramme, les côtés opposés sont égaux, donc DC = AB = 5 m. Et ses diagonales se coupent en leur milieu O.",revealAr:"لا. [DC] هو الضلع المقابل لـ [AB] وليس لـ [BC]: في متوازي الأضلاع، الأضلاع المتقابلة متساوية، إذن DC = AB = 5 م. وقطراه يتقاطعان في منتصفهما O.",cliff:"Derrière la coopérative, un potager rectangulaire mesure 7 m sur 3 m. Pour la clôture, Yassine calcule 7 × 3 = 21 m. A-t-il raison ?",cliffAr:"خلف التعاونية بستان مستطيل أبعاده 7 م و 3 م. من أجل السياج يحسب ياسين 7 × 3 = 21 م. هل هو محق؟"},
{id:"maths-1ac-perimetre-aire",chest:true,title:"Chapitre suivant : périmètre et aire",ar:"الفصل الموالي: المحيط والمساحة",ill:"potager",key:{"q": "Parallélogramme : AB = 5 m, donc DC =", "o": ["5 m", "3 m", "8 m"], "a": 0, "h": "Côtés opposés égaux."},hook:"Derrière la coopérative, un potager rectangulaire mesure 7 m sur 3 m. Pour la clôture tout autour, Yassine calcule 7 × 3 = 21 m. Mais 7 × 3, n’est-ce pas plutôt ce qu’il faut pour couvrir le sol ? Combien de mètres de clôture faut-il vraiment ?",hookAr:"خلف التعاونية بستان مستطيل أبعاده 7 م و 3 م. من أجل السياج حوله يحسب ياسين 7 × 3 = 21 م. لكن أليس 7 × 3 هو ما نحتاجه لتغطية الأرض؟ كم مترا من السياج نحتاج فعلا؟"}
  ],
  audio: ["audio/gm1ac-bab1.mp3", "audio/gm1ac-bab2.mp3", "audio/gm1ac-bab3.mp3", "audio/gm1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La médiatrice de [AB] est perpendiculaire à [AB] en son milieu.": "واسط [AB] عمودي على [AB] في منتصفها.",
"Elle coupe [AB] en son milieu et fait un angle droit avec [AB].": "يقطع [AB] في منتصفها ويكوّن معها زاوية قائمة.",
"Le milieu I est le seul point à égale distance de A et de B.": "المنتصف I هو النقطة الوحيدة التي تبعد بنفس المسافة عن A و B.",
"Tous les points de la médiatrice le sont.": "كل نقط الواسط تبعد بنفس المسافة عنهما.",
"Si MA = MB, alors M est sur la médiatrice de [AB].": "إذا كان MA = MB فإن M تنتمي إلى واسط [AB].",
"Un point à la même distance de A et de B est toujours sur la médiatrice de [AB].": "كل نقطة تبعد بنفس المسافة عن A و B توجد دائما على واسط [AB].",
"M est sur la médiatrice de [AB] et MA = 5 m. Combien mesure MB, en m ?": "M تنتمي إلى واسط [AB] و MA = 5 m. كم يساوي MB بالمتر؟",
"Égale distance.": "نفس المسافة.",
"I est le milieu de [AB] et AB = 8 m. AI mesure :": "I منتصف [AB] و AB = 8 m. طول AI هو:",
"La moitié de AB.": "نصف AB.",
"M est sur la médiatrice de [AB] et MA = 5 m. MB =": "M تنتمي إلى واسط [AB] و MA = 5 m. إذن MB =",
"Le diamètre est égal au rayon.": "القطر يساوي الشعاع.",
"Le diamètre est le double du rayon.": "القطر ضعف الشعاع.",
"Tous les rayons d’un cercle ont la même longueur.": "كل أشعة الدائرة لها نفس الطول.",
"Le centre est à égale distance de chaque point du cercle.": "المركز يبعد بنفس المسافة عن كل نقطة من الدائرة.",
"Une corde est toujours plus courte ou égale au diamètre.": "الوتر دائما أقصر من القطر أو يساويه.",
"Le diamètre est la plus longue corde.": "القطر هو أطول وتر.",
"Quel est le diamètre d’un cercle de rayon 7 cm, en cm ?": "ما قطر دائرة شعاعها 7 cm، بالسنتيمتر؟",
"2 × rayon.": "2 × الشعاع.",
"Un cercle a un diamètre de 10 cm. Son rayon est :": "دائرة قطرها 10 cm. شعاعها هو:",
"La moitié du diamètre.": "نصف القطر.",
"Diamètre d’une fontaine de rayon 3 m :": "قطر نافورة شعاعها 3 m:",
"Dans un parallélogramme, les côtés opposés sont égaux.": "في متوازي الأضلاع، الأضلاع المتقابلة متساوية.",
"AB = DC et AD = BC.": "AB = DC و AD = BC.",
"Les diagonales d’un parallélogramme se coupent en leur milieu.": "قطرا متوازي الأضلاع يتقاطعان في منتصفهما.",
"O est le milieu de [AC] et de [BD].": "O منتصف [AC] ومنتصف [BD].",
"Deux angles voisins d’un parallélogramme sont égaux.": "زاويتان متتاليتان في متوازي الأضلاع متساويتان.",
"Ils font 180° ensemble ; ce sont les angles opposés qui sont égaux.": "مجموعهما 180°؛ الزوايا المتقابلة هي المتساوية.",
"La diagonale AC mesure 10 dm et O est le centre du parallélogramme. Combien mesure AO, en dm ?": "القطر AC طوله 10 dm و O مركز متوازي الأضلاع. كم طول AO بالديسيمتر؟",
"O est le milieu de [AC].": "O منتصف [AC].",
"Dans ce parallélogramme, l’angle A mesure 70°. L’angle B mesure :": "في متوازي الأضلاع هذا، قياس الزاوية A هو 70°. قياس الزاوية B هو:",
"Angles voisins : 180°.": "زاويتان متتاليتان: 180°.",
"Parallélogramme : AB = 5 m, donc DC =": "متوازي أضلاع: AB = 5 m، إذن DC =",
"Côtés opposés égaux.": "الأضلاع المتقابلة متساوية."
});
