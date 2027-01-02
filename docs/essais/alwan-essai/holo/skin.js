const GLOW='<defs><filter id="gw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feFlood flood-color="#6fe3ee"/><feComposite operator="in" in2="SourceAlpha"/><feGaussianBlur stdDeviation="4" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
/* مظهر الفيديو: خلفية الهاتف، حلقات، أشكال ترتفع، ونص يتبع صوت صدى. الرسوم الفيزيائية (.stage) لا تتغير */
const rings=(cx,cy,r)=>[0,1,2].map(i=>`<ellipse class="ring" style="animation-delay:${i}s" cx="${cx}" cy="${cy}" rx="${r}" ry="${r*.17}" fill="none" stroke="${i===1?'#e371cb':'#b7adf5'}" stroke-width="2.5"/>`).join('')+`<ellipse cx="${cx}" cy="${cy}" rx="${r*.7}" ry="${r*.12}" fill="none" stroke="#b7adf5" stroke-opacity=".6" stroke-width="2"/>`;
HOOK=`<div class="art"><svg viewBox="0 100 576 340" role="img" style="overflow:visible" aria-label="Un maillot en hologramme au-dessus d’un téléphone, une lampe verte">${GLOW}<image href="${PHONE}" x="-100" y="-94" width="776" height="647"/>${rings(300,268,170)}
 <g class="rise"><g class="hov"><g filter="url(#gw)" transform="translate(183 86) scale(.65 .82)">${maillot('rgba(111,227,238,.07)')}</g>${T(300,215,'?','#FFD27A',62)}</g>
 <path d="M84 100v44" stroke="#AEB8DA" stroke-width="3"/><circle cx="84" cy="166" r="24" fill="#00E05A"/><circle cx="84" cy="166" r="34" fill="#00E05A" opacity=".28"/>${T(478,160,'Maillot','#fff',32)}${T(478,198,'rouge','#FF8A80',32)}</g></svg></div>`;
pic=(label,body)=>`<div class="art"><svg viewBox="0 0 360 130" role="img" aria-label="${label}">${GLOW}<defs><radialGradient id="bk" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#0f4a55"/><stop offset="1" stop-color="#0d0b14"/></radialGradient></defs><rect width="360" height="130" fill="url(#bk)"/>${rings(180,124,96)}<g class="rise"><g filter="url(#gw)">${body}</g></g></svg></div>`;
Q=pic('Une lampe verte et un maillot rouge',`<circle cx="82" cy="58" r="26" fill="#00E05A" stroke="#fff" stroke-width="3"/>${T(82,112,'Lampe verte')}${T(180,76,'→','#fff',40)}<rect x="240" y="22" width="72" height="62" rx="10" fill="#E53935" stroke="#fff" stroke-width="3"/>${T(276,112,'Tissu rouge')}`);
const silent=say;
say=function(k,els,done){silent(k,els,done);
 const prev=app.querySelector('.cap');
 const words=LINES[k].split(' '),cap=document.createElement('div');cap.className='cap';cap.lang='ar';cap.setAttribute('aria-hidden','true');
 cap.innerHTML=words.map(w=>`<span>${w}</span>`).join(' ');if(prev)prev.replaceWith(cap);else app.querySelector('.ear').before(cap);
 const total=words.join('').length,spans=[...cap.children];
 /* التزامن تقريبي: حسب طول كل كلمة */
 const tick=()=>{if(!cap.isConnected)return;const d=au.duration,p=d?au.currentTime/d:0;let n=0;
  spans.forEach((s,i)=>{const a=n/total;n+=words[i].length;const b=n/total,ear=app.querySelector('.ear'),over=ear&&!ear.classList.contains('on');
   s.className=over||p>=b?'said':p>=a&&p>0?'now':'';});const ear=app.querySelector('.ear');if(!ear||ear.classList.contains('on'))requestAnimationFrame(tick);};tick();};
