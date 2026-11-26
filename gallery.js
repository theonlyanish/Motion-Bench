/**
 * Gallery Effects — Interactive Image Playground
 */

(function () {
  'use strict';

  // ─── New Modern Gallery Effects ──────────────────────────────────────

  // N2. Shared-Element Image Lightbox (FLIP)
  const slb = document.getElementById('sharedLightbox');
  if (slb) {
    const stage = slb.querySelector('.slb-stage');
    const fullImg = slb.querySelector('.slb-full');
    const captionEl = slb.querySelector('.slb-caption');
    const closeBtn = slb.querySelector('.slb-close');
    let activeThumb = null;

    function openLightbox(thumb) {
      activeThumb = thumb;
      const srcImg = thumb.querySelector('img');
      const first = srcImg.getBoundingClientRect();
      fullImg.src = srcImg.src;
      fullImg.alt = srcImg.alt;
      captionEl.textContent = thumb.dataset.caption || '';

      stage.classList.add('is-open');
      stage.setAttribute('aria-hidden', 'false');

      const last = fullImg.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;

      fullImg.style.transition = 'none';
      fullImg.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      fullImg.getBoundingClientRect();

      fullImg.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
      fullImg.style.transform = 'translate(0, 0) scale(1, 1)';
    }

    function closeLightbox() {
      if (!activeThumb) return;
      const first = activeThumb.querySelector('img').getBoundingClientRect();
      const last = fullImg.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;

      fullImg.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
      fullImg.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      stage.classList.remove('is-open');
      stage.setAttribute('aria-hidden', 'true');
      activeThumb = null;
    }

    slb.querySelectorAll('.slb-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => openLightbox(thumb));
    });
    closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
    stage.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeThumb) closeLightbox();
    });
  }

  // N3. Floating Image on Text Hover
  const hil = document.getElementById('hoverImgList');
  if (hil) {
    const preview = hil.querySelector('.hil-preview');
    const previewImg = preview.querySelector('img');
    let tx = 0, ty = 0, cx = 0, cy = 0, vx = 0;
    let active = false;

    hil.querySelectorAll('.hil-row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        if (row.dataset.img) previewImg.src = row.dataset.img;
        hil.classList.add('is-hovering');
        active = true;
      });
    });

    hil.addEventListener('mousemove', (e) => {
      const rect = hil.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
    });

    hil.addEventListener('mouseleave', () => {
      hil.classList.remove('is-hovering');
      active = false;
    });

    function tickHil() {
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.16;
      cy += dy * 0.16;
      vx = vx * 0.8 + dx * 0.2;
      const tilt = Math.max(-14, Math.min(14, vx * 0.45));
      const scale = active ? 1 : 0.86;
      preview.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`;
      requestAnimationFrame(tickHil);
    }
    requestAnimationFrame(tickHil);
  }

  // N4. Inertia Drag Gallery Strip
  const strip = document.getElementById('inertiaStrip');
  if (strip) {
    const track = strip.querySelector('.is-track');
    const cards = strip.querySelectorAll('.is-card');
    let isDown = false;
    let startX = 0;
    let x = 0;
    let targetX = 0;
    let vel = 0;

    function maxScroll() {
      return Math.max(0, track.scrollWidth - strip.clientWidth);
    }

    strip.addEventListener('pointerdown', (e) => {
      isDown = true;
      startX = e.clientX - targetX;
      strip.classList.add('is-dragging');
      strip.setPointerCapture(e.pointerId);
    });

    strip.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const next = e.clientX - startX;
      const min = -maxScroll();
      targetX = Math.max(min - 40, Math.min(40, next));
    });

    function endDrag() {
      if (!isDown) return;
      isDown = false;
      strip.classList.remove('is-dragging');
      targetX = Math.max(-maxScroll(), Math.min(0, targetX));
    }
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);

    function tickStrip() {
      const prev = x;
      x += (targetX - x) * 0.12;
      vel = x - prev;
      const skew = Math.max(-12, Math.min(12, vel * 0.42));
      track.style.transform = `translate3d(${x}px, 0, 0)`;
      cards.forEach((c) => { c.style.transform = `skewX(${skew}deg)`; });
      requestAnimationFrame(tickStrip);
    }
    requestAnimationFrame(tickStrip);
  }

  // N5. Stacked Photo Card Deck
  const photoStack = document.getElementById('photoStack');
  if (photoStack) {
    const deck = photoStack.querySelector('.ps-deck');
    const counter = photoStack.querySelector('.ps-counter');
    let order = Array.from(deck.querySelectorAll('.ps-card'));
    const total = order.length;
    let step = 0;

    function layoutDeck() {
      order.forEach((card, i) => {
        const rot = i === 0 ? 0 : (i % 2 === 1 ? -4 : 4) * i;
        const y = i * 6;
        const scale = 1 - i * 0.055;
        card.style.zIndex = String(total - i);
        card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale}) rotate(${rot}deg)`;
        card.style.opacity = i > 3 ? '0' : String(1 - i * 0.12);
      });
      counter.textContent = `${(step % total) + 1} / ${total} · Click or drag`;
    }

    function cycleCard(dir) {
      const top = order[0];
      top.style.transform = `translate3d(${dir * 260}px, -24px, 0) rotate(${dir * 18}deg)`;
      top.style.opacity = '0';
      step++;
      setTimeout(() => {
        order.push(order.shift());
        layoutDeck();
      }, 220);
    }

    let dragging = false, startX = 0, dx = 0;
    deck.addEventListener('pointerdown', (e) => {
      const top = order[0];
      dragging = true;
      startX = e.clientX;
      dx = 0;
      top.classList.add('is-dragging');
      deck.setPointerCapture(e.pointerId);
    });
    deck.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      order[0].style.transform = `translate3d(${dx}px, ${Math.abs(dx) * -0.08}px, 0) rotate(${dx * 0.08}deg)`;
    });
    function releaseCard() {
      if (!dragging) return;
      dragging = false;
      const top = order[0];
      top.classList.remove('is-dragging');
      if (Math.abs(dx) < 8) {
        cycleCard(1);
      } else if (Math.abs(dx) > 55) {
        cycleCard(dx > 0 ? 1 : -1);
      } else {
        layoutDeck();
      }
    }
    deck.addEventListener('pointerup', releaseCard);
    deck.addEventListener('pointercancel', releaseCard);
    layoutDeck();
  }

  // N6. Specular Glare 3D Card
  const specWrap = document.getElementById('specularCard');
  if (specWrap) {
    const card = specWrap.querySelector('.specular-card');
    let rx = 0, ry = 0, trx = 0, try_ = 0;

    specWrap.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      trx = (0.5 - py) * 18;
      try_ = (px - 0.5) * 18;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
    });

    specWrap.addEventListener('mouseleave', () => {
      trx = 0;
      try_ = 0;
    });

    function tickSpec() {
      rx += (trx - rx) * 0.14;
      ry += (try_ - ry) * 0.14;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      requestAnimationFrame(tickSpec);
    }
    requestAnimationFrame(tickSpec);
  }

  // N7. Image Zoom Magnifier Loupe
  const magWrap = document.getElementById('imageMagnifier');
  if (magWrap) {
    const img = magWrap.querySelector('img');
    const loupe = magWrap.querySelector('.magnifier-loupe');
    const ZOOM = 2.5;

    magWrap.addEventListener('mouseenter', () => {
      loupe.style.backgroundImage = `url("${img.src}")`;
      magWrap.classList.add('is-active');
    });

    magWrap.addEventListener('mousemove', (e) => {
      const rect = magWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const lw = loupe.offsetWidth / 2;
      const lh = loupe.offsetHeight / 2;
      loupe.style.left = `${x}px`;
      loupe.style.top = `${y}px`;
      loupe.style.backgroundSize = `${rect.width * ZOOM}px ${rect.height * ZOOM}px`;
      loupe.style.backgroundPosition = `${-(x * ZOOM - lw)}px ${-(y * ZOOM - lh)}px`;
    });

    magWrap.addEventListener('mouseleave', () => {
      magWrap.classList.remove('is-active');
    });
  }

  // N10. macOS Liquid Glass Card
  const lgWrap = document.getElementById('liquidGlass');
  if (lgWrap) {
    const lens = lgWrap.querySelector('.lg-lens');
    let tx = 0.5, ty = 0.5, cx = 0.5, cy = 0.5;

    lgWrap.addEventListener('mousemove', (e) => {
      const rect = lgWrap.getBoundingClientRect();
      tx = Math.max(0.24, Math.min(0.76, (e.clientX - rect.left) / rect.width));
      ty = Math.max(0.24, Math.min(0.76, (e.clientY - rect.top) / rect.height));
      lens.style.setProperty('--gx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      lens.style.setProperty('--gy', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });

    lgWrap.addEventListener('mouseleave', () => {
      tx = 0.5;
      ty = 0.5;
      lens.style.setProperty('--gx', '32%');
      lens.style.setProperty('--gy', '22%');
    });

    function tickGlass() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      lens.style.left = `${cx * 100}%`;
      lens.style.top = `${cy * 100}%`;
      requestAnimationFrame(tickGlass);
    }
    requestAnimationFrame(tickGlass);
  }

  // 1. 3D Tilt Card
  const tiltCard = document.querySelector('.tilt-card');
  const tiltInner = tiltCard && tiltCard.querySelector('.tilt-inner');

  if (tiltCard && tiltInner) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width - 0.5) * 2;
      const yPct = (y / rect.height - 0.5) * 2;
      const rotX = -yPct * 15;
      const rotY = xPct * 15;
      tiltInner.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.05)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltInner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  // 2. Parallax Scroll (RAF Loop)
  const parallaxContainer = document.querySelector('.parallax-container');
  const parallaxImg = document.querySelector('.parallax-img');

  if (parallaxContainer && parallaxImg) {
    function tickParallax() {
      const rect = parallaxContainer.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      if (rect.top < viewHeight && rect.bottom > 0) {
        const progress = (viewHeight - rect.top) / (viewHeight + rect.height);
        const y = (progress - 0.5) * 80;
        parallaxImg.style.transform = `translateY(${y}px)`;
      }
      requestAnimationFrame(tickParallax);
    }
    requestAnimationFrame(tickParallax);
  }

  // 3. Magnetic Cursor
  const magneticWrap = document.querySelector('.magnetic-wrap');
  const magneticCursor = document.querySelector('.magnetic-cursor');

  if (magneticWrap && magneticCursor) {
    magneticWrap.addEventListener('mousemove', (e) => {
      const rect = magneticWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      magneticCursor.style.left = `${x}px`;
      magneticCursor.style.top = `${y}px`;
      magneticCursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    magneticWrap.addEventListener('mouseleave', () => {
      magneticCursor.style.transform = 'translate(-50%, -50%) scale(0)';
    });
  }

  // 4. Glitch Image
  const glitchImg = document.querySelector('.glitch-img');
  const layers = glitchImg ? glitchImg.querySelectorAll('.glitch-layer') : [];

  if (glitchImg && layers.length) {
    glitchImg.addEventListener('mousemove', (e) => {
      const rect = glitchImg.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      layers.forEach((layer, i) => {
        const factor = (i + 1) * 5;
        const moveX = (x - 0.5) * factor;
        const moveY = (y - 0.5) * factor;
        layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    });

    glitchImg.addEventListener('mouseleave', () => {
      layers.forEach((layer) => {
        layer.style.transform = 'translate(0, 0)';
      });
    });
  }

  // 5. Slice Reveal
  const sliceReveal = document.querySelector('.slice-reveal');
  const slices = sliceReveal ? sliceReveal.querySelectorAll('.slice') : [];

  if (sliceReveal && slices.length) {
    sliceReveal.addEventListener('mouseenter', () => {
      slices.forEach((slice, i) => {
        slice.style.transform = 'scaleY(0)';
        slice.style.transitionDelay = `${i * 0.1}s`;
      });
    });

    sliceReveal.addEventListener('mouseleave', () => {
      slices.forEach((slice, i) => {
        slice.style.transform = 'scaleY(1)';
        slice.style.transitionDelay = `${i * 0.05}s`;
      });
    });
  }

  // 6. Ink Spread
  const inkSpread = document.querySelector('.ink-spread');
  const inkMask = document.querySelector('.ink-mask');

  if (inkSpread && inkMask) {
    inkSpread.addEventListener('mouseenter', () => {
      inkMask.style.transform = 'scaleY(0)';
    });
    inkSpread.addEventListener('mouseleave', () => {
      inkMask.style.transform = 'scaleY(1)';
    });
  }

  // 7. Perspective Rotate
  const perspectiveRotate = document.querySelector('.perspective-rotate');
  const perspectiveImg = perspectiveRotate && perspectiveRotate.querySelector('img');

  if (perspectiveRotate && perspectiveImg) {
    perspectiveRotate.addEventListener('mousemove', (e) => {
      const rect = perspectiveRotate.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width - 0.5) * 2;
      const yPct = (y / rect.height - 0.5) * 2;
      const rotX = -yPct * 15;
      const rotY = xPct * 15;
      perspectiveImg.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(0.95)`;
    });

    perspectiveRotate.addEventListener('mouseleave', () => {
      perspectiveImg.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  // 11. Pan on Hover
  const panHover = document.querySelector('.pan-hover');
  const panImg = document.querySelector('.pan-img');

  if (panHover && panImg) {
    panHover.addEventListener('mousemove', (e) => {
      const rect = panHover.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width) * 100;
      const yPct = (y / rect.height) * 100;
      panImg.style.transformOrigin = `${xPct}% ${yPct}%`;
      panImg.style.transform = 'scale(1.2)';
    });

    panHover.addEventListener('mouseleave', () => {
      panImg.style.transform = 'scale(1)';
    });
  }

  // 12. Directional Overlay
  const dirOverlay = document.querySelector('.dir-overlay');
  const dirContent = document.querySelector('.dir-content');

  if (dirOverlay && dirContent) {
    dirOverlay.addEventListener('mouseenter', (e) => {
      const rect = dirOverlay.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      // Determine direction: 0=top, 1=right, 2=bottom, 3=left (roughly)
      const direction = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
      
      const from = [
        'translateY(-100%)', // top
        'translateX(100%)',  // right
        'translateY(100%)',  // bottom
        'translateX(-100%)'  // left
      ][direction];

      dirContent.style.transition = 'none';
      dirContent.style.transform = from;
      
      requestAnimationFrame(() => {
        dirContent.style.transition = 'transform 0.4s ease';
        dirContent.style.transform = 'translate(0, 0)';
      });
    });

    dirOverlay.addEventListener('mouseleave', (e) => {
      const rect = dirOverlay.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const direction = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;

      const to = [
        'translateY(-100%)', // top
        'translateX(100%)',  // right
        'translateY(100%)',  // bottom
        'translateX(-100%)'  // left
      ][direction];

      dirContent.style.transform = to;
    });
  }

  // 13. Video Hover
  const videoHover = document.querySelector('.video-hover');
  const videoContainer = document.querySelector('.video-container');
  if (videoHover && videoContainer) {
    const src = videoHover.dataset.video;
    let video = null;

    videoHover.addEventListener('mouseenter', () => {
      if (!video) {
        video = document.createElement('video');
        video.src = src;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        videoContainer.appendChild(video);
      }
      video.play().catch(() => {});
    });

    videoHover.addEventListener('mouseleave', () => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }

  // 30. Ripple Effect (JS Animation)
  const rippleEffect = document.querySelector('.ripple-effect');
  const rippleFilter = document.querySelector('#ripple-filter feDisplacementMap');
  
  if (rippleEffect && rippleFilter) {
    let rippleScale = 0;
    let targetScale = 0;
    
    rippleEffect.addEventListener('mouseenter', () => { targetScale = 30; });
    rippleEffect.addEventListener('mouseleave', () => { targetScale = 0; });
    
    function tickRipple() {
      rippleScale += (targetScale - rippleScale) * 0.1;
      rippleFilter.setAttribute('scale', rippleScale);
      requestAnimationFrame(tickRipple);
    }
    requestAnimationFrame(tickRipple);
  }

  // 33. Before / After Comparison Slider
  const compareSlider = document.getElementById('compareSlider');
  if (compareSlider) {
    let dragging = false;

    function setSplit(clientX) {
      const rect = compareSlider.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      compareSlider.style.setProperty('--split', pct + '%');
    }

    // Stop the browser's native image drag from hijacking the gesture
    compareSlider.querySelectorAll('img').forEach((img) => {
      img.draggable = false;
    });
    compareSlider.addEventListener('dragstart', (e) => e.preventDefault());

    compareSlider.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      compareSlider.setPointerCapture(e.pointerId);
      setSplit(e.clientX);
    });
    compareSlider.addEventListener('pointermove', (e) => {
      if (dragging) setSplit(e.clientX);
    });
    compareSlider.addEventListener('pointerup', () => { dragging = false; });
    compareSlider.addEventListener('pointercancel', () => { dragging = false; });
  }

})();
