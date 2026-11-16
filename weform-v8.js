/* WeForm V8: restrained scroll entrances for the work and service cards.
   No changes to the GIF hero animation, footer, or contact behaviors. */
(() => {
  'use strict';
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (motion || !('IntersectionObserver' in window)) return;
  const elements = [...document.querySelectorAll('.weform-work-v8[data-reveal], .audience-card--focus, .deliverables-section .deliverable-card')];
  if (!elements.length) return;
  elements.forEach((element,index)=> {
    element.dataset.reveal='';
    if (!element.style.getPropertyValue('--reveal-delay')) element.style.setProperty('--reveal-delay', ((index%2)*65)+'ms');
  });
  document.documentElement.classList.add('weform-has-reveal');
  const watcher=new IntersectionObserver(entries=> {
    for (const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('is-in-view');
      watcher.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px 24px 0px',threshold:.06});
  elements.forEach(element=>watcher.observe(element));
})();
