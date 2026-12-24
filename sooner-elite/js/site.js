/* Sooner Elite sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SE, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = 'January February March April May June July August September October November December'.split(' ');
  var DAY = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nice(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function short(s) { var d = dt(s); return DAY[d.getDay()].slice(0, 3) + ', ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
  function past(s) { return dt(s) < today; }
  function tile(s) { var d = dt(s); return '<span class="cal"><i>' + MON[d.getMonth()].slice(0, 3) + '</i><b>' + d.getDate() + '</b><em>' + DAY[d.getDay()].slice(0, 3) + '</em></span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tid(t) { return t.age.toLowerCase() + '-' + t.side.toLowerCase(); }
  function tn(t) { return t.age + ' ' + t.side; }
  function hs(t) { return !!t.circuit; }
  function btn(h, t, c) { return '<a class="btn ' + (c || '') + '" href="' + h + '">' + t + '</a>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + cls + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(h, p) { return '<div class="hdg"><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function gmap() { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.addr); }
  function gcal(t, day, a, b) { var d = day.replace(/-/g, ''); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t) + '&dates=' + d + 'T' + a + '/' + d + 'T' + b + '&ctz=America/Chicago&location=' + encodeURIComponent(C.gym + ', ' + C.addr); }
  function tuesdays(n) { var d = new Date(today), out = []; while (d.getDay() !== 2) d.setDate(d.getDate() + 1); for (var i = 0; i < n; i++) { out.push(iso(d)); d.setDate(d.getDate() + 7); } return out; }
  var openTry = D.tryouts.filter(function (d) { return !past(d); }), tues = tuesdays(6);

  /* ---------- drawn shapes ---------- */
  var RIVER = [[-100, 34.56], [-99.93, 34.58], [-99.84, 34.5], [-99.7, 34.38], [-99.58, 34.41], [-99.47, 34.39], [-99.4, 34.45], [-99.27, 34.4], [-99.19, 34.22], [-99.04, 34.2], [-98.95, 34.21], [-98.8, 34.15], [-98.69, 34.13], [-98.61, 34.16], [-98.49, 34.06], [-98.36, 34.15], [-98.17, 34.11], [-98.09, 34.13], [-98.01, 34], [-97.95, 33.88], [-97.85, 33.86], [-97.77, 33.92], [-97.67, 33.99], [-97.59, 33.9], [-97.56, 33.91], [-97.46, 33.84], [-97.37, 33.83], [-97.25, 33.89], [-97.17, 33.74], [-97.09, 33.74], [-97.09, 33.81], [-96.98, 33.88], [-96.88, 33.86], [-96.76, 33.82], [-96.66, 33.91], [-96.59, 33.84], [-96.5, 33.77], [-96.36, 33.69], [-96.22, 33.75], [-96.15, 33.77], [-95.94, 33.88], [-95.83, 33.85], [-95.6, 33.94], [-95.52, 33.89], [-95.28, 33.89], [-95.23, 33.96], [-95.1, 33.91], [-94.97, 33.86], [-94.87, 33.74], [-94.73, 33.7], [-94.64, 33.67], [-94.485, 33.637]];
  function edge(color) {
    var pts = RIVER.map(function (p) { return ((p[0] + 100) / 5.515 * 1000).toFixed(1) + ' ' + ((34.6 - p[1]) * 62).toFixed(1); });
    return '<svg class="edge" viewBox="0 0 1000 62" preserveAspectRatio="none" aria-hidden="true"><path fill="' + color + '" d="M0 -2L' + pts.join('L') + 'L1000 -2z"/></svg>';
  }
  function state(cls) {
    var all = [[-103, 37], [-94.618, 37], [-94.618, 36.5], [-94.43, 35.39]].concat(RIVER.slice().reverse()).concat([[-100, 36.5], [-103, 36.5]]);
    function xy(p) { return [((p[0] + 103) * 81.4 + 8).toFixed(1), ((37 - p[1]) * 100 + 8).toFixed(1)]; }
    var y = xy([-97.762, 35.507]);
    return '<svg class="state ' + (cls || '') + '" viewBox="0 0 712 352" role="img" aria-label="Map of Oklahoma with Yukon marked"><path d="M' + all.map(function (p) { return xy(p).join(' '); }).join('L') + 'z"/>' +
      '<circle class="r" cx="' + y[0] + '" cy="' + y[1] + '" r="17"/><circle class="d" cx="' + y[0] + '" cy="' + y[1] + '" r="8"/><text x="' + (+y[0] - 28) + '" y="' + (+y[1] + 9) + '" text-anchor="end">YUKON</text></svg>';
  }
  function court() { return '<svg class="court" viewBox="0 0 500 470" fill="none" stroke="currentColor" stroke-width="2.500" aria-hidden="true"><path d="M-400 2H900M30 2v138a237 237 0 0 0 440 0V2M170 2v190h160V2M190 2v190M310 2v190"/><circle cx="250" cy="192" r="60"/><circle cx="250" cy="52" r="8"/><path d="M220 42h60M210 52a40 40 0 0 0 80 0"/></svg>'; }
  function jersey(n) {
    return '<svg class="jersey" viewBox="0 0 120 140" aria-hidden="true"><path class="j1" d="M34 6c4 18 14 26 26 26S82 24 86 6l14 5c-3 20 2 36 14 44v77c-32 5-76 5-108 0V55c12-8 17-24 14-44z"/><path class="j2" d="M6 60v72l12 2V52zM114 60v72l-12 2V52z"/><text class="jt" x="60" y="59" text-anchor="middle">SOONER</text><text class="jn" x="60" y="108" text-anchor="middle">' + n + '</text></svg>';
  }
  function logo(lazy) { return '<img src="img/logo.webp" width="1200" height="932" alt="Sooner Elite Basketball Club logo, drawn over the outline of Oklahoma"' + (lazy ? ' loading="lazy"' : '') + '>'; }

  /* ---------- frame ---------- */
  var NAV = [['teams', 'Teams'], ['tryouts', 'Tryouts'], ['training', 'Training'], ['circuit', 'Circuit'], ['schedule', 'Schedule'], ['store', 'Store'], ['coaches', 'Coaches']];
  var MORE = [['players', 'Players board'], ['alumni', 'Alumni'], ['sponsors', 'Sponsors'], ['photos', 'Photos'], ['news', 'News'], ['register', 'Register'], ['contact', 'Contact']];
  function links(a) { return a.map(function (n) { return '<a href="' + n[0] + '.html"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join(''); }
  function header() {
    return '<header class="top"><div class="top__in"><a class="brand" href="index.html" aria-label="Sooner Elite home"><img src="img/logo-sm.webp" width="320" height="249" alt=""><span>Sooner Elite</span></a>' +
      '<nav class="nav" aria-label="Main">' + links(NAV) + '</nav>' + btn('tryouts.html#signup', 'Sign up', 'btn--sm top__cta') +
      '<button class="mbtn" id="mbtn" aria-expanded="false" aria-controls="menu">Menu</button></div></header>' +
      '<div class="menu" id="menu" hidden><div class="menu__big">' + links(NAV) + '</div><div class="menu__more">' + links(MORE) + '</div><p>Questions? Call Bryan Howard<br><a href="' + tel(D.coaches[0].phone) + '">' + D.coaches[0].phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__r"><img src="img/logo-sm.webp" width="320" height="249" alt="Sooner Elite" loading="lazy"><div class="ft__l">' + links(NAV.concat(MORE)) + '</div>' +
      '<p><a href="mailto:' + C.email + '">' + C.email + '</a><br>' + fb('Facebook') + '<br>' + C.city + '</p></div><p class="ft__n">Sample site built for Sooner Elite Basketball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function mast(h, p, extra) { return '<section class="mast">' + court() + '<div class="wrap"><h1>' + h + '</h1>' + (p ? '<p>' + p + '</p>' : '') + (extra || '') + '</div></section>' + edge('#0a0a0c'); }
  function cta() {
    var n = openTry[0];
    return '<section class="cta"><div class="wrap"><div><h2>' + (n ? 'Next tryout: ' + nice(n) : 'Ask about open spots') + '</h2><p>' + (n ? '2 to 6 PM at ' + C.gym + ', ' + C.addr : 'Tell the coaches your grade and they will get back to you.') + '</p></div>' + btn(n ? 'tryouts.html#signup' : 'contact.html', n ? 'Sign up for tryouts' : 'Contact the club', 'btn--w') + '</div></section>';
  }

  /* ---------- forms ---------- */
  function fld(id, l, type, req, auto) { return '<label class="f"><span>' + l + (req === 0 ? ' (optional)' : '') + '</span><input name="' + id + '" type="' + (type || 'text') + '"' + (req === 0 ? '' : ' required') + (auto ? ' autocomplete="' + auto + '"' : '') + '></label>'; }
  function sel(id, l, o, cur) { return '<label class="f"><span>' + l + '</span><select name="' + id + '" required><option value="">Choose</option>' + o.map(function (x) { return '<option' + (x === cur ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label>'; }
  function area(id, l) { return '<label class="f"><span>' + l + '</span><textarea name="' + id + '" rows="3"></textarea></label>'; }
  function pick(type, name, val, label, cls, on) { return '<label class="pk ' + (cls || '') + '"><input type="' + type + '" name="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + (type === 'radio' ? ' required' : '') + '><span>' + label + '</span></label>'; }
  var GR = ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
  function parent() { return '<div class="two">' + fld('parent', 'Parent name', 'text', 1, 'name') + fld('phone', 'Phone', 'tel', 1, 'tel') + '</div>' + fld('email', 'Email', 'email', 1, 'email'); }
  function player() { return '<div class="two">' + fld('first', 'Player first name') + fld('last', 'Player last name') + '</div>'; }
  function form(id, inner, go) { return '<form class="form" id="' + id + '">' + inner + '<p class="err" role="alert" hidden></p><button class="btn btn--full" type="submit">' + go + '</button><p class="tiny">This is a sample form. Nothing you type is sent or saved.</p></form>'; }
  function vals(f, n) { return [].filter.call(f.querySelectorAll('[name="' + n + '"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }); }
  function v(f, n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }
  function wire(id, build, check) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var er = f.querySelector('.err'), m = check && check(f);
      if (m) { er.textContent = m; er.hidden = false; return; }
      var r = build(f), d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1;
      d.innerHTML = '<h3>' + esc(r[0]) + '</h3><ul>' + r[1].filter(Boolean).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul><p>Sample site: nothing was sent, nothing was saved and nobody was charged.</p>' + btn('index.html', 'Back to home', 'btn--k');
      f.replaceWith(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
    });
  }

  /* ---------- shared blocks ---------- */
  function ladder() {
    var ages = []; D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    return '<div class="lad">' + ages.map(function (a) {
      var ts = D.teams.filter(function (t) { return t.age === a; }), c = ts[0].circuit;
      return '<div class="lad__r"><b>' + a + '</b><div class="lad__t">' + ['Boys', 'Girls'].map(function (s) { return '<a href="team.html?id=' + a.toLowerCase() + '-' + s.toLowerCase() + '">' + s + '</a>'; }).join('') + '</div><span>' + (c ? '<a href="circuit.html">Prep Hoops Circuit</a>' : '') + '</span></div>';
    }).join('') + '</div>';
  }
  function tryCards() {
    return '<div class="try">' + D.tryouts.map(function (d, i) {
      var p = past(d);
      return '<div class="try__c' + (p ? ' is-past' : '') + '">' + tile(d) + '<div><h3>Tryout ' + (i + 1) + '</h3><p>' + (p ? 'This one is done.' : '2 to 6 PM, ' + C.gym) + '</p>' + (p ? '' : '<p class="lnk"><a href="tryouts.html?d=' + d + '#signup">Sign up</a><a href="' + gcal('Sooner Elite tryout', d, '140000', '180000') + '" target="_blank" rel="noopener">Add to calendar</a></p>') + '</div></div>';
    }).join('') + '</div>';
  }
  function coachCards() {
    return '<div class="coach">' + D.coaches.map(function (c) { return '<div class="coach__c"><span class="ini" aria-hidden="true">' + c.name.split(' ').map(function (w) { return w[0]; }).join('') + '</span><div><h3>' + c.name + '</h3><p>' + c.role + '</p><a href="' + tel(c.phone) + '">' + c.phone + '</a></div></div>'; }).join('') + '</div>';
  }
  function gear() {
    return '<div class="gear">' + D.store.map(function (s) { return '<a class="gear__c" href="store.html#' + s.id + '"><span class="pic"><img src="' + s.img + '" alt="' + s.alt + '" loading="lazy" width="1050" height="1400"></span><b>' + s.name + '</b><i>$' + s.price + '</i></a>'; }).join('') + '</div>';
  }
  function rosterSlots(n, t) {
    var out = ''; for (var i = 0; i < n; i++) out += '<li>' + jersey('00') + '<b>Player name</b><span>' + (hs(t) ? 'Position, class' : 'Position') + '</span></li>';
    return '<ul class="ros">' + out + '</ul>';
  }
  function skills() { return '<ul class="skl">' + D.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }

  function photo(p, lazy) { return p ? '<figure class="ph"><img src="' + p.src + '" alt="' + esc(p.alt) + '" width="' + p.w + '" height="' + p.h + '"' + (lazy ? ' loading="lazy"' : '') + '><figcaption>' + p.cap + '</figcaption></figure>' : ''; }
  function fb(t) { return '<a href="' + C.facebook + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function looking() { return '<div><h2>Now looking for</h2><ul class="look">' + D.lookingFor.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><p>Call Bryan Howard at <a href="' + tel(D.coaches[0].phone) + '">' + D.coaches[0].phone + '</a>.</p></div>'; }

  /* ---------- pages ---------- */
  var P = {}, after = {};

  P.index = function () {
    var n = openTry[0], h = D.photos.hero;
    return '<section class="hero">' + court() + '<div class="wrap hero__in"><div class="hero__logo' + (h ? ' has-ph' : '') + '">' + logo() + photo(h) + '</div><div class="hero__t"><h1>Boys and girls basketball in Yukon, Oklahoma</h1><p>Teams from 11U to 17U, open skills nights every Tuesday, and high school teams on the Prep Hoops Circuit.</p><div class="btns">' + btn('tryouts.html#signup', 'Sign up for tryouts') + btn('teams.html', 'See the teams', 'btn--o') + '</div></div></div></section>' + edge('#0a0a0c') +
      '<div class="wrap"><div class="nxt">' + (n ? '<a href="tryouts.html">' + tile(n) + '<span><b>Next tryout</b>2 to 6 PM, ' + C.gym + '</span></a>' : '') + '<a href="training.html">' + tile(tues[0]) + '<span><b>Skills training</b>' + D.training.time + ', $5</span></a></div></div>' +
      sec('', hd('Find your team', 'Tap a team for its page.') + ladder()) +
      '<section class="five"><div class="wrap"><p class="five__p" aria-hidden="true">$5</p><div><h2>Tuesday night skills training</h2><p>An hour in the gym for boys and girls, 3rd to 12th grade. ' + D.training.time + ' at ' + C.gym + ' in Yukon. Five dollars a player.</p>' + btn('training.html', 'Pick your Tuesdays', 'btn--w') + '</div></div></section>' +
      sec('', hd('Tryouts', 'Three dates this season at ' + C.gym + ' in Yukon.') + tryCards()) +
      sec('sec--k', '<div class="split"><div><h2>On the Prep Hoops Circuit</h2><p>Our 15U, 16U and 17U boys and girls play NCAA certified events across the region, where college coaches and scouts can see them.</p><div class="btns">' + btn('circuit.html', 'About the circuit') + btn('players.html', 'Players board', 'btn--o') + '</div></div>' + state() + '</div>') +
      sec('', hd('Team store', 'Order here and we hand it to you in person.') + gear()) +
      sec('sec--b', hd('Your coaches') + coachCards()) +
      sec('', '<div class="split split--c"><div><h2>Put your business behind local kids</h2><p>Sponsors help pay for gym rentals, travel, tournament entries and scholarships. Packages start at $500.</p>' + btn('sponsors.html', 'See the packages', 'btn--k') + '</div><ul class="tiers">' + D.sponsors.map(function (s) { return '<li><span>' + s.name + '</span><b>$' + s.price.toLocaleString('en-US') + '</b></li>'; }).join('') + '</ul></div>');
  };

  P.teams = function () {
    return mast('Teams', 'Boys and girls, 11U to 17U.') + sec('', ladder()) +
      sec('sec--k', '<div class="split">' + photo(D.photos.teams, 1) + looking() + '</div>') +
      sec('sec--b', hd('What every player works on', 'We coach the individual skills and the team game together, so players know how what they do best helps the group win.') + skills());
  };

  P.team = function () {
    var id = qs('id'), t = D.teams.filter(function (x) { return tid(x) === id; })[0] || D.teams[9];
    document.title = tn(t) + ' | Sooner Elite Basketball Club';
    var sibs = D.teams.filter(function (x) { return x.side === t.side; });
    return mast(tn(t), t.circuit ? 'Sooner Elite on the Prep Hoops Circuit.' : 'Sooner Elite club team.', '<div class="tabs" role="navigation" aria-label="' + t.side + ' teams">' + sibs.map(function (x) { return '<a href="team.html?id=' + tid(x) + '"' + (x === t ? ' aria-current="page"' : '') + '>' + x.age + '</a>'; }).join('') + '<a class="sw" href="team.html?id=' + t.age.toLowerCase() + '-' + (t.side === 'Boys' ? 'girls' : 'boys') + '">' + t.age + ' ' + (t.side === 'Boys' ? 'Girls' : 'Boys') + '</a></div>') +
      (t.photo ? '<div class="wrap"><img class="heroimg" src="' + t.photo.src + '" alt="' + esc(tn(t)) + ' team photo" width="' + t.photo.w + '" height="' + t.photo.h + '"></div>' : '') +
      sec('', hd('Roster ' + smp('Sample layout'), 'The club has not posted this roster yet. Names and numbers go here once it does.') + rosterSlots(hs(t) ? 10 : 8, t) + (hs(t) ? '<p class="mt">' + btn('player.html?team=' + tid(t), 'See a sample player page', 'btn--k') + '</p>' : '')) +
      sec('sec--b', '<div class="split split--t"><div><h2>Schedule</h2>' + evList(events().filter(function (e) { return e.kind !== 'game' || e.who === 'All teams' || hs(t); }).slice(0, 5)) + '<p class="mt"><a class="lnk1" href="schedule.html">Full schedule</a></p></div><div><h2>Coaching</h2><p>Coach for this team: to be posted. Questions go to the club director.</p><div class="coach coach--1"><div class="coach__c"><span class="ini" aria-hidden="true">BH</span><div><h3>Bryan Howard</h3><p>Coach / Director</p><a href="' + tel(D.coaches[0].phone) + '">' + D.coaches[0].phone + '</a></div></div></div></div></div>') + cta();
  };

  P.circuit = function () {
    return mast('Prep Hoops Circuit', '15U, 16U and 17U, boys and girls.') +
      sec('', '<div class="split"><div><h2>Play where coaches are watching</h2><p>Sooner Elite takes its high school teams to NCAA certified events across the region. College coaches and scouts at every level can watch our players there.</p><p>Players get ready with hard training and game plans built for the level they want to reach.</p>' + btn('contact.html', 'Ask about joining') + '</div>' + state('state--l') + '</div>') +
      sec('sec--b', hd('Circuit teams') + '<div class="ct">' + D.teams.filter(hs).map(function (t) { return '<a href="team.html?id=' + tid(t) + '"><b>' + t.age + '</b>' + t.side + '</a>'; }).join('') + '</div>') +
      sec('', '<div class="split split--c"><div><h2>For college coaches</h2><p>One page per player, with class, position, film link and game times. Filter by team and call the director from the page.</p></div><div class="btns">' + btn('players.html', 'Players board', 'btn--k') + btn('player.html', 'Sample player page', 'btn--ok') + '</div></div>');
  };

  P.players = function () {
    var ts = D.teams.filter(hs);
    return mast('Players board', 'For college coaches. 15U, 16U and 17U.') +
      sec('', '<div class="tabs tabs--l" id="ptabs">' + ts.map(function (t, i) { return '<button type="button" data-t="' + tid(t) + '" aria-pressed="' + (i === 5) + '">' + tn(t) + '</button>'; }).join('') + '</div><div id="pboard"></div>') +
      sec('sec--b', '<div class="split split--c"><div><h2>College coaches</h2><p>Call Bryan Howard about any player on the board.</p></div><div class="btns">' + btn(tel(D.coaches[0].phone), 'Call ' + D.coaches[0].phone, 'btn--k') + btn('schedule.html', 'Where we play', 'btn--ok') + '</div></div>');
  };
  after.players = function () {
    var box = document.getElementById('pboard'), tabs = document.querySelectorAll('#ptabs button');
    function draw(id) {
      var t = D.teams.filter(function (x) { return tid(x) === id; })[0];
      [].forEach.call(tabs, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === id); });
      box.innerHTML = '<h2 class="pb">' + tn(t) + '</h2><ul class="ros"><li class="is-on"><a href="player.html?team=' + id + '">' + jersey('00') + '<b>Sample Player</b><span>Guard, class of 2028</span>' + smp() + '</a></li>' + Array(6).join('<li>' + jersey('') + '<b>Open spot</b><span>Your player here</span></li>') + '</ul><p class="tiny">The club has not posted rosters yet, so this board shows one made up player.</p>';
    }
    [].forEach.call(tabs, function (b) { b.addEventListener('click', function () { draw(b.getAttribute('data-t')); }); });
    draw('17u-boys');
  };

  P.player = function () {
    var t = D.teams.filter(function (x) { return tid(x) === qs('team') && hs(x); })[0] || D.teams[9];
    function row(a, b) { return '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>'; }
    return '<section class="mast mast--p">' + court() + '<div class="wrap"><div class="pj">' + jersey('00') + '</div><div><h1>Sample Player</h1><p>' + tn(t) + ' <span aria-hidden="true">/</span> Guard <span aria-hidden="true">/</span> Class of 2028</p><p class="tiny">This player is made up to show what a recruiting page looks like.</p></div></div></section>' + edge('#0a0a0c') +
      sec('', '<div class="split split--t"><div><h2>Player info ' + smp() + '</h2><dl class="dl">' + row('Position', 'Guard') + row('Class', '2028') + row('Height', '6 ft 1 in') + row('Team', tn(t)) + row('College', 'Uncommitted') + '</dl></div><div><h2>Coach\'s notes ' + smp() + '</h2><p>Handles the ball against pressure and guards the other team\'s best scorer. Good free throw shooter late in games.</p><h2 class="mt">Film ' + smp() + '</h2><p>The player\'s highlight link goes here.</p></div></div>') +
      sec('sec--b', '<div class="split split--t"><div><h2>Where to see them ' + smp() + '</h2>' + evList(events().filter(function (e) { return e.kind === 'game' && e.who !== 'All teams'; })) + '</div><div><h2>Ask about this player</h2>' + form('pform', fld('coach', 'Your name', 'text', 1, 'name') + fld('school', 'College') + fld('email', 'Email', 'email', 1, 'email') + area('msg', 'Message'), 'Send to Bryan Howard') + '</div></div>');
  };
  after.player = function () { wire('pform', function (f) { return ['Thanks, Coach', ['From: ' + v(f, 'coach') + ', ' + v(f, 'school'), 'To: Bryan Howard, Coach / Director', 'About: Sample Player']]; }); };

  P.alumni = function () {
    return mast('Alumni', 'Sooner Elite players at the next level.') +
      sec('', '<div class="split split--t"><div><h2>Every signing gets a card</h2><p>When a Sooner Elite player signs to play in college, their photo, class and school go here for good.</p><p>The club has not posted any alumni yet. The card on this page is a sample.</p></div><div class="al"><div class="al__c">' + jersey('00') + '<div><b>Sample Alum</b><span>College name, class of 2027</span>' + smp() + '</div></div></div></div>') +
      sec('sec--b', '<div class="narrow">' + hd('Played for Sooner Elite?', 'Tell us where you are now.') + form('aform', fld('name', 'Your name', 'text', 1, 'name') + '<div class="two">' + fld('school', 'College') + fld('year', 'High school class', 'text') + '</div>' + fld('email', 'Email', 'email', 1, 'email'), 'Send my update') + '</div>');
  };
  after.alumni = function () { wire('aform', function (f) { return ['Good to hear from you', [v(f, 'name'), v(f, 'school') + ', class of ' + v(f, 'year')]]; }); };

  function events() {
    var e = tuesdays(10).map(function (d) { return { date: d, kind: 'training', what: 'Skills training', who: '3rd to 12th grade', when: D.training.time, where: C.gym }; });
    openTry.forEach(function (d) { e.push({ date: d, kind: 'tryout', what: 'Tryout ' + (D.tryouts.indexOf(d) + 1), who: 'All ages', when: '2 to 6 PM', where: C.gym }); });
    D.sampleGames.forEach(function (g) { if (!past(g.date)) e.push({ date: g.date, kind: 'game', what: g.what, who: g.who, when: 'Time to be posted', where: g.where, s: 1 }); });
    return e.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function evList(a) { return '<ul class="ev">' + a.map(function (e) { return '<li class="k-' + e.kind + '">' + tile(e.date) + '<div><b>' + e.what + (e.s ? ' ' + smp() : '') + '</b><span>' + e.when + ', ' + e.where + '</span><span>' + e.who + '</span></div></li>'; }).join('') + '</ul>'; }
  P.schedule = function () {
    return mast('Schedule', 'Tryouts, Tuesday training and tournaments.') +
      sec('', '<div class="tabs tabs--l" id="etabs">' + [['', 'Everything'], ['tryout', 'Tryouts'], ['training', 'Training'], ['game', 'Tournaments']].map(function (k, i) { return '<button type="button" data-k="' + k[0] + '" aria-pressed="' + !i + '">' + k[1] + '</button>'; }).join('') + '</div><div id="elist"></div><p class="tiny">Tryout and training dates come from the club. Tournament dates are samples. Check with a coach before driving to training on a holiday week.</p>') +
      sec('sec--b', hd('Results ' + smp(), 'Final scores go here after each weekend. This game is made up.') + '<div class="score"><div><span>Sooner Elite 17U Boys</span><b>58</b></div><div><span>Sample Opponent</span><b>51</b></div></div>');
  };
  after.schedule = function () {
    var b = document.querySelectorAll('#etabs button'), l = document.getElementById('elist');
    function draw(k) { [].forEach.call(b, function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-k') === k); }); l.innerHTML = evList(events().filter(function (e) { return !k || e.kind === k; })); }
    [].forEach.call(b, function (x) { x.addEventListener('click', function () { draw(x.getAttribute('data-k')); }); }); draw('');
  };

  P.tryouts = function () {
    var d = qs('d'), def = openTry.indexOf(d) >= 0 ? d : openTry[0];
    return mast('Tryouts', 'Boys and girls. ' + C.gym + ', ' + C.addr + '.') + sec('', tryCards()) +
      sec('sec--b', '<div class="split split--t"><div><h2>Sign up</h2>' + (openTry.length ? form('tform', '<fieldset><legend>Which dates can you make?</legend><div class="pks">' + openTry.map(function (x) { return pick('checkbox', 'night', x, tile(x) + '<em>2 to 6 PM</em>', 'pk--d', x === def); }).join('') + '</div></fieldset>' + player() + '<div class="two">' + sel('grade', 'Grade', GR) + sel('side', 'Boys or girls', ['Boys', 'Girls']) + '</div>' + parent(), 'Sign up for tryouts') : '<p>This season\'s tryout dates have passed. Call Bryan Howard about open spots.</p>') + '</div><div class="aside"><h2>Good to know</h2><h3>Where</h3><p>' + C.gym + '<br>' + C.addr + '<br><a href="' + gmap() + '" target="_blank" rel="noopener">Get directions</a></p><h3>Can\'t make a date?</h3><p>Come to a <a href="training.html">Tuesday training</a> and meet the coaches, or call Bryan Howard at <a href="' + tel(D.coaches[0].phone) + '">' + D.coaches[0].phone + '</a>.</p></div></div>', 'signup');
  };
  after.tryouts = function () {
    wire('tform', function (f) { return [v(f, 'first') + ' is signed up', vals(f, 'night').map(function (d) { return nice(d) + ', 2 to 6 PM'; }).concat([C.gym + ', ' + C.addr, v(f, 'grade') + ' grade, ' + v(f, 'side').toLowerCase()])]; }, function (f) { return vals(f, 'night').length ? '' : 'Pick at least one tryout date.'; });
  };

  P.training = function () {
    return mast('Tuesday night skills training', D.training.who + '. $5 a player.') +
      sec('', '<div class="fact"><div><b>' + D.training.time + '</b><span>Every Tuesday</span></div><div><b>$5</b><span>Per person, per night</span></div><div><b>3rd to 12th</b><span>Grade, boys and girls</span></div><div><b>' + C.gym + '</b><span><a href="' + gmap() + '" target="_blank" rel="noopener">' + C.addr + '</a></span></div></div>') +
      sec('sec--b', '<div class="split split--t"><div><h2>Small group training</h2><dl class="dl"><div><dt>When</dt><dd>' + D.smallGroup.day + '</dd></div><div><dt>Time</dt><dd>' + D.smallGroup.time + '</dd></div><div><dt>Where</dt><dd>' + D.smallGroup.where + '</dd></div></dl></div>' + looking() + '</div>') +
      sec('sec--r', '<div class="narrow narrow--w">' + hd('Save a spot', 'Tap the Tuesdays you want.') + form('cform', '<div class="pks">' + tues.map(function (x) { return pick('checkbox', 'night', x, tile(x), 'pk--d'); }).join('') + '</div><div class="qty"><span>Players</span><div><button type="button" data-q="-1" aria-label="One less player">&minus;</button><output id="q">1</output><button type="button" data-q="1" aria-label="One more player">+</button></div></div><div class="tot"><span id="tl">Pick a Tuesday</span><b id="tt">$0</b></div>' + player() + sel('grade', 'Grade', GR) + parent(), 'Save my spot') + '</div>') +
      sec('', hd('What we work on') + skills());
  };
  after.training = function () {
    var f = document.getElementById('cform'), q = 1;
    function sum() { var n = vals(f, 'night').length; document.getElementById('q').textContent = q; document.getElementById('tl').textContent = n ? n + (n > 1 ? ' nights' : ' night') + ', ' + q + (q > 1 ? ' players' : ' player') : 'Pick a Tuesday'; document.getElementById('tt').textContent = '$' + n * q * D.training.price; return n * q * D.training.price; }
    f.addEventListener('change', sum);
    [].forEach.call(f.querySelectorAll('[data-q]'), function (b) { b.addEventListener('click', function () { q = Math.min(6, Math.max(1, q + +b.getAttribute('data-q'))); sum(); }); });
    wire('cform', function () { return ['See you Tuesday, ' + v(f, 'first'), vals(f, 'night').map(function (d) { return nice(d) + ', ' + D.training.time; }).concat([q + (q > 1 ? ' players' : ' player') + ', $' + sum() + ' total', C.gym + ', ' + C.addr])]; }, function () { return vals(f, 'night').length ? '' : 'Pick at least one Tuesday.'; });
  };

  P.register = function () {
    var fee = 300;
    return mast('Register', 'For players who have been offered a spot.') +
      sec('', '<div class="split split--t"><div>' + form('rform', '<fieldset><legend>1. Your team</legend><div class="pks pks--t">' + D.teams.map(function (t) { return pick('radio', 'team', tn(t), tn(t), 'pk--t'); }).join('') + '</div></fieldset><fieldset><legend>2. Player</legend>' + player() + '<div class="two">' + sel('grade', 'Grade', GR) + sel('size', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult XXL']) + '</div></fieldset><fieldset><legend>3. Parent</legend>' + parent() + '</fieldset><fieldset><legend>4. How to pay ' + smp() + '</legend><div class="pks pks--p">' + pick('radio', 'pay', 'Pay in full', 'Pay in full<em>$' + fee + '</em>', '', 1) + pick('radio', 'pay', 'Three payments', 'Three payments<em>$' + fee / 3 + ' each</em>') + '</div></fieldset>', 'Finish registration') + '</div><div class="aside"><h2>Season fee ' + smp() + '</h2><p class="big">$' + fee + '</p><p>The club has not posted a fee, so this number is made up. No card is taken on this sample.</p><h3>Not on a team yet?</h3><p><a href="tryouts.html">Sign up for a tryout</a> first.</p></div></div>');
  };
  after.register = function () { wire('rform', function (f) { return [v(f, 'first') + ' is registered', [vals(f, 'team')[0], 'Jersey size: ' + v(f, 'size'), vals(f, 'pay')[0] + ' (sample fee)']]; }); };

  P.coaches = function () {
    return mast('Coaches and about', 'Who we are and what we coach.') + sec('', coachCards()) +
      sec('sec--k', '<div class="split"><div><h2>About Sooner Elite</h2><p>Sooner Elite is a community basketball club in Yukon for boys and girls across the area. We teach discipline and resilience, and we expect players to compete hard and pull for each other.</p><p>The aim is to help close the gap between youth ball and college ball, with good coaching and tournaments where players get seen.</p></div>' + state() + '</div>') +
      sec('', hd('What we coach', 'Practices are structured, competitive and positive.') + skills()) + cta();
  };

  P.sponsors = function () {
    return mast('Sponsors', 'Your money goes to gym rentals, travel, tournament entries and scholarships.') +
      sec('', '<div class="spn">' + D.sponsors.map(function (s) { return '<div class="spn__c"><h2>' + s.name + '</h2><p class="big">$' + s.price.toLocaleString('en-US') + '</p><ul>' + s.gets.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><a class="btn btn--k" href="#ask" data-pick="' + s.name + '">Choose ' + s.name + '</a></div>'; }).join('') + '</div>') +
      sec('sec--b', '<div class="narrow">' + hd('Become a sponsor') + form('sform', '<div class="pks pks--p">' + D.sponsors.map(function (s) { return pick('radio', 'tier', s.name, s.name + '<em>$' + s.price.toLocaleString('en-US') + '</em>'); }).join('') + '</div>' + fld('biz', 'Business name', 'text', 1, 'organization') + '<div class="two">' + fld('name', 'Your name', 'text', 1, 'name') + fld('phone', 'Phone', 'tel', 1, 'tel') + '</div>' + fld('email', 'Email', 'email', 1, 'email'), 'Send to the club') + '</div>', 'ask');
  };
  after.sponsors = function () {
    [].forEach.call(document.querySelectorAll('[data-pick]'), function (b) { b.addEventListener('click', function () { var i = document.querySelector('[name=tier][value="' + b.getAttribute('data-pick') + '"]'); if (i) i.checked = true; }); });
    wire('sform', function (f) { return ['Thank you, ' + v(f, 'biz'), [vals(f, 'tier')[0], 'Contact: ' + v(f, 'name')]]; });
  };

  P.store = function () {
    return mast('Team store', 'Wear it on game day. We deliver in person.') +
      sec('', '<div class="shop">' + D.store.map(function (s) { return '<div class="shop__c" id="' + s.id + '"><span class="pic"><img src="' + s.img + '" alt="' + s.alt + '" width="1050" height="1400"></span><div class="shop__h"><h2>' + s.name + '</h2><b>$' + s.price + '</b></div>' + (s.sizes ? '<div class="pks pks--s" role="group" aria-label="Size">' + s.sizes.map(function (z, i) { return pick('radio', 'sz-' + s.id, z, z, '', s.sizes.length === 1 && !i); }).join('') + '</div>' : '') + (s.note ? '<p class="tiny">' + s.note + '.</p>' : '') + '<button class="btn btn--k btn--full" type="button" data-add="' + s.id + '">Add to order</button></div>'; }).join('') + '</div>') +
      sec('sec--b', '<div class="narrow">' + hd('Your order') + '<div id="bag"></div></div>', 'order');
  };
  after.store = function () {
    var bag = {}, box = document.getElementById('bag');
    function total() { return Object.keys(bag).reduce(function (a, k) { return a + bag[k].n * bag[k].p; }, 0); }
    function draw() {
      var ks = Object.keys(bag);
      if (!ks.length) { box.innerHTML = '<p>Nothing here yet. Pick a size and tap Add to order.</p>'; return; }
      if (!document.getElementById('oform')) { box.innerHTML = '<ul class="bag" id="blist"></ul><div class="tot"><span>Total</span><b id="btot"></b></div>' + form('oform', fld('name', 'Your name', 'text', 1, 'name') + '<div class="two">' + fld('phone', 'Phone', 'tel', 1, 'tel') + fld('email', 'Email', 'email', 1, 'email') + '</div>', 'Place order');
        wire('oform', function (f) { var r = ['Order in, ' + v(f, 'name'), Object.keys(bag).map(function (k) { return bag[k].n + ' x ' + k; }).concat(['Total: $' + total(), 'A coach hands it to you in person'])]; document.getElementById('blist').remove(); box.querySelector('.tot').remove(); bag = {}; return r; }); }
      document.getElementById('blist').innerHTML = ks.map(function (k) { return '<li><span>' + k + '</span><div class="qb"><button type="button" data-k="' + k + '" data-n="-1" aria-label="One less">&minus;</button><b>' + bag[k].n + '</b><button type="button" data-k="' + k + '" data-n="1" aria-label="One more">+</button></div><i>$' + bag[k].n * bag[k].p + '</i></li>'; }).join('');
      document.getElementById('btot').textContent = '$' + total();
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; var k = b.getAttribute('data-k'); bag[k].n += +b.getAttribute('data-n'); if (bag[k].n < 1) delete bag[k]; draw(); });
    [].forEach.call(document.querySelectorAll('[data-add]'), function (b) {
      b.addEventListener('click', function () {
        var s = D.store.filter(function (x) { return x.id === b.getAttribute('data-add'); })[0], z = '';
        if (s.sizes) { var c = document.querySelector('[name="sz-' + s.id + '"]:checked'); if (!c) { b.textContent = 'Pick a size first'; setTimeout(function () { b.textContent = 'Add to order'; }, 1600); return; } z = ', ' + c.value; }
        var k = s.name + z; bag[k] = bag[k] || { n: 0, p: s.price }; bag[k].n++; if (box.querySelector('.done')) box.innerHTML = ''; draw();
        b.innerHTML = 'Added. See your order'; setTimeout(function () { b.textContent = 'Add to order'; }, 1600); bar();
      });
    });
    function bar() { var x = document.getElementById('obar'); if (!x) { x = document.createElement('a'); x.id = 'obar'; x.href = '#order'; x.className = 'obar'; document.body.appendChild(x); } x.textContent = 'View order, $' + total(); }
    window.addEventListener('scroll', function () { var x = document.getElementById('obar'); if (x) x.hidden = document.getElementById('order').getBoundingClientRect().top < innerHeight || !total(); }, { passive: true });
    draw();
  };

  P.photos = function () {
    function pics(game) { return D.gallery.map(function (g, i) { return !g.game === !game ? '<button type="button" data-i="' + i + '"><img src="' + g.src + '" alt="' + g.cap + '" width="' + (g.w || 1050) + '" height="' + (g.h || 1400) + '"><span>' + g.cap + '</span></button>' : ''; }).join(''); }
    return mast('Photos', 'Tap a picture to see all of it.') +
      sec('', hd('Games') + '<div class="gal gal--g">' + pics(1) + '</div>') + sec('sec--b', hd('Gear') + '<div class="gal">' + pics(0) + '</div>') +
      sec('', hd('Team albums ' + smp('Sample layout'), 'One album per team. Game and team photos go in here as the season is played.') + '<div class="albs">' + D.teams.map(function (t) { return '<a href="team.html?id=' + tid(t) + '"><img src="img/logo-sm.webp" width="320" height="249" alt="" loading="lazy"><b>' + tn(t) + '</b></a>'; }).join('') + '</div>');
  };
  after.photos = function () {
    var lb = document.createElement('div'), cur = 0, last; lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = '<img alt=""><div class="lb__b"><button type="button" data-a="p">Back</button><span></span><button type="button" data-a="n">Next</button><button type="button" data-a="x">Close</button></div>'; document.body.appendChild(lb);
    function show(i) { var n = D.gallery.length; cur = (i + n) % n; lb.querySelector('img').src = D.gallery[cur].src; lb.querySelector('img').alt = D.gallery[cur].cap; lb.querySelector('span').textContent = (cur + 1) + ' of ' + n; }
    function close() { lb.hidden = true; document.body.classList.remove('lock'); if (last) last.focus(); }
    [].forEach.call(document.querySelectorAll('.gal button'), function (b) { b.addEventListener('click', function () { last = b; show(+b.getAttribute('data-i')); lb.hidden = false; document.body.classList.add('lock'); lb.querySelector('[data-a=x]').focus(); }); });
    lb.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'p') show(cur - 1); else if (a === 'n') show(cur + 1); else if (a === 'x' || e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
  };

  P.news = function () {
    var a = [['tryouts.html', openTry.length ? (openTry.length > 1 ? openTry.length + ' tryout dates left' : 'One tryout date left') : 'Tryouts are done', openTry.length ? openTry.map(short).join(' and ') + ', 2 to 6 PM at ' + C.gym + '. Sign up ahead so coaches know you are coming.' : 'Call Bryan Howard about open spots.', 'Sign up'],
      ['training.html', '$5 skills training every Tuesday', 'Boys and girls, 3rd to 12th grade, ' + D.training.time + ' at ' + C.gym + '.', 'Pick your Tuesdays'],
      ['store.html', 'Team store is open', 'Hoodies are $45, T-shirts are $25 and window stickers are $2. We deliver in person.', 'Shop the store'],
      ['sponsors.html', 'Sponsor packages from $500', 'Sponsors help cover gym rentals, travel, tournament entries and scholarships.', 'See the packages']];
    return mast('News') + sec('', '<div class="news">' + a.map(function (n) { return '<article><h2><a href="' + n[0] + '">' + n[1] + '</a></h2><p>' + n[2] + '</p><a class="lnk1" href="' + n[0] + '">' + n[3] + '</a></article>'; }).join('') + '</div>');
  };

  P.contact = function () {
    return mast('Contact', C.city) +
      sec('', '<div class="split split--t"><div>' + coachCards().replace('coach"', 'coach coach--1"') + '<div class="aside aside--p"><h3>Email</h3><p><a href="mailto:' + C.email + '">' + C.email + '</a></p><h3>Facebook</h3><p>' + fb('Sooner Elite on Facebook') + '</p><h3>Tryouts and training</h3><p>' + C.gym + '<br>' + C.addr + '<br><a href="' + gmap() + '" target="_blank" rel="noopener">Get directions</a></p></div></div><div><h2>Send a message</h2>' + form('kform', fld('parent', 'Parent name', 'text', 1, 'name') + '<div class="two">' + fld('email', 'Email', 'email', 1, 'email') + fld('phone', 'Phone', 'tel', 1, 'tel') + '</div>' + fld('pl', 'Player name') + '<div class="two">' + sel('grade', 'Player grade', GR) + sel('side', 'Boys or girls', ['Boys', 'Girls']) + '</div>' + area('msg', 'Anything else?'), 'Send message') + '</div></div>');
  };
  after.contact = function () { wire('kform', function (f) { return ['Thanks, ' + v(f, 'parent'), ['Player: ' + v(f, 'pl') + ', ' + v(f, 'grade') + ' grade', 'A coach would reply to ' + v(f, 'email')]]; }); };

  /* ---------- draw ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + P[page]() + '</main>' + footer();
  if (after[page]) after[page]();
  var mb = document.getElementById('mbtn'), menu = document.getElementById('menu');
  function toggle(o) { menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('lock', o); }
  mb.addEventListener('click', function () { toggle(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { toggle(false); mb.focus(); } });
  if (location.hash) { var go = document.getElementById(location.hash.slice(1)); if (go) { go.scrollIntoView(); if (document.fonts) document.fonts.ready.then(function () { go.scrollIntoView(); }); } }
})();
