/* CT Northstars sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.CNS, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.7 8.2h8.6l-7 5.1 2.7 8.2-7-5.1-7 5.1 2.700-8.200-7-5.100h8.600z"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function shortDate(s) { var d = dt(s); return DAY[d.getDay()].slice(0, 3) + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0] || [id, 900, 600, '', '']; }
  function pic(id, ratio, pos, cls, zoom) {
    var g = gp(id);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (g[1] + '/' + g[2])) + '"' + (zoom === false ? '' : ' data-full="img/photos/' + id + '.webp" data-cap="' + esc(g[4]) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(g[3]) + '"') + '><img src="img/photos/' + id + '.webp" alt="' + esc(g[3]) + '" loading="lazy" width="' + g[1] + '" height="' + g[2] + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function map(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); }
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function eyebrow(t) { return '<p class="eyebrow">' + STAR + '<span>' + t + '</span></p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, link) { return '<div class="sec__head' + (link ? ' sec__head--row' : '') + '"><div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function ph(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">&larr; ' + crumb[1] + '</a></p>' : eyebrow('CT Northstars Basketball')) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section><div class="slash slash--thin" aria-hidden="true"></div>';
  }
  function slash() { return '<div class="slash" aria-hidden="true"></div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function stepH(n, t) { return '<div class="step__h"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere, and there are no card fields.</p>'; }
  function flyer(id, label) { return '<button type="button" class="flyer" data-full="img/flyers/' + id + '.webp" data-cap="The club\'s own flyer">' + (label || 'See the club\'s flyer') + '</button>'; }
  function cta(h, p) { return '<section class="cta"><div class="wrap"><div><h2>' + h + '</h2><p>' + p + '</p></div><div class="btns"><a class="btn btn--ink" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="camps.html">Clinics and camps</a></div></div></section>'; }
  var GRADES = ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Clinics'], ['tournaments.html', 'Tournaments'], ['leagues.html', 'Leagues'], ['schedule.html', 'Schedule']];
  var MORE = [['coaches.html', 'Coaches and About'], ['facility.html', 'SportsPlex'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="CT Northstars home"><img src="img/mark.png" alt="CT Northstars logo" width="649" height="617"><b>CT North<i>stars</i></b></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red btn--sm hd__cta" href="tryouts.html#signup">Tryout sign up</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span>Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html#signup">Tryout sign up <span aria-hidden="true">&rarr;</span></a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">SportsPlex office: <a href="' + tel(C.plex.phone) + '">' + C.plex.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<img class="ft__logo" src="img/logo-light.png" alt="CT Northstars" width="649" height="719" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__reach"><a href="' + tel(C.plex.phone) + '">' + C.plex.phone + '</a><br>310 Albany Turnpike, Canton, CT</p>' +
      '</div><p class="ft__note">Sample site built for CT Northstars by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* ---------- Result tiles (the club's own Facebook graphics) ---------- */
  var FB = 'From the club\'s Facebook page';
  function rtile(r, now) {
    return '<div class="pic rtile" style="aspect-ratio:' + r.w + '/' + r.h + '" data-full="img/fb/' + r.img + '.webp" data-cap="' + FB + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(r.alt) + '"><img src="img/fb/' + r.img + '.webp" alt="' + esc(r.alt + '. ' + r.rec + ', champions') + '" ' + (now ? 'fetchpriority="high"' : 'loading="lazy"') + ' width="' + r.w + '" height="' + r.h + '"></div>';
  }
  function rrows(list) {
    return '<ul class="res">' + list.map(function (r) { return '<li><div><b>' + r.cls + ' ' + r.side + '</b><span>' + r.event + ' &middot; Coach Katie</span></div><p><b>' + r.rec + '</b><span>Champions</span></p></li>'; }).join('') + '</ul><p class="cap">' + FB + '.</p>';
  }
  function rfor(id) { return D.results.filter(function (r) { return r.group === id; }); }

  /* ---------- Shared blocks ---------- */
  function teamCard(t) {
    return '<a class="tcard" href="team.html?id=' + t.id + '">' + pic(t.photo, '4/3', t.id === 'girls-hs' ? '50% 0' : '50% 50%', '', false) + '<div class="tcard__b"><span class="tcard__s">' + t.side + '</span><span class="tcard__g">' + t.grade + '</span><span class="tcard__c">' + t.circuit + '</span><span class="tcard__go">Team page</span></div></a>';
  }
  function dateList(n) {
    return '<div class="dates">' + D.dates.slice(0, n || 99).map(function (e) { return '<a href="' + e.href + '">' + tile(e.d) + '<div><b class="t">' + e.t + '</b><span class="s">' + (e.e ? 'Through ' + shortDate(e.e) + '. ' : '') + e.s + '</span></div></a>'; }).join('') + '</div>';
  }
  function dirCard(c, who, short) {
    return '<article class="dir__card" id="' + c.id + '"><div class="dir__top"><div class="pic"><img src="img/staff/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" width="400" height="500"></div><div><h3>' + esc(c.name) + '</h3><p class="pcard__r">' + c.role + '</p><ul class="tags">' + c.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<div class="dir__b"><p>' + esc(c.bio[0]) + '</p>' + (short ? '' : '<p>' + esc(c.bio[1]) + '</p>') + '<div class="dir__reach"><a class="btn btn--ink btn--sm" href="' + tel(who.phone) + '">Call ' + who.phone + '</a><a class="btn btn--line btn--sm" href="mailto:' + who.email + '">Email ' + c.name.split(' ')[0] + '</a></div></div></article>';
  }
  function coachCard(c) {
    return '<article class="pcard" id="' + c.id + '">' + (c.img ? '<div class="pic"><img src="img/staff/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" width="400" height="500"></div>' : '<div class="ini" aria-hidden="true">' + ini(c.name) + '</div>') +
      '<div><h3>' + esc(c.name) + '</h3><p class="pcard__r">' + esc(c.role) + '</p><p class="b">' + esc(c.bio) + '</p></div></article>';
  }
  function alumCard(a) {
    return '<article class="pcard"><div class="pic"><img src="img/alumni/' + a.img + '.webp" alt="' + esc(a.name) + '" loading="lazy" width="400" height="500"></div><div><h3>' + esc(a.name) + '</h3><p class="pcard__r">' + esc(a.where) + '</p><p class="b">' + esc(a.note) + '</p></div></article>';
  }
  function evRow(t, next) {
    return '<div class="ev' + (next ? ' ev--next' : '') + '"><div class="ev__logo"><img src="img/events/' + t.id + '.webp" alt="' + esc(t.name) + ' logo" loading="lazy"></div><div>' + (next ? '<span class="pill">This weekend</span>' : '') + '<h4>' + esc(t.name) + '</h4><p class="ev__d">' + t.date + (t.one ? ' &middot; 1 day shootout' : '') + '</p><p class="ev__m">Grades ' + t.grades + ' &middot; ' + t.games + ' game guarantee &middot; ' + money(t.cost) + ' a team' + (t.sampleCost ? ' ' + smp('Sample price') : '') + '</p></div></div>';
  }
  function lwall(n) {
    return '<div class="lwall">' + D.tournaments.slice(0, n || 99).map(function (t) { return '<a href="tournaments.html" aria-label="' + esc(t.name) + '"><img src="img/events/' + t.id + '.webp" alt="' + esc(t.name) + ' logo" loading="lazy"></a>'; }).join('') + '</div>';
  }
  function sampleDone(title, lines, total) {
    return '<div class="done" role="status"><p class="eyebrow">' + STAR + '<span>Sample site</span></p><h3>' + title + '</h3><p style="margin-top:10px">This is a sample site, so nothing was sent and nothing was saved. On the live site the family gets a confirmation email and the club gets the sign up in its inbox and in a list it can sort and print.</p>' +
      (lines && lines.length ? '<ul>' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') + (total != null ? '<p><b style="color:#fff">Total shown: ' + money(total) + '.</b> No payment was taken.</p>' : '') + '</div>';
  }

  /* ---------- Pages ---------- */
  var P = {};

  P.home = function () {
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div><p class="hero__kick">AAU basketball &middot; Canton and Hartford, Connecticut</p>' +
      '<h1>Connecticut\'s <em>longest running</em> AAU program.</h1></div>' +
      '<div class="hero__pic"><div class="rcluster">' + D.results.slice(0, 5).filter(function (r) { return r.img !== '2029-junior-hoophall'; }).map(function (r) { return rtile(r, 1); }).join('') + '</div><p class="hero__tag"><b>30th year.</b> Boys and girls, 3rd to 12th grade.</p></div>' +
      '<div><p class="hero__sub">Thirty years of boys and girls basketball. Elite teams on the UA Rise, ZGXL and Hoop Group circuits, younger teams learning the game the right way, and a home court of our own at the Northstars SportsPlex in Canton.</p>' +
      '<div class="btns"><a class="btn btn--red" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="camps.html">Clinics and camps</a></div>' +
      '<a class="hero__next" href="tournaments.html">' + tile('2026-12-26') + '<div><b>Holiday Shootout</b><span>December 26 to 27 at the SportsPlex. Boys and girls, 3rd to 8th grade.</span></div></a></div>' +
      '</div></section>' +
      '<div class="circ"><div class="circ__in"><small>2026-27 circuits</small><span>' + STAR + 'UA Rise</span><span>' + STAR + 'ZGXL</span><span>' + STAR + 'Hoop Group</span></div></div>' + slash() +

      sec('sec--mist', head('Recent results', 'Seven brackets, seven titles', 'Northstars teams by class year, from 2028 down to 2035.', ['schedule.html#recent', 'Schedule and results']) +
        '<div class="rgrid">' + D.results.map(function (r) { return rtile(r); }).join('') + '<a class="rmore" href="tryouts.html#signup"><b>Be on the next one</b><span>Tryout sign up</span></a></div>' + rrows(D.results), 'recent') +

      sec('', head('Teams', 'Find your group', 'Northstars teams run from 3rd grade through 12th grade for girls and boys, in four seasons a year. Tap a group for its page.', ['teams.html', 'All teams']) +
        '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>') +

      sec('sec--ink', '<div class="split"><div>' + eyebrow('What is next') + '<h2>On the calendar</h2><p class="lead" style="margin-top:14px">Every date here is posted by the club. Tap one to sign up from your phone.</p><div class="btns"><a class="btn btn--red" href="camps.html#signup">Clinic sign up</a><a class="btn btn--line" href="schedule.html">Full calendar</a></div></div>' + dateList(5) + '</div>') +

      sec('sec--mist', head('The program', 'Thirty years in', 'A non-profit program in Greater Hartford built on fundamentals, character and family.') +
        '<div class="facts">' +
        '<div class="fact"><b>30</b><span>years of Northstars basketball</span><small>Established 1997</small></div>' +
        '<div class="fact"><b>6</b><span>state gold medals, 2014 to 2019</span><small>From the club\'s posted standings</small></div>' +
        '<div class="fact"><b>3rd</b><span>at AAU Nationals</span><small>17 and Under Boys, 2014</small></div>' +
        '<div class="fact"><b>14</b><span>tournaments hosted in 2026</span><small>At the SportsPlex and nearby gyms</small></div>' +
        '</div><p style="margin-top:22px"><a class="more" href="coaches.html">About the program and its directors</a></p>') +

      sec('', '<div class="split"><div>' + pic('clinic-sportsplex', '1179/566') + '<p class="cap">Clinic at the Northstars SportsPlex.</p></div><div>' + eyebrow('Clinics, camps and training') + '<h2>Get better on Friday night</h2><p class="lead" style="margin-top:14px">Mini Basketball for Pre-K to 5th grade, skill clinics for 5th to 11th, school holiday clinics, open gym runs and a shooting machine you can rent by the half hour.</p>' +
        '<ul class="ticks"><li>New Year clinic, Saturday, January 2</li><li>MLK Day clinic, Monday, January 18</li><li>Presidents\' Day clinic, Monday, February 15</li><li>Friday open gym, $10 at the door</li></ul>' +
        '<div class="btns"><a class="btn btn--red" href="camps.html#signup">Pick your sessions</a><a class="btn btn--line" href="facility.html">The SportsPlex</a></div></div></div>') +

      sec('sec--mist', head('Tournaments', 'Fourteen weekends, one home court', 'Spring Showdown to the Holiday Shootout. Separate boys and girls divisions, A and B brackets, championship awards.', ['tournaments.html', 'Enter a team']) + lwall()) +

      sec('', head('Who runs it', 'The DaCostas', 'Katie and Ray DaCosta direct the program and still coach in it.', ['coaches.html', 'Coaches and about']) + '<div class="dir">' + dirCard(D.directors[0], C.katie, 1) + dirCard(D.directors[1], C.ray, 1) + '</div>') +

      sec('sec--ink', head('Photos', 'From the archive', 'Club photos from the 2017 and 2018 seasons.', ['photos.html', 'All photos']) +
        '<div class="strip">' + ['girls-black-2017', 'boys-vertical-2018', 'girls-fusion-2018', 'boys-trophy-2017'].map(function (i) { return pic(i, '4/3', i === 'girls-fusion-2018' ? '50% 0' : '50% 50%'); }).join('') + '</div>') +

      cta('Come be part of the family', 'Tryouts are $20 and you only need to attend one.');
  };

  P.teams = function () {
    return ph('Teams', 'Girls and boys, 3rd grade through 12th grade, in four seasons a year.') +
      sec('', '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div><p class="cap" style="margin-top:14px">These are the four groups the club holds tryouts for. Each team gets its own page with roster, coach and schedule.</p>') +
      sec('sec--mist', head('Teams by class', 'Recent champions', 'Class years, records and results from the club\'s own graphics.') + '<div class="rgrid rgrid--7">' + D.results.map(function (r) { return rtile(r); }).join('') + '</div>' + rrows(D.results)) +
      sec('', head('Two levels', 'Elite teams and State teams', 'High school age players are placed at one of two levels after tryouts.') +
        '<div class="cards"><div class="card"><h3>Northstars Elite</h3><p class="when">Circuit teams</p><p>Girls play the UA Rise Circuit at 15U, 16U and 17U. Boys play the ZGXL Circuit and the Hoop Group Circuit. Eleven spring tournaments, two practices a week, and college showcase weekends.</p></div>' +
        '<div class="card"><h3>Northstars State</h3><p class="when">State and regional teams</p><p>Eight spring tournaments and two practices a week, with the same coaching and the same uniforms and backpacks.</p></div></div>' +
        '<p style="margin-top:22px;font-weight:700">College showcase tournaments on the club\'s list</p><ul class="ticks" style="grid-template-columns:1fr 1fr">' + D.showcases.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>') +
      sec('sec--mist', head('Seasons', 'Year round', 'What each season includes, as the club posts it.') + '<div class="cards cards--4">' + D.seasons.map(function (s) { return '<div class="card"><h3>' + s.name + '</h3><p class="when">' + s.when + '</p><ul class="ticks">' + s.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') +
      cta('Ready to try out?', 'Pre-register online. $20, and you only have to attend one date.');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], hs = /hs/.test(t.id), rs = rfor(t.id);
    document.title = 'CT Northstars ' + t.short + ' | Sample site';
    return ph(t.side + '<br><span class="red">' + t.grade + '</span>', t.blurb, ['teams.html', 'All teams']) +
      sec('', '<div class="split"><div>' + eyebrow('Recent results') + '<div class="' + (rs.length > 1 ? 'rcluster' : 'rone') + '">' + rs.map(function (r) { return rtile(r, 1); }).join('') + '</div>' + rrows(rs) + '</div><div>' + eyebrow('How it works') + '<h2>' + t.short + '</h2>' +
        '<div class="cards" style="margin-top:18px;grid-template-columns:1fr">' + t.levels.map(function (l) { return '<div class="card"><h3>' + l[0] + '</h3><p>' + l[1] + '</p></div>'; }).join('') + '</div>' +
        '<div class="btns"><a class="btn btn--red" href="tryouts.html#signup">Tryout sign up</a>' + (hs ? '<a class="btn btn--line" href="players.html">Players board</a>' : '<a class="btn btn--line" href="camps.html">Clinics</a>') + '</div></div></div>') +
      sec('sec--mist', head('Roster', 'This season\'s roster', 'The club has not published 2026-27 rosters, so no player names are shown here.') +
        '<div class="tblw"><table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>' + (hs ? 'Class' : 'Grade') + '</th><th>Pos.</th></tr></thead><tbody><tr><td colspan="4" style="font-weight:400;white-space:normal;color:#5c5c61">Roster goes here: number, name, ' + (hs ? 'grad year' : 'grade') + ' and position, one tap from the coach\'s phone. ' + (hs ? 'High school players can each get a recruiting page like the <a href="player.html">Sample Player</a>.' : 'For 3rd to 8th grade teams we show first name and last initial only.') + '</td></tr></tbody></table></div>' +
        '<p class="cap">Team by team pages (coach, practice nights, tournament schedule) are built from the same list.</p>') +
      sec('', '<div class="split"><div>' + head('Results', 'Titles and medals', 'Highlights from the standings the club has posted. Not every result is listed.') + '<ul class="ticks">' + t.titles.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p style="margin-top:20px"><a class="more" href="schedule.html#results">All posted results</a></p></div>' +
        '<div class="strip" style="grid-template-columns:1fr 1fr">' + t.pics.map(function (i, n) { return n === 0 ? '<div style="grid-column:1/-1">' + pic(i) + '<p class="cap">' + gp(i)[4] + '</p></div>' : '<div>' + pic(i, '4/3', /fusion-2018|classic-2018|huddle|team-2017/.test(i) ? '50% 0' : '50% 50%') + '<p class="cap">' + gp(i)[4] + '</p></div>'; }).join('') + '</div></div>') +
      cta('Play for the Northstars', 'Tryouts are $20. You only have to attend one.');
  };

  P.players = function () {
    return ph('Players', 'A board for college coaches: high school Northstars by class, each with a recruiting page.') +
      sec('', head('For college coaches', 'High school players board', 'The club has not published its 2026-27 high school rosters, so this sample shows one made up player to demonstrate the page. No real player is listed here.') +
        '<div class="people"><a class="pcard" href="player.html" style="text-decoration:none"><div class="ini" aria-hidden="true">SP</div><div><h3>Sample Player</h3><p class="pcard__r">Class of 2028 &middot; Guard</p><p class="b">Open the recruiting page. ' + smp() + '</p></div></a>' +
        '<div class="ghost">Each rostered high school player appears here with number, class and position once the club approves the list.</div><div class="ghost">Coaches can filter by class and by team, then tap through to film links and a contact form that goes to the club director, never to the player.</div></div>') +
      sec('sec--mist', '<div class="split"><div>' + eyebrow('Exposure') + '<h2>Where college coaches see Northstars</h2><p class="lead" style="margin-top:14px">The elite girls teams play the UA Rise Circuit, where games run beside the Under Armour Association during NCAA live periods. The elite boys teams play the ZGXL and Hoop Group circuits.</p></div><div><p style="font-weight:700">Showcase tournaments on the club\'s list</p><ul class="ticks" style="grid-template-columns:1fr 1fr">' + D.showcases.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--ink" href="contact.html">Contact the directors</a></div></div></div>') +
      cta('Want to be on this board?', 'High school tryouts are $20.');
  };

  P.player = function () {
    return ph('Sample <span class="red">Player</span>', 'This is a made up player that shows what a Northstars recruiting page looks like. Every detail on it is sample data.', ['players.html', 'Players board']) +
      sec('', '<div class="pl"><div><div class="pl__card"><div class="ini" aria-hidden="true">SP</div><div><p class="pl__num">NO. 00 ' + smp() + '</p><h3 style="font-size:40px;margin-top:6px">Sample Player</h3><p style="color:#d0d0d5;margin-top:6px">Guard &middot; Class of 2028 &middot; Northstars Elite 16U</p></div></div>' +
        '<div class="kv" style="margin-top:12px"><div><span>Height ' + smp() + '</span><b>5\'9"</b></div><div><span>Position ' + smp() + '</span><b>PG / SG</b></div><div><span>Class ' + smp() + '</span><b>2028</b></div><div><span>Team ' + smp() + '</span><b>16U</b></div></div>' +
        '<p class="cap">No photo is shown because this is not a real player. Real pages use the club\'s own media day photos for players 16U and older.</p></div>' +
        '<div><div class="card"><h3>Coach\'s note ' + smp() + '</h3><p>Two way guard who makes the right read in transition and guards the ball the length of the floor. A coach writes this in a sentence or two from a phone.</p></div>' +
        '<div class="card" style="margin-top:12px"><h3>Film ' + smp() + '</h3><p>Links to the player\'s highlight reel and full games go here. Nothing plays by itself.</p></div>' +
        '<div class="card" style="margin-top:12px"><h3>Where to watch ' + smp() + '</h3><ul class="ticks"><li>UA Rise session weekends</li><li>Hoop Group showcase weekends</li><li>CT Northstars Spring Classic at the SportsPlex</li></ul></div></div></div>') +
      sec('sec--mist', head('College coaches', 'Ask about this player', 'Messages go to the club directors, not to the player.') +
        '<form class="form" data-sample="Message ready"><div class="grid2">' + field('cc_name', 'Your name', 'text', 'required') + field('cc_school', 'College or university', 'text', 'required') + field('cc_email', 'Email', 'email', 'required') + field('cc_phone', 'Phone', 'tel') + '</div><div class="fld" style="margin-top:12px"><label for="cc_msg">Message</label><textarea id="cc_msg" name="cc_msg"></textarea></div><button class="btn btn--red" type="submit">Send to the directors</button>' + formNote() + '</form>');
  };

  P.alumni = function () {
    return ph('Alumni', 'Hundreds of Northstars have gone on to play in college since 1997. These are the alumni the club names on its own pages.') +
      sec('', head('Northstars for life', 'They came back', 'Each of these players wore the uniform and is named on the club\'s site. Photos are the club\'s own.') + '<div class="people" style="grid-template-columns:1fr">' + '</div><div class="people">' + D.alumni.map(alumCard).join('') + '</div>' +
        '<p class="cap" style="margin-top:14px">The club\'s current alumni page has no list yet. A full college list by year, with a photo and school for each player, goes on this page.</p>') +
      sec('sec--mist', '<div class="split"><div>' + eyebrow('The road') + '<h2>From Hartford to Nationals and overseas</h2><p class="lead" style="margin-top:14px">Northstars teams have played national tournaments around the country and have taken trips to play in Portugal, Spain and Ireland. Director Ray DaCosta co-founded the Connecticut Basketball Group so players could be seen by Division 2 and Division 3 college coaches.</p></div><div>' + pic('boys-vertical-2018') + '<p class="cap">' + gp('boys-vertical-2018')[4] + '</p></div></div>') +
      sec('', head('Alumni', 'Played for the Northstars?', 'Tell the club where you are now and get on the list.') +
        '<form class="form" data-sample="Alumni update ready"><div class="grid2">' + field('al_name', 'Your name', 'text', 'required') + field('al_years', 'Years with the Northstars', 'text', 'placeholder="2012 to 2016"') + field('al_college', 'College and sport', 'text') + field('al_email', 'Email', 'email', 'required') + '</div><button class="btn btn--red" type="submit">Send my update</button>' + formNote() + '</form>');
  };

  P.schedule = function () {
    var T = D.tryouts;
    return ph('Schedule <span class="red">and results</span>', 'What is coming up at the SportsPlex, and the titles the program has posted.') +
      sec('', head('Coming up', 'On the calendar', 'Dates as posted by the club on December 24, 2026.') + dateList() +
        '<p class="cap" style="margin-top:12px">No open gym on December 25, January 1 or March 26.</p>') +
      sec('sec--mist', head('Tournaments', 'The 2026 slate', 'Fourteen CT Northstars tournaments were posted for 2026. Dates for 2027 go here when the club sets them.', ['tournaments.html', 'Enter a team']) +
        '<div class="tblw"><table class="tbl"><thead><tr><th>2026</th><th>Tournament</th><th>Grades</th></tr></thead><tbody>' + D.tournaments.map(function (t) { return '<tr><td>' + t.date + '</td><td>' + esc(t.name) + '</td><td>' + t.grades + '</td></tr>'; }).join('') + '</tbody></table></div>') +
      sec('', head('Team schedules', 'Your team\'s weekends', 'Each team page carries its own practice nights and tournament weekends. The layout below is a sample.') +
        '<div class="dates"><div>' + tile('2027-04-10') + '<div><b class="t">Sample tournament weekend ' + smp() + '</b><span class="s">Pool games Saturday, bracket Sunday. Gym address opens in maps.</span></div></div><div>' + tile('2027-04-13') + '<div><b class="t">Practice ' + smp() + '</b><span class="s">Northstars SportsPlex, 310 Albany Turnpike, Canton</span></div></div></div>') +
      sec('sec--mist', head('Recent results', 'Current teams', 'Class years and records as the club posted them. The graphics give no dates, so none are shown.') + '<div class="rgrid rgrid--7">' + D.results.map(function (r) { return rtile(r); }).join('') + '</div>' + rrows(D.results), 'recent') +
      sec('', head('Results', 'Titles and medals', 'Highlights from the state tournament and tournament standings the club has posted. Results shown are highlights, not a full record.') +
        '<div>' + D.history.map(function (y) { return '<div class="yr"><b>' + y[0] + '</b><ul>' + y[1].map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>', 'results') +
      cta('See you at the SportsPlex', '310 Albany Turnpike, Canton.');
  };

  P.tryouts = function () {
    var T = D.tryouts;
    function rows(a) { return a.map(function (r) { return '<tr><td>' + shortDate(r[0]) + '</td><td>' + r[1] + '</td></tr>'; }).join(''); }
    function tbl(a) { return '<div class="tblw"><table class="tbl"><thead><tr><th>Date</th><th>Times</th></tr></thead><tbody>' + rows(a) + '</tbody></table></div>'; }
    return ph('Tryouts', 'Pre-register online, pay the $20 fee, and attend one date. All skill levels are welcome.') +
      sec('', '<div class="split"><div>' + eyebrow('How it works') + '<h2>Four tryout seasons</h2><p class="lead" style="margin-top:14px">The Northstars hold tryouts before each season: fall AAU, winter travel, spring AAU and summer AAU. Every tryout is at the Northstars SportsPlex, 310 Albany Turnpike in Canton.</p>' +
        '<ul class="ticks"><li>All athletes must pre-register</li><li>$20 registration fee, not refundable</li><li>Girls and boys, 3rd to 12th grade</li><li>You only have to attend one date</li></ul><div class="btns"><a class="btn btn--red" href="#signup">Tryout sign up</a></div></div>' +
        '<div>' + pic('huddle-2018', '1/1', '50% 40%') + '<p class="cap">' + gp('huddle-2018')[4] + '.</p></div></div>') +
      sec('sec--mist', head('Spring 2027 AAU', 'Spring tryout dates', T.spring.note) +
        '<div class="split"><div><h3 style="margin-bottom:10px">High school, 9th to 12th</h3>' + tbl(T.spring.hs) + flyer('tryouts-hs') + '</div><div><h3 style="margin-bottom:10px">3rd to 8th grade</h3>' + tbl(T.spring.ms) + flyer('tryouts-38') + '</div></div>') +
      sec('', '<div class="split"><div><h3 style="margin-bottom:6px">Winter travel, grades 3 to 8</h3><p class="cap" style="margin:0 0 10px">Posted for the 2026-27 winter season.</p>' + tbl(T.winter) + '</div><div><h3 style="margin-bottom:6px">Fall AAU, grades 3 to 12</h3><p class="cap" style="margin:0 0 10px">Posted for fall 2026.</p>' + tbl(T.fall) + flyer('fall-tryouts') + '</div></div><p class="cap" style="margin-top:14px">Summer AAU tryouts are held in June. Dates for 2027 have not been posted yet.</p>') +
      sec('sec--mist', head('Sign up', 'Tryout sign up', 'The same questions the club asks on its current form, in one screen that works on a phone.') +
        '<form class="form" id="tryForm" data-sample="Tryout sign up ready">' +
        '<div class="step">' + stepH(1, 'Player') + '<div class="grid2">' + field('t_first', 'Player first name', 'text', 'required') + field('t_last', 'Player last name', 'text', 'required') + select('t_gender', 'Gender', ['Female', 'Male']) + select('t_grade', 'Grade', GRADES) + field('t_dob', 'Date of birth', 'date') + select('t_exp', 'Played AAU before?', ['No', 'Yes']) + field('t_prev', 'Previous AAU program', 'text') + field('t_coach', 'Trying out for a coach?', 'text') + '</div></div>' +
        '<div class="step">' + stepH(2, 'Season') + '<div class="grid2">' + select('t_season', 'Tryout season', ['Spring 2027 AAU (late evaluation)', 'Summer 2027 AAU', 'Fall 2027 AAU', 'Winter 2027-28 Travel']) + select('t_level', 'Level you are interested in', ['Not sure yet', 'Northstars Elite', 'Northstars State']) + '</div></div>' +
        '<div class="step">' + stepH(3, 'Parent or guardian') + '<div class="grid2">' + field('t_gfirst', 'Guardian first name', 'text', 'required') + field('t_glast', 'Guardian last name', 'text', 'required') + field('t_cell', 'Cell phone', 'tel', 'required') + field('t_email', 'Email', 'email', 'required') + '</div></div>' +
        '<div class="total"><span>Tryout registration fee</span><b>$20</b></div>' +
        '<button class="btn btn--red" type="submit">Sign up for tryouts</button>' + formNote() + '</form>', 'signup');
  };

  P.register = function () {
    return ph('Register', 'For players who have made a team. Sample registration with no card fields.') +
      sec('', head('Player registration', 'Accept your spot', 'After tryouts the club offers a spot. This is where a family accepts it, fills in sizes and signs the forms.') +
        '<form class="form" data-sample="Registration ready">' +
        '<div class="step">' + stepH(1, 'Player') + '<div class="grid2">' + field('r_first', 'Player first name', 'text', 'required') + field('r_last', 'Player last name', 'text', 'required') + select('r_gender', 'Gender', ['Female', 'Male']) + select('r_grade', 'Grade', GRADES) + field('r_dob', 'Date of birth', 'date') + field('r_coach', 'AAU coach', 'text') + '</div></div>' +
        '<div class="step">' + stepH(2, 'Season and team') + '<div class="grid2">' + select('r_season', 'Season', ['Spring 2027 AAU', 'Summer 2027 AAU', 'Fall 2027 AAU', 'Winter Travel']) + select('r_level', 'Level', ['Northstars Elite', 'Northstars State', 'Winter Travel']) + '</div></div>' +
        '<div class="step">' + stepH(3, 'Uniform and backpack') + '<div class="grid2">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_short', 'Shorts size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number request', 'text', 'inputmode="numeric" placeholder="Two choices"') + '</div></div>' +
        '<div class="step">' + stepH(4, 'Parent or guardian') + '<div class="grid2">' + field('r_gfirst', 'Guardian first name', 'text', 'required') + field('r_glast', 'Guardian last name', 'text', 'required') + field('r_cell', 'Cell phone', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div></div>' +
        '<div class="total"><span>Tuition ' + smp('Set by the club') + '</span><b style="font-size:28px">Shown here</b></div>' +
        '<button class="btn btn--red" type="submit">Submit registration</button>' + formNote() + '<p class="form__note">Club policy: all registrations are final. No refunds and not transferable.</p></form>') +
      sec('sec--mist', '<div class="cards cards--3"><div class="card"><h3>Not on a team yet?</h3><p>Start with a tryout. It is $20 and you only attend one date.</p><p style="margin-top:12px"><a class="more" href="tryouts.html#signup">Tryout sign up</a></p></div><div class="card"><h3>Clinics and camps</h3><p>Pick sessions by grade and see the total as you go.</p><p style="margin-top:12px"><a class="more" href="camps.html#signup">Clinic sign up</a></p></div><div class="card"><h3>Bringing a team?</h3><p>Enter a tournament or a league in a minute.</p><p style="margin-top:12px"><a class="more" href="tournaments.html#enter">Tournament entry</a></p></div></div>');
  };

  P.camps = function () {
    var gl = ['Pre-K', 'K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    return ph('Clinics, <span class="red">camps</span> and training', 'Mini Basketball, Friday skill clinics, school holiday clinics and summer sessions at the Northstars SportsPlex.') +
      sec('', '<div class="split"><div>' + pic('clinic-sportsplex', '1179/566') + '<p class="cap">Clinic at the Northstars SportsPlex.</p></div><div>' + eyebrow('What players learn') + '<h2>The breakdown of the game</h2><p class="lead" style="margin-top:14px">Katie DaCosta, Ray DaCosta and the Northstars staff run every clinic. Players work on the same things each time, at their own level.</p><ul class="ticks" style="grid-template-columns:1fr 1fr"><li>Ball handling</li><li>Shooting mechanics</li><li>Defensive principles</li><li>Agility and footwork</li><li>Basketball IQ</li><li>Confidence</li></ul><div class="btns"><a class="btn btn--red" href="#signup">Pick your sessions</a></div></div></div>') +
      sec('sec--mist', head('This winter', 'What is open now', 'Dates, grades and prices as posted by the club.') +
        '<div class="cards">' + D.clinics.map(function (c) { return '<div class="card"><span class="pill pill--ink">' + c.gradeTxt + '</span><h3>' + esc(c.name) + '</h3><p class="when">' + (c.series ? 'Friday nights' : longDate(c.date)) + '</p><p>' + esc(c.text) + '</p><ul class="ticks">' + c.opts.map(function (o) { return '<li>' + o[0] + ': ' + o[1] + '. <b>' + money(o[2]) + '</b></li>'; }).join('') + '</ul>' + (c.flyer ? flyer(c.flyer) : '') + '</div>'; }).join('') + '</div>' +
        '<p class="cap" style="margin-top:12px">Mini Basketball and Basketball Clinics run in five sessions from September to March. Session 3 is under way now. No clinic on December 25 or January 1.</p>') +
      sec('', head('Sign up', 'Pick your sessions', 'Choose a grade, tap the sessions you want, and the total adds up as you go.') +
        '<form class="form" id="clinicForm">' +
        '<div class="step">' + stepH(1, 'Player\'s grade') + '<div class="chips" id="gradeChips">' + gl.map(function (g, i) { return '<button type="button" class="chip" data-g="' + (i - 1) + '" aria-pressed="false">' + g + '</button>'; }).join('') + '</div></div>' +
        '<div class="step">' + stepH(2, 'Sessions') + '<div id="clinicOpts">' + D.clinics.map(function (c) { return '<div class="optg" data-c="' + c.id + '"><h4>' + esc(c.name) + '</h4><p>' + (c.series ? c.gradeTxt : shortDate(c.date) + ' &middot; ' + c.gradeTxt) + '</p><div class="opts">' + c.opts.map(function (o, i) { return '<button type="button" class="opt" data-c="' + c.id + '" data-i="' + i + '" aria-pressed="false"><b>' + o[0] + '</b><span>' + o[1] + '</span><em>' + money(o[2]) + '</em></button>'; }).join('') + '</div></div>'; }).join('') + '</div></div>' +
        '<div class="step">' + stepH(3, 'Player and parent') + '<div class="grid2">' + field('c_first', 'Player first name', 'text', 'required') + field('c_last', 'Player last name', 'text', 'required') + field('c_parent', 'Parent or guardian', 'text', 'required') + field('c_cell', 'Cell phone', 'tel', 'required') + field('c_email', 'Email', 'email', 'required') + select('c_back', 'Attended last year?', ['No', 'Yes']) + '</div></div>' +
        '<div class="total"><span id="clinicCount">No sessions picked yet</span><b id="clinicTotal">$0</b></div><p class="err" id="clinicErr" hidden></p>' +
        '<button class="btn btn--red" type="submit">Reserve these sessions</button>' + formNote() + '</form>', 'signup') +
      sec('sec--mist', '<div class="split"><div>' + eyebrow('Summer') + '<h2>Summer basketball clinics</h2><p class="lead" style="margin-top:14px">In summer 2026 the club ran four day clinic sessions from mid June to mid August, mornings 9:00 to 12:00 and afternoons 1:00 to 4:00, for 1st grade through high school. Sessions were $175 each, or four for $650.</p><p class="cap">Summer 2027 dates have not been posted yet. They drop into the same sign up above.</p></div><div class="ev__logo" style="aspect-ratio:520/251;max-width:420px"><img src="img/events/summer-camp.webp" alt="Northstars Summer Basketball Skills Camp logo" loading="lazy"></div></div>') +
      sec('', head('Earlier this season', 'Also on the club\'s calendar', 'Programs the club ran in fall 2026.') + '<div class="cards">' + D.earlier.map(function (e) { return '<div class="card"><h3>' + esc(e[0]) + '</h3><p>' + esc(e[1]) + '</p></div>'; }).join('') + '</div>' +
        '<div class="cards" style="margin-top:12px"><div class="card"><h3>Personal training</h3><p>One on one and small group sessions, one hour, for grades 3 to 12. Strength and conditioning, agility and fundamentals. Call Katie DaCosta at <a href="' + tel(C.katie.phone) + '"><b>' + C.katie.phone + '</b></a>.</p></div><div class="card"><h3>Shooting machine</h3><p>Over 200 shots in 30 minutes. $30 for 30 minutes, $60 an hour.</p><p style="margin-top:12px"><a class="more" href="facility.html#rent">Book the machine</a></p></div></div>');
  };

  P.tournaments = function () {
    var next = D.tournaments.filter(function (t) { return t.next; })[0], rest = D.tournaments.filter(function (t) { return !t.next; });
    return ph('Tournaments', 'Fourteen CT Northstars tournaments a year at the SportsPlex and surrounding gyms.') +
      sec('', '<div class="split"><div>' + eyebrow('This weekend') + '<h2>Holiday Shootout</h2><p class="lead" style="margin-top:14px">December 26 to 27, 2026 at the Northstars SportsPlex. Boys 3rd to 8th grade and girls 4th to 8th grade, four game guarantee, A and B brackets. $300 a team.</p><p class="cap">Team registration closed on December 21.</p>' + flyer('holiday-shootout') + '</div>' +
        '<div class="ev__logo" style="max-width:340px;width:100%;margin:0 auto"><img src="img/events/holidayshootout.webp" alt="CT Northstars Holiday Shootout logo"></div></div>') +
      sec('sec--mist', head('The slate', 'Spring to the holidays', '2026 dates and team prices as posted by the club. 2027 dates go up here as soon as they are set.') + '<div class="evlist">' + rest.map(function (t) { return evRow(t); }).join('') + evRow(next, true) + '</div>' +
        '<p class="cap" style="margin-top:12px">The club also lists a Fall Mayhem and a July Frenzy tournament with dates to come.</p>' + flyer('tournaments-2026', 'See the club\'s 2026 tournament flyer')) +
      sec('', '<div class="cards cards--3"><div class="card"><h3>Separate divisions</h3><p>Every tournament has separate boys and girls divisions. Coed teams are not permitted.</p></div><div class="card"><h3>A and B brackets</h3><p>Teams are placed in an A or B bracket so the games are competitive.</p></div><div class="card"><h3>First come, first served</h3><p>A spot is held once the team is registered and paid before the deadline.</p></div></div>') +
      sec('sec--mist', head('Enter a team', 'Tournament entry', 'Tap every tournament you want. The total adds up as you go.') +
        '<form class="form" id="tourForm">' +
        '<div class="step">' + stepH(1, 'Division') + '<div class="grid2">' + select('e_side', 'Boys or girls', ['Boys', 'Girls']) + select('e_grade', 'Grade', GRADES) + select('e_bracket', 'Bracket', ['A', 'B', 'Not sure']) + field('e_team', 'Team name', 'text', 'required') + '</div></div>' +
        '<div class="step">' + stepH(2, 'Tournaments') + '<div class="optg"><p>Prices are the club\'s 2026 team prices.</p><div class="opts">' + D.tournaments.filter(function (t) { return !t.next; }).map(function (t) { return '<button type="button" class="opt" data-t="' + t.id + '" data-cost="' + t.cost + '" aria-pressed="false"><b>' + esc(t.name) + '</b><span>' + t.date + ' &middot; grades ' + t.grades + (t.sampleCost ? ' &middot; sample price' : '') + '</span><em>' + money(t.cost) + '</em></button>'; }).join('') + '</div></div></div>' +
        '<div class="step">' + stepH(3, 'Coach') + '<div class="grid2">' + field('e_coach', 'Coach name', 'text', 'required') + field('e_cell', 'Cell phone', 'tel', 'required') + field('e_email', 'Email', 'email', 'required') + field('e_org', 'Program or town', 'text') + '</div></div>' +
        '<div class="total"><span id="tourCount">No tournaments picked yet</span><b id="tourTotal">$0</b></div><p class="err" id="tourErr" hidden></p>' +
        '<button class="btn btn--red" type="submit">Enter this team</button>' + formNote() + '</form>', 'enter');
  };

  P.leagues = function () {
    return ph('Leagues', 'Fall, winter and summer leagues at the Northstars SportsPlex.') +
      sec('', '<div class="cards cards--3">' + D.leagues.map(function (l) { return '<div class="card"><div class="ev__logo" style="aspect-ratio:5/4;max-width:210px;margin-bottom:12px"><img src="img/events/' + l.id + '.webp" alt="' + esc(l.name) + ' logo" loading="lazy"></div><h3>' + esc(l.name) + '</h3><p class="when">' + l.when + '</p><p>' + esc(l.text) + '</p><ul class="ticks"><li>' + l.who + '</li><li>' + l.games + '</li><li><b>' + money(l.cost) + '</b> a team' + (l.indiv ? ', <b>' + money(l.indiv) + '</b> for an individual player' : '') + '</li></ul>' + (l.flyer ? flyer(l.flyer) : '') + '</div>'; }).join('') + '</div>' +
        '<p class="cap" style="margin-top:12px">Winter League price and dates are from the club\'s 2026-27 flyer. Fall and Summer League prices are the posted 2026 team prices. The club also lists a Men\'s League with 30 and over and 40 and over divisions.</p>') +
      sec('sec--mist', head('Why teams play here', 'Real games, real clock', 'From the club\'s league page.') + '<ul class="ticks" style="max-width:720px"><li>Four quarters, seven minute stop clock</li><li>High school rules</li><li>Full schedule handed out in advance</li><li>Built around your town and travel schedule</li><li>Results and standings posted weekly</li><li>Rosters of up to 15 players. $5 spectator admission</li></ul>') +
      sec('', head('Enter a league', 'League entry', 'One form for teams and for players signing up alone.') +
        '<form class="form" id="leagueForm">' +
        '<div class="step">' + stepH(1, 'League') + '<div class="optg"><div class="opts">' + D.leagues.map(function (l) { return '<button type="button" class="opt" data-l="' + l.id + '" data-cost="' + l.cost + '" aria-pressed="false"><b>' + esc(l.name) + ', team</b><span>' + l.games + '</span><em>' + money(l.cost) + '</em></button>' + (l.indiv ? '<button type="button" class="opt" data-l="' + l.id + '-i" data-cost="' + l.indiv + '" aria-pressed="false"><b>' + esc(l.name) + ', individual player</b><span>Placed on a team by skill level</span><em>' + money(l.indiv) + '</em></button>' : ''); }).join('') + '</div></div></div>' +
        '<div class="step">' + stepH(2, 'Division') + '<div class="grid2">' + select('l_side', 'Boys or girls', ['Boys', 'Girls']) + select('l_div', 'Division', ['3rd and 4th grade', '5th and 6th grade', '7th and 8th grade', 'High school JV', 'High school Varsity']) + field('l_team', 'Team name', 'text') + '</div></div>' +
        '<div class="step">' + stepH(3, 'Coach or parent') + '<div class="grid2">' + field('l_name', 'Your name', 'text', 'required') + field('l_cell', 'Cell phone', 'tel', 'required') + field('l_email', 'Email', 'email', 'required') + '</div></div>' +
        '<div class="total"><span id="leagueCount">Pick a league</span><b id="leagueTotal">$0</b></div><p class="err" id="leagueErr" hidden></p>' +
        '<button class="btn btn--red" type="submit">Enter the league</button>' + formNote() + '</form>', 'enter');
  };

  P.facility = function () {
    return ph('Northstars <span class="red">SportsPlex</span>', '310 Albany Turnpike, Canton. Home court for every Northstars tryout, clinic, league game and open gym.') +
      sec('', '<div class="split"><div>' + pic('clinic-sportsplex', '1179/566') + '<p class="cap">Inside the SportsPlex during a clinic.</p></div><div>' + eyebrow('Home court') + '<h2>One address for everything</h2><p class="lead" style="margin-top:14px">Tryouts, practices, clinics, the fall, winter and summer leagues and most tournament games all run out of the SportsPlex.</p><div class="btns"><a class="btn btn--red" href="' + map(C.plex.addr) + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--line" href="' + tel(C.plex.phone) + '">Call ' + C.plex.phone + '</a></div></div></div>') +
      sec('sec--mist', head('Every Friday', 'Open gym runs', 'Pick up games, open court time and shooting reps. September 11 to June 25.') +
        '<div class="cards"><div class="card"><span class="pill">6:00 to 8:00</span><h3>Grades 3 to 8</h3><p>Boys and girls. $10 per open gym. Parents watch from the spectator area during youth runs.</p></div><div class="card"><span class="pill pill--ink">8:00 to 10:00</span><h3>High school and adults</h3><p>Grades 9 to 12 and adult runs. $10 per open gym.</p></div></div>' +
        '<ul class="ticks" style="margin-top:18px"><li>Open to Northstars athletes and to players who are not with another AAU program</li><li>Court time is for open runs and individual shooting. No outside personal training</li><li>No open gym on December 25, January 1 or March 26</li></ul>' + flyer('open-gym', 'See the club\'s open gym calendar')) +
      sec('', head('Rent it', 'Shooting machine', 'The machine rebounds and passes for you, so you get over 200 shots in 30 minutes. Set the tempo, move around the floor, or have it feed the post.') +
        '<form class="form" id="rentForm"><div class="step">' + stepH(1, 'Session length') + '<div class="optg"><div class="opts"><button type="button" class="opt" data-r="30" data-cost="30" aria-pressed="false"><b>30 minutes</b><span>About 200 shots</span><em>$30</em></button><button type="button" class="opt" data-r="60" data-cost="60" aria-pressed="false"><b>60 minutes</b><span>The full hour</span><em>$60</em></button></div></div></div>' +
        '<div class="step">' + stepH(2, 'When and who') + '<div class="grid2">' + field('s_date', 'Preferred date', 'date') + select('s_time', 'Preferred time', ['After school', 'Evening', 'Weekend morning', 'Weekend afternoon']) + field('s_name', 'Player name', 'text', 'required') + field('s_cell', 'Cell phone', 'tel', 'required') + '</div></div>' +
        '<div class="total"><span id="rentCount">Pick a session length</span><b id="rentTotal">$0</b></div><p class="err" id="rentErr" hidden></p>' +
        '<button class="btn btn--red" type="submit">Request this time</button>' + formNote() + '</form>', 'rent') +
      sec('sec--mist', '<div class="reach"><div class="card"><h3>SportsPlex</h3><p>' + C.plex.addr + '</p><a class="big" href="' + tel(C.plex.phone) + '">' + C.plex.phone + '</a></div><div class="card"><h3>Hartford office</h3><p>' + C.office.addr + '</p><a class="big" href="' + tel(C.office.phone) + '">' + C.office.phone + '</a></div></div>');
  };

  P.coaches = function () {
    return ph('Coaches <span class="red">and about</span>', 'A non-profit basketball program in Greater Hartford, established in 1997.') +
      sec('', '<div class="split split--wide"><div class="ev__logo" style="aspect-ratio:978/794;background:#000;border-radius:6px;overflow:hidden"><img src="img/events/badge-30.webp" alt="CT Northstars 30 Years of Excellence badge"></div><div>' + eyebrow('Mission') + '<h2>Fundamentals, character, family</h2><p class="lead" style="margin-top:14px">The Northstars (' + C.legal + ') is a non-profit 501(c)(3) organization in the Greater Hartford area. The program is committed to improving the individual skills of boy and girl athletes through knowledgeable coaching and the chance to play against the highest level of competition.</p><p style="margin-top:12px">The goal is to develop character and teamwork while opening up educational opportunities and cultural experiences through basketball. The staff are there to coach, to keep teaching the fundamentals, and to mentor.</p></div></div>') +
      sec('sec--mist', head('Directors', 'Katie and Ray DaCosta', 'The two directors listed on the club\'s contact page.') + '<div class="dir">' + dirCard(D.directors[0], C.katie) + dirCard(D.directors[1], C.ray) + '</div>') +
      sec('', head('Coaching staff', 'Coaches', 'Coaches with bios on the club\'s site. The most recent staff list the club has posted is from spring 2022, so the 2026-27 staff will replace this list.') + '<div class="people">' + D.coaches.map(coachCard).join('') + '</div><p class="cap" style="margin-top:14px">A photo is shown only where the club\'s own page shows that coach by name.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('Recognition') + '<h2>Best of Hartford, six years running</h2><p class="lead" style="margin-top:14px">CT Northstars won the 2024 Best of Hartford Award for the sixth consecutive year and qualified for the Hartford Business Hall of Fame.</p></div><div><ul class="ticks"><li>Established 1997, now in its 30th year</li><li>Longest running boys and girls AAU program in Connecticut</li><li>Girls on the UA Rise Circuit</li><li>Boys on the ZGXL and Hoop Group circuits</li><li>Six state gold medals posted from 2014 to 2019</li></ul></div></div>') +
      cta('Come be part of the family', 'A place where you develop, have an experience and make memories.');
  };

  P.photos = function () {
    return ph('Photos', 'Team photos from the club\'s Facebook page and its own site. Tap any photo to open it.') +
      sec('sec--mist', head('Recent', 'Current teams by class') + '<div class="rgrid rgrid--7">' + D.results.map(function (r) { return rtile(r); }).join('') + '</div><p class="cap">' + FB + '.</p>') +
      sec('', head('Archive', '2017 and 2018') + '<div class="gal">' + D.gallery.map(function (g) { return pic(g[0]); }).join('') + '</div><p class="cap" style="margin-top:10px">Archive team photos are from the club\'s own site. New season albums upload from a phone.</p>') +
      sec('sec--mist', head('Flyers', 'From the club', 'The club\'s current flyers, full size.') + '<div class="btns" style="margin-top:0">' + [['holiday-shootout', 'Holiday Shootout'], ['winter-league', 'Winter League'], ['open-gym', 'Friday open gym'], ['tryouts-hs', 'High school tryouts'], ['tryouts-38', '3rd to 8th tryouts'], ['fall-tryouts', 'Fall tryouts'], ['tournaments-2026', '2026 tournaments']].map(function (f) { return '<button type="button" class="btn btn--line btn--sm" data-full="img/flyers/' + f[0] + '.webp" data-cap="The club\'s own flyer">' + f[1] + '</button>'; }).join('') + '</div>');
  };

  P.news = function () {
    return ph('News', 'From the club\'s own announcements.') +
      sec('', '<div class="cards">' + D.news.map(function (n) { return '<article class="card"><span class="pill' + (n.tag === 'Program' || n.tag === 'Award' ? '' : ' pill--ink') + '">' + n.tag + '</span><h3>' + esc(n.t) + '</h3><p>' + esc(n.b) + '</p></article>'; }).join('') + '</div><p class="cap" style="margin-top:14px">Written from announcements on the club\'s site. On the live site a director posts news from a phone, with a photo, in about a minute.</p>') +
      sec('sec--mist', '<div class="split"><div>' + '<div class="pic rsmall" style="aspect-ratio:304/290"><img src="img/fb/photo-2029-hoophall.webp" alt="Class of 2029 girls in black champions shirts with a trophy" loading="lazy" width="304" height="290"></div><p class="cap">Class of 2029 Girls. ' + FB + '.</p></div><div>' + eyebrow('Results') + '<h2>Every title in one place</h2><p class="lead" style="margin-top:14px">Recent tournament titles by class, plus the state medals and tournament wins the club has posted by year.</p><div class="btns"><a class="btn btn--ink" href="schedule.html#recent">Recent results</a><a class="btn btn--line" href="schedule.html#results">Titles and medals</a></div></div></div>');
  };

  P.contact = function () {
    return ph('Contact', 'Two directors, two phone numbers, one home court.') +
      sec('', '<div class="reach">' +
        '<div class="card"><p class="pcard__r" style="margin:0">Director</p><h3 style="margin-top:6px">Katie DaCosta</h3><a class="big" href="' + tel(C.katie.phone) + '">' + C.katie.phone + '</a><small><a href="mailto:' + C.katie.email + '">' + C.katie.email + '</a></small></div>' +
        '<div class="card"><p class="pcard__r" style="margin:0">Director</p><h3 style="margin-top:6px">Ray DaCosta</h3><a class="big" href="' + tel(C.ray.phone) + '">' + C.ray.phone + '</a><small><a href="mailto:' + C.ray.email + '">' + C.ray.email + '</a></small></div>' +
        '<div class="card"><p class="pcard__r" style="margin:0">Home court</p><h3 style="margin-top:6px">Northstars SportsPlex</h3><a class="big" href="' + tel(C.plex.phone) + '">' + C.plex.phone + '</a><small><a href="' + map(C.plex.addr) + '" target="_blank" rel="noopener">' + C.plex.addr + '</a></small></div>' +
        '<div class="card"><p class="pcard__r" style="margin:0">Office</p><h3 style="margin-top:6px">Northstars Office</h3><a class="big" href="' + tel(C.office.phone) + '">' + C.office.phone + '</a><small>' + C.office.addr + '</small></div></div>' +
        '<p class="cap" style="margin-top:12px">Phone numbers and addresses are the ones printed on the club\'s contact page. Follow the club: ' + C.social.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener"><b>' + s[0] + '</b></a>'; }).join(', ') + '.</p>') +
      sec('sec--mist', head('Message', 'Send a question', 'Tryouts, clinics, leagues or tournaments. Pick a topic and it goes to the right director.') +
        '<form class="form" data-sample="Message ready"><div class="grid2">' + field('m_name', 'Your name', 'text', 'required') + field('m_email', 'Email', 'email', 'required') + field('m_cell', 'Cell phone', 'tel') + select('m_topic', 'Topic', ['Tryouts', 'Clinics and camps', 'Tournaments', 'Leagues', 'SportsPlex and open gym', 'Something else']) + '</div><div class="fld" style="margin-top:12px"><label for="m_msg">Message</label><textarea id="m_msg" name="m_msg" required></textarea></div><button class="btn btn--red" type="submit">Send message</button>' + formNote() + '</form>');
  };

  /* ---------- Render ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button type="button" id="lbX">Close</button><img alt="" id="lbImg"><p id="lbCap"></p></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.style.overflow = o ? 'hidden' : ''; });

  /* lightbox for photos and flyers */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  function openLb(el) { lbImg.src = el.getAttribute('data-full'); lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (!lb.hidden && (e.target === lb || e.target.id === 'lbX' || e.target === lbImg)) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); } });

  /* plain sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-sample]'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); var w = document.createElement('div'); w.innerHTML = sampleDone(f.getAttribute('data-sample')); f.replaceWith(w.firstChild); });
  });

  /* pick and total forms */
  function pressed(root, sel) { return Array.prototype.filter.call(root.querySelectorAll(sel), function (b) { return b.getAttribute('aria-pressed') === 'true'; }); }
  function pickForm(id, optSel, single, countId, totalId, errId, noun, title) {
    var f = document.getElementById(id); if (!f) return;
    function sum() { var p = pressed(f, optSel), t = p.reduce(function (s, b) { return s + (+b.getAttribute('data-cost')); }, 0); document.getElementById(totalId).textContent = money(t); document.getElementById(countId).textContent = p.length ? p.length + ' ' + noun + (p.length > 1 ? 's' : '') + ' picked' : (single ? 'Pick one' : 'Nothing picked yet'); return [p, t]; }
    f.addEventListener('click', function (e) { var b = e.target.closest(optSel); if (!b || b.disabled) return; var on = b.getAttribute('aria-pressed') === 'true'; if (single) Array.prototype.forEach.call(f.querySelectorAll(optSel), function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', String(!on)); document.getElementById(errId).hidden = true; sum(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); var r = sum(); if (!r[0].length) { var er = document.getElementById(errId); er.textContent = 'Pick at least one ' + noun + ' first.'; er.hidden = false; return; } var w = document.createElement('div'); w.innerHTML = sampleDone(title, r[0].map(function (b) { return b.querySelector('b').textContent + ', ' + b.querySelector('em').textContent; }), r[1]); f.replaceWith(w.firstChild); });
  }
  pickForm('tourForm', '.opt[data-t]', false, 'tourCount', 'tourTotal', 'tourErr', 'tournament', 'Team entry ready');
  pickForm('leagueForm', '.opt[data-l]', true, 'leagueCount', 'leagueTotal', 'leagueErr', 'league', 'League entry ready');
  pickForm('rentForm', '.opt[data-r]', true, 'rentCount', 'rentTotal', 'rentErr', 'session', 'Shooting machine request ready');

  /* clinic sign up: grade filters the sessions, day clinics allow one choice each */
  (function () {
    var f = document.getElementById('clinicForm'); if (!f) return;
    var grade = null, err = document.getElementById('clinicErr');
    function clinic(id) { return D.clinics.filter(function (c) { return c.id === id; })[0]; }
    function refresh() {
      Array.prototype.forEach.call(f.querySelectorAll('.opt'), function (b) { var c = clinic(b.getAttribute('data-c')), ok = grade == null || (grade >= c.grades[0] && grade <= c.grades[1]); b.disabled = !ok; if (!ok) b.setAttribute('aria-pressed', 'false'); });
      var p = pressed(f, '.opt'), t = p.reduce(function (s, b) { return s + clinic(b.getAttribute('data-c')).opts[+b.getAttribute('data-i')][2]; }, 0);
      document.getElementById('clinicTotal').textContent = money(t);
      document.getElementById('clinicCount').textContent = p.length ? p.length + ' session' + (p.length > 1 ? 's' : '') + ' picked' : 'No sessions picked yet';
      return [p, t];
    }
    f.addEventListener('click', function (e) {
      var g = e.target.closest('.chip'), b = e.target.closest('.opt');
      if (g) { Array.prototype.forEach.call(f.querySelectorAll('.chip'), function (x) { x.setAttribute('aria-pressed', 'false'); }); g.setAttribute('aria-pressed', 'true'); grade = +g.getAttribute('data-g'); err.hidden = true; refresh(); }
      if (b && !b.disabled) { var c = clinic(b.getAttribute('data-c')), on = b.getAttribute('aria-pressed') === 'true'; if (!c.series) Array.prototype.forEach.call(f.querySelectorAll('.opt[data-c="' + c.id + '"]'), function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', String(!on)); err.hidden = true; refresh(); }
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var r = refresh();
      if (grade == null) { err.textContent = 'Pick the player\'s grade first.'; err.hidden = false; return; }
      if (!r[0].length) { err.textContent = 'Tap at least one session.'; err.hidden = false; return; }
      var w = document.createElement('div'); w.innerHTML = sampleDone('Sessions reserved for ' + (document.getElementById('c_first').value || 'your player'), r[0].map(function (b) { var c = clinic(b.getAttribute('data-c')), o = c.opts[+b.getAttribute('data-i')]; return c.name + ': ' + o[0] + ', ' + money(o[2]); }), r[1]); f.replaceWith(w.firstChild);
    });
  })();
})();
