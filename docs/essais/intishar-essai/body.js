/* الدرس 11: انتشار الضوء. المحتوى من pc2ac، s2.js، الدرس propagation */
const T=(x,y,s,c='#fff',z=18)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${c}">${s}</text>`;
const svg=(vb,label,body,cls='stage',id='')=>`<div class="${cls}"><svg ${id?`id="${id}" `:''}viewBox="${vb}" role="img" aria-label="${label}">${body}</svg></div>`;
let pic;
const pupil=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}"/><path d="M${x-22} ${y+62}q0-42 22-42t22 42Z" fill="${c}"/>`;
/* ممر على شكل L من الأعلى: الجدار يحجب الزاوية */
const corner=(extra='')=>`<path d="M8 72H280V6H352V124H8Z" fill="#14324a" stroke="#b7adf5" stroke-width="4" stroke-linejoin="round"/>
 <circle cx="44" cy="98" r="13" fill="#6ccdb6"/>${T(92,104,'Toi','#fff',17)}<circle cx="316" cy="30" r="13" fill="#e371cb"/>${T(316,66,'Ton ami','#fff',15)}${extra}`;
const HOOK=()=>`<div class="art"><svg viewBox="0 100 576 340" role="img" style="overflow:visible" aria-label="Un couloir : deux élèves séparés par le coin d’un mur">${GLOW}<image href="${PHONE}" x="-100" y="-94" width="776" height="647"/>${rings(300,300,190)}
 <g class="rise"><g transform="translate(36 128) scale(1.4)">${corner(`<path d="M296 22q-10 9 0 18M284 16q-18 15 0 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g class="qm">${T(190,108,'?','#FFD27A',40)}</g>`)}</g></g></svg></div>`;

function start(){Object.keys(err).forEach(k=>err[k]=0);guess='';
 screen(`<div class="mat">Physique-Chimie <span lang="ar" class="ar">الفيزياء والكيمياء</span></div><small>Leçon 11 · 2APIC</small><h1 class="tt">${t('Propagation de la lumière','انتشار الضوء')}</h1>
 <div class="hook">${t('Ton ami t’appelle derrière le coin. Tu l’entends. <b>Et le voir ?</b>','صاحبك يناديك من وراء الزاوية. تسمعه. <b>وهل تراه؟</b>')}</div>${HOOK()}<p class="but">${t('🎯 Ton but : tracer le chemin de la lumière.','هدفك: أن ترسم مسار الضوء.')}</p><div id="c"></div>`);
 btn($('#c'),t('▶\uFE0E Relève le défi','ارفع التحدي'),b=>{b.remove();say('intro',[],()=>setTimeout(question,600));},'go').id='play';}

function question(){
 screen(`${pic('Un couloir en L vu de haut',corner(T(190,108,'?','#FFD27A',34)))}<div class="card big">${t('Pourquoi tu ne vois pas ton ami&nbsp;?','لماذا لا ترى صاحبك؟')}</div><p class="ask">👇 ${t('Touche ta réponse.','المس جوابك.')}</p><div id="c"></div>`,0);
 [['La lumière va trop lentement','الضوء بطيء جداً'],['La lumière va en ligne droite','الضوء يسير في خط مستقيم'],['Le mur arrête tout, même le son','الجدار يوقف كل شيء، حتى الصوت']].forEach((x,i)=>btn($('#c'),t(...x),()=>{guess=x[0];lab(i===1);}));say('question',[$('#c')]);}

