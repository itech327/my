/* Carte de chapitre « الباب الموالي » · Maths · 1AC · L’hiver à Ifrane.
   Portes : leçons Pro. Coffre : la leçon Pro suivante, la multiplication des relatifs (créée le 24 décembre).
   Valeurs vérifiées par test/verif-maths-1ac-ifrane.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "maths-1ac-ifrane",
  storageKey: "bab_mowali_maths1acifrane_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "Maths · 1AC · L’hiver à Ifrane",
  kickerAr: "الرياضيات · الأولى إعدادي · الشتاء في إفران",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "La multiplication des relatifs",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [81, 53, 25], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 thermo:'<svg class="illu" '+W+'>'+
  [['lundi',-5,96],['mardi',-2,224]].map(function(t){var x=t[2],Y=function(v){return 24+(4-v)*8},lv=Y(t[1]);
   return '<rect x="'+(x-8)+'" y="16" width="16" height="124" rx="8" fill="#2f2942" stroke="#aaa3bf"/><circle cx="'+x+'" cy="140" r="11" fill="#6ccdb6"/>'+
   [0,-5,-10].map(function(v){return '<line x1="'+(x-14)+'" y1="'+Y(v)+'" x2="'+(x-8)+'" y2="'+Y(v)+'" stroke="#f2eff9"/>'+T(x-26,Y(v)+4,v<0?'−'+(-v):'0','#f2eff9',9,v===0)}).join('')+
   '<rect class="a-pulse" x="'+(x-4)+'" y="'+lv+'" width="8" height="'+(140-lv)+'" fill="#6ccdb6"/>'+T(x+36,lv+4,'−'+(-t[1])+' °C','#6ccdb6',12,1)+T(x+36,lv+20,t[0],'#aaa3bf',10,1)}).join('')+
  '<g class="scn-pre a-pulse">'+T(160,20,'le plus froid ?','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev">'+T(160,20,'−5 < −2 : lundi','#ffcf5c',12,1)+'<circle cx="96" cy="140" r="16" fill="none" stroke="#ffcf5c" stroke-width="2.5"/>'+'</svg>',
 monte:'<svg class="illu" '+W+'>'+
  '<line x1="20" y1="100" x2="300" y2="100" stroke="#aaa3bf" stroke-width="2"/>'+
  [-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(function(n){var x=160+n*22;return '<line x1="'+x+'" y1="94" x2="'+x+'" y2="106" stroke="#aaa3bf"/>'+T(x,122,(n>0?'+':n<0?'−':'')+Math.abs(n),n===0?'#f2eff9':'#aaa3bf',10,n===0)}).join('')+
  '<circle class="a-pulse" cx="'+(160-4*22)+'" cy="100" r="6" fill="#6ccdb6"/>'+T(160-4*22,82,'nuit : −4 °C','#6ccdb6',10,1)+
  '<path class="a-flow" d="M'+(160-4*22)+' 70 Q160 30 '+(160+3*22)+' 70" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+T(160,40,'+ 7 °C','#ffcf5c',12,1)+
  '<g class="scn-pre a-pulse">'+T(160+3*22,82,'midi : ?','#f27b60',11,1)+'</g>'+
  '<g class="scn-rev"><circle cx="'+(160+3*22)+'" cy="100" r="6" fill="#ffcf5c"/>'+T(160+3*22,82,'midi : +3 °C','#ffcf5c',11,1)+'</g>'+'</svg>',
 baisse:'<svg class="illu" '+W+'>'+
  '<line x1="20" y1="100" x2="300" y2="100" stroke="#aaa3bf" stroke-width="2"/>'+
  [-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(function(n){var x=160+n*22;return '<line x1="'+x+'" y1="94" x2="'+x+'" y2="106" stroke="#aaa3bf"/>'+T(x,122,(n>0?'+':n<0?'−':'')+Math.abs(n),n===0?'#f2eff9':'#aaa3bf',10,n===0)}).join('')+
  '<circle class="a-pulse" cx="'+(160+3*22)+'" cy="100" r="6" fill="#ffcf5c"/>'+T(160+3*22,82,'midi : 3 °C','#ffcf5c',10,1)+
  '<path class="a-flow" d="M'+(160+3*22)+' 70 Q'+(160-1*22)+' 30 '+(160-5*22)+' 70" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+T(160,40,'− 8 °C','#6ccdb6',12,1)+
  '<g class="scn-pre a-pulse">'+T(160-5*22,82,'soir : ?','#f27b60',11,1)+'</g>'+
  '<g class="scn-rev"><circle cx="'+(160-5*22)+'" cy="100" r="6" fill="#6ccdb6"/>'+T(160-5*22,82,'soir : −5 °C','#6ccdb6',11,1)+T(160,150,'3 − 8 = 3 + (−8) = −5','#ffcf5c',11,1)+'</g>'+'</svg>',
 congel:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="24" width="110" height="120" rx="10" fill="#9b92dc" fill-opacity=".35" stroke="#9b92dc" stroke-width="2"/><line x1="40" y1="70" x2="150" y2="70" stroke="#9b92dc" stroke-width="2"/>'+
  T(95,50,'congélateur','#f2eff9',11,1)+T(95,104,'− 3 °C par heure','#6ccdb6',11,1)+
  T(238,54,'il y a 2 heures','#aaa3bf',11,1)+T(238,76,'(−3) × (−2) = ?','#f27b60',14,1)+T(238,104,'plus chaud ou plus froid ?','#aaa3bf',10)+'</svg>'
}; })(),
  doors: [
{id:"maths-1ac-relatifs",title:"Les nombres relatifs",ar:"الأعداد النسبية",ill:"thermo",bet:{"q": "Le jour le plus froid est :", "qAr": "اليوم الأبرد هو:", "o": [["mardi, car 5 > 2", "الثلاثاء، لأن 5 > 2"], ["lundi", "الاثنين"]], "cap": "Plus bas sur le thermomètre, plus froid : −5 < −2.", "capAr": "كلما نزل في المحرار كان أبرد: −5 < −2."},hook:"À Ifrane, lundi matin, le thermomètre de l’école affiche −5 °C. Mardi matin, il affiche −2 °C. Yassine dit : « Mardi a été plus froid, car 5 est plus grand que 2. » A-t-il raison ?",hookAr:"في إفران، صباح الاثنين، يشير محرار المدرسة إلى −5 °C. وصباح الثلاثاء يشير إلى −2 °C. يقول ياسين: «الثلاثاء أبرد، لأن 5 أكبر من 2». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Un nombre négatif est plus petit que 0.", "v": true, "h": "Il est à gauche de 0 sur la droite graduée."}, {"s": "−5 est plus grand que −2, car 5 > 2.", "v": false, "h": "Plus à gauche, plus petit : −5 < −2."}, {"s": "Sur une droite graduée, le plus petit nombre est le plus à gauche.", "v": true, "h": "Comme le plus bas sur un thermomètre."}]}, {"t": "num", "title": "Exercice", "q": "De combien de degrés la température a-t-elle monté de lundi (−5 °C) à mardi (−2 °C) ?", "ans": 3, "tol": 0.001, "unit": "°C", "ph": "en °C", "h": "Compte les graduations de −5 à −2."}, {"t": "qcm", "title": "Je fais seul", "q": "Le plus petit des nombres −1 ; −4 ; 0 est :", "o": ["−4", "−1", "0"], "a": 0, "h": "Le plus à gauche sur la droite graduée."}],reveal:"Non. Sur le thermomètre, −5 est plus bas que −2 : −5 < −2. Lundi a été le plus froid. Entre deux nombres négatifs, le plus petit est celui qui est le plus loin de 0, à gauche.",revealAr:"لا. في المحرار −5 أسفل من −2: −5 < −2. الاثنين كان الأبرد. بين عددين سالبين، الأصغر هو الأبعد عن 0، إلى اليسار.",cliff:"Mercredi, il fait −4 °C la nuit. À midi, la température a monté de 7 °C. Yassine calcule −11 °C. Quelle température fait-il vraiment à midi ?",cliffAr:"يوم الأربعاء الحرارة −4 °C في الليل. وعند الزوال ارتفعت بـ 7 درجات. يحسب ياسين −11 °C. كم الحرارة فعلا عند الزوال؟"},
{id:"maths-1ac-addition-relatifs",title:"L’addition des relatifs",ar:"جمع الأعداد النسبية",ill:"monte",bet:{"q": "À midi, il fait :", "qAr": "عند الزوال الحرارة:", "o": [["−11 °C", "−11 °C"], ["+3 °C", "+3 °C"], ["+11 °C", "+11 °C"]], "cap": "+7 : on avance de 7 graduations vers la droite, de −4 à +3.", "capAr": "+7: نتقدم 7 تدريجات إلى اليمين، من −4 إلى +3."},key:{"q": "Le jour le plus froid entre −5 °C et −2 °C :", "o": ["−5 °C", "−2 °C", "pareil"], "a": 0, "h": "Le plus bas sur le thermomètre."},hook:"Mercredi, à Ifrane, il fait −4 °C la nuit. À midi, la température a monté de 7 °C. Yassine calcule : « −4 et 7, ça fait −11 °C. » Quelle température fait-il vraiment à midi ?",hookAr:"يوم الأربعاء في إفران الحرارة −4 °C في الليل. وعند الزوال ارتفعت بـ 7 درجات. يحسب ياسين: «−4 و 7 يعطيان −11 °C». كم الحرارة فعلا عند الزوال؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Ajouter un nombre positif, c’est avancer vers la droite.", "v": true, "h": "La température monte."}, {"s": "−4 + 7 = −11.", "v": false, "h": "On part de −4 et on avance de 7 : on arrive à 3."}, {"s": "Ajouter un nombre négatif, c’est reculer vers la gauche.", "v": true, "h": "La température baisse."}]}, {"t": "num", "title": "Exercice", "q": "Calcule −4 + 7.", "ans": 3, "tol": 0.001, "unit": "", "ph": "résultat", "h": "De −4, avance de 7 graduations."}, {"t": "qcm", "title": "Je fais seul", "q": "−6 + 2 est égal à :", "o": ["−4", "−8", "4"], "a": 0, "h": "De −6, avance de 2 seulement."}],reveal:"La température monte : on part de −4 et on avance de 7 graduations vers la droite. On passe par 0 au bout de 4, puis encore 3 : −4 + 7 = +3. À midi, il fait 3 °C.",revealAr:"الحرارة ترتفع: ننطلق من −4 ونتقدم 7 تدريجات إلى اليمين. نصل إلى 0 بعد 4، ثم 3 أخرى: −4 + 7 = +3. عند الزوال الحرارة 3 °C.",cliff:"Le soir, à partir de 3 °C, la température baisse de 8 °C. On écrit 3 − 8. Yassine dit : « 5 °C. » Combien fait-il le soir ?",cliffAr:"في المساء، انطلاقا من 3 °C، تنخفض الحرارة بـ 8 درجات. نكتب 3 − 8. يقول ياسين: «5 °C». كم الحرارة في المساء؟"},
{id:"maths-1ac-soustraction-relatifs",title:"La soustraction des relatifs",ar:"طرح الأعداد النسبية",ill:"baisse",bet:{"q": "Le soir, il fait :", "qAr": "في المساء الحرارة:", "o": [["5 °C", "5 °C"], ["−5 °C", "−5 °C"]], "cap": "Soustraire 8, c’est ajouter −8 : 3 − 8 = −5.", "capAr": "طرح 8 هو إضافة −8: 3 − 8 = −5."},key:{"q": "−4 + 7 =", "o": ["3", "−11", "11"], "a": 0, "h": "De −4, on avance de 7."},hook:"Le soir, à Ifrane, la température part de 3 °C et baisse de 8 °C. On écrit 3 − 8. Yassine dit : « 8 − 3 = 5, donc il fait 5 °C. » Combien fait-il vraiment le soir ?",hookAr:"في المساء في إفران تنطلق الحرارة من 3 °C وتنخفض بـ 8 درجات. نكتب 3 − 8. يقول ياسين: «8 − 3 = 5، إذن الحرارة 5 °C». كم الحرارة فعلا في المساء؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Soustraire un nombre, c’est ajouter son opposé : a − b = a + (−b).", "v": true, "h": "3 − 8 = 3 + (−8)."}, {"s": "3 − 8 = 8 − 3.", "v": false, "h": "L’ordre compte : 3 − 8 = −5, mais 8 − 3 = 5."}, {"s": "a − (−b) = a + b.", "v": true, "h": "Enlever une baisse, c’est monter."}]}, {"t": "num", "title": "Exercice", "q": "Quel est l’écart, en degrés, entre midi (3 °C) et le soir (−5 °C) ? Calcule 3 − (−5).", "ans": 8, "tol": 0.001, "unit": "°C", "ph": "en °C", "h": "3 − (−5) = 3 + 5."}, {"t": "qcm", "title": "Je fais seul", "q": "−2 − 3 est égal à :", "o": ["−5", "1", "5"], "a": 0, "h": "−2 + (−3)."}],reveal:"Non. Soustraire 8, c’est ajouter −8 : on part de 3 et on recule de 8 graduations. On passe par 0 au bout de 3, puis encore 5 : 3 − 8 = −5. Le soir, il fait −5 °C.",revealAr:"لا. طرح 8 هو إضافة −8: ننطلق من 3 ونرجع 8 تدريجات. نصل إلى 0 بعد 3، ثم 5 أخرى: 3 − 8 = −5. في المساء الحرارة −5 °C.",cliff:"Dans le congélateur de l’école, la température baisse de 3 °C chaque heure. Il y a 2 heures, était-elle plus chaude ou plus froide ? On écrit (−3) × (−2)…",cliffAr:"في مجمد المدرسة تنخفض الحرارة بـ 3 درجات كل ساعة. قبل ساعتين، هل كانت أسخن أم أبرد؟ نكتب (−3) × (−2)…"},
{id:"maths-1ac-multiplication-relatifs",chest:true,title:"Chapitre suivant : la multiplication",ar:"الفصل الموالي: الضرب",ill:"congel",key:{"q": "L’écart entre 3 °C et −5 °C est :", "o": ["8 °C", "2 °C", "−8 °C"], "a": 0, "h": "3 − (−5) = 3 + 5."},hook:"Dans le congélateur de l’école, la température baisse de 3 °C chaque heure, soit −3 °C par heure. Il y a 2 heures, c’est −2 heures. Yassine dit : « (−3) × (−2), deux moins, donc −6 : il faisait plus froid. » Mais si elle baisse depuis 2 heures, il y a 2 heures il faisait plus chaud… Qui a raison ?",hookAr:"في مجمد المدرسة تنخفض الحرارة بـ 3 درجات كل ساعة، أي −3 في الساعة. وقبل ساعتين هي −2 ساعة. يقول ياسين: «(−3) × (−2)، إشارتا ناقص، إذن −6: كانت أبرد». لكن إذا كانت تنخفض منذ ساعتين، فقبل ساعتين كانت أسخن… من المحق؟"}
  ],
  audio: ["audio/nr1ac-bab1.mp3", "audio/nr1ac-bab2.mp3", "audio/nr1ac-bab3.mp3", "audio/nr1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Un nombre négatif est plus petit que 0.": "العدد السالب أصغر من 0.",
"Il est à gauche de 0 sur la droite graduée.": "يوجد على يسار 0 في المستقيم المدرج.",
"−5 est plus grand que −2, car 5 > 2.": "−5 أكبر من −2، لأن 5 > 2.",
"Plus à gauche, plus petit : −5 < −2.": "كلما اتجهنا يسارا صغر العدد: −5 < −2.",
"Sur une droite graduée, le plus petit nombre est le plus à gauche.": "في المستقيم المدرج، أصغر عدد هو الأبعد إلى اليسار.",
"Comme le plus bas sur un thermomètre.": "مثل الأدنى في المحرار.",
"De combien de degrés la température a-t-elle monté de lundi (−5 °C) à mardi (−2 °C) ?": "بكم درجة ارتفعت الحرارة من الاثنين (−5 °C) إلى الثلاثاء (−2 °C)؟",
"Compte les graduations de −5 à −2.": "عُدّ التدريجات من −5 إلى −2.",
"Le plus petit des nombres −1 ; −4 ; 0 est :": "أصغر الأعداد −1 ؛ −4 ؛ 0 هو:",
"Le plus à gauche sur la droite graduée.": "الأبعد إلى اليسار في المستقيم المدرج.",
"Le jour le plus froid entre −5 °C et −2 °C :": "اليوم الأبرد بين −5 °C و −2 °C:",
"Le plus bas sur le thermomètre.": "الأدنى في المحرار.",
"pareil": "متساويان",
"Ajouter un nombre positif, c’est avancer vers la droite.": "إضافة عدد موجب هي التقدم نحو اليمين.",
"La température monte.": "الحرارة ترتفع.",
"On part de −4 et on avance de 7 : on arrive à 3.": "ننطلق من −4 ونتقدم 7: نصل إلى 3.",
"Ajouter un nombre négatif, c’est reculer vers la gauche.": "إضافة عدد سالب هي الرجوع نحو اليسار.",
"La température baisse.": "الحرارة تنخفض.",
"Calcule −4 + 7.": "احسب −4 + 7.",
"De −4, avance de 7 graduations.": "من −4، تقدم 7 تدريجات.",
"−6 + 2 est égal à :": "−6 + 2 يساوي:",
"De −6, avance de 2 seulement.": "من −6، تقدم 2 فقط.",
"De −4, on avance de 7.": "من −4، نتقدم 7.",
"Soustraire un nombre, c’est ajouter son opposé : a − b = a + (−b).": "طرح عدد هو إضافة مقابله: a − b = a + (−b).",
"L’ordre compte : 3 − 8 = −5, mais 8 − 3 = 5.": "الترتيب مهم: 3 − 8 = −5، لكن 8 − 3 = 5.",
"Enlever une baisse, c’est monter.": "إزالة انخفاض تعني الارتفاع.",
"Quel est l’écart, en degrés, entre midi (3 °C) et le soir (−5 °C) ? Calcule 3 − (−5).": "ما الفرق بالدرجات بين الزوال (3 °C) والمساء (−5 °C)؟ احسب 3 − (−5).",
"−2 − 3 est égal à :": "−2 − 3 يساوي:",
"L’écart entre 3 °C et −5 °C est :": "الفرق بين 3 °C و −5 °C هو:"
});
