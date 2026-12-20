/* Scroll effects for the sections after the photo chapters — additive only.
   Adds classes to existing elements; does not move or replace anything. */
(function(){
  'use strict';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var targets=[];
  function add(els,cls,step){els.forEach(function(el,i){
    if(el.classList.contains('sx')) return;
    el.classList.add('sx'); if(cls) el.classList.add(cls);
    if(step) el.style.setProperty('--d',(i*step)+'s');
    targets.push(el);
  })}

  // headings + intro text of each later section
  add($$('.bridge'));
  add($$('#videos .eyebrow, #videos .section-title, #videos .story-intro'),null,.08);
  add($$('#gifts .eyebrow, #gifts .section-title, #gifts .sub'),null,.08);
  add($$('.gift'),'sx-pop',.12);
  // flowers + childhood: text slides in from the side, picture from the other
  add($$('#flowers .wrap > div:first-child'),'sx-left');
  add($$('#flowers .wrap > div:last-child'),'sx-right');
  add($$('#childhood .duo img'),'sx-left',.15);
  add($$('#childhood .wrap > div:last-child'),'sx-right');
  // balloon game, letter, finale
  add($$('#balloonGame .eyebrow, #balloonGame .section-title, #balloonGame .sub, #balloonGame .balloon-score'),null,.08);
  add($$('#balloonGame .balloon-field'),'sx-pop');
  add($$('#letter .eyebrow, #letter .section-title, #letter .sub, #letter .envelope'),null,.08);
  add($$('#river .wrap > .eyebrow, #river .wrap > .section-title, #river .wrap > .sub'),null,.08);
  add($$('#final .wrap > .eyebrow, #final .wrap > .section-title, #final .wrap > .sub, #final .wrap > .cake-btn'),null,.08);

  // parallax pieces (drift slowly while scrolling)
  var par=$$('#childhood .duo img, #flowers .wrap > div:last-child').map(function(el){
    el.classList.add('sx-par'); return el;
  });

  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){
      e.target.classList.add('sx-in'); io.unobserve(e.target);
      // after the entrance finishes, clear the stagger delay so parallax feels instant
      if(e.target.classList.contains('sx-par')) setTimeout(function(){e.target.style.removeProperty('--d')},1300);
    }
  })},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(function(el){io.observe(el)});

  var tick=false;
  function parallax(){
    tick=false; var vh=innerHeight;
    par.forEach(function(el){
      if(!el.classList.contains('sx-in')) return;
      var r=el.getBoundingClientRect(); if(r.bottom<0||r.top>vh) return;
      var p=((r.top+r.height/2)-vh/2)/vh;            // -1..1 around screen centre
      el.style.setProperty('--py',(Math.max(-1,Math.min(1,p))*-18).toFixed(1)+'px');
    });
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(parallax)}},{passive:true});
  addEventListener('resize',parallax);
})();
