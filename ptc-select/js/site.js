/* Header, menu, footer and the long cart. Plain script, no build step. */
(function () {
  var D = window.PTC, $ = function (s, r) { return (r || document).querySelector(s); };
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var TRY = {
    jan10: 'January 10, ' + D.tryout.time + ', free',
    dec20: 'Was December 20. Ask us anyway.',
    dec13: 'Was December 13. Ask us anyway.',
    nov8: 'Was November 8. Ask us anyway.',
    ask: 'No date set. Ask us.'
  };
  var UP = document.body.dataset.page === '404' ? '/' : '';            // the 404 can turn up at any address
  window.ptcTry = TRY;

  /* ----- the phone's back button closes what is open (the menu, a big picture) instead of leaving the page ----- */
  window.ptcLayer = (function () {
    var shut = null, wait = false;                                                     // wait: our own step back is still on its way
    var step = function () { history.pushState({ layer: 1 }, ''); };
    addEventListener('popstate', function () { if (wait) { wait = false; if (shut) step(); return; } if (shut) { var f = shut; shut = null; f(); } });
    addEventListener('pageshow', function (e) { if (e.persisted && !$('#menu').hidden) { shut = null; wait = false; toggle(false); } });
    return {
      open: function (f) { shut = f; if (!wait) step(); },
      close: function () { if (!shut) return; var f = shut; shut = null; f(); if (!wait) { wait = true; history.back(); } },
      go: function (url) { shut = null; location.replace(url); }                       // the new page takes the place of the open menu
    };
  })();
  window.ptcPrizes = function (to) {
    return D.weekend.results.filter(function (r) { return r[4]; }).map(function (r) { return { t: r[0] + ' ' + r[1], p: r[3], k: r[4], href: to + r[4], name: 'See the picture: ' + r[0] + ' grade ' + r[1] + ', champions' }; });
  };

  /* ----- menu ----- */
  var mb = $('.menu-btn');
  if (mb) {
    var m = document.createElement('div');
    m.id = 'menu'; m.className = 'menu'; m.hidden = true;
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Menu');
    m.innerHTML = '<button class="plate menu-btn" type="button">Close</button><nav>' + D.menu.map(function (l) { return '<a href="' + UP + l[1] + '">' + l[0] + '</a>'; }).join('') + '</nav><a class="menu-crest" href="' + UP + 'index.html" tabindex="-1" aria-hidden="true"><img src="' + UP + 'img/crest-mid.webp" width="320" height="296" alt=""></a>' +
      '<div class="menu-cart">' + ptcCart(D.seats.map(function () { return {}; }), { roof: [['PEACHTREE CITY SELECT', 94]] }).svg + '</div>';
    document.body.appendChild(m);
    var toggle = function (on) { m.hidden = !on; mb.setAttribute('aria-expanded', on); document.documentElement.style.overflow = on ? 'hidden' : ''; (on ? $('.menu-btn', m) : mb).focus({ preventScroll: true }); };
    mb.addEventListener('click', function () { if (!m.hidden) return; toggle(true); ptcLayer.open(function () { toggle(false); }); });
    $('.menu-btn', m).addEventListener('click', ptcLayer.close);
    m.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); ptcLayer.go(a.href); } });
    m.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') ptcLayer.close();
      if (e.key === 'Tab') { var f = m.querySelectorAll('button, nav a'), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
  }

  /* ----- footer ----- */
  var foot = $('#foot');
  if (foot) foot.innerHTML = '<a class="foot-crest" href="' + UP + 'index.html"><img src="' + UP + 'img/crest-small.webp" width="160" height="148" loading="lazy" alt="PTC Select home"></a>' +
    '<p>Call or text ' + D.club.person + '<br><a href="tel:+17047121571">' + D.club.phone + '</a><br><a href="mailto:' + D.club.email + '">' + D.club.email + '</a></p>' +
    '<small>Sample site built for PTC Select Basketball by Main Line Web Design. Not the club’s official site.</small>';

  /* ----- the first screen ----- */
  var pull = $('#pull');
  if (pull) {
    var c = ptcCart(D.seats, { back: true, roof: [['PEACHTREE CITY SELECT', 94], ['SAME CART', 600], ['STILL GOING', 930], ['KEEP PULLING', 1270], ['ALMOST THERE', 1620]] });
    var run = $('.run', pull), say = $('#say'), card = $('#card'), go = $('#go'), goHome = go.innerHTML, goHref = go.getAttribute('href'), open = -1;
    run.style.setProperty('--w', c.width);
    // the front of the cart (nose, windshield, wheel, ball) is one more place to tap: it does what the first seat does. The seat itself is the real button.
    run.innerHTML = c.svg + '<span class="front" data-i="0" aria-hidden="true" style="width:' + (c.seats[0].x / c.width * 100) + '%"></span>' + c.seats.map(function (s) {
      var r = D.seats[s.i];
      return '<button class="seat" type="button" data-i="' + s.i + '" aria-pressed="false" style="left:' + (s.x / c.width * 100) + '%;width:' + (s.w / c.width * 100) + '%"><span class="vh">' + (r ? r.name : 'The back seat') + '</span></button>';
    }).join('');
    var svg = $('.cart', run), drop = $('.ct-drop', run), btns = [].slice.call(run.querySelectorAll('.seat'));

    // wheels: distance rolled divided by the radius of the wheel as drawn
    var tick = false;
    function roll() { tick = false; view(); svg.style.setProperty('--roll', (-pull.scrollLeft / (c.radius * run.clientHeight / c.height)).toFixed(3) + 'rad'); }
    pull.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(roll); } }, { passive: true });

    // the whole cart, small, on the path below. The frame is the part you are looking at.
    var map = $('#map'), frame = $('i', map);
    $('span', map).innerHTML = ptcCart(D.seats, { back: true, plain: true }).svg;
    function view() { var w = pull.scrollWidth; frame.style.left = pull.scrollLeft / w * 100 + '%'; frame.style.width = pull.clientWidth / w * 100 + '%'; }
    function jump(e) { var b = map.getBoundingClientRect(); pull.scrollLeft = (e.clientX - b.left) / b.width * pull.scrollWidth - pull.clientWidth / 2; }
    map.addEventListener('pointerdown', function (e) { map.setPointerCapture(e.pointerId); jump(e); });
    map.addEventListener('pointermove', function (e) { if (map.hasPointerCapture(e.pointerId)) jump(e); });
    addEventListener('resize', roll); view();

    /* The ball starts up against the steering wheel: it is driving. Tap a seat and it bounces there, one seat to the next.
       It stays in the last seat it took. */
    var dot = $('b', map), ballX = 152, anim = null;
    function place(x) { ballX = x; dot.style.left = x / c.width * 100 + '%'; }
    drop.innerHTML = '<g class="hop"><g transform="translate(0 ' + c.ballY + ') scale(1.2)">' + ptcBall + '</g></g>';
    var hop = $('.hop', drop);
    function ball(to) {
      var from = ballX, far = to - from, i, pts = [], N;
      if (anim) anim.cancel();
      hop.style.transform = 'translate(' + to + 'px, 0px)'; place(to);
      if (still.matches || !hop.animate) return;
      if (Math.abs(far) > 380) { far = far > 0 ? 380 : -380; from = to - far; }        // a long way: come in from three seats off
      var hops = Math.max(1, Math.round(Math.abs(far) / 126)), ups = [];
      for (i = 0; i < hops; i++) ups.push(50);                                         // under the roof, over the seat backs
      var time = hops * 230 + 190;
      for (i = 0; i < hops; i++) for (N = 0; N < 8; N++) { var t = N / 8; pts.push({ offset: (i + t) * 230 / time, transform: 'translate(' + (from + far * (i + t) / hops).toFixed(1) + 'px,' + (-4 * ups[i] * t * (1 - t)).toFixed(1) + 'px)' }); }
      for (N = 0; N <= 6; N++) { var q = N / 6; pts.push({ offset: Math.min(1, (hops * 230 + 190 * q) / time), transform: 'translate(' + to + 'px,' + (-4 * 14 * q * (1 - q)).toFixed(1) + 'px)' }); }
      anim = hop.animate(pts, { duration: time });
    }
    hop.style.transform = 'translate(' + ballX + 'px, 0px)'; place(ballX);

    function sit(i) {
      if (i === open) return;                                                          // a second tap on the same seat changes nothing
      open = i;
      var s = c.seats[i], r = D.seats[i];
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      ball(s.ball);
      if (r) {
        $('h2', card).textContent = r.name;
        $('.about', card).innerHTML = '<dl><dt>Tryout</dt><dd>' + TRY[r.tryout] + '</dd><dt>Season</dt><dd>' + (r.puma ? D.season.puma : D.season.local) + '</dd><dt>Cost</dt><dd>About ' + D.season.cost + '</dd></dl>';
        go.innerHTML = r.tryout === 'jan10' ? 'Free tryout, January 10<small>' + r.name + '</small>' : 'Ask about ' + (r.ask || r.name.charAt(0).toLowerCase() + r.name.slice(1));
        go.href = 'tryouts.html?seat=' + r.id;
      } else {
        $('h2', card).textContent = '4th or 11th grader?';
        $('.about', card).innerHTML = '<p>11th grade girls, try High school girls. Everybody else, ask us where you fit.</p>';
        go.innerHTML = 'Ask about a seat'; go.href = 'tryouts.html?seat=back';
      }
      say.hidden = true; card.hidden = false;
      var k = run.clientHeight / c.height;
      pull.scrollTo({ left: (s.x + s.w / 2) * k - pull.clientWidth / 2, behavior: still.matches ? 'auto' : 'smooth' });
    }
    function stand() {
      open = -1; say.hidden = false; card.hidden = true; go.innerHTML = goHome; go.href = goHref;
      btns.forEach(function (b) { b.setAttribute('aria-pressed', false); });
    }
    var moved = false;
    run.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b && (!moved || e.detail === 0)) sit(+b.dataset.i); });
    $('.x', card).addEventListener('click', function () { var b = btns[open]; stand(); if (b) b.focus({ preventScroll: true }); });
    run.addEventListener('keydown', function (e) {
      var k = btns.indexOf(document.activeElement), to = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : -1;
      if (k > -1 && btns[to]) { e.preventDefault(); btns[to].focus(); }
    });
    // a mouse can grab the cart too (fingers use the browser's own scrolling)
    var from = null;
    pull.addEventListener('pointerdown', function (e) { moved = false; if (e.pointerType === 'mouse' && e.button === 0) from = { x: e.clientX, s: pull.scrollLeft }; });
    addEventListener('pointermove', function (e) { if (!from) return; var dx = e.clientX - from.x; if (Math.abs(dx) > 4) { moved = true; pull.classList.add('drag'); } if (moved) pull.scrollLeft = from.s - dx; });
    addEventListener('pointerup', function () { from = null; pull.classList.remove('drag'); });
  }

  /* ----- further down the home page: what they won riding on the back, then the cart parked for January 10 ----- */
  var bed = $('#bed'), parked = $('#parked');
  if (bed) bed.innerHTML = ptcTrophyBed(ptcPrizes('trophies.html#'));
  if (parked) parked.innerHTML = ptcCart([{ solo: '6th' }, { solo: '7th' }, { solo: '8th' }, {}, {}, {}, {}, {}, {}, {}, {}, {}], { balls: [0, 1, 2], roof: [['FREE TRYOUT', 94]] }).svg;
  var bye = $('#bye'), hh = $('#homehoop');
  if (bye) bye.innerHTML = ptcRear({ plate: D.club.phone, top: 'CALL OR TEXT', wide: true, size: 33, back: ['Honk or text.'] });
  if (hh) { var shoot = ptcShooter(hh, $('#homescore')); $('#homecourt').addEventListener('click', function () { shoot('2'); }); }
})();
