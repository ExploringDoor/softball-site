/* Atlanta Premier Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.APF, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function star(cls) { return '<svg class="star ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.2 7 7.6.8-5.7 5.1 1.6 7.5L12 18l-6.7 3.9 1.6-7.5L1.2 9.3l7.6-.8z"/></svg>'; }
  function kick(t) { return '<p class="kick">' + star() + '<span>' + t + '</span></p>'; }
  function initials(n) { return n.replace(/\(.*?\)/g, '').split(/[\s\/&]+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function byAge(a) { return D.teams.filter(function (t) { return t.age === a; }); }
  function isHS(t) { return t.age === '16U' || t.age === '18U'; }
  /* a picture box that keeps its shape: the image fills it absolutely */
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p) { return '<div class="shead">' + (k ? kick(k) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, first) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + (first ? '<option value="">' + first + '</option>' : '') + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, rows) { return '<div class="fld fld--full"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="' + (rows || 3) + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function socName(k) { return { facebook: 'Facebook', x: 'X', instagram: 'Instagram' }[k]; }
  function socials(list, cls) { return '<div class="soc ' + (cls || '') + '">' + list.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener" ">' + socName(s[0]) + '</a>'; }).join('') + '</div>'; }

  /* every 16U and 18U player the club has posted */
  var PL = [];
  D.teams.forEach(function (t) { if (isHS(t)) t.ros.forEach(function (r) { PL.push({ id: r[0], n: r[1], name: r[2], pos: r[3], ph: r[4], grad: r[5], x: r[6], t: t }); }); });
  function posGroups(p) {
    var g = {}, s = (p || '').toUpperCase();
    s.split(/[\/,\s]+/).forEach(function (k) {
      if (!k) return;
      if (/^(P|RHP|LHP|PITCHER)$/.test(k)) g.P = 1;
      else if (/^(C|CATCHER)$/.test(k)) g.C = 1;
      else if (/^(1B|2B|3B|SS|MI|MIF|IF|1ST|2ND|3RD)$/.test(k)) g.IF = 1;
      else if (/^(OF|OUTFIELD)$/.test(k)) g.OF = 1;
      else if (/^(UT|UTL|UTILITY)$/.test(k)) g.UTL = 1;
    });
    return g;
  }
  var HSROSTERS = D.teams.filter(function (t) { return isHS(t) && t.ros.length; }).length;

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['combine.html', 'Combine'], ['schedule.html', 'Schedule'], ['about.html', 'About']];
  var MORE = [['tour.html', 'College Tour'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['newteam.html', 'Start an AP team'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Atlanta Premier Fastpitch home"><img src="img/logo-ap.png" alt="" width="477" height="520"><span><b>Atlanta Premier</b><i>Fastpitch</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--gold hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--gold" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '<a href="' + C.store + '" target="_blank" rel="noopener">AP Store</a></div>' +
      '<p class="sheet__call">Recruiting: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo-word-white.png" alt="Atlanta Premier" width="900" height="382" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.store + '" target="_blank" rel="noopener">AP Store</a></nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      socials(C.social, 'soc--ft') +
      '</div><p class="ft__note">Sample site built for Atlanta Premier Fastpitch by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, k) {
    return '<section class="ph pin"><div class="wrap">' + kick(k || 'Atlanta Premier Fastpitch') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }

  function teamPic(t, big) {
    if (t.photo) return '<div class="pic pic--fit' + (big ? ' pic--big' : '') + '" style="aspect-ratio:' + (big ? t.photo[0] + '/' + t.photo[1] : '16/9') + '"' + (big ? ' data-full="img/teams/' + t.id + '.webp" data-cap="' + esc(t.name) + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="img/teams/' + (big ? '' : 't/') + t.id + '.webp" alt="' + esc(t.name + ' team photo') + '"' + (big ? '' : ' loading="lazy"') + '></div>';
    return '<div class="pic pic--none pin" style="aspect-ratio:16/9"><img class="pic__logo" src="img/logo-ap.png" alt="" loading="lazy"></div>';
  }
  function teamCard(t) {
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + teamPic(t) + '<div class="tcard__b"><span class="tcard__a">' + t.age + (t.st && t.st !== 'GA' ? ' · ' + (t.st === 'TN' ? 'Tennessee' : 'Kentucky') : '') + '</span><h3>' + esc(t.name) + '</h3><p>' + esc(t.coach) + (t.town ? '<br>' + esc(t.town) : '') + '</p><span class="go">' + (t.ros.length ? t.ros.length + ' on the roster' : 'Team page') + '</span></div></a>';
  }
  function face(p, cls) {
    return p.ph ? '<div class="pic ' + (cls || '') + '" style="aspect-ratio:3/4"><img src="img/players/' + p.id + '.webp" alt="' + esc(p.name) + '" loading="lazy"></div>' : '<div class="pic pic--mono pin ' + (cls || '') + '" style="aspect-ratio:3/4"><span>' + initials(p.name) + '</span></div>';
  }
  function playerCard(p) {
    return '<a class="pcard" href="player.html?p=' + encodeURIComponent(p.id) + '">' + face(p) + '<div class="pcard__b"><span class="pcard__n">' + esc(p.n) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.pos || 'Position not posted') + (p.grad ? ' · ' + p.grad : '') + '</p><i>' + esc(p.t.name) + ' ' + p.t.age + '</i></div></a>';
  }
  function commitCard(c) {
    var f = c[5] ? '<div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + c[0] + '.webp" alt="' + esc(c[1]) + '" loading="lazy" width="400" height="500"></div>' : '<div class="pic pic--mono pin" style="aspect-ratio:4/5"><span>' + initials(c[1]) + '</span></div>';
    return '<a class="cmt" href="img/commits/' + c[0] + '.webp" data-full="img/commits/' + c[0] + '.webp" data-cap="' + esc(c[1] + ', ' + c[2]) + '" aria-label="' + esc(c[1] + ', ' + c[2] + '. Open the club\'s graphic') + '">' + f + '<div class="cmt__b"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span>' + (c[3] || c[4] ? '<i>' + [c[4], c[3] ? 'Class of ' + c[3] : ''].filter(Boolean).join(' · ') + '</i>' : '') + '</div></a>';
  }
  function champCard(c) {
    var t = team(c.team);
    return '<article class="champ">' + pic('img/photos/t/' + c.id + '.webp', c.w, c.h, t.name + ', ' + c.title + ' champions', '', 'img/photos/' + c.id + '.webp') + '<div class="champ__b"><span>Champions</span><h3>' + c.title + '</h3><p>' + c.line + '</p><a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></div></article>';
  }
  function joinCta() {
    return '<section class="cta pin"><div class="wrap cta__in"><div>' + kick('Join Atlanta Premier') + '<h2>Find the AP team near you</h2><p>Fill out the player interest form, or call the head coach for your age group. Every coach\'s number is on the team page.</p></div><div class="cta__btns"><a class="btn btn--gold" href="tryouts.html">Player interest form</a><a class="btn btn--line" href="teams.html">All 33 teams</a></div></div></section>';
  }
  function coachLine(t) {
    return '<div class="cline"><div><b>' + esc(t.coach) + '</b><span>Head coach, ' + esc(t.name) + ' ' + t.age + (t.town ? ' · ' + esc(t.town) : '') + '</span></div><div class="cline__a">' + (t.phone ? '<a class="btn btn--sm btn--ink" href="' + tel(t.phone) + '">' + t.phone + '</a>' : '') + (t.email ? '<a class="btn btn--sm btn--ghost" href="mailto:' + t.email + '">Email</a>' : '') + '</div></div>';
  }

  function usssa(id) { return D.usssa.filter(function (u) { return u[0] === id; }); }
  function statRows(id) {
    var u = usssa(id); if (!u.length) return '';
    return '<div class="urec">' + u.map(function (r) { return '<div><b>' + r[2] + '</b><span>' + r[1] + ' USSSA season' + (r[3] ? ' · ' + r[3] + (r[3] === 1 ? ' tournament title' : ' tournament titles') : '') + '</span>' + (r[5] ? '<i>' + r[5] + '</i>' : '') + '</div>'; }).join('') + '</div><p class="mini mini--dk">USSSA events only. Source: USSSA public team records, read December 24, 2026.</p>';
  }

  var P = {};

  P.home = function () {
    var feat = PL.filter(function (p) { return p.ph && p.t.id === 'gold-brogdon'; }).slice(0, 6);
    var cm = D.commits.filter(function (c) { return c[5]; }).slice(0, 6);
    return '<section class="hero pin"><div class="hero__pic"><div class="pic" style="aspect-ratio:1151/768"><img src="img/photos/gold-five.webp" alt="Five AP Gold players holding home run balls" fetchpriority="high"></div></div>' +
      '<div class="wrap hero__txt"><img class="hero__logo" src="img/logo-word-white.png" alt="Atlanta Premier" width="900" height="382">' +
      '<h1>' + C.tagline + '</h1><p>Girls travel fastpitch from 8U through 18U. Based in Locust Grove, Georgia, with teams across metro Atlanta, Tennessee and Kentucky.</p>' +
      '<div class="hero__btns"><a class="btn btn--gold" href="tryouts.html">Find a team</a><a class="btn btn--line" href="players.html">College coaches: player board</a></div></div></section>' +
      '<section class="nums"><div class="wrap nums__in">' + C.numbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div></section>' +

      sec('sec--bone', '<div class="split"><div>' + head('For college coaches', 'Every high school player has her own page', PL.length + ' players from ' + HSROSTERS + ' posted 16U and 18U rosters, each with a recruiting page a coach can open from a phone at the field. Search by name, position or team.') +
        '<form class="find" action="players.html" method="get"><label class="vh" for="hq">Search players</label><input id="hq" name="q" type="search" placeholder="Player name, position or team"><button class="btn btn--ink" type="submit">Search</button></form>' +
        '<p class="mini"><a class="lnk" href="players.html">Open the full player board</a></p></div>' +
        '<div class="pgrid pgrid--3">' + feat.map(playerCard).join('') + '</div></div>') +

      sec('', head('Recent championships', 'Trophies AP teams brought home', 'Highlights, straight from the club.') + '<div class="champs">' + D.champs.map(champCard).join('') + '</div>' +
        '<div class="fin">' + D.usssa.slice(0, 1).concat([D.usssa[5], D.usssa[1]]).map(function (r) { var t = team(r[0]); return '<a href="team.html?t=' + t.id + '"><b>' + r[2] + '</b><span>' + esc(t.name) + ' ' + t.age + '</span><i>' + r[1] + ' USSSA season' + (r[3] ? ', ' + r[3] + (r[3] === 1 ? ' title' : ' titles') : '') + '</i></a>'; }).join('') + '</div>' +
        '<p class="mini">Records are USSSA events only, from USSSA public team records. <a class="lnk" href="schedule.html">Schedule and results</a></p>') +

      sec('sec--ink pin', head('College commitments', 'Where AP players are headed', 'The club\'s recruiting coordinator has helped over 90 players commit to NCAA Division I, II, III, NAIA and JUCO programs.') + '<div class="cgrid">' + cm.map(commitCard).join('') + '</div><p class="mini"><a class="lnk lnk--gold" href="commits.html">All commitments and alumni</a></p>') +

      sec('sec--bone', head('Teams', 'Thirty-three teams, six age groups', 'AP Gold national teams, AP Elite regional teams and Atlanta Premier teams. Pick an age group.') +
        '<div class="ages">' + D.ages.map(function (a) { var n = byAge(a).length; return '<a class="age" href="teams.html#' + a.toLowerCase() + '"><b>' + a + '</b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div>' +
        '<div class="tgrid">' + ['gold-stewart', 'gold-brogdon-branch', 'smith'].map(function (id) { return teamCard(team(id)); }).join('') + '</div>') +

      sec('', head('Recruiting events', 'Two events built to get players seen') + '<div class="duo">' +
        '<a class="ev" href="combine.html">' + pic('img/photos/t/combine-2.webp', 16, 9, 'AP players and college coaches at the combine') + '<div class="ev__b"><h3>Annual AP Combine</h3><p>A showcase for 16U and 18U AP players, with college coaches on the field and a full slate of measurables.</p><span class="go">Combine details and sign-up</span></div></a>' +
        '<a class="ev" href="tour.html">' + pic('img/photos/t/tour.webp', 16, 9, 'An AP pitcher on a college field') + '<div class="ev__b"><h3>The AP College Tour</h3><p>A summer series of games on college campuses, starting each June. The full schedule comes out in January.</p><span class="go">About the tour</span></div></a></div>') +

      sec('sec--bone', '<div class="split split--shop"><div>' + head('AP Store', 'Official AP spirit wear', 'New items are in the club\'s online store.') + '<a class="btn btn--ink" href="' + C.store + '" target="_blank" rel="noopener">Shop the Atlanta Premier store</a></div><div class="shop">' + [['tank', 'Tank'], ['mom-tee', 'AP Mom tee'], ['pullover', 'Pullover']].map(function (s) { return '<div class="pic pic--fit pic--white" style="aspect-ratio:4/5"><img src="img/shop/' + s[0] + '.webp" alt="' + s[1] + '" loading="lazy"></div>'; }).join('') + '</div></div>') +

      sec('', head('News', 'From the club') + '<div class="ngrid">' + D.news.map(newsCard).join('') + '</div>') +
      joinCta();
  };
  function newsCard(n) { var d = dt(n.date); return '<a class="ncard" href="news.html#' + n.id + '"><span>' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.sum) + '</p><i class="go">Read</i></a>'; }

  P.teams = function () {
    return hero('Teams', 'Every team on the club\'s list, with its head coach and home base. ' + D.teams.length + ' teams from 8U through 18U.', 'AP Gold · AP Elite · Atlanta Premier') +
      '<div class="jump"><div class="wrap jump__in">' + D.ages.map(function (a) { return '<a href="#' + a.toLowerCase() + '">' + a + '</a>'; }).join('') + '</div></div>' +
      D.ages.map(function (a, i) { var ts = byAge(a); return sec(i % 2 ? 'sec--bone' : '', '<div class="ahead"><h2>' + a + '</h2><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tgrid">' + ts.map(teamCard).join('') + '</div>', a.toLowerCase()); }).join('') +
      joinCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], hs = isHS(t);
    document.title = t.name + ' ' + t.age + ' | Atlanta Premier Fastpitch';
    var ros;
    if (!t.ros.length) ros = '<div class="empty"><h3>Roster not posted yet</h3><p>The club has not posted this team\'s roster. This page is ready for it: add names, numbers and positions once and every player' + (hs ? ' gets her own recruiting page.' : ' shows here.') + '</p><a class="btn btn--ink" href="' + (hs ? 'player.html?p=sample' : 'tryouts.html') + '">' + (hs ? 'See a sample player page' : 'Ask about this team') + '</a></div>';
    else if (hs) ros = '<div class="pgrid">' + t.ros.map(function (r) { return playerCard(PL.filter(function (p) { return p.id === r[0]; })[0]); }).join('') + '</div><p class="mini">Tap a player for her recruiting page.</p>';
    else ros = '<div class="rtable"><div class="rtable__h"><span>No.</span><span>Player</span><span>Position</span></div>' + t.ros.map(function (r) { return '<div class="rtable__r"><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span><i>' + esc(r[3] || '') + '</i></div>'; }).join('') + '</div><p class="mini">Players at 14U and under are listed by first name and last initial.</p>';
    var sibs = byAge(t.age).filter(function (x) { return x.id !== t.id; });
    return '<section class="th pin"><div class="wrap th__in"><div class="th__txt">' + kick(t.age + (t.town ? ' · ' + esc(t.town) : '')) + '<h1>' + esc(t.name) + '</h1>' + (t.full !== t.name ? '<p class="th__full">' + esc(t.full) + '</p>' : '') +
      '<dl class="th__dl"><div><dt>Head coach</dt><dd>' + esc(t.coach) + '</dd></div>' + (t.town ? '<div><dt>Home base</dt><dd>' + esc(t.town) + '</dd></div>' : '') + '</dl>' +
      '<div class="th__btns">' + (t.phone ? '<a class="btn btn--gold" href="' + tel(t.phone) + '">Call ' + t.phone + '</a>' : '') + (t.email ? '<a class="btn btn--line" href="mailto:' + t.email + '">Email the coach</a>' : '') + '</div>' +
      (t.soc.length ? socials(t.soc, 'soc--th') : '') + '</div><div class="th__pic">' + teamPic(t, true) + '</div></div></section>' +
      (usssa(t.id).length ? '<section class="ustrip"><div class="wrap">' + statRows(t.id) + '</div></section>' : '') +
      sec('sec--bone', '<div class="ahead"><h2>Roster</h2>' + (t.ros.length ? '<span>' + t.ros.length + ' players</span>' : '') + '</div>' + ros) +
      (sibs.length ? sec('', '<div class="ahead"><h2>More ' + t.age + ' teams</h2><span><a class="lnk" href="teams.html#' + t.age.toLowerCase() + '">All ' + t.age + '</a></span></div><div class="tgrid">' + sibs.slice(0, 3).map(teamCard).join('') + '</div>') : '') +
      joinCta();
  };

  P.players = function () {
    var teamsHS = D.teams.filter(function (t) { return isHS(t) && t.ros.length; });
    return hero('Player board', 'For college coaches. ' + PL.length + ' players from the ' + HSROSTERS + ' AP rosters posted at 16U and 18U. Tap a player for her page.', 'Recruiting') +
      sec('sec--bone', '<div class="filters"><div class="fld fld--search"><label for="pq">Search</label><input id="pq" type="search" placeholder="Name, position or team" value="' + esc(qs('q') || '') + '"></div>' +
        '<div class="fld"><label for="pteam">Team</label><select id="pteam"><option value="">All teams</option>' + teamsHS.map(function (t) { return '<option value="' + t.id + '">' + t.age + ' ' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="seg" role="group" aria-label="Age group" id="page">' + ['All', '18U', '16U'].map(function (a, i) { return '<button type="button" data-v="' + (i ? a : '') + '"' + (i ? '' : ' class="on"') + '>' + a + '</button>'; }).join('') + '</div>' +
        '<div class="seg seg--wrap" role="group" aria-label="Position" id="ppos">' + [['', 'Any position'], ['P', 'Pitcher'], ['C', 'Catcher'], ['IF', 'Infield'], ['OF', 'Outfield'], ['UTL', 'Utility']].map(function (a, i) { return '<button type="button" data-v="' + a[0] + '"' + (i ? '' : ' class="on"') + '>' + a[1] + '</button>'; }).join('') + '</div></div>' +
        '<p class="count" id="pcount" aria-live="polite"></p><div class="pgrid" id="plist"></div>' +
        '<div class="note"><b>What is on these pages.</b> Name, number, position and team, exactly as the club posts them, with the club\'s own headshot where it has one. Class year shows where the club lists it. <a class="lnk" href="player.html?p=sample">See a fully filled-in sample page</a>.</div>') +
      sec('', '<div class="split"><div>' + head('Recruiting coordinator', 'Talk to Robbie Brogdon', 'Robbie is the club\'s Director of Recruitment and head coach of AP Gold 18U. Call him about any player on this board.') + '<div class="th__btns"><a class="btn btn--ink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--ghost" href="mailto:' + C.email + '">Email Robbie</a></div></div>' +
        '<div class="plain"><h3>Not on the board yet</h3><p>Rosters for ' + (D.teams.filter(function (t) { return isHS(t); }).length - HSROSTERS) + ' more 16U and 18U teams are not posted on the club\'s site yet. Their team pages are built and ready.</p><a class="lnk" href="teams.html#18u">See all teams</a></div></div>');
  };

  P.player = function () {
    var id = qs('p'), p = PL.filter(function (x) { return x.id === id; })[0], S = D.samplePlayer, sample = !p;
    if (sample) p = { id: 'sample', n: S.n, name: S.name, pos: S.pos, ph: 0, grad: S.grad, t: team(S.team) };
    var t = p.t;
    document.title = p.name + ' | ' + t.name + ' | Atlanta Premier Fastpitch';
    function row(k, v, open) { return '<div class="prow' + (open ? ' prow--open' : '') + '"><dt>' + k + '</dt><dd>' + v + '</dd></div>'; }
    var open = 'Not posted yet';
    var facts = row('Team', '<a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + ' ' + t.age + '</a>') + row('Positions', esc(p.pos || open), !p.pos) + row('Class', p.grad ? String(p.grad) + (sample ? ' ' + smp() : '') : open, !p.grad) +
      row('Bats / Throws', sample ? S.bats + ' / ' + S.throws + ' ' + smp() : open, !sample) + row('Head coach', esc(t.coach)) + (t.town ? row('Team home base', esc(t.town)) : '');
    var meas = sample ? S.measurables.map(function (m) { return row(m[0], m[1] + ' ' + smp()); }).join('') : ['Hitting', 'Fielding', 'Speed', 'Throwing', 'Pitching'].map(function (m) { return row(m, open, true); }).join('');
    var mates = PL.filter(function (x) { return x.t.id === t.id && x.id !== p.id; }).slice(0, 6);
    return '<section class="pp pin"><div class="wrap pp__in"><div class="pp__pic">' + face(p, 'pp__face') + '</div><div class="pp__txt">' +
      (sample ? '<p class="pp__flag">Sample player page. Every detail on this page is made up to show the layout.</p>' : '') +
      '<p class="pp__n">#' + esc(p.n) + '</p><h1>' + esc(p.name) + '</h1><p class="pp__pos">' + esc(p.pos || '') + (p.grad ? (p.pos ? ' · ' : '') + 'Class of ' + p.grad : '') + '</p>' +
      '<p class="pp__team"><a href="team.html?t=' + t.id + '">' + esc(t.name) + ' ' + t.age + '</a></p>' +
      '<div class="th__btns"><a class="btn btn--gold" href="#ask">Ask about ' + esc(p.name.split(' ')[0]) + '</a>' + (t.phone ? '<a class="btn btn--line" href="' + tel(t.phone) + '">Call coach ' + esc(t.coach.split(' ')[0]) + '</a>' : '') + '</div>' +
      (p.x ? socials([['x', p.x]], 'soc--th') : '') + '</div></div></section>' +
      sec('sec--bone', '<div class="split split--top"><div><div class="ahead"><h2>Profile</h2></div><dl class="pdl">' + facts + '</dl></div>' +
        '<div><div class="ahead"><h2>Combine measurables</h2></div><dl class="pdl">' + meas + '</dl><p class="mini">' + (sample ? 'Sample numbers.' : 'Numbers from the Annual AP Combine post here.') + ' <a class="lnk" href="combine.html">About the combine</a></p></div></div>' +
        (sample ? '<div class="split split--top psx"><div><div class="ahead"><h2>In the classroom</h2></div><p>' + S.academics + ' ' + smp() + '</p></div><div><div class="ahead"><h2>Coach\'s notes</h2></div><p>' + S.notes + ' ' + smp() + '</p><p class="mini">' + S.video + ' ' + smp() + '</p></div></div>'
          : '<div class="note"><b>Ready for the family to finish.</b> Class year, bats and throws, a skills video link, academics and a summer schedule each have a spot on this page. <a class="lnk" href="player.html?p=sample">See a filled-in sample</a>.</div>')) +
      sec('', '<div class="split split--top" id="ask"><div>' + head('College coaches', 'Ask about ' + esc(p.name), 'Your note goes to the club\'s recruiting coordinator and her head coach. Players are never contacted directly through this site.') +
        coachLine(t) + (t.id !== 'gold-brogdon' ? '<div class="cline"><div><b>Robbie Brogdon</b><span>Director of Recruitment</span></div><div class="cline__a"><a class="btn btn--sm btn--ink" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div>' : '') + '</div>' +
        '<form class="form sample-form" data-done="Thanks, coach. On the live site this note would go to ' + esc(t.coach) + ' and the recruiting coordinator."><div class="form__grid">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College or university', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + field('c_phone', 'Phone', 'tel') + area('c_msg', 'What would you like to know?') + '</div><button class="btn btn--ink" type="submit">Send request</button>' + formNote() + '</form></div>') +
      (mates.length ? sec('sec--bone', '<div class="ahead"><h2>Teammates</h2><span><a class="lnk" href="team.html?t=' + t.id + '">Full roster</a></span></div><div class="pgrid pgrid--6">' + mates.map(playerCard).join('') + '</div>') : '');
  };

  P.commits = function () {
    return hero('Commitments and alumni', 'AP develops fastpitch athletes and guides them through the college recruiting process. These are the commitments and alumni on the club\'s own page.', 'Next level') +
      sec('sec--bone', head('Alumni', 'From AP to college softball and beyond') + '<div class="cgrid cgrid--3">' + D.alumni.map(function (a) { return '<a class="cmt" href="img/commits/' + a[0] + '.webp" data-full="img/commits/' + a[0] + '.webp" data-cap="' + esc(a[1] + ', ' + a[2]) + '"><div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + a[0] + '.webp" alt="' + esc(a[1]) + '" loading="lazy" width="400" height="500"></div><div class="cmt__b"><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span><i>' + esc(a[3]) + '</i></div></a>'; }).join('') + '</div>') +
      sec('sec--ink pin', head('Recent commitments', D.commits.length + ' players, ' + D.commits.map(function (c) { return c[2]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length + ' colleges', 'Tap a card to open the signing graphic the club posted.') + '<div class="cgrid">' + D.commits.map(commitCard).join('') + '</div>') +
      sec('', '<div class="split"><div>' + head('Recruiting staff', 'Over 90 players helped to a commitment', 'The club\'s recruiting coordinator has helped over 90 players commit to NCAA Division I, II, III, NAIA and JUCO programs. Known for honest player evaluations and a strong recruiting network.') + '<div class="th__btns"><a class="btn btn--ink" href="players.html">Open the player board</a><a class="btn btn--ghost" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div>' + pic('img/photos/t/elite-campus.webp', 1280, 1024, 'AP Elite on a college campus', '', 'img/photos/elite-campus.webp') + '</div>');
  };

  P.schedule = function () {
    return hero('Schedule and results', 'Championship highlights from the club, and what is on the calendar for summer.', '2026-27') +
      sec('sec--bone', head('Results', 'Championships', 'Results shown are highlights.') + '<div class="champs">' + D.champs.map(champCard).join('') + '</div>' +
        '<div class="ahead ahead--gap"><h2>USSSA records</h2><span>Highlights</span></div><div class="utable">' + D.usssa.map(function (r) { var t = team(r[0]); return '<a class="utable__r" href="team.html?t=' + t.id + '"><b>' + r[2] + '</b><div><h3>' + esc(t.name) + ' <em>' + t.age + '</em></h3><p>' + r[1] + ' USSSA season' + (r[3] ? ' · ' + r[3] + (r[3] === 1 ? ' tournament title' : ' tournament titles') : '') + (r[5] ? '<br>' + r[5] : '') + '</p></div></a>'; }).join('') + '</div><p class="mini">Results shown are highlights from USSSA events only. Source: USSSA public team records, read December 24, 2026. AP teams also play Triple Crown, PGF and USA Softball events that are not counted here.</p>' +
        '<div class="ahead ahead--gap"><h2>National finishes</h2></div><div class="fin">' + D.finishes.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span><i>' + f[2] + '</i></div>'; }).join('') + '</div>') +
      sec('', head('On the calendar', 'Club events', '') + '<div class="duo">' +
        '<a class="ev ev--txt" href="tour.html"><div class="ev__b"><span class="tag">Every summer, starting in June</span><h3>The AP College Tour</h3><p>Games and events on college campuses. The full schedule is released in January.</p><span class="go">Tour page</span></div></a>' +
        '<a class="ev ev--txt" href="combine.html"><div class="ev__b"><span class="tag">Every year, 16U and 18U</span><h3>Annual AP Combine</h3><p>Measurables in hitting, fielding, speed, throwing and pitching, in front of college coaches.</p><span class="go">Combine page</span></div></a></div>') +
      sec('sec--bone', head('Team schedules', 'How a team schedule looks here ' + smp(), 'The club does not post team schedules on its site. This is a sample to show the layout: each coach keeps one list and it shows on the team page and on every player page.') +
        '<div class="sched">' + D.sampleSchedule.map(function (g) { var d = dt(g[0]); return '<div class="sched__r"><div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div><div><h3>' + g[1] + '</h3><p>' + g[3] + '</p></div>' + smp(g[2]) + '</div>'; }).join('') + '</div>');
  };

  function coachFinder() {
    return '<div class="finder"><div class="seg seg--wrap" role="group" aria-label="Age group" id="fage">' + D.ages.map(function (a, i) { return '<button type="button" data-v="' + a + '"' + (i ? '' : ' class="on"') + '>' + a + '</button>'; }).join('') + '</div><div id="flist"></div></div>';
  }
  P.tryouts = function () {
    return hero('Tryouts', 'We are always looking for passionate and dedicated players. Fill out the player interest form, or reach out to the head coach for your age group.', 'Join Atlanta Premier') +
      sec('sec--bone', head('Step one', 'Find your coach', 'Pick an age group. Every AP head coach and the number the club lists for them.') + coachFinder()) +
      sec('', '<div class="split split--top"><div>' + head('Step two', 'Player interest form', 'It only takes a few minutes. The club reviews it and gets back to you.') + pic('img/photos/t/swing.webp', 1600, 1067, 'An AP Gold hitter at the plate', '', 'img/photos/swing.webp') + '</div>' +
        '<form class="form sample-form" data-done="Thanks. On the live site your form would go to the club, and the right coach would get back to you."><div class="form__grid">' +
        field('t_name', 'Athlete name', 'text', 'required') + field('t_email', 'Email address', 'email', 'required') + field('t_parent', 'Parent or guardian name', 'text', 'required') + field('t_phone', 'Parent or guardian phone', 'tel', 'required') +
        select('t_birth', 'Birth year', D.birthYears, 'Choose') + select('t_age', 'Team age group', D.ages, 'Choose') + field('t_school', 'School name') + field('t_grad', 'Graduation year', 'text', 'inputmode="numeric"') +
        select('t_bats', 'Bats', ['Right', 'Left', 'Switch'], 'Choose') + select('t_throws', 'Throws', ['Right', 'Left'], 'Choose') + field('t_prev', 'Previous team') + field('t_social', 'Social media handle (X or IG)') +
        '<fieldset class="fld fld--full checks"><legend>Positions</legend>' + D.positions.map(function (p, i) { return '<label><input type="checkbox" name="t_pos' + i + '"><span>' + p + '</span></label>'; }).join('') + '</fieldset>' +
        field('t_video', 'Video highlight links') + area('t_more', 'Anything else you would like to mention?') + '</div><button class="btn btn--ink" type="submit">Send player interest form</button>' + formNote() + '</form></div>') +
      sec('sec--ink pin', '<div class="split"><div>' + head('Coaches', 'Bring your team to AP', 'Passionate about coaching and building a competitive team? AP is looking for motivated leaders to start new teams within the program.') + '<a class="btn btn--gold" href="newteam.html">New team request</a></div><div class="tiers">' + C.tiers.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('') + '</div></div>');
  };

  P.register = function () {
    var opts = D.teams.map(function (t) { return t.age + ' ' + t.name; });
    return hero('Register', 'Offered a roster spot? This is how a family would accept it and get set up for the season.', 'Sample registration') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('Accept your spot ' + smp(), 'Player registration', 'The club does not take registration on its site today. This sample shows how it could work: one form, no account, and the head coach gets the details right away.') +
        '<ul class="ticks"><li>Pick the team that offered the spot</li><li>Player and parent details, jersey number and sizes</li><li>Code of conduct and medical release, signed on the phone</li><li>Dues are handled by each team. No card details are taken here.</li></ul></div>' +
        '<form class="form sample-form" data-done="Registration received. On the live site the head coach would get these details and reply with next steps."><div class="form__grid">' +
        select('r_team', 'Team', opts, 'Choose your team') + field('r_player', 'Player name', 'text', 'required') + field('r_dob', 'Date of birth', 'date') + field('r_grad', 'Graduation year', 'text', 'inputmode="numeric"') +
        field('r_parent', 'Parent or guardian', 'text', 'required') + field('r_pemail', 'Parent email', 'email', 'required') + field('r_pphone', 'Parent phone', 'tel', 'required') + field('r_num', 'Jersey number, first choice', 'text', 'inputmode="numeric"') +
        select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 'Choose') + select('r_pant', 'Pant size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 'Choose') +
        '<fieldset class="fld fld--full checks checks--col"><legend>Agreements ' + smp() + '</legend><label><input type="checkbox" required><span>We agree to the player and parent code of conduct</span></label><label><input type="checkbox" required><span>We give medical release for practices, games and travel</span></label></fieldset>' +
        '</div><button class="btn btn--ink" type="submit">Submit registration</button>' + formNote() + '</form></div>');
  };

  P.combine = function () {
    var K = D.combine, hsTeams = D.teams.filter(isHS);
    return hero('Annual AP Combine', 'An exclusive showcase for 16U and 18U Atlanta Premier players, in front of college coaches.', 'Recruiting event') +
      sec('', '<div class="split"><div>' + head('About', 'A proven recruiting platform', K.about) + '<ul class="ticks">' + K.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' + pic('img/photos/t/combine-2.webp', 1600, 901, 'Players and college coaches at the AP Combine', '', 'img/photos/combine-2.webp') + '</div>' +
        '<div class="strip">' + [['combine-1', 1280, 1024], ['combine-3', 1280, 1024], ['combine-4', 1600, 900]].map(function (g) { return pic('img/photos/t/' + g[0] + '.webp', 4, 3, 'Annual AP Combine', '', 'img/photos/' + g[0] + '.webp'); }).join('') + '</div>') +
      sec('sec--bone', head('Sign up ' + smp(), 'Reserve your combine spot', 'The club has not posted a date or a price for the next combine, so the stations and prices below are samples that show how sign-up would work.') +
        '<form class="form form--flow" id="combineForm">' +
        '<div class="step"><b>1</b><span>Your age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + ['16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="k_age" value="' + a + '"' + (i ? '' : ' checked') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="fld"><label for="k_team">Your AP team</label><select id="k_team" name="k_team"></select></div>' +
        '<div class="step"><b>2</b><span>Tap the stations you want tested</span></div><div class="stations">' + K.stations.map(function (s) { return '<label class="stn"><input type="checkbox" name="k_s" value="' + s.id + '" data-price="' + s.price + '" data-name="' + s.name + '"' + (s.id === 'pitch' ? '' : ' checked') + '><span><b>' + s.name + '</b><i>' + s.what + '</i><em>$' + s.price + '</em></span></label>'; }).join('') + '</div><p class="mini">Station details and prices: ' + smp() + '</p>' +
        '<div class="step"><b>3</b><span>Player and parent</span></div><div class="form__grid">' + field('k_player', 'Player name', 'text', 'required') + field('k_num', 'Jersey number', 'text', 'inputmode="numeric"') + field('k_grad', 'Graduation year', 'text', 'inputmode="numeric"') + field('k_pos', 'Primary position') + field('k_parent', 'Parent or guardian', 'text', 'required') + field('k_phone', 'Parent phone', 'tel', 'required') + field('k_email', 'Parent email', 'email', 'required') + '</div>' +
        '<div class="total"><div><span>Your combine</span><b id="k_sum">4 stations</b></div><div><span>Total ' + smp() + '</span><b id="k_total">$70</b></div></div>' +
        '<button class="btn btn--ink" type="submit">Reserve my spot</button>' + formNote() + '</form>') +
      sec('', '<div class="split"><div>' + head('After the combine', 'Numbers go on the player page', 'Each player\'s measurables can post to her recruiting page, where a college coach can find them next to her team and position.') + '<a class="btn btn--ink" href="player.html?p=sample">See a sample player page</a></div><div class="plain"><h3>Questions about the combine</h3><p>Call Robbie Brogdon, Director of Recruitment.</p><a class="btn btn--ghost" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div>');
  };

  P.tour = function () {
    var K = D.tour;
    return hero('The AP College Tour', 'A summer series of games and events on college campuses, in front of college programs.', 'Recruiting event') +
      sec('', '<div class="split"><div>' + head('About', 'Play where you want to play next', K.about) + '</div>' + pic('img/photos/t/tour.webp', 1080, 608, 'An AP pitcher in the circle on a college field', '', 'img/photos/tour.webp') + '</div>') +
      sec('sec--bone', head('Summer 2027', 'Tour stops ' + smp(), 'The club releases the full schedule in January. Until then, this is a sample of how the stops would be listed.') +
        '<div class="sched">' + K.stops.map(function (s) { return '<div class="sched__r"><div class="dtile dtile--m"><span>' + s[0] + '</span><b>' + s[1].replace('Stop ', '') + '</b><i>Stop</i></div><div><h3>' + s[1] + '</h3><p>' + s[2] + '</p></div>' + smp() + '</div>'; }).join('') + '</div>') +
      sec('', '<div class="split split--top"><div>' + head('Stay posted', 'Get the schedule the day it comes out', 'Leave your details and the club can send the tour schedule as soon as it is released.') + pic('img/photos/t/elite-campus.webp', 1280, 1024, 'AP Elite on a college campus', '', 'img/photos/elite-campus.webp') + '</div>' +
        '<form class="form sample-form" data-done="You are on the list. On the live site the club would send you the tour schedule when it is released."><div class="form__grid">' + field('u_name', 'Your name', 'text', 'required') + field('u_email', 'Email', 'email', 'required') + select('u_age', 'Age group', D.ages, 'Choose') + field('u_team', 'Current team') + '</div><button class="btn btn--ink" type="submit">Send me the schedule</button>' + formNote() + '</form></div>');
  };

  P.newteam = function () {
    return hero('Start an AP team', 'Passionate about coaching and building a competitive team? AP is looking for motivated leaders to start new teams within the program.', 'New team request') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('How it works', 'Apply, then we talk', 'Fill out the team application. The club reviews it and connects with you to discuss next steps.') + '<div class="tiers tiers--light">' + C.tiers.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('') + '</div></div>' +
        '<form class="form sample-form" data-done="Application received. On the live site it would go to the AP board for review."><div class="form__grid">' +
        field('n_coach', 'Coach name', 'text', 'required') + field('n_email', 'Email address', 'email', 'required') + field('n_phone', 'Phone', 'tel', 'required') + field('n_loc', 'Team location') +
        select('n_age', 'Team age group', D.ages, 'Choose') + select('n_birth', 'Birth year', D.birthYears, 'Choose') + field('n_cur', 'Current team') + field('n_social', 'Social media handle (FB, X or IG)') +
        select('n_level', 'Will your team be national, regional or local?', ['National', 'Regional', 'Local'], 'Choose') + field('n_staff', 'How many coaches do you have?', 'text', 'inputmode="numeric"') +
        area('n_why', 'Why do you want to join the AP Fastpitch family?') + area('n_goals', 'What are your team goals?') + area('n_about', 'Tell us about your team and how long you have been together') + area('n_bio', 'Head coach name and bio') +
        '</div><button class="btn btn--ink" type="submit">Send team application</button>' + formNote() + '</form></div>');
  };

  function boardCard(b) {
    var t = b.team && team(b.team);
    return '<article class="stf"><div class="stf__m pin"><span>' + initials(b.name) + '</span></div><div class="stf__b"><h3>' + esc(b.name) + '</h3><p class="stf__r">' + esc(b.role) + '</p><p>' + esc(b.bio) + '</p>' + (t ? '<a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + ' ' + t.age + '</a>' : '') + '</div></article>';
  }
  P.about = function () {
    return hero('About AP', C.about, 'Atlanta Premier Fastpitch') +
      sec('', '<div class="split">' + pic('img/photos/t/org.webp', 4, 3, 'AP players and coaches together on the infield', '', 'img/photos/org.webp') + '<div class="mvv"><div><h3>Our mission</h3><p>' + C.mission + '</p></div><div><h3>Our vision</h3><p>' + C.vision + '</p></div><div><h3>Our values</h3><ul class="vals">' + C.values.map(function (v) { return '<li>' + star() + v + '</li>'; }).join('') + '</ul></div></div></div>') +
      '<section class="nums"><div class="wrap nums__in">' + C.numbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div></section>' +
      sec('sec--bone', head('Leadership', 'Board of Directors', 'Experienced coaches, former athletes and community leaders who guide the organization.') + '<div class="stfs">' + D.board.map(boardCard).join('') + '</div><p class="mini">The club has not posted board photos yet. Each card is ready for one.</p>') +
      sec('', '<div class="split"><div>' + head('Three levels', 'A team for every player', 'All age groups up to 18U.') + '<div class="tiers tiers--light">' + C.tiers.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('') + '</div><div class="th__btns"><a class="btn btn--ink" href="teams.html">See every team</a><a class="btn btn--ghost" href="coaches.html">Head coaches</a></div></div>' + pic('img/photos/t/smith-2.webp', 1378, 1016, 'AP Gold players in pinstripes', '', 'img/photos/smith-2.webp') + '</div>') +
      joinCta();
  };

  P.coaches = function () {
    return hero('Coaches', 'The head coach of every AP team, with the phone number and email the club lists.', D.teams.length + ' head coaches') +
      '<div class="jump"><div class="wrap jump__in">' + D.ages.map(function (a) { return '<a href="#' + a.toLowerCase() + '">' + a + '</a>'; }).join('') + '</div></div>' +
      D.ages.map(function (a, i) { return sec(i % 2 ? '' : 'sec--bone', '<div class="ahead"><h2>' + a + '</h2></div><div class="clist">' + byAge(a).map(function (t) { return '<div class="cline cline--card"><div><b>' + esc(t.coach) + '</b><span><a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>' + (t.town ? ' · ' + esc(t.town) : '') + '</span></div><div class="cline__a">' + (t.phone ? '<a class="btn btn--sm btn--ink" href="' + tel(t.phone) + '">' + t.phone + '</a>' : '') + '<a class="btn btn--sm btn--ghost" href="mailto:' + t.email + '">Email</a></div></div>'; }).join('') + '</div>', a.toLowerCase()); }).join('') +
      sec('sec--ink pin', head('Leadership', 'Board of Directors') + '<div class="blist">' + D.board.map(function (b) { return '<div><b>' + esc(b.name) + '</b><span>' + esc(b.role) + '</span></div>'; }).join('') + '</div><p class="mini"><a class="lnk lnk--gold" href="about.html">Meet the board</a></p>');
  };

  P.photos = function () {
    var tp = D.teams.filter(function (t) { return t.photo; });
    return hero('Photos', 'Real photos from the club\'s own pages. Tap any photo to open it.', 'Gallery') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return pic('img/photos/t/' + g[0] + '.webp', g[1], g[2], g[3], 'gal__i', 'img/photos/' + g[0] + '.webp'); }).join('') + '</div>') +
      sec('sec--bone', head('Team photos', tp.length + ' teams') + '<div class="gal gal--teams">' + tp.map(function (t) { return '<figure>' + pic('img/teams/t/' + t.id + '.webp', t.photo[0], t.photo[1], t.name + ' ' + t.age, '', 'img/teams/' + t.id + '.webp') + '<figcaption><a href="team.html?t=' + t.id + '">' + esc(t.name) + ' ' + t.age + '</a></figcaption></figure>'; }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'Recruiting advice and results from the club.', 'Latest') +
      sec('sec--bone', '<div class="arts">' + D.news.map(function (n) { var d = dt(n.date); return '<article class="art" id="' + n.id + '"><span class="tag">' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '</span><h2>' + esc(n.title) + '</h2><p>' + esc(n.sum) + '</p><ol>' + n.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol><a class="lnk" href="' + n.url + '" target="_blank" rel="noopener">Read the full post on the club\'s site</a></article>'; }).join('') + '</div>') +
      sec('', head('Results', 'Recent championships') + '<div class="champs">' + D.champs.map(champCard).join('') + '</div>') +
      joinCta();
  };

  P.contact = function () {
    return hero('Contact', 'One number for the club, and a direct line to every head coach.', 'Reach AP') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('The club', 'Atlanta Premier Fastpitch', 'Locust Grove, Georgia') +
        '<div class="cline"><div><b>Robbie Brogdon</b><span>Director of Recruitment</span></div><div class="cline__a"><a class="btn btn--sm btn--ink" href="' + tel(C.phone) + '">' + C.phone + '</a><a class="btn btn--sm btn--ghost" href="mailto:' + C.email + '">Email</a></div></div>' +
        '<p class="mini">' + C.email + '</p>' + socials(C.social, 'soc--light') + '<p class="mini"><a class="lnk" href="' + C.store + '" target="_blank" rel="noopener">AP Store</a> · <a class="lnk" href="newteam.html">Start an AP team</a></p></div>' +
        '<form class="form sample-form" data-done="Message received. On the live site it would go to the club."><div class="form__grid">' + field('m_name', 'Your name', 'text', 'required') + field('m_email', 'Email', 'email', 'required') + field('m_phone', 'Phone', 'tel') + select('m_about', 'What is this about?', ['Joining a team', 'College recruiting', 'Starting an AP team', 'Combine or College Tour', 'Something else']) + area('m_msg', 'Message', 4) + '</div><button class="btn btn--ink" type="submit">Send message</button>' + formNote() + '</form></div>') +
      sec('', head('Head coaches', 'Call the coach for your age group') + coachFinder());
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><figure><img alt=""><figcaption></figcaption></figure></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('lock', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), lbc = lb.querySelector('figcaption');
  function openLb(el) { lbi.src = el.getAttribute('data-full'); lbc.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('lock'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('lock'); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-full]');
    if (el) { e.preventDefault(); openLb(el); return; }
    if (!lb.hidden && e.target.closest('#lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('div[data-full]')) { e.preventDefault(); openLb(e.target); }
  });

  /* every form is a sample: nothing is sent */
  function done(f, msg) { var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.innerHTML = '<h3>' + star() + 'Sample site, nothing was sent</h3><p>' + msg + '</p>'; f.replaceWith(d); d.scrollIntoView({ block: 'center' }); }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); done(f, esc(f.getAttribute('data-done') || '')); }); });

  /* segmented buttons */
  function seg(id, cb) { var el = document.getElementById(id); if (!el) return; el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(el.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); cb(b.getAttribute('data-v')); }); }

  /* player board */
  var plist = document.getElementById('plist');
  if (plist) {
    var F = { q: (qs('q') || '').toLowerCase(), age: '', pos: '', team: '' };
    var drawP = function () {
      var r = PL.filter(function (p) {
        if (F.age && p.t.age !== F.age) return false;
        if (F.team && p.t.id !== F.team) return false;
        if (F.pos && !posGroups(p.pos)[F.pos]) return false;
        if (F.q && (p.name + ' ' + p.pos + ' ' + p.t.name + ' ' + p.t.age + ' ' + p.n + ' ' + (p.grad || '')).toLowerCase().indexOf(F.q) < 0) return false;
        return true;
      });
      plist.innerHTML = r.map(playerCard).join('') || '<p class="none">No players match. Try a different search.</p>';
      document.getElementById('pcount').textContent = r.length + (r.length === 1 ? ' player' : ' players');
    };
    document.getElementById('pq').addEventListener('input', function (e) { F.q = e.target.value.toLowerCase().trim(); drawP(); });
    document.getElementById('pteam').addEventListener('change', function (e) { F.team = e.target.value; drawP(); });
    seg('page', function (v) { F.age = v; drawP(); }); seg('ppos', function (v) { F.pos = v; drawP(); });
    drawP();
  }

  /* find your coach */
  var flist = document.getElementById('flist');
  if (flist) {
    var drawF = function (a) { flist.innerHTML = byAge(a).map(function (t) { return '<div class="cline cline--card"><div><b>' + esc(t.name) + '</b><span>' + esc(t.coach) + (t.town ? ' · ' + esc(t.town) : '') + '</span></div><div class="cline__a">' + (t.phone ? '<a class="btn btn--sm btn--ink" href="' + tel(t.phone) + '">' + t.phone + '</a>' : '<a class="btn btn--sm btn--ink" href="mailto:' + t.email + '">Email</a>') + '<a class="btn btn--sm btn--ghost" href="team.html?t=' + t.id + '">Team page</a></div></div>'; }).join(''); };
    seg('fage', drawF); drawF(D.ages[0]);
  }

  /* combine sign-up: age, team, stations, running total */
  var kf = document.getElementById('combineForm');
  if (kf) {
    var ksel = document.getElementById('k_team');
    var fillTeams = function () { var a = kf.querySelector('input[name="k_age"]:checked').value; ksel.innerHTML = byAge(a).map(function (t) { return '<option>' + esc(t.name) + '</option>'; }).join(''); };
    var sum = function () {
      var on = Array.prototype.slice.call(kf.querySelectorAll('input[name="k_s"]:checked')), tot = on.reduce(function (s, x) { return s + +x.getAttribute('data-price'); }, 0);
      document.getElementById('k_sum').textContent = on.length ? on.length + (on.length === 1 ? ' station' : ' stations') : 'Pick a station';
      document.getElementById('k_total').textContent = '$' + tot;
      return { on: on, tot: tot };
    };
    kf.addEventListener('change', function (e) { if (e.target.name === 'k_age') fillTeams(); sum(); });
    kf.addEventListener('submit', function (e) {
      e.preventDefault(); var s = sum();
      if (!s.on.length) { document.getElementById('k_sum').scrollIntoView({ block: 'center' }); return; }
      done(kf, esc((document.getElementById('k_player').value || 'Your player') + ', ' + ksel.value + ': ' + s.on.map(function (x) { return x.getAttribute('data-name'); }).join(', ') + '. Sample total $' + s.tot + '. On the live site the club would get this sign-up and the parent would get a confirmation.'));
    });
    fillTeams(); sum();
  }
})();
