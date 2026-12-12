/* Deux Rives Hospitality — interactions du site (apparitions, barre de lecture, choix e-mail / WhatsApp, menu) */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.illu .dr').forEach(function(p){
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch(e) {}
  });
  var targets = document.querySelectorAll('.rv, .illu, .step');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(function(el){ io.observe(el); });
  }
  var prog = document.getElementById('prog');
  var ticking = false;
  function update(){
    ticking = false;
    if (!prog) return;
    var y = window.scrollY || window.pageYOffset;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
  }
  window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
  document.querySelectorAll('.ct').forEach(function(ct){
    var b = ct.querySelector('.ct-btn'), pop = ct.querySelector('.ct-pop');
    if (!b || !pop) return;
    function set(open){ pop.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    b.addEventListener('click', function(e){
      e.preventDefault(); var open = pop.hidden; set(open);
      if (open) { var a = pop.querySelector('a'); if (a) a.focus(); }
    });
    document.addEventListener('click', function(e){ if (!pop.hidden && !ct.contains(e.target)) set(false); });
    ct.addEventListener('focusout', function(e){ if (!pop.hidden && e.relatedTarget && !ct.contains(e.relatedTarget)) set(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !pop.hidden) { set(false); b.focus(); } });
    pop.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ set(false); }); });
  });
  var menu = document.getElementById('menu');
  if (!menu) return;
  var openers = document.querySelectorAll('.menu-open');
  var lastFocus = null;
  function setOpen(open){
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    openers.forEach(function(b){ b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    if (open) { lastFocus = document.activeElement; setTimeout(function(){ var a = menu.querySelector('nav a'); if (a) a.focus(); }, 50); }
    else if (lastFocus) { lastFocus.focus(); }
  }
  openers.forEach(function(b){ b.addEventListener('click', function(){ setOpen(true); }); });
  menu.querySelector('.menu-close').addEventListener('click', function(){ setOpen(false); });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setOpen(false); }); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false); });
})();
