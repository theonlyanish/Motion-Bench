(function () {
      const area = document.getElementById('targetOutlineArea');
      if (!area || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const ring = area.querySelector('.mc-outline-ring');
      area.classList.add('mc-enabled');
      function move(e) {
        const bounds = area.getBoundingClientRect();
        const target = e.target.closest('.mc-target');
        let x = e.clientX - bounds.left - 12, y = e.clientY - bounds.top - 12;
        let width = 24, height = 24, radius = '50%';
        if (target) {
          const box = target.getBoundingClientRect();
          x = box.left - bounds.left - 5; y = box.top - bounds.top - 5;
          width = box.width + 10; height = box.height + 10;
          radius = getComputedStyle(target).borderRadius;
        }
        ring.style.transform = `translate(${x}px, ${y}px)`;
        ring.style.width = width + 'px'; ring.style.height = height + 'px';
        ring.style.borderRadius = radius;
        ring.classList.toggle('is-target', !!target);
        area.classList.add('mc-active');
      }
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerleave', () => area.classList.remove('mc-active'));
      area.addEventListener('pointerdown', () => ring.classList.add('is-pressed'));
      window.addEventListener('pointerup', () => ring.classList.remove('is-pressed'));
      area.addEventListener('click', e => {
        const target = e.target.closest('.mc-target');
        if (target) area.querySelector('.mc-status').textContent = (target.getAttribute('aria-label') || target.textContent.trim()) + ' selected';
      });
    })();

(function () {
      const area = document.getElementById('precisionSnapArea');
      if (!area) return;
      const anchors = [...area.querySelectorAll('.mc-anchor')];
      const status = area.querySelector('.mc-status');
      // Real buttons also provide keyboard and touch selection.
      function select(anchor) {
        anchors.forEach(a => a.classList.toggle('is-selected', a === anchor));
        status.textContent = anchor.getAttribute('aria-label').replace('Select', '') + ' placed';
      }
      anchors.forEach(a => a.addEventListener('click', () => select(a)));
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      area.classList.add('mc-enabled');
      const cursor = area.querySelector('.mc-snap-cursor');
      const line = area.querySelector('line');
      let last = null, locked = null, bypass = false;
      function update() {
        if (!last) return;
        const r = area.getBoundingClientRect();
        const x = last.x - r.left, y = last.y - r.top;
        let sx = x, sy = y, distance = 48;
        locked = null;
        anchors.forEach(a => {
          const b = a.getBoundingClientRect();
          const ax = b.left + b.width / 2 - r.left, ay = b.top + b.height / 2 - r.top;
          const d = Math.hypot(ax - x, ay - y);
          if (!bypass && d < distance) { distance = d; locked = a; sx = ax; sy = ay; }
        });
        anchors.forEach(a => a.classList.toggle('is-near', a === locked));
        cursor.style.transform = `translate(${sx}px, ${sy}px)`;
        cursor.classList.toggle('is-locked', !!locked);
        line.setAttribute('x1', x); line.setAttribute('y1', y);
        line.setAttribute('x2', sx); line.setAttribute('y2', sy);
        area.classList.add('mc-active');
      }
      area.addEventListener('pointermove', e => { last = { x: e.clientX, y: e.clientY }; bypass = e.altKey; update(); });
      area.addEventListener('pointerleave', () => {
        last = null; locked = null; area.classList.remove('mc-active');
        anchors.forEach(a => a.classList.remove('is-near'));
      });
      area.addEventListener('click', e => { if (!e.target.closest('button') && locked) select(locked); });
      window.addEventListener('keydown', e => { if (e.key === 'Alt') { bypass = true; update(); } });
      window.addEventListener('keyup', e => { if (e.key === 'Alt') { bypass = false; update(); } });
      window.addEventListener('blur', () => { bypass = false; last = null; locked = null; area.classList.remove('mc-active'); });
    })();
