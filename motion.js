/* Scroll-linked motion for photos and videos — additive only. */
(function(){
  'use strict';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var galleries=[],photos=[],videos=[];

  function collect(){
    galleries=$$('.story-chapter .gallery');
    photos=$$('.story-chapter .gallery .photo');
    videos=$$('.video-story');
  }

  /* 1. slider: photos turn in 3D depending on how far they are from the centre */
  function tiltGallery(g){
    var gr=g.getBoundingClientRect(); if(!gr.width) return;
    var mid=gr.left+gr.width/2;
    Array.prototype.forEach.call(g.querySelectorAll('.photo'),function(p){
      var r=p.getBoundingClientRect();
      var d=clamp(((r.left+r.width/2)-mid)/(gr.width*.55),-1,1);
      p.style.setProperty('--ry',(d*-22).toFixed(1)+'deg');
    });
  }

  /* 2. page scroll: photos float, videos glide in and settle */
  function frame(){
    tick=false; var vh=innerHeight;
    photos.forEach(function(p,i){
      var r=p.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) return;
      var t=((r.top+r.height/2)-vh/2)/vh;                    // -1 .. 1
      p.style.setProperty('--fy',(clamp(t,-1,1)*(i%2?-9:9)).toFixed(1)+'px');
    });
    videos.forEach(function(v,i){
      var r=v.getBoundingClientRect(); if(r.bottom<0||r.top>vh) return;
      var t=clamp(((r.top+r.height/2)-vh/2)/(vh*.8),-1,1);   // 0 = centred
      var a=Math.abs(t), dir=(i%2?-1:1), wide=innerWidth>650;
      var vid=v.querySelector('video'),note=v.querySelector('.video-note');
            if(vid) vid.style.setProperty('--vx',(wide?t*40*dir:0).toFixed(1)+'px');
      if(vid){vid.style.setProperty('--vs',(1-a*.14).toFixed(3));vid.style.setProperty('--vr',(t*-14*dir).toFixed(1)+'deg')}
      if(note){note.style.setProperty('--nx',(wide?t*-50*dir:0).toFixed(1)+'px');note.style.setProperty('--no',(1-a*.45).toFixed(2))}
    });
  }
  var tick=false;
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}

  function init(){
    collect();
    addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
    galleries.forEach(function(g){
      var raf;g.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){tiltGallery(g)})},{passive:true});
      tiltGallery(g);
    });
    req();
    // galleries have no size until the "Open my little world" button reveals the page
    if('ResizeObserver' in window) galleries.forEach(function(g){new ResizeObserver(function(){tiltGallery(g);req()}).observe(g)});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
