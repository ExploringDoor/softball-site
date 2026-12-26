// The inside pages. Each block runs only on the page that has its box.
(function () {
  var S = window.STIX, P = window.PILE, D = document;
  function $(s, r) { return (r || D).querySelector(s); }
  function all(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function wide() { return innerWidth >= 900; }
  var NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen'];
  function teams(n) { return NUM[n] + (n === 1 ? ' team' : ' teams'); }
  function q(k) { return new URLSearchParams(location.search).get(k) || ''; }
  function rule(p) { return '<svg class="rule" viewBox="0 0 390 8" aria-hidden="true"><use href="#s-shadow" transform="translate(191.2 6.4)" opacity=".3"/><use href="#s-' + p + '" transform="translate(190 3.6)"/></svg>'; }
  function tel(t) { return '(' + t.slice(0, 3) + ') ' + t.slice(4); }
  function ways(p) { return '<div class="ways"><a class="em" href="mailto:' + p.mail + '">' + p.mail + '</a>' + (p.tel ? '<a class="em" href="tel:+1' + p.tel.replace(/-/g, '') + '">' + tel(p.tel) + '</a>' : '') + '</div>'; }
  var LOOP = '<svg viewBox="0 0 20 60" aria-hidden="true"><path class="string under" d="M10 2C15 2 15 40 10 52M10 2C5 2 6 40 10 52"/><path class="string" d="M10 2C15 2 15 40 10 52M10 2C5 2 6 40 10 52"/></svg>';
  function sheet(html) { return '<div class="sheet">' + LOOP + '<div class="in">' + html + '</div></div>'; }
  function fit(el, min) {                                         // letters get smaller before they run off the glass
    el.style.fontSize = '';
    var size = parseFloat(getComputedStyle(el).fontSize), i = 0, right = Math.min(innerWidth, D.documentElement.clientWidth) - 12;
    while (i++ < 24 && size > (min || 13)) {
      var r = D.createRange(); r.selectNodeContents(el);
      if (r.getBoundingClientRect().right <= right) break;
      size -= .75; el.style.fontSize = size + 'px';
    }
  }
  function fitAll(sel, r) { all(sel, r).forEach(function (e) { fit(e); }); }
  function whenFonts(f) { f(); if (D.fonts && D.fonts.ready) D.fonts.ready.then(f); }
  var lastW = innerWidth, onW = [];
  addEventListener('resize', function () { if (innerWidth !== lastW) { lastW = innerWidth; onW.forEach(function (f) { f(); }); } });

  /* ---- two plain questions, used on Teams and Tryouts ---- */
  function press(box, b) { all('button', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }
  function ages(box, list, now, pick) {
    var half = list.length / 2;
    function row(a, c) { return '<div class="stk wood ' + c + '">' + a.map(function (n) { return '<button type="button" class="tap" data-v="' + n + '" aria-pressed="' + (String(n) === String(now)) + '">' + (n === 'College' ? '<span style="font-size:13px">College</span>' : n) + '</button>'; }).join('') + '</div>'; }
    box.innerHTML = row(list.slice(0, half), 'offl') + row(list.slice(half), 'offr');
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(box, b); pick(b.dataset.v); });
  }
  function places(box, now, pick, any) {
    box.innerHTML = S.places.map(function (p) { return '<button type="button" class="tap" data-v="' + p.id + '" aria-pressed="' + (p.id === now) + '"><span>' + p.town + '</span></button>'; }).join('') +
      '<button type="button" class="tap" data-v="any" aria-pressed="' + (now === 'any') + '"><span>' + any + '</span></button>';
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(box, b); pick(b.dataset.v); });
  }
  function inTown(p) { return (p.id === 'dfw' ? ', ' : ' in ') + p.town.split(' or ')[0]; }
  function near(p) { return p.town.replace(' or ', ' and '); }
  // The person and the ask, on one sheet. n is his age, pl the place if there is one.
  function person(w, pl, n, label) {
    var P1 = S.people, also = pl && pl.also && n < 15, h, p;
    if (also) return sheet('<h2>' + w.name + ' has ' + pl.town + '. ' + P1[pl.also[1]].name + ' has ' + pl.also[0] + '.</h2><p>Ask either one about ' + label + '.</p>' + ways(w) + ways(P1[pl.also[1]]));
    if (w.name === 'the club') { h = 'Write the club about ' + label + '.'; p = 'It’ll get to the right coach.'; }
    else if (w.box) { h = w.name + ' runs Stix West.'; p = 'Write the club and ask for him about ' + label + '.'; }
    else {
      h = w.name + ' ' + (n >= 15 ? (w === P1.lockwood ? 'directs the North high school teams.' : w === P1.phillips ? 'directs Stix South, high school too.' : n === 18 ? 'runs 18U.' : 'runs the class of ' + (2045 - n) + '.') :
        w === P1.capps ? 'runs 8U to 12U in the Mid-Cities.' : w === P1.beasley ? 'runs 13U and 14U in the Mid-Cities.' : 'has ' + near(pl) + '.');
      p = 'Ask him about ' + label + '.';
    }
    return sheet('<h2>' + h.replace('Mid-Cities', '<span style="white-space:nowrap">Mid-Cities</span>') + '</h2><p>' + p + '</p>' + ways(w));
  }

  /* ---- teams.html ---- */
  var stage = $('.stage');
  if (stage) (function () {
    var svg = $('svg', stage), found = $('.found'), call = $('.call'), age = q('age'), place = q('place'), shown = [], hash = location.hash;
    // before anybody answers: eight sticks lying on the pile, one of each kind of paint
    var EIGHT = ['southeast-2033-black', '2030-scout', '2031-red', '2030-silver', 'west-2032-gray', '2034-white', 'south-2035-red', '2028-premier'].map(function (s) { return S.teams.filter(function (t) { return t.slug === s; })[0]; });
    svg.innerHTML = P.drop(S.teams, 23).map(function (o) { return window.STICK.one(o, S.teams[o.i]); }).join('');
    var base = P.drop(S.teams, 23), g = {}; all('g[data-i]', svg).forEach(function (e) { g[e.getAttribute('data-i')] = e; });
    function lay(list, still) {
      shown = list;
      var W = stage.clientWidth, k = W / 375, big = wide(), rh = big ? 64 : 51, sh = big ? 46 : 36, H = Math.max(big ? 560 : 330, 24 + list.length * rh + 26);
      stage.style.height = H + 'px'; svg.setAttribute('viewBox', '0 0 375 ' + (H / k).toFixed(1));
      if (still) stage.classList.add('still');
      all('.stk', stage).forEach(function (e) { e.remove(); });
      var row = {}; list.forEach(function (t, n) { row[S.teams.indexOf(t)] = n; });
      base.forEach(function (o) {
        var e = g[o.i], n = row[o.i], x = o.x, y = o.y * (H / k) / 345, t = o.t;
        if (n != null) { x = 14 / k + 190; y = (18 + n * rh + sh / 2) / k; t = 0; }
        e.style.transform = P.tf(x.toFixed(1), y.toFixed(1), t); e.firstChild.style.transform = P.sh(t, 3.2);
      });
      list.forEach(function (t, n) {
        var a = D.createElement('a');
        a.className = 'stk offr tap ' + t.stick + (still ? ' now' : ''); a.href = 'team.html?t=' + t.slug; a.textContent = t.short;
        a.style.top = 18 + n * rh + 'px'; a.style.animationDelay = (still ? 0 : 230 + n * 28) + 'ms';
        stage.appendChild(a); fit(a);
      });
      if (still) { getComputedStyle(svg.lastChild).transform; stage.classList.remove('still'); }
    }
    function say(big, small) { found.innerHTML = esc(big) + (small ? '<small>' + small + '</small>' : ''); }
    function answer(still) {
      var n = parseInt(age, 10), col = age === 'College', pl = S.place(place), label = col ? 'college' : n + 'U';
      var at = S.teams.filter(function (t) { return !age || (col ? t.group === 'College' : t.age === label); });
      var mine = pl && !col ? at.filter(function (t) { return S.placeOf(t) === place; }) : at, list = mine;
      var who = age && !col ? S.who(n, place === 'any' ? '' : place) : pl ? S.who(0) : null;
      if (!age && !place) { list = EIGHT; say('All 78, on the floor.', 'Answer two questions and his comes up. Or just grab one.'); }
      else if (!age) { say(mine.length ? teams(mine.length) + ' in Stix ' + pl.name + '.' : place === 'any' ? 'All right, anywhere.' : /^(north|northwest)$/.test(place) ? pl.town + ' is Stix ' + pl.name + '.' : 'No ' + pl.town + ' team on our 2027 list yet.', mine.length || place === 'any' || place !== 'west-texas' ? 'How old is he?' : 'Pick his age and we’ll show you the rest of the club.'); if (place === 'any') list = []; }
      else if (col) say('Two college teams.');
      else if (!pl) say(NUM[at.length] + ' ' + label + (at.length === 1 ? ' team.' : ' teams.'), place ? '' : 'Where do you live? We’ll cut it down.');
      else if (n >= 15) {
        var open = at.filter(function (t) { return !S.placeOf(t); }); list = mine.concat(open);
        say(mine.length ? NUM[mine.length] + ' Stix ' + pl.name + (mine.length === 1 ? ' team at ' : ' teams at ') + label + '.' : NUM[open.length] + ' ' + label + ' teams.', mine.length ? 'The other ' + (open.length === 1 ? 'one is' : NUM[open.length].toLowerCase() + ' are') + ' high school teams with no place in the name.' : 'None of them has ' + pl.name + ' in the name. High school is its own group here, whatever town you’re from.');
      }
      else if (mine.length) say(NUM[mine.length] + ' ' + label + (mine.length === 1 ? ' team in Stix ' : ' teams in Stix ') + pl.name + '.');
      else { list = at; say(/^north/.test(place) && !S.teams.some(function (t) { return S.placeOf(t) === place && t.cls > 2030; }) ? 'The ' + pl.name + ' youth teams aren’t on our 2027 list yet.' : 'No ' + label + ' team in Stix ' + pl.name + ' on our 2027 list.', (who.box || who.name === 'the club' ? 'Write the club' : 'Ask ' + who.name) + ' about it. Below is ' + (at.length === 1 ? 'the one ' + label + ' team' : 'every ' + label + ' team') + ' we have.'); }
      lay(list, still);
      if (age && place && !col) {
        call.innerHTML = person(who, pl, n, label) +
          '<a class="stick-btn" href="tryouts.html?age=' + n + (pl ? '&place=' + place : '') + '"><span>Ask about ' + label + (pl ? inTown(pl) : '') + '</span></a>';
      } else call.innerHTML = '';
      try { history.replaceState(null, '', 'teams.html' + (age || place ? '?' + (age ? 'age=' + age : '') + (age && place ? '&' : '') + (place ? 'place=' + place : '') : '') + (still ? hash : '')); } catch (e) {}
      if (!still && age && place && !wide()) found.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    }
    ages($('.ages'), [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 'College'], age, function (v) { age = v; answer(); });
    places($('.where'), place, function (v) { place = v; answer(); }, 'Any&shy;where');
    stage.addEventListener('click', function (e) {
      if (e.target.closest('a') || age || place) return;
      var b = svg.getBoundingClientRect(), k = b.width / 375, x = (e.clientX - b.left) / k, y = (e.clientY - b.top) / k, sy = b.height / k / 345, best = null, bd = 1e9;
      base.forEach(function (o) {
        var a = o.t * Math.PI / 180, dx = x - o.x, dy = y - o.y * sy, along = Math.max(-190, Math.min(190, dx * Math.cos(a) + dy * Math.sin(a)));
        var d = Math.hypot(dx - along * Math.cos(a), dy - along * Math.sin(a)) + (shown[0] === S.teams[o.i] ? 40 : 0);
        if (d <= bd) { bd = d; best = o; }
      });
      var t = S.teams[best.i]; lay([t]); say('You got ' + t.short + '.', t.line + '. Tap the stick to see the team.');
    });
    answer(true); whenFonts(function () { if (age || place) lay(shown, true); });
    onW.push(function () { lay(shown, true); });

    // the whole list, in bunches
    var town = { DFW: 'Mid-Cities', Northeast: 'Frisco and McKinney', South: 'Cleburne', Southeast: 'Mansfield and Cedar Hill', West: 'Boyd and Wichita Falls' };
    $('.lots2').innerHTML = ['Scout', 'High School', 'DFW', 'Northeast', 'South', 'Southeast', 'West', 'College'].map(function (gr) {
      var t = S.teams.filter(function (x) { return x.group === gr; }), H = 7.7;
      return '<details class="lot" id="' + gr.toLowerCase().replace(' ', '-') + '"><summary class="tap"><div class="who"><h3>' + gr + '</h3><u>' + t.length + ' teams</u></div>' + (town[gr] ? '<p>' + town[gr] + '</p>' : '') +
        '<svg viewBox="0 0 370 ' + (t.length * H + 3).toFixed(1) + '" aria-hidden="true">' + t.map(function (x, i) { var j = i * 37 % 11 / 2.4, y = (i * H + 4).toFixed(1); return '<use href="#s-shadow" x="' + (191.4 + j) + '" y="' + (+y + 2.6) + '" opacity=".3"/><use href="#s-' + x.stick + '" x="' + (190 + j) + '" y="' + y + '"/>'; }).join('') + '</svg></summary><ul>' +
        t.map(function (x) { return '<li><a href="team.html?t=' + x.slug + '">' + x.short + '<span>' + (x.age === 'College' ? '' : x.age) + '</span></a>' + rule(x.stick) + '</li>'; }).join('') + '</ul></details>';
    }).join('');
    // a bunch tapped on the home page opens here, at the top of the glass
    function toBunch() { var box = hash && D.getElementById(hash.slice(1)); if (box && box.tagName === 'DETAILS') { box.open = true; box.scrollIntoView(); } }
    toBunch(); addEventListener('hashchange', function () { hash = location.hash; toBunch(); });
    if (hash) { whenFonts(toBunch); addEventListener('load', toBunch); }
  })();

  /* ---- team.html?t=southeast-2033-black ---- */
  var one = $('[data-team]');
  if (one) (function () {
    var t = S.teams.filter(function (x) { return x.slug === q('t'); })[0];
    if (!t) { location.replace('teams.html'); return; }
    var col = t.group === 'College', n = parseInt(t.age, 10), who = S.whoFor(t), pl = S.placeOf(t), hs = S.rosters[t.slug], yg = S.young[t.slug], ch = S.champs.filter(function (c) { return c.slug === t.slug; })[0];
    D.title = t.name + ', Stix Baseball Club';
    var head = t.place ? t.place + '<br> ' + t.short.slice(t.place.length + 1) : t.short.replace(' ', '<br> ');
    var facts = col ? 'College team' : t.age + ', class of ' + t.cls + (t.town ? ', ' + t.town : '');
    var h = '<section class="t-h"><h1>' + head + '</h1><div class="stk offr ' + t.stick + '">' + facts + '</div></section>';
    // His own names, when the team has a list. Otherwise the page leads with the person to ask.
    var list = '', ask = person(who, S.place(pl), n, col ? 'playing on it' : t.age) + (col ? '' : '<a class="stick-btn" href="tryouts.html?age=' + n + (pl ? '&place=' + pl : '') + '"><span>Ask about ' + (/^(8|11|18)U/.test(t.age) ? 'an ' : 'a ') + t.age + ' spot</span></a>');
    if (hs) list = sheet('<h2>The roster</h2><ul class="men m">' + hs.map(function (r) {
      var p = r.split('|');
      return '<li><b>' + p[0] + '</b><strong>' + esc(p[1]) + '</strong><span>' + [p[2].replace(/\//g, ', '), p[3] ? 'Bats ' + hand(p[3][0]) + ', throws ' + hand(p[3][2]) : '', p[4] ? esc(p[4]) + (p[5] !== String(t.cls) ? ', class of ' + p[5] : '') : ''].filter(Boolean).join('. ') + '</span></li>';
    }).join('') + '</ul><p class="fine">As of December 2026.</p>');
    else if (yg) list = sheet('<h2>On the team so far</h2><ul class="boys">' + yg.split(', ').map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul><p class="fine">As of December 2026. First name and last initial until high school.</p>');
    if (col) ask = sheet('<h2>One of our two college teams.</h2><p>Black and Grey. Write the club to ask about playing on one.</p>' + ways(S.people.office));
    var pic = ch ? '<figure class="shot"><img src="img/' + ch.img + '.webp" width="' + ch.w + '" height="' + ch.h + '" alt="' + esc(ch.alt) + '"><figcaption>' + ch.team + ', champions, ' + ch.won.replace(/^An /, 'an ') + '.' + (ch.more ? ' ' + ch.more : '') + '</figcaption></figure>' : '';
    // the November stops that were for a boy this age in this place
    var where = t.group === 'High School' || t.group === 'Scout' ? (pl === 'south' || pl === 'north' ? pl : 'hs') : pl, nov = col ? '' : S.november.map(function (x) {
      var f = x.s.filter(function (y) { return n >= y[0] && n <= y[1] && y[3].split(' ').indexOf(where) >= 0; })[0];
      return f ? '<li><b>' + x.d + '</b><div><strong>' + x.at + (x.town ? ', ' + x.town : '') + '</strong><span>' + S.span(f) + ' at ' + f[2] + (f[4] ? ', ' + f[4] : '') + '.' + '</span></div></li>' : '';
    }).join('');
    if (nov) nov = '<h2 class="big">Where ' + t.age + ' tried out in November</h2><ul class="nov one-up">' + nov + '</ul><p>If you missed it, ask anyway.</p>';
    // who coaches that age there, by age only
    var cg = S.coaches.filter(function (c) { return c.id === (pl || 'dfw'); })[0], ca = !col && cg && cg.ages.filter(function (a) { return a[0] === t.age; })[0];
    var men = ca ? '<h2 class="big">Who coaches ' + t.age + (pl ? ' in ' + cg.name : '') + '</h2><ul class="names1">' + ca[1].split(', ').map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><p>We list coaches by age, not by team color.</p>' : '';
    // what this name did in Stix v Stix
    var red = S.vs.sat.r.indexOf(t.short) >= 0, pin = S.vs.sat.p.indexOf(t.short) >= 0, vs = '';
    if (red || pin) vs = '<h2 class="big">Stix v Stix, May 2026</h2><ul class="sat">' + S.vs.games.filter(function (g) { return g[2] === t.short || g[3] === t.short; }).map(function (g) { return '<li><b>Saturday ' + g[1] + '</b> against ' + (g[2] === t.short ? g[3] : g[2]) + ', ' + g[0] + '</li>'; }).join('') +
      '</ul><p>' + (red ? 'Red on Saturday, pinstripes on Sunday.' : 'Pinstripes on Saturday, red on Sunday.') + ' <a class="inl" href="stix-v-stix.html">The whole four days</a></p>';
    var win = { '2030-prospects': 'Second most wins of any Stix team in 2026.', '2030-premier': 'Fourth most wins of any Stix team in 2026.' }[t.slug];
    if (win) vs = '<h2 class="big">' + win + '</h2>' + vs;
    // The way up: every older team in his place, his own stick at the bottom
    var up = [], a;
    if (!col) {
      up.push(['', [['k', 'college.html', 'The college list']]]);
      if (n < 15) up.push(['15U+', [['r', 'teams.html#high-school', 'High school teams']]]);
      for (a = 17; a > n; a--) {
        if (n < 15 && a > 14) continue;
        var ol = S.teams.filter(function (x) { return x.age === a + 'U' && (n < 15 ? S.placeOf(x) === pl : !x.place || x.place === t.place); });
        if (ol.length) up.push([a + 'U', ol.map(function (x) { return [x.stick, 'team.html?t=' + x.slug, x.short]; })]);
      }
    }
    var climb = up.length ? '<section class="climb"><h2 class="big">All the way up</h2><p>' + (n < 15 ? 'The older teams in ' + (pl === 'dfw' ? 'DFW' : 'Stix ' + t.place) + ', then high school, then college.' : n === 17 ? 'What comes after 17U.' : 'The older high school teams, then college.') + ' Start at the bottom.</p><ol>' +
      up.map(function (u) { return '<li><b>' + u[0] + '</b><div>' + u[1].map(function (x) { return '<a class="stk offr tap ' + x[0] + '" href="' + x[1] + '">' + x[2] + '</a>'; }).join('') + '</div></li>'; }).join('') +
      '<li class="me"><b>' + t.age + '</b><div><span class="stk offr ' + t.stick + '">' + t.short + '</span></div></li></ol></section>' : '';
    var kin = S.teams.filter(function (x) { return x !== t && (col ? x.group === 'College' : x.age === t.age); });
    h += '<section class="t-b has"><div class="main">' + pic + (list || ask) + '</div><div class="side">' + (list ? '<div class="ask2">' + ask + '</div>' : '') + nov + men + vs + '</div></section>' + climb +
      '<section class="all"><h2 class="big">' + (col ? 'The other college team' : kin.length ? 'The other ' + t.age + (kin.length === 1 ? ' team' : ' teams') : 'The only ' + t.age + ' team we have') + '</h2>' + (kin.length ? '<ul class="lots2">' + kin.map(function (x) { return '<li><a href="team.html?t=' + x.slug + '">' + x.short + '<span>' + (x.town || '') + '</span></a>' + rule(x.stick) + '</li>'; }).join('') + '</ul>' : '') +
      '<p><a class="lk" href="teams.html">Back to all 78</a></p></section>';
    one.innerHTML = h;
    function size() { fit($('.t-h .stk'), 12); fitH($('.t-h h1')); fitAll('.climb .stk'); }
    whenFonts(size); onW.push(size);
  })();
  function hand(c) { return { R: 'right', L: 'left', S: 'both' }[c] || ''; }
  function fitH(e) { e.style.fontSize = ''; var s = parseFloat(getComputedStyle(e).fontSize), i = 0; while (i++ < 40) { var r = D.createRange(); r.selectNodeContents(e); if (r.getBoundingClientRect().right <= D.documentElement.clientWidth - 14) break; s -= 1.5; e.style.fontSize = s + 'px'; } }

  /* ---- tryouts.html, and the short version on the home page ---- */
  var form = $('form.form');
  if (form) (function () {
    var a = q('age'), p = q('place'), pos = '', stick = $('.paintbar b'), rings = all('.paintbar i'), btn = $('.stick-btn span', form), goes = $('.goes'), miss = $('.miss'), first = $('[name=first]', form);
    if (!/^([7-9]|1[0-8])$/.test(a)) a = ''; if (!S.place(p) && p !== 'any') p = '';
    function who() { return S.who(+a, p === 'any' ? '' : p); }
    function to(w) {                                                // the whole promise, in one line
      if (w.box) return 'This goes to the club’s own inbox, for ' + w.name + ', ' + w.role + '.';
      if (w.name === 'the club') return 'This goes to the club, and they’ll pass it to the right coach.';
      var pl = S.place(p), k = pl && pl.also && +a < 15 ? S.people[pl.also[1]] : null;
      return 'This goes to ' + w.name + ', ' + (w.role === 'Owner' ? 'one of the owners' : w.role) + '.' + (k ? ' Closer to ' + pl.also[0] + '? Write ' + k.name + ', ' + k.mail + '.' : '');
    }
    function paint() {
      var pl = S.place(p), nm = first.value.trim().split(' ')[0].slice(0, 14);
      [a, p, pos, nm].forEach(function (v, i) { rings[i].classList.toggle('on', !!v); });
      stick.textContent = [nm, a && a + 'U', pl ? pl.town.split(' or ')[0] : p && 'anywhere', pos && pos.toLowerCase()].filter(Boolean).join(', ') || 'Bare wood so far';
      fit(stick.parentNode, 11);
      btn.textContent = a && pl ? 'Ask about ' + a + 'U' + inTown(pl) : a ? 'Ask about ' + a + 'U' : 'Ask about a spot';
      goes.textContent = a && p ? to(who()) : a ? 'Now tell us where you live and you’ll see who it goes to.' : p ? 'Now tell us how old he is and you’ll see who it goes to.' : 'Tell us his age and your town and you’ll see who it goes to.';
      miss.textContent = '';
    }
    ages($('.ages'), [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], a, function (v) { a = v; paint(); });
    places($('.where'), p, function (v) { p = v; paint(); }, 'Elsewhere');
    var pk = $('.pick'); pk.innerHTML = ['Pitcher', 'Catcher', 'First', 'Second', 'Short', 'Third', 'Outfield'].map(function (x) { return '<button type="button" class="tap" aria-pressed="false" data-v="' + x + '"><span>' + x + '</span></button>'; }).join('');
    pk.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(pk, b); pos = b.dataset.v; paint(); });
    first.addEventListener('input', paint);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var need = !a ? ['How old is he?', $('.ages')] : !form.parent.value.trim() ? ['We need your name too.', form.parent] : !form.reach.value.trim() ? ['Leave a phone or an email so somebody can answer.', form.reach] : null;
      if (need) { miss.textContent = need[0]; if (need[1].focus && need[1].tagName === 'INPUT') need[1].focus(); else need[1].scrollIntoView({ block: 'center' }); return; }
      var w = who(), d = D.createElement('div'); d.className = 'sent'; d.setAttribute('role', 'status');
      d.innerHTML = 'That’s his stick.<small>This is a sample site, so nothing was sent and nothing was kept. On the real one it would be sitting with ' + (w.box || w.name === 'the club' ? 'the club' : w.name) + ' right now.</small>';
      form.replaceWith(d); $('.paintbar').classList.add('done'); $('.late').textContent = 'If you missed yours, ask us and we’ll tell you where to come.'; $('.pg-h').scrollIntoView(); d.tabIndex = -1; d.focus({ preventScroll: true });
    });
    whenFonts(paint); onW.push(paint);
    $('.nov').innerHTML = S.november.map(function (n) { return '<li><b>' + n.d + '</b><div><strong>' + n.at + (n.town ? ', ' + n.town : '') + '</strong><span>' + n.s.map(function (x) { return S.span(x) + ' at ' + x[2] + '.'; }).join(' ') + (n.who ? ' ' + n.who + '.' : '') + '</span></div></li>'; }).join('');
  })();

  /* ---- stix-v-stix.html ---- */
  var th = $('.thirteen');
  if (th) (function () {
    var day = 'sat', V = S.vs, names = V.sat.r.concat(V.sat.p);
    th.innerHTML = names.map(function (n) { return '<li><button type="button" class="stk offr tap" data-n="' + n + '">' + '<b>' + n + '</b>' + '</button></li>'; }).join('');
    function dress() { all('.stk', th).forEach(function (b) { var red = V.sat.r.indexOf(b.dataset.n) >= 0; if (day === 'sun') red = !red; b.classList.toggle('r', red); b.classList.toggle('pin', !red); }); }
    var days = $('.days'), note = $('.day-note');
    days.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(days, b); if (day !== b.dataset.v) all('p', th).forEach(function (p) { p.remove(); }); day = b.dataset.v; dress(); note.textContent = day === 'sat' ? 'Seven in red, six in pinstripes. Tap a team to see its Saturday.' : 'Everybody changed shirts. Six in red, seven in pinstripes.'; });
    th.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var li = b.parentNode, n = b.dataset.n;
      all('p', th).forEach(function (p) { if (p.parentNode !== li) p.remove(); }); if ($('p', li)) return;
      var g = V.games.filter(function (x) { return x[2] === n || x[3] === n; }), p = D.createElement('p');
      if (day === 'sun') { p.innerHTML = 'Sunday was the bracket. <a class="inl" href="#sunday">See it</a>'; li.appendChild(p); return; }
      p.innerHTML = '<b>Saturday at ' + g[0][0] + '</b><br>' + g.map(function (x) { return x[1] + ' against ' + (x[2] === n ? x[3] : x[2]); }).join('<br>'); li.appendChild(p);
    });
    dress();
    function kit(n) { return V.sat.r.indexOf(n) >= 0 ? 'r' : 'pin'; }
    all('.games').forEach(function (u) { u.innerHTML = V.games.filter(function (g) { return g[0] === u.dataset.f; }).map(function (g) { return '<li><time>' + g[1] + '</time><div class="stk offl ' + kit(g[2]) + '"><b>' + g[2] + '</b></div><div class="stk offr ' + kit(g[3]) + '"><b>' + g[3] + '</b></div></li>'; }).join(''); });
    // the bracket, in sticks
    var seeds = [4, 13, 5, 12, 1, 6, 11, 2, 7, 10, 3, 8, 9], y = {}, s = ''; seeds.forEach(function (n, i) { y[n] = 16 + i * 46 + (i > 3 ? 12 : 0) + (i > 6 ? 12 : 0) + (i > 9 ? 12 : 0); });
    function st(x1, y1, x2, y2, c) { var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * 2.6, ny = dx / L * 2.6, ux = dx / L * 14, uy = dy / L * 14; function f(v) { return v.toFixed(1); } return '<path fill="' + c + '" d="M' + f(x1) + ' ' + f(y1) + 'L' + f(x1 + ux + nx) + ' ' + f(y1 + uy + ny) + 'L' + f(x2 - ux + nx) + ' ' + f(y2 - uy + ny) + 'L' + f(x2) + ' ' + f(y2) + 'L' + f(x2 - ux - nx) + ' ' + f(y2 - uy - ny) + 'L' + f(x1 + ux - nx) + ' ' + f(y1 + uy - ny) + 'Z"/>'; }
    function sd(n, x) { return '<g transform="translate(' + x + ' ' + y[n] + ')">' + st(-4, 0, 84, 0, '#E9BF85') + '<circle cx="14" r="12" fill="#E9BF85"/><text class="sd" text-anchor="middle" x="14" y="4.6">' + n + '</text></g>'; }
    function game(x, a, b, when, field) { var m = (a + b) / 2; s += st(x, a - 9, x, b + 9, '#FFFBF3') + '<text x="' + (x - 7) + '" y="' + (m - 1) + '" text-anchor="end">' + when + '</text><text x="' + (x - 7) + '" y="' + (m + 13) + '" text-anchor="end" style="font-size:12px;fill:#B9AEA0">' + field + '</text>'; return m; }
    [4, 13, 5, 12, 6, 11, 7, 10, 8, 9].forEach(function (n) { s += sd(n, 4); });
    var A = game(84, y[4], y[13], '12:00', 'Carroll'), B = game(84, y[5], y[12], '2:00', 'Carroll'), C = game(84, y[6], y[11], '8:00', 'Carroll'), E = game(84, y[7], y[10], '8:00', 'Trinity'), F = game(84, y[8], y[9], '10:00', 'Trinity');
    [A, B, C, E, F].forEach(function (v) { s += st(78, v, 176, v, '#FFFBF3'); });
    [1, 2, 3].forEach(function (n) { s += sd(n, 92); });
    var G = game(172, A, B, '4:00', 'Carroll'), I = game(172, y[1], C, '10:00', 'Carroll'), J = game(172, y[2], E, '12:00', 'Trinity'), K = game(172, y[3], F, '2:00', 'Trinity');
    [G, I, J, K].forEach(function (v) { s += st(166, v, 262, v, '#FFFBF3'); });
    var M = game(258, G, I, '8:00', 'Trinity'), N = game(258, J, K, '10:00', 'Trinity');
    [M, N].forEach(function (v) { s += st(252, v, 334, v, '#ED1C24'); });
    s += st(330, M - 9, 330, N + 9, '#ED1C24') + '<text class="fin" x="321" y="' + ((M + N) / 2 - 2) + '" text-anchor="end">Final</text><text x="321" y="' + ((M + N) / 2 + 16) + '" text-anchor="end">Noon</text>';
    $('.bracket').innerHTML = s; $('.bracket').setAttribute('viewBox', '0 0 340 ' + (y[9] + 24));
    function size() { fitAll('.thirteen .stk'); }
    whenFonts(size); onW.push(size);
  })();

  /* ---- champions.html ---- */
  var ps = $('.posters');
  if (ps) (function () {
    ps.innerHTML = S.champs.map(function (c, i) { return '<figure class="post"><div class="stk ' + (/[235]/.test(i) ? 'offr' : 'offl') + ' ' + ['r', 'k', 'k', 'r', 'k', 'k', 'r'][i] + '">' + c.team + '</div><button type="button" class="tap" data-big="img/' + c.img + '.webp"><img src="img/' + c.img + '.webp" width="' + c.w + '" height="' + c.h + '" alt="' + esc(c.alt) + '"' + (i > 1 ? ' loading="lazy"' : '') + '></button><figcaption><b>' + c.won + '</b>' + (c.more ? c.more + ' ' : '') + (c.slug ? '<a class="inl" href="team.html?t=' + c.slug + '">See the team</a>' : '') + '</figcaption></figure>'; }).join('');
    $('.wins').innerHTML = S.mostWins.map(function (n, i) { return '<li><div class="stk offl ' + (/Black/.test(n) ? 'k' : i === 1 ? 'pr' : 'pm') + '" style="width:' + (97 - i * 4) + '%">' + n + '</div></li>'; }).join('');
    $('.olds').innerHTML = S.titles.map(function (y) { return '<div class="old"><h3>' + y[0] + '</h3><dl>' + y[1].map(function (g) { return '<dt>' + g[0] + '</dt><dd>' + g[1].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</dd>'; }).join('') + '</dl></div>'; }).join('');
  })();

  /* ---- college.html ---- */
  var find = $('.find input');
  if (find) (function () {
    var hits = $('.hits'), rows = [], yrs = Object.keys(S.archive).sort().reverse(), more = 24;
    yrs.forEach(function (y) { S.archive[y].split(';').forEach(function (r) { var p = r.split('|'); rows.push({ y: y, n: p[0], s: p[1], k: plain(p[0] + ' ' + p[1] + ' ' + (S.also[p[1]] || '')) }); }); });
    function plain(s) { return s.toLowerCase().replace(/[’'.]/g, '').replace(/-/g, ' '); }
    function draw() {
      var v = plain(find.value.trim()), m = v.length < 2 ? [] : rows.filter(function (r) { return v.split(/\s+/).every(function (w) { return (' ' + r.k).indexOf(' ' + w) >= 0; }); });
      if (v.length < 2) { hits.innerHTML = ''; return; }
      hits.innerHTML = '<p aria-live="polite">' + (m.length ? m.length + (m.length === 1 ? ' name' : ' names') : 'Nothing under “' + esc(find.value.trim()) + '.” Try just his last name.') + '</p>' +
        m.slice(0, more).map(function (r) { return '<div class="stk k offr two"><b>' + r.n + '</b><span>' + r.s + ', class of ' + r.y + '</span></div>'; }).join('') +
        (m.length > more ? '<button type="button" class="lk" style="margin-left:var(--pad)">Show all ' + m.length + '</button>' : '');
      var b = $('.lk', hits); if (b) b.onclick = function () { more = 999; draw(); };
    }
    find.addEventListener('input', function () { more = 24; draw(); });
    find.form.addEventListener('submit', function (e) { e.preventDefault(); find.blur(); });
    $('.try').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; find.value = b.textContent; more = 24; draw(); });
    if (q('q')) find.value = q('q').slice(0, 40); else if (wide()) find.value = 'TCU';      // on a computer one school is already looked up
    draw(); find.addEventListener('focus', function () { find.select(); });
    var box = $('.years .list');
    box.innerHTML = yrs.map(function (y) { return '<div><button type="button" class="stk k offl tap" aria-expanded="false" data-y="' + y + '">' + y + '</button></div>'; }).join('');
    function open(b) {
      all('.names', box).forEach(function (u) { if (u.parentNode !== b.parentNode) { u.previousSibling.setAttribute('aria-expanded', 'false'); u.remove(); } });
      var had = $('.names', b.parentNode); if (had) { had.remove(); b.setAttribute('aria-expanded', 'false'); return; }
      var u = D.createElement('ul'); u.className = 'names'; u.innerHTML = rows.filter(function (r) { return r.y === b.dataset.y; }).map(function (r) { return '<li><b>' + r.n + '</b><span>' + r.s + '</span></li>'; }).join('');
      b.parentNode.appendChild(u); b.setAttribute('aria-expanded', 'true');
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; open(b); var t = b.getBoundingClientRect().top; if (t < 0 || t > innerHeight * .6) b.scrollIntoView({ block: 'start' }); });
    open($('button', box));
  })();

  /* ---- pros.html ---- */
  var took = $('.took');
  if (took) (function () {
    took.innerHTML = S.pros.map(function (y) { return '<section><h2>' + y[0] + '</h2><ul>' + y[1].map(function (r) { var p = r.split('|'); return '<li><div class="stk k offr"><b style="font-weight:400">' + p[0] + '</b><span>' + p[1] + ', ' + (p[2] === 'FA' ? 'free agent' : /No/.test(p[2]) ? p[2] : p[2] + ' round') + '</span></div>' + (p[3] ? '<p>' + p[3] + '</p>' : '') + '</li>'; }).join('') + '</ul></section>'; }).join('');
    function size() { fitAll('.took .stk'); fit($('.one .stk')); }
    whenFonts(size); onW.push(size);
  })();

  /* ---- players.html ---- */
  var led = $('.led');
  if (led) (function () {
    var cls = '', pos = '';
    var W = { 'Left-handed pitchers': /LHP/, 'Right-handed pitchers': /RHP/, Catchers: /(^|\/)C(\/|$)/, 'Middle infielders': /MIF|SS|2B/, 'Corner infielders': /1B|3B/, Outfielders: /OF/ };
    function draw() {
      var n = 0, k = 0, h = S.teams.filter(function (t) { return S.rosters[t.slug] && (!cls || String(t.cls) === cls); }).map(function (t) {
        var r = S.rosters[t.slug].filter(function (x) { var p = x.split('|'); return p[5] !== 'y' && (!pos || W[pos].test(p[2])); }); n += r.length; k += r.length ? 1 : 0;
        return r.length ? '<h2><a href="team.html?t=' + t.slug + '" style="text-underline-offset:5px;text-decoration-thickness:2px">' + t.name + '</a></h2><ul class="men wide">' + r.map(function (x) { var p = x.split('|'), b = p[3] ? p[3] : ''; return wide() ? '<li><b>' + p[0] + '</b><strong>' + esc(p[1]) + '</strong><span>' + p[2].replace(/\//g, ', ') + '</span><span>' + (b ? 'Bats ' + hand(b[0]) + ', throws ' + hand(b[2]) : '') + '</span><span>' + esc(p[4]) + '</span><span>' + p[5] + '</span></li>' : '<li><b>' + p[0] + '</b><strong>' + esc(p[1]) + '</strong><span>' + [p[2].replace(/\//g, ', '), b ? 'Bats ' + hand(b[0]) + ', throws ' + hand(b[2]) : '', esc(p[4]) + ', ' + p[5]].filter(Boolean).join('. ') + '</span></li>'; }).join('') + '</ul>' : '';
      }).join('');
      led.innerHTML = h || '<p class="none">Nobody on these lists. Try another position.</p>';
      var what = pos ? pos.toLowerCase() : 'players'; if (n === 1) what = what.replace(/s$/, '');
      $('.count').textContent = (n || 'No') + ' ' + what + (n ? ' on ' + (k === 1 ? 'one team.' : NUM[k].toLowerCase() + ' of our teams.') : ' on these teams.');
    }
    var c = $('.cls'), o = $('.pos');
    c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(c, b); cls = b.dataset.v; draw(); });
    o.innerHTML = '<button type="button" class="tap" aria-pressed="true" data-v=""><span>Everybody</span></button>' + Object.keys(W).map(function (k) { return '<button type="button" class="tap" aria-pressed="false" data-v="' + k + '"><span>' + k + '</span></button>'; }).join('');
    o.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press(o, b); pos = b.dataset.v; draw(); });
    draw(); onW.push(draw);
  })();

  /* ---- coaches.html ---- */
  var lad = $('.ladders');
  if (lad) {
    lad.innerHTML = S.coaches.map(function (g, i) { return '<section class="ladder"><div class="stk offl ' + ['k', 'r', 'g'][i] + '">' + g.name + '</div><p class="run">' + g.run + '</p><dl>' + g.ages.map(function (a) { return '<div><dt>' + a[0] + '</dt><dd>' + a[1].split(', ').map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</dd></div>'; }).join('') + '</dl></section>'; }).join('');
    $('.bothl').innerHTML = S.both.map(function (b) { return '<li><b>' + b[1] + '</b><div><strong>' + b[0] + '</strong><br>' + b[2] + '</div></li>'; }).join('');
  }

  /* ---- contact.html ---- */
  // Everything hangs off three long sticks: the owners and the club, the towns, the high school classes.
  var rack = $('.rack');
  if (rack) rack.innerHTML = [
    ['r', 'Start here', [['Shane Davenport', 'Owner', 'davenport'], ['Hunter Lockwood', 'Owner. North high school teams too', 'lockwood'], ['The club', 'Not sure who? They’ll pass it on. Midland too', 'office']]],
    ['k', '14U and under, by town', [['Mid-Cities', '8U to 12U', 'capps'], ['Mid-Cities', '13U and 14U', 'beasley'], ['Frisco, McKinney, Argyle, Denton', 'Stix North Director', 'jordan'], ['Decatur', 'Stix Northwest', 'berry'], ['Mansfield', 'Stix Southeast', 'davenport'], ['Cedar Hill', 'Stix Southeast', 'neef'], ['Cleburne', 'Stix South Director, high school too', 'phillips'], ['Boyd and Wichita Falls', 'Stix West Director. Write the club and ask for him', 'mcintire']]],
    ['pm', 'High school, by class', [['2030', '15U', 'morphis'], ['2029', '16U', 'cramer'], ['2028', '17U', 'turner'], ['2027', '18U', 'mistich']]]
  ].map(function (g, k) {
    return '<div class="rk rk' + k + '"><h2 class="stk offl ' + g[0] + '">' + g[1] + '</h2><ul>' + g[2].map(function (r) {
      var p = S.people[r[2]], self = p.name === r[0] || r[2] === 'office';
      return '<li class="ct"><div><h3>' + r[0] + '</h3><p>' + (self ? r[1] : '<b>' + p.name + '</b>, ' + r[1].replace(/^Write/, 'write')) + '.</p>' + ways(p) + '</div></li>';
    }).join('') + '</ul></div>';
  }).join('');

  /* ---- any picture that opens big ---- */
  if ($('[data-big]')) (function () {
    var box = D.createElement('div'), from; box.className = 'box'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Picture');
    box.innerHTML = '<div class="tag menu-btn"><button type="button">Close</button></div><img alt=""><p></p>'; D.body.appendChild(box);
    function shut() { box.hidden = true; D.body.style.overflow = ''; if (from) from.focus({ preventScroll: true }); }
    function close() { window.OVER.shut(); }                        // the phone's own back button closes the picture too
    D.addEventListener('click', function (e) {
      var b = e.target.closest('[data-big]'); if (!b) return; from = b; var i = $('img', b), f = b.closest('figure'), c = f && $('figcaption', f);
      var im = $('img', box); im.src = b.dataset.big; im.alt = i.alt; $('p', box).textContent = b.dataset.say || (c ? c.innerText.replace(/\s*See the team\s*$/, '').replace(/\n+/g, '. ') : ''); box.hidden = false; D.body.style.overflow = 'hidden'; $('button', box).focus({ preventScroll: true }); window.OVER.open(shut);
    });
    box.addEventListener('click', close); D.addEventListener('keydown', function (e) { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'Tab') e.preventDefault(); });
  })();

  /* ---- 404.html ---- */
  var lost = $('.lost');
  if (lost) (function () {
    var t = S.teams[Math.floor(Math.random() * S.teams.length)], done = false; $('.lost-one').setAttribute('href', '#s-' + t.stick);   // the stick under there wears that team's paint
    lost.addEventListener('click', function (e) {
      if (done) { return; } done = true; e.preventDefault();
      $('.couch').classList.add('out'); $('.lost-say').innerHTML = 'It was ' + t.name + '. <a class="inl" href="team.html?t=' + t.slug + '">See the team</a>';
    });
  })();
})();
