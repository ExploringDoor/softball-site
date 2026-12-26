/* The Duster: one ribbon wound around a leaning cone, worked out point by point.
   Used by the first screen, the picture for text messages and the page headers.
   s   = how many turns up from the tip (0 is the tip, turns is the top)
   phi = where on the ring, 0 is the middle of the front, plus is to the right
   The ribbon comes down to the right, the way a real one turns in West Virginia.
   rim, floor = draw only the turns between these two, for the Teams page where the Duster opens.
   profile = a function for the width, from 0 at the tip to 1 at the top, instead of flare and pow. */
(function () {
  var TAU = Math.PI * 2, NS = 'http://www.w3.org/2000/svg';
  // across the ribbon, from its lower edge to its upper edge, in parts of one turn
  var STRIPES = [
    { a: 0, b: .10, front: '#101242', shade: '#0A0B2E' },
    { a: .10, b: .17, front: '#FFFFFF', shade: '#B9CDDB' },
    { a: .17, b: .74, front: '#1CB239', shade: '#13823B' },
    { a: .74, b: .80, front: '#FFFFFF', shade: '#B9CDDB' }
  ];
  var INSIDE = '#101242', INSIDE2 = '#0C5A33';

  function model(o) {
    var H = o.tip.y - o.top.y, q = o.q || 1.17, den = Math.pow(q, o.turns) - 1;
    function t(s) { return (Math.pow(q, s) - 1) / den; }
    function r(k) { if (o.profile) return o.profile(Math.max(0, Math.min(1, k))); return k <= 0 ? o.r0 : o.r0 + (o.R - o.r0) * (o.flare * k + (1 - o.flare) * Math.pow(k, o.pow || 2.4)); }
    // bend bows the whole thing to one side, sway gives it the slow S a real one has
    function cx(k) { var c = Math.PI * Math.max(0, Math.min(1, k)); return o.tip.x + (o.top.x - o.tip.x) * k + (o.bend || 0) * Math.sin(c) + (o.sway || 0) * Math.sin(2 * c); }
    function cy(k) { return o.tip.y - H * k; }
    function P(s, phi, f) { var k = t(s), R = r(k) * (f || 1); return [cx(k) + R * Math.sin(phi), cy(k) + R * o.e * Math.cos(phi)]; }
    // facing us or not: sign of the drawn area of a small patch
    function face(s, phi) {
      var k = t(s), d = 1e-3, R = r(k), dr = (r(k + d) - r(k - d)) / (2 * d), dx = (cx(k + d) - cx(k - d)) / (2 * d);
      return H * Math.cos(phi) - o.e * (dr + dx * Math.sin(phi));
    }
    return { t: t, r: r, P: P, face: face, cx: cx, cy: cy, H: H };
  }

  var made = 0;
  function create(svg, o) {
    var m = model(o), g = document.createElementNS(NS, 'g'), RIM = o.rim || o.turns, FLOOR = o.floor || 0, n = Math.ceil(RIM) + 1, kr = m.t(RIM), RR = m.r(kr);
    svg.appendChild(g);
    function mk(parent, tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; }
    var back = mk(g, 'g', {}), front = mk(g, 'g', {}), words = mk(g, 'g', { 'class': 'duster-names', fill: '#fff', 'text-anchor': 'middle' });
    // the open mouth
    mk(back, 'ellipse', { cx: m.cx(kr), cy: m.cy(kr), rx: RR, ry: RR * o.e, fill: INSIDE });
    var B = [], F = [], collar = [], i;
    for (i = 0; i <= n; i++) B.push([mk(back, 'path', { fill: INSIDE }), mk(back, 'path', { fill: INSIDE2 })]);
    // the open side between the end of the ribbon and the rim, so the outline runs clean up to the rim
    collar.push(mk(back, 'path', { fill: INSIDE, stroke: INSIDE, 'stroke-width': (o.R * .004).toFixed(2) }), mk(back, 'path', { fill: INSIDE, stroke: INSIDE, 'stroke-width': (o.R * .004).toFixed(2) }));
    for (i = 0; i <= n; i++) F.push(STRIPES.map(function (st) { return [mk(front, 'path', { fill: st.front }), mk(front, 'path', { fill: st.shade })]; }));

    // the top word is cut by its own ribbon while it comes in over the rim
    var clipId = 'duster-clip-' + (++made), clip = mk(mk(g, 'clipPath', { id: clipId }), 'path', {});

    // where the edge at height offset v of turn k crosses from front to back
    function cross(k, v, side) {
      var lo = side > 0 ? 0 : -Math.PI, hi = side > 0 ? Math.PI : 0, i, mid, f;
      for (i = 0; i < 18; i++) {
        mid = (lo + hi) / 2; f = m.face(k + v - mid / TAU, mid) > 0;
        if (side > 0) { if (f) lo = mid; else hi = mid; } else { if (f) hi = mid; else lo = mid; }
      }
      return (lo + hi) / 2;
    }
    // how far the inside draws in: a little tighter than the front, so sky bites into the sides between the turns
    var TIGHT = .13;
    function put(out, s, phi, tight) {
      var p = m.P(s, phi, tight ? 1 - tight * Math.max(0, Math.min(1, (RIM - s) / .9)) : 1);
      out.push(p[0].toFixed(1) + ' ' + p[1].toFixed(1));
    }
    // a slice of ribbon between two heights (a below b), cut off cleanly at the rim and at the tip
    // how high a turn may reach. A turn that is only starting to come in at the rim stays behind it,
    // so the ribbon has one clean end and no loose sliver on the right
    function lid(k) { var x = RIM - k; return RIM - .27 * Math.max(0, 1 - Math.max(0, x) / .4); }
    function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function strip(k, a, b, la, lb, ra, rb, inner, point) {
      var top = inner ? RIM : lid(k);
      function rim(v) { return (k + v - top) * TAU; }
      function tip(v) { return (k + v) * TAU; }
      var N = o.steps || 36, out = [], i,
        a0 = Math.max(la, rim(a)), a1 = Math.min(ra, tip(a)), b0 = Math.max(lb, rim(b)), b1 = Math.min(rb, tip(b));
      if (a1 <= a0) return '';
      var ti = inner ? TIGHT : 0;
      // the navy edge of the front ribbon runs out to a point at both ends (point = how far it rises there)
      for (i = 0; i <= N; i++) {
        var f = a0 + (a1 - a0) * i / N, up = point ? point * Math.max(ease((f - .45) / (ra - .45)), ease((-.75 - f) / (-.75 - la))) : 0;
        put(out, k + a + up - f / TAU, f, ti);
      }
      // the inside leaves from that same point and draws in below it, on both sides
      if (inner && b1 === rb && b1 > b0 && a1 === ra) for (i = 9; i >= 1; i--) put(out, k + b - .3 * i / 9 - rb / TAU, rb, ti * ease(i / 9));
      if (b1 > b0) for (i = N; i >= 0; i--) { var g = b0 + (b1 - b0) * i / N; put(out, k + b - g / TAU, g, inner ? ti * Math.min(ease((g - lb) / .5), ease((rb - g) / .5)) : 0); }
      else b0 = rb;
      if (rim(b) > lb && b0 > a0) for (i = 7; i > 0; i--) put(out, top, a0 + (b0 - a0) * i / 8, ti);
      else if (inner) for (i = 1; i <= 9; i++) put(out, k + b - .3 * i / 9 - lb / TAU, lb, ti * ease(i / 9));
      return 'M' + out.join('L') + 'Z';
    }
    function draw(shift) {
      for (var i = 0; i <= n; i++) {
        var k = i + shift;
        if (i < FLOOR) continue;
        // inside of the ribbon: from the right edge round the back to the left edge of the turn below
        var r0 = cross(k, 0, 1), r1 = cross(k, 1.14, 1), l0 = cross(k - 1, 0, -1) + TAU, l1 = cross(k - 1, 1.14, -1) + TAU;
        B[i][0].setAttribute('d', strip(k, 0, 1.14, r0, r1, l0, l1, true));
        var c1 = .2, c2 = .6;
        B[i][1].setAttribute('d', strip(k, c1, c2, r0 + (r1 - r0) * c1, r0 + (r1 - r0) * c2, l0 + (l1 - l0) * c1, l0 + (l1 - l0) * c2, true));
        STRIPES.forEach(function (st, j) {
          var la = cross(k, st.a, -1), lb = cross(k, st.b, -1), ra = cross(k, st.a, 1), rb = cross(k, st.b, 1);
          F[i][j][0].setAttribute('d', strip(k, st.a, st.b, la, lb, ra, rb, false, j ? 0 : st.b));
          F[i][j][1].setAttribute('d', j ? strip(k, st.a, st.b, .86, .86, ra, rb) : '');   // navy is dark enough already
        });
      }
      var last = Math.ceil(RIM) - 1;
      collar.forEach(function (c, i) {
        var k = last - i + shift, pts = [], j, sv, end, sil, ph, from;
        // where the outline runs at height s, on the right
        function side(s) { var lo = 0, hi = Math.PI, q, mid; for (q = 0; q < 18; q++) { mid = (lo + hi) / 2; if (m.face(s, mid) > 0) lo = mid; else hi = mid; } return lo; }
        sil = cross(k, .795, 1); end = k + .795 - sil / TAU; from = Math.max(-1.45, (k + .78 - RIM) * TAU);
        if (end >= RIM || (i && shift < .3)) { c.setAttribute('d', ''); return; }
        for (j = 0, ph = side(RIM); j <= 24; j++) pts.push(m.P(RIM, from + (ph - from) * j / 24));           // along the front of the rim
        for (j = 1; j <= 8; j++) { sv = RIM + (end - RIM) * j / 8; pts.push(m.P(sv, side(sv))); }        // down the outline
        for (j = 0; j <= 24; j++) { ph = sil + (from - sil) * j / 24; pts.push(m.P(k + .78 - ph / TAU, ph)); }     // back along the ribbon
        c.setAttribute('d', 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z');
      });
      if (rows[last]) {
        if (shift > 0) { clip.setAttribute('d', F[last][2][0].getAttribute('d')); rows[last].setAttribute('clip-path', 'url(#' + clipId + ')'); }
        else rows[last].removeAttribute('clip-path');
      }
      placeWords(shift);
    }

    // town names, letter by letter, each letter lying on the ribbon
    var letters = [], totals = [], ctx = document.createElement('canvas').getContext('2d'), rows = [];
    function setNames(list) { // list[i] sits on turn i
      letters = []; rows = []; totals = []; while (words.firstChild) words.removeChild(words.firstChild);
      ctx.font = '900 100px Piazzolla, serif';
      var vMid = .455;
      list.forEach(function (name, i) {
        if (!name) return;
        var s = i + vMid; if (s > RIM + .5 || i < FLOOR) return;
        var row = rows[i] = mk(words, 'g', {}), up = name.toUpperCase(), w = [], total = 0, j;
        for (j = 0; j < up.length; j++) { var a = ctx.measureText(up[j]).width / 100 + .065; w.push(a); total += a; }
        totals[i] = total;
        var run = -total / 2;
        for (j = 0; j < up.length; j++) {
          if (up[j] !== ' ') { var e = mk(row, 'text', { 'font-size': 10 }); e.textContent = up[j]; letters.push({ el: e, turn: i, at: run + w[j] / 2 }); }
          run += w[j];
        }
      });
    }
    function placeWords(shift) {
      var h = .57;
      // one lean for the whole word, taken where its middle letter lies
      function up(s, phi) {
        var d = 1e-3, p = m.P(s, phi), q = m.P(s + d, phi), hh = m.cy(m.t(s)) - m.cy(m.t(s + d));
        return [-(q[0] - p[0]) / hh, -(q[1] - p[1]) / hh];
      }
      // every word: as big as its turn allows, with the same green to its left and to its right
      // (the dark strip counts as the end of the green). Widest turn first: once a town is too
      // small to read, every turn below it stays plain
      var fit = {}, plain = false, i, V = .455;
      for (i = rows.length - 1; i >= 0; i--) if (rows[i]) fit[i] = plain ? null : measure(i);
      function measure(turn) {
        var k0 = turn + shift, s0 = k0 + V, total = totals[turn];
        if (s0 < 0 || s0 > RIM) return null;
        var R = m.r(m.t(s0)), band = m.cy(m.t(s0 - h / 2)) - m.cy(m.t(s0 + h / 2)), fs = Math.min(band * .86, 1.75 * R / total);
        if (fs < (o.minType || 7)) { plain = true; return null; }
        function X(phi) { return m.P(s0 - phi / TAU, phi)[0]; }
        var half = (total - .065) * fs / R / 2, L = X(cross(k0, V, -1)), D = X(Math.min(.86, cross(k0, V, 1))), lo = -.8, hi = .5, q, mid;
        if (o.view) { L = Math.max(L, o.view[0]); D = Math.min(D, o.view[1]); lo = -1.2; hi = 1.2; }   // a turn wider than the screen: stay on the screen
        function center() { for (q = 0; q < 18; q++) { mid = (lo + hi) / 2; if (X(mid - half) - L < D - X(mid + half)) lo = mid; else hi = mid; } }
        center();
        for (var z = 0; o.view && z < 4 && X(lo + half) - X(lo - half) > D - L; z++) { q = (D - L) / (X(lo + half) - X(lo - half)) * .98; fs *= q; half *= q; lo = -1.2; hi = 1.2; center(); }
        return { s0: s0, R: R, fs: fs, at: lo, lean: up(s0 - lo / TAU, lo) };
      }
      letters.forEach(function (L) {
        var f = fit[L.turn];
        if (!f) { L.el.setAttribute('visibility', 'hidden'); return; }
        var R = f.R, fs = f.fs, phi = L.at * fs / R + f.at, d = 1e-3, s = f.s0 - phi / TAU;
        // follow the letter around the ring if the ribbon has moved it
        var p = m.P(s, phi), px = m.P(s - d / TAU, phi + d);
        var ax = (px[0] - p[0]) / (d * R), ay = (px[1] - p[1]) / (d * R);
        var own = up(s, phi), mid = f.lean;
        var bx = mid[0] * .8 + own[0] * .2, by = mid[1] * .8 + own[1] * .2;
        if (m.face(s, phi) <= 0) { L.el.setAttribute('visibility', 'hidden'); return; }
        L.el.setAttribute('visibility', 'visible'); L.el.setAttribute('font-size', fs.toFixed(2)); L.el.setAttribute('y', (fs * .325).toFixed(2));
        L.el.setAttribute('transform', 'matrix(' + [ax, ay, bx, by, p[0], p[1]].map(function (z) { return z.toFixed(3); }).join(' ') + ')');
      });
    }
    // the plain outline, for touch: up the left side, over the back of the rim, down the right side
    function hull() {
      var L = [], top = [], R = [], i, k, a;
      for (i = 0; i <= 20; i++) { k = kr * i / 20; L.push([m.cx(k) - m.r(k) - 10, m.cy(k)]); R.unshift([m.cx(k) + m.r(k) + 10, m.cy(k)]); }
      for (i = 1; i < 24; i++) { a = Math.PI * (1 - i / 24); top.push([m.cx(kr) + (RR + 10) * Math.cos(a), m.cy(kr) - (RR * o.e + 6) * Math.sin(a)]); }
      return 'M' + L.concat(top, R).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z';
    }
    // the outline of the front of one turn, from its navy edge to its upper white edge (or any part of it)
    function outline(i, a, b) {
      a = a || 0; b = b || .8;
      return strip(i, a, b, cross(i, a, -1), cross(i, b, -1), cross(i, a, 1), cross(i, b, 1), false, 0);
    }
    // one turn in navy instead of green: the one that is open
    function mark(i) { F.forEach(function (f, j) { f[2][0].setAttribute('fill', j === i ? '#101242' : STRIPES[2].front); f[2][1].setAttribute('fill', j === i ? '#0A0B2E' : STRIPES[2].shade); f[0][0].setAttribute('fill', j === i ? '#1CB239' : STRIPES[0].front); }); }
    return { mark: mark, draw: draw, setNames: setNames, hull: hull, outline: outline, model: m, node: g, remove: function () { g.remove(); } };
  }
  // a smooth line through [k, width] points, for the profile option
  function curve(P) {
    var n = P.length, d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return function (k) {
      for (var i = 0; i < n - 2 && k > P[i + 1][0]; i++);
      var h = P[i + 1][0] - P[i][0], t = (k - P[i][0]) / h, u = 1 - t;
      return P[i][1] * u * u * (1 + 2 * t) + P[i + 1][1] * t * t * (3 - 2 * t) + h * t * u * (m[i] * u - m[i + 1] * t);
    };
  }
  window.Duster = { create: create, curve: curve };
})();
