/* Carte de chapitre « الباب الموالي » · PC · 1AC · Le marchand de miel.
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes.
   Valeurs vérifiées par test/verif-pc-1ac-souk-miel.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: "pc-1ac-souk-miel",
  storageKey: "bab_mowali_pc1acsoukmiel_v1",
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: "PC · 1AC · Le marchand de miel",
  kickerAr: "الفيزياء والكيمياء · الأولى إعدادي · بائع العسل",
  levelLabel: "Les 1APIC ensemble", levelLabelAr: "تلاميذ الأولى إعدادي معا",
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: "Défi de fin de semestre",
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: {"donePct": [81, 54, 26], "stuck": [0, 3, 1]},
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {

 balance:'<svg class="illu" '+W+'>'+
  '<rect x="90" y="110" width="140" height="30" rx="6" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/><rect x="130" y="118" width="60" height="16" rx="2" fill="#1e1a2b"/>'+T(160,131,'400 g','#6ccdb6',12,1)+
  '<rect x="80" y="104" width="160" height="6" rx="3" fill="#aaa3bf"/>'+
  '<path d="M130 104 V60 q0 -8 8 -8 h44 q8 0 8 8 V104 z" fill="#f2eff9" fill-opacity=".12" stroke="#aaa3bf" stroke-width="2"/><path class="a-sway" d="M131 104 V74 h58 V104 z" fill="#ffcf5c" fill-opacity=".75"/>'+
  T(270,70,'pot vide :','#aaa3bf',11)+T(270,86,'150 g','#aaa3bf',12,1)+
  '<g class="scn-pre a-pulse">'+T(160,30,'400 g de miel ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(160,30,'miel = 400 − 150 = 250 g','#6ccdb6',13,1)+'</g>'+'</svg>',
 eprouvette:'<svg class="illu" '+W+'>'+
  [[90,60,'avant'],[230,85,'après']].map(function(e){var x=e[0],lv=140-e[1];return '<rect x="'+(x-18)+'" y="30" width="36" height="112" rx="4" fill="none" stroke="#aaa3bf" stroke-width="2"/><rect x="'+(x-16)+'" y="'+lv+'" width="32" height="'+(140-lv)+'" fill="#6ccdb6" fill-opacity=".4"/>'+T(x+42,lv+4,e[1]+' mL','#6ccdb6',12,1)+T(x,156,e[2],'#aaa3bf',11)}).join('')+
  '<circle class="a-rise" cx="230" cy="122" r="10" fill="#aaa3bf"/>'+
  '<g class="scn-pre a-pulse">'+T(160,20,'caillou : 85 mL ?','#f27b60',13,1)+'</g>'+
  '<g class="scn-rev">'+T(160,20,'85 − 60 = 25 mL = 25 cm³','#6ccdb6',13,1)+'</g>'+'</svg>',
 bassin:'<svg class="illu" '+W+'>'+
  '<rect x="20" y="70" width="280" height="80" fill="#6ccdb6" fill-opacity=".25"/><path class="a-flow" d="M20 70 q35 -6 70 0 t70 0 t70 0 t70 0" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+
  '<rect class="a-float" x="50" y="58" width="110" height="20" rx="10" fill="#b07b4f" stroke="#7a5233"/>'+T(105,48,'bûche : 2 kg','#f2eff9',11,1)+
  '<circle cx="240" cy="140" r="9" fill="#aaa3bf"/>'+T(240,122,'caillou : 65 g','#f2eff9',11,1)+
  '<g class="scn-pre a-pulse">'+T(160,24,'le plus lourd devrait couler ?','#f27b60',12,1)+'</g>'+
  '<g class="scn-rev">'+T(105,104,'ρ < 1 g/cm³','#6ccdb6',11,1)+T(240,104,'ρ = 2,6 g/cm³','#f27b60',11,1)+T(160,24,'c’est ρ qui décide','#6ccdb6',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<path d="M40 120 V70 q0 -10 10 -10 h40 q10 0 10 10 V120 z" fill="#ffcf5c" fill-opacity=".6" stroke="#aaa3bf" stroke-width="2"/>'+
  T(205,46,'1) bocal 200 g, affiche 520 g','#f2eff9',12,1)+T(205,80,'2) eau 40 → 52 mL','#f2eff9',12,1)+T(205,114,'3) ρ = 12 g ÷ 15 cm³','#f2eff9',12,1)+'</svg>'
}; })(),
  doors: [
{id:"pc-1ac-masse-tare",title:"La masse d’un liquide et la tare",ar:"كتلة سائل والتعيير",ill:"balance",bet:{"q": "Dans le pot, il y a :", "qAr": "في الإناء يوجد:", "o": [["400 g de miel", "400 غ من العسل"], ["250 g de miel", "250 غ من العسل"], ["550 g de miel", "550 غ من العسل"]], "cap": "La balance pèse le pot et le miel : 400 − 150 = 250 g de miel.", "capAr": "الميزان يزن الإناء والعسل معا: 400 − 150 = 250 غ من العسل."},hook:"Au souk, le marchand pèse du miel dans un pot en verre. Le pot vide pèse 150 g. Avec le miel, la balance affiche 400 g. Il dit à Yassine : « Tu as 400 g de miel. » A-t-il raison ?",hookAr:"في السوق يزن البائع العسل في إناء زجاجي. الإناء فارغا يزن 150 غ. ومع العسل يشير الميزان إلى 400 غ. يقول لياسين: «عندك 400 غ من العسل». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "La balance affiche la masse du pot plus celle du miel.", "v": true, "h": "Elle pèse tout ce qui est posé."}, {"s": "Tarer la balance avec le pot vide permet de lire directement la masse du miel.", "v": true, "h": "L’affichage revient à 0 avec le pot."}, {"s": "La masse du miel est ce qu’affiche la balance avec le pot.", "v": false, "h": "Il faut retirer la masse du pot."}]}, {"t": "num", "title": "Exercice", "q": "Quelle est la masse du miel, en g ?", "ans": 250, "tol": 0.001, "unit": "g", "ph": "en g", "h": "400 − 150."}, {"t": "qcm", "title": "Je fais seul", "q": "On tare la balance avec un bécher vide, puis on verse de l’huile : elle affiche 80 g. La masse d’huile est :", "o": ["80 g", "0 g", "impossible à savoir"], "a": 0, "h": "La tare a retiré le bécher."}],reveal:"Non. La balance pèse le pot et le miel ensemble : 400 g. Le pot seul pèse 150 g, donc le miel pèse 400 − 150 = 250 g. Pour lire directement la masse du miel, on pose le pot vide et on appuie sur « tare » : l’affichage revient à 0.",revealAr:"لا. الميزان يزن الإناء والعسل معا: 400 غ. الإناء وحده 150 غ، إذن العسل 400 − 150 = 250 غ. لقراءة كتلة العسل مباشرة نضع الإناء فارغا ونضغط على «tare»: يعود المؤشر إلى 0.",cliff:"Le marchand veut le volume d’un petit caillou qui sert de poids. Dans une éprouvette, l’eau monte de 60 mL à 85 mL. Yassine dit : « Le caillou fait 85 mL. » A-t-il raison ?",cliffAr:"يريد البائع حجم حجرة صغيرة يستعملها وزنا. في مخبار مدرج يرتفع الماء من 60 mL إلى 85 mL. يقول ياسين: «حجم الحجرة 85 mL». هل هو محق؟"},
{id:"pc-1ac-volume-immersion",title:"Mesurer un volume par immersion",ar:"قياس حجم بالغمر",ill:"eprouvette",bet:{"q": "Le volume du caillou est :", "qAr": "حجم الحجرة:", "o": [["85 mL", "85 mL"], ["25 mL", "25 mL"], ["145 mL", "145 mL"]], "cap": "On lit les deux niveaux : 85 − 60 = 25 mL, soit 25 cm³.", "capAr": "نقرأ المستويين: 85 − 60 = 25 mL، أي 25 cm³."},key:{"q": "Pot vide 150 g, pot + miel 400 g : miel =", "o": ["250 g", "400 g", "550 g"], "a": 0, "h": "400 − 150."},hook:"Le marchand utilise un petit caillou comme poids, de forme irrégulière. Pour connaître son volume, Yassine le plonge dans une éprouvette d’eau : le niveau monte de 60 mL à 85 mL. Il dit : « Le caillou fait 85 mL. » A-t-il raison ?",hookAr:"يستعمل البائع حجرة صغيرة غير منتظمة الشكل وزنا. لمعرفة حجمها يغمرها ياسين في مخبار به ماء: يرتفع المستوى من 60 mL إلى 85 mL. يقول: «حجم الحجرة 85 mL». هل هو محق؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Le volume de l’objet est la différence des deux niveaux.", "v": true, "h": "V final − V initial."}, {"s": "Le volume de l’objet est le niveau final.", "v": false, "h": "Le niveau final compte aussi l’eau."}, {"s": "1 mL = 1 cm³.", "v": true, "h": "Un millilitre et un centimètre cube, c’est exactement le même volume."}]}, {"t": "num", "title": "Exercice", "q": "Quel est le volume du caillou, en cm³ ?", "ans": 25, "tol": 0.001, "unit": "cm³", "ph": "en cm³", "h": "85 − 60, et 1 mL = 1 cm³."}, {"t": "qcm", "title": "Je fais seul", "q": "1 mL est égal à :", "o": ["1 cm³", "1 dm³", "10 cm³"], "a": 0, "h": "Un millilitre, un centimètre cube."}],reveal:"Non. 85 mL, c’est l’eau et le caillou ensemble. L’eau occupait déjà 60 mL : le caillou occupe 85 − 60 = 25 mL, soit 25 cm³. On lit toujours les deux niveaux, avant et après.",revealAr:"لا. 85 mL هي الماء والحجرة معا. الماء كان يشغل 60 mL: الحجرة تشغل 85 − 60 = 25 mL أي 25 cm³. نقرأ دائما المستويين، قبل وبعد.",cliff:"Ce caillou de 65 g coule au fond du bassin, mais une bûche de 2 kg y flotte. Yassine dit : « C’est bizarre, le plus lourd devrait couler. » Pourquoi la bûche flotte-t-elle ?",cliffAr:"هذه الحجرة ذات 65 غ تغوص في قاع الحوض، لكن جذعا من 2 كلغ يطفو فيه. يقول ياسين: «غريب، الأثقل يجب أن يغوص». لماذا يطفو الجذع؟"},
{id:"pc-1ac-masse-volumique",title:"La masse volumique",ar:"الكتلة الحجمية",ill:"bassin",bet:{"q": "Ce qui décide si un objet flotte, c’est :", "qAr": "ما يحدد هل يطفو الجسم هو:", "o": [["sa masse", "كتلته"], ["sa masse volumique", "كتلته الحجمية"]], "cap": "La bûche a une masse volumique inférieure à celle de l’eau, le caillou 2,6 g/cm³.", "capAr": "للجذع كتلة حجمية أصغر من كتلة الماء الحجمية، وللحجرة 2,6 g/cm³."},key:{"q": "Eau : 60 mL → 85 mL. Volume du caillou :", "o": ["25 cm³", "85 cm³", "145 cm³"], "a": 0, "h": "85 − 60."},hook:"Dans le bassin du souk, le caillou de 65 g (25 cm³) coule au fond. Une bûche de 2 kg, elle, flotte. Yassine dit : « C’est bizarre, le plus lourd devrait couler. » Pourquoi la bûche flotte-t-elle ?",hookAr:"في حوض السوق، تغوص الحجرة ذات 65 غ (25 cm³) في القاع. أما جذع من 2 كلغ فيطفو. يقول ياسين: «غريب، الأثقل يجب أن يغوص». لماذا يطفو الجذع؟",frags:[{"t": "vf", "title": "Je me prépare", "items": [{"s": "Masse volumique = masse ÷ volume.", "v": true, "h": "ρ = m ÷ V."}, {"s": "Un objet lourd coule toujours.", "v": false, "h": "Un grand bateau très lourd flotte."}, {"s": "Un objet de masse volumique inférieure à 1 g/cm³ flotte sur l’eau.", "v": true, "h": "L’eau : 1 g/cm³."}]}, {"t": "num", "title": "Exercice", "q": "Masse volumique du caillou, en g/cm³ ?", "ans": 2.6, "tol": 0.01, "unit": "g/cm³", "ph": "g/cm³", "h": "65 ÷ 25."}, {"t": "qcm", "title": "Je fais seul", "q": "Un objet de masse volumique 0,8 g/cm³, posé sur l’eau :", "o": ["flotte", "coule", "reste au milieu"], "a": 0, "h": "0,8 < 1."}],reveal:"Ce n’est pas la masse qui décide, c’est la masse volumique. Le caillou : 65 ÷ 25 = 2,6 g/cm³, plus que l’eau (1 g/cm³) : il coule. La bûche est lourde mais très grande : sa masse volumique est inférieure à 1 g/cm³, elle flotte.",revealAr:"ليست الكتلة هي التي تحدد بل الكتلة الحجمية. الحجرة: 65 ÷ 25 = 2,6 g/cm³، أكثر من الماء (1 g/cm³): فتغوص. الجذع ثقيل لكنه كبير جدا: كتلته الحجمية أقل من 1 g/cm³، فيطفو.",cliff:"Dernier défi du marchand : trois étapes qui réunissent les trois portes. Prêt ?",cliffAr:"آخر تحد عند البائع: ثلاث مراحل تجمع الأبواب الثلاثة. مستعد؟"},
{id:"defi-mesures-1ac",chest:true,course:false,title:"Coffre : le défi du marchand",ar:"الصندوق: تحدي البائع",ill:"defi",key:{"q": "Caillou 65 g, 25 cm³ : ρ =", "o": ["2,6 g/cm³", "0,38 g/cm³", "1625 g/cm³"], "a": 0, "h": "65 ÷ 25."},hook:"Le défi du marchand, en trois étapes : 1) Un bocal vide pèse 200 g ; plein d’huile, la balance affiche 520 g. Quelle masse d’huile ? 2) Une bille plongée fait monter l’eau de 40 mL à 52 mL : son volume ? 3) Un bouchon de 12 g occupe 15 cm³ : flotte-t-il sur l’eau ?",hookAr:"تحدي البائع في ثلاث مراحل: 1) برطمان فارغ يزن 200 غ؛ ومملوءا بالزيت يشير الميزان إلى 520 غ. ما كتلة الزيت؟ 2) كرية مغمورة ترفع الماء من 40 mL إلى 52 mL: ما حجمها؟ 3) سدادة كتلتها 12 غ وحجمها 15 cm³: هل تطفو على الماء؟"}
  ],
  audio: ["audio/ms1ac-bab1.mp3", "audio/ms1ac-bab2.mp3", "audio/ms1ac-bab3.mp3", "audio/ms1ac-sandouq.mp3"]
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La balance affiche la masse du pot plus celle du miel.": "الميزان يعرض كتلة الإناء زائد كتلة العسل.",
"Elle pèse tout ce qui est posé.": "يزن كل ما وُضع عليه.",
"Tarer la balance avec le pot vide permet de lire directement la masse du miel.": "تصفير الميزان بالإناء الفارغ يسمح بقراءة كتلة العسل مباشرة.",
"L’affichage revient à 0 avec le pot.": "يعود العرض إلى 0 مع الإناء.",
"La masse du miel est ce qu’affiche la balance avec le pot.": "كتلة العسل هي ما يعرضه الميزان مع الإناء.",
"Il faut retirer la masse du pot.": "يجب طرح كتلة الإناء.",
"Quelle est la masse du miel, en g ?": "ما كتلة العسل بالغرام؟",
"On tare la balance avec un bécher vide, puis on verse de l’huile : elle affiche 80 g. La masse d’huile est :": "نصفّر الميزان بكأس فارغة، ثم نصب الزيت: يعرض 80 g. كتلة الزيت هي:",
"La tare a retiré le bécher.": "التصفير أزال الكأس.",
"impossible à savoir": "لا يمكن معرفتها",
"Pot vide 150 g, pot + miel 400 g : miel =": "إناء فارغ 150 g، إناء + عسل 400 g: العسل =",
"Le volume de l’objet est la différence des deux niveaux.": "حجم الجسم هو الفرق بين المستويين.",
"V final − V initial.": "V النهائي − V البدئي.",
"Le volume de l’objet est le niveau final.": "حجم الجسم هو المستوى النهائي.",
"Le niveau final compte aussi l’eau.": "المستوى النهائي يحسب الماء أيضا.",
"Un millilitre et un centimètre cube, c’est exactement le même volume.": "ميليلتر وسنتيمتر مكعب هما نفس الحجم تماما.",
"Quel est le volume du caillou, en cm³ ?": "ما حجم الحجرة بـ cm³؟",
"85 − 60, et 1 mL = 1 cm³.": "85 − 60، و 1 mL = 1 cm³.",
"1 mL est égal à :": "1 mL يساوي:",
"Un millilitre, un centimètre cube.": "ميليلتر، سنتيمتر مكعب.",
"Eau : 60 mL → 85 mL. Volume du caillou :": "الماء: 60 mL ← 85 mL. حجم الحجرة:",
"Masse volumique = masse ÷ volume.": "الكتلة الحجمية = الكتلة ÷ الحجم.",
"Un objet lourd coule toujours.": "الجسم الثقيل يغوص دائما.",
"Un grand bateau très lourd flotte.": "سفينة كبيرة ثقيلة جدا تطفو.",
"Un objet de masse volumique inférieure à 1 g/cm³ flotte sur l’eau.": "جسم كتلته الحجمية أصغر من 1 g/cm³ يطفو على الماء.",
"L’eau : 1 g/cm³.": "الماء: 1 g/cm³.",
"Masse volumique du caillou, en g/cm³ ?": "الكتلة الحجمية للحجرة بـ g/cm³؟",
"Un objet de masse volumique 0,8 g/cm³, posé sur l’eau :": "جسم كتلته الحجمية 0,8 g/cm³ موضوع على الماء:",
"flotte": "يطفو",
"coule": "يغوص",
"reste au milieu": "يبقى في الوسط",
"Caillou 65 g, 25 cm³ : ρ =": "حجرة 65 g و 25 cm³: ρ ="
});
