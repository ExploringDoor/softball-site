/* Quad City Hitmen sample site: renders every page from js/data.js. No tracking, forms send nothing. */
(function () {
  var D = window.QCH, page = document.body.getAttribute('data-page'), app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pic(src, w, h, alt, cls, zoom, cap) {
    var r = (h && w) ? (h / w).toFixed(4) : '.66', tag = zoom ? 'button' : 'span';
    return '<' + tag + (zoom ? ' type="button" data-zoom="' + esc(src) + '" data-cap="' + esc(cap || alt || '') + '" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + ' class="pic ' + (cls || '') + '" style="--r:' + r + '"><img loading="lazy" src="' + esc(src) + '" alt="' + esc(alt || '') + '"></' + tag + '>';
  }
  function tp(id, alt, cls, zoom) { var d = D.tdims[id]; return d ? pic('img/t/' + id + '.webp', d[0], d[1], alt, cls, zoom) : ''; }
  var PL = { 1: 'Champions', 2: 'Runner up', 3: '3rd place' };
  function plate(p) { return '<span class="plate plate--' + p + '">' + PL[p] + '</span>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function sideName(s) { return s === 's' ? 'Softball' : 'Baseball'; }
  function initials(n) { return n.split(' ').map(function (x) { return x[0]; }).slice(0, 2).join(''); }
  var side = (page === 'softball') ? 's' : (page === 'baseball') ? 'b' : (qs.get('s') === 's' || qs.get('s') === 'b') ? qs.get('s') : null;
  if (page === 'team' && team(qs.get('t'))) side = team(qs.get('t')).side;
  var S = function (t) { return '<span class="tag-sample">Sample</span>' + (t ? ' ' + t : ''); };

  /* ---------- shell ---------- */
  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Results'], ['training.html', 'Training'], ['tournaments.html', 'Tournaments'], ['facility.html', 'Facilities'], ['alumni.html', 'Alumni'], ['tryouts.html', 'Tryouts']];
  var ALL = [['index.html', 'Home'], ['baseball.html', 'Hitmen Baseball'], ['softball.html', 'Lady Hitmen Softball'], ['teams.html', 'Teams and rosters'], ['schedule.html', 'Schedule and results'], ['training.html', 'Training, clinics and lessons'], ['tournaments.html', 'Tournaments we host'], ['facility.html', 'Facilities and cage rental'], ['players.html', 'Players board'], ['alumni.html', 'Alumni and commits'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['coaches.html', 'Coaches and staff'], ['about.html', 'The Hitmen Story'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  function shell(body) {
    var here = location.pathname.split('/').pop() || 'index.html';
    return '<header class="top"><div class="bar stripes"><a class="brand" href="index.html"><img src="img/logo-h.png" alt="Quad City Hitmen logo" width="700" height="377"><div><b>Quad City Hitmen</b><span>Baseball and Softball Academy</span></div></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button></div>' +
      '<div class="drawer" id="drawer">' + ALL.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div class="sides" role="navigation" aria-label="Choose baseball or softball"><a href="baseball.html"' + (side === 'b' ? ' class="on"' : '') + '><img src="img/logo-h.png" alt="">Baseball</a><a href="softball.html"' + (side === 's' ? ' class="on"' : '') + '><img src="img/logo-lh.png" alt="">Softball</a></div></header>' +
      '<main>' + body + '</main>' +
      '<footer class="foot"><div class="wrap"><div><a href="contact.html">Contact</a><a href="tryouts.html">Tryouts</a><a href="about.html">Our story</a><a href="' + D.club.fb + '" rel="noopener">Facebook</a></div><div>Milan, Illinois. Since 1991.</div>' +
      '<div class="foot__s">Sample site built for Quad City Hitmen Baseball and Softball Academy by Main Line Web Design. Not the club\u2019s official site.</div></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-label="Photo"><button type="button" aria-label="Close">\u00d7</button><img alt=""><p></p></div>';
  }
  function phead(kick, h1, lead, crumb) {
    return '<section class="stripes phead"><div class="wrap">' + (crumb ? '<div class="crumb">' + crumb + '</div>' : '') + '<span class="kick">' + kick + '</span><h1>' + h1 + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div></section>';
  }
  function resCard(r) {
    var t = r[4] ? '<a class="more" style="font-size:15px" href="team.html?t=' + r[4] + '">Team page</a>' : '';
    return '<div class="card">' + (r[0] ? tp(r[0], r[5] + ', ' + PL[r[6]] + ', ' + r[7], '', true) : '') + '<div class="card__b">' + plate(r[6]) + '<span class="res__team">' + esc(r[5]) + '</span><span class="res__ev">' + esc(r[7]) + '</span><span class="res__meta">' + esc(r[2]) + (r[8] ? '. ' + esc(r[8]) : '') + '</span>' + (t ? '<div style="margin-top:8px">' + t + '</div>' : '') + '</div></div>';
  }
  function teamCard(t) {
    var img = t.photo ? tp(t.photo, t.name + ' team photo') : '<div class="tcard__logo stripes"><img src="img/' + (t.side === 's' ? 'logo-lh.png' : 'logo-h.png') + '" alt=""></div>';
    return '<a class="card tcard" href="team.html?t=' + t.id + '"><span class="age">' + t.age + '</span>' + img + '<div class="card__b"><h3>' + esc(t.name) + '</h3><span class="small">Manager: ' + esc(t.mgr) + ' \u00b7 ' + t.roster.length + ' players</span></div></a>';
  }
  function resFor(fn) { return D.results.filter(fn); }
  function count(s, yr, p) { return D.results.filter(function (r) { return (!s || r[3] === s) && r[1].slice(0, 4) === yr && (!p || r[6] === p); }).length; }
  function sampleForm(id, inner, btn) { return '<form class="form sample-form" id="' + id + '" novalidate>' + inner + '<div><button class="btn" type="submit">' + btn + '</button></div><p class="small">Sample form. Nothing is sent or saved.</p></form>'; }
  var F = {
    player: '<div class="f2"><label>Player first name<input name="pf" autocomplete="off" required></label><label>Player last name<input name="pl" autocomplete="off" required></label></div>',
    parent: '<div class="f2"><label>Parent or guardian name<input name="gn" autocomplete="off" required></label><label>Parent email<input name="ge" type="email" autocomplete="off" required></label></div><label>Parent mobile<input name="gp" type="tel" autocomplete="off"></label>'
  };

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    var bb = D.teams.filter(function (t) { return t.side === 'b'; }).length, sb = D.teams.length - bb;
    var latest = D.results.slice(0, 6);
    return '<section class="stripes hero"><div class="wrap"><div class="hero__id"><img src="img/logo-h.png" alt="Quad City Hitmen" width="700" height="377"><span class="kick">Quad City Hitmen<br>Milan, Illinois \u00b7 Since 1991</span></div><h1>19 national titles. <em>One academy.</em></h1>' +
      '<p class="hero__sub">Quad City Hitmen Baseball and Softball Academy. Nine diamonds, our own indoor facility, and coaches who played here first.</p>' +
      '<div class="duo"><a href="baseball.html">' + pic('img/hero-bb.webp', 1440, 870, '10U Elite, Trojan/Hawkeye Classic champions, June 2026') + '<div class="duo__cap"><div><b>Hitmen Baseball</b><span>' + bb + ' teams, 5/6U to 14U</span></div><i>Baseball</i></div></a>' +
      '<a href="softball.html">' + pic('img/hero-sb.webp', 1406, 1176, 'Lady Hitmen 12U Kranz, Fall Showdown champions, September 2026') + '<div class="duo__cap"><div><b>Lady Hitmen Softball</b><span>' + sb + ' teams, 8U to 18U</span></div><i>Softball</i></div></a></div></div></section>' +
      '<section class="sec--paper"><div class="wrap" style="padding-top:22px;padding-bottom:22px"><div class="facts">' + D.facts.map(function (f) { return '<div><b>' + f.n + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">On the field</span><h2>Latest results</h2></div><a class="more" href="schedule.html">All results</a></div><div class="masonry">' + latest.map(resCard).join('') + '</div>' +
      '<p class="small">Results shown are highlights: titles and top finishes the club posted. ' + count('', '2026', 1) + ' tournament titles posted in 2026.</p></div></section>' +
      '<section class="sec stripes"><div class="wrap"><div class="split split--wide"><div><span class="kick">The academy</span><h2>What no one else in the QC can offer</h2><ul class="bul" style="margin-top:16px">' + D.pillars.map(function (p) { return '<li><b>' + p.t + '.</b> ' + p.d + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn" href="training.html">Training and clinics</a><a class="btn btn--line" href="facility.html">See the facilities</a></div></div>' +
      '<div>' + pic('img/fac/fc-wide.webp', 1300, 731, 'Inside Fielder\u2019s Choice Indoor Sports in Milan', 'pic--cut') + '<p class="small" style="margin-top:8px">Fielder\u2019s Choice Indoor Sports, 801 1st Street East, Milan.</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="split"><div><span class="kick">Winter work</span><h2>All-In Training is on</h2><p class="lead" style="margin-top:10px">Our baseball academy\u2019s winter program runs Tuesdays and Sundays at Fielder\u2019s Choice. Bring glove, bat and water.</p><table class="tbl tbl--tight" style="margin-top:12px"><tr><th>Age group</th><th>Day</th><th>Time</th></tr>' + D.ait.map(function (a) { return '<tr><td>' + a[0] + '</td><td>' + a[1] + '</td><td>' + a[2] + '</td></tr>'; }).join('') + '</table><div class="btns"><a class="btn btn--navy" href="training.html">Clinics, lessons and sign up</a></div></div>' +
      '<div><span class="kick">Hitmen Fields at Epperly Park</span><h2>18 tournaments in 2027</h2><div class="rowlist" style="margin-top:14px">' + D.tourneys.slice(0, 5).map(function (t) { return '<div><span class="when">' + t[1] + '</span><span><b>' + t[2] + '</b></span></div>'; }).join('') + '</div><div class="btns"><a class="btn" href="tournaments.html">Full schedule and team entry</a></div></div></div></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="head"><div><span class="kick">Where it leads</span><h2>Hitmen in pro ball</h2></div><a class="more" href="alumni.html">Alumni and commits</a></div><div class="g-people g-people--6">' + D.pros.slice(0, 6).map(person).join('') + '</div></div></section>' +
      '<section class="sec stripes"><div class="wrap"><div class="split"><div><span class="kick">Join us</span><h2>Be part of something big</h2><p class="lead" style="margin-top:10px">Tryouts are held each summer at Hitmen Fields at Epperly Park. Some teams add players during the year, and private evaluations can be set up any time.</p><div class="btns"><a class="btn" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="contact.html">Ask a question</a></div></div>' +
      '<div><span class="kick">News</span>' + D.news.slice(0, 3).map(function (n) { return '<p style="margin-bottom:10px"><b>' + esc(n.t) + '</b><br><span class="small">' + n.d + '</span></p>'; }).join('') + '<a class="more" href="news.html">All news</a></div></div></div></section>';
  };
  function person(p) {
    return '<div class="person">' + (p.img ? pic(p.img, 4, 5, p.n) : '<div class="init"><span>' + initials(p.n) + '</span></div>') + '<div class="person__b"><b>' + esc(p.n) + '</b>' + (p.l1 ? '<span>' + esc(p.l1) + '</span>' : '') + (p.l2 ? '<span>' + esc(p.l2) + '</span>' : '') + (p.col ? '<span>' + esc(p.col) + '</span>' : '') + (p.note ? '<span>' + esc(p.note) + '</span>' : '') + '</div></div>';
  }

  function sidePage(s) {
    var ts = D.teams.filter(function (t) { return t.side === s; }), sb = s === 's';
    var res = resFor(function (r) { return r[3] === s; }).slice(0, 6);
    var hero = sb ? ['img/hero-sb.webp', 1406, 1176, 'Lady Hitmen 12U Kranz, Fall Showdown champions, September 2026'] : ['img/hero-bb.webp', 1440, 870, '10U Elite, Trojan/Hawkeye Classic champions, June 2026'];
    return '<section class="stripes hero"><div class="wrap"><div class="split split--wide" style="padding-bottom:26px"><div><div class="hero__id"><img src="img/' + (sb ? 'logo-lh.png' : 'logo-h.png') + '" alt="' + (sb ? 'Lady Hitmen' : 'Hitmen') + ' logo"><span class="kick">' + (sb ? 'Quad City<br>Lady Hitmen' : 'Quad City<br>Hitmen') + '</span></div><h1>' + (sb ? 'Lady Hitmen <em>Softball</em>' : 'Hitmen <em>Baseball</em>') + '</h1>' +
      '<p class="hero__sub">' + (sb ? 'Nine teams from 8U to 18U. State titles, a USSSA national title in 2019, and seven top five national finishes.' : 'Fourteen teams from the 5/6U developmental group to 14U. Elite, Premier and Select squads, built to develop players for high school and beyond.') + '</p>' +
      '<div class="btns"><a class="btn" href="teams.html?s=' + s + '">' + (sb ? 'Softball' : 'Baseball') + ' teams</a><a class="btn btn--line" href="tryouts.html?s=' + s + '">Tryouts</a></div></div>' +
      '<div>' + pic(hero[0], hero[1], hero[2], hero[3]) + '<p class="small" style="margin-top:8px">' + hero[3] + '.</p></div></div></div></section>' +
      '<section class="sec--paper"><div class="wrap" style="padding-top:22px;padding-bottom:22px"><div class="facts"><div><b>' + ts.length + '</b><span>' + sideName(s) + ' teams</span></div><div><b>' + count(s, '2026', 1) + '</b><span>Tournament titles posted in 2026</span></div><div><b>' + count(s, '2026') + '</b><span>Top three finishes posted in 2026</span></div><div><b>' + (sb ? '4' : '29') + '</b><span>USSSA State titles' + (sb ? ' (Lady Hitmen)' : ', all time') + '</span></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">' + sideName(s) + '</span><h2>Meet the teams</h2></div><a class="more" href="teams.html?s=' + s + '">Rosters</a></div><div class="masonry masonry--4">' + ts.map(teamCard).join('') + '</div></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="head"><div><span class="kick">Hardware</span><h2>Recent results</h2></div><a class="more" href="schedule.html?s=' + s + '">All ' + sideName(s).toLowerCase() + ' results</a></div><div class="masonry">' + res.map(resCard).join('') + '</div><p class="small">Results shown are highlights: titles and top finishes the club posted.</p></div></section>' +
      (sb ? '<section class="sec"><div class="wrap"><div class="split"><div><img class="wordmark" src="img/word-lh.png" alt="Lady Hitmen"><h2 style="margin-top:14px">The Lady Hitmen Classic</h2><p class="lead" style="margin-top:10px">Our own USSSA tournament. The 15th annual ran April 25 and 26, 2026 at Green Valley Sports Complex, 8U through High School Open.</p><div class="btns"><a class="btn btn--navy" href="tournaments.html#classic">Tournament info</a></div></div><div><span class="kick">Next level</span><h2>College signings</h2><p class="lead" style="margin-top:10px">' + D.commitsSB.length + ' Lady Hitmen scholarship signings are listed on the alumni page, from Drake to Black Hawk College.</p><div class="btns"><a class="btn" href="alumni.html">Alumni and commits</a><a class="btn btn--line" href="players.html">Players board</a></div></div></div></div></section>'
        : '<section class="sec"><div class="wrap"><div class="split"><div><span class="kick">Winter</span><h2>All-In Training</h2><p class="lead" style="margin-top:10px">Tuesdays and Sundays at Fielder\u2019s Choice for 7U through 14U, plus position clinics and a holiday camp.</p><div class="btns"><a class="btn btn--navy" href="training.html">Training and clinics</a></div></div><div><span class="kick">Start here</span><h2>5/6U developmental</h2><p class="lead" style="margin-top:10px">No travel. A weekly coach pitch league that teaches the fundamentals, gives more individual instruction, and gets players ready for 7U coach pitch.</p><div class="btns"><a class="btn" href="team.html?t=b56">5/6U page</a><a class="btn btn--line" href="tryouts.html?s=b">Evaluations</a></div></div></div></div></section>');
  }
  P.baseball = function () { return sidePage('b'); };
  P.softball = function () { return sidePage('s'); };

  P.teams = function () {
    function block(s) { var ts = D.teams.filter(function (t) { return t.side === s; }); return '<section class="sec' + (s === 's' ? ' sec--paper' : '') + '" id="' + s + '"><div class="wrap"><div class="head"><div><span class="kick">' + (s === 's' ? 'Lady Hitmen' : 'Hitmen') + '</span><h2>' + sideName(s) + ' \u00b7 ' + ts.length + ' teams</h2></div><a class="more" href="' + (s === 's' ? 'softball' : 'baseball') + '.html">' + sideName(s) + ' home</a></div><div class="masonry masonry--4">' + ts.map(teamCard).join('') + '</div></div></section>'; }
    var order = side === 's' ? ['s', 'b'] : ['b', 's'];
    return phead('2026 teams', 'Teams and rosters', 'Every team the academy lists, with the roster and coaching staff the club published for the 2026 season.') + block(order[0]) + block(order[1]);
  };

  P.team = function () {
    var t = team(qs.get('t')) || D.teams[0], sb = t.side === 's';
    var res = resFor(function (r) { return r[4] === t.id; });
    var d = t.photo ? D.tdims[t.photo] : null;
    document.title = t.name + ' | Quad City Hitmen';
    return phead(sb ? 'Lady Hitmen Softball' : 'Hitmen Baseball', esc(t.name), 'Manager: ' + esc(t.mgr) + (t.staff.length ? '. Coaches: ' + t.staff.map(esc).join(', ') + '.' : ''), '<a href="teams.html?s=' + t.side + '">Teams</a> / ' + t.age) +
      '<section class="sec"><div class="wrap"><div class="split split--wide"><div>' + (d ? tp(t.photo, t.name + ' team photo', 'pic--cut', true) + '<p class="small" style="margin-top:8px">Team photo posted by the club.</p>' : '<div class="tcard__logo stripes pic--cut"><img src="img/' + (sb ? 'logo-lh.png' : 'logo-h.png') + '" alt=""></div><p class="small" style="margin-top:8px">Team photo goes here.</p>') +
      (t.note ? '<p class="note">' + esc(t.note) + '</p>' : '') +
      (res.length ? '<h3 style="margin:22px 0 10px">2026 highlights</h3><div class="rowlist">' + res.map(function (r) { return '<div><span class="when">' + esc(r[2]) + '</span><span>' + plate(r[6]) + '<br><b>' + esc(r[7]) + '</b>' + (r[8] ? '<span class="res__meta">' + esc(r[8]) + '</span>' : '') + '</span></div>'; }).join('') + '</div><p class="small" style="margin-top:8px">Results shown are highlights: titles and top finishes the club posted.</p>' : '') + '</div>' +
      '<div><h3 style="margin-bottom:10px">Roster</h3><table class="tbl"><tr><th>No.</th><th>Player</th></tr>' + t.roster.map(function (p) { return '<tr><td class="no">' + esc(p.no) + '</td><td>' + esc(p.n) + '</td></tr>'; }).join('') + '</table><p class="small" style="margin-top:8px">Roster as published by the club for the 2026 season.</p>' +
      '<h3 style="margin:22px 0 10px">Coaching staff</h3><div class="grid">' + [t.mgr].concat(t.staff).map(function (n, i) { return '<div class="chip"><span class="no">' + initials(n) + '</span><div><b>' + esc(n) + '</b><span>' + (i ? 'Coach' : 'Manager') + '</span></div></div>'; }).join('') + '</div>' +
      '<div class="btns"><a class="btn" href="tryouts.html?s=' + t.side + '">Tryouts</a>' + (t.hs ? '<a class="btn btn--line" href="players.html">Players board</a>' : '') + '</div></div></div></div></section>';
  };

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; });
    return phead('For college coaches', 'Players board', 'The Lady Hitmen 16U and 18U rosters, as the club publishes them. Coaches add positions, grad years and video from the back office. Nothing on this page is made up.') +
      '<section class="sec"><div class="wrap"><div class="filters" id="pf"><button class="on" data-f="">All</button>' + hs.map(function (t) { return '<button data-f="' + t.id + '">' + t.age + '</button>'; }).join('') + '</div><div class="grid g3" id="plist">' +
      hs.map(function (t) { return t.roster.map(function (p) { return '<div class="chip" data-t="' + t.id + '"><span class="no">' + esc(p.no) + '</span><div><b>' + esc(p.n) + '</b><span>' + esc(t.name) + ' \u00b7 Manager ' + esc(t.mgr) + '</span></div></div>'; }).join(''); }).join('') + '</div>' +
      '<div class="split" style="margin-top:28px"><div class="formbox"><h3>See a full recruiting profile</h3><p style="margin-top:8px">Each player can have a page with position, grad year, measurables, schedule and video, plus a button for college coaches to reach the team manager.</p><a class="btn btn--navy" href="player.html">Open the sample player page</a></div>' +
      '<div class="formbox"><h3>Committed</h3><p style="margin-top:8px"><b>Kendall Crawford</b>, Lady Hitmen \u201907, has committed to Black Hawk College (class of 2026).</p><a class="more" href="alumni.html">Alumni and commits</a></div></div></div></section>';
  };

  P.player = function () {
    return phead('Recruiting profile ' + S(), 'Sample Player', 'This is a made up player that shows what a recruiting page can hold. No real Lady Hitmen player details are shown here.', '<a href="players.html">Players board</a> / Sample') +
      '<section class="sec"><div class="wrap"><div class="split"><div><div class="init pic--cut" style="max-width:340px"><span>SP</span></div><p class="small" style="margin-top:8px">Player photo goes here (16U and older, posted by the club).</p>' +
      '<table class="tbl" style="margin-top:14px"><tr><th colspan="2">Profile ' + S() + '</th></tr><tr><td>Team</td><td>Lady Hitmen 16U</td></tr><tr><td>Number</td><td>00</td></tr><tr><td>Grad year</td><td>2029</td></tr><tr><td>Positions</td><td>SS, 2B</td></tr><tr><td>Bats / Throws</td><td>L / R</td></tr></table></div>' +
      '<div><h3>Measurables ' + S() + '</h3><table class="tbl" style="margin:10px 0 20px"><tr><td>Home to first</td><td>2.9 sec</td></tr><tr><td>Overhand velocity</td><td>58 mph</td></tr><tr><td>Exit velocity (HitTrax)</td><td>66 mph</td></tr></table>' +
      '<h3>Where to watch ' + S() + '</h3><div class="rowlist" style="margin:10px 0 20px"><div><span class="when">Jun 12 to 14</span><span><b>Sample summer tournament</b><span class="res__meta">Field and pool times added by the manager</span></span></div><div><span class="when">Jul 9 to 12</span><span><b>Sample national qualifier</b></span></div></div>' +
      '<div class="formbox"><h3>College coaches: request info</h3><div style="margin-top:12px">' + sampleForm('coachForm', '<div class="f2"><label>Your name<input name="n" required></label><label>College<input name="c" required></label></div><label>Email<input type="email" name="e" required></label><label>Message<textarea name="m"></textarea></label>', 'Send to team manager') + '</div></div></div></div></div></section>';
  };

  P.alumni = function () {
    function rows(a) { return '<table class="tbl tbl--tight"><tr><th>Class</th><th>Player</th><th>College</th></tr>' + a.map(function (c) { return '<tr><td>' + c[2] + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td></tr>'; }).join('') + '</table>'; }
    return phead('Where it leads', 'Alumni and commits', 'The club counts over 450 college commitments and nine MLB draft picks since 1991. These are the names the club has published.') +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">Pro ball</span><h2>Drafted and signed</h2></div></div><div class="g-people">' + D.pros.map(person).join('') + '</div><p class="small" style="margin-top:10px">Photos and draft details from the club\u2019s alumni page and its public posts.</p></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="split"><div><span class="kick">Lady Hitmen</span><h2 style="margin-bottom:14px">Softball signings</h2>' + rows(D.commitsSB) + '<p class="small" style="margin-top:8px">From the club\u2019s Lady Hitmen Scholarship Signings list and its 2026 commitment post.</p></div>' +
      '<div><span class="kick">Hitmen</span><h2 style="margin-bottom:14px">Baseball commitments</h2>' + rows(D.commitsBB) + '<p class="small" style="margin-top:8px">The 2017 class is the most recent baseball list on the club\u2019s site. Newer classes get added from the back office.</p>' +
      '<div class="formbox" style="margin-top:20px"><h3>Are you a Hitmen alum?</h3><p style="margin:8px 0 12px">Tell us where you played after the Hitmen and we will add you.</p>' + sampleForm('alumForm', '<div class="f2"><label>Name<input name="n" required></label><label>Last Hitmen season<input name="y" inputmode="numeric"></label></div><label>College or pro team<input name="c"></label><label>Email<input type="email" name="e" required></label>', 'Add me') + '</div></div></div></div></section>';
  };

  P.schedule = function () {
    var f = side || '';
    return phead('Schedule and results', 'Results and what\u2019s next', 'Titles and top finishes the club posted for 2025 and 2026, and the 2027 tournament dates at Hitmen Fields.') +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">2027</span><h2>Next at Hitmen Fields</h2></div><a class="more" href="tournaments.html">All 18 tournaments</a></div><div class="grid g3">' + D.tourneys.slice(0, 6).map(function (t) { return '<div class="chip"><span class="no" style="font-size:15px">' + t[1].split(' ')[0] + '</span><div><b>' + esc(t[2]) + '</b><span>' + t[1] + ', 2027</span></div></div>'; }).join('') + '</div>' +
      '<p class="note">Team practice and game calendars live in the parent portal. A team week can also show here, like this ' + S('row:') + ' Tue 5:00, All-In Training at Fielder\u2019s Choice.</p></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="head"><div><span class="kick">Hardware</span><h2>Results</h2></div></div><div class="filters" id="rf"><button data-s=""' + (f === '' ? ' class="on"' : '') + '>All</button><button data-s="b"' + (f === 'b' ? ' class="on"' : '') + '>Baseball</button><button data-s="s"' + (f === 's' ? ' class="on"' : '') + '>Softball</button><button data-y="2026" class="on">2026</button><button data-y="2025">2025</button></div><p class="small" id="rcount"></p><div class="masonry" id="rlist"></div><p class="small">Results shown are highlights: titles and top finishes the club posted on its public page. Tap a photo to open it.</p></div></section>';
  };

  P.tryouts = function () {
    var s = side || 'b';
    return phead('Join the Hitmen', 'Tryouts', 'Tryouts are held each summer at Hitmen Fields at Epperly Park. The 2026 softball tryouts were the last week of July. Private evaluations can be set up during the year when a team has an opening.') +
      '<section class="sec"><div class="wrap"><div class="split"><div><h3>What you get as a Hitmen player</h3><ul class="bul" style="margin:12px 0 18px">' + D.pillars.map(function (p) { return '<li><b>' + p.t + '.</b> ' + p.d + '</li>'; }).join('') + '<li><b>19 time national champions.</b> Over 450 college commitments and nine MLB draft picks.</li></ul>' +
      '<h3>Where</h3><p style="margin-top:8px">Hitmen Fields at Epperly Park<br>1715 78th Avenue West, Rock Island, IL 61201</p>' +
      '<p class="note">If a need exists, tell the board at tryouts before a spot is accepted. The club\u2019s hardship policy offers fundraising credit, sponsorships and work at the complex to help with player fees.</p>' +
      pic('img/fac/ceremony.webp', 1080, 1440, 'Hitmen and Lady Hitmen teams at Opening Ceremonies, March 2026', 'pic--cut', true) + '<p class="small" style="margin-top:8px">Opening Ceremonies, March 2026.</p></div>' +
      '<div class="formbox"><h3>Tryout sign up</h3><p class="small" style="margin:6px 0 12px">2027 season dates have not been posted yet. Sign up and the club contacts you with your age group\u2019s time.</p>' +
      sampleForm('tryForm', '<div class="step"><b>1</b><span>Baseball or softball</span></div><div class="seg"><label><input type="radio" name="side" value="b"' + (s === 'b' ? ' checked' : '') + '><span>Baseball</span></label><label><input type="radio" name="side" value="s"' + (s === 's' ? ' checked' : '') + '><span>Softball</span></label></div>' +
        '<div class="step"><b>2</b><span>Age group for 2027</span></div><label>Age group<select name="age" id="tryAge"></select></label>' +
        '<div class="step"><b>3</b><span>Player and parent</span></div>' + F.player + '<div class="f2"><label>Date of birth<input type="date" name="dob"></label><label>Positions<input name="pos" placeholder="Optional"></label></div>' + F.parent + '<label>Current team<input name="ct" placeholder="Optional"></label>', 'Sign up for tryouts') + '</div></div></div></section>';
  };

  P.register = function () {
    return phead('Rostered players', 'Register for the season', 'For players who have been offered a roster spot. No payment is taken on this page.') +
      '<section class="sec"><div class="wrap"><div class="split"><div class="formbox">' + sampleForm('regForm', '<div class="step"><b>1</b><span>Team</span></div><label>Team<select name="team">' + D.teams.map(function (t) { return '<option>' + esc((t.side === 's' ? '' : 'Hitmen ') + t.name) + '</option>'; }).join('') + '</select></label>' +
      '<div class="step"><b>2</b><span>Player</span></div>' + F.player + '<div class="f2"><label>Date of birth<input type="date" name="dob"></label><label>Jersey size<select name="js"><option>Youth M</option><option>Youth L</option><option>Youth XL</option><option>Adult S</option><option>Adult M</option><option>Adult L</option></select></label></div>' +
      '<div class="step"><b>3</b><span>Parent or guardian</span></div>' + F.parent + '<label class="opt" style="grid-template-columns:auto 1fr"><input type="checkbox" required><span>I have read the medical release and the Fielder\u2019s Choice insurance waiver.</span></label>' +
      '<div class="total"><span>Player fee ' + S() + '<br>Paid later through the club\u2019s parent portal</span><b>$0 today</b></div>', 'Submit registration') + '</div>' +
      '<div><h3>Forms the club uses</h3><ul class="bul" style="margin:12px 0 18px"><li>Medical release form</li><li>Fielder\u2019s Choice insurance waiver</li><li>Contract signature page</li><li>Hardship policy</li><li>Sponsorship form and donation letter</li></ul><p class="note">Fees are not posted publicly, so no dollar amount is shown here. The club\u2019s hardship policy offers at least three fundraising events a year, and families can also work at the complex to reduce player fees.</p>' +
      pic('img/fac/awards.webp', 1300, 867, 'Hitmen and Lady Hitmen award winners', '', true) + '<p class="small" style="margin-top:8px">Hitmen and Lady Hitmen award winners.</p></div></div></div></section>';
  };

  P.training = function () {
    return phead('Fielder\u2019s Choice Indoor Sports', 'Training, clinics and lessons', 'Age specific training run by former Hitmen and Lady Hitmen players, and others, who have excelled in college and pro ball.') +
      '<section class="sec"><div class="wrap"><div class="split split--wide"><div><span class="kick">Winter 2026 to 2027</span><h2>All-In Training</h2><p class="lead" style="margin:10px 0 14px">The baseball academy\u2019s winter program at Fielder\u2019s Choice, 801 1st Street East, Milan. Please bring glove, bat and water.</p>' +
      '<table class="tbl"><tr><th>Age group</th><th>Day</th><th>Time</th></tr>' + D.ait.map(function (a) { return '<tr><td><b>' + a[0] + '</b></td><td>' + a[1] + '</td><td>' + a[2] + '</td></tr>'; }).join('') + '</table>' +
      '<p class="small" style="margin-top:8px">Times from the club\u2019s December 2026 training flyer. Develop. Compete. Succeed.</p>' +
      '<div class="grid g2" style="margin-top:16px">' + pic('img/fac/ait-2.webp', 960, 616, 'All-In Training at Fielder\u2019s Choice', '', true) + pic('img/fac/ait-1.webp', 960, 586, 'All-In Training at Fielder\u2019s Choice', '', true) + '</div></div>' +
      '<div><button type="button" class="shot" data-zoom="img/fac/flyer-ait.webp" data-cap="All-In Training times, posted by the club December 7, 2026">' + pic('img/fac/flyer-ait.webp', 1024, 1536, 'All-In Training flyer with times by age group') + '<span class="cap">The club\u2019s flyer. Tap to open.</span></button></div></div></div></section>' +
      '<section class="sec stripes" id="signup"><div class="wrap"><div class="split"><div><span class="kick">Clinics, camp and lessons</span><h2>Sign up</h2><p class="lead" style="margin:10px 0 16px">Position clinics on winter Sundays, the holiday camp, and one on one lessons with Fielder\u2019s Choice instructors.</p>' +
      '<h4>Last winter\u2019s clinics, as posted</h4><ul class="bul" style="margin:8px 0 16px"><li>Catching, with Tyson Blaser</li><li>Infield and outfield, with Brody Harding and Noah Wethington</li><li>Pitching, with Adrian Reese and Ryan Lorber</li><li>Baserunning and situational hitting, with Noah Wethington and Brody Harding</li><li>Free holiday camp for all Hitmen players on December 31</li></ul>' +
      '<p class="note">This winter\u2019s clinic dates and all prices are not posted yet, so the dates and prices in the sign up are ' + S() + '. Clinic times (4:00 to 5:30 for 7U to 10U, 5:30 to 7:00 for 11U to 14U) and camp times are the ones the club used last winter.</p></div>' +
      '<div class="formbox"><form class="form" id="clinicForm" novalidate><div class="step"><b>1</b><span>Player\u2019s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.ages.map(function (a, i) { return '<label><input type="radio" name="age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Tap your sessions</span></div><div class="opts" id="sessOpts"></div><div class="total"><span id="sessCount">No sessions picked</span><b id="sessTotal">$0</b></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div>' + F.player + F.parent + '<div><button class="btn" type="submit">Reserve my spots</button></div><p class="small">Sample form. Nothing is sent, saved or charged.</p></form></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">Fielder\u2019s Choice</span><h2>Instructors</h2></div></div><div class="g-people">' + D.instructors.map(person).join('') + '</div><p class="small" style="margin-top:10px">Instructors as listed by Fielder\u2019s Choice. Photos shown only where the facility\u2019s page names the person.</p>' +
      '<div class="btns"><a class="btn btn--navy" href="facility.html#rent">Cage and HitTrax rental</a></div></div></section>';
  };

  P.facility = function () {
    return phead('Nine diamonds and an indoor home', 'Facilities', 'Everything is owned and operated under the Hitmen umbrella, for baseball and softball play and practice.') +
      '<section class="sec"><div class="wrap"><div class="grid g3">' + D.places.map(function (p) { var dm = { fc: [1300, 731], fields: [960, 639], rangel: [1024, 768] }[p.id]; return '<div class="card" id="' + p.id + '">' + pic(p.img, dm[0], dm[1], p.name, '', true) + '<div class="card__b"><span class="pill">' + p.kind + '</span><h3 style="margin-top:8px">' + esc(p.name) + '</h3><p style="margin:6px 0 8px">' + esc(p.text) + '</p><p class="small">' + p.addr.join('<br>') + '</p></div></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="head"><div><img src="img/fc-logo.png" alt="Fielders Choice logo" style="height:92px;width:auto;margin-bottom:10px"><h2>Inside Fielder\u2019s Choice</h2></div></div><div class="masonry">' + D.facPhotos.slice(0, 9).map(function (f, i) { var dm = [[1300, 731], [1300, 867], [1300, 975], [975, 1300], [1080, 1079], [1300, 689], [1300, 1058], [960, 586], [960, 616]][i]; return '<button type="button" class="shot" data-zoom="' + f[0] + '" data-cap="' + esc(f[1]) + '"><span class="pic" style="--r:' + (dm[1] / dm[0]).toFixed(3) + '"><img loading="lazy" src="' + f[0] + '" alt="' + esc(f[1]) + '"></span><span class="cap">' + esc(f[1]) + '</span></button>'; }).join('') + '</div></div></section>' +
      '<section class="sec stripes" id="rent"><div class="wrap"><div class="split"><div><span class="kick">Rent the building</span><h2>Cage, HitTrax and team rentals</h2><ul class="bul" style="margin:14px 0">' + D.rentals.map(function (r) { return '<li><b>' + r[0] + '.</b> ' + r[1] + '</li>'; }).join('') + '</ul><p class="lead">Need an indoor workout facility? The club lists Dave VanDerGinst at (309) 269-7333 for Fielder\u2019s Choice.</p>' +
      '<p class="small" style="margin-top:10px">Teams that train here include the Hitmen, Lady Hitmen and area high school and travel programs.</p></div>' +
      '<div class="formbox"><form class="form" id="rentForm" novalidate><div class="step"><b>1</b><span>What do you need</span></div><div class="seg"><label><input type="radio" name="k" value="30" checked><span>Single cage</span></label><label><input type="radio" name="k" value="50"><span>Double cage</span></label><label><input type="radio" name="k" value="45"><span>HitTrax</span></label><label><input type="radio" name="k" value="120"><span>Team turf</span></label></div>' +
      '<div class="step"><b>2</b><span>When</span></div><div class="f2"><label>Date<input type="date" name="d" required></label><label>Start time<select name="t"><option>4:00 pm</option><option>5:00 pm</option><option>6:00 pm</option><option>7:00 pm</option><option>8:00 pm</option></select></label></div><label>Length<select name="len" id="rentLen"><option value="1">30 minutes</option><option value="2">1 hour</option><option value="3">90 minutes</option></select></label>' +
      '<div class="total"><span>Estimated ' + S('rate') + '</span><b id="rentTotal">$30</b></div><div class="step"><b>3</b><span>Your details</span></div><div class="f2"><label>Name<input name="n" required></label><label>Mobile<input type="tel" name="p"></label></div><label>Email<input type="email" name="e" required></label><div><button class="btn" type="submit">Request this time</button></div><p class="small">Sample form. Rental rates are not posted, so the rates here are samples. Nothing is sent.</p></form></div></div></div></section>';
  };

  P.tournaments = function () {
    return phead('Hitmen Fields at Epperly Park', 'Tournaments we host', 'Eighteen tournaments are on the 2027 schedule at 1715 78th Avenue West, Rock Island. Most are sanctioned by USSSA.') +
      '<section class="sec"><div class="wrap"><div class="split split--wide"><div><img class="wordmark" src="img/word-fields.png" alt="Hitmen Fields at Epperly Park"><h2 style="margin:14px 0">2027 tournament schedule</h2><div class="rowlist">' + D.tourneys.map(function (t) { return '<div><span class="when">' + t[1] + '</span><span><b>' + esc(t[2]) + '</b>' + (t[3] ? '<span class="res__meta">' + esc(t[3]) + '</span>' : '') + '</span></div>'; }).join('') + '</div>' +
      '<p class="small" style="margin-top:8px">Dates and names from the 2027 schedule on the complex\u2019s site.</p></div>' +
      '<div><button type="button" class="shot" data-zoom="img/fac/flyer-2027.webp" data-cap="2027 Tournament Schedule, Hitmen Fields at Epperly Park">' + pic('img/fac/flyer-2027.webp', 1300, 1102, 'The complex\u2019s 2027 tournament schedule graphic') + '<span class="cap">The complex\u2019s own schedule graphic. Tap to open.</span></button>' +
      '<h3 style="margin:20px 0 8px">Why teams come back</h3><ul class="bul">' + D.tourneyPerks.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div></div></div></section>' +
      '<section class="sec stripes" id="enter"><div class="wrap"><div class="split"><div><span class="kick">Team entry</span><h2>Enter your team</h2><p class="lead" style="margin:10px 0 14px">Pick your division, tap every tournament you want, and the multi tournament discount comes off as you go.</p><p class="note">The discounts are the complex\u2019s own: $50 off for registering by January 1, 2027, $50 off for two tournaments, $75 off for three. Entry fees for 2027 are not posted, so the fees here are ' + S() + ' and use the last fees the complex posted ($375 for 9U to 14U, $250 for 8U kid pitch, $150 for coach pitch).</p>' +
      '<h4 style="margin-top:18px">Tournament Director</h4><p style="margin-top:6px">Jordan Rangel<br>' + D.club.phone + '</p><p class="small">Mail: Hitmen Fields at Epperly Park, PO Box 1112, Milan, IL 61264</p></div>' +
      '<div class="formbox"><form class="form" id="tourForm" novalidate><div class="step"><b>1</b><span>Division</span></div><div class="seg"><label><input type="radio" name="div" value="150"><span>7U/8U coach pitch</span></label><label><input type="radio" name="div" value="250"><span>8U kid pitch</span></label><label><input type="radio" name="div" value="375" checked><span>9U to 14U</span></label></div>' +
      '<div class="step"><b>2</b><span>Tap your tournaments</span></div><div class="opts" id="tourOpts" style="max-height:420px;overflow:auto">' + D.tourneys.map(function (t, i) { return '<label class="opt"><input type="checkbox" value="' + i + '"><span><b>' + esc(t[2]) + '</b><small>' + t[1] + ', 2027</small></span><em></em></label>'; }).join('') + '</div>' +
      '<div class="total"><span id="tourCount">No tournaments picked</span><b id="tourTotal">$0</b></div><div class="step"><b>3</b><span>Team and manager</span></div><div class="f2"><label>Team name<input name="tn" required></label><label>Age and class<input name="ac" placeholder="Example: 11U AA"></label></div><div class="f2"><label>Manager name<input name="mn" required></label><label>Manager email<input type="email" name="me" required></label></div><div><button class="btn" type="submit">Enter my team</button></div><p class="small">Sample form. Nothing is sent, saved or charged.</p></form></div></div></div></section>' +
      '<section class="sec" id="classic"><div class="wrap"><div class="split"><div><img class="wordmark" src="img/word-lh.png" alt="Lady Hitmen"><h2 style="margin:14px 0 10px">The Lady Hitmen Classic</h2><p class="lead">The Lady Hitmen\u2019s own USSSA softball tournament. The 15th annual was April 25 and 26, 2026 at Green Valley Sports Complex.</p><ul class="bul" style="margin-top:12px"><li>Divisions in 2026: 8U Open, 10U B, 11U Open, 12U B, 13U Open, 14U B and High School Open</li><li>Game guarantee and two umpires for all games</li><li>2027 dates have not been posted yet</li></ul><div class="btns"><a class="btn btn--navy" href="contact.html">Ask about the 2027 Classic</a></div></div>' +
      '<div><h3>Questions teams ask</h3><div class="faq" style="margin-top:8px">' + D.tourneyFaq.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div><h3 style="margin:22px 0 8px">Hotels the complex lists</h3><div class="rowlist">' + D.hotels.map(function (h) { return '<div style="grid-template-columns:1fr"><span><b>' + h[0] + '</b><span class="res__meta">' + h[1] + '. ' + h[2] + '.</span></span></div>'; }).join('') + '</div></div></div></div></section>';
  };

  P.coaches = function () {
    function mgrs(s) { return '<table class="tbl tbl--tight"><tr><th>Team</th><th>Manager</th><th>Coaches</th></tr>' + D.teams.filter(function (t) { return t.side === s; }).map(function (t) { return '<tr><td><a href="team.html?t=' + t.id + '"><b>' + esc(t.name) + '</b></a></td><td>' + esc(t.mgr) + '</td><td>' + t.staff.map(esc).join(', ') + '</td></tr>'; }).join('') + '</table>'; }
    function roles(a) { return '<div class="rowlist">' + a.map(function (r) { return '<div style="grid-template-columns:1fr"><span><b>' + esc(r[1]) + '</b><span class="res__meta">' + esc(r[0]) + '</span></span></div>'; }).join('') + '</div>'; }
    return phead('The people', 'Coaches and staff', 'Team managers and coaches, academy instructors and the boards that run the Hitmen.') +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">Instruction</span><h2>Academy instructors</h2></div><a class="more" href="training.html">Training</a></div><div class="g-people">' + D.instructors.map(person).join('') + '</div><p class="small" style="margin-top:10px">Instructors as listed by Fielder\u2019s Choice. Photos shown only where the facility\u2019s page names the person.</p></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><span class="kick">Hitmen Baseball</span><h2 style="margin-bottom:14px">Baseball staff</h2><div style="overflow-x:auto">' + mgrs('b') + '</div><span class="kick" style="margin-top:30px">Lady Hitmen Softball</span><h2 style="margin-bottom:14px">Softball staff</h2><div style="overflow-x:auto">' + mgrs('s') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head"><div><span class="kick">Leadership</span><h2>Boards</h2></div></div><div class="grid g4"><div><h4>Executive Board</h4>' + roles(D.board.exec) + '</div><div><h4>Baseball Advisory Board</h4>' + roles(D.board.bb) + '</div><div><h4>Softball Advisory Board</h4>' + roles(D.board.sb) + '</div><div><h4>Hitmen Fields</h4>' + roles(D.board.complex) + '</div></div><p class="small" style="margin-top:12px">Only filled roles are shown. Each name opens the right person from the back office, so a message never goes to the wrong inbox.</p></div></section>';
  };

  P.about = function () {
    return phead('Since 1991', 'The Hitmen Story', 'Founded in 1991 by the late Brian P. Rangel and Allen \u2018AJ\u2019 Jones, the Quad City Hitmen Baseball and Softball Academy is one of the premier youth baseball and softball organizations in the Midwest.') +
      '<section class="sec"><div class="wrap"><div class="split split--wide"><div><p>The Hitmen have showcased Quad City youth to hundreds of teams across the United States, and have been recognized by the Amateur Athletic Union, the Amateur Softball Association and the United States Specialty Sports Association for outstanding performance and sportsmanship.</p><p>Recent success on and off the fields has allowed the Quad City Hitmen to evolve into the premier organization in the region. The indoor facility, Fielder\u2019s Choice, the acquisition of the Hitmen Fields at Epperly Park, and the introduction of the Lady Hitmen softball program allowed the Hitmen to obtain academy status. The academy now serves the entire community, including youth boys and girls interested in learning the game of baseball or softball.</p><p>Every success enjoyed by our organization is rooted in the hard work and commitment of the young men, women and their parents.</p><h3 style="margin:20px 0 8px">Mission</h3><p>' + esc(D.club.mission) + '</p></div>' +
      '<div>' + pic('img/fac/banks.webp', 1300, 773, '11U Elite scrimmage at Banks Field, 2017', 'pic--cut', true) + '<p class="small" style="margin:8px 0 16px">11U Elite scrimmage at Banks Field, 2017.</p><div class="facts">' + D.honors.map(function (h) { return '<div><b>' + h[0] + '</b><span>' + h[1] + '</span></div>'; }).join('') + '</div></div></div></div></section>' +
      '<section class="sec stripes"><div class="wrap"><span class="kick">The banners</span><h2 style="margin-bottom:16px">19 national championships</h2><div class="titles">' + D.titles.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + esc(t[1]) + '<small>' + esc(t[2]) + '</small></span></div>'; }).join('') + '</div><p class="small" style="margin-top:12px">The Lady Hitmen earned their first USSSA State title in 2014 and have followed it with three more, plus runner up finishes at the USSSA World Series and the NSA World Series.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="split"><div><span class="kick">Each season</span><h2 style="margin-bottom:12px">Academy awards</h2><ul class="bul"><li>Brian P. Rangel Player of the Year Award</li><li>Legacy Award</li><li>Ryan Murdock Passion Award (baseball) and Caleb Neff Passion Award (softball)</li><li>Tyson Blaser Commitment Award</li><li>Competitive Edge Award</li><li>Sportsmanship Award</li></ul><div style="margin-top:16px">' + pic('img/fac/awards.webp', 1300, 867, 'Hitmen and Lady Hitmen award winners', '', true) + '</div></div>' +
      '<div><span class="kick">Hitmen Love</span><h2 style="margin-bottom:12px">Giving back</h2><ul class="bul">' + D.love.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul><h3 style="margin:24px 0 8px">Sponsor a season</h3><p>' + esc(D.sponsorsText) + '</p><div class="btns"><a class="btn" href="contact.html?topic=sponsor">Become a sponsor</a></div></div></div></div></section>' +
      '<section class="sec sec--paper"><div class="wrap"><div class="head"><div><span class="kick">From the archive</span><h2>Banners from past seasons</h2></div><a class="more" href="photos.html">All photos</a></div><div class="masonry">' + D.archive.slice(0, 6).map(shot).join('') + '</div></div></section>';
  };
  function shot(a) { return '<button type="button" class="shot" data-zoom="' + a.src + '" data-cap="' + esc(a.cap) + '"><span class="pic" style="--r:' + (a.h / a.w).toFixed(3) + '"><img loading="lazy" src="' + a.src + '" alt="' + esc(a.cap) + '"></span><span class="cap">' + esc(a.cap) + '</span></button>'; }

  P.photos = function () {
    var cur = D.results.filter(function (r) { return r[0] && r[1] >= '2026'; }).slice(0, 30).map(function (r) { var d = D.tdims[r[0]]; return { src: 'img/t/' + r[0] + '.webp', w: d[0], h: d[1], cap: r[5] + ', ' + PL[r[6]].toLowerCase() + ', ' + r[7] + ' (' + r[2] + ')' }; });
    var fac = D.facPhotos.map(function (f) { return { src: f[0], cap: f[1], w: 4, h: 3 }; });
    return phead('Photos', 'Team photos', 'Team photos the club posted. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="filters" id="phf"><button class="on" data-g="g1">2026 season</button><button data-g="g2">Facilities and training</button><button data-g="g3">Archive</button></div>' +
      '<div class="masonry" id="g1">' + cur.map(shot).join('') + '</div><div class="masonry" id="g2" hidden>' + fac.map(function (f) { return '<button type="button" class="shot" data-zoom="' + f.src + '" data-cap="' + esc(f.cap) + '"><img loading="lazy" src="' + f.src + '" alt="' + esc(f.cap) + '" style="width:100%;height:auto"><span class="cap">' + esc(f.cap) + '</span></button>'; }).join('') + '</div><div class="masonry" id="g3" hidden>' + D.archive.map(shot).join('') + '</div></div></section>';
  };

  P.news = function () {
    return phead('News', 'From the Hitmen', 'Recent posts from the academy.') + '<section class="sec"><div class="wrap"><div class="masonry">' + D.news.map(function (n) {
      var im = '';
      if (n.img) { var m = n.img.match(/t\/(\w+)\.webp/), d = m ? D.tdims[m[1]] : null; im = d ? tp(m[1], n.t, '', true) : pic(n.img, n.img.indexOf('dugout') > 0 ? 960 : 960, n.img.indexOf('dugout') > 0 ? 639 : 616, n.t, '', true); }
      return '<article class="card">' + im + '<div class="card__b"><span class="small">' + n.d + '</span><h3 style="margin:4px 0 8px">' + esc(n.t) + '</h3><p style="margin:0">' + esc(n.p) + '</p>' + (n.link ? '<div style="margin-top:10px"><a class="more" style="font-size:15px" href="' + n.link[0] + '">' + n.link[1] + '</a></div>' : '') + '</div></article>';
    }).join('') + '</div></div></section>';
  };

  P.contact = function () {
    var topic = qs.get('topic');
    return phead('Contact', 'Get in touch', 'Questions about tryouts, tournaments, training or sponsoring the academy.') +
      '<section class="sec"><div class="wrap"><div class="split"><div class="formbox">' + sampleForm('contactForm', '<label>What is this about<select name="topic"><option>Baseball tryouts</option><option>Softball tryouts</option><option>Tournaments at Hitmen Fields</option><option>Training and lessons</option><option>Cage rental</option><option' + (topic === 'sponsor' ? ' selected' : '') + '>Sponsorship</option><option>Something else</option></select></label><div class="f2"><label>Your name<input name="n" required></label><label>Email<input type="email" name="e" required></label></div><label>Mobile<input type="tel" name="p"></label><label>Message<textarea name="m" required></textarea></label>', 'Send message') + '</div>' +
      '<div><h3>Academy contact</h3><p style="margin-top:8px">Jordan Rangel<br>' + D.club.phone + '<br>' + D.club.email + '</p><p class="small">The phone and email the club lists on its public Facebook page.</p>' +
      '<div class="grid g2" style="margin-top:18px"><div><h4>Baseball mail</h4><p style="margin-top:6px">' + D.club.mailBB.join('<br>') + '</p></div><div><h4>Softball mail</h4><p style="margin-top:6px">' + D.club.mailSB.join('<br>') + '</p></div></div>' +
      '<h3 style="margin:22px 0 8px">Where to find us</h3><div class="rowlist">' + D.places.map(function (p) { return '<a href="facility.html#' + p.id + '" style="grid-template-columns:1fr"><span><b>' + esc(p.name) + '</b><span class="res__meta">' + p.addr.join(', ') + '</span></span></a>'; }).join('') + '</div>' +
      '<div class="btns"><a class="btn btn--line" href="' + D.club.fb + '" rel="noopener">Facebook</a><a class="btn btn--line" href="' + D.club.ig + '" rel="noopener">Instagram</a></div></div></div></div></section>';
  };

  app.innerHTML = shell((P[page] || P.home)());

  /* ---------- behaviour ---------- */
  var burger = document.getElementById('burger'), drawer = document.getElementById('drawer');
  burger.addEventListener('click', function () { var o = drawer.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  var lb = document.getElementById('lb');
  function closeLb() { lb.classList.remove('open'); lb.querySelector('img').removeAttribute('src'); }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]');
    if (z) { lb.querySelector('img').src = z.getAttribute('data-zoom'); lb.querySelector('img').alt = z.getAttribute('data-cap') || ''; lb.querySelector('p').textContent = z.getAttribute('data-cap') || ''; lb.classList.add('open'); return; }
    if (e.target.closest('#lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  function finish(form, extra) {
    var bad = form.querySelector(':invalid'); if (bad) { bad.focus(); if (bad.reportValidity) bad.reportValidity(); return; }
    var box = document.createElement('div'); box.className = 'done'; box.setAttribute('role', 'status');
    box.innerHTML = '<h3>Thanks. This is a sample site.</h3><p>Nothing was sent, saved or charged.' + (extra ? ' ' + extra : '') + ' On the live site this would go straight to the Hitmen.</p>';
    form.parentNode.replaceChild(box, form); box.scrollIntoView({ block: 'center' });
  }
  Array.prototype.forEach.call(document.querySelectorAll('form.sample-form'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); finish(f); }); });

  /* results filter */
  var rlist = document.getElementById('rlist');
  if (rlist) {
    var st = { s: side || '', y: '2026' };
    var draw = function () { var a = D.results.filter(function (r) { return (!st.s || r[3] === st.s) && r[1].slice(0, 4) === st.y; }); rlist.innerHTML = a.map(resCard).join(''); document.getElementById('rcount').textContent = a.length + ' top finishes, ' + a.filter(function (r) { return r[6] === 1; }).length + ' titles' + (st.y === '2025' ? ' (December 2025 results are listed with 2025)' : ''); };
    document.getElementById('rf').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-s')) st.s = b.getAttribute('data-s'); else st.y = b.getAttribute('data-y'); Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c.hasAttribute('data-s') ? c.getAttribute('data-s') === st.s : c.getAttribute('data-y') === st.y); }); draw(); });
    draw();
  }
  /* players filter */
  var pf = document.getElementById('pf');
  if (pf) pf.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var f = b.getAttribute('data-f'); Array.prototype.forEach.call(pf.children, function (c) { c.classList.toggle('on', c === b); }); Array.prototype.forEach.call(document.querySelectorAll('#plist .chip'), function (c) { c.hidden = !!f && c.getAttribute('data-t') !== f; }); });
  /* photo tabs */
  var phf = document.getElementById('phf');
  if (phf) phf.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(phf.children, function (c) { c.classList.toggle('on', c === b); document.getElementById(c.getAttribute('data-g')).hidden = c !== b; }); });
  /* tryout ages */
  var tryAge = document.getElementById('tryAge');
  if (tryAge) { var fillAges = function () { var s = document.querySelector('#tryForm [name=side]:checked').value; var a = s === 's' ? ['8U', '9U', '10U', '11U', '12U', '14U', '16U', '18U'] : ['5/6U developmental', '7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U']; tryAge.innerHTML = a.map(function (x) { return '<option>' + x + '</option>'; }).join(''); }; fillAges(); document.getElementById('tryForm').addEventListener('change', function (e) { if (e.target.name === 'side') fillAges(); }); }
  /* clinic sign up */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var so = document.getElementById('sessOpts'), picked = {};
    var drawS = function () { var ai = +cf.querySelector('[name=age]:checked').value; so.innerHTML = D.sessions.map(function (s) { return '<label class="opt' + (picked[s.id] ? ' on' : '') + '"><input type="checkbox" value="' + s.id + '"' + (picked[s.id] ? ' checked' : '') + '><span><b>' + esc(s.t) + '</b><small>' + esc(s.day) + (s.time[ai] ? ', ' + s.time[ai] : '') + ' \u00b7 ' + esc(s.who) + ' \u00b7 Sample date</small></span><em>' + (s.price ? '$' + s.price + '<small>Sample</small>' : 'Free') + '</em></label>'; }).join(''); tot(); };
    var tot = function () { var n = 0, t = 0; D.sessions.forEach(function (s) { if (picked[s.id]) { n++; t += s.price; } }); document.getElementById('sessCount').innerHTML = n ? n + (n === 1 ? ' session' : ' sessions') + ' \u00b7 sample prices' : 'No sessions picked'; document.getElementById('sessTotal').textContent = '$' + t; };
    cf.addEventListener('change', function (e) { if (e.target.name === 'age') drawS(); else if (e.target.type === 'checkbox') { picked[e.target.value] = e.target.checked; e.target.closest('.opt').classList.toggle('on', e.target.checked); tot(); } });
    cf.addEventListener('submit', function (e) { e.preventDefault(); var n = Object.keys(picked).filter(function (k) { return picked[k]; }).length; if (!n) { document.getElementById('sessCount').textContent = 'Pick at least one session'; so.scrollIntoView({ block: 'center' }); return; } finish(cf, n + (n === 1 ? ' session was' : ' sessions were') + ' in your list.'); });
    drawS();
  }
  /* tournament entry */
  var tf = document.getElementById('tourForm');
  if (tf) {
    var calc = function () { var fee = +tf.querySelector('[name=div]:checked').value, n = 0; Array.prototype.forEach.call(tf.querySelectorAll('#tourOpts .opt'), function (o) { var c = o.querySelector('input'); o.classList.toggle('on', c.checked); o.querySelector('em').innerHTML = '$' + fee + '<small>Sample</small>'; if (c.checked) n++; }); var disc = (n ? 50 : 0) + (n === 2 ? 50 : n >= 3 ? 75 : 0), t = Math.max(0, n * fee - disc); document.getElementById('tourCount').innerHTML = n ? n + (n === 1 ? ' tournament' : ' tournaments') + ' \u00b7 $' + disc + ' in discounts \u00b7 sample fees' : 'No tournaments picked'; document.getElementById('tourTotal').textContent = '$' + t; return n; };
    tf.addEventListener('change', calc); calc();
    tf.addEventListener('submit', function (e) { e.preventDefault(); var n = calc(); if (!n) { document.getElementById('tourCount').textContent = 'Pick at least one tournament'; return; } finish(tf, n + (n === 1 ? ' tournament was' : ' tournaments were') + ' in your entry.'); });
  }
  /* rental */
  var rf2 = document.getElementById('rentForm');
  if (rf2) { var rc = function () { document.getElementById('rentTotal').textContent = '$' + (+rf2.querySelector('[name=k]:checked').value * +document.getElementById('rentLen').value); }; rf2.addEventListener('change', rc); rc(); rf2.addEventListener('submit', function (e) { e.preventDefault(); finish(rf2); }); }
})();
