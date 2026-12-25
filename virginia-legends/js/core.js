/* Shared parts: chart symbols, header, menu, footer, and the chart itself. */
(function () {
  'use strict';
  var V = window.V, K = window.LG = {};
  K.app = document.getElementById('app'); K.page = document.body.dataset.p;
  var esc = K.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $ = K.$ = function (s, r) { return (r || document).querySelector(s); }, $$ = K.$$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  K.q = function (k) { return new URLSearchParams(location.search).get(k); };
  var tel = K.tel = function (p) { return '<a href="tel:' + p.replace(/\D/g, '') + '">' + p + '</a>'; };
  var mail = K.mail = function (m) { return '<a href="mailto:' + m + '">' + m + '</a>'; };

  /* ---------- chart symbols, drawn for this site ---------- */
  var S = 'fill="#54acea" stroke="#0b0f15" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var N = 'fill="none" stroke="#0b0f15" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var SY = {
    ball: '<circle cx="20" cy="20" r="14" fill="#e6f04a" stroke="#0b0f15" stroke-width="2"/><path d="M11 10c5 6 5 14 0 20M29 10c-5 6-5 14 0 20" fill="none" stroke="#d2372c" stroke-width="2.2"/>',
    plate: '<path d="M7 8h26v14L20 34 7 22z" ' + S + '/>',
    diamond: '<path d="M20 5l15 15-15 15L5 20z" ' + S + '/><path d="M20 13l7 7-7 7-7-7z" fill="#fff" stroke="#0b0f15" stroke-width="2"/>',
    flag: '<path d="M12 6v29" ' + N + '/><path d="M12 7l21 7-21 8z" ' + S + '/>',
    cup: '<path d="M12 7h16v8a8 8 0 01-16 0z" ' + S + '/><path d="M12 9H6c0 6 3 8 7 8M28 9h6c0 6-3 8-7 8M20 23v6M13 33h14l-2-4H15z" ' + N + '/>',
    anchor: '<circle cx="20" cy="9" r="4" ' + S + '/><path d="M20 13v21M12 18h16M7 24c1 7 6 10 13 10s12-3 13-10" ' + N + '/>',
    frame: '<path d="M6 9h28v22H6z" ' + S + '/><path d="M6 27l9-9 7 7 4-4 8 7v3H6z" fill="#fff" stroke="#0b0f15" stroke-width="2" stroke-linejoin="round"/>',
    golf: '<ellipse cx="20" cy="31" rx="13" ry="4" ' + S + '/><path d="M20 6v25" ' + N + '/><path d="M20 7l13 5-13 5z" ' + S + '/>',
    light: '<path d="M16 14h8l3 20H13z" ' + S + '/><path d="M15 8h10v6H15zM14.6 22h10.800M4 8l7 2M36 8l-7 2" ' + N + '/>',
    star: '<path d="M20 4l4.200 10.800L36 16l-9 7.500L30 35l-10-6.500L10 35l3-11.500L4 16l11.800-1.200z" ' + S + '/>',
    p: '<circle cx="20" cy="20" r="14" ' + S + '/><circle cx="20" cy="20" r="4" fill="#0b0f15"/>',
    c: '<path d="M8 7h24v13c0 8-5 13-12 15C13 33 8 28 8 20z" ' + S + '/><path d="M8 16h24M20 16v18" ' + N + '/>',
    of: '<path d="M5 29C10 9 30 9 35 29z" ' + S + '/><path d="M20 29v-7" ' + N + '/>',
    all: '<path d="M8 10h24M8 20h24M8 30h24" ' + N + '/>',
    x: '<path d="M9 9l22 22M31 9L9 31" fill="none" stroke="#0b0f15" stroke-width="3" stroke-linecap="round"/>'
  };
  var sy = K.sy = function (n) { return '<svg viewBox="0 0 40 40" aria-hidden="true">' + SY[n] + '</svg>'; };
  K.SY = SY;

  var NAV = K.NAV = [
    ['teams.html', 'plate', 'Teams', 'Nine teams for 2026 to 2027, 10U through 18U'],
    ['tryouts.html', 'flag', 'Tryouts', 'Private tryouts in Hampton Roads and Charlottesville'],
    ['players.html', 'diamond', 'Players', '16U and 18U, by position and class'],
    ['alumnae.html', 'ball', 'Alumnae', '207 names and the college beside each one'],
    ['news.html', 'cup', 'News', 'Summer 2026 finishes'],
    ['about.html', 'anchor', 'About and coaches', 'Who runs the club and what it stands for'],
    ['photos.html', 'frame', 'Photos', 'From the circle, the box and the dugout'],
    ['golf.html', 'golf', 'Golf tournament', 'Sponsor a hole, bring a foursome'],
    ['contact.html', 'light', 'Contact', 'Call Eddie or email Heidi']
  ];
  K.keyList = function (rows) { return '<ul class="key">' + rows.map(function (r) { return '<li><a href="' + r[0] + '">' + sy(r[1]) + '<span><b>' + r[2] + '</b><span>' + r[3] + '</span></span></a></li>'; }).join('') + '</ul>'; };

  K.head = function () {
    var h = document.createElement('header'), here = location.pathname.split('/').pop(); h.className = 'top';
    h.innerHTML = '<div class="w">' + (K.page === 'home' ? '<a class="brand" href="index.html" aria-label="Virginia Legends home"><img class="el" src="img/L.webp" alt="" width="260" height="213"><span>Virginia Legends</span></a>' : '<a class="brand" href="index.html" aria-label="Virginia Legends home"><img class="lg" src="img/logo.webp" alt="Virginia Legends" width="853" height="424"></a>') +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' aria-current="page"' : '') + '>' + n[2].replace(' and coaches', '').replace(' tournament', '') + '</a>'; }).join('') + '</nav>' +
      '<button class="mbtn op" aria-expanded="false" aria-controls="menu">' + sy('all') + 'Menu</button></div><div class="rule"></div>';
    document.body.insertBefore(h, document.body.firstChild);
    var m = document.createElement('div'); m.className = 'menu'; m.id = 'menu'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Menu');
    m.innerHTML = '<div class="hd"><b>Legend</b><button class="mbtn cl">' + sy('x') + 'Close</button></div><div class="framed"><div class="in">' + K.keyList([['index.html', 'star', 'Home', 'Back to the chart']].concat(NAV)) + '</div></div>';
    document.body.appendChild(m);
    var b = $('.op', h);
    function set(o) { m.classList.toggle('on', o); b.setAttribute('aria-expanded', o); document.documentElement.style.overflow = o ? 'hidden' : ''; if (o) $('.cl', m).focus(); else b.focus(); }
    b.onclick = function () { set(true); }; $('.cl', m).onclick = function () { set(false); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) set(false); });
  };
  K.foot = function () {
    var f = document.createElement('footer'); f.className = 'foot';
    f.innerHTML = '<div class="rule"></div><div class="w"><img src="img/L.webp" alt="" width="260" height="213"><p>' + tel(V.phoneA) + ' or ' + tel(V.phoneB) + '<br>' + mail(V.email) + '<br><a href="' + V.fb + '">Facebook</a>, <a href="' + V.ig + '">Instagram</a>, <a href="' + V.x + '">X</a></p><p class="fine">Sample site built for Virginia Legends by Main Line Web Design. Not the club\'s official site.</p></div>';
    document.body.appendChild(f);
  };

  /* ---------- forms: our own words under an empty field, and the field never hides behind the header ---------- */
  K.form = function (f, done) {
    f.noValidate = true;
    function mark(i, on) {
      var m = i.nextElementSibling; if (!m || !m.classList.contains('miss')) { m = document.createElement('span'); m.className = 'miss'; i.insertAdjacentElement('afterend', m); }
      m.textContent = on ? 'Please fill this in.' : ''; i.setAttribute('aria-invalid', on ? 'true' : 'false');
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var need = $$('[required]', f), bad = need.filter(function (i) { return !i.value.trim(); });
      need.forEach(function (i) { mark(i, bad.indexOf(i) > -1); });
      if (!bad.length) return done();
      bad[0].focus({ preventScroll: true }); bad[0].closest('label').scrollIntoView({ block: 'center' });
    });
    f.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) mark(e.target, false); });
  };

  /* ---------- the chart ---------- */
  // same map projection the outlines were drawn with (Albers, kilometers east and south of 77.5 W, 37 N)
  var D = Math.PI / 180, pn = (Math.sin(33 * D) + Math.sin(43 * D)) / 2, pc = Math.pow(Math.cos(33 * D), 2) + 2 * pn * Math.sin(33 * D), pr = 6371 * Math.sqrt(pc - 2 * pn * Math.sin(37 * D)) / pn;
  K.proj = function (lon, lat) { var r = 6371 * Math.sqrt(pc - 2 * pn * Math.sin(lat * D)) / pn, t = pn * (lon + 77.5) * D; return [r * Math.sin(t), r * Math.cos(t) * -1 + pr].map(function (v, i) { return +(i ? -v : v).toFixed(2); }); };
  var byC = K.byC = {}; ALUM.forEach(function (a) { a[2].forEach(function (k) { (byC[k] = byC[k] || []).push(a); }); });
  K.svg = function (o) {
    var C = o.roads ? window.ROADS : window.CHART, s = '<svg class="map" viewBox="' + o.vb.map(function (n) { return n.toFixed(1); }).join(' ') + '" preserveAspectRatio="' + (o.par || 'xMidYMid slice') + '" role="img" aria-label="' + esc(o.label) + '">';
    s += '<path class="b2" d="' + C.b2 + '"/><path class="b1" d="' + C.b1 + '"/><path class="grat" d="' + C.grat + '"/>' + (C.bridge ? '<path class="brg" d="' + C.bridge + '"/>' : '') + '<path class="land" d="' + C.land + '"/>' + (C.borders ? '<path class="bord" d="' + C.borders + '"/>' : '') + '<path class="va" d="' + C.va + '"/>';
    if (o.snd) { // the soundings: alumnae class years, or whatever numbers the page hands over
      var seen = 0, ys = o.nums || ALUM.map(function (a) { return a[0]; }).filter(function (y, i, l) { return l.indexOf(y) === i; }).map(function (y) { return '\u2019' + String(y).slice(2); });
      s += '<g aria-hidden="true">' + C.snd.map(function (p, i) { var v = o.vb; if (typeof o.snd === 'function' && !o.snd(p[0], p[1])) return ''; if (o.nums) { if (p[0] < v[0] || p[0] > v[0] + v[2] || p[1] < v[1] || p[1] > v[1] + v[3]) return ''; i = seen++; } return '<text class="snd" x="' + p[0] + '" y="' + p[1] + '">' + ys[(i * 7) % ys.length] + '</text>'; }).join('') + '</g>';
    }
    return s + (o.under || '') + '<g class="pins"></g>' + (o.over || '') + '</svg>';
  };
  K.BALL = '<circle r="10" fill="#e6f04a" stroke="#0b0f15" stroke-width="1.7"/><path d="M-6-7.200c3.600 4.400 3.600 10 0 14.400M6-7.200c-3.600 4.400-3.600 10 0 14.400" fill="none" stroke="#d2372c" stroke-width="1.700"/><circle class="h" r="14" stroke-width="3.500"/>';
  var unit = K.unit = function (svg) { var m = svg.getScreenCTM(); return m ? 1 / m.a : 1; };
  K.pins = function (svg, px, ok) { // px = ball radius on screen; busier colleges get a slightly bigger ball
    var u = unit(svg), g = $('.pins', svg), ks = Object.keys(COLL).filter(function (k) { return COLL[k].x != null && (!ok || ok(k)); }).sort(function (a, b) { return byC[a].length - byC[b].length; });
    g.innerHTML = ks.map(function (k) { var c = COLL[k], r = (px + Math.min(7, byC[k].length - 1) * px * .08) * u / 10; return '<g class="pin" data-k="' + k + '" transform="translate(' + c.x + ' ' + c.y + ') scale(' + r.toFixed(3) + ')">' + K.BALL + '</g>'; }).join('');
  };
  K.near = function (svg, e, ks) {
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(svg.getScreenCTM().inverse());
    var best = null, bd = 34 * unit(svg); ks.forEach(function (k) { var c = COLL[k], d = Math.hypot(c.x - p.x, c.y - p.y); if (d < bd) { bd = d; best = k; } }); return best;
  };
  function dist(a, b) { return Math.hypot(COLL[a].x - COLL[b].x, COLL[a].y - COLL[b].y); }
  K.collegeCard = function (k) {
    var c = COLL[k], l = byC[k];
    return '<h3>' + esc(c.n) + '</h3><p class="t">' + (c.t ? esc(c.t) + '. ' : '') + l.length + (l.length === 1 ? ' Legend' : ' Legends') + '</p><ul>' + l.map(function (a) { return '<li><span>' + esc(a[1]) + '</span><span>Class of ' + a[0] + '</span></li>'; }).join('') + '</ul>';
  };
  // crowd(keys): called when a tap lands on several balls at once. Returns true if it zoomed in instead of picking one.
  K.tapChart = function (box, svg, crowd) {
    var seen = {};
    function shown() { return $$('.pin', svg).map(function (p) { return p.dataset.k; }); }
    function close() { var o = $('.ccard', box); if (o) o.remove(); $$('.pin.sel', svg).forEach(function (p) { p.classList.remove('sel'); }); }
    function open(k) {
      seen[k] = 1; close(); $$('.pin', svg).forEach(function (p) { if (p.dataset.k === k) { p.classList.add('sel'); p.parentNode.appendChild(p); } });
      var nx = shown().filter(function (j) { return !seen[j]; }).sort(function (i, j) { return dist(i, k) - dist(j, k); })[0], d = document.createElement('div');
      d.className = 'ccard'; d.innerHTML = '<button class="x" aria-label="Close">' + sy('x') + '</button><div class="cb">' + K.collegeCard(k) + '</div>' + (nx ? '<button class="nx">Next closest: ' + esc(COLL[nx].n) + '</button>' : '');
      box.appendChild(d); var cb = $('.cb', d), more = function () { cb.classList.toggle('more', cb.scrollTop + cb.clientHeight < cb.scrollHeight - 4); }; cb.onscroll = more; more(); $('.x', d).onclick = function () { seen = {}; close(); }; if (nx) $('.nx', d).onclick = function () { open(nx); };
    }
    svg.addEventListener('click', function (e) {
      var k = K.near(svg, e, shown()); seen = {}; if (!k) return close();
      var by = shown().filter(function (j) { return dist(j, k) < 17 * unit(svg); });
      if (!(crowd && by.length > 1 && crowd(by))) open(k);
    });
    return { open: open, close: close };
  };
})();
