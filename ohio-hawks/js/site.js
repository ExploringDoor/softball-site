/* Ohio Hawks Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.HAWKS, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AGES = ['8U', '9U', '10U', '12U', '14U', '16U', '18U'];
  var SRC = { fb: 'Club Facebook', us: 'USSSA', gr: 'Club results board' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function niceDate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function ageOf(t) { return t.age.split(' ')[0]; }
  function lastName(t) { var c = t.coach.split('/')[0].trim().split(' '); return c[c.length - 1]; }
  function teamName(t) { return t.age + ' ' + (t.id === 'joyner-16u' ? 'Joyner' : lastName(t)); }
  function initials(n) { var p = n.replace(/[^A-Za-z ]/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function talons() { return '<span class="talons" aria-hidden="true"><i></i><i></i><i></i></span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + talons() + '<span>' + t + '</span></p>'; }
  function pic(src, w, h, alt, cls, full, pos) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function face(ph, name, cls) {
    return ph ? '<div class="face ' + (cls || '') + '"><img src="img/alumni/' + ph + '.webp" alt="' + esc(name) + '" loading="lazy" width="400" height="500"></div>'
      : '<div class="face face--mono ' + (cls || '') + '" aria-hidden="true"><b>' + esc(initials(name)) + '</b></div>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Results'], ['tryouts.html', 'Tryouts'], ['news.html', 'News'], ['photos.html', 'Photos'], ['coaches.html', 'Coaches'], ['contact.html', 'Contact']];
  var MORE = [['about.html', 'About the club'], ['register.html', 'Register'], ['player.html?id=sample', 'Sample player page']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Ohio Hawks Fastpitch home"><img src="img/logo.png" alt="Ohio Hawks Fastpitch" width="900" height="537"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--gold hd__cta" href="register.html">Register</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div><div class="hd__rule" aria-hidden="true"></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Questions? Call or text ' + esc(C.contact.split(' ')[0]) + ': <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<img class="ft__logo" src="img/logo.png" alt="Ohio Hawks Fastpitch" width="900" height="537" loading="lazy">' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE.slice(0, 2)).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<a href="' + C.shop + '" target="_blank" rel="noopener">Spirit wear</a><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '<p class="ft__note">Sample site built for Ohio Hawks Fastpitch by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function phead(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Ohio Hawks Fastpitch') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function h2(t, sub) { return '<div class="h2"><h2>' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, lines) {
    return '<div class="done" role="status"><div class="done__mark" aria-hidden="true">' + talons() + '</div><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
      '<p class="done__note">This is a sample site. Nothing was sent, saved or charged.</p></div>';
  }
  function badge(f) {
    var k = /champ/i.test(f) ? 'gold' : /runner|final/i.test(f) ? 'ink' : 'line';
    return '<span class="bdg bdg--' + k + '">' + esc(f) + '</span>';
  }
  function commitCard(c, small) {
    var t = c.t ? team(c.t) : null;
    var meta = [c.cls ? 'Class of ' + c.cls : '', c.pos, c.x || ''].filter(Boolean).join(' · ');
    return '<article class="cc' + (small ? ' cc--s' : '') + '">' +
      '<button class="cc__ph" ' + (c.g != null ? 'data-full="img/commit/' + ('00' + c.g).slice(-3) + '.webp" aria-label="Open the club\'s announcement for ' + esc(c.n) + '"' : 'disabled') + '>' + face(c.ph, c.n) + '</button>' +
      '<div class="cc__b"><h3>' + esc(c.n) + '</h3><p class="cc__col">' + esc(c.col) + '</p>' +
      (meta ? '<p class="cc__meta">' + esc(meta) + '</p>' : '') +
      (small ? '' : '<p class="cc__foot">' + (t ? '<a href="team.html?id=' + t.id + '">' + esc(teamName(t)) + '</a>' : '') + (c.d ? '<span>' + esc(c.d) + '</span>' : '') + '</p>') +
      '</div></article>';
  }
  function teamCard(t) {
    var top = (t.notes || [])[0], n = t.roster.length;
    return '<a class="tc" href="team.html?id=' + t.id + '"><div class="tc__age">' + esc(ageOf(t)) + (t.age.indexOf('National') > 0 ? '<i>National</i>' : '') + '</div>' +
      '<div class="tc__b"><h3>' + esc(t.coach) + '</h3><p>' + esc(t.town) + ', Ohio' + (t.cls ? ' · USSSA ' + esc(t.cls) : '') + '</p>' +
      '<p class="tc__x">' + (top ? badge(top[0]) + ' <span>' + esc(top[1].split(',')[0]) + '</span>' : (n ? '<span>' + n + ' on the roster</span>' : '<span>Team page</span>')) + '</p></div>' +
      '<svg class="tc__go" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8"/></svg></a>';
  }
  function newsCard(n) {
    var img = n.img ? (n.img === 'hero' ? 'img/hero.webp' : 'img/' + n.img + '.webp') : '';
    return '<article class="nw' + (/^alumni/.test(n.img) ? ' nw--face' : '') + '">' + (img ? '<a class="nw__img" href="' + n.link + '" aria-label="' + esc(n.t) + '"><img src="' + img + '" alt="" loading="lazy"></a>' : '<a class="nw__img nw__img--mono" href="' + n.link + '" aria-hidden="true" tabindex="-1">' + talons() + '</a>') +
      '<div class="nw__b"><p class="nw__d">' + niceDate(n.d) + '</p><h3><a href="' + n.link + '">' + esc(n.t) + '</a></h3><p>' + esc(n.b) + '</p><a class="lnk" href="' + n.link + '">' + esc(n.lt) + '</a></div></article>';
  }
  function countResults(k) { return D.results[k].length; }

  var P = {};

  P.home = function () {
    var recent = D.commits.slice(0, 10);
    var byAge = AGES.map(function (a) { return [a, D.teams.filter(function (t) { return ageOf(t) === a; }).length]; });
    var champs = D.results.Champion;
    return '<section class="hero"><div class="hero__pic"><img src="img/hero2.webp" alt="Ohio Hawks players at the USSSA Space Coast Complex" width="1000" height="792" fetchpriority="high"><p class="hero__cap">Hawks at the USSSA Space Coast Complex</p></div>' +
      '<div class="hero__txt"><div class="hero__txt-in">' + eyebrow('Girls fastpitch · Ohio · 8U to 18U') +
      '<h1>One team.<br><em>One goal.</em></h1>' +
      '<p class="hero__sub">' + D.teams.length + ' teams across Ohio, ' + C.seasons + ' seasons in, and ' + D.commits.length + ' college commitments announced since August.</p>' +
      '<div class="hero__cta"><a class="btn btn--gold" href="teams.html">Find your team</a><a class="btn btn--ghost" href="commits.html">See the commits</a></div>' +
      '</div></div></section>' +
      '<section class="nums"><div class="wrap nums__in">' +
      '<a href="teams.html"><b>' + D.teams.length + '</b><span>Teams, 8U to 18U</span></a>' +
      '<a href="about.html"><b>' + C.seasons + '</b><span>Seasons of Hawks softball</span></a>' +
      '<a href="schedule.html"><b>' + countResults('Champion') + '</b><span>Tournament titles in 2025-26</span></a>' +
      '<a href="commits.html"><b>' + D.commits.length + '</b><span>College commitments since August</span></a>' +
      '</div></section>' +
      sec('', h2('Off the board', 'Every card is a Hawk who has announced where she is playing next. Tap a photo to see the club\'s own announcement.') +
        '<div class="rail">' + recent.map(function (c) { return commitCard(c, true); }).join('') + '<a class="rail__all" href="commits.html"><b>' + D.commits.length + '</b><span>See all commitments</span></a></div>') +
      sec('sec--ink', h2('Pick an age', 'Teams are based all over Ohio. Each one has its own coach, its own page and its own direct line.') +
        '<div class="ages">' + byAge.map(function (a) { return '<a href="teams.html#age-' + a[0] + '"><b>' + a[0] + '</b><span>' + a[1] + (a[1] === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div>' +
        '<p class="center"><a class="btn btn--gold" href="teams.html">All ' + D.teams.length + ' teams</a></p>') +
      sec('', '<div class="split split--top"><div>' + h2('2025-26: ' + champs.length + ' titles', 'From the club\'s own end of season board. ' + countResults('Runner-up') + ' more teams played in a final.') +
        '<ul class="wins">' + champs.slice(0, 9).map(function (r) { return '<li><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span><i>' + esc(r[0]) + '</i></li>'; }).join('') + '</ul>' +
        '<p><a class="btn btn--ink" href="schedule.html">All results</a></p></div>' +
        '<div class="split__pics">' + pic('img/photos/061.webp', 1600, 1415, '16U Wolfe, PGF Small College Showcase champions', '', 'img/photos/061.webp') + pic('img/photos/051.webp', 1600, 1081, '12U Hibbard, Stingrays champions', '', 'img/photos/051.webp') + '</div></div>') +
      sec('sec--bone', h2('Latest from the Hawks') + '<div class="nws">' + D.news.slice(0, 3).map(newsCard).join('') + '</div><p class="center"><a class="btn btn--ink" href="news.html">More news</a></p>') +
      '<section class="cta"><div class="wrap cta__in"><div>' + eyebrow('Join Hawks Nation') + '<h2>Want to wear the gold?</h2><p>Tell us her age group and where you live. The right coach gets back to you.</p></div>' +
      '<div class="cta__btns"><a class="btn btn--ink" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  };

  P.teams = function () {
    return phead('Teams', D.teams.length + ' teams from 8U to 18U, listed the way the club lists them: by coach, age and home town.') +
      '<div class="chips chips--stick"><div class="wrap chips__in">' + AGES.map(function (a) { return '<a href="#age-' + a + '">' + a + '</a>'; }).join('') + '</div></div>' +
      AGES.map(function (a, i) {
        var ts = D.teams.filter(function (t) { return ageOf(t) === a; });
        return sec(i % 2 ? 'sec--bone' : '', '<div class="agehd"><h2>' + a + '</h2><p>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</p></div><div class="tcs">' + ts.map(teamCard).join('') + '</div>', 'age-' + a);
      }).join('');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[20], hs = t.hs, notes = t.notes || [];
    var commits = D.commits.filter(function (c) { return c.t === t.id; });
    var out = '<section class="th"><div class="wrap th__in"><div class="th__age">' + esc(ageOf(t)) + '</div><div>' + eyebrow('Ohio Hawks' + (t.age.indexOf('National') > 0 ? ' National' : '')) +
      '<h1>' + esc(t.coach) + '</h1><p class="th__sub">' + esc(t.town) + ', Ohio' + (t.cls ? ' · USSSA ' + esc(t.cls) : '') + '</p>' +
      '<div class="th__btns"><a class="btn btn--gold" href="' + tel(t.phone) + '">Call ' + esc(t.phone) + '</a><a class="btn btn--ghost" href="mailto:' + esc(t.email) + '">Email coach</a></div></div></div></section>';
    var facts = [];
    if (t.rec) facts.push('<div><b>' + t.rec[0] + '</b><span>' + esc(t.rec[1]) + '</span></div>');
    if (t.rec2) facts.push('<div><b>' + t.rec2[0] + '</b><span>' + esc(t.rec2[1]) + '</span></div>');
    var titles = notes.filter(function (n) { return /champ/i.test(n[0]); }).length;
    if (titles) facts.push('<div><b>' + titles + '</b><span>' + (titles === 1 ? 'title' : 'titles') + ' listed below</span></div>');
    if (commits.length) facts.push('<div><b>' + commits.length + '</b><span>college ' + (commits.length === 1 ? 'commitment' : 'commitments') + ' this fall</span></div>');
    if (facts.length || t.rank) out += '<section class="facts"><div class="wrap">' + (facts.length ? '<div class="facts__in">' + facts.join('') + '</div>' : '') + (t.rank ? '<p class="facts__rank">' + esc(t.rank) + '. <i>USSSA public team page, checked Dec 24, 2026.</i></p>' : '') + '</div></section>';
    if (t.photo) out += sec('', '<figure class="tphoto">' + pic('img/photos/' + ('00' + t.photo[0]).slice(-3) + '.webp', D.gallery.filter(function (g) { return +g.id === t.photo[0]; })[0].w, D.gallery.filter(function (g) { return +g.id === t.photo[0]; })[0].h, t.photo[1], '', 'img/photos/' + ('00' + t.photo[0]).slice(-3) + '.webp') + '<figcaption>' + esc(t.photo[1]) + '</figcaption></figure>');
    if (notes.length) out += sec('sec--bone', h2('Top finishes', 'Highlights only. Sources are the club\'s Facebook page, its 2025-26 results board and public USSSA team pages.') +
      '<ul class="fin">' + notes.map(function (n) { return '<li>' + badge(n[0]) + '<div><b>' + esc(n[1]) + '</b><span>' + esc(n[2]) + ' · ' + SRC[n[3]] + '</span></div></li>'; }).join('') + '</ul>');
    if (t.roster.length > 1) {
      out += sec('', h2('Roster', hs ? 'From the team\'s public USSSA roster, checked Dec 24, 2026. Tap a player for her recruiting page.' : 'First name and last initial only for our younger players.') +
        '<div class="ros' + (t.roster.some(function (p) { return p.num; }) ? '' : ' ros--nonum') + '">' + t.roster.map(function (p) {
          var inner = '<span class="ros__n">' + (p.num ? esc(p.num) : '') + '</span><span class="ros__name"><b>' + esc(p.n) + '</b>' + (p.c ? '<i>' + esc(p.c) + ' commit</i>' : '') + '</span><span class="ros__pos">' + esc(p.pos || '') + '</span>' + (hs ? '<span class="ros__bt">' + esc(p.bt || '') + '</span>' : '');
          return hs ? '<a class="ros__r" href="player.html?id=' + p.id + '">' + inner + '</a>' : '<div class="ros__r">' + inner + '</div>';
        }).join('') + '</div>' + (hs ? '<p class="fine">Positions and bats/throws are shown where the team has entered them.</p>' : ''));
    } else {
      out += sec('', h2('Roster') + '<div class="empty">' + talons() + '<p><b>This roster is not public yet.</b> When the coach is ready, names, numbers and positions go here and every high school age player gets her own recruiting page.</p>' + (hs ? '<a class="btn btn--ink" href="player.html?id=sample">See a sample player page</a>' : '') + '</div>');
    }
    if (commits.length) out += sec('sec--bone', h2('Committed', 'Announced by the club this fall.') + '<div class="ccs">' + commits.map(function (c) { return commitCard(c); }).join('') + '</div>');
    if (t.id === 'joseforsky-18u') {
      out += sec('sec--ink', h2('A national schedule', 'The 18U National summer of 2025, as the club posted it.') +
        '<div class="tbl tbl--dark"><table><thead><tr><th>Event</th><th>Where</th><th>Dates</th></tr></thead><tbody>' + D.summer2025.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '<br><span>' + esc(r[2]) + '</span></td><td>' + esc(r[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="fine fine--dark">The 2027 schedule goes here when the club posts it.</p>') +
        sec('', '<div class="split"><div>' + h2(D.coverage.length + ' college programs watched', 'The club published every program that watched its 16U and 18U National teams in 2025-26.') + '<p><a class="btn btn--ink" href="commits.html#coverage">See the list</a></p></div><div class="split__pics split__pics--one">' + pic('img/photos/048.webp', 1600, 1030, '18U National at Alliance Nationals, July 2026', '', 'img/photos/048.webp') + '</div></div>');
    }
    out += '<section class="cta"><div class="wrap cta__in"><div><h2>Interested in this team?</h2><p>Coach ' + esc(t.coach.split('/')[0].trim().split(' ').slice(-1)[0]) + ' takes calls and emails directly.</p></div><div class="cta__btns"><a class="btn btn--ink" href="tryouts.html?team=' + t.id + '">Tryout sign up</a><a class="btn btn--line" href="teams.html">All teams</a></div></div></section>';
    return out;
  };

  P.players = function () {
    var hsTeams = D.teams.filter(function (t) { return t.hs && t.roster.length > 1; });
    return phead('Players', D.players.length + ' high school age Hawks on public rosters. Built for college coaches: filter, find her, call her coach.', 'Recruiting board') +
      sec('', '<div class="flt"><div class="fld"><label for="pq">Search by name</label><input id="pq" type="search" placeholder="Start typing a name" autocomplete="off"></div>' +
        '<div class="fld"><label for="pt">Team</label><select id="pt"><option value="">All 16U and 18U teams</option>' + hsTeams.map(function (t) { return '<option value="' + t.id + '">' + esc(teamName(t)) + '</option>'; }).join('') + '</select></div>' +
        '<div class="fld"><label for="pp">Position</label><select id="pp"><option value="">Any position</option>' + ['P', 'C', '1B', '2B', '3B', 'SS', 'OF', 'UTL'].map(function (p) { return '<option>' + p + '</option>'; }).join('') + '</select></div>' +
        '<label class="tog"><input type="checkbox" id="pu"><span>Uncommitted only</span></label></div>' +
        '<p class="fine" id="pcount"></p><div class="plist" id="plist"></div>' +
        '<p class="fine">Names, positions and bats/throws come from each team\'s public USSSA roster, checked Dec 24, 2026. Commitments are the ones the club has announced. Teams without a public roster are not listed yet.</p>' +
        '<p><a class="btn btn--ink" href="player.html?id=sample">See a full sample player page</a></p>');
  };
  function bindPlayers() {
    var q = document.getElementById('pq'), ts = document.getElementById('pt'), ps = document.getElementById('pp'), u = document.getElementById('pu'), list = document.getElementById('plist'), cnt = document.getElementById('pcount');
    if (qs('team')) ts.value = qs('team');
    function draw() {
      var s = q.value.trim().toLowerCase(), tv = ts.value, pv = ps.value;
      var rows = D.players.filter(function (p) {
        if (s && p.n.toLowerCase().indexOf(s) < 0) return false;
        if (tv && p.t !== tv) return false;
        if (u.checked && p.c) return false;
        if (pv) { var pos = p.pos.split('/'); if (pv === 'OF') { if (!pos.some(function (x) { return /^(OF|LF|CF|RF)$/.test(x); })) return false; } else if (pos.indexOf(pv) < 0) return false; }
        return true;
      }).sort(function (a, b) { return a.n.split(' ').slice(-1)[0].localeCompare(b.n.split(' ').slice(-1)[0]); });
      cnt.textContent = rows.length + (rows.length === 1 ? ' player' : ' players');
      list.innerHTML = rows.map(function (p) {
        var t = team(p.t);
        return '<a class="pl" href="player.html?id=' + p.id + '"><span class="pl__av" aria-hidden="true">' + esc(initials(p.n)) + '</span><span class="pl__b"><b>' + esc(p.n) + '</b><i>' + esc(teamName(t)) + (p.pos ? ' · ' + esc(p.pos) : '') + (p.bt ? ' · ' + esc(p.bt) : '') + '</i></span>' + (p.c ? '<span class="bdg bdg--gold">' + esc(p.c) + '</span>' : '<span class="bdg bdg--line">Uncommitted</span>') + '</a>';
      }).join('') || '<div class="empty"><p>No players match that filter.</p></div>';
    }
    [q, ts, ps, u].forEach(function (el) { el.addEventListener('input', draw); el.addEventListener('change', draw); });
    draw();
  }

  P.player = function () {
    var id = qs('id') || 'sample', p = D.players.filter(function (x) { return x.id === id; })[0];
    if (!p) return samplePlayer();
    var t = team(p.t), c = D.commits.filter(function (x) { return x.pid === p.id; })[0];
    var rows = [['Team', '<a href="team.html?id=' + t.id + '">Ohio Hawks ' + esc(teamName(t)) + '</a>'], ['Positions', esc(p.pos) || 'Not listed yet'], ['Bats / throws', esc(p.bt) || 'Not listed yet'], ['Jersey', p.num ? '#' + esc(p.num) : 'Not listed yet'], ['Status', p.c ? 'Committed to ' + esc(p.c) : 'Uncommitted']];
    return '<section class="pp"><div class="wrap pp__in">' + (c && c.ph ? face(c.ph, p.n, 'face--big') : '<div class="face face--mono face--big" aria-hidden="true"><b>' + esc(initials(p.n)) + '</b></div>') +
      '<div>' + eyebrow(esc(teamName(t)) + (p.pos ? ' · ' + esc(p.pos) : '')) + '<h1>' + esc(p.n) + '</h1>' + (p.c ? '<p class="pp__commit"><span class="bdg bdg--gold">Committed</span> ' + esc(p.c) + '</p>' : '<p class="pp__commit">' + '<span class="bdg bdg--line bdg--onink">Uncommitted</span></p>') +
      '<div class="th__btns"><a class="btn btn--gold" href="' + tel(t.phone) + '">Call Coach ' + esc(lastName(t)) + '</a><a class="btn btn--ghost" href="mailto:' + esc(t.email) + '?subject=' + encodeURIComponent('Ohio Hawks: ' + p.n) + '">Email coach</a></div></div></div></section>' +
      sec('', '<div class="split split--top"><div>' + h2('Player details') + '<dl class="dl">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="fine">From the team\'s public USSSA roster' + (p.c ? ' and the club\'s commitment announcement' : '') + '. Players are minors, so nothing else is shown without the family.</p></div>' +
        '<div class="addon"><h3>What the family can add</h3><ul><li>Graduation year and high school</li><li>Skills video and game clips</li><li>Measurables from a verified event</li><li>Academics, if they choose to share them</li><li>Her summer schedule, pulled from the team page</li></ul><a class="btn btn--ink" href="player.html?id=sample">See a finished sample page</a></div></div>') +
      (c && c.g != null ? sec('sec--bone', h2('The announcement', 'Posted by the club on ' + esc(c.d) + '.') + '<div class="ann">' + pic('img/commit/' + ('00' + c.g).slice(-3) + '.webp', c.gs[0], c.gs[1], p.n + ' commitment announcement', '', 'img/commit/' + ('00' + c.g).slice(-3) + '.webp') + '</div>') : '') +
      '<section class="cta"><div class="wrap cta__in"><div><h2>College coach?</h2><p>Coach ' + esc(lastName(t)) + ' is the contact for every player on this team.</p></div><div class="cta__btns"><a class="btn btn--ink" href="players.html?team=' + t.id + '">More from this team</a><a class="btn btn--line" href="players.html">All players</a></div></div></section>';
  };
  function samplePlayer() {
    var rows = [['Team', 'Ohio Hawks 18U'], ['Graduation year', '2028'], ['Positions', 'SS / 2B'], ['Bats / throws', 'L / R'], ['Jersey', '#00'], ['Status', 'Uncommitted']];
    var meas = [['Home to first', '2.85'], ['Overhand velocity', '62 mph'], ['Exit velocity', '68 mph'], ['Pop time', 'n/a']];
    return '<section class="pp"><div class="wrap pp__in"><div class="face face--mono face--big" aria-hidden="true"><b>SP</b></div><div>' + eyebrow('Sample player page') + '<h1>Sample Player</h1><p class="pp__commit"><span class="bdg bdg--line bdg--onink">Uncommitted</span> ' + smp('Sample, not a real player') + '</p>' +
      '<div class="th__btns"><a class="btn btn--gold" href="contact.html">Contact her coach</a><a class="btn btn--ghost" href="players.html">Back to the board</a></div></div></div></section>' +
      sec('', '<p class="sampnote">' + smp() + ' Everything on this page is made up to show what a finished recruiting page looks like. No real Hawks player has these numbers.</p>' +
        '<div class="split split--top"><div>' + h2('Player details') + '<dl class="dl">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div>' + h2('Measurables') + '<dl class="dl">' + meas.map(function (r) { return '<div><dt>' + r[0] + ' ' + smp() + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div></div>') +
      sec('sec--bone', '<div class="split split--top"><div>' + h2('Video') + '<div class="vid" aria-hidden="true">' + talons() + '<p>Skills video link goes here</p></div><p class="fine">' + smp() + ' Families paste a link. Nothing plays on its own.</p></div>' +
        '<div>' + h2('Summer schedule') + '<ul class="fin fin--plain">' + D.sampleEvents.slice(2).map(function (e) { return '<li><div><b>' + esc(e[1]) + '</b><span>' + niceDate(e[0]) + ' · ' + esc(e[2]) + ' ' + smp() + '</span></div></li>'; }).join('') + '</ul></div></div>') +
      '<section class="cta"><div class="wrap cta__in"><div><h2>Every 16U and 18U Hawk gets one</h2><p>The coach approves it, the family fills it in, college coaches find it.</p></div><div class="cta__btns"><a class="btn btn--ink" href="players.html">Players board</a></div></div></section>';
  }

  P.commits = function () {
    var withPh = D.commits.filter(function (c) { return c.ph; }).length;
    var cols = {}; D.commits.forEach(function (c) { cols[c.col] = 1; });
    return phead('Commits', D.commits.length + ' Hawks have announced a college since August 2026, to ' + Object.keys(cols).length + ' different programs.', 'Hawks at the next level') +
      sec('', h2('Fall 2026 commitments', 'Newest first. Tap a photo to open the club\'s own announcement.') + '<div class="ccs">' + D.commits.map(function (c) { return commitCard(c); }).join('') + '</div>' +
        '<p class="fine">Names and colleges are exactly as the club announced them on its Facebook page. Two players were announced by first name only, so that is how they appear here.</p>') +
      sec('sec--bone', h2('Hawks in college', 'Signings and alumni the club has celebrated over the years.') + '<div class="ccs ccs--al">' + D.alumni.map(function (a) { return commitCard({ n: a.n, col: a.col, ph: a.ph, g: a.g, x: a.x }, false); }).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + h2(D.coverage.length + ' college programs', 'Every program the club says watched its 16U and 18U National teams during the 2025-26 season.') +
        '<p><button class="btn btn--gold" data-full="img/photos/college-coverage.webp">Open the club\'s graphic</button></p></div>' +
        '<details class="cov" open><summary>The full list</summary><ul>' + D.coverage.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></details></div>', 'coverage') +
      '<section class="cta"><div class="wrap cta__in"><div><h2>Recruiting a Hawk?</h2><p>Start with the players board, then call her coach.</p></div><div class="cta__btns"><a class="btn btn--ink" href="players.html">Players board</a></div></div></section>';
  };

  P.schedule = function () {
    var keys = Object.keys(D.results);
    return phead('Results', countResults('Champion') + ' titles, ' + countResults('Runner-up') + ' runner-up finishes and ' + countResults('Top 4') + ' more top fours in 2025-26.', 'Schedule and results') +
      sec('', h2('2025-26 top finishes', 'Straight from the club\'s end of season results board, posted August 1, 2026. Results shown on this site are highlights.') +
        '<div class="chips chips--flt" id="rchips">' + keys.map(function (k, i) { return '<button data-k="' + k + '"' + (i === 0 ? ' class="on"' : '') + '>' + k + ' <i>' + D.results[k].length + '</i></button>'; }).join('') + '</div>' +
        '<div class="tbl"><table><thead><tr><th>Team</th><th>Age</th><th>Tournament</th></tr></thead><tbody id="rbody"></tbody></table></div>' +
        '<p><button class="btn btn--ink" data-full="img/photos/results-2025-26.webp">Open the club\'s results board</button></p>') +
      sec('sec--bone', h2('USSSA records', 'Winning records from public USSSA team pages, checked Dec 24, 2026. Many Hawks teams also play PGF, Alliance and USA Softball events that are not counted here.') +
        '<div class="tbl"><table><thead><tr><th>Team</th><th>Record</th><th>Season</th><th>USSSA points rank</th></tr></thead><tbody>' + D.usssa.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td class="num">' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>') +
      sec('', h2('Coming up ' + smp(), 'The club has not posted 2027 dates yet. These rows are made up to show how a schedule looks here.') +
        '<ul class="evs">' + D.sampleEvents.map(function (e) { var d = dt(e[0]); return '<li><div class="evs__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div><div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + ' ' + smp() + '</span></div></li>'; }).join('') + '</ul>');
  };
  function bindResults() {
    var chips = document.getElementById('rchips'), body = document.getElementById('rbody');
    function draw(k) { body.innerHTML = D.results[k].map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join(''); }
    chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; [].forEach.call(chips.children, function (c) { c.classList.toggle('on', c === b); }); draw(b.getAttribute('data-k')); });
    draw('Champion');
  }

  P.tryouts = function () {
    return phead('Tryouts', 'Hawks teams fill roster spots team by team. Tell us about your player and the right coach follows up.') +
      sec('', '<div class="split split--top"><div>' + h2('How it works') +
        '<ol class="steps"><li><b>Pick her age group.</b> We have teams from 8U to 18U in every corner of Ohio.</li><li><b>Pick a team or let us match you.</b> Every team page lists the coach and home town.</li><li><b>The coach calls you.</b> Most teams run private or small group tryouts by appointment.</li></ol>' +
        '<p class="fine">The club asks families with a question for a specific coach to use the Teams page. Open spots are also posted on the club\'s Facebook page.</p>' +
        '<div class="tdates"><h3>Open tryout dates ' + smp() + '</h3><ul>' + D.sampleTryouts.map(function (r) { return '<li><b>' + niceDate(r[0]) + '</b><span>' + esc(r[1]) + ' · ' + esc(r[2]) + '</span></li>'; }).join('') + '</ul><p class="fine">' + smp() + ' The club has not posted 2027 tryout dates. These are placeholders.</p></div></div>' +
        '<form class="form form--ink" id="tryForm" novalidate><h3>Tryout sign up</h3>' +
        '<div class="fld"><span class="lbl">Age group for 2027</span><div class="pick" id="tAge">' + AGES.map(function (a) { return '<button type="button" data-v="' + a + '">' + a + '</button>'; }).join('') + '</div></div>' +
        '<div class="fld"><label for="tTeam">Team</label><select id="tTeam" name="tTeam"><option value="">Pick an age group first</option></select></div>' +
        '<div class="row2">' + field('tFirst', 'Player first name', 'text', 'required autocomplete="off"') + field('tLast', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="row2">' + select('tPos', 'Main position', ['Pitcher', 'Catcher', 'Corner infield', 'Middle infield', 'Outfield', 'Utility']) + field('tGrad', 'Graduation year', 'text', 'inputmode="numeric" placeholder="2030"') + '</div>' +
        field('tParent', 'Parent or guardian name', 'text', 'required autocomplete="off"') +
        '<div class="row2">' + field('tPhone', 'Parent phone', 'tel', 'required autocomplete="off"') + field('tEmail', 'Parent email', 'email', 'autocomplete="off"') + '</div>' +
        field('tTown', 'Home town', 'text', 'autocomplete="off"') +
        '<p class="form__err" id="tErr" hidden></p><button class="btn btn--gold btn--full" type="submit">Send sign up</button>' + formNote() + '</form></div>');
  };
  function bindTryouts() {
    var form = document.getElementById('tryForm'), ageBox = document.getElementById('tAge'), sel = document.getElementById('tTeam'), err = document.getElementById('tErr'), age = '';
    function setAge(a, pre) {
      age = a; [].forEach.call(ageBox.children, function (b) { b.classList.toggle('on', b.getAttribute('data-v') === a); });
      var ts = D.teams.filter(function (t) { return ageOf(t) === a; });
      sel.innerHTML = '<option value="">Match me with the closest team</option>' + ts.map(function (t) { return '<option value="' + t.id + '"' + (pre === t.id ? ' selected' : '') + '>' + esc(t.coach) + ' · ' + esc(t.town) + '</option>'; }).join('');
    }
    ageBox.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setAge(b.getAttribute('data-v')); });
    var pre = team(qs('team')); if (pre) setAge(ageOf(pre), pre.id);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.tFirst.value.trim(), par = form.tParent.value.trim(), ph = form.tPhone.value.trim();
      if (!age || !f || !par || !ph) { err.hidden = false; err.textContent = 'Please pick an age group and fill in the player first name, parent name and phone.'; return; }
      var t = team(sel.value);
      form.outerHTML = done('Thanks, ' + esc(par.split(' ')[0]) + '.', ['On the real site, ' + esc(f) + '\'s sign up for <b>' + age + '</b> would go straight to ' + (t ? 'Coach ' + esc(t.coach) + ' in ' + esc(t.town) : 'the closest ' + age + ' coach') + '.']);
    });
  }

  P.register = function () {
    return phead('Register', 'For players who have been offered a roster spot. Four short steps on a phone.', 'Sample registration') +
      sec('', '<div class="reg"><ol class="reg__steps" id="regSteps"><li class="on">Team</li><li>Player</li><li>Parent</li><li>Review</li></ol><form class="form" id="regForm" novalidate>' +
        '<div class="reg__p" data-step="0"><h3>Which team?</h3><div class="fld"><span class="lbl">Age group</span><div class="pick pick--light" id="rAge">' + AGES.map(function (a) { return '<button type="button" data-v="' + a + '">' + a + '</button>'; }).join('') + '</div></div>' +
        '<div class="fld"><span class="lbl">Team</span><div class="tpick" id="rTeams"><p class="fine">Pick an age group to see its teams.</p></div></div></div>' +
        '<div class="reg__p" data-step="1" hidden><h3>Player</h3><div class="row2">' + field('rFirst', 'First name', 'text', 'autocomplete="off"') + field('rLast', 'Last name', 'text', 'autocomplete="off"') + '</div><div class="row2">' + field('rDob', 'Date of birth', 'date') + field('rGrad', 'Graduation year', 'text', 'inputmode="numeric"') + '</div><div class="row2">' + select('rPos', 'Main position', ['Pitcher', 'Catcher', 'Corner infield', 'Middle infield', 'Outfield', 'Utility']) + select('rSize', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' + field('rNum', 'Jersey number, first choice', 'text', 'inputmode="numeric"') + '</div>' +
        '<div class="reg__p" data-step="2" hidden><h3>Parent or guardian</h3>' + field('rParent', 'Full name', 'text', 'autocomplete="off"') + '<div class="row2">' + field('rPhone', 'Mobile phone', 'tel', 'autocomplete="off"') + field('rEmail', 'Email', 'email', 'autocomplete="off"') + '</div><label class="tog tog--box"><input type="checkbox" id="rText"><span>Text me schedule changes and rainouts</span></label><label class="tog tog--box"><input type="checkbox" id="rCode"><span>We have read the player and parent code of conduct</span></label></div>' +
        '<div class="reg__p" data-step="3" hidden><h3>Review</h3><div id="rSum"></div><p class="fine">' + smp() + ' The club does not post its fees, so the amount above is a placeholder. On the real site families pay through the club\'s own payment page. This sample has no card fields.</p></div>' +
        '<p class="form__err" id="rErr" hidden></p><div class="reg__nav"><button class="btn btn--line" type="button" id="rBack" hidden>Back</button><button class="btn btn--ink" type="button" id="rNext">Next</button></div>' + formNote() + '</form></div>');
  };
  function bindRegister() {
    var form = document.getElementById('regForm'), step = 0, age = '', tid = '', err = document.getElementById('rErr');
    var steps = document.getElementById('regSteps').children, back = document.getElementById('rBack'), next = document.getElementById('rNext'), ageBox = document.getElementById('rAge'), tBox = document.getElementById('rTeams');
    function show() {
      [].forEach.call(form.querySelectorAll('.reg__p'), function (p) { p.hidden = +p.getAttribute('data-step') !== step; });
      [].forEach.call(steps, function (s, i) { s.classList.toggle('on', i === step); s.classList.toggle('past', i < step); });
      back.hidden = step === 0; next.textContent = step === 3 ? 'Submit registration' : 'Next'; err.hidden = true;
      if (step === 3) {
        var t = team(tid);
        document.getElementById('rSum').innerHTML = '<dl class="dl"><div><dt>Team</dt><dd>' + esc(t.age) + ' · ' + esc(t.coach) + '</dd></div><div><dt>Player</dt><dd>' + esc(form.rFirst.value + ' ' + form.rLast.value) + '</dd></div><div><dt>Position</dt><dd>' + esc(form.rPos.value) + '</dd></div><div><dt>Parent</dt><dd>' + esc(form.rParent.value) + '<br>' + esc(form.rPhone.value) + '</dd></div><div><dt>Season fee ' + smp() + '</dt><dd>$1,200</dd></div></dl>';
      }
      form.scrollIntoView({ block: 'start' });
    }
    ageBox.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; age = b.getAttribute('data-v'); tid = '';
      [].forEach.call(ageBox.children, function (c) { c.classList.toggle('on', c === b); });
      tBox.innerHTML = D.teams.filter(function (t) { return ageOf(t) === age; }).map(function (t) { return '<button type="button" data-id="' + t.id + '"><b>' + esc(t.coach) + '</b><span>' + esc(t.town) + ', Ohio</span></button>'; }).join('');
    });
    tBox.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; tid = b.getAttribute('data-id'); [].forEach.call(tBox.children, function (c) { c.classList.toggle('on', c === b); }); });
    function bad(m) { err.hidden = false; err.textContent = m; }
    next.addEventListener('click', function () {
      if (step === 0 && !tid) return bad('Pick an age group and a team to continue.');
      if (step === 1 && (!form.rFirst.value.trim() || !form.rLast.value.trim())) return bad('Add the player first and last name.');
      if (step === 2 && (!form.rParent.value.trim() || !form.rPhone.value.trim())) return bad('Add a parent name and mobile phone.');
      if (step === 3) { var t = team(tid); form.parentNode.innerHTML = done('Registration received', ['On the real site, ' + esc(form.rFirst.value) + ' would now be on Coach ' + esc(t.coach) + '\'s list and you would get a confirmation by email and text.']); return; }
      step++; show();
    });
    back.addEventListener('click', function () { step--; show(); });
  }

  P.coaches = function () {
    return phead('Coaches', D.teams.length + ' head coaches, each with a direct line. Names, towns, phone numbers and emails are the ones on the club\'s Teams page.') +
      AGES.map(function (a, i) {
        var ts = D.teams.filter(function (t) { return ageOf(t) === a; });
        return sec(i % 2 ? 'sec--bone' : '', '<div class="agehd"><h2>' + a + '</h2><p>' + ts.length + (ts.length === 1 ? ' coach' : ' coaches') + '</p></div><div class="chs">' + ts.map(function (t) {
          return '<article class="ch"><div class="ch__av" aria-hidden="true">' + esc(initials(t.coach.split('/')[0])) + '</div><div class="ch__b"><h3>' + esc(t.coach) + '</h3><p>' + esc(t.age) + ' · ' + esc(t.town) + ', Ohio</p>' +
            '<p class="ch__l"><a href="' + tel(t.phone) + '">' + esc(t.phone) + '</a><a href="mailto:' + esc(t.email) + '">' + esc(t.email) + '</a></p><a class="lnk" href="team.html?id=' + t.id + '">Team page</a></div></article>';
        }).join('') + '</div>');
      }).join('') +
      sec('', '<div class="empty">' + talons() + '<p><b>Coach photos and bios go here.</b> The club has not published them, so this sample shows initials instead of guessing at a face.</p></div>');
  };

  P.about = function () {
    return phead('About the Hawks', 'Go Hawks Nation!', 'Our story') +
      sec('', '<div class="split"><div>' + h2(C.seasons + ' seasons') +
        '<p class="lead">Ohio Hawks Fastpitch is celebrating ' + C.seasons + ' seasons. In the club\'s own words: "Dedicated to nurturing young talent, we elevate skills, foster teamwork, and build character."</p>' +
        '<p>Today that means ' + D.teams.length + ' teams from 8U through 18U, based in towns from Curtice and Genoa in the north to Mount Orab and Stout in the south, with National teams at 16U and 18U that travel to the biggest recruiting events in the country.</p>' +
        '<p>The Hawks are a 501(c)(3) organization.</p>' +
        '<p><a class="btn btn--ink" href="teams.html">Meet the teams</a></p></div>' +
        '<div class="split__pics split__pics--one">' + pic('img/photos/119.webp', 1600, 1200, 'Hawks teams at Space Coast Stadium, October 2021', '', 'img/photos/119.webp') + '</div></div>') +
      sec('sec--ink', h2('What the club is about') + '<div class="vals"><div>' + talons() + '<h3>Compete</h3><p>' + countResults('Champion') + ' tournament titles in 2025-26, from 10U to 18U.</p></div><div>' + talons() + '<h3>Get seen</h3><p>' + D.coverage.length + ' college programs watched the 16U and 18U National teams last season.</p></div><div>' + talons() + '<h3>Move on</h3><p>' + D.commits.length + ' college commitments announced since August 2026.</p></div></div>' +
        '<p class="motto">Dream big. Work hard. Hawk proud.</p>') +
      sec('', '<div class="split"><div class="split__pics split__pics--one">' + pic('img/photos/086.webp', 1000, 1332, 'Hawks at the USSSA Space Coast Complex, November 2022', 'pic--tall', 'img/photos/086.webp') + '</div><div>' + h2('Once a Hawk, always a Hawk') +
        '<p>Hawks alumni have signed with or played at Liberty, Virginia, Marshall, Iowa, Ohio University, Miami, Dayton, Bowling Green and many more. The club still posts their college milestones.</p>' +
        '<p><a class="btn btn--ink" href="commits.html">Commits and alumni</a> <a class="btn btn--line" href="' + C.shop + '" target="_blank" rel="noopener">Spirit wear</a></p></div></div>');
  };

  P.photos = function () {
    return phead('Photos', 'Banners, medals and dirt. All from the club\'s own Facebook page.') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return '<figure>' + pic('img/photos/' + g.id + '.webp', g.w, g.h, g.c, '', 'img/photos/' + g.id + '.webp') + '<figcaption><b>' + esc(g.c) + '</b><span>' + esc(g.d) + '</span></figcaption></figure>'; }).join('') + '</div>');
  };

  P.news = function () {
    return phead('News', 'Commitments, titles and milestones, in the club\'s own words.') +
      sec('', '<div class="nws nws--list">' + D.news.map(newsCard).join('') + '</div><p class="fine">Every item here is taken from a post on the club\'s public Facebook page.</p>');
  };

  P.contact = function () {
    return phead('Contact', 'One number for the club, and a direct line to every coach.') +
      sec('', '<div class="split split--top"><div>' + h2('Reach the Hawks') +
        '<div class="reach"><a href="' + tel(C.phone) + '"><span>Call or text</span><b>' + C.phone + '</b></a><a href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b></a><a href="' + C.fb + '" target="_blank" rel="noopener"><span>Facebook</span><b>Ohio Hawks Fastpitch</b></a><a href="' + C.x + '" target="_blank" rel="noopener"><span>X</span><b>@ohiohawks</b></a></div>' +
        '<p>Have a question for a specific coach? Every team page has that coach\'s phone and email.</p><p><a class="btn btn--ink" href="coaches.html">Coach directory</a> <a class="btn btn--line" href="' + C.shop + '" target="_blank" rel="noopener">Spirit wear</a></p></div>' +
        '<form class="form form--ink" id="conForm" novalidate><h3>Send a message</h3>' + field('cName', 'Your name', 'text', 'required autocomplete="off"') + field('cEmail', 'Email', 'email', 'required autocomplete="off"') +
        select('cWhy', 'What is it about?', ['Joining a team', 'College recruiting', 'Starting a Hawks team', 'Sponsoring the club', 'Something else']) +
        '<div class="fld"><label for="cMsg">Message</label><textarea id="cMsg" name="cMsg" rows="4"></textarea></div><p class="form__err" id="cErr" hidden></p><button class="btn btn--gold btn--full" type="submit">Send message</button>' + formNote() + '</form></div>');
  };
  function bindContact() {
    var form = document.getElementById('conForm'), err = document.getElementById('cErr');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.cName.value.trim() || !form.cEmail.value.trim()) { err.hidden = false; err.textContent = 'Please add your name and email.'; return; }
      form.outerHTML = done('Thanks, ' + esc(form.cName.value.trim().split(' ')[0]) + '.', ['On the real site this message would go to the club and you would hear back by email.']);
    });
  }

  /* lightbox */
  function lightbox() {
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<button class="lb__x" aria-label="Close photo">Close</button><img alt="">';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), last = null;
    function close() { lb.hidden = true; img.removeAttribute('src'); document.body.classList.remove('noscroll'); if (last) last.focus(); }
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-full]');
      if (el) { last = el; img.src = el.getAttribute('data-full'); img.alt = (el.querySelector('img') || {}).alt || ''; lb.hidden = false; document.body.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); return; }
      if (!lb.hidden && e.target.closest('.lb')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) close();
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('.pic[data-full]')) { e.preventDefault(); document.activeElement.click(); }
    });
  }
  function menu() {
    var b = document.getElementById('menuBtn'), s = document.getElementById('sheet');
    b.addEventListener('click', function () { var open = s.hidden; s.hidden = !open; b.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); b.classList.toggle('on', open); });
  }

  var body = (P[page] || P.home)();
  app.innerHTML = header() + '<main>' + body + '</main>' + footer();
  menu(); lightbox();
  if (page === 'players') bindPlayers();
  if (page === 'schedule') bindResults();
  if (page === 'tryouts') bindTryouts();
  if (page === 'register') bindRegister();
  if (page === 'contact') bindContact();
  if (page === 'team') { var tt = team(qs('id')); if (tt) document.title = 'Ohio Hawks ' + teamName(tt) + ' | Ohio Hawks Fastpitch'; }
  if (page === 'player') { var pl = D.players.filter(function (x) { return x.id === qs('id'); })[0]; document.title = (pl ? pl.n : 'Sample Player') + ' | Ohio Hawks Fastpitch'; }
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
