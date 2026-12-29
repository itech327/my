/* Carte de chapitre « الباب الموالي » · SVT · 3AC · Le couscous du vendredi (révision du semestre).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Valeurs vérifiées par test/verif-svt-3ac-couscous.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "svt-3ac-couscous",
  storageKey: "bab_mowali_svt3accouscous_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "SVT · 3AC · Le couscous du vendredi (révision du semestre)",
  kickerAr: "علوم الحياة والأرض · الثالثة إعدادي · كسكس الجمعة (مراجعة الدورة)",
  levelLabel: "Les 3APIC ensemble", levelLabelAr: "تلاميذ الثالثة إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: {"donePct": [75, 47, 21], "stuck": [1, 3, 0]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 tubes:'<svg class="illu" '+W+'>'+
  [['amidon + eau','#6ccdb6'],['amidon + salive','#ffcf5c']].map(function(t,i){var x=80+i*120;return '<path d="M'+x+' 30 v84 a14 14 0 0 0 28 0 v-84" fill="'+t[1]+'" fill-opacity=".3" stroke="#f2eff9" stroke-width="2"/>'+T(x+14,150,t[0],t[1],10,1)}).join('')+
  T(94,20,'témoin','#aaa3bf',10)+T(214,20,'37 °C','#aaa3bf',10)+'<g class="scn-pre a-pulse">'+T(290,80,'?','#f27b60',16,1)+'</g>'+'<g class="scn-rev">'+T(140,90,'rien','#aaa3bf',11,1)+T(262,90,'sucres','#ffcf5c',11,1)+'</g>'+'</svg>',
 pain:'<svg class="illu" '+W+'>'+
  '<path d="M60 100 q0 -50 60 -50 h40 q60 0 60 50 v20 h-160 z" fill="#ffcf5c" fill-opacity=".6" stroke="#ffcf5c" stroke-width="2"/>'+
  '<rect x="250" y="30" width="14" height="100" rx="7" fill="#2f2942" stroke="#f2eff9"/><rect x="254" y="80" width="6" height="46" fill="#6ccdb6"/><rect class="a-blink" x="254" y="44" width="6" height="36" fill="#f27b60" fill-opacity=".4"/>'+
  T(140,146,'mâché longtemps : sucré ?','#aaa3bf',11,1)+T(288,84,'37 °C','#6ccdb6',11,1)+'<g class="scn-pre">'+T(288,48,'80 °C ?','#f27b60',11,1)+'</g>'+'<g class="scn-rev">'+T(288,48,'80 °C :','#f27b60',10,1)+T(288,62,'détruite','#f27b60',10,1)+T(288,98,'idéal','#6ccdb6',10,1)+'</g>'+'</svg>',
 souffle:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="40" width="110" height="80" rx="10" fill="#6ccdb6" fill-opacity=".15" stroke="#6ccdb6"/><rect x="180" y="40" width="110" height="80" rx="10" fill="#f27b60" fill-opacity=".15" stroke="#f27b60"/>'+
  T(85,30,'air inspiré','#6ccdb6',11,1)+T(235,30,'air expiré','#f27b60',11,1)+
  T(85,72,'O₂ : 21 %','#f2eff9',12,1)+T(85,98,'CO₂ : 0,04 %','#f2eff9',12,1)+T(235,72,'O₂ : 16 %','#f2eff9',12,1)+T(235,98,'CO₂ : 4 %','#f2eff9',12,1)+
  '<path class="a-flow" d="M146 80 h28" fill="none" stroke="#aaa3bf" stroke-width="2"/><path d="M168 74 l6 6 l-6 6" fill="none" stroke="#aaa3bf" stroke-width="2"/>'+'<g class="scn-pre">'+T(160,146,'une respiration : 500 mL','#ffcf5c',11,1)+'</g>'+'<g class="scn-rev">'+T(160,146,'500 mL : 25 mL de O₂ gardés','#ffcf5c',11,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="14" width="240" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) l’enzyme de l’amidon : ?','#f2eff9',12,1)+T(160,92,'2) sa température idéale : ?','#f2eff9',12,1)+T(160,118,'3) O₂ retenu dans 10 L d’air : ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "L’amidon du pain, dans l’eau seule, pendant longtemps :", "qAr": "نشا الخبز في الماء وحده مدة طويلة:", "o": [["finit par se digérer", "يُهضم في النهاية"], ["ne se digère pas", "لا يُهضم"]], "cap": "Le témoin reste intact : il faut l’amylase de la salive.", "capAr": "الشاهد يبقى كما هو: يلزم أميلاز اللعاب."},id:"svt-3ac-digestion",title:"La digestion",ar:"الهضم",ill:"tubes",hook:"Après le couscous du vendredi, Ahmed se demande comment le pain devient nutriments. Il dit : « Pas besoin d’enzymes : si on laisse le pain assez longtemps dans l’eau, il se digère tout seul. » Au labo, le tube amidon + eau ne change pas, le tube amidon + salive à 37 °C, si. Qui a raison ?",hookAr:"بعد كسكس الجمعة يتساءل أحمد كيف يتحول الخبز إلى مغذيات. يقول: «لا حاجة للأنزيمات: إذا تركنا الخبز في الماء مدة كافية سيُهضم وحده». في المختبر، أنبوب النشا + الماء لا يتغير، أما أنبوب النشا + اللعاب عند 37 °C فيتغير. من المحق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Une enzyme transforme un aliment en nutriments.", "v": true, "h": "aliment + enzyme → nutriments."}, {"s": "L’eau seule digère l’amidon.", "v": false, "h": "Sans enzyme, l’amidon reste intact : c’est le tube témoin."}, {"s": "Chaque enzyme agit sur un aliment précis.", "v": true, "h": "L’amylase sur l’amidon, la pepsine sur les protéines."}]}, {"t": "num", "title": "Exercice", "q": "Un pain de 200 g contient 50 % d’amidon. Combien de grammes d’amidon l’amylase peut-elle attaquer ?", "ans": 100, "tol": 0.001, "unit": "g", "ph": "en g", "h": "50 % de 200."}, {"t": "qcm", "title": "Je fais seul", "q": "La pepsine, dans l’estomac acide, digère :", "o": ["les protéines", "l’amidon", "l’eau"], "a": 0, "h": "Une enzyme, un aliment."}],reveal:"Le tube témoin le prouve : l’eau seule ne digère rien. C’est l’amylase de la salive qui transforme l’amidon en sucres plus petits, à 37 °C. Chaque enzyme a son aliment et ses conditions.",revealAr:"الأنبوب الشاهد يثبت ذلك: الماء وحده لا يهضم شيئا. أميلاز اللعاب هو الذي يحول النشا إلى سكريات أصغر عند 37 °C. لكل أنزيم غذاؤه وشروطه.",cliff:"Ahmed mâche longtemps un morceau de pain : il devient sucré. Il dit : « Si ma bouche était à 80 °C, ça irait beaucoup plus vite ! » A-t-il raison ?",cliffAr:"يمضغ أحمد قطعة خبز مدة طويلة: تصير حلوة. يقول: «لو كان فمي عند 80 °C لكان ذلك أسرع بكثير!» هل هو محق؟"},
{bet:{"q": "À 80 °C, l’amylase :", "qAr": "عند 80 °C، الأميلاز:", "o": [["agit beaucoup plus vite", "ينشط أسرع بكثير"], ["est détruite", "يتخرب"]], "cap": "Elle agit le mieux vers 37 °C ; la forte chaleur la détruit.", "capAr": "ينشط أكثر قرب 37 °C، والحرارة القوية تخربه."},id:"svt-3ac-amylase",title:"L’amylase et la température",ar:"الأميلاز ودرجة الحرارة",ill:"pain",key:{"q": "Un pain de 200 g à 50 % d’amidon contient :", "o": ["100 g d’amidon", "50 g d’amidon", "150 g d’amidon"], "a": 0, "h": "50 % de 200."},hook:"Ahmed mâche longtemps un morceau de pain sans l’avaler : il finit par avoir un goût sucré. Il dit : « Si ma bouche était à 80 °C, l’amylase irait beaucoup plus vite ! » A-t-il raison ?",hookAr:"يمضغ أحمد قطعة خبز مدة طويلة دون أن يبلعها: يصير طعمها حلوا. يقول: «لو كان فمي عند 80 °C لاشتغل الأميلاز أسرع بكثير!» هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "L’amylase salivaire agit le mieux vers 37 °C.", "v": true, "h": "La température du corps."}, {"s": "Plus il fait chaud, plus l’amylase est rapide, sans limite.", "v": false, "h": "Une forte chaleur la détruit."}, {"s": "À 0 °C, l’amylase agit très lentement.", "v": true, "h": "Le froid la ralentit sans la détruire."}]}, {"t": "num", "title": "Exercice", "q": "À quelle température, en °C, l’amylase salivaire agit-elle le mieux ?", "ans": 37, "tol": 0.001, "unit": "°C", "ph": "en °C", "h": "La température du corps humain."}, {"t": "qcm", "title": "Je fais seul", "q": "De la salive bouillie, puis refroidie à 37 °C :", "o": ["n’agit plus sur l’amidon", "agit plus vite qu’avant", "agit comme avant"], "a": 0, "h": "La chaleur l’a détruite."}],reveal:"Non. L’amylase agit le mieux vers 37 °C, la température du corps. À 80 °C, la chaleur la détruit : elle n’agit plus, même si on la refroidit ensuite. Plus chaud ne veut pas dire plus rapide.",revealAr:"لا. الأميلاز ينشط أكثر قرب 37 °C، أي درجة حرارة الجسم. عند 80 °C تخربه الحرارة: لا ينشط بعدها حتى لو بردناه. الأسخن لا يعني الأسرع.",cliff:"Après le repas, Ahmed fait une balade. À chaque respiration, il inspire 500 mL d’air. L’air inspiré contient 21 % de dioxygène, l’air expiré 16 %. Combien de dioxygène son sang garde-t-il à chaque respiration ?",cliffAr:"بعد الوجبة يتمشى أحمد. في كل تنفس يستنشق 500 mL من الهواء. الهواء المستنشق فيه 21 % من ثنائي الأكسجين، والهواء المزفور 16 %. كم ثنائي أكسجين يحتفظ به دمه في كل تنفس؟"},
{bet:{"q": "L’air expiré contient :", "qAr": "الهواء المزفور فيه:", "o": [["plus du tout de dioxygène", "لا ثنائي أكسجين بتاتا"], ["encore environ 16 % de dioxygène", "حوالي 16 % من ثنائي الأكسجين"]], "cap": "Le corps garde 5 % : 25 mL sur 500 mL ; le CO₂ est multiplié par 100.", "capAr": "يحتفظ الجسم بـ 5 %: 25 mL من 500 mL، و CO₂ يُضرب في 100."},id:"svt-3ac-echanges-gazeux",title:"Les échanges gazeux",ar:"التبادلات الغازية",ill:"souffle",key:{"q": "L’amylase salivaire agit le mieux vers :", "o": ["37 °C", "80 °C", "0 °C"], "a": 0, "h": "Température du corps."},hook:"Après le repas, Ahmed fait une balade. À chaque respiration, il inspire 500 mL d’air. L’air inspiré contient 21 % de dioxygène et 0,04 % de CO₂ ; l’air expiré, 16 % de dioxygène et 4 % de CO₂. Combien de dioxygène son corps garde-t-il à chaque respiration ? Et le CO₂ ?",hookAr:"بعد الوجبة يتمشى أحمد. في كل تنفس يستنشق 500 mL من الهواء. الهواء المستنشق فيه 21 % من ثنائي الأكسجين و 0,04 % من CO₂؛ والهواء المزفور فيه 16 % من ثنائي الأكسجين و 4 % من CO₂. كم ثنائي أكسجين يحتفظ به جسمه في كل تنفس؟ وماذا عن CO₂؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Dans les alvéoles, le dioxygène passe de l’air vers le sang.", "v": true, "h": "Et le CO₂ du sang vers l’air."}, {"s": "Tout le dioxygène de l’air inspiré reste dans le corps.", "v": false, "h": "L’air expiré en contient encore environ 16 %."}, {"s": "L’air expiré trouble l’eau de chaux plus que l’air ambiant.", "v": true, "h": "Il est riche en CO₂."}]}, {"t": "num", "title": "Exercice", "q": "Sur 500 mL d’air, le corps garde 21 % − 16 % = 5 % de dioxygène. Combien de mL ?", "ans": 25, "tol": 0.001, "unit": "mL", "ph": "en mL", "h": "5 % de 500."}, {"t": "qcm", "title": "Je fais seul", "q": "La proportion de CO₂ passe de 0,04 % à 4 %. Elle est multipliée par :", "o": ["100", "4", "10"], "a": 0, "h": "4 ÷ 0,04."}],reveal:"Le corps garde 21 % − 16 % = 5 % de l’air inspiré, soit 5 % de 500 mL = 25 mL de dioxygène à chaque respiration. Le CO₂, lui, passe de 0,04 % à 4 % : il est multiplié par 100. Ces échanges se font dans les alvéoles.",revealAr:"يحتفظ الجسم بـ 21 % − 16 % = 5 % من الهواء المستنشق، أي 5 % من 500 mL = 25 mL من ثنائي الأكسجين في كل تنفس. أما CO₂ فينتقل من 0,04 % إلى 4 %: يُضرب في 100. هذه التبادلات تتم في الحويصلات الرئوية.",cliff:"Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?",cliffAr:"آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-semestre-svt3ac",chest:true,course:false,title:"Coffre : le défi du semestre",ar:"الصندوق: تحدي الدورة",ill:"defi",key:{"q": "Sur 500 mL d’air, le corps garde :", "o": ["25 mL de dioxygène", "80 mL de dioxygène", "5 mL de dioxygène"], "a": 0, "h": "5 % de 500."},hook:"Le défi du semestre, en trois étapes : 1) Quelle enzyme de la salive digère l’amidon, et en quoi le transforme-t-elle ? 2) À quelle température agit-elle le mieux, et que se passe-t-il à 80 °C ? 3) Une personne respire 10 L d’air : combien de dioxygène son corps garde-t-il (21 % → 16 %) ?",hookAr:"تحدي الدورة في ثلاث مراحل: 1) أي أنزيم في اللعاب يهضم النشا، وإلى ماذا يحوله؟ 2) عند أي درجة حرارة ينشط أكثر، وماذا يحدث عند 80 °C؟ 3) شخص يتنفس 10 L من الهواء: كم ثنائي أكسجين يحتفظ به جسمه (21 % ← 16 %)؟"}
  ],
  audio: ["audio/rvs3-bab1.mp3", "audio/rvs3-bab2.mp3", "audio/rvs3-bab3.mp3", "audio/rvs3-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Une enzyme transforme un aliment en nutriments.": "الأنزيم يحوّل غذاء إلى مغذيات.",
"aliment + enzyme → nutriments.": "غذاء + أنزيم ← مغذيات.",
"L’eau seule digère l’amidon.": "الماء وحده يهضم النشا.",
"Sans enzyme, l’amidon reste intact : c’est le tube témoin.": "بدون أنزيم يبقى النشا سليما: إنه الأنبوب الشاهد.",
"Chaque enzyme agit sur un aliment précis.": "كل أنزيم يؤثر على غذاء محدد.",
"L’amylase sur l’amidon, la pepsine sur les protéines.": "الأميلاز على النشا، والبيبسين على البروتينات.",
"Un pain de 200 g contient 50 % d’amidon. Combien de grammes d’amidon l’amylase peut-elle attaquer ?": "خبزة من 200 g تحتوي على 50 % من النشا. كم غراما من النشا يمكن أن يهاجمه الأميلاز؟",
"50 % de 200.": "50 % من 200.",
"La pepsine, dans l’estomac acide, digère :": "البيبسين، في المعدة الحمضية، يهضم:",
"Une enzyme, un aliment.": "أنزيم واحد، غذاء واحد.",
"les protéines": "البروتينات",
"l’amidon": "النشا",
"l’eau": "الماء",
"Un pain de 200 g à 50 % d’amidon contient :": "خبزة من 200 g بها 50 % من النشا تحتوي على:",
"100 g d’amidon": "100 g من النشا",
"50 g d’amidon": "50 g من النشا",
"150 g d’amidon": "150 g من النشا",
"L’amylase salivaire agit le mieux vers 37 °C.": "الأميلاز اللعابي يعمل أحسن في حوالي 37 °C.",
"La température du corps.": "درجة حرارة الجسم.",
"Plus il fait chaud, plus l’amylase est rapide, sans limite.": "كلما ارتفعت الحرارة كان الأميلاز أسرع، بلا حد.",
"Une forte chaleur la détruit.": "الحرارة الشديدة تخرّبه.",
"À 0 °C, l’amylase agit très lentement.": "في 0 °C يعمل الأميلاز ببطء شديد.",
"Le froid la ralentit sans la détruire.": "البرد يبطئه دون أن يخربه.",
"À quelle température, en °C, l’amylase salivaire agit-elle le mieux ?": "في أي درجة حرارة بـ °C يعمل الأميلاز اللعابي أحسن؟",
"La température du corps humain.": "درجة حرارة جسم الإنسان.",
"De la salive bouillie, puis refroidie à 37 °C :": "لعاب مغلي، ثم مبرد إلى 37 °C:",
"La chaleur l’a détruite.": "الحرارة خرّبته.",
"n’agit plus sur l’amidon": "لم يعد يؤثر على النشا",
"agit plus vite qu’avant": "يؤثر أسرع من قبل",
"agit comme avant": "يؤثر كما من قبل",
"L’amylase salivaire agit le mieux vers :": "الأميلاز اللعابي يعمل أحسن في حوالي:",
"Température du corps.": "درجة حرارة الجسم.",
"Dans les alvéoles, le dioxygène passe de l’air vers le sang.": "في الأسناخ ينتقل ثنائي الأكسجين من الهواء إلى الدم.",
"Et le CO₂ du sang vers l’air.": "و CO₂ من الدم إلى الهواء.",
"Tout le dioxygène de l’air inspiré reste dans le corps.": "كل ثنائي الأكسجين في الهواء المستنشق يبقى في الجسم.",
"L’air expiré en contient encore environ 16 %.": "الهواء المزفور ما زال يحتوي على حوالي 16 % منه.",
"L’air expiré trouble l’eau de chaux plus que l’air ambiant.": "الهواء المزفور يعكّر ماء الجير أكثر من الهواء المحيط.",
"Il est riche en CO₂.": "إنه غني بـ CO₂.",
"Sur 500 mL d’air, le corps garde 21 % − 16 % = 5 % de dioxygène. Combien de mL ?": "من 500 mL من الهواء يحتفظ الجسم بـ 21 % − 16 % = 5 % من ثنائي الأكسجين. كم mL؟",
"5 % de 500.": "5 % من 500.",
"La proportion de CO₂ passe de 0,04 % à 4 %. Elle est multipliée par :": "نسبة CO₂ تنتقل من 0,04 % إلى 4 %. تُضرب في:",
"Sur 500 mL d’air, le corps garde :": "من 500 mL من الهواء يحتفظ الجسم بـ:",
"25 mL de dioxygène": "25 mL من ثنائي الأكسجين",
"80 mL de dioxygène": "80 mL من ثنائي الأكسجين",
"5 mL de dioxygène": "5 mL من ثنائي الأكسجين"
});
