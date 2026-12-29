/* « Le détective » : on part de l'exercice, on a un outil pour vérifier,
   et on juge la copie une ligne à la fois. Une entrée par enquête, dans l'ordre
   des cas de la leçon : [exercice, التمرين, pour vérifier, للتحقق]. */
(() => {
const D = {
  cl: [
    ['Développe puis réduis B = 5(x − 2) + 3x.', 'انشر ثم اختزل [[B = 5(x − 2) + 3x]].', 'Le nombre devant la parenthèse multiplie chacun des deux termes : k(a − b) = ka − kb.', 'العدد الذي أمام القوس يضرب في الحدين معاً.'],
    ['Réduis C = 4x + 3 + 2x.', 'اختزل [[C = 4x + 3 + 2x]].', 'On n’additionne que des termes semblables : les x avec les x, les nombres avec les nombres.', 'لا نجمع إلا الحدود المتشابهة.'],
    ['Développe et réduis D = (x − 3)(x + 5).', 'انشر واختزل [[D = (x − 3)(x + 5)]].', 'Chaque terme de la première parenthèse multiplie chaque terme de la seconde, avec son signe.', 'كل حد من القوس الأول يضرب في كل حد من الثاني مع إشارته.'],
  ],
  eq: [
    ['Résous l’équation 4x + 3 = 15.', 'حل المعادلة [[4x + 3 = 15]].', 'Ce qu’on fait à un membre, on le fait aussi à l’autre : ici, on enlève ce qui accompagne x.', 'ما نفعله بطرف نفعله بالطرف الآخر.'],
    ['Résous l’équation 7x = 2x + 20.', 'حل المعادلة [[7x = 2x + 20]].', 'Quand x est multiplié par un nombre, on divise les deux membres par ce nombre.', 'إذا كان x مضروباً في عدد قسمنا الطرفين عليه.'],
    ['Résous l’équation 2(x + 5) = 16.', 'حل المعادلة [[2(x + 5) = 16]].', 'On développe d’abord : k(a + b) = ka + kb.', 'ننشر أولاً: العدد يضرب في الحدين.'],
  ],
  pw: [
    ['Calcule 2<sup>3</sup> × 2<sup>4</sup>.', 'احسب الجداء.', 'Compte les facteurs : 2<sup>3</sup> = 2 × 2 × 2. Combien de 2 en tout ?', 'اكتب العوامل وعدّ كم مرة يتكرر 2.'],
    ['Calcule 3<sup>2</sup> + 3<sup>3</sup>.', 'احسب المجموع.', 'Les règles des exposants sont pour × et ÷. Calcule chaque puissance à part pour contrôler.', 'قواعد الأسس خاصة بالضرب والقسمة. احسب كل قوة وحدها للتأكد.'],
    ['Calcule 10<sup>6</sup> ÷ 10<sup>2</sup>.', 'احسب الخارج.', '10<sup>n</sup> s’écrit 1 suivi de n zéros.', 'العدد [[10]] أس n يكتب 1 وبعده n من الأصفار.'],
  ],
  py: [
    ['ABC est rectangle en A, AB = 6 et AC = 8. Calcule BC.', 'المثلث ABC قائم الزاوية في A، احسب [[BC]].', 'BC² = AB² + AC², puis on cherche le nombre qui, multiplié par lui-même, donne BC².', 'نبحث عن العدد الذي إذا ضرب في نفسه أعطى مربع BC.'],
    ['RST est rectangle en S, RS = 9 et ST = 12. Calcule RT.', 'المثلث RST قائم الزاوية في S، احسب [[RT]].', 'Pythagore relie les carrés des côtés, pas les longueurs.', 'مبرهنة فيتاغورس تخص مربعات الأضلاع لا أطوالها.'],
    ['KLM est rectangle en L, KM = 13 et KL = 5. Calcule LM.', 'المثلث KLM قائم الزاوية في L، احسب [[LM]].', 'L’hypoténuse est le côté en face de l’angle droit : son carré est seul d’un côté de l’égalité.', 'الوتر هو الضلع المقابل للزاوية القائمة.'],
  ],
  rat: [
    ['Calcule x = (−8) ÷ (−2).', 'احسب [[x]].', 'Mêmes signes : quotient positif. Signes contraires : quotient négatif.', 'نفس الإشارة: موجب. إشارتان مختلفتان: سالب.'],
    ['On sait que {7/4} = 1 + {3/4}. Écris son opposé −{7/4}.', 'اكتب مقابل العدد.', 'L’opposé d’une somme change le signe de chacun des termes.', 'مقابل المجموع يغيّر إشارة كل حد.'],
    ['Écris y = −{5/2} sous forme décimale.', 'اكتب [[y]] على شكل عدد عشري.', 'La barre de fraction veut dire « divisé par » : {a/b} = a ÷ b.', 'خط الكسر معناه القسمة.'],
  ],
  add: [
    ['Calcule {2/3} + {1/6}.', 'احسب المجموع.', 'Pour additionner, les deux fractions doivent avoir le même dénominateur.', 'للجمع يجب توحيد المقام.'],
    ['Calcule {3/4} − {5/4}.', 'احسب الفرق.', 'Même dénominateur : on le garde et on calcule les numérateurs, avec leur signe.', 'نحتفظ بالمقام ونحسب بالبسطين مع الإشارة.'],
    ['Calcule {1/5} − (−{2/5}).', 'احسب.', 'Soustraire un nombre, c’est ajouter son opposé.', 'طرح عدد هو إضافة مقابله.'],
  ],
  mult: [
    ['Calcule {2/3} ÷ {4/5}.', 'احسب الخارج.', 'Diviser par une fraction, c’est multiplier par son inverse.', 'القسمة على كسر هي الضرب في مقلوبه.'],
    ['Calcule (−{3/4}) × (−{2/3}).', 'احسب الجداء.', 'Contrôle le signe à chaque ligne : moins par moins donne plus.', 'راقب الإشارة في كل سطر.'],
    ['Calcule {2/7} × 3.', 'احسب الجداء.', 'Un entier s’écrit sur 1 : 3 = {3/1}. On multiplie haut par haut et bas par bas.', 'العدد الصحيح يكتب على 1.'],
  ],
  qop: [
    ['Calcule 2 − {1/3} × 3.', 'احسب.', 'Priorités : parenthèses, puis × et ÷, puis + et −.', 'الأقواس ثم الضرب والقسمة ثم الجمع والطرح.'],
    ['Calcule {3/4} ÷ {1/2} × {2/3}.', 'احسب.', 'Entre × et ÷, on calcule de gauche à droite.', 'بين الضرب والقسمة نحسب من اليسار إلى اليمين.'],
    ['Calcule −{1/2} × (4 − 6).', 'احسب.', 'D’abord la parenthèse, ensuite la règle des signes.', 'القوس أولاً ثم قاعدة الإشارات.'],
  ],
  sym: [
    ['(Δ) est la médiatrice de [AA′]. Que sait-on de la droite (AA′) et de son milieu ?', 'المستقيم (Δ) واسط [AA′].', 'La médiatrice coupe le segment perpendiculairement, en son milieu.', 'الواسط عمودي على القطعة ويمر من منتصفها.'],
    ['A′ et B′ sont les symétriques de A et B. Que vaut A′B′ ?', 'ما طول [A′B′]؟', 'Imagine le pliage le long de l’axe : la figure change-t-elle de taille ?', 'تخيل طي الورقة حول المحور.'],
    ['M appartient à l’axe (Δ). Où est son symétrique, et que vaut MM′ ?', 'النقطة M على المحور، أين مماثلتها؟', 'Pliage : un point posé sur le pli reste à sa place.', 'النقطة الواقعة على خط الطي تبقى في مكانها.'],
  ],
  mid: [
    ['Dans ABC, M est le milieu de [AB] et N celui de [AC]. Que sait-on de (MN) ?', 'ماذا نعرف عن المستقيم (MN)؟', 'Droite des milieux : parallèle au troisième côté ; le segment [MN] en mesure la moitié.', 'يوازي الضلع الثالث وطوله نصفه.'],
    ['Dans ABC, M est le milieu de [AB] et N un point de [AC]. (MN) est-elle parallèle à (BC) ?', 'هل (MN) يوازي (BC)؟', 'Relis les conditions du théorème : combien de milieux faut-il ?', 'اقرأ شروط المبرهنة: كم منتصفاً نحتاج؟'],
    ['M est le milieu de [AB], (MN) // (BC) et N est sur [AC]. Où est N ?', 'أين تقع النقطة N؟', 'Réciproque : la parallèle menée par un milieu coupe l’autre côté en son milieu.', 'الموازي المار من منتصف ضلع يمر من منتصف الآخر.'],
  ],
  drt: [
    ['ABC est un triangle et (d) la médiatrice de [BC]. Par quel point passe (d) à coup sûr ?', 'المستقيم (d) واسط [BC].', 'La médiatrice : perpendiculaire au côté, en son milieu.', 'الواسط عمودي على الضلع في منتصفه.'],
    ['G est le centre de gravité de ABC et [AM] une médiane. Compare AG et GM.', 'النقطة G مركز ثقل المثلث.', 'G est aux deux tiers de la médiane en partant du sommet.', 'تقع G على بعد ثلثي المتوسط من الرأس.'],
    ['(AH) est la hauteur issue de A dans ABC. Que sait-on de H ?', 'المستقيم (AH) ارتفاع المثلث.', 'Une hauteur est définie par la perpendiculaire, pas par le milieu.', 'الارتفاع يعرّف بالتعامد لا بالمنتصف.'],
  ],
  cer: [
    ['ABC est rectangle en A. Où est le centre de son cercle circonscrit ?', 'أين مركز الدائرة المحيطة بالمثلث؟', 'C’est le milieu de l’hypoténuse, le côté en face de l’angle droit.', 'هو منتصف الوتر.'],
    ['M est sur le cercle de diamètre [AB]. De quelle nature est AMB ?', 'ما طبيعة المثلث AMB؟', 'L’angle droit est en face du diamètre.', 'الزاوية القائمة تقابل القطر.'],
    ['O est le milieu de [BC] et OA = BC ÷ 2 = 4. Nature de ABC et longueur BC ?', 'ما طبيعة المثلث وما طول [BC]؟', 'O est le milieu de [BC] : BC se compose de deux moitiés.', 'طول BC ضعف نصفه.'],
  ],
  cos: [
    ['ABC est rectangle en A. Écris cos B.', 'اكتب جيب تمام الزاوية B.', 'cos = côté adjacent ÷ hypoténuse.', 'المحادي على الوتر.'],
    ['cos B = 0,5 et l’hypoténuse mesure 8. Calcule le côté adjacent.', 'احسب الضلع المحادي.', 'Le côté adjacent est toujours plus court que l’hypoténuse.', 'المحادي أقصر دائماً من الوتر.'],
    ['Côté adjacent 6, hypoténuse 10. Calcule cos B.', 'احسب [[cos B]].', 'cos = adjacent ÷ hypoténuse. Le résultat est entre 0 et 1.', 'جيب التمام محصور بين 0 و1.'],
  ],
  tra: [
    ['M′ est l’image de M par la translation qui transforme A en B. Quel quadrilatère est un parallélogramme ?', 'ما هو متوازي الأضلاع؟', 'Dessine les deux flèches AB et MM′ : on lit les sommets en faisant le tour.', 'ارسم السهمين واقرأ الرؤوس بالترتيب.'],
    ['La translation de vecteur AB transforme [MN] en [M′N′], avec MN = 5 cm. Calcule M′N′.', 'احسب [[M′N′]].', 'Une translation fait glisser la figure sans la déformer.', 'الإزاحة تنقل الشكل دون تغييره.'],
    ['A′B′C′ est l’image de ABC par une translation de vecteur très long. Compare les deux triangles.', 'قارن المثلثين.', 'Glisser change la place. Change-t-il la taille ?', 'الانزلاق يغير الموضع، فهل يغير الحجم؟'],
  ],
  ord: [
    ['Compare −7 et −3.', 'قارن العددين.', 'Sur la droite graduée, le plus petit est à gauche.', 'الأصغر يقع على اليسار.'],
    ['On sait que x > 2. Que peut-on dire de −3x ?', 'ماذا نقول عن [[−3x]]؟', 'Essaie avec x = 3. Multiplier par un négatif retourne le sens.', 'جرب [[x = 3]].'],
    ['On sait que a < b. Compare a − 5 et b − 5.', 'قارن.', 'Essaie avec a = 1 et b = 9.', 'جرب بعددين.'],
  ],
  prop: [
    ['Sur un plan à l’échelle 1/1 000, une rue mesure 5 cm. Quelle est sa vraie longueur ?', 'ما الطول الحقيقي للشارع؟', '1 cm sur le plan = 1 000 cm en vrai. Et 100 cm = 1 m.', '1 سم في التصميم يمثل 1000 سم.'],
    ['Une voiture parcourt 90 km en 1 h 30 min. Calcule sa vitesse moyenne.', 'احسب السرعة المتوسطة.', 'Écris la durée en heures : 30 min, quelle part d’une heure ?', 'حوّل المدة إلى ساعات.'],
    ['Aller à 60 km/h, retour à 30 km/h par la même route. Vitesse moyenne ?', 'ما السرعة المتوسطة ذهاباً وإياباً؟', 'Vitesse moyenne = distance totale ÷ durée totale. Essaie avec 60 km.', 'المسافة الكلية على المدة الكلية.'],
  ],
  stat: [
    ['Les notes sont 10 ; 10 ; 16. Calcule la moyenne.', 'احسب المعدل.', 'On additionne toutes les notes, puis on divise par leur nombre.', 'نجمع كل النقط ونقسم على عددها.'],
    ['Les effectifs sont 6 ; 14. Quelle est la fréquence de la première valeur, en % ?', 'ما تردد القيمة الأولى بالمئة؟', 'Fréquence = effectif ÷ effectif total.', 'التردد هو الحصيص على الحصيص الإجمالي.'],
    ['Les effectifs sont 3 ; 5 ; 2. Écris les effectifs cumulés.', 'اكتب الحصيصات المتراكمة.', 'Cumulé = tout ce qu’on a compté jusqu’ici.', 'المتراكم هو مجموع ما سبق.'],
  ],
  cone: [
    ['Une pyramide a une base de 30 cm² et une hauteur de 5 cm. Calcule son volume.', 'احسب حجم الهرم.', 'V = (aire de la base × hauteur) ÷ 3.', 'مساحة القاعدة في الارتفاع على 3.'],
    ['Un cône a un rayon de 3 cm et une hauteur de 4 cm. Calcule son volume.', 'احسب حجم المخروط.', 'La base est un disque : son aire est π × r × r.', 'القاعدة قرص مساحته [[π × r × r]].'],
    ['Un prisme a un volume de 90 cm³. Volume de la pyramide de même base et même hauteur ?', 'ما حجم الهرم؟', 'Combien de pyramides pleines remplissent le prisme ?', 'كم هرماً يملأ الموشور؟'],
  ],
};

/* lang : texte avec {a/b}, [[..]] et <sup> — les fractions deviennent empilées */
const F = t => t.replace(/\[\[(.*?)\]\]/g, '<bdi dir="ltr">$1</bdi>').replace(/\{(−?\w+)\/(−?\w+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');

/* o : { line(l) → html, expl(cas) → html, done(score) } */
window.ENQUETE = (box, cases, o) => {
  const data = D[(location.hash.match(/^#\/([a-z]+)/) || [])[1] || 'cl'];
  let k = 0, score = 0;
  const next = () => {
    if (k === cases.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${cases.length}</p><p>Copies bien corrigées du premier coup.</p><p class="ar">الأوراق التي صححتها من المحاولة الأولى.</p></div>`; o.done(score); return; }
    const c = cases[k], lines = c.l || c.lines, [q, qa, h, ha] = data[k];
    let j = 1, first = true;
    box.innerHTML = `<p class="count">Copie ${k + 1} sur ${cases.length}</p>
      <div class="ex-q"><b>L’exercice <span class="ar">· التمرين</span></b><p>${F(q)}</p><p class="ar">${F(qa)}</p></div>
      <div class="ex-tool"><b>Pour vérifier <span class="ar">· للتحقق</span></b><p>${F(h)}</p><p class="ar">${F(ha)}</p></div>
      <p>Voici la réponse d’un élève. Une ligne est fausse : contrôle-les une par une.</p><p class="ar">هذا جواب تلميذ، وفيه سطر خاطئ. راقب سطراً سطراً.</p>
      <ol class="copy"><li class="start"><span class="tag">départ<span class="ar">البداية</span></span>${o.line(lines[0])}</li></ol>
      <div class="row judge"><button type="button" data-d="1">✓ Juste · صحيح</button><button type="button" data-d="0">✗ Fausse · خطأ</button></div><div id="fb" aria-live="polite"></div>`;
    const list = box.querySelector('.copy'), judge = box.querySelector('.judge'), fb = box.querySelector('#fb');
    const show = () => list.insertAdjacentHTML('beforeend', `<li class="now"><span class="tag">ligne ${j}<span class="ar">سطر</span></span>${o.line(lines[j])}</li>`);
    const say = (ok, f, a) => fb.innerHTML = `<div class="why ${ok ? '' : 'no'}"><p>${f}</p><p class="ar">${a}</p></div>`;
    show();
    judge.querySelectorAll('button').forEach(b => b.onclick = () => {
      const right = b.dataset.d === '1', li = list.lastElementChild, bad = j === c.bad;
      if (right && !bad) { li.className = 'good'; fb.innerHTML = ''; j++; show(); return; }
      if (right) { first = false; say(false, 'Regarde encore : applique « Pour vérifier » à cette ligne.', 'انظر جيداً: طبّق قاعدة التحقق على هذا السطر.'); return; }
      if (!bad) { first = false; say(false, 'Cette ligne est juste : elle suit bien la précédente.', 'هذا السطر صحيح.'); return; }
      li.className = 'bad'; judge.hidden = true; if (first) score++;
      fb.innerHTML = `<div class="why"><p><b>Tu as trouvé l’erreur.</b></p><p class="ar">وجدت الخطأ.</p>${o.expl(c)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
      fb.querySelector('#nc').onclick = () => { k++; next(); };
    });
  };
  next();
};
})();
