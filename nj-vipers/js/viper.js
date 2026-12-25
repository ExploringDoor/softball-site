/* Draws the viper: a body that follows any path, split into bands you can tap. Plain SVG, no libraries. */
(function () {
  'use strict';
  function lerp(a, b, t) { return a + (b - a) * t; }
  function f(n) { return n.toFixed(1); }

  /* pieces: ['L',x,y]  ['A',cx,cy,r,a0,a1] (degrees)  ['C',x1,y1,x2,y2,x,y]. A 4th style value 'name' marks where a piece starts. */
  function Spine(start, pieces) {
    var pts = [[start[0], start[1]]], marks = [], i;
    pieces.forEach(function (p) {
      var a = pts[pts.length - 1], n, t;
      marks.push(pts.length - 1);
      if (p[0] === 'L') { n = Math.max(2, Math.round(Math.hypot(p[1] - a[0], p[2] - a[1]) / 4)); for (i = 1; i <= n; i++) { t = i / n; pts.push([lerp(a[0], p[1], t), lerp(a[1], p[2], t)]); } }
      if (p[0] === 'A') { var d = (p[5] - p[4]) * Math.PI / 180; n = Math.max(6, Math.round(Math.abs(d) * p[3] / 3)); for (i = 1; i <= n; i++) { t = p[4] * Math.PI / 180 + d * i / n; pts.push([p[1] + p[3] * Math.cos(t), p[2] + p[3] * Math.sin(t)]); } }
      if (p[0] === 'C') { for (i = 1; i <= 24; i++) { t = i / 24; var u = 1 - t; pts.push([u * u * u * a[0] + 3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t * p[5], u * u * u * a[1] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6]]); } }
    });
    marks.push(pts.length - 1);
    var s = [0]; for (i = 1; i < pts.length; i++) s[i] = s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    this.pts = pts; this.s = s; this.len = s[s.length - 1]; this.marks = marks.map(function (m) { return s[m]; });
  }
  Spine.prototype.raw = function (q) {
    var s = this.s, lo = 0, hi = s.length - 1; q = Math.max(0, Math.min(this.len, q));
    while (hi - lo > 1) { var m = (hi + lo) >> 1; if (s[m] <= q) lo = m; else hi = m; }
    var t = (q - s[lo]) / ((s[hi] - s[lo]) || 1); return [lerp(this.pts[lo][0], this.pts[hi][0], t), lerp(this.pts[lo][1], this.pts[hi][1], t)];
  };
  Spine.prototype.at = function (q) {
    var a = this.raw(q - 3), b = this.raw(q + 3), p = this.raw(q), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return { x: p[0], y: p[1], tx: dx / l, ty: dy / l };
  };

  function Viper(o) {
    this.o = o; this.sp = new Spine(o.start, o.path); this.wk = o.width; /* [[s, halfWidth], ...] */
  }
  Viper.prototype.hw = function (s) {
    var k = this.wk, i; if (s <= k[0][0]) return k[0][1];
    for (i = 1; i < k.length; i++) if (s <= k[i][0]) { var t = (s - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); t = t * t * (3 - 2 * t); return lerp(k[i - 1][1], k[i][1], t); }
    return k[k.length - 1][1];
  };
  Viper.prototype.pt = function (s, t, extra) { var a = this.sp.at(s), w = this.hw(s) * t + (extra || 0); return [a.x - a.ty * w, a.y + a.tx * w]; };
  Viper.prototype.edge = function (s0, s1, t, step) { var r = [], n = Math.max(1, Math.round(Math.abs(s1 - s0) / (step || 5))), i; for (i = 0; i <= n; i++) r.push(this.pt(lerp(s0, s1, i / n), t)); return r; };
  function poly(a, close) { return 'M' + a.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + (close ? 'Z' : ''); }
  /* a stretch of body with V shaped ends that point toward the head */
  Viper.prototype.piece = function (s0, s1, v0, v1) {
    var a = this.edge(s0, s1, -1), b = this.edge(s1, s0, 1);
    var m1 = this.pt(s1 + (v1 || 0), 0), m0 = this.pt(s0 + (v0 || 0), 0);
    return poly(a.concat(v1 ? [m1] : [], b, v0 ? [m0] : []), true);
  };
  Viper.prototype.scales = function (s0, s1, pitch) {
    var out = '', self = this;
    [1, -1].forEach(function (g) {
      for (var s = s0 - pitch; s < s1 + pitch; s += pitch) {
        var seg = [], t; for (t = -1; t <= 1.001; t += .25) { var q = s + g * t * pitch * 1.5; if (q >= s0 && q <= s1) seg.push(self.pt(q, t * .97)); }
        if (seg.length > 1) out += poly(seg);
      }
    });
    return out;
  };
  Viper.prototype.diamonds = function (s0, s1, step) {
    var out = '', s; for (s = s0; s <= s1; s += step) { var l = Math.min(step * .42, this.hw(s) * .8); out += poly([this.pt(s - l, 0), this.pt(s, -.46), this.pt(s + l, 0), this.pt(s, .46)], true); } return out;
  };
  Viper.HEAD = 'M-6 -15C4 -17 12 -27 24 -30C38 -33 54 -25 66 -15C73 -9 76 -5 76 0C76 5 73 9 66 15C54 25 38 33 24 30C12 27 4 17 -6 15Z';
  Viper.EYE = 'M30 -19C36 -24 47 -23 55 -14C50 -10 42 -8 35 -10C31 -12 29 -15 30 -19Z';
  Viper.SLIT = 'M39 -22.5C42 -18 43.5 -14 43.5 -9.6C40.5 -13 39 -17 39 -22.5Z';
  /* the neck should be 15 * k wide where the head starts, so the two meet without a step. c.turn bends the head, c.tongue 'none' closes the mouth */
  Viper.prototype.head = function (k, c) {
    var a = this.sp.at(this.sp.len), r = Math.atan2(a.ty, a.tx) * 180 / Math.PI + (c.turn || 0);
    var half = '<path d="' + Viper.EYE + '" fill="' + c.eye + '"/><path d="' + Viper.SLIT + '" fill="' + c.body + '"/><path d="M60 -8L66 -6" stroke="' + c.eye + '" stroke-width="1.6" stroke-linecap="round"/>';
    return '<g transform="translate(' + f(a.x) + ' ' + f(a.y) + ') rotate(' + f(r) + ') scale(' + k + ')">' +
      (c.tongue === 'none' ? '' : '<path d="M72 0H92L104 -7M92 0L104 7" fill="none" stroke="' + (c.tongue || c.body) + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>') +
      '<path d="' + Viper.HEAD + '" fill="' + c.body + '"/>' +
      '<path d="M8 0L22 -9L36 0L22 9Z" fill="' + c.eye + '"/><path d="M41 0L49 -5L57 0L49 5Z" fill="' + c.eye + '" opacity=".55"/>' +
      half + '<g transform="scale(1 -1)">' + half + '</g></g>';
  };
  /* a snake down the left side of any list: one diamond per <li>, tail at the first, head past the last.
     o: x (spine), amp (how far it sways), w (svg width), from / to (half widths), k (head size), body, eye, label(i), size (diamond scale), at (how far down each item its diamond sits), lead (how far the tail starts above the list) */
  window.coil = function (el, o) {
    var old = el.querySelector('svg.coil'); if (old) old.remove();
    var li = Array.prototype.filter.call(el.children, function (c) { return c.tagName === 'LI'; }), n = li.length, H = el.offsetHeight, path = [], mid = [];
    li.forEach(function (c, i) {
      var top = i ? c.offsetTop : 0, h = c.offsetTop + c.offsetHeight - top, d = i % 2 ? -o.amp : o.amp;
      path.push(['C', o.x + d, top + h * .33, o.x + d, top + h * .66, o.x, i === n - 1 ? H : top + h]);
    });
    path.push(['L', o.x, H + 20]);
    var v = new Viper({ start: [o.x, -(o.lead || 0)], path: path }), m = v.sp.marks, w = [[0, .6]], ink = '#0b0c0a';
    li.forEach(function (c, i) { var s = o.at ? m[i] + Math.min(o.at, (m[i + 1] - m[i]) / 2) : (m[i] + m[i + 1]) / 2; mid.push(s); w.push([s, o.from + (o.to - o.from) * i / Math.max(1, n - 1)]); });
    w.push([m[n] - 24, o.to], [v.sp.len, 15 * o.k]); v.wk = w;
    var s = '<path d="' + v.piece(0, v.sp.len) + '" fill="' + o.body + '"/><path d="' + v.scales(30, v.sp.len - 2, 14) + '" fill="none" stroke="' + (o.eye === ink ? ink : '#fff') + '" stroke-opacity="' + (o.eye === ink ? '.2' : '.14') + '" stroke-width=".8"/>';
    mid.forEach(function (q, i) {
      var c = v.sp.at(q), k = o.size || Math.min(1, v.hw(q) * .8 / 17), t = o.label ? o.label(i) : '';
      s += '<path transform="translate(' + f(c.x) + ' ' + f(c.y) + ') scale(' + k.toFixed(2) + ')" d="M0 -27L17 0L0 27L-17 0Z" fill="' + o.eye + '"/>' + (t ? '<text x="' + f(c.x) + '" y="' + f(c.y + 4) + '" text-anchor="middle" font-size="11" font-family="Michroma" fill="' + o.body + '">' + t + '</text>' : '');
    });
    var e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('class', 'coil'); e.setAttribute('viewBox', '0 0 ' + o.w + ' ' + H); e.setAttribute('width', o.w); e.setAttribute('height', H); e.setAttribute('aria-hidden', 'true');
    e.innerHTML = s + v.head(o.k, { body: o.body, eye: o.eye }); el.appendChild(e);
  };
  window.Viper = Viper;

  window.vlogo = function (body, eye, x, y, k) { var L = window.VLOGO; return '<g transform="translate(' + (x || 0) + ' ' + (y || 0) + ') scale(' + (k || 1) + ')"><path d="' + L.sil + '" fill="' + body + '" fill-rule="evenodd"/><path d="' + L.eye + '" fill="' + eye + '"/></g>'; };
})();
