/* pc2ac · the hook line of each lesson: one short, surprising fact that makes the pupil want the answer, and a sharper question */
(() => {
const PC = window.PC2AC;
/* the spoken challenge of each lesson (Darija, Sada voice); audio in voix/<id>.mp3 */
PC.VOIX = {
 "air": "طلعتي لتوبقال، قربتي للشمس، وبردتي كتر! كيفاش هادشي؟",
 "proprietes-air": "كورة خاوية وكورة منفوخة. واش الميزان غادي يحس بالفرق؟ تقديرك!",
 "molecules": "قسم السكر، وعاود قسم، وعاود قسم. واش غادي توقف شي مرة؟",
 "combustions": "العافية ديال البوطا ولات صفرا. عادي؟ رد بالك، هادي ماشي لعبة!",
 "reaction": "الخبز تحمر، والحديد صدا، والما غلا. واحد فيهم ماشي بحال خوتو. شكون؟",
 "lois": "خمسة كيلو ديال الحطب، وبقات غير شوية ديال الرماد. فين مشا الباقي؟",
 "matieres": "الميكة جاية من البترول، والبترول من تحت الأرض. إيوا واش هي طبيعية؟",
 "pollution": "نفس الطوموبيلات ونفس الدخان. علاش شي نهارات الهوا كيخنق كتر؟",
 "sources": "القمر ضاوي على المدينة كلها. واش عندو شي بولة من لداخل؟",
 "couleurs": "القفطان خضر برا، وولا كحل فالحانوت. واش مول الحانوت غشك؟",
 "propagation": "شفتي البرق، ومن بعد عاد سمعتي الرعد. شكون فيهم اللي تعطل؟",
 "applications": "فنص النهار خيالك قصير، وفالعشية طويل. واش كبرتي فنهار واحد؟",
 "lentilles": "قطرة ديال الما فوق التيليفون. شنو غادي توريك؟ خمم مزيان!",
 "alternatif": "التيار فالبريز كيوقف مية مرة فالثانية، وعمرك ما شفتيه. واش كتصدق هادشي؟",
 "installation": "جوج تقابي فالبريز، بحال بحال. واحد يقدر يضربك. شنو الفرق؟ وعمرك ما تجربها بصبعك!"
};
PC.HOOKS = {
  air: { tease: { fr: 'Au sommet, tu es 2,4 km plus près du Soleil qu’à Imlil… et il fait environ 15 °C de moins.', ar: 'في القمة أنت أقرب إلى الشمس بـ 2,4 km من إمليل… والجو أبرد بحوالي 15 °C.' },
    q: { fr: 'Plus près du Soleil, et pourtant plus froid. Pourquoi ?', ar: 'أقرب إلى الشمس ومع ذلك أبرد. لماذا؟' } },
  'proprietes-air': { tease: { fr: 'Un ballon vide, puis le même ballon gonflé. La balance verra-t-elle la différence ?', ar: 'كرة فارغة، ثم الكرة نفسها منفوخة. هل سيلاحظ الميزان الفرق؟' },
    q: { fr: 'Alors, un ballon qu’on regonfle devient-il plus lourd ?', ar: 'إذن، هل تصبح الكرة أثقل عندما ننفخها؟' } },
  molecules: { tease: { fr: 'Une cuillère de sucre contient environ 7 000 milliards de milliards de molécules.', ar: 'ملعقة سكر واحدة تحتوي على حوالي 7000 مليار مليار جزيء.' } },
  combustions: { tease: { fr: 'Une flamme jaune sous ta théière peut produire un gaz mortel, sans odeur et sans couleur.', ar: 'لهب أصفر تحت برّادك قد ينتج غازاً قاتلاً، بلا رائحة ولا لون.' },
    q: { fr: 'Flamme bleue, puis flamme jaune : qu’est-ce qui a changé ?', ar: 'لهب أزرق ثم لهب أصفر: ما الذي تغيّر؟' } },
  reaction: { tease: { fr: 'Trois changements sous tes yeux, chaque matin. Un seul n’est pas une réaction chimique.', ar: 'ثلاثة تحولات أمام عينيك كل صباح. واحد فقط ليس تفاعلاً كيميائياً.' } },
  lois: { tease: { fr: '5 kg de bois brûlent. Il reste une poignée de cendres. Plus de 4 kg ont « disparu ».', ar: 'تحترق 5 kg من الخشب. تبقى حفنة من الرماد. أكثر من 4 kg «اختفت».' },
    q: { fr: 'Où sont passés les kilos manquants ?', ar: 'أين ذهبت الكيلوغرامات الناقصة؟' } },
  matieres: { tease: { fr: 'Le sac du souk a commencé sa vie il y a des millions d’années, sous terre.', ar: 'بدأ كيس السوق حياته قبل ملايين السنين، تحت الأرض.' } },
  pollution: { tease: { fr: 'Mêmes voitures, mêmes usines, même fumée chaque jour. Mais certains jours, l’air devient irrespirable.', ar: 'نفس السيارات ونفس المصانع ونفس الدخان كل يوم. لكن في بعض الأيام يصبح الهواء خانقاً.' },
    q: { fr: 'Qu’est-ce qui change, ces jours-là ?', ar: 'ما الذي يتغير في تلك الأيام؟' } },
  sources: { tease: { fr: 'La Lune éclaire toute la médina. Pourtant, elle ne produit pas la moindre lumière.', ar: 'القمر يضيء المدينة العتيقة كلها. ومع ذلك فهو لا ينتج أي ضوء.' } },
  couleurs: { tease: { fr: 'Le même caftan est vert dehors et noir dans la boutique. Le tissu, lui, n’a pas changé.', ar: 'نفس القفطان أخضر في الخارج وأسود في المتجر. والقماش لم يتغير.' },
    q: { fr: 'Pourquoi le tissu vert paraît-il noir sous cette lumière rouge ?', ar: 'لماذا يبدو الثوب الأخضر أسود تحت هذا الضوء الأحمر؟' } },
  propagation: { tease: { fr: 'L’éclair et le tonnerre naissent au même instant. Tu les reçois à plusieurs secondes d’écart.', ar: 'البرق والرعد يولدان في نفس اللحظة. وتتلقاهما بفارق عدة ثوان.' } },
  applications: { tease: { fr: 'À midi, ton ombre tient sous tes pieds. Le soir, elle mesure plusieurs mètres. Tu n’as pas grandi.', ar: 'عند الزوال يكون ظلك تحت قدميك. وفي المساء يبلغ عدة أمتار. وأنت لم تكبر.' } },
  lentilles: { tease: { fr: 'Une simple goutte d’eau peut te montrer sur ton écran ce que tes yeux ne voient pas.', ar: 'قطرة ماء بسيطة يمكن أن تريك على شاشتك ما لا تراه عيناك.' },
    q: { fr: 'Pourquoi les points de l’écran paraissent-ils plus gros sous la goutte ?', ar: 'لماذا تبدو نقط الشاشة أكبر تحت القطرة؟' } },
  alternatif: { tease: { fr: 'Le courant de ta prise s’annule 100 fois par seconde. Et tu ne l’as jamais vu.', ar: 'تيار مأخذك ينعدم 100 مرة في الثانية. ولم تره قط.' },
    q: { fr: 'La prise porte « ~ » et « 50 Hz ». La pile, non. Quelle différence ?', ar: 'على المأخذ «~» و«50 Hz»، وليسا على العمود. ما الفرق؟' } },
  installation: { tease: { fr: 'Les deux trous de ta prise se ressemblent. Pourtant, un seul des deux peut t’électrocuter.', ar: 'ثقبا مأخذك متشابهان. ومع ذلك، واحد منهما فقط يمكن أن يصعقك.' } },
};

/* hook options rewritten so that neither length nor wording gives the answer away */
const O = (fr, ar, ok) => ok ? { fr, ar, ok: true } : { fr, ar };
const NEW = {
  air: [O('La couche d’air où l’on vit est plus froide en haut.', 'طبقة الهواء التي نعيش فيها أبرد في الأعلى.', 1), O('Au sommet, on est en fait plus loin du Soleil.', 'في القمة نكون في الحقيقة أبعد عن الشمس.'), O('Au sommet, il n’y a plus d’air du tout.', 'في القمة لا يوجد هواء إطلاقاً.')],
  'proprietes-air': [O('Oui, il devient un peu plus lourd.', 'نعم، يصبح أثقل قليلاً.', 1), O('Non, sa masse ne change pas du tout.', 'لا، كتلتها لا تتغير إطلاقاً.'), O('Non, il devient un peu plus léger.', 'لا، تصبح أخف قليلاً.')],
  molecules: [O('Jusqu’à une toute petite particule qui est encore du sucre.', 'إلى دقيقة صغيرة جداً ما زالت سكراً.', 1), O('À l’infini : on peut toujours couper le sucre en deux.', 'إلى ما لا نهاية: يمكن دائماً قسم السكر إلى نصفين.'), O('Jusqu’à un moment où le sucre disparaît complètement.', 'إلى أن يختفي السكر تماماً.')],
  matieres: [O('Non, car on l’obtient par des réactions chimiques.', 'لا، لأننا نحصل عليه بتفاعلات كيميائية.', 1), O('Oui, car le pétrole qui le compose est naturel.', 'نعم، لأن البترول الذي يتكون منه طبيعي.'), O('Oui, car il vient du sous-sol, comme les roches.', 'نعم، لأنه يأتي من باطن الأرض مثل الصخور.')],
  pollution: [O('Les jours sans vent.', 'الأيام التي لا ريح فيها.', 1), O('Les jours de grand vent.', 'أيام الرياح القوية.'), O('Les jours de pluie.', 'أيام المطر.')],
  couleurs: [O('Cette lumière ne contient pas le vert que le tissu renvoie.', 'هذا الضوء لا يحتوي على الأخضر الذي ينشره الثوب.', 1), O('Le rouge se mélange au vert du tissu et fabrique du noir.', 'يختلط الأحمر بأخضر الثوب فيعطي الأسود.'), O('Cette lumière rouge est trop faible pour que l’œil voie.', 'هذا الضوء الأحمر أضعف من أن ترى به العين.')],
  lentilles: [O('La goutte bombée dévie la lumière.', 'القطرة المحدبة تحرف الضوء.', 1), O('La chaleur de l’écran agrandit les points.', 'حرارة الشاشة تكبّر النقط.'), O('L’eau ajoute sa propre lumière.', 'الماء يضيف ضوءه الخاص.')],
  alternatif: [O('La tension de la prise change de sens sans arrêt.', 'توتر المأخذ يغير منحاه باستمرار.', 1), O('La prise donne la même chose que la pile, en plus fort.', 'المأخذ يعطي ما يعطيه العمود، لكن بقوة أكبر.'), O('La tension de la pile change de sens sans arrêt.', 'توتر العمود يغير منحاه باستمرار.')],
  installation: [O('L’un des deux fils est à une tension dangereuse, pas l’autre.', 'أحد السلكين تحت توتر خطير، والآخر لا.', 1), O('L’un des deux trous est simplement en panne.', 'أحد الثقبين معطل ببساطة.'), O('Le courant ne sort que si une lampe est branchée.', 'لا يخرج التيار إلا إذا وُصل مصباح.')]
};
/* put the right answer at a chosen place (it was in the middle most of the time) */
const move = (arr, from, to) => { const a = arr.slice(); a.splice(to, 0, a.splice(from, 1)[0]); return a; };
const HPOS = [0, 2, 1, 2, 0, 1, 2, 0, 1, 2, 1, 0, 2, 1, 0];
PC.lessons.forEach(l => {
  const h = l.hook; if (!h) return;
  if (NEW[l.id]) h.options = NEW[l.id];
  if (l.id === 'proprietes-air') h.reveal = { fr: h.reveal.fr + ' Ta chambre en contient environ 60 kg !', ar: h.reveal.ar + ' وغرفتك تحتوي على حوالي 60 kg منه!' };
  h.options = move(h.options, h.options.findIndex(o => o.ok), HPOS[l.n - 1] % h.options.length);
  (l.quiz || []).forEach((q, i) => {
    const to = (l.n + 2 * i + (i > 2 ? 1 : 0)) % q.options.length;
    if (q.whyWrong) q.whyWrong = move(q.whyWrong, q.ok, to);
    q.options = move(q.options, q.ok, to); q.ok = to;
  });
});
})();
