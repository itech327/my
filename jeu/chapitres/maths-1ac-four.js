/* Carte de chapitre « الباب الموالي » · Maths · 1AC · Le four du quartier.
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes.
   Valeurs vérifiées par test/verif-maths-1ac-four.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "maths-1ac-four",
  storageKey: "bab_mowali_maths1acfour_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "Maths · 1AC · Le four du quartier",
  kickerAr: "الرياضيات · الأولى إعدادي · فران الحومة",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Défi de fin de semestre",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [78, 50, 22], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 plateau:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="96" width="260" height="14" rx="7" fill="#9b92dc" fill-opacity=".45"/>'+
  '<path d="M52 50 h28 l-4 44 h-20 z" fill="#ffcf5c" fill-opacity=".35" stroke="#ffcf5c" stroke-width="2"/>'+
  '<path class="a-rise" d="M60 44 q4 -10 0 -18 M70 44 q4 -10 0 -18" fill="none" stroke="#aaa3bf" stroke-width="2"/>'+T(66,128,'thé : 4 DH','#ffcf5c',11,1)+
  [120,170,220].map(function(x){return '<rect class="a-float" x="'+x+'" y="62" width="34" height="32" rx="4" fill="#f27b60" fill-opacity=".35" stroke="#f27b60" stroke-width="2"/>'}).join('')+T(187,128,'3 msemen × 2 DH','#f27b60',11,1)+
  '<g class="scn-pre a-pulse">'+T(160,24,'4 + 3 × 2 = ?','#f2eff9',15,1)+'</g>'+
  '<g class="scn-rev">'+T(160,24,'4 + 3 × 2 = 4 + 6 = 10 DH','#6ccdb6',14,1)+T(160,148,'× avant +','#6ccdb6',11,1)+'</g>'+'</svg>',
 amis:'<svg class="illu" '+W+'>'+
  [40,100,160,220,280].map(function(x){return '<circle cx="'+x+'" cy="58" r="12" fill="#9b92dc" fill-opacity=".5" stroke="#9b92dc" stroke-width="2"/><rect x="'+(x-20)+'" y="78" width="16" height="14" rx="3" fill="#f27b60" fill-opacity=".5"/><rect class="a-pulse" x="'+(x+4)+'" y="76" width="12" height="16" rx="2" fill="#ffcf5c" fill-opacity=".5"/>'}).join('')+
  T(160,114,'chacun : 1 msemen (2 DH) + 1 thé (4 DH)','#aaa3bf',11)+
  '<g class="scn-pre a-pulse">'+T(160,24,'5 × 2 + 4 = 14 ?','#f27b60',15,1)+'</g>'+
  '<g class="scn-rev">'+T(160,24,'5 × (2 + 4) = 5 × 2 + 5 × 4','#6ccdb6',14,1)+T(160,144,'= 10 + 20 = 30 DH','#ffcf5c',14,1)+'</g>'+'</svg>',
 farine:'<svg class="illu" '+W+'>'+
  '<rect x="60" y="50" width="200" height="80" rx="8" fill="none" stroke="#aaa3bf"/><line x1="60" y1="90" x2="260" y2="90" stroke="#aaa3bf"/><line x1="140" y1="50" x2="140" y2="130" stroke="#aaa3bf"/><line x1="200" y1="50" x2="200" y2="130" stroke="#aaa3bf"/>'+
  T(100,75,'farine (kg)','#aaa3bf',11,1)+T(100,115,'prix (DH)','#aaa3bf',11,1)+T(170,75,'2','#f2eff9',14,1)+T(230,75,'6','#f2eff9',14,1)+T(170,115,'14','#f2eff9',14,1)+
  '<path class="a-flow" d="M172 46 Q200 22 228 46" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+T(200,24,'× 3','#ffcf5c',12,1)+
  '<g class="scn-pre a-pulse">'+T(230,115,'?','#f27b60',16,1)+T(200,150,'+ 4 kg, donc + 4 DH ?','#f27b60',11,1)+'</g>'+
  '<g class="scn-rev">'+T(230,115,'42','#6ccdb6',14,1)+'<path d="M172 134 Q200 156 228 134" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+T(200,154,'× 3','#6ccdb6',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<path d="M40 130 v-50 a40 40 0 0 1 80 0 v50 z" fill="#f27b60" fill-opacity=".3" stroke="#f27b60" stroke-width="2"/><path class="a-sway" d="M70 130 v-24 a10 10 0 0 1 20 0 v24" fill="#ffcf5c" fill-opacity=".6"/>'+
  T(220,48,'1) 2 + 3 × 4','#f2eff9',13,1)+T(220,82,'2) 4 × (5 + 3)','#f2eff9',13,1)+T(220,116,'3) 3 msemen → 6 DH, 9 → ?','#f2eff9',12,1)+'</svg>'
}; })(),
  doors: [
{id:"maths-1ac-priorites",title:"Les priorités des opérations",ar:"أسبقية العمليات",ill:"plateau",bet:{"q": "Pour 1 thé et 3 msemen, on paie :", "qAr": "ثمن كأس شاي و3 مسمنات:", "o": [["14 DH", "14 درهما"], ["10 DH", "10 دراهم"]], "cap": "× avant + : 3 × 2 = 6, puis 4 + 6 = 10 DH.", "capAr": "الضرب قبل الجمع: 3 × 2 = 6، ثم 4 + 6 = 10 دراهم."},hook:"Au four du quartier, un verre de thé coûte 4 DH et un msemen 2 DH. Yassine prend 1 thé et 3 msemen. Il écrit 4 + 3 × 2 et calcule de gauche à droite : 4 + 3 = 7, puis 7 × 2 = 14 DH. Combien paie-t-il vraiment ?",hookAr:"في فران الحومة، كأس الشاي بـ 4 دراهم والمسمن بـ 2 درهم. أخذ ياسين كأس شاي و3 مسمنات. كتب 4 + 3 × 2 وحسب من اليسار إلى اليمين: 4 + 3 = 7، ثم 7 × 2 = 14 درهما. كم يدفع فعلا؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "On calcule toujours de gauche à droite.", "v": false, "h": "Sans parenthèses, × et ÷ passent avant + et −."}, {"s": "Dans 4 + 3 × 2, on calcule d’abord 3 × 2.", "v": true, "h": "× avant +."}, {"s": "Ce qui est entre parenthèses se calcule en premier.", "v": true, "h": "Même si c’est une addition."}]}, {"t": "num", "title": "Exercice", "q": "Calcule 5 + 2 × 6.", "ans": 17, "tol": 0.001, "unit": "", "ph": "résultat", "h": "D’abord 2 × 6."}, {"t": "qcm", "title": "Je fais seul", "q": "20 − 2 × 5 est égal à :", "o": ["10", "90", "30"], "a": 0, "h": "D’abord 2 × 5 = 10."}],reveal:"Les 3 msemen coûtent 3 × 2 = 6 DH : on calcule ce produit d’abord, puis on ajoute le thé : 4 + 6 = 10 DH. Sans parenthèses, la multiplication passe avant l’addition.",revealAr:"المسمنات الثلاثة ثمنها 3 × 2 = 6 دراهم: نحسب هذا الجداء أولا، ثم نضيف الشاي: 4 + 6 = 10 دراهم. بدون أقواس، الضرب قبل الجمع.",cliff:"5 amis prennent chacun 1 msemen à 2 DH et 1 thé à 4 DH. Yassine calcule 5 × 2 + 4 = 14 DH. Combien paient-ils vraiment ?",cliffAr:"5 أصدقاء أخذ كل واحد منهم مسمنا بـ 2 درهم وكأس شاي بـ 4 دراهم. يحسب ياسين 5 × 2 + 4 = 14 درهما. كم يدفعون فعلا؟"},
{id:"maths-1ac-developpement",title:"Développer : k × (a + b)",ar:"النشر",ill:"amis",bet:{"q": "Les 5 amis paient :", "qAr": "يدفع الأصدقاء الخمسة:", "o": [["14 DH", "14 درهما"], ["30 DH", "30 درهما"], ["11 DH", "11 درهما"]], "cap": "Chacun paie 2 + 4 = 6 DH : 5 × (2 + 4) = 10 + 20 = 30 DH.", "capAr": "كل واحد يدفع 2 + 4 = 6 دراهم: 5 × (2 + 4) = 10 + 20 = 30 درهما."},key:{"q": "4 + 3 × 2 =", "o": ["10", "14", "24"], "a": 0, "h": "× avant +."},hook:"5 amis prennent chacun 1 msemen à 2 DH et 1 thé à 4 DH. Yassine calcule 5 × 2 + 4 = 14 DH. Mais il a payé un seul thé pour cinq ! Combien paient-ils vraiment ?",hookAr:"5 أصدقاء أخذ كل واحد منهم مسمنا بـ 2 درهم وكأس شاي بـ 4 دراهم. يحسب ياسين 5 × 2 + 4 = 14 درهما. لكنه دفع ثمن كأس واحدة للخمسة! كم يدفعون فعلا؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "k × (a + b) = k × a + b.", "v": false, "h": "k multiplie chaque terme : k × a + k × b."}, {"s": "5 × (2 + 4) = 5 × 2 + 5 × 4.", "v": true, "h": "C’est développer."}, {"s": "k × (a − b) = k × a − k × b.", "v": true, "h": "Le signe − reste."}]}, {"t": "num", "title": "Exercice", "q": "Calcule 7 × 12 en écrivant 7 × (10 + 2).", "ans": 84, "tol": 0.001, "unit": "", "ph": "résultat", "h": "7 × 10 + 7 × 2."}, {"t": "qcm", "title": "Je fais seul", "q": "3 × (10 − 2) est égal à :", "o": ["24", "28", "11"], "a": 0, "h": "3 × 10 − 3 × 2."}],reveal:"Chaque ami paie 2 + 4 = 6 DH, donc 5 × (2 + 4) = 30 DH. En développant : 5 × 2 + 5 × 4 = 10 + 20 = 30 DH. Le 5 multiplie chaque terme de la parenthèse, le thé aussi.",revealAr:"كل صديق يدفع 2 + 4 = 6 دراهم، إذن 5 × (2 + 4) = 30 درهما. بالنشر: 5 × 2 + 5 × 4 = 10 + 20 = 30 درهما. العدد 5 يضرب كل حد داخل القوس، والشاي أيضا.",cliff:"Au moulin, 2 kg de farine coûtent 14 DH. Pour 6 kg, Yassine dit : « J’ajoute 4 kg, donc 4 DH : 18 DH. » Combien coûtent vraiment 6 kg ?",cliffAr:"عند الطحان، 2 كلغ من الدقيق بـ 14 درهما. من أجل 6 كلغ يقول ياسين: «زدت 4 كلغ، إذن 4 دراهم: 18 درهما». كم ثمن 6 كلغ فعلا؟"},
{id:"maths-1ac-proportionnalite",title:"La proportionnalité",ar:"التناسبية",ill:"farine",bet:{"q": "6 kg de farine coûtent :", "qAr": "ثمن 6 كلغ من الدقيق:", "o": [["18 DH", "18 درهما"], ["42 DH", "42 درهما"], ["84 DH", "84 درهما"]], "cap": "6 kg = 3 fois 2 kg, donc le prix est multiplié par 3 : 14 × 3 = 42 DH.", "capAr": "6 كلغ = 3 مرات 2 كلغ، إذن الثمن يضرب في 3: 14 × 3 = 42 درهما."},key:{"q": "5 × (2 + 4) =", "o": ["30", "14", "11"], "a": 0, "h": "5 × 6."},hook:"Le four achète sa farine au moulin : 2 kg coûtent 14 DH. Pour 6 kg, Yassine dit : « J’ajoute 4 kg, donc j’ajoute 4 DH : 18 DH. » Combien coûtent vraiment 6 kg ?",hookAr:"يشتري الفران دقيقه من الطحان: 2 كلغ بـ 14 درهما. من أجل 6 كلغ يقول ياسين: «زدت 4 كلغ، إذن أزيد 4 دراهم: 18 درهما». كم ثمن 6 كلغ فعلا؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Si les kilos sont multipliés par 3, le prix est multiplié par 3.", "v": true, "h": "Le prix est proportionnel à la masse."}, {"s": "Si on ajoute 4 kg, on ajoute 4 DH.", "v": false, "h": "Un kilo ne coûte pas 1 DH ici."}, {"s": "Prix d’un kilo = prix ÷ nombre de kilos.", "v": true, "h": "14 ÷ 2."}]}, {"t": "num", "title": "Exercice", "q": "Quel est le prix d’un kilo de farine, en DH ?", "ans": 7, "tol": 0.001, "unit": "DH", "ph": "en DH", "h": "14 ÷ 2."}, {"t": "qcm", "title": "Je fais seul", "q": "5 kg de cette farine coûtent :", "o": ["35 DH", "17 DH", "70 DH"], "a": 0, "h": "7 DH × 5."}],reveal:"6 kg, c’est 3 fois 2 kg : le prix est aussi multiplié par 3, 14 × 3 = 42 DH. Autre chemin : 1 kg coûte 14 ÷ 2 = 7 DH, donc 6 kg coûtent 6 × 7 = 42 DH. En proportionnalité, on multiplie, on n’ajoute pas.",revealAr:"6 كلغ هي 3 مرات 2 كلغ: الثمن أيضا يضرب في 3، 14 × 3 = 42 درهما. طريق آخر: 1 كلغ بـ 14 ÷ 2 = 7 دراهم، إذن 6 كلغ بـ 6 × 7 = 42 درهما. في التناسبية نضرب ولا نجمع.",cliff:"Dernier défi : la commande du four, en trois étapes, réunit les trois portes. Prêt ?",cliffAr:"آخر تحد: طلبية الفران في ثلاث مراحل تجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-calcul-1ac",chest:true,course:false,title:"Coffre : le défi du four",ar:"الصندوق: تحدي الفران",ill:"defi",key:{"q": "6 kg de farine à 14 DH les 2 kg :", "o": ["42 DH", "18 DH", "84 DH"], "a": 0, "h": "14 × 3."},hook:"Le défi du four, en trois étapes : 1) Calcule 2 + 3 × 4 en respectant les priorités. 2) Développe 4 × (5 + 3), puis vérifie en calculant la parenthèse d’abord. 3) 3 msemen coûtent 6 DH : combien coûtent 9 msemen ? Explique sans ajouter.",hookAr:"تحدي الفران في ثلاث مراحل: 1) احسب 2 + 3 × 4 مع احترام الأسبقية. 2) انشر 4 × (5 + 3)، ثم تحقق بحساب القوس أولا. 3) 3 مسمنات بـ 6 دراهم: كم ثمن 9 مسمنات؟ اشرح دون أن تجمع."}
  ],
  audio: ["audio/cl1ac-bab1.mp3", "audio/cl1ac-bab2.mp3", "audio/cl1ac-bab3.mp3", "audio/cl1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"On calcule toujours de gauche à droite.": "نحسب دائما من اليسار إلى اليمين.",
"Sans parenthèses, × et ÷ passent avant + et −.": "بدون أقواس، × و ÷ قبل + و −.",
"Dans 4 + 3 × 2, on calcule d’abord 3 × 2.": "في 4 + 3 × 2 نحسب أولا 3 × 2.",
"× avant +.": "× قبل +.",
"Ce qui est entre parenthèses se calcule en premier.": "ما بين الأقواس يُحسب أولا.",
"Même si c’est une addition.": "حتى لو كان جمعا.",
"Calcule 5 + 2 × 6.": "احسب 5 + 2 × 6.",
"D’abord 2 × 6.": "أولا 2 × 6.",
"20 − 2 × 5 est égal à :": "20 − 2 × 5 يساوي:",
"D’abord 2 × 5 = 10.": "أولا 2 × 5 = 10.",
"k multiplie chaque terme : k × a + k × b.": "k يضرب كل حد: k × a + k × b.",
"C’est développer.": "هذا هو النشر.",
"Le signe − reste.": "الإشارة − تبقى.",
"Calcule 7 × 12 en écrivant 7 × (10 + 2).": "احسب 7 × 12 بكتابة 7 × (10 + 2).",
"3 × (10 − 2) est égal à :": "3 × (10 − 2) يساوي:",
"Si les kilos sont multipliés par 3, le prix est multiplié par 3.": "إذا ضُرب عدد الكيلوغرامات في 3، يُضرب الثمن في 3.",
"Le prix est proportionnel à la masse.": "الثمن متناسب مع الكتلة.",
"Si on ajoute 4 kg, on ajoute 4 DH.": "إذا أضفنا 4 kg نضيف 4 DH.",
"Un kilo ne coûte pas 1 DH ici.": "الكيلوغرام هنا لا يكلف 1 DH.",
"Prix d’un kilo = prix ÷ nombre de kilos.": "ثمن الكيلوغرام = الثمن ÷ عدد الكيلوغرامات.",
"Quel est le prix d’un kilo de farine, en DH ?": "ما ثمن كيلوغرام واحد من الدقيق بالدرهم؟",
"5 kg de cette farine coûtent :": "5 kg من هذا الدقيق ثمنها:",
"6 kg de farine à 14 DH les 2 kg :": "6 kg من الدقيق، علما أن 2 kg بـ 14 DH:"
});
