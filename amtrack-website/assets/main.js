/* Robocera — shared interactions (no dependencies) */
(function () {
  'use strict';

  // ── Mobile nav toggle ──────────────────────────────────────────────────
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    header.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { header.classList.remove('open'); });
    });
  }

  // ── Nav shadow once scrolled ────────────────────────────────────────────
  if (header) {
    var onScroll = function () { header.style.boxShadow = window.scrollY > 8 ? '0 6px 24px rgba(14,15,18,.08)' : 'none'; };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Active nav link based on current file ───────────────────────────────
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (here === '') here = 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (href === here || (here === 'index.html' && (href === '' || href === './' || href === 'index.html'))) {
      a.classList.add('active');
    }
  });

  // ── Current year ────────────────────────────────────────────────────────
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ── Reveal-on-scroll (elements + staggered containers) ──────────────────
  var animated = document.querySelectorAll('.reveal, .stagger');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    animated.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    animated.forEach(function (el) { io.observe(el); });
  }
})();
