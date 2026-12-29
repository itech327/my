/* Carte de chapitre « الباب الموالي » · PC 1AC · La matière (changements d’état, masse volumique, mélanges, puis l’électricité).
   Les trois portes et le coffre : leçons Pro (créée le 13 décembre ; porte 3, les mélanges, depuis le 14 décembre), sans « url ».
   Différente du prototype pc-1ac-matiere.js (index.html), qui reste hors de Pro.
   Fil rouge : la cuisine de la maison : l’eau qui bout, la bouteille oubliée au congélateur, la vinaigrette, puis la guirlande du balcon.
   Valeurs vérifiées par test/verif-pc-1ac-etats.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-1ac-etats',
  storageKey: 'bab_mowali_pc1ac_etats_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 1AC · La matière',
  kickerAr: 'الفيزياء والكيمياء · الأولى إعدادي · المادة',
  levelLabel: 'Les 1APIC ensemble', levelLabelAr: 'تلاميذ الأولى إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Lampes en série et en dérivation',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: { donePct: [81, 55, 27], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 marmite:'<svg class="illu" '+W+'><rect x="0" y="140" width="320" height="20" fill="#1e1a2b"/>'+
  '<path d="M70 70 h120 v54 a12 12 0 0 1 -12 12 h-96 a12 12 0 0 1 -12 -12 z" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/>'+
  '<rect x="72" y="84" width="116" height="40" fill="#6ccdb6" fill-opacity=".35"/>'+
  [90,120,150,170].map(function(x,i){return '<circle class="a-rise'+(i%3?' d'+(i%3):'')+'" cx="'+x+'" cy="'+(96+(i%2)*14)+'" r="4" fill="none" stroke="#f2eff9"/>'}).join('')+
  [100,130,160].map(function(x){return '<path d="M'+x+' 64 q-8 -12 0 -24 q8 -12 0 -24" fill="none" stroke="#aaa3bf" stroke-opacity=".6"/>'}).join('')+
  [96,130,164].map(function(x){return '<path class="a-pulse" d="M'+x+' 152 q-6 -8 0 -14 q6 6 0 14" fill="#f27b60"/>'}).join('')+
  '<line x1="230" y1="30" x2="230" y2="120" stroke="#f2eff9" stroke-width="6" stroke-linecap="round"/><circle cx="230" cy="124" r="8" fill="#f27b60"/>'+
  T(270,60,'100 °C','#ffcf5c',16,1)+T(270,84,'feu à fond :','#aaa3bf',11)+'<g class="scn-pre">'+T(270,100,'plus chaud ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(278,100,'toujours','#ffcf5c',11,1)+T(278,114,'100 °C','#ffcf5c',11,1)+'</g>'+'</svg>',
 bouteille:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="16" width="120" height="128" rx="8" fill="#2f2942" stroke="#9b92dc" stroke-width="2"/>'+T(100,34,'congélateur','#9b92dc',11,1)+
  '<path d="M84 56 h32 v8 l8 10 v58 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 v-58 l8 -10 z" fill="#6ccdb6" fill-opacity=".45" stroke="#f2eff9" stroke-width="1.5"/>'+
  '<path d="M106 80 l-8 16 l10 6 l-6 18" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(240,56,'1 L d’eau = 1 000 g','#f2eff9',12,1)+T(240,82,'devient 1 090 cm³','#6ccdb6',12,1)+T(240,108,'de glace','#6ccdb6',12,1)+'<g class="scn-pre a-pulse">'+T(240,138,'la bouteille éclate !','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(240,138,'masse : toujours 1 000 g','#ffcf5c',11,1)+'</g>'+'</svg>',
 vinaigrette:'<svg class="illu" '+W+'>'+
  '<path d="M110 20 h40 v14 l16 16 v88 a8 8 0 0 1 -8 8 h-56 a8 8 0 0 1 -8 -8 v-88 l16 -16 z" fill="none" stroke="#f2eff9" stroke-width="2"/>'+
  '<rect x="96" y="62" width="68" height="34" fill="#ffcf5c" fill-opacity=".55"/><rect x="96" y="96" width="68" height="46" fill="#6ccdb6" fill-opacity=".45"/>'+
  T(224,76,'huile','#ffcf5c',12,1)+T(224,120,'eau + vinaigre','#6ccdb6',12,1)+
  T(50,60,'on secoue…','#aaa3bf',11)+T(50,80,'puis','#aaa3bf',11)+'<g class="scn-pre">'+T(50,100,'ça se sépare','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(50,100,'hétérogène','#ffcf5c',11,1)+'</g>'+'</svg>',
 guirlande:'<svg class="illu" '+W+'>'+
  '<path d="M20 40 q70 40 140 0 q70 40 140 0" fill="none" stroke="#aaa3bf" stroke-width="2"/>'+
  [50,90,130,190,230,270].map(function(x,i){var y=40+(i%3===1?18:10);return '<circle cx="'+x+'" cy="'+(y+8)+'" r="7" fill="'+(i===2?'#2f2942':'#2f2942')+'" stroke="#aaa3bf"/>'}).join('')+
  T(160,96,'une lampe grille : toute la guirlande s’éteint','#f27b60',12,1)+
  '<circle cx="110" cy="128" r="9" fill="#ffcf5c"/><circle cx="210" cy="128" r="9" fill="#2f2942" stroke="#aaa3bf"/>'+T(160,150,'au salon : l’autre lampe reste allumée','#6ccdb6',11,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Avec le feu à fond, l’eau qui bout devient :", "qAr": "بالنار القوية، الماء الذي يغلي يصير:", "o": [["plus chaude que 100 °C", "أسخن من 100 °C"], ["toujours à 100 °C", "دائما عند 100 °C"]], "cap": "Palier d’ébullition : le feu fort vaporise seulement plus vite.", "capAr": "مرحلة ثبات الغليان: النار القوية تبخر أسرع فقط."},id:'pc-1ac-changements-etat',title:'Les changements d’état',ar:'تحولات الحالة الفيزيائية',ill:'marmite',
 hook:'L’eau des pâtes bout déjà. Pour aller plus vite, maman met le feu à fond. Le thermomètre de cuisine affiche toujours 100 °C. L’eau est-elle devenue plus chaude ? Les pâtes cuiront-elles plus vite ?',
 hookAr:'ماء المعكرونة يغلي. لتسريع الطبخ، تضع الأم النار على أقصاها. محرار المطبخ ما زال يشير إلى 100 °C. هل صار الماء أسخن؟ هل ستنضج المعكرونة أسرع؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'La glace pure fond à 0 °C.',v:true,h:'Fusion et solidification de l’eau pure : 0 °C.'},
   {s:'Pendant l’ébullition de l’eau pure, la température continue de monter.',v:false,h:'Elle reste à 100 °C tant que l’eau bout : c’est un palier.'},
   {s:'La solidification est le passage de l’état liquide à l’état solide.',v:true,h:'Comme l’eau qui devient glace au congélateur.'}]},
  {t:'num',title:'Exercice',q:'Sous la pression atmosphérique normale, à quelle température (en °C) l’eau pure bout-elle ?',
   ans:100,tol:0.01,unit:'°C',ph:'en °C',h:'C’est la température du palier d’ébullition.'},
  {t:'qcm',title:'Je fais seul',q:'Le passage de l’état liquide à l’état gazeux s’appelle :',
   o:['la vaporisation','la fusion','la condensation'],a:0,h:'La fusion va du solide au liquide ; la condensation du gaz au liquide.'}],
 reveal:'Non. Tant que l’eau bout, sa température reste à 100 °C : c’est le palier d’ébullition. Le feu fort fait seulement bouillir l’eau plus vite et la vaporise plus vite. Les pâtes cuisent à la même température.',
 revealAr:'لا. ما دام الماء يغلي تبقى درجة حرارته 100 °C: إنه درج الغليان. النار القوية تجعل الماء يتبخر أسرع فقط. المعكرونة تنضج في درجة الحرارة نفسها.',
 cliff:'Samir oublie une bouteille pleine d’eau au congélateur. Le lendemain, elle a éclaté. Pourtant, personne n’a ajouté d’eau. Que s’est-il passé ?',
 cliffAr:'نسي سمير قنينة مملوءة بالماء في المجمد. في الغد، وجدها منفجرة. ومع ذلك لم يُضف أحد ماء. ماذا حدث؟'},
{bet:{"q": "En gelant, la masse de l’eau :", "qAr": "حين يتجمد الماء، كتلته:", "o": [["augmente", "تزداد"], ["ne change pas", "لا تتغير"], ["diminue", "تنقص"]], "cap": "1 000 g d’eau donnent 1 000 g de glace ; c’est le volume qui augmente.", "capAr": "1 000 g من الماء تعطي 1 000 g من الجليد؛ الحجم هو الذي يزيد."},id:'pc-1ac-masse-volumique',title:'La masse volumique',ar:'الكتلة الحجمية',ill:'bouteille',
 key:{q:'Pendant que l’eau pure bout, sa température :',o:['reste à 100 °C','monte sans arrêt','descend'],a:0,h:'C’est le palier d’ébullition.'},
 hook:'Samir oublie au congélateur une bouteille pleine de 1 L d’eau, soit 1 000 g. Le lendemain, elle a éclaté : la glace occupe 1 090 cm³. La masse a-t-elle changé ? Et pourquoi les glaçons flottent-ils dans le verre ?',
 hookAr:'نسي سمير في المجمد قنينة مملوءة بلتر واحد من الماء، أي 1 000 g. في الغد وجدها منفجرة: الجليد يشغل 1 090 cm³. هل تغيرت الكتلة؟ ولماذا تطفو مكعبات الجليد في الكأس؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'La masse volumique est la masse divisée par le volume : ρ = m ÷ V.',v:true,h:'Avec m en g et V en cm³, ρ est en g/cm³.'},
   {s:'1 L = 100 cm³.',v:false,h:'1 L = 1 000 cm³, et 1 mL = 1 cm³.'},
   {s:'Un objet plein flotte sur l’eau si sa masse volumique est inférieure à 1 g/cm³.',v:true,h:'L’eau a une masse volumique de 1 g/cm³.'}]},
  {t:'num',title:'Exercice',q:'Un caillou a une masse de 60 g et un volume de 20 cm³. Calcule sa masse volumique, en g/cm³.',
   ans:3,tol:0.01,unit:'g/cm³',ph:'en g/cm³',h:'ρ = m ÷ V = 60 ÷ 20.'},
  {t:'qcm',title:'Je fais seul',q:'Lequel de ces matériaux flotte sur l’eau ?',
   o:['le liège (0,24 g/cm³)','le fer (7,9 g/cm³)','le verre (2,5 g/cm³)'],a:0,h:'Seul le liège a une masse volumique inférieure à 1 g/cm³.'}],
 reveal:'La masse ne change pas : 1 000 g d’eau donnent 1 000 g de glace. Mais le volume passe à 1 090 cm³, la bouteille n’a pas assez de place et éclate. La masse volumique de la glace est 1 000 ÷ 1 090 ≈ 0,92 g/cm³, moins que celle de l’eau : les glaçons flottent.',
 revealAr:'الكتلة لا تتغير: 1 000 g من الماء تعطي 1 000 g من الجليد. لكن الحجم يصير 1 090 cm³، فلا تجد القنينة مكانا كافيا وتنفجر. الكتلة الحجمية للجليد هي 1 000 ÷ 1 090 ≈ 0,92 g/cm³، أقل من كتلة الماء الحجمية: لذلك يطفو الجليد.',
 cliff:'Dans la vinaigrette de maman, on secoue l’huile et le vinaigre. Une minute après, l’huile est de nouveau en haut. Pourquoi ne se mélangent-ils pas comme le sucre dans le thé ?',
 cliffAr:'في صلصة الأم، نرج الزيت والخل. بعد دقيقة يعود الزيت إلى الأعلى. لماذا لا يختلطان مثل السكر في الشاي؟'},
{bet:{"q": "Huile et vinaigre forment un mélange :", "qAr": "الزيت والخل يكوّنان خليطا:", "o": [["homogène", "متجانسا"], ["hétérogène", "غير متجانس"]], "cap": "Non miscibles : l’huile, moins dense, remonte toujours.", "capAr": "لا يمتزجان: الزيت الأقل كثافة يصعد دائما."},id:'pc-1ac-melanges',title:'Les mélanges',ar:'الخلائط',ill:'vinaigrette',
 key:{q:'Un caillou de 60 g et de 20 cm³ a une masse volumique de :',o:['3 g/cm³','1 200 g/cm³','0,33 g/cm³'],a:0,h:'ρ = m ÷ V = 60 ÷ 20.'},
 hook:'Dans la vinaigrette, on secoue l’huile et le vinaigre. Une minute après, l’huile est de nouveau en haut. Dans le thé, le sucre disparaît et ne revient jamais. Pourquoi ces deux mélanges ne se comportent-ils pas pareil ?',
 hookAr:'في الصلصة نرج الزيت والخل. بعد دقيقة يعود الزيت إلى الأعلى. أما في الشاي فيختفي السكر ولا يعود أبدا. لماذا لا يتصرف هذان الخليطان بالطريقة نفسها؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'L’eau salée est un mélange homogène.',v:true,h:'On ne distingue plus le sel à l’œil nu.'},
   {s:'L’huile et l’eau forment un mélange hétérogène.',v:true,h:'On voit deux couches distinctes.'},
   {s:'Le sable se dissout dans l’eau.',v:false,h:'Le sable reste visible et se dépose au fond.'}]},
  {t:'num',title:'Exercice',q:'On dissout 20 g de sel dans 200 g d’eau. Quelle est la masse de l’eau salée, en g ?',
   ans:220,tol:0.01,unit:'g',ph:'en g',h:'La masse se conserve : rien ne disparaît.'},
  {t:'qcm',title:'Je fais seul',q:'L’huile (0,92 g/cm³) et l’eau (1 g/cm³) se séparent. Quelle couche est en haut ?',
   o:['l’huile','l’eau','aucune, elles se mélangent'],a:0,h:'Le liquide le moins dense reste au-dessus.'}],
 reveal:'Le sucre se dissout dans le thé : on obtient un mélange homogène. L’huile et l’eau ne sont pas miscibles : elles forment un mélange hétérogène. L’huile, moins dense (0,92 g/cm³), remonte au-dessus de l’eau (1 g/cm³).',
 revealAr:'السكر يذوب في الشاي: نحصل على خليط متجانس. الزيت والماء غير قابلين للامتزاج: يكونان خليطا غير متجانس. الزيت الأقل كثافة (0,92 g/cm³) يصعد فوق الماء (1 g/cm³).',
 cliff:'Sur la guirlande du balcon, une seule lampe grille et toute la guirlande s’éteint. Au salon, une lampe grille et l’autre reste allumée. Pourquoi ?',
 cliffAr:'في سلسلة مصابيح الشرفة يحترق مصباح واحد فتنطفئ السلسلة كلها. وفي الصالون يحترق مصباح ويبقى الآخر مضاء. لماذا؟'},
{id:'pc-1ac-serie-derivation',chest:true,title:'Chapitre suivant : l’électricité',ar:'الفصل الموالي: الكهرباء',ill:'guirlande',
 key:{q:'Dans la vinaigrette, la couche du haut est :',o:['l’huile','l’eau','le sel'],a:0,h:'L’huile est moins dense que l’eau.'},
 hook:'Sur la guirlande du balcon, une seule lampe grille et toute la guirlande s’éteint. Au salon, une lampe grille et l’autre reste allumée. Les lampes ne sont donc pas branchées de la même façon. Comment le sont-elles dans chaque cas ?',
 hookAr:'في سلسلة مصابيح الشرفة يحترق مصباح واحد فتنطفئ السلسلة كلها. وفي الصالون يحترق مصباح ويبقى الآخر مضاء. إذن المصابيح ليست موصولة بالطريقة نفسها. كيف وُصلت في كل حالة؟'}
  ],
  audio: ['audio/e1ac-bab1.mp3','audio/e1ac-bab2.mp3','audio/e1ac-bab3.mp3','audio/e1ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La glace pure fond à 0 °C.": "الجليد الخالص ينصهر عند 0 °C.",
"Fusion et solidification de l’eau pure : 0 °C.": "انصهار الماء الخالص وتجمده: 0 °C.",
"Pendant l’ébullition de l’eau pure, la température continue de monter.": "أثناء غليان الماء الخالص تستمر درجة الحرارة في الارتفاع.",
"Elle reste à 100 °C tant que l’eau bout : c’est un palier.": "تبقى عند 100 °C ما دام الماء يغلي: إنه مستوى ثابت.",
"La solidification est le passage de l’état liquide à l’état solide.": "التجمد هو الانتقال من الحالة السائلة إلى الحالة الصلبة.",
"Comme l’eau qui devient glace au congélateur.": "مثل الماء الذي يصير جليدا في المجمد.",
"Sous la pression atmosphérique normale, à quelle température (en °C) l’eau pure bout-elle ?": "تحت الضغط الجوي العادي، عند أي درجة حرارة (بـ °C) يغلي الماء الخالص؟",
"C’est la température du palier d’ébullition.": "إنها درجة حرارة مستوى الغليان.",
"Le passage de l’état liquide à l’état gazeux s’appelle :": "الانتقال من الحالة السائلة إلى الحالة الغازية يسمى:",
"La fusion va du solide au liquide ; la condensation du gaz au liquide.": "الانصهار من الصلب إلى السائل؛ والتكاثف من الغاز إلى السائل.",
"la vaporisation": "التبخر",
"la fusion": "الانصهار",
"la condensation": "التكاثف",
"Pendant que l’eau pure bout, sa température :": "أثناء غليان الماء الخالص، درجة حرارته:",
"C’est le palier d’ébullition.": "إنه مستوى الغليان.",
"reste à 100 °C": "تبقى عند 100 °C",
"monte sans arrêt": "ترتفع دون توقف",
"descend": "تنخفض",
"La masse volumique est la masse divisée par le volume : ρ = m ÷ V.": "الكتلة الحجمية هي الكتلة مقسومة على الحجم: ρ = m ÷ V.",
"Avec m en g et V en cm³, ρ est en g/cm³.": "مع m بالغرام و V بـ cm³، تكون ρ بـ g/cm³.",
"1 L = 1 000 cm³, et 1 mL = 1 cm³.": "1 L = 1 000 cm³، و 1 mL = 1 cm³.",
"Un objet plein flotte sur l’eau si sa masse volumique est inférieure à 1 g/cm³.": "جسم مملوء يطفو على الماء إذا كانت كتلته الحجمية أصغر من 1 g/cm³.",
"L’eau a une masse volumique de 1 g/cm³.": "الكتلة الحجمية للماء 1 g/cm³.",
"Un caillou a une masse de 60 g et un volume de 20 cm³. Calcule sa masse volumique, en g/cm³.": "حجرة كتلتها 60 g وحجمها 20 cm³. احسب كتلتها الحجمية بـ g/cm³.",
"Lequel de ces matériaux flotte sur l’eau ?": "أي هذه المواد يطفو على الماء؟",
"Seul le liège a une masse volumique inférieure à 1 g/cm³.": "الفلين وحده كتلته الحجمية أصغر من 1 g/cm³.",
"le liège (0,24 g/cm³)": "الفلين (0,24 g/cm³)",
"le fer (7,9 g/cm³)": "الحديد (7,9 g/cm³)",
"le verre (2,5 g/cm³)": "الزجاج (2,5 g/cm³)",
"Un caillou de 60 g et de 20 cm³ a une masse volumique de :": "حجرة كتلتها 60 g وحجمها 20 cm³ كتلتها الحجمية:",
"L’eau salée est un mélange homogène.": "الماء المملح خليط متجانس.",
"On ne distingue plus le sel à l’œil nu.": "لم نعد نميز الملح بالعين المجردة.",
"L’huile et l’eau forment un mélange hétérogène.": "الزيت والماء يكوّنان خليطا غير متجانس.",
"On voit deux couches distinctes.": "نرى طبقتين مختلفتين.",
"Le sable se dissout dans l’eau.": "الرمل يذوب في الماء.",
"Le sable reste visible et se dépose au fond.": "الرمل يبقى ظاهرا ويترسب في القعر.",
"On dissout 20 g de sel dans 200 g d’eau. Quelle est la masse de l’eau salée, en g ?": "نذيب 20 g من الملح في 200 g من الماء. ما كتلة الماء المملح بالغرام؟",
"La masse se conserve : rien ne disparaît.": "الكتلة تنحفظ: لا شيء يختفي.",
"L’huile (0,92 g/cm³) et l’eau (1 g/cm³) se séparent. Quelle couche est en haut ?": "الزيت (0,92 g/cm³) والماء (1 g/cm³) ينفصلان. أي طبقة في الأعلى؟",
"Le liquide le moins dense reste au-dessus.": "السائل الأقل كثافة يبقى في الأعلى.",
"l’huile": "الزيت",
"l’eau": "الماء",
"aucune, elles se mélangent": "لا شيء، يختلطان",
"Dans la vinaigrette, la couche du haut est :": "في صلصة الخل والزيت، الطبقة العليا هي:",
"L’huile est moins dense que l’eau.": "الزيت أقل كثافة من الماء.",
"le sel": "الملح"
});
