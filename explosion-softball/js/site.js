/* Explosion Softball sample site. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  var D = window.EXP, C = D.club, page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FOOT = 'Sample site built for Explosion Softball by Main Line Web Design. Not the club\'s official site.';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function d(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function range(s, e) {
    var a = d(s), b = d(e);
    if (s === e) return MON[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear();
    if (a.getMonth() === b.getMonth()) return MON[a.getMonth()] + ' ' + a.getDate() + ' to ' + b.getDate() + ', ' + a.getFullYear();
    return MON[a.getMonth()] + ' ' + a.getDate() + ' to ' + MON[b.getMonth()] + ' ' + b.getDate() + ', ' + a.getFullYear();
  }
  function initials(n) { var p = n.replace(/[^A-Za-zÀ-ÿ ]/g, '').split(' ').filter(Boolean); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function shortName(t) { return t.name.replace(/^Explosion /, ''); }
  var SAMPLE = '<span class="sample">Sample</span>';

  var HS = []; // high school age players, from the 18U and 16U rosters
  D.teams.forEach(function (t) { if (t.age !== '14U') t.roster.forEach(function (p) { HS.push({ p: p, t: t }); }); });

  /* ---------- shell ---------- */
  var NAV = [['teams', 'Teams'], ['players', 'Players'], ['commits', 'Commits'], ['schedule', 'Schedule'], ['tryouts', 'Tryouts'], ['workout', 'College Workout'], ['coaches', 'Coaches'], ['about', 'About'], ['photos', 'Photos'], ['news', 'News'], ['contact', 'Contact']];
  function navLinks() {
    var cur = page === 'team' ? 'teams' : page === 'player' ? 'players' : page;
    return NAV.map(function (n) { return '<a href="' + n[0] + '.html"' + (cur === n[0] ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="cta" href="register.html">Register</a>';
  }
  function shell(html) {
    app.innerHTML =
      '<header class="top"><div class="wrap top__in"><a class="brand" href="index.html"><img src="img/logo.png" alt="Explosion Softball logo" width="104" height="104"><b>Explosion <i>Softball</i></b></a>' +
      '<nav class="nav" aria-label="Main">' + navLinks() + '</nav>' +
      '<button class="burger" id="burger" aria-expanded="false" aria-controls="drawer"><span></span>Menu</button></div>' +
      '<nav class="drawer" id="drawer" aria-label="Menu">' + navLinks() + '</nav></header>' +
      '<main>' + html + '</main>' +
      '<footer class="foot"><div class="wrap foot__in"><img src="img/logo.png" alt="" width="44" height="44">' +
      '<nav aria-label="Footer"><a href="teams.html">Teams</a><a href="commits.html">Commits</a><a href="schedule.html">Schedule</a><a href="tryouts.html">Tryouts</a><a href="contact.html">Contact</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></nav>' +
      '<p>' + FOOT + '</p></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Picture"><button type="button" id="lbx">Close</button><img alt="" id="lbi"><p id="lbc"></p></div>';
    var b = document.getElementById('burger'), dr = document.getElementById('drawer');
    b.addEventListener('click', function () { var o = dr.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    var lb = document.getElementById('lb');
    function close() { lb.classList.remove('open'); document.getElementById('lbi').removeAttribute('src'); }
    document.getElementById('lbx').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-full]'); if (!t) return;
      document.getElementById('lbi').src = t.getAttribute('data-full');
      document.getElementById('lbi').alt = t.getAttribute('data-cap') || '';
      document.getElementById('lbc').textContent = t.getAttribute('data-cap') || '';
      lb.classList.add('open');
    });
  }
  function phead(kick, h1, p, crumb) {
    return '<section class="phead"><div class="wrap">' + (crumb || '') + '<div class="kick dark" style="color:var(--blue)">' + kick + '</div><h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section><hr class="stitch">';
  }

  /* ---------- shared pieces ---------- */
  function commitCard(c) {
    var meta = [c.pos, c.hs, c.town].filter(Boolean).join(' · ');
    return '<button type="button" class="ccard" data-full="img/orig/' + c.id + '.jpg" data-cap="' + esc(c.n + ', ' + c.college) + '">' +
      '<div class="ccard__pic"><img src="img/alumni/' + c.id + '.webp" alt="' + esc(c.n) + '" loading="lazy" width="400" height="500">' + (c.cls ? '<span class="ccard__cls">' + c.cls + '</span>' : '') + '</div>' +
      '<div class="ccard__b"><b>' + esc(c.n) + '</b><span>' + esc(c.college) + '</span>' + (meta ? '<small>' + esc(meta) + '</small>' : '') + (c.note ? '<small>' + esc(c.note) + '</small>' : '') + '</div></button>';
  }
  function teamRow(t) {
    var hc = t.coaches.filter(function (c) { return /Head/.test(c.role); })[0];
    var sub = (hc ? 'Head coach ' + hc.name + ' · ' : '') + t.roster.length + ' players';
    return '<a class="trow" href="team.html?t=' + t.id + '"><div class="trow__age">' + t.age + '</div><div><b>' + esc(shortName(t)) + '</b><span>' + esc(sub) + '</span></div><i aria-hidden="true">&rsaquo;</i></a>';
  }
  function teamsByAge() {
    return ['18U', '16U', '14U'].map(function (a) {
      var ts = D.teams.filter(function (t) { return t.age === a; });
      return '<div class="agegrp"><h3>' + a + ' <small>' + ts.length + ' teams with a public roster</small></h3><div class="tlist">' + ts.map(teamRow).join('') + '</div></div>';
    }).join('');
  }
  function evRow(e, chips) {
    var a = d(e.s);
    return '<div class="ev"><div class="ev__d"><span>' + MON[a.getMonth()] + '</span><b>' + a.getDate() + '</b><span>' + a.getFullYear() + '</span></div><div><h3>' + esc(e.name) + '</h3><p>' + range(e.s, e.e) + ' · ' + esc(e.where) + '</p>' +
      (chips === false ? '' : '<div class="chips">' + e.teams.map(function (id) { var t = team(id); return '<a class="chip" href="team.html?t=' + id + '">' + esc(shortName(t)) + '</a>'; }).join('') + '</div>') + '</div></div>';
  }
  function upcoming() { return D.events.filter(function (e) { return d(e.e) >= TODAY; }); }
  function person(n, role, note) { return '<div class="person"><div class="av" aria-hidden="true">' + initials(n) + '</div><div><b>' + esc(n) + '</b><span>' + esc(role) + '</span>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div></div>'; }
  function doneBox(title, lines) { return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="note">This is a sample site. Nothing was sent or saved, and nobody was charged.</p></div>'; }
  function wireForm(id, fn) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) { e.preventDefault(); var box = document.createElement('div'); box.innerHTML = fn(f); f.replaceWith(box.firstChild); var dn = document.querySelector('.done'); if (dn) { dn.focus(); dn.scrollIntoView({ block: 'center' }); } });
  }
  function val(f, n) { var el = f.elements[n]; return el ? esc(el.value) : ''; }
  var contactFields =
    '<div class="two"><label>Player first name<input type="text" name="pf" required autocomplete="off"></label><label>Player last name<input type="text" name="pl" required autocomplete="off"></label></div>' +
    '<div class="two"><label>Parent or guardian name<input type="text" name="par" required autocomplete="off"></label><label>Parent cell<input type="tel" name="tel" autocomplete="off"></label></div>' +
    '<label>Parent email<input type="email" name="em" required autocomplete="off"></label>';

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var c26 = D.commits.filter(function (c) { return c.src === 'site'; });
    var up = upcoming().slice(0, 3);
    shell(
      '<section class="hero dark"><div class="wrap hero__grid">' +
      '<div class="hero__pic"><img src="img/hero-signed.jpg" alt="Three Explosion players who signed with colleges in the class of 2026" width="1440" height="680" fetchpriority="high"></div>' +
      '<div class="hero__body"><img class="hero__logo" src="img/logo.png" alt="Explosion Softball" width="150" height="150">' +
      '<h1>Explosion <em>Softball</em></h1><p>Girls travel softball in Southern California since 1998. Ten players from the class of 2026 signed to play in college.</p>' +
      '<div class="btns"><a class="btn btn--blue" href="commits.html">See who signed</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div></div>' +
      '<div class="wrap" style="padding:0"><div class="facts">' +
      '<div><b>1998</b><span>Year the club was founded</span></div>' +
      '<div><b>10</b><span>Class of 2026 players signed with colleges</span></div>' +
      '<div><b>' + D.teams.length + '</b><span>Teams with public rosters, 14U to 18U</span></div>' +
      '<div><b>2004</b><span>ASA 16U National Champions</span></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sechead"><div><div class="kick">Class of 2026</div><h2>Signed. <em>All ten.</em></h2></div><a class="btn btn--sm btn--line" href="commits.html">All commits</a></div>' +
      '<div class="cscroll">' + c26.map(commitCard).join('') + '</div><p class="note">Swipe for more. Tap a card to see the signing graphic.</p></div></section>' +

      '<div class="strip"><img src="img/practice-strip.jpg" alt="Explosion players stretching in a line at practice" loading="lazy" width="1024" height="192"></div>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="sechead"><div><div class="kick">2026 to 2027</div><h2>The <em>teams</em></h2></div><a class="btn btn--sm btn--line" href="teams.html">All teams and rosters</a></div>' + teamsByAge() + '</div></section>' +

      '<section class="sec dark"><div class="wrap split split--top"><div><div class="kick">Tryouts</div><h2>All positions open <em>and earned</em></h2><p class="lead">That is how the club words it on every tryout flyer. Organizational tryouts run in August at Veterans Sports Park in Tustin for 10U through 18U.</p><div class="btns"><a class="btn btn--blue" href="tryouts.html">Tryout details and sign up</a><a class="btn btn--line" href="workout.html">College Workout</a></div></div>' +
      '<div><div class="kick">Next up</div>' + (up.length ? up.map(function (e) { return evRow(e); }).join('') : '<p>No upcoming events posted.</p>') + '<p style="margin-top:14px"><a href="schedule.html">Full schedule</a></p></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sechead"><div><div class="kick">News</div><h2>From the <em>club</em></h2></div><a class="btn btn--sm btn--line" href="news.html">All news</a></div><div class="nlist">' + D.news.slice(0, 4).map(newsItem).join('') + '</div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="kick">Sponsors</div><div class="spons">' + D.sponsors.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + esc(s.n) + '</a>'; }).join('') + '</div></div></section>'
    );
  };

  P.teams = function () {
    shell(phead('2026 to 2027', 'The <em>teams</em>', 'Every team below has a public roster on the club\'s SportsRecruits page. Tap a team for its roster, coaches and schedule.') +
      '<section class="sec"><div class="wrap">' + teamsByAge() +
      '<p class="note">Team names, coaches and rosters are from the club\'s public SportsRecruits page. The club also runs 10U and 12U tryouts. Those teams go here once their rosters are set.</p></div></section>' +
      '<div class="strip"><img src="img/practice-strip.jpg" alt="Explosion players stretching in a line at practice" loading="lazy" width="1024" height="192"></div>');
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0];
    document.title = t.name + ' | Explosion Softball';
    var young = t.age === '14U';
    var evs = D.events.filter(function (e) { return e.teams.indexOf(t.id) > -1; });
    var up = evs.filter(function (e) { return d(e.e) >= TODAY; }), past = evs.filter(function (e) { return d(e.e) < TODAY; }).reverse();
    var grads = {}; t.roster.forEach(function (p) { grads[p.g] = 1; });
    shell(phead(t.age + ' · ' + Object.keys(grads).sort().join(', ') + ' grads', esc(shortName(t)), t.roster.length + ' players. Huntington Beach, California.', '<a class="crumb" href="teams.html">&lsaquo; All teams</a>') +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">Roster</div><h2>The <em>players</em></h2>' +
      '<table class="rtable"><thead><tr><th>No.</th><th>Player</th><th>Class</th><th class="pos">Positions</th></tr></thead><tbody>' +
      t.roster.map(function (p) {
        return '<tr><td class="no">' + esc(p.no || '') + '</td><td class="nm">' + (young ? '<span>' + esc(p.n) + '</span>' : '<a href="player.html?id=' + p.id + '">' + esc(p.n) + '</a>') + '<small>' + esc(p.pos) + '</small></td><td class="cl">' + p.g + '</td><td class="pos">' + esc(p.pos) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="note" style="margin-top:10px">Roster from the team\'s public <a href="' + t.sr + '" target="_blank" rel="noopener">SportsRecruits page</a>.' + (young ? ' 14U players are shown by first name and last initial.' : ' Tap a name for her recruiting page.') + ' Blank numbers are not listed there.</p></div>' +
      '<div><div class="kick">Staff</div><h2>The <em>coaches</em></h2><div class="people" style="grid-template-columns:1fr">' + t.coaches.map(function (c) { return person(c.name, c.role); }).join('') + '</div>' +
      '<h3 class="sub">Schedule</h3>' + (up.length ? up.map(function (e) { return evRow(e, false); }).join('') : '<p class="note">No upcoming events are posted for this team yet.</p>') +
      (past.length ? '<h3 class="sub">Played</h3>' + past.slice(0, 6).map(function (e) { return evRow(e, false); }).join('') : '') +
      '<p class="note" style="margin-top:12px">Scores are not posted publicly for this team. Results would show beside each event here.</p>' +
      '<div class="btns" style="margin-top:16px"><a class="btn btn--blue btn--sm" href="tryouts.html">Try out for this team</a><a class="btn btn--line btn--sm" href="schedule.html">Club schedule</a></div></div></div></section>');
  };

  function posGroup(pos) {
    var g = [];
    if (/(^|, )P(,|$)/.test(pos)) g.push('P');
    if (/(^|, )C(,|$)/.test(pos)) g.push('C');
    if (/1B|2B|3B|SS|INF/.test(pos)) g.push('INF');
    if (/OF|LF|CF|RF/.test(pos)) g.push('OF');
    if (/UTL/.test(pos)) g.push('UTL');
    return g;
  }
  P.players = function () {
    var years = {}; HS.forEach(function (x) { years[x.p.g] = 1; });
    shell(phead('For college coaches', 'Player <em>board</em>', HS.length + ' high school age players from the 18U and 16U rosters. Filter by class or position, then tap a player.') +
      '<section class="sec sec--mist"><div class="wrap"><div class="filters"><input class="full" type="search" id="q" placeholder="Search a name" aria-label="Search a name">' +
      '<select id="fy" aria-label="Class"><option value="">All classes</option>' + Object.keys(years).sort().map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select>' +
      '<select id="fp" aria-label="Position"><option value="">All positions</option><option value="P">Pitchers</option><option value="C">Catchers</option><option value="INF">Infield</option><option value="OF">Outfield</option><option value="UTL">Utility</option></select>' +
      '<select id="ft" class="full" aria-label="Team"><option value="">All teams</option>' + D.teams.filter(function (t) { return t.age !== '14U'; }).map(function (t) { return '<option value="' + t.id + '">' + esc(shortName(t)) + '</option>'; }).join('') + '</select></div>' +
      '<p class="note" id="count"></p><div class="board" id="board"></div>' +
      '<p class="note" style="margin-top:16px">Names, classes, numbers and positions are from the club\'s public SportsRecruits rosters. Nothing else about a player is shown. <a href="player.html?id=sample">See a full sample recruiting page</a>.</p></div></section>');
    var q = document.getElementById('q'), fy = document.getElementById('fy'), fp = document.getElementById('fp'), ft = document.getElementById('ft');
    function draw() {
      var s = q.value.trim().toLowerCase();
      var list = HS.filter(function (x) {
        return (!s || x.p.n.toLowerCase().indexOf(s) > -1) && (!fy.value || String(x.p.g) === fy.value) && (!ft.value || x.t.id === ft.value) && (!fp.value || posGroup(x.p.pos).indexOf(fp.value) > -1);
      }).sort(function (a, b) { return a.p.g - b.p.g || a.p.n.localeCompare(b.p.n); });
      document.getElementById('count').textContent = list.length + ' players';
      document.getElementById('board').innerHTML = list.map(function (x) {
        return '<a class="pl" href="player.html?id=' + x.p.id + '"><div class="pl__no">' + esc(x.p.no || '') + '</div><div><b>' + esc(x.p.n) + '</b><span>' + esc(x.p.pos || 'Position not listed') + '</span><span>' + esc(shortName(x.t)) + '</span></div><i>' + x.p.g + '</i></a>';
      }).join('') || '<p>No players match.</p>';
    }
    [q, fy, fp, ft].forEach(function (el) { el.addEventListener('input', draw); }); draw();
  };

  P.player = function () {
    var id = qs('id');
    if (id === 'sample' || !id) return samplePlayer();
    var x = HS.filter(function (h) { return h.p.id === id; })[0];
    if (!x) return samplePlayer();
    var p = x.p, t = x.t;
    document.title = p.n + ', ' + p.g + ' | Explosion Softball';
    var evs = D.events.filter(function (e) { return e.teams.indexOf(t.id) > -1 && d(e.e) >= TODAY; });
    shell(phead('Class of ' + p.g, esc(p.n), esc(t.name), '<a class="crumb" href="players.html">&lsaquo; Player board</a>') +
      '<section class="sec"><div class="wrap pcard"><div class="pcard__id">' + (p.no ? '<div class="pcard__no">' + esc(p.no) + '</div>' : '') + '<img src="img/logo.png" alt="" width="96" height="96"><p style="margin:12px 0 0;font-weight:700">' + esc(shortName(t)) + '</p></div>' +
      '<div><div class="slots"><div class="slot"><span>Class</span><b>' + p.g + '</b></div><div class="slot"><span>Number</span><b>' + esc(p.no || 'N/A') + '</b></div><div class="slot" style="grid-column:span 2"><span>Positions</span><b style="font-size:26px">' + esc(p.pos || 'Not listed') + '</b></div></div>' +
      '<h3 class="sub">Coaches to contact</h3><div class="people">' + t.coaches.filter(function (c) { return c.role !== 'Admin'; }).map(function (c) { return person(c.name, c.role); }).join('') + '</div>' +
      '<p class="note" style="margin-top:8px">Club contact: <a href="' + C.phoneHref + '">' + C.phone + '</a></p>' +
      '<h3 class="sub">Where to see her play</h3>' + (evs.length ? evs.map(function (e) { return evRow(e, false); }).join('') : '<p class="note">No upcoming events are posted for her team yet. <a href="schedule.html">See the club schedule</a>.</p>') +
      '<h3 class="sub">Still to add</h3><div class="slots"><div class="slot empty"><span>Skills video</span><b>Not added</b></div><div class="slot empty"><span>Measurables</span><b>Not added</b></div><div class="slot empty"><span>Academics</span><b>Not added</b></div><div class="slot empty"><span>Photo</span><b>Not added</b></div></div>' +
      '<p class="note" style="margin-top:10px">Only what the club\'s public SportsRecruits roster shows is on this page. The family and coach fill in the rest. <a href="player.html?id=sample">See a finished sample page</a> or <a href="' + t.sr + '" target="_blank" rel="noopener">open the team on SportsRecruits</a>.</p></div></div></section>');
  };
  function samplePlayer() {
    document.title = 'Sample Player | Explosion Softball';
    shell(phead('Class of 2028 · Sample', 'Sample <em>Player</em>', 'This is a made up player that shows what a finished recruiting page holds. Nothing on this page is a real person or a real number.', '<a class="crumb" href="players.html">&lsaquo; Player board</a>') +
      '<section class="sec"><div class="wrap pcard"><div class="pcard__id"><div class="pcard__no">00</div><img src="img/logo.png" alt="" width="96" height="96"><p style="margin:12px 0 0;font-weight:700">Sample Player ' + SAMPLE + '</p></div>' +
      '<div><div class="slots"><div class="slot"><span>Class</span><b>2028</b></div><div class="slot"><span>Position</span><b>SS / 2B</b></div><div class="slot"><span>Bats / throws</span><b>L / R</b></div><div class="slot"><span>GPA</span><b>3.9</b></div></div><p class="note" style="margin-top:6px">' + SAMPLE + ' All four boxes are made up.</p>' +
      '<h3 class="sub">Measurables ' + SAMPLE + '</h3><div class="slots"><div class="slot"><span>Home to first</span><b>2.85</b></div><div class="slot"><span>Overhand velo</span><b>62</b></div><div class="slot"><span>Exit velo</span><b>68</b></div><div class="slot"><span>Pop time</span><b>N/A</b></div></div>' +
      '<h3 class="sub">Skills video ' + SAMPLE + '</h3><p>A link to the player\'s skills video goes here. Sample pages carry no video.</p>' +
      '<h3 class="sub">Coach note ' + SAMPLE + '</h3><p>"Two or three sentences from her head coach about how she plays and what kind of teammate she is."</p>' +
      '<h3 class="sub">Where to see her play</h3>' + (upcoming().slice(0, 2).map(function (e) { return evRow(e, false); }).join('') || '<p class="note">Events appear here.</p>') +
      '<div class="btns" style="margin-top:18px"><a class="btn btn--blue btn--sm" href="contact.html">Ask the club about her</a><a class="btn btn--line btn--sm" href="players.html">Back to the board</a></div></div></div></section>');
  }

  P.commits = function () {
    var by = function (f) { return D.commits.filter(f).map(commitCard).join(''); };
    shell(phead('College commits', 'Next <em>level</em>', 'Seventeen recent Explosion players and the colleges they chose. Tap a card to see the signing or commitment graphic the club posted.') +
      '<section class="sec"><div class="wrap"><div class="kick">Class of 2026</div><h2>Signed, <em>sealed</em></h2><div class="cgrid">' + by(function (c) { return c.cls === 2026; }) + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap"><div class="kick">Class of 2025 and before</div><h2>Already <em>there</em></h2><div class="cgrid">' + by(function (c) { return c.cls !== 2026; }) + '</div>' +
      '<p class="note" style="margin-top:14px">Ten of the class of 2026 cards are from the signing slides on the club home page. Aubrey McLaughlin and the earlier classes are from the club\'s Facebook posts of October 2023 and October 2024. Photos are cropped from those same graphics.</p></div></section>' +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">Before them</div><h2>Explosion <em>names</em> you know</h2><div class="people" style="grid-template-columns:1fr">' +
      D.legends.map(function (l) { return person(l.n, l.college, l.note); }).join('') + '</div></div>' +
      '<div><div class="kick">The 2015 18U roster</div><h2>Fourteen <em>commits</em> on one team</h2><dl class="info">' + D.roll2015.map(function (r) { return '<div style="grid-template-columns:1fr 1fr"><dd>' + esc(r[0]) + '</dd><dd style="color:var(--deep)">' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<p class="note" style="margin-top:10px">Former players and the 2015 commitment list are as reported in a FloSoftball team profile of October 2015.</p></div></div></section>');
  };

  P.schedule = function () {
    var up = upcoming();
    var y26 = D.events.filter(function (e) { return e.s.slice(0, 4) === '2026' && d(e.e) < TODAY; }).reverse();
    var y25 = D.events.filter(function (e) { return e.s.slice(0, 4) === '2025'; }).reverse();
    var sets = { up: up, y26: y26, y25: y25 };
    shell(phead('Schedule and results', 'Where we <em>play</em>', 'Showcases and tournaments the teams have posted, from Huntington Beach to Clearwater. Tap a team under an event for its roster.') +
      '<section class="sec"><div class="wrap"><div class="tabs" role="tablist"><button class="on" data-set="up">Upcoming (' + up.length + ')</button><button data-set="y26">2026 (' + y26.length + ')</button><button data-set="y25">Fall 2025 (' + y25.length + ')</button></div><div id="evs"></div>' +
      '<p class="note" style="margin-top:14px">Events and dates are from the teams\' public SportsRecruits pages. Not every team has posted its schedule there.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap"><div class="kick">Results</div><h2>Scores <em>go here</em></h2><p class="lead">The club does not post game scores publicly, so none are shown. With a site like this, a coach enters the score from the dugout and it lands on the team page and here.</p>' +
      '<div class="ev" style="max-width:560px"><div class="ev__d"><span>Sat</span><b>W</b><span>5 to 2</span></div><div><h3>Explosion 5, Opponent 2 ' + SAMPLE + '</h3><p>Pool play, Field 3. Made up score to show the layout.</p></div></div></div></section>');
    function draw(k) { document.getElementById('evs').innerHTML = sets[k].map(function (e) { return evRow(e); }).join('') || '<p>Nothing posted yet.</p>'; }
    document.querySelectorAll('.tabs button').forEach(function (b) { b.addEventListener('click', function () { document.querySelectorAll('.tabs button').forEach(function (o) { o.classList.remove('on'); }); b.classList.add('on'); draw(b.getAttribute('data-set')); }); });
    draw('up');
  };

  P.tryouts = function () {
    var T = D.tryouts;
    shell(phead('Tryouts', 'All positions <em>open and earned</em>', 'Organizational tryouts cover 10U, 12U, 14U, 16U and 18U. Individual teams also hold their own workouts through the year.') +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">How it runs</div><h2>Organizational <em>tryouts</em></h2>' +
      '<dl class="info"><div><dt>Where</dt><dd>' + T.park + '<br><span style="font-weight:400">' + T.addr + '</span></dd></div><div><dt>Ages</dt><dd>' + T.ages.join(', ') + '</dd></div><div><dt>Sessions</dt><dd>' + T.sessions.join(' and ') + ', both days</dd></div><div><dt>Last held</dt><dd>' + T.lastDates + '</dd></div><div><dt>Check in</dt><dd>At the table when you arrive</dd></div></dl>' +
      '<p class="note" style="margin-top:10px">Details are from the club\'s own tryout flyers of August 2025. The 2027 dates have not been posted, so the dates in the form are samples.</p>' +
      '<h3 class="sub">Club flyers</h3><div class="flyers">' +
      '<button type="button" data-full="img/flyer-org-tryouts-2025.jpg" data-cap="Organizational tryouts flyer, August 2025"><div class="fpic"><img src="img/flyer-org-tryouts-2025.jpg" alt="Organizational tryouts flyer" loading="lazy"></div><small>Organizational tryouts, Aug 2025</small></button>' +
      '<button type="button" data-full="img/flyer-aikey-16u-2025.jpg" data-cap="Explosion Aikey 16U flyer, fall 2025"><div class="fpic"><img src="img/flyer-aikey-16u-2025.jpg" alt="Explosion Aikey 16U tryout flyer" loading="lazy"></div><small>Aikey 16U, fall 2025</small></button>' +
      '<button type="button" data-full="img/flyer-kim-16u-2025.jpg" data-cap="Explosion Kim 16U flyer, August 2025"><div class="fpic"><img src="img/flyer-kim-16u-2025.jpg" alt="Explosion Kim 16U tryout flyer" loading="lazy"></div><small>Kim 16U, Aug 2025</small></button></div></div>' +
      '<div><div class="kick">Sign up</div><h2>Save a <em>spot</em></h2><form class="form" id="tryForm">' +
      '<div class="step"><b>1</b>Age group</div><div class="seg" role="radiogroup" aria-label="Age group">' + T.ages.map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 3 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b>Session ' + SAMPLE + '</div><div class="picks">' +
      [['Saturday, August 7, 2027', '9 AM to 12 PM'], ['Saturday, August 7, 2027', '2 PM to 5 PM'], ['Sunday, August 8, 2027', '9 AM to 12 PM'], ['Sunday, August 8, 2027', '2 PM to 5 PM']].map(function (s, i) { return '<label class="pick"><input type="radio" name="ses" value="' + s[0] + ', ' + s[1] + '"' + (i === 0 ? ' checked' : '') + '><span><div><b>' + s[1] + '</b><small>' + s[0] + ' · Veterans Sports Park</small></div><i></i></span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>3</b>Player and parent</div>' + contactFields +
      '<div class="two"><label>Grad year<select name="gy"><option>2027</option><option>2028</option><option selected>2029</option><option>2030</option><option>2031</option><option>2032</option><option>2033</option><option>2034</option></select></label><label>Main position<select name="pos"><option>Pitcher</option><option>Catcher</option><option>Infield</option><option>Outfield</option><option>Utility</option></select></label></div>' +
      '<label>Current team, if any<input type="text" name="cur" autocomplete="off"></label>' +
      '<button class="btn btn--blue" type="submit">Sign up for tryouts</button><p class="note">Sample form. Nothing is sent.</p></form></div></div></section>');
    wireForm('tryForm', function (f) { return doneBox('You are on the list', ['<b>' + val(f, 'pf') + ' ' + val(f, 'pl') + '</b>, ' + val(f, 'age') + ', ' + val(f, 'pos') + '.', val(f, 'ses') + ' at Veterans Sports Park, Tustin.']); });
  };

  P.register = function () {
    shell(phead('Register', 'Join your <em>team</em>', 'For players who have been offered a spot. Pick the team, fill in the player and parent details, and the coach gets the rest.') +
      '<section class="sec sec--mist"><div class="wrap" style="max-width:760px"><form class="form" id="regForm">' +
      '<div class="step"><b>1</b>Team</div><label class="sr" for="rteam">Team</label><select id="rteam" name="team">' + D.teams.map(function (t) { return '<option>' + esc(t.name) + '</option>'; }).join('') + '</select>' +
      '<div class="step"><b>2</b>Player and parent</div>' + contactFields +
      '<div class="two"><label>Grad year<select name="gy"><option>2027</option><option>2028</option><option>2029</option><option>2030</option><option>2031</option></select></label><label>Jersey size<select name="sz"><option>Youth L</option><option>Adult S</option><option selected>Adult M</option><option>Adult L</option><option>Adult XL</option></select></label></div>' +
      '<div class="step"><b>3</b>Payment plan ' + SAMPLE + '</div><div class="picks">' +
      '<label class="pick"><input type="radio" name="plan" value="Deposit now, $250" data-amt="250" checked><span><div><b>Deposit now</b><small>Holds the roster spot. Balance set by the team.</small></div><i>$250</i></span></label>' +
      '<label class="pick"><input type="radio" name="plan" value="Monthly, $175" data-amt="175"><span><div><b>Monthly</b><small>First month due today.</small></div><i>$175</i></span></label></div>' +
      '<div class="total"><span>Due today ' + SAMPLE + '<br>The club does not post dues. These amounts are made up.</span><b id="rtot">$250</b></div>' +
      '<label class="check"><input type="checkbox" required><span>I am the parent or guardian of this player and agree to the club code of conduct.</span></label>' +
      '<button class="btn" type="submit">Submit registration</button><p class="note">Sample form. No card is asked for and nothing is sent. The team store for uniforms and gear is run by <a href="' + C.store + '" target="_blank" rel="noopener">BSN Sports</a>.</p></form></div></section>');
    var f = document.getElementById('regForm');
    f.addEventListener('change', function () { var c = f.querySelector('input[name=plan]:checked'); document.getElementById('rtot').textContent = '$' + c.getAttribute('data-amt'); });
    wireForm('regForm', function (f) { return doneBox('Registration received', ['<b>' + val(f, 'pf') + ' ' + val(f, 'pl') + '</b> for ' + val(f, 'team') + '.', 'Plan: ' + esc(f.querySelector('input[name=plan]:checked').value) + ' (sample amount).']); });
  };

  P.workout = function () {
    var W = D.workout;
    shell(phead('Training', 'Explosion College <em>Workout</em>', 'One day, on the field, in front of college coaches. The club\'s college workouts go back to 2014. In 2026 it ran the day before the June Premier Showcase in Huntington Beach.') +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">The event</div><h2>In front of <em>coaches</em></h2>' +
      '<dl class="info"><div><dt>Last held</dt><dd>' + W.last + ', ' + W.where + '</dd></div><div><dt>Next</dt><dd>Thursday, June 10, 2027 ' + SAMPLE + '</dd></div><div><dt>Where</dt><dd>Veterans Sports Park, Tustin ' + SAMPLE + '</dd></div></dl>' +
      '<div class="facts" style="margin-top:20px;background:var(--ink);border-radius:6px;border:0;grid-template-columns:1fr 1fr"><div><b>45</b><span>College coaches at the October 2014 workout</span></div><div style="border-right:0"><b>65+</b><span>College coaches at the June 2015 workout</span></div></div>' +
      '<p class="note" style="margin-top:10px">The 2026 date is from the club\'s SportsRecruits event list. Coach counts are as reported by FloSoftball in October 2015. The 2027 date, the place, the session times and the prices are samples.</p>' +
      '<h3 class="sub">How the day runs</h3><p>Players check in, warm up as a group and rotate through stations by position. Coaches get a roster sheet with each player\'s number, class and positions. The player board on this site carries the same list all year.</p><p><a href="players.html">Open the player board</a></p></div>' +
      '<div><div class="kick">Sign up</div><h2>Pick your <em>sessions</em></h2><form class="form" id="wkForm">' +
      '<div class="step"><b>1</b>Grad year</div><div class="seg" role="radiogroup" aria-label="Grad year">' + W.grads.map(function (g, i) { return '<label><input type="radio" name="gy" value="' + g + '"' + (i === 1 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b>Sessions ' + SAMPLE + '</div><div class="picks">' + W.sessions.map(function (s, i) { return '<label class="pick"><input type="checkbox" name="ses" value="' + esc(s.t) + '" data-amt="' + s.price + '"' + (i === 1 ? ' checked' : '') + '><span><div><b>' + esc(s.t) + '</b><small>' + s.time + '</small></div><i>$' + s.price + '</i></span></label>'; }).join('') + '</div>' +
      '<div class="total"><span><span id="wkn">1 session</span> ' + SAMPLE + '</span><b id="wkt">$40</b></div>' +
      '<div class="step"><b>3</b>Player and parent</div>' + contactFields +
      '<label>Explosion team<select name="team">' + D.teams.filter(function (t) { return t.age !== '14U'; }).map(function (t) { return '<option>' + esc(t.name) + '</option>'; }).join('') + '<option>Not on an Explosion team yet</option></select></label>' +
      '<button class="btn btn--blue" type="submit">Reserve my sessions</button><p class="note">Sample form. No card is asked for and nothing is sent.</p></form></div></div></section>');
    var f = document.getElementById('wkForm');
    function tot() { var n = 0, t = 0; f.querySelectorAll('input[name=ses]:checked').forEach(function (c) { n++; t += +c.getAttribute('data-amt'); }); document.getElementById('wkn').textContent = n + (n === 1 ? ' session' : ' sessions'); document.getElementById('wkt').textContent = '$' + t; return [n, t]; }
    f.addEventListener('change', tot); tot();
    f.addEventListener('submit', function (e) { if (!tot()[0]) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('wkn').textContent = 'Pick at least one session'; } }, true);
    wireForm('wkForm', function (f) { var s = []; f.querySelectorAll('input[name=ses]:checked').forEach(function (c) { s.push(esc(c.value)); }); return doneBox('Sessions reserved', ['<b>' + val(f, 'pf') + ' ' + val(f, 'pl') + '</b>, class of ' + esc(f.querySelector('input[name=gy]:checked').value) + '.', s.join('. ') + '.', 'Total: ' + document.getElementById('wkt').textContent + ' (sample price).']); });
  };

  P.coaches = function () {
    shell(phead('Coaches and staff', 'The <em>staff</em>', 'Directors and coaches as the club lists them, with the teams they work with.') +
      '<section class="sec"><div class="wrap"><div class="kick">Organization</div><h2>Directors <em>and admin</em></h2><div class="people people--3">' + D.staff.slice(0, 6).map(function (s) { return person(s.n, s.role, s.note); }).join('') + '</div>' +
      '<h2 style="margin-top:40px">Team <em>coaches</em></h2><div class="people people--3">' + D.staff.slice(6).map(function (s) { return person(s.n, s.role, s.note); }).join('') + '</div>' +
      '<p class="note" style="margin-top:14px">Names, roles and team assignments are from the club\'s public SportsRecruits staff list. No coach photos or bios are published there, so none are shown. A photo and a short bio for each coach would go on these cards.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap split"><div class="wide"><img src="img/practice-strip.jpg" alt="Explosion players stretching in a line at practice" loading="lazy" width="1024" height="192"></div><div><div class="kick">Coaching here</div><h2>Want to <em>coach?</em></h2><p class="lead">Explosion teams run out of Orange County and North County San Diego. Reach the club through the contact page.</p><a class="btn" href="contact.html">Contact the club</a></div></div></section>');
  };

  P.about = function () {
    shell(phead('About the club', 'Since <em>1998</em>', esc(C.intro)) +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">The club</div><h2>Southern California <em>softball</em></h2><p class="lead">Explosion is a girls travel softball organization based in Huntington Beach, with teams from 14U through 18U on its public rosters and tryouts down to 10U.</p><p>Teams train at Veterans Sports Park in Tustin and play the big Southern California events, including the PGF Shootout and PGF Nationals in Huntington Beach, then travel to Colorado, Arizona, Texas, Georgia and Florida for showcases.</p><p>The Indian teams are based in North County San Diego under San Diego Director Steve Indian.</p><div class="btns"><a class="btn btn--blue" href="teams.html">See the teams</a><a class="btn btn--line" href="coaches.html">Meet the staff</a></div></div>' +
      '<div class="wide"><img src="img/hero-signed.jpg" alt="Three Explosion players who signed with colleges in the class of 2026" loading="lazy" width="1440" height="680"></div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap split split--top"><div><div class="kick">History</div><h2>The <em>record</em></h2><ul class="tl">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b>' + esc(h[1]) + '</li>'; }).join('') + '</ul><p class="note">History through 2015 is as reported in a FloSoftball team profile of October 2015.</p></div>' +
      '<div><div class="kick">Where we train</div><h2>Veterans <em>Sports Park</em></h2><dl class="info"><div><dt>Address</dt><dd>1645 Valencia Ave, Tustin, CA 92782</dd></div><div><dt>Fields</dt><dd>Tryouts use Fields 2 and 3</dd></div><div><dt>Home events</dt><dd>PGF and Surf City events in Huntington Beach</dd></div></dl><p class="note" style="margin-top:8px">A city park, not a club facility. The address is from the club\'s tryout flyers.</p>' +
      '<h3 class="sub">Sponsors</h3><div class="spons">' + D.sponsors.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + esc(s.n) + '</a>'; }).join('') + '</div></div></div></section>');
  };

  P.photos = function () {
    var ph = [['img/orig/mclaughlin.jpg', 'Aubrey McLaughlin, UCLA'], ['img/orig/gonzalez.jpg', 'Mimi Gonzalez, Long Beach State'], ['img/orig/zavarella.jpg', 'Sofia Zavarella, Santa Clara'], ['img/orig/blake.jpg', 'Lo Blake, Seton Hall'], ['img/practice-strip.jpg', 'Warm ups at practice'], ['img/orig/lemus.jpg', 'Kalena Lemus, New Mexico State']];
    shell(phead('Photos', 'On the <em>field</em>', 'Pictures the club has posted. Tap one to open it full size.') +
      '<section class="sec"><div class="wrap"><div class="pgrid">' + ph.map(function (p) { return '<button type="button" data-full="' + p[0] + '" data-cap="' + esc(p[1]) + '"><img src="' + p[0] + '" alt="' + esc(p[1]) + '" loading="lazy"></button>'; }).join('') + '</div>' +
      '<p class="note">From the club\'s home page and Facebook page. This gallery fills up fast once coaches and parents can add game photos from their phones.</p>' +
      '<h3 class="sub">Flyers</h3><div class="flyers">' +
      '<button type="button" data-full="img/flyer-org-tryouts-2025.jpg" data-cap="Organizational tryouts flyer, August 2025"><div class="fpic"><img src="img/flyer-org-tryouts-2025.jpg" alt="Organizational tryouts flyer" loading="lazy"></div><small>Organizational tryouts, Aug 2025</small></button>' +
      '<button type="button" data-full="img/flyer-aikey-16u-2025.jpg" data-cap="Explosion Aikey 16U flyer, fall 2025"><div class="fpic"><img src="img/flyer-aikey-16u-2025.jpg" alt="Explosion Aikey 16U flyer" loading="lazy"></div><small>Aikey 16U, fall 2025</small></button>' +
      '<button type="button" data-full="img/flyer-kim-16u-2025.jpg" data-cap="Explosion Kim 16U flyer, August 2025"><div class="fpic"><img src="img/flyer-kim-16u-2025.jpg" alt="Explosion Kim 16U flyer" loading="lazy"></div><small>Kim 16U, Aug 2025</small></button></div></div></section>');
  };

  function newsItem(n) {
    var a = d(n.date), when = n.sampleDate ? 'Class of 2026' : MON[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear();
    return '<article class="nitem' + (n.img ? ' has' : '') + '">' + (n.img ? '<div class="nitem__pic"><img src="' + n.img + '" alt="" loading="lazy"></div>' : '') + '<div class="nitem__b"><time>' + when + '</time><h3>' + esc(n.title) + '</h3><p>' + esc(n.body) + (n.link ? ' <a href="' + n.link + '">See the cards</a>' : '') + '</p><small>' + esc(n.src) + '</small></div></article>';
  }
  P.news = function () {
    shell(phead('News', 'From the <em>club</em>', 'Signings, alumni and shout outs, in the club\'s own words where we could quote them.') +
      '<section class="sec"><div class="wrap"><div class="nlist">' + D.news.map(newsItem).join('') + '</div></div></section>');
  };

  P.contact = function () {
    shell(phead('Contact', 'Get in <em>touch</em>', 'Questions about a team, a tryout or the College Workout.') +
      '<section class="sec"><div class="wrap split split--top"><div><div class="kick">The club</div><h2>Explosion <em>Softball</em></h2><dl class="info">' +
      '<div><dt>Phone</dt><dd><a href="' + C.phoneHref + '">' + C.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Based</dt><dd>Huntington Beach, California</dd></div><div><dt>Practice</dt><dd>Veterans Sports Park, 1645 Valencia Ave, Tustin</dd></div>' +
      '<div><dt>Follow</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> · <a href="' + C.sr + '" target="_blank" rel="noopener">SportsRecruits</a></dd></div><div><dt>Gear</dt><dd><a href="' + C.store + '" target="_blank" rel="noopener">Explosion team store at BSN Sports</a></dd></div></dl>' +
      '<p class="note" style="margin-top:10px">Phone and email are the ones printed on the club\'s Facebook page.</p></div>' +
      '<div><div class="kick">Send a note</div><h2>Ask a <em>question</em></h2><form class="form" id="conForm"><div class="two"><label>Your name<input type="text" name="nm" required autocomplete="off"></label><label>Email<input type="email" name="em" required autocomplete="off"></label></div>' +
      '<label>About<select name="ab"><option>Tryouts</option><option>A specific team</option><option>College Workout</option><option>College coach asking about a player</option><option>Something else</option></select></label><label>Message<textarea name="msg" rows="5" required></textarea></label>' +
      '<button class="btn btn--blue" type="submit">Send</button><p class="note">Sample form. Nothing is sent.</p></form></div></div></section>');
    wireForm('conForm', function (f) { return doneBox('Thanks, ' + val(f, 'nm'), ['Your note about "' + val(f, 'ab') + '" would go to the club here.']); });
  };

  (P[page] || P.home)();
})();
