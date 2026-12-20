/* "Memories running through my eyes": loops each row seamlessly, turns the video tiles into
   muted looping clips that only play while on screen, and speeds the rows with scroll. */
(function(){
  'use strict';
  var stage=document.querySelector('#river .rv-stage'); if(!stage) return;
  var rows=[].slice.call(stage.querySelectorAll('.rv-row'));
  // videos are created here (after enhance.js ran) so its "one video at a time" rule never pauses them
  rows.forEach(function(row){
    [].slice.call(row.querySelectorAll('.rv-video')).forEach(function(t){
      var v=document.createElement('video');
      v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
      v.preload='none';v.poster=t.dataset.poster;v.tabIndex=-1;v.dataset.src=t.dataset.src;t.appendChild(v);
    });
    var track=row.querySelector('.rv-track'),clone=track.cloneNode(true);   // 2nd copy = seamless loop
    [].slice.call(clone.querySelectorAll('.rv-tile')).forEach(function(c){c.setAttribute('aria-hidden','true')});
    [].slice.call(track.children).forEach(function(c){track.appendChild(c.cloneNode(true))});
  });
  var vids=[].slice.call(stage.querySelectorAll('video'));
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var v=e.target;
    if(e.isIntersecting){
      if(!v.src){v.src=v.dataset.src}
      var p=v.play();if(p&&p.catch)p.catch(function(){});
    } else v.pause();
  })},{threshold:.2});
  vids.forEach(function(v){io.observe(v)});
  // scroll pushes the rows sideways a little, in alternating directions
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tick=false;
  function frame(){tick=false;var r=stage.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
    var p=((r.top+r.height/2)-vh/2)/vh;
    rows.forEach(function(row,i){row.style.setProperty('--rs',(p*(i%2?-90:90)).toFixed(1)+'px')})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
  frame();
})();
