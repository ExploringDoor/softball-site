/* Ohio Future Basketball sample: renders every page from js/data.js and js/teams.js. No build step. */
(function () {
  var D = window.OF, T = window.OF_TEAMS, EV = window.OF_EVENTS, AL = window.OF_ALUMNI, C = D.club;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var q = new URLSearchParams(location.search), mem = {};
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function team(id) { return T.filter(function (t) { return t.id === id; })[0]; }
  function ord(n) { return n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'); }
  function gradeNum(y) { return 12 - (y - 2027); }
  function grade(y) { var g = gradeNum(y); return g > 12 ? 'Graduated' : ord(g) + ' grade'; }
  function gshort(y) { var g = gradeNum(y); return g > 12 ? 'Grads' : ord(g); }
  function isHS(t) { return t.year >= 2027 && t.year <= 2030; }
  function tshort(t) { return t.name.replace(/^\d{4}\s+/, ''); }
  function divLabel(t) { return t.g === 'boys' ? 'Boys' : 'Girls'; }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function pic(src, ratio, pos, alt, cls) { return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt || '') + '"' + (cls === 'eager' ? '' : ' loading="lazy"') + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }
  function zoom(src, ratio, pos, cap, cls, eager) { return '<button type="button" class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '" data-lb="' + src + '" data-cap="' + esc(cap || '') + '" aria-label="Open photo: ' + esc(cap || '') + '"><img src="' + src + '" alt="' + esc(cap || '') + '"' + (eager ? '' : ' loading="lazy"') + (pos ? ' style="object-position:' + pos + '"' : '') + '></button>'; }
  function allPlayers() { var o = []; T.forEach(function (t) { t.players.forEach(function (p) { o.push({ p: p, t: t }); }); }); return o; }
  function findPlayer(id) { return allPlayers().filter(function (x) { return x.p.id === id; })[0]; }
  function shortlist() { return sget('ohfut_list') || []; }
  function initials(n) { return n.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function coachNames(t) { return t.coaches.map(function (c) { return c.name; }).join(' and '); }

  var NAV = [['teams', 'Teams', 'teams.html'], ['players', 'Players', 'players.html'], ['alumni', 'Alumni', 'alumni.html'], ['schedule', 'Schedule', 'schedule.html'], ['training', 'Training', 'training.html'], ['coaches', 'Coaches', 'coaches.html'], ['news', 'News', 'news.html'], ['photos', 'Photos', 'photos.html'], ['contact', 'Contact', 'contact.html']];
  var SUB = { teams: '30 teams, boys and girls', players: 'For college coaches', alumni: 'Commits and college players', schedule: 'Tournaments by team', training: 'Workout series sign up', coaches: 'Directors and staff', news: 'From the club', photos: '', contact: 'Directors and admins' };
  function header() {
    var cur = page === 'team' ? 'teams' : page === 'player' ? 'players' : page;
    return '<header class="top"><div class="wrap"><a class="brand" href="index.html" aria-label="Ohio Future Basketball home"><img src="img/logo.png" alt="Ohio Future logo" width="545" height="560"><span class="bt"><b>Ohio Future</b><span>' + C.slogan + '</span></span></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[2] + '"' + (cur === n[0] ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="btn sm" href="tryouts.html" style="color:#fff;margin-left:8px;padding:0 14px">Tryouts</a></nav>' +
      '<button class="menuBtn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="sheet"><span></span></button></div></header>' +
      '<div class="sheet" id="sheet" hidden>' + NAV.map(function (n) { return '<a href="' + n[2] + '">' + n[1] + '<small>' + SUB[n[0]] + '</small></a>'; }).join('') + '<a href="register.html">Register<small>Season sign up</small></a><a class="btn" href="tryouts.html">Tryouts</a></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><div class="r1"><img src="img/logo.png" alt="" width="545" height="560"><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="contact.html">Contact</a><a href="' + C.store + '" target="_blank" rel="noopener">Team Store</a><a href="' + C.social[0].url + '" target="_blank" rel="noopener">X</a><a href="' + C.social[2].url + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.social[4].url + '" target="_blank" rel="noopener">Facebook</a></div>' +
      '<div class="fine">Sample site built for Ohio Future Basketball by Main Line Web Design. Not the club\'s official site.</div></div></footer>';
  }
  function ph(crumb, title, sub, crumbHref) {
    return '<section class="ph"><div class="wrap">' + (crumb ? (crumbHref ? '<a class="crumb" href="' + crumbHref + '">' + crumb + '</a>' : '<span class="crumb">' + crumb + '</span>') : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }
  function teamCard(t) {
    var n = D.teamNotes[t.id];
    return '<a class="tcard ' + t.g + '" href="team.html?id=' + t.id + '"><span class="yr"><span>' + t.year + '<small>' + gshort(t.year) + ' ' + (t.g === 'boys' ? 'boys' : 'girls') + '</small></span></span>' +
      '<span class="tx"><b>' + esc(tshort(t)) + (n ? '<span class="badge">' + esc(n.title) + '</span>' : '') + '</b><span>' + (t.coaches.length ? 'Coach ' + esc(coachNames(t)) : 'Coach to be named') + ' · ' + t.players.length + ' players</span></span><span class="go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button type="button" class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from' : 'Add to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.900 1-6.100L3.200 9.500l6.100-.9z"/></svg></button>'; }
  function pline(p) { return [p.ht, p.pos, p.school].filter(Boolean).join(' · '); }
  function rosterTile(p, t, opts) {
    opts = opts || {}; var hs = isHS(t), r = D.recruiting[p.id];
    var inner = '<span class="n">' + esc(p.num || '') + '</span><span class="who"><b>' + esc(p.name) + (r && r.commit ? ' <span class="badge">Committed</span>' : '') + '</b><span class="ln">' + esc(pline(p) || (opts.team ? '' : 'Class of ' + (p.grad || t.year))) + (opts.team ? (pline(p) ? ' · ' : '') + esc(t.name) : '') + '</span></span>';
    var right = '<span class="r">' + (p.grad ? '\'' + String(p.grad).slice(2) : '') + '</span>';
    if (!hs) return '<div class="pl">' + inner + right + '</div>';
    return '<div class="pl" style="padding-right:4px"><a href="player.html?id=' + p.id + '" style="display:contents;text-decoration:none">' + inner + '</a><span class="r">' + (p.grad ? '\'' + String(p.grad).slice(2) : '') + (opts.star ? starBtn(p) : '') + '</span></div>';
  }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return Array.isArray(o) ? '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>' : '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function newsDate(s) { var d = dt(s); return '<span class="dt"><small>' + MON[d.getMonth()] + '</small>' + d.getDate() + '</span>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function newsCard(n) {
    var t = n.team && team(n.team);
    return '<article class="ncard">' + (n.photo ? zoom(n.photo, '16/10', '50% 40%', n.title) : '') + '<div class="nb"><div class="meta"><b class="' + n.tag.split(' ')[0] + '">' + n.tag + '</b><span>' + longDate(n.d) + '</span></div><h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p><div class="lk">' +
      (t ? '<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>' : '') + (n.img ? '<button type="button" data-lb="' + n.img + '" data-cap="' + esc(n.title + '. Graphic posted by the club.') + '">See the club\'s graphic</button>' : '') + '<a href="' + n.src + '" target="_blank" rel="noopener">Post by ' + esc(n.who) + '</a></div></div></article>';
  }
  function finderHTML(g, gr, light) {
    var years = []; T.forEach(function (t) { if ((g === 'all' || t.g === g) && years.indexOf(t.year) < 0) years.push(t.year); }); years.sort(function (a, b) { return a - b; });
    var ys = years.filter(function (y) { return y > 2026; }); if (years.indexOf(2026) > -1) ys.push(2026);
    return '<div class="finder"><div class="seg" role="group" aria-label="Division">' + [['all', 'All'], ['boys', 'Boys'], ['girls', 'Girls']].map(function (s) { return '<button type="button" data-g="' + s[0] + '" aria-pressed="' + (g === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chips" role="group" aria-label="Grade"><button type="button" class="chip" data-gr="all" aria-pressed="' + (gr === 'all') + '">All grades</button>' + ys.map(function (y) { return '<button type="button" class="chip" data-gr="' + y + '" aria-pressed="' + (String(gr) === String(y)) + '">' + gshort(y) + '<small>\'' + String(y).slice(2) + '</small></button>'; }).join('') + '</div></div>';
  }
  function finderList(g, gr, limit) {
    var l = T.filter(function (t) { return (g === 'all' || t.g === g) && (gr === 'all' || String(t.year) === String(gr)); });
    l.sort(function (a, b) { return (a.year === 2026) - (b.year === 2026) || a.year - b.year || (a.g < b.g ? -1 : a.g > b.g ? 1 : 0); });
    if (!l.length) return '<p class="empty">No team at that grade in this division. Pick another grade.</p>';
    var more = limit && l.length > limit ? l.length - limit : 0;
    return '<div class="tgrid">' + (limit ? l.slice(0, limit) : l).map(teamCard).join('') + '</div>' + (more ? '<p style="margin-top:14px"><a class="more" href="teams.html?g=' + g + '&gr=' + gr + '">See all ' + l.length + ' teams</a></p>' : '');
  }
  function offerCard(id) {
    var x = findPlayer(id), r = D.recruiting[id]; if (!x) return '';
    return '<a class="cc" href="player.html?id=' + id + '"><span class="ini">' + initials(x.p.name) + '</span><span><b>' + esc(x.p.name) + '</b><span>' + esc([x.p.pos, x.p.school, 'Class of ' + x.p.grad].filter(Boolean).join(' · ')) + '</span>' +
      (r.commit ? '<span class="to">Committed: ' + esc(r.commit) + '</span>' : '') + (r.offers ? '<span>' + (r.commit ? 'Offers: ' : '<span class="to" style="display:inline">Offers:</span> ') + esc(r.offers.join(', ')) + '</span>' : '') + '</span></a>';
  }
  function sampleDone(title, text) { return '<div class="done" role="status"><h3>' + title + '</h3><p>' + text + '</p><p class="note" style="margin:0">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }

  var P = {};

  P.home = function () {
    var nPlayers = allPlayers().length, hsN = allPlayers().filter(function (x) { return isHS(x.t); }).length;
    var commits = Object.keys(D.recruiting).filter(function (k) { return D.recruiting[k].commit; });
    var offered = Object.keys(D.recruiting).filter(function (k) { return D.recruiting[k].offers && !D.recruiting[k].commit; });
    return '<section class="hero">' + pic('img/hero-e40-2029.webp', '5/4', '50% 34%', 'Ohio Future 2029 girls pointing to their line on the Elite 40 Championship bracket', 'eager') +
      '<div class="heroTxt"><div class="where">Newark, Ohio · Boys and girls · Grades 3 to 12</div><h1>Ohio Future Basketball</h1><div class="slog">' + C.slogan + '</div>' +
      '<p>' + C.line + ' 30 teams, coached by high school and college coaches, playing the Elite 40 and NE2K circuits.</p>' +
      '<div class="btns"><a class="btn" href="teams.html">Find your team</a><a class="btn ghost" href="tryouts.html">Tryouts</a></div>' +
      '<p class="cap" style="margin-top:16px">Photo: the 2029 girls at the Elite 40 Championship bracket, Louisville, July 2026.</p></div></section>' +

      '<section class="sec tight"><div class="wrap"><div class="board"><div><b>30</b><span>teams on the club\'s list: 15 boys, 15 girls</span></div><div><b>' + nPlayers + '</b><span>players on the posted rosters</span></div><div><b>' + AL.length + '</b><span>alumni who went on to play in college, classes 2017 to 2026</span></div><div><b>3<i>/</i>12</b><span>grades covered, 3rd through 12th</span></div></div></div></section>' +

      '<section class="sec" style="padding-top:18px"><div class="wrap"><div class="head"><div><div class="kick">Teams</div><h2>Find your team</h2></div><a class="more" href="teams.html">All 30 teams</a></div><div id="finder"></div><div id="flist"></div></div></section>' +

      '<section class="sec court"><div class="wrap"><div class="head"><div><div class="kick">Recruiting</div><h2>Class of 2027 on the move</h2><p class="lede" style="margin-top:10px">' + commits.length + ' commitments and ' + offered.length + ' more players holding college offers this fall, all announced by the club.</p></div><a class="more" href="players.html">Players board</a></div>' +
      '<div class="cgrid">' + commits.concat(offered).slice(0, 6).map(offerCard).join('') + '</div><p style="margin-top:18px"><a class="more" href="alumni.html">All commits, offers and ' + AL.length + ' alumni</a></p></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head"><div><div class="kick">News</div><h2>From the club</h2></div><a class="more" href="news.html">All news</a></div><div class="grid3">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>' +
      '<div style="margin-top:8px">' + D.news.slice(3, 7).map(function (n) { return '<a class="nrow" href="news.html">' + newsDate(n.d) + '<span><b>' + esc(n.title) + '</b><span>' + esc(n.text) + '</span></span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap split"><div>' + zoom('img/r4r-team.webp', '1/1', '50% 30%', 'Ohio Future at the Run 4 Roses Classic, Louisville, July 2026') + '<p class="cap">At the Run 4 Roses Classic, Louisville, July 2026.</p></div>' +
      '<div><div class="kick">Tryouts and training</div><h2>Get in the gym with us</h2><p class="lede" style="margin:12px 0 16px">Evaluations and tryouts run at Newark and Granville High Schools: skill work, live play and feedback from high school and college coaches. Coach Kellon Thomas leads the workout series.</p>' +
      '<ul class="list" style="margin-bottom:18px">' + D.tryouts.expect.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>' +
      '<div class="btns"><a class="btn" href="tryouts.html">Tryout sign up</a><a class="btn ghost" href="training.html">Workout series</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head"><div><div class="kick">Who runs it</div><h2>Coached by coaches</h2><p class="lede" style="margin-top:10px">Head coaches, varsity assistants and former college and pro players lead Ohio Future teams.</p></div><a class="more" href="coaches.html">Meet the staff</a></div>' +
      '<div class="grid4">' + D.coaches.slice(0, 4).map(function (c) { return '<a href="coaches.html#' + c.id + '" style="text-decoration:none">' + pic(c.photo, '4/5', c.pos, c.name) + '<h3 style="margin-top:10px">' + esc(c.name) + '</h3><div class="note">' + esc(c.role) + '</div></a>'; }).join('') + '</div></div></section>';
  };

  P.teams = function () {
    return ph('Ohio Future', 'Teams', '30 teams listed by the club: 15 boys and 15 girls, 3rd grade through high school. Tap a division, then a grade.') +
      '<section class="sec"><div class="wrap"><div id="finder"></div><div id="flist"></div><p class="note" style="margin-top:18px">Teams are named by graduation year and head coach, the way the club lists them. Grades are for the 2026-27 school year.</p></div></section>';
  };

  P.team = function () {
    var t = team(q.get('id')) || T[1], n = D.teamNotes[t.id], hs = isHS(t), grad = t.year === 2026;
    var coaches = t.coaches.length ? t.coaches.map(function (c) { var b = D.coachBio[c.name]; return '<div class="card"><div class="kick">Coach</div><h3>' + esc(c.name) + '</h3><dl class="kv">' + (c.phone ? '<dt>Phone</dt><dd><a href="' + tel(c.phone) + '">' + esc(c.phone) + '</a></dd>' : '') + (c.email ? '<dt>Email</dt><dd style="word-break:break-all"><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></dd>' : '') + '</dl>' + (b ? '<p style="margin-top:10px"><a class="more" href="coaches.html#' + b + '">Coach bio</a></p>' : '') + '</div>'; }).join('') : '<div class="card"><div class="kick">Coach</div><h3>To be named</h3><p class="note">The club\'s page for this team does not list a coach yet.</p></div>';
    var practice = t.practice.length ? '<p>' + t.practice.map(esc).join('<br>') + '</p>' : '<p class="note">Practice days, times and gym go here. The club\'s page for this team has none posted.</p>';
    return ph(divLabel(t) + ' teams', esc(t.name), (grad ? 'Class of 2026. This group has graduated.' : divLabel(t) + ', ' + grade(t.year) + ' (class of ' + t.year + ')') + ' · ' + t.players.length + ' players' + (t.coaches.length ? ' · Coach ' + esc(coachNames(t)) : ''), 'teams.html?g=' + t.g) +
      (n ? '<section class="sec tight" style="padding-bottom:0"><div class="wrap"><div class="card" style="border-left:5px solid var(--red)"><div class="kick">' + esc(n.title) + '</div><p style="font-size:17px;font-weight:600">' + esc(n.text) + '</p><p class="note"><a href="' + n.src + '" target="_blank" rel="noopener">Source: ' + esc(n.srcLabel) + '</a></p></div></div></section>' : '') +
      (n && n.photos ? '<section class="sec tight" style="padding-bottom:0"><div class="wrap"><div class="grid2">' + n.photos.map(function (p) { return '<figure style="margin:0">' + zoom(p.src, '4/3', '50% 32%', p.cap, '', true) + '<figcaption class="cap">' + esc(p.cap) + '</figcaption></figure>'; }).join('') + '</div></div></section>' : '') +
      '<section class="sec"><div class="wrap"><div class="head"><div><div class="kick">Roster</div><h2>' + t.players.length + ' players</h2></div>' + (hs ? '<span class="note">Tap a player for the recruiting page</span>' : '') + '</div><div class="ros">' + t.players.map(function (p) { return rosterTile(p, t); }).join('') + '</div><p class="note" style="margin-top:12px">Names, numbers, schools and class years as posted on the club\'s team page.</p></div></section>' +
      '<section class="sec tight" style="padding-top:0"><div class="wrap grid2">' + coaches + '<div class="card"><div class="kick">Practice</div><h3>Where and when</h3>' + practice + '</div></div></section>' +
      '<section class="sec dark"><div class="wrap"><div class="head"><div><div class="kick">Schedule</div><h2>2026 tournaments</h2><p class="lede" style="margin-top:10px">The ' + t.sched.length + ' events posted for this team last season. The 2027 schedule goes here as soon as the club sets it.</p></div><a class="more" href="schedule.html?t=' + t.id + '">Club schedule</a></div>' +
      '<div class="tblw" style="color:var(--ink)"><table><thead><tr><th>Date</th><th>Tournament</th><th>Location</th></tr></thead><tbody>' + t.sched.map(function (e) { return '<tr><td class="d">' + esc(e.date) + '</td><td><b>' + esc(e.name) + '</b>' + (e.eval ? ' <span class="tag">Evaluation period</span>' : '') + '</td><td>' + esc(e.place) + '</td></tr>'; }).join('') + '</tbody></table></div></div></section>';
  };

  P.players = function () {
    var n = allPlayers().filter(function (x) { return isHS(x.t); }).length;
    return ph('For college coaches', 'Players board', n + ' high school players, classes of 2027 to 2030, straight from the club\'s rosters. Filter, star the ones you like, and call their coach.') +
      '<section class="sec"><div class="wrap"><div class="finder"><div class="seg" role="group" aria-label="Division" id="bseg">' + [['all', 'All'], ['boys', 'Boys'], ['girls', 'Girls']].map(function (s) { return '<button type="button" data-g="' + s[0] + '" aria-pressed="' + (s[0] === 'all') + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chips" id="bchips" role="group" aria-label="Class"><button type="button" class="chip" data-c="all" aria-pressed="true">All classes</button>' + [2027, 2028, 2029, 2030].map(function (y) { return '<button type="button" class="chip" data-c="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '<button type="button" class="chip" data-c="offers" aria-pressed="false">Offers and commits</button><button type="button" class="chip" data-c="list" aria-pressed="false">My list</button></div></div>' +
      '<div class="fld" style="max-width:420px;margin-bottom:16px"><label for="bq">Search name, school or position</label><input id="bq" type="search" autocomplete="off"></div><p class="note" id="bcount" aria-live="polite"></p><div class="ros" id="board"></div>' +
      '<p class="note" style="margin-top:16px">Height and position show where the club has posted them. <a href="player.html?id=sample">See a filled in sample player page</a> with season averages and film.</p></div></section>';
  };

  P.player = function () {
    var id = q.get('id'), sm = id === 'sample', x = sm ? { p: D.samplePlayer, t: team('b-2028-weir') } : (findPlayer(id) || findPlayer('b-2027-trout-frankie-annarino'));
    var p = x.p, t = x.t, r = D.recruiting[p.id] || {}, on = shortlist().indexOf(p.id) > -1;
    var stats = sm ? '<div class="statrow">' + p.stats.map(function (s) { return '<div><b>' + s[1] + '</b><span>' + s[0] + '</span></div>'; }).join('') + '</div><div class="tblw" style="margin-top:12px"><table><thead><tr><th>Event</th><th>GP</th><th>PPG</th><th>RPG</th><th>APG</th></tr></thead><tbody>' + p.log.map(function (l) { return '<tr><td><b>' + l[0] + '</b></td><td>' + l[1] + '</td><td>' + l[2] + '</td><td>' + l[3] + '</td><td>' + l[4] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="note" style="margin-top:8px">' + sample('Sample') + ' Every number on this page is made up to show the layout.</p>'
      : '<p class="note" style="margin:0">Season averages and a game log go here once the club keeps stats on the site. <a href="player.html?id=sample">See the sample player page</a> for how it looks filled in.</p>';
    var rec = (r.commit ? '<p style="font-size:18px;font-weight:700;margin-bottom:8px"><span class="badge" style="margin-left:0">Committed</span> ' + esc(r.commit) + (r.date ? ' <span class="note">(' + r.date + ')</span>' : '') + '</p>' : '') + (r.offers ? '<p style="margin-bottom:8px"><b>Offers:</b> ' + r.offers.map(function (o) { return '<span class="tag">' + esc(o) + '</span>'; }).join('') + '</p>' : '') + (r.note ? '<p>' + esc(r.note) + '</p>' : '') +
      (r.img ? '<p style="margin:10px 0 0"><button type="button" class="btn sm ghost" data-lb="' + r.img + '" data-cap="' + esc(p.name + '. Graphic posted by the club.') + '">See the club\'s graphic</button></p>' : '') +
      (!r.commit && !r.offers && !r.note ? '<p class="note" style="margin:0">' + (sm ? sample('Sample') + ' Offers, visits and commitment show here.' : 'Nothing announced yet. Offers and commitments show here when the club posts them.') + '</p>' : '') + (r.offers || r.commit ? '<p class="note" style="margin:10px 0 0">As announced on the club\'s social accounts, fall 2026.</p>' : '');
    return ph(sm ? 'Players board · Sample' : esc(t.name), esc(p.name) + (sm ? '' : ''), [p.pos, p.ht, 'Class of ' + (p.grad || t.year), p.school].filter(Boolean).map(esc).join(' · '), sm ? 'players.html' : 'team.html?id=' + t.id) +
      '<section class="sec"><div class="wrap pp"><div><div class="jersey"><div class="num">' + esc(p.num || initials(p.name)) + '</div><div class="ini">' + (sm ? 'Sample Player' : 'Ohio Future') + '</div><img src="img/logo.png" alt="" width="545" height="560"></div>' +
      (sm ? '<p class="note" style="margin-top:10px">' + sample('Sample') + ' A made up player, shown so you can see a full page. A real page gets the player\'s own photo.</p>' : '') +
      '<div class="btns" style="margin-top:12px">' + (sm ? '' : '<button type="button" class="btn ghost sm" data-star="' + p.id + '" aria-pressed="' + on + '" id="ppStar">' + (on ? 'On my list' : 'Add to my list') + '</button>') + (p.hl ? '<a class="btn sm" href="' + esc(p.hl) + '" target="_blank" rel="noopener">Watch highlights</a>' : sm ? '<span class="btn sm" style="opacity:.6;cursor:default" aria-disabled="true">Highlight film link</span>' : '') + '</div></div>' +
      '<div style="display:grid;gap:14px"><div class="card"><div class="kick">Profile</div><dl class="kv"><dt>Team</dt><dd>' + (sm ? 'Ohio Future ' + p.grad + ' ' + sample() : '<a href="team.html?id=' + t.id + '">Ohio Future ' + esc(t.name) + '</a>') + '</dd><dt>Class</dt><dd>' + (p.grad || t.year) + '</dd>' + (p.ht ? '<dt>Height</dt><dd>' + esc(p.ht) + '</dd>' : '') + (p.pos ? '<dt>Position</dt><dd>' + esc(p.pos) + '</dd>' : '') + (p.school ? '<dt>School</dt><dd>' + esc(p.school) + '</dd>' : '') + (p.num ? '<dt>Number</dt><dd>' + esc(p.num) + '</dd>' : '') + (sm ? '<dt>GPA</dt><dd>' + p.gpa + ' ' + sample() + '</dd>' : '') + '</dl>' + (sm ? '<p style="margin-top:12px">' + esc(p.notes) + '</p>' : '') + '</div>' +
      '<div class="card"><div class="kick">Recruiting</div>' + rec + '</div>' +
      '<div class="card"><div class="kick">Season averages</div>' + stats + '</div>' +
      '<div class="card"><div class="kick">Contact the coach</div>' + (sm ? '<p class="note" style="margin:0">' + sample('Sample') + ' The team coach\'s name, phone and email show here, never the player\'s.</p>' : (t.coaches.length ? t.coaches.map(function (c) { return '<p style="margin-bottom:8px"><b>' + esc(c.name) + '</b>' + (c.phone ? ' · <a href="' + tel(c.phone) + '">' + esc(c.phone) + '</a>' : '') + (c.email ? ' · <a href="mailto:' + esc(c.email) + '" style="word-break:break-all">' + esc(c.email) + '</a>' : '') + '</p>'; }).join('') : '') + '<p class="note" style="margin:0">College coaches: all contact goes through the team coach or a director. <a href="contact.html">Directors</a></p>') + '</div></div></div></section>';
  };

  P.alumni = function () {
    var commits = Object.keys(D.recruiting).filter(function (k) { return D.recruiting[k].commit; }), offered = Object.keys(D.recruiting).filter(function (k) { return D.recruiting[k].offers && !D.recruiting[k].commit; });
    var classes = []; AL.forEach(function (a) { if (classes.indexOf(a.cls) < 0) classes.push(a.cls); });
    return ph('Next level', 'Commits and alumni', AL.length + ' Ohio Future players on the club\'s alumni list have gone on to play in college since 2017. The class of 2027 is next.') +
      '<section class="sec"><div class="wrap"><div class="kick">Class of 2027</div><h2>Committed</h2><div class="cgrid" style="margin:16px 0 30px">' + commits.map(offerCard).join('') + '</div><h2>Holding offers</h2><div class="cgrid" style="margin-top:16px">' + offered.map(offerCard).join('') + '</div><p class="note" style="margin-top:12px">From the club\'s own announcements on X, Facebook and Instagram, fall 2026.</p></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="head"><div><div class="kick">Alumni</div><h2>Playing in college</h2></div><span class="note">Tap a player to see the club\'s signing graphic</span></div>' + classes.map(function (c) {
        var l = AL.filter(function (a) { return a.cls === c; });
        return '<div class="acls"><h3>Class of ' + c + '<small>' + l.length + (l.length === 1 ? ' player' : ' players') + '</small></h3><div class="agrid">' + l.map(function (a) {
          return '<button type="button" class="acard" data-lb="' + (a.graphic || a.img) + '" data-cap="' + esc(a.name + ', ' + a.college + '. From the club\'s alumni page.') + '" aria-label="' + esc(a.name + ', ' + a.college + '. Open the club\'s graphic') + '">' +
            (a.face ? '<span class="pic" style="aspect-ratio:4/5"><img src="' + a.face + '" alt="' + esc(a.name) + '" loading="lazy" width="400" height="500"></span>' : '<span class="pic aini" style="aspect-ratio:4/5"><span>' + initials(a.name) + '</span></span>') +
            '<span class="ab"><b>' + esc(a.name) + '</b><span class="col">' + esc(a.college) + '</span>' + (a.pro ? '<span class="tag c">Pro: ' + esc(a.pro) + '</span>' : '') + '<span class="hs">' + esc(a.hs) + ' &middot; ' + a.cls + '</span></span></button>';
        }).join('') + '</div></div>';
      }).join('') + '<p class="note" style="margin-top:6px">Photos are cropped from the signing graphics on the club\'s alumni page, or are the player\'s official college roster headshot.</p></div></section>';
  };

  P.schedule = function () {
    return ph('Tournaments', 'Schedule', 'Every tournament the club posted for its 30 teams in 2026, in one place. Pick a team to see only its events.') +
      '<section class="sec"><div class="wrap"><div class="card" style="border-left:5px solid var(--red);margin-bottom:18px"><p style="margin:0"><b>2027 schedule: not posted yet.</b> Below is the 2026 season as the club posted it team by team (' + EV.length + ' events). New dates drop in here and on each team page the day they are set.</p></div>' +
      '<div class="frow" style="max-width:640px;margin-bottom:8px">' + select('sd', 'Division', [['all', 'Boys and girls'], ['boys', 'Boys'], ['girls', 'Girls']]) + select('st', 'Team', T.map(function (t) { return [t.id, divLabel(t) + ' ' + t.name]; })) + '</div><p class="note" id="scount" aria-live="polite"></p><div id="evs"></div></div></section>';
  };

  function playerFields(pre) {
    return '<div class="frow">' + field(pre + 'first', 'Player first name', 'text', true, ' autocomplete="off"') + field(pre + 'last', 'Player last name', 'text', true, ' autocomplete="off"') + '</div>' +
      '<div class="frow three">' + select(pre + 'gender', 'Division', ['Girl', 'Boy'], true) + select(pre + 'grad', 'Graduation year', [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036], true) + field(pre + 'school', 'Current school', 'text', true) + '</div>';
  }
  function parentFields(pre) {
    return '<div class="frow">' + field(pre + 'pname', 'Parent or guardian name', 'text', true) + field(pre + 'pphone', 'Parent phone', 'tel', true) + '</div>' + field(pre + 'pemail', 'Parent email', 'email', true);
  }

  P.tryouts = function () {
    var Y = D.tryouts;
    return ph('Join the club', 'Tryouts', 'Boys and girls, grades 3 through 11. Sign up below and a director will reach out with the next date for your grade.') +
      '<section class="sec"><div class="wrap split"><div><div class="kick">How it works</div><h2>What to expect</h2><ul class="list" style="margin:14px 0 18px">' + Y.expect.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>' +
      '<div class="card" style="border-left:5px solid var(--red)"><h3>Spring 2027 dates</h3><p>Not posted yet. ' + esc(Y.status) + '</p><p class="note" style="margin:0">On this site the next dates would sit right here, with a sign up for each grade group.</p></div></div>' +
      '<div><div class="kick">Last fall</div><h2>How the club ran it</h2><div style="display:grid;gap:12px;margin-top:14px">' + Y.past.map(function (t) { return '<div class="card"><h3>' + t.name + '</h3><dl class="kv" style="margin-bottom:12px"><dt>Date</dt><dd>' + t.date + '</dd><dt>Gym</dt><dd>' + t.place + '</dd><dt>Times</dt><dd>' + t.slots.join('<br>') + '</dd><dt>Cost</dt><dd>' + t.fee + ' (' + Y.pay + ')</dd></dl><button type="button" class="flyer" data-lb="' + t.flyer + '" data-cap="' + esc(t.name + ' flyer posted by the club') + '">' + pic(t.flyer, '4/5', '50% 0', '') + '<span><b>The club\'s flyer</b><span>Tap to open</span></span></button></div>'; }).join('') + '</div></div></div></section>' +
      '<section class="sec court" id="signup"><div class="wrap" style="max-width:820px"><div class="kick">Sign up</div><h2>Tryout interest form</h2><p class="lede" style="margin:10px 0 22px">The same questions as the club\'s Player Interest Form, on one clean page.</p>' +
      '<form class="form" data-sample="tryout" novalidate><fieldset class="fs"><legend><i>1</i>Player</legend><div class="form">' + playerFields('t') + '<div class="frow three">' + field('tdob', 'Date of birth', 'date', true) + field('tht', 'Height', 'text', false, ' placeholder="5\'8&quot;"') + field('tpos', 'Position', 'text', false) + '</div>' + select('tlevel', 'If in high school, level played', ['N/A', 'Freshman', 'JV', 'Varsity', 'JV/Varsity', 'Freshman/JV']) + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>2</i>Parent or guardian</legend><div class="form">' + parentFields('t') + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>3</i>School coach</legend><div class="form"><div class="frow">' + field('tcoach', 'School team coach', 'text', false) + field('tcphone', 'Coach phone or email', 'text', false) + '</div><div class="fld"><label for="tnote">Anything else <small>optional</small></label><textarea id="tnote" name="tnote"></textarea></div></div></fieldset>' +
      '<div><button class="btn" type="submit">Send tryout sign up</button></div></form></div></section>';
  };

  P.training = function () {
    var R = D.training;
    return ph('Skills', 'Fall Workout Series', 'Led by Coach ' + R.lead + ', who played at Kent State and IUPUI and three pro seasons in Germany. ' + R.grades + '.') +
      '<section class="sec"><div class="wrap split r"><div>' + zoom('img/staff/thomas.webp', '1/1', '50% 20%', 'Coach Kellon Thomas at Kent State') + '<p class="cap">Coach Kellon Thomas at Kent State.</p></div>' +
      '<div><div class="kick">The series</div><h2>Eight Sundays at Newark High</h2><dl class="kv" style="margin:16px 0"><dt>Who</dt><dd>' + R.grades + '</dd><dt>Where</dt><dd>' + R.place + ', 314 Granville St., Newark</dd><dt>Sessions</dt><dd>' + R.slots.map(function (s) { return s.label + ': ' + s.time; }).join('<br>') + '</dd><dt>Cost</dt><dd>$' + R.price + ' each session</dd><dt>Pay</dt><dd>' + R.pay + '</dd></dl>' +
      '<ul class="list" style="margin-bottom:16px">' + R.expect.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>' +
      '<button type="button" class="flyer" data-lb="' + R.flyer + '" data-cap="Fall Workout Series flyer posted by the club">' + pic(R.flyer, '4/5', '50% 0', '') + '<span><b>The club\'s flyer</b><span>Dates, times and price above come from it. Tap to open.</span></span></button></div></div></section>' +
      '<section class="sec court" id="signup"><div class="wrap" style="max-width:820px"><div class="kick">Sign up</div><h2>Pick your sessions</h2><p class="lede" style="margin:10px 0 6px">Choose the grade, tap every session you want, and the total adds up as you go.</p><p class="note" style="margin-bottom:20px">These are the fall 2026 dates from the club\'s flyer, shown so you can try the sign up. The next series loads here when the club posts it.</p>' +
      '<form class="form" data-sample="training" id="trForm" novalidate><fieldset class="fs"><legend><i>1</i>Grade</legend><div class="chips" id="trGrade" role="group" aria-label="Grade">' + [3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (g) { return '<button type="button" class="chip" data-grade="' + g + '" aria-pressed="false">' + ord(g) + '</button>'; }).join('') + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>2</i>Sessions</legend><div class="sess">' + R.dates.map(function (d) { var x = dt(d); return '<div class="srow"><b>' + MONL[x.getMonth()] + ' ' + x.getDate() + '<small>' + DAYL[x.getDay()] + '</small></b>' + R.slots.map(function (s) { return '<button type="button" class="tap" data-sess="' + d + '_' + s.id + '" aria-pressed="false">' + s.time.split(' to ')[0] + ' AM' + '<br>$' + R.price + '</button>'; }).join('') + '</div>'; }).join('') + '</div></fieldset>' +
      '<div class="total"><div><span id="trCount">No sessions picked</span><span id="trGradeOut">Pick a grade</span></div><b id="trTotal">$0</b></div>' +
      '<fieldset class="fs"><legend><i>3</i>Player and parent</legend><div class="form"><div class="frow">' + field('rfirst', 'Player first name', 'text', true) + field('rlast', 'Player last name', 'text', true) + '</div><div class="frow">' + select('rgender', 'Boy or girl', ['Girl', 'Boy'], true) + field('rschool', 'School', 'text', false) + '</div>' + parentFields('r') + select('rpay', 'How will you pay at the door', ['Cash', 'Zelle', 'Venmo'], true) + '</div></fieldset>' +
      '<div><button class="btn" type="submit">Reserve sessions</button><p class="note" style="margin-top:10px">No card needed. Pay at the door: ' + R.pay + '.</p></div></form></div></section>';
  };

  P.register = function () {
    var G = D.register;
    return ph('Season sign up', 'Register', 'Made the team? Lock in your spot, pick uniform sizes and sign the waiver in one pass. ' + sample('Sample form')) +
      '<section class="sec court"><div class="wrap" style="max-width:820px"><form class="form" data-sample="register" novalidate>' +
      '<fieldset class="fs"><legend><i>1</i>Player</legend><div class="form">' + playerFields('g') + field('gdob', 'Date of birth', 'date', true) + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>2</i>Team</legend><div class="form">' + select('gteam', 'Team offered', T.filter(function (t) { return t.year > 2026; }).map(function (t) { return [t.id, divLabel(t) + ' ' + t.name + ' (' + gshort(t.year) + ' grade)']; }), true) + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>3</i>Uniform</legend><div class="form"><div class="frow three">' + select('gjersey', 'Jersey size', G.sizes, true) + select('gshorts', 'Shorts size', G.sizes, true) + field('gnum', 'Number wanted', 'text', false, ' inputmode="numeric" maxlength="2"') + '</div><p class="note" style="margin:0">Team gear is ordered through the club\'s <a href="' + C.store + '" target="_blank" rel="noopener">BSN Sports team store</a>.</p></div></fieldset>' +
      '<fieldset class="fs"><legend><i>4</i>Parent or guardian</legend><div class="form">' + parentFields('g') + '</div></fieldset>' +
      '<fieldset class="fs"><legend><i>5</i>Fees and waiver</legend><div class="form"><div class="card"><dl class="kv"><dt>Season fee</dt><dd>$' + G.fee + ' ' + sample() + '</dd><dt>Deposit to hold the spot</dt><dd>$' + G.deposit + ' ' + sample() + '</dd><dt>How to pay</dt><dd>Cash, Venmo or Zelle to your coach</dd></dl><p class="note" style="margin-top:10px">The club does not post its fees, so these amounts are made up. There are no card fields in this sample.</p></div>' +
      '<label class="chk"><input type="checkbox" name="gwaive" required><span>I have read the club waiver and agree to it for this player.</span></label><label class="chk"><input type="checkbox" name="gphoto"><span>The club may post team photos that include my player. <small>optional</small></span></label></div></fieldset>' +
      '<div><button class="btn" type="submit">Submit registration</button></div></form></div></section>';
  };

  P.coaches = function () {
    var staff = {}; T.forEach(function (t) { t.coaches.forEach(function (c) { (staff[c.name] = staff[c.name] || []).push(t); }); });
    var names = Object.keys(staff).sort(function (a, b) { return a.split(' ').pop() < b.split(' ').pop() ? -1 : 1; });
    function teamsOf(n) { return (staff[n] || []).map(function (t) { return '<a href="team.html?id=' + t.id + '">' + divLabel(t) + ' ' + esc(t.name) + '</a>'; }).join(''); }
    return ph('About', 'Coaches and club', C.line + ' Based in Newark, Ohio, with boys teams from 3rd to 12th grade and girls teams from 5th to 12th.') +
      '<section class="sec"><div class="wrap"><div class="grid3" style="margin-bottom:34px"><div class="card"><div class="kick">Girls</div><h3>Elite 40 and NE2K</h3><p>The girls program plays the Elite 40 circuit (E40) and NE2K, with stops at The Clash in Cincinnati, The Classic and Run 4 Roses in Louisville. Co-owner Chad Miller and Kellon Thomas direct it.</p></div><div class="card"><div class="kick">Boys</div><h3>Grades 3 to 12</h3><p>A full boys program, 3rd grade through seniors, directed by co-owners Jason Trout and Andy Crabtree. The 2029 boys won their E40 Championship in fall 2026.</p></div><div class="card"><div class="kick">Home event</div><h3>Ohio Future Classic</h3><p>The club\'s own tournament in Columbus. ' + EV.filter(function (e) { return e.name === 'Ohio Future Classic'; }).reduce(function (n, e) { return n + e.teams.length; }, 0) + ' Ohio Future teams had it on their 2026 schedule, the first weekend of May.</p></div></div>' +
      '<div class="kick">Staff</div><h2 style="margin-bottom:18px">Coach bios</h2>' + D.coaches.map(function (c) {
        return '<article class="coach" id="' + c.id + '">' + zoom(c.photo, '4/5', c.pos, c.name, c.wide ? 'w' : '') + '<div><h3>' + esc(c.name) + '</h3><div class="role">' + esc(c.role) + '</div>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<div class="teams">' + teamsOf(c.name) + '</div></div></article>';
      }).join('') +
      '<div class="kick" style="margin-top:34px">Every team</div><h2 style="margin-bottom:16px">Head coaches</h2><div class="tblw"><table><thead><tr><th>Coach</th><th>Teams</th><th>Phone</th></tr></thead><tbody>' + names.map(function (n) { var c = staff[n][0].coaches.filter(function (x) { return x.name === n; })[0]; return '<tr><td class="d">' + esc(n) + '</td><td class="teamlinks">' + staff[n].map(function (t) { return '<a href="team.html?id=' + t.id + '" style="white-space:nowrap;margin-right:10px">' + divLabel(t) + ' ' + esc(t.name) + '</a>'; }).join(' ') + '</td><td style="white-space:nowrap">' + (c.phone ? '<a href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="kick" style="margin-top:34px">Gyms</div><h2 style="margin-bottom:16px">Where we practice</h2><div class="grid3">' + D.gyms.map(function (g) { return '<div class="card"><h3>' + g.name + '</h3><p>' + g.addr + '</p><p class="note">' + g.note + '</p><a class="more" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.name + ' ' + g.addr) + '" target="_blank" rel="noopener">Map</a></div>'; }).join('') + '</div></div></section>';
  };

  P.photos = function () {
    return ph('Gallery', 'Photos', 'Real Ohio Future photos from the club\'s Facebook page and coach bios. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="pgrid">' + D.photos.map(function (p, i) { return '<figure' + (i === 0 ? ' class="big"' : '') + '>' + zoom(p.src, i === 0 ? '2/1.2' : '1/1', p.pos, p.cap, '', i < 3) + '<figcaption>' + esc(p.cap) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="card" style="margin-top:22px"><h3>More photos go here</h3><p style="margin:0">Coaches and parents can drop tournament photos in from a phone and they land in this gallery and on the team page, sorted by team and event.</p></div></div></section>';
  };

  P.news = function () {
    return ph('From the club', 'News', 'Commitments, offers, titles and big nights, pulled from the club\'s own posts this fall. Each one links back to the original.') +
      '<section class="sec"><div class="wrap"><div class="grid3">' + D.news.map(newsCard).join('') + '</div></div></section>';
  };

  P.contact = function () {
    function person(p, lab) { return '<div class="card"><div class="kick">' + esc(lab) + '</div><h3>' + esc(p.name) + '</h3><dl class="kv" style="margin-top:8px">' + (p.phone ? '<dt>Phone</dt><dd><a href="' + tel(p.phone) + '">' + p.phone + '</a></dd>' : '') + (p.text ? '<dt>Text</dt><dd><a href="sms:' + p.text.replace(/[^0-9]/g, '') + '">' + p.text + '</a></dd>' : '') + '<dt>Email</dt><dd style="word-break:break-all"><a href="mailto:' + p.email + '">' + p.email + '</a></dd></dl>' + (p.bio ? '<p style="margin-top:10px"><a class="more" href="coaches.html#' + p.bio + '">Bio</a></p>' : '') + '</div>'; }
    return ph('Get in touch', 'Contact', 'Call or email a director, or send a note below.') +
      '<section class="sec"><div class="wrap"><div class="kick">Directors</div><h2 style="margin-bottom:16px">Boys division</h2><div class="grid2">' + D.directors.filter(function (d) { return d.div === 'Boys Division'; }).map(function (d) { return person(d, d.role); }).join('') + '</div>' +
      '<h2 style="margin:30px 0 16px">Girls division</h2><div class="grid2">' + D.directors.filter(function (d) { return d.div === 'Girls Division'; }).map(function (d) { return person(d, d.role === 'Co-Owner' ? 'Co-Owner' : 'Director'); }).join('') + '</div>' +
      '<h2 style="margin:30px 0 16px">Administrators</h2><div class="grid3">' + D.admins.map(function (d) { return person(d, 'Administrator'); }).join('') + '</div>' +
      '<h2 style="margin:30px 0 16px">Follow and shop</h2><div class="btns">' + C.social.map(function (s) { return '<a class="btn ghost sm" href="' + s.url + '" target="_blank" rel="noopener">' + s.k + ': ' + s.label + '</a>'; }).join('') + '<a class="btn sm" href="' + C.store + '" target="_blank" rel="noopener">Team store</a></div></div></section>' +
      '<section class="sec court"><div class="wrap" style="max-width:820px"><div class="kick">Message</div><h2 style="margin-bottom:18px">Send a note</h2><form class="form" data-sample="contact" novalidate><div class="frow">' + field('cname', 'Your name', 'text', true) + field('cemail', 'Email', 'email', true) + '</div>' + select('cabout', 'About', ['Tryouts', 'Boys teams', 'Girls teams', 'Workout series', 'College recruiting', 'Something else'], true) + '<div class="fld"><label for="cmsg">Message</label><textarea id="cmsg" name="cmsg" required></textarea></div><div><button class="btn" type="submit">Send message</button></div></form></div></section>';
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><img id="lbImg" alt=""><div class="bar"><span id="lbCap"></span><button type="button" id="lbClose">Close</button></div></div>';

  /* menu */
  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { menu(sheet.hidden); });

  var topEl = document.querySelector('.top'), small = false;
  window.addEventListener('scroll', function () { var s2 = window.scrollY > 60; if (s2 !== small) { small = s2; topEl.classList.toggle('sm', small); } }, { passive: true });

  /* team finder (home and teams) */
  var fEl = document.getElementById('finder');
  if (fEl) {
    var fg = q.get('g') || 'all', fgr = q.get('gr') || 'all', lim = page === 'home' ? 6 : 0;
    if (['all', 'boys', 'girls'].indexOf(fg) < 0) fg = 'all';
    var fdraw = function () { fEl.innerHTML = finderHTML(fg, fgr); document.getElementById('flist').innerHTML = finderList(fg, fgr, lim); };
    fdraw();
    fEl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-g')) { fg = b.getAttribute('data-g'); if (fgr !== 'all' && !T.some(function (t) { return (fg === 'all' || t.g === fg) && String(t.year) === String(fgr); })) fgr = 'all'; }
      if (b.hasAttribute('data-gr')) fgr = b.getAttribute('data-gr');
      fdraw();
      if (page === 'teams' && history.replaceState) history.replaceState(null, '', 'teams.html?g=' + fg + '&gr=' + fgr);
    });
  }

  /* players board */
  var board = document.getElementById('board');
  if (board) {
    var bg = 'all', bc = 'all', bq = document.getElementById('bq');
    var bdraw = function () {
      var s = bq.value.trim().toLowerCase(), list = shortlist();
      var l = allPlayers().filter(function (x) {
        if (!isHS(x.t)) return false; if (bg !== 'all' && x.t.g !== bg) return false;
        if (bc === 'list') { if (list.indexOf(x.p.id) < 0) return false; } else if (bc === 'offers') { var r = D.recruiting[x.p.id]; if (!r || !(r.offers || r.commit)) return false; } else if (bc !== 'all' && String(x.t.year) !== bc) return false;
        return !s || (x.p.name + ' ' + (x.p.school || '') + ' ' + (x.p.pos || '') + ' ' + x.t.name).toLowerCase().indexOf(s) > -1;
      });
      l.sort(function (a, b) { return a.t.year - b.t.year || (a.p.name.split(' ').pop() < b.p.name.split(' ').pop() ? -1 : 1); });
      document.getElementById('bcount').textContent = l.length + (l.length === 1 ? ' player' : ' players');
      board.innerHTML = l.length ? l.map(function (x) { return rosterTile(x.p, x.t, { star: true, team: true }); }).join('') : '<p class="empty" style="grid-column:1/-1">' + (bc === 'list' ? 'Your list is empty. Tap the star next to a player to save them here.' : 'No players match. Clear the search or pick another class.') + '</p>';
    };
    document.getElementById('bseg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; bg = b.getAttribute('data-g'); [].forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b); }); bdraw(); });
    document.getElementById('bchips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; bc = b.getAttribute('data-c'); [].forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b); }); bdraw(); });
    bq.addEventListener('input', bdraw); bdraw();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault();
    var id = b.getAttribute('data-star'), l = shortlist(), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); sset('ohfut_list', l);
    var on = i < 0; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on);
    if (b.id === 'ppStar') b.textContent = on ? 'On my list' : 'Add to my list';
  });

  /* schedule */
  var evs = document.getElementById('evs');
  if (evs) {
    var sd = document.getElementById('sd'), st = document.getElementById('st'), MN = { 3: 'March', 4: 'April', 5: 'May', 6: 'June', 7: 'July' };
    sd.value = 'all'; if (q.get('t') && team(q.get('t'))) st.value = q.get('t');
    var sdraw = function () {
      var tid = st.value, g = sd.value, last = 0, n = 0;
      evs.innerHTML = EV.map(function (e) {
        var ts = e.teams.map(team).filter(function (t) { return (g === 'all' || t.g === g) && (!tid || t.id === tid); }); if (!ts.length) return '';
        var m = Math.floor(e.sort / 100), d = e.sort % 100, head = m !== last ? '<div class="mon">' + MN[m] + ' 2026</div>' : ''; last = m; n++;
        return head + '<div class="ev"><span class="dt"><small>' + MN[m].slice(0, 3) + '</small>' + d + '</span><div><b>' + esc(e.name) + '</b>' + (e.eval ? ' <span class="tag">College evaluation period</span>' : '') + '<div class="pl2">' + esc(e.date) + ' · ' + esc(e.place) + '</div>' +
          (tid ? '' : '<details><summary>' + ts.length + (ts.length === 1 ? ' Ohio Future team' : ' Ohio Future teams') + '</summary><div class="tl">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + divLabel(t) + ' ' + esc(t.name) + '</a>'; }).join('') + '</div></details>') + '</div></div>';
      }).join('') || '<p class="empty">No events posted for that pick.</p>';
      document.getElementById('scount').textContent = n + ' events' + (tid ? ' for ' + divLabel(team(tid)) + ' ' + team(tid).name : '');
    };
    sd.addEventListener('change', function () { if (st.value && sd.value !== 'all' && team(st.value).g !== sd.value) st.value = ''; sdraw(); }); st.addEventListener('change', sdraw); sdraw();
  }

  /* training sign up: grade, sessions, running total */
  var trForm = document.getElementById('trForm');
  if (trForm) {
    var trG = null, trS = [], price = D.training.price;
    var trOut = function () { document.getElementById('trCount').textContent = trS.length ? trS.length + (trS.length === 1 ? ' session' : ' sessions') + ' at $' + price : 'No sessions picked'; document.getElementById('trGradeOut').textContent = trG ? ord(+trG) + ' grade' : 'Pick a grade'; document.getElementById('trTotal').textContent = '$' + trS.length * price; };
    trForm.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-grade')) { trG = b.getAttribute('data-grade'); [].forEach.call(b.parentNode.children, function (c) { c.setAttribute('aria-pressed', c === b); }); }
      if (b.hasAttribute('data-sess')) { var k = b.getAttribute('data-sess'), day = k.split('_')[0], i = trS.indexOf(k);
        if (i > -1) trS.splice(i, 1); else { trS = trS.filter(function (x) { return x.split('_')[0] !== day; }); trS.push(k); }
        [].forEach.call(trForm.querySelectorAll('[data-sess]'), function (c) { c.setAttribute('aria-pressed', trS.indexOf(c.getAttribute('data-sess')) > -1); }); }
      trOut();
    });
    trForm.__check = function () { if (!trG) return 'Pick a grade first.'; if (!trS.length) return 'Tap at least one session.'; return ''; };
    trForm.__sum = function () { return trS.length + (trS.length === 1 ? ' session' : ' sessions') + ' for a ' + ord(+trG) + ' grader, $' + trS.length * price + ' due at the door.'; };
  }

  /* every form is a sample */
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-sample]'); if (!f) return; e.preventDefault();
    var old = f.querySelector('.ferr'); if (old) old.remove();
    var msg = f.__check ? f.__check() : '';
    if (!msg && !f.checkValidity()) { var bad = f.querySelector('input:invalid,select:invalid,textarea:invalid'); msg = 'Please fill in: ' + ((bad.labels && bad.labels[0] ? bad.labels[0].textContent : bad.name).replace(/optional/, '').trim()) + '.'; if (bad.focus) bad.focus(); }
    if (msg) { var p = document.createElement('p'); p.className = 'ferr'; p.setAttribute('role', 'alert'); p.style.cssText = 'color:#ff8a80;font-weight:700;margin:0'; p.textContent = msg; f.appendChild(p); return; }
    var kind = f.getAttribute('data-sample'), fd = new FormData(f), first = fd.get('tfirst') || fd.get('rfirst') || fd.get('gfirst') || fd.get('cname') || '';
    var titles = { tryout: 'You are on the tryout list', training: 'Sessions reserved', register: 'Registration received', contact: 'Message ready' };
    var texts = { tryout: 'Thanks. On the live site ' + esc(first) + '\'s sign up would go straight to the boys or girls director, with a confirmation text to the parent.', training: (f.__sum ? esc(f.__sum()) : '') + ' On the live site the parent gets a confirmation and Coach Thomas gets the list for each session.', register: 'On the live site ' + esc(first) + ' would be added to the team roster and the parent would get a receipt and the waiver copy.', contact: 'Thanks, ' + esc(first) + '. On the live site this would go to the right director.' };
    var box = document.createElement('div'); box.innerHTML = sampleDone(titles[kind], texts[kind]); f.parentNode.replaceChild(box.firstChild, f);
    var done = document.querySelector('.done'); if (done && done.scrollIntoView) done.scrollIntoView({ block: 'center' });
  });

  /* lightbox */
  var lb = document.getElementById('lb');
  function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    document.getElementById('lbImg').src = b.getAttribute('data-lb'); document.getElementById('lbImg').alt = b.getAttribute('data-cap') || ''; document.getElementById('lbCap').textContent = b.getAttribute('data-cap') || '';
    lb.hidden = false; document.documentElement.style.overflow = 'hidden'; document.getElementById('lbClose').focus();
  });
  document.getElementById('lbClose').addEventListener('click', lbClose);
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) lbClose(); else if (!sheet.hidden) menu(false); } });
})();
