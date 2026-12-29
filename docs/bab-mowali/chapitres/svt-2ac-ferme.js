/* Carte de chapitre « الباب الموالي » · SVT · 2AC · La ferme de grand-père.
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes.
   Valeurs vérifiées par test/verif-svt-2ac-ferme.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "svt-2ac-ferme",
  storageKey: "bab_mowali_svt2acferme_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "SVT · 2AC · La ferme de grand-père",
  kickerAr: "علوم الحياة والأرض · الثانية إعدادي · ضيعة الجد",
  levelLabel: "Les 2APIC ensemble", levelLabelAr: "تلاميذ الثانية إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Défi de fin de semestre",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: {"donePct": [80, 53, 25], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 poule:'<svg class="illu" '+W+'>'+
  '<ellipse cx="80" cy="96" rx="40" ry="28" fill="#f2eff9" fill-opacity=".85"/><circle cx="112" cy="70" r="14" fill="#f2eff9" fill-opacity=".85"/><path d="M110 56 l4 -8 4 8 z" fill="#f27b60"/><path d="M126 70 l8 3 -8 3 z" fill="#ffcf5c"/>'+
  '<path d="M40 128 h170" stroke="#b07b4f" stroke-width="4"/>'+
  [150,172,194,216,238,260].map(function(x,i){return '<ellipse class="a-pulse'+(i%2?' d1':'')+'" cx="'+x+'" cy="116" rx="9" ry="12" fill="#f2eff9" fill-opacity=".8"/>'}).join('')+T(205,146,'12 œufs, pas de coq','#aaa3bf',11,1)+
  '<g class="scn-pre a-pulse">'+T(200,40,'12 poussins ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(200,32,'œufs non fécondés :','#6ccdb6',12,1)+T(200,50,'aucun poussin','#6ccdb6',13,1)+'</g>'+'</svg>',
 amandier:'<svg class="illu" '+W+'>'+
  '<path d="M150 150 V90 M150 110 L110 70 M150 100 L195 62" stroke="#b07b4f" stroke-width="6" fill="none"/>'+
  [[110,62],[95,78],[195,56],[212,72],[150,74]].map(function(p,i){return '<circle class="a-sway'+(i%2?' d1':'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#f6c6d8"/>'}).join('')+
  '<path d="M80 40 Q150 10 230 40 L240 100 L70 100 Z" fill="#aaa3bf" fill-opacity=".18" stroke="#aaa3bf" stroke-dasharray="3 3"/>'+T(270,30,'filet','#aaa3bf',11,1)+
  '<g class="scn-pre a-pulse">'+T(260,140,'amandes ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(250,132,'pas de pollen :','#6ccdb6',12,1)+T(250,150,'pas d’amandes','#6ccdb6',12,1)+'</g>'+'</svg>',
 bebe:'<svg class="illu" '+W+'>'+
  '<circle cx="70" cy="70" r="26" fill="#ffcf5c" fill-opacity=".35" stroke="#ffcf5c" stroke-width="2"/>'+T(70,75,'X','#f2eff9',16,1)+T(70,116,'ovule : toujours X','#aaa3bf',10)+
  '<g class="a-float"><ellipse cx="200" cy="56" rx="12" ry="8" fill="#9b92dc" fill-opacity=".6"/><path d="M212 56 q14 -6 26 0" stroke="#9b92dc" fill="none" stroke-width="2"/>'+T(200,60,'X','#f2eff9',10,1)+'</g>'+
  '<g class="a-float d1"><ellipse cx="200" cy="92" rx="12" ry="8" fill="#9b92dc" fill-opacity=".6"/><path d="M212 92 q14 -6 26 0" stroke="#9b92dc" fill="none" stroke-width="2"/>'+T(200,96,'Y','#f2eff9',10,1)+'</g>'+T(220,124,'spermatozoïdes : X ou Y','#aaa3bf',10)+
  '<g class="scn-pre a-pulse">'+T(160,24,'c’est la mère qui décide ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(160,24,'XX : fille · XY : garçon','#6ccdb6',13,1)+T(160,150,'le spermatozoïde décide','#6ccdb6',11,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<path d="M40 130 V80 L75 55 L110 80 V130 z" fill="#b07b4f" fill-opacity=".45" stroke="#b07b4f" stroke-width="2"/>'+
  T(205,46,'1) œuf, têtard, grenouille','#f2eff9',12,1)+T(205,80,'2) étamine ou pistil ?','#f2eff9',12,1)+T(205,114,'3) gamète : combien ?','#f2eff9',12,1)+'</svg>'
}; })(),
  doors: [
{id:"svt-2ac-reproduction-animaux",title:"La reproduction chez les animaux",ar:"التوالد عند الحيوانات",ill:"poule",bet:{"q": "Dans trois semaines, ces 12 œufs donneront :", "qAr": "بعد ثلاثة أسابيع ستعطي هذه البيضات:", "o": [["12 poussins", "12 كتكوتا"], ["aucun poussin", "لا كتكوت"]], "cap": "Sans coq, pas de spermatozoïdes : les œufs ne sont pas fécondés.", "capAr": "بدون ديك لا حيوانات منوية: البيض غير ملقح."},hook:"À la ferme de grand-père, il n’y a pas de coq, seulement des poules. Une poule a pondu 12 œufs et les couve. Yassine dit : « Dans trois semaines, on aura 12 poussins. » A-t-il raison ?",hookAr:"في ضيعة الجد لا يوجد ديك، فقط دجاجات. باضت دجاجة 12 بيضة وهي تحضنها. يقول ياسين: «بعد ثلاثة أسابيع سيكون عندنا 12 كتكوتا». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "La fécondation est l’union d’un gamète mâle et d’un gamète femelle.", "v": true, "h": "Il faut un mâle et une femelle."}, {"s": "Le têtard est un petit poisson.", "v": false, "h": "C’est le jeune de la grenouille."}, {"s": "Chez les vivipares, le petit se développe dans le corps de la mère.", "v": true, "h": "Comme le chat ou la vache."}]}, {"t": "num", "title": "Exercice", "q": "Chez la voisine, il y a un coq : sur 10 œufs couvés, 8 sont fécondés. Combien de poussins au plus peuvent éclore ?", "ans": 8, "tol": 0.001, "unit": "", "ph": "poussins", "h": "Seuls les œufs fécondés."}, {"t": "qcm", "title": "Je fais seul", "q": "Chez la grenouille, la fécondation est :", "o": ["externe, dans l’eau", "interne", "inutile"], "a": 0, "h": "La femelle pond, le mâle libère ses spermatozoïdes sur les œufs."}],reveal:"Non. Une poule peut pondre sans coq, mais ses œufs ne sont pas fécondés : aucun spermatozoïde ne s’est uni à l’ovule. Ces œufs ne donneront jamais de poussin. Pour avoir des poussins, il faut un coq : la fécondation est interne chez la poule.",revealAr:"لا. يمكن للدجاجة أن تبيض دون ديك، لكن بيضها غير ملقح: لم يتحد أي حيوان منوي بالبويضة. هذا البيض لن يعطي كتكوتا أبدا. للحصول على كتاكيت يلزم ديك: الإخصاب داخلي عند الدجاجة.",cliff:"Grand-père pose un filet très fin sur une branche d’amandier en fleurs, pour que les abeilles ne la touchent pas. Yassine dit : « Les amandes pousseront quand même. » A-t-il raison ?",cliffAr:"يضع الجد شبكة دقيقة جدا على غصن لوز مزهر حتى لا يلمسه النحل. يقول ياسين: «اللوز سينمو رغم ذلك». هل هو محق؟"},
{id:"svt-2ac-reproduction-plantes",title:"La reproduction des plantes à fleurs",ar:"التوالد عند النباتات الزهرية",ill:"amandier",bet:{"q": "Sous le filet, en été :", "qAr": "تحت الشبكة في الصيف:", "o": [["il y aura des amandes", "سيكون لوز"], ["pas d’amandes", "لا لوز"]], "cap": "Sans insecte, le pollen n’arrive pas au pistil : pas de fécondation, pas de fruit.", "capAr": "بدون حشرات لا يصل اللقاح إلى المدقة: لا إخصاب ولا ثمرة."},key:{"q": "Poules sans coq : leurs œufs donnent", "o": ["aucun poussin", "un poussin sur deux", "autant de poussins"], "a": 0, "h": "Œufs non fécondés."},hook:"En février, l’amandier de grand-père est couvert de fleurs. Sur une branche, il pose un filet très fin pour que les abeilles ne touchent pas les fleurs. Yassine dit : « Les amandes pousseront quand même, les fleurs sont là. » A-t-il raison ?",hookAr:"في فبراير تغطي الأزهار لوزة الجد. على غصن واحد يضع شبكة دقيقة جدا حتى لا يلمس النحل الأزهار. يقول ياسين: «اللوز سينمو رغم ذلك، فالأزهار موجودة». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "L’étamine est l’organe mâle : elle produit le pollen.", "v": true, "h": "Le pistil est l’organe femelle."}, {"s": "Les pétales produisent les graines.", "v": false, "h": "Ils attirent les insectes."}, {"s": "Après la fécondation, l’ovaire devient le fruit et l’ovule la graine.", "v": true, "h": "L’amande est la graine."}]}, {"t": "num", "title": "Exercice", "q": "Une branche porte 20 fleurs ; 15 sont pollinisées puis fécondées. Combien d’amandes au plus ?", "ans": 15, "tol": 0.001, "unit": "", "ph": "amandes", "h": "Une fleur fécondée, un fruit."}, {"t": "qcm", "title": "Je fais seul", "q": "L’organe mâle de la fleur est :", "o": ["l’étamine", "le pistil", "le pétale"], "a": 0, "h": "Il produit le pollen."}],reveal:"Non. Pour donner un fruit, la fleur doit être pollinisée : les abeilles portent le pollen des étamines jusqu’au stigmate du pistil. Puis l’ovule est fécondé : l’ovaire devient le fruit. Sous le filet, pas d’abeilles, pas de pollen : les fleurs se dessèchent sans amandes.",revealAr:"لا. لتعطي الزهرة ثمرة يجب تأبيرها: ينقل النحل اللقاح من الأسدية إلى ميسم المدقة. ثم تلقح البويضة: يصير المبيض ثمرة. تحت الشبكة لا نحل ولا لقاح: تذبل الأزهار دون لوز.",cliff:"Tante Fatima attend un bébé. Grand-père dit : « C’est la mère qui décide si ce sera une fille ou un garçon. » A-t-il raison ?",cliffAr:"الخالة فاطمة تنتظر مولودا. يقول الجد: «الأم هي التي تحدد هل سيكون بنتا أم ولدا». هل هو محق؟"},
{id:"svt-2ac-heredite-sexe",title:"Fille ou garçon : qui décide ?",ar:"بنت أم ولد: من يحدد؟",ill:"bebe",bet:{"q": "Le sexe du bébé est décidé par :", "qAr": "يحدد جنس المولود:", "o": [["la mère", "الأم"], ["le spermatozoïde du père", "الحيوان المنوي للأب"]], "cap": "L’ovule porte toujours X ; le spermatozoïde porte X ou Y : c’est lui qui décide.", "capAr": "البويضة تحمل دائما X؛ والحيوان المنوي يحمل X أو Y: هو الذي يحدد."},key:{"q": "Sous le filet, sans abeilles :", "o": ["pas d’amandes", "des amandes", "des amandes sans graine"], "a": 0, "h": "Pas de pollinisation."},hook:"Tante Fatima attend un bébé. À table, grand-père dit : « C’est la mère qui décide si ce sera une fille ou un garçon. » Yassine n’est pas sûr. Qui décide vraiment, et à quel moment ?",hookAr:"الخالة فاطمة تنتظر مولودا. على المائدة يقول الجد: «الأم هي التي تحدد هل سيكون بنتا أم ولدا». ياسين غير متأكد. من يحدد فعلا، ومتى؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Une cellule du corps humain contient 46 chromosomes.", "v": true, "h": "23 paires."}, {"s": "Un gamète contient aussi 46 chromosomes.", "v": false, "h": "La moitié : 23."}, {"s": "L’ovule porte toujours un chromosome X.", "v": true, "h": "La mère est XX."}]}, {"t": "num", "title": "Exercice", "q": "Combien de chromosomes contient un spermatozoïde humain ?", "ans": 23, "tol": 0.001, "unit": "", "ph": "chromosomes", "h": "La moitié de 46."}, {"t": "qcm", "title": "Je fais seul", "q": "Une fille possède les chromosomes sexuels :", "o": ["XX", "XY", "X"], "a": 0, "h": "Un X de la mère, un X du père."}],reveal:"Non. La mère (XX) donne toujours un ovule avec un X. Le père (XY) donne des spermatozoïdes avec un X ou avec un Y. Au moment de la fécondation, si le spermatozoïde porte X, ce sera une fille (XX) ; s’il porte Y, un garçon (XY). Personne ne le choisit : c’est le hasard du spermatozoïde.",revealAr:"لا. الأم (XX) تعطي دائما بويضة تحمل X. والأب (XY) يعطي حيوانات منوية تحمل X أو Y. عند الإخصاب، إذا حمل الحيوان المنوي X ستكون بنتا (XX)، وإذا حمل Y ولدا (XY). لا أحد يختار: إنها صدفة الحيوان المنوي.",cliff:"Dernier défi de la ferme : trois étapes qui réunissent les trois portes. Prêt ?",cliffAr:"آخر تحد في الضيعة: ثلاث مراحل تجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-reproduction-2ac",chest:true,course:false,title:"Coffre : le défi de la ferme",ar:"الصندوق: تحدي الضيعة",ill:"defi",key:{"q": "Le sexe du bébé dépend :", "o": ["du spermatozoïde", "de l’ovule", "de la mère"], "a": 0, "h": "X ou Y."},hook:"Le défi de la ferme, en trois étapes : 1) Range dans l’ordre : grenouille, œuf, têtard, et dis si la fécondation est externe ou interne. 2) Sur une fleur, quel organe donnera le fruit : l’étamine ou le pistil ? 3) Combien de chromosomes dans un ovule, et dans la cellule-œuf ?",hookAr:"تحدي الضيعة في ثلاث مراحل: 1) رتب: ضفدعة، بيضة، شرغوف، وقل هل الإخصاب خارجي أم داخلي. 2) في الزهرة، أي عضو سيعطي الثمرة: السداة أم المدقة؟ 3) كم صبغيا في البويضة، وفي البويضة الملقحة؟"}
  ],
  audio: ["audio/rp2ac-bab1.mp3", "audio/rp2ac-bab2.mp3", "audio/rp2ac-bab3.mp3", "audio/rp2ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La fécondation est l’union d’un gamète mâle et d’un gamète femelle.": "الإخصاب هو اتحاد مشيج ذكري ومشيج أنثوي.",
"Il faut un mâle et une femelle.": "يلزم ذكر وأنثى.",
"Le têtard est un petit poisson.": "الشرغوف سمكة صغيرة.",
"C’est le jeune de la grenouille.": "إنه صغير الضفدع.",
"Chez les vivipares, le petit se développe dans le corps de la mère.": "عند الولودات، ينمو الصغير داخل جسم الأم.",
"Comme le chat ou la vache.": "مثل القط أو البقرة.",
"Chez la voisine, il y a un coq : sur 10 œufs couvés, 8 sont fécondés. Combien de poussins au plus peuvent éclore ?": "عند الجارة يوجد ديك: من 10 بيضات محضونة، 8 مخصبة. كم كتكوتا على الأكثر يمكن أن يفقس؟",
"Seuls les œufs fécondés.": "البيض المخصب فقط.",
"Chez la grenouille, la fécondation est :": "عند الضفدع يكون الإخصاب:",
"La femelle pond, le mâle libère ses spermatozoïdes sur les œufs.": "الأنثى تبيض، والذكر يطلق حيواناته المنوية على البيض.",
"externe, dans l’eau": "خارجيا، في الماء",
"interne": "داخليا",
"inutile": "غير ضروري",
"Poules sans coq : leurs œufs donnent": "دجاج بلا ديك: بيضه يعطي",
"Œufs non fécondés.": "بيض غير مخصب.",
"aucun poussin": "لا كتكوت",
"un poussin sur deux": "كتكوتا من كل اثنين",
"autant de poussins": "نفس العدد من الكتاكيت",
"L’étamine est l’organe mâle : elle produit le pollen.": "السداة هي العضو الذكري: تنتج حبوب اللقاح.",
"Le pistil est l’organe femelle.": "المدقة هي العضو الأنثوي.",
"Les pétales produisent les graines.": "البتلات تنتج البذور.",
"Ils attirent les insectes.": "تجذب الحشرات.",
"Après la fécondation, l’ovaire devient le fruit et l’ovule la graine.": "بعد الإخصاب يصبح المبيض ثمرة والبويضة بذرة.",
"L’amande est la graine.": "اللوزة هي البذرة.",
"Une branche porte 20 fleurs ; 15 sont pollinisées puis fécondées. Combien d’amandes au plus ?": "غصن يحمل 20 زهرة؛ 15 منها مُلقّحة ثم مخصبة. كم لوزة على الأكثر؟",
"Une fleur fécondée, un fruit.": "زهرة مخصبة، ثمرة واحدة.",
"L’organe mâle de la fleur est :": "العضو الذكري للزهرة هو:",
"Il produit le pollen.": "ينتج حبوب اللقاح.",
"l’étamine": "السداة",
"le pistil": "المدقة",
"le pétale": "البتلة",
"Sous le filet, sans abeilles :": "تحت الشبكة، بدون نحل:",
"Pas de pollinisation.": "لا تلقيح.",
"pas d’amandes": "لا لوز",
"des amandes": "لوز",
"des amandes sans graine": "لوز بلا بذرة",
"Une cellule du corps humain contient 46 chromosomes.": "خلية من جسم الإنسان تحتوي على 46 صبغيا.",
"23 paires.": "23 زوجا.",
"Un gamète contient aussi 46 chromosomes.": "المشيج يحتوي أيضا على 46 صبغيا.",
"La moitié : 23.": "النصف: 23.",
"L’ovule porte toujours un chromosome X.": "البويضة تحمل دائما صبغيا X.",
"La mère est XX.": "الأم XX.",
"Combien de chromosomes contient un spermatozoïde humain ?": "كم صبغيا يحتوي الحيوان المنوي عند الإنسان؟",
"La moitié de 46.": "نصف 46.",
"Une fille possède les chromosomes sexuels :": "البنت تمتلك الصبغيين الجنسيين:",
"Un X de la mère, un X du père.": "X من الأم، و X من الأب.",
"Le sexe du bébé dépend :": "جنس المولود يتعلق بـ:",
"X ou Y.": "X أو Y.",
"du spermatozoïde": "الحيوان المنوي",
"de l’ovule": "البويضة",
"de la mère": "الأم"
});
