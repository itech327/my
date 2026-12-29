/* Carte de chapitre « الباب الموالي » · PC · 1AC · Le hammam (révision du semestre).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Valeurs vérifiées par test/verif-pc-1ac-hammam.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "pc-1ac-hammam",
  storageKey: "bab_mowali_pc1achammam_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "PC · 1AC · Le hammam (révision du semestre)",
  kickerAr: "الفيزياء والكيمياء · الأولى إعدادي · الحمام (مراجعة الدورة)",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [81, 52, 25], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 marmite:'<svg class="illu" '+W+'>'+
  '<path d="M90 70 h110 v54 a12 12 0 0 1 -12 12 h-86 a12 12 0 0 1 -12 -12 z" fill="#aaa3bf" fill-opacity=".45" stroke="#aaa3bf" stroke-width="2"/>'+
  '<path class="a-float" d="M104 60 q6 -12 0 -24 M140 60 q6 -12 0 -24 M176 60 q6 -12 0 -24" fill="none" stroke="#f2eff9" stroke-opacity=".6" stroke-width="2"/>'+
  '<path class="a-pulse" d="M100 146 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10" fill="none" stroke="#f27b60" stroke-width="2.5"/>'+
  '<rect x="236" y="30" width="14" height="100" rx="7" fill="#2f2942" stroke="#f2eff9"/><rect x="240" y="44" width="6" height="82" fill="#f27b60"/>'+
  T(276,48,'100 °C','#f27b60',12,1)+'<g class="scn-pre">'+T(276,70,'… puis ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+'<line x1="226" y1="44" x2="258" y2="44" stroke="#ffcf5c" stroke-dasharray="4 3"/>'+T(276,72,'palier :','#ffcf5c',11,1)+T(276,90,'reste à 100 °C','#ffcf5c',11,1)+'</g>'+'</svg>',
 savon:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="70" width="140" height="70" fill="#6ccdb6" fill-opacity=".3" stroke="#6ccdb6"/>'+
  '<g class="scn-pre"><g class="a-float"><rect x="90" y="18" width="44" height="30" rx="6" fill="#ffcf5c" stroke="#1e1a2b"/>'+T(112,38,'savon','#1e1a2b',10,1)+'</g><path class="a-blink" d="M112 52 v12 M107 59 l5 6 l5 -6" fill="none" stroke="#f2eff9" stroke-width="1.5"/></g>'+
  T(250,52,'m = 120 g','#ffcf5c',13,1)+T(250,78,'V = 100 cm³','#ffcf5c',13,1)+'<g class="scn-pre">'+T(250,110,'flotte ou coule ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+'<rect x="90" y="106" width="44" height="30" rx="6" fill="#ffcf5c" stroke="#1e1a2b"/>'+T(112,126,'savon','#1e1a2b',10,1)+T(250,110,'ρ = 1,2 > 1 : coule','#f27b60',12,1)+'</g>'+'</svg>',
 sel:'<svg class="illu" '+W+'>'+
  '<path d="M60 40 v84 a10 10 0 0 0 10 10 h70 a10 10 0 0 0 10 -10 v-84" fill="#6ccdb6" fill-opacity=".3" stroke="#f2eff9" stroke-width="2"/>'+
  '<rect x="172" y="62" width="46" height="36" rx="4" fill="#f2eff9" fill-opacity=".85"/>'+T(195,85,'20 g','#1e1a2b',11,1)+
  T(105,150,'eau : 500 g','#6ccdb6',11,1)+T(195,118,'sel','#f2eff9',11,1)+T(270,70,'mélange :','#aaa3bf',11)+'<g class="scn-pre a-pulse">'+T(270,92,'? g','#f27b60',14,1)+'</g>'+'<g class="scn-rev">'+T(270,94,'520 g','#ffcf5c',15,1)+T(270,116,'le sel est dissous','#aaa3bf',10)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="50" y="14" width="220" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) glace → eau : ?','#f2eff9',12,1)+T(160,92,'2) 50 g pour 40 cm³ : coule ?','#f2eff9',12,1)+T(160,118,'3) 200 g d’eau + 15 g de sucre','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Pendant que l’eau bout, la température :", "qAr": "بينما الماء يغلي، درجة الحرارة:", "o": [["continue à monter", "تستمر في الارتفاع"], ["reste à 100 °C", "تبقى عند 100 °C"]], "cap": "Le thermomètre trace un palier : l’énergie sert à vaporiser l’eau.", "capAr": "مقياس الحرارة يرسم مرحلة ثبات: الطاقة تُستعمل لتبخير الماء."},id:"pc-1ac-changements-etat",title:"Les changements d’état",ar:"تحولات حالة المادة",ill:"marmite",hook:"Au hammam, Kenza chauffe une marmite d’eau sur un feu qui ne baisse jamais. Le thermomètre monte, puis reste bloqué à 100 °C pendant que l’eau bout. Kenza dit : « Le thermomètre est cassé, il devrait continuer à monter. » A-t-elle raison ?",hookAr:"في الحمام تسخن كنزة قدرا من الماء على نار لا تنخفض. يرتفع مقياس الحرارة، ثم يبقى ثابتا عند 100 °C بينما الماء يغلي. تقول كنزة: «مقياس الحرارة معطل، كان يجب أن يستمر في الارتفاع». هل هي محقة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Pendant l’ébullition de l’eau pure, la température reste constante.", "v": true, "h": "C’est un palier : l’énergie sert à changer l’état."}, {"s": "La fusion est le passage du liquide au solide.", "v": false, "h": "La fusion : solide → liquide. Liquide → solide : la solidification."}, {"s": "Un changement d’état ne change pas la masse.", "v": true, "h": "Seul l’état change."}]}, {"t": "num", "title": "Exercice", "q": "À quelle température l’eau pure bout-elle sous la pression normale ?", "ans": 100, "tol": 0.001, "unit": "°C", "ph": "en °C", "h": "C’est la valeur du palier d’ébullition."}, {"t": "qcm", "title": "Je fais seul", "q": "La buée sur le miroir du hammam vient d’un passage :", "o": ["gaz → liquide (liquéfaction)", "liquide → gaz (vaporisation)", "solide → liquide (fusion)"], "a": 0, "h": "La vapeur touche le miroir froid."}],reveal:"Non. Pendant l’ébullition, la température de l’eau pure reste à 100 °C : c’est un palier. L’énergie du feu ne fait plus monter la température, elle sert à transformer l’eau liquide en vapeur.",revealAr:"لا. أثناء غليان الماء الخالص تبقى درجة الحرارة عند 100 °C: إنه مرحلة ثبات. طاقة النار لم تعد ترفع درجة الحرارة، بل تحول الماء السائل إلى بخار.",cliff:"Un bloc de savon de 120 g occupe 100 cm³. Kenza le lâche dans le bassin. Va-t-il flotter ou couler ?",cliffAr:"قالب صابون كتلته 120 g يشغل 100 cm³. تسقطه كنزة في الحوض. هل سيطفو أم يغوص؟"},
{bet:{"q": "Le bloc de savon va :", "qAr": "قالب الصابون سـ:", "o": [["flotter, il est petit", "يطفو، فهو صغير"], ["couler", "يغوص"]], "cap": "ρ = 120 ÷ 100 = 1,2 g/cm³, plus que l’eau : il coule.", "capAr": "ρ = 120 ÷ 100 = 1,2 g/cm³، أكبر من الماء: يغوص."},id:"pc-1ac-masse-volumique",title:"La masse volumique",ar:"الكتلة الحجمية",ill:"savon",key:{"q": "Pendant l’ébullition, l’eau pure reste à :", "o": ["100 °C", "0 °C", "120 °C"], "a": 0, "h": "Palier d’ébullition."},hook:"Un bloc de savon de 120 g occupe un volume de 100 cm³. Kenza dit : « Il est petit et léger, il va flotter. » Va-t-il flotter ou couler dans l’eau du bassin ?",hookAr:"قالب صابون كتلته 120 g يشغل حجما قدره 100 cm³. تقول كنزة: «إنه صغير وخفيف، سيطفو». هل سيطفو أم يغوص في ماء الحوض؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "ρ = m ÷ V.", "v": true, "h": "Masse divisée par volume."}, {"s": "Un objet léger flotte toujours.", "v": false, "h": "Ce qui compte, c’est ρ comparée à celle de l’eau (1 g/cm³)."}, {"s": "1 mL = 1 cm³.", "v": true, "h": "Et 1 L = 1000 cm³."}]}, {"t": "num", "title": "Exercice", "q": "Masse volumique du savon : 120 g pour 100 cm³, en g/cm³ ?", "ans": 1.2, "tol": 0.001, "unit": "g/cm³", "ph": "en g/cm³", "h": "120 ÷ 100."}, {"t": "qcm", "title": "Je fais seul", "q": "L’huile a une masse volumique de 0,9 g/cm³. Versée dans l’eau, elle :", "o": ["flotte", "coule", "se mélange à l’eau"], "a": 0, "h": "0,9 < 1."}],reveal:"ρ = 120 ÷ 100 = 1,2 g/cm³. C’est plus que l’eau (1 g/cm³) : le savon coule, même s’il est petit. Ce n’est pas la masse seule qui compte, c’est la masse volumique.",revealAr:"ρ = 120 ÷ 100 = 1,2 g/cm³. هذا أكبر من الماء (1 g/cm³): الصابون يغوص رغم صغره. ليست الكتلة وحدها التي تهم، بل الكتلة الحجمية.",cliff:"Pour le bain de pieds, Kenza verse 20 g de sel dans 500 g d’eau. Le sel disparaît. Le mélange pèse-t-il encore 500 g ?",cliffAr:"لحمام القدمين تذيب كنزة 20 g من الملح في 500 g من الماء. يختفي الملح. هل ما زال الخليط يزن 500 g؟"},
{bet:{"q": "Le mélange eau + sel pèse :", "qAr": "خليط الماء والملح يزن:", "o": [["500 g : le sel a disparu", "500 g: الملح اختفى"], ["520 g", "520 g"], ["480 g", "480 g"]], "cap": "Le sel dissous est toujours là : 500 + 20 = 520 g.", "capAr": "الملح الذائب ما زال موجودا: 500 + 20 = 520 g."},id:"pc-1ac-melanges",title:"Les mélanges",ar:"الخلائط",ill:"sel",key:{"q": "120 g pour 100 cm³ : la masse volumique vaut", "o": ["1,2 g/cm³", "0,83 g/cm³", "220 g/cm³"], "a": 0, "h": "120 ÷ 100."},hook:"Pour le bain de pieds, Kenza verse 20 g de sel dans 500 g d’eau et remue. Le sel disparaît complètement. Elle dit : « Le sel a disparu, le mélange pèse 500 g. » A-t-elle raison ?",hookAr:"لحمام القدمين تضع كنزة 20 g من الملح في 500 g من الماء وتحرك. يختفي الملح تماما. تقول: «الملح اختفى، والخليط يزن 500 g». هل هي محقة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "L’eau salée est un mélange homogène.", "v": true, "h": "On ne distingue qu’un seul aspect."}, {"s": "Quand le sel se dissout, sa masse disparaît.", "v": false, "h": "Il est toujours là, dispersé dans l’eau."}, {"s": "L’eau et l’huile forment un mélange hétérogène.", "v": true, "h": "On voit deux couches."}]}, {"t": "num", "title": "Exercice", "q": "Masse du mélange : 500 g d’eau + 20 g de sel, en g ?", "ans": 520, "tol": 0.001, "unit": "g", "ph": "en g", "h": "m(mélange) = m(eau) + m(sel)."}, {"t": "qcm", "title": "Je fais seul", "q": "Pour récupérer le sel de l’eau salée, on peut :", "o": ["évaporer l’eau", "filtrer", "décanter"], "a": 0, "h": "Le sel dissous passe à travers un filtre."}],reveal:"Non. Le sel s’est dissous, il n’a pas disparu : le mélange homogène pèse 500 + 20 = 520 g. Si on évapore l’eau, on retrouve les 20 g de sel.",revealAr:"لا. الملح ذاب ولم يختف: الخليط المتجانس يزن 500 + 20 = 520 g. وإذا بخرنا الماء نسترجع 20 g من الملح.",cliff:"Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?",cliffAr:"آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-semestre-pc1ac",chest:true,course:false,title:"Coffre : le défi du semestre",ar:"الصندوق: تحدي الدورة",ill:"defi",key:{"q": "500 g d’eau + 20 g de sel donnent :", "o": ["520 g", "500 g", "480 g"], "a": 0, "h": "Les masses s’additionnent."},hook:"Le défi du semestre, en trois étapes : 1) Comment s’appelle le passage de la glace à l’eau liquide ? 2) Un objet de 50 g occupe 40 cm³ : calcule sa masse volumique ; flotte-t-il ou coule-t-il dans l’eau ? 3) Quelle est la masse d’un mélange de 200 g d’eau et 15 g de sucre ?",hookAr:"تحدي الدورة في ثلاث مراحل: 1) ما اسم انتقال الجليد إلى ماء سائل؟ 2) جسم كتلته 50 g يشغل 40 cm³: احسب كتلته الحجمية؛ هل يطفو أم يغوص في الماء؟ 3) ما كتلة خليط من 200 g من الماء و 15 g من السكر؟"}
  ],
  audio: ["audio/rvp1-bab1.mp3", "audio/rvp1-bab2.mp3", "audio/rvp1-bab3.mp3", "audio/rvp1-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Pendant l’ébullition de l’eau pure, la température reste constante.": "أثناء غليان الماء الخالص تبقى درجة الحرارة ثابتة.",
"C’est un palier : l’énergie sert à changer l’état.": "إنه مستوى ثابت: الطاقة تُستعمل لتغيير الحالة.",
"La fusion est le passage du liquide au solide.": "الانصهار هو الانتقال من السائل إلى الصلب.",
"La fusion : solide → liquide. Liquide → solide : la solidification.": "الانصهار: صلب ← سائل. سائل ← صلب: التجمد.",
"Un changement d’état ne change pas la masse.": "تغيّر الحالة لا يغيّر الكتلة.",
"Seul l’état change.": "الحالة وحدها تتغير.",
"À quelle température l’eau pure bout-elle sous la pression normale ?": "عند أي درجة حرارة يغلي الماء الخالص تحت الضغط العادي؟",
"C’est la valeur du palier d’ébullition.": "إنها قيمة مستوى الغليان.",
"La buée sur le miroir du hammam vient d’un passage :": "البخار المتكاثف على مرآة الحمام يأتي من انتقال:",
"La vapeur touche le miroir froid.": "البخار يلامس المرآة الباردة.",
"gaz → liquide (liquéfaction)": "غاز ← سائل (تكاثف)",
"liquide → gaz (vaporisation)": "سائل ← غاز (تبخر)",
"solide → liquide (fusion)": "صلب ← سائل (انصهار)",
"Pendant l’ébullition, l’eau pure reste à :": "أثناء الغليان يبقى الماء الخالص عند:",
"Palier d’ébullition.": "مستوى الغليان.",
"Masse divisée par volume.": "الكتلة مقسومة على الحجم.",
"Un objet léger flotte toujours.": "الجسم الخفيف يطفو دائما.",
"Ce qui compte, c’est ρ comparée à celle de l’eau (1 g/cm³).": "المهم هو ρ مقارنة بالكتلة الحجمية للماء (1 g/cm³).",
"Masse volumique du savon : 120 g pour 100 cm³, en g/cm³ ?": "الكتلة الحجمية للصابون: 120 g لـ 100 cm³، بـ g/cm³؟",
"L’huile a une masse volumique de 0,9 g/cm³. Versée dans l’eau, elle :": "الكتلة الحجمية للزيت 0,9 g/cm³. إذا صببناه في الماء فإنه:",
"flotte": "يطفو",
"coule": "يغوص",
"se mélange à l’eau": "يختلط بالماء",
"120 g pour 100 cm³ : la masse volumique vaut": "120 g لـ 100 cm³: الكتلة الحجمية تساوي",
"L’eau salée est un mélange homogène.": "الماء المملح خليط متجانس.",
"On ne distingue qu’un seul aspect.": "لا نميز إلا مظهرا واحدا.",
"Quand le sel se dissout, sa masse disparaît.": "عندما يذوب الملح تختفي كتلته.",
"Il est toujours là, dispersé dans l’eau.": "ما زال موجودا، منتشرا في الماء.",
"L’eau et l’huile forment un mélange hétérogène.": "الماء والزيت يكوّنان خليطا غير متجانس.",
"On voit deux couches.": "نرى طبقتين.",
"Masse du mélange : 500 g d’eau + 20 g de sel, en g ?": "كتلة الخليط: 500 g من الماء + 20 g من الملح، بالغرام؟",
"m(mélange) = m(eau) + m(sel).": "m(الخليط) = m(الماء) + m(الملح).",
"Pour récupérer le sel de l’eau salée, on peut :": "لاسترجاع الملح من الماء المملح، يمكن:",
"Le sel dissous passe à travers un filtre.": "الملح المذاب يمر عبر المرشح.",
"évaporer l’eau": "تبخير الماء",
"filtrer": "الترشيح",
"décanter": "التصفيق",
"500 g d’eau + 20 g de sel donnent :": "500 g من الماء + 20 g من الملح تعطي:",
"Les masses s’additionnent.": "الكتل تُجمع."
});
