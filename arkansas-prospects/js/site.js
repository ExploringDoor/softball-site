/* Arkansas Prospects sample site: renders every page from window.AP (data.js) and window.AP_ALUMNI (alumni.js). */
(function () {
  var D = window.AP, AL = window.AP_ALUMNI || {}, C = D.club, P = {};
  var page = document.body.getAttribute('data-page'), app = document.getElementById('app');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function star(c) { return '<svg class="star ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 7 7.6.7-5.7 5 1.7 7.5L12 17.8l-6.7 3.9 1.7-7.5-5.7-5 7.6-.7z"/></svg>'; }
  function kick(t) { return '<p class="kick">' + star() + '<span>' + t + '</span></p>'; }
  function initials(n) { var a = n.replace(/[^A-Za-z .'-]/g, '').split(/\s+/); return (a[0].charAt(0) + (a.length > 1 ? a[a.length - 1].charAt(0) : '')).toUpperCase(); }
  function pic(src, w, h, alt, cls, pos, thumb) {
    return '<button type="button" class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '" data-full="img/' + src + '.webp" aria-label="Open photo: ' + esc(alt) + '"><img src="img/' + src + (thumb ? '.t' : '') + '.webp" alt="' + esc(alt) + '"' + ' width="' + w + '" height="' + h + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></button>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p, link) { return '<div class="hd">' + kick(k) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function fld(id, label, type, ph, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + (req === false ? '' : ' required') + ' autocomplete="off"></div>'; }
  function sel(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function note() { return '<p class="fnote">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(id, title, body) { return '<div class="done" id="' + id + '" hidden tabindex="-1">' + star() + '<h3>' + title + '</h3><p>' + body + '</p><p class="fnote">This is a sample site. Nothing was sent.</p></div>'; }
  function hsTeam(id) { return D.hs.filter(function (t) { return t.id === id; })[0]; }
  function yTeam(id) { return D.youth.filter(function (t) { return t.id === id; })[0]; }
  function alumniYears() { return Object.keys(AL).sort().reverse(); }
  function alumniCount() { return alumniYears().reduce(function (n, y) { return n + AL[y].length; }, 0); }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Tryout Results'], ['alumni.html', 'Pros and Commits'], ['schedule.html', 'Schedule'], ['training.html', 'Training'], ['facility.html', 'Facility'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'players.html' }[page] || (page === 'home' ? 'index.html' : page + '.html');

  function header() {
    function a(n, cls) { return '<a class="' + (cls || '') + '" href="' + n[0] + '"' + (CUR === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="top__in">' +
      '<a class="brand" href="index.html" aria-label="Arkansas Prospects home"><img src="img/logo.png" alt="Arkansas Prospects logo" width="400" height="364"><span><b>Arkansas</b><i>Prospects</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return a(n); }).join('') + '</nav>' +
      '<a class="btn btn--red top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="btn btn--red btn--wide" href="tryouts.html">Tryouts</a>' +
      NAV.map(function (n) { return a(n, 'sheet__big'); }).join('') +
      '<div class="sheet__more">' + MORE.map(function (n) { return a(n); }).join('') + '</div>' +
      '<p class="sheet__call">Facility <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in">' +
      '<div class="foot__brand"><img src="img/logo.png" alt="" width="400" height="364"><div><b>Arkansas Prospects</b><span>' + C.addr1 + ', ' + C.addr2 + '</span><span>Facility <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a></span></div></div>' +
      '<nav class="foot__nav" aria-label="Footer">' + NAV.concat(MORE).concat([['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="foot__legal">Sample site built for Arkansas Prospects by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function banner(title, sub, k) {
    return '<section class="ban"><div class="ban__stripes" aria-hidden="true"></div><div class="wrap">' + (k ? '<p class="kick kick--lt">' + star() + '<span>' + k + '</span></p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }
  function tryCta() {
    return '<section class="cta"><div class="cta__stripes" aria-hidden="true"></div><div class="wrap cta__in"><div><h2>Think you have what it takes?</h2><p>Try out for the Prospects.</p></div><div class="cta__btns"><a class="btn btn--red" href="tryouts.html">Tryout sign up</a><a class="btn btn--ghost" href="' + tel(C.contact.phone) + '">Call Scott ' + C.contact.phone + '</a></div></div></section>';
  }
  function teamCard(t, kind) {
    var meta = kind === 'y' ? t.roster.length + ' players, fall 2025' : 'Summer showcase team';
    return '<a class="tcard" href="team.html?id=' + t.id + '"><span class="tcard__age">' + (kind === 'y' ? t.age : t.cls) + '</span><span class="tcard__body"><b>' + t.name + '</b><i>' + meta + '</i></span><span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function staffCard(s, big) {
    var av = s.img ? '<img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '">' : '<span>' + initials(s.name) + '</span>';
    return '<article class="staff' + (big ? ' staff--big' : '') + '"><div class="staff__av' + (s.img ? '' : ' staff__av--in') + '">' + av + '</div><div class="staff__b"><h3>' + s.name + '</h3><p class="staff__r">' + s.role + '</p>' +
      (s.lines.length ? '<ul>' + s.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') + '</div></article>';
  }
  function proCard(p) { return '<article class="pro"><div class="pro__in">' + initials(p[0]) + '</div><div><h3>' + p[0] + '</h3><p class="pro__r">' + p[1] + '</p><p>' + p[2] + '</p><p class="pro__s">Drafted out of ' + p[3] + '</p></div></article>'; }
  function schedTable(rows) { return '<ul class="sched">' + rows.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>'; }).join('') + '</ul>'; }

  /* ---------- HOME ---------- */
  P.home = function () {
    var tm = D.topMarks;
    return '<section class="hero"><div class="hero__img"><img src="img/fac/wide.webp" alt="Inside the Arkansas Prospects training facility in Sherwood" width="1600" height="899" fetchpriority="high"></div><div class="hero__shade" aria-hidden="true"></div><div class="hero__stripes" aria-hidden="true"></div>' +
      '<div class="wrap hero__in"><img class="hero__logo" src="img/logo.png" alt="Arkansas Prospects" width="400" height="364">' +
      '<p class="hero__k">Sherwood, Arkansas &middot; Since 2011</p><h1>Where<br>Prospects<br><em>Play</em></h1>' +
      '<div class="hero__team">' + pic('fb/youth-group', 692, 320, 'Young players on the turf') + '</div>' +
      '<p class="hero__p">Youth teams from 7 to 14. High school showcase teams from 15 to 18. One training facility built for both.</p>' +
      '<div class="hero__btns"><a class="btn btn--red" href="tryouts.html">Try out</a><a class="btn btn--ghost" href="teams.html">See the teams</a></div></div></section>' +

      '<section class="quick"><div class="wrap quick__in">' +
      '<a href="register.html"><b>2027 Summer High School</b><span>Registration is open</span></a>' +
      '<a href="players.html"><b>Tryout results</b><span>Summer tryout testing results</span></a>' +
      '<a href="training.html"><b>Memberships</b><span>From $39 a month</span></a>' +
      '</div></section>' +

      sec('sec--bone', '<div class="split feat"><div class="feat__pic">' + pic('fb/rings', 692, 836, 'Prospects with their championship rings') + '</div><div>' +
        head('On the field', 'Prospects with their championship rings', 'From the club\'s Facebook page.') + '<a class="btn btn--ink" href="photos.html">See more photos</a></div></div>') +

      sec('', head('Draft picks', 'Where pros played first', 'Nine Prospects taken in the first nine rounds of the MLB Draft, as posted by the club.', ['alumni.html', 'All pros and commits']) +
        '<div class="pros">' + D.pros.slice(0, 6).map(proCard).join('') + '</div>') +

      sec('sec--ink', '<div class="split"><div>' + head('Summer tryout testing', 'The numbers from this summer', 'Real marks from Arkansas Prospects summer tryout testing. Tap through for every player.') +
        '<a class="btn btn--red" href="players.html">See every result</a></div>' +
        '<div class="marks">' + tm.map(function (m) { return '<div class="mark"><span>' + m[0] + '</span><b>' + m[1] + '<i>' + m[2] + '</i></b><em>' + m[3] + '</em></div>'; }).join('') + '</div></div>') +

      sec('', head('Teams', 'Youth and high school', 'Six youth rosters are posted for fall 2025. Showcase team names come from the 2026 summer schedule, from the club\'s media library.', ['teams.html', 'All teams']) +
        '<div class="tgrid">' + D.youth.slice(0, 3).map(function (t) { return teamCard(t, 'y'); }).join('') + D.hs.slice(0, 3).map(function (t) { return teamCard(t, 'h'); }).join('') + '</div>') +

      sec('sec--bone', '<div class="split split--rev"><div class="stack">' + pic('fac/cages1', 1400, 787, 'Turf and cages at the facility') + '<div class="duo">' + pic('fac/lane8', 1400, 787, 'Cage 8') + pic('fac/trophies', 1400, 787, 'Trophy shelf at the facility') + '</div></div>' +
        '<div>' + head('The facility', 'Nine cages. 10,000 square feet.', 'In 2011 the Prospects became the first organization in the state to have their own training facility. Players train here year round with access to instructors and classes.') +
        '<ul class="ticks">' + D.facility.upgrades.map(function (u) { return '<li>' + star() + u + '</li>'; }).join('') + '</ul><a class="btn btn--ink" href="facility.html">Tour the facility</a></div></div>') +

      sec('', '<div class="split"><div>' + head('College commitments', alumniCount() + ' names and counting', 'Every class from 2013 to 2024, as the club lists them. Arkansas, Kentucky, Oklahoma State, Kansas State, Vanderbilt and more.') +
        '<a class="btn btn--ink" href="alumni.html">See every class</a></div>' +
        '<div class="yrs">' + alumniYears().map(function (y) { return '<a href="alumni.html?y=' + y + '"><b>' + AL[y].length + '</b><span>Class of ' + y + '</span></a>'; }).join('') + '</div></div>') +

      sec('sec--bone', head('Staff', 'Coached by people who played', 'All full time coaches have played college or professional baseball, or have coached at the high school or college level.', ['coaches.html', 'Meet the staff']) +
        '<div class="sgrid">' + D.staff.slice(0, 2).map(function (s) { return staffCard({ name: s.name, role: s.role, img: s.img, lines: s.lines.slice(0, 2) }, true); }).join('') + '</div>') +

      sec('', head('From the club', 'Latest', '', ['news.html', 'All news']) + '<div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') +
      tryCta();
  };
  function newsCard(n) { return '<article class="ncard"><p class="ncard__t"><span>' + n.tag + '</span></p><h3>' + n.title + '</h3><p>' + n.body + '</p><a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a></article>'; }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    return banner('Teams', 'Youth teams for ages 7 to 14. High school showcase teams for ages 15 to 18. Both play spring and fall and travel to top events around the country.', 'Arkansas Prospects') +
      sec('', head('Youth', 'Fall 2025 rosters', 'The six rosters posted on the club\'s Current Teams page. Tap a team for its players.') +
        '<div class="tgrid">' + D.youth.map(function (t) { return teamCard(t, 'y'); }).join('') + '</div>' +
        '<div class="yphotos"><figure>' + pic('fb/youth-group', 692, 320, 'Young players on the turf') + '<figcaption>Young players on the turf. From the club\'s Facebook page.</figcaption></figure>' +
        '<figure>' + pic('fb/rings', 692, 836, 'Prospects with their championship rings') + '<figcaption>Prospects with their championship rings. From the club\'s Facebook page.</figcaption></figure></div>') +
      sec('sec--bone', head('High school showcase', 'Summer teams', 'Team names from the 2026 summer schedule, from the club\'s media library. Tap a team for where it played.') +
        '<div class="tgrid">' + D.hs.map(function (t) { return teamCard(t, 'h'); }).join('') + '</div>') +
      sec('', '<div class="split"><div>' + head('The goal', 'What each program is for') +
        '<div class="goal"><h3>Youth teams</h3><p>Our goal at the youth level is to get every one of our players to make their high school team, and to have them more prepared when they get there.</p></div>' +
        '<div class="goal"><h3>High school teams</h3><p>Our goal is to get every Prospect player a college scholarship through baseball and or academics. We give players and parents a map: training, recruitment information, and contact with coaches and universities.</p></div>' +
        '<p class="small">Prospects Softball has its own site at <a href="' + C.softball + '" rel="noopener">prospects-softball.org</a>.</p></div>' +
        '<div>' + pic('ph/lineup', 1081, 720, 'Four Prospects players in the lineup', '', '50% 20%') + '</div></div>') +
      tryCta();
  };

  /* ---------- TEAM ---------- */
  P.team = function () {
    var id = qs('id'), y = yTeam(id), h = hsTeam(id);
    if (!y && !h) { y = D.youth[0]; }
    if (y) {
      return banner(y.name, 'Arkansas Prospects ' + y.age + (y.level ? ' ' + y.level : '') + '. Fall 2025 roster.', 'Youth team') +
        sec('', '<div class="split split--top"><div>' + head('Roster', y.roster.length + ' players', 'From the roster the club posted for fall 2025, shown here as first name and last initial. Numbers and positions drop in here when the coach adds them.') +
          '<ol class="roster">' + y.roster.map(function (n) { return '<li><span class="roster__in">' + initials(n) + '</span><b>' + esc(n) + '</b></li>'; }).join('') + '</ol>' + '</div>' +
          '<div class="side">' + (y.coach ? '<div class="card"><h3>Coach</h3><p><b>' + y.coach + '</b><br>' + y.age + ' coach, from the club\'s staff page.</p><a class="more" href="coaches.html">Meet the staff</a></div>' : '') +
          '<div class="card"><h3>A team weekend ' + smp() + '</h3><p class="small">How a tournament weekend shows on this page once the schedule is in.</p><ul class="wk">' + D.sampleWeekend.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[2] + '</b><i>' + r[1] + ' &middot; ' + r[3] + '</i></li>'; }).join('') + '</ul></div>' +
          '<div class="card card--ink"><h3>Want on this team?</h3><p>Tryouts come first.</p><a class="btn btn--red" href="tryouts.html">Tryout sign up</a></div></div></div>') +
        sec('sec--bone', head('More youth teams', 'Around the club') + '<div class="tgrid">' + D.youth.filter(function (t) { return t.id !== y.id; }).map(function (t) { return teamCard(t, 'y'); }).join('') + '</div>');
    }
    return banner(h.name, 'Arkansas Prospects showcase team.', 'Showcase team') +
      sec('', '<div class="split split--top"><div>' + head('2026 summer schedule, from the club\'s media library', 'Where this team played') +
        (h.sched2 ? '<p class="small">The club\'s graphic lists two Midwest 17U schedules. Both are shown.</p><h3 class="mini">Schedule one</h3>' : '') + schedTable(h.sched) +
        (h.sched2 ? '<h3 class="mini">Schedule two</h3>' + schedTable(h.sched2) : '') +
        '<button type="button" class="more more--btn" data-full="img/gfx/master2026.webp">See the graphic from the club\'s media library</button></div>' +
        '<div class="side"><div class="card"><h3>Roster</h3><p>The club has not posted this team\'s roster. This page is ready for it: name, number, position and grad year, each linked to a recruiting page.</p><a class="more" href="player.html?id=sample">See a sample recruiting page</a></div>' +
        '<div class="card"><h3>Tryout testing</h3><p>Summer tryout testing results are posted.</p><a class="more" href="players.html">See the results</a></div>' +
        '<div class="card card--ink"><h3>2027 Summer High School</h3><p>Registration is open.</p><a class="btn btn--red" href="register.html">Register</a></div></div></div>') +
      sec('sec--bone', head('More showcase teams', 'Around the club') + '<div class="tgrid">' + D.hs.filter(function (t) { return t.id !== h.id; }).map(function (t) { return teamCard(t, 'h'); }).join('') + '</div>');
  };

  /* ---------- PLAYERS BOARD ---------- */
  var COLS = [['60', 1, 'sec', true], ['Exit velo', 2, 'mph'], ['Infield velo', 3, 'mph'], ['Outfield velo', 4, 'mph'], ['Pop time', 5, 'sec', true], ['Fastball', 6, 'mph'], ['Changeup', 7, 'mph'], ['Curveball', 8, 'mph']];
  function young(n) { return /\.$/.test(n); } /* shown by last initial: no player page */
  function boardRows(sortCol) {
    var rows = D.testing.slice();
    if (sortCol === 0) rows.sort(function (a, b) { return a[0].split(' ').pop() < b[0].split(' ').pop() ? -1 : 1; });
    else {
      var low = COLS[sortCol - 1][3];
      rows.sort(function (a, b) { var x = parseFloat(a[sortCol]), z = parseFloat(b[sortCol]); if (isNaN(x)) return 1; if (isNaN(z)) return -1; return low ? x - z : z - x; });
    }
    return rows.map(function (r, i) {
      var chips = COLS.map(function (c) { return r[c[1]] ? '<span' + (c[1] === sortCol ? ' class="on"' : '') + '><i>' + c[0] + '</i><b>' + r[c[1]] + '</b></span>' : ''; }).join('');
      var yng = young(r[0]);
      return (yng ? '<div class="prow">' : '<a class="prow" href="player.html?id=' + slug(r[0]) + '">') + '<span class="prow__n">' + (sortCol && r[sortCol] ? i + 1 : initials(r[0])) + '</span><span class="prow__b"><b>' + r[0] + '</b><span class="prow__m">' + chips + '</span></span>' + (yng ? '<span></span></div>' : '<span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>');
    }).join('');
  }
  P.players = function () {
    var sorts = [[2, 'Exit velo'], [1, '60 time'], [6, 'Fastball'], [3, 'Infield velo'], [4, 'Outfield velo'], [0, 'A to Z']];
    return banner('Summer tryout testing results', 'Real marks from Arkansas Prospects summer tryout testing, 24 players.', 'Arkansas Prospects') +
      sec('', '<div class="marks marks--lt">' + D.topMarks.map(function (m) { return '<div class="mark"><span>' + m[0] + '</span><b>' + m[1] + '<i>' + m[2] + '</i></b><em>' + m[3] + '</em></div>'; }).join('') + '</div>' +
        '<div class="chips" id="sorts" role="group" aria-label="Sort players">' + sorts.map(function (s, i) { return '<button type="button" class="chip" data-s="' + s[0] + '" aria-pressed="' + (i === 0) + '">' + s[1] + '</button>'; }).join('') + '</div>' +
        '<div class="board" id="board">' + boardRows(2) + '</div>' +
        '<p class="small">Numbers are from the club\'s Summer Tryout Results graphics. A blank means the player was not tested in that skill. <button type="button" class="more more--btn" data-full="img/gfx/results2.webp">See the club\'s results graphic</button></p>') +
      sec('sec--bone', '<div class="split"><div>' + head('Recruiting pages', 'One link per player', 'A player page a college coach can open on a phone: numbers, summer schedule, video and a way to reach the staff.') + '<a class="btn btn--ink" href="player.html?id=sample">See the sample player page</a></div><div class="card"><h3>Coaches</h3><p>To ask about a player, call the facility at <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a> or Scott McWilliams at <a href="' + tel(C.contact.phone) + '">' + C.contact.phone + '</a>.</p></div></div>');
  };

  /* ---------- PLAYER ---------- */
  P.player = function () {
    var id = qs('id'), r = D.testing.filter(function (x) { return slug(x[0]) === id && !young(x[0]); })[0];
    if (!r) {
      var s = D.samplePlayer;
      return banner(s.name + ' ' + smp(), 'Class of ' + s.cls + ' &middot; ' + s.pos + ' &middot; ' + s.team, 'Recruiting page') +
        sec('', '<p class="callout">Everything on this page is a sample. It shows what a Prospects player page looks like when it is filled in. No real player is shown.</p>' +
          '<div class="split split--top"><div>' + head('Measurables', 'The numbers ' + smp()) + '<div class="meas">' + s.meas.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
          '<h3 class="mini">About ' + smp() + '</h3><p>' + s.about + '</p>' +
          '<h3 class="mini">Video ' + smp() + '</h3><ul class="vid">' + s.video.map(function (v) { return '<li><span aria-hidden="true"></span>' + v + '<i>Link goes here</i></li>'; }).join('') + '</ul></div>' +
          '<div class="side"><div class="card"><h3>Profile ' + smp() + '</h3><dl class="dl"><dt>Class</dt><dd>' + s.cls + '</dd><dt>Position</dt><dd>' + s.pos + '</dd><dt>Bats / Throws</dt><dd>' + s.bt + '</dd><dt>Team</dt><dd>' + s.team + '</dd></dl></div>' +
          '<div class="card"><h3>Summer schedule</h3><p class="small">Pulled from the team page. 2028 Platinum dates from the 2026 summer schedule, from the club\'s media library.</p>' + schedTable(hsTeam('2028-platinum').sched.slice(0, 4)) + '</div>' +
          '<div class="card card--ink"><h3>College coaches</h3><p>Reach the staff about this player.</p><a class="btn btn--red" href="contact.html">Contact the club</a></div></div></div>');
    }
    return banner(r[0], 'Arkansas Prospects &middot; Summer tryout testing', 'Player') +
      sec('', '<div class="split split--top"><div>' + head('Measurables', 'Tested this summer', 'From the club\'s Summer Tryout Results.') +
        '<div class="meas">' + COLS.filter(function (c) { return r[c[1]]; }).map(function (c) { return '<div><span>' + c[0] + '</span><b>' + r[c[1]] + ' <i>' + c[2] + '</i></b></div>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="side"><div class="card"><h3>Still to add</h3><p>Grad year, position, team, summer schedule and video go here when the player and his coach fill them in.</p><a class="more" href="player.html?id=sample">See a filled in sample page</a></div>' +
        '<div class="card card--ink"><h3>College coaches</h3><p>Call the facility at <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a>.</p><a class="btn btn--red" href="contact.html">Contact the club</a></div>' +
        '<a class="more" href="players.html">Back to all results</a></div></div>');
  };

  /* ---------- ALUMNI ---------- */
  function alumRows(y, q, d1) {
    var out = [];
    alumniYears().forEach(function (yr) {
      if (y && y !== yr) return;
      AL[yr].forEach(function (c) {
        if (d1 && c[2] !== 'D1') return;
        if (q && (c[0] + ' ' + c[1]).toLowerCase().indexOf(q) < 0) return;
        out.push('<li class="al"><span class="al__in">' + initials(c[0]) + '</span><span class="al__b"><b>' + esc(c[0]) + '</b><i>' + esc(c[1]) + '</i></span><span class="al__y">' + (c[2] ? '<em>' + c[2] + '</em>' : '') + yr + '</span></li>');
      });
    });
    return out.length ? out.join('') : '<li class="al al--none">No names match.</li>';
  }
  P.alumni = function () {
    var y0 = qs('y'); if (!AL[y0]) y0 = alumniYears()[0];
    return banner('Pros and college commits', 'Our goal is to get every Prospect player a college scholarship through baseball and or academics.', 'Where Prospects Play') +
      sec('', head('MLB Draft', 'Drafted Prospects', 'As posted on the club\'s alumni page.') + '<div class="pros">' + D.pros.map(proCard).join('') + '</div>') +
      sec('sec--bone', head('College commitments', alumniCount() + ' Prospects, 2013 to 2024', 'Pick a class or search a name or a school.') +
        '<div class="chips" id="ychips" role="group" aria-label="Class year">' + alumniYears().map(function (y) { return '<button type="button" class="chip" data-y="' + y + '" aria-pressed="' + (y === y0) + '">' + y + '</button>'; }).join('') + '<button type="button" class="chip" data-y="" aria-pressed="false">All</button></div>' +
        '<div class="afilter"><div class="fld fld--lt"><label for="aq">Search</label><input id="aq" type="search" placeholder="Name or college" autocomplete="off"></div><label class="chk"><input type="checkbox" id="ad1"> <span>Division I only <small>(levels are listed for 2013 to 2020)</small></span></label></div>' +
        '<p class="small" id="acount" aria-live="polite"></p><ul class="als" id="als" data-y="' + y0 + '">' + alumRows(y0) + '</ul>' +
        '<p class="small">Names, colleges and levels as the club lists them. A photo slot sits beside every name for the club to fill.</p>') +
      tryCta();
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var groups = ['2029', '2028', '2027', '17U', '26'];
    return banner('Schedule', 'Where the Prospects play. Showcase teams travel to top events around the country every summer.', 'Arkansas Prospects') +
      sec('', head('2026 summer schedule, from the club\'s media library', 'Master schedule', 'Twelve showcase schedules from summer 2026. Summer 2027 dates go here when the club releases them.') +
        '<div class="chips" id="gchips" role="group" aria-label="Filter by class">' + '<button type="button" class="chip" data-g="" aria-pressed="true">All teams</button>' + groups.map(function (g) { return '<button type="button" class="chip" data-g="' + g + '" aria-pressed="false">' + (g === '26' ? 'Team 26' : g) + '</button>'; }).join('') + '</div>' +
        '<div class="sgrid2" id="sgrid">' + D.hs.map(function (t) {
          return '<div class="scard" data-g="' + t.cls + '"><h3><a href="team.html?id=' + t.id + '">' + t.name + '</a></h3>' + (t.sched2 ? '<p class="small">Schedule one</p>' : '') + schedTable(t.sched) + (t.sched2 ? '<p class="small">Schedule two</p>' + schedTable(t.sched2) : '') + '</div>';
        }).join('') + '</div>' +
        '<button type="button" class="more more--btn" data-full="img/gfx/master2026.webp">See the graphic from the club\'s media library</button>') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('Fall', 'High School Fall League', 'The Arkansas Prospects High School Fall League plays at Gary Hogan Field at the University of Arkansas at Little Rock.') +
        '<ul class="ticks"><li>' + star() + 'Compete and improve</li><li>' + star() + 'Develop your game</li><li>' + star() + 'Compete. Get recruited.</li></ul></div>' +
        '<div class="flyer">' + pic('gfx/fallleague', 854, 1281, 'High School Fall League flyer', 'pic--flyer') + '</div></div>') +
      sec('', '<div class="split split--top"><div>' + head('Team pages', 'How a weekend looks ' + smp(), 'Each team page gets its own game list with field numbers and a map link. This one is a sample.') + '</div>' +
        '<div class="card"><ul class="wk">' + D.sampleWeekend.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[2] + '</b><i>' + r[1] + ' &middot; ' + r[3] + '</i></li>'; }).join('') + '</ul></div></div>') +
      tryCta();
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    return banner('Tryouts', 'Want to become a Prospect? Start here.', 'Arkansas Prospects') +
      sec('', '<div class="split split--top"><div>' + head('Most recent', 'Fall / Summer tryouts', 'The club\'s last posted tryout. New dates go here as soon as they are set.') +
        '<dl class="when"><div><dt>Date</dt><dd>August 15, 2026</dd></div><div><dt>Time</dt><dd>10:00 AM to 1:00 PM</dd></div><div><dt>Where</dt><dd>Gary Hogan Field, UALR</dd></div></dl>' +
        '<h3 class="mini">What gets tested</h3><ul class="ticks"><li>' + star() + '60 yard dash</li><li>' + star() + 'Exit velocity</li><li>' + star() + 'Infield and outfield velocity</li><li>' + star() + 'Pop time for catchers</li><li>' + star() + 'Fastball, changeup and curveball velocity for pitchers</li></ul>' +
        '<p class="small">Skills listed are the ones on the club\'s Summer Tryout Results. <a href="players.html">See the results</a>.</p></div>' +
        '<div class="flyer">' + pic('gfx/tryouts', 867, 1300, 'Arkansas Prospects Fall / Summer Tryouts flyer', 'pic--flyer') + '</div></div>') +
      '<section class="sec sec--ink" id="signup"><div class="wrap"><div class="split split--top"><div>' + head('Sign up', 'Put your name on the list', 'Tell the staff who is coming.') +
        '<p class="small">Questions? Call the facility at <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a> or Scott McWilliams at <a href="' + tel(C.contact.phone) + '">' + C.contact.phone + '</a>.</p></div>' +
        '<div><form class="form sample-form" data-done="tryDone" novalidate>' + fld('t_player', 'Player name') + '<div class="row2">' + sel('t_group', 'Program', ['High school', 'Youth']) + fld('t_grad', 'Grad year', 'text', '2029') + '</div>' +
        '<div class="row2">' + sel('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility']) + sel('t_bt', 'Bats / Throws', ['R / R', 'L / L', 'L / R', 'R / L', 'S / R']) + '</div>' +
        fld('t_parent', 'Parent or guardian name') + '<div class="row2">' + fld('t_phone', 'Parent phone', 'tel') + fld('t_email', 'Parent email', 'email') + '</div>' +
        '<button class="btn btn--red btn--wide" type="submit">Sign up for tryouts</button>' + note() + '</form>' +
        done('tryDone', 'You are on the list', 'In the live site this goes straight to the staff and the family gets a confirmation text.') + '</div></div></div></section>';
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return banner('Register', '2027 Summer High School registration is open.', 'Arkansas Prospects') +
      sec('', '<div class="split split--top"><div><form class="form form--lt sample-form" data-done="regDone" novalidate><h2 class="mini">1. Program</h2>' +
        '<p class="prog"><b>2027 Summer High School</b><span>The program the club has open for registration.</span></p>' +
        '<h2 class="mini">2. Player</h2>' + fld('r_player', 'Player name') + '<div class="row2">' + fld('r_grad', 'Grad year', 'text', '2028') + sel('r_size', 'Jersey size', ['Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
        '<h2 class="mini">3. Parent or guardian</h2>' + fld('r_parent', 'Name') + '<div class="row2">' + fld('r_phone', 'Phone', 'tel') + fld('r_email', 'Email', 'email') + '</div>' +
        '<label class="chk"><input type="checkbox" required> <span>I have read the club code of conduct ' + smp() + '</span></label>' +
        '<button class="btn btn--red btn--wide" type="submit">Submit registration</button>' + note() + '</form>' +
        done('regDone', 'Registration received', 'In the live site the family gets a receipt and the player shows up on the coach\'s list.') + '</div>' +
        '<div class="side"><div class="card"><h3>Fees ' + smp() + '</h3><p class="small">The club does not post its fees. These lines are samples to show the layout.</p><dl class="dl">' + D.fees.map(function (f) { return '<dt>' + f[0] + '</dt><dd>' + f[1] + '</dd>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>Paying</h3><p>This sample takes no card details. On the live site payment is handled by a secure checkout the club picks.</p></div>' +
        '<div class="card card--ink"><h3>Not on a team yet?</h3><p>Tryouts come first.</p><a class="btn btn--red" href="tryouts.html">Tryout sign up</a></div></div></div>');
  };

  /* ---------- TRAINING ---------- */
  P.training = function () {
    return banner('Training, camps and clinics', 'Being prepared makes all the difference. We don\'t just teach skills, we teach success.', 'Arkansas Prospects Academy') +
      sec('', '<div class="split split--top"><div>' + head('Memberships', 'Train at the facility all year', 'Choose the plan that fits. Prospect players pay less.') +
        '<div class="mtable" role="table" aria-label="Membership prices"><div role="row" class="mtable__h"><span role="columnheader">Plan</span><span role="columnheader">Prospect players</span><span role="columnheader">Non-Prospect players</span></div>' +
        D.memberships.map(function (m) { return '<div role="row"><b role="cell">' + m[0] + '</b><span role="cell">' + m[1] + '<i>/month</i></span><span role="cell">' + m[2] + '<i>/month</i></span></div>'; }).join('') + '</div>' +
        '<p class="small">Perks from the club\'s Sherwood Membership graphic. Prices from its Memberships graphic. <button type="button" class="more more--btn" data-full="img/gfx/memberships.webp">See it</button></p></div>' +
        '<div><h3 class="mini">What comes with a membership</h3><ul class="ticks">' + D.memberPerks.map(function (p) { return '<li>' + star() + p + '</li>'; }).join('') + '</ul>' + pic('fac/tunnel', 1400, 787, 'Hitting lane at the facility') + '</div></div>') +

      '<section class="sec sec--ink" id="signup"><div class="wrap">' + head('Camps and clinics', 'Sign up in a minute', 'Tap what you want and the total adds itself up. These are the last sessions the club put on a flyer. New dates go here when they are set.') +
        '<div class="split split--top"><form class="form sample-form csu" id="clinicForm" data-done="clinicDone" novalidate>' +
        '<div class="step"><b>1</b><span>Tap what you want</span></div><div class="copts">' + D.programs.map(function (p) {
          return '<label class="copt"><input type="checkbox" name="c_p" value="' + p.id + '" data-price="' + p.price + '"><span class="copt__b"><b>' + p.name + (p.allSample ? smp() : '') + '</b>' + (p.facts.length ? '<i>' + p.facts.join(' &middot; ') + '</i>' : '') + '<small>' + p.src + '</small></span><span class="copt__p">$' + p.price + (p.sample ? smp() : '') + '<i>' + p.unit + '</i></span></label>';
        }).join('') + '</div>' +
        '<div class="total" aria-live="polite"><span>Total</span><b id="cTotal">$0</b></div>' +
        '<div class="step"><b>2</b><span>Player and parent</span></div>' + fld('c_player', 'Player name') + fld('c_parent', 'Parent or guardian name') + '<div class="row2">' + fld('c_phone', 'Phone', 'tel') + fld('c_email', 'Email', 'email') + '</div>' +
        '<button class="btn btn--red btn--wide" type="submit">Reserve my spot</button>' + note() + '</form>' +
        '<div>' + done('clinicDone', 'Spot reserved', 'In the live site the family gets a receipt and the instructor sees the name on the session list.') +
        '<div class="card card--line"><h3>Marcus Brown Infield Clinic</h3><p>A Prospects alumnus back to teach. Shiloh Christian class of 2020, Oklahoma State from 2021 to 2023, drafted by the Washington Nationals in the 5th round in 2023.</p></div>' +
        '<div class="card card--line"><h3>Lessons</h3><p>Member pricing applies to lessons, camps and clinics. Call the facility at <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a> to book an instructor.</p></div></div></div></div></section>' +

      sec('', head('Training classes', 'Prepared for success', 'Programs and practice methods developed by coaches who are former college players, college coaches and pro players.') +
        '<div class="cgrid">' + D.classes.map(function (c) { return '<div class="card"><h3>' + c[0] + '</h3><p>' + c[1] + '</p></div>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="split"><div>' + pic('fac/cages2', 1400, 787, 'Mounds and turf at the facility') + '</div><div>' + head('Where it happens', 'Nine cages in Sherwood', C.addr1 + ', ' + C.addr2) + '<a class="btn btn--ink" href="facility.html">See the facility</a></div></div>');
  };

  /* ---------- FACILITY ---------- */
  P.facility = function () {
    var F = D.facility, ph = F.photos;
    return banner('The facility', 'Indoor facility with 9 cages designed for pitching, hitting and skills training.', 'Sherwood, Arkansas') +
      sec('', pic('fac/' + ph[0][0], ph[0][1], ph[0][2], ph[0][3], 'pic--lead') +
        '<div class="facts">' + F.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('Vision', 'It started with three teams', 'In 2011 the Prospects became the first organization in the state to have their own training facility. The vision started with 3 teams and has grown into the top baseball program in Arkansas.') +
        '<p>The facility lets our players train year round with access to instructors, classes and the best training in the area.</p>' +
        '<h3 class="mini">Inside</h3><ul class="ticks">' + F.upgrades.map(function (u) { return '<li>' + star() + u + '</li>'; }).join('') + '</ul></div>' +
        '<div class="card"><h3>Find us</h3><p><b>' + C.addr1 + '</b><br>' + C.addr2 + '</p><p>Indoor facility <a href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a></p><a class="btn btn--ink" href="' + C.map + '" rel="noopener">Open in Maps</a><p class="small" style="margin-top:14px">Memberships start at $39 a month. <a href="training.html">See plans</a>.</p></div></div>') +
      sec('', head('Look around', 'Photos from the floor') + '<div class="mason">' + ph.slice(1).map(function (p) { return pic('fac/' + p[0], p[1], p[2], p[3], '', '', true); }).join('') + '</div>');
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    var withBio = D.staff.filter(function (s) { return s.lines.length || s.img; }), rest = D.staff.filter(function (s) { return !s.lines.length && !s.img; });
    return banner('Coaches and staff', 'Certified. Experienced. All full time coaches have played college or professional baseball, or have coached at the high school or college level.', 'Arkansas Prospects') +
      sec('', '<div class="sgrid">' + withBio.map(function (s, i) { return staffCard(s, i < 2); }).join('') + '</div>') +
      sec('sec--bone', head('Also on staff', 'Coaches and instructors') + '<div class="mini-staff">' + rest.map(function (s) { return '<div><span>' + initials(s.name) + '</span><b>' + s.name + '</b><i>' + s.role + '</i></div>'; }).join('') + '</div>' +
        '<p class="small">Names, roles and bios from the club\'s live Staff page and home page. A photo slot is ready for every coach.</p>') +
      sec('', '<div class="split"><div>' + head('Join the team', 'We are always on the lookout for talent', 'Youth coaches for ages 7 to 14, high school showcase coaches for ages 15 to 18, and instructors at the academy. Non-parent coaches are salary based paid positions, with travel and lodging covered on out of town events.') + '</div>' +
        '<div class="card"><h3>Interested in coaching?</h3><p>Contact ' + C.jobs.name + ' at <a href="' + tel(C.jobs.phone) + '">' + C.jobs.phone + '</a>.</p></div></div>');
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return banner('About the Prospects', 'The premier baseball organization in the state of Arkansas, established in 2011.', 'Sherwood, Arkansas') +
      sec('', '<div class="split split--top"><div>' + head('Who we are', 'Built to get players to the next level') +
        '<p>The Arkansas Prospects Baseball Club was established in 2011 to give the youth of Arkansas a program that prepares players for high school, teaching the physical skills through training and hard work and teaching mental preparedness along with them.</p>' +
        '<p>The high school showcase program gives the best high school players the chance to compete on a national stage against the top clubs in the country, in front of university and MLB scouts and recruiters.</p>' +
        '<p>Our coaches are non-parent paid coaches with experience at the college level or above, or parent coaches with experience at the college level or above.</p></div>' +
        '<div>' + pic('ph/field', 1440, 740, 'Prospects infielders working on the dirt', '', '50% 30%') + '</div></div>') +
      sec('sec--ink', head('On the record', 'What the club says it has done') + '<div class="proof">' +
        [['2011', 'Established, and the first organization in the state with its own training facility'], ['100+', 'Players who went on to play in college, including more than 40 at Division I'], ['Year 3', 'First Prospect drafted out of high school'], ['8', 'State titles won by Andy Menard\'s youth teams, plus 4 different national championships'], ['2015', '16U team won the Premier National Championship'], [String(alumniCount()), 'College commitments listed by name on this site, classes of 2013 to 2024']].map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>') +
      sec('', '<div class="split split--top"><div>' + head('Programs', 'Two programs, one path') +
        '<div class="goal"><h3>Youth, ages 7 to 14</h3><p>Our goal is to get every one of our players to make their high school team, more prepared than the players around them.</p><a class="more" href="teams.html">Youth teams</a></div>' +
        '<div class="goal"><h3>High school, ages 15 to 18</h3><p>Our goal is to get every Prospect player a college scholarship through baseball and or academics.</p><a class="more" href="alumni.html">Pros and commits</a></div></div>' +
        '<div><h3 class="mini">Supporters</h3><ul class="plain">' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><h3 class="mini">On the field</h3><p>' + D.gear.join(', ') + '.</p><p class="small">Sponsor names as they read in the logos on the club\'s Sponsors page. Brand names from its fall league graphics.</p></div></div>') +
      tryCta();
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    return banner('Photos', 'From the training floor and the field. Tap any photo to open it.', 'Arkansas Prospects') +
      sec('', '<div class="mason">' + D.gallery.map(function (g) { return pic(g[0], g[1], g[2], g[3], '', '', true); }).join('') + '</div>') +
      sec('sec--bone', head('Posted by the club', 'Flyers and graphics', 'The club\'s own graphics, kept out of the photo grid. Tap one to read it.') +
        '<div class="flyers">' + D.flyers.map(function (f) { return '<button type="button" class="fly" data-full="img/gfx/' + f[0] + '.webp"><span class="fly__t"><img src="img/gfx/' + f[0] + '.webp" alt=""></span><b>' + f[3] + '</b></button>'; }).join('') + '</div>');
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return banner('News', 'What the club has posted lately.', 'Arkansas Prospects') +
      sec('', '<div class="news">' + D.news.map(function (n) {
        return '<article class="nw">' + (n.gfx ? '<button type="button" class="nw__g" data-full="img/gfx/' + n.gfx + '.webp" aria-label="Open the club graphic"><img src="img/gfx/' + n.gfx + '.webp" alt=""></button>' : '<div class="nw__g nw__g--star">' + star() + '</div>') +
          '<div><p class="ncard__t"><span>' + n.tag + '</span></p><h2>' + n.title + '</h2><p>' + n.body + '</p><a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a></div></article>';
      }).join('') + '</div><p class="small">Items written from the club\'s own posts and graphics on arprospects.com.</p>') + tryCta();
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    return banner('Contact', 'Have a question? Send us a message. We would love to hear from you.', 'Arkansas Prospects') +
      sec('', '<div class="split split--top"><div class="side">' +
        '<div class="card"><h3>Home facility</h3><p><b>' + C.addr1 + '</b><br>' + C.addr2 + '</p><a class="more" href="' + C.map + '" rel="noopener">Open in Maps</a></div>' +
        '<div class="card"><h3>Call</h3><p>Indoor facility<br><a class="big" href="' + tel(C.facilityPhone) + '">' + C.facilityPhone + '</a></p><p>' + C.contact.name + '<br><a class="big" href="' + tel(C.contact.phone) + '">' + C.contact.phone + '</a></p></div>' +
        '<div class="card"><h3>Follow</h3><p class="soc">' + C.social.map(function (s) { return '<a href="' + s[1] + '" rel="noopener">' + s[0] + '</a>'; }).join('') + '</p></div></div>' +
        '<div><form class="form form--lt sample-form" data-done="conDone" novalidate><h2 class="mini">Send a message</h2><div class="row2">' + fld('m_first', 'First name') + fld('m_last', 'Last name') + '</div>' + fld('m_email', 'Email', 'email') + fld('m_phone', 'Phone number', 'tel') +
        '<div class="fld"><label for="m_msg">Comment or message</label><textarea id="m_msg" rows="5" required></textarea></div><button class="btn btn--red btn--wide" type="submit">Send message</button>' + note() + '</form>' +
        done('conDone', 'Message ready', 'In the live site this lands in the club\'s inbox and the sender gets a reply address.') + '</div></div>') +
      sec('sec--bone', pic('fac/sign', 1400, 963, 'The Arkansas Prospects Baseball Academy sign at the facility', 'pic--wide', '50% 40%'));
  };

  /* ---------- RENDER ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" class="lb__x" id="lbx" aria-label="Close">Close</button><img id="lbi" alt=""></div>';

  /* menu */
  var burger = document.getElementById('burger'), sheet = document.getElementById('sheet');
  burger.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.querySelector('em').textContent = open ? 'Close' : 'Menu'; document.body.classList.toggle('noscroll', open); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lastF;
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('noscroll'); if (lastF) lastF.focus(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { lastF = t; lbi.src = t.getAttribute('data-full'); var im = t.querySelector('img'); lbi.alt = im ? im.alt : (t.textContent || ''); lb.hidden = false; document.body.classList.add('noscroll'); document.getElementById('lbx').focus(); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (i) { var ok = i.type === 'checkbox' ? i.checked : i.value.trim() !== ''; i.classList.toggle('bad', !ok); if (!ok && !bad) bad = i; });
      if (bad) { bad.focus(); return; }
      var d = document.getElementById(f.getAttribute('data-done')); f.hidden = true; d.hidden = false; d.focus(); d.scrollIntoView({ block: 'center' }); f.reset();
    });
  });

  /* clinic sign up: group filter and running total */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var upd = function () {
      var tot = 0;
      Array.prototype.forEach.call(cf.querySelectorAll('.copt'), function (o) { var cb = o.querySelector('input'); if (cb.checked) tot += +cb.getAttribute('data-price'); o.classList.toggle('on', cb.checked); });
      document.getElementById('cTotal').textContent = '$' + tot;
    };
    cf.addEventListener('change', upd); cf.addEventListener('reset', function () { setTimeout(upd, 0); }); upd();
  }

  /* players board sort */
  var sorts = document.getElementById('sorts');
  if (sorts) sorts.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; Array.prototype.forEach.call(sorts.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); document.getElementById('board').innerHTML = boardRows(+b.getAttribute('data-s')); });

  /* alumni filter */
  var als = document.getElementById('als');
  if (als) {
    var aq = document.getElementById('aq'), ad1 = document.getElementById('ad1'), yc = document.getElementById('ychips'), ac = document.getElementById('acount');
    var run = function () { als.innerHTML = alumRows(als.getAttribute('data-y'), aq.value.trim().toLowerCase(), ad1.checked); var n = als.querySelectorAll('.al:not(.al--none)').length; ac.textContent = n + (n === 1 ? ' player' : ' players') + (als.getAttribute('data-y') ? ', class of ' + als.getAttribute('data-y') : ', all classes'); };
    yc.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; als.setAttribute('data-y', b.getAttribute('data-y')); Array.prototype.forEach.call(yc.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); run(); });
    aq.addEventListener('input', function () { if (aq.value.trim() && als.getAttribute('data-y')) { als.setAttribute('data-y', ''); Array.prototype.forEach.call(yc.children, function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-y') === '')); }); } run(); });
    ad1.addEventListener('change', run); run();
  }

  /* schedule filter */
  var gc = document.getElementById('gchips');
  if (gc) gc.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; var g = b.getAttribute('data-g'); Array.prototype.forEach.call(gc.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); Array.prototype.forEach.call(document.querySelectorAll('#sgrid .scard'), function (s) { s.hidden = !!g && s.getAttribute('data-g') !== g; }); });
})();
