/* pc2ac · the hook line of each lesson: one short, surprising fact that makes the pupil want the answer, and a sharper question */
(() => {
const PC = window.PC2AC;
/* the spoken challenge of each lesson (Darija, Sada voice); audio in voix/<id>.mp3 */
PC.VOIX = {
 "air": "طلعتي لتوبقال، قربتي للشمس، وبردتي كتر! كيفاش هادشي؟",
 "proprietes-air": "كورة خاوية وكورة منفوخة. شكون فيهم تقل؟ وما تقوليش الهوا ما كيوزنش!",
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
 "alternatif": "الضو فدارك كيبدل الاتجاه، والبولة ما كترمشش. واش كتصدق هادشي؟",
 "installation": "جوج تقابي فالبريز، بحال بحال. واحد يقدر يضربك. شنو الفرق؟ وعمرك ما تجربها بصبعك!"
};
PC.HOOKS = {
  air: { tease: { fr: 'Au sommet, tu es 2,4 km plus près du Soleil qu’à Imlil… et il fait environ 15 °C de moins.', ar: 'في القمة أنت أقرب إلى الشمس بـ 2,4 km من إمليل… والجو أبرد بحوالي 15 °C.' },
    q: { fr: 'Plus près du Soleil, et pourtant plus froid. Pourquoi ?', ar: 'أقرب إلى الشمس ومع ذلك أبرد. لماذا؟' } },
  'proprietes-air': { tease: { fr: 'L’air est invisible. Pourtant, ta chambre en contient environ 60 kg.', ar: 'الهواء لا يُرى. ومع ذلك تحتوي غرفتك على حوالي 60 kg منه.' },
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
    q: { fr: 'Alors, qu’est-ce qui a changé ?', ar: 'إذن، ما الذي تغيّر؟' } },
  propagation: { tease: { fr: 'L’éclair et le tonnerre naissent au même instant. Tu les reçois à plusieurs secondes d’écart.', ar: 'البرق والرعد يولدان في نفس اللحظة. وتتلقاهما بفارق عدة ثوان.' } },
  applications: { tease: { fr: 'À midi, ton ombre tient sous tes pieds. Le soir, elle mesure plusieurs mètres. Tu n’as pas grandi.', ar: 'عند الزوال يكون ظلك تحت قدميك. وفي المساء يبلغ عدة أمتار. وأنت لم تكبر.' } },
  lentilles: { tease: { fr: 'Une simple goutte d’eau transforme l’écran de ton téléphone en microscope.', ar: 'قطرة ماء بسيطة تحوّل شاشة هاتفك إلى مجهر.' } },
  alternatif: { tease: { fr: 'Le courant de ta prise change de sens 100 fois par seconde. Et ta lampe ne clignote pas… à tes yeux.', ar: 'تيار مأخذك يغير منحاه 100 مرة في الثانية. ومصباحك لا يرمش… في عينيك.' } },
  installation: { tease: { fr: 'Les deux trous de ta prise se ressemblent. Pourtant, un seul des deux peut t’électrocuter.', ar: 'ثقبا مأخذك متشابهان. ومع ذلك، واحد منهما فقط يمكن أن يصعقك.' } },
};
})();
