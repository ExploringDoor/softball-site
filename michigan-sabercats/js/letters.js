/* Sabercats letters: sets any name the way the club sets SABERCATS on its jerseys.
   Big first letter, tight small caps, and two fangs growing out of the legs of two letters. */
(function () {
  var G = window.SCL, W = window.SCW, BOLD = 60, LINE = 74, BIG = 1.36, DROP = 62, GAP = -16;
  var B0 = -1000, BS = 60, NB = 22;
  // which legs may carry a fang: 0 first leg, 1 last leg. p = how much we like it there
  // left out on purpose, because a fang turns them into another letter: B, D (P), I (J), O, Q, U
  var LEFT = { A: [0, 3], R: [0, 2], K: [0, 2], H: [0, 2], N: [0, 2], M: [0, 2], F: [0, 2], P: [0, 2], T: [0, 2], Y: [0, 1.6], X: [0, 1.4], L: [0, 1], C: [9, .2], G: [9, .2], E: [9, 0], S: [9, 0], V: [9, .5], J: [9, .2], W: [9, 0], Z: [9, .1] };
  var RIGHT = { R: [1, 3], A: [1, 2.4], K: [1, 2.4], H: [1, 2.2], N: [1, 2], M: [1, 2.2], X: [1, 1.6], F: [0, 1.6], P: [0, 1.8], T: [0, 1.9], Y: [0, 1.9], L: [0, .7], C: [9, .1], G: [9, .1], E: [9, 0], S: [9, 0], V: [9, .5], W: [9, 0], Z: [9, .1] };
  var FANG = [[-95, -70], [-110, 40, -150, 130, -145, 250], [-138, 420, -20, 575, 190, 662], [96, 540, 48, 400, 50, 265], [52, 150, 80, 60, 95, -70]];

  function clean(s) {
    return (s || '').replace(/[\u2018\u2019\u201b\u02bc\u0060\u00b4]/g, "'").replace(/[\u2010-\u2015\u2212]/g, '-').replace(/[\u0141\u0142]/g, 'L').replace(/[\u00d8\u00f8]/g, 'O').replace(/[\u0110\u0111]/g, 'D').replace(/[\u00c6\u00e6]/g, 'AE').toUpperCase().normalize('NFD').replace(/[^A-Z0-9&'\-.\/ ]/g, '').replace(/ +/g, ' ');
  }
  function n(v) { return Math.round(v * 10) / 10; }
  function ext(c, side, y, s, dy) { // ink edge of glyph c at page height y when drawn at scale s, dropped by dy
    var a = G[c][side], b = ((y - dy) / s - B0) / BS, i = Math.floor(b), v = null, k;
    for (k = i; k <= i + 1; k++) if (k >= 0 && k < NB && a[k] != null) v = v == null ? a[k] : side === 'L' ? Math.min(v, a[k]) : Math.max(v, a[k]);
    return v == null ? null : v * s;
  }
  function move(d, x, y, s) { // place an absolute outline
    var out = '', cmd = '', idx = 0;
    d.replace(/([A-Za-z])|(-?\d+(?:\.\d+)?)/g, function (m, c, v) {
      if (c) { cmd = c; idx = 0; out += c; return; }
      v = +v; var isY = cmd === 'V' || (cmd !== 'H' && idx % 2 === 1);
      out += (idx ? ' ' : '') + n(isY ? v * s + y : v * s + x); idx++;
    });
    return out;
  }
  function fang(x, y, dir, s, len) {
    return FANG.map(function (p, i) {
      return (i ? 'C' : 'M') + p.map(function (v, k) { return n(k % 2 ? (v > 0 ? v * len : v) * s + y : v * dir * s + x); }).join(' ');
    }).join('') + 'Z';
  }
  function set(word, o) {
    o = o || {}; word = clean(word).trim() || 'SABERCATS';
    var x = 0, prev = null, L = [], i, c, big = o.flat ? 1 : BIG, first = true;
    for (i = 0; i < word.length; i++) {
      c = word[i];
      if (c === ' ') { x += 170; prev = null; first = true; continue; }
      var s = first ? big : 1, dy = first && !o.flat ? DROP : 0, px = x, y;
      if (prev) {
        var need = -1e9;
        for (y = -960; y <= 240; y += 60) {
          var r = ext(prev.c, 'R', y, prev.s, prev.dy), l = ext(c, 'L', y, s, dy);
          if (r != null && l != null) need = Math.max(need, prev.x + r - l);
        }
        var loose = /['-]/.test(c + prev.c); px = Math.max(need + (loose ? 60 : GAP), loose ? -1e9 : prev.x + G[prev.c].a * prev.s * .62);
      } else { var lo = 1e9; for (y = 0; y < NB; y++) if (G[c].L[y] != null) lo = Math.min(lo, G[c].L[y] * s); px = x - lo; }
      var g = { c: c, x: px, s: s, dy: dy, a: G[c].a * s }; L.push(g); x = px + g.a; prev = g; first = false;
    }
    var end = 0, top = 0; L.forEach(function (g) { for (var k = 0; k < NB; k++) if (G[g.c].R[k] != null) { end = Math.max(end, g.x + G[g.c].R[k] * g.s); top = Math.min(top, (B0 + k * BS) * g.s + g.dy); } });
    // choose where the fangs grow
    var fangs = [], len = o.len || 1;
    if (!o.nofang) {
      var pick = function (tab, goal, min) {
        var best = null, bs = -1;
        L.forEach(function (g, i) {
          var t = tab[g.c]; if (!t) return; var legs = G[g.c].g, round = t[0] === 9; if (!legs.length && !round) return;
          var lx = g.x + (round ? G[g.c].a * .5 : legs[t[0] ? legs.length - 1 : 0][0]) * g.s; if (lx <= min) return;
          var sc = t[1] + 2.2 - Math.abs(lx / end - goal) * 5; if (sc > bs) { bs = sc; best = { x: lx, y: g.dy - (round ? 6 : 0), s: g.s > 1 ? 1.12 : 1, i: i }; }
        }); return best;
      };
      var a = pick(LEFT, .2, -1), b = a && pick(RIGHT, .62, Math.max(a.x + 760, end * .4));
      if (a && !b) b = pick(RIGHT, .7, a.x + 520);
      if (a) fangs.push([a, 1]); if (b) fangs.push([b, -1]);
    }
    var d = L.map(function (g) { return move(G[g.c].d, g.x, g.dy, g.s); }).join('');
    var f = fangs.map(function (q) { return fang(q[0].x, q[0].y, q[1], q[0].s, len); }).join('');
    var bot = o.nofang ? 150 : Math.max.apply(0, [150].concat(fangs.map(function (q) { return 662 * len * q[0].s + q[0].y + 62; }))), P = 40, lx = Math.min.apply(0, [0].concat(fangs.map(function (q) { return q[0].x - 150 * q[0].s; })));
    return { d: d, f: f, x0: lx - P, y0: top - P + 30, w: end - lx + P * 2, h: bot - top + P - 30, end: end, top: top, fangs: fangs.map(function (q) { return q[0].x; }) };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inner(t, fill, line) {
    return '<g fill="' + line + '" stroke="' + line + '" stroke-linejoin="round"><path stroke-width="' + (BOLD + LINE) + '" d="' + t.d + '"/>' + (t.f ? '<path stroke-width="' + LINE + '" d="' + t.f + '"/>' : '') + '</g>' +
      '<g fill="' + fill + '"><path stroke="' + fill + '" stroke-width="' + BOLD + '" stroke-miterlimit="3" d="' + t.d + '"/>' + (t.f ? '<path d="' + t.f + '"/>' : '') + '</g>';
  }
  // public: an <svg> with the word in club letters. Colors come from CSS (--lf fill, --lo outline)
  function svg(word, o) {
    o = o || {}; var t = set(word, o), sub = '', h = t.h;
    if (o.sub) { // second line tucked under the right side, the way the club nests SOFTBALL under SABERCATS
      var u = set(o.sub, { nofang: true }), k = o.subScale || .5, last = t.fangs.length > 1 ? t.fangs[1] + 150 : t.end * .4;
      var room = t.end - last; if (u.end * k > room && !o.subLoose) k = Math.max(.3, room / u.end);
      var sx = Math.max(last, t.end - u.end * k), sy = 170 - u.top * k; sub = '<g transform="translate(' + n(sx) + ' ' + n(sy) + ') scale(' + n(k * 100) / 100 + ')">' + inner(u, 'var(--ls,var(--lf))', 'var(--lo)') + '</g>'; h = Math.max(h, sy - t.y0 + 130 * k); t.w = Math.max(t.w, sx + u.end * k + 80);
    }
    return '<svg class="sl ' + (o.cls || '') + '" viewBox="' + [n(t.x0), n(t.y0), n(t.w), n(h)].join(' ') + '" style="--r:' + n(t.w / h * 100) / 100 + '" ' + (o.hide ? 'aria-hidden="true"' : 'role="img" aria-label="' + esc(o.label || word) + '"') + ' preserveAspectRatio="' + (o.par || 'xMidYMid') + ' meet">' + inner(t, 'var(--lf)', 'var(--lo)') + sub + '</svg>';
  }
  // the club's own wordmark, traced from its logo
  function logo(cls, label) {
    return '<svg class="wm ' + (cls || '') + '" viewBox="0 24 1056 342" role="img" aria-label="' + (label || 'Michigan Sabercats') + '"><path fill="var(--lo)" d="' + W.o + '"/><path fill="var(--lf)" fill-rule="evenodd" d="' + W.f + '"/></svg>';
  }
  // block numbers like the ones sewn on the jerseys, and a block U to go with them
  var NUM = { 0: 'M19 12H45L53 20V80L45 88H19L11 80V20Z', 1: 'M18 25L32 13V88M20 88H45', 2: 'M11 27V20L19 12H45L53 20V40L13 76V88H49', 3: 'M11 24V20L19 12H45L53 20V41L45 49H30M45 49L53 57V80L45 88H19L11 80V76', 4: 'M43 84V12L11 60V67H50', 5: 'M48 12H13V46H43L53 55V79L44 88H19L11 80V77', 6: 'M52 23V20L44 12H20L11 21V79L20 88H44L53 79V56L44 47H20', 7: 'M15 12H53V22L32 82', 8: 'M20 12H44L52 20V41L44 49H20L12 41V20ZM20 49L11 58V79L20 88H44L53 79V58L44 49Z', 9: 'M12 77V80L20 88H44L53 79V21L44 12H20L11 21V44L20 53H44', U: 'M11 13V80L19 88H45L53 80V13' };
  function blocks(v) { return v.split('').map(function (c, i) { return '<path transform="translate(' + i * 74 + ' 0)" d="' + NUM[c] + '"/>'; }).join(''); }
  function num(v, x, y, h, fill, line, mid) { // top at y; x is the right edge, or the middle
    v = String(v).replace(/\D/g, '').slice(0, 2); if (!v) return ''; var k = h / 100, w = 74 * v.length - 10, out = blocks(v);
    return '<g transform="translate(' + n(x - w * k * (mid ? .5 : 1)) + ' ' + y + ') scale(' + Math.round(k * 1000) / 1000 + ')" fill="none" stroke-linejoin="miter" stroke-miterlimit="1.6" stroke-linecap="square"><g stroke="' + line + '" stroke-width="29">' + out + '</g><g stroke="' + fill + '" stroke-width="18">' + out + '</g></g>';
  }
  // a team's age, like 18U, in the same block numbers
  function age(v) {
    v = String(v).toUpperCase().replace(/[^0-9U]/g, ''); var out = blocks(v);
    return '<svg class="ag" viewBox="-4 -3 ' + (74 * v.length - 2) + ' 106" role="img" aria-label="' + v + '" fill="none" stroke-linejoin="miter" stroke-miterlimit="1.6" stroke-linecap="square"><g stroke="var(--ao,transparent)" stroke-width="29">' + out + '</g><g stroke="currentColor" stroke-width="18">' + out + '</g></svg>';
  }
  var BLUE = '#1030e0', INK = '#0b0b10';
  var KIT = {
    white: { body: '#ffffff', sleeve: BLUE, cuff: INK, band: 1, trim: BLUE, lf: BLUE, lo: INK, line: '#3a4050', bg: '#2b2f3a', wf: '#ffffff', wo: BLUE, name: 'White' },
    black: { body: '#17171d', sleeve: '#17171d', cuff: '#17171d', band: 1, trim: '#ffffff', lf: '#ffffff', lo: BLUE, line: '#ffffff', dark: 1, placket: 1, bg: BLUE, wf: '#ffffff', wo: INK, name: 'Black' },
    blue: { body: '#1540dc', sleeve: '#1540dc', cuff: INK, trim: INK, lf: INK, lo: '#ffffff', line: '#000033', bg: '#d9deea', wf: BLUE, wo: INK, name: 'Blue' },
    stripe: { body: '#17171d', sleeve: '#17171d', cuff: '#17171d', trim: '#ffffff', lf: '#ffffff', lo: BLUE, line: '#ffffff', dark: 1, pin: '#c9ced6', bg: BLUE, wf: '#ffffff', wo: INK, name: 'Pinstripe' }
  };
  var SIDES = 'M230 42L142 72C94 90 68 114 54 156L12 262C42 285 74 298 110 302L118 268C122 360 120 470 114 556C232 572 368 572 486 556C480 470 478 360 482 268L490 302C526 298 558 285 588 262L546 156C532 114 506 90 458 72L370 42';
  var ARM = 'M146 71C170 132 152 214 118 268', ARM2 = 'M454 71C430 132 448 214 482 268';
  function jersey(name, number, kind, cat, side) {
    var k = KIT[kind] || KIT.white, id = 'j' + Math.random().toString(36).slice(2, 7), back = side !== 'front', i, pin = '', has = String(number == null ? '' : number).replace(/\D/g, '').slice(0, 2), art;
    var neck = back ? 'C344 58 256 58 230 42' : 'L300 126L230 42', BODY = SIDES + neck + 'Z', sh = k.dark ? '#ffffff' : '#0b0b30';
    if (k.pin) for (i = 24; i < 600; i += 19) pin += 'M' + i + ' 30V575';
    if (back) { // her name across the shoulders and a big number under it
      var t = set(name || 'Sabercats'), maxW = has ? 306 : 322, maxH = has ? 104 : 168, sc = Math.min(maxW / t.w, maxH / t.h), top = has ? 88 + (maxH - t.h * sc) / 2 : 232 - t.h * sc / 2;
      art = '<g transform="translate(' + n(300 - t.w * sc / 2 - t.x0 * sc) + ' ' + n(top - t.y0 * sc) + ') scale(' + Math.round(sc * 10000) / 10000 + ')">' + inner(t, k.lf, k.lo) + '</g>' + num(has, 300, 222, 196, k.lf, k.lo, 1);
    } else art = '<g transform="translate(147 176) scale(.29)"><path fill="' + k.lo + '" d="' + W.o + '"/><path fill="' + k.lf + '" fill-rule="evenodd" d="' + W.f + '"/></g>' + num(has, 440, 290, 74, k.lf, k.lo);
    var word = back ? clean(name).trim() || 'SABERCATS' : 'SABERCATS';
    return '<svg class="jersey" xmlns="http://www.w3.org/2000/svg" viewBox="0 26 600 546" role="img" aria-label="' + (back ? 'Back' : 'Front') + ' of a ' + k.name.toLowerCase() + ' Sabercats jersey that reads ' + esc(word) + (has ? ', number ' + has : '') + '"><defs><clipPath id="' + id + '"><path d="' + BODY + '"/></clipPath>' +
      '<linearGradient id="' + id + 'g" gradientUnits="userSpaceOnUse" x1="114" y1="0" x2="486" y2="0">' + (k.dark ? [[0, 0], [.2, .13], [.42, .02], [.6, .02], [.8, .13], [1, 0]] : [[0, .2], [.13, .05], [.3, 0], [.7, 0], [.87, .05], [1, .2]]).map(function (q) { return '<stop offset="' + q[0] + '" stop-color="' + sh + '" stop-opacity="' + q[1] + '"/>'; }).join('') + '</linearGradient>' +
      '<linearGradient id="' + id + 's" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="300"><stop offset="0" stop-color="' + (k.dark ? '#fff' : '#fff') + '" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>' +
      (back ? '' : '<path d="M230 42C256 60 344 60 370 42L300 126Z" fill="' + (k.dark ? '#33333d' : k === KIT.white ? '#cfd4df' : '#0f2fa6') + '"/><path d="M230 42C256 60 344 60 370 42" fill="none" stroke="' + k.trim + '" stroke-width="9"/><path d="M285 62H315V78H285Z" fill="' + (k.dark ? BLUE : '#fff') + '"/>') +
      '<g clip-path="url(#' + id + ')"><path d="' + BODY + '" fill="' + k.body + '"/>' +
      '<g fill="' + k.sleeve + '"><path d="' + ARM + 'L110 310L0 310V40Z"/><path d="' + ARM2 + 'L490 310L600 310V40Z"/></g>' +
      (pin ? '<path d="' + pin + '" stroke="' + k.pin + '" stroke-width="1.7" opacity=".8"/>' : '') +
      '<path d="M240 30L146 71C170 132 152 214 118 268L110 575H490L482 268C448 214 430 132 454 71L360 30Z" fill="url(#' + id + 'g)"/><g fill="url(#' + id + 's)"><path d="' + ARM + 'L110 310L0 310V40Z"/><path d="' + ARM2 + 'L490 310L600 310V40Z"/></g>' +
      '<g fill="' + sh + '" fill-opacity="' + (k.dark ? '.05' : '.05') + '"><path d="M118 268C176 300 214 380 206 500C184 410 156 340 118 306Z"/><path d="M482 268C424 300 386 380 394 500C416 410 444 340 482 306Z"/></g>' +
      '<path d="M12 262C42 285 74 298 110 302M588 262C558 285 526 298 490 302" fill="none" stroke="' + k.cuff + '" stroke-width="42"/>' +
      (k.band ? '<path d="M22 237C50 259 80 271 115 275M578 237C550 259 520 271 485 275" fill="none" stroke="#fff" stroke-width="5"/>' : '') +
      '<path d="' + ARM + ARM2 + '" fill="none" stroke="' + k.line + '" stroke-opacity=".34" stroke-width="2"/>' +
      '<path d="M114 543C232 559 368 559 486 543" fill="none" stroke="' + k.line + '" stroke-opacity=".4" stroke-width="1.6" stroke-dasharray="5 3.5"/>' +
      '<path d="' + (back ? 'M230 42C256 58 344 58 370 42' : 'M230 42L300 126L370 42') + '" fill="none" stroke="' + k.trim + '" stroke-width="' + (back ? 24 : 22) + '" stroke-linejoin="miter"/></g>' +
      (k.placket && !back ? '<path d="M283 124V172H317V124" fill="none" stroke="#fff" stroke-width="4"/><circle cx="300" cy="140" r="3.6" fill="#fff"/><circle cx="300" cy="159" r="3.6" fill="#fff"/>' : '') +
      (cat ? '<image href="' + cat + '" x="' + (back ? 50 : 502) + '" y="146" width="48" height="51"/>' : '') + art + '</svg>';
  }
  window.SL = { jersey: jersey, num: num, age: age, KIT: KIT, svg: svg, set: set, inner: inner, logo: logo, clean: clean, esc: esc };
})();
