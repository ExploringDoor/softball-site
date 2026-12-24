/* Erie Outlaws sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.EOB, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function niceDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function init(n) { return n.replace(/[^A-Za-z. ]/g, '').split(/[ .]+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function photo(id) { return D.photos.filter(function (p) { return p[0] === id; })[0]; }
  function tname(t) { return (t.sport === 'softball' ? 'Softball ' : '') + t.name; }
  /* Picture box that keeps its shape: the image fills it absolutely. Tap opens the whole photo. */
  function pic(id, cls) { var p = photo(id); return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + p[1] + '/' + p[2] + '" data-full="img/photos/' + p[0] + '.webp" data-cap="' + esc(p[3]) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(p[3]) + '"><img src="img/photos/' + p[0] + '.webp" alt="' + esc(p[3]) + '" loading="lazy"></div>'; }
  function plate(t, sub, tag) { return '<div class="plate-wrap"><' + (tag || 'h2') + ' class="plate"><span>' + t + '</span></' + (tag || 'h2') + '>' + (sub ? '<p class="plate-sub">' + sub + '</p>' : '') + '</div>'; }
  function stitch() { return '<div class="stitch" aria-hidden="true"></div>'; }
  function pagehead(kicker, title, lede) { return '<section class="phead"><div class="wrap"><p class="kicker">' + kicker + '</p><h1>' + title + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>' + stitch() + '</section>'; }
  function avatar(name, photoFile, cls) { return photoFile ? '<div class="av ' + (cls || '') + '"><img src="img/alumni/' + photoFile + '.webp" alt="' + esc(name) + '" loading="lazy"></div>' : '<div class="av init ' + (cls || '') + '" aria-hidden="true"><b>' + init(name) + '</b></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['news.html', 'News'], ['photos.html', 'Photos'], ['coaches.html', 'About'], ['contact.html', 'Contact']];
  var MORE = [['fields.html', 'Field'], ['sponsors.html', 'Sponsors'], ['register.html', 'Register']];
  var ACTIVE = { team: 'teams.html', player: 'players.html', fields: 'coaches.html', sponsors: 'coaches.html' };

  function header() {
    var cur = ACTIVE[page] || (page === 'home' ? '' : page + '.html');
    var links = NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    var more = MORE.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('');
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="index.html" aria-label="Erie Outlaws home"><img src="img/logo.png" alt="Erie Outlaws logo" width="711" height="489"><span><b>Erie Outlaws</b><i>Baseball and Softball</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + links + '</nav>' +
      '<a class="btn sm reg" href="register.html">Register</a>' +
      '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><i></i><i></i><i></i></button>' +
      '</div><div class="drawer" id="drawer" hidden><nav aria-label="Menu">' + links + more + '</nav></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot-in">' +
      '<a class="foot-brand" href="index.html"><img src="img/logo.png" alt="" width="711" height="489"><span>' + esc(C.motto) + '</span></a>' +
      '<nav aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<a href="' + C.store + '" target="_blank" rel="noopener">Team Store</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></nav>' +
      '<p class="fine">Sample site built for Erie Outlaws Baseball by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }

  /* ---------- shared pieces ---------- */
  function teamChips(sport) {
    var groups = [], seen = {};
    D.teams.filter(function (t) { return t.sport === sport; }).forEach(function (t) { if (!seen[t.grp]) { seen[t.grp] = []; groups.push([t.grp, seen[t.grp]]); } seen[t.grp].push(t); });
    return groups.map(function (g) {
      return '<div class="tgroup"><h3>' + esc(g[0]) + '</h3><div class="tgrid">' + g[1].map(function (t) {
        return '<a class="tcard" href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + (t.rosterLabel ? esc(t.rosterLabel) : t.roster.length ? t.roster.length + ' players' : 'Roster to come') + '</span></a>';
      }).join('') + '</div></div>';
    }).join('');
  }
  function sponsorStrip() {
    return '<div class="spon">' + D.sponsors.map(function (s) { return '<a href="sponsors.html" class="spon-i" aria-label="' + esc(s.name) + '"><img src="img/sponsors/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy"></a>'; }).join('') + '</div>';
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html#' + n.id + '">' + (n.photo ? '<div class="pic" style="aspect-ratio:4/3"><img src="img/photos/' + n.photo + '.webp" alt="' + esc(photo(n.photo)[3]) + '" loading="lazy"></div>' : '<div class="pic logo-pic" style="aspect-ratio:4/3"><img src="img/logo.png" alt="" loading="lazy"></div>') +
      '<div class="ncard-b"><p class="kicker">' + esc(n.date) + '</p><h3>' + esc(n.title) + '</h3><span class="more">Read the recap</span></div></a>';
  }
  function resultsBlock(key) {
    var r = D.results[key];
    return '<div class="res"><div class="res-h"><h3>' + esc(r.label) + '</h3><p><b>' + r.record + '</b> in Five Tool events, summer 2026. Runs: ' + r.rs + ' scored, ' + r.ra + ' allowed.</p></div>' +
      r.events.map(function (e) {
        return '<div class="res-e"><div class="res-eh">' + tile(e.date) + '<div><h4>' + esc(e.name) + '</h4><p>' + (e.place ? esc(e.place) + ' · ' : '') + 'Went ' + e.rec + '</p></div></div><ul class="games">' +
          e.games.map(function (g) { return '<li class="g-' + g[0] + '"><b>' + g[0] + '</b><span class="sc">' + g[1] + ' to ' + g[2] + '</span><span class="op">vs ' + esc(g[3]) + '</span></li>'; }).join('') + '</ul></div>';
      }).join('') + '<p class="src">Scores from the team\'s public Five Tool page.</p></div>';
  }
  function okBox(title, lines) {
    return '<div class="ok" role="status"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="ok-s">This is a sample site. Nothing was sent and nothing was saved.</p></div>';
  }
  function field(label, name, type, extra) { return '<label class="f"><span>' + label + '</span><input name="' + name + '" type="' + (type || 'text') + '" ' + (extra || '') + '></label>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var bb = D.teams.filter(function (t) { return t.sport === 'baseball'; }), sb = D.teams.filter(function (t) { return t.sport === 'softball'; });
    var players = D.teams.filter(function (t) { return t.id !== '17u'; }).reduce(function (a, t) { return a + t.roster.length; }, 0);
    var faces = D.alumni.filter(function (a) { return a.photo; }).slice(0, 8);
    return '<section class="hero"><div class="hero-pic">' + pic('huddle', 'flat') + '</div>' +
      '<div class="hero-txt"><img class="hero-logo" src="img/logo.png" alt="Erie Outlaws logo" width="711" height="489">' +
      '<p class="kicker">' + esc(C.city) + '</p><h1>Erie <span>Outlaws</span></h1><p class="motto">' + esc(C.motto) + '</p>' +
      '<p class="hero-sub">Travel baseball and softball from 6U through high school. ' + bb.length + ' baseball teams and ' + sb.length + ' softball teams listed for ' + C.season + '.</p>' +
      '<div class="cta"><a class="btn" href="teams.html">Teams and rosters</a><a class="btn ghost" href="tryouts.html">Tryouts</a></div></div></section>' + stitch() +

      '<section class="sec facts"><div class="wrap"><ul class="factrow">' +
      '<li><b>' + bb.length + '</b><span>baseball teams listed for ' + C.season + '</span></li>' +
      '<li><b>' + sb.length + '</b><span>Lady Outlaws softball teams</span></li>' +
      '<li><b>' + players + '</b><span>players on the posted ' + C.season + ' rosters</span></li>' +
      '<li><b>2</b><span>alumni taken in pro drafts</span></li></ul></div></section>' +

      '<section class="sec"><div class="wrap two"><div>' + plate('About the Outlaws') + '<p class="big">' + esc(C.about) + '</p><div class="cta"><a class="btn dark" href="coaches.html">Meet the staff</a><a class="btn line" href="' + C.store + '" target="_blank" rel="noopener">Outlaws Team Store</a></div></div>' +
      '<figure class="fig">' + pic('champs-14u-black') + '<figcaption>14U Black with the hardware. Tap any photo to see all of it.</figcaption></figure></div></section>' +

      '<section class="sec dark"><div class="wrap">' + plate('Find your team', C.season + ' rosters, exactly as the club posts them.') +
      '<div class="sport-h"><h3 class="sport">Baseball</h3></div><div class="chips">' + bb.map(function (t) { return '<a class="chip" href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</div>' +
      '<div class="sport-h"><h3 class="sport">Erie Lady Outlaws Softball</h3></div><div class="chips">' + sb.map(function (t) { return '<a class="chip" href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</div>' +
      '<div class="cta"><a class="btn silver" href="teams.html">All teams</a><a class="btn ghost" href="players.html">High school players board</a></div></div></section>' +

      '<section class="sec"><div class="wrap">' + plate('Erie Outlaws in Action', 'Tournament recaps from the club.') + '<div class="ngrid">' + D.news.filter(function (n) { return n.photo; }).map(newsCard).join('') + '</div><div class="cta"><a class="btn dark" href="news.html">All news</a><a class="btn line" href="schedule.html">Schedule and results</a></div></div></section>' +

      '<section class="sec tint"><div class="wrap">' + plate('Outlaws at the next level', 'Two pro draft picks and a long list of college athletes.') +
      '<div class="draft2">' + D.drafted.map(function (a) { return '<a class="dcard" href="alumni.html">' + avatar(a.name, a.photo) + '<div><p class="kicker">Drafted</p><h3>' + esc(a.name) + '</h3><p><b>' + esc(a.team) + '</b></p><p>' + esc(a.line) + '</p></div></a>'; }).join('') + '</div>' +
      '<div class="faces">' + faces.map(function (a) { return '<a href="alumni.html" class="face">' + avatar(a.name, a.photo) + '<b>' + esc(a.name) + '</b><span>' + esc(a.college) + '</span></a>'; }).join('') + '</div>' +
      '<div class="cta"><a class="btn dark" href="alumni.html">All alumni</a></div></div></section>' +

      '<section class="sec dark band"><div class="wrap two mid"><div>' + plate('Want to be an Outlaw?') + '<p class="big">Tryout sign up and registration take two minutes on a phone. Pick the age group, pick a session, done.</p><div class="cta"><a class="btn silver" href="tryouts.html">Sign up for a tryout</a><a class="btn ghost" href="register.html">Register a player</a></div></div>' +
      '<figure class="fig">' + pic('bayview-park') + '<figcaption>Bayview Park, Erie. <a href="fields.html">Field and directions</a></figcaption></figure></div></section>' +

      '<section class="sec"><div class="wrap">' + plate('Our sponsors', 'The local businesses behind the teams.') + sponsorStrip() + '<div class="cta"><a class="btn line" href="sponsors.html">Sponsor list</a></div></div></section>';
  };

  P.teams = function () {
    var bb = D.teams.filter(function (t) { return t.sport === 'baseball'; }).length, sb = D.teams.filter(function (t) { return t.sport === 'softball'; }).length;
    return pagehead(C.season + ' season', 'Teams and rosters', bb + ' baseball teams and ' + sb + ' softball teams are listed by the club for ' + C.season + '. Tap a team for its roster.') +
      '<section class="sec"><div class="wrap">' + plate('Baseball') + teamChips('baseball') + '</div></section>' +
      '<section class="sec tint"><div class="wrap">' + plate('Erie Lady Outlaws Softball') + teamChips('softball') + '</div></section>';
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], hasMore = t.roster.some(function (p) { return p.grad; });
    var sibs = D.teams.filter(function (x) { return x.sport === t.sport; }), i = sibs.indexOf(t), prev = sibs[i - 1], next = sibs[i + 1];
    document.title = tname(t) + ' | Erie Outlaws';
    var rows = t.roster.map(function (p) {
      var nm = t.hs ? '<a href="player.html?t=' + t.id + '&p=' + slug(p.name) + '">' + esc(p.name) + '</a>' : esc(p.name);
      return '<tr><td class="num">' + (p.n !== '' ? esc(p.n) : '') + '</td><td class="nm">' + nm + '</td>' + (hasMore ? '<td>' + (p.grad || '') + '</td><td>' + esc(p.pos || '') + '</td><td class="hide-s">' + esc(p.bt || '') + '</td>' : '') + '</tr>';
    }).join('');
    var roster = t.roster.length ?
      '<div class="tbl"><table><thead><tr><th class="num">No.</th><th>Player</th>' + (hasMore ? '<th>Class</th><th>Pos</th><th class="hide-s">B/T</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="src">' + esc(t.rosterSrc || 'Names and numbers from the club\'s ' + C.season + ' roster page.') + '</p>' :
      '<div class="empty"><img src="img/logo.png" alt=""><p><b>Roster to come.</b> ' + esc(t.note || '') + '</p><p>When the club posts it, names and numbers drop in here the same day.</p></div>';
    var staff = t.coaches ? '<ul class="clist">' + t.coaches.map(function (c) { return '<li>' + avatar(c[0]) + '<div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div></li>'; }).join('') + '</ul><p class="src">' + esc(t.coachSrc) + '</p>' :
      '<p class="quiet">Coaches for this team are not posted on the club site yet. They show here with a photo and a phone button once added.</p>';
    return '<section class="phead team-h"><div class="wrap"><p class="kicker"><a href="teams.html">Teams</a> / ' + (t.sport === 'softball' ? 'Erie Lady Outlaws Softball' : 'Baseball') + ' / ' + C.season + '</p><h1>' + esc(t.name) + '</h1>' +
      '<p class="lede">' + (t.sport === 'softball' ? 'Erie Lady Outlaws ' : 'Erie Outlaws ') + esc(t.name) + (t.rosterLabel ? '. Listed by the club for ' + C.season + '; the ' + C.season + ' roster is not posted yet.' : (t.roster.length ? ', ' + t.roster.length + ' players' : '') + '.' + (t.note && t.roster.length ? ' ' + esc(t.note) : '')) + '</p></div>' + stitch() + '</section>' +
      '<section class="sec"><div class="wrap two start"><div>' + plate(t.rosterLabel || C.season + ' roster') + roster + '</div>' +
      '<aside class="side"><div class="card">' + '<h3>Coaches</h3>' + staff + '</div>' +
      (t.fb ? '<div class="card"><h3>From the club</h3><p>' + esc(t.fb) + '</p></div>' : '') +
      '<div class="card"><h3>Team links</h3><ul class="links"><li><a href="schedule.html">Schedule and results</a></li>' + (t.hs ? '<li><a href="players.html?t=' + t.id + '">Players board</a></li>' : '') + '<li><a href="tryouts.html">Tryouts</a></li><li><a href="' + C.store + '" target="_blank" rel="noopener">Team Store</a></li></ul></div></aside></div></section>' +
      (t.ft ? '<section class="sec tint"><div class="wrap">' + plate('Results') + resultsBlock(t.ft) + '</div></section>' : '') +
      '<section class="sec slim"><div class="wrap pn">' + (prev ? '<a class="btn line" href="team.html?id=' + prev.id + '">&larr; ' + esc(prev.name) + '</a>' : '<span></span>') + (next ? '<a class="btn line" href="team.html?id=' + next.id + '">' + esc(next.name) + ' &rarr;</a>' : '<span></span>') + '</div></section>';
  };

  function hsPlayers() {
    var out = [];
    D.teams.filter(function (t) { return t.hs; }).forEach(function (t) { t.roster.forEach(function (p) { out.push({ p: p, t: t }); }); });
    return out;
  }
  P.players = function () {
    var all = hsPlayers(), tf = qs('t') || 'all', hsTeams = D.teams.filter(function (t) { return t.hs; });
    var html = pagehead('For college coaches', 'Players board', 'Every high school age Outlaw on a posted roster, in one list. Tap a name for the player page.') +
      '<section class="sec"><div class="wrap"><div class="filters" role="group" aria-label="Filter by team"><button class="fchip" data-t="all">All</button>' + hsTeams.map(function (t) { return '<button class="fchip" data-t="' + t.id + '">' + esc(tname(t)) + '</button>'; }).join('') + '</div>' +
      '<label class="f search"><span>Search by name</span><input id="psearch" type="search" placeholder="Start typing a name" autocomplete="off"></label>' +
      '<div class="tbl"><table class="board"><thead><tr><th class="num">No.</th><th>Player</th><th>Team</th><th>Class</th><th class="hide-s">Pos</th><th class="hide-s">B/T</th></tr></thead><tbody id="pbody"></tbody></table></div><p id="pcount" class="src"></p>' +
      '<p class="src">Names and numbers from the club\'s roster pages. Class, positions and bats/throws only where the team\'s public Five Tool page lists them. The 17U group is the 2026 summer 16U roster; the club has not posted 17U for ' + C.season + ' yet.</p>' +
      '<div class="callout"><div><h3>What a full recruiting page looks like</h3><p>Measurables, video, grades and a coach reference, filled in by the family and approved by the club.</p></div><a class="btn dark" href="player.html?id=sample">See the sample player</a></div></div></section>';
    setTimeout(function () {
      var body = document.getElementById('pbody'), inp = document.getElementById('psearch'), cnt = document.getElementById('pcount');
      function draw() {
        var q = inp.value.trim().toLowerCase();
        var list = all.filter(function (x) { return (tf === 'all' || x.t.id === tf) && (!q || x.p.name.toLowerCase().indexOf(q) > -1); });
        body.innerHTML = list.map(function (x) { return '<tr><td class="num">' + esc(x.p.n) + '</td><td class="nm"><a href="player.html?t=' + x.t.id + '&p=' + slug(x.p.name) + '">' + esc(x.p.name) + '</a>' + (x.p.pos ? '<small class="only-s">' + esc(x.p.pos) + '</small>' : '') + '</td><td>' + esc(tname(x.t)) + '</td><td>' + (x.p.grad || '') + '</td><td class="hide-s">' + esc(x.p.pos || '') + '</td><td class="hide-s">' + esc(x.p.bt || '') + '</td></tr>'; }).join('') || '<tr><td colspan="6">No players match.</td></tr>';
        cnt.textContent = list.length + ' players shown';
        [].forEach.call(document.querySelectorAll('.fchip'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === tf ? 'true' : 'false'); });
      }
      [].forEach.call(document.querySelectorAll('.fchip'), function (b) { b.onclick = function () { tf = b.getAttribute('data-t'); draw(); }; });
      inp.oninput = draw; draw();
    }, 0);
    return html;
  };

  P.player = function () {
    if (qs('id') === 'sample' || !qs('t')) {
      var s = D.samplePlayer;
      document.title = 'Sample Player | Erie Outlaws';
      return '<section class="phead pl-h"><div class="wrap pl-top"><div class="av init xl" aria-hidden="true"><b>' + esc(s.n) + '</b></div><div><p class="kicker"><a href="players.html">Players</a> / ' + smp('Sample profile') + '</p><h1>' + esc(s.name) + '</h1><p class="lede">Class of ' + s.grad + ' · ' + esc(s.pos) + ' · ' + esc(s.bt) + ' · Erie Outlaws ' + esc(s.team) + '</p></div></div>' + stitch() + '</section>' +
        '<section class="sec"><div class="wrap"><p class="note">' + smp() + ' ' + esc(s.bio) + '</p><div class="two start"><div>' +
        plate('Measurables') + '<dl class="kv">' + [['Height', s.ht], ['Weight', s.wt + ' lb']].concat(s.metrics).map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>' +
        plate('Season line') + '<dl class="kv six">' + s.stats.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl><p class="src">' + smp() + ' All numbers on this page are made up to show the layout.</p>' +
        plate('Video') + '<div class="vslots"><div class="vslot"><b>Hitting</b><span>Link to the family\'s video goes here</span></div><div class="vslot"><b>Fielding</b><span>Link to the family\'s video goes here</span></div><div class="vslot"><b>Pitching</b><span>Link to the family\'s video goes here</span></div></div>' +
        '</div><aside class="side"><div class="card"><h3>Academics</h3><dl class="kv one"><div><dt>School</dt><dd>' + esc(s.school) + '</dd></div><div><dt>GPA</dt><dd>' + esc(s.gpa) + '</dd></div></dl></div>' +
        '<div class="card"><h3>Coach reference</h3><p>' + esc(s.coachNote) + '</p></div>' +
        '<div class="card"><h3>Where to see him</h3><ul class="links">' + s.events.map(function (e) { return '<li>' + niceDate(e[0]) + '<br><b>' + esc(e[1]) + '</b>, ' + esc(e[2]) + '</li>'; }).join('') + '</ul><p class="src">' + smp() + ' dates</p></div>' +
        '<div class="card"><h3>College coaches</h3><form class="form sampleform" data-ok="Request noted"><label class="f"><span>Your name and program</span><input name="n" required></label><label class="f"><span>Email</span><input name="e" type="email" required></label><button class="btn dark" type="submit">Ask for this player\'s info</button></form></div></aside></div></div></section>';
    }
    var t = team(qs('t')), p = t && t.roster.filter(function (x) { return slug(x.name) === qs('p'); })[0];
    if (!p) return pagehead('Players', 'Player not found', 'Head back to the <a href="players.html">players board</a>.');
    document.title = p.name + ' | Erie Outlaws';
    var bits = [p.grad ? 'Class of ' + p.grad : '', p.pos || '', p.bt ? 'B/T ' + p.bt : ''].filter(Boolean).join(' · ');
    return '<section class="phead pl-h"><div class="wrap pl-top"><div class="av init xl" aria-hidden="true"><b>' + esc(p.n || init(p.name)) + '</b></div><div><p class="kicker"><a href="players.html">Players</a> / <a href="team.html?id=' + t.id + '">' + esc(tname(t)) + '</a></p><h1>' + esc(p.name) + '</h1><p class="lede">' + (bits ? esc(bits) + ' · ' : '') + (t.sport === 'softball' ? 'Erie Lady Outlaws ' : 'Erie Outlaws ') + esc(t.name) + '</p></div></div>' + stitch() + '</section>' +
      '<section class="sec"><div class="wrap two start"><div>' + plate('Player card') +
      '<dl class="kv"><div><dt>Number</dt><dd>' + (p.n !== '' ? esc(p.n) : 'Not listed') + '</dd></div><div><dt>Team</dt><dd>' + esc(tname(t)) + '</dd></div><div><dt>Class</dt><dd>' + (p.grad || 'Not listed') + '</dd></div><div><dt>Positions</dt><dd>' + esc(p.pos || 'Not listed') + '</dd></div><div><dt>Bats / Throws</dt><dd>' + esc(p.bt || 'Not listed') + '</dd></div></dl>' +
      '<p class="src">' + esc(t.rosterSrc || 'Name and number from the club\'s ' + C.season + ' roster page.') + ' Nothing else about this player is shown, because nothing else is published.</p>' +
      plate('Ready for the family to fill in') + '<div class="vslots"><div class="vslot"><b>Photo</b><span>Not added yet</span></div><div class="vslot"><b>Measurables</b><span>Not added yet</span></div><div class="vslot"><b>Video</b><span>Not added yet</span></div><div class="vslot"><b>Academics</b><span>Not added yet</span></div></div>' +
      '</div><aside class="side">' + (t.ft ? '<div class="card"><h3>Team results</h3><p>' + esc(D.results[t.ft].label) + ' went <b>' + D.results[t.ft].record + '</b> in Five Tool events, summer 2026.</p><a class="more" href="team.html?id=' + t.id + '">See every score</a></div>' : '') +
      '<div class="card"><h3>See the full version</h3><p>The sample player page shows this profile filled in with measurables, video and a coach reference.</p><a class="btn dark" href="player.html?id=sample">Sample player</a></div>' +
      '<div class="card"><h3>College coaches</h3><form class="form sampleform" data-ok="Request noted"><label class="f"><span>Your name and program</span><input name="n" required></label><label class="f"><span>Email</span><input name="e" type="email" required></label><button class="btn dark" type="submit">Ask the club about this player</button></form></div></aside></div></section>';
  };

  P.alumni = function () {
    var withPic = D.alumni.filter(function (a) { return a.photo; }).length;
    return pagehead('Outlaws alumni', 'At the next level', 'Outlaws who went on to play in college and the pros. ' + D.drafted.length + ' draft picks and ' + D.alumni.length + ' college athletes are listed here.') +
      '<section class="sec"><div class="wrap">' + plate('Drafted') + '<div class="draft2 big">' + D.drafted.map(function (a) {
        return '<article class="dcard">' + avatar(a.name, a.photo) + '<div><h3>' + esc(a.name) + '</h3><p><b>' + esc(a.team) + '</b></p><p>' + esc(a.line) + '</p><p>' + esc(a.college) + '</p><p class="quiet">' + esc(a.more) + '</p></div></article>';
      }).join('') + '</div><p class="src">Draft details as listed on the club\'s Alumni page.</p></div></section>' +
      '<section class="sec tint"><div class="wrap">' + plate('College athletes', 'Baseball first, but Outlaws have gone on in football and wrestling too.') + '<div class="agrid">' + D.alumni.map(function (a) {
        return '<article class="acard">' + avatar(a.name, a.photo, 'tall') + '<div class="acard-b"><h3>' + esc(a.name) + '</h3><p class="col">' + esc(a.college) + '</p><p>' + esc(a.sport) + (a.pos ? ', ' + esc(a.pos) : '') + '</p><p class="quiet">' + esc(a.cls) + '</p></div></article>';
      }).join('') + '</div><p class="src">Players pictured in the club\'s own gallery, matched to their official college rosters. ' + withPic + ' of ' + D.alumni.length + ' have a photo; the rest show initials until the club sends one.</p></div></section>' +
      '<section class="sec"><div class="wrap two mid"><figure class="fig">' + pic('braendel-seton-hill') + '<figcaption>Austin Braendel, Seton Hill.</figcaption></figure><figure class="fig">' + pic('williams-iup') + '<figcaption>Colin Williams, IUP.</figcaption></figure></div></section>' +
      '<section class="sec dark band"><div class="wrap"><div class="callout on-dark"><div><h3>Played for the Outlaws?</h3><p>Send your college and a photo and the club adds you to this page.</p></div><a class="btn silver" href="contact.html">Tell the club</a></div></div></section>';
  };

  P.schedule = function () {
    var keys = Object.keys(D.results);
    return pagehead('Schedule and results', 'Schedule and results', 'Real scores from summer 2026, and how the ' + C.season + ' schedule will look once dates are set.') +
      '<section class="sec"><div class="wrap">' + plate(C.season + ' schedule', smp() + ' These dates are placeholders. The club has not posted its ' + C.season + ' schedule yet.') + '<ul class="sched">' + D.schedule.map(function (e) {
        return '<li>' + tile(e.date) + '<div><h3>' + esc(e.name) + ' ' + smp() + '</h3><p>' + esc(e.place) + ' · ' + esc(e.who) + '</p></div></li>';
      }).join('') + '</ul></div></section>' +
      '<section class="sec tint"><div class="wrap">' + plate('2026 results', 'High school age teams at Five Tool events.') + keys.map(function (k) { return resultsBlock(k) + '<p><a class="more" href="team.html?id=' + D.results[k].team + '">Team page and roster</a></p>'; }).join('') + '</div></section>' +
      '<section class="sec"><div class="wrap">' + plate('Tournament titles', 'From the club\'s own recaps.') + '<div class="ngrid">' + D.news.filter(function (n) { return n.photo; }).map(newsCard).join('') + '</div></div></section>';
  };

  P.tryouts = function () {
    var T = D.tryouts;
    return pagehead('Tryouts', 'Tryouts', 'Sign up once and the right coach knows you are coming.') +
      '<section class="sec"><div class="wrap two start"><div>' + plate('Sessions', smp() + ' The club has not posted tryout dates yet. These show how it works.') +
      '<ul class="sched">' + T.sessions.map(function (s) { return '<li>' + tile(s.date) + '<div><h3>' + esc(s.who) + ' ' + smp() + '</h3><p>' + esc(s.time) + ' · ' + esc(T.where) + '</p></div></li>'; }).join('') + '</ul>' +
      plate('What to bring') + '<ul class="ticks">' + T.bring.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<figure class="fig">' + pic('champs-7u-2019') + '<figcaption>2019 7U Black Outlaws.</figcaption></figure></div>' +
      '<div><div class="card formcard">' + '<h3>Tryout sign up</h3><form class="form" id="tryform" novalidate>' +
      '<fieldset><legend>1. Pick a session</legend><div class="opts">' + T.sessions.map(function (s) { return '<label class="opt"><input type="radio" name="s" value="' + s.id + '" required><span><b>' + esc(s.who) + '</b><i>' + niceDate(s.date) + ', ' + esc(s.time) + '</i></span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>2. Player</legend>' + field('Player name', 'player', 'text', 'required autocomplete="off"') + '<div class="row">' + field('Date of birth', 'dob', 'date', 'required') + '<label class="f"><span>Positions</span><input name="pos" placeholder="SS, P"></label></div>' + field('Current team, if any', 'cur') + '</fieldset>' +
      '<fieldset><legend>3. Parent or guardian</legend>' + field('Name', 'parent', 'text', 'required') + '<div class="row">' + field('Mobile', 'phone', 'tel', 'required') + field('Email', 'email', 'email', 'required') + '</div></fieldset>' +
      '<p class="err" id="tryerr" hidden></p><button class="btn dark wide" type="submit">Sign up</button><p class="src">Sample form. Nothing is sent.</p></form></div></div></div></section>';
  };

  P.register = function () {
    var R = D.register;
    return pagehead('Registration', 'Register a player', 'One form, one running total. Pay by check or at the field: no card details are taken on this sample.') +
      '<section class="sec"><div class="wrap two start"><div><div class="card formcard"><h3>' + C.season + ' registration</h3><form class="form" id="regform" novalidate>' +
      '<fieldset><legend>1. Program ' + smp('Sample fees') + '</legend><div class="opts">' + R.fees.map(function (f, i) { return '<label class="opt"><input type="radio" name="prog" value="' + i + '" required><span><b>' + esc(f[0]) + '</b><i>$' + f[1] + ' season fee</i></span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>2. Add ons ' + smp() + '</legend><div class="opts"><label class="opt"><input type="checkbox" name="add" value="85"><span><b>Second jersey</b><i>$85</i></span></label><label class="opt"><input type="checkbox" name="add" value="60"><span><b>Winter workouts</b><i>$60</i></span></label></div></fieldset>' +
      '<fieldset><legend>3. Player</legend>' + field('Player name', 'player', 'text', 'required') + '<div class="row">' + field('Date of birth', 'dob', 'date', 'required') + '<label class="f"><span>Jersey size</span><select name="size"><option>Youth M</option><option>Youth L</option><option>Adult S</option><option>Adult M</option><option>Adult L</option><option>Adult XL</option></select></label></div></fieldset>' +
      '<fieldset><legend>4. Parent or guardian</legend>' + field('Name', 'parent', 'text', 'required') + '<div class="row">' + field('Mobile', 'phone', 'tel', 'required') + field('Email', 'email', 'email', 'required') + '</div></fieldset>' +
      '<div class="total"><span>Total due</span><b id="regtotal">$0</b></div><p class="err" id="regerr" hidden></p><button class="btn dark wide" type="submit">Submit registration</button><p class="src">Sample form. Nothing is sent and no payment is taken.</p></form></div></div>' +
      '<aside class="side"><div class="card"><h3>Coaches and volunteers</h3><p>Clearance forms from the club\'s Handouts page.</p><ul class="links">' + D.forms.map(function (f) { return '<li><a href="' + f.url + '" target="_blank" rel="noopener"><b>' + esc(f.name) + '</b></a><br><span class="quiet">' + esc(f.note) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>Not on a team yet?</h3><p>Start with a tryout and the club places the player.</p><a class="btn line" href="tryouts.html">Tryouts</a></div>' +
      '<div class="card"><h3>Gear</h3><p>Hats, hoodies and fan gear are in the club\'s team store.</p><a class="btn line" href="' + C.store + '" target="_blank" rel="noopener">Outlaws Team Store</a></div></aside></div></section>';
  };

  P.coaches = function () {
    var groups = ['Board', 'Player development'];
    return pagehead('About the club', 'The Outlaws', esc(C.fbIntro)) +
      '<section class="sec"><div class="wrap two"><div>' + plate('Who we are') + '<p class="big">' + esc(C.about) + '</p><p class="motto-l">' + esc(C.motto) + '</p></div><figure class="fig">' + pic('huddle') + '<figcaption>Outlaws after a tournament win.</figcaption></figure></div></section>' +
      '<section class="sec tint"><div class="wrap">' + groups.map(function (g) {
        return plate(g === 'Board' ? 'Club staff' : 'Player development') + '<ul class="staff">' + D.staff.filter(function (s) { return s.group === g; }).map(function (s) {
          return '<li class="scard">' + avatar(s.name) + '<div><h3>' + esc(s.name) + '</h3><p>' + esc(s.role) + '</p>' + (s.phone ? '<a class="more" href="' + tel(s.phone) + '">' + esc(s.phone) + '</a>' : '') + '</div></li>';
        }).join('') + '</ul>';
      }).join('') + '<p class="src">Names and titles from the club\'s Contact Us page. Photos and bios slot in here when the club sends them.</p></div></section>' +
      '<section class="sec"><div class="wrap cards3"><a class="lcard" href="fields.html">' + '<h3>Field</h3><p>Bayview Park, Erie. Photo and directions.</p><span class="more">See the field</span></a><a class="lcard" href="sponsors.html"><h3>Sponsors</h3><p>' + D.sponsors.length + ' local businesses behind the teams.</p><span class="more">Sponsor list</span></a><a class="lcard" href="alumni.html"><h3>Alumni</h3><p>Draft picks and college athletes.</p><span class="more">See alumni</span></a></div></section>';
  };

  P.fields = function () {
    var F = D.field;
    return pagehead('Field locations', F.name, esc(F.street) + ', ' + esc(F.city)) +
      '<section class="sec"><div class="wrap two"><figure class="fig">' + pic(F.photo) + '<figcaption>The infield at Bayview Park, with the bay behind the trees.</figcaption></figure><div>' + plate('Getting there') +
      '<p class="big">' + esc(F.name) + '<br>' + esc(F.street) + '<br>' + esc(F.city) + '</p><div class="cta"><a class="btn dark" href="' + F.map + '" target="_blank" rel="noopener">Open in Maps</a><a class="btn line" href="schedule.html">Schedule</a></div>' +
      '<p class="quiet">Field status, rainouts and parking notes would post here on game days.</p></div></div></section>';
  };

  P.photos = function () {
    return pagehead('Photos', 'Outlaws photos', 'Tap a photo to open the whole picture.') +
      '<section class="sec"><div class="wrap"><div class="pgrid">' + D.photos.map(function (p) { return '<figure>' + pic(p[0]) + '<figcaption>' + esc(p[3]) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="callout"><div><h3>Coaches and parents: send yours</h3><p>Team photos and game shots go up here by team and season.</p></div><a class="btn dark" href="contact.html">Send photos</a></div></div></section>';
  };

  P.news = function () {
    return pagehead('News', 'Erie Outlaws in Action', 'Recaps and announcements from the club.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) {
        return '<article class="story" id="' + n.id + '"><p class="kicker">' + esc(n.date) + ' · ' + esc(n.src) + '</p><h2>' + esc(n.title) + '</h2>' + (n.photo ? '<figure class="fig">' + pic(n.photo) + '</figure>' : '') +
          n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
          (n.box ? '<ul class="box">' + n.box.map(function (g) { return '<li><div><b>' + esc(g[0]) + '</b><span>vs ' + esc(g[1]) + '</span><em>' + esc(g[2]) + '</em></div><p>' + esc(g[3]) + '</p></li>'; }).join('') + '</ul>' : '') +
          (n.then ? '<p class="then">' + esc(n.then) + ' <a href="' + n.thenLink[0] + '">' + esc(n.thenLink[1]) + '</a></p>' : '') +
          (n.link ? '<p><a class="btn dark" href="' + n.link[0] + '">' + esc(n.link[1]) + '</a></p>' : '') + '</article>';
      }).join(stitch()) + '</div></section>';
  };

  P.sponsors = function () {
    return pagehead('Sponsors', 'Our sponsors', 'The local businesses that put Outlaws teams on the field.') +
      '<section class="sec"><div class="wrap"><ul class="sgrid">' + D.sponsors.map(function (s) {
        var inner = '<div class="slogo"><img src="img/sponsors/' + s.id + '.webp" alt="' + esc(s.name) + ' logo" loading="lazy"></div><h3>' + esc(s.name) + '</h3><p>' + esc(s.tag.replace(':', ' sponsor,')) + '</p>';
        return '<li>' + (s.url ? '<a href="' + s.url + '" target="_blank" rel="noopener">' + inner + '<span class="more">Visit website</span></a>' : '<div>' + inner + '</div>') + '</li>';
      }).join('') + '</ul><p class="src">Sponsors, years and teams as listed on the club\'s Sponsors page.</p>' +
      '<div class="callout"><div><h3>Sponsor a team</h3><p>Your logo on the banner, the team page and this page.</p></div><a class="btn dark" href="contact.html">Ask about sponsoring</a></div></div></section>';
  };

  P.contact = function () {
    var pres = D.staff[0];
    return pagehead('Contact', 'Contact the Outlaws', 'Call, email or send a note.') +
      '<section class="sec"><div class="wrap two start"><div>' + plate('Reach the club') +
      '<ul class="contact"><li><span>Phone</span><a href="' + tel(C.phone) + '">' + esc(C.phone) + '</a></li><li><span>Email</span><a href="mailto:' + C.email + '">' + esc(C.email) + '</a></li>' +
      '<li><span>' + esc(pres.role) + '</span><b>' + esc(pres.name) + '</b><a href="' + tel(pres.phone) + '">' + esc(pres.phone) + '</a></li>' +
      '<li><span>Visit us</span><b>' + esc(C.address[0]) + '<br>' + esc(C.address[1]) + '</b></li>' +
      '<li><span>Home field</span><b>' + esc(D.field.name) + '</b><a href="fields.html">Field and directions</a></li>' +
      '<li><span>Follow</span><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram @erieoutlaws_</a></li></ul>' +
      '<p class="src">Phone and email from the club\'s Facebook page. Address and president\'s number from erieoutlaws.com.</p><a class="btn line" href="coaches.html">Full staff list</a></div>' +
      '<div><div class="card formcard"><h3>Send a note</h3><form class="form sampleform" data-ok="Thanks, got it">' + field('Your name', 'n', 'text', 'required') + '<div class="row">' + field('Mobile', 'p', 'tel') + field('Email', 'e', 'email', 'required') + '</div>' +
      '<label class="f"><span>About</span><select name="a"><option>Tryouts</option><option>Registration</option><option>Sponsoring a team</option><option>Alumni update</option><option>Something else</option></select></label>' +
      '<label class="f"><span>Message</span><textarea name="m" rows="4" required></textarea></label><button class="btn dark wide" type="submit">Send</button><p class="src">Sample form. Nothing is sent.</p></form></div></div></div></section>';
  };

  /* ---------- draw + behavior ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb-x" aria-label="Close photo">Close</button><img alt=""><p></p></div>';

  var burger = document.querySelector('.burger'), drawer = document.getElementById('drawer');
  burger.onclick = function () { var open = drawer.hidden; drawer.hidden = !open; burger.setAttribute('aria-expanded', open ? 'true' : 'false'); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.classList.toggle('menu-open', open); };

  var lb = document.getElementById('lb');
  function openLb(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('img').alt = el.getAttribute('data-cap') || ''; lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('lb-open'); lb.querySelector('.lb-x').focus(); }
  function closeLb() { lb.hidden = true; document.body.classList.remove('lb-open'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-full]');
    if (p && !p.closest('a')) { openLb(p); return; }
    if (e.target.closest('#lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); }
  });

  function missing(form) { var bad = null;[].some.call(form.querySelectorAll('[required]'), function (i) { if (i.type === 'radio') { if (!form.querySelector('[name="' + i.name + '"]:checked')) { bad = i; return true; } } else if (!i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value))) { bad = i; return true; } return false; }); return bad; }
  [].forEach.call(document.querySelectorAll('.sampleform'), function (f) {
    f.setAttribute('novalidate', '');
    f.onsubmit = function (e) { e.preventDefault(); var bad = missing(f); if (bad) { bad.focus(); return; } f.outerHTML = okBox(f.getAttribute('data-ok'), ['On the live site this goes straight to the club.']); };
  });
  var tf = document.getElementById('tryform');
  if (tf) tf.onsubmit = function (e) {
    e.preventDefault(); var err = document.getElementById('tryerr'), bad = missing(tf);
    if (bad) { err.hidden = false; err.textContent = bad.type === 'radio' ? 'Pick a session first.' : 'Please fill in every box marked required, with a real email.'; if (bad.type !== 'radio') bad.focus(); return; }
    var s = D.tryouts.sessions.filter(function (x) { return x.id === tf.s.value; })[0];
    tf.outerHTML = okBox('You are on the list', ['<b>' + esc(tf.player.value) + '</b> is signed up for <b>' + esc(s.who) + '</b>.', niceDate(s.date) + ', ' + esc(s.time) + ' at ' + esc(D.tryouts.where) + '.']);
  };
  var rf = document.getElementById('regform');
  if (rf) {
    var tot = document.getElementById('regtotal');
    var sum = function () { var t = 0, p = rf.querySelector('[name=prog]:checked'); if (p) t += D.register.fees[+p.value][1];[].forEach.call(rf.querySelectorAll('[name=add]:checked'), function (a) { t += +a.value; }); tot.textContent = '$' + t; return t; };
    rf.onchange = sum;
    rf.onsubmit = function (e) {
      e.preventDefault(); var err = document.getElementById('regerr'), bad = missing(rf);
      if (bad) { err.hidden = false; err.textContent = bad.type === 'radio' ? 'Pick a program first.' : 'Please fill in every box marked required, with a real email.'; if (bad.type !== 'radio') bad.focus(); return; }
      var f = D.register.fees[+rf.prog.value], t = sum();
      rf.outerHTML = okBox('Registration received', ['<b>' + esc(rf.player.value) + '</b>, ' + esc(f[0]) + '.', 'Total due: <b>$' + t + '</b> (sample fees). The club would follow up with how to pay.']);
    };
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 60);
})();
