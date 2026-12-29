/* Géométrie 2AC : symétrie axiale et droite des milieux. Générateurs purs (testés par node) puis les écrans. */
const GEOG = (Z => {
  const { Q } = Z;
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const num = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const val = v => Q(Math.round(v * 100), 100);
  const ex = (kind, what, whatAr, q, v, traps, hint) => {
    const seen = [v];
    traps = traps.filter(([t]) => t >= 0 && !seen.includes(t) && seen.push(t)).map(([t, f, a]) => [[val(t)], f, a]);
    return { kind, what, whatAr, q, v, ans: [val(v)], traps, hint, dec: num(v) };
  };
  /* un nombre de demi-centimètres entre a et b */
  const len = (r, a, b) => int(r, a * 2, b * 2) / 2;

  const sym = [
    r => { const d = len(r, 2, 9);
      return ex('Distance à l’axe', 'A′ est le symétrique de A par rapport à (Δ). Combien mesure AA′ ?', 'ما هو طول AA′؟', `A est à ${num(d)} cm de (Δ)`, 2 * d,
        [[d, 'AA′ traverse l’axe : il y a la même distance des deux côtés.', 'AA′ يقطع المحور: نفس المسافة من الجهتين.']], ['(Δ) est la médiatrice de [AA′].', 'المحور هو واسط [AA′].']); },
    r => { const d = len(r, 2, 9);
      return ex('Retour à l’axe', 'A′ est le symétrique de A par rapport à (Δ). À quelle distance de (Δ) se trouve A ?', 'ما المسافة بين A والمحور؟', `AA′ = ${num(2 * d)} cm`, d,
        [[2 * d, 'C’est la distance de A à A′. L’axe est au milieu.', 'هذا طول AA′ والمحور في المنتصف.'], [4 * d, 'Il faut diviser par 2, pas multiplier.', 'نقسم على 2 ولا نضرب.']], ['L’axe coupe [AA′] en son milieu.', 'المحور يقطع [AA′] في منتصفه.']); },
    r => { const ab = len(r, 3, 12), d = len(r, 1, 6);
      return ex('Longueurs', 'A′ et B′ sont les symétriques de A et B par rapport à (Δ). Calcule A′B′.', 'احسب A′B′', `AB = ${num(ab)} cm ; A est à ${num(d)} cm de (Δ)`, ab,
        [[2 * ab, 'La symétrie conserve les longueurs : rien ne double.', 'التماثل يحافظ على المسافات.'], [ab + 2 * d, 'La distance à l’axe ne change pas la longueur du segment.', 'المسافة إلى المحور لا تغيّر طول القطعة.']], ['Une figure et sa symétrique sont superposables.', 'الشكل ومماثله قابلان للتطابق.']); },
    r => { const a = int(r, 25, 155); if (a === 90) return sym[3](r);
      return ex('Angles', 'A′B′C′ est le symétrique de l’angle ABC par rapport à (Δ). Que mesure-t-il, en degrés ?', 'ما قياس الزاوية A′B′C′ بالدرجة؟', `angle ABC = ${a}°`, a,
        [[180 - a, 'La symétrie conserve les angles : on ne prend pas le supplément.', 'التماثل يحافظ على قياس الزوايا.'], [360 - a, 'L’image se retourne, mais l’angle garde sa mesure.', 'الشكل ينقلب وقياس الزاوية لا يتغير.']], ['Longueurs et angles sont conservés.', 'المسافات والزوايا محفوظة.']); },
  ];

  const mid = [
    r => { const bc = len(r, 4, 20);
      return ex('La moitié', 'M et N sont les milieux de [AB] et [AC]. Calcule MN.', 'احسب MN', `BC = ${num(bc)} cm`, bc / 2,
        [[2 * bc, 'MN est plus court que BC : on divise par 2.', 'MN أقصر من BC: نقسم على 2.'], [bc, 'MN n’est pas égal à BC : il en vaut la moitié.', 'MN يساوي نصف BC.']], ['MN est la moitié de BC.', 'MN نصف BC.']); },
    r => { const mn = len(r, 2, 11);
      return ex('Le double', 'M et N sont les milieux de [AB] et [AC]. Calcule BC.', 'احسب BC', `MN = ${num(mn)} cm`, 2 * mn,
        [[mn / 2, 'BC est le grand côté : on multiplie par 2.', 'BC هو الأكبر: نضرب في 2.'], [mn, 'BC vaut le double de MN.', 'BC ضعف MN.']], ['BC = 2 × MN.', 'BC = 2 × MN.']); },
    r => { const ac = len(r, 4, 18);
      return ex('La réciproque', 'M est le milieu de [AB], N est sur [AC] et (MN) // (BC). Calcule AN.', 'احسب AN', `AC = ${num(ac)} cm`, ac / 2,
        [[ac, 'N n’est pas C : la parallèle coupe [AC] en son milieu.', 'المستقيم الموازي يقطع [AC] في منتصفه.'], [2 * ac, 'AN est une partie de [AC].', 'AN جزء من [AC].']], ['La parallèle passant par un milieu coupe l’autre côté en son milieu.', 'الموازي المار من منتصف ضلع يقطع الآخر في منتصفه.']); },
    r => { const a = int(r, 3, 8) * 2, b = a + int(r, 1, 4), c = b + int(r, 0, a - 1), p = (a + b + c) / 2;
      return ex('Le petit triangle', 'On joint les milieux des trois côtés. Calcule le périmètre du triangle obtenu.', 'احسب محيط المثلث المحصل', `côtés : ${a} cm, ${b} cm, ${c} cm`, p,
        [[a + b + c, 'Chaque côté du petit triangle est la moitié d’un côté du grand.', 'كل ضلع في المثلث الصغير نصف ضلع من الكبير.'], [p / 2, 'On divise une seule fois par 2.', 'نقسم على 2 مرة واحدة.']], ['Applique la droite des milieux trois fois.', 'طبّق الخاصية ثلاث مرات.']); },
  ];

  const drt = [
    r => { const k = int(r, 2, 6), am = 3 * k;
      return ex('Vers le sommet', 'G est le centre de gravité, [AM] une médiane. Calcule AG.', 'احسب AG', `AM = ${am} cm`, 2 * k,
        [[k, 'C’est GM, le petit morceau. G est plus près du côté que du sommet.', 'هذه GM، القطعة الصغيرة.'], [am / 2, 'G n’est pas le milieu de la médiane : il est aux deux tiers depuis le sommet.', 'G ليست منتصف المتوسط.']], ['AG = 2/3 de AM.', 'AG يساوي ثلثي AM.']); },
    r => { const k = len(r, 1, 5);
      return ex('La médiane entière', 'G est le centre de gravité, [AM] une médiane. Calcule AM.', 'احسب AM', `GM = ${num(k)} cm`, 3 * k,
        [[2 * k, 'C’est AG. La médiane entière est AG + GM.', 'هذه AG، والمتوسط كله AG + GM.'], [1.5 * k, 'GM est le tiers de la médiane : on multiplie par 3.', 'GM ثلث المتوسط: نضرب في 3.']], ['GM = 1/3 de AM.', 'GM ثلث AM.']); },
    r => { const d = len(r, 3, 9);
      return ex('Le cercle circonscrit', 'O est le centre du cercle circonscrit au triangle ABC. Calcule OB + OC.', 'احسب OB + OC', `OA = ${num(d)} cm`, 2 * d,
        [[d, 'C’est OB seul. On demande OB + OC.', 'هذه OB وحدها.'], [3 * d, 'OB + OC ne compte que deux rayons.', 'المطلوب شعاعان فقط.']], ['OA = OB = OC : ce sont des rayons.', 'OA = OB = OC أشعة.']); },
    r => { const a = int(r, 15, 60) * 2;
      return ex('La bissectrice', 'I est le centre du cercle inscrit. Combien mesure l’angle ABI, en degrés ?', 'ما قياس الزاوية ABI؟', `angle ABC = ${a}°`, a / 2,
        [[a, '(BI) coupe l’angle en deux parties égales.', '(BI) تقسم الزاوية إلى نصفين.'], [2 * a, 'On divise par 2, on ne double pas.', 'نقسم على 2 ولا نضاعف.']], ['I est sur les bissectrices.', 'I تقع على المنصفات.']); },
  ];

  const cer = [
    r => { const h = int(r, 4, 20);
      return ex('La médiane', 'ABC est rectangle en A et O est le milieu de [BC]. Calcule OA.', 'احسب OA', `BC = ${h} cm`, h / 2,
        [[h, 'C’est toute l’hypoténuse. La médiane en mesure la moitié.', 'هذا طول الوتر كله، والمتوسط نصفه.'], [2 * h, 'On divise par 2, on ne double pas.', 'نقسم على 2 ولا نضاعف.']], ['OA = BC ÷ 2.', 'OA = BC ÷ 2.']); },
    r => { const m = len(r, 2, 9);
      return ex('L’hypoténuse', 'ABC est rectangle en A et O est le milieu de [BC]. Calcule BC.', 'احسب BC', `OA = ${num(m)} cm`, 2 * m,
        [[m, 'C’est la moitié de l’hypoténuse (OB). On demande BC en entier.', 'هذا نصف الوتر، والمطلوب BC كله.'], [m / 2, 'On multiplie par 2, on ne divise pas.', 'نضرب في 2.']], ['BC = 2 × OA.', 'BC = 2 × OA.']); },
    r => { const k = int(r, 1, 5);
      return ex('Le rayon', 'ABC est rectangle en A. Calcule le rayon de son cercle circonscrit.', 'احسب شعاع الدائرة المحيطة', `AB = ${3 * k} cm ; AC = ${4 * k} cm ; BC = ${5 * k} cm`, 2.5 * k,
        [[5 * k, 'C’est le diamètre : le rayon en est la moitié.', 'هذا هو القطر.'], [3.5 * k, 'On utilise l’hypoténuse, pas les côtés de l’angle droit.', 'نستعمل الوتر.']], ['Le diamètre est l’hypoténuse [BC].', 'القطر هو الوتر.']); },
    r => { const a = int(r, 20, 70);
      return ex('L’angle', 'M est sur le cercle de diamètre [AB], distinct de A et B. Combien mesure l’angle MAB, en degrés ?', 'ما قياس الزاوية MAB؟', `angle ABM = ${a}°`, 90 - a,
        [[180 - a, 'La somme des angles est 180°, et l’angle en M en prend déjà 90°.', 'الزاوية عند M تأخذ 90°.'], [90, '90° est l’angle en M, pas l’angle en A.', '90° هي الزاوية عند M.']], ['L’angle en M est droit.', 'الزاوية عند M قائمة.']); },
  ];

  const cos = [
    r => { const h = int(r, 4, 20);
      return ex('Le côté adjacent', 'ABC est rectangle en A, l’angle B mesure 60° et cos 60° = 0,5. Calcule AB.', 'احسب AB', `BC = ${h} cm`, h / 2,
        [[2 * h, 'AB est un côté de l’angle droit : il est plus court que l’hypoténuse.', 'AB أقصر من الوتر.'], [h, 'C’est l’hypoténuse elle-même.', 'هذا هو الوتر نفسه.']], ['AB = BC × cos B.', 'AB = BC × cos B.']); },
    r => { const k = int(r, 2, 8);
      return ex('La formule', 'ABC est rectangle en A et cos B = 0,8. Calcule AB.', 'احسب AB', `BC = ${5 * k} cm`, 4 * k,
        [[6.25 * k, 'On a divisé : ici on multiplie l’hypoténuse par le cosinus.', 'هنا نضرب ولا نقسم.'], [k, 'C’est BC − AB, pas AB.', 'هذا الفرق وليس AB.']], ['cos B = AB ÷ BC.', 'cos B = AB ÷ BC.']); },
    r => { const k = int(r, 2, 6), q = int(r, 1, 3);
      return ex('Le cosinus', 'ABC est rectangle en A. Calcule cos B (écris un nombre décimal).', 'احسب cos B', `AB = ${q * k} cm ; BC = ${4 * k} cm`, q / 4,
        [[4 / q, 'Un cosinus ne dépasse jamais 1 : c’est adjacent ÷ hypoténuse.', 'جيب التمام لا يتجاوز 1.'], [q * k, 'C’est la longueur AB. Le cosinus est un quotient.', 'هذا طول وليس خارجا.']], ['cos B = côté adjacent ÷ hypoténuse.', 'المحادي على الوتر.']); },
    r => { const a = int(r, 3, 12);
      return ex('L’hypoténuse', 'ABC est rectangle en A, l’angle B mesure 60° et cos 60° = 0,5. Calcule BC.', 'احسب BC', `AB = ${a} cm`, 2 * a,
        [[a / 2, 'L’hypoténuse est le plus long côté : on divise AB par 0,5.', 'الوتر هو الأطول: نقسم على 0,5.'], [a, 'BC ne peut pas être égal à AB.', 'BC لا يساوي AB.']], ['BC = AB ÷ cos B.', 'BC = AB ÷ cos B.']); },
  ];

  const tra = [
    r => { const d = int(r, 3, 15);
      return ex('La distance', 'La translation qui transforme A en B transforme M en M′. AB = ' + d + ' cm. Calcule MM′.', 'احسب MM′', `AB = ${d} cm`, d,
        [[2 * d, 'M parcourt exactement le même déplacement que A, pas le double.', 'M تقطع نفس المسافة.'], [d / 2, 'La translation ne partage rien en deux.', 'لا نقسم على 2.']], ['MM′ = AB.', 'MM′ = AB.']); },
    r => { const a = len(r, 2, 9), b = int(r, 3, 12);
      return ex('Le segment image', 'Par la translation qui transforme A en B, [MN] a pour image [M′N′]. Calcule M′N′.', 'احسب M′N′', `MN = ${num(a)} cm ; AB = ${b} cm`, a,
        [[a + b, 'La figure se déplace, elle ne s’allonge pas.', 'الشكل ينتقل ولا يطول.'], [b, 'AB est la longueur du déplacement, pas celle du segment.', 'AB هو طول الانتقال.']], ['Une translation conserve les longueurs.', 'الإزاحة تحافظ على المسافات.']); },
    r => { const a = int(r, 25, 150);
      return ex('L’angle', 'L’angle MNP a pour image l’angle M′N′P′ par une translation. Combien mesure M′N′P′, en degrés ?', 'ما قياس الزاوية M′N′P′؟', `angle MNP = ${a}°`, a,
        [[180 - a, 'La figure ne se retourne pas : l’angle reste le même.', 'الشكل لا ينقلب.'], [90, 'Rien ne rend cet angle droit.', 'لا شيء يجعلها قائمة.']], ['Une translation conserve les angles.', 'الإزاحة تحافظ على قياس الزوايا.']); },
    r => { const k = int(r, 2, 7);
      return ex('Le périmètre', 'A′B′C′ est l’image du triangle ABC par une translation. Calcule le périmètre de A′B′C′.', 'احسب محيط A′B′C′', `AB = ${3 * k} cm ; AC = ${4 * k} cm ; BC = ${5 * k} cm`, 12 * k,
        [[24 * k, 'Il n’y a qu’un triangle image, pas deux.', 'مثلث واحد فقط.'], [6 * k * k, 'C’est l’aire. On demande le périmètre.', 'هذه المساحة.']], ['Mêmes côtés, même périmètre.', 'نفس الأضلاع ونفس المحيط.']); },
  ];

  const prop = [
    r => { const x = int(r, 2, 15);
      return ex('L’échelle', 'Carte à l’échelle 1/200 000. Deux villes y sont séparées de ' + x + ' cm. Distance réelle en km ?', 'ما المسافة الحقيقية بالكيلومتر؟', `${x} cm sur la carte`, 2 * x,
        [[20 * x, '200 000 cm font 2 km, pas 20 km.', '200000 سنتيمتر = 2 كيلومتر.'], [x / 2, 'La distance réelle est plus grande : on multiplie.', 'نضرب ولا نقسم.']], ['1 cm ↔ 2 km.', '1 سم يمثل 2 كم.']); },
    r => { const x = int(r, 3, 16);
      return ex('Le plan', 'Sur un plan au 1/50, un mur mesure ' + x + ' cm. Longueur réelle en mètres ?', 'ما الطول الحقيقي بالمتر؟', `${x} cm sur le plan`, x / 2,
        [[50 * x, 'C’est la longueur en centimètres. Il faut des mètres.', 'هذا بالسنتيمتر.'], [5 * x, '50 cm font 0,5 m.', '50 سم = 0,5 م.']], ['1 cm ↔ 50 cm.', '1 سم يمثل 50 سم.']); },
    r => { const v = 5 * int(r, 8, 22), t = int(r, 2, 4);
      return ex('La vitesse', 'Un car parcourt ' + v * t + ' km en ' + t + ' h. Vitesse moyenne en km/h ?', 'ما السرعة المتوسطة؟', `d = ${v * t} km ; t = ${t} h`, v,
        [[v * t * t, 'On divise la distance par la durée.', 'نقسم المسافة على المدة.'], [v * t, 'C’est la distance, pas la vitesse.', 'هذه المسافة.']], ['v = d ÷ t.', 'v = d ÷ t.']); },
    r => { const k = 3 * int(r, 1, 4);
      return ex('La durée', 'À 90 km/h de moyenne, combien de minutes pour ' + 15 * k + ' km ?', 'كم دقيقة؟', `v = 90 km/h ; d = ${15 * k} km`, 10 * k,
        [[k / 6, 'C’est en heures : convertis en minutes.', 'هذا بالساعة.'], [15 * k, 'Ce serait vrai à 60 km par heure.', 'هذا عند 60 كم في الساعة.']], ['t = d ÷ v, puis × 60.', 't = d ÷ v ثم نضرب في 60.']); },
    r => { const u = int(r, 3, 9), a = int(r, 2, 6), b = a + int(r, 1, 6);
      return ex('La quatrième proportionnelle', a + ' tickets identiques coûtent ' + a * u + ' DH. Combien coûtent ' + b + ' tickets, en DH ?', 'ما ثمن التذاكر بالدرهم؟', `${a} tickets : ${a * u} DH`, b * u,
        [[a * u + (b - a), 'On n’ajoute pas le nombre de tickets au prix.', 'لا نضيف عدد التذاكر إلى الثمن.'], [a * u * b, 'Il faut d’abord le prix d’un seul ticket.', 'نحسب أولا ثمن تذكرة واحدة.']], ['Prix d’un ticket, puis multiplie.', 'ثمن تذكرة واحدة ثم نضرب.']); },
    r => { const p = 5 * int(r, 1, 8), v = 20 * int(r, 6, 11);
      return ex('Le pourcentage', 'Un article à ' + v + ' DH est soldé à ' + p + ' %. Quel est le montant de la remise, en DH ?', 'ما قيمة التخفيض بالدرهم؟', `${p} % de ${v} DH`, v * p / 100,
        [[v - v * p / 100, 'C’est le prix après la remise, pas la remise.', 'هذا الثمن بعد التخفيض.'], [p, 'Pour cent ne veut pas dire ' + p + ' DH.', 'النسبة المئوية ليست عدد الدراهم.']], ['Multiplie le prix par le pourcentage, puis divise par 100.', 'نضرب الثمن في النسبة ثم نقسم على 100.']); },
  ];

  const ord = [
    r => { const m = int(r, 2, 6), a = int(r, 2, 9), c = int(r, 1, 9);
      return ex('Même sens', 'On sait que x ≥ ' + a + '. Alors ' + m + 'x + ' + c + ' ≥ ?', 'أكمل', `x ≥ ${a}`, m * a + c,
        [[a + c, 'Il faut aussi multiplier la borne.', 'نضرب الحد أيضا.'], [m * a, 'Il manque l’addition.', 'بقي الجمع.']], ['Multiplie puis ajoute.', 'نضرب ثم نضيف.']); },
    r => { const m = int(r, 2, 7), a = int(r, 2, 9);
      return ex('Le signe moins', 'On sait que x ≤ −' + a + '. Alors −' + m + 'x ≥ ?', 'أكمل', `x ≤ −${a}`, m * a,
        [[a, 'La borne doit être multipliée aussi.', 'نضرب الحد أيضا.'], [m + a, 'On multiplie, on n’ajoute pas.', 'نضرب ولا نجمع.']], ['Multiplie les deux membres par le même nombre négatif : le sens change.', 'الضرب في عدد سالب يغير الاتجاه.']); },
    r => { const lo = int(r, 1, 4), hi = lo + int(r, 1, 4), m = int(r, 2, 4), c = m * hi + int(r, 1, 6);
      return ex('Le piège', 'On sait que ' + lo + ' < x < ' + hi + '. Complète l’encadrement : ? < −' + m + 'x + ' + c + '.', 'أتمم التأطير بالحد الأصغر', `${lo} < x < ${hi}`, c - m * hi,
        [[c - m * lo, 'Avec un nombre négatif, l’ordre se retourne : prends l’autre borne.', 'الترتيب ينقلب: خذ الحد الآخر.'], [c + m * lo, 'Le terme en x est négatif.', 'الحد سالب.']], ['La plus petite valeur vient de la plus grande valeur de x.', 'أصغر قيمة تأتي من أكبر x.']); },
    r => { const lo = int(r, 1, 4), hi = lo + int(r, 1, 4), m = int(r, 2, 5), c = int(r, 1, 9);
      return ex('L’encadrement', 'On sait que ' + lo + ' < x < ' + hi + '. Complète l’encadrement : ' + m + 'x + ' + c + ' < ?', 'أتمم التأطير بالحد الأكبر', `${lo} < x < ${hi}`, m * hi + c,
        [[m * lo + c, 'C’est la borne du bas.', 'هذا الحد الأدنى.'], [hi + c, 'Il faut multiplier par le coefficient.', 'نضرب في المعامل.']], ['Le nombre est positif : le sens reste.', 'العدد موجب: الاتجاه لا يتغير.']); },
  ];

  const statg = [
    r => { const a = int(r, 6, 16), b = int(r, 6, 16), c = int(r, 6, 16), d = int(r, 6, 16), s = a + b + c + d;
      return ex('La moyenne', 'Quelle est la moyenne des notes ' + a + ' ; ' + b + ' ; ' + c + ' ; ' + d + ' ?', 'ما المعدل؟', `${a} ; ${b} ; ${c} ; ${d}`, s / 4,
        [[s, 'C’est le total. Divise par le nombre de notes.', 'هذا المجموع.'], [(a + d) / 2, 'Il faut utiliser toutes les notes.', 'نستعمل جميع النقط.']], ['Total ÷ nombre de notes.', 'المجموع على العدد.']); },
    r => { const n = int(r, 1, 3), x = int(r, 6, 12), y = x + 2 * int(r, 1, 4);
      return ex('Les effectifs', 'La note ' + x + ' est obtenue ' + n + ' fois et la note ' + y + ' ' + (4 - n) + ' fois. Moyenne ?', 'ما المعدل؟', `${x} (× ${n}) ; ${y} (× ${4 - n})`, (n * x + (4 - n) * y) / 4,
        [[(x + y) / 2, 'Chaque note compte autant de fois que son effectif.', 'كل نقطة تحسب بعدد تكرارها.'], [n * x + (4 - n) * y, 'Divise par l’effectif total.', 'نقسم على الحصيص الكلي.']], ['Multiplie chaque note par son effectif.', 'نضرب كل نقطة في حصيصها.']); },
    r => { const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 2, 9);
      return ex('Le cumul', 'Les effectifs sont ' + a + ' ; ' + b + ' ; ' + c + '. Effectif cumulé de la deuxième valeur ?', 'ما الحصيص المتراكم للقيمة الثانية؟', `${a} ; ${b} ; ${c}`, a + b,
        [[b, 'On ajoute les effectifs précédents.', 'نضيف الحصيصات السابقة.'], [a + b + c, 'C’est l’effectif total.', 'هذا الحصيص الكلي.']], ['Additionne jusqu’à la valeur.', 'نجمع إلى غاية القيمة.']); },
    r => { const m = int(r, 10, 14), a = m + int(r, -2, 2), b = m + int(r, -2, 2), c = m + int(r, -2, 2);
      return ex('La note qui manque', 'Notes : ' + a + ' ; ' + b + ' ; ' + c + '. Quelle quatrième note donne une moyenne de ' + m + ' ?', 'ما النقطة الرابعة؟', `${a} ; ${b} ; ${c} ; ?`, 4 * m - a - b - c,
        [[m, 'La moyenne voulue n’est pas forcément la note à avoir.', 'المعدل ليس هو النقطة.']], ['Total voulu moins total actuel.', 'المجموع المطلوب ناقص الحالي.']); },
    r => { const n = int(r, 0, 1) ? 10 : 50, a = int(r, 2, 9);
      return ex('La fréquence', 'Une valeur a un effectif de ' + a + ' sur un effectif total de ' + n + '. Sa fréquence en % ?', 'ما التردد بالمئة؟', `${a} sur ${n}`, 100 * a / n,
        [[a, 'C’est l’effectif, pas la fréquence.', 'هذا الحصيص.'], [n, 'C’est l’effectif total.', 'هذا الحصيص الإجمالي.']], ['Effectif ÷ total, puis × 100.', 'الحصيص على الإجمالي ثم في 100.']); },
  ];

  const coneg = [
    r => { const c = int(r, 2, 6), h = 3 * int(r, 1, 4);
      return ex('La pyramide', 'Une pyramide à base carrée de côté ' + c + ' cm a une hauteur de ' + h + ' cm. Volume en cm³ ?', 'ما الحجم؟', `côté ${c} ; hauteur ${h}`, c * c * h / 3,
        [[c * c * h, 'C’est le volume du prisme. Prends le tiers.', 'هذا حجم الموشور.'], [c * h / 3, 'L’aire de la base est côté × côté.', 'مساحة القاعدة: الضلع في الضلع.']], ['V = (B × h) ÷ 3.', 'V = (B × h) ÷ 3.']); },
    r => { const v = int(r, 4, 30);
      return ex('Le prisme', 'Un prisme contient ' + 3 * v + ' cm³. Volume de la pyramide de même base et de même hauteur ?', 'ما حجم الهرم؟', `prisme : ${3 * v} cm³`, v,
        [[9 * v, 'La pyramide est plus petite que le prisme.', 'الهرم أصغر من الموشور.'], [1.5 * v, 'Ce n’est pas la moitié : c’est le tiers.', 'الثلث وليس النصف.']], ['Divise par 3.', 'نقسم على 3.']); },
    r => { const rr = int(r, 2, 6), h = 3 * int(r, 1, 4);
      return ex('Le cône', 'Un cône a pour rayon ' + rr + ' cm et pour hauteur ' + h + ' cm. Son volume est k × π. Que vaut k ?', 'ما قيمة k؟', `r = ${rr} ; h = ${h}`, rr * rr * h / 3,
        [[rr * rr * h, 'N’oublie pas le tiers.', 'لا تنس الثلث.'], [2 * rr * h / 3, 'L’aire du disque est π × r × r.', 'مساحة القرص: π في r في r.']], ['V = (π × r × r × h) ÷ 3.', 'V = (π × r × r × h) ÷ 3.']); },
    r => { const B = int(r, 4, 20), h = 3 * int(r, 1, 4);
      return ex('La hauteur', 'Une pyramide a un volume de ' + B * h / 3 + ' cm³ et une base de ' + B + ' cm². Hauteur en cm ?', 'ما الارتفاع؟', `V = ${B * h / 3} ; B = ${B}`, h,
        [[h / 3, 'Il faut d’abord multiplier le volume par 3.', 'نضرب الحجم في 3 أولا.']], ['h = 3 × V ÷ B.', 'h = 3 × V ÷ B.']); },
    r => { const c = int(r, 3, 9), f = 2 * int(r, 3, 6);
      return ex('L’aire latérale d’une pyramide', 'Pyramide à base carrée de côté ' + c + ' cm. Chaque face latérale a une hauteur de ' + f + ' cm. Aire latérale en cm² ?', 'ما المساحة الجانبية؟', `côté ${c} ; face ${f}`, 2 * c * f,
        [[c * f / 2, 'C’est une seule face. Il y en a quatre.', 'هذا وجه واحد، وهناك أربعة.'], [4 * c * f, 'L’aire d’un triangle se divise par 2.', 'مساحة المثلث تقسم على 2.']], ['4 × (côté × hauteur de face ÷ 2).', 'أربعة مثلثات.']); },
    r => { const rr = int(r, 2, 5), s = rr + int(r, 2, 6);
      return ex('L’aire latérale d’un cône', 'Un cône a un rayon de ' + rr + ' cm et une génératrice g de ' + s + ' cm. Son aire latérale est k × π. Que vaut k ?', 'ما قيمة k؟', `r = ${rr} ; g = ${s}`, rr * s,
        [[rr * rr, 'C’est la base. Il faut r × g.', 'هذه القاعدة.'], [2 * rr * s, 'La formule est π × r × g.', 'القانون: π في r في g.']], ['π × r × g.', 'π في r في g.']); },
  ];

  /* axes du labo : un point et une direction */
  const AXES = { v: { d: [0, 1], f: p => [-p[0], p[1]] }, h: { d: [1, 0], f: p => [p[0], -p[1]] }, o: { d: [1, 1], f: p => [p[1], p[0]] } };
  /* pourquoi p n'est pas le symétrique de a ? '' si c'est juste */
  const diagnose = (axis, a, p) => {
    const { d, f } = AXES[axis], t = f(a);
    if (p[0] === t[0] && p[1] === t[1]) return '';
    if (p[0] === a[0] && p[1] === a[1]) return 'same';
    const off = d[0] * d[1] ? (p[0] + a[0]) - (p[1] + a[1]) : d[0] ? p[1] + a[1] : p[0] + a[0];   /* milieu hors de l'axe */
    const slant = (p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1];                                     /* (AA') non perpendiculaire */
    return slant ? 'perp' : off ? 'dist' : '';
  };
  const sub2 = (p, q) => [p[0] - q[0], p[1] - q[1]], len2 = u => Math.hypot(u[0], u[1]), mil = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const cross = (p, u, q, v) => { const d = u[0] * v[1] - u[1] * v[0], w = sub2(q, p), t = (w[0] * v[1] - w[1] * v[0]) / d; return [p[0] + t * u[0], p[1] + t * u[1]]; };
  const center = (f, A, B, C) => {
    const V = [[A, B, C], [B, C, A], [C, A, B]], n = v => num(Math.round(v * 10) / 10), line = s => `<p>${s}</p>`;
    const far = (p, u) => { const k = 14 / len2(u); return [[p[0] - u[0] * k, p[1] - u[1] * k], [p[0] + u[0] * k, p[1] + u[1] * k]]; };
    if (f === 'med') {
      const L = V.map(([, q, s]) => [mil(q, s), [-(s[1] - q[1]), s[0] - q[0]]]), P = cross(...L[0], ...L[1]), r = len2(sub2(P, A));
      return { P, r, lines: L.map(l => far(...l)), info: line(`centre du cercle circonscrit : OA = OB = OC ≈ ${n(r)} cm`) };
    }
    if (f === 'bis') {
      const a = len2(sub2(B, C)), b = len2(sub2(C, A)), c = len2(sub2(A, B)), t = a + b + c, P = [(a * A[0] + b * B[0] + c * C[0]) / t, (a * A[1] + b * B[1] + c * C[1]) / t];
      const r = Math.abs(P[1] - B[1]);
      return { P, r, lines: V.map(([p, q, s]) => [p, cross(p, sub2(P, p), q, sub2(s, q))]), info: line(`centre du cercle inscrit : à ≈ ${n(r)} cm des trois côtés`) };
    }
    if (f === 'mdn') {
      const P = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], m = mil(B, C);
      return { P, r: 0, lines: V.map(([p, q, s]) => [p, mil(q, s)]), info: line(`centre de gravité : AG ≈ ${n(len2(sub2(A, P)))} cm et AM ≈ ${n(len2(sub2(A, m)))} cm`) };
    }
    const H = V.map(([p, q, s]) => [p, [-(s[1] - q[1]), s[0] - q[0]]]), P = cross(...H[0], ...H[1]);
    return { P, r: 0, lines: H.map(l => far(...l)), info: line('orthocentre : le point commun aux trois hauteurs') };
  };
  // angle AMB (degrés) pour AB = 10, M à la distance r du milieu O, tourné de t degrés
  const angle = (r, t) => { const x = r * Math.cos(t * Math.PI / 180), y = r * Math.sin(t * Math.PI / 180), u = [-5 - x, -y], v = [5 - x, -y];
    return Math.acos((u[0] * v[0] + u[1] * v[1]) / (len2(u) * len2(v))) * 180 / Math.PI; };
  return { angle, center, G: { sym, mid, drt, cer, cos, tra, prop, ord, stat: statg, cone: coneg }, AXES, diagnose, num };
})(typeof QG !== 'undefined' ? QG : require('./q.js'));
if (typeof module !== 'undefined') module.exports = GEOG;

