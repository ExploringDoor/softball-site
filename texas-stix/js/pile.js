// The pile: where 78 sticks land. Shared by the page and by _work/tools/build.mjs, which writes the first drop into index.html.
(function (g) {
  var A = 190;            // half a stick, in drawing units. 380 long and 6.4 thick, like the real 18 cm by 3 mm.
  var W = 375, H = 345;   // the drawing
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function norm(r) { return Math.sqrt(-2 * Math.log(1 - r() * .9999)) * Math.cos(6.2832 * r()); }
  // Light comes from the upper left, so the shade is on the lower side. Turning a stick only between -117 and 63 keeps it there.
  function fix(t) { while (t > 63) t -= 180; while (t <= -117) t += 180; return t; }
  // teams in, one spot each out: {i, x, y, t}. Order in the list is order in the pile, bottom first.
  function drop(teams, seed) {
    var r = rng(seed), n = teams.length, out = [], ang = [], i;
    for (i = 0; i < n; i++) {
      var u = (i + r() * .9) / n * 180 - 90;                        // every direction gets its share
      ang.push(u - 19 * Math.sin(u * Math.PI / 90));          // a few more lie flat than stand up
    }
    var order = teams.map(function (_, k) { return k; });
    for (i = n - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), q = order[i]; order[i] = order[j]; order[j] = q; }
    // the last few to land show every color, so no drop comes up all black
    ['w', 'k', 'r', 'g', 'pr', 'k', 'r', 's', 'pm', 'k', 'r', 'w', 'sc', 'k', 'r'].forEach(function (c, k) {
      var at = n - 1 - k * 2;
      for (var m = at - 1; m >= 0; m--) if (teams[order[m]].stick === c) { var z = order[at]; order[at] = order[m]; order[m] = z; break; }
    });
    for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); q = ang[i]; ang[i] = ang[j]; ang[j] = q; }
    for (i = 0; i < n; i++) {
      var stray = i % 9 === 0 ? 1.9 : 1, t = ang[i], sn = Math.abs(Math.sin(t * Math.PI / 180)) * A;
      var x = 192 + norm(r) * 84 * stray, y = 160 + norm(r) * 62 * stray;
      if (y > H - 6 - sn) y = H - 6 - sn - r() * 44;                                  // nothing pokes into the headline
      out.push({ i: order[i], x: +x.toFixed(1), y: +y.toFixed(1), t: +fix(t).toFixed(1) });
    }
    return out;
  }
  function tf(x, y, t) { return 'translate(' + x + 'px,' + y + 'px) rotate(' + t + 'deg)'; }
  // The shadow always falls down and to the right on the page, whatever way the stick lies.
  function sh(t, d) { var a = t * Math.PI / 180, x = d * .45, y = d; return 'translate(' + (x * Math.cos(a) + y * Math.sin(a)).toFixed(2) + 'px,' + (y * Math.cos(a) - x * Math.sin(a)).toFixed(2) + 'px)'; }
  g.PILE = { A: A, W: W, H: H, drop: drop, tf: tf, sh: sh, fix: fix, seed: 17 };
})(typeof window !== 'undefined' ? window : globalThis);
