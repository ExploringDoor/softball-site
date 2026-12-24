/* Arlington Heights Thunder Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.AHT, C = D.club, R = window.AHT_RESULTS || [], app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s, cls) { var d = dt(s); return '<div class="dtile ' + (cls || '') + '"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function boltIcon() { return '<svg viewBox="0 0 13 18" aria-hidden="true"><path d="M8.6 0 0 10.2h5L3.6 18 13 7.2H7.6z"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + boltIcon() + '<span>' + t + '</span></p>'; }
  function btn(href, label, kind, sm) { return '<a class="btn btn--' + (kind || 'volt') + (sm ? ' btn--sm' : '') + '" href="' + href + '"><span>' + label + '</span></a>'; }
  function ph(id) { return D.photos.filter(function (p) { return p[0] === id; })[0]; }
  /* pic(id, ratio, alt, position): thumb in the box, full image opens in the lightbox */
  function pic(id, ratio, alt, pos, cls, big) {
    var p = ph(id), cap = p && p[4] ? p[4] : (alt || '');
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '" data-full="img/p/' + id + '.webp" data-cap="' + esc(cap) + '" tabindex="0" role="button" aria-label="Open photo"><img src="img/' + (big ? 'p' : 't') + '/' + id + '.webp" alt="' + esc(alt || cap || 'Thunder Fastpitch photo') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function rec(id) { var w = 0, l = 0, t = 0; R.forEach(function (g) { if (g.t === id) { if (g.us > g.them) w++; else if (g.us < g.them) l++; else t++; } }); return { w: w, l: l, t: t, s: w + '-' + l + (t ? '-' + t : '') }; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, lead, right) { return '<div class="head' + (right ? ' head--row' : '') + '"><div>' + (eb ? eyebrow(eb) : '') + '<h2 class="h2">' + h + '</h2>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div>' + (right || '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, ph2) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" placeholder="' + esc(ph2 || '') + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function bolt(from, to) { return '<div class="bolt" style="background:' + to + '" aria-hidden="true"><svg viewBox="0 0 1200 26" preserveAspectRatio="none"><path fill="' + from + '" d="M0 0h1200v8L690 8l-60 16-34-12L0 20z"/><path fill="#dbe127" d="M0 20l596-8 34 12 60-16 510 0v3l-506 2-66 18-36-13L0 24z"/></svg></div>'; }
  function faqList(list) { return '<div class="faq">' + list.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>'; }
  function table(headRow, rows, cls) { return '<div class="tblw"><table class="' + (cls || '') + '"><thead><tr>' + headRow.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }

  var NAV = [['teams.html', 'Teams'], ['training.html', 'Junior Thunder'], ['tryouts.html', 'Tryouts'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['facility.html', 'ThunderDome']];
  var MORE = [['players.html', 'College board'], ['commits.html', 'Next level'], ['titles.html', 'Championships'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['questions.html', 'Questions'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Thunder Fastpitch home"><img src="img/mark.png" alt="" width="650" height="650"><span class="hd__word"><b>Thunder</b><span>Arlington Heights</span></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + a(['players.html', 'College']) + a(['about.html', 'About']) + '</nav>' +
      btn('training.html#signup', 'Sign up', 'volt', true).replace('class="btn', 'class="hd__cta btn') +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i>Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Questions: <a href="mailto:' + C.email + '">' + C.email + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__in"><img class="ft__logo" src="img/mark.png" alt="" width="650" height="650" loading="lazy">' +
      '<nav aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav></div>' +
      '<p class="ft__note">' + C.address + '. <a href="mailto:' + C.email + '">' + C.email + '</a>. A 501(c)(3) nonprofit.<br>Sample site built for Arlington Heights Thunder Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function pageHead(title, sub, crumb) { return '<section class="ph"><div class="wrap"><p class="crumb">' + (crumb || 'Thunder Fastpitch') + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + bolt('#0b0d0e', '#fff'); }
  function done(title, lines) { return '<div class="done" role="status"><h3>' + title + '</h3><p>This is a sample site, so nothing was sent and nothing was charged. On the live site this is where the family gets a confirmation and the club gets the entry.</p>' + (lines && lines.length ? '<ul>' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') + '</div>'; }

  function teamCard(t) {
    var r = rec(t.id);
    return '<a class="tc" href="team.html?id=' + t.id + '"><i class="tc__bar c-' + t.color + '"></i><div><b>' + esc(t.name) + '</b><span>' + esc(t.coach) + (t.role ? ', ' + t.role.toLowerCase() : '') + '</span>' + (t.champ ? '<em class="tc__win">Thunderstorm champs</em>' : '') + '</div><i class="tc__go" aria-hidden="true"></i></a>';
  }
  function teamChips() { return '<div class="tchips">' + D.teams.map(function (t) { return '<a class="tchip" href="team.html?id=' + t.id + '"><i class="c-' + t.color + '"></i>' + esc(t.name.replace('Thunder ', '')) + '</a>'; }).join('') + '</div>'; }
  function teamBands() {
    var ages = ['High school', '10U', '11U', '12U', '13U', '14U', '15U', '16U'], lab = { 'High school': 'College exposure' };
    return ages.map(function (a) { var ts = D.teams.filter(function (t) { return t.age === a; }); return ts.length ? '<div class="ageband"><h3>' + (lab[a] || a) + '</h3><div class="tg">' + ts.map(teamCard).join('') + '</div></div>' : ''; }).join('');
  }
  function gameRow(g, showTeam) {
    var res = g.us > g.them ? 'W' : g.us < g.them ? 'L' : 'T', d = dt(g.d), t = team(g.t);
    return '<div class="gm" data-team="' + g.t + '"><div class="gm__r ' + (res === 'W' ? 'w' : 'l') + '">' + res + '</div><div><b>' + (showTeam ? esc(t.name) + ' vs ' : 'vs ') + esc(g.opp) + '</b><span>' + DAY[d.getDay()].slice(0, 3) + ' ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + g.tm + '. ' + g.rd + ' play, ' + g.div + ' division. ' + esc(g.loc) + '</span></div><div class="gm__s">' + g.us + ' to ' + g.them + '</div></div>';
  }
  function newsCard(n) { var d = dt(n.d); return '<a class="nc" href="news.html?id=' + n.id + '"><div class="pic" style="aspect-ratio:16/10"><img src="img/t/' + n.img + '.webp" alt="" loading="lazy" style="object-position:50% 35%"></div><div class="nc__b"><small>' + n.tag + ' &middot; ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '</small><h3>' + esc(n.t) + '</h3></div></a>'; }
  function coachCard(c) {
    return '<article class="co"><div class="pic"><img src="img/staff/' + c.img + '.webp" alt="' + esc(c.name) + '" loading="lazy" width="200" height="200"></div><div><h3>' + esc(c.name) + (c.nick ? ' <span class="smp" style="text-transform:none;letter-spacing:0;border:0;font-size:14px">"' + c.nick + '"</span>' : '') + '</h3><p class="co__role">' + esc(c.role) + '</p>' +
      (c.facts && c.facts.length ? '<div class="co__f">' + c.facts.map(function (f) { return '<span>' + f + '</span>'; }).join('') + '</div>' : '') +
      (c.bio ? '<p>' + esc(c.bio) + '</p>' : '') + (c.quote ? '<p class="co__q">"' + esc(c.quote) + '"</p>' : '') +
      (c.spec ? '<small><b>Specialties:</b> ' + esc(c.spec) + '</small>' : '') + (c.school ? '<small>' + esc(c.school) + '</small>' : '') + '</div></article>';
  }
  function juniorCta(cls) {
    var J = D.junior;
    return sec(cls || 'teal', '<div class="split"><div>' + eyebrow('Winter training, ages 11 and under') + '<h2 class="h2">Junior Thunder starts January 10</h2><p class="lead">Twelve Sunday sessions at the ThunderDome, 90 minutes each, for girls who are new to fastpitch or want a head start on spring. Beginners are welcome. $' + J.fee + ' per player, T-shirt included.</p><div class="btns">' + btn('training.html#signup', 'Sign up', 'volt') + btn('training.html', 'Program details', 'line') + '</div></div>' + pic('145', '1500/844', 'Junior Thunder players at the ThunderDome', '50% 30%', '', true) + '</div>');
  }

  var P = {};

  P.home = function () {
    var t26 = D.titles.filter(function (t) { return t[0] === 2026; });
    return '<section class="hero"><div class="hero__in">' +
      pic('174', '1500/1048', 'Thunder Fastpitch players and coaches on the field under the Thunder scoreboard', '50% 52%', 'hero__pic', true).replace('loading="lazy"', 'fetchpriority="high"') +
      '<div class="hero__txt"><p class="hero__tag"><span>Season 10 &middot; Est. 2017</span></p><h1>Bring<br>the <em>Boom.</em></h1>' +
      '<p class="hero__sub">Girls travel softball in Arlington Heights, 10U through 18U. More than 230 athletes, ' + D.teams.length + ' teams, one indoor home and a family that shows up for each other.</p>' +
      '<div class="btns">' + btn('training.html', 'Junior Thunder: Jan 10', 'volt') + btn('teams.html', 'Find your team', 'line') + '</div></div></div></section>' +
      '<div class="nums">' + D.numbers.map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.l + '</span><i>' + n.s + '</i></div>'; }).join('') + '</div>' +

      sec('teal sec--tight', head('What is next', 'On deck') + '<div class="nx">' +
        '<a class="nx__item" href="training.html">' + tile(D.junior.start) + '<div><h3>Junior Thunder begins</h3><p>Sundays, ' + D.junior.time + ' at the ThunderDome. Ages 11 and under, $' + D.junior.fee + '.</p></div></a>' +
        '<a class="nx__item" href="schedule.html#storm"><div class="dtile"><span>Oct</span><b>4</b><i>Final</i></div><div><h3>14U Teal wins Thunderstorm</h3><p>Four wins on bracket Sunday at the club\'s own fall tournament. Every Thunder score is on the schedule page.</p></div></a>' +
        '<a class="nx__item" href="tryouts.html"><div class="dtile"><span>Jul</span><b>27</b><i>2027</i></div><div><h3>Evaluations each July</h3><p>2026-27 tryouts have concluded. Ask about a private tryout where roster needs remain.</p></div></a>' +
        '</div>') +

      sec('', head('2026-27 teams', D.teams.length + ' teams. Black, Teal, Silver, White.', 'Colors are team names, not rankings. The club builds balanced rosters at each age so every player gets real innings.', btn('teams.html', 'All teams', 'teal', true)) + teamChips()) +

      sec('dark', '<div class="split"><div>' + head('Hardware', (t26.length) + ' tournament titles in 2026', 'From 10U through 18U. The club has posted top two finishes against programs from Illinois, Indiana and Wisconsin.') +
        '<ul class="tl">' + t26.map(function (t) { return '<li><b>' + t[0] + '</b><div><strong>' + esc(t[1]) + '</strong><span>' + esc(t[2]) + '</span></div></li>'; }).join('') + '</ul><div class="btns">' + btn('titles.html', 'Every title', 'volt', true) + '</div></div>' +
        '<div class="g2 stack" style="gap:10px">' + pic('062', '1500/700', '', '50% 40%', '', true) + pic('102', '1500/1078', 'Thunder players celebrating with trophies', '50% 40%', '', true) + '</div></div>') +

      sec('paper', '<div class="split split--wide">' + pic('148', '1500/562', 'Inside the ThunderDome', '50% 50%', '', true) + '<div>' + head('Home turf', 'The ThunderDome', 'Thunder\'s own indoor facility on Palatine Road. Two retractable batting cages, four tee stations and room for small group pitching and fielding work. Players book cage time at no cost.') + '<div class="btns" style="margin-top:0">' + btn('facility.html', 'Tour the ThunderDome', 'teal') + '</div></div></div>') +

      juniorCta('teal') +

      sec('dark', head('What the name stands for', 'T.H.U.N.D.E.R.', 'Seven values the club puts in front of every player.') + '<div class="vals">' + D.values.map(function (v) { return '<div class="val"><b>' + v[0] + '</b><div><h3>' + v[1] + '</h3><p>' + esc(v[2]) + '</p></div></div>'; }).join('') + '</div>') +

      sec('paper', '<div class="split"><div>' + eyebrow('Family survey, 192 responses') + '<div class="big94">9.4<small> / 10</small></div><p class="lead">How likely Thunder families say they are to recommend the club. They point to player development, coaching, a supportive culture and a real sense of community.</p></div><div class="qs" style="grid-template-columns:1fr">' + D.quotes.slice(0, 3).map(function (q) { return '<blockquote class="q"><p>"' + esc(q[0]) + '"</p><cite>' + q[1] + '</cite></blockquote>'; }).join('') + '</div></div>') +

      sec('', '<div class="split"><div>' + head('For college coaches', 'Thunder Premier and the next level', 'Thunder Premier is the club\'s college exposure team. Alumni have gone on to play at Illinois Wesleyan, Lakeland and UW-Whitewater, and club softball at Purdue. Every eligible Thunder player has made her high school team.') + '<div class="btns" style="margin-top:0">' + btn('players.html', 'College board', 'teal') + btn('commits.html', 'Alumni', 'line') + '</div></div>' + pic('010', '1500/729', '', '50% 40%', '', true) + '</div>') +

      sec('paper', head('Photos', 'Ten seasons in pictures', '', btn('photos.html', 'All photos', 'teal', true)) + '<div class="mos">' + ['054', '136', '069', '164', '086', '147', '171', '158'].map(function (id) { return pic(id, '4/3', '', '50% 35%'); }).join('') + '</div>') +

      sec('', head('News', 'From the club', '', btn('news.html', 'All news', 'teal', true)) + '<div class="nw">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') +

      sec('paper sec--tight', eyebrow('Thank you to our sponsors') + '<ul class="spons">' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="src">Sponsor names as listed on ahthunder.com. All donations to the club are tax deductible.</p>');
  };

  P.teams = function () {
    return pageHead('Teams', 'The ' + D.teams.length + ' teams on the club\'s 2026-27 list, from 10U through high school. Tap a team for its coach, results and roster.', '2026-27 season') +
      sec('', '<div class="card" style="margin-bottom:8px"><h3>Black, Teal, Silver and White are names</h3><p>Team colors are used in place of a coach\'s name. They are not a ranking. Depending on the season, a Teal or Silver team may be the strongest at its age, and the club works to build balanced rosters instead of an A team and a B team.</p></div>' + teamBands() +
        '<p class="src">Team list and coaches from the Teams page of ahthunder.com and the club\'s team announcements. Each team page shows its Thunderstorm 2026 scores.</p>') +
      sec('dark', '<div class="split"><div>' + head('Join a team', 'Evaluations are every July', 'Tryouts for 2026-27 have concluded. Families can still email the player\'s age, positions and experience, and coaches may invite her to a private tryout where roster needs remain.') + '<div class="btns" style="margin-top:0">' + btn('tryouts.html', 'Ask about a private tryout', 'volt') + '</div></div>' + pic('141', '3/2', '', '50% 30%', '', true) + '</div>');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], i = D.teams.indexOf(t), prev = D.teams[(i + D.teams.length - 1) % D.teams.length], next = D.teams[(i + 1) % D.teams.length];
    var gs = R.filter(function (g) { return g.t === t.id; }), r = rec(t.id);
    document.title = 'Thunder ' + t.name + ' | Thunder Fastpitch';
    var roster = t.id === 'premier'
      ? '<p class="lead" style="margin-bottom:16px">The current Premier roster is not posted. This is the last roster the club published, from its 2024 Thunder Premier page.</p>' + table(['#', 'Player', 'Pos', 'High school', 'Class', 'B/T'], D.premier2024.map(function (p) { return ['<b>' + p[0] + '</b>', esc(p[1]), p[2], p[3], p[4], p[5]]; })) + '<p class="src">Names, numbers, positions, schools and classes exactly as posted on ahthunder.com. ' + btn('players.html', 'College board', 'teal', true) + '</p>'
      : '<div class="empty"><b>Roster not posted by the club yet.</b><br>This page is ready for it: number, name, positions, graduation year and bats/throws, entered once by the coach and shown here and on the college board.</div>' + table(['#', 'Player', 'Pos', 'Grad', 'B/T'], [['<b>00</b>', 'Sample Player ' + smp(), 'SS / 2B', '2031', 'R/R']]).replace('<div class="tblw">', '<div class="tblw" style="margin-top:12px">');
    return '<section class="ph"><div class="wrap"><p class="crumb"><a href="teams.html">Teams</a> / ' + (t.age === 'High school' ? 'College exposure' : t.age) + '</p><h1>' + (t.id === 'premier' ? '' : 'Thunder ') + esc(t.name) + '</h1><p class="ph__sub">' + (t.role || 'Head coach') + ': ' + esc(t.coach) + (t.staff ? '. ' + esc(t.staff) : '') + '.</p>' + (t.champ ? '<p style="margin:14px 0 0"><span class="tc__win" style="font-size:13px;padding:5px 10px">' + t.champ + '</span></p>' : '') + '</div></section>' + bolt('#0b0d0e', '#fff') +
      sec('', (t.note ? '<p class="lead" style="margin:0 0 26px">' + esc(t.note) + '</p>' : '') +
        '<div class="facts" style="margin-bottom:34px"><div><span>Age group</span><b>' + (t.age === 'High school' ? 'High school' : t.age) + '</b></div><div><span>Team color</span><b style="text-transform:capitalize">' + (t.color === 'premier' ? 'Premier' : t.color) + '</b></div><div><span>Thunderstorm 2026</span><b>' + r.s + '</b></div><div><span>Indoor home</span><b>ThunderDome</b></div></div>' +
        head('Results', 'Thunderstorm 2026', 'October 1 to 4 in Rolling Meadows. Played as ' + esc(t.tm) + '.') + '<div class="games">' + gs.map(function (g) { return gameRow(g); }).join('') + '</div><p class="src">Scores from the tournament\'s public results page, linked from ahthunder.com.</p>') +
      sec('paper', head('Roster', t.id === 'premier' ? '2024 Thunder Premier' : 'Roster') + roster) +
      sec('dark', '<div class="split"><div>' + head('Schedule a game', 'Message the coach', 'The club asks teams that want to schedule a game to contact the coach. This form would send the note straight to ' + esc(t.coach.replace('Coach ', '')) + ' without putting a personal email address on the page.') + '</div><form class="form sample-form" data-done="Message ready for ' + esc(t.coach) + '">' +
        '<div class="f2">' + field('m_name', 'Your name') + field('m_team', 'Your team and age group') + '</div><div class="f2">' + field('m_email', 'Email', 'email') + field('m_phone', 'Phone', 'tel') + '</div>' + area('m_msg', 'Message', 'Open dates, field, anything the coach should know') + '<button class="btn btn--volt" type="submit"><span>Send to the coach</span></button>' + formNote() + '</form></div>') +
      '<div class="wrap"><div class="pn" style="margin:26px 0 40px"><a class="more" href="team.html?id=' + prev.id + '">Previous: ' + esc(prev.name) + '</a><a class="more" href="team.html?id=' + next.id + '">Next: ' + esc(next.name) + '</a></div></div>';
  };

  P.players = function () {
    var S = D.samplePlayer;
    return pageHead('College board', 'One place for college coaches to find Thunder high school players: class, position, verified numbers, video and who to contact.', 'Recruiting') +
      sec('', '<div class="split"><div>' + head('How it would work', 'A page for every high school player') + '<p>The club\'s Recruiting page already promises to build each player a profile on the Thunder website. This is that profile, finished: it opens on a phone, it prints clean, and a coach can reach the right adult in one tap.</p><a class="pcard" href="player.html"><div class="ini">' + S.initials + '</div><div><b>' + S.name + ' ' + smp() + '</b><span>Class of ' + S.classOf + ' &middot; ' + S.pos + ' &middot; ' + S.bt + '</span><span>' + S.team + '</span></div>' + btn('player.html', 'Open', 'teal', true).replace('<a ', '<span ').replace('</a>', '</span>').replace(' href="player.html"', '') + '</a><p class="src">One sample page is built so the club can see the layout. No real player data was made up.</p></div>' +
        '<div class="card"><h3>Recruiting support</h3><p>Coach Jon Kee leads the club\'s recruiting support program, which helps connect Thunder players with college opportunities. Thunder Premier plays PGF and similar caliber tournaments and showcase events.</p><div class="btns" style="margin-top:14px">' + btn('mailto:jon.kee@ahthunder.com?subject=Thunder%20Premier%20player%20inquiry', 'Email Coach Kee', 'teal', true) + '</div></div></div>') +
      sec('paper', head('From the club\'s own page', '2024 Thunder Premier', 'The last roster Thunder published, shown the way the board would list a class. Most of this group graduated in 2026.') + table(['#', 'Player', 'Pos', 'High school', 'Class', 'B/T'], D.premier2024.map(function (p) { return ['<b>' + p[0] + '</b>', esc(p[1]), p[2], p[3], p[4], p[5]]; })) + '<p class="src">Exactly as posted on the 2024 Thunder Premier page of ahthunder.com. No photos, contact details or measurables are shown here.</p>') +
      sec('dark', head('For Thunder families', 'Where do I begin?', 'The short version of the club\'s recruiting guide.') + '<div class="g3">' +
        [['1', 'Pick your schools', 'Decide what you want to study and where you would have a real chance at playing time. Softball is an avenue for your education, not the other way around.'], ['2', 'Build your profile', 'Complete the Thunder Player Profile form and put together a couple of highlight reels for coaches to review.'], ['3', 'Reach out', 'You can email a college coach at any stage of high school. Go to camps at the schools on your list so they know who you are.']].map(function (s) { return '<div class="card"><div class="step"><b>' + s[0] + '</b><span>' + s[1] + '</span></div><p>' + s[2] + '</p></div>'; }).join('') + '</div>');
  };

  P.player = function () {
    var S = D.samplePlayer;
    return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">College board</a> / Class of ' + S.classOf + '</p><div class="pl__id"><div class="ini" aria-hidden="true">' + S.initials + '</div><div><h1 style="font-size:clamp(32px,8.6vw,60px)">' + S.name + '</h1><p class="ph__sub" style="margin-top:8px">#' + S.num + ' &middot; ' + S.pos + ' &middot; ' + S.team + ' ' + smp('Sample page') + '</p></div></div></div></section>' + bolt('#0b0d0e', '#16191b') +
      '<section class="sec char" style="padding-top:34px"><div class="wrap"><div class="facts"><div><span>Class</span><b>' + S.classOf + '</b></div><div><span>Bats / throws</span><b>' + S.bt + '</b></div><div><span>Height</span><b>' + S.ht + '</b></div><div><span>GPA</span><b>' + S.gpa + '</b></div></div>' +
      '<h2 class="h2" style="font-size:28px;margin:34px 0 14px">Measurables ' + smp() + '</h2><div class="meas">' + S.measurables.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p class="src">' + S.measDate + ', with the date next to every number. Same fields as the club\'s own Player Profile form.</p></div></section>' +
      sec('', '<div class="pl"><div><h2 class="h2" style="font-size:28px;margin-bottom:12px">About</h2><p>' + S.about + '</p><ul class="ticks" style="margin:16px 0 24px">' + S.honors.map(function (h) { return '<li>' + h + ' ' + smp() + '</li>'; }).join('') + '</ul>' +
        '<div class="facts" style="grid-template-columns:1fr 1fr"><div><span>High school</span><b>' + S.school + '</b></div><div><span>Intended major</span><b>' + S.major + '</b></div></div>' +
        '<h2 class="h2" style="font-size:28px;margin:30px 0 12px">Video</h2><div class="vid"><div><b>Highlight reel goes here</b>A YouTube or Hudl link the family pastes in. It opens on tap, nothing plays on its own.</div></div></div>' +
        '<div><h2 class="h2" style="font-size:28px;margin-bottom:12px">Batting ' + smp() + '</h2>' + table(S.batting.head, S.batting.rows) + '<h2 class="h2" style="font-size:28px;margin:28px 0 12px">Fielding ' + smp() + '</h2>' + table(S.fielding.head, S.fielding.rows) +
        '<h2 class="h2" style="font-size:28px;margin:28px 0 12px">See her play ' + smp() + '</h2>' + table(['Dates', 'Event', 'Where'], S.events) + '</div></div>') +
      sec('dark', '<div class="split"><div>' + head('Contact', 'Talk to her coach', 'College coaches reach the club first. Coach Jon Kee leads Thunder\'s recruiting support and can share a schedule, a reference and the family\'s contact details.') + '<div class="btns noprint" style="margin-top:0">' + btn('mailto:jon.kee@ahthunder.com?subject=Thunder%20player%20inquiry', 'Email Coach Kee', 'volt') + '<button class="btn btn--line" type="button" onclick="window.print()"><span>Print this page</span></button></div></div>' +
        '<form class="form sample-form" data-done="Request ready for Coach Kee"><div class="f2">' + field('c_name', 'Coach name') + field('c_school', 'College') + '</div>' + field('c_email', 'Email', 'email') + area('c_msg', 'What would you like to know?', 'Schedule, transcript, a call with the family') + '<button class="btn btn--volt" type="submit"><span>Request information</span></button>' + formNote() + '</form></div>');
  };

  P.commits = function () {
    return pageHead('Next level', 'Where Thunder players go after Thunder: high school rosters across District 214 and, now, college programs.', 'Alumni') +
      sec('', '<div class="split"><div>' + head('College softball', 'Thunder alumni in college', 'Thunder\'s first graduating class finished its freshman year of college in 2026. The club lists these programs and expects the list to keep growing.') +
        '<ul class="tl">' + D.colleges.map(function (c) { return '<li><b>' + boltSmall() + '</b><div><strong>' + c[0] + '</strong><span>' + c[1] + ' &middot; ' + c[2] + '</span></div></li>'; }).join('') + '</ul></div>' +
        '<div><p class="lbl">Named by the club</p><div class="alg">' + D.alumni.map(function (x) { return '<article class="al"><div class="pic" style="aspect-ratio:4/5">' + (x.img ? '<img src="img/alumni/' + x.img + '.webp" alt="' + esc(x.name) + '" loading="lazy" width="400" height="500">' : '<span class="al__ini">' + x.ini + '</span>') + '</div><div class="al__b"><b>' + esc(x.name) + '</b><span>' + esc(x.college) + '</span><i>' + esc(x.line) + '</i></div></article>'; }).join('') + '</div><p class="src">A player appears here only when the club names her and her college. Photo from the club\'s Coaching page.</p></div></div>') +
      sec('dark', '<div class="split"><div><div class="big94" style="color:var(--volt)">100<small style="color:#fff">%</small></div><h2 class="h2" style="margin-top:10px">Made their high school team</h2><p class="lead">Every eligible Thunder player who has tried out for her high school team has made it, many as freshmen or sophomores on varsity.</p></div><div><p class="lbl" style="color:#a9b6b8">Thunder players are on the field at</p><div class="chips">' + D.feeders.map(function (f) { return '<span class="chip" style="cursor:default">' + f + '</span>'; }).join('') + '</div><p class="src" style="margin-top:16px">The club describes itself as an unofficial feeder program for these schools, and works with their coaches so players arrive ready.</p></div></div>') +
      sec('paper', head('Honors', 'On the record') + '<div class="g3">' + D.honors.map(function (h) { return '<div class="card"><h3>' + esc(h[0]) + '</h3><p class="co__role" style="margin-top:0">' + esc(h[1]) + '</p><p>' + esc(h[2]) + '</p></div>'; }).join('') + '</div>') +
      sec('', '<div class="split"><div>' + head('Commitments', 'Ready for the first signing day post', 'When a Thunder player commits, the club adds her name, college and class once and this page builds a clean card. No busy graphics, and a tap opens the full story.') + '</div><div class="pcard" style="grid-template-columns:64px 1fr"><div class="ini">SP</div><div><b>Sample Player ' + smp() + '</b><span>Sample University &middot; Class of 2029</span><span>SS / 2B &middot; Thunder Premier</span></div></div></div>');
  };
  function boltSmall() { return '<svg viewBox="0 0 13 18" width="13" height="18" aria-hidden="true" style="fill:currentColor"><path d="M8.6 0 0 10.2h5L3.6 18 13 7.2H7.6z"/></svg>'; }

  P.titles = function () {
    return pageHead('Championships', 'Tournament titles and top finishes the club has posted, newest first.', 'Accomplishments') +
      sec('', table(['Year', 'Tournament', 'Result', 'Note'], D.titles.map(function (t) { return ['<b>' + t[0] + '</b>', '<span style="white-space:normal">' + esc(t[1]) + '</span>', esc(t[2]), esc(t[3])]; })) + '<p class="src">From the Accomplishments page and news posts on ahthunder.com, plus the public Thunderstorm 2026 bracket. In June 2024 the club counted 17 first or second place finishes in one season.</p>') +
      sec('paper', head('Championship moments', 'The photos to prove it') + '<div class="gal">' + D.photos.filter(function (p) { return p[3] === 'champs' && p[4]; }).map(function (p) { return '<figure>' + pic(p[0], p[1] + '/' + p[2], p[4]) + '<figcaption>' + esc(p[4]) + '</figcaption></figure>'; }).join('') + '</div><div class="btns">' + btn('photos.html', 'All photos', 'teal') + '</div>');
  };

  P.schedule = function () {
    var w = 0, l = 0, t = 0; R.forEach(function (g) { if (g.us > g.them) w++; else if (g.us < g.them) l++; else t++; });
    return pageHead('Schedule and results', 'How a Thunder year runs, the dates the club has posted, and every Thunder score from Thunderstorm 2026.', '2026-27 season') +
      sec('', head('The Thunder year', 'Mid August to July') + '<ul class="tl">' + D.season.map(function (s) { return '<li style="grid-template-columns:120px 1fr"><b style="font-size:15px">' + s[0] + '</b><div><strong>' + s[1] + '</strong><span>' + s[2] + '</span></div></li>'; }).join('') + '</ul>') +
      sec('teal sec--tight', head('Posted dates', 'Coming up') + '<div class="nx">' +
        '<a class="nx__item" href="training.html">' + tile(D.junior.start) + '<div><h3>Junior Thunder, session 1</h3><p>' + D.junior.time + ', ThunderDome. Twelve Sundays through late April.</p></div></a>' +
        '<a class="nx__item" href="training.html#hast"><div class="dtile"><span>May</span><b>8U</b><i>2027</i></div><div><h3>House All-Star team</h3><p>The HAST season runs May through late July for current house league players.</p></div></a>' +
        '<a class="nx__item" href="tryouts.html"><div class="dtile"><span>Jul</span><b>27</b><i>2027</i></div><div><h3>Evaluations</h3><p>Held each July. Teams begin in mid August. The 10th annual Thunderstorm follows in the fall.</p></div></a></div>') +
      sec('paper', head('Results', 'Thunderstorm 2026', 'The club\'s own tournament, October 1 to 4 in Rolling Meadows. ' + 'All ' + D.teams.length + ' Thunder teams played, and 14U Teal won the 14U division. Pick a team to see its scores.') +
        '<div class="chips" id="tf" role="group" aria-label="Filter by team" style="margin-bottom:16px"><button class="chip" aria-pressed="true" data-t="">All teams</button>' + D.teams.map(function (tm) { return '<button class="chip" aria-pressed="false" data-t="' + tm.id + '">' + esc(tm.name.replace('Thunder ', '')) + '</button>'; }).join('') + '</div>' +
        '<div class="games" id="gl">' + R.map(function (g) { return gameRow(g, true); }).join('') + '</div><p class="src">Scores from the tournament\'s public results page, linked from ahthunder.com. Games between two Thunder teams appear once for each team.</p>', 'storm');
  };

  P.tryouts = function () {
    return pageHead('Evaluations', 'Tryouts for the 2026-27 season have concluded. Coaches may still invite a player to a private tryout where roster needs remain.', 'Tryouts') +
      sec('', '<div class="split"><div>' + head('How it works', 'Every spot is earned in July') + '<ul class="ticks"><li>Evaluations are held each July. Teams start practices and activities in mid August.</li><li>Players are evaluated on skill, coachability and attitude. Potential and a willingness to learn count as much as current ability.</li><li>At registration, players can name the teams and levels they want to be considered for.</li><li>Returning players are evaluated alongside new athletes. No one keeps a spot automatically.</li><li>Most teams share roster decisions within several days.</li></ul></div>' + pic('141', '3/2', '', '50% 30%', '', true) + '</div>') +
      sec('paper', '<div class="facts"><div><span>Ages</span><b>10U to 18U</b></div><div><span>Typical season fee</span><b>$1,500 to $2,500</b></div><div><span>Payment plans</span><b>Flexible</b></div><div><span>Games</span><b>45 to 60 a year</b></div></div><p class="src">Fees vary by team and season based on schedule and coaching structure. Figures from the club\'s FAQ.</p>') +
      sec('dark', '<div class="split" style="align-items:start"><div>' + head('Private tryout', 'Tell the coaches about your player', 'The club asks for the player\'s age, positions, playing experience and any other background. On the live site this form goes to ' + C.tryoutEmail + '.') + '<div class="btns" style="margin-top:0">' + btn('mailto:' + C.tryoutEmail + '?subject=Private%20tryout%20inquiry', 'Or email tryouts', 'line', true) + '</div></div>' +
        '<form class="form sample-form" id="tryForm" data-done="Private tryout request ready"><div class="f2">' + field('t_first', 'Player first name') + field('t_last', 'Player last name') + '</div><div class="f2">' + select('t_age', 'Age group for 2026-27', ['10U', '11U', '12U', '13U', '14U', '15U', '16U', '18U / Premier']) + field('t_year', 'Birth year', 'text', 'inputmode="numeric" placeholder="2014"') + '</div>' + field('t_pos', 'Positions', 'text', 'placeholder="Pitcher, shortstop"') + area('t_exp', 'Playing experience', 'Current team, years played, anything coaches should know') + '<div class="f2">' + field('t_parent', 'Parent or guardian') + field('t_phone', 'Phone', 'tel') + '</div>' + field('t_email', 'Email', 'email') + '<button class="btn btn--volt" type="submit"><span>Request a private tryout</span></button>' + formNote() + '</form></div>') +
      sec('', head('Common questions', 'Before you try out') + faqList(D.faq.slice(1, 6)) + '<div class="btns">' + btn('questions.html', 'All questions', 'teal', true) + '</div>');
  };

  P.register = function () {
    return pageHead('Register', 'For players who have been offered a roster spot. This sample shows the flow: no card fields, nothing is charged.', 'Sample registration') +
      sec('dark', '<div class="split" style="align-items:start"><div>' + head('2026-27 season', 'Accept your spot') + '<ul class="ticks"><li>Pick the team that offered the spot.</li><li>Enter player and parent details once. They carry to the roster and the college board.</li><li>Choose a payment plan. The club offers flexible plans so Thunder stays within reach for every player who is offered a spot.</li></ul><div class="facts" style="grid-template-columns:1fr;margin-top:22px"><div><span>Typical season fee, from the club FAQ</span><b>$1,500 to $2,500</b></div><div><span>Your team fee</span><b>Set by the club per team ' + smp('Shown here on the live site') + '</b></div></div></div>' +
        '<form class="form sample-form" data-done="Registration ready"><div class="step"><b>1</b><span>Team</span></div>' + select('r_team', 'Team', D.teams.map(function (t) { return (t.id === 'premier' ? '' : 'Thunder ') + t.name; })) +
        '<div class="step"><b>2</b><span>Player</span></div><div class="f2">' + field('r_first', 'First name') + field('r_last', 'Last name') + '</div><div class="f2">' + field('r_dob', 'Date of birth', 'date') + field('r_grad', 'High school grad year', 'text', 'inputmode="numeric"') + '</div><div class="f2">' + field('r_pos', 'Positions') + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L']) + '</div>' +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div><div class="f2">' + field('r_parent', 'Name') + field('r_phone', 'Phone', 'tel') + '</div>' + field('r_email', 'Email', 'email') +
        '<div class="step"><b>4</b><span>Payment plan ' + smp() + '</span></div><div class="seg">' + ['Pay in full', 'Three payments', 'Monthly'].map(function (o, i) { return '<label class="opt"><input type="radio" name="r_plan" value="' + o + '"' + (i === 0 ? ' checked' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div>' +
        '<label style="display:flex;gap:10px;align-items:flex-start;margin-top:8px"><input type="checkbox" style="width:22px;height:22px;flex:none;accent-color:#dbe127"> <span>We have read the Thunder Code of Conduct and the Six Pillars of Character Counts.</span></label>' +
        '<button class="btn btn--volt" type="submit"><span>Submit registration</span></button>' + formNote() + '</form></div>');
  };

  P.coaches = function () {
    return pageHead('Coaches', 'Former players, alumni and parents with real playing and coaching experience. Many are teachers and coaches at the high schools Thunder players attend.', 'Experienced. Invested.') +
      sec('', '<div class="split" style="margin-bottom:40px"><div>' + head('How Thunder coaches', 'Family is how we train') + '<p>Older Thunder players work directly with younger athletes at practices and training sessions. That mentorship is on purpose. Younger players grow faster when they learn from someone who has walked the same path.</p><p>The club hosts coaching clinics so every instructor, head coach or parent helper, teaches the same way.</p></div>' + pic('039', '1500/1072', 'A Thunder coach working with a young player', '60% 30%', '', true) + '</div>' +
        head('Meet the staff', 'On the Coaching page') + '<div class="g2 cog">' + D.coaches.map(coachCard).join('') + '</div><p class="src">Bios, quotes and photos from the Coaching page of ahthunder.com. Head coaches for all ' + D.teams.length + ' teams are on each team page.</p>') +
      sec('dark', '<div class="split" style="align-items:start"><div>' + head('Join the staff', 'Love softball? Want to make an impact?', 'Thunder is always looking for team coaches and player development coaches, from former players getting started to people with a background in youth development.') + '</div><form class="form sample-form" data-done="Coaching interest ready"><div class="f2">' + field('k_name', 'Name') + field('k_email', 'Email', 'email') + '</div>' + select('k_role', 'I am interested in', ['Team coach', 'Player development coach', 'Parent volunteer', 'Not sure yet']) + area('k_exp', 'Playing or coaching background') + '<button class="btn btn--volt" type="submit"><span>Start the conversation</span></button>' + formNote() + '</form></div>');
  };

  P.about = function () {
    return pageHead('About Thunder', '"Our focus isn\'t on trying to win every game when you\'re ten, it\'s on preparing our young athletes to learn to play the game the right way, so they can win more games in high school and beyond."', 'Since 2017') +
      sec('', '<div class="split"><div>' + head('Overview', 'A regional program built on fundamentals') + '<p>Arlington Heights Thunder Fastpitch is a regional travel softball program made up of athletes from ' + C.towns + '. It was founded in 2017 to teach the game the right way, with a focus on fundamentals, development and love for the sport.</p><p>The program is designed so players can keep playing other sports and activities while they sharpen their fastpitch skills in a competitive setting.</p><p>Thunder is a 501(c)(3) nonprofit. 100% of funds go to supporting the athletes, and every board and director role is held by a volunteer.</p></div>' + pic('037', '4/3', '', '50% 40%', '', true) + '</div>') +
      '<div class="nums">' + D.numbers.map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.l + '</span><i>' + n.s + '</i></div>'; }).join('') + '</div>' +
      sec('dark', head('Core values', 'T.H.U.N.D.E.R.') + '<div class="vals">' + D.values.map(function (v) { return '<div class="val"><b>' + v[0] + '</b><div><h3>' + v[1] + '</h3><p>' + esc(v[2]) + '</p></div></div>'; }).join('') + '</div>') +
      sec('paper', head('From four teams to ' + D.teams.length, 'Ten seasons of growth') + '<div class="g4">' + [['2017', 'Founded', 'The first Arlington Heights Thunder team takes the field.'], ['2021', 'Fourteen teams', 'The program doubles in size, from seven teams to fourteen.'], ['2024', 'ThunderDome opens', 'The club\'s own indoor training home, built out by volunteers.'], ['2026', 'Season ten', 'More than 230 athletes and ' + D.teams.length + ' teams on the 2026-27 list.']].map(function (m) { return '<div class="card"><h3 style="color:var(--teal);font-size:34px">' + m[0] + '</h3><p><b>' + m[1] + '.</b> ' + m[2] + '</p></div>'; }).join('') + '</div>') +
      sec('', '<div class="split" style="align-items:start"><div>' + head('What families say', '9.4 out of 10') + '<div class="qs" style="grid-template-columns:1fr">' + D.quotes.map(function (q) { return '<blockquote class="q" style="background:var(--paper)"><p>"' + esc(q[0]) + '"</p><cite>' + q[1] + '</cite></blockquote>'; }).join('') + '</div></div><div>' + head('Volunteers', 'Board and directors') + table(['Role', 'Name'], D.board.map(function (b) { return ['<span style="white-space:normal">' + b[0] + '</span>', '<b>' + b[1] + '</b>']; })) + '<h3 style="font-size:22px;margin:28px 0 10px">Code of conduct</h3><p>Thunder follows the Six Pillars of Character Counts: trustworthiness, respect, responsibility, fairness, caring and citizenship. Parents follow a 24 hour rule before raising playing time or coaching concerns with the head coach.</p></div></div>') +
      sec('paper sec--tight', eyebrow('Sponsors') + '<ul class="spons">' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="src">Sponsorship and donation questions: <a href="mailto:' + C.fundEmail + '">' + C.fundEmail + '</a>. All donations are tax deductible.</p>');
  };

  P.facility = function () {
    var days = [], d0 = new Date(2027, 0, 11), i;
    for (i = 0; i < 6; i++) { var d = new Date(d0.getTime() + i * 864e5); days.push(DAY[d.getDay()].slice(0, 3) + ' ' + MON[d.getMonth()] + ' ' + d.getDate()); }
    return pageHead('The ThunderDome', 'Thunder\'s own indoor softball training facility. Teams train here year round, and it hosts Junior Thunder every winter.', 'Indoor home') +
      '<div class="pic" style="aspect-ratio:1500/562;border-radius:0" data-full="img/p/148.webp" data-cap="Inside the ThunderDome" tabindex="0" role="button" aria-label="Open photo"><img src="img/p/148.webp" alt="Inside the ThunderDome: turf, nets and the Thunder wall"></div>' +
      sec('', '<div class="split" style="align-items:start"><div>' + head('Inside', 'Built by Thunder families') + '<ul class="ticks"><li>Two retractable batting cages</li><li>Four individual tee stations</li><li>Space for small group pitching and fielding work</li><li>Open turf for team practices, one or two a week from mid November to April</li><li>Cage and turf time that players reserve at no cost through an online booking app</li></ul><p style="margin-top:18px">The ThunderDome opened in January 2024. Volunteers handled the build-out, and the club singled out Jason Barth, Justin Marcus and Joe Conrad for the hours they gave.</p></div>' +
        '<div><div class="facts" style="grid-template-columns:1fr"><div><span>Address</span><b>' + C.address + '</b></div><div><span>Near</span><b>Rand and Palatine Roads</b></div><div><span>For parents</span><b>Clubhouse Social, the indoor golf and social club, is next door at 1429 E. Palatine Road</b></div></div><div class="btns">' + btn(C.map, 'Get directions', 'teal') + '</div></div></div>') +
      sec('dark', '<div class="split" style="align-items:start"><div>' + head('Player booking ' + smp(), 'Reserve a cage', 'Thunder players already book the ThunderDome at no cost. This shows that booking living on the club site, with open times a family can tap.') + pic('145', '1500/844', '', '50% 30%', '', true) + '</div>' +
        '<form class="form sample-form" id="cageForm" data-done="Cage time held"><div class="step"><b>1</b><span>Day</span></div><div class="seg">' + days.map(function (x, k) { return '<label class="opt"><input type="radio" name="cg_day" value="' + x + '"' + (k === 0 ? ' checked' : '') + '><span>' + x + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Space</span></div><div class="seg">' + ['Cage 1', 'Cage 2', 'Tee stations', 'Turf'].map(function (x, k) { return '<label class="opt"><input type="radio" name="cg_space" value="' + x + '"' + (k === 0 ? ' checked' : '') + '><span>' + x + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>3</b><span>Time</span></div><div class="seg">' + ['4:00', '4:30', '5:00', '5:30', '7:30', '8:00'].map(function (x, k) { return '<label class="opt"><input type="radio" name="cg_time" value="' + x + ' pm"' + (k === 2 ? ' checked' : '') + '><span>' + x + ' pm</span></label>'; }).join('') + '</div>' +
        '<div class="f2" style="margin-top:8px">' + field('cg_name', 'Player name') + select('cg_team', 'Team', D.teams.map(function (t) { return t.name; })) + '</div><button class="btn btn--volt" type="submit"><span>Reserve, no cost</span></button><p class="form__note">Sample booking. Days and open times are made up to show the layout. Nothing is sent or saved.</p></form></div>') +
      juniorCta('teal');
  };

  P.training = function () {
    var J = D.junior;
    return pageHead('Junior Thunder', 'A 12 session indoor softball program in Arlington Heights for girls ages 11 and under. Beginners are welcome.', 'Winter training 2027') +
      sec('', '<div class="split"><div><div class="facts" style="grid-template-columns:1fr 1fr"><div><span>Who</span><b>Girls 11 and under</b></div><div><span>Cost</span><b>$' + J.fee + ' per player</b></div><div><span>When</span><b>Sundays, ' + J.time + '</b></div><div><span>Starts</span><b>January 10, 2027</b></div><div><span>Where</span><b>The ThunderDome</b></div><div><span>Sessions</span><b>12, 90 minutes each</b></div></div><p style="margin-top:18px">Most players are 8 to 10 years old, and younger athletes are welcome. Sessions run on about three of every four Sundays through late April, with breaks for Spring Break, Easter and other major holidays.</p><div class="btns">' + btn('#signup', 'Sign up', 'volt') + '</div></div>' + pic('145', '1500/844', 'Junior Thunder players in front of the Thunder wall at the ThunderDome', '50% 30%', '', true) + '</div>') +
      sec('paper', '<div class="split" style="align-items:start"><div>' + head('What is included', 'Everything, for $' + J.fee) + '<ul class="ticks">' + J.included.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div>' + head('A good fit for', 'Players who want') + '<ul class="ticks"><li>Beginner softball training in Arlington Heights</li><li>Winter instruction ahead of a spring house league season</li><li>A first look at competitive or travel fastpitch</li><li>A supportive place to build skills and confidence</li></ul></div></div>') +
      sec('dark', head('Calendar', 'Twelve Sundays', 'Session one on January 10 is posted by the club. The club has not posted the other eleven Sundays, so those dates are a ' + smp() + ' that follows its pattern: about three of every four Sundays, skipping Easter and Spring Break.') + '<div class="dates">' + J.dates.map(function (d, i) { return tile(d, i === 0 ? 'real' : ''); }).join('') + '</div>') +
      sec('char', '<div class="split" style="align-items:start"><div>' + head('Sign up', 'Save her spot', 'Three taps and a few details. The total updates as you go.') + '<div class="g2" style="gap:10px;margin-top:6px">' + pic('159', '3/2', 'A Thunder coach high fives a Junior Thunder player', '50% 30%') + pic('150', '3/2', 'A young player hitting off a tee indoors', '50% 70%') + '</div><p class="src">The club posted a registration deadline of ' + J.deadline + ', while spots are available. Ask about open spots at ' + C.email + '.</p></div>' +
        '<form class="form" id="jtForm" novalidate>' +
        '<div class="step"><b>1</b><span>Player\'s age</span></div><div class="seg" role="radiogroup" aria-label="Player age">' + D.ages.map(function (a, i) { return '<label class="opt"><input type="radio" name="j_age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Programs</span></div>' +
        '<label class="prog is-on"><input type="checkbox" name="j_prog" value="jt" data-fee="' + J.fee + '" checked><b>2027 Junior Thunder winter training</b><span>12 Sundays from Jan 10, ' + J.time + ', ThunderDome</span><em>$' + J.fee + '</em></label>' +
        '<label class="prog" id="hastOpt"><input type="checkbox" name="j_prog" value="hast" data-fee="0"><b>8U House All-Star team (HAST)</b><span>May through late July, for current house league players 8 and under. The club has not posted a 2027 fee, so this adds your name to the list.</span><em>Interest list</em></label>' +
        '<div class="step"><b>3</b><span>Players</span></div><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div class="stepper"><button type="button" id="jMinus" aria-label="One fewer player">&minus;</button><output id="jCount">1</output><button type="button" id="jPlus" aria-label="One more player">+</button></div><span class="form__note">Signing up sisters? Add them here.</span></div>' +
        '<div class="step"><b>4</b><span>Player and parent</span></div><div class="f2">' + field('j_first', 'Player first name', 'text', 'required') + field('j_last', 'Player last name', 'text', 'required') + '</div><div class="f2">' + select('j_shirt', 'T-shirt size (included)', D.shirts) + select('j_exp', 'Softball experience', ['Brand new', 'House league', 'Some travel']) + '</div><div class="f2">' + field('j_parent', 'Parent or guardian', 'text', 'required') + field('j_phone', 'Phone', 'tel') + '</div>' + field('j_email', 'Email', 'email', 'required') +
        '<div class="total" aria-live="polite"><span id="jSum">Junior Thunder x 1</span><b id="jTotal">$' + J.fee + '</b></div><button class="btn btn--volt" type="submit" style="margin-top:14px"><span>Reserve the spot</span></button><p class="form__note">Sample sign up. No payment is taken and nothing is sent. The $' + J.fee + ' fee is the club\'s posted price.</p></form></div>', 'signup') +
      sec('', '<div class="split" style="align-items:start"><div>' + head('Summer', 'Thunder All-Stars (HAST)', 'A House All-Star Tournament team for current house league players. It is a way to see what higher level softball looks like, in tournaments against other all-star teams, without committing to a full travel season.') + '<div class="facts" style="grid-template-columns:1fr 1fr"><div><span>Level</span><b>8U</b></div><div><span>Season</span><b>May to late July</b></div></div><p class="src">From the Thunder All-Stars page. No 2027 fee is posted.</p></div>' + pic('028', '4/3', 'A Thunder All-Stars team with trophies', '50% 40%', '', true) + '</div>', 'hast') +
      sec('teal', head('Junior Thunder', 'Parent questions') + faqList(J.faq));
  };

  P.photos = function () {
    var groups = [['', 'All'], ['champs', 'Champions'], ['family', 'Thunder family'], ['dome', 'Training']];
    return pageHead('Photos', D.photos.length + ' photos from the club\'s own pages. Tap any photo to open it.', 'Ten seasons') +
      sec('', '<div class="chips" id="pf" role="group" aria-label="Filter photos" style="margin-bottom:18px">' + groups.map(function (g, i) { return '<button class="chip" aria-pressed="' + (i === 0) + '" data-g="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div><div class="gal" id="gal">' + D.photos.map(function (p) { return '<figure data-g="' + p[3] + '">' + pic(p[0], p[1] + '/' + p[2], p[4]) + (p[4] ? '<figcaption>' + esc(p[4]) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div><p class="src">All photos are from ahthunder.com. Captions appear only where the club or the photo itself says what it shows.</p>');
  };

  P.news = function () {
    var n = D.news.filter(function (x) { return x.id === qs('id'); })[0];
    if (n) {
      var d = dt(n.d); document.title = n.t + ' | Thunder Fastpitch';
      return '<section class="ph"><div class="wrap"><p class="crumb"><a href="news.html">News</a> / ' + n.tag + '</p><h1 style="font-size:clamp(30px,7.4vw,54px)">' + esc(n.t) + '</h1><p class="ph__sub">' + longDate(n.d) + '</p></div></section>' + bolt('#0b0d0e', '#fff') +
        sec('', '<div class="art">' + pic(n.img, ph(n.img) ? ph(n.img)[1] + '/' + ph(n.img)[2] : '3/2', n.t, '', '', true) + '<div style="margin-top:22px">' + n.p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>' + (n.cta ? '<div class="btns">' + btn(n.cta[0], n.cta[1], 'teal') + '</div>' : '') + '<p class="src">Shortened from the club\'s post of ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + ' on ahthunder.com.</p><p style="margin-top:26px"><a class="more" href="news.html">All news</a></p></div>');
    }
    return pageHead('News', 'Results, announcements and club news, shortened from the posts on ahthunder.com.', 'From the club') + sec('', '<div class="nw">' + D.news.map(newsCard).join('') + '</div>');
  };

  P.questions = function () {
    return pageHead('Questions', 'Straight answers from the club\'s FAQ. Do not see yours? Email ' + C.email + '.', 'FAQ') +
      sec('', '<div class="split" style="align-items:start"><div>' + faqList(D.faq) + '</div><div><div class="card"><h3>Why Thunder?</h3><p>If your family wants a 100 game season with constant travel across the country, Thunder might not be the best fit. Here it is about quality, not quantity: long term development, strong fundamentals and a balanced, positive experience.</p><p>Older players mentor younger ones, teams support one another, and the club hosts off field events to build lasting friendships.</p></div>' + pic('164', '4/3', 'Thunder players arm in arm, seen from behind', '50% 60%', '', true).replace('class="pic', 'style="margin-top:16px" class="pic').replace('style="margin-top:16px" class="pic " style="', 'class="pic " style="margin-top:16px;') + '</div></div>') +
      juniorCta('teal');
  };

  P.contact = function () {
    return pageHead('Contact', 'New to travel softball, looking at next season, or just want to know more? The club is glad to answer.', 'Get in touch') +
      sec('', '<div class="g3">' + [['General questions', C.email, 'The organization, teams, training philosophy, facilities and anything else.'], ['Evaluations', C.tryoutEmail, 'Scheduling conflicts, makeup evaluations, private tryouts and team opportunities.'], ['Fundraising and sponsors', C.fundEmail, 'Fundraising, corporate sponsorships, community partnerships and ways to support the athletes.']].map(function (c) { return '<div class="card"><h3>' + c[0] + '</h3><p>' + c[2] + '</p><p><a class="more" href="mailto:' + c[1] + '">' + c[1] + '</a></p></div>'; }).join('') + '</div>') +
      sec('dark', '<div class="split" style="align-items:start"><div>' + head('Send a note', 'Ask Thunder anything') + '<div class="facts" style="grid-template-columns:1fr"><div><span>ThunderDome training facility</span><b>' + C.address + '</b></div></div><div class="btns">' + btn(C.map, 'Directions', 'line', true) + btn(C.instagram, 'Instagram', 'line', true) + btn(C.facebook, 'Facebook', 'line', true) + btn(C.x, 'X', 'line', true) + '</div></div>' +
        '<form class="form sample-form" data-done="Message ready"><div class="f2">' + field('q_name', 'Your name') + field('q_email', 'Email', 'email') + '</div>' + select('q_topic', 'About', ['General question', 'Evaluations and tryouts', 'Junior Thunder', 'Scheduling a game', 'Sponsorship', 'Coaching']) + area('q_msg', 'Message') + '<button class="btn btn--volt" type="submit"><span>Send message</span></button>' + formNote() + '</form></div>') +
      '<div class="pic" style="aspect-ratio:1500/1004;border-radius:0;max-height:560px;width:100%" data-full="img/p/136.webp" data-cap="In the circle at the Chicago Bandits stadium" tabindex="0" role="button" aria-label="Open photo"><img src="img/p/136.webp" alt="A Thunder pitcher mid windup" loading="lazy" style="object-position:50% 30%"></div>';
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] ? P[page]() : P.home()) + '</main>' + footer() + '<div class="lb" id="lb" hidden><img id="lbi" alt=""><p class="lb__c" id="lbc"></p><button class="lb__x" aria-label="Close">&times;</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sh.hidden; sh.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.documentElement.classList.toggle('noscroll', open); });

  /* sample forms: show a confirmation, send nothing */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [];
      if (f.id === 'cageForm') { var fd = new FormData(f); lines.push(esc(fd.get('cg_space')) + ', ' + esc(fd.get('cg_day')) + ' at ' + esc(fd.get('cg_time'))); }
      var box = document.createElement('div'); box.innerHTML = done(f.getAttribute('data-done') || 'Thanks', lines);
      f.parentNode.replaceChild(box.firstChild, f);
    });
  });

  /* Junior Thunder sign up: age, programs, players, running total */
  var jt = document.getElementById('jtForm');
  if (jt) {
    var count = 1, out = document.getElementById('jCount'), tot = document.getElementById('jTotal'), sum = document.getElementById('jSum'), hast = document.getElementById('hastOpt');
    var calc = function () {
      var age = (jt.querySelector('input[name=j_age]:checked') || {}).value, young = age === '7 and under' || age === '8';
      hast.hidden = !young; if (!young) hast.querySelector('input').checked = false;
      var total = 0, parts = [];
      Array.prototype.forEach.call(jt.querySelectorAll('input[name=j_prog]'), function (c) { c.parentNode.classList.toggle('is-on', c.checked); if (c.checked) { total += (+c.getAttribute('data-fee')) * count; parts.push(c.value === 'jt' ? 'Junior Thunder x ' + count : 'HAST interest list'); } });
      out.textContent = count; tot.textContent = '$' + total; sum.textContent = parts.length ? parts.join(' + ') : 'Pick a program';
      return { total: total, parts: parts, age: age };
    };
    jt.addEventListener('change', calc);
    document.getElementById('jPlus').addEventListener('click', function () { count = Math.min(4, count + 1); calc(); });
    document.getElementById('jMinus').addEventListener('click', function () { count = Math.max(1, count - 1); calc(); });
    jt.addEventListener('submit', function (e) {
      e.preventDefault(); var c = calc();
      if (!c.parts.length) { sum.textContent = 'Pick a program first'; return; }
      var name = (jt.querySelector('#j_first').value || 'Your player').trim();
      var box = document.createElement('div');
      box.innerHTML = done('Spot held for ' + esc(name), ['Age: ' + esc(c.age), c.parts.join(' + '), 'T-shirt: ' + esc(jt.querySelector('#j_shirt').value), 'Total due: $' + c.total + ' (no payment taken on this sample)', 'First session: ' + longDate(D.junior.start) + ', ' + D.junior.time + ' at the ThunderDome']);
      var el = box.firstChild; jt.parentNode.replaceChild(el, jt);
      window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - 100);
    });
    calc();
  }

  /* filters */
  function chipFilter(barId, attr, items) {
    var bar = document.getElementById(barId); if (!bar) return;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return; var v = b.getAttribute(attr);
      Array.prototype.forEach.call(bar.querySelectorAll('.chip'), function (c) { c.setAttribute('aria-pressed', String(c === b)); });
      Array.prototype.forEach.call(items(), function (el) { el.hidden = !!v && el.getAttribute(attr === 'data-t' ? 'data-team' : 'data-g') !== v; });
    });
  }
  chipFilter('tf', 'data-t', function () { return document.querySelectorAll('#gl .gm'); });
  chipFilter('pf', 'data-g', function () { return document.querySelectorAll('#gal figure'); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at][0]; lbi.alt = set[at][1]; lbc.textContent = set[at][1]; }
  function openLb(el) {
    set = []; var seen = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-full]'), function (x) { var f = x.getAttribute('data-full'); if (x.closest('[hidden]')) return; if (!seen[f]) { seen[f] = 1; set.push([f, x.getAttribute('data-cap') || '']); } });
    var f0 = el.getAttribute('data-full'), idx = 0; set.forEach(function (s, i) { if (s[0] === f0) idx = i; });
    lb.hidden = false; show(idx); document.documentElement.classList.add('noscroll');
  }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-full]'); if (p && !e.target.closest('a')) { openLb(p); return; }
    if (e.target.closest('.lb__x') || e.target === lb) closeLb(); else if (e.target.closest('.lb__p')) show(at - 1); else if (e.target.closest('.lb__n')) show(at + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); }
    else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); }
  });
})();
