/* Missouri Bulls sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MOB, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], KEY = 'mobulls_';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function sget(k) { try { return localStorage.getItem(KEY + k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(KEY + k, v); } catch (e) { } }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function sdate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function ldate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  /* Photo box: holds the picture's own shape so nothing is cut. Very tall pictures sit inside a 1.15 box. */
  function ph(key, alt, cls, noZoom) {
    var d = D.dim[key] || [4, 3], r = d[0] / d[1], tall = r < 1.15;
    return '<figure class="ph' + (tall ? ' ph--fit' : '') + ' ' + (cls || '') + '" style="aspect-ratio:' + (tall ? '1.15' : d[0] + '/' + d[1]) + '"' + (noZoom ? '' : ' data-full="img/' + key + '.webp" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"') + '><img src="img/' + key + '.webp" alt="' + esc(alt || '') + '" loading="lazy"></figure>';
  }
  function stripe() { return '<div class="stripe" aria-hidden="true"></div>'; }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function medal(m) { return m === 1 ? '<span class="tag tag--1">Champions</span>' : m === 2 ? '<span class="tag tag--2">Finalists</span>' : ''; }

  var sport = qs('s') || sget('sport') || 'b'; if (sport !== 's') sport = 'b'; if (qs('s')) sset('sport', sport);
  document.body.classList.toggle('is-sb', sport === 's');

  var NAV = [['index.html', 'Home', 'home'], ['teams.html', 'Teams', 'teams'], ['schedule.html', 'Schedule and Results', 'schedule'], ['tryouts.html', 'Tryouts', 'tryouts'], ['camps.html', 'Camps and Training', 'camps'], ['facility.html', 'The Dugout', 'facility'], ['players.html', 'Players', 'players'], ['alumni.html', 'Alumni', 'alumni'], ['coaches.html', 'Coaches and About', 'coaches'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['contact.html', 'Contact', 'contact']];
  function sw() { return '<div class="sw" role="group" aria-label="Choose a sport"><button type="button" data-sport="b" class="' + (sport === 'b' ? 'on' : '') + '" aria-pressed="' + (sport === 'b') + '">Baseball</button><button type="button" data-sport="s" class="' + (sport === 's' ? 'on' : '') + '" aria-pressed="' + (sport === 's') + '">Softball</button></div>'; }
  function header() {
    var cur = { team: 'teams', player: 'players', register: 'tryouts' }[page] || page;
    return '<header class="top"><div class="top__in"><a class="brand" href="index.html" aria-label="Missouri Bulls home"><img src="img/logo.png" alt="Missouri Bulls MB logo" width="64" height="64"><span><b>Missouri Bulls</b><i>Baseball and Softball</i></span></a>' + sw() +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i></i><i></i><i></i></button></div>' +
      '<nav id="nav" class="nav" aria-label="Main"><div class="nav__in">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === cur ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="nav__cta" href="register.html">Register</a></div></nav></header>';
  }
  function footer() {
    return '<footer class="foot">' + stripe() + '<div class="foot__in"><div class="foot__brand"><img src="img/logo.png" alt="" width="54" height="54"><div><b>' + C.name + '</b><span>' + C.city + ' · Since ' + C.founded + '</span></div></div>' +
      '<p class="foot__links"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.fb + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.ig + '" rel="noopener" target="_blank">Instagram</a><a href="' + C.x + '" rel="noopener" target="_blank">X</a><a href="' + C.gear + '" rel="noopener" target="_blank">Bulls Gear</a></p>' +
      '<p class="foot__note">Sample site built for ' + C.name + ' by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function head(k, h, sub) { return '<section class="phead"><div class="wrap">' + kick(k) + '<h1>' + h + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div></section>'; }
  function sbTeams() { return D.teams.filter(function (t) { return t.sp === sport; }); }
  function teamCard(t) {
    var wins = t.r.filter(function (r) { return r[3] === 1; }).length, top = t.r.filter(function (r) { return r[3]; }).slice(-1)[0];
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + (t.p.length ? ph('t/' + t.p[0], 'Missouri Bulls ' + t.name, '', 1) : '<div class="tcard__none"><img src="img/logo.png" alt="" loading="lazy"></div>') +
      '<div class="tcard__b"><h3>' + t.name + '</h3><p>' + (t.record ? '<b>' + t.record + '</b> ' : '') + (wins ? wins + (wins > 1 ? ' tournament wins' : ' tournament win') : top ? top[1].split(',')[0] : t.se === 27 ? 'Fall 2026' : '2026 season') + '</p><span class="go">Team page</span></div></a>';
  }
  var P = {};

  P.home = function () {
    var sb = sport === 's', heroKey = sb ? 't/44' : 't/62', t26 = D.teams.filter(function (t) { return t.se === 26; });
    var titles = 0; t26.forEach(function (t) { t.r.forEach(function (r) { if (r[3] === 1) titles++; }); });
    var feats = (sb ? ['sb-12u', 'f-sb-14u', 'sb-14u'] : ['18u', '16u-red', '13u-red', '12u-blue', 'f-11u-red', '10u-red']).map(team);
    var news = D.news.filter(function (n) { return sb ? n.sp === 's' || !n.img : n.sp !== 's'; }).slice(0, 3);
    return '<section class="hero"><div class="hero__pic">' + ph(heroKey, sb ? 'Missouri Bulls 14u Blue softball with their finalist rings' : 'The 18u Missouri Bulls, 2026 Babe Ruth Regional Champions', '', 0).replace('loading="lazy"', 'fetchpriority="high"') + '</div>' +
      '<div class="hero__txt"><div class="wrap">' + kick(C.city + ' · Since ' + C.founded) + '<h1>' + (sb ? 'Bulls <em>Softball</em>' : 'Missouri <em>Bulls</em>') + '</h1>' +
      '<p class="lede">' + (sb ? 'Softball teams for Southeast Missouri girls, training all winter at The Dugout. The 12u Bulls won the GameTime July Blast in 2026.' : '27 teams, ages 7u to 18u. The 18u Bulls went 27-6 in 2026 and played in the Babe Ruth World Series.') + '</p>' +
      '<div class="btns"><a class="btn" href="tryouts.html">Tryouts and fees</a><a class="btn btn--line" href="teams.html">' + (sb ? 'Softball teams' : 'All teams') + '</a></div>' +
      '<p class="hero__cap">' + (sb ? 'Pictured: 14u Blue softball, 2nd place at Forever on the Field, Poplar Bluff, September 2026.' : 'Pictured: the 18u Bulls, 2026 Babe Ruth Regional Champions.') + '</p></div></div></section>' +
      '<section class="facts"><div class="wrap facts__g"><div><b>27</b><span>teams, 7u to 18u, baseball and softball</span></div><div><b>27-6</b><span>18u record in 2026, with state and regional titles</span></div><div><b>' + titles + '</b><span>tournament titles the club posted in 2026</span></div><div><b>' + (D.alumni.length + D.class2026.length) + '</b><span>college commitments listed since 2011</span></div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick(sb ? 'Softball' : 'Baseball') + '<div class="sec__h"><h2>' + (sb ? 'The softball side' : 'Teams and results') + '</h2><a class="more" href="teams.html">Every team</a></div><div class="tgrid">' + feats.map(teamCard).join('') + '</div>' +
      '<div class="other"><p>' + (sb ? 'Looking for the baseball side?' : 'Looking for Bulls softball?') + '</p><button type="button" class="btn btn--line" data-sport="' + (sb ? 'b' : 's') + '">' + (sb ? 'Switch to baseball' : 'Switch to softball') + '</button></div></div></section>' +
      '<section class="sec sec--blue"><div class="wrap split"><div>' + kick('Our home facility') + '<h2>The Dugout</h2><p>' + D.dugout.about + '</p><p class="mut">' + D.places[0].addr + '</p><div class="btns"><a class="btn btn--ink" href="camps.html">Camps and training</a><a class="btn btn--line" href="facility.html">See the facility</a></div></div><div>' + ph('dugout/cages2', 'Batting cages inside The Dugout') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Coming up at The Dugout') + '<div class="sec__h"><h2>Christmas break camps</h2><a class="more" href="camps.html">Sign up</a></div><div class="up">' + D.camps[0].sessions.map(function (s) { return '<a class="up__i" href="camps.html">' + tile(s.d) + '<div><b>' + s.t + '</b><span>' + s.time + ' · ' + money(D.camps[0].price) + '</span></div></a>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--ink"><div class="wrap split split--rev"><div class="feat">' + acard('Rylan Mills', 'Milwaukee Brewers, 18th round, 2025', 2025, 'mills', 'Oran HS and Southeast Missouri State') + '</div><div>' + kick('Next level') + '<h2>From the Bulls to college and pro ball</h2><p>Four Missouri Bulls have been drafted, from Adam Grantham in 2012 to Rylan Mills, taken by the Milwaukee Brewers in the 18th round in 2025. Kameron Misner went 35th overall to the Miami Marlins in 2019. Seven 2026 seniors have announced college plans.</p><div class="btns"><a class="btn" href="alumni.html">Alumni and commitments</a><a class="btn btn--line btn--onink" href="players.html">Players board</a></div></div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('From the club') + '<div class="sec__h"><h2>News</h2><a class="more" href="news.html">All news</a></div><div class="ngrid">' + news.map(newsCard).join('') + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('What is expected from our Missouri Bulls') + '<ol class="expect">' + C.expected.slice(0, 4).map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ol><a class="more" href="coaches.html">Read all ten</a></div></section>';
  };
  function newsCard(n) { return '<article class="ncard">' + (n.img ? ph(n.img, n.t) : '') + '<div class="ncard__b"><time>' + ldate(n.d) + '</time><h3>' + n.t + '</h3><p>' + n.x + '</p></div></article>'; }

  P.teams = function () {
    var list = sbTeams(), ages = [];
    function block(se, title, note) {
      var l = list.filter(function (t) { return t.se === se; }); if (!l.length) return '';
      var by = {}; l.forEach(function (t) { (by[t.age] = by[t.age] || []).push(t); });
      return '<section class="sec"><div class="wrap">' + kick(note) + '<h2>' + title + '</h2>' + Object.keys(by).sort(function (a, b) { return parseInt(b) - parseInt(a); }).map(function (a) { return '<div class="agerow"><h3 class="agerow__h">' + a + '</h3><div class="tgrid">' + by[a].map(teamCard).join('') + '</div></div>'; }).join('') + '</div></section>';
    }
    return head(sport === 's' ? 'Softball' : 'Baseball', sport === 's' ? 'Softball teams' : 'Baseball teams', 'The club says it is made up of 27 teams, ages 7u to 18u. Every team below is one the club named in its own posts, with the results it shared.') +
      '<div class="wrap">' + sw().replace('class="sw"', 'class="sw sw--big"') + '</div>' +
      block(27, 'Fall 2026', 'The start of the 2027 season') + block(26, '2026 season', 'Spring and summer') +
      (sport === 'b' ? '<section class="sec sec--mist"><div class="wrap"><p class="mut">The club also fields 15u and 17u teams (see the fee table on the <a href="tryouts.html">Tryouts page</a>). Their 2026 results were not posted, so they are not listed here yet.</p></div></section>' : '<section class="sec sec--mist"><div class="wrap"><p class="mut">Softball tryouts in July 2026 covered 10u, 12u, 14u and 16u. Teams appear here once the club posts them.</p></div></section>');
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], sb = t.sp === 's';
    var res = t.r.slice().sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
    var h = '<section class="phead phead--team"><div class="wrap"><a class="back" href="teams.html">All teams</a>' + kick((sb ? 'Softball' : 'Baseball') + ' · ' + (t.se === 27 ? 'Fall 2026' : '2026 season')) + '<h1>Missouri Bulls ' + t.name + '</h1>' + (t.record ? '<p class="rec"><b>' + t.record + '</b><span>' + (t.se === 27 ? 'in GMB fall tournaments' : 'summer 2026') + '</span></p>' : '') + (t.coach ? '<p class="lede">Coaches: ' + t.coach + '</p>' : '') + '</div></section>';
    if (t.p.length) h += '<div class="wrap team__hero">' + ph('t/' + t.p[0], 'Missouri Bulls ' + t.name) + '</div>';
    h += '<section class="sec"><div class="wrap team__g"><div>';
    if (t.blurb) h += '<blockquote class="quote">' + t.blurb + '<cite>From the club\'s season post</cite></blockquote>';
    if (res.length) h += '<h2>Results</h2><ul class="rlist">' + res.map(function (r) { return '<li>' + tile(r[0]) + '<div><b>' + r[1] + '</b>' + (r[2] ? '<span>' + r[2] + '</span>' : '') + medal(r[3]) + '</div></li>'; }).join('') + '</ul>';
    if (t.games) h += '<h2>Game scores</h2>' + t.games.map(function (g) { return '<div class="gbox"><h3>' + g[1] + '<span>' + ldate(g[0]) + '</span></h3><ul>' + g[2].map(function (x) { return '<li class="' + (x[0] === 'W' ? 'w' : 'l') + '"><i>' + x[0] + '</i><b>' + x[1] + ' to ' + x[2] + '</b><span>' + (x[3] ? 'vs ' + x[3] : '') + '</span></li>'; }).join('') + '</ul></div>'; }).join('') + '<p class="src">Scores from the team\'s public Greater Midwest Baseball page.</p>';
    h += '</div><div><h2>Roster</h2>';
    if (t.roster) h += '<table class="rost"><thead><tr><th>#</th><th>Player</th><th>Pos</th></tr></thead><tbody>' + t.roster.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td><td>' + p[2] + '</td></tr>'; }).join('') + '</tbody></table><p class="src">Fall 2026 roster from the team\'s public GMB page. First name and last initial only.</p>';
    else h += '<div class="ready"><p>The club has not published this roster. This is where it goes: number, name, position and grad year, updated by the coach from a phone.</p>' + (t.hs ? '<a class="more" href="player.html">See a sample player page</a>' : '') + '</div>';
    h += '<div class="cta"><h3>Want to play for the ' + t.age + ' Bulls?</h3><p>Contact Todd Pennington, Missouri Bulls Director.</p><div class="btns"><a class="btn" href="tryouts.html">Tryouts and fees</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></div></div></section>';
    if (t.p.length > 1) h += '<section class="sec sec--mist"><div class="wrap"><h2>More from the season</h2><div class="pgrid">' + t.p.slice(1).map(function (p) { return ph('t/' + p, 'Missouri Bulls ' + t.name); }).join('') + '</div></div></section>';
    return h;
  };

  function acard(name, col, yr, key, hs) {
    return '<div class="acard">' + (key ? '<figure class="acard__p" data-full="img/alumni/' + key + '-full.webp" tabindex="0" role="button" aria-label="Open the original photo of ' + esc(name) + '"><img src="img/alumni/' + key + '.webp" alt="' + esc(name) + '" loading="lazy"></figure>' : '<div class="acard__p acard__p--i" aria-hidden="true">' + initials(name) + '</div>') +
      '<div class="acard__b"><b>' + name + '</b><span>' + col + '</span><i>' + (hs ? hs + ' · ' : '') + 'Class of ' + yr + '</i></div></div>';
  }
  P.players = function () {
    var s = D.sample.player;
    return head('High school ages', 'Players board', 'For college coaches. The Bulls high school program gives the top amateur talent in Southeast Missouri exposure to collegiate and professional scouts.') +
      '<section class="sec"><div class="wrap">' + kick('Class of 2026') + '<h2>Seniors who announced college plans</h2><div class="agrid">' + D.class2026.map(function (p) { return acard(p[0], p[1], 2026, p[2]); }).join('') + '</div><p class="src">From the club\'s own announcements, April to August 2026.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('Classes of 2027, 2028 and 2029') + '<h2>Player profiles</h2><p class="lede">The club has not published its high school rosters, so no player is listed here. Each Bulls player would get a page like this one, built from what the family and coach choose to share.</p>' +
      '<a class="pcard" href="player.html"><div class="pcard__n">' + s.num + '</div><div><b>' + s.name + ' ' + smp() + '</b><span>' + s.pos + ' · Class of ' + s.grad + ' · ' + s.team + '</span></div><span class="go">Open profile</span></a>' +
      '<div class="cta cta--row"><div><h3>College coaches</h3><p>Your input is of tremendous value as we continue to develop our athletes and our program. Call or email Todd Pennington, Director.</p></div><div class="btns"><a class="btn" href="' + tel(C.phone) + '">' + C.phone + '</a><a class="btn btn--line" href="contact.html">Contact the staff</a></div></div></div></section>';
  };
  P.player = function () {
    var s = D.sample.player;
    return '<section class="phead"><div class="wrap"><a class="back" href="players.html">Players board</a>' + kick('Recruiting profile · ' + smp('Sample page, every detail is made up')) + '<div class="prof"><div class="prof__n">' + s.num + '</div><div><h1>' + s.name + '</h1><p class="lede">' + s.pos + ' · Class of ' + s.grad + ' · Bats/Throws ' + s.bt + '</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap team__g"><div><h2>Measurables ' + smp() + '</h2><table class="rost"><tbody>' + [['Height', s.ht], ['Weight', s.wt + ' lbs']].concat(s.meas).map(function (m) { return '<tr><td>' + m[0] + '</td><td><b>' + m[1] + '</b></td></tr>'; }).join('') + '</tbody></table><h2>Summer team</h2><p>Missouri Bulls ' + s.team + ' ' + smp() + '</p><h2>School</h2><p>' + s.school + ' ' + smp() + '</p></div>' +
      '<div><div class="ready"><p>' + s.notes + '</p><p>A real profile can carry a photo, HitTrax numbers from The Dugout, a schedule of where the player is playing next, and a note from the coach.</p></div><div class="cta"><h3>Ask about a Bulls player</h3><p>Todd Pennington, Director</p><div class="btns"><a class="btn" href="' + tel(C.phone) + '">' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">Email</a></div></div></div></div></section>';
  };

  P.alumni = function () {
    var yrs = {}; D.alumni.forEach(function (a) { (yrs[a[0]] = yrs[a[0]] || []).push(a); });
    return head('Next level', 'Alumni and college commitments', D.alumni.length + D.class2026.length + ' college commitments since 2011, and four players drafted.') +
      '<section class="sec sec--ink"><div class="wrap">' + kick('Drafted') + '<h2>Missouri Bulls in the MLB Draft</h2><div class="dgrid">' + D.drafted.map(function (d) { return '<div class="dcard"><b>' + d[0] + '</b><span>' + d[2] + '</span><i>' + d[3] + '</i><em>' + d[1] + '</em></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Class of 2026') + '<h2>This year\'s commitments</h2><div class="agrid">' + D.class2026.map(function (p) { return acard(p[0], p[1], 2026, p[2]); }).join('') + '</div><p class="src">From the club\'s announcements, April to August 2026. Tap a photo to see the original.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('2011 to 2025') + '<h2>Every class</h2><label class="find"><span>Find a player, high school or college</span><input type="search" id="afind" placeholder="Start typing" autocomplete="off"></label><div id="alist">' +
      Object.keys(yrs).sort().reverse().map(function (y, i) { return '<details class="yr"' + (i < 2 ? ' open' : '') + '><summary><b>Class of ' + y + '</b><span>' + yrs[y].length + ' players</span></summary><div class="agrid">' + yrs[y].map(function (a) { return acard(a[1], a[3], a[0], D.alumniPics[a[1]], a[2]); }).join('') + '</div></details>'; }).join('') + '</div><p class="src">Names, high schools and colleges as listed on the club\'s Alumni page.</p></div></section>';
  };

  P.schedule = function () {
    var up = [];
    D.camps[0].sessions.forEach(function (s) { up.push([s.d, 'Christmas Break Camp: ' + s.t, s.time + ' · The Dugout', 'camps.html']); });
    up.push(['2027-01-04', 'HitTrax Winter Hitting League begins', 'Runs to February 4 · The Dugout', 'camps.html'], ['2027-01-05', 'Complete Athlete Performance Training, January dates', 'Tue and Thu, 7:00 to 8:00 pm · The Dugout', 'camps.html']);
    var all = []; D.teams.forEach(function (t) { t.r.forEach(function (r) { all.push({ d: r[0], t: t, x: r[1], w: r[2], m: r[3] }); }); });
    all = all.filter(function (r) { return r.t.sp === sport; }).sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    var ages = []; all.forEach(function (r) { if (ages.indexOf(r.t.age) < 0) ages.push(r.t.age); }); ages.sort(function (a, b) { return parseInt(b) - parseInt(a); });
    return head('Schedule', 'Schedule and results', 'What is coming up at The Dugout this winter, and every 2026 result the club shared.') +
      '<section class="sec"><div class="wrap">' + kick('Coming up') + '<h2>This winter</h2><div class="up up--list">' + up.map(function (u) { return '<a class="up__i" href="' + u[3] + '">' + tile(u[0]) + '<div><b>' + u[1] + '</b><span>' + u[2] + '</span></div></a>'; }).join('') + '</div>' +
      '<div class="note"><b>Team training.</b> 14u to 18u teams train once a week from December to February. 13u and under train for 8 weeks between February and April with the instructors at The Dugout.</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('Summer 2027 ' + smp()) + '<h2>Tournament schedule</h2><p class="mut">The club announces tournament schedules in January. These rows are made up to show how a schedule would look.</p><div class="up up--list">' + D.sample.schedule.map(function (u) { return '<div class="up__i up__i--s">' + tile(u[0]) + '<div><b>' + u[1] + ' ' + smp() + '</b><span>' + u[2] + ' · ' + u[3] + '</span></div></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick(sport === 's' ? 'Softball' : 'Baseball') + '<div class="sec__h"><h2>2026 results</h2>' + sw() + '</div><div class="chips" id="rchips"><button type="button" class="on" data-a="">All ages</button>' + ages.map(function (a) { return '<button type="button" data-a="' + a + '">' + a + '</button>'; }).join('') + '</div><ul class="rlist rlist--all" id="rall">' +
      all.map(function (r) { return '<li data-a="' + r.t.age + '">' + tile(r.d) + '<div><a href="team.html?t=' + r.t.id + '">' + r.t.name + (r.t.se === 27 ? ' (fall)' : '') + '</a><b>' + r.x + '</b>' + (r.w ? '<span>' + r.w + '</span>' : '') + medal(r.m) + '</div></li>'; }).join('') + '</ul><p class="src">Results as posted by the club on its Facebook page.</p></div></section>';
  };

  function feeTable() {
    var F = D.fees;
    return '<div class="fees"><div><h3>7u to 14u baseball</h3><table class="rost"><thead><tr><th>Age</th><th>Season fee</th><th>Tournaments</th></tr></thead><tbody>' + F.youth.map(function (f) { return '<tr><td>' + f[0] + '</td><td><b>' + money(f[1]) + '</b></td><td>' + f[2] + '</td></tr>'; }).join('') + '</tbody></table><p class="src">$150 to $200 non refundable deposit at commitment in July, with payment options between September and March. Fall baseball is a separate fee of about $180 to $250.</p></div>' +
      '<div><h3>15u to 18u baseball</h3><table class="rost"><thead><tr><th>Age</th><th>Season fee</th><th>Tournaments</th></tr></thead><tbody>' + F.hs.map(function (f) { return '<tr><td>' + f[0] + '</td><td><b>' + money(f[1]) + '</b><small>' + f[3] + '</small></td><td>' + f[2] + '</td></tr>'; }).join('') + '</tbody></table><p class="src">$400 non refundable deposit due at commitment in early August. Payments run October 1 to May 1.</p>' +
      '<h3>Softball</h3><table class="rost"><tbody>' + F.soft.map(function (f) { return '<tr><td>' + f[0] + '</td><td><b>' + money(f[1]) + '</b></td><td>' + f[2] + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  function field(l, n, type, extra) { return '<label class="f"><span>' + l + '</span><input name="' + n + '" type="' + (type || 'text') + '" ' + (extra || 'required') + '></label>'; }
  var AGES = ['7u', '8u', '9u', '10u', '11u', '12u', '13u', '14u', '15u', '16u', '17u', '18u', '10u Softball', '12u Softball', '14u Softball', '16u Softball'];
  function ageSel(n) { return '<label class="f"><span>Age group</span><select name="' + n + '" required>' + AGES.map(function (a) { return '<option' + ((sport === 's' && a === '12u Softball') || (sport === 'b' && a === '12u') ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label>'; }

  P.tryouts = function () {
    var T = D.tryouts;
    function rows(sp) { return T.rows.filter(function (r) { return r[0] === sp; }).map(function (r) { return '<li><b>' + r[2] + '</b><span>' + r[1] + ' · ' + r[3] + '</span><i>' + r[4] + '</i></li>'; }).join(''); }
    return head('Join the Bulls', 'Tryouts', 'Our goal is to be transparent about the game plan as the Missouri Bulls organization continues to grow. The club is made up of 27 teams, ages 7u to 18u, and is working toward an A, AA and AAA team in each age group.') +
      '<section class="sec"><div class="wrap">' + kick('Open now') + '<h2>Spring team openings</h2><ul class="pills">' + T.open.filter(function (o) { return sport === 's' ? /softball/.test(o) : true; }).map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul><p class="src">' + T.openNote + '</p><div class="btns"><a class="btn" href="#signup">Ask for an evaluation</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call Todd: ' + C.phone + '</a></div></div></section>' +
      '<section class="sec sec--blue"><div class="wrap split"><div>' + kick(T.season + ' season') + '<h2>July tryout week</h2><p>' + T.note + '</p><h3>' + (sport === 's' ? 'Softball' : 'Baseball') + '</h3><ul class="trows">' + rows(sport) + '</ul><h3>' + (sport === 's' ? 'Baseball' : 'Softball') + '</h3><ul class="trows">' + rows(sport === 's' ? 'b' : 's') + '</ul></div><div>' + ph('g/tryoutflyer', 'Missouri Bulls tryouts flyer, 2026 to 2027') + '<p class="src">The club\'s flyer. Tap to open it full size.</p></div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('What it costs') + '<h2>Season fees</h2>' + feeTable() + '<p class="note">We will offer fundraising and sponsorship options to help families cover costs. Many athletes in past years have fundraised their fees in full.</p>' +
      '<div class="incl"><div><h3>Included, 15u to 18u</h3><ul>' + D.fees.hsIncl.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div><div><h3>Included, 7u to 14u</h3><ul>' + D.fees.youthIncl.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div></div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap split"><div>' + kick('From Todd') + '<h2>The 18u experience</h2><blockquote class="quote">' + T.senior + '<cite>Todd Pennington, Director</cite></blockquote></div><div><h2>Cannot make a tryout?</h2><p>' + T.priv + '</p><h3>Where tryouts are held</h3><ul class="places">' + D.places.map(function (p) { return '<li><b>' + p.name + '</b><span>' + p.addr + '</span></li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec sec--ink" id="signup"><div class="wrap narrow">' + kick('Sign up') + '<h2>Tryout and evaluation sign up</h2><form class="form sample-form" data-done="Thanks. On the live site this would go to Todd Pennington and the age group coach."><div class="frow">' + field('Player first name', 'pf') + field('Player last name', 'pl') + '</div><div class="frow">' + ageSel('age') + field('Date of birth', 'dob', 'date') + '</div><div class="frow">' + field('Positions', 'pos', 'text', '') + field('Current team', 'team', 'text', '') + '</div><div class="frow">' + field('Parent name', 'par') + field('Parent cell', 'cell', 'tel') + '</div>' + field('Parent email', 'em', 'email') + '<button class="btn" type="submit">Send sign up</button><p class="fnote">Sample form. Nothing is sent or saved.</p></form></div></section>';
  };

  P.register = function () {
    return head('Register', 'Season registration', 'For players who have been offered a spot on a Bulls team. ' ) +
      '<section class="sec"><div class="wrap narrow">' + '<p class="note"><b>Sample registration.</b> This form shows how a family could commit to a team online. It takes no card details and sends nothing.</p>' +
      '<form class="form form--light sample-form" id="regForm" data-done="Thanks. On the live site the family would get a confirmation and the deposit instructions by email."><h3>1. Player</h3><div class="frow">' + field('Player first name', 'pf') + field('Player last name', 'pl') + '</div><div class="frow">' + ageSel('age') + field('Date of birth', 'dob', 'date') + '</div><div class="frow">' + field('Jersey size', 'size', 'text', '') + field('Preferred number', 'num', 'text', '') + '</div>' +
      '<div class="total" id="regFee"></div><h3>2. Parent or guardian</h3><div class="frow">' + field('Name', 'par') + field('Cell', 'cell', 'tel') + '</div>' + field('Email', 'em', 'email') +
      '<h3>3. Agreements</h3><label class="chk"><input type="checkbox" required><span>I understand the deposit is non refundable and is due at the time of commitment to a Bulls team.</span></label><label class="chk"><input type="checkbox" required><span>We have read What is Expected from our Missouri Bulls.</span></label><button class="btn" type="submit">Submit registration</button><p class="fnote">Sample form. No payment is taken and nothing is sent.</p></form></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('Fees') + '<h2>The club\'s fee table</h2>' + feeTable() + '</div></section>';
  };

  P.camps = function () {
    var G = D.dugout;
    return head('The Dugout', 'Camps and training', 'Specialty camps over the course of the year, lessons, cage rental and memberships at the Bulls home facility, 826 Enterprise Street in Cape Girardeau.') +
      '<section class="sec"><div class="wrap">' + kick('Current camps') + '<h2>On the calendar now</h2><div class="cgrid">' + D.camps.map(function (c) { return '<article class="camp"><figure class="camp__f" data-full="img/dugout/' + c.flyer + '.webp" tabindex="0" role="button" aria-label="Open the flyer for ' + esc(c.name) + '" style="aspect-ratio:' + c.fw + '/' + c.fh + '"><img src="img/dugout/' + c.flyer + '.webp" alt="Flyer: ' + esc(c.name) + '" loading="lazy"></figure><div class="camp__b"><h3>' + c.name + '</h3><p class="camp__p"><b>' + money(c.price) + '</b> ' + c.per + '</p><p>' + c.blurb + '</p><p class="mut">' + c.ages + '</p>' + (c.closed ? '<p class="tag tag--2">' + c.closed + '</p>' : '<a class="more" href="#campForm">Sign up below</a>') + '</div></article>'; }).join('') + '</div><p class="src">Dates and prices read from The Dugout\'s own flyers on December 23, 2026. Tap a flyer to open it.</p></div></section>' +
      '<section class="sec sec--ink" id="campSec"><div class="wrap narrow">' + kick('Sign up') + '<h2>Camp sign up</h2><form class="form sample-form" id="campForm" data-done="Thanks. On the live site this would hold your spots and send a receipt.">' +
      '<div class="step"><b>1</b><span>Player\'s age group</span></div><div class="seg">' + D.campAges.map(function (a, i) { return '<label><input type="radio" name="cage" value="' + a + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Tap the sessions you want</span></div><div class="sess">' + D.camps.map(function (c) { return c.closed ? '' : c.sessions.map(function (s) { return '<label class="sess__i"><input type="checkbox" name="sess" value="' + s.id + '" data-price="' + c.price + '" data-label="' + esc(c.name + ': ' + s.t) + '"><span><b>' + (c.id === 'christmas' ? sdate(s.d) + ' · ' + s.t : c.name) + '</b><i>' + s.time + '</i></span><em>' + money(c.price) + '</em></label>'; }).join(''); }).join('') + '</div>' +
      '<div class="total" id="campTotal"><span>Nothing picked yet</span><b>$0</b></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div><div class="frow">' + field('Player first name', 'pf') + field('Player last name', 'pl') + '</div><div class="frow">' + field('Parent name', 'par') + field('Parent cell', 'cell', 'tel') + '</div>' + field('Parent email', 'em', 'email') + '<button class="btn" type="submit">Reserve my spots</button><p class="fnote">Sample form. Nothing is sent, saved or charged. The Dugout takes real registrations at DugoutTraining.com.</p></form></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Lessons') + '<h2>Private lessons</h2><p class="lede">Experienced instructors teach techniques and mechanics while building confidence and improving your mental approach to the game. Choose hitting, pitching, catching or fielding.</p><div class="price3">' + G.lessons.map(function (l) { return '<div class="pr"><span>' + l[0] + '</span><b>' + money(l[1]) + '</b><i>' + l[2] + '</i><p>' + l[3] + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap split"><div>' + kick('Cage rental') + '<h2>Standard and HitTrax cages</h2><p>Rent by the hour for your athlete or your team.</p><div class="price3 price3--2">' + G.cages.map(function (l) { return '<div class="pr"><span>' + l[0] + '</span><b>' + money(l[1]) + '</b><i>' + l[2] + '</i></div>'; }).join('') + '</div></div><div>' + ph('dugout/cages1', 'Cages at The Dugout') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Membership') + '<h2>All day access, 6am to 10pm</h2><div class="price3 price3--2">' + G.members.map(function (m) { return '<div class="pr pr--m"><span>' + m[0] + '</span><b>' + money(m[1]) + '<small>/month</small></b><ul>' + m[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div><p class="note">Bulls players 14u and under get a membership at The Dugout with their season fee, plus 10% off individual training sessions, camps and classes.</p><div class="btns"><a class="btn" href="' + tel(G.phone) + '">Call The Dugout: ' + G.phone + '</a><a class="btn btn--line" href="facility.html">See the facility</a></div></div></section>';
  };

  P.facility = function () {
    var G = D.dugout;
    return head('Our home facility', 'The Dugout', 'Where coaches make an impact. Southeast Missouri\'s home for baseball and softball training.') +
      '<div class="wrap team__hero">' + ph('dugout/cages2', 'Inside The Dugout Training Facility') + '</div>' +
      '<section class="sec"><div class="wrap split"><div><img class="shield" src="img/dugout/shield.png" alt="The Dugout logo" loading="lazy"><p>' + G.about + '</p><ul class="places"><li><b>Address</b><span>' + D.places[0].addr + '</span></li><li><b>Phone</b><span><a href="' + tel(G.phone) + '">' + G.phone + '</a></span></li><li><b>Member hours</b><span>All day access, 6am to 10pm</span></li></ul><div class="btns"><a class="btn" href="camps.html">Camps, lessons and prices</a><a class="btn btn--line" href="' + G.site + '" target="_blank" rel="noopener">DugoutTraining.com</a></div></div>' +
      '<div class="pgrid pgrid--2">' + ph('dugout/huddle', 'A team huddle at The Dugout') + ph('dugout/pitch', 'Softball pitching lesson at The Dugout') + ph('dugout/cages1', 'Batting cages') + ph('dugout/swing', 'A Bulls hitter') + '</div></div></section>' +
      '<section class="sec sec--blue"><div class="wrap">' + kick('What Bulls teams do here') + '<div class="three"><div><h3>Winter team training</h3><p>Once a week pre season training: 10 weeks for 14u to 18u from December to February, 8 weeks for 13u and under between February and April.</p></div><div><h3>HitTrax</h3><p>Use of HitTrax catching, pitching and hitting technology is part of every Bulls season. The winter HitTrax league is in its 9th year.</p></div><div><h3>Hitting sessions</h3><p>High school teams get one training practice and one additional hitting session each week in season.</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Fields') + '<h2>Where the Bulls play and try out</h2><ul class="places places--g">' + D.places.map(function (p) { return '<li><b>' + p.name + '</b><span>' + p.addr + '</span><i>' + p.what + '</i><a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.addr) + '" target="_blank" rel="noopener">Directions</a></li>'; }).join('') + '</ul></div></section>';
  };

  P.coaches = function () {
    return head('About the Bulls', 'Coaches and about', C.mission) +
      '<section class="sec"><div class="wrap split"><div>' + C.about.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<p class="mut">The organization started in 2008. It is based at The Dugout in Cape Girardeau and draws athletes from across Southeast Missouri and Southern Illinois.</p></div><div>' + ph('t/54', 'The 18u Missouri Bulls, summer 2026') + '</div></div></section>' +
      '<section class="sec sec--blue"><div class="wrap">' + kick('The standard') + '<h2>What is expected from our Missouri Bulls</h2><ol class="expect expect--all">' + C.expected.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Staff') + '<h2>Our coaches</h2><div class="coaches">' + D.coaches.map(function (c) { return '<article class="coach">' + ph('staff/' + c.img, c.name + ', ' + c.role) + '<div class="coach__b"><span class="coach__r">' + c.role + '</span><h3>' + c.name + '</h3><ul class="coach__f">' + c.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><details><summary>Full bio</summary>' + c.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '</details></div></article>'; }).join('') + '</div><p class="src">Photos and bios from the club\'s Our Coaches page. The club lists coaches for 14U, 16U and 18U.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + kick('What we do in our community') + '<h2>More than baseball</h2><p class="lede">Every Bulls team takes part in at least one community service event each season.</p><div class="pgrid">' + ['g/213', 'g/198', 'g/busch', 'g/community1', 'g/14', 'g/108'].map(function (k) { return ph(k, 'Missouri Bulls in the community'); }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + kick('Thank you') + '<h2>Sponsors</h2><p>The following businesses are among the sponsors of Missouri Bulls athletes. Thanks to our sponsors, 2026 tryouts were free.</p><ul class="pills">' + D.sponsors.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="mut">Sponsorship levels for the 2026-2027 season: ' + D.sponsorTiers.join(', ') + '.</p><a class="btn btn--line" href="contact.html">Become a sponsor</a></div></section>';
  };

  P.photos = function () {
    return head('Gallery', 'Photos', 'Real Bulls teams, from the club\'s own pages. Tap any photo to open it.') + '<section class="sec"><div class="wrap"><div class="chips" id="gchips"><button type="button" class="on" data-g="">All</button><button type="button" data-g="b">Baseball</button><button type="button" data-g="s">Softball</button></div><div class="wall" id="wall">' + D.gallery.map(function (g) { return '<div class="wall__i" data-g="' + g[2] + '">' + ph(g[0], g[1]) + '<span>' + g[1] + '</span></div>'; }).join('') + '</div></div></section>';
  };
  P.news = function () { return head('From the club', 'News', 'Taken from the club\'s own posts in 2026.') + '<section class="sec"><div class="wrap"><div class="ngrid ngrid--all">' + D.news.map(newsCard).join('') + '</div></div></section>'; };
  P.contact = function () {
    return head('Get in touch', 'Contact', 'Call, text or email the Missouri Bulls staff.') +
      '<section class="sec"><div class="wrap"><div class="people">' + D.contacts.map(function (c) { return '<a class="person" href="' + tel(c.phone) + '"><div class="person__i" aria-hidden="true">' + initials(c.name) + '</div><div><b>' + c.name + '</b><span>' + c.role + '</span><em>' + c.phone + '</em></div></a>'; }).join('') + '</div>' +
      '<ul class="places places--g"><li><b>Email</b><span><a href="mailto:' + C.email + '">' + C.email + '</a></span></li><li><b>Home facility</b><span>The Dugout, ' + D.places[0].addr + '</span></li><li><b>Follow</b><span><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a> · <a href="' + C.x + '" target="_blank" rel="noopener">X</a></span></li><li><b>Bulls Gear</b><span><a href="' + C.gear + '" target="_blank" rel="noopener">Online team store</a></span></li></ul></div></section>' +
      '<section class="sec sec--ink"><div class="wrap narrow">' + kick('Message') + '<h2>Send the club a note</h2><form class="form sample-form" data-done="Thanks. On the live site this would go to missouribullsbaseball@gmail.com."><div class="frow">' + field('Your name', 'n') + field('Cell or email', 'c') + '</div><label class="f"><span>I am asking about</span><select name="topic"><option>Tryouts or an evaluation</option><option>Softball</option><option>Camps or lessons at The Dugout</option><option>College recruiting</option><option>Sponsorship</option></select></label><label class="f"><span>Message</span><textarea name="m" rows="4" required></textarea></label><button class="btn" type="submit">Send message</button><p class="fnote">Sample form. Nothing is sent or saved.</p></form></div></section>';
  };

  /* ---------- draw ---------- */
  function draw() { app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer(); wire(); }
  function wire() {
    var b = document.querySelector('.burger'), nav = document.getElementById('nav');
    b.addEventListener('click', function () { var o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    [].forEach.call(document.querySelectorAll('.sample-form'), function (f) {
      f.addEventListener('submit', function (e) { e.preventDefault(); var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.innerHTML = '<b>Sample site, nothing was sent.</b><span>' + esc(f.getAttribute('data-done') || '') + '</span>'; f.parentNode.replaceChild(d, f); d.scrollIntoView({ block: 'center' }); });
    });
    var cf = document.getElementById('campForm');
    if (cf) { var upd = function () { var n = 0, tot = 0; [].forEach.call(cf.querySelectorAll('input[name=sess]:checked'), function (i) { n++; tot += +i.getAttribute('data-price'); }); document.getElementById('campTotal').innerHTML = '<span>' + (n ? n + (n > 1 ? ' sessions picked' : ' session picked') : 'Nothing picked yet') + '</span><b>' + money(tot) + '</b>'; }; cf.addEventListener('change', upd); cf.addEventListener('submit', function (e) { if (!cf.querySelector('input[name=sess]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('campTotal').innerHTML = '<span>Pick at least one session first</span><b>$0</b>'; } }, true); }
    var rf = document.getElementById('regForm');
    if (rf) { var fee = function () { var a = rf.querySelector('select[name=age]').value, F = D.fees, row = null, dep = '';
      F.youth.forEach(function (f) { if (f[0] === a) { row = f[1]; dep = '$150 to $200 deposit at commitment'; } }); F.hs.forEach(function (f) { if (f[0] === a) { row = f[1]; dep = f[3]; } }); F.soft.forEach(function (f) { if (f[0] === a) { row = f[1]; dep = '$150 to $200 deposit at commitment'; } });
      document.getElementById('regFee').innerHTML = row ? '<span>' + a + ' season fee<small>' + dep + '</small></span><b>' + money(row) + '</b>' : '<span>' + a + ' season fee<small>The club has not posted this fee</small></span><b>Ask</b>'; }; rf.addEventListener('change', fee); fee(); }
    function chips(id, sel, attr) { var c = document.getElementById(id); if (!c) return; c.addEventListener('click', function (e) { var bt = e.target.closest('button'); if (!bt) return; [].forEach.call(c.children, function (x) { x.classList.toggle('on', x === bt); }); var v = bt.getAttribute(attr); [].forEach.call(document.querySelectorAll(sel), function (li) { li.hidden = !!v && li.getAttribute(attr) !== v; }); }); }
    chips('rchips', '#rall li', 'data-a'); chips('gchips', '#wall .wall__i', 'data-g');
    var af = document.getElementById('afind');
    if (af) af.addEventListener('input', function () { var q = af.value.trim().toLowerCase(); [].forEach.call(document.querySelectorAll('#alist .yr'), function (y) { var any = false; [].forEach.call(y.querySelectorAll('.acard'), function (c) { var hit = !q || c.textContent.toLowerCase().indexOf(q) >= 0; c.hidden = !hit; if (hit) any = true; }); y.hidden = !any; if (q) y.open = true; }); });
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-sport]'); if (s) { sport = s.getAttribute('data-sport'); sset('sport', sport); document.body.classList.toggle('is-sb', sport === 's'); var y = window.scrollY, keep = s.closest('.top') || s.closest('.other') ? 0 : y; draw(); window.scrollTo(0, keep); return; }
    var f = e.target.closest('[data-full]'); if (f) openBox(f.getAttribute('data-full'), (f.querySelector('img') || {}).alt);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBox(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); document.activeElement.click(); } });
  var box;
  function openBox(src, alt) { closeBox(); box = document.createElement('div'); box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Photo'); box.innerHTML = '<button type="button" class="lb__x" aria-label="Close">Close</button><img src="' + src + '" alt="' + esc(alt || '') + '">'; box.addEventListener('click', closeBox); document.body.appendChild(box); document.body.classList.add('noscroll'); box.querySelector('button').focus(); }
  function closeBox() { if (box) { box.remove(); box = null; document.body.classList.remove('noscroll'); } }
  draw();
})();
