/* 康恒力 · 作品集 · 交互（无依赖） */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 顶栏加线 ---------- */
  var topbar = document.getElementById('topbar');
  var onScroll = function () {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 导航高亮 ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          sections.forEach(function (s) {
            s.link.classList.toggle('is-active', s.el === entry.target);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach(function (s) { navObserver.observe(s.el); });
  }

  /* 说明：这里刻意不做"滚动到才显示"的入场动画——
     作品集在任何浏览器/微信内置浏览器里都必须一打开就完整可见。 */

  /* ---------- 图片放大 ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImg = lightbox ? lightbox.querySelector('img') : null;
  var lbClose = lightbox ? lightbox.querySelector('.lb-close') : null;
  var lastFocus = null;

  function openLightbox(href, alt) {
    if (!lightbox || !lbImg) return;
    lastFocus = document.activeElement;
    lbImg.src = href;
    lbImg.alt = alt || '';
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('a.zoom'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var img = a.querySelector('img');
      openLightbox(a.getAttribute('href'), img ? img.alt : '');
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target === lbImg || (lbClose && e.target === lbClose)) {
        closeLightbox();
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- 页脚年份 ---------- */
  var stamp = document.querySelector('[data-year]');
  if (stamp) stamp.textContent = new Date().getFullYear();
})();
