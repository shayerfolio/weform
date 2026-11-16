/* WeForm V9 — selected-project previews on hover with graceful fallback.
 * Six project tiles keep their existing click-to-open video dialogs.
 * One transient preview at a time; no eager Vimeo iframes on page load.
 * If Vimeo/YouTube or autoplay is blocked, the local poster stays visible.
 */
(() => {
  'use strict';
  const cards=[...document.querySelectorAll('.weform-featured-grid .weform-gallery-video[data-project]')];
  if(!cards.length)return;
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const config=window.WEFORM_CONFIG||{};
  const catalog=new Map((config.portfolioVideos||[]).map(v=>[v.id,v]));
  const providers=config.externalVideos||{};
  const active=new Map();
  const vimeoOrigin='https://player.vimeo.com';
  const youtubeOrigin='https://www.youtube-nocookie.com';

  function embedUrl(item){
    const id=encodeURIComponent(item.videoId||'');
    if(!id)return '';
    if(item.provider==='vimeo')return `${vimeoOrigin}/video/${id}${item.privacyHash?'?h='+encodeURIComponent(item.privacyHash)+'&':'?'}background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1`;
    if(item.provider==='youtube')return `${youtubeOrigin}/embed/${id}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${id}&rel=0&enablejsapi=1`;
    return '';
  }
  function cleanup(button){
    const state=active.get(button);
    if(!state)return;
    clearTimeout(state.timer);
    if(state.player instanceof HTMLVideoElement){state.player.pause();state.player.removeAttribute('src');state.player.load();}
    state.player.remove();
    button.classList.remove('weform-hover-playing','weform-preview-loading');
    active.delete(button);
  }
  function cleanupAll(){[...active.keys()].forEach(cleanup);}
  function start(button){
    if(!fine || reduced || document.hidden)return;
    if(document.querySelector('#previewModal[open]'))return;
    const earlier=active.get(button);
    if(earlier){
      clearTimeout(earlier.timer);earlier.timer=null;
      if(earlier.player instanceof HTMLVideoElement){earlier.player.play().catch(()=>{});}
      return;
    }
    cleanupAll();
    const project=catalog.get(button.dataset.project)||{};
    const provider=providers[button.dataset.project];
    const stage=button.querySelector('.weform-case-poster');
    if(!stage)return;
    let player;
    if(project.previewMp4){
      player=document.createElement('video');
      player.className='weform-work-hover-media';
      player.muted=true;player.defaultMuted=true;player.loop=true;player.autoplay=true;
      player.playsInline=true;player.preload='metadata';player.controls=false;
      player.setAttribute('muted','');player.setAttribute('playsinline','');
      player.setAttribute('aria-hidden','true');player.tabIndex=-1;
      player.src=project.previewMp4;
      player.addEventListener('playing',()=>{
        if(active.get(button)?.player===player && button.matches(':hover')){
          button.classList.add('weform-hover-playing');button.classList.remove('weform-preview-loading');
        }
      });
      player.addEventListener('error',()=>button.classList.remove('weform-hover-playing'));
      stage.append(player);
      active.set(button,{player,timer:null});
      button.classList.add('weform-preview-loading');
      player.play().catch(()=>button.classList.remove('weform-preview-loading'));
    }else{
      const url=embedUrl(provider||{});
      if(!url)return;
      player=document.createElement('iframe');
      player.className='weform-work-hover-media';
      player.title=(project.title||'Portfolio')+' silent preview';
      player.allow='autoplay; fullscreen; picture-in-picture';
      player.setAttribute('aria-hidden','true');player.setAttribute('tabindex','-1');
      player.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
      player.setAttribute('loading','eager');
      player.addEventListener('load',()=>{
        if(active.get(button)?.player!==player)return;
        if(provider?.provider==='vimeo'){
          try {
            const win=player.contentWindow;
            win?.postMessage(JSON.stringify({method:'addEventListener',value:'playing'}),vimeoOrigin);
            win?.postMessage(JSON.stringify({method:'addEventListener',value:'play'}),vimeoOrigin);
            win?.postMessage(JSON.stringify({method:'play'}),vimeoOrigin);
            // Background players may already be playing before event listeners attach.
            win?.postMessage(JSON.stringify({method:'getPaused'}),vimeoOrigin);
          } catch (_) {/* Cross-origin playback is optional; poster stays visible. */}
        }
      });
      stage.append(player);
      active.set(button,{player,timer:null});
      button.classList.add('weform-preview-loading');
      player.src=url;
    }
  }
  function stop(button){
    button.classList.remove('weform-hover-playing');
    const state=active.get(button);
    if(!state)return;
    clearTimeout(state.timer);
    state.timer=setTimeout(()=>cleanup(button),180);
  }
  window.addEventListener('message',event=>{
    if(![vimeoOrigin,youtubeOrigin,'https://www.youtube.com'].includes(event.origin))return;
    let packet=event.data;
    if(typeof packet==='string')try{packet=JSON.parse(packet);}catch(_){return;}
    if(!packet || typeof packet!=='object')return;
    for(const [button,state] of active){
      if(!(state.player instanceof HTMLIFrameElement) || state.player.contentWindow!==event.source)continue;
      const playing = (event.origin===vimeoOrigin && (packet.event==='playing' || packet.event==='play' || (packet.method==='getPaused' && packet.value===false))) ||
        (event.origin!==vimeoOrigin && packet.event==='onStateChange' && Number(packet.info)===1);
      if(playing && button.matches(':hover')){
        button.classList.add('weform-hover-playing');
        button.classList.remove('weform-preview-loading');
      }
      break;
    }
  });
  cards.forEach(button=>{
    button.addEventListener('pointerenter',event=>{
      if(event.pointerType && !['mouse','pen'].includes(event.pointerType))return;
      start(button);
    });
    button.addEventListener('pointerleave',()=>stop(button));
    button.addEventListener('click',cleanupAll);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cleanupAll();});
  window.addEventListener('pagehide',cleanupAll);
  window.__weformWorkPreviewDiagnostics=()=>({
    cards:cards.length,activePreviewCount:active.size,
    nativePreviews:[...active.values()].filter(s=>s.player instanceof HTMLVideoElement).length,
    iframePreviews:[...active.values()].filter(s=>s.player instanceof HTMLIFrameElement).length,
    playingCards:document.querySelectorAll('.weform-gallery-video.weform-hover-playing').length
  });
})();
