/* South Shore Chaos sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SSC, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var P = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + ' ' + d.getFullYear() + '</i></div>'; }
  function nice(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { var a = n.replace(/^Coach(es)? /, '').split(/[ \/]+/).filter(function (x) { return /^[A-Za-z]/.test(x) && x !== 'and'; }); return (a[0] ? a[0][0] : '') + (a.length > 1 ? a[a.length - 1][0] : ''); }
  function g(id) { return D.gallery.filter(function (x) { return x[0] === id; })[0]; }
  function pic(id, cls, ratio, pos) {
    var x = g(id), r = ratio || (x[1] + '/' + x[2]);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '" data-full="img/photos/' + id + '.webp" data-cap="' + esc(x[3]) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(x[3]) + '"><img src="img/photos/' + id + '.webp" alt="' + esc(x[3]) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function gfx(path, w, h, alt, contain) { return '<div class="pic' + (contain ? ' pic--contain' : '') + '" style="aspect-ratio:' + w + '/' + h + '" data-full="img/' + path + '.webp" data-cap="' + esc(alt) + '" tabindex="0" role="button" aria-label="Open image: ' + esc(alt) + '"><img src="img/' + path + '.webp" alt="' + esc(alt) + '" loading="lazy"></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function isWin(r) { return /champ|1st place/i.test(r || ''); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, link) { return '<div class="hd2"><div>' + eyebrow(eb) + '<h2>' + h + '</h2></div>' + (link || '') + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere.</p>'; }
  function face(img, name, dir) { return img ? '<img src="img/' + (dir || 'staff') + '/' + img + '.webp" alt="' + esc(name) + '">' : '<span class="ini" aria-hidden="true">' + esc(ini(name)) + '</span>'; }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['alumni.html', 'Alumni'], ['training.html', 'Training'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos']];
  var MORE = [['players.html', 'Players board'], ['tournament.html', 'Our tournament'], ['facility.html', 'Fields and cages'], ['news.html', 'News'], ['about.html', 'About Chaos'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="South Shore Chaos home"><img src="img/logo.png" alt="South Shore Chaos Softball, est. 2014" width="1074" height="707"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Questions? Call Jason: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<div class="dots dots--ink" aria-hidden="true"></div><footer class="ft"><div class="wrap">' +
      '<div class="ft__row"><img class="ft__logo" src="img/logo.png" alt="South Shore Chaos" width="1074" height="707" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']]).concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__c"><a href="mailto:' + C.email + '">' + C.email + '</a> &nbsp; <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div>' +
      '<p class="ft__note">Sample site built for South Shore Chaos by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function ph(title, sub, crumb) {
    return '<section class="ph"><div class="wrap"><p class="crumb">' + (crumb || 'South Shore Chaos') + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section><div class="dots dots--ink" aria-hidden="true"></div>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap"><div><h2>Come find out what makes Chaos different</h2><p>Tryouts run in mid July at the West Bridgewater fields. Sign up once and we will send your age group\'s night.</p></div><a class="btn btn--ink" href="tryouts.html">Tryout sign up</a></div></section>';
  }

  function teamCard(t) {
    var n = t.roster.length, bits = [t.head.indexOf('Coach') === 0 ? t.head : 'Coach ' + t.head];
    if (n) bits.push(n + ' players posted');
    return '<a class="tcard" href="team.html?t=' + t.id + '"><span class="tcard__age">' + t.age + '</span><div><h4>' + esc(t.name.replace(/^\d+U /, '')) + '</h4><p>' + esc(bits.join(' · ')) + '</p></div><span class="tcard__go" aria-hidden="true"></span></a>';
  }
  function teamsByAge(compact) {
    var ages = []; D.teams.forEach(function (t) { var k = +t.age.replace('U', '') <= 10 ? '8U and 10U' : +t.age.replace('U', '') <= 12 ? '11U and 12U' : +t.age.replace('U', '') <= 14 ? '13U and 14U' : '16U and 18U'; var grp = ages.filter(function (a) { return a.k === k; })[0]; if (!grp) { grp = { k: k, ts: [] }; ages.push(grp); } grp.ts.push(t); });
    return ages.map(function (a) { return '<div class="agegrp"><h3>' + a.k + '</h3><div class="tgrid' + (compact ? ' tgrid--c' : '') + '">' + a.ts.map(compact ? function (t) { return '<a class="tcard" href="team.html?t=' + t.id + '"><span class="tcard__age">' + t.age + '</span><div><h4>' + esc(t.name.replace(/^\d+U /, '')).replace('/', '/<wbr>') + '</h4></div></a>'; } : teamCard).join('') + '</div></div>'; }).join('');
  }
  function evRow(e, showTeam) {
    var res = e[3] ? '<span class="res' + (isWin(e[3]) ? ' res--w' : '') + '">' + esc(e[3]) + '</span>' : '';
    return '<div class="ev">' + tile(e[0]) + '<div><h3>' + esc(e[1]) + '</h3><p>' + [e[2], showTeam ? e.teams : ''].filter(Boolean).map(esc).join(' · ') + '</p>' + res + '</div></div>';
  }
  function allEvents() {
    var out = []; D.teams.forEach(function (t) { t.sched.forEach(function (e) { out.push({ 0: e[0], 1: e[1], 2: e[2], 3: e[3], team: t }); }); });
    return out.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  }
  function seasonWins() { return allEvents().filter(function (e) { return isWin(e[3]); }); }
  function upcoming() {
    var t0 = today(), m = {}, list = [];
    allEvents().forEach(function (e) { if (dt(e[0]) < t0) return; var k = e[0] + '|' + e[1].toLowerCase().replace(/[^a-z]/g, ''); if (!m[k]) { m[k] = { 0: e[0], 1: e[1], 2: e[2], names: [] }; list.push(m[k]); } m[k].names.push(e.team.name); });
    list.forEach(function (x) { x.teams = x.names.join(', '); });
    return list;
  }
  function alumCard(a, extra) {
    return '<div class="pcard"><div class="pcard__ph">' + face(a.img, a.n, 'alumni') + '</div><div class="pcard__b"><h4>' + esc(a.n) + '</h4><p>' + esc(a.c) + '</p><p>' + (extra || ('Class of ' + a.y + (a.pos ? ' · ' + esc(a.pos) : ''))) + '</p>' + (a.d ? '<span class="tag tag--ink">' + a.d + '</span>' : '') + '</div></div>';
  }
  function priceRows(list) { return list.map(function (l) { return '<div class="price"><b>' + esc(l.name) + (l.sample ? smp('Sample price') : '') + '</b><em>$' + l.price + '</em><span>' + esc(l.per) + (l.note ? ' · ' + esc(l.note) : '') + '</span></div>'; }).join(''); }
  function leaderCard(s) {
    return '<div class="leadc"><div class="leadc__ph">' + face(s.img, s.name) + '</div><div><h3>' + esc(s.name) + '</h3><p class="leadc__r">' + esc(s.role) + '</p>' + (s.email ? '<p><a href="mailto:' + s.email + '">' + s.email + '</a>' + (s.phone ? '<br><a href="' + tel(s.phone) + '">' + s.phone + '</a>' : '') + '</p>' : '') + '</div><div class="leadc__bio">' + s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div></div>';
  }
  function newsItem(n, h) { return '<article class="nw"><div class="nw__m"><span class="tag' + (n.tag === 'Results' ? '' : ' tag--ink') + '">' + n.tag + '</span><span>' + nice(n.date) + '</span></div><' + h + '>' + esc(n.title) + '</' + h + '><p>' + esc(n.text) + '</p></article>'; }
  function faqList(list) { return '<div class="faq">' + list.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>'; }
  function collegeCount() { return D.alumni.length + D.class2026.length + D.formerCommits.length; }

  /* ---------- pages ---------- */
  P.home = function () {
    var wins = seasonWins(), up = upcoming().slice(0, 4), feat = D.alumni.filter(function (a) { return a.img; }).slice(0, 6);
    return '<section class="hero"><div class="hero__in">' +
      '<div class="hero__pic"><img src="img/photos/celebrate.webp" alt="South Shore Chaos players celebrate at home plate" width="1400" height="787" fetchpriority="high"></div>' +
      '<div class="hero__txt">' + eyebrow('Girls travel softball · Est. 2014') + '<h1>South Shore <em>Chaos</em></h1>' +
      '<p class="hero__sub">Sixteen teams from 8U to 18U on the South Shore of Massachusetts. One big family that pushes each other to the next level.</p>' +
      '<div class="hero__btns"><a class="btn" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="teams.html">Our 16 teams</a></div></div>' +
      '</div></section>' +
      '<div class="motto"><div class="wrap"><b>' + C.motto + '</b><span>The Chaos motto, every practice and every game.</span></div></div>' +
      sec('sec--mist', '<div class="facts">' +
        '<div class="fact"><b>2014</b><span>Year Chaos started</span><i>Jason Connors, founder and owner</i></div>' +
        '<div class="fact"><b>' + D.teams.length + '</b><span>Teams for ' + C.season + '</span><i>8U Futures through 18U Showcase</i></div>' +
        '<div class="fact"><b>' + wins.length + '</b><span>Tournament titles this fall</span><i>From the results posted on team schedules</i></div>' +
        '<div class="fact"><b>' + collegeCount() + '</b><span>Players on the college list</span><i>Alumni and commits, as the club lists them</i></div>' +
        '</div>') +
      sec('dk', hd2('Fall 2026', 'Champions so far', 'Results the coaches have posted for this season.', '<a class="lnk" href="schedule.html">Full schedule</a>') +
        '<div class="wins">' + wins.map(function (e) { var r = e[3].split(',')[0]; return '<a class="win" href="team.html?t=' + e.team.id + '"><div class="win__r">' + (/^\d/.test(r) ? esc(r) : 'Won') + '<small>' + MON[dt(e[0]).getMonth()] + ' ' + dt(e[0]).getDate() + '</small></div><div><h3>' + esc(e.team.name) + '</h3><p>' + esc(e[1]) + (e[2] ? ', ' + esc(e[2]) : '') + '</p></div></a>'; }).join('') + '</div>') +
      sec('', hd2('2026-27', 'Find your team', 'Futures teams for the youngest players, club teams at every age, and elite, platinum, premier and showcase teams for players who want more.', '<a class="lnk" href="teams.html">All teams</a>') + teamsByAge(true)) +
      sec('sec--mist', '<div class="split split--wide"><div>' + pic('program-bleachers') + '<p class="cap">The Chaos program together at the field.</p></div><div>' + eyebrow('Why Chaos') + '<h2 style="font-size:clamp(28px,7.6vw,44px);margin-bottom:16px">It is not just about wins</h2><p>It is about the experience, development and family. Players already in the program can try out for a new team or stay with their group if it is sticking together.</p><ul class="ticks"><li>Developmental teams at most ages to help girls grow into their potential</li><li>Regional teams built to compete across New England</li><li>Showcase teams with recruiting support and college coach contact</li><li>Big Sister Little Sister day, the holiday parade, comedy night, a Red Sox outing and program trips</li></ul><a class="lnk" href="about.html">About the club</a></div></div>') +
      sec('', hd2('Next level', 'Chaos players in college', D.alumni.length + ' alumni on college rosters, ' + D.class2026.length + ' more from the class of 2026, and two Division I commits in the class of 2027.', '<a class="lnk" href="alumni.html">All alumni</a>') +
        '<div class="ppl ppl--6">' + feat.map(function (a) { return alumCard(a); }).join('') + '</div>') +
      sec('dk', '<div class="split"><div>' + eyebrow('South Shore Velocity') + '<h2 style="font-size:clamp(30px,8.4vw,50px);margin-bottom:14px">Hitting and fielding lessons with Jason</h2><p>Jason teaches full time out of the indoor cages at 131 Centre Ave in Abington. Private, partner and small group lessons, cage rentals and summer pop up camps. Open to the public, baseball and softball.</p><div class="hero__btns"><a class="btn" href="training.html">Book a lesson</a><a class="btn btn--line" href="facility.html">See the cages</a></div></div>' +
        '<div class="stack">' + D.lessons.slice(1, 5).map(function (l) { return '<div class="win" style="grid-template-columns:1fr auto"><div><h3>' + esc(l.name) + '</h3><p>' + esc(l.per) + '</p></div><div class="win__r" style="text-align:right;min-width:0">$' + l.price + '</div></div>'; }).join('') + '</div></div>') +
      sec('', hd2('Coming up', 'Next on the calendar', '', '<a class="lnk" href="schedule.html">Every team</a>') + '<div class="evs evs--2">' + up.map(function (e) { return evRow(e, true); }).join('') + '</div>') +
      sec('sec--mist', hd2('Chaos family', 'From the club albums', '', '<a class="lnk" href="photos.html">All ' + D.gallery.length + ' photos</a>') + '<div class="pgrid">' + pic('slide-home', '', '16/9') + pic('pink-team-a', '', '16/9') + pic('t-flyhigh-18u', '', '16/9', '50% 30%') + pic('program-trip', '', '16/9') + pic('t-meltdown-14u', '', '16/9', '50% 30%') + '</div>') +
      sec('', '<div class="split"><div>' + hd2('Who runs it', 'Jason and Kayla Connors') + '<div class="ppl ppl--sq" style="grid-template-columns:1fr 1fr">' + D.leaders.slice(0, 2).map(function (s) { return '<a class="pcard" href="coaches.html"><div class="pcard__ph">' + face(s.img, s.name) + '</div><div class="pcard__b"><h4>' + s.name + '</h4><p>' + s.role + '</p></div></a>'; }).join('') + '</div></div><div>' + hd2('News', 'Around the program', '', '<a class="lnk" href="news.html">All news</a>') + D.news.slice(0, 3).map(function (n) { return newsItem(n, 'h3'); }).join('') + '</div></div>') +
      tryCta();
  };

  P.teams = function () {
    return ph('Teams', 'All ' + D.teams.length + ' Chaos teams for ' + C.season + ', exactly as the club lists them. Tap a team for its coaches, roster and tournament schedule.') +
      sec('', teamsByAge()) +
      sec('sec--mist', hd2('How teams are built', 'Four levels, one program') + '<div class="cards cards--2">' + D.levels.map(function (l) { return '<div class="card"><h3>' + l[0] + '</h3><p>' + l[1] + '</p></div>'; }).join('') + '</div>') +
      sec('', '<div class="split split--wide"><div>' + pic('program-trip') + '</div><div>' + eyebrow('Also in green') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Chaos 18+</h2><p>Kayla Connors organizes, coaches and plays for the Chaos 18+ fastpitch team, with summer 2026 events in Somerset and Swansea on its schedule.</p></div></div>') + tryCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], hs = /16U|18U/.test(t.age), played = t.sched.filter(function (e) { return e[3]; }), next = t.sched.filter(function (e) { return !e[3]; });
    var headName = t.head, src = t.headNote ? '<i> (per the club ' + t.headNote + ')</i>' : '';
    document.title = t.name + ' | South Shore Chaos';
    return ph(esc(t.name), t.level + ' team · ' + C.season + ' season', '<a href="teams.html">Teams</a> / ' + t.age) +
      (t.photo ? sec('sec--mist', gfx('gfx/' + t.photo, 940, 313, '2025-26 team banner by Kaycon Photography, the club\'s official photographer') + '<p class="cap">2025-26 team banner from the club\'s Kaycon Photography page.</p>') : '') +
      sec('', '<div class="split"><div>' + hd2('Roster', t.roster.length ? t.roster.length + ' players' : 'Roster') +
        (t.roster.length ? '<ul class="rost">' + t.roster.map(function (p) { var inner = hs ? '<a href="player.html?p=' + slug(p[1]) + '">' + esc(p[1]) + '</a>' : esc(p[1]); return '<li><b>' + (p[0] !== '' ? '#' + esc(p[0]) : '') + '</b><span>' + inner + '</span>' + (hs ? '<i>Profile</i>' : '') + '</li>'; }).join('') + '</ul><p class="cap">Names and numbers as posted on the club\'s team page. Grad year, positions and a photo can sit on every line once a coach adds them.</p>' :
          '<div class="empty"><b>Roster not posted yet</b>The club has not published this team\'s roster. This page is ready for it: number, name, grad year and positions, with a recruiting page for each high school age player.</div>') +
        '</div><div>' + hd2('Staff', 'Coaches') +
        '<div class="leadc" style="grid-template-columns:96px 1fr"><div class="leadc__ph">' + face(t.headImg, headName) + '</div><div><h3>' + esc(headName) + '</h3><p class="leadc__r">Head coach' + src + '</p>' + (t.staff.length ? '<p>' + t.staff.map(esc).join('<br>') + '</p>' : '') + '</div></div>' +
        (played.length ? '<div style="margin-top:28px">' + hd2('Results', 'This season so far') + '<div class="evs">' + played.map(function (e) { return evRow(e); }).join('') + '</div></div>' : '') +
        '</div></div>') +
      sec('sec--mist', hd2('Schedule', next.length ? 'Tournaments ahead' : 'Schedule', 'Dates and places as posted by the coach. Brackets and game times get added the week of each event.') +
        (next.length ? '<div class="evs evs--2">' + next.map(function (e) { return evRow(e); }).join('') + '</div>' : '<div class="empty"><b>Nothing else posted yet</b>The spring and summer schedule will appear here as soon as the coach adds it.</div>')) +
      tryCta();
  };

  function boardPlayers() {
    var out = []; D.teams.forEach(function (t) { if (/16U|18U/.test(t.age)) t.roster.forEach(function (p) { out.push({ name: p[1], no: p[0], team: t }); }); });
    return out;
  }
  P.players = function () {
    var bp = boardPlayers(), hsTeams = D.teams.filter(function (t) { return /16U|18U/.test(t.age); });
    return ph('Players board', 'A page built for college coaches: every high school age Chaos player in one place, each with her own recruiting page.') +
      sec('', hd2('16U and 18U', 'High school age players', 'Only one of the four high school age teams has a roster posted on the club site today, and it lists names only. They are shown here as posted. The sample card shows what a finished profile looks like.') +
        '<div class="ppl ppl--sq ppl--4">' +
        '<a class="pcard" href="player.html?p=sample"><div class="pcard__ph"><span class="ini">00</span></div><div class="pcard__b"><h4>Sample Player ' + smp() + '</h4><p>Class of ' + D.samplePlayer.grad + ' · ' + D.samplePlayer.pos + '</p><p>Finished profile example</p></div></a>' +
        bp.map(function (p) { return '<a class="pcard" href="player.html?p=' + slug(p.name) + '"><div class="pcard__ph"><span class="ini">' + esc(ini(p.name)) + '</span></div><div class="pcard__b"><h4>' + esc(p.name) + '</h4><p>' + esc(p.team.name) + '</p><p>Grad year and positions not posted</p></div></a>'; }).join('') +
        '</div>') +
      sec('sec--mist', hd2('Teams', 'Where they play') + '<div class="tgrid">' + hsTeams.map(teamCard).join('') + '</div>') +
      sec('', '<div class="split"><div>' + eyebrow('For college coaches') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Ask about a player</h2><p>Showcase teams come with recruiting support, seminars and direct college coach communication. Tell us who you are watching and a coach will get back to you.</p><p><a class="lnk" href="alumni.html">See where Chaos players have gone</a></p></div>' +
        '<form class="form sample-form" data-done="Thanks, coach. On the real site this goes straight to the Chaos staff."><h3>Coach inquiry</h3>' + field('c_name', 'Your name', 'text', 'required autocomplete="name"') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required autocomplete="email"') + '<div class="fld"><label for="c_msg">Player or position you are looking for</label><textarea id="c_msg" rows="3"></textarea></div><button class="btn" type="submit">Send inquiry</button>' + formNote() + '</form></div>');
  };

  P.player = function () {
    var id = qs('p') || 'sample', real = boardPlayers().filter(function (p) { return slug(p.name) === id; })[0], s = D.samplePlayer;
    if (real) {
      document.title = real.name + ' | South Shore Chaos';
      return ph(esc(real.name), esc(real.team.name) + ' · South Shore Chaos', '<a href="players.html">Players board</a>') +
        sec('', '<div class="rec"><div class="rec__ph"><span class="ini" style="font-size:72px">' + esc(ini(real.name)) + '</span></div><div>' + hd2('Recruiting page', 'Profile') +
          '<dl class="kv"><div><dt>Team</dt><dd><a href="team.html?t=' + real.team.id + '">' + esc(real.team.name) + '</a></dd></div><div><dt>Coach</dt><dd>' + esc(real.team.head) + '</dd></div><div><dt>Grad year</dt><dd>Not posted by the club</dd></div><div><dt>Positions</dt><dd>Not posted by the club</dd></div><div><dt>Number</dt><dd>' + (real.no || 'Not posted by the club') + '</dd></div></dl>' +
          '<p class="cap">This page shows only what the club has published about this player. Photo, measurables, stats, video links and a schedule get added by her family and coach.</p><p style="margin-top:16px"><a class="lnk" href="player.html?p=sample">See a finished sample profile</a></p></div></div>') + tryCta();
    }
    document.title = 'Sample Player | South Shore Chaos';
    return ph('Sample Player ' + smp('Sample profile'), 'Class of ' + s.grad + ' · ' + s.pos + ' · #' + s.no + ' · ' + s.team, '<a href="players.html">Players board</a>') +
      sec('', '<div class="rec"><div class="rec__ph"><span class="ini" style="font-size:72px">00</span></div><div>' + hd2('Recruiting page', 'The profile ' + smp('All details are sample')) +
        '<dl class="kv"><div><dt>Class</dt><dd>' + s.grad + '</dd></div><div><dt>Positions</dt><dd>' + s.pos + '</dd></div><div><dt>Bats / throws</dt><dd>' + s.bt + '</dd></div><div><dt>High school</dt><dd>' + s.hs + '</dd></div><div><dt>Club coach</dt><dd>Name, phone and email of her Chaos coach</dd></div></dl></div></div>') +
      sec('sec--mist', '<div class="split"><div>' + hd2('Measurables', 'The numbers ' + smp()) + '<div class="meas">' + s.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div></div><div>' + hd2('Season', 'Stat line ' + smp()) + '<div class="meas">' + s.stats.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div></div></div><p class="cap" style="margin-top:18px">Every number on this page is made up to show the layout. A real profile also carries skills links, a transcript note and where she plays next.</p>') +
      sec('', '<div class="split"><div>' + eyebrow('College coaches') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Ask about this player</h2><p>Messages go to the player\'s Chaos coach, never straight to a minor.</p></div><form class="form sample-form" data-done="Thanks, coach. On the real site this goes to the player\'s Chaos coach."><h3>Coach inquiry</h3>' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<button class="btn" type="submit">Send inquiry</button>' + formNote() + '</form></div>');
  };

  P.alumni = function () {
    var withPh = D.alumni.filter(function (a) { return a.img; }).length;
    return ph('Alumni and commits', collegeCount() + ' Chaos players on the club\'s college list, plus ' + D.clubBall.length + ' playing club softball in college. Every player here played at least one season of Chaos.') +
      sec('', hd2('In college now', D.alumni.length + ' Chaos alumni', 'Class is the college graduation year the club lists.') +
        '<div class="chips" id="chips" role="group" aria-label="Filter alumni"><button class="chip" aria-pressed="true" data-f="">All ' + D.alumni.length + '</button><button class="chip" aria-pressed="false" data-f="Division I">Division I</button><button class="chip" aria-pressed="false" data-f="Division II">Division II</button></div>' +
        '<div class="ppl" id="alist">' + D.alumni.map(function (a) { return '<div data-d="' + (a.d || '') + '">' + alumCard(a) + '</div>'; }).join('') + '</div>' +
        '<p class="cap" style="margin-top:14px">' + withPh + ' photos are official roster headshots from each college\'s athletics site, used only where the name and school matched. The rest show initials until a photo is added.</p>') +
      sec('sec--mist', hd2('Class of 2026', 'This year\'s college freshmen', 'Listed by the club as its 2026 seniors, with the high school each played for.') +
        '<div class="ppl ppl--sq">' + D.class2026.map(function (a) { return alumCard(a, esc(a.hs)); }).join('') + '</div>') +
      sec('', hd2('Committed', 'Former Chaos players still in high school') +
        '<div class="ppl ppl--sq ppl--4">' + D.formerCommits.map(function (a) { return alumCard(a, 'Class of ' + a.y + ' · ' + esc(a.hs)); }).join('') + '</div>') +
      sec('dk', '<div class="split"><div>' + eyebrow('Still playing') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Club softball in college</h2><div class="evs">' + D.clubBall.map(function (c) { return '<div class="ev" style="grid-template-columns:1fr"><div><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + ' · Class of ' + c[2] + '</p></div></div>'; }).join('') + '</div></div><div>' + eyebrow('Scholarship fund') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Chaos backs its seniors</h2><p>In February 2025 Chaos families filled two football squares grids in one weekend and put the first $1,000 into a scholarship fund for the program\'s high school seniors.</p><a class="btn" href="players.html">Players board</a></div></div>') + tryCta();
  };

  P.schedule = function () {
    var up = upcoming(), wins = seasonWins();
    return ph('Schedule and results', 'Every tournament the ' + D.teams.length + ' Chaos teams have posted for ' + C.season + ', with results as the coaches enter them.') +
      sec('', hd2('Pick a team', 'Team schedules') +
        '<div class="chips" id="chips" role="group" aria-label="Pick a team"><button class="chip" aria-pressed="true" data-t="">Next up, all teams</button>' + D.teams.map(function (t) { return '<button class="chip" aria-pressed="false" data-t="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
        '<div id="schedOut"></div>') +
      sec('dk', hd2('Fall 2026', 'Titles this season') + '<div class="wins">' + wins.map(function (e) { return '<a class="win" href="team.html?t=' + e.team.id + '"><div class="win__r">' + (/^\d/.test(e[3]) ? esc(e[3].split(',')[0]) : 'Won') + '<small>' + MON[dt(e[0]).getMonth()] + ' ' + dt(e[0]).getDate() + '</small></div><div><h3>' + esc(e.team.name) + '</h3><p>' + esc(e[1]) + (e[2] ? ', ' + esc(e[2]) : '') + '</p></div></a>'; }).join('') + '</div>') +
      sec('sec--mist', hd2('2025-26', 'Last season, as posted', 'Results from last season\'s team schedule pages on the club site. Records are added up from those posted results.') +
        D.lastSeason.map(function (l, i) { return '<details class="ls"' + (i === 0 ? ' open' : '') + '><summary><h3>' + esc(l.team) + '</h3>' + (l.line ? '<p>' + esc(l.line) + '</p>' : '') + '</summary><div class="evs">' + l.rows.map(function (e) { return evRow(e); }).join('') + '</div></details>'; }).join('')) + tryCta();
  };

  P.tryouts = function () {
    var T = D.tryouts;
    return ph('Tryouts', 'Chaos tryouts run in mid July for every age from 8U to 18U. Sign up once and come to one night.') +
      sec('', '<div class="split split--form"><div>' + hd2('How it works', 'What to expect') + '<dl class="kv">' + T.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<div style="margin-top:30px">' + hd2('Summer 2027', 'Tryout nights ' + smp('Sample dates')) + '<div class="evs">' + T.sample.map(function (r) { return '<div class="ev">' + tile(r[0]) + '<div><h3>' + r[1] + '</h3><p>' + r[2] + ' · West Bridgewater softball fields</p></div></div>'; }).join('') + '</div><p class="cap">The club has not posted 2027 dates. These follow the pattern of the 2025 tryout week and are here to show the page.</p></div></div>' +
        '<form class="form sample-form" id="tryForm" data-done="You are on the list. On the real site the staff gets this and replies with your tryout night."><h2>Tryout sign up</h2><p>One form per player. Returning players sign up too.</p>' +
        field('t_player', 'Player name', 'text', 'required') + '<div class="two">' + select('t_age', 'Age group for 2027-28', ['8U', '10U', '11U', '12U', '13U', '14U', '16U', '18U']) + field('t_grad', 'Grad year', 'text', 'inputmode="numeric" placeholder="2031"') + '</div>' +
        '<div class="two">' + field('t_pos', 'Positions', 'text', 'placeholder="P, SS"') + select('t_ret', 'Chaos player now?', ['No, new to Chaos', 'Yes, returning']) + '</div>' +
        select('t_lvl', 'Team level you are interested in', ['Not sure yet', 'Futures', 'Club', 'Elite, Platinum or Premier', 'Showcase']) +
        field('t_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + '<div class="two">' + field('t_email', 'Email', 'email', 'required autocomplete="email"') + field('t_phone', 'Cell phone', 'tel', 'autocomplete="tel"') + '</div>' +
        '<button class="btn" type="submit">Sign up for tryouts</button>' + formNote() + '</form></div>') +
      sec('sec--mist', '<div class="split split--wide"><div>' + pic('pink-team-c') + '</div><div>' + hd2('Levels', 'A team for where she is now') + D.levels.map(function (l) { return '<p><b>' + l[0] + '.</b> ' + l[1] + '</p>'; }).join('') + '</div></div>') +
      sec('', '<div class="split"><div>' + hd2('Questions', 'Before you come') + faqList(D.faq) + '</div><div class="card" style="background:var(--mist)"><h3>Talk to Jason</h3><p>Questions about tryouts or Chaos in general? Jason has always told families to just call.</p><p><a class="btn btn--ink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></p><p><a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>');
  };

  P.register = function () {
    return ph('Register', 'For players who have been offered a spot. Pick the team, fill in the player and parent details, and choose how you want to pay.') +
      sec('', '<div class="split split--form"><div>' + hd2('Open now on the club site', 'What is open') + '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><h3>Coaches without kids in the program, 2027</h3><p>Last day of registration: January 31, 2027.</p></div>' +
        '<div class="card"><h3>South Shore Velocity email list, 2027</h3><p>Get the lesson openings the moment they are released. Last day: December 31, 2027.</p><a class="lnk" href="training.html">Velocity lessons</a></div></div>' +
        '<div style="margin-top:28px">' + hd2('Player registration', 'How it would work here') + '<ul class="ticks"><li>One form per player, tied to her team</li><li>Tuition and payment plan options shown before you commit</li><li>Uniform sizes collected at the same time</li><li>No card numbers on this page. Card payments open on the club\'s secure payment page</li></ul></div></div>' +
        '<form class="form sample-form" id="regForm" data-done="Registration received. On the real site you would now get an email with the payment link and your team\'s first practice."><h2>Player registration ' + smp('Sample form') + '</h2>' +
        select('r_team', 'Team', D.teams.map(function (t) { return t.name; })) + field('r_player', 'Player name', 'text', 'required') +
        '<div class="two">' + field('r_dob', 'Date of birth', 'date') + field('r_grad', 'Grad year', 'text', 'inputmode="numeric"') + '</div>' +
        '<div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_no', 'Number request', 'text', 'inputmode="numeric"') + '</div>' +
        field('r_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + '<div class="two">' + field('r_email', 'Email', 'email', 'required autocomplete="email"') + field('r_phone', 'Cell phone', 'tel', 'autocomplete="tel"') + '</div>' +
        select('r_pay', 'How would you like to pay?', ['Pay in full', 'Payment plan', 'Cash or check at practice']) +
        '<div class="total"><div><span>Season tuition</span><small>The club does not post tuition publicly, so no amount is shown here.</small></div><b style="font-size:20px">Set by team</b></div>' +
        '<button class="btn" type="submit">Submit registration</button>' + formNote() + '</form></div>');
  };

  P.training = function () {
    return ph('South Shore Velocity', 'Hitting and fielding lessons with Jason Connors at the Batcave in Abington. Open to the public, baseball and softball, all ages. You do not need to be in Chaos.') +
      sec('', '<div class="split split--form"><div>' + hd2('Lessons', 'What Jason offers', 'Rates as posted with the club\'s lesson openings in 2026.') + priceRows(D.lessons) +
        '<ul class="ticks" style="margin-top:22px"><li>Every lesson can include Rapsodo scores</li><li>Ask for fielding in the notes when you book</li><li>Siblings can go at the same time, baseball and softball together</li><li>Teams of 10 or more: $10 per player per hour</li><li>Larger groups of up to 12 for one or two hours: email for pricing</li></ul>' +
        '<div style="margin-top:26px">' + gfx('gfx/batcave', 1175, 725, 'Batcave Velocity logo from the club\'s facilities page') + '<p class="cap">131 Centre Ave, Abington. Lessons most weeknights from 4 to 9 pm, weekends around tournaments.</p></div></div>' +
        '<form class="form sample-form" id="clinicForm"><h2>Book a session</h2><p>Tap what you want and the total adds up as you go.</p>' +
        '<div class="step"><b>1</b><span>Player\'s age group</span></div><div class="seg">' + ['8U to 10U', '11U to 12U', '13U to 14U', '16U to 18U'].map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 0 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Tap the sessions you want</span></div><div class="opts">' + D.lessons.map(function (l) { return '<label class="opt"><input type="checkbox" name="s" value="' + l.id + '" data-price="' + l.price + '" data-name="' + esc(l.name) + '"><span class="opt__b"><span><b>' + esc(l.name) + (l.sample ? smp('Sample price') : '') + '</b><small>' + esc(l.per) + '</small></span><em>$' + l.price + '</em></span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>3</b><span>Pick a time ' + smp('Sample times') + '</span></div><div class="slots">' + D.lessonSlots.map(function (s, i) { return '<label><input type="radio" name="slot" value="' + s + '"' + (i === 0 ? ' checked' : '') + '><span>' + s + '</span></label>'; }).join('') + '</div>' +
        '<div class="total"><div><span>Total</span><small id="cCount">Nothing picked yet</small></div><b id="cTotal">$0</b></div>' +
        '<div class="step"><b>4</b><span>Player and parent</span></div>' + field('k_player', 'Player name', 'text', 'required') + select('k_sport', 'Sport', ['Softball', 'Baseball']) + field('k_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + '<div class="two">' + field('k_email', 'Email', 'email', 'required autocomplete="email"') + field('k_phone', 'Cell phone', 'tel', 'autocomplete="tel"') + '</div>' +
        '<div class="fld"><label for="k_note">Notes for Jason</label><textarea id="k_note" rows="2" placeholder="Fielding, a partner\'s name, anything he should know"></textarea></div>' +
        '<button class="btn" type="submit">Request these sessions</button>' + formNote() + '</form></div>') +
      sec('sec--mist', '<div class="split"><div>' + hd2('Summer', 'Pop up camps', '') + '<p>Jason and Kayla run pop up camp weeks at their air conditioned indoor facility in Abington. Each week is limited to 14 players so every camper gets real instruction on hitting and fielding mechanics, plus wiffle ball, dodgeball and daily competitions.</p><dl class="kv"><div><dt>2025 weeks</dt><dd>July 14 to 18, softball ages 6 to 12, 8:30 am to 12:30 pm<br>July 21 to 24, baseball ages 6 to 12, 8:30 am to 1:30 pm<br>August 11 to 14, 8 am to 1 pm</dd></div><div><dt>2027 weeks</dt><dd>Not posted yet. Add the camp week in the form above to hold a spot ' + smp() + '</dd></div></dl></div><div>' + hd2('Also for Chaos', 'Speed and strength') + '<p>In summer 2025 the program brought in performance coach Luke Noyes for free speed, agility, strength and conditioning nights at the West Bridgewater fields, followed by an open practice with Jason and Kayla.</p><p>Email <a href="mailto:' + C.velocityEmail + '">' + C.velocityEmail + '</a> for lessons, or join the Velocity email list on the <a href="register.html">register page</a>.</p></div></div>') +
      sec('', hd2('The teacher', 'Jason Connors') + '<div class="lead" style="grid-template-columns:1fr;max-width:760px">' + leaderCard(D.leaders[0]) + '</div>');
  };

  P.tournament = function () {
    var T = D.tourney;
    return ph(T.name, 'The 16U tournament Chaos hosts at its home fields in West Bridgewater. Sanctioned by ' + T.sanction + '.', 'Chaos tournament') +
      sec('', '<div class="split split--form"><div>' + hd2('Event', 'The details') + '<dl class="kv"><div><dt>Last played</dt><dd>' + T.last + '</dd></div><div><dt>2027 dates</dt><dd>August 6 to 8, 2027 ' + smp('Sample date') + '</dd></div><div><dt>Where</dt><dd>' + T.where + '</dd></div><div><dt>Division</dt><dd>Girls fastpitch, ' + T.age + '</dd></div><div><dt>Format</dt><dd>' + T.format + '. Untimed semifinals. Home team by higher seed in bracket play.</dd></div><div><dt>Entry fee</dt><dd>$' + T.fee + ' (2025). $' + T.deposit + ' deposit within two weeks of being accepted. Umpires paid at the plate except the championship game.</dd></div><div><dt>Field</dt><dd>Up to ' + T.max + ' teams. Metal cleats allowed.</dd></div><div><dt>Director</dt><dd>Jonathan Kempton, <a href="mailto:jonathan@southshorechaos.com">jonathan@southshorechaos.com</a></dd></div></dl>' +
        '<div style="margin-top:24px">' + gfx('gfx/fields-map', 834, 807, 'Map of the West Bridgewater softball fields: North, South, Sullivan and Farm fields', true) + '<p class="cap">Field map from the club\'s facilities page.</p></div></div>' +
        '<form class="form sample-form" data-done="Entry request received. On the real site the tournament director gets this and replies with acceptance and deposit details."><h2>Enter a team</h2><p>Coaches: send your team and we will confirm your spot.</p>' +
        field('e_team', 'Team name', 'text', 'required') + '<div class="two">' + field('e_city', 'City', 'text') + select('e_state', 'State', ['MA', 'RI', 'NH', 'CT', 'ME', 'VT', 'NY']) + '</div>' + select('e_class', 'Class', ['Class B', 'Class A', 'Open']) +
        field('e_coach', 'Head coach', 'text', 'required autocomplete="name"') + '<div class="two">' + field('e_email', 'Email', 'email', 'required autocomplete="email"') + field('e_phone', 'Cell phone', 'tel', 'autocomplete="tel"') + '</div>' +
        '<div class="total"><div><span>Entry fee</span><small>2025 fee. Deposit of $' + T.deposit + ' due after acceptance.</small></div><b>$' + T.fee + '</b></div>' +
        '<button class="btn" type="submit">Request a spot</button>' + formNote() + '</form></div>') +
      sec('sec--mist', '<div class="split split--wide"><div>' + pic('t-rebellion-14u') + '</div><div>' + hd2('Chaos on the road', 'Where our teams play') + '<p>Chaos teams enter USA Softball and Fastpitch Nation events across Massachusetts, Rhode Island, Connecticut and New Hampshire, with trips to nationals in Oswego, New York.</p><a class="lnk" href="schedule.html">Team schedules</a></div></div>');
  };

  P.coaches = function () {
    return ph('Coaches and staff', 'The people who run Chaos, and the head coach of every team for ' + C.season + '.') +
      sec('', hd2('Leadership', 'Who runs the program') + '<div class="lead">' + D.leaders.map(leaderCard).join('') + '</div>') +
      sec('sec--mist', hd2('2026-27', 'Team coaches', 'Head coaches from each team page. Where a team page lists no coach yet, the name comes from the club\'s staff page.') +
        '<div class="ppl ppl--sq ppl--4">' + D.teams.map(function (t) { return '<a class="pcard" href="team.html?t=' + t.id + '"><div class="pcard__ph">' + face(t.headImg, t.head) + '</div><div class="pcard__b"><h4>' + esc(t.head) + '</h4><p>' + esc(t.name) + '</p>' + (t.staff.length ? '<p>' + t.staff.length + ' on staff</p>' : '') + '</div></a>'; }).join('') + '</div>') +
      sec('', hd2('Coach spotlight', 'In the club\'s own words') + '<div class="lead">' + D.spotlights.map(function (s) { return '<div class="leadc"><div class="leadc__ph">' + face(s.img, s.name) + '</div><div><h3>' + s.name + '</h3><p class="leadc__r">' + s.role + '</p></div><div class="leadc__bio"><p>' + esc(s.text) + '</p></div></div>'; }).join('') + '</div>') +
      sec('dk', '<div class="split split--wide"><div>' + pic('coaches-three') + '</div><div>' + eyebrow('Coach mission statement') + '<h2 style="font-size:clamp(26px,7vw,40px);margin-bottom:12px">Our actions set the standard</h2><p>At South Shore Chaos, our mission is to develop strong, confident athletes who excel both on and off the field. As coaches, we recognize that our leadership shapes not only the skills of our players but also their character, mindset, and love for the game.</p><p>We are committed to a competitive yet supportive environment built on integrity, respect, and sportsmanship.</p></div></div>');
  };

  P.about = function () {
    return ph('About Chaos', 'Est. 2014. A strong reputation for a family atmosphere that develops elite teams and players.') +
      sec('', '<div class="split split--wide"><div>' + pic('program-trip') + '<p class="cap">The Chaos program together.</p></div><div>' + hd2('The club', 'One big family') + '<p>South Shore Chaos started in 2014. The program has grown to ' + D.teams.length + ' teams for ' + C.season + ', from 8U Futures to 18U Showcase, plus an 18+ team. We support each other and push each other to the next level.</p><p>Jason Connors founded the club and still coaches. Kayla Connors is president and runs the program day to day.</p><a class="lnk" href="coaches.html">Meet the staff</a></div></div>') +
      sec('sec--mist', '<div class="split"><div>' + hd2('Mission', 'South Shore Chaos mission') + '<p>To provide a safe and competitive environment for players of all age groups to compete in a very aggressive Jr. Olympic club softball program.</p><p>Our coaches share the same philosophy: improve each and every girl\'s softball skills by teaching basic fundamentals, identifying weaknesses and working hard to improve them.</p><p>We strive to compete at the highest level with each of our teams while allowing some flexibility, within reason, for players and families who take part in other activities outside of Chaos softball.</p></div><div>' + hd2('Family', 'More than games') + '<ul class="ticks"><li>Big Sister Little Sister day in September</li><li>Holiday parade in East Bridgewater and the program Christmas party</li><li>Comedy night at the Whitman VFW</li><li>Red Sox outing and a day at Boston College softball</li><li>Program trips, including Hershey and nationals in Oswego, New York</li><li>A scholarship fund for Chaos seniors</li></ul></div></div>') +
      sec('', hd2('On the record', 'What the teams have done') + '<div class="cards">' +
        '<div class="card"><h3>24-0</h3><p>Coach Jeff Gauthier\'s 10U team through fall and dome play going into the March 2026 Weymouth Dome League final.</p></div>' +
        '<div class="card"><h3>32-2-1</h3><p>The 10U Elite team under Jack Ernst and Charlie Conners in 2025, with a winter league title and four tournament championships.</p></div>' +
        '<div class="card"><h3>2nd at nationals</h3><p>14U Platinum went 6-1 at nationals in Oswego, New York in July 2026.</p></div></div><p style="margin-top:20px"><a class="lnk" href="schedule.html">All posted results</a></p>') +
      sec('sec--mist', '<div class="split"><div>' + hd2('Photos', 'Kaycon Photography') + '<p>Kaycon Photography is the club\'s official photographer. Kayla shoots action photos all season and runs a media day for every team.</p><a class="lnk" href="photos.html">Club photos</a></div><div>' + gfx('gfx/banner-10u', 940, 313, '2025-26 team banner by Kaycon Photography') + '</div></div>') + tryCta();
  };

  P.facility = function () {
    return ph('Fields and cages', 'Three places Chaos calls home: outdoor fields in West Bridgewater, indoor turf in East Bridgewater and the Batcave in Abington.') +
      sec('', '<div class="cards">' + D.facilities.map(function (f) { return '<div class="card" style="padding:0"><div>' + gfx(f.img, f.w, f.h, f.name, f.contain) + '</div><div style="padding:16px 18px 18px"><span class="tag tag--ink">' + f.kind + '</span><h3 style="margin-top:10px">' + f.name + '</h3><p>' + f.text + '</p><p><b>' + f.addr + '</b></p><a class="lnk" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.addr) + '" target="_blank" rel="noopener">Directions</a></div></div>'; }).join('') + '</div>') +
      sec('sec--mist', '<div class="split split--wide"><div>' + gfx('photos/fac-cages', 597, 352, 'Indoor cages and turf at East Coast Eagles Baseball Training') + '<p class="cap">Indoor turf and tunnels in East Bridgewater, from the club\'s facilities page.</p></div><div>' + hd2('Winter', 'Indoors when it snows') + '<p>Teams move inside for the winter, and Chaos teams play dome tournaments and the Weymouth Dome League at Union Point Sports Complex.</p><a class="btn btn--ink" href="training.html">Book the cages</a></div></div>');
  };

  P.photos = function () {
    var groups = ['Game day', 'Program', 'Champions', '2021'];
    return ph('Photos', D.gallery.length + ' photos from the club\'s own site: game day, the program together and a lot of trophies. Tap any photo to open it.') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter photos"><button class="chip" aria-pressed="true" data-g="">All</button>' + groups.map(function (x) { return '<button class="chip" aria-pressed="false" data-g="' + x + '">' + (x === '2021' ? '2021 album' : x) + '</button>'; }).join('') + '</div>' +
        '<div class="mason" id="mason">' + D.gallery.map(function (x) { return '<div data-g="' + x[4] + '">' + pic(x[0]) + '</div>'; }).join('') + '</div>');
  };

  P.news = function () {
    return ph('News', 'Results, program updates and lesson openings.') +
      sec('', '<div class="split split--wide"><div>' + D.news.map(function (n) { return newsItem(n, 'h2'); }).join('') + '</div><div>' + pic('pink-dog') + '<div class="card" style="margin-top:16px;background:var(--mist)"><h3>Links for Chaos parents</h3><p>Uniform and helmet orders, the practice shirt fit kit, bat and glove orders, the softball accomplishment form and the home run tracker all live in one place for families.</p><a class="lnk" href="contact.html">Ask for a link</a></div></div></div>');
  };

  P.contact = function () {
    return ph('Contact', 'Call, email or send a note. We are happy to talk about tryouts, teams or lessons.') +
      sec('', '<div class="split split--form"><div>' + hd2('Reach us', 'Who to ask') + '<dl class="kv"><div><dt>Club</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Jason Connors</dt><dd>Owner. Tryouts and Chaos in general.<br><a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></div><div><dt>Jonathan Kempton</dt><dd>Practice and player coordinator, tournament director.<br><a href="mailto:jonathan@southshorechaos.com">jonathan@southshorechaos.com</a><br><a href="tel:7815889325">781-588-9325</a></dd></div><div><dt>Lessons</dt><dd><a href="mailto:' + C.velocityEmail + '">' + C.velocityEmail + '</a></dd></div><div><dt>Follow</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></dd></div></dl>' +
        '<div style="margin-top:26px">' + hd2('Find us', 'Where we are') + D.facilities.map(function (f) { return '<p><b>' + f.name + '</b><br>' + f.addr + '</p>'; }).join('') + '<a class="lnk" href="facility.html">Fields and cages</a></div></div>' +
        '<form class="form sample-form" data-done="Message received. On the real site this lands in the club inbox."><h2>Send a note</h2>' + field('m_name', 'Your name', 'text', 'required autocomplete="name"') + '<div class="two">' + field('m_email', 'Email', 'email', 'required autocomplete="email"') + field('m_phone', 'Cell phone', 'tel', 'autocomplete="tel"') + '</div>' + select('m_about', 'What is it about?', ['Tryouts', 'A team', 'Velocity lessons', 'Our tournament', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="4" required></textarea></div><button class="btn" type="submit">Send message</button>' + formNote() + '</form></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" id="lbX" aria-label="Close photo">X</button><img id="lbImg" alt=""><p id="lbCap"></p></div>';

  var hdEl = document.querySelector('.hd');
  function onScroll() { hdEl.classList.toggle('hd--sm', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.style.overflow = o ? 'hidden' : ''; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lastFocus;
  function openLb(el) { lastFocus = el; lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbX').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (!lb.hidden && (e.target === lb || e.target.id === 'lbX' || e.target === lbImg)) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); } });

  /* chips */
  var chips = document.getElementById('chips');
  function press(btn) { [].forEach.call(chips.querySelectorAll('.chip'), function (c) { c.setAttribute('aria-pressed', String(c === btn)); }); }
  if (chips && page === 'alumni') chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; press(b); var f = b.getAttribute('data-f'); [].forEach.call(document.querySelectorAll('#alist > div'), function (d) { d.hidden = !!f && d.getAttribute('data-d') !== f; }); });
  if (chips && page === 'photos') chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; press(b); var f = b.getAttribute('data-g'); [].forEach.call(document.querySelectorAll('#mason > div'), function (d) { d.hidden = !!f && d.getAttribute('data-g') !== f; }); });
  if (chips && page === 'schedule') {
    var out = document.getElementById('schedOut');
    var draw = function (id) {
      if (!id) { var up = upcoming(); out.innerHTML = up.length ? '<div class="evs evs--2">' + up.map(function (e) { return evRow(e, true); }).join('') + '</div>' : '<div class="empty"><b>Season complete</b>New dates appear here as coaches post them.</div>'; return; }
      var t = team(id); out.innerHTML = '<p style="margin:0 0 14px"><a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + ' team page</a></p><div class="evs evs--2">' + t.sched.map(function (e) { return evRow(e); }).join('') + '</div>';
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; press(b); draw(b.getAttribute('data-t')); });
    draw(qs('t') || '');
  }

  /* lesson sign up: running total */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var upd = function () { var n = 0, sum = 0; [].forEach.call(cf.querySelectorAll('input[name=s]:checked'), function (i) { n++; sum += +i.getAttribute('data-price'); }); document.getElementById('cTotal').textContent = '$' + sum; document.getElementById('cCount').textContent = n ? n + (n === 1 ? ' session picked' : ' sessions picked') : 'Nothing picked yet'; };
    cf.addEventListener('change', upd);
    cf.addEventListener('submit', function (e) {
      e.preventDefault(); if (!cf.reportValidity()) return;
      var picks = [].map.call(cf.querySelectorAll('input[name=s]:checked'), function (i) { return i.getAttribute('data-name') + ' ($' + i.getAttribute('data-price') + ')'; });
      if (!picks.length) { document.getElementById('cCount').textContent = 'Tap at least one session above'; cf.querySelector('.opts').scrollIntoView({ block: 'center' }); return; }
      var age = cf.querySelector('input[name=age]:checked').value, slot = cf.querySelector('input[name=slot]:checked').value, who = cf.querySelector('#k_player').value;
      cf.outerHTML = '<div class="done" role="status"><h3>Request ready</h3><p>' + esc(who) + ', ' + esc(age) + ', ' + esc(slot) + '</p><ul>' + picks.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p><b>Total ' + document.getElementById('cTotal').textContent + '</b></p><p>This is a sample site, so nothing was sent and nothing was charged. On the real site Jason gets this request and confirms the time.</p><a class="btn" href="training.html">Start over</a></div>';
    });
  }
  /* every other form: friendly sample confirmation, nothing sent */
  [].forEach.call(document.querySelectorAll('form.sample-form'), function (f) {
    if (f.id === 'clinicForm') return;
    f.addEventListener('submit', function (e) { e.preventDefault(); var msg = f.getAttribute('data-done') || 'Thanks.'; var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.innerHTML = '<h3>Got it</h3><p>' + esc(msg) + '</p><p>This is a sample site, so nothing was sent or saved.</p>'; f.parentNode.replaceChild(d, f); d.scrollIntoView({ block: 'center' }); });
  });
})();
