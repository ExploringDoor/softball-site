/* Viper Baseball Academy sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.VBA, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var P = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function cal(s) { var d = dt(s); return '<div class="cal"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function tid(t) { return (t[0] + '-' + t[1]).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function tname(t) { return t[0] + ' ' + t[1]; }
  function isHS(t) { return ['15U', '16U', '17U'].indexOf(t[0]) > -1; }
  function initials(n) { return n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join(''); }
  function fang() { return '<svg class="fang" viewBox="0 0 28 24" aria-hidden="true"><path d="M0 0h8l6 14 6-14h8L17 24h-6z"/></svg>'; }
  function kick(t) { return '<p class="kick">' + fang() + '<span>' + t + '</span></p>'; }
  function head(k, h, p, link) { return '<div class="hd2">' + kick(k) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function pic(src, w, h, alt, cls, zoom, pos) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (zoom ? ' data-full="img/' + src + '.webp" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="img/' + src + '.webp" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function staff(id) { return D.staff.filter(function (s) { return s.id === id; })[0]; }

  var NAV = [['teams.html', 'Teams'], ['training.html', 'Lessons'], ['alumni.html', 'Alumni'], ['players.html', 'Players'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['facility.html', 'Facility'], ['about.html', 'About VBA'], ['news.html', 'News'], ['photos.html', 'Photos'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<div class="strip">' + esc(C.banner) + '</div>' +
      '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Viper Baseball Academy home"><img src="img/logo.png" alt="VBA" width="1608" height="556"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<a href="about.html"' + (cur === 'about.html' ? ' aria-current="page"' : '') + '>About</a></nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__mb" id="mb" aria-expanded="false" aria-controls="sheet"><span aria-hidden="true"><i></i><i></i><i></i></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><nav aria-label="All pages"><a class="sheet__big sheet__hot" href="tryouts.html">Tryouts</a>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<a class="sheet__call" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></nav></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo.png" alt="VBA" width="1608" height="556" loading="lazy"></a>' +
      '<p class="ft__a">' + C.addr1 + ', ' + C.addr2 + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '<nav class="ft__n" aria-label="Footer">' + NAV.concat(MORE, [['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__s"><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></p>' +
      '<p class="ft__fine">Sample site built for Viper Baseball Academy by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function hero(k, title, sub, img, pos) {
    return '<section class="ph' + (img ? ' ph--img' : '') + '">' + (img ? '<div class="ph__bg"><img src="img/' + img + '.webp" alt="" style="object-position:' + (pos || '50% 40%') + '"></div>' : '') + '<div class="wrap ph__in">' + kick(k) + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Play for VBA</h2><p>Tryouts for 6U through 17U, and lessons open to players from any team.</p></div><div class="row"><a class="btn btn--red" href="tryouts.html">Sign up for a tryout</a><a class="btn btn--ghost" href="training.html#signup">Book lessons</a></div></div></section>';
  }
  function commitCard(c) {
    var face = c[4] ? '<img src="img/alumni/' + c[0] + '.webp" alt="' + esc(c[1]) + '" loading="lazy" width="400" height="500">' : '<span class="mono">' + initials(c[1]) + '</span>';
    return '<a class="cm" href="img/commits/' + c[0] + '.webp" data-full="img/commits/' + c[0] + '.webp" aria-label="' + esc(c[1] + ', ' + c[2]) + '. Open the club\'s graphic"><div class="pic cm__f" style="aspect-ratio:4/5">' + face + '</div><div class="cm__b"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span>' + (c[3] ? '<i>Class of ' + c[3] + '</i>' : '') + '</div></a>';
  }
  function teamCard(t) { return '<a class="tc' + (isHS(t) ? ' tc--hs' : '') + '" href="team.html?t=' + tid(t) + '" data-a="' + t[0] + '"><b>' + t[0] + '</b><span>' + esc(t[1]) + '</span><i aria-hidden="true">' + fang() + '</i></a>'; }
  function staffCard(s, big) {
    return '<article class="st" id="' + s.id + '"><div class="pic st__p" style="aspect-ratio:4/5"><img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + s.pos + '"></div><div class="st__b"><h3>' + s.name + '</h3><p class="st__r">' + s.role + '</p>' + (big ? s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (s.quote ? '<blockquote>' + esc(s.quote) + '</blockquote>' : '') : '') + '</div></article>';
  }
  function newsItem(n) { return '<article class="nw" id="' + n.id + '"><div class="nw__m"><span class="tag">' + n.tag + '</span>' + (n.nodate ? '' : '<time>' + longDate(n.date) + '</time>') + '</div><h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p>' + (n.link ? '<a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</article>'; }

  P.home = function () {
    var ages = D.ages.map(function (a) { var n = D.teams.filter(function (t) { return t[0] === a; }).length; return '<a class="age" href="teams.html#a-' + a + '"><b>' + a + '</b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('');
    return '<section class="hero"><div class="hero__ph"><img src="img/photos/huddle.webp" alt="VBA players huddle before a game under the American flag" fetchpriority="high"></div><div class="hero__tx"><div class="wrap">' +
      '<p class="kick kick--gold">' + fang() + '<span>Huntsville, Alabama</span></p><h1>Viper<br>Baseball<br><em>Academy</em></h1><p class="hero__l">' + C.tagline + '. ' + D.teams.length + ' teams from 6U to 17U, and an indoor facility where any player can train.</p>' +
      '<div class="row"><a class="btn btn--red" href="tryouts.html">Tryouts</a><a class="btn btn--ghost" href="training.html">Lessons</a></div></div></div></section>' +
      '<section class="claims"><div class="wrap claims__in"><div><b>38</b><span>MLB draft picks</span></div><div><b>500+</b><span>college scholarships</span></div><div><b>1999</b><span>playing since</span></div></div></section>' +
      sec('', head('Next level', 'Recent commitments', 'Vipers headed to college ball. Tap a card to see the graphic the club posted.', ['alumni.html', 'All alumni and draft picks']) +
        '<div class="rib" tabindex="0" aria-label="Recent commitments, swipe sideways">' + D.commits.filter(function (c) { return c[4]; }).slice(0, 12).map(commitCard).join('') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + pic('facility/cage-lane', 1400, 1050, 'Cage lane inside the VBA indoor facility', '', true) + '</div><div>' + kick('Train here') + '<h2>' + D.training.program + '</h2><p>Hitting, pitching and catching lessons, one hour a week, in three adjustable cages with radar, video and Rapsodo. Open to players from any league or team.</p><ul class="ticks"><li>$48 for a single weekly lesson</li><li>$43 each for two or more a week</li><li>Monday to Friday and Sunday</li></ul><div class="row"><a class="btn btn--red" href="training.html#signup">Sign up for lessons</a><a class="btn btn--ghost" href="facility.html">See the facility</a></div></div></div>') +
      sec('', head('Teams', D.teams.length + ' teams, 6U to 17U', 'Pick an age to see its teams.', ['teams.html', 'All teams']) + '<div class="ages">' + ages + '</div>') +
      sec('sec--bone', '<div class="split split--rev"><div>' + pic('photos/champs-2020', 960, 405, '2020 18U WWBA National Champions with the banner', 'pic--wide', true) + '<p class="cap">2020 18U WWBA National Champions.</p></div><div>' + kick('Hardware') + '<h2>What the Vipers have won</h2><ul class="wins">' + D.titles.slice(0, 5).map(function (t) { return '<li><b>' + (t[0] || '&nbsp;') + '</b><span>' + t[1] + '</span></li>'; }).join('') + '</ul><a class="lnk" href="about.html#won">The full record</a></div></div>') +
      sec('', head('Staff', 'Coached by people who played the game', 'A founder with 1,500 wins, a Pirates draft pick, college players and a hall of fame high school coach.', ['coaches.html', 'Meet the coaches']) + '<div class="rib rib--st" tabindex="0" aria-label="Coaches, swipe sideways">' + D.staff.map(function (s) { return '<a class="sm" href="coaches.html#' + s.id + '"><div class="pic" style="aspect-ratio:4/5"><img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + s.pos + '"></div><b>' + s.name + '</b><span>' + s.role + '</span></a>'; }).join('') + '</div>') +
      sec('sec--bone', head('News', 'Latest from the club', '', ['news.html', 'All news']) + '<div class="nws">' + D.news.slice(0, 3).map(newsItem).join('') + '</div>') +
      sec('', head('Photos', 'Around VBA', '', ['photos.html', 'All photos']) + '<div class="mos">' + [['photos/night-game', 1600, 1067, 'Night game at LakePoint', 'mos__a'], ['photos/young-infielders', 1170, 992, 'Young Vipers in ready position', ''], ['facility/trophy-room', 1400, 1050, 'The trophy room', ''], ['photos/team-line', 1600, 1066, 'Team photo', 'mos__w']].map(function (g) { return pic(g[0], g[1], g[2], g[3], g[4], true); }).join('') + '</div>') + cta();
  };

  P.teams = function () {
    var groups = [['6U to 10U', ['6U', '7U', '8U', '9U', '10U']], ['11U to 14U', ['11U', '12U', '13U', '14U']], ['High school', ['15U', '16U', '17U']]];
    return hero('Teams', D.teams.length + ' Viper teams', 'Every team the club lists for this season, 6U through 17U. Tap a team for its page.', 'photos/team-line', '50% 45%') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Jump to an age">' + D.ages.map(function (a) { return '<a class="chip" href="#a-' + a + '">' + a + '</a>'; }).join('') + '</div>' +
        groups.map(function (g) {
          return '<h2 class="grp">' + g[0] + '</h2>' + g[1].map(function (a) { var ts = D.teams.filter(function (t) { return t[0] === a; }); return '<div class="agerow" id="a-' + a + '"><div class="agerow__a"><b>' + a + '</b><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tcs">' + ts.map(teamCard).join('') + '</div></div>'; }).join('');
        }).join('')) + cta();
  };

  P.team = function () {
    var id = qs('t'), t = D.teams.filter(function (x) { return tid(x) === id; })[0] || D.teams[25];
    id = tid(t); var hs = isHS(t), co = staff(D.teamCoach[id]), sibs = D.teams.filter(function (x) { return x[0] === t[0] && x !== t; });
    return hero('VBA ' + t[0], tname(t), hs ? 'High school age. Summer showcase schedule and college recruiting.' : 'Viper Baseball Academy, Huntsville, Alabama.', hs ? 'photos/night-game' : 'photos/young-infielders', hs ? '50% 60%' : '50% 35%') +
      sec('', '<div class="split split--top"><div>' + head('Roster', 'Roster', '') +
        '<div class="empty"><b>The ' + tname(t) + ' roster goes here.</b><p>Name, number' + (hs ? ', position, grad year and a link to each player\'s recruiting page' : ' and position') + '. The coach updates it from a phone in about a minute.</p></div>' +
        '<table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th>' + (hs ? '<th>Class</th>' : '') + '</tr></thead><tbody><tr><td>00</td><td>' + (hs ? '<a href="player.html">Sample Player</a>' : 'Sample Player') + ' ' + smp() + '</td><td>SS</td>' + (hs ? '<td>2028</td>' : '') + '</tr></tbody></table><p class="fine">One made-up row to show the layout. No real player is listed until the club publishes this roster.</p></div>' +
        '<div><dl class="facts"><div><dt>Age group</dt><dd>' + t[0] + '</dd></div><div><dt>Team</dt><dd>' + esc(t[1]) + '</dd></div><div><dt>Head coach</dt><dd>' + (co ? '<a href="coaches.html#' + co.id + '">' + co.name + '</a>' : 'Posted with the roster') + '</dd></div><div><dt>Home base</dt><dd>VBA indoor facility, ' + C.addr1 + '</dd></div></dl>' +
        (co ? '<a class="coachrow" href="coaches.html#' + co.id + '"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/' + co.img + '.webp" alt="' + co.name + '" style="object-position:' + co.pos + '"></div><div><b>' + co.name + '</b><span>' + co.role + '</span></div></a>' : '') +
        '<div class="row"><a class="btn btn--red" href="tryouts.html?a=' + t[0] + '">Try out for ' + t[0] + '</a>' + (hs ? '<a class="btn btn--line" href="players.html">Players board</a>' : '<a class="btn btn--line" href="training.html">Lessons</a>') + '</div></div></div>') +
      sec('sec--bone', head('Schedule', 'Next weekend ' + smp(), 'Each team gets its own schedule with a map link for every field.') + '<div class="evs">' + D.sampleGames.map(function (e) { return '<div class="ev">' + cal(e.date) + '<div><h3>' + e.title + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p></div></div>'; }).join('') + '</div><p class="fine">' + smp() + ' Made-up games, shown only for the layout.</p>') +
      (sibs.length ? sec('', head('VBA ' + t[0], 'Other ' + t[0] + ' teams', '') + '<div class="tcs">' + sibs.map(teamCard).join('') + '</div>') : '') + cta();
  };

  P.players = function () {
    return hero('For college coaches', 'Players board', 'High school age Vipers the club has posted about this month, and what a full recruiting page looks like.', 'photos/at-bat', '50% 35%') +
      sec('', head('In the news', 'Vipers to know', 'Names, schools and classes are exactly as the club shared them on its Facebook page in December 2026.') + '<div class="board">' + D.board.map(function (p) { return '<a class="bp" href="news.html#' + p[5] + '"><span class="mono">' + initials(p[0]) + '</span><div><b>' + p[0] + '</b><span>' + [p[1], p[2] ? 'Class of ' + p[2] : '', p[3]].filter(Boolean).join(' &middot; ') + '</span><i>' + p[4] + '</i></div></a>'; }).join('') +
        '<a class="bp bp--s" href="player.html"><span class="mono">SP</span><div><b>Sample Player ' + smp() + '</b><span>SS / RHP &middot; Class of 2028</span><i>See a full recruiting page</i></div></a></div>') +
      sec('sec--bone', '<div class="split"><div>' + kick('How it works') + '<h2>Every 15U, 16U and 17U Viper gets a page</h2><ul class="ticks"><li>Measurables from Rapsodo sessions at the facility</li><li>Grad year, position, bats and throws</li><li>Summer schedule so a recruiter knows where to watch</li><li>One tap to reach the player\'s VBA coach</li></ul><p class="fine">Current rosters are not public yet, so this board lists only players the club itself has posted about.</p></div><div>' + pic('facility/rapsodo', 1080, 1080, 'Rapsodo reading on a tablet at the VBA facility', '', true) + '</div></div>') +
      sec('', head('Proof', 'Where Vipers go', '', ['alumni.html', 'All alumni']) + '<div class="rib" tabindex="0" aria-label="Recent commitments, swipe sideways">' + D.commits.filter(function (c) { return c[4]; }).slice(0, 8).map(commitCard).join('') + '</div>') + cta();
  };

  P.player = function () {
    var p = D.samplePlayer;
    return '<section class="pp"><div class="wrap pp__in"><div class="pp__n"><span>' + p.num + '</span></div><div><p class="kick kick--gold">' + fang() + '<span>VBA ' + p.team + '</span></p><h1>' + p.name + '</h1><p class="pp__l">' + p.pos + ' &middot; Class of ' + p.cls + ' &middot; ' + smp('Sample page, not a real player') + '</p></div></div></section>' +
      sec('', '<div class="split split--top"><div>' + head('Measurables', 'The numbers ' + smp(), '') + '<div class="meas">' + p.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><dl class="facts"><div><dt>Bats / Throws</dt><dd>' + p.bats + ' / ' + p.throws + '</dd></div><div><dt>Team</dt><dd><a href="team.html?t=16u-national">VBA ' + p.team + '</a></dd></div><div><dt>Class</dt><dd>' + p.cls + '</dd></div></dl></div><div>' + head('About', 'What goes on this page', '') + '<p>' + p.about + '</p>' +
        '<form class="form sample-form"><h3>College coaches: ask about this player</h3>' + field('pc_name', 'Your name', 'text', 'required') + field('pc_school', 'College', 'text', 'required') + field('pc_email', 'Email', 'email', 'required') + '<button class="btn btn--red" type="submit">Send to the VBA coach</button>' + formNote() + '</form></div></div>') +
      sec('sec--bone', head('Summer', 'Where to watch ' + smp(), '') + '<div class="evs">' + D.sampleGames.map(function (e) { return '<div class="ev">' + cal(e.date) + '<div><h3>' + e.title + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p></div></div>'; }).join('') + '</div><p class="fine">' + smp() + ' Made-up dates.</p><p><a class="lnk" href="players.html">Back to the players board</a></p>');
  };

  P.alumni = function () {
    var dr = D.draft.map(function (d) { return '<li><span class="mono">' + initials(d[0]) + '</span><div><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></div><i>' + (d[2] ? d[2] + '<br>' + d[3] : '') + '</i></li>'; }).join('');
    return hero('Next level', 'Alumni and commits', 'Draft picks, college signees and this year\'s commitments, as the club lists them.', 'facility/alumni-wall', '50% 40%') +
      sec('', head('Recent commitments', D.commits.length + ' Vipers, ' + D.commits.length + ' college rosters', 'Tap a card to open the graphic the club posted.') + '<div class="fld fld--search"><label for="q">Search a player or college</label><input id="q" type="search" placeholder="Try Snead State or Cavaco"></div><div class="cgrid" id="cgrid">' + D.commits.map(function (c) { return commitCard(c).replace('class="cm"', 'class="cm" data-s="' + esc((c[1] + ' ' + c[2]).toLowerCase()) + '"'); }).join('') + '</div><p class="fine" id="none" hidden>No match. Try a different name.</p>') +
      sec('sec--ink', head('Professional baseball', 'Vipers in the MLB draft', 'From the club\'s alumni page. Round and pick are shown where the club lists them.') + '<ul class="draft">' + dr + '</ul>') +
      sec('', head('College signees', 'Signed by college', 'Tap a school to see the Vipers who signed there.') + '<div class="sgn">' + D.signees.map(function (s) { return '<details><summary><b>' + esc(s[0]) + '</b><span>' + s[1].length + '</span></summary><p>' + s[1].map(esc).join(', ') + '</p></details>'; }).join('') + '</div>') + cta();
  };

  P.schedule = function () {
    return hero('Calendar', 'Schedule and results', 'What the club has posted, the training calendar, and how game days will look on a team page.', 'photos/night-game', '50% 62%') +
      sec('', head('Coming up', 'On the calendar', '') + '<div class="evs">' + D.dates.map(function (e) { return '<div class="ev">' + cal(e.date) + '<div><span class="tag">' + e.kind + '</span><h3>' + e.title + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.note + '</p></div></div>'; }).join('') + '</div>' +
        '<h3 class="h3">The VBA year</h3><dl class="facts">' + D.seasons.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl><p class="fine">Tryout dates are announced on the club\'s Facebook page.</p>') +
      sec('sec--bone', '<div class="split split--top"><div>' + head('Game days', 'How a team weekend looks ' + smp(), '') + '<div class="evs">' + D.sampleGames.map(function (e) { return '<div class="ev">' + cal(e.date) + '<div><h3>' + e.title + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p></div></div>'; }).join('') + '</div></div><div>' + head('Results', 'Scores, posted the same day ' + smp(), '') + '<table class="tbl"><thead><tr><th>Date</th><th>Opponent</th><th>Result</th></tr></thead><tbody>' + D.sampleResults.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div></div><p class="fine">' + smp() + ' Made-up games and scores, shown only for the layout. Real ones come from each coach.</p>') +
      sec('', '<div class="split split--rev"><div>' + pic('photos/banners', 1200, 1600, 'Championship banners and trophies in the VBA facility', 'pic--tall', true) + '</div><div>' + kick('On the record') + '<h2>Titles the club lists</h2><ul class="wins">' + D.titles.map(function (t) { return '<li><b>' + (t[0] || '&nbsp;') + '</b><span>' + t[1] + '</span></li>'; }).join('') + '</ul></div></div>') + cta();
  };

  P.tryouts = function () {
    var pre = qs('a');
    return hero('Join VBA', 'Tryouts', 'Sign up once and the right coach gets your player\'s name before the tryout.', 'photos/huddle', '50% 45%') +
      sec('', '<div class="split split--top"><div>' + head('Sessions', 'Pick your age group ' + smp('Sample dates'), 'The club announces its real tryout dates on Facebook. These sessions are made up to show the sign-up.') +
        '<div class="evs">' + D.tryouts.map(function (t) { return '<div class="ev">' + cal(t.date) + '<div><h3>' + t.ages + '</h3><p>VBA indoor facility, ' + C.addr1 + '</p><p class="ev__t">' + t.time + '</p></div></div>'; }).join('') + '</div>' +
        '<h3 class="h3">What to bring</h3><ul class="ticks"><li>Glove, bat, helmet and cleats or turf shoes</li><li>Catchers bring their own gear</li><li>Water</li></ul><p class="fine">' + smp() + ' A typical list. The club sets its own.</p></div>' +
        '<form class="form sample-form" id="signup" data-done="You are on the list"><h2>Tryout sign-up</h2><div class="fld"><span class="lbl">Age group this season</span><div class="seg seg--ages" role="radiogroup" aria-label="Age group">' + D.ages.map(function (a, i) { return '<label><input type="radio" name="t_age" value="' + a + '"' + ((pre ? pre === a : i === 4) ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div></div>' +
        field('t_player', 'Player name', 'text', 'required') + '<div class="two">' + field('t_dob', 'Date of birth', 'date', 'required') + select('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet']) + '</div>' + field('t_team', 'Current team (if any)', 'text') +
        field('t_parent', 'Parent or guardian', 'text', 'required') + '<div class="two">' + field('t_phone', 'Mobile', 'tel', 'required') + field('t_email', 'Email', 'email', 'required') + '</div><button class="btn btn--red" type="submit">Sign up for the tryout</button>' + formNote() + '</form></div>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Coach for VBA') + '<h2>Want to coach a Viper team?</h2><p>The club takes coach interest through a form on its site. Here it is, rebuilt.</p></div><form class="form form--dark sample-form" data-done="Thanks, coach">' + field('c_name', 'Your name', 'text', 'required') + '<div class="two">' + field('c_phone', 'Mobile', 'tel', 'required') + select('c_pos', 'Position', ['Head coach', 'Assistant coach', 'Instructor']) + '</div>' + field('c_exp', 'Playing and coaching background', 'text') + '<button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>');
  };

  P.register = function () {
    return hero('Players', 'Register', 'For players who have made a team. This is a sample: nothing is sent and no payment is taken.') +
      sec('', '<div class="split split--top"><form class="form sample-form" data-done="Registration received"><h2>Player</h2>' + field('r_player', 'Player name', 'text', 'required') + '<div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', D.teams.map(tname)) + '</div><div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number wanted', 'text', 'maxlength="2" inputmode="numeric"') + '</div><h2>Parent or guardian</h2>' + field('r_parent', 'Name', 'text', 'required') + '<div class="two">' + field('r_phone', 'Mobile', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I have read the club\'s player agreement and waiver.</span></label><button class="btn btn--red" type="submit">Finish registration</button>' + formNote() + '<p class="fine">No card fields on this sample. The club sets its own fees and how it collects them.</p></form>' +
        '<div>' + pic('photos/young-infielders', 1170, 992, 'Young VBA infielders in ready position', '', true) + head('Before you register', 'Three steps', '') + '<ol class="steps"><li><b>Try out</b><span>Sign up for your age group\'s tryout.</span></li><li><b>Get placed</b><span>The coach contacts you with a team.</span></li><li><b>Register</b><span>Fill in this form once for the season.</span></li></ol><a class="lnk" href="tryouts.html">Tryout sign-up</a></div></div>');
  };

  P.training = function () {
    var T = D.training;
    return hero('Lessons', T.program, 'Hitting, pitching and catching at the indoor facility. Open to players from any league or team.', 'facility/cage-lane', '50% 55%') +
      sec('', '<div class="split split--top"><div>' + head('The program', 'One hour a week, all off season', '') + '<dl class="facts">' + T.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><a class="btn btn--red" href="#signup">Sign up for lessons</a></div><div>' + pic('facility/rapsodo', 1080, 1080, 'Rapsodo reading on a tablet: 94.1 mph exit speed', '', true) + '<p class="cap">Rapsodo gives instant ball flight data on every swing and pitch.</p><h3 class="h3">Current instructors</h3><div class="pills">' + T.instructors.map(function (n) { var s = D.staff.filter(function (x) { return x.name === n; })[0]; return s ? '<a href="coaches.html#' + s.id + '">' + n + '</a>' : '<span>' + n + '</span>'; }).join('') + '</div></div></div>') +
      sec('sec--ink', '<div class="lsn"><div class="lsn__hd">' + kick('Sign up') + '<h2>Build your lesson plan</h2><p>Pick a level, tap the lessons you want and see the weekly cost before you send it.</p></div>' +
        '<form class="form form--dark lf" id="lessonForm">' +
        '<div class="step"><b>1</b><span>Player\'s level</span></div><div class="seg seg--3" role="radiogroup" aria-label="Level">' + T.levels.map(function (l, i) { return '<label><input type="radio" name="l_lvl" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + l[0] + '</span></label>'; }).join('') + '</div><p class="lf__run" id="lfRun"></p>' +
        '<div class="step"><b>2</b><span>Tap the lessons you want each week</span></div><div class="opts">' + T.teaches.map(function (n) { return '<label class="opt"><input type="checkbox" name="l_pick" value="' + n + '"><span class="opt__t" aria-hidden="true"></span><span class="opt__b"><b>' + n + '</b><i>One hour, every week</i></span><span class="opt__p"></span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>3</b><span>Days that work for you</span></div><div class="seg seg--days" role="group" aria-label="Preferred days">' + T.days.map(function (d) { return '<label><input type="checkbox" name="l_day" value="' + d + '"><span>' + d + '</span></label>'; }).join('') + '</div>' +
        '<div class="tot" aria-live="polite"><div><span>Weekly total</span><b id="lfTot">$0</b></div><p id="lfNote">Tap a lesson to start.</p></div>' +
        '<div class="step"><b>4</b><span>Player and parent</span></div><div class="two">' + field('l_player', 'Player name', 'text', 'required') + field('l_age', 'Player age', 'text', 'required inputmode="numeric" maxlength="2"') + '</div>' + field('l_team', 'Current team (any league or club)', 'text') + field('l_parent', 'Parent or guardian', 'text', 'required') + '<div class="two">' + field('l_phone', 'Mobile (Coach Diehl texts you a time)', 'tel', 'required') + field('l_email', 'Email (monthly bill goes here)', 'email', 'required') + '</div>' +
        '<button class="btn btn--red" type="submit">Send my lesson plan</button>' + formNote() + '</form></div>', 'signup') +
      sec('', '<div class="split split--top"><div>' + head(T.spring.when, T.spring.title, T.spring.text) + '<ul class="ppl">' + T.spring.coaches.map(function (c) { return '<li><div><b>' + c[0] + '</b><span>' + c[1] + '</span></div><a class="btn btn--line btn--sm" href="' + tel(c[2]) + '">' + c[2] + '</a></li>'; }).join('') + '</ul><p class="fine">Numbers as the club lists them on its Lessons page.</p></div><div>' + pic('facility/cages-net', 1400, 1050, 'Pitching lanes behind the net', '', true) + '<div class="row"><a class="btn btn--dark" href="facility.html">Tour the facility</a></div></div></div>') + cta();
  };

  P.facility = function () {
    var F = D.facility;
    return hero('Indoor facility', 'Where Vipers train', C.addr1 + ', ' + C.addr2, 'facility/seats-cages', '50% 50%') +
      sec('', '<div class="split split--top"><div>' + head('VBA indoor facility', 'Three cages, radar, video and Rapsodo', F.text) + '<ul class="ticks">' + F.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><div class="row"><a class="btn btn--red" href="training.html#signup">Book lessons</a><a class="btn btn--line" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div></div><div>' + pic('facility/cage-lane', 1400, 1050, F.photos[0][3], '', true) + '</div></div>') +
      sec('sec--bone', head('Look around', 'Inside the building', 'Tap a photo to open it.') + '<div class="fgrid">' + F.photos.slice(1).map(function (x) { return '<figure>' + pic('facility/' + x[0], x[1], x[2], x[3], '', true) + '<figcaption>' + x[3] + '</figcaption></figure>'; }).join('') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Visit') + '<h2>Come see it</h2><p>Ask for a time to walk through with your player. Lessons run Monday to Friday and Sunday.</p><p><a class="lnk lnk--w" href="' + tel(C.phone) + '">' + C.phone + '</a></p></div><form class="form form--dark sample-form" data-done="Request noted">' + field('f_name', 'Your name', 'text', 'required') + '<div class="two">' + field('f_phone', 'Mobile', 'tel', 'required') + field('f_age', 'Player age', 'text', 'inputmode="numeric" maxlength="2"') + '</div><button class="btn btn--red" type="submit">Ask for a visit</button>' + formNote() + '</form></div>');
  };

  P.coaches = function () {
    return hero('Staff', 'Coaches and instructors', 'Bios as written on the club\'s coaching staff page.', 'photos/coach-and-player', '50% 22%') +
      sec('', '<div class="sts">' + D.staff.map(function (s) { return staffCard(s, true); }).join('') + '</div>') +
      sec('sec--bone', head('Also teaching', 'More VBA instructors', 'Named on the club\'s Lessons page.') + '<div class="pills pills--big">' + D.moreInstructors.map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</div><div class="row"><a class="btn btn--red" href="training.html">Lessons and fees</a><a class="btn btn--line" href="tryouts.html">Coach for VBA</a></div>') + cta();
  };

  P.about = function () {
    var A = D.about;
    return hero('About', 'Viper Baseball Academy', A.intro, 'photos/huddle', '50% 45%') +
      sec('', '<div class="split split--top"><div>' + head('Our goal at VBA', 'What we are here to do', '') + '<ol class="goals">' + A.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol></div><div>' + head('How it started', 'One team in 1998', '') + A.story.map(function (s) { return '<p>' + s + '</p>'; }).join('') + '<a class="coachrow" href="coaches.html#rickie-diehl"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/rickie-diehl-2.webp" alt="Rickie Diehl" style="object-position:50% 15%"></div><div><b>Rickie Diehl</b><span>Founder and owner</span></div></a></div></div>') +
      sec('sec--ink', head('Coach Diehl\'s record', 'By the numbers', 'From Rickie Diehl\'s bio on the club site.') + '<div class="rec">' + D.record.map(function (r) { return '<div><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div><p class="fine fine--w">2011 USSSA Alabama Coach of the Year. Alabama USSSA Coaches Hall of Fame.</p>', 'won') +
      sec('', '<div class="split split--rev"><div>' + pic('photos/champs-2020', 960, 405, '2020 18U WWBA National Champions', 'pic--wide', true) + pic('photos/toyota-field', 563, 490, 'VBA team at Toyota Field', '', true) + '</div><div>' + kick('Hardware') + '<h2>Titles the club lists</h2><ul class="wins">' + D.titles.map(function (t) { return '<li><b>' + (t[0] || '&nbsp;') + '</b><span>' + t[1] + '<small>' + t[2] + '</small></span></li>'; }).join('') + '</ul><div class="rawl"><img src="img/rawlings.png" alt="Rawlings Platinum Club" width="300" height="300" loading="lazy"><span>VBA is a Rawlings Platinum Club.</span></div></div></div>') + cta();
  };

  P.photos = function () {
    return hero('Photos', 'Around VBA', 'From the club\'s own site and Facebook page. Tap a photo to open it.') +
      sec('', '<div class="mason">' + D.gallery.map(function (g) { return '<figure>' + pic(g[0], g[1], g[2], g[3], '', true) + '<figcaption>' + g[3] + '</figcaption></figure>'; }).join('') + '</div>') + cta();
  };

  P.news = function () {
    return hero('News', 'Latest from the club', 'Posts from the club\'s Facebook page and site, December 2026.') +
      sec('', '<div class="nws nws--full">' + D.news.map(newsItem).join('') + '</div>') + cta();
  };

  P.contact = function () {
    return hero('Contact', 'Get in touch', 'Call, email or stop by the facility.') +
      sec('', '<div class="split split--top"><div><dl class="facts facts--big"><div><dt>Visit</dt><dd>Viper Baseball Academy<br>' + C.addr1 + '<br>' + C.addr2 + '<br><a class="lnk" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></dd></div><div><dt>Call</dt><dd><a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Follow</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a>, <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a>, <a href="' + C.x + '" target="_blank" rel="noopener">X</a></dd></div></dl>' + pic('facility/lobby', 1400, 1050, 'The lobby at the VBA indoor facility', '', true) + '</div>' +
        '<form class="form sample-form" data-done="Message noted"><h2>Send a message</h2>' + field('m_name', 'Name', 'text', 'required') + '<div class="two">' + field('m_email', 'Email', 'email', 'required') + field('m_phone', 'Mobile', 'tel') + '</div>' + select('m_about', 'About', ['Tryouts', 'Lessons', 'Coaching for VBA', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" name="m_msg" rows="5" required></textarea></div><button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbx" aria-label="Close photo">Close</button><img id="lbi" alt=""></div>';

  /* menu */
  var mb = document.getElementById('mb'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), last;
  function openLb(src, alt, el) { last = el; lbi.src = src; lbi.alt = alt || ''; lb.hidden = false; document.documentElement.classList.add('noscroll'); document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { e.preventDefault(); var im = t.querySelector('img'); openLb(t.getAttribute('data-full'), im ? im.alt : t.getAttribute('aria-label'), t); return; }
    if (!lb.hidden && (e.target === lb || e.target.id === 'lbx')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* every form is a sample */
  function done(form, title, lines) {
    var box = document.createElement('div'); box.className = 'done' + (form.classList.contains('form--dark') ? ' done--dark' : ''); box.setAttribute('role', 'status'); box.tabIndex = -1;
    box.innerHTML = '<h3>' + esc(title) + '</h3>' + (lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__s">This is a sample site. Nothing was sent or saved, and nobody at the club was contacted.</p>';
    form.replaceWith(box); box.focus(); box.scrollIntoView({ block: 'center' });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); var a = f.querySelector('input[name=t_age]:checked'); done(f, f.getAttribute('data-done') || 'Thank you', a ? ['Age group: ' + esc(a.value) + '.'] : []); });
  });

  /* lesson plan builder */
  var lf = document.getElementById('lessonForm');
  if (lf) {
    var T = D.training;
    var upd = function () {
      var lvl = T.levels[+lf.querySelector('input[name=l_lvl]:checked').value];
      var picks = Array.prototype.map.call(lf.querySelectorAll('input[name=l_pick]:checked'), function (i) { return i.value; });
      var rate = picks.length > 1 ? T.multi : T.single, tot = picks.length * rate;
      document.getElementById('lfRun').textContent = lvl[0] + ' program runs ' + lvl[1] + '.';
      Array.prototype.forEach.call(lf.querySelectorAll('.opt'), function (o) { var on = o.querySelector('input').checked; o.classList.toggle('on', on); o.querySelector('.opt__p').textContent = on ? '$' + rate : '$' + (picks.length >= 1 && !on ? T.multi : T.single); });
      document.getElementById('lfTot').textContent = '$' + tot;
      document.getElementById('lfNote').textContent = !picks.length ? 'Tap a lesson to start.' : picks.length === 1 ? 'One lesson a week at $' + T.single + '. Add a second and both drop to $' + T.multi + '.' : picks.length + ' lessons a week at $' + T.multi + ' each. Billed monthly by the club.';
      return { lvl: lvl, picks: picks, tot: tot };
    };
    lf.addEventListener('change', upd); upd();
    lf.addEventListener('submit', function (e) {
      e.preventDefault(); var s = upd();
      if (!s.picks.length) { document.getElementById('lfNote').textContent = 'Tap at least one lesson first.'; lf.querySelector('.opts').scrollIntoView({ block: 'center' }); return; }
      var days = Array.prototype.map.call(lf.querySelectorAll('input[name=l_day]:checked'), function (i) { return i.value; });
      done(lf, 'Lesson plan ready', [esc(s.lvl[0]) + ', ' + esc(s.lvl[1]) + '.', esc(s.picks.join(' and ')) + ': $' + s.tot + ' a week.', days.length ? 'Preferred days: ' + esc(days.join(', ')) + '.' : 'No preferred days picked.']);
    });
  }

  /* alumni search */
  var q = document.getElementById('q');
  if (q) q.addEventListener('input', function () { var v = q.value.trim().toLowerCase(), n = 0; Array.prototype.forEach.call(document.querySelectorAll('#cgrid .cm'), function (c) { var ok = c.getAttribute('data-s').indexOf(v) > -1; c.hidden = !ok; if (ok) n++; }); document.getElementById('none').hidden = n > 0; });
})();
