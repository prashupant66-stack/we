(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
const song=$('#song'),mb=$('#musicBtn'),content=$('#content');
let resume=false,fadeT;
/* ---------- music (starts only after the opening tap) ---------- */
function paint(){const on=!song.paused;mb.setAttribute('aria-pressed',on);mb.textContent=on?'♫ Pause music · Pausar':'♫ Play music · Reproducir'}
function fadeTo(v){clearInterval(fadeT);fadeT=setInterval(()=>{const d=v-song.volume;if(Math.abs(d)<.03){song.volume=v;clearInterval(fadeT)}else song.volume=Math.max(0,Math.min(1,song.volume+Math.sign(d)*.03))},60)}
function play(){song.volume=0;return song.play().then(()=>{fadeTo(.55);paint()}).catch(()=>paint())}
mb.addEventListener('click',()=>{if(song.paused)play();else{song.pause();paint()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!song.paused;song.pause()}else if(resume){resume=false;play()}});
song.addEventListener('error',()=>{mb.textContent='♫ Music unavailable'});
/* ---------- opening ---------- */
const hero=$('#top');
$('#openWorld').addEventListener('click',()=>{
  mb.style.display='block';play();content.style.display='block';observe();
  requestAnimationFrame(()=>{const t=$('#hearts .section-title');t.tabIndex=-1;t.focus({preventScroll:true});$('#hearts').scrollIntoView({behavior:RM.matches?'auto':'smooth'})});
});
new IntersectionObserver(e=>hero.classList.toggle('off',!e[0].isIntersecting)).observe(hero);
/* ---------- reveals + progress ---------- */
let io;function observe(){if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});$$('.photo,.story-chapter,.video-story').forEach(el=>{RM.matches?el.classList.add('in'):io.observe(el)})}
const bar=$('.progress');let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const h=root.scrollHeight-innerHeight;bar.style.setProperty('--prog',h>0?scrollY/h:0)})},{passive:true});
/* ---------- dialog (hearts + gifts) ---------- */
const modal=$('#modal'),mt=$('#modalText'),mx=$('#closeModal');let cur=null,lastFocus=null;
const nextBtn=document.createElement('button'),songBtn=document.createElement('button'),acts=document.createElement('div');
acts.className='modal-actions';nextBtn.className='primary';nextBtn.textContent='Next · Siguiente';songBtn.className='primary';mx.after(acts);acts.append(songBtn,nextBtn,mx);
function show(el,group,i){
  cur={group,i};lastFocus=el;const parts=el.dataset.msg.split(' / ');let en=parts[0],es=parts.slice(1).join(' / '),label='';
  if(el.classList.contains('gift')){label=$('small',el).textContent.replace(' / ',' · ');const i=en.indexOf(': ');if(i>0)en=en.slice(i+2);en=en[0].toUpperCase()+en.slice(1);es=es[0].toUpperCase()+es.slice(1)}
  mt.innerHTML='';if(label){const s=document.createElement('small');s.textContent=label;mt.append(s)}
  const p1=document.createElement('span'),p2=document.createElement('span');p1.textContent=en;p2.textContent=es;p2.className='es';p2.lang='es';p2.style.display='block';p2.style.marginTop='.7em';mt.append(p1,p2);
  el.classList.add('seen');count();
  nextBtn.style.display=i<group.length-1?'':'none';
  const isSong=el.dataset.msg.startsWith('A song');songBtn.style.display=isSong?'':'none';songBtn.textContent=song.paused?'Play our song · Reproducir':'Pause our song · Pausar';
  if(!modal.classList.contains('open')){modal.classList.add('open');root.classList.add('lock')}
  mx.focus();if(el.classList.contains('heart'))burst(el);
}
function closeModal(){modal.classList.remove('open');root.classList.remove('lock');if(lastFocus)lastFocus.focus();
  if($$('.heart.seen').length===8&&!$('#allFound').dataset.done){$('#allFound').dataset.done=1}}
