/* Carte de chapitre « الباب الموالي » · PC · 2AC · Le camp d’Ifrane (révision du semestre).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Valeurs vérifiées par test/verif-pc-2ac-camp.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "pc-2ac-camp",
  storageKey: "bab_mowali_pc2accamp_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "PC · 2AC · Le camp d’Ifrane (révision du semestre)",
  kickerAr: "الفيزياء والكيمياء · الثانية إعدادي · مخيم إفران (مراجعة الدورة)",
  levelLabel: "Les 2APIC ensemble", levelLabelAr: "تلاميذ الثانية إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: {"donePct": [79, 50, 24], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 bougie:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="120" width="200" height="22" fill="#6ccdb6" fill-opacity=".35"/>'+
  '<path d="M100 132 v-96 a6 6 0 0 1 6 -6 h68 a6 6 0 0 1 6 6 v96" fill="#6ccdb6" fill-opacity=".12" stroke="#f2eff9" stroke-width="2"/>'+
  '<rect x="100" y="112" width="80" height="20" fill="#6ccdb6" fill-opacity=".55"/>'+
  '<rect x="134" y="84" width="12" height="28" fill="#f2eff9"/><path class="scn-pre a-pulse" d="M140 70 q6 8 0 14 q-6 -6 0 -14" fill="#ffcf5c"/>'+
  T(270,60,'l’eau monte','#6ccdb6',12,1)+T(270,80,'d’environ 1/5','#6ccdb6',12,1)+'<g class="scn-pre">'+T(270,112,'pourquoi pas tout ?','#f27b60',11,1)+'</g>'+'<g class="scn-rev">'+T(270,112,'O₂ brûlé ≈ 1/5','#ffcf5c',11,1)+T(140,56,'N₂ reste','#f2eff9',11,1)+'</g>'+'</svg>',
 molecule:'<svg class="illu" '+W+'>'+
  [0,1,2].map(function(i){var x=70+i*90;return '<g class="a-float"><circle cx="'+(x-22)+'" cy="80" r="14" fill="#f27b60"/><circle cx="'+x+'" cy="80" r="17" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/><circle cx="'+(x+22)+'" cy="80" r="14" fill="#f27b60"/></g>'}).join('')+
  T(160,128,'3 CO₂','#f2eff9',14,1)+'<g class="scn-pre">'+T(160,150,'combien d’atomes en tout ?','#aaa3bf',11)+'</g>'+T(70,40,'O C O','#aaa3bf',11)+'<g class="scn-rev">'+T(160,150,'3 C + 6 O = 9 atomes','#ffcf5c',12,1)+'</g>'+'</svg>',
 feu:'<svg class="illu" '+W+'>'+
  '<path d="M60 130 l40 -14 l40 14 M70 116 l60 14" stroke="#aaa3bf" stroke-width="6" stroke-linecap="round"/>'+
  '<path class="a-sway" d="M100 112 q-22 -30 0 -70 q8 24 18 30 q6 -14 4 -26 q20 30 -2 66 z" fill="#f27b60" fill-opacity=".85"/>'+
  '<polygon points="200,40 250,40 270,80 220,80" fill="#9b92dc" fill-opacity=".5"/><polygon points="200,40 220,80 220,130 200,96" fill="#9b92dc" fill-opacity=".3"/>'+
  T(240,104,'tente fermée','#aaa3bf',11,1)+'<g class="scn-pre">'+T(240,124,'brasero ?','#f27b60',12,1)+'</g>'+T(100,150,'12 g de carbone','#ffcf5c',11,1)+'<g class="scn-rev">'+T(240,124,'CO : gaz toxique','#f27b60',12,1)+T(240,142,'12 + 32 = 44 g de CO₂','#ffcf5c',10,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="44" y="14" width="232" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) O₂ dans 50 L d’air : ?','#f2eff9',12,1)+T(160,92,'2) atomes dans 4 H₂O : ?','#f2eff9',12,1)+T(160,118,'3) carbone + dioxygène → ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Après l’extinction, il reste dans le bocal :", "qAr": "بعد انطفاء الشمعة يبقى في القارورة:", "o": [["plus rien : la bougie a tout brûlé", "لا شيء: الشمعة أحرقت كل شيء"], ["surtout du diazote", "ثنائي الآزوت أساسا"]], "cap": "La bougie ne brûle que le dioxygène, environ un cinquième de l’air.", "capAr": "الشمعة لا تحرق إلا ثنائي الأكسجين، حوالي خُمس الهواء."},id:"pc-2ac-air-composition",title:"La composition de l’air",ar:"مكونات الهواء",ill:"bougie",hook:"Au camp d’Ifrane, Yassine pose un bocal retourné sur une bougie allumée, dans une assiette d’eau. La bougie s’éteint et l’eau monte dans le bocal, mais seulement d’environ un cinquième. Yassine pensait que la bougie brûlerait tout l’air. Pourquoi l’eau ne monte-t-elle pas jusqu’en haut ?",hookAr:"في مخيم إفران يضع ياسين قارورة مقلوبة على شمعة مشتعلة داخل صحن ماء. تنطفئ الشمعة ويصعد الماء في القارورة، لكن بحوالي الخمس فقط. كان ياسين يظن أن الشمعة ستحرق كل الهواء. لماذا لا يصعد الماء إلى الأعلى؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "L’air contient environ 21 % de dioxygène.", "v": true, "h": "Et environ 78 % de diazote."}, {"s": "Le gaz le plus abondant de l’air est le dioxygène.", "v": false, "h": "C’est le diazote, environ 78 %."}, {"s": "Une combustion consomme du dioxygène.", "v": true, "h": "Le dioxygène est le comburant."}]}, {"t": "num", "title": "Exercice", "q": "Quel volume de dioxygène contiennent 10 L d’air, en L ?", "ans": 2.1, "tol": 0.001, "unit": "L", "ph": "en L", "h": "0,21 × 10."}, {"t": "qcm", "title": "Je fais seul", "q": "Le gaz le plus abondant dans l’air est :", "o": ["le diazote", "le dioxygène", "le dioxyde de carbone"], "a": 0, "h": "Environ 78 %."}],reveal:"La bougie ne brûle que le dioxygène, environ 21 % de l’air, à peu près un cinquième. Le diazote, environ 78 %, ne brûle pas : il reste dans le bocal. L’eau monte donc d’environ un cinquième seulement.",revealAr:"الشمعة لا تحرق إلا ثنائي الأكسجين، أي حوالي 21 % من الهواء، تقريبا الخمس. أما ثنائي الآزوت، حوالي 78 %، فلا يحترق ويبقى في القارورة. لذلك يصعد الماء بحوالي الخمس فقط.",cliff:"Le feu de camp rejette du dioxyde de carbone, CO₂. Yassine dit : « CO₂ est une molécule de 2 atomes. » Combien d’atomes y a-t-il dans 3 molécules de CO₂ ?",cliffAr:"نار المخيم تطرح ثنائي أكسيد الكربون CO₂. يقول ياسين: «CO₂ جزيئة من ذرتين». كم ذرة في 3 جزيئات CO₂؟"},
{bet:{"q": "Une molécule de CO₂ contient :", "qAr": "جزيئة CO₂ فيها:", "o": [["2 atomes", "ذرتان"], ["3 atomes", "3 ذرات"]], "cap": "1 atome de carbone et 2 d’oxygène : 3 CO₂ contiennent 9 atomes.", "capAr": "ذرة كربون وذرتا أكسجين: في 3 CO₂ تسع ذرات."},id:"pc-2ac-molecules-atomes",title:"Molécules et atomes",ar:"الجزيئات والذرات",ill:"molecule",key:{"q": "10 L d’air contiennent environ :", "o": ["2,1 L de dioxygène", "7,8 L de dioxygène", "10 L de dioxygène"], "a": 0, "h": "0,21 × 10."},hook:"Le feu de camp rejette du dioxyde de carbone, CO₂. Yassine dit : « CO₂, c’est 2 atomes : C et O₂. » Combien d’atomes y a-t-il vraiment dans une molécule de CO₂, et dans 3 molécules ?",hookAr:"نار المخيم تطرح ثنائي أكسيد الكربون CO₂. يقول ياسين: «CO₂ هي ذرتان: C و O₂». كم ذرة فعلا في جزيئة CO₂، وفي 3 جزيئات؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Une molécule de CO₂ contient 1 atome de carbone et 2 atomes d’oxygène.", "v": true, "h": "Le petit 2 compte les atomes O."}, {"s": "H₂O contient 2 atomes d’oxygène.", "v": false, "h": "2 atomes d’hydrogène et 1 atome d’oxygène."}, {"s": "O₂ est un corps pur simple.", "v": true, "h": "Un seul type d’atome."}]}, {"t": "num", "title": "Exercice", "q": "Combien d’atomes en tout dans 2 molécules d’eau, 2 H₂O ?", "ans": 6, "tol": 0.001, "unit": "", "ph": "nombre d’atomes", "h": "Chaque H₂O a 3 atomes."}, {"t": "qcm", "title": "Je fais seul", "q": "Lequel est un corps pur composé ?", "o": ["CO₂", "O₂", "H₂"], "a": 0, "h": "Il contient deux sortes d’atomes."}],reveal:"Une molécule de CO₂ contient 3 atomes : 1 atome de carbone et 2 atomes d’oxygène. Dans 3 CO₂ : 3 atomes de carbone et 6 atomes d’oxygène, soit 9 atomes.",revealAr:"جزيئة CO₂ فيها 3 ذرات: ذرة كربون واحدة وذرتا أكسجين. وفي 3 CO₂: 3 ذرات كربون و 6 ذرات أكسجين، أي 9 ذرات.",cliff:"Le soir, il fait froid. Quelqu’un propose de rentrer le brasero de charbon dans la tente fermée. Le moniteur refuse net. Pourquoi ?",cliffAr:"في المساء البرد شديد. يقترح أحدهم إدخال مجمر الفحم إلى الخيمة المغلقة. يرفض المؤطر بشدة. لماذا؟"},
{bet:{"q": "Un brasero dans une tente fermée :", "qAr": "مجمر في خيمة مغلقة:", "o": [["chauffe sans danger", "يدفئ بلا خطر"], ["peut produire un gaz toxique", "قد ينتج غازا ساما"]], "cap": "Sans assez de dioxygène, la combustion produit du monoxyde de carbone, toxique.", "capAr": "بدون ثنائي أكسجين كاف ينتج الاحتراق أحادي أكسيد الكربون، وهو سام."},id:"pc-2ac-combustions",title:"Les combustions",ar:"الاحتراقات",ill:"feu",key:{"q": "Nombre d’atomes dans 3 molécules de CO₂ :", "o": ["9", "6", "3"], "a": 0, "h": "3 atomes par molécule."},hook:"Le soir, il fait froid. Quelqu’un propose de rentrer le brasero de charbon dans la tente fermée. Le moniteur refuse net. Que se passe-t-il quand le charbon brûle avec peu d’air ? Et quelle masse de dioxyde de carbone donnent 12 g de carbone qui brûlent avec 32 g de dioxygène ?",hookAr:"في المساء البرد شديد. يقترح أحدهم إدخال مجمر الفحم إلى الخيمة المغلقة. يرفض المؤطر بشدة. ماذا يحدث حين يحترق الفحم بقليل من الهواء؟ وما كتلة ثنائي أكسيد الكربون الناتجة عن احتراق 12 g من الكربون مع 32 g من ثنائي الأكسجين؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Carbone + dioxygène → dioxyde de carbone.", "v": true, "h": "Combustion complète du carbone."}, {"s": "Avec peu d’air, la combustion est plus propre.", "v": false, "h": "Elle est incomplète et peut produire du monoxyde de carbone, gaz toxique."}, {"s": "Au cours d’une combustion, la masse totale se conserve.", "v": true, "h": "Masse des réactifs = masse des produits."}]}, {"t": "num", "title": "Exercice", "q": "12 g de carbone brûlent avec 32 g de dioxygène. Masse de CO₂ formé, en g ?", "ans": 44, "tol": 0.001, "unit": "g", "ph": "en g", "h": "12 + 32."}, {"t": "qcm", "title": "Je fais seul", "q": "L’eau de chaux se trouble en présence de :", "o": ["dioxyde de carbone", "dioxygène", "diazote"], "a": 0, "h": "C’est le test du CO₂."}],reveal:"Dans une tente fermée, le charbon manque de dioxygène : la combustion devient incomplète et produit du monoxyde de carbone, un gaz toxique, sans odeur. Quant à la masse : 12 g + 32 g = 44 g de dioxyde de carbone, rien ne se perd.",revealAr:"في خيمة مغلقة يقل ثنائي الأكسجين: يصير الاحتراق غير تام وينتج أحادي أكسيد الكربون، وهو غاز سام بلا رائحة. أما الكتلة: 12 g + 32 g = 44 g من ثنائي أكسيد الكربون، لا شيء يضيع.",cliff:"Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?",cliffAr:"آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-semestre-pc2ac",chest:true,course:false,title:"Coffre : le défi du semestre",ar:"الصندوق: تحدي الدورة",ill:"defi",key:{"q": "12 g de carbone + 32 g de dioxygène donnent :", "o": ["44 g de CO₂", "20 g de CO₂", "12 g de CO₂"], "a": 0, "h": "La masse se conserve."},hook:"Le défi du semestre, en trois étapes : 1) Quel volume de dioxygène contiennent 50 L d’air ? 2) Combien d’atomes y a-t-il dans 4 molécules d’eau, 4 H₂O ? 3) Écris le bilan en mots de la combustion complète du carbone, et nomme le gaz qui trouble l’eau de chaux.",hookAr:"تحدي الدورة في ثلاث مراحل: 1) ما حجم ثنائي الأكسجين في 50 L من الهواء؟ 2) كم ذرة في 4 جزيئات ماء، 4 H₂O؟ 3) اكتب بالكلمات حصيلة الاحتراق التام للكربون، وسمّ الغاز الذي يعكر ماء الجير."}
  ],
  audio: ["audio/rvp2-bab1.mp3", "audio/rvp2-bab2.mp3", "audio/rvp2-bab3.mp3", "audio/rvp2-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"L’air contient environ 21 % de dioxygène.": "يحتوي الهواء على حوالي 21 % من ثنائي الأكسجين.",
"Et environ 78 % de diazote.": "وحوالي 78 % من ثنائي الآزوت.",
"Le gaz le plus abondant de l’air est le dioxygène.": "أكثر غاز وفرة في الهواء هو ثنائي الأكسجين.",
"C’est le diazote, environ 78 %.": "إنه ثنائي الآزوت، حوالي 78 %.",
"Une combustion consomme du dioxygène.": "الاحتراق يستهلك ثنائي الأكسجين.",
"Le dioxygène est le comburant.": "ثنائي الأكسجين هو المؤكسِد (المحرِق).",
"Quel volume de dioxygène contiennent 10 L d’air, en L ?": "ما حجم ثنائي الأكسجين في 10 L من الهواء، باللتر؟",
"Le gaz le plus abondant dans l’air est :": "أكثر غاز وفرة في الهواء هو:",
"Environ 78 %.": "حوالي 78 %.",
"le diazote": "ثنائي الآزوت",
"le dioxygène": "ثنائي الأكسجين",
"le dioxyde de carbone": "ثنائي أكسيد الكربون",
"10 L d’air contiennent environ :": "10 L من الهواء تحتوي حوالي:",
"2,1 L de dioxygène": "2,1 L من ثنائي الأكسجين",
"7,8 L de dioxygène": "7,8 L من ثنائي الأكسجين",
"10 L de dioxygène": "10 L من ثنائي الأكسجين",
"Une molécule de CO₂ contient 1 atome de carbone et 2 atomes d’oxygène.": "جزيئة CO₂ تحتوي على ذرة كربون واحدة وذرتي أكسجين.",
"Le petit 2 compte les atomes O.": "الرقم 2 الصغير يعدّ ذرات O.",
"H₂O contient 2 atomes d’oxygène.": "H₂O تحتوي على ذرتي أكسجين.",
"2 atomes d’hydrogène et 1 atome d’oxygène.": "ذرتا هيدروجين وذرة أكسجين واحدة.",
"O₂ est un corps pur simple.": "O₂ جسم خالص بسيط.",
"Un seul type d’atome.": "نوع واحد من الذرات.",
"Combien d’atomes en tout dans 2 molécules d’eau, 2 H₂O ?": "كم عدد الذرات في المجموع في جزيئتي ماء، 2 H₂O؟",
"Chaque H₂O a 3 atomes.": "كل H₂O فيها 3 ذرات.",
"Lequel est un corps pur composé ?": "أيها جسم خالص مركب؟",
"Il contient deux sortes d’atomes.": "يحتوي على نوعين من الذرات.",
"Nombre d’atomes dans 3 molécules de CO₂ :": "عدد الذرات في 3 جزيئات من CO₂:",
"3 atomes par molécule.": "3 ذرات في كل جزيئة.",
"Carbone + dioxygène → dioxyde de carbone.": "كربون + ثنائي الأكسجين ← ثنائي أكسيد الكربون.",
"Combustion complète du carbone.": "احتراق كامل للكربون.",
"Avec peu d’air, la combustion est plus propre.": "مع قليل من الهواء يكون الاحتراق أنظف.",
"Elle est incomplète et peut produire du monoxyde de carbone, gaz toxique.": "يكون غير كامل وقد ينتج أحادي أكسيد الكربون، وهو غاز سام.",
"Au cours d’une combustion, la masse totale se conserve.": "أثناء الاحتراق تنحفظ الكتلة الإجمالية.",
"Masse des réactifs = masse des produits.": "كتلة المتفاعلات = كتلة النواتج.",
"12 g de carbone brûlent avec 32 g de dioxygène. Masse de CO₂ formé, en g ?": "12 g من الكربون تحترق مع 32 g من ثنائي الأكسجين. كتلة CO₂ الناتج بالغرام؟",
"L’eau de chaux se trouble en présence de :": "ماء الجير يتعكر بوجود:",
"C’est le test du CO₂.": "إنه اختبار CO₂.",
"dioxyde de carbone": "ثنائي أكسيد الكربون",
"dioxygène": "ثنائي الأكسجين",
"diazote": "ثنائي الآزوت",
"12 g de carbone + 32 g de dioxygène donnent :": "12 g من الكربون + 32 g من ثنائي الأكسجين تعطي:",
"La masse se conserve.": "الكتلة تنحفظ.",
"44 g de CO₂": "44 g من CO₂",
"20 g de CO₂": "20 g من CO₂",
"12 g de CO₂": "12 g من CO₂"
});
