/* The long cart. One drawing for the whole site.
   ptcCart(rows, opts) returns { svg, width, height, seats, radius } in cart units.
   1 unit is about 0.29 inch of a real golf cart: 236 high = 68 inches, wheels 54 = 16 inches, seat 30 inches off the ground.
   The cart faces left and drives left.
   rows: [{ big:'5th', small:['girls'], plate:'2034' }, ...]  { lines:['High school','girls'] }  { solo:'6th' } one big word, no plate  {} no words
   opts: { back:true  one more seat at the end that looks out the back,
           plain:true  shapes only, no words (the little cart on the first screen),
           balls:[0, 1]  a basketball already sitting in those seats,
           roof:[['WORDS', x], ...]  lettering along the roof edge }
   ptcTrophyBed([{ t:'9th boys', p:'ring' }, ...]) is the back of the same cart with what each team won over its plate:
   p is ring, ring2, cup or tall. */
(function () {
  var P = 126, X0 = 158, G = 240, R = 27, CY = G - R, ARCH = 32, LOW = 210, FLOOR = 191, POD = 153, PW = 94, SEATY = 111.5;
  var GAP = PW - 3 + (P - PW) / 2; // middle of the space between two seat boxes
  var W1 = { '5th': 39.6, '6th': 40.6, '7th': 39, '8th': 40.8, '9th': 40.6, '10th': 39.2 }; // letter widths at 24 (10th at 18)
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // a basketball seen square on, radius 17
  var BALL = '<g class="ct-ball"><circle r="17"/><path d="M-17 0H17M0 -17V17M-12 -12Q-2.5 0 -12 12M12 -12Q2.5 0 12 12"/></g>';
  window.ptcBall = BALL;
  function wheel(cx, cy) {
    return '<g class="ct-wheel" style="transform-origin:' + cx + 'px ' + cy + 'px"><circle class="ct-tire" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>' +
      '<g transform="translate(' + cx + ' ' + cy + ') scale(.94)">' + BALL.replace('ct-ball', 'ct-hub') + '</g></g>';
  }
  function seat(x, flip) {
    var t = flip ? ' transform="translate(' + (2 * x + PW - 6) + ' 0) scale(-1 1)"' : '';
    return '<g' + t + '><path class="ct-shell" d="M' + (x + 80) + ' 150L' + (x + 90.5) + ' 92"/>' +
      '<path class="ct-back" d="M' + (x + 76) + ' 142L' + (x + 85) + ' 91"/>' +
      '<path class="ct-cushion" d="M' + (x + 5) + ' 132H' + (x + 76) + 'q6 0 6 6V153H' + (x + 5) + 'a9 10.5 0 0 1 0 -21z"/>' +
      '<path class="ct-cushion-low" d="M' + (x - 3) + ' 146H' + (x + 82) + 'V153H' + (x + 5) + 'q-6 0 -8 -7z"/>' +
      '<path class="ct-hip" d="M' + (x + 56) + ' 154V131q0 -7 7 -7h22"/></g>';
  }
  function words(x, r) {
    var mid = x - 3 + PW / 2, small = r.small || [], two = small.length > 1;
    if (r.solo) return '<text class="ct-big ct-solo" x="' + mid + '" y="191">' + esc(r.solo) + '</text>';
    if (r.back) return '<text class="ct-line" style="font-size:16px" x="' + mid + '" y="177">' + esc(r.back) + '</text>';
    if (r.lines) return r.lines.map(function (t, i) { return '<text class="ct-line" x="' + mid + '" y="' + (168.5 + i * 13.5) + '">' + esc(t) + '</text>'; }).join('');
    if (!r.big) return '';
    var bw = W1[r.big], sw = small.length ? (two ? 37 : 33.5) : 0, w = bw + (sw ? 3 + sw : 0), sx = mid - w / 2, tx = (sx + bw + 3).toFixed(1);
    var s = '<text class="ct-big"' + (r.big.length > 3 ? ' style="font-size:18px"' : '') + ' x="' + sx.toFixed(1) + '" y="181">' + esc(r.big) + '</text>';
    if (two) s += '<text class="ct-small ct-small2" x="' + tx + '" y="168.5">' + esc(small[0]) + '</text><text class="ct-small ct-small2" x="' + tx + '" y="181">' + esc(small[1]) + '</text>';
    else if (sw) s += '<text class="ct-small" x="' + tx + '" y="181">' + esc(small[0]) + '</text>';
    return s;
  }
  function plate(mid, y, w, t, h) {
    var x = mid - w / 2; h = h || 25;
    return '<g class="ct-plate"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3.5"/><circle cx="' + (x + 5) + '" cy="' + (y + 5) + '" r="1.4"/><circle cx="' + (x + w - 5) + '" cy="' + (y + 5) + '" r="1.4"/><text x="' + mid + '" y="' + (y + h - 6.8) + '">' + esc(t) + '</text></g>';
  }

  window.ptcCart = function (rows, o) {
    o = o || {};
    var all = rows.slice(), i, x, c;
    if (o.back) all.push({ back: '4th? 11th?', plate: 'ASK', rear: true });
    var n = all.length, end, wheels = [62], posts = [], seats = [], wells = '', under = '';
    var last = X0 + (n - 1) * P;
    // body: nose, hood, dash, then up and down over every seat. An axle sits in every other gap, under a fender.
    var d = 'M15 204C9 186 12 168 25 156C40 141 60 129 84 125H97Q103 125 104 131L109 184Q110 ' + FLOOR + ' 117 ' + FLOOR;
    wells += 'M107 ' + FLOOR + 'H' + (X0 - 3) + 'V' + LOW + 'H107Z';
    for (i = 0; i < n; i++) {
      x = X0 + i * P; seats.push({ x: x - 12, w: 116, i: i, ball: x + (all[i].rear ? 41 : 34) });
      d += 'H' + (x - 9) + 'q6 0 6 -6V' + (POD + 5) + 'q0 -5 5 -5H' + (x + PW - 8);
      under += 'M' + (x - 2.5) + ' ' + POD + 'h' + (PW - 1) + 'v3.5h-' + (PW - 1) + 'z';
      if (i < n - 1) {
        c = x + GAP; var axle = i % 2 === 1, f = axle ? 173 : FLOOR;
        d += 'q5 0 5 5V' + (f - 6) + 'q0 6 6 6';
        if (axle) { wheels.push(c); posts.push(c); } else wells += 'M' + (x + PW - 3) + ' ' + FLOOR + 'H' + (x + P - 3) + 'V' + LOW + 'H' + (x + PW - 3) + 'Z';
      }
    }
    if (o.back) { // the step you put your feet on, looking backwards
      end = last + 150;
      d += 'q5 0 5 5V' + (FLOOR - 6) + 'q0 6 6 6H' + (end - 5) + 'q5 0 5 5V' + (LOW - 5) + 'q0 5 -5 5';
      wells += 'M' + (last + PW - 3) + ' ' + FLOOR + 'H' + (end - 5) + 'q5 0 5 5V' + (LOW - 5) + 'q0 5 -5 5H' + (last + PW - 3) + 'Z';
    } else {
      wheels.push(last + 44);
      d += 'q5 0 5 5V' + (LOW - 5) + 'q0 5 -5 5'; end = last + PW + 8; posts.push(last + PW + 2);
    }
    wheels.sort(function (a, b) { return b - a; });
    wheels.forEach(function (c) { d += 'H' + (c + ARCH) + 'A' + ARCH + ' ' + ARCH + ' 0 0 0 ' + (c - ARCH) + ' ' + LOW; });
    d += 'H20Q16 210 15 204Z';
    var re = o.back ? last + 154 : last + PW + 24;
    var roof = 'M66 27L77 8Q81 2 90 2H' + (re - 13) + 'Q' + (re - 4) + ' 2 ' + re + ' 8L' + (re + 11) + ' 27Q' + (re + 13) + ' 34 ' + (re + 5) + ' 34H72Q63 34 66 27Z';
    var roofTop = 'M77 8Q81 2 90 2H' + (re - 13) + 'Q' + (re - 4) + ' 2 ' + re + ' 8Z';

    var s = '<path class="ct-post" d="' + posts.map(function (p) { return 'M' + p + ' 30V176'; }).join('') + '"/>';
    // windshield: glass, frame, and the hinge where it folds down
    s += '<path class="ct-glass" d="M82 125L97 30"/><path class="ct-post" d="M87 128L102 30"/><path class="ct-hinge" d="M91 77L98 78"/>';
    s += '<path class="ct-column" d="M100 136L128 118"/><path class="ct-steer" d="M119 99L139 134"/>';
    if (o.back) s += '<path class="ct-rail" d="M' + (end - 18) + ' 196V151q0 -8 7 -8q7 0 7 8V196"/>';
    for (i = 0; i < n; i++) s += seat(X0 + i * P, all[i].rear);
    s += '<path class="ct-body" d="' + d + '"/><path class="ct-under" d="' + under + '"/><path class="ct-well" d="' + wells + '"/>';
    s += '<path class="ct-well" d="M13.5 192H31L28 210H20Q16 210 15 204Z"/>'; // front bumper
    s += '<path class="ct-lamp" d="M19 166q8 -11 18 -15q3 10 -4 15.5q-7 4 -14 -.5z"/>';
    wheels.forEach(function (c) { s += wheel(c, CY); });
    s += '<path class="ct-roof" d="' + roof + '"/><path class="ct-roof-top" d="' + roofTop + '"/>';
    if (!o.plain) {
      s += '<text class="ct-hood" x="54" y="170">PTC</text>';
      for (i = 0; i < n; i++) s += words(X0 + i * P, all[i]) + (all[i].plate ? plate(X0 + i * P - 3 + PW / 2, 187, 52, all[i].plate) : '');
      (o.roof || []).forEach(function (t) { s += '<text class="ct-roof-text" x="' + t[1] + '" y="28">' + esc(t[0]) + '</text>'; });
      (o.balls || []).forEach(function (k) { s += '<g transform="translate(' + seats[k].ball + ' ' + SEATY + ') scale(1.2)">' + BALL + '</g>'; });
      s += '<g class="ct-drop"></g>';
      // the sign that hangs from the roof over the last seat
      if (o.back) s += '<g class="ct-sign"><path d="M' + (last + 44) + ' 34V43M' + (last + 128) + ' 34V43"/><rect x="' + (last + 25) + '" y="41" width="122" height="44" rx="5"/><rect class="in" x="' + (last + 28) + '" y="44" width="116" height="38" rx="3"/><text x="' + (last + 86) + '" y="59.5">You found</text><text x="' + (last + 86) + '" y="75.5">the back seat.</text></g>';
    }
    var W = end + 22;
    return { width: W, height: G, seats: seats, radius: R, ballY: SEATY,
      svg: '<svg class="cart' + (o.plain ? ' cart-plain' : '') + '" viewBox="0 0 ' + W + ' ' + G + '" aria-hidden="true" focusable="false">' + s + '</svg>' };
  };

  /* What each team took home that weekend, drawn from the pictures: the boys got rings, the girls got tall trophies.
     Light from the left, so .b and .d are the shaded right side. y 0 is the deck. */
  function ballAt(y, r) { return '<g transform="translate(0 ' + y + ') scale(' + (r / 17).toFixed(3) + ')">' + BALL.replace('ct-ball', 'ct-ball ct-ball-s') + '</g>'; }
  function box(k, x, y, w, h) { return '<rect class="' + k + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; }
  function slab(w, y, h) { return box('a', -w / 2, y, w, h) + box('b', w / 2 - w * .2, y, w * .2, h); }
  // two steps, two columns with a ball on a stand between them, a shelf. Returns the drawing and the height of the shelf.
  function stand(h) {
    var t = -19 - h;
    return [slab(58, -10, 10) + slab(50, -19, 9) +
      box('c', -23, t, 10, h) + box('d', -16, t, 3, h) + box('c', 13, t, 10, h) + box('d', 20, t, 3, h) +
      '<path class="a" d="M-7 -19L-3 -25H3L7 -19Z"/>' + ballAt(-33.5, 9.5) + slab(54, t - 7, 7), t - 7];
  }
  function cup(y, w, h) { // w half the mouth, h the bowl
    var b = y - 13, m = b - h, q = w + 1;
    return '<path class="h" d="M' + -w + ' ' + (m + 6) + 'C' + -(w + 15) + ' ' + (m + 2) + ' ' + -(w + 13) + ' ' + (m + h * .66) + ' ' + -(w * .62) + ' ' + (m + h * .74) + 'M' + w + ' ' + (m + 6) + 'C' + (w + 15) + ' ' + (m + 2) + ' ' + (w + 13) + ' ' + (m + h * .66) + ' ' + w * .62 + ' ' + (m + h * .74) + '"/>' +
      '<path class="a" d="M-11 ' + y + 'L-3 ' + (y - 7) + 'V' + (b - 1) + 'H3V' + (y - 7) + 'L11 ' + y + 'ZM' + -w + ' ' + m + 'H' + w + 'C' + w + ' ' + (b - h * .3) + ' ' + w * .5 + ' ' + b + ' 0 ' + b + 'C' + -w * .5 + ' ' + b + ' ' + -w + ' ' + (b - h * .3) + ' ' + -w + ' ' + m + 'Z"/>' +
      '<path class="b" d="M' + w * .5 + ' ' + m + 'H' + w + 'C' + w + ' ' + (b - h * .3) + ' ' + w * .5 + ' ' + b + ' 0 ' + b + 'C' + w * .42 + ' ' + (b - h * .2) + ' ' + w * .5 + ' ' + (m + h * .5) + ' ' + w * .5 + ' ' + m + 'ZM0 ' + (b - 1) + 'H3V' + (y - 7) + 'L11 ' + y + 'H5L0 ' + (y - 6) + 'Z"/>' +
      box('a', -q - 1, m - 4, 2 * q + 2, 5) + box('b', w * .5, m - 4, q + 1 - w * .5, 5);
  }
  function star(y, r) {
    var i, a, k, l = [], pts = [];
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; k = i % 2 ? r * .46 : r; pts.push((k * Math.cos(a)).toFixed(1) + ' ' + (y + k * Math.sin(a)).toFixed(1)); }
    for (i = 0; i < 6; i++) l.push(pts[i]);
    return '<path class="a" d="M' + pts.join('L') + 'Z"/><path class="b" d="M' + l.join('L') + 'Z"/>';
  }
  /* A championship ring standing in a block, the face tipped toward you: band, shoulders, a rim of stones, a ball in the middle.
     n stones, square: a cushion shaped face instead of a round one. y is the bottom of the band. */
  function band(y, n, square) {
    var f = -64, i, a, r, t = '';
    for (i = 0; i < n; i++) {
      a = -Math.PI / 2 + i * 2 * Math.PI / n; r = square ? 18.6 / Math.pow(Math.pow(Math.abs(Math.cos(a)), 4) + Math.pow(Math.abs(Math.sin(a)), 4), .25) : 18.6;
      t += '<circle class="' + (Math.cos(a) > .3 ? 'd' : 'c') + '" cx="' + (r * Math.cos(a)).toFixed(2) + '" cy="' + (f + r * Math.sin(a)).toFixed(2) + '" r="3.1"/>';
    }
    var face = function (k, e) { return square ? '<rect class="' + k + '" x="' + (-24 + e) + '" y="' + (f - 24) + '" width="48" height="48" rx="13"/>' : '<circle class="' + k + '" cx="' + e + '" cy="' + f + '" r="24.5"/>'; };
    return '<g transform="translate(0 ' + y + ')">' +
      '<path class="a" fill-rule="evenodd" d="M-24 -62C-25 -48 -29 -42 -29 -29A29 29 0 0 0 29 -29C29 -42 25 -48 24 -62ZM-21.5 -27A21.5 21.5 0 0 1 21.5 -27A21.5 21.5 0 0 1 -21.5 -27Z"/>' +
      '<path class="b" d="M24 -62C25 -48 29 -42 29 -29A29 29 0 0 1 0 0V-5.5A21.5 21.5 0 0 0 21.5 -27C21.5 -36 17 -42 12 -46Z"/>' +
      face('b', 3) + face('a', 0) + t + '<g transform="translate(0 ' + f + ')"><circle class="n" r="13.5"/></g>' + ballAt(f, 12.5) + '</g>';
  }
  var PRIZE = {
    ring: function () { return band(-5, 14) + slab(50, -9, 9); },
    ring2: function () { return '<g transform="translate(0 -14) scale(.86)">' + band(0, 12, true) + '</g>' + slab(56, -9, 9) + slab(44, -18, 9); },
    cup: function () { var b = stand(33); return b[0] + cup(b[1], 19, 27); },
    tall: function () { var b = stand(42), y = b[1]; return b[0] + cup(y, 15, 25) + slab(16, y - 47, 5) + '<path class="a" d="M-2 ' + (y - 46) + 'V' + (y - 55) + 'H2V' + (y - 46) + 'Z"/>' + star(y - 62, 13); }
  };
  PRIZE.plaque = function () { return slab(46, -8, 8) + box('b', -21, -66, 46, 58) + box('a', -25, -66, 46, 58) + box('d', -20, -61, 36, 48) + ballAt(-40, 10) + box('a', -14, -25, 24, 4); };
  PRIZE.small = function () { return slab(40, -14, 14) + '<path class="a" d="M-10 -14L-5 -30H5L10 -14Z"/><path class="b" d="M0 -14V-30H5L10 -14Z"/>' + ballAt(-44, 17); };
  PRIZE.check = function () { return box('b', -47, -58, 98, 52) + box('a', -51, -58, 98, 52) + '<circle class="d" cx="-36" cy="-45" r="7"/>' + box('n', -22, -47, 40, 3.5) + box('d', -43, -29, 54, 3) + box('d', -43, -19, 30, 3) + '<text class="ct-chk" x="33" y="-24">$100</text>'; };
  window.ptcPrize = PRIZE; window.ptcWheel = wheel; window.ptcPlate = plate;
  // prizes: [{ t:'9th boys', p:'ring' }, ...]
  window.ptcTrophyBed = function (prizes) { // z.href: the prize and its plate are one link
    var n = prizes.length, step = 82, first = 50, w = 74, end = first + (n - 1) * step + 60, top = 162, low = 220, g = 264, cy = g - R, wh = [], i, s = '';
    for (i = 0; i < n; i += 2) wh.push(first + i * step + step / 2);
    var d = 'M-900 ' + top + 'H' + (end - 5) + 'q5 0 5 5V' + (low - 5) + 'q0 5 -5 5', half = Math.sqrt(ARCH * ARCH - (cy - low) * (cy - low));
    wh.slice().reverse().forEach(function (c) { d += 'H' + (c + half).toFixed(2) + 'A' + ARCH + ' ' + ARCH + ' 0 0 0 ' + (c - half).toFixed(2) + ' ' + low; });
    d += 'H-900Z';
    prizes.forEach(function (z, i) { s += '<g class="ct-cup" transform="translate(' + (first + i * step) + ' ' + top + ')">' + PRIZE[z.p]() + '</g>'; });
    s += '<path class="ct-rail" d="M' + (end - 6) + ' ' + (top + 4) + 'V124q0 -8 -7 -8q-7 0 -7 8V' + (top + 4) + '"/>';
    s += '<path class="ct-body" d="' + d + '"/><path class="ct-under" d="M-900 ' + top + 'H' + (end - 5) + 'q3 0 4.5 3.5H-900Z"/>';
    wh.forEach(function (c) { s += wheel(c, cy); });
    prizes.forEach(function (z, i) { s += plate(first + i * step, top + 9, w, z.t, 28); });
    return '<div class="bedlinks"><svg class="cart cart-bed" viewBox="0 0 375 ' + g + '" aria-hidden="true" focusable="false">' + s + '</svg>' + prizes.map(function (z, i) {
      return z.href ? '<a href="' + z.href + '" data-prize="' + z.k + '" aria-label="' + z.name + '" style="left:' + ((first + i * step - step / 2) / 3.75) + '%;width:' + (step / 3.75) + '%"></a>' : '';
    }).join('') + '</div>';
  };
})();
