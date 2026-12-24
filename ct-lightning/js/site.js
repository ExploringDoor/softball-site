/* CT Lightning sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.CTL, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function fmt(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function fmtDay(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function bolt() { return '<svg viewBox="0 0 13 20" aria-hidden="true"><path d="M8.5 0L0 11h5l-1.5 9L13 8H7.6z"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + bolt() + '<span>' + t + '</span></p>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function ini(n) { var a = n.replace(/[^A-Za-z '\-]/g, '').split(' '); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function rec(r) { return r.replace(/-0$/, ''); }
  function ord(n) { return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : n + 'th'; }
  function ext(href, text) { return '<a href="' + href + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, more) { return '<div class="head"><div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Results'], ['coaches.html', 'Coaches'], ['news.html', 'News']];
  var MORE = [['register.html', 'Register'], ['photos.html', 'Photos'], ['contact.html', 'Contact'], ['player.html?id=sample', 'Sample player page']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="CT Lightning home"><img src="img/logo.png" alt="CT Lightning logo" width="492" height="478"><span>CT <b>Lightning</b></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><a class="sheet__big" href="tryouts.html">Tryouts</a>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap">' +
      '<div class="ft__top"><img src="img/logo.png" alt="" width="492" height="478" loading="lazy"><div><b>CT Lightning</b><span>' + C.town + '</span></div></div>' +
      '<nav aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE.slice(0, 3)).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__note">Sample site built for CT Lightning by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function ph(title, sub, crumb, chips) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : eyebrow('CT Lightning Softball')) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + (chips ? '<div class="ph__chips">' + chips + '</div>' : '') + '</div></section>';
  }
  function band() {
    return '<section class="band"><div class="wrap"><div><h2>Play for the Lightning</h2><p>Tryout sign up for every age group, 10U through 18U Gold, in one place.</p></div><div class="btns"><a class="btn btn--gold" href="tryouts.html">Tryout sign up</a><a class="btn btn--white" href="contact.html">Ask a question</a></div></div></section>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(h, lines) { return '<div class="done" role="status" tabindex="-1"><h3>' + h + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p><strong>This is a sample site. Nothing was sent.</strong></p></div>'; }

  /* cards */
  function teamCard(t) {
    var gold = /Gold/.test(t.name);
    var coach = t.coaches.length ? t.coaches[0] + (t.coaches.length > 1 ? ' and staff' : '') : 'Coaching staff to be posted';
    return '<a class="tc' + (gold ? ' tc--gold' : '') + '" href="team.html?id=' + t.id + '"><div class="tc__age">' + t.age + '</div><div><h3>' + esc(t.name.replace(/^\d+U ?/, '') || t.age + ' Lightning') + '</h3><p>' + esc(coach) + '</p>' + (t.rec ? '<span class="rec">' + rec(t.rec) + ' this fall</span>' : '') + '</div></a>';
  }
  function commitCard(c) {
    return '<div class="pc"><div class="pc__top"><span class="pc__yr">' + c.grad + '</span><span class="pc__ini">' + ini(c.name) + '</span></div><div class="pc__b"><h3>' + esc(c.name) + '</h3><p class="col">' + esc(c.college) + '</p><p>' + c.level + '</p>' + (c.onRoster ? '<span class="tag tag--ink">On the 2027 roster</span>' : '') + '</div></div>';
  }
  function playerCard(p) {
    var t = team(p.team);
    return '<a class="pc pc--ink" href="player.html?id=' + p.slug + '"><div class="pc__top"><span class="pc__yr">' + p.grad + '</span><span class="pc__ini">' + ini(p.name) + '</span>' + (p.n ? '<span class="pc__no">#' + p.n + '</span>' : '') + '</div><div class="pc__b"><h3>' + esc(p.name) + '</h3><p>' + (p.pos.length ? p.pos.slice(0, 4).join(', ') : 'Positions on request') + '</p><p>' + esc(t.name) + '</p>' + (p.commit ? '<span class="tag tag--gold">' + esc(p.commit) + '</span>' : '') + '</div></a>';
  }
  function newsCard(n) {
    return '<a class="nc" href="news.html?id=' + n.id + '"><div class="meta"><span class="tag' + (n.tag === 'Title' ? ' tag--gold' : '') + '">' + n.tag + '</span><span>' + (n.undated ? 'Class of 2027' : fmt(n.date)) + '</span></div><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p></a>';
  }
  function eventRows(evs) {
    return evs.map(function (e) {
      return '<tr><td style="width:64px">' + (e.place <= 3 ? '<span class="place place--' + e.place + '">' + ord(e.place) + '</span>' : '') + '</td><td><strong>' + esc(e.name) + '</strong><small>' + (e.date ? fmt(e.date) : '') + '</small></td><td style="white-space:nowrap"><strong>' + rec(e.rec) + '</strong></td><td class="hide-s">' + e.rs + ' scored, ' + e.ra + ' allowed</td></tr>';
    }).join('');
  }
  function eventTable(evs) { return '<table class="tbl"><thead><tr><th>Finish</th><th>Event</th><th>Record</th><th class="hide-s">Runs</th></tr></thead><tbody>' + eventRows(evs) + '</tbody></table>'; }
  var HILITE = 'Results shown are highlights: titles, top finishes and winning weekends.';

  /* pages */
  var P = {};

  P.home = function () {
    var R = D.titleRun, rt = team(R.team);
    var hero = '<section class="hero"><div class="wrap"><div>' + eyebrow(C.town) +
      '<h1><span>CT</span><span class="b">Lightning</span></h1>' +
      '<p class="hero__sub">Girls travel softball. Teams from 10U to 18U Gold, and a line of players headed to college ball.</p>' +
      '<div class="btns"><a class="btn btn--gold" href="tryouts.html">Tryouts</a><a class="btn btn--white" href="teams.html">Our teams</a></div></div>' +
      (D.photos.hero ? '<div class="hero__photo"><img src="' + D.photos.hero + '" alt="' + esc(D.photos.heroAlt) + '"></div>' : '<div class="hero__mark"><img src="img/logo.png" alt="CT Lightning logo" width="492" height="478"></div>') +
      '</div></section>';
    var proof = sec('', '<div class="proof">' +
      '<div><b>20</b><div><strong>college commits</strong><span>Classes of 2026 and 2027, from Iona and Central Connecticut to Middlebury and Hamilton.</span></div></div>' +
      '<div><b>18-0</b><div><strong>18U Gold 2025</strong><span>Three PlayFPN events, three first place finishes, 150 runs scored and 26 allowed.</span></div></div>' +
      '<div><b>6-0</b><div><strong>14U National, Oct 31</strong><span>Tunnel to Towers champions. Five of the six wins came against 16U teams.</span></div></div>' +
      '</div><p class="src">Commits from the club\'s SportsRecruits page. Records from public PlayFPN team pages.</p>');
    var run = sec('sec--ink', '<div class="run"><div>' + eyebrow('Latest title') + '<div class="run__big">' + R.rec + '</div><h2>' + esc(rt.name) + '</h2><p class="lead" style="margin-top:12px">' + esc(R.event) + ', ' + fmt(R.date) + '. Six games, six wins.</p><div class="btns"><a class="btn btn--gold" href="team.html?id=' + rt.id + '">Team page</a><a class="btn btn--line" href="schedule.html">All results</a></div></div>' +
      '<ol>' + R.games.map(function (g, i) { return '<li><i>G' + (i + 1) + '</i><b>' + g[0] + '-' + g[1] + '</b><span>' + esc(g[2]) + (g[3] !== '14U' ? '<em>' + g[3] + '</em>' : '') + '</span></li>'; }).join('') + '</ol></div>');
    var teams = sec('sec--mist', head('Fall 2026', 'The teams', 'Every team has its own page with coaches, roster and results.', ['teams.html', 'All teams']) + '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>');
    var c27 = D.commits.filter(function (c) { return c.grad === 2027; });
    var commits = sec('', head('Next level', 'Class of 2027', 'Nine committed so far. Eleven from the class of 2026 went before them.', ['commits.html', 'All 20 commits']) + '<div class="pgrid">' + c27.slice(0, 8).map(commitCard).join('') + '</div>');
    var news = sec('sec--mist', head('News', 'From the dugout', '', ['news.html', 'All news']) + '<div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>');
    return hero + proof + run + teams + commits + news + band();
  };

  P.teams = function () {
    var ages = ['18U', '16U', '14U', '12U', '10U'], out = '';
    ages.forEach(function (a) {
      var ts = D.teams.filter(function (t) { return t.name.indexOf(a) === 0 || (a === '12U' && t.id === '11u'); });
      if (ts.length) out += '<h2 class="agehead">' + (a === '12U' ? '12U and 11U' : a) + '</h2><div class="tgrid">' + ts.map(teamCard).join('') + '</div>';
    });
    return ph('Teams', 'CT Lightning teams that played this fall, 10U through 18U Gold. Tap a team for its coaches, roster and results.') +
      sec('', out + '<p class="src">Teams, coaches and records from public PlayFPN and SportsRecruits pages for the season that began Sep 1, 2026. ' + HILITE + '</p>') + band();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0];
    document.title = t.name + ' | CT Lightning Softball';
    var chips = '<span class="chip">' + (t.div ? 'Plays ' + t.div : t.age) + (t.cls ? ' Class ' + t.cls : '') + '</span>' + (t.rec ? '<span class="chip chip--gold">' + rec(t.rec) + ' this fall</span>' : '') + (t.prev ? '<span class="chip">' + rec(t.prev.rec) + ' in 2026</span>' : '');
    var rows = t.roster.map(function (r) {
      var name = r.slug ? '<a href="player.html?id=' + r.slug + '">' + esc(r.name) + '</a>' : '<strong>' + esc(r.name) + '</strong>';
      return '<tr><td class="num">' + esc(r.n) + '</td><td>' + name + (r.commit ? '<small>Committed: ' + esc(r.commit) + '</small>' : '') + '</td>' + (t.hs ? '<td>' + (r.grad || '') + '</td><td class="hide-s">' + (r.pos && r.pos.length ? r.pos.slice(0, 4).join(', ') : '') + '</td>' : '') + '</tr>';
    }).join('');
    var roster = '<h2>Roster</h2><table class="tbl" style="margin-top:16px"><thead><tr><th>No.</th><th>Player</th>' + (t.hs ? '<th>Class</th><th class="hide-s">Positions</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="src">' + (t.fpn ? 'Roster from the team\'s public PlayFPN page' + (t.hs ? ', with class years and positions from SportsRecruits where the player has a public profile.' : '. Players 14U and under are shown by first name and last initial.') : 'Players with a public SportsRecruits profile under this team. Full roster and coaches to be posted by the club.') + '</p>';
    var res = '';
    if (t.events.length) res += '<h2 style="margin-top:44px">Fall 2026</h2><div style="margin-top:14px">' + eventTable(t.events) + '</div>';
    if (t.prev && t.prev.events.length) res += '<h2 style="margin-top:44px">2026 season</h2><div style="margin-top:14px">' + eventTable(t.prev.events) + '</div>';
    if (res) res += '<p class="src">' + HILITE + ' Source: ' + ext(t.fpn, 'PlayFPN team page') + '.</p>';
    var side = '<div class="box"><h3>Coaches</h3>' + (t.coaches.length ? '<ul>' + t.coaches.map(function (c) { return '<li><strong>' + esc(c) + '</strong></li>'; }).join('') + '</ul>' : '<p style="margin:0">To be posted by the club.</p>') + '</div>' +
      (t.rec ? '<div class="box" style="margin-top:16px"><h3>This fall</h3><div class="bigrec">' + rec(t.rec) + '</div><p style="margin:10px 0 0;color:var(--mut);font-size:.92rem">PlayFPN events since Sep 1, 2026.</p></div>' : '') +
      '<div class="box" style="margin-top:16px"><h3>Join this team</h3><p>Tryout sign up takes two minutes.</p><a class="btn" href="tryouts.html">Tryouts</a></div>';
    var photo = t.photo ? '<div class="photo-wide"><img src="' + t.photo + '" alt="' + esc(t.name) + ' team photo"></div>' : '';
    return ph(esc(t.name), 'CT Lightning ' + t.age + ' softball.', '<a href="teams.html">Teams</a> / ' + esc(t.name), chips) +
      sec('', photo + '<div class="cols"><div>' + roster + res + '</div><aside>' + side + '</aside></div>') + band();
  };

  P.players = function () {
    var years = [2027, 2028, 2029];
    return ph('Players', 'For college coaches: CT Lightning players in the classes of 2027, 2028 and 2029. Tap a player for her page.') +
      sec('', '<div class="filters" id="pf"><button aria-pressed="true" data-y="all">All classes</button>' + years.map(function (y) { return '<button aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '<button aria-pressed="false" data-y="open">Uncommitted</button></div><p class="count" id="pcount"></p><div class="pgrid" id="pgrid"></div>' +
        '<p class="src">Names, class years, numbers and positions from the club\'s public SportsRecruits and PlayFPN pages. No player photos are shown on this sample. ' + ext(C.sr, 'CT Lightning on SportsRecruits') + '.</p>') +
      sec('sec--mist', head('Recruiting pages', 'One page per player', 'Each player can have a full recruiting page: measurables, schedule, video links and a coach contact. Here is one filled with made up details so you can see it.') + '<a class="btn btn--ink" href="player.html?id=sample">See the sample player page</a>');
  };
  function playersInit() {
    var grid = document.getElementById('pgrid'), cnt = document.getElementById('pcount');
    function draw(y) {
      var list = D.players.filter(function (p) { return y === 'all' ? true : y === 'open' ? !p.commit : String(p.grad) === y; });
      grid.innerHTML = list.map(playerCard).join('');
      cnt.textContent = list.length + ' players';
    }
    document.getElementById('pf').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      draw(b.getAttribute('data-y'));
    });
    draw('all');
  }

  P.player = function () {
    var id = qs('id'), sample = id === 'sample' || !id;
    var p = sample ? D.samplePlayer : D.players.filter(function (x) { return x.slug === id; })[0];
    if (!p) { p = D.samplePlayer; sample = true; }
    var t = team(p.team);
    document.title = p.name + ' | CT Lightning Softball';
    var chips = '<span class="chip">Class of ' + p.grad + '</span>' + (p.n ? '<span class="chip">#' + esc(p.n) + '</span>' : '') + (p.commit ? '<span class="chip chip--gold">Committed: ' + esc(p.commit) + '</span>' : '');
    var facts = '<table class="tbl"><tbody>' +
      '<tr><td style="width:42%">Team</td><td><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></td></tr>' +
      '<tr><td>Class</td><td><strong>' + p.grad + '</strong></td></tr>' +
      (p.n ? '<tr><td>Number</td><td><strong>' + esc(p.n) + '</strong></td></tr>' : '') +
      '<tr><td>Positions</td><td><strong>' + (p.pos.length ? p.pos.join(', ') : 'On request') + '</strong></td></tr>' +
      (sample ? '<tr><td>Bats / Throws</td><td><strong>' + p.bats + ' / ' + p.throws + '</strong> ' + smp() + '</td></tr>' : '') +
      (p.commit ? '<tr><td>College</td><td><strong>' + esc(p.commit) + '</strong></td></tr>' : '') +
      '</tbody></table>';
    var main;
    if (sample) {
      main = '<h2>The basics</h2><div style="margin-top:14px">' + facts + '</div>' +
        '<h2 style="margin-top:44px">Measurables ' + smp() + '</h2><table class="tbl" style="margin-top:14px"><tbody>' + p.measurables.map(function (m) { return '<tr><td style="width:42%">' + m[0] + '</td><td><strong>' + m[1] + '</strong></td></tr>'; }).join('') + '</tbody></table>' +
        '<h2 style="margin-top:44px">About ' + smp() + '</h2><p style="margin-top:12px" class="lead">' + p.about + '</p>' +
        '<h2 style="margin-top:44px">Where to see her ' + smp() + '</h2><table class="tbl" style="margin-top:14px"><tbody>' + p.schedule.map(function (s) { return '<tr><td>' + s + '</td></tr>'; }).join('') + '</tbody></table>';
    } else {
      main = '<h2>The basics</h2><div style="margin-top:14px">' + facts + '</div>' +
        '<p class="src">Shown here is only what is already public on the club\'s SportsRecruits and PlayFPN pages. Video and the full profile: ' + ext('https://sportsrecruits.com/athlete/' + p.slug, esc(p.name) + ' on SportsRecruits') + '.</p>' +
        '<p style="margin-top:22px">Want to see what a full recruiting page looks like? <a href="player.html?id=sample">Open the sample player page</a>.</p>';
    }
    var side = '<div class="box"><h3>College coaches</h3><p>Ask the club about this player. Messages go to the club recruiting staff, never to the player.</p>' +
      '<form class="form" id="coachForm" novalidate>' + field('cf_name', 'Your name') + field('cf_school', 'College program') + field('cf_email', 'Email', 'email') + '<button class="btn" type="submit">Send to the club</button>' + formNote() + '</form></div>';
    return ph(esc(p.name), sample ? 'A made up player, shown so you can see what a recruiting page holds.' : 'CT Lightning ' + esc(t.name) + '.', '<a href="players.html">Players</a> / ' + esc(p.name), chips + (sample ? ' ' + smp('Sample page') : '')) +
      sec('', '<div class="cols"><div>' + main + '</div><aside>' + side + '</aside></div>');
  };

  P.commits = function () {
    var out = '';
    [2027, 2026].forEach(function (y) {
      var list = D.commits.filter(function (c) { return c.grad === y; });
      out += '<h2 class="agehead">Class of ' + y + '</h2><p class="count" style="margin-top:-4px">' + list.length + ' commits</p><div class="pgrid" style="margin-bottom:40px">' + list.map(commitCard).join('') + '</div>';
    });
    var by = {}; D.commits.forEach(function (c) { by[c.college] = (by[c.college] || 0) + 1; });
    var cols = Object.keys(by).sort(function (a, b) { return by[b] - by[a] || a.localeCompare(b); });
    return ph('College commits', 'Twenty CT Lightning players from the classes of 2026 and 2027 have committed to play in college.', null, '<span class="chip chip--gold">6 NCAA Division I</span><span class="chip">6 Division II</span><span class="chip">7 Division III</span><span class="chip">1 NAIA</span>') +
      sec('', out + '<p class="src">Commitments as listed on the club\'s ' + ext(C.srCommits, 'SportsRecruits commits page') + ' on Dec 24, 2026. "On the 2027 roster" means the player appears on that college\'s published softball roster for the 2027 season.</p>') +
      sec('sec--blue', head('Where they are going', cols.length + ' colleges', '') + '<ul class="colleges">' + cols.map(function (c) { return '<li>' + esc(c) + '<span>' + by[c] + (by[c] > 1 ? ' players' : ' player') + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--mist', head('College connections', 'Programs in contact', 'College programs that have connected with CT Lightning staff on SportsRecruits.') + '<table class="tbl"><tbody>' + D.connections.map(function (c) { return '<tr><td><strong>' + esc(c[0]) + '</strong></td><td style="white-space:nowrap">' + c[1] + '</td></tr>'; }).join('') + '</tbody></table>');
  };

  P.schedule = function () {
    var fall = '';
    D.teams.forEach(function (t) {
      if (!t.events.length) return;
      fall += '<tr><td colspan="4" style="padding-top:22px;border-bottom:3px solid var(--ink)"><a href="team.html?id=' + t.id + '" style="font-family:var(--disp);font-style:italic;font-weight:900;font-size:1.7rem;text-transform:uppercase;color:var(--ink)">' + esc(t.name) + '</a> <span class="tag">' + rec(t.rec) + '</span></td></tr>' + eventRows(t.events);
    });
    var hist = D.history.map(function (h) {
      return '<tr><td colspan="4" style="padding-top:22px;border-bottom:3px solid var(--ink)"><span style="font-family:var(--disp);font-style:italic;font-weight:900;font-size:1.7rem;text-transform:uppercase">' + esc(h.team) + '</span> <span class="tag tag--gold">' + rec(h.rec) + ' in ' + h.season + '</span></td></tr>' + eventRows(h.events);
    }).join('');
    var up = '<table class="tbl"><thead><tr><th>Date</th><th>What</th><th class="hide-s">Teams</th></tr></thead><tbody>' + D.sampleSchedule.map(function (s) { return '<tr><td style="white-space:nowrap"><strong>' + fmt(s.date) + '</strong></td><td>' + esc(s.what) + ' ' + smp() + '<small>' + esc(s.where) + '</small></td><td class="hide-s">' + esc(s.teams) + '</td></tr>'; }).join('') + '</tbody></table>';
    return ph('Schedule and results', 'Fall 2026 results by team, program highlights from earlier seasons, and what is next.') +
      sec('', head('Results', 'Fall 2026', HILITE) + '<table class="tbl"><tbody>' + fall + '</tbody></table><p class="src">From public PlayFPN team pages, events since Sep 1, 2026.</p>') +
      sec('sec--mist', head('Coming up', 'Next on the calendar', 'The 2027 schedule is not public yet. These rows are made up to show how the calendar reads on a phone.') + up) +
      sec('', head('Program highlights', 'Earlier seasons', 'First, second and third place finishes from 2023, 2025 and 2026 PlayFPN seasons.') + '<table class="tbl"><tbody>' + hist + '</tbody></table><p class="src">' + HILITE + ' From public PlayFPN team pages. A PlayFPN season runs Sep 1 to Aug 31.</p>', 'history');
  };

  P.tryouts = function () {
    var picks = D.sampleTryouts.map(function (s) { return '<label class="pick"><input type="radio" name="session" value="' + s.id + '"><span><b>' + s.age + '</b><small>' + fmtDay(s.date) + ', ' + s.time + '</small></span>' + smp() + '</label>'; }).join('');
    return ph('Tryouts', 'CT Lightning fields teams from 10U through 18U Gold. Pick your age group and sign up below.') +
      sec('', '<div class="cols"><div>' + head('Sign up', 'Tryout sign up', 'The 2026-27 tryouts ran July 20 to 30, 2026 at Panthorn Park, 485 Burritt Street, Plantsville, with check in at 5:30 PM and tryouts from 6:00 to 8:00 PM. The dates below are made up for this sample until the club posts next summer.') +
        '<form class="form" id="tryForm" novalidate><fieldset class="fld" style="border:0;padding:0;margin:0"><legend>Pick a session</legend><div class="picks">' + picks + '</div></fieldset>' +
        '<div class="form__row">' + field('t_first', 'Player first name') + field('t_last', 'Player last name') + '</div>' +
        '<div class="form__row">' + field('t_grad', 'Graduation year', 'text', 'inputmode="numeric" maxlength="4"') + select('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility']) + '</div>' +
        '<div class="form__row">' + field('t_parent', 'Parent or guardian name') + field('t_email', 'Parent email', 'email') + '</div>' +
        field('t_team', 'Current team (if any)') +
        '<button class="btn" type="submit">Sign up for tryouts</button>' + formNote() + '</form></div>' +
        '<aside><div class="box"><h3>Age groups</h3><ul>' + ['18U Gold and 18U', '16U', '14U National and 14U Regional', '12U and 11U', '10U'].map(function (a) { return '<li><strong>' + a + '</strong></li>'; }).join('') + '</ul></div>' +
        '<div class="box" style="margin-top:16px"><h3>What to bring ' + smp() + '</h3><ul><li>Glove, bat, helmet and cleats</li><li>Catchers bring full gear</li><li>Water</li><li>Be there 20 minutes early to check in</li></ul></div></aside></div>') +
      sec('sec--mist', head('Why here', 'What the record says', '') + '<div class="proof"><div><b>20</b><div><strong>college commits</strong><span>Classes of 2026 and 2027.</span></div></div><div><b>18-0</b><div><strong>18U Gold 2025</strong><span>A perfect PlayFPN season.</span></div></div><div><b>6-1</b><div><strong>18U Gold Hoag</strong><span>2026 Fastpitch Nation Cup champions.</span></div></div></div>');
  };

  P.register = function () {
    var ages = D.teams.map(function (t) { return t.name; });
    return ph('Register', 'For players who have been offered a spot. This shows how sign up and paperwork can run online.', null, smp('Sample page')) +
      sec('', '<ol class="steps"><li aria-current="step">1 Player</li><li>2 Family</li><li>3 Agree</li></ol>' +
        '<form class="form" id="regForm" novalidate>' +
        '<div class="form__row">' + field('r_first', 'Player first name') + field('r_last', 'Player last name') + '</div>' +
        '<div class="form__row">' + select('r_team', 'Team', ages) + field('r_num', 'Jersey number wanted', 'text', 'inputmode="numeric" maxlength="2"') + '</div>' +
        '<div class="form__row">' + field('r_grad', 'Graduation year', 'text', 'inputmode="numeric" maxlength="4"') + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
        '<div class="form__row">' + field('r_parent', 'Parent or guardian name') + field('r_email', 'Parent email', 'email') + '</div>' +
        '<label class="pick" style="grid-template-columns:26px 1fr"><input type="checkbox" id="r_ok"><span><b>I have read the club code of conduct</b><small>The club\'s own documents would be linked here.</small></span></label>' +
        '<button class="btn" type="submit">Finish registration</button>' +
        '<p class="form__note">Sample form. No payment is taken on this page and nothing you type is sent or saved anywhere. Fees and payment are set by the club.</p></form>');
  };

  P.coaches = function () {
    var staff = D.staff.map(function (s) {
      return '<div class="sc"><div class="sc__ph">' + (s.photo ? '<img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy">' : '<span>' + ini(s.name) + '</span>') + '</div><div><h3>' + esc(s.name) + '</h3><p>' + esc(s.role) + '</p></div></div>';
    }).join('');
    var list = D.teams.filter(function (t) { return t.coaches.length; }).map(function (t) { return '<div><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a><span>' + t.coaches.map(esc).join(', ') + '</span></div>'; }).join('');
    return ph('Coaches and club', 'CT Lightning is a girls travel softball club based in Southington, Connecticut, with teams from 10U through 18U Gold.') +
      sec('', head('The club', 'Southington softball, 10U to college', '') +
        '<div class="cols cols--even"><div><p class="lead">CT Lightning teams play a full fall and summer tournament schedule against teams from across New England and New York, including the Fastpitch Nation college showcases.</p><p>The older teams are built around recruiting. Twenty players from the classes of 2026 and 2027 have committed to college programs, and the club keeps a recruiting director and a recruiting coordinator on staff.</p><p>The younger teams have been winning too. The 10U group went 24-3-1 in the 2026 season and won the PlayFPN Northeast States Championship.</p></div>' +
        '<div class="proof" style="grid-template-columns:1fr;border-top-width:4px"><div style="grid-template-columns:118px 1fr;padding:18px 0;border-left:0;border-bottom:1px solid var(--line)"><b style="font-size:4.6rem">20</b><div><strong>college commits</strong><span>Classes of 2026 and 2027.</span></div></div><div style="grid-template-columns:118px 1fr;padding:18px 0;border-left:0;border-bottom:1px solid var(--line)"><b style="font-size:4.6rem">10</b><div><strong>college programs connected</strong><span>On SportsRecruits, from Sacred Heart to South Florida.</span></div></div><div style="grid-template-columns:118px 1fr;padding:18px 0;border-left:0"><b style="font-size:4.6rem">24-3</b><div><strong>10U in 2026</strong><span>24-3-1 with three titles.</span></div></div></div></div>') +
      sec('sec--mist', head('Leadership', 'Directors and recruiting staff', 'Names and titles as the club lists them on SportsRecruits.') + '<div class="sgrid">' + staff + '</div>') +
      sec('', head('By team', 'Coaching staffs', 'Fall 2026 staffs as listed on each team\'s public PlayFPN roster.') + '<div class="clist">' + list + '</div>') + band();
  };

  P.photos = function () {
    var g = D.photos.gallery;
    var gal = g.length ? '<div class="gal">' + g.map(function (x) { return '<button data-full="' + x.src + '" aria-label="Open photo"><img src="' + x.src + '" alt="' + esc(x.alt || 'CT Lightning photo') + '" loading="lazy"></button>'; }).join('') + '</div>' :
      '<div class="box" style="max-width:44rem"><h3>Game and team photos</h3><p style="margin:0">This sample was built without copying photos from the club\'s social pages. On the finished site this page fills with the club\'s own team and tournament photos, grouped by team and by season, and every team page gets its team photo.</p></div>';
    return ph('Photos', 'Team photos, tournament weekends and signing days.') +
      sec('', gal) +
      sec('sec--mist', head('The marks', 'Club logos', 'Tap a logo to see it full size.') + '<div class="marks">' + D.marks.map(function (m) { return '<div class="mark" data-full="' + m.src + '" tabindex="0" role="button" aria-label="Open ' + esc(m.name) + '"><div><img src="' + m.src + '" alt="' + esc(m.name) + '" loading="lazy"></div><b>' + esc(m.name) + '</b><small>' + esc(m.note) + '</small></div>'; }).join('') + '</div>');
  };

  P.news = function () {
    var id = qs('id'), n = id && D.news.filter(function (x) { return x.id === id; })[0];
    if (n) {
      document.title = n.title + ' | CT Lightning Softball';
      return ph(esc(n.title), '', '<a href="news.html">News</a> / ' + n.tag, '<span class="chip' + (n.tag === 'Title' ? ' chip--gold' : '') + '">' + n.tag + '</span>' + (n.undated ? '' : '<span class="chip">' + fmt(n.date) + '</span>')) +
        sec('', '<div class="article">' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<p><a class="btn" href="' + n.link + '">' + esc(n.linkText) + '</a></p><p class="src">Written for this sample from public PlayFPN and SportsRecruits results. Not a club statement.</p></div>') +
        sec('sec--mist', head('More', 'More news', '') + '<div class="ngrid">' + D.news.filter(function (x) { return x !== n; }).slice(0, 3).map(newsCard).join('') + '</div>');
    }
    return ph('News', 'Titles, showcase weekends and commitments.') + sec('', '<div class="ngrid">' + D.news.map(newsCard).join('') + '</div><p class="src">Stories written for this sample from public PlayFPN and SportsRecruits results. Not club statements.</p>') + band();
  };

  P.contact = function () {
    return ph('Contact', 'Questions about tryouts, teams or recruiting. Send a note and the right person gets back to you.') +
      sec('', '<div class="cols"><div><form class="form" id="contactForm" novalidate>' +
        '<div class="form__row">' + field('c_name', 'Your name') + field('c_email', 'Email', 'email') + '</div>' +
        select('c_about', 'What is this about?', ['Tryouts', 'A team', 'College recruiting', 'Sponsoring the club', 'Something else']) +
        '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" name="c_msg"></textarea></div>' +
        '<button class="btn" type="submit">Send message</button>' + formNote() + '</form></div>' +
        '<aside><div class="box"><h3>CT Lightning</h3><ul><li><strong>' + C.town + '</strong><small>Girls travel softball, 10U to 18U Gold</small></li><li><strong>President</strong><small>Pete Cowen</small></li><li><strong>Recruiting</strong><small>Dennis Insogna, Organizational Recruiting Director</small></li></ul></div>' +
        '<div class="box" style="margin-top:16px"><h3>Find the club</h3><ul><li>' + ext(C.official, 'Official club site') + '</li><li>' + ext(C.sr, 'CT Lightning on SportsRecruits') + '</li></ul></div></aside></div>');
  };

  /* draw */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button type="button" id="lbClose">Close</button><img alt=""></div>';
  if (page === 'players') playersInit();

  var btn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  btn.addEventListener('click', function () {
    var open = sheet.hidden; sheet.hidden = !open; btn.setAttribute('aria-expanded', String(open)); btn.querySelector('span').textContent = open ? 'Close' : 'Menu'; document.body.style.overflow = open ? 'hidden' : '';
  });

  var lb = document.getElementById('lb');
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-full]');
    if (f) { lb.querySelector('img').src = f.getAttribute('data-full'); lb.hidden = false; document.body.style.overflow = 'hidden'; return; }
    if (!lb.hidden && (e.target === lb || e.target.id === 'lbClose')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.mark[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* sample forms: check the basics, then show a confirmation. Nothing is sent or stored. */
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function wire(id, need, build) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var old = f.querySelector('.form__err'); if (old) old.remove();
      var miss = need.filter(function (n) { return n[0] === '@' ? !document.querySelector(n.slice(1)) : !val(n); });
      if (miss.length) {
        var p = document.createElement('p'); p.className = 'form__err'; p.setAttribute('role', 'alert'); p.style.cssText = 'margin:0;font-weight:700;color:#a11a1a';
        p.textContent = miss[0][0] === '@' ? 'Please make a choice above first.' : 'Please fill in every field above.';
        f.insertBefore(p, f.querySelector('button[type=submit]'));
        if (miss[0][0] !== '@') document.getElementById(miss[0]).focus();
        return;
      }
      var box = document.createElement('div'); box.innerHTML = build(); f.replaceWith(box.firstChild);
      var d = document.querySelector('.done'); if (d) { d.focus(); d.scrollIntoView({ block: 'center' }); }
    });
  }
  wire('tryForm', ['@input[name=session]:checked', 't_first', 't_last', 't_parent', 't_email'], function () {
    var s = D.sampleTryouts.filter(function (x) { return x.id === document.querySelector('input[name=session]:checked').value; })[0];
    return done('You are on the list', [esc(val('t_first')) + ' ' + esc(val('t_last')) + ' is signed up for ' + s.age + ' tryouts.', fmtDay(s.date) + ', ' + s.time + '. A confirmation would go to ' + esc(val('t_email')) + '.']);
  });
  wire('regForm', ['r_first', 'r_last', 'r_parent', 'r_email', '@#r_ok:checked'], function () {
    return done('Registration received', [esc(val('r_first')) + ' ' + esc(val('r_last')) + ', ' + esc(val('r_team')) + '.', 'The club would follow up at ' + esc(val('r_email')) + ' with next steps.']);
  });
  wire('contactForm', ['c_name', 'c_email', 'c_msg'], function () { return done('Thanks, ' + esc(val('c_name').split(' ')[0]), ['Your note about "' + esc(val('c_about')) + '" would go to the club.']); });
  wire('coachForm', ['cf_name', 'cf_school', 'cf_email'], function () { return done('Sent to the club', ['The recruiting staff would reply to ' + esc(val('cf_email')) + '.']); });
})();
