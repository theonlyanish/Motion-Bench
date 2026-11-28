/**
 * Standalone code snippets for the Cursor & Pointer page (cursor.html).
 * Each entry is keyed by the section's data-fx attribute and holds
 * self-contained, copy-paste-ready html / css / js strings.
 * The page shares one global custom cursor; every snippet below instead
 * ships its own minimal cursor element scoped to the demo area.
 * Rendered by code-panel.js.
 */
window.EFFECT_SNIPPETS = {

  // ── 1. Magnetic Button ────────────────────────────────
  magnetic: {
    html: `<div class="magnetic-area" id="magneticArea">
  <button class="magnetic-btn" id="magneticBtn">Magnetic</button>
  <div class="cursor-ring" id="cursorRing"></div>
</div>`,
    css: `.magnetic-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  cursor: none;
}

.magnetic-btn {
  padding: 0.8rem 1.5rem;
  background: #7c5cff;
  color: #fff;
  border: none;
  border-radius: 2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: none;
  transition: transform 0.1s;
}

.cursor-ring {
  position: absolute;
  top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, border-color 0.3s;
  opacity: 0;
}`,
    js: `var area = document.getElementById('magneticArea');
var btn = document.getElementById('magneticBtn');
var ring = document.getElementById('cursorRing');
var RADIUS = 80;    // px — snap distance to button center
var PULL = 0.4;     // fraction of the offset the button moves
var SMOOTH = 0.15;  // ring lerp factor

var mouseX = 0, mouseY = 0;   // relative to area
var ringX = 0, ringY = 0;

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;
  ring.style.opacity = '1';

  var b = btn.getBoundingClientRect();
  var dx = e.clientX - (b.left + b.width / 2);
  var dy = e.clientY - (b.top + b.height / 2);
  var dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < RADIUS) {
    btn.style.transform = 'translate(' + (dx * PULL) + 'px, ' + (dy * PULL) + 'px)';
    ring.style.width = '60px';
    ring.style.height = '60px';
    ring.style.borderColor = '#7c5cff';
  } else {
    btn.style.transform = 'translate(0, 0)';
    ring.style.width = '40px';
    ring.style.height = '40px';
    ring.style.borderColor = 'rgba(255,255,255,0.5)';
  }
});

area.addEventListener('mouseleave', function () {
  btn.style.transform = 'translate(0, 0)';
  ring.style.opacity = '0';
});

function tick() {
  ringX += (mouseX - ringX) * SMOOTH;
  ringY += (mouseY - ringY) * SMOOTH;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 2. Blend Mode ─────────────────────────────────────
  blend: {
    html: `<div class="blend-area" id="blendArea">
  <h2>Difference</h2>
  <div class="blend-cursor" id="blendCursor"></div>
</div>`,
    css: `.blend-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #000;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

/* White dot + difference blending inverts whatever is underneath */
.blend-cursor {
  position: absolute;
  top: 0; left: 0;
  width: 30px; height: 30px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: difference;
  transform: translate(-50%, -50%);
  opacity: 0;
}`,
    js: `var area = document.getElementById('blendArea');
var dot = document.getElementById('blendCursor');

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  dot.style.left = (e.clientX - rect.left) + 'px';
  dot.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mouseenter', function () { dot.style.opacity = '1'; });
area.addEventListener('mouseleave', function () { dot.style.opacity = '0'; });`
  },

  // ── 3. Mask Reveal ────────────────────────────────────
  mask: {
    html: `<div class="mask-area" id="maskArea">
  <div class="mask-bg">HOVER TO REVEAL</div>
  <div class="mask-front" id="maskFront">HOVER TO REVEAL</div>
</div>`,
    css: `.mask-area {
  position: relative;
  height: 240px;
  background: #000;
  overflow: hidden;
  font-family: sans-serif;
}

.mask-bg,
.mask-front {
  position: absolute;
  width: 100%; height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
}

.mask-bg { color: #333; }

.mask-front {
  color: #7c5cff;
  background: #111;
  clip-path: circle(0% at 50% 50%); /* opened up by JS */
}`,
    js: `var area = document.getElementById('maskArea');
var front = document.getElementById('maskFront');
var HOLE = '25%'; // circle radius while hovering

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  front.style.clipPath = 'circle(' + HOLE + ' at ' + x + 'px ' + y + 'px)';
});

area.addEventListener('mouseleave', function () {
  front.style.clipPath = 'circle(0% at 50% 50%)';
});`
  },

  // ── 4. Cursor Trail ───────────────────────────────────
  trail: {
    html: `<div class="trail-area" id="trailArea">
  <span>Move Fast</span>
</div>`,
    css: `.trail-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #6b6b80;
  overflow: hidden;
  font-family: sans-serif;
}

.trail-dot {
  position: absolute;
  width: 6px; height: 6px;
  background: #7c5cff;
  border-radius: 50%;
  pointer-events: none;
}`,
    js: `var area = document.getElementById('trailArea');
var DENSITY = 0.5;  // chance to spawn a dot per mousemove event
var LIFE = 800;     // ms

area.addEventListener('mousemove', function (e) {
  if (Math.random() > DENSITY) return; // limit density
  var rect = area.getBoundingClientRect();
  var dot = document.createElement('div');
  dot.className = 'trail-dot';
  dot.style.left = (e.clientX - rect.left) + 'px';
  dot.style.top = (e.clientY - rect.top) + 'px';
  area.appendChild(dot);

  // Animate out. The translate(-50%,-50%) must live in the keyframes — a base
  // transform would be replaced by the animation, leaving each dot offset by
  // half its size (down-right of the pointer) for its whole life.
  dot.animate([
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
    { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }
  ], { duration: LIFE, easing: 'ease-out' }).onfinish = function () {
    dot.remove();
  };
});`
  },

  // ── 5. Scale Interaction ──────────────────────────────
  scale: {
    html: `<div class="scale-area" id="scaleArea">
  <div class="scale-target" id="scaleTarget">Target</div>
  <div class="scale-dot" id="scaleDot"></div>
  <div class="scale-ring" id="scaleRing"></div>
</div>`,
    css: `.scale-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.scale-target {
  padding: 1rem 2rem;
  border: 1px solid #7c5cff;
  color: #7c5cff;
  border-radius: 8px;
  cursor: none;
}

.scale-dot {
  position: absolute;
  top: 0; left: 0;
  width: 10px; height: 10px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: transform 0.2s;
  opacity: 0;
}

.scale-ring {
  position: absolute;
  top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, background 0.3s, border-color 0.3s;
  opacity: 0;
}`,
    js: `var area = document.getElementById('scaleArea');
var target = document.getElementById('scaleTarget');
var dot = document.getElementById('scaleDot');
var ring = document.getElementById('scaleRing');
var SMOOTH = 0.15; // ring lerp factor

var mouseX = 0, mouseY = 0;
var ringX = 0, ringY = 0;

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});
area.addEventListener('mouseenter', function () {
  dot.style.opacity = '1';
  ring.style.opacity = '1';
});
area.addEventListener('mouseleave', function () {
  dot.style.opacity = '0';
  ring.style.opacity = '0';
});

// Grow the ring and hide the dot while hovering the target
target.addEventListener('mouseenter', function () {
  dot.style.transform = 'translate(-50%, -50%) scale(0)';
  ring.style.background = 'rgba(124, 92, 255, 0.2)';
  ring.style.width = '80px';
  ring.style.height = '80px';
  ring.style.borderColor = '#7c5cff';
});
target.addEventListener('mouseleave', function () {
  dot.style.transform = 'translate(-50%, -50%) scale(1)';
  ring.style.background = 'transparent';
  ring.style.width = '40px';
  ring.style.height = '40px';
  ring.style.borderColor = 'rgba(255, 255, 255, 0.5)';
});

