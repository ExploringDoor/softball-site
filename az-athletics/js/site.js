/* Arizona Athletics Baseball sample site. Plain JS, no build step. */
(function () {
  var D = window.AZA, C = D.club, app = document.getElementById('app'), page = document.body.dataset.page;
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(n) { var p = n.replace(/\./g, '').split(' '); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function isHS(r) { return r[2] <= 2030; }

  /* ---------- players, built from the team rosters ---------- */
  var players = {}, order = [];
  D.teams.forEach(function (t) {
    if (t.youth) return;
    t.roster.forEach(function (r) {
      if (!isHS(r)) return;
      var id = slug(r[1]);
      if (!players[id]) { players[id] = { id: id, name: r[1], cls: r[2], pos: r[3], num: r[0], commit: r[4] || '', teams: [], honors: [] }; order.push(id); }
      var p = players[id]; p.teams.push(t); if (r[4]) p.commit = r[4]; if (p.num === '' && r[0] !== '') p.num = r[0];
    });
    t.events.forEach(function (e) {
      (e.all || []).forEach(function (n) { var p = players[slug(n)]; if (p) p.honors.push('All tournament team, ' + e.name); });
      if (e.mvp && players[slug(e.mvp)]) players[slug(e.mvp)].honors.unshift('Most Valuable Pitcher, ' + e.name);
    });
  });
  var plist = order.map(function (id) { return players[id]; }).sort(function (a, b) { return a.cls - b.cls || a.name.split(' ').pop().localeCompare(b.name.split(' ').pop()); });

  /* ---------- shell ---------- */
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['lessons.html', 'Instruction'], ['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var cur = { team: 'teams.html', player: 'players.html', register: 'tryouts.html' }[page] || (page === 'home' ? '' : page + '.html');
  function header() {
    return '<header class="hd"><div class="hd-in">' +
      '<a class="brand" href="index.html"><img src="img/logo.png" alt="Arizona Athletics Baseball logo" width="400" height="366"><span><b>Arizona Athletics</b><i>Marucci Athletics Baseball</i></span></a>' +
      '<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span><em>Menu</em></button>' +
      '<nav class="nav" id="nav">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === cur ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '<a class="nav-cta" href="tryouts.html#form">Tryout form</a></nav></div><div class="piping"></div></header>';
  }
  function footer() {
    return '<footer class="ft"><div class="piping"></div><div class="ft-in">' +
      '<div class="ft-brand"><img src="img/logo.png" alt="" width="400" height="366"><div><b>Arizona Athletics Baseball</b><span>Peoria, Arizona. 9U to 18U.</span></div></div>' +
      '<div class="ft-links"><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="alumni.html">Alumni</a><a href="contact.html">Contact</a><a href="' + C.social.x + '" target="_blank" rel="noopener">X ' + C.social.xHandle + '</a><a href="' + C.social.ig + '" target="_blank" rel="noopener">Instagram</a></div>' +
      '<p class="ft-note">Sample site built for Arizona Athletics Baseball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function head(kicker, title, sub) {
    return '<section class="ph-head"><div class="wrap"><p class="kick">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div></section>';
  }
  function sample(t) { return '<span class="sample">Sample' + (t ? ': ' + t : '') + '</span>'; }
  function src(t) { return '<p class="src">' + t + '</p>'; }
  function av(n, cls) { return '<div class="av ' + (cls || '') + '" aria-hidden="true">' + initials(n) + '</div>'; }
  function pic(f, alt, w, h, cls) { return '<figure class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"><img src="img/' + (f.indexOf('/') < 0 ? 'photos/' : '') + f + '" alt="' + esc(alt) + '" loading="lazy" data-zoom></figure>'; }
  var DIM = { 'fb/team-2026s-gray-jerseys.webp': [1200, 840], 'fb/team-2026s-white-pinstripes.webp': [1200, 840], 'fb/team-2026s-central-field.webp': [1200, 840], 'hs-2018.webp': [1600, 820], '14u-duel-2018.webp': [1600, 1200], '14u-nextgen-2018.webp': [1094, 801], '10u-bestwest-2018.webp': [640, 480], '13u-futures-2018.webp': [602, 438], '12u-winterblast-2018.webp': [640, 480], '10u-winterblast-2018.webp': [960, 720], '13u-orange-2019.webp': [640, 600] };
  function photo(p, cls) { var d = DIM[p.f]; return '<div class="shot ' + (cls || '') + '">' + pic(p.f, p.cap + ', ' + p.yr, d[0], d[1]) + '<p><b>' + esc(p.cap) + '</b><span>' + p.yr + '</span></p></div>'; }

  function teamCard(t) {
    return '<a class="tcard" href="team.html?t=' + t.id + '"><span class="tc-age">' + t.age + '</span><span class="tc-body"><b>Marucci Athletics ' + esc(t.name) + '</b>' +
      '<i>' + (t.badge ? esc(t.badge) : (t.record ? 'Fall 2026: ' + t.record : 'Class of ' + t.cls)) + '</i></span><span class="tc-go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function eventBlock(e, t) {
    var h = '<article class="ev"><header><h3>' + esc(e.name) + '</h3><p>' + e.when + ' &middot; ' + e.where + '</p>' + (e.finish ? '<span class="fin">' + e.finish + '</span>' : '') + '</header>';
    if (e.games && e.games.length) h += '<ul class="games">' + e.games.map(function (g) { return '<li><span>' + g[0] + '</span><b class="r-' + g[1] + '">' + g[1] + ' ' + g[2] + '</b><em>' + esc(g[3]) + '</em></li>'; }).join('') + '</ul>';
    if (e.mvp) h += '<p class="hon"><b>Most Valuable Pitcher</b> ' + plink(e.mvp, t) + '</p>';
    if (e.all && e.all.length) h += '<p class="hon"><b>All tournament team</b> ' + e.all.map(function (n) { return plink(n, t); }).join(', ') + '</p>';
    return h + '</article>';
  }
  function plink(n, t) { var p = players[slug(n)]; return p && !(t && t.youth) ? '<a href="player.html?p=' + p.id + '">' + esc(n) + '</a>' : esc(n); }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var top = D.teams[0], ev = top.events[0];
    document.title = 'Arizona Athletics Baseball | Marucci Athletics | Peoria, Arizona';
    return '<section class="hero"><div class="hero-pic"><figure class="pic" style="aspect-ratio:1200/840"><img src="img/fb/team-2026s-gray-jerseys.webp" alt="Athletics 2026s team photo in gray A\'s jerseys" fetchpriority="high"></figure><span class="cap">Athletics 2026s, summer 2022</span></div>' +
      '<div class="hero-txt"><img class="hero-logo" src="img/logo.png" alt="Athletics Baseball A\'s logo" width="400" height="366">' +
      '<p class="kick">Peoria, Arizona &middot; 9U to 18U</p><h1>Arizona<br>Athletics<br>Baseball</h1>' +
      '<p class="lede">Home of the Marucci Athletics. High school varsity coaches developing players and getting them in front of college and pro scouts.</p>' +
      '<div class="btns"><a class="btn" href="tryouts.html#form">Tryout interest form</a><a class="btn ghost" href="teams.html">2026-27 teams</a></div></div></section>' +

      '<section class="band-o"><div class="wrap flash"><p class="kick">Fall 2026</p><h2>2027 Priestly: 18U Wood Bat Fall Kick-off champions</h2>' +
      '<p>6-0 in Goodyear, a 10-1 win in the final, and Drew Lindblom named Most Valuable Pitcher. The 2027s finished the fall 8-1-1 with a No. 1 regional ranking.</p><a class="btn dark" href="team.html?t=' + top.id + '">See the team</a></div></section>' +

      '<section class="sec"><div class="wrap"><p class="kick">By the numbers</p><h2>Built over a lot of summers</h2><div class="facts">' +
      D.facts.map(function (f) { return '<div class="fact"><b>' + f.n + '</b><span>' + f.l + '</span><i>' + f.s + '</i></div>'; }).join('') + '</div>' +
      src('Sources: the Marucci Athletics organization page on Perfect Game and the commitments posted on azathleticsbaseball.com, December 2026.') + '</div></section>' +

      '<section class="sec alt"><div class="wrap"><div class="sec-h"><div><p class="kick">2026-27</p><h2>The teams</h2></div><a class="more" href="teams.html">All teams</a></div><div class="tgrid">' + D.teams.map(teamCard).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap"><p class="kick">From the Athletics to the show</p><h2>Five big leaguers</h2><div class="mlb">' +
      D.mlb.map(function (m) { return '<div class="mlb-c">' + av(m.n, 'big') + '<b>' + m.n + '</b><span>' + m.debut + '</span><i>Debut ' + m.date + '</i></div>'; }).join('') + '</div>' +
      '<p class="src">As listed on the club\'s Perfect Game organization page.</p><a class="btn" href="alumni.html">Alumni and commits</a></div></section>' +

      '<section class="sec"><div class="wrap two"><div><p class="kick">What the name stands for</p><h2>A.T.H.L.E.T.I.C.S.</h2><p class="body">' + esc(C.standard[1]) + '</p><a class="more" href="about.html">About the club</a></div>' +
      '<ol class="acro">' + C.values.map(function (v, i) { return '<li><b>' + 'ATHLETICS'[i] + '</b><span>' + v + '</span></li>'; }).join('') + '</ol></div></section>' +

      '<section class="sec alt"><div class="wrap"><div class="sec-h"><div><p class="kick">Banner days</p><h2>From the photo archive</h2></div><a class="more" href="photos.html">All photos</a></div><div class="shots3">' + ['fb/team-2026s-white-pinstripes.webp', '14u-nextgen-2018.webp', '12u-winterblast-2018.webp'].map(function (f) { return D.photos.filter(function (p) { return p.f === f; })[0]; }).map(function (p) { return photo(p); }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec-h"><div><p class="kick">Latest</p><h2>Club news</h2></div><a class="more" href="news.html">All news</a></div><div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div></div></section>' +

      '<section class="sec join"><div class="wrap"><h2>Want to wear the A?</h2><p>Fill out the player interest form and a coach will reach out about the right team for your age group.</p><div class="btns"><a class="btn" href="tryouts.html#form">Tryout interest form</a><a class="btn ghost" href="contact.html">Contact the club</a></div></div></section>' +
      sponsors();
  };
  function newsCard(n) { return '<a class="ncard" href="news.html#' + n.id + '"><span class="tag">' + n.tag + '</span><b>' + esc(n.title) + '</b><i>' + n.date + '</i></a>'; }
  function sponsors() {
    return '<section class="spons"><div class="wrap"><p class="kick">Club sponsors</p><div class="sp-row">' + D.sponsors.map(function (s) { return '<img src="img/sponsors/' + s[1] + '.webp" alt="' + esc(s[0]) + '" loading="lazy">'; }).join('') + '</div></div></section>';
  }

  P.teams = function () {
    var groups = [['High school teams', D.teams.filter(function (t) { return !t.youth; })], ['Youth teams', D.teams.filter(function (t) { return t.youth; })]];
    return head('2026-27', 'Marucci Athletics teams', 'Nine Athletics teams are entered for the 2026-27 Perfect Game season, from 13U through 18U. High school teams carry their graduating class and their head coach\'s name.') +
      '<section class="sec"><div class="wrap">' + groups.map(function (g) { return '<h2 class="h-sm">' + g[0] + '</h2><div class="tgrid">' + g[1].map(teamCard).join('') + '</div>'; }).join('') +
      '<div class="note"><h3>How youth teams are built</h3><p>' + esc(C.youthModel) + '</p><p class="src">Youth team lists for 9U through 12U and 14U were not posted publicly when this sample was built. Each one gets a page like the 13U page above.</p></div>' +
      src('Team list: Marucci Athletics organization page on Perfect Game, 2027 season, read December 2026.') + '</div></section>';
  };

  P.team = function () {
    var t = D.teams.filter(function (x) { return x.id === qs.get('t'); })[0] || D.teams[0];
    document.title = 'Marucci Athletics ' + t.name + ' | Arizona Athletics Baseball';
    var h = '<section class="ph-head team-h"><div class="wrap"><p class="kick"><a href="teams.html">Teams</a> / ' + t.age + '</p><h1>Marucci Athletics<br>' + esc(t.name) + '</h1>' +
      '<div class="chips"><span>' + t.age + '</span><span>Class of ' + t.cls + '</span>' + (t.record ? '<span>Fall 2026: ' + t.record + '</span>' : '') + (t.coach ? '<span>Head coach ' + esc(t.coach) + '</span>' : '') + '</div>' +
      (t.badge ? '<p class="badge">' + esc(t.badge) + '</p>' : '') + '</div></section><section class="sec"><div class="wrap">';
    if (t.notes) h += '<ul class="notes">' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
    h += '<h2 class="h-sm">Roster</h2>';
    if (t.roster.length) {
      h += '<div class="tbl"><table><thead><tr><th>No.</th><th>Player</th><th>Class</th><th>Pos</th>' + (t.youth ? '' : '<th>College</th>') + '</tr></thead><tbody>' +
        t.roster.map(function (r) { var p = players[slug(r[1])]; return '<tr><td class="num">' + r[0] + '</td><td>' + (p && !t.youth ? '<a href="player.html?p=' + p.id + '">' + esc(r[1]) + '</a>' : esc(r[1])) + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td>' + (t.youth ? '' : '<td>' + (r[4] ? '<b class="cm">' + esc(r[4]) + '</b>' : '') + '</td>') + '</tr>'; }).join('') + '</tbody></table></div>' +
        (t.youth ? src('Youth players are listed by first name and last initial.') : '');
    } else h += '<div class="note"><p>The roster for this team had not been posted publicly when this sample was built. It drops in here the day it is ready: number, name, class and position, with a recruiting page for every player.</p><a class="more" href="player.html?p=sample">See a sample player page</a></div>';
    if (t.events.length) h += '<h2 class="h-sm">Fall 2026 highlights</h2><div class="evs">' + t.events.map(function (e) { return eventBlock(e, t); }).join('') + '</div>';
    h += src('Roster, results and honors: this team\'s public Perfect Game page, December 2026. Results shown are highlights, not every game.');
    var i = D.teams.indexOf(t), nx = D.teams[(i + 1) % D.teams.length];
    return h + '<div class="btns sp"><a class="btn" href="tryouts.html#form">Try out for this age group</a><a class="btn ghost-d" href="team.html?t=' + nx.id + '">Next: ' + esc(nx.name) + '</a></div></div></section>';
  };

  P.players = function () {
    var classes = [2027, 2028, 2029, 2030];
    return head('For college coaches', 'Player board', 'Every high school age Athletic on a 2026-27 roster, by graduating class. Tap a player for his page.') +
      '<section class="sec"><div class="wrap"><div class="filters" id="pf"><button data-c="all" class="on">All</button>' + classes.map(function (c) { return '<button data-c="' + c + '">' + c + '</button>'; }).join('') + '<button data-c="commit">Committed</button></div>' +
      '<input class="search" id="ps" type="search" placeholder="Search name or position" aria-label="Search players">' +
      '<div class="plist" id="pl">' + plist.map(function (p) {
        return '<a class="prow" href="player.html?p=' + p.id + '" data-c="' + p.cls + '" data-m="' + (p.commit ? 1 : 0) + '" data-s="' + esc((p.name + ' ' + p.pos).toLowerCase()) + '">' + av(p.name) + '<span class="pr-n"><b>' + esc(p.name) + '</b><i>' + p.teams.map(function (t) { return t.name; }).join(', ') + (p.commit ? ' &middot; <u>' + esc(p.commit) + '</u>' : '') + '</i></span><span class="pr-p">' + p.pos + '</span><span class="pr-c">' + p.cls + '</span></a>';
      }).join('') + '</div><p class="empty" id="pe" hidden>No players match.</p>' +
      '<div class="note"><h3>What a full player page looks like</h3><p>Measurables, summer schedule and a coach contact button, all kept up to date by the club.</p><a class="more" href="player.html?p=sample">Open the sample player page</a></div>' +
      src('Names, classes, positions and commitments as listed on the teams\' public Perfect Game rosters, December 2026. No photos are shown because the club has not published player photos.') + '</div></section>';
  };

  P.player = function () {
    var id = qs.get('p'), S = D.samplePlayer, p = players[id];
    if (!p) {
      document.title = 'Sample Player | Arizona Athletics Baseball';
      return '<section class="ph-head pl-h"><div class="wrap"><p class="kick"><a href="players.html">Player board</a> / Sample</p><div class="pl-top"><span class="jersey">' + S.num + '</span><div><h1>' + S.name + '</h1><p class="lede">' + S.pos + ' &middot; Class of ' + S.cls + ' &middot; ' + S.bt + '</p><p>' + sample('every detail on this page is made up') + '</p></div></div></div></section>' +
        '<section class="sec"><div class="wrap two"><div><h2 class="h-sm">Measurables ' + sample() + '</h2><dl class="meas">' + S.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<h2 class="h-sm">In the classroom ' + sample() + '</h2><p class="body">' + S.academics + '</p></div><div><h2 class="h-sm">About</h2><p class="body">' + S.summary + '</p>' +
        '<h2 class="h-sm">Where to see him ' + sample() + '</h2><ul class="games">' + S.sched.map(function (s) { return '<li><span>' + s[0] + '</span><b>' + s[1] + '</b><em>' + s[2] + '</em></li>'; }).join('') + '</ul>' +
        '<div class="note"><h3>College coaches</h3><p>Recruiting questions go through the club, not the player.</p><a class="btn" href="contact.html">Contact the Athletics</a></div></div></div></section>';
    }
    document.title = p.name + ', Class of ' + p.cls + ' | Arizona Athletics Baseball';
    return '<section class="ph-head pl-h"><div class="wrap"><p class="kick"><a href="players.html">Player board</a> / ' + p.cls + '</p><div class="pl-top"><span class="jersey">' + (p.num === '' ? initials(p.name) : p.num) + '</span><div><h1>' + esc(p.name) + '</h1><p class="lede">' + p.pos + ' &middot; Class of ' + p.cls + '</p>' + (p.commit ? '<p class="badge">Committed: ' + esc(p.commit) + '</p>' : '') + '</div></div></div></section>' +
      '<section class="sec"><div class="wrap two"><div><h2 class="h-sm">Teams, 2026-27</h2><div class="tgrid one">' + p.teams.map(teamCard).join('') + '</div>' +
      '<h2 class="h-sm">Fall 2026 honors</h2>' + (p.honors.length ? '<ul class="notes">' + p.honors.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '<p class="body muted">None listed yet.</p>') + '</div>' +
      '<div><div class="note"><h3>Measurables and video</h3><p>This player\'s numbers have not been published by the club, so none are shown. See the sample page for the full layout.</p><a class="more" href="player.html?p=sample">Sample player page</a></div>' +
      '<div class="note"><h3>College coaches</h3><p>Recruiting questions go through the club, not the player.</p><a class="btn" href="contact.html">Contact the Athletics</a></div></div></div>' +
      '<div class="wrap">' + src('Name, class, position, team and honors from public Perfect Game pages, December 2026.') + '</div></section>';
  };

  P.alumni = function () {
    var years = []; D.alumni.forEach(function (a) { if (years.indexOf(a[1]) < 0) years.push(a[1]); });
    var cur = plist.filter(function (p) { return p.commit; });
    return head('Alumni and commits', 'Where Athletics go next', 'More than 100 college commitments, 27 draft picks and five big leaguers have come through the program.') +
      '<section class="sec dark"><div class="wrap"><p class="kick">Major League debuts</p><h2>Five big leaguers</h2><div class="mlb">' + D.mlb.map(function (m) { return '<div class="mlb-c">' + av(m.n, 'big') + '<b>' + m.n + '</b><span>' + m.debut + '</span><i>Debut ' + m.date + ' &middot; Class of ' + m.y + '</i></div>'; }).join('') + '</div>' +
      '<div class="spot"><figure class="pic" style="aspect-ratio:4/5"><img src="img/alumni/brandon-compton.webp" alt="Brandon Compton, Arizona State roster headshot" loading="lazy"></figure><div><p class="kick">Draft spotlight</p><h3>Brandon Compton</h3><p>Class of 2022. Arizona State. 2024 Pac-12 Freshman of the Year. Selected by the Miami Marlins in the second round of the 2025 MLB Draft.</p><p class="src">Photo: Arizona State roster headshot. His Sun Devil bio lists the AZ Athletics as his travel club.</p></div></div>' +
      '<h2 class="h-sm">MLB Draft selections</h2><div class="tbl"><table><thead><tr><th>Player</th><th>Class</th><th>Team</th><th>Rd</th><th>Year</th></tr></thead><tbody>' + D.draft.map(function (d) { return '<tr><td>' + d[0] + '</td><td>' + d[1] + '</td><td>' + d[2] + '</td><td>' + d[3] + '</td><td>' + d[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="src">Big leaguers and draft picks as listed on the Marucci Athletics organization page on Perfect Game, December 2026. That page counts 27 draft selections in all; the nine players it showed are listed here.</p></div></section>' +
      '<section class="sec alt"><div class="wrap"><p class="kick">On this year\'s rosters</p><h2>Current commitments</h2><div class="agrid">' + cur.map(function (p) { return '<a class="acard" href="player.html?p=' + p.id + '">' + av(p.name) + '<b>' + esc(p.name) + '</b><span>' + esc(p.commit) + '</span><i>' + p.pos + ' &middot; ' + p.cls + '</i></a>'; }).join('') + '</div>' + src('As listed on Perfect Game rosters, December 2026.') + '</div></section>' +
      '<section class="sec"><div class="wrap"><p class="kick">Class of 2026</p><h2>The 2026s, summer 2022</h2><p class="body">The Athletics team built around the 2026 graduating class, coached by Erik McMahon.</p><div class="gal">' + D.photos.filter(function (p) { return p.c26; }).map(function (p) { return photo(p); }).join('') + '</div>' + src('From the team\'s Facebook page. Not a current roster.') + '</div></section>' +
      '<section class="sec alt"><div class="wrap"><p class="kick">Classes of 2014 to 2023</p><h2>College commitments</h2><div class="filters" id="af"><button data-c="all" class="on">All</button>' + years.map(function (y) { return '<button data-c="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
      '<div class="agrid" id="al">' + D.alumni.map(function (a) { return '<div class="acard" data-c="' + a[1] + '">' + (a[4] ? '<div class="av ph"><img src="img/alumni/' + a[4] + '" alt="' + esc(a[0]) + '" loading="lazy"></div>' : av(a[0])) + '<b>' + esc(a[0]) + '</b><span>' + esc(a[3]) + '</span><i>' + (a[2] ? a[2] + ' &middot; ' : '') + a[1] + '</i></div>'; }).join('') + '</div>' +
      src('All 110 commitments are the ones posted by the club on azathleticsbaseball.com. Cards show initials where no verified photo exists. Brandon Compton\'s photo is his Arizona State roster headshot.') + '</div></section>';
  };

  P.schedule = function () {
    var evs = {};
    D.teams.forEach(function (t) { t.events.forEach(function (e) { (evs[e.name] = evs[e.name] || { e: e, teams: [] }).teams.push([t, e]); }); });
    var list = Object.keys(evs).map(function (k) { return evs[k]; });
    var mo = { Sep: 9, Oct: 10 }; list.sort(function (a, b) { var x = a.e.when.split(' '), y = b.e.when.split(' '); return (mo[x[0]] * 100 + +x[1]) - (mo[y[0]] * 100 + +y[1]); });
    return head('Schedule and results', 'Fall 2026 in review', list.length + ' Perfect Game events across Goodyear, Surprise and Mesa. Results shown are highlights, not every game.') +
      '<section class="sec"><div class="wrap"><div class="evs">' + list.map(function (x) {
        return '<article class="ev"><header><h3>' + esc(x.e.name) + '</h3><p>' + x.e.when + ' &middot; ' + x.e.where + '</p></header><ul class="games">' + x.teams.map(function (te) {
          var t = te[0], e = te[1], w = (e.games || []).filter(function (g) { return g[1] === 'W'; }).length;
          return '<li><span>' + t.age + '</span><b><a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></b><em>' + (e.finish ? '<strong>' + e.finish + '</strong>' : (w ? w + (w > 1 ? ' wins' : ' win') + ' shown' : '')) + (e.all ? (e.finish || w ? ', ' : '') + e.all.length + ' all tournament' : '') + '</em></li>';
        }).join('') + '</ul></article>';
      }).join('') + '</div>' + src('Events, finishes and honors from the teams\' public Perfect Game pages, December 2026.') +
      '<h2 class="h-sm">Coming up ' + sample('the club has not posted a 2027 schedule') + '</h2><div class="tbl"><table><thead><tr><th>Dates</th><th>Event</th><th>Where</th><th>Teams</th></tr></thead><tbody>' + D.upcoming.map(function (u) { return '<tr><td>' + u.when + '</td><td>' + u.name + '</td><td>' + u.where + '</td><td>' + u.who + '</td></tr>'; }).join('') + '</tbody></table></div></div></section>';
  };

  function field(l, n, t, req, opts) {
    if (opts) return '<label><span>' + l + '</span><select name="' + n + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></label>';
    if (t === 'area') return '<label class="full"><span>' + l + '</span><textarea name="' + n + '" rows="3"></textarea></label>';
    return '<label><span>' + l + '</span><input name="' + n + '" type="' + (t || 'text') + '"' + (req ? ' required' : '') + '></label>';
  }
  function done(what) { return '<div class="done" role="status"><h3>Thanks. That is how it would work.</h3><p>This is a sample site, so nothing was sent and nothing was saved. On the live site, ' + what + '</p></div>'; }
  var AGES = ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'];

  P.tryouts = function () {
    return head('Tryouts', 'Play for the Athletics', 'The club takes new players through a player interest profile, one for youth teams and one for high school teams. It is free to fill out.') +
      '<section class="sec"><div class="wrap two"><div class="tcol"><div class="path"><span>9U to 14U</span><h3>Youth teams</h3><p>' + esc(C.youthModel) + '</p></div>' +
      '<div class="path"><span>14U to 18U</span><h3>High school teams</h3><p>High school teams are built by graduating class and play a showcase schedule in front of college and professional scouts. This fall that meant Perfect Game events in Goodyear, Surprise and Mesa.</p></div>' +
      '<div class="path"><span>Coaches</span><h3>Who runs the teams</h3><p>' + esc(C.coachStandard) + '</p></div></div>' +
      '<form class="form" id="form" data-done="a coach for your age group gets this profile and reaches out."><h2>Player interest profile</h2><p class="fnote">' + sample('this form sends nothing') + '</p><div class="fgrid">' +
      field('Player first name', 'pf', '', 1) + field('Player last name', 'pl', '', 1) + field('Age group for 2027', 'age', '', 1, AGES) + field('Graduation year', 'grad', 'number') +
      field('Primary position', 'pos', '', 1, ['Pitcher', 'Catcher', 'First base', 'Middle infield', 'Third base', 'Outfield']) + field('Bats / throws', 'bt', '', 0, ['R/R', 'L/L', 'L/R', 'R/L', 'S/R']) +
      field('Current team', 'team') + field('Parent or guardian name', 'pn', '', 1) + field('Parent email', 'pe', 'email', 1) + field('Parent phone', 'pp', 'tel') + field('Anything the coaches should know', 'msg', 'area') +
      '</div><button class="btn" type="submit">Send profile</button></form></div></section>' +
      '<section class="sec alt"><div class="wrap"><div class="note flat"><h3>Already offered a spot?</h3><p>Accepted players finish registration online.</p><a class="more" href="register.html">Go to registration</a></div></div></section>';
  };

  P.register = function () {
    return head('Registration', 'Register an accepted player', 'For players who have been offered a roster spot. ' + sample('no payment is taken and nothing is sent')) +
      '<section class="sec"><div class="wrap two"><div><h2 class="h-sm">Season fees ' + sample() + '</h2><div class="tbl"><table><tbody>' + D.fees.map(function (f) { return '<tr><td>' + f[0] + '</td><td>' + f[1] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="src">The club does not post its fees. These amounts are placeholders.</p>' +
      '<div class="note"><h3>What you will need</h3><p>Player details, a parent contact, uniform sizes and a signed medical release. Payment plans are set up with the club after you register.</p></div></div>' +
      '<form class="form" id="form" data-done="the club confirms your spot and sends uniform and payment details."><h2>Player registration</h2><div class="fgrid">' +
      field('Player first name', 'pf', '', 1) + field('Player last name', 'pl', '', 1) + field('Team', 'team', '', 1, D.teams.map(function (t) { return t.age + ' ' + t.name; }).concat(['Youth team, 9U to 12U', '14U'])) + field('Date of birth', 'dob', 'date') +
      field('Jersey size', 'js', '', 0, ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('Hat size', 'hs', '', 0, ['S/M', 'M/L', 'L/XL']) +
      field('Parent or guardian name', 'pn', '', 1) + field('Parent email', 'pe', 'email', 1) + field('Parent phone', 'pp', 'tel') + field('Medical notes or allergies', 'med', 'area') +
      '<label class="full chk"><input type="checkbox" required><span>I have read the club code of conduct and medical release.</span></label></div><button class="btn" type="submit">Submit registration</button></form></div></section>';
  };

  P.lessons = function () {
    var L = D.lessons;
    return head('Instruction', 'Private lessons and camps', 'The Athletics list private instruction and lessons with their coaching staff. Pick what you want and request a time. ' + sample('lesson types, times and prices are placeholders')) +
      '<section class="sec"><div class="wrap two"><div><div class="step"><h2 class="h-sm"><em>1</em> Player age group</h2><div class="pills" id="lg">' + L.groups.map(function (g, i) { return '<button type="button" data-g="' + g + '"' + (i === 0 ? ' class="on"' : '') + '>' + g + '</button>'; }).join('') + '</div></div>' +
      '<div class="step"><h2 class="h-sm"><em>2</em> Tap what you want</h2><div class="sess" id="ls">' + L.items.map(function (it) { return '<button type="button" class="ses" data-id="' + it.id + '" data-p="' + it.price + '" aria-pressed="false"><b>' + it.name + '</b><i>' + it.len + '</i><span>$' + it.price + '</span></button>'; }).join('') + '</div><p class="src">Sample prices. The club does not post lesson rates.</p></div></div>' +
      '<form class="form" id="form" data-done="the club matches you with an instructor and confirms a time. No payment is taken online."><h2><em class="stepn">3</em> Request</h2><div class="total" id="lt"><span>Nothing picked yet</span><b>$0</b></div><div class="fgrid">' +
      field('Player name', 'pn', '', 1) + field('Player age', 'pa', 'number') + field('Parent or guardian name', 'gn', '', 1) + field('Parent email', 'pe', 'email', 1) + field('Parent phone', 'pp', 'tel') + field('Best days and times', 'when', 'area') +
      '</div><button class="btn" type="submit">Request lessons</button><p class="fnote">Sample site. Nothing is sent.</p></form></div></section>';
  };

  P.about = function () {
    var H = D.history;
    return head('About', 'The Athletics way', esc(C.mission)) +
      '<section class="sec"><div class="wrap two"><div><h2 class="h-sm">The program</h2>' + C.about.map(function (p) { return '<p class="body">' + esc(p) + '</p>'; }).join('') +
      '<h2 class="h-sm">Standard of excellence</h2>' + C.standard.map(function (p) { return '<p class="body">' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div><ol class="acro">' + C.values.map(function (v, i) { return '<li><b>' + 'ATHLETICS'[i] + '</b><span>' + v + '</span></li>'; }).join('') + '</ol></div></div></section>' +
      '<section class="band-o"><div class="wrap"><p class="kick">' + H.season + ' season</p><h2>The year the club likes to point to</h2><div class="facts on-o"><div class="fact"><b>' + H.teams + '</b><span>Teams, 9U to 14U</span></div><div class="fact"><b>' + H.finals + '</b><span>Championship games played</span></div><div class="fact"><b>' + H.titles + '</b><span>Tournament championships</span></div><div class="fact"><b>' + H.nationals + '</b><span>National championships</span></div></div><p class="src">From the club\'s own About page, which adds that the Athletics won more championships that season than any club organization in Arizona.</p></div></section>' +
      '<section class="sec" id="staff"><div class="wrap"><p class="kick">Leadership</p><h2>Who runs the club</h2><div class="staff">' + D.staff.map(function (s) { return '<div class="scard">' + av(s.name, 'big') + '<div><b>' + s.name + '</b><span>' + s.role + '</span>' + (s.phone ? '<a href="tel:' + s.phone.replace(/-/g, '') + '">' + s.phone + '</a>' : '') + '<a href="mailto:' + s.email + '">' + s.email + '</a></div></div>'; }).join('') + '</div>' +
      '<h2 class="h-sm">Coaching staff</h2><p class="body">' + esc(C.coachStandard) + '</p>' +
      '<div class="chips big">' + D.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.age + ' ' + esc(t.name) + (t.coach ? ', ' + esc(t.coach) : '') + '</a>'; }).join('') + '</div>' +
      src('High school teams are named for their head coach. Coach bios and photos are not published by the club, so none are shown; each coach gets a card here with a photo and background once supplied.') +
      '</div></section>' +
      '<section class="sec alt"><div class="wrap"><div class="note flat"><h3>A Marucci club</h3><p>Athletics teams play as Marucci Athletics, and families order team gear through the Marucci team store.</p><a class="more" href="' + C.store + '" target="_blank" rel="noopener">Marucci Team Store</a></div></div></section>' + sponsors();
  };

  P.photos = function () {
    return head('Photos', 'Banner days', 'Team photos from the club\'s website and Facebook page. Tap a photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) { return photo(p, p.wide ? 'wide' : ''); }).join('') + '</div>' +
      src('The 2026s photos are from that team\'s Facebook page, summer 2022. The rest are from azathleticsbaseball.com and date from 2018 and 2019.') + '</div></section>';
  };

  P.news = function () {
    return head('News', 'Club news', 'Results, honors and commitments from around the Athletics.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) { return '<article class="post" id="' + n.id + '"><span class="tag">' + n.tag + '</span><h2>' + esc(n.title) + '</h2><p class="when">' + n.date + '</p>' + (n.img ? '<div class="post-ph"><figure class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + n.img + '" alt="' + esc(n.imgCap) + '" loading="lazy"></figure><p class="src">' + esc(n.imgCap) + '</p></div>' : '') + n.body.map(function (b) { return '<p class="body">' + esc(b) + '</p>'; }).join('') + '<p class="src">Written for this sample from public facts. Source: ' + n.src + '.</p></article>'; }).join('') + '</div></section>';
  };

  P.contact = function () {
    return head('Contact', 'Get in touch', 'Arizona Athletics Baseball is based in Peoria, Arizona.') +
      '<section class="sec"><div class="wrap two"><div><div class="staff col">' + D.staff.map(function (s) { return '<div class="scard">' + av(s.name, 'big') + '<div><b>' + s.name + '</b><span>' + s.role + '</span>' + (s.phone ? '<a href="tel:' + s.phone.replace(/-/g, '') + '">' + s.phone + '</a>' : '') + '<a href="mailto:' + s.email + '">' + s.email + '</a></div></div>'; }).join('') + '</div>' +
      '<div class="chips big"><a href="' + C.social.x + '" target="_blank" rel="noopener">X ' + C.social.xHandle + '</a><a href="' + C.social.ig + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.store + '" target="_blank" rel="noopener">Marucci Team Store</a></div></div>' +
      '<form class="form" id="form" data-done="your message goes straight to the club office."><h2>Send a message</h2><p class="fnote">' + sample('this form sends nothing') + '</p><div class="fgrid">' + field('Your name', 'n', '', 1) + field('Email', 'e', 'email', 1) + field('I am a', 'who', '', 0, ['Parent', 'Player', 'College coach', 'Sponsor', 'Other']) + field('Player age group', 'age', '', 0, AGES) + field('Message', 'm', 'area') + '</div><button class="btn" type="submit">Send message</button></form></div></section>';
  };

  /* ---------- render and wire up ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button aria-label="Close photo">Close</button><img alt="" src="img/icon.png"></div>';

  var mb = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); document.body.classList.toggle('nav-open', o); });

  var lb = document.getElementById('lb');
  document.addEventListener('click', function (e) {
    if (e.target.matches('img[data-zoom]')) { lb.querySelector('img').src = e.target.src; lb.querySelector('img').alt = e.target.alt; lb.hidden = false; }
    else if (!lb.hidden && e.target.closest('#lb')) lb.hidden = true;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });

  function filt(fid, lid, sid, eid) {
    var f = document.getElementById(fid); if (!f) return;
    var rows = [].slice.call(document.getElementById(lid).children), s = sid && document.getElementById(sid), c = 'all';
    function run() { var q = s ? s.value.trim().toLowerCase() : '', n = 0; rows.forEach(function (r) { var ok = (c === 'all' || (c === 'commit' ? r.dataset.m === '1' : r.dataset.c === c)) && (!q || r.dataset.s.indexOf(q) > -1); r.hidden = !ok; if (ok) n++; }); if (eid) document.getElementById(eid).hidden = n > 0; }
    f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; c = b.dataset.c; [].forEach.call(f.children, function (x) { x.classList.toggle('on', x === b); }); run(); });
    if (s) s.addEventListener('input', run);
  }
  filt('pf', 'pl', 'ps', 'pe'); filt('af', 'al');

  var ls = document.getElementById('ls');
  if (ls) {
    var lt = document.getElementById('lt'), lg = document.getElementById('lg');
    lg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) [].forEach.call(lg.children, function (x) { x.classList.toggle('on', x === b); }); });
    ls.addEventListener('click', function (e) {
      var b = e.target.closest('.ses'); if (!b) return; var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
      var pk = [].filter.call(ls.children, function (x) { return x.getAttribute('aria-pressed') === 'true'; }), sum = pk.reduce(function (a, x) { return a + +x.dataset.p; }, 0);
      lt.innerHTML = '<span>' + (pk.length ? pk.length + (pk.length > 1 ? ' items' : ' item') + ' picked <i>Sample total</i>' : 'Nothing picked yet') + '</span><b>$' + sum + '</b>';
    });
  }

  var form = document.getElementById('form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (ls && !ls.querySelector('[aria-pressed="true"]')) { lt.classList.add('warn'); lt.firstChild.textContent = 'Pick at least one lesson or camp first'; lt.scrollIntoView({ block: 'center' }); return; }
    form.innerHTML = done(form.dataset.done); form.scrollIntoView({ block: 'center' });
  });
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 50);
})();
