(() => {
  'use strict';
  const cfg = window.WEFORM_CONFIG || {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = String(cfg.whatsapp || '').replace(/\D/g, '');
  const waLink = message => `https://wa.me/${phone}${message ? '?text=' + encodeURIComponent(message) : ''}`;
  const meta = {
    aat3d: { title:'AAT3D', category:'Product Explainer', description:'Precision and on-machine measurement explained with motion.', portrait:false },
    clearpoint: { title:'ClearPoint Health', category:'Explainer', description:'A people-first visual story.', portrait:false },
    gong: { title:'Gong x Revolear', category:'Product Announcement', description:'A product announcement story.', portrait:true },
    minga: { title:'Minga Education', category:'Product Overview', description:'A product story for educators.', portrait:false },
    wbparts: { title:'WBParts', category:'Brand Film', description:'A grounded story of aviation parts.', portrait:false },
    vintage: { title:'Vintage Short', category:'2D Animation', description:'A playful monochrome animation.', portrait:true },
    yuzedata: { title:'YuzeData', category:'SaaS Explainer', description:'Making data stories approachable.', portrait:false },
    'brand-film': { title:'Brand Film', category:'Brand Story', description:'A visual brand idea.', portrait:false },
    'motion-design': { title:'Motion Design', category:'Motion Graphics', description:'Graphics that make ideas move.', portrait:false },
    'product-launch': { title:'Product Launch', category:'SaaS Video', description:'Introducing a product with clarity.', portrait:false },
  };
  // Public Vimeo / YouTube embeds. Titles are editable in config.js.
  for (const [id, item] of Object.entries(cfg.externalVideos || {})) {
    meta[id] = {title:item.name, category:item.type, description:item.description, portrait:item.format === 'portrait'};
  }
  const externalEmbed = (item, background = false) => {
    if (!item) return '';
    if (item.provider === 'vimeo') {
      return 'https://player.vimeo.com/video/' + encodeURIComponent(item.videoId) +
        (item.privacyHash ? '?h=' + encodeURIComponent(item.privacyHash) + '&' : '?') +
        (background ? 'background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1' : 'autoplay=1&muted=1&autopause=0&playsinline=1&title=0&byline=0');
    }
    if (item.provider === 'youtube') {
      const id = encodeURIComponent(item.videoId);
      return 'https://www.youtube-nocookie.com/embed/' + id +
        (background ? '?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=' + id + '&rel=0' : '?autoplay=1&mute=1&controls=1&playsinline=1&rel=0');
    }
    return '';
  };
  const getMedia = id => ({
    src: (cfg.videos || {})[id] || (cfg.demoVideos || {})[id] || '',
    demo: !(cfg.videos || {})[id] && !!(cfg.demoVideos || {})[id]
  });
  const openExternal = url => { window.open(url, '_blank', 'noopener,noreferrer'); };

  // Keep the bundled thumbnail visible until the remote poster has truly
  // loaded. Assigning a remote URL immediately caused blank, pastel-only cards
  // on slow connections and browsers that block image services.
  const requestFeaturedPoster = img => {
    const item = (cfg.externalVideos || {})[img.dataset.featuredPoster];
    if (!item?.poster || img.dataset.posterRequested) return;
    img.dataset.posterRequested='1';
    const remote = new Image();
    remote.decoding = 'async';
    remote.onload = () => { if (img.isConnected) img.src = item.poster; };
    remote.onerror = () => {}; // original local poster stays visible
    remote.src = item.poster;
  };
  if ('IntersectionObserver' in window) {
    const featuredObserver = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if (!entry.isIntersecting) return;
        requestFeaturedPoster(entry.target);
        featuredObserver.unobserve(entry.target);
      });
    },{rootMargin:'400px 0px'});
    document.querySelectorAll('img[data-featured-poster]').forEach(img=>featuredObserver.observe(img));
  } else document.querySelectorAll('img[data-featured-poster]').forEach(requestFeaturedPoster);

  // Animated entrance with an accessibility fallback.
  document.body.classList.add('js-ready');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  // Responsive navigation.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); };
    toggle.addEventListener('click', () => {
      const active = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(active));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', e => { if (!nav.contains(e.target) && !toggle.contains(e.target)) close(); });
  }
  if (cfg.bookingUrl && /^https?:\/\//i.test(cfg.bookingUrl)) {
    document.querySelectorAll('[data-live-calendar]').forEach(a => { a.hidden = false; a.href = cfg.bookingUrl; });
  }
  document.querySelectorAll('[data-whatsapp]').forEach(a => { a.href = waLink(); });
  document.querySelectorAll('[data-email-link]').forEach(a => {
    if (cfg.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.contactEmail)) {
      a.href = 'mailto:' + cfg.contactEmail;
      document.querySelectorAll('[data-email-label]').forEach(x => x.textContent = cfg.contactEmail);
    } else {
      a.href = location.pathname.endsWith('contact.html') ? '#message' : 'contact.html#message';
      document.querySelectorAll('[data-email-label]').forEach(x => x.textContent = 'Email setup pending');
    }
  });

  // Custom cursor influence and a slim progress line (fine pointers only).
  if (window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    const aura = document.createElement('div'); aura.className = 'cursor-aura';
    const dot = document.createElement('div'); dot.className = 'cursor-dot';
    document.body.append(aura, dot);
    let targetX = -500, targetY = -500, posX = -500, posY = -500, active = false;
    document.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX; targetY = e.clientY; active = true;
      dot.style.transform = `translate3d(${targetX-4}px,${targetY-4}px,0)`;
    }, { passive:true });
    const frame = () => {
      posX += (targetX - posX) * .115; posY += (targetY - posY) * .115;
      if (active) aura.style.transform = `translate3d(${posX-135}px,${posY-135}px,0)`;
      window.requestAnimationFrame(frame);
    };
    frame();
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const b=btn.getBoundingClientRect();
        btn.style.translate = `${((e.clientX-b.left)/b.width-.5)*8}px ${((e.clientY-b.top)/b.height-.5)*5}px`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.translate = '0px 0px'; });
    });
  }
  const progress = document.createElement('div');
  progress.className = 'page-progress'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
  let scrollPending = false;
  const showProgress = () => {
    const max = document.documentElement.scrollHeight-window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,window.scrollY/max) : 0})`;
    scrollPending = false;
  };
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending=true; requestAnimationFrame(showProgress); } }, { passive:true });
  showProgress();

  // HERO GALLERY / Independent video autoplay with smooth, velocity-based scrolling.
  // Muted inline videos are required by browser autoplay policies; a poster always remains as fallback.
  const hero = document.querySelector('.hero-media');
  const heroPlayers = [];
  const marqueeRows = [];
  let hovered = null, leaveGrace = 0, modalIsOpen = false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const motionAllowed = !reducedMotion;
  function syncHeroMedia() {
    const shouldPlay = !document.hidden && !modalIsOpen && motionAllowed;
    heroPlayers.forEach(video => {
      const onScreen = video.closest('.hero-media')?.dataset.inViewport === 'true';
      const cardVisible = video.closest('.hero-video-card')?.dataset.cardVisible === 'true';
      if (shouldPlay && onScreen && cardVisible) {
        if (!video.getAttribute('src') && video.dataset.videoSrc) video.src=video.dataset.videoSrc;
        video.play().catch(() => {});
      } else video.pause();
    });
  }
  if (hero && hero.dataset.ambientOnly !== 'true') {
    // Attach native video elements once. Do NOT recreate them on hover (that used to cause a flash).
    hero.querySelectorAll('.hero-video-card').forEach(card => {
      const {src} = getMedia(card.dataset.project);
      if (src) {
        const video = document.createElement('video');
        video.className = 'marquee-video'; video.dataset.videoSrc = src;
        video.loop = true; video.muted = true; video.autoplay = motionAllowed; video.playsInline = true;
        video.preload = 'none'; video.setAttribute('playsinline','');
        video.setAttribute('muted',''); video.setAttribute('aria-hidden','true');
        card.insertBefore(video,card.querySelector('.video-playing') || card.firstElementChild?.nextSibling);
        heroPlayers.push(video);
        video.addEventListener('playing',()=>card.classList.add('has-motion'));
      }
      if (!finePointer) return;
      card.addEventListener('pointerenter',e => {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        clearTimeout(leaveGrace);
        if (hovered && hovered !== card) hovered.classList.remove('is-focused');
        hovered = card; card.classList.add('is-focused');
        hero.classList.add('is-paused');
      });
      card.addEventListener('pointerleave',() => {
        card.classList.remove('is-focused');
        if (hovered !== card) return;
        // Grace period prevents jerky stop/start when the card is drifting to rest.
        leaveGrace = setTimeout(()=>{
          if (hovered === card) hovered = null;
          if (!hero.matches(':focus-within') && !hero.matches(':hover')) hero.classList.remove('is-paused');
          else if (!hero.querySelector('.hero-video-card:hover')) hero.classList.remove('is-paused');
        },220);
      });
    });
    hero.addEventListener('focusin',()=>hero.classList.add('is-paused'));
    hero.addEventListener('focusout',e=>{
      if (!hero.contains(e.relatedTarget) && !hovered) hero.classList.remove('is-paused');
    });
    const visible = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{hero.dataset.inViewport=String(entry.isIntersecting);syncHeroMedia();});
    },{threshold:0,rootMargin:'80px 0px 80px 0px'});
    visible.observe(hero);
    // Only decode the on-screen cards. This avoids 24 simultaneous players on mobile.
    const cardVisibility=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{entry.target.dataset.cardVisible=String(entry.isIntersecting);});
      syncHeroMedia();
    },{threshold:0,rootMargin:'0px 100px 0px 100px'});
    hero.querySelectorAll('.hero-video-card').forEach(card=>cardVisibility.observe(card));
    // A single requestAnimationFrame loop controls both rows; speed eases toward zero on hover.
    hero.querySelectorAll('.marquee-track').forEach((track,i)=>{
      const firstGroup=track.querySelector('.marquee-group');
      // Cache layout widths rather than reading getBoundingClientRect on every animation frame.
      const row={track,firstGroup,width:firstGroup?.getBoundingClientRect().width||0,
        offset:i?150:0,speed:i?24:30.4,velocity:i?24:30.4};
      marqueeRows.push(row);
      if ('ResizeObserver' in window && firstGroup) {
        new ResizeObserver(() => {row.width=firstGroup.getBoundingClientRect().width;}).observe(firstGroup);
      } else window.addEventListener('resize',()=>{row.width=firstGroup.getBoundingClientRect().width;},{passive:true});
    });
    // Pointer position influences the shared 3D gallery softly; touch users retain the static depth.
    const depthPointer={x:0,y:0,tx:0,ty:0};
    if (finePointer && motionAllowed) {
      hero.addEventListener('pointermove',e=>{
        if (e.pointerType && e.pointerType!=='mouse' && e.pointerType!=='pen') return;
        const r=hero.getBoundingClientRect();
        depthPointer.tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));
        depthPointer.ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));
      },{passive:true});
      hero.addEventListener('pointerleave',()=>{depthPointer.tx=0;depthPointer.ty=0;});
    }
    if (motionAllowed) {
      let lastFrame=0;
      const step=timestamp=>{
        const dt=lastFrame?Math.min((timestamp-lastFrame)/1000,.055):0;
        lastFrame=timestamp;
        const smooth=1-Math.exp(-5.7*dt);
        depthPointer.x+=(depthPointer.tx-depthPointer.x)*smooth;
        depthPointer.y+=(depthPointer.ty-depthPointer.y)*smooth;
        hero.style.setProperty('--pointer-x', (depthPointer.x*12).toFixed(2)+'px');
        hero.style.setProperty('--pointer-y', (depthPointer.y*9).toFixed(2)+'px');
        hero.style.setProperty('--pointer-rotate-y', (depthPointer.x*1.4).toFixed(2)+'deg');
        hero.style.setProperty('--pointer-rotate-x', (-depthPointer.y*1.2).toFixed(2)+'deg');
        marqueeRows.forEach(row=>{
          const target=(hero.classList.contains('is-paused')||modalIsOpen||document.hidden)?0:row.speed;
          row.velocity+=(target-row.velocity)*smooth;
          if (row.width>0) row.offset=(row.offset+row.velocity*dt)%row.width;
          row.track.style.transform=`translate3d(${-row.offset}px,0,0)`;
        });
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    document.addEventListener('visibilitychange',syncHeroMedia);
  }

  // Hero type treatment: soft arrival, backspace, then retype one relevant word.
  const typedWord=document.querySelector('[data-typed-word]');
  const title=document.getElementById('hero-title');
  if (typedWord && motionAllowed) {
    const words=(window.WEFORM_CONTENT?.hero?.words || ['Motion.','Focus.','Action.']).filter(Boolean);
    let index=0, letters=words[0].length, deleting=true;
    const typeStep=()=>{
      if (document.hidden) { setTimeout(typeStep,350); return; }
      const word=words[index];
      if (deleting) {
        letters=Math.max(0,letters-1);typedWord.textContent=word.slice(0,letters);
        if (letters===0) {deleting=false;index=(index+1)%words.length;setTimeout(typeStep,320);}
        else setTimeout(typeStep,100);
      } else {
        letters=Math.min(words[index].length,letters+1);
        typedWord.textContent=words[index].slice(0,letters);
        if (letters===words[index].length) {deleting=true;setTimeout(typeStep,2700);}
        else setTimeout(typeStep,135);
      }
    };
    setTimeout(typeStep,3300);
    if (finePointer && title) {
      title.addEventListener('pointermove',e=>{
        const b=title.getBoundingClientRect();
        title.style.setProperty('--headline-x',((e.clientX-b.left)/b.width*100).toFixed(1)+'%');
      },{passive:true});
    }
  }

  // Selected Work / on hover, play that item's muted preview in its original 16:9 or 9:16 frame.
  // On click, open the larger video with case-study content directly underneath it.
  const staticPreviewButtons=[...document.querySelectorAll('.showcase-art[data-project],.project-card[data-project]')];
  const activeStaticPreviews=new Map();
  const previewFadeMs=520;
  const activateStaticPreview=button=>{
    if (!finePointer || reducedMotion || modalIsOpen) return;
    let state=activeStaticPreviews.get(button);
    if (state) { clearTimeout(state.timer);state.timer=null;state.video.play().catch(()=>{});button.classList.add('is-previewing');return; }
    const {src}=getMedia(button.dataset.project);
    if (!src) return;
    const video=document.createElement('video');
    video.className='work-hover-video'; video.src=src;video.autoplay=true;video.muted=true;video.loop=true;
    video.playsInline=true;video.preload='metadata';video.setAttribute('aria-hidden','true');
    button.insertBefore(video,button.querySelector('.showcase-play,.play-icon') || null);
    state={video,timer:null};activeStaticPreviews.set(button,state);
    video.addEventListener('playing',()=>{if(activeStaticPreviews.has(button)) button.classList.add('is-previewing');},{once:true});
    video.play().catch(()=>{});
  };
  const deactivateStaticPreview=button=>{
    const state=activeStaticPreviews.get(button);if(!state) return;
    button.classList.remove('is-previewing');
    clearTimeout(state.timer);
    state.timer=setTimeout(()=>{state.video.pause();state.video.remove();activeStaticPreviews.delete(button);},previewFadeMs);
  };
  staticPreviewButtons.forEach(button=>{
    button.addEventListener('pointerenter',()=>activateStaticPreview(button));
    button.addEventListener('pointerleave',()=>deactivateStaticPreview(button));
    button.addEventListener('blur',()=>deactivateStaticPreview(button));
  });

  let modal = document.getElementById('previewModal');
  if (!modal) {
    modal=document.createElement('dialog');modal.className='preview-modal';modal.id='previewModal';
    modal.setAttribute('aria-labelledby','previewTitle');
    document.body.append(modal);
  }
  modal.innerHTML=`<div class="preview-top"><strong id="previewTitle">Project video</strong><button class="icon-button" data-close-preview type="button" aria-label="Close video">&times;</button></div><div class="preview-art" id="previewArt"></div><div class="preview-foot"><div><div class="eyebrow" id="previewCategory"></div><p id="previewDescription"></p></div><div class="preview-hint" id="previewHint"></div></div><section class="preview-case-study" id="previewCaseStudyInline" aria-label="Project case study"></section><div class="preview-bottom-actions"><span id="previewDisclosure"></span><a class="preview-contact-link" href="index.html?contact=1" data-open-contact="message">Discuss a similar project ↗</a></div>`;
  const modalArt=modal.querySelector('#previewArt');
  const modalCase=modal.querySelector('#previewCaseStudyInline');
  let lastFocus=null;
  function addText(parent,tag,content,klass) {
    const n=document.createElement(tag);if(klass)n.className=klass;n.textContent=content;parent.appendChild(n);return n;
  }
  function renderCaseStudy(id,data) {
    modalCase.replaceChildren();
    const cs=(cfg.caseStudies || {})[id];
    if (!cs) {
      // Case studies appear automatically only when verified copy has been provided.
      modalCase.hidden = true;
      return;
    }
    modalCase.hidden = false;
    modalCase.classList.remove('is-pending');
    addText(modalCase,'span','BEHIND THE FRAME / CASE STUDY','case-label');
    addText(modalCase,'h2',cs.title,'case-title');
    addText(modalCase,'p',cs.intro,'case-intro');
    const info=document.createElement('div');info.className='case-details';
    if(cs.format) addText(info,'span','FORMAT  /  '+cs.format);
    if(cs.craft) addText(info,'span','CRAFT  /  '+cs.craft);
    modalCase.appendChild(info);
    if(cs.challenge) {const part=document.createElement('div');part.className='case-story';addText(part,'h3','The challenge');addText(part,'p',cs.challenge);modalCase.appendChild(part);}
    if(cs.approach) {const part=document.createElement('div');part.className='case-story';addText(part,'h3','The approach');addText(part,'p',cs.approach);modalCase.appendChild(part);}
  }
  function openPreview(id,poster,shape) {
    modalIsOpen=true;hero?.classList.add('is-paused');syncHeroMedia();
    staticPreviewButtons.forEach(btn=>{
      if (activeStaticPreviews.has(btn)) {
        const state=activeStaticPreviews.get(btn); clearTimeout(state.timer);state.video.pause();state.video.remove();activeStaticPreviews.delete(btn);btn.classList.remove('is-previewing');
      }
    });
    const data=meta[id] || {title:'Project video',category:'Selected work',description:'A project preview.'};
    const {src,demo}=getMedia(id);
    const external = (cfg.externalVideos || {})[id] || null;
    modal.querySelector('#previewTitle').textContent=data.title;
    modal.querySelector('#previewCategory').textContent=data.category;
    // Mobile visitors can read the same short client story after tapping a tile.
    modal.querySelector('#previewDescription').textContent=external?.projectSummary || data.description;
    modal.querySelector('#previewHint').textContent=external ? (external.provider === 'vimeo' ? 'Vimeo player' : 'YouTube player') : demo ? 'Sample preview' : 'Project preview';
    modalArt.replaceChildren();
    modalArt.classList.toggle('is-vertical',(external?.format === 'portrait') || shape==='tall' || shape==='portrait');
    if (external) {
      const frame = document.createElement('iframe');
      frame.src = externalEmbed(external);
      frame.title = data.title + ' video';
      frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      frame.allowFullscreen = true;
      frame.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
      frame.className = 'rf-full-embed';
      modalArt.append(frame);
    } else if(src){
      const player=document.createElement('video');player.controls=true;player.autoplay=true;player.playsInline=true;player.preload='metadata';
      player.poster=poster||'';player.src=src;player.muted=demo;
      player.setAttribute('aria-label',data.title+' video');modalArt.append(player);
    }else {
      const image=document.createElement('img');image.src=poster||'';image.alt=data.title+' video poster';modalArt.append(image);
    }
    renderCaseStudy(id,data);
    const disclosure = modal.querySelector('#previewDisclosure');
    disclosure.replaceChildren();
    if (external) {
      const watch = document.createElement('a');
      watch.href = external.provider === 'vimeo' ? 'https://vimeo.com/' + encodeURIComponent(external.videoId) : 'https://www.youtube.com/watch?v=' + encodeURIComponent(external.videoId);
      watch.target = '_blank'; watch.rel = 'noopener noreferrer';
      watch.textContent = 'Trouble playing? Watch on ' + (external.provider === 'vimeo' ? 'Vimeo' : 'YouTube') + ' ↗';
      disclosure.append(watch);
    } else disclosure.textContent=demo?'Animated sample footage, not the final client film.':src?'Watch the project above.':'Connect the video in config.js.';
    if(typeof modal.showModal==='function') modal.showModal(); else modal.setAttribute('open','');
    modal.scrollTop=0;
    document.body.classList.add('no-scroll');
    modalArt.querySelector('video')?.play().catch(()=>{});
  }
  document.addEventListener('click', e=>{
    const trigger=e.target.closest('button[data-project]');
    if(!trigger)return;
    lastFocus=trigger;
    const img=trigger.querySelector('img') || trigger.parentElement?.querySelector('img');
    const shape=trigger.classList.contains('video-tall')||trigger.closest('.portrait-item,.showcase-card.portrait')||trigger.classList.contains('portrait-card')?'portrait':'wide';
    openPreview(trigger.dataset.project,img?.getAttribute('src')||'',shape);
  });
  const closePreview=()=>{ const iframe=modalArt.querySelector('iframe'); if(iframe)iframe.remove(); if(modal.open)modal.close();else modal.removeAttribute('open'); };
  modal.querySelector('[data-close-preview]')?.addEventListener('click',closePreview);
  modal.addEventListener('click',e=>{if(e.target===modal)closePreview();});
  modal.addEventListener('close',()=>{
    const player=modalArt.querySelector('video');if(player){player.pause();player.removeAttribute('src');player.load();}
    // Destroy iframes immediately to stop playback when the dialog closes.
    modalArt.replaceChildren();
    modalIsOpen=false;document.body.classList.remove('no-scroll');
    hero?.classList.remove('is-paused');syncHeroMedia();lastFocus?.focus();
  });

  // Selected work and full portfolio filters, untouched static video posters.
  document.querySelectorAll('[data-filter-grid]').forEach(grid => {
    const section=grid.closest('section') || document;
    const buttons=[...section.querySelectorAll('[data-filter]')];
    const cards=[...grid.children].filter(card => card.hasAttribute('data-categories') || card.querySelector('[data-categories]'));
    const count=section.querySelector('[data-visible-count]');
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter=button.dataset.filter;
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b===button)));
      let visible=0;
      cards.forEach(card => {
        const tags=(card.getAttribute('data-categories') || card.querySelector('[data-categories]')?.getAttribute('data-categories') || '').split(/\s+/);
        const show=filter==='all' || tags.includes(filter);
        card.hidden=!show; if (show) visible++;
      });
      grid.classList.toggle('is-filtered',filter!=='all');
      if (count) count.textContent=visible+(visible===1?' selected piece':' selected pieces');
    }));
  });

  // Smooth FAQ opening and closing, including keyboard-activated summaries.
  document.querySelectorAll('.faq-list details').forEach(details=>{
    const summary=details.querySelector('summary');if(!summary)return;
    const content=document.createElement('div');content.className='faq-content';
    const inner=document.createElement('div');inner.className='faq-content-inner';
    [...details.children].filter(el=>el!==summary).forEach(el=>inner.append(el));
    content.append(inner);details.append(content);
    let timer=null;
    if(details.open) details.classList.add('is-expanded');
    summary.addEventListener('click',e=>{
      e.preventDefault();clearTimeout(timer);
      if(reducedMotion){details.open=!details.open;details.classList.toggle('is-expanded',details.open);return;}
      if(details.classList.contains('is-expanded')) {
        details.classList.remove('is-expanded');
        timer=setTimeout(()=>{if(!details.classList.contains('is-expanded'))details.open=false;},560);
      } else {
        details.open=true;
        requestAnimationFrame(()=>requestAnimationFrame(()=>details.classList.add('is-expanded')));
      }
    });
  });

  // Email-first contact: this static site intentionally has no backend or checkout.
  const contactAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.contactEmail || '')
    ? cfg.contactEmail : 'hello.shayer@gmail.com';
  const emailDraft = (subject, body) => `mailto:${contactAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelectorAll('.booking-widget').forEach(widget => {
    const date = widget.querySelector('input[type=date]');
    const time = widget.querySelector('select');
    const name = widget.querySelector('input[type=text]');
    const button = widget.querySelector('[data-request-meeting]');
    const status = widget.querySelector('[data-meeting-status]');
    if (date) date.min = new Date(Date.now()+6*60*60*1000).toISOString().slice(0,10);
    button?.addEventListener('click', () => {
      const fields = [date, time, name];
      if (fields.some(field => !field?.value?.trim())) {
        if (status) status.textContent = 'Please add your name, preferred date, and time.';
        return;
      }
      const body = `Hi WeForm,\n\nI'd like to request a discovery conversation.\n\nName: ${name.value.trim()}\nPreferred date: ${date.value}\nPreferred time: ${time.value} (Dhaka, UTC+6)\n\nPlease let me know if you are available.\nThank you!`;
      if (status) status.textContent = 'Your email app will open a draft. This time is not booked until we reply.';
      window.location.href = emailDraft('Discovery Call Request | WeForm', body);
    });
  });
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const form = new FormData(contactForm);
      const body = `Hi WeForm,\n\nName: ${form.get('name')}\nEmail: ${form.get('email')}\n\nProject details:\n${form.get('message')}\n\nI'd love to discuss this with you.`;
      const status = document.getElementById('formStatus');
      if (status) status.textContent = 'Your email app will open a draft. Review it and press Send to contact us.';
      window.location.href = emailDraft('Project Enquiry | WeForm', body);
    });
  }

  // Case Study pages are optional and only use supplied/editorial project outlines.
  const caseStudy=document.getElementById('caseStudyPage');
  if (caseStudy) {
    const id=new URLSearchParams(window.location.search).get('project')||'aat3d';
    const data=(cfg.caseStudies||{})[id];
    if (!data) {
      document.getElementById('caseStudyTitle').textContent='Case study coming soon.';
      document.getElementById('caseStudyIntro').textContent='This project story is not available yet. Explore more work in the meantime.';
      caseStudy.querySelectorAll('.case-study-image,.case-study-stats,.case-study-writing').forEach(el=>el.hidden=true);
    } else {
      document.title=data.title+' | Case Study | WeForm';
      const set=(selector,value)=>{const x=caseStudy.querySelector(selector);if(x) x.textContent=value||'';};
      set('#caseStudyType',data.type); set('#caseStudyTitle',data.title); set('#caseStudyIntro',data.intro);
      set('#caseStudyName',data.title); set('#caseStudyFormat',data.format); set('#caseStudyCraft',data.craft);
      set('#caseStudyChallenge',data.challenge); set('#caseStudyApproach',data.approach);
      const poster=document.createElement('img');poster.src=data.poster;poster.alt=data.title+' video poster';
      const button=document.createElement('button');button.type='button';button.dataset.project=id;
      button.setAttribute('aria-label','Watch '+data.title+' video'); button.innerHTML='<span aria-hidden="true">&#9654;</span>';
      document.getElementById('caseStudyVisual').append(poster,button);
    }
  }
})();
