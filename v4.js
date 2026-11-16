/* WEFORM V4 / Contact overlay + combinable Work filters.
   Kept independent of the existing V3 app for easy maintenance. */
(() => {
  'use strict';
  // Open the portfolio enquiry overlay from any page.
  const overlay = document.getElementById('contactOverlay');
  let opener = null;
  const preview = document.getElementById('previewModal');
  function showContact(mode = 'message', trigger = null) {
    if (!overlay) return;
    opener = trigger || document.activeElement;
    // Avoid two native modal dialogs being stacked over each other.
    const hadPreview = !!preview?.open;
    if (hadPreview) preview.close();
    const run = () => {
      if (!overlay.open && typeof overlay.showModal === 'function') overlay.showModal();
      else if (!overlay.open) overlay.setAttribute('open', '');
      document.body.classList.add('no-scroll');
      const target = mode === 'booking' ? overlay.querySelector('#meetingDate') : overlay.querySelector('#contactName');
      requestAnimationFrame(() => target?.focus({preventScroll:true}));
    };
    if (hadPreview) setTimeout(run, 50); else run();
  }
  document.addEventListener('click', (event) => {
    const a = event.target.closest('a[data-open-contact],button[data-open-contact]');
    if (!a || !overlay) return;
    event.preventDefault();
    showContact(a.dataset.openContact === 'booking' ? 'booking' : 'message', a);
  });
  overlay?.querySelector('[data-close-contact]')?.addEventListener('click', () => {
    if (overlay.open) overlay.close(); else overlay.removeAttribute('open');
  });
  overlay?.addEventListener('click', (event) => {
    if (event.target === overlay) overlay.close();
  });
  overlay?.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    if (new URLSearchParams(location.search).has('contact')) history.replaceState(null, '', location.pathname + location.hash);
    opener?.focus?.({preventScroll:true});
  });
  const url = new URLSearchParams(location.search);
  if (url.has('contact') && overlay) {
    showContact(url.get('contact') === 'booking' ? 'booking' : 'message');
  }

  // Work page: category and video product filters operate together.
  const grid = document.querySelector('.portfolio-grid[data-filter-grid]');
  if (grid) {
    const section = grid.closest('section');
    const audiences = [...section.querySelectorAll('button[data-filter]')];
    const products = [...section.querySelectorAll('button[data-filter-product]')];
    const cards = [...grid.querySelectorAll('.portfolio-item')];
    const count = section.querySelector('[data-visible-count]');
    const empty = section.querySelector('[data-portfolio-empty]');
    const setAll = () => {
      const activeAudience = audiences.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.filter || 'all';
      const activeProduct = products.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.filterProduct || 'all';
      let visible = 0;
      cards.forEach(card => {
        const tags = (card.querySelector('[data-categories]')?.dataset.categories || '').split(/\s+/);
        const types = (card.dataset.products || '').split(/\s+/);
        const show = (activeAudience==='all' || tags.includes(activeAudience)) && (activeProduct==='all' || types.includes(activeProduct));
        card.hidden = !show;
        if (show) visible++;
      });
      grid.classList.toggle('is-filtered',activeAudience!=='all' || activeProduct!=='all');
      if (count) count.textContent = `${visible} selected ${visible===1?'piece':'pieces'}`;
      if (empty) empty.hidden = visible !== 0;
    };
    // V3's audience handler runs on the button itself, followed by this delegated re-filter.
    section.addEventListener('click', event => {
      const productButton=event.target.closest('button[data-filter-product]');
      const audienceButton=event.target.closest('button[data-filter]');
      if (productButton) {
        products.forEach(b => b.setAttribute('aria-pressed',String(b===productButton)));
        setAll();
      } else if (audienceButton) {
        // V3 handler already set the audience pressed state.
        setAll();
      }
    });
    setAll();
  }
})();