function count(){const n=$$('.heart.seen').length,c=$('#heartCount');c.innerHTML=n===8?'You found all eight — and there will always be more.<br><i>Encontraste los ocho, y siempre habrá más.</i>':n+' of 8 opened · '+n+' de 8 abiertos'}
[['.heart'],['.gift']].forEach(([s])=>{const g=$$(s);g.forEach((el,i)=>el.addEventListener('click',()=>show(el,g,i)))});
nextBtn.addEventListener('click',()=>{const g=cur.group,i=cur.i+1;show(g[i],g,i);lastFocus=g[i]});
songBtn.addEventListener('click',()=>{if(song.paused)play().then(()=>songBtn.textContent='Pause our song · Pausar');else{song.pause();paint();songBtn.textContent='Play our song · Reproducir'}});
mx.addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Message · Mensaje');
const heartsGrid=$('.hearts');const hc=document.createElement('div');hc.id='heartCount';hc.className='hcount';hc.setAttribute('aria-live','polite');heartsGrid.after(hc);const af=document.createElement('i');af.id='allFound';hc.after(af);count();
/* heart burst */
function burst(el){if(RM.matches)return;const r=el.getBoundingClientRect();for(let k=0;k<6;k++){const s=document.createElement('span');s.className='fly';s.textContent='♥';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';document.body.append(s);const a=Math.PI*2*k/6;s.animate([{transform:'translate(0,0) scale(.6)',opacity:1},{transform:`translate(${Math.cos(a)*60}px,${Math.sin(a)*60-30}px) scale(1.2)`,opacity:0}],{duration:900,easing:'ease-out'}).onfinish=()=>s.remove()}}
/* ---------- lightbox ---------- */
const lb=$('#lb'),lbImg=$('img',lb),lbCap=$('figcaption',lb),lbC=$('.c',lb);const shots=$$('.photo,.duo img');let li=0;
function lbShow(i){li=(i+shots.length)%shots.length;const el=shots[li],img=el.tagName==='IMG'?el:$('img',el);lbImg.src=img.src;lbImg.alt=img.alt;const cap=$('figcaption',el);lbCap.innerHTML=cap?cap.innerHTML:'';lbC.textContent=(li+1)+' / '+shots.length;lb.classList.add('open');root.classList.add('lock')}
function lbClose(){lb.classList.remove('open');root.classList.remove('lock');shots[li].focus()}
shots.forEach((el,i)=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',(el.tagName==='IMG'?el.alt:$('img',el).alt)+' — view larger');el.addEventListener('click',()=>lbShow(i));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lbShow(i)}})});
$('.x',lb).onclick=lbClose;$('.p',lb).onclick=()=>lbShow(li-1);$('.n',lb).onclick=()=>lbShow(li+1);lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)lbShow(li+(d<0?1:-1))});
/* ---------- keyboard: Esc, arrows, focus trap ---------- */
document.addEventListener('keydown',e=>{
  if(lb.classList.contains('open')){if(e.key==='Escape')lbClose();else if(e.key==='ArrowRight')lbShow(li+1);else if(e.key==='ArrowLeft')lbShow(li-1);else if(e.key==='Tab'){e.preventDefault();$('.x',lb).focus()}return}
  if(modal.classList.contains('open')){if(e.key==='Escape')closeModal();else if(e.key==='Tab'){const f=$$('button',modal).filter(b=>b.offsetParent);const a=document.activeElement,i=f.indexOf(a);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}}
});
/* ---------- videos: one at a time ---------- */
const vids=$$('video');vids.forEach(v=>v.addEventListener('play',()=>vids.forEach(o=>{if(o!==v)o.pause()})));
/* ---------- letter ---------- */
const env=$('#openLetter'),letter=$('#letterText');env.setAttribute('aria-expanded','false');env.setAttribute('aria-controls','letterText');
env.addEventListener('click',()=>{const open=letter.style.display!=='block';letter.style.display=open?'block':'none';letter.classList.toggle('show',open);env.setAttribute('aria-expanded',open);if(open){letter.tabIndex=-1;setTimeout(()=>letter.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'}),120)}});
/* ---------- candles + finale ---------- */
const cb=$('#candles'),fin=$('#finalMessage'),lit=cb.innerHTML;cb.classList.add('candles-btn');cb.setAttribute('aria-label','Blow out the candles · Apaga las velitas');
const rl=document.createElement('button');rl.className='relight';rl.textContent='Light them again · Encenderlas otra vez';rl.style.display='none';fin.after(rl);
cb.addEventListener('click',()=>{if(cb.classList.contains('out'))return;cb.classList.add('out');cb.innerHTML='💨 ✨ 💨<br><span style="font-size:52px">🎂</span>';
  setTimeout(()=>{fin.style.display='block';fin.classList.add('show');rl.style.display='inline-block';fin.tabIndex=-1;fin.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'center'});petals()},RM.matches?0:450)});
rl.addEventListener('click',()=>{cb.classList.remove('out');cb.innerHTML=lit;fin.style.display='none';fin.classList.remove('show');rl.style.display='none';cb.focus()});
function petals(){if(RM.matches)return;for(let k=0;k<36;k++){const s=document.createElement('span');s.className='fly';s.textContent=['♥','🌷','✿','♡'][k%4];s.style.left=Math.random()*100+'vw';s.style.top='-30px';s.style.fontSize=14+Math.random()*16+'px';document.body.append(s);s.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*120}px,${innerHeight+60}px) rotate(${Math.random()*360}deg)`,opacity:.6}],{duration:3500+Math.random()*2500,delay:Math.random()*700,easing:'ease-in'}).onfinish=()=>s.remove()}}

/* ---------- balloon surprise hunt ---------- */
const balloonField=$('#balloonField'),balloonButtons=$$('.balloon',balloonField);
const balloonCount=$('#balloonCount'),balloonResult=$('#balloonResult'),balloonResultContent=$('#balloonResultContent');
const balloonClose=$('#balloonResultClose'),balloonContinue=$('#balloonContinue'),balloonFinish=$('#balloonFinish');
const balloonReplay=$('#balloonReplay');
const balloonItems=[
 {type:'photo',src:'assets/together.jpg',alt:'A picture of Prashu and Jazmin together',en:'One frame, two worlds. I wish I could step right into this picture and stay beside you.',es:'Un solo marco, dos mundos. Ojalá pudiera entrar en esta foto y quedarme a tu lado.'},
 {type:'message',en:'I love you, Amourrrrr. ❤️',es:'Te amo, Amourrrrr. ❤️'},
 {type:'photo',src:'assets/call-peace.jpg',alt:'A video call memory',en:'Even across the distance, your face can make an ordinary day feel softer.',es:'Incluso a pesar de la distancia, tu rostro puede hacer que un día cualquiera se sienta más bonito.'},
 {type:'playful',en:'Hehe! You thought every balloon had a photo? 😂',es:'¡Jeje! ¿Pensaste que todos los globos tenían una foto? 😂'},
 {type:'photo',src:'assets/green-dress-story.jpg',alt:'A favourite green dress memory',en:'A little moment I wanted to keep close. You have no idea how often you make me smile.',es:'Un pequeño momento que quería guardar cerca. No sabes cuántas veces consigues hacerme sonreír.'},
 {type:'message',en:'If I could, I would steal one long hug from you right now.',es:'Si pudiera, ahora mismo te robaría un abrazo largo.'},
 {type:'photo',src:'assets/childhood-memory.jpg',alt:'A childhood memory of Jazmin',en:'Before you became my favourite person, you were already a whole little universe.',es:'Antes de convertirte en mi persona favorita, ya eras todo un pequeño universo.'},
 {type:'playful',en:'Keep going, baby. I hid more little things for you. 💗',es:'Sigue, bebé. Escondí más cositas para ti. 💗'},
 {type:'message',en:'You make ordinary moments feel special.',es:'Haces que los momentos cotidianos se sientan especiales.'},
 {type:'photo',src:'assets/call-smile.jpg',alt:'A smiling video call memory',en:'That smile. I hope I get to see it up close very soon.',es:'Esa sonrisa. Espero poder verla de cerca muy pronto.'},
 {type:'message',en:'No screen, no distance, no goodbye. Just one day, you and me. 🌙',es:'Sin pantalla, sin distancia, sin despedidas. Solo un día, tú y yo. 🌙'},
 {type:'final',en:'You found all these little pieces of us. But there are still a million memories waiting to be made. And I want every single one of them with you. ❤️',es:'Encontraste todos estos pequeños pedacitos de nosotros. Pero todavía quedan un millón de recuerdos por crear. Y quiero vivir cada uno de ellos contigo. ❤️'}
];
let balloonFound=0,balloonCurrent=null;
function balloonUpdateCount(){
 const en=balloonFound+' / 12 surprises found';
 const es=balloonFound+' / 12 sorpresas encontradas';
 balloonCount.textContent=en;
 const spanish=balloonCount.nextElementSibling;if(spanish)spanish.textContent=es;
}
function balloonBurst(el){
 const r=el.getBoundingClientRect(),symbols=['♥','✦','🌸','♡','✨'];
 for(let i=0;i<9;i++){
  const s=document.createElement('span');s.className='balloon-confetti';s.textContent=symbols[i%symbols.length];
  s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';
  s.style.setProperty('--dx',(Math.cos(i*Math.PI*2/9)*(45+Math.random()*45))+'px');
  s.style.setProperty('--dy',(Math.sin(i*Math.PI*2/9)*(45+Math.random()*45)-25)+'px');
  document.body.append(s);s.addEventListener('animationend',()=>s.remove(),{once:true});
 }
}
function balloonShow(item){
 balloonCurrent=item;balloonResultContent.replaceChildren();
 const label=document.createElement('div');label.className='surprise-label';
 label.textContent=item.type==='photo'?'A little memory · Un pequeño recuerdo':item.type==='final'?'One last thing · Una última cosita':'A little note · Una pequeña nota';
 balloonResultContent.append(label);
 if(item.type==='photo'){
  const img=document.createElement('img');img.className='balloon-memory-photo';img.src=item.src;img.alt=item.alt;img.loading='eager';
  balloonResultContent.append(img);
 }
 const p=document.createElement('p');p.textContent=item.en;balloonResultContent.append(p);
 const es=document.createElement('p');es.className='es';es.lang='es';es.textContent=item.es;balloonResultContent.append(es);
 balloonResult.hidden=false;
 balloonResult.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'center'});
 balloonClose.focus({preventScroll:true});
}
function balloonHide(){
 balloonResult.hidden=true;
 if(balloonFound===12){balloonFinish.hidden=false;balloonFinish.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'center'});}
 else if(balloonCurrent){const next=balloonButtons.find(b=>!b.classList.contains('used'));if(next)next.focus({preventScroll:true});}
}
balloonButtons.forEach((button,index)=>{
 button.addEventListener('click',()=>{
  if(button.classList.contains('used'))return;
  button.classList.add('used','popped');button.disabled=true;balloonFound++;balloonUpdateCount();balloonBurst(button);
  const item=balloonItems[index];balloonShow(item);
  setTimeout(()=>{button.hidden=true},RM.matches?0:360);
 });
});
balloonClose.addEventListener('click',balloonHide);
balloonContinue.addEventListener('click',balloonHide);
balloonReplay.addEventListener('click',()=>{
 balloonFound=0;balloonCurrent=null;balloonResult.hidden=true;balloonFinish.hidden=true;
 balloonButtons.forEach(b=>{b.hidden=false;b.disabled=false;b.classList.remove('used','popped')});
 balloonUpdateCount();balloonField.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'center'});
});
balloonUpdateCount();

})();
