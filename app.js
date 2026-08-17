/* Auto Golden Cars — demo interactions. No trackers, no storage, no deps. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky header condense ---------- */
  var hdr = document.getElementById('hdr');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      hdr.classList.toggle('hdr--stuck', window.scrollY > 24);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav (class-driven + [hidden]) ---------- */
  var burger = document.getElementById('burger');
  var mobnav = document.getElementById('mobnav');

  function setNav(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    if (open) { mobnav.removeAttribute('hidden'); }
    else { mobnav.setAttribute('hidden', ''); }
  }
  setNav(false);

  burger.addEventListener('click', function () {
    setNav(burger.getAttribute('aria-expanded') !== 'true');
  });
  mobnav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1000) setNav(false);
  });

  /* ---------- scroll reveal (must always end visible) ---------- */
  var revealables = [].slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var sibs = [].slice.call((el.parentElement || document).children).filter(function (n) {
          return n.classList && n.classList.contains('reveal');
        });
        var i = sibs.indexOf(el);
        el.style.transitionDelay = (i > 0 ? Math.min(i, 5) * 80 : 0) + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    revealables.forEach(function (el) { io.observe(el); });

    /* safety nets: nothing may be left invisible, ever */
    window.addEventListener('load', function () { setTimeout(showAll, 2500); });
    setTimeout(showAll, 6000);
  }

  /* ---------- lightbox ---------- */
  var FRAMES = [
    { src: 'assets/storefront.jpg',       cap: 'واجهة المعرض على شارع الرياض، الخبر الجنوبية' },
    { src: 'assets/showroom-cayenne.jpg', cap: 'بورشه كايين — داخل صالة العرض' },
    { src: 'assets/cls400.jpg',           cap: 'مرسيدس CLS 400 بلون شمبانيا' },
    { src: 'assets/mazda6.jpg',           cap: 'مازدا ٦ حمراء بجنوط سوداء' },
    { src: 'assets/mercedes-c.jpg',       cap: 'مرسيدس الفئة C سوداء' }
  ];

  var lb = document.getElementById('lb');
  var lbFig = document.getElementById('lbFig');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbImg = null;                       /* built on first open, so the page
                                             never ships an empty-src <img> */
  var idx = 0;
  var opener = null;

  function paint(i) {
    if (!lbImg) {
      lbImg = document.createElement('img');
      lbImg.setAttribute('decoding', 'async');
      lbFig.insertBefore(lbImg, lbCap);
    }
    idx = (i + FRAMES.length) % FRAMES.length;
    lbImg.src = FRAMES[idx].src;
    lbImg.alt = FRAMES[idx].cap;
    lbCap.textContent = FRAMES[idx].cap;
  }

  function openLb(i, from) {
    opener = from || null;
    paint(i);
    lb.removeAttribute('hidden');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (opener) { opener.focus(); opener = null; }
  }

  document.querySelectorAll('[data-lb]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLb(parseInt(btn.getAttribute('data-lb'), 10), btn);
    });
  });

  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', function () { paint(idx - 1); });
  lbNext.addEventListener('click', function () { paint(idx + 1); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('lb__fig')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') paint(idx - 1);
    else if (e.key === 'ArrowLeft') paint(idx + 1);
    else if (e.key === 'Tab') { e.preventDefault(); lbClose.focus(); }
  });
})();
