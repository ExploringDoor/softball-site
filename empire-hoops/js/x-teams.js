/* Team directory (top of teams.html) and one page per team (team.html?t=Name). Built from the club's 2026 posts. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(t) { return 'team.html?t=' + encodeURIComponent(t.name); }
  function titlesFor(name) { return D.titles.filter(function (t) { return t.team === name; }); }
  function pic(p, alt, small) { return p ? '<img src="img/ig/' + (small ? 't/' : '') + p + '.webp" alt="' + esc(alt) + '" loading="lazy">' : '<img class="teamc__logo" src="img/logo.webp" alt="">'; }

  function card(t) {
    var n = titlesFor(t.name).length;
    return '<a class="teamc" href="' + url(t) + '" data-season="' + t.season + '"><div class="teamc__pic">' + pic(t.p, t.name, true) + '</div><div class="teamc__b"><span class="tcard__d">' + t.season + (n ? ' &nbsp;/&nbsp; <span style="white-space:nowrap">' + n + (n === 1 ? ' title' : ' titles') + '</span>' : '') + '</span><h3>' + esc(t.name) + '</h3><p>' + esc(t.line) + '</p><span class="prog__go">Team page &rarr;</span></div></a>';
  }

  X.home.teamDir = function () {
    var h = window.EYA_H, seasons = [];
    D.teams.forEach(function (t) { if (seasons.indexOf(t.season) < 0) seasons.push(t.season); });
    return '<section class="sec" id="teams"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Empire teams') + '<h2 class="h2">Find your <em>team</em></h2></div><p class="lede">The teams the club has posted about this year. Tap one for its coach, titles and photos.</p></div>' +
      '<div class="chips chips--dark" data-teamf role="group" style="margin-bottom:18px"><button class="chip" type="button" data-v="all" aria-pressed="true">All</button>' + seasons.map(function (s) { return '<button class="chip" type="button" data-v="' + s + '" aria-pressed="false">' + s + '</button>'; }).join('') + '</div>' +
      '<div class="teamgrid">' + D.teams.map(card).join('') + '</div></div></section>';
  };

  function practiceLine(t) {
    var O = window.EYA_OPS, P = O ? O.practice().filter(function (p) { return p.team === t.name; }) : [];
    if (!P.length) return (t.g === 'girls' ? 'Once or twice a week by grade' : 'Twice a week') + ', in Nassau or Suffolk';
    return P.map(function (p) { var L = O.loc(p.loc) || { name: '' }; return p.days.map(function (d) { return O.WS[d]; }).join(' and ') + ' ' + O.span(p.start, p.end) + ', ' + esc(L.name); }).join('; ') + ' <span class="mute" style="font-size:14px">(sample)</span>';
  }
  function teamPractice(t, h) {
    var O = window.EYA_OPS; if (!O || !O.practice().some(function (p) { return p.team === t.name; })) return '';
    var occ = O.upcoming(7, function (p) { return p.team === t.name; }), ch = occ.filter(function (x) { return x.status !== 'on'; }).length;
    return '<div class="tprac"><div class="head head--split"><div>' + h.kicker('Practices') + '<h2 class="h2">This <em>week</em></h2></div><p class="lede">' + (ch ? ch + (ch === 1 ? ' change' : ' changes') + ' this week, marked below.' : 'Gym, court and directions for every practice.') + ' <span class="mute" style="font-size:14px">(sample times)</span></p></div>' +
      O.weekList(occ) + '<div class="row"><button class="btn btn--sm" type="button" id="tpics">Add practices to my calendar</button><a class="btn btn--line btn--sm" href="gyms.html">All gyms</a></div></div>';
  }
  function teamGames(name, h) {
    var G = window.EYA_GAMES; if (!G) return '';
    var all = G.games().filter(function (g) { return g.team === name; }); if (!all.length) return '';
    var up = all.filter(function (g) { return g.status !== 'final'; }).slice(0, 3), fin = all.filter(function (g) { return g.status === 'final'; }).slice(-3).reverse(), r = G.record(name);
    fin = all.filter(function (g) { return g.status === 'final'; }).reverse();
    return '<div class="head head--split" style="margin-top:44px"><div>' + h.kicker('Games') + '<h2 class="h2">Schedule and <em>scores</em></h2></div><p class="lede">Record this winter: ' + r[0] + ' and ' + r[1] + '. <a href="scores.html" style="color:var(--gold-hi)">All Empire scores</a> <span class="mute" style="font-size:14px">(sample games)</span></p></div>' +
      (up.length ? '<h3 class="gsub">Coming up</h3>' + G.board(up, { day: 1 }) : '') + (fin.length ? '<h3 class="gsub">Results</h3>' + G.board(fin, { day: 1 }) : '');
  }
  X.pages.team = function () {
    var h = window.EYA_H, q = new URLSearchParams(location.search).get('t'), i = -1;
    D.teams.forEach(function (t, k) { if (t.name === q) i = k; });
    if (i < 0) return h.top('Teams', 'Team not <em>found</em>', 'Pick a team from the list.') + X.home.teamDir();
    var t = D.teams[i], ts = titlesFor(t.name); document.title = t.name + ' | Empire Basketball'; var prev = D.teams[(i - 1 + D.teams.length) % D.teams.length], next = D.teams[(i + 1) % D.teams.length];
    var coachTitles = t.coach ? D.titles.filter(function (x) { return x.team.indexOf(t.coach) >= 0; }).length : 0;
    var grade = t.name.match(/^(\d+(st|nd|rd|th) Grade|\d+U)/), older = /^1[3-7]U|^(9|10|11|12)th/.test(t.name);
    var photos = []; [t.p].concat(ts.map(function (x) { return x.p; })).forEach(function (p) { if (p && photos.indexOf(p) < 0) photos.push(p); });
    return '<section class="top teamtop"><div class="top__court">' + h.COURT + '</div><div class="wrap teamtop__in"><div>' + h.kicker(t.season) + '<h1>' + (t.coach ? esc(t.name).replace(t.coach, '<em>' + esc(t.coach) + '</em>') : esc(t.name)) + '</h1><p class="lede">' + esc(t.line) + '</p></div>' +
      '<figure class="teamtop__pic">' + pic(t.p, t.name) + '</figure></div></section>' +
      '<section class="sec"><div class="wrap"><div class="two" style="gap:28px;align-items:start">' +
      '<div class="card"><h3>About the <em>team</em></h3><ul class="facts">' +
      (t.coach ? '<li><b>Coach</b><span><a href="coaches.html?c=' + encodeURIComponent(t.coach) + '">Coach ' + esc(t.coach) + '</a>' + (coachTitles ? ', ' + coachTitles + (coachTitles === 1 ? ' Empire title' : ' Empire titles') : '') + '</span></li>' : '') +
      '<li><b>Age</b><span>' + (grade ? grade[1] : 'High school') + (t.g ? ', ' + t.g : '') + '</span></li>' +
      '<li><b>Season</b><span>' + t.season + '</span></li>' +
      '<li><b>Practice</b><span>' + practiceLine(t) + '</span></li>' +
      '<li><b>Plays</b><span>' + (older ? 'Tournaments across the tri-state area' + (/HGAL/.test(t.name) ? ', in the Hoop Group Academic League' : '') : 'Local leagues and tournaments') + '</span></li></ul></div>' +
      '<div class="card"><h3>Roster and <em>schedule</em></h3><p>Roster, game times, gyms and scores for this team, kept up to date by the coach. Families get a text when a time changes.</p><div class="row" style="margin-top:16px"><a class="btn btn--sm" href="register.html?p=tryout">Try out for this team</a><a class="btn btn--line btn--sm" href="scores.html">Scores</a></div></div></div>' +
      teamPractice(t, h) + teamGames(t.name, h) +
      (ts.length ? '<div class="head" style="margin-top:44px">' + h.kicker('Titles') + '<h2 class="h2"><em>' + ts.length + '</em> ' + (ts.length === 1 ? 'title' : 'titles') + ' as ' + esc(t.name) + '</h2></div><div class="slots">' + ts.map(function (x) { return '<div class="slot"><b style="font-size:26px">' + esc(x.event) + '</b><span class="t" style="font-size:20px">' + h.fmt(x.date) + '</span></div>'; }).join('') + '</div>' : '') +
      (photos.length > 1 ? '<div class="head" style="margin-top:44px">' + h.kicker('Photos') + '</div><div class="teamph">' + photos.slice(1, 7).map(function (p) { return pic(p, t.name, true); }).join('') + '</div>' : '') +
      '<div class="teamnav"><a href="' + url(prev) + '"><span>Previous team</span><b>' + esc(prev.name) + '</b></a><a href="teams.html#teams" class="teamnav__all">All teams</a><a href="' + url(next) + '" class="teamnav__next"><span>Next team</span><b>' + esc(next.name) + '</b></a></div>' +
      '</div></section>' + h.band('Want to play for Empire?', 'Tryout info', 'tryouts.html');
  };

  X.init.push(function (page) {
    var ic = document.getElementById('tpics'), q = new URLSearchParams(location.search).get('t');
    if (ic && window.EYA_OPS) ic.addEventListener('click', function () { window.EYA_OPS.saveIcs(q); });
  });
  X.init.push(function (page) {
    var g = document.querySelector('[data-teamf]'); if (!g) return;
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      g.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      var v = b.getAttribute('data-v');
      document.querySelectorAll('.teamc').forEach(function (c) { c.hidden = v !== 'all' && c.getAttribute('data-season') !== v; });
    });
  });
})();