function tick() {
  ringX += (mouseX - ringX) * SMOOTH;
  ringY += (mouseY - ringY) * SMOOTH;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 6. Text Cursor ────────────────────────────────────
  text: {
    html: `<div class="text-cursor-area" id="textCursorArea" data-cursor-text="VIEW">
  <img src="https://picsum.photos/id/20/300/200" alt="Example">
  <div class="cursor-text-label" id="cursorTextLabel"></div>
</div>`,
    css: `.text-cursor-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  cursor: none;
}

/* Accent disc that carries the label */
.cursor-text-label {
  position: absolute;
  top: 0; left: 0;
  width: 60px; height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #7c5cff;
  border-radius: 50%;
  color: #fff;
  font-family: sans-serif;
  font-weight: 700;
  font-size: 12px;
  text-transform: uppercase;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.2s;
}`,
    js: `var area = document.getElementById('textCursorArea');
var label = document.getElementById('cursorTextLabel');

area.addEventListener('mouseenter', function () {
  label.textContent = area.dataset.cursorText;
  label.style.opacity = '1';
});
area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  label.style.left = (e.clientX - rect.left) + 'px';
  label.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mouseleave', function () {
  label.style.opacity = '0';
});`
  },

  // ── 7. Spotlight ──────────────────────────────────────
  spotlight: {
    html: `<div class="spotlight-area" id="spotlightArea">
  <div class="spotlight-layer" id="spotlightLayer"></div>
  <div class="spotlight-content">Spotlight</div>
</div>`,
    css: `.spotlight-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.spotlight-content {
  z-index: 1;
  color: #222;
  font-weight: 700;
  font-size: 1.5rem;
}

/* Dark layer with a transparent hole that follows the cursor */
.spotlight-layer {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: radial-gradient(circle 60px at var(--x, 50%) var(--y, 50%),
    transparent 0%, #000 100%);
  pointer-events: none;
  z-index: 2;
}`,
    js: `var area = document.getElementById('spotlightArea');
var layer = document.getElementById('spotlightLayer');

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  layer.style.setProperty('--x', (e.clientX - rect.left) + 'px');
  layer.style.setProperty('--y', (e.clientY - rect.top) + 'px');
});`
  },

  // ── 8. Sticky Cursor ──────────────────────────────────
  sticky: {
    html: `<div class="sticky-area" id="stickyArea">
  <div class="sticky-item" id="stickyItem">Stick</div>
  <div class="sticky-ring" id="stickyRing"></div>
</div>`,
    css: `.sticky-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.sticky-item {
  width: 100px; height: 100px;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  cursor: none;
}

.sticky-ring {
  position: absolute;
  top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, border-radius 0.3s, border-color 0.3s;
  opacity: 0;
}`,
    js: `var area = document.getElementById('stickyArea');
var item = document.getElementById('stickyItem');
var ring = document.getElementById('stickyRing');
var SMOOTH = 0.1; // ring lerp factor

var mouseX = 0, mouseY = 0;   // ring target, relative to area
var ringX = 0, ringY = 0;
var stuck = false;

area.addEventListener('mousemove', function (e) {
  if (stuck) return; // while stuck the target is the item's center
  var rect = area.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;
});
area.addEventListener('mouseenter', function () { ring.style.opacity = '1'; });
area.addEventListener('mouseleave', function () { ring.style.opacity = '0'; });

item.addEventListener('mouseenter', function () {
  stuck = true;
  var aRect = area.getBoundingClientRect();
  var r = item.getBoundingClientRect();
  mouseX = r.left - aRect.left + r.width / 2;
  mouseY = r.top - aRect.top + r.height / 2;
  ring.style.borderRadius = '12px';
  ring.style.width = '100px';
  ring.style.height = '100px';
  ring.style.borderColor = '#7c5cff';
});
item.addEventListener('mouseleave', function () {
  stuck = false;
  ring.style.borderRadius = '50%';
  ring.style.width = '40px';
  ring.style.height = '40px';
  ring.style.borderColor = 'rgba(255,255,255,0.5)';
});

function tick() {
  ringX += (mouseX - ringX) * SMOOTH;
  ringY += (mouseY - ringY) * SMOOTH;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 9. Glitch Cursor ──────────────────────────────────
  glitch: {
    html: `<div class="glitch-area" id="glitchArea">
  <h2>Glitch Zone</h2>
  <div class="glitch-dot" id="glitchDot"></div>
  <div class="glitch-ring" id="glitchRing"></div>
</div>`,
    css: `.glitch-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.glitch-dot {
  position: absolute;
  top: 0; left: 0;
  width: 10px; height: 10px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
}

.glitch-ring {
  position: absolute;
  top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
}`,
    js: `var area = document.getElementById('glitchArea');
var dot = document.getElementById('glitchDot');
var ring = document.getElementById('glitchRing');
var JITTER = 20;     // max px offset
var INTERVAL = 50;   // ms between glitch jumps
var SMOOTH = 0.1;    // ring lerp factor

var mouseX = 0, mouseY = 0;
var ringX = 0, ringY = 0;
var offX = 0, offY = 0;
var glitchTimer = null;

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;
});

area.addEventListener('mouseenter', function () {
  dot.style.opacity = '1';
  ring.style.opacity = '1';
  glitchTimer = setInterval(function () {
    offX = (Math.random() - 0.5) * JITTER;
    offY = (Math.random() - 0.5) * JITTER;
  }, INTERVAL);
});

area.addEventListener('mouseleave', function () {
  clearInterval(glitchTimer);
  offX = 0; offY = 0;
  dot.style.opacity = '0';
  ring.style.opacity = '0';
});

function tick() {
  ringX += (mouseX - ringX) * SMOOTH;
  ringY += (mouseY - ringY) * SMOOTH;
  // Dot and ring are shoved in opposite directions, plus a skew on the ring
  dot.style.left = (mouseX - offX) + 'px';
  dot.style.top = (mouseY - offY) + 'px';
  ring.style.left = (ringX + offX) + 'px';
  ring.style.top = (ringY + offY) + 'px';
  ring.style.transform = 'translate(-50%, -50%) skew(' + offX + 'deg)';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 10. Arrow Rotate ──────────────────────────────────
  arrow: {
    html: `<div class="arrow-area" id="arrowArea">
  <h2>Direction</h2>
  <div class="cursor-arrow" id="cursorArrow"></div>
</div>`,
    css: `.arrow-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

/* CSS triangle pointing up; JS rotates it toward the movement direction */
.cursor-arrow {
  position: absolute;
  top: 0; left: 0;
  width: 0; height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 20px solid #7c5cff;
  pointer-events: none;
  transform-origin: center;
  opacity: 0;
}`,
    js: `var area = document.getElementById('arrowArea');
var arrow = document.getElementById('cursorArrow');
var MIN_MOVE = 3;   // px — ignore sub-pixel jitter
var TURN = 0.25;    // rotation smoothing factor

var lastX = 0, lastY = 0;
var angle = 0;        // smoothed angle actually rendered
var targetAngle = 0;  // latest raw movement angle

area.addEventListener('mouseenter', function (e) {
  lastX = e.clientX;
  lastY = e.clientY;
  angle = targetAngle;
  arrow.style.opacity = '1';
});
area.addEventListener('mouseleave', function () {
  arrow.style.opacity = '0';
});

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var dx = e.clientX - lastX;
  var dy = e.clientY - lastY;
  if (Math.sqrt(dx * dx + dy * dy) > MIN_MOVE) {
    targetAngle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    lastX = e.clientX;
    lastY = e.clientY;
  }
  arrow.style.left = (e.clientX - rect.left) + 'px';
  arrow.style.top = (e.clientY - rect.top) + 'px';
});

function tick() {
  // Rotate along the shortest path so diagonals don't spin the long way round
  var diff = targetAngle - angle;
  diff = ((diff + 180) % 360 + 360) % 360 - 180;
  angle += diff * TURN;
  arrow.style.transform = 'translate(-50%, -50%) rotate(' + angle + 'deg)';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 11. Image Trail ───────────────────────────────────
  imgTrail: {
    html: `<div class="img-trail-area" id="imgTrailArea">
  <h2>Image Trail</h2>
</div>`,
    css: `.img-trail-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  font-family: sans-serif;
}

.trail-img {
  position: absolute;
  width: 80px; height: 60px;
  object-fit: cover;
  pointer-events: none;
  opacity: 0;
  border-radius: 4px;
  transition: opacity 0.3s, transform 0.3s;
}`,
    js: `var area = document.getElementById('imgTrailArea');
var IMG_SRC = 'https://picsum.photos/id/10/80/60';
var SPAWN_MS = 100; // min ms between spawned images
var SHOW_MS = 500;  // how long each image stays visible

var lastTime = 0;

area.addEventListener('mousemove', function (e) {
  var now = Date.now();
  if (now - lastTime < SPAWN_MS) return; // limit spawn rate
  lastTime = now;

  var rect = area.getBoundingClientRect();
  var img = document.createElement('img');
  img.src = IMG_SRC;
  img.className = 'trail-img';
  img.style.left = (e.clientX - rect.left) + 'px';
  img.style.top = (e.clientY - rect.top) + 'px';
  img.style.transform = 'translate(-50%, -50%) scale(0.5)';
  area.appendChild(img);

  requestAnimationFrame(function () {
    img.style.opacity = '0.8';
    img.style.transform = 'translate(-50%, -50%) scale(1)';
  });

  setTimeout(function () {
    img.style.opacity = '0';
    img.style.transform = 'translate(-50%, -50%) scale(0.5)';
    setTimeout(function () { img.remove(); }, 300);
  }, SHOW_MS);
});`
  },

  // ── 12. Zoom Lens ─────────────────────────────────────
  zoom: {
    html: `<div class="zoom-area" id="zoomArea">
  <img src="https://picsum.photos/id/50/300/200" alt="Zoom">
  <div class="zoom-lens" id="zoomLens"></div>
</div>`,
    css: `.zoom-area {
  position: relative;
  height: 240px;
  overflow: hidden;
  cursor: none;
}

.zoom-area img {
  width: 100%; height: 100%;
  object-fit: cover;
}

.zoom-lens {
  position: absolute;
  width: 100px; height: 100px;
  border-radius: 50%;
  border: 2px solid #fff;
  /* Same image as the area, blown up to act as the magnified view */
  background-image: url('https://picsum.photos/id/50/300/200');
  background-size: 300% 200%;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0);
  transition: opacity 0.2s, transform 0.2s;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
}`,
    js: `var area = document.getElementById('zoomArea');
