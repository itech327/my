/* Carte de chapitre « الباب الموالي » · Maths · 1AC · Le tournoi du collège.
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes.
   Valeurs vérifiées par test/verif-maths-1ac-tournoi.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "maths-1ac-tournoi",
  storageKey: "bab_mowali_maths1actournoi_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "Maths · 1AC · Le tournoi du collège",
  kickerAr: "الرياضيات · الأولى إعدادي · دوري الإعدادية",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Défi de fin de semestre",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [82, 55, 27], "stuck": [0, 2, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 maillots:'<svg class="illu" '+W+'>'+
  '<line x1="40" y1="130" x2="290" y2="130" stroke="#aaa3bf"/>'+
  [['S',3],['M',11],['L',6],['XL',2]].map(function(b,i){var x=60+i*60,h=b[1]*9;return '<rect class="a-rise'+(i%2?' d1':'')+'" x="'+x+'" y="'+(130-h)+'" width="36" height="'+h+'" rx="3" fill="#9b92dc" fill-opacity=".55"/>'+T(x+18,146,b[0],'#f2eff9',12,1)+T(x+18,124-h,b[1],'#aaa3bf',11,1)}).join('')+
  '<g class="scn-pre a-pulse">'+T(258,22,'mode = XL ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev"><rect x="116" y="30" width="44" height="104" rx="5" fill="none" stroke="#6ccdb6" stroke-width="2.5"/>'+T(240,22,'mode = M','#6ccdb6',13,1)+'</g>'+'</svg>',
 equipes:'<svg class="illu" '+W+'>'+
  [['A',10,6,50],['B',16,8,100]].map(function(e){var s='';for(var k=0;k<e[1];k++)s+='<rect x="'+(56+k*12)+'" y="'+e[3]+'" width="10" height="18" rx="2" fill="'+(k<e[2]?'#6ccdb6':'#2f2942')+'" stroke="#aaa3bf" stroke-width=".6"/>';return T(36,e[3]+14,e[0],'#f2eff9',13,1)+s+T(56+e[1]*12+20,e[3]+14,e[2]+'/'+e[1],'#aaa3bf',11,1)}).join('')+
  T(160,150,'matchs gagnés (vert) sur matchs joués','#aaa3bf',10)+
  '<g class="scn-pre a-pulse">'+T(160,28,'B, car 8 > 6 ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(160,28,'A : 60 %   ·   B : 50 %','#6ccdb6',13,1)+'</g>'+'</svg>',
 terrain:'<svg class="illu" '+W+'>'+
  (function(){var s='',X=function(v){return 70+v*30},Y=function(v){return 130-v*26};for(var i=0;i<=6;i++)s+='<line x1="'+X(i)+'" y1="'+Y(0)+'" x2="'+X(i)+'" y2="'+Y(4)+'" stroke="#2f2942"/>'+T(X(i),Y(0)+16,i,'#aaa3bf',10);for(var j=0;j<=4;j++)s+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(6)+'" y2="'+Y(j)+'" stroke="#2f2942"/>'+(j?T(X(0)-12,Y(j)+4,j,'#aaa3bf',10):'');
   s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(6)+'" y2="'+Y(0)+'" stroke="#aaa3bf"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(4)+'" stroke="#aaa3bf"/>';
   s+='<circle class="a-pulse" cx="'+X(4)+'" cy="'+Y(2)+'" r="7" fill="#f2eff9" stroke="#1e1a2b"/>'+T(X(4)+40,Y(2)+4,'ballon (4 ; 2)','#f2eff9',11,1);
   s+='<g class="scn-pre"><path d="M'+X(0)+' '+Y(0)+' H'+X(2)+' V'+Y(4)+'" fill="none" stroke="#f27b60" stroke-width="2.5" stroke-dasharray="5 4"/>'+T(X(2),Y(4)-6,'?','#f27b60',14,1)+'</g>';
   s+='<g class="scn-rev"><path class="a-flow" d="M'+X(0)+' '+Y(0)+' H'+X(4)+' V'+Y(2)+'" fill="none" stroke="#6ccdb6" stroke-width="2.5"/>'+T(X(2),Y(0)-6,'4 →','#6ccdb6',11,1)+'</g>';return s})()+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<circle class="a-float" cx="60" cy="90" r="30" fill="#f2eff9" fill-opacity=".85" stroke="#1e1a2b" stroke-width="2"/><path d="M60 72 l12 9 -5 14 h-14 l-5 -14 z" fill="#1e1a2b"/>'+
  T(205,46,'1) buts : 2, 0, 1, 1, 3, 1','#f2eff9',12,1)+T(205,80,'2) 12 filles sur 20','#f2eff9',12,1)+T(205,114,'3) A (1 ; 3) et B (3 ; 1)','#f2eff9',12,1)+'</svg>'
}; })(),
  doors: [
{id:"maths-1ac-mode",title:"Le mode et l’effectif total",ar:"المنوال والحصيص الإجمالي",ill:"maillots",bet:{"q": "La taille la plus commandée (le mode) est :", "qAr": "المقاس الأكثر طلبا (المنوال) هو:", "o": [["XL, la plus grande", "XL، أكبر مقاس"], ["M", "M"], ["11", "11"]], "cap": "Le mode est la valeur de plus grand effectif : M, commandée 11 fois.", "capAr": "المنوال هو القيمة ذات أكبر حصيص: M، طلبت 11 مرة."},hook:"Pour le tournoi du collège, la classe commande des maillots : S (3), M (11), L (6), XL (2). Yassine dit au vendeur : « Le mode est XL, c’est la plus grande taille. » A-t-il raison ?",hookAr:"من أجل دوري الإعدادية، يطلب القسم أقمصة: S (3)، M (11)، L (6)، XL (2). يقول ياسين للبائع: «المنوال هو XL، إنه أكبر مقاس». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Le mode est la valeur qui a le plus grand effectif.", "v": true, "h": "La valeur la plus fréquente."}, {"s": "Le mode est la plus grande valeur de la série.", "v": false, "h": "XL est la plus grande, mais commandée 2 fois seulement."}, {"s": "L’effectif total est la somme des effectifs.", "v": true, "h": "3 + 11 + 6 + 2."}]}, {"t": "num", "title": "Exercice", "q": "Combien de maillots la classe commande-t-elle en tout ?", "ans": 22, "tol": 0.001, "unit": "", "ph": "nombre", "h": "3 + 11 + 6 + 2."}, {"t": "qcm", "title": "Je fais seul", "q": "Buts par match : 0 (4 matchs), 1 (7 matchs), 2 (5 matchs), 3 (1 match). Le mode est :", "o": ["1 but", "7 buts", "3 buts"], "a": 0, "h": "La valeur, pas l’effectif."}],reveal:"Non. Le mode est la valeur la plus fréquente, pas la plus grande : M est commandée 11 fois, plus que toutes les autres. Attention, le mode est M (une taille), pas 11 (un effectif). En tout, 3 + 11 + 6 + 2 = 22 maillots.",revealAr:"لا. المنوال هو القيمة الأكثر تكرارا لا الأكبر: M طلبت 11 مرة، أكثر من كل المقاسات. انتبه: المنوال هو M (مقاس) لا 11 (حصيص). المجموع 3 + 11 + 6 + 2 = 22 قميصا.",cliff:"Au tournoi, l’équipe A a gagné 6 matchs sur 10 et l’équipe B 8 matchs sur 16. Yassine dit : « B est la meilleure, car 8 > 6. » A-t-il raison ?",cliffAr:"في الدوري، فاز الفريق A في 6 مباريات من 10 والفريق B في 8 من 16. يقول ياسين: «B هو الأفضل لأن 8 > 6». هل هو محق؟"},
{id:"maths-1ac-frequence",title:"La fréquence",ar:"التردد",ill:"equipes",bet:{"q": "L’équipe qui gagne le plus souvent est :", "qAr": "الفريق الذي يفوز أكثر هو:", "o": [["B, car 8 > 6", "B لأن 8 > 6"], ["A", "A"], ["les deux pareil", "الاثنان سواء"]], "cap": "On compare des parts : A gagne 6 ÷ 10 = 60 % de ses matchs, B 8 ÷ 16 = 50 %.", "capAr": "نقارن أجزاء: A يفوز في 6 ÷ 10 = 60 % من مبارياته و B في 8 ÷ 16 = 50 %."},key:{"q": "Maillots S (3), M (11), L (6), XL (2) : le mode est", "o": ["M", "XL", "11"], "a": 0, "h": "Le plus grand effectif."},hook:"Au tournoi, l’équipe A a gagné 6 matchs sur 10 et l’équipe B 8 matchs sur 16. Yassine dit : « B est la meilleure, car 8 est plus grand que 6. » Mais B a joué plus de matchs… Quelle équipe gagne le plus souvent ?",hookAr:"في الدوري، فاز الفريق A في 6 مباريات من 10 والفريق B في 8 من 16. يقول ياسين: «B هو الأفضل لأن 8 أكبر من 6». لكن B لعب مباريات أكثر… أي فريق يفوز أكثر؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Fréquence = effectif ÷ effectif total.", "v": true, "h": "6 ÷ 10."}, {"s": "Pour comparer deux groupes de tailles différentes, on compare les effectifs.", "v": false, "h": "On compare les fréquences."}, {"s": "6 sur 10, c’est 60 %.", "v": true, "h": "6 ÷ 10 = 0,6."}]}, {"t": "num", "title": "Exercice", "q": "Quelle est la fréquence de victoires de l’équipe B, en % ?", "ans": 50, "tol": 0.001, "unit": "%", "ph": "en %", "h": "8 ÷ 16."}, {"t": "qcm", "title": "Je fais seul", "q": "15 joueurs sur 30 portent des crampons neufs. Cela fait :", "o": ["50 %", "15 %", "30 %"], "a": 0, "h": "15 ÷ 30."}],reveal:"Non. B a gagné plus de matchs, mais il en a aussi joué plus. On compare les fréquences : A gagne 6 ÷ 10 = 0,6 = 60 % de ses matchs, B gagne 8 ÷ 16 = 0,5 = 50 %. C’est A qui gagne le plus souvent.",revealAr:"لا. B فاز في مباريات أكثر لكنه لعب أكثر أيضا. نقارن الترددات: A يفوز في 6 ÷ 10 = 0,6 = 60 % من مبارياته، و B في 8 ÷ 16 = 0,5 = 50 %. A هو الذي يفوز أكثر.",cliff:"Sur le plan du terrain, le ballon est au point (4 ; 2). Yassine compte 2 cases vers la droite puis 4 vers le haut. Trouve-t-il le ballon ?",cliffAr:"في تصميم الملعب، الكرة في النقطة (4 ; 2). يعد ياسين مربعين إلى اليمين ثم 4 إلى الأعلى. هل يجد الكرة؟"},
{id:"maths-1ac-repere",title:"Le repère : abscisse puis ordonnée",ar:"المعلم: الأفصول ثم الأرتوب",ill:"terrain",bet:{"q": "En allant à (2 ; 4), Yassine arrive :", "qAr": "بالذهاب إلى (2 ; 4) يصل ياسين:", "o": [["au ballon", "إلى الكرة"], ["ailleurs", "إلى مكان آخر"]], "cap": "(4 ; 2) : 4 vers la droite (abscisse), puis 2 vers le haut (ordonnée). (2 ; 4) est un autre point.", "capAr": "(4 ; 2): 4 إلى اليمين (الأفصول)، ثم 2 إلى الأعلى (الأرتوب). (2 ; 4) نقطة أخرى."},key:{"q": "A gagne 6 matchs sur 10, soit :", "o": ["60 %", "6 %", "40 %"], "a": 0, "h": "6 ÷ 10."},hook:"Sur le plan du terrain, l’entraîneur a noté : ballon au point (4 ; 2). Yassine part de l’origine, compte 2 cases vers la droite puis 4 cases vers le haut. Trouve-t-il le ballon ?",hookAr:"في تصميم الملعب، كتب المدرب: الكرة في النقطة (4 ; 2). ينطلق ياسين من الأصل ويعد مربعين إلى اليمين ثم 4 مربعات إلى الأعلى. هل يجد الكرة؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Dans (4 ; 2), le premier nombre est l’abscisse.", "v": true, "h": "On se déplace d’abord horizontalement."}, {"s": "(4 ; 2) et (2 ; 4) sont le même point.", "v": false, "h": "L’ordre compte."}, {"s": "L’ordonnée se lit sur l’axe vertical.", "v": true, "h": "Elle dit de combien on monte."}]}, {"t": "num", "title": "Exercice", "q": "Deux joueurs sont en (−2 ; 3) et (5 ; 3). Combien de cases les séparent ?", "ans": 7, "tol": 0.001, "unit": "", "ph": "cases", "h": "De −2 à 0, puis de 0 à 5 : 2 + 5."}, {"t": "qcm", "title": "Je fais seul", "q": "L’ordonnée du point (3 ; −1) est :", "o": ["−1", "3", "1"], "a": 0, "h": "Le second nombre."}],reveal:"Non. Dans (4 ; 2), le premier nombre est l’abscisse : 4 cases vers la droite ; le second est l’ordonnée : 2 cases vers le haut. Yassine est allé en (2 ; 4), un autre point. L’ordre des coordonnées compte.",revealAr:"لا. في (4 ; 2) العدد الأول هو الأفصول: 4 مربعات إلى اليمين؛ والثاني هو الأرتوب: مربعان إلى الأعلى. ذهب ياسين إلى (2 ; 4)، نقطة أخرى. ترتيب الإحداثيات مهم.",cliff:"Dernier défi du tournoi : trois étapes qui réunissent les trois portes. Prêt ?",cliffAr:"آخر تحد في الدوري: ثلاث مراحل تجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-stats-1ac",chest:true,course:false,title:"Coffre : le défi du tournoi",ar:"الصندوق: تحدي الدوري",ill:"defi",key:{"q": "Le ballon est en (4 ; 2) : on va d’abord", "o": ["4 vers la droite", "2 vers la droite", "4 vers le haut"], "a": 0, "h": "L’abscisse d’abord."},hook:"Le défi du tournoi, en trois étapes : 1) Buts marqués par Yassine : 2, 0, 1, 1, 3, 1. Donne le mode et l’effectif total. 2) 12 filles sur 20 joueurs participent : quelle fréquence, en % ? 3) Place A (1 ; 3) et B (3 ; 1) dans un repère : est-ce le même point ?",hookAr:"تحدي الدوري في ثلاث مراحل: 1) أهداف ياسين: 2، 0، 1، 1، 3، 1. أعط المنوال والحصيص الإجمالي. 2) 12 فتاة من 20 لاعبا يشاركن: ما التردد بالنسبة المئوية؟ 3) مثّل A (1 ; 3) و B (3 ; 1) في معلم: هل هما نفس النقطة؟"}
  ],
  audio: ["audio/st1ac-bab1.mp3", "audio/st1ac-bab2.mp3", "audio/st1ac-bab3.mp3", "audio/st1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le mode est la valeur qui a le plus grand effectif.": "المنوال هو القيمة ذات أكبر حصيص.",
"La valeur la plus fréquente.": "القيمة الأكثر تكرارا.",
"Le mode est la plus grande valeur de la série.": "المنوال هو أكبر قيمة في المتسلسلة.",
"XL est la plus grande, mais commandée 2 fois seulement.": "XL هو الأكبر، لكنه طُلب مرتين فقط.",
"L’effectif total est la somme des effectifs.": "الحصيص الإجمالي هو مجموع الحصيصات.",
"Combien de maillots la classe commande-t-elle en tout ?": "كم قميصا يطلب القسم في المجموع؟",
"Buts par match : 0 (4 matchs), 1 (7 matchs), 2 (5 matchs), 3 (1 match). Le mode est :": "الأهداف في كل مباراة: 0 (4 مباريات)، 1 (7 مباريات)، 2 (5 مباريات)، 3 (مباراة واحدة). المنوال هو:",
"La valeur, pas l’effectif.": "القيمة، وليس الحصيص.",
"1 but": "هدف واحد",
"7 buts": "7 أهداف",
"3 buts": "3 أهداف",
"Maillots S (3), M (11), L (6), XL (2) : le mode est": "الأقمصة S (3)، M (11)، L (6)، XL (2): المنوال هو",
"Le plus grand effectif.": "أكبر حصيص.",
"XL": "XL",
"Fréquence = effectif ÷ effectif total.": "التردد = الحصيص ÷ الحصيص الإجمالي.",
"Pour comparer deux groupes de tailles différentes, on compare les effectifs.": "لمقارنة مجموعتين مختلفتين في العدد نقارن الحصيصات.",
"On compare les fréquences.": "نقارن الترددات.",
"6 sur 10, c’est 60 %.": "6 من 10 تعني 60 %.",
"Quelle est la fréquence de victoires de l’équipe B, en % ?": "ما تردد انتصارات الفريق B بالنسبة المئوية؟",
"15 joueurs sur 30 portent des crampons neufs. Cela fait :": "15 لاعبا من 30 يلبسون أحذية جديدة. هذا يساوي:",
"A gagne 6 matchs sur 10, soit :": "A يفوز في 6 مباريات من 10، أي:",
"Dans (4 ; 2), le premier nombre est l’abscisse.": "في (4 ; 2)، العدد الأول هو الأفصول.",
"On se déplace d’abord horizontalement.": "نتحرك أولا أفقيا.",
"(4 ; 2) et (2 ; 4) sont le même point.": "(4 ; 2) و (2 ; 4) نفس النقطة.",
"L’ordre compte.": "الترتيب مهم.",
"L’ordonnée se lit sur l’axe vertical.": "الأرتوب يُقرأ على المحور العمودي.",
"Elle dit de combien on monte.": "يدل على كم نصعد.",
"Deux joueurs sont en (−2 ; 3) et (5 ; 3). Combien de cases les séparent ?": "لاعبان في (−2 ; 3) و (5 ; 3). كم مربعا يفصل بينهما؟",
"De −2 à 0, puis de 0 à 5 : 2 + 5.": "من −2 إلى 0، ثم من 0 إلى 5: 2 + 5.",
"L’ordonnée du point (3 ; −1) est :": "أرتوب النقطة (3 ; −1) هو:",
"Le second nombre.": "العدد الثاني.",
"Le ballon est en (4 ; 2) : on va d’abord": "الكرة في (4 ; 2): نذهب أولا",
"L’abscisse d’abord.": "الأفصول أولا.",
"4 vers la droite": "4 نحو اليمين",
"2 vers la droite": "2 نحو اليمين",
"4 vers le haut": "4 نحو الأعلى"
});
