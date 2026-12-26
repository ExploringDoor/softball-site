// Header, menu, footer and the pile.
(function () {
  var S = window.STIX, P = window.PILE, D = document;
  function $(s, r) { return (r || D).querySelector(s); }
  function el(h) { var d = D.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  var paints = ['k', 'r', 'sc', 'g', 'w', 'pm', 'k', 'r', 's', 'pr'];
  function rule(p) { return '<svg viewBox="0 0 390 8" aria-hidden="true"><use href="#s-shadow" transform="translate(191.2 6.4)" opacity=".3"/><use href="#s-' + p + '" transform="translate(190 3.6)"/></svg>'; }

  // A quick double tap opens a thing once. It never opens and shuts it, or falls through to what just appeared under the thumb.
  var tap = [0, 0, 0];
  D.addEventListener('click', function (e) {
    if (!e.detail || (e.target.closest && e.target.closest('.pile'))) return;
    var again2 = e.timeStamp - tap[0] < 420 && Math.hypot(e.clientX - tap[1], e.clientY - tap[2]) < 30;
    if (again2 && e.target.closest('summary,.menu,.menu-btn,.box,.stage,.years,.thirteen,[data-big]')) { e.preventDefault(); e.stopPropagation(); }
    tap = [e.timeStamp, e.clientX, e.clientY];
  }, true);

  // Anything that covers the page (menu, big picture) can be closed with the phone's back button.
  var over = null, going = false;
  window.OVER = {
    open: function (close) { over = close; going = false; history.pushState({ over: 1 }, ''); },
    shut: function () { if (over && !going) { going = true; history.back(); } }
  };
  addEventListener('popstate', function () { var c = over; over = null; going = false; if (c) c(); });

  /* ---- header and menu ---- */
  if (!$('.defs')) D.body.insertAdjacentHTML('afterbegin', window.STICK.defs());
  var top = $('[data-top]');
  top.className = 'top';
  var badge = '<a class="badge" href="index.html"><img src="img/badge.webp" width="440" height="438" alt="Stix Baseball, home"></a>';
  top.innerHTML = badge +
    '<div class="bar"><nav class="links tag" aria-label="Main"><div>' + S.pages.slice(0, 6).map(function (p) { return '<a href="' + p[0] + '">' + p[1] + '</a>'; }).join('') + '</div></nav>' +
    '<div class="tag menu-btn"><button type="button" aria-haspopup="dialog">Menu</button></div></div>';
  var menu = el('<div class="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>' + badge + '<div class="tag menu-btn"><button type="button">Close</button></div><ul>' +
    S.pages.map(function (p, i) { return '<li><a href="' + p[0] + '">' + p[1] + '</a>' + rule(paints[i % paints.length]) + '</li>'; }).join('') + '</ul></div>');
  D.body.appendChild(menu);
  var openB = $('.menu-btn button', top), closeB = $('.menu-btn button', menu);
  function show(on) { menu.hidden = !on; D.body.style.overflow = on ? 'hidden' : ''; (on ? closeB : openB).focus({ preventScroll: true }); }
  openB.onclick = function () { show(true); window.OVER.open(function () { show(false); }); };
  closeB.onclick = function () { window.OVER.shut(); };
  // going somewhere from the menu takes the place of the open menu, so back lands on the page he came from
  menu.addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); location.replace(a.href); });
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.OVER.shut();
    if (e.key !== 'Tab') return;
    var f = menu.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  /* ---- footer ---- */
  var foot = $('[data-foot]');
  foot.className = 'foot';
  foot.innerHTML = rule('w') + '<nav aria-label="Footer">' + S.pages.filter(function (p) { return /^(teams|tryouts|contact)/.test(p[0]); }).map(function (p) { return '<a href="' + p[0] + '">' + p[1] + '</a>'; }).join('') +
    '<a href="mailto:' + S.club.email + '">' + S.club.email + '</a></nav>' +
    '<small>Sample site built for Texas Stix by Main Line Web Design. Not the club\'s official site.</small>';

  /* ---- the pile ---- */
  var pile = $('.pile'); if (!pile) return;
  var svg = $('svg', pile), card = $('.card', pile), paper = $('.paper', card), link = $('a', card), again = $('.again');
  var spots = {}, up = null, turn = 0, seed = P.seed, shown = 0, spot = null, seen = [];
  P.drop(S.teams, seed).forEach(function (o) { o.el = $('g[data-i="' + o.i + '"]', svg); spots[o.i] = o; });
  function put(o, x, y, t, d) {
    o.el.style.transform = P.tf(x, y, t);
    o.el.firstChild.style.transform = P.sh(t, d);
  }
  function toSvg(cx, cy) { var m = svg.getScreenCTM(); return { x: (cx - m.e) / m.a, y: (cy - m.f) / m.d, k: m.a }; }
  function thin(o, now) {                                        // back to a thin stick
    var b = o.el.querySelector('.big'); if (!b) return;
    o.el.classList.remove('up');
    if (now) { b.remove(); return; }
    b.style.transform = b.dataset.thin; setTimeout(function () { b.remove(); }, 190);
  }
  function draw(where, d) { [].forEach.call(where.querySelectorAll('.string'), function (s) { s.setAttribute('d', d); }); }
  function down() {
    if (!up) return;
    var o = up; up = null;                                       // it lands near where it was, never quite the same
    var s = turn % 2 ? 1 : -1;
    o.t = P.fix(o.t + s * (5 + turn * 7 % 9)); o.x += s * 9; o.y += (turn % 3 - 1) * 7;
    var reach = Math.abs(Math.sin(o.t * Math.PI / 180)) * P.A;
    o.y = Math.min(o.y, P.H - 5 - reach);
    thin(o); put(o, o.x, o.y, o.t, 3.2);
  }
  // The stick comes up out of the pile, turns level and comes close enough to read the name painted on it.
  function lift(i, tapX) {
    down(); turn++;
    var o = spots[i], t = S.teams[i], box = pile.getBoundingClientRect(), W = box.width, wide = W > 700;
    var r = wide ? 23 : 15, point = wide ? 128 : 80, size = wide ? 29 : 18, len = wide ? Math.min(W - 80, 960) : W + 60, left = wide ? (W - len) / 2 : 10;
    thin(o, true);
    svg.appendChild(o.el);                                       // on top first, then it moves
    link.href = 'team.html?t=' + t.slug;
    link.setAttribute('aria-label', 'See the team, ' + t.name);
    $('b', card).textContent = t.name + '. ';
    $('.paper span', card).textContent = t.line;
    card.hidden = false;
    var hint = svg.querySelectorAll('.hint'); [].forEach.call(hint, function (h) { h.remove(); });
    if (again) again.hidden = false;

    var gap = wide ? 34 : 20, w = paper.offsetWidth, h = paper.offsetHeight;
    var y = wide ? box.height * .5 : box.height - h - 7;         // top of the paper
    var level = y - gap - r, at = toSvg(box.left + left, box.top + level), k = at.k;

    var ink = window.STICK.letters(t.stick, r, point); if (/^(sc|p)/.test(t.stick)) ink.x += 16;   // room for the string between the rings and the S
    var NS = 'http://www.w3.org/2000/svg', big = D.createElementNS(NS, 'g');
    big.setAttribute('class', 'big');
    big.innerHTML = '<path class="string under"/><path class="string"/>' + window.STICK.big(t.stick, len, r, point, wide ? 15 : 10, 0, true) +
      '<text fill="' + ink.ink + '" font-size="' + size + '"></text>';
    o.el.appendChild(big);
    var text = $('text', big), words = t.name.split(' '), room, x, spots2 = [], space;
    room = (wide ? len - point : W - left - 12) - ink.x - 8; x = ink.x;
    text.textContent = t.name;
    var full = text.getComputedTextLength(); if (full > room) { size = size * room / full; text.setAttribute('font-size', size.toFixed(2)); }
    text.setAttribute('y', (ink.y + size * .365).toFixed(1));
    // The string never sits inside the name, where it would read as a divider. It hangs on the bare paint before the S, or just past the name.
    text.textContent = ''; space = size * .34;
    var spans = words.map(function (s) { var q = D.createElementNS(NS, 'tspan'); q.textContent = s; text.appendChild(q); var l = q.getComputedTextLength(); q._l = l; return q; });
    spans.forEach(function (q) { q.setAttribute('x', x.toFixed(1)); x += q._l + space; });
    if (left + x + 12 < W - 44) spots2.push(left + x + 12);
    if (left + ink.x - 11 > 40) spots2.push(left + ink.x - 11);
    var thumb = tapX == null ? W * .3 : tapX - box.left;
    spots2.sort(function (a, b) { return wide ? Math.abs(a - W / 2) - Math.abs(b - W / 2) : Math.abs(b - thumb) - Math.abs(a - thumb); });
    var hang = [spots2[0] || W / 2];
    var px = Math.max(wide ? 0 : 10, Math.min(W - w - (wide ? 0 : 10), hang[0] - w / 2)), hole = Math.max(34, Math.min(w - 34, hang[0] - px));
    px = hang[0] - hole;
    // back of the loop, behind the stick; the front of it is in the card
    var hy = r + gap + 14;
    draw(big, 'M' + (hang[0] - left) + ' ' + (-r - 1.5) + 'c5 0 5.5 ' + r + ' 6 ' + 2 * r + 's-1 ' + (gap - 4) + '-6 ' + (hy - r + 1.5 - 4));
    draw(card, 'M0 ' + (-hy - r - 1.5) + 'c-3 0-2.4 ' + r + '-2.6 ' + (2 * r + 2) + 'S-4.5 ' + (-9) + ' 0 0');
    card.style.left = hang[0] + 'px'; card.style.top = y + 14 + 'px';
    card.style.transformOrigin = '0 ' + (-hy - r) + 'px';
    paper.style.left = -hole + 'px'; paper.style.setProperty('--hx', hole + 'px');

    var flat = 'translate(' + -P.A + 'px,0) scale(' + 1 / k + ',';
    big.dataset.thin = flat + (3.2 / r) + ')';
    big.style.transform = big.dataset.thin;
    getComputedStyle(big).transform; getComputedStyle(o.el).transform;
    o.el.classList.add('up');
    put(o, at.x + P.A, at.y, 0, 3.2);
    big.style.transform = flat + 1 / k + ')';
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    up = o; shown = performance.now(); seen.push(i); if (seen.length > 12) seen.shift();
  }
  function nearest(cx, cy) {
    var p = toSvg(cx, cy), best = null, bd = 1e9;
    [].forEach.call(svg.children, function (g) {                  // later in the list is higher in the pile, so ties go to the top one
      var o = spots[g.getAttribute('data-i')]; if (!o || o === up) return;
      var a = o.t * Math.PI / 180, dx = p.x - o.x, dy = p.y - o.y;
      var along = Math.max(-P.A, Math.min(P.A, dx * Math.cos(a) + dy * Math.sin(a)));
      var d = Math.hypot(dx - along * Math.cos(a), dy - along * Math.sin(a));
      d = Math.max(0, d - 3.2) + (seen.indexOf(o.i) < 0 ? 0 : 9);   // one he just had in his hand waits its turn
      if (d <= bd + .01) { bd = d; best = o; }
    });
    return best.i;
  }
  pile.addEventListener('click', function (e) {
    if (e.target.closest('a')) {                                 // tapping on in the same place means another stick, not the link that just slid under the thumb
      var since = performance.now() - shown, same = spot && Math.hypot(e.clientX - spot[0], e.clientY - spot[1]) < 16;
      if (!e.detail || since > 1500 || (since > 500 && !same)) return;
      e.preventDefault(); if (!same) return;
    }
    spot = [e.clientX, e.clientY];
    lift(nearest(e.clientX, e.clientY), e.clientX);
  });
  var walk = -1;
  svg.addEventListener('keydown', function (e) {
    var n = S.teams.length;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); walk = (walk + 1) % n; lift(walk); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); walk = (walk - 1 + n) % n; lift(walk); }
    else if (e.key === 'Escape') { down(); card.hidden = true; }
  });
  if (again) again.onclick = function () {
    if (up) thin(up, true);
    up = null; card.hidden = true; seed = seed + 1;
    pile.classList.add('still');
    var next = P.drop(S.teams, seed);
    next.forEach(function (o, k) {                                // gathered in a fist, straight up
      o.el = spots[o.i].el; thin(o, true); svg.appendChild(o.el);
      put(o, 180 + k * 7 % 23, 90 + k * 5 % 17, -86 + k * 11 % 9, 3.2);
    });
    spots = {}; next.forEach(function (o) { spots[o.i] = o; });
    getComputedStyle(svg.lastChild).transform;
    pile.classList.remove('still'); pile.classList.add('toss');
    next.forEach(function (o, k) { o.el.style.transitionDelay = k * 2 + 'ms'; put(o, o.x, o.y, o.t, 3.2); });
    setTimeout(function () { pile.classList.remove('toss'); next.forEach(function (o) { o.el.style.transitionDelay = ''; }); }, 720);
  };
  var last = innerWidth;
  addEventListener('resize', function () { if (innerWidth === last) return; last = innerWidth; if (up) { down(); card.hidden = true; } });
})();