var lens = document.getElementById('zoomLens');

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  lens.style.left = x + 'px';
  lens.style.top = y + 'px';

  // Pan the magnified background to the point under the lens
  var bgX = (x / rect.width) * 100;
  var bgY = (y / rect.height) * 100;
  lens.style.backgroundPosition = bgX + '% ' + bgY + '%';
});

area.addEventListener('mouseenter', function () {
  lens.style.opacity = '1';
  lens.style.transform = 'translate(-50%, -50%) scale(1)';
});

area.addEventListener('mouseleave', function () {
  lens.style.opacity = '0';
  lens.style.transform = 'translate(-50%, -50%) scale(0)';
});`
  },

  // ── 13. Emoji Cursor ──────────────────────────────────
  emoji: {
    html: `<div class="emoji-area" id="emojiArea" data-emoji="✨">
  <h2>Sparkle</h2>
</div>`,
    css: `.emoji-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.emoji-cursor {
  position: absolute;
  font-size: 40px;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.2s;
}`,
    js: `var area = document.getElementById('emojiArea');

var emojiEl = document.createElement('div');
emojiEl.className = 'emoji-cursor';
emojiEl.textContent = area.dataset.emoji;
area.appendChild(emojiEl);

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  emojiEl.style.left = (e.clientX - rect.left) + 'px';
  emojiEl.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mouseenter', function () { emojiEl.style.opacity = '1'; });
area.addEventListener('mouseleave', function () { emojiEl.style.opacity = '0'; });`
  },

  // ── 14. Ripple Click ──────────────────────────────────
  ripple: {
    html: `<div class="ripple-area" id="rippleArea">
  <h2>Click Me</h2>
</div>`,
    css: `.ripple-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  font-family: sans-serif;
}

.ripple-ring {
  position: absolute;
  border: 2px solid #7c5cff;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
}`,
    js: `var area = document.getElementById('rippleArea');
var MAX_SIZE = 200; // px — ripple diameter at the end
var DURATION = 600; // ms

area.addEventListener('click', function (e) {
  var rect = area.getBoundingClientRect();
  var rip = document.createElement('div');
  rip.className = 'ripple-ring';
  rip.style.left = (e.clientX - rect.left) + 'px';
  rip.style.top = (e.clientY - rect.top) + 'px';
  area.appendChild(rip);

  rip.animate([
    { width: '10px', height: '10px', opacity: 1 },
    { width: MAX_SIZE + 'px', height: MAX_SIZE + 'px', opacity: 0 }
  ], { duration: DURATION, easing: 'ease-out' }).onfinish = function () {
    rip.remove();
  };
});`
  },

  // ── 15. Elastic Line ──────────────────────────────────
  elasticLine: {
    html: `<div class="elastic-line-area" id="elasticArea">
  <svg class="elastic-svg" width="100%" height="100%">
    <path id="elasticPath" d="M0 100 Q 150 100 300 100" stroke="#fff" fill="none" stroke-width="2"/>
  </svg>
</div>`,
    css: `.elastic-line-area {
  position: relative;
  height: 200px;
  background: #12121a;
  overflow: hidden;
}

.elastic-svg { pointer-events: none; }`,
    js: `var area = document.getElementById('elasticArea');
var path = document.getElementById('elasticPath');
var LINE_Y = 100; // px — the line's resting height

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  // The cursor is the quadratic control point, bending the line toward it
  path.setAttribute('d', 'M0 ' + LINE_Y + ' Q ' + x + ' ' + y + ' ' + rect.width + ' ' + LINE_Y);
});

area.addEventListener('mouseleave', function () {
  var w = area.offsetWidth;
  path.setAttribute('d', 'M0 ' + LINE_Y + ' Q ' + (w / 2) + ' ' + LINE_Y + ' ' + w + ' ' + LINE_Y);
});`
  },

  // ── 16. Noise Aura ────────────────────────────────────
  noise: {
    html: `<div class="noise-area" id="noiseArea">
  <h2>Noise</h2>
</div>`,
    css: `.noise-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.noise-canvas {
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.2s;
  border-radius: 50%;
}`,
    js: `var area = document.getElementById('noiseArea');
var SIZE = 120; // px — aura canvas size
var R = SIZE / 2;

var canvas = document.createElement('canvas');
canvas.width = SIZE;
canvas.height = SIZE;
canvas.className = 'noise-canvas';
area.appendChild(canvas);
var ctx = canvas.getContext('2d');
var noiseOn = false;

function drawNoise() {
  var imgData = ctx.createImageData(SIZE, SIZE);
  var d = imgData.data;
  for (var i = 0; i < d.length; i += 4) {
    var px = (i / 4) % SIZE - R;
    var py = Math.floor(i / 4 / SIZE) - R;
    var dist = Math.sqrt(px * px + py * py);
    if (dist > R) continue; // circular mask
    var v = Math.random() * 255;
    var alpha = Math.max(0, 1 - dist / R) * 180; // fade toward the edge
    d[i] = v; d[i + 1] = v; d[i + 2] = v;
    d[i + 3] = Math.random() > 0.6 ? alpha : 0;
  }
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.putImageData(imgData, 0, 0);
  if (noiseOn) requestAnimationFrame(drawNoise);
}

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  canvas.style.left = (e.clientX - rect.left) + 'px';
  canvas.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mouseenter', function () {
  noiseOn = true;
  canvas.style.opacity = '1';
  drawNoise();
});
area.addEventListener('mouseleave', function () {
  noiseOn = false;
  canvas.style.opacity = '0';
});`
  },

  // ── 17. Video Cursor ──────────────────────────────────
  video: {
    html: `<div class="video-cursor-area" id="videoArea">
  <h2>Video Hover</h2>
</div>`,
    css: `.video-cursor-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
}

.video-float {
  position: absolute;
  width: 120px; height: 120px;
  border-radius: 50%;
  overflow: hidden;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0);
  transition: transform 0.3s;
  border: 2px solid #7c5cff;
}

.video-float video {
  width: 100%; height: 100%;
  object-fit: cover;
}`,
    js: `var area = document.getElementById('videoArea');
var VIDEO_SRC = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

var videoFloat = document.createElement('div');
videoFloat.className = 'video-float';
var v = document.createElement('video');
v.src = VIDEO_SRC;
v.loop = true;
v.muted = true;
v.playsInline = true;
videoFloat.appendChild(v);
area.appendChild(videoFloat);

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  videoFloat.style.left = (e.clientX - rect.left) + 'px';
  videoFloat.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mouseenter', function () {
  videoFloat.style.transform = 'translate(-50%, -50%) scale(1)';
  v.play();
});
area.addEventListener('mouseleave', function () {
  videoFloat.style.transform = 'translate(-50%, -50%) scale(0)';
  v.pause();
});`
  },

  // ── 18. Perspective Tilt ──────────────────────────────
  perspective: {
    html: `<div class="perspective-area" id="perspectiveArea">
  <div class="tilt-plane" id="tiltPlane"></div>
</div>`,
    css: `.perspective-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  perspective: 600px;
}

