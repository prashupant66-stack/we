/* Cake + candles: light up when scrolled into view, tap to blow out.
   Drives the original hidden #candles button, so enhance.js keeps showing the finale. */
(function(){
  'use strict';
  var btn=document.getElementById('cakeBtn'),orig=document.getElementById('candles'),hint=document.getElementById('cakeHint');
  if(!btn||!orig) return;
  var lit=false,t;
  function say(en,es){if(hint)hint.textContent=en+' · '+es}
  function light(){clearTimeout(t);btn.classList.remove('blow');btn.classList.add('lit');lit=true;say('tap to blow','toca para soplar')}
  function blow(){
    if(!lit)return;lit=false;clearTimeout(t);
    btn.classList.remove('lit');btn.classList.add('blow','out-state');say('make a wish!','¡pide un deseo!');
    t=setTimeout(function(){btn.classList.remove('out-state')},700);
  }
  // light up the first time the cake is on screen
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(light,500)}},{threshold:.55});
    io.observe(btn);
  } else light();
  btn.addEventListener('click',function(){
    if(orig.classList.contains('out'))return;
    if(!lit){light();return}
    orig.click();                       // enhance.js: shows the finale message + falling petals
  });
  // follow the original button's state (also handles "Light them again")
  new MutationObserver(function(){
    if(orig.classList.contains('out')) blow(); else if(!lit&&btn.classList.contains('blow')) light();
  }).observe(orig,{attributes:true,attributeFilter:['class']});
})();
