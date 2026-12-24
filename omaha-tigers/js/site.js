/* Omaha Tigers sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.OT, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var AGES = ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function shortDate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function ord(n) { return n === 1 ? 'Champions' : n === 2 ? 'Runner up' : n === 3 ? '3rd place' : '4th place'; }
  function ring(t, cls) { return '<span class="ring ' + (cls || '') + '"><b>' + t + '</b></span>'; }
  function head(kicker, title, sub) { return '<header class="phead"><div class="wrap"><p class="kicker">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="phead__sub">' + sub + '</p>' : '') + '</div></header>'; }
  function sec(title, body, cls, kicker) { return '<section class="sec ' + (cls || '') + '"><div class="wrap">' + (kicker ? '<p class="kicker">' + kicker + '</p>' : '') + (title ? '<h2 class="h2">' + title + '</h2>' : '') + body + '</div></section>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + src + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.name; }
  function when(w) { return w.replace(/\s-\s/g, ' to '); }
  function wsort(w) { var m = w.match(/^([A-Z][a-z]{2}) (\d+)/); return m ? MON.indexOf(m[1]) * 100 + (+m[2]) : 9999; }
  function field(label, name, type, extra) { return '<label class="fld"><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '" ' + (extra || 'required') + '></label>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function seg(name, opts, checked) { return '<div class="seg" role="radiogroup">' + opts.map(function (o, i) { var v = o.v != null ? o.v : o, l = o.l || o; return '<label><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (i === (checked || 0) ? ' checked' : '') + (o.p != null ? ' data-price="' + o.p + '"' : '') + '><span>' + l + '</span></label>'; }).join('') + '</div>'; }
  function people(kid) { return '<div class="grid2">' + field(kid + ' first name', 'pf') + field(kid + ' last name', 'pl') + field('Parent or guardian name', 'gn') + field('Parent email', 'ge', 'email') + field('Parent mobile', 'gp', 'tel') + '</div>'; }
  function totalBar(label) { return '<div class="total"><span>' + label + '</span><b data-total>$0</b></div>'; }
  function sendBtn(t) { return '<button class="btn btn--red btn--full" type="submit">' + t + '</button><p class="fine">This is a sample site. Nothing is sent and no card is taken.</p>'; }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['clinics.html', 'Clinics'], ['lessons.html', 'Lessons'], ['cages.html', 'Cages'], ['facility.html', 'Facility'], ['coaches.html', 'Coaches'], ['news.html', 'News']];
  var MORE = [['photos.html', 'Photos'], ['gear.html', 'Gear'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'teams.html' }[page] || (page === 'index' ? '' : page + '.html');

  function shell(inner) {
    var links = function (a) { return a.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === CUR ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join(''); };
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="top__in"><a class="brand" href="index.html" aria-label="Omaha Tigers home"><img src="img/logo-o.png" alt="" width="54" height="45"><span><b>Omaha Tigers</b><i>Baseball at UBA</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + links(NAV) + '</nav><a class="btn btn--red top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i><i></i></button></div>' +
      '<div class="menu" id="menu" hidden><div class="menu__in">' + links([['index.html', 'Home']].concat(NAV, MORE)) + '</div></div></header>' +
      '<main id="main">' + inner + '</main>' +
      '<footer class="foot"><div class="wrap foot__in"><a class="foot__brand" href="index.html"><img src="img/logo-o.png" alt="Omaha Tigers" width="48" height="40"></a>' +
      '<p class="foot__addr">' + C.home + ' &middot; ' + C.addr1 + ', ' + C.addr2 + ' &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '<nav class="foot__nav" aria-label="Footer">' + links(NAV.concat(MORE)) + '</nav>' +
      '<p class="foot__note">Sample site built for Omaha Tigers by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><img alt=""></div>';
  }

  function teamCard(t) {
    var s = t.s26, tag = '';
    if (t.fall && t.fall.titles) tag = t.fall.titles + ' fall title' + (t.fall.titles > 1 ? 's' : '');
    else if (s && s.titles) tag = s.titles + ' title' + (s.titles > 1 ? 's' : '') + ' in 2026';
    else if (s && s.rec) tag = s.rec + ' in 2026';
    return '<a class="tcard" href="team.html?id=' + t.id + '">' + ring(t.age.replace('U', ''), 'ring--age') + '<span class="tcard__b"><b>' + esc(t.name) + '</b><i>Coach ' + esc(t.coach) + (t.cls ? ' &middot; ' + t.cls : '') + '</i>' + (tag ? '<em>' + tag + '</em>' : '') + '</span><span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function titleRow(x) { return '<li class="trow">' + ring('1', 'ring--gold') + '<div><b>' + esc(x.n) + '</b><span>' + esc(x.team) + ' &middot; ' + esc(x.div) + '</span><i>' + shortDate(x.d) + ', ' + x.d.slice(0, 4) + ' &middot; ' + esc(x.loc) + '</i></div></li>'; }
  function newsCard(n) { return '<article class="ncard">' + (n.d ? '<time>' + shortDate(n.d) + ', ' + n.d.slice(0, 4) + '</time>' : '<time>From the club</time>') + '<h3>' + n.t + '</h3><p>' + n.x + '</p><a class="tlink" href="' + n.link + '">' + n.cta + '</a></article>'; }
  function gearCard(g) { return '<a class="gcard" href="' + C.store + '" target="_blank" rel="noopener"><div class="pic" style="aspect-ratio:1/1"><img src="img/gear/' + g[0] + '.jpg" alt="' + esc(g[1]) + '" loading="lazy"></div><b>' + g[1] + '</b><span>From $' + g[2] + '</span></a>'; }
  function upcoming() {
    var m = {};
    D.teams.forEach(function (t) { (t.up || []).forEach(function (u) { (m[u.id] = m[u.id] || { n: u.n, when: u.when, loc: u.loc, teams: [] }).teams.push(t); }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return wsort(a.when) - wsort(b.when); });
  }
  function evRow(e) { var p = when(e.when).split(' '); return '<li class="erow"><div class="dtile"><span>' + p[0] + '</span><b>' + p[1] + '</b></div><div class="erow__b"><b>' + esc(e.n) + '</b><span>' + when(e.when) + ', 2027 &middot; ' + esc(e.loc) + '</span><p class="chips">' + e.teams.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + t.age + ' ' + esc(t.coach) + '</a>'; }).join('') + '</p></div></li>'; }

  var P = {};

  P.index = function () {
    var t26 = D.titles.filter(function (x) { return x.d < '2026-08-01'; }).length, top = team('14u-wow-factor-national');
    return '<section class="hero"><div class="hero__in wrap"><div class="hero__txt"><img class="hero__logo" src="img/logo-o.png" alt="Omaha Tigers logo" width="900" height="749">' +
      '<p class="kicker kicker--light">Omaha, Nebraska &middot; 7U to 14U</p><h1>Omaha Tigers<br><span>Baseball</span></h1>' +
      '<p class="hero__sub">' + D.teams.length + ' select teams that train all year inside Ultimate Baseball Academy, the largest indoor baseball and softball building in Nebraska.</p>' +
      '<div class="hero__cta"><a class="btn btn--red" href="teams.html">Find your team</a><a class="btn btn--ghost" href="tryouts.html">Tryouts</a></div></div>' +
      '<figure class="hero__pic">' + pic('img/facility/interior.jpg', 900, 313, 'The turf at Ultimate Baseball Academy with the Tigers banner on the wall') + '<figcaption>Home turf. The Tigers banner hangs over the quads at UBA.</figcaption></figure></div></section>' +
      '<section class="facts"><div class="wrap facts__in">' +
      '<a href="teams.html"><b>' + D.teams.length + '</b><span>teams listed by the club, 7U to 14U</span></a>' +
      '<a href="schedule.html#results"><b>' + t26 + '</b><span>USSSA tournament titles in the 2026 season</span></a>' +
      '<a href="team.html?id=' + top.id + '"><b>' + top.s26.rec + '</b><span>13U Wow Factor Tigers, 2026</span></a>' +
      '<a href="news.html"><b>No. 1</b><span>13U in the final 2026 Nebraska USSSA points</span></a>' +
      '</div><div class="wrap"><p class="src">Records and titles are from public USSSA team pages.</p></div></section>' +
      sec('Latest championships', '<ul class="trows">' + D.titles.slice(0, 6).map(titleRow).join('') + '</ul><p class="more"><a class="tlink" href="schedule.html#results">All titles and top finishes</a></p>', '', 'Results') +
      sec('Pick an age group', '<div class="ages">' + AGES.map(function (a) { var n = D.teams.filter(function (t) { return t.age === a; }).length; return '<a href="teams.html#' + a + '">' + ring(a.replace('U', '')) + '<span>' + a + '</span><i>' + n + ' team' + (n > 1 ? 's' : '') + '</i></a>'; }).join('') + '</div>', 'sec--ink', 'Teams') +
      sec('Train where the Tigers train', '<div class="cards3">' +
        '<a class="ocard" href="clinics.html"><p class="ocard__k">12th annual</p><h3>High School Ready Clinic</h3><p>Six weeks, 12 workouts, 18 hours. January 23 to February 28, 2027.</p><b>$400</b><span class="tlink">Sign up</span></a>' +
        '<a class="ocard" href="lessons.html"><p class="ocard__k">Private lessons</p><h3>Hitting, pitching, catching</h3><p>One on one with a UBA instructor. Pick a coach and tap your times.</p><b>$55 <i>per 30 min</i></b><span class="tlink">Book a lesson</span></a>' +
        '<a class="ocard" href="cages.html"><p class="ocard__k">Cages and turf</p><h3>Tunnels, Hack Attack, HitTrax</h3><p>Rent a tunnel, a machine cage or a full turf quad by the half hour.</p><b>From $20</b><span class="tlink">Reserve time</span></a></div>', '', 'The academy') +
      '<section class="sec sec--bone"><div class="wrap split"><div>' + pic('img/facility/exterior.jpg', 5, 4, 'Ultimate Baseball Academy from the parking lot', 'pic--ext', true) + '</div><div><p class="kicker">What a Tigers season includes</p><h2 class="h2">More than a uniform</h2><ul class="ticks">' + D.program.slice(0, 4).map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ul><a class="btn btn--ink" href="tryouts.html">What it costs and how to join</a></div></div></section>' +
      sec('Tigers gear', '<div class="gear gear--4">' + D.gear.slice(0, 4).map(gearCard).join('') + '</div><p class="more"><a class="tlink" href="gear.html">See more gear</a></p>', '', 'Team store') +
      sec('From the club', '<div class="news">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>', 'sec--bone', 'News') +
      '<section class="partner"><div class="wrap"><p>Official medical partner of UBA</p>' + pic('img/mdwest.jpg', 1200, 338, 'MD West ONE, official medical partner of UBA') + '</div></section>';
  };

  P.teams = function () {
    return head('2027 season', 'Teams', D.teams.length + ' teams, 7U through 14U, in Omaha and Elkhorn. Tap a team for its roster, schedule and results.') +
      '<div class="jump"><div class="wrap">' + AGES.map(function (a) { return '<a href="#' + a + '">' + a + '</a>'; }).join('') + '</div></div>' +
      '<section class="sec"><div class="wrap">' + AGES.map(function (a) { return '<div class="agegrp" id="' + a + '"><h2 class="h2">' + a + '</h2><div class="tgrid">' + D.teams.filter(function (t) { return t.age === a; }).map(teamCard).join('') + '</div></div>'; }).join('') +
      '<p class="src">Team list and coaches are from the club\'s Tigers page. Classes, records and titles are from public USSSA team pages.</p></div></section>' +
      '<section class="sec sec--ink"><div class="wrap cta"><div><h2 class="h2">Coach a team that wants in?</h2><p>UBA takes a limited number of new teams each year so it can keep serving the ones it has.</p></div><a class="btn btn--red" href="contact.html">Ask about joining</a></div></section>';
  };

  function finList(f) { return '<ul class="fins">' + f.map(function (p) { return '<li>' + ring(p.p, p.p === 1 ? 'ring--gold' : 'ring--sm') + '<div><b>' + esc(p.n) + '</b><span>' + ord(p.p) + (p.rec ? ' &middot; ' + p.rec : '') + ' &middot; ' + shortDate(p.d) + ', ' + p.d.slice(0, 4) + ' &middot; ' + esc(p.loc) + '</span></div></li>'; }).join('') + '</ul>'; }
  P.team = function () {
    var t = team(qs('id')) || D.teams[0], s = t.s26, f = t.fall, h = '';
    document.title = tname(t) + ', Coach ' + t.coach + ' | Omaha Tigers';
    h += '<header class="thead"><div class="wrap thead__in">' + ring(t.age.replace('U', ''), 'ring--xl') + '<div><p class="kicker kicker--light"><a href="teams.html">Teams</a> / ' + t.age + '</p><h1>' + esc(tname(t)) + '</h1><p class="thead__sub">Coach ' + esc(t.coach) + (t.cls ? ' &middot; USSSA ' + t.cls : '') + ' &middot; ' + (t.loc === 'Elkhorn' ? 'Elkhorn Training Camp' : 'Ultimate Baseball Academy') + '</p></div></div></header>';
    var boxes = [];
    if (f && f.rec) boxes.push(['Fall 2026', f.rec]);
    if (s && s.rec) boxes.push(['2026 record', s.rec]);
    if (s && s.titles) boxes.push(['2026 titles', s.titles]);
    if (f && f.titles) boxes.push(['Fall titles', f.titles]);
    if (s && s.stRank && s.stRank <= 5) boxes.push(['Nebraska USSSA points, ' + s.age + ' ' + s.cls, 'No. ' + s.stRank]);
    if (t.roster && t.roster.length) boxes.push(['Players', t.roster.length]);
    if (boxes.length) h += '<section class="tfacts"><div class="wrap tfacts__in">' + boxes.slice(0, 4).map(function (b) { return '<div><b>' + b[1] + '</b><span>' + b[0] + '</span></div>'; }).join('') + '</div></section>';
    var hasPos = t.roster && t.roster.some(function (r) { return r[3]; }), hasNum = t.roster && t.roster.some(function (r) { return r[1]; });
    h += sec('Roster', t.roster && t.roster.length ?
      '<div class="tblwrap"><table class="tbl"><thead><tr>' + (hasNum ? '<th>No.</th>' : '') + '<th>Player</th><th>B/T</th>' + (hasPos ? '<th>Positions</th>' : '') + '</tr></thead><tbody>' + t.roster.map(function (r) { return '<tr>' + (hasNum ? '<td class="num">' + esc(r[1]) + '</td>' : '') + '<td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[2] || '') + '</td>' + (hasPos ? '<td>' + esc(r[3]) + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table></div><p class="src">As registered with USSSA for the 2027 season' + (t.usssa ? ' (' + esc(t.usssa) + ')' : '') + '. First name and last initial only. <a href="player.html">See what a player page could look like</a>.</p>' :
      '<div class="empty"><b>Roster coming soon</b><p>This page is ready for the roster as soon as the coach posts it. <a href="player.html">See what a player page could look like</a>.</p></div>', '', '2027');
    if (f && f.fin.length) h += sec('Fall 2026', finList(f.fin), 'sec--bone', 'Results');
    if (s && s.fin.length) h += sec('2026 season', finList(s.fin) + '<p class="src">Top four finishes from the team\'s public USSSA page' + (s.usssa ? ' (' + esc(s.usssa) + ')' : '') + '. Results shown are highlights.</p>', f && f.fin.length ? '' : 'sec--bone', 'Results');
    var sch = '';
    if (t.winter) sch += '<div class="prac"><h3>Winter practice' + (t.wloc === 'ETC' ? ' at Elkhorn Training Camp' : ' at UBA') + '</h3><ul>' + t.winter.map(function (w) { return '<li><b>' + esc(when(w[0].replace(/(\d)-(\d)/g, '$1 to $2'))) + '</b><span>' + esc(w[1]) + '</span></li>'; }).join('') + '</ul><p class="src">12 weeks, starting the week of January 3, 2027.</p></div>';
    if (t.up && t.up.length) sch += '<div class="prac"><h3>Spring tournaments</h3><ul>' + t.up.map(function (u) { return '<li><b>' + when(u.when) + '</b><span>' + esc(u.n) + ', ' + esc(u.loc) + '</span></li>'; }).join('') + '</ul><p class="src">First events on the team\'s USSSA schedule. More get added through the spring.</p></div>';
    if (sch) h += sec('Schedule', '<div class="grid2 grid2--top">' + sch + '</div>', '', '2027');
    h += '<section class="sec sec--ink"><div class="wrap narrow"><p class="kicker kicker--light">Contact</p><h2 class="h2">Message Coach ' + esc(t.coach) + '</h2><form class="form sample-form" data-done="Your note to Coach ' + esc(t.coach) + ' would be on its way."><div class="grid2">' + field('Your name', 'n') + field('Email', 'e', 'email') + '</div><label class="fld"><span>Message</span><textarea name="m" rows="3" required></textarea></label>' + sendBtn('Send message') + '</form></div></section>';
    return h;
  };

  P.schedule = function () {
    var ev = upcoming(), byTeam = D.teams.filter(function (t) { return (t.s26 && t.s26.fin.length) || (t.fall && t.fall.fin.length); });
    return head('2027 season', 'Schedule and results', 'Spring tournaments, winter practice times and the titles Tigers teams have won.') +
      '<div class="jump"><div class="wrap"><a href="#spring">Spring tournaments</a><a href="#winter">Winter practice</a><a href="#results">Results</a></div></div>' +
      '<section class="sec" id="spring"><div class="wrap"><p class="kicker">Spring 2027</p><h2 class="h2">Tournaments</h2><ul class="erows">' + ev.map(evRow).join('') + '</ul><p class="src">The first events on each team\'s public USSSA schedule, read December 24, 2026. Teams add more through the spring.</p></div></section>' +
      '<section class="sec sec--bone" id="winter"><div class="wrap"><p class="kicker">January to March 2027</p><h2 class="h2">Winter practice</h2><div class="tblwrap"><table class="tbl tbl--prac"><thead><tr><th>Team</th><th>Practice 1</th><th>Practice 2</th></tr></thead><tbody>' +
      D.teams.filter(function (t) { return t.winter; }).map(function (t) { var c = function (w) { return '<td><b>' + esc(w[0].replace(/(\d)-(\d)/g, '$1 to $2')) + '</b><span>' + (t.wloc === 'ETC' ? 'ETC ' : '') + esc(w[1]) + '</span></td>'; }; return '<tr><td><a href="team.html?id=' + t.id + '"><b>' + t.age + ' ' + esc(t.coach) + '</b></a></td>' + c(t.winter[0]) + c(t.winter[1]) + '</tr>'; }).join('') + '</tbody></table></div><p class="src">From the club\'s 2027 winter practice sheet. 12 weeks starting the week of January 3. ETC is Elkhorn Training Camp.</p></div></section>' +
      '<section class="sec" id="results"><div class="wrap"><p class="kicker">Results</p><h2 class="h2">Tournament titles</h2><ul class="trows">' + D.titles.map(titleRow).join('') + '</ul>' +
      '<h2 class="h2 h2--gap">Top finishes by team</h2><div class="bteam">' + byTeam.map(function (t) { var all = (t.fall ? t.fall.fin : []).concat(t.s26 ? t.s26.fin : []); return '<a href="team.html?id=' + t.id + '"><b>' + t.age + ' ' + esc(t.coach) + '</b><span>' + all.map(function (p) { return '<i class="pl pl--' + p.p + '">' + p.p + '</i>'; }).join('') + '</span>' + (t.s26 && t.s26.rec ? '<em>' + t.s26.rec + ' in 2026</em>' : '') + '</a>'; }).join('') + '</div>' +
      '<p class="src">Results shown are highlights: titles, top four finishes and winning records from public USSSA team pages, 2026 season and fall 2026.</p></div></section>';
  };

  P.tryouts = function () {
    var F = D.fees;
    return head('Join the Tigers', 'Tryouts', 'Teams are picked in the summer for the next season. A, AA, AAA and Major players are all welcome.') +
      '<section class="sec"><div class="wrap split split--form"><div><p class="kicker">Tryout dates ' + smp('Sample dates') + '</p><h2 class="h2">Summer 2027</h2><ul class="erows erows--tight">' + D.sampleTryouts.map(function (t) { var d = dt(t.d); return '<li class="erow"><div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div><div class="erow__b"><b>' + t.ages + '</b><span>' + t.t + ' &middot; ' + t.where + '</span></div></li>'; }).join('') + '</ul><p class="src">The club has not posted 2027 tryout dates yet. These dates are placeholders to show the sign up.</p>' +
      '<h2 class="h2 h2--gap">What it costs</h2><div class="cost"><div><b>' + money(F.est) + '</b><span>estimated per player, 9U and up. The club calls this a likely high estimate.</span></div><div><b>' + F.young + '</b><span>estimated for 7U and 8U</span></div><div><b>' + money(F.deposit) + '</b><span>deposit to hold a roster spot, counted toward the balance</span></div></div><p>' + F.plan + ' The total can go up or down in the fall once each coach sets the tournament budget.</p><p class="src">Cost figures are from the club\'s Elkhorn program page.</p></div>' +
      '<form class="form form--card sample-form" id="tryForm" data-done="You would be on the tryout list."><h3>Tryout sign up</h3>' + step(1, 'Age group next season') + seg('age', AGES, 4) + step(2, 'Pick a session') + '<div class="opts">' + D.sampleTryouts.map(function (t, i) { return '<label class="opt"><input type="radio" name="sess" value="' + t.ages + ', ' + shortDate(t.d) + '"' + (i === 2 ? ' checked' : '') + '><span><b>' + shortDate(t.d) + ' &middot; ' + t.ages + '</b><i>' + t.t + ', ' + t.where + '</i></span></label>'; }).join('') + '</div>' + step(3, 'Player and parent') + people('Player') + '<div class="grid2">' + field('Player date of birth', 'dob', 'date') + field('Current team (optional)', 'ct', 'text', '') + '</div>' + sendBtn('Save my spot') + '</form></div></section>' +
      sec('What a Tigers season includes', '<div class="incl">' + D.program.map(function (p, i) { return '<div>' + ring(i + 1, 'ring--sm') + '<b>' + p[0] + '</b><p>' + p[1] + '</p></div>'; }).join('') + '</div><p class="src">From the club\'s program page.</p>', 'sec--bone', 'The program');
  };

  P.register = function () {
    return head('Players with an offer', 'Register', 'Made a team? Claim your roster spot here.') +
      '<section class="sec"><div class="wrap narrow"><form class="form form--card sample-form" id="regForm" data-calc="reg" data-done="Your roster spot would be held."><h3>2027 season registration ' + smp() + '</h3>' + step(1, 'Your team') + '<label class="fld"><span>Team</span><select name="team">' + D.teams.map(function (t) { return '<option>' + t.age + ' ' + esc(t.name) + ', Coach ' + esc(t.coach) + '</option>'; }).join('') + '</select></label>' + step(2, 'Player and parent') + people('Player') + '<div class="grid2">' + field('Player date of birth', 'dob', 'date') + '<label class="fld"><span>Jersey size</span><select name="sz"><option>Youth M</option><option>Youth L</option><option>Youth XL</option><option>Adult S</option><option>Adult M</option><option>Adult L</option></select></label></div>' + step(3, 'Deposit') + '<p class="note">A ' + money(D.fees.deposit) + ' deposit holds the spot and counts toward the season balance. ' + D.fees.plan + '</p><label class="check"><input type="checkbox" required><span>I understand the deposit and the monthly payment plan.</span></label>' + '<div class="total"><span>Due today</span><b>' + money(D.fees.deposit) + '</b></div>' + sendBtn('Continue to payment') + '</form><p class="src">On the live site this step would hand off to the club\'s payment system. No card fields are shown on this sample.</p></div></section>';
  };

  P.clinics = function () {
    var K = D.clinic, Q = D.clutch;
    return head(K.tag + ' &middot; ' + K.ages, K.name, K.blurb + ' ' + K.dates + '.') +
      '<section class="sec"><div class="wrap split split--form"><div>' +
      '<div class="days">' + K.days.map(function (d) { return '<div class="dayc"><p class="kicker">' + d.d + '</p><h3>' + d.t + '</h3><p>' + d.w + '</p><p class="chips chips--date">' + d.dates.map(function (x) { return '<span>' + shortDate(x) + '</span>'; }).join('') + '</p></div>'; }).join('') + '</div>' +
      '<div class="packs">' + K.packs.map(function (p) { return '<div class="pack"><b>' + money(p.price) + '</b><h3>' + p.name + '</h3><p>' + p.note + '</p></div>'; }).join('') + '</div>' +
      '<p>' + K.reg + ' All sessions are at Ultimate Baseball Academy, ' + C.addr1 + '.</p><p class="src">Dates, times and prices are from the club\'s clinic registration page.</p></div>' +
      '<form class="form form--card sample-form" id="clinicForm" data-calc="pack" data-done="You would be signed up for the High School Ready Clinic."><h3>Clinic sign up</h3>' + step(1, 'Player\'s grade') + seg('grade', K.grades, 2) + step(2, 'Pick a package') + '<div class="opts">' + K.packs.map(function (p, i) { return '<label class="opt"><input type="radio" name="pack" value="' + p.name + '" data-price="' + p.price + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + p.name + ' &middot; ' + money(p.price) + '</b><i>' + p.note + '</i></span></label>'; }).join('') + '</div>' + step(3, 'Sessions included') + '<p class="chips chips--date chips--form">' + K.days[0].dates.concat(K.days[1].dates).sort().map(function (x) { return '<span>' + DAY[dt(x).getDay()].slice(0, 3) + ' ' + shortDate(x) + '</span>'; }).join('') + '</p>' + step(4, 'Player and parent') + people('Player') + '<label class="fld"><span>Primary position</span><select name="pos"><option>Pitcher</option><option>Catcher</option><option>Infield</option><option>Outfield</option></select></label>' + totalBar('Total') + sendBtn('Sign up') + '</form></div></section>' +
      '<section class="sec sec--bone"><div class="wrap split"><div>' + pic('img/clinic-flyer.jpg', 4, 5, '2027 High School Ready Clinic flyer', 'pic--flyer', true) + '</div><div><p class="kicker">The flyer</p><h2 class="h2">Share it with a teammate</h2><p>Tap the flyer to open it full size. The clinic is open to any player age 12 to 19, not only Tigers.</p></div></div></section>' +
      '<section class="sec sec--ink" id="clutch"><div class="wrap split"><div><img class="clogo" src="img/clutch-logo.png" alt="Clutch Performance, powered by UBA" width="806" height="264"><p class="kicker kicker--light">Year round development</p><h2 class="h2">Clutch Performance</h2><p>UBA\'s advanced development program combines on field mechanics, strength and mobility training and mental skills. It is run by Jake Chronic, Auggie Rasmussen and Christian Berry, all former collegiate players.</p><div class="pricebig"><b>' + money(Q.price) + '</b><span>' + Q.per + ' &middot; ' + Q.what + '</span></div><p class="thead__sub">' + Q.ages + '. Questions: <a href="mailto:' + Q.email + '">' + Q.email + '</a></p></div><ul class="ticks ticks--light">' + Q.points.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap narrow"><form class="form form--card sample-form" data-done="A Clutch coach would reach out to set up your first assessment."><h3>Ask about Clutch Performance</h3>' + seg('mode', ['On site', 'Remote', 'Speed class']) + people('Player') + '<label class="fld"><span>Player age</span><input type="number" name="age" min="6" max="19" required></label>' + sendBtn('Send') + '</form></div></section>';
  };

  function slotGrid() { var out = '', d = new Date(2027, 0, 4), n = 0; out += '<div class="seg seg--days" role="radiogroup">'; for (var i = 0; i < 6; i++) { var x = new Date(d.getTime() + i * 864e5); out += '<label><input type="radio" name="day" value="' + DAY[x.getDay()].slice(0, 3) + ' ' + MON[x.getMonth()] + ' ' + x.getDate() + '"' + (i === 0 ? ' checked' : '') + '><span>' + DAY[x.getDay()].slice(0, 3) + '<br><b>' + x.getDate() + '</b></span></label>'; } out += '</div><div class="slots">' + D.sampleSlots.map(function (s) { return '<label><input type="checkbox" name="slot" value="' + s + '"><span>' + s + '</span></label>'; }).join('') + '</div><p class="fine">Week of January 4, 2027. Open times shown are ' + smp('sample times') + '</p>'; return out; }

  P.lessons = function () {
    return head('Private lessons', 'Lessons', 'One on one work with a UBA instructor. $55 for 30 minutes.') +
      '<section class="sec"><div class="wrap split split--form"><div><h2 class="h2">Instructors</h2><div class="inst">' + D.lessons.map(function (l) { return '<div class="instc">' + (l.img ? '<div class="pic pic--face"><img src="' + l.img + '" alt="' + esc(l.name) + '" loading="lazy"></div>' : ring(l.name.split(' ').map(function (w) { return w[0]; }).join(''), 'ring--face')) + '<div><b>' + l.name + '</b><span>' + l.what + '</span><i>' + (l.direct ? 'Pay the instructor directly' : money(l.price) + ' per 30 minutes') + '</i></div></div>'; }).join('') + '</div>' +
      '<p class="note">Members get a discount on lessons. Only UBA instructors give private lessons in the building.</p><p class="src">Instructors and prices are from the club\'s online booking page.</p></div>' +
      '<form class="form form--card sample-form" id="lessonForm" data-calc="slots" data-done="Your lesson times would be booked."><h3>Book a lesson</h3>' + step(1, 'Pick an instructor') + '<div class="opts">' + D.lessons.map(function (l, i) { return '<label class="opt"><input type="radio" name="unit" value="' + l.name + '" data-price="' + l.price + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + l.name + '</b><i>' + l.what + (l.direct ? ', pay instructor directly' : ', ' + money(l.price) + ' per 30 min') + '</i></span></label>'; }).join('') + '</div>' + step(2, 'Pick a day, then tap your times') + slotGrid() + step(3, 'Player and parent') + people('Player') + totalBar('Total for <i data-count>0</i> lessons') + sendBtn('Book lessons') + '</form></div></section>';
  };

  P.cages = function () {
    return head('Reserve time', 'Cages and turf', 'Tunnels, machine cages and full turf quads by the half hour.') +
      '<section class="sec"><div class="wrap split split--form"><div><div class="rents">' + D.rentals.map(function (r) { return '<div class="rent">' + (r.img ? '<div class="pic" style="aspect-ratio:4/3"><img src="' + r.img + '" alt="' + esc(r.name) + '" loading="lazy"></div>' : '') + '<div class="rent__b"><b>' + money(r.price) + ' <i>per 30 min</i></b><h3>' + r.name + '</h3><p>' + r.note + '</p></div></div>'; }).join('') + '</div><p class="note">January to April pricing. A quad is $150 per hour without team memberships. Members can reserve tunnels at no cost with a member pass in the UBA Nebraska app.</p><p class="src">Prices are from the club\'s pricing and booking pages.</p></div>' +
      '<form class="form form--card sample-form" id="cageForm" data-calc="slots" data-done="Your cage time would be reserved."><h3>Reserve a cage</h3>' + step(1, 'What do you need?') + '<div class="opts">' + D.rentals.map(function (r, i) { return '<label class="opt"><input type="radio" name="unit" value="' + r.name + '" data-price="' + r.price + '"' + (i === 1 ? ' checked' : '') + '><span><b>' + r.name + '</b><i>' + money(r.price) + ' per 30 min</i></span></label>'; }).join('') + '</div>' + step(2, 'Pick a day, then tap your half hours') + slotGrid() + step(3, 'Who is it for?') + '<div class="grid2">' + field('Name', 'n') + field('Email', 'e', 'email') + field('Mobile', 'p', 'tel') + field('Team (optional)', 't', 'text', '') + '</div>' + totalBar('Total for <i data-count>0</i> half hours') + sendBtn('Reserve') + '</form></div></section>' +
      sec('Memberships', '<div class="mem">' + D.memberships.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + money(m[2]) + '</b><i>' + m[1] + '</i></div>'; }).join('') + '</div><p class="note">Memberships can be frozen for an injury or an extended vacation. The college membership is sold at the front desk with a valid student ID.</p>', 'sec--bone', 'Train on your own schedule');
  };

  P.facility = function () {
    return head('Home of the Tigers', 'Facility', 'Ultimate Baseball Academy is the largest indoor baseball and softball training building in Nebraska.') +
      '<section class="sec"><div class="wrap">' + pic('img/facility/interior.jpg', 900, 313, 'Turf quads and upper level tunnels at UBA', '', true) + '<div class="split split--gap"><div><h2 class="h2">What is inside</h2><ul class="ticks"><li><b>Turf quads</b><span>75 by 75 foot turf fields with drop down tunnels. Winter practices use the infield, left, center and right field quads.</span></li><li><b>Tunnels</b><span>Batting tunnels on two levels for team practice, lessons and rentals.</span></li><li><b>Hack Attack and HitTrax</b><span>Machine cages, plus HitTrax for exit speed and distance on every swing.</span></li><li><b>Weight room and Rapsodo Pro</b><span>Used by the Clutch Performance program for pitchers and hitters.</span></li></ul><div class="btns"><a class="btn btn--red" href="cages.html">Reserve a cage</a><a class="btn btn--ink" href="lessons.html">Book a lesson</a></div></div>' +
      '<div class="info"><h3>Visit</h3><p><b>' + C.home + '</b><br>' + C.addr1 + '<br>' + C.addr2 + '</p><p><a href="' + tel(C.phone) + '">' + C.phone + '</a></p><h3>Hours</h3><ul class="hours">' + C.hours.map(function (h) { return '<li><span>' + h[0] + '</span><b>' + h[1] + '</b></li>'; }).join('') + '</ul><p class="src">Fall hours as posted by the club.</p><a class="tlink" href="https://maps.google.com/?q=4225+S+121st+Plaza+Omaha+NE+68137" target="_blank" rel="noopener">Open in Maps</a></div></div></div></section>' +
      '<section class="sec sec--bone"><div class="wrap split"><div>' + pic('img/facility/uba-etc.jpg', 16, 9, 'UBA and Elkhorn Training Camp', '', true) + '</div><div><p class="kicker">Second location</p><h2 class="h2">Elkhorn Tigers at ETC</h2><p>UBA partnered with Elkhorn Training Camp to bring Tigers teams to Elkhorn. Elkhorn teams practice at ETC twice a week in the winter and play home games mostly at Kelly Fields.</p><ul class="ticks"><li><b>Dual membership</b><span>Use UBA or ETC, whichever works better that day.</span></li><li><b>Two private lessons</b><span>Each player gets two lessons at ETC with an instructor of their choice.</span></li></ul><a class="btn btn--ink" href="teams.html">See the Elkhorn teams</a></div></div></section>' +
      '<section class="sec"><div class="wrap split"><div><p class="kicker">UBA Nebraska app</p><h2 class="h2">Book from your phone</h2><p>Reserve a tunnel, Hack Attack or HitTrax, buy lessons and pay invoices in the UBA Nebraska app for iPhone and Android. Members reserve at no cost with a member pass.</p></div><div>' + pic('img/facility/exterior.jpg', 5, 4, 'UBA exterior', 'pic--ext', true) + '</div></div></section>';
  };

  P.player = function () {
    return head('Player page ' , 'Sample Player', 'This is a made up player to show what each Tiger could have. No real player is shown here.') +
      '<section class="sec"><div class="wrap split"><div class="pcard">' + ring('SP', 'ring--xl ring--red') + '<h2>Sample Player ' + smp() + '</h2><p>14U Omaha Tigers &middot; No. 00</p><dl><div><dt>Positions</dt><dd>SS / RHP</dd></div><div><dt>Bats / Throws</dt><dd>R / R</dd></div><div><dt>Class</dt><dd>2031</dd></div></dl></div>' +
      '<div><h2 class="h2">Season line ' + smp() + '</h2><div class="tblwrap"><table class="tbl"><thead><tr><th>G</th><th>AVG</th><th>H</th><th>RBI</th><th>SB</th></tr></thead><tbody><tr><td>00</td><td>.000</td><td>00</td><td>00</td><td>00</td></tr></tbody></table></div><p>Each player page can carry a team photo, a short note from the coach, tournament results and season stats pulled in from the scorebook app. Parents choose what shows.</p><p class="src">Player pages for 14U and under would show first name and last initial and no individual photos unless the club decides otherwise.</p><a class="btn btn--ink" href="teams.html">Back to teams</a></div></div></section>';
  };

  P.coaches = function () {
    return head('Who runs it', 'Coaches and staff', 'The Tigers are run out of Ultimate Baseball Academy by people who are in the building every day.') +
      sec('Leadership', '<div class="lead">' + D.contacts.map(function (c) { return '<div class="leadc">' + ring(c.name.split(' ').map(function (w) { return w[0]; }).join(''), 'ring--face') + '<div><b>' + c.name + '</b><span>' + c.role + '</span>' + (c.note ? '<p>' + c.note + '</p>' : '') + '<p><a href="mailto:' + c.email + '">' + c.email + '</a><br><a href="' + tel(c.phone) + '">' + c.phone + '</a></p></div></div>'; }).join('') + '</div>', '', 'Omaha Tigers') +
      sec('Head coaches', '<div class="coachg">' + D.teams.map(function (t) { return '<a href="team.html?id=' + t.id + '"><b>Coach ' + esc(t.coach) + '</b><span>' + esc(tname(t)) + '</span></a>'; }).join('') + '</div><p class="src">As listed on the club\'s Tigers page. Bios and photos can be added to each coach as the club sends them.</p>', 'sec--bone', D.teams.length + ' teams') +
      sec('Instructors', '<div class="inst inst--grid">' + D.instructors.map(function (l) { return '<div class="instc">' + (l.img ? '<div class="pic pic--face"><img src="' + l.img + '" alt="' + esc(l.name) + '" loading="lazy"></div>' : ring(l.name.split(' ').map(function (w) { return w[0]; }).join(''), 'ring--face')) + '<div><b>' + l.name + '</b><span>' + l.role + '</span>' + (l.bio ? '<i>' + l.bio + '</i>' : '') + '</div></div>'; }).join('') + '</div><div class="btns"><a class="btn btn--red" href="lessons.html">Book a lesson</a><a class="btn btn--ink" href="clinics.html#clutch">Clutch Performance</a></div>', '', 'Academy') +
      '<section class="sec sec--ink"><div class="wrap split"><div><p class="kicker kicker--light">MD West ONE</p><h2 class="h2">Team doctors</h2><p>MD West ONE is the official medical partner of UBA. Athletes, families, coaches and staff can book directly with the UBA team doctors, often the same day or within a day or two.</p></div><ul class="ticks ticks--light">' + D.doctors.map(function (d) { var p = d.split(', '); return '<li><b>' + p[0] + '</b><span>' + p.slice(1).join(', ') + '</span></li>'; }).join('') + '</ul></div></section>' +
      sec('', '<blockquote class="mission">' + C.mission + '<cite>UBA mission statement</cite></blockquote>', '');
  };

  P.photos = function () {
    return head('Gallery', 'Photos', 'The building, the turf and the gear. Tap a photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) { return '<figure class="' + (p[1] / p[2] > 2 ? 'gal--wide' : '') + '">' + pic(p[0], p[1], p[2], p[3], '', true) + '<figcaption>' + p[3] + '</figcaption></figure>'; }).join('') + '</div><div class="empty"><b>Team photos go here</b><p>Each team gets its own album for team pictures and championship photos, added from a phone by the coach or team parent.</p></div></div></section>';
  };

  P.news = function () { return head('From the club', 'News', 'Results, sign ups and updates from the Tigers and UBA.') + '<section class="sec"><div class="wrap"><div class="news news--all">' + D.news.map(newsCard).join('') + '</div></div></section>'; };

  P.gear = function () { return head('Team store', 'Tigers gear', 'Tees, hoodies and practice wear with the Tigers marks. Orders are placed in the club\'s team store.') + '<section class="sec"><div class="wrap"><div class="gear">' + D.gear.map(gearCard).join('') + '</div><div class="btns btns--c"><a class="btn btn--red" href="' + C.store + '" target="_blank" rel="noopener">Open the team store</a></div><p class="src">Items and starting prices are from the club\'s Omaha Tigers team store. Tapping an item opens the store in a new tab.</p></div></section>' + sec('Uniform package', '<ul class="ticks"><li><b>New Balance, head to toe</b><span>1 practice jersey, 1 pair of practice shorts, 2 pairs of game pants, 2 game jerseys and 1 hat are included with a roster spot.</span></li></ul>', 'sec--bone', 'Included with the team'); };

  P.contact = function () {
    return head('Get in touch', 'Contact', 'Questions about teams, tryouts, lessons or the building.') +
      '<section class="sec"><div class="wrap split split--form"><div><div class="lead lead--stack">' + D.contacts.map(function (c) { return '<div class="leadc">' + ring(c.name.split(' ').map(function (w) { return w[0]; }).join(''), 'ring--face') + '<div><b>' + c.name + '</b><span>' + c.role + '</span><p><a href="mailto:' + c.email + '">' + c.email + '</a><br><a href="' + tel(c.phone) + '">' + c.phone + '</a></p></div></div>'; }).join('') + '</div><div class="info"><h3>' + C.home + '</h3><p>' + C.addr1 + '<br>' + C.addr2 + '</p><ul class="hours">' + C.hours.map(function (h) { return '<li><span>' + h[0] + '</span><b>' + h[1] + '</b></li>'; }).join('') + '</ul><p>Looking for one coach? Open the <a href="teams.html">team page</a> and message them there.</p></div></div>' +
      '<form class="form form--card sample-form" data-done="Your message would be on its way to the Tigers."><h3>Send a message</h3>' + seg('about', ['Teams', 'Tryouts', 'Lessons', 'Bring my team', 'Other']) + '<div class="grid2">' + field('Your name', 'n') + field('Email', 'e', 'email') + field('Mobile (optional)', 'p', 'tel', '') + '<label class="fld"><span>Player age group</span><select name="a"><option>Not sure</option>' + AGES.map(function (a) { return '<option>' + a + '</option>'; }).join('') + '</select></label></div><label class="fld"><span>Message</span><textarea name="m" rows="4" required></textarea></label>' + sendBtn('Send message') + '</form></div></section>';
  };

  app.innerHTML = shell((P[page] || P.index)());

  /* menu */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () { var o = menu.hidden; menu.hidden = !o; burger.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('menu-open', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img');
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('lb-open'); }
  document.addEventListener('click', function (e) { var p = e.target.closest('[data-full]'); if (p) { lbi.src = p.getAttribute('data-full'); lbi.alt = p.querySelector('img').alt; lb.hidden = false; document.body.classList.add('lb-open'); } else if (!lb.hidden && e.target.closest('.lb')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); document.activeElement.click(); } });

  /* running totals */
  function recalc(f) {
    var kind = f.getAttribute('data-calc'), tot = f.querySelector('[data-total]'), n = 0;
    if (!kind || !tot) return 0;
    var u = f.querySelector('input[data-price]:checked'), price = u ? +u.getAttribute('data-price') : 0;
    if (kind === 'pack') n = price;
    if (kind === 'slots') { var c = f.querySelectorAll('input[name=slot]:checked').length; n = c * price; var ce = f.querySelector('[data-count]'); if (ce) ce.textContent = c; }
    tot.textContent = money(n); return n;
  }
  Array.prototype.forEach.call(document.querySelectorAll('form[data-calc]'), function (f) { f.addEventListener('change', function () { recalc(f); }); recalc(f); });

  /* every form is a sample */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.getAttribute('data-calc') === 'slots' && !f.querySelector('input[name=slot]:checked')) { var s = f.querySelector('.slots'); s.classList.add('slots--need'); s.scrollIntoView({ block: 'center' }); return; }
      var lines = [], tot = f.querySelector('[data-total]');
      Array.prototype.forEach.call(f.querySelectorAll('input[type=radio]:checked'), function (r) { lines.push(r.value); });
      var sl = Array.prototype.map.call(f.querySelectorAll('input[name=slot]:checked'), function (c) { return c.value; }); if (sl.length) lines.push(sl.join(', '));
      var box = document.createElement('div'); box.className = 'done' + (f.classList.contains('form--card') ? ' done--card' : ''); box.setAttribute('role', 'status');
      box.innerHTML = '<span class="ring ring--gold"><b>OK</b></span><h3>Sample site. Nothing was sent.</h3><p>' + esc(f.getAttribute('data-done') || '') + ' On the live site the club would get this and you would get a confirmation email.</p>' + (lines.length ? '<ul>' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') + (tot ? '<p class="done__t">Total: <b>' + tot.textContent + '</b></p>' : '');
      f.parentNode.replaceChild(box, f); box.scrollIntoView({ block: 'center' });
    });
  });
})();