.tilt-plane {
  width: 100px; height: 100px;
  background: linear-gradient(135deg, #7c5cff, #f0f);
  border-radius: 12px;
  will-change: transform;
}`,
    js: `var area = document.getElementById('perspectiveArea');
var plane = document.getElementById('tiltPlane');
var MAX_TILT = 20; // deg at the area's edges

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  var rotY = (x / rect.width - 0.5) * MAX_TILT;
  var rotX = (y / rect.height - 0.5) * MAX_TILT;
  plane.style.transform = 'rotateX(' + (-rotX) + 'deg) rotateY(' + rotY + 'deg)';
});

area.addEventListener('mouseleave', function () {
  plane.style.transform = 'rotateX(0deg) rotateY(0deg)';
});`
  },

  // ── 19. Dot Grid Repel ────────────────────────────────
  dotGrid: {
    html: `<div class="dot-grid-area" id="dotGridArea"></div>`,
    css: `.dot-grid-area {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  grid-template-rows: repeat(8, 1fr);
  height: 240px;
  background: #12121a;
  overflow: hidden;
}

.grid-dot {
  width: 4px; height: 4px;
  background: #555;
  border-radius: 50%;
  margin: auto;
  transition: transform 0.2s ease-out;
}`,
    js: `var area = document.getElementById('dotGridArea');
var COLS = 10, ROWS = 8;
var RANGE = 60;     // px — repel radius
var STRENGTH = 0.5; // push per px inside the radius

for (var i = 0; i < COLS * ROWS; i++) {
  var d = document.createElement('div');
  d.className = 'grid-dot';
  area.appendChild(d);
}
var dots = area.querySelectorAll('.grid-dot');

area.addEventListener('mousemove', function (e) {
  var mx = e.clientX;
  var my = e.clientY;

  dots.forEach(function (dot) {
    var r = dot.getBoundingClientRect();
    var cx = r.left + r.width / 2;
    var cy = r.top + r.height / 2;
    var dist = Math.sqrt(Math.pow(mx - cx, 2) + Math.pow(my - cy, 2));

    if (dist < RANGE) {
      var angle = Math.atan2(my - cy, mx - cx);
      var force = (RANGE - dist) * STRENGTH;
      // Push away from the cursor (negative direction)
      var moveX = Math.cos(angle) * -force;
      var moveY = Math.sin(angle) * -force;
      dot.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
    } else {
      dot.style.transform = 'translate(0, 0)';
    }
  });
});

area.addEventListener('mouseleave', function () {
  dots.forEach(function (d) { d.style.transform = 'translate(0, 0)'; });
});`
  },

  // ── 20. Click Progress ────────────────────────────────
  progress: {
    html: `<div class="progress-area" id="progressArea">
  <h2>Hold Click</h2>
</div>`,
    css: `.progress-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  color: #f0f0f5;
  overflow: hidden;
  cursor: none;
  font-family: sans-serif;
  user-select: none;
}

.progress-canvas {
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.2s;
}`,
    js: `var area = document.getElementById('progressArea');
var SIZE = 60;          // px — canvas size
var FILL_SPEED = 0.02;  // progress per frame while holding
var DRAIN_SPEED = 0.05; // progress per frame when released

var canvas = document.createElement('canvas');
canvas.width = SIZE;
canvas.height = SIZE;
canvas.className = 'progress-canvas';
area.appendChild(canvas);
var ctx = canvas.getContext('2d');
var progress = 0;
var isHolding = false;

function draw() {
  ctx.clearRect(0, 0, SIZE, SIZE);

  // Track ring
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, 25, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Progress arc, starting at 12 o'clock
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, 25, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
  ctx.strokeStyle = '#7c5cff';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (isHolding && progress < 1) {
    progress += FILL_SPEED;
    requestAnimationFrame(draw);
  } else if (!isHolding && progress > 0) {
    progress -= DRAIN_SPEED;
    if (progress < 0) progress = 0;
    requestAnimationFrame(draw);
  }
}

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  canvas.style.left = (e.clientX - rect.left) + 'px';
  canvas.style.top = (e.clientY - rect.top) + 'px';
});
area.addEventListener('mousedown', function () { isHolding = true; draw(); });
area.addEventListener('mouseup', function () { isHolding = false; });
area.addEventListener('mouseenter', function () {
  canvas.style.opacity = '1';
  isHolding = false;
  progress = 0;
  draw();
});
area.addEventListener('mouseleave', function () {
  canvas.style.opacity = '0';
  isHolding = false;
});`
  },

  // ── 21. Particle Sparks ───────────────────────────────
  sparks: {
    html: `<div class="sparks-area" id="sparksArea">
  <h2>Sparks</h2>
  <canvas class="sparks-canvas" id="sparksCanvas"></canvas>
</div>`,
    css: `.sparks-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.sparks-area h2 { color: #333; }

.sparks-canvas {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}`,
    js: `var area = document.getElementById('sparksArea');
var canvas = document.getElementById('sparksCanvas');
var ctx = canvas.getContext('2d');
var SPAWN = 3;        // particles per mousemove event
var GRAVITY = 0.05;
var DECAY = 0.02;     // life lost per frame

var particles = [];

function resize() {
  canvas.width = area.clientWidth;
  canvas.height = area.clientHeight;
}
resize();
window.addEventListener('resize', resize);

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var x = e.clientX - rect.left;
  var y = e.clientY - rect.top;
  for (var i = 0; i < SPAWN; i++) {
    particles.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4 - 1,
      life: 1,
      size: 1 + Math.random() * 2.5,
      hue: 255 + Math.random() * 40 // purple range
    });
  }
});

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(function (p) { return p.life > 0; });
  particles.forEach(function (p) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += GRAVITY;
    p.life -= DECAY;
    if (p.life <= 0) return; // negative radius would throw
    ctx.globalAlpha = p.life;
    ctx.fillStyle = 'hsl(' + p.hue + ', 90%, 70%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(0, p.size * p.life), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 22. Rope Trail ────────────────────────────────────
  rope: {
    html: `<div class="rope-area" id="ropeArea">
  <h2>Rope</h2>
  <svg class="rope-svg" id="ropeSvg"><polyline fill="none" stroke="#7c5cff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points=""/></svg>
</div>`,
    css: `.rope-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.rope-area h2 { color: #333; }

.rope-svg {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}`,
    js: `var area = document.getElementById('ropeArea');
var line = document.querySelector('#ropeSvg polyline');
var SEGMENTS = 18;
// Per-segment lag in ms. Frame-rate independent, so the rope has the same length
// and slack at 60Hz and 144Hz instead of snapping tight on fast displays.
var SEG_TAU = 38;

var pts = [];
for (var i = 0; i < SEGMENTS; i++) pts.push({ x: 0, y: 0 });
var ropeX = 0, ropeY = 0, inside = false;

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  ropeX = e.clientX - rect.left;
  ropeY = e.clientY - rect.top;
  if (!inside) {
    // Snap the whole rope to the entry point to avoid a whip from (0,0)
    pts.forEach(function (p) { p.x = ropeX; p.y = ropeY; });
    inside = true;
  }
});
area.addEventListener('mouseleave', function () { inside = false; });

var ropeLast = 0;

function tick(now) {
  var dt = ropeLast ? Math.min(now - ropeLast, 64) : 16.7;
  ropeLast = now;
  var a = 1 - Math.exp(-dt / SEG_TAU);

  // Head is pinned to the cursor; each segment chases the one before it,
  // so the rope always trails behind instead of drifting ahead
  pts[0].x = ropeX;
  pts[0].y = ropeY;
  for (var i = 1; i < SEGMENTS; i++) {
    pts[i].x += (pts[i - 1].x - pts[i].x) * a;
    pts[i].y += (pts[i - 1].y - pts[i].y) * a;
  }
  line.setAttribute('points', pts.map(function (p) {
    return p.x.toFixed(1) + ',' + p.y.toFixed(1);
  }).join(' '));
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 23. Particle Network ──────────────────────────────
  particleNetwork: {
    html: `<div class="net-area" id="netArea">
  <h2>Network</h2>
  <canvas class="net-canvas" id="netCanvas"></canvas>
</div>`,
    css: `.net-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.net-area h2 { color: #333; }

.net-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }`,
    js: `var area = document.getElementById('netArea');
var canvas = document.getElementById('netCanvas');
var ctx = canvas.getContext('2d');
var LINK = 90;   // px — draw a line between particles closer than this
var REPEL = 80;  // px — cursor push radius
var MAX = 90;    // particle cap (clicks add more)
var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var pts = [];
var mouse = null;

function resize() {
  canvas.width = area.clientWidth;
  canvas.height = area.clientHeight;
}
resize();
window.addEventListener('resize', resize);

function add(x, y) {
  if (pts.length >= MAX) pts.shift();
  pts.push({ x: x, y: y, vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7 });
}

// Scale the count with the area so the density looks the same at any size
var count = Math.min(70, Math.round(canvas.width * canvas.height / 1500));
for (var i = 0; i < count; i++) add(Math.random() * canvas.width, Math.random() * canvas.height);

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
});
area.addEventListener('mouseleave', function () { mouse = null; });
area.addEventListener('click', function (e) {
  var r = area.getBoundingClientRect();
  for (var n = 0; n < 4; n++) {
    add(e.clientX - r.left + (Math.random() - 0.5) * 30, e.clientY - r.top + (Math.random() - 0.5) * 30);
  }
});

