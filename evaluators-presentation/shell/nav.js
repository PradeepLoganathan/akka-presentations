(function(){
  // Every top-level <section id> is a navigable view, in document order.
  const views = Array.prototype.slice.call(document.querySelectorAll('body > section[id]'));

  // "N / total" counter, bottom-right of every slide except the first.
  views.forEach(function(el, i){
    if (i === 0) return;
    var n = document.createElement('div');
    n.className = 'plat-slide-num';
    n.textContent = i + ' / ' + (views.length - 1);
    el.appendChild(n);
  });

  function docTop(el){
    return el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
  }
  function currentIndex() {
    var y = (window.scrollY || window.pageYOffset) + 4;
    var best = 0;
    for (var i = 0; i < views.length; i++) {
      if (docTop(views[i]) <= y) best = i;
    }
    return best;
  }
  function goTo(i) {
    if (i < 0 || i >= views.length) return;
    window.scrollTo({ top: docTop(views[i]), behavior: 'smooth' });
  }
  function navNext() { goTo(currentIndex() + 1); }
  function navPrev() { goTo(currentIndex() - 1); }
  function handleNavKey(key) {
    if (key === 'ArrowRight' || key === 'PageDown') navNext();
    else if (key === 'ArrowLeft' || key === 'PageUp') navPrev();
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' ||
        e.key === 'ArrowLeft'  || e.key === 'PageUp') {
      e.preventDefault();
      handleNavKey(e.key);
    }
  });
  window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'akka-deck-nav' && e.data.key) {
      handleNavKey(e.data.key);
    }
  });

  // Reveal-on-scroll: elements with .reveal animate in when their slide enters view.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
      });
    }, { threshold: 0.25 });
    views.forEach(function(v){ io.observe(v); });
  } else {
    views.forEach(function(v){ v.classList.add('in-view'); });
  }
})();
