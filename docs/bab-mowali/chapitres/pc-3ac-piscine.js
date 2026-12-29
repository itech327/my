/* Carte de chapitre « الباب الموالي » · PC · 3AC · La piscine du quartier (révision du semestre).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Valeurs vérifiées par test/verif-pc-3ac-piscine.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "pc-3ac-piscine",
  storageKey: "bab_mowali_pc3acpiscine_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "PC · 3AC · La piscine du quartier (révision du semestre)",
  kickerAr: "الفيزياء والكيمياء · الثالثة إعدادي · مسبح الحي (مراجعة الدورة)",
  levelLabel: "Les 3APIC ensemble", levelLabelAr: "تلاميذ الثالثة إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: {"donePct": [74, 47, 21], "stuck": [1, 3, 0]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 echelle:'<svg class="illu" '+W+'>'+
  '<rect x="20" y="96" width="280" height="50" fill="#6ccdb6" fill-opacity=".3"/>'+
  '<path d="M90 30 v110 M130 30 v110" stroke="#aaa3bf" stroke-width="5"/>'+
  [50,74,98,122].map(function(y){return '<line x1="90" y1="'+y+'" x2="130" y2="'+y+'" stroke="#aaa3bf" stroke-width="4"/>'}).join('')+
  '<circle class="a-pulse" cx="90" cy="70" r="6" fill="#f27b60" fill-opacity=".8"/><circle cx="130" cy="104" r="7" fill="#f27b60" fill-opacity=".8"/>'+
  '<path d="M210 30 v110 M250 30 v110" stroke="#f2eff9" stroke-width="5" stroke-opacity=".8"/>'+[50,74,98,122].map(function(y){return '<line x1="210" y1="'+y+'" x2="250" y2="'+y+'" stroke="#f2eff9" stroke-opacity=".8" stroke-width="4"/>'}).join('')+
  T(110,22,'fer','#f27b60',12,1)+T(230,22,'aluminium','#f2eff9',12,1)+'<g class="scn-pre a-pulse">'+T(284,84,'?','#ffcf5c',16,1)+'</g>'+'<g class="scn-rev">'+'<path d="M206 26 v118 M254 26 v118" stroke="#6ccdb6" stroke-width="2" stroke-dasharray="3 2"/>'+T(284,70,'couche','#6ccdb6',10,1)+T(284,84,'d’oxyde','#6ccdb6',10,1)+T(284,98,'protectrice','#6ccdb6',10,1)+'</g>'+'</svg>',
 ph:'<svg class="illu" '+W+'>'+
  '<defs><linearGradient id="g3" x1="0" x2="1"><stop offset="0" stop-color="#f27b60"/><stop offset=".5" stop-color="#6ccdb6"/><stop offset="1" stop-color="#9b92dc"/></linearGradient></defs>'+
  '<rect x="30" y="90" width="260" height="14" rx="7" fill="url(#g3)"/>'+
  [[7,'7'],[7.6,''],[8.1,'8,1']].map(function(p){var x=30+p[0]*260/14;return '<line x1="'+x+'" y1="84" x2="'+x+'" y2="64" stroke="#f2eff9" stroke-width="1.5"/>'+(p[1]?T(x,58,p[1],'#f2eff9',11,1):'')}).join('')+
  '<rect x="'+(30+7.2*260/14)+'" y="108" width="'+(0.4*260/14)+'" height="8" fill="#ffcf5c"/>'+T(166,134,'idéal : 7,2 à 7,6','#ffcf5c',11,1)+'<g class="scn-pre a-pulse">'+T(160,28,'eau de la piscine : 8,1','#aaa3bf',12,1)+'</g>'+'<g class="scn-rev">'+'<path d="M'+(30+8.1*260/14)+' 74 C'+(30+7.9*260/14)+' 60 '+(30+7.8*260/14)+' 60 '+(30+7.6*260/14)+' 74" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+T(160,28,'trop basique : baisser de 0,5','#ffcf5c',12,1)+'</g>'+'</svg>',
 tubes:'<svg class="illu" '+W+'>'+
  [['#6ccdb6','?'],['#f27b60','?'],['#9b92dc','?']].map(function(c,i){var x=70+i*90;return '<path d="M'+x+' 30 v84 a12 12 0 0 0 24 0 v-84" fill="'+c[0]+'" fill-opacity=".2" stroke="#f2eff9" stroke-width="2"/><ellipse cx="'+(x+12)+'" cy="112" rx="9" ry="7" fill="'+c[0]+'"/>'+'<g class="scn-pre a-pulse">'+T(x+12,146,c[1],c[0],13,1)+'</g>'}).join('')+
  T(160,18,'+ soude','#aaa3bf',11,1)+'<g class="scn-rev">'+T(82,146,'Fe²⁺','#6ccdb6',12,1)+T(172,146,'Fe³⁺','#f27b60',12,1)+T(262,146,'Cu²⁺','#9b92dc',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="44" y="14" width="232" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) 4 Fe + 3 O₂ → ?','#f2eff9',12,1)+T(160,92,'2) pH 8,1 : acide ou basique ?','#f2eff9',12,1)+T(160,118,'3) précipité bleu : quel ion ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "L’échelle en aluminium reste brillante parce que l’aluminium :", "qAr": "سلم الألومنيوم يبقى لامعا لأن الألومنيوم:", "o": [["ne réagit pas avec l’air", "لا يتفاعل مع الهواء"], ["réagit, mais son oxyde le protège", "يتفاعل، لكن أكسيده يحميه"]], "cap": "Une fine couche d’oxyde d’aluminium, compacte, protège le métal.", "capAr": "طبقة رقيقة متماسكة من أكسيد الألومنيوم تحمي الفلز."},id:"pc-3ac-metaux-oxydation",title:"L’oxydation des métaux",ar:"أكسدة الفلزات",ill:"echelle",hook:"À la piscine du quartier, la vieille échelle en fer est couverte de rouille. La nouvelle, en aluminium, reste brillante depuis des années. Nadia dit : « L’aluminium ne réagit pas avec l’air. » A-t-elle raison ?",hookAr:"في مسبح الحي، السلم القديم من الحديد مغطى بالصدأ. أما الجديد، من الألومنيوم، فيبقى لامعا منذ سنوات. تقول نادية: «الألومنيوم لا يتفاعل مع الهواء». هل هي محقة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Le fer rouille en présence d’air et d’eau.", "v": true, "h": "La rouille est un oxyde de fer."}, {"s": "Seul le fer réagit avec le dioxygène de l’air ; l’aluminium, jamais.", "v": false, "h": "Il réagit, mais sa couche d’oxyde le protège."}, {"s": "La rouille est poreuse et laisse l’oxydation continuer.", "v": true, "h": "C’est pour cela que le fer se ronge."}]}, {"t": "num", "title": "Exercice", "q": "4 Fe + 3 O₂ → 2 Fe₂O₃. Combien d’atomes de fer réagissent avec 6 molécules de O₂ ?", "ans": 8, "tol": 0.001, "unit": "", "ph": "atomes de fer", "h": "Deux fois plus de O₂, donc deux fois plus de Fe."}, {"t": "qcm", "title": "Je fais seul", "q": "Pour protéger l’échelle en fer, on peut :", "o": ["la peindre", "la laisser mouillée", "la laver à l’eau salée"], "a": 0, "h": "La peinture l’isole de l’air et de l’eau."}],reveal:"Non. L’aluminium réagit avec le dioxygène de l’air, mais il se couvre d’une fine couche d’oxyde d’aluminium, compacte, qui le protège. La rouille du fer, elle, est poreuse : l’oxydation continue en profondeur.",revealAr:"لا. الألومنيوم يتفاعل مع ثنائي الأكسجين في الهواء، لكنه يتغطى بطبقة رقيقة متماسكة من أكسيد الألومنيوم تحميه. أما صدأ الحديد فمسامي: تستمر الأكسدة في العمق.",cliff:"Le maître-nageur mesure le pH de l’eau : 8,1. L’idéal est entre 7,2 et 7,6. L’eau est-elle trop acide ou trop basique, et de combien doit baisser le pH au minimum ?",cliffAr:"يقيس المنقذ pH الماء: 8,1. المثالي بين 7,2 و 7,6. هل الماء حمضي أكثر من اللازم أم قاعدي أكثر من اللازم، وبكم يجب أن ينخفض pH على الأقل؟"},
{bet:{"q": "Une eau de pH 8,1 est :", "qAr": "ماء pH فيه 8,1 هو:", "o": [["trop acide", "حمضي أكثر من اللازم"], ["trop basique", "قاعدي أكثر من اللازم"]], "cap": "8,1 > 7 : basique. Il faut baisser le pH d’au moins 0,5.", "capAr": "8,1 > 7: قاعدي. يجب خفض pH بـ 0,5 على الأقل."},id:"pc-3ac-ph",title:"Le pH",ar:"pH المحاليل",ill:"ph",key:{"q": "4 Fe + 3 O₂ → 2 Fe₂O₃ : avec 6 O₂, il faut", "o": ["8 Fe", "6 Fe", "4 Fe"], "a": 0, "h": "Double de 4."},hook:"Le maître-nageur mesure le pH de l’eau de la piscine : 8,1. Pour le confort des nageurs, il doit être entre 7,2 et 7,6. L’eau est-elle trop acide ou trop basique ? De combien le pH doit-il baisser, au minimum ?",hookAr:"يقيس المنقذ pH ماء المسبح: 8,1. لراحة السباحين يجب أن يكون بين 7,2 و 7,6. هل الماء حمضي أكثر من اللازم أم قاعدي أكثر من اللازم؟ وبكم يجب أن ينخفض pH على الأقل؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Une solution de pH supérieur à 7 est basique.", "v": true, "h": "pH > 7 : basique."}, {"s": "Une eau de pH 8,1 est acide.", "v": false, "h": "8,1 > 7 : elle est basique."}, {"s": "On verse l’acide dans l’eau, jamais l’inverse.", "v": true, "h": "Verser l’eau dans l’acide peut le faire gicler : on verse toujours l’acide dans l’eau."}]}, {"t": "num", "title": "Exercice", "q": "De combien le pH doit-il baisser, au minimum, pour passer de 8,1 à 7,6 ?", "ans": 0.5, "tol": 0.001, "unit": "", "ph": "baisse du pH", "h": "8,1 − 7,6."}, {"t": "qcm", "title": "Je fais seul", "q": "Pour faire baisser le pH de l’eau, le maître-nageur ajoute :", "o": ["un produit acide", "un produit basique", "du sel"], "a": 0, "h": "Un acide rapproche le pH de 7, puis en dessous."}],reveal:"pH 8,1 > 7 : l’eau est trop basique. Pour atteindre 7,6, le pH doit baisser d’au moins 8,1 − 7,6 = 0,5. Le maître-nageur ajoute un produit acide, en le versant dans l’eau.",revealAr:"pH 8,1 > 7: الماء قاعدي أكثر من اللازم. للوصول إلى 7,6 يجب أن ينخفض pH على الأقل بـ 8,1 − 7,6 = 0,5. يضيف المنقذ منتوجا حمضيا، يصبه في الماء.",cliff:"Le laboratoire analyse trois flacons d’eau de la piscine. Avec quelques gouttes de soude, ils donnent un précipité vert, un précipité rouille et un précipité bleu. Quels ions contiennent-ils ?",cliffAr:"يحلل المختبر ثلاث قارورات من ماء المسبح. بقطرات من الصودا تعطي راسبا أخضر وراسبا بلون الصدأ وراسبا أزرق. ما الأيونات التي تحتويها؟"},
{bet:{"q": "Le précipité couleur rouille révèle :", "qAr": "الراسب بلون الصدأ يكشف:", "o": [["Fe²⁺", "Fe²⁺"], ["Fe³⁺", "Fe³⁺"], ["Cu²⁺", "Cu²⁺"]], "cap": "Vert : Fe²⁺, rouille : Fe³⁺, bleu : Cu²⁺.", "capAr": "أخضر: Fe²⁺، بلون الصدأ: Fe³⁺، أزرق: Cu²⁺."},id:"pc-3ac-tests-ions",title:"Les tests d’ions",ar:"الكشف عن الأيونات",ill:"tubes",key:{"q": "Pour passer de pH 8,1 à 7,6, le pH baisse de :", "o": ["0,5", "1,5", "15,7"], "a": 0, "h": "8,1 − 7,6."},hook:"Le laboratoire analyse trois flacons d’eau de la piscine. Avec quelques gouttes de soude, le premier donne un précipité vert, le deuxième un précipité couleur rouille, le troisième un précipité bleu. Quels ions contient chaque flacon ?",hookAr:"يحلل المختبر ثلاث قارورات من ماء المسبح. بقطرات من الصودا تعطي الأولى راسبا أخضر، والثانية راسبا بلون الصدأ، والثالثة راسبا أزرق. ما الأيونات في كل قارورة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Avec la soude, les ions Cu²⁺ donnent un précipité bleu.", "v": true, "h": "Hydroxyde de cuivre."}, {"s": "Les ions Fe³⁺ donnent un précipité vert.", "v": false, "h": "Vert : Fe²⁺. Rouille : Fe³⁺."}, {"s": "Le nitrate d’argent révèle les ions chlorure Cl⁻.", "v": true, "h": "Précipité blanc qui noircit à la lumière."}]}, {"t": "num", "title": "Exercice", "q": "Combien d’ions OH⁻ faut-il pour précipiter 3 ions Fe³⁺ ?", "ans": 9, "tol": 0.001, "unit": "", "ph": "ions OH⁻", "h": "Charge × nombre d’ions : 3 × 3."}, {"t": "qcm", "title": "Je fais seul", "q": "Un précipité couleur rouille avec la soude révèle :", "o": ["Fe³⁺", "Fe²⁺", "Cu²⁺"], "a": 0, "h": "Comme la couleur de la rouille."}],reveal:"Vert : ions fer II, Fe²⁺. Rouille : ions fer III, Fe³⁺. Bleu : ions cuivre II, Cu²⁺, souvent venus d’un produit anti-algues. Chaque ion se reconnaît à la couleur de son précipité.",revealAr:"أخضر: أيونات الحديد II، Fe²⁺. بلون الصدأ: أيونات الحديد III، Fe³⁺. أزرق: أيونات النحاس II، Cu²⁺، تأتي غالبا من منتوج مضاد للطحالب. كل أيون يُعرف بلون راسبه.",cliff:"Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?",cliffAr:"آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-semestre-pc3ac",chest:true,course:false,title:"Coffre : le défi du semestre",ar:"الصندوق: تحدي الدورة",ill:"defi",key:{"q": "Il faut combien d’ions OH⁻ pour 3 ions Fe³⁺ ?", "o": ["9", "3", "6"], "a": 0, "h": "3 × 3."},hook:"Le défi du semestre, en trois étapes : 1) Complète : 4 Fe + 3 O₂ → 2 … et nomme ce produit. 2) Une eau a un pH de 8,1 : est-elle acide, neutre ou basique ? 3) Un précipité bleu apparaît avec la soude : quel ion as-tu mis en évidence ?",hookAr:"تحدي الدورة في ثلاث مراحل: 1) أتمم: 4 Fe + 3 O₂ → 2 … وسمّ هذا الناتج. 2) ماء pH فيه 8,1: هل هو حمضي أم محايد أم قاعدي؟ 3) يظهر راسب أزرق مع الصودا: أي أيون كشفت عنه؟"}
  ],
  audio: ["audio/rvp3-bab1.mp3", "audio/rvp3-bab2.mp3", "audio/rvp3-bab3.mp3", "audio/rvp3-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le fer rouille en présence d’air et d’eau.": "يصدأ الحديد بوجود الهواء والماء.",
"La rouille est un oxyde de fer.": "الصدأ أكسيد للحديد.",
"Seul le fer réagit avec le dioxygène de l’air ; l’aluminium, jamais.": "الحديد وحده يتفاعل مع ثنائي أكسجين الهواء؛ الألومنيوم أبدا.",
"Il réagit, mais sa couche d’oxyde le protège.": "يتفاعل، لكن طبقة أكسيده تحميه.",
"La rouille est poreuse et laisse l’oxydation continuer.": "الصدأ مسامي ويترك الأكسدة تستمر.",
"C’est pour cela que le fer se ronge.": "لهذا يتآكل الحديد.",
"4 Fe + 3 O₂ → 2 Fe₂O₃. Combien d’atomes de fer réagissent avec 6 molécules de O₂ ?": "4 Fe + 3 O₂ → 2 Fe₂O₃. كم ذرة حديد تتفاعل مع 6 جزيئات من O₂؟",
"Deux fois plus de O₂, donc deux fois plus de Fe.": "ضعف O₂، إذن ضعف Fe.",
"Pour protéger l’échelle en fer, on peut :": "لحماية السلّم الحديدي يمكن:",
"La peinture l’isole de l’air et de l’eau.": "الصباغة تعزله عن الهواء والماء.",
"la peindre": "صباغته",
"la laisser mouillée": "تركه مبللا",
"la laver à l’eau salée": "غسله بالماء المملح",
"4 Fe + 3 O₂ → 2 Fe₂O₃ : avec 6 O₂, il faut": "4 Fe + 3 O₂ → 2 Fe₂O₃: مع 6 O₂ يلزم",
"Double de 4.": "ضعف 4.",
"Une solution de pH supérieur à 7 est basique.": "محلول pH أكبر من 7 قاعدي.",
"pH > 7 : basique.": "pH > 7: قاعدي.",
"Une eau de pH 8,1 est acide.": "ماء pH له 8,1 حمضي.",
"8,1 > 7 : elle est basique.": "8,1 > 7: إنه قاعدي.",
"On verse l’acide dans l’eau, jamais l’inverse.": "نصب الحمض في الماء، وليس العكس أبدا.",
"Verser l’eau dans l’acide peut le faire gicler : on verse toujours l’acide dans l’eau.": "صب الماء في الحمض قد يجعله يتطاير: نصب دائما الحمض في الماء.",
"De combien le pH doit-il baisser, au minimum, pour passer de 8,1 à 7,6 ?": "بكم يجب أن ينخفض pH على الأقل لينتقل من 8,1 إلى 7,6؟",
"Pour faire baisser le pH de l’eau, le maître-nageur ajoute :": "لخفض pH الماء يضيف المسؤول عن المسبح:",
"Un acide rapproche le pH de 7, puis en dessous.": "الحمض يقرّب pH من 7، ثم تحته.",
"un produit acide": "مادة حمضية",
"un produit basique": "مادة قاعدية",
"du sel": "الملح",
"Pour passer de pH 8,1 à 7,6, le pH baisse de :": "للانتقال من pH 8,1 إلى 7,6، ينخفض pH بـ:",
"Avec la soude, les ions Cu²⁺ donnent un précipité bleu.": "مع الصودا تعطي أيونات Cu²⁺ راسبا أزرق.",
"Hydroxyde de cuivre.": "هيدروكسيد النحاس.",
"Les ions Fe³⁺ donnent un précipité vert.": "أيونات Fe³⁺ تعطي راسبا أخضر.",
"Vert : Fe²⁺. Rouille : Fe³⁺.": "الأخضر: Fe²⁺. لون الصدأ: Fe³⁺.",
"Le nitrate d’argent révèle les ions chlorure Cl⁻.": "نترات الفضة تكشف أيونات الكلورور Cl⁻.",
"Précipité blanc qui noircit à la lumière.": "راسب أبيض يسودّ في الضوء.",
"Combien d’ions OH⁻ faut-il pour précipiter 3 ions Fe³⁺ ?": "كم أيون OH⁻ يلزم لترسيب 3 أيونات Fe³⁺؟",
"Charge × nombre d’ions : 3 × 3.": "الشحنة × عدد الأيونات: 3 × 3.",
"Un précipité couleur rouille avec la soude révèle :": "راسب بلون الصدأ مع الصودا يكشف:",
"Comme la couleur de la rouille.": "مثل لون الصدأ.",
"Il faut combien d’ions OH⁻ pour 3 ions Fe³⁺ ?": "كم أيون OH⁻ يلزم لـ 3 أيونات Fe³⁺؟"
});
