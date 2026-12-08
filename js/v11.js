/* WeForm v11 — one small script. Content comes from config.js (WEFORM_CONTENT / WEFORM_CONFIG). */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const C = window.WEFORM_CONTENT || {};
  const CFG = window.WEFORM_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- brand colours from config ---------- */
  for (const [k, v] of Object.entries(C.colors || {})) if (/^#[0-9a-f]{6}$/i.test(v)) document.documentElement.style.setProperty('--' + k, v);

  /* ---------- hero copy + rotating word ---------- */
  const hero = C.hero || {};
  const words = hero.words?.length ? hero.words : ['Motion.'];
  if (hero.fixedTitle) $('[data-hero-fixed]').textContent = hero.fixedTitle;
  if (hero.description) $('[data-hero-sub]').textContent = hero.description;
  $('#heroTitle').setAttribute('aria-label', (hero.fixedTitle || 'Ideas in') + ' ' + words.join(' '));
  const rot = $('[data-rotator]');
  rot.textContent = words[0];
  if (!reduce && words.length > 1) {
    let i = 0;
    setInterval(() => {
      rot.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        rot.classList.remove('out'); rot.classList.add('in');
        void rot.offsetWidth; rot.classList.remove('in');
      }, 550);
    }, 2800);
  }

  /* ---------- hero reel (local muted MP4 loops) ---------- */
  const clips = [...(C.heroVideos || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  if (clips.length) {
    const half = Math.ceil(clips.length / 2);
    const rows = [clips.slice(0, half), clips.slice(half).concat(clips.slice(0, Math.max(0, half - (clips.length - half))))];
    $$('[data-reel] .reel-track').forEach((track, r) => {
      const set = rows[r].length ? rows[r] : clips;
      const html = set.map(c => `<div class="clip"><img src="${esc(c.poster)}" alt="" loading="lazy" decoding="async"><video muted loop playsinline preload="none" data-src="${esc(c.src)}"></video></div>`).join('');
      track.innerHTML = html + html.replace(/<div class="clip">/g, '<div class="clip" aria-hidden="true">');
    });
    if (!reduce) {
      const io = new IntersectionObserver(entries => {
        for (const e of entries) {
          const v = e.target;
          if (e.isIntersecting) {
            if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('ready'), { once: true }); }
            v.play().catch(() => {});
          } else v.pause();
        }
      }, { rootMargin: '200px 400px' });
      $$('.clip video').forEach(v => io.observe(v));
      document.addEventListener('visibilitychange', () => { if (document.hidden) $$('.clip video').forEach(v => v.pause()); });
    }
  }

  /* ---------- portfolio ---------- */
  const catalog = C.portfolioVideos || CFG.portfolioVideos || [];
  const max = C.selectedWorkMaxLandscape || 6;
  const selected = catalog.filter(v => v.showInSelectedWork).sort((a, b) => (a.portfolioOrder || 999) - (b.portfolioOrder || 999)).slice(0, max);
  $('[data-clients]').innerHTML = selected.map(v => `<li>${esc(v.clientName || v.title.split(' ')[0])}</li>`).join('');

  const vimeoId = url => (String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/) || [])[1];
  const ytId = url => (String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  const embed = (url, bg) => {
    const vm = vimeoId(url), yt = ytId(url);
    if (vm) return `https://player.vimeo.com/video/${vm}?${bg ? 'background=1&muted=1' : 'autoplay=1&title=0&byline=0&portrait=0&dnt=1'}`;
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0${bg ? `&mute=1&controls=0&loop=1&playlist=${yt}` : ''}`;
    return '';
  };

  const grid = $('[data-work]');
  grid.innerHTML = selected.map((v, i) => `
    <button class="work reveal" type="button" data-i="${i}" data-d="${i % 2}" aria-label="Watch ${esc(v.title)}">
      <div class="work-media">
        <img src="${esc(v.poster || v.fallback)}" data-fallback="${esc(v.fallback || '')}" alt="" loading="lazy" decoding="async">
        <span class="play"><i></i>Play film</span>
      </div>
      <div class="work-meta">
        <div><h3>${esc(v.title)}</h3><p>${esc(v.projectSummary || v.description || '')}</p></div>
        <span class="tag">${esc(v.subtitle || 'Product film')}</span>
      </div>
    </button>`).join('');
  $$('img[data-fallback]', grid).forEach(img => img.addEventListener('error', () => { if (img.dataset.fallback && img.src.indexOf(img.dataset.fallback) < 0) img.src = img.dataset.fallback; }, { once: true }));

  $$('.work', grid).forEach(card => {
    const v = selected[card.dataset.i];
    let timer, el;
    if (canHover && !reduce) {
      card.addEventListener('mouseenter', () => {
        timer = setTimeout(() => {
          if (!el) {
            const media = $('.work-media', card);
            if (v.previewMp4) {
              el = Object.assign(document.createElement('video'), { src: v.previewMp4, muted: true, loop: true, playsInline: true, className: 'preview' });
              el.addEventListener('playing', () => el.classList.add('on'));
            } else {
              const src = embed(v.url, true); if (!src) return;
              el = Object.assign(document.createElement('iframe'), { src, className: 'preview', allow: 'autoplay; fullscreen', tabIndex: -1, title: '' });
              el.addEventListener('load', () => setTimeout(() => el && el.classList.add('on'), 700));
            }
            media.insertBefore(el, $('.play', media));
          }
          el.play?.().catch(() => {});
        }, 250);
      });
      card.addEventListener('mouseleave', () => {
        clearTimeout(timer);
        if (el) { el.classList.remove('on'); const dead = el; el = null; setTimeout(() => dead.remove(), 600); }
      });
    }
    card.addEventListener('click', () => openPlayer(v));
  });

  /* ---------- dialogs ---------- */
  const player = $('#player');
  const frame = $('[data-player-frame]');
  function openPlayer(v) {
    const src = embed(v.url, false);
    frame.innerHTML = src ? `<iframe src="${esc(src)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(v.title)}"></iframe>`
      : `<img src="${esc(v.fallback)}" alt="" style="width:100%;height:100%;object-fit:cover">`;
    $('[data-player-title]').textContent = v.title;
    $('[data-player-sub]').textContent = v.subtitle || 'Project';
    $('[data-player-desc]').textContent = v.projectSummary || v.description || '';
    player.showModal();
  }
  player.addEventListener('close', () => { frame.innerHTML = ''; });

  const contact = $('#contactModal');
  const openContact = e => { e?.preventDefault(); if (player.open) player.close(); contact.showModal(); setTimeout(() => contact.querySelector('input')?.focus(), 60); };
  $$('[data-open-contact]').forEach(a => a.addEventListener('click', openContact));
  if (new URLSearchParams(location.search).has('contact')) openContact();
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
  });

  /* ---------- contact links + form (FormSubmit) ---------- */
  const email = C.contactEmail || CFG.contactEmail || 'hello.shayer@gmail.com';
  const phone = String(C.whatsappNumber || CFG.whatsapp || '').replace(/\D/g, '');
  const linkedIn = C.socialLinks?.linkedin || '';
  $$('[data-ch="email"]').forEach(a => a.href = 'mailto:' + email);
  if (phone) $$('[data-ch="whatsapp"]').forEach(a => a.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent("Hi WeForm! I'd like to talk about a video project."));
  if (linkedIn) $$('[data-ch="linkedin"],[data-linkedin]').forEach(a => a.href = linkedIn);

  const form = $('#contactForm'), status = $('#formStatus'), btn = form.querySelector('[type=submit]');
  const show = (m, cls = '') => { status.textContent = m; status.className = 'form-status ' + cls; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = form.elements, name = f.name.value.trim(), reply = f.email.value.trim(), msg = f.message.value.trim();
    if (!name || !reply || !msg) { show('Please add your name, email and a few words about the project.', 'err'); (!name ? f.name : !reply ? f.email : f.message).focus(); return; }
    if (!f.email.checkValidity()) { show('Please enter a valid email address.', 'err'); f.email.focus(); return; }
    if (f._honey.value) { form.reset(); show('Thanks! Your message has been sent.', 'ok'); return; }
    btn.disabled = true; btn.textContent = 'Sending…'; show('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email: reply, message: msg, _subject: 'New project enquiry | WeForm', _replyto: reply, _template: 'table', _captcha: 'false', page: location.href })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === 'false') throw new Error('send failed');
      form.reset(); show(`Thanks, ${name.split(' ')[0]}! We'll reply to ${reply} soon.`, 'ok');
    } catch { show('Sorry, that didn\'t send. Please use WhatsApp or Email below—your details are still in the form.', 'err'); }
    finally { btn.disabled = false; btn.textContent = 'Send message'; }
  });

  /* ---------- services copy from config ---------- */
  $$('[data-service]').forEach(card => {
    const s = C.services?.[card.dataset.service]; if (!s) return;
    if (s.title) $('[data-service-title]', card).textContent = s.title;
    if (s.description) $('[data-service-desc]', card).textContent = s.description;
  });

  /* ---------- nav ---------- */
  const nav = $('[data-nav]'), toggle = $('.nav-toggle');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toggle.addEventListener('click', () => { const o = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', o); });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

  /* ---------- WhatsApp nudge after 5s ---------- */
  const nudge = $('[data-wa-nudge]');
  let dismissed = false; try { dismissed = sessionStorage.getItem('wf-wa') === '1'; } catch {}
  if (nudge && phone && !dismissed) {
    setTimeout(() => {
      if (contact.open || player.open) return;
      nudge.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => nudge.classList.add('show')));
    }, 5000);
    const hide = () => { nudge.classList.remove('show'); setTimeout(() => nudge.hidden = true, 600); try { sessionStorage.setItem('wf-wa', '1'); } catch {} };
    $('[data-wa-close]', nudge).addEventListener('click', hide);
    $('.wa-card', nudge).addEventListener('click', () => setTimeout(hide, 300));
  }

  /* ---------- scroll reveal ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px' });
  $$('.reveal, .step').forEach(el => rio.observe(el));
})();
