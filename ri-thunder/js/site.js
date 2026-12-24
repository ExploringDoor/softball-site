/* Rhode Island Thunder sample site. Plain JS, no build step. data.js and rosters.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.RIT, C = D.club, TEAMS = window.RIT_TEAMS, ALUMNI = window.RIT_ALUMNI;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function range(s, e, noYear) {
    var a = dt(s), b = dt(e || s), y = noYear ? '' : ', ' + b.getFullYear();
    if (+a === +b) return MON[a.getMonth()] + ' ' + a.getDate() + y;
    if (a.getMonth() === b.getMonth()) return MON[a.getMonth()] + ' ' + a.getDate() + ' to ' + b.getDate() + y;
    return MON[a.getMonth()] + ' ' + a.getDate() + ' to ' + MON[b.getMonth()] + ' ' + b.getDate() + y;
  }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function bolt() { return '<svg class="bolt" viewBox="0 0 16 24" aria-hidden="true"><path d="M10.5 0 1 13.2h5.6L4.4 24 15 9.6H9.2z"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + bolt() + '<span>' + esc(t) + '</span></p>'; }
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function ini(a, b) { return (a.charAt(0) + (b ? b.charAt(0) : '')).toUpperCase(); }
  function hsPlayers() { var out = []; TEAMS.forEach(function (t) { if (t.age !== '14U') t.roster.forEach(function (p) { out.push({ p: p, t: t }); }); }); return out; }
  function face(src, first, last, cls) {
    return '<div class="face ' + (cls || '') + '">' + (src ? '<img src="' + src + '" alt="' + esc(first + ' ' + last) + '" loading="lazy">' : '<span aria-hidden="true">' + ini(first, last) + '</span>') + '</div>';
  }
  function pic(src, w, h, alt, cls, zoom) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (zoom ? ' data-full="' + src + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>';
  }
  function head(kicker, title, sub) {
    return '<section class="phead"><div class="wrap">' + eyebrow(kicker) + '<h1>' + title + '</h1>' + (sub ? '<p class="phead__sub">' + sub + '</p>' : '') + '</div><div class="phead__slash" aria-hidden="true"></div></section>';
  }
  function commitLabel(c) { return c === 'Committed' ? 'Committed' : c; }

  var NAV = [['index.html', 'Home', 'home'], ['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['commits.html', 'Commits', 'commits'], ['schedule.html', 'Schedule', 'schedule'], ['events.html', 'Showcases', 'events'], ['tryouts.html', 'Tryouts', 'tryouts'], ['news.html', 'News', 'news']];
  var MORE = [['coaches.html', 'Coaches', 'coaches'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos'], ['register.html', 'Register', 'register'], ['contact.html', 'Contact', 'contact']];
  var ALIAS = { team: 'teams', player: 'players' };

  function shell(inner) {
    var cur = ALIAS[page] || page;
    function li(n) { return '<a href="' + n[0] + '"' + (n[2] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="wrap top__in"><a class="top__logo" href="index.html" aria-label="Rhode Island Thunder home"><img src="img/logo.png" alt="Rhode Island Thunder Gold" width="1000" height="337"></a>' +
      '<nav class="top__nav" aria-label="Main">' + NAV.slice(1).map(li).join('') + '</nav><details class="top__more"><summary>More</summary><div>' + MORE.map(li).join('') + '</div></details>' +
      '<a class="btn btn--gold top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i><i></i></button></div>' +
      '<div class="menu" id="menu" hidden><div class="wrap"><div class="menu__grid">' + NAV.concat(MORE).map(li).join('') + '</div>' +
      '<p class="menu__call">Call or text Dave Lotti <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div></div></header>' +
      '<main id="main">' + inner + '</main>' +
      '<footer class="foot"><div class="wrap foot__in"><img class="foot__logo" src="img/logo.png" alt="" width="1000" height="337">' +
      '<nav class="foot__nav" aria-label="Footer">' + NAV.slice(1).concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="foot__line">' + C.social.map(function (s) { return '<a href="' + s.url + '" rel="noopener" target="_blank">' + s.label + '</a>'; }).join(' ') + ' <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '<p class="foot__note">Sample site built for Rhode Island Thunder by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" id="lb" hidden><button class="lb__x" id="lbx" aria-label="Close photo">Close</button><img id="lbimg" alt=""></div>';
  }

  /* ---------- shared blocks ---------- */
  function teamCard(t) {
    var com = t.roster.filter(function (p) { return p.c; }).length;
    return '<a class="tcard" href="team.html?id=' + t.id + '"><div class="pic tcard__pic" style="aspect-ratio:880/512"><img src="' + t.photo + '" alt="' + esc(t.name) + ' team photo" loading="lazy"></div>' +
      '<div class="tcard__body"><span class="tag tag--' + t.level.toLowerCase() + '">' + t.age + ' ' + t.level + '</span><h3>' + esc(t.name) + '</h3><p>' + t.roster.length + ' players' + (com ? ', ' + com + ' committed' : '') + '</p></div></a>';
  }
  function commitCard(o) {
    var p = o.p;
    return '<a class="ccard" href="player.html?id=' + p.id + '">' + face(p.ph, p.f, p.l, 'face--tall') + '<div class="ccard__body"><b>' + esc(p.f + ' ' + p.l) + '</b><span class="ccard__col">' + esc(commitLabel(p.c)) + '</span><i>Class of ' + p.g + '</i></div></a>';
  }
  function playerCard(o) {
    var p = o.p, t = o.t;
    return '<a class="pcard" href="player.html?id=' + p.id + '" data-grad="' + p.g + '" data-team="' + t.id + '" data-com="' + (p.c ? 1 : 0) + '" data-name="' + esc((p.f + ' ' + p.l).toLowerCase()) + '">' + face(p.ph, p.f, p.l, 'face--tall') +
      '<div class="pcard__body"><span class="pcard__num">#' + esc(p.n) + '</span><b>' + esc(p.f + ' ' + p.l) + '</b><span>' + p.g + (p.pos ? ' · ' + esc(p.pos) : '') + '</span><i>' + esc(t.short) + '</i>' + (p.c ? '<em>' + esc(commitLabel(p.c)) + '</em>' : '') + '</div></a>';
  }
  function schedRows(list) {
    return '<ul class="sched">' + list.map(function (g) {
      var a = dt(g.s), past = dt(g.e) < TODAY;
      return '<li class="' + (past ? 'is-past' : '') + '"><div class="dtile"><span>' + MON[a.getMonth()] + '</span><b>' + a.getDate() + '</b></div><div><b>' + esc(g.name) + '</b><span>' + range(g.s, g.e) + (g.where ? ' · ' + esc(g.where) : '') + (g.team ? ' · ' + esc(g.team) : '') + '</span></div>' + (past ? '<i>Played</i>' : '<i class="up">Upcoming</i>') + '</li>';
    }).join('') + '</ul>';
  }
  function eventCard(e) {
    return '<article class="ecard' + (e.past ? ' is-past' : '') + '" id="e-' + e.id + '"><div class="ecard__date"><span>' + MON[dt(e.s).getMonth()] + '</span><b>' + dt(e.s).getDate() + '</b><i>' + dt(e.s).getFullYear() + '</i></div><div class="ecard__body"><h3>' + esc(e.name) + '</h3><p class="ecard__meta">' + range(e.s, e.e) + ' · ' + esc(e.who) + (e.time ? ' · ' + e.time : '') + '</p><p>' + esc(e.blurb) + '</p><p class="ecard__where">' + esc(e.where) + '</p>' +
      (e.facts.length ? '<ul class="ticks">' + e.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') +
      (e.past ? '<span class="tag tag--quiet">Held this fall</span>' : '<a class="btn btn--navy btn--sm" href="events.html?e=' + e.id + '#signup">Sign up</a>') + '</div></article>';
  }
  function sampleNote(t) { return '<p class="formnote">' + smp('Sample form') + ' ' + (t || 'This is a sample site. Nothing you type here is sent anywhere.') + '</p>'; }
  function field(label, name, type, req, extra) { return '<label class="fld"><span>' + label + (req ? '' : ' <em>optional</em>') + '</span><input type="' + (type || 'text') + '" name="' + name + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></label>'; }
  function sel(label, name, opts) { return '<label class="fld"><span>' + label + '</span><select name="' + name + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; }
  function done(title, lines) { return '<div class="done" role="status" tabindex="-1">' + bolt() + '<h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__s">Sample site: nothing was sent and no one was contacted.</p></div>'; }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var d1 = ALUMNI.filter(function (a) { return a[4] === 'D1'; }).length, cols = {}; ALUMNI.forEach(function (a) { cols[a[2]] = 1; });
    var com = hsPlayers().filter(function (o) { return o.p.c && o.p.c !== 'Committed' && o.p.ph; });
    var show = ['18u-national-lotti-lexitomaselli', '18u-national-lotti-alexisnisyrios', '18u-national-lotti-bellabourque', '18u-national-lotti-adriannacondrad', '16u-national-lotti-josefinalieto', '16u-national-lotti-lydiarocky', '16u-national-hopkins-lotti-matteamello', '18u-gold-wilson-lucykaiser'];
    var picks = show.map(function (id) { return com.filter(function (o) { return o.p.id === id; })[0]; }).filter(Boolean);
    var up = D.events.filter(function (e) { return !e.past; }).slice(0, 4);
    return '<section class="hero"><div class="wrap hero__in"><div class="hero__copy"><img class="hero__logo" src="img/logo.png" alt="Rhode Island Thunder Gold" width="1000" height="337">' +
      '<h1>New England\'s college prep softball program since ' + C.founded + '.</h1>' +
      '<p class="hero__sub">Girls fastpitch, 10U through 18U, playing local, regional and national schedules out of ' + C.area + '.</p>' +
      '<div class="hero__btns"><a class="btn btn--navy" href="tryouts.html">Tryouts and evals</a><a class="btn btn--line" href="commits.html">College commits</a></div></div>' +
      '<div class="hero__photo"><div class="pic hero__pic"><img src="img/photos/celebrate.webp" alt="Thunder players celebrate at the dugout fence" fetchpriority="high"></div></div></div><div class="hero__slash" aria-hidden="true"></div></section>' +

      '<section class="nums"><div class="wrap"><div class="nums__grid"><div><b>' + ALUMNI.length + '</b><span>alumni on the club\'s college list</span></div><div><b>' + d1 + '</b><span>of them Division 1</span></div><div><b>' + Object.keys(cols).length + '</b><span>different colleges</span></div><div><b>' + hsPlayers().filter(function (o) { return o.p.c; }).length + '</b><span>current players committed</span></div></div><p class="nums__src">Counted from the club\'s alumni page and its 2027 team brochures.</p></div></section>' +

      '<section class="sec"><div class="wrap">' + eyebrow('2026-27 teams') + '<div class="sec__head"><h2>Eight teams, one program</h2><a class="more" href="teams.html">All teams</a></div><div class="tgrid">' + TEAMS.slice(0, 4).map(teamCard).join('') + '</div></div></section>' +

      '<section class="sec sec--pale"><div class="wrap">' + eyebrow('Committed') + '<div class="sec__head"><h2>Where the current group is headed</h2><a class="more" href="commits.html">All commits and alumni</a></div><div class="cgrid cgrid--8">' + picks.map(commitCard).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap split"><div>' + eyebrow('On the national stage') + '<h2>5th at PGF Premier Nationals</h2><p class="lede">The 16U National Lotti team finished 5th out of about 80 teams in Anaheim in 2021. The club calls it the highest finish ever by a Northeast team.</p><ul class="honors">' + D.honors.slice(1, 5).map(function (h) { return '<li><b>' + h.y + '</b><span>' + esc(h.t) + '</span></li>'; }).join('') + '</ul><a class="more" href="schedule.html#results">All program highlights</a></div>' +
      '<div>' + pic('img/photos/group-smile.webp', 1080, 400, 'A Thunder Gold team crowds together for a photo', 'pic--round') + pic('img/photos/huddle-light.webp', 1080, 425, 'Thunder players gather on the infield grass', 'pic--round pic--gap') + '</div></div></section>' +

      '<section class="sec sec--navy"><div class="wrap">' + eyebrow('Showcases we run') + '<div class="sec__head"><h2>' + D.collegesSummer2026 + ' colleges came to our summer showcase</h2><a class="more" href="events.html">All showcases and camps</a></div><p class="lede lede--light">Rhode Island Thunder runs New England\'s Finest, the Bay State College Showcase and the Fall Tune Up. Here is what is open for 2027.</p><div class="uplist">' + up.map(function (e) { return '<a href="events.html#e-' + e.id + '"><div class="dtile dtile--gold"><span>' + MON[dt(e.s).getMonth()] + '</span><b>' + dt(e.s).getDate() + '</b></div><div><b>' + esc(e.name) + '</b><span>' + range(e.s, e.e) + ' · ' + esc(e.who) + '</span></div></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap">' + eyebrow('News') + '<div class="sec__head"><h2>From the club</h2><a class="more" href="news.html">All news</a></div><div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div></div></section>' +

      '<section class="cta"><div class="wrap cta__in"><div><h2>A few roster spots are still open</h2><p>National, Gold and Regional teams and Hops FP. Ask about a private tryout or workout.</p></div><div class="cta__btns"><a class="btn btn--gold" href="tryouts.html">Ask for a tryout</a><a class="btn btn--ghost" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  };
  function newsCard(n) { return '<a class="ncard" href="news.html#' + n.id + '"><span class="ncard__k">' + esc(n.date ? range(n.date) : n.kicker) + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p><span class="more">Read</span></a>'; }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    return head('2026-27', 'Teams', 'The eight teams listed on the club\'s site this season, each with its 2027 roster. The program runs 10U through 18U with Hops FP.') +
      '<section class="sec"><div class="wrap"><div class="tgrid tgrid--2">' + TEAMS.map(teamCard).join('') + '</div></div></section>' +
      '<section class="sec sec--pale"><div class="wrap split"><div>' + eyebrow('The full ladder') + '<h2>One organization, 10U to 18U</h2><p class="lede">Since the June 2025 merger with Hops FP, players can stay in one organization through their whole softball journey. These are the programs named in the club\'s release.</p></div><ul class="plist">' + D.programs.map(function (p) { return '<li>' + bolt() + esc(p) + '</li>'; }).join('') + '</ul></div></section>';
  };

  P.team = function () {
    var t = team(qs('id')) || TEAMS[0], young = t.age === '14U';
    var com = t.roster.filter(function (p) { return p.c; });
    document.title = t.name + ' | Rhode Island Thunder';
    var rows = t.roster.map(function (p) {
      var nm = esc(p.f + ' ' + p.l), sub = '<span class="sub">' + (p.c ? '<em>' + esc(commitLabel(p.c)) + '</em>' : esc([p.pos, p.bt].filter(Boolean).join(' · '))) + '</span>';
      return '<tr><td class="num">' + esc(p.n) + '</td><td class="who">' + (young ? '<div><b>' + nm + '</b>' + sub + '</div>' : '<a href="player.html?id=' + p.id + '">' + face(p.ph, p.f, p.l, 'face--sm') + '<div><b>' + nm + '</b>' + sub + '</div></a>') + '</td><td>' + p.g + '</td><td>' + esc(p.pos || '') + '</td><td>' + esc(p.bt || '') + '</td><td class="col">' + (p.c ? esc(commitLabel(p.c)) : '') + '</td></tr>';
    }).join('');
    return '<section class="thead"><div class="wrap thead__in"><div><a class="back" href="teams.html">All teams</a>' + eyebrow(t.age + ' ' + t.level + ' · 2026-27') + '<h1>' + esc(t.name) + '</h1><p class="phead__sub">' + t.roster.length + ' players' + (com.length ? ', ' + com.length + ' committed to play in college' : '') + '.</p>' +
      (t.note ? '<p class="callout">' + bolt() + esc(t.note) + '</p>' : '') + '</div>' + pic(t.photo, 880, 512, t.name + ' team photo', 'pic--round thead__pic', true) + '</div></section>' +
      '<section class="sec"><div class="wrap">' + eyebrow('Roster') + '<h2>2027 roster</h2><div class="tablewrap"><table class="roster"><thead><tr><th>#</th><th>Player</th><th>Grad</th><th>Pos</th><th>B/T</th><th>College</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="fine">Roster, positions and commitments as printed in the club\'s 2027 team brochure.' + (young ? ' Player photos are not shown for 14U.' : '') + '</p></div></section>' +
      '<section class="sec sec--pale"><div class="wrap split"><div>' + eyebrow('Schedule') + '<h2>Where this team plays</h2>' + schedRows(t.sched) + '</div><div>' + eyebrow('Staff') + '<h2>Coaches</h2><ul class="staffmini">' + t.coaches.map(function (c) { return '<li><div class="face face--sm"><span aria-hidden="true">' + ini(c[0].split(' ')[0], c[0].split(' ')[1]) + '</span></div><div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div></li>'; }).join('') + '</ul><p class="fine">College coaches: reach recruiting coordinator Bob Rossi at <a href="tel:4015299331">401-529-9331</a>.</p>' + (t.x ? '<p class="fine">Team updates on X: @' + esc(t.x) + '</p>' : '') + '<a class="btn btn--navy btn--sm" href="coaches.html">Meet the staff</a></div></div></section>';
  };

  /* ---------- PLAYERS BOARD ---------- */
  P.players = function () {
    var all = hsPlayers(), grads = {}; all.forEach(function (o) { grads[o.p.g] = 1; });
    return head('For college coaches', 'Players board', all.length + ' players on the 16U and 18U rosters. Filter by grad year or team, or show only players who are still uncommitted.') +
      '<section class="sec"><div class="wrap"><div class="filters" id="pf"><label class="fld fld--search"><span>Search by name</span><input type="search" id="pq" placeholder="Type a name"></label>' +
      '<div class="chips" role="group" aria-label="Grad year"><button class="chip is-on" data-g="">All years</button>' + Object.keys(grads).sort().map(function (g) { return '<button class="chip" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
      '<div class="filters__row"><label class="fld"><span>Team</span><select id="pt"><option value="">All teams</option>' + TEAMS.filter(function (t) { return t.age !== '14U'; }).map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></label><label class="check"><input type="checkbox" id="pu"><span>Uncommitted only</span></label></div></div>' +
      '<p class="count" id="pcount" aria-live="polite"></p><div class="pgrid" id="pgrid">' + all.map(playerCard).join('') + '</div>' +
      '<div class="samplebar"><div><b>See what a full recruiting profile can hold</b><span>Measurables, schedule and a contact button that routes to the club. ' + smp() + '</span></div><a class="btn btn--line btn--sm" href="player.html?id=sample">Open the sample profile</a></div>' +
      '<p class="fine">Names, numbers, grad years, positions and photos are the ones the club prints in its 2027 team brochures. Player contact details are not shown on this site.</p></div></section>';
  };

  P.player = function () {
    var id = qs('id'), o = hsPlayers().filter(function (x) { return x.p.id === id; })[0];
    if (id === 'sample' || !o) return samplePlayer();
    var p = o.p, t = o.t; document.title = p.f + ' ' + p.l + ' | Rhode Island Thunder';
    var mates = t.roster.filter(function (m) { return m.id !== p.id; }).slice(0, 6);
    return '<section class="prof"><div class="wrap prof__in">' + face(p.ph, p.f, p.l, 'face--hero') + '<div class="prof__copy"><a class="back" href="players.html">Players board</a><p class="prof__num">#' + esc(p.n) + '</p><h1>' + esc(p.f) + ' <span>' + esc(p.l) + '</span></h1>' +
      '<dl class="facts"><div><dt>Class</dt><dd>' + p.g + '</dd></div>' + (p.pos ? '<div><dt>Position</dt><dd>' + esc(p.pos) + '</dd></div>' : '') + (p.bt ? '<div><dt>Bats / throws</dt><dd>' + esc(p.bt) + '</dd></div>' : '') + '<div><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></dd></div></dl>' +
      (p.c ? '<p class="commit">' + bolt() + (p.c === 'Committed' ? 'Committed to play in college' : 'Committed to <b>' + esc(p.c) + '</b>') + '</p>' : '<p class="commit commit--open">' + bolt() + 'Uncommitted, class of ' + p.g + '</p>') + '</div></div></section>' +
      '<section class="sec"><div class="wrap split"><div>' + eyebrow('See her play') + '<h2>' + esc(t.name) + ' schedule</h2>' + schedRows(t.sched) + '</div>' +
      '<div class="card card--navy">' + eyebrow('College coaches') + '<h2>Ask about ' + esc(p.f) + '</h2><p>Recruiting for every Thunder player goes through recruiting coordinator Bob Rossi. Call <a href="tel:4015299331">401-529-9331</a> or send a note here.</p><form class="form form--dark" data-sample="coach" novalidate>' + field('Your name', 'n', 'text', true) + field('College or program', 'c', 'text', true) + field('Email', 'e', 'email', true) + '<label class="fld"><span>Note <em>optional</em></span><textarea name="m" rows="3"></textarea></label><button class="btn btn--gold" type="submit">Send to the recruiting coordinator</button>' + sampleNote() + '</form></div></div></section>' +
      '<section class="sec sec--pale"><div class="wrap">' + eyebrow('Teammates') + '<h2>More from ' + esc(t.name) + '</h2><div class="pgrid">' + mates.map(function (m) { return playerCard({ p: m, t: t }); }).join('') + '</div></div></section>';
  };
  function samplePlayer() {
    var s = D.samplePlayer; document.title = 'Sample player profile | Rhode Island Thunder';
    return '<section class="prof"><div class="wrap prof__in">' + face('', 'S', 'P', 'face--hero') + '<div class="prof__copy"><a class="back" href="players.html">Players board</a><p class="prof__num">#' + s.n + ' ' + smp('Sample profile, not a real player') + '</p><h1>Sample <span>Player</span></h1><dl class="facts"><div><dt>Class</dt><dd>' + s.g + '</dd></div><div><dt>Position</dt><dd>' + s.pos + '</dd></div><div><dt>Bats / throws</dt><dd>' + s.bt + '</dd></div><div><dt>Team</dt><dd>' + s.team + '</dd></div></dl><p class="commit commit--open">' + bolt() + 'Uncommitted, class of ' + s.g + '</p></div></div></section>' +
      '<section class="sec"><div class="wrap split"><div>' + eyebrow('Measurables') + '<h2>Numbers a coach can scan ' + smp() + '</h2><dl class="meas">' + s.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl><p class="fine">' + smp() + ' Every number on this page is made up to show the layout.</p><p>' + esc(s.about) + '</p></div>' +
      '<div class="card card--navy">' + eyebrow('College coaches') + '<h2>Ask about this player</h2><p>The contact button goes to the club recruiting coordinator, never to the player.</p><form class="form form--dark" data-sample="coach" novalidate>' + field('Your name', 'n', 'text', true) + field('College or program', 'c', 'text', true) + field('Email', 'e', 'email', true) + '<button class="btn btn--gold" type="submit">Send to the recruiting coordinator</button>' + sampleNote() + '</form></div></div></section>';
  }

  /* ---------- COMMITS AND ALUMNI ---------- */
  P.commits = function () {
    var com = hsPlayers().filter(function (o) { return o.p.c; }).sort(function (a, b) { return a.p.g - b.p.g || (a.p.c === 'Committed') - (b.p.c === 'Committed') || a.p.l.localeCompare(b.p.l); });
    var d1 = ALUMNI.filter(function (a) { return a[4] === 'D1'; }).length, years = {}; ALUMNI.forEach(function (a) { years[a[3]] = 1; });
    var ys = Object.keys(years).sort().reverse();
    return head('Commits and alumni', 'Thunder players in college', ALUMNI.length + ' alumni on the club\'s college list, ' + d1 + ' of them Division 1, going back to the class of ' + ys[ys.length - 1] + '. And ' + com.length + ' players on this year\'s rosters are already committed.') +
      '<section class="sec"><div class="wrap">' + eyebrow('Classes of 2027 and 2028') + '<h2>Committed</h2><div class="cgrid cgrid--wide">' + com.map(commitCard).join('') + '</div><p class="fine">Commitments are the ones shown in the club\'s 2027 team brochures. Where a brochure shows a commitment and we could not confirm the school, the card says Committed.</p></div></section>' +
      '<section class="sec sec--pale" id="alumni"><div class="wrap">' + eyebrow('The college list') + '<h2>Alumni</h2><div class="filters"><label class="fld fld--search"><span>Search a name or a college</span><input type="search" id="aq" placeholder="Try Hofstra, Penn State or a last name"></label>' +
      '<div class="chips" role="group" aria-label="Division"><button class="chip is-on" data-d="">All</button><button class="chip" data-d="D1">Division 1</button><button class="chip" data-d="D2">Division 2</button><button class="chip" data-d="D3">Division 3</button><button class="chip" data-d="JUCO">JUCO</button></div>' +
      '<label class="fld fld--year"><span>Class</span><select id="ay"><option value="">All classes</option>' + ys.map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="count" id="acount" aria-live="polite"></p><div class="alist" id="alist"></div><button class="btn btn--line" id="amore" hidden>Show more</button><p class="fine">Names, colleges, classes and divisions are from the alumni table on the club\'s site. Photos are tight crops of the club\'s own signing day pictures.</p></div></section>' +
      '<section class="sec"><div class="wrap split"><div>' + eyebrow('Rankings') + '<h2>Thunder players in the national rankings</h2><p class="lede">From the Thunder Player Rankings page on the club\'s site.</p></div><ul class="ranks">' + D.rankings.map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>Class of ' + r[1] + '</span><i>' + esc(r[2]) + '</i></li>'; }).join('') + '</ul></div></section>';
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var all = []; TEAMS.forEach(function (t) { t.sched.forEach(function (g) { all.push({ s: g.s, e: g.e, name: g.name, where: g.where, team: t.short, tid: t.id }); }); });
    all.sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; });
    var up = all.filter(function (g) { return dt(g.e) >= TODAY; });
    return head('2026-27', 'Schedule and results', 'Every team\'s fall schedule from the club\'s 2027 brochures, plus the summer 2027 dates posted so far.') +
      '<section class="sec"><div class="wrap">' + eyebrow('Coming up') + '<h2>Summer 2027</h2>' + (up.length ? schedRows(up) : '<p>No upcoming dates posted.</p>') + '<p class="fine">Only the 18U National Lotti team has posted summer dates so far.</p></div></section>' +
      '<section class="sec sec--pale"><div class="wrap">' + eyebrow('By team') + '<h2>Fall 2026</h2><label class="fld fld--year"><span>Team</span><select id="st">' + TEAMS.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></label><div id="sbox"></div></div></section>' +
      '<section class="sec" id="results"><div class="wrap">' + eyebrow('Results') + '<h2>Program highlights</h2><p class="lede">Results shown are highlights: the top finishes the club lists on its own pages.</p><ol class="timeline">' + D.honors.map(function (h) { return '<li><b>' + h.y + '</b><div><h3>' + esc(h.t) + '</h3><p>' + esc(h.d) + '</p></div></li>'; }).join('') + '</ol></div></section>';
  };

  /* ---------- EVENTS (showcases and camps the club runs) ---------- */
  P.events = function () {
    var open = D.events.filter(function (e) { return !e.past; }), past = D.events.filter(function (e) { return e.past; });
    return head('Run by Rhode Island Thunder', 'Showcases and camps', 'The club hosts showcase tournaments, all star games and an exposure camp every year. ' + D.collegesSummer2026 + ' colleges are on the list of coaches who attended the 2026 summer showcase.') +
      '<section class="sec"><div class="wrap">' + eyebrow('Summer 2027') + '<h2>Open now</h2><div class="elist">' + open.map(eventCard).join('') + '</div></div></section>' +
      '<section class="sec sec--navy" id="signup"><div class="wrap">' + eyebrow('Sign up') + '<h2>Register for an event</h2><form class="form form--dark flow" id="evForm" novalidate>' +
      '<div class="step"><b>1</b><span>Pick the event</span></div><div class="seg seg--stack" role="radiogroup" aria-label="Event">' + open.map(function (e, i) { return '<label><input type="radio" name="ev" value="' + e.id + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(e.name) + '</b><i>' + range(e.s, e.e) + (e.price ? ' · ' + (e.kind === 'team' ? money(e.price) + ' per team' : 'from ' + money(e.price)) : '') + '</i></span></label>'; }).join('') + '</div>' +
      '<div id="evBody"></div><div class="total"><span>Total</span><b id="evTotal">$0</b></div><p class="total__n" id="evNote"></p><button class="btn btn--gold" type="submit">Reserve my spot</button>' + sampleNote('No payment is taken on this sample site and nothing is sent. Prices are the ones the club posts.') + '</form></div></section>' +
      '<section class="sec"><div class="wrap">' + eyebrow('Fall') + '<h2>Held this fall</h2><div class="elist">' + past.map(eventCard).join('') + '</div></div></section>' +
      '<section class="sec sec--pale"><div class="wrap split"><div>' + eyebrow('Who watches') + '<h2>College coaches in the stands</h2><p class="lede">' + D.collegesSummer2026 + ' colleges attended the 2026 summer showcase and ' + D.collegesFall2026 + ' the 2026 fall showcase, by the club\'s posted lists. A few of them:</p><ul class="pills">' + D.collegeSample.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
      '<div>' + eyebrow('Fields') + '<h2>Where the games are</h2><ul class="fields">' + D.fields.map(function (f) { return '<li><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></li>'; }).join('') + '</ul></div></div></section>';
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    return head('2026-27 tryouts and evals', 'Tryouts', 'We have a few spots remaining. Ask for a private tryout or workout and a coach will set a time.') +
      '<section class="sec"><div class="wrap split"><div>' + eyebrow('Who we are looking for') + '<h2>Open spots this season</h2><ul class="ticks ticks--big"><li><b>RI Thunder National and Hops FP:</b> National (18, 16, 14, 12), Gold (18), Regional (18)</li><li><b>RI Thunder National and Regional:</b> 12U to 18U National, 10U to 18U Gold Regional</li><li><b>18U National Lotti:</b> 3B/SS, pitcher, catcher and a few outfield spots. Fully funded this year, no player fees.</li><li><b>14U National and 18U National Leclair/Lotti:</b> each looking for a pitcher</li></ul>' +
      '<h3 class="h3gap">Who to contact</h3><ul class="contacts"><li><b>Coach Dave Lotti</b><a href="mailto:boo2kay@aol.com">boo2kay@aol.com</a><a href="' + tel(C.phone) + '">' + C.phone + '</a></li><li><b>Coach Joe Coupal</b><a href="mailto:joecoupal@gmail.com">joecoupal@gmail.com</a></li><li><b>10U to 12U: Coach Jon</b><a href="tel:2039572665">203-957-2665</a></li><li><b>13U to 18U: Coach Frank</b><a href="tel:2033312597">203-331-2597</a></li></ul>' +
      '<h3 class="h3gap">How tryouts ran in 2026</h3><ul class="ticks"><li>National (18, 16, 14, 12), Gold (18, 14) and Premier (18): July 14, July 21 and August 4, 5:30 pm to 9:30 pm, and August 9, 1:00 pm to 5:00 pm</li><li>At the PAL in Plainville, MA. The July 14 session moved to the William A. Rice Complex, 162 Emerald Street, Wrentham, MA.</li><li>Hops FP Regional teams (10U to 16U): July 27 to 30 at La Salle Academy, Providence, and July 29 and August 5 at Riverpoint, 106 Hay Street, West Warwick</li><li>Tryouts were free.</li></ul><p class="fine">Group tryouts are complete. The club says all future tryouts or private workouts are upon request, with limited openings in the 18U, 16U and 14U National and Gold programs. Dates for 2027-28 are not posted yet.</p></div>' +
      '<div class="card card--navy" id="ask">' + eyebrow('Private tryout or workout') + '<h2>Ask for a time</h2><form class="form form--dark flow" data-sample="tryout" novalidate><div class="step"><b>1</b><span>Age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + ['10U', '12U', '14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Positions (tap all that fit)</span></div><div class="seg seg--multi">' + ['Pitcher', 'Catcher', 'Infield', 'Outfield'].map(function (a) { return '<label><input type="checkbox" name="pos" value="' + a + '"><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div>' + field('Player name', 'player', 'text', true) + field('Grad year', 'grad', 'text', true, 'inputmode="numeric" maxlength="4"') + field('Current team', 'team', 'text', false) + field('Parent or guardian name', 'parent', 'text', true) + field('Parent email', 'email', 'email', true) + field('Parent phone', 'phone', 'tel', false) + '<button class="btn btn--gold" type="submit">Ask for a tryout</button>' + sampleNote() + '</form></div></div></section>' +
      '<section class="sec sec--pale"><div class="wrap split"><div>' + eyebrow('Before you pick a team') + '<h2>Three questions worth asking</h2><p class="lede">From Thunder alum Elise Fortier, who played at Fordham and coached at Florida Atlantic and Hofstra.</p></div><ol class="qs"><li>What is the organization\'s track record for sending players to college, and at what level?</li><li>Is this a financial investment like a college fund, and does her work ethic match it?</li><li>What high quality tournaments does this team go to every year?</li></ol></div></section>';
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return head('2026-27 season', 'Register', 'Offered a roster spot? This is how player registration could work right on the club site. ' + smp('Sample flow')) +
      '<section class="sec"><div class="wrap split"><div class="card card--navy"><form class="form form--dark flow" id="regForm" novalidate><div class="step"><b>1</b><span>Team</span></div><label class="fld"><span>Team offered</span><select name="team" id="regTeam">' + TEAMS.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></label>' +
      '<div class="step"><b>2</b><span>Player</span></div>' + field('Player first name', 'f', 'text', true) + field('Player last name', 'l', 'text', true) + field('Grad year', 'g', 'text', true, 'inputmode="numeric" maxlength="4"') + sel('Jersey size', 'size', ['Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('Preferred number', 'num', 'text', false, 'inputmode="numeric" maxlength="2"') +
      '<div class="step"><b>3</b><span>Parent or guardian</span></div>' + field('Name', 'p', 'text', true) + field('Email', 'e', 'email', true) + field('Mobile phone', 'ph', 'tel', true) +
      '<label class="check check--dark"><input type="checkbox" name="ok" required><span>I have read the team commitment and code of conduct ' + smp() + '</span></label>' +
      '<div class="total"><span>Deposit due today ' + smp() + '</span><b id="regTotal">' + money(D.sampleSeasonFee) + '</b></div><p class="total__n" id="regNote"></p><button class="btn btn--gold" type="submit">Complete registration</button>' + sampleNote('No card fields and no payment on this sample site. The deposit amount is made up.') + '</form></div>' +
      '<div>' + eyebrow('Good to know') + '<h2>How it works today</h2><ul class="ticks ticks--big"><li>The club handles tryouts, player registration and team assignments through LeagueApps.</li><li>The 18U National Lotti team is fully funded for 2026-27 thanks to a donation from a Thunder alum. No player fees.</li><li>Fan gear is sold all season through the club\'s SquadLocker store.</li></ul><p class="fine">The club does not post team fees. The deposit in this form is a sample number.</p><a class="btn btn--line btn--sm" href="tryouts.html">Not on a team yet? Tryouts</a></div></div></section>';
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    var lead = D.staff.filter(function (s) { return s.bio.length; }), rest = D.staff.filter(function (s) { return !s.bio.length; });
    return head('Staff', 'Coaches', 'Run by Dave Lotti, a nationally known travel coach since 1997, with recruiting coordinator Bob Rossi beside him since 2002.') +
      '<section class="sec"><div class="wrap"><div class="staff">' + lead.map(function (s) { var n = s.name.split(' '); return '<article class="scard"><div class="scard__top"><div class="face face--md"><span aria-hidden="true">' + ini(n[0], n[1]) + '</span></div><div><h3>' + esc(s.name) + '</h3><p class="scard__role">' + esc(s.role) + '</p>' + (s.teams ? '<p class="scard__teams">' + esc(s.teams) + '</p>' : '') + '</div></div>' + s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (s.quote ? '<blockquote>' + esc(s.quote) + '<cite>' + esc(s.quoteBy) + '</cite></blockquote>' : '') + '</article>'; }).join('') + '</div>' +
      '<h2 class="h2gap">Team coaches</h2><ul class="staffmini staffmini--grid">' + rest.map(function (s) { var n = s.name.split(' '); return '<li><div class="face face--sm"><span aria-hidden="true">' + ini(n[0], n[1]) + '</span></div><div><b>' + esc(s.name) + '</b><span>' + esc(s.role + ', ' + s.teams) + '</span></div></li>'; }).join('') + '</ul><p class="fine">Team assignments are from the 2027 team brochures. Bios are from the club\'s coach page.</p></div></section>' +
      '<section class="cta"><div class="wrap cta__in"><div><h2>Want to coach with the Thunder?</h2><p>The club takes coaching inquiries all year.</p></div><div class="cta__btns"><a class="btn btn--gold" href="contact.html?about=coach">Get in touch</a></div></div></section>';
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return head('Since ' + C.founded, 'About the Thunder', 'RI Thunder Gold (Lotti) was founded in 1997 and is one of New England\'s premier organizations.') +
      '<section class="sec"><div class="wrap split"><div><p class="lede">' + esc(C.mission) + '</p><p>In any given year the RI Thunder has between 9 and 12 teams from 10s to 18s. It is run by Dave Lotti, a nationally known travel coach since 1997 with a vast network of college coaches. He has been assisted by Bob Rossi since 2002. Bob is responsible for talking to college coaches from around the country on behalf of the players in the organization.</p><p>Rhode Island Thunder Gold (Lotti) is proud to say all girls on this team have gone to school on scholarship. Many have gone on to become leaders in business, lawyers, doctors, teachers and college coaches.</p><a class="btn btn--navy btn--sm" href="commits.html">See the alumni list</a></div>' +
      '<div>' + pic('img/photos/huddle-camo.webp', 770, 616, 'A Thunder team huddles at home plate at dusk', 'pic--round', true) + '</div></div></section>' +
      '<section class="sec sec--navy"><div class="wrap split"><div>' + eyebrow('Old school values') + '<h2>A team driven by total respect for everyone</h2><p class="lede lede--light">We are here to develop the entire person, not just the athlete.</p></div><ul class="values">' + D.values.map(function (v) { return '<li>' + bolt() + esc(v) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap split"><div>' + eyebrow('June 2025') + '<h2>Thunder and Hops FP, one family</h2><p>Dave Lotti\'s Rhode Island Thunder Gold and Matt Hopkins\' Hops FastPitch merged in June 2025. Rhode Island Thunder National is the college prep program that plays the best tournaments in the country. Hops FP brings younger players (10U to 14U) into competitive softball, and the Hops Facility offers all players extra training, hitting, pitching and fielding and throwing programs.</p><a class="more" href="news.html#merger">Read the release</a></div><ul class="plist">' + D.programs.map(function (p) { return '<li>' + bolt() + esc(p) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec sec--pale"><div class="wrap">' + eyebrow('Highlights') + '<h2>On the national stage</h2><ol class="timeline">' + D.honors.slice(0, 6).map(function (h) { return '<li><b>' + h.y + '</b><div><h3>' + esc(h.t) + '</h3><p>' + esc(h.d) + '</p></div></li>'; }).join('') + '</ol><a class="more" href="schedule.html#results">All highlights</a></div></section>';
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    return head('Gallery', 'Photos', 'Thunder teams at the park. Tap a photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) { return pic('img/photos/' + p.f + '.webp', p.w, p.h, p.alt, 'pic--round', true); }).join('') + '</div><h2 class="h2gap">2026-27 team photos</h2><div class="gal gal--teams">' + TEAMS.map(function (t) { return '<figure>' + pic(t.photo, 880, 512, t.name + ' team photo', 'pic--round', true) + '<figcaption>' + esc(t.name) + '</figcaption></figure>'; }).join('') + '</div><p class="fine">Photos are from the club\'s own site, its showcase sites and its 2027 team brochures.</p></div></section>';
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return head('From the club', 'News', 'Announcements from the club\'s home page and press releases.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) { return '<article class="story" id="' + n.id + '"><p class="story__k">' + esc(n.date ? range(n.date) + ' · ' + n.kicker : n.kicker) + '</p><h2>' + esc(n.title) + '</h2>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<a class="more" href="' + n.link[1] + '">' + esc(n.link[0]) + '</a></article>'; }).join('') + '</div></section>';
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    var about = qs('about') === 'coach';
    return head('Get in touch', 'Contact', 'Questions about teams, tryouts, showcases or recruiting.') +
      '<section class="sec"><div class="wrap split"><div><ul class="people">' + C.contacts.map(function (c) { return '<li><b>' + esc(c.name) + '</b><span>' + esc(c.role) + '</span>' + (c.phone ? '<a href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + (c.email ? '<a href="mailto:' + c.email + '">' + c.email + '</a>' : '') + '</li>'; }).join('') + '</ul><h3 class="h3gap">Follow the Thunder</h3><p class="socials">' + C.social.map(function (s) { return '<a class="btn btn--line btn--sm" href="' + s.url + '" target="_blank" rel="noopener">' + s.label + '</a>'; }).join('') + '<a class="btn btn--line btn--sm" href="' + C.store + '" target="_blank" rel="noopener">Team store</a></p></div>' +
      '<div class="card card--navy"><h2>Send a message</h2><form class="form form--dark" data-sample="contact" novalidate>' + field('Name', 'n', 'text', true) + field('Email', 'e', 'email', true) + field('Phone', 'p', 'tel', false) + sel('About', 'a', about ? ['Coaching with the Thunder', 'Tryouts', 'A showcase or camp', 'Recruiting', 'Something else'] : ['Tryouts', 'A showcase or camp', 'Recruiting', 'Coaching with the Thunder', 'Something else']) + '<label class="fld"><span>Message</span><textarea name="m" rows="4" required></textarea></label><button class="btn btn--gold" type="submit">Send message</button>' + sampleNote() + '</form></div></div></section>';
  };

  /* ---------- draw ---------- */
  app.innerHTML = shell((P[page] || P.home)());

  /* menu */
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () { var open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.classList.toggle('is-open', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg');
  function closeLb() { lb.hidden = true; lbimg.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest ? e.target.closest('[data-full]') : null;
    if (p) { lbimg.src = p.getAttribute('data-full'); lbimg.alt = p.querySelector('img').alt; lb.hidden = false; document.documentElement.classList.add('noscroll'); return; }
    if (!lb.hidden && e.target !== lbimg) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); document.activeElement.click(); } });

  /* sample forms */
  function valid(f) {
    var ok = true; [].forEach.call(f.querySelectorAll('[required]'), function (i) { var bad = i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); (i.closest('.fld') || i.closest('.check')).classList.toggle('is-bad', bad); if (bad && ok) { i.focus(); ok = false; } });
    return ok;
  }
  function finish(f, title, lines) { var w = document.createElement('div'); w.innerHTML = done(title, lines); f.replaceWith(w.firstChild); var d = document.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }
  [].forEach.call(document.querySelectorAll('form[data-sample]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(f)) return; var k = f.getAttribute('data-sample'), v = new FormData(f);
      if (k === 'tryout') finish(f, 'Tryout request ready', ['On the live site this would go to the coaches for ' + esc(v.get('age')) + ' and ' + esc(v.get('player')) + '\'s parent would get a reply with a time.']);
      else if (k === 'coach') finish(f, 'Thanks, Coach', ['On the live site this note would go to recruiting coordinator Bob Rossi.']);
      else finish(f, 'Message ready', ['On the live site this would go to the club.']);
    });
  });

  /* players board filters */
  var pgrid = document.getElementById('pgrid');
  if (pgrid && page === 'players') {
    var pst = { g: '', t: '', u: false, q: '' }, cards = [].slice.call(pgrid.children), pcount = document.getElementById('pcount');
    var papply = function () { var n = 0; cards.forEach(function (c) { var ok = (!pst.g || c.getAttribute('data-grad') === pst.g) && (!pst.t || c.getAttribute('data-team') === pst.t) && (!pst.u || c.getAttribute('data-com') === '0') && (!pst.q || c.getAttribute('data-name').indexOf(pst.q) > -1); c.hidden = !ok; if (ok) n++; }); pcount.textContent = n + (n === 1 ? ' player' : ' players'); };
    document.getElementById('pf').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; pst.g = b.getAttribute('data-g'); [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('is-on', x === b); }); papply(); });
    document.getElementById('pt').addEventListener('change', function (e) { pst.t = e.target.value; papply(); });
    document.getElementById('pu').addEventListener('change', function (e) { pst.u = e.target.checked; papply(); });
    document.getElementById('pq').addEventListener('input', function (e) { pst.q = e.target.value.trim().toLowerCase(); papply(); });
    papply();
  }

  /* alumni list */
  var alist = document.getElementById('alist');
  if (alist) {
    var ast = { q: '', d: '', y: '', n: 40 }, amore = document.getElementById('amore'), acount = document.getElementById('acount');
    var adraw = function () {
      var rows = ALUMNI.filter(function (a) { return (!ast.d || a[4] === ast.d) && (!ast.y || String(a[3]) === ast.y) && (!ast.q || (a[0] + ' ' + a[1] + ' ' + a[2]).toLowerCase().indexOf(ast.q) > -1); });
      acount.textContent = rows.length + (rows.length === 1 ? ' alum' : ' alumni');
      alist.innerHTML = rows.slice(0, ast.n).map(function (a) { return '<div class="arow">' + face(a[5] ? 'img/alumni/' + a[5] + '.webp' : '', a[0], a[1], 'face--sm') + '<div><b>' + esc(a[0] + ' ' + a[1]) + '</b><span>' + esc(a[2]) + '</span></div><i>' + a[3] + '</i><em class="div div--' + a[4].toLowerCase() + '">' + a[4] + '</em></div>'; }).join('') || '<p>No one matches that search.</p>';
      amore.hidden = rows.length <= ast.n; amore.textContent = 'Show ' + Math.min(60, rows.length - ast.n) + ' more';
    };
    document.getElementById('aq').addEventListener('input', function (e) { ast.q = e.target.value.trim().toLowerCase(); ast.n = 40; adraw(); });
    document.getElementById('ay').addEventListener('change', function (e) { ast.y = e.target.value; ast.n = 40; adraw(); });
    alist.parentNode.querySelector('.chips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; ast.d = b.getAttribute('data-d'); [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('is-on', x === b); }); ast.n = 40; adraw(); });
    amore.addEventListener('click', function () { ast.n += 60; adraw(); });
    adraw();
  }

  /* schedule by team */
  var st = document.getElementById('st');
  if (st) { var sdraw = function () { var t = team(st.value); document.getElementById('sbox').innerHTML = schedRows(t.sched.filter(function (g) { return g.s < '2027'; })) + '<a class="more" href="team.html?id=' + t.id + '">' + esc(t.name) + ' roster</a>'; }; st.addEventListener('change', sdraw); sdraw(); }

  /* event sign up flow */
  var ev = document.getElementById('evForm');
  if (ev) {
    var body = document.getElementById('evBody'), tot = document.getElementById('evTotal'), note = document.getElementById('evNote');
    var cur = function () { var id = ev.querySelector('input[name=ev]:checked').value; return D.events.filter(function (e) { return e.id === id; })[0]; };
    var pre = qs('e'); if (pre) { var r = ev.querySelector('input[name=ev][value="' + pre + '"]'); if (r) r.checked = true; }
    var player = function () { return '<div class="step"><b>3</b><span>Player and parent</span></div>' + field('Player name', 'player', 'text', true) + field('Current team', 'team', 'text', false) + field('Parent or guardian name', 'parent', 'text', true) + field('Parent email', 'email', 'email', true) + field('Parent phone', 'phone', 'tel', false); };
    var grads = function (e) { return '<div class="step"><b>2</b><span>Grad year, then ' + (e.kind === 'camp' ? 'tap one or two sessions' : 'pick a game') + '</span></div><div class="seg" role="radiogroup" aria-label="Grad year">' + e.grads.map(function (g, i) { return '<label><input type="radio" name="grad" value="' + g + '"' + (i === 0 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>'; };
    var build = function () {
      var e = cur(), h = '';
      if (e.kind === 'camp') h = grads(e) + '<div class="seg seg--stack seg--multi" id="evSess">' + e.sessions.map(function (s) { return '<label><input type="checkbox" name="sess" value="' + s.id + '"><span><b>' + s.pos + '</b><i>' + s.t + ' · ' + s.time + '</i></span></label>'; }).join('') + '</div>' + player();
      else if (e.kind === 'game') h = grads(e) + '<div class="seg seg--stack" role="radiogroup" aria-label="Game">' + e.games.map(function (g, i) { return '<label><input type="radio" name="game" value="' + esc(g) + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(g) + '</b><i>' + e.time + ' · ' + esc(e.where.split(',')[0]) + '</i></span></label>'; }).join('') + '</div>' + player();
      else h = '<div class="step"><b>2</b><span>Your team</span></div>' + (e.divs ? '<div class="seg" role="radiogroup" aria-label="Division">' + e.divs.map(function (d, i) { return '<label><input type="radio" name="div" value="' + d + '"' + (i === 0 ? ' checked' : '') + '><span>' + d + '</span></label>'; }).join('') + '</div>' : '') + field('Team name', 'tname', 'text', true) + field('City and state', 'city', 'text', true) + '<div class="step"><b>3</b><span>Coach</span></div>' + field('Coach name', 'coach', 'text', true) + field('Coach email', 'email', 'email', true) + field('Coach phone', 'phone', 'tel', true);
      body.innerHTML = h; calc();
    };
    var calc = function () {
      var e = cur(), t = 0, n = '';
      if (e.kind === 'camp') { var c = ev.querySelectorAll('input[name=sess]:checked').length; t = c === 0 ? 0 : c === 1 ? e.price : e.price2; n = c === 0 ? 'Tap a session to see the price.' : c === 1 ? 'One position: ' + money(e.price) + ' with fees.' : 'Two positions: ' + money(e.price2) + ' with fees.'; }
      else if (e.price) { t = e.price; n = e.kind === 'team' ? money(e.price) + ' per team with fees.' : money(e.price) + ' per player with fees.'; }
      else n = 'The club has not posted the 2027 entry fee yet.';
      tot.textContent = e.price ? money(t) : 'To be posted'; note.textContent = n;
    };
    ev.addEventListener('change', function (e) {
      if (e.target.name === 'ev') return build();
      if (e.target.name === 'sess') { var on = ev.querySelectorAll('input[name=sess]:checked'); if (on.length > 2) { e.target.checked = false; note.textContent = 'Two positions is the most you can showcase.'; return; } }
      calc();
    });
    ev.addEventListener('submit', function (x) {
      x.preventDefault(); var e = cur();
      if (e.kind === 'camp' && !ev.querySelector('input[name=sess]:checked')) { note.textContent = 'Tap at least one session first.'; document.getElementById('evSess').scrollIntoView({ block: 'center' }); return; }
      if (!valid(ev)) return; var v = new FormData(ev);
      finish(ev, 'Spot held for ' + esc(e.name), [range(e.s, e.e) + ' · ' + esc(e.where), (e.kind === 'team' ? esc(v.get('tname')) + (v.get('div') ? ', ' + v.get('div') : '') : esc(v.get('player')) + ', class of ' + v.get('grad')) + ' · ' + tot.textContent]);
    });
    build();
  }

  /* register */
  var reg = document.getElementById('regForm');
  if (reg) {
    var rt = document.getElementById('regTeam'), rcalc = function () { var free = rt.value === '18u-national-lotti'; document.getElementById('regTotal').textContent = free ? '$0' : money(D.sampleSeasonFee); document.getElementById('regNote').textContent = free ? 'This team is fully funded for 2026-27. No player fees.' : 'Sample deposit. The club does not post team fees.'; };
    rt.addEventListener('change', rcalc); rcalc();
    reg.addEventListener('submit', function (e) { e.preventDefault(); if (!valid(reg)) return; var v = new FormData(reg); finish(reg, 'Welcome to the Thunder, ' + esc(v.get('f')), ['Registered for ' + esc(team(v.get('team')).name) + '.', 'On the live site the family would get a confirmation email and the coach would see the new player on the roster.']); });
  }

  /* open a story or card from a hash */
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) setTimeout(function () { target.scrollIntoView(); }, 60); }
})();
