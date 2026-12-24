/* Bay State Braves sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.BSB, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var P = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function shortDate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><i>' + DAY[d.getDay()] + '</i><b>' + d.getDate() + '</b><span>' + MON[d.getMonth()] + '</span></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + n; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  function stripe() { return '<div class="stripe" aria-hidden="true"></div>'; }
  function kicker(t) { return '<p class="kicker">' + t + '</p>'; }
  /* Picture box: fixed shape, image fills it absolutely. pos = object-position. */
  function pic(src, ratio, alt, opt) {
    opt = opt || {};
    return '<div class="pic ' + (opt.cls || '') + '" style="aspect-ratio:' + ratio + '"' + (opt.full ? ' data-full="' + src + '" data-cap="' + esc(opt.cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '"' + (opt.eager ? '' : ' loading="lazy"') + (opt.pos ? ' style="object-position:' + opt.pos + '"' : '') + '></div>';
  }
  function natural(src, alt, cap) { var s = D.sizes[src] || [4, 3]; return pic(src, s[0] + '/' + s[1], alt, { full: true, cap: cap }); }
  function head(k, h, p) { return '<section class="phead"><div class="wrap">' + kicker(k) + '<h1>' + h + '</h1>' + (p ? '<p class="lede">' + p + '</p>' : '') + '</div></section>' + stripe(); }
  function sample(msg) { return '<p class="note">' + smp() + ' ' + msg + '</p>'; }

  var NAV = [['teams.html', 'Teams'], ['clinics.html', 'Clinics'], ['training.html', 'Lessons'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['tryouts.html', 'Tryouts']];
  var MORE = [['about.html', 'About'], ['facility.html', 'Facility'], ['players.html', 'Players board'], ['alumni.html', 'Alumni and college'], ['photos.html', 'Photos'], ['news.html', 'News'], ['faq.html', 'Questions'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Bay State Braves home"><img src="img/brand/logo.png" alt="Bay State Braves" width="640" height="568"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<a href="contact.html"' + (cur === 'contact.html' ? ' aria-current="page"' : '') + '>Contact</a></nav>' +
      '<a class="btn btn--red hd__cta" href="clinics.html">Clinic sign up</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Office: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return stripe() + '<footer class="ft"><div class="wrap ft__in">' +
      '<img class="ft__logo" src="img/brand/logo.png" alt="Bay State Braves" width="640" height="568" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> · <a href="mailto:' + C.email + '">' + C.email + '</a> · 10 Central Street, Framingham, MA</p>' +
      '<p class="ft__note">Sample site built for Bay State Braves by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }

  /* ---------- shared pieces ---------- */
  function teamCard(t) {
    var parts = t.name.split(' '), tag = parts[1] || '';
    return '<a class="tcard tcard--' + (tag || 'solo').toLowerCase() + '" href="team.html?id=' + t.id + '"><b>' + parts[0] + '</b><span>' + (tag || 'Braves') + '</span>' + (t.roster ? '<em>Roster</em>' : (t.honors ? '<em>Honors</em>' : '')) + '</a>';
  }
  function ageGroups() {
    var by = {}; D.teams.forEach(function (t) { (by[t.age] = by[t.age] || []).push(t); });
    return Object.keys(by).map(function (a) { return '<div class="agerow"><h3>' + a + 'U</h3><div class="agerow__teams">' + by[a].map(teamCard).join('') + '</div></div>'; }).join('');
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html#' + n.id + '">' + pic(n.img, '16/10', n.title, { cls: n.logo ? 'pic--logo' : (n.flyer ? 'pic--flyer' : ''), pos: 'center 30%' }) + '<div><time>' + longDate(n.date) + '</time><h3>' + n.title + '</h3></div></a>';
  }
  function staffCard(s, big) {
    var ph = s.img ? pic('img/staff/' + s.img + '.webp', '4/5', s.name, { pos: 'center 18%', cls: s.small ? 'pic--soft' : '' }) : '<div class="pic pic--init" style="aspect-ratio:4/5"><span>' + initials(s.name) + '</span></div>';
    return '<article class="scard" id="' + s.id + '">' + ph + '<div class="scard__t"><h3>' + esc(s.name) + '</h3><p class="role">' + s.role + '</p>' + (big ? s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') : '') + '</div></article>';
  }
  function upcoming() {
    return [
      ['2026-12-28', 'Holiday Clinics', 'Dec 28, 29 and 30 · 1:00 to 3:00 PM · 9U to 14U · $60 a day', 'clinics.html'],
      ['2027-01-02', 'Winter skills clinics begin', 'Saturdays and Sundays through Feb 7 · pitching, hitting, fielding · $30', 'clinics.html'],
      ['2027-01-04', 'Advanced Pitching: Return to Mound Throwing', 'Jan 4 to Feb 6 · 20 sessions · $400', 'training.html#bapp'],
      ['2027-01-06', 'Catching clinics', 'Wednesdays, Saturdays and Sundays · 10U to 16U · $40', 'clinics.html'],
      ['2027-02-08', 'Advanced Pitching: Pitch Development and Tryout Prep', 'Feb 8 to Mar 13 · 20 sessions · $400', 'training.html#bapp']
    ].map(function (u) { return '<a class="urow" href="' + u[3] + '">' + tile(u[0]) + '<div><h3>' + u[1] + '</h3><p>' + u[2] + '</p></div><span class="go" aria-hidden="true">›</span></a>'; }).join('');
  }
  function field(label, name, type, opt) {
    opt = opt || {};
    return '<label class="f' + (opt.wide ? ' f--wide' : '') + '"><span>' + label + (opt.optional ? ' <i>optional</i>' : '') + '</span>' +
      (type === 'select' ? '<select name="' + name + '"' + (opt.optional ? '' : ' required') + '>' + opt.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>' :
        type === 'textarea' ? '<textarea name="' + name + '" rows="3"' + (opt.optional ? '' : ' required') + '></textarea>' :
          '<input name="' + name + '" type="' + type + '"' + (opt.optional ? '' : ' required') + (opt.ac ? ' autocomplete="' + opt.ac + '"' : '') + (opt.mode ? ' inputmode="' + opt.mode + '"' : '') + '>') + '</label>';
  }
  function people() {
    return '<div class="fgrid">' + field('Player first name', 'pf', 'text') + field('Player last name', 'pl', 'text') + field('Parent or guardian name', 'gn', 'text', { ac: 'name' }) + field('Parent mobile', 'gp', 'tel', { ac: 'tel', mode: 'tel' }) + field('Parent email', 'ge', 'email', { ac: 'email', wide: true }) + '</div>';
  }
  function done(title, lines) {
    return '<div class="done" role="status"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__s">This is a sample site. Nothing was sent, nothing was saved and no one was charged.</p></div>';
  }

  /* ---------- pages ---------- */
  P.home = function () {
    var feat = D.staff.slice(0, 6);
    return '<section class="hero"><div class="hero__pic">' + pic('img/photos/p142.webp', '3/2', 'Bay State Braves players lined up in front of the dugout', { eager: true, pos: 'center 62%' }) + '</div>' +
      '<div class="hero__t"><p class="kicker kicker--lt">Framingham, Massachusetts · since 2014</p><h1>Bay State <span>Braves</span></h1><p>Travel baseball built around player development. 9U through 18U, training all winter at DC Baseball Academy.</p>' +
      '<div class="btns"><a class="btn btn--red" href="clinics.html">Winter clinic sign up</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div></section>' + stripe() +
      '<section class="sec"><div class="wrap"><div class="sec__h">' + kicker('Next up at DCBA') + '<h2>On the calendar</h2></div><div class="ulist">' + upcoming() + '</div><p class="more"><a href="schedule.html">Full schedule and results</a></p></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sec__h">' + kicker('19 teams in the last posted lineup') + '<h2>Find your team</h2><p>Elite, Majors (D1), AAA (D1A) and AA (D2) teams in the Perfect Game New England League.</p></div>' + ageGroups() + '<p class="more"><a href="teams.html">All teams</a></p></div></section>' +
      '<section class="sec"><div class="wrap split"><div>' + kicker('Results') + '<h2>What the Braves have won</h2><ul class="honors">' + D.honors.slice(0, 5).map(function (h) { return '<li><b>' + h[0] + '</b><div><strong>' + h[1] + '</strong><span>' + h[2] + '</span></div></li>'; }).join('') + '</ul><p class="fine">Results shown are highlights, taken from the club\'s own posts.</p><p class="more"><a href="schedule.html#results">Scores and results</a></p></div>' +
      '<div class="stack">' + pic('img/photos/p1.webp', '1/1', '14U Red after winning the 2025 Jr. WooSox Memorial Day Classic', { full: true, pos: 'center 40%' }) + '<p class="cap">14U Red, champions of the 2025 NEAAU Jr. WooSox Memorial Day Classic.</p></div></div></section>' +
      '<section class="sec sec--navy"><div class="wrap split split--rev"><div>' + pic('img/photos/cages2.webp', '3/2', 'Batting cages inside DC Baseball Academy', { full: true }) + '</div><div>' + kicker('Clinics, lessons and the pitching program') + '<h2>Winter work happens here</h2><p>Weekend skills clinics for every age group, catching clinics, the 15 week Braves Advanced Pitching Program, private lessons and cage rentals. All inside more than 18,000 square feet at DC Baseball Academy.</p><div class="btns"><a class="btn btn--red" href="clinics.html">Pick your clinics</a><a class="btn btn--line" href="training.html">Lessons and cages</a></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__h">' + kicker('Coaches') + '<h2>A staff you can talk to</h2><p>Professional coaches who get to know every player in the program through fall and winter practices.</p></div><div class="srow">' + feat.map(function (s) { return '<a class="mini" href="coaches.html#' + s.id + '">' + pic('img/staff/' + s.img + '.webp', '1/1', s.name, { pos: 'center 15%', cls: 'pic--round' + (s.small ? ' pic--soft' : '') }) + '<b>' + esc(s.name) + '</b><span>' + s.role + '</span></a>'; }).join('') + '</div><p class="more"><a href="coaches.html">Meet the whole staff</a></p></div></section>' +
      '<section class="band">' + pic('img/photos/p97.webp', '4/3', 'Braves team in the dugout', { full: true, pos: 'center 60%' }) + pic('img/photos/p18.webp', '4/3', 'Three Braves jogging in from the outfield', { full: true }) + pic('img/photos/p122.webp', '4/3', 'Braves team photo', { full: true }) + pic('img/photos/p57.webp', '4/3', 'Braves team at sunset', { full: true }) + '</section>' +
      '<section class="sec"><div class="wrap"><div class="sec__h">' + kicker('News') + '<h2>Around the program</h2></div><div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div><p class="more"><a href="news.html">All news</a></p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap partners"><p>Home of the Braves and partners</p><div><a href="facility.html"><img src="img/brand/dcba.webp" alt="DC Baseball Academy" loading="lazy"></a><img src="img/brand/pgne.png" alt="Perfect Game New England" loading="lazy"><img src="img/brand/wilson.webp" alt="Wilson, EvoShield, DeMarini and Louisville Slugger" loading="lazy"><img src="img/brand/ksp.webp" alt="Kessler Sports Performance" loading="lazy"></div></div></section>';
  };

  P.teams = function () {
    return head('9U through 18U', 'Teams', 'We offer teams at each level: Elite, Majors (D1), AAA (D1A) and AA (D2). The Braves are proud members of the Perfect Game New England League.') +
      '<section class="sec"><div class="wrap">' + ageGroups() +
      '<p class="fine">Team list is the 19 team lineup from the club\'s last posted practice schedule (2025 season). The 2027 lineup goes here as soon as the club sets it. The club also offers 17U and 18U.</p></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sec__h"><h2>Levels</h2></div><div class="lv">' + D.levels.map(function (l) { return '<div><b>' + l[0] + '</b><span>' + l[1] + '</span></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap gal gal--3">' + ['12u-red', '9u', '10u-red'].map(function (k) { return '<figure>' + pic('img/teams/' + k + '-2024.webp', '4/3', team(k).name + ' in 2024', { full: true }) + '<figcaption>' + team(k).name + ', spring 2024</figcaption></figure>'; }).join('') + '</div></section>';
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], src = t.photo ? 'img/teams/' + t.photo + '-2024.webp' : null;
    document.title = t.name + ' | Bay State Braves Baseball';
    var facts = [['Practice', t.practice + ' at DC Baseball Academy']];
    if (t.league) facts.unshift(['League', t.league + ', ' + t.division]);
    if (t.coach) facts.unshift(['Head coach', t.coach]);
    if (t.weekend) facts.push(['Final regular season weekend, 2025', t.weekend]);
    var sibs = D.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    return '<section class="phead phead--team"><div class="wrap"><p class="kicker"><a href="teams.html">Teams</a> / ' + t.age + 'U</p><h1>Braves ' + t.name + '</h1><p class="lede">Details below are from the club\'s 2025 season posts, the last lineup it published.</p></div></section>' + stripe() +
      '<section class="sec"><div class="wrap split"><div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (t.honors ? '<h2 class="h3">Honors</h2><ul class="ticks">' + t.honors.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>' : '') +
      (t.hs ? '<p>Our 15U to 18U teams train at DCBA from late fall until the week before high school tryouts, then play a tournament schedule once the high school season ends. <a href="players.html">See the players board</a>.</p>' : '') + '</div>' +
      '<div>' + (src ? natural(src, 'Braves ' + t.name + ' team photo, spring 2024') + '<p class="cap">' + t.name + ', spring 2024. From the club\'s Facebook page.</p>' : '<div class="empty"><img src="img/brand/b.png" alt="" loading="lazy"><p>Team photo goes here.</p></div>') + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sec__h"><h2>Roster</h2></div>' +
      (t.roster ? '<div class="tblwrap"><table class="tbl"><thead><tr><th>No.</th><th>Player</th></tr></thead><tbody>' + t.roster.map(function (r) { return '<tr><td class="num">' + (r[0] == null ? '' : r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">2025 roster as posted by the club in its team spotlight.</p>' :
        '<div class="empty empty--row"><p>The club has not posted this roster publicly. Once it does, names and numbers show here, and each coach can update the list from a phone.</p></div>') + '</div></section>' +
      (t.results ? '<section class="sec"><div class="wrap"><div class="sec__h"><h2>Results</h2></div><ul class="res">' + t.results.map(function (r) { return '<li><b>' + r[1] + '</b><div><strong>' + esc(r[2]) + '</strong><span>' + r[0] + '</span></div></li>'; }).join('') + '</ul><p class="fine">Results shown are highlights from the club\'s posted scoreboards.</p></div></section>' : '') +
      (t.events ? '<section class="sec' + (t.results ? ' sec--tight' : '') + '"><div class="wrap"><div class="sec__h"><h2>2025 tournaments</h2></div><ul class="res res--ev">' + t.events.map(function (e) { return '<li><div><strong>' + e[0] + '</strong><span>' + e[1] + ' · ' + e[2] + '</span></div></li>'; }).join('') + '</ul></div></section>' : '') +
      (sibs.length ? '<section class="sec sec--tight"><div class="wrap"><div class="agerow"><h3>More ' + t.age + 'U</h3><div class="agerow__teams">' + sibs.map(teamCard).join('') + '</div></div></div></section>' : '');
  };

  P.players = function () {
    return head('For college coaches', 'Players board', 'High school age Braves in one place: grad year, positions, measurables and a page for each player that a coach can open from a phone.') +
      '<section class="sec"><div class="wrap"><div class="empty empty--row"><p>The Braves do not publish their 15U to 18U rosters, so no real players are listed on this sample. The card below shows how each player would appear.</p></div>' +
      '<div class="pboard"><a class="pcard" href="player.html"><div class="pic pic--init" style="aspect-ratio:1/1"><span>SP</span></div><div><h3>Sample Player ' + smp() + '</h3><p>Class of 2029 · RHP / 3B · 16U</p><p class="fine">Tap to open the player page</p></div></a></div>' +
      '<div class="split split--top"><div><h2 class="h3">What the club already does</h2><p>College preparation and recruiting aids, seminars and showcases are offered throughout the year for players who want to keep playing past high school.</p><p>All 15U to 18U players are expected to make their high school teams, and seasons start after the high school regular season ends.</p></div><div><h2 class="h3">What this board adds</h2><ul class="ticks"><li>One link a player can send to any college coach</li><li>Filter by grad year and position</li><li>Coaches update measurables from a phone</li></ul></div></div></div></section>';
  };

  P.player = function () {
    var m = [['Height', '6 ft 0'], ['Bats / Throws', 'R / R'], ['Fastball', '82 mph'], ['60 yard', '7.2'], ['Exit velocity', '88 mph'], ['Pop time', 'n/a']];
    return '<section class="phead phead--team"><div class="wrap"><p class="kicker"><a href="players.html">Players board</a> / 16U</p><h1>Sample Player</h1><p class="lede">Class of 2029 · RHP / 3B ' + smp('Sample page, not a real player') + '</p></div></section>' + stripe() +
      '<section class="sec"><div class="wrap split"><div><div class="pic pic--init pic--tall" style="aspect-ratio:4/5"><span>SP</span></div><p class="cap">The club\'s own photo of the player goes here.</p></div><div><h2 class="h3">Measurables ' + smp() + '</h2><dl class="facts facts--2">' + m.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl><h2 class="h3">Team</h2><p>Bay State Braves 16U. Trains at DC Baseball Academy, Framingham, MA.</p><h2 class="h3">For college coaches</h2><p>To ask about a Braves player, contact the club office. Players\' own contact details are never shown.</p><div class="btns"><a class="btn btn--red" href="mailto:' + C.email + '">Email the club</a><a class="btn btn--ghost" href="' + tel(C.phone) + '">' + C.phone + '</a></div>' + sample('Every number on this page is made up to show the layout.') + '</div></div></section>';
  };

  P.alumni = function () {
    var col = [['Alex Ingram', 'Macalester College', 'Four year starting pitcher, All Conference First Team, pro ball in Prague and Beaucaire'], ['Jarrod Marchesi', 'Bentley University', 'Top 5 career leader in wins, saves and ERA'], ['Justyn Ainsworth', 'Worcester State University', ''], ["Colin O'Brien", 'Emerson College', 'Middle infielder and utility player'], ['Ben Kefalis', 'Eastern Nazarene College', '2013 to 2017'], ['Brian Rhone', 'Newbury College', 'Middle infielder']];
    return head('Past high school', 'Alumni and college', 'The Braves started in 2014, so the first Braves are now well into their college years.') +
      '<section class="sec"><div class="wrap"><div class="empty empty--row"><p>The club has not published a list of alumni or college commitments, and we will not guess at one. This page is ready for it: one clean card per player with photo, college and class.</p></div>' +
      '<div class="pboard"><div class="pcard"><div class="pic pic--init" style="aspect-ratio:1/1"><span>BB</span></div><div><h3>Player Name ' + smp() + '</h3><p>College · Class of 2027 · Position</p><p class="fine">How each alumni card will look</p></div></div></div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sec__h">' + kicker('They have been there') + '<h2>Where our coaches played</h2><p>Every one of these comes from the coach bios on the club\'s own staff page.</p></div><ul class="res res--ev">' + col.map(function (c) { return '<li><div><strong>' + esc(c[0]) + ' · ' + c[1] + '</strong>' + (c[2] ? '<span>' + c[2] + '</span>' : '') + '</div></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap narrow"><h2 class="h3">The path for 15U to 18U</h2><p>College preparation and recruiting aids, seminars and showcases are offered throughout the year for those players that want to continue playing past high school. Players are highly recommended to take part in strength training, and they have the chance to help coach our 9U to 14U teams in the spring.</p><div class="btns"><a class="btn btn--red" href="players.html">Players board</a><a class="btn btn--ghost" href="training.html">Training</a></div></div></section>';
  };

  P.schedule = function () {
    var withRes = D.teams.filter(function (t) { return t.results; });
    var cal = [['September and October', 'Fall ball practices or the Perfect Game Fall League for 9U to 14U'], ['November to March', 'Weekend skills clinics: pitching, hitting and fielding'], ['January', 'Team practices begin at DCBA, 90 minutes a week'], ['Early April', 'PG New England and MA League seasons begin'], ['Early June', '9U to 12U seasons end'], ['Mid to late June', '13U and 14U seasons end, tryouts begin'], ['Summer', '15U to 18U tournament season after high school ball']];
    return head('2026 to 2027', 'Schedule and results', 'Clinic and training dates are live from the club\'s registration page. Game schedules post here once the league releases them in the spring.') +
      '<section class="sec"><div class="wrap"><div class="sec__h"><h2>Coming up</h2></div><div class="ulist">' + upcoming() + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sec__h"><h2>The Braves year</h2></div><ol class="year">' + cal.map(function (c) { return '<li><b>' + c[0] + '</b><span>' + c[1] + '</span></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec" id="results"><div class="wrap"><div class="sec__h">' + kicker('Results') + '<h2>Titles and top finishes</h2></div><ul class="honors honors--wide">' + D.honors.map(function (h) { return '<li><b>' + h[0] + '</b><div><strong>' + h[1] + '</strong><span>' + h[2] + '</span></div></li>'; }).join('') + '</ul>' +
      '<div class="sec__h sec__h--sub"><h2>Scoreboard: May 17, 2025</h2><p>The last full weekend of scores the club posted.</p></div><div class="scores">' + withRes.map(function (t) { return '<a class="score" href="team.html?id=' + t.id + '"><h3>' + t.name + '</h3>' + t.results.map(function (r) { return '<p><b>' + r[1] + '</b><span>' + esc(r[2]) + '</span></p>'; }).join('') + '</a>'; }).join('') + '</div><p class="fine">Results shown are highlights from the club\'s own scoreboard graphics and posts.</p></div></section>';
  };

  P.tryouts = function () {
    return head('Earn your spot', 'Tryouts', 'Our tryouts are a chance to show the Braves coaching staff your skills and abilities as a baseball player and earn the opportunity to join one of our teams.') +
      '<section class="sec"><div class="wrap split split--top"><div><h2 class="h3">How it works</h2><ul class="ticks">' + D.tryoutRules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul><p>Can\'t make a listed date? Email <a href="mailto:' + C.email + '">' + C.email + '</a> to schedule a private tryout.</p></div><div>' + pic('img/photos/p108.webp', '4/3', 'Braves players arm in arm on the field', { full: true }) + '<p class="cap">Teams at each level: Elite, Majors (D1), AAA (D1A) and AA (D2).</p></div></div></section>' +
      '<section class="sec sec--navy" id="signup"><div class="wrap narrow"><div class="sec__h"><h2>Sign up for a tryout</h2><p>$25 per session.</p></div><form class="form sample-form" data-kind="tryout"><div class="step"><b>1</b><span>Pick a session</span></div><div class="opts">' + D.tryouts.map(function (t, i) { return '<label class="opt"><input type="radio" name="session" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span><strong>' + t.ages + '</strong><em>' + longDate(t.date) + ' · ' + t.time + '</em><em>' + t.where + '</em></span></label>'; }).join('') + '</div><p class="note note--lt">' + smp() + ' The club has not posted its next tryout dates. These dates only show how sign up works; the windows follow the club\'s own guide (9U to 12U in mid to late June, 13U and 14U in early July, 15U to 18U in mid to late August).</p><div class="step"><b>2</b><span>Player and parent</span></div>' + people() + '<div class="fgrid">' + field('Positions', 'pos', 'text', { optional: true }) + field('Current team or town', 'cur', 'text', { optional: true }) + '</div><button class="btn btn--red btn--full" type="submit">Hold my tryout spot</button></form></div></section>';
  };

  P.register = function () {
    return head('Returning and new Braves', 'Register', 'After tryouts and team recommendations, the club offers a roster spot. This is where a family would accept it.') +
      '<section class="sec"><div class="wrap narrow"><form class="form form--lt sample-form" data-kind="register"><div class="step"><b>1</b><span>Team</span></div><div class="fgrid">' + field('Age group for 2027', 'age', 'select', { options: ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'] }) + field('Offered team', 'team', 'select', { options: ['Elite', 'Red', 'White', 'Blue', 'Grey', 'Not sure yet'] }) + '</div><div class="step"><b>2</b><span>Player and parent</span></div>' + people() + '<div class="fgrid">' + field('Player date of birth', 'dob', 'date') + field('Jersey size', 'size', 'select', { options: ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'] }) + field('Anything the coaches should know', 'notes', 'textarea', { optional: true, wide: true }) + '</div><div class="step"><b>3</b><span>Fee</span></div><p class="note">The club does not post its season fee, so none is shown. On the live site a family would see the fee and payment plan for the team they were offered, then pay through the club\'s own processor. There are no card fields on this sample.</p><label class="chk"><input type="checkbox" required><span>I have read the team commitment and uniform details.</span></label><button class="btn btn--red btn--full" type="submit">Accept roster spot</button></form></div></section>';
  };

  P.clinics = function () {
    return head('November through March', 'Skills clinics', 'Weekend clinics for pitching, hitting, fielding and catching at DC Baseball Academy. An hour each, 8 to 12 players a group, two coaches on the floor.') +
      '<section class="sec"><div class="wrap split split--top"><div>' + pic('img/photos/holiday-flyer.webp', '2/1', 'Bay State Braves Holiday Clinics flyer, December 28, 29 and 30', { full: true, cls: 'pic--flyer' }) + '<p class="cap">Holiday Clinics: December 28, 29 and 30, 1:00 to 3:00 PM. Tap to see the club\'s flyer.</p></div><div><h2 class="h3">What is running now</h2><ul class="ticks"><li><strong>Holiday Clinics</strong> for 9U to 14U: $60 a day or $180 for all three</li><li><strong>Saturday and Sunday clinics</strong>, January 2 to February 7: $30 each</li><li><strong>Catching clinics</strong> for 10U to 16U led by Joe Napolitano, interim head coach at Framingham State: $40 each</li><li><strong>Advanced Pitching Program</strong>: <a href="training.html#bapp">see the 15 week plan</a></li></ul><p class="fine">Dates, times and prices are from the club\'s registration page, read December 24, 2026. No cleats inside DCBA.</p></div></div></section>' +
      '<section class="sec sec--navy" id="signup"><div class="wrap narrow"><div class="sec__h"><h2>Clinic sign up</h2><p>Pick an age group, tap the sessions you want, and see the total as you go.</p></div>' +
      '<form class="form sample-form" id="clinicForm" data-kind="clinic"><div class="step"><b>1</b><span>Player\'s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.clinicAges.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Tap your sessions</span></div><div id="clinicList"></div>' +
      '<div class="total" id="clinicTotal" aria-live="polite"><span>No sessions picked yet</span><b>$0</b></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div>' + people() + '<button class="btn btn--red btn--full" type="submit">Reserve these sessions</button></form></div></section>';
  };

  P.training = function () {
    var inst = ['No preference', 'Alex Ingram', 'Brian Rhone', 'Chris Panell', 'Justyn Ainsworth', "Colin O'Brien"];
    var opts = D.lessons.concat(D.bapp.filter(function (b) { return b.price; }).map(function (b) { return { id: b.id, name: 'Advanced Pitching: ' + b.name + ' (' + b.sessions + ' sessions)', price: b.price, once: true }; }));
    return head('DC Baseball Academy', 'Lessons, pitching program and cages', 'Practice with a purpose. Every DCBA instructor played baseball at the collegiate or professional level.') +
      '<section class="sec"><div class="wrap split split--top"><div><h2 class="h3">Private and semi-private lessons</h2><div class="tblwrap"><table class="tbl tbl--price"><thead><tr><th>Lesson</th><th>Rate</th><th>Braves rate</th></tr></thead><tbody><tr><td>30 minutes, 1 player</td><td>$50</td><td>$45</td></tr><tr><td>60 minutes, 1 player</td><td>$90</td><td>$80</td></tr><tr><td>60 minutes, 2 players</td><td>$100</td><td>Call or email</td></tr><tr><td>60 minutes, 3 players</td><td>$130</td><td>Call or email</td></tr><tr><td>60 minutes, 4 players</td><td>$155</td><td>Call or email</td></tr></tbody></table></div><h2 class="h3">Cage rental</h2><div class="tblwrap"><table class="tbl tbl--price"><tbody><tr><td>1 batting cage</td><td>$50 an hour</td></tr><tr><td>2 batting cages</td><td>$100 an hour</td></tr><tr><td>Entire floor</td><td>Call or email</td></tr></tbody></table></div><p class="fine">Arrive 5 minutes early. Sneakers only, no cleats. Bring water and your own glove, bat and helmet. 24 hours notice is required to cancel or reschedule.</p></div>' +
      '<div>' + pic('img/photos/cages1.webp', '3/2', 'A batting cage with a pitching mound at DC Baseball Academy', { full: true }) + '<p class="cap">Each cage has a tee, a mound, a cart of baseballs and an L-screen.</p><h2 class="h3">Coach Alex\'s drills and skills</h2><p>The club\'s at home drill list for players:</p><ul class="chips">' + D.drills.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec sec--sky" id="bapp"><div class="wrap"><div class="sec__h">' + kicker('BAPP') + '<h2>Braves Advanced Pitching Program</h2><p>A 15 week course in three five week blocks, built to have pitchers ready for high school tryouts in March.</p></div><div class="blocks">' + D.bapp.map(function (b, i) { return '<article class="block"><b>Block ' + (i + 1) + '</b><h3>' + b.name + '</h3><p class="when">' + b.when + '</p><p>' + b.text + '</p>' + (b.price ? '<p class="price">' + money(b.price) + ' <span>' + b.sessions + ' sessions</span></p>' : '<p class="price price--off">Complete</p>') + '</article>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--navy" id="signup"><div class="wrap narrow"><div class="sec__h"><h2>Book a lesson, a cage or a pitching block</h2></div><form class="form sample-form" id="lessonForm" data-kind="lesson"><div class="step"><b>1</b><span>What do you want to book?</span></div><div class="opts">' + opts.map(function (l, i) { return '<label class="opt"><input type="radio" name="svc" value="' + i + '"' + (i === 0 ? ' checked' : '') + ' data-price="' + l.price + '" data-braves="' + (l.braves || '') + '" data-once="' + (l.once ? 1 : '') + '"><span><strong>' + esc(l.name) + '</strong><em>' + money(l.price) + (l.braves ? ' · Braves players ' + money(l.braves) : '') + '</em></span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Details</span></div><label class="chk chk--lt"><input type="checkbox" id="isBrave"><span>The player is on a Braves team</span></label><div class="qty" id="qtyRow"><span>How many sessions</span><div><button type="button" data-q="-1" aria-label="One fewer">−</button><output id="qty">1</output><button type="button" data-q="1" aria-label="One more">+</button></div></div><div class="fgrid">' + field('Instructor', 'inst', 'select', { options: inst }) + field('Best days and times', 'when', 'text', { optional: true }) + '</div>' +
      '<div class="total" id="lessonTotal" aria-live="polite"><span>1 session</span><b>$50</b></div><div class="step"><b>3</b><span>Player and parent</span></div>' + people() + '<button class="btn btn--red btn--full" type="submit">Request this time</button></form></div></section>';
  };

  P.facility = function () {
    return head('Home of the Braves', 'DC Baseball Academy', 'Our indoor home in the historic Saxonville Mills in Framingham, with more than 18,000 square feet of cage space for lessons, practices and rentals.') +
      '<section class="sec"><div class="wrap gal gal--2">' + pic('img/photos/cages2.webp', '3/2', 'Row of batting cages inside DC Baseball Academy', { full: true }) + pic('img/photos/cages1.webp', '3/2', 'Batting cage with a pitching mound and HitTrax screen', { full: true }) + '</div></section>' +
      '<section class="sec sec--sky"><div class="wrap split split--top"><div><h2 class="h3">Inside</h2><ul class="ticks"><li>6 oversized batting cages and a throwing tunnel</li><li>Every cage has a tee, a mound, a cart of baseballs and an L-screen</li><li>HitTrax</li><li>Two Hack Attack pitching machines</li><li>Pocket Radars, plyo balls, bands, medicine balls and more training aids</li></ul></div><div><h2 class="h3">Upstairs: Kessler Sports Performance</h2><p>Owned and operated by Tyler Kessler, who has worked with Braves players for four years. KSP opened at DCBA in spring 2026 and offers private and small group training, with a personal program for every athlete.</p><p>KSP also runs Return to Sport and Activity, a program for athletes coming back from an injury or physical therapy.</p><img class="plogo" src="img/brand/ksp.webp" alt="Kessler Sports Performance" loading="lazy"></div></div></section>' +
      '<section class="sec"><div class="wrap split split--top"><div><h2 class="h3">Find us</h2><p>' + C.address.join('<br>') + '</p><p>Scheduling: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p><div class="btns"><a class="btn btn--red" href="https://www.google.com/maps/search/?api=1&query=10+Central+Street+Framingham+MA+01701" target="_blank" rel="noopener">Open in Maps</a><a class="btn btn--ghost" href="training.html">Lessons and cage rental</a></div></div><div><h2 class="h3">Where we play</h2><p>The Braves play their home games in Sudbury, Wayland and Wellesley.</p><ul class="res res--ev">' + D.fields.slice(0, 5).map(function (f) { return '<li><div><strong>' + f[0] + '</strong><span>' + f[1] + '</span></div></li>'; }).join('') + '</ul></div></div></section>';
  };

  P.coaches = function () {
    return head('Staff', 'Coaches', 'As a member of the Braves, your child will come to know all of our coaching staff through fall and winter practices.') +
      '<section class="sec"><div class="wrap sgrid">' + D.staff.map(function (s) { return staffCard(s, true); }).join('') + '</div></section>';
  };

  P.about = function () {
    return head('Since 2014', 'Dedicated to helping players realize their potential', 'Here at the Braves we prioritize player development with a staff of professional coaches who are committed to each and every one of our players.') +
      '<section class="sec"><div class="wrap split"><div><h2>The Braves development process</h2><ul class="ticks"><li>Reasonably sized rosters, so players get many more reps in practices and in games.</li><li>Teaching the game in a way that lets a player build on each year, with the goal of playing high school baseball and beyond.</li><li>A coaching and administrative staff you can communicate with directly and openly.</li></ul></div><div>' + pic('img/photos/mound.webp', '4/3', 'A Braves catcher and infielders meet on the mound', { full: true }) + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap split split--rev"><div>' + pic('img/photos/plate.webp', '4/3', 'Braves players greet a teammate at home plate', { full: true }) + '</div><div><h2>Creating a Braves community</h2><ul class="ticks"><li>Your child will come to know all of our coaching staff through fall and winter practices.</li><li>That allows for interpersonal growth and a feeling of belonging that we find is lacking in some other organizations.</li><li>Constant communication lets us encourage our players to play multiple sports and town baseball in the spring.</li></ul></div></div></section>' +
      '<section class="sec"><div class="wrap split split--top"><div><h2 class="h3">How it started</h2><p>Evan Zides started the Braves in 2014. In that time the program has grown from two teams to twenty teams in 2025. Evan also owns DC Baseball Academy, where every Braves team trains.</p><div class="btns"><a class="btn btn--red" href="coaches.html">Meet the coaches</a><a class="btn btn--ghost" href="faq.html">Questions</a></div></div><div><h2 class="h3">Partners</h2><p><strong>Wilson Sporting Goods</strong> and the Braves have been partnered since 2021. Braves players get top tier uniforms and protective gear from Wilson, Louisville Slugger, DeMarini and EvoShield, plus an ongoing 20% discount at the Wilson team shop.</p><img class="plogo plogo--wide" src="img/brand/wilson.webp" alt="Wilson, EvoShield, DeMarini and Louisville Slugger" loading="lazy"></div></div></section>';
  };

  P.photos = function () {
    return head('From the club\'s own pages', 'Photos', 'Braves teams from 2024 and 2025. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="masonry">' + D.gallery.map(function (i) { return natural('img/photos/p' + i + '.webp', 'Bay State Braves photo'); }).join('') + '</div></div></section>';
  };

  P.news = function () {
    return head('Around the program', 'News') + '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) {
      return '<article class="post" id="' + n.id + '"><time>' + longDate(n.date) + '</time><h2>' + n.title + '</h2>' + (n.logo ? '<img class="plogo" src="' + n.img + '" alt="" loading="lazy">' : natural(n.img, n.title)) + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') + (n.link ? '<p class="more more--l"><a href="' + n.link[0] + '">' + n.link[1] + '</a></p>' : '') + '</article>';
    }).join('') + '<p class="fine">News items are written from the club\'s own website and Facebook posts.</p></div></section>';
  };

  P.faq = function () {
    return head('Braves and club baseball', 'Questions') + '<section class="sec"><div class="wrap narrow">' + D.faq.map(function (f, i) { return '<details class="qa"' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '<div class="btns"><a class="btn btn--red" href="contact.html">Ask us something else</a></div></div></section>';
  };

  P.contact = function () {
    return head('Learn more about the Braves', 'Contact') +
      '<section class="sec"><div class="wrap split split--top"><div><div class="reach"><a href="' + tel(C.phone) + '"><span>Call the office</span><b>' + C.phone + '</b></a><a href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b></a><a href="https://www.google.com/maps/search/?api=1&query=10+Central+Street+Framingham+MA+01701" target="_blank" rel="noopener"><span>Visit</span><b>10 Central Street, Framingham, MA 01701</b></a></div><p><strong>Evan Zides</strong>, Owner<br><strong>Alex Ingram</strong>, Director of Operations</p><p class="social"><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.shop + '" target="_blank" rel="noopener">Team shop</a></p></div>' +
      '<form class="form form--lt sample-form" data-kind="contact"><div class="fgrid">' + field('Your name', 'n', 'text', { ac: 'name' }) + field('Mobile', 'p', 'tel', { ac: 'tel', mode: 'tel', optional: true }) + field('Email', 'e', 'email', { ac: 'email', wide: true }) + field('Player age group', 'a', 'select', { options: ['9U', '10U', '11U', '12U', '13U', '14U', '15U to 18U', 'Not about a player'] }) + field('Message', 'm', 'textarea', { wide: true }) + '</div><button class="btn btn--red btn--full" type="submit">Send</button></form></div></section>';
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><img alt=""><p></p></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); });

  /* lightbox */
  var lb = document.getElementById('lb');
  function openLb(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lb.querySelector('img').removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); } else if (!lb.hidden && e.target.closest('#lb')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); } });

  /* clinic picker */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var list = document.getElementById('clinicList'), tot = document.getElementById('clinicTotal'), picked = {};
    var drawClinics = function () {
      var age = +cf.querySelector('input[name=c_age]:checked').value; picked = {};
      var ps = D.programs.filter(function (p) { return p.ages.indexOf(age) > -1; });
      list.innerHTML = ps.map(function (p) {
        return '<fieldset class="prog"><legend><strong>' + p.name + '</strong><em>' + p.time + ' · ' + money(p.price) + ' each' + (p.pack ? ' · all ' + p.pack[0] + ' for ' + money(p.pack[1]) : '') + '</em></legend>' + (p.note ? '<p>' + p.note + '</p>' : '') + '<div class="dates">' + p.dates.map(function (d) { var x = dt(d); return '<label><input type="checkbox" value="' + p.id + '|' + d + '"><span><i>' + DAY[x.getDay()] + '</i><b>' + MON[x.getMonth()] + ' ' + x.getDate() + '</b></span></label>'; }).join('') + '</div></fieldset>';
      }).join('');
      sum();
    };
    var sum = function () {
      var n = 0, cost = 0, names = [];
      list.querySelectorAll('input:checked').forEach(function (i) { var a = i.value.split('|'), p = D.programs.filter(function (x) { return x.id === a[0]; })[0]; n++; cost += p.price; names.push(p.name.split(',')[0] + ' ' + shortDate(a[1])); });
      picked = { n: n, cost: cost, names: names };
      tot.innerHTML = '<span>' + (n ? n + ' session' + (n > 1 ? 's' : '') + ' picked' : 'No sessions picked yet') + '</span><b>' + money(cost) + '</b>';
      tot.classList.toggle('total--on', n > 0);
    };
    cf.addEventListener('change', function (e) { if (e.target.name === 'c_age') drawClinics(); else if (e.target.type === 'checkbox') sum(); });
    cf._check = function () { if (!picked.n) { tot.innerHTML = '<span>Tap at least one session above</span><b>$0</b>'; tot.scrollIntoView({ block: 'center' }); return false; } return true; };
    cf._lines = function () { return [picked.n + ' session' + (picked.n > 1 ? 's' : '') + ' for ' + D.clinicAges[+cf.querySelector('input[name=c_age]:checked').value] + ': ' + picked.names.join(', ') + '.', 'Total: ' + money(picked.cost) + '.']; };
    drawClinics();
  }

  /* lesson picker */
  var lf = document.getElementById('lessonForm');
  if (lf) {
    var q = 1, lt = document.getElementById('lessonTotal'), qo = document.getElementById('qty'), qr = document.getElementById('qtyRow'), lsum = {};
    var calc = function () {
      var r = lf.querySelector('input[name=svc]:checked'), brave = document.getElementById('isBrave').checked, once = !!r.getAttribute('data-once');
      var price = brave && r.getAttribute('data-braves') ? +r.getAttribute('data-braves') : +r.getAttribute('data-price'), n = once ? 1 : q;
      qr.hidden = once; qo.textContent = q;
      lsum = { name: r.parentNode.querySelector('strong').textContent, n: n, cost: price * n };
      lt.innerHTML = '<span>' + (once ? 'Full block' : n + ' session' + (n > 1 ? 's' : '') + ' at ' + money(price)) + '</span><b>' + money(price * n) + '</b>'; lt.classList.add('total--on');
    };
    lf.addEventListener('change', calc);
    lf.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) { q = Math.max(1, Math.min(10, q + (+b.getAttribute('data-q')))); calc(); } });
    lf._lines = function () { return [lsum.name + (lsum.n > 1 ? ', ' + lsum.n + ' sessions' : '') + '.', 'Total: ' + money(lsum.cost) + '. The office confirms the time with you.']; };
    calc();
  }

  /* every form is a sample */
  document.querySelectorAll('.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f._check && !f._check()) return;
      var kind = f.getAttribute('data-kind'), first = (f.querySelector('[name=pf]') || f.querySelector('[name=n]') || {}).value || '', title, lines = f._lines ? f._lines() : [];
      if (kind === 'tryout') { var t = D.tryouts[+f.querySelector('input[name=session]:checked').value]; title = 'Tryout spot held for ' + first; lines = [t.ages + ' on ' + longDate(t.date) + ' at ' + t.time + ', ' + t.where + '.', 'Bring $25, your gear and water. No cleats inside DCBA.']; }
      else if (kind === 'clinic') title = 'Sessions reserved for ' + first;
      else if (kind === 'lesson') title = 'Request received for ' + first;
      else if (kind === 'register') { title = 'Roster spot accepted for ' + first; lines = ['The club would follow up with uniform sizing and the practice schedule.']; }
      else { title = 'Thanks, ' + first; lines = ['The office would reply to your message here.']; }
      var box = document.createElement('div'); box.innerHTML = done(esc(title), lines.map(esc));
      f.parentNode.replaceChild(box.firstChild, f);
      var d = document.querySelector('.done'); if (d) d.scrollIntoView({ block: 'center' });
    });
  });

  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();
