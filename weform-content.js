/* WeForm V3 / one source of truth for every public video surface.
   This builds cards from config.js BEFORE app.js, so player dialogs and the
   existing navigation still work. No build step and no framework. */
(() => {
  'use strict';
  const site = window.WEFORM_CONTENT;
  const catalog = window.WEFORM_CONFIG?.portfolioVideos || [];
  if (!site) return;
  const categories = site.categories;
  const validFilters = new Set(['all', ...Object.keys(categories)]);
  const ordered = (array, field) => [...array].sort((a,b)=>(Number(a[field])||999)-(Number(b[field])||999));
  const el = (tag, className, label) => {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (label !== undefined) n.textContent = label;
    return n;
  };
  const updateText = (selector, text) => {
    const n = document.querySelector(selector);
    if (n && text !== undefined) n.textContent = text;
  };
  const setPoster = (img, v) => {
    img.src = v.fallback || '';
    if (v.poster) img.dataset.remotePoster = v.poster;
    img.loading = 'lazy'; img.decoding = 'async';
    img.addEventListener('error', () => {
      if (img.dataset.fallbackHandled) return;
      img.dataset.fallbackHandled = '1';
      img.src = v.fallback || '';
    });
  };

  // Core colors are editable in config.js, not buried in a CSS override.
  for (const [name, value] of Object.entries(site.colors || {})) {
    if (/^#[0-9a-f]{6}$/i.test(value)) document.documentElement.style.setProperty('--weform-' + name, value);
  }
  if (site.colors?.violet) document.documentElement.style.setProperty('--accent-strong',site.colors.violet);
  if (site.colors?.lavender) document.documentElement.style.setProperty('--accent',site.colors.lavender);
  if (site.brandName) {
    document.title = document.title.replace(/WeForm/g,site.brandName);
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach(m => {
      if (m.content) m.content=m.content.replace(/WeForm/g,site.brandName);
    });
    // Text-node replacement also covers logo, footer, and existing About copy.
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while ((node=walker.nextNode())) {
      if (!node.parentElement?.closest('script,style,noscript') && node.nodeValue.includes('WeForm')) {
        node.nodeValue=node.nodeValue.replace(/WeForm/g,site.brandName);
      }
    }
    document.querySelectorAll('[aria-label],[title]').forEach(node => {
      for(const attr of ['aria-label','title']) {
        const old=node.getAttribute(attr);
        if(old?.includes('WeForm')) node.setAttribute(attr,old.replace(/WeForm/g,site.brandName));
      }
    });
  }
  const heroWords = site.hero?.words || ['Motion.'];
  updateText('.headline-fixed',site.hero?.fixedTitle);
  updateText('.word-reserve',heroWords[0]);
  updateText('[data-typed-word]',heroWords[0]);
  updateText('.hero-subline',site.hero?.description);
  const mainCta = document.querySelector('.hero-actions > a:first-child');
  if (mainCta) {
    const marker = mainCta.querySelector('.arrow-symbol');
    mainCta.textContent = (site.hero?.mainButton || 'View Our Work') + ' ';
    if (marker) mainCta.append(marker);
  }
  const otherCta = document.querySelector('.hero-actions > a:nth-child(2)');
  if (otherCta) {
    const marker = otherCta.querySelector('.arrow-symbol');
    otherCta.textContent = (site.hero?.secondButton || 'Start a Conversation') + ' ';
    if (marker) otherCta.append(marker);
  }
  const heroHeading = document.querySelector('#hero-title');
  if (heroHeading) heroHeading.setAttribute('aria-label',(site.hero?.fixedTitle||'Ideas in')+' '+heroWords.join(', '));

  // V9: The hero is a visual-only marquee of 8 local, silent MP4 loops.
  // Rendering is independent of the Vimeo project catalog; there are no click targets.
  const hero = document.querySelector('[data-weform-hero]');
  if (hero) {
    const videos = ordered((site.heroVideos||[]).filter(v=>v.src && v.poster),'order');
    const rows=[videos.filter((_,i)=>i%2===0),videos.filter((_,i)=>i%2===1)];
    const patterns=[['front','middle','back'],['back','middle','front']];
    function heroVideoCard(v,index,row,duplicate) {
      const card=el('div','hero-video-card weform-loop-card video-wide');
      card.dataset.depth=patterns[row][index % 3];
      card.dataset.heroVideoId=v.id;
      card.setAttribute('aria-hidden','true'); // Decorative; full project films are below.
      const media=el('div','weform-loop-media');
      const poster=el('img','weform-loop-poster');
      poster.alt='';poster.draggable=false;poster.decoding='async';
      poster.loading=(!duplicate && index<2)?'eager':'lazy';poster.src=v.poster;
      const movie=el('video','weform-loop-video');
      movie.dataset.videoSrc=v.src;
      movie.poster=v.poster;
      movie.muted=true;movie.defaultMuted=true;movie.autoplay=true;
      movie.loop=true;movie.playsInline=true;movie.preload='none';
      movie.setAttribute('muted','');movie.setAttribute('playsinline','');
      movie.setAttribute('webkit-playsinline','');
      movie.setAttribute('aria-hidden','true');movie.tabIndex=-1;
      movie.controls=false;movie.disablePictureInPicture=true;
      movie.setAttribute('disablepictureinpicture','');
      media.append(poster,movie);
      const caption=el('span','poster-caption');
      caption.append(el('strong','',v.title||'WeForm Motion'),el('small','','MOTION STUDY'));
      card.append(media,caption);
      return card;
    }
    hero.querySelectorAll('.marquee-viewport').forEach((vp,rowIndex)=>{
      const track=vp.querySelector('.marquee-track');
      if(!track)return;
      const items=rows[rowIndex];
      if(!items?.length){vp.hidden=true;return;}
      track.replaceChildren();
      for(let copy=0;copy<2;copy++){
        const group=el('div','marquee-group');group.dataset.galleryCopy=String(copy+1);
        if(copy)group.setAttribute('aria-hidden','true');
        // Two repeats of the four distinct clips fill a seamless horizontal group.
        const count=Math.max(1,Math.ceil(5/items.length));
        for(let cycle=0;cycle<count;cycle++)
          items.forEach((v,i)=>group.append(heroVideoCard(v,cycle*items.length+i,rowIndex,copy>0)));
        track.append(group);
      }
    });
  }

  const topCategories = ['all', ...Object.keys(categories)];
  function filterButtons(label) {
    const bar=el('div','weform-category-filters');
    bar.setAttribute('role','group');bar.setAttribute('aria-label',label);
    for (const cat of topCategories) {
      const btn=el('button','weform-filter-button',cat==='all'?'All Work':categories[cat]);
      btn.type='button';btn.dataset.categoryFilter=cat;btn.setAttribute('aria-pressed','false');
      bar.append(btn);
    }
    return bar;
  }
  function featuredCard(v) {
    const selectedShape=v.selectedWorkType||v.displayType;
    const card=el('button','weform-featured-card '+(selectedShape==='reel'?'is-portrait':'is-landscape'));
    card.type='button';card.dataset.project=v.id;
    card.dataset.categories=v.categories.join(' ');
    card.setAttribute('aria-label','Watch '+v.title);
    const poster=el('span','weform-featured-poster');
    const img=el('img');img.alt=v.title+' video thumbnail';img.dataset.featuredPoster=v.id;setPoster(img,v);
    const play=el('span','weform-featured-play','▶');play.setAttribute('aria-hidden','true');
    poster.append(img,play);
    const meta=el('span','weform-featured-meta');
    meta.append(el('strong','',v.title),el('small','',v.subtitle||'Video'));
    card.append(poster,meta);
    return card;
  }
  function messageForCategory(cat) {
    return 'More '+(categories[cat] || 'portfolio')+' work is coming soon. Have a project in mind? Get in touch and we can talk through it.';
  }
  // WEFORM V8: six 16:9 product videos, two columns x three rows.
  // Names are always visible. Hover/focus reveals short project details
  // in an OUTSIDE panel (left-column => left, right-column => right).
  // Edit every name, summary and video URL once in config.js.
  const featured = document.querySelector('.weform-featured-grid');
  if (featured) {
    featured.replaceChildren();
    const projects=ordered(catalog.filter(v=>v.showInSelectedWork),'portfolioOrder').slice(0,6);
    projects.forEach((v,index)=>{
      const item=el('article','weform-hover-item weform-work-v8');
      item.dataset.reveal='';
      item.style.setProperty('--reveal-delay', ((index%2)*65)+'ms');
      const video=el('button','weform-case-video weform-gallery-video');
      video.type='button';video.dataset.project=v.id;
      video.setAttribute('aria-label','Watch '+v.title+' project video');
      const poster=el('span','weform-case-poster');
      const img=el('img');img.alt='';img.dataset.featuredPoster=v.id;setPoster(img,v);
      poster.append(img);
      // A quiet cue makes the video affordance visible even before hover.
      const playHint=el('span','weform-play-hint');
      playHint.setAttribute('aria-hidden','true');
      playHint.append(el('span','weform-play-hint-icon','▶'),el('span','weform-play-hint-label','PLAY VIDEO'));
      poster.append(playHint);
      const nameRow=el('span','weform-project-name-row');
      const projectName=el('strong','weform-project-name',v.title);
      const arrow=el('span','weform-project-arrow','↗');arrow.setAttribute('aria-hidden','true');
      nameRow.append(projectName,arrow);
      video.append(poster,nameRow);
      const info=el('aside','weform-hover-panel');
      const uniqueId='weform-project-summary-'+index;
      info.id=uniqueId;
      video.setAttribute('aria-describedby',uniqueId);
      const kicker=el('span','weform-hover-kicker','BEHIND THE WORK');
      const heading=el('strong','weform-hover-client',v.title);
      const client=(v.clientName && v.clientName!==v.title) ? el('span','weform-hover-customer','Client: '+v.clientName) : null;
      const detail=el('p','weform-hover-description',v.projectSummary||v.description||'A clear SaaS product story brought to life with motion.');
      const flourish=el('span','weform-hover-flourish','↗');flourish.setAttribute('aria-hidden','true');
      info.append(kicker,flourish,heading); if(client)info.append(client); info.append(detail);
      item.append(video,info);featured.append(item);
    });
    if(!projects.length)featured.append(el('p','weform-case-empty','Selected work is being updated.'));
  }

  // Build Work-page grid from the SAME video records, not a duplicate list.
  const work = document.querySelector('#workGallery');
  if (work) {
    const filterBar=document.querySelector('[data-filter-group="portfolio-v5"]');
    if (filterBar) {
      filterBar.replaceChildren();
      for (const c of topCategories) {
        const btn=el('button','filter-button',c==='all'?'All Work':categories[c]);
        btn.type='button';btn.dataset.portfolioFilter=c;btn.setAttribute('aria-pressed',String(c==='all'));
        filterBar.append(btn);
      }
    }
    work.classList.add('weform-work-grid');
    work.replaceChildren();
    const videos=ordered(catalog,'workOrder');
    for (const v of videos) {
      const article=el('article','portfolio-item '+(v.displayType==='reel'?'weform-work-reel':'weform-work-landscape'));
      article.dataset.format=v.format;
      article.dataset.portfolioCategory=v.categories.join(' ');
      const button=el('button','project-card');
      button.type='button';button.dataset.project=v.id;
      button.dataset.categories=v.categories.join(' ');
      button.setAttribute('aria-label','Play '+v.title);
      const img=el('img');img.alt=v.title+' video poster';setPoster(img,v);
      const play=el('span','play-icon','▶');play.setAttribute('aria-hidden','true');
      const bottom=el('span','card-bottom');
      const caption=el('span');caption.append(el('strong','',v.title),el('small','',v.subtitle||'Video'));
      bottom.append(caption);button.append(img,play,bottom);article.append(button);work.append(article);
    }
  }

  // Section 03 cards are informative only, NOT links or filters.
  for (const card of document.querySelectorAll('[data-service-id]')) {
    const service=site.services?.[card.dataset.serviceId];
    if(!service) continue;
    const heading=card.querySelector('.deliverable-main h3');
    const body=card.querySelector('.deliverable-main p');
    if(heading)heading.textContent=service.title;
    if(body)body.textContent=service.description;
  }
  // Optional social links appear in the footer when their URL is filled in.
  const socialLabels={instagram:'Instagram',linkedin:'LinkedIn',youtube:'YouTube'};
  for (const [name,url] of Object.entries(site.socialLinks||{})) {
    if (!socialLabels[name] || !/^https:\/\//i.test(url)) continue;
    for (const nav of document.querySelectorAll('footer .footer-nav')) {
      const link=el('a','weform-social-link',socialLabels[name]);
      link.href=url;link.target='_blank';link.rel='noopener noreferrer';
      nav.append(link);
    }
  }
  window.__weformContentDiagnostics = () => ({
    videos:catalog.length, heroVideos:(site.heroVideos||[]).length,
    selected:catalog.filter(v=>v.showInSelectedWork).length,
    selectedLandscape:catalog.filter(v=>v.showInSelectedWork && (v.selectedWorkType||v.displayType)==='landscape').length,
    selectedReels:catalog.filter(v=>v.showInSelectedWork && (v.selectedWorkType||v.displayType)==='reel').length
  });
})();
