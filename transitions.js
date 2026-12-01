/**
 * Smooth Scroll (Lenis) and Page Transitions
 * Requires lenis.js or lenis-min.js
 */

(function () {
  'use strict';

  var reducedMotion = !!(window.A11Y && window.A11Y.reduced);

  // 0. Nav labels: on the first page of a visit, open the bar for a moment so the
  // icons introduce themselves, then settle back to icons only. Hover, focus and
  // touch are handled in CSS (nav-tooltips.css); this is only the introduction.
  var navBar = document.querySelector('.nav-bar');
  try {
    if (navBar && !reducedMotion && !sessionStorage.getItem('mb-nav-intro')) {
      sessionStorage.setItem('mb-nav-intro', '1');
      setTimeout(function () { navBar.classList.add('is-open'); }, 500);
      setTimeout(function () { navBar.classList.remove('is-open'); }, 3200);
    }
  } catch (e) { /* storage blocked: skip the intro */ }

  // 1. Lenis Smooth Scroll — skip entirely under reduced motion (native scroll)
  if (typeof Lenis !== 'undefined' && !reducedMotion) {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1.1,
      infinite: false,
      smooth: true,
      smoothTouch: false
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // 2. Page Transitions
  const overlay = document.querySelector('.transition-overlay');

  // Fade in content on load
  window.addEventListener('pageshow', (event) => {
    // If coming from back/forward cache, ensure overlay is hidden
    if (event.persisted) {
      overlay.classList.remove('is-active');
    }
  });

  // Intercept link clicks
  const links = document.querySelectorAll('a[href]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (
        link.target === '_blank' ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href === '#' ||
        href === ''
      ) return;

      e.preventDefault();

      // Reduced motion: skip the wipe, navigate immediately
      if (reducedMotion) {
        window.location.href = href;
        return;
      }

      // Trigger exit animation
      overlay.style.transformOrigin = 'bottom';
      overlay.classList.add('is-active');

      setTimeout(() => {
        window.location.href = href;
      }, 600);
    });
  });
})();
