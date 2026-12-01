/* ==========================================================================
   John P. Freeman Portfolio — site behaviour
   1. Desktop: links that don't fit in the top bar move into a "More" menu
   2. Phones/tablets: hamburger button opens the slide-in drawer
   3. Home page: header turns solid once you scroll past the banner
   No libraries. To add a page, add one <li> to the nav list in each HTML page.
   ========================================================================== */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var nav = document.querySelector('.site-nav');
  var list = nav.querySelector('.site-nav__list');
  var toggle = document.querySelector('.nav-toggle');
  var scrim = document.querySelector('.nav-scrim');
  var title = document.querySelector('.site-title');
  var mobile = window.matchMedia('(max-width: 767px)');

  /* ---- "More" menu ------------------------------------------------------ */
  var items = Array.prototype.slice.call(list.children);   // the real nav links, in order

  var more = document.createElement('li');
  more.className = 'site-nav__item nav-more';
  more.hidden = true;
  more.innerHTML =
    '<button type="button" class="site-nav__link nav-more__toggle" aria-expanded="false" aria-haspopup="true">' +
      'More<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>' +
    '</button>' +
    '<ul class="nav-more__menu"></ul>';
  list.appendChild(more);
  var moreButton = more.querySelector('button');
  var moreMenu = more.querySelector('.nav-more__menu');

  function closeMore() {
    more.classList.remove('is-open');
    moreButton.setAttribute('aria-expanded', 'false');
  }
  function openMore() {
    more.classList.add('is-open');
    moreButton.setAttribute('aria-expanded', 'true');
    // Right-align the menu with the button, but keep it on screen.
    var m = more.getBoundingClientRect();
    var w = moreMenu.offsetWidth;
    var left = Math.max(8 - m.left, Math.min(m.width - w, window.innerWidth - 8 - w - m.left));
    moreMenu.style.left = left + 'px';
  }
  moreButton.addEventListener('click', function (e) {
    e.stopPropagation();
    more.classList.contains('is-open') ? closeMore() : openMore();
  });
  document.addEventListener('click', function (e) {
    if (!more.contains(e.target)) closeMore();
  });

  function usedWidth() {
    var total = 0;
    Array.prototype.forEach.call(list.children, function (li) {
      if (!li.hidden) total += li.getBoundingClientRect().width;
    });
    return total;
  }

  // Put every link back in the bar, then move trailing links into "More" until the rest fits.
  function layoutNav() {
    closeMore();
    items.forEach(function (li) { list.insertBefore(li, more); });
    more.hidden = true;

    if (!mobile.matches) {
      var available = header.clientWidth - title.offsetWidth - 72;
      var moved = [];
      while (usedWidth() > available && items.length - moved.length > 0) {
        if (more.hidden) more.hidden = false;
        var last = items[items.length - 1 - moved.length];
        moved.push(last);
        moreMenu.insertBefore(last, moreMenu.firstChild);
      }
    }
    nav.classList.add('is-ready');
  }

  /* ---- Mobile drawer ---------------------------------------------------- */
  function setDrawer(open) {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }
  toggle.addEventListener('click', function () {
    setDrawer(!document.body.classList.contains('nav-open'));
  });
  scrim.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setDrawer(false); closeMore(); }
  });

  /* ---- Header turns solid after the banner (home page only) -------------- */
  var banner = document.querySelector('.section--banner');
  function updateHeader() {
    if (!banner) return;
    header.classList.toggle('is-solid', banner.getBoundingClientRect().bottom <= header.offsetHeight);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---- Wire up ------------------------------------------------------------ */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (!mobile.matches) setDrawer(false);
      layoutNav();
      updateHeader();
    }, 60);
  });
  window.addEventListener('load', layoutNav);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutNav);
  layoutNav();
  updateHeader();
})();
