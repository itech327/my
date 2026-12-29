/* Carte de chapitre « الباب الموالي » · SVT 2AC · Le Maroc bouge (plaques en 3D, séismes, chaînes de montagnes, puis plis et failles).
   Toutes les portes et le coffre : leçons Pro (créée le 14 décembre). Complète la carte svt-2ac-geologie avec la leçon 3D sans porte.
   Fil rouge : le Maroc entre l’Atlantique qui s’ouvre et l’Europe qui se rapproche : la dorsale, un séisme enregistré à Fès, le Rif, les plis.
   Valeurs vérifiées par test/verif-svt-2ac-maroc.mjs (formules des leçons Pro : d ≈ 8,4 × Δt ; 1 cm/an = 10 km/Ma). Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'svt-2ac-maroc',
  storageKey: 'bab_mowali_svt2ac_maroc_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'SVT · 2AC · Le Maroc bouge',
  kickerAr: 'علوم الحياة والأرض · الثانية إعدادي · المغرب يتحرك',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Les plis et les failles',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [76, 48, 22], stuck: [1, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 dorsale:'<svg class="illu" '+W+'>'+
  '<rect x="10" y="70" width="140" height="22" fill="#9b92dc" fill-opacity=".55"/><rect x="170" y="70" width="140" height="22" fill="#9b92dc" fill-opacity=".55"/>'+
  '<rect x="150" y="70" width="20" height="22" fill="#f27b60" fill-opacity=".8"/>'+
  '<path class="a-flow" d="M160 130 v-36" stroke="#f27b60" stroke-width="2"/><path d="M154 102 l6 -8 l6 8" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  '<path d="M132 60 h-40 M98 54 l-6 6 l6 6 M188 60 h40 M222 54 l6 6 l-6 6" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+
  T(60,52,'Amérique','#aaa3bf',11,1)+T(262,52,'Afrique · Maroc','#aaa3bf',11,1)+T(160,148,'dorsale','#f27b60',11,1)+T(160,28,'2 cm par an','#ffcf5c',13,1)+'<g class="scn-rev">'+T(244,114,'1 Ma : 20 km','#ffcf5c',12,1)+'</g>'+'</svg>',
 sismo:'<svg class="illu" '+W+'>'+
  '<line x1="20" y1="80" x2="300" y2="80" stroke="#aaa3bf" stroke-opacity=".4"/>'+
  '<polyline class="a-pulse" points="20,80 60,80 64,70 68,90 72,74 76,86 80,80 150,80 154,52 158,108 162,56 166,104 170,64 174,96 178,80 300,80" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+
  T(66,60,'P','#ffcf5c',13,1)+T(162,40,'S','#f27b60',13,1)+
  '<path d="M66 124 H162 M70 120 l-4 4 l4 4 M158 120 l4 4 l-4 4" fill="none" stroke="#f2eff9" stroke-width="1.5"/>'+T(114,144,'Δt = 15 s','#f2eff9',12,1)+T(250,40,'station de Fès','#aaa3bf',11)+'<g class="scn-rev">'+T(250,120,'d ≈ 8,4 × 15 = 126 km','#ffcf5c',11,1)+'</g>'+'</svg>',
 rif:'<svg class="illu" '+W+'>'+
  '<path d="M20 110 L100 110 L130 60 L150 80 L170 40 L195 75 L215 58 L240 110 L300 110" fill="#6ccdb6" fill-opacity=".35" stroke="#6ccdb6" stroke-width="2"/>'+
  '<path class="a-pulse" d="M40 130 h40 M74 124 l6 6 l-6 6 M280 130 h-40 M246 124 l-6 6 l6 6" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+
  T(60,150,'Afrique','#aaa3bf',11,1)+T(262,150,'Europe','#aaa3bf',11,1)+T(165,28,'Rif','#6ccdb6',13,1)+T(160,150,'0,5 cm par an','#ffcf5c',11,1)+'<g class="scn-rev">'+T(62,88,'− 100 km','#ffcf5c',12,1)+T(62,104,'croûte épaissie','#ffcf5c',10,1)+'</g>'+'</svg>',
 plis:'<svg class="illu" '+W+'>'+
  [0,1,2].map(function(i){var y=60+i*18;return '<path d="M20 '+y+' q25 -30 50 0 t50 0 t50 0" fill="none" stroke="'+['#e371cb','#ffcf5c','#9b92dc'][i]+'" stroke-width="7"/>'}).join('')+
  '<line x1="200" y1="40" x2="230" y2="130" stroke="#f27b60" stroke-width="2"/>'+
  [0,1,2].map(function(i){return '<line x1="'+(178)+'" y1="'+(52+i*16)+'" x2="'+(210)+'" y2="'+(52+i*16)+'" stroke="'+['#e371cb','#ffcf5c','#9b92dc'][i]+'" stroke-width="6"/><line x1="'+(222)+'" y1="'+(70+i*16)+'" x2="'+(296)+'" y2="'+(70+i*16)+'" stroke="'+['#e371cb','#ffcf5c','#9b92dc'][i]+'" stroke-width="6"/>'}).join('')+
  T(95,140,'plis','#f2eff9',12,1)+T(250,140,'faille','#f27b60',12,1)+T(160,22,'250 km → 150 km','#aaa3bf',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "En un million d’années, l’Atlantique s’élargit :", "qAr": "في مليون سنة يتسع الأطلسي بـ:", "o": [["2 m", "2 m"], ["20 km", "20 km"], ["2 000 km", "2 000 km"]], "cap": "2 cm × 1 000 000 = 20 km ; la nouvelle croûte naît à la dorsale.", "capAr": "2 cm × 1 000 000 = 20 km؛ والقشرة الجديدة تولد عند الظهرة."},id:'svt-2ac-tectonique-3d',title:'La tectonique des plaques',ar:'تكتونية الصفائح',ill:'dorsale',
 hook:'L’océan Atlantique, entre le Maroc et l’Amérique, s’élargit d’environ 2 cm par an. Personne ne le sent. De combien de kilomètres s’élargit-il en un million d’années ? Et d’où vient le nouveau fond de l’océan ?',
 hookAr:'يتسع المحيط الأطلسي، بين المغرب وأمريكا، بحوالي 2 cm في السنة. لا أحد يشعر بذلك. بكم كيلومترا يتسع في مليون سنة؟ ومن أين يأتي القاع الجديد للمحيط؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'La lithosphère est découpée en plaques.',v:true,h:'Elles bougent les unes par rapport aux autres.'},
   {s:'Les plaques avancent de quelques mètres par an.',v:false,h:'Quelques centimètres par an : comme un ongle qui pousse.'},
   {s:'Les plaques glissent sur l’asthénosphère.',v:true,h:'Une couche plus ductile, sous la lithosphère.'}]},
  {t:'num',title:'Exercice',q:'2 cm par an pendant 1 000 000 d’années : combien de kilomètres ?',
   ans:20,tol:0.01,unit:'km',ph:'en km',h:'2 000 000 cm = 20 000 m = 20 km.'},
  {t:'qcm',title:'Je fais seul',q:'La nouvelle croûte océanique se forme :',
   o:['à la dorsale, au milieu de l’océan','au bord des continents','au sommet des montagnes'],a:0,h:'Là où les deux plaques s’écartent.'}],
 reveal:'2 cm × 1 000 000 = 2 000 000 cm, soit 20 km en un million d’années. Au milieu de l’Atlantique, à la dorsale, les deux plaques s’écartent et du magma monte : il forme une nouvelle croûte océanique.',
 revealAr:'2 cm × 1 000 000 = 2 000 000 cm، أي 20 km في مليون سنة. في وسط الأطلسي، عند الظهرة، تتباعد الصفيحتان ويصعد الصهير: فيكوّن قشرة محيطية جديدة.',
 cliff:'Au nord du Maroc, la plaque africaine frotte contre la plaque eurasienne. Une station de Fès enregistre un séisme : les ondes S arrivent 15 s après les ondes P. À quelle distance est l’épicentre ?',
 cliffAr:'في شمال المغرب تحتك الصفيحة الإفريقية بالصفيحة الأوراسية. محطة في فاس تسجل زلزالا: الموجات S تصل بعد 15 s من الموجات P. على أي بعد يوجد المركز السطحي؟'},
{bet:{"q": "Une seule station suffit-elle pour placer l’épicentre ?", "qAr": "هل تكفي محطة واحدة لتحديد المركز السطحي؟", "o": [["oui", "نعم"], ["non, il en faut trois", "لا، يلزم ثلاث"]], "cap": "Une station donne une distance, un cercle ; trois cercles se croisent en un point.", "capAr": "المحطة تعطي مسافة، أي دائرة؛ وثلاث دوائر تتقاطع في نقطة."},id:'svt-2ac-seismes',title:'Les séismes',ar:'الزلازل',ill:'sismo',
 key:{q:'2 cm par an pendant un million d’années, cela fait :',o:['20 km','2 km','200 km'],a:0,h:'2 000 000 cm.'},
 hook:'Une station sismique à Fès enregistre un séisme. Les ondes P arrivent d’abord, puis les ondes S, 15 s plus tard. À quelle distance de Fès se trouve l’épicentre ? Et une seule station suffit-elle pour savoir où il est ?',
 hookAr:'محطة لرصد الزلازل في فاس تسجل زلزالا. تصل الموجات P أولا، ثم الموجات S بعد 15 s. على أي بعد من فاس يوجد المركز السطحي؟ وهل تكفي محطة واحدة لمعرفة مكانه؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Les ondes P sont plus rapides que les ondes S.',v:true,h:'Environ 6 km/s contre 3,5 km/s.'},
   {s:'Plus la station est loin, plus l’écart Δt entre S et P est grand.',v:true,h:'d ≈ 8,4 × Δt.'},
   {s:'Une seule station suffit pour placer l’épicentre sur la carte.',v:false,h:'Elle donne une distance, donc un cercle ; il en faut trois.'}]},
  {t:'num',title:'Exercice',q:'Avec Δt = 10 s, à quelle distance est l’épicentre (d ≈ 8,4 × Δt) ?',
   ans:84,tol:0.01,unit:'km',ph:'en km',h:'8,4 × 10.'},
  {t:'qcm',title:'Je fais seul',q:'Une station est à 120 km de l’épicentre. Les ondes P (6 km/s) y arrivent au bout de :',
   o:['20 s','720 s','34 s'],a:0,h:'t = d ÷ v = 120 ÷ 6.'}],
 reveal:'d ≈ 8,4 × 15 = 126 km : l’épicentre est à environ 126 km de Fès. Mais une seule station donne seulement une distance, un cercle autour d’elle. Avec trois stations, les trois cercles se croisent en un point : l’épicentre.',
 revealAr:'d ≈ 8,4 × 15 = 126 km: المركز السطحي على بعد حوالي 126 km من فاس. لكن محطة واحدة تعطي مسافة فقط، أي دائرة حولها. وبثلاث محطات تتقاطع الدوائر الثلاث في نقطة: المركز السطحي.',
 cliff:'L’Afrique se rapproche de l’Europe d’environ 0,5 cm par an. Depuis 20 millions d’années, de combien de kilomètres la zone du Rif s’est-elle raccourcie ?',
 cliffAr:'تقترب إفريقيا من أوروبا بحوالي 0,5 cm في السنة. منذ 20 مليون سنة، بكم كيلومترا قصرت منطقة الريف؟'},
{bet:{"q": "La roche « perdue » par le raccourcissement :", "qAr": "الصخور «الضائعة» بالتقصير:", "o": [["a disparu", "اختفت"], ["a épaissi la croûte", "سمّكت القشرة"]], "cap": "10 × 0,5 × 20 = 100 km : la croûte monte et s’enfonce en racine.", "capAr": "10 × 0,5 × 20 = 100 km: القشرة ترتفع وتغوص جذرا."},id:'svt-2ac-chaines-montagnes',title:'Les chaînes de montagnes',ar:'السلاسل الجبلية',ill:'rif',
 key:{q:'Avec Δt = 15 s, l’épicentre est à environ :',o:['126 km','15 km','1 260 km'],a:0,h:'8,4 × 15.'},
 hook:'L’Afrique se rapproche de l’Europe d’environ 0,5 cm par an. Depuis 20 millions d’années, cette poussée lente a construit la chaîne du Rif. De combien de kilomètres la zone s’est-elle raccourcie ? Et où est passée la roche ?',
 hookAr:'تقترب إفريقيا من أوروبا بحوالي 0,5 cm في السنة. ومنذ 20 مليون سنة بنى هذا الدفع البطيء سلسلة الريف. بكم كيلومترا قصرت المنطقة؟ وأين ذهبت الصخور؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Une chaîne de collision se forme là où deux plaques se rapprochent.',v:true,h:'La compression raccourcit la zone.'},
   {s:'Quand la zone se raccourcit, la croûte s’amincit.',v:false,h:'Elle s’épaissit, et forme une racine sous la chaîne.'},
   {s:'1 cm par an équivaut à 10 km par million d’années.',v:true,h:'1 cm × 1 000 000 = 10 km.'}]},
  {t:'num',title:'Exercice',q:'Deux plaques se rapprochent de 2 cm/an pendant 10 millions d’années. Quel est le raccourcissement, en km ?',
   ans:200,tol:0.01,unit:'km',ph:'en km',h:'10 × vitesse (cm/an) × durée (Ma) = 10 × 2 × 10.'},
  {t:'qcm',title:'Je fais seul',q:'Sous une chaîne de montagnes, la croûte est :',
   o:['plus épaisse','plus mince','de même épaisseur'],a:0,h:'La roche comprimée s’empile vers le haut et vers le bas.'}],
 reveal:'Raccourcissement = 10 × 0,5 × 20 = 100 km. La roche n’a pas disparu : comprimée, la croûte s’est épaissie. Elle monte en montagnes et s’enfonce en racine sous la chaîne.',
 revealAr:'التقصير = 10 × 0,5 × 20 = 100 km. الصخور لم تختف: بفعل الانضغاط تسمكت القشرة، فارتفعت جبالا وغاصت جذرا تحت السلسلة.',
 cliff:'Dans le Rif, certaines couches de roche sont pliées comme une nappe poussée, d’autres sont cassées et décalées. Comment une roche dure peut-elle se plier sans casser ?',
 cliffAr:'في الريف بعض الطبقات الصخرية مطوية كمفرش مدفوع، وبعضها مكسور ومزاح. كيف يمكن لصخر صلب أن ينطوي دون أن ينكسر؟'},
{id:'svt-2ac-deformations',chest:true,title:'Chapitre suivant : les plis et les failles',ar:'الفصل الموالي: الطيات والصدوع',ill:'plis',
 key:{q:'0,5 cm par an pendant 20 millions d’années raccourcit la zone de :',o:['100 km','10 km','1 000 km'],a:0,h:'10 × 0,5 × 20.'},
 hook:'Dans le Rif, une zone de 250 km de large a été comprimée jusqu’à 150 km. Certaines couches de roche y dessinent des vagues, d’autres sont cassées et décalées. Comment une roche dure peut-elle se plier, et quand casse-t-elle ?',
 hookAr:'في الريف ضُغطت منطقة عرضها 250 km حتى صارت 150 km. بعض الطبقات الصخرية فيها ترسم أمواجا، وبعضها مكسور ومزاح. كيف ينطوي صخر صلب، ومتى ينكسر؟'}
  ],
  audio: ['audio/ma2ac-bab1.mp3','audio/ma2ac-bab2.mp3','audio/ma2ac-bab3.mp3','audio/ma2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La lithosphère est découpée en plaques.": "الغلاف الصخري مقسم إلى صفائح.",
"Elles bougent les unes par rapport aux autres.": "تتحرك بعضها بالنسبة لبعض.",
"Les plaques avancent de quelques mètres par an.": "الصفائح تتقدم ببضعة أمتار في السنة.",
"Quelques centimètres par an : comme un ongle qui pousse.": "بضعة سنتيمترات في السنة: مثل ظفر ينمو.",
"Les plaques glissent sur l’asthénosphère.": "الصفائح تنزلق فوق الأستينوسفير.",
"Une couche plus ductile, sous la lithosphère.": "طبقة أكثر لدونة، تحت الغلاف الصخري.",
"2 cm par an pendant 1 000 000 d’années : combien de kilomètres ?": "2 cm في السنة خلال 1 000 000 سنة: كم كيلومترا؟",
"La nouvelle croûte océanique se forme :": "تتكون القشرة المحيطية الجديدة:",
"Là où les deux plaques s’écartent.": "حيث تتباعد الصفيحتان.",
"à la dorsale, au milieu de l’océan": "عند الظهرة، في وسط المحيط",
"au bord des continents": "عند حافة القارات",
"au sommet des montagnes": "في قمة الجبال",
"2 cm par an pendant un million d’années, cela fait :": "2 cm في السنة خلال مليون سنة، هذا يعطي:",
"Les ondes P sont plus rapides que les ondes S.": "الموجات P أسرع من الموجات S.",
"Environ 6 km/s contre 3,5 km/s.": "حوالي 6 km/s مقابل 3,5 km/s.",
"Plus la station est loin, plus l’écart Δt entre S et P est grand.": "كلما كانت المحطة أبعد كان الفارق Δt بين S و P أكبر.",
"Une seule station suffit pour placer l’épicentre sur la carte.": "محطة واحدة تكفي لتحديد المركز السطحي على الخريطة.",
"Elle donne une distance, donc un cercle ; il en faut trois.": "تعطي مسافة، أي دائرة؛ تلزم ثلاث محطات.",
"Avec Δt = 10 s, à quelle distance est l’épicentre (d ≈ 8,4 × Δt) ?": "مع Δt = 10 s، على أي مسافة يوجد المركز السطحي (d ≈ 8,4 × Δt)؟",
"Une station est à 120 km de l’épicentre. Les ondes P (6 km/s) y arrivent au bout de :": "محطة على بعد 120 km من المركز السطحي. الموجات P (6 km/s) تصلها بعد:",
"Avec Δt = 15 s, l’épicentre est à environ :": "مع Δt = 15 s، المركز السطحي على بعد حوالي:",
"Une chaîne de collision se forme là où deux plaques se rapprochent.": "سلسلة الاصطدام تتكون حيث تتقارب صفيحتان.",
"La compression raccourcit la zone.": "الانضغاط يقلّص المنطقة.",
"Quand la zone se raccourcit, la croûte s’amincit.": "عندما تتقلص المنطقة تترقق القشرة.",
"Elle s’épaissit, et forme une racine sous la chaîne.": "تزداد سمكا، وتكوّن جذرا تحت السلسلة.",
"1 cm par an équivaut à 10 km par million d’années.": "1 cm في السنة يعادل 10 km في مليون سنة.",
"Deux plaques se rapprochent de 2 cm/an pendant 10 millions d’années. Quel est le raccourcissement, en km ?": "صفيحتان تتقاربان بـ 2 cm/سنة خلال 10 ملايين سنة. ما مقدار التقلص بالكيلومتر؟",
"10 × vitesse (cm/an) × durée (Ma) = 10 × 2 × 10.": "10 × السرعة (cm/سنة) × المدة (مليون سنة) = 10 × 2 × 10.",
"Sous une chaîne de montagnes, la croûte est :": "تحت سلسلة جبلية تكون القشرة:",
"La roche comprimée s’empile vers le haut et vers le bas.": "الصخر المضغوط يتراكم نحو الأعلى ونحو الأسفل.",
"plus épaisse": "أكثر سمكا",
"plus mince": "أرق",
"de même épaisseur": "بنفس السمك",
"0,5 cm par an pendant 20 millions d’années raccourcit la zone de :": "0,5 cm في السنة خلال 20 مليون سنة يقلص المنطقة بـ:"
});
