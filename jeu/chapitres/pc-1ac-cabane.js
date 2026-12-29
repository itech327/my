/* Carte de chapitre « الباب الموالي » · PC · 1AC · La cabane du jardin.
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes.
   Valeurs vérifiées par test/verif-pc-1ac-cabane.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "pc-1ac-cabane",
  storageKey: "bab_mowali_pc1accabane_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "PC · 1AC · La cabane du jardin",
  kickerAr: "الفيزياء والكيمياء · الأولى إعدادي · كوخ الحديقة",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Défi de fin de semestre",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [79, 51, 24], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 circuit:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="70" width="70" height="34" rx="5" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/>'+T(56,92,'+','#f27b60',16,1)+T(94,92,'−','#9b92dc',16,1)+T(75,124,'pile','#aaa3bf',11)+
  '<g class="scn-pre"><circle cx="240" cy="60" r="18" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/></g><g class="scn-rev"><circle class="a-pulse" cx="240" cy="60" r="18" fill="#ffcf5c" stroke="#ffcf5c" stroke-width="2"/></g>'+T(240,100,'lampe','#aaa3bf',11)+
  '<path d="M56 70 V30 H240 V42" fill="none" stroke="#f27b60" stroke-width="2.5"/>'+
  '<g class="scn-pre"><path d="M94 104 V130 H170" fill="none" stroke="#9b92dc" stroke-width="2.5"/>'+T(220,136,'fil détaché','#f27b60',11,1)+T(160,16,'pile vide ?','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev"><path class="a-flow" d="M94 104 V130 H240 V78" fill="none" stroke="#6ccdb6" stroke-width="2.5" stroke-dasharray="6 4"/>'+T(160,16,'circuit fermé : la lampe brille','#6ccdb6',12,1)+'</g>'+'</svg>',
 ampere:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="40" width="260" height="90" rx="10" fill="none" stroke="#aaa3bf" stroke-width="2"/>'+
  '<circle cx="160" cy="40" r="14" fill="#ffcf5c" fill-opacity=".8"/>'+T(160,24,'lampe','#aaa3bf',10)+
  '<circle cx="90" cy="40" r="15" fill="#1e1a2b" stroke="#6ccdb6" stroke-width="2"/>'+T(90,45,'A','#6ccdb6',13,1)+T(90,74,'150 mA','#6ccdb6',12,1)+
  '<circle cx="230" cy="40" r="15" fill="#1e1a2b" stroke="#6ccdb6" stroke-width="2"/>'+T(230,45,'A','#6ccdb6',13,1)+
  '<rect x="140" y="120" width="40" height="20" rx="3" fill="#2f2942" stroke="#aaa3bf"/>'+T(160,154,'pile','#aaa3bf',10)+
  '<g class="scn-pre a-pulse">'+T(230,74,'? mA','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev">'+T(230,74,'150 mA','#6ccdb6',12,1)+T(160,100,'même intensité partout','#6ccdb6',11,1)+'</g>'+'</svg>',
 prise:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="110" width="240" height="22" rx="6" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/>'+
  [['radiateur',9,80],['fer',5,160],['bouilloire',8,240]].map(function(a){return '<line x1="'+a[2]+'" y1="110" x2="'+a[2]+'" y2="70" stroke="#aaa3bf" stroke-width="2"/><rect x="'+(a[2]-30)+'" y="44" width="60" height="26" rx="5" fill="#9b92dc" fill-opacity=".35"/>'+T(a[2],61,a[1]+' A','#f2eff9',12,1)+T(a[2],38,a[0],'#aaa3bf',10)}).join('')+
  T(70,150,'fusible 16 A','#ffcf5c',11,1)+
  '<g class="scn-pre a-pulse">'+T(220,150,'chacun < 16 A : sans risque ?','#f27b60',11,1)+'</g>'+
  '<g class="scn-rev">'+T(220,150,'9 + 5 + 8 = 22 A > 16 A','#f27b60',12,1)+T(160,20,'le fusible fond','#6ccdb6',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<circle class="a-pulse" cx="60" cy="70" r="24" fill="#ffcf5c" fill-opacity=".8"/><rect x="50" y="94" width="20" height="18" fill="#aaa3bf"/>'+
  T(205,46,'1) circuit ouvert ou fermé ?','#f2eff9',12,1)+T(205,80,'2) 0,3 A = ? mA','#f2eff9',12,1)+T(205,114,'3) 7 A + 6 A, fusible 10 A','#f2eff9',12,1)+'</svg>'
}; })(),
  doors: [
{id:"pc-1ac-circuit-simple",title:"Le circuit électrique simple",ar:"الدارة الكهربائية البسيطة",ill:"circuit",bet:{"q": "La lampe reste éteinte parce que :", "qAr": "المصباح يبقى منطفئا لأن:", "o": [["la pile est vide", "العمود فارغ"], ["le circuit est ouvert", "الدارة مفتوحة"]], "cap": "Un seul fil ne suffit pas : le courant doit faire une boucle complète de + à −.", "capAr": "سلك واحد لا يكفي: يجب أن يدور التيار في حلقة كاملة من + إلى −."},hook:"Dans la cabane du jardin, Yassine relie la borne + d’une pile neuve à une lampe avec un fil. Le second fil pend, détaché. La lampe reste éteinte. Il dit : « La pile est vide. » A-t-il raison ?",hookAr:"في كوخ الحديقة، يربط ياسين القطب + لعمود جديد بمصباح بسلك. السلك الثاني متدل غير مربوط. يبقى المصباح منطفئا. يقول: «العمود فارغ». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Le courant ne circule que dans un circuit fermé.", "v": true, "h": "Une boucle complète, sans coupure."}, {"s": "Le plastique laisse passer le courant.", "v": false, "h": "C’est un isolant."}, {"s": "Le sens conventionnel du courant va de la borne + vers la borne −.", "v": true, "h": "À l’extérieur de la pile."}]}, {"t": "num", "title": "Exercice", "q": "Une pile, une lampe et un interrupteur en série : combien de fils au minimum pour fermer la boucle ?", "ans": 3, "tol": 0.001, "unit": "", "ph": "fils", "h": "Un fil entre chaque élément, en boucle."}, {"t": "qcm", "title": "Je fais seul", "q": "Quel objet ferme le circuit si on le place entre deux fils ?", "o": ["une clé en fer", "une règle en plastique", "une gomme"], "a": 0, "h": "Les métaux sont conducteurs."}],reveal:"Non. La pile est neuve, mais le circuit est ouvert : le second fil n’est pas relié à la borne −. Le courant a besoin d’une boucle complète de la borne + à la borne −, en passant par la lampe. Fil branché : la lampe brille.",revealAr:"لا. العمود جديد لكن الدارة مفتوحة: السلك الثاني غير مربوط بالقطب −. يحتاج التيار إلى حلقة كاملة من القطب + إلى القطب − مرورا بالمصباح. حين يربط السلك يضيء المصباح.",cliff:"Un ampèremètre placé avant la lampe indique 150 mA. Yassine dit : « La lampe consomme du courant : après elle, on lira moins. » A-t-il raison ?",cliffAr:"أمبيرمتر موضوع قبل المصباح يشير إلى 150 mA. يقول ياسين: «المصباح يستهلك التيار: بعده سنقرأ أقل». هل هو محق؟"},
{id:"pc-1ac-intensite",title:"L’intensité du courant",ar:"شدة التيار الكهربائي",ill:"ampere",bet:{"q": "Après la lampe, l’ampèremètre indique :", "qAr": "بعد المصباح يشير الأمبيرمتر إلى:", "o": [["moins de 150 mA", "أقل من 150 mA"], ["150 mA", "150 mA"], ["plus de 150 mA", "أكثر من 150 mA"]], "cap": "En série, l’intensité est la même en tout point de la boucle : 150 mA.", "capAr": "في التسلسل، الشدة نفسها في كل نقطة من الحلقة: 150 mA."},key:{"q": "La lampe reste éteinte avec un seul fil : le circuit est", "o": ["ouvert", "fermé", "vide"], "a": 0, "h": "Il manque une partie de la boucle."},hook:"Yassine ferme le circuit : la lampe brille. Un ampèremètre placé avant la lampe indique 150 mA. Il dit : « La lampe consomme du courant : après elle, l’ampèremètre indiquera moins. » Que lit-on après la lampe ?",hookAr:"يغلق ياسين الدارة فيضيء المصباح. أمبيرمتر موضوع قبل المصباح يشير إلى 150 mA. يقول: «المصباح يستهلك التيار: بعده سيشير الأمبيرمتر إلى أقل». ماذا نقرأ بعد المصباح؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Dans un circuit en série, l’intensité est la même partout.", "v": true, "h": "Le courant ne s’use pas."}, {"s": "L’ampèremètre se branche en série, dans la boucle.", "v": true, "h": "Le courant doit le traverser."}, {"s": "Une lampe use une partie du courant qui la traverse.", "v": false, "h": "Elle reçoit de l’énergie, pas du courant en moins."}]}, {"t": "num", "title": "Exercice", "q": "Que lit-on, en mA, sur l’ampèremètre placé après la lampe ?", "ans": 150, "tol": 0.001, "unit": "mA", "ph": "en mA", "h": "Même intensité partout."}, {"t": "qcm", "title": "Je fais seul", "q": "250 mA, c’est :", "o": ["0,25 A", "25 A", "2,5 A"], "a": 0, "h": "1 A = 1000 mA."}],reveal:"Non. Le courant ne s’use pas : dans un circuit en série, l’intensité est la même en tout point de la boucle. Après la lampe, on lit aussi 150 mA, soit 0,15 A. La lampe reçoit de l’énergie, pas une partie du courant.",revealAr:"لا. التيار لا يُستهلك: في دارة على التسلسل الشدة نفسها في كل نقطة من الحلقة. بعد المصباح نقرأ أيضا 150 mA أي 0,15 A. المصباح يتلقى طاقة لا جزءا من التيار.",cliff:"En hiver, on branche un radiateur (9 A), un fer (5 A) et une bouilloire (8 A) sur la même multiprise, protégée par un fusible de 16 A. Yassine dit : « Chacun prend moins de 16 A, aucun risque. » A-t-il raison ?",cliffAr:"في الشتاء نربط مدفأة (9 A) ومكواة (5 A) وغلاية (8 A) بالمقبس المتعدد نفسه، المحمي بصهيرة 16 A. يقول ياسين: «كل جهاز يأخذ أقل من 16 A، لا خطر». هل هو محق؟"},
{id:"pc-1ac-protection-fusible",title:"Multiprise et fusible",ar:"المقبس المتعدد والصهيرة",ill:"prise",bet:{"q": "Quand on allume les trois appareils :", "qAr": "حين نشغل الأجهزة الثلاثة:", "o": [["rien ne se passe", "لا يحدث شيء"], ["le fusible fond", "تنصهر الصهيرة"]], "cap": "Sur la même prise, les intensités s’additionnent : 22 A > 16 A.", "capAr": "في المقبس نفسه تجمع الشدات: 22 A > 16 A."},key:{"q": "Avant la lampe 150 mA ; après la lampe :", "o": ["150 mA", "100 mA", "0 mA"], "a": 0, "h": "Même intensité partout."},hook:"En hiver, dans la cabane, on branche un radiateur (9 A), un fer (5 A) et une bouilloire (8 A) sur la même multiprise. Elle est protégée par un fusible de 16 A. Yassine dit : « Chaque appareil prend moins de 16 A, donc aucun risque. » A-t-il raison ?",hookAr:"في الشتاء، في الكوخ، نربط مدفأة (9 A) ومكواة (5 A) وغلاية (8 A) بالمقبس المتعدد نفسه. تحميه صهيرة 16 A. يقول ياسين: «كل جهاز يأخذ أقل من 16 A، إذن لا خطر». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Sur une même prise, les intensités des appareils s’additionnent.", "v": true, "h": "Le fil d’arrivée porte la somme."}, {"s": "Avec des appareils neufs, on peut enlever le fusible.", "v": false, "h": "Il protège les fils contre l’échauffement."}, {"s": "Si le total dépasse le calibre, le fusible fond.", "v": true, "h": "Il coupe le courant."}]}, {"t": "num", "title": "Exercice", "q": "Quelle intensité, en A, traverse le fil de la multiprise ?", "ans": 22, "tol": 0.001, "unit": "A", "ph": "en A", "h": "9 + 5 + 8."}, {"t": "qcm", "title": "Je fais seul", "q": "Le fusible a fondu. On le remplace par :", "o": ["un fusible de même calibre, 16 A", "un fil de cuivre", "un fusible de 32 A"], "a": 0, "h": "Le calibre protège les fils."}],reveal:"Non. Sur la même multiprise, les intensités s’additionnent : 9 + 5 + 8 = 22 A dans le fil d’arrivée. C’est plus que 16 A : le fusible fond et coupe le courant avant que les fils chauffent trop. Il faut répartir les appareils.",revealAr:"لا. في المقبس المتعدد نفسه تجمع الشدات: 9 + 5 + 8 = 22 A في سلك الوصول. هذا أكثر من 16 A: تنصهر الصهيرة وتقطع التيار قبل أن تسخن الأسلاك كثيرا. يجب توزيع الأجهزة.",cliff:"Dernier défi de la cabane : trois étapes qui réunissent les trois portes. Prêt ?",cliffAr:"آخر تحد في الكوخ: ثلاث مراحل تجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-electricite-1ac",chest:true,course:false,title:"Coffre : le défi de la cabane",ar:"الصندوق: تحدي الكوخ",ill:"defi",key:{"q": "Radiateur 9 A, fer 5 A, bouilloire 8 A : total", "o": ["22 A", "9 A", "7,3 A"], "a": 0, "h": "On additionne."},hook:"Le défi de la cabane, en trois étapes : 1) Dessine un circuit avec une pile, une lampe et un interrupteur ouvert : la lampe brille-t-elle ? 2) Un ampèremètre indique 0,3 A avant la lampe : combien de mA après la lampe ? 3) Une bouilloire (7 A) et un fer (6 A) sur une prise protégée par un fusible de 10 A : que se passe-t-il ?",hookAr:"تحدي الكوخ في ثلاث مراحل: 1) ارسم دارة فيها عمود ومصباح وقاطع مفتوح: هل يضيء المصباح؟ 2) أمبيرمتر يشير إلى 0,3 A قبل المصباح: كم mA بعده؟ 3) غلاية (7 A) ومكواة (6 A) في مقبس تحميه صهيرة 10 A: ماذا يحدث؟"}
  ],
  audio: ["audio/ec1ac-bab1.mp3", "audio/ec1ac-bab2.mp3", "audio/ec1ac-bab3.mp3", "audio/ec1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le courant ne circule que dans un circuit fermé.": "لا يمر التيار إلا في دارة مغلقة.",
"Une boucle complète, sans coupure.": "حلقة كاملة بلا انقطاع.",
"Le plastique laisse passer le courant.": "البلاستيك يمرر التيار.",
"C’est un isolant.": "إنه عازل.",
"Le sens conventionnel du courant va de la borne + vers la borne −.": "المنحى الاصطلاحي للتيار من القطب + نحو القطب −.",
"À l’extérieur de la pile.": "خارج العمود.",
"Une pile, une lampe et un interrupteur en série : combien de fils au minimum pour fermer la boucle ?": "عمود ومصباح وقاطع على التوالي: كم سلكا على الأقل لإغلاق الحلقة؟",
"Un fil entre chaque élément, en boucle.": "سلك بين كل عنصرين، في حلقة.",
"Quel objet ferme le circuit si on le place entre deux fils ?": "أي شيء يغلق الدارة إذا وضعناه بين سلكين؟",
"Les métaux sont conducteurs.": "الفلزات موصلة.",
"une clé en fer": "مفتاح من حديد",
"une règle en plastique": "مسطرة من بلاستيك",
"une gomme": "ممحاة",
"La lampe reste éteinte avec un seul fil : le circuit est": "المصباح يبقى منطفئا بسلك واحد: الدارة",
"Il manque une partie de la boucle.": "ينقص جزء من الحلقة.",
"ouvert": "مفتوحة",
"fermé": "مغلقة",
"vide": "فارغة",
"Dans un circuit en série, l’intensité est la même partout.": "في دارة على التوالي، الشدة نفسها في كل مكان.",
"Le courant ne s’use pas.": "التيار لا يُستهلك.",
"L’ampèremètre se branche en série, dans la boucle.": "الأمبيرمتر يُركّب على التوالي داخل الحلقة.",
"Le courant doit le traverser.": "يجب أن يمر التيار عبره.",
"Une lampe use une partie du courant qui la traverse.": "المصباح يستهلك جزءا من التيار الذي يمر فيه.",
"Elle reçoit de l’énergie, pas du courant en moins.": "يتلقى طاقة، وليس تيارا أقل.",
"Que lit-on, en mA, sur l’ampèremètre placé après la lampe ?": "ماذا نقرأ بـ mA على الأمبيرمتر الموضوع بعد المصباح؟",
"Même intensité partout.": "نفس الشدة في كل مكان.",
"250 mA, c’est :": "250 mA تساوي:",
"Avant la lampe 150 mA ; après la lampe :": "قبل المصباح 150 mA؛ بعد المصباح:",
"Sur une même prise, les intensités des appareils s’additionnent.": "في نفس المقبس تُجمع شدات الأجهزة.",
"Le fil d’arrivée porte la somme.": "سلك الوصول يحمل المجموع.",
"Avec des appareils neufs, on peut enlever le fusible.": "مع أجهزة جديدة يمكن نزع الصهيرة.",
"Il protège les fils contre l’échauffement.": "تحمي الأسلاك من التسخن.",
"Si le total dépasse le calibre, le fusible fond.": "إذا تجاوز المجموع عيار الصهيرة فإنها تنصهر.",
"Il coupe le courant.": "تقطع التيار.",
"Quelle intensité, en A, traverse le fil de la multiprise ?": "ما الشدة بالأمبير التي تمر في سلك المقبس المتعدد؟",
"Le fusible a fondu. On le remplace par :": "انصهرت الصهيرة. نعوضها بـ:",
"Le calibre protège les fils.": "العيار يحمي الأسلاك.",
"un fusible de même calibre, 16 A": "صهيرة من نفس العيار، 16 A",
"un fil de cuivre": "سلك من النحاس",
"un fusible de 32 A": "صهيرة من 32 A",
"Radiateur 9 A, fer 5 A, bouilloire 8 A : total": "مدفأة 9 A، مكواة 5 A، غلاية 8 A: المجموع",
"On additionne.": "نجمع."
});
