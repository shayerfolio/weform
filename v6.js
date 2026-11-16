/* WeForm V6
   Source-backed Vimeo and YouTube embeds; responsive 16:9 / 9:16 Work grid.
   The hero is a separate, decorative silent video gallery in weform-hero-v9.js. */
(() => {
  'use strict';
  const cfg = window.WEFORM_CONFIG || {};
  const videoMap = cfg.externalVideos || {};
  const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const create = (tag, klass) => {
    const node = document.createElement(tag);
    if (klass) node.className = klass;
    return node;
  };
  const embedURL = (data, background = true) => {
    if (!data) return '';
    const id = encodeURIComponent(data.videoId);
    if (data.provider === 'vimeo') {
      const separator = data.privacyHash ? `?h=${encodeURIComponent(data.privacyHash)}&` : '?';
      return `https://player.vimeo.com/video/${id}${separator}autoplay=1&muted=1&loop=1&autopause=0&playsinline=1${background ? '&background=1' : '&title=0&byline=0'}`;
    }
    if (data.provider === 'youtube') {
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0&controls=${background ? '0' : '1'}&loop=1&playlist=${id}&enablejsapi=1`;
    }
    return '';
  };

  // For the playable Work grid,
  // only replace bundled fallback JPEGs after their remote replacements load.
  // This prevents an unavailable YouTube/Vimeo image from creating an empty tile.
  const workPosterImages = [...document.querySelectorAll('#workGallery img[data-remote-poster]')];
  const loadWorkPoster = img => {
    if (img.dataset.posterRequested) return;
    img.dataset.posterRequested = '1';
    const remote = new Image();
    remote.decoding = 'async';
    remote.onload = () => { if (img.isConnected) img.src = img.dataset.remotePoster; };
    remote.onerror = () => {}; // local first-paint JPG stays visible
    remote.src = img.dataset.remotePoster;
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      loadWorkPoster(entry.target);
      observer.unobserve(entry.target);
    }), {rootMargin:'400px 200px'});
    workPosterImages.forEach(img => observer.observe(img));
  } else workPosterImages.forEach(loadWorkPoster);

  // Lightweight video preview frames. Mute is mandatory for reliable autoplay.
  const liveFrames = new Map();
  function mountInline(card, data) {
    if (!card || !data || liveFrames.has(card)) return;
    const iframe = create('iframe', 'rf-inline-player');
    iframe.src = embedURL(data);
    iframe.title = data.name + ' muted video preview';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('loading', 'eager');
    iframe.addEventListener('load', () => {
      if (liveFrames.get(card) !== iframe) return;
      try {
        if (data.provider==='vimeo') iframe.contentWindow.postMessage(
          JSON.stringify({method:'addEventListener',value:'playing'}),'https://player.vimeo.com');
        else if (data.provider==='youtube') iframe.contentWindow.postMessage(
          JSON.stringify({event:'listening',id:'weform-work-'+data.videoId}),
          'https://www.youtube-nocookie.com');
      } catch (_) { /* poster remains visible until a genuine play event */ }
    }, {once:true});
    liveFrames.set(card, iframe);
    card.insertBefore(iframe, card.querySelector('.poster-caption, .card-bottom, .play-icon') || null);
  }
  // iframe load is not playback: show an embed only on a provider play event.
  window.addEventListener('message', event => {
    if (!['https://player.vimeo.com','https://www.youtube.com',
      'https://www.youtube-nocookie.com'].includes(event.origin)) return;
    let msg;
    try {msg=typeof event.data==='string'?JSON.parse(event.data):event.data;} catch (_) {return;}
    if (!msg || typeof msg!=='object') return;
    for (const [card,iframe] of liveFrames) {
      if (iframe.contentWindow!==event.source) continue;
      const data=videoMap[card.dataset.project];
      if ((data?.provider==='vimeo' && (msg.event==='playing'||msg.event==='play')) ||
          (data?.provider==='youtube' && msg.event==='onStateChange' && msg.info===1)) {
        card.classList.add('rf-live-ready');
      }
      break;
    }
  });
  function unmountInline(card) {
    const iframe = liveFrames.get(card);
    card.classList.remove('rf-live-ready');
    if (iframe) {iframe.remove(); liveFrames.delete(card);}
  }
  const releaseAllInline = () => [...liveFrames.keys()].forEach(unmountInline);
  window.addEventListener('pagehide', releaseAllInline);

  // The hero uses separate local muted MP4s; its animation is in weform-hero-v9.js.

  // Work Gallery: balanced tiles. Four 16:9 clips and a two-row-tall 9:16 reel
  // share each large group with identical dimensions per orientation.
  const grid = document.getElementById('workGallery');
  if (grid) {
    const original = [...grid.querySelectorAll(':scope > article.portfolio-item')];
    const filterButtons = [...document.querySelectorAll('[data-portfolio-filter]')];
    const count = document.querySelector('[data-visible-count]');
    const empty = document.querySelector('[data-portfolio-empty]');
    let activeFilter='all';
    function matches(card, filter) {
      if (filter==='all') return true;
      const tokens=(card.querySelector('button[data-categories]')?.dataset.categories || '').split(/\s+/);
      return tokens.includes(filter);
    }
    const valid=new Set(['all',...filterButtons.map(b=>b.dataset.portfolioFilter)]);
    function render(requested, writeURL=false) {
      const filter=valid.has(requested)?requested:'all';
      activeFilter=filter;
      // No complex bento reparenting: filtered clips always form a uniform grid.
      const matching=original.filter(article=>matches(article,filter));
      grid.replaceChildren(...matching);
      filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.portfolioFilter===filter)));
      if (count) count.textContent=`${matching.length} ${matching.length===1?'film':'films'}`;
      if (empty) {
        empty.hidden=matching.length!==0;
        if (!matching.length) empty.textContent='No published videos in this category yet. Add an appropriate video in config.js.';
      }
      if (writeURL) {
        const url=new URL(location.href);
        if (filter==='all')url.searchParams.delete('category');else url.searchParams.set('category',filter);
        url.hash='workGallery';history.pushState({category:filter},'',url);
      }
    }
    filterButtons.forEach(b=>b.addEventListener('click',()=>{releaseAllInline();render(b.dataset.portfolioFilter,true);}));
    const fromURL=()=>new URLSearchParams(location.search).get('category')||'all';
    window.addEventListener('popstate',()=>render(fromURL()));
    render(fromURL());

    // Hover to see the ACTUAL hosted video, without altering tile dimensions.
    // On mobile / keyboard use, clicking opens the accessible full-size player.
    let currentPreview = null;
    const items = original.map(article => article.querySelector('button[data-project]')).filter(Boolean);
    items.forEach(card => {
      card.addEventListener('pointerenter',e=>{
        if (!hasFinePointer || !motionOk || (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
        if (currentPreview && currentPreview!==card) unmountInline(currentPreview);
        currentPreview=card;
        mountInline(card,videoMap[card.dataset.project]);
      });
      card.addEventListener('pointerleave',()=>{
        if (currentPreview===card) currentPreview=null;
        unmountInline(card);
      });
    });
    document.addEventListener('click',e=>{
      const target=e.target.closest('button[data-project]');
      if (target && currentPreview) { unmountInline(currentPreview);currentPreview=null; }
    },true);
  }
})();
