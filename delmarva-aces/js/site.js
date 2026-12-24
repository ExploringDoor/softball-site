/* Delmarva Aces sample site. Plain JS, no build step. data.js and lists.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.ACES, C = D.club, TEAMS = window.ACES_TEAMS, COMMITS = window.ACES_COMMITS, GAL = window.ACES_GALLERY || [];
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var NOTE = 'Sample site built for Delmarva Aces Travel Baseball by Main Line Web Design. Not the club\'s official site.';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function pip() { return '<i class="pip" aria-hidden="true"></i>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + pip() + '<span>' + t + '</span></p>'; }
  function ix(l) { return '<span class="ace__ix" aria-hidden="true">' + l + pip() + '</span>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function loc(id) { return D.locations.filter(function (l) { return l.id === id; })[0]; }
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function initials(n) { var p = n.replace(/[^A-Za-z' ]/g, '').split(' ').filter(Boolean); return (p[0] ? p[0][0] : '') + (p.length > 1 ? p[p.length - 1][0] : ''); }
  function money(n) { return '$' + n; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, link) { return '<div class="hd2">' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function hero(title, sub, crumb) { return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Delmarva Aces') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>'; }
  function field(id, label, type, extra, full) { return '<div class="fld' + (full ? ' fld--full' : '') + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, full) { return '<div class="fld' + (full ? ' fld--full' : '') + '"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, lines, back) { return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3><p>This is a sample site, so nothing was sent and nothing was charged. On the live site this would go straight to the Aces office and the family would get a confirmation email.</p><ul>' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul><a class="btn btn--orange" href="' + (back || location.pathname.split('/').pop()) + '">Start over</a></div>'; }
  var AGES = D.ages.map(function (a) { return a.id; });
  function teamsOf(age) { return TEAMS.filter(function (t) { return t.age === age; }); }
  function coachLine(t) { return t.coaches.length ? t.coaches.join(', ') : ''; }
  function shortAge(t) { var m = t.name.match(/^(\d+)U/); return m ? m[1] + 'U' : 'DCP'; }

  var NAV = [['teams.html', 'Teams'], ['dcp.html', 'DCP Showcase'], ['commits.html', 'Alumni'], ['training.html', 'Training'], ['camps.html', 'Camps'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['players.html', 'Players board'], ['facility.html', 'Facilities'], ['about.html', 'About the Aces'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Delmarva Aces home"><img src="img/logo.png" alt="" width="300" height="253"><b><span>Delmarva</span>Aces</b></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--orange hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i aria-hidden="true"></i><em>Menu</em><span class="sr">Open menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '<a href="' + C.store + '" target="_blank" rel="noopener">Team store</a></div>' +
      '<p class="sheet__call">Aces office: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__top"><img src="img/logo.png" alt="" width="300" height="253" loading="lazy"><div><b>Delmarva Aces</b><span>9810 Hammond Road, Bishopville, MD &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></span></div></div>' +
      '<nav class="ft__links" aria-label="Footer">' + [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['commits.html', 'Alumni'], ['camps.html', 'Camps'], ['facility.html', 'Facilities'], ['news.html', 'News'], ['contact.html', 'Contact']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__note">' + NOTE + '</p></div></footer>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + eyebrow('Join the orange and black') + '<h2>Find your team at the Aces</h2><p>The 2026-27 tryouts ran from June to August in Maryland and Delaware. Tell us about your player and we will point you to the right age group and location.</p></div><div class="cta__btns"><a class="btn btn--ink" href="tryouts.html">Tryout dates and sign up</a><a class="btn btn--line" href="contact.html">Contact the office</a></div></div></section>';
  }

  function teamCard(t) {
    var l = loc(t.loc), c = coachLine(t);
    return '<a class="tcard tcard--' + t.loc + '" href="team.html?t=' + t.id + '" data-loc="' + t.loc + '"><span class="tcard__n">' + shortAge(t) + '</span><h3>' + esc(t.name) + '</h3><p>' + l.name + (c ? ' &middot; Coach ' + esc(c) : '') + '</p><span class="tcard__go" aria-hidden="true"></span></a>';
  }
  function staffPic(s, ratio) {
    return '<div class="pic stf__p" style="aspect-ratio:' + (ratio || '4/5') + '">' + (s.id ? '<img src="img/staff/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 20%') + '">' : '<span class="mono2">' + initials(s.name) + '</span>') + '</div>';
  }
  function commitRow(c) {
    return '<div class="brow" data-y="' + c[5] + '" data-d="' + esc(c[2]) + '" data-s="' + esc((c[0] + ' ' + c[1] + ' ' + c[4]).toLowerCase()) + '"><span class="mono" aria-hidden="true">' + initials(c[0]) + '</span><b>' + esc(c[0]) + '<span class="yr">' + c[5] + '</span></b><span><em>' + esc(c[1]) + '</em> &middot; ' + esc(c[2]) + (c[4] ? ' &middot; ' + esc(c[4]) : '') + '</span></div>';
  }
  function quote(q) { return '<blockquote class="q"><p>' + esc(q[0]) + '</p><footer>' + esc(q[1]) + '<span>' + esc(q[2]) + '</span></footer></blockquote>'; }

  /* Every dated thing the club has posted for this winter, in one list. */
  function upcoming() {
    var ev = [
      ['2026-12-28', 'Holiday Softball Camp', 'Two days, 9 AM to 2 PM, Bishopville. Softball 8U to 14U', 'Camp', 'camps.html#softball'],
      ['2026-12-29', 'Elite Winter Field Hockey Camp', '9 AM to 2 PM, Bishopville. 7U to 16U', 'Camp', 'camps.html#fieldhockey'],
      ['2027-01-02', 'The Catchers Blueprint with Eddy Rodriguez', 'Two-day catching camp, Bishopville', 'Camp', 'camps.html#catchers'],
      ['2027-01-24', 'Bishopville team practices, block 3 begins', 'Runs to March 6', 'Practice', 'schedule.html#winter'],
      ['2027-01-30', 'Middletown team practices, block 3 begins', 'Runs to Feb. 28', 'Practice', 'schedule.html#winter'],
      ['2027-02-07', 'Dover team practices, block 2 begins', 'Runs to Feb. 28', 'Practice', 'schedule.html#winter']
    ];
    ev.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    return ev;
  }
  function evRow(e) { return '<a class="ev" href="' + e[4] + '">' + tile(e[0]) + '<div><h3>' + e[1] + '</h3><p>' + e[2] + '</p></div><span class="ev__tag">' + e[3] + '</span></a>'; }
  function nextUp(n) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var all = upcoming(), fut = all.filter(function (e) { return dt(e[0]) >= now; });
    return (fut.length >= 3 ? fut : all.slice(-n)).slice(0, n);
  }

  var P = {};

  P.home = function () {
    var recent = COMMITS.filter(function (c) { return c[5] === '2027' || c[5] === '2028'; }).slice(0, 10);
    var d1 = COMMITS.filter(function (c) { return c[2] === 'NCAA D1'; }).length;
    return '<div class="top">2023 Power 101.7 Youth Sports Organization of the Year</div>' +
      '<section class="hero"><div class="hero__in">' +
      '<div class="pic hero__pic"><img src="img/hero.webp" alt="A catcher works on the Aces logo turf inside the Bishopville facility" fetchpriority="high" style="object-position:55% 60%"></div>' +
      '<div class="hero__txt">' + eyebrow('Bishopville, MD &middot; Middletown, DE') +
      '<h1>Setting the <em>standard</em> on Delmarva since 2014</h1>' +
      '<p class="hero__sub">Travel baseball from 8U to 18U, the Delmarva College Prospects showcase program, a four-month offseason academy and two indoor facilities.</p>' +
      '<div class="row"><a class="btn btn--orange" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div>' +
      '</div></section>' +

      sec('sec--bone sec--tight', '<div class="aces">' +
        '<a class="ace" href="commits.html">' + ix('A') + '<b>' + COMMITS.length + '</b><span>college commitments on the Aces list</span></a>' +
        '<a class="ace ace--ink" href="teams.html">' + ix('A') + '<b>' + TEAMS.length + '</b><span>teams with their own page</span></a>' +
        '<a class="ace" href="commits.html#pro">' + ix('A') + '<b>2</b><span>Aces selected in the MLB Draft</span></a>' +
        '<a class="ace ace--ink" href="about.html#history">' + ix('A') + '<b>1,000</b><span>wins reached in June 2018</span></a>' +
        '</div>') +

      sec('', hd2('This winter', 'What is next', '', ['schedule.html', 'Full winter schedule']) + '<div class="evlist evgrid">' + nextUp(6).map(evRow).join('') + '</div>') +

      sec('sec--bone', hd2('8U to 18U', 'Pick an age group', 'Every Aces team has its own page with its coach, its home facility and its roster.') +
        '<div class="agegrid">' + AGES.filter(function (a) { return a !== 'DCP'; }).map(function (a) { return '<a class="agec" href="teams.html#' + a + '">' + pip() + '<b>' + (a === '15U-18U' ? '15U+' : a) + '</b><span>' + teamsOf(a).length + ' teams</span></a>'; }).join('') +
        '<a class="agec agec--dcp" href="dcp.html"><div><b>Delmarva College Prospects</b><span>' + teamsOf('DCP').length + ' showcase teams, classes of 2027 to 2029</span></div>' + pip() + '</a></div>') +

      sec('sec--ink', '<div class="split split--top"><div>' + hd2('Next level Aces', COMMITS.length + ' Aces have committed to college baseball', 'Classes of 2015 to 2028, ' + d1 + ' of them to NCAA Division I programs. Every name, college and high school is on the list.', ['commits.html', 'See the whole list']) +
        '<div class="pro">' + proCards() + '</div></div>' +
        '<div><div class="board">' + recent.slice(0, 7).map(commitRow).join('') + '</div><p class="fine">The seven most recent names on the club\'s commitment list.</p></div></div>') +

      sec('', '<div class="split"><div>' + hd2('For college coaches', 'Find an Ace in two taps', 'A players board for every DCP and high school age roster, searchable by name and team, plus a sample of the recruiting page each player would get.') + '<div class="row"><a class="btn btn--ink" href="players.html">Open the players board</a><a class="btn btn--line" href="player.html">See a sample player page</a></div></div>' + pcard() + '</div>') +

      sec('sec--bone', hd2('Train like an Ace', 'Academy, speed, lessons and Lil Aces', 'The Winter Baseball Academy is included for every player on an Aces travel team, and open to everyone else.') +
        '<div class="lgrid">' +
        '<div class="lcard">' + pic('img/academy.webp', 3, 2, 'Aces players watch a hitting readout with an instructor', '', '') + '<div class="lcard__b"><h3>Offseason academy</h3><b>November to February, ages 8 to 18</b><p>Pitching, hitting, fielding and base running in small groups, with Trackman, Hittrax and tested leaderboards.</p><a class="lnk" href="training.html">Academy and speed work</a></div></div>' +
        '<div class="lcard">' + pic('img/fac/b1.webp', 3, 2, 'Pitching mounds on the turf at the Bishopville facility') + '<div class="lcard__b"><h3>Lessons and Lil Aces</h3><b>Private lessons from $40. Lil Aces for ages 5 to 7</b><p>Price a lesson by group size and length, or start a five year old in the Lil Aces academy.</p><a class="lnk" href="training.html#lessons">Price a lesson</a><a class="lnk" href="training.html#lil">Lil Aces</a></div></div>' +
        '</div>') +

      sec('', hd2('Two indoor homes', 'Bishopville and Middletown', '', ['facility.html', 'Tour the facilities']) + '<div class="lgrid">' + locCards() + '</div>') +

      sec('sec--bone', hd2('Staff', 'Instructors who have been there', 'Instructors with MiLB, international, independent and college baseball experience.', ['coaches.html', 'All coaches and instructors']) +
        '<div class="sgrid">' + D.staff.filter(function (s) { return ['dw', 'knupp', 'chase', 'carey'].indexOf(s.id) > -1; }).map(function (s) { return '<a class="smini" href="coaches.html#' + slug(s.name) + '">' + staffPic(s) + '<b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span></a>'; }).join('') + '</div>') +

      sec('sec--ink', hd2('A.C.E.S.', 'Four aces. Four core values.') + '<div class="vals">' + D.values.map(function (v) { return '<div class="val">' + ix(v[0]) + '<h3>' + v[1] + '</h3><p>' + esc(v[2]) + '</p></div>'; }).join('') + '</div>') +

      sec('', hd2('Aces families', 'What parents and players say') + '<div class="ribbon" tabindex="0" aria-label="Testimonials, swipe sideways">' + D.quotes.slice(0, 6).map(quote).join('') + '</div>') +

      (GAL.length ? sec('sec--bone', hd2('Orange and black', 'From the Aces gallery', '', ['photos.html', 'All ' + GAL.length + ' photos']) + '<div class="ribbon" tabindex="0" aria-label="Photos, swipe sideways">' + GAL.filter(function (g) { return g[4]; }).slice(0, 10).map(function (g) { return '<div class="pic" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="img/photos/' + g[0] + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + g[0] + '.webp" alt="' + esc(g[5] || 'Delmarva Aces photo') + '" loading="lazy"></div>'; }).join('') + '</div>') : '') +
      cta();
  };
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-'); }
  function proCards() {
    return '<div class="procard">' + ix('A') + '<h3>Mason Fluharty</h3><p>Aces class of 2019. Selected by the <b>Toronto Blue Jays</b> in the fifth round (158th overall) of the 2022 MLB Draft, out of Liberty.</p></div>' +
      '<div class="procard">' + ix('A') + '<h3>Hayden Snelsire</h3><p>Aces class of 2019. Selected by the <b>Tampa Bay Rays</b> in the 17th round of the 2023 MLB Draft, out of Randolph-Macon.</p></div>';
  }
  function pcard() {
    var s = D.samplePlayer;
    return '<a class="pcard" href="player.html">' + ix('A') + '<span class="pcard__yr">Class of ' + s.grad + '</span><div class="pcard__mono">SP</div><h3>' + s.name + '</h3><p>' + s.pos + ' &middot; ' + s.team + '</p>' + smp('Sample player') + '</a>';
  }
  function locCards() {
    return '<div class="lcard">' + pic('img/fac/b3.webp', 3, 2, 'The Aces logo in the turf at the Bishopville facility') + '<div class="lcard__b"><h3>Aces Main</h3><b>9810 Hammond Road, Bishopville, MD 21813</b><p>The Delmarva Aces Baseball Complex: 8,000 square feet of turf, six pitching mounds and a Phase 2 expansion planned around a Trackman data cage.</p><a class="lnk" href="facility.html#main">See Bishopville</a><a class="lnk" href="' + loc('main').map + '" target="_blank" rel="noopener">Directions</a></div></div>' +
      '<div class="lcard">' + pic('img/fac/m1.webp', 3, 2, 'Cages and turf at the Middletown facility') + '<div class="lcard__b"><h3>Aces North</h3><b>100 Patriot Drive, Middletown, DE 19709</b><p>Nearly 7,000 square feet with two full cages, three pitching tunnels, a weight room and Hittrax. Team practices in Middletown and Dover.</p><a class="lnk" href="facility.html#north">See Middletown</a><a class="lnk" href="' + loc('north').map + '" target="_blank" rel="noopener">Directions</a></div></div>';
  }

  P.teams = function () {
    return hero('Teams', TEAMS.length + ' Aces teams from 8U to 18U, at two locations. Tap a team for its coach and roster.', 'Travel baseball') +
      sec('', '<div class="chips" id="locChips" role="group" aria-label="Filter by location"><button class="chip" aria-pressed="true" data-l="">All teams</button><button class="chip" aria-pressed="false" data-l="main">Aces Main (Maryland)</button><button class="chip" aria-pressed="false" data-l="north">Aces North (Delaware)</button></div>' +
        '<p class="key"><span><i></i>Aces Main, Bishopville</span><span><i class="n"></i>Aces North, Middletown and Dover</span></p>' +
        D.ages.map(function (a) {
          var ts = teamsOf(a.id);
          return '<div class="ageblock" id="' + a.id + '"><div class="ageblock__h"><h2>' + (a.id === 'DCP' ? 'DCP Showcase' : a.id) + '</h2><span>' + ts.length + ' teams</span></div><p>' + a.blurb + (a.id === 'DCP' ? ' <a class="lnk" href="dcp.html">About the DCP program</a>' : '') + '</p><div class="tgrid">' + ts.map(teamCard).join('') + '</div></div>';
        }).join('') +
        '<p class="fine fine--box">Team names, coaches and rosters are the ones on the club\'s own team pages, read on Dec 24, 2026. The roster pages the club links to are from the 2025-26 season. Lil Aces (ages 5 to 7) and the four new softball teams are on the <a href="training.html#lil">training</a> and <a href="tryouts.html">tryouts</a> pages.</p>') + cta();
  };

  P.team = function () {
    var t = team(qs('t')) || TEAMS[0], l = loc(t.loc), age = D.ages.filter(function (a) { return a.id === t.age; })[0];
    document.title = 'Aces ' + t.name + ' | Delmarva Aces';
    var facts = [['Team', 'Delmarva Aces ' + t.name], ['Program', t.age === 'DCP' ? 'Delmarva College Prospects (showcase)' : 'Aces travel baseball, ' + t.age], ['Location', l.name + ', ' + l.place], [t.coaches.length > 1 ? 'Coaches' : 'Coach', t.coaches.length ? esc(t.coaches.join(' and ')) : '<em class="open">Ready for the club to add</em>'], ['Trains at', l.addr]];
    if (t.cls) facts.splice(2, 0, ['Class', String(t.cls)]);
    var ros = t.players.length ?
      '<ol class="roster">' + t.players.map(function (p) { var cm = t.hs ? commitOf(p) : null; return '<li><span>' + esc(p) + (cm ? '<small>Committed: ' + esc(cm[1]) + '</small>' : '') + '</span></li>'; }).join('') + '</ol>' +
      '<p class="fine">' + (t.hs ? 'Names as listed on the club\'s 2025-26 roster page for this team. The club does not post jersey numbers or positions, so none are shown.' : 'First name and last initial only for players 14 and under. Names are from the club\'s 2025-26 roster page for this team.') + '</p>' :
      '<ol class="roster"><li><span>Sample Player ' + smp() + '</span></li></ol><p class="fine">The club\'s link for this team opens an older roster, so no names are shown. This page is ready for the current one.</p>';
    return hero('Aces ' + esc(t.name), l.name + ' &middot; ' + l.place, '<a href="teams.html#' + t.age + '">Teams</a> &middot; ' + (t.age === 'DCP' ? 'DCP Showcase' : t.age)) +
      sec('', '<div class="split split--top"><div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><div class="row"><a class="btn btn--orange" href="tryouts.html">Try out for this team</a><a class="btn btn--line" href="' + l.map + '" target="_blank" rel="noopener">Directions</a></div></div>' +
        '<div>' + (t.age === 'DCP' ? pic('img/photos/a019.webp', 4, 3, 'Aces players on the bench in the dugout', '', 'img/photos/a019.webp') + '<p class="cap">From the club\'s DCP photo gallery. This team\'s own photo goes here.</p></div></div>' : pic(t.loc === 'main' ? 'img/fac/b4.webp' : 'img/fac/m2.webp', 3, 2, t.loc === 'main' ? 'Inside the Aces Bishopville facility' : 'Inside the Aces Middletown facility') + '<p class="cap">' + (t.loc === 'main' ? 'The Aces Bishopville Facility, where this team trains.' : 'The Aces Middletown Facility. The team\'s own photo goes here.') + '</p></div></div>')) +
      sec('sec--bone', hd2('2025-26 roster', t.players.length ? t.players.length + ' players' : 'Roster') + ros + (t.hs ? '<p class="fine">College coaches: <a href="players.html?team=' + t.id + '">open this roster on the players board</a>.</p>' : '')) +
      sec('', '<div class="split split--top"><div>' + hd2(t.age === 'DCP' ? 'Showcase baseball' : t.age + ' at the Aces', 'About this age group') + '<p class="prose">' + age.blurb + '</p></div><div>' + eyebrow('Every Aces player') + '<ul class="ticks"><li>Year-round team practices</li><li>The four-month offseason academy, included in team fees</li><li>Monday and Friday speed and agility workouts</li>' + (t.hs || t.age === '11U' || t.age === '12U' || t.age === '13U' || t.age === '14U' ? '<li>Data evaluations for players 11U and older: pitching, hitting, defense and explosion testing</li>' : '') + '</ul><div class="row"><a class="btn btn--ink" href="schedule.html">Winter schedule</a><a class="btn btn--line" href="training.html">Training</a></div></div></div>') + cta();
  };
  function commitOf(name) { var m = COMMITS.filter(function (c) { return c[0].toLowerCase() === name.toLowerCase() && +c[5] >= 2026; }); return m.length === 1 ? m[0] : null; }

  P.dcp = function () {
    var ts = teamsOf('DCP');
    return hero('Delmarva College Prospects', 'The Aces showcase program. Our DCP teams have placed over 260 players into college baseball since 2017.', 'DCP Showcase') +
      sec('', '<div class="split split--top"><div>' + pic('img/photos/a028.webp', 4, 3, 'Aces players along the dugout rail', '', 'img/photos/a028.webp') + '<p class="cap">From the club\'s DCP photo gallery.</p><div class="prose" style="margin-top:20px"><p>The DCP program features nine showcase teams, all of which play the national and regional events for PBR, Perfect Game, Prospect Select and other college recruited events.</p><p>The teams play in front of hundreds of college scouts each summer, showcasing their skills up and down the East Coast. They are made up of the majority of the top players in each graduation class on Delmarva.</p><div class="row"><a class="btn btn--orange" href="players.html">Players board</a><a class="btn btn--line" href="commits.html">College commitments</a></div></div></div>' +
        '<div><ul class="tl"><li><b>2016</b><span>The first Delmarva College Prospect Baseball Showcase takes place in June.</span></li><li><b>2017</b><span>A perfect 19 of 19 high school graduates commit to play college baseball.</span></li><li><b>2019</b><span>DCP Rawlings 2020 and 2021 National combine to go 11-2-2 at Perfect Game WWBA National championship events.</span></li><li><b>2022</b><span>Four players named to the PBR Futures Games Mid-Atlantic squad: Nate Arterbridge, AJ Kolb, Andrew Steinhaus and Brady Wardell.</span></li><li><b>2026</b><span>129 players tested at the seventh-annual DCP Battlegrounds in October.</span></li></ul><p class="fine">Results shown are highlights from the club\'s own history page.</p></div></div>') +
      sec('sec--bone', hd2('2025-26 teams', 'Nine DCP teams') + '<div class="tgrid">' + ts.map(teamCard).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd2('DCP x PBR Scout Day', 'Real data on every player', 'Nearly 1,800 pitches from 66 pitchers and close to 1,300 swings were tracked at the October 2026 Battlegrounds. The same tests are open to every Aces player 11U and older, included in the program.') + '<a class="lnk" href="news.html?a=scout-day">Read the recap</a></div><div><ul class="ticks">' + D.academy.tests.map(function (x) { return '<li><b>' + x[0] + '.</b> ' + x[1] + '</li>'; }).join('') + '</ul></div></div>') + cta();
  };

  P.players = function () {
    var hs = TEAMS.filter(function (t) { return t.hs && t.players.length; }), rows = [], pre = qs('team') || '';
    hs.forEach(function (t) { t.players.forEach(function (p) { rows.push([p, t]); }); });
    rows.sort(function (a, b) { var x = a[0].split(' ').slice(-1)[0], y = b[0].split(' ').slice(-1)[0]; return x < y ? -1 : x > y ? 1 : 0; });
    return hero('Players board', 'For college coaches. Every player on the club\'s DCP and high school age rosters, ' + rows.length + ' names.', 'Recruiting') +
      sec('', '<div class="tools"><div><label class="sr" for="pq">Search players</label><input class="search" id="pq" type="search" placeholder="Search a name or team" autocomplete="off"></div>' +
        '<div class="chips" id="teamChips" role="group" aria-label="Filter by team"><button class="chip" aria-pressed="' + (pre ? 'false' : 'true') + '" data-t="">All</button><button class="chip" aria-pressed="false" data-t="committed">Committed</button>' + hs.map(function (t) { return '<button class="chip" aria-pressed="' + (pre === t.id ? 'true' : 'false') + '" data-t="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div></div>' +
        '<p class="count" id="pcount" aria-live="polite"></p>' +
        '<a class="brow" href="player.html" data-t="sample" data-s="sample player dcp 2028"><span class="mono" aria-hidden="true">SP</span><b>Sample Player ' + smp() + '<span class="yr">2028</span></b><span>DCP 2028 &middot; SS / RHP &middot; <em>Open the sample recruiting page</em></span></a>' +
        '<div class="board board--2" id="board">' + rows.map(function (r) {
          var p = r[0], t = r[1], cm = commitOf(p);
          return '<div class="brow" data-t="' + t.id + '" data-c="' + (cm ? 1 : 0) + '" data-s="' + esc((p + ' ' + t.name).toLowerCase()) + '"><span class="mono" aria-hidden="true">' + initials(p) + '</span><b>' + esc(p) + (t.cls ? '<span class="yr">' + t.cls + '</span>' : '') + '</b><span>' + esc(t.name) + (cm ? ' &middot; <em>Committed: ' + esc(cm[1]) + '</em>' : '') + '</span></div>';
        }).join('') + '</div>' +
        '<p class="fine fine--box">Names and teams are from the club\'s public 2025-26 roster pages. A class year shows only where the team name states it (DCP 2027, 2028 and 2029). "Committed" shows only when the same name appears on the club\'s college commitment list for 2026 or later. The club does not post positions, numbers or measurables, so none are shown. On the finished site each name opens a recruiting page like the sample.</p>') +
      sec('sec--ink', '<div class="split"><div>' + hd2('College coaches', 'Talk to the DCP staff', 'Dave Whigham is the Director of Aces Player Development and DCP Showcase. Reach him through the Aces office.') + '<div class="row"><a class="btn btn--orange" href="mailto:' + C.email + '">' + C.email + '</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div>' + pcard() + '</div>');
  };

  P.player = function () {
    var s = D.samplePlayer;
    return hero(s.name, 'Class of ' + s.grad + ' &middot; ' + s.pos + ' &middot; ' + s.team, '<a href="players.html">Players board</a> &middot; Sample recruiting page') +
      sec('', '<p class="fine fine--box" style="margin:0 0 24px">' + smp('Sample') + ' Everything on this page is made up to show what each Aces high school player would get. No real player is shown.</p>' +
        '<div class="split split--top"><div>' + pcard() + '</div><div><dl class="facts"><div><dt>Team</dt><dd>' + s.team + ' ' + smp() + '</dd></div><div><dt>Class</dt><dd>' + s.grad + '</dd></div><div><dt>Position</dt><dd>' + s.pos + '</dd></div><div><dt>Bats / throws</dt><dd>' + s.bt + '</dd></div><div><dt>Status</dt><dd>Uncommitted</dd></div><div><dt>Coach contact</dt><dd>Dave Whigham, <a href="mailto:' + C.email + '">' + C.email + '</a></dd></div></dl></div></div>') +
      sec('sec--bone', hd2('DCP Battlegrounds testing', 'Measurables ' + smp('Sample numbers'), 'Aces players 11U and older can be tested in the fall, at mid-term and at the end of winter. A player page can show the latest numbers straight from that testing.') +
        '<dl class="meas">' + s.tests.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>') +
      sec('', '<div class="split split--top"><div>' + hd2('Where to see him', 'Summer schedule ' + smp()) + '<div class="evlist">' + D.sampleEvents.slice(2).map(function (e) { return '<div class="ev">' + tile(e[0]) + '<div><h3>' + e[2] + '</h3><p>' + e[4] + '</p></div><span class="ev__tag">Sample</span></div>'; }).join('') + '</div></div>' +
        '<div>' + hd2('For the family', 'What goes on a player page') + '<ul class="ticks"><li>A photo and a highlight link the family supplies</li><li>Testing numbers from each Aces evaluation</li><li>Team schedule, so coaches know where to watch</li><li>One tap to email the DCP staff</li><li>A share link for texts and social posts</li></ul></div></div>') + cta();
  };

  P.commits = function () {
    var years = [], divs = ['NCAA D1', 'NCAA D2', 'NCAA D3', 'NJCAA D1', 'NJCAA D2'];
    COMMITS.forEach(function (c) { if (years.indexOf(c[5]) < 0) years.push(c[5]); });
    years.sort().reverse();
    return hero('Next level Aces', COMMITS.length + ' college commitments, classes of 2015 to 2028. Every one of them is on this page.', 'Alumni and commitments') +
      sec('sec--ink', hd2('Pro ball', 'Two Aces in the MLB Draft') + '<div class="pro">' + proCards() + '</div>', 'pro') +
      sec('', '<div class="divs">' + divs.map(function (d) { return '<div class="div"><b>' + COMMITS.filter(function (c) { return c[2] === d; }).length + '</b><span>' + d + '</span></div>'; }).join('') + '</div>' +
        '<div class="tools"><div><label class="sr" for="cq">Search commitments</label><input class="search" id="cq" type="search" placeholder="Search a player, college or high school" autocomplete="off"></div>' +
        '<div class="chips" id="yrChips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All classes</button>' + years.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div></div>' +
        '<div class="chips" id="divChips" role="group" aria-label="Filter by division"><button class="chip" aria-pressed="true" data-d="">All levels</button>' + divs.map(function (d) { return '<button class="chip" aria-pressed="false" data-d="' + d + '">' + d + '</button>'; }).join('') + '</div>' +
        '<p class="count" id="ccount" aria-live="polite"></p>' +
        '<div class="board board--2" id="clist">' + COMMITS.map(commitRow).join('') + '</div>' +
        '<p class="fine fine--box">Player, college, level, high school and class are copied from the commitment table on the club\'s alumni page, newest first. A few plain spelling slips in high school names were corrected. Two post-grad placements are on the list but not in the level counts. Photos: the club\'s alumni photos are college and pro game shots by team photographers, so this sample uses initials. The club\'s own signing day photos would go here.</p>') +
      sec('sec--bone', hd2('In their words', 'Alumni families') + '<div class="quotes">' + [D.quotes[0], D.quotes[1], D.quotes[4]].map(quote).join('') + '</div>') + cta();
  };

  P.schedule = function () {
    var up = upcoming(), now = new Date(); now.setHours(0, 0, 0, 0);
    var fut = up.filter(function (e) { return dt(e[0]) >= now; });
    return hero('Schedule and results', 'Winter 2026-27: practices, academy and camps at Bishopville, Middletown and Dover.', 'Schedule') +
      sec('', hd2('Coming up', 'Next on the calendar') + '<div class="evlist evgrid">' + (fut.length ? fut : up).slice(0, 12).map(evRow).join('') + '</div><p class="fine">Dates are the ones posted on the club\'s camps and winter schedule pages.</p>') +
      sec('sec--bone', hd2('Winter 2026-27', 'Team practices and academy', 'The club posts each block as a schedule sheet. Tap a block to open the club\'s own PDF.') +
        '<div class="trygrid">' + D.winter.map(function (w) { return '<div><div class="loch"><h2>' + w.where + '</h2></div><div class="evlist">' + w.rows.map(function (r) { return '<a class="ev" href="' + C.site + '/wp-content/uploads/' + r[3] + '/' + r[2] + '" target="_blank" rel="noopener"><div><h3>' + r[0] + '</h3><p>' + r[1] + '</p></div><span class="ev__tag">PDF</span></a>'; }).join('') + '</div></div>'; }).join('') + '</div>', 'winter') +
      sec('', hd2('Spring and summer 2027', 'Tournament schedule ' + smp(), 'The club has not posted 2027 tournaments, so these four rows are made up to show the layout: each team\'s events with dates, fields and maps.') +
        '<div class="evlist evgrid">' + D.sampleEvents.map(function (e) { return '<div class="ev">' + tile(e[0]) + '<div><h3>' + e[2] + '</h3><p>' + e[4] + '</p></div><span class="ev__tag">Sample</span></div>'; }).join('') + '</div>') +
      sec('sec--ink', hd2('Results', 'Highlights from the record book', 'From the club\'s own history page. Results shown are highlights.') +
        '<ul class="tl"><li><b>1,000</b><span>The program won its 1,000th game in June 2018.</span></li><li><b>11-2-2</b><span>DCP Rawlings 2020 and DCP Rawlings 2021 National combined record at Perfect Game WWBA National championship events in 2019.</span></li><li><b>19 / 19</b><span>Every 2017 high school graduate in the program committed to play college baseball.</span></li><li><b>2015</b><span>14U Ryan Gibbons threw the first perfect game in Aces history that October.</span></li><li><b>7</b><span>Aces players and coaches who won the 2021 Division III National Championship with Salisbury University.</span></li></ul>') + cta();
  };

  P.tryouts = function () {
    return hero('Tryouts', 'The 2026-27 tryout schedule for Aces Main, Aces North and Aces Softball, as posted by the club.', '2026-27 season') +
      sec('', D.tryouts.map(function (g) {
        return '<div class="loch"><h2>' + g.title + '</h2><span>' + g.sub + '</span></div><div class="trygrid">' + g.dates.map(function (d) { return '<div class="try">' + tile(d[0]) + '<div><h3>' + esc(d[1]) + '</h3><ul>' + d[2].map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul></div></div>'; }).join('') + '</div>';
      }).join('') + '<p class="fine fine--box">These are the dates on the club\'s Tryouts page today. They ran in June, July and August 2026. The form below is a sample of how sign up could stay open for next season.</p>') +
      sec('sec--bone', '<div class="split split--top"><div>' + hd2('Sign up', 'Register for a tryout or an evaluation', 'Tell us the player\'s age group and which location is closer.') + '<ul class="ticks"><li>7U to 18U baseball at Aces Main and Aces North</li><li>DCP showcase teams for high school classes</li><li>Softball, 8U to 14U, at the Bishopville facility</li><li>Ages 5 to 7: see <a href="training.html#lil">Lil Aces</a></li></ul></div>' +
        '<form class="form" id="tryForm" novalidate><h3>Tryout sign up</h3><p class="form__step">1. Program</p><div class="opts opts--3" id="tryProg">' + [['Aces Main', 'Bishopville, MD'], ['Aces North', 'Middletown, DE'], ['Aces Softball', 'Bishopville, MD']].map(function (o, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + o[0] + '"><span><b>' + o[0] + '</b><small>' + o[1] + '</small></span></button>'; }).join('') + '</div>' +
        '<p class="form__step">2. Player</p><div class="fgrid">' + field('tf', 'Player first name', 'text', 'autocomplete="off" required') + field('tl', 'Player last name', 'text', 'autocomplete="off" required') + select('ta', 'Age group for 2026-27', ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U']) + select('tp', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet']) + '</div>' +
        '<p class="form__step">3. Parent or guardian</p><div class="fgrid">' + field('tn', 'Name', 'text', 'autocomplete="off" required') + field('te', 'Email', 'email', 'autocomplete="off" required') + field('tph', 'Mobile phone', 'tel', 'autocomplete="off"', true) + '</div>' +
        '<p class="err" id="tryErr" hidden></p><button class="btn btn--orange" type="submit">Send tryout sign up</button>' + formNote() + '</form></div>') + cta();
  };

  P.register = function () {
    var progs = [['lil', 'Lil Aces', 'Ages 5 to 7. Training November to March, games April to June', 499, false], ['academy', 'Winter Baseball Academy', 'Ages 8 to 18, November to February. Included for Aces travel team players', 0, true], ['team', 'Travel team player fees', 'For players offered a spot on a 2026-27 team', 0, true]];
    return hero('Register', 'One form for Lil Aces, the winter academy and team fees. No card is taken on this sample.', 'Registration') +
      sec('sec--bone', '<div class="split split--top"><div>' + hd2('How it works', 'Pick a program, add your player') + '<ul class="ticks"><li>Lil Aces is $499, the price on the club\'s Lil Aces page</li><li>The club does not post academy or team fees, so those prices are marked sample</li><li>On the live site payment happens on a secure checkout page after this step</li></ul><p class="fine">The club runs registration through LeagueApps today. This page shows how it could live on the club\'s own site.</p></div>' +
        '<form class="form" id="regForm" novalidate><h3>Registration</h3><p class="form__step">1. Program</p><div class="opts" id="regProg">' + progs.map(function (p, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + p[1] + '" data-p="' + (p[3] || (p[0] === 'academy' ? 350 : 500)) + '" data-s="' + (p[4] ? 1 : 0) + '"><span><b>' + p[1] + '</b><small>' + p[2] + '</small>' + (p[4] ? smp('Sample price') : '') + '</span><i>' + money(p[4] ? (p[0] === 'academy' ? 350 : 500) : p[3]) + '</i></button>'; }).join('') + '</div>' +
        '<p class="form__step">2. Player</p><div class="fgrid">' + field('rf', 'Player first name', 'text', 'autocomplete="off" required') + field('rl', 'Player last name', 'text', 'autocomplete="off" required') + field('rb', 'Date of birth', 'date', 'autocomplete="off"') + select('rs', 'Location', ['Bishopville, MD', 'Middletown, DE']) + select('rt', 'Shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('rh', 'Hat size', ['Youth', 'S/M', 'L/XL']) + '</div>' +
        '<p class="form__step">3. Parent or guardian</p><div class="fgrid">' + field('rn', 'Name', 'text', 'autocomplete="off" required') + field('re', 'Email', 'email', 'autocomplete="off" required') + '</div>' +
        '<div class="total"><span>Due at checkout</span><b id="regTotal">$499</b></div><p class="err" id="regErr" hidden></p><button class="btn btn--orange" type="submit">Continue</button>' + formNote() + '</form></div>') + cta();
  };

  P.camps = function () {
    return hero('Camps', 'Three camps over the holiday break at the Aces Bishopville Facility. Pick a camp, pick a session, sign up.', 'Winter 2026-27') +
      sec('', D.camps.map(function (c) {
        var lo = Math.min.apply(null, c.options.map(function (o) { return o.member || o.price; }));
        return '<article class="camp" id="' + c.id + '"><div class="camp__fly">' + pic('img/camps/' + c.flyer + '.webp', c.fw, c.fh, 'The club\'s flyer for ' + c.name, 'pic--contain', 'img/camps/' + c.flyer + '.webp') + '<p class="cap">The club\'s flyer. Tap to open.</p></div><div><h2>' + c.name + '</h2>' +
          '<div class="camp__meta"><span><i>When</i>' + c.when + '</span><span><i>Time</i>' + c.time + '</span><span><i>Where</i>' + c.where + ', 9810 Hammond Road</span><span><i>Who</i>' + c.who + '</span><span><i>Cost</i><b class="price">' + (c.options[0].member ? '$275 Aces, $300 non-Aces' : money(lo)) + '</b></span></div><p>' + esc(c.blurb) + '</p><div class="row"><a class="btn btn--orange" href="#signup" data-camp="' + c.id + '">Sign up for this camp</a></div></div></article>';
      }).join('')) +
      sec('sec--bone', '<div class="split split--top"><div>' + hd2('Sign up', 'Camp registration', 'Tap a camp and a session and the total adds up as you go.') + '<ul class="ticks"><li>Dates, times and prices are the ones on the club\'s camps page</li><li>Any player can attend, with any organization</li><li>Softball and field hockey campers get a breakfast snack, lunch and drinks</li></ul></div>' +
        '<form class="form" id="campForm" novalidate><h3>Camp sign up</h3><p class="form__step">1. Camp</p><div class="opts" id="campPick">' + D.camps.map(function (c, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + c.id + '"><span><b>' + c.name + '</b><small>' + c.when + '</small></span></button>'; }).join('') + '</div>' +
        '<div id="campOpts"></div>' +
        '<p class="form__step">3. Camper</p><div class="fgrid">' + field('cf', 'Camper first name', 'text', 'autocomplete="off" required') + field('cl', 'Camper last name', 'text', 'autocomplete="off" required') + select('ca', 'Age group', ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U']) + select('cs', 'Shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L']) + '</div>' +
        '<p class="form__step">4. Parent or guardian</p><div class="fgrid">' + field('cn', 'Name', 'text', 'autocomplete="off" required') + field('ce', 'Email', 'email', 'autocomplete="off" required') + field('cp', 'Mobile phone', 'tel', 'autocomplete="off"', true) + '</div>' +
        '<div class="total"><span>Total</span><b id="campTotal">$0</b></div><p class="err" id="campErr" hidden></p><button class="btn btn--orange" type="submit">Sign up</button>' + formNote() + '</form></div>', 'signup') + cta();
  };

  P.training = function () {
    var A = D.academy, L = D.lessons, LA = D.lilAces;
    return hero('Training', 'The offseason academy, speed and agility, private lessons and Lil Aces.', 'Train like an Ace') +
      sec('', '<div class="split split--top"><div>' + hd2('November to February', 'Offseason academy') + '<div class="prose"><p>' + A.intro + '</p><p><b>' + A.count + '</b> ' + A.included + '</p></div><div class="row"><a class="btn btn--orange" href="register.html">Register for the academy</a><a class="btn btn--line" href="schedule.html#winter">Academy schedules</a></div></div><div>' + pic('img/academy.webp', 1024, 799, 'Aces players watch a hitting readout with an instructor', '', 'img/academy.webp') + '</div></div>' +
        '<div class="tiers" style="margin-top:28px">' + A.parts.map(function (p) { return '<div class="tier"><h3>' + p[0] + '</h3><p style="margin-top:8px">' + p[1] + '</p></div>'; }).join('') + '</div>', 'academy') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd2('Tested, not guessed', 'Data evaluations for 11U and up', 'Players can be tested in the fall, at mid-term and at the end of winter (75% academy attendance is needed for the last two), and can compare their numbers to college and pro averages. Leaderboards run on TVs at both facilities.') + '</div><ul class="ticks">' + A.tests.map(function (x) { return '<li><b>' + x[0] + '.</b> ' + x[1] + '</li>'; }).join('') + '</ul></div>') +
      sec('sec--bone', hd2('Monday and Friday', 'Speed and agility', 'Evening speed and agility classes at both facilities, December through February.') +
        '<div class="lgrid">' + D.speed.map(function (s) { return '<div class="lcard"><div class="lcard__b"><h3>' + s.where + '</h3><b>With ' + s.coach + '</b>' + s.slots.map(function (g) { return '<h4 class="slots__h">' + g[0] + '</h4><ul class="slots">' + g[1].map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
        '<p class="fine">Weekly times are from the club\'s Strength and Speed page. The dates listed there fall on Mondays and Fridays in the 2025-26 winter, so no dates are shown here.</p>', 'speed') +
      sec('', '<div class="split split--top"><div>' + hd2('Private instruction', 'Price a lesson', 'Hitting, pitching, catching and fielding lessons with Aces instructors. Pick the group size and the length.') +
        '<div class="tblw"><table class="tbl"><thead><tr><th>Group</th>' + L.lengths.map(function (m) { return '<th>' + m + ' min</th>'; }).join('') + '</tr></thead><tbody>' + L.sizes.map(function (s, i) { return '<tr><td>' + s + '</td>' + L.prices[i].map(function (p) { return '<td><b>' + money(p) + '</b></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="fine">Prices from the club\'s Lessons page, the same for Aces and non-Aces players. The club\'s page says lesson registration is coming soon.</p><div style="margin-top:22px">' + pic('img/fb/pitching-classroom-crop.webp', 640, 400, 'A coach talks to players around a table at The Pitching Experience', '', 'img/fb/pitching-classroom-crop.webp') + '<p class="cap">The Pitching Experience, classroom session. From the club\'s Facebook page.</p></div></div>' +
        '<form class="form" id="lesForm" novalidate><h3>Request a lesson</h3><p class="form__step">1. How many players</p><div class="opts opts--4" id="lesSize">' + L.sizes.map(function (s, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + i + '"><b>' + s + '</b></button>'; }).join('') + '</div>' +
        '<p class="form__step">2. Length</p><div class="opts opts--3" id="lesLen">' + L.lengths.map(function (m, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + i + '"><b>' + m + ' minutes</b></button>'; }).join('') + '</div>' +
        '<p class="form__step">3. Details</p><div class="fgrid">' + select('lt', 'Lesson type', ['Hitting', 'Pitching', 'Catching', 'Fielding']) + select('ll', 'Location', ['Bishopville, MD', 'Middletown, DE']) + field('ln', 'Parent name', 'text', 'autocomplete="off" required') + field('le', 'Email', 'email', 'autocomplete="off" required') + '</div>' +
        '<div class="total"><span>Lesson price</span><b id="lesTotal">$60</b></div><p class="err" id="lesErr" hidden></p><button class="btn btn--orange" type="submit">Request this lesson</button>' + formNote() + '</form></div>', 'lessons') +
      sec('sec--bone', '<div class="split"><div>' + hd2('Ages 5 to 7', 'Lil Aces') + '<dl class="facts"><div><dt>Ages</dt><dd>' + LA.ages + '</dd></div><div><dt>Cost</dt><dd><b class="price">$' + LA.cost + '</b></dd></div><div><dt>Training</dt><dd>' + LA.train + '</dd></div><div><dt>Playing</dt><dd>' + LA.play + '</dd></div></dl><ul class="ticks" style="margin-top:10px">' + LA.gets.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><div class="row"><a class="btn btn--orange" href="register.html">Register for Lil Aces</a></div></div><div>' + pic('img/photos/kids-night-out.webp', 898, 895, 'Kids and coaches on the Aces logo turf at kids night out', '', 'img/photos/kids-night-out.webp') + '<p class="cap">Kids night out on the Aces logo turf. From the club\'s Facebook page.</p></div></div>', 'lil') + cta();
  };

  P.facility = function () {
    var M = D.facilityMain, N = D.facilityNorth;
    function g(pre, n, alt) { var o = ''; for (var i = 1; i <= n; i++) o += pic('img/fac/' + pre + i + '.webp', 4, 3, alt, '', 'img/fac/' + pre + i + '.webp'); return o; }
    return hero('Facilities', 'Two indoor homes: the Delmarva Aces Baseball Complex in Bishopville, Maryland, and the Aces North facility in Middletown, Delaware.', 'Where we train') +
      sec('', hd2('Aces Main', 'Bishopville, Maryland', M.intro) + '<div class="cgrid">' + g('b', 8, 'Inside the Aces Bishopville facility') + '</div>' +
        '<div class="split split--top" style="margin-top:30px"><div>' + eyebrow('Phase 1, opened December 2023') + '<ul class="ticks">' + M.p1.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div>' + eyebrow('Phase 2, announced in 2025') + '<ul class="ticks">' + M.p2.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">' + M.p2note + '</p></div></div>' +
        '<div class="split" style="margin-top:30px"><div>' + pic('img/complex.webp', 16, 9, 'Rendering of the Delmarva Aces Baseball Complex from above', '', 'img/complex.webp') + '<p class="cap">The club\'s rendering of the complex on Rt. 113 and Hammond Road.</p></div><div><h3>9810 Hammond Road, Bishopville, MD 21813</h3><p style="margin-top:8px">Home of the winter academy, camps, private lessons and indoor scrimmages.</p><div class="row"><a class="btn btn--ink" href="' + loc('main').map + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--line" href="camps.html">Camps here</a></div></div></div>', 'main') +
      sec('sec--bone', hd2('Aces North', 'Middletown, Delaware', N.intro) + '<div class="cgrid">' + g('m', 6, 'Inside the Aces Middletown facility') + '</div>' +
        '<div class="split split--top" style="margin-top:30px"><ul class="ticks">' + N.list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><div><h3>100 Patriot Drive, Middletown, DE 19709</h3><p style="margin-top:8px">Aces North teams also practice in Dover. The Dover practice blocks are on the schedule page.</p><div class="row"><a class="btn btn--ink" href="' + loc('north').map + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--line" href="schedule.html#winter">Practice blocks</a></div></div></div>', 'north') + cta();
  };

  P.coaches = function () {
    var groups = ['Admin', 'Aces Main instructors', 'Aces North instructors'];
    var coached = {};
    TEAMS.forEach(function (t) { t.coaches.forEach(function (c) { (coached[c] = coached[c] || []).push(t); }); });
    var names = Object.keys(coached).sort(function (a, b) { return a.split(' ').slice(-1)[0] < b.split(' ').slice(-1)[0] ? -1 : 1; });
    return hero('Coaches and staff', 'The deepest coaching staff on the Delmarva Peninsula, with MiLB, international, independent and college baseball experience.', 'Aces staff') +
      sec('', '<div class="stfs">' + groups.map(function (g) {
        return '<h2 class="grouph">' + pip() + g + '</h2>' + D.staff.filter(function (s) { return s.group === g; }).map(function (s) {
          var ts = coached[s.name] || [];
          return '<article class="stf" id="' + slug(s.name) + '">' + staffPic(s, '1/1') + '<div><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p>' + (s.spec ? '<p class="stf__s">' + esc(s.spec) + '</p>' : '') + '</div>' + (s.bio || ts.length ? '<p class="stf__bio">' + esc(s.bio) + (ts.length ? ' <b>Coaches:</b> ' + ts.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>'; }).join(', ') + '.' : '') + '</p>' : '') + '</article>';
        }).join('');
      }).join('') +
        '<h2 class="grouph">' + pip() + 'Also on staff</h2>' + D.alsoOnStaff.map(function (s) { return '<article class="stf">' + staffPic({ name: s.name }, '1/1') + '<div><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p></div><p class="stf__bio">' + esc(s.bio) + '</p></article>'; }).join('') + '</div>') +
      sec('sec--bone', hd2('In the dugout', 'Team coaches', 'Every coach listed on a 2025-26 Aces team page, with the teams they lead.') +
        '<div class="board board--2">' + names.map(function (n) { return '<div class="brow"><span class="mono" aria-hidden="true">' + initials(n) + '</span><b>' + esc(n) + '</b><span>' + coached[n].map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>'; }).join(', ') + '</span></div>'; }).join('') + '</div>' +
        '<p class="fine fine--box">Staff names, titles, bios and photos are from the club\'s MD and DE staff pages. A photo is shown only where the club\'s page pairs it with the name. Team coach names are from the club\'s roster pages.</p>') + cta();
  };

  P.about = function () {
    return hero('About the Aces', 'Founded in July 2014. Baseball and softball for the whole Delmarva Peninsula.', 'Our story') +
      sec('', '<div class="split split--top"><div>' + hd2('Our mission', 'Every possible opportunity') + '<div class="prose"><p>' + D.mission + '</p><p>' + D.promise + '</p></div><ul class="ticks" style="margin-top:14px">' + D.awards.map(function (a) { return '<li><b>' + a + '</b></li>'; }).join('') + '</ul></div><div>' + pic('img/celebrate.webp', 3, 2, 'Aces players celebrate at home plate', '', 'img/celebrate.webp') + '<p class="cap">From the club\'s Kick-Off Party post, September 2025.</p></div></div>') +
      sec('sec--ink', hd2('A.C.E.S.', 'Our core values') + '<div class="vals">' + D.values.map(function (v) { return '<div class="val">' + ix(v[0]) + '<h3>' + v[1] + '</h3><p>' + esc(v[2]) + '</p></div>'; }).join('') + '</div>', 'values') +
      sec('', hd2('Since 2014', 'Aces history') + '<ul class="tl" style="max-width:860px">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + esc(h[1]) + '</span></li>'; }).join('') + '</ul>', 'history') +
      sec('sec--bone', hd2('More than baseball', 'Community service', 'Aces teams give their time all year. Photos from the club\'s community service page.') +
        '<div class="cgrid">' + D.community.map(function (c) { return '<figure>' + pic('img/comm/' + c[0] + '.webp', 4, 3, c[1], '', 'img/comm/' + c[0] + '.webp') + '<figcaption>' + c[1] + '</figcaption></figure>'; }).join('') + '</div>', 'community') +
      sec('', hd2('Testimonials', 'What Aces families say') + '<div class="quotes">' + D.quotes.map(quote).join('') + '</div>', 'testimonials') + cta();
  };

  P.photos = function () {
    var tags = []; GAL.forEach(function (g) { if (tags.indexOf(g[3]) < 0) tags.push(g[3]); });
    return hero('Photos', GAL.length + ' photos from the club\'s own pages: games, teams, the facilities and community days.', 'Gallery') +
      sec('', '<div class="chips" id="tagChips" role="group" aria-label="Filter photos"><button class="chip" aria-pressed="true" data-g="">All</button>' + tags.map(function (t) { return '<button class="chip" aria-pressed="false" data-g="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
        '<div class="pgrid" id="pgrid">' + GAL.map(function (g) { return '<div class="pic" data-g="' + esc(g[3]) + '" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="img/photos/' + g[0] + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + g[0] + '.webp" alt="' + esc(g[5] || 'Delmarva Aces ' + g[3] + ' photo') + '" loading="lazy"></div>'; }).join('') + '</div>' +
        '<p class="fine fine--box">The kids night out photo is from the club\'s Facebook page. Every other photo is from delmarvaaces.com. The age group galleries on the club\'s site date from 2020.</p>') + cta();
  };

  P.news = function () {
    var a = D.news.filter(function (n) { return n.id === qs('a'); })[0];
    if (a) {
      document.title = a.title + ' | Delmarva Aces';
      return '<section class="sec"><div class="wrap"><article class="art">' + eyebrow('<a href="news.html">News</a>') + '<time datetime="' + a.date + '">' + longDate(a.date) + '</time><h1>' + esc(a.title) + '</h1><p class="ph__sub" style="color:#67625a">' + esc(a.dek) + '</p>' +
        (a.img ? '<div' + (a.small ? ' style="max-width:300px"' : '') + '>' + pic('img/' + a.img + '.webp', a.w, a.h, a.title, a.contain ? 'pic--contain' : '', 'img/' + a.img + '.webp') + '</div>' : '') +
        '<div class="prose">' + a.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
        (a.list ? '<h3 style="margin-top:22px">' + a.listTitle + '</h3><ol>' + a.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
        '<p class="fine">Shortened from the post on the club\'s site.</p><div class="row"><a class="btn btn--ink" href="news.html">All news</a></div></article></div></section>' + cta();
    }
    return hero('News', 'Announcements from the Aces office.', 'Aces news') +
      sec('', '<div class="ngrid">' + D.news.map(function (n) {
        return '<a class="ncard" href="news.html?a=' + n.id + '">' + (n.img && !n.small ? '<div class="pic' + (n.contain ? ' pic--contain' : '') + '" style="aspect-ratio:3/2' + (n.contain ? ';background:#fff;border:1px solid #e2ddd3' : '') + '"><img src="img/' + n.img + '.webp" alt="" loading="lazy"' + (n.id === 'scout-day' ? ' style="object-position:50% 30%"' : '') + '></div>' : '<div class="pic ncard__blank" style="aspect-ratio:3/2"><img src="img/logo.png" alt="" loading="lazy"></div>') +
          '<time datetime="' + n.date + '">' + longDate(n.date) + '</time><h3>' + esc(n.title) + '</h3><p>' + esc(n.dek) + '</p></a>';
      }).join('') + '</div>') + cta();
  };

  P.sponsors = function () {
    var S = D.sponsors;
    return hero('Sponsors', 'The Aces are in their 12th year. Sponsorships and donations help build the program and the Bishopville complex.', 'Support the Aces') +
      sec('', hd2('Thank you', 'Our current sponsors', 'Bishopville, MD location.') + S.current.map(function (t) { return '<h3 style="margin:18px 0 10px">' + t[0] + '</h3><div class="logos">' + t[1].map(function (s) { return '<div class="logo1">' + pic('img/spons/' + s[0] + '.webp', 4, 3, s[1], 'pic--contain') + s[1] + '</div>'; }).join('') + '</div>'; }).join('')) +
      sec('sec--bone', hd2('Packages', 'Sponsor the Aces') + '<div class="tiers">' + S.tiers.map(function (t) { return '<div class="tier"><h3>' + t[0] + '</h3><b>' + t[1] + '</b><ul class="ticks">' + t[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' +
        '<div class="split split--top" style="margin-top:30px"><div><h3>Reserve a spot</h3><p style="margin-top:8px">Packages and prices are from the club\'s Sponsors page. Email <a href="mailto:' + C.email + '"><b>' + C.email + '</b></a> or use the form.</p></div>' +
        '<form class="form" id="spForm" novalidate><h3>Sponsor inquiry</h3><div class="fgrid" style="margin-top:12px">' + field('sb', 'Business name', 'text', 'autocomplete="off" required') + select('sp', 'Package', ['Silver, $1,000 / year', 'Gold, $2,000 / year', 'Platinum, $5,000 / year', 'Donation']) + field('sn', 'Your name', 'text', 'autocomplete="off" required') + field('se', 'Email', 'email', 'autocomplete="off" required') + '</div><p class="err" id="spErr" hidden></p><button class="btn btn--orange" type="submit">Send inquiry</button>' + formNote() + '</form></div>') + cta();
  };

  P.contact = function () {
    return hero('Contact', 'The Aces office in Bishopville answers questions about teams, tryouts, camps and training at both locations.', 'Get in touch') +
      sec('', '<div class="split split--top"><div><dl class="facts"><div><dt>Phone</dt><dd><a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Aces Main</dt><dd>9810 Hammond Road, Bishopville, MD 21813<br><a class="lnk" href="' + loc('main').map + '" target="_blank" rel="noopener">Directions</a></dd></div><div><dt>Aces North</dt><dd>100 Patriot Drive, Middletown, DE 19709<br><a class="lnk" href="' + loc('north').map + '" target="_blank" rel="noopener">Directions</a></dd></div><div><dt>Social</dt><dd>' + C.handle + ' on Facebook, Instagram and Twitter</dd></div><div><dt>Team store</dt><dd><a class="lnk" href="' + C.store + '" target="_blank" rel="noopener">Aces online store</a></dd></div></dl>' +
        '<div style="margin-top:22px">' + pic('img/fac/b5.webp', 3, 2, 'The lounge and banner wall at the Bishopville facility', '', 'img/fac/b5.webp') + '</div></div>' +
        '<form class="form" id="ctForm" novalidate><h3>Send a message</h3><div class="fgrid" style="margin-top:12px">' + field('xn', 'Your name', 'text', 'autocomplete="off" required') + field('xe', 'Your email', 'email', 'autocomplete="off" required') + select('xt', 'About', ['Teams and tryouts', 'DCP showcase', 'Camps', 'Lessons and academy', 'Lil Aces', 'Softball', 'Sponsorship', 'Something else'], true) + '<div class="fld fld--full"><label for="xm">Your message</label><textarea id="xm" name="xm" required></textarea></div></div><p class="err" id="ctErr" hidden></p><button class="btn btn--orange" type="submit">Send message</button>' + formNote() + '</form></div>') + cta();
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbx">Close</button><img id="lbi" alt=""></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), last;
  function openLb(el) { last = el; lbi.src = el.getAttribute('data-full'); lbi.alt = (el.querySelector('img') || {}).alt || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.style.overflow = ''; if (last) last.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (!lb.hidden && (e.target === lb || e.target.id === 'lbx')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); } });

  /* chip groups: one pressed at a time */
  function chips(id, fn) {
    var box = document.getElementById(id); if (!box) return;
    box.addEventListener('click', function (e) { var b = e.target.closest('.chip, .opt'); if (!b) return; [].forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); fn(b); });
  }
  function pressed(id) { var b = document.querySelector('#' + id + ' [aria-pressed="true"]'); return b; }
  function req(ids, err) {
    for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (!el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value))) { err.textContent = 'Please fill in: ' + document.querySelector('label[for="' + ids[i] + '"]').textContent + '.'; err.hidden = false; el.focus(); return false; } }
    err.hidden = true; return true;
  }
  function finish(form, title, lines) { form.outerHTML = done(title, lines); var d = document.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }
  function val(id) { return document.getElementById(id).value.trim(); }

  if (page === 'teams') {
    chips('locChips', function (b) {
      var l = b.getAttribute('data-l');
      [].forEach.call(document.querySelectorAll('.tcard'), function (c) { c.hidden = !!l && c.getAttribute('data-loc') !== l; });
      [].forEach.call(document.querySelectorAll('.ageblock'), function (a) { a.hidden = !a.querySelector('.tcard:not([hidden])'); });
    });
  }
  function filterBoard(listId, countId, test, noun) {
    var n = 0; [].forEach.call(document.getElementById(listId).children, function (r) { var ok = test(r); r.hidden = !ok; if (ok) n++; });
    document.getElementById(countId).textContent = n + ' ' + noun + (n === 1 ? '' : 's');
  }
  if (page === 'players') {
    var pq = document.getElementById('pq');
    var runP = function () {
      var t = pressed('teamChips').getAttribute('data-t'), q = pq.value.trim().toLowerCase();
      filterBoard('board', 'pcount', function (r) { return (!t || (t === 'committed' ? r.getAttribute('data-c') === '1' : r.getAttribute('data-t') === t)) && (!q || r.getAttribute('data-s').indexOf(q) > -1); }, 'player');
    };
    chips('teamChips', runP); pq.addEventListener('input', runP); runP();
  }
  if (page === 'commits') {
    var cq = document.getElementById('cq');
    var runC = function () {
      var y = pressed('yrChips').getAttribute('data-y'), d = pressed('divChips').getAttribute('data-d'), q = cq.value.trim().toLowerCase();
      filterBoard('clist', 'ccount', function (r) { return (!y || r.getAttribute('data-y') === y) && (!d || r.getAttribute('data-d') === d) && (!q || r.getAttribute('data-s').indexOf(q) > -1); }, 'commitment');
    };
    chips('yrChips', runC); chips('divChips', runC); cq.addEventListener('input', runC); runC();
  }
  if (page === 'photos') {
    chips('tagChips', function (b) { var g = b.getAttribute('data-g'); [].forEach.call(document.getElementById('pgrid').children, function (p) { p.style.display = !g || p.getAttribute('data-g') === g ? '' : 'none'; }); });
  }
  if (page === 'tryouts') {
    chips('tryProg', function () { });
    document.getElementById('tryForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!req(['tf', 'tl', 'tn', 'te'], document.getElementById('tryErr'))) return;
      finish(this, 'You are on the list', [val('tf') + ' ' + val('tl') + ', ' + val('ta'), pressed('tryProg').getAttribute('data-v'), 'Confirmation would go to ' + val('te')]);
    });
  }
  if (page === 'register') {
    var regT = function () { var b = pressed('regProg'); document.getElementById('regTotal').innerHTML = money(b.getAttribute('data-p')) + (b.getAttribute('data-s') === '1' ? ' ' + smp('Sample price') : ''); };
    chips('regProg', regT); regT();
    document.getElementById('regForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!req(['rf', 'rl', 'rn', 're'], document.getElementById('regErr'))) return;
      var b = pressed('regProg');
      finish(this, 'Registration received', [val('rf') + ' ' + val('rl'), b.getAttribute('data-v') + ', ' + val('rs'), 'Amount shown: ' + money(b.getAttribute('data-p')) + (b.getAttribute('data-s') === '1' ? ' (sample price)' : ''), 'No card was asked for and nothing was charged']);
    });
  }
  if (page === 'camps') {
    var member = false, optBox = document.getElementById('campOpts');
    var campOf = function () { var id = pressed('campPick').getAttribute('data-v'); return D.camps.filter(function (c) { return c.id === id; })[0]; };
    var drawOpts = function () {
      var c = campOf(), hasM = !!c.options[0].member;
      if (!hasM) member = false;
      optBox.innerHTML = '<p class="form__step">2. Session</p><div class="opts" id="campSess">' + c.options.map(function (o, i) { return '<button type="button" class="opt" aria-pressed="' + (i ? 'false' : 'true') + '" data-v="' + o.id + '"><span><b>' + o.label + '</b><small>' + o.detail + '</small></span><i>' + money(member && o.member ? o.member : o.price) + '</i></button>'; }).join('') + '</div>' +
        (hasM ? '<div class="opts opts--2" id="campMem" style="margin-top:8px"><button type="button" class="opt" aria-pressed="' + (!member) + '" data-v="0"><b>Not an Aces player</b></button><button type="button" class="opt" aria-pressed="' + member + '" data-v="1"><b>Current Aces player</b></button></div>' : '');
      chips('campSess', campT);
      chips('campMem', function (b) { member = b.getAttribute('data-v') === '1'; var keep = pressed('campSess').getAttribute('data-v'); drawOpts(); [].forEach.call(document.getElementById('campSess').children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === keep)); }); campT(); });
      campT();
    };
    var campPrice = function () { var c = campOf(), s = pressed('campSess'), o = c.options.filter(function (x) { return x.id === s.getAttribute('data-v'); })[0]; return [o, member && o.member ? o.member : o.price]; };
    var campT = function () { document.getElementById('campTotal').textContent = money(campPrice()[1]); };
    chips('campPick', drawOpts); drawOpts();
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-camp]'); if (!b) return; var id = b.getAttribute('data-camp'); [].forEach.call(document.getElementById('campPick').children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === id)); }); drawOpts(); });
    document.getElementById('campForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!req(['cf', 'cl', 'cn', 'ce'], document.getElementById('campErr'))) return;
      var c = campOf(), p = campPrice();
      finish(this, 'Spot requested', [val('cf') + ' ' + val('cl') + ', ' + val('ca'), c.name + ': ' + p[0].label + ' (' + p[0].detail + ')', 'Total: ' + money(p[1]), 'Confirmation would go to ' + val('ce')], 'camps.html#signup');
    });
    if (location.hash && document.getElementById('campPick')) { var h = location.hash.slice(1); if (D.camps.some(function (c) { return c.id === h; })) { [].forEach.call(document.getElementById('campPick').children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === h)); }); drawOpts(); } }
  }
  if (page === 'training') {
    var lesT = function () { var p = D.lessons.prices[+pressed('lesSize').getAttribute('data-v')][+pressed('lesLen').getAttribute('data-v')]; document.getElementById('lesTotal').textContent = money(p); return p; };
    chips('lesSize', lesT); chips('lesLen', lesT);
    document.getElementById('lesForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!req(['ln', 'le'], document.getElementById('lesErr'))) return;
      finish(this, 'Lesson requested', [val('lt') + ' lesson, ' + D.lessons.sizes[+pressed('lesSize').getAttribute('data-v')] + ', ' + D.lessons.lengths[+pressed('lesLen').getAttribute('data-v')] + ' minutes', val('ll'), 'Price: ' + money(lesT())], 'training.html#lessons');
    });
  }
  if (page === 'sponsors') {
    document.getElementById('spForm').addEventListener('submit', function (e) { e.preventDefault(); if (!req(['sb', 'sn', 'se'], document.getElementById('spErr'))) return; finish(this, 'Thank you', [val('sb'), val('sp')]); });
  }
  if (page === 'contact') {
    document.getElementById('ctForm').addEventListener('submit', function (e) { e.preventDefault(); if (!req(['xn', 'xe', 'xm'], document.getElementById('ctErr'))) return; finish(this, 'Message ready', ['From ' + val('xn'), 'About: ' + val('xt')]); });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) { setTimeout(function () { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }, 60); }
})();
