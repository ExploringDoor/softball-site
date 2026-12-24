(function () {
  var D = window.SQZ, A = window.SQZ_AUTO;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { var p = String(n).replace(/\(.*?\)/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function ph(src, alt, cls, pos) { return '<div class="ph ' + (cls || '') + '"><img src="img/' + src + '" alt="' + esc(alt) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function zoom(src, alt, cls, pos) { return '<button type="button" class="ph zoom ' + (cls || '') + '" data-full="img/' + src + '" data-cap="' + esc(alt) + '"><img src="img/' + src + '" alt="' + esc(alt) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></button>'; }
  function head(label, title, sub) { return '<div class="sec-head">' + (label ? '<p class="label">' + esc(label) + '</p>' : '') + '<h2>' + title + '</h2>' + (sub ? '<p class="sub">' + sub + '</p>' : '') + '</div>'; }
  function pageTop(label, title, sub) { return '<section class="top"><div class="wrap"><p class="label">' + esc(label) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div><div class="stripe"></div></section>'; }
  function place(k) { var p = D.places[k]; return '<div class="place"><strong>' + esc(p.n) + '</strong><span>' + esc(p.a) + ', ' + esc(p.c) + '</span><a href="' + p.m + '" target="_blank" rel="noopener">Directions</a></div>'; }
  var sample = '<span class="sample">Sample</span>';
  var AGE_HS = { '15U': 1, '16U': 1, '17U': 1, '18U': 1 };
  var teams = A.teams;
  function teamName(t) { return 'Southern Squeeze ' + t.name; }

  /* high school players, built from the public rosters */
  var players = [], pmap = {};
  teams.forEach(function (t) {
    if (!AGE_HS[t.age] || !t.roster) return;
    t.roster.forEach(function (r) {
      var k = slug(r.n);
      if (!pmap[k]) { pmap[k] = { id: k, n: r.n, pos: r.pos, g: r.g, c: r.c || '', teams: [] }; players.push(pmap[k]); }
      if (r.c) pmap[k].c = r.c;
      pmap[k].teams.push(t);
    });
  });
  players.sort(function (a, b) { return a.g === b.g ? a.n.split(' ').pop().localeCompare(b.n.split(' ').pop()) : a.g.localeCompare(b.g); });

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['lab.html', 'The Lab'], ['tournament.html', 'Spring Invite'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var cur = { team: 'teams.html', player: 'players.html' }[page] || (page === 'home' ? 'index.html' : page + '.html');
  function header() {
    return '<header class="hdr"><div class="wrap hdr-in"><a class="brand" href="index.html"><img src="img/logo.png" alt="Southern Squeeze" width="500" height="105"></a>' +
      '<nav class="nav" id="nav">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="btn btn-teal nav-cta" href="register.html">Register</a></nav>' +
      '<button class="menu" id="menu" type="button" aria-expanded="false" aria-controls="nav"><span class="bars"><i></i><i></i><i></i></span>Menu</button></div></header>';
  }
  function footer() {
    return '<footer class="ftr"><div class="stripe"></div><div class="wrap ftr-in"><img src="img/logo.png" alt="Southern Squeeze" class="ftr-logo" width="500" height="105">' +
      '<p class="ftr-links"><a href="tel:+12393261969">' + D.phone + '</a><a href="mailto:' + D.email + '">' + D.email + '</a>' + D.social.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + s.n + '</a>'; }).join('') + '</p>' +
      '<p class="ftr-note">Sample site built for Southern Squeeze Baseball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  var P = {};

  P.home = function () {
    var hs = teams.filter(function (t) { return t.grp === 'national'; }).length, orl = teams.length - hs;
    return '<section class="hero"><div class="hero-photo"><img src="img/photos/trophy-raise.webp" alt="Fort Myers players celebrating with their championship trophy"></div>' +
      '<div class="hero-copy"><img class="hero-logo" src="img/logo.png" alt="Southern Squeeze" width="500" height="105"><p class="label">Fort Myers and Orlando, Florida</p>' +
      '<h1>Travel baseball and player development</h1><p class="lede">' + D.tagline + ' Youth teams from 8U to 14U and high school teams that play in front of college coaches.</p>' +
      '<div class="btns"><a class="btn btn-teal" href="tryouts.html">Tryouts and open practices</a><a class="btn btn-line" href="teams.html">See the teams</a></div></div></section><div class="stripe"></div>' +
      '<section class="sec nums-sec"><div class="wrap"><div class="nums">' + D.numbers.map(function (n) { return '<div class="num"><b>' + n.v + '</b><span>' + n.l + '</span></div>'; }).join('') + '</div>' +
      '<p class="fine">Commitment, draft and facility figures are the club\'s own. Tournament titles are from the club\'s public Perfect Game page.</p></div></section>' +
      '<section class="sec tint"><div class="wrap split"><figure class="fig">' + zoom('fb/team-huddle.webp', 'Southern Squeeze players kneeling together in a huddle', 'rhud') + '<figcaption>Players together in a huddle. From the club\'s Facebook page.</figcaption></figure><div>' +
      head('On the field', 'One Squeeze family') + '<p class="sub">Two results the club has shared from its 12U teams:</p><ul class="ticks" style="margin-top:14px">' + D.results.map(function (r) { return '<li><strong>' + esc(r.t) + '</strong>: ' + esc(r.r) + '</li>'; }).join('') + '</ul><p class="fine">Results from the club\'s Facebook page.</p><div class="btns"><a class="btn btn-ink" href="photos.html">See the photos</a></div></div></div></section>' +
      '<section class="sec"><div class="wrap">' + head('Two programs', 'Find your team', teams.length + ' teams are listed on the club\'s Perfect Game page for the 2026 to 27 season.') +
      '<div class="duo"><a class="duo-card" href="teams.html#national">' + ph('photos/black-jerseys.webp', 'Players and coaches in the black team jerseys', 'r43', 'center 40%') + '<div class="duo-body"><p class="label">Fort Myers</p><h3>Southwest Florida and National</h3><p>9U to 14U travel teams and ' + hs + ' high school age National teams. Home base is the Performance Lab on Alico Commerce Court.</p><span class="go">Fort Myers teams</span></div></a>' +
      '<a class="duo-card" href="teams.html#orlando">' + ph('photos/belt.webp', 'Southern Squeeze players celebrating together on the diamond', 'r43', 'center 35%') + '<div class="duo-body"><p class="label">Orlando</p><h3>Central Florida and Academy</h3><p>' + orl + ' teams from 9U up, plus Southern Squeeze Academy teams for 9th to 12th grade. Indoor work at MPH Warehouse.</p><span class="go">Orlando teams</span></div></a></div></div></section>' +
      '<section class="sec dark"><div class="wrap">' + head('Next level', 'Drafted three years running', 'Each was a 17th round pick. Four players from the program have been selected in the MLB Draft.') +
      '<div class="pros">' + D.pros.slice(0, 3).map(proCard).join('') + '</div><p class="center"><a class="btn btn-line" href="alumni.html">All college commitments</a></p></div></section>' +
      '<section class="sec"><div class="wrap split">' + '<div>' + head('Fort Myers', 'The Performance Lab', 'Three batting cages with pitching machines, HitTrax, weights and a pitching lane that adjusts to 40, 50 or 60 feet.') +
      '<ul class="ticks"><li>One hour sessions, 9 AM to 9 PM</li><li>Each cage and the lane has its own calendar</li><li>Team workouts by request</li></ul><div class="btns"><a class="btn btn-ink" href="lab.html">Book a cage</a><a class="btn btn-ghost" href="camps.html">Camps and training</a></div></div>' +
      '<div class="stack">' + zoom('fb/indoor-facility.webp', 'Players training at the indoor facility', 'r32') + ph('photos/lab-cage.webp', 'Cage work indoors', 'r169') + '</div></div></section>' +
      '<section class="sec tint"><div class="wrap">' + head('Now', 'What is coming up') + '<div class="cards3">' +
      card('Every Wednesday', 'Open practices, Fort Myers', '11U to 14U. 6:30 to 8:30 PM at South Fort Myers High School. Call ' + D.phone + ' to RSVP.', 'tryouts.html', 'Open practices') +
      card('January 11, 2027', 'Orlando spring season starts', 'Runs through May 16 with 18 weeks of practice, tournaments and two Southern Squeeze doubleheaders.', 'register.html', 'Register') +
      card('February 6 and 7, 2027', 'Southern Squeeze Spring Invite', '8U to 14U, JV and Varsity. Pool play Saturday, single elimination Sunday. Three game guarantee.', 'tournament.html', 'Enter a team') +
      '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + head('News', 'From the club') + '<div class="news-list">' + D.news.map(function (n) { return '<a class="news-row" href="news.html#' + n.id + '"><span class="date">' + n.d + '</span><strong>' + esc(n.t) + '</strong></a>'; }).join('') + '</div></div></section>' +
      cta();
  };
  function card(k, t, b, href, go) { return '<a class="card" href="' + href + '"><p class="label">' + k + '</p><h3>' + t + '</h3><p>' + b + '</p><span class="go">' + go + '</span></a>'; }
  function cta() { return '<section class="sec dark cta"><div class="wrap"><h2>Ask about a team</h2><p class="sub">Tell the coaches your player\'s age group, positions and which location works for your family.</p><div class="btns"><a class="btn btn-teal" href="tryouts.html#signup">Player interest form</a><a class="btn btn-line" href="tel:+12393261969">Call ' + D.phone + '</a></div></div></section>'; }
  function proCard(p) { return '<article class="pro">' + ph('alumni/' + p.p + '.webp', p.n, 'r45', 'center top') + '<div class="pro-body"><p class="label">' + p.tag + '</p><h3>' + esc(p.n) + '</h3><p class="pro-1">' + esc(p.l1) + '</p><p>' + esc(p.l2) + '</p><p class="mute">' + esc(p.l3) + '</p><a href="' + p.u + '" target="_blank" rel="noopener" class="go">Player profile</a></div></article>'; }

  function teamCard(t) {
    var n = t.roster ? t.roster.length + ' players' : 'Roster to come';
    return '<a class="tcard" href="team.html?id=' + t.id + '"><span class="tage">' + t.age + '</span><span class="tbody"><strong>' + esc(t.name) + '</strong><em>' + t.home + ' | ' + n + '</em></span><span class="tarrow" aria-hidden="true"></span></a>';
  }
  P.teams = function () {
    var nat = teams.filter(function (t) { return t.grp === 'national'; }), orl = teams.filter(function (t) { return t.grp === 'orlando'; });
    return pageTop('2026 to 27 season', 'Teams', teams.length + ' teams are listed on the club\'s public Perfect Game page this season, plus the Southwest Florida youth teams.') +
      '<section class="sec" id="national"><div class="wrap">' + head('Fort Myers', 'National teams', 'High school age teams based in Southwest Florida. Team names carry the graduation class and the head coach.') + '<div class="tgrid">' + nat.map(teamCard).join('') + '</div></div></section>' +
      '<section class="sec tint" id="swfl"><div class="wrap split">' + '<div>' + head('Fort Myers', 'Southwest Florida 9U to 14U', 'The club holds Fort Myers tryouts for 9U through 14U and runs open practices for 11U to 14U every Wednesday. Rosters for these teams are not posted publicly, so they are not listed here by name.') +
      '<ul class="ticks">' + D.results.filter(function (r) { return r.t === '12U Prell'; }).map(function (r) { return '<li><strong>' + esc(r.t) + '</strong>: ' + esc(r.r) + '</li>'; }).join('') + '</ul><p class="fine">Result from the club\'s Facebook page.</p>' +
      '<div class="btns"><a class="btn btn-ink" href="tryouts.html">Tryouts and open practices</a></div></div><figure class="fig">' + zoom('photos/prell-12u.webp', 'Southern Squeeze Prell 12U in the teal SQZ jerseys', 'r43') + '<figcaption>Southern Squeeze Prell 12U. Club photo.</figcaption></figure></div></section>' +
      '<section class="sec" id="orlando"><div class="wrap">' + head('Orlando', 'Orlando teams', 'Central Florida teams from 9U through high school, training indoors at MPH Warehouse.') + '<div class="tgrid">' + orl.map(teamCard).join('') + '</div></div></section>' + cta();
  };

  P.team = function () {
    var t = teams.filter(function (x) { return x.id === qs.get('id'); })[0] || teams[2];
    var hs = !!AGE_HS[t.age];
    document.title = teamName(t) + ' | Southern Squeeze Baseball';
    var facts = '<div class="facts"><div><span>Age division</span><b>' + t.age + '</b></div><div><span>Program</span><b>' + (t.grp === 'national' ? 'National, Fort Myers' : 'Orlando') + '</b></div><div><span>Hometown listed</span><b>' + t.home + '</b></div>' + (t.rec ? '<div><span>Record</span><b>' + t.rec + '</b><i>' + t.recnote + '</i></div>' : '') + '</div>';
    var notes = (t.note ? '<p class="callout">' + esc(t.note) + '</p>' : '') + (t.last ? '<p class="callout">Last season: ' + esc(t.last) + '.</p>' : '');
    var roster;
    if (t.roster) {
      roster = '<div class="tablewrap"><table class="tbl"><thead><tr><th>Player</th><th>Pos</th><th>Class</th>' + (hs ? '<th>College</th>' : '') + '</tr></thead><tbody>' + t.roster.map(function (r) {
        var nm = hs ? '<a href="player.html?id=' + slug(r.n) + '">' + esc(r.n) + '</a>' : esc(r.n);
        return '<tr><td>' + nm + '</td><td>' + esc(r.pos || '') + '</td><td>' + r.g + '</td>' + (hs ? '<td>' + (r.c ? '<span class="commit">' + esc(r.c) + '</span>' : '') + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div><p class="fine">Roster as listed on the team\'s public Perfect Game page, December 2026.' + (hs ? '' : ' Players 14U and under are shown by first name and last initial.') + '</p>';
    } else {
      roster = '<div class="empty"><strong>Roster to come</strong><p>This team does not have a public roster for the 2026 to 27 season yet. On the live site a coach adds players here in about a minute, from a phone.</p></div>';
    }
    var ev = t.events ? '<div class="evs">' + t.events.map(function (e) { return '<div class="ev"><span class="date">' + e[0] + '</span><strong>' + esc(e[1]) + '</strong><em>' + e[2] + (e[3] ? ' | ' + e[3] : '') + '</em></div>'; }).join('') + '</div><p class="fine">Tournaments entered, from Perfect Game. Results shown on this site are highlights.</p>' : '<div class="empty"><strong>Schedule to come</strong><p>No tournaments are posted for this team yet.</p></div>';
    return '<section class="top team-top"><div class="wrap"><a class="back" href="teams.html">All teams</a><div class="team-title"><span class="bigage">' + t.age + '</span><div><p class="label">Southern Squeeze</p><h1>' + esc(t.name) + '</h1></div></div></div><div class="stripe"></div></section>' +
      '<section class="sec"><div class="wrap">' + facts + notes + head('', 'Roster') + roster + '</div></section>' +
      '<section class="sec tint"><div class="wrap">' + head('', 'Tournaments') + ev + '</div></section>' + cta();
  };

  function playerCard(p) {
    return '<a class="pcard" href="player.html?id=' + p.id + '">' + (p.id === 'juan-duque-crespo' ? '<span class="av av-img"><img src="img/alumni/duque.webp" alt="Juan Duque Crespo"></span>' : '<span class="av">' + ini(p.n) + '</span>') +
      '<span class="pbody"><strong>' + esc(p.n) + '</strong><em>' + esc(p.pos || 'Player') + ' | Class of ' + p.g + '</em>' + (p.c ? '<span class="commit">' + esc(p.c) + '</span>' : '') + '</span></a>';
  }
  P.players = function () {
    var years = []; players.forEach(function (p) { if (years.indexOf(p.g) < 0) years.push(p.g); }); years.sort();
    return pageTop('For college coaches', 'Players', players.length + ' high school age players from the public rosters of the National and Orlando teams. Tap a player for the recruiting page.') +
      '<section class="sec"><div class="wrap"><div class="filters" id="pf"><button class="chip on" data-y="">All classes</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '">' + y + '</button>'; }).join('') + '<button class="chip" data-y="c">Committed</button></div>' +
      '<div class="pgrid" id="pg">' + players.map(playerCard).join('') + '</div><p class="fine">Name, position, class and commitment as listed on public Perfect Game rosters. Nothing else about a player is shown unless the family adds it. <a href="player.html?id=sample">See a full sample profile.</a></p></div></section>';
  };
  P.player = function () {
    var id = qs.get('id');
    if (id === 'sample' || !pmap[id]) return samplePlayer();
    var p = pmap[id], hon = A.honors[p.n] || [];
    document.title = p.n + ' | Southern Squeeze Baseball';
    var duq = id === 'juan-duque-crespo';
    return '<section class="top"><div class="wrap"><a class="back" href="players.html">All players</a><div class="ptop">' + (duq ? '<button type="button" class="pav pav-img zoom" data-full="img/alumni/duque-graphic.webp" data-cap="Club commitment announcement"><img src="img/alumni/duque.webp" alt="Juan Duque Crespo"></button>' : '<span class="pav">' + ini(p.n) + '</span>') +
      '<div><p class="label">Class of ' + p.g + '</p><h1>' + esc(p.n) + '</h1><p class="lede">' + esc(p.pos || 'Player') + ' | ' + p.teams.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(teamName(t)) + '</a>'; }).join(', ') + '</p>' + (p.c ? '<p><span class="commit big">Committed: ' + esc(p.c) + '</span></p>' : '') + '</div></div></div><div class="stripe"></div></section>' +
      '<section class="sec"><div class="wrap narrow">' +
      (hon.length ? head('', 'Honors') + '<ul class="ticks">' + hon.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul><p class="fine">From Perfect Game event awards.</p>' : '') +
      head('', 'Recruiting profile') + '<div class="empty"><strong>Measurables, video and academics</strong><p>These sections stay empty until the player\'s family fills them in. Nothing is published about a player without a parent\'s say so.</p><a class="btn btn-ink" href="player.html?id=sample">See a full sample profile</a></div>' +
      head('', 'Coach contact') + '<p>College coaches can reach the Southern Squeeze staff about this player at <a href="mailto:' + D.email + '">' + D.email + '</a> or ' + D.phone + '.</p></div></section>';
  };
  function samplePlayer() {
    document.title = 'Sample Player | Southern Squeeze Baseball';
    var rows = [['Height and weight', '6 ft 1, 180'], ['Bats and throws', 'R / R'], ['Fastball', '86 to 88, top 89'], ['60 yard dash', '7.05'], ['Exit velocity', '91'], ['High school', 'Sample High School'], ['Academics', 'Honor roll']];
    return '<section class="top"><div class="wrap"><a class="back" href="players.html">All players</a><div class="ptop"><span class="pav">SP</span><div><p class="label">Class of 2028 ' + sample + '</p><h1>Sample Player</h1><p class="lede">RHP / OF | Southern Squeeze National</p></div></div><p class="banner">This page is a sample. The player is made up to show what a family can publish. Every figure below is a placeholder.</p></div><div class="stripe"></div></section>' +
      '<section class="sec"><div class="wrap narrow">' + head('', 'Measurables ' + sample) + '<div class="tablewrap"><table class="tbl kv"><tbody>' + rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + ' ' + sample + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      head('', 'Video ' + sample) + '<div class="empty"><strong>Game clips and bullpen video</strong><p>Families paste a link from YouTube or Hudl. Nothing plays on its own.</p></div>' +
      head('', 'Summer schedule ' + sample) + '<div class="evs"><div class="ev"><span class="date">Sample date</span><strong>Sample tournament</strong><em>Fort Myers, FL</em></div></div>' +
      head('', 'Coach contact') + '<p>College coaches reach the club staff, not the player: <a href="mailto:' + D.email + '">' + D.email + '</a>.</p></div></section>';
  }

  function alumCard(c) {
    var inner = c.p ? '<span class="av av-img"><img src="img/alumni/' + c.p + '.webp" alt="' + esc(c.n) + '" loading="lazy"></span>' : '<span class="av">' + ini(c.n) + '</span>';
    return '<div class="acard" data-y="' + c.y + '" data-s="' + esc((c.n + ' ' + c.c).toLowerCase()) + '">' + inner + '<span class="pbody"><strong>' + esc(c.n) + '</strong><em>' + esc(c.c) + '</em><span class="yr">Class of ' + c.y + '</span></span></div>';
  }
  P.alumni = function () {
    var cs = A.commits, years = []; cs.forEach(function (c) { if (years.indexOf(c.y) < 0) years.push(c.y); });
    return pageTop('Next level', 'Alumni and commitments', 'More than 250 college commitments and four MLB Draft selections, by the club\'s count. ' + cs.length + ' commitments are listed here by name, straight from the club\'s directory.') +
      '<section class="sec dark"><div class="wrap">' + head('Professional baseball', 'Draft picks and pro signings') + '<div class="pros five">' + D.pros.map(proCard).join('') + '</div></div></section>' +
      '<section class="sec tint"><div class="wrap split">' + '<figure class="fig narrowfig">' + zoom('alumni/duque.webp', 'Juan Duque, 2028 pitcher committed to Florida Gulf Coast University', 'r45', 'center top').replace('data-full="img/alumni/duque.webp"', 'data-full="img/alumni/duque-graphic.webp"') + '<figcaption>Tap for the club\'s announcement.</figcaption></figure><div>' + head('Latest', 'Juan Duque commits to FGCU', 'The 2028 right hander from Orlando announced for Florida Gulf Coast University. He was named All Tournament at the 2026 PG 16U WWBA National Championship and the 2026 PG 16U World Series.') + '<a class="btn btn-ink" href="player.html?id=juan-duque-crespo">Player page</a></div></div></section>' +
      '<section class="sec"><div class="wrap">' + head('College baseball', 'Commitments by class') + '<div class="filters" id="af"><button class="chip on" data-y="">All</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
      '<label class="search"><span>Search a player or college</span><input type="search" id="as" placeholder="Try Santa Fe or Villanova" autocomplete="off"></label>' +
      '<p class="fine" id="ac"></p><div class="pgrid agrid" id="ag">' + cs.map(alumCard).join('') + '</div><p class="fine">Names and colleges as the club lists them. Photos are official college roster headshots, shown only where the name and school match.</p></div></section>';
  };

  var MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  function evDate(s) { var m = s.match(/^([A-Z][a-z]{2}) (\d+).*?(\d{4})$/); return m ? new Date(+m[3], MON[m[1]], +m[2]).getTime() : 0; }
  P.schedule = function () {
    var by = {}, list = [];
    teams.forEach(function (t) { (t.events || []).forEach(function (e) { if (evDate(e[0]) < new Date(2026, 7, 15).getTime()) return; var k = e[0] + e[1]; if (!by[k]) { by[k] = { d: e[0], n: e[1], w: e[2], ts: [] }; list.push(by[k]); } by[k].ts.push(t); }); });
    list.sort(function (a, b) { return evDate(b.d) - evDate(a.d); });
    return pageTop('2026 to 27', 'Schedule and results', 'What is next on the calendar, the fall tournament slate and the titles the club has won.') +
      '<section class="sec"><div class="wrap">' + head('Coming up', 'On the calendar') + '<div class="evs">' +
      '<div class="ev"><span class="date">Every Wednesday</span><strong>Open practices, 11U to 14U</strong><em>South Fort Myers High School | 6:30 to 8:30 PM</em></div>' +
      '<div class="ev"><span class="date">Jan 11, 2027</span><strong>Orlando spring season begins</strong><em>Runs through May 16 | 18 weeks of practice</em></div>' +
      '<div class="ev"><span class="date">Feb 6 to 7, 2027</span><strong><a href="tournament.html">Southern Squeeze Spring Invite</a></strong><em>Ocoee, Conway Little League and Bishop Moore | 8U to 14U, JV, Varsity</em></div>' +
      '<div class="ev"><span class="date">Summer 2027</span><strong>SWFL Summer Tryout and Summer Trycase</strong><em>Grad years 2027 to 2031 | Dates not posted yet</em></div></div>' +
      '<p class="fine">Spring 2027 game schedules are not posted yet. On the live site each team\'s schedule and scores update from the coach\'s phone.</p></div></section>' +
      '<section class="sec dark"><div class="wrap">' + head('Titles', 'Perfect Game championships', 'Six tournament titles and 45 top three finishes are credited to Southern Squeeze teams on Perfect Game.') +
      '<div class="titles">' + D.titles.map(function (t) { return '<div class="title"><span class="ty">' + t.y + '</span><div><strong>' + esc(t.e) + '</strong><em>' + esc(t.t) + (t.x ? ' | ' + t.x : '') + '</em></div><span class="champ">Champion</span></div>'; }).join('') + '</div>' +
      '<h3 class="h3">Tournament MVPs</h3><div class="mvps">' + D.mvps.map(function (m) { return '<div class="mvp"><strong>' + esc(m[0]) + '</strong><em>' + m[1] + ', ' + esc(m[2]) + '</em></div>'; }).join('') + '</div>' +
      '<p class="fine">Results shown are highlights, not a full record. Source: the club\'s public Perfect Game organization page.</p></div></section>' +
      '<section class="sec"><div class="wrap">' + head('Fall 2026', 'Tournaments played', 'Perfect Game events entered by this season\'s teams.') + '<div class="evs">' + list.map(function (e) { return '<div class="ev"><span class="date">' + e.d + '</span><strong>' + esc(e.n) + '</strong><em>' + e.w + ' | ' + e.ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join(', ') + '</em></div>'; }).join('') + '</div></div></section>';
  };

  function field(l, n, type, extra) { return '<label class="f"><span>' + l + '</span><input name="' + n + '" type="' + (type || 'text') + '" ' + (extra || 'required') + '></label>'; }
  function sel(l, n, opts) { return '<label class="f"><span>' + l + '</span><select name="' + n + '" required><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></label>'; }
  var POS = ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield', 'Utility', 'Still exploring'];
  var AGES = ['8U', '9U', '10U', '11U', '12U', '13U', '14U', 'High school'];
  function sentBox() { return '<div class="sent" hidden><strong>Thanks. This is a sample site, so nothing was sent.</strong><p>On the live site this goes straight to the Southern Squeeze staff and the family gets a confirmation email.</p></div>'; }
  function chips(name, arr, multi) { return '<div class="chips" data-name="' + name + '"' + (multi ? ' data-multi="1"' : '') + '>' + arr.map(function (a) { var v = typeof a === 'string' ? a : a.v, l = typeof a === 'string' ? a : a.l; return '<button type="button" class="chip" data-v="' + esc(v) + '">' + l + '</button>'; }).join('') + '</div>'; }

  P.tryouts = function () {
    return pageTop('Join the club', 'Tryouts and open practices', 'Tryouts are free. Players only need to attend one date.') +
      '<section class="sec"><div class="wrap"><p class="banner">The posted Spring 2027 tryout dates have passed. Missed them? Come to an open practice or send the interest form and a coach will set up an evaluation.</p>' +
      '<div class="cards2"><div class="card static"><p class="label">Fort Myers | Every Wednesday</p><h3>Open practices</h3><p>Ages 11U, 12U, 13U and 14U. 6:30 to 8:30 PM. Meet the coaches and get to know the program. Call ' + D.phone + ' to RSVP.</p>' + place('sfm') + '</div>' +
      '<div class="card static"><p class="label">Orlando | Monday to Thursday</p><h3>Homeschool training</h3><p>Southern Squeeze Academy trains during the school day at MPH Warehouse. First workout free. Call Dejai Oliver at (407) 947-1881.</p>' + place('mph') + '</div></div></div></section>' +
      '<section class="sec tint"><div class="wrap">' + head('Spring 2027', 'Tryout dates as posted') + '<div class="cards3">' +
      '<div class="card static">' + zoom('flyers/tryouts-fort-myers.webp', 'Spring 2027 Fort Myers tryout flyer', 'flyer') + '<p class="label">Fort Myers | 9U to 14U</p><h3>South Fort Myers High School</h3><p>Tuesday, December 8: 9U and 10U.<br>Wednesday, December 9: 11U to 14U.<br>Check in 6:00 PM both days.</p><p class="mute">Questions: Coach Artie, 772-584-7388.</p></div>' +
      '<div class="card static">' + zoom('flyers/tryouts-orlando.webp', 'Spring 2027 Orlando tryout flyer', 'flyer') + '<p class="label">Orlando | 8U to 14U and Academy</p><h3>Conway Little League</h3><p>November 14 and 21, December 5, 12 and 19.<br>Check in 9:00 AM, start 9:15 AM.<br>4400 Kennedy Ave, Orlando.</p></div>' +
      '<div class="card static"><p class="label">Lake County</p><h3>East Ridge High School</h3><p>November 6, 13 and 20.<br>Check in 6:00 PM, start 6:15 PM.<br>13322 Excalibur Rd, Clermont.</p><p class="label" style="margin-top:18px">Summer 2027</p><h3>SWFL Summer Tryout and Trycase</h3><p>Grad years 2027 to 2031. A trycase is a tryout and showcase in one. Dates not posted yet.</p></div></div></div></section>' +
      '<section class="sec" id="signup"><div class="wrap narrow">' + head('Interest form', 'Tell us about your player', 'No payment and no roster commitment.') +
      '<form class="form" data-sample>' + '<p class="flabel">1. Choose your location</p>' + chips('loc', ['Fort Myers', 'Orlando']) + '<p class="flabel">2. Age group</p>' + chips('age', AGES) +
      '<p class="flabel">3. Player</p><div class="frow">' + field('Player name', 'player') + sel('Primary position', 'pos', POS) + '</div><div class="frow">' + field('High school graduation year', 'grad', 'text', 'inputmode="numeric" placeholder="2031"') + field('Current team (optional)', 'team', 'text', '') + '</div>' +
      '<p class="flabel">4. Parent or guardian</p><div class="frow">' + field('Parent or guardian name', 'parent') + field('Phone', 'phone', 'tel') + '</div>' + field('Email', 'email', 'email') +
      '<label class="f"><span>Anything else we should know? (optional)</span><textarea name="note" rows="3"></textarea></label><button class="btn btn-ink wide" type="submit">Send player interest</button></form>' + sentBox() + '</div></section>';
  };

  P.register = function () {
    var pr = D.programs;
    return pageTop('Sign up', 'Register', 'Pick a program, fill in the player and parent details, and you are done. This sample takes no payment.') +
      '<section class="sec"><div class="wrap narrow"><form class="form" data-sample id="regform"><p class="flabel">1. Choose a program</p><div class="plist" data-name="program">' +
      pr.map(function (p) { return '<button type="button" class="pitem" data-v="' + p.id + '"' + (p.link ? ' data-link="' + p.link + '"' : '') + '><span class="pw">' + p.w + '</span><strong>' + esc(p.n) + '</strong><em>' + esc(p.d) + '</em><b>' + (p.fee ? p.fee : 'Fee: ask the club') + '</b></button>'; }).join('') + '</div>' +
      '<p class="fine">Programs are the ones open on the club\'s registration page. The club posts a fee only for the Affiliate membership.</p>' +
      '<p class="flabel">2. Player</p><div class="frow">' + field('Player first name', 'first') + field('Player last name', 'last') + '</div><div class="frow">' + field('Date of birth', 'dob', 'date') + sel('Primary position', 'pos', POS) + '</div>' +
      '<p class="flabel">3. Parent or guardian</p><div class="frow">' + field('Name', 'parent') + field('Phone', 'phone', 'tel') + '</div>' + field('Email', 'email', 'email') +
      '<label class="check"><input type="checkbox" required><span>I am the player\'s parent or guardian and I have read the refund policy below.</span></label>' +
      '<div class="total"><span>Program</span><b id="regpick">None chosen</b></div><button class="btn btn-ink wide" type="submit">Submit registration</button><p class="fine">Sample registration. No card fields, nothing is charged and nothing is sent.</p></form>' + sentBox() + '</div></section>' +
      '<section class="sec tint"><div class="wrap narrow">' + head('', 'Refund policy, in short') + '<ul class="ticks"><li>Accepting a roster spot and paying is a commitment to the full season. Roster deposits are nonrefundable and apply to the season fee.</li><li>Camps and showcases: 14 or more days out, refund less a 10% administrative fee. 7 to 13 days out, 50%. Under 7 days, no refund.</li><li>Affiliate membership renews monthly and can be cancelled before the next billing date.</li><li>Injuries are reviewed one at a time with a note from a licensed medical provider.</li></ul><p class="fine">Summary of the club\'s published refund and cancellation policy.</p></div></section>';
  };

  /* camps and training: tap sessions, running total */
  var CAMPS = [
    { id: 'holiday', n: 'Holiday break camp', w: 'MPH Warehouse, Orlando', k: 'Ages 5 to 12 | 9:00 AM to noon', real: 'Held November 23, 24 and 25, 2026 as the Thanksgiving Camp. Prices are the club\'s: $60 for one day, $100 for two, $135 for all three. Camp shirt included.',
      ages: ['5', '6', '7', '8', '9', '10', '11', '12'], ageLabel: 'Player age', opts: [{ v: 'Day 1', l: 'Day 1<small>Mon, 9 to noon</small>' }, { v: 'Day 2', l: 'Day 2<small>Tue, 9 to noon</small>' }, { v: 'Day 3', l: 'Day 3<small>Wed, 9 to noon</small>' }],
      price: function (n) { return [0, 60, 100, 135][n]; }, priceNote: 'Club prices', bring: 'Bring a glove, bat, helmet, snack and water bottle.' },
    { id: 'winter', n: 'Winter Workouts', w: 'Fort Myers', k: 'Hitting, speed, agility, strength and conditioning', real: 'A real program on the club\'s registration page. The club does not post session dates or a price, so the sessions and the price below are samples.',
      ages: ['9U', '10U', '11U', '12U', '13U', '14U', 'High school'], ageLabel: 'Age group', opts: [{ v: 'Week 1', l: 'Week 1<small>Sample dates</small>' }, { v: 'Week 2', l: 'Week 2<small>Sample dates</small>' }, { v: 'Week 3', l: 'Week 3<small>Sample dates</small>' }, { v: 'Week 4', l: 'Week 4<small>Sample dates</small>' }],
      price: function (n) { return n * 40; }, priceNote: 'Sample price, $40 a week', samp: 1 },
    { id: 'homeschool', n: 'Homeschool training', w: 'MPH Warehouse, Orlando', k: 'Monday to Thursday | Southern Squeeze Academy', real: 'Morning session 9:00 AM to 12:00 PM, afternoon session 1:00 PM to 4:00 PM. First workout free. Step Up for Students accepted.',
      ages: ['Elementary', 'Middle school', 'High school'], ageLabel: 'Grade level', opts: [{ v: 'Mon AM', l: 'Monday<small>9 to 12</small>' }, { v: 'Mon PM', l: 'Monday<small>1 to 4</small>' }, { v: 'Tue AM', l: 'Tuesday<small>9 to 12</small>' }, { v: 'Tue PM', l: 'Tuesday<small>1 to 4</small>' }, { v: 'Wed AM', l: 'Wednesday<small>9 to 12</small>' }, { v: 'Wed PM', l: 'Wednesday<small>1 to 4</small>' }, { v: 'Thu AM', l: 'Thursday<small>9 to 12</small>' }, { v: 'Thu PM', l: 'Thursday<small>1 to 4</small>' }],
      price: function () { return 0; }, priceNote: 'First workout free', one: 1 }
  ];
  P.camps = function () {
    return pageTop('Camps and training', 'Camps, workouts and training', 'Seasonal camps, winter work and daytime training for homeschool players. Pick a program, tap your sessions and send it in.') +
      '<section class="sec"><div class="wrap split">' + '<figure class="fig">' + zoom('fb/camp-group.webp', 'Camp group with instructors at the indoor facility', 'r32') + '<figcaption>Camp group at the indoor facility. From the club\'s Facebook page.</figcaption></figure>' + '<div>' + head('What the club runs', 'Four ways to get extra work') + '<ul class="ticks"><li><strong>Holiday camps</strong> for ages 5 to 12 at MPH Warehouse in Orlando: hitting, fielding, throwing, games and competitions.</li><li><strong>Winter Workouts</strong> in Fort Myers to get ready for spring.</li><li><strong>Homeschool training</strong> Monday through Thursday in Orlando. First workout free.</li><li><strong>SQZ Team Affiliates</strong> membership, $75 per player per month: one weekly 90 minute team practice plus individual facility time.</li></ul></div></div></section>' +
      '<section class="sec tint" id="signup"><div class="wrap narrow">' + head('Sign up', 'Pick a program') + '<div class="tabs" id="camptabs">' + CAMPS.map(function (c, i) { return '<button type="button" class="tab' + (i ? '' : ' on') + '" data-i="' + i + '">' + c.n + '</button>'; }).join('') + '</div><div id="campform"></div></div></section>';
  };
  function campForm(c) {
    return '<form class="form" data-sample data-camp="' + c.id + '"><div class="campinfo"><h3>' + c.n + (c.samp ? ' ' + sample : '') + '</h3><p class="label">' + c.w + ' | ' + c.k + '</p><p>' + c.real + '</p>' + (c.bring ? '<p class="mute">' + c.bring + '</p>' : '') + '</div>' +
      '<p class="flabel">1. ' + c.ageLabel + '</p>' + chips('age', c.ages) + '<p class="flabel">2. Tap your ' + (c.one ? 'first workout' : 'sessions') + '</p>' + chips('sess', c.opts, !c.one) +
      '<div class="total"><span id="ctline">No sessions picked</span><b id="ctotal">$0</b></div><p class="fine">' + c.priceNote + '.</p>' +
      '<p class="flabel">3. Player and parent</p><div class="frow">' + field('Player name', 'player') + field('Parent or guardian name', 'parent') + '</div><div class="frow">' + field('Phone', 'phone', 'tel') + field('Email', 'email', 'email') + '</div><button class="btn btn-ink wide" type="submit">Reserve a spot</button><p class="fine">Sample sign up. No payment is taken and nothing is sent.</p></form>' + sentBox();
  }

  P.lab = function () {
    var days = [], now = new Date(), wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mo = Object.keys(MON);
    for (var i = 1; i <= 8; i++) { var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); days.push({ v: wd[d.getDay()] + ' ' + mo[d.getMonth()] + ' ' + d.getDate(), l: wd[d.getDay()] + '<small>' + mo[d.getMonth()] + ' ' + d.getDate() + '</small>', we: d.getDay() === 0 || d.getDay() === 6 }); }
    window.__labdays = days;
    return pageTop('Fort Myers', 'Southern Squeeze Performance Lab', 'Indoor batting cages and baseball training. Get swings in before a weekend tournament or throw a bullpen when the fields are wet.') +
      '<section class="sec"><div class="wrap split"><div class="stack">' + zoom('fb/indoor-facility.webp', 'Players training at the indoor facility', 'r32') + ph('photos/lab-cage.webp', 'Cage work indoors', 'r169') + '<p class="fine">Indoor training photos from the club\'s own pages.</p></div><div>' + head('The facility', 'What is inside') +
      '<div class="feat"><div><b>3</b><span>Batting cages, each with a pitching machine</span></div><div><b>40 50 60</b><span>Pitching lane distances, in feet</span></div><div><b>HitTrax</b><span>Exit velocity, launch angle and where the ball would land</span></div><div><b>Weights</b><span>For players following a strength program</span></div></div>' + place('lab') +
      '<p class="mute">Sessions run 60 minutes with start times from 9 AM. Weekdays from 6 PM to 9 PM are reserved. Weekends run 9 AM to 10 PM. Requests are confirmed by staff, so wait for the confirmation email before heading over.</p></div></div></section>' +
      '<section class="sec tint" id="book"><div class="wrap narrow">' + head('Book', 'Request a session') + '<form class="form" data-sample id="labform"><p class="flabel">1. Training space</p>' + chips('space', ['Cage 1', 'Cage 2', 'Cage 3', { v: 'Pitching Lane', l: 'Pitching Lane' }]) +
      '<div id="lanedist" hidden><p class="flabel">Lane distance</p>' + chips('dist', ['40 ft', '50 ft', '60 ft']) + '</div><p class="flabel">2. Day</p>' + chips('day', days) + '<p class="flabel">3. Start times, one hour each</p><div id="slots"><p class="mute">Pick a day to see times.</p></div>' +
      '<div class="total"><span id="ltline">No sessions picked</span><b id="ltotal">$0</b></div><p class="fine">' + sample + ' rate of $40 per hour. The club does not post a rate.</p>' +
      '<p class="flabel">4. Your details</p><div class="frow">' + field('Your name', 'name') + field('Team, player or coach name (optional)', 'who', 'text', '') + '</div><div class="frow">' + field('Phone', 'phone', 'tel') + field('Email', 'email', 'email') + '</div><button class="btn btn-ink wide" type="submit">Request this time</button><p class="fine">Sample request. Nothing is held and nothing is sent.</p></form>' + sentBox() + '</div></section>' +
      '<section class="sec"><div class="wrap narrow">' + head('', 'Before you visit') + '<div class="faq">' +
      faq('Which batting cage should I request?', 'All three cages have pitching machines. Pick the one that fits your schedule. If you want to use HitTrax, check with the staff before booking.') +
      faq('Can I book a bullpen without a cage?', 'Yes. Choose the Pitching Lane. It has its own calendar and can be set to 40, 50 or 60 feet.') +
      faq('How does a coach reserve more than one cage?', 'Each request holds one space for one hour. For a team practice, email ' + D.email + ' with your team name, date, start time and the spaces you need.') +
      faq('How do I change or cancel?', 'Reply to your confirmation email or contact ' + D.email + ' with the name on the request, date, time and training space.') + '</div>' +
      '<h3 class="h3">Orlando</h3>' + place('mph') + '<p class="mute">Orlando teams and the Southern Squeeze Academy train indoors at MPH Warehouse.</p></div></section>';
  };
  function faq(q, a) { return '<details><summary>' + q + '</summary><p>' + a + '</p></details>'; }

  P.tournament = function () {
    return pageTop('February 6 and 7, 2027', 'Southern Squeeze Spring Invite', 'A two day tournament in the Orlando area. Pool play on Saturday, single elimination on Sunday. Every team is scheduled for three games, weather permitting.') +
      '<section class="sec"><div class="wrap">' + head('Divisions', 'Where you play') + '<div class="cards3"><div class="card static"><p class="label">8U to 12U</p><h3>Ocoee</h3><p>Five youth divisions: 8U, 9U, 10U, 11U and 12U.</p></div><div class="card static"><p class="label">13U and 14U</p><h3>Conway Little League</h3><p>4400 Kennedy Ave, Orlando.</p></div><div class="card static"><p class="label">High school</p><h3>Bishop Moore</h3><p>JV and Varsity divisions.</p></div></div></div></section>' +
      '<section class="sec tint" id="enter"><div class="wrap narrow">' + head('Enter', 'Register a team') + '<form class="form" data-sample id="tform"><p class="flabel">1. Division</p>' + chips('div', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', 'JV', 'Varsity']) +
      '<div class="total"><span id="ttline">Pick a division</span><b id="ttotal">$0</b></div><p class="fine">' + sample + ' entry fee of $450 for youth and $550 for high school divisions. The club does not post the entry fee.</p>' +
      '<p class="flabel">2. Team</p><div class="frow">' + field('Team name', 'team') + field('City', 'city') + '</div><p class="flabel">3. Coach</p><div class="frow">' + field('Head coach name', 'coach') + field('Phone', 'phone', 'tel') + '</div>' + field('Email', 'email', 'email') +
      '<button class="btn btn-ink wide" type="submit">Enter this team</button><p class="fine">Sample entry. No payment is taken and nothing is sent.</p></form>' + sentBox() + '</div></section>' +
      '<section class="sec"><div class="wrap narrow">' + head('', 'Withdrawals and weather') + '<div class="tablewrap"><table class="tbl kv"><tbody><tr><th>More than 30 days out</th><td>Refund less a $100 administrative fee</td></tr><tr><th>15 to 30 days out</th><td>50% refund</td></tr><tr><th>14 days or fewer</th><td>Entry fee is nonrefundable</td></tr><tr><th>Weather, no games played</th><td>Full refund or credit</td></tr><tr><th>Weather, one game played</th><td>50% refund or credit</td></tr><tr><th>Weather, two or more games</th><td>No refund</td></tr></tbody></table></div><p class="fine">From the club\'s published tournament refund policy.</p></div></section>';
  };

  P.coaches = function () {
    return pageTop('About', 'Coaches and club', 'Developing champions. Building futures. Creating opportunities.') +
      '<section class="sec"><div class="wrap">' + head('Staff', 'Meet the coaches') + '<div class="staff">' + D.staff.map(function (s) {
        return '<article class="coach">' + (s.p ? ph('staff/' + s.p + '.webp', s.n, 'r87', 'center 20%') : '<div class="ph r87 noimg"><span>' + ini(s.n) + '</span></div>') + '<div class="coach-body"><p class="label">' + s.r + '</p><h3>' + s.n + '</h3><p class="mute">' + s.sub + '</p>' + s.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '</div></article>';
      }).join('') + '</div><p class="fine">Head coaches for each team are named in the team name on the Teams page. Coaching assignments can change by season.</p></div></section>' +
      '<section class="sec dark"><div class="wrap split"><div>' + head('The club', 'More than travel baseball', 'Southern Squeeze Baseball is a competitive youth travel baseball and player development organization with programs in Fort Myers and Orlando.') +
      '<p>The mission is to give young players the coaching, training environment, competition and personal development they need to reach their full potential, on and off the field.</p><p>Fort Myers serves families from Cape Coral, Estero, Bonita Springs, Naples, Lehigh Acres and Punta Gorda. Orlando serves Kissimmee, Winter Garden, Clermont, Davenport and Lake Nona.</p></div>' + ph('photos/huddle.webp', 'Players gathered around a coach on the field', 'r45', 'center 60%') + '</div></section>' +
      '<section class="sec"><div class="wrap">' + head('Philosophy', 'Five things the coaches teach') + '<ol class="focus">' + D.focus.map(function (f) { return '<li><strong>' + f[0] + '</strong><span>' + f[1] + '</span></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec tint"><div class="wrap narrow">' + head('', 'Parent questions') + '<div class="faq">' +
      faq('Which ages can play?', 'Southern Squeeze has offered 8U through 14U travel teams and high school opportunities. Ask about the age cutoff and openings for your season.') +
      faq('What does a season cost?', 'Ask for the current fee for your team and season, what it covers and when payments are due. Check whether uniforms, tournament entry and overnight travel are included.') +
      faq('What is the difference between a tryout and a showcase?', 'A tryout helps coaches evaluate a player for a team. A showcase gives high school players a chance to show skills for recruiting. A trycase does both.') +
      faq('Where do I get team gear?', 'Uniforms and fan gear are ordered through the club\'s Wilson Team Shop store. The game day set is a teal, a black and a white jersey, a black SQZ hat, a black belt and two pairs of white pants.') + '</div></div></section>' + cta();
  };

  P.photos = function () {
    return pageTop('Gallery', 'Photos', 'Photos from the club\'s own pages. Tap any photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p, i) { return '<figure class="' + (p.tall ? 'tall' : '') + '">' + zoom((p.r ? 'fb/' : 'photos/') + p.f + '.webp', p.c, p.r || (p.tall ? 'r34' : 'r43')).replace('loading="lazy"', i < 3 ? '' : 'loading="lazy"') + '<figcaption>' + esc(p.c) + '</figcaption></figure>'; }).join('') + '</div></div></section>';
  };

  P.news = function () {
    return pageTop('From the club', 'News') + '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) {
      return '<article class="post" id="' + n.id + '"><p class="date">' + n.d + '</p><h2>' + esc(n.t) + '</h2><div class="post-in">' + zoom('flyers/' + n.f + '.webp', n.t + ' flyer', 'flyer') + '<div>' + n.b.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div></div></article>';
    }).join('') + '</div></section>';
  };

  P.contact = function () {
    return pageTop('Get in touch', 'Contact', 'For team questions, include your preferred location and age group.') +
      '<section class="sec"><div class="wrap split"><div><div class="contact-big"><a href="tel:+12393261969">' + D.phone + '</a><a href="mailto:' + D.email + '">' + D.email + '</a></div>' +
      '<h3 class="h3">Fort Myers</h3>' + place('lab') + '<h3 class="h3">Orlando</h3>' + place('mph') + '<p class="mute">Orlando and Academy questions: Dejai Oliver, (407) 947-1881.</p>' +
      '<h3 class="h3">Follow</h3><p class="socials">' + D.social.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + s.n + '</a>'; }).join('') + '</p></div>' +
      '<div><form class="form" data-sample>' + '<p class="flabel">Send a message</p>' + chips('loc', ['Fort Myers', 'Orlando']) + '<div class="frow">' + field('Your name', 'name') + field('Phone', 'phone', 'tel') + '</div>' + field('Email', 'email', 'email') + '<label class="f"><span>Message</span><textarea name="msg" rows="4" required></textarea></label><button class="btn btn-ink wide" type="submit">Send message</button></form>' + sentBox() + '</div></div></section>';
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button type="button" class="lb-x" id="lbx">Close</button><img alt="" id="lbi"><p id="lbc"></p></div>';

  /* behavior */
  var menu = document.getElementById('menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('navopen', o); });

  var lb = document.getElementById('lb');
  function closeLb() { lb.hidden = true; document.body.classList.remove('lbopen'); }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('.zoom');
    if (z) { document.getElementById('lbi').src = z.getAttribute('data-full'); document.getElementById('lbi').alt = z.getAttribute('data-cap'); document.getElementById('lbc').textContent = z.getAttribute('data-cap'); lb.hidden = false; document.body.classList.add('lbopen'); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
    var ch = e.target.closest('.chips .chip');
    if (ch) {
      var g = ch.parentNode;
      if (g.getAttribute('data-multi')) ch.classList.toggle('on'); else { [].forEach.call(g.children, function (c) { c.classList.remove('on'); }); ch.classList.add('on'); }
      g.dispatchEvent(new CustomEvent('pick', { bubbles: true }));
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.hasAttribute('data-sample')) return; e.preventDefault();
    var miss = [].filter.call(f.querySelectorAll('.chips:not([data-multi]),.plist'), function (g) { return g.offsetParent && !g.querySelector('.on'); })[0];
    var old = f.querySelector('.err'); if (old) old.remove();
    if (miss) { var p = document.createElement('p'); p.className = 'err'; p.textContent = 'Please make a choice above.'; miss.after(p); miss.scrollIntoView({ block: 'center' }); return; }
    var box = f.nextElementSibling; f.hidden = true; if (box) { box.hidden = false; box.scrollIntoView({ block: 'center' }); }
  });
  function picked(root, name) { return [].map.call(root.querySelectorAll('.chips[data-name="' + name + '"] .chip.on'), function (c) { return c.getAttribute('data-v'); }); }

  if (page === 'players') {
    document.getElementById('pf').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return; [].forEach.call(this.children, function (c) { c.classList.remove('on'); }); b.classList.add('on');
      var y = b.getAttribute('data-y'); document.getElementById('pg').innerHTML = players.filter(function (p) { return !y || (y === 'c' ? p.c : p.g === y); }).map(playerCard).join('');
    });
  }
  if (page === 'alumni') {
    var ay = '', run = function () {
      var s = document.getElementById('as').value.trim().toLowerCase(), n = 0;
      [].forEach.call(document.getElementById('ag').children, function (c) { var ok = (!ay || c.getAttribute('data-y') === ay) && (!s || c.getAttribute('data-s').indexOf(s) >= 0); c.hidden = !ok; if (ok) n++; });
      document.getElementById('ac').textContent = n + (n === 1 ? ' commitment' : ' commitments') + ' shown';
    };
    document.getElementById('af').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; [].forEach.call(this.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); ay = b.getAttribute('data-y'); run(); });
    document.getElementById('as').addEventListener('input', run); run();
  }
  if (page === 'register') {
    var pl = document.querySelector('.plist');
    pl.addEventListener('click', function (e) {
      var b = e.target.closest('.pitem'); if (!b) return;
      if (b.getAttribute('data-link')) { location.href = b.getAttribute('data-link'); return; }
      [].forEach.call(pl.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); document.getElementById('regpick').textContent = b.querySelector('strong').textContent;
    });
    var want = qs.get('p'); if (want) { var w = pl.querySelector('[data-v="' + want + '"]'); if (w) w.click(); }
  }
  if (page === 'camps') {
    var holder = document.getElementById('campform'), curCamp;
    var show = function (i) { curCamp = CAMPS[i]; holder.innerHTML = campForm(curCamp); };
    document.getElementById('camptabs').addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (!b) return; [].forEach.call(this.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); show(+b.getAttribute('data-i')); });
    holder.addEventListener('pick', function () {
      var s = picked(holder, 'sess'), n = s.length;
      document.getElementById('ctline').textContent = n ? s.join(', ') : 'No sessions picked';
      document.getElementById('ctotal').textContent = curCamp.one && n ? 'Free' : '$' + curCamp.price(n);
    });
    show(0);
  }
  if (page === 'lab') {
    var lf = document.getElementById('labform'), slots = document.getElementById('slots');
    var hr = function (h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM'); };
    lf.addEventListener('pick', function (e) {
      var nm = e.target.getAttribute('data-name');
      if (nm === 'space') document.getElementById('lanedist').hidden = picked(lf, 'space')[0] !== 'Pitching Lane';
      if (nm === 'day') {
        var d = picked(lf, 'day')[0], day = window.__labdays.filter(function (x) { return x.v === d; })[0], a = [];
        for (var h = 9; h <= (day.we ? 21 : 17); h++) a.push(hr(h));
        slots.innerHTML = chips('time', a, true) + (day.we ? '' : '<p class="mute">Weekday evenings from 6 PM are reserved.</p>');
      }
      var t = picked(lf, 'time'), sp = picked(lf, 'space')[0], dd = picked(lf, 'day')[0];
      document.getElementById('ltline').textContent = t.length ? (sp ? sp + ', ' : '') + (dd || '') + ': ' + t.join(', ') : 'No sessions picked';
      document.getElementById('ltotal').textContent = '$' + t.length * 40;
    });
  }
  if (page === 'tournament') {
    var tf = document.getElementById('tform');
    tf.addEventListener('pick', function () { var d = picked(tf, 'div')[0]; if (!d) return; document.getElementById('ttline').textContent = d + ' division, one team'; document.getElementById('ttotal').textContent = '$' + (/JV|Varsity/.test(d) ? 550 : 450); });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 60);
})();
