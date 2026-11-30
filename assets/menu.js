// Products menu: hover on a pointer, tap on touch, and keyboard-reachable.
(function () {
  var menu = document.querySelector('.menu');
  if (!menu) return;
  var btn = menu.querySelector('.menu-btn');
  var groups = Array.prototype.slice.call(menu.querySelectorAll('.menu-group'));

  function close() {
    menu.classList.remove('open');
    groups.forEach(function (g) { g.classList.remove('open'); });
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open && groups[0]) groups[0].classList.add('open');
  });

  groups.forEach(function (g) {
    g.querySelector('.menu-title').addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !g.classList.contains('open');
      groups.forEach(function (o) { o.classList.remove('open'); });
      g.classList.toggle('open', open);
    });
  });

  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
})();
