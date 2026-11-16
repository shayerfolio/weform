/* ===============================================================
   WeForm V6 — bottom dock, direct-contact channels, no backend.
   The top V4 header scrolls naturally; dock only appears afterwards.
   =============================================================== */
(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const dock = document.querySelector('[data-bottom-nav]');
  if (header && dock) {
    let pending = false;
    const updateDock = () => {
      pending = false;
      const pastHeader = window.scrollY > 12 && header.getBoundingClientRect().bottom < -4;
      dock.classList.toggle('is-visible', pastHeader);
      dock.setAttribute('aria-hidden', String(!pastHeader));
      dock.inert = !pastHeader;
    };
    const requestUpdate = () => {
      if (!pending) { pending = true; requestAnimationFrame(updateDock); }
    };
    updateDock();
    window.addEventListener('scroll', requestUpdate, {passive:true});
    window.addEventListener('resize', requestUpdate, {passive:true});
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(requestUpdate, {threshold:0});
      observer.observe(header);
    }
  }
  const form = document.querySelector('#contactForm');
  if (!form) return;
  const content = window.WEFORM_CONTENT || {};
  const email = content.contactEmail || 'hello.shayer@gmail.com';
  const phone = String(content.whatsappNumber || window.WEFORM_CONFIG?.whatsapp || '').replace(/\D/g,'');
  const linkedIn = content.socialLinks?.linkedin || '';
  const status = form.querySelector('#formStatus');
  const clean = value => String(value || '').trim().slice(0,3000);
  const draft = () => {
    const name=clean(form.elements.name?.value);
    const reply=clean(form.elements.email?.value);
    const notes=clean(form.elements.message?.value);
    return [
      'Hi WeForm,',
      '',
      name ? 'Name: ' + name : '',
      reply ? 'Email: ' + reply : '',
      notes ? 'About the project:\n' + notes : 'I would like to discuss a video project for my SaaS or AI company.',
      '',
      'Looking forward to talking with you.'
    ].filter((v,i,a)=>v || (i > 0 && a[i-1])).join('\n');
  };
  const show = message => {if(status)status.textContent=message;};
  // app.js includes a legacy email form handler. Prevent it from intercepting
  // Enter presses; the three link actions below are the only send mechanisms.
  form.addEventListener('submit',event => {
    event.preventDefault();event.stopImmediatePropagation();
    show('Choose WhatsApp, LinkedIn or Email below to start the conversation.');
  },true);
  for (const anchor of form.querySelectorAll('[data-contact-channel]')) {
    const channel=anchor.dataset.contactChannel;
    if(channel==='whatsapp')anchor.href=phone ? 'https://wa.me/'+phone : '#';
    if(channel==='linkedin')anchor.href=/^https:\/\//i.test(linkedIn)?linkedIn:'#';
    if(channel==='email')anchor.href='mailto:'+email;
    anchor.addEventListener('click',event => {
      const replyInput=form.elements.email;
      if(replyInput?.value && !replyInput.checkValidity()) {
        event.preventDefault();replyInput.focus();
        show('Please enter a valid email address, or clear the field to continue.');
        return;
      }
      const message=draft();
      if(channel==='email') {
        anchor.href='mailto:'+email+'?subject='+encodeURIComponent('Video Project Enquiry | WeForm')+'&body='+encodeURIComponent(message);
        show('Your email app will open a draft. Please review it and press Send.');
      } else if(channel==='whatsapp') {
        if(!phone) {event.preventDefault();show('WhatsApp number needs to be added in config.js first.');return;}
        anchor.href='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
        show('WhatsApp will open with your project message. Please press Send.');
      } else if(channel==='linkedin') {
        if(!/^https:\/\//i.test(linkedIn)) {event.preventDefault();show('LinkedIn URL needs to be added in config.js first.');return;}
        // LinkedIn does not support dependable public prefilled-DM links. The
        // visitor opens the owner's profile and pastes the copied project note.
        const clipboard=navigator.clipboard;
        if(clipboard?.writeText){
          clipboard.writeText(message).then(()=>show('Project summary copied. Open Message on LinkedIn and paste it into the conversation.')).catch(()=>show('LinkedIn will open; copy your project details into the message.'));
        } else show('LinkedIn will open; include your project details in the message.');
      }
    });
  }
})();
