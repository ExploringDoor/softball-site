(function () {
  'use strict';
  var G = window.G, C = G.club, page = document.body.dataset.page, arg = document.body.dataset.team || '';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var ls = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['buzz.html', 'The Buzz'], ['camp.html', 'Camp'], ['sponsors.html', 'Sponsors'], ['golf.html', 'Golf'], ['photos.html', 'Photos'], ['about.html', 'About'], ['contact.html', 'Contact']];
  var GNAT = '<img class="gnat" src="img/gnat.webp" width="803" height="1100" alt="The Nassau gnat, bat back and ready">';
  var MONTHS = 'January February March April May June July August September October November December'.split(' ');
  var money = function (n) { return '$' + String(n).replace(/\B(?=(\d{3})+$)/g, ','); };
  var teamUrl = function (t) { return t.page ? 'team-' + t.id + '.html' : 'teams.html#' + t.id; };
  var bz = function (k) { return G.buzz.find(function (b) { return b.k === k; }); };
  var ask = function (age, cls) { return '<a class="' + (cls || 'btn sky') + '"' + (age ? ' data-ask="' + age + 'U"' : '') + ' href="tryouts.html' + (age ? '?team=' + age + 'U' : '') + '#form">Ask about a spot</a>'; };
  var pic = function (k, o) { o = o || {}; var p = G.photos[k]; return '<button class="shot' + (o.cls ? ' ' + o.cls : '') + '" type="button" data-pic="' + k + '" aria-label="Enlarge photo: ' + p[0] + '"><img src="img/photos/' + k + '.webp" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[0] + '"' + (o.eager ? '' : ' loading="lazy"') + '></button>'; };
  var capd = function (k, o) { return '<figure class="capd">' + pic(k, o) + '<figcaption>' + G.photos[k][0] + '</figcaption></figure>'; };
  var maps = function (f) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.n + ', ' + f.a + ', FL'); };
  var callC = '<a href="tel:' + C.tel + '">' + C.phone + '</a>';
  var level = function (id) { return G.levels.find(function (x) { return x.id === id; }); };
  function sec(bg, inner, o) { o = o || {}; return '<section class="sec ' + bg + (o.tight ? ' tight' : '') + (o.last ? ' last' : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '>' + (o.tight ? '<div class="gap" aria-hidden="true"></div>' : '') + '<div class="wrap ' + (o.wrap || '') + '">' + inner + '</div></section>'; }
  function hd(t, p) { return '<div class="hd"><h2>' + t + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }

  /* ---------- chrome ---------- */
  function top() {
    var cur = page === 'team' ? 'teams.html' : page + '.html';
    var a = function (n) { return n[0] === cur ? ' aria-current="page"' : ''; };
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap"><a class="brand" href="index.html"><img src="img/seal.webp" width="360" height="360" alt="Nassau Baseball Club seal"><span>Nassau Baseball Club<span>Travel baseball, Yulee, FL</span></span></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + a(n) + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<button class="mbtn" type="button" aria-expanded="false" aria-controls="sheet">Menu</button></div></header>' +
      '<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu"><button class="x" type="button">Close</button>' +
      [['index.html', 'Home']].concat(NAV).map(function (n) { return '<a class="big" href="' + n[0] + '"' + a(n) + '>' + n[1] + '</a>'; }).join('') +
      '<div class="foot">' + C.contact + '<br>' + callC + '</div><img src="img/gnat-s.webp" width="307" height="420" alt=""></div>';
  }
  function foot() {
    return '<footer class="ft"><div class="wrap"><div class="id"><img src="img/seal.webp" width="360" height="360" alt=""><p><strong>Nassau Baseball Club</strong><br>' + callC + '<br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<nav aria-label="Footer">' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.fb + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.ig + '" rel="noopener" target="_blank">Instagram</a></nav>' +
      '<p class="avg" id="avg"></p><p class="leg">Sample site built for Nassau Baseball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function avg() {
    var n = +(ls.get('gnats_ab') || 0), e = $('#avg'); if (!e) return;
    e.innerHTML = n ? 'Your average against the gnat: <b>.000</b> (0 for ' + n + ')' : 'You have not taken a swing at the gnat yet.';
  }

  /* ---------- the gnat nobody can swat ---------- */
  function loop(x0, y0, x1, y1, r, side) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy * side, ny = ux * side, d = '', N = 72, half = Math.min(0.05, r * 0.45 / L);
    for (var i = 0; i <= N; i++) {
      var q = i / N, lp = Math.max(0, Math.min(1, (q - 0.28) / 0.44)), t = q < 0.28 ? q / 0.28 * (0.5 - half) : q > 0.72 ? 0.5 + half + (q - 0.72) / 0.28 * (0.5 - half) : 0.5 - half + lp * 2 * half, a = lp * Math.PI * 2, s = Math.sin(a) * r, c = (1 - Math.cos(a)) * r - Math.sin(t * Math.PI) * r * 0.5;
      d += (i ? 'L' : 'M') + (x0 + dx * t + ux * s + nx * c).toFixed(1) + ' ' + (y0 + dy * t + uy * s + ny * c).toFixed(1);
    }
    return d;
  }
  // a fly swatter whose head is a home plate, like the plate on the club's shirts
  var SWATTER = '<svg class="swat" viewBox="0 0 120 330" aria-hidden="true"><defs><pattern id="mesh" width="15" height="15" patternUnits="userSpaceOnUse" x="17" y="16"><rect x="3" y="3" width="9" height="9" rx="2.5" fill="#040707"/></pattern></defs>' +
    '<g stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M10 9h100v58L60 116 10 67z M60 112V304" stroke="#fff" stroke-width="24"/><path d="M60 108V236" stroke="#040707" stroke-width="13"/><path d="M60 108V236" stroke="#c4c4c4" stroke-width="5"/><path d="M60 232V304" stroke="#040707" stroke-width="22"/><path d="M60 238V298" stroke="#29b1ff" stroke-width="10"/>' +
    '<path d="M10 9h100v58L60 116 10 67z" fill="#ed1d24" stroke="#040707" stroke-width="8"/><path d="M19 18h82v45L60 103 19 63z" fill="url(#mesh)"/></g></svg>';
  function word(t, cls) { return '<div class="word ' + cls + '" aria-hidden="true">' + t.split('').map(function (c) { return '<span>' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('') + '</div>'; }
  function play(text) {
    return '<div class="play" role="button" tabindex="0" aria-label="' + text + '. Swat the gnat.">' + word(text, 'back') + word(text, 'front') + '<svg class="ptrail" aria-hidden="true"></svg>' + SWATTER + GNAT + '<div class="whiff" aria-hidden="true">Missed!</div></div>';
  }
  function game(el, opt) {
    var g = $('.gnat', el), sw = $('.swat', el), wh = $('.whiff', el), tr = $('.ptrail', el), back = $('.word.back', el), front = $('.word.front', el);
    var W, H, gw, gh, swH, at = opt.start || 0, busy = false, spots = opt.spots;
    function pos(i) { var s = spots[i]; return { x: s[0] * W, y: s[1] * H, r: s[2] }; }
    function put(i) { var p = pos(i); g.style.transform = 'translate(' + (p.x - gw / 2) + 'px,' + (p.y - gh / 2) + 'px) rotate(' + p.r + 'deg)'; }
    function rest() { sw.classList.add('back'); var r = opt.rest(W, H); sw.style.transform = 'translate(' + r[0] + 'px,' + r[1] + 'px) rotate(' + r[2] + 'deg)'; }
    function size() {
      W = el.clientWidth; H = el.clientHeight;
      front.style.fontSize = '100px';
      var fs = Math.min(opt.max(W), 100 * opt.fill(W) / front.offsetWidth);
      front.style.fontSize = back.style.fontSize = fs + 'px'; back.style.setProperty('--cut', Math.max(10, fs * 0.14) + 'px');
      gh = opt.gnat(W, H); gw = gh * 803 / 1100; g.style.width = gw + 'px';
      swH = opt.swat(W, H); sw.style.height = swH + 'px'; sw.style.width = swH * 120 / 330 + 'px';
      el.classList.add('still'); put(at); rest(); void el.offsetWidth; requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('still'); }); });
      tr.innerHTML = '<path class="dots" d="' + loop.apply(null, opt.enter(W, H, pos(at), gw, gh)) + '"/>';
    }
    function letter(x) {
      var best = 0, bd = 1e9;
      $$('span', front).forEach(function (s, i) { if (!s.textContent.trim()) return; var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - x); if (d < bd) { bd = d; best = i; } });
      var t = 'translateY(' + (2 + Math.random() * 6).toFixed(1) + 'px) rotate(' + ((Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 12)).toFixed(1) + 'deg)';
      [back, front].forEach(function (w) { w.children[best].style.transform = t; });
    }
    function swing(x, y) {
      if (busy || (opt.before && opt.before() === false)) return;
      busy = true;
      // he always goes to the far side, and the swatter lands clear of where he went
      var right = x > W / 2, a = (right ? -52 : 52) * Math.PI / 180, arm = swH * 0.81, from = pos(at), clear = gw * 0.5 + swH * 0.2;
      var all = spots.map(function (_, i) { return i; }), far = function (i) { return right ? x - pos(i).x : pos(i).x - x; };
      var pick = all.filter(function (i) { return i !== at && far(i) > clear; });
      if (!pick.length) pick = [all.filter(function (i) { return i !== at; }).sort(function (i, j) { return far(j) - far(i); })[0]];
      var next = pick[Math.floor(Math.random() * pick.length)], to = pos(next);
      x = right ? Math.max(x, to.x + clear) : Math.min(x, to.x - clear);
      sw.classList.remove('back');
      sw.style.transform = 'translate(' + (x - arm * Math.sin(a) - swH * 120 / 660) + 'px,' + (y + arm * Math.cos(a) - swH) + 'px) rotate(' + (right ? -52 : 52) + 'deg)';
      setTimeout(function () { at = next; put(at); tr.innerHTML = '<path class="dots" d="' + loop(from.x, from.y, to.x, to.y, Math.min(34, gh * 0.2), from.x < to.x ? 1 : -1) + '"/>'; }, 60);
      setTimeout(function () {
        letter(x); wh.classList.add('on'); var ww = wh.offsetWidth;
        wh.style.transform = 'translate(' + Math.max(4, Math.min(W - ww - 4, x - ww / 2)) + 'px,' + Math.max(4, Math.min(H - 40, y + 6)) + 'px) rotate(-6deg)';
        ls.set('gnats_ab', +(ls.get('gnats_ab') || 0) + 1); avg(); if (opt.miss) opt.miss();
      }, 140);
      setTimeout(function () { busy = false; }, 460);
      setTimeout(function () { wh.classList.remove('on'); }, 1150);
    }
    el.addEventListener('click', function (e) { var b = el.getBoundingClientRect(), p = pos(at); if (!e.clientX && !e.clientY) swing(p.x, p.y); else swing(e.clientX - b.left, e.clientY - b.top); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var p = pos(at); swing(p.x, p.y); } });
    size(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    addEventListener('resize', function () { if (el.clientWidth !== W) size(); });
    return { fix: function () { $$('.word span', el).forEach(function (s) { s.style.transform = ''; }); }, home: function () { at = 0; put(0); rest(); tr.innerHTML = ''; } };
  }

  /* inner page heads: same gnat, same swatter */
  function head(title, html) { return '<section class="head sky"><div class="wrap"><h1 class="skip">' + title + '</h1>' + play(title) + '<div class="below">' + html + '<p class="fact" id="fact" aria-live="polite" hidden></p></div></div></section>'; }
  function headGame() {
    var el = $('.head .play'), fact = G.facts[page === 'team' ? arg : page]; if (!el) return;
    game(el, {
      miss: function () { var f = $('#fact'); if (fact && f.hidden) { f.textContent = fact; f.hidden = false; redraw(); } },
      start: ['tryouts', 'camp', 'golf', 'about', 'contact'].indexOf(page) > -1 || arg.length === 3 ? 1 : 0,
      spots: [[0.83, 0.37, 0], [0.62, 0.36, -9], [0.4, 0.35, 7], [0.18, 0.36, -5], [0.85, 0.43, 10]],
      rest: function (W, H) { return W < 700 ? [-26, H * 0.52 - 118, 40] : [W * 0.02, H * 0.52 - 164, 42]; },
      max: function (W) { return W < 700 ? 74 : 150; }, fill: function (W) { return W < 700 ? W - 4 : W * 0.74; },
      gnat: function (W, H) { return W < 700 ? 142 : H * 0.67; }, swat: function (W) { return W < 700 ? 118 : 190; },
      enter: function (W, H, p, gw) { if (p.x < W * 0.7) return W < 700 ? [W + 14, H * 0.6, p.x + gw * 0.1, p.y + 16, 14, 1] : [W + 30, H * 0.62, p.x + gw * 0.1, p.y + 30, 30, 1]; return W < 700 ? [W * 0.36, H * 0.44, p.x - gw * 0.2, p.y - 6, 15, -1] : [W * 0.3, H * 0.4, p.x - gw * 0.2, p.y - 10, 30, -1]; }
    });
  }

  /* ---------- flight path down the page ---------- */
  var tt; function redraw() { clearTimeout(tt); tt = setTimeout(trail, 60); }
  function trail() {
    var old = $('.trail'); if (old) old.remove();
    var gaps = $$('.gap'); if (!gaps.length) return;
    var W = document.documentElement.clientWidth, H = $('.ft').offsetTop, m = W < 1000 ? 7 : Math.max(9, (W - Math.min(1192, W)) / 2 - 6), L = m, R = W - m, d = '', side = 1, last = null;
    gaps.forEach(function (g) {
      var y = g.getBoundingClientRect().top + scrollY, h = g.offsetHeight, x0 = side > 0 ? R : L, x1 = side > 0 ? L : R;
      if (last !== null) d += 'M' + x0 + ' ' + last + 'L' + x0 + ' ' + (y + 4);
      d += loop(x0, y + 4, x1, y + h - 4, Math.min(30, h * 0.3), side > 0 ? 1 : -1); side = -side; last = y + h - 4;
    });
    var fin = $('.sec.last'), img = $('.perch'); if (img) img.remove();
    if (fin) {
      var gw = W < 1000 ? 78 : 120, gx = side > 0 ? W * 0.3 : W * 0.7, gy = H - gw * 1.37;
      d += 'M' + (side > 0 ? R : L) + ' ' + last + 'L' + (side > 0 ? R : L) + ' ' + (H - 78) + loop(side > 0 ? R : L, H - 78, gx, gy + gw * 0.7, 22, side > 0 ? 1 : -1);
      document.body.insertAdjacentHTML('beforeend', '<img class="perch" src="img/gnat-s.webp" width="307" height="420" alt="" style="width:' + gw + 'px;left:' + (gx - gw / 2) + 'px;top:' + (gy + 5) + 'px">');
    }
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'trail'); s.setAttribute('width', W); s.setAttribute('height', H); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path class="dots" d="' + d + '"/>'; document.body.appendChild(s);
  }

  /* ---------- which team would he land on ---------- */
  var SPOT = { 7: [0.11, 0.29, 33], 8: [0.43, 0.25, 39], 9: [0.8, 0.29, 45], 10: [0.15, 0.6, 38], 11: [0.49, 0.57, 42], 12: [0.83, 0.61, 46], 13: [0.27, 0.92, 52], 14: [0.73, 0.91, 58] };
  function leagueAge(m, y) { return 2027 - y - (m > 4 ? 1 : 0); }
  function bornFields(p) {
    var ys = ''; for (var y = 2022; y >= 2010; y--) ys += '<option>' + y + '</option>';
    return '<div class="who"><label class="fld"><span>Birth month</span><select class="in" name="bm" id="' + p + 'm"><option value="">Month</option>' + MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '">' + m + '</option>'; }).join('') + '</select></label><label class="fld"><span>Birth year</span><select class="in" name="by" id="' + p + 'y"><option value="">Year</option>' + ys + '</select></label></div>';
  }
  function finder() {
    return '<div class="finder" id="finder">' + bornFields('f') + '<div class="land" aria-live="polite"><h3>Pick a birthday or tap an age</h3><p>The gnat does the math.</p></div><div class="ages"><svg class="ptrail" aria-hidden="true"></svg>' + Object.keys(SPOT).map(function (a) { return '<button type="button" data-a="' + a + '" aria-pressed="false" style="left:' + SPOT[a][0] * 100 + '%;top:' + SPOT[a][1] * 100 + '%;--s:' + SPOT[a][2] + 'px">' + a + 'U</button>'; }).join('') + '<img class="gnat" src="img/gnat-s.webp" width="307" height="420" alt=""></div></div>';
  }
  function tryLine(a) {
    var t = G.tryouts.byAge[a];
    if (t.none) return 'No tryouts are being held at this age for spring 2027.';
    if (t.tba) return 'No spring 2027 date is posted at this age, so ask Justin.';
    return 'Spring 2027 tryouts were held in December, at ' + G.fields[t.at].n + '.';
  }
  function runFinder() {
    var el = $('#finder'); if (!el) return;
    var box = $('.ages', el), g = $('.gnat', box), tr = $('.ptrail', box), land = $('.land', el), cur = null;
    function at(a) { var b = $('[data-a="' + a + '"]', box); return { x: b.offsetLeft, y: b.offsetTop, h: b.offsetHeight }; }
    function place(a) { var p = at(a), w = g.offsetWidth, h = w * 420 / 307, x = Math.min(box.clientWidth - w * 0.8, p.x - w * 0.42); g.style.transform = 'translate(' + x + 'px,' + (p.y - p.h * 0.4 - h * 0.9) + 'px)'; }
    function reveal() { redraw(); var q = land.getBoundingClientRect(), hh = $('.top').offsetHeight + 12; if (q.top < hh || q.bottom > innerHeight) scrollTo({ top: Math.max(0, q.top + scrollY - hh), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
    function show(a, note) {
      var prev = at(cur), now = at(a), moved = cur !== a; cur = a;
      $$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.a === a)); });
      place(a);
      tr.innerHTML = moved ? '<path class="dots" d="' + loop(prev.x, prev.y - prev.h * 0.6, now.x, now.y - now.h * 0.6, 20, prev.x < now.x ? 1 : -1) + '"/>' : '';
      var ts = G.teams.filter(function (t) { return t.age === a; });
      land.innerHTML = '<h3>' + (note || a + 'U it is') + '</h3><p>' + tryLine(a).replace(', so ask Justin', '') + ' Call ' + C.contact + ' at ' + callC + '.</p><div class="acts">' + ask(a) +
        ts.map(function (t) { return '<a class="txt" href="' + teamUrl(t) + '">' + (ts.length > 1 ? t.name : 'Meet ' + t.name) + '</a>'; }).join('') + '</div>';
      reveal();
    }
    function born() {
      var m = +$('#fm').value, y = +$('#fy').value; if (!m || !y) return;
      var a = leagueAge(m, y);
      if (a > 14 || a < 6) {
        $$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); tr.innerHTML = '';
        land.innerHTML = '<h3>League age ' + a + '</h3><p>' + (a > 14 ? 'That is past the oldest Gnats team, which is 14U.' : 'Ask Justin Harwell at ' + callC + '.') + '</p>'; reveal(); return;
      }
      show(Math.max(7, a), 'League age ' + a + ', so ' + Math.max(7, a) + 'U');
    }
    $('#fm').addEventListener('change', born); $('#fy').addEventListener('change', born);
    $$('button', box).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.a); }); });
    cur = 8; place(8);
    if (document.fonts) document.fonts.ready.then(function () { place(cur); }); addEventListener('resize', function () { tr.innerHTML = ''; place(cur); });
  }

  /* ---------- banner maker ---------- */
  function banner() {
    return '<div class="ban" id="ban"><div class="bt"><img src="img/seal.webp" width="360" height="360" alt=""><b>Nassau Gnats<span>Yulee, Florida</span></b></div><div class="bn"><div></div></div></div><div class="minis" id="minis" hidden></div>';
  }
  function drawBanner(name, lv) {
    var d = $('#ban .bn div'); if (!d) return; name = (name || '').trim() || 'Your business';
    d.textContent = name; d.className = lv;
    var S = { single: [17, 0], double: [21, 10], triple: [28, 14], homerun: [28, 14] }[lv], fs = S[0] * (innerWidth >= 1000 ? 1.45 : 1), len = name.length;
    if (len > 14) fs *= Math.max(0.55, 14 / len + 0.12);
    d.style.fontSize = fs + 'px'; d.style.padding = S[1] ? S[1] + 'px ' + S[1] * 1.5 + 'px' : '0';
    var m = $('#minis'); m.hidden = lv !== 'homerun';
    if (!m.hidden) { m.innerHTML = G.teams.map(function (t) { return '<div>' + t.name + '<span></span></div>'; }).join(''); $$('span', m).forEach(function (s) { s.textContent = name; }); }
  }

  /* ---------- forms ---------- */
  var inp = function (l, n, type, req, extra) { return '<label class="fld"><span>' + l + '</span><input class="in" name="' + n + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></label>'; };
  var chips = function (leg, n, opts, type, on) { return '<fieldset><legend>' + leg + '</legend><div class="chips">' + opts.map(function (o) { var v = o.v || o, t = o.t || o; return '<label><input type="' + (type || 'radio') + '" name="' + n + '" value="' + v + '"' + (on === v ? ' checked' : '') + '>' + t + '</label>'; }).join('') + '</div></fieldset>'; };
  var reach = function () { return '<div class="two">' + inp('Phone', 'phone', 'tel', 1, 'autocomplete="tel"') + inp('Email', 'email', 'email', 1, 'autocomplete="email"') + '</div>'; };
  var bizField = '<label class="fld"><span>Business name</span><input class="in" id="bz" maxlength="34" placeholder="Your business" autocomplete="organization"></label>';
  function wire(form, check, thanks) {
    form.noValidate = true; form.insertAdjacentHTML('beforeend', '<p class="err" role="alert" hidden></p>');
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var er = $('.err', form), msg = '';
      $$('[required]', form).some(function (i) { if (!i.checkValidity() || !i.value.trim()) { msg = 'Please fill in: ' + $('span', i.closest('label')).textContent + '.'; i.focus(); return true; } return false; });
      msg = msg || (check ? check(new FormData(form)) : '');
      if (msg) { er.textContent = msg; er.hidden = false; return; }
      var t = thanks(new FormData(form)), d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      d.innerHTML = '<h3></h3><p class="a"></p><p class="sm">This is a sample site, so nothing was sent.</p><img src="img/gnat-s.webp" width="307" height="420" alt="">';
      $('h3', d).textContent = t[0]; $('.a', d).textContent = t[1]; form.replaceWith(d); d.focus({ preventScroll: true });
      scrollTo(0, d.getBoundingClientRect().top + scrollY - 156); trail();
    });
  }

  /* ---------- lightbox ---------- */
  function lightbox() {
    var keys = [], i = 0, from, lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo');
    lb.innerHTML = '<button class="x" type="button">Close</button><img alt=""><div class="bar"><button class="p" type="button">Back</button><p></p><button class="n" type="button">Next</button></div>'; document.body.appendChild(lb);
    function show() { var k = keys[i], im = $('img', lb); im.src = 'img/photos/' + k + '.webp'; im.alt = G.photos[k][0]; $('p', lb).textContent = G.photos[k][0]; $('.p', lb).style.visibility = $('.n', lb).style.visibility = keys.length > 1 ? '' : 'hidden'; }
    function close() { lb.classList.remove('on'); document.documentElement.style.overflow = ''; if (from) from.focus({ preventScroll: true }); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pic]'); if (!b) return; from = b;
      keys = $$('[data-pic]').map(function (x) { return x.dataset.pic; }).filter(function (k, n, a) { return a.indexOf(k) === n; }); i = keys.indexOf(b.dataset.pic);
      show(); lb.classList.add('on'); document.documentElement.style.overflow = 'hidden'; $('.x', lb).focus({ preventScroll: true });
    });
    $('.x', lb).onclick = close; $('.n', lb).onclick = function () { i = (i + 1) % keys.length; show(); }; $('.p', lb).onclick = function () { i = (i - 1 + keys.length) % keys.length; show(); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') $('.n', lb).click(); if (e.key === 'ArrowLeft') $('.p', lb).click(); });
  }

  /* ---------- shared blocks ---------- */
  var tile = function (t) {
    var p = t.name.split(' '), here = page === 'teams' && !t.page;
    return (here ? '<button type="button" aria-expanded="false"' : '<a href="' + teamUrl(t) + '"') + ' class="tile' + (t.pic ? ' wide' : '') + '" data-t="' + t.id + '"><span class="tt"><b>' + p[0] + (p[1] ? '<small>' + p[1] + '</small>' : '') + '</b><span class="tc"><small>Spring 2026 head coach</small>' + t.coach + '</span></span>' +
      (t.pic ? '<img src="img/photos/' + t.pic + '.webp" width="' + G.photos[t.pic][1] + '" height="' + G.photos[t.pic][2] + '" alt="' + G.photos[t.pic][0] + '" loading="lazy">' : '') + (here ? '</button>' : '</a>');
  };
  var tiles = function () { return '<div class="tiles" id="tiles">' + G.teams.map(tile).join('') + (page === 'teams' ? '<img class="gnat" src="img/gnat-s.webp" width="307" height="420" alt="">' : '') + '</div>'; };
  // this season, from the club's fall and December 2026 posts
  var season = function () {
    var im = function (k) { return '<img src="img/photos/' + k + '.webp" width="' + G.photos[k][1] + '" height="' + G.photos[k][2] + '" alt="' + G.photos[k][0] + '" loading="lazy">'; };
    return '<div class="now"><a class="feat" href="team-12u.html">' + (page === 'index' ? '<img class="pg" src="img/gnat-s.webp" width="307" height="420" alt="">' : '') + '<span class="ph">' + im('12u-game-balls-2026') + '</span><span class="nt"><b>12U Cooperstown</b><span>The spring 2027 roster was posted December 22.</span></span></a>' +
      '<a class="nowt" href="team-8u.html"><span class="ph">' + im('8u-september-2026') + '</span><span class="nt"><b>8U</b><span>First tournament played in September.</span></span></a>' +
      '<a class="nowt dk" href="buzz.html?age=14"><span class="nt"><b>14U<small>Joiner</small></b><span>A fall 2026 team. Two titles in a row in November.</span></span></a></div>';
  };
  var fold = function (t) {
    return '<details class="fold"><summary>Spring 2026 roster</summary><p>Last season' + (t.summer ? ', spring and summer 2026' : '') + '. ' + t.roster.length + ' players.</p><ol class="fly"><li class="c"><small>Spring 2026 head coach</small>' + t.coach + '</li>' + t.roster.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ol></details>';
  };
  var stamp = function (b) { return '<p class="when">' + b.d + (b.tag ? '<span class="tag">' + b.tag + '</span>' : '') + '</p>'; };
  var win = function (b, i, cap) { return '<article class="win' + (i % 2 ? ' flip' : '') + '">' + (cap === true ? capd(b.img, { eager: 1 }) : pic(b.img)) + '<div>' + stamp(b) + '<h3>' + b.t + '</h3><p>' + b.p + '</p></div></article>'; };
  var strip = function (keys) { return '<div class="strip" tabindex="0" aria-label="Photos, swipe sideways">' + keys.map(function (k) { return '<figure>' + pic(k) + '<figcaption>' + G.photos[k][0] + '</figcaption></figure>'; }).join('') + '</div>'; };
  var fieldRow = function (f) { return '<div class="row one"><div><h3>' + f.n + '</h3><p>' + f.a + '</p><p>' + f.t + '</p><p class="dir"><a class="txt" href="' + maps(f) + '" target="_blank" rel="noopener">Get directions</a></p></div></div>'; };
  var row = function (k, v) { return '<div class="row pair"><b>' + k + '</b><p>' + v + '</p></div>'; };

  /* ---------- pages ---------- */
  var P = {
    index: function () {
      return '<section class="hero sky"><div class="wrap">' + play('Gnats') + '<div class="herob"><div class="call"><div class="say" aria-live="polite"><h1><span id="cl">Go ahead, swat him.</span><span class="k" aria-hidden="true"><i></i><i></i><i></i></span></h1><p id="cp">Tap the gnat. You get three strikes.</p></div><p class="go"><a class="txt" href="tryouts.html">Tryouts</a><a class="txt" href="teams.html">Teams</a><a class="txt" href="tel:' + C.tel + '">Call Justin</a></p><div class="acts" id="ca" hidden><a class="btn" href="tryouts.html">Easier to join them</a><button class="btn line" type="button" id="again">Swing again</button></div></div>' +
        '<figure class="hphoto">' + pic('14u-coastal-2026', { eager: 1, cls: 'flat' }) + '<figcaption class="cap">' + G.photos['14u-coastal-2026'][0] + '</figcaption></figure>' +
        '<p class="ident">Nassau Baseball Club is a non-profit travel club in Yulee, supported by volunteers and sponsors. Call us the Gnats. Eight teams played in spring 2026, from 8U to 14U.</p></div></div></section>' +
        sec('white', hd('Which team would yours land on?', G.tryouts.rule) + finder(), { tight: 1 }) +
        sec('sky', hd('Good weekends in 2026') + [bz('10u-vero'), bz('12u-river')].map(function (x, i) { return win(x, i); }).join('') + '<div class="rows">' + ['joiner-ropes', 'joiner-premier', '14u-coastal'].map(function (k) { var x = bz(k); return '<div class="row one"><div>' + stamp(x) + '<h3>' + x.t + '</h3>' + (k === 'joiner-ropes' ? '<p>14U Joiner is a fall 2026 team.</p>' : '') + '</div></div>'; }).join('') + '</div><p class="end"><a class="btn" href="buzz.html">Read all of The Buzz</a></p>', { tight: 1 }) +
        sec('white', hd('Ring check', 'Win a ring, make a fist, point it at the camera.') + strip(G.rings), { tight: 1 }) +
        sec('pow', hd('This season') + season() + '<div class="last8">' + hd('Last season, spring 2026') + tiles() + '</div>', { tight: 1 }) +
        sec('redb', '<div>' + hd('See your name on the banner', 'Sponsors help pay for fields, equipment and scholarship players. Type a business name and see how it looks.') + bizField + '</div><div class="bside">' + banner() + '<p class="end"><a class="btn" href="sponsors.html">Single, double, triple or home run</a></p></div>', { wrap: 'split' }) +
        sec('white', '<p class="quote">Winning is important, but only in the context of individual and team development.</p><p class="end">From the club\'s mission. <a class="txt" href="about.html">Read the rest</a></p>', { tight: 1, last: 1 });
    },
    teams: function () {
      return head('Teams', '<p>This season first. Last season is underneath, all eight teams of it.</p>') +
        sec('pow', hd('This season') + season()) +
        sec('white', hd('Last season, spring 2026', 'Tap a team.') + tiles(), { tight: 1 }) +
        sec('white', hd('Find the right age', G.tryouts.rule) + finder(), { tight: 1, last: 1 });
    },
    team: function () {
      var i = G.teams.findIndex(function (t) { return t.id === arg; }), t = G.teams[i], pg = G.teams.filter(function (x) { return x.page && x !== t; });
      return head(t.name, '<p>' + t.say + '</p>') +
        sec('white', t.res.map(function (k, n) { return win(bz(k), n, true); }).join('')) +
        sec('pow', hd('Want to play ' + t.name + '?', tryLine(t.age) + ' ' + G.tryouts.rule) + '<div class="acts">' + ask(t.age) + '<a class="txt" href="tel:' + C.tel + '">Call ' + C.contact + '</a></div>', { tight: 1 }) +
        sec('sky', fold(t) + '<p class="more">More teams: ' + pg.map(function (x) { return '<a class="txt" href="' + teamUrl(x) + '">' + x.name + '</a>'; }).join('') + '<a class="txt" href="teams.html">All of them</a></p>');
    },
    tryouts: function () {
      var T = G.tryouts;
      return head('Tryouts', '<p>Spring 2027 tryouts were held in December. Ask Justin about a spot.</p>') +
        sec('white', hd('Work out the age', T.rule) + finder()) +
        sec('white', '<div>' + hd('Ask about a spot') + '<form id="tf">' + inp('Player name', 'player', 'text', 1, 'autocomplete="off"') + bornFields('t') + '<p class="agebadge" id="tage" aria-live="polite"></p>' + chips('Team', 'team', ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U']) + chips('Positions, pick your top two', 'pos', ['Pitcher', 'Catcher', '1B', '2B', '3B', 'SS', 'OF'], 'checkbox') + '<div class="two">' + chips('Bats', 'bats', ['Right', 'Left', 'Switch']) + chips('Throws', 'throws', ['Right', 'Left']) + '</div>' + inp('Teams played for before', 'prior') + inp('Parent or guardian', 'parent', 'text', 1, 'autocomplete="name"') + reach() + '<button class="btn sky" type="submit">Send it to Justin</button><p class="sample">Sample form. Nothing is sent.</p></form></div>' +
          '<div>' + hd('Why be a Gnat?') + '<ul class="plain">' + T.why.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul><p class="end">Questions? Call ' + C.contact + ' at ' + callC + '.</p></div>', { tight: 1, id: 'form', wrap: 'cols' }) +
        sec('pow', hd('Spring 2027 tryouts, held in December') + '<div class="rows">' + Object.keys(T.byAge).map(function (a) { var t = T.byAge[a]; return '<div class="row"><b>' + a + 'U</b><div>' + (t.none ? '<p>No tryouts being held</p>' : t.tba ? '<p>No date posted, ask Justin</p>' : '<p><strong>' + t.s + '</strong></p><p>' + G.fields[t.at].n + '</p><p>' + t.w + ', 5:30 pm</p>') + '</div></div>'; }).join('') + '</div><p class="end"><a class="txt" href="' + maps(G.fields.ysc) + '" target="_blank" rel="noopener">Directions to ' + G.fields.ysc.n + ', ' + G.fields.ysc.a + '</a></p>', { tight: 1, last: 1 });
    },
    camp: function () {
      var c = G.camp, f = G.fields.trib, it = function (k, v) { return '<li><small>' + k + '</small>' + v + '</li>'; };
      return head('Camp', '<p>Work off the turkey, dust off the glove, get ready for spring ball.</p>') +
        sec('white', '<div>' + hd('The 2025 camp', 'Thanksgiving Baseball Camp, open to all levels. It raised money for the 12U Cooperstown team.') + '<ol class="fly tags" id="campfly">' + it('When', c.days) + it('Time', c.time) + it('Ages', c.ages) + it('Cost', money(c.price)) + it('Bring', 'Your own gear') + it('Where', f.n) + '</ol></div>' +
          '<div>' + hd('Tell me about the next one') + '<form id="cf">' + chips('Camper ages', 'ages', ['5', '6', '7', '8', '9', '10', '11'], 'checkbox') + inp('Parent or guardian', 'parent', 'text', 1, 'autocomplete="name"') + reach() + '<button class="btn sky" type="submit">Send it to Justin</button><p class="sample">Sample form. Nothing is sent.</p></form><p class="end">Or call ' + callC + '.</p></div>', { wrap: 'cols' }) +
        sec('sky', '<div>' + hd(f.n, f.a + '. ' + f.t) + '<p><a class="btn" href="' + maps(f) + '" target="_blank" rel="noopener">Get directions</a></p></div><div class="bside">' + capd('green-2023') + '</div>', { wrap: 'split', tight: 1, last: 1 });
    },
    sponsors: function () {
      return head('Sponsors', '<p>The club is a non-profit that runs on volunteers and donations. The money helps with fields, equipment and scholarship players.</p>') +
        sec('redb', '<div>' + hd('Pick a base', 'Tap one and the gnat takes it. 2026 levels.') + '<div class="dia" id="dia"><svg class="f" viewBox="0 0 400 400" aria-hidden="true"><path d="M200 336 336 200 200 64 64 200z" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path id="run" d="" fill="none" stroke="#040707" stroke-width="10" stroke-linecap="round" stroke-dasharray=".1 19"/></svg>' +
          [['single', 82, 50], ['double', 50, 18], ['triple', 18, 50], ['homerun', 50, 85]].map(function (b) { var l = level(b[0]); return '<button type="button" data-l="' + b[0] + '" aria-pressed="false" style="left:' + b[1] + '%;top:' + b[2] + '%"><b>' + l.n + '</b>' + money(l.price) + '</button>'; }).join('') + '<img class="gnat" src="img/gnat-s.webp" width="307" height="420" alt=""></div></div>' +
          '<div><div id="lvp" aria-live="polite"></div><div class="bzw">' + bizField + '</div>' + banner() + '<p class="sample">Sample artwork, drawn as you type.</p></div>', { wrap: 'split topal' }) +
        sec('white', '<div>' + hd('Sponsor a team') + '<form id="sf">' + inp('Business name', 'biz', 'text', 1) + chips('Level', 'level', G.levels.map(function (l) { return { v: l.id, t: l.n + ' ' + money(l.price) }; }), 'radio', 'double') + '<label class="fld"><span>Team</span><select class="in" name="team"><option>No team preference</option>' + G.teams.map(function (t) { return '<option>' + t.name + '</option>'; }).join('') + '</select></label>' + inp('Your name', 'contact', 'text', 1, 'autocomplete="name"') + reach() + '<div class="total"><span id="stl"></span><b id="st"></b></div><button class="btn sky" type="submit">Send sponsor form</button><p class="sample">Sample form. Nothing is sent and no payment is taken.</p></form></div>' +
          '<div>' + hd('Or sponsor a hole', 'The club\'s golf tournament had hole sponsors for $100 in 2026.') + '<p><a class="btn sky" href="golf.html">About the golf day</a></p><p class="end">Sponsor questions go to Jennifer at <a class="brk" href="mailto:jenn.harwell@nassaubaseballclub.com">jenn.harwell@nassaubaseballclub.com</a>.</p></div>', { id: 'form', wrap: 'cols' });
    },
    golf: function () {
      return head('Golf', '<p>The 12U Cooperstown team hosts a golf tournament. The third one was Saturday, February 28, 2026, at Trident Lakes Golf Club.</p>') +
        sec('pow', hd('How the day ran') + '<div class="drive" id="drive"><svg aria-hidden="true"></svg><p class="st a"><b>11:30</b>Check in</p><p class="st m"><b>12:30</b>Shotgun start</p><p class="st z"><b>5:00</b>Dinner and awards</p><img class="gnat" src="img/gnat-s.webp" width="307" height="420" alt=""></div><p class="end"><strong>Golf includes</strong> 18 holes, range balls and lunch. <strong>Prizes</strong> for first, second and third place, longest drive and closest to the pin.</p>') +
        sec('white', '<div>' + hd('Want in on the next one?', 'Tell the club how you would play. Prices are from 2026.') + '<form id="gf">' + chips('I would like', 'entry', G.golf.map(function (g) { return { v: g.id, t: g.n + ', ' + money(g.price) }; }), 'radio', 'four') + inp('Your name', 'contact', 'text', 1, 'autocomplete="name"') + reach() + '<button class="btn sky" type="submit">Tell the club</button><p class="sample">Sample form. Nothing is sent and no payment is taken.</p></form></div>' +
          '<div>' + hd('Or put your name up', 'Hole sponsors were $100. Team sponsors start at $250 and get a banner.') + '<p><a class="btn sky" href="sponsors.html">See the banner</a></p></div>', { wrap: 'cols', tight: 1, last: 1 });
    },
    buzz: function () {
      return head('The Buzz', '<p>Titles, finals and club news, newest first.</p>') +
        sec('white', '<fieldset class="filt"><legend>Show</legend><div class="chips" id="bf"><button type="button" data-a="0" aria-pressed="true">Everything</button>' + [8, 10, 11, 12, 14].map(function (a) { return '<button type="button" data-a="' + a + '" aria-pressed="false">' + a + 'U</button>'; }).join('') + '</div></fieldset><div id="posts"></div>', { last: 1 });
    },
    photos: function () {
      return head('Photos', '<p>From the club\'s own pages, 2022 to 2026. Tap one to make it bigger.</p>') + sec('white', '<div class="wall">' + Object.keys(G.photos).map(function (k, i) { return capd(k, { eager: i < 2 }); }).join('') + '</div>', { last: 1 });
    },
    about: function () {
      return head('About', '<p>Nassau Baseball Club is a travel baseball organization out of Nassau County, Florida. It is a non-profit, supported entirely by volunteers, sponsors and donations.</p>') +
        sec('white', '<div>' + hd('The mission') + '<p class="lead">To teach the integrity of the game of baseball and build the character of its players, coaches and everyone else in the program, while improving the skills it takes to become a better baseball player.</p><p class="lead">Winning is important, but only in the context of individual and team development.</p></div><div class="bside">' + capd('rings-2023') + '</div>', { wrap: 'split' }) +
        sec('redb', '<p class="quote rub">&ldquo;We would love to see the Nassau Gnats have a team for every youth age group to represent Nassau County in a huge way.&rdquo;</p><p class="end">The club\'s vision</p>') +
        sec('white', '<div>' + hd('This season', 'The 12U team is headed for Cooperstown. The spring 2027 rosters were posted December 22.') + '<p><a class="btn sky" href="team-12u.html">See 12U</a></p><div class="last8">' + hd('Spring 2026 head coaches') + '<div class="rows">' + G.teams.map(function (t) { return row(t.name.split(' ')[0], '<strong>' + t.coach + '</strong>'); }).join('') + '</div></div></div>' +
          '<div class="stack">' + hd('Who fits in', 'Players who are coachable, confident and hard working, and who love to have fun learning and playing baseball. Families who are kind, outgoing and supportive.') + hd('Want to coach?', 'Contact ' + C.contact + ' at ' + callC + '.') + hd('Gnats gear', 'The fan store opens for a two week window at the beginning of each season, and what it sells helps support the club.') + '</div>', { tight: 1, wrap: 'cols' }) +
        sec('pow', hd('Where the Gnats play') + '<div class="rows">' + fieldRow(G.fields.trib) + fieldRow(G.fields.ysc) + '</div>', { tight: 1, last: 1 });
    },
    contact: function () {
      return head('Contact', '<p>Tryouts, teams, coaching or sponsoring, start with ' + C.contact + '.</p>') +
        sec('white', '<div><ol class="fly stops" id="stops"><li class="c"><small>Call ' + C.contact + '</small><a href="tel:' + C.tel + '">' + C.phone + '</a></li><li class="m"><small>Email</small><a class="txt" href="mailto:' + C.email + '">' + C.email + '</a></li>' + [G.fields.trib, G.fields.ysc].map(function (f) { return '<li class="f"><b>' + f.n + '</b><p>' + f.a + '</p><p>' + f.t + '</p><a class="txt" href="' + maps(f) + '" target="_blank" rel="noopener">Get directions</a></li>'; }).join('') + '</ol></div>' +
          '<div>' + hd('Write to the club') + '<form id="xf">' + inp('Your name', 'name', 'text', 1, 'autocomplete="name"') + inp('Email', 'email', 'email', 1, 'autocomplete="email"') + chips('About', 'about', ['Tryouts', 'Coaching', 'Sponsoring', 'Something else'], 'radio', 'Tryouts') + '<label class="fld"><span>Message</span><textarea class="in" name="msg" required></textarea></label><button class="btn sky" type="submit">Send message</button><p class="sample">Sample form. Nothing is sent.</p></form></div>', { wrap: 'cols', last: 1 });
    },
    '404': function () { return head('Missed', '<p>Swing and a miss. That page is not here.</p><p><a class="btn" href="index.html">Back to the Gnats</a></p>'); }
  };

  /* ---------- page wiring ---------- */
  function lay(f) {
    var W = f.clientWidth, li = $$('li', f), pts = [], y0 = 5, mw = 0, mh = 0; if (!W) return;
    li.forEach(function (e) { e.style.position = 'absolute'; e.style.left = e.style.top = '0'; mw = Math.max(mw, e.offsetWidth); mh = Math.max(mh, e.offsetHeight); });
    var cols = Math.max(1, Math.min(W < 600 ? 1 : W < 1000 ? 3 : 4, Math.floor(W / (mw + 14)))), one = cols === 1, step = Math.max(106, mh + 48);
    $$('svg,.gnat', f).forEach(function (x) { if (x.parentNode === f) x.remove(); });
    li.forEach(function (e, i) {
      var w = e.offsetWidth, h = e.offsetHeight, x, y;
      if (one) { x = 5 + (W - w - 10) * [0, 0.42, 0.86, 0.5][i % 4]; y = y0; y0 += h + 20; }
      else { var r = Math.floor(i / cols), c = i % cols; if (r % 2) c = cols - 1 - c; x = W / cols * c + (W / cols - w) / 2; y = 5 + r * step + (i % 2 ? 24 : 0); }
      e.style.left = x + 'px'; e.style.top = y + 'px'; pts.push([x + w / 2, y + h / 2, h]);
    });
    var n = li.length, L = pts[n - 1], dir = Math.floor((n - 1) / cols) % 2 ? -1 : 1, end;
    if (one) end = [L[0] > W / 2 ? 64 : W - 64, L[1] + L[2] / 2 + 62]; else if (n % cols === 0) end = [L[0], L[1] + L[2] / 2 + 96]; else end = [L[0] + dir * W / cols, L[1] + 6];
    pts.push(end); f.style.height = Math.max(L[1] + L[2] / 2 + 34, end[1] + 74) + 'px';
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) { var p = pts[i - 1] || pts[i], a = pts[i], b = pts[i + 1], q = pts[i + 2] || b; d += 'C' + [a[0] + (b[0] - p[0]) / 5, a[1] + (b[1] - p[1]) / 5, b[0] - (q[0] - a[0]) / 5, b[1] - (q[1] - a[1]) / 5, b[0], b[1]].join(' '); }
    f.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true"><path class="dots" d="' + d + '"/></svg>');
    f.insertAdjacentHTML('beforeend', '<img class="gnat" src="img/gnat-s.webp" width="307" height="420" alt="" style="left:' + (end[0] - 52) + 'px;top:' + (end[1] - 70) + 'px">');
  }
  function wireFold(r) { $$('details.fold', r).forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) lay($('.fly', d)); redraw(); }); }); }
  function flights() { $$('.fly').forEach(lay); }

  var INIT = {
    index: function () {
      var k = 0, used = +(ls.get('gnats_f') || 0), cl = $('#cl'), cp = $('#cp'), ca = $('#ca'), dots = $$('.k i'), SAY = ['Strike one. He moved.', 'Strike two. Not close.', 'Strike three. You\'re out.'];
      var gm = game($('.hero .play'), {
        spots: innerWidth < 760 ? [[0.74, 0.4, 0], [0.24, 0.38, -8], [0.71, 0.46, 9], [0.28, 0.43, -13]] : [[0.75, 0.37, 0], [0.2, 0.37, -8], [0.5, 0.37, 7], [0.87, 0.4, 11], [0.34, 0.37, -12]],
        rest: function (W, H) { return W < 700 ? [-46, H * 0.66 - 176, 34] : [W * 0.05, H * 0.56 - 270, 38]; },
        max: function (W) { return W < 700 ? 130 : 292; }, fill: function (W) { return W < 700 ? W - 6 : W * 0.98; },
        gnat: function (W, H) { return W < 700 ? 238 : H * 0.7; }, swat: function (W) { return W < 700 ? 176 : 270; },
        enter: function (W, H, p, gw, gh) { return W < 700 ? [-14, H * 0.76, p.x - gw * 0.02, p.y + gh * 0.24, 23, -1] : [W * 0.26, H * 0.46, p.x - gw * 0.24, p.y + gh * 0.02, 46, -1]; },
        before: function () { if (k >= 3) clear(); return true; },
        miss: function () { dots[k].className = 'on'; cl.textContent = SAY[k]; cp.textContent = G.whiffs[used % G.whiffs.length]; used++; ls.set('gnats_f', used); k++; if (k === 3) ca.hidden = false; }
      });
      function clear() { k = 0; dots.forEach(function (d) { d.className = ''; }); ca.hidden = true; gm.fix(); }
      function again() { clear(); cl.textContent = 'Go ahead, swat him.'; cp.textContent = 'Three more strikes. He is not worried.'; gm.home(); }
      $('#again').addEventListener('click', again);
      var bi = $('#bz'); drawBanner('', 'triple');
      bi.addEventListener('input', function () { drawBanner(bi.value, 'triple'); ls.set('gnats_biz', bi.value.slice(0, 34)); });
    },
    teams: function () {
      var box = $('#tiles'), g = $('.gnat', box), cur = null;
      function perch(t) { var w = g.offsetWidth; g.style.transform = 'translate(' + (t.offsetLeft + t.offsetWidth - w * 0.98) + 'px,' + (t.offsetTop - w * 420 / 307 * 0.93) + 'px)'; }
      function shut() { var p = $('.panel', box); if (p) p.remove(); $$('button.tile', box).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
      function open(b, jump) {
        var t = G.teams.find(function (x) { return x.id === b.dataset.t; }), all = $$('.tile', box), last = b;
        if (cur === b) { shut(); cur = null; redraw(); return; }
        shut(); cur = b; b.setAttribute('aria-expanded', 'true');
        all.forEach(function (x) { if (Math.abs(x.offsetTop - b.offsetTop) < 8) last = x; });
        last.insertAdjacentHTML('afterend', '<div class="panel" id="panel"><h3>' + t.name + '</h3><p>' + tryLine(t.age) + '</p><div class="acts">' + ask(t.age) + '<a class="txt" href="tel:' + C.tel + '">Call ' + C.contact + '</a></div>' + fold(t) + '</div>');
        perch(b); wireFold($('#panel')); redraw();
        var q = $('#panel').getBoundingClientRect(), hh = $('.top').offsetHeight + 12; if (jump || q.bottom > innerHeight) scrollTo({ top: b.getBoundingClientRect().top + scrollY - hh - 60, behavior: jump ? 'auto' : 'smooth' });
      }
      $$('button.tile', box).forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
      function hash() { var b = location.hash && $('button.tile[data-t="' + location.hash.slice(1) + '"]', box); if (b && cur !== b) open(b, true); }
      addEventListener('hashchange', hash); setTimeout(hash, 120);
      box.classList.add('still'); perch($('[data-t="9u"]', box)); void box.offsetWidth; box.classList.remove('still');
      addEventListener('resize', function () { perch(cur || $('[data-t="9u"]', box)); });
    },
    tryouts: function () {
      var f = $('#tf'), b = $('#tage');
      function upd() { var m = +$('#tm').value, y = +$('#ty').value; if (!m || !y) { b.textContent = ''; return; } var a = leagueAge(m, y); b.textContent = a > 14 ? 'League age ' + a + '. The oldest Gnats team is 14U.' : a < 6 ? 'League age ' + a + '. Ask Justin Harwell.' : 'League age ' + a + ' for spring 2027.'; var r = $('input[name=team][value="' + Math.max(7, a) + 'U"]', f); if (r) r.checked = true; }
      $('#tm').onchange = $('#ty').onchange = upd;
      f.addEventListener('change', function (e) { if (e.target.name === 'pos' && $$('input[name=pos]:checked', f).length > 2) e.target.checked = false; });
      wire(f, function (d) { return !d.get('bm') || !d.get('by') ? 'Please pick a birth month and year.' : !d.get('team') ? 'Please pick a team.' : leagueAge(+d.get('bm'), +d.get('by')) > parseInt(d.get('team'), 10) ? 'League age is ' + leagueAge(+d.get('bm'), +d.get('by')) + (leagueAge(+d.get('bm'), +d.get('by')) > 14 ? '. The oldest Gnats team is 14U.' : ', so please pick ' + leagueAge(+d.get('bm'), +d.get('by')) + 'U or older.') : ''; }, function (d) { return ['Thanks, ' + d.get('parent').trim().split(' ')[0], 'Justin Harwell will get your note about ' + d.get('team') + '.']; });
      function choose(v) { var r = $('input[name=team][value="' + v + '"]', f); if (r) r.checked = true; }
      var q = /[?&]team=(\d+U)/.exec(location.search); if (q) choose(q[1]);
      document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-ask]'); if (!a || !f.isConnected) return; e.preventDefault();
        if ($('#fm').value && $('#fy').value) { $('#tm').value = $('#fm').value; $('#ty').value = $('#fy').value; upd(); }
        choose(a.dataset.ask); $('#form .hd').scrollIntoView();
      });
    },
    camp: function () {
      wire($('#cf'), null, function (d) { return ['Thanks, ' + d.get('parent').trim().split(' ')[0], 'Justin Harwell will get your note about the next camp.']; });
    },
    sponsors: function () {
      var dia = $('#dia'), g = $('.gnat', dia), xy = { single: [336, 200], double: [200, 64], triple: [64, 200], homerun: [200, 336] }, order = Object.keys(xy), bz = $('#bz'), f = $('#sf'), cur;
      function tot() { var l = level($('input[name=level]:checked', f).value); $('#stl').textContent = l.n; $('#st').textContent = money(l.price); }
      function land() {
        var b = $('[data-l="' + cur + '"]', dia), w = g.offsetWidth, h = w * 420 / 307;
        g.style.transform = 'translate(' + (b.offsetLeft - w * (cur === 'single' ? 0.72 : 0.62)) + 'px,' + (b.offsetTop - b.offsetHeight / 2 - h + 8) + 'px)';
      }
      function pick(id) {
        cur = id; var l = level(id), r = $('#sf') && $('input[name=level][value=' + id + ']', f);
        $$('button', dia).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === id)); });
        $('#run').setAttribute('d', 'M200 336' + order.slice(0, order.indexOf(id) + 1).map(function (s) { return 'L' + xy[s].join(' '); }).join(''));
        land();
        $('#lvp').innerHTML = '<h2>' + l.n + ', ' + money(l.price) + '</h2><ul class="perks">' + l.perks.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
        drawBanner(bz.value, id); if (r) { r.checked = true; tot(); }
      }
      $$('button', dia).forEach(function (b) { b.onclick = function () { pick(b.dataset.l); }; });
      var saved = ls.get('gnats_biz'); if (saved) { bz.value = saved; f.elements.biz.value = saved; }
      bz.addEventListener('input', function () { drawBanner(bz.value, cur); if ($('#sf')) f.elements.biz.value = bz.value; });
      f.addEventListener('change', function (e) { if (e.target.name === 'level') pick(e.target.value); });
      pick('double'); document.fonts.ready.then(land); addEventListener('resize', land);
      wire(f, null, function (d) { var l = level(d.get('level')); return ['Thank you, ' + d.get('biz').trim(), l.n + ', ' + money(l.price) + '. ' + (d.get('team') === 'No team preference' ? 'No team preference.' : 'For ' + d.get('team') + '.')]; });
    },
    golf: function () {
      var el = $('#drive'), g = $('.gnat', el);
      // one long drive: ball on the tee, a loop on the way because it is a Gnats event, and the pin
      function drive() {
        var W = el.clientWidth, H = el.clientHeight, big = W > 700, gy = H - (big ? 92 : 88), x0 = W * (big ? 0.07 : 0.1), x1 = big ? Math.min(W * 0.92, W - 84) : W * 0.84, arc = gy - (big ? 66 : 62), rr = big ? 34 : 19, pole = big ? 124 : 92, d = '', N = 120;
        for (var i = 0; i <= N; i++) { var q = i / N, lp = Math.max(0, Math.min(1, (q - 0.22) / 0.3)), h = big ? 0.012 : 0.03, t = q < 0.22 ? q / 0.22 * (0.36 - h) : q > 0.52 ? 0.36 + h + (q - 0.52) / 0.48 * (0.64 - h) : 0.36 - h + lp * 2 * h, a = lp * Math.PI * 2; d += (i ? 'L' : 'M') + (x0 + (x1 - x0) * t + Math.sin(a) * rr).toFixed(1) + ' ' + (gy - 14 - 4 * (arc - 14) * t * (1 - t) - (1 - Math.cos(a)) * rr * 0.9).toFixed(1); }
        $('svg', el).innerHTML = '<path d="M0 ' + gy + 'H' + W + '" stroke="#040707" stroke-width="5"/><path class="dots" d="' + d + '"/><path d="M' + (x0 - 8) + ' ' + (gy - 12) + 'h16M' + x0 + ' ' + (gy - 12) + 'v10" stroke="#040707" stroke-width="5" stroke-linecap="round"/><circle cx="' + x0 + '" cy="' + (gy - 23) + '" r="9.5" fill="#fff" stroke="#040707" stroke-width="4"/>' +
          '<ellipse cx="' + x1 + '" cy="' + gy + '" rx="17" ry="5" fill="#040707"/><path d="M' + x1 + ' ' + gy + 'V' + (gy - pole) + '" stroke="#040707" stroke-width="6" stroke-linecap="round"/><path d="M' + (x1 + 3) + ' ' + (gy - pole + 3) + 'l' + (big ? 62 : 40) + ' ' + (big ? 19 : 14) + 'l-' + (big ? 62 : 40) + ' ' + (big ? 19 : 14) + 'z" fill="#ed1d24" stroke="#040707" stroke-width="4" stroke-linejoin="round"/>';
        var w = g.offsetWidth; g.style.transform = 'translate(' + (x1 - w * 0.78) + 'px,' + (gy - pole - w * 420 / 307 + 8) + 'px)';
        $('.st.m', el).style.left = (x0 + (x1 - x0) * (big ? 0.5 : 0.42)) + 'px'; $('.st.m', el).style.top = (gy - (big ? 120 : 92)) + 'px';
      }
      drive(); addEventListener('resize', drive);
      wire($('#gf'), null, function (d) { return ['Thanks, ' + d.get('contact').trim().split(' ')[0], 'The club will get your note about the next golf tournament.']; });
    },
    buzz: function () {
      var box = $('#posts');
      function draw(a) {
        box.innerHTML = G.buzz.filter(function (b) { return !a || b.ages.indexOf(a) > -1; }).map(function (b) {
          return '<article class="post' + (b.img ? '' : ' solo') + '"><div class="ptx">' + stamp(b) + '<h3>' + b.t + '</h3><p>' + b.p + '</p>' + (b.link ? '<p><a class="txt" href="' + b.link[0] + '">' + b.link[1] + '</a></p>' : '') + '</div>' + (b.img ? '<div class="' + (b.img2 ? 'pics' : '') + '">' + pic(b.img) + (b.img2 ? pic(b.img2) : '') + '</div>' : '') + '</article>';
        }).join('<div class="gap" aria-hidden="true"></div>'); trail();
      }
      var qa = /[?&]age=(\d+)/.exec(location.search), on = qa && $('#bf [data-a="' + qa[1] + '"]'); if (on) $$('#bf button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === on)); });
      draw(on ? +qa[1] : 0); $$('#bf button').forEach(function (b) { b.onclick = function () { $$('#bf button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(+b.dataset.a); }; });
    },
    contact: function () { wire($('#xf'), null, function (d) { return ['Thanks, ' + d.get('name').trim().split(' ')[0], C.contact + ' will get your note.']; }); }
  };

  /* ---------- go ---------- */
  $('#app').innerHTML = top() + '<main id="main">' + P[page]() + '</main>' + foot();
  var sh = $('#sheet'), mb = $('.mbtn');
  function menu(on) { sh.classList.toggle('on', on); mb.setAttribute('aria-expanded', String(on)); document.documentElement.style.overflow = on ? 'hidden' : ''; (on ? $('.x', sh) : mb).focus({ preventScroll: true }); }
  mb.onclick = function () { menu(true); }; $('.x', sh).onclick = function () { menu(false); }; sh.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
  headGame(); if (INIT[page]) INIT[page](); runFinder(); wireFold(document); flights(); lightbox(); avg(); trail();
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
  if (document.fonts) document.fonts.ready.then(function () { flights(); redraw(); });
  var lw = innerWidth; addEventListener('resize', function () { if (innerWidth !== lw) { lw = innerWidth; flights(); } redraw(); });
  if (window.ResizeObserver) new ResizeObserver(redraw).observe($('#main'));
  addEventListener('load', redraw);
})();
