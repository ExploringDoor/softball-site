/* Brick City Blast sample site: page renderer */
(function () {
  var D = BCB, A = BCB_ART, app = document.getElementById('app'), page = document.body.dataset.page;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var team = function (id) { return D.teams.filter(function (t) { return t.id === id; })[0]; };
  var tel = function (n) { return 'tel:+1' + n.replace(/\D/g, ''); };
  var first = function (n) { return n.split(' ')[0]; };
  var url = function (t) { return t.here ? 'teams.html?t=' + t.id : 'team-' + t.id + '.html'; };
  var label = function (t) { return t.age + ' ' + t.sport; };
  var full = function (t) { return label(t) + (t.tag ? ', Coach ' + t.tag : ''); };
  var door = function (t) { return t.age + ' ' + (t.tag || t.sport); };
  var art = function (t, cls) { return A.house({ tone: t.house[0], style: t.house[1], num: t.num, soft: t.sport === 'Softball' }, cls); };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var dt = function (s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); };
  function span(e) {
    var a = dt(e.s), b = dt(e.e), md = function (x) { return MON[x.getMonth()] + ' ' + x.getDate(); };
    if (e.s === e.e) return DAY[a.getDay()] + ', ' + md(a);
    if (e.league) return DAY[a.getDay()] + ', ' + md(a) + ' to ' + md(b);
    return DAY[a.getDay()] + (b - a < 1.3e8 ? ' and ' : ' to ') + DAY[b.getDay()] + ', ' + (md(a) + ' to ' + (a.getMonth() === b.getMonth() ? b.getDate() : md(b))).replace(/ /g, '\u00a0');
  }
  function chip(t) { return '<a class="dchip' + (t.sport === 'Softball' ? ' soft' : '') + '" href="' + url(t) + '" aria-label="' + full(t) + '">' + t.num + '</a>'; }
  var map = function (a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); };

  /* ---------- frame ---------- */
  var NAV = [['teams', 'Teams'], ['schedule', 'Schedule'], ['wins', 'Wins'], ['tryouts', 'Tryouts'], ['high-school', 'High school'], ['tournaments', 'Tournaments'], ['sponsors', 'Sponsors'], ['photos', 'Photos'], ['about', 'About'], ['contact', 'Contact']];
  var MORE = [['news', 'News'], ['register', 'Register'], ['index', 'Home']];
  var on = { team: 'teams', 'player-sample': 'high-school' }[page] || page;
  var li = function (n) { return '<a href="' + n[0] + '.html"' + (on === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; };
  function header() {
    return '<a class="skip" href="#main">Skip to the page</a><header class="top"><a class="brand" href="index.html" aria-label="Brick City Blast home"><img src="img/logo-plate.webp" alt="" width="58" height="58"><span>Brick City Blast</span></a>' +
      '<nav class="bar" aria-label="Main">' + NAV.map(li).join('') + '</nav><button class="mbtn" type="button" aria-expanded="false" aria-controls="menu">Menu</button></header>' +
      '<div class="menu" id="menu" hidden><div class="menu-in"><button class="mclose" type="button">Close</button><nav aria-label="Menu">' + NAV.map(li).join('') + '</nav><div class="menu-more">' + MORE.map(li).join('') + '</div></div></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="foot-in"><img src="img/bc-white.webp" alt="" width="34" height="50" loading="lazy"><div><p><b>Brick City Blast Baseball Club</b><br>' + D.po[1] + '<br>' + D.po[2] + '</p><p class="flinks">' + MORE.slice(0, 2).map(li).join('') + '<a href="contact.html">Contact</a><a href="' + D.facebook + '" rel="noopener">Facebook</a></p>' +
      '<p class="fine">Sample site built for Brick City Blast by Main Line Web Design. Not the club\'s official site.</p></div></div></footer>';
  }
  /* painted wall that opens an inside page, with one thing hung on it or standing in front of it */
  function wall(title, sub, thing, cls) { return '<section class="wall ' + (cls || '') + '"><div class="eave"></div><div class="face"><div class="in"><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + (thing || '') + '</div></div><div class="grass"></div></section>'; }
  var LISA = '<a href="' + tel(D.lisa.phone) + '">' + D.lisa.phone + '</a>';
  var ask = function (t) { return 'tryouts.html?t=' + t.id; };

  /* ---------- the street ---------- */
  var REC = { '9u': 'Matt\'s 8U team went 13-10 at Action Sports Center last spring.', '14u': 'Matt\'s 13U team went 12-9-1 at Action Sports Center last spring.', '15u-mervar': 'Bill\'s 14U team went 11-10-1 at Action Sports Center last spring.' };
  var FRIGHT = 'Played for the title at Fields of Fright and took second.';
  function street() {
    return '<div class="street" role="group" aria-label="Pick a front door">' + D.teams.map(function (t, i) {
      return '<button type="button" class="lot' + (t.sport === 'Softball' ? ' soft' : '') + '" style="order:' + (i * 10) + '" aria-pressed="false" aria-controls="porch" aria-label="' + full(t) + '">' + art(t) + '<span class="lbl"><b>' + t.age + '</b>' + (t.tag || t.sport) + '</span></button>';
    }).join('') + '<div class="porch" id="porch" aria-live="polite"></div></div>';
  }
  function next(t) { return D.events.filter(function (e) { return e.teams.indexOf(t.id) > -1; }); }
  function porch(t) {
    var n = next(t)[0], f = first(t.coach);
    var line = t.here ? (REC[t.id] ? REC[t.id] + ' ' : '') + 'Ask ' + f + ' about dates and open spots.' : (t.roster ? t.roster.length + ' players on the 2027 roster. ' : '') + (n ? 'First up: ' + n.name + ', ' + MON[dt(n.s).getMonth()] + ' ' + dt(n.s).getDate() + '.' : FRIGHT);
    return '<div class="porch-in"><p class="who"><b>' + label(t) + '</b>Coach ' + t.coach + '</p><p class="line">' + line + '</p>' +
      '<p class="acts">' + (t.here ? '<a class="btn" href="' + ask(t) + '">Ask about a spot</a>' : '<a class="btn" href="' + url(t) + '">Open the door</a><a class="btn line-b" href="' + ask(t) + '">Ask about a spot</a>') + '</p></div>';
  }
  function wireStreet(start) {
    var st = $('.street'); if (!st) return; var p = $('#porch'), lots = $$('.lot', st), cur = start || 0;
    function pick(i, tapped) {
      var top = tapped ? lots[i].getBoundingClientRect().top : 0; cur = i; lots.forEach(function (l, k) { l.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      var c = innerWidth >= 940 ? 9 : 3, row = Math.floor(i / c); p.style.order = (row * c + c - 1) * 10 + 5; p.style.setProperty('--at', ((i % c) + .5) / c * 100 + '%'); p.innerHTML = porch(D.teams[i]);
      if (tapped) { var moved = lots[i].getBoundingClientRect().top - top; if (moved) scrollBy(0, moved); } /* the tapped house stays under the thumb */
    }
    lots.forEach(function (l, i) { l.onclick = function () { pick(i, 1); }; });
    addEventListener('resize', function () { pick(cur); });
    pick(cur);
  }

  /* ---------- pieces ---------- */
  function wins(list) {
    return '<ul class="wins">' + list.map(function (w, i) { return '<li class="' + (i % 2 ? 'r' : '') + '"><span class="bk sm"><b>' + w.big + '</b></span><span class="bk lg"><span><b>' + w.t + '</b> ' + w.txt + '</span><i>' + w.when + '</i></span></li>'; }).join('') + '</ul>';
  }
  /* one = a team id: that team's page shows only its own league nights and no doors */
  function dates(list, one) {
    return '<ol class="dates">' + list.map(function (e) {
      var a = dt(e.s), pl = D.places[e.at];
      return '<li data-teams="' + e.teams.join(' ') + '"><span class="plaque"><i>' + MON[a.getMonth()] + '</i><b>' + a.getDate() + '</b></span><div><h3>' + e.name + '</h3><p>' + span(e) + '<br><a href="' + map(pl[0] + ', ' + pl[1]) + '" rel="noopener">' + pl[0] + '</a>, Dayton</p>' + (e.nights || e.note ? '<p class="nt">' + (e.nights ? (one ? e.nights[one] || e.nights.one : e.nights.all) + ' ' : '') + e.note + '</p>' : '') +
        (one ? '' : '<p class="chips">' + e.teams.map(function (id) { return chip(team(id)); }).join('') + '</p>') + '</div></li>';
    }).join('') + '</ol>';
  }
  var photo = function (k) { return D.photos.filter(function (x) { return x[0] === k; })[0]; };
  function pic(k, bare) {
    var p = photo(k), c = p[1];
    return '<figure class="pic"><button type="button" class="zoom" data-src="img/photos/' + k + '.webp" data-cap="' + esc(c) + '"><img src="img/photos/' + k + '.webp" width="' + p[2] + '" height="' + p[3] + '" alt="' + esc(p[4] || c) + '" loading="lazy"></button>' + (bare ? '' : '<figcaption>' + c + '</figcaption>') + '</figure>';
  }
  function pavers(list, extra) { return '<ul class="pavers">' + list.map(function (n) { return '<li><span>' + esc(n) + '</span></li>'; }).join('') + (extra || '') + '</ul>'; }
  function towns() {
    return '<section class="sec towns"><div class="in two"><div><h2>Players come from 17 towns</h2><p>That is just the 9U, 10U and 11U rosters. If your town is on here, you will know somebody.</p>' +
      '<ul class="signs" aria-hidden="true">' + D.towns.map(function (t) { return '<li>' + t[0] + '</li>'; }).join('') + '</ul><p><a class="btn" href="tryouts.html">Ask about a spot</a></p></div>' + townMap() + '</div></section>';
  }
  function townMap() {
    var o = D.towns[0], X = function (lo) { return +(212 + (lo - o[2]) * 53.1 * 8.1).toFixed(1); }, Y = function (la) { return +(214 - (la - o[1]) * 69 * 8.1).toFixed(1); };
    var side = { Dayton: 'l', Vandalia: 'a', Troy: 'l', Piqua: 'l', Englewood: 'l', 'West Milton': 'l', 'Tipp City': 'a', 'New Carlisle': 'b', Springfield: 'a', Urbana: 'b' };
    var line = function (pts) { return '<path class="road" d="M' + pts.map(function (p) { return X(p[1]) + ' ' + Y(p[0]); }).join('L') + '"/>'; };
    var s = '<svg class="tmap" viewBox="0 0 400 348" role="img" aria-label="Map of the 17 towns on the 9U, 10U and 11U rosters, with Huber Heights in the middle">';
    s += line([[39.845, -84.62], [39.866, -84.32], [39.871, -84.19], [39.868, -84.0], [39.90, -83.68]]) + line([[39.60, -84.235], [39.76, -84.19], [39.90, -84.19], [40.05, -84.19], [40.24, -84.225]]);
    s += '<g class="shield"><rect x="362" y="' + (Y(39.896) - 9) + '" width="34" height="17" rx="3"/><text x="379" y="' + (Y(39.896) + 4) + '">I-70</text><rect x="' + (X(-84.235) - 17) + '" y="329" width="34" height="17" rx="3"/><text x="' + X(-84.235) + '" y="342">I-75</text></g>';
    D.towns.forEach(function (t, i) {
      if (t[0] === 'Wapakoneta') { s += '<path d="M' + X(-84.225) + ' 3l-6 10h12z" fill="#17161a"/><text class="twn" x="' + (X(-84.225) + 11) + '" y="13">Wapakoneta, 50 miles north</text>'; return; }
      var x = X(t[2]), y = Y(t[1]), k = i ? 1 : 1.9, d = side[t[0]] || 'r';
      s += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-7 0L0-6.6L7 0H5V6.4H-5V0Z" fill="' + (i ? '#bc1c2c' : '#17161a') + '" stroke="#fffaf2" stroke-width="1.2"/><rect x="-1.7" y="1.4" width="3.4" height="5" fill="' + (i ? '#fffaf2' : '#ffd23f') + '"/></g>';
      if (!i) { s += '<text class="home" x="' + (x - 17) + '" y="' + (y + 31) + '">Huber<tspan x="' + (x - 17) + '" dy="15.5">Heights</tspan></text>'; return; }
      s += '<text class="twn" x="' + (d === 'l' ? x - 10 : d === 'r' ? x + 10 : x) + '" y="' + (d === 'b' ? y + 19 : d === 'a' ? y - 11 : y + 5) + '" text-anchor="' + (d === 'l' ? 'end' : d === 'r' ? 'start' : 'middle') + '">' + t[0] + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------- sample forms ---------- */
  function fld(l, name, type, extra) { return '<label class="f"><span>' + l + '</span>' + (type === 'area' ? '<textarea name="' + name + '" rows="3" ' + (extra || '') + '></textarea>' : '<input name="' + name + '" type="' + (type || 'text') + '" ' + (extra || '') + '>') + '</label>'; }
  function doors(name) { return '<div class="doors" role="group" aria-label="Team">' + D.teams.map(function (t) { return '<label class="door' + (t.sport === 'Softball' ? ' soft' : '') + '"><input type="radio" name="' + name + '" value="' + t.id + '" required><span><b>' + t.num + '</b></span><em>' + t.age + '<br>' + (t.tag || t.sport) + '</em></label>'; }).join('') + '</div>'; }
  function tags(legend, name, list, type, req) { return '<fieldset class="tags"><legend>' + legend + '</legend>' + list.map(function (p) { return '<label><input type="' + type + '" name="' + name + '" value="' + p + '"' + (req ? ' required' : '') + '><span>' + p + '</span></label>'; }).join('') + '</fieldset>'; }
  function wireForm(sel, say) {
    var f = $(sel); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = {}; new FormData(f).forEach(function (x, k) { v[k] = v[k] ? v[k] + ', ' + x : x; });
      var d = document.createElement('div'); d.className = 'sent'; d.tabIndex = -1; d.innerHTML = say(v) + '<p class="nt">This is a sample site. Nothing was sent.</p><button type="button" class="btn line-b">Start over</button>';
      f.hidden = true; f.after(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
      $('button', d).onclick = function () { d.remove(); f.reset(); f.hidden = false; f.dispatchEvent(new Event('change', { bubbles: true })); f.dispatchEvent(new Event('input', { bubbles: true })); };
    });
  }

  /* ---------- pages ---------- */
  var P = {};
  P.index = function () {
    var alt = 'Twelve Brick City Blast players in red holding out their rings, in front of a red brick house with Brick City Blast painted on the wall';
    var L = { tone: 'buff', style: 'garage', num: '10' }, R = { tone: 'orange', style: 'porch', num: '12', soft: 1 };
    return '<h1 class="vh">Brick City Blast, travel baseball and softball in Huber Heights, Ohio</h1>' +
      '<section class="hero"><a class="sceneway" href="#doors" tabindex="-1">' + A.wallPhone(alt, L, R) + A.wallWide(alt, L, R) + '</a>' +
      '<div class="hello"><p>Travel baseball and softball from Huber Heights, Ohio, the town they call Brick City.</p><a class="btn sun" href="#doors">Find your front door</a></div></section>' +
      '<section class="block" id="doors"><h2>Which door is yours?</h2><p class="lead">Nine teams, 7U to 15U. The house number is the age. Yellow doors are softball.</p>' + street() + '</section>' +
      '<section class="sec cal"><div class="in two"><div><h2>Spring starts in February</h2><p>These are the 2027 dates our teams are already signed up for. The small doors show who plays.</p><p><a class="more" href="schedule.html">All spring dates</a></p></div>' + dates(D.events.slice(0, 5)) + pic('white-rings-dusk') + '</div></section>' +
      '<section class="winwall"><div class="in"><h2>Wins that made the wall</h2>' + wins(D.wins.filter(function (w) { return !w.more; })) + '<p><a class="more" href="wins.html">The rest of the wall</a></p></div></section>' +
      '<section class="sec rings"><div class="in"><h2>Look for the rings</h2><p>When a Blast team wins one, this is the picture.</p><div class="trio">' + pic('love-my-mom') + pic('stripes-rings') + pic('red-rings-night') + '</div><p><a class="more" href="photos.html">All the photos</a></p></div></section>' +
      towns() +
      '<section class="walk"><div class="in"><h2>The front walk</h2><p>Eleven businesses help pay for uniforms, equipment and field work. Every one gets a brick here.</p>' + pavers(D.sponsors, '<li class="yours"><a href="sponsors.html">Put your name on one</a></li>') + '</div></section>';
  };
  P.teams = function () {
    return '<section class="block open" id="doors"><h1>Nine front doors</h1><p class="lead">Every Blast team for 2027, 7U to 15U. Tap a house to see who coaches it. Yellow doors are softball.</p>' + street() + '</section>' +
      '<section class="sec"><div class="in"><h2>Every coach, one list</h2><ul class="roll">' + D.teams.map(function (t) { return '<li>' + chip(t) + '<a class="nm" href="' + url(t) + '"><b>' + label(t) + '</b>' + t.coach + '</a><a class="ph" href="' + ask(t) + '" aria-label="Ask about a spot, ' + full(t) + '">Ask about a spot</a></li>'; }).join('') + '</ul></div></section>' + towns();
  };
  var SIDE = { '14u-softball': ['lady-blast-14u-2026', 'October 2026', FRIGHT] };
  P.team = function () {
    var i = D.teams.map(function (t) { return t.id; }).indexOf(document.body.dataset.team), t = D.teams[i], n = D.teams.length, L = D.teams[(i + n - 1) % n], R = D.teams[(i + 1) % n], ev = next(t), sd = SIDE[t.id];
    return '<section class="yard"><div class="houses"><a class="nbr l" href="' + url(L) + '" aria-label="Next door: ' + full(L) + '">' + art(L) + '</a><div class="mine">' + art(t, 'lit') + '</div><a class="nbr r" href="' + url(R) + '" aria-label="Next door: ' + full(R) + '">' + art(R) + '</a></div>' +
      '<div class="lawn"><div class="in"><h1>' + label(t) + '</h1><p class="co">Coach ' + t.coach + '</p>' + (REC[t.id] ? '<p class="rec">' + REC[t.id] + '</p>' : '') + '<p class="acts"><a class="btn light" href="' + ask(t) + '">Ask about a spot</a><a class="btn line-w" href="' + tel(D.lisa.phone) + '">Call Lisa, ' + D.lisa.phone + '</a></p></div></div></section>' +
      (t.roster ? '<section class="rwall"><div class="in"><h2>2027 roster</h2><ul class="roster">' + t.roster.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '<i>' + p[2].replace('MIF', 'Middle infield') + '</i></span></li>'; }).join('') + '</ul></div></section>' : '') +
      (ev.length ? '<section class="sec cal"><div class="in two"><div><h2>Spring 2027</h2><p>' + (ev.length === 1 ? 'One date' : ev.length + ' dates') + ' on the calendar so far.</p><p><button type="button" class="btn ics" data-team="' + t.id + '">Add to my calendar</button></p></div>' + dates(ev, t.id) + '</div></section>' : '') +
      (sd ? '<section class="sec' + (ev.length ? ' cream' : '') + '"><div class="in two mid">' + pic(sd[0], 1) + '<div><h2>' + sd[1] + '</h2><p>' + sd[2] + '</p></div></div></section>' : '') +
      '<section class="knock"><div class="in"><h2>Want a spot on the ' + (t.sport === 'Softball' ? t.age + ' softball' : t.age) + ' team?</h2><p>Tell ' + first(t.coach) + ' about your player.</p><p class="acts"><a class="btn light" href="' + ask(t) + '">Knock on the door</a></p></div></section>' +
      '<nav class="nextdoor" aria-label="Next door"><a href="' + url(L) + '"><span>Next door, left</span><b>' + door(L) + '</b></a><a href="' + url(R) + '"><span>Next door, right</span><b>' + door(R) + '</b></a></nav>';
  };
  var ONCAL = ['8u', '9u', '10u', '11u', '14u'];
  P.schedule = function () {
    return wall('Schedule', 'Spring 2027. Pick a door to see one team.', A.thing('calendar', ['FEB', '14'])) + '<section class="sec cal"><div class="in narrow"><div class="filter doors" role="group" aria-label="Show one team"><button type="button" class="door all" data-t="" aria-pressed="true"><span><b>All</b></span></button>' + ONCAL.map(function (id) { var t = team(id); return '<button type="button" class="door" data-t="' + id + '" aria-pressed="false" aria-label="' + label(t) + '"><span><b>' + t.num + '</b></span></button>'; }).join('') + '</div>' +
      '<p class="count" aria-live="polite"></p>' + dates(D.events) + '<p><button type="button" class="btn ics">Add these to my calendar</button></p><p class="nt">Softball and 15U dates come from the coach: ' + D.teams.filter(function (t) { return ONCAL.indexOf(t.id) < 0; }).map(function (t) { return '<a href="' + url(t) + '">' + label(t) + (t.tag ? ' ' + t.tag : '') + '</a>'; }).join(', ') + '.</p></div></section>';
  };
  P.wins = function () {
    return wall('Wins', 'Highlights from the last two seasons, laid in brick.', A.thing('banners')) + '<section class="winwall"><div class="in">' + wins(D.wins) + '</div></section>' +
      '<section class="sec"><div class="in two mid"><div><h2>13U, March 15, 2026</h2><p>St. Patrick\'s Day weekend in Cincinnati. Four games, four wins, 51 runs scored and four allowed.</p></div>' + pic('13u-mvp-2026') + '</div></section>' +
      '<section class="rwall dark"><div class="in"><h2>Season records</h2><p>League and tournament games in Action Sports Center events.</p><ul class="roster recs">' + D.records.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '<i>' + r[2] + '</i></span></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="in"><div class="trio duo">' + pic('18u-woodbat-2025') + pic('finalist-yalls') + '</div></div></section>';
  };
  P.tryouts = function () {
    return wall('Tryouts', 'Pick a door and tell the coach about your player.', A.thing('yardsign')) + '<section class="sec"><div class="in narrow"><form class="form" id="tryf"><h2>Which team?</h2>' + doors('team') + '<div class="coachline" aria-live="polite"></div><h2>Your player</h2><div class="g2">' + fld('Player\'s first name', 'player', 'text', 'required') + fld('Age this spring', 'age', 'number', 'min="6" max="16" inputmode="numeric" required') + '</div>' + tags('Positions', 'pos', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet'], 'checkbox') + '<h2>You</h2><div class="g2">' + fld('Your name', 'parent', 'text', 'autocomplete="name" required') + fld('Phone', 'phone', 'tel', 'autocomplete="tel" required') + '</div>' + fld('Anything the coach should know', 'msg', 'area') + '<button class="btn" type="submit">Knock</button><p class="nt">Sample form. It does not send anything.</p></form></div></section>' +
      '<section class="sec cream"><div class="in"><h2>What a Blast year looks like</h2><ol class="year"><li><h3>Fall</h3><p>Fall ball starts in early August, with games and tournaments.</p></li><li><h3>Winter</h3><p>Practice starts back up in January in Dayton.</p></li><li><h3>Spring</h3><p>The main season, March into July. A regular league at Action Sports Center plus tournaments, most of them around Dayton, Cincinnati and Columbus.</p></li></ol><p>Each coach sets the plan for his own team.</p></div></section>' +
      '<section class="sec"><div class="in two mid"><div><h2>Not sure which door?</h2><p>Call Lisa Knueve, the club president, at ' + LISA + '.</p></div>' + pic('red-rings-dirt') + '</div></section>';
  };
  P.register = function () {
    return wall('Register', 'Picked for a team? Here is the 2026/2027 player contract, without the printer.', A.thing('clipboard')) + '<section class="sec"><div class="in narrow"><h2>What you are agreeing to</h2><ul class="plain"><li>You and your player commit to the 2026/2027 season with your division\'s team.</li><li>Both the coach and the player have to agree before a player is released.</li><li>Fees collected are nonrefundable.</li><li>Be on time for practices and games, or tell the coach ahead of time.</li><li>Good sportsmanship is always demanded. Treat players, coaches, officials and spectators with respect.</li></ul>' +
      '<form class="form" id="regf"><h2>Team</h2>' + doors('team') + '<div class="g2">' + fld('Player\'s name', 'player', 'text', 'required') + fld('Parent\'s name', 'parent', 'text', 'autocomplete="name" required') + fld('Phone', 'phone', 'tel', 'autocomplete="tel" required') + fld('Email', 'email', 'email', 'autocomplete="email" required') + '</div>' + fld('Type your name to sign', 'sign', 'text', 'required class="sig"') + '<label class="ck"><input type="checkbox" required><span>We have read the contract and we agree.</span></label><button class="btn" type="submit">Sign and send</button><p class="nt">Sample form. It does not send anything, and no payment is taken here.</p></form></div></section>';
  };
  P['high-school'] = function () {
    var two = D.teams.filter(function (t) { return t.age === '15U'; });
    return wall('High school', 'For 15U families, and for college coaches who want a direct line.', A.thing('school')) + '<section class="sec"><div class="in"><h2>Two 15U teams</h2><div class="two mid"><div class="pair">' + two.map(function (t) { return '<a class="hcard" href="' + ask(t) + '">' + art(t) + '<b>Coach ' + t.coach + '</b><u>Ask about a spot</u></a>'; }).join('') + '</div><p class="big">"Prepare players for High School and College advancement."</p></div></div></section>' +
      '<section class="sec cream"><div class="in two mid"><div><h2>A page for every 15U player</h2><p>Positions, bats and throws, grad year, video, his coach\'s name and one tap to ask about him. One page a college coach can open from a text.</p><p class="acts"><a class="btn" href="player-sample.html">See the sample player</a></p></div>' + playerDoor() + '</div></section>' +
      '<section class="sec"><div class="in two mid">' + pic('18u-chalk') + '<div><h2>The 18U summer of 2025</h2><p>Won the wood bat tournament in June. Went 5-0 in Bellefontaine in July and won the Crooked Number Crusher.</p></div></div></section>';
  };
  function playerDoor() { return '<a class="minip" href="player-sample.html" aria-label="Open the sample player page"><span class="bigdoor"><span>00</span></span><span class="mp-t"><b>Sample player</b>Shortstop, pitcher<br>Class of 2030</span></a>'; }
  P['player-sample'] = function () {
    var c = team('15u-ross'), nums = [['7.2', '60 yard dash', 'seconds'], ['78', 'Infield velocity', 'mph'], ['84', 'Exit velocity', 'mph'], ['76', 'Fastball', 'mph']], pos = ['Shortstop', 'Pitcher', 'Second base'];
    return '<section class="wall plate"><div class="eave"></div><div class="face"><div class="in"><div class="bigdoor" aria-hidden="true"><span>00</span></div><div><h1>Sample player</h1><p>Class of 2030. Bats right, throws right.</p></div></div></div><div class="grass"></div></section>' +
      '<section class="sec"><div class="in narrow"><h2>Positions</h2><ul class="posrow">' + pos.map(function (p, i) { return '<li' + (i ? '' : ' class="on"') + '>' + p + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="rwall"><div class="in"><h2>Numbers</h2><ul class="roster recs">' + nums.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '<i>' + n[2] + '</i></span></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="in narrow"><h2>Video</h2><ul class="vids" aria-live="polite">' + [['Fielding', '12 ground balls'], ['Hitting', '10 swings, two angles'], ['Pitching', 'Fastball, changeup']].map(function (v) { return '<li><button type="button" class="vid"><b>' + v[0] + '</b><span>' + v[1] + '</span></button></li>'; }).join('') + '</ul></div></section>' +
      '<section class="knock"><div class="in"><h2>His coach: ' + c.coach + '</h2><p>15U Baseball</p><p class="acts"><a class="btn light" href="contact.html?about=player">Ask about this player</a><a class="btn line-w" href="high-school.html">Back to high school</a></p></div></section>';
  };
  P.tournaments = function () {
    return '<section class="hostlawn"><div class="in"><h1>We host</h1><p class="lead">Come play in Brick City.</p><ul class="ysigns">' + D.hosted.map(function (h) {
      return '<li><div class="ysign"><img src="img/photos/' + h.img + '.webp" alt="' + esc(h.alt) + '" width="1300" height="975"><h2>' + h.name + '</h2><p class="when">' + h.month + '. Last one was ' + h.last + '.</p><dl><div><dt>Ages</dt><dd>' + h.ages + '</dd></div>' + (h.fee ? '<div><dt>Cost</dt><dd>' + h.fee + '</dd></div>' : '') + '<div><dt>Where</dt><dd><a href="' + map(h.place + ', OH 45424') + '" rel="noopener">' + h.place + '</a></dd></div></dl><a class="btn" href="#tourf" data-ev="' + esc(h.name) + '">Bring your team</a></div></li>';
    }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="in narrow"><h2>Tell me when entries open</h2><form class="form" id="tourf">' + tags('Which one?', 'which', D.hosted.map(function (h) { return h.name; }), 'checkbox') + tags('Your age group', 'age', ['8U', '9U', '10U', '11U', '12U', '13U', '14U'], 'radio', 1) + '<div class="g2">' + fld('Team name', 'team', 'text', 'required') + fld('Town', 'town') + fld('Your name', 'name', 'text', 'autocomplete="name" required') + fld('Phone', 'phone', 'tel', 'autocomplete="tel" required') + '</div><button class="btn" type="submit">Keep me posted</button><p class="nt">Sample form. It does not send anything.</p></form><p class="after">Questions about either one go to Lisa Knueve, ' + LISA + '.</p></div></section>';
  };
  P.sponsors = function () {
    var lev = [['Team sponsor', 'Team, $500 and up', 'Goes to one team for equipment, tournaments and the rest. Your business is advertised on our Facebook page and on this site.'], ['Blast League sponsor', 'Blast League, $1,000 and up', 'Helps run the whole club. Facebook, this site, and your name on a banner at each home field.'], ['Player sponsor', 'Player', 'Covers one player\'s fees, and only goes to that.']];
    return wall('Sponsors', 'The people who help pay for the uniforms.', A.thing('ladder')) + '<section class="walk"><div class="in">' + pavers(D.sponsors, '<li class="yours"><a id="liveName" href="#spf">Your name here</a></li>') + '</div></section>' +
      '<section class="sec"><div class="in narrow"><form class="form" id="spf"><h2>See your name in brick</h2><div class="trybrick"><span id="tryName">Your name here</span></div>' + fld('Business name', 'biz', 'text', 'maxlength="34" autocomplete="organization" required') +
      '<fieldset class="levels"><legend>Pick a level</legend>' + lev.map(function (l, i) { return '<label><input type="radio" name="level" value="' + l[0] + '"' + (i ? '' : ' checked') + '><span><b>' + l[1] + '</b>' + l[2] + '</span></label>'; }).join('') + '</fieldset>' +
      '<div class="g2">' + fld('Contact name', 'name', 'text', 'autocomplete="name" required') + fld('Phone', 'phone', 'tel', 'autocomplete="tel" required') + '</div><button class="btn" type="submit">Send it to Lisa</button><p class="nt">Sample form. It does not send anything.</p></form></div></section>' +
      '<section class="sec cream"><div class="in two"><div><h2>Rather mail a check?</h2><p>' + D.po.join('<br>') + '</p><p>The club is a 501(c)(3).</p></div><div id="kroger"><h2>Shop at Kroger? That helps too.</h2><ol class="steps"><li>Go to <a href="https://www.krogercommunityrewards.com" rel="noopener">krogercommunityrewards.com</a>.</li><li>Sign in, or make an account.</li><li>Find Brick City Blast and click enroll.</li></ol><p>After that, scan your Plus Card like always. The club earns rewards on what you buy.</p></div></div></section>';
  };
  P.about = function () {
    return wall('Attitude = Effort = Development', '', A.thing('door'), 'motto') + '<section class="sec"><div class="in narrow"><p class="big">"Character is revealed in times of adversity and baseball provides that adversity."</p><p>Brick City Blast focuses on consistent hard work, striving to become a better ballplayer and believing in yourself. We put young players in extremely competitive situations on purpose. It helps them in baseball, and it helps them in life.</p><h2>Program goals</h2><ul class="plain"><li>Every player gets to learn, develop and improve on a regular basis.</li><li>An atmosphere that encourages mental, social and emotional maturity.</li><li>Successful teams at all levels.</li><li>Players ready for high school and college ball.</li></ul></div></section>' +
      '<section class="sec cream"><div class="in two mid"><div><h2>Why Brick City</h2><p>Huber Heights was long promoted as America\'s largest community of brick homes. Charles Huber built more than 10,000 of them. People around here call it Brick City, and it is on the front of our jerseys.</p></div>' + pic('red-rings-bleachers') + '</div></section>' +
      '<section class="platewall"><div class="in"><h2>Who runs it</h2><ul class="plates">' + D.board.map(function (b) { return '<li><b>' + b.name + '</b><span>' + b.role + '</span></li>'; }).join('') + '</ul><p>Got a question? <a href="contact.html">Start with Lisa</a>.</p></div></section>';
  };
  var pane = function (k, r) { return '<i style="flex:' + r + ';aspect-ratio:' + r + '"><img src="img/photos/' + k + '.webp" alt=""></i>'; };
  P.photos = function () { return wall('Photos', 'Tap one to see it big.', '<div class="thing panes" aria-hidden="true">' + pane('red-rings-bleachers', 1.333) + pane('lady-blast-14u-2026', 1.02) + '</div>') + '<section class="sec"><div class="in album">' + D.photos.map(function (p) { return pic(p[0]); }).join('') + '</div></section>'; };
  P.news = function () {
    return wall('News', 'What the club has been up to.', A.thing('paper')) + '<section class="sec"><div class="in narrow"><ul class="news">' + D.news.map(function (n) { return '<li><p class="d">' + n.d + '</p><h2>' + n.h + '</h2>' + (n.p ? '<p>' + n.p + '</p>' : '') + (n.to ? '<p><a class="more" href="' + n.to[0] + '">' + n.to[1] + '</a></p>' : '') + (n.img ? pic(n.img) : '') + '</li>'; }).join('') + '</ul><p><a class="more" href="' + D.facebook + '" rel="noopener">More on our Facebook page</a></p></div></section>';
  };
  P.contact = function () {
    return wall('Contact', 'Start with Lisa. She is the president.', A.thing('mailbox')) + '<section class="sec"><div class="in two"><div class="lisa"><h2>' + D.lisa.name + '</h2><p>' + D.lisa.role + '</p><p class="acts"><a class="btn" href="' + tel(D.lisa.phone) + '">Call ' + D.lisa.phone + '</a></p>' +
      '<h3>Email the club</h3><p><a class="em" href="mailto:' + D.clubEmail + '">' + D.clubEmail + '</a></p><h3>12U softball</h3><p><a class="em" href="mailto:' + D.softballEmail + '">' + D.softballEmail + '</a></p><h3>Asking about one team?</h3><p><a href="tryouts.html">Knock on that door</a> and tell its coach about your player.</p></div>' +
      '<div><h2>Leave a note</h2><form class="form" id="conf"><div class="g2">' + fld('Your name', 'name', 'text', 'autocomplete="name" required') + fld('Phone or email', 'reach', 'text', 'required') + '</div>' + fld('Your note', 'msg', 'area', 'required') + '<button class="btn" type="submit">Drop it in the mailbox</button><p class="nt">Sample form. It does not send anything.</p></form></div></div></section>' +
      '<section class="sec cream"><div class="in two"><div><h2>Where we play</h2><ul class="fields">' + D.fields.map(function (f) { return '<li><b>' + f[0] + '</b>' + f[1] + '<br><a href="' + map(f[1]) + '" rel="noopener">Directions</a></li>'; }).join('') + '</ul></div><div><h2>Mail</h2><p>' + D.po.join('<br>') + '</p><h2>Facebook</h2><p><a href="' + D.facebook + '" rel="noopener">Brick City Blast on Facebook</a></p></div></div></section>';
  };

  /* ---------- render ---------- */
  app.innerHTML = A.defs() + header() + '<main id="main">' + (P[page] || P.index)() + '</main>' + footer() + '<div class="lb" role="dialog" aria-modal="true" aria-label="Photo" hidden><button type="button" class="lbx">Close</button><img alt=""><p></p></div>';
  var asked = team(new URLSearchParams(location.search).get('t'));
  wireStreet(asked ? D.teams.indexOf(asked) : 0);
  if (asked && page === 'teams') $('#porch').scrollIntoView({ block: 'center', behavior: 'instant' });

  /* menu */
  var menu = $('#menu'), mb = $('.mbtn'), mc = $('.mclose');
  function setMenu(o) { menu.hidden = !o; mb.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('lock', o); (o ? mc : mb).focus(); }
  mb.onclick = function () { setMenu(true); }; mc.onclick = function () { setMenu(false); };

  /* photos */
  var lb = $('.lb'), back;
  function shut() { lb.hidden = true; document.body.classList.remove('lock'); if (back) back.focus(); }
  $$('.zoom').forEach(function (b) { b.onclick = function () { back = b; $('img', lb).src = b.dataset.src; $('img', lb).alt = b.dataset.cap; $('p', lb).textContent = b.dataset.cap; lb.hidden = false; document.body.classList.add('lock'); $('.lbx').focus(); }; });
  lb.onclick = function (e) { if (e.target.tagName !== 'IMG') shut(); };
  addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (!lb.hidden) shut(); else if (!menu.hidden) setMenu(false); });

  /* sample clips: there is no video behind them, so a tap says so */
  $$('.vid').forEach(function (b) { b.onclick = function () { b.classList.add('off'); $('span', b).textContent = 'Sample clip, no video behind it.'; }; });

  /* schedule doors */
  var pickT = '';
  if (page === 'schedule') {
    var btns = $$('.filter .door'), count = $('.count');
    var show = function (id) {
      pickT = id; var n = 0; btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === id ? 'true' : 'false'); });
      $$('.dates > li').forEach(function (l) { var ok = !id || l.dataset.teams.split(' ').indexOf(id) > -1; l.hidden = !ok; if (ok) n++; });
      count.innerHTML = id ? '<b>' + label(team(id)) + '</b>, Coach ' + team(id).coach + ': ' + n + (n === 1 ? ' date' : ' dates') : '<b>All teams</b>: ' + n + ' dates';
    };
    btns.forEach(function (b) { b.onclick = function () { show(b.dataset.t); }; }); show('');
  }
  /* calendar file */
  $$('.ics').forEach(function (b) {
    b.onclick = function () {
      var id = b.dataset.team || pickT, z = function (s, plus) { var d = dt(s); d.setDate(d.getDate() + (plus || 0)); return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
      var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Brick City Blast sample//EN'];
      D.events.filter(function (e) { return !id || e.teams.indexOf(id) > -1; }).forEach(function (e, i) {
        var p = D.places[e.at];
        out.push('BEGIN:VEVENT', 'UID:bcb-' + e.s + '-' + i + '@sample', 'DTSTAMP:20261224T000000Z', 'DTSTART;VALUE=DATE:' + z(e.s), 'DTEND;VALUE=DATE:' + z(e.league ? e.s : e.e, 1), 'SUMMARY:' + (id ? 'Blast ' + team(id).age + ': ' : 'Blast: ') + e.name + (e.league ? ' begins' : ''), 'LOCATION:' + (p[0] + ', ' + p[1]).replace(/,/g, '\\,'), 'END:VEVENT');
      });
      out.push('END:VCALENDAR'); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([out.join('\r\n')], { type: 'text/calendar' })); a.download = 'brick-city-blast' + (id ? '-' + id : '') + '-2027.ics'; document.body.appendChild(a); a.click(); a.remove();
    };
  });

  /* forms */
  var tf = $('#tryf');
  if (tf) {
    var cl = $('.coachline'), upd = function () { var r = tf.elements.team.value, t = r && team(r); cl.innerHTML = t ? 'Behind this door: <b>Coach ' + t.coach + '</b>' : ''; };
    tf.addEventListener('change', upd); var q = new URLSearchParams(location.search).get('t'); if (q && team(q)) { $('input[value="' + q + '"]', tf).checked = true; } upd();
    wireForm('#tryf', function (v) { var t = team(v.team); return '<h2>Knock, knock.</h2><p>' + esc(v.player) + ', age ' + esc(v.age) + ', for ' + label(t) + (v.pos ? '. ' + esc(v.pos) : '') + '. This note is for Coach ' + t.coach + '.</p>'; });
  }
  $$('[data-ev]').forEach(function (b) { b.addEventListener('click', function () { $$('#tourf [name="which"]').forEach(function (c) { c.checked = c.value === b.dataset.ev; }); }); });
  if (page === 'contact' && /about=player/.test(location.search)) { $('#conf').elements.msg.value = 'Hi Coach Ross, I would like to talk about number 00, your class of 2030 shortstop.'; $('#conf').scrollIntoView({ block: 'center' }); }
  wireForm('#regf', function (v) { return '<h2>Signed.</h2><p>' + esc(v.player) + ' is down for ' + label(team(v.team)) + '.</p>'; });
  wireForm('#tourf', function (v) { return '<h2>You are on the list.</h2><p>' + esc(v.team) + ', ' + esc(v.age) + (v.which ? ', for the ' + esc(v.which) : '') + '.</p>'; });
  wireForm('#conf', function (v) { return '<h2>Mail is in.</h2><p>Thanks, ' + esc(v.name) + '.</p>'; });
  wireForm('#spf', function (v) { return '<h2>Thank you, ' + esc(v.biz) + '.</h2><p>' + esc(v.level) + '. This one goes to Lisa Knueve.</p>'; });
  var sp = $('#spf'); if (sp) sp.addEventListener('input', function () { var n = sp.elements.biz.value.trim() || 'Your name here'; $('#tryName').textContent = n; $('#liveName').textContent = n; });
})();
