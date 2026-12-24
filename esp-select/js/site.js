/* ESP Select Baseball and ESP Elite Softball sample site. Plain JS, no build step. */
(function () {
  'use strict';
  var D = window.ESP, G = window.ESPGEN, C = D.club, KEY = 'espselect_';
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var P = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function sget(k) { try { return localStorage.getItem(KEY + k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(KEY + k, v); } catch (e) { } }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function eyebrow(t) { return '<p class="eyebrow"><i aria-hidden="true"></i>' + t + '</p>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function fac(id, alt, cls) { return pic('img/fac/' + id + '-t.webp', 1600, 778, alt, cls, 'img/fac/' + id + '.webp'); }
  function team(id) { return G.teams.filter(function (t) { return t.id === id; })[0]; }
  function staff(id) { return D.staff.filter(function (s) { return s.id === id; })[0]; }
  function initials(n) { return n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(eb, h, p) { return '<div class="hd">' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '" ' + (extra || '') + '>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function btn(href, label, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '"><span>' + label + '</span></a>'; }
  function sbtn(label, cls) { return '<button class="btn ' + (cls || '') + '" type="submit"><span>' + label + '</span></button>'; }

  /* which side of the club is this page on */
  var tm = page === 'team' ? team(qs('id')) : null;
  var side = page === 'baseball' ? 'b' : page === 'softball' ? 's' : tm ? tm.side : (['facility', 'training', 'camps'].indexOf(page) > -1 ? 'f' : (qs('side') === 's' ? 's' : qs('side') === 'b' ? 'b' : ''));
  if (side === 'b' || side === 's') sset('side', side);
  var lastSide = sget('side') === 's' ? 's' : 'b';

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['training.html', 'Lessons and Rentals'], ['camps.html', 'Camps'], ['coaches.html', 'Staff'], ['news.html', 'News']];
  var MORE = [['facility.html', 'Take a Tour'], ['about.html', 'About ESP'], ['photos.html', 'Photos'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="top__in"><a class="brand" href="index.html" aria-label="ESP home"><img src="img/logo/esp.webp" alt="ESP Elite Sports Performance" width="375" height="150"></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sm top__cta" href="training.html#book"><span>Book a lesson</span></a>' +
      '<button class="menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i aria-hidden="true"></i><em>Menu</em></button></div>' +
      '<div class="switch" role="navigation" aria-label="Choose a side of the club"><div class="switch__in">' +
      '<a href="baseball.html"' + (side === 'b' ? ' aria-current="true"' : '') + '><b>Baseball</b><span>ESP Select</span></a>' +
      '<a href="softball.html"' + (side === 's' ? ' aria-current="true"' : '') + '><b>Softball</b><span>ESP Elite</span></a>' +
      '<a href="facility.html"' + (side === 'f' ? ' aria-current="true"' : '') + '><b>Facility</b><span>Training center</span></a>' +
      '</div></div>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo/esp.webp" alt="ESP" width="375" height="150"><button class="menu" id="menuClose" type="button"><em>Close</em></button></div><div class="sheet__in">' + NAV.concat(MORE).map(a).join('') + '<a href="' + C.shop + '" target="_blank" rel="noopener">Shop spiritwear</a></div><div class="sheet__f"><a class="btn" href="training.html#book"><span>Book a lesson</span></a><a class="btn btn--line" href="' + tel(C.phone) + '"><span>Call ' + C.phone + '</span></a></div></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in"><div class="foot__a"><img src="img/logo/esp.webp" alt="ESP" width="375" height="150"><p>' + C.addr1 + ', ' + C.addr2 + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<nav class="foot__l" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.shop + '" target="_blank" rel="noopener">Shop</a></nav>' +
      '<p class="foot__s">Sample site built for ESP Select Baseball and ESP Elite Softball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(title, sub, crumb, img, pos) {
    return '<section class="ph' + (img ? ' ph--img' : '') + '">' + (img ? '<img class="ph__bg" src="' + img + '" alt="" style="object-position:' + (pos || 'center') + '">' : '') + '<div class="wrap">' + (crumb ? eyebrow(crumb) : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }

  /* shared cards */
  function teamCard(t) {
    var top = t.finishes.filter(function (f) { return f[0] === 'Champion'; }).length;
    return '<a class="tcard" href="team.html?id=' + t.id + '" data-side="' + t.side + '" data-age="' + t.age + '"><span class="tcard__age">' + t.ageLabel + '</span><span class="tcard__b"><b>' + esc(t.name) + '</b><i>' + (t.side === 's' ? 'Softball' : 'Baseball') + (t.season ? ', 2027 season' : '') + (t.level ? ' &middot; USSSA ' + t.level : '') + '</i>' +
      (top ? '<em class="tcard__w">' + top + (top > 1 ? ' titles' : ' title') + ' in 2026</em>' : t.record ? '<em>' + t.record + ' in 2026' + (t.recap ? '' : ' USSSA play') + '</em>' : t.roster.length ? '<em>' + t.roster.length + ' players</em>' : '<em>Roster posts here</em>') + '</span><span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function staffCard(s, open) {
    return '<article class="scard" id="' + s.id + '" data-tags="' + s.tags + '"><div class="scard__h"><img src="img/staff/' + s.id + '.webp" alt="' + esc(s.name) + '" width="244" height="232" loading="lazy"><div><h3>' + s.name + '</h3><p>' + s.title + '</p>' + (s.isNew ? '<span class="tag">' + s.isNew + '</span>' : '') + '</div></div><details' + (open ? ' open' : '') + '><summary>Background</summary><ul class="ticks">' + s.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></details></article>';
  }
  function alumCard(name) {
    var ph = G.photos[name], c = G.commits.filter(function (x) { return x[1] === name; })[0];
    return '<a class="acard" href="' + ph[1] + '" target="_blank" rel="noopener" aria-label="' + esc(name) + ', ' + esc(c[2]) + '. Opens the college roster page"><div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + ph[0] + '.webp" alt="' + esc(name) + '" loading="lazy" width="400" height="500"></div><b>' + esc(name) + '</b><span>' + esc(c[2]) + '</span><i>Class of ' + c[0] + '</i></a>';
  }
  var FEAT = ['Nate Harris', 'Emily Schultz', 'Drake Fellows', 'Ashley Schultz', 'Simon Skroch', 'Sara Ebner', 'Rylan Bannon', 'Dan Cercello', 'Owen Roberts', 'Sonia Ruchala', 'Tyler Stack', 'Josh Wenz', 'Ellie Alvarez', 'Michael Hilker', 'Tommy Townsend', 'Ty Batusich', 'Jared Cushing', 'Luke Fitzgerald', 'Kyle Hartmann'].filter(function (n) { return G.photos[n]; });
  function newsCard(n) {
    var media = n.img ? pic('img/news/' + n.img + '-t.webp', n.w, n.h, n.title, 'ncard__p', 'img/news/' + n.img + '.webp') : n.staff ? '<div class="ncard__s"><img src="img/staff/' + n.staff + '.webp" alt="" width="244" height="232" loading="lazy"></div>' : '';
    return '<article class="ncard' + (media ? '' : ' ncard--plain') + '" id="' + n.id + '">' + media + '<div class="ncard__b"><span class="tag">' + n.tag + '</span><time>' + longDate(n.date) + '</time><h3>' + n.title + '</h3><p>' + n.text + '</p>' + (n.link ? '<a class="lnk" href="' + n.link[0] + '"' + (/^http/.test(n.link[0]) ? ' target="_blank" rel="noopener"' : '') + '>' + n.link[1] + '</a>' : '') + '<small>Source: ' + n.src + '</small></div></article>';
  }
  function titles() {
    var out = [];
    G.teams.forEach(function (t) { t.finishes.forEach(function (f) { if (f[2] !== '2026') out.push({ t: t, f: f }); }); });
    var rank = { 'Champion': 0, 'Runner up': 1, '3rd place': 2, '4th place': 3 };
    return out.sort(function (a, b) { return rank[a.f[0]] - rank[b.f[0]]; });
  }
  function finRow(x) { return '<a class="fin' + (x.f[0] === 'Champion' ? ' fin--w' : '') + '" href="team.html?id=' + x.t.id + '"><span class="fin__p">' + x.f[0] + '</span><span class="fin__b"><b>' + esc(x.t.name) + '</b><i>' + esc(x.f[1]) + '</i><small>' + x.f[2] + (x.f[3] ? ' &middot; ' + x.f[3] : '') + (x.f[0] === 'Champion' ? ' &middot; went ' + x.f[4] : '') + '</small></span></a>'; }
  function priceStrip() {
    return '<div class="prices"><a href="training.html#book"><span>Private lesson</span><b>$58</b><i>30 minutes, less in a pack</i></a><a href="training.html#book"><span>Tunnel rental</span><b>$40</b><i>per hour, $25 a half hour</i></a><a href="training.html#book"><span>Field House</span><b>$200</b><i>per hour, turf floor</i></a><a href="camps.html"><span>Holiday camp</span><b>$225</b><i>Dec 28 to 30</i></a></div>';
  }
  function cta() {
    return sec('sec--red', '<div class="cta"><div><h2>Come see the building</h2><p>' + C.addr1 + ', ' + C.addr2 + '. Lessons and the front desk: ' + C.phone + '. Teams and team training: Tadd Gibson, ' + C.taddPhone + '.</p></div><div class="row">' + btn('facility.html#tour', 'Take a tour', 'btn--white') + btn('contact.html', 'Contact', 'btn--ghost') + '</div></div>');
  }

  /* ---------- HOME ---------- */
  P.home = function () {
    var camp = D.camps[0], t = titles().filter(function (x) { return x.f[0] === 'Champion'; });
    function door(s) { return '<a class="door door--' + s.key + '" href="' + s.page + '"><div class="pic" style="aspect-ratio:4/3"><img src="' + s.photo + '" alt="' + s.name + ' team photo" loading="lazy"></div><div class="door__b"><img class="door__logo" src="' + s.logo + '" alt="' + s.name + '" width="450" height="225"><p>' + s.line + '</p><span class="btn"><span>' + s.word + ' side</span></span></div></a>'; }
    return '<section class="hero"><img class="hero__bg" src="img/fac/tr8.webp" alt="The batting tunnels at ESP in Oswego" width="1600" height="778"><div class="wrap hero__in">' + eyebrow('Oswego, Illinois. Since 2009.') +
      '<h1>Baseball and softball, built around one training floor.</h1><p>ESP Select Baseball, ESP Elite Softball and the training center they call home. Teams from 9U to 18U, private lessons, tunnels and a turf Field House at 1517 Mitchell Drive.</p>' +
      '<div class="row">' + btn('teams.html', 'Find a team') + btn('training.html#book', 'Book a lesson', 'btn--white') + '</div></div></section>' +
      '<a class="flash" href="camps.html#signup"><div class="wrap"><b>Next up</b><span>' + camp.name + ', December 28 to 30. ' + money(camp.price) + ' per player.</span><em>Sign up</em></div></a>' +
      sec('sec--doors', hd('Pick your side', 'Two programs, one home', 'Tap a side to see its teams, coaches and open roster spots. The switch at the top of every page takes you back and forth.') + '<div class="doors">' + door(D.sides.b) + door(D.sides.s) + '</div>') +
      sec('sec--turf', '<div class="chalk">' + hd('The facility', 'Inside the green walls', 'Six 70 foot tunnels, two 55 foot tunnels, a turf Field House and two weight rooms. Open to ESP players and to anyone who wants to train.') + '<div class="tri">' + fac('fh2', 'The turf Field House') + fac('tr7', 'Numbered batting tunnels') + fac('wr1', 'Weight room: show up and do the work') + '</div>' + priceStrip() + '<div class="row">' + btn('facility.html', 'Take the tour', 'btn--white') + btn('training.html', 'Pricing and booking', 'btn--ghost') + '</div></div>') +
      sec('', '<div class="split split--top"><div>' + hd('2026 on the field', t.length + ' tournament titles', 'Championships ESP teams won in USSSA events this year. Results shown are highlights.') + '<div class="fins">' + t.map(finRow).join('') + '</div><a class="lnk" href="schedule.html#results">All 2026 highlights</a></div><div>' + pic('img/team/bb-hs.webp', 1024, 768, 'An ESP Select Baseball team after a tournament', '', 'img/team/bb-hs.webp') + '</div></div>') +
      sec('sec--mist', hd('Alumni', 'From Mitchell Drive to college ball', 'The club\'s commit list runs from the class of 2008 to the class of 2027, with more than 500 names on it, and its pro page lists ' + D.pros.length + ' players.') + '<div class="faces">' + FEAT.slice(0, 8).map(alumCard).join('') + '</div><div class="row">' + btn('alumni.html', 'See every class') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + hd('By the numbers', 'As ESP counts them', 'These four numbers are from the club\'s own home page.') + '</div><div class="nums">' + D.theirNumbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div></div>') +
      sec('', hd('Staff', 'Who you train with', 'Two owners who played pro and college ball, and an instructor staff that keeps growing.') + '<div class="sgrid sgrid--4">' + ['mark-dalesandro', 'tadd-gibson', 'logan-gregorio', 'justyn-friday'].map(function (id) { var s = staff(id); return '<a class="smini" href="coaches.html#' + s.id + '"><img src="img/staff/' + s.id + '.webp" alt="' + s.name + '" width="244" height="232" loading="lazy"><b>' + s.name + '</b><span>' + s.title + '</span></a>'; }).join('') + '</div><div class="row">' + btn('coaches.html', 'All ' + D.staff.length + ' staff', 'btn--line') + '</div>') +
      sec('sec--mist', hd('Latest', 'News from the club') + '<div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div><div class="row">' + btn('news.html', 'All news', 'btn--line') + '</div>') +
      sec('sec--tight', '<p class="spon__h">ESP thanks its sponsors and partners</p><ul class="spon">' + D.sponsors.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>') + cta();
  };

  /* ---------- SIDE PAGES ---------- */
  function sidePage(k) {
    var s = D.sides[k], ts = G.teams.filter(function (t) { return t.side === k && !t.season; }), st = D.staff.filter(function (x) { return x.tags.indexOf(k) > -1; });
    var open = k === 'b' ? [['ESP Select 13U Black', 'AAA level team with a paid ESP coach. One more player to complete the roster for 2026-27.'], ['ESP Select 11U', 'Looking for one or two more players for 2026-27.']] : [['ESP Elite 16U 2028/2029s', 'One player needed. Coached by John and Kenzie Fraus. Winter training is under way.']];
    var fins = titles().filter(function (x) { return x.t.side === k; });
    return '<section class="shero shero--' + k + '"><div class="wrap shero__in"><div class="shero__t"><img class="shero__logo" src="' + s.logo + '" alt="' + s.name + '" width="450" height="225"><h1>' + s.name + '</h1><p>' + s.line + '</p><div class="row">' + btn('teams.html?side=' + k, s.word + ' teams') + btn('tryouts.html?side=' + k + '#ask', 'Ask about a spot', 'btn--line') + '</div></div><div class="shero__p">' + pic(s.photo, 4, 3, s.name + ' team photo', '', s.photo) + '</div></div></section>' +
      sec('', '<div class="split split--top"><div>' + hd('What you get', k === 'b' ? 'A team and a place to train' : 'A team that trains like one') + '<ul class="ticks ticks--big">' + s.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div><div class="stack">' + (k === 's' ? pic('img/team/cage-sb.webp', 500, 350, 'Softball hitters working in the ESP tunnels', '', 'img/team/cage-sb.webp') + pic('img/team/sb-six.webp', 1024, 768, 'ESP Elite Softball players', '', 'img/team/sb-six.webp') : pic('img/team/bb-hs.webp', 1024, 768, 'An ESP Select Baseball team after a tournament', '', 'img/team/bb-hs.webp') + pic('img/team/cage-bb.webp', 500, 350, 'A hitting lesson in the ESP tunnels', '', 'img/team/cage-bb.webp')) + '</div></div>') +
      sec('sec--mist', hd('Teams', k === 'b' ? ts.length + ' baseball teams with a page' : 'Softball teams', k === 'b' ? 'The 2026 teams ESP registered with USSSA, plus the Black 2029 team from the club\'s season recap. ESP\'s home page counts 33 teams across baseball and softball.' : 'The team ESP registered with USSSA Fastpitch for 2026. More team pages get added as the club posts them.') + '<div class="tgrid">' + ts.map(teamCard).join('') + '</div>' + (k === 'b' ? '<div class="row">' + btn('teams.html?side=b', 'Filter by age', 'btn--line') + '</div>' : '')) +
      (fins.length ? sec('', hd('2026', 'Top finishes', 'Titles and top four finishes in USSSA events. Results shown are highlights.') + '<div class="fins fins--2">' + fins.map(finRow).join('') + '</div>') : '') +
      sec('sec--ink', hd('Open roster spots', 'Posted by the club this fall', 'From the club\'s Facebook page. The tryouts page on the club site says tryouts for this season are closed.') + '<div class="opens">' + open.map(function (o) { return '<div class="open"><b>' + o[0] + '</b><p>' + o[1] + '</p></div>'; }).join('') + '</div><div class="row">' + btn('tryouts.html?side=' + k + '#ask', 'Ask about a spot', 'btn--white') + '</div>') +
      sec('', hd('Instructors', k === 's' ? 'Softball instruction at ESP' : 'The baseball staff', k === 's' ? D.softballCoaches : '') + '<div class="sgrid">' + st.map(function (x) { return '<a class="smini" href="coaches.html#' + x.id + '"><img src="img/staff/' + x.id + '.webp" alt="' + x.name + '" width="244" height="232" loading="lazy"><b>' + x.name + '</b><span>' + x.title + '</span></a>'; }).join('') + '</div>') + cta();
  }
  P.baseball = function () { return sidePage('b'); };
  P.softball = function () { return sidePage('s'); };

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    var ages = []; G.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); }); ages.sort(function (a, b) { return a - b; });
    var cur = side === 's' ? 's' : side === 'b' ? 'b' : '';
    return hero('Teams', 'Every ESP team we could confirm on a public page, each with its own page, roster and results.', 'ESP Select and ESP Elite') +
      sec('', '<div class="filters"><div class="seg" id="sideSeg" role="group" aria-label="Side">' + [['', 'All'], ['b', 'Baseball'], ['s', 'Softball']].map(function (x) { return '<button type="button" data-side="' + x[0] + '" aria-pressed="' + (cur === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="chips" id="ageChips" role="group" aria-label="Age"><button type="button" class="chip" data-age="" aria-pressed="true">All ages</button>' + ages.map(function (a) { return '<button type="button" class="chip" data-age="' + a + '" aria-pressed="false">' + a + 'U</button>'; }).join('') + '</div></div>' +
        '<div class="tgrid" id="tgrid">' + G.teams.map(teamCard).join('') + '</div><p class="none" id="none" hidden>No team pages at that age on this side yet.</p>' +
        '<p class="fine">How we counted: ESP\'s home page says 33 teams. We found 18 baseball teams registered with USSSA for the 2026 season and one softball team, and each has a page here. The Black 2029 team comes from the club\'s own season recap, and one 15U team is already registered for 2027. The club\'s older teams (16U to 18U) play in other events and get pages as soon as the club sends rosters.</p>') + cta();
  };

  P.team = function () {
    var t = tm; if (!t) return hero('Team not found', 'That team page does not exist.', 'Teams') + sec('', btn('teams.html', 'All teams'));
    var sd = D.sides[t.side], champs = t.finishes.filter(function (f) { return f[0] === 'Champion'; }).length;
    var coach = t.id === 'esp-elite-2028-2029s' ? 'Coached by John and Kenzie Fraus' : t.id === 'esp-select-black-2029' ? 'Coach Scott Dudzienski' : '';
    var res = (t.finishes.length || t.record || t.wins.length) ? '<div class="res">' + (t.record ? '<div class="res__rec"><b>' + t.record + '</b><span>' + (t.recap ? '2026 overall record, from the club\'s season recap' : '2026 record in USSSA events') + '</span></div>' : '') +
      (t.finishes.length ? '<div class="fins">' + t.finishes.map(function (f) { return '<div class="fin' + (f[0] === 'Champion' ? ' fin--w' : '') + '"><span class="fin__p">' + f[0] + '</span><span class="fin__b"><b>' + esc(f[1]) + '</b><small>' + f[2] + (f[3] ? ' &middot; ' + f[3] : '') + (f[0] === 'Champion' ? ' &middot; went ' + f[4] : '') + '</small></span></div>'; }).join('') + '</div>' : '') +
      (t.wins.length ? '<h3 class="h3">Recent wins</h3><ul class="wins">' + t.wins.map(function (w) { return '<li><span>' + w[0] + '</span><b>' + esc(w[1]) + '</b><em>' + w[2] + '</em></li>'; }).join('') + '</ul>' : '') + '<p class="fine">Results shown are highlights' + (t.usssa ? ', from the team\'s public USSSA page' : '') + '.</p></div>' : '<p class="empty">Results post here once the season starts.</p>';
    var ro = t.roster.length ? '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>B/T</th></tr></thead><tbody>' + t.roster.map(function (r) { return '<tr><td class="num">' + esc(r.num) + '</td><td>' + (r.id ? '<a href="player.html?id=' + r.id + '">' + esc(r.n) + '</a>' : esc(r.n)) + '</td><td>' + r.pos + '</td><td>' + r.bt + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">' + (t.hs ? 'Roster from the team\'s public USSSA page. Tap a name for the player\'s recruiting page.' : 'Roster from the team\'s public USSSA page. Players 14U and under are listed by first name and last initial.') + '</p>' : '<p class="empty">Roster posts here. The club adds players once and they show on this page, the players board and each recruiting page.</p>';
    return '<section class="thero"><div class="wrap thero__in"><div><p class="crumb"><a href="teams.html?side=' + t.side + '">' + sd.word + ' teams</a></p><h1>' + esc(t.name) + '</h1><p class="thero__m">' + t.ageLabel + (t.level ? ' &middot; USSSA ' + t.level : '') + ' &middot; ' + (t.season || '2026') + ' season' + (coach ? ' &middot; ' + coach : '') + '</p>' + (champs ? '<p class="thero__w">' + champs + (champs > 1 ? ' tournament titles' : ' tournament title') + ' in 2026</p>' : '') + '</div><img class="thero__logo" src="' + sd.logo + '" alt="' + sd.name + '" width="450" height="225"></div></section>' +
      sec('', '<div class="split split--top"><div>' + hd('', 'Results') + res + '</div><div>' + hd('', 'Roster') + ro + '</div></div>') +
      (t.id === 'esp-select-black-2029' ? sec('sec--mist', '<div class="split"><div>' + hd('From the club', 'The 2026 season recap', 'The club posted this recap graphic in July 2026. Tap to open it.') + '</div>' + pic('img/news/black-2029-recap-t.webp', 1000, 1500, 'ESP Select Black 2029 season recap graphic', 'pic--flyer', 'img/news/black-2029-recap.webp') + '</div>') : '') +
      sec('sec--mist', '<div class="split"><div>' + hd('Train with the team', 'Lessons, tunnels and the weight room are down the hall') + '</div><div class="row">' + btn('training.html#book', 'Book a lesson') + btn('tryouts.html?side=' + t.side + '#ask', 'Ask about a spot', 'btn--line') + '</div></div>');
  };

  /* ---------- PLAYERS ---------- */
  P.players = function () {
    var teamsHS = G.teams.filter(function (t) { return t.hs && t.roster.length; });
    return hero('Players', 'A board for college coaches. High school age ESP players, from the teams\' public USSSA rosters.', 'Recruiting') +
      sec('', '<div class="filters"><div class="fld fld--q"><label for="q">Search by name or position</label><input id="q" type="search" placeholder="Try SS or a last name" autocomplete="off"></div><div class="chips" id="chips" role="group" aria-label="Team"><button type="button" class="chip" data-y="" aria-pressed="true">All</button>' + teamsHS.map(function (t) { return '<button type="button" class="chip" data-y="' + t.id + '" aria-pressed="false">' + esc(t.name) + (t.season ? ' (2027)' : '') + '</button>'; }).join('') + '</div></div>' +
        '<div class="board"><a class="brow brow--s" href="player.html?id=sample" data-y="sample" data-s="sample player ss rhp"><span class="brow__n">00</span><span class="brow__b"><b>Sample Player ' + smp() + '</b><i>What a full recruiting page looks like</i></span><span class="brow__p">SS/RHP</span></a>' +
        G.players.map(function (p) { var t = team(p.team); return '<a class="brow" href="player.html?id=' + p.id + '" data-y="' + p.team + '" data-s="' + esc((p.n + ' ' + p.pos + ' ' + t.name).toLowerCase()) + '"><span class="brow__n' + (p.num ? '' : ' brow__n--0') + '">' + esc(p.num) + '</span><span class="brow__b"><b>' + esc(p.n) + '</b><i>' + esc(t.name) + (t.season ? ' (2027)' : '') + '</i></span><span class="brow__p">' + p.pos + '</span></a>'; }).join('') + '</div><p class="none" id="none" hidden>No players match that search.</p>' +
        '<p class="fine">' + G.players.length + ' players on four rosters. Names, numbers, positions and bats/throws are exactly what the public USSSA rosters show. Nothing else about a player is posted until the club and the family add it.</p>') +
      sec('sec--ink', '<div class="split"><div>' + hd('College coaches', 'Want to see a player?', 'Call or text Tadd Gibson, co-founder of ESP and a pro scout for 23 years.') + '</div><div class="row">' + btn(tel(C.taddPhone), 'Call ' + C.taddPhone, 'btn--white') + btn('alumni.html', 'Where ESP players go', 'btn--ghost') + '</div></div>');
  };

  P.player = function () {
    var id = qs('id');
    if (id === 'sample') {
      return '<section class="thero"><div class="wrap thero__in"><div><p class="crumb"><a href="players.html">Players</a></p><h1>Sample Player ' + smp() + '</h1><p class="thero__m">#00 &middot; SS/RHP &middot; R/R &middot; Class of 2028 &middot; ESP Select 17U ' + smp() + '</p></div><div class="ini ini--xl" aria-hidden="true">SP</div></div></section>' +
        sec('', '<p class="notice">Everything on this page is made up to show what a full recruiting page can hold. No real ESP player has these numbers.</p><div class="split split--top"><div>' + hd('', 'Measurables ' + smp()) + '<div class="meas">' + [['60 yard', '6.9 sec'], ['Exit velocity', '91 mph'], ['Infield velocity', '84 mph'], ['Fastball', '83 to 85 mph'], ['Pop time', 'n/a'], ['Height', '6 ft 0 in']].map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div><p class="fine">Sample numbers. On the live site a coach types these in from a Rapsodo session at ESP.</p>' +
          hd('', 'This summer ' + smp()) + '<div class="tblw"><table class="tbl"><thead><tr><th>G</th><th>AVG</th><th>OBP</th><th>RBI</th><th>IP</th><th>ERA</th><th>K</th></tr></thead><tbody><tr><td>24</td><td>.341</td><td>.428</td><td>19</td><td>31.1</td><td>2.23</td><td>38</td></tr></tbody></table></div></div><div>' +
          hd('', 'About ' + smp()) + '<ul class="kv"><li><span>Team</span><b>ESP Select 17U</b></li><li><span>Primary</span><b>Shortstop</b></li><li><span>Secondary</span><b>Right handed pitcher</b></li><li><span>Training at ESP</span><b>Hitting with a staff instructor, weight room twice a week</b></li><li><span>Academics</span><b>Shared with college coaches on request</b></li></ul>' +
          hd('', 'Where to watch ' + smp()) + '<div class="evs"><div class="ev">' + tile('2027-06-18') + '<div><h3>Summer showcase event</h3><p>Chicago area</p></div></div><div class="ev">' + tile('2027-07-09') + '<div><h3>Regional championship</h3><p>Midwest</p></div></div></div>' +
          '<div class="callout"><b>College coaches</b><p>Contact Tadd Gibson at ' + C.taddPhone + ' about any ESP player.</p></div></div></div>') +
        sec('sec--mist', '<div class="split"><div>' + hd('', 'Every high school player can have this page', 'The club adds a player once. Parents get a link to share with college coaches.') + '</div><div class="row">' + btn('players.html', 'Back to the board') + '</div></div>');
    }
    var p = G.players.filter(function (x) { return x.id === id; })[0];
    if (!p) return hero('Player not found', 'That player page does not exist.', 'Players') + sec('', btn('players.html', 'Back to the board'));
    var t = team(p.team), cls = /2029s$/.test(t.name) && t.side === 'b' ? 'Class of 2029' : t.side === 's' ? '2028/2029 team' : '';
    var mates = t.roster.filter(function (r) { return r.id !== p.id; });
    return '<section class="thero"><div class="wrap thero__in"><div><p class="crumb"><a href="players.html">Players</a> / <a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></p><h1>' + esc(p.n) + '</h1><p class="thero__m">' + [p.num ? '#' + esc(p.num) : '', p.pos, p.bt ? 'Bats/Throws ' + p.bt : '', cls, D.sides[t.side].name].filter(Boolean).join(' &middot; ') + '</p></div><div class="ini ini--xl" aria-hidden="true">' + initials(p.n) + '</div></div></section>' +
      sec('', '<div class="split split--top"><div>' + hd('', 'Player card') + '<ul class="kv"><li><span>Team</span><b><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>' + (t.season ? ' (2027 season)' : '') + '</b></li><li><span>Program</span><b>' + D.sides[t.side].name + '</b></li>' + (p.num ? '<li><span>Number</span><b>' + esc(p.num) + '</b></li>' : '') + (p.pos ? '<li><span>Positions</span><b>' + p.pos + '</b></li>' : '') + (p.bt ? '<li><span>Bats / Throws</span><b>' + p.bt + '</b></li>' : '') + (cls ? '<li><span>Class</span><b>' + cls + '</b></li>' : '') + '<li><span>Trains at</span><b>ESP, Oswego, Illinois</b></li></ul><p class="fine">From the team\'s public USSSA roster. Nothing else about this player is posted.</p></div><div>' +
        hd('', 'Ready when the family is') + '<ul class="slots"><li><b>Measurables</b><span>Not posted yet</span></li><li><b>Season stats</b><span>Not posted yet</span></li><li><b>Summer schedule</b><span>Not posted yet</span></li><li><b>Photo</b><span>Not posted yet</span></li></ul><p class="fine">See a filled in example on the <a href="player.html?id=sample">Sample Player page</a>.</p>' +
        '<div class="callout"><b>College coaches</b><p>Contact Tadd Gibson at <a href="' + tel(C.taddPhone) + '">' + C.taddPhone + '</a> about ' + esc(p.n.split(' ')[0]) + ' or any ESP player.</p></div></div></div>') +
      sec('sec--mist', hd('', 'Teammates') + '<div class="mates">' + mates.map(function (r) { return '<a href="player.html?id=' + r.id + '"><span>' + esc(r.num) + '</span>' + esc(r.n) + '</a>'; }).join('') + '</div>');
  };

  /* ---------- ALUMNI ---------- */
  P.alumni = function () {
    var years = []; G.commits.forEach(function (c) { if (years.indexOf(c[0]) < 0) years.push(c[0]); });
    var byY = years.map(function (y) { var list = G.commits.filter(function (c) { return c[0] === y; }); return '<section class="cls" data-y="' + y + '"><h3>Class of ' + (y === '2008' ? '2008 / 2007' : y) + ' <span>' + (list.length + (y === '2010' ? D.extra2010.length : 0)) + '</span></h3><ul class="clist">' + list.map(function (c) { return '<li data-s="' + esc((c[1] + ' ' + c[2] + ' ' + c[3]).toLowerCase()) + '"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + (c[3] ? ' <em>' + c[3] + '</em>' : '') + '</span></li>'; }).join('') + (y === '2010' ? D.extra2010.map(function (n) { return '<li data-s="' + n.toLowerCase() + '"><b>' + n + '</b><span>School not listed</span></li>'; }).join('') : '') + '</ul></section>'; }).join('');
    return hero('Alumni and college commits', 'Every name on the club\'s commit list, class of 2008 to class of 2027, and the players who went on to pro ball.', 'ESP trained', 'img/fac/wall1.webp', 'center 40%') +
      sec('', hd('Faces', 'Where they went', 'Photos are official roster headshots from each college\'s athletics site. Tap a card to open that roster page. Some of these players have since transferred or finished; the college shown is the one on the club\'s list.') + '<div class="faces faces--all">' + FEAT.map(alumCard).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd('Pro baseball', D.pros.length + ' players on the club\'s pro list', 'As printed on the club\'s MLB page: organization and status. The list covers affiliated and independent pro ball.') + pic('img/fac/wall2-t.webp', 1600, 778, 'Posters of ESP alumni on the wall at the training center', '', 'img/fac/wall2.webp') + '</div><ul class="pros">' + D.pros.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span><i class="st st--' + p[2].replace(' ', '') + '">' + p[2] + '</i></li>'; }).join('') + '</ul></div>') +
      sec('', hd('The full list', 'College commits by class', 'Baseball and softball unless another sport is marked. Names and schools are shown as the club lists them.') + '<div class="filters"><div class="fld fld--q"><label for="q">Search a name or a college</label><input id="q" type="search" placeholder="Try Aurora or a last name" autocomplete="off"></div><div class="chips" id="yChips" role="group" aria-label="Class"><button type="button" class="chip" data-y="" aria-pressed="true">All</button>' + years.map(function (y) { return '<button type="button" class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div></div><div id="clsWrap">' + byY + '</div><p class="none" id="none" hidden>No one on the list matches that search.</p>') +
      sec('sec--mist', '<div class="split"><div>' + hd('', 'Trained at ESP from 2009 to 2015 and played in college?', 'The club is looking for alumni from before there were ESP teams. Let Tadd Gibson know at ' + C.taddPhone + ' so you can be added.') + '</div><div class="row">' + btn(tel(C.taddPhone), 'Call Tadd') + '</div></div>');
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    function row(e, s) { return '<div class="ev">' + tile(e.date) + '<div><h3>' + e.title + (s ? ' ' + smp() : '') + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p>' + (e.link ? '<a class="lnk" href="' + e.link + '">Sign up</a>' : '') + '</div></div>'; }
    var all = titles();
    return hero('Schedule and results', 'What is coming up at the building, and the best of 2026 on the field.', 'Calendar') +
      sec('', '<div class="split split--top"><div>' + hd('Coming up', 'At ESP this month', 'Dates from the club\'s December 2026 flyers.') + '<div class="evs">' + D.calendar.map(function (e) { return row(e); }).join('') + '</div></div><div>' + hd('Spring 2027', 'Team calendar ' + smp(), 'Made up entries, to show how a team calendar reads. The club\'s real spring dates go here.') + '<div class="evs">' + D.sampleCalendar.map(function (e) { return row(e, 1); }).join('') + '</div></div></div>') +
      sec('sec--mist', hd('2026 results', 'Titles and top four finishes', 'From the teams\' public USSSA pages. Results shown are highlights, not every game.') + '<div class="fins fins--2">' + all.map(finRow).join('') + '</div>' + '<div class="fins fins--2"><a class="fin" href="team.html?id=esp-select-black-2029"><span class="fin__p">14-12-1</span><span class="fin__b"><b>ESP Select Black 2029</b><i>PBR ABC quarterfinals, 6th of 56. PBR Super 15, 7th of 59.</i><small>From the club\'s season recap</small></span></a></div>', 'results') + cta();
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    var ages = ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'];
    return hero('Tryouts', 'ESP Select Baseball and ESP Elite Softball field teams from 9U to 18U.', 'Join ESP') +
      sec('', '<div class="split split--top"><div>' + hd('Where things stand', 'Tryouts for this season are closed', 'That is the word on the club\'s tryouts page. A few teams still posted open roster spots this fall.') +
        '<div class="opens opens--light"><div class="open"><b>ESP Elite 16U softball, 2028/2029s</b><p>One player needed. Two paid coaches, winter training under way. Posted December 3, 2026.</p></div><div class="open"><b>ESP Select 13U Black</b><p>AAA level, paid ESP coach. One more player for 2026-27. Posted September 20, 2026.</p></div><div class="open"><b>ESP Select 11U</b><p>One or two more players for 2026-27. Posted September 20, 2026.</p></div></div>' +
        '<ul class="ticks"><li>Every ESP player trains inside the building on Mitchell Drive</li><li>Private lessons and the weight room are open to players all winter</li><li>Questions about teams go to Tadd Gibson at <a href="' + tel(C.taddPhone) + '">' + C.taddPhone + '</a></li></ul></div>' +
        '<form class="form sample-form" id="ask">' + '<h2>Ask about a spot</h2><p class="form__lead">Or get a text when 2027-28 tryout dates post.</p>' + step(1, 'Which side') + '<div class="seg seg--in" role="radiogroup" aria-label="Side"><label><input type="radio" name="t_side" value="b"' + (lastSide === 'b' ? ' checked' : '') + '><span>Baseball</span></label><label><input type="radio" name="t_side" value="s"' + (lastSide === 's' ? ' checked' : '') + '><span>Softball</span></label></div>' +
        step(2, 'Player') + '<div class="two">' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + select('t_age', 'Age group for 2027', ages) + '</div><div class="two">' + field('t_pos', 'Positions', 'text', 'placeholder="SS, P"') + select('t_want', 'I am asking about', ['An open roster spot now', 'Tryouts for 2027-28', 'Not sure yet']) + '</div>' +
        step(3, 'Parent') + '<div class="two">' + field('t_parent', 'Parent name', 'text', 'required') + field('t_phone', 'Mobile', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email') + sbtn('Send to ESP') + formNote() + '</form></div>') + cta();
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return hero('Register', 'For players who have a spot on a team. One form, done on a phone.', 'Sample registration') +
      sec('', '<div class="split split--top"><form class="form sample-form">' + '<h2>Player registration ' + smp() + '</h2>' + step(1, 'Player') + '<div class="two">' + field('r_first', 'First name', 'text', 'required') + field('r_last', 'Last name', 'text', 'required') + '</div><div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', G.teams.map(function (t) { return t.name + (t.season ? ' (2027)' : ''); })) + '</div><div class="two">' + select('r_jersey', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number, first choice', 'text', 'inputmode="numeric" maxlength="2"') + '</div>' +
        step(2, 'Parent or guardian') + '<div class="two">' + field('r_parent', 'Full name', 'text', 'required') + field('r_phone', 'Mobile', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') +
        step(3, 'Agreements') + '<label class="chk"><input type="checkbox" required> <span>I agree to the club\'s player and parent code of conduct.</span></label><label class="chk"><input type="checkbox" required> <span>I agree to the medical release and waiver.</span></label>' +
        step(4, 'Payment') + '<p class="payph">Team fees and payment plans show here. This sample has no card fields: on the live site the payment company\'s secure form loads in this spot.</p>' + sbtn('Finish registration') + formNote() + '</form>' +
        '<div>' + hd('How it works', 'What the club gets') + '<ul class="ticks ticks--big"><li>Every registration lands in one list, by team</li><li>Rosters, jersey sizes and numbers fill in from the form</li><li>Parents get a confirmation text and email</li><li>Fees can be paid in full or on a plan the club sets</li></ul><p class="fine">The registration steps and wording here are a sample. ESP does not post its team fees, so none are shown.</p></div></div>');
  };

  /* ---------- LESSONS AND RENTALS ---------- */
  P.training = function () {
    var L = D.lessons, T = D.tunnels;
    function radios(name, list, checked) { return list.map(function (x, i) { return '<label><input type="radio" name="' + name + '" value="' + i + '"' + (i === (checked || 0) ? ' checked' : '') + '><span>' + x + '</span></label>'; }).join(''); }
    function opt(name, i, title, sub, price, checked) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + i + '"' + (checked ? ' checked' : '') + '><span class="opt__tick" aria-hidden="true"></span><span class="opt__b"><b>' + title + '</b><i>' + sub + '</i></span><em>' + price + '</em></label>'; }
    function stepper(id, label, min, max, val) { return '<div class="stp"><span>' + label + '</span><div><button type="button" data-step="-1" data-for="' + id + '" aria-label="Less">&minus;</button><input id="' + id + '" name="' + id + '" type="number" inputmode="numeric" min="' + min + '" max="' + max + '" value="' + val + '" aria-label="' + label + '"><button type="button" data-step="1" data-for="' + id + '" aria-label="More">+</button></div></div>'; }
    var form = '<form class="form form--dark" id="bookForm" novalidate>' + '<h2>Book it</h2>' + step(1, 'What are you booking') + '<div class="seg seg--in seg--4" role="radiogroup" aria-label="Booking type">' + radios('b_type', ['Private lesson', 'Tunnel', 'Field House', 'Team instruction']) + '</div>' +
      '<div class="pane" data-pane="0">' + step(2, 'Skill') + '<div class="seg seg--in seg--wrap" role="radiogroup" aria-label="Skill">' + radios('b_skill', L.skills) + '</div>' + step(3, 'How many lessons') + '<div class="opts">' + L.packs.map(function (p, i) { return opt('b_pack', i, p[0], p[1] > 1 ? money(p[2] / p[1]) + ' per lesson' : L.length, money(p[2]), i === 0); }).join('') + '</div>' + select('b_inst', 'Instructor', ['No preference'].concat(D.staff.filter(function (s) { return s.id !== 'tadd-gibson' && s.id !== 'mark-nilles' && s.id !== 'carter-turnquist'; }).map(function (s) { return s.name + ': ' + s.title; }))) + '</div>' +
      '<div class="pane" data-pane="1" hidden>' + step(2, 'Which tunnel') + '<div class="seg seg--in" role="radiogroup" aria-label="Tunnel length">' + radios('b_len', T.lengths) + '</div>' + step(3, 'How long') + '<div class="opts">' + T.rates.map(function (r, i) { return opt('b_rate', i, r[0], r[2] > 1 ? money(r[1] / r[2]) + ' per hour' : 'One visit', money(r[1]), i === 1); }).join('') + '</div><label class="chk"><input type="checkbox" name="b_machine"> <span>Add a pitching machine, ' + money(T.machine) + '</span></label></div>' +
      '<div class="pane" data-pane="2" hidden>' + step(2, 'How many hours') + stepper('b_fh', 'Hours on the turf', 1, 8, 1) + '<p class="fine">' + D.fieldHouse.note + '</p></div>' +
      '<div class="pane" data-pane="3" hidden>' + step(2, 'Where') + '<div class="opts">' + opt('b_where', 0, 'At ESP', 'Field or cage rental is added', money(D.teamInstruction.inHouse) + ' / hr', true) + opt('b_where', 1, 'At your field', 'Plus unusual circumstances', money(D.teamInstruction.away) + ' / hr') + '</div>' + step(3, 'Instructors and hours') + stepper('b_ins', 'Instructors', 1, 6, 1) + stepper('b_hrs', 'Hours', 1, 6, 1) + '<p class="fine">' + D.teamInstruction.note + '</p></div>' +
      '<div class="step"><b id="whenN">4</b><span>When works</span></div><div class="two">' + field('b_date', 'Preferred day', 'date', '') + select('b_time', 'Time of day', ['After school', 'Evening', 'Saturday morning', 'Saturday afternoon', 'Sunday']) + '</div>' +
      '<div class="step"><b id="whoN">5</b><span>Player and parent</span></div><div class="two">' + field('b_player', 'Player or team name', 'text', 'required') + field('b_parent', 'Parent or coach name', 'text', 'required') + '</div><div class="two">' + field('b_phone', 'Mobile', 'tel', 'required') + field('b_email', 'Email', 'email') + '</div>' +
      '<div class="sum" aria-live="polite"><div id="bList"></div><div class="sum__tot"><span>Total</span><b id="bTot">$0</b></div></div>' + sbtn('Request this booking', 'btn--white') + formNote() + '<p class="fine">Prices are the ones on the club\'s Pricing and Offerings page. The club takes payment in full at the time of the rental; on the live site that can happen right here.</p></form>';
    return hero('Lessons and rentals', 'Private instruction, tunnels, the Field House and team training. Real prices, one form.', 'Pricing and offerings', 'img/fac/tr5.webp', 'center 60%') +
      sec('', hd('Private instruction', 'One on one, 30 minutes', 'ESP offers private lessons in hitting, fielding, catching, baseball pitching and softball pitching.') + '<div class="ptable">' + L.packs.map(function (p) { return '<div class="pcell"><span>' + p[0] + '</span><b>' + money(p[2]) + '</b><i>' + (p[1] > 1 ? money(p[2] / p[1]) + ' per lesson' : 'per lesson') + '</i></div>'; }).join('') + '</div>' +
        '<div class="split split--top rates"><div>' + hd('', 'Tunnel rental', T.blurb + ' Add $' + T.machine + ' for a machine.') + '<ul class="rate">' + T.rates.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + money(r[1]) + '</b></li>'; }).join('') + '</ul><p class="fine">' + T.note + '</p></div><div>' + hd('', 'Teams and big groups') + '<ul class="rate"><li><span>Field House rental<small>Two ceiling cages included</small></span><b>' + money(D.fieldHouse.rate) + ' / hr</b></li><li><span>Team instruction at ESP<small>Per instructor, plus field or cage</small></span><b>' + money(D.teamInstruction.inHouse) + ' / hr</b></li><li><span>Team instruction at your field<small>Per instructor</small></span><b>' + money(D.teamInstruction.away) + ' / hr</b></li><li><span>Team training at ESP<small>Discounts by number of hours</small></span><b>' + money(D.teamTraining.rate) + ' / hr</b></li><li><span>Weight room rental<small>Hourly, by availability</small></span><b>Call</b></li></ul><p class="fine">For team instruction and team training details the club says to call Tadd Gibson at <a href="' + tel(C.taddPhone) + '">' + C.taddPhone + '</a>.</p></div></div>') +
      sec('sec--turf', '<div class="chalk"><div class="split split--top"><div>' + hd('Book', 'Pick it, see the price, send it', 'Tap what you want. The total updates as you go.') + fac('tr2', 'A 70 foot tunnel at ESP') + '<div class="faq faq--dark">' + D.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div>' + form + '</div></div>', 'book') + cta();
  };

  /* ---------- CAMPS ---------- */
  P.camps = function () {
    var ages = [9, 10, 11, 12, 13, 14, 15, 16];
    function card(c) { return '<article class="camp"><div class="camp__p">' + pic(c.flyer.replace('.webp', '-t.webp'), c.fw, c.fh, c.name + ' flyer', 'pic--flyer', c.flyer) + '<small>Tap to open the club\'s flyer</small></div><div class="camp__b"><span class="tag">' + c.tag + '</span><h3>' + c.name + '</h3><p class="camp__w">' + c.when + '</p><ul class="rate">' + c.groups.map(function (g) { return '<li><span>' + g[0] + '</span><b>' + g[1] + '</b></li>'; }).join('') + '<li><span>Cost<small>' + c.unit + '</small></span><b>' + money(c.price) + '</b></li></ul><p>' + c.text + '</p>' + (c.prizes ? '<p>' + c.prizes + '</p>' : '') + '<h4>' + (c.coaches.length > 1 ? 'The coaches' : 'Led by') + '</h4><ul class="who">' + c.coaches.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul></div></article>'; }
    return hero('Camps and classes', 'Two programs running at ESP right now. Sign up for either one below.', 'Winter 2026', 'img/fac/fh1.webp', 'center 55%') +
      sec('', '<div class="camps">' + D.camps.map(card).join('') + '</div>') +
      sec('sec--turf', '<div class="chalk"><div class="split split--top"><div>' + hd('Sign up', 'Three taps and a name', 'Pick the player\'s age and the form shows what that age can join, with the right session time.') + fac('fh3', 'The Field House turf') + '<p class="fine fine--dark">Dates, times and prices are from the club\'s December 2026 flyers. The club says to call ' + C.phone + ' for camp details, and ' + C.taddPhone + ' (Tadd Gibson) to enroll in the strength class.</p></div>' +
        '<form class="form form--dark" id="campForm" novalidate><h2>Camp and class sign up</h2>' + step(1, 'Player\'s age group for 2027') + '<div class="seg seg--in seg--wrap seg--8" role="radiogroup" aria-label="Age group">' + ages.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + 'U</span></label>'; }).join('') + '</div>' +
        step(2, 'Tap what you want') + '<div class="opts" id="campOpts">' + D.camps.map(function (c) { return '<label class="opt opt--chk" data-id="' + c.id + '"><input type="checkbox" name="c_pick" value="' + c.id + '"><span class="opt__tick" aria-hidden="true"></span><span class="opt__b"><b>' + c.name + '</b><i>' + c.when + '</i><i class="opt__t"></i><i class="opt__no"></i></span><em>' + money(c.price) + '</em></label>'; }).join('') + '</div>' +
        step(3, 'Player and parent') + '<div class="two">' + field('c_player', 'Player name', 'text', 'required') + field('c_parent', 'Parent name', 'text', 'required') + '</div><div class="two">' + field('c_phone', 'Mobile', 'tel', 'required') + field('c_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I agree to the ESP waiver.</span></label>' +
        '<div class="sum" aria-live="polite"><div id="cList"></div><div class="sum__tot"><span>Total</span><b id="cTot">$0</b></div></div><p class="err" id="cErr" hidden>Tap a camp or class first.</p>' + sbtn('Sign up', 'btn--white') + formNote() + '</form></div></div>', 'signup') +
      sec('sec--mist', '<div class="split"><div>' + hd('', 'Want a text when the next camp posts?', 'Summer camps and clinics would show on this page the day the club announces them.') + '</div><form class="form form--inline sample-form">' + field('n_phone', 'Mobile', 'tel', 'required') + sbtn('Text me') + formNote() + '</form></div>');
  };

  /* ---------- FACILITY ---------- */
  P.facility = function () {
    return '<section class="hero hero--fac"><img class="hero__bg" src="img/fac/fh2.webp" alt="The turf Field House at ESP" width="1600" height="778"><div class="wrap hero__in">' + eyebrow('Elite Sports Performance') + '<h1>The training center on Mitchell Drive.</h1><p>Open since January 2009. Six 70 foot tunnels, two 55 foot tunnels, a turf Field House and two weight rooms, all under one roof in Oswego.</p><div class="row">' + btn('#tour', 'Book a tour') + btn('training.html', 'Pricing and booking', 'btn--white') + '</div></div></section>' +
      sec('', priceStrip().replace('class="prices"', 'class="prices prices--light"')) +
      D.tour.map(function (t, i) { return sec(i % 2 ? 'sec--mist' : '', '<div class="tourh">' + hd('Stop ' + (i + 1), t.name, t.text) + '</div><div class="tgal">' + t.photos.map(function (p, j) { var m = { tr1: [1600, 355], tr2: [1600, 967], tr3: [1600, 900], tr4: [1600, 900], tr5: [1600, 549], tr6: [1600, 458], wr8: [1080, 525] }[p] || [1600, 778]; return pic('img/fac/' + p + '-t.webp', m[0], m[1], t.name + ', photo ' + (j + 1), j === 0 ? 'tgal__lead' : '', 'img/fac/' + p + '.webp'); }).join('') + '</div>', t.id); }).join('') +
      sec('sec--ink', hd('On the walls', 'What the signs say', 'ESP hangs its standards where players can read them.') + '<div class="signs">' + D.signs.map(function (s) { var m = { sign1: [553, 414], sign4: [1600, 900] }[s] || [4, 3]; return pic('img/fac/' + s + '-t.webp', m[0], m[1], 'A sign on the wall at ESP', '', 'img/fac/' + s + '.webp'); }).join('') + '</div>') +
      sec('sec--turf', '<div class="chalk"><div class="split split--top"><div>' + hd('Take a tour', 'See it in person', 'Pick a day and someone from ESP walks you through the building.') + '<ul class="kv kv--dark"><li><span>Address</span><b>' + C.addr1 + '<br>' + C.addr2 + '</b></li><li><span>Front desk</span><b><a href="' + tel(C.phone) + '">' + C.phone + '</a></b></li><li><span>Email</span><b><a href="mailto:' + C.email + '">' + C.email + '</a></b></li></ul><div class="row">' + btn(C.maps, 'Open in Maps', 'btn--ghost').replace('<a ', '<a target="_blank" rel="noopener" ') + '</div></div>' +
        '<form class="form form--dark sample-form"><h2>Book a tour</h2><div class="two">' + field('v_date', 'Day', 'date', 'required') + select('v_time', 'Time of day', ['After school', 'Evening', 'Saturday morning', 'Saturday afternoon']) + '</div>' + select('v_for', 'I am interested in', ['Private lessons', 'Joining a baseball team', 'Joining a softball team', 'Renting tunnels or the Field House', 'Team training', 'Just looking']) + '<div class="two">' + field('v_name', 'Your name', 'text', 'required') + field('v_phone', 'Mobile', 'tel', 'required') + '</div>' + sbtn('Request a tour', 'btn--white') + formNote() + '</form></div></div>', 'tour');
  };

  /* ---------- STAFF ---------- */
  P.coaches = function () {
    return hero('Staff', 'The owners, instructors and coaches listed on the club\'s staff page.', D.staff.length + ' on staff') +
      sec('', '<div class="filters"><div class="seg" id="staffSeg" role="group" aria-label="Side">' + [['', 'Everyone'], ['b', 'Baseball'], ['s', 'Softball']].map(function (x, i) { return '<button type="button" data-side="' + x[0] + '" aria-pressed="' + (i === 0) + '">' + x[1] + '</button>'; }).join('') + '</div></div><div class="scards" id="scards">' + D.staff.map(function (s) { return staffCard(s, s.lead); }).join('') + '</div><p class="fine">' + D.softballCoaches + ' Trainer Jerome Christmas leads the Athletic Strength and Development class. Bios are shortened from the club\'s staff page; photos are the club\'s own.</p>') +
      sec('sec--mist', '<div class="split"><div>' + hd('', 'Book a lesson with any instructor', 'Pick a skill, a pack and an instructor, and see the price before you send it.') + '</div><div class="row">' + btn('training.html#book', 'Book a lesson') + '</div></div>');
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return hero('About ESP', 'Elite Sports Performance opened its doors in January 2009. The teams came three years later.', 'History', 'img/fac/tr-out.webp', 'center 60%') +
      sec('', '<div class="split split--top"><div>' + hd('The story', 'How a training center grew two programs') + '<ol class="tl">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b><p>' + h[1] + '</p></li>'; }).join('') + '</ol></div><div class="stack">' + fac('fh-out', 'The Field House entrance') + fac('tr9', 'The front desk and jersey wall') + '<blockquote class="quote">We always had envisioned training lots of local athletes across multiple sports in a one stop facility.<cite>From the club\'s history page</cite></blockquote></div></div>') +
      sec('sec--ink', '<div class="split"><div>' + hd('By the numbers', 'As ESP counts them', 'From the club\'s home page.') + '</div><div class="nums">' + D.theirNumbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div></div>') +
      sec('', hd('Ownership', 'The two owners on staff') + '<div class="scards scards--2">' + D.staff.filter(function (s) { return s.lead; }).map(function (s) { return staffCard(s, true); }).join('') + '</div><div class="row">' + btn('coaches.html', 'Meet the whole staff', 'btn--line') + '</div>') +
      sec('sec--mist', hd('Thank you', 'Sponsors and partners', 'ESP thanks the sponsors of the ESP Select Baseball and ESP Elite Softball programs.') + '<ul class="spon spon--big">' + D.sponsors.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>') + cta();
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    var teamPh = [['bb-13', 'ESP Select Baseball'], ['sb-team', 'ESP Elite Softball'], ['bb-hs', 'ESP Select Baseball'], ['sb-six', 'ESP Elite Softball'], ['bb-10', '2025 ESP Black 10U'], ['cage-sb', 'Softball in the tunnels'], ['cage-bb', 'A hitting lesson'], ['sb-two', 'ESP Elite Softball']];
    var dims = { tr1: [1600, 355], tr2: [1600, 967], tr3: [1600, 900], tr4: [1600, 900], tr5: [1600, 549], tr6: [1600, 458], wr8: [1080, 525] };
    return hero('Photos', 'Teams, the tunnels, the Field House and the weight rooms. Tap any photo to open it.', 'Gallery') +
      sec('', hd('', 'Teams') + '<div class="mason">' + teamPh.map(function (p) { var small = /cage|two/.test(p[0]); return pic('img/team/' + p[0] + (small ? '' : '-t') + '.webp', small ? 500 : 1024, small ? 350 : 768, p[1], '', 'img/team/' + p[0] + '.webp'); }).join('') + '</div>') +
      D.tour.map(function (t) { return sec('sec--tightish', hd('', t.name) + '<div class="mason">' + t.photos.map(function (p) { var m = dims[p] || [1600, 778]; return pic('img/fac/' + p + '-t.webp', m[0], m[1], t.name, '', 'img/fac/' + p + '.webp'); }).join('') + '</div>'); }).join('');
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return hero('News', 'Everything on the club\'s Latest News page and its recent Facebook posts, in one list.', 'Latest') + sec('', '<div class="ngrid ngrid--list">' + D.news.map(newsCard).join('') + '</div>') + cta();
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    return hero('Contact', 'Who to call for what, and where to find the building.', 'Reach ESP') +
      sec('', '<div class="split split--top"><div><ul class="who who--big"><li><b>Front desk, Lisa</b><span>Lessons and general questions</span><a href="' + tel(C.phone) + '">' + C.phone + '</a></li><li><b>Tadd Gibson, owner</b><span>Team training, ESP Select Baseball and ESP Elite Softball</span><a href="' + tel(C.taddPhone) + '">' + C.taddPhone + '</a></li><li><b>Email</b><span>Anything else</span><a href="mailto:' + C.email + '">' + C.email + '</a></li><li><b>Address</b><span>' + C.addr1 + ', ' + C.addr2 + '</span><a href="' + C.maps + '" target="_blank" rel="noopener">Open in Maps</a></li></ul>' + fac('tr-out', 'The ESP training center entrance at 1517 Mitchell Drive') + '</div>' +
        '<form class="form sample-form"><h2>Send a message</h2>' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_phone', 'Mobile', 'tel') + field('m_email', 'Email', 'email', 'required') + '</div>' + select('m_about', 'About', ['Private lessons', 'Baseball teams', 'Softball teams', 'Camps and classes', 'Renting tunnels or the Field House', 'Team training', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="4" required></textarea></div>' + sbtn('Send') + formNote() + '</form></div>') +
      sec('sec--mist', '<div class="split"><div>' + hd('', 'Follow along', 'The club posts on Facebook, and Tadd Gibson posts on X.') + '</div><div class="row"><a class="btn btn--line" href="' + C.facebook + '" target="_blank" rel="noopener"><span>Facebook</span></a><a class="btn btn--line" href="' + C.x + '" target="_blank" rel="noopener"><span>X</span></a><a class="btn btn--line" href="' + C.shop + '" target="_blank" rel="noopener"><span>Spiritwear shop</span></a></div></div>');
  };

  /* ---------- DRAW ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><img alt=""><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';
  if (tm) document.title = tm.name + ' | ESP';
  Array.prototype.slice.call(document.querySelectorAll('main img'), 0, 3).forEach(function (i) { i.loading = 'eager'; });
  if (location.hash) { var hEl = document.getElementById(location.hash.slice(1)); if (hEl) setTimeout(function () { hEl.scrollIntoView(); if (hEl.tagName === 'ARTICLE') { var dd = hEl.querySelector('details'); if (dd) dd.open = true; } }, 60); }

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  function menu(o) { sheet.hidden = !o; mb.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('noscroll', o); if (o) document.getElementById('menuClose').focus(); else mb.focus(); }
  mb.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) menu(false); });

  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  function done(f, msg) { f.innerHTML = '<div class="done"><h2>Thanks, that worked.</h2><p>' + (msg || '') + ' This is a sample site, so nothing was sent or saved. On the live site this goes straight to ESP and you get a text back.</p></div>'; f.scrollIntoView({ block: 'center' }); }
  function valid(f) { if (f.checkValidity()) return true; f.reportValidity(); return false; }

  /* steppers */
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-step]'); if (!b) return; var i = document.getElementById(b.getAttribute('data-for')); var v = Math.max(+i.min, Math.min(+i.max, (+i.value || 0) + (+b.getAttribute('data-step')))); i.value = v; i.dispatchEvent(new Event('change', { bubbles: true })); });

  /* booking: type, options, running total */
  var bf = document.getElementById('bookForm');
  if (bf) {
    var val = function (n) { var el = bf.querySelector('input[name=' + n + ']:checked'); return el ? +el.value : 0; };
    var num = function (id) { var i = document.getElementById(id); var v = Math.max(+i.min, Math.min(+i.max, Math.round(+i.value) || +i.min)); return v; };
    var bcalc = function () {
      var type = val('b_type'), rows = [], total = 0, L = D.lessons, T = D.tunnels;
      each('.pane', function (p) { p.hidden = +p.getAttribute('data-pane') !== type; }, bf);
      document.getElementById('whenN').textContent = type === 2 ? 3 : 4; document.getElementById('whoN').textContent = type === 2 ? 4 : 5;
      if (type === 0) { var p = L.packs[val('b_pack')]; rows.push([L.skills[val('b_skill')] + ' lessons', p[0] + (p[1] > 1 ? ', ' + money(p[2] / p[1]) + ' each' : ''), p[2]]); }
      if (type === 1) { var r = T.rates[val('b_rate')]; rows.push([T.lengths[val('b_len')], r[0], r[1]]); if (bf.querySelector('input[name=b_machine]').checked) rows.push(['Pitching machine', '', T.machine]); }
      if (type === 2) { var h = num('b_fh'); rows.push(['Field House', h + (h > 1 ? ' hours' : ' hour') + ' at ' + money(D.fieldHouse.rate), h * D.fieldHouse.rate]); }
      if (type === 3) { var w = val('b_where'), n = num('b_ins'), hr = num('b_hrs'), rt = w ? D.teamInstruction.away : D.teamInstruction.inHouse; rows.push(['Team instruction ' + (w ? 'at your field' : 'at ESP'), n + (n > 1 ? ' instructors' : ' instructor') + ', ' + hr + (hr > 1 ? ' hours' : ' hour') + ' at ' + money(rt), n * hr * rt]); }
      rows.forEach(function (x) { total += x[2]; });
      document.getElementById('bList').innerHTML = rows.map(function (x) { return '<div class="sum__row"><span>' + x[0] + (x[1] ? ' <small>' + x[1] + '</small>' : '') + '</span><b>' + money(x[2]) + '</b></div>'; }).join('') + (type === 3 && !val('b_where') ? '<p class="fine">Field or cage rental is added by the club.</p>' : '');
      document.getElementById('bTot').textContent = money(total);
      return total;
    };
    bf.addEventListener('change', bcalc); bf.addEventListener('input', bcalc);
    bf.addEventListener('submit', function (e) { e.preventDefault(); if (!valid(bf)) return; var t = bcalc(); done(bf, 'Your booking request for ' + money(t) + ' is ready.'); });
    var inst = qs('with'); if (inst) each('#b_inst option', function (o) { if (o.textContent.toLowerCase().indexOf(inst.replace(/-/g, ' ')) === 0) o.selected = true; });
    bcalc();
  }

  /* camps: age unlocks sessions, running total */
  var cf = document.getElementById('campForm');
  if (cf) {
    var rule = { holiday: function (a) { return a <= 11 ? '9U to 11U group, 9 AM to 12 PM' : a <= 14 ? '12U to 14U group, 1 to 4 PM' : ''; }, strength: function (a) { return a >= 14 ? '14U to 16U, 7:30 to 8:30 PM' : ''; } };
    var no = { holiday: 'For 9U to 14U players', strength: 'For 14U to 16U players' };
    var ccalc = function () {
      var age = +cf.querySelector('input[name=c_age]:checked').value, rows = [], total = 0;
      each('.opt', function (el) {
        var id = el.getAttribute('data-id'), c = D.camps.filter(function (x) { return x.id === id; })[0], t = rule[id](age), box = el.querySelector('input');
        el.classList.toggle('is-off', !t); box.disabled = !t; if (!t) box.checked = false;
        el.querySelector('.opt__t').textContent = t; el.querySelector('.opt__no').textContent = t ? '' : no[id];
        if (box.checked) { rows.push([c.name, t, c.price]); total += c.price; }
      }, cf);
      document.getElementById('cList').innerHTML = rows.length ? rows.map(function (x) { return '<div class="sum__row"><span>' + x[0] + ' <small>' + x[1] + '</small></span><b>' + money(x[2]) + '</b></div>'; }).join('') : '<p class="fine">Nothing picked yet.</p>';
      document.getElementById('cTot').textContent = money(total);
      if (rows.length) document.getElementById('cErr').hidden = true;
      return total;
    };
    cf.addEventListener('change', ccalc);
    cf.addEventListener('submit', function (e) { e.preventDefault(); if (!cf.querySelector('input[name=c_pick]:checked')) { document.getElementById('cErr').hidden = false; document.getElementById('campOpts').scrollIntoView({ block: 'center' }); return; } if (!valid(cf)) return; var t = ccalc(); done(cf, 'You are signed up, ' + money(t) + ' total.'); });
    ccalc();
  }

  /* plain sample forms */
  each('.sample-form', function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); done(f); }); });

  /* teams filter */
  var tg = document.getElementById('tgrid'), seg = document.getElementById('sideSeg'), ac = document.getElementById('ageChips');
  if (tg && seg) {
    var fs = side === 's' ? 's' : side === 'b' ? 'b' : '', fa = '';
    var tapply = function () {
      var n = 0; each('.tcard', function (c) { var ok = (!fs || c.getAttribute('data-side') === fs) && (!fa || c.getAttribute('data-age') === fa); c.hidden = !ok; if (ok) n++; }, tg);
      document.getElementById('none').hidden = n > 0;
      each('button', function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-side') === fs); }, seg);
      each('button', function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-age') === fa); }, ac);
    };
    seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; fs = b.getAttribute('data-side'); if (fs) sset('side', fs); tapply(); });
    ac.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; fa = b.getAttribute('data-age'); tapply(); });
    tapply();
  }

  /* staff filter */
  var ss = document.getElementById('staffSeg');
  if (ss) ss.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-side'); each('button', function (x) { x.setAttribute('aria-pressed', x === b); }, ss); each('.scard', function (c) { c.hidden = !!k && c.getAttribute('data-tags').indexOf(k) < 0; }, document.getElementById('scards')); });

  /* players board: chips + search */
  var chips = document.getElementById('chips'), q = document.getElementById('q');
  if (chips) {
    var y = '';
    var papply = function () { var s = q.value.trim().toLowerCase(), n = 0; each('.brow', function (el) { var ok = (!y || el.getAttribute('data-y') === y) && (!s || el.getAttribute('data-s').indexOf(s) > -1); el.hidden = !ok; if (ok) n++; }); document.getElementById('none').hidden = n > 0; };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; y = b.getAttribute('data-y'); each('.chip', function (c) { c.setAttribute('aria-pressed', c === b); }, chips); papply(); });
    q.addEventListener('input', papply);
  }

  /* alumni list: class chips + search */
  var yc = document.getElementById('yChips');
  if (yc) {
    var yy = '';
    var aapply = function () {
      var s = q.value.trim().toLowerCase(), n = 0;
      each('.cls', function (c) { var show = !yy || c.getAttribute('data-y') === yy, m = 0; each('li', function (li) { var ok = !s || li.getAttribute('data-s').indexOf(s) > -1; li.hidden = !ok; if (ok) m++; }, c); c.hidden = !show || m === 0; if (show) n += m; });
      document.getElementById('none').hidden = n > 0;
    };
    yc.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; yy = b.getAttribute('data-y'); each('.chip', function (c) { c.setAttribute('aria-pressed', c === b); }, yc); aapply(); });
    q.addEventListener('input', aapply);
  }

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; lb.classList.toggle('lb--one', set.length < 2); show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); return; }
    if (e.target.closest('.lb__p')) return show(at - 1);
    if (e.target.closest('.lb__n')) return show(at + 1);
    if (e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement);
  });
})();