function tick() {
  var w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  for (var i = 0; i < pts.length; i++) {
    var p = pts[i];
    if (!still) { p.x += p.vx; p.y += p.vy; }
    if (mouse) {
      var dx = p.x - mouse.x, dy = p.y - mouse.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < REPEL && d > 0.01) {
        var push = (REPEL - d) * 0.08;
        p.x += dx / d * push;
        p.y += dy / d * push;
      }
    }
    // Wrap around the edges
    if (p.x < 0) p.x += w; else if (p.x > w) p.x -= w;
    if (p.y < 0) p.y += h; else if (p.y > h) p.y -= h;
  }

  // Links: closer pairs get a stronger line
  for (var a = 0; a < pts.length; a++) {
    for (var b = a + 1; b < pts.length; b++) {
      var lx = pts[a].x - pts[b].x, ly = pts[a].y - pts[b].y;
      var dist = Math.sqrt(lx * lx + ly * ly);
      if (dist < LINK) {
        ctx.strokeStyle = 'rgba(124, 92, 255, ' + ((1 - dist / LINK) * 0.6).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.stroke();
      }
    }
  }

  ctx.fillStyle = '#b9a8ff';
  for (var k = 0; k < pts.length; k++) {
    ctx.beginPath();
    ctx.arc(pts[k].x, pts[k].y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 24. Gooey Blob Cursor ─────────────────────────────
  gooeyCursor: {
    html: `<div class="goo-cursor-area" id="gooArea">
  <h2>Gooey</h2>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="gooCursorFilter" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
    </filter>
  </svg>
  <div class="goo-layer" id="gooLayer">
    <span class="goo-blob"></span><span class="goo-blob"></span><span class="goo-blob"></span><span class="goo-blob"></span><span class="goo-blob"></span>
  </div>
</div>`,
    css: `.goo-cursor-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.goo-cursor-area h2 { color: #333; }

.goo-layer {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  filter: url(#gooCursorFilter);
  pointer-events: none;
}

.goo-blob {
  position: absolute;
  left: -100px;
  top: -100px;
  border-radius: 50%;
  background: #7c5cff;
}`,
    js: `var area = document.getElementById('gooArea');
var layer = document.getElementById('gooLayer');
var blobs = layer.querySelectorAll('.goo-blob');
var SIZES = [46, 36, 28, 20, 14]; // px, head to tail
var TAU = 55;                     // ms of lag per link in the chain

// A bare url(#id) breaks when the page has a <base> tag (CodePen previews, some
// extensions), so point at the filter with the page's own absolute URL.
var base = location.href.split('#')[0];
if (/^https?:/.test(base)) layer.style.filter = 'url("' + base + '#gooCursorFilter")';

var pts = [];
for (var i = 0; i < blobs.length; i++) {
  pts.push({ x: -100, y: -100 });
  blobs[i].style.width = blobs[i].style.height = SIZES[i] + 'px';
  blobs[i].style.margin = (-SIZES[i] / 2) + 'px 0 0 ' + (-SIZES[i] / 2) + 'px';
}

var mx = -100, my = -100, inside = false;
area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
  if (!inside) {
    pts.forEach(function (p) { p.x = mx; p.y = my; });
    inside = true;
  }
});
area.addEventListener('mouseleave', function () { inside = false; });

var last = 0;
function tick(now) {
  var dt = last ? Math.min(now - last, 64) : 16.7;
  last = now;
  var a = 1 - Math.exp(-dt / TAU);

  pts[0].x = mx;
  pts[0].y = my;
  for (var i = 1; i < pts.length; i++) {
    pts[i].x += (pts[i - 1].x - pts[i].x) * a;
    pts[i].y += (pts[i - 1].y - pts[i].y) * a;
  }
  // Move with left/top, not transform: transformed children get their own
  // compositor layer and the parent's SVG filter can skip them.
  for (var k = 0; k < blobs.length; k++) {
    blobs[k].style.left = pts[k].x.toFixed(1) + 'px';
    blobs[k].style.top = pts[k].y.toFixed(1) + 'px';
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 25. Pixel Grid Trail ──────────────────────────────
  pixelTrail: {
    html: `<div class="pixel-area" id="pixelArea">
  <h2>Pixels</h2>
  <div class="pixel-grid" id="pixelGrid"></div>
</div>`,
    css: `.pixel-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.pixel-area h2 { color: #333; }

.pixel-grid {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  display: grid;
}`,
    js: `var area = document.getElementById('pixelArea');
var grid = document.getElementById('pixelGrid');
var CELL = 22; // px
var cols = 0, rows = 0, cells = [];

function build() {
  cols = Math.ceil(area.clientWidth / CELL);
  rows = Math.ceil(area.clientHeight / CELL);
  grid.style.gridTemplateColumns = 'repeat(' + cols + ', ' + CELL + 'px)';
  grid.style.gridAutoRows = CELL + 'px';
  grid.innerHTML = '';
  cells = [];
  for (var i = 0; i < cols * rows; i++) {
    var c = document.createElement('span');
    grid.appendChild(c);
    cells.push(c);
  }
}
build();
window.addEventListener('resize', build);

function light(cell, strength) {
  if (!cell) return;
  cell.animate(
    [{ backgroundColor: 'rgba(124, 92, 255, ' + strength + ')' }, { backgroundColor: 'rgba(124, 92, 255, 0)' }],
    { duration: 700, easing: 'ease-out' }
  );
}

var lastIdx = -1;
area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  var cx = Math.floor((e.clientX - r.left) / CELL);
  var cy = Math.floor((e.clientY - r.top) / CELL);
  if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return;
  var idx = cy * cols + cx;
  if (idx === lastIdx) return;
  lastIdx = idx;

  light(cells[idx], 1);
  // Neighbours glow dimmer, which softens the stair-stepping
  if (cx > 0) light(cells[idx - 1], 0.3);
  if (cx < cols - 1) light(cells[idx + 1], 0.3);
  if (cy > 0) light(cells[idx - cols], 0.3);
  if (cy < rows - 1) light(cells[idx + cols], 0.3);
});
area.addEventListener('mouseleave', function () { lastIdx = -1; });`
  },

  // ── 26. Ink Trail ─────────────────────────────────────
  inkTrail: {
    html: `<div class="ink-area" id="inkArea">
  <h2>Ink</h2>
  <canvas class="ink-canvas" id="inkCanvas"></canvas>
</div>`,
    css: `.ink-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.ink-area h2 { color: #333; }

.ink-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }`,
    js: `var area = document.getElementById('inkArea');
var canvas = document.getElementById('inkCanvas');
var ctx = canvas.getContext('2d');
var LIFE = 900; // ms a stroke stays visible
var WIDTH = 9;  // px at its freshest

var pts = [];
var inside = false;

function resize() {
  canvas.width = area.clientWidth;
  canvas.height = area.clientHeight;
}
resize();
window.addEventListener('resize', resize);

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  // The first point after entering starts a new stroke instead of joining the old one
  pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now(), start: !inside });
  inside = true;
});
area.addEventListener('mouseleave', function () { inside = false; });

