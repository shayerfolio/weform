/* WeForm V9 — original two-row 3D marquee, now with real muted local MP4s.
 * The marquee never pauses for hover. Media decoders are activated only for
 * visible cards; reduced-motion users get still JPEG posters.
 * No video is clickable here; full projects live in Selected Work. */
(() => {
  'use strict';
  const gallery=document.querySelector('[data-weform-hero][data-ambient-only="true"]');
  if(!gallery)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const rows=[...gallery.querySelectorAll('.marquee-track')].map((track,index)=>({
    track,group:track.querySelector('.marquee-group'),width:0,
    offset:index?130:0,speed:index?21:27,frames:0
  }));
  const recalc=()=>rows.forEach(row=>{
    row.width=row.group?.getBoundingClientRect().width||0;
    if(row.width)row.offset%=row.width;
  });
  recalc();
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(recalc);
    rows.forEach(row=>{if(row.group)observer.observe(row.group);});
  }else window.addEventListener('resize',recalc,{passive:true});

  const videos=[...gallery.querySelectorAll('video.weform-loop-video')];
  const visible=new WeakSet();
  let galleryVisible=false;
  const allowPlayback=()=>!document.hidden && !reduced.matches && galleryVisible;
  function playIfVisible(video){
    if(!allowPlayback() || !visible.has(video)){
      video.pause();return;
    }
    if(!video.getAttribute('src') && video.dataset.videoSrc){
      video.src=video.dataset.videoSrc;
      video.load();
    }
    video.muted=true;
    if(video.paused) video.play().catch(()=>{
      // Keep the local JPEG poster visible if autoplay is disallowed.
      video.closest('.weform-loop-card')?.classList.remove('weform-video-ready');
    });
  }
  function syncPlayback(){videos.forEach(playIfVisible);}
  videos.forEach(video=>{
    const card=video.closest('.weform-loop-card');
    video.addEventListener('playing',()=>card?.classList.add('weform-video-ready'));
    video.addEventListener('error',()=>card?.classList.remove('weform-video-ready'));
    video.addEventListener('stalled',()=>{
      if(video.readyState<2)card?.classList.remove('weform-video-ready');
    });
    video.addEventListener('canplay',()=>{if(allowPlayback() && visible.has(video))playIfVisible(video);});
  });
  if('IntersectionObserver' in window){
    const cards=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        const video=target.querySelector('video.weform-loop-video');
        if(!video)return;
        if(isIntersecting)visible.add(video);
        else visible.delete(video);
        playIfVisible(video);
      });
    },{rootMargin:'100px 200px 100px 200px',threshold:0.005});
    gallery.querySelectorAll('.weform-loop-card').forEach(card=>cards.observe(card));
  }else videos.forEach(video=>visible.add(video));

  const cursor={x:0,y:0,targetX:0,targetY:0};
  if(fine){
    gallery.addEventListener('pointermove',event=>{
      if(event.pointerType && !['mouse','pen'].includes(event.pointerType))return;
      const rect=gallery.getBoundingClientRect();
      cursor.targetX=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
      cursor.targetY=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
    },{passive:true});
    gallery.addEventListener('pointerleave',()=>{cursor.targetX=0;cursor.targetY=0;});
  }
  let last=0,raf=0;
  const canAnimate=()=>allowPlayback();
  function draw(time){
    raf=0;
    if(!canAnimate())return;
    const dt=last?Math.min((time-last)/1000,.060):0;
    last=time;
    const smoothing=1-Math.exp(-4*dt);
    cursor.x+=(cursor.targetX-cursor.x)*smoothing;
    cursor.y+=(cursor.targetY-cursor.y)*smoothing;
    gallery.style.setProperty('--pointer-x',(cursor.x*8).toFixed(2)+'px');
    gallery.style.setProperty('--pointer-y',(cursor.y*6).toFixed(2)+'px');
    gallery.style.setProperty('--pointer-rotate-y',(cursor.x*.75).toFixed(2)+'deg');
    // Hover only affects a card's depth. It NEVER reduces marquee speed.
    rows.forEach(row=>{
      if(row.width>0){
        row.offset=(row.offset+row.speed*dt)%row.width;
        row.track.style.transform=`translate3d(${-row.offset.toFixed(3)}px,0,0)`;
        row.frames++;
      }
    });
    raf=requestAnimationFrame(draw);
  }
  function updateActivity(){
    if(canAnimate()){
      if(!raf){last=0;raf=requestAnimationFrame(draw);}
    }else{
      if(raf){cancelAnimationFrame(raf);raf=0;}
      if(reduced.matches){rows.forEach(row=>row.track.style.transform='none');}
    }
    syncPlayback();
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      galleryVisible=entries.some(entry=>entry.target===gallery && entry.isIntersecting);
      updateActivity();
    },{rootMargin:'80px 0px 80px 0px',threshold:0}).observe(gallery);
  }else{galleryVisible=true;updateActivity();}
  document.addEventListener('visibilitychange',updateActivity);
  // A later genuine gesture can recover muted autoplay rejected on first load.
  document.addEventListener('pointerdown',syncPlayback,{passive:true});
  reduced.addEventListener?.('change',updateActivity);
  window.addEventListener('pagehide',()=>videos.forEach(video=>video.pause()));
  window.__weformHeroDiagnostics=()=>({
    videoCards:gallery.querySelectorAll('.weform-loop-card').length,
    nativeVideos:videos.length,
    playable:videos.filter(v=>!v.paused).length,
    sourcesAttached:videos.filter(v=>!!v.currentSrc).length,
    clickableCards:gallery.querySelectorAll('button,a,[data-project]').length,
    rows:rows.map(row=>({width:Math.round(row.width),offset:Math.round(row.offset),speed:row.speed,frames:row.frames})),
    reducedMotion:reduced.matches,galleryVisible
  });
})();
