// The stick itself. One light, flat paint, a shade side and nothing else.
// Small ones are drawn once per paint job and reused. big() draws one up close, with the name lettered on it.
(function (g) {
  var A = 190, R = 3.2, T = g.STICK_POINT || 34;                       // half length, half thickness, length of the point
  // A real pick up stick thins slowly and has no shoulder. How thick it is at each step from the tip:
  var STEP = [0, .1, .24, .42, .64, .84, 1];
  function thick(u) { return u >= 1 ? 1 : 1 - Math.pow(1 - u, 1.3); }
  function n(v) { return +v.toFixed(2); }
  // the strip between two heights (as shares of the half thickness), following both points, from x0 to x1
  function strip(x0, x1, r, t, a, b) {
    var up = [], lo = [];
    STEP.forEach(function (u) { up.push([x0 + u * t, a * r * thick(u)]); lo.push([x0 + u * t, b * r * thick(u)]); });
    STEP.slice().reverse().forEach(function (u) { up.push([x1 - u * t, a * r * thick(u)]); lo.push([x1 - u * t, b * r * thick(u)]); });
    return 'M' + up.concat(lo.reverse()).map(function (p) { return n(p[0]) + ' ' + n(p[1]); }).join('L') + 'Z';
  }
  // one pinstripe: the outer two stop where the point starts, the inner two run on and stop short of the tip
  function stripe(x0, x1, r, t, y, from) {
    var at = [from].concat(STEP.map(function (u) { return u * t; }).filter(function (d) { return d > from; })), up = [], lo = [];
    if (from > t) at = [from];
    at.forEach(function (d) { up.push([x0 + d, (y - .045) * r * thick(d / t)]); lo.push([x0 + d, (y + .045) * r * thick(d / t)]); });
    at.slice().reverse().forEach(function (d) { up.push([x1 - d, (y - .045) * r * thick(d / t)]); lo.push([x1 - d, (y + .045) * r * thick(d / t)]); });
    return 'M' + up.concat(lo.reverse()).map(function (p) { return n(p[0]) + ' ' + n(p[1]); }).join('L') + 'Z';
  }
  // a painted ring, from d to d + w off a tip. dir 1 is the left tip, -1 the right one
  function ring(x, dir, d, w, r, t, a) {
    var pts = [d, d + w * .5, d + w], q = function (s) { return pts.map(function (k) { return n(x + dir * k) + ' ' + n(s * r * thick(k / t)); }); };
    return 'M' + q(a).concat(q(1).reverse()).join('L') + 'Z';
  }
  var paint = {
    k: ['#120E0C', '#120E0C'], r: ['#ED1C24', '#B0101A'], g: ['#8B8986', '#66635F'], w: ['#FFFFFF', '#D8CFC1'], s: ['#C3C8CC', '#979EA4'],
    wood: ['#E9BF85', '#C29256'], pin: ['#FFFFFF', '#D8CFC1']
  };
  // painted rings on the bare wood ones: distance from the tip, width, color
  var bands = {
    sc: [[22, 15, 'r'], [40, 5, 'k'], [48, 15, 'r']],
    pm: [[22, 21, 'k'], [46, 5, 'r']],
    pr: [[22, 7, 'r'], [32, 7, 'k'], [42, 7, 'r']],
    pd: [[22, 14, 'r']]
  };
  var NEAR = .5;                                      // on a stick you read, the shade starts lower so the letters have room
  function draw(id, x0, x1, r, t, close, low) {
    var z = close || 1, LOW = low || .31;
    var p = low && id === 'g' ? ['#A6A39F', '#7E7B77'] : paint[id] || paint.wood, s = '<path d="' + strip(x0, x1, r, t, -1, 1) + '" fill="' + p[0] + '"/>';
    if (id !== 'k') s += '<path d="' + strip(x0, x1, r, t, LOW, 1) + '" fill="' + p[1] + '"/>';
    else s += '<path d="' + strip(x0, x1, r, t, close ? -.84 : -.72, close ? -.7 : -.44) + '" fill="#5B524C"/>';
    if (id === 'pin') [-.62, -.16, .3, .72].forEach(function (y, k) { s += '<path d="' + stripe(x0, x1, r, t, y, k % 3 ? 16 : t) + '" fill="#120E0C"/>'; });
    (bands[id] || []).forEach(function (b) {
      [[x0, 1], [x1, -1]].forEach(function (e) {
        s += '<path d="' + ring(e[0], e[1], b[0] * z, b[1] * z, r, t, -1) + '" fill="' + paint[b[2]][0] + '"/><path d="' + ring(e[0], e[1], b[0] * z, b[1] * z, r, t, LOW) + '" fill="' + paint[b[2]][1] + '"/>';
      });
    });
    return s;
  }
  var body = strip(-A, A, R, T, -1, 1);
  g.STICK = {
    defs: function () {
      return '<svg class="defs" width="0" height="0" aria-hidden="true" style="position:absolute"><defs><path id="s-shadow" d="' + body + '"/>' +
        ['k', 'r', 'g', 'w', 's', 'sc', 'pm', 'pr', 'pd'].map(function (id) { return '<g id="s-' + id + '">' + draw(id, -A, A, R, T) + '<path d="' + body + '" class="key"/></g>'; }).join('') + '</defs></svg>';
    },
    one: function (o, team) {
      return '<g data-i="' + o.i + '" style="transform:' + g.PILE.tf(o.x, o.y, o.t) + '"><use href="#s-shadow" style="transform:' + g.PILE.sh(o.t, 3.2) + '" opacity=".3"/><use href="#s-' + team.stick + '"/></g>';
    },
    // One stick up close, in screen pixels: left tip at 0,0, len long, r half thick, t the length of its point. angle only aims the shadow.
    big: function (id, len, r, t, drop, angle, near) {
      var a = (angle || 0) * Math.PI / 180, dx = drop * .45, dy = drop, out = strip(0, len, r, t, -1, 1);
      return '<path d="' + out + '" opacity=".34" fill="#120E0C" transform="translate(' + n(dx * Math.cos(a) + dy * Math.sin(a)) + ' ' + n(dy * Math.cos(a) - dx * Math.sin(a)) + ')"/>' +
        '<path d="' + out + '" fill="none" stroke="#FFFBF3" stroke-width="' + (r < 12 ? 2.8 : 4) + '" stroke-linejoin="round"/>' + draw(id, 0, len, r, t, t / 80, near ? NEAR : 0);
    },
    // where lettering may start, and what color it is
    letters: function (id, r, t) {
      var b = (bands[id] || []).slice(-1)[0], z = t / 80;
      return { x: Math.max(t * .72, b ? (b[0] + b[1]) * z + r * .6 : 0), y: id === 'k' ? .04 * r : -(1 - NEAR) / 2 * r, ink: id === 'k' || id === 'r' ? '#FFFFFF' : '#120E0C' };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
