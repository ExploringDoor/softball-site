/* North Jersey Vipers sample site. Plain JS, no build step. data.js holds the content, viper.js draws the snake, this file draws each page. */
(function () {
  'use strict';
  var D = window.NJV, C = D.club, V = window.Viper, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var INK = '#0b0c0a', LIME = '#8dc742', KEY = 'njv_';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function get(k) { try { return JSON.parse(localStorage.getItem(KEY + k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function wide() { return window.innerWidth >= 1160; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function pl(id) { return D.players.filter(function (p) { return p[0] === id; })[0]; }
  function onTeam(id) { return D.players.filter(function (p) { return p[7] === id; }); }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function tel() { return 'tel:' + C.phone.replace(/\D/g, ''); }
  function has(l, x) { return l.indexOf(x) > -1; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function logo(body, eye) { return '<svg viewBox="40 36 1310 524" role="img" aria-label="North Jersey Vipers Softball">' + window.vlogo(body || INK, eye || LIME) + '</svg>'; }
  function pic(src, alt, pos) { return '<span class="fr"><img src="img/' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }
  function mono(n) { return '<span class="fr"><span class="mono" aria-hidden="true">' + n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2) + '</span></span>'; }
  /* the club's pinstripe jersey from behind: number only, no name, class year on the left sleeve, as on the club's uniform page */
  function jersey(p) {
    var id = 'jb-' + p[0], J = 'M112 40Q150 56 188 40L236 60Q264 74 274 106L298 192L242 210L233 178L237 372Q150 392 63 372L67 178L58 210L2 192L26 106Q36 74 64 60Z', st = '', x;
    for (x = 8; x < 296; x += 12) st += 'M' + x + ' 30V396';
    return '<span class="fr fr--j"><svg viewBox="0 0 300 412" role="img" aria-label="' + esc(p[1]) + ', number ' + p[2] + '"><defs><clipPath id="' + id + '"><path d="' + J + '"/></clipPath></defs><path d="' + J + '" fill="#fff"/><path d="' + st + '" clip-path="url(#' + id + ')" stroke="#2f5a26" stroke-width="1.3" fill="none"/>' +
      '<path d="M64 60Q70 120 67 178M236 60Q230 120 233 178M10 178L60 194M290 178L240 194" fill="none" stroke="#0b0c0a" stroke-width="1.6"/><path d="M112 40Q150 56 188 40L184 33Q150 47 116 33Z" fill="#0b0c0a"/>' +
      '<text transform="translate(150 262) scale(1 1.85)" text-anchor="middle" class="jb" font-size="' + (String(p[2]).length > 1 ? 84 : 104) + '">' + p[2] + '</text><text transform="translate(40 146) rotate(17) scale(1 1.5)" text-anchor="middle" class="jb jb--s" font-size="17">' + String(p[5]).slice(2) + '</text></svg></span>';
  }
  function face(c) { return D.coachPics[c.id] ? pic('coaches/' + c.id + '.webp', c.name, D.coachPics[c.id]) : mono(c.name); }
  /* p = [file, width, height, alt, caption] */
  function fig(p, style) { return p ? '<figure class="ph"' + (style ? ' style="' + style + '"' : '') + '><img src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[3]) + '" loading="lazy">' + (p[4] ? '<figcaption>' + p[4] + '</figcaption>' : '') + '</figure>' : ''; }
  function sec(cls, html, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + html + '</div></section>'; }
  function press(el, fn) { el.addEventListener('click', fn); el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } }); }

  /* ---------- header, menu, footer ---------- */
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['season.html', 'The year'], ['training.html', 'Training'], ['coaches.html', 'Coaches'], ['alumni.html', 'Alumni'], ['story.html', 'Our story']];
  var MORE = [['families.html', 'For parents'], ['photos.html', 'Photos'], ['news.html', 'News'], ['scholarship.html', 'Scholarship'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd' + (page === 'home' ? ' hd--home' : '') + '"><div class="hd__in">' +
      (page === 'home' ? '<p class="hd__say">Girls travel softball,<br> Futures to 18U</p>' : '') + '<a class="hd__logo" href="index.html" aria-label="North Jersey Vipers home">' + logo() + '</a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="mb" aria-label="Open menu" aria-expanded="false" aria-controls="sheet"><svg viewBox="0 0 34 26" aria-hidden="true"><path d="M1 5H33M1 13H33M1 21H33" stroke="' + INK + '" stroke-width="3"/></svg></button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><a class="hd__logo" href="index.html" aria-label="Home">' + logo() + '</a><button class="sheet__x" id="mx" aria-label="Close menu"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 3L23 23M23 3L3 23" stroke="' + INK + '" stroke-width="3"/></svg></button></div>' +
      '<ul><li><a href="tryouts.html">Tryouts</a></li>' + NAV.concat(MORE).map(function (n) { return '<li>' + a(n) + '</li>'; }).join('') + '</ul><p class="sheet__call">Call or text Bob: <a href="' + tel() + '">' + C.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in"><a href="index.html" aria-label="Home">' + logo('#fff') + '</a><ul>' +
      [['tryouts.html', 'Tryouts'], ['teams.html', 'Teams'], ['families.html', 'For parents'], ['register.html', 'Register'], ['contact.html', 'Contact']].map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') +
      '<li><a href="' + tel() + '">' + C.phone + '</a></li><li><a href="' + C.ig + '" rel="noopener">Instagram</a></li></ul>' +
      '<p>Sample site built for North Jersey Vipers by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* ---------- the viper across the bottom of each page head: its bands are the page's own links ---------- */
  function strip(items, on, next) {
    var w = wide(), mid = !w && window.innerWidth >= 560, big = w || mid, W = w ? 1200 : mid ? window.innerWidth : 375, y = w ? 46 : mid ? 40 : 34, h = w ? 27 : mid ? 25 : 23, x0 = w ? 150 : mid ? 120 : 24, x1 = w ? 985 : mid ? W - 178 : 262, H = 2 * y;
    var n = items.length, q = (x1 - x0) / 4, up = big ? 26 : 20;
    var v = new V({ start: [big ? 6 : -20, y - up], path: [['C', big ? x0 / 3 : -6, y - up, big ? x0 * .53 : 2, y, x0, y], ['C', x0 + q * .7, y, x0 + q * 1.3, y + 5, x0 + 2 * q, y + 3], ['C', x0 + q * 2.7, y + 1, x0 + q * 3.3, y - 3, x1, y], ['L', x1 + (w ? 76 : mid ? 54 : 32), y]] });
    var k = w ? 1.02 : mid ? .9 : .68, m = v.sp.marks; v.wk = (big ? [[0, 1.5], [m[1] * .6, h * .8], [m[1], h]] : [[0, h * .7], [m[1], h]]).concat([[m[3] + (big ? 10 : 7), h], [m[4], 15 * k]]);
    var s = '<path d="' + v.piece(0, v.sp.len) + '" fill="' + INK + '"/><path d="' + v.scales(2, v.sp.len - 2, 14) + '" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width=".8"/>';
    if (big) s += '<path d="' + v.diamonds(m[0] + 44, m[1] - 20, 26) + '" fill="' + LIME + '"/>';
    var L = (m[3] - m[1]) / n;
    items.forEach(function (it, i) {
      var a = m[1] + L * i, c = v.sp.at(a + L / 2 + 5), r = Math.atan2(c.ty, c.tx) * 180 / Math.PI;
      s += '<a class="b' + (i === on ? ' on' : '') + '" href="' + it[1] + '"' + (i === on ? ' aria-current="true"' : '') + ' aria-label="' + esc(it[2] || it[0]) + '"><path class="f" d="' + v.piece(a, a + L, 8, 8) + '"/><text transform="translate(' + c.x.toFixed(1) + ' ' + (c.y + 4.6).toFixed(1) + ') rotate(' + r.toFixed(1) + ')"' + (big ? ' style="font-size:' + (w ? 17 : 15) + 'px"' : '') + '>' + it[0] + '</text></a>';
    });
    s += v.head(k, { body: INK, eye: LIME });
    return '<div class="stripw' + (next === INK ? ' stripw--k' : '') + '" style="--nx:' + (next === INK ? LIME : next || '#fff') + '"><div class="wrap" style="padding:0"><svg class="strip" viewBox="0 0 ' + W + ' ' + H + '" role="navigation" aria-label="On this page">' + s + '</svg></div></div>';
  }
  function mast(title, lead, items, on, next) {
    return '<div class="mast"><div class="wrap"><h1>' + title + '</h1>' + (lead ? '<p>' + lead + '</p>' : '') + '</div></div>' + strip(items, on == null ? -1 : on, next);
  }
  var LV = [['10U', 'teams.html#futures-10u', 'Futures and 10U'], ['12U', 'teams.html#12u-white', '12U'], ['14U', 'teams.html#14u-white', '14U'], ['16U', 'team.html?t=16u-germano', '16U'], ['18U', 'team.html?t=18u', '18U']];

  /* ---------- first screen: the S of the wordmark runs on and becomes the birth year chart ---------- */
  function heroSvg() {
    var w = wide(), k, ox, oy, v, m, rows, s = '', lab = '';
    function L(x, y) { return [ox + x * k, oy + y * k]; }
    function band(a, b, y) {
      var c = v.sp.at((a + b) / 2 + (w ? 8.6 : 6)); c.x -= w ? .9 : .6; /* centred between notch and point; the font sits a hair right of its anchor */
      return '<g class="b" role="button" tabindex="0" data-y="' + y + '" aria-label="Born ' + y + '"><path class="f" d="' + v.piece(a + .6, b - .6, w ? 10 : 7, w ? 10 : 7) + '"/><text x="' + c.x.toFixed(1) + '" y="' + (c.y + (w ? 6 : 4.4)).toFixed(1) + '" font-size="' + (w ? 17 : 12.4) + '">' + y + '</text></g>';
    }
    if (!w) {
      k = 355 / 1378; ox = 10; oy = -4;
      var a0 = L(1306, 424), a1 = L(1291, 468), a2 = L(1268, 512), R = 38, y1 = 216, y2 = y1 + 76, y3 = y2 + 76, xl = 64, xr = 307;
      v = new V({ start: a0, path: [['C', a1[0] + 2, a1[1] - 7, a1[0], a1[1], a2[0], a2[1]], ['C', a2[0] - 9, a2[1] + 16, 319, 162, 330, 180], ['C', 339, 196, 332, y1, xr, y1], ['L', xl, y1], ['A', xl, y1 + R, R, -90, -270], ['L', xr, y2], ['A', xr, y2 + R, R, -90, 90], ['L', xl, y3], ['A', xl, y3 + R - 2, R - 2, -90, -270], ['L', 74, y3 + 2 * R - 4]] });
      m = v.sp.marks; v.wk = [[0, 3.6], [m[1], 5], [m[3], 17], [m[4], 21], [m[6], 22], [m[8], 22.5], [m[9] - 12, 17], [m[10], 12]];
      rows = [[m[3], m[4], [2019, 2018, 2017, 2016]], [m[5], m[6], [2015, 2014, 2013, 2012]], [m[7], m[8], [2011, 2010, 2009, 2008]]];
      s = window.vlogo(INK, LIME, ox, oy, k) + '<path d="' + v.piece(0, v.sp.len) + '" fill="' + INK + '"/><path d="' + v.scales(34, v.sp.len - 4, 13) + '" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width=".8"/>' +
        '<path d="' + v.diamonds(m[1] + 4, m[3] - 20, 19) + v.diamonds(m[4] + 21, m[5] - 12, 24) + v.diamonds(m[6] + 21, m[7] - 12, 24) + v.diamonds(m[8] + 21, m[9] - 8, 23) + '" fill="' + LIME + '"/>';
      rows.forEach(function (r) { var n = (r[1] - r[0]) / 4; r[2].forEach(function (y, i) { s += band(r[0] + n * i, r[0] + n * (i + 1), y); }); });
      [['10U', 95, y1], ['Futures', 217, y1], ['12U', 126, y2], ['14U', 247, y2], ['18U', 126, y3], ['16U', 247, y3]].forEach(function (l) { lab += '<text class="vl" x="' + l[1] + '" y="' + (l[2] - 28) + '" text-anchor="middle">' + l[0] + '</text>'; });
      return '<svg viewBox="0 0 375 578">' + s + lab + '<text class="vq" x="16" y="167" font-size="15.6">What year was she born?</text>' + v.head(.8, { body: INK, eye: LIME }) + '</svg>';
    }
    /* wide: two rows, so the head comes out right at the answer card */
    k = 640 / 1378; ox = 0; oy = -10;
    var b0 = L(1306, 424), b1 = L(1291, 468), b2 = L(1268, 512), Y1 = 330, r2 = 54, Y2 = Y1 + 2 * r2, X0 = 96, bw = 84, bu = 90, X1 = X0 + 8 * bw + 10;
    v = new V({ start: b0, path: [['C', b1[0] + 3, b1[1] - 12, b1[0], b1[1], b2[0], b2[1]], ['C', b2[0] - 14, b2[1] + 26, 556, 294, 542, 312], ['C', 528, Y1, 508, Y1, 482, Y1], ['L', X0, Y1], ['A', X0, Y1 + r2, r2, -90, -270], ['L', X1, Y2], ['C', X1 + 20, Y2, X1 + 34, Y2, X1 + 58, Y2]] });
    m = v.sp.marks; v.wk = [[0, 6.6], [m[1], 9], [m[3], 27], [m[4], 30], [m[6] + 12, 31], [m[7], 16]];
    s = window.vlogo(INK, LIME, ox, oy, k) + '<path d="' + v.piece(0, v.sp.len) + '" fill="' + INK + '"/><path d="' + v.scales(60, v.sp.len - 4, 17) + '" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1"/><path d="' + v.diamonds(m[1] + 10, m[3] - 26, 26) + v.diamonds(m[4] + 30, m[5] - 10, 32) + '" fill="' + LIME + '"/>';
    [2019, 2018, 2017, 2016].forEach(function (y, i) { s += band(m[3] + bu * i, m[3] + bu * (i + 1), y); });
    [2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008].forEach(function (y, i) { s += band(m[5] + bw * i, m[5] + bw * (i + 1), y); });
    [['Futures', 482 - 1.5 * bu, Y1], ['10U', 482 - 3.5 * bu, Y1], ['12U', X0 + bw + 5, Y2], ['14U', X0 + 3 * bw + 5, Y2], ['16U', X0 + 5 * bw + 5, Y2], ['18U', X0 + 7 * bw + 5, Y2]].forEach(function (l) { lab += '<text class="vl" style="font-size:18px" x="' + l[1] + '" y="' + (l[2] - 41) + '" text-anchor="middle">' + l[0] + '</text>'; });
    return '<svg viewBox="0 0 1200 524">' + s + lab + '<text class="vq" x="648" y="366" font-size="23">What year was she born?</text>' + v.head(1.06, { body: INK, eye: LIME }) + '</svg>';
  }
  function answer(y) {
    var lv = D.levels[D.years[y]], one = lv.teams.length === 1, t = team(lv.teams[0]);
    var who = lv.name === 'Futures' || lv.name === '10U' ? 'Coach Sheila\'s group' : one ? 'Coach ' + t.lead[0].split(',')[0] : lv.teams.map(function (i) { return team(i).name; }).join(' or ');
    return '<b>' + lv.name + '</b><span>' + lv.say + '. ' + who + '.</span><a href="' + (one ? 'team.html?t=' + t.id : 'teams.html#' + t.id) + '">' + (one ? 'Meet the team' : 'Meet both teams') + '</a><a href="tryouts.html?y=' + y + '#ask">Ask about ' + (lv.name === 'Futures' ? 'a' : (lv.name === '18U' ? 'an ' : 'a ') + lv.name) + ' spot</a>';
  }
  function drawHero() {
    var box = $('#hero'), y = drawHero.y || 2014;
    box.innerHTML = '<div class="hero__s">' + heroSvg() + '<div class="ans" id="ans" aria-live="polite">' + answer(y) + '</div></div>' + (wide() ? '<figure class="hero__p"><img src="img/teams/18u-wide.webp" width="1200" height="657" alt="The 18U Vipers in pinstripes on a dark infield"><figcaption>18U media day, 2025/26 season.</figcaption></figure>' : '');
    function mark() { $$('.b', box).forEach(function (g) { var gy = +g.getAttribute('data-y'); g.classList.toggle('on', gy === y); g.classList.toggle('lv', gy !== y && D.years[gy] === D.years[y]); g.setAttribute('aria-pressed', gy === y); }); }
    mark();
    $$('.b', box).forEach(function (g) { press(g, function () { y = drawHero.y = +g.getAttribute('data-y'); mark(); $('#ans').innerHTML = answer(y); }); });
    /* once the big wordmark has scrolled away, the header shows the small one */
    var hd = $('.hd'); if (window.IntersectionObserver) new IntersectionObserver(function (e) { hd.classList.toggle('hd--logo', !e[0].isIntersecting); }, { rootMargin: '-64px 0px 0px 0px' }).observe($('.hero__w'));
  }

  /* ---------- the town map: #weareeverywhere ---------- */
  function mapSvg() {
    var W = 375, la0 = 41.178, la1 = 40.806, lo0 = -74.298, kx = Math.cos(41.03 * Math.PI / 180), sc = W / ((-73.868 - lo0) * kx), H = (la0 - la1) * sc;
    function p(la, lo) { return [(lo - lo0) * kx * sc, (la0 - la) * sc]; }
    function ln(a) { return a.map(function (q, i) { var z = p(q[0], q[1]); return (i ? 'L' : 'M') + z[0].toFixed(1) + ' ' + z[1].toFixed(1); }).join(''); }
    var river = [[41.23, -73.955], [41.175, -73.915], [41.13, -73.892], [41.08, -73.888], [41.03, -73.89], [40.99, -73.895], [40.94, -73.912], [40.89, -73.93], [40.85, -73.947], [40.79, -73.978], [40.74, -74.005]];
    var s = '<path id="hud" d="' + ln(river) + '" fill="none" stroke="#c6d8a6" stroke-width="19" stroke-linejoin="round"/><text class="hudn" dy="3.8"><textPath href="#hud" startOffset="50%">Hudson River</textPath></text>';
    s += '<path d="' + ln([[41.357, -74.695], [40.998, -73.902]]) + '" stroke="' + INK + '" stroke-width="1.3" stroke-dasharray="5 5"/>';
    s += '<text class="vl" x="164" y="24">New York</text><text class="vl" x="10" y="318">New Jersey</text>';
    /* true positions, then pushed apart just enough for a thumb. Warwick is off the map to the northwest, so it is pinned at the edge */
    var P = D.towns.map(function (t) { return t[0] === 'Warwick' ? [76, 17] : p(t[2], t[3]); }), O = P.map(function (q) { return q.slice(); }), it, i, j;
    for (it = 0; it < 240; it++) {
      for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) { var dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], d = Math.hypot(dx, dy) || .1, g = 25 - d; if (g > 0) { dx = dx / d * g * .25; dy = dy / d * g * .25; P[i][0] -= dx; P[i][1] -= dy; P[j][0] += dx; P[j][1] += dy; } }
      P.forEach(function (q, n) { q[0] += (O[n][0] - q[0]) * .02; q[1] += (O[n][1] - q[1]) * .02; });
    }
    s += '<path d="M64 13L52 6M52 6L55 12.5M52 6L59 5.5" fill="none" stroke="' + INK + '" stroke-width="1.6"/><text id="wlab" x="87" y="21" style="font:600 12px var(--body)">Warwick</text>';
    D.towns.forEach(function (t, i) { var x = P[i][0].toFixed(1), y = P[i][1].toFixed(1); s += '<g class="dot" role="button" tabindex="0" data-i="' + i + '" data-x="' + x + '" data-yy="' + y + '" aria-label="' + t[0] + ', ' + t[1] + '"><circle cx="' + x + '" cy="' + y + '" r="12.5" fill="transparent"/><path transform="translate(' + x + ' ' + y + ')" d="M0 -10L6.2 0L0 10L-6.2 0Z"/></g>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H.toFixed(0) + '" aria-label="Map of the towns on this season\'s rosters">' + s + '<g id="tag" pointer-events="none"></g></svg>';
  }
  function townMap(photo) {
    return '<div class="grid g64"><div>' + (photo ? fig(photo, 'margin:0 0 30px') : '') + '<h2>#weareeverywhere</h2><p class="lead">The five youngest teams come from ' + D.towns.length + ' towns this season. Who could you carpool with?</p>' +
      '<div class="fld" style="margin-top:20px"><label for="tsel">Your town</label><select id="tsel">' + D.towns.map(function (t, i) { return [t[0], i, t[1]]; }).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }).map(function (t) { return '<option value="' + t[1] + '">' + t[0] + ', ' + t[2] + '</option>'; }).join('') + '</select></div><div class="map__say" id="msay" aria-live="polite"></div></div><div class="map" id="map">' + mapSvg() + '</div></div>';
  }
  function wireMap() {
    var m = $('#map'); if (!m) return; var sv = $('svg', m), dots = $$('.dot', m);
    function show(i) {
      var t = D.towns[i], el = dots[i], x = +el.getAttribute('data-x'), y = +el.getAttribute('data-yy'), g = $('#tag', m);
      dots.forEach(function (d) { d.classList.toggle('on', d === el); d.setAttribute('aria-pressed', d === el); });
      $('#msay').innerHTML = '<b>' + t[0] + ', ' + t[1] + '</b>On the roster this season: ' + t[4].map(function (z) { return '<a class="lnk" style="padding:0" href="team.html?t=' + z + '">' + team(z).name + '</a>'; }).join(', '); $('#tsel').value = String(i); $('#wlab').style.display = t[0] === 'Warwick' ? 'none' : '';
      g.innerHTML = '<text class="tlb" text-anchor="middle">' + t[0] + '</text>';
      var w = $('text', g).getBBox().width + 20, cx = Math.max(w / 2 + 3, Math.min(372 - w / 2, x));
      function under(ty) { return dots.filter(function (d) { return d !== el && Math.abs(+d.getAttribute('data-x') - cx) < w / 2 + 7 && Math.abs(+d.getAttribute('data-yy') - ty - 13) < 24; }); }
      var a = y - 47, b = y + 21, up = a > 2 && (b + 28 > sv.viewBox.baseVal.height || under(a).length <= under(b).length), ty = up ? a : b, hid = under(ty); /* the side that covers fewer towns; the covered ones step out of the way */
      dots.forEach(function (d) { d.style.visibility = hid.indexOf(d) > -1 ? 'hidden' : ''; });
      g.innerHTML = '<path d="M' + x + ' ' + (up ? y - 10 : y + 10) + 'V' + (up ? ty + 25 : ty) + '" stroke="' + INK + '" stroke-width="2"/><rect x="' + (cx - w / 2).toFixed(1) + '" y="' + ty.toFixed(1) + '" width="' + w.toFixed(1) + '" height="26" fill="' + INK + '"/><text class="tlb" text-anchor="middle" x="' + cx.toFixed(1) + '" y="' + (ty + 17.8).toFixed(1) + '">' + t[0] + '</text><path transform="translate(' + x + ' ' + y + ')" d="M0 -13L8 0L0 13L-8 0Z" fill="' + LIME + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    /* a tap anywhere picks the closest town */
    sv.addEventListener('click', function (e) { var b = sv.getBoundingClientRect(), k = 375 / b.width, x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k, best = -1, bd = 34; dots.forEach(function (d, i) { var q = Math.hypot(+d.getAttribute('data-x') - x, +d.getAttribute('data-yy') - y); if (q < bd) { bd = q; best = i; } }); if (best > -1) show(best); });
    dots.forEach(function (d, i) { d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); } }); });
    $('#tsel').addEventListener('change', function (e) { show(+e.target.value); });
    show(7); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { show(+$('#tsel').value); });
  }

  /* ---------- shared bits ---------- */
  function eyeIcon() { return '<svg viewBox="0 0 44 28" aria-hidden="true"><path class="iris" d="M2 15C8 5 17 2 25 3C33 4 39 9 42 14C36 22 28 26 20 25C12 24 6 20 2 15Z"/><path class="slit" d="M22 5C25 10 25 18 22 23C19 18 19 10 22 5Z"/></svg>'; }
  function watching(id) { return has(get('watch') || [], id); }
  function pcard(p) {
    return '<li class="pc" data-id="' + p[0] + '"><a href="player.html?p=' + p[0] + '">' + (D.playerPics[p[0]] ? pic('players/' + p[0] + '.webp', p[1] + ' in her Vipers uniform', D.playerPics[p[0]]) : jersey(p)) + '<b>' + esc(p[1]) + '</b><span>#' + p[2] + ', ' + p[3] + '</span><span>Class of ' + p[5] + '</span></a><button class="eye" aria-pressed="' + watching(p[0]) + '" aria-label="Watch ' + esc(p[1]) + '" data-w="' + p[0] + '">' + eyeIcon() + '</button></li>';
  }
  var MINE = false, again = null, redraw = null; /* MINE: show only the watched players. again: the college board's own filter. redraw: the watch bar */
  function wireEyes() {
    function list() { return get('watch') || []; }
    function text() { return 'North Jersey Vipers watch list\n' + list().map(function (id) { var p = pl(id); return p[1] + ', #' + p[2] + ', ' + p[3] + ', class of ' + p[5] + (p[6] ? ', ' + p[6] : '') + ' (' + team(p[7]).name + ')'; }).join('\n') + '\nNorth Jersey Vipers, ' + C.email; }
    function bar() {
      var l = list(), b = $('#watch'); if (!b) return; b.hidden = !l.length; if (!l.length) MINE = false;
      $('#wn').textContent = MINE ? 'Show everyone' : 'Watching ' + l.length + (l.length === 1 ? ' Viper' : ' Vipers'); $('#wn').setAttribute('aria-pressed', MINE);
      $('#wmail').href = 'mailto:?subject=' + encodeURIComponent('North Jersey Vipers watch list') + '&body=' + encodeURIComponent(text());
      $$('.brd .pc').forEach(function (c) { c.classList.toggle('off', MINE && l.indexOf(c.getAttribute('data-id')) < 0); }); if (again) again();
    }
    function mark() { $$('[data-w]').forEach(function (b) { var on = watching(b.getAttribute('data-w')), t = $('span', b); b.setAttribute('aria-pressed', on); if (t) t.textContent = on ? 'On your watch list' : 'Add to watch list'; }); }
    $$('[data-w]').forEach(function (b) {
      b.addEventListener('click', function () { var l = list(), id = b.getAttribute('data-w'), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); put('watch', l); mark(); bar(); });
    });
    if (!$('#watch')) return; redraw = bar;
    $('#wn').addEventListener('click', function () { MINE = !MINE; bar(); var t = $('.brd'); if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 150); });
    $('#wclr').addEventListener('click', function () { put('watch', []); mark(); bar(); });
    var c = $('#wcopy'); c.addEventListener('click', function () {
      function ok() { c.textContent = 'Copied'; setTimeout(function () { c.textContent = 'Copy list'; }, 1800); }
      if (navigator.clipboard) navigator.clipboard.writeText(text()).then(ok, function () { window.prompt('Your list', text()); }); else window.prompt('Your list', text());
    });
    bar();
  }
  function fld(id, label, type, x) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" ' + (x || '') + '></div>'; }
  function sel(id, label, o) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '">' + o.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>'; }
  var OFF = 'autocomplete="off" required';
  function wireForm(id, title, msg) {
    var f = $('#' + id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      d.innerHTML = '<b>' + title + '</b><p>' + msg + '</p><p>This is a sample site, so nothing was sent or saved.</p>'; f.replaceWith(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
    });
  }
  var YEARS = ['2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010', '2009', '2008'];
  function tryCta() { return sec('limebg', '<div class="grid g64"><div><h2>Come get a free camp</h2><p class="lead">That is how the Vipers run tryouts: camp style workouts from mid June into early August. Missed them? Bob will set up a private session if a team has a spot.</p></div><div class="acts"><a class="btn" href="tryouts.html">Ask about a spot</a><a class="lnk" href="' + tel() + '">Call or text Bob, ' + C.phone + '</a></div></div>'); }
  function coachCard(c) { return '<article id="' + c.id + '">' + face(c) + '<div><h3>' + c.name + '</h3><p class="role">' + c.role + (c.viper ? '. ' + c.viper : '') + '</p><p>' + c.bio + '</p></div></article>'; }

  var P = {};
  /* the Vipers who came back to coach, as one body you swipe from tail to head */
  function crew() {
    return '<div class="snk"><ul>' + '<li class="snk__t" aria-hidden="true"><svg viewBox="0 0 70 200" preserveAspectRatio="none"><path d="M0 100C24 92 34 0 70 0V200C34 200 24 108 0 100Z" fill="' + INK + '"/></svg></li>' + D.coaches.filter(function (c) { return c.viper; }).map(function (c) { return '<li class="snk__b"><a href="coaches.html#' + c.id + '"><b>' + c.name + '</b><span>' + c.role + '</span><p>' + c.line + '</p></a></li>'; }).join('') +
      '<li class="snk__h"><a href="coaches.html"><svg viewBox="0 0 300 200" aria-hidden="true"><path d="M212 100H258L284 82M258 100L284 118" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0L18 100L0 200C34 196 44 154 74 150C92 176 112 186 138 178C176 166 222 134 222 100C222 66 176 34 138 22C112 14 92 24 74 50C44 46 34 4 0 0Z" fill="' + INK + '"/><g fill="' + LIME + '"><path d="M36 100L66 78L96 100L66 122Z"/><path d="M104 100L122 88L140 100L122 112Z" opacity=".55"/><path d="M100 46C120 32 152 40 174 66C160 78 138 82 118 76C106 70 98 60 100 46Z"/><path d="M100 154C120 168 152 160 174 134C160 122 138 118 118 124C106 130 98 140 100 154Z"/></g><path d="M126 39C134 50 138 64 136 79C127 68 124 54 126 39ZM126 161C134 150 138 136 136 121C127 132 124 146 126 161Z" fill="' + INK + '"/></svg><em>The whole staff</em></a></li></ul></div>';
  }
  P.home = function () {
    var star = ['lillian-schanck', 'juliet-fisher', 'giada-maharaj', 'sophia-mariconti', 'ava-novembre'];
    return '<section class="hero"><i class="hero__w" aria-hidden="true"></i><h1>North Jersey Vipers Softball. Girls travel softball, Futures to 18U.</h1><div class="hero__in" id="hero"></div></section>' +
      '<section class="dark meet"><figure class="ph onphone"><img src="img/teams/18u-phone.webp" width="1100" height="514" alt="The 18U Vipers in pinstripes on a dark infield"><figcaption>18U media day, 2025/26 season.</figcaption></figure><div class="wrap"><h2>Meet the 18s</h2><p class="lead">Fourteen players this season, coached by Greg Schanck and Frank Mariconti. Tap a player for her page.</p><div class="row">' +
      star.map(function (i) { var p = pl(i); return '<a class="pt" href="player.html?p=' + i + '">' + pic('players/' + i + (has(D.fullPics, i) ? '-full' : '') + '.webp', p[1] + ' in pinstripes', '50% 0') + '<b>' + p[1] + '</b><span>#' + p[2] + ', ' + p[3] + '. Class of ' + p[5] + '</span></a>'; }).join('') + '</div><p><a class="lnk" href="players.html">All 26 high school players, for college coaches</a></p></div></section>' +
      sec('mist', townMap()) +
      sec('dark', '<div class="grid g64" style="align-items:start"><div><h2>What Bob means by +1</h2><p class="lead">"95% of what we do is what everyone else does. The 5% difference needs to be why we are the program of choice." This is the 5%.</p><div class="acts gow"><a class="btn btn--lime" href="training.html">Pick her sessions</a></div></div><div><ul class="cl cl--p" id="pl1">' + D.plus.map(function (p) { return '<li><h3>' + p.name + '</h3><p>' + p.short + '</p></li>'; }).join('') + '</ul><div class="acts gop"><a class="btn btn--lime" href="training.html">Pick her sessions</a></div></div></div>') +
      '<section class="sec came"><div class="wrap grid g64"><div><h2>Seven of the first twelve stayed to the end</h2><p class="lead">The founding team was twelve girls. Seven of them finished as Vipers, and five of this season\'s coaches played here first.</p></div>' + fig(D.homePic) + '</div>' + crew() + '</section>' +
      sec('limebg q1', '<blockquote class="big">"I will stand up and swear in open court that the Viper organization has made all the difference in my daughter\'s softball life."</blockquote><p class="by">James C., Viper parent. <a class="lnk" href="families.html">More from parents</a></p>') +
      sec('dark', '<div class="yr yr--h"><div><h2 id="rh">What will July look like?</h2><p class="lead">Tap a month. A diamond marks the ones where Bob can already tell you what parents will say.</p></div><div><div class="ring" id="rg">' + ringSvg(10) + '<div class="ring__c" id="rc" aria-live="polite"></div></div><p class="rgo"><a class="lnk" id="rl" href="season.html?m=10">All of July</a></p></div></div>') +
      sec('', '<div class="grid g64"><div><h2>Tryouts are a camp</h2><p class="lead">Free workouts, mid June to early August. Other times, Bob will set up a private session if a team has an opening.</p></div><div class="acts"><a class="btn" href="tryouts.html">Ask about a spot</a><a class="lnk" href="' + tel() + '">Call or text Bob, ' + C.phone + '</a></div></div>');
  };
  function plusCoil() { window.coil($('#pl1'), { x: 34, amp: 9, w: 74, lead: 34, from: 15, to: 20, k: .8, body: LIME, eye: INK, label: function () { return '+1'; }, size: .94 }); }
  P.home.after = function () {
    drawHero(); wireMap(); plusCoil();
    wireRing(function (i) { var m = D.months[i]; $('#rh').textContent = 'What will ' + m[1] + ' look like?'; $('#rl').textContent = 'All of ' + m[1]; $('#rl').href = 'season.html?m=' + i; return '<b>' + m[1] + '</b>' + (m[4] ? '<q>' + m[4] + '</q>' : '<span>' + m[2] + '. ' + m[3][0] + '.</span>'); })(10);
  };
  P.home.resize = plusCoil;

  function LVN(t) { return t.id === 'futures-10u' ? '10U' : t.name.split(' ')[0]; }
  function born(t) { return t.level.length > 1 ? '2016 to 2019' : D.levels[t.level[0]].born; }
  P.teams = function () {
    var segs = D.teams.map(function (t, i) {
      var n = t.roster ? t.roster.length : onTeam(t.id).length, p = D.teamPics[t.id];
      return '<a class="seg' + (i ? '' : ' seg--1') + '" id="' + t.id + '" href="team.html?t=' + t.id + '" style="--p:' + (.82 + i * .03).toFixed(2) + '"><b>' + t.name + '</b><span>' + t.lead[0] + '</span>' + (p ? '<img src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[3]) + '" loading="lazy">' : '') + '<span>Born ' + born(t) + '. ' + n + ' on the roster.</span><em>Team page</em></a>';
    }).join('');
    return mast('Seven teams, tail to head', 'Futures is where she learns to throw, catch and love the game. At 14U it starts to look like high school. At 16U college coaches start watching.', LV, -1, LIME) +
      '<section class="body"><svg class="tail" viewBox="0 0 300 170" preserveAspectRatio="none" aria-hidden="true"><path d="M262 0C268 44 300 76 300 170H0C0 116 48 104 112 88C178 71 250 60 262 0Z" fill="' + INK + '"/></svg>' + segs +
      '<svg class="hedd" viewBox="0 0 340 468" aria-hidden="true"><path d="M170 380V430L148 462M170 430L192 462" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0L170 34L340 0V10C338 62 300 80 288 106C318 130 338 172 334 216C328 288 262 354 206 386C188 396 152 396 134 386C78 354 12 288 6 216C2 172 22 130 52 106C40 80 2 62 0 10Z" fill="' + INK + '"/>' +
      '<path d="M170 58L198 104L170 150L142 104ZM170 164L186 192L170 220L154 192Z" fill="' + LIME + '"/>' + eyeBig('') + eyeBig('translate(340 0) scale(-1 1)') + '</svg><div class="body__end"><p class="lead" style="margin:0 auto 14px">And after 18U?</p><a class="btn" href="alumni.html">Where Vipers went next</a></div></section>' +
      sec('mist', townMap(D.every[0])) + sec('', '<div class="grid g64"><div><h2>Not sure where she fits?</h2><p class="lead">Go by birth year. She can qualify for the younger level if she was born October 1 to December 31 of the year before.</p></div><div class="acts"><a class="btn" href="index.html">Find her level</a><a class="lnk" href="tryouts.html">Ask about a spot</a></div></div>');
  };
  function eyeBig(t) { return '<g' + (t ? ' transform="' + t + '"' : '') + '><path d="M36 190C62 186 104 198 144 236C132 264 104 274 78 262C54 250 38 222 36 190Z" fill="' + LIME + '"/><path d="M92 199C102 216 103 244 96 267C85 250 82 220 92 199Z" fill="' + INK + '"/><path d="M146 346L152 360" stroke="' + LIME + '" stroke-width="5" stroke-linecap="round"/></g>'; }
  P.teams.after = wireMap;

  function watchBar() { return '<div class="watch dark" id="watch" hidden><div class="wrap"><button id="wn" aria-pressed="false"></button><button id="wcopy">Copy list</button><a id="wmail" href="mailto:" aria-label="Email it to me">Email<i> it to me</i></a><button id="wclr">Clear</button></div></div>'; }
  P.team = function () {
    var t = team(qs('t')) || D.teams[D.teams.length - 1], lv = D.levels[t.level[t.level.length - 1]], i = ['10U', '12U', '14U', '16U', '18U'].indexOf(LVN(t)), pc = D.teamPics[t.id];
    document.title = t.name + ' | North Jersey Vipers';
    var h = mast(t.name, 'Born ' + born(t) + '. ' + (t.id === 'futures-10u' ? 'Run by Sheila Serafin Goulding.' : 'Coached by ' + t.lead[0].split(',')[0] + '.'), LV, i);
    if (pc) h += '<section class="wrap" style="padding-top:24px">' + fig(pc, 'max-width:' + (pc[1] < pc[2] ? 520 : 1000) + 'px;margin:0 auto') + '</section>';
    if (t.players) h += sec('', '<h2>The roster</h2><p class="lead">Tap a player for her page. Tap the eye to put her on your watch list.</p><ul class="brd" style="margin-top:22px">' + onTeam(t.id).map(pcard).join('') + '</ul>') + watchBar();
    else h += sec('', '<h2>The roster</h2><ul class="ros" style="margin-top:14px">' + t.roster.map(function (r) { return '<li><span class="sc">' + (r[1] === '' ? eyeIcon() : r[1]) + '</span><b>' + esc(r[0]) + '</b><i>' + r[2] + '</i></li>'; }).join('') + '</ul><p class="src">First names and last initials only for players 14 and younger.</p>' + fig(D.teamMore[t.id], 'margin-top:28px;max-width:820px'));
    h += sec('mist', '<div class="grid g2"><div><h2>The coaches</h2><ul class="crew" style="margin-top:18px">' + t.lead.map(function (l) { var n = l.split(',')[0], c = D.coaches.filter(function (x) { return x.name === n; })[0]; return '<li>' + (c ? face(c) : mono(n)) + '<div>' + (c ? '<b><a href="coaches.html#' + c.id + '">' + n + '</a></b>' : '<b>' + n + '</b>') + '<span>' + cap(l.split(', ').slice(1).join(', ')) + '</span></div></li>'; }).join('') + '</ul></div><div><h2>What ' + lv.name + ' is like</h2>' + (t.id === 'futures-10u' ? '<p class="lead"><b>Futures:</b> ' + D.levels.futures.about + '</p><p class="lead"><b>10U:</b> ' + lv.about + '</p>' : '<p class="lead">' + lv.about + '</p>') + (t.fall ? '<p style="margin-top:12px"><b>Where they play:</b> ' + t.fall + '</p>' : '') + '<p style="margin-top:14px"><a class="lnk" href="season.html">What the year looks like</a></p></div></div>');
    return h + tryCta();
  };
  P.team.after = wireEyes;

  var POS = ['', 'P', 'C', 'IF', 'OF'];
  P.players = function () {
    return mast('For college coaches', '26 high school age Vipers on 16U and 18U. Tap an eye to keep a watch list on this phone, then copy it into an email.', [['All', '#board', 'All players'], ['P', '#board', 'Pitchers'], ['C', '#board', 'Catchers'], ['IF', '#board', 'Infielders'], ['OF', '#board', 'Outfielders']], 0) +
      '<section class="sec" id="board" style="padding-top:26px"><div class="wrap"><div class="flt" role="group" aria-label="Class year"><button class="chip" data-c="" aria-pressed="true">Every class</button>' + [2027, 2028, 2029, 2030].map(function (y) { return '<button class="chip" data-c="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div><p id="pn" style="font-weight:600;margin-bottom:14px" aria-live="polite"></p><ul class="brd">' + D.players.slice().sort(function (a, b) { return a[5] - b[5] || (a[1].split(' ')[1] < b[1].split(' ')[1] ? -1 : 1); }).map(pcard).join('') + '</ul></div></section>' + watchBar() +
      sec('dark', '<div class="grid g2"><div><h2>Talk to Frank</h2><p class="lead">Frank Mariconti handles recruiting and is commissioner for 14U to 18U. He is head coach of the 18s with Greg Schanck. The club is on SportsRecruits, where players share video and schedules.</p><div class="acts"><a class="btn btn--lime" href="mailto:' + C.email + '?subject=College%20coach%20question%20for%20Frank%20Mariconti">Email the club</a><a class="lnk" href="https://sportsrecruits.com/organization/njviperssoftball" rel="noopener">Vipers on SportsRecruits</a></div></div><div><h3>Where the high school teams were this fall</h3><ul class="dl" style="margin-top:8px">' + D.events.filter(function (e) { return e[0].slice(0, 7) === '2026-10'; }).reverse().map(function (e) { return '<li>' + e[2] + ', ' + e[3] + ', ' + range(e) + '</li>'; }).join('') + '</ul></div></div>');
  };
  P.players.after = function () {
    var pos = '', cls = '', IFS = /IF|1B|2B|3B|SS/;
    function ap() { var n = 0; $$('.brd .pc').forEach(function (c) { var p = pl(c.getAttribute('data-id')), ok = MINE ? watching(p[0]) : (!cls || String(p[5]) === cls) && (!pos || (pos === 'IF' ? IFS.test(p[3]) : has(p[3].split(', '), pos))); c.style.display = ok ? '' : 'none'; if (ok) n++; }); $('#pn').textContent = n + (n === 1 ? ' player' : ' players') + (MINE ? ' from your watch list' : ''); }
    $$('.strip .b').forEach(function (b, i) { b.addEventListener('click', function (e) { e.preventDefault(); MINE = false; pos = POS[i]; $$('.strip .b').forEach(function (x, j) { x.classList.toggle('on', j === i); }); redraw(); }); });
    $$('.flt .chip').forEach(function (b) { b.addEventListener('click', function () { MINE = false; cls = b.getAttribute('data-c'); $$('.flt .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); redraw(); }); });
    again = ap; wireEyes(); ap();
  };

  P.player = function () {
    var p = pl(qs('p')) || pl('lillian-schanck'), t = team(p[7]); document.title = p[1] + ' | North Jersey Vipers';
    var mates = onTeam(p[7]).filter(function (x) { return x[0] !== p[0]; });
    return '<section class="dark" style="padding:22px 0 50px"><div class="wrap"><div class="pp">' + (has(D.fullPics, p[0]) ? '<span class="fr fr--full"><img src="img/players/' + p[0] + '-full.webp" alt="' + esc(p[1]) + ' in pinstripes"></span>' : D.playerPics[p[0]] ? pic('players/' + p[0] + '.webp', p[1] + ' in her Vipers uniform', D.playerPics[p[0]]) : jersey(p)) +
      '<div>' + (D.playerPics[p[0]] ? '<span class="pp__no">' + p[2] + '</span>' : '') + '<h1>' + esc(p[1]) + '</h1><dl class="fx"><div><dt>Position</dt><dd>' + p[3] + (p[4] ? ' (also listed at ' + p[4] + ')' : '') + '</dd></div><div><dt>Class of</dt><dd>' + p[5] + '</dd></div>' + (p[6] ? '<div><dt>High school</dt><dd>' + p[6] + '</dd></div>' : '') + '<div><dt>Team</dt><dd><a class="lnk" style="padding:0" href="team.html?t=' + t.id + '">' + t.name + '</a></dd></div><div><dt>Coach</dt><dd>' + t.lead[0].split(',')[0] + '</dd></div></dl>' +
      '<div class="acts"><button class="eye eye--in" data-w="' + p[0] + '" aria-pressed="' + watching(p[0]) + '">' + eyeIcon() + '<span>' + (watching(p[0]) ? 'On your watch list' : 'Add to watch list') + '</span></button><a class="btn btn--lime" href="mailto:' + C.email + '?subject=' + encodeURIComponent(p[1] + ', class of ' + p[5]) + '">Email the club</a></div><p class="src">College coaches reach players through the club.</p></div></div></div></section>' +
      sec('', '<h2>Her teammates</h2><ul class="brd" style="margin-top:20px">' + mates.slice(0, 8).map(pcard).join('') + '</ul><p style="margin-top:22px"><a class="lnk" href="players.html">All 26 high school players</a></p>');
  };
  P.player.after = wireEyes;

  P.coaches = function () {
    var grp = [['Who runs it', ['bob-germano', 'sheila-serafin-goulding', 'frank-mariconti']], ['16U and 18U', ['lindsey-germano', 'nick-squitieri', 'greg-schanck', 'steve-olshalsky', 'dino-eliopoulos']], ['14U and younger', ['gabriella-ramundo', 'kevin-vradenburg', 'brianna-schryver', 'raegen-germano', 'sam-campos', 'rob-brinkman', 'joe-perrone', 'ray-ortiz', 'james-dicola', 'regan-lynch']]];
    return mast('The coaches', 'Teachers, a principal, an athletic director, former college players, and five who played here first.', [['Lead', '#g0', 'Who runs it'], ['16/18U', '#g1', '16U and 18U'], ['To 14U', '#g2', '14U and younger'], ['How', '#g3', 'How they coach']], -1) +
      grp.map(function (g, i) { return sec(i === 1 ? 'mist' : '', '<h2>' + g[0] + '</h2><div class="back" style="margin-top:26px">' + g[1].map(function (id) { return coachCard(coach(id)); }).join('') + '</div>' + (i === 2 ? '<h3 style="margin-top:34px">Also on staff this season</h3><ul class="dl" style="margin-top:6px">' + D.staffOnly.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' : ''), 'g' + i); }).join('') +
      sec('dark', '<h2>What Bob tells his coaches</h2><p class="lead">From the guiding principles he gives his coaches and leaders.</p><ul class="rl" style="margin-top:20px">' + [['Listen first', 'Coaching is as much about listening and observing as it is telling.'], ['Never get bored with the basics', 'They are boring, but that is where greatness grows from.'], ['Do not micromanage', 'If a player is struggling, coach her and train her.'], ['Be good on purpose', 'Do what you say and say what you do.'], ['Be confident but humble', 'We do not know everything. It is ok to ask for help.'], ['Have fun', 'The last line on his list.']].map(function (r) { return '<li><h3>' + r[0] + '</h3><p>' + r[1] + '</p></li>'; }).join('') + '</ul>', 'g3');
  };

  P.alumni = function () {
    return mast('Where Vipers went next', 'More than 40 colleges on the club\'s alumni wall, from UConn to Middlebury.', [['Names', '#names', 'Alumni'], ['Colleges', '#col', 'Colleges'], ['2021', '#honors', 'The 2021 honors']], -1) +
      sec('', '<h2>Savannah Ring, from a Viper at 9 to UConn</h2>' + ringRun() + '<p class="lead">North Jersey Player of the Year in 2021, New Jersey Hitter of the Year, and MaxPreps\' pick as the best high school player in the state.</p>') +
      sec('mist', '<div class="grid g64" style="align-items:start"><div><h2>A few you may know</h2><p class="lead">The number is her class year.</p><ul class="cl cl--a" id="al1">' + D.alumni.slice(1).map(function (a) { return '<li><h3>' + a[0] + '</h3><p class="alm__c">' + a[1] + '</p><p>' + a[3] + '</p></li>'; }).join('') + '</ul></div>' + fig(D.first10) + '</div>', 'names') +
      sec('dark', '<h2>The colleges</h2><p class="lead">Some of them, from the logo wall on the club\'s alumni page and its own posts.</p><ul class="pal">' + D.colleges.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>', 'col') +
      sec('', '<div class="grid g2" style="align-items:start"><div><h2>The 2021 honors</h2><p class="lead">Five first team all county players in one spring.</p>' + D.honors21.map(function (h) { return '<h3 style="margin-top:20px">' + h[0] + '</h3><ul class="dl">' + h[1].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>'; }).join('') + '</div>' + fig(['pics/premier-2021.webp', 648, 882, 'The 18U Premier team crowding into a selfie', '18U Premier, 2021.'], 'max-width:460px') + '</div>', 'honors') +
      sec('limebg', '<div class="grid g64"><div><h2>Played here?</h2><p class="lead">The club holds an alumni open house. Bob would like to hear what you are up to.</p></div><div class="acts"><a class="btn" href="contact.html">Say hello</a></div></div>');
  };

  /* Savannah Ring's run: three bands and a head pointing at the college. Numbers: club post of Feb 7, 2022 */
  function ringRun() {
    var w = wide(), W = w ? 1000 : 339, y = w ? 62 : 40, h = w ? 40 : 27, k = w ? 1.4 : .82, L = w ? 200 : 66, x0 = w ? 60 : 2, x1 = x0 + 3 * L;
    var v = new V({ start: [w ? 0 : -22, y - (w ? 18 : 9)], path: [w ? ['C', x0 * .4, y - 8, x0 * .7, y, x0, y] : ['C', -14, y - 5, -6, y, x0, y], ['L', x1, y], ['L', x1 + (w ? 70 : 34), y]] }), m = v.sp.marks, s; v.wk = [[0, w ? 1 : h * .7], [m[1], h * .82], [m[1] + L * .6, h], [m[2] + 8, h], [m[3], 15 * k]];
    s = '<path d="' + v.piece(0, v.sp.len) + '" fill="' + INK + '"/>';
    [['9', 'years old, a Viper', 'years old'], ['.570', 'average', 'average'], ['14', 'home runs', 'home runs']].forEach(function (b, i) { var a = m[1] + L * i, c = v.sp.at(a + L / 2 + 5); s += '<g class="b" style="cursor:default"><path class="f" d="' + v.piece(a, a + L, 8, 8) + '"/><text x="' + c.x.toFixed(1) + '" y="' + (y + (w ? 10 : 6)) + '" font-size="' + (w ? 28 : 16) + '">' + b[0] + '</text></g><text class="vl" x="' + (c.x - 3).toFixed(1) + '" y="' + (y + h + (w ? 26 : 18)) + '" text-anchor="middle" style="font-size:' + (w ? 17 : 11.5) + 'px">' + b[w ? 1 : 2] + '</text>'; });
    return '<svg class="run" viewBox="0 0 ' + W + ' ' + (y + h + (w ? 36 : 26)) + '" role="img" aria-label="A Viper at 9, a .570 average, 14 home runs, then UConn">' + s + v.head(k, { body: INK, eye: LIME }) + '<text class="vq" x="' + (w ? 885 : 339) + '" y="' + (w ? 74 : y + h + 18) + '"' + (w ? '' : ' text-anchor="end"') + ' font-size="' + (w ? 32 : 15) + '">UConn</text></svg>';
  }
  P.alumni.after = P.alumni.resize = function () { window.coil($('#al1'), { x: 34, amp: 8, w: 74, lead: 26, from: 15, to: 21, k: .82, body: INK, eye: LIME, size: .98, label: function (i) { var y = D.alumni[i + 1][2]; return y ? y.slice(2) : ''; } }); };

  /* ---------- the year, as a viper that never stops ---------- */
  function ringSvg(on) {
    var A0 = -61, A1 = 264, rd = Math.PI / 180, R = 138, a = A0 * rd, b = A1 * rd, e = [180 + R * Math.cos(b), 180 + R * Math.sin(b)];
    function to(p, d, l) { return [p[0] + l * Math.cos(d), p[1] + l * Math.sin(d)]; }
    var d0 = b + Math.PI / 2, d1 = d0 + 34 * rd, z = to(e, d0 + 15 * rd, 25), c1 = to(e, d0, 9), c2 = to(z, d1, -9);
    var v = new V({ start: [180 + R * Math.cos(a), 180 + R * Math.sin(a)], path: [['A', 180, 180, R, A0, A1], ['C', c1[0], c1[1], c2[0], c2[1], z[0], z[1]]] });
    var m = v.sp.marks, T = v.sp.len, dg = m[1] / (A1 - A0), a0 = 29 * dg, L = 24 * dg, end = a0 + 12 * L; v.wk = [[0, .5], [a0 * .55, 10], [a0 + L * .5, 20], [a0 + 2 * L, 23], [end + 4, 23], [T, 12]];
    var s = '<path d="' + v.piece(0, T) + '" fill="' + LIME + '"/><path d="' + v.scales(16, T - 2, 13) + '" fill="none" stroke="' + INK + '" stroke-opacity=".2" stroke-width=".8"/>';
    D.months.forEach(function (m, i) {
      var a = a0 + L * i, c = v.sp.at(a + L / 2 + 3), r = Math.atan2(c.ty, c.tx) * 180 / Math.PI; if (r > 90 || r < -90) r += 180;
      s += '<g class="b' + (i === on ? ' on' : '') + '" role="button" tabindex="0" data-m="' + i + '" aria-label="' + m[1] + (m[4] ? ', with what parents say' : '') + '"><path class="f" d="' + v.piece(a + .5, a + L - .5, 7, 7) + '"/><g transform="translate(' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ') rotate(' + r.toFixed(1) + ')"><text y="' + (m[4] ? 8.6 : 4.4) + '" font-size="12.2">' + m[0] + '</text>' + (m[4] ? '<path class="mk" d="M0 -16L4.2 -10L0 -4L-4.2 -10Z"/>' : '') + '</g></g>';
    });
    return '<svg viewBox="0 0 360 360" class="rg">' + s + v.head(.8, { body: LIME, eye: INK, tongue: 'none' }) + '</svg>';
  }
  /* fill(i) returns what goes in the middle of the ring; the result picks a month */
  function wireRing(fill) {
    function show(i) { $$('#rg .b').forEach(function (g, j) { g.classList.toggle('on', j === i); g.setAttribute('aria-pressed', j === i); }); $('#rc').innerHTML = fill(i); }
    $$('#rg .b').forEach(function (g) { press(g, function () { show(+g.getAttribute('data-m')); }); }); return show;
  }
  function range(e) { var a = e[0].split('-'), b = e[1].split('-'), s = MON[a[1] - 1] + ' ' + (+a[2]); if (e[0] !== e[1]) s += ' to ' + (a[1] !== b[1] ? MON[b[1] - 1] + ' ' : '') + (+b[2]); return s; }
  P.season = function () {
    var y = '', ev = D.events.map(function (e) { var yr = e[0].slice(0, 4), h = ''; if (yr !== y) { h = (y ? '</ul>' : '') + '<h3 style="margin-top:26px">' + yr + '</h3><ul class="ev">'; y = yr; } return h + '<li' + (e[5] === 'next' ? ' class="nx"' : '') + '><time datetime="' + e[0] + '">' + (e[6] || range(e)) + '</time><div><b>' + e[2] + '</b><span>' + e[3] + '. ' + e[4] + '</span></div></li>'; }).join('') + '</ul>';
    return mast('A Viper year', 'Late August to the end of July, then around again. Tap a month. The ones with a diamond come with what Bob hears from parents.', [['The ring', '#ring', 'Month by month'], ['Events', '#events', 'Events'], ['Weekly', '#week', 'A normal week']], -1, INK) +
      '<section class="sec dark" id="ring" style="padding-top:30px"><div class="wrap yr"><div class="ring" id="rg">' + ringSvg(0) + '<div class="ring__c" id="rc" aria-live="polite"></div></div><div class="mo" id="mo"></div></div></section>' +
      sec('', '<h2>Events</h2><p class="lead">The high school teams\' showcases, plus club dates. Everything else goes out in the team app.</p>' + ev, 'events') +
      sec('mist', '<div class="grid g3"><div><h3>Fall</h3><p style="margin-top:6px">One practice a week and a weekend event. 12U Black plays Parkway League doubleheaders and 14U RWB plays the Jefferson League.</p></div><div><h3>Winter</h3><p style="margin-top:6px">Two team or level practices a week, plus the club\'s two hour weekend workout at the Superdome. First hour 10U and 12U, second hour 14U and up.</p></div><div><h3>Spring and summer</h3><p style="margin-top:6px">About seven tournaments. Practices go week by week, because rec, town travel, middle school and high school ball all start at once.</p></div></div>', 'week') + tryCta();
  };
  P.season.after = function () {
    var q = parseInt(qs('m'), 10);
    wireRing(function (i) {
      var m = D.months[i], j = i, h; while (!D.months[j][4]) j = (j + 1) % 12; h = D.months[j];
      $('#mo').innerHTML = '<ul>' + m[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (j === i ? '<blockquote>"' + m[4] + '"<cite>What Bob hears from parents in ' + m[1] + '</cite></blockquote>' : '<blockquote class="nxt"><cite>Coming in ' + h[1] + '</cite>"' + h[4] + '"</blockquote>');
      return '<b>' + m[1] + '</b><span>' + m[2] + '</span>';
    })(q >= 0 && q < 12 ? q : (new Date().getMonth() + 4) % 12);
  };

  /* ---------- training ---------- */
  P.training = function () {
    return mast('Training', 'Batting cages, pitching lanes and a dome in January.', [['+1', '#plus', 'The +1 sessions'], ['The Den', '#den', 'The Viper Den'], ['Dome', '#dome', 'Waldwick Superdome'], ['Rent', '#rent', 'Lessons and rentals']], -1, INK) +
      sec('dark', '<div class="grid g64" style="align-items:start"><div><h2>Pick her sessions</h2><p class="lead">Choose her level, tap what she wants, and send it to the club. The only one with a charge is Open Hitting: $20 a week, paid when she arrives.</p><form id="tf"><div class="two">' + sel('tl', 'Her level', ['Futures or 10U', '12U', '14U', '16U', '18U']) + sel('tw', 'Weeks of Open Hitting', ['1', '4', '8', '10']) + '</div><div class="pick" id="pick">' + D.plus.map(function (p) { return '<button type="button" aria-pressed="' + (p.id === 'hitting') + '" data-p="' + p.id + '"><span><b>' + p.name + '</b><em>' + (p.cost ? '$' + p.cost + ' ' + p.unit : 'Included') + '</em><span>' + p.when + '. ' + p.text + '</span></span></button>'; }).join('') + '</div><div class="tot"><span id="tn"></span><b id="tt"></b></div><div class="two">' + fld('tp', 'Player\'s name', 'text', OFF) + fld('tq', 'Parent\'s name', 'text', OFF) + fld('te', 'Parent\'s email', 'email', OFF) + fld('tc', 'Parent\'s cell', 'tel', 'autocomplete="off"') + '</div><button class="btn btn--lime">Send her sign up</button><p class="fnote smp">Sample form. Nothing you type is sent or saved.</p></form></div><div>' + fig(D.hitPic, 'max-width:440px') + '<h3 style="margin-top:26px">Strength and speed</h3><p style="margin-top:6px;color:#d3d9ca">Vipers train at Varsity House in Orangeburg, NY. It is softball specific work to get stronger and faster and guard against overuse injuries.</p><h3 style="margin-top:20px">On her phone</h3><p style="margin-top:6px;color:#d3d9ca">Members get the club\'s own training app.</p></div></div>', 'plus') +
      sec('', '<div class="grid g2" style="align-items:start"><div>' + fig(D.denPic, 'max-width:520px') + '<div class="pair">' + D.denMore.map(function (p) { return fig(p); }).join('') + '</div></div><div><h2>The Viper Den</h2><p class="lead">3,700 square feet indoors, plus outdoor bullpens and green space, at ' + C.den + '. The club keeps it for its own teams: "not an indoor factory open to the public."</p><ul class="dl" style="margin-top:14px">' + D.den.map(function (d) { return '<li><b>' + d[0] + '.</b> ' + d[1] + '.</li>'; }).join('') + '</ul></div></div>', 'den') +
      sec('limebg', '<div class="grid g64"><div><h2>Waldwick Superdome</h2><p class="lead">18,000 square feet of training space under ceilings of more than 100 feet, November to March. The club put in 40 hours of training there, and teams typically get 17 hours each.</p><p style="margin-top:12px">Weekends are two hours for the whole club: first hour 10U and 12U, second hour 14U and up, with Futures invited to selected sessions.</p></div>' + fig(D.domePic) + '</div>', 'dome') +
      sec('', '<div class="grid g2"><div><h2>Private lessons</h2><p class="lead">For Vipers, Renegades and any player who wants to get better, in house and by appointment. If the club cannot fit her in, it will refer you to someone.</p></div><div><h2>Rent the Den</h2><p class="lead">From time to time there is open space for tryouts, camps and clinics. Teams and organizations only, case by case, with insurance and waivers.</p></div></div><div class="acts"><a class="btn" href="contact.html">Ask about times and prices</a></div>', 'rent');
  };
  P.training.after = function () {
    function sum() { var on = $$('#pick button[aria-pressed=true]'), n = on.length, w = +$('#tw').value, h = on.some(function (b) { return b.getAttribute('data-p') === 'hitting'; }); $('#tn').textContent = n + (n === 1 ? ' pick' : ' picks') + (h ? ', ' + w + (w === 1 ? ' week' : ' weeks') + ' of hitting' : ''); $('#tt').textContent = '$' + (h ? w * 20 : 0); }
    $$('#pick button').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); sum(); }); }); $('#tw').addEventListener('change', sum); sum();
    wireForm('tf', 'She is on the list', 'On the real site this goes to the club, and Open Hitting is paid at the door.');
  };

  P.tryouts = function () {
    var by = has(YEARS, qs('y')) ? qs('y') : '2014';
    return mast('Tryouts', 'Come get a free camp and, while you are at it, learn about the Vipers.', [['Ask', '#ask', 'Ask about a spot'], ['How', '#how', 'How it works'], ['Cost', '#cost', 'What it costs'], ['FAQ', '#qa', 'Questions']], -1, INK) +
      sec('dark', '<h2>Looking now?</h2><p class="lead">If a team has an opening, Bob will set up a private session. Tell him about her.</p><form id="ff"><div class="two"><div class="fld"><label for="fy">What year was she born?</label><select id="fy">' + YEARS.map(function (y) { return '<option' + (y === by ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select></div>' + sel('fo', 'Where she plays most', ['Anywhere', 'Pitcher', 'Catcher', 'Infield', 'Outfield']) + '</div><p id="fl" class="lead" style="margin:0 0 18px" aria-live="polite"></p><div class="two">' + fld('fp', 'Her first name', 'text', OFF) + fld('ft', 'Your town', 'text', 'autocomplete="off"') + fld('fn', 'Your name', 'text', OFF) + fld('fc', 'Your cell', 'tel', OFF) + '</div><div class="acts" style="margin-top:4px"><button class="btn btn--lime">Send it to Bob</button><a class="lnk" href="' + tel() + '">Or call or text, ' + C.phone + '</a></div><p class="fnote smp">Sample form. Nothing you type is sent or saved.</p></form>', 'ask') +
      sec('', '<div class="grid g64" style="align-items:start"><div><h2>How it works</h2><ul class="dl" style="margin-top:12px"><li>Several dates for every level, from mid June for 10U through the end of July and early August.</li><li>Pick the dates that work. She can come to more than one.</li><li>Practice starts in late August.</li></ul><h3 style="margin-top:22px">How it ran last summer</h3><ul class="dl" style="margin-top:6px"><li>July 15, 19, 26 and 29 and August 3 and 4, 2026, at Old Tappan High School and Kennedy Field.</li><li>Pitchers and catchers at 5 pm, everyone else at 6. Come 15 minutes early.</li><li>Weather changes went out on Instagram.</li></ul></div>' + fig(D.tryPic) + '</div>', 'how') +
      sec('', '<div class="grid g2"><div><h2>What it costs</h2><p class="lead">The club does not post prices online. Every family gets an offer letter with a breakdown. "No mystery," as the club puts it.</p></div><div><ul class="dl"><li>The uniform pack runs $350 to $400, and most of it carries over year to year.</li><li>Payment plans are available.</li><li>Fundraising is voluntary and can lower what you pay.</li><li>The Germano Family Scholarship helps families who need it. <a class="lnk" style="padding:0" href="scholarship.html">How that works</a></li></ul></div></div>', 'cost') +
      sec('mist', '<h2>Questions parents ask</h2><ul class="grid g2" style="margin-top:20px">' + [['Can she play down a level?', 'She can qualify for the younger level if she was born October 1 to December 31 of the year before.'], ['Can she play other sports?', 'Yes, and the club wants her to. In spring and summer the Vipers come first.'], ['What about her town team?', 'At 10U and 12U the Vipers encourage summer town travel and schedule around it as best they can.'], ['How many are on a team?', '"13-ish is our number." The youngest teams carry more.'], ['How far will we drive?', 'Practices are around Bergen and Rockland counties. High school teams travel to showcases, mostly in the Northeast.'], ['Will she play?', 'Coaches decide playing time and position. "Our kids do play!"']].map(function (q) { return '<li><h3>' + q[0] + '</h3><p style="margin-top:4px">' + q[1] + '</p></li>'; }).join('') + '</ul>', 'qa');
  };
  P.tryouts.after = function () {
    function l() { var v = D.levels[D.years[$('#fy').value]]; $('#fl').textContent = 'That is ' + v.name + '. ' + v.about; } $('#fy').addEventListener('change', l); l();
    wireForm('ff', 'Bob will call you', 'On the real site this goes straight to Bob\'s phone and email.');
  };

  P.register = function () {
    var U = D.uniform;
    function chips(a, on) { return '<div class="chips" style="margin-top:8px">' + a.map(function (x) { return '<button type="button" class="chip" aria-pressed="' + on + '">' + x + '</button>'; }).join('') + '</div>'; }
    return mast('Register', 'For players who have been offered a spot. Everything a family fills out, in one place.', [['Player', '#r1', 'Player'], ['Uniform', '#r2', 'Uniform'], ['Rules', '#r3', 'Agreements']], -1) +
      sec('', '<form id="rf" style="margin-top:0"><div id="r1"><h2>1. The player</h2><div class="two" style="margin-top:16px">' + fld('rp', 'Player\'s name', 'text', OFF) + sel('ry', 'Birth year', YEARS) + sel('rt', 'Team she was offered', D.teams.map(function (t) { return t.name; })) + sel('rr', 'New or returning', ['New to the Vipers', 'Returning Viper']) + fld('rn', 'Parent\'s name', 'text', OFF) + fld('re', 'Parent\'s email', 'email', OFF) + '</div></div><div id="r2" style="margin-top:30px"><h2>2. Her uniform pack</h2><p class="lead">Returning players only need what does not fit. Untap what she already has.</p>' + fig(D.uniPic, 'margin-top:18px;max-width:640px') + Object.keys(U).map(function (k) { return '<h3 style="margin-top:20px">' + k + '</h3>' + chips(U[k], true); }).join('') + '<div class="two" style="margin-top:20px">' + sel('rs', 'Jersey size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + fld('rg', 'Number she would like', 'text', 'inputmode="numeric" maxlength="2" autocomplete="off"') + '</div><p>A full pack runs $350 to $400. Pieces needed: <b id="un"></b></p></div><div id="r3" style="margin-top:34px"><h2>3. Agreements</h2>' + chips(['Player and parent agreement', 'Zero tolerance policy', 'Facility waiver'], false) + '<div style="margin-top:20px;max-width:560px">' + sel('rw', 'How you would like to pay', ['In full', 'Payment plan', 'Ask about the scholarship']) + '</div><button class="btn">Finish registration</button><p class="fnote smp">Sample form. No card is asked for, and nothing you type is sent or saved.</p></div></form>');
  };
  P.register.after = function () {
    function n() { $('#un').textContent = $$('#r2 .chip[aria-pressed=true]').length; }
    $$('#rf .chip').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); n(); }); }); n();
    wireForm('rf', 'Welcome to the Vipers', 'On the real site the club gets the form, the sizes and the signed agreements together.');
  };

  P.story = function () {
    var b = coach('bob-germano');
    return mast('Our story', 'Bob Germano and Craig Weis started the club with one team. Liz Germano picked the name.', [['Timeline', '#time', 'Timeline'], ['Bob', '#bob', 'Meet Bob'], ['Why', '#why', 'Why we do it']], -1) +
      sec('', '<h2 class="mid">Season by season</h2><p class="lead mid">Read it from the tail. Every diamond is a season.</p><ol class="tl" id="tl">' + D.timeline.map(function (t) { return '<li><span class="y">' + t[0] + '</span><b>' + t[1] + '</b><p>' + t[2] + '</p></li>'; }).join('') + '</ol><p class="src mid">From the club\'s own Viper Timeline and its website. Highlights only.</p>', 'time') +
      sec('dark', '<div class="grid g64" style="align-items:start"><div><h2>Bob Germano</h2><p class="lead">' + b.bio + '</p><p style="margin-top:14px;color:#d3d9ca">He has lived in Old Tappan since 2003 with his wife Liz. Daughters Lindsey and Raegen both played as Vipers from the beginning, and both coach here now.</p><p style="margin-top:14px;color:#d3d9ca">Call or text him: <a class="lnk" style="padding:0" href="' + tel() + '">' + C.phone + '</a></p></div>' + fig(D.bobPic) + '</div>', 'bob') +
      sec('', '<blockquote class="big">"There is no need in the marketplace for an average club softball program. You are either getting better or getting worse."</blockquote><p class="by">Bob Germano</p><div class="grid g2" style="margin-top:34px"><div><h3>What the club does</h3><p style="margin-top:6px">Five things, in Bob\'s order: teach, practice, prepare, compete and have fun.</p></div><div><h3>What it promises</h3><p style="margin-top:6px">Not a number of wins and losses. If she works, she will get better and learn how to compete.</p></div></div>', 'why') + tryCta();
  };
  P.story.after = P.story.resize = function () { window.coil($('#tl'), { x: 46, amp: 13, w: 92, from: 6, to: 28, k: 1, body: INK, eye: LIME }); };

  P.families = function () {
    var T = [['', 'All of them'], ['training', 'Training'], ['coaching', 'Coaching'], ['schedule', 'Schedule'], ['family', 'Family']];
    return mast('For parents', 'What other Viper parents say, and the house rules, up front.', [['Notes', '#notes', 'Parent notes'], ['Rules', '#rules', 'House rules'], ['Ask who', '#who', 'Who to ask']], -1) +
      sec('', '<h2>Notes from Viper parents</h2><p class="lead">The club asks families what it does best and prints the answers. The numbers are theirs.</p><div class="flt" style="margin-top:18px" role="group" aria-label="Topic">' + T.map(function (t, i) { return '<button class="chip" data-t="' + t[0] + '" aria-pressed="' + !i + '">' + t[1] + '</button>'; }).join('') + '</div><div class="nts">' + D.notes.map(function (n) { return '<article class="note" data-k="' + n[3] + '"><p>"' + n[1] + '"</p><small>' + (n[0] ? 'Note #' + n[0] : '') + (n[0] && n[2] ? ', ' : '') + n[2] + '</small></article>'; }).join('') + '</div>', 'notes') +
      sec('dark', '<h2>House rules</h2><ul class="rl" style="margin-top:16px">' + D.rules.map(function (r) { return '<li><h3>' + r[0] + '</h3><p>' + r[1] + '</p></li>'; }).join('') + '</ul>', 'rules') +
      sec('', '<h2>Who to ask</h2><ol class="grid g3" style="margin-top:20px"><li><h3>Start with her coach</h3><p style="margin-top:4px">From 12U up, the player asks her coach about lineups, fielding and playing time. At Futures and 10U, parents go to the commissioner.</p></li><li><h3>Then the commissioner</h3><p style="margin-top:4px">Sheila for Futures through 12U, Frank for 14U to 18U. Come with your facts.</p></li><li><h3>Then Bob</h3><p style="margin-top:4px">With the club\'s Executive Committee, which was formed in 2025. <a class="lnk" style="padding:0" href="' + tel() + '">' + C.phone + '</a></p></li></ol>', 'who') + tryCta();
  };
  P.families.after = function () { $$('.flt .chip').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-t'); $$('.flt .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('.note').forEach(function (n) { n.style.display = !k || n.getAttribute('data-k') === k ? '' : 'none'; }); }); }); };

  P.scholarship = function () {
    return mast('The Germano Family Scholarship', 'Helping ballplayers with college and with club costs since 1992.', [['Who', '#who', 'Who it is for'], ['Give', '#give', 'How to give'], ['Party', '#party', 'The fundraiser']], -1) +
      sec('', '<div class="grid g64" style="align-items:start"><div><p class="big">Over $90,000 awarded as of 2025.</p><p class="lead">It started with baseball and softball graduates of Park Ridge High School, where Bob and his sister Laura grew up. Since 2010 it has reached further: tuition, housing, equipment, uniforms, and help for a start up high school softball program.</p></div>' + fig(D.schPic) + '</div>', 'who') +
      sec('limebg', '<h2>The player they look for</h2><ul class="dl dl--k" style="margin-top:16px">' + ['Puts it all out there and never asks why', 'Puts the team above herself', 'Knows the game and the team are worth it', 'Wears her heart on her sleeve', 'Hustles no matter what the score', 'Never shows up an opponent or a teammate', 'Never forgets why she took the field', 'Does her best in school'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>') +
      sec('', '<div class="grid g2"><div id="give"><h2>How to give</h2><p class="lead">The scholarship runs entirely on donations. Gifts go through Valley Charities NJ, a registered 501(c)(3). Mark them for the Germano Family Scholarship.</p><p style="margin-top:12px">Valley Charities NJ, PO Box 217, Emerson, NJ 07630</p></div><div id="party"><h2>The big night</h2><p class="lead">The club hosts one big fundraiser a year. The 2026 edition was Back to the 80s, November 14 in Westwood, with music, dancing, a buffet and raffles. Proceeds go to indoor training, events, coaches and equipment.</p></div></div>', 'g');
  };

  var SHOW = [];
  P.photos = function () {
    SHOW = D.gallery.filter(function (p) { return p[5] === 'now'; }).concat(D.gallery.filter(function (p) { return p[5] !== 'now'; }));
    function col(g) { /* two columns, each new photo goes to the shorter one */
      var c = ['', ''], h = [0, 0], n = 0;
      SHOW.forEach(function (p, i) { if (p[5] !== g) return; var k = h[1] < h[0] ? 1 : 0; h[k] += p[2] / p[1] + .3; c[k] += '<figure class="ph"><button data-full="' + i + '" aria-label="Open photo: ' + esc(p[4]) + '"><img src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[3]) + '" loading="' + (g === 'now' && n++ < 2 ? 'eager' : 'lazy') + '"></button><figcaption>' + p[4] + '</figcaption></figure>'; });
      return '<div class="gal">' + c.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>';
    }
    return mast('Photos', 'From the club\'s own pages. Tap one to make it big, then swipe.', [['Now', '#now', 'This season and last'], ['Then', '#then', 'Earlier years']], -1) +
      [['now', 'This season and last', ''], ['then', 'Earlier years', 'mist']].map(function (g) { return sec(g[2], '<h2>' + g[1] + '</h2>' + col(g[0]), g[0]); }).join('');
  };
  P.photos.resize = function () { /* a thin viper between the two columns */
    $$('.gal').forEach(function (g) {
      var o = $('svg', g); if (o) o.remove(); var w = window.innerWidth >= 760, W = w ? 64 : 30, H = g.offsetHeight, n = Math.max(3, Math.round(H / (w ? 260 : 150))), a = [], i, amp = w ? 12 : 4, x = W / 2, k = w ? .7 : .4, end = H - 104 * k;
      for (i = 0; i < n; i++) { var y0 = end * i / n, y1 = end * (i + 1) / n, d = i % 2 ? -amp : amp; a.push(['C', x + d, y0 + (y1 - y0) * .33, x + d, y0 + (y1 - y0) * .66, x, y1]); }
      var v = new V({ start: [x, 0], path: a }), T = v.sp.len, hw = w ? 15 : 7.5, e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.wk = [[0, .5], [T * .5, hw * .8], [T - 60, hw], [T, 15 * k]];
      e.setAttribute('viewBox', '0 0 ' + W + ' ' + H); e.setAttribute('width', W); e.setAttribute('height', H); e.setAttribute('aria-hidden', 'true');
      e.innerHTML = '<path d="' + v.piece(0, T) + '" fill="' + INK + '"/><path d="' + v.diamonds(60, T - 12, w ? 40 : 22) + '" fill="' + LIME + '"/>' + v.head(k, { body: INK, eye: LIME }); g.appendChild(e);
    });
  };
  P.photos.after = function () {
    P.photos.resize();
    $$('[data-full]').forEach(function (b) {
      b.addEventListener('click', function () {
        var at = +b.getAttribute('data-full'), n = SHOW.length, x0 = null, l = document.createElement('div'); l.className = 'lb dark'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-modal', 'true'); l.setAttribute('aria-label', 'Photo');
        l.innerHTML = '<button class="lb__x">Close</button><div class="lb__i"><img alt=""></div><p class="lb__c" aria-live="polite"></p><div class="lb__n"><button class="btn btn--lime btn--l" aria-label="Previous photo">Back</button><span></span><button class="btn btn--lime" aria-label="Next photo">Next</button></div>';
        function go(i) { at = (i + n) % n; var p = SHOW[at], im = $('img', l); im.src = 'img/' + p[0]; im.alt = p[3]; $('.lb__c', l).textContent = p[4]; $('.lb__n span', l).textContent = (at + 1) + ' of ' + n; }
        function x() { l.remove(); document.removeEventListener('keydown', k); document.body.style.overflow = ''; b.focus({ preventScroll: true }); }
        function k(e) { if (e.key === 'Escape') x(); if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); }
        l.addEventListener('click', function (e) { if (e.target === l || e.target.className === 'lb__i') x(); });
        $('.lb__x', l).addEventListener('click', x); var nb = $$('.lb__n button', l); nb[0].addEventListener('click', function () { go(at - 1); }); nb[1].addEventListener('click', function () { go(at + 1); });
        l.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
        l.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) go(at + (d < 0 ? 1 : -1)); });
        document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; document.body.appendChild(l); go(at); $('.lb__x', l).focus();
      });
    });
  };

  P.news = function () {
    return mast('News', 'What the club has been up to.', [['Latest', '#n0', 'Latest'], ['Events', 'season.html#events', 'Events'], ['Photos', 'photos.html', 'Photos']], -1) + '<section class="sec"><div class="wrap"><ul class="cl cl--n" id="nw1">' + D.news.map(function (n, i) { return '<li id="n' + i + '"' + (n[5] ? ' class="grid g64"' : '') + '><div><p class="src" style="margin:0 0 6px">' + n[0] + '</p><h2>' + n[1] + '</h2><p class="lead">' + n[2] + '</p>' + (n[3] ? '<a class="lnk" href="' + n[3] + '">' + n[4] + '</a>' : '') + '</div>' + fig(n[5]) + '</li>'; }).join('') + '</ul></div></section>';
  };

  P.news.after = P.news.resize = function () { window.coil($('#nw1'), { x: 24, amp: 8, w: 50, from: 7, to: 16, k: .7, body: INK, eye: LIME, at: wide() ? 60 : 44 }); };

  P.contact = function () {
    return mast('Contact', 'Call, text or write. You will hear back from Bob.', [['Call', tel(), 'Call Bob'], ['Email', 'mailto:' + C.email, 'Email the club'], ['Find us', '#den', 'The Viper Den'], ['Write', '#write', 'Send a note']], -1) +
      sec('', '<div class="grid g3"><div><h3>Bob Germano</h3><p style="margin-top:4px">Founder and owner</p><p><a class="lnk" href="' + tel() + '">' + C.phone + '</a></p><p style="margin-top:0"><a class="lnk" href="mailto:' + C.email + '">' + C.email + '</a></p></div><div id="den"><h3>The Viper Den</h3><p style="margin-top:4px">' + C.den + '</p><p><a class="lnk" href="https://maps.google.com/?q=37+Rockland+Park+Ave+Tappan+NY" rel="noopener">Directions</a></p></div><div><h3>Follow along</h3><p><a class="lnk" href="' + C.ig + '" rel="noopener">Instagram</a></p><p style="margin-top:0"><a class="lnk" href="' + C.fb + '" rel="noopener">Facebook</a></p></div></div>') +
      sec('dark', '<h2>Send a note</h2><form id="cf"><div class="two">' + fld('cn', 'Your name', 'text', OFF) + fld('ce', 'Email or cell', 'text', OFF) + '</div>' + sel('cw', 'What is it about?', ['A spot on a team', 'Private lessons', 'Renting the Den', 'College recruiting', 'Sponsoring the club', 'Something else']) + '<div class="fld"><label for="cm">Message</label><textarea id="cm" rows="5"></textarea></div><button class="btn btn--lime">Send it</button><p class="fnote smp">Sample form. Nothing you type is sent or saved.</p></form>', 'write');
  };
  P.contact.after = function () { wireForm('cf', 'Got it', 'On the real site this lands in the club\'s inbox.'); };

  /* ---------- draw ---------- */
  var F = P[page] || P.home;
  app.innerHTML = header() + '<main>' + F() + '</main>' + footer();
  if (F.after) F.after();
  var sh = $('#sheet'), mb = $('#mb');
  function open(o) { sh.hidden = !o; mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) $('#mx').focus(); else mb.focus(); }
  mb.addEventListener('click', function () { open(true); }); $('#mx').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) open(false); });
  var was = wide(), wi = window.innerWidth;
  window.addEventListener('resize', function () { if (wide() !== was) { location.reload(); return; } if (window.innerWidth !== wi) { wi = window.innerWidth; if (F.resize) F.resize(); } });
  if (location.hash.length > 1) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
