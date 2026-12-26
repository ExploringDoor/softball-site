/* The same cart from the other sides. Same units, same paint as js/cart.js.
   ptcRear    from behind, for the team pages and the phone number
   ptcFront   nose out, parked (about us)
   ptcHood    the front end from above, roof off (teams). ptcTail closes it.
   ptcMini    a whole small cart from above (season)
   ptcCharger the post with the cable (season, 404)
   ptcDash    the view from the driver's seat (contact)
   ptcHoop    the one free throw (fall league) */
(function () {
  function svg(vb, s, cls) { return '<svg class="cart ' + (cls || '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + s + '</svg>'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function p(c, d) { return '<path class="' + c + '" d="' + d + '"/>'; }
  function r(c, x, y, w, h, rx) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '"/>'; }
  var ROOF = 'M14 38L25 12Q28 4 37 4H338Q347 4 350 12L361 38Q363 48 353 48H22Q12 48 14 38Z', ROOFTOP = 'M22 19L25 12Q28 4 37 4H338Q347 4 350 12L353 19Z';
  function tire(x) { return r('dk', x, 226, 50, 114, 12) + p('tread', 'M' + (x + 8) + ' 314h34M' + (x + 8) + ' 324h34'); }

  /* plate: the big word. top: small line over it. back: words on the seat back (string or two). prizes: names of drawings standing on the deck */
  window.ptcRear = function (o) {
    var s = tire(24) + tire(301), n = (o.prizes || []).length, i;
    s += p('ct-post', 'M58 46V216M317 46V216') + r('wt', 82, 112, 211, 40, 16).replace('wt', 'sk') + r('dk', 74, 126, 227, 92, 12);
    if (o.back) o.back.forEach(function (t, k) { s += '<text class="rear-back" x="187.5" y="' + (o.back.length > 1 ? 162 + k * 32 : 182) + '">' + esc(t) + '</text>'; });
    for (i = 0; i < n; i++) s += '<g class="ct-cup" transform="translate(' + (n === 1 ? 187.5 : n === 2 ? 135 + i * 105 : 103 + i * 84.5) + ' 216)">' + ptcPrize[o.prizes[i]]() + '</g>';
    s += p('wt', 'M10 296V240Q10 216 34 216H341Q365 216 365 240V296H10Z') + p('ct-under', 'M22 219Q27 216 34 216H341Q348 216 353 219.5Z');
    s += r('sk', 22, 238, 26, 40, 6) + r('lt', 22, 262, 26, 16, 0) + r('sk', 327, 238, 26, 40, 6) + r('lt', 327, 262, 26, 16, 0);
    s += r('dk', 62, 296, 251, 20, 6);
    var w = o.wide ? 250 : 196, x = 187.5 - w / 2;
    s += r('wt', x - 1, 225, w + 2, 84, 10) + '<rect class="pl" x="' + (x + 3) + '" y="229" width="' + (w - 6) + '" height="76" rx="7"/>' +
      '<circle class="dk" cx="' + (x + 15) + '" cy="241" r="3"/><circle class="dk" cx="' + (x + w - 15) + '" cy="241" r="3"/>' +
      '<text class="rear-top" x="187.5" y="246">' + esc(o.top || 'PEACHTREE CITY') + '</text><text class="rear-plate" style="font-size:' + (o.size || 54) + 'px" x="187.5" y="' + (o.size ? 283 : 293) + '">' + esc(o.plate) + '</text>';
    s += p('ct-roof', ROOF) + p('ct-roof-top', ROOFTOP) + '<text class="rear-roof" x="187.5" y="40">' + esc(o.roof || 'PEACHTREE CITY SELECT') + '</text>';
    return svg('0 0 375 340', s, 'rear');
  };

  window.ptcFront = function () {
    var s = tire(24) + tire(301);
    s += r('dk', 82, 116, 211, 96, 12) + r('sk', 90, 108, 195, 74, 14);                                                     // the seat, seen through the glass
    s += '<g transform="rotate(-8 238 178)"><ellipse class="wheelring" cx="238" cy="178" rx="33" ry="30"/></g>' + '<g transform="translate(238 160) scale(1.75)">' + ptcBall + '</g>';
    s += p('ct-post', 'M54 46L44 208M321 46L331 208') + p('glassline', 'M61 50L52 206M314 50L323 206') + p('ct-post', 'M50 128H325');
    s += p('wt', 'M10 296V262Q10 206 60 200H315Q365 206 365 262V296H10Z') + p('ct-under', 'M40 206Q48 201.500 60 200H315Q327 201.500 335 206Z');
    s += p('sk', 'M22 268Q20 236 46 226Q66 236 62 262Q46 278 22 268Z') + p('sk', 'M353 268Q355 236 329 226Q309 236 313 262Q329 278 353 268Z');
    s += r('dk', 62, 290, 251, 26, 8) + '<text class="front-ptc" x="187.500" y="266">PTC</text>';
    s += p('ct-roof', ROOF) + p('ct-roof-top', ROOFTOP) + '<text class="rear-roof" x="187.5" y="40">PEACHTREE CITY SELECT</text>';
    return svg('0 0 375 340', s, 'rear');
  };

  // The front end from above. side: true lays it down for a computer (the cart drives left, the words stay upright).
  window.ptcHood = function (side) {
    var s = r('dk', 92, 0, 159, 24, 9) + r('dk', -7, 56, 24, 60, 9) + r('dk', 326, 56, 24, 60, 9);
    s += p('wt', 'M0 190V84Q2 26 74 12Q171 0 269 12Q341 26 343 84V190Z');
    s += p('sk', 'M24 62Q32 36 62 28Q70 44 58 56Q42 68 24 62Z') + p('sk', 'M319 62Q311 36 281 28Q273 44 285 56Q301 68 319 62Z');
    s += p('ct-under', 'M40 92Q171 70 303 92L306 100Q171 80 37 100Z');
    s += r('dk', 14, 118, 315, 80) + p('glassline', 'M12 113Q171 95 331 113') + p('hoodedge', 'M12 119Q171 101 331 119');
    s += '<g class="hoodwheel"><circle cx="92" cy="156" r="27"/><path d="M65 156H119M92 156V183"/></g><g class="hub" transform="translate(92 156) scale(.88)">' + ptcBall + '</g>';
    s += side ? '<g transform="rotate(90 171.500 52)"><text class="hood-ptc" style="font-size:27px" x="169" y="62">PTC</text></g>' : '<text class="hood-ptc" x="171.500" y="68">PTC</text>';
    return side ? svg('0 0 190 343', '<g transform="translate(0 343) rotate(-90)">' + s + '</g>', 'hood') : svg('0 0 343 190', s, 'hood');
  };
  window.ptcTail = function (side) {
    var s = r('dk', 60, 12, 223, 20, 7) + p('wt', 'M0 0H343V4Q343 24 322 24H21Q0 24 0 4Z') + r('sk', 14, 8, 34, 9, 3) + r('sk', 295, 8, 34, 9, 3);
    return side ? svg('0 0 32 343', '<g transform="translate(0 343) rotate(-90)">' + s + '</g>', 'hood') : svg('0 0 343 32', s, 'hood');
  };

  // a small cart from above, driving up
  window.ptcMini = function () {
    var s = r('dk', 0, 16, 8, 18, 3) + r('dk', 48, 16, 8, 18, 3) + r('dk', 0, 78, 8, 18, 3) + r('dk', 48, 78, 8, 18, 3) + r('dk', 14, 0, 28, 6, 3);
    s += p('wt', 'M4 104V22Q5 5 28 3Q51 5 52 22V104Q52 108 48 108H8Q4 108 4 104Z') + r('dk', 9, 31, 38, 71, 3) + p('glassline s', 'M8 29Q28 23 48 29');
    s += r('sk', 11, 48, 34, 16, 5) + r('wt', 11, 65, 34, 5) + r('sk', 11, 80, 34, 16, 5) + r('wt', 11, 97, 34, 5);
    s += '<g transform="translate(19 55) scale(.4)">' + ptcBall + '</g>';
    return svg('0 0 56 108', s, 'mini');
  };

  // charging post, cable leaves to the left
  window.ptcCharger = function (len) {
    len = len || 90;
    return svg('0 0 ' + (len + 66) + ' 150', p('cable', 'M' + (len + 12) + ' 66C' + (len - 10) + ' 66 ' + (len - 6) + ' 138 ' + (len - 34) + ' 138H26Q8 138 4 120') + r('dk', len + 24, 60, 14, 84) + r('dk', len + 8, 140, 46, 10, 3) + r('dk', len + 2, 0, 58, 84, 8) + r('wt', len + 9, 7, 44, 70, 4) +
      p('sk', 'M' + (len + 35) + ' 16L' + (len + 18) + ' 46H' + (len + 29) + 'L' + (len + 25) + ' 68L' + (len + 44) + ' 36H' + (len + 32) + 'Z'), 'charger');
  };

  window.ptcDash = function () {
    var s = r('air', 0, 0, 375, 230) + p('ground', 'M0 128Q90 112 187 118Q300 124 375 110V260H0Z') + p('lane-x', 'M176 117L198 118L330 300H20Z');
    // the tree and the water tower are the ones on the crest
    s += p('dk', 'M306 116V86L300 80Q297 66 312 62Q327 66 324 80L318 86V115H314V88H310V116Z') + p('dk', 'M66 122Q68 104 62 96Q44 98 42 84Q30 76 42 66Q42 50 60 52Q70 38 86 48Q104 46 104 62Q118 70 106 82Q104 96 84 94Q78 104 80 121Z');
    s += p('ct-post', 'M8 0L0 208M367 0L375 208').replace('ct-post', 'pillar') + r('wt', -6, 0, 387, 16) + r('ct-under', -6, 12, 387, 5);
    s += p('dk', 'M0 330V222Q90 196 187 196T375 222V330Z') + p('dashline', 'M0 222Q90 196 187 196T375 222');
    return svg('0 0 375 330', s, 'dash') ;
  };
  window.ptcSteer = function () {
    return svg('0 0 260 260', '<circle class="sr" cx="130" cy="130" r="112"/><path class="ss" d="M18 130H242M130 130V242"/><circle class="wt" cx="130" cy="130" r="58"/><g transform="translate(130 130) scale(2.9)">' + ptcBall + '</g>', 'steer');
  };

  // backboard, rim, net and the ball on the line. ptcShooter makes the ball fly.
  window.ptcHoop = function () {
    var s = r('dk', 181, 128, 13, 172) + r('dk', 150, 291, 75, 12, 3) + r('wt', 72, 6, 231, 128, 4) + '<rect class="sq" x="77" y="11" width="221" height="118" rx="2"/><rect class="sq" x="146" y="54" width="83" height="58"/>';
    s += '<g class="shot-under"></g>';
    s += p('net', 'M150 122L163 178M164 123L170 178M178 124L181 178M197 124L194 178M211 123L205 178M225 122L212 178M152 134L223 134M157 150H218M161 166H214') + p('rim', 'M146 121H229');
    return svg('0 0 375 300', s + '<g class="shot-over"></g>', 'hoop');
  };

  /* Puts the hoop in a box and returns shoot(points). score and call are the boxes that change. */
  window.ptcShooter = function (hoop, score, call, SAY) {
    hoop.innerHTML = ptcHoop();
    var still = matchMedia('(prefers-reduced-motion: reduce)'), under = hoop.querySelector('.shot-under'), over = hoop.querySelector('.shot-over'), net = hoop.querySelector('.net'), pts = 0, fly = [];
    var at = function (y, z) { return 'translate(187.5px,' + y + 'px) scale(' + z + ')'; }, rest = at(262, 1.5);
    over.innerHTML = under.innerHTML = '<g class="fly" style="transform:' + rest + '">' + ptcBall + '</g>'; under.firstChild.style.opacity = 0;
    return function (w) {
      var a = over.firstChild, b = under.firstChild; fly.forEach(function (x) { x.cancel(); }); fly = [];
      pts = (pts + (w === '2' ? 2 : 3)) % 100; score.textContent = (pts < 10 ? '0' : '') + pts; if (call) call.textContent = SAY[w];
      if (still.matches || !a.animate) return;
      // up in front of the board, then down behind the rim and through the net, then back on the line
      var up = [], i, q, U = 640, DN = 420, ALL = U + DN + 60;
      for (i = 0; i <= 12; i++) { q = i / 12; up.push({ offset: q * U / ALL, opacity: 1, transform: at((262 - 196 * (1 - (1 - q) * (1 - q))).toFixed(1), (1.5 - .5 * q).toFixed(3)) }); }
      up.push({ offset: U / ALL + .001, opacity: 0, transform: at(66, 1) }, { offset: .998, opacity: 0, transform: rest }, { offset: 1, opacity: 1, transform: rest });
      fly.push(a.animate(up, { duration: ALL }));
      fly.push(b.animate([{ opacity: 1, transform: at(66, 1), easing: 'cubic-bezier(.5,0,.9,.6)' }, { opacity: 1, transform: at(262, 1.35) }], { duration: DN, delay: U }));
      fly.push(net.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.2)' }, { transform: 'scaleY(1)' }], { duration: 320, delay: U + 120 }));
    };
  };

  // the rack at the very back: a long deck that runs off the left edge
  window.ptcDeck = function (words) {
    var wh = [150, 985, 1160], d = 'M-900 6H1262Q1272 6 1272 16V60Q1272 66 1266 66';
    wh.slice().reverse().forEach(function (c) { d += 'H' + (c + 30) + 'A32 32 0 0 0 ' + (c - 30) + ' 66'; });
    return svg('0 0 1280 105', p('wt', d + 'H-900Z') + r('ct-under', -900, 6, 2166, 4) + wh.map(function (c) { return ptcWheel(c, 78); }).join('') + '<text class="ct-roof-text" x="922" y="35" style="font-size:22px">' + esc(words) + '</text>', 'deckcart').replace('viewBox', 'preserveAspectRatio="xMaxYMax slice" viewBox');
  };
  // the front of the picture cart: nose, windshield, wheel and the ball. The pictures ride behind it.
  window.ptcNose = function () {
    var s = p('ct-glass', 'M58 236L84 34') + p('ct-post', 'M64 238L90 34') + p('ct-column', 'M70 250L112 226') + p('ct-steer', 'M100 196L126 246') + '<g transform="translate(140 216) scale(1.5)">' + ptcBall + '</g>';
    s += p('wt', 'M2 330C-3 296 4 262 26 250C38 243 52 238 66 236H72Q80 236 81 244L86 298H181V360H112A32 32 0 0 0 48 360H8Q3 360 2 330Z') + p('dk', 'M0 330H20L17 360H8Q3 360 2 345Z') + p('ct-lamp', 'M7 276q9 -14 22 -17q3 12 -5 18q-8 5 -17 -1z') + '<text class="ct-hood" x="36" y="284">PTC</text>';
    s += ptcWheel(80, 373) + p('ct-roof', 'M42 27L53 6.4Q57 0 66 0H181V34H48Q39 34 42 27Z') + p('ct-roof-top', 'M53 6.4Q57 0 66 0H181V6.4Z');
    return svg('0 0 180 400', s, 'nosecart');
  };
  window.ptcWheels = function () { return svg('0 0 64 64', '<circle class="wt" cx="32" cy="32" r="32"/>' + ptcWheel(32, 34), 'carwheel'); };

  // the 2026 jersey, white with royal lines.
  window.ptcJersey = function () {
    return svg('0 0 150 170', p('wt', 'M46 6L30 12Q34 44 12 62L18 164H132L138 62Q116 44 120 12L104 6Q100 34 75 34T46 6Z') + p('jl', 'M46 6Q50 34 75 34T104 6M30 12Q34 44 12 62M120 12Q116 44 138 62M26 74L31 164M34 72L39 164M124 74L119 164M116 72L111 164') + '<text class="jt" x="75" y="76">PEACHTREE</text>', 'jersey');
  };
})();
