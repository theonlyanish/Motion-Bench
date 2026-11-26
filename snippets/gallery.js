/**
 * Standalone code snippets for the Gallery Effects page (gallery.html).
 * Each entry is keyed by the section's data-fx attribute and holds
 * self-contained, copy-paste-ready html / css / js strings.
 * Rendered by code-panel.js.
 */
window.EFFECT_SNIPPETS = {

  // ── N1. Expandable Image Accordion (pure CSS) ─────────
  imageAccordion: {
    html: `<div class="img-accordion">
  <div class="acc-panel">
    <img src="https://picsum.photos/id/1018/800/600" alt="Mountain ridge">
    <span class="acc-label">01 / Alps</span>
  </div>
  <div class="acc-panel">
    <img src="https://picsum.photos/id/1015/800/600" alt="Fjord river">
    <span class="acc-label">02 / Fjord</span>
  </div>
  <div class="acc-panel">
    <img src="https://picsum.photos/id/1016/800/600" alt="Red canyon">
    <span class="acc-label">03 / Canyon</span>
  </div>
  <div class="acc-panel">
    <img src="https://picsum.photos/id/1039/800/600" alt="Forest mist">
    <span class="acc-label">04 / Mist</span>
  </div>
</div>`,
    css: `.img-accordion {
  width: 480px;
  aspect-ratio: 4 / 3;
  display: flex;
  gap: 5px;
  padding: 6px;
  background: #09090c;
  border-radius: 12px;
}

.acc-panel {
  position: relative;
  flex: 1;
  overflow: hidden;
  border-radius: 8px;
  cursor: pointer;
  transition: flex 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.acc-panel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.65) saturate(0.85);
  transition: filter 0.5s ease, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.acc-panel:hover { flex: 4.5; }
.acc-panel:hover img { filter: brightness(1) saturate(1.05); transform: scale(1.04); }

.acc-label {
  position: absolute;
  left: 10px; bottom: 10px;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(10, 10, 14, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 0.72rem;
  color: #f3f3f5;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.acc-panel:hover .acc-label { opacity: 1; transform: translateY(0); }`
  },

  // ── N2. Shared-Element Image Lightbox (FLIP) ──────────
  sharedLightbox: {
    html: `<div class="shared-lightbox" id="sharedLightbox">
  <div class="slb-grid">
    <button type="button" class="slb-thumb" data-caption="Pacific Cliffs">
      <img src="https://picsum.photos/id/1043/800/600" alt="Pacific cliffs">
    </button>
    <button type="button" class="slb-thumb" data-caption="Alpine Dusk">
      <img src="https://picsum.photos/id/1036/800/600" alt="Alpine dusk">
    </button>
    <button type="button" class="slb-thumb" data-caption="Coastal Fog">
      <img src="https://picsum.photos/id/1041/800/600" alt="Coastal fog">
    </button>
    <button type="button" class="slb-thumb" data-caption="Desert Light">
      <img src="https://picsum.photos/id/1044/800/600" alt="Desert light">
    </button>
  </div>
  <div class="slb-stage" aria-hidden="true">
    <img class="slb-full" src="" alt="">
    <span class="slb-caption"></span>
    <button type="button" class="slb-close" aria-label="Close">&times;</button>
  </div>
</div>`,
    css: `.shared-lightbox {
  position: relative;
  width: 440px;
  aspect-ratio: 4 / 3;
  background: #0b0b0e;
  padding: 8px;
  border-radius: 12px;
  overflow: hidden;
}

.slb-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 6px;
  width: 100%; height: 100%;
}

.slb-thumb {
  padding: 0; border: 0;
  border-radius: 7px;
  overflow: hidden;
  background: #141418;
  cursor: zoom-in;
}

.slb-thumb img {
  width: 100%; height: 100%;
  object-fit: cover; display: block;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.slb-thumb:hover img { transform: scale(1.06); }

.slb-stage {
  position: absolute; inset: 0;
  background: rgba(8, 8, 11, 0.88);
  backdrop-filter: blur(10px);
  display: flex; align-items: center; justify-content: center;
  padding: 12px;
  opacity: 0; pointer-events: none;
  transition: opacity 0.28s ease;
}
.slb-stage.is-open { opacity: 1; pointer-events: auto; }

.slb-full {
  width: 100%; height: 100%;
  object-fit: cover; border-radius: 8px;
  transform-origin: top left;
}

.slb-caption {
  position: absolute; left: 20px; bottom: 18px;
  padding: 4px 10px; border-radius: 999px;
  background: rgba(10, 10, 14, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 0.72rem; color: #f3f3f5;
}

.slb-close {
  position: absolute; top: 18px; right: 18px;
  width: 28px; height: 28px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(12, 12, 16, 0.75); color: #fff;
  font-size: 1rem; cursor: pointer;
}`,
    js: `var slb = document.getElementById('sharedLightbox');
var stage = slb.querySelector('.slb-stage');
var fullImg = slb.querySelector('.slb-full');
var captionEl = slb.querySelector('.slb-caption');
var closeBtn = slb.querySelector('.slb-close');
var activeThumb = null;

function openLightbox(thumb) {
  activeThumb = thumb;
  var srcImg = thumb.querySelector('img');
  var first = srcImg.getBoundingClientRect();
  fullImg.src = srcImg.src;
  fullImg.alt = srcImg.alt;
  captionEl.textContent = thumb.dataset.caption || '';

  stage.classList.add('is-open');
  stage.setAttribute('aria-hidden', 'false');

  var last = fullImg.getBoundingClientRect();
  fullImg.style.transition = 'none';
  fullImg.style.transform = 'translate(' + (first.left - last.left) + 'px,' + (first.top - last.top) + 'px) scale(' + (first.width / last.width) + ',' + (first.height / last.height) + ')';
  fullImg.getBoundingClientRect();

  fullImg.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
  fullImg.style.transform = 'translate(0, 0) scale(1, 1)';
}

function closeLightbox() {
  if (!activeThumb) return;
  var first = activeThumb.querySelector('img').getBoundingClientRect();
  var last = fullImg.getBoundingClientRect();
  fullImg.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
  fullImg.style.transform = 'translate(' + (first.left - last.left) + 'px,' + (first.top - last.top) + 'px) scale(' + (first.width / last.width) + ',' + (first.height / last.height) + ')';
  stage.classList.remove('is-open');
  stage.setAttribute('aria-hidden', 'true');
  activeThumb = null;
}

slb.querySelectorAll('.slb-thumb').forEach(function (thumb) {
  thumb.addEventListener('click', function () { openLightbox(thumb); });
});
closeBtn.addEventListener('click', function (e) { e.stopPropagation(); closeLightbox(); });
stage.addEventListener('click', closeLightbox);`
  },

  // ── N3. Floating Image on Text Hover ──────────────────
  hoverImageList: {
    html: `<div class="hover-img-list" id="hoverImgList">
  <ul class="hil-rows">
    <li class="hil-row" data-img="https://picsum.photos/id/1011/600/450">
      <span class="hil-num">01</span><span class="hil-title">Solitude</span><span class="hil-meta">2026</span>
    </li>
    <li class="hil-row" data-img="https://picsum.photos/id/1022/600/450">
      <span class="hil-num">02</span><span class="hil-title">Monolith</span><span class="hil-meta">2026</span>
    </li>
    <li class="hil-row" data-img="https://picsum.photos/id/1035/600/450">
      <span class="hil-num">03</span><span class="hil-title">Drift</span><span class="hil-meta">2025</span>
    </li>
    <li class="hil-row" data-img="https://picsum.photos/id/1040/600/450">
      <span class="hil-num">04</span><span class="hil-title">Ember</span><span class="hil-meta">2025</span>
    </li>
  </ul>
  <div class="hil-preview"><img src="https://picsum.photos/id/1011/600/450" alt=""></div>
</div>`,
    css: `.hover-img-list {
  position: relative;
  width: 440px;
  aspect-ratio: 4 / 3;
  background: #0e0e12;
  border-radius: 12px;
  padding: 0.75rem 1.25rem;
  display: flex; align-items: center;
  overflow: hidden;
}

.hil-rows { list-style: none; margin: 0; padding: 0; width: 100%; z-index: 2; }

.hil-row {
  display: grid;
  grid-template-columns: 28px 1fr auto;
  align-items: center;
  padding: 0.7rem 0.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  transition: padding-left 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.hil-row:last-child { border-bottom: 0; }
.hil-row:hover { padding-left: 0.55rem; }
.hil-num { font-size: 0.7rem; color: #7c7c86; }
.hil-title { font-size: 1rem; font-weight: 500; color: #b5b5bd; transition: color 0.25s; }
.hil-row:hover .hil-title { color: #fff; }
.hil-meta { font-size: 0.7rem; color: #55555f; }

.hil-preview {
  position: absolute; top: 0; left: 0;
  width: 140px; aspect-ratio: 4 / 3;
  border-radius: 8px; overflow: hidden;
  pointer-events: none; z-index: 3;
  opacity: 0;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: opacity 0.22s ease;
}
.hover-img-list.is-hovering .hil-preview { opacity: 1; }
.hil-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }`,
    js: `var hil = document.getElementById('hoverImgList');
var preview = hil.querySelector('.hil-preview');
var previewImg = preview.querySelector('img');
var tx = 0, ty = 0, cx = 0, cy = 0, vx = 0, active = false;

hil.querySelectorAll('.hil-row').forEach(function (row) {
  row.addEventListener('mouseenter', function () {
    previewImg.src = row.dataset.img;
    hil.classList.add('is-hovering');
    active = true;
  });
});

hil.addEventListener('mousemove', function (e) {
  var rect = hil.getBoundingClientRect();
  tx = e.clientX - rect.left;
  ty = e.clientY - rect.top;
});

hil.addEventListener('mouseleave', function () {
  hil.classList.remove('is-hovering');
  active = false;
});

(function tick() {
  var dx = tx - cx, dy = ty - cy;
  cx += dx * 0.16; cy += dy * 0.16;
  vx = vx * 0.8 + dx * 0.2;
  var tilt = Math.max(-14, Math.min(14, vx * 0.45));
  preview.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%) rotate(' + tilt + 'deg) scale(' + (active ? 1 : 0.86) + ')';
  requestAnimationFrame(tick);
})();`
  },

  // ── N4. Inertia Drag Gallery Strip ────────────────────
  inertiaDragStrip: {
    html: `<div class="inertia-strip" id="inertiaStrip">
  <div class="is-track">
    <figure class="is-card"><img src="https://picsum.photos/id/1050/500/600" alt="Coastline"></figure>
    <figure class="is-card"><img src="https://picsum.photos/id/1051/500/600" alt="Lake reflection"></figure>
    <figure class="is-card"><img src="https://picsum.photos/id/1055/500/600" alt="Waves"></figure>
    <figure class="is-card"><img src="https://picsum.photos/id/1056/500/600" alt="Cloudscape"></figure>
    <figure class="is-card"><img src="https://picsum.photos/id/1067/500/600" alt="City lights"></figure>
    <figure class="is-card"><img src="https://picsum.photos/id/1076/500/600" alt="Architecture"></figure>
  </div>
</div>`,
    css: `.inertia-strip {
  width: 460px;
  aspect-ratio: 4 / 3;
  background: #0a0a0d;
  border-radius: 12px;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  display: flex; align-items: center;
}
.inertia-strip.is-dragging { cursor: grabbing; }

.is-track { display: flex; gap: 10px; padding: 14px; will-change: transform; }

.is-card {
  margin: 0;
  flex: 0 0 140px; height: 210px;
  border-radius: 8px; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.is-card img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }`,
    js: `var strip = document.getElementById('inertiaStrip');
var track = strip.querySelector('.is-track');
var cards = strip.querySelectorAll('.is-card');
var isDown = false, startX = 0, x = 0, targetX = 0;

function maxScroll() { return Math.max(0, track.scrollWidth - strip.clientWidth); }

strip.addEventListener('pointerdown', function (e) {
  isDown = true;
  startX = e.clientX - targetX;
  strip.classList.add('is-dragging');
  strip.setPointerCapture(e.pointerId);
});

strip.addEventListener('pointermove', function (e) {
  if (!isDown) return;
  targetX = Math.max(-maxScroll() - 40, Math.min(40, e.clientX - startX));
});

function endDrag() {
  if (!isDown) return;
  isDown = false;
  strip.classList.remove('is-dragging');
  targetX = Math.max(-maxScroll(), Math.min(0, targetX));
}
strip.addEventListener('pointerup', endDrag);
strip.addEventListener('pointercancel', endDrag);

(function tick() {
  var prev = x;
  x += (targetX - x) * 0.12;
  var skew = Math.max(-12, Math.min(12, (x - prev) * 0.42));
  track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
  cards.forEach(function (c) { c.style.transform = 'skewX(' + skew + 'deg)'; });
  requestAnimationFrame(tick);
})();`
  },

  // ── N5. Stacked Photo Card Deck ───────────────────────
  photoCardStack: {
    html: `<div class="photo-stack" id="photoStack">
  <div class="ps-deck">
    <div class="ps-card"><img src="https://picsum.photos/id/1060/600/450" alt="Coffee ritual"></div>
    <div class="ps-card"><img src="https://picsum.photos/id/1061/600/450" alt="Ocean cliffs"></div>
    <div class="ps-card"><img src="https://picsum.photos/id/1069/600/450" alt="Jellyfish glow"></div>
    <div class="ps-card"><img src="https://picsum.photos/id/1074/600/450" alt="Wild cat"></div>
  </div>
  <span class="ps-counter">1 / 4 · Click or drag</span>
</div>`,
    css: `.photo-stack {
  position: relative;
  width: 440px;
  aspect-ratio: 4 / 3;
  background: radial-gradient(circle at 50% 45%, #1a1a22, #0a0a0d);
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  user-select: none; touch-action: none;
  overflow: hidden;
}

.ps-deck { position: relative; width: 68%; height: 70%; }

.ps-card {
  position: absolute; inset: 0;
  border-radius: 10px; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
  cursor: grab;
  transition: transform 0.52s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
}
.ps-card.is-dragging { transition: none; cursor: grabbing; }
.ps-card img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }

.ps-counter {
  position: absolute; bottom: 12px; left: 50%;
  transform: translateX(-50%);
  font-size: 0.72rem; color: #b5b5bd;
  background: rgba(10, 10, 14, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 3px 10px; border-radius: 999px;
}`,
    js: `var stack = document.getElementById('photoStack');
var deck = stack.querySelector('.ps-deck');
var counter = stack.querySelector('.ps-counter');
var order = Array.from(deck.querySelectorAll('.ps-card'));
var total = order.length, step = 0, dragging = false, startX = 0, dx = 0;

function layout() {
  order.forEach(function (card, i) {
    var rot = i === 0 ? 0 : (i % 2 === 1 ? -4 : 4) * i;
    card.style.zIndex = String(total - i);
    card.style.transform = 'translate3d(0,' + (i * 6) + 'px,0) scale(' + (1 - i * 0.055) + ') rotate(' + rot + 'deg)';
    card.style.opacity = String(1 - i * 0.12);
  });
  counter.textContent = ((step % total) + 1) + ' / ' + total + ' · Click or drag';
}

function cycle(dir) {
  var top = order[0];
  top.style.transform = 'translate3d(' + (dir * 260) + 'px,-24px,0) rotate(' + (dir * 18) + 'deg)';
  top.style.opacity = '0';
  step++;
  setTimeout(function () { order.push(order.shift()); layout(); }, 220);
}

deck.addEventListener('pointerdown', function (e) {
  dragging = true; startX = e.clientX; dx = 0;
  order[0].classList.add('is-dragging');
  deck.setPointerCapture(e.pointerId);
});
deck.addEventListener('pointermove', function (e) {
  if (!dragging) return;
  dx = e.clientX - startX;
  order[0].style.transform = 'translate3d(' + dx + 'px,' + (Math.abs(dx) * -0.08) + 'px,0) rotate(' + (dx * 0.08) + 'deg)';
});
function release() {
  if (!dragging) return;
  dragging = false;
  order[0].classList.remove('is-dragging');
  if (Math.abs(dx) < 8) cycle(1);
  else if (Math.abs(dx) > 55) cycle(dx > 0 ? 1 : -1);
  else layout();
}
deck.addEventListener('pointerup', release);
deck.addEventListener('pointercancel', release);
layout();`
  },

  // ── N6. Specular Glare 3D Card ────────────────────────
  specularCard: {
    html: `<div class="specular-wrap" id="specularCard">
  <div class="specular-card">
    <img src="https://picsum.photos/id/1025/800/600" alt="Studio portrait">
    <div class="specular-glare"></div>
    <div class="specular-rim"></div>
  </div>
</div>`,
    css: `.specular-wrap {
  width: 400px;
  aspect-ratio: 4 / 3;
  perspective: 900px;
}

.specular-card {
  position: relative;
  width: 100%; height: 100%;
  border-radius: 12px;
  overflow: hidden;
  transform-style: preserve-3d;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
}

.specular-card img { width: 100%; height: 100%; object-fit: cover; display: block; }

.specular-glare {
  position: absolute; inset: 0;
  pointer-events: none; opacity: 0;
  background: radial-gradient(circle 180px at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.08) 45%, transparent 75%);
  mix-blend-mode: overlay;
  transition: opacity 0.25s ease;
}

.specular-rim {
  position: absolute; inset: 0;
  border-radius: inherit; pointer-events: none; opacity: 0;
  padding: 1.5px;
  background: radial-gradient(circle 150px at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.75), transparent 70%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  transition: opacity 0.25s ease;
}

.specular-wrap:hover .specular-glare,
.specular-wrap:hover .specular-rim { opacity: 1; }`,
    js: `var wrap = document.getElementById('specularCard');
var card = wrap.querySelector('.specular-card');
var rx = 0, ry = 0, trx = 0, try_ = 0;

wrap.addEventListener('mousemove', function (e) {
  var rect = card.getBoundingClientRect();
  var px = (e.clientX - rect.left) / rect.width;
  var py = (e.clientY - rect.top) / rect.height;
  trx = (0.5 - py) * 18;
  try_ = (px - 0.5) * 18;
  card.style.setProperty('--mx', (px * 100) + '%');
  card.style.setProperty('--my', (py * 100) + '%');
});

wrap.addEventListener('mouseleave', function () { trx = 0; try_ = 0; });

(function tick() {
  rx += (trx - rx) * 0.14;
  ry += (try_ - ry) * 0.14;
  card.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
  requestAnimationFrame(tick);
})();`
  },

  // ── N7. Image Zoom Magnifier Loupe ────────────────────
  imageMagnifier: {
    html: `<div class="magnifier-wrap" id="imageMagnifier">
  <img src="https://picsum.photos/id/1080/1200/900" alt="Fresh strawberries">
  <div class="magnifier-loupe" aria-hidden="true"></div>
</div>`,
    css: `.magnifier-wrap {
  position: relative;
  width: 420px;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  overflow: hidden;
  cursor: crosshair;
}

.magnifier-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }

.magnifier-loupe {
  position: absolute;
  width: 116px; height: 116px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), inset 0 0 14px rgba(255, 255, 255, 0.18);
  background-repeat: no-repeat;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.75);
  transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.magnifier-wrap.is-active .magnifier-loupe {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}`,
    js: `var wrap = document.getElementById('imageMagnifier');
var img = wrap.querySelector('img');
var loupe = wrap.querySelector('.magnifier-loupe');
var ZOOM = 2.5;

wrap.addEventListener('mouseenter', function () {
  loupe.style.backgroundImage = 'url("' + img.src + '")';
  wrap.classList.add('is-active');
});

wrap.addEventListener('mousemove', function (e) {
  var rect = wrap.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  loupe.style.left = x + 'px';
  loupe.style.top = y + 'px';
  loupe.style.backgroundSize = (rect.width * ZOOM) + 'px ' + (rect.height * ZOOM) + 'px';
  loupe.style.backgroundPosition = -(x * ZOOM - loupe.offsetWidth / 2) + 'px ' + -(y * ZOOM - loupe.offsetHeight / 2) + 'px';
});

wrap.addEventListener('mouseleave', function () {
  wrap.classList.remove('is-active');
});`
  },

  // ── N8. Progressive Blur Glass Caption (pure CSS) ─────
  progressiveBlurCaption: {
    html: `<div class="prog-blur">
  <img src="https://picsum.photos/id/1033/800/600" alt="Urban transit">
  <div class="pb-blur" aria-hidden="true"></div>
  <div class="pb-caption">
    <span class="pb-tag">Editorial</span>
    <h3>Nocturne Station</h3>
    <p>Layered backdrop-filter with a seamless gradient mask</p>
  </div>
</div>`,
    css: `.prog-blur {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  overflow: hidden;
  font-family: system-ui, sans-serif;
}

.prog-blur img {
  width: 100%; height: 100%;
  object-fit: cover; display: block;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.prog-blur:hover img { transform: scale(1.05); }

.pb-blur {
  position: absolute;
  inset: auto 0 0 0;
  height: 58%;
  backdrop-filter: blur(18px) saturate(145%);
  -webkit-backdrop-filter: blur(18px) saturate(145%);
  background: linear-gradient(to top, rgba(8, 8, 12, 0.72) 0%, rgba(8, 8, 12, 0.25) 55%, transparent 100%);
  -webkit-mask-image: linear-gradient(to top, #000 0%, #000 46%, transparent 100%);
  mask-image: linear-gradient(to top, #000 0%, #000 46%, transparent 100%);
  pointer-events: none;
}

.pb-caption {
  position: absolute; inset: auto 0 0 0;
  padding: 1rem 1.15rem;
  transform: translateY(4px);
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.prog-blur:hover .pb-caption { transform: translateY(0); }
.pb-tag { font-size: 0.64rem; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.72); }
.pb-caption h3 { margin: 0.15rem 0 0; font-size: 1.05rem; color: #fff; }
.pb-caption p { margin: 0.2rem 0 0; font-size: 0.78rem; color: rgba(255, 255, 255, 0.75); }`
  },

  // ── N9. CSS Scroll-Driven Image Reveal (pure CSS) ─────
  scrollViewReveal: {
    html: `<div class="sv-scroller" data-lenis-prevent tabindex="0" aria-label="Scrollable image gallery">
  <div class="sv-spacer">Scroll inside &darr;</div>
  <figure class="sv-item"><img src="https://picsum.photos/id/1019/800/600" alt="Storm clouds"></figure>
  <figure class="sv-item"><img src="https://picsum.photos/id/1021/800/600" alt="Misty pines"></figure>
  <figure class="sv-item"><img src="https://picsum.photos/id/1024/800/600" alt="Eagle flight"></figure>
</div>`,
    css: `.sv-scroller {
  width: 400px;
  height: 300px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px;
  background: #0a0a0d;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  outline: none;
}

.sv-spacer {
  flex: 0 0 42px;
  display: grid; place-items: center;
  font-size: 0.75rem; color: #7c7c86;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  border-radius: 8px;
}

.sv-item {
  margin: 0;
  flex: 0 0 180px;
  border-radius: 8px;
  overflow: hidden;
}
.sv-item img { width: 100%; height: 100%; object-fit: cover; display: block; }

@supports (animation-timeline: view()) {
  .sv-item {
    animation: sv-clip-in linear both;
    animation-timeline: view();
    animation-range: entry 5% cover 45%;
  }
  .sv-item img {
    animation: sv-zoom-in linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 55%;
  }
}

@keyframes sv-clip-in {
  from { opacity: 0.25; clip-path: inset(18% 8% 18% 8% round 16px); transform: translateY(18px); }
  to   { opacity: 1;    clip-path: inset(0% 0% 0% 0% round 8px);    transform: translateY(0); }
}

@keyframes sv-zoom-in {
  from { transform: scale(1.22); }
  to   { transform: scale(1); }
}`
  },

  // ── N10. macOS Liquid Glass Card ──────────────────────
  liquidGlass: {
    html: `<div class="liquid-glass-wrap" id="liquidGlass">
  <img src="https://picsum.photos/id/1047/900/675" alt="Cityscape wallpaper">
  <svg class="lg-defs" aria-hidden="true">
    <defs>
      <filter id="liquidGlassFilter" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="2" seed="7" result="noise"/>
        <feGaussianBlur in="noise" stdDeviation="2" result="softNoise"/>
        <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="22" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>
  <div class="lg-lens">
    <div class="lg-specular"></div>
    <div class="lg-content">
      <span class="lg-badge">macOS</span>
      <span class="lg-title">Liquid Glass</span>
    </div>
  </div>
</div>`,
    css: `.liquid-glass-wrap {
  position: relative;
  width: 420px;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  cursor: move;
  user-select: none;
  font-family: system-ui, sans-serif;
}

.liquid-glass-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lg-defs { position: absolute; width: 0; height: 0; pointer-events: none; }

.lg-lens {
  position: absolute;
  top: 50%; left: 50%;
  width: 204px; height: 88px;
  border-radius: 26px;
  transform: translate(-50%, -50%);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.08) 52%, rgba(255, 255, 255, 0.16));
  backdrop-filter: url(#liquidGlassFilter) blur(10px) saturate(185%) brightness(1.08);
  -webkit-backdrop-filter: blur(14px) saturate(185%) brightness(1.08);
  border: 1px solid rgba(255, 255, 255, 0.38);
  box-shadow:
    0 16px 36px rgba(0, 0, 0, 0.38),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.72),
    inset 0 -1.5px 2px rgba(255, 255, 255, 0.22),
    inset 1.5px 0 2px rgba(255, 255, 255, 0.32),
    inset -1.5px 0 2px rgba(170, 210, 255, 0.24);
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  pointer-events: none;
}

.lg-specular {
  position: absolute; inset: 0;
  background: radial-gradient(circle 90px at var(--gx, 32%) var(--gy, 22%), rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.08) 52%, transparent 78%);
  mix-blend-mode: overlay;
}

.lg-content {
  position: relative; z-index: 2;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}
.lg-badge { font-size: 0.62rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255, 255, 255, 0.8); }
.lg-title { font-size: 1rem; font-weight: 600; color: #fff; }`,
    js: `var wrap = document.getElementById('liquidGlass');
var lens = wrap.querySelector('.lg-lens');
var tx = 0.5, ty = 0.5, cx = 0.5, cy = 0.5;

wrap.addEventListener('mousemove', function (e) {
  var rect = wrap.getBoundingClientRect();
  tx = Math.max(0.24, Math.min(0.76, (e.clientX - rect.left) / rect.width));
  ty = Math.max(0.24, Math.min(0.76, (e.clientY - rect.top) / rect.height));
  lens.style.setProperty('--gx', (((e.clientX - rect.left) / rect.width) * 100) + '%');
  lens.style.setProperty('--gy', (((e.clientY - rect.top) / rect.height) * 100) + '%');
});

wrap.addEventListener('mouseleave', function () {
  tx = 0.5; ty = 0.5;
  lens.style.setProperty('--gx', '32%');
  lens.style.setProperty('--gy', '22%');
});

(function tick() {
  cx += (tx - cx) * 0.14;
  cy += (ty - cy) * 0.14;
  lens.style.left = (cx * 100) + '%';
  lens.style.top = (cy * 100) + '%';
  requestAnimationFrame(tick);
})();`
  },

  // ── 1. Zoom Hover (pure CSS) ──────────────────────────
  zoomHover: {
    html: `<div class="zoom-hover">
  <img src="https://picsum.photos/id/10/800/600" alt="Nature">
</div>`,
    css: `.zoom-hover {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.zoom-hover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.zoom-hover:hover img {
  transform: scale(1.1);
}`
  },

  // ── 2. Grayscale to Color (pure CSS) ──────────────────
  grayColor: {
    html: `<div class="gray-color">
  <img src="https://picsum.photos/id/12/800/600" alt="Beach">
</div>`,
    css: `.gray-color {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.gray-color img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: grayscale(100%);
  transition: filter 0.5s ease;
}

.gray-color:hover img {
  filter: grayscale(0%);
}`
  },

  // ── 3. Curtain Reveal (pure CSS) ──────────────────────
  curtainReveal: {
    html: `<div class="curtain-reveal">
  <img src="https://picsum.photos/id/15/800/600" alt="Waterfall">
  <div class="curtain"></div>
</div>`,
    css: `.curtain-reveal {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.curtain-reveal img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.curtain-reveal .curtain {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: #0a0a0f;
  opacity: 0.8;
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.curtain-reveal:hover .curtain {
  transform: scaleY(1);
}`
  },

  // ── 4. Caption Slide Up (pure CSS) ────────────────────
  captionSlide: {
    html: `<div class="caption-slide">
  <img src="https://picsum.photos/id/16/800/600" alt="Ocean">
  <div class="caption-overlay">
    <h3>Ocean View</h3>
    <p>A serene view of the water</p>
  </div>
</div>`,
    css: `.caption-slide {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  color: #f0f0f5;
  font-family: system-ui, sans-serif;
}

.caption-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.caption-overlay {
  position: absolute;
  bottom: 0; left: 0;
  width: 100%;
  padding: 1.5rem;
  box-sizing: border-box;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  transform: translateY(100%);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.caption-slide:hover .caption-overlay {
  transform: translateY(0);
}

.caption-overlay h3 { margin: 0; font-size: 1.1rem; }
.caption-overlay p { margin: 0.25rem 0 0; font-size: 0.85rem; color: #ccc; }`
  },

  // ── 5. 3D Tilt ────────────────────────────────────────
  tilt3d: {
    html: `<div class="tilt-card" id="tiltCard">
  <div class="tilt-inner" id="tiltInner">
    <img src="https://picsum.photos/id/28/800/600" alt="Forest">
  </div>
</div>`,
    css: `.tilt-card {
  width: 400px;
  aspect-ratio: 4 / 3;
  perspective: 1000px;
}

.tilt-inner {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
}

.tilt-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}`,
    js: `var card = document.getElementById('tiltCard');
var inner = document.getElementById('tiltInner');
var MAX_TILT = 15; // degrees

card.addEventListener('mousemove', function (e) {
  var rect = card.getBoundingClientRect();
  var xPct = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1..1
  var yPct = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  var rotX = -yPct * MAX_TILT;
  var rotY = xPct * MAX_TILT;
  inner.style.transform =
    'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.05)';
});

card.addEventListener('mouseleave', function () {
  inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
});`
  },

  // ── 6. Blur Reveal (pure CSS) ─────────────────────────
  blurReveal: {
    html: `<div class="blur-reveal">
  <img src="https://picsum.photos/id/29/800/600" alt="Mountain">
</div>`,
    css: `.blur-reveal {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.blur-reveal img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: blur(8px);
  transform: scale(1.05); /* hides the blurred edge fringe */
  transition: filter 0.5s ease;
}

.blur-reveal:hover img {
  filter: blur(0);
}`
  },

  // ── 7. Clip Path Morph (pure CSS) ─────────────────────
  clipMorph: {
    html: `<div class="clip-shape">
  <img src="https://picsum.photos/id/40/800/600" alt="Cat">
</div>`,
    css: `.clip-shape {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: #000;
}

.clip-shape img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  clip-path: circle(40% at 50% 50%);
  transition: clip-path 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.clip-shape:hover img {
  clip-path: circle(75% at 50% 50%);
  transform: scale(1.05);
}`
  },

  // ── 8. Glitch Image ───────────────────────────────────
  glitchImage: {
    html: `<div class="glitch-img" id="glitchImg">
  <div class="glitch-layer layer-1"></div>
  <div class="glitch-layer layer-2"></div>
  <img src="https://picsum.photos/id/48/800/600" alt="Architecture">
</div>`,
    css: `.glitch-img {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.glitch-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.glitch-layer {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: url('https://picsum.photos/id/48/800/600') no-repeat center/cover;
  opacity: 0;
  mix-blend-mode: screen;
  pointer-events: none;
  z-index: 1;
}

.glitch-img:hover .layer-1 {
  opacity: 0.5;
  animation: glitch-anim-1 0.3s infinite linear alternate-reverse;
  filter: hue-rotate(90deg);
}

.glitch-img:hover .layer-2 {
  opacity: 0.5;
  animation: glitch-anim-2 0.3s infinite linear alternate-reverse;
  filter: hue-rotate(-90deg);
}

@keyframes glitch-anim-1 {
  0% { transform: translate(-2px, 2px); }
  100% { transform: translate(2px, -2px); }
}

@keyframes glitch-anim-2 {
  0% { transform: translate(2px, -2px); }
  100% { transform: translate(-2px, 2px); }
}`,
    js: `// Optional: the layers also drift with the mouse position
var glitch = document.getElementById('glitchImg');
var layers = glitch.querySelectorAll('.glitch-layer');

glitch.addEventListener('mousemove', function (e) {
  var rect = glitch.getBoundingClientRect();
  var x = (e.clientX - rect.left) / rect.width;
  var y = (e.clientY - rect.top) / rect.height;
  layers.forEach(function (layer, i) {
    var factor = (i + 1) * 5;
    var moveX = (x - 0.5) * factor;
    var moveY = (y - 0.5) * factor;
    layer.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
  });
});

glitch.addEventListener('mouseleave', function () {
  layers.forEach(function (layer) {
    layer.style.transform = 'translate(0, 0)';
  });
});`
  },

  // ── 9. Parallax Scroll ────────────────────────────────
  parallaxScroll: {
    html: `<!-- Put this partway down a scrollable page so it can move -->
<div class="parallax-container" id="parallaxContainer">
  <img src="https://picsum.photos/id/54/800/900" alt="Tall Building" id="parallaxImg">
</div>`,
    css: `.parallax-container {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

/* Image is taller than its frame so it has room to slide */
.parallax-container img {
  width: 100%;
  height: 120%;
  object-fit: cover;
  display: block;
  will-change: transform;
}`,
    js: `var container = document.getElementById('parallaxContainer');
var img = document.getElementById('parallaxImg');
var RANGE = 80; // total px of travel across the viewport

var ticking = false;

function update() {
  ticking = false;
  var rect = container.getBoundingClientRect();
  var viewHeight = window.innerHeight;
  if (rect.top < viewHeight && rect.bottom > 0) {
    // 0 when entering at the bottom, 1 when leaving at the top
    var progress = (viewHeight - rect.top) / (viewHeight + rect.height);
    var y = (progress - 0.5) * RANGE;
    img.style.transform = 'translateY(' + y + 'px)';
  }
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
update();`
  },

  // ── 10. Magnetic Cursor ───────────────────────────────
  magneticCursor: {
    html: `<div class="magnetic-wrap" id="magneticWrap">
  <img src="https://picsum.photos/id/57/800/600" alt="Castle">
  <div class="magnetic-cursor" id="magneticCursor">View</div>
</div>`,
    css: `.magnetic-wrap {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  cursor: none;
}

.magnetic-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.magnetic-cursor {
  position: absolute;
  top: 0; left: 0;
  width: 60px; height: 60px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
  transform: translate(-50%, -50%) scale(0);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
  z-index: 10;
}`,
    js: `var wrap = document.getElementById('magneticWrap');
var cursor = document.getElementById('magneticCursor');

wrap.addEventListener('mousemove', function (e) {
  var rect = wrap.getBoundingClientRect();
  cursor.style.left = (e.clientX - rect.left) + 'px';
  cursor.style.top = (e.clientY - rect.top) + 'px';
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});

wrap.addEventListener('mouseleave', function () {
  cursor.style.transform = 'translate(-50%, -50%) scale(0)';
});`
  },

  // ── 11. Slice Reveal (pure CSS) ───────────────────────
  sliceReveal: {
    html: `<div class="slice-reveal">
  <img src="https://picsum.photos/id/60/800/600" alt="Computer">
  <div class="slice s1"></div>
  <div class="slice s2"></div>
  <div class="slice s3"></div>
</div>`,
    css: `.slice-reveal {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.slice-reveal img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.slice {
  position: absolute;
  top: 0;
  height: 100%;
  width: 33.34%;
  background: #0a0a0f;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 2;
}

/* Alternate origins so the strips wipe in opposite directions */
.s1 { left: 0; transform-origin: top; }
.s2 { left: 33.33%; transform-origin: bottom; transition-delay: 0.1s; }
.s3 { left: 66.66%; transform-origin: top; transition-delay: 0.2s; }

.slice-reveal:hover .slice {
  transform: scaleY(0);
}`
  },

  // ── 12. Ink Spread (pure CSS + SVG mask) ──────────────
  inkSpread: {
    html: `<div class="ink-spread">
  <img src="https://picsum.photos/id/65/800/600" alt="Girl">
  <svg class="ink-mask" viewBox="0 0 100 100" preserveAspectRatio="none">
    <path d="M0 0 H100 V100 H0 Z" />
  </svg>
</div>`,
    css: `.ink-spread {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.ink-spread img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ink-mask {
  position: absolute;
  bottom: 0; left: 0;
  width: 100%; height: 100%;
  fill: #0a0a0f;
  transform: scaleY(1);
  transform-origin: bottom;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.ink-spread:hover .ink-mask {
  transform: scaleY(0);
}`
  },

  // ── 13. Perspective Rotate ────────────────────────────
  perspectiveRotate: {
    html: `<div class="perspective-rotate" id="perspectiveRotate">
  <img src="https://picsum.photos/id/75/800/600" alt="Plant" id="perspectiveImg">
</div>`,
    css: `.perspective-rotate {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  perspective: 800px;
}

.perspective-rotate img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform-origin: center center;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}`,
    js: `var wrap = document.getElementById('perspectiveRotate');
var img = document.getElementById('perspectiveImg');
var MAX_TILT = 15; // degrees

wrap.addEventListener('mousemove', function (e) {
  var rect = wrap.getBoundingClientRect();
  var xPct = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1..1
  var yPct = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  var rotX = -yPct * MAX_TILT;
  var rotY = xPct * MAX_TILT;
  img.style.transform =
    'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(0.95)';
});

wrap.addEventListener('mouseleave', function () {
  img.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
});`
  },

  // ── 14. Border Draw (pure CSS) ────────────────────────
  borderDraw: {
    html: `<div class="border-draw">
  <img src="https://picsum.photos/id/88/800/600" alt="Road">
  <div class="border-box"></div>
</div>`,
    css: `.border-draw {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.border-draw img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.border-box {
  position: absolute;
  top: 1rem; left: 1rem; right: 1rem; bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.8);
  transform: scale(0.9);
  opacity: 0;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.border-draw:hover .border-box {
  transform: scale(1);
  opacity: 1;
}

.border-draw:hover img {
  transform: scale(1.05);
}`
  },



  // ── 17. Pixelate (pure CSS) ───────────────────────────
  pixelate: {
    html: `<div class="pixelate">
  <img src="https://picsum.photos/id/106/800/600" alt="Flower">
</div>`,
    css: `.pixelate {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.pixelate img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  image-rendering: pixelated;
  filter: contrast(1.2) blur(4px);
  transition: filter 0.4s ease;
}

.pixelate:hover img {
  filter: contrast(1) blur(0);
}`
  },



  // ── 20. Pan on Hover ──────────────────────────────────
  panHover: {
    html: `<div class="pan-hover" id="panHover">
  <img src="https://picsum.photos/id/128/1000/800" alt="City" id="panImg">
</div>`,
    css: `.pan-hover {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.pan-hover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 4s ease-in-out;
}`,
    js: `var wrap = document.getElementById('panHover');
var img = document.getElementById('panImg');
var ZOOM = 1.2;

wrap.addEventListener('mousemove', function (e) {
  var rect = wrap.getBoundingClientRect();
  var xPct = ((e.clientX - rect.left) / rect.width) * 100;
  var yPct = ((e.clientY - rect.top) / rect.height) * 100;
  // Zoom toward the cursor; the slow transition makes the pan drift
  img.style.transformOrigin = xPct + '% ' + yPct + '%';
  img.style.transform = 'scale(' + ZOOM + ')';
});

wrap.addEventListener('mouseleave', function () {
  img.style.transform = 'scale(1)';
});`
  },

  // ── 21. Turbulence Distort (pure CSS) ─────────────────
  turbulence: {
    html: `<div class="distort-filter">
  <img src="https://picsum.photos/id/133/800/600" alt="Distort">
</div>`,
    css: `.distort-filter {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.distort-filter img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* An SVG turbulence + displacement filter inlined as a data URI */
.distort-filter:hover img {
  filter: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"><filter id="distort"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" /><feDisplacementMap in="SourceGraphic" scale="20" /></filter></svg>#distort');
}`
  },


  // ── 23. Circular Swap (pure CSS) ──────────────────────
  circleSwap: {
    html: `<div class="circle-swap">
  <img src="https://picsum.photos/id/152/800/600" alt="Swap 1" class="c-img-1">
  <img src="https://picsum.photos/id/158/800/600" alt="Swap 2" class="c-img-2">
</div>`,
    css: `.circle-swap {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.circle-swap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* The second image starts as a zero-size circle in the center */
.circle-swap .c-img-2 {
  position: absolute;
  top: 0; left: 0;
  clip-path: circle(0% at 50% 50%);
  transition: clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 2;
}

.circle-swap:hover .c-img-2 {
  clip-path: circle(100% at 50% 50%);
}`
  },

  // ── 24. Directional Overlay ───────────────────────────
  dirOverlay: {
    html: `<div class="dir-overlay" id="dirOverlay">
  <img src="https://picsum.photos/id/160/800/600" alt="Direction">
  <div class="dir-content" id="dirContent"><span>Hello</span></div>
</div>`,
    css: `.dir-overlay {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.dir-overlay img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dir-content {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(124, 92, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, sans-serif;
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
  transform: translate(0, 100%); /* off-screen by default; JS overrides */
  transition: transform 0.4s ease;
}`,
    js: `var overlay = document.getElementById('dirOverlay');
var content = document.getElementById('dirContent');

// 0 = top, 1 = right, 2 = bottom, 3 = left
function getDirection(e) {
  var rect = overlay.getBoundingClientRect();
  var x = e.clientX - rect.left - rect.width / 2;
  var y = e.clientY - rect.top - rect.height / 2;
  return Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
}

var OFFSCREEN = [
  'translateY(-100%)', // top
  'translateX(100%)',  // right
  'translateY(100%)',  // bottom
  'translateX(-100%)'  // left
];

overlay.addEventListener('mouseenter', function (e) {
  // Jump (no transition) to the entry edge, then animate in
  content.style.transition = 'none';
  content.style.transform = OFFSCREEN[getDirection(e)];
  requestAnimationFrame(function () {
    content.style.transition = 'transform 0.4s ease';
    content.style.transform = 'translate(0, 0)';
  });
});

overlay.addEventListener('mouseleave', function (e) {
  content.style.transform = OFFSCREEN[getDirection(e)];
});`
  },



  // ── 27. Expanding Card (pure CSS) ─────────────────────
  expandCard: {
    html: `<div class="expanding-card">
  <img src="https://picsum.photos/id/180/800/600" alt="Expand">
  <div class="card-info">
    <h3>Title</h3>
    <p>Description goes here</p>
  </div>
</div>`,
    css: `.expanding-card {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: #12121a;
}

.expanding-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-info {
  position: absolute;
  bottom: 0; left: 0;
  width: 100%;
  padding: 1rem;
  box-sizing: border-box;
  background: #12121a;
  font-family: system-ui, sans-serif;
  color: #f0f0f5;
  transform: translateY(100%);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-info h3 { margin: 0; font-size: 1rem; }
.card-info p { margin: 0.25rem 0 0; font-size: 0.8rem; color: #6b6b80; }

.expanding-card:hover img {
  transform: translateY(-20px) scale(0.9);
}

.expanding-card:hover .card-info {
  transform: translateY(0);
}`
  },

  // ── 28. Mirror Split (pure CSS) ───────────────────────
  mirrorSplit: {
    html: `<div class="mirror-split">
  <div class="mirror-half m-left">
    <img src="https://picsum.photos/id/193/800/600" alt="Mirror">
  </div>
  <div class="mirror-half m-right">
    <img src="https://picsum.photos/id/193/800/600" alt="Mirror">
  </div>
</div>`,
    css: `.mirror-split {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: #0a0a0f;
}

.mirror-half {
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  overflow: hidden;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Each half holds a full-width copy of the image, offset so the
   two halves line up as one picture */
.mirror-half img {
  position: absolute;
  width: 200%;
  height: 100%;
  object-fit: cover;
}

.m-left { left: 0; }
.m-left img { left: 0; }
.m-right { right: 0; }
.m-right img { left: -100%; }

.mirror-split:hover .m-left { transform: translateX(-10px); }
.mirror-split:hover .m-right { transform: translateX(10px); }`
  },

  // ── 29. Video Hover ───────────────────────────────────
  videoHover: {
    html: `<div class="video-hover" id="videoHover"
  data-video="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4">
  <img src="https://picsum.photos/id/200/800/600" alt="Video Placeholder">
  <div class="video-container" id="videoContainer"></div>
</div>`,
    css: `.video-hover {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: #000;
}

.video-hover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  position: relative;
  z-index: 1;
  transition: opacity 0.3s;
}

.video-hover:hover img {
  opacity: 0;
}

.video-container video {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  object-fit: cover;
}`,
    js: `var wrap = document.getElementById('videoHover');
var container = document.getElementById('videoContainer');
var src = wrap.dataset.video;
var video = null;

wrap.addEventListener('mouseenter', function () {
  // Lazily create the video on first hover
  if (!video) {
    video = document.createElement('video');
    video.src = src;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    container.appendChild(video);
  }
  video.play().catch(function () {});
});

wrap.addEventListener('mouseleave', function () {
  if (video) {
    video.pause();
    video.currentTime = 0;
  }
});`
  },

  // ── 30. Ripple ────────────────────────────────────────
  ripple: {
    html: `<div class="ripple-effect" id="rippleEffect">
  <img src="https://picsum.photos/id/211/800/600" alt="Ripple">
  <svg width="0" height="0">
    <filter id="ripple-filter">
      <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" result="turbulence"/>
      <feDisplacementMap in2="turbulence" in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </svg>
</div>`,
    css: `.ripple-effect {
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

/* Filter applied at all times; JS animates the feDisplacementMap
   scale (scale=0 is a no-op, so the resting state looks normal) */
.ripple-effect img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: url('#ripple-filter');
}`,
    js: `var wrap = document.getElementById('rippleEffect');
var displacement = document.querySelector('#ripple-filter feDisplacementMap');
var MAX_SCALE = 30;  // displacement strength on hover
var SMOOTH = 0.1;    // lerp factor

var scale = 0;
var target = 0;

wrap.addEventListener('mouseenter', function () { target = MAX_SCALE; });
wrap.addEventListener('mouseleave', function () { target = 0; });

function tick() {
  scale += (target - scale) * SMOOTH;
  displacement.setAttribute('scale', scale);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 31. CRT Scanlines (pure CSS) ──────────────────────
  crtScanlines: {
    html: `<div class="crt-effect">
  <img src="https://picsum.photos/id/219/800/600" alt="CRT">
  <div class="crt-scanlines"></div>
  <div class="crt-sweep"></div>
</div>`,
    css: `.crt-effect {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.crt-effect img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: filter 0.3s;
}

.crt-scanlines {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: repeating-linear-gradient(to bottom,
    transparent 0 2px, rgba(0, 0, 0, 0.35) 2px 4px);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.crt-sweep {
  position: absolute;
  top: -20%; left: 0;
  width: 100%; height: 15%;
  background: linear-gradient(to bottom,
    transparent, rgba(255, 255, 255, 0.15), transparent);
  opacity: 0;
  pointer-events: none;
}

.crt-effect:hover .crt-scanlines { opacity: 1; }

.crt-effect:hover .crt-sweep {
  opacity: 1;
  animation: crt-roll 2.5s linear infinite;
}

.crt-effect:hover img {
  filter: contrast(1.15) saturate(1.3) brightness(1.05);
}

@keyframes crt-roll {
  0% { top: -20%; }
  100% { top: 120%; }
}`
  },

  // ── 32. Chromatic Aberration (pure CSS) ───────────────
  chromaSplit: {
    html: `<div class="chroma-split">
  <img src="https://picsum.photos/id/225/800/600" alt="Chroma" class="chroma-base">
  <img src="https://picsum.photos/id/225/800/600" alt="" aria-hidden="true" class="chroma-r">
  <img src="https://picsum.photos/id/225/800/600" alt="" aria-hidden="true" class="chroma-b">
</div>`,
    css: `.chroma-split {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}

.chroma-split img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s;
}

/* Two tinted ghost copies that slide apart on hover */
.chroma-r,
.chroma-b {
  position: absolute;
  top: 0; left: 0;
  opacity: 0;
  mix-blend-mode: screen;
  pointer-events: none;
}

.chroma-r { filter: sepia(1) saturate(6) hue-rotate(-50deg); }
.chroma-b { filter: sepia(1) saturate(6) hue-rotate(180deg); }

.chroma-split:hover .chroma-r {
  opacity: 0.55;
  transform: translate(-8px, 3px);
}

.chroma-split:hover .chroma-b {
  opacity: 0.55;
  transform: translate(8px, -3px);
}`
  },

  // ── 33. Before / After Slider ─────────────────────────
  compareSlider: {
    html: `<div class="compare-slider" id="compareSlider">
  <img src="https://picsum.photos/id/230/800/600" alt="After">
  <div class="compare-before">
    <img src="https://picsum.photos/id/230/800/600" alt="Before">
  </div>
  <div class="compare-handle"></div>
</div>`,
    css: `.compare-slider {
  position: relative;
  width: 400px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}

.compare-slider img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  -webkit-user-drag: none;
  user-select: none;
  pointer-events: none;
}

.compare-before {
  position: absolute;
  top: 0; left: 0;
  height: 100%;
  width: var(--split, 50%);
  overflow: hidden;
}

.compare-before img {
  width: auto;
  height: 100%;
  filter: grayscale(100%);
  /* Fixed width so the image doesn't squish as the pane resizes */
  max-width: none;
}

.compare-handle {
  position: absolute;
  top: 0;
  left: var(--split, 50%);
  width: 2px;
  height: 100%;
  background: #fff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.6);
  pointer-events: none;
}

.compare-handle::after {
  content: '\\21d4'; /* ⇔ */
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 32px; height: 32px;
  background: #fff;
  color: #000;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}`,
    js: `var slider = document.getElementById('compareSlider');
var dragging = false;

function setSplit(clientX) {
  var rect = slider.getBoundingClientRect();
  var pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  slider.style.setProperty('--split', pct + '%');
}

// Stop the browser's native image drag from hijacking the gesture
slider.querySelectorAll('img').forEach(function (img) {
  img.draggable = false;
});
slider.addEventListener('dragstart', function (e) { e.preventDefault(); });

slider.addEventListener('pointerdown', function (e) {
  e.preventDefault();
  dragging = true;
  slider.setPointerCapture(e.pointerId);
  setSplit(e.clientX);
});
slider.addEventListener('pointermove', function (e) {
  if (dragging) setSplit(e.clientX);
});
slider.addEventListener('pointerup', function () { dragging = false; });
slider.addEventListener('pointercancel', function () { dragging = false; });`
  }
};
