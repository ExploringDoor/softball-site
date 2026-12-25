(function () {
  'use strict';
  var Y = window.YJ, C = Y.club, page = document.body.getAttribute('data-page');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var qs = function (k) { return new URLSearchParams(location.search).get(k); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var team = function (id) { return Y.teams.filter(function (t) { return t.id === id; })[0]; };
  var tname = function (t) { return t.age + ' ' + t.name; };
  var player = function (id) { return Y.players.filter(function (p) { return p.id === id; })[0]; };
  var uid = 0;

  /* ---------- signs, drawn ---------- */
  var BLK = { bg: '#131313', fg: '#fff' };
  function txt(x, y, size, s, extra) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle" ' + (extra || '') + '>' + esc(s) + '</text>'; }
  function diamond(inner, o) { // warning sign, viewBox 200
    o = o || {}; var f = o.white ? '#fff' : '#FDC30A', id = 'dg' + (++uid);
    return '<svg class="sg" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".07"/></linearGradient></defs>' +
      '<g transform="rotate(45 100 100)"><rect x="33" y="33" width="134" height="134" rx="15" fill="' + f + '"/><rect x="33" y="33" width="134" height="134" rx="15" fill="url(#' + id + ')"/><rect x="38.5" y="38.5" width="123" height="123" rx="10.5" fill="none" stroke="#131313" stroke-width="4"/></g>' +
      '<g fill="#131313" font-family="Overpass, sans-serif" font-weight="800">' + inner + '</g></svg>';
  }
  function teamDiamond(t) {
    var L = t.name.length, fs = L > 9 ? 18.5 : L > 7 ? 21 : 24;
    return diamond(txt(100, 92, 47, t.age, 'font-weight="900" letter-spacing="-1"') + txt(100, 118, fs, t.name.toUpperCase()) + (t.sport === 'baseball' ? txt(100, 137, 13, 'BASEBALL') : ''), { white: t.sport === 'baseball' });
  }
  function shield(n, cls) { // US route marker, so a player number is a route number
    n = String(n);
    return '<svg class="shield ' + (cls || '') + '" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="9" fill="#131313"/><path fill="#fff" d="M17 14c8 6 17 6 24 0 3-3 6-4 9-6 3 2 6 3 9 6 7 6 16 6 24 0l10 13c-6 9-6 18-2 28 5 13 1 25-12 29-11 3-22 4-29 10-7-6-18-7-29-10C8 80 4 68 9 55c4-10 4-19-2-28z"/>' +
      '<text x="50" y="' + (n.length > 1 ? 66 : 68) + '" font-size="' + (n.length > 1 ? 46 : 52) + '" font-weight="900" letter-spacing="-1.5" text-anchor="middle" font-family="Overpass, sans-serif" fill="#131313">' + esc(n) + '</text></svg>';
  }
  function routeCard(p) { // town plate over the route shield, the way a real junction sign is hung
    var t = p.town.toUpperCase(), fs = Math.min(74, 610 / t.length), n = String(p.n);
    return '<svg class="route" viewBox="0 0 560 740" role="img" aria-label="' + esc(p.name) + ', number ' + n + '"><rect width="560" height="740" class="rbg"/>' +
      '<rect x="42" y="52" width="476" height="124" rx="16" fill="#fff"/><rect x="51" y="61" width="458" height="106" rx="10" fill="none" stroke="#131313" stroke-width="7"/><text x="280" y="' + (114 + fs * .36).toFixed(1) + '" font-size="' + fs.toFixed(1) + '" font-weight="900" letter-spacing="-1" text-anchor="middle" font-family="Overpass, sans-serif" fill="#131313">' + esc(t) + '</text>' +
      '<rect x="42" y="192" width="476" height="496" rx="22" fill="#131313"/><g transform="translate(42 200) scale(4.76 4.8)"><path fill="#fff" d="M17 14c8 6 17 6 24 0 3-3 6-4 9-6 3 2 6 3 9 6 7 6 16 6 24 0l10 13c-6 9-6 18-2 28 5 13 1 25-12 29-11 3-22 4-29 10-7-6-18-7-29-10C8 80 4 68 9 55c4-10 4-19-2-28z"/></g>' +
      '<text x="280" y="528" font-size="' + (n.length > 1 ? 246 : 270) + '" font-weight="900" letter-spacing="-8" text-anchor="middle" font-family="Overpass, sans-serif" fill="#131313">' + esc(n) + '</text></svg>';
  }
  function rectSign(lines, w, h, o) {
    o = o || {}; var bg = o.bg || '#fff', fg = o.fg || '#131313';
    return '<svg class="sg" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><rect width="' + w + '" height="' + h + '" rx="11" fill="' + bg + '"/><rect x="5" y="5" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="7.5" fill="none" stroke="' + fg + '" stroke-width="3.5"/><g fill="' + fg + '" font-family="Overpass, sans-serif" font-weight="800">' + lines + '</g></svg>';
  }
  var countyD = function () { return rectSign(txt(50, 27, 15, 'COUNTY') + txt(50, 84, 68, 'D', 'font-weight="900"'), 100, 100); };
  function xing() { // the signature: the club's own bee on a crossing sign
    var id = 'xg' + (++uid);
    return '<svg class="sg" viewBox="0 0 400 400" role="img" aria-label="Yellow diamond road sign with the Jackets bee. It reads Jacket Xing."><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient></defs>' +
      '<g transform="rotate(45 200 200)"><rect x="67" y="67" width="268" height="268" rx="28" fill="#C99700"/><rect x="64" y="64" width="268" height="268" rx="28" fill="#FDC30A"/><rect x="64" y="64" width="268" height="268" rx="28" fill="url(#' + id + ')"/><rect x="74" y="74" width="248" height="248" rx="20" fill="none" stroke="#131313" stroke-width="7"/></g>' +
      '<image href="img/bee.webp" x="99" y="92" width="206" height="109.5"/>' +
      '<g fill="#131313" font-family="Overpass, sans-serif" font-weight="900" text-anchor="middle"><text x="200" y="243" font-size="64" letter-spacing="-1">JACKET</text><text x="200" y="295" font-size="56">XING</text></g>' +
      '<g fill="#B9BCBE" stroke="#6d7072" stroke-width="1.5"><circle cx="200" cy="43" r="6"/><circle cx="200" cy="350" r="6"/></g></svg>';
  }

  /* ---------- shell ---------- */
  var NAV = [['teams', 'Teams', '13'], ['players', 'College coaches', ''], ['schedule', 'Schedule and results', ''], ['sting', 'Spring Sting', 'May, June'], ['tryouts', 'Tryouts', ''], ['yard', 'The Yard and lessons', ''], ['photos', 'Photos', ''], ['news', 'News', ''], ['about', 'About the club', ''], ['contact', 'Contact', '']];
  function shell(main) {
    var side = [['teams', 'Teams'], ['players', 'College coaches'], ['schedule', 'Schedule'], ['sting', 'Spring Sting'], ['yard', 'The Yard'], ['photos', 'Photos'], ['news', 'News'], ['about', 'About'], ['contact', 'Contact']];
    $('#app').innerHTML = '<a class="skip" href="#main">Skip to content</a><header class="top"><a class="logo" href="index.html"><img src="img/logo.webp" width="720" height="580" alt="Johnson Creek Yellow Jackets home"></a><nav class="dnav" aria-label="Main">' +
      side.map(function (n) { return '<a href="' + n[0] + '.html"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav><a class="btn small" href="tryouts.html">Tryouts</a><button class="menu" type="button" aria-expanded="false" aria-controls="menu"><span></span>Menu</button></header>' +
      '<div class="over" id="menu" hidden><div class="oversign"><button class="close" type="button">Close</button><a href="index.html"><b>Home</b></a>' +
      NAV.map(function (n) { return '<a href="' + n[0] + '.html"' + (page === n[0] ? ' aria-current="page"' : '') + '><b>' + n[1] + '</b><i>' + n[2] + '</i></a>'; }).join('') + '</div></div>' +
      '<main id="main">' + main + '</main>' +
      '<footer class="foot"><div class="in"><p><b>Johnson Creek Yellow Jackets</b><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="photos.html">Photos</a><a href="news.html">News</a></p><p class="fine">Sample site built for Johnson Creek Yellow Jackets by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" class="lbx">Close</button><button type="button" class="lbp" aria-label="Previous photo">&#8592;</button><img alt=""><button type="button" class="lbn" aria-label="Next photo">&#8594;</button><p></p></div>';
    var m = $('#menu'), b = $('.menu');
    function open(v) { m.hidden = !v; b.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('lock', v); if (v) $('.close').focus(); else b.focus(); }
    b.onclick = function () { open(true); }; $('.close').onclick = function () { open(false); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!m.hidden) open(false); closeLb(); } });
  }
  function head(title, text, sign) {
    return '<section class="ph"><div class="in"><div><h1>' + title + '</h1>' + (text ? '<p>' + text + '</p>' : '') + '</div><div class="phs"><span class="post"></span>' + sign + '</div></div></section>';
  }

  /* ---------- lightbox ---------- */
  var lbSet = [], lbI = 0;
  function showLb(i) { lbI = (i + lbSet.length) % lbSet.length; var l = $('.lb'); $('img', l).src = lbSet[lbI][0]; $('img', l).alt = lbSet[lbI][1]; $('p', l).textContent = lbSet[lbI][1]; l.hidden = false; l.classList.toggle('one', lbSet.length < 2); document.documentElement.classList.add('lock'); $('.lbx').focus(); }
  function closeLb() { var l = $('.lb'); if (l && !l.hidden) { l.hidden = true; document.documentElement.classList.remove('lock'); } }
  function wireLb() {
    $('.lbx').onclick = closeLb; $('.lbn').onclick = function () { showLb(lbI + 1); }; $('.lbp').onclick = function () { showLb(lbI - 1); };
    $('.lb').onclick = function (e) { if (e.target === this) closeLb(); };
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-lb]'); if (!a) return; e.preventDefault();
      var g = $$('[data-lb="' + a.getAttribute('data-lb') + '"]').filter(function (x) { return x.offsetParent; });
      lbSet = g.map(function (x) { return [x.getAttribute('href'), x.getAttribute('data-cap')]; }); showLb(g.indexOf(a));
    });
  }
  function pic(src, cap, group, cls) { return '<a class="pic ' + (cls || '') + '" href="img/' + src + '.webp" data-lb="' + group + '" data-cap="' + esc(cap) + '"><img loading="lazy" src="img/' + src + '.webp" alt="' + esc(cap) + '"></a>'; }
  function fig(src, cap, group, cls) { return '<figure' + (cls ? ' class="' + cls + '"' : '') + '>' + pic(src, cap, group) + '<figcaption>' + esc(cap) + '</figcaption></figure>'; }

  /* ---------- towns ---------- */
  function miles(a, b) { var r = Math.PI / 180, h = Math.pow(Math.sin((b[0] - a[0]) * r / 2), 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.pow(Math.sin((b[1] - a[1]) * r / 2), 2); return Math.round(3958.8 * 2 * Math.asin(Math.sqrt(h))); }
  function sum(o) { return Object.keys(o).reduce(function (s, k) { return s + o[k]; }, 0); }
  function town(n) { return Y.towns.filter(function (t) { return t[0] === n; })[0]; }
  var MW = 1000, MH = 720;
  function xy(lat, lon) { return [(lon + 89.88) / 1.80 * MW, (43.485 - lat) / 0.948 * MH]; }
  function road(pts) { return 'M' + pts.map(function (p) { var q = xy(p[0], p[1]); return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L'); }
  /* Main highways, simplified by hand from town centers and interchange locations. Not for navigation. */
  var ROADS = {
    i94: [[43.045, -88.05], [43.047, -88.30], [43.053, -88.40], [43.064, -88.49], [43.066, -88.60], [43.079, -88.76], [43.092, -88.90], [43.105, -89.02], [43.118, -89.15], [43.112, -89.27], [43.15, -89.30], [43.23, -89.37], [43.32, -89.45], [43.50, -89.52]],
    i39: [[43.112, -89.27], [43.04, -89.27], [42.96, -89.18], [42.87, -89.06], [42.79, -89.0], [42.70, -88.985], [42.52, -89.03]],
    w26: [[42.70, -88.985], [42.79, -88.92], [42.93, -88.875], [43.0, -88.835], [43.079, -88.76], [43.18, -88.765], [43.33, -88.73], [43.50, -88.70]],
    u18: [[43.06, -89.90], [43.01, -89.72], [43.0, -89.55], [43.035, -89.42], [43.04, -89.27], [43.05, -89.08], [43.008, -89.02], [43.003, -88.81], [43.016, -88.70], [43.012, -88.60], [43.013, -88.47], [43.01, -88.25], [43.02, -88.05]],
    u12: [[43.008, -89.02], [42.93, -88.86], [42.835, -88.735], [42.70, -88.55], [42.52, -88.38]],
    u151: [[43.112, -89.29], [43.18, -89.22], [43.335, -89.03], [43.50, -88.91]],
    w16: [[43.335, -89.03], [43.19, -88.735], [43.105, -88.49], [43.08, -88.30], [43.047, -88.22]]
  };
  function mapSvg() {
    var s = '<svg class="map" viewBox="0 0 ' + MW + ' ' + MH + '" role="img" aria-label="Simplified highway map of the towns Yellow Jackets players come from"><rect width="1000" height="720" fill="#ECEDEA"/>';
    ['w16', 'u12', 'u18', 'u151', 'w26'].forEach(function (k) { var d = road(ROADS[k]); s += '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#9CA0A2" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>'; });
    ['i39', 'i94'].forEach(function (k) { var d = road(ROADS[k]); s += '<path d="' + d + '" fill="none" stroke="#35383B" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#FDC30A" stroke-width="2.6" stroke-dasharray="15 11"/>'; });
    [['94', 43.0495, -88.335, 1], ['94', 43.11, -89.10, 1], ['26', 43.44, -88.71], ['18', 43.003, -88.92], ['12', 42.77, -88.645], ['151', 43.43, -88.96], ['39', 42.61, -89.008, 1]].forEach(function (r) {
      var p = xy(r[1], r[2]); s += '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><rect x="-23" y="-17" width="46" height="34" rx="' + (r[3] ? 12 : 5) + '" fill="' + (r[3] ? '#35383B' : '#fff') + '" stroke="#35383B" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Overpass, sans-serif" font-weight="800" font-size="25" fill="' + (r[3] ? '#fff' : '#131313') + '">' + r[0] + '</text></g>';
    });
    /* Labels go down first and the dots on top, so a name can never hide a number. Names in crowded spots sit in open space with a leader line. 1 = also shown on a phone. */
    var lab = { 'Johnson Creek': [-72, -178, 'start', 1, 'M-14 -166L-9 -30'], 'Lake Mills': [18, -118, 'end', 1, 'M-2 -108L0 -27'], 'Jefferson': [112, 48, 'start', 1, 'M28 13L104 38'], 'Madison': [2, 48, 'middle', 1], 'Janesville': [-24, 11, 'end', 1], 'Watertown': [36, -18, 'start', 1], 'Oconomowoc': [-10, -40, 'start', 1],
      'Lodi': [0, -28, 'middle'], 'Mount Horeb': [-62, 46, 'start'], 'Waukesha': [34, 46, 'end'], 'Fall River': [-26, 8, 'end'], 'Whitewater': [28, 8, 'start'], 'Fort Atkinson': [-32, 8, 'end'] };
    var names = '', dots = '';
    Y.towns.forEach(function (t) {
      var p = xy(t[1], t[2]), n = sum(t[3]), r = 11 + Math.sqrt(n) * 6.5, l = lab[t[0]], at = ' transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"';
      dots += '<g class="tn" data-town="' + esc(t[0]) + '"' + at + '><circle r="' + r.toFixed(1) + '" fill="#FDC30A" stroke="#131313" stroke-width="4"/>' + (n > 1 ? '<text y="' + (n > 3 ? 10 : 9) + '" text-anchor="middle" font-size="' + (n > 3 ? 28 : 24) + '" font-weight="900" font-family="Overpass, sans-serif">' + n + '</text>' : '') + '</g>';
      if (l) names += '<g class="lb1' + (l[3] ? '' : ' big') + '"' + at + '>' + (l[4] ? '<path d="' + l[4] + '"/>' : '') + '<text x="' + l[0] + '" y="' + l[1] + '" text-anchor="' + l[2] + '">' + t[0] + '</text></g>';
    });
    s += names + '<path class="fly" fill="none" stroke="#131313" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/>' + dots;
    return s + '<g class="pick"><rect rx="9" fill="#131313"/><text fill="#fff" font-size="42" font-weight="800" font-family="Overpass, sans-serif" text-anchor="middle"></text></g></svg>';
  }
  function townOptions(first) { return (first ? '<option value="">Pick your town</option>' : '') + Y.towns.map(function (t) { return '<option>' + t[0] + '</option>'; }).join('') + '<option value="none">My town is not here</option>'; }
  function townLine(n) {
    if (n === 'none') return 'You would be the first. We do not have boundaries. <a href="tryouts.html">See how tryouts work</a>';
    var t = town(n), k = sum(t[3]), m = miles([t[1], t[2]], Y.places.creek.at);
    return '<b>' + k + (k === 1 ? ' Jacket' : ' Jackets') + '</b> on the posted rosters' + (n === 'Johnson Creek' ? '. This is home.' : ', ' + m + ' miles from Johnson Creek.') + ' <a href="#map">See the map</a>';
  }
  function townSign(n) {
    if (n === 'none') return '<h3>Your town</h3><p class="tp">You would be the first Jacket from there. We do not have boundaries, so come and try out.</p><a class="btn y" href="tryouts.html">How tryouts work</a>';
    var t = town(n), at = [t[1], t[2]], ks = Y.teams.filter(function (x) { return t[3][x.id]; });
    return '<h3 class="hc"><span>' + n + '</span><b>' + sum(t[3]) + '</b></h3><ul class="ml">' + ks.map(function (x) { return '<li><a href="team.html?t=' + x.id + '"><span>' + tname(x) + '</span><b>' + t[3][x.id] + '</b></a></li>'; }).join('') + '</ul><p class="tm">Miles in a straight line</p><ul class="ml dim">' +
      ['creek', 'yard', 'concord'].map(function (k) { var p = Y.places[k], d = miles(at, p.at); return '<li><span>' + p.label + ', ' + p.town + '</span><b>' + (d < 1 ? 'Here' : d) + '</b></li>'; }).join('') + '</ul>';
  }
  function wireTowns() {
    var svg = $('.map'), sels = $$('.townsel'), sign = $('#townsign'), line = $('.townline');
    function set(n, first) {
      sels.forEach(function (s) { s.value = first && s.closest('.name') ? '' : n; });
      if (!first) line.innerHTML = townLine(n);
      sign.innerHTML = townSign(n);
      var fly = $('.fly', svg), pk = $('.pick', svg), t = town(n), c = xy(43.0791, -88.7711);
      $$('.tn', svg).forEach(function (g) { var on = g.getAttribute('data-town') === n; g.classList.toggle('on', on); if (on) svg.insertBefore(g, pk); }); // the picked town is drawn last, over everything
      if (!t) { fly.removeAttribute('d'); pk.style.display = 'none'; return; }
      var p = xy(t[1], t[2]), dx = c[0] - p[0], dy = c[1] - p[1], L = Math.sqrt(dx * dx + dy * dy);
      if (L > 10) { var up = dx >= 0 ? 0.22 : -0.22; fly.setAttribute('d', 'M' + p[0] + ' ' + p[1] + 'Q' + ((p[0] + c[0]) / 2 + dy * up) + ' ' + ((p[1] + c[1]) / 2 - dx * up) + ' ' + c[0] + ' ' + c[1]); } else fly.removeAttribute('d');
      var tx = $('text', pk), r = $('rect', pk), lbl = n + ', ' + sum(t[3]), w = lbl.length * 23 + 40; tx.textContent = lbl; pk.style.display = '';
      r.setAttribute('x', MW - w - 18); r.setAttribute('y', MH - 88); r.setAttribute('width', w); r.setAttribute('height', 68); tx.setAttribute('x', MW - 18 - w / 2); tx.setAttribute('y', MH - 39);
    }
    sels.forEach(function (s) { s.onchange = function () { if (s.value) set(s.value); }; });
    svg.addEventListener('click', function (e) { // the whole map is the target: nearest town wins, so a thumb never misses
      var b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * MW, y = (e.clientY - b.top) / b.height * MH, best = null, bd = 1e9;
      Y.towns.forEach(function (t) { var p = xy(t[1], t[2]), d = Math.pow(p[0] - x, 2) + Math.pow(p[1] - y, 2); if (d < bd) { bd = d; best = t[0]; } }); set(best);
    });
    set('Johnson Creek', true);
  }

  /* ---------- shared pieces ---------- */
  function lattice() {
    var rows = [['8u-tonies', '8u-fredrick', '10u-delmore'], ['11u-gabower', '12u-guerra'], ['12u-jaeger', '14u-krumpen', '14u-tolfa'], ['16u-ryan', '16u-statz'], ['16u-schumacher', '16u-killebrew', '18u-statz']], h = '';
    rows.forEach(function (r, i) { r.forEach(function (id, j) { var t = team(id); h += '<a href="team.html?t=' + id + '" aria-label="' + tname(t) + ' ' + t.sport + '" style="left:' + (j * 33.333 + (i % 2 ? 16.667 : 0)).toFixed(3) + '%;top:' + (i * 16.667).toFixed(3) + '%">' + teamDiamond(t) + '</a>'; }); });
    return '<div class="lat">' + h + '</div>';
  }
  function portrait(p) {
    return '<span class="por">' + (p.img ? '<img loading="lazy" src="img/players/' + p.img + '.webp" width="560" height="740" alt="' + esc(p.name) + ', number ' + p.n + '">' : routeCard(p)) + '</span>';
  }
  function pcard(p) { return '<a class="pc" href="player.html?p=' + p.id + '"><span class="pw">' + portrait(p) + (p.img ? shield(p.n, 'on') : '') + '</span><b>' + esc(p.name) + '</b><i>' + p.y + ', ' + esc(p.pos) + '</i></a>'; }
  function tripSign(id, title) {
    var t = Y.trips[id]; if (!t) return '';
    return '<div class="guide"><h3>' + title + '</h3><ul class="trips">' + t.map(function (r) { return '<li><span class="ev"><b>' + esc(r[1]) + '</b><i>' + (r[0] ? r[0] + ', ' : '') + esc(r[2]) + '</i>' + (r[4] ? '<em>' + esc(r[4]) + '</em>' : '') + '</span><strong>' + (r[3] || 'Home') + '</strong></li>'; }).join('') + '</ul><p class="gn">Numbers are miles from Johnson Creek in a straight line.</p></div>';
  }
  function sampleDone(f, msg) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.innerHTML = '<div class="done">' + diamond(txt(100, 96, 30, 'THANK') + txt(100, 128, 30, 'YOU')) + '<div><h3>' + msg + '</h3><p>This is a sample site, so nothing was sent. To reach the club today, email <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div></div>';
      f.scrollIntoView({ block: 'center' });
    });
  }
  function field(label, name, type, o) {
    o = o || {}; var r = o.req ? ' required' : '', c;
    if (type === 'area') c = '<textarea name="' + name + '" rows="3"></textarea>';
    else if (type === 'select') c = '<select name="' + name + '"' + r + '>' + (o.ph ? '<option value="">' + o.ph + '</option>' : '') + o.opts.map(function (x) { return '<option' + (x === o.val ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>';
    else c = '<input name="' + name + '" type="' + (type || 'text') + '"' + r + ' autocomplete="' + (o.ac || 'off') + '">';
    return '<label class="f ' + (o.w || '') + '"><span>' + label + '</span>' + c + '</label>';
  }
  function chips(name, arr, type, on) { return '<div class="chips">' + arr.map(function (x) { return '<label><input type="' + (type || 'checkbox') + '" name="' + name + '" value="' + esc(x) + '"' + (on === x ? ' checked' : '') + '><span>' + esc(x) + '</span></label>'; }).join('') + '</div>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function exitSign(w) { return '<article class="exit"><p class="tab">' + w.date + '</p><div class="eb"><h3>' + w.sport + '</h3><ul class="ml">' + w.ages.map(function (a) { return '<li><span>' + a[0] + '</span><b>' + money(a[1]) + '</b></li>'; }).join('') + '</ul></div></article>'; }
  function placeSvg(p) { return diamond(txt(100, 119, p.length > 2 ? 54 : 74, p, 'font-weight="900" letter-spacing="-2"')); }
  function resultLi(r, when, own) { return '<li><span class="mini">' + placeSvg(r.place) + '</span><div><b>' + (own ? esc(r.what) : r.label || tname(team(r.team))) + '</b><p>' + (when ? r.when + '. ' : '') + (own ? '' : esc(r.what) + '. ') + esc(r.more) + '</p></div></li>'; }
  function dir(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
  function sponsors() {
    var im = function (s) { return '<li' + (s[1] === 'pernats' || s[1] === 'wyffels' ? ' class="blk"' : '') + '><img loading="lazy" src="img/sponsors/' + s[1] + '.webp" alt="' + esc(s[0]) + '"></li>'; };
    return '<section class="sec sp"><div class="in"><h2>Thank you to our sponsors</h2><ul class="spl big">' + Y.sponsors.corporate.map(im).join('') + '</ul><ul class="spl">' + Y.sponsors.team.map(im).join('') + '</ul></div></section>';
  }

  /* ---------- pages ---------- */
  var P = {};
  P.index = function () {
    var board = Y.players.filter(function (p) { return !p.grad && !p.hold; }), feat = ['adalyn-statz', 'ava-ryan', 'jenna-keller', 'charlee-gauerke', 'macy-carrico', 'kylie-grebe', 'ella-baber', 'liz-lapp'].map(player);
    shell('<section class="hero"><div class="scene"><picture><source media="(min-width: 560px)" srcset="img/hero-wide.webp?v=2"><img src="img/hero-phone.webp?v=2" alt="Yellow Jackets players walking down a park path with their gear, with our motto, Bring the Sting, lettered over the photo."></picture><div class="rig"><span class="post"></span>' + xing() + '<span class="plaque"><b>Next</b> <b>13 teams</b></span></div></div>' +
      '<div class="name"><div class="nin"><h1>Johnson Creek <span>Yellow Jackets</span></h1><p class="pop">Pop. ' + C.athletes + ', ages 6 to 18. Fastpitch since 2015, baseball since 2026.</p><label class="tf"><span>Where are you coming from?</span><select class="townsel" aria-label="Pick your town">' + townOptions(true) + '</select></label><p class="townline" aria-live="polite">Players drive in from 30 Wisconsin towns. Find yours.</p></div></div></section>' +

      '<section class="sec" id="map"><div class="in two mp"><div><h2>No boundary lines</h2><p class="lead">We do not have boundaries, and the rosters show it. These are the 30 Wisconsin home towns on the rosters we have posted so far. Tap anywhere on the map.</p><div class="mapbox">' + mapSvg() + '</div><p class="fine">Simplified map. The number is how many players come from that town.</p></div><div class="guide tsign"><label class="tf inv"><span>Town</span><select class="townsel" aria-label="Pick a town">' + townOptions(false) + '</select></label><div id="townsign" aria-live="polite"></div></div></div></section>' +

      '<section class="sec road"><div class="in latin"><div class="lt"><h2>Tap a sign to meet the team</h2><p class="lead">Twelve softball teams from 8U to 18U. The white sign is baseball, our first.</p></div>' + lattice() + '</div></section>' +

      '<section class="sec"><div class="in"><h2>What 2026 looked like</h2><div class="res">' + fig('photos/state-third', 'Jaeger 12U, third in Wisconsin. NAFA State Tournament, Plover, June 28, 2026.', 'home', 'bigf') + '<ul class="rl">' +
      Y.results.filter(function (r) { return r.team !== '12u-jaeger'; }).map(function (r) { return resultLi(r); }).join('') + '</ul></div><p class="more pair"><a class="btn" href="schedule.html">See the 2026 stops</a><a class="btn y" href="photos.html">More photos</a></p></div></section>' +

      '<section class="sec yel"><div class="in"><div class="sth"><h2>The Spring Sting is our tournament</h2><p class="lead">Centennial Park in Johnson Creek, just off <span class="nb">I-94</span> at exit 267. Three game guarantee. Here is the 2027 entry fee per team.</p></div><div class="exits">' + Y.sting.weekends.map(exitSign).join('') + '</div><p class="more"><a class="btn" href="sting.html">Enter a team</a></p></div></section>' +

      '<section class="sec"><div class="in"><h2>For college coaches</h2><p class="lead">High school players in the classes of 2027, 2028 and 2029, with positions, towns and schools. Print the whole list on one sheet.</p></div><div class="strip">' + feat.map(pcard).join('') + '</div><div class="in"><p class="more"><a class="btn" href="players.html">See all ' + board.length + ' players</a></p></div></section>' +

      '<section class="sec con"><div class="in two yd"><figure>' + pic('photos/yard-cage', 'A hitting tunnel at The Yard in Helenville', 'home') + '</figure><div><div class="cty">' + countyD() + '</div><h2>The Yard is on County D</h2><p class="lead">We used to practice in a renovated barn. Since the winter of 2022 we have had The Yard in Helenville: 60 by 120 feet of turf and two hitting tunnels.</p><p class="more"><a class="btn" href="yard.html">The Yard, Concord Field and lessons</a></p></div></div></section>' + sponsors());
    wireTowns();
  };

  function coachList(title) {
    return '<section class="sec"><div class="in"><h2>' + title + '</h2><ul class="cl">' + Y.teams.map(function (t) {
      return '<li><a href="team.html?t=' + t.id + '"><b>' + tname(t) + (t.sport === 'baseball' ? ' baseball' : '') + '</b><span>' + t.coaches.map(esc).join(', ') + '</span></a></li>';
    }).join('') + '</ul></div></section>';
  }
  P.teams = function () { // every team by its own picture; a team without one hangs its sign instead
    var ages = ['All'].concat(Y.teams.map(function (t) { return t.age; }).filter(function (a, i, l) { return l.indexOf(a) === i; }));
    shell(head('Teams', 'Our 2026 season lineup. Twelve softball teams from 8U to 18U, and one baseball team.', diamond(txt(100, 116, 66, '13', 'font-weight="900" letter-spacing="-2"') + txt(100, 138, 17, 'TEAMS'))) +
      '<section class="sec"><div class="in"><div class="chips tabs ages">' + ages.map(function (a, i) { return '<label><input type="radio" name="ag" value="' + a + '"' + (i ? '' : ' checked') + '><span>' + a + '</span></label>'; }).join('') + '</div><ul class="tg">' + Y.teams.map(function (t) {
        var n = (Y.young[t.id] || Y.players.filter(function (p) { return p.t.indexOf(t.id) > -1; })).length, has = [n ? n + ' players' : '', Y.trips[t.id] ? '2026 schedule' : ''].filter(Boolean).join(', ');
        return '<li data-a="' + t.age + '"><a href="team.html?t=' + t.id + '"><span class="tph">' + (t.photo ? '<img loading="lazy" src="img/teams/t/' + t.photo + '.webp" alt="' + esc(t.cap) + '">' : teamDiamond(t)) + '</span><b>' + tname(t) + (t.sport === 'baseball' ? ' baseball' : '') + '</b><i>' + t.coaches.map(esc).join(', ') + '</i>' + (has ? '<em>' + has + '</em>' : '') + '</a></li>';
      }).join('') + '</ul></div></section>');
    $$('input[name=ag]').forEach(function (i) { i.onchange = function () { $$('.tg li').forEach(function (l) { l.style.display = i.value === 'All' || l.getAttribute('data-a') === i.value ? '' : 'none'; }); }; });
  };

  function names(l) { return (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' : '') + l[l.length - 1]; }
  function sibs(t) { // same age first; otherwise the closest ages, never wrapping from 18U back to 8U
    var same = Y.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; }), near = { '10U': ['8U', '12U'], '11U': ['10U', '12U'], '18U': ['16U'] }[t.age],
      l = same.length ? same : Y.teams.filter(function (x) { return near.indexOf(x.age) > -1; });
    return '<h2>' + (same.length ? 'The other ' + t.age + ' team' + (same.length > 1 ? 's' : '') : 'Our ' + near.join(' and ') + ' teams') + '</h2><div class="sib">' + l.map(function (x) { return '<a href="team.html?t=' + x.id + '" aria-label="' + tname(x) + '">' + teamDiamond(x) + '</a>'; }).join('') + '</div><p class="more"><a class="btn" href="teams.html">All 13 teams</a></p>';
  }
  function week(t) { return t.id === '12u-jaeger' ? null : Y.sting.weekends.filter(function (w) { return (t.sport === 'baseball') === (w.sport.indexOf('Base') === 0) && w.ages.some(function (a) { return a[0] === t.age; }); })[0]; }
  function askLink(t) { return 'tryouts.html?' + (t.id === '12u-jaeger' ? 'age=12U' : 't=' + t.id); }
  function summer(ball) { // last summer's dates, shared with the Tryouts page
    return '<li><b>Open houses at The Yard</b>June 29 and July 6, 5:30 to 7 PM</li>' + (ball ? '' : '<li><b>Softball at Centennial Park</b>July 20, 21, 23 and 27, and August 3</li>') + (ball === 0 ? '' : '<li><b>Baseball at Concord Field</b>July 16 and 21, 6 PM, makeup July 30</li>');
  }
  function tryBlock(t) {
    return '<div class="notes"><h2>Trying out for ' + t.age + '</h2><p>Teams for 2026 to 2027 were picked last summer. If you missed it, ask us. We set up individual tryouts on request. These were the 2026 dates.</p><ul>' + summer(t.sport === 'baseball' ? 1 : 0) + '</ul><p class="more"><a class="btn y" href="' + askLink(t) + '">Ask about ' + t.age + '</a></p></div>';
  }
  function fieldSign(t) {
    var w = week(t);
    return '<div class="guide fs"><h3>Where you would play</h3><label class="tf inv"><span>Miles from</span><select class="fsel" aria-label="Pick your town">' + Y.towns.map(function (x) { return '<option' + (x[0] === 'Johnson Creek' ? ' selected' : '') + '>' + x[0] + '</option>'; }).join('') + '</select></label><ul class="ml ros">' +
      [['creek', w ? 'Home of the Spring Sting. The ' + t.age + ' weekend is ' + w.date + ', 2027.' : 'Summer tryouts and home of the Spring Sting.'], ['yard', 'Indoor turf and two hitting tunnels for the winter.'], ['concord', 'Our home field since 2015.']].map(function (f) { var p = Y.places[f[0]]; return '<li><span>' + p.label + ', ' + p.town + '<i>' + f[1] + '</i></span><b data-k="' + f[0] + '"></b></li>'; }).join('') + '</ul><p class="gn">Miles in a straight line.</p></div>';
  }
  function wireFields() {
    var sel = $('.fsel'); if (!sel) return;
    function set() { var t = town(sel.value); $$('.fs [data-k]').forEach(function (b) { var d = miles([t[1], t[2]], Y.places[b.getAttribute('data-k')].at); b.textContent = d < 1 ? 'Here' : d; }); }
    sel.onchange = set; set();
  }
  P.team = function () {
    var t = team(qs('t')) || team('12u-jaeger'), yr = Y.young[t.id], ball = t.sport === 'baseball', w = week(t);
    var hs = Y.players.filter(function (p) { return p.t.indexOf(t.id) > -1; }).sort(function (a, b) { return (+a.n) - (+b.n); });
    document.title = tname(t) + ' | Johnson Creek Yellow Jackets';
    var res = Y.results.filter(function (r) { return r.team === t.id && !r.label; });
    var won = res.length ? '<ul class="rl">' + res.map(function (r) { return resultLi(r, 1, 1); }).join('') + '</ul>' : '', shot = t.photo ? fig('teams/' + t.photo, t.cap, 'team') : '';
    var roster = yr ? '<div class="guide"><h3>Roster</h3><ul class="ml ros">' + yr.map(function (p) { return '<li><span>' + esc(p[0]) + (p[2] ? '<i>' + p[2] + '</i>' : '') + '</span><b>' + p[1] + '</b></li>'; }).join('') + '</ul><p class="gn">2025 to 2026 roster.</p></div>' : '';
    var cards = hs.length ? '<section class="sec' + (shot ? ' yel' : '') + '"><div class="in"><h2>Roster</h2><p class="lead">' + (t.rnote || '2025 to 2026 roster.') + ' Tap a player for her page.</p><div class="pg">' + hs.map(pcard).join('') + '</div></div></section>' : '';
    var ask = '<div class="notes"><h2>Want to play ' + t.age + (ball ? ' baseball' : '') + '?</h2>' + (t.blurb ? '<p>' + t.blurb + '</p>' : '') + (ball ? '<p>Home league games are in Concord.</p>' : '') + (w ? '<p>We host the ' + t.age + (ball ? ' baseball' : '') + ' weekend of the Spring Sting on ' + w.date + ', 2027, at Centennial Park.</p>' : '') + (hs.length ? '<p>Individual tryouts are available on request.</p>' : '') + '<p class="more"><a class="btn y" href="' + askLink(t) + '">Ask about a spot</a></p></div>';
    var two = function (a, b, c) { return '<section class="sec' + (c || '') + '"><div class="in two"><div>' + a + '</div><div>' + b + '</div></div></section>'; }, top = '', low = '';
    if (yr) top = two(shot + won + ask, roster + (t.photo2 ? fig('teams/' + t.photo2, t.cap2, 'team') : ''));
    else if (hs.length && shot) top = two(shot, won + ask);
    else if (hs.length) low = two(tryBlock(t), fieldSign(t)); // no team photo: the roster itself opens the page
    else if (shot) top = two(shot + won, tryBlock(t)) + two(fieldSign(t), sibs(t), ' up');
    else top = two(fig(t.place[0], t.place[1], 'team') + tryBlock(t), fieldSign(t) + sibs(t));
    shell(head(tname(t) + (ball ? ' baseball' : ''), 'Coached by ' + names(t.coaches.map(esc)) + '.' + (ball ? ' Our first baseball team.' : ''), teamDiamond(t)) + top + cards +
      (Y.trips[t.id] ? '<section class="sec con"><div class="in nar">' + tripSign(t.id, 'On the road, 2026') + '</div></section>' : '') + low + (yr || hs.length ? '<section class="sec"><div class="in">' + sibs(t) + '</div></section>' : ''));
    wireFields();
  };

  P.players = function () {
    var all = Y.players.filter(function (p) { return !p.grad && !p.hold; });
    shell(head('For college coaches', all.length + ' high school players in the classes of 2027, 2028 and 2029.', shield('27')) +
      '<section class="sec"><div class="in"><div class="filt"><div><span>Class</span>' + chips('y', ['All', '2027', '2028', '2029'], 'radio', 'All') + '</div><div><span>Position</span>' + chips('pos', ['All', 'Pitcher', 'Catcher', 'Infield', 'Outfield'], 'radio', 'All') + '</div></div><p class="cnt" aria-live="polite"></p><div class="pg" id="pg"></div><p class="more"><button class="btn" type="button" id="prt">Print this list</button></p>' +
      '<table class="ptab"><caption>Johnson Creek Yellow Jackets, high school players</caption><thead><tr><th>No.</th><th>Player</th><th>Class</th><th>Positions</th><th>High school</th><th>Home town</th><th>Team</th></tr></thead><tbody></tbody></table><p class="fine">From our 16U Ryan, 16U Statz and 18U rosters, 2025 to 2026.</p></div></section>');
    function fits(p, q) { var a = p.pos.split(', '); return q === 'All' || (q === 'Pitcher' && a.indexOf('P') > -1) || (q === 'Catcher' && a.indexOf('C') > -1) || (q === 'Outfield' && a.indexOf('OF') > -1) || (q === 'Infield' && /1B|2B|3B|SS|IF/.test(p.pos)); }
    function draw() {
      var y = $('input[name=y]:checked').value, q = $('input[name=pos]:checked').value, l = all.filter(function (p) { return (y === 'All' || p.y === +y) && fits(p, q); });
      $('#pg').innerHTML = l.map(pcard).join(''); $('.cnt').textContent = l.length + (l.length === 1 ? ' player' : ' players');
      $('.ptab tbody').innerHTML = l.map(function (p) { return '<tr><td>' + p.n + '</td><td>' + esc(p.name) + '</td><td>' + p.y + '</td><td>' + p.pos + '</td><td>' + (p.hs || '') + '</td><td>' + p.town + '</td><td>' + p.t.map(function (i) { return tname(team(i)); }).join(', ') + '</td></tr>'; }).join('');
    }
    $$('.filt input').forEach(function (i) { i.onchange = draw; }); draw(); $('#prt').onclick = function () { window.print(); };
  };

  P.player = function () {
    var p = player(qs('p')) || player('adalyn-statz'), l = Y.players.filter(function (x) { return !x.hold && !!x.grad === !!p.grad; }), i = l.indexOf(p), a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length], f = p.name.split(' ')[0];
    document.title = p.name + ' | Johnson Creek Yellow Jackets';
    var trip = p.t.filter(function (x) { return Y.trips[x]; })[0], tp = team(p.t[0]);
    var info = '<div class="guide"><ul class="ml"><li><span>Class of</span><b>' + p.y + '</b></li>' + (p.hs ? '<li><span>High school</span><b>' + p.hs + '</b></li>' : '') + '<li><span>Home town</span><b>' + p.town + '</b></li>' +
      p.t.map(function (x) { return '<li><a href="team.html?t=' + x + '"><span>Team</span><b>' + tname(team(x)) + '</b></a></li>'; }).join('') + '</ul></div>';
    var mates = Y.players.filter(function (x) { return x !== p && x.t.indexOf(tp.id) > -1; }).sort(function (x, y) { return (+x.n) - (+y.n); });
    var road = trip ? tripSign(trip, tname(team(trip)) + ' on the road, 2026') : '<div class="notes"><h2>' + tname(tp) + ' teammates</h2><ul class="mates">' + mates.map(function (x) { return '<li><a href="player.html?p=' + x.id + '">' + shield(x.n) + '<span>' + esc(x.name) + '</span></a></li>'; }).join('') + '</ul><p class="more"><a class="btn" href="team.html?t=' + tp.id + '">' + tname(tp) + ' team page</a></p></div>';
    var side = p.grad ? '<h2>Class of 2026</h2><p class="lead">' + f + ' was on the 2025 to 2026 roster in her senior year.</p>' :
      p.hold ? '<h2>On the ' + tname(tp) + ' roster</h2><p class="lead">' + f + ' is on our 2025 to 2026 roster.</p><p class="more"><a class="btn" href="team.html?t=' + tp.id + '">' + tname(tp) + ' team page</a></p>' :
      '<form class="form" id="ask"><h2 class="wide">Coaches, ask about ' + f + '</h2>' + field('Your name', 'n', 'text', { req: 1, ac: 'name' }) + field('College', 'c', 'text', { req: 1 }) + field('Email', 'e', 'email', { req: 1, ac: 'email', w: 'wide' }) + field('Message', 'm', 'area', { w: 'wide' }) + '<button class="btn wide">Send</button><p class="fine wide">Sample form. Nothing is sent.</p></form>';
    shell((p.img ? '<section class="pp"><div class="in"><div class="ppic">' + portrait(p) + shield(p.n, 'on') + '</div><div class="ppt"><h1>' + esc(p.name) + '</h1><p>' + esc(p.pos) + '</p>' + info + '</div></div></section>' : head(esc(p.name), esc(p.pos), shield(p.n))) +
      '<section class="sec"><div class="in two"><div>' + (p.img ? '' : info) + road + '</div><div>' + side + '</div></div>' +
      (i < 0 ? '' : '<div class="in"><nav class="pn" aria-label="More players"><a href="player.html?p=' + a.id + '">' + shield(a.n) + '<span>' + esc(a.name) + '</span></a><a href="player.html?p=' + b.id + '"><span>' + esc(b.name) + '</span>' + shield(b.n) + '</a></nav></div>') + '</section>');
    if ($('#ask')) sampleDone($('#ask'), 'Thanks for asking about ' + f + '.');
  };

  P.schedule = function () {
    var ids = Object.keys(Y.trips), cur = ids.indexOf(qs('t')) > -1 ? qs('t') : '14u-krumpen';
    shell(head('Schedule and results', 'Our 2027 dates, then the 2026 stops six of our teams posted, with finishes where we have them.', rectSign(txt(78, 36, 21, 'PLOVER 103') + txt(78, 64, 21, 'PEORIA 167') + txt(78, 92, 21, 'HOME 0'), 156, 108, BLK)) +
      '<section class="sec"><div class="in"><h2>2027: the Spring Sting</h2><p class="lead">Three weekends at Centennial Park in Johnson Creek. Entry fee per team.</p><div class="exits">' + Y.sting.weekends.map(exitSign).join('') + '</div><p class="more"><a class="btn y" href="sting.html">Enter a team</a></p></div></section>' +
      '<section class="sec yel"><div class="in"><h2>2026, team by team</h2><div class="chips tabs">' + ids.map(function (i) { return '<label><input type="radio" name="tm" value="' + i + '"' + (i === cur ? ' checked' : '') + '><span>' + tname(team(i)) + '</span></label>'; }).join('') + '</div><div class="nar" id="trip"></div></div></section>' +
      '<section class="sec"><div class="in two"><div><h2>2026 highlights</h2><ul class="rl">' + Y.results.map(function (r) { return resultLi(r, 1); }).join('') + '</ul></div><div><h2>16U Statz, fall and winter</h2><p class="lead">21-13-3 from September to February. The best weekends:</p><div class="guide"><ul class="ml ros">' + Y.winter.map(function (w) { return '<li><span>' + w[0] + '<i>' + w[1] + '</i></span><b>' + w[2] + '</b></li>'; }).join('') + '</ul></div></div></div></section>' +
      '<section class="sec con"><div class="in"><h2>Back down the road</h2><p class="lead">Tap a season for the photo and the finishes.</p><div class="past">' + Y.past.map(function (s) { return '<details><summary><b>' + s.team + (s.rec ? ', ' + s.rec : '') + '</b><i>' + s.season + '</i></summary><div>' + pic(s.img, s.team + ', ' + s.season, s.img) + '<ul>' + s.wins.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div></details>'; }).join('') + '</div><p class="fine">These are highlights, not every result.</p></div></section>');
    function draw(id) { $('#trip').innerHTML = tripSign(id, tname(team(id)) + ', 2026'); }
    $$('input[name=tm]').forEach(function (i) { i.onchange = function () { draw(i.value); }; }); draw(cur);
  };

  P.sting = function () {
    var S = Y.sting;
    shell(head('Spring Sting 2027', 'Softball in May, baseball in June. Centennial Park, Johnson Creek.', rectSign(txt(65, 42, 28, 'EXIT') + txt(65, 92, 54, '267', 'font-weight="900"'), 130, 108, BLK)) +
      '<section class="sec"><div class="in two"><form class="form" id="sf"><h2 class="wide">Enter a team</h2><p class="wide lead">Tap every team you are bringing.</p>' + S.weekends.map(function (w) { return '<fieldset class="wide wk"><legend><b>' + w.date + '</b> ' + w.sport + '</legend><div class="tk">' + w.ages.map(function (a) { return '<label><input type="checkbox" value="' + w.id + '|' + a[0] + '|' + a[1] + '"><span><b>' + a[0] + '</b><i>' + money(a[1]) + '</i></span></label>'; }).join('') + '</div></fieldset>'; }).join('') +
      field('Team name', 't', 'text', { req: 1 }) + field('Home town', 'h', 'text', { req: 1 }) + field('Coach', 'c', 'text', { req: 1, ac: 'name' }) + field('Cell phone', 'p', 'tel', { req: 1, ac: 'tel' }) + field('Email', 'e', 'email', { req: 1, ac: 'email', w: 'wide' }) + '<p class="tot wide" aria-live="polite"></p><button class="btn wide">Hold our spot</button><p class="fine wide">Sample form. No payment is taken and nothing is sent.</p></form>' +
      '<div><div class="wsign"><h2>What to know</h2><ul><li>Three game guarantee</li><li>Centennial Park in Johnson Creek</li><li>Off <span class="nb">I-94</span> at exit 267, Highway 26</li><li>Baseball is C level: 10U, 11U and 12U</li></ul><p class="more"><a class="btn" target="_blank" rel="noopener" href="' + dir('Centennial Park, Johnson Creek, WI') + '">Directions</a></p></div>' + fig('photos/baseball-dugout', 'Our 11U baseball team, dugout full, 2026.', 'st') + fig('teams/12u-jaeger', 'Jaeger 12U, June 2026.', 'st') + '</div></div></section>');
    function tot() {
      var l = $$('.tk input:checked').map(function (i) { return i.value.split('|'); }), s = l.reduce(function (a, x) { return a + (+x[2]); }, 0);
      $('.tot').innerHTML = l.length ? '<span>' + l.map(function (x) { return x[1] + (x[0] === 'w3' ? ' baseball' : ' softball'); }).join(', ') + '</span><b>' + money(s) + '</b>' : '<span>No teams picked yet</span><b>$0</b>';
    }
    $$('.tk input').forEach(function (i) { i.onchange = tot; }); tot();
    $('#sf').addEventListener('submit', function (e) { // at least one team has to be picked
      if ($$('.tk input:checked').length) return;
      e.preventDefault(); e.stopImmediatePropagation();
      $('.tot').innerHTML = '<span>Tap at least one team above first</span>'; $('.wk').scrollIntoView({ block: 'center' });
    });
    sampleDone($('#sf'), 'See you at the Spring Sting.');
  };

  P.tryouts = function () {
    var t = team(qs('t')), AG = { Softball: ['8U', '10U', '12U', '14U', '16U', '18U'], Baseball: ['9U', '10U', '11U', '12U'] }, sp = t && t.sport === 'baseball' ? 'Baseball' : 'Softball', on = t ? t.age : qs('age'), pick = !!on;
    shell(head('Tryouts', 'Teams for 2026 to 2027 were picked in July and August. If you missed it, ask. We set up individual tryouts on request.', diamond('<path d="M91 150V74H78l22-30 22 30h-13v76z"/><path d="M60 128c0-22 14-30 30-36v18c-9 4-13 9-13 18v18H60z"/>')) +
      '<section class="sec"><div class="in two"><form class="form" id="tf"><h2 class="wide">Get on the list</h2><fieldset class="wide"><legend>Softball or baseball?</legend>' + chips('sp', ['Softball', 'Baseball'], 'radio', pick ? sp : '') + '</fieldset><fieldset class="wide" id="agef" hidden><legend>Trying out for. Pick more than one if you like.</legend><div id="ages"></div></fieldset><p class="err wide" role="alert" hidden></p>' +
      field('Player first and last name', 'n', 'text', { req: 1, w: 'wide' }) + field('Grade next fall', 'g', 'select', { w: 'half', req: 1, ph: 'Pick a grade', opts: ['K to 1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'] }) + field('Main position', 'p', 'text', { w: 'half' }) +
      field('Last team', 'l', 'text') + field('A coach you have in mind', 'co', 'select', { opts: ['No preference'] }) +
      field('Parent name', 'pn', 'text', { req: 1, ac: 'name' }) + field('Parent cell', 'pc', 'tel', { req: 1, ac: 'tel' }) + field('Email', 'e', 'email', { req: 1, ac: 'email', w: 'wide' }) + '<fieldset class="wide"><legend>I would like to</legend>' + chips('w', ['Set up an individual tryout', 'Come to an open house', 'Hear about next summer', 'Help coach'], 'checkbox', 'Hear about next summer') + '</fieldset><button class="btn wide">Put us on the list</button><p class="fine wide">Sample form. Nothing is sent.</p></form>' +
      '<div><div class="notes"><h2>How it works</h2><ul><li>Players try out with their own age group. If you want to be looked at for an older team, say so.</li><li>Sign up ahead and you can check in 10 to 15 minutes before your group starts.</li><li>Each session has a parent meeting about tryouts, the club and how teams are set up.</li><li>We do not have boundaries. It does not matter where you live.</li><li>We have payment plans. Just ask.</li></ul></div><div class="guide sm"><h3>How last summer ran</h3><ul>' + summer() + '</ul><p class="gn">These were the 2026 dates.</p></div>' + fig('photos/fists', '14U Krumpen, all in.', 'tr') + '</div></div></section>');
    function ages(v, keep) { // only the ages of the sport they picked, so nobody scrolls past ten chips
      $('#agef').hidden = !v; if (!v) return; var ball = v === 'Baseball';
      $('#ages').innerHTML = chips('a', AG[v], 'checkbox', keep ? on : '');
      $('#tf [name=co]').innerHTML = '<option>No preference</option>' + Y.teams.filter(function (x) { return (x.sport === 'baseball') === ball; }).map(function (x) { return '<option' + (keep && t && x.id === t.id ? ' selected' : '') + '>' + tname(x) + '</option>'; }).join('');
    }
    $$('#tf [name=sp]').forEach(function (i) { i.onchange = function () { ages(i.value); $('.err').hidden = true; }; }); ages(pick ? sp : '', 1);
    $('#tf').addEventListener('submit', function (e) {
      var sport = $('#tf [name=sp]:checked'); if (sport && $('#tf [name=a]:checked')) return;
      e.preventDefault(); e.stopImmediatePropagation(); var er = $('.err'); er.textContent = sport ? 'Tap at least one age.' : 'Tap softball or baseball first.'; er.hidden = false; $('#tf fieldset').scrollIntoView({ block: 'center' });
    });
    sampleDone($('#tf'), 'You are on the list.');
  };

  P.yard = function () {
    shell(head('The Yard', 'Turf in Helenville for the winter, Concord Field for the summer, and private lessons.', countyD()) +
      '<section class="sec"><div class="in two"><div>' + fig('photos/yard-cage', 'One of the two hitting tunnels at The Yard.', 'yd') + '</div><div><h2>The Yard</h2><p class="lead">New to us in the winter of 2022. Before that we practiced in a renovated barn. Now there is a lot more room.</p><div class="guide"><ul class="ml"><li><span>Turf</span><b>60 x 120 ft</b></li><li><span>Hitting tunnels</span><b>2</b></li><li><span>Address</span><b>N4885 CTH D, Helenville</b></li></ul></div><p class="more"><a class="btn" target="_blank" rel="noopener" href="' + dir('N4885 County Road D, Helenville, WI') + '">Directions</a></p></div></div></section>' +
      '<section class="sec yel"><div class="in two"><form class="form" id="yf"><h2 class="wide">Ask for a lesson or some space</h2><fieldset class="wide"><legend>What do you need?</legend>' + chips('k', ['Pitching lesson', 'Catching lesson', 'Hitting lesson', 'Hitting tunnel', 'Turf', 'Concord Field'], 'radio', 'Pitching lesson') + '</fieldset><fieldset class="wide lsn"><legend>Who is it for?</legend>' + chips('s', ['One player', 'Small group'], 'radio', 'One player') + '</fieldset><fieldset class="wide"><legend>Good days</legend>' + chips('d', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']) + '</fieldset>' + field('Your name', 'n', 'text', { req: 1, ac: 'name' }) + field('Cell phone', 'p', 'tel', { req: 1, ac: 'tel' }) + field('Email', 'e', 'email', { req: 1, ac: 'email', w: 'wide' }) + '<p class="ysum wide" aria-live="polite"></p><button class="btn wide">Send the request</button><p class="fine wide">Ask us about rates. Sample form, nothing is sent.</p></form><div><h2>Lessons</h2><p class="lead">Private and small group lessons in pitching, catching and hitting.</p><p class="lead">Cage space, field time and rentals go through Brian or Jenny Statz.</p>' + fig('photos/yard-turf', 'The turf at The Yard.', 'yd') + '</div></div></section>' +
      '<section class="sec"><div class="in two"><div>' + fig('photos/concord', 'Concord Field.', 'yd') + '</div><div><h2>Concord Field</h2><p class="lead">A quiet park that has been our home field since we started in 2015. It is easy to reach from <span class="nb">I-94</span>.</p><p class="more"><a class="btn" target="_blank" rel="noopener" href="' + dir('1170 Concord Center Dr, Concord, WI') + '">Directions to 1170 Concord Center Dr</a></p></div></div></section>');
    function s() {
      var k = $('input[name=k]:checked').value, les = /lesson/.test(k), d = $$('input[name=d]:checked').map(function (i) { return i.value; });
      $('.lsn').style.display = les ? '' : 'none'; $('.ysum').textContent = k + (les ? ', ' + $('input[name=s]:checked').value.toLowerCase() : '') + (k === 'Concord Field' || les ? '' : ' at The Yard') + (d.length ? ', ' + d.join(' ') : '');
    }
    $$('#yf input[type=radio],#yf input[type=checkbox]').forEach(function (i) { i.onchange = s; }); s(); sampleDone($('#yf'), 'Thanks for asking.');
  };

  P.about = function () {
    shell(head('About the club', 'We are a 501c3 nonprofit, formed in 2015 to help softball players in South Central Wisconsin get better.', rectSign(txt(45, 32, 19, 'SINCE') + txt(45, 78, 46, '20', 'font-weight="900"') + txt(45, 117, 46, '15', 'font-weight="900"'), 90, 130)) +
      '<section class="sec"><div class="in two"><div><h2>Great people first, great players second</h2><p class="lead">We want a winning team on the field without losing sight of the bigger picture.</p><p class="lead">In 2026 we added our first baseball team. We are now home to ' + C.athletes + ' athletes from 6 to 18 years old.</p>' + fig('photos/if-you-build-it', '14U Krumpen in pink, on the road.', 'ab') + '</div><div class="notes big"><ul>' +
      [['Play other sports', 'We want kids to. All around athletes make the best athletes. In the summer, we ask that softball or baseball comes first.'], ['Ask what it costs', 'We work to keep it affordable. We have payment plans, and we are flexible about them.'], ['Team first', 'Our coaches develop players as part of a team, not as individuals apart from it.'], ['Every kid we roster', 'We take the kids we have room for, then work to give them solid coaching, practice space and time.']].map(function (r) { return '<li><b>' + r[0] + '</b>' + r[1] + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec yel"><div class="in nar"><h2>The board</h2><div class="guide"><ul class="ml brd">' + Y.board.map(function (b) { return '<li><span>' + b[0] + (b[2] ? '<i>' + b[2] + '</i>' : '') + '</span><b>' + b[1] + '</b></li>'; }).join('') + '</ul></div></div></section>' + coachList('Coaches') + sponsors());
  };

  P.photos = function () {
    var tags = ['All', '8U', '12U', '14U', 'Baseball', 'Archive'];
    shell(head('Photos', 'Medals, dugouts and a heart made of softballs.', rectSign(txt(72, 42, 25, 'SCENIC') + txt(72, 74, 25, 'VIEW'), 144, 96, BLK)) + '<section class="sec"><div class="in"><div class="chips tabs">' + tags.map(function (t, i) { return '<label><input type="radio" name="pt" value="' + t + '"' + (i ? '' : ' checked') + '><span>' + t + '</span></label>'; }).join('') + '</div><div class="gal">' + Y.photos.map(function (p) { return '<figure data-t="' + p[2] + '">' + pic(p[0], p[1], 'gal') + '<figcaption>' + esc(p[1]) + '</figcaption></figure>'; }).join('') + '</div></div></section>');
    $$('input[name=pt]').forEach(function (i) { i.onchange = function () { $$('.gal figure').forEach(function (f) { f.style.display = i.value === 'All' || f.getAttribute('data-t') === i.value ? '' : 'none'; }); }; });
  };

  P.news = function () {
    shell(head('News', 'From the 2026 season.', diamond(txt(100, 98, 34, 'NEWS') + txt(100, 126, 27, 'AHEAD'))) + '<section class="sec"><div class="in nws">' + Y.news.map(function (n) { return '<article' + (n.img ? '' : ' class="noimg"') + '>' + (n.img ? pic(n.img, n.cap, 'nw') : '') + '<div><p class="mm">' + n.d + '</p><h2>' + esc(n.h) + '</h2><p>' + esc(n.b) + '</p>' + (n.to ? '<a class="tx" href="' + n.to + '">Team page</a>' : '') + '</div></article>'; }).join('') + '</div></section>');
  };

  P.contact = function () {
    shell(head('Contact', 'Email is the best way to reach us.', rectSign(txt(60, 48, 34, 'CALL') + txt(60, 84, 34, 'BOX'), 120, 102)) +
      '<section class="sec"><div class="in two"><div><div class="notes reach"><h2>Reach the Jackets</h2><p class="bigl"><a href="mailto:' + C.email + '">JCYellowJackets2015<wbr>@gmail.com</a></p><p>Brian Statz, President<br><a href="tel:+19209888401">' + C.phone + '</a></p><p><a href="' + C.facebook + '" target="_blank" rel="noopener">Yellow Jackets on Facebook</a></p></div><div class="guide"><h3>Who to ask</h3><ul class="ml brd"><li><span>Tryouts and spirit wear</span><b>Jason Stamper</b></li><li><span>Sponsorships and scholarships</span><b>Mitch Fowler</b></li><li><span>Cage space and field time</span><b>Brian or Jenny Statz</b></li><li><span>Treasurer</span><b>Angie Lemke</b></li></ul></div></div>' +
      '<form class="form" id="cf"><h2 class="wide">Send a note</h2>' + field('Your name', 'n', 'text', { req: 1, ac: 'name' }) + field('Email', 'e', 'email', { req: 1, ac: 'email' }) + field('About', 'a', 'select', { w: 'wide', opts: ['Joining a team', 'Spring Sting', 'Lessons or The Yard', 'Sponsoring a team', 'Something else'] }) + field('Message', 'm', 'area', { w: 'wide' }) + '<button class="btn wide">Send</button><p class="fine wide">Sample form. Nothing is sent.</p></form></div></section>');
    sampleDone($('#cf'), 'Thanks for the note.');
  };

  (P[page] || P.index)(); wireLb();
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