/* ثلاثة أوراق مثقوبة: المصباح والعين على ارتفاع 110 */
const CX=[115,185,255],HY=[65,110,155];
const holes=h=>{const stop=h.findIndex(k=>HY[k]!==110),end=stop<0?318:CX[stop];
 return `<rect width="360" height="220" fill="#02040A"/><circle cx="32" cy="110" r="18" fill="#FFE600" stroke="#fff" stroke-width="3"/>
 <path id="ray" data-end="${end}" d="M50 110H${end}" stroke="#FFE600" stroke-width="5" fill="none"/><path d="M${Math.min(end,100)-14} 101l14 9-14 9" fill="none" stroke="#FFE600" stroke-width="4"/>
 ${CX.map((x,i)=>{const y=HY[h[i]];return `<path d="M${x} 24V${y-13}M${x} ${y+13}V196" stroke="#9AA3BD" stroke-width="10"/>${T(x,214,i+1,'#fff',15)}<rect data-i="${i}" x="${x-34}" y="16" width="68" height="200" fill="transparent"/>`;}).join('')}
 <path d="M318 110q18-18 34 0q-18 18-34 0Z" fill="#fff"/><circle cx="332" cy="110" r="7" fill="${stop<0?'#FFE600':'#14213D'}"/>${T(318,48,stop<0?'Je vois':'Rien',stop<0?'#8BE0B0':'#FF8A80',20)}`;};
function lab(good){const h=[0,2,1];let phase=0,aligned='';
 screen(`<h2>${t('Fais arriver la lumière à l’œil.','أوصل الضوء إلى العين.')}</h2>${svg('0 0 360 220','Une lampe, trois cartons troués et un œil',holes(h),'stage','hb')}<p class="ask" id="n" aria-live="polite">👇 ${t('Touche un carton : son trou bouge.','المس ورقة: يتحرك ثقبها.')}</p><div class="two three" id="c"></div>`,1);
 [0,1,2].forEach(i=>btn($('#c'),t('Carton '+(i+1),'الورقة '+(i+1)),()=>{if(phase===2)return;h[i]=(h[i]+1)%3;$('#hb').innerHTML=holes(h);const ok=h.every(k=>k===1);
  if(!phase&&ok){phase=1;$('#n').innerHTML='🎯 '+t('Maintenant, déplace un seul carton.','والآن حرّك ورقة واحدة.');}
  else if(phase===1&&!ok){phase=2;$('#n').innerHTML='';lock('#c button');msg(good,t(`Ton choix : « ${guess} ». ${good?'Bravo.':'Regarde bien.'} La lumière va en <b>ligne droite</b>. Elle ne tourne pas le coin.`,'ينتشر الضوء في خط مستقيم، ولا ينعطف مع الزاوية.'));
   $('#fb').insertAdjacentHTML('beforeend',`<div class="card">${t('Le <b>rayon lumineux</b> : une droite avec une flèche.','الشعاع الضوئي: مستقيم بسهم.')}${t('Le son, lui, contourne le coin.','أما الصوت فيلتف حول الزاوية.')}</div>`);next(milieux);say('droit',[$('#fb .next')]);}}));
 $('#hb').addEventListener('click',e=>{const i=e.target.getAttribute('data-i');if(i!==null&&!$('#c').classList.contains('wait'))$('#c').children[+i].click();});
 say('lab',[$('#c'),$('#n')]);}

/* أسئلة متتابعة: الخيار الخاطئ يعطي تلميحاً، لا الجواب */
function quiz(list,title,dot,key,then){let k=0;const show=()=>{const q=list[k];
 screen(`<h2>${t(...title)}</h2><small>${k+1} / ${list.length}</small>${q.art}<div class="big obj">${t(...q.ask)}</div><p class="ask">👇 ${t('Touche ta réponse.','المس جوابك.')}</p><div id="c"${q.opts.length===2?' class="two"':''}></div>`,dot);
 q.opts.forEach((o,i)=>btn($('#c'),t(...o),b=>{if(i===q.good){b.classList.add('right');lock('#c button');msg(true,t(...q.yes));next(()=>{++k<list.length?show():then();});}else{err[key]++;b.disabled=true;msg(false,t(...q.no));}}));if(!k)say(key,[$('#c')]);};show();}

