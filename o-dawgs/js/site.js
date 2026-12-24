/* O Dawgs Baseball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.ODAWGS, C = D.club, T = D.totals;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HS_GRAD = 2030; /* class of 2030 and older are in high school this season */

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function shortDate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function ini(a, b) { return (a.charAt(0) + (b || '').charAt(0)).toUpperCase(); }
  /* Full names only for high school age players on the 15U team. Everyone younger: first name, last initial. */
  function pname(first, last, grad, hsTeam) { return (hsTeam && grad <= HS_GRAD) ? first + ' ' + last : first + ' ' + last.charAt(0) + '.'; }
  function trim() { return '<div class="trim" aria-hidden="true"></div>'; }
  function kicker(t) { return '<p class="kick">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function pic(src, w, h, alt, full) { return '<div class="pic" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + esc(src) + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function arrow() { return '<svg class="arw" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/></svg>'; }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Results'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['about.html', 'Coaches'], ['news.html', 'News']];
  var MORE = [['register.html', 'Register'], ['sponsors.html', 'Sponsors'], ['photos.html', 'Photos'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="O Dawgs Baseball home"><img src="img/od.webp" alt="" width="552" height="700"><span>O Dawgs<em>Baseball</em></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><i></i><i></i><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><nav class="sheet__in" aria-label="All pages">' +
      '<a class="sheet__big sheet__big--red" href="tryouts.html">Tryouts</a>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__mail"><a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '</nav></div>';
  }
  function socials() {
    return '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.youtube + '" target="_blank" rel="noopener">YouTube</a>';
  }
  function footer() {
    return '<footer class="ft">' + trim() + '<div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html" aria-label="O Dawgs Baseball home"><img src="img/od.webp" alt="O Dawgs Baseball" width="552" height="700" loading="lazy"></a>' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div class="ft__soc"><a href="mailto:' + C.email + '">' + C.email + '</a>' + socials() + '</div>' +
      '</div><p class="ft__note">Sample site built for O Dawgs Baseball by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function phead(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + kicker(crumb || 'O Dawgs Baseball') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + trim();
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved.</p>'; }
  function done(title, msg) { return '<div class="done" role="status"><b>' + title + '</b><p>' + msg + '</p><p class="done__s">This is a sample site. Nothing was sent to the club and nothing was saved.</p></div>'; }
  function ageBadge(t) { var m = t.name.match(/^(\d+)U\s*(.*)$/); return '<span class="age"><b>' + m[1] + '<i>U</i></b>' + (m[2] ? '<em>' + m[2] + '</em>' : '') + '</span>'; }
  function champTeams() { return D.teams.filter(function (t) { return t.titles.length; }); }
  function winning(rec) { if (!rec) return false; var a = rec.split('-'); return +a[0] > +a[1]; }

  /* ---------- cards ---------- */
  function teamCard(t) {
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + ageBadge(t) +
      '<span class="tcard__meta">' + (t.coach ? 'Coach ' + esc(t.coach) : 'O Dawgs ' + t.name) + '</span>' +
      (t.titles.length ? '<span class="tcard__flag">Fall champions</span>' : (t.results[0] && t.results[0].finish === 'Finalist' ? '<span class="tcard__flag tcard__flag--q">Fall finalist</span>' : '')) +
      '<span class="tcard__go">Roster ' + arrow() + '</span></a>';
  }
  function titleCard(t) {
    var r = t.results[0], last = r.games[r.games.length - 1], mvp = t.honors[0];
    return '<a class="win" href="team.html?t=' + t.id + '"><span class="win__age">' + t.name + '</span>' +
      '<span class="win__lab">Champions</span><b>' + esc(r.event) + '</b>' +
      '<span class="win__meta">' + shortDate(r.date) + ', ' + esc(r.place) + '</span>' +
      '<span class="win__score">Final: ' + last[2].replace('W ', '') + ' over ' + esc(last[1]) + '</span>' +
      (mvp ? '<span class="win__mvp">' + mvp[0] + ': ' + esc(mvp[1]) + '</span>' : '') + '</a>';
  }
  function commitCard(c) {
    return '<div class="ccard"><span class="ccard__av" aria-hidden="true">' + ini(c.first, c.last) + '</span><div><b>' + esc(c.first + ' ' + c.last) + '</b><span class="ccard__col">' + esc(c.college) + '</span><span class="ccard__meta">' + c.pos + ' · Class of ' + c.grad + ' · ' + c.level + '</span></div></div>';
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html#' + n.id + '"><span class="ncard__tag">' + esc(n.tag) + '</span><b>' + esc(n.title) + '</b><span class="ncard__date">' + (n.dateLabel || longDate(n.date)) + '</span></a>';
  }
  function numbers() {
    return '<div class="nums"><div><b>' + T.champs + '</b><span>Perfect Game championships</span></div><div><b>' + T.top3 + '</b><span>Top three finishes</span></div><div><b>' + T.teams + '</b><span>Teams this season, 7U to 15U</span></div><div><b>' + T.commits + '</b><span>College commitments</span></div></div>' +
      '<p class="src">Numbers from the club\'s public Perfect Game page, ' + C.asOf + '.</p>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var ph = D.photos.hero;
    return '<section class="hero' + (ph ? ' hero--photo' : '') + '"><div class="wrap hero__in">' +
      '<img class="hero__logo" src="img/logo.webp" alt="O Dawgs Baseball" width="1000" height="1000">' +
      '<div class="hero__txt"><p class="kick kick--w">Opelika, Alabama · 7U to 15U</p><h1>Opelika\'s travel ball club</h1>' +
      '<p class="hero__sub">Nine teams. Four tournament titles this fall. Started in Opelika with one 9U team, and still here to teach the game.</p>' +
      '<div class="btns"><a class="btn btn--red" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="teams.html">Our teams</a></div></div>' +
      (ph ? '<div class="hero__pic">' + pic(ph, 3, 2, 'O Dawgs players showing their championship rings') + '</div>' : '') +
      '</div></section>' + trim() +
      sec('sec--tight', numbers()) +
      sec('sec--ink', kicker('Fall 2026') + '<h2>Four titles in six weeks</h2><p class="lede">From the 8U team in Auburn to the 15U team in LaGrange, four O Dawgs teams won a Perfect Game tournament between September 27 and November 8.</p><div class="wins">' + champTeams().map(titleCard).join('') + '</div><p class="more"><a href="schedule.html">All results and titles ' + arrow() + '</a></p>') +
      sec('', kicker('2026-27 season') + '<h2>The teams</h2><div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>') +
      '<section class="band"><div class="wrap band__in"><div><h2>Want to be a Dawg?</h2><p>Tell us your player\'s age and we will get you to the right coach.</p></div><a class="btn btn--white" href="tryouts.html">Tryout sign up</a></div></section>' +
      sec('', '<div class="split"><div>' + kicker('Since about 2017') + '<h2>Built for Opelika</h2><p>' + D.story[0] + '</p><p>' + D.story[2] + '</p><p class="more"><a href="about.html">The club and its coaches ' + arrow() + '</a></p></div>' +
        '<div>' + kicker('Next level') + '<h2>College commitments</h2><div class="clist">' + D.commits.map(commitCard).join('') + '</div><p class="more"><a href="commits.html">Commits page ' + arrow() + '</a></p></div></div>') +
      sec('sec--gray', kicker('News') + '<h2>From the fall</h2><div class="ngrid">' + D.news.slice(0, 4).map(newsCard).join('') + '</div><p class="more"><a href="news.html">All news ' + arrow() + '</a></p>') +
      '<section class="band band--ink"><div class="wrap band__in"><div><h2>Put your name on the dugout</h2><p>Sponsors help with uniforms, tournament fees and team travel. Levels start at any amount.</p></div><a class="btn btn--red" href="sponsors.html">Sponsor the Dawgs</a></div></section>';
  };

  P.teams = function () {
    return phead('Teams', 'Nine teams this season, 7U through 15U, as the club lists them on Perfect Game.', '2026-27 season') +
      sec('', '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div><p class="src">Team list and head coaches from the club\'s public Perfect Game page, ' + C.asOf + '. In fall 2024 the club\'s sponsor form listed 12 teams, 7U through 16U.</p>') +
      '<section class="band"><div class="wrap band__in"><div><h2>Not sure which team?</h2><p>Baseball age is set by birthday. Send us the birth date and we will tell you.</p></div><a class="btn btn--white" href="tryouts.html">Tryouts</a></div></section>';
  };

  function resultBlock(r, t) {
    return '<div class="res">' + tile(r.date) + '<div class="res__b"><b>' + esc(r.event) + '</b><span>' + esc(r.place) + (t ? ' · <a href="team.html?t=' + t.id + '">' + t.name + '</a>' : '') + '</span>' +
      (r.finish ? '<span class="res__fin res__fin--' + r.finish.toLowerCase() + '">' + r.finish + '</span>' : '') +
      (r.games.length ? '<ul>' + r.games.map(function (g) { return '<li><span>' + g[0] + '</span><span>' + esc(g[1]) + '</span><b>' + g[2] + '</b></li>'; }).join('') + '</ul>' : '') +
      '</div></div>';
  }

  P.team = function () {
    var t = team(qs('t')) || D.teams[0];
    document.title = 'O Dawgs ' + t.name + ' | O Dawgs Baseball';
    var facts = '<div class="facts">' + (t.coach ? '<div><span>Head coach</span><b>' + esc(t.coach) + '</b></div>' : '') +
      '<div><span>Players</span><b>' + t.roster.length + '</b></div>' +
      (winning(t.rec) ? '<div><span>Fall record</span><b>' + t.rec + '</b></div>' : '') +
      (t.titles.length ? '<div><span>Fall 2026</span><b>Champions</b></div>' : '') + '</div>';
    var rows = t.roster.map(function (p) {
      var full = t.hs && p[4] <= HS_GRAD, b = full && D.board.filter(function (x) { return x.last === p[2] && x.first === p[1]; })[0];
      var nm = esc(pname(p[1], p[2], p[4], t.hs));
      return '<tr><td class="no">' + (p[0] === '' ? '' : p[0]) + '</td><td>' + (b ? '<a href="player.html?p=' + b.id + '">' + nm + '</a>' : nm) + '</td><td>' + p[3] + '</td><td>' + p[4] + '</td></tr>';
    }).join('');
    var others = D.teams.filter(function (x) { return x.id !== t.id; }).map(function (x) { return '<a href="team.html?t=' + x.id + '">' + x.name + '</a>'; }).join('');
    return '<section class="ph ph--team"><div class="wrap ph__team">' + ageBadge(t) + '<div>' + kicker('<a href="teams.html">Teams</a> / 2026-27') + '<h1>O Dawgs ' + t.name + '</h1><p class="ph__sub">' + esc(t.blurb) + '</p></div></div></section>' + trim() +
      sec('sec--tight', facts + (t.photo ? pic(t.photo, 16, 9, 'O Dawgs ' + t.name + ' team photo', true) : '')) +
      sec('', '<div class="split split--team"><div><h2>Roster</h2><div class="tbl"><table><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p class="src">Roster from the team\'s public Perfect Game page. ' + (t.hs ? 'High school age players are shown by full name and link to a recruiting page. Younger players are shown by first name and last initial.' : 'Players this age are shown by first name and last initial.') + '</p></div>' +
        '<div>' + (t.results.length ? '<h2>Fall highlights</h2>' + t.results.map(function (r) { return resultBlock(r); }).join('') : '<h2>Fall 2026</h2><p>This team played the Perfect Game fall series close to home. Results and photos go here as the season is posted.</p>') +
        (t.honors.length ? '<h3 class="h3">Honors</h3><ul class="hon">' + t.honors.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + esc(h[1]) + ', ' + esc(h[2]) + '</span></li>'; }).join('') + '</ul>' : '') +
        '<p class="src">Results shown are highlights, not the full schedule.</p></div></div>') +
      sec('sec--gray sec--tight', '<h3 class="h3">Other teams</h3><div class="chips">' + others + '</div>');
  };

  P.schedule = function () {
    var all = [];
    D.teams.forEach(function (t) { t.results.forEach(function (r) { all.push({ r: r, t: t }); }); });
    all.sort(function (a, b) { return a.r.date < b.r.date ? 1 : -1; });
    var byYear = {};
    D.titles.forEach(function (x) { (byYear[x[0]] = byYear[x[0]] || []).push(x); });
    var years = Object.keys(byYear).sort().reverse();
    return phead('Results', 'What the teams did this fall, every Perfect Game title the club has won, and what comes next.', 'Schedule and results') +
      sec('', kicker('Fall 2026') + '<h2>Highlights</h2><div class="reslist">' + all.map(function (x) { return resultBlock(x.r, x.t); }).join('') + '</div><p class="src">Results shown are highlights from the teams\' public Perfect Game pages, not every game played.</p>') +
      sec('sec--ink', kicker(T.champs + ' championships') + '<h2>The title list</h2>' + years.map(function (y) {
        return '<div class="yr"><h3>' + y + '</h3><ul>' + byYear[y].map(function (x) { return '<li><span class="yr__age">' + x[1] + '</span><span><b>' + esc(x[2]) + '</b><i>' + esc(x[3]) + '</i></span></li>'; }).join('') + '</ul></div>';
      }).join('') + '<p class="src src--w">Perfect Game also lists ' + T.runnerUp + ' runner-up and ' + T.third + ' third place finishes for the club: ' + T.top3 + ' top three finishes in all. Year is the tournament year.</p>') +
      sec('', kicker('Spring 2027') + '<h2>Coming up ' + smp() + '</h2><p class="lede">Spring dates are not posted yet. These rows are placeholders to show how the schedule will look.</p><div class="up">' + D.upcoming.map(function (u) {
        return '<div class="up__row">' + tile(u.date) + '<div><b>' + esc(u.what) + '</b><span>' + esc(u.where) + ' · ' + esc(u.who) + '</span></div>' + smp() + '</div>';
      }).join('') + '</div>');
  };

  P.players = function () {
    return phead('Players', 'For college coaches: the high school age players in the club, class of 2030.', 'Recruiting board') +
      sec('', '<div class="pgrid">' + D.board.map(function (p) {
        return '<a class="pcard" href="player.html?p=' + p.id + '"><span class="pcard__no">' + p.no + '</span><b>' + esc(p.first + ' ' + p.last) + '</b><span>' + p.pos + ' · ' + p.bt + ' · Class of ' + p.grad + '</span>' + (p.honors.length ? '<span class="pcard__h">' + esc(p.honors[0].split(',')[0]) + '</span>' : '') + '<span class="pcard__go">Profile ' + arrow() + '</span></a>';
      }).join('') +
        '<a class="pcard pcard--smp" href="player.html?p=sample"><span class="pcard__no">00</span><b>Sample Player</b><span>See a finished recruiting page with video, measurables and a coach note</span><span class="pcard__go">Open the sample ' + arrow() + '</span></a></div>' +
        '<p class="src">Names, numbers, positions and class years are from the 15U team\'s public Perfect Game roster. No photos, schools or contact details are shown here. The club adds those when a family asks for them.</p>') +
      '<section class="band band--ink"><div class="wrap band__in"><div><h2>Coaches: want to see someone play?</h2><p>Email the club and we will send the 15U schedule and put you in touch with Coach Branch.</p></div><a class="btn btn--red" href="contact.html">Contact the club</a></div></section>';
  };

  P.player = function () {
    var id = qs('p'), p = D.board.filter(function (x) { return x.id === id; })[0], s = !p;
    if (s) p = D.samplePlayer;
    var t = team('15u');
    document.title = p.first + ' ' + p.last + ' | O Dawgs Baseball';
    var top = '<section class="ph ph--player"><div class="wrap ph__pl"><span class="jersey" aria-hidden="true">' + (s ? '00' : p.no) + '</span><div>' + kicker('<a href="players.html">Players</a> / Class of ' + p.grad) + '<h1>' + esc(p.first + ' ' + p.last) + (s ? ' ' + smp() : '') + '</h1><p class="ph__sub">' + p.pos + ' · Bats/Throws ' + p.bt + ' · O Dawgs 15U</p></div></div></section>' + trim();
    var facts = '<div class="facts"><div><span>Class</span><b>' + p.grad + '</b></div><div><span>Position</span><b>' + p.pos + '</b></div><div><span>Bats / Throws</span><b>' + p.bt + '</b></div><div><span>Team</span><b><a href="team.html?t=15u">15U</a></b></div></div>';
    if (s) {
      return top + sec('sec--tight', '<p class="notice">Everything on this page is a sample. It shows what a full recruiting page looks like once a family and the club fill it in.</p>' + facts) +
        sec('', '<div class="split"><div><h2>Measurables ' + smp() + '</h2><div class="meas">' + p.measurables.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div>' +
          '<h2>Coach\'s note ' + smp() + '</h2><p>' + p.about + '</p><h2>Where to watch ' + smp() + '</h2><p>' + p.schedule + '</p></div>' +
          '<div><h2>Video ' + smp() + '</h2><div class="slot slot--video"><span>Link to game film or a skills video goes here</span></div><h2>Photo ' + smp() + '</h2><div class="slot"><span>Player photo, added by the family</span></div></div></div>') +
        sec('sec--gray sec--tight', '<p class="more"><a href="players.html">Back to the players board ' + arrow() + '</a></p>');
    }
    return top + sec('sec--tight', facts) +
      sec('', '<div class="split"><div><h2>Honors</h2>' + (p.honors.length ? '<ul class="hon">' + p.honors.map(function (h) { var a = h.split(', '); return '<li><b>' + a[0] + '</b><span>' + esc(a.slice(1).join(', ')) + '</span></li>'; }).join('') + '</ul><p class="src">Honors exactly as Perfect Game lists them.</p>' : '<p>Tournament honors show here as they are earned.</p>') +
        '<h2>This fall with the 15U</h2><p>' + esc(t.blurb) + '</p><p class="more"><a href="team.html?t=15u">15U roster and results ' + arrow() + '</a></p></div>' +
        '<div><h2>For college coaches</h2><p>To ask about ' + esc(p.first) + ', email the club and Coach ' + esc(t.coach) + ' will get back to you.</p><p><a class="btn btn--red" href="mailto:' + C.email + '?subject=' + encodeURIComponent('Recruiting question: ' + p.first + ' ' + p.last + ', class of ' + p.grad) + '">Email the club</a></p>' +
        '<p class="src">Video, measurables and a coach note are added by the club and the family. <a href="player.html?p=sample">See the sample page</a> for the full layout.</p></div></div>') +
      sec('sec--gray sec--tight', '<h3 class="h3">More from the class of 2030</h3><div class="chips">' + D.board.filter(function (x) { return x.id !== p.id; }).map(function (x) { return '<a href="player.html?p=' + x.id + '">' + esc(x.first + ' ' + x.last) + '</a>'; }).join('') + '</div>');
  };

  P.commits = function () {
    function big(c) {
      return '<div class="cbig"><span class="cbig__av" aria-hidden="true">' + ini(c.first, c.last) + '</span><b>' + esc(c.first + ' ' + c.last) + '</b><span class="cbig__col">' + esc(c.college) + '</span><span class="cbig__meta">' + c.level + '</span><span class="cbig__meta">' + c.pos + ' · Class of ' + c.grad + ' · ' + esc(c.home) + '</span></div>';
    }
    var y = {}; D.commits.forEach(function (c) { (y[c.grad] = y[c.grad] || []).push(c); });
    return phead('College commits', 'Five O Dawgs have committed to play college baseball.', 'Next level') +
      Object.keys(y).sort().reverse().map(function (k, i) { return sec(i % 2 ? 'sec--gray' : '', '<h2>Class of ' + k + '</h2><div class="cgrid">' + y[k].map(big).join('') + '</div>'); }).join('') +
      sec('sec--tight', '<p class="src">Commitments as credited to O Dawgs Baseball on Perfect Game, ' + C.asOf + '. Photos are added when the club or the family supplies one.</p>') +
      '<section class="band"><div class="wrap band__in"><div><h2>Who is next?</h2><p>Meet the class of 2030 on the 15U team.</p></div><a class="btn btn--white" href="players.html">Players board</a></div></section>';
  };

  P.tryouts = function () {
    var S = D.tryouts.sessions, ages = D.teams.map(function (t) { return t.name; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return phead('Tryouts', 'Seven years old to fifteen. Tell us who is coming and we will have a spot for him.', 'Be a Dawg') +
      sec('', '<div class="split"><div><h2>Spring 2027 tryouts</h2><p class="lede">West Ridge Park, 1600 Covington Ave, Opelika. Age group is set by the player\'s age on May 1, 2027. 13U to 16U tryouts come in April, after school ball.</p><div class="up">' + S.map(function (s) {
        return '<div class="up__row">' + tile(s.date) + '<div><b>' + s.ages + '</b><span>' + s.time + ' · ' + esc(s.place) + '</span></div></div>';
      }).join('') + '</div><h3 class="h3">What to bring</h3><ul class="ticks">' + D.tryouts.bring.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
        '<p>Questions before you sign up? Email <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div>' +
        '<div><form class="form" id="tryForm" novalidate><h2>Sign up</h2>' +
        '<div class="step"><b>1</b><span>Session ' + smp('Sample dates') + '</span></div><div class="seg seg--col" role="radiogroup" aria-label="Session">' + S.map(function (s, i) { return '<label><input type="radio" name="t_s" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + s.ages + '</b>' + shortDate(s.date) + ', ' + s.time + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Player</span></div><div class="row2">' + field('t_first', 'Player first name', 'text', 'required autocomplete="off"') + field('t_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="row2">' + field('t_dob', 'Birth date', 'date', 'required') + select('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet']) + '</div>' +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div>' + field('t_parent', 'Your name', 'text', 'required') + '<div class="row2">' + field('t_email', 'Email', 'email', 'required') + field('t_phone', 'Cell phone', 'tel', '') + '</div>' +
        '<button class="btn btn--red btn--full" type="submit">Save my spot</button>' + formNote() + '</form></div></div>');
  };

  P.register = function () {
    var F = D.fees.items;
    return phead('Register', 'Made a team? This is where a family finishes the paperwork.', 'Season registration') +
      sec('', '<div class="split"><div><form class="form" id="regForm" novalidate><h2>Player registration</h2>' +
        '<div class="step"><b>1</b><span>Team</span></div><div class="seg" role="radiogroup" aria-label="Team">' + D.teams.map(function (t, i) { return '<label><input type="radio" name="r_team" value="' + t.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + t.name + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>What you need ' + smp('Sample prices') + '</span></div><div class="seg seg--col">' + F.map(function (f, i) { return '<label><input type="checkbox" name="r_item" value="' + f[1] + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + f[0] + '</b>' + money(f[1]) + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>3</b><span>Player</span></div><div class="row2">' + field('r_first', 'Player first name', 'text', 'required autocomplete="off"') + field('r_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="row2">' + field('r_dob', 'Birth date', 'date', 'required') + select('r_size', 'Jersey size', ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
        '<div class="step"><b>4</b><span>Parent or guardian</span></div>' + field('r_parent', 'Your name', 'text', 'required') + '<div class="row2">' + field('r_email', 'Email', 'email', 'required') + field('r_phone', 'Cell phone', 'tel', '') + '</div>' +
        '<div class="total"><span>Total ' + smp() + '</span><b id="regTotal">' + money(F[0][1]) + '</b></div>' +
        '<button class="btn btn--red btn--full" type="submit">Register</button><p class="form__note">Sample form with sample prices. No payment is taken and nothing is sent or saved.</p></form></div>' +
        '<div><h2>How it works</h2><ol class="steps"><li><b>Try out.</b> Coaches place players by baseball age and ability.</li><li><b>Register.</b> One form per player. The coach sees it right away.</li><li><b>Get sized.</b> The club already uses a sizing sheet for practice shirt, game jersey, hat, pants and helmet. That sheet becomes part of this form.</li><li><b>Play.</b> Schedules and results show up on your team page.</li></ol>' +
        '<p class="src">The club does not post its fees. The prices on this page are samples.</p></div></div>');
  };

  P.sponsors = function () {
    var L = D.sponsor.levels, teams = ['All teams'].concat(D.teams.map(function (t) { return t.name; }));
    return phead('Sponsors', D.sponsor.intro, 'Support the Dawgs') +
      sec('', '<div class="split"><div><h2>Sponsor levels</h2><div class="levels">' + L.map(function (l) {
        return '<div class="lvl"><div><b>' + l.name + '</b><span>' + esc(l.what) + '</span></div><i>' + (l.price ? money(l.price) : 'Any amount') + '</i></div>';
      }).join('') + '</div><p>Checks are made payable to <b>' + C.payable + '</b>. Questions: ' + C.sponsorContact + ', <a href="' + tel(C.sponsorPhone) + '">' + C.sponsorPhone + '</a>.</p><p class="src">Levels, prices and contact are from the club\'s own Fall 2024 sponsor form. Check with the club for this season.</p></div>' +
        '<div><form class="form" id="spForm" novalidate><h2>Become a sponsor</h2>' +
        '<div class="step"><b>1</b><span>Pick a level</span></div><div class="seg seg--col" role="radiogroup" aria-label="Sponsor level">' + L.map(function (l, i) { return '<label><input type="radio" name="s_lvl" value="' + i + '"' + (i === 2 ? ' checked' : '') + '><span><b>' + l.name + '</b>' + (l.price ? money(l.price) : 'Any amount') + '</span></label>'; }).join('') + '</div>' +
        '<div class="fld" id="spAmtWrap" hidden><label for="s_amt">Your amount, in dollars</label><input id="s_amt" name="s_amt" type="number" min="1" step="1" inputmode="numeric" value="50"></div>' +
        '<div class="step"><b>2</b><span>Which team</span></div>' + select('s_team', 'Team to sponsor', teams) +
        '<div class="step"><b>3</b><span>Your business</span></div>' + field('s_co', 'Company or name', 'text', 'required') + '<div class="row2">' + field('s_email', 'Email', 'email', 'required') + field('s_phone', 'Phone', 'tel', '') + '</div>' +
        '<div class="total"><span>Sponsorship</span><b id="spTotal">' + money(L[2].price) + '</b></div>' +
        '<button class="btn btn--red btn--full" type="submit">Send my sponsorship</button>' + formNote() + '</form></div></div>');
  };

  P.about = function () {
    var coaches = [];
    D.teams.forEach(function (t) {
      if (!t.coach) return;
      var c = coaches.filter(function (x) { return x.name === t.coach; })[0];
      if (c) c.teams.push(t); else coaches.push({ name: t.coach, teams: [t] });
    });
    return phead('The club and its coaches', 'A travel baseball club that started with one 9U team and a dad who wanted more baseball in Opelika.', 'About O Dawgs') +
      sec('', '<div class="split"><div><h2>How it started</h2>' + D.story.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<p class="src">History from <a href="' + D.storySource.url + '" target="_blank" rel="noopener">' + D.storySource.label + '</a>.</p></div><div>' + numbers() + '</div></div>') +
      sec('sec--gray', kicker('2026-27 season') + '<h2>Head coaches</h2><div class="coaches">' + coaches.map(function (c) {
        var a = c.name.split(' ');
        return '<div class="coach"><span class="coach__av" aria-hidden="true">' + ini(a[0], a[a.length - 1]) + '</span><div><b>' + esc(c.name) + '</b><span>' + (c.name === 'Kurt Branch' ? 'Founder · ' : '') + 'Head coach, ' + c.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.name + '</a>'; }).join(' and ') + '</span></div></div>';
      }).join('') + '</div><p class="src">Head coaches as listed on each team\'s public Perfect Game page, ' + C.asOf + '. Photos and short bios are added by the club.</p>') +
      '<section class="band"><div class="wrap band__in"><div><h2>Talk to the club</h2><p>Tryouts, sponsorships, or a question for a coach.</p></div><a class="btn btn--white" href="contact.html">Contact</a></div></section>';
  };

  P.photos = function () {
    var G = D.photos.gallery;
    return phead('Photos', 'Game days, trophies and team pictures.', 'Gallery') +
      sec('', G.length ? '<div class="gal">' + G.map(function (g) { return '<figure>' + pic('img/photos/' + g[0], g[1], g[2], g[3] || 'O Dawgs Baseball', true) + (g[3] ? '<figcaption>' + esc(g[3]) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' :
        '<div class="empty"><img src="img/od.webp" alt="" width="552" height="700"><div><h2>The photos live on Facebook for now</h2><p>The club site links out to its Facebook and Instagram pages. On the finished site, team pictures and trophy shots show up here, sorted by team, and coaches can add new ones from a phone.</p><div class="btns"><a class="btn btn--red" href="' + C.facebook + '" target="_blank" rel="noopener">O Dawgs on Facebook</a><a class="btn btn--dark" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></div></div></div>');
  };

  P.news = function () {
    return phead('News', 'Written from this fall\'s tournament results.', 'O Dawgs news') +
      sec('', '<div class="posts">' + D.news.map(function (n) {
        return '<article class="post" id="' + n.id + '"><p class="post__meta"><span>' + esc(n.tag) + '</span>' + (n.dateLabel || longDate(n.date)) + '</p><h2>' + esc(n.title) + '</h2>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</article>';
      }).join('') + '</div><p class="src">Scores, titles and honors are from the club\'s public Perfect Game pages. The write-ups were written for this sample.</p>');
  };

  P.contact = function () {
    return phead('Contact', 'The fastest way to reach the club is email.', 'Get in touch') +
      sec('', '<div class="split"><div><h2>Reach the club</h2><div class="reach">' +
        '<a href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b></a>' +
        '<a href="' + tel(C.sponsorPhone) + '"><span>Sponsorships: ' + C.sponsorContact + '</span><b>' + C.sponsorPhone + '</b></a>' +
        '<div><span>Home</span><b>' + C.town + '</b></div></div>' +
        '<h3 class="h3">Follow the Dawgs</h3><div class="chips chips--soc">' + socials() + '<a href="' + C.pg + '" target="_blank" rel="noopener">Perfect Game</a></div></div>' +
        '<div><form class="form" id="conForm" novalidate><h2>Send a message</h2>' + select('c_about', 'What is it about?', ['Tryouts', 'A question for a coach', 'Sponsorship', 'College recruiting', 'Something else']) + field('c_name', 'Your name', 'text', 'required') + '<div class="row2">' + field('c_email', 'Email', 'email', 'required') + field('c_phone', 'Phone', 'tel', '') + '</div>' +
        '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" name="c_msg" rows="4"></textarea></div><button class="btn btn--red btn--full" type="submit">Send</button>' + formNote() + '</form></div></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close photo">Close</button><img id="lbImg" alt=""></div>';
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () {
    var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open);
    mb.querySelector('span').textContent = open ? 'Close' : 'Menu';
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest ? e.target.closest('[data-full]') : null;
    if (p) { lbImg.src = p.getAttribute('data-full'); lb.hidden = false; document.body.classList.add('noscroll'); }
    else if (e.target === lb || e.target.id === 'lbX') closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); document.activeElement.click(); }
  });

  /* sample forms: check required fields, then show a confirmation. Nothing leaves the page. */
  function wire(id, build) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (el) {
        var ok = el.value.trim() !== '' && (el.type !== 'email' || /^\S+@\S+\.\S+$/.test(el.value.trim()));
        el.classList.toggle('bad', !ok); if (!ok && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      var m = build(f); f.outerHTML = done(m[0], m[1]);
      var d = document.querySelector('.done'); if (d) d.scrollIntoView({ block: 'center' });
    });
  }
  function val(f, n) { var el = f.querySelector('[name="' + n + '"]:checked') || f.querySelector('[name="' + n + '"]'); return el ? el.value : ''; }
  wire('tryForm', function (f) { var s = D.tryouts.sessions[+val(f, 't_s')]; return ['You are on the list, ' + esc(val(f, 't_first')) + '.', s.ages + ' tryout, ' + longDate(s.date) + ' at ' + s.time + '. On the real site the coach gets this right away and you get a confirmation email.']; });
  wire('regForm', function (f) { return [esc(val(f, 'r_first')) + ' is registered for O Dawgs ' + team(val(f, 'r_team')).name + '.', 'Total: ' + document.getElementById('regTotal').textContent + ' (sample price). On the real site the family pays the club the way the club chooses.']; });
  wire('spForm', function (f) { return ['Thank you, ' + esc(val(f, 's_co')) + '.', D.sponsor.levels[+val(f, 's_lvl')].name + ' sponsorship, ' + document.getElementById('spTotal').textContent + ', for ' + esc(val(f, 's_team')) + '. On the real site this goes straight to the club.']; });
  wire('conForm', function (f) { return ['Thanks, ' + esc(val(f, 'c_name')) + '.', 'On the real site your message goes to the club\'s inbox.']; });

  var rf = document.getElementById('regForm');
  if (rf) rf.addEventListener('change', function () {
    var t = 0; Array.prototype.forEach.call(rf.querySelectorAll('[name="r_item"]:checked'), function (c) { t += +c.value; });
    document.getElementById('regTotal').textContent = money(t);
  });
  var sf = document.getElementById('spForm');
  if (sf) {
    var upd = function () {
      var l = D.sponsor.levels[+val(sf, 's_lvl')], w = document.getElementById('spAmtWrap');
      w.hidden = !!l.price;
      var amt = l.price || Math.max(0, Math.floor(+document.getElementById('s_amt').value || 0));
      document.getElementById('spTotal').textContent = money(amt);
    };
    sf.addEventListener('change', upd); sf.addEventListener('input', upd);
  }
})();
