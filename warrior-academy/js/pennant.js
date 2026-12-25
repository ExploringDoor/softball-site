/* Felt pennants, drawn letter by letter so the name shrinks toward the tip the way a real one does. Letter widths are Commissioner 900. */
(function () {
  var A = { A: 753, B: 686, C: 682, D: 735, E: 605, F: 586, G: 722, H: 761, I: 363, J: 357, K: 734, L: 594, M: 971, N: 756, O: 811, P: 678, Q: 811, R: 721, S: 616, T: 651, U: 726, V: 740, W: 1076, X: 758, Y: 715, Z: 704, ' ': 210, '&': 807, '.': 295, "'": 252, '-': 430 };
  var W = 300, H = 112, X0 = 32;
  function lay(t, k, q) {
    var x = X0, out = [];
    for (var i = 0; i < t.length; i++) {
      var h = H * (1 - (x + 8) / W), s = k * h, a = (A[t[i]] || 700) / 1000 * s * q;
      out.push([t[i], x, s]); x += a + s * .035;
    }
    return { x: x, out: out };
  }
  window.pennant = function (key, cls) {
    var c = window.WA.colleges[key], t = c.p, end = W * (t.length < 7 ? .87 : t.length < 11 ? .83 : .8), k = .98, q = 1;
    while (q > .7 && lay(t, k, q).x > end) q -= .02;
    while (k > .3 && lay(t, k, q).x > end) k -= .01;
    var m = H / 2 * 18 / W, nm = c.n.replace(/&/g, '&amp;');
    var s = '<svg class="penw ' + (cls || '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + nm + '"><path d="M0 0L' + W + ' ' + H / 2 + 'L0 ' + H + 'Z" fill="' + c.c[0] + '"/><path d="M0 0L18 ' + m + 'V' + (H - m) + 'L0 ' + H + 'Z" fill="' + c.c[2] + '"/><g class="pl" fill="' + c.c[1] + '">';
    lay(t, k, q).out.forEach(function (o) {
      if (o[0] !== ' ') s += '<text transform="translate(' + o[1].toFixed(1) + ' ' + (H / 2 + o[2] * .35).toFixed(1) + ') scale(' + q.toFixed(2) + ' 1)" font-size="' + o[2].toFixed(1) + '">' + (o[0] === '&' ? '&amp;' : o[0]) + '</text>';
    });
    return s + '</g></svg>';
  };
})();
