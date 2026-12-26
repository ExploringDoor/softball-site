/* Everything behind the first screen. Each block runs only on the page that has its element. */
(function () {
  var C = window.CLUB, T = window.TEAMS, D = window.Duster;
  function $(q, r) { return (r || document).querySelector(q); }
  function all(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function tel(p) { return 'tel:' + p.replace(/-/g, ''); }
  function svg(cls) { return '<svg class="' + cls + '" aria-hidden="true" focusable="false"></svg>'; }
  function fonts(fn) { fn(); if (document.fonts && document.fonts.load) document.fonts.load('900 20px Piazzolla').then(fn, function () {}); }
  function onWidth(fn) { var w = innerWidth; addEventListener('resize', function () { if (innerWidth !== w) { w = innerWidth; fn(); } }); }
  // a short scroll of our own: it always arrives, even on a slow phone, and a finger on the screen stops it
  function glide(dy) {
    var y0 = scrollY, y1 = Math.round(y0 + dy), t0 = performance.now(), ms = 320, on = true, raf;
    if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { scrollTo(0, y1); return; }
    function stop() { on = false; cancelAnimationFrame(raf); removeEventListener('touchstart', stop); removeEventListener('wheel', stop); }
    addEventListener('touchstart', stop, { passive: true }); addEventListener('wheel', stop, { passive: true });
    (function step() { var x = Math.min(1, (performance.now() - t0) / ms); scrollTo(0, y0 + (y1 - y0) * (1 - Math.pow(1 - x, 3))); if (x < 1 && on) raf = requestAnimationFrame(step); })();
    setTimeout(function () { if (on) scrollTo(0, y1); stop(); }, ms + 60);
  }
  var WIDE = 900;

  /* ---------- photos ---------- */
  function pic(key, sizes, lazy) {
    var p = window.PHOTOS[key], f = 'img/p/' + key;
    return '<img src="' + f + '.webp"' + (p.small ? ' srcset="' + f + '-s.webp 800w, ' + f + '.webp ' + p.w + 'w" sizes="' + (sizes || '400px') + '"' : '') +
      ' width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.alt) + '"' + (lazy ? ' loading="lazy"' : '') + '>';
  }
  window.pic = pic;
  all('[data-photo]').forEach(function (f) {
    var k = f.dataset.photo, p = window.PHOTOS[k];
    f.innerHTML = pic(k, f.dataset.sizes) + (f.dataset.cap === 'none' ? '' : '<figcaption>' + (f.dataset.cap || p.cap) + '</figcaption>');
  });

  /* ---------- the big Duster of twelve teams: Teams page and every team header ---------- */
  var LOW = 5;                                   // turns under 8U, down to the ground
  var WIDTH = D && D.curve([[0, 3], [.06, 13], [.13, 31], [.24, 62], [.45, 86], [.7, 120], [.88, 156], [1, 183]]);
  function turnOf(i) { return LOW + T.length - 1 - i; }            // T[0] is 18U, on the top turn
  function tower(R, H, cx, x) {
    var k = R / 183, o = { tip: { x: cx - 62 * k, y: H + R * .15 + 8 }, top: { x: cx, y: R * .15 + 8 }, R: R, r0: 3, turns: LOW + T.length, e: .15, q: 1.045,
      bend: -14 * k, sway: -24 * k, minType: 10, steps: 44, profile: function (u) { return WIDTH(u) * k; } };
    for (var n in x) o[n] = x[n];
    return o;
  }
  function names() { var n = []; for (var i = 0; i < LOW; i++) n.push(''); T.slice().reverse().forEach(function (t) { n.push(t.name); }); return n; }

  /* ---------- header of a page: one turn of the ribbon, as wide as the screen ---------- */
  all('.turn').forEach(function (box) {
    var s, team = T.findIndex(function (t) { return t.id === box.dataset.team; });
    box.insertAdjacentHTML('afterbegin', svg('spin')); s = $('.spin', box);
    var word = box.dataset.name || '';
    function draw() {
      var w = box.clientWidth, h = box.clientHeight, big = w >= WIDE, o, d, i, m, y, n = [];
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.innerHTML = '';
      if (team >= 0) {                           // a window on the big Duster, at the height of this team
        i = turnOf(team);
        var tail = box.classList.contains('tail');   // 8U and the 404: down to the ground
        var R = big ? (tail ? Math.min(w * .23, 300) : Math.min(w * .36, 500)) : Math.min(w * .5, 300);
        o = tower(R, R * (tail ? 5.4 : big ? 5.6 : 6.9), big ? 64 + R : w * .5, { minType: 14 });
        d = D.create(s, o); m = d.model; y = m.P(i + .455, -.2)[1];
        for (var z = 0; z < i; z++) n[z] = '';
        n[i] = box.dataset.plain ? '' : T[team].name;
        d.setNames(n); d.draw(0);
        d.node.setAttribute('transform', 'translate(0 ' + (tail ? h - 24 - o.tip.y : h * .5 - y).toFixed(1) + ')');
        if (tail) s.insertAdjacentHTML('beforeend', '<g transform="translate(' + o.tip.x + ' ' + (h - 24) + ') scale(' + (big ? 1.6 : 1) + ')"><path fill="#EFCFA8" d="M-36 6C-18 0 8 0 24 5C8 11 -18 12 -36 6ZM8 -2C24 -8 48 -8 66 -3C48 3 24 4 8 -2ZM-52 -7C-42 -11 -28 -11 -18 -8C-28 -4 -42 -3 -52 -7Z"/></g>');
      } else {
        var gap = big ? h * .82 : h * .8, turns = 5, cx = w * .5, RR = w * (big ? .56 : .6);
        o = { tip: { x: cx - w * .12, y: h * .5 + gap * 2.46 }, top: { x: cx + w * .1, y: h * .5 - gap * 2.54 }, R: RR * 1.2, r0: RR * .8, turns: turns, e: big ? .06 : .11, q: 1.001, bend: 0, sway: 0, minType: 10, steps: 60, view: big ? [64, w * .86] : [20, w - 48],
          profile: function (k) { return RR * (.8 + .4 * k); } };
        d = D.create(s, o); d.setNames(['', '', box.dataset.name || word || ' ', '', '']); d.draw(0);
        y = d.model.P(2.455, 0)[1]; d.node.setAttribute('transform', 'translate(0 ' + (h * .5 - y).toFixed(1) + ')');
      }
      box.redraw = draw;
    }
    fonts(draw); onWidth(draw);
  });

  /* ---------- Teams: the Duster opens at the team you tap ---------- */
  function sign(t) {
    return '<div class="boards"><h2>' + t.name + '</h2><p><b>' + t.who + '.</b></p><p>' + t.line + '</p></div>' +
      (t.photo ? '<figure class="shot">' + pic(t.photo, '(min-width: 900px) 560px, 400px') + '<figcaption>' + window.PHOTOS[t.photo].cap + '</figcaption></figure>' : '') +
      '<div class="do">' + (t.page ? '<a class="band" href="' + t.page + '">See ' + t.name + '</a>' : '') +
      '<a class="band navy" href="tryouts.html?team=' + t.id + '">Ask about a spot</a>' +
      (t.more ? '<a class="plain" href="' + t.more[1] + '">' + t.more[0] + '</a>' : '') +
      (t.call ? '<a class="plain" href="' + tel(t.call[1]) + '">Call ' + t.call[0] + ', ' + t.call[1] + '</a>'
              : C.phones.map(function (p) { return '<a class="plain" href="' + tel(p.phone) + '">Call ' + p.who + ', ' + p.phone + '</a>'; }).join('')) + '</div>';
  }
  var tw = $('.tower');
  if (tw) (function () {
    tw.innerHTML = '<div class="part up">' + svg('') + '</div><div class="open sign" id="team" aria-live="polite"></div><div class="part low">' + svg('') + '</div><div class="taps"></div>';
    var up = $('.up', tw), low = $('.low', tw), open = $('.open', tw), taps = $('.taps', tw), now = -1;
    var btns = T.map(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', t.name); b.setAttribute('aria-controls', 'team');
      b.onclick = function () { go(i, true); }; taps.appendChild(b); return b;
    });
    function lay() {
      var w = tw.clientWidth, big = innerWidth >= WIDE, i = now < 0 ? 0 : turnOf(now), split = now >= 0 && !big;
      var R = big ? Math.min(330, w * .235) : Math.min(w * .488, 290), H = big ? 1330 : 1195, cx = big ? R + 6 : w / 2;
      function part(box, x) {
        var s = $('svg', box), o = tower(R, H, cx, x), d, n = names();
        s.innerHTML = ''; d = D.create(s, o);
        d.setNames(n); if (now >= 0) d.mark(turnOf(now)); d.draw(0);
        s.setAttribute('width', w); s.setAttribute('height', H + 80);
        return d;
      }
      var a = part(up, split ? { floor: i } : {}), m = a.model, shift = 0, total = m.cy(0) + 6;
      low.hidden = !split; open.hidden = now < 0;
      if (split) {
        var r = m.r(m.t(i)), cut = Math.round(m.cy(m.t(i - .5)) + r * .15 * .8 + 10), top = Math.round(m.cy(m.t(i)) - r * .15 - 6);
        part(low, { rim: i });
        up.style.height = cut + 'px'; low.style.height = (total - top) + 'px'; $('svg', low).style.top = -top + 'px';
        shift = cut + open.offsetHeight + 26 - top;
        low.style.marginTop = '26px';
      } else { up.style.height = total + 'px'; }
      btns.forEach(function (b, j) {
        b.style.height = total + 'px'; b.style.width = w + 'px';
        b.style.clipPath = 'path("' + a.outline(turnOf(j), -.06, .93) + '")';
        b.style.transform = split && j > now ? 'translateY(' + shift + 'px)' : 'none';
        b.setAttribute('aria-expanded', j === now);
      });
    }
    function go(i, tap) {
      if (i === now) return;                      // a second quick tap must not close it
      var small = innerWidth < WIDE, y0 = tap && small ? bandTop(i) : 0;
      now = i; open.innerHTML = sign(T[i]); lay();
      open.classList.remove('drop'); void open.offsetWidth; open.classList.add('drop');
      if (tap && small) {
        scrollBy(0, bandTop(i) - y0);             // the turn under the thumb stays where it was
        var b = open.getBoundingClientRect(), want = bandTop(i) - 16;
        if (b.bottom > innerHeight - 10 && want > 0) glide(Math.min(want, b.bottom - innerHeight + 24));
      }
      if (tap) history.replaceState(null, '', '#' + T[i].id);
    }
    function bandTop(i) {                          // where the turn of team i is on the screen now
      var R = Math.min(tw.clientWidth * .488, 290), m = D.create(document.createElementNS('http://www.w3.org/2000/svg', 'g'), tower(R, 1195, tw.clientWidth / 2)).model;
      return tw.getBoundingClientRect().top + m.cy(m.t(turnOf(i) + .8)) + (now >= 0 && i > now && innerWidth < WIDE ? parseFloat((btns[i].style.transform.match(/-?[\d.]+/) || [0])[0]) : 0);
    }
    var h = T.findIndex(function (t) { return '#' + t.id === location.hash; });
    if (h < 0 && innerWidth >= WIDE) h = 0;
    if (h >= 0) { now = h; open.innerHTML = sign(T[h]); }
    fonts(lay); onWidth(function () { if (now < 0 && innerWidth >= WIDE) { now = 0; open.innerHTML = sign(T[0]); } lay(); });
    addEventListener('load', lay);
    if (h >= 0 && innerWidth < WIDE && location.hash) addEventListener('load', function () { scrollTo(0, scrollY + bandTop(h) - 16); });
  })();

  // up and down from a team page: the turn above and the turn below
  all('.updown').forEach(function (n) {
    var i = T.findIndex(function (t) { return t.id === n.dataset.team; });
    function link(t, w) { return t ? '<a href="' + (t.page || 'teams.html#' + t.id) + '"><small>' + w + '</small>' + t.name + '</a>' : ''; }
    n.innerHTML = link(T[i - 1], 'One turn up') + link(T[i + 1], 'One turn down');
  });

  /* ---------- 16U Morrison: ten players, shown by position ---------- */
  function face(p) { return '<li data-pos="' + p.pos + '"><img src="img/16u/' + p.img + '.webp" width="300" height="357" alt="' + p.name + '"><div><b>' + p.no + '</b><strong>' + p.name + '</strong><span>' + p.pos + '</span><span>' + p.hs + ', ' + p.st + '</span><span>Class of ' + p.grad + '</span></div></li>'; }
  var wall = $('.wall');
  if (wall) (function () {
    var is = { all: /./, P: /\bP\b/, C: /\bC\b/, IF: /1B|2B|3B|SS|MIF/, OF: /OF/ };
    wall.innerHTML = window.SIXTEEN.map(face).join('');
    all('.pick button').forEach(function (b) {
      b.onclick = function () {
        all('.pick button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        all('li', wall).forEach(function (li) { li.hidden = !is[b.value].test(li.dataset.pos); });
        wall.classList.toggle('few', b.value !== 'all');
      };
    });
  })();
  var strip = $('.strip');
  if (strip) strip.innerHTML = window.SIXTEEN.map(function (p) { return '<img src="img/16u/' + p.img + '.webp" width="300" height="357" alt="" loading="lazy">'; }).join('');
  all('.summer').forEach(function (o) { o.innerHTML = window.SUMMER.map(function (e) { return '<li><b>' + e[0] + '</b><strong>' + e[1] + '</strong><span>' + e[2] + '</span></li>'; }).join(''); });

  /* ---------- Hall of Education: every town runs into her college ---------- */
  var river = $('.river');
  if (river) (function () {
    var ORDER = ['Marshall', 'West Virginia State', 'Fairmont State', 'Shawnee State', 'Rio Grande', 'Davis & Elkins', 'University of Charleston'];
    var STATE = { WV: 'West Virginia', OH: 'Ohio', KY: 'Kentucky' }, P = window.PLAYERS.slice(), st = '', opened = null;
    P.sort(function (a, b) { return ORDER.indexOf(a.to) - ORDER.indexOf(b.to); });
    river.innerHTML = svg('flow') + '<ol class="from"></ol><div class="to" aria-hidden="true"></div>';
    var list = $('.from', river), to = $('.to', river), flow = $('.flow', river), input = $('#find'), count = $('#count');
    function text(p) {
      var a = [];
      if (p.pos) a.push(p.pos + '.');
      if (p.school && p.school !== p.town) a.push((/High$/.test(p.school) ? p.school + ' School' : p.school + ' High School') + '.');
      if (p.honor) a.push(p.honor);
      if (p.now && !/head coach/i.test(p.honor || '')) a.push(p.now);
      return a.join(' ');
    }
    P.forEach(function (p) {
      var li = document.createElement('li'), where = p.school === p.town ? p.town + ' High School, ' + STATE[p.state] : p.town + ', ' + STATE[p.state];
      li.innerHTML = '<button type="button" aria-expanded="false"><b>' + p.town + '</b><span>' + p.name + '</span><i class="sr"> to ' + esc(p.to) + '</i></button><div class="sign" hidden><div class="boards"><strong>' + p.name + '</strong><p>From ' + where + '. Set down at ' + esc(p.to === 'Marshall' || /^Univ/.test(p.to) ? (p.to === 'Marshall' ? 'Marshall' : 'the ' + p.to) : p.to) + '.</p>' + (text(p) ? '<p>' + text(p) + '</p>' : '') +
        (p.url ? '<a href="' + p.url + '" target="_blank" rel="noopener">See her college page</a>' : '') + '</div></div>';
      p.li = li; p.all = (p.name + ' ' + p.town + ' ' + p.state + ' ' + STATE[p.state] + ' ' + p.to + ' ' + (p.short || '') + ' ' + (p.school || '')).toLowerCase();
      $('button', li).onclick = function () {
        if (opened === p) return;
        if (opened) { $('.sign', opened.li).hidden = true; $('button', opened.li).setAttribute('aria-expanded', 'false'); }
        opened = p; $('.sign', li).hidden = false; this.setAttribute('aria-expanded', 'true'); draw();
        var r = $('.sign', li).getBoundingClientRect(); if (r.bottom > innerHeight - 10) glide(r.bottom - innerHeight + 24);
      };
      list.appendChild(li);
    });
    function show() {
      var q = (input.value || '').toLowerCase().trim(), n = 0;
      if (opened) { $('.sign', opened.li).hidden = true; $('button', opened.li).setAttribute('aria-expanded', 'false'); opened = null; }
      P.forEach(function (p) { p.on = (!st || p.state === st) && (!q || p.all.indexOf(q) >= 0); p.li.hidden = !p.on; if (p.on) n++; });
      count.textContent = n === P.length ? '' : n ? n + ' of these ' + P.length + '.' : 'Not in these ' + P.length + '. There are more than 140, so ask us, or add yourself below.';
      draw();
    }
    function draw() {
      var box = river.getBoundingClientRect(), w = river.clientWidth, big = w >= 800, th = big ? 19 : 12, out = '', labels = '', H;
      var on = P.filter(function (p) { return p.on !== false; }), groups = [];
      on.forEach(function (p, i) { p.li.classList.toggle('first', !i || on[i - 1].to !== p.to); });
      box = river.getBoundingClientRect(); H = river.clientHeight;          // only now: the first of each college has more room above
      flow.setAttribute('viewBox', '0 0 ' + w + ' ' + H); flow.setAttribute('height', H);
      on.forEach(function (p) {
        var r = $('button', p.li).getBoundingClientRect(), g = groups[groups.length - 1];
        p.y = r.top - box.top; p.h = r.height; p.x = r.right - box.left;
        if (!g || g.to !== p.to) groups.push(g = { to: p.to, list: [] });
        g.list.push(p);
      });
      var last = -99;
      groups.forEach(function (g) {
        var a = g.list[0], z = g.list[g.list.length - 1], mid = (a.y + z.y + z.h) / 2, full = g.list.length * th, x1 = Math.round(w * (big ? .66 : .685)), y1 = Math.max(mid - full / 2, last + 30);
        last = y1 + full;
        g.list.forEach(function (p, i) {
          var b0 = p.y, b1 = p.y + p.h, c0 = y1 + i * th, c1 = c0 + th, x0 = p.x - 1, xm = (x0 + x1) / 2;
          function piece(f0, f1, fill) {          // a stripe of the ribbon, from part f0 to part f1 of its height
            var l0 = b0 + (b1 - b0) * f0, l1 = b0 + (b1 - b0) * f1, r0 = c0 + (c1 - c0) * f0, r1 = c0 + (c1 - c0) * f1;
            return '<path fill="' + fill + '" d="M0 ' + l0.toFixed(1) + 'H' + x0.toFixed(1) + 'C' + xm.toFixed(1) + ' ' + l0.toFixed(1) + ' ' + xm.toFixed(1) + ' ' + r0.toFixed(1) + ' ' + x1 + ' ' + r0.toFixed(1) + 'V' + r1.toFixed(1) + 'C' + xm.toFixed(1) + ' ' + r1.toFixed(1) + ' ' + xm.toFixed(1) + ' ' + l1.toFixed(1) + ' ' + x0.toFixed(1) + ' ' + l1.toFixed(1) + 'H0Z"/>';
          }
          var hot = p === opened;
          out += piece(0, .86, hot ? '#101242' : '#17A034') + piece(.83, .92, '#fff') + piece(.91, 1, hot ? '#1CB239' : '#101242');
        });
        labels += '<strong style="left:' + (x1 + (big ? 22 : 9)) + 'px;top:' + (y1 + full / 2).toFixed(0) + 'px">' + esc(g.to) + '</strong>';
      });
      flow.innerHTML = out; to.innerHTML = labels;
    }
    all('.states button').forEach(function (b) {
      b.onclick = function () { st = b.value; all('.states button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); show(); };
    });
    input.addEventListener('input', show);
    fonts(show); onWidth(draw); addEventListener('load', draw);
  })();

  /* ---------- Prospect camp ---------- */
  var chips = $('.chips');
  if (chips) (function () {
    var out = '', i, n = window.CAMP.spots, p = window.CAMP.pitchers;
    for (i = 0; i < n; i++) out += '<i' + (i < p ? ' class="p"' : '') + '></i>';
    chips.innerHTML = out;
    var day = $('.day ol'), many = 1, sum = $('#sum'), num = $('#many');
    function pick(v) {
      chips.dataset.on = v;
      day.innerHTML = window.CAMP.day[v].map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('');
      $('#bring').textContent = v === 'pitcher' ? 'Pitchers bring a parent who can catch, or a catcher who is not in the camp.' : 'The 8:15 check in is only for pitchers.';
      all('.who button').forEach(function (b) { b.setAttribute('aria-pressed', b.value === v); });
      var s = $('#plays'); if (s) s.value = v === 'pitcher' ? 'Pitcher' : 'Everything else';
    }
    all('.who button').forEach(function (b) { b.onclick = function () { pick(b.value); }; });
    function money() { num.textContent = many + (many === 1 ? ' camper' : ' campers'); sum.textContent = '$' + many * window.CAMP.price; $('#less').disabled = many < 2; $('#more').disabled = many > 5; }
    $('#less').onclick = function () { if (many > 1) many--; money(); };
    $('#more').onclick = function () { if (many < 6) many++; money(); };
    pick('pitcher'); money();
    $('.colleges').innerHTML = window.CAMP.colleges.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
  })();

  /* ---------- Tournaments: the chalk line from base to base ---------- */
  var bases = $('.bases');
  if (bases) (function () {
    bases.insertAdjacentHTML('afterbegin', svg('chalk'));
    var s = $('.chalk', bases);
    function draw() {
      var b = bases.getBoundingClientRect(), d = '', w = bases.clientWidth;
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + bases.clientHeight);
      all('.stop', bases).forEach(function (e, i, l) {            // to the base, straight down past the words, then over to the next base
        var r = $('.base', e).getBoundingClientRect(), x = (r.left - b.left + r.width / 2).toFixed(0);
        d += (i ? 'L' : 'M') + x + ' ' + (r.top - b.top + r.height / 2).toFixed(0);
        if (i < l.length - 1) d += 'V' + (e.getBoundingClientRect().bottom - b.top - 62).toFixed(0);
      });
      s.innerHTML = '<path d="' + d + '"/>';
    }
    fonts(draw); onWidth(draw); addEventListener('load', draw);
  })();

  /* ---------- History: down the Duster to 1996 ---------- */
  var dig = $('.dig');
  if (dig) (function () {
    dig.insertAdjacentHTML('afterbegin', svg('fall'));
    var s = $('.fall', dig), eras = all('.era', dig);
    function draw() {
      var w = dig.clientWidth, big = w >= WIDE, R = big ? Math.min(w * .3, 400) : Math.min(w * .488, 300), k = R / 183, cx = big ? 40 + R : w / 2, pass, d, m, H;
      function shape(H) {
        var a = big ? 420 : 330, f = D.curve([[0, 2], [.12, 9], [.35, 19], [.62, 33], [Math.max(.68, 1 - a * 1.12 / H), 48], [1 - a / H * .55, 80], [1 - a / H * .22, 138], [1, 183]]);
        return { tip: { x: big ? cx - R * .55 : 34, y: H - 20 }, top: { x: cx, y: R * .15 + 8 }, R: R, r0: 2, turns: Math.max(12, Math.round(H / (big ? 104 : 74))), e: .15, q: 1.012, bend: big ? -R * .12 : -36, sway: big ? -R * .2 : -30, minType: 11, steps: 30,
          profile: function (u) { return f(u) * (big ? k * .92 : k) * (u > .97 ? 1 : 1); } };
      }
      for (pass = 0; pass < 3; pass++) {           // the text decides the height, the height decides the shape
        H = dig.clientHeight; m = D.create(document.createElementNS('http://www.w3.org/2000/svg', 'g'), shape(H)).model;
        eras.forEach(function (e) {
          var t = $('.txt', e), y0 = t.offsetTop + e.offsetTop, y1 = y0 + t.offsetHeight, x = 0, y, u;
          for (y = y0 - 24; y <= y1; y += 12) { u = Math.max(0, Math.min(1, (m.cy(0) - y) / m.H)); x = Math.max(x, m.cx(u) + m.r(u)); }
          t.style.paddingLeft = Math.min(x + (big ? 48 : 16), w * .56) + 'px';
        });
      }
      H = dig.clientHeight; s.setAttribute('viewBox', '0 0 ' + w + ' ' + H); s.setAttribute('height', H); s.innerHTML = '';
      d = D.create(s, shape(H)); m = d.model;
      var n = [], i, N = Math.round(shape(H).turns);
      for (i = 0; i < N; i++) n.push('');
      n[N - 1] = '2026';
      eras.forEach(function (e) {
        var y = $('.txt', e).offsetTop + e.offsetTop + 26, best = -1, gap = 1e9;
        for (i = 0; i < N - 1; i++) { var q = Math.abs(m.P(i + .455, 0)[1] - y); if (q < gap && !n[i]) { gap = q; best = i; } }
        if (e.dataset.year && best >= 0) n[best] = e.dataset.year;
      });
      d.setNames(n); d.draw(0);
      s.insertAdjacentHTML('beforeend', '<g transform="translate(' + m.cx(0) + ' ' + (H - 20) + ')"><path fill="#EFCFA8" d="M-36 6C-18 0 8 0 24 5C8 11 -18 12 -36 6ZM8 -2C24 -8 48 -8 66 -3C48 3 24 4 8 -2ZM-52 -7C-42 -11 -28 -11 -18 -8C-28 -4 -42 -3 -52 -7Z"/></g>');
    }
    fonts(draw); onWidth(draw); addEventListener('load', draw);
  })();

  /* ---------- Photos: the pictures are wound into one Duster, 2026 at the rim, Steve Hall at the tip ---------- */
  var album = $('.album');
  if (album) (function () {
    // each turn: the words on its ribbon, then its pictures, one list for each row on a phone. wide = one row on a computer
    var TURNS = [
      ['Fall Classic, October 2026', [['fall-classic-2026'], ['fall-classic-2026-green', 'fall-classic-2026-30-years']]],
      ['September 2026', [['16u-morrison-2026', '8u-meade-2026']]],
      ['Spring 2026', [['welcome-to-spring-2'], ['8u-walizer-2026', '14u-dillow-2026']]],
      ['2025', [['18u-felty-2025', '10u-bayes-2025'], ['16u-morrison-2025', '16u-morrison-run']]],
      ['The \u201903s and \u201904s', [['03s-firecracker'], ['04s-ohio-state', '04s-back-to-school']]],
      ['Older teams', [['10u-tom-dooley'], ['18u-tom-dooley', '09s-top-gun']]],
      ['The early years', [['early-dusters'], ['steve-and-kelli', 'steve-teaching']]]
    ], keys = [], N = TURNS.length;
    // the outline: how wide each ribbon is and how far its middle sits from the middle of the page, in parts of the width
    var SMALL = [[.985, 0], [.93, .006], [.875, .012], [.825, .012], [.775, .004], [.715, -.012], [.645, -.036], [.55, -.072]];
    var LARGE = [[.95, 0], [.89, .006], [.82, .012], [.75, .012], [.68, .004], [.6, -.01], [.51, -.03], [.41, -.056]];
    album.innerHTML = svg('funnel') + TURNS.map(function (t) {
      return '<section class="set"><h2 class="sr">' + t[0] + '</h2>' + t[1].map(function (l) {
        return '<div class="line">' + l.map(function (k) {
          var p = window.PHOTOS[k]; keys.push(k);
          return '<button type="button" data-k="' + k + '" style="--r:' + (p.w / p.h).toFixed(4) + '">' + pic(k, '(min-width: 900px) 480px, 400px', keys.length > 3) + '</button>';
        }).join('') + '</div>';
      }).join('') + '</section>';
    }).join('') + svg('ribbons');
    var back = $('.funnel', album), front = $('.ribbons', album), sets = all('.set', album);
    function draw() {
      var w = album.clientWidth, big = innerWidth >= WIDE, B = (big ? LARGE : SMALL).map(function (b) { return [w * (.5 + b[1] - b[0] / 2), w * (.5 + b[1] + b[0] / 2)]; });
      var T = big ? 74 : 44, m = big ? 16 : 7, tilt = big ? 9 : 4, tail = big ? 400 : 236, E = .075, H, i, a, y = [], s = '', f = '';
      function sag(i) { return (B[i][1] - B[i][0]) / 2 * E; }
      var mouth = sag(0) * 2;
      album.style.paddingTop = mouth + 'px'; album.style.paddingBottom = tail + 'px';
      sets.forEach(function (e, i) {
        var l = Math.max(B[i][0], B[i + 1][0]) + m, r = Math.min(B[i][1], B[i + 1][1]) - m;
        e.style.marginLeft = l + 'px'; e.style.width = (r - l) + 'px'; e.style.paddingTop = (T + sag(i) * .5 + tilt + 5) + 'px';
      });
      for (i = 0; i < N; i++) y.push(sets[i].offsetTop - sag(i) * .5);            // where the ends of ribbon i start
      y.push(sets[N - 1].offsetTop + sets[N - 1].offsetHeight - sag(N) * .5);
      H = album.clientHeight;
      // the last turns run together into the tip, on the dirt
      var tipX = B[N][0] + (B[N][1] - B[N][0]) * .3, tipY = H - (big ? 46 : 30), yy = y[N] + T, k, half;
      var ends = B.slice(), tops = y.slice(), thick = y.map(function () { return T; });
      [[.7, .2], [.46, .42], [.26, .62], [.11, .81]].forEach(function (q) {
        half = (B[N][1] - B[N][0]) / 2 * q[0]; var mid = (B[N][0] + B[N][1]) / 2; mid += (tipX - mid) * q[1];
        ends.push([mid - half, mid + half]); tops.push(yy + (tipY - yy) * q[1]); thick.push(T * (1 - q[1] * .62));
      });
      // inside of the Duster
      a = 'M' + ends.map(function (e, i) { return e[0].toFixed(1) + ' ' + (tops[i] + thick[i] * .4).toFixed(1); }).join('L') + 'L' + tipX.toFixed(1) + ' ' + tipY +
        'L' + ends.map(function (e, i) { return e[1].toFixed(1) + ' ' + (tops[i] + thick[i] * .4 + tilt).toFixed(1); }).reverse().join('L') + 'Z';
      var rx = (B[0][1] - B[0][0]) / 2, cx = (B[0][0] + B[0][1]) / 2, top = y[0] + 1;
      s = '<rect y="' + (tipY - (big ? 34 : 24)) + '" width="' + w + '" height="' + (H - tipY + (big ? 36 : 26)) + '" fill="#D7A473"/><path fill="#101242" d="' + a + '"/>' +
        '<ellipse cx="' + cx + '" cy="' + (top + tilt / 2) + '" rx="' + rx + '" ry="' + rx * E + '" fill="#101242"/>' +
        '<path fill="#0C5A33" d="M' + B[0][0] + ' ' + top + 'A' + rx + ' ' + rx * E + ' 0 0 1 ' + (cx + rx * .8) + ' ' + (top - rx * E * .6) + 'C' + (cx + rx * .1) + ' ' + (top - rx * E * .5) + ' ' + (cx - rx * .5) + ' ' + (top - rx * E * .1) + ' ' + B[0][0] + ' ' + top + 'Z"/>';
      // a ribbon: half of a ring, seen from the front, with the stripes of the logo
      ends.forEach(function (e, i) {
        var R = (e[1] - e[0]) / 2, th = thick[i], l = e[0].toFixed(1), r = e[1].toFixed(1);
        function arc(v, turn) {                      // one edge of the ribbon: left to right, or back again
          var a = tops[i] + th * v, b = a + tilt, d = R * E * 1.33, x = R * .3;
          return turn ? r + ' ' + b.toFixed(1) + 'C' + (e[1] - x).toFixed(1) + ' ' + (b + d).toFixed(1) + ' ' + (e[0] + x).toFixed(1) + ' ' + (a + d).toFixed(1) + ' ' + l + ' ' + a.toFixed(1)
            : l + ' ' + a.toFixed(1) + 'C' + (e[0] + x).toFixed(1) + ' ' + (a + d).toFixed(1) + ' ' + (e[1] - x).toFixed(1) + ' ' + (b + d).toFixed(1) + ' ' + r + ' ' + b.toFixed(1);
        }
        [[0, .07, '#fff'], [.07, .79, '#13823B'], [.79, .88, '#fff'], [.88, 1, '#101242']].forEach(function (q) { f += '<path fill="' + q[2] + '" d="M' + arc(q[0]) + 'L' + arc(q[1], true) + 'Z"/>'; });
        var word = i < N ? TURNS[i][0] : i === N ? '1996' : '';
        if (word) f += '<path id="turn-' + i + '" fill="none" d="M' + arc(.6) + '"/><text fill="#fff" text-anchor="middle" font-size="' + (big ? 36 : 21) + '"><textPath href="#turn-' + i + '" startOffset="50%">' + word + '</textPath></text>';
      });
      f += '<g transform="translate(' + tipX + ' ' + tipY + ') scale(' + (big ? 1.6 : 1) + ')"><path fill="#EFCFA8" d="M-36 6C-18 0 8 0 24 5C8 11 -18 12 -36 6ZM8 -2C24 -8 48 -8 66 -3C48 3 24 4 8 -2ZM-52 -7C-42 -11 -28 -11 -18 -8C-28 -4 -42 -3 -52 -7Z"/></g>';
      [back, front].forEach(function (v) { v.setAttribute('viewBox', '0 0 ' + w + ' ' + H); v.setAttribute('height', H); });
      back.innerHTML = s; front.innerHTML = f;
    }
    fonts(draw); onWidth(draw); addEventListener('load', draw);

    var box = document.createElement('dialog'), at = 0;
    box.className = 'light'; box.setAttribute('aria-label', 'Photo');
    box.innerHTML = '<div class="pic"></div><p></p><div class="nav"><button type="button" class="band navy" aria-label="Photo before">Back</button><button type="button" class="band" aria-label="Another photo">More</button><button type="button" class="band navy">Close</button></div>';
    document.body.appendChild(box);
    var open = window.withBack(box);
    function show(i) { at = (i + keys.length) % keys.length; var p = window.PHOTOS[keys[at]]; $('.pic', box).innerHTML = '<img src="img/p/' + keys[at] + '.webp" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.alt) + '">'; $('p', box).textContent = p.cap; }
    all('button[data-k]', album).forEach(function (b, i) { b.onclick = function () { show(i); open(); }; });
    var n = all('.nav button', box); n[0].onclick = function () { show(at - 1); }; n[1].onclick = function () { show(at + 1); }; n[2].onclick = box.shut;
    box.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
    box.addEventListener('click', function (e) { if (e.target === box) box.shut(); });
  })();

  /* ---------- her town on the ribbon: home and Tryouts ---------- */
  all('input[data-town]').forEach(function (inp) {
    var box = $(inp.dataset.town), go = $('a[data-carry]'), first = box.dataset.name;
    function put() {
      var v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 18);
      box.dataset.name = v || first; if (box.redraw) box.redraw();
      if (go) { go.href = 'tryouts.html' + (v ? '?town=' + encodeURIComponent(v) : ''); }
    }
    var q = new URLSearchParams(location.search).get('town'); if (q && inp.name === 'town') inp.value = q.slice(0, 18);
    inp.addEventListener('input', put); if (inp.value) put();
  });

  /* ---------- forms: nothing is sent anywhere ---------- */
  var ts = $('select[name=team]');
  if (ts) {
    ts.innerHTML += T.map(function (t) { return '<option value="' + t.id + '">' + t.name + '</option>'; }).join('');
    var want = T.filter(function (t) { return t.id === new URLSearchParams(location.search).get('team'); })[0];
    if (want) { ts.value = want.id; var b = $('form button[type=submit]'); if (b) b.textContent = 'Ask ' + want.name; }
  }
  all('form[data-done]').forEach(function (f) {
    var ticks = all('input[name=t]', f);           // the tournament form needs at least one
    function need() { if (ticks.length) ticks[0].setCustomValidity(ticks.some(function (t) { return t.checked; }) ? '' : 'Check at least one tournament.'); }
    ticks.forEach(function (t) { t.addEventListener('change', need); }); need();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var p = document.createElement('div'); p.className = 'done'; p.tabIndex = -1; p.setAttribute('role', 'status');
      p.innerHTML = '<strong>' + f.dataset.done + '</strong><p>This is a sample site, so nothing was sent. To reach the Dusters for real, call ' + C.phones.map(function (x) { return '<a href="' + tel(x.phone) + '">' + x.who + ', ' + x.phone + '</a>'; }).join(' or ') + '.</p>';
      f.replaceWith(p); p.focus({ preventScroll: true });
      var r = p.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) p.scrollIntoView({ block: 'center' });
    });
  });
})();
