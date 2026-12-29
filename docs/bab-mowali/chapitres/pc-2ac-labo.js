/* Carte de chapitre « الباب الموالي » · PC · 2AC · Le labo de Salma (réfraction, composition de l’air, tension efficace, puis les couleurs de la lumière).
   Les trois portes et le coffre mènent chacun à une leçon Pro (créées le 18 décembre).
   Fil rouge : Salma prépare la fête de sciences de l’école : un laser et un bac d’eau, une bougie sous une cloche, l’oscilloscope sur la prise du labo, trois projecteurs de couleur.
   Valeurs vérifiées par test/verif-pc-2ac-labo.mjs (formules des leçons Pro). Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-2ac-labo',
  storageKey: 'bab_mowali_pc2ac_labo_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 2AC · Le labo de Salma',
  kickerAr: 'الفيزياء والكيمياء · الثانية إعدادي · مختبر سلمى',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Les couleurs de la lumière',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [80, 51, 24], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    var pts=[]; for(var k=0;k<=140;k++){var x=90+k*1.5; pts.push(x.toFixed(1)+','+(80-46*Math.sin(2*Math.PI*k/70)).toFixed(1))}
    return {
 rayon:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="80" width="260" height="62" fill="#6ccdb6" fill-opacity=".22"/><line x1="30" y1="80" x2="290" y2="80" stroke="#6ccdb6" stroke-width="2"/>'+
  '<line x1="160" y1="14" x2="160" y2="146" stroke="#aaa3bf" stroke-dasharray="4 4"/>'+
  '<line x1="111" y1="20" x2="160" y2="80" stroke="#f27b60" stroke-width="2.5"/><line x1="160" y1="80" x2="195" y2="140" stroke="#f27b60" stroke-width="2.5"/>'+
  T(100,52,'i = 39°','#ffcf5c',12,1)+'<g class="scn-pre a-pulse">'+T(214,118,'r ?','#f27b60',14,1)+'</g>'+T(60,30,'air','#aaa3bf',11)+T(60,112,'eau','#6ccdb6',11,1)+T(160,10,'normale','#aaa3bf',9)+'<g class="scn-rev">'+T(214,118,'r = 30°','#ffcf5c',12,1)+'</g>'+'</svg>',
 cloche:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="112" width="260" height="34" fill="#6ccdb6" fill-opacity=".25"/>'+
  '<path d="M96 112 L96 50 Q96 22 160 22 Q224 22 224 50 L224 112" fill="none" stroke="#aaa3bf" stroke-width="2.5"/>'+
  '<rect x="152" y="86" width="16" height="30" fill="#e8e4f3"/><path d="M160 66 Q150 80 160 86 Q170 80 160 66Z" fill="#ffcf5c"/>'+
  T(260,60,'300 mL d’air','#aaa3bf',11,1)+'<g class="scn-pre a-pulse">'+T(260,78,'21 % ?','#f27b60',12,1)+'</g>'+T(60,100,'cloche','#aaa3bf',10)+'<g class="scn-rev">'+T(256,98,'63 mL de O₂','#ffcf5c',11,1)+'</g>'+'</svg>',
 oscillo:'<svg class="illu" '+W+'>'+
  '<rect x="60" y="20" width="200" height="120" rx="8" fill="#1e1a2b" stroke="#aaa3bf" stroke-width="1.5"/>'+
  '<line x1="60" y1="80" x2="260" y2="80" stroke="#aaa3bf" stroke-opacity=".4"/><line x1="160" y1="20" x2="160" y2="140" stroke="#aaa3bf" stroke-opacity=".25"/>'+
  '<polyline fill="none" stroke="#6ccdb6" stroke-width="2.5" points="'+pts.map(function(p,i){var xy=p.split(','); return (60+ (i/140)*200).toFixed(1)+','+xy[1]}).join(' ')+'"/>'+
  T(30,78,'230 V','#ffcf5c',12,1)+T(30,94,'multimètre','#aaa3bf',9)+'<g class="scn-pre">'+T(292,40,'325 V ?','#f27b60',12,1)+'</g>'+'<g class="scn-pre a-pulse">'+T(160,152,'f = ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(290,40,'325 V','#f27b60',11,1)+T(290,54,'= Umax','#f27b60',10,1)+T(160,152,'325 ÷ √2 ≈ 230 V · f = 50 Hz','#ffcf5c',10,1)+'</g>'+'</svg>',
 projecteurs:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="20" width="260" height="120" rx="6" fill="#e8e4f3" fill-opacity=".1"/>'+
  '<g style="mix-blend-mode:screen"><circle cx="135" cy="74" r="38" fill="#ff3b3b" fill-opacity=".8"/><circle cx="185" cy="74" r="38" fill="#2bd96b" fill-opacity=".8"/><circle cx="160" cy="108" r="38" fill="#3b6bff" fill-opacity=".8"/></g>'+
  T(100,40,'rouge','#f27b60',11,1)+T(220,40,'vert','#6ccdb6',11,1)+T(160,152,'bleu','#9b92dc',11,1)+T(160,84,'?','#1e1a2b',16,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Dans l’eau, le rayon :", "qAr": "في الماء، الشعاع:", "o": [["continue tout droit", "يستمر مستقيما"], ["se rapproche de la normale", "يقترب من الناظم"], ["s’éloigne de la normale", "يبتعد عن الناظم"]], "cap": "r = 39 ÷ 1,3 = 30° : dévié de 9° vers la normale.", "capAr": "r = 39 ÷ 1,3 = 30°: انحرف بـ 9° نحو الناظم."},id:'pc-2ac-refraction',title:'La réfraction de la lumière',ar:'انكسار الضوء',ill:'rayon',
 hook:'Au laboratoire du collège, Salma dirige un laser vers un bac d’eau. Le rayon arrive sur l’eau avec un angle d’incidence de 39°. Quel angle fait-il dans l’eau ? Se rapproche-t-il de la normale ou s’en éloigne-t-il ?',
 hookAr:'في مختبر الإعدادية توجه سلمى ليزرا نحو حوض ماء. يصل الشعاع إلى الماء بزاوية ورود 39°. ما الزاوية داخل الماء؟ هل يقترب الشعاع من الناظم أم يبتعد عنه؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Un rayon qui passe de l’air à l’eau change de direction à la surface.',v:true,h:'C’est la réfraction.'},
   {s:'Dans l’eau, le rayon s’éloigne de la normale.',v:false,h:'Il se rapproche de la normale : r est plus petit que i.'},
   {s:'Un rayon perpendiculaire à la surface ne change pas de direction.',v:true,h:'Avec i = 0°, il n’y a pas de déviation.'}]},
  {t:'num',title:'Exercice',q:'Le rayon arrive à 39° sur l’eau (indice 1,3). Avec le modèle de la leçon, r = i ÷ n. Combien vaut r ?',
   ans:30,tol:0.01,unit:'°',ph:'en degrés',h:'39 ÷ 1,3.'},
  {t:'qcm',title:'Je fais seul',q:'Le rayon arrive à 30° sur du verre (indice 1,5). L’angle de réfraction r vaut :',
   o:['20°','45°','30°'],a:0,h:'30 ÷ 1,5.'}],
 reveal:'Dans l’eau, r = 39 ÷ 1,3 = 30°. Le rayon se rapproche de la normale : il est dévié de 9° (39 − 30). Un angle plus petit dans l’eau, voilà la réfraction.',
 revealAr:'داخل الماء r = 39 ÷ 1,3 = 30°. يقترب الشعاع من الناظم: انحرف بمقدار 9° (39 − 30). زاوية أصغر داخل الماء: هذا هو الانكسار.',
 cliff:'Salma pose ensuite une bougie dans un plat d’eau et la recouvre d’une cloche de 300 mL d’air. La flamme s’éteint et l’eau monte. Pourquoi la bougie s’éteint-elle ?',
 cliffAr:'ثم تضع سلمى شمعة في طبق ماء وتغطيها بناقوس فيه 300 mL من الهواء. تنطفئ الشعلة ويصعد الماء. لماذا انطفأت الشمعة؟'},
{bet:{"q": "Sous la cloche de 300 mL, la bougie peut brûler :", "qAr": "تحت الناقوس ذي 300 mL، تستطيع الشمعة أن تحرق:", "o": [["les 300 mL d’air", "300 mL من الهواء كلها"], ["environ 63 mL de dioxygène", "حوالي 63 mL من ثنائي الأكسجين"]], "cap": "0,21 × 300 = 63 mL : le reste, surtout du diazote, ne brûle pas.", "capAr": "0,21 × 300 = 63 mL: والباقي، أساسا ثنائي الآزوت، لا يحترق."},id:'pc-2ac-air-composition',title:'La composition de l’air',ar:'تركيب الهواء',ill:'cloche',
 key:{q:'Le rayon arrive à 39° sur l’eau (indice 1,3). L’angle de réfraction r vaut :',o:['30°','50,7°','39°'],a:0,h:'r = i ÷ n = 39 ÷ 1,3.'},
 hook:'Salma pose une bougie dans un plat d’eau et la recouvre d’une cloche qui contient 300 mL d’air. La bougie s’éteint, puis l’eau monte dans la cloche. Quel volume de dioxygène l’air contenait-il ? Pourquoi la flamme s’est-elle éteinte ?',
 hookAr:'تضع سلمى شمعة في طبق ماء وتغطيها بناقوس يحتوي على 300 mL من الهواء. تنطفئ الشمعة ثم يصعد الماء داخل الناقوس. ما حجم ثنائي الأوكسجين في هذا الهواء؟ ولماذا انطفأت الشعلة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le gaz le plus abondant de l’air est le diazote.',v:true,h:'Environ 78 %.'},
   {s:'L’air contient environ 50 % de dioxygène.',v:false,h:'Environ 21 %, soit à peu près un cinquième.'},
   {s:'Une combustion consomme du dioxygène.',v:true,h:'Quand il en reste très peu, la flamme s’éteint.'}]},
  {t:'num',title:'Exercice',q:'La cloche contient 300 mL d’air, dont 21 % de dioxygène. Quel est le volume de dioxygène, en mL ?',
   ans:63,tol:0.01,unit:'mL',ph:'en mL',h:'0,21 × 300.'},
  {t:'qcm',title:'Je fais seul',q:'Dans 500 mL d’air, le volume de dioxygène est :',
   o:['105 mL','390 mL','395 mL'],a:0,h:'0,21 × 500.'}],
 reveal:'L’air contient 21 % de dioxygène : 0,21 × 300 = 63 mL. La bougie consomme ce dioxygène ; quand il n’y en a presque plus, elle s’éteint et l’eau monte d’environ 63 mL, un cinquième du volume. Le diazote (78 %) reste dans la cloche.',
 revealAr:'يحتوي الهواء على 21 % من ثنائي الأوكسجين: 0,21 × 300 = 63 mL. تستهلك الشمعة هذا الغاز، وعندما لا يبقى منه إلا القليل تنطفئ ويصعد الماء بنحو 63 mL، أي حوالي خمس الحجم. أما ثنائي الآزوت (78 %) فيبقى في الناقوس.',
 cliff:'Dernière préparation : Salma veut connaître la fréquence de la prise du labo. Le multimètre affiche 230 V, mais l’oscilloscope montre un sommet à plus de 300 V. Pourquoi deux valeurs ?',
 cliffAr:'آخر استعداد: تريد سلمى معرفة تردد مقبس المختبر. يعرض الملتيمتر 230 V، لكن الأوسيلوسكوب يُظهر قمة تتجاوز 300 V. لماذا قيمتان؟'},
{bet:{"q": "325 V au sommet et 230 V au multimètre :", "qAr": "325 V في القمة و 230 V في متعدد القياسات:", "o": [["un des appareils se trompe", "أحد الجهازين مخطئ"], ["les deux ont raison", "الاثنان محقان"]], "cap": "Le multimètre donne la valeur efficace : 325 ÷ √2 ≈ 230 V.", "capAr": "متعدد القياسات يعطي القيمة الفعالة: 325 ÷ √2 ≈ 230 V."},id:'pc-2ac-tension-efficace',title:'La tension maximale et la tension efficace',ar:'التوتر الأقصى والتوتر الفعال',ill:'oscillo',
 key:{q:'Dans 300 mL d’air, le volume de dioxygène est environ :',o:['63 mL','234 mL','21 mL'],a:0,h:'21 % de 300 = 0,21 × 300.'},
 hook:'Salma branche l’oscilloscope sur la prise du labo. Le multimètre affiche 230 V, mais le sommet de la courbe est vers 325 V. Pourquoi deux valeurs différentes ? Et quelle est la fréquence, si une période occupe 4 divisions à 5 ms par division ?',
 hookAr:'توصل سلمى الأوسيلوسكوب بمقبس المختبر. يعرض الملتيمتر 230 V، لكن قمة المنحنى قرب 325 V. لماذا قيمتان مختلفتان؟ وما التردد إذا كان الدور يشغل 4 أقسام بحساسية أفقية 5 ms لكل قسم؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'En alternatif, le multimètre affiche la tension efficace.',v:true,h:'Elle est plus petite que Umax.'},
   {s:'La tension efficace est égale à la tension maximale.',v:false,h:'Ueff = Umax ÷ √2 : elle est plus petite.'},
   {s:'La fréquence est l’inverse de la période, avec T en secondes.',v:true,h:'f = 1 ÷ T.'}]},
  {t:'num',title:'Exercice',q:'Une période occupe 4 divisions, à 5 ms par division. Quelle est la fréquence f, en Hz ?',
   ans:50,tol:0.01,unit:'Hz',ph:'en Hz',h:'T = 4 × 5 = 20 ms = 0,02 s, puis f = 1 ÷ 0,02.'},
  {t:'qcm',title:'Je fais seul',q:'Umax = 150 V. La tension efficace vaut environ :',
   o:['106 V','212 V','150 V'],a:0,h:'150 ÷ √2, c’est environ 150 × 0,7.'}],
 reveal:'Le multimètre mesure la tension efficace : Ueff = Umax ÷ √2. Avec 325 V au sommet, 325 ÷ 1,414 donne environ 230 V. Et T = 4 × 5 = 20 ms = 0,02 s, donc f = 1 ÷ 0,02 = 50 Hz.',
 revealAr:'يقيس الملتيمتر التوتر الفعال: Ueff = Umax ÷ √2. مع قمة 325 V نجد 325 ÷ 1,414 أي حوالي 230 V. وT = 4 × 5 = 20 ms = 0,02 s، إذن f = 1 ÷ 0,02 = 50 Hz.',
 cliff:'Pour la fête de l’école, Salma installe trois projecteurs, un rouge, un vert, un bleu, devant un écran blanc. Elle allume le rouge et le vert ensemble. Quelle couleur voit-elle ?',
 cliffAr:'لحفل المدرسة تنصب سلمى ثلاثة أضواء: أحمر وأخضر وأزرق أمام شاشة بيضاء. تشعل الأحمر والأخضر معا. ما اللون الذي تراه؟'},
{id:'pc-2ac-couleurs-lumiere',chest:true,title:'Chapitre suivant : les couleurs de la lumière',ar:'الفصل الموالي: ألوان الضوء',ill:'projecteurs',
 key:{q:'Une période dure 20 ms. La fréquence vaut :',o:['50 Hz','20 Hz','0,05 Hz'],a:0,h:'f = 1 ÷ 0,02 s.'},
 hook:'Pour la fête de l’école, Salma éclaire un écran blanc avec trois projecteurs : rouge, vert et bleu. Rouge et vert ensemble donnent quelle couleur ? Et les trois ensemble ? Sous le projecteur rouge, une fleur verte paraît presque noire. Pourquoi ?',
 hookAr:'لحفل المدرسة تضيء سلمى شاشة بيضاء بثلاثة أضواء: أحمر وأخضر وأزرق. الأحمر والأخضر معا يعطيان أي لون؟ والثلاثة معا؟ وتحت الضوء الأحمر تبدو زهرة خضراء شبه سوداء. لماذا؟'}
  ],
  audio: ['audio/lab2ac-bab1.mp3','audio/lab2ac-bab2.mp3','audio/lab2ac-bab3.mp3','audio/lab2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Un rayon qui passe de l’air à l’eau change de direction à la surface.": "الشعاع الذي ينتقل من الهواء إلى الماء يغيّر اتجاهه عند السطح.",
"C’est la réfraction.": "إنه الانكسار.",
"Dans l’eau, le rayon s’éloigne de la normale.": "في الماء يبتعد الشعاع عن المنظمي.",
"Il se rapproche de la normale : r est plus petit que i.": "يقترب من المنظمي: r أصغر من i.",
"Un rayon perpendiculaire à la surface ne change pas de direction.": "الشعاع العمودي على السطح لا يغيّر اتجاهه.",
"Avec i = 0°, il n’y a pas de déviation.": "مع i = 0° لا يوجد انحراف.",
"Le rayon arrive à 39° sur l’eau (indice 1,3). Avec le modèle de la leçon, r = i ÷ n. Combien vaut r ?": "يصل الشعاع بزاوية 39° على الماء (المعامل 1,3). حسب نموذج الدرس، r = i ÷ n. كم تساوي r؟",
"Le rayon arrive à 30° sur du verre (indice 1,5). L’angle de réfraction r vaut :": "يصل الشعاع بزاوية 30° على الزجاج (المعامل 1,5). زاوية الانكسار r تساوي:",
"Le rayon arrive à 39° sur l’eau (indice 1,3). L’angle de réfraction r vaut :": "يصل الشعاع بزاوية 39° على الماء (المعامل 1,3). زاوية الانكسار r تساوي:",
"Le gaz le plus abondant de l’air est le diazote.": "أكثر غاز وفرة في الهواء هو ثنائي الآزوت.",
"Environ 78 %.": "حوالي 78 %.",
"L’air contient environ 50 % de dioxygène.": "يحتوي الهواء على حوالي 50 % من ثنائي الأكسجين.",
"Environ 21 %, soit à peu près un cinquième.": "حوالي 21 %، أي خُمس تقريبا.",
"Une combustion consomme du dioxygène.": "الاحتراق يستهلك ثنائي الأكسجين.",
"Quand il en reste très peu, la flamme s’éteint.": "عندما يبقى منه القليل جدا تنطفئ الشعلة.",
"La cloche contient 300 mL d’air, dont 21 % de dioxygène. Quel est le volume de dioxygène, en mL ?": "الناقوس يحتوي على 300 mL من الهواء، منها 21 % من ثنائي الأكسجين. ما حجم ثنائي الأكسجين بـ mL؟",
"Dans 500 mL d’air, le volume de dioxygène est :": "في 500 mL من الهواء، حجم ثنائي الأكسجين هو:",
"Dans 300 mL d’air, le volume de dioxygène est environ :": "في 300 mL من الهواء، حجم ثنائي الأكسجين حوالي:",
"21 % de 300 = 0,21 × 300.": "21 % من 300 = 0,21 × 300.",
"En alternatif, le multimètre affiche la tension efficace.": "في التيار المتناوب يعرض المتعدد القياسات التوتر الفعال.",
"Elle est plus petite que Umax.": "هو أصغر من Umax.",
"La tension efficace est égale à la tension maximale.": "التوتر الفعال يساوي التوتر القصوي.",
"Ueff = Umax ÷ √2 : elle est plus petite.": "Ueff = Umax ÷ √2: إنه أصغر.",
"La fréquence est l’inverse de la période, avec T en secondes.": "التردد هو مقلوب الدور، مع T بالثانية.",
"Une période occupe 4 divisions, à 5 ms par division. Quelle est la fréquence f, en Hz ?": "الدور يشغل 4 تدريجات، بـ 5 ms للتدريجة. ما التردد f بالهرتز؟",
"T = 4 × 5 = 20 ms = 0,02 s, puis f = 1 ÷ 0,02.": "T = 4 × 5 = 20 ms = 0,02 s، ثم f = 1 ÷ 0,02.",
"Umax = 150 V. La tension efficace vaut environ :": "Umax = 150 V. التوتر الفعال يساوي حوالي:",
"150 ÷ √2, c’est environ 150 × 0,7.": "150 ÷ √2 تساوي حوالي 150 × 0,7.",
"Une période dure 20 ms. La fréquence vaut :": "الدور يدوم 20 ms. التردد يساوي:"
});
