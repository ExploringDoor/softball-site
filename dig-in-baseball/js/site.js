// Menu, footer, the home page, and the one thing the thumb does: Dig. What the inner pages show is in pages.js.
(function () {
  var D = window.DIG, $ = function (s) { return document.querySelector(s); };
  var here = location.pathname.split('/').pop() || 'index.html';

  // ---- header and menu ----
  var links = function (list) {
    return list.map(function (p) { return '<a href="/' + p[1] + '"' + (p[1] === here ? ' aria-current="page"' : '') + '>' + p[0] + '</a>'; }).join('');
  };
  var top = $('#top');
  if (top) {
    top.innerHTML = '<nav class="nav" aria-label="Main">' + links(D.pages.slice(1, here === 'index.html' ? 7 : 6)) + '</nav>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="panel">Menu</button>' +
      '<div class="panel" id="panel" role="dialog" aria-modal="true" aria-label="Menu"><img class="logo-s" src="/img/logo.svg" width="436" height="329" alt="">' +
      '<a class="ring" href="tel:' + D.tel + '">Call<br>' + D.phone.replace(') ', ')<br>') + '</a>' +
      '<button class="x" type="button">Close</button><nav aria-label="All pages">' + links(D.pages) + '</nav>' +
      '<p class="call"><a href="tel:' + D.tel + '">' + D.phone + '</a><br>' + D.address.join('<br>') + '</p></div>';
    var btn = $('.menu-btn'), panel = $('#panel'), x = $('.panel .x');
    var show = function (on) {
      panel.classList.toggle('open', on); btn.setAttribute('aria-expanded', on);
      document.documentElement.style.overflow = on ? 'hidden' : ''; (on ? x : btn).focus({ preventScroll: true });
    };
    btn.onclick = function () { show(true); }; x.onclick = function () { show(false); };
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') show(false);
      if (e.key === 'Tab') {
        var f = panel.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }

  // ---- footer ----
  var foot = $('#foot');
  if (foot) foot.innerHTML = '<a href="tel:' + D.tel + '">' + D.phone + '</a><br><a href="mailto:' + D.email + '">' + D.email + '</a><br>' + D.address.join(', ') +
    '<small>Sample site built for Dig In Baseball by Main Line Web Design. Not the club’s official site.</small>';

  // ---- shared pieces ----
  var H = {
    D: D, $: $, here: here,
    // a photo you find on the way down. Size is known before it loads, so nothing jumps
    find: function (f) {
      return '<section class="layer find' + (f.w > f.h * 1.2 ? ' wide' : '') + '" data-stop="' + f.words + '" style="--g:var(' + f.g + ');--w:' + f.w + ';--r:' + (f.w / f.h).toFixed(4) + (f.c ? ';--c:var(' + f.c + ')' : '') + '"><img loading="lazy" src="img/' + f.img + '" width="' + f.w + '" height="' + f.h + '" alt="' + f.alt + '">' +
        '<div class="rows"><p class="cap">' + f.words + '</p>' + (f.more || '') + (f.link ? '<p><a class="line" href="' + f.link[1] + '">' + f.link[0] + '</a></p>' : '') + '</div></section>';
    },
    // forms send nothing. The form goes away and one plain sentence takes its place
    sample: function (form, words) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var p = document.createElement('p'); p.className = 'sent'; p.tabIndex = -1; p.setAttribute('role', 'status'); p.innerHTML = typeof words === 'function' ? words() : words;
        form.replaceWith(p); var y = p.getBoundingClientRect().top + scrollY - 120; scrollTo(0, Math.max(0, y)); p.focus({ preventScroll: true });
      });
    },
    // a second fast tap must not undo the first one
    once: function (fn) { var t = 0, was; return function (e) { var n = Date.now(), b = e.target.closest('button,a,label'); if (b === was && n - t < 450) return; t = n; was = b; fn.call(this, e); }; }
  };

  // ---- home: the winter nights ----
  var week = $('#week');
  if (week) week.innerHTML = D.programs.filter(function (w) { return !w.showcase; }).map(function (w, i) {
    return '<li' + (i === 2 ? ' data-stop="Tuesdays and Thursdays"' : '') + '><strong class="d">' + w.day.replace(' ', ' <br>') + ' <small>' + w.time.split(' ')[0] + ' PM</small></strong><b>' + w.what + '</b><span>With ' + w.with + '</span><span>' +
      w.ages + ', ' + w.dates.replace(/ (\d)/g, '\u00a0$1') + '</span><span class="p">' + (w.price ? '$' + w.price : 'Running now') + '</span></li>'; }).join('');

  // ---- home: one layer of ground per college class. The newest two are open, the older ones open when you tap them ----
  var box = $('#classes'), soil = [['--orange', '--ink'], ['--brown'], ['--blue'], ['--clay'], ['--sand', '--ink'], ['--brown-d'], ['--blue'], ['--infield-d'], ['--orange', '--ink'], ['--brown'], ['--clay-d']];
  if (box) {
    var total = D.commits.reduce(function (n, c) { return n + c.players.length; }, 0);
    var look = function (i) { var s = soil[i % soil.length]; return '--g:var(' + s[0] + ')' + (s[1] ? ';--c:var(' + s[1] + ')' : ''); };
    var names = function (c) { return '<ul>' + c.players.map(function (p) { return '<li><b>' + p[0] + '</b> <span>' + p[1] + '</span></li>'; }).join('') + '</ul>'; };
    box.innerHTML = D.commits.slice(0, 2).map(function (c, i) {
      var n = c.players.length;
      return '<section class="layer cls' + (n > 9 ? ' many' : '') + '" data-stop="Class of ' + c.year + ', ' + n + ' players" style="' + look(i) + '">' +
        (i ? '' : '<div class="rows lead"><h2>Where they committed to play.</h2><p>Perfect Game lists ' + total + ' of our players who committed to college. Newest on top.</p></div>') +
        '<div class="yr"><h3>' + c.year + '</h3><div class="rows"><p class="n">' + n + ' players</p>' + names(c) + '</div></div></section>';
    }).join('') + H.find(D.finds.name) +
      '<div class="strata" data-stop="The older classes, 2026 to 2018">' + D.commits.slice(2).map(function (c, i) {
        var n = c.players.length;
        return '<section class="layer band" style="' + look(i + 2) + ';--n:' + n + '"><button type="button" aria-expanded="false" aria-controls="b' + c.year + '"><strong>' + c.year + '</strong><span>' + n + ' players</span>' + (i ? '' : '<em>Tap a layer</em>') + '</button><div class="rows many" id="b' + c.year + '" hidden>' + names(c) + '</div></section>';
      }).join('') + '</div>' + H.find(D.finds.upstairs) + H.find(D.finds.plate);
    box.addEventListener('click', H.once(function (e) {
      var b = e.target.closest('.band button'); if (!b) return;
      var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); b.nextElementSibling.hidden = !on;
    }));
  }

  // ---- the inner pages ----
  if (window.DIGPAGE) window.DIGPAGE(H);

  // ---- the Menu plate gets out of the way while you scroll down ----
  var plate = $('.menu-btn'), last = scrollY;
  if (plate) addEventListener('scroll', function () {
    var d = scrollY - last; if (Math.abs(d) < 5 && scrollY > 60) return; last = scrollY;
    plate.classList.toggle('away', d > 0 && scrollY > 60);
  }, { passive: true });

  // ---- Dig: one tap, one layer. Tap again on the way down and it goes one deeper, faster ----
  var dig = $('.dig'); if (!dig) return;
  var word = dig.querySelector('span'), where = $('#where');
  var all = function () { return [].slice.call(document.querySelectorAll('[data-stop]')).filter(function (e) { return e.offsetParent; }); }; // read fresh every time: lists get redrawn
  var calm = matchMedia('(prefers-reduced-motion:reduce)');
  [[-64, -22, 13], [-48, -50, 11], [-38, -76, 15], [40, -70, 12], [50, -46, 15], [66, -24, 11], [-78, 2, 9], [80, 0, 10]].forEach(function (p) {
    var i = document.createElement('i'); i.style.setProperty('--x', p[0] + 'px'); i.style.setProperty('--y', p[1] + 'px'); i.style.setProperty('--z', p[2] + 'px'); dig.appendChild(i);
  });
  var y = function (el) { return Math.round(el.getBoundingClientRect().top + scrollY) - 12; }; // leaves the ragged edge of the layer above in view
  var max = function () { return document.documentElement.scrollHeight - innerHeight; };
  var under = function (from) { return all().filter(function (e) { return y(e) > from + 6; })[0]; };
  var atEnd = function () { return scrollY >= max() - 6 || !under(scrollY); };
  var raf = 0, goal = null, speed = 0; // goal: the stop we are falling to, null when standing still
  function stop() { cancelAnimationFrame(raf); goal = null; speed = 0; dig.classList.remove('down'); }
  function land(name, el) {
    stop(); set(); where.textContent = name; if (plate) plate.classList.remove('away'); last = scrollY;
    if (calm.matches || !el) return;
// dirt from the layer you just left, unless it would not show on this one
    var bg = function (e) { return getComputedStyle(e.closest('.layer') || e).backgroundColor; }, L = all(), now = bg(el), from = bg(L[L.indexOf(el) - 1] || $('.hero,.head'));
    dig.style.setProperty('--dirt', from === now || from === 'rgb(26, 67, 155)' ? '#E3A06A' : from);
    dig.classList.remove('go'); void dig.offsetWidth; dig.classList.add('go');
  }
  function drop(to, name, el) {
    cancelAnimationFrame(raf); to = Math.max(0, Math.min(to, max()));
    if (calm.matches) { scrollTo(0, to); return land(name, el); }
    var from = scrollY, way = to - from, t0 = performance.now(), ms = Math.min(460, 190 + Math.abs(way) * .16), v = speed;
    if (v * ms > way && way > 0) ms = Math.max(60, way / v);      // already falling faster than that: keep the speed
    var a = 2 * (way - v * ms) / (ms * ms);
    (function step(t) {
      var s = Math.min(ms, Math.max(0, t - t0)); speed = v + a * s;
      scrollTo(0, s < ms ? from + v * s + a * s * s / 2 : to);     // gathers speed, stops dead
      if (s < ms) raf = requestAnimationFrame(step); else land(name, el);
    })(t0);
  }
  function digOnce(e) {
    e.preventDefault(); dig.classList.remove('go'); dig.classList.add('down');
    if (!goal && atEnd()) { speed = 0; return drop(0, 'Back on top of the ground'); }
    var to = under(goal ? y(goal) : scrollY); if (!to) return;
    goal = to; drop(y(to), to.dataset.stop, to);
  }
  ['wheel', 'touchstart'].forEach(function (e) { addEventListener(e, function (v) { if (!v.target.closest('.dig,[data-dig]')) stop(); }, { passive: true }); });
  [dig].concat([].slice.call(document.querySelectorAll('[data-dig]'))).forEach(function (el) { el.addEventListener('click', digOnce); });
  dig.addEventListener('animationend', function (e) { if (e.target === dig.lastElementChild) dig.classList.remove('go'); });
  var set = function () { var u = atEnd(); if (u === dig.classList.contains('up')) return; dig.classList.toggle('up', u); word.textContent = u ? 'Up' : 'Dig'; dig.setAttribute('aria-label', u ? 'Back up to the top' : 'Dig down one layer'); };
  addEventListener('scroll', set, { passive: true }); set(); H.set = set;
})();
