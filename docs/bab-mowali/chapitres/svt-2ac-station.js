/* Carte de chapitre « الباب الموالي » · SVT · 2AC · La station sismique (révision du semestre).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Valeurs vérifiées par test/verif-svt-2ac-station.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "svt-2ac-station",
  storageKey: "bab_mowali_svt2acstation_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "SVT · 2AC · La station sismique (révision du semestre)",
  kickerAr: "علوم الحياة والأرض · الثانية إعدادي · محطة رصد الزلازل (مراجعة الدورة)",
  levelLabel: "Les 2APIC ensemble", levelLabelAr: "تلاميذ الثانية إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: {"donePct": [77, 49, 22], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 rift:'<svg class="illu" '+W+'>'+
  '<path d="M20 60 h110 l10 40 h-120 z" fill="#ffcf5c" fill-opacity=".45"/><path d="M300 60 h-110 l-10 40 h120 z" fill="#ffcf5c" fill-opacity=".45"/>'+
  '<path d="M130 60 h60 l-10 40 h-40 z" fill="#6ccdb6" fill-opacity=".6"/>'+
  '<path class="a-pulse" d="M110 40 h-50 M66 34 l-6 6 l6 6 M210 40 h50 M254 34 l6 6 l-6 6" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(160,122,'mer Rouge','#6ccdb6',11,1)+T(70,122,'Afrique','#aaa3bf',11,1)+T(250,122,'Arabie','#aaa3bf',11,1)+T(160,30,'1 cm par an','#f27b60',12,1)+'<g class="scn-pre">'+T(160,150,'dans 3 millions d’années ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(160,150,'3 millions d’années : 30 km','#ffcf5c',12,1)+'</g>'+'</svg>',
 magnitude:'<svg class="illu" '+W+'>'+
  '<line x1="20" y1="50" x2="300" y2="50" stroke="#aaa3bf" stroke-opacity=".3"/><line x1="20" y1="116" x2="300" y2="116" stroke="#aaa3bf" stroke-opacity=".3"/>'+
  '<polyline points="20,50 120,50 130,44 140,56 150,46 160,54 170,50 300,50" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+
  '<polyline class="a-pulse" points="20,116 110,116 120,76 132,152 144,82 156,148 168,92 180,140 192,116 300,116" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(250,40,'magnitude 5','#6ccdb6',12,1)+T(250,106,'magnitude 7','#f27b60',12,1)+'<g class="scn-pre">'+T(250,140,'2 fois plus ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(250,140,'100 fois plus !','#f27b60',12,1)+'</g>'+'</svg>',
 couches:'<svg class="illu" '+W+'>'+
  [0,1,2].map(function(i){var y=50+i*20,c=['#e371cb','#ffcf5c','#9b92dc'][i];return '<path d="M20 '+y+' q30 -34 60 0 t60 0" fill="none" stroke="'+c+'" stroke-width="10"/><line x1="180" y1="'+(y-6)+'" x2="226" y2="'+(y-6)+'" stroke="'+c+'" stroke-width="10"/><line x1="236" y1="'+(y+12)+'" x2="300" y2="'+(y+12)+'" stroke="'+c+'" stroke-width="10"/>'}).join('')+
  '<line x1="222" y1="30" x2="242" y2="124" stroke="#f2eff9" stroke-width="2"/>'+
  T(80,140,'30 km → 24 km','#f2eff9',11,1)+T(240,144,'faille','#f2eff9',11,1)+'<g class="scn-rev"><path d="M8 60 h14 M16 54 l6 6 l-6 6 M152 60 h-14 M144 54 l-6 6 l6 6" fill="none" stroke="#ffcf5c" stroke-width="2"/></g>'+'<g class="scn-rev">'+T(80,24,'compression : − 6 km','#ffcf5c',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="14" width="240" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) 1 cm/an pendant 5 Ma : ? km','#f2eff9',12,1)+T(160,92,'2) Δt = 10 s : épicentre à ?','#f2eff9',12,1)+T(160,118,'3) extension : quelles failles ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "En 3 millions d’années, la mer Rouge s’élargit :", "qAr": "في 3 ملايين سنة يتسع البحر الأحمر بـ:", "o": [["presque rien : quelques mètres", "لا شيء تقريبا: بضعة أمتار"], ["environ 30 km", "حوالي 30 km"]], "cap": "1 cm/an = 10 km par million d’années : 30 km.", "capAr": "1 cm في السنة = 10 km في مليون سنة: 30 km."},id:"svt-2ac-tectonique",title:"La tectonique des plaques",ar:"تكتونية الصفائح",ill:"rift",hook:"Au club de SVT, Sara lit que la mer Rouge s’élargit d’environ 1 cm par an, parce que l’Afrique et l’Arabie s’écartent. Elle dit : « 1 cm, ce n’est rien, elle ne changera jamais. » De combien de kilomètres la mer Rouge s’élargira-t-elle en 3 millions d’années ?",hookAr:"في نادي علوم الحياة والأرض تقرأ سارة أن البحر الأحمر يتسع بحوالي 1 cm في السنة، لأن إفريقيا وشبه الجزيرة العربية تتباعدان. تقول: «1 cm لا شيء، لن يتغير أبدا». بكم كيلومترا سيتسع البحر الأحمر في 3 ملايين سنة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "1 cm par an, c’est 10 km par million d’années.", "v": true, "h": "1 cm × 1 000 000 = 10 km."}, {"s": "Les plaques lithosphériques sont immobiles.", "v": false, "h": "Elles bougent lentement, de quelques cm par an."}, {"s": "Là où deux plaques s’écartent, un nouveau plancher océanique se forme.", "v": true, "h": "Le magma remonte à la dorsale."}]}, {"t": "num", "title": "Exercice", "q": "Deux plaques s’écartent de 2 cm/an pendant 5 millions d’années. Distance, en km ?", "ans": 100, "tol": 0.001, "unit": "km", "ph": "en km", "h": "10 × 2 × 5."}, {"t": "qcm", "title": "Je fais seul", "q": "Quand deux plaques s’écartent, il se forme :", "o": ["un nouveau plancher océanique", "une chaîne de montagnes", "une fosse de subduction"], "a": 0, "h": "Quand deux plaques s’écartent, le magma remonte entre elles."}],reveal:"1 cm par an = 10 km par million d’années. En 3 millions d’années : 10 × 3 = 30 km. Lentement, la mer Rouge devient un océan : un nouveau plancher océanique se forme entre les deux plaques.",revealAr:"1 cm في السنة = 10 km في مليون سنة. في 3 ملايين سنة: 10 × 3 = 30 km. ببطء يتحول البحر الأحمر إلى محيط: يتكون قاع محيطي جديد بين الصفيحتين.",cliff:"La station sismique du lycée enregistre deux séismes : magnitude 5, puis magnitude 7. Sara dit : « Le deuxième a des ondes 2 fois plus grandes. » Combien de fois plus grandes, vraiment ?",cliffAr:"محطة رصد الزلازل في الثانوية تسجل زلزالين: قوة 5 ثم قوة 7. تقول سارة: «الثاني موجاته أكبر بمرتين». كم مرة أكبر فعلا؟"},
{bet:{"q": "De la magnitude 5 à 7, l’amplitude est multipliée par :", "qAr": "من القوة 5 إلى 7 تُضرب السعة في:", "o": [["2", "2"], ["20", "20"], ["100", "100"]], "cap": "Chaque point de magnitude : × 10. Deux points : × 100.", "capAr": "كل درجة: × 10. درجتان: × 100."},id:"svt-2ac-seismes",title:"Les séismes",ar:"الزلازل",ill:"magnitude",key:{"q": "1 cm par an pendant 3 millions d’années :", "o": ["30 km", "3 km", "300 km"], "a": 0, "h": "10 × 3."},hook:"La station sismique du lycée enregistre deux séismes : un de magnitude 5, puis un de magnitude 7. Sara dit : « 7 − 5 = 2, donc les ondes du deuxième sont 2 fois plus grandes. » Combien de fois plus grande est vraiment l’amplitude ?",hookAr:"محطة رصد الزلازل في الثانوية تسجل زلزالين: واحد بقوة 5 ثم آخر بقوة 7. تقول سارة: «7 − 5 = 2، إذن موجات الثاني أكبر بمرتين». كم مرة أكبر فعلا سعة الموجات؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Quand la magnitude augmente de 1, l’amplitude des ondes est multipliée par 10.", "v": true, "h": "Échelle de Richter."}, {"s": "Les ondes S arrivent avant les ondes P.", "v": false, "h": "Les P sont plus rapides : elles arrivent d’abord."}, {"s": "La distance à l’épicentre est d’environ 8,4 × Δt.", "v": true, "h": "Δt en secondes, d en km."}]}, {"t": "num", "title": "Exercice", "q": "Δt = 20 s entre les ondes S et P. À quelle distance est l’épicentre, en km ?", "ans": 168, "tol": 0.01, "unit": "km", "ph": "en km", "h": "8,4 × 20."}, {"t": "qcm", "title": "Je fais seul", "q": "Un séisme de magnitude 6 comparé à un séisme de magnitude 4 a une amplitude :", "o": ["100 fois plus grande", "2 fois plus grande", "20 fois plus grande"], "a": 0, "h": "× 10, puis encore × 10."}],reveal:"Non. Chaque point de magnitude multiplie l’amplitude par 10. De 5 à 7, il y a 2 points : 10 × 10 = 100. Les ondes du deuxième séisme sont 100 fois plus grandes.",revealAr:"لا. كل درجة في القوة تضرب السعة في 10. من 5 إلى 7 درجتان: 10 × 10 = 100. موجات الزلزال الثاني أكبر بمئة مرة.",cliff:"En sortie sur le terrain, Sara voit une couche de roche de 30 km plissée en vagues : elle ne mesure plus que 24 km. Un peu plus loin, les couches sont cassées et décalées. Que s’est-il passé ?",cliffAr:"في خرجة ميدانية ترى سارة طبقة صخرية طولها 30 km مطوية كالأمواج: لم يعد طولها إلا 24 km. وأبعد قليلا الطبقات مكسورة ومزاحة. ماذا حدث؟"},
{bet:{"q": "Ces plis et ces failles viennent :", "qAr": "هذه الطيات والصدوع ناتجة عن:", "o": [["d’une extension", "تمدد"], ["d’une compression", "انضغاط"]], "cap": "La couche s’est raccourcie de 6 km : c’est une compression.", "capAr": "قصرت الطبقة بـ 6 km: إنه انضغاط."},id:"svt-2ac-deformations",title:"Les plis et les failles",ar:"الطيات والصدوع",ill:"couches",key:{"q": "De la magnitude 5 à la magnitude 7, l’amplitude est multipliée par :", "o": ["100", "2", "20"], "a": 0, "h": "10 × 10."},hook:"En sortie sur le terrain, Sara observe une couche de roche qui mesurait 30 km et qui, plissée en vagues, ne mesure plus que 24 km. Un peu plus loin, les couches sont cassées et un bloc a glissé par rapport à l’autre. De combien la couche s’est-elle raccourcie, et quelle force a fait tout cela ?",hookAr:"في خرجة ميدانية تلاحظ سارة طبقة صخرية كان طولها 30 km، وبعد أن انطوت كالأمواج لم يعد طولها إلا 24 km. وأبعد قليلا الطبقات مكسورة وكتلة انزلقت بالنسبة للأخرى. بكم قصرت الطبقة، وأي قوة فعلت كل هذا؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Un pli est une déformation souple due à une compression.", "v": true, "h": "La roche se courbe sans casser."}, {"s": "Une faille est une déformation souple.", "v": false, "h": "C’est une cassure : un bloc glisse par rapport à l’autre."}, {"s": "Une extension produit des failles normales.", "v": true, "h": "La zone s’allonge."}]}, {"t": "num", "title": "Exercice", "q": "Raccourcissement de la couche : 30 km → 24 km, en km ?", "ans": 6, "tol": 0.001, "unit": "km", "ph": "en km", "h": "30 − 24."}, {"t": "qcm", "title": "Je fais seul", "q": "Une compression produit :", "o": ["des plis et des failles inverses", "des failles normales seulement", "un nouveau plancher océanique"], "a": 0, "h": "La zone se raccourcit."}],reveal:"La couche s’est raccourcie de 30 − 24 = 6 km. C’est une compression : les roches se plissent quand elles sont souples, et cassent en failles inverses quand elles sont trop rigides.",revealAr:"قصرت الطبقة بـ 30 − 24 = 6 km. إنه انضغاط: تنطوي الصخور حين تكون لينة، وتنكسر في صدوع معكوسة حين تكون صلبة أكثر من اللازم.",cliff:"Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?",cliffAr:"آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-semestre-svt2ac",chest:true,course:false,title:"Coffre : le défi du semestre",ar:"الصندوق: تحدي الدورة",ill:"defi",key:{"q": "30 km plissés en 24 km : raccourcissement de", "o": ["6 km", "54 km", "24 km"], "a": 0, "h": "30 − 24."},hook:"Le défi du semestre, en trois étapes : 1) Deux plaques s’écartent de 1 cm/an pendant 5 millions d’années : de combien de km ? 2) Δt = 10 s entre les ondes S et P : à quelle distance est l’épicentre ? 3) Une zone s’étire (extension) : quel type de failles apparaît ?",hookAr:"تحدي الدورة في ثلاث مراحل: 1) صفيحتان تتباعدان بـ 1 cm في السنة خلال 5 ملايين سنة: بكم كيلومترا؟ 2) Δt = 10 s بين الموجات S و P: على أي بعد يوجد المركز السطحي؟ 3) منطقة تتمدد (تمدد): أي نوع من الصدوع يظهر؟"}
  ],
  audio: ["audio/rvs2-bab1.mp3", "audio/rvs2-bab2.mp3", "audio/rvs2-bab3.mp3", "audio/rvs2-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"1 cm par an, c’est 10 km par million d’années.": "1 cm في السنة يعني 10 km في مليون سنة.",
"Les plaques lithosphériques sont immobiles.": "الصفائح الصخرية ثابتة.",
"Elles bougent lentement, de quelques cm par an.": "تتحرك ببطء، ببضعة cm في السنة.",
"Là où deux plaques s’écartent, un nouveau plancher océanique se forme.": "حيث تتباعد صفيحتان يتكون قاع محيطي جديد.",
"Le magma remonte à la dorsale.": "الصهارة تصعد عند الظهرة.",
"Deux plaques s’écartent de 2 cm/an pendant 5 millions d’années. Distance, en km ?": "صفيحتان تتباعدان بـ 2 cm/سنة خلال 5 ملايين سنة. المسافة بالكيلومتر؟",
"Quand deux plaques s’écartent, il se forme :": "عندما تتباعد صفيحتان يتكون:",
"Quand deux plaques s’écartent, le magma remonte entre elles.": "عندما تتباعد صفيحتان تصعد الصهارة بينهما.",
"un nouveau plancher océanique": "قاع محيطي جديد",
"une chaîne de montagnes": "سلسلة جبلية",
"une fosse de subduction": "خندق اندساس",
"1 cm par an pendant 3 millions d’années :": "1 cm في السنة خلال 3 ملايين سنة:",
"Quand la magnitude augmente de 1, l’amplitude des ondes est multipliée par 10.": "عندما تزداد الشدة (المقدار) بـ 1، يُضرب وسع الموجات في 10.",
"Échelle de Richter.": "سلم ريشتر.",
"Les ondes S arrivent avant les ondes P.": "الموجات S تصل قبل الموجات P.",
"Les P sont plus rapides : elles arrivent d’abord.": "الموجات P أسرع: تصل أولا.",
"La distance à l’épicentre est d’environ 8,4 × Δt.": "المسافة إلى المركز السطحي حوالي 8,4 × Δt.",
"Δt en secondes, d en km.": "Δt بالثانية، و d بالكيلومتر.",
"Δt = 20 s entre les ondes S et P. À quelle distance est l’épicentre, en km ?": "Δt = 20 s بين الموجات S و P. على أي مسافة يوجد المركز السطحي بالكيلومتر؟",
"Un séisme de magnitude 6 comparé à un séisme de magnitude 4 a une amplitude :": "زلزال قوته 6 مقارنة بزلزال قوته 4 له وسع:",
"× 10, puis encore × 10.": "× 10، ثم مرة أخرى × 10.",
"100 fois plus grande": "أكبر بـ 100 مرة",
"2 fois plus grande": "أكبر بمرتين",
"20 fois plus grande": "أكبر بـ 20 مرة",
"De la magnitude 5 à la magnitude 7, l’amplitude est multipliée par :": "من القوة 5 إلى القوة 7، يُضرب الوسع في:",
"Un pli est une déformation souple due à une compression.": "الطية تشوه لين ناتج عن انضغاط.",
"La roche se courbe sans casser.": "الصخرة تنحني دون أن تنكسر.",
"Une faille est une déformation souple.": "الفالق تشوه لين.",
"C’est une cassure : un bloc glisse par rapport à l’autre.": "إنه انكسار: كتلة تنزلق بالنسبة للأخرى.",
"Une extension produit des failles normales.": "التمدد ينتج فوالق عادية.",
"La zone s’allonge.": "المنطقة تتطاول.",
"Raccourcissement de la couche : 30 km → 24 km, en km ?": "تقلص الطبقة: 30 km ← 24 km، بالكيلومتر؟",
"Une compression produit :": "الانضغاط ينتج:",
"La zone se raccourcit.": "المنطقة تتقلص.",
"des plis et des failles inverses": "طيات وفوالق معكوسة",
"des failles normales seulement": "فوالق عادية فقط",
"30 km plissés en 24 km : raccourcissement de": "30 km مطوية في 24 km: تقلص بـ"
});
