/* Indy Sharks Baseball sample: renders every page from js/data.js and js/rosters.js. No build step. */
(function () {
  var D = window.SHARKS, R = window.SHARKS_ROSTERS, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function team(id) { return R.teams.filter(function (t) { return t.id === id; })[0]; }
  function roster(id) { return R.players.filter(function (p) { return p.team === id; }); }
  function player(id) { return R.players.filter(function (p) { return p.id === id; })[0]; }
  function isHS(t) { return t.age >= 15; }
  function hsPlayers() { return R.players.filter(function (p) { return isHS(team(p.team)); }); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return MONTH[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function span(e) { var a = dt(e.start), b = dt(e.end); return DAY[a.getDay()] + ' to ' + DAY[b.getDay()] + ', ' + MONTH[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTH[b.getMonth()] + ' ') + b.getDate(); }
  function eventsFor(t) { return D.events.filter(function (e) { return t.age >= e.ages[0] && t.age <= e.ages[1]; }); }
  function shortlist() { return sget('sharks_list') || []; }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function pic(src, ratio, pos, alt, cls) { return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }

  /* The club motif: one calm water line with a single fin. Used as the bottom edge of dark sections. */
  function water(cls) {
    return '<div class="water ' + (cls || '') + '" aria-hidden="true">' +
      '<svg class="water__fin" viewBox="0 0 64 40"><path d="M2 40C14 34 26 20 34 2c6 12 14 26 28 38z"/></svg>' +
      '<svg class="water__line" viewBox="0 0 1200 24" preserveAspectRatio="none"><path d="M0 12c50-10 100-10 150 0s100 10 150 0 100-10 150 0 100 10 150 0 100-10 150 0 100 10 150 0 100-10 150 0 100 10 150 0V24H0z"/></svg></div>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['about.html', 'Coaches'], ['facility.html', 'Facility'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'players.html', register: 'tryouts.html' };
  function header() {
    var here = CUR[page] || (page === 'home' ? '' : page + '.html');
    return '<div class="top"><div class="wrap top__in"><span>Fortville, Indiana</span><a href="' + tel(C.phone) + '">Call or text Jason: ' + C.phone + '</a></div></div>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Indy Sharks Baseball home"><img src="img/logo-wide.webp" width="348" height="125" alt="Indy Sharks Baseball"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo-wide.webp" alt="Indy Sharks Baseball"><button id="menuClose" aria-label="Close menu">Close</button></div>' +
      '<nav aria-label="Menu"><a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="tryouts.html">Tryouts</a><a href="register.html">Register</a></nav>' +
      '<a class="sheet__call" href="' + tel(C.phone) + '">Call or text Jason<b>' + C.phone + '</b></a></div>';
  }
  function footer() {
    return '<footer class="ft">' + water('water--top') + '<div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/logo-badge.webp" width="500" height="425" alt="Indy Sharks Baseball" loading="lazy"><p>Travel baseball out of Fortville, Indiana since the fall of 2014. Teams from 8U through 17U.</p></div>' +
      '<div class="ft__col"><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Recruiting</a><a href="commits.html">Commits</a><a href="schedule.html">Schedule</a><a href="about.html">Coaches</a><a href="facility.html">Facility</a></div>' +
      '<div class="ft__col"><h4>Families</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="news.html">News</a><a href="photos.html">Photos</a><a href="' + C.uniforms + '" target="_blank" rel="noopener">2027 uniforms</a><a href="' + C.gear + '" target="_blank" rel="noopener">Team gear</a></div>' +
      '<div class="ft__col"><h4>Contact</h4><span>' + C.contact + '</span><a href="' + tel(C.phone) + '">' + C.phone + ' (call or text)</a><a href="mailto:' + C.email + '">' + C.email + '</a><span>' + C.address + '</span>' +
      '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></div>' +
      '</div><div class="wrap ft__fine">Sample site built for Indy Sharks Baseball by Main Line Web Design. Not the club\'s official site.</div></footer>';
  }
  function pageHead(kicker, title, sub) {
    return '<section class="ph"><div class="wrap"><p class="kick">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + water() + '</section>';
  }
  function teamCard(t) {
    var n = roster(t.id).length;
    return '<a class="tc" href="team.html?t=' + t.id + '"><span class="tc__age">' + t.age + '<small>U</small></span><span class="tc__body"><b>' + esc(t.name) + '</b><span>Head coach ' + esc(t.coach) + '</span><em>' + (n ? n + ' players posted' : 'Roster posts here') + '</em></span><span class="tc__go" aria-hidden="true">View</span></a>';
  }
  function pmeta(p) { return [p.grad ? 'Class of ' + p.grad : '', p.pos, p.bt ? 'B/T ' + p.bt : '', p.school].filter(Boolean); }
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from' : 'Add to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"/></svg></button>'; }
  function rosterTile(p, link) {
    var inner = (p.photo ? '<span class="rt__ph"><img src="' + p.photo + '" alt="' + esc(p.name) + '" loading="lazy"></span>' : '<span class="rt__num">' + (p.num ? esc(p.num) : '<img src="img/logo-shark.webp" alt="">') + '</span>') +
      '<span class="rt__body"><b>' + esc(p.name) + '</b>' + (p.photo && p.num ? '<span>#' + esc(p.num) + '</span>' : '') + pmeta(p).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</span>';
    return link ? '<a class="rt" href="player.html?p=' + p.id + '">' + inner + '<span class="rt__go">Player page</span></a>' : '<div class="rt">' + inner + '</div>';
  }
  function eventRow(e) {
    var a = dt(e.start);
    return '<div class="ev"><span class="ev__date"><b>' + MONTH[a.getMonth()].slice(0, 3) + '</b><i>' + a.getDate() + '</i></span><span class="ev__body"><b>' + esc(e.name) + '</b><span>' + span(e) + '</span><span>' + esc(e.place) + (e.note ? '. ' + esc(e.note) : '') + '</span></span><span class="ev__ages">' + (e.ages[0] === e.ages[1] ? e.ages[0] + 'U' : e.ages[0] + 'U to ' + e.ages[1] + 'U') + sample() + '</span></div>';
  }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function contactCard() {
    return '<div class="cc"><img src="img/staff/jason.webp" width="300" height="300" alt="Jason Taulman" loading="lazy"><div><p class="kick">Club contact</p><h3>' + C.contact + '</h3><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><span>Call or text</span><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>';
  }
  function tryoutCta() {
    return '<section class="cta"><div class="wrap cta__in"><img src="img/mascot.webp" width="500" height="425" alt="" loading="lazy"><div><h2>Become a Shark</h2><p>Private tryouts are open for any age group, 8U to 17U, for the 2027 summer. Call or text Jason Taulman at ' + C.phone + '.</p><div class="row"><a class="btn btn--white" href="tryouts.html">Tryout sign-up</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></div></section>';
  }
  var AGES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var hs = R.teams.filter(isHS);
    return '<section class="hero"><div class="hero__photo">' + pic('img/photos/celebrate.webp', '16/5', '50% 50%', 'Indy Sharks players celebrate at the plate', 'hero__pic') + '</div>' +
      '<div class="wrap hero__in"><img class="hero__logo" src="img/logo-badge.webp" width="500" height="425" alt="Indy Sharks Baseball">' +
      '<div class="hero__txt"><p class="kick">Fortville, Indiana. Since 2014</p><h1>Indy Sharks Baseball</h1><p class="hero__sub">23 teams from 8U through 17U, built on player development and a clear path through the recruiting process.</p>' +
      '<div class="row"><a class="btn btn--white" href="tryouts.html">Become a Shark</a><a class="btn btn--line" href="teams.html">2027 teams</a></div></div></div>' + water() + '</section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div><p class="kick">2027 season</p><h2>Find your team</h2></div><a class="more" href="teams.html">All 23 teams</a></div>' +
      '<div class="ages">' + AGES.map(function (a) { var n = R.teams.filter(function (t) { return t.age === a; }).length; return '<a href="teams.html#age' + a + '"><b>' + a + '<small>U</small></b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="ribbon" aria-label="Photos"><div class="ribbon__row">' +
      [['img/photos/leadoff.webp', 1400, 1400, 'A Sharks runner takes a lead'], ['img/photos/pitch.webp', 1130, 600, 'A Sharks pitcher follows through'], ['img/photos/ready.webp', 740, 600, 'A Sharks runner ready on the bases'], ['img/photos/huddle.webp', 450, 450, 'Sharks players arm in arm'], ['img/photos/est2014.webp', 820, 360, 'Sharks, established 2014']].map(function (p) { return '<a href="photos.html"><img src="' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[3] + '" loading="lazy"></a>'; }).join('') +
      '</div></section>' +

      '<section class="sec sec--way"><div class="wrap way"><div class="way__txt"><p class="kick">Who we are</p><h2>The Sharks\' Way</h2><p class="lead">' + esc(D.way[0]) + '</p><p>' + esc(D.way[1]) + '</p><a class="more" href="about.html">Meet the coaches</a></div>' +
      '<div class="way__staff">' + D.staff.map(function (s) { return '<a href="about.html#' + s.id + '"><img src="' + s.photo + '" width="300" height="300" alt="' + esc(s.name) + '" loading="lazy"><b>' + esc(s.name) + '</b>' + (s.id === 'jason' ? '<span>Founder</span>' : '') + '</a>'; }).join('') + '</div></div></section>' +

      '<section class="deep"><div class="wrap"><div class="sh sh--light"><div><p class="kick">For college coaches</p><h2>Every high school age Shark, one page each</h2></div><a class="more" href="players.html">Open the player board</a></div>' +
      '<p class="deep__lead">Pick a team to see its coach and roster. Every posted player has a page you can open, save and share: grad year, position, bats and throws, school and who to call.</p>' +
      '<div class="hsg">' + hs.map(function (t) { var n = roster(t.id).length; return '<a href="team.html?t=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + esc(t.coach) + '</span><em>' + (n ? n + ' player pages' : 'Roster posts here') + '</em></a>'; }).join('') + '</div></div>' + water() + '</section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div><p class="kick">Next level</p><h2>Sharks commits</h2></div><a class="more" href="commits.html">All commits</a></div>' +
      '<div class="cmrow">' + D.commits.map(function (c) { return '<a href="commits.html"><img src="' + c.photo + '" alt="' + esc(c.name + ', ' + c.college) + '" loading="lazy"><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--fog"><div class="wrap fac"><div class="fac__txt"><p class="kick">The facility</p><h2>400 W Church Street, Fortville</h2><p>Offseason and in-season training is the foundation of the program. Our facility is located at 400 W Church Street in Fortville, IN.</p><div class="row"><a class="btn" href="facility.html">See the facility</a><a class="btn btn--ghost" href="' + C.map + '" target="_blank" rel="noopener">Directions</a></div></div>' +
      '<a class="fac__pic" href="facility.html">' + pic('img/photos/facility.webp', '1600/353', '', 'Sharks players and coaches at an indoor session') + '</a></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div><p class="kick">From the club</p><h2>News</h2></div><a class="more" href="news.html">All news</a></div>' +
      '<div class="nwg">' + D.news.slice(0, 3).map(function (n) { return '<a class="nwc" href="news.html#' + n.id + '">' + (n.photo ? pic(n.photo, '4/3', n.id === 'private-tryouts' ? '50% 30%' : '50% 50%', '', n.id === 'player-pack' ? 'pic--contain' : '') : '') + '<span class="nwc__d">' + longDate(n.date) + '</span><b>' + esc(n.title) + '</b></a>'; }).join('') + '</div></div></section>' +
      tryoutCta();
  };

  P.teams = function () {
    return pageHead('2027 season', 'Sharks teams', '23 teams from 8U through 17U. Pick a team for its coaches and roster.') +
      '<section class="sec"><div class="wrap"><nav class="jump" aria-label="Jump to age">' + AGES.map(function (a) { return '<a href="#age' + a + '">' + a + 'U</a>'; }).join('') + '</nav>' +
      AGES.map(function (a) { return '<div class="ageblk" id="age' + a + '"><h2>' + a + 'U</h2><div class="tcg">' + R.teams.filter(function (t) { return t.age === a; }).map(teamCard).join('') + '</div></div>'; }).join('') +
      '</div></section>' + tryoutCta();
  };

  P.team = function () {
    var t = team(q.get('t')) || R.teams[0], ros = roster(t.id), hs = isHS(t), ev = eventsFor(t);
    document.title = t.name + ' | Indy Sharks Baseball';
    var staff = '<div class="stf"><div><span>Head coach</span><b>' + esc(t.coach) + '</b></div>' + (t.asst.length ? '<div><span>Assistant coaches</span><b>' + t.asst.map(esc).join(', ') + '</b></div>' : '') + '<div><span>Season</span><b>2027</b></div></div>';
    var rosterHtml = ros.length ? '<div class="rtg">' + ros.map(function (p) { return rosterTile(p, hs); }).join('') + '</div>' +
      (t.id === '16u-mendenhall' ? '<p class="fine">Numbers, positions and schools for five players come from the club\'s 2026 roster page.</p>' : '') :
      '<div class="empty"><img src="img/logo-shark.webp" alt="" loading="lazy"><div><b>Roster posts here</b><span>The club has not posted the 2027 ' + esc(t.name) + ' roster yet. When Coach ' + esc(t.coach.split(' ').slice(-1)[0]) + ' adds his players, each one shows up on this page' + (hs ? ' with a page a college coach can open.' : '.') + '</span></div></div>';
    return '<section class="ph ph--team"><div class="wrap th"><span class="th__age">' + t.age + '<small>U</small></span><div><p class="kick"><a href="teams.html">Teams</a> / ' + t.age + 'U</p><h1>' + esc(t.name) + '</h1>' + staff + '</div></div>' + water() + '</section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div><p class="kick">2027</p><h2>Roster</h2></div>' + (hs && ros.length ? '<a class="more" href="players.html?t=' + t.id + '">Open on the player board</a>' : '') + '</div>' + rosterHtml + '</div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div><p class="kick">Summer 2027</p><h2>Schedule</h2></div><a class="more" href="schedule.html?t=' + t.id + '">Full schedule</a></div><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. These weekends are made up to show how a team schedule reads here.</p><div class="evs">' + ev.map(eventRow).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two"><div><p class="kick">Questions about this team</p><h2>Talk to the club</h2><p>For tryouts, roster spots or anything about ' + esc(t.name) + ', contact Jason Taulman.</p></div>' + contactCard() + '</div></section>';
  };

  P.players = function () {
    var hs = R.teams.filter(isHS);
    return pageHead('For college coaches', 'Player board', 'Every posted Shark on a 15U, 16U or 17U team. Tap a player for a page you can save and share.') +
      '<section class="sec"><div class="wrap"><div class="flt"><div class="fld"><label for="fq">Search name, school or position</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All high school teams</option>' + hs.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fg">Grad year</label><select id="fg"><option value="">Any</option><option>2028</option><option>2029</option><option>2030</option></select></div>' +
      '<label class="chk"><input type="checkbox" id="fs"> My list only</label></div>' +
      '<p class="fine" id="count"></p><div id="board"></div>' +
      '<p class="fine">The board shows only what the club has published for each player. Teams with the most posted detail come first.</p></div></section>' +
      '<section class="sec sec--fog"><div class="wrap two"><div><p class="kick">Want to see a player?</p><h2>One call reaches the club</h2><p>Jason Taulman founded the Sharks to help athletes and their families better understand the recruiting and scholarship process. He can connect you with any player\'s coach and family.</p></div>' + contactCard() + '</div></section>';
  };
  function boardRender() {
    var s = (document.getElementById('fq').value || '').toLowerCase().trim(), tid = document.getElementById('ft').value, g = document.getElementById('fg').value, mine = document.getElementById('fs').checked, list = shortlist();
    var hs = R.teams.filter(isHS).filter(function (t) { return !tid || t.id === tid; }), total = 0, html = '';
    function full(t) { return roster(t.id).filter(function (p) { return p.grad; }).length; }
    hs.sort(function (a, b) { return full(b) - full(a) || roster(b.id).length - roster(a.id).length || b.age - a.age; });
    hs.forEach(function (t) {
      var ros = roster(t.id).filter(function (p) {
        if (g && p.grad !== g) return false; if (mine && list.indexOf(p.id) < 0) return false;
        return !s || [p.name, p.school, p.pos, p.num].join(' ').toLowerCase().indexOf(s) > -1;
      });
      total += ros.length;
      var filtered = s || g || mine;
      if (!ros.length && (filtered || roster(t.id).length)) return;
      html += '<div class="bt"><div class="bt__h"><a href="team.html?t=' + t.id + '"><b>' + esc(t.name) + '</b></a><span>Head coach ' + esc(t.coach) + '</span></div>' +
        (ros.length ? ros.map(function (p) { return '<div class="br"><a class="br__main" href="player.html?p=' + p.id + '"><span class="br__num">' + (p.num ? esc(p.num) : '') + '</span><span class="br__who"><b>' + esc(p.name) + '</b><span>' + (pmeta(p).map(esc).join(' &middot; ') || 'Details post here') + '</span></span></a>' + starBtn(p) + '</div>'; }).join('') : '<div class="br br--empty">Roster posts here</div>') + '</div>';
    });
    document.getElementById('board').innerHTML = html || '<div class="empty"><div><b>No players match</b><span>Clear a filter to see more.</span></div></div>';
    document.getElementById('count').textContent = total + (total === 1 ? ' player' : ' players') + (mine ? ' on my list' : '');
  }

  P.player = function () {
    var p = player(q.get('p')) || hsPlayers()[0], t = team(p.team), ev = eventsFor(t);
    document.title = p.name + ', ' + t.name + ' | Indy Sharks Baseball';
    var facts = [['Team', t.name], ['Grad year', p.grad], ['Position', p.pos], ['Bats / throws', p.bt], ['School', p.school], ['Number', p.num ? '#' + p.num : ''], ['Head coach', t.coach]].filter(function (f) { return f[1]; });
    var missing = [['Grad year', p.grad], ['Position', p.pos], ['Bats / throws', p.bt], ['School', p.school]].filter(function (f) { return !f[1]; }).map(function (f) { return f[0].toLowerCase(); });
    return '<section class="ph ph--player"><div class="wrap pl"><span class="pl__num">' + (p.num ? esc(p.num) : '<img src="img/logo-shark.webp" alt="">') + '</span><div class="pl__who"><p class="kick"><a href="players.html">Player board</a> / <a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></p><h1>' + esc(p.name) + '</h1>' +
      '<p class="pl__line">' + [p.pos, p.grad ? 'Class of ' + p.grad : '', p.school].filter(Boolean).map(esc).join(' &middot; ') + '</p>' +
      '<div class="row">' + starBtn(p) + '<button class="btn btn--white btn--sm" id="share">Copy link to this page</button><button class="btn btn--line btn--sm" onclick="window.print()">Print</button></div></div></div>' + water() + '</section>' +
      '<section class="sec"><div class="wrap two two--top"><div><div class="sh"><div><p class="kick">Indy Sharks, 2027</p><h2>Player details</h2></div></div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (p.src26 ? '<p class="fine">Number, position, bats/throws, grad year and school are from the club\'s 2026 roster page.</p>' : '') +
      (missing.length ? '<p class="fine">Not posted by the club yet: ' + missing.join(', ') + '.</p>' : '') +
      '<div class="slots"><h3>Ready for the club to fill in</h3><ul><li><b>Measurables</b><span>Posts here after a testing day</span></li><li><b>Video</b><span>A link to game or workout video posts here</span></li><li><b>Academics</b><span>Shown only if the family chooses to share</span></li><li><b>Recruiting profiles</b><span>Perfect Game, Prep Baseball and others link here</span></li></ul></div></div>' +
      '<div><div class="cc cc--col"><p class="kick">To recruit ' + esc(p.name.split(' ')[0]) + '</p><h3>Contact the club</h3><span>' + C.contact + ', founder</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><span>Call or text</span><a href="mailto:' + C.email + '?subject=' + encodeURIComponent(p.name + ', ' + t.name) + '">' + C.email + '</a><span class="cc__sep">Head coach: ' + esc(t.coach) + '</span></div></div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div><p class="kick">Where to watch</p><h2>' + esc(t.name) + ' schedule</h2></div></div><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. These weekends are made up to show how it reads.</p><div class="evs">' + ev.slice(0, 4).map(eventRow).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap narrow"><p class="kick">Players and parents</p><h2>Request an update</h2><p>See something that needs updated? Send a correction or new recruiting information and the club reviews it before it posts.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this request would go to the club for review."><div class="frm__g">' + field('u_name', 'Your name', 'text', 1) + field('u_email', 'Your email', 'email', 1) + field('u_pos', 'Position') + field('u_school', 'School') + field('u_pg', 'Perfect Game or Prep Baseball profile link', 'url') + field('u_video', 'Video link', 'url') + '</div><div class="fld"><label for="u_more">Anything else? <small>optional</small></label><textarea id="u_more" rows="3"></textarea></div><button class="btn" type="submit">Send update request</button></form></div></section>';
  };

  P.commits = function () {
    return pageHead('Next level', 'Sharks commits', 'Sharks who have gone on to play college baseball, from the commitment graphics the club has posted.') +
      '<section class="sec"><div class="wrap"><div class="cmg">' + D.commits.map(function (c, i) { return '<figure class="cm"><button class="cm__pic" data-lb="' + c.photo + '" data-cap="' + esc(c.name + ', ' + c.college) + '">' + pic(c.photo, i < 2 ? '4/5' : '1/1', '50% 20%', c.name + ' commitment graphic') + '</button><figcaption><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span>' + (c.year || c.note ? '<em>' + [c.year ? 'Class of ' + c.year : '', c.note].filter(Boolean).map(esc).join(' &middot; ') + '</em>' : '') + '</figcaption></figure>'; }).join('') + '</div>' +
      '<p class="fine">This list is the nine commitments the club has posted on its site. Jason Taulman has helped dozens of athletes advance to college programs across NCAA Divisions I, II and III, NAIA and junior college.</p></div></section>' +
      '<section class="deep"><div class="wrap two"><div><p class="kick">Current Sharks</p><h2>See who is next</h2><p class="deep__lead">The player board lists every posted Shark on a 15U, 16U or 17U team.</p><a class="btn btn--white" href="players.html">Open the player board</a></div><div class="quote"><p>' + esc(D.way[0]) + '</p></div></div>' + water() + '</section>' + tryoutCta();
  };

  P.schedule = function () {
    return pageHead('Summer 2027', 'Schedule', 'Pick a team to see only its weekends.') +
      '<section class="sec"><div class="wrap"><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. Every weekend below is made up to show how the schedule reads. Real events, fields and game times replace these.</p>' +
      '<div class="flt flt--one"><div class="fld"><label for="st">Team</label><select id="st"><option value="">All teams</option>' + R.teams.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div></div><div class="evs" id="evs"></div></div></section>' + tryoutCta();
  };
  function schedRender() { var t = team(document.getElementById('st').value); document.getElementById('evs').innerHTML = (t ? eventsFor(t) : D.events).map(eventRow).join(''); }

  var AGEOPTS = AGES.map(function (a) { return a + 'U'; });
  P.tryouts = function () {
    return pageHead('Become a Shark', 'Tryouts', 'Interested in becoming a Shark for the 2027 summer?') +
      '<section class="sec"><div class="wrap two two--top"><div><h2>Private tryouts, any age group</h2><p class="lead">If you\'re interested in a private tryout for any age group 8U to 17U, please contact Jason Taulman at ' + C.phone + ' or ' + C.email + '.</p>' +
      '<ol class="steps"><li><b>Sign up or call</b><span>Fill out the tryout form, or call or text Jason at ' + C.phone + ' for additional information.</span></li><li><b>Private tryout</b><span>Private tryouts are available for any age group, 8U to 17U.</span></li><li><b>Find the right team</b><span>The Sharks have 23 teams from 8U through 17U for 2027.</span></li></ol>' + contactCard() + '</div>' +
      '<div class="first"><div class="tpic">' + pic('img/photos/leadoff.webp', '4/3', '50% 28%', 'A Sharks runner takes a lead') + '</div></div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap narrow"><p class="kick">Tryout registration</p><h2>Sign up for a tryout</h2>' +
      '<form class="frm" data-sample="Thanks. On the live site this sign-up would go straight to Jason."><div class="frm__g">' + field('t_first', 'Player\'s first name', 'text', 1) + field('t_last', 'Player\'s last name', 'text', 1) + select('t_age', 'Tryout age group', AGEOPTS, 1) + field('t_pos', 'Player\'s primary positions', 'text', 1) + field('t_school', 'School player will attend in the fall') + field('t_team', 'Travel team last summer') + field('t_email', 'Parent\'s email address', 'email', 1) + field('t_phone', 'Parent\'s phone number', 'tel', 1) + '</div>' +
      select('t_coach', 'Are you, parent or guardian, interested in helping coach a Sharks team?', ['Yes', 'No'], 1) +
      '<label class="chk"><input type="checkbox" required> I give permission for my child to participate in tryouts and I have read the consent and release.</label><button class="btn" type="submit">Send tryout sign-up</button></form>' +
      '<p class="fine">The club\'s full consent, release and indemnification agreement shows here on the live site.</p></div></section>';
  };

  P.register = function () {
    return pageHead('2027 season', 'Player registration', 'Completion of this form is required for all Sharks players and families.') +
      '<section class="sec"><div class="wrap two two--top"><div><form class="frm" data-sample="Thanks. On the live site this registration would go to the club."><h3>Player</h3><div class="frm__g">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + field('r_dob', 'Player date of birth', 'date', 1) + select('r_pos', 'Player position', ['P', 'C', 'INF', 'OF', 'UTIL'], 1) + '</div>' +
      select('r_team', '2027 team', R.teams.map(function (t) { return t.name + ' (' + t.coach + ')'; }), 1) +
      '<h3>Parent or guardian 1</h3><div class="frm__g">' + field('r_p1', 'Name', 'text', 1) + field('r_p1p', 'Phone', 'tel', 1) + field('r_p1e', 'Email', 'email', 1) + '</div>' +
      '<h3>Parent or guardian 2</h3><div class="frm__g">' + field('r_p2', 'Name') + field('r_p2p', 'Phone', 'tel') + field('r_p2e', 'Email', 'email') + '</div>' +
      '<label class="chk"><input type="checkbox" required> I have read the facility waiver and agree to all its terms.</label><button class="btn" type="submit">Submit registration</button><p class="fine">Sample form. It asks for no card or payment details and sends nothing.</p></form></div>' +
      '<aside class="side"><button class="side__pic" data-lb="img/photos/uniforms-2027.webp" data-cap="2027 player pack">' + pic('img/photos/uniforms-2027.webp', '1/1', '', '2027 Sharks uniform player pack') + '</button><h3>2027 player pack</h3><p>$225 per player. Includes a hat, three jerseys, two pants, a practice shirt and a belt.</p><div class="row"><a class="btn btn--ghost btn--sm" href="' + C.uniforms + '" target="_blank" rel="noopener">2027 uniforms</a><a class="btn btn--ghost btn--sm" href="' + C.gear + '" target="_blank" rel="noopener">Team gear</a></div></aside></div></section>';
  };

  P.about = function () {
    var j = D.staff[0];
    return pageHead('Who we are', 'The Sharks\' Way', 'Founded by Jason Taulman in the fall of 2014.') +
      '<section class="sec"><div class="wrap two two--top"><div class="prose">' + D.way.map(function (p, i) { return '<p' + (i ? '' : ' class="lead"') + '>' + esc(p) + '</p>'; }).join('') + '<p class="sign">This is the Sharks\' Way.</p></div><div class="tpic">' + pic('img/photos/huddle.webp', '1/1', '', 'Sharks players arm in arm') + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div><p class="kick">Meet the team</p><h2>Club leadership</h2></div></div><div class="ldr">' + D.staff.map(function (s) { return '<div class="ld" id="' + s.id + '"><img src="' + s.photo + '" width="300" height="300" alt="' + esc(s.name) + '" loading="lazy"><b>' + esc(s.name) + '</b>' + (s.role ? '<span>' + esc(s.role) + '</span>' : '') + '</div>'; }).join('') + '</div>' +
      '<div class="bio"><h3>' + esc(j.name) + '</h3><p class="bio__line">' + esc(j.line) + '</p>' + j.bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div><p class="kick">2027 season</p><h2>Coaches by team</h2></div><a class="more" href="teams.html">All teams</a></div><div class="cbt">' + R.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '"><span class="cbt__t">' + esc(t.name) + '</span><span class="cbt__c"><b>' + esc(t.coach) + '</b>' + (t.asst.length ? '<i>' + t.asst.map(esc).join(', ') + '</i>' : '') + '</span></a>'; }).join('') + '</div></div></section>' +
      '<section class="deep"><div class="wrap two"><div><p class="kick">Coach a Sharks team</p><h2>Are you interested in coaching a Sharks team?</h2><p class="deep__lead">We are looking for coaches who want to be a part of the Indy Sharks Baseball Club, manage a Sharks team, and train players in the Sharks\' Way.</p><div class="row"><a class="btn btn--white" href="contact.html">Contact Jason</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div><img class="deep__art" src="img/logo-est2014.webp" width="500" height="500" alt="Indy Sharks, established 2014" loading="lazy"></div>' + water() + '</section>';
  };

  P.facility = function () {
    return pageHead('Fortville, Indiana', 'The facility', 'Our facility is located at 400 W Church Street in Fortville, IN.') +
      '<section class="sec"><div class="wrap"><button class="widepic" data-lb="img/photos/facility.webp" data-cap="Indoor work with the whole group">' + pic('img/photos/facility.webp', '1600/353', '', 'Sharks players and coaches at an indoor session') + '</button>' +
      '<div class="two two--top facp"><div class="prose"><h2>Where the work gets done</h2><p class="lead">' + esc(D.way[1]) + '</p><p>Players learn proper mechanics, develop a deeper understanding of the game, and receive supervised repetitions, strength training, and conditioning designed to help them maximize their potential.</p><p>Individual lessons are available. Ask Jason about times.</p></div>' +
      '<div class="cc cc--col"><p class="kick">Find us</p><h3>400 W Church Street</h3><span>Fortville, IN</span><a class="btn btn--sm" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><span class="cc__sep">Lessons and facility questions</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><span>Call or text Jason Taulman</span></div></div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div><p class="kick">Winter training</p><h2>Train. Move and play better.</h2></div></div><div class="two two--top"><p class="lead">The way you move in training will directly affect how you move in the batter\'s box and on the pitcher\'s mound.</p><ul class="ticks"><li>Want to find more barrels? Improve your precision.</li><li>Train with different lengths, shapes, and weights of bats.</li><li>Train with different weights and sizes of ball.</li><li>Constrain and expand your timing windows.</li><li>Change the tool, environment, and situation from swing to swing.</li></ul></div></div></section>' + tryoutCta();
  };

  P.photos = function () {
    return pageHead('Sharks baseball', 'Photos', 'Tap any photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="phg">' + D.photos.map(function (p) { var r = p.w / p.h; return '<button class="phg__i' + (r > 2.4 ? ' phg__i--wide' : '') + '" data-lb="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"><span>' + esc(p.cap) + '</span></button>'; }).join('') + '</div>' +
      '<p class="fine">Every photo here comes from the club\'s own site. More from the club on <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> and <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a>.</p></div></section>';
  };

  P.news = function () {
    return pageHead('From the club', 'News', '') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) { return '<article class="nw" id="' + n.id + '">' + (n.photo ? '<button class="nw__pic' + (n.wide ? ' nw__pic--wide' : '') + '" data-lb="' + n.photo + '" data-cap="' + esc(n.title) + '"><img src="' + n.photo + '" alt="" loading="lazy"></button>' : '') + '<p class="nw__d">' + longDate(n.date) + '</p><h2>' + esc(n.title) + '</h2>' + n.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</article>'; }).join('') + '</div></section>';
  };

  P.contact = function () {
    return pageHead('Get in touch', 'Contact', 'Thank you for your interest in the Sharks program.') +
      '<section class="sec"><div class="wrap two two--top"><div>' + contactCard() + '<dl class="facts facts--one"><div><dt>Facility</dt><dd>' + C.address + '</dd></div><div><dt>Facebook</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">facebook.com/indysharksbaseball</a></dd></div><div><dt>Instagram</dt><dd><a href="' + C.instagram + '" target="_blank" rel="noopener">@indysharks</a></dd></div><div><dt>X</dt><dd><a href="' + C.x + '" target="_blank" rel="noopener">@IndySharksBSBL</a></dd></div></dl>' +
      '<div class="sponsor"><h3>Be a sponsor</h3><p>Ask Jason about sponsorship opportunities with a Sharks team.</p></div></div>' +
      '<div><h2>Send a message</h2><p>Please fill out the form below and we will get back to you as soon as possible.</p><form class="frm" data-sample="Thanks. On the live site this message would go to the club."><div class="frm__g">' + field('c_first', 'First name', 'text', 1) + field('c_last', 'Last name', 'text', 1) + field('c_email', 'Email', 'email', 1) + field('c_phone', 'Phone', 'tel') + '</div>' + select('c_int', 'I\'m interested in', ['Becoming A Shark', 'Individual Lessons', 'Coaching A Team', 'Other/General'], 1) + '<div class="fld"><label for="c_msg">How can we help you?</label><textarea id="c_msg" rows="5"></textarea></div><button class="btn" type="submit">Send message</button></form></div></div></section>';
  };

  /* ---------- render + behavior ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close">Close</button><button class="lb__n lb__n--p" id="lbP" aria-label="Previous photo">&lsaquo;</button><figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure><button class="lb__n lb__n--n" id="lbN" aria-label="Next photo">&rsaquo;</button></div>';

  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });

  /* sample forms: nothing is sent anywhere */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches('form.frm')) return; e.preventDefault();
    var box = document.createElement('div'); box.className = 'sent'; box.setAttribute('role', 'status');
    box.innerHTML = '<b>' + esc(f.getAttribute('data-sample')) + '</b><span>This is a sample site, so nothing was sent or saved.</span>';
    f.parentNode.replaceChild(box, f); box.scrollIntoView({ block: 'center' });
  });

  /* shortlist stars */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault();
    var id = b.getAttribute('data-star'), l = shortlist(), i = l.indexOf(id);
    if (i > -1) l.splice(i, 1); else l.push(id); sset('sharks_list', l);
    b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0);
    if (page === 'players' && document.getElementById('fs').checked) boardRender();
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbItems = [], lbAt = 0;
  function lbShow(i) { lbAt = (i + lbItems.length) % lbItems.length; var it = lbItems[lbAt]; document.getElementById('lbImg').src = it.getAttribute('data-lb'); document.getElementById('lbImg').alt = it.getAttribute('data-cap') || ''; document.getElementById('lbCap').textContent = it.getAttribute('data-cap') || ''; }
  function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    lbItems = [].slice.call(document.querySelectorAll('[data-lb]')); lb.hidden = false; document.documentElement.style.overflow = 'hidden';
    lb.classList.toggle('lb--one', lbItems.length < 2); lbShow(lbItems.indexOf(b));
  });
  document.getElementById('lbX').addEventListener('click', lbClose);
  document.getElementById('lbP').addEventListener('click', function () { lbShow(lbAt - 1); });
  document.getElementById('lbN').addEventListener('click', function () { lbShow(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) lbClose(); if (!sheet.hidden) menu(false); } if (!lb.hidden && e.key === 'ArrowRight') lbShow(lbAt + 1); if (!lb.hidden && e.key === 'ArrowLeft') lbShow(lbAt - 1); });

  if (page === 'players') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('ft').value = q.get('t');
    ['fq', 'ft', 'fg', 'fs'].forEach(function (id) { document.getElementById(id).addEventListener('input', boardRender); });
    boardRender();
  }
  if (page === 'schedule') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('st').value = q.get('t');
    document.getElementById('st').addEventListener('change', schedRender); schedRender();
  }
  if (page === 'player') {
    document.getElementById('share').addEventListener('click', function () {
      var b = this, done = function () { b.textContent = 'Link copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
})();
