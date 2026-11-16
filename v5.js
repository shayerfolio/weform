/* WeForm V5: a single three-way Work filter, and balanced bento grouping.
   Uses the existing video buttons rather than cloning, so preview handlers stay intact. */
(() => {
  'use strict';
  const grid = document.getElementById('workGallery');
  if (!grid) return;
  const original = [...grid.querySelectorAll(':scope > .portfolio-item')];
  const buttons = [...document.querySelectorAll('button[data-portfolio-filter]')];
  const count = document.querySelector('[data-visible-count]');
  const empty = document.querySelector('[data-portfolio-empty]');
  const fragmentOf = (klass, children) => {
    const node = document.createElement('div');
    node.className = klass;
    children.forEach(card => { card.hidden = false; node.append(card); });
    return node;
  };
  const render = filter => {
    const matching = original.filter(card => filter === 'all' || card.dataset.portfolioCategory === filter);
    const wides = matching.filter(card => !card.classList.contains('portrait-item'));
    const portrait = matching.filter(card => card.classList.contains('portrait-item'));
    const layout = document.createDocumentFragment();
    // Complete groups have no empty cells: 2 smaller 16:9s, a larger 16:9,
    // and a 9:16 beside them spanning the full height.
    while (wides.length >= 3 && portrait.length) {
      layout.append(fragmentOf('bento-set',[wides.shift(),wides.shift(),wides.shift(),portrait.shift()]));
    }
    if (wides.length) layout.append(fragmentOf('bento-remainder-wide',wides));
    if (portrait.length) layout.append(fragmentOf('bento-remainder-portrait',portrait));
    grid.replaceChildren(layout);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.portfolioFilter === filter)));
    if (count) count.textContent = `${matching.length} selected ${matching.length === 1 ? 'piece' : 'pieces'}`;
    if (empty) empty.hidden = matching.length !== 0;
  };
  buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.portfolioFilter)));
  render('all');
})();
