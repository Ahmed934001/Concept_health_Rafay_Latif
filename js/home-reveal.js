/* Native scrolling; tall heroes remain fully readable before they pin. */
(function () {
  'use strict';
  const hero = document.getElementById('home');
  const panels = document.querySelector('.home-scroll-panels');
  if (!hero || !panels) return;
  const content = hero.querySelector(':scope > .container');
  const nav = document.getElementById('siteNav');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let navHeight = 0;
  let lastProgress = -1;
  let lastGlassStep = -1;
  let shinePlayed = false;
  const entrances = new Set();
  function render() {
    frame = 0;
    if (motion.matches) return;
    const available = Math.max(1, window.innerHeight - navHeight);
    const progress = Math.max(0, Math.min(1,
      (window.innerHeight - panels.getBoundingClientRect().top) / available));
    // Quantize the expensive backdrop update to 20 steps, and stop at completion.
    const glassStep = Math.round(progress * 20);
    if (glassStep !== lastGlassStep) {
      lastGlassStep = glassStep;
      panels.style.setProperty('--glass-opacity', String(.86 + glassStep / 20 * .09));
      panels.style.setProperty('--glass-blur', (20 + glassStep / 20 * 12) + 'px');
    }
    if (!shinePlayed && progress > .03 && progress < .95) {
      shinePlayed = true;
      panels.classList.add('glass-shine');
    }
    // Keep keyboard-focused hero controls legible as the page scrolls to them.
    const p = hero.contains(document.activeElement) ? 0 : progress;
    if (p === lastProgress) return;
    lastProgress = p;
    content.style.opacity = String(1 - p * 0.9);
    content.style.transform = 'scale(' + (1 - p * 0.04) + ')';
  }
  function schedule() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(render);
  }
  function measure() {
    navHeight = nav ? nav.getBoundingClientRect().height : 0;
    hero.style.setProperty('--home-pin-top',
      Math.min(navHeight, window.innerHeight - hero.offsetHeight) + 'px');
    document.body.classList.toggle('reveal-ready', !motion.matches);
    if (motion.matches) {
      content.style.removeProperty('opacity');
      content.style.removeProperty('transform');
      panels.style.removeProperty('--glass-opacity');
      panels.style.removeProperty('--glass-blur');
      panels.classList.remove('glass-shine');
      entrances.forEach(animation => animation.cancel());
      entrances.clear();
    }
    lastProgress = -1;
    lastGlassStep = -1;
    schedule();
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure, { once: true });
  document.addEventListener('focusin', schedule);
  document.addEventListener('focusout', schedule);
  motion.addEventListener('change', measure);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    if (nav) observer.observe(nav);
  }
  if (document.fonts) document.fonts.ready.then(measure);
  // Intro text stays readable before animation; no hidden loading state.
  if ('IntersectionObserver' in window) {
    const introObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        introObserver.unobserve(entry.target);
        if (motion.matches) return;
        const children = [...entry.target.children];
        children.forEach((element, index) => {
          if (typeof element.animate !== 'function') return;
          const animation = element.animate([
            { opacity: .7, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 480, delay: Math.min(index * 70, 140), easing: 'cubic-bezier(.22,1,.36,1)' });
          entrances.add(animation);
          animation.onfinish = () => entrances.delete(animation);
        });
      });
    }, { threshold: .15 });
    panels.querySelectorAll('[data-glass-intro]').forEach(element => introObserver.observe(element));
  }
  measure();
})();