const lamp=`<circle cx="70" cy="58" r="20" fill="#FFE600" stroke="#fff" stroke-width="3"/>`;
const pane=(op,after,c='#dfe6ff')=>`${lamp}<path d="M92 58H176" stroke="#FFE600" stroke-width="5"/><rect x="176" y="14" width="18" height="92" rx="4" fill="${c}" fill-opacity="${op}" stroke="#fff" stroke-width="3"/>${after}`;
const MIL=[['Transparent','شفاف'],['Translucide','شبه شفاف'],['Opaque','غير شفاف']];
function milieux(){quiz([
 {art:pic('La vitre d’un bus',pane(.15,'<path d="M196 58H320" stroke="#FFE600" stroke-width="5"/>')),ask:['La vitre du bus','زجاج الحافلة'],opts:MIL,good:0,yes:['La lumière passe. Tu vois nettement à travers.','يمر الضوء وترى من خلاله بوضوح.'],no:['À travers la vitre, vois-tu nettement la rue ?','هل ترى الشارع بوضوح من خلالها؟']},
 {art:pic('Un papier calque',pane(.6,'<path d="M196 58L300 24M196 58H300M196 58L300 92" stroke="#FFE600" stroke-width="3" stroke-opacity=".6"/>')),ask:['Le papier calque','ورق الكالك'],opts:MIL,good:1,yes:['La lumière passe, mais l’image n’est pas nette.','يمر الضوء لكن الرؤية غير واضحة.'],no:['La lumière passe-t-elle ? Vois-tu nettement ?','هل يمر الضوء؟ وهل ترى بوضوح؟']},
 {art:pic('Une porte en bois',pane(1,'','#A0652F')),ask:['La porte en bois','باب من خشب'],opts:MIL,good:2,yes:['La porte arrête la lumière.','الباب يوقف الضوء.'],no:['Derrière la porte, la lumière arrive-t-elle ?','هل يصل الضوء خلف الباب؟']}],['Laisse-t-il passer la lumière ?','هل يمرر الضوء؟'],2,'milieux',faisceaux);}

const fan=(y0,y1)=>y0.map((a,i)=>{const b=y1[i],m=(a+b)/2;return `<path d="M60 ${a}L300 ${b}" stroke="#FFE600" stroke-width="4"/><path d="M172 ${m-7}L186 ${m}L172 ${m+7}" fill="none" stroke="#FFE600" stroke-width="3"/>`;}).join('');
const BEAM=[[[65,65,65],[20,65,110],['Divergent','متباعدة']],[[30,65,100],[30,65,100],['Parallèle','متوازية']],[[20,65,110],[65,65,65],['Convergent','متجمعة']]];
function faisceaux(){let k=0,done=false;const draw=()=>`<rect width="360" height="130" fill="#02040A"/>${fan(BEAM[k][0],BEAM[k][1])}${T(180,122,BEAM[k][2][0],'#fff',17)}`;
 screen(`<h2>${t('Change la forme du faisceau.','غيّر شكل الحزمة.')}</h2><div class="card">${t('Un <b>faisceau</b> : plusieurs rayons ensemble.','الحزمة الضوئية: عدة أشعة مجتمعة.')}</div>${svg('0 0 360 130','Un faisceau de trois rayons',draw(),'stage','fb3')}<p class="ask" id="n" aria-live="polite"></p><div class="two" id="c"></div>`,3);
 const got=new Set();const goal=()=>{$('#n').innerHTML=!got.has(1)?t('🎯 1. Rends les rayons parallèles.','اجعل الأشعة متوازية.'):!got.has(2)?t('🎯 2. Fais un faisceau convergent.','اصنع حزمة متجمعة.'):t('✔︎ Les deux sont faits.','أنجزت المهمتين.');};goal();
 [[-1,['Écarte','باعد']],[1,['Resserre','قرّب']]].forEach(([d,l])=>btn($('#c'),t(...l),()=>{k=Math.max(0,Math.min(2,k+d));$('#fb3').innerHTML=draw();if(k===1||(k===2&&got.has(1)))got.add(k);goal();
  if(!done&&got.has(2)){done=true;msg(true,t('Divergent : les rayons s’écartent. Parallèle : même écart. Convergent : ils se rapprochent.','متباعدة: تتباعد الأشعة. متوازية: نفس البعد. متجمعة: تتقارب.'));next(vitesse);}}));
 say('faisceaux',[$('#c')]);}

