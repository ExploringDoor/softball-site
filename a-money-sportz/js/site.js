/* A-Money Sportz sample site: draws every page from js/data.js. No build step, no network calls, nothing stored. */
(function () {
  var D = window.AMS, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAYORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function teamsOf(cid) { return D.teams.filter(function (t) { return t.coach === cid; }); }
  function roster(tid) { return D.players.filter(function (p) { return p.team === tid; }); }
  function player(id) { return D.players.filter(function (p) { return p.id === id; })[0]; }
  function gword(t) { return t.g === 'G' ? 'Girls' : 'Boys'; }
  function byName(a, b) { return a.name.localeCompare(b.name); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONTH[d.getMonth()] + ' ' + d.getDate(); }
  function clock(s) { var a = s.split(':'), h = +a[0]; return ((h + 11) % 12 + 1) + ':' + a[1] + (h < 12 ? ' AM' : ' PM'); }
  function maps(g) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(g.name + ', ' + g.addr); }
  function dirLink(g, label) { return '<a href="' + maps(g) + '" target="_blank" rel="noopener">' + (label || 'Directions') + '</a>'; }
  function practiceLines(t) { return t.practice.map(function (p) { return p[0] + 's, ' + p[1] + ' to ' + p[2] + ' PM'; }); }
  function practiceShort(t) { return t.practice.map(function (p) { return p[0].slice(0, 3) + ' ' + p[1]; }).join(', '); }
  function allGames() {
    var out = [];
    D.teams.forEach(function (t) { t.games.forEach(function (g) { out.push({ team: t, date: g[0], time: g[1], gym: g[2] }); }); });
    out.sort(function (a, b) { return (a.date + a.time + a.team.name).localeCompare(b.date + b.time + b.team.name); });
    return out;
  }
  function gameRow(g) {
    var gy = D.gyms[g.gym];
    return '<div class="gm"><span class="gm__t">' + clock(g.time) + '</span><a class="gm__team" href="team.html?id=' + g.team.id + '">' + esc(g.team.name) + '<small>' + gword(g.team) + '</small></a><span class="gm__gym">' + esc(gy.short) + ' ' + dirLink(gy, 'Map') + '</span></div>';
  }
  function gamesByDay(list) {
    var days = {}, order = [];
    list.forEach(function (g) { if (!days[g.date]) { days[g.date] = []; order.push(g.date); } days[g.date].push(g); });
    return order.map(function (d) { return '<div class="day"><h3>' + longDate(d) + '</h3>' + days[d].map(gameRow).join('') + '</div>'; }).join('');
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['camps.html', 'Camps'], ['training.html', 'Lessons'], ['parties.html', 'Parties'], ['gyms.html', 'Gyms'], ['about.html', 'About']];
  var MORE = [['photos.html', 'Photos'], ['tryouts.html', 'Tryouts'], ['register.html', 'Sign up online'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'players.html', register: 'tryouts.html' };

  function header() {
    var here = CUR[page] || (page === 'home' ? '' : page + '.html');
    return '<div class="top"><div class="wrap top__in"><span>' + esc(C.address) + '</span><a href="' + tel(C.phone) + '">Call ' + C.contact + '<b>' + C.phone + '</b></a></div></div>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="A-Money Sportz home"><img src="img/logo.png" width="969" height="464" alt="A-Money Sportz"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo.png" width="969" height="464" alt="A-Money Sportz"><button id="menuClose" aria-label="Close menu">Close</button></div>' +
      '<nav aria-label="Menu"><a href="index.html">Home</a>' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="sheet__call" href="' + tel(C.phone) + '">Call ' + C.contact + '<b>' + C.phone + '</b></a></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/logo-white.jpg" width="520" height="249" alt="A-Money Sportz" loading="lazy"><p>AAU basketball in Whippany, New Jersey since ' + C.founded + '. Home of the A-Money All Starz.</p></div>' +
      '<div class="ft__col"><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Recruiting</a><a href="schedule.html">Schedule</a><a href="coaches.html">Coaches</a><a href="about.html">About</a></div>' +
      '<div class="ft__col"><h4>Programs</h4><a href="tryouts.html">Tryouts</a><a href="camps.html">Camps</a><a href="training.html">Lessons</a><a href="parties.html">Parties</a><a href="photos.html">Photos</a></div>' +
      '<div class="ft__col ft__wide"><h4>Contact</h4><a href="' + tel(C.phone) + '">' + C.contact + ', ' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><a href="gyms.html">' + esc(C.address) + '</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></div>' +
      '</div><div class="wrap ft__fine">' + esc(D.season.name) + ' season. Team pages read ' + C.asOf + '. Sample site built for A-Money Sportz by Main Line Web Design. Not the club\'s official site.</div></footer>';
  }
  function pageHead(kicker, title, sub, crumb) {
    return '<section class="ph wood"><div class="wrap">' + (crumb ? '<div class="crumbwrap"><a class="crumb" href="' + crumb[0] + '">Back to ' + crumb[1] + '</a></div>' : '') + '<div class="decal"><p class="kick">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div></section>';
  }
  function teamCard(t) {
    var n = roster(t.id).length, c = coach(t.coach), g = D.gyms[t.gym];
    return '<a class="tc" href="team.html?id=' + t.id + '"><span class="tc__top"><b>' + esc(t.name) + '</b><span class="tag' + (t.g === 'G' ? ' tag--g' : '') + '">' + gword(t) + '</span></span>' +
      '<span class="tc__body"><span class="lbl">Coach</span><span>' + esc(c.name) + '</span><span class="lbl">Practice</span><span>' + esc(g.short) + '</span><span>' + esc(practiceShort(t)) + ' PM</span>' +
      '<span class="tc__go">' + (isSample(t) ? 'Full team page, ' + n + ' sample players' : n ? n + ' players posted' : 'Open team page') + '</span>' + (isSample(t) ? '<span>' + STAG + '</span>' : '') + '</span></a>';
  }
  function field(id, label, type, req, extra) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '></div>'; }
  function select(id, label, opts, req, chosen) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option' + (o === chosen ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, rows) { return '<div class="fld"><label for="' + id + '">' + label + ' <small>optional</small></label><textarea id="' + id + '" name="' + id + '" rows="' + (rows || 3) + '"></textarea></div>'; }
  function okBox() { return '<div class="ok" role="status" hidden></div>'; }
  function ticks(list) { return '<ul class="ticks">' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function callBand(title, text) {
    return '<section class="sec sec--ink"><div class="wrap"><p class="kick">Talk to the club</p><h2>' + title + '</h2><p class="lead">' + text + '</p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a><div class="btns" style="margin-top:14px"><a class="btn" href="register.html">Sign up online</a><a class="btn btn--line" href="mailto:' + C.email + '">Email ' + C.contact + '</a></div></div></section>';
  }

  /* ---- Sample showcase team ----
     One team is filled in with invented players and scores (D.sample, plus D.players marked sample: true),
     so the club can see a full team page. Nothing is typed in twice: points, averages, leaders and the
     record are all added up here from the stat lines in D.sample.box. Every block it draws carries a "Sample data" tag. */
  var S = D.sample || null;
  var STAG = '<span class="stag">Sample data</span>';
  var POS = { PG: 'Point guard', G: 'Guard', F: 'Forward', C: 'Center' };
  function isSample(t) { return !!(S && t && t.id === S.team); }
  function sGames() {
    var out = [];
    S.events.forEach(function (e) { e.games.forEach(function (g) { out.push({ id: g.id, date: g.date, time: g.time, opp: g.opp, round: g.round, us: g.us, them: g.them, ev: e }); }); });
    out.sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
    return out;
  }
  function lineOf(pid, g) { return S.box[g.id] ? S.box[g.id][pid] : null; }
  function ptsOf(l) { return 2 * (l[0] + l[2]) + 3 * l[4] + l[6]; }
  function totals(pid, games) {
    var l = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], n = 0;
    games.forEach(function (g) { var x = lineOf(pid, g); if (!x) return; n++; x.forEach(function (v, i) { l[i] += v; }); });
    return { gp: n, l: l, pts: ptsOf(l), reb: l[8], ast: l[9], stl: l[10], fgm: l[0] + l[2] + l[4], fga: l[1] + l[3] + l[5] };
  }
  function per(v, n) { return n ? (v / n).toFixed(1) : '0.0'; }
  function pct(m, a) { return a ? Math.round(100 * m / a) + '%' : 'None'; }
  function shortDate(s) { var d = dt(s); return DAY[d.getDay()].slice(0, 3) + ', ' + MONTH[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
  function spanDate(a, b) { var x = dt(a), y = dt(b); return a === b ? longDate(a) : MONTH[x.getMonth()] + ' ' + x.getDate() + ' and ' + y.getDate(); }
  function won(g) { return g.us > g.them; }
  function result(g) { return '<b class="res' + (won(g) ? '' : ' res--l') + '">' + (won(g) ? 'W' : 'L') + '</b>' + g.us + ' to ' + g.them; }
  function recordOf(games) { var w = games.filter(won).length; return w + ' W, ' + (games.length - w) + ' L'; }

  /* Player portrait: one cell of img/sample/headshots.jpg (4 across, 3 down). The jersey number sits underneath,
     so a missing picture leaves a clean number tile, never a broken image. */
  function face(p, cls) {
    var i = (p.cell || 1) - 1, x = (i % 4) * 100 / 3, y = Math.floor(i / 4) * 50;
    return '<span class="hs' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(p.name) + ', number ' + esc(p.num) + '"><b>' + esc(p.num) + '</b><i style="background-position:' + x.toFixed(2) + '% ' + y + '%"></i></span>';
  }
  /* Landscape photo from img/sample. Shown whole inside a 3 by 2 box. If the file is missing the picture is taken out and a club color tile shows. */
  function picBox(file, label, alt) {
    return '<span class="pic__box"><span class="pic__alt"><b>A-Money ' + esc(team(S.team).name) + '</b><small>' + esc(label) + '</small></span>' +
      '<img src="img/sample/' + file + '.jpg" width="1200" height="800" alt="' + esc(alt) + '" loading="lazy" onerror="this.parentNode.removeChild(this)"></span>';
  }
  function pic(file, label, alt, cap) { return '<figure class="pic">' + picBox(file, label, alt) + '<figcaption>' + esc(cap) + ' <span class="stag">Sample photo</span></figcaption></figure>'; }
  function strip() { return '<div class="strip">' + S.photos.map(function (x) { return pic(x[0], 'Game photo', 'Sample game photo: ' + x[1].toLowerCase(), x[1]); }).join('') + '</div>'; }

  /* The card on the home page and the teams page that leads straight to the filled in team. */
  function showCard() {
    if (!S) return '';
    var t = team(S.team), n = roster(t.id).length;
    return '<a class="show" href="team.html?id=' + t.id + '">' + picBox('team', 'Team photo', 'Sample team photo for A-Money ' + t.name) +
      '<span class="show__tx"><span class="stag stag--dk">Sample data</span><b>See a full team page</b>' +
      '<span>A-Money ' + esc(t.name) + ' is filled in with ' + n + ' sample players, a season of scores, stat leaders and a page for every player. It shows what each of your ' + D.teams.length + ' team pages can look like.</span>' +
      '<i>Open the ' + esc(t.name) + ' page</i></span></a>';
  }

  function statLine(l) { return '<td>' + ptsOf(l) + '</td><td>' + l[8] + '</td><td>' + l[9] + '</td><td>' + l[10] + '</td><td>' + (l[0] + l[2] + l[4]) + '/' + (l[1] + l[3] + l[5]) + '</td><td>' + l[4] + '/' + l[5] + '</td><td>' + l[6] + '/' + l[7] + '</td>'; }
  function boxScore(g, r) {
    var sum = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    var rows = r.map(function (p) {
      var l = lineOf(p.id, g); if (!l) return '';
      l.forEach(function (v, i) { sum[i] += v; });
      return '<tr><th scope="row"><a href="player.html?id=' + p.id + '">#' + esc(p.num) + ' ' + esc(p.name) + '</a></th>' + statLine(l) + '</tr>';
    }).join('');
    return '<div class="scroll scroll--in"><table class="st"><thead><tr><th>Player</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>FG</th><th>3PT</th><th>FT</th></tr></thead><tbody>' + rows +
      '<tr class="st__tot"><th scope="row">Team</th>' + statLine(sum) + '</tr></tbody></table></div>';
  }

  function sampleTeam(t, head, sheet, alerts, remind, also) {
    var r = roster(t.id), games = sGames(), n = games.length, last = games[n - 1];
    var forPts = 0, agPts = 0;
    games.forEach(function (g) { forPts += g.us; agPts += g.them; });
    var rows = r.map(function (p) { return { p: p, t: totals(p.id, games) }; });
    function tile(label, big, sub) { return '<div><span class="lbl">' + label + '</span><b>' + big + '</b><span>' + sub + '</span></div>'; }
    function lead(key, label) {
      var top = rows.slice().sort(function (a, b) { return b.t[key] / (b.t.gp || 1) - a.t[key] / (a.t.gp || 1); })[0];
      return '<a class="ld" href="player.html?id=' + top.p.id + '">' + face(top.p, 'hs--md') + '<span class="ld__tx"><span class="lbl">' + label + '</span><b>' + per(top.t[key], top.t.gp) + '</b><span>#' + esc(top.p.num) + ' ' + esc(top.p.name) + '</span></span></a>';
    }
    var real = t.games[0], up = S.upcoming[0];
    var next = real ? tile('Next game', shortDate(real[0]), clock(real[1]) + ', ' + esc(D.gyms[real[2]].short) + '. This one is real, from the club\'s team page.') :
      tile('Next event', shortDate(up.start), esc(up.name) + ', ' + esc(D.gyms[up.gym].short));
    var events = S.events.map(function (e) {
      var eg = games.filter(function (g) { return g.ev === e; }), gy = D.gyms[e.gym];
      return '<div class="ev"><div class="ev__h"><h3>' + esc(e.name) + '</h3><span>' + spanDate(eg[0].date, eg[eg.length - 1].date) + ', ' + esc(gy.short) + '</span><b>' + recordOf(eg) + '</b></div>' +
        eg.map(function (g) {
          return '<details class="gmr"><summary><span class="gmr__d">' + shortDate(g.date) + '</span><span class="gmr__o">' + esc(g.opp) + '<small>' + esc(g.round) + '</small></span><span class="gmr__s">' + result(g) + '</span><span class="gmr__more">Box score</span></summary>' + boxScore(g, r) + '</details>';
        }).join('') + '</div>';
    }).join('');
    return head +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<p class="sample"><b>Sample data.</b> This team is filled in with sample players and scores so you can see a full team page. Your real rosters and results drop in the same way.</p>' +
      '<p class="kick">Season so far ' + STAG + '</p><div class="kp">' +
      tile('Record', recordOf(games), n + ' games, fall and winter') +
      tile('Last result', result(last), esc(last.opp) + ', ' + shortDate(last.date)) +
      next +
      tile('Scoring', per(forPts, n), 'points a game. Gives up ' + per(agPts, n) + '.') +
      '</div>' +
      '<div class="tp" style="margin-top:26px"><div class="stack">' +
      pic('team', 'Team photo', 'Sample team photo for A-Money ' + t.name, 'A-Money ' + t.name + ', ' + S.grade + ' ' + gword(t).toLowerCase() + '.') +
      '<div><p class="kick">Leaders, per game ' + STAG + '</p><div class="lds">' + lead('pts', 'Points') + lead('reb', 'Rebounds') + lead('ast', 'Assists') + lead('stl', 'Steals') + '</div></div>' +
      '</div><div class="stack">' + sheet +
      '<p class="fine">The team sheet is real. It comes from the club\'s own team page.</p>' +
      '<div class="note"><h3>Sample coach note</h3><p>' + esc(S.note) + '</p><p class="fine">Sample text. No coach wrote this.</p></div>' +
      '</div></div></div></section>' +

      '<section class="sec sec--white"><div class="wrap"><p class="kick">Roster ' + STAG + '</p><h2>Players</h2><p class="lead">' + r.length + ' players, ' + esc(S.grade) + ', class of ' + esc(r[0].grad) + '. Tap a name for that player\'s page.</p>' +
      '<div class="scroll"><table class="st st--rost"><thead><tr><th><span class="sr">Photo</span></th><th>No.</th><th>Player</th><th>Pos.</th><th>Grade</th><th>Ht.</th><th>PPG</th><th>RPG</th><th>APG</th><th>SPG</th></tr></thead><tbody>' +
      rows.map(function (x) {
        var p = x.p, s = x.t;
        return '<tr><td><a href="player.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + face(p) + '</a></td><td>' + esc(p.num) + '</td><th scope="row"><a href="player.html?id=' + p.id + '">' + esc(p.name) + '</a></th><td>' + esc(p.pos) + '</td><td>' + esc(p.grade) + '</td><td>' + esc(p.ht) + '</td><td>' + per(s.pts, s.gp) + '</td><td>' + per(s.reb, s.gp) + '</td><td>' + per(s.ast, s.gp) + '</td><td>' + per(s.stl, s.gp) + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="fine swipe">Slide the table sideways to see every column.</p></div></section>' +

      '<section class="sec"><div class="wrap"><p class="kick">Schedule and results ' + STAG + '</p><h2>Results</h2><p class="lead">' + recordOf(games) + ' so far. Tap a game to open its box score.</p>' + events +
      '<h2 style="margin-top:1.6em">Coming up</h2><p class="kick">' + STAG + '</p><div class="scroll"><table class="st st--up"><thead><tr><th>When</th><th>Event</th><th>Where</th></tr></thead><tbody>' +
      S.upcoming.map(function (u) { var gy = D.gyms[u.gym]; return '<tr><td>' + spanDate(u.start, u.end) + ', ' + dt(u.start).getFullYear() + '</td><th scope="row">' + esc(u.name) + '<small>' + esc(u.what) + '</small></th><td>' + esc(gy.short) + ' ' + dirLink(gy, 'Map') + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="fine" style="margin-top:10px">' + esc(D.season.breakNote) + '</p></div></section>' +

      '<section class="sec sec--white"><div class="wrap"><p class="kick">Photos</p><h2>From the weekend</h2>' + strip() + '</div></section>' +

      '<section class="sec sec--tight"><div class="wrap cols2"><div class="stack">' + alerts + also + '</div><div>' + remind + '</div></div></section>';
  }

  function sampleBoard(list) {
    var games = sGames(), t = team(S.team);
    return '<p class="sample"><b>Sample data.</b> These ' + list.length + ' players are made up. They belong to the sample team, A-Money ' + esc(t.name) + ', and show how the board fills in. No real A-Money player is listed.</p>' +
      '<div class="pcs">' + list.map(function (p) {
        var s = totals(p.id, games);
        return '<a class="pc" href="player.html?id=' + p.id + '">' + face(p) + '<span><b>' + esc(p.name) + '</b><span>#' + esc(p.num) + ', ' + esc(POS[p.pos] || p.pos) + ', ' + esc(p.ht) + '</span><span>Class of ' + esc(p.grad) + '. ' + per(s.pts, s.gp) + ' points a game.</span></span></a>';
      }).join('') + '</div><div class="btns" style="margin-top:16px"><a class="btn" href="team.html?id=' + t.id + '">Open the ' + esc(t.name) + ' team page</a></div>';
  }

  /* Half court drawn in plain SVG. Each zone is tinted by how well the player shoots from it. */
  function court(l) {
    function tint(shape, m, a) { return '<' + shape + ' fill="#fbf7ee"/><' + shape + ' fill="#f26a1b" fill-opacity="' + (a ? (0.12 + 0.6 * m / a).toFixed(2) : '0.04') + '"/>'; }
    function lab(x, y, name, m, a) { return '<text x="' + x + '" y="' + y + '" class="court__k">' + name + '</text><text x="' + x + '" y="' + (y + 18) + '" class="court__v">' + pct(m, a) + '</text><text x="' + x + '" y="' + (y + 30) + '" class="court__n">' + m + ' of ' + a + '</text>'; }
    return '<svg class="court" viewBox="0 0 300 236" role="img" aria-label="Shot chart. Paint ' + l[0] + ' of ' + l[1] + ', midrange ' + l[2] + ' of ' + l[3] + ', threes ' + l[4] + ' of ' + l[5] + ', free throws ' + l[6] + ' of ' + l[7] + '.">' +
      tint('rect x="0" y="0" width="300" height="236"', l[4], l[5]) +
      tint('path d="M30 0V70A120 120 0 0 0 270 70V0Z"', l[2], l[3]) +
      tint('rect x="105" y="0" width="90" height="111"', l[0], l[1]) +
      '<g fill="none" stroke="#111312" stroke-width="2"><path d="M30 0V70A120 120 0 0 0 270 70V0"/><rect x="105" y="0" width="90" height="111"/><path d="M120 111A30 30 0 0 0 180 111"/><path d="M132 13H168"/></g>' +
      '<circle cx="150" cy="22" r="7" fill="none" stroke="#b8480a" stroke-width="2.5"/>' +
      '<rect x="1.5" y="1.5" width="297" height="233" fill="none" stroke="#111312" stroke-width="3"/>' +
      lab(150, 52, 'PAINT', l[0], l[1]) + lab(150, 150, 'MIDRANGE', l[2], l[3]) + lab(44, 196, 'THREES', l[4], l[5]) + lab(256, 196, 'FREE THROWS', l[6], l[7]) +
      '</svg>';
  }
  /* Points in every game, one bar a game. Orange for a win, black for a loss. */
  function ptsChart(pid, games) {
    var vals = games.map(function (g) { var l = lineOf(pid, g); return l ? ptsOf(l) : 0; }), max = Math.max.apply(null, vals.concat([10]));
    var bw = 20, gap = 8, W = games.length * (bw + gap) + gap;
    return '<svg class="pbg" viewBox="0 0 ' + W + ' 128" role="img" aria-label="Points in each game: ' + vals.join(', ') + '.">' +
      '<path d="M0 100.5H' + W + '" stroke="#111312" stroke-width="1"/>' +
      games.map(function (g, i) {
        var d = dt(g.date), h = Math.max(2, Math.round(vals[i] / max * 76)), x = gap + i * (bw + gap), mid = x + bw / 2;
        return '<rect x="' + x + '" y="' + (100 - h) + '" width="' + bw + '" height="' + h + '" fill="' + (won(g) ? '#f26a1b' : '#111312') + '"/>' +
          '<text x="' + mid + '" y="' + (95 - h) + '" class="pbg__v">' + vals[i] + '</text><text x="' + mid + '" y="113" class="pbg__d">' + (d.getMonth() + 1) + '/' + d.getDate() + '</text>';
      }).join('') + '</svg>';
  }

  function samplePlayer(p, t) {
    var games = sGames(), s = totals(p.id, games), l = s.l, r = roster(t.id), first = p.name.split(' ')[0];
    var log = games.filter(function (g) { return lineOf(p.id, g); }).slice(-6).reverse();
    var src = [['Paint', 2 * l[0]], ['Midrange', 2 * l[2]], ['Threes', 3 * l[4]], ['Free throws', l[6]]];
    function av(v, k) { return '<div><b>' + v + '</b><span>' + k + '</span></div>'; }
    var nextReal = t.games.map(function (x) { var gy = D.gyms[x[2]]; return '<tr><td>' + longDate(x[0]) + '</td><th scope="row">Game, ' + clock(x[1]) + '<small>Real, from the club\'s team page</small></th><td>' + esc(gy.short) + ' ' + dirLink(gy, 'Map') + '</td></tr>'; }).join('');
    var nextSample = S.upcoming.slice(0, 3).map(function (u) { var gy = D.gyms[u.gym]; return '<tr><td>' + spanDate(u.start, u.end) + ', ' + dt(u.start).getFullYear() + '</td><th scope="row">' + esc(u.name) + '<small>Sample event</small></th><td>' + esc(gy.short) + ' ' + dirLink(gy, 'Map') + '</td></tr>'; }).join('');
    document.title = p.name + ' | A-Money ' + t.name + ' | Sample player | A-Money Sportz';
    return pageHead('A-Money ' + esc(t.name) + ', ' + esc(S.grade), esc(p.name), '#' + esc(p.num) + ', ' + esc((POS[p.pos] || p.pos).toLowerCase()) + ', class of ' + esc(p.grad) + '.', ['team.html?id=' + t.id, esc(t.name)]) +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<p class="sample"><b>Sample player.</b> ' + esc(first) + ' is not a real A-Money player. The name, the photo and every number are made up to show a full player page. Your real players drop in the same way.</p>' +
      '<div class="pl"><div class="stack">' +
      '<div class="pl__id pl__id--pic">' + face(p, 'hs--xl') + '<div><div class="pl__num">#' + esc(p.num) + '</div><h2>' + esc(p.name) + '</h2><span class="stag stag--dk">Sample data</span></div>' +
      '<dl><dt>Position</dt><dd>' + esc(POS[p.pos] || p.pos) + '</dd><dt>Grade</dt><dd>' + esc(p.grade) + '</dd><dt>Class</dt><dd>' + esc(p.grad) + '</dd><dt>Height</dt><dd>' + esc(p.ht) + '</dd><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">A-Money ' + esc(t.name) + '</a></dd></dl></div>' +
      '<div class="panel"><h3 class="panel__h">About ' + esc(first) + '</h3><div class="panel__b"><p>' + esc(p.bio) + '</p><p class="fine">' + STAG + ' On a real page the coach or the family writes this.</p></div></div>' +
      '</div><div class="stack">' +

      '<div><p class="kick">Season averages, ' + s.gp + ' games ' + STAG + '</p><div class="av">' + av(per(s.pts, s.gp), 'Points') + av(per(s.reb, s.gp), 'Rebounds') + av(per(s.ast, s.gp), 'Assists') + av(per(s.stl, s.gp), 'Steals') + '</div>' +
      '<div class="av av--sm">' + av(pct(s.fgm, s.fga), 'Field goals') + av(pct(l[4], l[5]), 'Threes') + av(pct(l[6], l[7]), 'Free throws') + av(s.pts, 'Total points') + '</div></div>' +

      '<div class="panel"><h3 class="panel__h">Shot chart</h3><div class="panel__b"><p class="fine">' + STAG + ' Made and tried from each part of the floor, all ' + s.gp + ' games. A darker zone is a better percentage.</p>' + court(l) +
      '<h4 class="sub">Where the points come from</h4>' + src.map(function (x) { return '<div class="bar"><span>' + x[0] + '</span><i><u style="width:' + (s.pts ? Math.round(100 * x[1] / s.pts) : 0) + '%"></u></i><b>' + x[1] + ' pts</b></div>'; }).join('') + '</div></div>' +

      '<div><p class="kick">Game log, last ' + log.length + ' games ' + STAG + '</p><div class="scroll"><table class="st"><thead><tr><th>Date</th><th>Opponent</th><th>Result</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>FG</th><th>3PT</th><th>FT</th></tr></thead><tbody>' +
      log.map(function (g) { return '<tr><td>' + shortDate(g.date) + '</td><th scope="row">' + esc(g.opp) + '<small>' + esc(g.ev.name) + '</small></th><td class="st__res">' + result(g) + '</td>' + statLine(lineOf(p.id, g)) + '</tr>'; }).join('') +
      '</tbody></table></div><p class="fine swipe">Slide the table sideways to see every column.</p></div>' +

      '<div class="panel"><h3 class="panel__h">Points, game by game</h3><div class="panel__b"><p class="fine">' + STAG + ' All ' + s.gp + ' games, oldest first. Orange is a win, black is a loss.</p>' + ptsChart(p.id, games) + '</div></div>' +

      '<div><p class="kick">Photos</p>' + strip() + '</div>' +

      '<div><p class="kick">Where to watch ' + esc(first) + ' next</p><div class="scroll"><table class="st st--up"><thead><tr><th>When</th><th>What</th><th>Where</th></tr></thead><tbody>' + nextReal + nextSample + '</tbody></table></div></div>' +

      '<div class="panel"><h3 class="panel__h">Coaches: ask about this player</h3><div class="panel__b"><form class="frm" data-sample="This is a sample. On your real site this goes straight to the club."><div class="frm__g">' + field('r_name', 'Your name', 'text', 1) + field('r_school', 'School or program', 'text', 1) + field('r_email', 'Email', 'email', 1) + field('r_phone', 'Phone', 'tel') + '</div><button class="btn" type="submit">Send to the club</button>' + okBox() + '</form></div></div>' +

      '<div><p class="kick">Rest of the roster ' + STAG + '</p><div class="chips">' + r.filter(function (x) { return x.id !== p.id; }).map(function (x) { return '<a class="chip" href="player.html?id=' + x.id + '">#' + esc(x.num) + ' ' + esc(x.name) + '</a>'; }).join('') + '</div></div>' +
      '</div></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var boys = D.teams.filter(function (t) { return t.g === 'B'; }).length, girls = D.teams.length - boys;
    var gyms = Object.keys(D.gyms).filter(function (k) { return D.gyms[k].practice; }).length;
    var games = allGames();
    var first = games.length ? games[0].date : null;
    var soon = games.filter(function (g) { return g.date === first; }).slice(0, 6);
    var pics = D.gallery.slice(0, 8);
    return '<section class="hero"><div class="wrap hero__in"><div>' +
      '<img class="hero__logo" src="img/logo.png" width="969" height="464" alt="A-Money Sportz">' +
      '<p class="kick">Home of the A-Money All Starz</p>' +
      '<h1>AAU basketball in Whippany, <em>' + D.teams.length + ' teams deep.</em></h1>' +
      '<p class="hero__sub">Boys and girls teams, camps, lessons and birthday parties out of our own gym on Route 10. Running since ' + C.founded + ', founded and led by Coach Marc Adler.</p>' +
      '<div class="btns"><a class="btn" href="teams.html">Find your team</a><a class="btn btn--ink" href="tryouts.html">Tryouts</a></div></div>' +
      '<figure class="hero__pic"><img src="img/gym.jpg" width="1280" height="1248" alt="The A-Money Sportz gym floor in Whippany with the All Starz logo at center court"><figcaption>Our home floor. ' + esc(C.address) + '</figcaption></figure>' +
      '</div></section>' +
      '<section class="facts wood"><div><b>' + D.teams.length + '</b><span>teams this winter</span></div><div><b>' + D.coaches.length + '</b><span>coaches on staff</span></div><div><b>' + gyms + '</b><span>practice gyms</span></div><div><b>14</b><span>years running as Best of Whippany</span></div></section>' +

      '<section class="sec"><div class="wrap"><p class="kick">' + esc(D.season.name) + '</p><h2>Find your team</h2><p class="lead">Every team has its own page with the coach, the practice gym, practice times and this weekend\'s game.</p>' +
      '<div class="sides"><a class="side" href="teams.html?g=B"><span><b>Boys</b><span>' + boys + ' teams</span></span><i>See teams</i></a><a class="side side--g" href="teams.html?g=G"><span><b>Girls</b><span>' + girls + ' teams</span></span><i>See teams</i></a></div>' +
      '<form class="find" id="homeFind" action="teams.html" method="get"><label for="hq">Or type the team name</label><div class="find__row"><input id="hq" name="q" type="search" placeholder="Thunder, Liberty, Hot Shotz" autocomplete="off"><button class="btn btn--ink" type="submit">Find</button></div></form>' +
      showCard() +
      '</div></section>' +

      (soon.length ? '<section class="sec sec--ink"><div class="wrap"><p class="kick">On the floor next</p><h2>Games this weekend</h2>' + gamesByDay(soon) + '<div class="btns"><a class="btn" href="schedule.html">Full weekend schedule</a></div><p class="fine" style="margin-top:14px">' + games.length + ' games posted across ' + D.teams.length + ' teams. Read from the club\'s team pages on ' + C.asOf + '.</p></div></section>' : '') +

      '<section class="sec"><div class="wrap"><div class="notes">' +
      '<div class="note"><h3>Winter break</h3><p>' + esc(D.season.breakNote) + '</p></div>' +
      '<div class="note"><h3>' + esc(D.camps.holiday.name) + '</h3><p>' + D.camps.holiday.dates.length + ' mornings over the break, ' + D.camps.holiday.hours + ' at our Whippany gym. Registration is open.</p><a class="tlink" href="camps.html">Camp dates and prices</a></div>' +
      '</div></div></section>' +

      '<section class="sec sec--white"><div class="wrap"><p class="kick">What we run</p><h2>More than teams</h2><div class="rows">' +
      '<a class="row" href="teams.html"><b>AAU teams</b><span>Year round travel teams for boys and girls. Two practices a week, league games and tournaments.</span><i>Teams</i></a>' +
      '<a class="row" href="camps.html"><b>Camps</b><span>' + D.camps.summer.sessions.length + ' weeks of summer camp for ages 5 to 16, plus the holiday break skills camp.</span><i>Camps</i></a>' +
      '<a class="row" href="training.html"><b>Private lessons</b><span>One on one or small group work on shooting, handles, defense and speed.</span><i>Lessons</i></a>' +
      '<a class="row" href="parties.html"><b>Birthday parties</b><span>An hour in the gym with two coaches, then the party room. Two packages.</span><i>Parties</i></a>' +
      '<a class="row" href="players.html"><b>Recruiting board</b><span>A page for every rostered player that a high school or college coach can open.</span><i>Board</i></a>' +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="kick">From the club gallery</p><h2>All Starz</h2><div class="pg">' + pics.map(function (g) { return '<figure><img src="img/teams/g' + g[0] + '.jpg" width="335" height="335" alt="A-Money ' + esc(g[1]) + ' team photo" loading="lazy"><figcaption>' + esc(g[1]) + '</figcaption></figure>'; }).join('') + '</div><div class="btns" style="margin-top:18px"><a class="btn btn--line" href="photos.html">All photos</a></div></div></section>' +

      '<section class="sec sec--ink"><div class="wrap"><p class="kick">From our families</p><div class="qs">' + D.quotes.map(function (x) { return '<blockquote class="q"><p>' + esc(x.text) + '</p><cite>' + esc(x.who) + '</cite></blockquote>'; }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap split"><div><p class="kick">Still want to play this winter?</p><h2>Missed tryouts</h2><p class="lead">' + esc(D.season.openNote) + '</p><div class="btns"><a class="btn" href="register.html">Sign up online</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div>' +
      '<div><p class="kick">New here?</p><h2>How a season works</h2>' + ticks(D.tryouts.facts.slice(0, 3).map(function (f) { return f[0] + ': ' + f[1]; })) + '<a class="tlink" href="tryouts.html">Tryouts, cost and what is included</a></div></div></section>';
  };

  P.teams = function () {
    var gymKeys = Object.keys(D.gyms).filter(function (k) { return D.gyms[k].practice; });
    var coachIds = D.coaches.filter(function (c) { return teamsOf(c.id).length; });
    return pageHead(esc(D.season.name), 'Teams', D.teams.length + ' teams. Pick boys or girls, then narrow by name, gym, coach or practice night.') +
      '<div class="finder"><div class="wrap">' +
      '<div class="seg" role="group" aria-label="Boys or girls"><button type="button" data-g="" aria-pressed="true">All</button><button type="button" data-g="B" aria-pressed="false">Boys</button><button type="button" data-g="G" aria-pressed="false">Girls</button></div>' +
      '<div class="finder__more">' +
      '<div><label class="sr" for="fq">Team name</label><input id="fq" type="search" placeholder="Team name" autocomplete="off"></div>' +
      '<div><label class="sr" for="fgym">Practice gym</label><select id="fgym"><option value="">Any gym</option>' + gymKeys.map(function (k) { return '<option value="' + k + '">' + esc(D.gyms[k].name) + '</option>'; }).join('') + '</select></div>' +
      '<div><label class="sr" for="fday">Practice night</label><select id="fday"><option value="">Any night</option>' + DAYORDER.slice(0, 5).map(function (d) { return '<option>' + d + '</option>'; }).join('') + '</select></div>' +
      '<div class="opt3"><label class="sr" for="fcoach">Coach</label><select id="fcoach"><option value="">Any coach</option>' + coachIds.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
      '</div></div></div>' +
      '<section class="sec sec--tight"><div class="wrap">' + showCard() + '<p class="count" id="tcount" aria-live="polite"></p><div class="tgrid" id="tgrid"></div>' +
      '<p class="fine" style="margin-top:22px">The club does not post a grade next to each team name yet, so this sample cannot sort by grade. On the real site every team would carry its grade and you would pick it first.</p></div></section>';
  };
  function wireTeams() {
    var st = { g: q.get('g') === 'B' || q.get('g') === 'G' ? q.get('g') : '', q: q.get('q') || '', gym: D.gyms[q.get('gym')] ? q.get('gym') : '', day: '', coach: coach(q.get('coach')) ? q.get('coach') : '' };
    var grid = document.getElementById('tgrid'), count = document.getElementById('tcount');
    var fq = document.getElementById('fq'), fgym = document.getElementById('fgym'), fday = document.getElementById('fday'), fcoach = document.getElementById('fcoach');
    fq.value = st.q; fgym.value = st.gym; fcoach.value = st.coach;
    function draw() {
      var needle = st.q.trim().toLowerCase();
      var list = D.teams.filter(function (t) {
        return (!st.g || t.g === st.g) && (!needle || t.name.toLowerCase().indexOf(needle) > -1) && (!st.gym || t.gym === st.gym) && (!st.coach || t.coach === st.coach) &&
          (!st.day || t.practice.some(function (p) { return p[0] === st.day; }));
      }).sort(byName);
      document.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-g') === st.g)); });
      count.textContent = list.length + (st.g === 'B' ? ' boys' : st.g === 'G' ? ' girls' : '') + (list.length === 1 ? ' team' : ' teams');
      grid.innerHTML = list.length ? list.map(teamCard).join('') : '';
      if (!list.length) grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><h3>No team matches</h3><p>Clear a filter, or call ' + C.contact + ' at ' + C.phone + ' and he will point you to the right team.</p></div>';
    }
    document.querySelectorAll('.seg button').forEach(function (b) { b.addEventListener('click', function () { st.g = b.getAttribute('data-g'); draw(); }); });
    fq.addEventListener('input', function () { st.q = fq.value; draw(); });
    fgym.addEventListener('change', function () { st.gym = fgym.value; draw(); });
    fday.addEventListener('change', function () { st.day = fday.value; draw(); });
    fcoach.addEventListener('change', function () { st.coach = fcoach.value; draw(); });
    draw();
  }

  P.team = function () {
    var t = team(q.get('id'));
    if (!t) return pageHead('Teams', 'Team not found', 'That link does not match a team this season.', ['teams.html', 'all teams']) + '<section class="sec"><div class="wrap"><a class="btn" href="teams.html">See all teams</a></div></section>';
    document.title = 'A-Money ' + t.name + ' | ' + gword(t) + ' AAU basketball | A-Money Sportz';
    var c = coach(t.coach), g = D.gyms[t.gym], r = roster(t.id);
    var others = teamsOf(c.id).filter(function (x) { return x.id !== t.id; }).sort(byName);
    var games = t.games.map(function (x) { var gy = D.gyms[x[2]]; return '<b>' + longDate(x[0]) + ', ' + clock(x[1]) + '</b>' + esc(gy.name) + ', ' + esc(gy.addr) + '<br>' + dirLink(gy); }).join('<br>');
    var rost = r.length ?
      '<div class="rost rost--live"><div class="rost__head"><span>No.</span><span>Player</span><span>Class</span><span>Pos.</span></div>' + r.map(function (p) { return '<a class="rost__row" href="player.html?id=' + p.id + '"><span>' + esc(p.num || '') + '</span><b>' + esc(p.name) + '</b><span>' + esc(p.grad || '') + '</span><span>' + esc(p.pos || '') + '</span></a>'; }).join('') + '</div>' :
      '<div class="rost"><div class="rost__head"><span>No.</span><span>Player</span><span>Class</span><span>Pos.</span></div><div class="rost__msg"><h3>Roster posts here</h3><p>The club has not made this roster public, so no names are shown. When it is posted, each player is listed by number, name, graduation year and position, and each name opens that player\'s own page.</p><a class="tlink" href="player.html">See the player page layout</a></div></div>';
    var head = pageHead(gword(t) + ' team, ' + esc(D.season.name), 'A-Money ' + esc(t.name), 'Coach ' + esc(c.name) + '. Practices at ' + esc(g.short) + '.', ['teams.html?g=' + t.g, gword(t).toLowerCase() + ' teams']);
    var sheet = '<div class="panel"><h3 class="panel__h">Team sheet</h3><dl class="dl">' +
      '<div><dt>Coach</dt><dd><b>' + esc(c.name) + '</b><a href="coaches.html#' + c.id + '">About Coach ' + esc(c.name.split(' ')[0]) + '</a></dd></div>' +
      '<div><dt>Practice gym</dt><dd><b>' + esc(g.name) + '</b>' + esc(g.addr) + '<br>' + dirLink(g) + '</dd></div>' +
      '<div><dt>Practices</dt><dd>' + practiceLines(t).map(function (l) { return '<b>' + l + '</b>'; }).join('') + '</dd></div>' +
      '<div><dt>Next ' + (t.games.length === 1 ? 'game' : 'games') + '</dt><dd>' + (games || 'No game is posted for this team right now. Check back, or ask your coach.') + '</dd></div>' +
      '<div><dt>Break</dt><dd>' + esc(D.season.breakNote) + '</dd></div>' +
      '</dl></div>';
    var alerts = '<div class="panel"><h3 class="panel__h">Team alerts</h3><div class="panel__b"><p>Get an email when this team\'s practice, game or tournament changes.</p><form class="inline" data-sample="This is a sample. On your real site this adds you to the ' + esc(t.name) + ' alert list."><div><label class="sr" for="al">Your email</label><input id="al" type="email" required placeholder="Your email" autocomplete="off"></div><button class="btn btn--ink" type="submit">Get alerts</button>' + okBox() + '</form></div></div>';
    var remind = '<div class="panel"><h3 class="panel__h">Every practice and game</h3><div class="panel__b">' + ticks(D.reminders) + '<p class="fine">Questions about this team? Call ' + C.contact + ' at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p></div></div>';
    var also = others.length ? '<div><p class="kick">Also coached by ' + esc(c.name) + '</p><div class="chips">' + others.map(function (x) { return '<a class="chip" href="team.html?id=' + x.id + '">' + esc(x.name) + '</a>'; }).join('') + '</div></div>' : '';
    if (isSample(t)) return sampleTeam(t, head, sheet, alerts, remind, also);
    return head +
      '<section class="sec sec--tight"><div class="wrap tp"><div class="stack">' + sheet +
      '<div><p class="kick">Roster</p><h2>Players</h2>' + rost + '</div>' +
      '</div><div class="stack">' +
      (t.photo ? '<figure class="tphoto"><img src="img/teams/g' + t.photo + '.jpg" width="335" height="335" alt="A-Money ' + esc(t.name) + ' team photo"><figcaption>A-Money ' + esc(t.name) + ', from the club gallery.</figcaption></figure>' : '') +
      alerts + remind + also +
      '</div></div></section>';
  };

  P.players = function () {
    var samp = D.players.filter(function (p) { return p.sample; }), list = D.players.filter(function (p) { return !p.sample; }).sort(byName);
    var board = samp.length && !list.length ? sampleBoard(samp) : list.length ?
      '<div class="rost rost--live"><div class="rost__head"><span>No.</span><span>Player</span><span>Class</span><span>Pos.</span></div>' + list.map(function (p) { return '<a class="rost__row" href="player.html?id=' + p.id + '"><span>' + esc(p.num || '') + '</span><b>' + esc(p.name) + '</b><span>' + esc(p.grad || '') + '</span><span>' + esc(p.pos || '') + '</span></a>'; }).join('') + '</div>' :
      '<div class="empty"><h3>No rosters are public yet</h3><p>A-Money does not publish its rosters today, and we did not find them in any public event directory. So this board is empty on purpose. No player here is made up.</p><p><a class="btn" href="player.html">See the player page layout</a></p></div>';
    return pageHead('For high school and college coaches', 'Recruiting board', 'One page per player, built to be opened from a phone on the baseline.') +
      '<section class="sec"><div class="wrap split"><div><p class="kick">The board</p><h2>Players</h2>' + board + '</div>' +
      '<div><p class="kick">How it works</p><h2>What goes on a player page</h2>' + ticks(['Photo, jersey number, name, graduation year and position', 'The A-Money team, one tap away', 'Season averages, a game log and a shot chart, when the team keeps stats', 'Game photos, added by the club', 'A way for a coach to reach the club about that player']) +
      '<p>No school, no town, no birthday and no family contact details are shown.</p>' +
      '<p>A parent has to say yes before a player\'s page goes up. Until then the team page says "Roster posts here".</p>' +
      '<div class="btns"><a class="btn btn--line" href="teams.html">Browse teams</a></div></div></div></section>' +
      callBand('Coaches, ask about a player', 'Tell ' + C.contact + ' which team and grade you are watching and he will put you in touch.');
  };

  P.player = function () {
    var p = player(q.get('id')), t = p ? team(p.team) : null, c = t ? coach(t.coach) : null;
    if (p && p.sample) return samplePlayer(p, t);
    var dash = 'Not posted';
    var meas = ['Height', 'Wingspan', 'Standing reach', 'Vertical', 'Lane agility', 'Sprint'];
    if (p) document.title = p.name + ' | A-Money ' + t.name + ' | A-Money Sportz';
    return pageHead(p ? 'A-Money ' + esc(t.name) : 'Recruiting', p ? esc(p.name) : 'Player page layout', p ? '' : 'This is the empty layout. It does not show a real player.', p ? ['team.html?id=' + t.id, esc(t.name)] : ['players.html', 'the recruiting board']) +
      '<section class="sec sec--tight"><div class="wrap">' + (p ? '' : '<span class="flag">Layout preview. No real player is shown.</span>' + (S ? '<p><a class="tlink" href="player.html?id=' + roster(S.team)[0].id + '">See this page filled in with a sample player</a></p>' : '')) + '<div class="pl">' +
      '<div class="pl__id"><div class="pl__num">#' + (p ? esc(p.num || '') : '00') + '</div><h2>' + (p ? esc(p.name) : 'Player name') + '</h2>' +
      '<dl><dt>Class</dt><dd>' + (p && p.grad ? esc(p.grad) : 'Graduation year') + '</dd><dt>Position</dt><dd>' + (p && p.pos ? esc(p.pos) : 'Position') + '</dd><dt>Team</dt><dd>' + (p ? '<a href="team.html?id=' + t.id + '">A-Money ' + esc(t.name) + '</a>' : 'A-Money team name') + '</dd><dt>Coach</dt><dd>' + (p ? '<a href="coaches.html#' + c.id + '">' + esc(c.name) + '</a>' : 'Team coach') + '</dd></dl></div>' +
      '<div><div class="slot slot--video"><div><h3>Highlight video</h3><p>The family adds a link and the video plays here. Empty until they do.</p></div></div>' +
      '<div class="slot"><h3>Measurables</h3><p>Entered by the coach. Nothing is filled in until it is measured.</p><div class="meas">' + meas.map(function (m) { return '<div><span>' + m + '</span><b>' + dash + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="slot"><h3>Schedule</h3><p>This player\'s next games come straight from the team page, so a coach knows where to watch.</p></div>' +
      '<div class="panel"><h3 class="panel__h">Coaches: ask about this player</h3><div class="panel__b"><form class="frm" data-sample="This is a sample. On your real site this goes straight to the club."><div class="frm__g">' + field('r_name', 'Your name', 'text', 1) + field('r_school', 'School or program', 'text', 1) + field('r_email', 'Email', 'email', 1) + field('r_phone', 'Phone', 'tel') + '</div><button class="btn" type="submit">Send to the club</button>' + okBox() + '</form></div></div>' +
      '</div></div></div></section>';
  };

  P.coaches = function () {
    return pageHead('The staff', 'Coaches', D.coaches.length + ' coaches, led by founder Marc Adler.') +
      '<section class="sec"><div class="wrap">' + D.coaches.map(function (c) {
        var ts = teamsOf(c.id).sort(byName);
        return '<article class="coach" id="' + c.id + '"><div><h2>' + esc(c.name) + '</h2><p class="coach__role">' + esc(c.role) + '</p></div><div>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
          (ts.length ? '<p class="lbl">' + esc(D.season.name) + ' teams</p><div class="chips">' + ts.map(function (t) { return '<a class="chip" href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</div>' : '') + '</div></article>';
      }).join('') + '</div></section>' + callBand('Want to play for one of them?', D.season.openNote);
  };

  P.about = function () {
    return pageHead('Since ' + C.founded, 'About A-Money', 'A family program that grew by word of mouth.') +
      '<section class="sec"><div class="wrap split split--wide"><div><p class="kick">The story</p><h2>Two teams and 17 kids</h2>' +
      '<p class="lead">That is how A-Money Sportz started in ' + C.founded + '. This winter the club runs ' + D.teams.length + ' boys and girls teams out of Whippany, Parsippany and West Orange.</p>' +
      '<p>The name comes from Marc Adler\'s playing days. A coach who liked his jump shot started calling him "Money". The A from Adler got added later, and the nickname stuck.</p>' +
      '<p>Coach Marc coaches the way he played: full court pressure, quick points off steals, and everybody involved. He calls the club a family atmosphere where everybody is involved.</p>' +
      '<h3 style="margin-top:1.4em">What we believe</h3>' + ticks(['A higher level of athletics for every age, in a safe and fun place', 'Each player improves through individual instruction inside a group', 'Sportsmanship and life skills matter as much as the score', 'A balance of teaching, fun, supervision and guidance', 'Kids are motivated by positive reinforcement']) +
      '<div class="btns"><a class="btn" href="coaches.html">Meet the coaches</a><a class="btn btn--line" href="gyms.html">See the gym</a></div></div>' +
      '<div><figure class="shot shot--plain"><img src="img/best-of-whippany.jpg" width="300" height="369" alt="2025 Best of Whippany award for Amoney Sportz, Recreation, Sports, Basketball" loading="lazy"><figcaption>Best of Whippany, 2025. Recreation, Sports, Basketball.</figcaption></figure>' +
      '<p style="margin-top:14px"><b>14 years in a row.</b> The Whippany Award Program has picked A-Money Sportz every year since 2012, and the club now qualifies for the Whippany Business Hall of Fame.</p></div></div></section>' +
      '<section class="sec sec--ink"><div class="wrap"><p class="kick">From our families</p><div class="qs">' + D.quotes.map(function (x) { return '<blockquote class="q"><p>' + esc(x.text) + '</p><cite>' + esc(x.who) + '</cite></blockquote>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><p class="kick">Year round</p><h2>What the club runs</h2><div class="rows">' +
      '<a class="row" href="teams.html"><b>AAU teams</b><span>Winter, spring and fall seasons for boys and girls.</span><i>Teams</i></a>' +
      '<a class="row" href="camps.html"><b>Camps</b><span>Summer and holiday break camps at the Whippany gym.</span><i>Camps</i></a>' +
      '<a class="row" href="training.html"><b>Lessons</b><span>Private and small group training.</span><i>Lessons</i></a>' +
      '<a class="row" href="parties.html"><b>Parties</b><span>Birthday parties run by A-Money coaches.</span><i>Parties</i></a></div></div></section>';
  };

  P.tryouts = function () {
    var T = D.tryouts;
    function block(s) {
      function rows(a) { return a.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join(''); }
      return '<div><h3>' + s.season + '</h3><p>Main tryout: <b>' + s.main + '</b>. Season ran ' + s.runs + '.</p><table class="tbl"><tr><th>Boys, by grade</th><th>Time</th></tr>' + rows(s.boys) + '</table><table class="tbl" style="margin-top:12px"><tr><th>Girls, by grade</th><th>Time</th></tr>' + rows(s.girls) + '</table><p class="fine" style="margin-top:10px">Makeup tryouts, any hour between 4:00 and 8:00 PM: ' + s.makeups.join(', ') + '.</p></div>';
    }
    return pageHead('Boys and girls, K through 12', 'Tryouts', 'How to get on an A-Money team, what it costs and what the cost covers.') +
      '<section class="sec"><div class="wrap"><div class="notes"><div class="note"><h3>' + esc(D.season.name) + ' is under way</h3><p>' + esc(D.season.openNote) + '</p><a class="tlink" href="' + tel(C.phone) + '">' + C.phone + '</a></div>' +
      '<div class="note"><h3>Spring 2027</h3><p>Spring tryout dates are not posted yet. Sign up online now and the club will send them to you as soon as they are set.</p><a class="tlink" href="register.html">Sign up online</a></div></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap cols2"><div><p class="kick">The season</p><h2>How it works</h2><dl class="dl panel">' + T.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div><p class="kick">Cost</p><h2>' + esc(T.cost.split(',')[0]) + '</h2><p>Plus an $85 uniform fee for new players. There is also a ' + esc(T.fee.split(' (')[0]) + '.</p><h3>Tuition includes</h3>' + ticks(T.includes) + '<p class="fine">Prices are from the club\'s Fall 2026 tryout flyer.</p></div></div></section>' +
      '<section class="sec"><div class="wrap cols2"><div><p class="kick">Tryout day</p><h2>What to bring</h2>' + ticks(T.bring) +
      '<p>The club asks every family to tell Coach Marc before tryouts that they are coming. The online form does that for you and replaces the paper form.</p><div class="btns"><a class="btn" href="register.html">Sign up online</a></div></div>' +
      '<div><p class="kick">Good to know</p><h2>Refunds</h2><p>The club does not give refunds for teams, clinics or camps, including when a practice day or time does not work for your family, or for time missed because of illness or injury. If the state orders the gym closed and the season cannot be finished, a prorated credit is offered.</p><p class="fine">This is a plain summary. Ask the club for its full policy.</p></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap"><p class="kick">For reference</p><h2>How the last two tryouts ran</h2><p class="lead">These dates have passed. They show the usual format: one Sunday, split by grade, with three makeup evenings.</p><div class="cols2">' + T.past.map(block).join('') + '</div></div></section>' +
      callBand('Not sure which team fits?', 'Call ' + C.contact + '. Tell him your player\'s grade and experience and he will place them.');
  };

  P.register = function () {
    var progs = ['AAU team tryout', 'Join a team this winter', 'Holiday Break Skills Camp', 'Summer camp 2027', 'Private or group lessons', 'Birthday party'];
    var pre = { camp: progs[2], summer: progs[3], lessons: progs[4], party: progs[5], winter: progs[1] }[q.get('p')] || '';
    var grades = ['Kindergarten', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
    return pageHead('Replaces the paper form', 'Sign up online', 'The same questions as the club\'s registration form, filled in from your phone in about two minutes.', ['tryouts.html', 'tryouts']) +
      '<section class="sec sec--tight"><div class="wrap" style="max-width:820px"><p class="sample"><b>Sample form.</b> It sends nothing and saves nothing. It asks for no payment details.</p>' +
      '<form class="frm" id="regForm" data-sample="This is a sample. On your real site this goes straight to the club." novalidate>' +
      '<fieldset><legend>What is this for?</legend>' + select('f_prog', 'Program', progs, 1, pre) + '</fieldset>' +
      '<fieldset><legend>Player</legend><div class="frm__g">' + field('f_child', 'Player\'s full name', 'text', 1, ' autocomplete="off"') + field('f_dob', 'Date of birth', 'date', 1) + select('f_gender', 'Boys or girls team', ['Boys', 'Girls'], 1) + select('f_grade', 'Grade', grades, 1) + field('f_jersey', 'Jersey number, returning players only', 'text', 0, ' inputmode="numeric" maxlength="3" autocomplete="off"') + '</div>' + area('f_exp', 'Playing experience') + area('f_req', 'Special requests') + '</fieldset>' +
      '<fieldset><legend>Parent or guardian</legend><div class="frm__g">' + field('f_pfirst', 'First name', 'text', 1, ' autocomplete="off"') + field('f_plast', 'Last name', 'text', 1, ' autocomplete="off"') + field('f_cell', 'Cell phone', 'tel', 1, ' autocomplete="off"') + field('f_email', 'Email', 'email', 1, ' autocomplete="off"') + field('f_addr', 'Street address', 'text', 0, ' autocomplete="off"') + field('f_city', 'City, state and zip', 'text', 0, ' autocomplete="off"') + field('f_emerg', 'Emergency contact name and phone', 'text', 1, ' autocomplete="off"') + '</div></fieldset>' +
      '<fieldset><legend>Release</legend><label class="chk"><input type="checkbox" id="f_ok" required><span>I authorize the agents of A-Money Sportz to act for me according to their best judgment in any emergency requiring medical attention. I release A-Money Sportz and its employees from liability arising out of my child\'s participation in the program.</span></label></fieldset>' +
      '<button class="btn" type="submit">Send sign up</button>' + okBox() +
      '<p class="fine">For a team tryout the club also asks for a copy of the player\'s birth certificate and the tryout fee, both brought in person.</p></form></div></section>';
  };

  P.schedule = function () {
    var games = allGames(), noGame = D.teams.filter(function (t) { return !t.games.length; }).sort(byName);
    var gymKeys = []; games.forEach(function (g) { if (gymKeys.indexOf(g.gym) < 0) gymKeys.push(g.gym); });
    return pageHead(esc(D.season.name), 'Schedule', games.length + ' games this weekend, as posted on each team page on ' + C.asOf + '.') +
      '<div class="finder"><div class="wrap"><div class="seg" role="group" aria-label="Boys or girls"><button type="button" data-g="" aria-pressed="true">All</button><button type="button" data-g="B" aria-pressed="false">Boys</button><button type="button" data-g="G" aria-pressed="false">Girls</button></div>' +
      '<div class="finder__more" style="grid-template-columns:1fr 1fr"><div style="grid-column:auto"><label class="sr" for="sq">Team name</label><input id="sq" type="search" placeholder="Team name" autocomplete="off"></div><div><label class="sr" for="sgym">Gym</label><select id="sgym"><option value="">Any gym</option>' + gymKeys.map(function (k) { return '<option value="' + k + '">' + esc(D.gyms[k].name) + '</option>'; }).join('') + '</select></div></div></div></div>' +
      '<section class="sec sec--tight"><div class="wrap"><p class="count" id="scount" aria-live="polite"></p><div id="slist"></div>' +
      (noGame.length ? '<p>No game posted this weekend: ' + noGame.map(function (t) { return '<a class="tlink" href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join(', ') + '.</p>' : '') +
      '</div></section>' +
      '<section class="sec sec--white"><div class="wrap"><p class="kick">Dates to know</p><h2>Coming up</h2><table class="tbl"><tr><th>When</th><th>What</th></tr>' +
      '<tr><td>December 23 to January 3</td><td>Winter break. No practices or games.</td></tr>' +
      '<tr><td>' + D.camps.holiday.dates.join(', ') + '</td><td>' + esc(D.camps.holiday.name) + ', ' + D.camps.holiday.hours + '</td></tr>' +
      '<tr><td>June 14 to August 27, 2027</td><td>Summer camp, ' + D.camps.summer.sessions.length + ' one week sessions</td></tr>' +
      '</table><div class="btns" style="margin-top:16px"><a class="btn btn--line" href="camps.html">Camp details</a><a class="btn btn--line" href="gyms.html">Gyms and directions</a></div></div></section>';
  };
  function wireSchedule() {
    var st = { g: '', q: '', gym: '' }, games = allGames();
    var list = document.getElementById('slist'), count = document.getElementById('scount'), sq = document.getElementById('sq'), sgym = document.getElementById('sgym');
    function draw() {
      var needle = st.q.trim().toLowerCase();
      var f = games.filter(function (g) { return (!st.g || g.team.g === st.g) && (!needle || g.team.name.toLowerCase().indexOf(needle) > -1) && (!st.gym || g.gym === st.gym); });
      document.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-g') === st.g)); });
      count.textContent = f.length + (f.length === 1 ? ' game' : ' games');
      list.innerHTML = f.length ? gamesByDay(f) : '<div class="empty" style="margin-bottom:22px"><h3>No games match</h3><p>Clear a filter to see the whole weekend.</p></div>';
    }
    document.querySelectorAll('.seg button').forEach(function (b) { b.addEventListener('click', function () { st.g = b.getAttribute('data-g'); draw(); }); });
    sq.addEventListener('input', function () { st.q = sq.value; draw(); });
    sgym.addEventListener('change', function () { st.gym = sgym.value; draw(); });
    draw();
  }

  P.camps = function () {
    var S = D.camps.summer, H = D.camps.holiday;
    return pageHead('Boys and girls', 'Camps', 'Holiday break skills camp now, ' + S.sessions.length + ' weeks of summer camp in 2027. All at our Whippany gym.') +
      '<section class="sec"><div class="wrap cols2"><div><p class="kick">Registration open</p><h2>' + esc(H.name) + '</h2><p class="lead">' + H.hours + ' at A-Money Sportz, ' + esc(C.address) + '.</p>' +
      '<h3>Dates</h3><div class="chips" style="margin-bottom:18px">' + H.dates.map(function (d) { return '<span class="chip" style="pointer-events:none">' + d + '</span>'; }).join('') + '</div>' +
      '<div class="btns"><a class="btn" href="register.html?p=camp">Sign up online</a></div></div>' +
      '<div><table class="tbl"><tr><th>Come for</th><th>Price</th></tr>' + H.prices.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td></tr>'; }).join('') + '</table></div></div></section>' +

      '<section class="sec sec--white"><div class="wrap"><p class="kick">Summer 2027</p><h2>Summer camp</h2><p class="lead">' + esc(S.ages) + '. ' + S.hours + ', Monday to Friday. Skills stations every morning, then a morning game and an afternoon game for every camper. Campers are grouped by age and ability and every camper gets equal playing time.</p>' +
      '<div class="cols2"><div><table class="tbl"><tr><th>Session</th><th>Week</th></tr>' + S.sessions.map(function (s) { return '<tr><td>' + s[0] + (s[2] ? '<span class="badge">' + s[2] + '</span>' : '') + '</td><td>' + s[1] + '</td></tr>'; }).join('') + '</table></div>' +
      '<div><table class="tbl"><tr><th>How many weeks</th><th>Price</th></tr>' + S.prices.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td></tr>'; }).join('') + '</table></div></div>' +
      '<div class="btns" style="margin-top:20px"><a class="btn" href="register.html?p=summer">Sign up online</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>' +

      '<section class="sec"><div class="wrap cols2"><div><p class="kick">Summer camp</p><h2>A typical day</h2><ul class="tl">' + S.day.map(function (d) { return '<li><b>' + d[0] + '</b><span>' + esc(d[1]) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div><p class="kick">Summer camp</p><h2>Good to know</h2>' + ticks(S.extras) + '<figure class="shot" style="margin-top:18px"><img src="img/gym.jpg" width="1280" height="1248" alt="The A-Money Sportz gym in Whippany" loading="lazy"><figcaption>Camp runs on our home floor in Whippany.</figcaption></figure></div></div></section>';
  };

  P.training = function () {
    var L = D.lessons;
    return pageHead('All ages and abilities', 'Private lessons', 'Just starting out or already advanced, the work is built around your player\'s goals.') +
      '<section class="sec"><div class="wrap cols2"><div><p class="kick">What we work on</p><h2>The lesson</h2>' + ticks(L.skills) +
      '<p>Lessons are run by Coach Marc and the A-Money staff. To reserve a spot, call or email Coach Marc, or send the online form.</p>' +
      '<div class="btns"><a class="btn" href="register.html?p=lessons">Ask for a lesson</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div>' +
      '<div><p class="kick">Price</p><h2>By the hour</h2><table class="tbl"><tr><th>Lesson</th><th>Price</th></tr>' + L.prices.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td></tr>'; }).join('') + '</table>' +
      '<p class="fine" style="margin-top:12px">Prices are from the club\'s Private Lessons page.</p></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap"><p class="kick">Who you work with</p><h2>Coaches who give lessons</h2><div class="chips">' + ['marc-adler', 'mike-lambusta', 'adam-ouidad', 'tessa-lozner'].map(function (id) { var c = coach(id); return '<a class="chip" href="coaches.html#' + id + '">' + esc(c.name) + '</a>'; }).join('') + '</div><p class="fine" style="margin-top:12px">These four are named for lessons or training on the club\'s Coaches page. Ask Coach Marc who is the best fit.</p></div></section>';
  };

  P.parties = function () {
    var B = D.parties;
    return pageHead('At the Whippany gym', 'Birthday parties', 'Celebrate like an A-Money All Star. Two coaches run the games, you bring the cake.') +
      '<section class="sec"><div class="wrap"><p class="kick">Pick your games</p><div class="chips" style="margin-bottom:26px">' + B.sports.map(function (s) { return '<span class="chip" style="pointer-events:none">' + s + '</span>'; }).join('') + '</div>' +
      '<div class="cols2">' + B.packages.map(function (p) { return '<div class="pk"><div class="pk__h"><h3>' + esc(p.name) + '</h3><b>' + p.price + '</b></div>' + ticks(p.items) + '</div>'; }).join('') + '</div>' +
      '<p style="margin-top:20px">New: the A-Money arcade room. Ask for details when you book.</p>' +
      '<div class="btns"><a class="btn" href="register.html?p=party">Ask about a date</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap split"><div><p class="kick">The flyer</p><h2>Share it with the other parents</h2><p>This is the club\'s own party flyer, shown whole.</p></div><figure class="shot"><img src="img/birthday-flyer.jpg" width="900" height="1344" alt="A-Money Sportz birthday party flyer with the Hot Shotz and MVP packages" loading="lazy"></figure></div></section>';
  };

  P.gyms = function () {
    var H = D.gyms.home;
    function n(k) { return D.teams.filter(function (t) { return t.gym === k; }).length; }
    var pr = ['pal', 'jcc'], gm = ['hh', 'gsb', 'wayne', 'oak'];
    return pageHead('Where we play', 'Gyms and directions', 'Our own floor in Whippany, two more practice gyms, and the places we play games.') +
      '<section class="sec"><div class="wrap split"><div><p class="kick">Home gym</p><h2>A-Money Sportz, Whippany</h2><p class="lead">' + esc(H.addr) + '</p><p>' + n('home') + ' teams practice here this winter. Fully air conditioned.</p>' +
      '<div class="btns" style="margin-bottom:22px"><a class="btn" href="' + maps(H) + '" target="_blank" rel="noopener">Open in Maps</a><a class="btn btn--line" href="teams.html?gym=home">Teams that practice here</a></div>' +
      '<h3>Getting here</h3><dl class="dl panel">' + D.directions.map(function (d) { return '<div><dt>' + d[0] + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl><p style="margin-top:14px">' + esc(D.arrive) + '</p></div>' +
      '<figure class="shot"><img src="img/gym.jpg" width="1280" height="1248" alt="The A-Money Sportz gym floor with the All Starz logo at center court" loading="lazy"><figcaption>The home floor, seen from the track above.</figcaption></figure></div></section>' +
      '<section class="sec sec--white"><div class="wrap cols2"><div><p class="kick">Practice gyms</p><h2>Also home</h2>' + pr.map(function (k) { var g = D.gyms[k]; return '<div class="gymrow"><b>' + esc(g.name) + '</b><span>' + esc(g.addr) + '</span><span>' + n(k) + ' teams practice here.</span><div>' + dirLink(g) + '<a href="teams.html?gym=' + k + '">See the teams</a></div></div>'; }).join('') + '</div>' +
      '<div><p class="kick">Game sites</p><h2>On the road</h2>' + gm.map(function (k) { var g = D.gyms[k]; return '<div class="gymrow"><b>' + esc(g.name) + '</b><span>' + esc(g.addr) + '</span><div>' + dirLink(g) + '</div></div>'; }).join('') + '<p class="fine">Game sites are the ones named on team pages this month.</p></div></div></section>';
  };

  P.photos = function () {
    return pageHead('From the club gallery', 'Photos', 'Team pictures and banners, shown whole.') +
      '<section class="sec"><div class="wrap"><div class="pg">' + D.gallery.map(function (g) { return '<figure><img src="img/teams/g' + g[0] + '.jpg" width="335" height="335" alt="A-Money ' + esc(g[1]) + '" loading="lazy"><figcaption>' + esc(g[1]) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<p class="fine" style="margin-top:20px">Every picture here comes from the gallery on the club\'s own home page. Some show teams from earlier seasons.</p></div></section>';
  };

  P.contact = function () {
    return pageHead('We answer the phone', 'Contact', 'Coach Marc runs the club and is the fastest way to an answer.') +
      '<section class="sec sec--ink"><div class="wrap cols2"><div><p class="kick">' + C.contact + ', founder</p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a><p><a class="tlink" href="mailto:' + C.email + '">' + C.email + '</a></p><p>' + esc(C.address) + '<br><a class="tlink" href="gyms.html">Directions</a></p><p><a class="tlink" href="' + C.facebook + '" target="_blank" rel="noopener">A-Money Sportz on Facebook</a></p></div>' +
      '<div><p class="kick">Quick answers</p>' + ticks(['Tryouts and joining a team: call or use the online sign up', 'Your team\'s practice or game: open your team page', 'Missing a practice or game: tell your coach', 'Camps, lessons and parties: call or email Coach Marc']) + '<div class="btns"><a class="btn" href="teams.html">Find your team</a><a class="btn btn--line" href="register.html">Sign up online</a></div></div></div></section>' +
      '<section class="sec"><div class="wrap" style="max-width:820px"><p class="kick">Or write to us</p><h2>Send a message</h2><p class="sample"><b>Sample form.</b> It sends nothing and saves nothing.</p>' +
      '<form class="frm" data-sample="This is a sample. On your real site this goes straight to the club."><div class="frm__g">' + field('c_name', 'Your name', 'text', 1, ' autocomplete="off"') + field('c_email', 'Email', 'email', 1, ' autocomplete="off"') + field('c_phone', 'Phone', 'tel', 0, ' autocomplete="off"') + select('c_about', 'About', ['Joining a team', 'Camps', 'Lessons', 'Birthday party', 'Something else'], 1) + '</div><div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="5" required></textarea></div><button class="btn" type="submit">Send message</button>' + okBox() + '</form></div></section>';
  };

  var body = P[page] ? P[page]() : pageHead('A-Money Sportz', 'Page not found', '') + '<section class="sec"><div class="wrap"><a class="btn" href="index.html">Home</a></div></section>';
  app.innerHTML = header() + '<main>' + body + '</main>' + footer();
  if (page === 'teams') wireTeams();
  if (page === 'schedule') wireSchedule();

  /* Menu */
  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* Sample forms: nothing is sent and nothing is stored. The form is cleared after the message shows. */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.id === 'homeFind') return;
    e.preventDefault();
    var msg = f.getAttribute('data-sample');
    if (!msg) return;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    var ok = f.querySelector('.ok');
    f.reset();
    if (ok) { ok.textContent = msg; ok.hidden = false; ok.scrollIntoView({ block: 'nearest' }); }
  });

  /* Jump to a coach when the link carries a hash (the page is drawn after load). */
  if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
