/* Photo slider — additive only. Does not move, clone or replace any existing element,
   so the lightbox and reveal animations in enhance.js keep working. */
(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init(gallery){
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.photo'));
    if(slides.length < 2) return;

    var controls = document.createElement('div');
    controls.className = 'slider-controls';
    controls.innerHTML =
      '<button type="button" class="slider-btn" data-dir="-1" aria-label="Previous · Anterior">‹</button>' +
      '<div class="slider-dots"></div>' +
      '<button type="button" class="slider-btn" data-dir="1" aria-label="Next · Siguiente">›</button>';
    gallery.parentNode.insertBefore(controls, gallery.nextSibling);

    var dotsBox = controls.querySelector('.slider-dots');
    var prev = controls.querySelector('[data-dir="-1"]');
    var next = controls.querySelector('[data-dir="1"]');
    var dots = slides.map(function(_, i){
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'slider-dot';
      d.setAttribute('aria-label', 'Photo ' + (i + 1));
      d.addEventListener('click', function(){ goTo(i); userTouched(); });
      dotsBox.appendChild(d);
      return d;
    });

    slides.forEach(function(s){ s.classList.add('in'); });
    var current = 0, timer = null, paused = false, visible = false;

    function activeIndex(){
      var center = gallery.scrollLeft + gallery.clientWidth / 2, best = 0, bestDist = Infinity;
      slides.forEach(function(s, i){
        var c = s.offsetLeft + s.offsetWidth / 2;
        var dist = Math.abs(c - center);
        if(dist < bestDist){ bestDist = dist; best = i; }
      });
      return best;
    }
    function render(){
      slides.forEach(function(s, i){ s.classList.toggle('is-active', i === current); });
      dots.forEach(function(d, i){
        d.classList.toggle('is-active', i === current);
        if(i === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
      var max = gallery.scrollWidth - gallery.clientWidth - 2;
      prev.disabled = gallery.scrollLeft <= 2;
      next.disabled = gallery.scrollLeft >= max;
    }
    function goTo(i){
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      var left = s.offsetLeft - (gallery.clientWidth - s.offsetWidth) / 2;
      gallery.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
    }
    function hasOverflow(){ return gallery.scrollWidth > gallery.clientWidth + 4; }
    function refreshVisibility(){ controls.hidden = !hasOverflow(); render(); }

    var raf;
    gallery.addEventListener('scroll', function(){
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){ current = activeIndex(); render(); });
    }, { passive: true });

    prev.addEventListener('click', function(){ goTo(current - 1); userTouched(); });
    next.addEventListener('click', function(){ goTo(current + 1); userTouched(); });

    // keyboard: arrows work while a photo in the gallery is focused
    gallery.setAttribute('role', 'group');
    gallery.setAttribute('aria-label', 'Photo slider · Deslizador de fotos');
    gallery.addEventListener('dragstart', function(e){ e.preventDefault(); });
    gallery.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight'){ goTo(current + 1); userTouched(); e.preventDefault(); }
      if(e.key === 'ArrowLeft'){ goTo(current - 1); userTouched(); e.preventDefault(); }
    });

    // mouse drag (touch uses native swipe)
    var down = false, startX = 0, startLeft = 0, moved = false;
    gallery.addEventListener('mousedown', function(e){
      if(e.button !== 0) return;
      down = true; moved = false; startX = e.pageX; startLeft = gallery.scrollLeft;
    });
    window.addEventListener('mousemove', function(e){
      if(!down) return;
      var dx = e.pageX - startX;
      if(Math.abs(dx) > 5 && !moved){ moved = true; gallery.classList.add('is-dragging'); }
      if(moved) gallery.scrollLeft = startLeft - dx;
    });
    window.addEventListener('mouseup', function(){
      if(!down) return;
      down = false;
      if(moved){
        gallery.classList.remove('is-dragging');
        goTo(activeIndex());
        userTouched();
      }
    });
    // a drag must not count as a click (keeps the lightbox from opening)
    gallery.addEventListener('click', function(e){
      if(moved){ e.stopPropagation(); e.preventDefault(); moved = false; }
    }, true);

    // gentle autoplay, only while on screen and never after the user takes over
    function stop(){ clearInterval(timer); timer = null; }
    function start(){
      if(reduce || paused || !visible || timer || !hasOverflow()) return;
      timer = setInterval(function(){
        if(document.hidden || document.documentElement.classList.contains('lock')) return;
        goTo(current >= slides.length - 1 ? 0 : current + 1);
      }, 3800);
    }
    function userTouched(){ paused = true; stop(); }
    gallery.addEventListener('touchstart', userTouched, { passive: true });
    gallery.addEventListener('mouseenter', stop);
    gallery.addEventListener('mouseleave', function(){ if(!paused) start(); });

    if('IntersectionObserver' in window){
      new IntersectionObserver(function(entries){
        visible = entries[0].isIntersecting;
        if(visible) start(); else stop();
      }, { threshold: 0.5 }).observe(gallery);
    }

    window.addEventListener('resize', refreshVisibility);
    window.addEventListener('load', refreshVisibility);
    refreshVisibility();
    // #content starts hidden until the user opens the world; re-check when it appears
    if('ResizeObserver' in window) new ResizeObserver(refreshVisibility).observe(gallery);
  }

  function boot(){
    Array.prototype.forEach.call(document.querySelectorAll('.story-chapter .gallery'), init);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
