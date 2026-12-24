/* Mid Penn Prospects sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MPP, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function plate(s) { var d = dt(s); return '<div class="plate"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function g(id) { return D.gallery.filter(function (x) { return x[0] === id; })[0]; }
  function cap(id) { return D.captions[id] || 'Mid Penn Prospects'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  /* picture box: fixed shape, image fills it, tap opens the full photo */
  function pic(id, ratio, pos, cls) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '" data-full="img/photos/' + id + '.webp" data-cap="' + esc(cap(id)) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(cap(id)) + '"><img src="img/photos/t/' + id + '.webp" alt="' + esc(cap(id)) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function natural(id, cls) { var x = g(id); return pic(id, x[1] + '/' + x[2], '', cls); }
  function stitch() { return '<span class="stitch" aria-hidden="true"></span>'; }
  function head(kicker, title, sub, link) {
    return '<div class="hd2"><p class="kick">' + kicker + '</p><h2>' + title + '</h2>' + stitch() + (sub ? '<p class="hd2__sub">' + sub + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, rows) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="' + (rows || 3) + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function champs() { return D.results.filter(function (r) { return r[3] === 'C'; }); }
  function fin(r) { return r[3] === 'C' ? '<span class="fin fin--c">Champions</span>' : '<span class="fin">Runner-up</span>'; }

  var NAV = [['teams.html', 'Teams'], ['results.html', 'Trophy Case'], ['commits.html', 'College Commits'], ['schedule.html', 'Schedule'], ['about.html', 'Coaches']];
  var MORE = [['players.html', 'Players board'], ['start-a-team.html', 'Start a Prospects team'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Mid Penn Prospects home"><img src="img/logo.png" alt="Mid Penn Prospects Baseball" width="760" height="560"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<details class="hd__more"><summary>More</summary><div>' + MORE.map(a).join('') + '</div></details></nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--red" href="tryouts.html">Tryouts and open spots</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text ' + C.contact + ': <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<a href="index.html" class="ft__logo"><img src="img/logo.png" alt="Mid Penn Prospects Baseball" width="760" height="560" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a> &middot; <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></p>' +
      '</div><p class="ft__note">Sample site built for Mid Penn Prospects by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, kicker) {
    return '<section class="ph"><div class="wrap"><p class="kick kick--sky">' + (kicker || C.full) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div><p class="kick kick--sky">Be a Prospect</p><h2>Two teams have open spots for spring 2027</h2><p>Register once and your form goes to the coach of the right age group. Or call ' + C.contact + ' at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p></div><div class="cta__btns"><a class="btn btn--red" href="tryouts.html">Tryouts and open spots</a><a class="btn btn--ghost" href="start-a-team.html">Start a Prospects team</a></div></div></section>';
  }
  function teamTile(t) {
    var top = t.photo ? '<div class="pic" style="aspect-ratio:4/3"><img src="img/photos/t/' + t.photo + '.webp" alt="' + esc(cap(t.photo)) + '" loading="lazy"></div>' : '<div class="pic pic--age" style="aspect-ratio:4/3"><span>' + t.name.split(' ')[0] + '</span></div>';
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + top + '<div class="tcard__b"><h3>' + t.name + '</h3><p>' + (t.roster.length ? t.roster.length + ' players on the roster' : 'Roster posts here') + '</p><span class="tcard__go">Team page</span></div></a>';
  }
  function resultRow(r) {
    return '<li class="res">' + plate(r[0]) + '<div class="res__b"><div class="res__t"><b>' + r[1] + '</b>' + fin(r) + '</div><h3>' + esc(r[2]) + '</h3>' + (r[4] ? '<p>' + esc(r[4]) + '</p>' : '') + '</div>' + (r[5] ? '<div class="pic res__p" style="aspect-ratio:4/3" data-full="img/photos/' + r[5] + '.webp" data-cap="' + esc(cap(r[5])) + '" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + r[5] + '.webp" alt="' + esc(cap(r[5])) + '" loading="lazy"></div>' : '') + '</li>';
  }
  function person(c, big) {
    var ph = c[3] ? '<div class="pic alum__p" style="aspect-ratio:4/5"><img src="img/alumni/' + c[3] + '.webp" alt="' + esc(c[0]) + '" width="400" height="500"></div>' : '<div class="pic alum__p alum__p--mono" style="aspect-ratio:4/5"><span>' + initials(c[0]) + '</span></div>';
    return '<article class="alum' + (big ? ' alum--big' : '') + '">' + ph + '<div class="alum__b"><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p><i>Class of ' + c[2] + '</i></div></article>';
  }
  function spotCard(s) {
    return '<article class="spot"><div class="spot__h"><span class="spot__age">' + s.team.split(' ')[0] + '</span><div><h3>' + s.team + '</h3><p>' + s.season + '</p></div></div><ul class="ticks">' + s.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><p class="spot__c">Coach contact on the club flyer: ' + s.contact + '</p><div class="row"><a class="btn btn--navy btn--sm" href="tryouts.html#signup">Register for this team</a><a class="lnk" href="img/src/' + s.flyer + '.webp" data-full="img/src/' + s.flyer + '.webp" data-cap="' + s.team + ' flyer from the club Facebook page">See the club flyer</a></div><p class="fine">' + s.posted + ' on the club Facebook page.</p></article>';
  }

  var P = {};

  P.home = function () {
    var ch = champs(), last = D.results[0], recent = D.results.slice(0, 5);
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="hero__txt">' +
      '<p class="kick kick--sky">Harrisburg, PA &middot; Established ' + C.since + '</p>' +
      '<h1>Central PA travel baseball, 8U through 15U</h1>' +
      '<p class="hero__sub">' + D.teams.length + ' teams. ' + ch.length + ' tournament titles since 2024. 12 of 15 players on the 2024 17U team committed to college programs.</p>' +
      '<div class="hero__btns"><a class="btn btn--red" href="tryouts.html">Tryouts and open spots</a><a class="btn btn--ghost" href="teams.html">See all ' + D.teams.length + ' teams</a></div></div>' +
      '<div class="hero__pics">' + pic(last[5], '5/3', '50% 30%', 'hero__main') +
      '<a class="hero__tag" href="results.html"><b>Hardware alert</b><span>' + last[1] + ' won the ' + esc(last[2]) + ', ' + longDate(last[0]) + '</span></a></div>' +
      '</div></section>' +

      '<section class="strip"><div class="wrap strip__in">' + D.facts.map(function (f) { return '<div class="fact"><b>' + f[0] + '</b><span>' + f[1] + '</span><i>' + f[2] + '</i></div>'; }).join('') + '</div></section>' +

      sec('', head('Open right now', 'Two teams are adding players for 2027', 'Straight from the flyers the club posted in October.', ['tryouts.html', 'All tryout details']) + '<div class="spots">' + D.openSpots.map(spotCard).join('') + '</div>') +

      sec('sec--sky', head('#prospectsproud', 'The trophy case keeps filling up', ch.length + ' championships and ' + (D.results.length - ch.length) + ' runner-up finishes posted since January 2024.', ['results.html', 'Open the trophy case']) + '<ul class="reslist">' + recent.map(resultRow).join('') + '</ul>') +

      sec('', head('Teams', 'Every team gets its own page', 'Roster, coaches, schedule and results in one place parents can find.', ['teams.html', 'All teams']) + '<div class="tgrid">' + D.teams.map(teamTile).join('') + '</div>') +

      sec('sec--navy', '<div class="split"><div><p class="kick kick--sky">Next level</p><h2>12 of 15 committed</h2>' + stitch() + '<p>The 2024 17U team built its schedule around being seen by college coaches, went 19-2 anyway, and sent 12 of its 15 players on to college programs.</p><div class="row"><a class="btn btn--red" href="commits.html">See where they went</a><a class="btn btn--ghost" href="players.html">Players board for college coaches</a></div></div><div class="minis">' + D.commits.filter(function (c) { return c[3]; }).slice(0, 6).map(function (c) { return '<a class="mini" href="commits.html"><div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + c[3] + '.webp" alt="' + esc(c[0]) + '" loading="lazy" width="400" height="500"></div><b>' + esc(c[0]) + '</b><span>' + esc(c[1].replace('University of Pennsylvania', 'Univ. of PA').replace(' University', '').replace(' College', '').replace('New Jersey Institute of Technology', 'NJIT')) + '</span></a>'; }).join('') + '</div></div>') +

      sec('', '<div class="split split--rev"><div>' + natural(24) + '</div><div><p class="kick">Player development</p><h2>Instruction from former pros</h2>' + stitch() + '<p>Most Prospects teams work with two area instructors who played professionally. Billy White and Kellen Kulbacki work with hitters and infielders on several of our teams.</p><a class="lnk" href="about.html">About the club and coaches</a></div></div>') +

      sec('sec--sky', '<div class="split"><div><p class="kick">For coaches</p><h2>Bring your team under the Prospects umbrella</h2>' + stitch() + '<p>Have a group of players and want the Prospects name, look and support behind them? The club adds new teams most years. The 8U and 12U White teams both started in 2026.</p><a class="btn btn--navy" href="start-a-team.html">How to start a Prospects team</a></div><div>' + natural(18) + '</div></div>') +

      sec('', head('Photos', 'From the club\'s Facebook page', '', ['photos.html', 'All ' + D.gallery.length + ' photos']) + '<div class="ribbon" tabindex="0" aria-label="Photos, swipe sideways">' + [4, 17, 11, 21, 29, 53, 19, 59, 88].map(function (id) { return natural(id); }).join('') + '</div>') +
      cta();
  };

  P.teams = function () {
    return hero('Teams', D.teams.length + ' teams, 8U through 15U. Rosters are shown exactly as the club posts them.', 'Spring / Summer 2026 rosters') +
      sec('', '<div class="tgrid tgrid--big">' + D.teams.map(teamTile).join('') + '</div><p class="fine center">Fall 2026 added 12U White, 14U White, 14U Blue and 16U groups on the club Facebook page. On a live site each new team gets its page the day it forms.</p>') +
      sec('sec--sky', head('Open spots', 'Teams adding players for 2027') + '<div class="spots">' + D.openSpots.map(spotCard).join('') + '</div>') + cta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[4];
    var rs = D.results.filter(function (r) { return r[1] === t.name && r[0] >= '2025-09-01' && r[0] <= '2026-08-01'; });
    var isHS = !!t.cls;
    var roster = t.roster.length ? '<div class="tablewrap"><table class="tbl"><thead><tr><th>No.</th><th>Player</th>' + (isHS ? '<th>Class</th><th></th>' : '') + '</tr></thead><tbody>' + t.roster.map(function (p, i) { return '<tr><td class="num">' + (p[0] || '') + '</td><td>' + (isHS ? '<a href="player.html?t=' + t.id + '&n=' + i + '">' + esc(p[1]) + '</a>' : esc(p[1])) + '</td>' + (isHS ? '<td>' + t.cls + '</td><td><a class="lnk lnk--sm" href="player.html?t=' + t.id + '&n=' + i + '">Profile</a></td>' : '') + '</tr>'; }).join('') + '</tbody></table></div><p class="fine">Roster as posted on midpennprospects.com.</p>' :
      '<div class="empty"><h3>Roster posts here</h3><p>The club has not posted a ' + t.name + ' roster yet. When the coach adds players they show up on this page with numbers, and high school age players get a recruiting profile.</p></div>';
    var coaches = t.coaches.length ? '<ul class="staff">' + t.coaches.map(function (c) { return '<li><span class="mono">' + initials(c[0]) + '</span><div><b>' + esc(c[0]) + '</b><i>' + c[1] + '</i></div></li>'; }).join('') + '</ul>' : '<p class="muted">Coaches are not listed on the club site for this team yet.</p>';
    var sched = t.schedule ? '<ul class="sched">' + t.schedule.map(function (s) { return '<li><b>' + s[1] + '</b><div><h3>' + esc(s[2]) + '</h3><p>' + s[3] + '</p></div>' + (s[4] ? '<span class="fin fin--c">' + s[4] + '</span>' : '') + '</li>'; }).join('') + '</ul><p class="fine">2026 tournament schedule as posted on the club site.</p>' : '<p class="muted">No tournament schedule is posted on the club site for this team.</p>';
    return '<section class="ph ph--team"><div class="wrap ph__team"><div><p class="kick kick--sky">Mid Penn Prospects' + (isHS ? ' &middot; Class of ' + t.cls : '') + '</p><h1>' + t.name + '</h1>' + (t.note ? '<p class="ph__sub">' + t.note + '</p>' : '') + '<div class="chips">' + D.teams.map(function (x) { return '<a href="team.html?t=' + x.id + '"' + (x.id === t.id ? ' aria-current="page"' : '') + '>' + x.name + '</a>'; }).join('') + '</div></div>' + (t.photo ? natural(t.photo, 'ph__pic') : '<div class="pic pic--age ph__pic" style="aspect-ratio:4/3"><span>' + t.name.split(' ')[0] + '</span></div>') + '</div></section>' +
      sec('', '<div class="cols"><div>' + head('Roster', t.roster.length ? t.roster.length + ' players' : 'Roster') + roster + '</div><div>' + head('Staff', 'Coaches') + coaches + head('Tournaments', 'Schedule') + sched + '</div></div>') +
      (rs.length ? sec('sec--sky', head('Results', 'What this team has won', 'Finishes the club posted for ' + t.name + ', fall 2025 through summer 2026.') + '<ul class="reslist">' + rs.map(resultRow).join('') + '</ul>') : '') + cta();
  };

  P.players = function () {
    var t = team('14u');
    return hero('Players board', 'For college coaches. Every high school age Prospect with a profile page, sorted by graduating class.', 'Recruiting') +
      sec('', '<div class="board__bar"><div class="seg" role="group" aria-label="Class"><button class="on" type="button">Class of ' + t.cls + '</button></div><input id="pfind" type="search" placeholder="Find a player" aria-label="Find a player"></div>' +
        '<div class="board" id="board">' + t.roster.map(function (p, i) { return '<a class="pl" href="player.html?t=14u&n=' + i + '" data-n="' + esc(p[1].toLowerCase()) + '"><span class="pl__num">' + (p[0] || '') + '</span><span class="pl__mono">' + initials(p[1]) + '</span><b>' + esc(p[1]) + '</b><i>14U &middot; Class of ' + t.cls + '</i></a>'; }).join('') +
        '<a class="pl pl--sample" href="player.html" data-n="sample player"><span class="pl__num">27</span><span class="pl__mono">SP</span><b>Sample Player</b><i>Shows a filled in profile</i>' + smp('Sample') + '</a></div>' +
        '<p class="fine">Names, numbers and class year are the 14U roster as posted on midpennprospects.com. No 15U roster is posted yet. Positions, measurables and school are added by each family on a live site.</p>') +
      sec('sec--navy', '<div class="split"><div><p class="kick kick--sky">What a coach sees</p><h2>One page per player</h2>' + stitch() + '<p>Measurables, a season stat line, where he plays next and who to call. One link a player can text to a college coach.</p><a class="btn btn--red" href="player.html">Open the sample player page</a></div><a class="pcard" href="player.html"><span class="pcard__num">27</span><span class="pcard__mono">SP</span><h3>Sample Player</h3><p>SS / RHP &middot; Class of 2029</p>' + smp('Sample player') + '</a></div>') + cta();
  };

  P.player = function () {
    var t = team(qs('t')), n = qs('n'), real = t && t.roster[+n], S = D.samplePlayer;
    var coach = t && t.coaches[0];
    if (real) {
      var p = t.roster[+n];
      return '<section class="ph ph--player"><div class="wrap pp"><div class="pp__badge"><span>' + (p[0] || initials(p[1])) + '</span></div><div><p class="kick kick--sky">Mid Penn Prospects ' + t.name + '</p><h1>' + esc(p[1]) + '</h1><p class="ph__sub">Class of ' + t.cls + (p[0] ? ' &middot; No. ' + p[0] : '') + '</p></div></div></section>' +
        sec('', '<div class="cols"><div>' + head('Profile', 'Recruiting profile') + '<div class="empty"><h3>Ready for ' + esc(p[1].split(' ')[0]) + '\'s family to fill in</h3><p>Name, number, team and class year come from the club roster. Positions, height and weight, measurables, school, GPA and a highlight video link are added by the family and approved by the coach before they show.</p><a class="lnk" href="player.html">See a filled in sample page</a></div></div><div>' + head('Contact', 'Who to call') + '<ul class="staff">' + (coach ? '<li><span class="mono">' + initials(coach[0]) + '</span><div><b>' + esc(coach[0]) + '</b><i>' + t.name + ' ' + coach[1] + '</i></div></li>' : '') + '<li><span class="mono">' + initials(C.contact) + '</span><div><b>' + C.contact + '</b><i>Mid Penn Prospects &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></i></div></li></ul><p class="fine">College coaches contact the club, not the player. No player contact details are shown.</p><a class="lnk" href="team.html?t=' + t.id + '">Back to the ' + t.name + ' team page</a></div></div>') + cta();
    }
    return '<section class="ph ph--player"><div class="wrap pp"><div class="pp__badge"><span>' + S.num + '</span></div><div><p class="kick kick--sky">Mid Penn Prospects 14U ' + smp('Sample player page') + '</p><h1>' + S.name + '</h1><p class="ph__sub">' + S.pos + ' &middot; Class of ' + S.cls + ' &middot; ' + S.school + '</p></div></div></section>' +
      sec('', '<p class="banner">Everything on this page is made up to show what a full player page looks like. There is no real player here.</p><div class="cols"><div>' + head('Measurables', 'The numbers') + '<div class="meas"><div><i>Height</i><b>' + S.ht + '</b></div><div><i>Weight</i><b>' + S.wt + '</b></div><div><i>Bats / Throws</i><b>' + S.bt + '</b></div><div><i>GPA</i><b>' + S.gpa + '</b></div>' + S.meas.map(function (m) { return '<div><i>' + m[0] + '</i><b>' + m[1] + '</b></div>'; }).join('') + '</div>' + smp('Sample numbers') +
        head('Stats', 'Season lines') + '<div class="tablewrap"><table class="tbl"><thead><tr><th>Season</th><th>G</th><th>AVG</th><th>OBP</th><th>HR</th><th>RBI</th><th>SB</th></tr></thead><tbody>' + S.stats.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="num"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + smp('Sample stats') + '</div>' +
        '<div>' + head('Video', 'Highlights') + '<div class="vslot"><span>Highlight video link goes here</span><i>Opens the player\'s own video link. Nothing plays on this page.</i></div>' +
        head('Contact', 'Who to call') + '<ul class="staff"><li><span class="mono">HC</span><div><b>Head Coach</b><i>14U ' + smp('Sample') + '</i></div></li><li><span class="mono">' + initials(C.contact) + '</span><div><b>' + C.contact + '</b><i>Mid Penn Prospects &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></i></div></li></ul>' +
        head('Where to watch', 'Next events') + '<ul class="sched">' + D.sampleSchedule.slice(5).map(function (s) { var d = dt(s[0]); return '<li><b>' + MON[d.getMonth()] + ' ' + d.getDate() + '</b><div><h3>' + s[2] + '</h3><p>' + s[3] + '</p></div>' + smp('Sample') + '</li>'; }).join('') + '</ul></div></div><p class="center"><a class="btn btn--navy" href="players.html">Back to the players board</a></p>') + cta();
  };

  P.commits = function () {
    var withPh = D.commits.filter(function (c) { return c[3]; }).length;
    return hero('College commits', 'Where Prospects have gone on to play.', 'Alumni') +
      sec('', '<div class="split split--top"><div>' + head('2024 17U', '12 of 15 committed', 'From the club\'s Facebook post of December 9, 2024.') + '<p>This team and its coaches set out three years earlier to get the players in front of a lot of schools. For two years the schedule was built around being seen by college coaches more than tournament wins. They still finished 19-2, won the PBR Richmond Mid Atlantic Invitational and the Big Show Sports tournament, and 12 of the 15 players committed.</p><a class="lnk" href="img/src/commit-list-2024-17u.webp" data-full="img/src/commit-list-2024-17u.webp" data-cap="The list the club posted on Facebook, December 9, 2024">See the club\'s original list</a></div><div>' + natural(53) + '<p class="cap">2024 17U, PBR Richmond Mid Atlantic Invitational champions.</p></div></div>') +
      sec('sec--sky', '<div class="agrid">' + D.commits.map(function (c) { return person(c); }).join('') + '</div><p class="fine">Names, colleges and class years are from the club\'s list. ' + withPh + ' photos are each player\'s official roster headshot from his college athletics site. Players without a public headshot show initials.</p>') +
      sec('', head('Earlier', 'Before that') + '<div class="agrid agrid--few">' + D.earlier.map(function (c) { return person(c); }).join('') + '</div><p class="fine">Cameron Scott, 18U infielder, committed to Pitt-Johnstown in November 2018. Photo from the club\'s signing day post.</p>' +
        '<div class="note"><h3>Know a Prospect who went on to play?</h3><p>The club started in 2013, so there are more names than this. On a live site an alum or parent sends a name, college and photo here and the club approves it before it shows.</p><a class="btn btn--navy btn--sm" href="contact.html">Send an alum</a></div>') + cta();
  };

  P.results = function () {
    var ch = champs(), years = ['2026', '2025', '2024'];
    return hero('Trophy case', ch.length + ' championships and ' + (D.results.length - ch.length) + ' runner-up finishes since January 2024, every one posted by the club.', '#prospectsproud') +
      '<section class="strip"><div class="wrap strip__in">' + D.records.map(function (f) { return '<div class="fact"><b>' + f[0] + '</b><span>' + f[1] + ', ' + f[2] + '</span><i>' + f[3] + '</i></div>'; }).join('') + '</div></section>' +
      sec('', '<div class="seg seg--page" role="group" aria-label="Filter">' + ['All', 'Champions'].concat(years).map(function (y, i) { return '<button type="button" data-f="' + y + '"' + (i ? '' : ' class="on"') + '>' + y + '</button>'; }).join('') + '</div><ul class="reslist" id="resAll">' + D.results.map(function (r) { return resultRow(r).replace('<li class="res"', '<li class="res" data-y="' + r[0].slice(0, 4) + '" data-c="' + r[3] + '"'); }).join('') + '</ul><p class="fine">Source: the club\'s public Facebook page. Scores and records are as the club posted them.</p>') +
      sec('sec--sky', head('Since 2013', 'A few lines from the history') + '<ol class="hist">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b><p>' + h[1] + '</p></li>'; }).join('') + '</ol>') + cta();
  };

  P.schedule = function () {
    var t = team('12u');
    return hero('Schedule', 'Tournament weekends for every team in one list.', 'Tournaments') +
      sec('', head('12U, 2026', 'Last season, as posted', 'The one tournament schedule on the club site today.') + '<ul class="sched sched--wide">' + t.schedule.map(function (s) { return '<li><b>' + s[1] + '</b><div><h3>' + esc(s[2]) + '</h3><p>' + s[3] + '</p></div>' + (s[4] ? '<span class="fin fin--c">' + s[4] + '</span>' : '') + '</li>'; }).join('') + '</ul><p class="fine">From the 12U page on midpennprospects.com. The Williamsport result is from the club Facebook page.</p>') +
      sec('sec--sky', head('2027', 'How a live schedule looks', 'Pick a team and see only its weekends. Parents can add each one to a phone calendar.') + '<p class="banner">The 2027 rows below are made up to show the feature. The club has not posted 2027 tournaments.</p><div class="seg seg--page" id="schedSeg" role="group" aria-label="Team">' + ['All teams', '9U', '10U', '12U', '12U White', '14U', '14U Blue', '15U'].map(function (y, i) { return '<button type="button" data-f="' + y + '"' + (i ? '' : ' class="on"') + '>' + y + '</button>'; }).join('') + '</div><ul class="sched sched--wide" id="schedList">' + D.sampleSchedule.map(function (s) { var d = dt(s[0]); return '<li data-t="' + s[1] + '"><b>' + MON[d.getMonth()] + ' ' + d.getDate() + '</b><div><h3>' + s[2] + '</h3><p>' + s[1] + ' &middot; ' + s[3] + '</p></div>' + smp('Sample') + '</li>'; }).join('') + '</ul>') + cta();
  };

  P.tryouts = function () {
    return hero('Tryouts', 'Register once. When a tryout date is set for your age group the club contacts you, and your form goes to that team\'s coach.', 'Fall 2026 / Spring 2027') +
      sec('', head('Open right now', 'Teams adding players for 2027', 'From the club\'s October 2026 flyers.') + '<div class="spots">' + D.openSpots.map(spotCard).join('') + '</div>') +
      sec('sec--sky', '<div class="split split--top"><div>' + head('Which team?', 'Find your 2027 age group', 'Prospects teams go by the player\'s age on April 30, 2027.') + '<div class="agecalc"><label for="dob">Player\'s date of birth</label><input id="dob" type="date" min="2007-01-01" max="2021-12-31"><p id="ageOut" class="agecalc__out" aria-live="polite">Pick a birthday to see the age group.</p></div></div><div>' + head('How it works', 'Three steps') + '<ol class="steps"><li><b>Register below.</b> It takes about a minute.</li><li><b>The club sends your form to the coach</b> of the right age group.</li><li><b>You hear back with a date.</b> Tryouts are set team by team and posted here and on Facebook.</li></ol><p class="fine">Tryouts in 2026 were held at West Hanover Baseball Fields, Veterans Park, Lower Dauphin Middle School and Paxtonia.</p></div></div>') +
      sec('sec--navy', head('Register', 'Tryout registration', 'The same questions as the club\'s current form.') +
        '<form class="form sample-form" data-done="Thanks. On the live site this goes to the club and to the coach for your age group."><div class="two">' + field('t_first', 'Player first name', 'text', 'required autocomplete="off"') + field('t_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="two">' + field('t_email', 'Email', 'email', 'required') + field('t_phone', 'Phone number', 'tel', 'required') + '</div><div class="two">' + field('t_dob', 'Date of birth', 'date', 'required') + select('t_age', 'Player age as of April 30, 2027', ['8', '9', '10', '11', '12', '13', '14', '15', '16']) + '</div>' + field('t_pos', 'Primary position(s) in order', 'text', 'required placeholder="SS, P, CF"') + '<fieldset class="radio"><legend>New or returning player</legend><label><input type="radio" name="t_new" checked> <span>New</span></label><label><input type="radio" name="t_new"> <span>Returning</span></label></fieldset>' + area('t_past', 'Past team(s), recreation and travel') + '<button class="btn btn--red" type="submit">Register for tryouts</button>' + formNote() + '</form>', 'signup') + cta();
  };

  P.register = function () {
    return hero('Register', 'For players who have made a team. One form, then you are on the roster.', 'Season registration') +
      sec('', '<p class="banner">This page is a sample of how season registration could work. The fee and sizes are made up. There are no card fields here.</p>' +
        '<form class="form form--light sample-form" data-done="Sample registration complete. On the live site the family gets a confirmation and the coach sees the player on the roster."><div class="fstep"><b>1</b><span>Player</span></div><div class="two">' + field('r_first', 'Player first name', 'text', 'required') + field('r_last', 'Player last name', 'text', 'required') + '</div><div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', D.teams.map(function (t) { return t.name; }).concat(['12U White', '14U Blue'])) + '</div><div class="three">' + select('r_jersey', 'Jersey size', ['YM', 'YL', 'YXL', 'AS', 'AM', 'AL', 'AXL']) + select('r_hat', 'Hat size', ['S/M', 'M/L', 'L/XL']) + field('r_num', 'Number request', 'text', 'inputmode="numeric" maxlength="2"') + '</div>' +
        '<div class="fstep"><b>2</b><span>Parent or guardian</span></div><div class="two">' + field('r_parent', 'Parent name', 'text', 'required') + field('r_phone', 'Mobile', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') + '<div class="two">' + field('r_em', 'Emergency contact', 'text') + field('r_emp', 'Emergency phone', 'tel') + '</div>' + area('r_med', 'Anything the coach should know (allergies, injuries)') +
        '<div class="fstep"><b>3</b><span>Agree and finish</span></div><label class="chk"><input type="checkbox" required> <span>I agree to the club code of conduct and medical release.</span></label><div class="sum"><div><span>Season fee ' + smp('Sample') + '</span><b>$000</b></div><p class="fine">On a live site the club sets the fee per team and families pay online or mark "pay the coach".</p></div><button class="btn btn--red" type="submit">Finish registration</button>' + formNote() + '</form>') + cta();
  };

  P.about = function () {
    var staffed = D.teams.filter(function (t) { return t.coaches.length; });
    return hero('About the Prospects', C.mission, 'Established ' + C.since) +
      sec('', '<div class="split split--top"><div>' + head('The club', 'Local talent, tournament baseball') + '<p>The Prospects were established in 2013 to give local talent in the Central PA area the chance to play competitive tournament baseball, while focusing on player development.</p><p>Most of our teams work with two area instructors who played professionally. <b>Billy White</b> and <b>Kellen Kulbacki</b> work with hitters and infielders on several of our teams.</p><p>Interested in an invitation tryout from the coach at your level, or looking to form a team under the Prospects umbrella? Contact ' + C.contact + ' at <a href="' + tel(C.phone) + '">' + C.phone + '</a> or <a href="mailto:' + C.email + '">' + C.email + '</a>.</p><div class="row"><a class="btn btn--navy" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="start-a-team.html">Start a Prospects team</a></div></div><div>' + natural(88) + '<p class="cap">' + cap(88) + '.</p></div></div>') +
      sec('sec--navy', '<div class="split"><div><p class="kick kick--sky">Player development</p><h2>Hitting and infield instruction</h2>' + stitch() + '<p>Two instructors with professional playing experience work with Prospects hitters and infielders.</p></div><ul class="staff staff--dark"><li><span class="mono">BW</span><div><b>Billy White</b><i>Hitting and infield instruction</i></div></li><li><span class="mono">KK</span><div><b>Kellen Kulbacki</b><i>Hitting and infield instruction</i></div></li></ul></div>') +
      sec('', head('Coaches', 'Team staffs', 'As listed on each team page of the club site.') + '<div class="sgrid">' + staffed.map(function (t) { return '<div class="scard"><h3><a href="team.html?t=' + t.id + '">' + t.name + '</a></h3><ul>' + t.coaches.map(function (c) { return '<li><b>' + esc(c[0]) + '</b><i>' + c[1] + '</i></li>'; }).join('') + '</ul></div>'; }).join('') + '</div><p class="fine">The 8U, 10U, 13U Blue and 15U pages on the club site do not list coaches yet.</p>') +
      sec('sec--sky', head('Since 2013', 'Club history') + '<ol class="hist">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b><p>' + h[1] + '</p></li>'; }).join('') + '</ol>') + cta();
  };

  P.start = function () {
    return hero('Start a Prospects team', 'Have a group of players and a coach? Bring them under the Prospects umbrella.', 'For coaches') +
      sec('', '<div class="split split--top"><div>' + head('The offer', 'Your team, the Prospects name') + '<p>The club invites coaches who are looking to form a team under the Prospects umbrella to get in touch with ' + C.contact + '. New teams join most years: the 9U team started in fall 2025, and the 8U and 12U White teams both formed in 2026. The 12U White team won the Paxtonia Fall Finale in its first fall.</p><ul class="ticks"><li>Play as Mid Penn Prospects, in the club\'s navy, powder blue and white</li><li>A team page on the club site for your roster, coaches and schedule</li><li>Tryout registrations for your age group sent to you</li><li>Your wins posted to the club\'s 900+ Facebook followers</li><li>Hitting and infield instruction from Billy White and Kellen Kulbacki, who work with several Prospects teams</li></ul><p class="fine">What a new team receives is set by the club. Ask ' + C.contact.split(' ')[0] + ' for the details.</p></div><div>' + natural(1) + '<p class="cap">12U White, formed in 2026, with the Paxtonia Fall Finale title that November.</p>' + natural(16) + '<p class="cap">8U, the club\'s newest team in spring 2026.</p></div></div>') +
      sec('sec--navy', head('Coach inquiry', 'Tell the club about your team', 'A sample of the form a coach would fill in.') +
        '<form class="form sample-form" data-done="Thanks, Coach. On the live site this goes straight to ' + C.contact + '."><div class="two">' + field('c_name', 'Your name', 'text', 'required') + field('c_phone', 'Mobile', 'tel', 'required') + '</div>' + field('c_email', 'Email', 'email', 'required') + '<div class="three">' + select('c_age', 'Age group for 2027', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U']) + select('c_n', 'Players committed', ['Just starting', '1 to 5', '6 to 9', '10 or more']) + field('c_town', 'Home town or field', 'text') + '</div>' + field('c_team', 'Current team or league, if any', 'text') + area('c_bg', 'Your coaching background') + area('c_msg', 'Anything else the club should know') + '<button class="btn btn--red" type="submit">Send to the club</button>' + formNote() + '</form><p class="center dim">Rather talk? Call or text ' + C.contact + ' at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>') + cta();
  };

  P.photos = function () {
    return hero('Photos', D.gallery.length + ' photos from the club\'s public Facebook page. Tap any photo to open it.', '#prospectsproud') +
      sec('', '<div class="mason">' + D.gallery.map(function (x) { return natural(x[0]); }).join('') + '</div>') + cta();
  };

  P.news = function () {
    var items = D.results.slice(0, 14);
    return hero('News', 'What the club has posted lately, in one clean list.', 'Mid Penn Prospects') +
      sec('', '<div class="news"><article class="nw nw--flag"><span class="nw__d">October 2026</span><h2>12U White and 14U Blue are adding players for 2027</h2><p>Both teams posted flyers at the end of October looking for players for the Spring / Summer 2027 season.</p><a class="lnk" href="tryouts.html">See the open spots</a></article>' + items.map(function (r) { return '<article class="nw">' + (r[5] ? natural(r[5]) : '') + '<div><span class="nw__d">' + longDate(r[0]) + '</span><h2>' + r[1] + (r[3] === 'C' ? ' win the ' : ' finish runner-up at ') + esc(r[2]) + '</h2>' + (r[4] ? '<p>' + esc(r[4]) + '</p>' : '') + '</div></article>'; }).join('') + '</div><p class="center"><a class="btn btn--navy" href="results.html">Every result since 2024</a></p>') + cta();
  };

  P.sponsors = function () {
    return hero('Sponsors', 'Thank you to the businesses and families who support Prospects baseball.', 'Thank you') +
      sec('', '<div class="spgrid">' + D.sponsors.map(function (s) { return '<div class="sp"><div class="sp__l"><img src="img/sponsors/' + s[0] + '.webp" alt="' + esc(s[1]) + '" loading="lazy"></div><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div><ul class="sptext">' + D.sponsorText.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="fine">Sponsors as shown on the Sponsors page of midpennprospects.com.</p>') +
      sec('sec--sky', '<div class="note note--plain"><h3>Sponsor a Prospects team</h3><p>On a live site a business picks a team, uploads a logo and the club approves it. The logo then shows on that team\'s page.</p><a class="btn btn--navy btn--sm" href="contact.html">Ask about sponsoring</a></div>') + cta();
  };

  P.contact = function () {
    return hero('Contact', 'Tryouts, forming a team, sponsorship or anything else.', 'Mid Penn Prospects') +
      sec('', '<div class="split split--top"><div>' + head('Reach the club', C.contact) + '<ul class="reach"><li><i>Call or text</i><a href="' + tel(C.phone) + '">' + C.phone + '</a></li><li><i>Email</i><a href="mailto:' + C.email + '">' + C.email + '</a></li><li><i>Facebook</i><a href="' + C.facebook + '" target="_blank" rel="noopener">Mid Penn Prospects Travel Baseball</a></li></ul><div class="row"><a class="btn btn--navy" href="' + tel(C.phone) + '">Call ' + C.contact.split(' ')[0] + '</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text</a></div></div>' +
        '<form class="form form--light sample-form" data-done="Thanks. On the live site this message goes to the club."><h3>Send a message</h3><div class="two">' + field('m_first', 'First name', 'text', 'required') + field('m_last', 'Last name', 'text', 'required') + '</div>' + field('m_email', 'Email', 'email', 'required') + select('m_about', 'About', ['Tryouts', 'Forming a team', 'Sponsorship', 'An alum to add', 'Something else']) + area('m_msg', 'Comment', 4) + '<button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--sky', head('Fields', 'Where the Prospects have held tryouts', 'The club does not list a home facility. These are the fields named in its 2026 posts.') + '<div class="fgrid">' + D.fields.map(function (f) { return '<div class="fcard"><h3>' + f[0] + '</h3><p>' + f[1] + '</p><i>' + f[2] + '</i><a class="lnk lnk--sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f[0] + ' ' + f[1]) + '">Directions</a></div>'; }).join('') + '</div>');
  };

  var map = { home: P.home, teams: P.teams, team: P.team, players: P.players, player: P.player, commits: P.commits, results: P.results, schedule: P.schedule, tryouts: P.tryouts, register: P.register, about: P.about, start: P.start, photos: P.photos, news: P.news, sponsors: P.sponsors, contact: P.contact };
  app.innerHTML = header() + '<main>' + (map[page] || P.home)() + '</main>' + footer();
  if (page === 'team') { var tt = team(qs('t')); if (tt) document.title = tt.name + ' | Mid Penn Prospects'; }

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); });
  document.addEventListener('click', function (e) { var m = document.querySelector('.hd__more'); if (m && m.open && !m.contains(e.target)) m.open = false; });

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = document.createElement('div'); box.className = 'done' + (f.classList.contains('form--light') ? ' done--light' : ''); box.setAttribute('role', 'status');
      box.innerHTML = '<span class="done__tick" aria-hidden="true"></span><h3>' + esc(f.getAttribute('data-done') || 'Thanks.') + '</h3><p>This is a sample site, so nothing was sent or saved.</p>';
      f.parentNode.replaceChild(box, f); box.scrollIntoView({ block: 'center' });
    });
  });

  /* segmented filters */
  function seg(wrap, fn) { if (!wrap) return; wrap.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(wrap.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); fn(b.getAttribute('data-f')); }); }
  var resAll = document.getElementById('resAll');
  if (resAll) seg(resAll.previousElementSibling, function (f) { Array.prototype.forEach.call(resAll.children, function (li) { li.hidden = !(f === 'All' || (f === 'Champions' ? li.getAttribute('data-c') === 'C' : li.getAttribute('data-y') === f)); }); });
  var sl = document.getElementById('schedList');
  if (sl) seg(document.getElementById('schedSeg'), function (f) { var n = 0; Array.prototype.forEach.call(sl.children, function (li) { if (li.className === 'sched__none') { li.remove(); return; } li.hidden = !(f === 'All teams' || li.getAttribute('data-t') === f); if (!li.hidden) n++; }); if (!n) { var x = document.createElement('li'); x.className = 'sched__none'; x.textContent = 'No sample weekends for this team.'; sl.appendChild(x); } });

  /* player search */
  var pf = document.getElementById('pfind');
  if (pf) pf.addEventListener('input', function () { var v = pf.value.trim().toLowerCase(); Array.prototype.forEach.call(document.querySelectorAll('#board .pl'), function (a) { a.hidden = v && a.getAttribute('data-n').indexOf(v) < 0; }); });

  /* age group finder: age on April 30, 2027 */
  var dob = document.getElementById('dob');
  if (dob) dob.addEventListener('change', function () {
    var out = document.getElementById('ageOut'); if (!dob.value) return; var d = dt(dob.value), age = 2027 - d.getFullYear() - ((d.getMonth() > 3) ? 1 : 0);
    var sel = document.getElementById('t_age'), fd = document.getElementById('t_dob'); if (fd) fd.value = dob.value;
    if (age < 7 || age > 17) { out.innerHTML = 'That birthday falls outside the 8U to 16U teams. Call ' + C.contact + ' at ' + C.phone + '.'; return; }
    var grp = Math.max(age, 8); if (sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.text === String(grp)) sel.value = o.text; });
    var open = D.openSpots.filter(function (s) { return s.team.indexOf(grp + 'U') === 0; })[0];
    out.innerHTML = '<b>' + grp + 'U</b> for 2027. He will be ' + age + ' on April 30, 2027.' + (open ? ' <span class="agecalc__open">' + open.team + ' has open spots.</span>' : '') + ' <a href="#signup">Register below</a>';
  });

  /* lightbox */
  var lb;
  function openLb(src, c) {
    if (!lb) { lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<button class="lb__x" aria-label="Close photo">Close</button><figure><img alt=""><figcaption></figcaption></figure>'; document.body.appendChild(lb); lb.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') closeLb(); }); }
    lb.querySelector('img').src = src; lb.querySelector('img').alt = c || ''; lb.querySelector('figcaption').textContent = c || ''; lb.classList.add('on'); document.body.classList.add('noscroll'); lb.querySelector('.lb__x').focus();
  }
  function closeLb() { lb.classList.remove('on'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (!el) return; e.preventDefault(); openLb(el.getAttribute('data-full'), el.getAttribute('data-cap')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb && lb.classList.contains('on')) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('div[data-full]')) { e.preventDefault(); document.activeElement.click(); } });
})();
