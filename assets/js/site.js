/* Samuel Uchenna — site behaviour.
   No dependencies. The page works fully as static HTML if this never loads,
   and all motion is disabled under prefers-reduced-motion. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── mobile menu ─────────────────────────────────────────────────── */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ── header hairline + sticky contact bar ────────────────────────── */
  var head = document.querySelector('.site-head');
  var hail = document.getElementById('hail');

  /* Dismissal lasts for this page view only. It is deliberately NOT stored:
     a visitor who closes it and reloads expects it back, and a persisted
     dismissal silently removes the site's main call to action. */
  var dismissed = false;

  function onScroll() {
    var y = window.pageYOffset;
    if (head) head.classList.toggle('stuck', y > 12);

    if (hail && !dismissed) {
      /* show once past the hero; hide again over the contact section itself
         so the bar never covers the thing it is pointing at */
      var contact = document.getElementById('contact');
      var past = y > window.innerHeight * 0.7;
      var atTarget = false;
      if (contact) atTarget = contact.getBoundingClientRect().top < window.innerHeight * 0.85;
      hail.classList.toggle('up', past && !atTarget);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (hail) {
    var x = hail.querySelector('.x');
    if (x) x.addEventListener('click', function () {
      dismissed = true;
      hail.classList.remove('up');
    });
    hail.addEventListener('click', function (e) {
      if (e.target.closest('a')) hail.classList.remove('up');
    });
  }

  /* ── scroll reveal ───────────────────────────────────────────────── */
  var rises = document.querySelectorAll('[data-rise]');
  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(rises, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(rises, function (el) { io.observe(el); });

    /* Safety net: a fast flick-scroll can skip the threshold entirely, which
       would leave content permanently invisible. Anything scrolled past that
       never fired is revealed immediately. */
    window.addEventListener('scroll', function () {
      Array.prototype.forEach.call(rises, function (el) {
        if (!el.classList.contains('in') && el.getBoundingClientRect().bottom < window.innerHeight) {
          el.classList.add('in'); io.unobserve(el);
        }
      });
    }, { passive: true });
  }
})();
