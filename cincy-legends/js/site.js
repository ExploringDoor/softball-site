/* Cincy Legends Baseball sample: draws every page from js/data.js. No build step, no libraries. */
(function () {
  var D = window.LEGENDS, C = D.club;
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:' + String(p).replace(/[^0-9]/g, ''); }

  /* ---------- data helpers ---------- */
  var PLAYERS = D.players.map(function (r) {
    var id = slug(r[2]);
    return { id: id, team: r[0], num: r[1], name: r[2], pos: r[3], grad: r[4], photo: r[5] ? 'img/players/' + id + '.jpg' : '' };
  });
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function roster(id) { return PLAYERS.filter(function (p) { return p.team === id; }); }
  function player(id) { return PLAYERS.filter(function (p) { return p.id === id; })[0]; }
  function eventsFor(id) { return D.events.filter(function (e) { return e.teams.indexOf(id) > -1; }); }
  function headCoach(t) { return t.staff.map(function (s) { return s.name; }).join(', '); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function span(e) {
    var a = dt(e.start), b = dt(e.end);
    return MONTH[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTH[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear();
  }
  function posGroups(p) {
    var g = [], s = '/' + p.pos.toUpperCase() + '/';
    if (/\/(P|RHP|LHP)\//.test(s)) g.push('Pitcher');
    if (/\/C\//.test(s)) g.push('Catcher');
    if (/\/(1B|2B|3B|SS|INF|IF)\//.test(s)) g.push('Infield');
    if (/\/(OF|LF|CF|RF)\//.test(s)) g.push('Outfield');
    return g;
  }
  function rosterCount(t) { var n = roster(t.id).length; return n ? (t.partial ? n + ' listed so far' : n + ' players') : 'Roster posts here'; }

  /* ---------- saved list (stays in this browser only) ---------- */
  var mem = [];
  function saved() { try { var v = localStorage.getItem('legends_list'); return v ? JSON.parse(v) : mem; } catch (e) { return mem; } }
  function setSaved(v) { mem = v; try { localStorage.setItem('legends_list', JSON.stringify(v)); } catch (e) { } }

  /* ---------- shared pieces ---------- */
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['tryouts.html', 'Tryouts'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About'], ['showcases.html', 'Showcases'], ['camp.html', 'Camp'], ['photos.html', 'Photos'], ['contact.html', 'Contact']];

  function header(page) {
    function link(n) { return '<a href="' + n[0] + '"' + (n[0] === page + '.html' ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="mast"><div class="wrap mast-in">' +
      '<a class="brand" href="index.html" aria-label="Cincy Legends Baseball, home"><img src="img/logo-white.png" width="500" height="200" alt="Legends Baseball"></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(link).join('') + MORE.slice(0, 1).map(link).join('') + '<a class="btn btn-paper" href="register.html">Tryout form</a></nav>' +
      '<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button>' +
      '</div>' +
      '<div class="sheet" id="sheet" hidden><div class="wrap">' + NAV.concat(MORE).map(link).join('') + '<a class="btn btn-paper" href="register.html">Tryout form</a></div></div>' +
      '</header>';
  }

  function footer() {
    function col(title, list) { return '<div><h3>' + title + '</h3>' + list.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>'; }
    return '<footer class="foot"><div class="wrap foot-in">' +
      '<div class="foot-brand"><img src="img/logo-white.png" width="500" height="200" alt="Legends Baseball"><p>' + esc(C.city) + '</p></div>' +
      col('Club', [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['coaches.html', 'Coaches']]) +
      col('Join', [['tryouts.html', 'Tryouts'], ['register.html', 'Tryout form'], ['camp.html', 'Camp'], ['contact.html', 'Contact']]) +
      col('More', [['about.html', 'About'], ['schedule.html', 'Schedule'], ['showcases.html', 'Showcases'], ['photos.html', 'Photos']]) +
      '</div><div class="wrap foot-note">Sample site prepared for Cincy Legends Baseball. Not the club\'s live site. Forms on this sample do not send.</div></footer>';
  }

  function pageHead(kicker, title, sub) {
    return '<section class="phead"><div class="wrap"><p class="kick">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div></section>';
  }

  function teamRow(t) {
    var n = roster(t.id).length;
    return '<a class="trow" href="team.html?id=' + t.id + '">' +
      '<span class="trow-age">' + t.age + '<small>U</small></span>' +
      '<span class="trow-main"><strong>' + esc(t.name.replace(/^\d+U /, '')) + '</strong><span>' + esc(headCoach(t)) + '</span></span>' +
      '<span class="trow-count' + (n ? '' : ' is-soon') + '">' + rosterCount(t) + '</span>' +
      '<span class="trow-go" aria-hidden="true">&rarr;</span></a>';
  }
  function teamLedger() {
    var groups = [['High school age', function (t) { return t.age >= 15; }], ['13U and 14U', function (t) { return t.age >= 13 && t.age < 15; }], ['9U to 12U', function (t) { return t.age < 13; }]];
    return groups.map(function (g) {
      var list = D.teams.filter(g[1]).sort(function (a, b) { return b.age - a.age; });
      return '<div class="ledger"><h2 class="ledger-h">' + g[0] + '</h2>' + list.map(teamRow).join('') + '</div>';
    }).join('');
  }

  function plate(p, cls) {
    return p.photo
      ? '<span class="pp ' + (cls || '') + '"><img src="' + p.photo + '" alt="' + esc(p.name) + '" loading="lazy" width="520" height="650"></span>'
      : '<span class="pp pp-num ' + (cls || '') + '" aria-hidden="true"><b>' + esc(p.num) + '</b></span>';
  }
  function playerTile(p) {
    return '<a class="ptile" href="player.html?id=' + p.id + '">' + plate(p) +
      '<span class="ptile-t"><span class="ptile-n">#' + esc(p.num) + '</span><strong>' + esc(p.name) + '</strong><span>' + esc([p.pos, p.grad ? 'Class of ' + p.grad : ''].filter(Boolean).join(', ') || 'Player page') + '</span></span></a>';
  }
  function playerRow(p, showTeam) {
    var t = team(p.team);
    return '<a class="prow" href="player.html?id=' + p.id + '">' +
      '<span class="prow-num">' + esc(p.num) + '</span>' +
      (p.photo ? '<span class="prow-pic"><img src="' + p.photo + '" alt="" loading="lazy" width="520" height="650"></span>' : '<span class="prow-pic prow-nopic" aria-hidden="true"></span>') +
      '<span class="prow-main"><strong>' + esc(p.name) + '</strong><span>' + esc([showTeam ? t.name : '', p.pos].filter(Boolean).join(', ') || 'Positions post here') + '</span></span>' +
      '<span class="prow-grad">' + (p.grad ? p.grad : '') + '</span>' +
      '<span class="trow-go" aria-hidden="true">&rarr;</span></a>';
  }

  function contactLine(c) {
    if (!c) return '';
    var bits = [];
    if (c.name || c.contact) bits.push('<strong>' + esc(c.name || c.contact) + '</strong>');
    if (c.phone) bits.push('<a href="' + tel(c.phone) + '">' + esc(c.phone) + '</a>');
    if (c.email) bits.push('<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>');
    return bits.join('<br>');
  }

  function field(id, label, type, req, extra) {
    return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '></div>';
  }
  function select(id, label, opts, req) {
    return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>';
  }
  function radios(name, label, opts) {
    return '<fieldset class="fld radios"><legend>' + label + '</legend>' + opts.map(function (o, i) { return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (i === 0 ? ' required' : '') + '> ' + esc(o) + '</label>'; }).join('') + '</fieldset>';
  }

  function joinStrip() {
    return '<section class="band band-ink"><div class="wrap split"><div><p class="kick">Tryouts</p><h2>The 2027 teams are set. Private workouts are open.</h2><p>Dates for next summer\'s tryouts post here as soon as the club sets them. Until then, fill out the tryout form once and the right coach gets it.</p></div><div class="split-act"><a class="btn btn-paper" href="register.html">Fill out the tryout form</a><a class="btn btn-line" href="tryouts.html">How tryouts work</a></div></div></section>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var feat = roster('17u-haberthier').filter(function (p) { return p.photo; }).slice(0, 8);
    var withRoster = D.teams.filter(function (t) { return roster(t.id).length; }).length;
    var colleges = [];
    D.commits.forEach(function (c) { if (colleges.indexOf(c[2]) < 0) colleges.push(c[2]); });
    return '<section class="hero"><div class="wrap hero-in">' +
      '<div class="hero-copy"><img class="hero-logo" src="img/logo-white.png" width="500" height="200" alt="Legends Baseball">' +
      '<p class="hero-place">' + esc(C.city) + '. Twelve teams, 9U to 17U.</p>' +
      '<h1>The ' + C.season + ' rosters, team by team.</h1>' +
      '<p class="hero-sub">Every Legends team has its own page. Every listed player has a profile a college coach can open on a phone.</p>' +
      '<div class="hero-act"><a class="btn btn-paper" href="teams.html">See the teams</a><a class="btn btn-line" href="tryouts.html">Tryouts</a></div></div>' +
      '<div class="hero-faces"><div class="faces">' + feat.map(function (p) { return '<a href="player.html?id=' + p.id + '" aria-label="' + esc(p.name) + ', number ' + esc(p.num) + '">' + plate(p) + '<span>#' + esc(p.num) + ' ' + esc(p.name.split(' ').slice(-1)[0]) + '</span></a>'; }).join('') + '</div>' +
      '<p class="faces-cap">17U Haberthier. Tap a player.</p></div>' +
      '</div></section>' +

      '<section class="creed"><div class="wrap"><blockquote>&ldquo;' + esc(C.motto) + '&rdquo;</blockquote><ul>' + C.values.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ul></div></section>' +

      '<section class="band"><div class="wrap"><div class="sec-h"><div><p class="kick">' + C.season + ' teams</p><h2>Twelve teams. Pick one.</h2></div><p>' + withRoster + ' rosters are posted with ' + PLAYERS.length + ' players. The rest say so plainly and fill in as coaches send them.</p></div>' + teamLedger() + '</div></section>' +

      '<section class="band band-ink"><div class="wrap split"><div><p class="kick">For college coaches</p><h2>One board. Every posted player.</h2><p>Sort by team, class or position. Each player page shows number, positions and class, with a marked place for video and measurables. Save the ones you want to see again.</p><div class="split-act"><a class="btn btn-paper" href="players.html">Open the player board</a></div></div>' +
      '<div class="mini-board">' + roster('17u-haberthier').slice(0, 4).map(function (p) { return playerRow(p, false); }).join('') + '</div></div></section>' +

      '<section class="band"><div class="wrap"><div class="sec-h"><div><p class="kick">College commitments</p><h2>' + D.commits.length + ' Legends, ' + colleges.length + ' colleges.</h2></div><p>Classes of 2026 and 2027, as the club lists them.</p></div><p class="colleges">' + colleges.map(esc).join(' <i>/</i> ') + '</p><a class="btn btn-ink" href="commits.html">See every commitment</a></div></section>' +

      joinStrip() +

      '<section class="band band-thin"><div class="wrap sponsors"><p class="kick">Sponsored by</p><p>' + D.sponsors.map(esc).join(' <i>/</i> ') + '</p></div></section>';
  };

  P.teams = function () {
    return pageHead(C.season + ' season', 'Teams', 'Twelve teams from 9U to 17U. Tap a team for its coaches, roster and schedule.') +
      '<section class="band"><div class="wrap">' + teamLedger() + '</div></section>' + joinStrip();
  };

  P.team = function (q) {
    var t = team(q.get('id')) || D.teams[D.teams.length - 1];
    var r = roster(t.id), ev = eventsFor(t.id), past = D.past[t.id];
    var photos = r.filter(function (p) { return p.photo; }).length;
    var tiles = r.length && photos >= r.length / 2;
    var idx = D.teams.indexOf(t), prev = D.teams[idx - 1], next = D.teams[idx + 1];
    var srcNote = t.src === 'Club team page' ? 'Roster as posted by the club.' : (t.src ? 'Roster from the team\'s public ' + esc(t.src) + '.' : '');
    return '<section class="thead"><div class="wrap thead-in"><div class="thead-age">' + t.age + '<small>U</small></div><div><p class="kick"><a href="teams.html">Teams</a> / ' + C.season + '</p><h1>' + esc(t.name) + '</h1>' +
      '<ul class="thead-facts">' + t.staff.map(function (s) { return '<li><span>' + esc(s.role) + '</span>' + esc(s.name) + '</li>'; }).join('') + (t.level ? '<li><span>Level</span>' + esc(t.level) + '</li>' : '') + '</ul></div></div></section>' +

      '<section class="band"><div class="wrap"><div class="sec-h"><div><p class="kick">Roster</p><h2>' + (r.length ? (t.partial ? r.length + ' listed so far' : r.length + ' players') : 'Roster posts here') + '</h2></div><p>' + (r.length ? 'Tap a player to open his page.' + (t.rosterNote ? ' ' + esc(t.rosterNote) : '') : 'The coach sends the list once and it shows on this page, with a profile for every player.') + '</p></div>' +
      (r.length ? (tiles ? '<div class="tiles">' + r.map(playerTile).join('') + '</div>' : '<div class="rows"><div class="rows-h"><span>No.</span><span></span><span>Player</span><span>Class</span><span></span></div>' + r.map(function (p) { return playerRow(p, false); }).join('') + '</div>') : '<div class="empty"><strong>' + esc(t.name) + '</strong><span>Roster posts here.</span></div>') +
      (srcNote ? '<p class="fine">' + srcNote + '</p>' : '') + '</div></section>' +

      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">Schedule</p><h2>' + (ev.length ? C.season + ' events entered so far' : C.season + ' schedule posts here') + '</h2></div>' + (ev.length ? '<p>Read from the public tournament listings. More events are added as the team enters them.</p>' : '<p>Events show on this page as soon as the team enters them.</p>') + '</div>' +
      (ev.length ? '<div class="evs">' + ev.map(evRow).join('') + '</div>' : '') +
      (past ? '<h3 class="sub-h">' + esc(past.label) + '</h3><div class="evs evs-past">' + past.list.map(function (e) { return '<div class="ev"><span class="ev-when">' + esc(e[0]) + '</span><span class="ev-main"><strong>' + esc(e[1]) + '</strong><span>' + esc(e[2]) + '</span></span></div>'; }).join('') + '</div>' : '') +
      '</div></section>' +

      '<section class="band band-ink"><div class="wrap split"><div><p class="kick">Play for this team</p><h2>Ask about ' + esc(t.name) + '.</h2>' + (t.contact ? '<p class="contact-line">' + contactLine(t.contact) + '</p>' : '<p>Send the tryout form and the club passes it to this team\'s coach.</p>') + '</div><div class="split-act"><a class="btn btn-paper" href="register.html?team=' + t.id + '">Tryout form</a><a class="btn btn-line" href="contact.html">Contact the club</a></div></div></section>' +

      '<nav class="pager wrap" aria-label="More teams">' + (prev ? '<a href="team.html?id=' + prev.id + '">&larr; ' + esc(prev.name) + '</a>' : '<span></span>') + (next ? '<a href="team.html?id=' + next.id + '">' + esc(next.name) + ' &rarr;</a>' : '<span></span>') + '</nav>';
  };

  function evRow(e) {
    return '<div class="ev"><span class="ev-when">' + span(e) + '</span><span class="ev-main"><strong>' + esc(e.name) + '</strong><span>' + esc(e.where) + (e.note ? '. ' + esc(e.note) : '') + '</span></span></div>';
  }

  P.players = function () {
    var teamsWith = D.teams.filter(function (t) { return roster(t.id).length; }).sort(function (a, b) { return b.age - a.age; });
    var grads = [];
    PLAYERS.forEach(function (p) { if (p.grad && grads.indexOf(p.grad) < 0) grads.push(p.grad); });
    grads.sort();
    return pageHead('Player board', 'Players', PLAYERS.length + ' players from ' + teamsWith.length + ' teams with posted rosters. Oldest teams first.') +
      '<section class="band"><div class="wrap">' +
      '<form class="filters" id="filters" onsubmit="return false">' +
      '<div class="fld"><label for="fq">Search by name</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All teams</option>' + teamsWith.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fg">Class</label><select id="fg"><option value="">Any class</option>' + grads.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fp">Position</label><select id="fp"><option value="">Any position</option><option>Pitcher</option><option>Catcher</option><option>Infield</option><option>Outfield</option></select></div>' +
      '<label class="chk"><input type="checkbox" id="fs"> <span>My saved list (<b id="savedN">0</b>)</span></label>' +
      '</form><p class="fine" id="boardCount" aria-live="polite"></p><div class="rows" id="board"></div>' +
      '<p class="fine">Class year and positions show where the club or a public tournament listing gives them. Blank means not posted yet.</p></div></section>';
  };
  function boardRender() {
    var qv = document.getElementById('fq').value.trim().toLowerCase(), tv = document.getElementById('ft').value, gv = document.getElementById('fg').value, pv = document.getElementById('fp').value, sv = document.getElementById('fs').checked, list = saved();
    var out = PLAYERS.filter(function (p) {
      return (!qv || p.name.toLowerCase().indexOf(qv) > -1) && (!tv || p.team === tv) && (!gv || String(p.grad) === gv) && (!pv || posGroups(p).indexOf(pv) > -1) && (!sv || list.indexOf(p.id) > -1);
    }).sort(function (a, b) { return team(b.team).age - team(a.team).age || a.team.localeCompare(b.team) || (+a.num) - (+b.num); });
    document.getElementById('savedN').textContent = list.length;
    document.getElementById('boardCount').textContent = out.length + (out.length === 1 ? ' player' : ' players');
    document.getElementById('board').innerHTML = out.length ? out.map(function (p) { return playerRow(p, true); }).join('') : '<div class="empty"><strong>No players match.</strong><span>Clear a filter to see more.</span></div>';
  }

  P.player = function (q) {
    var p = player(q.get('id')) || PLAYERS[PLAYERS.length - 1];
    var t = team(p.team), r = roster(t.id), i = r.indexOf(p), prev = r[i - 1], next = r[i + 1];
    var on = saved().indexOf(p.id) > -1;
    var meas = ['Height', 'Weight', 'Bats / Throws', '60 yard', 'Exit velocity', 'Fastball', 'Pop time'];
    return '<section class="pl"><div class="wrap pl-in">' +
      '<div class="pl-pic">' + plate(p, 'pp-big') + '</div>' +
      '<div class="pl-main"><p class="kick"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a> / Player page</p>' +
      '<h1><span class="pl-num">#' + esc(p.num) + '</span>' + esc(p.name) + '</h1>' +
      '<dl class="pl-facts"><div><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></dd></div><div><dt>Positions</dt><dd>' + (p.pos ? esc(p.pos) : '<em>Posts here</em>') + '</dd></div><div><dt>Class</dt><dd>' + (p.grad ? p.grad : '<em>Posts here</em>') + '</dd></div><div><dt>Number</dt><dd>' + esc(p.num) + '</dd></div></dl>' +
      '<div class="pl-act"><a class="btn btn-paper" href="contact.html?about=' + p.id + '">Ask the coach about ' + esc(p.name.split(' ')[0]) + '</a><button class="btn btn-line" id="saveBtn" data-id="' + p.id + '" aria-pressed="' + on + '">' + (on ? 'Saved to my list' : 'Save to my list') + '</button><button class="btn btn-line" id="copyBtn">Copy link</button></div>' +
      '</div></div></section>' +

      '<section class="band"><div class="wrap pl-slots">' +
      '<div class="slot"><p class="kick">Video</p><div class="slot-video"><span>Video goes here</span><small>The player or coach pastes a link. It plays on this page.</small></div></div>' +
      '<div class="slot"><p class="kick">Measurables</p><table class="meas"><tbody>' + meas.map(function (m) { return '<tr><th scope="row">' + m + '</th><td>Not posted</td></tr>'; }).join('') + '</tbody></table><p class="fine">Left empty on purpose. Numbers show only when the club enters them.</p></div>' +
      '</div></section>' +

      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">' + esc(t.name) + '</p><h2>Coaches</h2></div><p>' + (t.contact ? contactLine(t.contact) : 'Reach this team through the club contact page.') + '</p></div><ul class="staff-list">' + t.staff.map(function (s) { return '<li><span>' + esc(s.role) + '</span>' + esc(s.name) + '</li>'; }).join('') + '</ul></div></section>' +

      '<nav class="pager wrap" aria-label="Teammates">' + (prev ? '<a href="player.html?id=' + prev.id + '">&larr; #' + esc(prev.num) + ' ' + esc(prev.name) + '</a>' : '<a href="team.html?id=' + t.id + '">&larr; ' + esc(t.name) + '</a>') + (next ? '<a href="player.html?id=' + next.id + '">#' + esc(next.num) + ' ' + esc(next.name) + ' &rarr;</a>' : '<a href="players.html">All players &rarr;</a>') + '</nav>';
  };

  P.commits = function () {
    var years = [];
    D.commits.forEach(function (c) { if (years.indexOf(c[1]) < 0) years.push(c[1]); });
    years.sort(function (a, b) { return b - a; });
    return pageHead('College commitments', D.commits.length + ' Legends committed', 'Every name and college below is on the club\'s own commitments list.') +
      '<section class="band"><div class="wrap">' + years.map(function (y) {
        var list = D.commits.filter(function (c) { return c[1] === y; }).sort(function (a, b) { return a[2].localeCompare(b[2]) || a[0].localeCompare(b[0]); });
        return '<div class="cclass"><h2><span>Class of</span> ' + y + ' <small>' + list.length + ' players</small></h2><ol class="clist">' + list.map(function (c) { return '<li><strong>' + esc(c[0]) + '</strong><i aria-hidden="true"></i><span>' + esc(c[2]) + '</span></li>'; }).join('') + '</ol></div>';
      }).join('') + '<p class="fine">Player photos and signing graphics go next to each name once the club sends them.</p></div></section>' +
      '<section class="band band-ink"><div class="wrap split"><div><p class="kick">Next up</p><h2>See who is still on the board.</h2><p>Rosters for the high school age teams are on the player board.</p></div><div class="split-act"><a class="btn btn-paper" href="players.html">Player board</a><a class="btn btn-line" href="showcases.html">Showcase selections</a></div></div></section>';
  };

  P.showcases = function () {
    return pageHead('Showcases', 'Picked for the big stages', 'Legends players named to the PBR Future Games and the Perfect Game National Showcase, as the club lists them.') +
      '<section class="band"><div class="wrap show-grid"><figure class="whole"><img src="img/photos/pbr-future-games.jpg" width="711" height="422" alt="2025 Prep Baseball Future Games graphic" loading="lazy"><figcaption>2025 Prep Baseball Future Games, LakePoint.</figcaption></figure><div>' +
      D.showcases.map(function (s) {
        return '<div class="cclass"><h2>' + esc(s.event) + (s.year ? ' <small>' + s.year + '</small>' : '') + '</h2><ol class="clist">' + s.players.map(function (c) { return '<li><strong>' + esc(c[0]) + (c[1] ? ' <em>' + c[1] + '</em>' : '') + '</strong><i aria-hidden="true"></i><span>' + esc(c[2]) + '</span></li>'; }).join('') + '</ol></div>';
      }).join('') + '</div></div></section>' +
      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">Where Legends teams play</p><h2>The circuits on the club\'s posted schedules</h2></div></div><p class="colleges">' + D.circuits.map(esc).join(' <i>/</i> ') + '</p></div></section>';
  };

  P.coaches = function () {
    return pageHead('Staff', 'Coaches and club leaders', 'Who runs the club and who coaches each team.') +
      '<section class="band"><div class="wrap"><h2 class="ledger-h">Club leaders</h2><div class="people">' + D.leaders.map(function (l) {
        return '<div class="person"><strong>' + esc(l.name) + '</strong><span class="person-role">' + esc(l.role) + '</span>' + (l.also ? '<span>' + esc(l.also) + '</span>' : '') + (l.email ? '<a href="mailto:' + esc(l.email) + '">' + esc(l.email) + '</a>' : '') + (l.phone ? '<a href="' + tel(l.phone) + '">' + esc(l.phone) + '</a>' : '') + '</div>';
      }).join('') + '</div></div></section>' +
      '<section class="band band-rule"><div class="wrap"><div class="ledger"><h2 class="ledger-h">Coaches by team</h2>' + D.teams.slice().sort(function (a, b) { return b.age - a.age; }).map(function (t) {
        return '<a class="trow" href="team.html?id=' + t.id + '"><span class="trow-age">' + t.age + '<small>U</small></span><span class="trow-main"><strong>' + esc(t.name.replace(/^\d+U /, '')) + '</strong><span>' + t.staff.map(function (s) { return esc(s.name) + (/Head/.test(s.role) ? ' (head coach)' : ''); }).join(', ') + '</span></span><span class="trow-count">Team page</span><span class="trow-go" aria-hidden="true">&rarr;</span></a>';
      }).join('') + '</div><p class="fine">Where only a last name shows, that is all the club has posted so far. Full staff lists drop in when coaches send them.</p></div></section>' +
      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">Strength training</p><h2>' + esc(D.trainers.names) + '</h2></div><p>' + esc(D.trainers.place) + '. <a href="' + D.trainers.url + '" rel="noopener">Personal training page</a></p></div></div></section>';
  };

  P.about = function () {
    return pageHead('About the club', 'Legends Baseball', 'Travel baseball in Cincinnati, Ohio. Twelve teams from 9U to 17U for the ' + C.season + ' season.') +
      '<section class="band"><div class="wrap about-grid"><figure class="whole"><img src="img/lb-crest.jpg" width="1356" height="924" alt="LB crest with the club motto" loading="lazy"></figure><div class="prose">' +
      '<h2>What the name asks for</h2><p class="pull">&ldquo;' + esc(C.motto) + '&rdquo;</p>' +
      '<p>Legends teams run from 9U through 17U. Each team is named for its coach, so a family always knows who is running the dugout. Older teams travel to Perfect Game, Prep Baseball Report, USSSA and TBR events. Younger teams play close to home, with league nights and K Sports tournaments in Mason.</p>' +
      '<p>At tryouts, coaches grade fielding, hitting, pitching and catching, and place players at one of three levels: American, National or Elite.</p>' +
      '<p>' + D.commits.length + ' Legends players in the classes of 2026 and 2027 are committed to college programs. <a href="commits.html">See the list.</a></p></div></div></section>' +
      '<section class="band band-rule"><div class="wrap"><h2 class="ledger-h">Club leaders</h2><ul class="staff-list">' + D.leaders.map(function (l) { return '<li><span>' + esc(l.role) + '</span>' + esc(l.name) + '</li>'; }).join('') + '</ul><p><a class="btn btn-ink" href="coaches.html">All coaches</a></p></div></section>' +
      '<section class="band band-rule"><div class="wrap two"><div><p class="kick">Gear</p><h2>Team store</h2><p>Legends gear is sold through the club\'s BSN Sideline store.</p><p><a class="btn btn-ink" href="' + C.gear + '" rel="noopener">Open the team store</a></p></div><div><p class="kick">Sponsors</p><h2>Thank you</h2><p class="colleges">' + D.sponsors.map(esc).join(' <i>/</i> ') + '</p><p><a href="' + C.facebook + '" rel="noopener">Cincy Legends Baseball on Facebook</a></p></div></div></section>';
  };

  P.tryouts = function () {
    var T = D.tryouts;
    return pageHead('Tryouts', 'Tryouts and private workouts', 'One page for every age group, with an online form in place of the printed sheet.') +
      '<section class="band"><div class="wrap"><div class="notice"><p class="kick">Where things stand</p><h2>The ' + C.season + ' teams are set.</h2><p>Open tryouts for the ' + C.season + ' season were held in June and July 2026. Dates for next summer post here the day the club sets them. Coaches are still taking private workouts.</p><p><a class="btn btn-ink" href="register.html">Fill out the tryout form</a></p></div>' +
      '<h2 class="ledger-h">Private workouts, open now</h2><div class="people">' + T.priv.map(function (p) { return '<div class="person"><strong>' + esc(p.group) + '</strong><span>' + esc(p.text) + '</span>' + (p.contact ? '<span class="person-role">' + esc(p.contact) + '</span>' : '') + '<a href="' + tel(p.phone) + '">' + esc(p.phone) + '</a></div>'; }).join('') +
      D.teams.filter(function (t) { return t.contact && !T.priv.some(function (p) { return p.group === t.name; }); }).map(function (t) { return '<div class="person"><strong>' + esc(t.name) + '</strong><span class="person-role">' + esc(t.contact.name) + '</span>' + (t.contact.phone ? '<a href="' + tel(t.contact.phone) + '">' + esc(t.contact.phone) + '</a>' : '') + (t.contact.email ? '<a href="mailto:' + esc(t.contact.email) + '">' + esc(t.contact.email) + '</a>' : '') + '</div>'; }).join('') + '</div></div></section>' +

      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">How a Legends tryout runs</p><h2>What to expect</h2></div></div><ol class="steps"><li><strong>Sign up online.</strong><span>Player details, a parent contact and the waiver, done on a phone. No printing.</span></li><li><strong>Come to the field.</strong><span>Each age group gets two evening dates. Be there 15 minutes early.</span></li><li><strong>Get graded.</strong><span>Coaches score fielding, hitting, pitching and catching from 1 to 5, and time foot speed.</span></li><li><strong>Get placed.</strong><span>Players are placed at the American, National or Elite level.</span></li></ol></div></section>' +

      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">Last summer, for the record</p><h2>Open tryouts held for ' + C.season + '</h2></div><p>These dates have passed. They show how next summer\'s dates will look on this page.</p></div><div class="evs evs-past">' + T.held.map(function (h) {
        return h.when.map(function (w, i) { return '<div class="ev"><span class="ev-when">' + esc(h.group) + '</span><span class="ev-main"><strong>' + esc(w) + '</strong><span>' + esc(h.where[i]) + (i === 0 && h.extra ? '. ' + esc(h.extra) : '') + '</span></span></div>'; }).join('');
      }).join('') + '</div></div></section>' +

      '<section class="band band-ink"><div class="wrap split"><div><p class="kick">Questions</p><h2>Talk to the club.</h2><p class="contact-line">' + contactLine(D.leaders[1]) + '<br><span>' + esc(D.leaders[1].role) + '</span></p><p class="contact-line">' + contactLine(D.leaders[0]) + '<br><span>' + esc(D.leaders[0].role) + '</span></p></div><div class="split-act"><a class="btn btn-paper" href="register.html">Tryout form</a></div></div></section>';
  };

  P.register = function (q) {
    var pre = q.get('team') || '';
    var opts = D.teams.map(function (t) { return t.name; });
    var st = team(pre);
    return pageHead('Tryout form', 'Tryout and workout sign up', 'The same questions as the club\'s printed try-out sheet, on one screen.') +
      '<section class="band"><div class="wrap form-wrap"><form id="regForm" class="form" novalidate>' +
      '<p class="sample-tag">Sample form. Nothing you type here is sent or saved.</p>' +
      '<h2>Player</h2><div class="grid2">' + field('pname', 'Player\'s name', 'text', true, ' autocomplete="off"') + field('bday', 'Birthday', 'date', true) +
      '<div class="fld"><label for="tm">Team or age group</label><select id="tm" name="tm" required><option value="">Choose</option>' + opts.map(function (o) { return '<option' + (st && st.name === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option>Not sure</option></select></div>' +
      field('age', 'Age on May 1 of the season', 'number', true, ' min="6" max="19" inputmode="numeric"') + '</div>' +
      '<div class="grid2">' + radios('throws', 'Player throws', ['Right', 'Left']) + radios('bats', 'Player bats', ['Right', 'Left', 'Switch']) + '</div>' +
      '<h2>Parent or guardian</h2><div class="grid2">' + field('p1', 'Parent name', 'text', true) + field('p1e', 'Email', 'email', true) + field('p1p', 'Phone', 'tel', true) + field('p2', 'Second parent name', 'text', false) + field('p2e', 'Second parent email', 'email', false) + field('p2p', 'Second parent phone', 'tel', false) + '</div>' +
      '<h2>Address and school</h2><div class="grid2">' + field('street', 'Street address', 'text', true) + field('city', 'City', 'text', true) + field('state', 'State', 'text', true, ' maxlength="2"') + field('zip', 'Zip', 'text', true, ' inputmode="numeric" maxlength="5"') + field('district', 'School district', 'text', false) + field('school', 'School attending', 'text', false) + select('grade', 'Grade', ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], false) + '</div>' +
      '<h2>Baseball</h2><div class="fld"><label for="exp">Previous playing experience (leagues and teams) <small>optional</small></label><textarea id="exp" name="exp" rows="3"></textarea></div>' +
      '<div class="grid2">' + field('ppos', 'Previous positions played', 'text', false) + field('wpos', 'Preferred positions', 'text', false) + '</div>' +
      radios('flex', 'Is your son flexible with playing positions?', ['Yes', 'No, specific positions only']) +
      '<h2>Waiver of liability to participate</h2><div class="waiver" tabindex="0"><p>I hereby request and grant permission to the instructors and officials of the Cincy Legends Baseball Program to provide care to my child in the event of injury or illness if I am not present during try-outs. Such care may include, but shall not be limited to, first aid treatment, transporting to a medical facility or the summoning of emergency assistance.</p><p>I, the undersigned parent or appointed guardian of the above named child, do hereby agree to indemnify and hold harmless City of Blue Ash, Township of West Chester, City of Hamilton (Ohio), City of Sharonville, City of Loveland, Cincy Legends Baseball Program, and its officials, managers, and assistants from all liability for the above named child\'s activities of any nature with said association.</p><p>I acknowledge that participation in this try-out and related activities involves an inherent risk of physical injury, and on behalf of the registrant, hereby assume all such risk and do hereby release and forever discharge Cincy Legends Baseball Program and all agents thereof from any and all liability of whatever kind of nature, arising from and by reason of any and all known and unknown, foreseen and unforeseen bodily and personal injuries, damage to property, and the consequences thereof, resulting from this registrant\'s participation in or involvement with this try-out, including any failure of equipment or defect on or in the premises.</p></div>' +
      '<label class="chk"><input type="checkbox" id="agree" required> <span>I am the parent or guardian and I agree to the waiver above.</span></label>' +
      field('sig', 'Type your full name to sign', 'text', true) +
      '<p class="form-err" id="regErr" role="alert" hidden>Please fill in the marked fields.</p>' +
      '<button class="btn btn-ink btn-big" type="submit">Send to the club</button></form>' +
      '<div class="done" id="regDone" hidden tabindex="-1"><p class="kick">Sample</p><h2>This is a sample. On your real site this goes straight to the club.</h2><p>Nothing was sent and nothing was saved. On the live version the club sees every sign up in one list, sorted by age group, and the parent gets a confirmation email.</p><p><a class="btn btn-ink" href="tryouts.html">Back to tryouts</a></p></div>' +
      '<aside class="form-side"><h3>What the coaches grade</h3><p>The bottom half of the printed sheet stays with the coaches. They score each player 1 to 5 at the field.</p><ul><li><b>Fielding</b> mechanics, range, hands, arm strength, accuracy</li><li><b>Batting</b> bunting, mechanics, contact, power</li><li><b>Pitcher</b> mechanics, accuracy, velocity, balance, change up</li><li><b>Catcher</b> mechanics, arm strength, accuracy, pop time</li><li><b>Foot speed</b> home to first, home to second</li></ul><p>Each area is marked American, National or Elite.</p></aside></div></section>';
  };

  P.schedule = function () {
    var tw = D.teams.filter(function (t) { return eventsFor(t.id).length; });
    return pageHead(C.season + ' schedule', 'Schedule', 'Only events a Legends team is entered in. Nothing is filled in to make it look busy.') +
      '<section class="band"><div class="wrap"><form class="filters filters-1" onsubmit="return false"><div class="fld"><label for="st">Show</label><select id="st"><option value="">All entered events</option>' + tw.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div></form><div class="evs" id="evs"></div>' +
      '<p class="fine">Read from the public K Sports team lists for ' + C.season + '. The other teams\' schedules post here as coaches enter events.</p></div></section>' +
      '<section class="band band-rule"><div class="wrap"><div class="sec-h"><div><p class="kick">Last season</p><h2>' + esc(D.past['15u-chapman'].label.replace('2026 season, as', '15U Chapman, 2026 as')) + '</h2></div><p><a href="team.html?id=15u-chapman">Open the team page</a></p></div><div class="evs evs-past">' + D.past['15u-chapman'].list.map(function (e) { return '<div class="ev"><span class="ev-when">' + esc(e[0]) + '</span><span class="ev-main"><strong>' + esc(e[1]) + '</strong><span>' + esc(e[2]) + '</span></span></div>'; }).join('') + '</div></div></section>';
  };
  function schedRender() {
    var v = document.getElementById('st').value;
    var list = D.events.filter(function (e) { return !v || e.teams.indexOf(v) > -1; });
    document.getElementById('evs').innerHTML = list.map(function (e) {
      return '<div class="ev"><span class="ev-when">' + span(e) + '</span><span class="ev-main"><strong>' + esc(e.name) + '</strong><span>' + esc(e.where) + (e.note ? '. ' + esc(e.note) : '') + '</span><span class="ev-teams">' + e.teams.map(function (id) { return '<a href="team.html?id=' + id + '">' + esc(team(id).name) + '</a>'; }).join('') + '</span></span></div>';
    }).join('');
  }

  P.camp = function () {
    var K = D.camp;
    return pageHead('Camp', 'Legends ' + esc(K.name), 'A half day of winter work for youth players.') +
      '<section class="band"><div class="wrap about-grid"><figure class="shot"><img src="img/photos/camp-2022-group.jpg" width="1400" height="1050" alt="Campers and coaches at the 2022 Legends Baseball Youth Camp" loading="lazy"><figcaption>2022 Legends Baseball Youth Camp</figcaption></figure><div class="prose"><div class="notice"><p class="kick">Where things stand</p><h2>' + esc(K.next) + '</h2><p>The most recent camp was ' + esc(K.last) + '.</p></div><ul class="ticks">' + K.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><p>On the live site, sign up, the waiver and payment sit on this one page, and the camper count shows spots left.</p><p><a class="btn btn-ink" href="contact.html">Ask about the next camp</a></p></div></div></section>' +
      '<section class="band band-rule"><div class="wrap"><div class="gal gal-3">' + D.photos.filter(function (p) { return /camp-2022-(drills|turf|cage)/.test(p.src); }).map(photoFig).join('') + '</div></div></section>';
  };

  function photoFig(p) {
    return '<a class="gal-i" href="' + p.src + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"><span>' + esc(p.cap) + '</span></a>';
  }
  P.photos = function () {
    return pageHead('Photos', 'Photos', 'From the club\'s own albums. Tap a photo to see it full size.') +
      '<section class="band"><div class="wrap"><div class="gal">' + D.photos.map(photoFig).join('') + '</div><p class="fine">New albums go up by team and by event. Coaches and parents send photos from a phone.</p></div></section>';
  };

  P.contact = function (q) {
    var p = player(q.get('about')), t = p ? team(p.team) : null;
    return pageHead('Contact', 'Contact the club', p ? 'Asking about #' + esc(p.num) + ' ' + esc(p.name) + ', ' + esc(t.name) + '.' : 'Questions about teams, tryouts, camp or sponsorship.') +
      '<section class="band"><div class="wrap form-wrap"><form id="conForm" class="form" novalidate><p class="sample-tag">Sample form. Nothing you type here is sent or saved.</p>' +
      '<div class="grid2">' + field('cn', 'Your name', 'text', true) + field('ce', 'Email', 'email', true) + field('cp', 'Phone', 'tel', false) +
      select('cr', 'I am a', ['Parent', 'Player', 'College coach', 'Sponsor', 'Other'], true) + '</div>' +
      (p ? '<div class="fld"><label for="cs">About</label><input id="cs" name="cs" type="text" value="#' + esc(p.num) + ' ' + esc(p.name) + ', ' + esc(t.name) + '"></div>' : select('ct', 'Team', D.teams.map(function (x) { return x.name; }), false)) +
      '<div class="fld"><label for="cm">Message</label><textarea id="cm" name="cm" rows="5" required></textarea></div>' +
      '<p class="form-err" id="conErr" role="alert" hidden>Please fill in the marked fields.</p><button class="btn btn-ink btn-big" type="submit">Send message</button></form>' +
      '<div class="done" id="conDone" hidden tabindex="-1"><p class="kick">Sample</p><h2>This is a sample. On your real site this goes straight to the club.</h2><p>Nothing was sent and nothing was saved.</p><p><a class="btn btn-ink" href="index.html">Back to the home page</a></p></div>' +
      '<aside class="form-side"><h3>Reach the club directly</h3>' + D.leaders.filter(function (l) { return l.email; }).map(function (l) { return '<p class="contact-line">' + contactLine(l) + '<br><span>' + esc(l.role) + '</span></p>'; }).join('') + '<p><a href="' + C.facebook + '" rel="noopener">Facebook page</a><br><a href="' + C.gear + '" rel="noopener">Team store</a></p></aside></div></section>';
  };

  /* ---------- render ---------- */
  function render(page, q) { return header(page) + '<main id="main">' + (P[page] || P.home)(q) + '</main>' + footer(); }
  window.LEGENDS_RENDER = render; /* used by the smoke test */

  if (typeof document === 'undefined' || !document.getElementById) return;
  var app = document.getElementById('app');
  if (!app) return;
  var page = document.body.getAttribute('data-page') || 'home';
  var q = new URLSearchParams(location.search);
  app.innerHTML = render(page, q);

  /* page titles for team and player pages */
  if (page === 'team') { var tt = team(q.get('id')); if (tt) document.title = tt.name + ' | Cincy Legends Baseball'; }
  if (page === 'player') { var pp = player(q.get('id')); if (pp) document.title = pp.name + ', #' + pp.num + ' | Cincy Legends Baseball'; }

  /* menu */
  var menuBtn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  menuBtn.addEventListener('click', function () {
    var open = sheet.hidden;
    sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = open ? 'Close' : 'Menu';
  });

  /* player board */
  if (page === 'players') {
    var pre = q.get('team');
    if (pre && team(pre)) document.getElementById('ft').value = pre;
    ['fq', 'ft', 'fg', 'fp', 'fs'].forEach(function (id) { var el = document.getElementById(id); el.addEventListener('input', boardRender); el.addEventListener('change', boardRender); });
    boardRender();
  }
  if (page === 'schedule') { document.getElementById('st').addEventListener('change', schedRender); schedRender(); }

  /* player page buttons */
  var saveBtn = document.getElementById('saveBtn');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    var id = saveBtn.getAttribute('data-id'), list = saved().slice(), i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    setSaved(list);
    saveBtn.setAttribute('aria-pressed', String(i < 0)); saveBtn.textContent = i < 0 ? 'Saved to my list' : 'Save to my list';
  });
  var copyBtn = document.getElementById('copyBtn');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    function ok() { copyBtn.textContent = 'Link copied'; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(ok, function () { copyBtn.textContent = 'Copy from the address bar'; });
    else copyBtn.textContent = 'Copy from the address bar';
  });

  /* sample forms: check the fields, then show the sample message. Nothing is sent or stored. */
  function sampleForm(formId, errId, doneId) {
    var f = document.getElementById(formId);
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Array.prototype.forEach.call(f.querySelectorAll('input, select, textarea'), function (el) {
        var ok = el.checkValidity();
        var box = el.closest('.fld') || el.closest('.chk');
        if (box) box.classList.toggle('bad', !ok);
        if (!ok && !bad) bad = el;
      });
      var err = document.getElementById(errId);
      if (bad) { err.hidden = false; bad.focus(); return; }
      err.hidden = true;
      f.reset(); f.hidden = true;
      var done = document.getElementById(doneId);
      done.hidden = false; done.focus();
      if (done.scrollIntoView) done.scrollIntoView({ block: 'center' });
    });
  }
  sampleForm('regForm', 'regErr', 'regDone');
  sampleForm('conForm', 'conErr', 'conDone');
})();
