/* South Texas Sliders sample site. Plain JS, no build step. data.js and gen.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SLIDERS, G = window.SLIDERS_GEN, C = D.club;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function slug(n) { return n.toLowerCase().replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(n) { var a = n.replace(/"[^"]*"/g, '').replace(/[^A-Za-z' -]/g, '').trim().split(/\s+/); return ((a[0] || '')[0] || '') + ((a.length > 1 ? a[a.length - 1] : '')[0] || ''); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function pic(f, alt, cls, pos, ratio, zoom) {
    return '<div class="pic ' + (cls || '') + '"' + (ratio ? ' style="aspect-ratio:' + ratio + '"' : '') + (zoom ? ' data-full="img/' + f + '.webp" data-cap="' + esc(alt) + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="img/' + f + '.webp" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function photo(f) { for (var i = 0; i < D.photos.length; i++) if (D.photos[i].f === f) return D.photos[i]; return null; }
  /* Team photos keep their own shape so nobody is cropped out. Everything else sits in a 3 by 2 box. */
  function shape(f) { var p = photo(f); return p && p.team ? p.w + '/' + p.h : '3/2'; }
  /* The club mark is a slider leaving a trail of baseballs. This draws that trail. */
  function trail(cls) {
    var pts = [[8, 46, 3], [30, 38, 4], [56, 31, 5], [86, 26, 6.5], [121, 24, 8], [161, 26, 10], [206, 33, 12.5], [257, 47, 16]];
    var s = '<svg class="trail ' + (cls || '') + '" viewBox="0 0 284 70" aria-hidden="true">';
    pts.forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>';
      if (p[2] >= 8) s += '<path d="M' + (p[0] - p[2] * .62) + ' ' + (p[1] - p[2] * .7) + 'q' + (p[2] * .5) + ' ' + (p[2] * .7) + ' 0 ' + (p[2] * 1.4) + 'M' + (p[0] + p[2] * .62) + ' ' + (p[1] - p[2] * .7) + 'q' + (-p[2] * .5) + ' ' + (p[2] * .7) + ' 0 ' + (p[2] * 1.4) + '"/>';
    });
    return s + '</svg>';
  }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function team(id) { for (var i = 0; i < G.teams.length; i++) if (G.teams[i].id === id) return G.teams[i]; return null; }
  function avatar(n, photoFile) { return photoFile ? '<span class="av ph"><img src="img/alumni/' + photoFile + '" alt="' + esc(n) + '" loading="lazy"></span>' : '<span class="av" aria-hidden="true">' + esc(initials(n)) + '</span>'; }

  var NAV = [['teams.html', 'Teams', 'teams team'], ['players.html', 'Players', 'players player'], ['commits.html', 'Alumni', 'commits'], ['schedule.html', 'Schedule', 'schedule'], ['tryouts.html', 'Tryouts', 'tryouts'], ['invitational.html', 'Invitational', 'invitational'], ['about.html', 'About', 'about'], ['news.html', 'News', 'news'], ['photos.html', 'Photos', 'photos'], ['contact.html', 'Contact', 'contact']];

  function header() {
    var links = NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2].split(' ').indexOf(page) > -1 ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    return '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="wrap hd-in">' +
      '<a class="logo" href="index.html" aria-label="South Texas Sliders home"><img src="img/logo.png" alt="South Texas Sliders" width="400" height="256"></a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links + '<a class="nav-reg" href="register.html">Register</a></nav>' +
      '<a class="btn btn-o hd-cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div></header>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft-in">' +
      '<img class="ft-logo" src="img/logo.png" alt="South Texas Sliders" width="400" height="256" loading="lazy">' +
      '<div class="ft-col"><p><b>South Texas Sliders Baseball</b><br>' + esc(C.mail[1]) + ', ' + esc(C.mail[2]) + ', ' + esc(C.mail[3]) + '</p><p><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<div class="ft-links"><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="commits.html">Alumni</a><a href="contact.html">Contact</a><a href="' + C.facebook + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.x + '" rel="noopener" target="_blank">X</a></div>' +
      '</div><div class="wrap ft-note"><p>Sample site built for South Texas Sliders by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(kicker, title, sub, extra) {
    return '<section class="ph"><div class="wrap ph-in">' + eyebrow(kicker) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph-sub">' + sub + '</p>' : '') + (extra || '') + '</div>' + trail('ph-trail') + '</section>';
  }
  function okBox(title, lines) {
    return '<div class="ok" role="status" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6.5 12.5l3.6 3.6 7.4-8"/></svg><h3>' + title + '</h3>' + lines.map(function (l) { return l ? '<p>' + l + '</p>' : ''; }).join('') + '<p class="ok-note">This is a sample site. Nothing was sent and nothing was saved.</p></div>';
  }
  function field(label, name, type, req, extra) {
    return '<label class="fld"><span>' + label + (req ? '' : ' <i>optional</i>') + '</span><input name="' + name + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></label>';
  }
  function select(label, name, opts, req) {
    return '<label class="fld"><span>' + label + '</span><select name="' + name + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>';
  }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var d1 = {}, n1 = 0; G.levels[0].schools.forEach(function (s) { s.p.forEach(function (p) { if (!d1[p[0]]) { d1[p[0]] = 1; n1++; } }); });
    var c27 = G.classes[0];
    var showTeams = G.teams.filter(function (t) { return t.rec; });
    var h = '<section class="hero"><div class="hero-pic">' + pic('fb/team-high-school-hankersley-field', 'South Texas Sliders high school players in orange lined up at Hankersley Baseball Field', '', '50% 45%').replace(' loading="lazy"', '') + '</div>' +
      '<div class="hero-txt"><div class="hero-in">' + eyebrow('Established 2003 | San Antonio, Texas') +
      '<h1>South Texas <em>Sliders</em></h1>' +
      '<p class="hero-sub">Select baseball from 8U through 18U, with teams and tryouts in San Antonio, Boerne, Houston and the Rio Grande Valley.</p>' +
      '<div class="hero-cta"><a class="btn btn-o" href="tryouts.html">Tryout information</a><a class="btn btn-w" href="teams.html">See the teams</a></div></div>' + trail('hero-trail') + '</div></section>';

    h += '<section class="proof"><div class="wrap proof-in">' +
      '<a href="about.html#titles"><b>8</b><span>Premier Baseball national championships</span></a>' +
      '<a href="commits.html#pro"><b>' + G.mlb.length + '</b><span>names on the club\'s MLB draft picks list</span></a>' +
      '<a href="commits.html#colleges"><b>' + n1 + '</b><span>players on the Division I commitments list</span></a>' +
      '<a href="about.html"><b>2003</b><span>the year the program started</span></a>' +
      '</div></section>';

    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd">' + eyebrow('Champions') + '<h2>Recent hardware</h2><a class="more" href="photos.html">Photos</a></div><div class="band duo">' +
      [['fb/team-11u-fall-league-champions', '11U, 2026', 'San Antonio Fall League end of season champions.'], ['fb/team-2025-houston-super-regional-champions', 'Houston, 2025', 'Houston Super Regional NIT champions.']].map(function (x) { return '<div class="band-i">' + pic(x[0], photo(x[0]).cap, '', '', shape(x[0]), true) + '<p><b>' + x[1] + '</b>' + x[2] + '</p></div>'; }).join('') + '</div><p class="fine">Photos from the club\'s Facebook page.</p></div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-hd">' + eyebrow('2026 summer') + '<h2>High school teams</h2><a class="more" href="teams.html">All teams</a></div><div class="tgrid">' +
      G.teams.map(teamCard).join('') + '</div><p class="fine">Records are 2026 summer results on the Five Tool circuit. Results shown are highlights.</p></div></section>';

    h += '<section class="sec navy"><div class="wrap pro"><div class="pro-txt">' + eyebrow('Sliders in pro ball') + '<h2>Two first round picks. One long list.</h2>' +
      '<p>Jordan Westburg went 30th overall to the Baltimore Orioles. Forrest Whitley went 17th overall to the Houston Astros. Tres Barrera was called up by the Washington Nationals in September 2019. The club lists ' + G.mlb.length + ' Sliders who were drafted or signed.</p>' +
      '<a class="btn btn-o" href="commits.html#pro">See every pick</a></div><ol class="picks">' +
      [['Jordan Westburg', 'Baltimore Orioles', '1st round, 30th overall'], ['Forrest Whitley', 'Houston Astros', '1st round, 17th overall'], ['Rob Zastryzny', 'Chicago Cubs', '2nd round'], ['Jon Duplantier', 'Arizona Diamondbacks', '3rd round'], ['Logan Verrett', 'New York Mets', '3rd round']].map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span><i>' + p[2] + '</i></li>'; }).join('') + '</ol></div></section>';

    h += '<section class="sec"><div class="wrap two"><div>' + eyebrow('Class of 2027') + '<h2>Committed</h2><p class="lead">The newest names on a list that goes back to the class of 2004.</p><a class="btn btn-n" href="commits.html">Alumni and commitments</a></div><div class="ccards">' +
      c27.p.map(function (p) { return commitCard(p[0], p[1], '2027'); }).join('') + '</div></div></section>';

    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd">' + eyebrow('From the archive') + '<h2>Banner summers</h2><a class="more" href="photos.html">Photos</a></div><div class="band">' +
      [['fb/team-premier-junior-champions', { t: 'Junior Champions', d: 'Premier Baseball Junior Champions, Joplin, Missouri.' }], ['champs-2019', D.finishes[2]], ['lynch-2019', D.finishes[4]]].map(function (x) { var f = x[1]; return '<div class="band-i">' + pic(x[0], photo(x[0]).cap, '', '', shape(x[0]), true) + '<p><b>' + esc(f.t) + '</b>' + esc(f.d) + '</p></div>'; }).join('') + '</div></div></section>';

    h += '<section class="sec"><div class="wrap two try"><div>' + eyebrow('Become a Slider') + '<h2>Tryouts in four parts of Texas</h2><p class="lead">High school tryouts at Trinity University in San Antonio, Rice University in Houston and San Juan Municipal Ballpark in the Valley. Youth tryouts in Boerne and San Antonio.</p><div class="hero-cta"><a class="btn btn-o" href="tryouts.html">Sign up for a tryout</a><a class="btn btn-n" href="register.html">Register a player</a></div></div>' +
      pic('fb/team-youth-two-squads', photo('fb/team-youth-two-squads').cap, 'try-pic', '', shape('fb/team-youth-two-squads'), true) + '</div></section>';

    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd">' + eyebrow('News') + '<h2>Latest</h2><a class="more" href="news.html">All news</a></div><div class="ngrid">' + D.news.filter(function (n) { return n.home !== false; }).slice(0, 3).map(newsCard).join('') + '</div></div></section>';

    h += '<section class="aff"><div class="wrap"><p>Sponsors and affiliates</p><ul>' + D.affiliates.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul></div></section>';
    return h;
  };
  function teamCard(t) {
    var hc = t.coaches.length ? t.coaches[0][1] : '';
    return '<a class="tcard" href="team.html?id=' + t.id + '"><span class="tcard-age">' + t.age + '</span><h3>' + esc(t.name.replace(t.age + ' ', '')) + '</h3><p>' + (hc ? 'Coach ' + esc(hc) : '') + '</p>' + (t.rec ? '<b class="rec">' + t.rec + '</b>' : '<b class="rec none">' + t.roster.length + ' players</b>') + '</a>';
  }
  function commitCard(n, col, y, ph) {
    return '<div class="ccard">' + avatar(n, ph) + '<div><b>' + esc(n) + '</b><span>' + esc(col) + '</span>' + (y ? '<i>Class of ' + y + '</i>' : '') + '</div></div>';
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html#' + n.id + '">' + (n.photo ? pic(n.photo, n.title, '', photo(n.photo).pos, shape(n.photo)) : '<div class="ncard-blank">' + trail() + '</div>') + '<div class="ncard-b"><i>' + (n.date ? longDate(n.date).split(', ').slice(1).join(', ') : 'Sample post. ' + n.src) + '</i><h3>' + esc(n.title) + '</h3></div></a>';
  }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    var h = hero('2026 summer', 'Teams', 'Sliders high school teams that played the 2026 Five Tool summer circuit, 15U through 18U. Youth and middle school teams play out of San Antonio, Boerne and Houston.');
    h += '<section class="sec"><div class="wrap"><div class="sec-hd"><h2>High school</h2></div><div class="tgrid">' + G.teams.map(teamCard).join('') + '</div><p class="fine">Team names, coaches, rosters and records are from each team\'s public Five Tool page for the 2026 summer. Results shown are highlights.</p></div></section>';
    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd"><h2>Youth and middle school</h2></div><p class="lead narrow">8U through 14U, with tryouts in Boerne, San Antonio, Houston and the Rio Grande Valley. These are the teams on the club\'s posted spring and summer schedule page.</p><div class="band duo yband">' +
      ['fb/team-11u-fall-league-champions', 'fb/team-youth-two-squads'].map(function (f) { return '<figure>' + pic(f, photo(f).cap, '', '', shape(f), true) + '<figcaption>' + esc(photo(f).cap) + '</figcaption></figure>'; }).join('') + '</div><div class="ygrid">' +
      D.youth.map(function (y) { return '<div class="ycard"><b>' + y.n + '</b><span>' + y.c + '</span></div>'; }).join('') + '</div><p class="fine">Team list as posted by the club for 2025. The club posted its 12U Kitchens roster for spring 2027 on Facebook on December 17, 2026. Rosters for 14U and younger are not shown on this site.</p><div class="hero-cta"><a class="btn btn-o" href="tryouts.html">Youth tryouts</a></div></div></section>';
    return h;
  };
  P.team = function () {
    var t = team(qs('id')) || G.teams[0];
    document.title = t.name + ' | South Texas Sliders';
    var h = '<section class="ph th"><div class="wrap ph-in"><a class="back" href="teams.html">All teams</a><div class="th-row"><span class="th-age">' + t.age + '</span><div><h1>' + esc(t.name.replace(t.age + ' ', '')) + '</h1><p class="ph-sub">South Texas Sliders ' + t.age + ', 2026 summer</p></div></div>' +
      '<div class="th-facts">' + (t.rec ? '<div><b>' + t.rec + '</b><span>2026 Five Tool summer</span></div>' : '') + '<div><b>' + t.roster.length + '</b><span>players listed</span></div>' + t.coaches.map(function (c) { return '<div><b class="sm">' + esc(c[1]) + '</b><span>' + c[0] + '</span></div>'; }).join('') + '</div></div>' + trail('ph-trail') + '</section>';
    h += '<section class="sec"><div class="wrap"><div class="sec-hd"><h2>Roster</h2></div><div class="tbl-wrap"><table class="tbl roster"><thead><tr><th>No.</th><th>Player</th><th>Class</th><th>Pos</th><th>College</th></tr></thead><tbody>' +
      t.roster.map(function (r) { return '<tr><td class="num">' + esc(r[0]) + '</td><td><a href="player.html?id=' + slug(r[1]) + '">' + esc(r[1]) + '</a>' + (r[4] ? '<span class="tag m">' + esc(r[4]) + '</span>' : '') + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td><td>' + (r[4] ? '<span class="tag">' + esc(r[4]) + '</span>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">Roster as listed on the team\'s public Five Tool page. Commitments are from the club\'s own list and Five Tool.</p></div></section>';
    if (t.events.length) {
      h += '<section class="sec alt"><div class="wrap"><div class="sec-hd"><h2>2026 summer highlights</h2></div><ul class="evs">' + t.events.map(function (e) { return '<li>' + tile(e[0]) + '<div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + ' division</span></div><strong>' + e[3] + '</strong></li>'; }).join('') + '</ul><p class="fine">Win, loss and tie records by event from Five Tool. Results shown are highlights.</p></div></section>';
    }
    return h;
  };

  /* ---------- PLAYERS ---------- */
  function playerList() {
    var out = []; Object.keys(G.players).forEach(function (k) { var p = G.players[k]; out.push({ id: k, n: p.n, y: p.y, pos: p.pos, col: p.col, t: p.t }); });
    out.sort(function (a, b) { return (a.y || '9999').localeCompare(b.y || '9999') || a.n.split(' ').slice(-1)[0].localeCompare(b.n.split(' ').slice(-1)[0]); });
    return out;
  }
  function posGroup(p) { if (/HP|^P$/.test(p)) return 'Pitchers'; if (p === 'C') return 'Catchers'; if (/OF|CF|LF|RF/.test(p)) return 'Outfielders'; if (/1B|2B|3B|SS|MIF|IF/.test(p)) return 'Infielders'; return 'Utility'; }
  P.players = function () {
    var h = hero('For college coaches', 'Players board', 'Every player on a Sliders high school roster, by graduating class. Tap a name for the player page.');
    h += '<section class="sec"><div class="wrap"><div class="filters" id="pf"><div class="chips" data-k="y"><button class="chip on" data-v="">All classes</button><button class="chip" data-v="2027">2027</button><button class="chip" data-v="2028">2028</button><button class="chip" data-v="2029">2029</button></div>' +
      '<div class="chips" data-k="g"><button class="chip on" data-v="">All positions</button><button class="chip" data-v="Pitchers">Pitchers</button><button class="chip" data-v="Catchers">Catchers</button><button class="chip" data-v="Infielders">Infielders</button><button class="chip" data-v="Outfielders">Outfielders</button></div>' +
      '<div class="chips" data-k="c"><button class="chip on" data-v="">Everyone</button><button class="chip" data-v="c">Committed</button></div>' +
      '<label class="search"><span class="vh">Search players</span><input type="search" id="pq" placeholder="Search by name"></label></div>' +
      '<p class="count" id="pcount"></p><div class="plist" id="plist"></div>' +
      '<p class="fine">Names, numbers, classes and positions are from the teams\' public Five Tool rosters for the 2026 summer. Players from the class of 2026 have graduated and are on the alumni page. <a href="player.html?id=sample">See a full sample player page.</a></p></div></section>';
    return h;
  };
  function initPlayers() {
    var all = playerList().filter(function (p) { return p.y !== '2026'; }), st = { y: '', g: '', c: '', q: '' };
    function draw() {
      var rows = all.filter(function (p) { return (!st.y || p.y === st.y) && (!st.g || posGroup(p.pos) === st.g) && (!st.c || (st.c === 'c') === !!p.col) && (!st.q || p.n.toLowerCase().indexOf(st.q) > -1); });
      document.getElementById('pcount').textContent = rows.length + (rows.length === 1 ? ' player' : ' players');
      document.getElementById('plist').innerHTML = rows.map(function (p) {
        var tm = p.t.map(function (x) { return team(x[0]).name; }).join(', ');
        return '<a class="prow" href="player.html?id=' + p.id + '"><span class="av" aria-hidden="true">' + esc(initials(p.n)) + '</span><div class="prow-n"><b>' + esc(p.n) + '</b><span>' + esc(tm) + '</span></div><div class="prow-m"><span>' + (p.y || '') + '</span><span>' + esc(p.pos || '') + '</span></div>' + (p.col ? '<span class="tag">' + esc(p.col) + '</span>' : '') + '</a>';
      }).join('') || '<p class="empty">No players match. Clear a filter.</p>';
    }
    document.getElementById('pf').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return; var g = b.parentNode; st[g.getAttribute('data-k')] = b.getAttribute('data-v');
      [].forEach.call(g.children, function (c) { c.classList.toggle('on', c === b); }); draw();
    });
    document.getElementById('pq').addEventListener('input', function (e) { st.q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
  }
  P.player = function () {
    var id = qs('id') || 'sample', p = G.players[id];
    if (!p) return samplePlayer();
    document.title = p.n + ' | South Texas Sliders';
    var teams = p.t.map(function (x) { return { t: team(x[0]), num: x[1] }; });
    var h = '<section class="ph pl"><div class="wrap ph-in"><a class="back" href="players.html">Players board</a><div class="pl-row"><span class="pl-num">' + esc(teams[0].num) + '</span><div><h1>' + esc(p.n) + '</h1><p class="ph-sub">' + [p.y ? 'Class of ' + p.y : '', p.pos].filter(Boolean).join(' | ') + '</p>' + (p.col ? '<p class="pl-commit">Committed to ' + esc(p.col) + '</p>' : '') + '</div></div></div>' + trail('ph-trail') + '</section>';
    h += '<section class="sec"><div class="wrap two"><div><div class="sec-hd"><h2>Sliders teams</h2></div><ul class="evs">' + teams.map(function (x) { return '<li><div class="dtile"><span>No.</span><b>' + esc(x.num) + '</b></div><div><b><a href="team.html?id=' + x.t.id + '">' + esc(x.t.name) + '</a></b><span>' + (x.t.coaches[0] ? 'Coach ' + esc(x.t.coaches[0][1]) : '2026 summer') + '</span></div>' + (x.t.rec ? '<strong>' + x.t.rec + '</strong>' : '') + '</li>'; }).join('') + '</ul><p class="fine">From the team\'s public Five Tool roster. Results shown are highlights.</p></div>' +
      '<div class="note-card"><h3>College coaches</h3><p>Ask the Sliders staff about ' + esc(p.n.split(' ')[0]) + '. The staff works with players and parents through the recruiting process.</p><a class="btn btn-o" href="contact.html?about=' + encodeURIComponent(p.n) + '">Ask about this player</a><p class="fine">Measurables, video and a schedule show here once a family fills in the profile. <a href="player.html?id=sample">See the full sample page.</a></p></div></div></section>';
    return h;
  };
  function samplePlayer() {
    var s = D.sample.player;
    document.title = 'Sample Player | South Texas Sliders';
    var h = '<section class="ph pl"><div class="wrap ph-in"><a class="back" href="players.html">Players board</a><div class="pl-row"><span class="pl-num">' + s.num + '</span><div><h1>' + s.name + ' ' + smp('Sample page') + '</h1><p class="ph-sub">Class of ' + s.year + ' | ' + s.pos + ' | ' + s.bt + ' | ' + s.team + '</p></div></div></div>' + trail('ph-trail') + '</section>';
    h += '<section class="sec"><div class="wrap two"><div><p class="lead">' + s.about + '</p><div class="sec-hd"><h2>Measurables ' + smp() + '</h2></div><dl class="meas">' + s.meas.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="sec-hd"><h2>Where to see him ' + smp() + '</h2></div><ul class="evs">' + s.sched.map(function (e) { return '<li><div><b>' + e[1] + '</b><span>' + e[0] + ', ' + e[2] + '</span></div></li>'; }).join('') + '</ul></div>' +
      '<div class="note-card"><h3>Ask about this player</h3><form class="form" data-sample="Thanks, coach."><input type="hidden" name="about" value="Sample Player">' + field('Your name', 'name', 'text', true) + field('College or program', 'school', 'text', true) + field('Email', 'email', 'email', true) + '<label class="fld"><span>Message <i>optional</i></span><textarea name="msg" rows="3"></textarea></label><button class="btn btn-o" type="submit">Send to the Sliders staff</button></form></div></div></section>';
    return h;
  }

  /* ---------- ALUMNI ---------- */
  P.commits = function () {
    var tot = 0; G.levels.forEach(function (l) { l.schools.forEach(function (s) { tot += s.p.length; }); });
    var AP = D.alumniPhotos || {};
    var h = hero('Since the class of 2004', 'Alumni and commitments', 'Every name here is from the club\'s own lists: college commitments by class, college rosters by school, and players drafted or signed by pro clubs.',
      '<label class="search big"><span class="vh">Search alumni</span><input type="search" id="aq" placeholder="Search a player or a college"></label>');
    h += '<nav class="jump" aria-label="On this page"><div class="wrap"><a href="#classes">By class</a><a href="#pro">Pro ball</a><a href="#colleges">By college</a></div></nav>';
    h += '<section class="sec" id="classes"><div class="wrap"><div class="sec-hd">' + eyebrow('College commitments') + '<h2>By class</h2></div>' +
      G.classes.map(function (c, i) { return '<details class="cls"' + (i < 2 ? ' open' : '') + '><summary><b>' + c.y + '</b><span>' + c.p.length + ' committed</span></summary><div class="ccards">' + c.p.map(function (p) { return commitCard(p[0], p[1], '', AP[slug(p[0])]); }).join('') + '</div></details>'; }).join('') + '</div></section>';
    h += '<section class="sec navy" id="pro"><div class="wrap"><div class="sec-hd">' + eyebrow('Drafted or signed') + '<h2>Pro ball</h2></div><div class="mlb">' +
      G.mlb.slice().sort(function (a, b) { return (/^1st/.test(b[2]) - /^1st/.test(a[2])) || (parseInt(a[2], 10) || 99) - (parseInt(b[2], 10) || 99); }).map(function (m) { return '<div class="mcard' + (/^1st/.test(m[2]) ? ' first' : '') + '"><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span><i>' + esc(m[2]) + '</i></div>'; }).join('') + '</div>' +
      '<details class="cls dark"><summary><b>Draft by year</b><span>2005 to 2016</span></summary><ul class="dlist">' + G.draft.map(function (d) { return '<li><i>' + d[0] + '</i><b>' + esc(d[1]) + '</b><span>' + esc(d[2]) + '</span></li>'; }).join('') + '</ul></details><p class="fine">From the club\'s MLB Draft Picks and Sliders Drafted pages.</p></div></section>';
    h += '<section class="sec" id="colleges"><div class="wrap"><div class="sec-hd">' + eyebrow(tot + ' roster spots listed') + '<h2>By college</h2></div><div class="chips" id="lv">' + G.levels.map(function (l, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-v="' + l.id + '">' + l.name + '</button>'; }).join('') + '</div><div id="schools"></div><p class="fine">Lists and class years are as the club posts them.</p></div></section>';
    h += '<section class="sec alt" id="found" hidden><div class="wrap"><div class="sec-hd"><h2>Search results</h2></div><div id="hits"></div></div></section>';
    return h;
  };
  function initCommits() {
    var cur = 'd1';
    function drawLevel() {
      var l = G.levels.filter(function (x) { return x.id === cur; })[0];
      document.getElementById('schools').innerHTML = '<div class="schools">' + l.schools.map(function (s) { return '<div class="school"><h3>' + esc(s.s) + '</h3><ul>' + s.p.map(function (p) { return '<li>' + esc(p[0]) + (p[1] ? ' <i>' + p[1] + '</i>' : '') + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>';
    }
    document.getElementById('lv').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; cur = b.getAttribute('data-v'); [].forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); }); drawLevel(); });
    drawLevel();
    var idx = [];
    G.classes.forEach(function (c) { c.p.forEach(function (p) { idx.push([p[0], p[1], 'Class of ' + c.y]); }); });
    G.levels.forEach(function (l) { l.schools.forEach(function (s) { s.p.forEach(function (p) { idx.push([p[0], s.s, l.name + (p[1] ? ', ' + p[1] : '')]); }); }); });
    G.mlb.forEach(function (m) { idx.push([m[0], m[1], m[2]]); });
    document.getElementById('aq').addEventListener('input', function (e) {
      var q = e.target.value.trim().toLowerCase(), box = document.getElementById('found');
      if (q.length < 2) { box.hidden = true; return; }
      var hits = idx.filter(function (r) { return (r[0] + ' ' + r[1]).toLowerCase().indexOf(q) > -1; }).slice(0, 60);
      box.hidden = false;
      document.getElementById('hits').innerHTML = hits.length ? '<div class="ccards">' + hits.map(function (r) { return '<div class="ccard">' + avatar(r[0]) + '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><i>' + esc(r[2]) + '</i></div></div>'; }).join('') + '</div>' : '<p class="empty">No match on the club\'s lists.</p>';
      if (!initCommits.moved) { initCommits.moved = 1; var first = document.getElementById('classes'); first.parentNode.insertBefore(box, first); }
    });
  }

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var h = hero('Schedule and results', 'Summer on the road', 'Sliders high school teams spend the summer at Perfect Game, Five Tool, AABC and Prospect National events across Texas.');
    h += '<section class="sec"><div class="wrap"><div class="sec-hd">' + eyebrow('2026 summer') + '<h2>Results by team</h2></div><div class="res">' +
      G.teams.filter(function (t) { return t.rec; }).map(function (t) {
        return '<div class="rcard"><div class="rcard-h"><a href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b></a><strong>' + t.rec + '</strong></div><ul>' + t.events.map(function (e) { var d = dt(e[0]); return '<li><i>' + MON[d.getMonth()] + ' ' + d.getDate() + '</i><span>' + esc(e[1]) + '</span><b>' + e[3] + '</b></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="fine">Win, loss and tie records from each team\'s public Five Tool page. Results shown are highlights.</p></div></section>';
    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd">' + eyebrow('Team by team') + '<h2>Posted summer schedules</h2></div>' + G.posted.map(function (p) { return '<details class="cls post-s"><summary><b>' + esc(p[0]) + '</b><span>' + p[1].length + ' dates</span></summary><ul>' + p[1].map(function (e) { return '<li><i>' + esc(e[0]) + '</i><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></li>'; }).join('') + '</ul></details>'; }).join('') + '<p class="fine">From the club\'s Program Schedules page. These dates have passed.</p></div></section>';
    h += '<section class="sec navy"><div class="wrap two"><div>' + eyebrow('The circuit') + '<h2>Where Sliders teams play</h2><p>Stops from the summer schedules the club has posted for its 15U through 18U teams.</p></div><ul class="circuit">' + D.circuit.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div></section>';
    h += '<section class="sec"><div class="wrap"><div class="sec-hd">' + eyebrow('2027') + '<h2>Coming up ' + smp('Sample dates') + '</h2></div><ul class="evs">' + D.sample.upcoming.map(function (e) { return '<li>' + tile(e.d) + '<div><b>' + esc(e.t) + '</b><span>' + esc(e.w) + '</span></div></li>'; }).join('') + '</ul><p class="fine">The club has not posted a 2027 schedule. These four rows are made up to show how a schedule reads on a phone.</p></div></section>';
    return h;
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    var h = hero('Become a Slider', 'Tryouts', 'High school tryouts in San Antonio, Houston and the Rio Grande Valley. Youth and middle school tryouts in Boerne, San Antonio, Houston and the Valley.');
    ['High school', 'Youth and middle school'].forEach(function (g, gi) {
      h += '<section class="sec' + (gi ? ' alt' : '') + '"><div class="wrap"><div class="sec-hd"><h2>' + g + '</h2></div><div class="trys">' + D.tryouts.filter(function (t) { return t.group === g; }).map(function (t) {
        return '<div class="trycard">' + (t.date ? tile(t.date) : '<div class="dtile call"><span>By</span><b>call</b></div>') + '<div><i>' + esc(t.ages) + '</i><h3>' + esc(t.area) + '</h3><p><b>' + esc(t.site) + '</b>' + (t.addr ? '<br>' + esc(t.addr) : '') + '</p><p>' + esc(t.time) + (t.date ? ' ' + smp('Sample date') : '') + '</p>' + (t.date ? '<a class="btn btn-n sm" href="#signup" data-pick="' + t.id + '">Sign up</a>' : '') + '</div></div>';
      }).join('') + '</div></div></section>';
    });
    h += '<section class="sec navy" id="signup"><div class="wrap two"><div>' + eyebrow('Tryout sign up') + '<h2>Save a spot</h2><p>Pick a tryout, tell us about the player and a coach will follow up.</p><p>Questions about tryouts: call ' + esc(C.tryoutContact.name) + ' at <a href="tel:' + C.tryoutContact.phone.replace(/-/g, '') + '">' + C.tryoutContact.phone + '</a>.</p><p class="fine">Sites, age groups and check in times are from the club\'s tryout page. Its posted dates are from December 2024, so the dates here are samples.</p></div>' +
      '<form class="form" id="tryform" data-sample="You are on the list."><fieldset><legend>Which tryout</legend><div class="opts">' + D.tryouts.filter(function (t) { return t.date; }).map(function (t) { return '<label class="opt"><input type="radio" name="tryout" value="' + t.id + '" required><span><b>' + esc(t.area) + ' ' + esc(t.group === 'High school' ? 'high school' : '13U and 14U') + '</b><i>' + esc(t.site) + '</i></span></label>'; }).join('') + '</div></fieldset>' +
      '<div class="row2">' + field('Player first name', 'first', 'text', true, 'autocomplete="off"') + field('Player last name', 'last', 'text', true, 'autocomplete="off"') + '</div><div class="row2">' + select('Age group', 'age', ['13U', '14U', '15U', '16U', '17U', '18U'], true) + select('Graduation year', 'grad', ['2027', '2028', '2029', '2030', '2031', '2032'], true) + '</div><div class="row2">' + field('Primary position', 'pos', 'text', true) + field('Current team', 'team', 'text', false) + '</div>' +
      '<div class="row2">' + field('Parent or guardian name', 'parent', 'text', true) + field('Parent phone', 'phone', 'tel', true) + '</div>' + field('Parent email', 'email', 'email', true) + '<button class="btn btn-o" type="submit">Sign up for the tryout</button></form></div></section>';
    return h;
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    var h = hero('Players who made a team', 'Register', 'Accept a roster spot, pick how to pay and sign the forms in one sitting, on a phone.');
    h += '<section class="sec"><div class="wrap two reg"><form class="form light" id="regform" data-sample="Registration received."><fieldset><legend>1. Program ' + smp('Sample fees') + '</legend><div class="opts">' + D.sample.fees.map(function (f) { return '<label class="opt"><input type="radio" name="prog" value="' + f.id + '" required><span><b>' + esc(f.label) + '</b><i>' + money(f.amt) + '</i></span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>2. How to pay</legend><div class="opts"><label class="opt"><input type="radio" name="plan" value="1" checked><span><b>Pay in full</b><i>One payment</i></span></label><label class="opt"><input type="radio" name="plan" value="3"><span><b>Three payments</b><i>Deposit now, two more monthly</i></span></label></div></fieldset>' +
      '<fieldset><legend>3. Player</legend><div class="row2">' + field('First name', 'first', 'text', true) + field('Last name', 'last', 'text', true) + '</div><div class="row2">' + field('Date of birth', 'dob', 'date', true) + select('Jersey size', 'jersey', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], true) + '</div>' + select('Area', 'area', C.areas, true) + '</fieldset>' +
      '<fieldset><legend>4. Parent or guardian</legend><div class="row2">' + field('Name', 'parent', 'text', true) + field('Phone', 'phone', 'tel', true) + '</div>' + field('Email', 'email', 'email', true) + '<label class="chk"><input type="checkbox" required><span>I have read the club code of conduct and medical release.</span></label></fieldset>' +
      '<div class="paybar"><span>Due today <b id="s-due2">$0</b></span><button class="btn btn-o" type="submit">Submit registration</button></div><p class="fine">No card is collected on this sample. On the real site this step hands off to the club\'s payment processor.</p></form>' +
      '<aside class="sum" id="sum"><h3>Summary</h3><dl><div><dt>Program</dt><dd id="s-prog">Pick a program</dd></div><div><dt>Plan</dt><dd id="s-plan">Pay in full</dd></div><div class="tot"><dt>Due today</dt><dd id="s-due">$0</dd></div><div><dt>Season total</dt><dd id="s-tot">$0</dd></div></dl><p class="fine">Fees on this page are samples. The club does not post its fees.</p><p class="fine">Already have an account? Families manage payments in the club\'s <a href="' + C.portal + '" rel="noopener" target="_blank">LeagueApps parent account</a>.</p></aside></div></section>';
    return h;
  };
  function initRegister() {
    var f = document.getElementById('regform');
    function upd() {
      var pr = f.querySelector('[name=prog]:checked'), pl = f.querySelector('[name=plan]:checked').value, fee = null;
      D.sample.fees.forEach(function (x) { if (pr && x.id === pr.value) fee = x; });
      document.getElementById('s-prog').textContent = fee ? fee.label : 'Pick a program';
      document.getElementById('s-plan').textContent = pl === '3' ? 'Three payments' : 'Pay in full';
      document.getElementById('s-tot').textContent = money(fee ? fee.amt : 0);
      var due = money(fee ? (pl === '3' ? Math.round(fee.amt / 3) : fee.amt) : 0); document.getElementById('s-due').textContent = due; document.getElementById('s-due2').textContent = due;
    }
    f.addEventListener('change', upd); upd();
  }

  /* ---------- INVITATIONAL ---------- */
  P.invitational = function () {
    var I = D.invitational;
    var h = '<section class="ph inv"><div class="wrap ph-in">' + eyebrow('The Sliders\' own tournament | ' + I.sub) + '<h1>' + I.name + '</h1><p class="ph-sub">A 15U and 16U invitational in San Antonio with a five game guarantee and a PBR pro style workout for every team.</p><div class="hero-cta"><a class="btn btn-o" href="#enter">Enter a team</a></div><p class="inv-date"><b>' + I.dates + '</b> ' + smp('Sample dates') + '</p></div>' + trail('ph-trail') + '</section>';
    h += '<section class="sec"><div class="wrap two"><dl class="facts">' + I.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl><div><div class="note-card"><h3>Fields</h3><ul class="plain">' + I.fields.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' + pic('runner', photo('runner').cap, 'inv-pic', '75% 40%', '3/2') + '</div></div><div class="wrap"><p class="fine">Format, fields and gate prices are from the club\'s Sliders Invitational page, last posted for June 2020. The club lists the team entry cost as to be determined.</p></div></section>';
    h += '<section class="sec navy" id="enter"><div class="wrap two"><div>' + eyebrow('Team entry') + '<h2>Enter a team</h2><p>Pick a division for each team you are bringing, add gate passes if you want them waiting at check in, and send it.</p></div>' +
      '<form class="form" id="invform" data-sample="Entry received."><fieldset><legend>Divisions</legend><div class="steps">' + I.ages.map(function (a) { return '<div class="step"><b>' + a + ' teams</b><div class="qty"><button type="button" data-q="' + a + '" data-d="-1" aria-label="One fewer ' + a + ' team">-</button><output id="q-' + a + '">0</output><button type="button" data-q="' + a + '" data-d="1" aria-label="One more ' + a + ' team">+</button></div></div>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>Gate passes</legend><div class="steps"><div class="step"><b>Tournament pass <i>$15</i></b><div class="qty"><button type="button" data-q="tp" data-d="-1" aria-label="One fewer tournament pass">-</button><output id="q-tp">0</output><button type="button" data-q="tp" data-d="1" aria-label="One more tournament pass">+</button></div></div><div class="step"><b>Daily pass <i>$7</i></b><div class="qty"><button type="button" data-q="dp" data-d="-1" aria-label="One fewer daily pass">-</button><output id="q-dp">0</output><button type="button" data-q="dp" data-d="1" aria-label="One more daily pass">+</button></div></div></div></fieldset>' +
      '<div class="sum dark" id="isum"><dl><div><dt>Teams</dt><dd id="i-teams">None yet</dd></div><div><dt>Team entry</dt><dd>To be set by the club</dd></div><div><dt>Gate passes</dt><dd id="i-pass">0 passes</dd></div><div class="tot"><dt>Passes total</dt><dd id="i-tot">$0</dd></div></dl></div>' +
      '<div class="row2">' + field('Organization', 'org', 'text', true) + field('City', 'city', 'text', true) + '</div><div class="row2">' + field('Head coach', 'coach', 'text', true) + field('Coach phone', 'phone', 'tel', true) + '</div>' + field('Coach email', 'email', 'email', true) + '<button class="btn btn-o" type="submit">Send the entry</button></form></div></section>';
    return h;
  };
  function initInvitational() {
    var q = { '15U': 0, '16U': 0, tp: 0, dp: 0 }, f = document.getElementById('invform');
    function upd() {
      Object.keys(q).forEach(function (k) { document.getElementById('q-' + k).textContent = q[k]; });
      var t = []; if (q['15U']) t.push(q['15U'] + ' in 15U'); if (q['16U']) t.push(q['16U'] + ' in 16U');
      document.getElementById('i-teams').textContent = t.join(', ') || 'None yet';
      var p = q.tp * 15 + q.dp * 7; document.getElementById('i-pass').textContent = (q.tp + q.dp) + ' passes'; document.getElementById('i-tot').textContent = money(p);
    }
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; var k = b.getAttribute('data-q'); q[k] = Math.max(0, Math.min(k.length > 2 ? 6 : 40, q[k] + (+b.getAttribute('data-d')))); upd(); });
    f.addEventListener('submit', function (e) { if (!q['15U'] && !q['16U']) { e.preventDefault(); e.stopImmediatePropagation(); var s = f.querySelector('.steps'); s.classList.add('need'); s.scrollIntoView({ block: 'center' }); } }, true);
    upd();
  }

  /* ---------- ABOUT ---------- */
  P.about = function () {
    var M = D.mission;
    var h = hero('Established 2003', 'About the Sliders', M.lead);
    h += '<section class="sec"><div class="wrap"><div class="goals">' + M.goals.map(function (g, i) { return '<div class="goal"><span>' + (i + 1) + '</span><h3>' + g.h + '</h3><p>' + esc(g.t) + '</p></div>'; }).join('') + '</div><div class="two stds">' + [M.young, M.old].map(function (s) { return '<div class="note-card"><h3>' + s.h + '</h3><ul class="plain ticks">' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></div></section>';
    h += '<section class="sec navy" id="titles"><div class="wrap two"><div>' + eyebrow('Championships') + '<h2>Nine banners</h2><p>Eight Premier Baseball national championships and the 2019 Texas Premier 16U West title.</p>' + pic('fb/team-premier-junior-champions', photo('fb/team-premier-junior-champions').cap, 'titles-pic', '', shape('fb/team-premier-junior-champions'), true) + '<p class="fine">Premier Baseball Junior Champions, Joplin, Missouri. From the club\'s Facebook page.</p>' + '</div><ol class="titles">' + D.titles.map(function (t) { return '<li><b>' + t.y + '</b><span>' + esc(t.t) + '</span></li>'; }).join('') + '</ol></div></section>';
    h += '<section class="sec" id="coaches"><div class="wrap"><div class="sec-hd">' + eyebrow('Staff') + '<h2>Coaches</h2></div><div class="coaches">' + coachList().map(function (c) { return '<div class="coach">' + avatar(c.n) + '<div><b>' + esc(c.n) + '</b><span>' + esc(c.r) + '</span></div></div>'; }).join('') + '</div><p class="fine">High school staff as listed on each team\'s public Five Tool page for the 2026 summer. Tryout contacts are from the club\'s tryout page. Coach photos and bios drop in here.</p></div></section>';
    h += '<section class="sec alt"><div class="wrap"><div class="sec-hd"><h2>Top finishes</h2></div><ul class="fin wide">' + D.finishes.map(function (f) { return '<li><b>' + esc(f.t) + '</b>' + esc(f.d) + '</li>'; }).join('') + '</ul></div></section>';
    h += '<section class="aff"><div class="wrap"><p>Sponsors and affiliates</p><ul>' + D.affiliates.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul></div></section>';
    return h;
  };
  function coachList() {
    var seen = {}, out = [];
    G.teams.forEach(function (t) { t.coaches.forEach(function (c) { var k = c[1]; if (!seen[k]) { seen[k] = { n: c[1], r: [] }; out.push(seen[k]); } seen[k].r.push(c[0] + ', ' + t.name); }); });
    [['Jeff Quillin', 'Tryout contact, high school, 12U and 14U'], ['Ben Van Ryn', 'Tryout contact, 13U'], ['Jacob Kimbrel', 'Tryout contact, 12U'], ['Bryan Campos', 'Tryout contact, 9U'], ['John Gump', 'Tryout contact, Boerne 8U to 11U']].forEach(function (c) { if (!seen[c[0]]) out.push({ n: c[0], r: [c[1]] }); });
    if (seen['Connor Teykl']) seen['Connor Teykl'].r.push('Tryout contact, Houston');
    return out.map(function (c) { return { n: c.n, r: c.r.join(' | ') }; });
  }

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    var h = hero('Photos', 'Sliders baseball', 'Photos from the club\'s Facebook page and its own site. Tap one to open it.');
    h += '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) { return '<figure class="' + (p.w / p.h > 1.6 ? 'wide' : '') + '">' + pic(p.f, p.cap, '', p.pos, shape(p.f), true) + '<figcaption>' + esc(p.cap) + '</figcaption></figure>'; }).join('') + '</div></div></section>';
    return h;
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    var h = hero('News', 'Sliders news', 'The club\'s own posts, plus three sample posts written from its lists and public results.');
    h += '<section class="sec"><div class="wrap narrow-col">' + D.news.map(function (n) {
      return '<article class="post" id="' + n.id + '">' + (n.photo ? pic(n.photo, n.title, '', photo(n.photo).pos, shape(n.photo), true) : '') + '<i>' + (n.when ? esc(n.when) : n.date ? longDate(n.date).split(', ').slice(1).join(', ') : 'Sample post. ' + n.src) + '</i><h2>' + esc(n.title) + '</h2>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</article>';
    }).join('') + '</div></section>';
    return h;
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    var about = qs('about') || '';
    var h = hero('Contact', 'Get in touch', 'Email the club, call about tryouts, or send a note here.');
    h += '<section class="sec"><div class="wrap two"><div class="cinfo"><div><h3>Email</h3><p><a href="mailto:' + C.email + '">' + C.email + '</a></p></div><div><h3>Tryout questions</h3><p>' + esc(C.tryoutContact.name) + '<br><a href="tel:' + C.tryoutContact.phone.replace(/-/g, '') + '">' + C.tryoutContact.phone + '</a></p></div><div><h3>Mailing address</h3><p>' + C.mail.map(esc).join('<br>') + '</p></div><div><h3>Follow</h3><p><a href="' + C.facebook + '" rel="noopener" target="_blank">Facebook</a><br><a href="' + C.x + '" rel="noopener" target="_blank">X, @stsliders</a></p></div><div><h3>Current families</h3><p><a href="' + C.portal + '" rel="noopener" target="_blank">LeagueApps parent account</a></p></div></div>' +
      '<form class="form light" data-sample="Message received."><fieldset><legend>Send a note</legend>' + field('Your name', 'name', 'text', true) + field('Email', 'email', 'email', true) + select('About', 'topic', ['Tryouts', 'A player (college coaches)', 'Sliders Invitational', 'Sponsorship', 'Something else'], true) + '<label class="fld"><span>Message</span><textarea name="msg" rows="5" required>' + (about ? 'I would like to ask about ' + esc(about) + '.' : '') + '</textarea></label></fieldset><button class="btn btn-o" type="submit">Send</button></form></div></section>';
    return h;
  };

  /* ---------- shared behavior ---------- */
  function sampleForms() {
    document.addEventListener('submit', function (e) {
      var f = e.target; if (!f.matches('form[data-sample]')) return; e.preventDefault();
      var first = (f.querySelector('[name=first]') || f.querySelector('[name=name]') || f.querySelector('[name=org]') || {}).value || '';
      var recap = '';
      if (f.id === 'invform') recap = 'Your entry: ' + document.getElementById('i-teams').textContent + '. Gate passes: ' + document.getElementById('i-pass').textContent + ', ' + document.getElementById('i-tot').textContent + '.';
      if (f.id === 'tryform') { var tr = f.querySelector('[name=tryout]:checked'); D.tryouts.forEach(function (t) { if (tr && t.id === tr.value) recap = 'Tryout: ' + t.area + ', ' + t.site + '. ' + t.time + '.'; }); }
      if (f.id === 'regform') recap = 'Program: ' + document.getElementById('s-prog').textContent + '. ' + document.getElementById('s-plan').textContent + ', ' + document.getElementById('s-due').textContent + ' due today (sample fee).';
      var box = document.createElement('div'); box.innerHTML = okBox(esc(f.getAttribute('data-sample')), [recap ? esc(recap) : '', first ? 'Thanks, ' + esc(first.trim()) + '. On the real site the club would get this right away and you would get a confirmation email.' : 'On the real site the club would get this right away.']);
      f.parentNode.replaceChild(box.firstChild, f);
      var ok = document.querySelector('.ok'); if (ok) { ok.scrollIntoView({ block: 'center' }); ok.focus(); }
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pick]'); if (!b) return;
      var r = document.querySelector('input[name=tryout][value="' + b.getAttribute('data-pick') + '"]'); if (r) r.checked = true;
    });
  }
  function lightbox() {
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<button class="lb-x" aria-label="Close photo">Close</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    function close() { lb.hidden = true; document.body.classList.remove('noscroll'); }
    function open(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('img').alt = el.getAttribute('data-cap') || ''; lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); lb.querySelector('.lb-x').focus(); }
    document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { open(el); return; } if (!lb.hidden && (e.target === lb || e.target.closest('.lb-x'))) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); open(document.activeElement); } });
  }
  function menu() {
    var b = document.getElementById('burger'), n = document.getElementById('nav');
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.classList.toggle('x', o); document.body.classList.toggle('noscroll', o); });
  }

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  menu(); lightbox(); sampleForms();
  if (page === 'players') initPlayers();
  if (page === 'commits') initCommits();
  if (page === 'register') initRegister();
  if (page === 'invitational') initInvitational();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 30); }
})();
