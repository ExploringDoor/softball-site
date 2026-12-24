/* Nebraska Echoes Fastpitch sample site. Plain JS, no build step. Content lives in data.js and gen.js. */
(function () {
  'use strict';
  var D = window.NE, G = window.NE_GEN, C = D.club, P = {};
  var page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function nice(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function span(a, b) { var x = dt(a), y = dt(b); return x.getMonth() === y.getMonth() ? MONL[x.getMonth()] + ' ' + x.getDate() + (a === b ? '' : ' to ' + y.getDate()) : MONL[x.getMonth()] + ' ' + x.getDate() + ' to ' + MONL[y.getMonth()] + ' ' + y.getDate(); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function pad(n) { return ('00' + n).slice(-3); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function team(id) { return G.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' Echoes ' + t.name; }
  function post(id) { return G.feed.filter(function (f) { return f[0] === id; })[0]; }
  function stitch() { return '<div class="stitch" aria-hidden="true"></div>'; }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  /* A photo box that keeps the picture's own shape, so nobody's head is ever cut off. */
  function ph(id, cap, cls) {
    var f = post(id); if (!f) return '';
    return '<figure class="ph ' + (cls || '') + '"><button class="ph__b" style="aspect-ratio:' + f[4] + '/' + f[5] + '" data-full="img/photos/' + pad(id) + '.webp" data-cap="' + esc(cap == null ? f[2] : cap) + '" aria-label="Open photo"><img src="img/thumbs/' + pad(id) + '.webp" alt="' + esc(cap == null ? f[2] : cap) + '" loading="lazy" width="' + f[4] + '" height="' + f[5] + '"></button>' + (cap === '' ? '' : '<figcaption>' + esc(cap == null ? f[2] : cap) + '</figcaption>') + '</figure>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p) { return '<header class="shead">' + (k ? kick(k) : '') + '<h2>' + h + '</h2>' + stitch() + (p ? '<p class="lede">' + p + '</p>' : '') + '</header>'; }
  function top(k, h, p) { return '<section class="top"><div class="wrap">' + kick(k) + '<h1>' + h + '</h1>' + stitch() + (p ? '<p class="lede">' + p + '</p>' : '') + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function note() { return '<p class="fnote">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function reach(dark) {
    return '<div class="reach' + (dark ? ' reach--dark' : '') + '"><a class="btn btn--red" href="' + tel(C.phone) + '">Call Tony Larry, ' + C.phone + '</a><a class="btn btn--line" href="sms:' + C.phone.replace(/\D/g, '') + '">Text</a><a class="btn btn--line" href="mailto:' + C.email + '">Email</a></div>';
  }

  var NAV = [['teams.html', 'Teams', 'teams team'], ['players.html', 'Players', 'players player'], ['history.html', 'History', 'history'], ['alumni.html', 'Alumni', 'alumni'], ['schedule.html', 'Schedule', 'schedule'], ['camps.html', 'Camps', 'camps'], ['tryouts.html', 'Tryouts', 'tryouts']];
  var MORE = [['about.html', 'Coaches and about', 'about'], ['facility.html', 'Facility', 'facility'], ['earlybird.html', 'Earlybird Tournament', 'earlybird'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['register.html', 'Register', 'register'], ['contact.html', 'Contact', 'contact']];
  function link(n) { return '<a href="' + n[0] + '"' + (n[2].split(' ').indexOf(page) > -1 ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="hdr"><div class="wrap hdr__in"><a class="hdr__logo" href="index.html" aria-label="Nebraska Echoes home"><img src="img/logo.png" alt="Nebraska Echoes" width="1100" height="523"></a>' +
      '<nav class="hdr__nav" aria-label="Main">' + NAV.map(link).join('') + '<details class="more"><summary>More</summary><div class="more__p">' + MORE.map(link).join('') + '</div></details></nav>' +
      '<button class="hdr__btn" id="menuBtn" aria-expanded="false" aria-controls="menu">Menu</button></div>' +
      '<nav class="menu" id="menu" hidden aria-label="All pages"><div class="wrap">' + NAV.concat(MORE).map(link).join('') + '<a class="btn btn--red" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></nav></header>';
  }
  function footer() {
    return '<footer class="ftr"><div class="wrap ftr__in"><p><b>' + C.name + '</b> &nbsp;' + C.legal + ', a non-profit 501(c)(3). ' + C.where + '. <a href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp;<a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '<p class="ftr__l">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</p>' +
      '<p class="ftr__s">Sample site built for Nebraska Echoes Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" id="lb" hidden role="dialog" aria-label="Photo"><button class="lb__x" id="lbx" aria-label="Close">Close</button><img id="lbi" alt=""><p id="lbc"></p></div>';
  }
  function teamCard(t) {
    return '<a class="tc" href="team.html?id=' + t.id + '"><span class="tc__a">' + t.age + '</span><span class="tc__b"><b>Echoes ' + esc(t.name) + '</b><i>USSSA ' + t.age.replace('U', '') + ' and under ' + t.cls + '</i><i>Manager: ' + esc(t.coach) + '</i></span>' + (t.rec ? '<span class="tc__r"><b>' + t.rec + '</b><i>fall 2026</i></span>' : '<span class="tc__r tc__r--go" aria-hidden="true">View</span>') + '</a>';
  }
  function titlesByYear() { var o = {}; G.titles.forEach(function (t) { var y = t[0].slice(0, 4); (o[y] = o[y] || []).push(t); }); return o; }
  function evRow(e, only) {
    var d = dt(e.s);
    return '<li class="ev"><div class="ev__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div><div class="ev__b"><b>' + esc(e.n) + '</b><i>' + span(e.s, e.e) + ', ' + d.getFullYear() + ' &nbsp;' + esc(e.l) + (e.st ? ' &nbsp;USSSA ' + esc(e.st) : '') + '</i>' +
      (only ? '' : '<span class="chips">' + e.teams.map(function (id) { var t = team(id); return '<a href="team.html?id=' + id + '">' + t.age + ' ' + esc(t.name) + '</a>'; }).join('') + '</span>') + '</div></li>';
  }

  /* ---------- HOME ---------- */
  P.home = function () {
    var wins = G.feed.filter(function (f) { return f[3] === 'win'; }).slice(0, 9);
    var next = G.events.filter(function (e) { return e.s >= '2026-12-23'; }).slice(0, 4);
    return '<section class="hero"><div class="wrap hero__in"><div class="hero__t">' +
      '<p class="pennant">Est. 1985 &nbsp;Papillion, Nebraska</p>' +
      '<h1>Girls fastpitch,<br><em>forty years strong.</em></h1>' +
      '<p class="lede">Nebraska Echoes has been turning Omaha area girls into college softball players since 1985. Thirteen teams from 8U to 18U, our own indoor facility, and two fields nobody else gets to use.</p>' +
      '<div class="hero__c"><a class="btn btn--red" href="tryouts.html">Ask about a tryout</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div>' +
      '<div class="hero__p">' + ph(0, '14U Echoes Fittje, champions at the USSSA Haunt the Diamond, November 2026', 'ph--frame') + '</div></div></section>' +
      '<section class="facts"><div class="wrap facts__in">' +
      '<a href="history.html"><b>1985</b><span>Founded in Omaha</span></a>' +
      '<a href="teams.html"><b>13</b><span>Teams this season, 8U to 18U</span></a>' +
      '<a href="alumni.html"><b>56</b><span>College commitments the club posted, 2003 to 2013</span></a>' +
      '<a href="earlybird.html"><b>31st</b><span>Echoes Earlybird Tournament, April 9 to 11, 2027</span></a>' +
      '</div></section>' +
      sec('', head('The trophy shelf', 'Winning lately', 'Straight from the club\'s own posts. Tap a photo to see it full size.') +
        '<div class="shelf">' + wins.map(function (f) { return ph(f[0], null, 'ph--shelf'); }).join('') + '</div><p class="more-l"><a href="history.html#titles">All 56 first place finishes since 2015</a> &nbsp;<a href="photos.html">All photos</a></p>') +
      sec('sec--navy', '<div class="two"><div>' + kick('Since 1985') + '<h2>The team Peaches James played for</h2>' + stitch() +
        '<p>Before she was a Nebraska All-American with her No. 42 retired by the Huskers, Peaches James pitched for the Echoes Spirit, who finished second at the 2000 ASA nationals. She came back to coach the 18U team with Tony Larry in 2006 and 2007, and today she helps coach her daughter on an Echoes team.</p>' +
        '<p>That is the Echoes story in one player. The rest of it is 716 wins in the 16 seasons of records the club posted, a 5th place finish at ASA Nationals, state titles, and a long list of girls who went on to play in college.</p>' +
        '<p><a class="btn btn--cream" href="history.html">Read the history</a> <a class="btn btn--line" href="alumni.html">See the alumni</a></p></div>' +
        '<div>' + ph(3, 'Echoes players with Peaches James at her Papillion La Vista jersey retirement, August 2026', 'ph--frame') + '</div></div>') +
      sec('', head('2026 to 2027', 'Thirteen teams', 'Every team is named for its coach, the way Echoes has always done it. Team list and records from USSSA.') +
        '<div class="tgrid">' + G.teams.map(teamCard).join('') + '</div>') +
      sec('sec--paper', '<div class="two two--top"><div>' + head('What is next', 'On the calendar') + '<ul class="evs">' + next.map(function (e) { return evRow(e); }).join('') + '</ul><p class="more-l"><a href="schedule.html">Full schedule</a></p></div>' +
        '<div>' + head('Camps and training', 'A free camp every June') + '<p>The club runs a free youth fastpitch camp for 8 and under and 10 and under players at The Diamond, and private lessons are available all year.</p>' + ph(53, 'Inside The Diamond, the Echoes indoor facility in Papillion', '') + '<p class="more-l"><a href="camps.html">Camps and sign up</a> &nbsp;<a href="facility.html">The facility</a></p></div></div>') +
      sec('sec--red', '<div class="cta"><div><h2>Team openings</h2><p>Contact Tony Larry for a private tryout. Group tryouts are held at Karen Park each June.</p></div>' + reach(true) + '</div>');
  };

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    var groups = [['High school', function (t) { return t.n >= 15; }], ['14U and 13U', function (t) { return t.n === 14 || t.n === 13; }], ['12U and under', function (t) { return t.n <= 12; }]];
    return top('2026 to 2027 season', 'Teams', 'Thirteen Echoes teams are registered with USSSA for the 2027 season, from 8 and under to 18 and under. The club keeps its size on purpose, so every player gets real instruction.') +
      groups.map(function (g) { return sec('', '<h2 class="h3">' + g[0] + '</h2><div class="tgrid">' + G.teams.filter(g[1]).map(teamCard).join('') + '</div>'); }).join('') +
      sec('sec--paper', '<p class="src">Team list, classes, managers and fall records are from the public USSSA team pages for season 2027. Two extra USSSA entries named "Nebraska Echoes Fall" are fall ball rosters of these same teams and are not counted.</p>');
  };
  P.team = function () {
    var t = team(qs('id')) || G.teams[0];
    var ups = G.events.filter(function (e) { return e.teams.indexOf(t.id) > -1; });
    var hs = t.n >= 15;
    var roster = t.roster.length ? '<div class="tbl"><table><thead><tr><th>Player</th><th>Position</th><th>B / T</th></tr></thead><tbody>' + t.roster.map(function (p) {
      return '<tr><td>' + (p.id ? '<a href="player.html?id=' + p.id + '">' + esc(p.n) + '</a>' : esc(p.n)) + '</td><td>' + (p.pos.length ? esc(p.pos.join(', ')) : '<span class="dim">to be added</span>') + '</td><td>' + (p.b || p.t ? (p.b || '?') + ' / ' + (p.t || '?') : '<span class="dim">to be added</span>') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="src">Roster from the team\'s public USSSA page. ' + (hs ? 'Tap a player for her recruiting page.' : 'Players on teams 14U and under are shown by first name and last initial.') + ' Jersey numbers and grad years are not public yet, so those columns are ready and waiting.</p>'
      : '<p>This team\'s roster has not been posted on USSSA yet. The page is ready for it.</p>';
    var res = t.res.length ? t.res.map(function (r) {
      return '<div class="res"><div class="res__h"><b>' + esc(r.e) + '</b><span>' + nice(r.d) + ' &nbsp;' + esc(r.l) + '</span><em>' + r.w + '-' + r.L + (r.t ? '-' + r.t : '') + (r.pl === 1 ? ' &nbsp;Champions' : '') + '</em></div><ul>' + r.g.map(function (g) {
        return '<li><i class="' + (g[1] === 'W' ? 'w' : 'l') + '">' + g[1] + '</i><b>' + (g[1] === 'W' ? g[2] + '-' + g[3] : g[3] + '-' + g[2]) + '</b><span>' + esc(g[4]) + '</span></li>';
      }).join('') + '</ul></div>';
    }).join('') : '<p>No games played yet this season. Scores from USSSA will show here.</p>';
    return '<section class="top top--team"><div class="wrap"><p class="crumb"><a href="teams.html">Teams</a></p><div class="thead"><span class="thead__a">' + t.age + '</span><div><h1>Echoes ' + esc(t.name) + '</h1><p class="lede">USSSA ' + t.n + ' and under ' + t.cls + ' &nbsp;Manager: ' + esc(t.coach) + (t.rec ? ' &nbsp;Fall 2026: ' + t.rec : '') + '</p></div></div>' + stitch() + '</div></section>' +
      (t.ph > -1 ? sec('sec--tight', ph(t.ph, t.phc, 'ph--wide')) : '') +
      sec('', '<div class="two two--top"><div><h2 class="h3">Roster</h2>' + roster + '</div><div><h2 class="h3">Fall 2026 results</h2>' + res + '<h2 class="h3 mt">Coming up</h2>' + (ups.length ? '<ul class="evs">' + ups.map(function (e) { return evRow(e, true); }).join('') + '</ul>' : '<p>Nothing entered yet.</p>') + '<p class="src">Results and entries from USSSA.</p></div></div>') +
      sec('sec--red', '<div class="cta"><div><h2>Want to play for ' + t.age + ' ' + esc(t.name) + '?</h2><p>Contact Tony Larry for a private tryout.</p></div>' + reach(true) + '</div>');
  };

  /* ---------- PLAYERS ---------- */
  function initials(n) { return n.split(' ').map(function (x) { return x[0]; }).slice(0, 2).join('').toUpperCase(); }
  function pcard(p) { var t = team(p.team); return '<a class="pc" href="player.html?id=' + p.id + '" data-team="' + p.team + '" data-pos="' + esc(p.pos.join(' ')) + '"><span class="pc__i">' + initials(p.n) + '</span><span class="pc__b"><b>' + esc(p.n) + '</b><i>' + t.age + ' ' + esc(t.name) + '</i><i>' + (p.pos.length ? esc(p.pos.join(', ')) : 'Position to be added') + (p.b ? ' &nbsp;' + p.b + ' / ' + (p.t || '?') : '') + '</i></span></a>'; }
  P.players = function () {
    var hs = G.teams.filter(function (t) { return t.n >= 15; });
    return top('For college coaches', 'Players', G.players.length + ' high school age Echoes players on five teams. Names, positions and bats and throws are from the public USSSA rosters. Each player has a page ready for her measurables, stats and video.') +
      sec('', '<div class="filters"><div class="fld"><label for="pf_t">Team</label><select id="pf_t"><option value="">All teams</option>' + hs.map(function (t) { return '<option value="' + t.id + '">' + tname(t) + '</option>'; }).join('') + '</select></div>' +
        '<div class="fld"><label for="pf_p">Position</label><select id="pf_p"><option value="">Any position</option>' + ['Pitcher', 'Catcher', '1st Base', '2nd Base', '3rd Base', 'Shortstop', 'Outfield', 'Center Field', 'Utility'].map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div><p class="filters__n" id="pf_n"></p></div>' +
        '<div class="pgrid" id="pgrid"><a class="pc pc--s" href="player.html?id=sample" data-team="" data-pos=""><span class="pc__i">SP</span><span class="pc__b"><b>Sample Player</b><i>See what a full recruiting page looks like</i><i>' + smp('Sample page') + '</i></span></a>' + G.players.map(pcard).join('') + '</div>') +
      sec('sec--navy', '<div class="cta"><div><h2>Recruiting a player?</h2><p>Tony Larry will put you in touch with her coach and family. NCSA recruiting membership is part of every 14U to 18U player\'s fee.</p></div>' + reach(true) + '</div>');
  };
  P.player = function () {
    var id = qs('id'), S = D.samplePlayer;
    if (id === 'sample' || !id) {
      var t = team(S.team);
      return '<section class="top top--player"><div class="wrap"><p class="crumb"><a href="players.html">Players</a></p><p class="sbar">Sample page. This player is not real. Every number below is made up to show what a full recruiting page can hold.</p>' +
        '<div class="phead"><span class="phead__i">' + S.initials + '</span><div><p class="kick">Class of ' + S.grad + ' &nbsp;' + smp() + '</p><h1>' + S.name + '</h1><p class="lede">' + S.pos + ' &nbsp;Bats / throws ' + S.bt + ' &nbsp;' + S.ht + '</p><p class="phead__t"><a href="team.html?id=' + t.id + '">' + tname(t) + '</a></p></div></div>' + stitch() + '</div></section>' +
        sec('', '<div class="two two--top"><div><h2 class="h3">Measurables ' + smp() + '</h2><dl class="meas">' + S.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
          '<h2 class="h3 mt">In the classroom ' + smp() + '</h2><dl class="meas meas--2"><div><dt>School</dt><dd>' + S.school + '</dd></div><div><dt>GPA</dt><dd>' + S.gpa + '</dd></div></dl><p>' + S.notes + '</p></div>' +
          '<div><h2 class="h3">Stats ' + smp() + '</h2><div class="tbl"><table class="num"><thead><tr>' + S.statCols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + S.stats.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
          '<h2 class="h3 mt">Video ' + smp() + '</h2><div class="vslot"><b>Skills video link goes here</b><span>A link out to the player\'s own video. Nothing plays on this page.</span></div>' +
          '<h2 class="h3 mt">Schedule</h2><p>Where to see her play this spring:</p><ul class="evs">' + G.events.filter(function (e) { return e.teams.indexOf(S.team) > -1; }).map(function (e) { return evRow(e, true); }).join('') + '</ul></div></div>') +
        sec('sec--navy', '<div class="cta"><div><h2>Coach contact</h2><p>Manager: ' + esc(t.coach) + '. For transcripts, schedules and a conversation with the family, start with club director Tony Larry.</p></div>' + reach(true) + '</div>');
    }
    var p = G.players.filter(function (x) { return x.id === id; })[0]; if (!p) { location.replace('players.html'); return ''; }
    var tm = team(p.team);
    function slot(l, v) { return '<div><dt>' + l + '</dt><dd>' + (v ? esc(v) : '<span class="dim">to be added</span>') + '</dd></div>'; }
    return '<section class="top top--player"><div class="wrap"><p class="crumb"><a href="players.html">Players</a></p><div class="phead"><span class="phead__i">' + initials(p.n) + '</span><div><p class="kick">' + tname(tm) + '</p><h1>' + esc(p.n) + '</h1><p class="lede">' + (p.pos.length ? esc(p.pos.join(' / ')) : 'Nebraska Echoes') + (p.b ? ' &nbsp;Bats / throws ' + p.b + ' / ' + (p.t || '?') : '') + '</p></div></div>' + stitch() + '</div></section>' +
      sec('', '<div class="two two--top"><div><h2 class="h3">Profile</h2><dl class="meas meas--2">' + slot('Team', tname(tm)) + slot('USSSA class', tm.n + ' and under ' + tm.cls) + slot('Primary position', p.pos[0]) + slot('Second position', p.pos[1]) + slot('Bats', p.b) + slot('Throws', p.t) + slot('Grad year', '') + slot('Jersey', '') + '</dl>' +
        '<p class="src">Name, team, positions and bats and throws are from the team\'s public USSSA roster. Nothing else is published about this player, so nothing else is shown.</p></div>' +
        '<div><h2 class="h3">Ready for the rest</h2><p>Once her family and coach add them, this page holds her measurables, season stats, a link to her skills video, her academics and her summer schedule.</p><p><a class="btn btn--navy" href="player.html?id=sample">See a full sample page</a></p>' +
        '<h2 class="h3 mt">Where to see her play</h2>' + (function () { var u = G.events.filter(function (e) { return e.teams.indexOf(p.team) > -1; }); return u.length ? '<ul class="evs">' + u.map(function (e) { return evRow(e, true); }).join('') + '</ul>' : '<p>Nothing entered yet.</p>'; })() + '</div></div>') +
      sec('sec--navy', '<div class="cta"><div><h2>Coach contact</h2><p>Manager: ' + esc(tm.coach) + '. College coaches can start with club director Tony Larry.</p></div>' + reach(true) + '</div>');
  };

  /* ---------- ALUMNI ---------- */
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function acard(name, line, yr) {
    var s = slug(name), has = (window.NE_ALUM || {})[s];
    return '<div class="ac" data-y="' + yr + '">' + (has ? '<span class="ac__p"><img src="img/alumni/' + s + '.webp" alt="' + esc(name) + '" loading="lazy" width="400" height="500"></span>' : '<span class="ac__p ac__p--i">' + initials(name) + '</span>') + '<span class="ac__b"><b>' + esc(name) + '</b><i>' + esc(line) + '</i><em>Class of ' + yr + '</em></span></div>';
  }
  P.alumni = function () {
    var years = [], tally = {};
    D.commits.forEach(function (c) { if (years.indexOf(c[2]) < 0) years.push(c[2]); tally[c[1]] = (tally[c[1]] || 0) + 1; });
    var topc = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a] || (a < b ? -1 : 1); }).filter(function (k) { return tally[k] > 1; });
    return top('Echoes in college', 'Alumni', 'The whole point of Echoes is to get girls to the next level. Here is every college commitment the club posted from 2003 to 2013, plus the players who have earned the Echoes scholarship since.') +
      sec('sec--navy', '<div class="two"><div>' + ph(3, 'Echoes players with Peaches James at her Papillion La Vista jersey retirement, August 2026', 'ph--frame') + '</div><div>' + kick('Echoes Spirit, 2000') + '<h2>Peaches James</h2>' + stitch() +
        '<p>Papillion pitcher. Helped the Echoes Spirit to a second place finish at the 2000 ASA nationals, then became a second team All-American at Nebraska in 2004, where she set the school career records for strikeouts (945) and shutouts (44). The Huskers retired her No. 42 in 2010.</p>' +
        '<p>She coached the Echoes 18U team with Tony Larry in 2006 and 2007. In 2026 Papillion La Vista retired her number, and the club shared that she is now helping coach her daughter on an Echoes team.</p><p class="src src--l">Sources: huskers.com player bio, the club\'s posted records, the club\'s Facebook page.</p></div></div>') +
      sec('', head('2003 to 2013', '56 college commitments', 'Posted by Tony Larry for the club\'s 18U teams (Echoes Renegades, then Echoes Elite Gold).') +
        '<div class="bigrow"><div><b>56</b><span>players</span></div><div><b>' + Object.keys(tally).length + '</b><span>colleges</span></div><div><b>11</b><span>graduating classes</span></div></div>' +
        '<div class="seg" id="af" role="group" aria-label="Class year"><button class="on" data-y="">All</button>' + years.map(function (y) { return '<button data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="agrid" id="agrid">' + D.commits.slice().sort(function (x, y) { var A = (window.NE_ALUM || {}); return (A[slug(y[0])] ? 1 : 0) - (A[slug(x[0])] ? 1 : 0); }).map(function (c) { return acard(c[0], c[1], c[2]); }).join('') + '</div>' +
        '<h3 class="h3 mt">Where they went most</h3><p class="chips chips--flat">' + topc.map(function (k) { return '<span>' + esc(k) + ' <b>' + tally[k] + '</b></span>'; }).join('') + '</p>' +
        '<p class="src">Names and colleges are shown the way the club listed them. Photos are official college roster headshots, used only where the name and the school both match. Commitments after 2013 are not posted anywhere public yet. This page is built to take them, with a photo, the day they are.</p>') +
      sec('sec--paper', head('Every spring', 'The Echoes scholarship', 'A $1,500 Echoes Fastpitch college scholarship goes to a senior each year. Some years, two.') +
        '<div class="sgrid">' + D.scholars.map(function (s) { return '<div class="sc">' + (s[2] > -1 ? ph(s[2], '', '') : '<div class="sc__n">' + s[0] + '</div>') + '<b>' + s[0] + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>') +
      sec('sec--red', '<div class="cta"><div><h2>Played for Echoes?</h2><p>The club holds an alumni reunion at the annual Echoes Chili Feed. Tell Tony where you played after Echoes and get on this page.</p></div>' + reach(true) + '</div>');
  };

  /* ---------- HISTORY ---------- */
  P.history = function () {
    var by = titlesByYear(), ys = Object.keys(by).sort().reverse();
    return top('Since 1985', 'History', 'Echoes was founded in 1985 in Omaha. Forty years later the name on the front of the jersey is the same, and the goals have not changed.') +
      sec('', '<div class="two"><div><div class="bigrow bigrow--l"><div><b>716</b><span>wins in the 16 seasons of records the club posted, 1997 to 2013</span></div><div><b>5th</b><span>at the 2003 ASA 18U Nationals in Garland, Texas</span></div><div><b>56</b><span>first place finishes the club has posted since 2015</span></div></div></div>' +
        '<div class="oldlogo"><img src="img/logo-1985.webp" alt="The earlier Echoes Fast Pitch logo" loading="lazy" width="900" height="475"><p>The earlier Echoes Fast Pitch logo.</p></div></div>') +
      sec('sec--paper', head('Forty years', 'The timeline') + '<ol class="tl">' + D.timeline.map(function (t) { return '<li><b class="tl__y">' + t[0] + '</b><div><h3>' + esc(t[1]) + '</h3><p>' + esc(t[2]) + '</p></div></li>'; }).join('') + '</ol>' +
        '<div class="two mt">' + ph(195, '14U Echoes Inferno, 4th place out of 86 teams at NAFA Nationals, 2016', 'ph--frame') + ph(174, 'Opening ceremonies at 14U USA Nationals in Chattanooga, 2017', 'ph--frame') + '</div>') +
      sec('', head('1997 to 2013', 'The record book', 'Season by season for Tony Larry\'s teams, from the records the club posted.') +
        '<div class="tbl"><table class="rec"><thead><tr><th>Year</th><th>Team</th><th>Record</th><th>How it ended</th><th>Coaches</th></tr></thead><tbody>' + D.records.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td><b>' + r[3] + '</b></td><td>' + esc(r[4]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="src">2012 (18U Gold, coaches Ron Fleming and Alyssa Grewcock) is listed without a record.</p>') +
      sec('sec--navy', head('2015 to today', '56 first place finishes') + '<div class="tyears" id="titles">' + ys.map(function (y) {
        return '<div class="ty"><h3>' + y + ' <span>' + by[y].length + '</span></h3><ul>' + by[y].map(function (t) { return '<li>' + (t[2] > -1 ? '<button class="tlk" data-full="img/photos/' + pad(t[2]) + '.webp" data-cap="' + esc(t[1]) + '">' + esc(t[1]) + '</button>' : esc(t[1])) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="src src--l">Counted from the club\'s own Facebook posts. Silver bracket and pool wins are left out. Underlined ones open the photo.</p>');
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var res = [];
    G.teams.forEach(function (t) { t.res.forEach(function (r) { res.push([r.d, t, r]); }); });
    res.sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
    return top('2027 season', 'Schedule', 'Every tournament an Echoes team has entered so far for 2027, pulled from USSSA. Pick a team to see only its weekends.') +
      sec('', '<div class="filters"><div class="fld"><label for="sf_t">Team</label><select id="sf_t"><option value="">All teams</option>' + G.teams.map(function (t) { return '<option value="' + t.id + '">' + tname(t) + '</option>'; }).join('') + '</select></div><p class="filters__n" id="sf_n"></p></div>' +
        '<ul class="evs evs--big" id="evs">' + G.events.map(function (e) { return evRow(e).replace('<li class="ev"', '<li class="ev" data-teams="' + e.teams.join(' ') + '"'); }).join('') + '</ul><p class="src">Entries change as coaches add events. Source: public USSSA team pages, read December 23, 2026.</p>') +
      sec('sec--paper', head('Fall 2026', 'Results so far') + '<div class="tbl"><table><thead><tr><th>Date</th><th>Team</th><th>Tournament</th><th>Record</th></tr></thead><tbody>' + res.map(function (x) { var r = x[2]; return '<tr><td>' + nice(r.d) + '</td><td><a href="team.html?id=' + x[1].id + '">' + tname(x[1]) + '</a></td><td>' + esc(r.e) + (r.pl === 1 ? ' <b class="champ">Champions</b>' : '') + '</td><td><b>' + r.w + '-' + r.L + (r.t ? '-' + r.t : '') + '</b></td></tr>'; }).join('') + '</tbody></table></div>') +
      sec('', head('Club dates', 'Off the field') + '<div class="cards3">' + D.clubEvents.map(function (e) { return '<div class="card"><p class="kick">' + e.when + '</p><h3>' + e.n + '</h3><p>' + e.note + '</p></div>'; }).join('') + '<a class="card card--link" href="earlybird.html"><p class="kick">April 9 to 11, 2027</p><h3>31st Echoes Earlybird Tournament</h3><p>The club\'s own USSSA qualifier in Papillion. Divisions, fees and fields.</p></a></div>');
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    var T = D.tryouts;
    return top('Join Echoes', 'Tryouts', T.now + ' Call or text ' + C.phone + ', or use the form below.') +
      sec('', '<div class="two two--top"><div><h2 class="h3">Private tryouts, any time</h2><p>Echoes keeps team sizes small on purpose. If a team has an opening, Tony will set up a private tryout with that coach.</p>' + reach() +
        '<h2 class="h3 mt">Group tryouts</h2><p>Group tryouts happen each June. Dates for the next season are not posted yet. For reference, here is how the ' + T.last.season + ' player search ran:</p><dl class="meas meas--2">' + T.last.rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '<div><dt>Time</dt><dd>' + T.last.time + '</dd></div><div><dt>Where</dt><dd>' + T.last.where + '</dd></div></dl><p class="src">' + T.last.rain + '</p></div>' +
        '<div>' + ph(15, '16U Echoes Cleveland, 2nd place at the USA KC Memorial Day Tournament, May 2026', 'ph--frame') + '<h2 class="h3 mt">Why Echoes</h2><ul class="ticks">' + T.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--navy', head('Tryout request', 'Tell us about your player') + '<form class="form sample-form" data-done="Thanks. On the real site this would go straight to Tony Larry, who would call you back to set up a private tryout."><div class="frow">' + field('t_p', 'Player name', 'text', 'required') + select('t_a', 'Age group for 2027', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '18U']) + '</div><div class="frow">' + field('t_pos', 'Positions') + field('t_team', 'Current team, if any') + '</div><div class="frow">' + field('t_par', 'Parent or guardian', 'text', 'required') + field('t_ph', 'Cell phone', 'tel', 'required') + '</div>' + field('t_e', 'Email', 'email') + '<button class="btn btn--red" type="submit">Request a tryout</button>' + note() + '</form>');
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return top('For Echoes families', 'Register', 'Made a team? This is where a family would register and see what the fee covers.') +
      sec('', '<div class="two two--top"><div><h2 class="h3">Player fees</h2><p class="big">' + D.fees + '</p><p>Echoes is a non-profit 501(c)(3). All accounting is an open book and each team has its own account. There is a multi-player family fee adjustment, player sponsorships and several fundraisers through the year.</p>' +
        '<h2 class="h3 mt">What the fee includes</h2><ul class="ticks">' + D.included.slice(1, 6).map(function (i) { return '<li><b>' + i[0] + '.</b> ' + esc(i[1]) + '</li>'; }).join('') + '<li><b>Practice shirts.</b> Practice t-shirts provided.</li></ul></div>' +
        '<div><form class="form form--card sample-form" data-done="Thanks. On the real site this registration would be saved for the club and the family would get a confirmation email. No payment is taken on this sample."><h2 class="h3">Player registration ' + smp('Sample form') + '</h2>' + field('r_p', 'Player name', 'text', 'required') + '<div class="frow">' + field('r_d', 'Date of birth', 'date') + select('r_t', 'Team', G.teams.map(tname)) + '</div><div class="frow">' + field('r_j', 'Jersey size') + field('r_n', 'Jersey number, 1st and 2nd choice') + '</div>' + field('r_par', 'Parent or guardian', 'text', 'required') + '<div class="frow">' + field('r_ph', 'Cell phone', 'tel', 'required') + field('r_e', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox"> We would like to hear about player sponsorships</label><button class="btn btn--red" type="submit">Send registration</button>' + note() + '</form></div></div>');
  };

  /* ---------- ABOUT / COACHES ---------- */
  P.about = function () {
    return top('Echoes Athletic Association', 'Coaches and about', C.intro) +
      sec('', '<div class="two two--top"><div><h2 class="h3">Who we are</h2>' + D.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div>' + ph(39, '18U Echoes Nat\'l Madsen, NAFA Northern Nationals champions, July 2025', 'ph--frame') + '<h2 class="h3 mt">Our goals since 1985</h2><ol class="goals">' + D.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></div></div>') +
      sec('sec--navy', head('The people', 'Run by the Larrys') + '<div class="cards3 cards3--2"><div class="card card--dark"><span class="pc__i">TL</span><h3>Tony Larry</h3><p class="kick">Director</p><p>Tony has coached Echoes teams since the 1990s. The records the club posted show his teams at ASA Nationals nine times between 1998 and 2007, and again at ASA Gold Nationals in 2013.</p><p><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
        '<div class="card card--dark"><span class="pc__i">JL</span><h3>Judy Larry</h3><p class="kick">Club contact and Earlybird Tournament director</p><p>Judy runs the Echoes Earlybird Tournament and is the second contact for anything club related.</p><p><a href="' + tel(C.phone2) + '">' + C.phone2 + '</a><br><a href="mailto:' + C.email2 + '">' + C.email2 + '</a></p></div></div>') +
      sec('', head('2026 to 2027', 'Team managers', 'All Echoes coaches and assistants are ACE certified with a background check. Many are non-parents.') + '<div class="mgrid">' + G.teams.map(function (t) { return '<a class="mg" href="team.html?id=' + t.id + '"><b>' + esc(t.coach) + '</b><span>' + tname(t) + '</span></a>'; }).join('') + '</div><p class="src">Manager names from USSSA. Coach photos and bios are not public, so this page is ready for them.</p>') +
      sec('sec--paper', head('Good to know', 'How the club works') + '<div class="cards3">' + D.included.map(function (i) { return '<div class="card"><h3>' + i[0] + '</h3><p>' + esc(i[1]) + '</p></div>'; }).join('') + '</div>');
  };

  /* ---------- FACILITY ---------- */
  P.facility = function () {
    var pics = { diamond: [53, 150, 193, 194], karen: [18, 4, 19] };
    return top('Home', 'Facility', 'An indoor building in Papillion with a key fob for every player, and two practice fields in Omaha that belong to Echoes alone.') +
      D.places.map(function (p, i) {
        return sec(i ? 'sec--paper' : '', '<div class="two two--top"><div>' + kick(p.kind) + '<h2>' + p.name + '</h2>' + stitch() + '<p class="big">' + p.addr + '</p><ul class="ticks">' + p.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul><p><a class="btn btn--navy" href="' + p.map + '" target="_blank" rel="noopener">Open in Maps</a></p></div><div class="pstack">' + pics[p.id].map(function (id) { return ph(id, null, ''); }).join('') + '</div></div>');
      }).join('') +
      sec('sec--navy', '<div class="cta"><div><h2>Built by Echoes families</h2><p>In 2016 parents and players rolled out the turf at The Diamond themselves. In 2026 an Omaha Storm Chasers Chasin\' Dreams Grant padded the backstops on both practice fields.</p></div><a class="btn btn--cream" href="camps.html">Camps and training</a></div>');
  };

  /* ---------- CAMPS ---------- */
  P.camps = function () {
    var K = D.camps;
    return top('Camps and training', 'Camps', 'A free youth camp every June, private lessons all year, and off season conditioning for Echoes players. All of it indoors at The Diamond.') +
      sec('', '<div class="cards3"><div class="card card--big"><p class="kick">8U and 10U</p><h3>Free Youth Fastpitch Camp</h3><p>One evening in early June at The Diamond, hosted by Nebraska Echoes. Bring a glove and water. In 2026 it was Wednesday, June 3, 6:30 to 8:00 PM. In 2025 it was for ages 8 to 11.</p><p class="price">Free</p></div>' +
        '<div class="card card--big"><p class="kick">All ages</p><h3>Private lessons</h3><p>Private lessons are available through the club. Ask Tony Larry about pitching, hitting and catching instruction.</p><p class="price">Ask <span>price not posted</span></p></div>' +
        '<div class="card card--big"><p class="kick">Echoes players</p><h3>Conditioning and open gym</h3><p>Fall and winter conditioning is included in the player fee. Open facility times for individual practice are free, with a key fob for The Diamond.</p><p class="price">Included</p></div></div>') +
      sec('sec--navy', head('Sign up', 'Build your sign up', 'Pick an age group, tap what you want, and watch the total. ' + smp('Lesson prices and dates are samples')) +
        '<form class="form csu" id="campForm"><div class="csu__s"><b>1</b><span>Player\'s age group</span></div><div class="seg seg--dark" role="radiogroup" aria-label="Age group">' + K.ages.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__s"><b>2</b><span>Tap to add</span></div><div class="sess" id="sess"></div>' +
        '<div class="csu__s"><b>3</b><span>Player and parent</span></div><div class="frow">' + field('c_p', 'Player name', 'text', 'required') + field('c_par', 'Parent or guardian', 'text', 'required') + '</div><div class="frow">' + field('c_ph', 'Cell phone', 'tel', 'required') + field('c_e', 'Email', 'email') + '</div>' + field('c_n', 'Anything the coach should know') +
        '<div class="csu__t"><div><span id="c_cnt">Nothing picked yet</span><b id="c_tot">$0</b></div><button class="btn btn--red" type="submit">Sign up</button></div>' + note() + '</form><div class="done" id="campDone" hidden></div>') +
      sec('', '<div class="two">' + ph(150, 'NCSA Recruiting Service talking college recruiting with Echoes players, parents and coaches at The Diamond', 'ph--frame') + '<div><h2 class="h3">Where</h2><p class="big">The Diamond<br>707 N Frontier Rd, Papillion, NE 68046</p><p>Questions? Tony Larry, <a href="' + tel(C.phone) + '">' + C.phone + '</a> or <a href="mailto:' + C.email + '">' + C.email + '</a>.</p><p><a class="btn btn--navy" href="facility.html">See the facility</a></p></div></div>');
  };

  /* ---------- EARLYBIRD ---------- */
  P.earlybird = function () {
    var E = D.earlybird;
    return top(E.stature, 'Echoes Earlybird Tournament', 'The 31st annual. ' + E.dates + ' in ' + E.where + '. Where the season takes flight.') +
      sec('', '<div class="two two--top"><div class="eb"><img src="img/earlybird.webp" alt="31st Annual Nebraska Echoes Earlybird Tournament logo" width="900" height="900" loading="lazy"></div><div><dl class="meas meas--2"><div><dt>Dates</dt><dd>' + E.dates + '</dd></div><div><dt>Enter by</dt><dd>' + E.deadline + '</dd></div><div><dt>Format</dt><dd>' + E.format + '</dd></div><div><dt>Teams entered so far</dt><dd>' + E.entered + '</dd></div><div><dt>Director</dt><dd>' + E.director + ', ' + E.phone + '</dd></div><div><dt>Gate fee</dt><dd>$275 per team</dd></div></dl>' +
        '<p><a class="btn btn--red" href="' + E.link + '" target="_blank" rel="noopener">Enter on USSSA</a></p><p class="src">Teams enter and pay on the Nebraska USSSA site. That does not change. Fees and counts from USSSA, read December 23, 2026.</p></div></div>') +
      sec('sec--paper', '<div class="two two--top"><div><h2 class="h3">Divisions and entry fees</h2><div class="tbl"><table><thead><tr><th>Division</th><th>Entry fee</th></tr></thead><tbody>' + E.divisions.map(function (d) { return '<tr><td>' + d[0] + '</td><td><b>$' + d[1] + '</b></td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div><h2 class="h3">Fields</h2><ul class="ticks">' + E.venues.map(function (v) { return '<li><b>' + v[0] + '.</b> ' + v[1] + '</li>'; }).join('') + '</ul><h2 class="h3 mt">House rules</h2><ul class="ticks">' + E.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div></div>') +
      sec('', head('Home field', 'Echoes teams that have won it') + '<div class="two two--top"><ul class="plain">' + E.past.map(function (p) { return '<li><b>' + p[0] + '</b> ' + esc(p[1]) + '</li>'; }).join('') + '</ul><div class="pstack">' + ph(57, null, '') + ph(183, null, '') + '</div></div><p class="src">From the club\'s Facebook posts and posted records.</p>');
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    return top('Real Echoes photos', 'Photos', G.feed.length + ' photos from the club\'s own page, 2015 to today. Tap any photo to see it full size.') +
      sec('', '<div class="seg" id="gf" role="group" aria-label="Filter"><button class="on" data-k="">All</button><button data-k="win">Champions</button><button data-k="place">Finalists</button><button data-k="club">Club life</button><button data-k="old">Before 2020</button></div>' +
        '<div class="gal" id="gal">' + G.feed.map(function (f) { return '<div class="gal__i" data-k="' + f[3] + '" data-y="' + f[1].slice(0, 4) + '">' + ph(f[0], null, '') + '</div>'; }).join('') + '</div>');
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    var extra = [
      ['2026-11-29', 'A book about our very own Peaches', 'A children\'s book has been written about Peaches James by a college teammate. The club shared it with this: she is now helping coach her daughter on an Echoes softball team, and she has always been a wonderful person on and off the field.', -1],
      ['2026-10-05', '$3,040 for Karen Western Elementary', 'Thank you to Echoes members and their families for generously donating $3,040 to Karen Western Elementary\'s flood relief effort. The school was very appreciative and excited to receive Echoes\' support.', -1]
    ];
    var items = G.feed.filter(function (f) { return f[1] >= '2025-03-01' && f[2].length > 30; }).map(function (f) { return [f[1], '', f[2], f[0]]; }).concat(extra).sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
    return top('From the club', 'News', 'Results, scholarships and club news, in the club\'s own words from its Facebook page.') +
      sec('', '<div class="news">' + items.map(function (n) { return '<article class="nw">' + (n[3] > -1 ? ph(n[3], '', '') : '') + '<div class="nw__b"><p class="kick">' + nice(n[0]) + '</p>' + (n[1] ? '<h3>' + esc(n[1]) + '</h3>' : '') + '<p>' + esc(n[2]) + '</p></div></article>'; }).join('') + '</div><p class="more-l"><a href="' + C.facebook + '" target="_blank" rel="noopener">More on the club\'s Facebook page</a></p>');
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    return top('Get in touch', 'Contact', 'Any questions, contact Tony Larry or Judy Larry.') +
      sec('', '<div class="cards3 cards3--2"><div class="card"><p class="kick">Director</p><h3>Tony Larry</h3><p class="big"><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p><p>Tryouts, team openings, lessons, college coaches.</p></div><div class="card"><p class="kick">Club contact</p><h3>Judy Larry</h3><p class="big"><a href="' + tel(C.phone2) + '">' + C.phone2 + '</a><br><a href="mailto:' + C.email2 + '">' + C.email2 + '</a></p><p>Earlybird Tournament, golf tournament, sponsorships.</p></div></div>' +
        '<div class="cards3 cards3--2 mt">' + D.places.map(function (p) { return '<a class="card card--link" href="' + p.map + '" target="_blank" rel="noopener"><p class="kick">' + p.kind + '</p><h3>' + p.name + '</h3><p>' + p.addr + '</p></a>'; }).join('') + '</div><p class="more-l"><a href="' + C.facebook + '" target="_blank" rel="noopener">Echoes Fast Pitch Softball on Facebook</a></p>') +
      sec('sec--navy', head('Send a note', 'Message the club') + '<form class="form sample-form" data-done="Thanks. On the real site this message would go to Tony and Judy Larry."><div class="frow">' + field('m_n', 'Your name', 'text', 'required') + field('m_p', 'Phone or email', 'text', 'required') + '</div>' + select('m_a', 'About', ['Tryouts and team openings', 'Private lessons', 'Earlybird Tournament', 'Sponsorship', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_m">Message</label><textarea id="m_m" rows="4"></textarea></div><button class="btn btn--red" type="submit">Send</button>' + note() + '</form>');
  };

  /* ---------- RENDER + BEHAVIOUR ---------- */
  var app = document.getElementById('app');
  app.innerHTML = header() + '<main id="main">' + (P[page] ? P[page]() : '') + '</main>' + footer();
  if (page === 'team') { var tt = team(qs('id')) || G.teams[0]; document.title = tname(tt) + ' | Nebraska Echoes Fastpitch'; }

  var mb = document.getElementById('menuBtn'), menu = document.getElementById('menu');
  mb.addEventListener('click', function () { var o = menu.hidden; menu.hidden = !o; mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.textContent = o ? 'Close' : 'Menu'; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc');
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-full]') : null;
    if (b) { e.preventDefault(); lbi.src = b.getAttribute('data-full'); lbi.alt = b.getAttribute('data-cap') || ''; lbc.textContent = b.getAttribute('data-cap') || ''; lb.hidden = false; document.documentElement.classList.add('noscroll'); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); var d = document.createElement('div'); d.className = 'done'; d.innerHTML = '<h3>Got it.</h3><p>' + esc(f.getAttribute('data-done')) + '</p><p class="fnote">This is a sample site. Nothing was sent or saved.</p>'; f.replaceWith(d); d.scrollIntoView({ block: 'center' }); });
  });

  /* segmented filters */
  function segs(id, fn) { var s = document.getElementById(id); if (!s) return; s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(s.children, function (c) { c.classList.toggle('on', c === b); }); fn(b); }); }
  segs('af', function (b) { var y = b.getAttribute('data-y'); Array.prototype.forEach.call(document.querySelectorAll('#agrid .ac'), function (c) { c.hidden = !!y && c.getAttribute('data-y') !== y; }); });
  segs('gf', function (b) { var k = b.getAttribute('data-k'); Array.prototype.forEach.call(document.querySelectorAll('#gal .gal__i'), function (c) { c.hidden = k === 'old' ? +c.getAttribute('data-y') >= 2020 : (!!k && c.getAttribute('data-k') !== k); }); });

  var pft = document.getElementById('pf_t'), pfp = document.getElementById('pf_p');
  if (pft) { var pf = function () { var n = 0; Array.prototype.forEach.call(document.querySelectorAll('#pgrid .pc'), function (c) { if (c.classList.contains('pc--s')) { c.hidden = !!(pft.value || pfp.value); return; } var ok = (!pft.value || c.getAttribute('data-team') === pft.value) && (!pfp.value || c.getAttribute('data-pos').indexOf(pfp.value) > -1); c.hidden = !ok; if (ok) n++; }); document.getElementById('pf_n').textContent = n + ' players'; }; pft.addEventListener('change', pf); pfp.addEventListener('change', pf); pf(); }
  var sft = document.getElementById('sf_t');
  if (sft) { var sf = function () { var n = 0; Array.prototype.forEach.call(document.querySelectorAll('#evs .ev'), function (c) { var ok = !sft.value || c.getAttribute('data-teams').split(' ').indexOf(sft.value) > -1; c.hidden = !ok; if (ok) n++; }); document.getElementById('sf_n').textContent = n + ' tournaments'; }; sft.addEventListener('change', sf); if (qs('team')) sft.value = qs('team'); sf(); }

  /* camp sign up */
  var cf = document.getElementById('campForm');
  if (cf) {
    var K = D.camps, pick = {}, box = document.getElementById('sess');
    var ageNow = function () { return +cf.querySelector('input[name=c_age]:checked').value; };
    var total = function () { var t = 0, n = 0; K.sessions.forEach(function (s) { if (pick[s.id]) { t += s.price * pick[s.id]; n += pick[s.id]; } }); document.getElementById('c_tot').textContent = '$' + t; document.getElementById('c_cnt').textContent = n ? n + (n === 1 ? ' item' : ' items') + ' picked' : 'Nothing picked yet'; return t; };
    var draw = function () {
      var a = ageNow();
      box.innerHTML = K.sessions.map(function (s) {
        var ok = s.ages.indexOf(a) > -1; if (!ok) delete pick[s.id];
        var q = pick[s.id] || 0;
        return '<div class="ss' + (q ? ' on' : '') + (ok ? '' : ' off') + '" data-id="' + s.id + '"><button type="button" class="ss__m" ' + (ok ? '' : 'disabled') + ' aria-pressed="' + (q ? 'true' : 'false') + '"><span class="ss__k">' + s.tag + '</span><b>' + s.n + '</b><i>' + s.d + ' &nbsp;' + s.where + '</i><i class="ss__r">' + (ok ? s.real : 'Not offered for ' + K.ages[a]) + '</i></button><div class="ss__p"><b>' + (s.price ? '$' + s.price : 'Free') + '</b>' + (s.price ? smp() : '') + (s.price && q ? '<span class="qty"><button type="button" data-q="-1" aria-label="One fewer">-</button><em>' + q + '</em><button type="button" data-q="1" aria-label="One more">+</button></span>' : '') + '</div></div>';
      }).join(''); total();
    };
    box.addEventListener('click', function (e) {
      var s = e.target.closest('.ss'); if (!s || s.classList.contains('off')) return; var id = s.getAttribute('data-id'), qb = e.target.closest('[data-q]');
      if (qb) { pick[id] = Math.max(0, Math.min(8, (pick[id] || 0) + (+qb.getAttribute('data-q')))); if (!pick[id]) delete pick[id]; }
      else if (e.target.closest('.ss__m')) { if (pick[id]) delete pick[id]; else pick[id] = 1; }
      draw();
    });
    cf.addEventListener('change', function (e) { if (e.target.name === 'c_age') draw(); });
    cf.addEventListener('submit', function (e) {
      e.preventDefault(); var ids = Object.keys(pick), d = document.getElementById('campDone');
      if (!ids.length) { document.getElementById('c_cnt').textContent = 'Tap at least one item above'; box.scrollIntoView({ block: 'center' }); return; }
      d.innerHTML = '<h3>You are signed up, ' + esc(document.getElementById('c_p').value.split(' ')[0]) + '.</h3><p>' + K.ages[ageNow()] + ' player. Here is what a family would get by email:</p><ul>' + K.sessions.filter(function (s) { return pick[s.id]; }).map(function (s) { return '<li><b>' + s.n + '</b>' + (pick[s.id] > 1 ? ' x ' + pick[s.id] : '') + ' <span>' + (s.price ? '$' + s.price * pick[s.id] : 'Free') + '</span></li>'; }).join('') + '</ul><p class="done__t">Total <b>$' + total() + '</b> ' + smp('Sample prices') + '</p><p class="fnote">This is a sample site. Nothing was sent, saved or charged.</p>';
      cf.hidden = true; d.hidden = false; d.scrollIntoView({ block: 'center' });
    });
    draw();
  }
})();
