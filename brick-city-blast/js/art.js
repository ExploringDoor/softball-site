/* Brick City Blast artwork: every wall, house and engraved brick is drawn here as plain SVG */
var BCB_ART = (function () {
  /* small fixed random, so the wall is laid the same way every time */
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var TONES = {
    red:    { m: '#8d1420', b: ['#bc1c2c', '#b01a28', '#c42434', '#a81825', '#b91f2e', '#c12a33', '#9f1723'] },
    deep:   { m: '#5f0e17', b: ['#8d1622', '#84141f', '#951a27', '#7c121c', '#8a1824'] },
    orange: { m: '#8f3a20', b: ['#c65a35', '#bb5230', '#d06640', '#b04a2a', '#c96139'] },
    buff:   { m: '#b08a5f', b: ['#dcb88a', '#d4ae7e', '#e2c198', '#cda573', '#d9b587'] },
    brown:  { m: '#4a251c', b: ['#7c4334', '#733c2e', '#864b3a', '#6a3629', '#804635'] },
    white:  { m: '#cfc6b8', b: ['#f3ede2', '#efe8dc', '#f7f2e9', '#ebe3d5', '#f1eadf'] },
    slate:  { m: '#3a3d45', b: ['#5b6069', '#545962', '#646973', '#4e535b', '#5e636c'] },
    black:  { m: '#0d0c0e', b: ['#1f1d21', '#1b191d', '#242226', '#18171a', '#211f23'] }
  };
  function courses(tone, bw, bh, gap, cols, rows, seed, only) {
    var t = TONES[tone], r = rnd(seed || 7), out = '', w = bw * cols, x, y, i;
    for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) {
      var c = t.b[Math.floor(r() * t.b.length)], px = x * bw + (y % 2 ? bw / 2 : 0), rect = [px + gap / 2, y * bh + gap / 2, bw - gap, bh - gap];
      if (only) continue;
      out += '<rect x="' + rect[0] + '" y="' + rect[1] + '" width="' + rect[2] + '" height="' + rect[3] + '" fill="' + c + '"/>';
      if (px + bw > w) out += '<rect x="' + (rect[0] - w) + '" y="' + rect[1] + '" width="' + rect[2] + '" height="' + rect[3] + '" fill="' + c + '"/>';
    }
    return { w: w, h: bh * rows, mortar: t.m, body: out };
  }
  function pattern(id, tone, bw, bh, gap, cols, rows, seed, ox, oy) {
    var c = courses(tone, bw, bh, gap, cols, rows, seed);
    return '<pattern id="' + id + '" patternUnits="userSpaceOnUse" x="' + (ox || 0) + '" y="' + (oy || 0) + '" width="' + c.w + '" height="' + c.h + '"><rect width="' + c.w + '" height="' + c.h + '" fill="' + c.mortar + '"/>' + c.body + '</pattern>';
  }
  /* mortar lines only: laid over painted letters so the paint looks like it is on the brick */
  function mortar(id, bw, bh, gap, color, ox, oy) {
    var h = bh * 2;
    return '<pattern id="' + id + '" patternUnits="userSpaceOnUse" x="' + (ox || 0) + '" y="' + (oy || 0) + '" width="' + bw + '" height="' + h + '">' +
      '<path fill="' + color + '" d="M0 ' + (-gap / 2) + 'h' + bw + 'v' + gap + 'h' + (-bw) + 'zM0 ' + (bh - gap / 2) + 'h' + bw + 'v' + gap + 'h' + (-bw) + 'zM0 ' + (h - gap / 2) + 'h' + bw + 'v' + gap + 'h' + (-bw) + 'zM' + (-gap / 2) + ' 0h' + gap + 'v' + bh + 'h' + (-gap) + 'zM' + (bw - gap / 2) + ' 0h' + gap + 'v' + bh + 'h' + (-gap) + 'zM' + (bw / 2 - gap / 2) + ' ' + bh + 'h' + gap + 'v' + bh + 'h' + (-gap) + 'z"/></pattern>';
  }
  function tile(tone, bw, bh, gap, cols, rows, seed) {
    var c = courses(tone, bw, bh, gap, cols, rows, seed);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + c.w + '" height="' + c.h + '" viewBox="0 0 ' + c.w + ' ' + c.h + '"><rect width="' + c.w + '" height="' + c.h + '" fill="' + c.mortar + '"/>' + c.body + '</svg>';
  }

  /* shared patterns for the houses: put once at the top of the page */
  function defs() {
    var s = 0;
    return '<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>' +
      Object.keys(TONES).map(function (k) { return pattern('hb-' + k, k, 10, 4, 0.7, 8, 10, 11 + (s++) * 5, 0, 0); }).join('') + '</defs></svg>';
  }

  function ball(cx, cy, r, soft) {
    var f = soft ? '#ffd23f' : '#fffaf0', st = soft ? '#c8102e' : '#c8102e', k = r / 10;
    function seam(d) { return '<path d="M' + (cx + d * 6.4 * k) + ' ' + (cy - 7.6 * k) + 'q' + (-d * 5.4 * k) + ' ' + (7.6 * k) + ' 0 ' + (15.2 * k) + '" fill="none" stroke="' + st + '" stroke-width="' + (1.1 * k) + '"/><path d="M' + (cx + d * 6.4 * k) + ' ' + (cy - 7.6 * k) + 'q' + (-d * 5.4 * k) + ' ' + (7.6 * k) + ' 0 ' + (15.2 * k) + '" fill="none" stroke="' + st + '" stroke-width="' + (3.4 * k) + '" stroke-dasharray="' + (0.9 * k) + ' ' + (1.5 * k) + '"/>'; }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"/>' + seam(1) + seam(-1);
  }

  function win(x, y, w, h, shut) {
    var s = '';
    if (shut) s += '<rect x="' + (x - 4.6) + '" y="' + (y - 0.6) + '" width="3.6" height="' + (h + 1.2) + '" fill="' + shut + '"/><rect x="' + (x + w + 1) + '" y="' + (y - 0.6) + '" width="3.6" height="' + (h + 1.2) + '" fill="' + shut + '"/>';
    return s + '<rect x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (w + 2) + '" height="' + (h + 2) + '" fill="#fffaf2"/><rect class="win" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>' +
      '<path d="M' + (x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + (y + h / 2) + 'h' + w + '" stroke="#fffaf2" stroke-width="1.1"/><rect x="' + (x - 2.2) + '" y="' + (y + h + 0.8) + '" width="' + (w + 4.4) + '" height="1.8" fill="#e6dccd"/>';
  }
  function bush(x, y, s, c) { return '<path d="M' + x + ' ' + y + 'c' + (-0.6 * s) + ' ' + (-5 * s) + ' ' + (4 * s) + ' ' + (-7 * s) + ' ' + (6 * s) + ' ' + (-5 * s) + 'c' + (2 * s) + ' ' + (-4.4 * s) + ' ' + (8 * s) + ' ' + (-3.4 * s) + ' ' + (8.4 * s) + ' ' + (0.4 * s) + 'c' + (3.6 * s) + ' ' + (-0.4 * s) + ' ' + (4.2 * s) + ' ' + (3 * s) + ' ' + (3.4 * s) + ' ' + (4.6 * s) + 'z" fill="' + c + '"/>'; }

  /* one brick house. o: {tone, style, num, soft, roof, trim} drawn on a 120 x 124 lot */
  function houseBody(o) {
    var b = 'url(#hb-' + o.tone + ')', roof = o.roof || '#2e2c33', roofD = 'rgba(0,0,0,.22)', trim = o.trim || '#fffaf2', shut = o.shut || '#22242b', st = o.style, s = '', dx = 45, dy = 66, G = 112;
    /* lot */
    s += '<rect x="0" y="' + (G - 4) + '" width="120" height="16" fill="#4f9a4c"/>';
    if (st === 'ranch') {
      s += '<rect x="83" y="17" width="12" height="20" fill="' + b + '"/><rect x="81.5" y="15.5" width="15" height="3" fill="' + trim + '"/>';
      s += '<rect x="9" y="50" width="102" height="' + (G - 50) + '" fill="' + b + '"/>';
      s += '<path d="M3 53L18 27H102L117 53Z" fill="' + roof + '"/><path d="M14.5 33.5H105.5M11 40H109M7 46.6H113" stroke="' + roofD + '" stroke-width="1.2"/><rect x="3" y="52" width="114" height="3" fill="' + trim + '"/>';
      dx = 48; s += win(17, 68, 21, 17, shut) + win(87, 68, 17, 17, shut);
      s += '<rect x="13" y="93" width="30" height="0" fill="none"/>';
    } else if (st === 'gable') {
      s += '<path d="M10 ' + G + 'V52L60 22L110 52V' + G + 'Z" fill="' + b + '"/><path d="M1 56L60 19L119 56" fill="none" stroke="' + roof + '" stroke-width="6.5" stroke-linejoin="miter"/><path d="M3.6 60L60 24.8L116.4 60" fill="none" stroke="' + trim + '" stroke-width="2"/>';
      s += '<circle cx="60" cy="42" r="7" fill="' + trim + '"/><circle class="win" cx="60" cy="42" r="5.4"/><path d="M60 36.6v10.8M54.6 42h10.8" stroke="' + trim + '" stroke-width="1"/>';
      dx = 45; s += win(17, 70, 18, 17, shut) + win(85, 70, 18, 17, shut);
    } else if (st === 'garage') {
      s += '<rect x="9" y="52" width="102" height="' + (G - 52) + '" fill="' + b + '"/><path d="M3 55L16 31H78L90 55Z" fill="' + roof + '"/><path d="M12.6 37.4H81M9 44H84.6M5.6 50H88" stroke="' + roofD + '" stroke-width="1.2"/><rect x="3" y="53.6" width="70" height="2.8" fill="' + trim + '"/>';
      s += '<path d="M62 ' + G + 'V56L87.5 34L113 56V' + G + 'Z" fill="' + b + '"/><path d="M57 59L87.5 32L118 59" fill="none" stroke="' + roof + '" stroke-width="5.5"/><path d="M59.4 62L87.5 37L115.6 62" fill="none" stroke="' + trim + '" stroke-width="1.8"/>';
      s += '<rect x="68" y="73" width="39" height="' + (G - 73) + '" fill="' + trim + '"/><path d="M70 82.4H105M70 92H105M70 101.6H105M79 75v37M88 75v37M97 75v37" stroke="#d8cdbc" stroke-width="1"/><path d="M71 76.4h7v4.4h-7zM80 76.4h7v4.4h-7zM89 76.4h7v4.4h-7zM98 76.4h7v4.4h-7z" class="win"/>';
      dx = 30; s += win(12.5, 70, 12, 17);
    } else if (st === 'porch') {
      s += '<rect x="24" y="19" width="11" height="20" fill="' + b + '"/><rect x="22.6" y="17.6" width="13.8" height="3" fill="' + trim + '"/>';
      s += '<rect x="8" y="50" width="104" height="' + (G - 50) + '" fill="' + b + '"/><path d="M2 53L15 29H105L118 53Z" fill="' + roof + '"/><path d="M11.6 35.4H108.4M8.4 41.6H111.6M5 47.6H115" stroke="' + roofD + '" stroke-width="1.2"/><rect x="2" y="52" width="116" height="3" fill="' + trim + '"/>';
      s += '<path d="M35 60L60 39L85 60Z" fill="' + trim + '"/><path d="M31.5 61.4L60 37.4L88.5 61.4" fill="none" stroke="' + roof + '" stroke-width="4.4"/><rect x="36.6" y="60" width="4.4" height="' + (G - 60) + '" fill="' + trim + '"/><rect x="79" y="60" width="4.4" height="' + (G - 60) + '" fill="' + trim + '"/><rect x="35" y="58.4" width="50" height="3.4" fill="' + trim + '"/>';
      dx = 45; s += win(14, 68, 16, 18, shut) + win(91, 68, 14, 18, shut);
    } else { /* two story */
      s += '<rect x="13" y="30" width="94" height="' + (G - 30) + '" fill="' + b + '"/><path d="M7 33L21 13H99L113 33Z" fill="' + roof + '"/><path d="M17.4 18.4H102.6M13.6 24H106.4M10 29.2H110" stroke="' + roofD + '" stroke-width="1.2"/><rect x="7" y="32" width="106" height="2.8" fill="' + trim + '"/>';
      s += win(21, 41, 15, 14, shut) + win(52.5, 41, 15, 14, shut) + win(84, 41, 15, 14, shut) + win(20, 73, 17, 17, shut) + win(83, 73, 17, 17, shut) + '<rect x="13" y="61" width="94" height="1.6" fill="rgba(0,0,0,.2)"/>';
      dx = 45;
    }
    /* front door with the house number */
    var dc = o.soft ? '#ffd23f' : '#17161a', nc = o.soft ? '#17161a' : '#ffffff', dw = 30;
    s += '<rect x="' + (dx - 2.4) + '" y="' + (dy - 2.4) + '" width="' + (dw + 4.8) + '" height="' + (G - dy + 2.4) + '" fill="' + trim + '"/><rect x="' + dx + '" y="' + dy + '" width="' + dw + '" height="' + (G - dy) + '" fill="' + dc + '"/>';
    s += '<text x="' + (dx + dw / 2) + '" y="' + (dy + 24) + '" text-anchor="middle" class="hnum" fill="' + nc + '">' + o.num + '</text>';
    s += '<path d="M' + (dx + 5) + ' ' + (dy + 31) + 'h' + (dw - 10) + 'v10h' + (-(dw - 10)) + 'z" fill="none" stroke="' + nc + '" stroke-opacity=".35" stroke-width="1.1"/><circle cx="' + (dx + dw - 3.4) + '" cy="' + (dy + 27.6) + '" r="1.5" fill="' + (o.soft ? '#17161a' : '#ffd23f') + '"/>';
    /* light over the door, on when the house is picked */
    s += '<path class="glow" d="M' + (dx + 2) + ' ' + (dy - 2.4) + 'h' + (dw - 4) + 'l-5 -8h' + (-(dw - 14)) + 'z"/>';
    /* walk, bushes, yard sign */
    s += '<path d="M' + (dx + 3) + ' ' + G + 'h' + (dw - 6) + 'l5 12h' + (-(dw + 4)) + 'z" fill="#e9dfcf"/>';
    if (st === 'garage') s += '<path d="M69 ' + G + 'h37l5 12h-46z" fill="#d9cfbf"/>' + bush(8, 113, 1, '#2f7436');
    else s += bush(dx > 46 ? 18 : 12, 113, 1.15, '#2f7436') + bush(84, 113, 1.1, '#2f7436');
    s += '<path d="M' + (st === 'garage' ? 19 : 104) + ' 121v-9" stroke="#fffaf2" stroke-width="1.6"/>' + ball(st === 'garage' ? 19 : 104, 107, 6.2, o.soft);
    return s;
  }
  function house(o, cls) { return '<svg class="house ' + (cls || '') + '" viewBox="0 0 120 124" aria-hidden="true" focusable="false">' + houseBody(o) + '</svg>'; }

  /* hand painted letters (Rubik Mono One, SIL Open Font License), one letter to a cell */
  var G = {"B":[446,"M806 220Q806 0 524 0H112Q101 0 93 8Q85 16 85 27V673Q85 684 93 692Q101 700 112 700H514Q656 700 724 648Q791 597 791 493V490Q791 442 765 408Q739 374 711 365Q750 353 778 312Q806 272 806 220ZM345 270V172H490Q513 172 524 188Q536 203 536 222V223Q536 242 524 256Q511 270 490 270ZM479 528H345V437H479Q499 437 510 452Q520 466 520 484Q520 502 510 515Q499 528 479 528Z"],"R":[458,"M822 31Q824 27 824 20Q824 13 818 6Q811 0 802 0H575Q545 0 533 25L445 223H361V27Q361 16 353 8Q345 0 334 0H118Q107 0 99 8Q91 16 91 27V673Q91 684 99 692Q107 700 118 700H507Q644 700 724 635Q804 570 804 458Q804 322 699 261ZM361 514V408H486Q508 408 520 422Q532 437 532 459Q532 481 520 498Q509 514 486 514Z"],"I":[425,"M742 495H561V205H742Q753 205 761 197Q769 189 769 178V27Q769 16 761 8Q753 0 742 0H108Q97 0 89 8Q81 16 81 27V178Q81 189 89 197Q97 205 108 205H291V495H108Q97 495 89 503Q81 511 81 522V673Q81 684 89 692Q97 700 108 700H742Q753 700 761 692Q769 684 769 673V522Q769 511 761 503Q753 495 742 495Z"],"C":[434,"M333 430V270Q333 229 360 207Q388 185 432 185Q477 185 497 199Q517 213 530 240Q544 267 566 267H782Q791 267 798 260Q804 254 804 245Q804 152 716 75Q672 37 599 14Q526 -10 427 -10Q328 -10 246 20Q165 51 114 120Q63 190 63 291V409Q63 510 114 580Q210 710 435 710Q526 710 599 686Q672 663 716 625Q804 548 804 455Q804 446 798 440Q791 433 782 433H566Q544 433 530 460Q517 487 497 501Q477 515 432 515Q388 515 360 493Q333 471 333 430Z"],"K":[467,"M838 35Q842 29 842 21Q842 13 836 6Q829 0 820 0H562Q539 0 526 16L352 231V27Q352 16 344 8Q336 0 325 0H119Q108 0 100 8Q92 16 92 27V673Q92 684 100 692Q108 700 119 700H325Q336 700 344 692Q352 684 352 673V485L510 683Q525 700 547 700H788Q797 700 804 694Q810 687 810 678Q810 670 805 664L568 375Z"],"T":[425,"M80 700H770Q781 700 789 692Q797 684 797 673V512Q797 501 789 493Q781 485 770 485H555V27Q555 16 547 8Q539 0 528 0H322Q311 0 303 8Q295 16 295 27V485H80Q69 485 61 493Q53 501 53 512V673Q53 684 61 692Q69 700 80 700Z"],"Y":[425,"M582 700H791Q800 700 806 694Q813 687 813 680Q813 673 810 667L558 250V27Q558 16 550 8Q542 0 531 0H318Q307 0 299 8Q291 16 291 27V250L40 667Q37 673 37 680Q37 687 44 694Q50 700 59 700H270Q298 700 311 677L424 479L540 675Q555 700 582 700Z"],"L":[459,"M410 205H751Q762 205 770 197Q778 189 778 178V27Q778 16 770 8Q762 0 751 0H167Q156 0 148 8Q140 16 140 27V673Q140 684 148 692Q156 700 167 700H383Q394 700 402 692Q410 684 410 673Z"],"A":[428,"M236 0H47Q38 0 32 6Q25 13 25 19Q25 25 26 28L244 667Q253 700 289 700H567Q603 700 612 667L830 28Q831 25 831 19Q831 13 824 6Q818 0 809 0H620Q588 0 575 34L550 104H306L281 34Q268 0 236 0ZM499 299 428 507 357 299Z"],"S":[422,"M62 203Q62 225 85 225H290Q311 225 324 212Q352 185 421 185Q516 185 516 214Q516 232 486 242Q456 253 367 263Q84 297 84 480Q84 583 175 646Q266 710 418 710Q571 710 665 644Q759 577 759 503Q759 493 752 487Q746 481 735 481H520Q502 481 489 493Q465 515 417 515Q350 515 350 487Q350 472 376 464Q402 455 480 446Q644 427 714 376Q783 324 783 221Q783 118 682 54Q581 -10 414 -10Q247 -10 154 52Q62 113 62 203Z"]};
  function word(str, x, y, cell, cap, fill) {
    var k = cap / 700, out = '';
    for (var i = 0; i < str.length; i++) { var g = G[str[i]]; if (!g) continue; out += '<path transform="translate(' + (x + i * cell + cell / 2 - g[0] * k).toFixed(2) + ' ' + (y + cap) + ') scale(' + k.toFixed(5) + ' ' + (-k).toFixed(5) + ')" d="' + g[1] + '"/>'; }
    return '<g fill="' + fill + '">' + out + '</g>';
  }
  /* a few worn spots, so the sign looks like it has seen some summers */
  function wear(x, y, w, h, n, seed, color) {
    var r = rnd(seed), s = '';
    for (var i = 0; i < n; i++) { var cx = x + r() * w, cy = y + r() * h, a = .5 + r() * 1.3; s += '<path d="M' + cx.toFixed(1) + ' ' + cy.toFixed(1) + 'l' + (a * 1.8).toFixed(1) + ' ' + (-a * .5).toFixed(1) + 'l' + (a * 1.1).toFixed(1) + ' ' + (a * .8).toFixed(1) + 'l' + (-a * 1.4).toFixed(1) + ' ' + (a * .7).toFixed(1) + 'z"/>'; }
    return '<g fill="' + color + '">' + s + '</g>';
  }
  function shadows(x, y, w, list) { return '<g fill="#2c251d" opacity=".38">' + list.map(function (p) { return '<ellipse cx="' + (x + p[0] * w) + '" cy="' + (y + p[1] * w) + '" rx="' + (p[2] * w) + '" ry="' + (p[2] * w * .2) + '"/>'; }).join('') + '</g>'; }
  var FEET = [[.165, .69, .055], [.065, .655, .06], [.25, .705, .06], [.315, .662, .055], [.426, .705, .06], [.49, .685, .05], [.616, .692, .055], [.7, .716, .055], [.778, .716, .055], [.86, .69, .06], [.94, .645, .045], [.565, .617, .04]];

  /* the big black garage door the team stands in front of */
  function bay(x, y, w, h, bottom, cols) {
    var s = '<rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 7) + '" fill="#fffaf2"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#232227"/>', cw = w / cols, rh = h / 4, i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < cols; j++) s += '<rect x="' + (x + j * cw + 6).toFixed(1) + '" y="' + (y + i * rh + 6).toFixed(1) + '" width="' + (cw - 12).toFixed(1) + '" height="' + (rh - 12).toFixed(1) + '" fill="none" stroke="#3d3b43" stroke-width="2"/>';
    for (i = 1; i < 4; i++) s += '<path d="M' + x + ' ' + (y + i * rh).toFixed(1) + 'h' + w + '" stroke="#141317" stroke-width="2"/>';
    return s + '<path d="M' + (x + 2) + ' ' + (y + h) + 'h' + (w - 4) + 'L' + (x + w + 26) + ' ' + bottom + 'H' + (x - 26) + 'Z" fill="#ddd2c1"/><path d="M' + (x + 2) + ' ' + (y + h) + 'h' + (w - 4) + 'v4h' + (4 - w) + 'z" fill="#b9ac98"/>';
  }
  function next(o, x, w, base) { return '<svg x="' + x + '" y="' + (base - w * 1.0333 * .91) + '" width="' + w + '" height="' + (w * 1.0333) + '" viewBox="0 0 120 124">' + houseBody(o) + '</svg>'; }

  /* first screen, phone: one tall brick house with the club name painted on it. Neighbors and lawn run past the edges for short screens. */
  function wallPhone(alt, L, R) {
    var W = 390, H = 514, c = 13.5, y0 = 90, t = 344;
    return '<svg class="scene scene-p" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax meet" role="img" aria-label="' + alt + '"><defs>' + pattern('wp', 'red', 39, c, 2, 6, 10, 23, -1, y0) + mortar('wpm', 39, c, 2, '#8d1420', -1, y0) + '</defs>' +
      '<rect x="-900" y="446" width="2190" height="' + (H - 446) + '" fill="#4f9a4c"/>' + next(L, -196, 180, 474) + next(R, 406, 180, 474) +
      '<path d="M14 462V88L195 12L376 88V462Z" fill="url(#wp)"/>' +
      '<path d="M-6 96L195 8L396 96" fill="none" stroke="#2e2c33" stroke-width="15"/><path d="M-2 105L195 20L392 105" fill="none" stroke="#fffaf2" stroke-width="4"/>' +
      '<image href="img/bc-white.webp" x="175.5" y="31" width="39" height="56.9"/>' +
      word('BRICK', 35, y0 + 3, 64, 48, '#fff3e2') + word('CITY', 35, y0 + 57, 64, 48, '#fff3e2') + word('BLAST', 35, y0 + 111, 64, 48, '#fff3e2') + ball(323, y0 + 81, 24, false) +
      '<rect x="30" y="' + y0 + '" width="330" height="162" fill="url(#wpm)" opacity=".4"/>' + wear(36, y0 + 4, 318, 156, 60, 99, '#b01a28') +
      '<rect x="14" y="454" width="362" height="8" fill="#6f101a"/>' + bay(32, 267, 326, 193, H, 4) + shadows(23, 257, t, FEET) +
      '<image href="img/cut-rings.webp" x="23" y="257" width="' + t + '" height="' + (t * .7255).toFixed(1) + '"/></svg>';
  }
  /* first screen, wide: the same wall, laid long, with neighbors on both sides */
  function wallWide(alt, L, R) {
    var W = 1280, H = 640, c = 16, y0 = 152, t = 486;
    return '<svg class="scene scene-w" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" role="img" aria-label="' + alt + '"><defs>' + pattern('ww', 'red', 46, c, 2.4, 6, 10, 23, 2, y0) + mortar('wwm', 46, c, 2.4, '#8d1420', 2, y0) + '</defs>' +
      '<rect y="528" width="' + W + '" height="112" fill="#4f9a4c"/>' + next(L, -72, 268, 560) + next(R, 1084, 268, 560) +
      '<path d="M118 540V142L640 22L1162 142V540Z" fill="url(#ww)"/><path d="M82 152L640 20L1198 152" fill="none" stroke="#2e2c33" stroke-width="19"/><path d="M88 163L640 34L1192 163" fill="none" stroke="#fffaf2" stroke-width="5"/>' +
      '<image href="img/bc-white.webp" x="608" y="48" width="64" height="93.4"/>' +
      word('BRICK', 150, y0 + 5, 98, 78, '#fff3e2') + ball(150 + 98 * 5.5, y0 + 44, 38, false) + word('CITY', 150 + 98 * 6, y0 + 5, 98, 78, '#fff3e2') + word('BLAST', 150, y0 + 101, 98, 78, '#fff3e2') +
      '<rect x="140" y="' + y0 + '" width="1000" height="192" fill="url(#wwm)" opacity=".4"/>' + wear(150, y0 + 6, 980, 180, 130, 99, '#b01a28') +
      '<rect x="118" y="530" width="1044" height="10" fill="#6f101a"/>' + bay(662, 274, 466, 264, H, 5) + shadows(652, 262, t, FEET) +
      '<image href="img/cut-rings.webp" x="652" y="262" width="' + t + '" height="' + (t * .7255).toFixed(1) + '"/></svg>';
  }

  /* one thing on the wall or the lawn of every inside page. 180 x 130, ground at 112. */
  function txt(x, y, size, fill, str, more) { return '<text x="' + x + '" y="' + y + '" font-family="Rubik, sans-serif" font-weight="800" font-size="' + size + '" text-anchor="middle" fill="' + fill + '"' + (more || '') + '>' + str + '</text>'; }
  function lines(x, y, w, n, gap, c) { var s = ''; for (var i = 0; i < n; i++) s += '<path d="M' + x + ' ' + (y + i * gap) + 'h' + (i === n - 1 ? w * .6 : w) + '" stroke="' + c + '" stroke-width="3"/>'; return s; }
  function banner(x, bg, fg, str, sub) { return '<path d="M' + x + ' 16h50v90l-25 -14l-25 14z" fill="' + bg + '"/><path d="M' + (x + 5) + ' 21h40" stroke="' + fg + '" stroke-width="2"/>' + txt(x + 25, 58, 23, fg, str) + txt(x + 25, 77, 12.5, fg, sub); }
  var THINGS = {
    calendar: function (o) {
      return '<circle cx="90" cy="9" r="3.4" fill="#17161a"/><path d="M90 9L58 24M90 9L122 24" stroke="#17161a" stroke-width="2" fill="none"/><path d="M44 27h96v88H44z" fill="#d9cdbb"/><path d="M40 23h96v88H40z" fill="#fffdf9"/><path d="M40 23h96v26H40z" fill="#17161a"/>' + txt(88, 42.5, 17, '#fff', o[0]) + txt(88, 95, 50, '#bc1c2c', o[1]) + '<path d="M136 97v14h-14z" fill="#d9cdbb"/>';
    },
    banners: function () {
      return '<path d="M6 14h168" stroke="#e9c27c" stroke-width="5" stroke-linecap="round"/>' + banner(10, '#17161a', '#fff3e2', '4-0', '13U') + banner(65, '#ffd23f', '#17161a', '1ST', '8U') + banner(120, '#17161a', '#fff3e2', '5-0', '18U');
    },
    yardsign: function () {
      return '<path d="M48 70v56M132 70v56" stroke="#fffaf2" stroke-width="6"/><rect x="14" y="10" width="152" height="80" rx="3" fill="#fffdf9"/><rect x="20" y="16" width="140" height="68" fill="none" stroke="#bc1c2c" stroke-width="4"/>' + txt(90, 46, 25, '#17161a', 'KNOCK') + txt(90, 73, 25, '#bc1c2c', 'KNOCK') + bush(134, 122, 1.3, '#2f7436');
    },
    clipboard: function () {
      return '<g transform="rotate(4 90 62)"><rect x="46" y="10" width="88" height="106" rx="5" fill="#a8703d"/><rect x="53" y="22" width="74" height="88" fill="#fffdf9"/><path d="M72 8h36v14H72z" fill="#17161a"/><circle cx="90" cy="9" r="6" fill="none" stroke="#17161a" stroke-width="4"/>' + lines(62, 38, 56, 5, 9, '#cfc3b1') + '<path d="M62 96c8 -12 10 4 16 -4s8 4 14 -3 10 2 16 -2" fill="none" stroke="#274a86" stroke-width="2.6"/><path d="M62 101h50" stroke="#17161a" stroke-width="1.6"/></g><path d="M118 84l34 -36 7 6 -34 36 -10 4z" fill="#ffd23f"/><path d="M115 94l3 -10 7 6z" fill="#17161a"/>';
    },
    school: function () {
      return '<circle cx="90" cy="17" r="15" fill="#fffaf2"/><circle cx="90" cy="17" r="12" fill="#fffdf9" stroke="#17161a" stroke-width="2"/><path d="M90 17V9M90 17l6 4" stroke="#17161a" stroke-width="2.4" stroke-linecap="round"/><path d="M36 38h108v76H36z" fill="#fffaf2"/><path d="M42 44h96v13H42z" class="lite"/><path d="M42 60h46.500v54H42zM91.500 60H138v54H91.500z" fill="#17161a"/><path d="M48 66h14v20H48zM68 66h14v20H68zM98 66h14v20H98zM118 66h14v20h-14z" class="lite"/><path d="M83 92v9M97 92v9" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/><path d="M28 114h124v7H28z" fill="#ddd2c1"/><path d="M20 121h140v9H20z" fill="#c9bca7"/>';
    },
    ladder: function () {
      var s = '<path d="M62 126L88 4M96 126L114 4" stroke="#e2b26a" stroke-width="6" stroke-linecap="round"/>'; for (var i = 0; i < 7; i++) { var y = 112 - i * 15.500, k = (126 - y) / 122; s += '<path d="M' + (62 + 26 * k) + ' ' + y + 'L' + (96 + 18 * k) + ' ' + y + '" stroke="#c8944c" stroke-width="5"/>'; }
      return s + '<path d="M126 86h38l-4 38h-30z" fill="#cfd3d8"/><path d="M125 84h40v7c-5 0 -5 12 -10 12s-4 -9 -9 -9 -3 16 -8 16 -4 -19 -13 -19z" fill="#fff3e2"/><path d="M128 86c2 -26 32 -26 34 0" fill="none" stroke="#17161a" stroke-width="2"/><path d="M150 84L164 52" stroke="#a8703d" stroke-width="6" stroke-linecap="round"/><path d="M12 20h34v12H12z" fill="#fff3e2" opacity=".92"/><path d="M12 36h26v12H12z" fill="#fff3e2" opacity=".92"/><path d="M12 52h40v12H12z" fill="#fff3e2" opacity=".92"/>';
    },
    door: function () {
      return '<path class="lampglow" d="M66 14h48l14 -12H52z"/><path d="M58 14h64v100H58z" fill="#fffaf2"/><path d="M64 20h52v94H64z" fill="#17161a"/><path d="M71 80h38v24H71z" fill="none" stroke="#55525c" stroke-width="2"/><image href="img/bc-white.webp" x="77" y="28" width="26" height="38"/><circle cx="110" cy="72" r="3" fill="#ffd23f"/><path d="M48 114h84l10 14H38z" fill="#ddd2c1"/><path d="M60 117h60l5 9H55z" fill="#a8703d"/>' + bush(18, 122, 1.8, '#2f7436') + bush(132, 122, 1.8, '#2f7436');
    },
    paper: function () {
      return '<g transform="rotate(-5 90 66)"><path d="M24 22h132v96H24z" fill="#d9cdbb"/><path d="M20 18h132v96H20z" fill="#fffdf9"/>' + txt(86, 41, 24, '#17161a', 'BLAST NEWS', ' textLength="116" lengthAdjust="spacingAndGlyphs"') + '<path d="M28 48h116" stroke="#17161a" stroke-width="2.500"/><path d="M28 55h56v36H28z" fill="#bc1c2c"/>' + lines(92, 58, 52, 4, 9, '#cfc3b1') + lines(28, 99, 116, 2, 8, '#cfc3b1') + '</g>' + ball(56, 73, 13, false);
    },
    mailbox: function () {
      return '<path d="M84 74h13v54H84z" fill="#fffaf2"/><path d="M36 76V44c0 -30 40 -30 40 0v32z" fill="#17161a"/><path d="M56 21h64c26 0 26 23 26 23v32H76V44c0 -16 -10 -23 -20 -23z" fill="#2e2c33"/><path d="M42 72V45c0 -20 28 -20 28 0v27z" fill="#46434c"/><circle cx="56" cy="52" r="3.500" fill="#ffd23f"/><path d="M128 56V18h19v13h-13v25z" fill="#ffd23f"/><path d="M30 76h120v6H30z" fill="#fffaf2"/>' + txt(101, 65, 18, '#fffaf2', 'BLAST', ' textLength="42" lengthAdjust="spacingAndGlyphs"') + bush(96, 124, 1.4, '#2f7436') + bush(58, 124, 1.2, '#3a8442');
    }
  };
  function thing(name, o) { return '<svg class="thing thing-' + name + '" viewBox="0 0 180 130" aria-hidden="true" focusable="false">' + THINGS[name](o) + '</svg>'; }

  return { defs: defs, house: house, houseBody: houseBody, tile: tile, ball: ball, wallPhone: wallPhone, wallWide: wallWide, word: word, thing: thing, TONES: TONES };
})();
if (typeof module !== 'undefined') module.exports = BCB_ART;
