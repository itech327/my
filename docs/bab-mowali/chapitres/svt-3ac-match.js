/* Carte de chapitre « الباب الموالي » · SVT 3AC · Le corps pendant le match (alvéoles, circulation, excrétion, puis l’immunité).
   Les trois portes et le coffre : leçons Pro (créées le 14 décembre ; coffre depuis le 14 décembre), sans « url ».
   Fil rouge : le match de Yassine : le sang dans les poumons, le cœur qui accélère, la sueur et les reins, puis le genou écorché.
   Valeurs vérifiées par test/verif-svt-3ac-match.mjs (chiffres des leçons Pro). Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'svt-3ac-match',
  storageKey: 'bab_mowali_svt3ac_match_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'SVT · 3AC · Le corps pendant le match',
  kickerAr: 'علوم الحياة والأرض · الثالثة إعدادي · الجسم أثناء المباراة',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'L’immunité',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [72, 46, 21], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 alveole:'<svg class="illu" '+W+'>'+
  '<circle cx="160" cy="62" r="40" fill="#9b92dc" fill-opacity=".18" stroke="#9b92dc" stroke-width="2"/>'+T(160,58,'alvéole','#9b92dc',12,1)+T(160,74,'air','#aaa3bf',10)+
  '<path d="M30 120 C100 110 220 110 290 120" fill="none" stroke="#e371cb" stroke-width="10" stroke-linecap="round" stroke-opacity=".75"/><path class="a-flow" d="M30 120 C100 110 220 110 290 120" fill="none" stroke="#f2eff9" stroke-width="2" stroke-opacity=".7"/>'+
  '<path class="a-pulse" d="M152 108 v-16 M148 96 l4 -6 l4 6" fill="none" stroke="#f2eff9" stroke-width="1.5"/><path class="a-pulse" d="M170 92 v14 M166 102 l4 6 l4 -6" fill="none" stroke="#ffcf5c" stroke-width="1.5"/>'+
  T(128,100,'CO₂','#f2eff9',11,1)+T(194,100,'O₂','#ffcf5c',11,1)+
  T(82,142,'entre : O₂ 15 · CO₂ 52','#f27b60',10,1)+T(238,142,'sort : O₂ 20 · CO₂ 48','#6ccdb6',10,1)+T(160,156,'mL pour 100 mL de sang','#aaa3bf',9)+'<g class="scn-rev">'+T(160,14,'O₂ +5 mL · CO₂ −4 mL seulement','#ffcf5c',10,1)+'</g>'+'</svg>',
 coeur:'<svg class="illu" '+W+'>'+
  '<path class="a-pulse" d="M90 60 a22 22 0 0 1 40 -12 a22 22 0 0 1 40 12 c0 30 -40 52 -40 62 c0 -10 -40 -32 -40 -62z" fill="#f27b60" fill-opacity=".6" stroke="#f27b60" stroke-width="2"/>'+
  '<polyline class="a-flow" points="190,80 210,80 218,56 228,104 236,80 256,80 264,64 272,96 280,80 300,80" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+
  T(130,140,'70 mL par battement','#f2eff9',12,1)+T(245,40,'repos : 70 / min','#aaa3bf',11)+'<g class="scn-pre">'+T(245,124,'match : 140 / min','#ffcf5c',12,1)+'</g>'+'<g class="scn-rev">'+T(245,120,'repos : 4,9 L/min','#ffcf5c',10,1)+T(245,136,'match : 9,8 L/min','#ffcf5c',10,1)+'</g>'+'</svg>',
 rein:'<svg class="illu" '+W+'>'+
  '<path d="M100 30 c-40 0 -50 50 -40 80 c10 30 50 30 56 10 c4 -12 -12 -18 -12 -40 c0 -22 16 -28 12 -40 c-3 -8 -10 -10 -16 -10z" fill="#e371cb" fill-opacity=".45" stroke="#e371cb" stroke-width="2"/>'+
  T(88,150,'2 reins','#e371cb',11,1)+
  T(230,44,'filtrés : 180 L / jour','#f2eff9',13,1)+T(230,72,'urine : 1,5 L / jour','#ffcf5c',13,1)+'<g class="scn-pre">'+T(230,104,'et après 2 L de sueur ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(230,104,'réabsorbé : 178,5 L (99 %)','#ffcf5c',11,1)+'</g>'+'</svg>',
 genou:'<svg class="illu" '+W+'>'+
  '<path d="M120 20 c0 40 10 60 20 80 c6 14 4 30 0 50" fill="none" stroke="#f2eff9" stroke-width="18" stroke-linecap="round" stroke-opacity=".25"/>'+
  '<ellipse cx="138" cy="92" rx="14" ry="10" fill="#f27b60" fill-opacity=".8"/><circle cx="138" cy="92" r="24" fill="none" stroke="#f27b60" stroke-dasharray="3 4"/>'+
  T(240,56,'rouge, chaud,','#f27b60',13,1)+T(240,76,'gonflé','#f27b60',13,1)+T(240,108,'que se passe-t-il ?','#aaa3bf',12)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Le sang qui sort des poumons :", "qAr": "الدم الخارج من الرئتين:", "o": [["n’a plus de CO₂", "لم يبق فيه CO₂"], ["garde encore beaucoup de CO₂", "ما زال فيه كثير من CO₂"]], "cap": "Pour 100 mL : CO₂ 52 → 48 mL, O₂ 15 → 20 mL.", "capAr": "في 100 mL: CO₂ من 52 إلى 48 mL، و O₂ من 15 إلى 20 mL."},id:'svt-3ac-alveoles',title:'Les échanges dans les alvéoles',ar:'التبادلات في الحويصلات الرئوية',ill:'alveole',
 hook:'Yassine court pendant le match. Dans 100 mL de son sang qui arrive aux poumons, il y a 15 mL de dioxygène et 52 mL de dioxyde de carbone. Dans le sang qui en repart : 20 mL et 48 mL. Le sang a-t-il laissé tout son CO₂ dans les poumons ?',
 hookAr:'يجري ياسين أثناء المباراة. في 100 mL من دمه الواصل إلى الرئتين 15 mL من ثنائي الأكسجين و 52 mL من ثنائي أكسيد الكربون. وفي الدم الخارج منهما: 20 mL و 48 mL. هل ترك الدم كل ثنائي أكسيد الكربون في الرئتين؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Les échanges gazeux se font au niveau des alvéoles pulmonaires.',v:true,h:'La paroi des alvéoles touche les capillaires sanguins.'},
   {s:'La paroi des alvéoles est épaisse.',v:false,h:'Elle est très fine : les gaz la traversent facilement.'},
   {s:'Le sang qui sort des poumons contient encore du CO₂.',v:true,h:'48 mL pour 100 mL : il n’en perd qu’une petite partie.'}]},
  {t:'num',title:'Exercice',q:'Combien de mL de dioxygène 100 mL de sang gagnent-ils en traversant les poumons ?',
   ans:5,tol:0.01,unit:'mL',ph:'en mL',h:'20 − 15.'},
  {t:'qcm',title:'Je fais seul',q:'Où le sang se charge-t-il en dioxygène ?',
   o:['dans les alvéoles pulmonaires','dans la trachée','dans le cœur'],a:0,h:'La trachée conduit l’air ; le cœur pousse le sang.'}],
 reveal:'Non. Pour 100 mL de sang, le dioxygène passe de 15 à 20 mL : +5 mL. Le CO₂ passe de 52 à 48 mL : −4 mL seulement. Les gaz traversent la paroi très fine des alvéoles, mais le sang garde beaucoup de CO₂.',
 revealAr:'لا. في 100 mL من الدم، ينتقل ثنائي الأكسجين من 15 إلى 20 mL: +5 mL. وثنائي أكسيد الكربون من 52 إلى 48 mL: −4 mL فقط. الغازات تعبر الجدار الرقيق جدا للحويصلات، لكن الدم يحتفظ بكثير من ثنائي أكسيد الكربون.',
 cliff:'Au repos, le cœur de Yassine bat 70 fois par minute et envoie 70 mL de sang à chaque battement. Pendant le match, il monte à 140. Combien de litres par minute dans chaque cas ?',
 cliffAr:'في الراحة يدق قلب ياسين 70 مرة في الدقيقة ويدفع 70 mL من الدم في كل دقة. وأثناء المباراة يصعد إلى 140. كم لترا في الدقيقة في كل حالة؟'},
{bet:{"q": "Au repos, le cœur pousse par minute environ :", "qAr": "في الراحة يدفع القلب في الدقيقة حوالي:", "o": [["0,5 L", "0,5 L"], ["5 L", "5 L"], ["50 L", "50 L"]], "cap": "70 × 70 mL = 4,9 L ; deux fois plus pendant le match.", "capAr": "70 × 70 mL = 4,9 L؛ والضعف أثناء المباراة."},id:'svt-3ac-circulation',title:'La circulation du sang',ar:'الدورة الدموية',ill:'coeur',
 key:{q:'En traversant les poumons, 100 mL de sang gagnent :',o:['5 mL de dioxygène','20 mL de dioxygène','4 mL de dioxygène'],a:0,h:'20 − 15.'},
 hook:'Au repos, le cœur de Yassine bat 70 fois par minute et envoie environ 70 mL de sang à chaque battement. Pendant le match, il bat 140 fois par minute. Combien de litres de sang le cœur pousse-t-il en une minute, au repos puis pendant le match ?',
 hookAr:'في الراحة يدق قلب ياسين 70 مرة في الدقيقة ويدفع تقريبا 70 mL من الدم في كل دقة. وأثناء المباراة يدق 140 مرة في الدقيقة. كم لترا من الدم يدفع القلب في دقيقة، في الراحة ثم أثناء المباراة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le débit du cœur est la fréquence multipliée par le volume envoyé à chaque battement.',v:true,h:'Débit = fréquence × volume éjecté.'},
   {s:'Une artère ramène le sang vers le cœur.',v:false,h:'Une artère part du cœur ; une veine y revient.'},
   {s:'Le cœur droit envoie le sang vers les poumons.',v:true,h:'C’est la petite circulation ; le cœur gauche l’envoie aux organes.'}]},
  {t:'num',title:'Exercice',q:'Au repos, 70 battements par minute × 70 mL : combien de litres par minute ?',
   ans:4.9,tol:0.01,unit:'L/min',ph:'en L/min',h:'70 × 70 = 4 900 mL, et 1 000 mL = 1 L.'},
  {t:'qcm',title:'Je fais seul',q:'Au repos, en une journée (1 440 minutes), le cœur fait circuler environ :',
   o:['7 000 L','70 L','700 L'],a:0,h:'4,9 L × 1 440 ≈ 7 056 L : un camion-citerne.'}],
 reveal:'Au repos : 70 × 70 = 4 900 mL, soit 4,9 L par minute. Pendant le match : 140 × 70 = 9 800 mL, soit 9,8 L par minute : deux fois plus, pour apporter plus de dioxygène aux muscles.',
 revealAr:'في الراحة: 70 × 70 = 4 900 mL، أي 4,9 L في الدقيقة. وأثناء المباراة: 140 × 70 = 9 800 mL، أي 9,8 L في الدقيقة: الضعف، لإيصال ثنائي أكسجين أكثر إلى العضلات.',
 cliff:'Après le match, Yassine a perdu 2 L de sueur. Le soir, il urine peu, et son urine est foncée. Pourtant ses reins filtrent 180 L de plasma par jour. Où passe toute cette eau ?',
 cliffAr:'بعد المباراة فقد ياسين 2 L من العرق. في المساء يتبول قليلا، وبوله غامق. ومع ذلك تصفي كليتاه 180 L من البلازما في اليوم. أين يذهب كل هذا الماء؟'},
{bet:{"q": "Sur 180 L filtrés, les reins rejettent en urine :", "qAr": "من 180 L مصفاة، تطرح الكليتان في البول:", "o": [["presque tout", "تقريبا كل شيء"], ["environ 1 %", "حوالي 1 %"]], "cap": "Ils réabsorbent 178,5 L ; après la sueur, encore plus.", "capAr": "تعيدان امتصاص 178,5 L؛ وبعد العرق أكثر."},id:'svt-3ac-excretion',title:'L’excrétion urinaire',ar:'الإطراح البولي',ill:'rein',
 key:{q:'Au repos, 70 battements par minute de 70 mL font :',o:['4,9 L par minute','49 L par minute','0,49 L par minute'],a:0,h:'70 × 70 = 4 900 mL.'},
 hook:'Chaque jour, les deux reins de Yassine filtrent environ 180 L de plasma, mais il n’urine qu’environ 1,5 L. Et après le match, où il a perdu 2 L de sueur, son urine est encore plus rare et plus foncée. Où passe le reste de l’eau filtrée ?',
 hookAr:'كل يوم تصفي كليتا ياسين تقريبا 180 L من البلازما، لكنه لا يتبول إلا تقريبا 1,5 L. وبعد المباراة، وقد فقد 2 L من العرق، يصير بوله أقل وأغمق. أين يذهب باقي الماء المصفى؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le rein filtre le sang, puis en reprend presque toute l’eau et tout le glucose.',v:true,h:'Filtration, puis réabsorption.'},
   {s:'L’urine contient de l’urée.',v:true,h:'C’est un déchet que le rein élimine.'},
   {s:'Quand on boit beaucoup, l’urine devient plus foncée.',v:false,h:'Elle devient plus abondante et plus claire.'}]},
  {t:'num',title:'Exercice',q:'Sur 180 L filtrés, 1,5 L deviennent de l’urine. Combien de litres le rein a-t-il réabsorbés ?',
   ans:178.5,tol:0.01,unit:'L',ph:'en L',h:'180 − 1,5.'},
  {t:'qcm',title:'Je fais seul',q:'La part de l’eau filtrée que le rein réabsorbe est d’environ :',
   o:['99 %','50 %','1 %'],a:0,h:'178,5 ÷ 180 ≈ 0,99.'}],
 reveal:'Les reins réabsorbent 178,5 L sur 180, environ 99 % de l’eau filtrée. Après le match, le corps a perdu de l’eau par la sueur : les reins en reprennent encore plus. L’urine est rare et foncée, car l’urée y est plus concentrée.',
 revealAr:'تعيد الكليتان امتصاص 178,5 L من 180، أي تقريبا 99 % من الماء المصفى. وبعد المباراة فقد الجسم ماء بالعرق: فتسترجع الكليتان قدرا أكبر. لذلك يكون البول قليلا وغامقا، لأن البولة فيه أكثر تركيزا.',
 cliff:'Pendant le match, Yassine s’écorche le genou sur le terrain. Le lendemain, la plaie est rouge, chaude et gonflée. Que se passe-t-il sous la peau ?',
 cliffAr:'أثناء المباراة جُرحت ركبة ياسين على أرض الملعب. في الغد صار الجرح أحمر وساخنا ومنتفخا. ماذا يحدث تحت الجلد؟'},
{id:'svt-3ac-immunite',chest:true,title:'Chapitre suivant : l’immunité',ar:'الفصل الموالي: المناعة',ill:'genou',
 key:{q:'Sur 180 L de plasma filtrés par jour, le rein réabsorbe environ :',o:['178,5 L','1,5 L','180 L'],a:0,h:'180 − 1,5.'},
 hook:'Pendant le match, Yassine s’écorche le genou sur le terrain plein de poussière. Le lendemain, la plaie est rouge, chaude et gonflée, mais elle ne s’infecte pas. Qui, dans son corps, a combattu les microbes entrés par la plaie ?',
 hookAr:'أثناء المباراة جُرحت ركبة ياسين على أرض ملعب مليئة بالغبار. في الغد صار الجرح أحمر وساخنا ومنتفخا، لكنه لم يتعفن. من في جسمه قاوم الميكروبات التي دخلت من الجرح؟'}
  ],
  audio: ['audio/m3sv-bab1.mp3','audio/m3sv-bab2.mp3','audio/m3sv-bab3.mp3','audio/m3sv-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Les échanges gazeux se font au niveau des alvéoles pulmonaires.": "تتم التبادلات الغازية على مستوى الأسناخ الرئوية.",
"La paroi des alvéoles touche les capillaires sanguins.": "جدار الأسناخ يلامس الشعيرات الدموية.",
"La paroi des alvéoles est épaisse.": "جدار الأسناخ سميك.",
"Elle est très fine : les gaz la traversent facilement.": "إنه رقيق جدا: الغازات تعبره بسهولة.",
"Le sang qui sort des poumons contient encore du CO₂.": "الدم الخارج من الرئتين ما زال يحتوي على CO₂.",
"48 mL pour 100 mL : il n’en perd qu’une petite partie.": "48 mL لكل 100 mL: لا يفقد منه إلا جزءا صغيرا.",
"Combien de mL de dioxygène 100 mL de sang gagnent-ils en traversant les poumons ?": "كم mL من ثنائي الأكسجين يكسب 100 mL من الدم عند عبوره الرئتين؟",
"Où le sang se charge-t-il en dioxygène ?": "أين يتشبع الدم بثنائي الأكسجين؟",
"La trachée conduit l’air ; le cœur pousse le sang.": "القصبة الهوائية توصل الهواء؛ والقلب يدفع الدم.",
"dans les alvéoles pulmonaires": "في الأسناخ الرئوية",
"dans la trachée": "في القصبة الهوائية",
"dans le cœur": "في القلب",
"En traversant les poumons, 100 mL de sang gagnent :": "عند عبور الرئتين يكسب 100 mL من الدم:",
"5 mL de dioxygène": "5 mL من ثنائي الأكسجين",
"20 mL de dioxygène": "20 mL من ثنائي الأكسجين",
"4 mL de dioxygène": "4 mL من ثنائي الأكسجين",
"Le débit du cœur est la fréquence multipliée par le volume envoyé à chaque battement.": "صبيب القلب هو التردد مضروبا في الحجم المدفوع في كل نبضة.",
"Débit = fréquence × volume éjecté.": "الصبيب = التردد × الحجم المدفوع.",
"Une artère ramène le sang vers le cœur.": "الشريان يُرجع الدم إلى القلب.",
"Une artère part du cœur ; une veine y revient.": "الشريان ينطلق من القلب؛ والوريد يعود إليه.",
"Le cœur droit envoie le sang vers les poumons.": "القلب الأيمن يرسل الدم نحو الرئتين.",
"C’est la petite circulation ; le cœur gauche l’envoie aux organes.": "إنها الدورة الصغرى؛ والقلب الأيسر يرسله إلى الأعضاء.",
"Au repos, 70 battements par minute × 70 mL : combien de litres par minute ?": "في الراحة، 70 نبضة في الدقيقة × 70 mL: كم لترا في الدقيقة؟",
"70 × 70 = 4 900 mL, et 1 000 mL = 1 L.": "70 × 70 = 4 900 mL، و 1 000 mL = 1 L.",
"Au repos, en une journée (1 440 minutes), le cœur fait circuler environ :": "في الراحة، خلال يوم واحد (1 440 دقيقة)، يضخ القلب حوالي:",
"4,9 L × 1 440 ≈ 7 056 L : un camion-citerne.": "4,9 L × 1 440 ≈ 7 056 L: شاحنة صهريج.",
"Au repos, 70 battements par minute de 70 mL font :": "في الراحة، 70 نبضة في الدقيقة من 70 mL تعطي:",
"4,9 L par minute": "4,9 L في الدقيقة",
"49 L par minute": "49 L في الدقيقة",
"0,49 L par minute": "0,49 L في الدقيقة",
"Le rein filtre le sang, puis en reprend presque toute l’eau et tout le glucose.": "الكلية تصفّي الدم، ثم تسترجع منه تقريبا كل الماء وكل الغلوكوز.",
"Filtration, puis réabsorption.": "تصفية، ثم إعادة امتصاص.",
"L’urine contient de l’urée.": "البول يحتوي على البولة.",
"C’est un déchet que le rein élimine.": "إنها فضلة تطرحها الكلية.",
"Quand on boit beaucoup, l’urine devient plus foncée.": "عندما نشرب كثيرا يصبح البول أغمق.",
"Elle devient plus abondante et plus claire.": "يصبح أوفر وأفتح.",
"Sur 180 L filtrés, 1,5 L deviennent de l’urine. Combien de litres le rein a-t-il réabsorbés ?": "من 180 L مصفاة، 1,5 L تصبح بولا. كم لترا أعادت الكلية امتصاصها؟",
"La part de l’eau filtrée que le rein réabsorbe est d’environ :": "نسبة الماء المصفى التي تعيد الكلية امتصاصها حوالي:",
"Sur 180 L de plasma filtrés par jour, le rein réabsorbe environ :": "من 180 L من البلازما المصفاة يوميا، تعيد الكلية امتصاص حوالي:"
});
