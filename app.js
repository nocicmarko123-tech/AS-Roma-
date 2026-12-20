/* Small behaviour layer for the rebuilt AS Roma site (no frameworks). */
(function () {
  'use strict';

  /* ---- hero carousel: fade between slides + indicator buttons ---- */
  document.querySelectorAll('.asr-hero-slider-wrapper').forEach(function (hero) {
    var slides = hero.querySelectorAll('.asr-hero-slide-item');
    var dots = hero.querySelectorAll('.carousel-indicator button');
    if (slides.length < 2) return;
    var i = 0;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
      dots.forEach(function (d, k) { d.classList.toggle('active', k === i); });
    }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
    var left = hero.querySelector('.carousel-arrow-left');
    var right = hero.querySelector('.carousel-arrow-right');
    if (left) left.addEventListener('click', function (e) { e.preventDefault(); show(i - 1); });
    if (right) right.addEventListener('click', function (e) { e.preventDefault(); show(i + 1); });
    setInterval(function () { show(i + 1); }, 6000);
  });

  /* ---- generic tab switcher: Nth button owns Nth panel ---- */
  function tabs(buttonSel, panelSel, activeClass) {
    var buttons = document.querySelectorAll(buttonSel);
    var panels = document.querySelectorAll(panelSel);
    buttons.forEach(function (b, k) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.remove(activeClass); x.setAttribute('aria-expanded', 'false'); });
        b.classList.add(activeClass);
        b.setAttribute('aria-expanded', 'true');
        panels.forEach(function (p, j) { p.classList.toggle(activeClass, j === k); });
      });
    });
  }
  tabs('.asr-shop__tab', '.asr-shop-slider', 'active');
  tabs('.asr-department-listing_tab', '.asr-department-listing-content_tab-content', 'active');
  tabs('.asr-latest-articles__tab', '.asr-latest-articles__main-wrapper', 'active');

  /* ---- players: click a portrait to show that player's detail card ---- */
  ['Men', 'Women'].forEach(function (key) {
    var wrap = document.querySelector('#slider-' + key);
    if (!wrap) return;
    var thumbs = wrap.querySelectorAll('.asr-department-listing_players-slider_container');
    var tab = document.querySelector('.asr-department-listing-content_tab-content[data-tab-id="' + wrap.getAttribute('data-tab-id') + '"]');
    var lists = document.querySelectorAll('.asr-department-listing_single-item_wrapper');
    var blocks = null;
    lists.forEach(function (l) {
      if (l.getAttribute('data-list-key') === wrap.getAttribute('data-tab-id')) blocks = l.querySelectorAll('.asr-department-listing_single-item_wrapper-block');
    });
    thumbs.forEach(function (t, k) {
      t.addEventListener('click', function () {
        thumbs.forEach(function (x, j) { x.classList.toggle('active', j === k); });
        if (blocks) blocks.forEach(function (b, j) { b.classList.toggle('active', j === k); });
      });
    });
  });

  /* ---- mobile hamburger: toggles the fullscreen menu ---- */
  var burger = document.getElementById('menu-checkbox');
  var menu = document.querySelector('.asr-header-container');
  if (burger && menu) {
    burger.addEventListener('change', function () {
      menu.classList.toggle('menu-open', burger.checked);
    });
  }

  /* ---- desktop mega menu: open on hover / focus ---- */
  document.querySelectorAll('.asr-header__primary-menu-item').forEach(function (item) {
    var link = item.querySelector('.asr-header__primary-menu__link');
    if (!link) return;
    var open = function () { item.classList.add('open'); };
    var close = function () { item.classList.remove('open'); };
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
    link.addEventListener('focus', open);
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  });
})();
