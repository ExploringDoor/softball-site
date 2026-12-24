/* Georgia Jackets sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.GJ, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function medDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function loc(id) { return D.locations.filter(function (l) { return l.id === id; })[0]; }
  function coach(name) { return D.coaches.filter(function (c) { return c.name === name; })[0]; }
  function initials(n) { return n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  /* picture box: absolute fill image so the box always holds its shape */
  function pic(src, w, h, alt, cls, zoom, pos) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (zoom ? ' data-full="' + src + '" data-cap="' + esc(alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function ph(id) { return 'img/' + (id.indexOf('/') < 0 ? 'photos/' : '') + id + '.webp'; }
  function seam() { return '<div class="seam" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p) { return '<div class="hd2">' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(name, label, type, req, ph2) { return '<label class="fld"><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '"' + (req ? ' required' : '') + (ph2 ? ' placeholder="' + ph2 + '"' : '') + ' autocomplete="off"></label>'; }
  function select(name, label, opts) { return '<label class="fld"><span>' + label + '</span><select name="' + name + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; }
  function formNote() { return '<p class="fine">Sample site: this form sends nothing and stores nothing.</p>'; }
  function teamList() { var out = []; D.ages.forEach(function (a) { a.teams.forEach(function (t) { out.push({ id: a.age + '-' + slug(t[0]), age: a.age, name: t[0], coaches: t[1], a: a }); }); }); return out; }
  function teamTitle(t) { return t.age + ' ' + (/^Team/.test(t.name) ? 'Jackets ' + t.name : t.name); }
  var TEAMS = teamList();

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['lessons.html', 'Lessons'], ['coaches.html', 'Coaches'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule']];
  var MORE = [['facility.html', 'Fields and cages'], ['players.html', 'Players'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__brand" href="index.html" aria-label="Georgia Jackets home"><img src="img/gj.png" alt="Georgia Jackets GJ logo" width="800" height="800"><span><b>Georgia Jackets</b><i>Auterson Baseball</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Office: <a href="' + tel(C.office) + '">' + C.office + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft">' + seam() + '<div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/gj.png" alt="Georgia Jackets" width="800" height="800" loading="lazy"><img class="ft__ab" src="img/auterson.png" alt="Auterson Baseball" width="1000" height="383" loading="lazy"></div>' +
      '<nav class="ft__links" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach">505 Batesville Road, Milton, GA 30004 · <a href="' + tel(C.office) + '">' + C.office + '</a> · <a href="' + C.fb + '" rel="noopener">Facebook</a> · <a href="' + C.x + '" rel="noopener">X</a> · <a href="' + C.yt + '" rel="noopener">YouTube</a></p>' +
      '<p class="ft__note">Sample site built for Georgia Jackets by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function hero(title, sub, eb, img) {
    return '<section class="ph' + (img ? ' ph--img' : '') + '"><div class="wrap ph__in"><div>' + eyebrow(eb || 'Georgia Jackets') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (img || '') + '</div>' + seam() + '</section>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><img src="img/gj.png" alt="" width="800" height="800" loading="lazy"><div><h2>Want to be a Jacket?</h2><p>Tryouts for 8u through 17u are held each summer at Jackets Field in Milton.</p></div><div class="cta__b"><a class="btn btn--gold" href="tryouts.html">Tryout info</a><a class="btn btn--ghost" href="contact.html">Ask a question</a></div></div></section>';
  }
  function avatar(c, cls) { return c && c.photo ? '<div class="av ' + (cls || '') + '"><img src="img/staff/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy"></div>' : '<div class="av av--in ' + (cls || '') + '" aria-hidden="true"><span>' + initials(c ? c.name : '?') + '</span></div>'; }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var next = D.calendar.filter(function (e) { return dt(e.d) >= TODAY; })[0];
    var drafted = D.alumni.filter(function (a) { return a.draft; });
    return '<section class="hero"><div class="wrap hero__in"><div class="hero__t">' +
      '<img class="hero__logo" src="img/gj.png" alt="Georgia Jackets" width="800" height="800">' +
      '<p class="eyebrow">Milton, Georgia · 8u through 17u</p><h1>Georgia<br>Jackets</h1>' +
      '<p class="hero__sub">Travel baseball from Auterson Baseball. Coached by former pros, trained at Jackets Field and The Hive.</p>' +
      '<div class="hero__b"><a class="btn btn--gold" href="tryouts.html">Tryouts</a><a class="btn btn--ghost" href="camps.html">Camps and training</a></div></div>' +
      '<figure class="hero__p">' + pic(ph('gt_2896'), 800, 530, 'Georgia Jackets players at Georgia Tech with the Atlanta skyline behind them', '', 0, '50% 60%') + '<figcaption>Jackets on a college visit day at Georgia Tech</figcaption></figure>' +
      '</div>' + seam() + '</section>' +

      '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>34</b><span>teams on the 2026-27 tryout list</span></div><div><b>8u to 17u</b><span>every age group</span></div><div><b>24</b><span>instructors on staff</span></div><div><b>4</b><span>Jackets taken in the 2017 MLB Draft</span></div>' +
      '</div></section>' +

      (next ? sec('sec--tight', '<a class="next" href="' + next.href + '">' + tile(next.d) + '<div><p class="eyebrow">Next up</p><h3>' + next.t + '</h3><p>' + next.w + '</p></div><span class="btn btn--navy">Sign up</span></a>') : '') +

      sec('', head('Teams', 'Find your age group', 'The 2026-27 tryout list has teams at every age from 8u to 17u. Tap an age to see its teams and coaches.') +
        '<div class="ages">' + D.ages.map(function (a) { return '<a href="teams.html#' + a.age + '"><b>' + a.age + '</b><span>' + a.teams.length + (a.teams.length === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div>') +

      '<section class="band"><div class="wrap band__in">' + pic(ph('gt_2915'), 800, 536, 'Georgia Jackets players huddle on the field at Georgia Tech', '', 0) +
      '<div>' + eyebrow('Our mission') + '<h2>' + D.mission[0] + '.</h2><ul class="ticks ticks--light">' + D.mission.slice(1).map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><a class="btn btn--gold" href="about.html">About the program</a></div></div></section>' +

      sec('sec--paper', head('Train with us', 'Camps, lessons and cages', 'Auterson Baseball runs instruction all year for players in and out of the Jackets program.') +
        '<div class="offer">' +
        '<a href="camps.html">' + pic('img/flyers/camp_newyears.webp', 794, 444, 'New Years Break 3 Day Camp flyer') + '<div><h3>Holiday break camps</h3><p>Three mornings of fielding, hitting, conditioning and pitching for 7u through 13u.</p><b>$195</b></div></a>' +
        '<a href="lessons.html">' + pic(ph('gb_777'), 912, 684, 'Batting cages inside the Green Barn') + '<div><h3>Private lessons</h3><p>Hitting, pitching and catching with the Auterson staff, booked by the half hour or hour.</p><b>From $47</b></div></a>' +
        '<a href="facility.html#cages">' + pic(ph('rb_0065'), 795, 596, 'Batting cage inside the Red Barn') + '<div><h3>Cages and memberships</h3><p>Rent a cage at The Hive or get unlimited cage time with a monthly membership.</p><b>$30 per half hour</b></div></a>' +
        '</div>') +

      sec('', head('Alumni', 'Jackets in the draft', 'Four Jackets were selected in the 2017 Major League Baseball First Year Player Draft.') +
        '<div class="al al--4">' + drafted.map(alCard).join('') + '</div><p class="more"><a class="lnk" href="alumni.html">All alumni and college commitments</a></p>') +

      sec('sec--paper', head('Staff', 'Coached by people who have played it', 'Former big leaguers, a Yankees pitching coordinator and coaches who grew up in the program.') +
        '<div class="cg cg--home">' + ['Jeff Auterson', 'Brian Edmondson', 'Danny Borrell', 'Chris Bootcheck'].map(function (n) { return coachCard(coach(n)); }).join('') + '</div><p class="more"><a class="lnk" href="coaches.html">Meet all 24 instructors</a></p>') +

      sec('', '<div class="split"><div>' + eyebrow('Home field') + '<h2>Jackets Field, Milton</h2><p>A 300 foot regulation baseball field with two indoor training buildings beside it. Players call the buildings The Barn.</p><p class="addr">505 Batesville Road, Milton, GA 30004</p><a class="btn btn--navy" href="facility.html">See the facilities</a></div>' + pic(ph('jf_153'), 803, 602, 'Jackets Field in Milton, Georgia', '', 0) + '</div>') +

      sec('sec--paper', head('News', 'From the club') + '<div class="nl">' + D.news.slice(0, 3).map(newsRow).join('') + '</div><p class="more"><a class="lnk" href="news.html">All news</a></p>') + tryCta();
  };
  function alCard(a) {
    var line = a.draft ? a.year + ' MLB Draft, ' + a.draft : (a.college || '');
    var sub = a.draft ? a.org : 'College commitment';
    return '<article class="alc">' + (a.photo ? '<div class="alc__p"><img src="img/alumni/' + a.photo + '.webp" alt="' + esc(a.name) + '" loading="lazy"></div>' : '<div class="alc__p alc__p--in" aria-hidden="true"><span>' + initials(a.name) + '</span></div>') + '<div class="alc__b"><h3>' + a.name + '</h3><p>' + line + '</p><i>' + sub + (a.draft && a.college ? ' · ' + a.college + ' commit' : '') + '</i></div></article>';
  }
  function coachCard(c) {
    return '<a class="cc" href="coaches.html#' + c.id + '">' + avatar(c) + '<div><h3>' + c.name + '</h3><p>' + (c.id === 'auterson' || c.id === 'edmondson' ? c.title : (c.tags ? c.tags[0] : 'Instructor')) + '</p></div></a>';
  }
  function newsRow(n) {
    return '<article class="nr">' + (n.img ? pic(n.img, 794, 444, n.t, 'nr__p') : '<div class="nr__p nr__p--gj" aria-hidden="true"><img src="img/gj.png" alt="" loading="lazy"></div>') + '<div><time>' + medDate(n.d) + '</time><h3>' + n.t + '</h3><p>' + n.s + '</p>' + (n.href ? '<a class="lnk" href="' + n.href + '">' + n.cta + '</a>' : '') + '</div></article>';
  }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    return hero('Teams', '34 teams are listed on the 2026-27 tryout page, from 8u through 17u. Coaching assignments are the club\'s proposed list and can change.', '2026-27') +
      '<nav class="jump" aria-label="Age groups"><div class="wrap">' + D.ages.map(function (a) { return '<a href="#' + a.age + '">' + a.age + '</a>'; }).join('') + '</div></nav>' +
      sec('', D.ages.map(function (a) {
        return '<div class="ag" id="' + a.age + '"><div class="ag__h"><h2>' + a.age + '</h2><p>' + a.teams.length + (a.teams.length === 1 ? ' team' : ' teams') + ' · tryouts at ' + loc(a.at).name.split(' and ')[0] + '</p></div><div class="tg">' +
          a.teams.map(function (t) { return '<a class="tc" href="team.html?id=' + a.age + '-' + slug(t[0]) + '"><span class="tc__a">' + a.age + '</span><div><h3>' + t[0] + '</h3><p>' + t[1].join(' and ') + '</p></div><i aria-hidden="true">›</i></a>'; }).join('') + '</div></div>';
      }).join('')) +
      sec('sec--paper', '<div class="split"><div>' + eyebrow('Softball') + '<h2>Georgia Lady Jackets</h2><p>Auterson Baseball also runs Lady Jackets softball. The 2026-27 tryout page lists 12u and 14u teams, with tryouts at Midway Field in Cumming.</p><a class="btn btn--navy" href="contact.html">Ask about softball</a></div>' + pic(ph('jf_0980'), 912, 684, 'Welcome to Jackets Field banner') + '</div>') + tryCta();
  };

  P.team = function () {
    var t = TEAMS.filter(function (x) { return x.id === qs('id'); })[0] || TEAMS.filter(function (x) { return x.id === '16u-nationals'; })[0];
    var a = t.a, L = loc(a.at), sibs = TEAMS.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    document.title = teamTitle(t) + ' | Georgia Jackets';
    return hero(teamTitle(t), 'Georgia Jackets ' + t.age + ' · 2026-27', 'Team') +
      sec('', '<div class="split split--top"><div>' + head('Coaches', 'Coaching staff', 'From the club\'s proposed 2026-27 assignments.') +
        '<div class="cl">' + t.coaches.map(function (n, i) { var c = coach(n); return (c ? '<a class="cc cc--row" href="coaches.html#' + c.id + '">' : '<div class="cc cc--row">') + avatar(c || { name: n }) + '<div><h3>' + n + '</h3><p>' + (i === 0 ? 'Head coach' : 'Coach') + (c && c.tags ? ' · ' + c.tags[0] : '') + '</p></div>' + (c ? '</a>' : '</div>'); }).join('') + '</div></div>' +
        '<div class="card"><h3>Team facts</h3><dl class="dl"><dt>Age group</dt><dd>' + t.age + '</dd><dt>Tryout</dt><dd>' + (a.cancelled ? 'The ' + medDate(a.try) + ' tryout was cancelled' : longDate(a.try) + ', ' + a.time) + '</dd><dt>Tryout field</dt><dd>' + L.name + '<br>' + L.addr + '</dd><dt>Home</dt><dd>Jackets Field, Milton</dd></dl><a class="btn btn--navy" href="tryouts.html">Tryout info</a></div></div>') +
      sec('sec--paper', head('Roster', '2026-27 roster', 'The club has not posted 2026-27 rosters yet. When it does, this table fills in with number, name' + (a.hs ? ', position and grad year, and each player gets a recruiting page.' : ' and position.')) +
        '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th>' + (a.hs ? '<th>Grad</th>' : '') + '</tr></thead><tbody>' +
        (a.hs ? '<tr><td>00</td><td><a href="player.html">Sample Player</a> ' + smp() + '</td><td>SS / RHP</td><td>2028</td></tr>' : '<tr><td>00</td><td>Sample P. ' + smp() + '</td><td>IF</td></tr>') +
        '<tr class="tbl__e"><td colspan="' + (a.hs ? 4 : 3) + '">Roster posts here</td></tr></tbody></table></div>') +
      sec('', head('Schedule', 'Schedule and results', 'Game times, fields and scores show here once the season is set. Results shown are highlights: titles and top finishes.') +
        '<div class="sl">' + D.sampleGames.slice(0, 3).map(function (g) { return '<div class="sr">' + tile(g[0]) + '<div><h3>' + g[1] + ' ' + smp() + '</h3><p>' + g[2] + '</p></div></div>'; }).join('') + '</div>' +
        (sibs.length ? '<div class="sib"><p class="eyebrow">Other ' + t.age + ' teams</p><div class="chips">' + sibs.map(function (s) { return '<a href="team.html?id=' + s.id + '">' + s.name + '</a>'; }).join('') + '<a href="teams.html">All teams</a></div></div>' : '<div class="sib"><div class="chips"><a href="teams.html">All teams</a></div></div>')) + tryCta();
  };

  /* ---------- PLAYERS ---------- */
  P.players = function () {
    return hero('Players', 'A board for college coaches: every 15u, 16u and 17u Jacket with position, grad year and a recruiting page.', 'Recruiting') +
      sec('', '<div class="split split--top"><div>' + head('Spotlight', 'Athlete of the Week', 'From the spotlight on the club\'s home page.') + '<article class="spot">' + pic(ph('spot_rickheim'), 300, 345, 'Jack Rickheim, Georgia Jackets 17u Nationals', '', 0, '50% 10%') + '<div><h3>Jack Rickheim</h3><p>Georgia Jackets 17u Nationals</p></div></article></div>' +
        '<div>' + head('Board', 'High school age players', 'Rosters for 2026-27 are not posted yet, so the board shows one sample player. Each real player gets a page like it.') +
        '<div class="tblw"><table class="tbl"><thead><tr><th>Player</th><th>Team</th><th>Pos</th><th>Grad</th></tr></thead><tbody><tr><td><a href="player.html">Sample Player</a> ' + smp() + '</td><td>16u Nationals</td><td>SS / RHP</td><td>2028</td></tr><tr class="tbl__e"><td colspan="4">15u, 16u and 17u rosters post here</td></tr></tbody></table></div>' +
        '<div class="chips">' + TEAMS.filter(function (t) { return t.a.hs; }).map(function (t) { return '<a href="team.html?id=' + t.id + '">' + teamTitle(t) + '</a>'; }).join('') + '</div></div></div>') +
      sec('sec--paper', head('For college coaches', 'Jackets go on to play', 'Players from this program have committed to Vanderbilt, Stanford, Georgia Tech and Alabama, and four were taken in the 2017 MLB Draft.') + '<a class="btn btn--navy" href="alumni.html">See the alumni</a>') + tryCta();
  };

  P.player = function () {
    return hero('Sample Player', '16u Nationals · SS / RHP · Class of 2028', 'Recruiting page') +
      sec('', '<p class="notice">' + smp('Sample page') + ' This player is not real. It shows what each high school age Jacket gets once rosters are posted. Every number below is a placeholder.</p>' +
        '<div class="split split--top"><div class="pcard"><div class="pcard__top"><img src="img/gj.png" alt="" width="800" height="800"><div><b>00</b><h2>Sample Player</h2><p>Georgia Jackets 16u Nationals</p></div></div><dl class="dl"><dt>Positions</dt><dd>SS / RHP</dd><dt>Grad year</dt><dd>2028</dd><dt>Bats / Throws</dt><dd>R / R</dd><dt>Coach</dt><dd>Ryan Williams</dd></dl></div>' +
        '<div><h3 class="h3">Measurables ' + smp() + '</h3><div class="meas"><div><b>00.0</b><span>60 yard</span></div><div><b>00</b><span>Exit velo</span></div><div><b>00</b><span>Infield velo</span></div><div><b>00</b><span>Fastball</span></div></div>' +
        '<h3 class="h3">Coach contact</h3><p>College coaches reach the Jackets staff through the office at <a href="' + tel(C.office) + '">' + C.office + '</a>. Player contact details are never shown on the site.</p>' +
        '<h3 class="h3">Schedule</h3><p>The player\'s team schedule shows here so coaches know where to watch.</p><a class="btn btn--navy" href="players.html">Back to the board</a></div></div>') + tryCta();
  };

  /* ---------- ALUMNI ---------- */
  P.alumni = function () {
    var dr = D.alumni.filter(function (a) { return a.draft; }), co = D.alumni.filter(function (a) { return a.college && !a.draft; });
    return hero('Alumni', 'Jackets who went on to college baseball and the pros.', 'Commits and draft picks', pic(ph('om_20'), 700, 463, 'Georgia Jackets players at Ole Miss')) +
      sec('', head('2017 MLB Draft', 'Four Jackets drafted', 'As announced by the club on June 20, 2017.') + '<div class="al al--4">' + dr.map(alCard).join('') + '</div>') +
      sec('sec--paper', head('College commitments', 'Fifteen Jackets, one announcement', 'As announced by the club on January 23, 2016. Three of the fifteen are in the draft list above. Schools are listed as the club posted them at the time.') +
        '<div class="al">' + co.map(function (a) { return alCard({ name: a.name, photo: a.photo, college: a.college }); }).join('') + '</div>' +
        '<p class="fine">Photos are the club\'s own player photos. Players without one show initials. Tap to see the club\'s original graphics: <button class="lnk" data-full="img/flyers/commits.webp" data-cap="Club graphic, January 2016">commitments</button> · <button class="lnk" data-full="img/flyers/drafted.webp" data-cap="Club graphic, June 2017">draft</button></p>') +
      sec('', '<div class="split"><div>' + eyebrow('Back in the program') + '<h2>Cody Rech came home to coach</h2><p>"I spent my travel ball years growing up and playing in the Jackets organization, and am so blessed to give back to the program that gave me everything I ever dreamed of."</p><p>Cody caught at Western Carolina University and now coaches Jackets teams and the Catching Academy.</p><a class="btn btn--navy" href="coaches.html#rech">Meet the coaches</a></div>' + pic(ph('gt_2874'), 800, 530, 'Jackets players in the dugout at Georgia Tech') + '</div>') + tryCta();
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var up = D.calendar.filter(function (e) { return dt(e.d) >= TODAY; }), past = D.calendar.filter(function (e) { return dt(e.d) < TODAY; }).reverse();
    function row(e) { return '<a class="sr" href="' + e.href + '">' + tile(e.d) + '<div><h3>' + e.t + '</h3><p>' + e.w + '</p></div><span class="tag">' + e.k + '</span></a>'; }
    return hero('Schedule', 'Camps, training and club dates. Team game schedules post here when the season is set.', 'Calendar') +
      sec('', head('Coming up', 'Club calendar') + '<div class="sl">' + (up.length ? up.map(row).join('') : '<p>New dates post here.</p>') + '</div>' +
        (past.length ? '<h3 class="h3 mt">Earlier this season</h3><div class="sl sl--past">' + past.map(row).join('') + '</div>' : '')) +
      sec('sec--paper', head('Teams', 'Game schedules and results', 'Every team gets its own schedule with fields, times and final scores. The rows below are a sample of how it looks. Results shown are highlights: titles and top finishes.') +
        '<div class="sl">' + D.sampleGames.map(function (g) { return '<div class="sr">' + tile(g[0]) + '<div><h3>' + g[1] + ' ' + smp() + '</h3><p>' + g[2] + '</p></div><span class="tag">16u Nationals</span></div>'; }).join('') + '</div><p class="more"><a class="lnk" href="teams.html">Pick a team</a></p>') + tryCta();
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    return hero('Tryouts', 'Georgia Jackets tryouts run from mid June into early August, one age group at a time.', '8u through 17u', pic(ph('jf_142'), 803, 602, 'The infield at Jackets Field')) +
      sec('', head('Dates', '2026-27 tryout dates', 'These are the dates the club posted for this season. Next summer\'s dates go up in the spring: leave your number below and we will text you when they do.') +
        '<div class="sl">' + D.ages.map(function (a) { var L = loc(a.at); return '<div class="sr sr--try">' + tile(a.try) + '<div><h3>' + a.age + ' Jackets' + (a.cancelled ? ' <span class="tag tag--off">Tryout cancelled</span>' : '') + '</h3><p>' + a.time + ' · ' + L.name.split(' and ')[0] + ', ' + L.addr.split(',').slice(0, 2).join(',') + '</p><p class="sr__c">' + a.teams.map(function (t) { return '<a href="team.html?id=' + a.age + '-' + slug(t[0]) + '">' + t[0] + '</a>'; }).join('') + '</p></div></div>'; }).join('') + '</div>') +
      sec('sec--paper', '<div class="split split--top"><div>' + head('Fees', 'Tryout registration fees', 'For all 8u through 17u age groups, as posted for 2026-27.') +
        '<div class="price">' + D.tryFees.map(function (f) { return '<div><span>' + f[0] + '</span><b>$' + f[1] + '</b></div>'; }).join('') + '</div>' +
        '<ul class="ticks"><li>The Jackets Tryouts Player Profile and Waiver Form must be filled out and brought to the tryout.</li><li>Make one account in your child\'s name with the parent\'s email and phone numbers.</li><li>All proposed coaching assignments are subject to change.</li></ul></div>' +
        '<form class="form sample-form" id="tryForm"><h3>Tryout sign up</h3><div class="two">' + field('t_player', 'Player name', 'text', 1) + select('t_age', 'Age group', D.ages.map(function (a) { return a.age; })) + '</div><div class="two">' + field('t_parent', 'Parent name', 'text', 1) + field('t_phone', 'Mobile', 'tel', 1) + '</div>' + field('t_email', 'Email', 'email', 1) + '<div class="two">' + select('t_ret', 'Returning Jackets player?', ['No', 'Yes']) + field('t_pos', 'Positions', 'text', 0, 'SS, RHP') + '</div><div class="tot"><span>Tryout fee</span><b id="tryFee">$65</b></div><button class="btn btn--navy" type="submit">Register for tryouts</button>' + formNote() + '</form></div>') + tryCta();
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return hero('Register', 'Made a team? Season registration happens here: one form, one account per player.', 'Season registration') +
      sec('', '<div class="split split--top"><form class="form sample-form" id="regForm"><h3>2026-27 season registration ' + smp() + '</h3><div class="two">' + select('r_age', 'Age group', D.ages.map(function (a) { return a.age; })) + '<label class="fld"><span>Team</span><select name="r_team" id="regTeam"></select></label></div><div class="two">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + '</div><div class="two">' + field('r_dob', 'Date of birth', 'date', 1) + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="two">' + field('r_parent', 'Parent name', 'text', 1) + field('r_phone', 'Mobile', 'tel', 1) + '</div>' + field('r_email', 'Email', 'email', 1) + '<label class="chk"><input type="checkbox" required> <span>I have read the Auterson Baseball liability waiver and refund policy.</span></label><button class="btn btn--navy" type="submit">Submit registration</button>' + formNote() + '<p class="fine">Team fees are not posted on the club\'s site, so none are shown here. On the live site payment is taken after this step through the club\'s own processor. No card details are asked for on this sample.</p></form>' +
        '<div><div class="card"><h3>How it works</h3><ol class="steps"><li>Try out with your age group in the summer.</li><li>Coaches place players on a team.</li><li>Register here and the club has your forms, sizes and contacts in one list.</li></ol></div><div class="card"><h3>Looking for something else?</h3><div class="chips chips--col"><a href="tryouts.html">Tryout sign up</a><a href="camps.html">Camp and academy sign up</a><a href="lessons.html">Book a lesson</a><a href="facility.html#cages">Reserve a cage</a></div></div></div></div>') + tryCta();
  };

  /* ---------- CAMPS ---------- */
  P.camps = function () {
    return hero('Camps and academies', 'Holiday break camps, the Catching Academy and the Apex Velocity Course.', 'Auterson Baseball', pic('img/flyers/camp_newyears.webp', 794, 444, '2027 New Years Break 3 Day Camp flyer', '', 1)) +
      sec('', '<div class="split split--top"><div>' + head('Next camp', '2027 New Years Break 3 Day Camp') + '<dl class="dl dl--big"><dt>Dates</dt><dd>December 28, 29, 30, 2026 (Monday to Wednesday)</dd><dt>Time</dt><dd>9:00am to 1:00pm</dd><dt>Ages</dt><dd>7u/8u, 9u/10u, 11u/13u</dd><dt>Cost</dt><dd>$195</dd><dt>Where</dt><dd>Auterson Indoor Facility, 4945 Atlanta Highway, Alpharetta, 30004 (behind Ace Hardware)</dd></dl><a class="btn btn--gold" href="#signup">Sign up</a></div>' +
        '<div><div class="card"><h3>Good to know</h3><ul class="ticks">' + D.campBring.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' + pic(ph('cp_2010'), 520, 358, 'Campers and coaches at an Auterson Baseball spring break camp', '', 1) + '<p class="cap">Spring Break Camp, 2010</p></div></div>') +

      sec('sec--navy', head('Sign up', 'Sign up in under a minute', 'Pick your player\'s age, tap what you want and see the total before you check out.') +
        '<form class="form form--dark sample-form csu" id="campForm">' +
        '<div class="csu__step"><b>1</b><span>Player\'s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.campGroups.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>2</b><span>Tap the programs you want</span></div><div class="copts">' + D.campPlans.map(function (c) {
          return '<label class="copt" data-id="' + c.id + '"><input type="checkbox" name="c_pick" value="' + c.id + '"><span class="copt__tick" aria-hidden="true"></span><span class="copt__b"><b>' + c.name + '</b><span class="copt__w">' + c.when + '</span><span class="copt__t"></span><span class="copt__l">' + c.where + (c.led ? '<br>With ' + c.led : '') + '</span>' + (c.days ? '<select name="c_day" aria-label="Day of the week">' + c.days.map(function (d) { return '<option>' + d + '</option>'; }).join('') + '</select>' : '') + (c.note ? '<small>' + c.note + '</small>' : '') + '</span><span class="copt__p"><em>$' + c.price + '</em></span><span class="copt__no">' + (c.only ? c.only + ' only' : '') + '</span></label>';
        }).join('') + '</div>' +
        '<div class="csu__step"><b>3</b><span>Player and parent</span></div><div class="two">' + field('c_player', 'Player name', 'text', 1) + field('c_parent', 'Parent name', 'text', 1) + '</div><div class="two">' + field('c_phone', 'Mobile', 'tel', 1) + field('c_email', 'Email', 'email', 1) + '</div><label class="chk"><input type="checkbox" required> <span>I have read and agree to the Auterson Baseball liability waiver terms and conditions.</span></label>' +
        '<div class="csu__sum" aria-live="polite"><div id="csuList"><p class="fine">Tap a program above to add it.</p></div><div class="csu__tot"><span>Total</span><b id="csuTot">$0</b></div></div><p class="csu__err" id="csuErr" hidden>Pick at least one program.</p><button class="btn btn--gold" type="submit">Sign up</button>' + formNote() + '<p class="fine">Programs, dates, times and prices are from the club\'s camp page and flyers. On the live site parents pay right here and get a confirmation text, and the club sees every sign up in one list.</p></form>', 'signup') +

      sec('', '<div class="split split--top"><div>' + head('Catchers', 'Catching Academy', 'A seven week small group program: receiving, blocking, framing and pop time, plus catcher specific stretching and strength training.') +
        '<ul class="ticks"><li>Small group environment with the same instructor every week</li><li>Progressive curriculum and video analysis opportunities</li><li>Much more repetition than a weekend camp</li><li>8u to 12u and 13u to 17u sessions on Tuesdays, Thursdays or Sundays</li></ul><div class="price"><div><span>Seven week program</span><b>$500</b></div></div><p>Coached by Brian Jeffrey, Trevor Craport and Cody Rech.</p><button class="lnk" data-full="img/flyers/catching.webp" data-cap="Catching Academy flyer">See the club\'s flyer</button><div class="mt">' + pic(ph('fb/catchers-camp-home-field'), 982, 478, 'Catchers in gear with two instructors at home plate', '', 1) + '<p class="cap">Catchers camp at the home field, December 2020. From the club\'s Facebook page.</p></div></div>' +
        '<div>' + head('Arms', 'Apex Velocity Course', 'Velocity is a byproduct of efficiency. The course puts mechanics, mobility, arm care, conditioning and strength in one place at The Hive.') +
        '<ul class="ticks">' + D.apex.parts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><div class="price"><div><span>Per player</span><b>$285</b></div></div><p>9U to 12U: Monday to Thursday 6:00pm to 7:00pm, Saturday 10:00am to 11:00am.<br>13U and up: Monday to Thursday 8:00pm to 9:00pm, Saturday 11:00am to 12:00pm.</p><p>Instructors: Danny Borrell, Tim Norton and Isiah Gilliam.</p><button class="lnk" data-full="img/flyers/apex_velocity.webp" data-cap="Apex Velocity flyer">See the club\'s flyer</button></div></div>') +

      sec('sec--paper', head('This season', 'Earlier camps') + '<div class="tblw"><table class="tbl"><thead><tr><th>Camp</th><th>Dates</th><th>Where</th><th>Cost</th></tr></thead><tbody>' + D.campPast.map(function (c) { return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + c[2] + '</td><td>' + c[3] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="split mt"><div><h3 class="h3">Camps and clinics at your park</h3><p>Auterson Baseball will come to your facility or park and run group or team clinics and coaching clinics, customized by the staff. The Community Baseball Parks Program partners with local youth programs on player clinics, coaching clinics and team practices.</p><a class="btn btn--navy" href="contact.html">Ask about a clinic</a></div>' + pic(ph('cp_2014a'), 478, 640, 'Players and coaches on the field at a February 2014 camp', 'pic--tall', 1) + '</div>') + tryCta();
  };

  /* ---------- LESSONS ---------- */
  P.lessons = function () {
    var LP = D.lessonPrices;
    function prow(label, v) { return '<tr><td>' + label + '</td><td>$' + v + '</td></tr>'; }
    function ptable(k, title, rows) { return '<div class="pt"><h3>' + title + '</h3><table class="tbl tbl--p"><tbody>' + rows.map(function (r) { return prow(r[0], LP[k][r[1]][r[2]]); }).join('') + '</tbody></table></div>'; }
    return hero('Lessons', 'One on one instruction in hitting, pitching, catching and fielding. The best way is the simplest way.', 'Auterson Baseball instruction', pic(ph('gb_772'), 912, 684, 'Inside the Green Barn training building')) +
      sec('', '<div class="split split--top"><div>' + head('Philosophy', 'How we teach') + D.philosophy.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div class="card card--gold"><h3>Grasslands instructors at The Hive</h3><p>Chris Bootcheck, Danny Borrell, Trevor Craport, Kellin Deglin, Isiah Gilliam and Tim Norton.</p><h3>Senior instructors</h3><p>Jeff Auterson, Brian Edmondson, Richard King, Brent Burgess, Cody Rech and Matt Smith.</p><a class="lnk" href="coaches.html">Meet the staff</a></div></div>') +

      sec('sec--navy', head('Book', 'Book a lesson', 'Pick the instructor level, the length and a single lesson or a package. The price updates as you tap.') +
        '<form class="form form--dark sample-form csu" id="lessonForm">' +
        '<div class="csu__step"><b>1</b><span>Instructor level</span></div><div class="seg seg--4" role="radiogroup" aria-label="Instructor level">' + ['standard', 'senior', 'grass', 'pitch'].map(function (k, i) { return '<label><input type="radio" name="l_tier" value="' + k + '"' + (i === 0 ? ' checked' : '') + '><span>' + ['Instructor', 'Senior instructor', 'Grasslands', 'Pitch Design'][i] + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>2</b><span>Length</span></div><div class="seg" role="radiogroup" aria-label="Length" id="lLen"><label><input type="radio" name="l_len" value="30" checked><span>30 minutes</span></label><label><input type="radio" name="l_len" value="60"><span>60 minutes</span></label></div>' +
        '<div class="csu__step"><b>3</b><span>Single or package</span></div><div class="seg" role="radiogroup" aria-label="Package" id="lQty"></div>' +
        '<div class="csu__step"><b>4</b><span>Who and when</span></div><div class="two"><label class="fld"><span>Instructor</span><select name="l_who" id="lWho"></select></label>' + select('l_focus', 'Focus', ['Hitting', 'Pitching', 'Catching', 'Fielding']) + '</div><div class="two">' + field('l_date', 'Preferred day', 'date', 1) + select('l_time', 'Preferred time', ['3:00pm', '4:00pm', '5:00pm', '6:00pm', '7:00pm', '8:00pm']) + '</div><div class="two">' + field('l_player', 'Player name', 'text', 1) + field('l_phone', 'Parent mobile', 'tel', 1) + '</div>' +
        '<div class="csu__sum" aria-live="polite"><div id="lSum"></div><div class="csu__tot"><span>Total</span><b id="lTot">$47</b></div></div><button class="btn btn--gold" type="submit">Request this lesson</button>' + formNote() + '<p class="fine">Prices are the club\'s posted rates, effective September 3, 2025. Lesson categories are not interchangeable. Cancel at least 6 hours before a lesson or it is charged.</p></form>', 'book') +

      sec('', head('Rates', 'Lesson rates', 'Effective September 3, 2025.') + '<div class="ptg">' +
        ptable('standard', 'Individual lessons', [['30 minutes', '30', 1], ['60 minutes', '60', 1], ['30 minutes, package of 5', '30', 5], ['30 minutes, package of 10', '30', 10], ['1 hour, package of 5', '60', 5], ['1 hour, package of 10', '60', 10]]) +
        ptable('senior', 'Senior instructor', [['30 minutes', '30', 1], ['60 minutes', '60', 1], ['30 minutes, package of 5', '30', 5], ['30 minutes, package of 10', '30', 10], ['1 hour, package of 5', '60', 5], ['1 hour, package of 10', '60', 10]]) +
        ptable('grass', 'Grasslands instructor', [['30 minutes', '30', 1], ['60 minutes', '60', 1], ['30 minutes, package of 4', '30', 4], ['1 hour, package of 4', '60', 4]]) +
        ptable('pitch', 'Pitch Design Course', [['1 hour class', '60', 1], ['Package of 4 classes', '60', 4], ['Package of 8 classes', '60', 8]]) + '</div>') +

      sec('sec--paper', '<div class="split split--top"><div>' + head('Pitchers', 'Pitch Design Course', 'One hour class sessions with Danny Borrell, former Yankees Pitching Coordinator and Georgia Tech Pitching Coach.') + '<ol class="steps">' + D.pitchDesign.classes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div><div class="card"><h3>What you receive</h3><ul class="ticks">' + D.pitchDesign.get.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p><b>Apex Pitching Lessons:</b> one hour Apex program lessons with Chris Bootcheck, Danny Borrell or Tim Norton, $103 per hour.</p><a class="btn btn--navy" href="#book">Book a class</a></div></div>') + tryCta();
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    function teamsOf(n) { return TEAMS.filter(function (t) { return t.coaches.indexOf(n) > -1; }); }
    return hero('Coaches', 'Twenty four instructors, led by Jeff Auterson. Former Major Leaguers, pro players and college players who teach the game the way they learned it.', 'Staff', pic(ph('gt_2843'), 800, 448, 'Jackets players take a knee during a college visit day')) +
      sec('', '<div class="cgl">' + D.coaches.map(function (c) {
        var ts = teamsOf(c.name);
        return '<article class="cb" id="' + c.id + '">' + avatar(c, 'av--lg') + '<div class="cb__b"><h2>' + c.name + '</h2><p class="cb__t">' + c.title + '</p>' +
          (c.tags ? '<div class="tags">' + c.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') +
          (c.facts ? '<ul class="ticks">' + c.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' : '') +
          c.bio.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
          (ts.length ? '<div class="chips">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + teamTitle(t) + '</a>'; }).join('') + '</div>' : '') +
          (c.id === 'auterson' ? '<p class="cb__c">Office <a href="' + tel(C.office) + '">' + C.office + '</a> · Cell <a href="' + tel(C.jeff) + '">' + C.jeff + '</a></p>' : '') + '</div></article>';
      }).join('') + '</div>') +
      sec('sec--paper', '<div class="split"><div>' + eyebrow('Jeff Auterson') + '<h2>Six years of pro ball, then a life of teaching it</h2><p>"Remember, this is a game of failure. When a child goes onto a baseball field it is the confident kid who looks to hit or catch that is successful."</p><a class="btn btn--navy" href="lessons.html">Book a lesson</a></div>' + pic(ph('jeff_dodger_batting'), 849, 1271, 'Jeff Auterson batting during his pro career', 'pic--tall', 1, '50% 30%') + '</div>') + tryCta();
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return hero('About', 'The Georgia Jackets are the travel teams of Auterson Baseball, based at Jackets Field in Milton, Georgia.', 'The program', pic(ph('gt_2893'), 800, 456, 'Georgia Jackets players at Georgia Tech')) +
      sec('', '<div class="split split--top"><div>' + head('Mission', 'Mission statement') + '<ul class="big">' + D.mission.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><div class="mt" style="max-width:490px">' + pic(ph('fb/program-gathering-on-field'), 490, 494, 'A large group of players in white uniforms gathered on the infield', '', 1) + '<p class="cap">Players gathered on the infield. From the club\'s Facebook page, September 2022.</p></div></div><div class="card"><h3>Auterson Baseball will constantly strive to</h3><ul class="ticks">' + D.promises.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--paper', head('What we do', 'One program, all year') + '<div class="offer offer--txt">' +
        '<a href="teams.html"><div><h3>Travel teams</h3><p>34 Georgia Jackets teams on the 2026-27 tryout list, 8u through 17u, plus Lady Jackets softball.</p></div></a>' +
        '<a href="lessons.html"><div><h3>Instruction</h3><p>Private lessons, Pitch Design, Apex hitting and pitching, booked online.</p></div></a>' +
        '<a href="camps.html"><div><h3>Camps and academies</h3><p>Holiday break camps, the Catching Academy and the Apex Velocity Course.</p></div></a>' +
        '<a href="facility.html"><div><h3>Facilities</h3><p>Jackets Field and The Barn in Milton, The Hive and an indoor facility in Alpharetta.</p></div></a></div>') +
      sec('', '<div class="split"><div>' + eyebrow('Beyond baseball') + '<h2>College visit days</h2><p>In the fall of 2016 the Jackets visited Georgia Tech, Georgia Southern, the University of Georgia and Ole Miss, and worked out for the college coaching staffs.</p><p>The club\'s Community Baseball Parks Program also partners with local youth leagues on player clinics, coaching clinics and team practices.</p><a class="btn btn--navy" href="photos.html">See the photos</a></div>' + pic(ph('om_08'), 700, 463, 'The Ole Miss scoreboard reading Georgia Jackets', '', 1) + '</div>') +
      sec('sec--paper', head('Partners', 'Friends of the program', 'Named on the club\'s site.') + '<div class="chips chips--static"><span>Your Pitch Foundation</span><span>Fellowship of Christian Athletes</span><span>Sandy Springs Youth Sports</span><span>Roswell Youth Baseball</span></div>') + tryCta();
  };

  /* ---------- FACILITY ---------- */
  P.facility = function () {
    function hours(L) { return L.hours ? '<table class="tbl tbl--p"><tbody>' + L.hours.map(function (h) { return '<tr><td>' + h[0] + '</td><td>' + h[1] + '</td></tr>'; }).join('') + '</tbody></table>' : ''; }
    function lcard(L) { return '<div class="card"><h3>' + L.name + '</h3><p class="addr">' + L.addr + (L.note ? '<br>' + L.note : '') + '</p><p>' + L.blurb + '</p>' + hours(L) + '<a class="lnk" href="' + L.map + '" rel="noopener">Directions</a></div>'; }
    var G = D.gallery;
    return hero('Fields and cages', 'A regulation field and two indoor buildings in Milton, plus The Hive and an indoor facility in Alpharetta.', 'Facilities', pic(ph('v_flyover'), 1385, 779, 'Jackets Field seen from above', '', 0, '50% 50%')) +
      sec('', '<div class="split split--top"><div>' + head('Milton', 'Jackets Field and The Barn', 'The Jackets Baseball Instruction Facility has two indoor training buildings, the Green Barn and the Red Barn, and a 300 foot regulation baseball field.') + '<p class="addr">505 Batesville Road, Milton, GA 30004 · <a href="' + tel(C.office) + '">' + C.office + '</a></p>' + hours(loc('field')) + '<a class="btn btn--navy" href="' + loc('field').map + '" rel="noopener">Directions</a></div><div class="mason mason--2">' + [G['Jackets Field'][1], G['Jackets Field'][0], G['The Barn'][1], G['The Barn'][3]].map(function (g) { return pic(ph(g[0]), g[1], g[2], g[3], '', 1); }).join('') + '</div></div>') +
      sec('sec--paper', head('Alpharetta', 'More places to train') + '<div class="lg">' + [loc('hive'), loc('indoor'), loc('legion')].map(lcard).join('') + '</div>') +
      sec('sec--navy', '<div class="split split--top"><div>' + head('The Hive', 'Batting cage rentals', 'Cages are rented at the Grasslands facility, The Hive.') + '<div class="price price--dark"><div><span>30 minutes</span><b>$30</b></div><div><span>60 minutes</span><b>$60</b></div><div><span>Grasslands Facility Membership, per month</span><b>$75</b></div></div><ul class="ticks ticks--light"><li>Membership gives unlimited access to the Grasslands facility and unlimited batting cage use, subject to availability.</li><li>Memberships apply to the player and immediate family and renew each month until cancelled.</li><li>Helmets must be worn at all times when hitting in the cages.</li><li>Players under 13 need a parent with them to use the machines.</li></ul></div>' +
        '<form class="form form--dark sample-form" id="cageForm"><h3>Reserve a cage</h3><div class="seg" role="radiogroup" aria-label="Length"><label><input type="radio" name="g_len" value="30" checked><span>30 minutes</span></label><label><input type="radio" name="g_len" value="60"><span>60 minutes</span></label><label><input type="radio" name="g_len" value="75"><span>Membership</span></label></div><div class="two">' + field('g_date', 'Day', 'date', 1) + select('g_time', 'Time', ['2:00pm', '3:00pm', '4:00pm', '5:00pm', '6:00pm', '7:00pm', '8:00pm']) + '</div><div class="two">' + field('g_name', 'Name', 'text', 1) + field('g_phone', 'Mobile', 'tel', 1) + '</div><div class="tot tot--dark"><span id="cageLbl">Cage, 30 minutes</span><b id="cageTot">$30</b></div><button class="btn btn--gold" type="submit">Reserve</button>' + formNote() + '</form></div>', 'cages') +
      sec('', head('Photos', 'Inside The Barn') + '<div class="mason">' + G['The Barn'].map(function (g) { return pic(ph(g[0]), g[1], g[2], g[3], '', 1); }).join('') + '</div>') + tryCta();
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    var G = D.gallery;
    return hero('Photos', 'College visit days, Jackets Field and The Barn. Tap any photo to open it.', 'Gallery') +
      Object.keys(G).map(function (k, i) { return sec(i % 2 ? 'sec--paper' : '', '<h2 class="gh">' + k + '</h2><div class="mason">' + G[k].map(function (g) { return pic(ph(g[0]), g[1], g[2], g[3], '', 1); }).join('') + '</div>'); }).join('') + tryCta();
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return hero('News', 'Announcements from the club, newest first.', 'Club news') + sec('', '<div class="nl nl--all">' + D.news.map(newsRow).join('') + '</div>') + tryCta();
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    var L = loc('field');
    return hero('Contact', 'Call the office, stop by Jackets Field or send a note.', 'Reach us') +
      sec('', '<div class="split split--top"><div><div class="card"><h3>Auterson Baseball office</h3><p class="bigtel"><a href="' + tel(C.office) + '">' + C.office + '</a></p><h3>Jeff Auterson</h3><p>Director of Baseball Instruction<br><a href="' + tel(C.jeff) + '">' + C.jeff + '</a></p><h3>Jackets Field and The Barn</h3><p class="addr">' + L.addr + '</p><table class="tbl tbl--p"><tbody>' + L.hours.map(function (h) { return '<tr><td>' + h[0] + '</td><td>' + h[1] + '</td></tr>'; }).join('') + '</tbody></table><div class="chips"><a href="' + L.map + '" rel="noopener">Directions</a><a href="' + C.fb + '" rel="noopener">Facebook</a><a href="' + C.x + '" rel="noopener">X</a><a href="' + C.yt + '" rel="noopener">YouTube</a></div></div></div>' +
        '<form class="form sample-form"><h3>Send a note</h3><div class="two">' + field('m_name', 'Your name', 'text', 1) + field('m_phone', 'Mobile', 'tel', 1) + '</div>' + field('m_email', 'Email', 'email', 1) + select('m_about', 'About', ['Tryouts', 'Camps and academies', 'Lessons', 'Cage rentals and memberships', 'Coaching clinics at our park', 'Lady Jackets softball', 'Something else']) + '<label class="fld"><span>Message</span><textarea name="m_msg" rows="4" required></textarea></label><button class="btn btn--navy" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--paper', head('Locations', 'Where we train') + '<div class="lg">' + D.locations.map(function (l) { return '<div class="card"><h3>' + l.name + '</h3><p class="addr">' + l.addr + (l.note ? '<br>' + l.note : '') + '</p><a class="lnk" href="' + l.map + '" rel="noopener">Directions</a></div>'; }).join('') + '</div>');
  };

  /* ---------- RENDER + BEHAVIOUR ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><img alt=""><p></p></div>';

  var btn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  btn.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; btn.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); });

  var lb = document.getElementById('lb');
  function openLb(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); } else if (!lb.hidden && e.target.closest('#lb')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); if (e.key === 'Enter' && e.target.matches && e.target.matches('.pic[data-full]')) openLb(e.target); });

  /* every form is a sample */
  document.querySelectorAll('form.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.id === 'campForm' && !f.querySelector('input[name=c_pick]:checked:not(:disabled)')) { document.getElementById('csuErr').hidden = false; return; }
      var tot = f.querySelector('.csu__tot b, .tot b'); var dark = f.classList.contains('form--dark');
      f.innerHTML = '<div class="done' + (dark ? ' done--dark' : '') + '"><img src="img/gj.png" alt="" width="80" height="80"><h3>That is how it works.</h3><p>This is a sample site, so nothing was sent and nothing was saved.' + (tot ? ' The total would have been <b>' + tot.textContent + '</b>.' : '') + ' On the live site the family gets a confirmation and the club sees the sign up right away.</p></div>';
      f.scrollIntoView({ block: 'center' });
    });
  });

  /* tryout fee */
  var tf = document.getElementById('tryForm');
  if (tf) tf.addEventListener('change', function () { document.getElementById('tryFee').textContent = tf.t_ret.value === 'Yes' ? '$50' : '$65'; });

  /* register: teams follow age */
  var rf = document.getElementById('regForm');
  if (rf) { var fillT = function () { var a = D.ages.filter(function (x) { return x.age === rf.r_age.value; })[0]; document.getElementById('regTeam').innerHTML = a.teams.map(function (t) { return '<option>' + t[0] + '</option>'; }).join(''); }; rf.r_age.addEventListener('change', fillT); fillT(); }

  /* camp sign up */
  var cf = document.getElementById('campForm');
  if (cf) {
    var drawCamp = function () {
      var g = +cf.querySelector('input[name=c_age]:checked').value, total = 0, lines = [];
      D.campPlans.forEach(function (c) {
        var el = cf.querySelector('.copt[data-id=' + c.id + ']'), box = el.querySelector('input[type=checkbox]'), ok = c.groups.indexOf(g) > -1;
        el.classList.toggle('is-off', !ok); box.disabled = !ok; if (!ok) box.checked = false;
        el.classList.toggle('is-on', box.checked);
        el.querySelector('.copt__t').textContent = Array.isArray(c.time) ? (c.time[g] || '') : c.time;
        if (box.checked) { total += c.price; var day = el.querySelector('select'); lines.push('<div><span>' + c.name + (day ? ', ' + day.value : '') + '</span><b>$' + c.price + '</b></div>'); }
      });
      document.getElementById('csuList').innerHTML = lines.length ? lines.join('') : '<p class="fine">Tap a program above to add it.</p>';
      document.getElementById('csuTot').textContent = money(total); if (lines.length) document.getElementById('csuErr').hidden = true;
    };
    cf.addEventListener('change', drawCamp); drawCamp();
  }

  /* lesson booking */
  var lf = document.getElementById('lessonForm');
  if (lf) {
    var lastTier = '';
    var drawLesson = function () {
      var k = lf.querySelector('input[name=l_tier]:checked').value, T = D.lessonPrices[k];
      var len30 = lf.querySelector('input[name=l_len][value="30"]');
      len30.disabled = !T['30']; len30.parentNode.classList.toggle('is-off', !T['30']); if (!T['30']) lf.querySelector('input[name=l_len][value="60"]').checked = true;
      var len = lf.querySelector('input[name=l_len]:checked').value, qtys = Object.keys(T[len]);
      var cur = (lf.querySelector('input[name=l_qty]:checked') || {}).value; if (qtys.indexOf(cur) < 0) cur = '1';
      document.getElementById('lQty').innerHTML = qtys.map(function (q) { return '<label><input type="radio" name="l_qty" value="' + q + '"' + (q === cur ? ' checked' : '') + '><span>' + (q === '1' ? 'Single' : 'Package of ' + q) + '</span></label>'; }).join('');
      if (k !== lastTier) { document.getElementById('lWho').innerHTML = D.lessonStaff[k].map(function (n) { return '<option>' + n + '</option>'; }).join(''); lastTier = k; }
      var price = T[len][cur], n = +cur;
      document.getElementById('lSum').innerHTML = '<div><span>' + T.label + ', ' + (len === '30' ? '30 minutes' : '1 hour') + (n > 1 ? ', package of ' + n : '') + '</span><b>$' + price + '</b></div>' + (n > 1 ? '<p class="fine">' + money(Math.round(price / n * 100) / 100) + ' per lesson</p>' : '');
      document.getElementById('lTot').textContent = money(price);
    };
    lf.addEventListener('change', drawLesson); drawLesson();
  }

  /* cage form */
  var gf = document.getElementById('cageForm');
  if (gf) gf.addEventListener('change', function () { var v = gf.querySelector('input[name=g_len]:checked').value; document.getElementById('cageTot').textContent = v === '75' ? '$75 / month' : '$' + v; document.getElementById('cageLbl').textContent = v === '75' ? 'Grasslands Facility Membership' : 'Cage, ' + v + ' minutes'; });

  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();