function vitesse(){quiz([
 {art:pic('Un ballon frappé, loin dans un stade',`<circle cx="70" cy="66" r="24" fill="#fff"/><path d="M70 55l11 8-4 13h-14l-4-13Z" fill="#14213D"/><path d="M100 46l34-14M104 66h42M100 86l34 14" stroke="#FFD27A" stroke-width="4"/>${pupil(292,36,'#6ccdb6')}`),ask:['Au stade, tu vois le tir. Tu l’entends après. Pourquoi ?','في الملعب ترى التسديدة ثم تسمعها. لماذا؟'],opts:[['La lumière va plus vite que le son','الضوء أسرع من الصوت'],['Le bruit part en retard','الصوت ينطلق متأخراً']],good:0,yes:['Lumière : environ 300 000 km/s. Son : environ 340 m/s.','الضوء حوالي 300000 km في الثانية، والصوت 340 m في الثانية.'],no:['Le pied touche le ballon une seule fois.','القدم تلمس الكرة مرة واحدة.']},
 {art:pic('Le Soleil et la Terre',`<circle cx="60" cy="64" r="36" fill="#FFE600"/><circle cx="310" cy="64" r="14" fill="#5C7CFA"/><path d="M102 64H290" stroke="#FFE600" stroke-width="4" stroke-dasharray="10 8"/>`),ask:['La lumière du Soleil arrive en…','يصل ضوء الشمس بعد...'],opts:[['environ 8 minutes','حوالي 8 دقائق'],['0 seconde','صفر ثانية']],good:0,yes:['Environ 8 min 20 s. Elle va très vite, mais le Soleil est très loin.','حوالي 8 دقائق و20 ثانية. سريع جداً لكن الشمس بعيدة جداً.'],no:['Rien ne voyage en zéro seconde sur 150 millions de km.','لا شيء يقطع 150 مليون كيلومتر في صفر ثانية.']},
 {art:pic('Des étoiles',[[60,40],[140,90],[220,30],[300,80],[180,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')),ask:['L’année-lumière est…','السنة الضوئية...'],opts:[['une durée','مدة زمنية'],['une distance','مسافة']],good:1,yes:['C’est le chemin parcouru par la lumière en un an.','هي المسافة التي يقطعها الضوء في سنة.'],no:['Le mot « année » trompe. On mesure quoi entre deux étoiles ?','كلمة سنة خادعة. ماذا نقيس بين نجمين؟']}],['La lumière est-elle rapide ?','هل الضوء سريع؟'],4,'vitesse',rappel);}

function rappel(){quiz([{art:pic('Un tissu rouge sous une lampe verte',`<circle cx="82" cy="62" r="26" fill="#00E05A" stroke="#fff" stroke-width="3"/>${T(180,80,'→','#fff',40)}<rect x="240" y="30" width="72" height="62" rx="10" fill="#E53935" stroke="#fff" stroke-width="3"/>`),ask:['Sous la lumière verte, un tissu rouge paraît…','تحت الضوء الأخضر يبدو الثوب الأحمر...'],opts:[['rouge','أحمر'],['presque noir','شبه أسود']],good:1,yes:['Il n’a pas de rouge à renvoyer.','لا يجد ضوءاً أحمر ينشره.'],no:['Quelle couleur de lumière arrive sur le tissu ?','ما لون الضوء الذي يصله؟']}],['Tu te rappelles ?','تذكّر من الدرس السابق'],5,'rappel',sentence);}

function sentence(){const W=[['Ton ami diffuse la lumière.','صاحبك ينشر الضوء.'],['La lumière part en ligne droite.','ينطلق الضوء في خط مستقيم.'],['Le mur, opaque, l’arrête.','الجدار غير الشفاف يوقفه.'],['Elle n’entre pas dans ton œil.','فلا يدخل إلى عينك.']];let k=0;
 screen(`<h2>${t('Dernière mission : explique.','المهمة الأخيرة: فسّر.')}</h2><div class="big">${t('Pourquoi tu ne vois pas ton ami&nbsp;? Mets en ordre.','لماذا لا ترى صاحبك؟ رتّب.')}</div>${pic('Un couloir en L vu de haut',corner())}<div class="card" id="s"></div><p class="ask" id="n" aria-live="polite"></p><div id="c"></div>`,6);
 const hint=[['D’où part la lumière ?','من أين ينطلق الضوء؟'],['Comment avance-t-elle ?','كيف يتقدم؟'],['Que rencontre-t-elle ?','ماذا يصادف؟'],['Qu’arrive-t-il à ton œil ?','ماذا يقع لعينك؟']];
 const ORD=[['1re','الأولى'],['2e','الثانية'],['3e','الثالثة'],['4e','الرابعة']];
 const goal=()=>{$('#n').innerHTML=k<4?'👇 '+t(`Touche la ${ORD[k][0]} phrase.`,`المس الجملة ${ORD[k][1]}.`):'';$('#s').innerHTML=W.slice(0,k).map((w,j)=>`<div>${j+1}. ${t(...w)}</div>`).join('');$('#s').style.display=k?'':'none';};goal();
 [2,0,3,1].forEach(i=>btn($('#c'),t(...W[i]),b=>{if(i===k){k++;b.disabled=true;goal();$('#fb').innerHTML='';if(k===4)next(end,t('Le résumé →','الخلاصة'));}else{err.phrase++;msg(false,t(...hint[k]));}}));say('phrase',[$('#c'),$('#n')]);}

function end(){screen(`<h2>${t('Ce que tu as compris','ما فهمته')}</h2>${svg('0 0 360 220','Lumière en ligne droite',holes([1,1,1]))}
 <div class="card">${t('Dans un milieu transparent et homogène (le même partout), la lumière va en ligne droite.','في وسط شفاف ومتجانس (نفسه في كل مكان) ينتشر الضوء في خط مستقيم.')}</div>
 <div class="card">${t('Transparent, translucide, opaque.','شفاف، شبه شفاف، غير شفاف.')}</div>
 <div class="card">${t('Faisceau : divergent, convergent ou parallèle.','الحزمة: متباعدة أو متجمعة أو متوازية.')}</div>
 <div class="card">${t('Dans l’air, environ 300 000 km/s.','في الهواء حوالي 300000 km في الثانية.')}</div>
 <div class="card"><b>${t('Retour au couloir','نعود إلى الممر')}</b><p>${t('Avec un miroir au coin, tu peux voir ton ami. Le miroir renvoie la lumière. Elle repart en ligne droite.','بمرآة في الزاوية ترى صاحبك. المرآة ترد الضوء، فينطلق من جديد في خط مستقيم.')}</p></div>
 <p><b>${t('Dis à ton voisin : pourquoi on l’entend sans le voir ?','اشرح لمن بجانبك: لماذا نسمعه ولا نراه؟')}</b></p>
 <div class="card"><small>Pour le professeur. Premier choix : « ${guess} »</small><small>Erreurs : milieux ${err.milieux} · vitesse ${err.vitesse} · rappel ${err.rappel} · phrase ${err.phrase}</small></div><button id="a">${t('Recommencer','أعد الدرس')}</button>`,6);$('#a').onclick=start;say('fin');}
