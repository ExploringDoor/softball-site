/* Header, menu, footer, and the Duster on the first screen. */
(function () {
  var C = window.CLUB, PAGES = window.PAGES, here = location.pathname.split('/').pop() || 'index.html';
  function el(q) { return document.querySelector(q); }
  var base = document.body.className === 'p-404' ? '/' : '';          // the wrong-town page can answer at any depth
  function cur(u) { return u === here ? ' aria-current="page"' : ''; }
  var logo = '<img src="' + base + 'img/logo-key.svg" width="584" height="130" alt="West Virginia Dusters">';

  var top = el('.top');
  if (top) top.innerHTML = '<a class="logo" href="' + base + 'index.html">' + logo + '</a>' +
    '<nav class="links" aria-label="Pages">' + PAGES.slice(0, 4).map(function (p) { return '<a href="' + base + p[1] + '"' + cur(p[1]) + '>' + p[0] + '</a>'; }).join('') + '</nav>' +
    '<button class="band menu-btn" type="button" aria-haspopup="dialog">Menu</button>';

  var menu = document.createElement('dialog');
  menu.className = 'menu'; menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML = '<div class="bar"><a href="' + base + 'index.html">' + logo + '</a><button class="band menu-btn" type="button">Close</button></div><ol>' +
    PAGES.map(function (p, i) {
      return '<li style="margin-left:' + (9 - i * 1.1).toFixed(1) + '%;width:' + (85 - i * 4.7).toFixed(1) + '%"><a href="' + base + p[1] + '"' + cur(p[1]) + '>' + p[0] + '</a></li>';
    }).join('') + '</ol>';
  document.body.appendChild(menu);
  // the menu and a big photo both close with the phone's back button instead of leaving the page
  window.withBack = function (box) {
    var on = false;
    addEventListener('popstate', function () { if (on) { on = false; box.close(); } });
    function gone() { if (on) { on = false; history.back(); } }
    box.addEventListener('close', gone);                 // the Esc key
    box.shut = function () { box.close(); gone(); };
    return function () { if (box.open) return; box.showModal(); history.pushState({ open: 1 }, ''); on = true; };
  };
  var openMenu = window.withBack(menu);
  if (top) top.querySelector('.menu-btn').onclick = openMenu;
  menu.querySelector('.menu-btn').onclick = menu.shut;
  menu.addEventListener('click', function (e) {          // a page from the menu takes the place of the open menu in the history
    var a = e.target.closest('a');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && a.origin === location.origin) { e.preventDefault(); location.replace(a.href); }
  });

  var foot = el('.foot');
  if (foot) foot.innerHTML = '<div class="who">' + C.phones.map(function (p) { return '<a href="tel:' + p.phone.replace(/-/g, '') + '">' + p.who + ' ' + p.phone + '</a>'; }).join('') +
    '<a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.facebook + '">Facebook</a></div>' +
    '<small>Sample site built for West Virginia Dusters by Main Line Web Design. Not the club\u2019s official site.</small>';

  // From here to there: every table with class fromto. data-rows says how many, all of them if left out.
  [].forEach.call(document.querySelectorAll('.fromto tbody'), function (tb) {
    tb.innerHTML = window.PLAYERS.slice(0, +tb.parentNode.dataset.rows || 99).map(function (p) {
      return '<tr><th scope="row">' + p.town + '<small>' + p.name + '</small></th><td>' + p.to.replace('&', '&amp;') + (p.now ? '<small>' + (p.nowShort || p.now) + '</small>' : '') + '</td></tr>';
    }).join('');
  });

  /* ---- the Duster ---- */
  var btn = el('.duster-btn'); if (!btn) return;
  var svg = btn.querySelector('svg'), stage = svg.querySelector('.stage'), hit = svg.querySelector('.hit');
  var boards = el('.boards'), hero = el('.hero');
  var ride = window.PLAYERS.slice(0, 12), now = 0, d = null, busy = 0, settle = 0, TURNS = 9;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function shape(w, h) {
    if (w >= 900) {
      var gy = h - 138, R = Math.min(w * .27, h * .5), left = 40, lw = Math.min(w * .4, h * .66, 540);   // lw: the logo, same sum as in the css
      return { ground: gy, tip: { x: left + R * .47, y: gy + 20 }, top: { x: left + R, y: 14 + lw * .2226 + R * .14 }, R: R, r0: 5, flare: .24, pow: 2.3, turns: TURNS, e: .14, q: 1.22, bend: -R * .068, sway: -R * .057, minType: 11, steps: 44 };
    }
    var g = h - 116, low = h < 600, wide = w >= 600;   // a short phone gets a slimmer Duster
    if (wide && low) return { ground: g, tip: { x: 60, y: g + 13 }, top: { x: 212, y: 100 }, R: 192, r0: 3, flare: .17, pow: 2.65, turns: TURNS, e: .15, q: 1.2, bend: -26, sway: -11, minType: 8 };   // a phone on its side
    return { ground: g, tip: { x: 46, y: g + 13 }, top: { x: low ? w * .47 : w * .495, y: wide ? 104 + w * .068 : low ? 95 : 98 }, R: w * (low ? .44 : .455), r0: 3, flare: .17, pow: 2.65, turns: TURNS, e: .15, q: 1.2, bend: low ? -26 : -23, sway: low ? -11 : -13, minType: 8 };
  }
  // the town on the sign rides the widest turn, the towns shown before are below it,
  // and one more town sits just over the rim
  function towns() {
    var out = [''], i, n = ride.length;
    for (i = 1; i < TURNS; i++) out.push(ride[(now - (TURNS - 1 - i) + 2 * n) % n].town);
    out.push(ride[(now + 1) % n].town);
    return out;
  }
  function lay() {
    var w = hero.clientWidth, h = hero.clientHeight, o = shape(w, h);
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    hero.style.setProperty('--mouth', o.top.x + 'px');
    if (d) d.remove();
    d = window.Duster.create(stage, o); d.setNames(towns()); d.draw(0);
    hit.setAttribute('d', d.hull());
    var gr = svg.querySelector('.dirt'), k = w >= 900 ? 1.7 : 1, x = o.tip.x, y = o.tip.y;
    gr.setAttribute('y', o.ground);
    svg.querySelector('.ridge').setAttribute('transform', 'translate(0 ' + o.ground + ') scale(' + (w / 375) + ' ' + (w >= 900 ? 1.9 : 1) + ')');
    gr.setAttribute('width', w); gr.setAttribute('height', h - o.ground);
    [].forEach.call(svg.querySelectorAll('.dust'), function (g) { g.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + k + ')'); });
  }
  function sign() {
    var p = ride[now];
    boards.innerHTML = '<strong>' + p.name + '</strong><span>From ' + p.town + ', ' + p.state + '.</span><span>Set down at ' + (p.short || p.to).replace('&', '&amp;') + '.</span>' + (p.now ? '<span>' + p.now + '</span>' : '');
  }
  function go() {
    now = (now + 1) % ride.length;
    cancelAnimationFrame(busy); clearTimeout(settle);
    sign();
    if (still.matches) { d.setNames(towns()); d.draw(0); return; }
    boards.classList.remove('drop'); void boards.offsetWidth; boards.classList.add('drop');
    d.setNames(towns());           // already the new order, drawn one turn higher, then let down
    var t0 = performance.now(), ms = 340;
    (function step(t) {
      var x = Math.max(0, Math.min(1, (t - t0) / ms)), e = 1 - Math.pow(1 - x, 2.2);
      d.draw(1 - e); if (x < 1) busy = requestAnimationFrame(step);
    })(t0);
    settle = setTimeout(function () { cancelAnimationFrame(busy); d.draw(0); }, ms + 60);   // always ends at rest, even on a slow phone
  }
  btn.addEventListener('click', go);
  boards.parentNode.addEventListener('click', go);   // the sign answers too
  lay();
  if (document.fonts && document.fonts.load) document.fonts.load('900 20px Piazzolla').then(lay, function () {});
  var last = innerWidth + 'x' + hero.clientHeight;
  addEventListener('resize', function () { var n = innerWidth + 'x' + hero.clientHeight; if (n !== last) { last = n; lay(); } });
})();
