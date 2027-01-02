const GLOW='<defs><filter id="gw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feFlood flood-color="#6fe3ee"/><feComposite operator="in" in2="SourceAlpha"/><feGaussianBlur stdDeviation="4" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
/* مظهر الفيديو: خلفية الهاتف، حلقات، أشكال ترتفع، ونص يتبع صوت صدى. الرسوم الفيزيائية (.stage) لا تتغير */
const rings=(cx,cy,r)=>[0,1,2].map(i=>`<ellipse class="ring" style="animation-delay:${i}s" cx="${cx}" cy="${cy}" rx="${r}" ry="${r*.17}" fill="none" stroke="${i===1?'#e371cb':'#b7adf5'}" stroke-width="2.5"/>`).join('')+`<ellipse cx="${cx}" cy="${cy}" rx="${r*.7}" ry="${r*.12}" fill="none" stroke="#b7adf5" stroke-opacity=".6" stroke-width="2"/>`;
pic=(label,body)=>`<div class="art"><svg viewBox="0 0 360 130" role="img" aria-label="${label}">${GLOW}<defs><radialGradient id="bk" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#0f4a55"/><stop offset="1" stop-color="#0d0b14"/></radialGradient></defs><rect width="360" height="130" fill="url(#bk)"/>${rings(180,124,96)}<g class="rise"><g filter="url(#gw)">${body}</g></g></svg></div>`;
const silent=say;
say=function(k,els=[],done){
 /* لا صوت بعد لهذه الشاشة: لا زر ولا انتظار */
 if(!AUD[k]){hush();app.querySelectorAll('.ear,.cap').forEach(x=>x.remove());if(done)done();return;}
 silent(k,els,done);
 const prev=app.querySelector('.cap');
 const words=LINES[k].split(' '),cap=document.createElement('div');cap.className='cap';cap.lang='ar';cap.setAttribute('aria-hidden','true');
 cap.innerHTML=words.map(w=>`<span>${w}</span>`).join(' ');if(prev)prev.replaceWith(cap);else app.querySelector('.ear').before(cap);
 const total=words.join('').length,spans=[...cap.children];
 /* التزامن تقريبي: حسب طول كل كلمة */
 const tick=()=>{if(!cap.isConnected)return;const d=au.duration,p=d?au.currentTime/d:0;let n=0;
  spans.forEach((s,i)=>{const a=n/total;n+=words[i].length;const b=n/total,ear=app.querySelector('.ear'),over=ear&&!ear.classList.contains('on');
   s.className=over||p>=b?'said':p>=a&&p>0?'now':'';});const ear=app.querySelector('.ear');if(!ear||ear.classList.contains('on'))requestAnimationFrame(tick);};tick();};
