/* A bull's age is read from the rings on his horns, so on this site a ring is always an age, a month, a year or a player. */
(function () {
  const bez = (P, t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]]; };
  const f = n => n.toFixed(1), pt = p => f(p[0]) + ' ' + f(p[1]), line = a => a.map(pt).join('L');
  /* P: four bezier points, base first. o: n rings; base and tip half widths; body share of the length that carries rings;
     start: length hidden behind the head; first: how much longer the ring at the base is; hit: half width of the tap area */
  function geom(P, o) {
    const N = 240, pts = [], len = [0];
    for (let i = 0; i <= N; i++) { pts.push(bez(P, i / N)); if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); }
    const L = len[N], n = o.n, start = o.start || 0, body = L * (o.body || .86), bul = o.bulge == null ? .07 : o.bulge, cap = o.cap == null ? .34 : o.cap, sd = o.shade || 1;
    const at = s => { let i = 1; while (i < N && len[i] < s) i++; const k = (s - len[i - 1]) / ((len[i] - len[i - 1]) || 1), a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, tx: (b[0] - a[0]) / d, ty: (b[1] - a[1]) / d }; };
    const w = s => o.tip + (o.base - o.tip) * Math.pow(Math.max(0, 1 - s / L), o.pow || .62);
    const off = (s, r) => { const p = at(s); return [p.x - p.ty * r, p.y + p.tx * r]; };
    const edge = (s, side, k) => off(s, w(s) * k * side);
    const capPt = s => { const p = at(s), c = w(s) * cap * 2; return [p.x + p.tx * c, p.y + p.ty * c]; };
    const span = (a, b, m, fn) => { const r = []; for (let j = 0; j <= m; j++) r.push(fn(a + (b - a) * j / m, j / m)); return r; };
    /* the shade follows the curved ends of the ring */
    const inner = s => { const e = edge(s, sd, .38), q = at(s), c = w(s) * cap * .856; return [e[0] + q.tx * c, e[1] + q.ty * c]; };
    const ctl = (E, c) => pt([E[0] + (c[0] - E[0]) * .31, E[1] + (c[1] - E[1]) * .31]);
    const unit = []; let tot = 0, s0 = start; for (let i = 0; i < n; i++) { const u = (1 - (o.grow || 0) * i / n) * (i ? 1 : o.first || 1); unit.push(u); tot += u; }
    const rings = [];
    for (let i = 0; i < n; i++) {
      const s1 = s0 + (body - start) * unit[i] / tot, k = u => 1 + bul * Math.sin(Math.PI * u);
      const A = span(s0, s1, 8, (s, u) => edge(s, 1, k(u))), B = span(s0, s1, 8, (s, u) => edge(s, -1, k(u))), D = sd > 0 ? A : B, C = span(s0, s1, 8, inner), c1 = capPt(s1), c0 = capPt(s0);
      const d = 'M' + line(A) + 'Q' + pt(c1) + ' ' + pt(B[8]) + 'L' + line(B.slice(0, 8).reverse()) + 'Q' + pt(c0) + ' ' + pt(A[0]) + 'Z';
      const sh = 'M' + line(D) + 'Q' + ctl(D[8], c1) + ' ' + pt(C[8]) + 'L' + line(C.slice(0, 8).reverse()) + 'Q' + ctl(D[0], c0) + ' ' + pt(D[0]) + 'Z';
      const h1 = i === n - 1 ? L : s1, hw = s => Math.max(w(s) * 1.1, o.hit || 0);
      const hit = 'M' + line(span(s0, h1, 6, s => off(s, hw(s)))) + 'L' + line(span(s0, h1, 6, s => off(s, -hw(s))).reverse()) + 'Z';
      const mid = at((s0 + s1) / 2 + w(s0) * cap * .68);
      rings.push({ d, sh, hit, x: mid.x, y: mid.y, w: w((s0 + s1) / 2), len: s1 - s0, c: Math.abs(mid.tx), s: Math.abs(mid.ty) });
      s0 = s1;
    }
    /* the dark tip closes to a rounded point */
    const pk = u => Math.pow(1 - Math.pow(u, 2.1), .5), T1 = span(body, L, 14, (s, u) => edge(s, 1, pk(u))), T2 = span(body, L, 14, (s, u) => edge(s, -1, pk(u)));
    const tip = 'M' + line(T1) + 'L' + line(T2.reverse()) + 'Q' + pt(capPt(body)) + ' ' + pt(T1[0]) + 'Z';
    /* the collar behind the head, rounded */
    let base = '';
    if (start) { const r = u => Math.sqrt(Math.max(0, 1 - Math.pow(1 - u, 2.4))), A = span(0, start, 10, (s, u) => edge(s, 1, r(u))), B = span(0, start, 10, (s, u) => edge(s, -1, r(u))); base = 'M' + line(A) + 'Q' + pt(capPt(start)) + ' ' + pt(B[10]) + 'L' + line(B.reverse()) + 'Z'; }
    return { rings, tip, base, L };
  }
  window.HORN = { geom };
})();