function tick(now) {
  while (pts.length && now - pts[0].t > LIFE) pts.shift();

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = 'round';
  for (var i = 1; i < pts.length; i++) {
    if (pts[i].start) continue;
    var life = 1 - (now - pts[i].t) / LIFE; // 1 = fresh, 0 = dry
    if (life <= 0) continue;
    ctx.strokeStyle = 'rgba(185, 168, 255, ' + life.toFixed(3) + ')';
    ctx.lineWidth = Math.max(0.5, WIDTH * life);
    ctx.beginPath();
    ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
    ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 27. Contextual Label Cursor ───────────────────────
  labelCursor: {
    html: `<div class="label-area" id="labelArea">
  <div class="label-card" data-label="View">Project</div>
  <div class="label-card" data-label="Drag">Slider</div>
  <div class="label-card" data-label="Play">Video</div>
  <div class="label-cursor" id="labelCursor"><span></span></div>
</div>`,
    css: `.label-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
  gap: 0.75rem;
  cursor: none;
}

.label-card {
  padding: 1.4rem 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  color: #b5b5bd;
  font-size: 0.9rem;
}

.label-cursor {
  position: absolute;
  left: 0;
  top: 0;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: #7c5cff;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  pointer-events: none;
  opacity: 0;
  transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1), height 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              margin 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s;
}

.label-cursor.is-on { opacity: 1; }

.label-cursor.has-label {
  width: 68px;
  height: 68px;
  margin: -34px 0 0 -34px;
}

.label-cursor span { opacity: 0; transition: opacity 0.15s; }
.label-cursor.has-label span { opacity: 1; }`,
    js: `var area = document.getElementById('labelArea');
var cursor = document.getElementById('labelCursor');
var text = cursor.querySelector('span');
var x = 0, y = 0, mx = 0, my = 0, inside = false;

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
  if (!inside) { x = mx; y = my; inside = true; cursor.classList.add('is-on'); }
});
area.addEventListener('mouseleave', function () {
  inside = false;
  cursor.classList.remove('is-on');
});

// Any element with data-label turns the dot into a labelled badge
var targets = area.querySelectorAll('[data-label]');
for (var i = 0; i < targets.length; i++) {
  targets[i].addEventListener('mouseenter', function () {
    text.textContent = this.getAttribute('data-label');
    cursor.classList.add('has-label');
  });
  targets[i].addEventListener('mouseleave', function () {
    cursor.classList.remove('has-label');
  });
}

var last = 0;
function tick(now) {
  var dt = last ? Math.min(now - last, 64) : 16.7;
  last = now;
  var a = 1 - Math.exp(-dt / 60);
  x += (mx - x) * a;
  y += (my - y) * a;
  cursor.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 28. Jelly Cursor ──────────────────────────────────
  jellyCursor: {
    html: `<div class="jelly-area" id="jellyArea">
  <h2>Jelly</h2>
  <div class="jelly-cursor" id="jellyCursor"></div>
</div>`,
    css: `.jelly-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.jelly-area h2 { color: #333; }

.jelly-cursor {
  position: absolute;
  left: 0;
  top: 0;
  width: 32px;
  height: 32px;
  margin: -16px 0 0 -16px;
  border-radius: 50%;
  border: 2px solid #7c5cff;
  background: rgba(124, 92, 255, 0.25);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s;
}

.jelly-area:hover .jelly-cursor { opacity: 1; }`,
    js: `var area = document.getElementById('jellyArea');
var el = document.getElementById('jellyCursor');
var x = 0, y = 0, mx = 0, my = 0, inside = false;
var angle = 0, stretch = 0;

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
  if (!inside) { x = mx; y = my; inside = true; }
});
area.addEventListener('mouseleave', function () { inside = false; });

var last = 0;
function tick(now) {
  var dt = last ? Math.min(now - last, 64) : 16.7;
  last = now;
  var a = 1 - Math.exp(-dt / 90);

  var px = x, py = y;
  x += (mx - x) * a;
  y += (my - y) * a;

  // Speed in px per 60fps frame, so the stretch is the same on any display
  var vx = (x - px) * (16.7 / dt), vy = (y - py) * (16.7 / dt);
  var speed = Math.sqrt(vx * vx + vy * vy);
  if (speed > 0.2) angle = Math.atan2(vy, vx);

  // Stretch along the direction of travel, squash across it
  var target = Math.min(speed * 0.045, 0.7);
  stretch += (target - stretch) * 0.25;

  el.style.transform =
    'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px) ' +
    'rotate(' + angle.toFixed(3) + 'rad) ' +
    'scale(' + (1 + stretch).toFixed(3) + ', ' + (1 - stretch * 0.55).toFixed(3) + ')';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  },

  // ── 29. Eyes Follow ───────────────────────────────────
  eyesFollow: {
    html: `<div class="eyes-area" id="eyesArea">
  <div class="eye"><span class="pupil"></span></div>
  <div class="eye"><span class="pupil"></span></div>
</div>`,
    css: `.eyes-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
  gap: 18px;
}

.eye {
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #f3f3f5;
  animation: eye-blink 5s infinite;
}

.pupil {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 24px;
  height: 24px;
  margin: -12px 0 0 -12px;
  border-radius: 50%;
  background: #12121a;
  transition: transform 0.08s linear;
}

@keyframes eye-blink {
  0%, 94%, 100% { transform: scaleY(1); }
  97% { transform: scaleY(0.08); }
}

@media (prefers-reduced-motion: reduce) {
  .eye { animation: none; }
}`,
    js: `var pupils = document.querySelectorAll('#eyesArea .pupil');
var REACH = 16; // px the pupil can travel from the centre

// Listen on the document so the eyes follow the pointer everywhere
document.addEventListener('mousemove', function (e) {
  for (var i = 0; i < pupils.length; i++) {
    var eye = pupils[i].parentNode.getBoundingClientRect();
    var dx = e.clientX - (eye.left + eye.width / 2);
    var dy = e.clientY - (eye.top + eye.height / 2);
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    // Ease in near the eye, clamp at REACH further away
    var r = Math.min(REACH, d * 0.15);
    pupils[i].style.transform =
      'translate(' + (dx / d * r).toFixed(1) + 'px, ' + (dy / d * r).toFixed(1) + 'px)';
  }
});`
  },

  // ── 30. Crosshair Cursor ──────────────────────────────
  crosshair: {
    html: `<div class="cross-area" id="crossArea">
  <h2>Crosshair</h2>
  <div class="cross-line cross-x" id="crossX"></div>
  <div class="cross-line cross-y" id="crossY"></div>
  <span class="cross-readout" id="crossReadout"></span>
</div>`,
    css: `.cross-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
  cursor: crosshair;
}

.cross-area h2 { color: #333; }

.cross-line {
  position: absolute;
  left: 0;
  top: 0;
  background: rgba(124, 92, 255, 0.7);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s;
}

.cross-x { width: 100%; height: 1px; }
.cross-y { width: 1px; height: 100%; }

.cross-readout {
  position: absolute;
  left: 0;
  top: 0;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(124, 92, 255, 0.18);
  color: #b9a8ff;
  font: 11px/1.4 ui-monospace, Menlo, Consolas, monospace;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s;
}

.cross-area.is-on .cross-line,
.cross-area.is-on .cross-readout { opacity: 1; }`,
    js: `var area = document.getElementById('crossArea');
var lineX = document.getElementById('crossX');
var lineY = document.getElementById('crossY');
var readout = document.getElementById('crossReadout');

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  var x = e.clientX - r.left;
  var y = e.clientY - r.top;
  area.classList.add('is-on');

  lineX.style.transform = 'translateY(' + y + 'px)';
  lineY.style.transform = 'translateX(' + x + 'px)';

  readout.textContent = Math.round(x) + ', ' + Math.round(y);
  // Keep the label inside the area by flipping it to the other side near an edge
  var lx = x > r.width - 80 ? x - readout.offsetWidth - 10 : x + 10;
  var ly = y > r.height - 34 ? y - readout.offsetHeight - 10 : y + 10;
  readout.style.transform = 'translate(' + lx + 'px, ' + ly + 'px)';
});
area.addEventListener('mouseleave', function () { area.classList.remove('is-on'); });`
  },

  // ── 31. Compass Field ─────────────────────────────────
  compassField: {
    html: `<div class="compass-area" id="compassArea">
  <div class="compass-grid" id="compassGrid"></div>
</div>`,
    css: `.compass-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.compass-grid {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  display: grid;
  place-items: center;
}

.compass-needle {
  width: 14px;
  height: 2px;
  border-radius: 1px;
  background: #7c5cff;
  opacity: 0.35;
}`,
    js: `var area = document.getElementById('compassArea');
var grid = document.getElementById('compassGrid');
var SPACING = 28; // px between needles
var NEAR = 160;   // px — needles inside this radius grow and brighten
var needles = [];

function build() {
  var w = area.clientWidth, h = area.clientHeight;
  var cols = Math.max(1, Math.floor(w / SPACING));
  var rows = Math.max(1, Math.floor(h / SPACING));
  grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  grid.style.gridTemplateRows = 'repeat(' + rows + ', 1fr)';
  grid.innerHTML = '';
  needles = [];
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var el = document.createElement('span');
      el.className = 'compass-needle';
      grid.appendChild(el);
      // Cell centres are known from the grid maths, so no layout reads are needed later
      needles.push({ el: el, x: (c + 0.5) * w / cols, y: (r + 0.5) * h / rows });
    }
  }
}
build();
window.addEventListener('resize', build);

area.addEventListener('mousemove', function (e) {
  var rect = area.getBoundingClientRect();
  var mx = e.clientX - rect.left, my = e.clientY - rect.top;
  for (var i = 0; i < needles.length; i++) {
    var n = needles[i];
    var dx = mx - n.x, dy = my - n.y;
    var near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / NEAR);
    n.el.style.transform =
      'rotate(' + Math.atan2(dy, dx).toFixed(2) + 'rad) scaleX(' + (1 + near * 0.8).toFixed(2) + ')';
    n.el.style.opacity = (0.35 + near * 0.65).toFixed(2);
  }
});`
  },

  // ── 32. Comet Trail ───────────────────────────────────
  cometTrail: {
    html: `<div class="comet-area" id="cometArea">
  <h2>Comet</h2>
  <canvas class="comet-canvas" id="cometCanvas"></canvas>
</div>`,
    css: `.comet-area {
  position: relative;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #12121a;
  overflow: hidden;
  font-family: sans-serif;
}

.comet-area h2 { color: #333; }

.comet-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }`,
    js: `var area = document.getElementById('cometArea');
var canvas = document.getElementById('cometCanvas');
var ctx = canvas.getContext('2d');
var LENGTH = 26; // points kept in the tail
var HEAD = 8;    // px radius at the head

var trail = [];
var hx = 0, hy = 0, mx = 0, my = 0, inside = false;

function resize() {
  canvas.width = area.clientWidth;
  canvas.height = area.clientHeight;
}
resize();
window.addEventListener('resize', resize);

area.addEventListener('mousemove', function (e) {
  var r = area.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
  if (!inside) { hx = mx; hy = my; trail = []; inside = true; }
});
area.addEventListener('mouseleave', function () { inside = false; });

var last = 0;
function tick(now) {
  var dt = last ? Math.min(now - last, 64) : 16.7;
  last = now;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (inside) {
    var a = 1 - Math.exp(-dt / 45);
    hx += (mx - hx) * a;
    hy += (my - hy) * a;
    trail.push({ x: hx, y: hy });
    if (trail.length > LENGTH) trail.shift();
  } else if (trail.length) {
    trail.shift(); // pointer left: let the tail drain away
  }

  // Additive blending makes overlapping circles glow brighter toward the head
  ctx.globalCompositeOperation = 'lighter';
  for (var i = 0; i < trail.length; i++) {
    var t = (i + 1) / trail.length; // 0 = tail tip, 1 = head
    var heat = t * t * t;           // only the last few points turn white
    ctx.fillStyle = 'rgba(' +
      Math.round(124 + 131 * heat) + ', ' + Math.round(92 + 163 * heat) + ', 255, ' + (t * 0.55).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(trail[i].x, trail[i].y, 1 + t * HEAD, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
  }
};

// Cursor-only additions. Each entry runs independently.
window.EFFECT_SNIPPETS.targetOutline = {
  "html": "<div class=\"mc-area mc-outline\" id=\"targetOutlineArea\">\n  <div class=\"mc-eyebrow\">MOVE BETWEEN THE SHAPES</div>\n  <div class=\"mc-targets\">\n    <button class=\"mc-target mc-pill\" type=\"button\">Explore <span aria-hidden=\"true\">↗</span></button>\n    <button class=\"mc-target mc-square\" type=\"button\" aria-label=\"Select grid\">▦</button>\n    <button class=\"mc-target mc-circle\" type=\"button\" aria-label=\"Select favourite\">♡</button>\n  </div>\n  <p class=\"mc-status\" aria-live=\"polite\">One cursor. Every contour.</p>\n  <div class=\"mc-outline-ring\" aria-hidden=\"true\"></div>\n</div>",
  "css": "/* Cursor-only additions: targets never move or rearrange. */\n.mc-area { position:relative; height:260px; overflow:hidden; background:#101115; color:#f2f1f7; font-family:Geist,system-ui,sans-serif; }\n.mc-eyebrow { position:absolute; top:22px; left:12px; right:12px; text-align:center; font-size:9px; font-weight:500; letter-spacing:.12em; color:#9695a6; pointer-events:none; }\n.mc-targets { display:flex; height:100%; gap:22px; align-items:center; justify-content:center; padding:20px; }\n.mc-target { background:#1c1d25; color:#ecebf3; border:1px solid #3c3c4b; font:500 14px system-ui,sans-serif; flex-shrink:0; }\n.mc-pill { border-radius:40px; padding:15px 20px; }\n.mc-pill span { margin-left:12px; }\n.mc-square,.mc-circle { width:52px; height:52px; font-size:25px; }\n.mc-square { border-radius:12px; } .mc-circle { border-radius:50%; }\n.mc-target:focus-visible,.mc-anchor:focus-visible { outline:2px solid #c5b5ff; outline-offset:7px; }\n.mc-status { position:absolute; bottom:20px; left:10px; right:10px; text-align:center; font:11px system-ui,sans-serif; color:#a6a4b8; pointer-events:none; margin:0; }\n.mc-outline-ring { position:absolute; top:0; left:0; width:24px; height:24px; border:1.5px solid #bba7ff; box-sizing:border-box; border-radius:50%; pointer-events:none; opacity:0; transition:transform .18s cubic-bezier(.2,.8,.2,1),width .22s,height .22s,border-radius .22s,opacity .12s,background .15s; }\n.mc-outline-ring.is-target { background:#bba7ff0d; }\n.mc-outline-ring.is-pressed { background:#bba7ff30; }\n.mc-active .mc-outline-ring { opacity:1; }\n.mc-snap { background-color:#101115; background-image:radial-gradient(#ffffff19 1px,transparent 1px); background-size:20px 20px; }\n.mc-anchor { position:absolute; width:12px; height:12px; margin:-6px; padding:0; border:1px solid #8d82a6; background:#101115; border-radius:3px; transform:rotate(45deg); transition:background .15s,border-color .15s,box-shadow .15s; }\n.mc-anchor.is-near { border-color:#d6c8ff; box-shadow:0 0 0 5px #bba7ff12; }\n.mc-anchor.is-selected { background:#bba7ff; border-color:#d6c8ff; }\n.mc-tether { position:absolute; inset:0; pointer-events:none; opacity:0; }\n.mc-tether line { stroke:#bba7ff; stroke-width:1; stroke-dasharray:3 4; }\n.mc-snap-cursor { position:absolute; left:0; top:0; width:26px; height:26px; margin:-13px; border:1px solid #a89cbf; border-radius:50%; pointer-events:none; opacity:0; transition:transform .09s ease-out,border-radius .18s,border-color .18s; }\n.mc-snap-cursor span { position:absolute; width:4px; height:4px; background:#e4dbff; border-radius:50%; left:10px; top:10px; }\n.mc-snap-cursor.is-locked { border-radius:6px; border-color:#d2bfff; }\n.mc-active .mc-snap-cursor,.mc-active .mc-tether { opacity:1; }\n@media (hover:hover) and (pointer:fine) { .mc-enabled,.mc-enabled button { cursor:none; } }\nbody:has(.mc-enabled.mc-active) > .custom-cursor,body:has(.mc-enabled.mc-active) > .cursor-follower { visibility:hidden; }\n@media (prefers-reduced-motion:reduce) { .mc-area *, .mc-area *::before { transition:none!important; } }\n@media (max-width:420px) { .mc-targets { gap:16px; } .mc-eyebrow { letter-spacing:.05em; font-size:8px; } }\n",
  "js": "(function () {\n      const area = document.getElementById('targetOutlineArea');\n      if (!area || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;\n      const ring = area.querySelector('.mc-outline-ring');\n      area.classList.add('mc-enabled');\n      function move(e) {\n        const bounds = area.getBoundingClientRect();\n        const target = e.target.closest('.mc-target');\n        let x = e.clientX - bounds.left - 12, y = e.clientY - bounds.top - 12;\n        let width = 24, height = 24, radius = '50%';\n        if (target) {\n          const box = target.getBoundingClientRect();\n          x = box.left - bounds.left - 5; y = box.top - bounds.top - 5;\n          width = box.width + 10; height = box.height + 10;\n          radius = getComputedStyle(target).borderRadius;\n        }\n        ring.style.transform = `translate(${x}px, ${y}px)`;\n        ring.style.width = width + 'px'; ring.style.height = height + 'px';\n        ring.style.borderRadius = radius;\n        ring.classList.toggle('is-target', !!target);\n        area.classList.add('mc-active');\n      }\n      area.addEventListener('pointermove', move);\n      area.addEventListener('pointerleave', () => area.classList.remove('mc-active'));\n      area.addEventListener('pointerdown', () => ring.classList.add('is-pressed'));\n      window.addEventListener('pointerup', () => ring.classList.remove('is-pressed'));\n      area.addEventListener('click', e => {\n        const target = e.target.closest('.mc-target');\n        if (target) area.querySelector('.mc-status').textContent = (target.getAttribute('aria-label') || target.textContent.trim()) + ' selected';\n      });\n    })();"
};
window.EFFECT_SNIPPETS.precisionSnap = {
  "html": "<div class=\"mc-area mc-snap\" id=\"precisionSnapArea\">\n  <div class=\"mc-eyebrow\">MOVE CLOSE TO AN ANCHOR · ALT FOR FREE MOVE</div>\n  <div class=\"mc-anchors\">\n    <button class=\"mc-anchor\" style=\"left:22%;top:42%\" type=\"button\" aria-label=\"Select anchor one\"></button>\n    <button class=\"mc-anchor\" style=\"left:50%;top:62%\" type=\"button\" aria-label=\"Select anchor two\"></button>\n    <button class=\"mc-anchor\" style=\"left:78%;top:38%\" type=\"button\" aria-label=\"Select anchor three\"></button>\n  </div>\n  <svg class=\"mc-tether\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><line /></svg>\n  <div class=\"mc-snap-cursor\" aria-hidden=\"true\"><span></span></div>\n  <p class=\"mc-status\" aria-live=\"polite\">Find an anchor. Feel the lock.</p>\n</div>",
  "css": "/* Cursor-only additions: targets never move or rearrange. */\n.mc-area { position:relative; height:260px; overflow:hidden; background:#101115; color:#f2f1f7; font-family:Geist,system-ui,sans-serif; }\n.mc-eyebrow { position:absolute; top:22px; left:12px; right:12px; text-align:center; font-size:9px; font-weight:500; letter-spacing:.12em; color:#9695a6; pointer-events:none; }\n.mc-targets { display:flex; height:100%; gap:22px; align-items:center; justify-content:center; padding:20px; }\n.mc-target { background:#1c1d25; color:#ecebf3; border:1px solid #3c3c4b; font:500 14px system-ui,sans-serif; flex-shrink:0; }\n.mc-pill { border-radius:40px; padding:15px 20px; }\n.mc-pill span { margin-left:12px; }\n.mc-square,.mc-circle { width:52px; height:52px; font-size:25px; }\n.mc-square { border-radius:12px; } .mc-circle { border-radius:50%; }\n.mc-target:focus-visible,.mc-anchor:focus-visible { outline:2px solid #c5b5ff; outline-offset:7px; }\n.mc-status { position:absolute; bottom:20px; left:10px; right:10px; text-align:center; font:11px system-ui,sans-serif; color:#a6a4b8; pointer-events:none; margin:0; }\n.mc-outline-ring { position:absolute; top:0; left:0; width:24px; height:24px; border:1.5px solid #bba7ff; box-sizing:border-box; border-radius:50%; pointer-events:none; opacity:0; transition:transform .18s cubic-bezier(.2,.8,.2,1),width .22s,height .22s,border-radius .22s,opacity .12s,background .15s; }\n.mc-outline-ring.is-target { background:#bba7ff0d; }\n.mc-outline-ring.is-pressed { background:#bba7ff30; }\n.mc-active .mc-outline-ring { opacity:1; }\n.mc-snap { background-color:#101115; background-image:radial-gradient(#ffffff19 1px,transparent 1px); background-size:20px 20px; }\n.mc-anchor { position:absolute; width:12px; height:12px; margin:-6px; padding:0; border:1px solid #8d82a6; background:#101115; border-radius:3px; transform:rotate(45deg); transition:background .15s,border-color .15s,box-shadow .15s; }\n.mc-anchor.is-near { border-color:#d6c8ff; box-shadow:0 0 0 5px #bba7ff12; }\n.mc-anchor.is-selected { background:#bba7ff; border-color:#d6c8ff; }\n.mc-tether { position:absolute; inset:0; pointer-events:none; opacity:0; }\n.mc-tether line { stroke:#bba7ff; stroke-width:1; stroke-dasharray:3 4; }\n.mc-snap-cursor { position:absolute; left:0; top:0; width:26px; height:26px; margin:-13px; border:1px solid #a89cbf; border-radius:50%; pointer-events:none; opacity:0; transition:transform .09s ease-out,border-radius .18s,border-color .18s; }\n.mc-snap-cursor span { position:absolute; width:4px; height:4px; background:#e4dbff; border-radius:50%; left:10px; top:10px; }\n.mc-snap-cursor.is-locked { border-radius:6px; border-color:#d2bfff; }\n.mc-active .mc-snap-cursor,.mc-active .mc-tether { opacity:1; }\n@media (hover:hover) and (pointer:fine) { .mc-enabled,.mc-enabled button { cursor:none; } }\nbody:has(.mc-enabled.mc-active) > .custom-cursor,body:has(.mc-enabled.mc-active) > .cursor-follower { visibility:hidden; }\n@media (prefers-reduced-motion:reduce) { .mc-area *, .mc-area *::before { transition:none!important; } }\n@media (max-width:420px) { .mc-targets { gap:16px; } .mc-eyebrow { letter-spacing:.05em; font-size:8px; } }\n",
  "js": "(function () {\n      const area = document.getElementById('precisionSnapArea');\n      if (!area) return;\n      const anchors = [...area.querySelectorAll('.mc-anchor')];\n      const status = area.querySelector('.mc-status');\n      // Real buttons also provide keyboard and touch selection.\n      function select(anchor) {\n        anchors.forEach(a => a.classList.toggle('is-selected', a === anchor));\n        status.textContent = anchor.getAttribute('aria-label').replace('Select', '') + ' placed';\n      }\n      anchors.forEach(a => a.addEventListener('click', () => select(a)));\n      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;\n      area.classList.add('mc-enabled');\n      const cursor = area.querySelector('.mc-snap-cursor');\n      const line = area.querySelector('line');\n      let last = null, locked = null, bypass = false;\n      function update() {\n        if (!last) return;\n        const r = area.getBoundingClientRect();\n        const x = last.x - r.left, y = last.y - r.top;\n        let sx = x, sy = y, distance = 48;\n        locked = null;\n        anchors.forEach(a => {\n          const b = a.getBoundingClientRect();\n          const ax = b.left + b.width / 2 - r.left, ay = b.top + b.height / 2 - r.top;\n          const d = Math.hypot(ax - x, ay - y);\n          if (!bypass && d < distance) { distance = d; locked = a; sx = ax; sy = ay; }\n        });\n        anchors.forEach(a => a.classList.toggle('is-near', a === locked));\n        cursor.style.transform = `translate(${sx}px, ${sy}px)`;\n        cursor.classList.toggle('is-locked', !!locked);\n        line.setAttribute('x1', x); line.setAttribute('y1', y);\n        line.setAttribute('x2', sx); line.setAttribute('y2', sy);\n        area.classList.add('mc-active');\n      }\n      area.addEventListener('pointermove', e => { last = { x: e.clientX, y: e.clientY }; bypass = e.altKey; update(); });\n      area.addEventListener('pointerleave', () => {\n        last = null; locked = null; area.classList.remove('mc-active');\n        anchors.forEach(a => a.classList.remove('is-near'));\n      });\n      area.addEventListener('click', e => { if (!e.target.closest('button') && locked) select(locked); });\n      window.addEventListener('keydown', e => { if (e.key === 'Alt') { bypass = true; update(); } });\n      window.addEventListener('keyup', e => { if (e.key === 'Alt') { bypass = false; update(); } });\n      window.addEventListener('blur', () => { bypass = false; last = null; locked = null; area.classList.remove('mc-active'); });\n    })();"
};
