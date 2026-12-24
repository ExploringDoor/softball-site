/* Khaos Softball Club sample site: renders every page from js/data.js */
(function () {
  var D = window.KS, C = D.club, P = {}, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['workouts.html', 'Winter Workouts'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['news.html', 'News']];
  var MORE = [['about.html', 'About Khaos'], ['college.html', 'College bound'], ['register.html', 'Register and fees'], ['sponsors.html', 'Sponsors'], ['photos.html', 'Photos'], ['contact.html', 'Contact']];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function ini(n) { return n.replace(/"[^"]*"/g, '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return 'Khaos ' + t.prog + ' ' + t.name; }
  function plate(txt, cls) { return '<span class="plate ' + (cls || '') + '"><b>' + txt + '</b></span>'; }
  function pic(src, w, h, alt, cls, full, pos) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open image: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function gfx(id, alt, cls) { var d = D.gfxDims[id]; return pic('img/gfx/' + id + '.webp', d[0], d[1], alt, cls, 'img/gfx/' + id + '.webp'); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(eye, h, p, link) { return '<div class="hd"><p class="eye">' + eye + '</p><h2>' + h + '</h2>' + (p ? '<p class="hd__p">' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, sel) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option' + (o === sel ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function range(a, b) {
    var x = dt(a); if (!b) return MONL[x.getMonth()] + ' ' + x.getDate();
    var y = dt(b); return x.getMonth() === y.getMonth() ? MONL[x.getMonth()] + ' ' + x.getDate() + ' to ' + y.getDate() : MONL[x.getMonth()] + ' ' + x.getDate() + ' to ' + MONL[y.getMonth()] + ' ' + y.getDate();
  }
  function tile(a) { var x = dt(a); return '<div class="dtile"><span>' + MON[x.getMonth()] + '</span><b>' + x.getDate() + '</b></div>'; }
  function evRow(e, sample) { return '<li class="ev">' + tile(e[0]) + '<div><h3>' + esc(e[2]) + (sample ? ' ' + smp() : '') + '</h3><p>' + range(e[0], e[1]) + ' &middot; ' + esc(e[3]) + '</p>' + (e[4] ? '<span class="pill pill--pink">' + esc(e[4]) + '</span>' : '') + '</div></li>'; }
  function openPill(t) { return '<span class="pill ' + (t.open ? 'pill--pink' : 'pill--mute') + '">' + (t.open ? esc(t.spots) : 'Roster full') + '</span>'; }
  function rosterOf(t) { return t.roster === 'players' ? D.players.map(function (p) { return [p.name, p.num, String(p.yr), p.pos]; }) : t.roster; }

  function header() {
    function a(n) { return '<a href="' + n[0] + '"' + (page === n[0].replace('.html', '') ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap top__in"><a class="brand" href="index.html" aria-label="Khaos Softball Club home"><img src="img/logo.png" alt="Khaos Softball Club logo" width="720" height="686"><span><b>Khaos</b><i>Softball Club</i></span></a><nav class="nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--pink top__cta" href="tryouts.html">Roster openings</a><button class="mb" id="mb" aria-expanded="false" aria-controls="sheet"><span class="mb__bars" aria-hidden="true"><i></i><i></i><i></i></span><em>Menu</em></button></div>' +
      '<div class="sheet" id="sheet" hidden><div class="wrap"><a class="sheet__cta" href="tryouts.html">Roster openings<small>' + D.teams.filter(function (t) { return t.open; }).length + ' teams have spots for 2026/27</small></a><div class="sheet__cols"><div>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div><div>' + MORE.map(function (n) { return '<a class="sheet__sm" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div></div><a class="sheet__call" href="' + sms(C.phone) + '">Text ' + C.phoneWho + ' ' + C.phone + '</a></div></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in"><div class="foot__b"><span class="foot__logo"><img src="img/logo.png" alt="" width="720" height="686"></span><div><b>Khaos Softball Club</b><span>' + C.city + ' &middot; 501c3 non-profit &middot; Since ' + C.founded + '</span></div></div><nav class="foot__n" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav><p class="foot__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a> &middot; <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></p><p class="foot__s">Sample site built for Khaos Softball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(eye, title, sub, extra) { return '<section class="ph"><div class="wrap"><p class="eye eye--lt">' + eye + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__p">' + sub + '</p>' : '') + (extra || '') + '</div></section>'; }
  function cta() { return '<section class="cta"><div class="wrap cta__in"><div><h2>Want to wear the pinstripes?</h2><p>Every Khaos head coach sets up private tryouts. Tell us about your player and the right coach gets back to you.</p></div><div class="row"><a class="btn btn--white" href="tryouts.html">Ask for a tryout</a><a class="btn btn--ghost" href="' + sms(C.phone) + '">Text ' + C.phoneWho.split(' ')[0] + '</a></div></div></section>'; }

  function teamCard(t) {
    var r = rosterOf(t);
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + plate(t.age) + '<div class="tcard__b"><span class="tcard__p">' + t.prog + '</span><h3>' + esc(t.name) + '</h3><p>Coach ' + esc(t.coach) + (r.length ? ' &middot; ' + r.length + ' players' : '') + '</p>' + openPill(t) + '</div><span class="arr" aria-hidden="true"></span></a>';
  }
  function pcard(p, teamLabel) {
    var img = p.img ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.name) + '" loading="lazy">' : '<span class="mono">' + ini(p.name) + '</span>';
    return '<a class="pc" href="player.html?p=' + p.id + '" data-y="' + p.yr + '"><div class="pic pc__f" style="aspect-ratio:1/1">' + img + '<span class="pc__n">#' + p.num + '</span></div><div class="pc__b"><b>' + esc(p.name) + '</b><span>' + esc(p.pos) + '</span><i>Class of ' + p.yr + (teamLabel ? ' &middot; ' + teamLabel : '') + '</i></div></a>';
  }
  function openRow(t) {
    var ph = t.askPhone || t.phone, who = t.askWho || t.coach;
    return '<li class="orow"><a class="orow__t" href="team.html?t=' + t.id + '">' + plate(t.age, 'plate--sm') + '<span><b>' + t.prog + ' ' + esc(t.name) + '</b><i>' + esc(t.spots) + '</i></span></a><a class="btn btn--line btn--sm" href="' + sms(ph) + '" aria-label="Text ' + esc(who) + '">Text ' + esc(who.split(' ')[0]) + '</a></li>';
  }
  function newsCard(n) {
    var im = n.img ? gfx(n.img, n.title + ' flyer', 'nw__i') : (n.photo ? pic('img/photos/' + n.photo + '.webp', 960, 460, n.title, 'nw__i', 'img/photos/' + n.photo + '.webp') : '');
    return '<article class="nw">' + im + '<div class="nw__b"><span class="nw__t">' + n.tag + '</span><h3>' + n.title + '</h3><p>' + n.text + '</p>' + (n.more ? '<p class="nw__m">' + n.more.map(function (m, i) { return '<a class="lnk" href="img/gfx/' + m + '.webp" data-full="img/gfx/' + m + '.webp">Guest speaker graphic</a>'; }).join('') + '</p>' : '') + (n.link ? '<a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</div></article>';
  }
  function titleList() { return '<ul class="titles">' + D.titles.map(function (t) { return '<li><span>' + t.yr + '</span><div><b>' + t.what + '</b><i>' + t.where + '</i></div></li>'; }).join('') + '</ul><p class="fine">Results shown are highlights, as posted on the club\'s Premier Grey 28/29 page.</p>'; }

  P.home = function () {
    var open = D.teams.filter(function (t) { return t.open; });
    return '<section class="hero"><div class="hero__in"><div class="hero__t"><p class="eye eye--lt">' + C.city + ' &middot; Since ' + C.founded + '</p><h1>Attitude.<br>Effort.<br><em>Energy.</em></h1><p class="hero__p">Girls fastpitch, 8U to 18U. Thirteen teams and a national title in 2025.</p><div class="row hero__row"><a class="btn btn--pink" href="tryouts.html">Find a roster spot</a><a class="btn btn--ghost" href="teams.html">Teams</a></div></div><picture class="hero__img"><source media="(min-width:900px)" srcset="img/photos/hero.webp"><img src="img/photos/hero-sq.webp" alt="Three Khaos Premier Grey 28/29 players in black Khaos jerseys with a glove, catcher\'s gear and a bat" width="1024" height="1024" fetchpriority="high"></picture></div></section>' +
      '<section class="facts"><div class="wrap facts__in"><div><b>13</b><span>teams listed for 2026/27</span></div><div><b>8U to 18U</b><span>Futures, Prospects and Premier</span></div><div><b>2025</b><span>Midwest Nationals 16B champions</span></div><div><b>501c3</b><span>locally run non-profit</span></div></div></section>' +
      sec('', '<div class="split"><div>' + hd('2026/27 roster openings', 'Six teams have a spot right now', 'No cattle call tryouts. Text the head coach and set up a private tryout for your player.') + '<ul class="olist">' + open.map(openRow).join('') + '</ul><a class="lnk" href="tryouts.html">All 13 teams and how tryouts work</a></div><div>' + gfx('openings', 'Khaos Athletics roster openings flyer') + '<p class="cap">The club\'s roster openings flyer. Tap to see it full size.</p></div></div>') +
      sec('sec--mist', hd('Teams', 'Thirteen teams, one family', 'From first-year 8U players to a 16A team playing college showcases.', ['teams.html', 'All teams']) + '<div class="tgrid">' + D.teams.slice(0, 6).map(teamCard).join('') + '</div><p class="center"><a class="btn btn--dark" href="teams.html">See all 13 teams</a></p>') +
      sec('sec--dark', '<div class="split"><div>' + pic('img/photos/champs.webp', 960, 460, 'Premier Grey 28/29 after winning the 2025 Midwest Nationals 16B championship', '', 'img/photos/champs.webp') + '<p class="cap">Premier Grey 28/29, 2025 Midwest Nationals 16B national champions.</p></div><div>' + hd('On the field', 'National champions in 2025') + titleList() + '<a class="btn btn--pink" href="schedule.html">Schedule and results</a></div></div>') +
      sec('', hd('For college coaches', 'Premier Grey 28/29, classes of 2028 and 2029', 'Positions, high school, bats and throws for every player, on a page a coach can save.', ['players.html', 'Full players board']) + '<div class="ribbon" tabindex="0" aria-label="Players, swipe sideways">' + D.players.filter(function (p) { return p.img; }).slice(0, 8).map(function (p) { return pcard(p); }).join('') + '</div>') +
      sec('sec--pin', '<div class="split"><div>' + hd('Off season', 'Winter Workouts are back', 'Free for Khaos athletes. $10 a class for everyone else.') + '<ul class="pills">' + D.workout.pillars.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p>Tiered classes for fielding, pitching, catching, speed and agility, plus The Recruiting Project for 8th to 12th graders. New classes open every week.</p><div class="row"><a class="btn btn--pink" href="workouts.html">Pick your classes</a></div></div><div>' + gfx('winter', 'Khaos Softball Winter Workouts flyer') + '</div></div>') +
      sec('', hd('News', 'Around the club', '', ['news.html', 'All news']) + '<div class="ngrid">' + D.news.slice(1, 4).map(newsCard).join('') + '</div>') +
      sec('sec--mist', hd('Proud sponsors', 'Fifty local businesses stand behind these girls', '', ['sponsors.html', 'All sponsors and how to join them']) + '<div class="logos logos--home">' + D.sponsors.filter(function (s) { return s[3]; }).slice(0, 12).map(function (s) { return '<span class="logo"><img src="img/sponsors/s' + ('0' + s[0]).slice(-2) + '.webp" alt="' + esc(s[1]) + '" loading="lazy"></span>'; }).join('') + '</div>') + cta();
  };

  P.teams = function () {
    var groups = [['8U and 10U', ['8U', '10C', '10B']], ['12U', ['12B']], ['14U', ['14C', '14B']], ['16U and 18U', ['16B', '16A', '18B']]];
    return hero('2026/27 season', 'Khaos teams', 'Thirteen teams in three programs: Futures, Prospects and Premier. Tap a team for its roster, coach and openings.') +
      groups.map(function (g, i) { return sec(i % 2 ? 'sec--mist' : '', '<div class="hd"><h2>' + g[0] + '</h2></div><div class="tgrid">' + D.teams.filter(function (t) { return g[1].indexOf(t.age) > -1; }).map(teamCard).join('') + '</div>'); }).join('') +
      sec('sec--dark', '<div class="split"><div>' + pic('img/photos/blue-trio.webp', 1600, 800, 'Three Khaos Premier Blue 2032 players', '', 'img/photos/blue-trio.webp') + '</div><div>' + hd('Coaches', 'Bring a team, build a team') + '<p>Khaos keeps growing. Coaches and independent teams who join get:</p><ul class="ticks">' + D.offers.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><a class="btn btn--pink" href="coaches.html#join">Coach with Khaos</a></div></div>') + cta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], r = rosterOf(t), grey = t.roster === 'players';
    document.title = tname(t) + ' ' + t.age + ' | Khaos Softball Club';
    var hasMeta = r.some(function (x) { return x[2] || x[3]; }), hasNum = r.some(function (x) { return x[1]; });
    var ph = t.askPhone || t.phone;
    var facts = '<dl class="facts2"><div><dt>Head coach</dt><dd>' + esc(t.coach) + '</dd></div>' + (t.staff ? '<div><dt>Coaches</dt><dd>' + t.staff.join(', ') + '</dd></div>' : '') + '<div><dt>Level</dt><dd>' + t.age + '</dd></div><div><dt>Roster</dt><dd>' + esc(t.spots) + '</dd></div><div><dt>Call or text</dt><dd><a href="' + tel(t.phone) + '">' + t.phone + '</a></dd></div></dl>';
    var table = !r.length ? '<div class="empty"><b>Roster forming</b><p>This is a new team for 2026/27. Names go up here as the coach adds them.</p></div>' :
      grey ? '<div class="pgrid">' + D.players.map(function (p) { return pcard(p); }).join('') + '</div>' :
        '<div class="tbl"><table><thead><tr>' + (hasNum ? '<th class="n">#</th>' : '') + '<th>Player</th>' + (hasMeta ? '<th>Class</th><th>Positions</th>' : '') + '</tr></thead><tbody>' + r.map(function (x) { return '<tr>' + (hasNum ? '<td class="n">' + (x[1] || '') + '</td>' : '') + '<td><b>' + esc(x[0]) + '</b></td>' + (hasMeta ? '<td>' + (x[2] || '') + '</td><td>' + (x[3] || '') + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table></div>';
    var side = t.photo === 'champs' ? pic('img/photos/champs.webp', 960, 460, 'Premier Grey 28/29, 2025 Midwest Nationals 16B champions', '', 'img/photos/champs.webp') + '<p class="cap">2025 Midwest Nationals 16B national champions.</p>' :
      t.photo === 'blue-trio' ? pic('img/photos/blue-trio.webp', 1600, 800, 'Three Premier Blue 2032 players', '', 'img/photos/blue-trio.webp') : '<div class="phold"><img src="img/logo.png" alt="" width="720" height="686"><p>Team photo goes here</p></div>';
    return '<section class="ph ph--team"><div class="wrap ph__row">' + plate(t.age, 'plate--xl') + '<div><p class="eye eye--lt"><a href="teams.html">Teams</a> / ' + t.prog + '</p><h1>' + esc(t.name) + '</h1><p class="ph__p">' + tname(t) + ' &middot; Coach ' + esc(t.coach) + '</p>' + openPill(t) + '</div></div></section>' +
      sec('', '<div class="split split--top"><div>' + side + '</div><div>' + facts + (t.note ? '<p class="note">' + esc(t.note) + '</p>' : '') + '<div class="row"><a class="btn btn--pink" href="tryouts.html?t=' + t.id + '">' + (t.open ? 'Ask for a private tryout' : 'Join the interest list') + '</a><a class="btn btn--line" href="' + sms(ph) + '">Text ' + esc((t.askWho || t.coach).split(' ')[0]) + '</a></div>' + (t.yt ? '<p class="fine">Games are streamed on the team\'s <a href="' + t.yt + '" target="_blank" rel="noopener">YouTube channel</a>.</p>' : '') + '</div></div>') +
      sec('sec--mist', hd('2026/27', 'Roster', grey ? 'Tap a player for her recruiting page.' : (hasMeta ? 'Names from the club\'s team page. Class and positions from the team\'s public SportsRecruits roster where posted.' : 'As posted on the club\'s team page.')) + table) +
      (grey ? sec('sec--dark', '<div class="split split--top"><div>' + hd('Results', 'What this team has done') + titleList() + '</div><div>' + pic('img/photos/topgun.webp', 940, 746, 'Runner-up at the 2025 Top Gun Air Capital Showcase, 16U', '', 'img/photos/topgun.webp') + '</div></div>') + sec('', hd('2026', 'Where Grey played this year', 'The team\'s event list as posted on its SportsRecruits page.') + '<ul class="evs">' + D.events.filter(function (e) { return e[0] > '2026'; }).map(function (e) { return evRow(e); }).join('') + '</ul>') :
        sec('', hd('Schedule', '2027 schedule', 'The club\'s team pages have a Fall and a Spring / Summer schedule heading for each team. Dates post here as each coach sets them, with a map link for every field.') + '<ul class="evs">' + D.sampleGames.map(function (e) { return evRow(e, true); }).join('') + '</ul><p class="fine">' + smp() + ' Made-up dates, shown only for the layout.</p>')) + cta();
  };

  P.players = function () {
    var extra = [];
    D.teams.filter(function (t) { return t.hs && t.roster !== 'players'; }).forEach(function (t) { t.roster.forEach(function (x) { if (!extra.some(function (e) { return e.name === x[0]; })) extra.push({ name: x[0], num: x[1], yr: x[2] || '', pos: x[3] || '', team: t }); }); });
    var yrs = [2028, 2029, 2030];
    return hero('For college coaches', 'Players board', 'High school age Khaos players. Premier Grey 28/29 has a full recruiting page for every player. Tap a class to filter.') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All classes</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<h2 class="h2s">Premier Grey 28/29 <span>16A</span></h2><div class="pgrid" id="board">' + D.players.map(function (p) { return pcard(p); }).join('') + '</div>' +
        '<h2 class="h2s">Premier Kroell and Premier Rardin <span>16B and 18B</span></h2><div class="mgrid" id="board2">' + extra.map(function (p) { return '<div class="mc" data-y="' + p.yr + '"><span class="mono mono--sm">' + ini(p.name) + '</span><div><b>' + esc(p.name) + '</b><span>' + (p.yr ? 'Class of ' + p.yr : 'Class to be added') + (p.pos ? ' &middot; ' + p.pos : '') + '</span><i>' + p.team.prog + ' ' + p.team.name + '</i></div></div>'; }).join('') + '</div><p class="fine">Names from the club\'s team pages. Class and positions from each team\'s public SportsRecruits roster where posted. A full page like the Grey players have can be added for any of them.</p>') +
      sec('sec--mist', '<div class="split"><div>' + hd('See the layout', 'A full recruiting page') + '<p>Measurables, a note from the player, her summer schedule and one link to send a coach. This one is filled with made-up numbers so you can see it.</p><a class="btn btn--dark" href="player.html?p=sample">Open the Sample Player</a></div><div>' + hd('Coaches', 'Want to talk about a player?') + '<p>' + C.phoneWho + ', organization director and Premier Grey head coach, is the contact for college coaches.</p><div class="row"><a class="btn btn--pink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">Email the club</a></div></div></div>');
  };

  P.player = function () {
    var id = qs('p'), sample = id === 'sample', p = sample ? D.samplePlayer : (D.players.filter(function (x) { return x.id === id; })[0] || D.players[0]);
    document.title = p.name + ', Class of ' + p.yr + ' | Khaos Softball Club';
    var img = p.img ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.name) + ' in her Khaos uniform">' : '<span class="mono mono--xl">' + ini(p.name) + '</span>';
    var contact = p.yr <= 2028 ? 'The club listed September 1, 2026 as her first date to commit.' : 'Cannot commit until September 1, 2027.';
    var up = D.events.filter(function (e) { return e[0] > '2026-08'; }).reverse();
    return '<section class="ph ph--player"><div class="wrap pp"><div class="pic pp__f" style="aspect-ratio:1/1"' + (p.img ? ' data-full="img/players/' + p.id + '.webp" tabindex="0" role="button" aria-label="Open photo"' : '') + '>' + img + '</div><div class="pp__t"><p class="eye eye--lt"><a href="players.html">Players</a> / Class of ' + p.yr + (sample ? ' ' + smp() : '') + '</p><h1>' + esc(p.name) + '</h1>' + (p.nick ? '<p class="pp__nick">"' + esc(p.nick) + '"</p>' : '') + '<p class="ph__p">#' + p.num + ' &middot; ' + esc(p.pos) + ' &middot; Utility</p><div class="pp__tags"><span class="pill pill--pink">' + (sample ? 'Sample' : 'Uncommitted') + '</span><span class="pill pill--line">Bats / Throws ' + p.bt + '</span></div></div></div></section>' +
      sec('', '<div class="split split--top"><div>' + hd('The basics', sample ? 'Player facts ' + smp() : 'Player facts') + '<dl class="facts2"><div><dt>Class</dt><dd>' + p.yr + '</dd></div><div><dt>Positions</dt><dd>' + esc(p.pos) + ', Utility</dd></div><div><dt>Bats / Throws</dt><dd>' + p.bt + '</dd></div><div><dt>High school</dt><dd>' + esc(p.school) + '</dd></div><div><dt>Hometown</dt><dd>' + esc(p.city) + '</dd></div><div><dt>Team</dt><dd><a href="team.html?t=premier-grey">Khaos Premier Grey 28/29, 16A</a></dd></div><div><dt>Status</dt><dd>' + (sample ? 'Uncommitted' : 'Uncommitted. ' + contact) + '</dd></div></dl>' + (p.sr ? '<a class="btn btn--line" href="https://my.sportsrecruits.com/athlete/' + p.sr + '" target="_blank" rel="noopener">Her SportsRecruits profile</a>' : '') + '</div><div>' +
        (sample ? hd('Measurables', 'The numbers ' + smp()) + '<div class="meas">' + p.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p>' + p.about + '</p>' :
          hd('Measurables', 'Numbers go here') + '<div class="meas meas--empty"><div><b>&nbsp;</b><span>Home to first</span></div><div><b>&nbsp;</b><span>Overhand velo</span></div><div><b>&nbsp;</b><span>Exit velo</span></div><div><b>&nbsp;</b><span>' + (/^C /.test(p.pos) ? 'Pop time' : (/HP/.test(p.pos) ? 'Pitch velo' : 'Infield velo')) + '</span></div></div><p class="fine">Left empty on purpose. The club adds verified numbers, and a short note from the player, when it is ready. <a href="player.html?p=sample">See a filled in sample page.</a></p>') + '</div></div>') +
      sec('sec--mist', '<div class="split split--top"><div>' + hd('Fall 2026', sample ? 'Where to see her ' + smp() : 'Where Grey 28/29 played this fall') + '<ul class="evs evs--sm">' + up.map(function (e) { return evRow(e); }).join('') + '</ul><p class="fine">The team\'s college showcase dates as posted on its SportsRecruits page. The 2027 list goes here when it is set.</p></div><div><form class="form sample-form"><h3>College coach? Ask about ' + esc(p.name.split(' ')[0]) + '</h3>' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="3"></textarea></div><button class="btn btn--pink" type="submit">Send to ' + C.phoneWho + '</button>' + formNote() + '</form></div></div>') +
      sec('', hd('Teammates', 'More from Premier Grey 28/29', '', ['players.html', 'Full players board']) + '<div class="ribbon" tabindex="0" aria-label="Players, swipe sideways">' + D.players.filter(function (x) { return x.id !== p.id && x.img; }).slice(0, 8).map(function (x) { return pcard(x); }).join('') + '</div>');
  };

  P.college = function () {
    return hero('Recruiting', 'College bound', 'Khaos gives its high school age players college recruiting profiles and assistance. Here is how that works today.') +
      sec('', '<div class="split split--top"><div>' + hd('In front of coaches', 'Where Premier Grey played in fall 2026', 'College scrimmages, travel team days and showcase clinics, from the team\'s posted event list.') + '<ul class="evs evs--sm">' + D.events.filter(function (e) { return e[0] > '2026-08'; }).reverse().map(function (e) { return evRow(e); }).join('') + '</ul></div><div>' + hd('In the classroom', 'The Recruiting Project') + '<p>A class inside Winter Workouts for 8th to 12th graders, parents welcome. The December 20 session covered a homework recap and an introduction to SportsRecruits and FieldLevel.</p><a class="btn btn--line" href="workouts.html">Winter Workouts</a><div class="gap"></div>' + hd('Profiles', 'Every Grey player has a page') + '<p>Twelve players in the classes of 2028 and 2029, each with positions, high school, bats and throws.</p><a class="btn btn--pink" href="players.html">Players board</a></div></div>') +
      sec('sec--mist', hd('Commitments', 'The commit wall', 'When a Khaos player commits, her card goes here: photo, name, college and class. Clean cards, never a pile of graphics.') + '<div class="cgrid"><div class="cm"><div class="pic" style="aspect-ratio:4/5"><span class="mono mono--xl">SP</span></div><div class="cm__b"><b>Sample Player ' + smp() + '</b><span>Sample University</span><i>Class of 2028</i></div></div><div class="cm cm--open"><div><b>2028</b><span>The club listed September 1, 2026 as the first commit date for its 2028s. First cards go here.</span></div></div><div class="cm cm--open"><div><b>2029</b><span>Class of 2029 cannot commit until September 1, 2027.</span></div></div></div><p class="fine">No commitments are posted on the club\'s site or its SportsRecruits page as of December 24, 2026, so none are shown.</p>') + cta();
  };

  P.schedule = function () {
    var y26 = D.events.filter(function (e) { return e[0] > '2026'; }), y25 = D.events.filter(function (e) { return e[0] < '2026'; });
    return hero('2026/27', 'Schedule and results', 'What is on now, what the club has won, and where Premier Grey 28/29 has played.') +
      sec('', '<div class="split split--top"><div>' + hd('On now', 'Winter Workouts') + '<ul class="ticks"><li>New weekly classes open to Khaos athletes each Monday at 7:00pm.</li><li>Classes open to the public each Friday at 7:00pm.</li><li>' + C.workoutAddr + '</li></ul><a class="btn btn--pink" href="workouts.html">See the classes</a></div><div>' + hd('Results', 'Titles and top finishes') + titleList() + '</div></div>') +
      sec('sec--mist', hd('Premier Grey 28/29', '2026 events', 'From the team\'s public SportsRecruits event list.') + '<ul class="evs evs--2">' + y26.map(function (e) { return evRow(e); }).join('') + '</ul><h2 class="h2s">2025</h2><ul class="evs evs--2">' + y25.map(function (e) { return evRow(e); }).join('') + '</ul>') +
      sec('', hd('Spring 2027', 'How a team schedule looks', 'Each team page gets its own list like this, with a map link and an add to calendar button.') + '<ul class="evs evs--2">' + D.sampleGames.map(function (e) { return evRow(e, true); }).join('') + '</ul><p class="fine">' + smp() + ' Made-up dates, shown only for the layout. The club has not posted 2027 tournament dates.</p>') + cta();
  };

  P.tryouts = function () {
    var pre = team(qs('t')), names = D.teams.map(function (t) { return t.age + ' ' + t.prog + ' ' + t.name; });
    return hero('2026/27 roster openings', 'Find your team', 'Khaos Softball has openings on multiple teams for the 2026/27 seasons. Each head coach sets up a private tryout, so pick a team and ask.') +
      sec('', '<div class="split split--top"><div>' + hd('Every team', 'Who has a spot') + '<ul class="olist olist--all">' + D.teams.map(function (t) { var ph = t.askPhone || t.phone, who = t.askWho || t.coach; return '<li class="orow' + (t.open ? '' : ' orow--full') + '"><a class="orow__t" href="team.html?t=' + t.id + '">' + plate(t.age, 'plate--sm') + '<span><b>' + t.prog + ' ' + esc(t.name) + '</b><i>' + esc(t.spots) + '</i></span></a>' + (t.open ? '<a class="btn btn--line btn--sm" href="' + sms(ph) + '" aria-label="Text ' + esc(who) + '">Text ' + esc(who.split(' ')[0]) + '</a>' : '') + '</li>'; }).join('') + '</ul><p class="fine">Openings as posted on the club\'s Roster Openings pages on December 24, 2026. The Cantrell 10C team is a Genesis Spring / Summer League team only.</p></div><div><form class="form sample-form" id="tryForm"><h3>Ask for a private tryout</h3>' + select('t_team', 'Team', names, pre ? pre.age + ' ' + pre.prog + ' ' + pre.name : names[4]) + field('t_player', 'Player name', 'text', 'required') + '<div class="two">' + field('t_dob', 'Birth year', 'text', 'inputmode="numeric" maxlength="4" required') + field('t_pos', 'Positions', 'text', 'placeholder="P, SS"') + '</div>' + field('t_parent', 'Parent or guardian', 'text', 'required') + '<div class="two">' + field('t_phone', 'Mobile', 'tel', 'required') + field('t_email', 'Email', 'email') + '</div><button class="btn btn--pink" type="submit">Send to the head coach</button>' + formNote() + '</form></div></div>') +
      sec('sec--mist', '<div class="split"><div>' + hd('What you join', 'What every Khaos team gets') + '<ul class="ticks">' + D.offers.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><a class="lnk" href="register.html">Player fees for 2026/27</a></div><div>' + gfx('weme', 'We over me, a Khaos graphic') + '</div></div>') + cta();
  };

  P.register = function () {
    return hero('2026/27 season', 'Register and fees', 'Khaos is a 501c3 non-profit. Here is what a season costs out of pocket and how families pay.') +
      sec('', '<div class="split split--top"><div>' + hd('Player fees', 'Out of pocket, Fall and Spring') + '<ul class="fees">' + D.fees.map(function (f) { return '<li><div><b>' + f[0] + '</b><span>' + f[2] + '</span></div><em>' + f[1] + '</em></li>'; }).join('') + '</ul><p class="fine">Amounts from the club\'s 2027 Family Payment Portal. The club collects payments through Zeffy, which does not deduct platform or processing fees. Zeffy may ask for an optional contribution at checkout; it is fine to change that to $0.00.</p></div><div><form class="form sample-form"><h3>Register a player</h3>' + field('r_player', 'Player name', 'text', 'required') + '<div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', D.teams.map(function (t) { return t.age + ' ' + t.prog + ' ' + t.name; })) + '</div><div class="two">' + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number wanted', 'text', 'maxlength="2" inputmode="numeric"') + '</div>' + field('r_parent', 'Parent or guardian', 'text', 'required') + '<div class="two">' + field('r_phone', 'Mobile', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div><div class="fld"><span class="lbl">How will you pay?</span><div class="seg" role="radiogroup" aria-label="Payment plan"><label><input type="radio" name="r_plan" checked><span>Two payments of $250</span></label><label><input type="radio" name="r_plan"><span>$500 in full</span></label><label><input type="radio" name="r_plan"><span>Manual plan</span></label></div></div><button class="btn btn--pink" type="submit">Finish registration</button>' + formNote() + '<p class="fine">No payment is taken on this sample and there are no card fields. The club collects fees through its own payment portal.</p></form></div></div>') +
      sec('sec--mist', '<div class="split"><div>' + pic('img/photos/uniform.webp', 1520, 760, 'The Khaos pink pinstripe jersey, front, back and sides', '', 'img/photos/uniform.webp') + '</div><div>' + hd('Uniforms', 'Great uniform options') + '<p>Pink pinstripes, black, white and grey. The jersey graphic is the club\'s own.</p><a class="btn btn--line" href="sponsors.html">Sponsors help keep fees down</a></div></div>') + cta();
  };

  P.workouts = function () {
    var W = D.workout;
    return '<section class="ph ph--wk"><div class="wrap split"><div><p class="eye eye--lt">Off season training</p><h1>Winter Workouts</h1><p class="ph__p">Free for Khaos athletes. $10 a class for everyone else. Tiered classes so every player works at her level.</p><div class="row"><a class="btn btn--pink" href="#signup">Pick your classes</a></div></div><div>' + gfx('winter', 'Khaos Softball Winter Workouts flyer') + '</div></div></section>' +
      '<section class="facts facts--pink"><div class="wrap facts__in">' + W.pillars.map(function (x, i) { return '<div><b>0' + (i + 1) + '</b><span>' + x + '</span></div>'; }).join('') + '</div></section>' +
      sec('', '<div class="split split--top"><div>' + hd('How it works', 'The details') + '<ol class="steps">' + W.rules.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div><div>' + hd('Where', 'West Irving Street') + '<p class="addr">' + C.workoutAddr + '</p><a class="btn btn--line" href="https://www.google.com/maps/search/?api=1&query=6501+W+Irving+St+Wichita+KS+67209" target="_blank" rel="noopener">Open in Maps</a><div class="gap"></div>' + hd('8th to 12th grade', 'The Recruiting Project') + '<p>A classroom hour on how recruiting works, with homework. Parents welcome.</p></div></div>') +
      sec('sec--pin', hd('Sign up', 'Pick your classes', 'This is the class list the club posted for Week 5, December 20. A new list opens each week.') +
        '<form class="wk sample-form" id="wkForm" data-done="You are on the list. Sample site: nothing was sent and no spot was held."><div class="wk__step"><b>1</b><span>Is your player on a Khaos team?</span></div><div class="seg seg--dk" role="radiogroup" aria-label="Khaos athlete"><label><input type="radio" name="w_k" value="1" checked><span>Yes, Khaos athlete</span></label><label><input type="radio" name="w_k" value="0"><span>No, not yet</span></label></div>' +
        '<div class="wk__step"><b>2</b><span>Her tier</span></div><div class="seg seg--dk seg--wrap" role="radiogroup" aria-label="Tier">' + W.tiers.map(function (t, i) { return '<label><input type="radio" name="w_t" value="' + t[0] + '"' + (i === 0 ? ' checked' : '') + '><span>' + t[1] + '</span></label>'; }).join('') + '</div><p class="wk__hint">Not sure of her tier? Ask her head coach.</p>' +
        '<div class="wk__step"><b>3</b><span>Tap the classes she wants</span></div><div class="wk__list">' + W.classes.map(function (c) { return '<label class="wc" data-for="' + c.for.join(' ') + '"><input type="checkbox" name="w_c" value="' + c.id + '" data-pitch="' + (/^Pitching/.test(c.n) ? 1 : 0) + '"><span class="wc__tick" aria-hidden="true"></span><span class="wc__b"><i>' + c.t + '</i><b>' + c.n + '</b><span>' + c.d + '</span></span><span class="wc__tag">' + c.tag + '</span></label>'; }).join('') + '</div>' +
        '<div class="wk__sum" aria-live="polite"><div><b id="wkCount">No classes picked</b><span id="wkNote">Tap a class above.</span></div><em id="wkTotal">$0</em></div>' +
        '<div class="wk__step"><b>4</b><span>Player and parent</span></div><div class="two">' + field('w_player', 'Player name', 'text', 'required') + field('w_age', 'Age or grade', 'text', 'required') + '</div><div class="two">' + field('w_parent', 'Parent or guardian', 'text', 'required') + field('w_phone', 'Mobile', 'tel', 'required') + '</div>' + field('w_email', 'Email', 'email') + '<button class="btn btn--pink" type="submit">Save my spots</button><p class="form__note">Sample form. Nothing you type here is sent or saved anywhere. The $10 class price for non-Khaos athletes and free classes for Khaos athletes are the club\'s posted prices.</p></form>', 'signup') +
      sec('', '<div class="split"><div>' + gfx('flashsale', 'Khaos Athletics pop-up flash sale flyer for winter workout gear') + '</div><div>' + hd('Gear', 'Winter workout gear') + '<p>Dryfit tees and dryfit hoodies went on a pop-up flash sale December 1 to 9, with pickup before Christmas. The next sale gets posted in News.</p><a class="lnk" href="news.html">Club news</a></div></div>') + cta();
  };

  P.coaches = function () {
    var seen = {}, list = [];
    D.teams.forEach(function (t) { if (!seen[t.coach]) { seen[t.coach] = { name: t.coach, phone: t.phone, teams: [] }; list.push(seen[t.coach]); } seen[t.coach].teams.push(t); });
    function card(c) {
      var im = D.coachImg[c.name];
      return '<article class="sc" id="' + c.name.toLowerCase().replace(/[^a-z]+/g, '-') + '"><div class="sc__f">' + (im ? '<div class="pic" style="aspect-ratio:4/5"><img src="img/coaches/' + im + '.webp" alt="' + esc(c.name) + '" loading="lazy"></div>' : plate(ini(c.name), 'plate--av')) + '</div><div class="sc__b"><h3>' + esc(c.name) + '</h3><p class="sc__r">Head coach, ' + c.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.age + ' ' + t.prog + ' ' + t.name + '</a>'; }).join(' and ') + '</p>' + (D.coachNotes[c.name] ? '<p>' + D.coachNotes[c.name] + '</p>' : '') + '<div class="row"><a class="btn btn--line btn--sm" href="' + tel(c.phone) + '">' + c.phone + '</a><a class="btn btn--line btn--sm" href="' + sms(c.phone) + '">Text</a></div></div></article>';
    }
    return hero('Staff', 'Extraordinary coaching', 'Twelve head coaches lead thirteen teams. Their numbers are here because the club wants you to call.') +
      sec('', '<div class="sgrid">' + list.map(card).join('') + '</div>') +
      sec('sec--mist', hd('Premier Grey 28/29', 'Assistant coaches') + '<div class="sgrid">' + D.staffExtra.map(function (s) { return '<article class="sc"><div class="sc__f">' + (s.img ? '<div class="pic" style="aspect-ratio:4/5"><img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></div>' : plate(ini(s.name), 'plate--av')) + '</div><div class="sc__b"><h3>' + esc(s.name) + '</h3><p class="sc__r">' + s.role + '</p>' + (s.bio ? '<p>' + s.bio + '</p>' : '') + '</div></article>'; }).join('') + '</div>') +
      sec('sec--dark', '<div class="split split--top"><div>' + hd('Coaching recruitment', 'We are looking for coaches', 'Bring a team, build a team. Either way, let\'s talk. 8U, 10U, 12U, 14U, 16U and 18U.') + '<ul class="ticks">' + D.offers.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p><b>Satellite teams:</b> keep your local independence and gain an organization that stands behind you.</p><div class="pair">' + gfx('coaches-wanted', 'Khaos coaching recruitment flyer') + gfx('satellite', 'Khaos satellite teams flyer') + '</div></div><div><form class="form form--dk sample-form"><h3>Interested in coaching a Khaos team?</h3>' + field('k_name', 'Your name', 'text', 'required') + '<div class="two">' + field('k_phone', 'Mobile', 'tel', 'required') + select('k_age', 'Age group', ['8U', '10U', '12U', '14U', '16U', '18U']) + '</div>' + select('k_how', 'I want to', ['Bring my current team', 'Build a new team', 'Join as a satellite team', 'Help as an assistant']) + '<div class="fld"><label for="k_msg">Tell us about your team</label><textarea id="k_msg" rows="3"></textarea></div><button class="btn btn--pink" type="submit">Send interest form</button>' + formNote() + '</form></div></div>', 'join') + cta();
  };

  P.about = function () {
    return hero('Since ' + C.founded, 'About Khaos', 'Developing female athletes through attitude, effort and energy.') +
      sec('', '<div class="split split--top"><div>' + hd('Our story', 'Locally run, non-profit, rooted in the basics') + D.about.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div>' + pic('img/photos/hero-sq.webp', 1, 1, 'Three Khaos Premier Grey 28/29 players', '', 'img/photos/hero-sq.webp', '50% 0') + '</div></div>') +
      '<section class="aee"><div class="wrap aee__in"><span>Attitude</span><i aria-hidden="true"></i><span>Effort</span><i aria-hidden="true"></i><span>Energy</span></div></section>' +
      sec('sec--mist', '<div class="split split--top"><div>' + hd('Why it matters', 'Girls who play') + '<p>' + D.why + '</p></div><div>' + hd('What you get', 'Inside the organization') + '<ul class="ticks">' + D.offers.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--dark', '<div class="split split--top"><div>' + hd('On the field', 'Titles and top finishes') + titleList() + '</div><div>' + pic('img/photos/champs.webp', 960, 460, 'Premier Grey 28/29, 2025 Midwest Nationals 16B champions', '', 'img/photos/champs.webp') + '<div class="gap"></div>' + pic('img/photos/topgun.webp', 940, 746, 'Runner-up at the 2025 Top Gun Air Capital Showcase', '', 'img/photos/topgun.webp') + '</div></div>') +
      sec('', '<div class="split split--top"><div>' + hd('2025/2026', 'Diamond Leadership Team', 'Two players from every team, as posted by the club.') + '<ul class="lead">' + D.leadership.map(function (l) { return '<li><b>' + l[0] + '</b><span>' + l[1] + '</span></li>'; }).join('') + '</ul></div><div>' + hd('Every year', 'Dirt 2 Diamonds Banquet') + '<p>The annual organizational formal banquet, with a keynote speaker, a guest M.C., a DJ and a pop-up shop.</p>' + gfx('banq-henning', 'Dirt 2 Diamonds Banquet keynote speaker graphic') + '<a class="lnk" href="news.html">More in News</a></div></div>') + cta();
  };

  P.sponsors = function () {
    return hero('Proud sponsors', 'The businesses behind Khaos', 'Fifty local sponsors are listed on the club\'s site. Khaos Athletics is a 501c3, so sponsorships come with a tax deductible donation letter.') +
      sec('', '<div class="logos">' + D.sponsors.map(function (s) { var inner = s[3] ? '<img src="img/sponsors/s' + ('0' + s[0]).slice(-2) + '.webp" alt="' + esc(s[1]) + '" loading="lazy">' : '<b>' + esc(s[1]) + '</b>'; return s[2] ? '<a class="logo" href="' + s[2] + '" target="_blank" rel="noopener" title="' + esc(s[1]) + '">' + inner + '</a>' : '<span class="logo" title="' + esc(s[1]) + '">' + inner + '</span>'; }).join('') + '</div>') +
      sec('sec--mist', '<div class="split split--top"><div>' + hd('2026 / 2027', 'Sponsorship levels') + '<ul class="fees fees--tier">' + D.sponsorTiers.map(function (f) { return '<li><div><b>' + f[0] + '</b><span>' + f[2] + '</span></div><em>' + f[1] + '</em></li>'; }).join('') + '</ul><p class="fine">Levels and prices from the club\'s 2027 Sponsorship Portal.</p></div><div>' + gfx('sponsor', 'Khaos Athletics sponsorship opportunities flyer') + '<form class="form sample-form"><h3>Become a sponsor</h3>' + field('s_biz', 'Business name', 'text', 'required') + field('s_name', 'Your name', 'text', 'required') + '<div class="two">' + field('s_phone', 'Phone', 'tel', 'required') + select('s_tier', 'Level', D.sponsorTiers.map(function (t) { return t[0] + ', ' + t[1]; })) + '</div><button class="btn btn--pink" type="submit">Send</button>' + formNote() + '</form></div></div>') + cta();
  };

  P.photos = function () {
    var port = D.players.filter(function (p) { return p.img; });
    return hero('Gallery', 'Photos', 'The club\'s own photos. Tap any picture to open it.') +
      sec('', '<div class="gal">' + D.photos.map(function (g) { return '<figure class="' + (g[1] / g[2] > 1.6 ? 'gal__w' : '') + '">' + pic('img/photos/' + g[0] + '.webp', g[1], g[2], g[3], '', 'img/photos/' + g[0] + '.webp') + '<figcaption>' + g[3] + '</figcaption></figure>'; }).join('') + '</div>') +
      sec('sec--mist', hd('Premier Grey 28/29', 'Media day', 'Portraits from the club\'s 16A team page.') + '<div class="pgrid pgrid--ph">' + port.map(function (p) { return '<figure>' + pic('img/players/' + p.id + '.webp', 1, 1, p.name, '', 'img/players/' + p.id + '.webp') + '<figcaption>' + esc(p.name) + ', ' + p.yr + '</figcaption></figure>'; }).join('') + '</div>') + cta();
  };

  P.news = function () {
    return hero('Club news', 'News', 'Workouts, openings, staff and the banquet.') +
      sec('', '<div class="ngrid ngrid--all">' + D.news.map(newsCard).join('') + '</div>') + cta();
  };

  P.contact = function () {
    var seen = {};
    return hero('Get in touch', 'Contact Khaos', 'A real person answers. Call, text or email, or use the form.') +
      sec('', '<div class="split split--top"><div><div class="cbtns"><a class="cbtn" href="' + tel(C.phone) + '"><span>Call ' + C.phoneWho + '</span><b>' + C.phone + '</b></a><a class="cbtn" href="' + sms(C.phone) + '"><span>Text ' + C.phoneWho + '</span><b>' + C.phone + '</b></a><a class="cbtn" href="mailto:' + C.email + '"><span>Email the club</span><b>' + C.email + '</b></a><a class="cbtn" href="' + C.facebook + '" target="_blank" rel="noopener"><span>Facebook</span><b>Khaos Softball Club</b></a></div><p class="fine">' + C.phoneWho + ' founded Khaos and is the organization director. The number and email are the ones printed on the club\'s Coaches page.</p></div><div><form class="form sample-form"><h3>Send a message</h3>' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_phone', 'Mobile', 'tel') + field('m_email', 'Email', 'email', 'required') + '</div>' + select('m_about', 'About', ['Roster openings', 'Winter Workouts', 'Coaching with Khaos', 'Sponsorship', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="4" required></textarea></div><button class="btn btn--pink" type="submit">Send message</button>' + formNote() + '</form></div></div>') +
      sec('sec--mist', hd('Head coaches', 'Go straight to the coach') + '<ul class="dir">' + D.teams.map(function (t) { return '<li><a href="team.html?t=' + t.id + '">' + plate(t.age, 'plate--sm') + '<span><b>' + t.prog + ' ' + esc(t.name) + '</b><i>' + esc(t.coach) + '</i></span></a><a class="dir__p" href="' + tel(t.phone) + '">' + t.phone + '</a></li>'; }).join('') + '</ul>') +
      sec('', '<div class="split"><div>' + hd('Winter Workouts', 'Where we train') + '<p class="addr">' + C.workoutAddr + '</p><a class="btn btn--line" href="https://www.google.com/maps/search/?api=1&query=6501+W+Irving+St+Wichita+KS+67209" target="_blank" rel="noopener">Open in Maps</a></div><div>' + hd('Reviews', 'Had a good season?') + '<p>The club asks families to leave a Google review.</p><a class="btn btn--line" href="' + C.review + '" target="_blank" rel="noopener">Review Khaos on Google</a></div></div>');
  };

  /* render */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Image viewer"><button class="lb__x" id="lbx" aria-label="Close">Close</button><img id="lbi" alt=""></div>';

  /* menu */
  var mb = document.getElementById('mb'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi');
  function openLb(src, alt) { lbi.src = src; lbi.alt = alt || ''; lb.hidden = false; document.documentElement.classList.add('noscroll'); document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { e.preventDefault(); var im = t.querySelector('img'); openLb(t.getAttribute('data-full'), im ? im.alt : t.textContent); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* sample forms: nothing is sent */
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('.sample-form'); if (!f) return; e.preventDefault();
    var done = document.createElement('div'); done.className = 'done' + (f.closest('.sec--pin,.sec--dark') ? ' done--dk' : ''); done.setAttribute('role', 'status');
    done.innerHTML = '<span class="plate plate--sm"><b>OK</b></span><h3>Thanks. That is how it would work.</h3><p>' + (f.getAttribute('data-done') || 'This is a sample site, so nothing was sent and nothing was saved.') + '</p>';
    f.replaceWith(done); done.scrollIntoView({ block: 'center' });
  });

  /* class filter chips */
  var chips = document.getElementById('chips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return; var y = b.getAttribute('data-y');
    chips.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
    document.querySelectorAll('#board [data-y], #board2 [data-y]').forEach(function (c) { c.hidden = !!y && c.getAttribute('data-y') !== y; });
  });

  /* winter workout sign up */
  var wk = document.getElementById('wkForm');
  if (wk) {
    var upd = function () {
      var khaos = wk.querySelector('[name=w_k]:checked').value === '1', tier = wk.querySelector('[name=w_t]:checked').value, n = 0, pitch = false;
      wk.querySelectorAll('.wc').forEach(function (l) {
        var ok = tier === 'all' || l.getAttribute('data-for').split(' ').indexOf(tier) > -1, cb = l.querySelector('input');
        l.classList.toggle('wc--off', !ok); cb.disabled = !ok; if (!ok) cb.checked = false;
        l.classList.toggle('wc--on', cb.checked); if (cb.checked) { n++; if (cb.getAttribute('data-pitch') === '1') pitch = true; }
      });
      document.getElementById('wkCount').textContent = n ? n + (n === 1 ? ' class' : ' classes') + ' picked' : 'No classes picked';
      document.getElementById('wkTotal').textContent = khaos ? 'Free' : '$' + n * 10;
      document.getElementById('wkNote').textContent = !n ? 'Tap a class above.' : (khaos ? 'No additional cost for Khaos athletes.' : '$10 per class, paid by cash, check, CashApp or Venmo.') + (pitch ? ' Pitchers bring their own catcher.' : '');
    };
    wk.addEventListener('change', upd); upd();
  }
})();
