// Dermaoaks demo site: menu, open-now status, results viewer, treatment search, share link. No tracking, no cookies.
(function () {
  var d = document;

  // phone menu
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('mnav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu'; }
    });
  }

  // open now (Lagos time). Monday to Saturday 10am to 6pm. Sunday is not shown as open until the clinic confirms its hours.
  var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
  var day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  var openDay = day >= 1 && day <= 6, isOpen = openDay && mins >= 600 && mins < 1080;
  var label = isOpen ? 'Open now, until 6pm' : (openDay && mins < 600 ? 'Opens today at 10am' : (day === 6 || day === 0 ? 'Closed now. Book online any time' : 'Opens tomorrow at 10am'));
  d.querySelectorAll('[data-status]').forEach(function (el) {
    el.classList.toggle('on', isOpen);
    var t = el.querySelector('span'); if (t) t.textContent = label;
  });
  var names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  d.querySelectorAll('tr[data-day="' + names[day] + '"]').forEach(function (r) { r.classList.add('today'); });

  // share this page on WhatsApp
  d.querySelectorAll('[data-share]').forEach(function (a) {
    a.href = 'https://wa.me/?text=' + encodeURIComponent('Dermaoaks Aesthetics and Laser Clinic, Ifako Gbagada: ' + location.href.split('#')[0]);
  });

  // results viewer: the big picture is created only when opened
  var items = Array.prototype.slice.call(d.querySelectorAll('.res button'));
  if (items.length) {
    var lb = d.createElement('div');
    lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Before and after picture');
    lb.innerHTML = '<button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">‹</button><button class="n" aria-label="Next">›</button><figure><figcaption></figcaption></figure>';
    d.body.appendChild(lb);
    var fig = lb.querySelector('figure'), cap = lb.querySelector('figcaption'), img = null, at = 0, last = null;
    var show = function (i) {
      at = (i + items.length) % items.length;
      var b = items[at];
      if (img) img.remove();
      img = d.createElement('img');
      img.src = b.getAttribute('data-full'); img.alt = b.getAttribute('data-alt');
      fig.insertBefore(img, cap);
      cap.textContent = b.getAttribute('data-cap');
    };
    var close = function () { lb.classList.remove('open'); if (img) { img.remove(); img = null; } if (last) last.focus(); };
    items.forEach(function (b, i) { b.addEventListener('click', function () { last = b; show(i); lb.classList.add('open'); lb.querySelector('.x').focus(); }); });
    lb.querySelector('.x').addEventListener('click', close);
    lb.querySelector('.p').addEventListener('click', function () { show(at - 1); });
    lb.querySelector('.n').addEventListener('click', function () { show(at + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    d.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
  }

  // treatments page search
  var q = d.getElementById('q');
  if (q) {
    var rows = Array.prototype.slice.call(d.querySelectorAll('.item'));
    var cats = Array.prototype.slice.call(d.querySelectorAll('.menu-cat'));
    var empty = d.querySelector('.empty');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), shown = 0;
      rows.forEach(function (r) {
        var hit = !v || r.getAttribute('data-k').indexOf(v) !== -1;
        r.classList.toggle('hide', !hit); if (hit) shown++;
      });
      cats.forEach(function (c) {
        var any = c.querySelector('.item:not(.hide)') || (!v);
        c.classList.toggle('hide', !any);
      });
      empty.style.display = shown ? 'none' : 'block';
    });
  }
})();
