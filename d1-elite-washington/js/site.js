/* D-1 Elite Washington sample site. Draws every page from js/data.js. No libraries, no network calls. */
(function () {
  'use strict';
  var D = window.D1, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:+1' + p.replace(/[^0-9]/g, ''); }
  function sms(p) { return 'sms:+1' + p.replace(/[^0-9]/g, ''); }
  function first(n) { return n.split(' ')[0]; }
  function initials(n) { var a = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function gword(t) { return t.g === 'G' ? 'Girls' : 'Boys'; }
  function coachNames(t) { return t.coaches.length ? t.coaches.map(function (id) { return coach(id).name; }).join(' and ') : 'Coach to be named'; }
  function teamsOf(cid) { return D.teams.filter(function (t) { return t.coaches.indexOf(cid) > -1; }); }
  function maps(g) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.name + ', ' + (g.addr || g.town)); }
  var ARROW = '<svg class="arr" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* every rostered player, built once from the team rosters */
  var PLAYERS = [];
  D.teams.forEach(function (t) {
    t.roster.forEach(function (n) { PLAYERS.push({ id: t.id + '-' + slug(n), name: n, team: t.id }); });
  });
  function player(id) { return PLAYERS.filter(function (p) { return p.id === id; })[0]; }
  function rosterOf(tid) { return PLAYERS.filter(function (p) { return p.team === tid; }); }

  /* the quartered ball from the club logo, used as a mark and as an avatar */
  function qball(text, cls) { return '<span class="qb ' + (cls || '') + '" aria-hidden="true"><i></i>' + (text ? '<b>' + esc(text) + '</b>' : '') + '</span>'; }

  var NAV = [
    ['teams.html', 'Teams', 'teams team'],
    ['players.html', 'Players', 'players player'],
    ['alumni.html', 'Alumni', 'alumni'],
    ['coaches.html', 'Coaches', 'coaches'],
    ['super24.html', 'Super 24', 'super24'],
    ['training.html', 'Training', 'training'],
    ['tryouts.html', 'Tryouts', 'tryouts register'],
    ['about.html', 'About', 'about']
  ];
  var MORE = [['gyms.html', 'Gyms and practice'], ['photos.html', 'Photos'], ['contact.html', 'Contact'], ['register.html', 'Tryout sign up']];

  function header() {
    var links = NAV.map(function (n) {
      var on = n[2].split(' ').indexOf(page) > -1;
      return '<a href="' + n[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('');
    return '<div class="sample">Sample site built for D-1 Elite Washington. Not the club\'s live site.</div>' +
      '<header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="index.html" aria-label="D-1 Elite Washington, home"><img src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington"></a>' +
      '<nav class="nav" aria-label="Main">' + links + '</nav>' +
      '<a class="btn btn-light top-cta" href="register.html">Tryout sign up</a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div>' +
      '<div class="sheet" id="sheet" hidden><div class="wrap">' +
      '<a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      MORE.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '</div></div></header>';
  }

  function footer() {
    return '<footer class="foot"><div class="wrap foot-in">' +
      '<div class="foot-brand"><img src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington"><p>' + esc(C.city) + '<br>"' + esc(C.motto) + '"</p></div>' +
      '<div><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Players</a><a href="alumni.html">Alumni</a><a href="coaches.html">Coaches</a></div>' +
      '<div><h4>Join</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Tryout sign up</a><a href="training.html">Training</a><a href="gyms.html">Gyms and practice</a></div>' +
      '<div><h4>More</h4><a href="about.html">About</a><a href="super24.html">Super 24</a><a href="photos.html">Photos</a><a href="contact.html">Contact</a></div>' +
      '</div><div class="wrap foot-base"><span>D-1 Elite Washington, 2026</span><span>Sample site. Club facts read from d1elite.com on ' + esc(C.asOf) + '.</span></div></footer>';
  }

  function pageHead(kicker, title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') +
      '<p class="kick">' + qball('', 'qb-xs') + esc(kicker) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph-sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function secHead(kicker, title) { return '<p class="kick">' + qball('', 'qb-xs') + esc(kicker) + '</p><h2>' + title + '</h2>'; }

  function teamRow(t, hit) {
    var n = t.roster.length;
    return '<a class="trow" href="team.html?id=' + t.id + '" data-g="' + t.g + '" data-level="' + t.level + '">' +
      '<span class="trow-mark">' + esc(t.mark) + '</span>' +
      '<span class="trow-main"><strong>' + esc(t.name) + '</strong><span>' + esc(coachNames(t)) + '</span>' + (hit ? '<span class="trow-hit">' + hit + '</span>' : '') + '</span>' +
      '<span class="trow-n">' + (n ? n + ' players' : 'Roster posts here') + '</span>' + ARROW + '</a>';
  }
  function playerRow(p, showTeam) {
    var t = team(p.team);
    return '<a class="prow" href="player.html?id=' + p.id + '">' + qball(initials(p.name), 'qb-sm') +
      '<span class="prow-main"><strong>' + esc(p.name) + '</strong>' + (showTeam ? '<span>' + esc(t.name) + '</span>' : '<span>Player page</span>') + '</span>' + ARROW + '</a>';
  }
  function cta(title, text) {
    return '<section class="cta"><div class="wrap cta-in"><div><h2>' + title + '</h2><p>' + text + '</p></div>' +
      '<div class="cta-btns"><a class="btn btn-light" href="register.html">Tryout sign up</a><a class="btn btn-ghost" href="' + sms(C.phone) + '">Text Jared</a></div></div></section>';
  }
  function ticks(list) { return '<ul class="ticks">' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function slot(label, text) { return '<div class="slot"><span>' + esc(label) + '</span><em>' + esc(text) + '</em></div>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var boys = D.teams.filter(function (t) { return t.g === 'B'; }), girls = D.teams.filter(function (t) { return t.g === 'G'; });
    var chip = function (t) { return '<a class="tchip" href="team.html?id=' + t.id + '"><b>' + esc(t.mark) + '</b><span>' + esc(t.id === 'b17-dobler' ? 'Team Dobler' : t.id === 'b17-stohl' ? 'Team Stohl' : (t.super24 ? 'Super 24' : 'Grade')) + '</span></a>'; };
    var sample = rosterOf('b17-stohl').slice(0, 6);
    var colleges = [];
    D.alumni.forEach(function (a) { a.college.split(' and ').forEach(function (c) { if (colleges.indexOf(c) < 0) colleges.push(c); }); });
    var s1 = D.tryouts.sessions[0], s2 = D.tryouts.sessions[1];
    return '<section class="hero"><div class="wrap hero-grid">' +
      '<div class="hero-copy"><img class="hero-logo" src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington">' +
      '<h1>Elite is made, <em>not born.</em></h1>' +
      '<p>AAU basketball for boys and girls, 4th grade through high school, in Marysville, Washington. Founded and run by Jared Stohl, who led NCAA Division I in three point percentage in 2010.</p>' +
      '<div class="hero-btns"><a class="btn btn-light" href="teams.html">Find your team</a><a class="btn btn-ghost" href="tryouts.html">Tryout dates</a></div></div>' +
      '<figure class="hero-photo"><img src="img/champs-2026.jpg" width="1600" height="1200" alt="D-1 Elite players and coaches with the Super 24 trophy"><figcaption>2026 Super 24 champions</figcaption></figure>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap">' + secHead('Teams', 'Find your team') +
      '<p class="lead">' + D.teams.length + ' teams this year. Tap a team for its coach, practice times and roster.</p>' +
      '<div class="finder"><div><h3>Boys</h3><div class="tchips">' + boys.map(chip).join('') + '</div></div>' +
      '<div><h3>Girls</h3><div class="tchips">' + girls.map(chip).join('') + '</div></div></div></div></section>' +

      '<section class="sec sec-tint"><div class="wrap split">' +
      '<figure class="frame"><img src="img/stohl-portland.jpg" width="1013" height="804" alt="Jared Stohl, in purple for Portland, defending against Washington State"><figcaption>Jared Stohl, in purple for Portland, against Washington State. Photo from d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('The director', 'Taught by one of the best shooters college basketball has seen') +
      '<p>Jared Stohl grew up in Marysville, became Marysville Pilchuck\'s all time leading scorer, and went on to the University of Portland.</p>' +
      '<dl class="facts"><div><dt>.478</dt><dd>Three point percentage in 2009 to 10, the best in NCAA Division I that season</dd></div>' +
      '<div><dt>10</dt><dd>Threes in one game against Idaho, a Portland and Chiles Center record</dd></div>' +
      '<div><dt>336</dt><dd>Career threes at Portland, on 754 attempts</dd></div></dl>' +
      '<p>He oversees every practice and training, and coaches a high school team himself.</p>' +
      '<a class="tlink" href="coaches.html">Meet Jared and the coaches ' + ARROW + '</a></div></div></section>' +

      '<section class="sec"><div class="wrap split split-rev">' +
      '<div>' + secHead('Players', 'Every player gets a page') +
      '<p>Each team has a real roster, and each player on it has a page a college coach or a grandparent can open from one link. Video and measurables go on when the family and the club are ready.</p>' +
      '<a class="tlink" href="players.html">Open the player board ' + ARROW + '</a></div>' +
      '<div class="rlist">' + sample.map(function (p) { return playerRow(p, true); }).join('') + '</div></div></section>' +

      '<section class="sec sec-dark"><div class="wrap">' + secHead('Tryouts', 'Two tryouts, one hour each') +
      '<div class="tgrid">' + [s1, s2].map(function (s) {
        var g = D.gyms[s.gym];
        return '<a class="tcard" href="tryouts.html"><span class="tcard-n">Tryout ' + s.n + '</span><strong>' + esc(g.name) + '</strong>' +
          s.days.map(function (d) { return '<span>' + d.who + ': ' + esc(d.date) + '</span>'; }).join('') + '<em>Times by grade ' + ARROW + '</em></a>';
      }).join('') + '</div><p class="fine">Dates as posted by the club on ' + esc(C.asOf) + '. The fee is ' + D.tryouts.fee + '.</p></div></section>' +

      '<section class="sec"><div class="wrap split">' +
      '<figure class="frame frame-tall"><img src="img/alumni-college.jpg" width="900" height="1200" alt="Two D-1 Elite alumni holding their college jerseys after a game"><figcaption>Two alumni after a college game. Photo from the club\'s alumni page.</figcaption></figure>' +
      '<div>' + secHead('Alumni', D.alumni.length + ' alumni on college rosters since 2022') +
      '<p class="colleges">' + colleges.map(esc).join(' <i></i> ') + '</p>' +
      '<div class="faces">' + D.alumni.filter(function (a) { return a.photo; }).map(function (a) { return '<a href="alumni.html" title="' + esc(a.name) + '"><img src="img/alumni/' + a.photo + '" width="60" height="75" loading="lazy" alt="' + esc(a.name) + ', ' + esc(a.rosterSchool) + '"><span>' + esc(first(a.name)) + '</span></a>'; }).join('') + '</div>' +
      '<a class="tlink" href="alumni.html">See every name ' + ARROW + '</a></div></div></section>' +

      cta('Want to play for D-1 Elite?', 'Tell the club you are interested and a coach will come watch you play before tryouts start.');
  };

  P.teams = function () {
    var groups = [
      ['Boys, high school', function (t) { return t.g === 'B' && t.level === 'hs'; }],
      ['Boys, 4th to 8th grade', function (t) { return t.g === 'B' && t.level === 'youth'; }],
      ['Girls, 4th to 8th grade', function (t) { return t.g === 'G'; }]
    ];
    return pageHead('Teams', 'Find your team', D.teams.length + ' teams and ' + PLAYERS.length + ' players on posted rosters. Tap a team to open it, or type a name.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="tools"><label class="search"><span class="sr">Search by player, coach or team</span><input id="q" type="search" placeholder="Player, coach or team" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Filter teams"><button type="button" class="chip on" data-f="all">All</button><button type="button" class="chip" data-f="B">Boys</button><button type="button" class="chip" data-f="G">Girls</button><button type="button" class="chip" data-f="hs">High school</button></div></div>' +
      '<p class="none" id="none" hidden>No team, coach or player matches that. Try a last name.</p>' +
      groups.map(function (g) {
        return '<div class="tgroup"><h2 class="tgroup-h">' + g[0] + '</h2><div class="trows">' + D.teams.filter(g[1]).map(function (t) { return teamRow(t); }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Rosters and coaches are the ones on each team\'s page at d1elite.com on ' + esc(C.asOf) + '.</p>' +
      '</div></section>' + cta('Not on a team yet?', 'Tryouts come first. One is required, two is better.');
  };

  P.team = function () {
    var t = team(qs.get('id')) || D.teams[0];
    var b = D.blocks[t.block], gym = D.gyms.mphs, ros = rosterOf(t.id);
    document.title = t.name + ' | D-1 Elite Washington';
    var idx = D.teams.indexOf(t), prev = D.teams[(idx + D.teams.length - 1) % D.teams.length], next = D.teams[(idx + 1) % D.teams.length];
    var coachHtml = t.coaches.length ? t.coaches.map(function (id) {
      var c = coach(id);
      return '<a class="crow" href="coaches.html#' + c.id + '">' + qball(initials(c.name), 'qb-sm') + '<span class="prow-main"><strong>' + esc(c.name) + '</strong><span>' + esc(c.line) + '</span></span>' + ARROW + '</a>';
    }).join('') : '<p class="empty">' + esc(t.coachNote) + '</p>';
    var sched = t.super24
      ? '<p>This team plays the Super 24 NXT Wave circuit, run by Hoopsource. The circuit has three stages. In 2026 they were held in Beaverton, Auburn and Beaverton, from April into July.</p><div class="empty">The 2027 stage dates post here as soon as the circuit releases them.</div>'
      : '<p>' + esc(D.season.tournaments) + '</p><div class="empty">The tournament schedule posts here once the coach sets it.</div>';
    return '<section class="th"><div class="wrap th-in">' +
      '<p class="crumb"><a href="teams.html">Teams</a> / ' + gword(t) + '</p>' +
      '<div class="th-row"><span class="th-mark">' + esc(t.mark) + '</span><div><h1>' + esc(t.name) + '</h1><p>' + (t.sub ? esc(t.sub) + '. ' : '') + 'Coached by ' + esc(coachNames(t)) + '.</p></div></div>' +
      '<nav class="jump" aria-label="On this page"><a href="#roster">Roster</a><a href="#practice">Practice</a><a href="#schedule">Schedule</a></nav>' +
      '</div></section>' +

      (t.photo ? '<section class="sec sec-flush"><div class="wrap"><figure class="frame frame-wide"><img src="img/' + t.photo + '" width="1600" height="1200" alt="' + esc(t.name) + ' team photo"><figcaption>' + esc(t.photoCap) + '</figcaption></figure></div></section>' : '') +

      '<section class="sec" id="roster"><div class="wrap">' + secHead('Roster', ros.length ? ros.length + ' players' : 'Roster posts here') +
      (ros.length
        ? '<p class="lead">Tap a player to open their page.</p><div class="rgrid">' + ros.map(function (p) { return playerRow(p); }).join('') + '</div><p class="fine">Names as listed on this team\'s page at d1elite.com. Numbers, positions and grad years are added by the club.</p>'
        : '<div class="empty">This team is listed for the season but its roster is not posted yet. It appears here after tryouts.</div>') +
      '</div></section>' +

      '<section class="sec sec-tint" id="practice"><div class="wrap two">' +
      '<div>' + secHead('Practice', 'Three nights a week') +
      '<dl class="rows"><div><dt>Team practice</dt><dd>' + esc(b.practice) + '</dd></div><div><dt>Training</dt><dd>' + esc(b.training) + '</dd></div>' +
      '<div><dt>Gym</dt><dd>' + esc(gym.name) + ', ' + esc(gym.town) + '<br><a href="' + maps(gym) + '" target="_blank" rel="noopener">Directions</a></dd></div>' +
      (t.note ? '<div><dt>Note</dt><dd>' + esc(t.note) + '</dd></div>' : '') + '</dl>' +
      '<p class="fine">Times as posted on the team\'s page. No practice during Marysville spring break.</p></div>' +
      '<div>' + secHead('Coaching', t.coaches.length > 1 ? 'Coaches' : 'Coach') + '<div class="rlist">' + coachHtml + '</div></div>' +
      '</div></section>' +

      '<section class="sec" id="schedule"><div class="wrap narrow">' + secHead('Schedule', 'Tournaments') + sched + '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="team.html?id=' + prev.id + '"><span>Previous team</span><strong>' + esc(prev.name) + '</strong></a><a href="team.html?id=' + next.id + '"><span>Next team</span><strong>' + esc(next.name) + '</strong></a></div></nav>';
  };

  P.players = function () {
    var withRoster = D.teams.filter(function (t) { return t.roster.length; });
    return pageHead('Players', 'The player board', PLAYERS.length + ' players from ' + withRoster.length + ' team rosters. College coaches: the high school teams come first. Tap a name to open the player\'s page.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="tools"><label class="search"><span class="sr">Search players</span><input id="q" type="search" placeholder="Search a name" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Filter players"><button type="button" class="chip on" data-f="hs">High school</button><button type="button" class="chip" data-f="B">All boys</button><button type="button" class="chip" data-f="G">All girls</button><button type="button" class="chip" data-f="all">Everyone</button></div></div>' +
      '<p class="none" id="none" hidden>No player matches that name.</p>' +
      withRoster.map(function (t) {
        return '<div class="tgroup" data-g="' + t.g + '" data-level="' + t.level + '"><h2 class="tgroup-h"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a><span>' + esc(coachNames(t)) + '</span></h2>' +
          '<div class="rgrid">' + rosterOf(t.id).map(function (p) { return playerRow(p); }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Names only, exactly as the club lists them on its own team pages. Nothing else about a player is shown unless the club posts it.</p>' +
      '</div></section>';
  };

  P.player = function () {
    var p = player(qs.get('id')) || PLAYERS[0];
    var t = team(p.team), ros = rosterOf(t.id), i = ros.indexOf(p);
    var prev = ros[(i + ros.length - 1) % ros.length], next = ros[(i + 1) % ros.length];
    var hs = t.level === 'hs';
    document.title = p.name + ', ' + t.name + ' | D-1 Elite Washington';
    return '<section class="plh"><div class="wrap">' +
      '<p class="crumb"><a href="teams.html">Teams</a> / <a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></p>' +
      '<div class="plh-row">' + qball(initials(p.name), 'qb-xl') + '<div><p class="kick kick-light">' + (hs ? 'Recruiting page' : 'Player page') + '</p><h1>' + esc(p.name) + '</h1>' +
      '<p class="plh-team"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>' + (t.sub ? ', ' + esc(t.sub.toLowerCase()) : '') + '</p></div></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Profile', 'The basics') +
      '<dl class="rows"><div><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></dd></div>' +
      '<div><dt>' + (t.coaches.length > 1 ? 'Coaches' : 'Coach') + '</dt><dd>' + esc(coachNames(t)) + '</dd></div>' +
      '<div><dt>Club</dt><dd>D-1 Elite Washington, Marysville</dd></div>' +
      (t.super24 ? '<div><dt>Circuit</dt><dd>Super 24 NXT Wave</dd></div>' : '') + '</dl>' +
      '<div class="slots">' + slot('Number', 'Added by the club') + slot('Position', 'Added by the club') + slot('Grad year', 'Added by the club') + '</div>' +
      '</div>' +
      '<div>' + secHead('Film', 'Highlight video') +
      '<div class="vslot"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 16l13 8-13 8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
      '<strong>Video goes here</strong><span>The family or the club pastes a highlight link and it plays on this page. Nothing is posted yet.</span></div>' +
      '<div class="mslot"><strong>Measurables and notes</strong><span>Left empty on purpose. Only what the family and the club choose to post appears here.</span></div>' +
      '</div></div></section>' +

      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Contact', hs ? 'College coaches' : 'Questions about this team') +
      '<p>' + (hs ? 'To ask about ' + esc(first(p.name)) + ', go through the club. Director Jared Stohl answers recruiting questions for every D-1 Elite player.' : 'Players are never contacted through this page. Reach the club and the director will get back to you.') + '</p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a><a class="btn btn-line" href="mailto:' + C.email + '">Email Jared</a></div>' +
      '<button class="copy" type="button" id="copy">Copy the link to this page</button></div>' +
      '<div>' + secHead('Teammates', esc(t.name)) + '<div class="mates">' + ros.filter(function (x) { return x !== p; }).map(function (x) { return '<a href="player.html?id=' + x.id + '">' + esc(x.name) + '</a>'; }).join('') + '</div></div>' +
      '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="player.html?id=' + prev.id + '"><span>Previous player</span><strong>' + esc(prev.name) + '</strong></a><a href="player.html?id=' + next.id + '"><span>Next player</span><strong>' + esc(next.name) + '</strong></a></div></nav>';
  };

  P.alumni = function () {
    var years = [];
    D.alumni.forEach(function (a) { if (years.indexOf(a.year) < 0) years.push(a.year); });
    return pageHead('Alumni', 'Where D-1 Elite players went next', D.alumni.length + ' alumni from the classes of 2022 through 2025, and the college each one went on to, as listed on the club\'s own alumni page. ' + D.alumni.filter(function (a) { return a.photo; }).length + ' of them are shown with their college roster photo.') +
      '<section class="sec"><div class="wrap al">' +
      '<div class="al-list">' + years.map(function (y) {
        return '<div class="al-year"><h2><span>Class of</span>' + y + '</h2><ul>' + D.alumni.filter(function (a) { return a.year === y; }).map(function (a) {
          var meta = a.photo ? [a.num ? 'No. ' + a.num : '', a.pos, a.ht, a.season + ' roster'].filter(Boolean).join(' · ') : '';
          return '<li class="al-p">' + (a.photo ? '<img class="al-ph" src="img/alumni/' + a.photo + '" width="76" height="95" loading="lazy" alt="' + esc(a.name) + ', ' + esc(a.rosterSchool) + ' roster photo">' : '<span class="al-ph al-ph-0" aria-hidden="true">' + esc(initials(a.name)) + '</span>') +
            '<div><strong>' + esc(a.name) + '</strong><span>' + esc(a.college) + '</span>' + (meta ? '<span class="al-meta">' + esc(meta) + '</span>' : '') + (a.note ? '<span class="al-note">' + esc(a.note) + '</span>' : '') + (a.now ? '<em>' + esc(a.now) + '</em>' : '') +
            (a.url ? '<a class="al-link" href="' + a.url + '" target="_blank" rel="noopener">' + esc(a.linkLabel || 'College roster page') + ' ' + ARROW + '</a>' : '') + '</div></li>';
        }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      '<aside class="al-side"><figure class="frame frame-tall"><img src="img/alumni-college.jpg" width="900" height="1200" alt="Two D-1 Elite alumni holding their college jerseys after a game"><figcaption>Two alumni after a college game. Photo from the club\'s alumni page.</figcaption></figure>' +
      '<div class="note"><strong>Two of them came back to coach.</strong><p>Max Mayo (2024) coaches the Boys 6th Grade team and Luke Dobler (2022) coaches a 17U team.</p></div></aside>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap">' + secHead('From the club', 'Commitment days') +
      '<div class="posts">' + [
        ['commit-george-fox.jpg', 960, 960, 'Charlie Powers, committed to George Fox'],
        ['signing-dordt.jpg', 940, 788, 'Andrew Devries signing with Dordt'],
        ['commit-bates.jpg', 960, 960, 'Taras Fesiienko, committed to Bates'],
        ['alumni-argos.jpg', 1079, 1441, 'Three D-1 Elite alumni together at the University of Providence']
      ].map(function (p) { return '<figure><img src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" loading="lazy" alt="' + esc(p[3]) + '"><figcaption>' + esc(p[3]) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<p class="fine">Graphics and photos from the club\'s own alumni page and gallery. Headshots above are each college\'s own roster photo, with a link to the roster page it came from. Number, position and height are as that roster lists them. Honors and season numbers under a name are from that school\'s own athletics site, or from the Northwest Athletic Conference statistics for the Everett and Bellevue players. Seasons still in progress are as of December 11, 2026.</p></div></section>' +
      cta('The next names on this page are on the player board', 'High school players each have a page a college coach can open.');
  };

  P.coaches = function () {
    var staff = D.coaches.filter(function (c) { return c.id !== 'jared-stohl'; });
    return pageHead('Coaches', 'Paid coaches. No parent coaches.', 'Each team has its own paid coach, and Jared Stohl oversees every team and every training.') +
      '<section class="sec" id="jared-stohl"><div class="wrap split">' +
      '<figure class="frame"><img src="img/stohl-portland.jpg" width="1013" height="804" alt="Jared Stohl, in purple for Portland, defending against Washington State"><figcaption>Jared Stohl, in purple for Portland, against Washington State. Photo from d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('Founder and Director', 'Jared Stohl') +
      '<p>Jared grew up in Marysville and played at Marysville Pilchuck High School, where he was a four year starter, a two time WesCo League Player of the Year and the school\'s all time leading scorer.</p>' +
      '<p>At the University of Portland he became the Pilots\' career leader in three pointers. He led all of NCAA Division I in three point percentage in 2009 to 10 at .478, was third in the nation the year before at .456, and was twice All WCC honorable mention.</p>' +
      '<p>After college he played one season as a professional in Germany. A back injury the next year ended his playing days, and he came home to Marysville to coach.</p></div></div>' +
      '<div class="wrap"><dl class="facts facts-4"><div><dt>.478</dt><dd>NCAA Division I leader in three point percentage, 2009 to 10</dd></div>' +
      '<div><dt>336</dt><dd>Career threes at Portland, on 754 attempts</dd></div>' +
      '<div><dt>10</dt><dd>Threes in one game against Idaho, a school and Chiles Center record</dd></div>' +
      '<div><dt>3rd</dt><dd>All time in the West Coast Conference for career threes</dd></div></dl>' +
      '<blockquote class="quote"><p>"I never had the size, strength or uncanny jumping ability. I had to make up for all of that with my ability to shoot the basketball. This was something that did not come naturally. I had to dedicate myself to it."</p><cite>Jared Stohl</cite></blockquote>' +
      '<div class="two jlist"><div>' + secHead('The list', 'One spot behind J.J. Redick') +
      '<p>The club\'s About page shows a top 25 ranking of college three point shooters. Jared is on it at number 11, with Kyle Korver and J.J. Redick above him and Stephen Curry four spots below.</p>' +
      '<div class="tbl-scroll"><table class="tbl tbl-list"><thead><tr><th>No.</th><th>Player</th><th>School</th><th>3PM</th><th>Pct</th></tr></thead><tbody>' + [
        [3, 'Kyle Korver', 'Creighton', 371, '.453'], [9, 'Fletcher Magee', 'Wofford', 351, '.4432'], [10, 'J.J. Redick', 'Duke', 457, '.4059'], [11, 'Jared Stohl', 'Portland', 336, '.4456'], [12, 'Ryan Wittman', 'Cornell', 377, '.4314'], [13, 'Jason Kapono', 'UCLA', 317, '.4465'], [15, 'Stephen Curry', 'Davidson', 414, '.4124']
      ].map(function (r) { return '<tr' + (r[0] === 11 ? ' class="me"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="fine">Seven of the 25 rows, copied from the ranking pictured on d1elite.com/about. The club\'s page does not say who published it.</p></div>' +
      '<div>' + secHead('At Portland', 'Four seasons, 126 games') +
      '<div class="jhead"><img src="img/alumni/jared-stohl.jpg" width="75" height="94" alt="Jared Stohl, University of Portland roster photo"><p>No. 20, guard, 6\'2". His senior year roster photo from portlandpilots.com.</p></div>' +
      '<div class="tbl-scroll"><table class="tbl"><thead><tr><th>Season</th><th>GP</th><th>Min</th><th>FG%</th><th>3P%</th><th>FT%</th><th>Pts</th></tr></thead><tbody>' + [
        ['2007 to 08', 30, '21.4', '44.2', '41.1', '69.2', '7.6'], ['2008 to 09', 32, '25.9', '47.7', '45.6', '84.4', '11.2'], ['2009 to 10', 32, '28.3', '46.3', '47.8', '91.7', '11.5'], ['2010 to 11', 32, '32.6', '43.3', '42.7', '89.2', '14.1']
      ].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="fine">Per game averages, from the career stats table pictured on d1elite.com/about.</p></div></div>' +
      '<p class="fine">Sources: the director\'s biography on d1elite.com (career total, WCC rank, Germany) and his University of Portland roster biography at portlandpilots.com (high school honors, .478 and .456 seasons, 10 threes against Idaho, All WCC honorable mention).</p></div></section>' +

      '<section class="sec sec-dark" id="story"><div class="wrap">' + secHead('His story', 'Elite is made, not born') +
      '<ol class="tl">' + [
        ['Second grade', 'Hours in the gym with his dad', 'His father Eric, who played at Peninsula College, starts him on shooting drills, often with a ball feeding machine.'],
        ['High school', 'Marysville Pilchuck', 'Four year starter, two time WesCo League Player of the Year, and the school\'s all time leading scorer.'],
        ['2007 to 08', 'A freshman record', 'Makes 58 threes in his first season at the University of Portland, a Pilots freshman record.'],
        ['January 2009', 'Nine threes, 33 points', 'Hits nine threes against San Francisco on the way to 89 for the season, third in the nation at .456.'],
        ['November 2009', '5 for 5 against UCLA', 'Makes all five of his threes in Portland\'s upset of UCLA at the 76 Classic.'],
        ['December 2009', 'Ten in one game', 'Ten threes against Idaho, a school and Chiles Center record at the time. He finishes the year at .478, the best in NCAA Division I.'],
        ['2011', '336 threes', 'Leaves Portland with 1,401 points and 336 threes in 126 games, then signs with the Crailsheim Merlins in Germany.'],
        ['Home', 'D-1 Elite', 'A back injury ends his playing days. He comes home to Marysville and starts a club for kids from 4th grade through high school.'],
        ['2019', 'The D-1 Shooter', 'Runs shooting clinics and small group workouts under that name. The summer clinic sells out.'],
        ['2026', 'Super 24 champions', 'D-1 Elite joins the NXT Wave Super 24 and wins a 2026 title.']
      ].map(function (r) { return '<li><span class="tl-when">' + r[0] + '</span><div><strong>' + r[1] + '</strong><p>' + r[2] + '</p></div></li>'; }).join('') +
      '<li class="tl-next"><span class="tl-when">Next</span><div><strong>All Net Shooting Lab</strong><p>Jared leads the training at a membership shooting gym planned for downtown Stanwood: five hoops, each with its own Dr Dish machine.</p><a class="tlink tlink-light" href="https://all-net-shooting-lab.vercel.app/" target="_blank" rel="noopener">See the sample site for the lab ' + ARROW + '</a></div></li></ol>' +
      '<p class="fine">Sources: The Herald of Everett, Athlete of the Week, December 4, 2009 (his father, the ball feeding machine, UCLA). His University of Portland roster biography (high school honors, records, the .456 and .478 seasons). Sports Reference (126 games, 1,401 points, 336 threes). Portland Pilots news, November 25, 2011 (Crailsheim). The club\'s own site and Jared\'s training page (the club, the clinics, the Super 24). allnetlab.com (the lab).</p></div></section>' +

      '<section class="sec sec-tint"><div class="wrap">' + secHead('Staff', 'The coaches') +
      '<div class="staff">' + staff.map(function (c) {
        var ts = teamsOf(c.id);
        return '<div class="st" id="' + c.id + '">' + (c.photo ? '<img class="st-ph" src="img/' + c.photo + '" width="64" height="80" loading="lazy" alt="' + esc(c.name) + '">' : qball(initials(c.name), 'qb-md')) + '<div><h3>' + esc(c.name) + '</h3><p class="st-role">' + esc(c.role) + '</p><p>' + esc(c.line) + '</p>' +
          (ts.length ? '<p class="st-teams">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</p>' : '<p class="st-teams"><span>Alternate coach</span></p>') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="fine">Coach notes are the club\'s own, from its 2026 coach list. Team assignments follow each team\'s page.</p></div></section>' +
      cta('Coached the way Jared was coached', 'The same concepts he was taught at Portland, at every grade.');
  };

  P.about = function () {
    var S = D.season;
    return pageHead('About', 'Play for each other', 'D-1 Elite teaches kids how to use basketball as a tool to further their education and become college athletes.') +
      '<section class="sec"><div class="wrap split">' +
      '<div>' + secHead('The program', 'What D-1 Elite is for') +
      '<p>Whether the goal is making varsity, playing in college, or being the best shooter on the team, D-1 Elite teaches the skills, character, work ethic and basketball IQ that get a player there.</p>' +
      '<p>Jared Stohl started the club for kids from 4th grade through high school after his own playing career. It is a registered nonprofit, and every class from 2022 through 2025 has players who went on to college programs.</p>' +
      '<a class="tlink" href="alumni.html">See the alumni ' + ARROW + '</a></div>' +
      '<figure class="frame"><img src="img/game-huddle.jpg" width="1400" height="946" alt="A D-1 Elite coach talking to his team during a timeout"><figcaption>Timeout. Photo from the club\'s gallery.</figcaption></figure>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Practice', 'What a practice looks like') +
      '<ol class="steps"><li><strong>Skill work, 20 to 30 minutes</strong><span>High level fundamentals that carry straight into games. College and pro players work on the same basics.</span></li>' +
      '<li><strong>Team work</strong><span>Plays, the motion offense, and defensive and offensive schemes.</span></li>' +
      '<li><strong>Live play, the last half</strong><span>Controlled scrimmage with coaching on the fly, the way a college practice runs. This is where players grow the most.</span></li></ol>' +
      '<p>The concepts are the ones Coach Jared was taught at Portland: the defensive principles taught at Virginia under Tony Bennett, and switching principles from Gonzaga under Mark Few.</p></div>' +
      '<div>' + secHead('The season', 'What families get') + ticks(S.covers) +
      '<dl class="rows"><div><dt>Season</dt><dd>' + esc(S.shape) + '</dd></div><div><dt>Tournaments</dt><dd>' + esc(S.tournaments) + '</dd></div>' +
      '<div><dt>Dues</dt><dd>' + esc(S.duesYouth) + ' ' + esc(S.duesTravel) + '</dd></div>' +
      '<div><dt>Not included</dt><dd>' + S.notCovered.map(esc).join('. ') + '.</dd></div>' +
      '<div><dt>Help with dues</dt><dd>' + esc(S.aid) + '</dd></div></dl>' +
      '<p class="fine">Costs and dates as posted by the club on ' + esc(C.asOf) + '. Tournament fees are not refunded for events a player misses.</p></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Players', 'What we expect from players') +
      ticks(['Play hard 100 percent of the time.', 'Do not complain to referees.', 'Be a great teammate. Encourage, communicate, and make your teammate better.', 'Show up on time, to practices and to tournaments. Multi sport athletes: tell your coach your schedule.', 'Learn the plays and the concepts. Be a student of the game.', 'Be coachable. Look the coach in the eye and do not talk back.']) +
      '<p class="fine">Attendance may affect playing time at the coach\'s discretion.</p></div>' +
      '<div>' + secHead('Parents', 'What we expect from parents') +
      ticks(['Do not coach your child from the sideline. Give the coach room to build a relationship with your player.', 'Do not yell at or talk down to referees. Let the coach work the officials.', 'Parents are welcome at practice. Save the coaching for the ride home.', 'Wait 24 hours after a game before raising a concern with a coach.']) +
      '<div class="note"><strong>Playing time</strong><p>It is earned, not guaranteed. A player who wants more should ask the coach first: "What do I need to work on to get more time?" If that does not settle it, come to Jared and he will look at film and go over strengths and weaknesses.</p></div></div>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap narrow">' + secHead('Gear', 'Team store') +
      '<p>The club runs a Nike team store for D-1 Elite apparel. The club collects jersey sizes and numbers at the start of the season.</p>' +
      '<a class="btn btn-line" href="' + C.gearStore + '" target="_blank" rel="noopener">Open the D-1 Elite team store</a></div></section>' +
      cta('Ready to try out?', 'One tryout is required. Two is better.');
  };

  P.super24 = function () {
    var s24 = D.teams.filter(function (t) { return t.super24; });
    return pageHead('Super 24', '2026 Super 24 champions', 'D-1 Elite\'s high school boys play the Super 24 NXT Wave circuit, a high academic showcase series run by Hoopsource.') +
      '<section class="sec sec-flush"><div class="wrap"><figure class="frame frame-wide"><img src="img/champs-2026.jpg" width="1600" height="1200" alt="D-1 Elite players and coaches with the Super 24 trophy"><figcaption>2026 Super 24 champions. Photo from the club\'s home page.</figcaption></figure></div></section>' +
      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('The circuit', 'What the Super 24 is') +
      '<p>The Super 24 is a showcase series for high academic, high character players who can play college basketball and are often overlooked. Programs are invited by the circuit\'s board, and college coaches register to receive a coaches packet.</p>' +
      '<dl class="rows"><div><dt>Levels</dt><dd>Boys 17U, 16U and 15U</dd></div><div><dt>Format</dt><dd>Three stages. Teams that play all three are eligible for the circuit finals.</dd></div>' +
      '<div><dt>2026 stages</dt><dd>Beaverton, Oregon. Auburn, Washington. Beaverton, Oregon.</dd></div>' +
      '<div><dt>2027 stages</dt><dd>Dates post here when the circuit releases them.</dd></div></dl>' +
      '<p class="fine">Circuit facts from hoopsourcebasketball.com, where D-1 Elite is listed among the committed programs.</p>' +
      '<h3 class="h3">D-1 Elite\'s Super 24 teams</h3><div class="trows">' + s24.map(function (t) { return teamRow(t); }).join('') + '</div></div>' +
      '<div><figure class="flyer"><img src="img/super24-field.jpg" width="872" height="1114" alt="Circuit flyer announcing the 2025 to 2026 Super 24 NXT Wave field, with the D-1 Elite logo first"><figcaption>The circuit\'s own announcement of the 2025 to 2026 field. D-1 Elite is the first logo.</figcaption></figure></div>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap split">' +
      '<figure class="frame"><img src="img/champs-shirts.jpg" width="1400" height="1050" alt="D-1 Elite players holding up champions shirts at the Super 24"><figcaption>Champions shirts. Photo from the club\'s home page.</figcaption></figure>' +
      '<div>' + secHead('Girls', 'A circuit path for girls too') +
      '<p>The club\'s tryout sign up lists a 9th grade girls team on the Puma NXTPRO circuit alongside the 4th through 8th grade girls teams.</p>' +
      '<a class="tlink" href="tryouts.html">See tryout dates ' + ARROW + '</a></div></div></section>' +
      cta('College coaches', 'Every Super 24 player has a page on the player board.');
  };

  P.training = function () {
    var v = D.gyms.valley;
    return pageHead('Training', 'Learn to shoot from a shooter', 'Jared Stohl runs every training himself. Shooting is his specialty, and he also teaches drives, hesitations and footwork.') +
      '<section class="sec"><div class="wrap split">' +
      '<figure class="frame"><img src="img/training.jpg" width="1400" height="788" alt="Jared Stohl running a shooting workout with a player in a gym"><figcaption>Jared running a workout. Frame from the training video on d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('Every week', 'Wednesday training') +
      '<p>Every D-1 Elite team trains on Wednesdays at Marysville Pilchuck High School, on top of its two team practices. It is part of the season, not an extra.</p>' +
      '<dl class="rows"><div><dt>4th to 7th grade</dt><dd>' + esc(D.blocks.early.training) + '</dd></div><div><dt>8th grade and up</dt><dd>' + esc(D.blocks.late.training) + '</dd></div></dl></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap split">' +
      '<div>' + secHead('Where it started', 'The D-1 Shooter clinics') +
      '<p>Before the Only Makes series, Jared ran his shooting clinics and small group workouts as The D-1 Shooter. The summer 2019 clinic sold out.</p>' +
      '<p>The promise on his training page then is the same one now: a quicker release, and a mind trained to only make shots.</p></div>' +
      '<figure class="frame"><img src="img/shooter-clinic.jpg" width="1440" height="1440" loading="lazy" alt="A gym full of players in red D-1 Shooter shirts, each holding a basketball, at a shooting clinic"><figcaption>A D-1 Shooter clinic, August 2019. Photo from Jared\'s training page on Instagram.</figcaption></figure>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Skills training', 'Monthly plans') +
      '<p>Skills training with Jared, sold by the month. Only 30 spots are offered.</p>' +
      '<dl class="rows"><div><dt>Four trainings a month</dt><dd>$100</dd></div><div><dt>Unlimited, up to 12 a month</dt><dd>$200</dd></div></dl>' +
      '<p>Looking for small group training? Text Jared.</p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a></div>' +
      '<p class="fine">Prices as posted on the club\'s training page on ' + esc(C.asOf) + '.</p></div>' +
      '<div class="om"><img class="om-badge" src="img/only-makes-badge.png" width="520" height="520" alt="D1 Elite Only Makes Shooting Series badge">' +
      '<div><h3 class="h3">Only Makes Shooting Series</h3><p>A one month series built to transform a shot. Jared analyzes each player\'s form and gives feedback after day one. Every player has a number of makes to hit each week, and the count is tracked across the month. A performance shirt is included.</p></div></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Last series', 'August and September 2025') +
      '<dl class="rows"><div><dt>Who</dt><dd>5th grade and up, boys and girls</dd></div><div><dt>When</dt><dd>Wednesdays, 6:00 to 7:30 PM</dd></div>' +
      '<div><dt>Where</dt><dd>' + esc(v.name) + '<br>' + esc(v.addr) + '<br><a href="' + maps(v) + '" target="_blank" rel="noopener">Directions</a></dd></div>' +
      '<div><dt>Spots</dt><dd>18 per month. August sold out.</dd></div></dl>' +
      '<div class="empty">The next Only Makes series posts here when Jared sets the dates.</div></div>' +
      '<figure class="flyer"><img src="img/only-makes-flyer.jpg" width="1400" height="788" alt="Only Makes Shooting Series flyer for August and September 2025"><figcaption>The club\'s flyer for the 2025 series.</figcaption></figure>' +
      '</div></section>' +
      '<section class="sec sec-dark"><div class="wrap split">' +
      '<div>' + secHead('Coming to Stanwood', 'All Net Shooting Lab') +
      '<p>Jared also leads the training at All Net Shooting Lab, a membership shooting gym planned for downtown Stanwood. One half of the gym is five hoops that members reserve, each with its own Dr Dish machine and stat tracking. The other half is a half court for small group training and team rentals.</p>' +
      '<p>The lab has its own sample site, built to go with this one.</p>' +
      '<div class="btn-row"><a class="btn btn-light" href="https://all-net-shooting-lab.vercel.app/" target="_blank" rel="noopener">Open the lab sample site</a></div>' +
      '<p class="fine">As described on allnetlab.com.</p></div>' +
      '<dl class="facts facts-dark"><div><dt>5</dt><dd>Hoops members reserve, each with a Dr Dish machine</dd></div><div><dt>1,200</dt><dd>Shots an hour on a machine, the number the lab advertises</dd></div></dl>' +
      '</div></section>' +
      cta('Want in on the next series?', 'Text Jared and he will tell you when it opens.');
  };

  P.tryouts = function () {
    var T = D.tryouts, S = D.season;
    return pageHead('Tryouts', 'Tryouts for the next season', 'Two tryouts, a week apart. You need to make one. Tell the club you are coming and a coach will come watch you play for your school or feeder team first.') +
      '<section class="sec"><div class="wrap">' +
      T.sessions.map(function (s) {
        var g = D.gyms[s.gym];
        return '<div class="ts"><div class="ts-h"><span class="ts-n">' + s.n + '</span><div><h2>Tryout ' + s.n + '</h2><p>' + esc(g.name) + ', ' + esc(g.town) + ' <a href="' + maps(g) + '" target="_blank" rel="noopener">Directions</a></p></div></div>' +
          '<div class="ts-days">' + s.days.map(function (d) {
            return '<div class="ts-day"><h3>' + d.who + '<span>' + esc(d.date) + '</span></h3><dl class="rows rows-tight">' + d.slots.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div>';
          }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Dates and times as posted on d1elite.com on ' + esc(C.asOf) + '. Check with the club before you travel.</p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="register.html">Sign up for tryouts</a><a class="btn btn-line" href="' + sms(C.phone) + '">Text a question</a></div>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap">' + secHead('Before you come', 'What to know') +
      '<div class="know">' + T.know.map(function (k) { return '<div><h3>' + esc(k[0]) + '</h3><p>' + esc(k[1]) + '</p></div>'; }).join('') + '</div>' +
      '<blockquote class="quote quote-sm"><p>"Please know this tryout has no bearing on your kid\'s success, and we do not always get it right."</p><cite>From the club\'s tryout notes</cite></blockquote>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('The season', 'If you make a team') +
      '<dl class="rows"><div><dt>Practice</dt><dd>Tuesdays and Thursdays in Marysville. 4th to 7th grade 6:00 to 7:30 PM, 8th to 11th grade 7:30 to 9:00 PM.</dd></div>' +
      '<div><dt>Training</dt><dd>Wednesdays, same times.</dd></div><div><dt>Season</dt><dd>' + esc(S.shape) + '</dd></div><div><dt>Tournaments</dt><dd>Seven.</dd></div></dl>' +
      '<a class="tlink" href="gyms.html">Gyms and practice times ' + ARROW + '</a></div>' +
      '<div>' + secHead('Cost', 'What it costs and covers') +
      '<dl class="rows"><div><dt>4th to 8th grade</dt><dd>' + esc(S.duesYouth) + '</dd></div><div><dt>Circuit travel teams</dt><dd>' + esc(S.duesTravel) + '</dd></div><div><dt>Tryout fee</dt><dd>' + T.fee + '</dd></div></dl>' +
      ticks(S.covers) + '<p class="fine">' + esc(S.aid) + ' Jerseys are not in the price, roughly $100 to $200. Costs as posted by the club.</p></div>' +
      '</div></section>' + cta('Let us know you are coming', 'It takes two minutes and it helps the coaches plan the groups.');
  };

  P.register = function () {
    var T = D.tryouts;
    var f = function (id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" required' + (extra || '') + '></div>'; };
    var sel = function (id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '" required><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; };
    var when = [];
    T.sessions.forEach(function (s) { s.days.forEach(function (d) { when.push('Tryout ' + s.n + ', ' + d.who.toLowerCase() + ': ' + d.date + ' at ' + D.gyms[s.gym].short); }); });
    when.push('Both tryouts');
    return pageHead('Tryout sign up', 'Let us know you want to try out', 'Tell the club you are coming and a coach will come watch you play on your high school or feeder team before tryouts start.') +
      '<section class="sec"><div class="wrap form-wrap">' +
      '<form class="form" id="reg" novalidate>' +
      '<p class="form-flag">Sample form. Nothing you type here is sent or saved.</p>' +
      '<fieldset><legend>Player</legend><div class="fgrid">' + f('pf', 'Player first name') + f('pl', 'Player last name') + f('city', 'City or high school') +
      sel('grade', 'Grade level and team', T.grades) + f('num', 'Preferred jersey number', 'text', ' inputmode="numeric" maxlength="2"') + sel('shirt', 'T-shirt size', T.shirts) + '</div></fieldset>' +
      '<fieldset><legend>Parent or guardian</legend><div class="fgrid">' + f('gf', 'Parent first name') + f('gl', 'Parent last name') + f('em', 'Contact email', 'email', ' autocomplete="email"') + f('ph', 'Phone', 'tel', ' autocomplete="tel"') + '</div></fieldset>' +
      '<fieldset><legend>Tryout</legend><div class="fgrid">' + sel('when', 'Which tryout will you attend?', when) + sel('pay', 'Tryout fee, ' + T.fee, ['Venmo ' + C.venmo + ' before tryouts', 'Cash at the door']) + '</div>' +
      '<label class="check"><input type="checkbox" id="waiver" required><span>I am the player\'s parent or legal guardian, and I have read and agree to the club\'s tryout liability waiver.</span></label></fieldset>' +
      '<button class="btn btn-solid btn-big" type="submit">Send my sign up</button>' +
      '<div class="ok" id="ok" role="status" tabindex="-1" hidden><strong>This is a sample.</strong><p>On your real site this goes straight to the club, and the family gets a confirmation with their tryout time. Nothing was sent and nothing was saved.</p></div>' +
      '</form>' +
      '<aside class="form-side"><div class="note"><strong>What happens next</strong><p>Come to at least one tryout. Coaches call on Thursday and Friday, and teams are posted by Saturday morning.</p></div>' +
      '<div class="note"><strong>Bring</strong><p>A reversible jersey, a water bottle, your own ball, and ' + T.fee + ' if you have not paid by Venmo.</p></div>' +
      '<a class="tlink" href="tryouts.html">Tryout dates and times ' + ARROW + '</a></aside>' +
      '</div></section>';
  };

  P.gyms = function () {
    var order = ['mphs', 'mghs', 'valley'];
    return pageHead('Gyms and practice', 'Where and when we practice', 'Practices are in Marysville. Every team is in the gym three nights a week during the season.') +
      '<section class="sec"><div class="wrap">' + secHead('Practice times', 'By team') +
      '<div class="ptable" role="table" aria-label="Practice times by team"><div class="ptable-h" role="row"><span role="columnheader">Team</span><span role="columnheader">Team practice</span><span role="columnheader">Training</span></div>' +
      D.teams.map(function (t) {
        var b = D.blocks[t.block];
        return '<a class="ptable-r" role="row" href="team.html?id=' + t.id + '"><strong role="cell">' + esc(t.name) + '</strong><span role="cell"><i>Practice</i>' + esc(b.practice) + '</span><span role="cell"><i>Training</i>' + esc(b.training) + '</span></a>';
      }).join('') + '</div>' +
      '<p class="fine">All at Marysville Pilchuck High School, as posted on each team\'s page. No practice during Marysville spring break. The 16U team has no team practice in June, only Wednesday training.</p>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap">' + secHead('Gyms', 'Where to go') +
      '<div class="gyms">' + order.map(function (k) {
        var g = D.gyms[k];
        return '<div class="gym"><h3>' + esc(g.name) + '</h3><p class="gym-town">' + esc(g.addr || g.town) + '</p><p>' + esc(g.use) + '</p><a class="btn btn-line" href="' + maps(g) + '" target="_blank" rel="noopener">Directions</a></div>';
      }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap split"><figure class="frame"><img src="img/game-jumper.jpg" width="1400" height="933" alt="A D-1 Elite player shooting a jump shot in a game"><figcaption>Game day. Photo from the club\'s gallery.</figcaption></figure>' +
      '<div>' + secHead('Game days', 'Tournaments') + '<p>' + esc(D.season.tournaments) + '</p><p>Each team\'s tournament schedule posts on its own team page.</p><a class="tlink" href="teams.html">Find your team ' + ARROW + '</a></div></div></section>';
  };

  P.photos = function () {
    return pageHead('Photos', 'D-1 Elite in the gym', 'Photos from the club\'s own gallery, shown whole.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) {
        return '<figure><img src="img/' + p.f + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" alt="' + esc(p.cap) + '"><figcaption>' + esc(p.cap) + '</figcaption></figure>';
      }).join('') + '</div><p class="fine">On the real site, coaches add photos from their phone after each tournament.</p></div></section>';
  };

  P.contact = function () {
    return pageHead('Contact', 'Talk to Jared', 'Questions about joining a team, tryouts or training go straight to the director.') +
      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Director', 'Jared Stohl') +
      '<dl class="rows"><div><dt>Text or call</dt><dd><a href="' + sms(C.phone) + '">' + esc(C.phone) + '</a><br>' + esc(C.phoneNote) + '</dd></div>' +
      '<div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + esc(C.email) + '</a></dd></div>' +
      '<div><dt>Scheduling</dt><dd>Assistant Director Joe Fridrich oversees all scheduling.</dd></div>' +
      '<div><dt>Home gym</dt><dd>' + esc(D.gyms.mphs.name) + ', ' + esc(D.gyms.mphs.town) + '</dd></div></dl>' +
      '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text Jared</a><a class="btn btn-line" href="' + tel(C.phone) + '">Call</a><a class="btn btn-line" href="mailto:' + C.email + '">Email</a></div></div>' +
      '<div>' + secHead('Follow', 'Updates') + '<p>The club posts updates on Instagram and Facebook.</p>' +
      '<div class="rlist"><a class="crow" href="' + C.instagram + '" target="_blank" rel="noopener"><span class="prow-main"><strong>Instagram</strong><span>d1elitebasketball</span></span>' + ARROW + '</a>' +
      '<a class="crow" href="' + C.facebook + '" target="_blank" rel="noopener"><span class="prow-main"><strong>Facebook</strong><span>d1elitebasketball</span></span>' + ARROW + '</a>' +
      '<a class="crow" href="' + C.gearStore + '" target="_blank" rel="noopener"><span class="prow-main"><strong>Team store</strong><span>D-1 Elite Nike apparel</span></span>' + ARROW + '</a></div>' +
      '<div class="note"><strong>Help with dues</strong><p>' + esc(D.season.aid) + '</p></div></div>' +
      '</div></section>' + cta('Thinking about trying out?', 'Sign up and a coach will come watch you play first.');
  };

  /* ---------- draw ---------- */
  var body = (P[page] || P.home)();
  app.innerHTML = header() + '<main id="main">' + body + '</main>' + footer();

  /* ---------- wiring ---------- */
  var menuBtn = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  menuBtn.addEventListener('click', function () {
    var open = sheet.hidden;
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  function norm(s) { return s.toLowerCase().replace(/[^a-z0-9 ]/g, ''); }

  if (page === 'teams') {
    var f = 'all', q = document.getElementById('q'), none = document.getElementById('none');
    var apply = function () {
      var term = norm(q.value.trim()), shown = 0;
      document.querySelectorAll('.tgroup').forEach(function (grp) {
        var any = 0;
        grp.querySelectorAll('.trow').forEach(function (row) {
          var t = team(row.getAttribute('href').split('id=')[1]);
          var okF = f === 'all' || (f === 'hs' ? t.level === 'hs' : t.g === f);
          var hit = '', okQ = !term;
          if (term) {
            if (norm(t.name + ' ' + coachNames(t)).indexOf(term) > -1) okQ = true;
            var m = t.roster.filter(function (n) { return norm(n).indexOf(term) > -1; });
            if (m.length) { okQ = true; hit = m.slice(0, 3).join(', ') + (m.length > 1 ? ' play here' : ' plays here'); }
          }
          var old = row.querySelector('.trow-hit');
          if (old) old.remove();
          if (hit) { var s = document.createElement('span'); s.className = 'trow-hit'; s.textContent = hit; row.querySelector('.trow-main').appendChild(s); }
          var on = okF && okQ;
          row.hidden = !on;
          if (on) { any++; shown++; }
        });
        grp.hidden = !any;
      });
      none.hidden = shown > 0;
    };
    q.addEventListener('input', apply);
    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on'); f = c.getAttribute('data-f'); apply();
      });
    });
  }

  if (page === 'players') {
    var pf = 'hs', pq = document.getElementById('q'), pnone = document.getElementById('none');
    var papply = function () {
      var term = norm(pq.value.trim()), shown = 0;
      document.querySelectorAll('.tgroup').forEach(function (grp) {
        var g = grp.getAttribute('data-g'), lv = grp.getAttribute('data-level');
        /* a typed name searches everyone, whatever chip is on */
        var okF = term ? true : (pf === 'all' || (pf === 'hs' ? lv === 'hs' : g === pf));
        var any = 0;
        grp.querySelectorAll('.prow').forEach(function (row) {
          var on = okF && (!term || norm(row.querySelector('strong').textContent).indexOf(term) > -1);
          row.hidden = !on;
          if (on) { any++; shown++; }
        });
        grp.hidden = !any;
      });
      pnone.hidden = shown > 0;
    };
    pq.addEventListener('input', papply);
    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on'); pf = c.getAttribute('data-f'); papply();
      });
    });
    papply();
  }

  if (page === 'player') {
    var cp = document.getElementById('copy');
    cp.addEventListener('click', function () {
      var done = function () { cp.textContent = 'Link copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, function () { cp.textContent = location.href; });
      else cp.textContent = location.href;
    });
  }

  if (page === 'register') {
    var form = document.getElementById('reg'), ok = document.getElementById('ok');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* sample only: nothing is sent and nothing is stored */
      if (!form.checkValidity()) { form.classList.add('tried'); form.reportValidity(); return; }
      form.reset(); form.classList.remove('tried');
      ok.hidden = false; ok.focus();
    });
  }
})();