if (typeof window !== 'undefined') window.GEO = ({ $, $$, toast, finish, pic, spark }, K) => {
  const { tx, bi, why, head } = K, { AXES, diagnose, num, G } = GEOG;
  const slider = (id, label, min, max, val) => `<label class="sl">${label} <input type="range" id="${id}" min="${min}" max="${max}" step="1" value="${val}"><b id="v${id}"></b></label>`;
  const NOTE = 'Écris seulement le nombre, par exemple <b>7,5</b>.';

  /* ---- labo symétrie : placer l'image sur le quadrillage ---- */
  const U = 30, X = x => 180 + x * U, Y = y => 180 - y * U;
  const dot = (p, cls, name) => `<circle class="${cls}" cx="${X(p[0])}" cy="${Y(p[1])}" r="7"/><text x="${X(p[0])}" y="${Y(p[1]) - 11}">${name}</text>`;
  const miroir = el => {
    const box = head(el, 'Place l’image', 'ضع المماثل');
    const R = [{ axis: 'v', a: [-3, 2], s: [1, -2], f: 'L’axe est vertical.', ar: 'المحور رأسي.' }, { axis: 'h', a: [2, 3], s: [-2, -1], f: 'L’axe est horizontal.', ar: 'المحور أفقي.' }, { axis: 'o', a: [-1, 3], s: [-3, -2], f: 'L’axe est penché. Attention au piège.', ar: 'المحور مائل، انتبه للفخ.' }];
    const WHY = {
      same: ['A est resté sur place : seuls les points de (Δ) sont leur propre image.', 'بقيت A في مكانها: فقط نقط المحور تبقى ثابتة.'],
      perp: ['La droite (AA′) doit être perpendiculaire à (Δ).', 'يجب أن يكون (AA′) عمودياً على المحور.'],
      dist: ['La direction est bonne, mais pas la distance : (Δ) doit passer par le milieu de [AA′].', 'الاتجاه صحيح والمسافة خاطئة: المحور يمر من منتصف [AA′].'],
    };
    let k = 0;
    const load = () => {
      const { axis, a, s, f, ar } = R[k];
      box.innerHTML = `${bi(`${k + 1} / 3. ${f} Déplace A′ jusqu’au symétrique de A par rapport à (Δ).`, `${ar} حرّك A′ إلى مماثل A بالنسبة للمحور.`)}<div id="fig"></div>${slider('x', '↔', -5, 5, s[0])}${slider('y', '↕', -5, 5, s[1])}<div class="row" id="vr"><button type="button" class="primary" id="ck">Vérifier</button></div><div id="fb" aria-live="polite"></div>`;
      const draw = ok => {
        const p = [+$('#x', box).value, +$('#y', box).value], d = AXES[axis].d, m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2];
        $('#vx', box).textContent = String(p[0]).replace('-', '−'); $('#vy', box).textContent = String(p[1]).replace('-', '−');
        const grid = Array.from({ length: 11 }, (_, i) => `M${X(i - 5)} ${Y(5)}V${Y(-5)}M${X(-5)} ${Y(i - 5)}H${X(5)}`).join('');
        let mark = '';
        if (ok) {
          const u = [d[0] / Math.hypot(...d), d[1] / Math.hypot(...d)], n = [(a[0] - p[0]), (a[1] - p[1])], l = Math.hypot(...n), v = [n[0] / l, n[1] / l], s = .35;
          const P = (i, j) => `${X(m[0] + i * u[0] * s + j * v[0] * s)} ${Y(m[1] + i * u[1] * s + j * v[1] * s)}`;
          const tick = t => { const c = [a[0] + t * (p[0] - a[0]), a[1] + t * (p[1] - a[1])]; return `M${X(c[0] - u[0] * .25)} ${Y(c[1] - u[1] * .25)}L${X(c[0] + u[0] * .25)} ${Y(c[1] + u[1] * .25)}`; };
          mark = `<path class="dash" d="M${X(a[0])} ${Y(a[1])}L${X(p[0])} ${Y(p[1])}"/><path class="s" d="M${P(1, 0)}L${P(1, 1)}L${P(0, 1)}${tick(.25)}${tick(.75)}"/>`;
        }
        $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 360" role="img" aria-label="Quadrillage, l’axe (Δ), le point A et le point A′"><path class="g" d="${grid}"/><path class="axis" d="M${X(-5 * d[0])} ${Y(-5 * d[1])}L${X(5 * d[0])} ${Y(5 * d[1])}"/><text x="${d[0] * d[1] ? X(4.4) : d[0] ? X(4.6) : X(.6)}" y="${d[0] * d[1] ? Y(3.6) : d[0] ? Y(.4) : Y(4.5)}">(Δ)</text>${mark}${dot(a, 'orig', 'A')}${dot(p, 'img', 'A′')}</svg>`;
        return p;
      };
      $$('input', box).forEach(i => i.oninput = () => { $('#fb', box).innerHTML = ''; draw(false); });
      $('#ck', box).onclick = () => {
        const code = diagnose(axis, a, draw(false));
        if (code) { $('#fb', box).innerHTML = why(false, ...WHY[code]); return; }
        draw(true); $$('input, #ck', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = `${why(true, '(Δ) est la médiatrice de [AA′] : elle est perpendiculaire à (AA′) et passe par son milieu.', 'المحور هو واسط [AA′]: عمودي عليه ويمر من منتصفه.')}<div class="row"><button type="button" class="${k < 2 ? 'primary' : ''}" id="nc">${k < 2 ? 'Axe suivant' : 'Recommencer les trois axes'}</button></div>`;
        if (k === 2) finish(1);
        $('#nc', box).onclick = () => { k = (k + 1) % 3; load(); };
      };
      draw(false);
    };
    load();
  };

  /* ---- labo milieux : M sur [AB], N sur [AC] ---- */
  const milieux = el => {
    const box = head(el, 'Deux points qui glissent', 'نقطتان تنزلقان'), got = new Set(); box.classList.add('ml');
    const ms = [['Mets M et N sur ½, puis fais bouger A de 3 crans : MN change-t-il ?', 'ضع M و N على ½ ثم حرّك A بثلاث درجات: هل يتغير MN؟'], ['Obtiens (MN) parallèle à (BC) avec MN plus long que la moitié de BC.', 'اجعل (MN) موازياً و MN أطول من نصف BC.'], ['Garde M au milieu et casse le parallélisme.', 'أبق M في المنتصف وأفسد التوازي.']];
    box.innerHTML = `${bi('BC = 8 cm. Règle M et N : ½ est le milieu, 3/10 veut dire aux trois dixièmes du côté en partant de A. Déforme le triangle avec A.', 'غيّر موضعي M و N انطلاقاً من A: ½ هو المنتصف. ثم غيّر شكل المثلث. طول BC هو 8 cm.')}<div id="fig"></div>${slider('m', 'M', 1, 9, 3)}${slider('n', 'N', 1, 9, 7)}${slider('x', 'A ↔', 1, 7, 3)}${slider('y', 'A ↕', 3, 6, 5)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    let from = null;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const [tm, tn, ax, ay] = ['m', 'n', 'x', 'y'].map(i => +$('#' + i, box).value);
      const A = [ax, ay], B = [0, 0], C = [8, 0], on = (P, t) => [A[0] + (P[0] - A[0]) * t / 10, A[1] + (P[1] - A[1]) * t / 10], M = on(B, tm), N = on(C, tn);
      const mn = Math.hypot(N[0] - M[0], N[1] - M[1]), par = tm === tn, S = p => `${20 + p[0] * 40} ${270 - p[1] * 40}`, T = (p, s, dx, dy) => `<text x="${20 + p[0] * 40 + dx}" y="${270 - p[1] * 40 + dy}">${s}</text>`;
      $('#vm', box).textContent = tm === 5 ? '½' : `${tm}/10`; $('#vn', box).textContent = tn === 5 ? '½' : `${tn}/10`; $('#vx', box).textContent = ax; $('#vy', box).textContent = ay;
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 295" role="img" aria-label="Triangle ABC et le segment [MN]"><path class="s" d="M${S(B)}L${S(A)}L${S(C)}"/><path class="base" d="M${S(B)}L${S(C)}"/><path class="seg" d="M${S(M)}L${S(N)}"/><circle class="orig" cx="${20 + M[0] * 40}" cy="${270 - M[1] * 40}" r="6"/><circle class="orig" cx="${20 + N[0] * 40}" cy="${270 - N[1] * 40}" r="6"/>${T(A, 'A', 0, -9)}${T(B, 'B', -8, 18)}${T(C, 'C', 8, 18)}${T(M, 'M', -15, 4)}${T(N, 'N', 15, 4)}</svg>`;
      $('#e', box).innerHTML = `${K.mx(`MN ${Math.abs(mn * 10 - Math.round(mn * 10)) > 1e-9 ? '≈' : '='} ${String(Math.round(mn * 10) / 10).replace('.', ',')} cm`)}<p>${par ? '(MN) est parallèle à (BC)' : '(MN) n’est pas parallèle à (BC)'}</p>`;
      if (!touched) return;
      if (tm === 5 && tn === 5) { if (!from) from = A; else if (Math.abs(ax - from[0]) + Math.abs(ay - from[1]) >= 3) tick(0); } else from = null;
      if (par && tm > 5) tick(1);
      if (tm === 5 && !par) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : les quatre familles de droites ---- */
  const droites = el => {
    const box = head(el, 'La machine aux quatre droites', 'آلة المستقيمات الأربعة');
    const FAM = [['med', 'Médiatrices', 'الواسطات'], ['bis', 'Bissectrices', 'المنصفات'], ['mdn', 'Médianes', 'المتوسطات'], ['hau', 'Hauteurs', 'الارتفاعات']];
    const ms = [['Avec les médiatrices, fais sortir leur point du triangle.', 'بالواسطات، أخرج نقطة تلاقيها من المثلث.'], ['Avec les médiatrices, pose ce point exactement sur un côté.', 'بالواسطات، ضع النقطة على أحد الأضلاع بالضبط.'], ['Rends AB = AC, puis regarde les quatre familles : que font les points ?', 'اجعل AB = AC ثم شاهد الأربعة: ماذا تلاحظ؟']];
    let f = 'med'; const got = new Set(), seen = new Set();
    const DEF = { med: ['Médiatrice : perpendiculaire à un côté, en son milieu.', 'الواسط: عمودي على ضلع في منتصفه.'], bis: ['Bissectrice : partage un angle en deux angles égaux.', 'المنصف: يقسم الزاوية إلى متقايستين.'], mdn: ['Médiane : joint un sommet au milieu du côté opposé.', 'المتوسط: يصل رأساً بمنتصف الضلع المقابل.'], hau: ['Hauteur : passe par un sommet, perpendiculaire au côté opposé.', 'الارتفاع: يمر من رأس عمودياً على الضلع المقابل.'] };
    box.innerHTML = `${bi('Choisis une famille de droites, puis déplace le sommet A. BC = 8 cm.', 'اختر نوع المستقيمات ثم حرك الرأس A.')}<div class="row fam">${FAM.map(([k, fr, ar]) => `<button type="button" data-f="${k}">${fr} <span class="ar keep">${ar}</span></button>`).join('')}</div><div id="fig"></div>${slider('x', 'A ↔', 0, 8, 2)}${slider('y', 'A ↕', 3, 6, 5)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const x = +$('#x', box).value, y = +$('#y', box).value, A = [x, y], B = [0, 0], C = [8, 0];
      const { P, lines, r, info } = GEOG.center(f, A, B, C), S = p => `${60 + p[0] * 30} ${230 - p[1] * 30}`;
      const T = (p, s, dx, dy) => `<text x="${60 + p[0] * 30 + dx}" y="${230 - p[1] * 30 + dy}">${s}</text>`;
      $('#vx', box).textContent = x; $('#vy', box).textContent = y;
      $$('[data-f]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 -14 360 414" role="img" aria-label="Triangle ABC, trois droites et leur point commun">${r ? `<circle class="circ" cx="${60 + P[0] * 30}" cy="${230 - P[1] * 30}" r="${r * 30}"/>` : ''}${lines.map(([p, q]) => `<path class="dash" d="M${S(p)}L${S(q)}"/>`).join('')}<path class="s" d="M${S(A)}L${S(B)}L${S(C)}Z"/><circle class="img" cx="${60 + P[0] * 30}" cy="${230 - P[1] * 30}" r="7"/>${T(A, 'A', 0, -10)}${T(B, 'B', -14, 6)}${T(C, 'C', 14, 6)}</svg>`;
      $('#e', box).innerHTML = bi(...DEF[f]) + info;
      if (!touched) return;
      if (f === 'med' && P[1] < -1e-9) tick(0);
      if (f === 'med' && (x === 0 || x === 8 || (x - 4) ** 2 + y * y === 16)) tick(1);
      if (x === 4) { seen.add(f); if (seen.size === 4) tick(2); } else seen.clear();
    };
    $$('[data-f]', box).forEach(b => b.onclick = () => { f = b.dataset.f; draw(true); });
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : l’équerre et le cercle ---- */
  const equerre = el => {
    const box = head(el, 'L’équerre et les deux clous', 'الكوس والمسماران');
    const ms = [['Rends l’angle en M plus grand que 90°.', 'اجعل الزاوية عند M أكبر من 90°.'], ['Rends l’angle en M plus petit que 90°.', 'اجعل الزاوية عند M أصغر من 90°.'], ['Trouve trois positions différentes où l’angle en M est droit.', 'جد ثلاثة مواضع مختلفة تكون فيها الزاوية قائمة.']];
    const got = new Set(), dots = new Map(), far = [];
    box.innerHTML = `${bi('A et B sont fixes, AB = 10 cm, O est leur milieu. Déplace le point M.', 'A و B ثابتان و O منتصف [AB]. حرك النقطة M.')}<div id="fig"></div>${slider('t', 'M ↻', 10, 170, 40)}<label class="sl">OM <input type="range" id="r" min="2" max="8" step="0.5" value="5"><b id="vr"></b></label><div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const t = +$('#t', box).value, r = +$('#r', box).value, c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180);
      const x = 180 + r * 20 * c, y = 190 - r * 20 * s, angle = Math.round(GEOG.angle(r, t)), droit = r === 5;
      if (touched && droit) { dots.set(t, [x, y]); if (far.every(u => Math.abs(u - t) >= 20)) far.push(t); }
      $('#vt', box).textContent = t + '°'; $('#vr', box).textContent = num(r) + ' cm';
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 215" role="img" aria-label="Triangle AMB et les positions de M où l’angle est droit">${got.has(2) ? '<path class="circ" d="M80 190A100 100 0 0 1 280 190"/>' : ''}${[...dots.values()].map(p => `<circle class="img" cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('')}<path class="s" d="M80 190L${x} ${y}L280 190Z"/><path class="dash" d="M180 190L${x} ${y}"/><circle class="img" cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${y - 11}">M</text><text x="68" y="208">A</text><text x="180" y="208">O</text><text x="292" y="208">B</text></svg>`;
      $('#e', box).innerHTML = `<p>angle AMB ≈ <b>${angle}°</b> ; OM = ${num(r)} cm ; AB ÷ 2 = 5 cm</p>`;
      if (!touched) return;
      if (angle > 90) tick(0);
      if (angle < 90) tick(1);
      if (far.length >= 3 && !got.has(2)) { tick(2); draw(false); }
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : l’échelle des pompiers ---- */
  const echelle = el => {
    const box = head(el, 'L’échelle des pompiers', 'سلم رجال المطافئ');
    const ms = [['Garde le même angle et essaie trois longueurs d’échelle.', 'احتفظ بنفس الزاوية وجرب ثلاثة أطوال.'], ['Pose le pied à une distance égale à la moitié de l’échelle.', 'ضع رجل السلم على بعد يساوي نصف طوله.'], ['Rends le quotient plus grand que 0,9.', 'اجعل الخارج أكبر من 0,9.']];
    const got = new Set(), seen = new Map();
    box.innerHTML = `${bi('Change l’angle et la longueur. Regarde le quotient distance ÷ échelle.', 'غير الزاوية والطول وراقب الخارج: البعد على طول السلم.')}<div id="fig"></div>${slider('g', 'angle', 10, 80, 40)}${slider('l', 'échelle', 4, 12, 10)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const t = +$('#g', box).value, l = +$('#l', box).value, k = Math.cos(t * Math.PI / 180), d = l * k, h = l * Math.sin(t * Math.PI / 180);
      const W = 300, G = 280, x = W - d * 22, y = G - h * 22;
      $('#vg', box).textContent = t + '°'; $('#vl', box).textContent = l + ' m';
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 305" role="img" aria-label="Une échelle appuyée contre un mur"><path d="M20 ${G}H340M${W} ${G}V10" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M${x} ${G}L${W} ${y}" stroke="var(--u)" stroke-width="7"/><path class="seg" d="M${x} ${G}H${W}"/><circle class="img" cx="${x}" cy="${G}" r="6"/><text x="${x + 30}" y="${G - 8}">${t}°</text><text x="${(x + W) / 2}" y="${G + 20}">${num(d)} m</text></svg>`;
      $('#e', box).innerHTML = `<p>distance ÷ échelle = ${num(d)} ÷ ${l} ≈ <b>${num(k)}</b></p>`;
      if (!touched) return;
      if (!seen.has(t)) seen.set(t, new Set());
      seen.get(t).add(l);
      if (seen.get(t).size >= 3) tick(0);
      if (t === 60) tick(1);
      if (k > 0.9) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : la machine à translation ---- */
  const glisse = el => {
    const box = head(el, 'La machine à translation', 'آلة الإزاحة');
    const ms = [['Pose le triangle exactement sur le triangle en pointillés.', 'ضع المثلث فوق المثلث المتقطع بالضبط.'], ['Fais parcourir exactement 5 carreaux à chaque sommet, en biais.', 'اجعل كل رأس يقطع 5 مربعات بالضبط، بشكل مائل.'], ['Trouve le déplacement qui ne change rien.', 'جد الانتقال الذي لا يغير شيئا.']];
    const got = new Set(), T = [[1, 1], [4, 1], [1, 3]], S = (x, y) => `${20 + x * 28} ${216 - y * 28}`;
    const tri = (dx, dy) => `M${T.map(p => S(p[0] + dx, p[1] + dy)).join('L')}Z`;
    box.innerHTML = `${bi('Choisis le déplacement : il agit sur les trois sommets à la fois.', 'اختر الانتقال: يؤثر على الرؤوس الثلاثة معا.')}<div id="fig"></div>${slider('x', '→', -1, 8, 2)}${slider('y', '↑', -1, 5, 0)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const dx = +$('#x', box).value, dy = +$('#y', box).value, d = Math.hypot(dx, dy);
      $('#vx', box).textContent = dx; $('#vy', box).textContent = dy;
      const grid = [...Array(13)].map((_, i) => `M${S(i, 0)}L${S(i, 8 - 1)}`).join('') + [...Array(8)].map((_, j) => `M${S(0, j)}L${S(12, j)}`).join('');
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 -8 370 260" role="img" aria-label="Triangle et son image par la translation"><path class="g" d="${grid}"/><path class="dash" d="${tri(6, 3)}"/><path class="s" d="${tri(0, 0)}"/><path class="base" d="${tri(dx, dy)}"/>${d ? T.map(p => `<path class="seg" d="M${S(...p)}L${S(p[0] + dx, p[1] + dy)}"/><circle class="img" cx="${20 + (p[0] + dx) * 28}" cy="${216 - (p[1] + dy) * 28}" r="5"/>`).join('') : ''}</svg>`;
      $('#e', box).innerHTML = `<p>chaque sommet parcourt ≈ <b>${num(d)}</b> carreaux</p>`;
      if (!touched) return;
      if (dx === 6 && dy === 3) tick(0);
      if (Math.abs(d - 5) < 1e-9 && dx && dy) tick(1);
      if (!dx && !dy) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : distance, durée, vitesse ---- */
  const route = el => {
    const box = head(el, 'La route en points', 'الطريق بالنقط');
    const ms = [['Obtiens une vitesse de 80 km/h.', 'احصل على سرعة 80 كيلومتر في الساعة.'], ['Obtiens 80 km/h avec trois durées différentes.', 'احصل على 80 بثلاث مدد مختلفة.'], ['Obtiens une vitesse plus petite que 40 km/h.', 'احصل على سرعة أقل من 40.']];
    const got = new Set(), pts = new Map();
    box.innerHTML = `${bi('Choisis la durée et la distance. Chaque vitesse de 80 km/h laisse un point.', 'اختر المدة والمسافة. كل سرعة تساوي 80 تترك نقطة.')}<div id="fig"></div><label class="sl wide">durée <input type="range" id="t" min="0.5" max="4" step="0.5" value="2"><b id="vt"></b></label><label class="sl wide">distance <input type="range" id="d" min="20" max="320" step="20" value="100"><b id="vd"></b></label><div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const t = +$('#t', box).value, d = +$('#d', box).value, v = d / t, X = a => 45 + a * 72, Y = a => 200 - a * 0.55;
      if (touched && v === 80) pts.set(t, d);
      $('#vt', box).textContent = num(t) + ' h'; $('#vd', box).textContent = d + ' km';
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 225" role="img" aria-label="Distance en fonction de la durée"><path class="g" d="${[1, 2, 3, 4].map(a => `M${X(a)} 200V20`).join('')}${[80, 160, 240, 320].map(a => `M45 ${Y(a)}H335`).join('')}"/><path class="s" d="M45 15V200H340"/>${got.has(1) ? `<path class="base" d="M45 200L${X(4)} ${Y(320)}"/>` : ''}<path class="dash" d="M45 200L${X(t)} ${Y(d)}"/>${[...pts].map(p => `<circle class="img" cx="${X(p[0])}" cy="${Y(p[1])}" r="5"/>`).join('')}<circle class="orig" cx="${X(t)}" cy="${Y(d)}" r="7"/>${[1, 2, 3, 4].map(a => `<text x="${X(a)}" y="217">${a} h</text>`).join('')}${[160, 320].map(a => `<text x="24" y="${Y(a) + 4}">${a}</text>`).join('')}</svg>`;
      $('#e', box).innerHTML = `<p>v = ${d} ÷ ${num(t)} ≈ <b>${num(v)}</b> km/h</p>`;
      if (!touched) return;
      if (v === 80) tick(0);
      if (pts.size >= 3 && !got.has(1)) { tick(1); draw(false); }
      if (v < 40) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : le miroir des inégalités ---- */
  const ineq = el => {
    const box = head(el, 'Le miroir des inégalités', 'مرآة المتفاوتات');
    const ms = [['Inverse l’ordre avec des images écartées d’au moins 6.', 'اقلب الترتيب بصورتين بينهما 6 على الأقل.'], ['Avec a différent de b, obtiens deux images égales.', 'a و b مختلفان: اجعل الصورتين متساويتين.'], ['a, b et k positifs, mais les deux images négatives.', 'a و b و k موجبة، والصورتان سالبتان.']];
    const got = new Set(), n = v => v < 0 ? `−${-v}` : `${v}`;
    box.innerHTML = `${bi('Choisis a et b, puis transforme-les : on multiplie par k et on ajoute c.', 'اختر a و b ثم حولهما: نضرب في k ونضيف c.')}<div id="fig"></div>${slider('a', 'a', -5, 5, 1)}${slider('b', 'b', -5, 5, 3)}${slider('k', 'k', -3, 3, 1)}${slider('c', 'c', -9, 9, 0)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const [a, b, k, c] = ['a', 'b', 'k', 'c'].map(i => +$('#' + i, box).value), p = k * a + c, q = k * b + c;
      const X = v => 180 + v * 6.6, sg = (u, v) => u < v ? '<' : u > v ? '>' : '=';
      const line = y => `<path class="s" d="M14 ${y}H346M${X(0)} ${y - 7}v14"/><text x="${X(0)}" y="${y + 22}">0</text>`;
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 150" role="img" aria-label="a et b puis leurs images">${line(35)}${line(115)}<path class="dash" d="M${X(a)} 35L${X(p)} 115M${X(b)} 35L${X(q)} 115"/><circle class="orig" cx="${X(a)}" cy="35" r="7"/><circle class="img" cx="${X(b)}" cy="35" r="5"/><circle class="orig" cx="${X(p)}" cy="115" r="7"/><circle class="img" cx="${X(q)}" cy="115" r="5"/></svg>`;
      $('#e', box).innerHTML = `<p dir="ltr"><b>${n(a)} ${sg(a, b)} ${n(b)}</b></p><p dir="ltr">ka + c = ${n(p)} <b>${sg(p, q)}</b> ${n(q)} = kb + c</p>`;
      if (!touched) return;
      if (a !== b && k < 0 && Math.abs(q - p) >= 6) tick(0);
      if (a !== b && p === q) tick(1);
      if (a > 0 && b > 0 && a !== b && k > 0 && p < 0 && q < 0) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo : la classe en bâtons ---- */
  const stats = el => {
    const box = head(el, 'La classe en bâtons', 'القسم بالأعمدة');
    const N = [6, 8, 10, 12, 14];
    const ms = [['Au moins 8 élèves et une moyenne de 12.', '8 تلاميذ على الأقل والمعدل 12.'], ['La note 8 a une fréquence de 40 %, mais la moyenne dépasse 10.', 'تردد النقطة 8 هو 40 % لكن المعدل أكبر من 10.'], ['Au moins 10 élèves, et exactement la moitié a 8 ou moins.', '10 تلاميذ على الأقل، ونصفهم بالضبط 8 أو أقل.']];
    const got = new Set();
    box.innerHTML = `${bi('Choisis combien d’élèves ont chaque note. Sous chaque note : l’effectif cumulé.', 'اختر عدد التلاميذ في كل نقطة. تحت كل نقطة: الحصيص المتراكم.')}<div id="fig"></div>${N.map(n => slider('n' + n, 'note ' + n, 0, 6, 1)).join('')}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const e = N.map(n => +$('#n' + n, box).value), tot = e.reduce((a, b) => a + b, 0), sum = e.reduce((a, b, i) => a + b * N[i], 0), m = tot ? sum / tot : 0;
      let c = 0; const cum = e.map(x => c += x), top = Math.max(...e), X = v => 40 + (v - 6) * 35;
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 180" role="img" aria-label="Effectifs par note">${e.map((x, i) => `<rect x="${X(N[i]) - 18}" y="${140 - x * 20}" width="36" height="${x * 20}" fill="var(--x2)"/><text x="${X(N[i])}" y="156">${N[i]}</text><text x="${X(N[i])}" y="173">${cum[i]}</text>`).join('')}<path class="s" d="M14 140H346"/>${tot ? `<path class="dash" d="M${X(m)} 8V140"/>` : ''}</svg>`;
      $('#e', box).innerHTML = `<p>effectif total <b>${tot}</b> · moyenne <b>${tot ? num(m) : '—'}</b></p><p>fréquence de 8 <b>${tot ? num(Math.round(1000 * e[1] / tot) / 10) + ' %' : '—'}</b></p>`;
      if (!touched) return;
      if (tot >= 8 && sum === 12 * tot) tick(0);
      if (tot && 5 * e[1] === 2 * tot && sum > 10 * tot) tick(1);
      if (tot >= 10 && 2 * cum[1] === tot) tick(2);
    };
    $$('input', box).forEach(i => { i.closest('label').classList.add('wide'); i.oninput = () => draw(true); }); draw(false);
  };

  /* ---- labo : la pyramide et son prisme ---- */
  const conelab = el => {
    const box = head(el, 'La pyramide et son prisme', 'الهرم وموشوره');
    const ms = [['Obtiens une pyramide de 48 cm³ avec un côté de 4 cm.', 'احصل على هرم حجمه 48 بضلع 4.'], ['Obtiens encore 48 cm³, avec une autre base.', 'احصل على 48 مرة أخرى بقاعدة أخرى.'], ['Avec une hauteur de 6 cm : 8 cm³, puis quatre fois plus.', 'بارتفاع 6: احصل على 8 ثم أربعة أضعاف.']];
    const got = new Set(); let eight = false;
    box.innerHTML = `${bi('Base carrée. Change le côté et la hauteur, et compare les deux volumes.', 'القاعدة مربعة. غير الضلع والارتفاع وقارن الحجمين.')}<div id="fig"></div>${slider('c', 'côté', 1, 8, 3)}${slider('h', 'hauteur', 1, 12, 5)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const c = +$('#c', box).value, h = +$('#h', box).value, V = c * c * h / 3, w = c * 22, d = c * 7, H = h * 9, x = 180 - (w + d) / 2, y = 176;
      const top = `${x + (w + d) / 2} ${y - d / 2 - H}`;
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 185" role="img" aria-label="Pyramide dans son prisme"><path class="dash" fill="none" d="M${x} ${y}v-${H}h${w}v${H}M${x} ${y - H}l${d} -${d}h${w}l-${d} ${d}M${x + w + d} ${y - d - H}v${H}l-${d} ${d}"/><path class="s" fill="none" d="M${x} ${y}h${w}l${d} -${d}M${x} ${y}L${top}L${x + w} ${y}M${top}L${x + w + d} ${y - d}"/><path class="dash" fill="none" d="M${x} ${y}l${d} -${d}h${w}M${x + d} ${y - d}L${top}"/><circle class="orig" cx="${x + (w + d) / 2}" cy="${y - d / 2 - H}" r="5"/></svg>`;
      $('#e', box).innerHTML = `<p>prisme : ${c} × ${c} × ${h} = <b>${c * c * h}</b> cm³</p><p>pyramide : ${c * c * h} ÷ 3 ${Number.isInteger(V) ? '=' : '≈'} <b>${num(V)}</b> cm³</p>`;
      if (!touched) return;
      if (V === 48 && c === 4) tick(0);
      if (V === 48 && c !== 4) tick(1);
      if (h === 6 && V === 8) eight = true;
      if (h === 6 && V === 32 && eight) tick(2);
    };
    $$('input', box).forEach(i => { i.closest('label').classList.add('wide'); i.oninput = () => draw(true); }); draw(false);
  };

  const q4 = pic('Une énigme', `<circle cx="160" cy="55" r="46" fill="var(--x2)"/><text x="160" y="72" class="w">?</text>${spark(70, 30)}${spark(252, 76)}`);
  const lab = pic('Des instruments de géométrie', '<path d="M70 92V18l96 74Z" fill="var(--x1)"/><path d="M92 76V60l22 16Z" fill="var(--card)"/><rect x="186" y="70" width="90" height="22" rx="3" fill="var(--u)"/><path d="M196 70v8M210 70v12M224 70v8M238 70v12M252 70v8M266 70v12" stroke="var(--ink)" stroke-width="2"/>');
  const loupe = pic('Une loupe sur un raisonnement', '<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>');
  const vrai = pic('Vrai ou faux', '<circle cx="118" cy="55" r="40" fill="var(--x1)"/><path d="M100 56l13 13 25-27" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="212" cy="55" r="40" fill="var(--bad)"/><path d="M198 41l28 28M226 41l-28 28" stroke="#fff" stroke-width="9" stroke-linecap="round"/>');
  const cible = pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>');
  /* scènes d'accroche : elles bougent avant la réponse, la preuve ne se joue qu'après la bonne */
  const man = (x, c) => `<g transform="translate(${x} 0)"><g class="breathe"><circle cx="0" cy="62" r="13" fill="${c}"/><path d="M0 76v34M0 84l-16 14M0 84l16 14M0 110l-12 26M0 110l12 26" stroke="${c}" stroke-width="6" stroke-linecap="round" fill="none"/></g></g>`;
  const scene = (label, body) => `<svg class="scene" viewBox="0 0 360 180" role="img" aria-label="${label}" direction="ltr">${body}</svg>`;
  const HOOK = {
    sym: { voix: 'voix/miroir.mp3?v=1', say: 'رجعتي بمتر واحد… وتصويرتك؟ رد بالك، فيها فخ!', fig: scene('Un élève devant un grand miroir, avec son image', `<path d="M0 140h360" class="floor"/><rect x="176" y="14" width="8" height="126" rx="3" class="glass"/><path class="shine" d="M177 120l6-18"/><g class="me">${man(130, 'var(--u)')}</g><g class="twin">${man(230, 'var(--x2)')}</g><g class="gap0"><path d="M130 158H180M130 151v14M180 151v14" class="rule"/><text x="155" y="176">2 m</text></g><g class="gap1"><path d="M105 158H255M105 151v14M255 151v14" class="rule"/><text x="180" y="176">6 m</text></g>`) },
    mid: { voix: 'voix/mare.mp3?v=1', say: 'تقيس الضاية بلا ما تفزگ رجليك… كيفاش؟', fig: scene('Une mare entre B et C et un point A sur la terre ferme', `<ellipse cx="180" cy="142" rx="112" ry="26" class="water"/><ellipse cx="150" cy="140" rx="22" ry="6" class="wave"/><ellipse cx="212" cy="147" rx="18" ry="5" class="wave w2"/><path d="M180 18L50 142M180 18L310 142" class="way"/><path d="M50 142H310" class="ask"/><path d="M115 80H245" class="mn"/><circle cx="180" cy="18" r="6" fill="var(--ink)"/><circle cx="115" cy="80" r="6" fill="var(--u)"/><circle cx="245" cy="80" r="6" fill="var(--u)"/><circle cx="50" cy="142" r="6" fill="var(--ink)"/><circle cx="310" cy="142" r="6" fill="var(--ink)"/><circle class="walk" r="8" fill="var(--x1)"/><text x="180" y="14" dy="-2">A</text><text x="36" y="146">B</text><text x="324" y="146">C</text><text x="98" y="78">M</text><text x="262" y="78">N</text><text x="180" y="72">35 m</text><text x="180" y="138" class="q0">? m</text><text x="180" y="138" class="q1">70 m</text>`) },
    drt: { voix: 'voix/bir.mp3?v=1', say: 'تلاتة ديال الدواوير وبير واحد… فين نحفروه؟', fig: scene('Trois villages et un puits à placer à la même distance de chacun', `<circle class="rv ring0" cx="180" cy="96" r="72"/><path class="rv way" d="M180 96L167 25M180 96L108 96M180 96L251 109"/>${[[167, 25, 'A'], [108, 96, 'B'], [251, 109, 'C']].map(([x, y, n]) => `<g transform="translate(${x} ${y})"><path d="M-14 0L0 -13L14 0V14H-14Z" fill="var(--x1)"/><text y="11" class="w">${n}</text></g>`).join('')}<g class="hide0"><g class="hunt"><circle cx="158" cy="80" r="10" fill="var(--x2)"/><text x="158" y="86" class="w">?</text></g></g><circle class="rv" cx="180" cy="96" r="10" fill="var(--x2)"/>`) },
    cer: { voix: 'voix/kous.mp3?v=1', say: 'زوج مسامر وكوس كيزلق عليهم… القنت ديالو شنو كيرسم؟', fig: (() => {
      const R = 82, O = [180, 140], A = [O[0] - R, O[1]], B = [O[0] + R, O[1]];
      const M = t => [O[0] + R * Math.cos(t * Math.PI / 180), O[1] - R * Math.sin(t * Math.PI / 180)];
      const out = (m, p) => [m[0] + 1.25 * (p[0] - m[0]), m[1] + 1.25 * (p[1] - m[1])].map(v => v.toFixed(1));
      const ts = [...Array(13)].map((_, i) => 30 + 10 * i), all = ts.concat(ts.slice(0, -1).reverse());
      const d = t => `M${out(M(t), A)}L${M(t).map(v => v.toFixed(1))}L${out(M(t), B)}`;
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const anim = (attr, vals) => still ? '' : `<animate attributeName="${attr}" dur="7s" repeatCount="indefinite" values="${vals.join(';')}"/>`;
      return scene('Une équerre glisse contre deux clous', `<path class="rv ring0" d="M${A}A${R} ${R} 0 0 1 ${B}"/><path class="square" d="${d(60)}">${anim('d', all.map(d))}</path><circle cx="${M(60)[0]}" cy="${M(60)[1]}" r="7" fill="var(--x2)">${anim('cx', all.map(t => M(t)[0].toFixed(1)))}${anim('cy', all.map(t => M(t)[1].toFixed(1)))}</circle>${[[A, 'A'], [B, 'B']].map(([p, n]) => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="var(--x1)"/><text x="${p[0]}" y="${p[1] + 28}">${n}</text>`).join('')}`);
    })() },
    cos: { voix: 'voix/matafi.mp3?v=1', say: 'الحريق فالطابق! السلم عشرة أمتار… فين تحطو رجلو؟', fig: (() => {
      const L = 150, W = 250, G = 165, still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const ds = [130, 112, 95, 83, 75, 75, 75, 75, 75, 75, 75, 75], ys = ds.map(d => (G - Math.sqrt(L * L - d * d)).toFixed(1));
      const anim = (attr, vals) => still ? '' : `<animate attributeName="${attr}" dur="5s" repeatCount="indefinite" values="${vals.join(';')}"/>`;
      const flame = (x, s, t) => `<path d="M${x} 46q-${s} -12 0 -26q${s / 2} 8 ${s} 4q${s} 14 -${s / 3} 22z" fill="var(--bad)">${still ? '' : `<animate attributeName="opacity" dur="${t}s" repeatCount="indefinite" values="1;.45;1"/>`}</path>`;
      return scene('Une échelle de 10 mètres monte vers une fenêtre en feu', `<rect x="${W}" y="12" width="92" height="153" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><rect x="${W + 14}" y="20" width="40" height="30" fill="none" stroke="var(--ink)" stroke-width="2"/>${flame(W + 22, 8, 0.5)}${flame(W + 37, 10, 0.7)}<path d="M20 ${G}H350" stroke="var(--ink)" stroke-width="3"/><g class="hide0"><line x1="${W - 75}" y1="${G}" x2="${W}" y2="${ys[11]}" stroke="var(--u)" stroke-width="8">${anim('x1', ds.map(d => W - d))}${anim('y2', ys)}</line></g><line class="rv" x1="${W - 75}" y1="${G}" x2="${W}" y2="${ys[11]}" stroke="var(--u)" stroke-width="8"/><text x="150" y="70">10 m</text><text x="${W - 46}" y="${G - 9}">60°</text><g class="hide0"><text x="${W - 38}" y="${G + 12}">? m</text></g><g class="rv"><text x="${W - 38}" y="${G + 12}">5 m</text></g>`);
    })() },
    tra: { voix: 'voix/kanaba.mp3?v=1', say: 'دفع الكنبة لبلاصتها بلا ما تدورها… تقدر من المرة الأولى؟', fig: (() => {
      const P = [[30, 90], [62, 90], [62, 120], [122, 120], [122, 155], [30, 155]], D = [200, -68];
      const path = (dx, dy) => `M${P.map(p => `${p[0] + dx} ${p[1] + dy}`).join('L')}Z`;
      const arrows = [0, 1, 4, 5].map(i => { const [x, y] = P[i]; return `<path d="M${x} ${y}L${x + D[0]} ${y + D[1]}"/><circle cx="${x + D[0]}" cy="${y + D[1]}" r="4"/>`; }).join('');
      return scene('Fais glisser le canapé jusqu’à son dessin, sans le tourner', `<path class="way" d="${path(...D)}"/><g class="rv arrows">${arrows}</g><g class="drag" tabindex="0" role="button" aria-label="Canapé à déplacer (flèches du clavier)"><path d="${path(0, 0)}" fill="var(--x2)" stroke="var(--ink)" stroke-width="3"/></g><text class="say" x="180" y="174">اسحب الكنبة بصبعك</text>`).replace('class="scene"', `class="scene dragme" data-goal="${D.join(' ')}"`).replace('role="img"', 'role="group"');
    })() },
    prop: { voix: 'voix/sorea.mp3?v=1', say: 'مشيتي ب60 ورجعتي ب30… المتوسطة واش 45؟ جرب!', fig: (() => {
      const car = (c, y, fill) => `<g class="${c}" transform="translate(30 0)"><path d="M-16 ${y}h32v-9h-7l-5-8h-12l-4 8h-4z" fill="${fill}"/><circle cx="-9" cy="${y + 1}" r="4" fill="var(--ink)"/><circle cx="9" cy="${y + 1}" r="4" fill="var(--ink)"/></g>`;
      const btn = (c, x, w, label, name) => `<g class="rc-btn ${c}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="108" width="${w}" height="36" rx="8"/><text x="${x + w / 2}" y="132">${label}</text></g>`;
      return scene('Course : ta vitesse constante contre aller à 60 puis retour à 30 km/h', `<path d="M30 42H330M30 88H330" stroke="var(--line)" stroke-width="3"/><path class="way" d="M180 14V92"/><text x="105" y="16">60 km/h</text><text x="255" y="16">30 km/h</text>${car('rc-me', 40, 'var(--u)')}${car('rc-ghost', 86, 'var(--x2)')}${btn('rc-minus', 30, 44, '−', 'ralentir')}<text class="rc-val" x="126" y="132">45 km/h</text>${btn('rc-plus', 178, 44, '+', 'accélérer')}${btn('rc-go', 236, 94, 'انطلق ▶', 'lancer la course')}<text class="rc-say" x="180" y="170">اختار السرعة واضغط انطلق</text><g class="rv"><text x="180" y="68">120 km ÷ 3 h</text></g>`).replace('class="scene"', 'class="scene raceme"').replace('role="img"', 'role="group"');
    })() },
    ord: { voix: 'voix/qleb.mp3?v=1', say: 'خلي البرتقالي هو الكبير… واش تقدر؟ جرب!', fig: (() => {
      const btn = (c, x, y, w, label, name) => `<g class="fl-btn ${c}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="${y}" width="${w}" height="44" rx="8"/><text x="${x + w / 2}" y="${y + 28}">${label}</text></g>`;
      const dot = (c, v, ly, fill) => `<g class="${c}" transform="translate(${180 + v * 16} 0)"><circle cy="46" r="9" fill="${fill}"/><text x="${v === 1 ? -7 : 7}" y="${ly}" fill="${fill}">${v === 1 ? 'a' : 'b'}</text></g>`;
      return scene('Défi : applique une opération pour que le point orange a devienne plus grand que le point bleu b', `<path d="M8 46H352M180 36V56" stroke="var(--line)" stroke-width="3"/><text x="180" y="74">0</text><text x="340" y="74">10</text><text x="20" y="74">−10</text>${dot('fl-b', 3, 24, 'var(--x2)')}${dot('fl-a', 1, 24, 'var(--u)')}${btn('fl-add', 8, 84, 62, '+', 'ajouter')}${btn('fl-mul', 76, 84, 62, '×', 'multiplier')}${btn('fl-down', 152, 84, 48, '▼', 'diminuer le nombre')}<text class="fl-val" x="236" y="113">× 2</text>${btn('fl-up', 272, 84, 48, '▲', 'augmenter le nombre')}${btn('fl-go', 110, 134, 140, 'طبق ▶', 'appliquer')}<text class="fl-say" x="180" y="202">…</text>`).replace('class="scene"', 'class="scene flipme"').replace('role="img"', 'role="group"').replace('0 0 360 180', '0 0 360 212');
    })() },
    stat: { voix: 'voix/fawq.mp3?v=1', say: '4 من 5 فوق المعدل… واش ممكن؟ جرب!', fig: (() => {
      const btn = (c, x, y, label, name) => `<g class="st-btn ${c}" tabindex="0" role="button" aria-label="${name}"><rect x="${x - 30}" y="${y}" width="60" height="44" rx="8"/><text x="${x}" y="${y + 29}">${label}</text></g>`;
      const cols = [40, 110, 180, 250, 320].map((x, i) => `<rect class="st-bar${i}" x="${x - 20}" y="78" width="40" height="40" fill="var(--x2)"/>${btn('st-up' + i, x, 130, '▲', 'augmenter la note ' + (i + 1))}${btn('st-dn' + i, x, 180, '▼', 'baisser la note ' + (i + 1))}`).join('');
      return scene('Défi : change les cinq notes pour que quatre soient au-dessus de la moyenne', `<path d="M6 118H354" stroke="var(--line)" stroke-width="3"/>${cols}<g class="st-mean" transform="translate(0 68)"><path d="M6 0H354" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 5" fill="none"/></g>${[40, 110, 180, 250, 320].map((x, i) => `<text class="st-num${i}" x="${x}" y="72">8</text>`).join('')}<text class="st-mtxt" x="180" y="14">المعدل 10</text><text class="st-say" x="180" y="248">…</text>`).replace('class="scene"', 'class="scene meangame"').replace('role="img"', 'role="group"').replace('0 0 360 180', '0 0 360 258');
    })() },
    cone: { voix: 'voix/qam.mp3?v=1', say: 'كم مرة تعمر المخروط باش تعمر الأسطوانة؟ خمن وصب!', fig: (() => {
      const btn = (c, x, y, w, label, name) => `<g class="cn-btn ${c}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="${y}" width="${w}" height="44" rx="8"/><text x="${x + w / 2}" y="${y + 29}">${label}</text></g>`;
      return scene('Défi : combien de cônes pleins pour remplir le cylindre de même base et même hauteur', `<path d="M40 30H160L100 150Z" fill="var(--u)" stroke="var(--ink)" stroke-width="2.5"/><rect class="cn-water" x="200" y="150" width="120" height="0" fill="var(--u)"/><path d="M200 30V150H320V30" fill="none" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="260" cy="30" rx="60" ry="9" fill="none" stroke="var(--ink)" stroke-width="2"/><g class="cn-drops"><circle cx="194" cy="44" r="5"/><circle cx="326" cy="52" r="5"/><circle cx="190" cy="72" r="4"/><circle cx="330" cy="86" r="4"/></g><text class="cn-count" x="180" y="20"></text>${btn('cn-down', 20, 162, 54, '▼', 'moins de cônes')}<text class="cn-val" x="106" y="191">× 2</text>${btn('cn-up', 138, 162, 54, '▲', 'plus de cônes')}${btn('cn-go', 214, 162, 126, 'صب ▶', 'verser')}<text class="cn-say" x="180" y="234">…</text>`).replace('class="scene"', 'class="scene pourgame"').replace('role="img"', 'role="group"').replace('0 0 360 180', '0 0 360 244');
    })() },
  };

  const covers = {
    sym: pic('Deux triangles de part et d’autre d’un axe', '<path d="M160 6v100" stroke="var(--bad)" stroke-width="4" stroke-dasharray="10 7"/><path d="M140 20L80 92h60Z" fill="var(--u)"/><path d="M180 20l60 72h-60Z" fill="var(--x2)"/>'),
    mid: pic('Un triangle et sa droite des milieux', '<path d="M160 8L84 100h152Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><path d="M84 100h152" stroke="var(--x2)" stroke-width="7"/><path d="M122 54h76" stroke="var(--x1)" stroke-width="7"/><circle cx="122" cy="54" r="7" fill="var(--u)"/><circle cx="198" cy="54" r="7" fill="var(--u)"/>'),
    drt: pic('Un triangle et son cercle circonscrit', '<circle cx="160" cy="58" r="48" fill="none" stroke="var(--x2)" stroke-width="5"/><path d="M160 10L118 82h84Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="160" cy="58" r="7" fill="var(--u)"/>'),
    cer: pic('Un triangle rectangle dans un demi-cercle', '<path d="M95 84A65 65 0 0 1 225 84" fill="none" stroke="var(--x2)" stroke-width="5"/><path d="M95 84L128 28L225 84Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="128" cy="28" r="7" fill="var(--u)"/>'),
    cos: pic('Une échelle contre un mur', '<path d="M60 92H260M225 92V6" stroke="var(--ink)" stroke-width="5" fill="none"/><path d="M180 92L225 14" stroke="var(--u)" stroke-width="9"/><path d="M180 92H225" stroke="var(--x2)" stroke-width="7"/>'),
    tra: pic('Une figure glisse sans tourner', '<path d="M70 50h30v18h30v18H70Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><path d="M180 14h30v18h30v18h-60Z" fill="var(--x2)"/><path d="M100 50L210 14M130 86L240 50" stroke="var(--u)" stroke-width="5" fill="none"/>'),
    prop: pic('Un compteur de vitesse', '<path d="M90 90a70 70 0 0 1 140 0" fill="none" stroke="var(--x2)" stroke-width="10"/><path d="M160 90L120 42" stroke="var(--u)" stroke-width="8"/><circle cx="160" cy="90" r="9" fill="var(--ink)"/>'),
    ord: pic('Deux points qui échangent leurs places', '<path d="M40 60H280M160 50V70" stroke="var(--line)" stroke-width="4"/><path d="M110 50Q160 0 210 50M210 72Q160 122 110 72" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 5"/><circle cx="110" cy="60" r="12" fill="var(--u)"/><circle cx="210" cy="60" r="12" fill="var(--x2)"/>'),
    stat: pic('Des bâtons et leur moyenne', '<path d="M60 100H260" stroke="var(--line)" stroke-width="4"/><path d="M80 100V60M120 100V45M160 100V30M200 100V40" stroke="var(--x2)" stroke-width="24"/><path d="M240 100V90" stroke="var(--u)" stroke-width="24"/><path d="M60 52H260" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 5"/>'),
    cone: pic('Un cône et un cylindre de même base', '<path d="M60 20H140L100 100Z" fill="var(--u)"/><path d="M190 20V100H270V20" fill="none" stroke="var(--ink)" stroke-width="4"/><rect x="192" y="74" width="76" height="24" fill="var(--x2)"/>'),
  };
  const lesson = (id, title, labName, gens, views) => ({
    hook: HOOK[id], title, views: [...views, K.train(4, gens, NOTE)], art: [q4, lab, loupe, vrai, cible], cover: covers[id],
    sess: [['L’énigme', 'اللغز', 'Ton estimation d’abord'], labName, ['Le détective', 'المحقق', 'Trouver la ligne fausse'], ['Vrai ou faux ?', 'صحيح أم خطأ؟', 'Décider vite, et savoir pourquoi'], ['L’entraînement', 'التمرين', 'Des exercices qui changent à chaque fois']],
  });

  return {
    drt: lesson('drt', ['Droites remarquables', 'المستقيمات الهامة في مثلث', 'Quatre familles de droites, quatre points très différents.', 'أربعة أنواع من المستقيمات وأربع نقط مختلفة.'],
      ['La machine aux droites', 'آلة المستقيمات', 'Où vont les quatre points ?'], G.drt, [
      K.estimate(0, { hook: HOOK.drt, t: 'Le puits', ta: 'البئر', q: 'Trois villages A, B, C veulent un puits à la même distance de chacun. Quelles droites tracer ?', qa: 'ثلاثة دواوير تريد بئرا على نفس المسافة منها. أي مستقيمات نرسم؟',
        opts: [['Les médianes', 'المتوسطات', 'Elles donnent le point d’équilibre du triangle, pas la même distance aux sommets.', 'تعطي مركز التوازن وليس نفس البعد عن الرؤوس.'], ['Les médiatrices', 'الواسطات', 'Un point de la médiatrice de [AB] est à la même distance de A et de B. Là où elles se coupent, les trois distances sont égales.', 'كل نقطة من واسط [AB] لها نفس البعد عن A و B.'], ['Les bissectrices', 'المنصفات', 'Elles donnent la même distance aux trois côtés, pas aux trois villages.', 'تعطي نفس البعد عن الأضلاع وليس عن الرؤوس.']], good: 1 }),
      droites,
      K.detective(2, [
        { l: ['(d) est la médiatrice de [BC]', 'donc (d) ⊥ (BC)', 'donc (d) passe par A'], bad: 2, f: 'La médiatrice de [BC] passe par le milieu de [BC], pas forcément par A.', a: 'واسط [BC] لا يمر بالضرورة من A.' },
        { l: ['G centre de gravité, [AM] médiane', 'donc G est sur [AM]', 'et AG = GM'], bad: 2, f: 'AG = 2 × GM : G est aux deux tiers depuis le sommet.', a: 'AG = 2 × GM.' },
        { l: ['(AH) est la hauteur issue de A', 'donc (AH) ⊥ (BC)', 'et H est toujours le milieu de [BC]'], bad: 2, f: 'La hauteur est perpendiculaire à (BC) ; elle ne passe par le milieu que si AB = AC.', a: 'لا تمر من المنتصف إلا إذا كان AB = AC.' },
      ]),
      K.vf(3, [
        ['Les trois médiatrices d’un triangle se coupent en un même point.', true, 'C’est le centre du cercle circonscrit.', 'هو مركز الدائرة المحيطة.'],
        ['Le centre du cercle circonscrit est toujours à l’intérieur du triangle.', false, 'Avec un angle obtus, il sort du triangle.', 'مع زاوية منفرجة يخرج من المثلث.'],
        ['Le centre du cercle inscrit est toujours à l’intérieur du triangle.', true, 'Les bissectrices restent entre les côtés.', 'المنصفات تبقى بين الأضلاع.'],
        ['Dans un triangle rectangle, les hauteurs se coupent au sommet de l’angle droit.', true, 'Deux des hauteurs sont les côtés de l’angle droit.', 'ضلعا الزاوية القائمة ارتفاعان.'],
        ['Une médiane est toujours perpendiculaire au côté qu’elle coupe.', false, 'Elle passe par le milieu ; la perpendicularité, c’est la médiatrice ou la hauteur.', 'المتوسط يمر من المنتصف فقط.'],
      ]),
    ]),
    cer: lesson('cer', ['Triangle rectangle et cercle', 'المثلث القائم والدائرة', 'Une équerre, deux clous, et une courbe cachée.', 'كوس ومسماران ومنحنى مخبأ.'],
      ['L’équerre glissante', 'الكوس المنزلق', 'Où va le coin droit ?'], G.cer, [
      K.estimate(0, { hook: HOOK.cer, t: 'L’équerre', ta: 'الكوس', q: 'Les deux bords d’une équerre restent appuyés contre les clous A et B. Quelle courbe dessine son coin ?', qa: 'حافتا الكوس تبقيان مسندتين على المسمارين A و B. أي منحنى يرسمه رأسه القائم؟',
        opts: [['Une ligne droite', 'خط مستقيم', 'Le coin monte puis redescend : ce n’est pas une droite.', 'الرأس يصعد ثم ينزل: ليس مستقيما.'], ['Un arc aplati, moins haut qu’un demi-cercle', 'قوس مسطح، أقل علوا من نصف دائرة', 'En haut, le coin est à AB ÷ 2 de la droite (AB) : exactement la hauteur d’un demi-cercle.', 'في الأعلى يبعد الرأس عن (AB) بنصف AB.'], ['Un demi-cercle', 'نصف دائرة', 'Le coin reste à la même distance du milieu de [AB] : la moitié de AB.', 'يبقى الرأس على نفس البعد من منتصف [AB].']], good: 2 }),
      equerre,
      K.detective(2, [
        { l: ['ABC est rectangle en A', 'donc son hypoténuse est [BC]', 'donc le centre de son cercle circonscrit est le milieu de [AB]'], bad: 2, f: 'Le centre est le milieu de l’hypoténuse [BC].', a: 'المركز هو منتصف الوتر [BC].' },
        { l: ['M est sur le cercle de diamètre [AB]', 'donc AMB est un triangle rectangle', 'rectangle en A'], bad: 2, f: 'L’angle droit est en M, face au diamètre.', a: 'الزاوية القائمة عند M.' },
        { l: ['O milieu de [BC] et OA = BC ÷ 2 = 4', 'donc ABC est rectangle en A', 'et BC = 4'], bad: 2, f: 'BC = 2 × OA = 8.', a: 'BC = 8.' },
      ]),
      K.vf(3, [
        ['Dans un triangle rectangle, la médiane issue de l’angle droit mesure la moitié de l’hypoténuse.', true, 'Car OA = OB = OC.', 'لأن OA = OB = OC.'],
        ['Tout triangle dont les sommets sont sur un cercle est rectangle.', false, 'Il faut qu’un côté soit un diamètre.', 'يجب أن يكون أحد أضلاعه قطرا.'],
        ['Si M est sur le cercle de diamètre [AB], M différent de A et B, alors AMB est rectangle en M.', true, 'C’est la propriété réciproque.', 'هي الخاصية العكسية.'],
        ['Le centre du cercle circonscrit à un triangle rectangle est à l’intérieur du triangle.', false, 'Il est sur l’hypoténuse, en son milieu.', 'يوجد على الوتر، في منتصفه.'],
        ['O milieu de [AB] et OM = AB ÷ 2 : le triangle AMB est rectangle en M.', true, 'M est alors sur le cercle de diamètre [AB].', 'إذن M على الدائرة التي قطرها [AB].'],
      ]),
    ]),
    cos: lesson('cos', ['Cosinus d’un angle aigu', 'جيب تمام زاوية حادة', 'Une échelle, un incendie, et un seul bon endroit.', 'سلم وحريق ومكان واحد صحيح.'],
      ['L’échelle', 'السلم', 'Le quotient qui ne bouge pas'], G.cos, [
      K.estimate(0, { hook: HOOK.cos, t: 'L’intervention', ta: 'التدخل', q: 'L’échelle mesure 10 m et fait 60° avec le sol. À quelle distance du mur faut-il poser son pied ?', qa: 'طول السلم 10 أمتار ويصنع 60° مع الأرض. على أي بعد من الحائط نضع رجله؟',
        opts: [['8,7 m', '8,7 m', 'C’est la hauteur atteinte, pas la distance au sol.', 'هذا هو الارتفاع وليس البعد.'], ['5 m', '5 m', 'À 60°, la distance au mur vaut exactement la moitié de l’échelle : cos 60° = 0,5.', 'عند 60° البعد هو نصف طول السلم.'], ['6 m', '6 m', 'L’angle 60° n’est pas une longueur.', '60° ليست طولا.']], good: 1 }),
      echelle,
      K.detective(2, [
        { l: ['ABC est rectangle en A', 'donc l’hypoténuse est [BC]', 'donc cos B = AB ÷ AC'], bad: 2, f: 'Le cosinus divise le côté adjacent par l’hypoténuse : cos B = AB ÷ BC.', a: 'cos B = AB ÷ BC.' },
        { l: ['cos B = 0,5', 'et l’hypoténuse mesure 8', 'donc le côté adjacent mesure 16'], bad: 2, f: 'Adjacent = 8 × 0,5 = 4.', a: 'المحادي = 4.' },
        { l: ['côté adjacent = 6', 'hypoténuse = 10', 'donc cos B = 10 ÷ 6'], bad: 2, f: 'cos B = 6 ÷ 10 = 0,6. Un cosinus ne dépasse pas 1.', a: 'cos B = 0,6.' },
      ]),
      K.vf(3, [
        ['Le cosinus d’un angle aigu est compris entre 0 et 1.', true, 'Le côté adjacent est plus court que l’hypoténuse.', 'المحادي أقصر من الوتر.'],
        ['Si on agrandit deux fois le triangle, le cosinus de l’angle double.', false, 'Les deux longueurs doublent : le quotient ne change pas.', 'الخارج لا يتغير.'],
        ['Quand l’angle aigu grandit, son cosinus grandit.', false, 'Le pied se rapproche du mur : le cosinus diminue.', 'جيب التمام يتناقص.'],
        ['L’hypoténuse est le côté opposé à l’angle droit.', true, 'C’est aussi le plus long côté.', 'وهو أطول ضلع.'],
        ['cos 60° = 0,5.', true, 'La distance vaut la moitié de l’échelle.', 'البعد نصف السلم.'],
      ]),
    ]),
    tra: lesson('tra', ['Vecteurs et translations', 'المتجهات والإزاحات', 'Glisser sans tourner : un seul geste pour toute la figure.', 'ننقل دون تدوير: حركة واحدة للشكل كله.'],
      ['La machine à glisser', 'آلة الإزاحة', 'Une flèche pour tous les points'], G.tra, [
      K.estimate(0, { hook: HOOK.tra, t: 'Le canapé', ta: 'الكنبة', q: 'Le canapé glisse jusqu’à sa place sans tourner. Que peut-on dire des chemins parcourus par ses coins ?', qa: 'تنزلق الكنبة إلى مكانها دون دوران. ماذا نقول عن المسارات التي تقطعها أركانها؟',
        opts: [['Les coins devant vont plus loin', 'الأركان الأمامية تقطع أكثر', 'Ce serait le cas si le canapé s’étirait ou tournait.', 'هذا يحدث لو دارت أو تمددت.'], ['Tous les coins font le même chemin', 'كل الأركان تقطع نفس المسار', 'Même longueur, même direction, même sens : une seule flèche décrit tout le déplacement. C’est le vecteur.', 'نفس الطول والاتجاه والمنحى: سهم واحد هو المتجهة.'], ['Le coin le plus proche va moins loin', 'الركن الأقرب يقطع أقل', 'Chaque coin vise son propre dessin, à la même distance.', 'كل ركن له هدفه على نفس البعد.']], good: 1 }),
      glisse,
      K.detective(2, [
        { l: ['M′ est l’image de M par la translation qui transforme A en B', 'donc (MM′) // (AB) et MM′ = AB', 'donc ABMM′ est un parallélogramme'], bad: 2, f: 'L’ordre compte : c’est ABM′M qui est un parallélogramme.', a: 'المتوازي هو ABM′M.' },
        { l: ['La translation transforme [MN] en [M′N′]', 'MN = 5 cm', 'donc M′N′ = 5 + AB'], bad: 2, f: 'Une translation conserve les longueurs : M′N′ = 5 cm.', a: 'M′N′ = 5 cm.' },
        { l: ['A′B′C′ est l’image de ABC par une translation', 'le vecteur est très long', 'donc A′B′C′ est plus grand que ABC'], bad: 2, f: 'La figure va plus loin, elle ne grandit pas.', a: 'الشكل يبتعد ولا يكبر.' },
      ]),
      K.vf(3, [
        ['L’image d’une droite par une translation est une droite parallèle.', true, 'Elle glisse sans tourner.', 'تنتقل دون دوران.'],
        ['Une translation retourne la figure comme un miroir.', false, 'Le miroir, c’est la symétrie. La translation glisse.', 'المرآة هي التماثل.'],
        ['Une translation conserve les angles.', true, 'La forme ne change pas.', 'الشكل لا يتغير.'],
        ['La translation qui transforme A en B transforme aussi B en A.', false, 'Elle va toujours dans le même sens : B va plus loin.', 'تسير دائما في نفس المنحى.'],
        ['L’image d’un segment est un segment de même longueur.', true, 'Les longueurs sont conservées.', 'المسافات محفوظة.'],
      ]),
    ]),
    prop: lesson('prop', ['Proportionnalité', 'التناسبية', 'Une course, un piège, et la vraie moyenne.', 'سباق وفخ والمتوسطة الحقيقية.'],
      ['La route en points', 'الطريق بالنقط', 'Distance, durée, vitesse'], G.prop, [
      K.estimate(0, { t: 'La course', ta: 'السباق', q: 'Aller : 60 km à 60 km/h. Retour : les mêmes 60 km à 30 km/h. À quelle vitesse roule-t-on le plus longtemps ?', qa: 'الذهاب 60 كيلومترا بسرعة 60، والإياب نفس المسافة بسرعة 30. بأي سرعة نسير مدة أطول؟',
        opts: [['À 60 km/h', 'بسرعة 60', 'À 60 km/h, les 60 km ne prennent qu’une heure.', 'الذهاب ساعة واحدة فقط.'], ['À 30 km/h', 'بسرعة 30', 'Le retour dure 2 h contre 1 h à l’aller : la moyenne est tirée vers 30. 120 km ÷ 3 h = 40 km/h.', 'الإياب ساعتان والذهاب ساعة، إذن المتوسطة 40.'], ['Autant à l’une qu’à l’autre', 'المدة نفسها', 'Les distances sont égales, pas les durées.', 'المسافتان متساويتان لا المدتان.']], good: 1 }),
      route,
      K.detective(2, [
        { l: ['Échelle 1/1 000', '5 cm sur le plan', 'donc 5 000 m en réalité'], bad: 2, f: '5 × 1 000 = 5 000 cm, soit 50 m.', a: '5000 سم = 50 م.' },
        { l: ['d = 90 km et t = 1 h 30 min', 'donc t = 1,3 h', 'v = 90 ÷ 1,3'], bad: 1, f: '30 min, c’est la moitié d’une heure : t = 1,5 h.', a: 't = 1,5 h.' },
        { l: ['Aller à 60 km/h, retour à 30 km/h', 'vitesse moyenne = distance totale ÷ durée totale', 'donc la vitesse moyenne est (60 + 30) ÷ 2'], bad: 2, f: 'La vitesse moyenne est la distance totale ÷ la durée totale.', a: 'المسافة الكلية على المدة الكلية.' },
      ]),
      K.vf(3, [
        ['À vitesse constante, la distance est proportionnelle à la durée.', true, 'Le coefficient est la vitesse.', 'المعامل هو السرعة.'],
        ['1 h 15 min = 1,15 h.', false, '15 min = 0,25 h, donc 1,25 h.', '1,25 ساعة.'],
        ['À l’échelle 1/100, 1 cm représente 1 m.', true, '100 cm = 1 m.', '100 سم = 1 م.'],
        ['À vitesse constante, doubler la durée double la distance.', true, 'C’est la proportionnalité.', 'هذه هي التناسبية.'],
        ['L’échelle 1/50 agrandit l’objet sur le plan.', false, 'Le plan est 50 fois plus petit que le réel.', 'التصميم أصغر 50 مرة.'],
      ]),
    ]),
    ord: lesson('ord', ['Ordre et opérations', 'الترتيب والعمليات', 'Qui est le plus grand, après l’opération ?', 'من الأكبر بعد العملية؟'],
      ['Le miroir des inégalités', 'مرآة المتفاوتات', 'Multiplier, ajouter, comparer'], G.ord, [
      K.estimate(0, { t: 'Après le défi', ta: 'بعد التحدي', q: 'On sait que a < b. Que peut-on dire de −3a + 2 et de −3b + 2 ?', qa: 'نعلم أن a أصغر من b. ماذا نقول عن العددين؟',
        opts: [['−3a + 2 < −3b + 2', 'الأول أصغر', 'Multiplier par −3 retourne l’ordre. Ajouter 2 ne le change plus.', 'الضرب في عدد سالب يقلب الترتيب.'], ['−3a + 2 > −3b + 2', 'الأول أكبر', 'Multiplier par −3 retourne l’ordre, puis ajouter 2 le conserve.', 'الضرب يقلب، والجمع يحافظ.'], ['Cela dépend du signe de a', 'حسب إشارة a', 'C’est le signe du multiplicateur qui compte, pas celui de a.', 'المهم إشارة العدد الذي نضرب فيه.']], good: 1 }),
      ineq,
      K.detective(2, [
        { l: ['On compare −7 et −3', 'On sait que 7 > 3', 'donc −7 > −3'], bad: 2, f: 'Sur la droite graduée, −7 est à gauche de −3 : −7 < −3.', a: '−7 أصغر من −3.' },
        { l: ['x > 2', 'on multiplie les deux membres par −3', 'donc −3x > −6'], bad: 2, f: 'Multiplier par un négatif retourne le sens : −3x < −6.', a: 'ينقلب الاتجاه.' },
        { l: ['a < b', 'on soustrait 5 aux deux membres', 'donc a − 5 > b − 5'], bad: 2, f: 'Soustraire le même nombre conserve l’ordre.', a: 'الطرح يحافظ على الترتيب.' },
      ]),
      K.vf(3, [
        ['Si a < b, alors a + c < b + c, même si c est négatif.', true, 'L’addition conserve toujours l’ordre.', 'الجمع يحافظ دائما.'],
        ['Si a < b, alors 4a < 4b.', true, 'On multiplie par un positif.', 'نضرب في موجب.'],
        ['Si a < b, alors −a < −b.', false, '2 < 5 mais −2 > −5.', 'ينقلب الترتيب.'],
        ['−0,5 est plus petit que −0,4.', true, 'Il est plus à gauche.', 'أبعد إلى اليسار.'],
        ['Si a < b, alors 0 × a < 0 × b.', false, 'Les deux valent 0.', 'كلاهما يساوي 0.'],
      ]),
    ]),
    stat: lesson('stat', ['Statistique', 'الإحصاء', 'La moyenne ne dit pas tout.', 'المعدل لا يقول كل شيء.'],
      ['La classe en bâtons', 'القسم بالأعمدة', 'Moyenne, fréquences, effectifs cumulés'], G.stat, [
      K.estimate(0, { t: 'Après le défi', ta: 'بعد التحدي', q: 'Deux élèves ont 10 et un élève a 16. Quelle est la moyenne ?', qa: 'تلميذان حصلا على 10 وتلميذ على 16. ما المعدل؟',
        opts: [['13', 'ثلاثة عشر', '13 est le milieu entre 10 et 16, mais la note 10 compte deux fois.', 'النقطة 10 تحسب مرتين.'], ['12', 'اثنا عشر', '(10 + 10 + 16) ÷ 3 = 12.', 'المجموع 36 على 3.'], ['10', 'عشرة', '10 est la note la plus fréquente, pas la moyenne.', 'هذه النقطة الأكثر تكراراً.']], good: 1 }),
      stats,
      K.detective(2, [
        { l: ['Notes : 10 ; 10 ; 16', 'moyenne = (10 + 16) ÷ 2', 'donc moyenne = 13'], bad: 1, f: 'Il faut compter le 10 deux fois : (10 + 10 + 16) ÷ 3 = 12.', a: 'نحسب 10 مرتين.' },
        { l: ['Effectifs : 6 ; 14', 'effectif total : 20', 'fréquence de la première valeur : 6 %'], bad: 2, f: 'La fréquence est 6 ÷ 20 = 0,3, soit 30 %.', a: 'نقسم على الحصيص الإجمالي.' },
        { l: ['Effectifs : 3 ; 5 ; 2', 'le premier effectif cumulé est 3', 'effectifs cumulés : 3 ; 5 ; 10'], bad: 2, f: 'On ajoute à chaque fois : 3 ; 8 ; 10.', a: '3 ثم 8 ثم 10.' },
      ]),
      K.vf(3, [
        ['La moyenne peut n’être aucune des notes de la série.', true, 'Exemple : 10 et 13 donnent 11,5.', 'مثلا 11,5.'],
        ['La moitié des notes est toujours au-dessus de la moyenne.', false, 'Le défi l’a montré : 4 sur 5 peuvent être au-dessus.', 'رأيت ذلك في التحدي.'],
        ['La somme de toutes les fréquences vaut 100 %.', true, 'Toutes les parts font le tout.', 'كل الأجزاء تكون الكل.'],
        ['Le dernier effectif cumulé est l’effectif total.', true, 'On a tout additionné.', 'جمعنا الكل.'],
        ['Ajouter un 0 ne change pas la moyenne.', false, 'Le total reste, mais on divise par plus.', 'نقسم على عدد أكبر.'],
      ]),
    ]),
    cone: lesson('cone', ['Pyramides et cônes', 'الهرم ومخروط الدوران', 'Remplir, comparer, calculer.', 'نملأ ونقارن ونحسب.'],
      ['La pyramide et son prisme', 'الهرم وموشوره', 'Côté, hauteur, volume'], G.cone, [
      K.estimate(0, { t: 'Après le défi', ta: 'بعد التحدي', q: 'On double le rayon d’un cône sans changer sa hauteur. Que devient son volume ?', qa: 'نضاعف شعاع مخروط دون تغيير ارتفاعه. ماذا يحدث لحجمه؟',
        opts: [['Il double', 'يتضاعف مرتين', 'Le rayon compte deux fois : π × r × r.', 'الشعاع يحسب مرتين.'], ['Il est multiplié par 4', 'يضرب في 4', '2r × 2r = 4 × r × r : l’aire de la base est multipliée par 4.', 'مساحة القاعدة تضرب في 4.'], ['Il est multiplié par 8', 'يضرب في 8', 'La hauteur ne change pas.', 'الارتفاع لم يتغير.']], good: 1 }),
      conelab,
      K.detective(2, [
        { l: ['Pyramide : B = 30 cm², h = 5 cm', 'V = 30 × 5', 'V = 150 cm³'], bad: 1, f: 'Il manque le tiers : V = (30 × 5) ÷ 3 = 50 cm³.', a: 'نسينا القسمة على 3.' },
        { l: ['Cône : r = 3 cm, h = 4 cm', 'aire de la base = 2 × π × 3', 'V = aire × h ÷ 3'], bad: 1, f: '2 × π × r est le périmètre. L’aire est π × r × r.', a: 'هذا المحيط وليس المساحة.' },
        { l: ['Prisme : 90 cm³', 'pyramide de même base et même hauteur', 'donc 45 cm³'], bad: 2, f: 'La pyramide est le tiers du prisme : 30 cm³.', a: 'الثلث: 30.' },
      ]),
      K.vf(3, [
        ['Un cône a le tiers du volume du cylindre de même base et même hauteur.', true, 'Tu l’as vu : trois cônes remplissent le cylindre.', 'ثلاثة مخاريط تعمر الأسطوانة.'],
        ['Si la hauteur d’un cône double, son volume double.', true, 'Le volume est proportionnel à la hauteur.', 'الحجم متناسب مع الارتفاع.'],
        ['Si le côté de la base carrée double, le volume double.', false, 'La base est multipliée par 4.', 'القاعدة تضرب في 4.'],
        ['La hauteur d’une pyramide est toujours la longueur d’une arête.', false, 'C’est la distance du sommet au plan de la base.', 'هي المسافة من الرأس إلى مستوى القاعدة.'],
        ['Un cône de révolution s’obtient en faisant tourner un triangle rectangle.', true, 'Autour d’un côté de l’angle droit.', 'حول أحد ضلعي الزاوية القائمة.'],
      ]),
    ]),
    sym: lesson('sym', ['La symétrie axiale', 'التماثل المحوري', 'Ton image dans un miroir n’est pas où tu la crois.', 'صورتك في المرآة ليست حيث تظن.'],
      ['Place l’image', 'ضع المماثل', 'Trois axes, dont un penché'], G.sym, [
      K.estimate(0, { hook: HOOK.sym, t: 'Le miroir', ta: 'المرآة', q: 'Tu es à 2 m d’un grand miroir. Tu recules de 1 m. La distance entre toi et ton image augmente de…', qa: 'أنت على بعد 2 m من المرآة وتتراجع 1 m. المسافة بينك وبين صورتك تزداد بـ…',
        opts: [['0 m', 'لا تتغير', 'L’image ne reste pas sur place : elle bouge aussi.', 'الصورة لا تبقى في مكانها.'], ['1 m', 'متر واحد', 'Toi, tu recules de 1 m. Mais ton image, que fait-elle ?', 'أنت تتراجع مترا، وماذا تفعل صورتك؟'], ['2 m', 'متران', 'L’image est aussi loin derrière le miroir que toi devant : tu recules de 1 m, elle aussi. [[4 → 6]] m.', 'الصورة تبعد خلف المرآة بقدر بعدك أمامها: تتحرك هي أيضا.']], good: 2 }),
      miroir,
      K.detective(2, [
        { l: ['(Δ) est la médiatrice de [AA′]', 'donc (AA′) ⊥ (Δ)', 'et le milieu de [AA′] est A'], bad: 2, f: 'Le milieu de [AA′] est un point de (Δ), pas le point A.', a: 'منتصف [AA′] نقطة من المحور وليس A.' },
        { l: ['A′ et B′ sont les symétriques de A et B', 'donc [A′B′] est le symétrique de [AB]', 'donc A′B′ = 2 × AB'], bad: 2, f: 'La symétrie conserve les longueurs : A′B′ = AB.', a: 'التماثل يحافظ على المسافات: A′B′ = AB.' },
        { l: ['M appartient à (Δ)', 'donc son symétrique est M lui-même', 'et MM′ = 2 cm'], bad: 2, f: 'M′ = M, donc MM′ = 0.', a: 'M′ = M إذن MM′ = 0.' },
      ]),
      K.vf(3, [
        ['Le symétrique d’un cercle a le même rayon.', true, 'La symétrie conserve les longueurs.', 'التماثل يحافظ على المسافات.'],
        ['Trois points alignés ont des images alignées.', true, 'La symétrie conserve l’alignement.', 'التماثل يحافظ على الاستقامية.'],
        ['Un segment et son symétrique sont toujours parallèles.', false, 'Seulement dans certaines positions : un segment penché par rapport à (Δ) a une image penchée de l’autre côté.', 'ليس دائما: يتوقف على وضعية القطعة بالنسبة للمحور.'],
        ['Un carré a 4 axes de symétrie.', true, 'Les deux diagonales et les deux médiatrices des côtés.', 'القطران وواسطا الأضلاع.'],
        ['La diagonale d’un rectangle non carré est un axe de symétrie.', false, 'En pliant le long de la diagonale, les deux moitiés ne se superposent pas.', 'عند الطي على القطر لا يتطابق النصفان.'],
      ]),
    ]),
    mid: lesson('mid', ['La droite des milieux', 'مستقيم المنتصفين', 'Mesurer une longueur que l’on ne peut pas parcourir.', 'قياس طول لا يمكن قطعه.'],
      ['Deux points qui glissent', 'نقطتان تنزلقان', 'Quand (MN) devient-elle parallèle ?'], G.mid, [
      K.estimate(0, { hook: HOOK.mid, t: 'La mare', ta: 'البركة', q: 'Une mare sépare B et C. D’un point A, tu vas jusqu’au milieu M de [AB] et au milieu N de [AC]. Tu mesures MN = 35 m. Et BC ?', qa: 'بركة تفصل B عن C. من A تصل إلى منتصفي [AB] و [AC] وتقيس MN = 35 m. كم BC؟',
        opts: [['35 m', '35 مترا', 'MN est plus près de A : le triangle s’élargit en descendant.', 'المثلث يتسع كلما ابتعدنا عن A.'], ['70 m', '70 مترا', 'BC est le double de MN. La suite de la leçon montre pourquoi on peut l’affirmer.', 'BC ضعف MN، وسيظهر السبب في الدرس.'], ['On ne peut pas savoir sans la forme du triangle.', 'لا يمكن دون معرفة شكل المثلث', 'Surprenant : la forme ne compte pas. Tu le vérifieras au labo.', 'الشكل لا يؤثر، ستتحقق في المختبر.']], good: 1 }),
      milieux,
      K.detective(2, [
        { l: ['M milieu de [AB], N milieu de [AC]', 'donc (MN) // (BC)', 'et MN = 2 × BC'], bad: 2, f: 'C’est l’inverse : BC = 2 × MN.', a: 'العكس: BC = 2 × MN.' },
        { l: ['M milieu de [AB], N un point de [AC]', 'donc N est entre A et C', 'donc (MN) // (BC)'], bad: 2, f: 'N doit être le milieu de [AC] : avec un seul milieu, rien n’est sûr.', a: 'يجب أن يكون N منتصف [AC].' },
        { l: ['M milieu de [AB] et (MN) // (BC)', 'N est sur [AC]', 'donc AN = AC'], bad: 2, f: 'La réciproque dit : N est le milieu de [AC], donc AN = AC ÷ 2.', a: 'N منتصف [AC] إذن AN = AC ÷ 2.' },
      ]),
      K.vf(3, [
        ['La droite des milieux est parallèle au troisième côté.', true, 'C’est la propriété directe.', 'هذه هي الخاصية المباشرة.'],
        ['Un triangle a une seule droite des milieux.', false, 'Il en a trois, une pour chaque paire de côtés.', 'له ثلاثة مستقيمات.'],
        ['Si MN = BC ÷ 2, alors M et N sont forcément les milieux.', false, 'Avec BC = 8 cm, par exemple, un segment de 4 cm peut aussi joindre d’autres points des deux côtés. La longueur seule ne suffit pas.', 'الطول وحده لا يكفي.'],
        ['Si BC = 9 cm, le segment des milieux mesure 4,5 cm.', true, 'La moitié de 9.', 'نصف 9.'],
        ['La parallèle à (BC) passant par le milieu de [AB] coupe [AC] en son milieu.', true, 'C’est la réciproque.', 'هذه هي الخاصية العكسية.'],
      ]),
    ]),
  };
};
