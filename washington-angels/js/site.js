/* Washington Angels Fastpitch sample site: renders every page from js/data.js. No network calls. */
(function () {
  var D = window.WA, page = document.body.getAttribute('data-page'), app = document.getElementById('app');
  var q = new URLSearchParams(location.search);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { var p = n.replace(/\(.*?\)/g, '').replace(/[^A-Za-z' -]/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function team(k) { return D.teams.filter(function (t) { return t.key === k || t.slug === k; })[0]; }
  function rows(t) { return t.roster.map(function (r) { var p = r.split('|'); return { num: p[0], name: p[1], grad: p[2], pos: p[3], team: t, slug: slug(p[1]) }; }); }
  function commitOf(name) { return D.commits.filter(function (c) { return c.name === name && c.year >= 2027; })[0]; }
  var hsPlayers = [];
  D.teams.forEach(function (t) { if (t.hs) hsPlayers = hsPlayers.concat(rows(t)); });
  var SAMPLE = '<span class="sample">Sample</span>';
  function halo() { return '<span class="halo" aria-hidden="true"></span>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'],
    ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact'], ['register.html', 'Register'], ['tryouts.html', 'Tryouts']];
  var NAVKEY = { team: 'teams.html', player: 'players.html' };

  function header() {
    var cur = NAVKEY[page] || (page + '.html');
    return '<header class="top"><div class="wrap">' +
      '<a class="brand" href="index.html"><img src="img/logo-white.png" alt="Washington Angels logo" width="76" height="76"><div><b>Washington<br>Angels</b><span>Fastpitch</span></div></a>' +
      '<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav">' + NAV.map(function (n) {
        return '<a href="' + n[0] + '" class="' + (n[0] === cur ? 'on ' : '') + (n[1] === 'Tryouts' ? 'cta' : '') + '">' + n[1] + '</a>';
      }).join('') + '</nav></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><div class="fl">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div class="fl"><a href="' + D.club.officialSite + '" rel="noopener">Official club site</a><a href="' + D.club.recruits + '" rel="noopener">SportsRecruits</a><a href="' + D.club.facebook + '" rel="noopener">Facebook</a></div>' +
      '<p>Sample site built for Washington Angels Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function ptitle(h, p, crumb) {
    return '<section class="ptitle"><div class="wrap">' + (crumb ? '<a class="crumb" href="' + crumb[0] + '">' + esc(crumb[1]) + '</a>' : '') +
      '<h1>' + h + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>';
  }
  function tags(keys, linkable) {
    if (keys.length === D.teams.length) return '<span class="tag">All six teams</span>';
    return keys.map(function (k) { var t = team(k); return linkable === false ? '<span class="tag">' + esc(t.name) + '</span>' : '<a class="tag" href="team.html?t=' + t.slug + '">' + esc(t.name) + '</a>'; }).join('');
  }
  function evRow(e, yr) {
    return '<div class="ev-row" data-teams="' + e.teams.join(' ') + '"><div class="d">' + esc(e.date) + '</div><div><h3>' + esc(e.name) + '</h3>' +
      '<div class="w">' + esc(e.where || 'Location to be announced') + '</div><div class="tg">' + (e.home ? '<span class="tag home">Home weekend</span>' : '') + tags(e.teams) + '</div></div></div>';
  }
  function teamCard(t) {
    var head = t.coaches.filter(function (c) { return c[1].indexOf('Recruiting Coordinator') !== 0; }).map(function (c) { return c[0]; }).join(', ');
    return '<a class="tcard" href="team.html?t=' + t.slug + '"><div class="age">' + t.age.replace('U', '') + '<small>UNDER</small></div><div class="tb"><h3>' + esc(t.name) + '</h3>' +
      '<p>' + esc(head) + '</p><p>' + t.roster.length + ' players, ' + esc(t.town) + '</p><span class="go">Roster and schedule</span></div></a>';
  }
  function staffCard(s) {
    return '<div class="sc"><div class="ph">' + (s.img ? '<img src="' + s.img + '" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 20%') + '">' : '<div class="big" aria-hidden="true">' + ini(s.name) + '</div>') +
      '</div><div class="tx"><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span>' + (s.note && page === 'coaches' ? '<em>' + esc(s.note) + '</em>' : '') + '</div></div>';
  }
  function commitCard(c, i) {
    return '<div class="cc" data-y="' + c.year + '" data-d="' + esc(c.div) + '"><div class="ini' + (i % 3 === 1 ? ' red' : '') + '" aria-hidden="true">' + ini(c.name) + '</div><div><b>' + esc(c.name) + '</b>' +
      '<span class="col">' + esc(c.college) + '</span><span class="meta">' + (c.div ? esc(c.div) + ' · ' : '') + 'Class of ' + c.year + '</span></div></div>';
  }
  function playerCard(p) {
    var c = commitOf(p.name);
    return '<a class="cc" href="player.html?p=' + p.slug + '" data-t="' + p.team.key + '" data-g="' + p.grad + '" data-s="' + esc((p.name + ' ' + p.pos).toLowerCase()) + '">' +
      '<div class="ini' + (p.team.age === '16U' ? ' red' : '') + '" aria-hidden="true">' + (p.num ? esc(p.num) : ini(p.name)) + '</div><div><b>' + esc(p.name) + '</b>' +
      '<span class="col">' + esc(p.pos) + '</span><span class="meta">Class of ' + p.grad + ' · ' + esc(p.team.name) + '</span>' + (c ? '<span class="badge">Committed: ' + esc(c.college) + '</span>' : '') + '</div></a>';
  }
  function countDiv(d) { return D.commits.filter(function (c) { return c.div === d; }).length; }
  function colleges() { var s = {}; D.commits.forEach(function (c) { s[c.college] = 1; }); return Object.keys(s).length; }

  /* ---------------- pages ---------------- */
  var P = {};

  P.index = function () {
    var c27 = D.commits.filter(function (c) { return c.year === 2027; });
    var d1 = D.commits.filter(function (c) { return c.div === 'NCAA DI'; });
    var hp = D.club.heroPhoto;
    return '<section class="hero' + (hp ? ' has-photo' : '') + '">' +
      (hp ? '<figure class="hero-photo"><img src="' + hp.src + '" alt="' + esc(hp.alt) + '" width="' + hp.w + '" height="' + hp.h + '"><figcaption>' + esc(hp.cap) + '</figcaption></figure>' : '') +
      ('<div class="hero-logo"><img src="img/logo-white.png" alt="Washington Angels Fastpitch logo" width="716" height="704"></div>') +
      '<div class="hero-band"><div class="wrap"><p class="kicker">West Richland, Washington</p>' +
      '<h1><em>Angels</em><span>Fastpitch</span></h1>' +
      '<p class="lead">Girls travel softball from the Tri-Cities. Six teams from 14U to 18U, and ' + D.commits.length + ' college commitments on the board since 2014.</p>' +
      '<div class="btns"><a class="btn" href="tryouts.html">Tryouts</a><a class="btn alt" href="teams.html">Our teams</a></div></div></div></section>' +

      '<section class="facts"><div class="wrap">' +
      '<div class="fact"><b>' + D.commits.length + '</b><span>college commitments, classes of 2014 to 2027</span></div>' +
      '<div class="fact"><b>' + d1.length + '</b><span>to NCAA Division I programs</span></div>' +
      '<div class="fact"><b>' + c27.length + '</b><span>committed in the class of 2027</span></div>' +
      '<div class="fact"><b>' + D.teams.length + '</b><span>teams this season, 14U to 18U</span></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap"><div class="head-row"><div>' + halo() + '<h2>Class of <i>2027</i></h2><p class="sub">' + c27.length + ' Angels in this class have already picked a college.</p></div><a class="more" href="commits.html">All ' + D.commits.length + ' commits</a></div>' +
      '<div class="cgrid">' + c27.slice(0, 6).map(commitCard).join('') + '</div>' +
      '<p class="src">From the club\'s public commit list on SportsRecruits.</p></div></section>' +

      '<section class="sec dark"><div class="wrap"><div class="head-row"><div>' + halo() + '<h2>Next <i>up</i></h2><p class="sub">Summer 2027 starts at home in Pasco, then heads to Oregon.</p></div><a class="more" href="schedule.html">Full schedule</a></div>' +
      '<div class="ev">' + D.upcoming.map(evRow).join('') + '</div></div></section>' +

      '<section class="sec mist"><div class="wrap"><div class="head-row"><div>' + halo() + '<h2>Six <i>teams</i></h2><p class="sub">Every roster, every coach, every weekend on the calendar.</p></div><a class="more" href="teams.html">All teams</a></div>' +
      '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head-row"><div>' + halo() + '<h2>The <i>staff</i></h2><p class="sub">Directors and coaches listed by the club.</p></div><a class="more" href="coaches.html">Meet the coaches</a></div>' +
      '<div class="srow">' + D.staff.filter(function (s) { return s.img; }).map(staffCard).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap two"><div>' + halo() + '<h2>Seen by <i>colleges</i></h2>' +
      '<p class="sub">Angels have committed to ' + colleges() + ' different colleges, including Arizona State, Oregon State, Montana and Hawaii. The schedule is built to keep it that way: PGF Nationals, IDT in Boulder, Triple Crown and fall showcases in Arizona, California and Texas.</p>' +
      '<a class="btn" href="players.html">Players board for coaches</a></div>' +
      '<div><ul class="list">' + d1.slice(0, 8).map(function (c) { return '<li><b>' + esc(c.college.replace('University of ', '').replace(' University', '')) + '</b>' + esc(c.name) + ', ' + c.year + '</li>'; }).join('') + '</ul>' +
      '<p class="src">NCAA Division I commitments, most recent first, as labelled on SportsRecruits.</p></div></div></section>';
  };

  P.teams = function () {
    return ptitle('Teams', 'Six Washington Angels teams are listed for the current season: two at 18U, two at 16U and two at 14U.') +
      '<section class="sec mist"><div class="wrap"><div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>' +
      '<p class="src">Teams, coaches and rosters as listed on the club\'s public SportsRecruits pages, December 2026.</p></div></section>' +
      '<section class="sec"><div class="wrap two"><div>' + halo() + '<h2>Want to <i>play?</i></h2><p class="sub">Tryout sign up takes about a minute.</p><a class="btn" href="tryouts.html">Tryout sign up</a></div>' +
      '<div>' + halo() + '<h2>College <i>coach?</i></h2><p class="sub">Every 16U and 18U player with class year and positions on one board.</p><a class="btn ghost" href="players.html">Players board</a></div></div></section>';
  };

  P.team = function () {
    var t = team(q.get('t')) || D.teams[0];
    var r = rows(t);
    var up = D.upcoming.filter(function (e) { return e.teams.indexOf(t.key) >= 0; });
    var past = D.season2026.filter(function (e) { return e.teams.indexOf(t.key) >= 0; });
    document.title = 'Washington Angels ' + t.name + ' | Roster and schedule';
    return ptitle(esc(t.name), esc(t.age + ' · ' + t.town + ' · ' + r.length + ' players'), ['teams.html', 'Teams']) +
      '<section class="sec"><div class="wrap two wide"><div>' + halo() + '<h2>Roster</h2>' +
      (t.hs ? '<p class="sub">Tap a name for her player page.</p>' : '<p class="sub">14U rosters show first name and last initial.</p>') +
      '<table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Class</th><th>Pos.</th></tr></thead><tbody>' +
      r.map(function (p) {
        var c = t.hs ? commitOf(p.name) : null;
        return '<tr><td class="n">' + esc(p.num || '') + '</td><td class="nm">' + (t.hs ? '<a href="player.html?p=' + p.slug + '">' + esc(p.name) + '</a>' : '<span class="nmx">' + esc(p.name) + '</span>') +
          (c ? '<span class="cm">Committed: ' + esc(c.college) + '</span>' : '') + '</td><td>' + esc(p.grad) + '</td><td class="p">' + esc(p.pos) + '</td></tr>';
      }).join('') + '</tbody></table><p class="src">Roster as listed on the team\'s public SportsRecruits page.</p></div>' +
      '<div><div class="card">' + '<h3>Coaches</h3><ul class="list">' + t.coaches.map(function (c) { return '<li><b>' + esc(c[0]) + '</b>' + esc(c[1]) + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:14px 0 0"><a class="more" href="coaches.html">Staff page</a></p></div>' +
      '<div class="card" style="margin-top:14px"><h3>Summer 2027</h3><div class="ev">' + up.map(function (e) { return '<div class="ev-row"><div class="d">' + esc(e.date.replace(', 2027', '')) + '</div><div><h3>' + esc(e.name) + '</h3><div class="w">' + esc(e.where) + '</div></div></div>'; }).join('') + '</div></div>' +
      '</div></div></section>' +
      '<section class="sec mist"><div class="wrap">' + halo() + '<h2>2026 <i>season</i></h2><p class="sub">' + past.length + ' events on this team\'s 2026 calendar.</p>' +
      '<div class="ev">' + past.map(function (e) { return '<div class="ev-row"><div class="d">' + esc(e.date) + '</div><div><h3>' + esc(e.name) + '</h3><div class="w">' + esc(e.where || 'Location not listed') + '</div>' + (e.home ? '<div class="tg"><span class="tag home">Home weekend</span></div>' : '') + '</div></div>'; }).join('') + '</div>' +
      '<p class="src">Event schedule as listed on the team\'s public SportsRecruits page.</p>' +
      '<div class="chips" style="margin-top:22px">' + D.teams.filter(function (x) { return x !== t; }).map(function (x) { return '<a class="chip" style="text-decoration:none" href="team.html?t=' + x.slug + '">' + esc(x.name) + '</a>'; }).join('') + '</div></div></section>';
  };

  P.players = function () {
    var grads = []; hsPlayers.forEach(function (p) { if (grads.indexOf(p.grad) < 0) grads.push(p.grad); }); grads.sort();
    return ptitle('Players', 'For college coaches: every 16U and 18U Angel, with class year, positions and commitment status. ' + hsPlayers.length + ' players.') +
      '<section class="sec mist"><div class="wrap">' +
      '<label class="sr" for="ps">Search players</label><input class="search" id="ps" type="search" placeholder="Search a name or position, like SS">' +
      '<div class="chips" id="pg"><button class="chip on" data-g="">All classes</button>' + grads.map(function (g) { return '<button class="chip" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
      '<div class="chips" id="pt"><button class="chip on" data-t="">All teams</button>' + D.teams.filter(function (t) { return t.hs; }).map(function (t) { return '<button class="chip" data-t="' + t.key + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      '<p class="note" id="pc"></p><div class="cgrid" id="plist">' + hsPlayers.slice().sort(function (a, b) { return a.grad - b.grad || a.name.localeCompare(b.name); }).map(playerCard).join('') + '</div>' +
      '<p class="src">Names, numbers, class years and positions as listed on the club\'s public SportsRecruits rosters. Commitments from the club\'s public commit list.</p>' +
      '<div class="card" style="margin-top:22px"><h3>What a full recruiting page looks like</h3><p>Each player page can carry measurables, academics, a short statement and coach references once the family adds them. See one filled in with sample details.</p><a class="btn ghost" href="player.html?p=sample">Sample player page</a></div>' +
      '</div></section>';
  };

  P.player = function () {
    var id = q.get('p') || 'sample';
    if (id === 'sample') return samplePlayer();
    var p = hsPlayers.filter(function (x) { return x.slug === id; })[0];
    if (!p) return samplePlayer();
    var c = commitOf(p.name), t = p.team;
    var up = D.upcoming.filter(function (e) { return e.teams.indexOf(t.key) >= 0; });
    document.title = p.name + ', class of ' + p.grad + ' | Washington Angels Fastpitch';
    return '<section class="ptitle"><div class="wrap"><a class="crumb" href="players.html">Players board</a><div class="pl-top"><div class="pl-num">' + (p.num ? esc(p.num) : ini(p.name)) + '</div><div><h1 style="font-size:clamp(46px,12vw,92px)">' + esc(p.name) + '</h1><p>Class of ' + p.grad + ' · ' + esc(p.pos) + '</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap">' +
      (c ? '<div class="commit-banner"><span>Committed</span><b>' + esc(c.college) + '</b>' + (c.div ? '<span style="margin-top:6px">' + esc(c.div) + '</span>' : '') + '</div>' : '') +
      '<div class="kv"><div><span>Class</span><b>' + p.grad + '</b></div><div><span>Jersey</span><b>' + (p.num ? '#' + esc(p.num) : 'Not listed') + '</b></div><div><span>Positions</span><b>' + esc(p.pos) + '</b></div><div><span>Team</span><b><a href="team.html?t=' + t.slug + '" style="color:inherit">' + esc(t.name) + '</a></b></div></div>' +
      '<div class="two" style="margin-top:26px"><div class="card"><h3>Coaches</h3><ul class="list">' + t.coaches.map(function (x) { return '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>'; }).join('') + '</ul>' +
      '<p class="note" style="margin:12px 0 0">College coaches: reach the staff through the <a href="contact.html">contact page</a>.</p></div>' +
      '<div class="card"><h3>See her play</h3><div class="ev">' + up.map(function (e) { return '<div class="ev-row"><div class="d">' + esc(e.date.replace(', 2027', '')) + '</div><div><h3>' + esc(e.name) + '</h3><div class="w">' + esc(e.where) + '</div></div></div>'; }).join('') + '</div>' +
      '<p style="margin:14px 0 0"><a class="more" href="team.html?t=' + t.slug + '">Full team calendar</a></p></div></div>' +
      '<p class="src">Shown here: only what the club\'s public roster lists. Measurables, academics and a personal statement appear once a family adds them. <a href="player.html?p=sample">See a sample page</a>.</p>' +
      '</div></section>';
  };
  function samplePlayer() {
    var s = D.samplePlayer;
    document.title = 'Sample player page | Washington Angels Fastpitch';
    return '<section class="ptitle"><div class="wrap"><a class="crumb" href="players.html">Players board</a><div class="pl-top"><div class="pl-num">' + s.num + '</div><div><h1 style="font-size:clamp(46px,12vw,92px)">Sample Player</h1><p>Class of ' + s.grad + ' · ' + s.pos + ' · Bats ' + s.bats + ', throws ' + s.throws + '</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><p class="note" style="margin-bottom:18px">' + SAMPLE + ' Everything on this page is made up to show what a filled in recruiting page holds. No real player is shown.</p>' +
      '<h2 style="font-size:44px">Measurables ' + SAMPLE + '</h2><div class="kv" style="margin:12px 0 26px">' + s.measurables.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
      '<div class="two"><div class="card"><h3>In her words ' + SAMPLE + '</h3><p>' + s.statement + '</p><h3 style="margin-top:14px">Academics ' + SAMPLE + '</h3><p style="margin:0">' + s.academics + '</p></div>' +
      '<div class="card"><h3>References ' + SAMPLE + '</h3><ul class="list">' + s.refs.map(function (r) { return '<li><b>' + r[0] + '</b>' + r[1] + '</li>'; }).join('') + '</ul>' +
      '<h3 style="margin-top:14px">Summer 2027</h3><ul class="list">' + D.upcoming.map(function (e) { return '<li><b>' + esc(e.date.replace(', 2027', '')) + '</b>' + esc(e.name) + ', ' + esc(e.where) + '</li>'; }).join('') + '</ul></div></div>' +
      '<p style="margin-top:22px"><a class="btn ghost" href="players.html">Back to the players board</a></p></div></section>';
  }

  P.commits = function () {
    var years = []; D.commits.forEach(function (c) { if (years.indexOf(c.year) < 0) years.push(c.year); });
    var divs = ['NCAA DI', 'NCAA DII', 'NCAA DIII', 'NAIA', 'NWAC'];
    var onRoster = D.commits.filter(function (c) { return c.year >= 2027 && hsPlayers.some(function (p) { return p.name === c.name; }); });
    return ptitle('Commits', D.commits.length + ' Washington Angels have committed to play college softball, classes of 2014 through 2027.') +
      '<section class="facts"><div class="wrap">' +
      '<div class="fact"><b>' + countDiv('NCAA DI') + '</b><span>NCAA Division I</span></div><div class="fact"><b>' + countDiv('NCAA DII') + '</b><span>NCAA Division II</span></div>' +
      '<div class="fact"><b>' + countDiv('NCAA DIII') + '</b><span>NCAA Division III</span></div><div class="fact"><b>' + colleges() + '</b><span>different colleges</span></div></div></section>' +
      '<section class="sec"><div class="wrap">' + halo() + '<h2>On this year\'s <i>rosters</i></h2><p class="sub">' + onRoster.length + ' committed players are on the current 18U teams.</p>' +
      '<div class="cgrid">' + onRoster.map(function (c, i) { var p = hsPlayers.filter(function (x) { return x.name === c.name; })[0]; return '<a class="cc" href="player.html?p=' + p.slug + '"><div class="ini' + (i % 3 === 1 ? ' red' : '') + '">' + ini(c.name) + '</div><div><b>' + esc(c.name) + '</b><span class="col">' + esc(c.college) + '</span><span class="meta">' + esc(c.div) + ' · ' + esc(p.team.name) + '</span></div></a>'; }).join('') + '</div></div></section>' +
      '<section class="sec mist"><div class="wrap">' + halo() + '<h2>Every <i>class</i></h2>' +
      '<div class="chips" id="cy"><button class="chip on" data-y="">All years</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
      '<div class="chips" id="cd"><button class="chip on" data-d="">All levels</button>' + divs.map(function (d) { return '<button class="chip" data-d="' + d + '">' + d.replace('NCAA ', '') + '</button>'; }).join('') + '</div>' +
      '<div id="clist">' + years.map(function (y) {
        var l = D.commits.filter(function (c) { return c.year === y; });
        return '<div class="yblock" data-y="' + y + '"><div class="yr">' + y + '<small><span class="yc">' + l.length + '</span> commits</small></div><div class="cgrid">' + l.map(commitCard).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="src">Names, colleges and levels as listed on the club\'s public <a href="' + D.club.commitsUrl + '" rel="noopener">SportsRecruits commit list</a>, read December 24, 2026. Player photos can be added to each card.</p></div></section>';
  };

  P.schedule = function () {
    var sp = D.club.schedulePhoto;
    return ptitle('Schedule', 'Where the Angels play. Summer 2027 is on the calendar, and the full 2026 season is below.') +
      '<section class="sec dark"><div class="wrap">' + halo() + '<h2>Summer <i>2027</i></h2><div class="ev">' + D.upcoming.map(evRow).join('') + '</div>' +
      '<p class="src">More 2027 dates get added as the club posts them.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="two"><div>' + halo() + '<h2>2026 <i>season</i></h2><p class="sub">' + D.season2026.length + ' events from June through November. Pick a team to see its weekends.</p>' +
      '<div class="chips" id="st"><button class="chip on" data-t="">All teams</button>' + D.teams.map(function (t) { return '<button class="chip" data-t="' + t.key + '">' + esc(t.name) + '</button>'; }).join('') + '</div></div>' +
      (sp ? '<figure class="mood"><img src="' + sp.src + '" alt="' + esc(sp.alt) + '" width="' + sp.w + '" height="' + sp.h + '" loading="lazy"><figcaption>' + esc(sp.cap) + '</figcaption></figure>' : '') + '</div>' +
      '<div class="ev" id="slist">' + D.season2026.map(evRow).join('') + '</div>' +
      '<p class="src">Events as listed on the six team pages on SportsRecruits. Results shown on this site are highlights: titles and top finishes get posted here after each weekend. The club has not published 2026 scores on the pages this sample was built from.</p></div></section>' +
      '<section class="sec mist"><div class="wrap two"><div>' + halo() + '<h2>National <i>stage</i></h2><p class="sub">Championship and showcase events on the club\'s calendar, year by year.</p>' +
      '<ul class="list">' + D.bigStage.map(function (b) { return '<li><b>' + b[0] + '</b>' + esc(b[1]) + '</li>'; }).join('') + '</ul></div>' +
      '<div>' + halo() + '<h2>Home <i>weekends</i></h2><p class="sub">Tri-Cities events that keep showing up on the Angels calendar.</p>' +
      '<ul class="list"><li><b>June</b>Kate Austin Memorial, Pasco and Richland</li><li><b>July</b>Sluggers and Dingers, Pasco and Richland</li><li><b>September</b>Border Battle, Tri-Cities</li><li><b>October</b>Fall Classic, Play in Pink and Best of the West</li></ul>' +
      '<p class="src">From the club\'s SportsRecruits event schedule, 2019 to 2026.</p></div></div></section>';
  };

  P.tryouts = function () {
    return ptitle('Tryouts', 'Sign up for a 14U, 16U or 18U tryout. It takes about a minute.') +
      '<section class="sec mist"><div class="wrap two wide"><div>' + halo() + '<h2>Sign <i>up</i></h2>' +
      '<form class="form" id="tryForm" novalidate>' +
      '<div><label>Pick a tryout ' + SAMPLE + '</label><div class="pick" id="tryPick">' + D.tryouts.map(function (t) { return '<button type="button" class="opt" data-id="' + t.id + '"><span><b>' + t.age + ' tryout</b><small>' + t.date + ', ' + t.time + '</small><small>' + t.where + '</small></span></button>'; }).join('') + '</div></div>' +
      '<div class="r2"><div><label for="tn">Player name</label><input id="tn" required autocomplete="off"></div><div><label for="tg">Grad year</label><select id="tg"><option value="">Choose</option><option>2027</option><option>2028</option><option>2029</option><option>2030</option><option>2031</option><option>2032</option><option>2033</option></select></div></div>' +
      '<div class="r2"><div><label for="tp">Positions</label><input id="tp" placeholder="P, SS, OF"></div><div><label for="tc">Current team</label><input id="tc"></div></div>' +
      '<div class="r2"><div><label for="tpn">Parent or guardian</label><input id="tpn" required></div><div><label for="tpe">Parent email</label><input id="tpe" type="email" required></div></div>' +
      '<div><label for="tx">Anything the coaches should know</label><textarea id="tx"></textarea></div>' +
      '<p class="err" id="tryErr" hidden></p><div><button class="btn" type="submit">Send tryout sign up</button></div></form><div id="tryDone"></div></div>' +
      '<div><div class="card"><h3>How it works</h3><ul class="list"><li><b>1</b>Pick the tryout for your age group.</li><li><b>2</b>Fill in the player and one parent.</li><li><b>3</b>The coach for that age group follows up with field and time.</li></ul></div>' +
      '<div class="card" style="margin-top:14px"><h3>What to bring</h3><p style="margin:0">Glove, bat, helmet, cleats, water and catcher\'s gear if you catch. Come ready to throw 15 minutes before the start.</p></div>' +
      '<p class="note" style="margin-top:14px">' + SAMPLE + ' Tryout dates, times and fields on this page are placeholders. The club sets the real ones.</p></div></div></section>';
  };

  P.register = function () {
    return ptitle('Register', 'Accept a roster spot and pick your extras in one pass. No more paper forms at the first practice.') +
      '<section class="sec mist"><div class="wrap two wide"><div>' + halo() + '<h2>Player <i>registration</i></h2>' +
      '<form class="form" id="regForm" novalidate>' +
      '<div><label>1. Team level ' + SAMPLE + '</label><div class="pick" id="regFee">' + D.fees.map(function (f) { return '<button type="button" class="opt" data-id="' + f.id + '" data-p="' + f.price + '"><span><b>' + f.label + '</b><small>Sample fee</small></span><span class="pr">$' + f.price.toLocaleString('en-US') + '</span></button>'; }).join('') + '</div></div>' +
      '<div><label>2. Add ons ' + SAMPLE + '</label><div class="pick" id="regX">' + D.extras.map(function (f) { return '<button type="button" class="opt" data-id="' + f.id + '" data-p="' + f.price + '" aria-pressed="false"><span><b>' + f.label + '</b><small>Tap to add or remove</small></span><span class="pr">$' + f.price.toLocaleString('en-US') + '</span></button>'; }).join('') + '</div></div>' +
      '<div class="total"><span>Total</span><b id="regTotal">$0</b></div>' +
      '<div><label>3. Player and parent</label></div>' +
      '<div class="r2"><div><label for="rn">Player name</label><input id="rn" required></div><div><label for="rg">Grad year</label><select id="rg"><option value="">Choose</option><option>2027</option><option>2028</option><option>2029</option><option>2030</option><option>2031</option><option>2032</option></select></div></div>' +
      '<div class="r2"><div><label for="rj">Jersey size</label><select id="rj"><option>Youth L</option><option>Adult S</option><option selected>Adult M</option><option>Adult L</option><option>Adult XL</option></select></div><div><label for="rnum">Number request</label><input id="rnum" inputmode="numeric" maxlength="2"></div></div>' +
      '<div class="r2"><div><label for="rp">Parent or guardian</label><input id="rp" required></div><div><label for="re">Parent email</label><input id="re" type="email" required></div></div>' +
      '<p class="err" id="regErr" hidden></p><div><button class="btn" type="submit">Submit registration</button></div>' +
      '<p class="note">This sample takes no payment and has no card fields. On a live site, families pay the club the way the club chooses.</p></form><div id="regDone"></div></div>' +
      '<div><div class="card"><h3>What the club gets</h3><ul class="list"><li><b>Rosters</b>Every registration lands in one list by team.</li><li><b>Sizes</b>Uniform sizes and number requests in one export.</li><li><b>Balances</b>Who has paid and who has not, by family.</li></ul></div>' +
      '<p class="note" style="margin-top:14px">' + SAMPLE + ' Fees and add ons here are made up. The club does not publish fees on the pages this sample was built from.</p></div></div></section>';
  };

  P.coaches = function () {
    var dir = D.staff.filter(function (s) { return s.group === 'dir'; }), co = D.staff.filter(function (s) { return s.group === 'coach'; });
    return ptitle('Coaches', 'The directors and coaches behind six Washington Angels teams.') +
      '<section class="sec"><div class="wrap two wide"><div>' + halo() + '<h2>About the <i>Angels</i></h2>' +
      '<p>Washington Angels Fastpitch is a girls travel softball club based in West Richland, in the Tri-Cities of Eastern Washington. This season the club lists six teams: two at 18U, two at 16U and two at 14U.</p>' +
      '<p>The club\'s commit list runs from the class of 2014 to the class of 2027: ' + D.commits.length + ' players at ' + colleges() + ' colleges, including ' + countDiv('NCAA DI') + ' at the NCAA Division I level. Programs on that list include Arizona State, Oregon State, Montana, Hawaii, Fordham, Grand Canyon and North Dakota.</p>' +
      '<p>Angels teams play a home slate in Pasco, Richland and Kennewick and travel for the big weeks: PGF Nationals in Huntington Beach, IDT in Boulder, Triple Crown events and fall showcases across the West.</p></div>' +
      '<div class="card"><h3>College connections</h3><p>On SportsRecruits the club shows ' + D.connections.total + ' college programs its staff has connected with: ' + D.connections.d1 + ' NCAA Division I, ' + D.connections.d2 + ' Division II, ' + D.connections.d3 + ' Division III and ' + D.connections.other + ' others.</p>' +
      '<a class="more" href="commits.html">See the commit list</a></div></div></section>' +
      '<section class="sec mist"><div class="wrap">' + halo() + '<h2>Directors</h2><div class="sgrid" style="margin-top:16px">' + dir.map(staffCard).join('') + '</div>' +
      '<div style="height:34px"></div>' + halo() + '<h2>Coaches</h2><div class="sgrid" style="margin-top:16px">' + co.map(staffCard).join('') + '</div>' +
      '<p class="src">Names, roles and portraits as listed in the Staff section of the club\'s public SportsRecruits page.</p></div></section>' +
      '<section class="sec dark"><div class="wrap">' + halo() + '<h2>Where we\'ve <i>played</i></h2><p class="sub">' + D.states.length + ' states on the club\'s event schedule since 2016.</p><div class="pills">' + D.states.map(function (s) { return '<span class="pill">' + s + '</span>'; }).join('') + '</div></div></section>';
  };

  P.photos = function () {
    var st = D.staff.filter(function (s) { return s.img; });
    var ph = D.club.photos || [];
    return ptitle('Photos', 'Game days, team pictures and the people in the dugout.') +
      (ph.length ? '<section class="sec"><div class="wrap">' + halo() + '<h2>The <i>Angels</i></h2><p class="sub">Tap a picture to open it.</p><div class="tphotos pgal">' + ph.map(function (p) { return '<button style="--r:' + (p.w / p.h).toFixed(3) + '" data-src="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" alt="' + esc(p.alt) + '" width="' + p.w + '" height="' + p.h + '"><span>' + esc(p.cap) + '</span></button>'; }).join('') + '</div><p class="src">From the <a href="' + D.club.facebook + '" rel="noopener">club\'s Facebook page</a>.</p></div></section>' : '') +
      '<section class="sec mist"><div class="wrap">' + halo() + '<h2>The <i>staff</i></h2><p class="sub">Tap a picture to open it.</p><div class="pgrid">' +
      st.map(function (s) { return '<button data-src="' + s.img + '" data-cap="' + esc(s.name + ', ' + s.role) + '"><img src="' + s.img + '" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 20%') + '"><span>' + esc(s.name) + '</span></button>'; }).join('') +
      '<button data-src="img/logo-white.png" data-cap="Washington Angels Fastpitch logo" style="background:#fff;border:1px solid var(--line)"><img src="img/logo-white.png" alt="Washington Angels logo" style="object-fit:contain;padding:14px"></button>' +
      '</div><p class="src">Portraits from the club\'s public SportsRecruits staff list.' + (ph.length ? '' : ' Team and game day albums are added here by season.') + '</p></div></section>' +
      '<div class="lb" id="lb" role="dialog" aria-label="Photo"><button id="lbx">Close</button><img id="lbi" alt=""><p id="lbc"></p></div>';
  };

  P.news = function () {
    var c27 = D.commits.filter(function (c) { return c.year === 2027; });
    var fall = D.season2026.filter(function (e) { return /Oct|Nov/.test(e.date) && !e.home; });
    var n = [
      { when: 'Class of 2027', h: c27.length + ' Angels committed and counting',
        p: 'The 2027 class has ' + c27.length + ' college commitments so far. Jordan Brannon is headed to North Dakota, and four Angels have picked Western Washington: Orian Hagen, Kenzie Hofstad, Neve Jimenez and, one class ahead, Emmalee Mohr.', l: ['commits.html', 'See every commit'] },
      { when: 'Summer 2027', h: 'Season opens at the Kate Austin Memorial',
        p: 'All six teams start the summer at home, June 12 and 13 in Pasco. The next weekend five teams travel to the Valley Invite in Hillsboro, Oregon.', l: ['schedule.html', 'Full schedule'] },
      { when: 'Fall 2026', h: 'A fall on the road',
        p: 'After home weekends at the Fall Classic and Play in Pink, Angels teams played ' + fall.map(function (e) { return e.where; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).join('; ') + '.', l: ['schedule.html', '2026 season'] },
      { when: 'Summer 2026', h: 'Four teams at PGF Nationals',
        p: '18G Benson/Jager and 16U Benson/Hammond had Week 1 in Huntington Beach on the calendar, with 16G Gold and 14G Benson/Sitsler in Week 2.', l: ['teams.html', 'Meet the teams'] }
    ];
    return ptitle('News', 'What is happening around the club.') + '<section class="sec mist"><div class="wrap"><div class="ngrid">' +
      n.map(function (x) { return '<article class="news"><span class="when">' + x.when + '</span><h3>' + esc(x.h) + '</h3><p>' + esc(x.p) + '</p><a class="more" href="' + x.l[0] + '">' + x.l[1] + '</a></article>'; }).join('') +
      '</div><p class="src">These posts were written for this sample from the club\'s public rosters, commit list and event schedule. The club would post its own news here.</p></div></section>';
  };

  P.contact = function () {
    return ptitle('Contact', 'Questions about tryouts, teams or recruiting. A message here goes to the club directors.') +
      '<section class="sec mist"><div class="wrap two wide"><div>' + halo() + '<h2>Send a <i>message</i></h2>' +
      '<form class="form" id="conForm" novalidate><div class="r2"><div><label for="cn">Your name</label><input id="cn" required></div><div><label for="ce">Email</label><input id="ce" type="email" required></div></div>' +
      '<div><label for="cw">I am a</label><select id="cw"><option>Parent or player</option><option>College coach</option><option>Tournament director</option><option>Sponsor</option></select></div>' +
      '<div><label for="cm">Message</label><textarea id="cm" required></textarea></div><p class="err" id="conErr" hidden></p><div><button class="btn" type="submit">Send message</button></div></form><div id="conDone"></div></div>' +
      '<div><div class="card"><h3>The club</h3><ul class="list"><li><b>Home</b>West Richland, Washington</li><li><b>Plays in</b>Pasco, Richland and Kennewick</li><li><b>Ages</b>14U, 16U and 18U</li><li><b>Directors</b>Robert Benson and Dan Barcomb</li></ul></div>' +
      '<div class="card" style="margin-top:14px"><h3>Elsewhere</h3><p><a class="more" href="' + D.club.officialSite + '" rel="noopener">Official club site</a></p><p><a class="more" href="' + D.club.recruits + '" rel="noopener">Club page on SportsRecruits</a></p><p style="margin:0"><a class="more" href="' + D.club.facebook + '" rel="noopener">Facebook</a></p></div></div></div></section>';
  };

  /* ---------------- render ---------------- */
  var body = (P[page] || P.index)();
  app.innerHTML = header() + '<main>' + body + '</main>' + footer();

  var mb = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; });

  function chipGroup(id, fn) {
    var g = document.getElementById(id); if (!g) return;
    g.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; g.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); fn(); });
  }
  function val(id, a) { var b = document.querySelector('#' + id + ' .chip.on'); return b ? b.getAttribute(a) : ''; }

  if (page === 'players') {
    var ps = document.getElementById('ps');
    var f = function () {
      var g = val('pg', 'data-g'), t = val('pt', 'data-t'), s = ps.value.trim().toLowerCase(), n = 0;
      document.querySelectorAll('#plist .cc').forEach(function (c) {
        var ok = (!g || c.getAttribute('data-g') === g) && (!t || c.getAttribute('data-t') === t) && (!s || c.getAttribute('data-s').indexOf(s) >= 0);
        c.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      document.getElementById('pc').textContent = n + (n === 1 ? ' player' : ' players');
    };
    chipGroup('pg', f); chipGroup('pt', f); ps.addEventListener('input', f); f();
  }
  if (page === 'commits') {
    var cf = function () {
      var y = val('cy', 'data-y'), d = val('cd', 'data-d');
      document.querySelectorAll('#clist .yblock').forEach(function (b) {
        var n = 0;
        b.querySelectorAll('.cc').forEach(function (c) { var ok = (!d || c.getAttribute('data-d') === d); c.style.display = ok ? '' : 'none'; if (ok) n++; });
        b.querySelector('.yc').textContent = n;
        b.style.display = ((!y || b.getAttribute('data-y') === y) && n) ? '' : 'none';
      });
    };
    chipGroup('cy', cf); chipGroup('cd', cf);
  }
  if (page === 'schedule') {
    chipGroup('st', function () {
      var t = val('st', 'data-t');
      document.querySelectorAll('#slist .ev-row').forEach(function (r) { r.style.display = (!t || r.getAttribute('data-teams').split(' ').indexOf(t) >= 0) ? '' : 'none'; });
    });
  }
  if (page === 'photos') {
    var lb = document.getElementById('lb');
    document.querySelectorAll('.pgrid button, .pgal button').forEach(function (b) {
      b.addEventListener('click', function () { document.getElementById('lbi').src = b.getAttribute('data-src'); document.getElementById('lbi').alt = b.getAttribute('data-cap'); document.getElementById('lbc').textContent = b.getAttribute('data-cap'); lb.classList.add('open'); });
    });
    var close = function () { lb.classList.remove('open'); };
    document.getElementById('lbx').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* Sample forms: nothing is sent anywhere. */
  function need(ids) { for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (!el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim()))) { el.focus(); return el; } } return null; }
  function done(formId, doneId, title, lines) {
    var f = document.getElementById(formId); f.hidden = true;
    var d = document.getElementById(doneId);
    d.innerHTML = '<div class="done"><h3>' + esc(title) + '</h3>' + lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p style="margin:0"><b>This is a sample site, so nothing was sent or saved.</b></p></div>';
    d.scrollIntoView({ block: 'center' });
  }
  function fail(id, msg) { var e = document.getElementById(id); e.textContent = msg; e.hidden = false; }

  if (page === 'tryouts') {
    var pick = null;
    document.getElementById('tryPick').addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; pick = b.getAttribute('data-id'); this.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('on', o === b); }); });
    document.getElementById('tryForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!pick) return fail('tryErr', 'Pick a tryout first.');
      if (need(['tn', 'tpn', 'tpe'])) return fail('tryErr', 'Please fill in the player name, a parent name and a valid parent email.');
      var t = D.tryouts.filter(function (x) { return x.id === pick; })[0];
      done('tryForm', 'tryDone', 'You are on the list', [document.getElementById('tn').value.trim() + ' is signed up for the ' + t.age + ' tryout, ' + t.date + ', ' + t.time + '.']);
    });
  }
  if (page === 'register') {
    var fee = null, xs = {};
    var tot = function () { var s = fee ? +fee.getAttribute('data-p') : 0; Object.keys(xs).forEach(function (k) { s += xs[k]; }); document.getElementById('regTotal').textContent = '$' + s.toLocaleString('en-US'); return s; };
    document.getElementById('regFee').addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; fee = b; this.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('on', o === b); }); tot(); });
    document.getElementById('regX').addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; var on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); if (on) xs[b.getAttribute('data-id')] = +b.getAttribute('data-p'); else delete xs[b.getAttribute('data-id')]; tot(); });
    document.getElementById('regForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!fee) return fail('regErr', 'Pick a team level first.');
      if (need(['rn', 'rp', 're'])) return fail('regErr', 'Please fill in the player name, a parent name and a valid parent email.');
      done('regForm', 'regDone', 'Registration received', [document.getElementById('rn').value.trim() + ' is registered for the ' + fee.querySelector('b').textContent + '. Sample total: $' + tot().toLocaleString('en-US') + '. No payment was taken.']);
    });
  }
  if (page === 'contact') {
    document.getElementById('conForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (need(['cn', 'ce', 'cm'])) return fail('conErr', 'Please add your name, a valid email and a message.');
      done('conForm', 'conDone', 'Thanks, ' + document.getElementById('cn').value.trim().split(' ')[0], ['On a live site your message would go straight to the club directors.']);
    });
  }
})();
