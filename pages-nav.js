/* "Pages" menu in the top bar of every page. To add a page, add one line to PAGES
   and put <details data-pages-nav></details> plus this script in the new file. */
(function () {
  var PAGES = [
    ['index.html', 'Inbox Pro prototype'],
    ['flow-future.html', 'Flow, futuristic'],
    ['home-directions.html', 'Home directions'],
    ['visual-directions.html', 'Visual directions'],
    ['ux-concept-v2.html', 'UX concept'],
    ['magic-moment.html', 'Magic moment']
  ];
  var here = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';

  var css = document.createElement('style');
  css.textContent =
    '.pgnav{position:relative;display:inline-block;vertical-align:middle;justify-self:start;font-size:12.5px;font-weight:500;font-stretch:100%;line-height:1.3}' +
    '.pgnav summary{list-style:none;cursor:pointer}' +
    '.pgnav .pgbtn{display:inline-block;color:inherit;border:1px solid currentColor;border-radius:999px;padding:2px 9px;font-size:12px;line-height:1.2;white-space:nowrap}' +
    '.pgnav .dv-id::after{content:"▾";position:absolute;left:calc(100% + 3px)}' +
    '.pgnav summary::-webkit-details-marker{display:none}' +
    '.pgnav nav{position:absolute;z-index:9999;top:calc(100% + 6px);left:0;min-width:210px;padding:6px;border-radius:12px;border:1px solid #2A3658;background:#131A2A;box-shadow:0 12px 32px rgba(0,0,0,.35)}' +
    '.pgnav nav a{display:block;padding:8px 10px;border-radius:8px;color:#E9EFFC;text-decoration:none;cursor:pointer}' +
    '.pgnav nav a:hover,.pgnav nav a[aria-current]{background:#24304F}' +
    '.pgnav summary:focus-visible,.pgnav nav a:focus-visible{outline:2px solid #5AA8FF;outline-offset:2px}';
  document.head.appendChild(css);

  document.querySelectorAll('[data-pages-nav]').forEach(function (box) {
    box.className = 'pgnav';
    var button = box.querySelector('summary');
    if (!button) {
      button = document.createElement('summary');
      button.className = 'pgbtn';
      button.textContent = 'Pages ▾';
    }
    var nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'All pages');
    PAGES.forEach(function (p) {
      var a = document.createElement('a');
      a.href = p[0];
      a.textContent = p[1];
      if (p[0] === here + '.html') a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    box.append(button, nav);
    box.addEventListener('toggle', function () { /* keep the menu on screen on phones */
      nav.style.left = '0';
      if (box.open) nav.style.left = Math.min(0, document.documentElement.clientWidth - 10 - nav.getBoundingClientRect().right) + 'px';
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) box.open = false; });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.open = false; button.focus(); } });
  });
})();
