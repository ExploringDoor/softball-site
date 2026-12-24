/* Clearwater Bullets sample site. Plain JS, no build step. Content lives in data.js. */
(function () {
  var D = window.CB, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tel(p) { return 'tel:+1' + String(p).replace(/\D/g, ''); }
  function smp(t, dark) { return '<p class="smp' + (dark ? ' on-dark' : '') + '"><b>Sample</b>' + esc(t) + '</p>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function player(id) { return D.players.filter(function (p) { return p.id === id; })[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  function first(n) { return n.split(' ')[0]; }
  var AGES = ['10U', '12U', '14U', '16U', '18U'];

  var NAV = [['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['commits.html', 'Commits', 'commits'], ['schedule.html', 'Schedule', 'schedule'], ['tryouts.html', 'Tryouts', 'tryouts'], ['register.html', 'Register', 'register'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['contact.html', 'Contact', 'contact']];
  var navKey = { team: 'teams', player: 'players' }[page] || page;

  function header() {
    return '<div class="topbar"><div class="wrap"><span>Clearwater, Florida</span><span>Nonprofit fastpitch since 1994</span></div></div>' +
      '<header class="hd"><div class="wrap hd-in"><a class="hd-logo" href="index.html" aria-label="Clearwater Bullets home"><img src="img/logo.png" alt="Clearwater Bullets Fastpitch" width="640" height="376"></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.slice(0, 8).map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === navKey ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="nav-cta" href="contact.html">Contact</a></nav>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer">Menu</button></div>' +
      '<div class="drawer" id="drawer"><div class="wrap">' + [['index.html', 'Home', 'home']].concat(NAV).map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === navKey ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</div></div></header>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft-in"><div class="ft-a"><strong>Clearwater Bullets</strong><span>PO Box 6153, Clearwater, FL 33758-6153</span></div>' +
      '<div class="ft-l"><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="schedule.html">Schedule</a><a href="news.html">News</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>' +
      '<p class="ft-s">Sample site built for Clearwater Bullets by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function pageHead(kicker, title, lead) {
    return '<section class="ph"><div class="wrap"><span class="tag">' + esc(kicker) + '</span><h1>' + title + '</h1>' + (lead ? '<p class="ph-lead">' + lead + '</p>' : '') + '</div></section>';
  }
  function placeBadge(p) { return '<span class="pl pl-' + p.toLowerCase() + '">' + esc(p) + '</span>'; }
  function teamTitle(t) { return 'Clearwater Bullets ' + t.name; }
  function champs() {
    var out = [];
    D.teams.forEach(function (t) { (t.results || []).forEach(function (r) { r.events.forEach(function (e) { if (e.place === 'Champions') out.push({ t: t, r: r, e: e }); }); }); });
    function when(c) { return Date.parse(c.e.date.replace(/ to [A-Za-z]* ?\d+/, '')); }
    return out.sort(function (a, b) { return when(b) - when(a); });
  }
  function headshot(p, cls) { return '<span class="hs ' + (cls || '') + '"><img src="img/players/' + p.img + '.webp" alt="' + esc(p.name) + '" width="308" height="394" loading="lazy"></span>'; }
  function playerCard(p) {
    return '<a class="pc" href="player.html?p=' + p.id + '" data-yr="' + p.yr + '">' + headshot(p) + '<span class="pc-b"><span class="pc-n">#' + p.n + '</span><span class="pc-name">' + esc(p.name) + '</span><span class="pc-m">' + p.yr + ' &middot; ' + esc(p.pos) + '</span>' + (p.commit ? '<span class="pc-c">Committed: ' + esc(p.commit) + '</span>' : '') + '</span></a>';
  }
  function teamCard(t) {
    var top = (t.results || [])[0], champ = top && top.events.filter(function (e) { return e.place === 'Champions'; })[0];
    return '<a class="tc" href="team.html?t=' + t.id + '"><span class="tc-age">' + (t.age || 'SRQ') + '</span><span class="tc-b"><span class="tc-name">' + esc(t.name) + '</span><span class="tc-m">' + (t.coach ? 'Coach ' + esc(t.coach) : 'Clearwater Bullets') + '</span>' + (champ ? '<span class="tc-w">' + esc(champ.name.split(',')[0]) + ' champions</span>' : '') + '</span><span class="tc-go" aria-hidden="true"></span></a>';
  }
  function resultsBlock(t, dark) {
    if (!t.results) return '';
    return t.results.map(function (r) {
      return '<div class="rs"><div class="rs-h"><h3>' + esc(r.season) + '</h3><span class="rs-rec"><b>' + r.record + '</b> ' + esc(r.cls) + '</span></div><ul class="ev">' + r.events.map(function (e) {
        return '<li>' + placeBadge(e.place) + '<span class="ev-b"><strong>' + esc(e.name) + '</strong><span>' + esc(e.date) + ' &middot; ' + esc(e.where) + ' &middot; ' + e.rec + '</span>' + (e.note ? '<span class="ev-note">' + esc(e.note) + '</span>' : '') + '</span></li>';
      }).join('') + '</ul>' + (r.games ? '<div class="gm"><h4>Scores listed by USSSA</h4><ul>' + r.games.map(function (g) { return '<li><span class="gm-d">' + g[0] + '</span><span class="gm-w">' + g[1] + '</span><span class="gm-o">' + esc(g[2]) + '</span><span class="gm-s">' + g[3] + '</span></li>'; }).join('') + '</ul></div>' : '') + '</div>';
    }).join('');
  }
  var SRC = '<p class="note">Results shown are highlights, taken from the public USSSA team pages on December 24, 2026.</p>';

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var ch = champs().filter(function (c) { return c.r.season === 'Fall 2026'; });
    var commits = D.players.filter(function (p) { return p.commit; });
    return '<section class="hero"><div class="hero-ph"><img src="img/hero.webp" alt="Clearwater Bullets players lined up outside the dugout" width="1286" height="857" fetchpriority="high"></div>' +
      '<div class="hero-tx"><div class="hero-in"><span class="tag">Girls fastpitch &middot; Tampa Bay</span><h1>Clearwater <em>Bullets</em></h1><p>Twelve teams from 10U through 18U, coached by people who are all Level 2 background checked. A nonprofit club since 1994.</p>' +
      '<div class="btns"><a class="btn" href="teams.html">Find your team</a><a class="btn btn-o" href="tryouts.html">Tryouts</a></div></div></div></section>' +

      '<section class="sec wins"><div class="wrap"><div class="sh"><span class="tag">This fall</span><h2>Three titles since September</h2></div><div class="win-g">' + ch.map(function (c) {
        return '<a class="win" href="team.html?t=' + c.t.id + '"><span class="win-k">Champions</span><strong>' + esc(c.e.name.split(',')[0]) + '</strong><span class="win-t">' + esc(c.t.name) + ' &middot; ' + c.e.rec + '</span><span class="win-d">' + esc(c.e.date) + ', ' + esc(c.e.where) + '</span></a>';
      }).join('') + '</div>' + SRC + '</div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><span class="tag">Our teams</span><h2>Pick an age group</h2><a class="more" href="teams.html">All 12 teams</a></div>' +
      '<div class="age-g">' + AGES.map(function (a) { var n = D.teams.filter(function (t) { return t.age === a; }).length; return '<a class="age" href="teams.html#' + a + '"><b>' + a + '</b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap"><div class="sh"><span class="tag">For college coaches</span><h2>Klinefelter 18U</h2><a class="more" href="players.html">Full players board</a></div>' +
      '<p class="lead">Sixteen players in the classes of 2027, 2028 and 2029. Every one has her own page with number, positions and grad year.</p>' +
      '<div class="strip">' + D.players.slice().sort(function (a, b) { return a.yr - b.yr || a.n - b.n; }).map(playerCard).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap split"><div><div class="sh"><span class="tag">Committed</span><h2>Class of 2027</h2></div><ul class="cm-l">' + commits.map(function (p) {
        return '<li><a href="player.html?p=' + p.id + '">' + headshot(p, 'sm') + '<span><strong>' + esc(p.name) + '</strong><span>' + esc(p.commitFull) + '</span></span></a></li>';
      }).join('') + '</ul><a class="btn btn-k" href="commits.html">Commits and alumni</a></div>' +
      '<div class="about-c"><div class="sh"><span class="tag">About the club</span><h2>Since September 30, 1994</h2></div><p>' + esc(C.mission) + '</p><a class="btn btn-k" href="about.html">Board and coaches</a></div></div></section>' +

      '<section class="band"><div class="band-ph"><img src="img/club-summer-wide.webp" alt="Every Clearwater Bullets team together on the field" width="1600" height="636" loading="lazy"></div><div class="wrap band-tx"><h2>Our home field</h2><p>' + esc(C.field) + '</p></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><span class="tag">Latest</span><h2>News</h2><a class="more" href="news.html">All news</a></div><div class="nw-g">' + D.news.slice(0, 3).map(newsCard).join('') + '</div></div></section>' +
      partners() + donate();
  };
  function newsCard(n) { return '<a class="nw" href="news.html?n=' + n.id + '"><span class="nw-d">' + esc(n.date) + '</span><strong>' + esc(n.title) + '</strong><span class="nw-m">Read</span></a>'; }
  function partners() {
    return '<section class="sec pt"><div class="wrap"><div class="sh"><span class="tag">Our partners</span><h2>Thank you</h2></div><div class="pt-g">' + D.partners.map(function (p) { return '<div class="pt-i"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"><span>' + esc(p.name) + '</span></div>'; }).join('') + '</div></div></section>';
  }
  function donate() {
    return '<section class="dn"><div class="wrap dn-in"><div><h2>Make a donation</h2><p>' + esc(C.donate) + '</p></div><a class="btn" href="contact.html#donate">How to give</a></div></section>';
  }

  P.teams = function () {
    var groups = AGES.map(function (a) { return [a, D.teams.filter(function (t) { return t.age === a; })]; });
    var srq = D.teams.filter(function (t) { return !t.age; });
    return pageHead('Our teams', 'Twelve Bullets teams', esc(C.teamsLine)) +
      '<div class="chips-bar"><div class="wrap chips">' + AGES.map(function (a) { return '<a href="#' + a + '">' + a + '</a>'; }).join('') + '<a href="#SRQ">SRQ</a></div></div>' +
      '<section class="sec"><div class="wrap">' + groups.map(function (g) {
        return '<div class="ag" id="' + g[0] + '"><h2><span>' + g[0] + '</span></h2><div class="tc-g">' + g[1].map(teamCard).join('') + '</div></div>';
      }).join('') + '<div class="ag" id="SRQ"><h2><span>SRQ</span></h2><div class="tc-g">' + srq.map(teamCard).join('') + '</div></div>' +
      '<p class="note">Teams are listed the way the club names them, by head coach.</p></div></section>';
  };

  P.team = function () {
    var t = team(qs.get('t')) || team('klinefelter-18u');
    document.title = teamTitle(t) + ' | Clearwater Bullets';
    var contact = t.coach ? '<div class="cc"><span class="cc-k">Head coach</span><strong>' + esc(t.coach) + '</strong><a class="btn btn-sm" href="' + tel(t.phone) + '">Call ' + esc(t.phone) + '</a>' + (t.email ? '<a class="cc-e" href="mailto:' + t.email + '">' + t.email + '</a>' : '') + '</div>'
      : '<div class="cc"><span class="cc-k">Coach contact</span><p>' + esc(t.coachNote || 'Ask the club who to call for this team.') + '</p><a class="btn btn-sm" href="contact.html">Contact the club</a></div>';
    var photo = t.photo ? '<figure class="tp' + (t.photoH > t.photoW ? ' tall' : '') + '"><img src="' + t.photo + '" alt="' + esc(teamTitle(t)) + ' team photo" width="' + t.photoW + '" height="' + t.photoH + '"></figure>' : '';
    var roster;
    if (t.roster) {
      roster = '<div class="sh"><span class="tag">Roster</span><h2>16 players</h2><a class="more" href="players.html">Players board</a></div>' +
        '<div class="tbl-w"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Class</th><th>Pos</th><th>B/T</th></tr></thead><tbody>' + D.players.map(function (p) {
          return '<tr><td class="num">' + p.n + '</td><td><a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a>' + (p.commit ? ' <span class="cm-chip">' + esc(p.commit) + '</span>' : '') + '</td><td>' + p.yr + '</td><td>' + esc(p.pos) + '</td><td>' + p.bt + '</td></tr>';
        }).join('') + '</tbody></table></div><p class="note">Roster from the club\'s own Klinefelter roster flyer.</p>';
    } else {
      roster = '<div class="sh"><span class="tag">Roster</span><h2>Ready for your roster</h2></div><div class="empty"><p>The club has not published a roster for this team yet. When the coach sends one, numbers, names and positions show up here in a table like the <a href="team.html?t=klinefelter-18u">Klinefelter 18U page</a>.</p></div>';
    }
    var sched = t.id === 'klinefelter-18u' ? '<div class="sh"><span class="tag">Schedule</span><h2>Fall 2026</h2></div>' + schedList() : '';
    var res = t.results ? '<div class="sh"><span class="tag">Results</span><h2>Highlights</h2></div>' + resultsBlock(t) + SRC : '';
    var idx = D.teams.indexOf(t), nx = D.teams[(idx + 1) % D.teams.length], pv = D.teams[(idx + D.teams.length - 1) % D.teams.length];
    return '<section class="th"><div class="wrap th-in"><div><a class="back" href="teams.html">All teams</a><span class="th-age">' + (t.age || 'SRQ') + '</span><h1>' + esc(t.name) + '</h1><p>Clearwater Bullets Fastpitch</p></div></div></section>' +
      (t.roster ? '<section class="sec dark faces"><div class="wrap"><div class="strip">' + D.players.map(playerCard).join('') + '</div></div></section>' : '') +
      '<section class="sec"><div class="wrap tm">' + '<div class="tm-main">' + photo + res + roster + sched + '</div>' +
      '<aside class="tm-side">' + contact + (t.fb ? '<a class="fb" href="' + t.fb + '" target="_blank" rel="noopener">Team Facebook page</a>' : '') +
      '<div class="cc lite"><span class="cc-k">Want to play here?</span><p>Tell us your age group and we will pass your name to the right coach.</p><a class="btn btn-sm btn-k" href="tryouts.html">Tryout sign up</a></div></aside></div></section>' +
      '<nav class="pn"><div class="wrap"><a href="team.html?t=' + pv.id + '"><span>Previous</span>' + esc(pv.name) + '</a><a href="team.html?t=' + nx.id + '"><span>Next</span>' + esc(nx.name) + '</a></div></nav>';
  };
  function schedList() {
    return '<ul class="sc">' + D.fall18.map(function (g) { return '<li><span class="sc-d">' + esc(g.d) + '</span><span class="sc-b"><strong>' + esc(g.name) + '</strong><span>' + esc(g.where) + '</span></span>' + (g.result ? '<span class="sc-r">' + esc(g.result) + '</span>' : '') + '</li>'; }).join('') + '</ul>';
  }

  P.players = function () {
    var ps = D.players.slice().sort(function (a, b) { return a.yr - b.yr || a.n - b.n; });
    return pageHead('For college coaches', 'Players board', 'Clearwater Bullets Klinefelter 18U. Tap a player for her page. To reach the staff, call head coach John Klinefelter at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.') +
      '<section class="sec dark board"><div class="wrap"><div class="filt" role="group" aria-label="Filter by class"><button class="on" data-f="all" type="button">All 16</button>' + [2027, 2028, 2029].map(function (y) { return '<button data-f="' + y + '" type="button">' + y + '</button>'; }).join('') + '<button data-f="commit" type="button">Committed</button></div>' +
      '<div class="pg">' + ps.map(function (p) { return playerCard(p).replace('<a class="pc"', '<a class="pc"' + (p.commit ? ' data-commit="1"' : '')); }).join('') + '</div>' +
      '<p class="note on-dark">Names, numbers, positions and photos come from the club\'s own roster flyer. Player emails and grades are not shown on this site.</p></div></section>';
  };

  P.player = function () {
    var p = player(qs.get('p')) || D.players[0], t = team('klinefelter-18u');
    document.title = p.name + ', class of ' + p.yr + ' | Clearwater Bullets';
    var i = D.players.indexOf(p), nx = D.players[(i + 1) % D.players.length], pv = D.players[(i + D.players.length - 1) % D.players.length];
    var bt = p.bt.split('/');
    function side(x) { return x === 'L' ? 'Left' : 'Right'; }
    return '<section class="pp"><div class="wrap pp-in"><div class="pp-ph">' + headshot(p, 'lg') + '</div><div class="pp-tx"><a class="back" href="players.html">Players board</a><span class="pp-n">#' + p.n + '</span><h1>' + esc(p.name) + '</h1><p class="pp-m">Class of ' + p.yr + ' &middot; ' + esc(p.pos) + '</p>' +
      (p.commit ? '<p class="pp-c"><span>Committed</span>' + esc(p.commitFull) + '</p>' : '') + '</div></div></section>' +
      '<section class="sec"><div class="wrap tm"><div class="tm-main"><dl class="facts"><div><dt>Grad year</dt><dd>' + p.yr + '</dd></div><div><dt>Positions</dt><dd>' + esc(p.pos) + '</dd></div><div><dt>Bats</dt><dd>' + side(bt[0]) + '</dd></div><div><dt>Throws</dt><dd>' + side(bt[1]) + '</dd></div><div><dt>Team</dt><dd><a href="team.html?t=klinefelter-18u">Klinefelter 18U</a></dd></div><div><dt>Intended major</dt><dd>' + esc(p.major) + '</dd></div></dl>' +
      '<div class="sh"><span class="tag">' + esc(first(p.name)) + '\'s fall</span><h2>Fall 2026 schedule</h2></div>' + schedList() +
      '<div class="sh"><span class="tag">Team results</span><h2>Highlights</h2></div>' + resultsBlock(t) + SRC +
      '<div class="more-p"><h3>What else can go on this page</h3>' + smp('The items below are not filled in. They show what a player or parent could add.') + '<ul><li>Measurables such as overhand velocity, home to first and exit velocity</li><li>High school and travel ball honors</li><li>A link to her skills film</li><li>Season stats from GameChanger</li></ul></div></div>' +
      '<aside class="tm-side"><div class="cc"><span class="cc-k">College coaches</span><strong>John Klinefelter</strong><p>Head coach, Klinefelter 18U</p><a class="btn btn-sm" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="cc-e" href="mailto:' + C.email + '">' + C.email + '</a></div></aside></div></section>' +
      '<nav class="pn"><div class="wrap"><a href="player.html?p=' + pv.id + '"><span>Previous</span>#' + pv.n + ' ' + esc(pv.name) + '</a><a href="player.html?p=' + nx.id + '"><span>Next</span>#' + nx.n + ' ' + esc(nx.name) + '</a></div></nav>';
  };

  P.commits = function () {
    var cs = D.players.filter(function (p) { return p.commit; });
    return pageHead('Next level', 'Commits and alumni', 'Bullets who are headed to play in college, and those already there.') +
      '<section class="sec dark"><div class="wrap"><div class="sh"><span class="tag">Class of 2027</span><h2>Committed</h2></div><div class="cmg">' + cs.map(function (p) {
        return '<a class="cmc" href="player.html?p=' + p.id + '">' + headshot(p) + '<span class="cmc-b"><span class="cmc-k">Committed</span><strong>' + esc(p.name) + '</strong><span class="cmc-s">' + esc(p.commitFull) + '</span><span class="cmc-m">' + esc(p.pos) + ' &middot; Class of ' + p.yr + '</span></span></a>';
      }).join('') + '</div><p class="note on-dark">Commitments as shown on the club\'s Klinefelter roster flyer.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><span class="tag">Alumni</span><h2>Playing in college</h2></div><div class="cmg lite">' + D.alumni.map(function (a) {
        return '<div class="cmc"><span class="hs ini"><span>' + initials(a.name) + '</span></span><span class="cmc-b"><span class="cmc-k">' + esc(a.cls) + '</span><strong>' + esc(a.name) + '</strong><span class="cmc-s">' + esc(a.college) + '</span><span class="cmc-m">' + esc(a.pos) + ' &middot; ' + esc(a.team) + '</span></span></div>';
      }).join('') + '<div class="cmc add"><span class="cmc-b"><strong>Thirty years of Bullets</strong><span class="cmc-m">The club has been sending players on since 1994. Send us names, colleges and photos and each alumna gets a card here.</span><a class="btn btn-sm btn-k" href="contact.html">Send an alumna</a></span></div></div>' +
      '<p class="note">Source for alumni: the college\'s own signing day announcement.</p></div></section>';
  };

  P.schedule = function () {
    var withRes = D.teams.filter(function (t) { return t.results; });
    return pageHead('Schedule and results', 'Where the Bullets play', 'Fall 2026 is in the books. Spring 2027 dates go up here as each coach sets them.') +
      '<section class="sec"><div class="wrap tm"><div class="tm-main"><div class="sh"><span class="tag">Klinefelter 18U</span><h2>Fall 2026 schedule</h2></div>' + schedList() + '<p class="note">From the club\'s Klinefelter roster flyer.</p>' +
      '<div class="sh"><span class="tag">Results</span><h2>Highlights by team</h2></div>' + withRes.map(function (t) { return '<div class="rs-t"><h3 class="rs-team"><a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></h3>' + resultsBlock(t) + '</div>'; }).join('') + SRC + '</div>' +
      '<aside class="tm-side"><div class="cc"><span class="cc-k">Titles this fall</span><ul class="mini">' + champs().filter(function (c) { return c.r.season === 'Fall 2026'; }).map(function (c) { return '<li><strong>' + esc(c.e.name.split(',')[0]) + '</strong><span>' + esc(c.t.name) + ', ' + c.e.rec + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="cc lite"><span class="cc-k">Other teams</span><p>Each team page is ready for its own schedule. Coaches can add a weekend in about a minute.</p><a class="btn btn-sm btn-k" href="teams.html">All teams</a></div></aside></div></section>';
  };

  function field(label, name, type, req, extra) { return '<label class="f"><span>' + label + (req ? '' : ' <i>optional</i>') + '</span><input name="' + name + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '></label>'; }
  function ageChips(name) { return '<div class="pick" role="radiogroup" aria-label="Age group">' + AGES.map(function (a) { return '<label><input type="radio" name="' + name + '" value="' + a + '" required><span>' + a + '</span></label>'; }).join('') + '</div>'; }

  P.tryouts = function () {
    return pageHead('Tryouts', 'Come throw with us', 'Bullets teams add players by age group. Pick yours and the right coach hears from you.') +
      '<section class="sec"><div class="wrap tm"><div class="tm-main"><form class="fm" data-sample="tryout" novalidate><h2>Tryout sign up</h2>' + smp('This form is a working example. The club has not posted tryout dates, and nothing you type here is sent anywhere.') +
      '<fieldset><legend>1. Player\'s age group</legend>' + ageChips('age') + '<div class="age-info" id="ageInfo"></div></fieldset>' +
      '<fieldset><legend>2. Player</legend><div class="f2">' + field('First name', 'pf', 'text', 1) + field('Last name', 'pl', 'text', 1) + '</div><div class="f2">' + field('Birth year', 'by', 'number', 1, ' min="2007" max="2018" inputmode="numeric"') + field('Positions', 'pos', 'text', 0) + '</div>' + field('Current team', 'cur', 'text', 0) + '</fieldset>' +
      '<fieldset><legend>3. Parent or guardian</legend><div class="f2">' + field('Name', 'gn', 'text', 1) + field('Mobile', 'gp', 'tel', 1) + '</div>' + field('Email', 'ge', 'email', 1) + '</fieldset>' +
      '<p class="err" hidden>Please pick an age group and fill in the required boxes.</p><button class="btn" type="submit">Send sign up</button></form></div>' +
      '<aside class="tm-side"><div class="cc"><span class="cc-k">Rather call?</span><p>The club lists a coach and phone number for every age group.</p><a class="btn btn-sm" href="about.html#coaches">Coach list</a></div><div class="cc lite"><span class="cc-k">Good to know</span><ul class="mini"><li><strong>Ages</strong><span>10U through 18U</span></li><li><strong>Coaches</strong><span>All Level 2 background checked</span></li><li><strong>Home field</strong><span>Eddie C. Moore, Clearwater</span></li></ul></div></aside></div></section>';
  };

  P.register = function () {
    return pageHead('Register', 'Player registration', 'For players who have been offered a spot on a Bullets team.') +
      '<section class="sec"><div class="wrap tm"><div class="tm-main"><form class="fm" data-sample="register" novalidate><h2>2027 season</h2>' + smp('This is an example of online registration. It takes no payment and sends nothing.') +
      '<fieldset><legend>1. Team</legend><label class="f"><span>Which team offered a spot?</span><select name="team" required><option value="">Choose a team</option>' + D.teams.map(function (t) { return '<option>' + esc(t.name) + '</option>'; }).join('') + '</select></label></fieldset>' +
      '<fieldset><legend>2. Player</legend><div class="f2">' + field('First name', 'pf', 'text', 1) + field('Last name', 'pl', 'text', 1) + '</div><div class="f2">' + field('Date of birth', 'dob', 'date', 1) + field('Jersey size', 'js', 'text', 0) + '</div><div class="f2">' + field('First choice number', 'n1', 'number', 0, ' min="0" max="99" inputmode="numeric"') + field('Second choice', 'n2', 'number', 0, ' min="0" max="99" inputmode="numeric"') + '</div></fieldset>' +
      '<fieldset><legend>3. Parent or guardian</legend><div class="f2">' + field('Name', 'gn', 'text', 1) + field('Mobile', 'gp', 'tel', 1) + '</div>' + field('Email', 'ge', 'email', 1) + field('Emergency contact and phone', 'ec', 'text', 1) + '</fieldset>' +
      '<fieldset><legend>4. Agreements</legend><label class="ck"><input type="checkbox" name="w1" required><span>I have read the club code of conduct.</span></label><label class="ck"><input type="checkbox" name="w2" required><span>I agree to the medical release and waiver.</span></label>' + smp('Fees are set by each team and are not posted by the club, so no fee is shown. A live version can take fees by card.') + '</fieldset>' +
      '<p class="err" hidden>Please fill in the required boxes and tick both agreements.</p><button class="btn" type="submit">Submit registration</button></form></div>' +
      '<aside class="tm-side"><div class="cc"><span class="cc-k">Not on a team yet?</span><p>Start with a tryout sign up and a coach will be in touch.</p><a class="btn btn-sm" href="tryouts.html">Tryouts</a></div><div class="cc lite"><span class="cc-k">Where the money goes</span><p>' + esc(C.donate.split('. ')[0]) + '. Uniforms and equipment for every team are coordinated by the club treasurer.</p></div></aside></div></section>';
  };

  P.about = function () {
    var byAge = AGES.map(function (a) {
      var seen = {}, list = [];
      D.teams.filter(function (t) { return t.age === a && t.coach; }).forEach(function (t) { if (!seen[t.coach]) { seen[t.coach] = 1; list.push({ name: t.coach, phone: t.phone, team: t.id }); } });
      D.otherCoaches.filter(function (c) { return c.age === a; }).forEach(function (c) { list.push(c); });
      return [a, list];
    });
    return pageHead('About', 'Clearwater Bullets', 'Founded September 30, 1994.') +
      '<section class="sec"><div class="wrap split"><div><div class="sh"><span class="tag">Who we are</span><h2>Our mission</h2></div><p class="big">' + esc(C.mission) + '</p><p>' + esc(C.teamsLine) + '</p></div>' +
      '<figure class="ab-ph"><img src="img/club-winter-wide.webp" alt="Clearwater Bullets players of all ages together on the outfield grass" width="1600" height="648" loading="lazy"></figure></div></section>' +
      '<section class="sec dark" id="field"><div class="wrap split"><div><div class="sh"><span class="tag">Our home field</span><h2>Eddie C. Moore, Clearwater</h2></div><p class="big">' + esc(C.field) + '</p><a class="btn" href="https://www.google.com/maps/search/?api=1&query=Eddie+C+Moore+Softball+Complex+Clearwater+FL" target="_blank" rel="noopener">Open in Maps</a></div>' +
      '<figure class="ab-ph"><img src="img/club-summer-wide.webp" alt="Every Clearwater Bullets team together on the field" width="1600" height="636" loading="lazy"></figure></div></section>' +
      '<section class="sec" id="board"><div class="wrap"><div class="sh"><span class="tag">Leadership</span><h2>Board of directors</h2></div><div class="bd-g">' + D.board.map(function (b) {
        return '<article class="bd">' + (b.photo ? '<span class="bd-ph"><img src="' + b.photo + '" alt="' + esc(b.name) + '" style="object-position:' + b.pos + '" loading="lazy"></span>' : '<span class="bd-ph ini"><span>' + initials(b.name) + '</span></span>') + '<div><span class="bd-r">' + esc(b.role) + '</span><h3>' + esc(b.name) + '</h3><p>' + esc(b.bio) + '</p></div></article>';
      }).join('') + '</div></div></section>' +
      '<section class="sec alt" id="coaches"><div class="wrap"><div class="sh"><span class="tag">Coaches</span><h2>Call a coach</h2></div><p class="lead">All our coaches are Level 2 background checked.</p><div class="co-g">' + byAge.map(function (g) {
        return '<div class="co"><h3>' + g[0] + '</h3><ul>' + g[1].map(function (c) { return '<li><span>' + (c.team ? '<a href="team.html?t=' + c.team + '">' + esc(c.name) + '</a>' : esc(c.name)) + '</span><a class="ph-l" href="' + tel(c.phone) + '">' + esc(c.phone) + '</a></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></div></section>' + partners() + donate();
  };

  P.photos = function () {
    return pageHead('Photos', 'Bullets in pictures', 'Tap a photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p, i) {
        return '<button class="gi' + (p.h > p.w ? ' tall' : p.w / p.h > 1.6 ? ' wide' : '') + '" type="button" data-i="' + i + '" style="aspect-ratio:' + p.w + '/' + p.h + '"><img src="' + p.src + '" alt="' + esc(p.cap) + '" loading="lazy"><span>' + esc(p.cap) + '</span></button>';
      }).join('') + '</div><div class="empty"><p>Photos here come from the club\'s own website. Team albums from each team\'s Facebook page can be added, one album per team.</p></div></div></section>' +
      '<section class="sec dark"><div class="wrap"><div class="sh"><span class="tag">Klinefelter 18U</span><h2>Player portraits</h2><a class="more" href="players.html">Players board</a></div><div class="strip">' + D.players.map(playerCard).join('') + '</div></div></section>';
  };

  P.news = function () {
    var one = qs.get('n') && D.news.filter(function (n) { return n.id === qs.get('n'); })[0];
    if (one) {
      var t = team(one.team);
      document.title = one.title + ' | Clearwater Bullets';
      return '<section class="ph"><div class="wrap"><a class="back" href="news.html">All news</a><span class="tag">' + esc(one.date) + '</span><h1 class="h-art">' + esc(one.title) + '</h1></div></section><section class="sec"><div class="wrap art">' + one.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
        '<div class="btns"><a class="btn btn-k" href="team.html?t=' + t.id + '">' + esc(t.name) + ' team page</a>' + (one.link ? '<a class="btn btn-ko" href="' + one.link[0] + '">' + one.link[1] + '</a>' : '') + '</div>' + smp('Story written for this sample site. The results in it are real and come from public USSSA pages and the club\'s roster flyer.') + '</div></section>';
    }
    return pageHead('News', 'From the field', 'Results and club updates.') + '<section class="sec"><div class="wrap"><div class="nw-g">' + D.news.map(newsCard).join('') + '</div>' + smp('Stories were written for this sample site. The results in them are real and come from public USSSA pages and the club\'s roster flyer.') + '</div></section>';
  };

  P.contact = function () {
    return pageHead('Contact', 'Get in touch', 'Ask about a team, a tryout or how to support the club.') +
      '<section class="sec"><div class="wrap tm"><div class="tm-main"><form class="fm" data-sample="message" novalidate><h2>Send us a message</h2>' + smp('This form is an example and sends nothing.') +
      '<div class="f2">' + field('Name', 'n', 'text', 1) + field('Email', 'e', 'email', 1) + '</div><label class="f"><span>What is it about?</span><select name="topic"><option>Joining a team</option><option>College recruiting</option><option>Donations and sponsors</option><option>Something else</option></select></label><label class="f"><span>Message</span><textarea name="m" rows="5" required></textarea></label>' +
      '<p class="err" hidden>Please add your name, email and a message.</p><button class="btn" type="submit">Send message</button></form>' +
      '<div class="dn-box" id="donate"><h2>Make a donation</h2><p>' + esc(C.donate) + '</p><p>Checks can be mailed to the club\'s PO Box. For other ways to give, call or email the club president.</p>' + smp('A live site can take donations online. No payment is taken here.') + '</div></div>' +
      '<aside class="tm-side"><div class="cc"><span class="cc-k">' + esc(C.contactRole) + '</span><strong>' + esc(C.contactName) + '</strong><a class="btn btn-sm" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="cc-e" href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '<div class="cc lite"><span class="cc-k">Mail</span><p>' + C.mail.join('<br>') + '</p></div><div class="cc lite"><span class="cc-k">Coaches by age group</span><p>Every coach\'s phone number is on the About page.</p><a class="btn btn-sm btn-k" href="about.html#coaches">Coach list</a></div></aside></div></section>';
  };

  /* ---------- render ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var mb = document.querySelector('.menu-btn'), dr = document.getElementById('drawer');
  mb.addEventListener('click', function () { var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; });

  /* players board filter */
  var filt = document.querySelector('.filt');
  if (filt) filt.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filt.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    var f = b.getAttribute('data-f');
    document.querySelectorAll('.pg .pc').forEach(function (c) { c.hidden = !(f === 'all' || (f === 'commit' ? c.hasAttribute('data-commit') : c.getAttribute('data-yr') === f)); });
  });

  /* tryout age info */
  var ai = document.getElementById('ageInfo');
  if (ai) document.querySelector('.pick').addEventListener('change', function (e) {
    var a = e.target.value, ts = D.teams.filter(function (t) { return t.age === a; });
    ai.innerHTML = '<strong>' + a + ' Bullets teams</strong><span>' + ts.map(function (t) { return esc(t.name); }).join(', ') + '</span>';
  });

  /* sample forms: validate, then confirm. Nothing is sent or stored. */
  document.querySelectorAll('form[data-sample]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = f.querySelector('.err');
      if (!f.checkValidity()) { err.hidden = false; var bad = f.querySelector(':invalid'); if (bad && bad.focus) bad.focus(); return; }
      var kind = f.getAttribute('data-sample'), who = (f.querySelector('[name=pf]') || f.querySelector('[name=n]') || {}).value || '';
      var msg = { tryout: 'In a live site, the coach for that age group would now get ' + esc(who) + '\'s details by email and text.', register: 'In a live site, ' + esc(who) + ' would now be on the team list and the parent would get a confirmation email.', message: 'In a live site, your message would now be in the club\'s inbox.' }[kind];
      var box = document.createElement('div'); box.className = 'done'; box.setAttribute('role', 'status');
      box.innerHTML = '<span class="tag">Sample site</span><h2>Nothing was sent</h2><p>' + msg + '</p><p>This is a sample built for Clearwater Bullets, so the form stops here.</p><a class="btn btn-k" href="index.html">Back to home</a>';
      f.replaceWith(box); box.scrollIntoView({ block: 'center' });
    });
  });

  /* lightbox */
  var gal = document.querySelector('.gal');
  if (gal) {
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<button class="lb-x" type="button" aria-label="Close photo">Close</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    var close = function () { lb.hidden = true; document.body.style.overflow = ''; };
    gal.addEventListener('click', function (e) {
      var b = e.target.closest('.gi'); if (!b) return; var p = D.photos[+b.getAttribute('data-i')];
      lb.querySelector('img').src = p.src; lb.querySelector('img').alt = p.cap; lb.querySelector('p').textContent = p.cap; lb.hidden = false; document.body.style.overflow = 'hidden';
    });
    lb.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
})();
