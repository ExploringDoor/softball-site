/* Bucks County Generals Baseball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.BCG, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var CONTACT = { name: 'Alex Jacobs', role: 'Director of Operations and College Recruitment Coordinator', email: 'jacobs.bcgenerals@gmail.com', phone: '973-879-4726' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow"><span>' + t + '</span></p>'; }
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function inits(n) { return n.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  var SMALL = { little: ['little', 250, 166, 'Little Generals'], kids: ['kids', 328, 279, 'Young Generals with their coach'], summer: ['summer', 330, 247, 'Future Stars summer campers'] };
  function ph(id) { return D.photos.filter(function (p) { return p[0] === id; })[0] || SMALL[id] || [id, 3, 2, '']; }
  function pic(id, ratio, opts) {
    opts = opts || {}; var p = ph(id), small = opts.small ? '-s' : '';
    return '<div class="pic ' + (opts.cls || '') + '" style="aspect-ratio:' + (ratio || (p[1] + '/' + p[2])) + '"' + (opts.zoom === false || SMALL[id] ? '' : ' data-full="img/photos/' + id + '.webp" data-cap="' + esc(p[3]) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(p[3]) + '"') + '><img src="img/photos/' + id + small + '.webp" alt="' + esc(p[3]) + '"' + (opts.eager ? '' : ' loading="lazy"') + (opts.pos ? ' style="object-position:' + opts.pos + '"' : '') + '></div>';
  }
  function loc(id) { return D.locations.filter(function (l) { return l.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function facts(rows) { return '<dl class="facts">' + rows.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function ticks(a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  /* players */
  var PL = D.players.map(function (p) { return { team: p[0], num: p[1], name: p[2], grad: p[3], pos: p[4], ht: p[5], wt: p[6], hs: p[7], img: p[8], id: slug(p[2]) }; });
  function hsTeam(id) { return D.hs.filter(function (t) { return t.id === id; })[0]; }
  function face(p, cls) { return p.img ? '<div class="pic pic--white ' + (cls || '') + '"><img src="img/players/' + p.img + '.webp" alt="' + esc(p.name) + '" loading="lazy" style="object-position:50% 0"></div>' : '<div class="pic mono ' + (cls || '') + '"><span>' + inits(p.name) + '</span></div>'; }
  function pcard(p) {
    return '<a class="pcard" href="player.html?p=' + p.id + '">' + (p.img ? '<div class="pic"><img src="img/players/' + p.img + '.webp" alt="' + esc(p.name) + '" loading="lazy"></div>' : '<div class="pic mono' + (p.sample ? ' mono--red' : '') + '" style="font-size:54px"><span>' + (p.sample ? 'SP' : inits(p.name)) + '</span></div>') +
      '<div class="pcard__b"><span class="pcard__n">' + esc(p.num) + '</span><b>' + esc(p.name) + '</b><span>' + (p.sample ? 'Sample profile' : p.grad + (p.pos ? ' &middot; ' + esc(p.pos) : '')) + '</span></div></a>';
  }
  var SAMPLE = { sample: true, id: 'sample', team: '2028-black', num: '00', name: 'Sample Player', grad: 2028, pos: 'SS / RHP', ht: '6\'0"', wt: 175, hs: 'Sample High School', img: '' };

  /* commits */
  var CM = D.commits.map(function (c) { return { name: c[0], col: c[1], lvl: c[2], cls: c[3], pro: c[4], img: c[5] }; });
  function acard(c) { return '<div class="acard"><div class="pic"><img src="img/alumni/' + c.img + '.webp" alt="' + esc(c.name) + '" loading="lazy"></div><div class="acard__b"><b>' + esc(c.name) + '</b><span>' + esc(c.col) + '</span><i>Class of ' + c.cls + (c.lvl ? ' &middot; ' + c.lvl : '') + '</i></div></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['camps.html', 'Camps'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['training.html', 'Accelerator programs'], ['facility.html', 'Facilities and rentals'], ['about.html', 'Why the Generals'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Bucks County Generals Baseball home"><img src="img/logo.png" alt="" width="720" height="720"><span>Bucks County<b>Generals</b></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div></div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__in"><img class="ft__logo" src="img/logo.png" alt="Bucks County Generals Baseball" width="720" height="720" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div><a href="mailto:' + C.email + '">' + C.email + '</a><br>Chalfont &middot; Newtown &middot; Trevose, PA</div></div>' +
      '<p class="ft__note">Sample site built for Bucks County Generals Baseball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Bucks County Generals') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section><div class="phbar"><div class="stitch"></div></div>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Become a General</h2><p>Spring / Summer 2027 tryouts are complete, but roster spots can open. Sign up and the club will set a private tryout if there is a need at your player\'s age.</p></div><div class="row" style="margin:0"><a class="btn btn--white" href="tryouts.html">Tryout sign-up</a><a class="btn btn--ink" href="camps.html">Winter camps</a></div></div></section>';
  }
  function townCard(l, withAges) {
    var ages = D.youth.filter(function (y) { return y.town === l.id; });
    return '<div class="town">' + pic(l.id === 'chalfont' ? 'dugout' : l.id === 'newtown' ? 'kneel' : 'accel-hit', '16/9', { small: true, pos: l.id === 'chalfont' ? '50% 22%' : '50% 40%' }) + '<div class="town__b"><span class="town__k">' + (l.id === 'trevose' ? 'Camps and training' : '9U to 14U teams' + (l.id === 'chalfont' ? ' and high school' : '')) + '</span><h3>' + l.name + '</h3><p>' + l.blurb + '</p><p class="fine">' + l.addr + '</p>' +
      (withAges && ages.length ? '<div class="town__ages">' + ages.map(function (y) { return '<a href="team.html?t=' + y.id + '">' + y.age + '</a>'; }).join('') + (l.id === 'chalfont' ? D.hs.map(function (t) { return '<a class="hs" href="team.html?t=' + t.id + '">' + t.name.replace('Generals ', '') + '</a>'; }).join('') : '') + '</div>' : '') +
      (l.id === 'trevose' ? '<a class="lnk" href="camps.html">Trevose camps</a>' : '') + '</div></div>';
  }
  function staffCard(s) {
    return '<article class="stf" id="' + s.id + '"><div class="pic"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy"></div><div><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p>' + (s.spec ? '<p class="stf__s">' + esc(s.spec) + '</p>' : '') + '</div><p class="stf__bio">' + esc(s.bio) + '</p></article>';
  }
  function quote(q) { return '<blockquote class="q"><p>' + esc(q[0]) + '</p><footer><b>' + esc(q[1]) + '</b>' + esc(q[2]) + '</footer></blockquote>'; }
  function calRow(c) { return '<li>' + tile(c[0]) + '<div><b><a href="' + c[3] + '">' + c[1] + '</a></b><span>' + DAY[dt(c[0]).getDay()] + ' &middot; ' + c[2] + '</span></div></li>'; }

  var P = {};

  P.home = function () {
    var feat = PL.filter(function (p) { return p.img; }), alum = CM.filter(function (c) { return c.img; }), d1 = CM.filter(function (c) { return c.lvl === 'D1'; }).length;
    return '<section class="hero"><div class="hero__in">' + pic('huddle', '3/2', { cls: 'hero__pic', eager: true, zoom: false }) +
      '<div class="hero__txt"><img class="hero__logo" src="img/logo.png" alt="Generals Baseball" width="720" height="720">' +
      '<h1>A better place <em>to play</em></h1>' +
      '<p class="hero__sub">Travel baseball from 9U through high school, built by Dan Kusters and Steve Marlow in Bucks County since 2002.</p>' +
      '<div class="hero__towns"><a href="teams.html#chalfont"><b>01</b> Chalfont</a><a href="teams.html#newtown"><b>02</b> Newtown</a></div>' +
      '<div class="row"><a class="btn btn--red" href="tryouts.html">Become a General</a><a class="btn btn--line" href="camps.html">Winter camps</a></div></div></div></section><div class="stitch" style="background-color:#121212"></div>' +

      sec('sec--bone', '<div class="hd2">' + eyebrow('Two homes, one standard') + '<h2>Chalfont and Newtown</h2><p>Different facilities. Identical standards. Same culture. Tap an age group to open its team page.</p></div><div class="g2">' + townCard(loc('chalfont'), true) + townCard(loc('newtown'), true) + '</div>') +

      sec('', '<div class="hd2">' + eyebrow('For college coaches') + '<h2>Every high school General has a page</h2><p>Classes of 2028, 2029 and 2030: headshot, position, size and high school, the summer schedule, and who to call.</p><a class="lnk" href="players.html">Open the players board</a></div><div class="ribbon" tabindex="0" aria-label="High school players, swipe sideways">' + feat.slice(0, 14).map(pcard).join('') + '</div>') +

      sec('sec--ink', '<div class="hd2">' + eyebrow('Next level') + '<h2>' + CM.length + ' Generals named on the college commit list</h2><p>Classes of 2017 to 2028, ' + d1 + ' of them to Division I programs, with three MLB draft picks along the way.</p><a class="lnk" href="commits.html">See every name</a></div>' +
        '<div class="g3" style="margin-bottom:26px">' + CM.filter(function (c) { return /Round/.test(c.pro); }).map(function (c) { return '<div class="pro"><b>' + esc(c.name) + '</b><span>' + esc(c.pro) + '</span><i>Class of ' + c.cls + ' &middot; ' + esc(c.col) + '</i></div>'; }).join('') + '</div>' +
        '<div class="ribbon" tabindex="0" aria-label="Generals alumni in college, swipe sideways">' + alum.slice(0, 14).map(acard).join('') + '</div>') +

      sec('', '<div class="split split--top"><div><div class="hd2">' + eyebrow('This winter') + '<h2>Camps you can still get into</h2><p>Hitting, pitching, catching, fielding and Little Generals at the Chalfont and Trevose training centers. Pick sessions and see the total before you sign up.</p></div><ul class="dlist">' + D.calendar.slice(0, 6).map(calRow).join('') + '</ul><div class="row"><a class="btn btn--red" href="camps.html">Build a camp sign-up</a><a class="btn btn--line" href="training.html">Accelerator programs</a></div></div>' +
        '<div><div class="pair">' + pic('cage-coach', '3/4', { small: true, pos: '40% 30%' }) + pic('kid-swing', '3/4', { small: true, pos: '45% 40%' }) + '</div><div class="nums" style="grid-template-columns:1fr 1fr;margin-top:22px"><div class="num"><b>7 mph</b><span>Average gain in ball exit speed in last year\'s hitting camps, as posted by the club</span></div><div class="num"><b>52%</b><span>of Explosive Pitchers Camp pitchers added 5 to 10 mph, as posted by the club</span></div></div></div></div>') +

      sec('sec--bone', '<div class="hd2">' + eyebrow('Tenured, professional coaches') + '<h2>Led by the two men who started it</h2><p>A large majority of the staff has been with the Generals for more than 10 years, and several played in the system first.</p><a class="lnk" href="coaches.html">All ' + D.staff.length + ' staff pages</a></div><div class="ribbon" tabindex="0" aria-label="Staff, swipe sideways">' + D.staff.slice(0, 8).map(function (s) { return '<a class="smini" href="coaches.html#' + s.id + '"><div class="pic"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy"></div><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span></a>'; }).join('') + '</div>') +

      sec('', '<div class="split"><div>' + pic('champs-2016', '960/530') + '<p class="cap">2016: Perfect Game Mid-Atlantic Regional champions.</p></div><div>' + eyebrow('Nationally ranked') + '<h2>Recognized by Perfect Game</h2><p style="margin-top:12px">The 2016 14U Generals won the Perfect Game Mid-Atlantic Regional, then finished 3rd at the Perfect Game National Championship in Fort Myers, beating regional champions from Georgia, Texas and Florida along the way.</p>' + ticks(['No. 66 14U team in the country, Perfect Game year-end list, 2016', 'No. 35 13U team in the country, Perfect Game year-end list, 2015', '12U teams have closed recent seasons with a week in Cooperstown']) + '<a class="lnk" href="schedule.html">Schedule and results</a></div></div>') +

      sec('sec--ink', '<div class="hd2">' + eyebrow('Families and scouts') + '<h2>Don\'t take our word for it</h2></div><div class="g2">' + [D.quotes[3], D.quotes[2]].map(quote).join('') + '</div>') +

      sec('', '<div class="hd2">' + eyebrow('Game days') + '<h2>From the club\'s camera</h2><a class="lnk" href="photos.html">All ' + D.photos.length + ' photos</a></div><div class="ribbon rib-ph" tabindex="0" aria-label="Photos, swipe sideways">' + ['pg-swing', 'pitch-mound', 'catcher', 'mound-visit', 'celebrate', 'coach-talk', 'pitch-17', 'field'].map(function (id) { var p = ph(id); return pic(id, p[1] + '/' + p[2], { small: true }); }).join('') + '</div>') +
      tryCta();
  };

  P.teams = function () {
    function ycard(y) { return '<a class="tcard" href="team.html?t=' + y.id + '"><span class="tcard__age">' + y.age + '</span><div><b>' + y.age + ' Generals, ' + loc(y.town).name + '</b><span>' + (y.coaches.length ? y.coaches.map(function (c) { return c[0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') : 'Team page ready for coaches and roster') + '</span></div></a>'; }
    return hero('Teams', '9U through 14U in Chalfont and Newtown, and high school teams out of Chalfont. Every one has its own page.', 'Spring / Summer 2027') +
      ['chalfont', 'newtown'].map(function (id, i) {
        var l = loc(id);
        return sec(i ? 'sec--bone' : '', '<div class="split split--top split--wide"><div><div class="hd2">' + eyebrow('0' + (i + 1) + ' &middot; ' + (i ? 'Lower Bucks' : 'Central Bucks')) + '<h2>Generals ' + l.name + '</h2><p>' + l.blurb + '</p></div><div class="g2">' + D.youth.filter(function (y) { return y.town === id; }).map(ycard).join('') + '</div></div><div>' + pic(i ? 'kneel' : 'dugout', '4/3', { pos: i ? '50% 45%' : '50% 20%' }) + facts([['Indoor', i ? 'PDC' : 'Generals Training Center, 31 Oak Avenue, Chalfont'], ['Outdoor', i ? 'Council Rock schools in the area' : 'Schools near the Chalfont facility'], ['Ages', '9U, 10U, 11U, 12U, 13U, 14U'], ['High school', i ? 'Interest list open for a future season' : '15U, 16U and 17U for Summer 2027']]) + '</div></div>', id);
      }).join('') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('High school &middot; Chalfont') + '<h2>Showcase teams by graduating class</h2><p>Full rosters with a recruiting page for every player.</p></div><div class="g2">' + D.hs.map(function (t) { var n = PL.filter(function (p) { return p.team === t.id; }).length; return '<a class="tcard tcard--hs" href="team.html?t=' + t.id + '" style="color:#121212"><span class="tcard__age">' + t.grad + '</span><div><b>' + t.name + '</b><span>' + t.level + ' &middot; ' + n + ' players listed</span></div></a>'; }).join('') + '</div>', 'hs') +
      sec('', '<p class="fine fine--box" style="margin-top:0">' + smp('About this page') + ' Age groups and towns are from the club\'s tryouts page. The club does not post a list of its 9U to 14U teams, so each age group page here shows the coaches its staff bios name and is ready for a roster and schedule. High school rosters are copied from the club\'s 2028, 2029 and 2030 roster pages.</p>') + tryCta();
  };

  P.team = function () {
    var id = qs('t') || 'ch-12u', y = D.youth.filter(function (t) { return t.id === id; })[0], t = hsTeam(id);
    if (!y && !t) { y = D.youth[3]; }
    if (t) {
      var ros = PL.filter(function (p) { return p.team === t.id; }), any = ros.some(function (p) { return p.img; });
      document.title = t.name + ' | Bucks County Generals Baseball';
      return hero(t.name, 'Class of ' + t.grad + ' &middot; ' + t.level + ' &middot; Based in Chalfont', '<a href="teams.html#hs">Teams</a> &middot; High school') +
        sec('', '<div class="hd2">' + eyebrow('Roster') + '<h2>' + ros.length + ' players</h2><p>Tap a player for his recruiting page.</p></div>' +
          (any ? '<div class="pgrid" style="margin-bottom:26px">' + ros.filter(function (p) { return p.img; }).map(pcard).join('') + '</div>' : '') +
          '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th><th class="hide-s">Ht</th><th class="hide-s">Wt</th><th class="hide-s">High school</th></tr></thead><tbody>' + ros.map(function (p) {
            return '<tr><td class="n">' + esc(p.num) + '</td><td><div class="who">' + face(p, 'face') + '<a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a></div></td><td>' + (esc(p.pos) || '<span class="open">TBA</span>') + '</td><td>' + p.grad + '</td><td class="hide-s">' + esc(p.ht) + '</td><td class="hide-s">' + p.wt + '</td><td class="hide-s">' + (esc(p.hs) || '') + '</td></tr>';
          }).join('') + '</tbody></table></div><p class="fine">Roster, numbers, positions, heights and weights as published on the club\'s ' + t.grad + ' roster page. High schools are from each player\'s club profile.' + (any ? '' : ' The club has not posted headshots for this team yet, so players show initials.') + '</p>') +
        sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Summer 2027') + '<h2>Where to see them</h2>' + (t.sched ? '<ul class="dlist" style="margin-top:16px">' + D.summer2027.map(function (e) { return '<li><span class="dwide">' + e[2] + '</span><div><b>' + esc(e[3]) + '</b></div></li>'; }).join('') + '</ul><p class="fine" style="margin-top:12px">As posted on the club\'s 2028 roster page.</p>' : '<p style="margin-top:12px">The club lists this team\'s Summer 2027 schedule as TBD. Events show here, with dates and maps, as soon as they are set.</p><p class="fine">Past Generals high school summers have included:</p>' + ticks(D.hsEvents)) + '</div><div>' + eyebrow('Recruiting contact') + '<h2>' + CONTACT.name + '</h2><p style="margin-top:10px">' + CONTACT.role + '</p><div class="row"><a class="btn btn--red" href="mailto:' + CONTACT.email + '">Email Alex</a><a class="btn btn--line" href="' + tel(CONTACT.phone) + '">' + CONTACT.phone + '</a></div><p class="fine" style="margin-top:22px">High school staff named on the club\'s coaches page:</p>' + facts(D.hsStaff.map(function (s) { return [s[0], s[1]]; })) + '</div></div>') +
        sec('', '<div class="split split--top"><div>' + eyebrow('The program') + '<h2>What a high school General gets</h2>' + ticks(D.hsGets) + '</div><div>' + pic('pg-swing', '3/2') + '<p class="cap">Outdoor practices are at Plumstead Christian Academy.</p></div></div>') + tryCta();
    }
    var l = loc(y.town), nt = y.town === 'newtown';
    document.title = y.age + ' Generals ' + l.name + ' | Bucks County Generals Baseball';
    return hero(y.age + ' Generals', l.name + ' &middot; Spring / Summer 2027', '<a href="teams.html#' + y.town + '">Teams</a> &middot; ' + l.name) +
      sec('', '<div class="split split--top"><div>' + pic(nt ? 'mound-visit' : 'coach-talk', '4/3') + '<p class="cap">From the club\'s own photos. This team\'s photo goes here.</p></div><div>' +
        facts([['Age group', y.age], ['Town', 'Generals ' + l.name], ['Indoor', nt ? 'PDC' : 'Generals Training Center, 31 Oak Avenue, Chalfont'], ['Outdoor', nt ? 'Council Rock schools in the area' : 'Schools near the Chalfont facility'], ['Season', 'March to June or July, about 8 weekend events'], ['Tryouts', nt ? 'Complete. Private tryouts if a spot opens.' : 'Held Sept. 25 to 27. Private tryouts if a spot opens.']]) +
        (y.extra ? '<p class="fine" style="margin-top:14px">' + y.extra + '</p>' : '') + '<div class="row"><a class="btn btn--red" href="tryouts.html">Ask about a spot</a></div></div></div>') +
      sec('sec--bone', '<div class="split split--top"><div>' + eyebrow('Coaches') + '<h2>Who coaches ' + y.age + '</h2>' + (y.coaches.length ? '<div style="margin-top:10px">' + y.coaches.map(function (c) { var s = D.staff.filter(function (s) { return s.name.indexOf(c[0].split(' ').pop()) > -1; })[0]; return '<article class="stf">' + (s ? '<div class="pic"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy"></div>' : '<div class="pic mono"><span>' + inits(c[0]) + '</span></div>') + '<div><h3>' + esc(c[0]) + '</h3><p class="stf__r">' + esc(c[1]) + '</p>' + (s ? '<a class="lnk" style="margin-top:4px" href="coaches.html#' + s.id + '">Full bio</a>' : '') + '</div></article>'; }).join('') + '</div><p class="fine" style="margin-top:12px">As worded in the staff bios on the club\'s coaches page, which name a season for each assignment. The club confirms 2027 staff.</p>' : '<p style="margin-top:12px">The club\'s coaches page does not name a coach for this age group yet. This spot is ready for a photo, a short bio and a way to reach him.</p>') + '</div>' +
        '<div>' + eyebrow('Roster') + '<h2>Roster</h2><p style="margin-top:12px">The club does not publish 9U to 14U rosters, so no names are shown. One sample row shows the layout.</p><div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>B/T</th></tr></thead><tbody><tr><td class="n">7</td><td><b>Sample P.</b> ' + smp() + '</td><td>SS / P</td><td>R/R</td></tr></tbody></table></div><p class="fine">For players this age the finished site shows first name and last initial only.</p></div></div>') +
      sec('', '<div class="split split--top"><div>' + eyebrow('What is included') + '<h2>Playing for the ' + y.age + ' Generals</h2>' + ticks(D.youthGets.filter(function (g) { return nt ? !/^Chalfont/.test(g) : !/^Newtown/.test(g); })) + '</div><div>' + eyebrow('Schedule') + '<h2>Tournaments</h2><p style="margin-top:12px">9U to 14U Generals travel to ' + D.circuits.slice(0, 6).join(', ') + ' events and compete locally at ' + D.circuits.slice(6).join(', ') + ' events. Once the 2027 schedule is set, this team\'s weekends list here with dates, fields and maps.</p><a class="lnk" href="schedule.html">Club schedule</a></div></div>') + tryCta();
  };

  P.players = function () {
    var groups = [['', 'All'], ['2028', '2028'], ['2029', '2029'], ['2030', '2030'], ['P', 'Pitchers'], ['C', 'Catchers'], ['INF', 'Infield'], ['OF', 'Outfield']];
    function tags(p) { var s = p.pos.toUpperCase(), t = [String(p.grad)]; if (/HP/.test(s)) t.push('P'); if (/(^|[^A-Z])C([^A-Z]|$)/.test(s)) t.push('C'); if (/SS|2B|3B|1B|INF/.test(s)) t.push('INF'); if (/OF/.test(s)) t.push('OF'); return t.join(' '); }
    return hero('Players board', 'For college coaches. Every high school General the club lists, by class and position.', 'Recruiting') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter players">' + groups.map(function (g, i) { return '<button class="chip" aria-pressed="' + (i ? 'false' : 'true') + '" data-f="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div>' +
        '<div class="tblw"><table class="tbl" id="board"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th><th class="hide-s">Ht / Wt</th><th class="hide-s">High school</th><th class="hide-s">Team</th></tr></thead><tbody>' +
        '<tr data-t="2028 P INF"><td class="n">00</td><td><div class="who"><div class="pic mono mono--red face"><span>SP</span></div><span><a href="player.html?p=sample">Sample Player</a> ' + smp() + '</span></div></td><td>SS / RHP</td><td>2028</td><td class="hide-s">6\'0" / 175</td><td class="hide-s">Sample High School</td><td class="hide-s">Shows a full profile</td></tr>' +
        PL.map(function (p) { return '<tr data-t="' + tags(p) + '"><td class="n">' + esc(p.num) + '</td><td><div class="who">' + face(p, 'face') + '<a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a></div></td><td>' + (esc(p.pos) || '<span class="open">TBA</span>') + '</td><td>' + p.grad + '</td><td class="hide-s">' + esc(p.ht) + ' / ' + p.wt + '</td><td class="hide-s">' + esc(p.hs) + '</td><td class="hide-s">' + hsTeam(p.team).name.replace('Generals ', '') + '</td></tr>'; }).join('') +
        '</tbody></table></div><p class="fine" id="count"></p>' +
        '<p class="fine fine--box">Names, numbers, classes, positions, heights, weights and high schools are copied from the club\'s own roster and player pages. Positions marked TBA are blank on the club\'s site. Nothing else is added. The Sample Player row opens a profile with sample measurables so you can see a finished page.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('Recruiting contact') + '<h2>Talk to ' + CONTACT.name + '</h2><p style="margin-top:12px">' + CONTACT.role + '. The club employs a full-time recruiting placement director and meets with every family individually.</p><div class="row"><a class="btn btn--red" href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a><a class="btn btn--line" href="' + tel(CONTACT.phone) + '">' + CONTACT.phone + '</a></div></div><div>' + eyebrow('Summer 2027') + '<h2>See the 2028s</h2><ul class="dlist" style="margin-top:14px">' + D.summer2027.slice(0, 4).map(function (e) { return '<li><span class="dwide">' + e[2] + '</span><div><b>' + esc(e[3]) + '</b></div></li>'; }).join('') + '</ul><a class="lnk" href="schedule.html">Full summer schedule</a></div></div>');
  };

  P.player = function () {
    var id = qs('p') || 'sample', p = id === 'sample' ? SAMPLE : (PL.filter(function (x) { return x.id === id; })[0] || SAMPLE), t = hsTeam(p.team), s = !!p.sample;
    document.title = p.name + ', Class of ' + p.grad + ' | Bucks County Generals Baseball';
    var M = [['60 yard dash', '6.95'], ['Exit velocity', '88'], ['Infield velocity', '81'], ['Fastball', '82 to 84'], ['Curveball', '68 to 70'], ['Changeup', '74 to 75'], ['Pop time', ''], ['Outfield velocity', '']];
    var mates = PL.filter(function (x) { return x.team === p.team && x.id !== p.id && x.img; }).slice(0, 8);
    return '<section class="ph"><div class="wrap">' + eyebrow('<a href="players.html">Players board</a> &middot; <a href="team.html?t=' + t.id + '">' + t.name + '</a>') + '<h1>' + esc(p.name) + (s ? ' ' + smp() : '') + '</h1><p class="ph__sub">Class of ' + p.grad + (p.pos ? ' &middot; ' + esc(p.pos) : '') + ' &middot; #' + esc(p.num) + '</p></div></section><div class="phbar"><div class="stitch"></div></div>' +
      sec('', '<div class="pl"><div>' + (p.img ? '<div class="pic pl__pic" data-full="img/players/' + p.img + '.webp" data-cap="' + esc(p.name) + '" tabindex="0" role="button" aria-label="Open photo"><img src="img/players/' + p.img + '.webp" alt="' + esc(p.name) + '"></div><p class="cap">Media Day headshot from the club\'s roster page.</p>' : '<div class="pic pl__pic mono' + (s ? ' mono--red' : '') + '"><span class="pl__num" style="color:#fff">' + esc(p.num) + '</span></div><p class="cap">' + (s ? 'A Media Day headshot goes here.' : 'The club has not posted a headshot for this player yet.') + '</p>') + '</div><div>' +
        facts([['Team', '<a href="team.html?t=' + t.id + '">' + t.name + '</a>'], ['Class', p.grad], ['Position', esc(p.pos) || '<span class="open">Not listed yet</span>'], ['Height', esc(p.ht) || '<span class="open">Not listed yet</span>'], ['Weight', p.wt ? p.wt + ' lbs' : '<span class="open">Not listed yet</span>'], ['High school', esc(p.hs) || '<span class="open">Not listed yet</span>']]) +
        '<div class="row"><a class="btn btn--red" href="mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Generals ' + p.grad + ': ' + p.name) + '">Email his recruiting coordinator</a><button class="btn btn--line" id="copyLink" type="button">Copy page link</button></div>' +
        '<h2 style="margin-top:40px;font-size:40px">Scout Day measurables ' + (s ? smp() : '') + '</h2><dl class="meas" style="margin-top:14px">' + M.map(function (m) { return '<div><dt>' + m[0] + '</dt>' + (s && m[1] ? '<dd>' + m[1] + '</dd>' : '<dd class="wait">' + (s ? 'Not tested' : 'Posts after Scout Day') + '</dd>') + '</div>'; }).join('') + '</dl>' +
        '<p class="fine" style="margin-top:12px">' + (s ? 'These numbers are made up to show a finished profile. Real profiles fill from the club\'s Scout Day, where video and metrics are captured for every player.' : 'No numbers are shown because none are posted for this player. The club captures video and metrics for every player at Scout Day, and they drop into these boxes.') + '</p></div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Summer 2027') + '<h2>Where to see him</h2>' + (t.sched || s ? '<ul class="dlist" style="margin-top:16px">' + D.summer2027.map(function (e) { return '<li><span class="dwide">' + e[2] + '</span><div><b>' + esc(e[3]) + '</b></div></li>'; }).join('') + '</ul><p class="fine" style="margin-top:12px">Generals 2028 schedule as posted by the club.</p>' : '<p style="margin-top:12px">The club lists the ' + t.name + ' Summer 2027 schedule as TBD. Events show here as soon as they are set.</p>') + '</div><div>' + eyebrow('Contact') + '<h2>' + CONTACT.name + '</h2><p style="margin-top:10px">' + CONTACT.role + '</p><div class="row"><a class="btn btn--red" href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a><a class="btn btn--line" href="' + tel(CONTACT.phone) + '">' + CONTACT.phone + '</a></div><p class="fine" style="margin-top:18px">College coaches reach the club, not the player. No player contact details are shown on this site.</p></div></div>') +
      (mates.length ? sec('', '<div class="hd2">' + eyebrow(t.name) + '<h2>Teammates</h2></div><div class="ribbon" tabindex="0" aria-label="Teammates, swipe sideways">' + mates.map(pcard).join('') + '</div>') : '');
  };

  P.commits = function () {
    var years = CM.map(function (c) { return c.cls; }).filter(function (v, i, a) { return a.indexOf(v) === i; }), pros = CM.filter(function (c) { return c.pro; }), alum = CM.filter(function (c) { return c.img; });
    var d1 = CM.filter(function (c) { return c.lvl === 'D1'; }).length;
    return hero('Commits', CM.length + ' Generals named on the club\'s college commit list, classes of ' + years[years.length - 1] + ' to ' + years[0] + '.', 'Next level') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('Professional baseball') + '<h2>Drafted Generals</h2></div><div class="g4">' + pros.map(function (c) { return '<div class="pro"><b>' + esc(c.name) + '</b><span>' + esc(c.pro) + '</span><i>Class of ' + c.cls + ' &middot; ' + esc(c.col) + '</i></div>'; }).join('') + '</div>' +
        '<div class="nums" style="margin-top:34px"><div class="num"><b>' + CM.length + '</b><span>players named on the commit list</span></div><div class="num"><b>' + d1 + '</b><span>to Division I programs</span></div><div class="num"><b>3</b><span>MLB draft picks, including a first rounder</span></div><div class="num"><b>' + years.length + '</b><span>graduating classes in a row</span></div></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('In college now, and recent grads') + '<h2>Generals at the next level</h2><p>Photos are the players\' official college roster headshots, or the club\'s own alumni photos.</p></div><div class="agrid">' + alum.map(acard).join('') + '</div>') +
      sec('', '<div class="hd2">' + eyebrow('Every name') + '<h2>The full list</h2></div><div class="chips" id="chips" role="group" aria-label="Filter by level">' + [['', 'All'], ['D1', 'Division I'], ['D2', 'Division II'], ['D3', 'Division III'], ['JUCO', 'JUCO'], ['NAIA', 'NAIA']].map(function (g, i) { return '<button class="chip" aria-pressed="' + (i ? 'false' : 'true') + '" data-f="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div>' +
        years.map(function (y) {
          var cs = CM.filter(function (c) { return c.cls === y; });
          return '<div class="cls" data-y="' + y + '"><h3>' + y + ' <small><span class="cls__n">' + cs.length + '</span> players</small></h3><ul class="clist">' + cs.map(function (c) { return '<li data-l="' + c.lvl + '">' + (c.img ? '<div class="pic av"><img src="img/alumni/' + c.img + '.webp" alt="" loading="lazy"></div>' : '<div class="pic av mono"><span>' + inits(c.name) + '</span></div>') + '<div><b>' + esc(c.name) + '</b><span>' + esc(c.col) + (c.pro ? ' &middot; ' + esc(c.pro) : '') + '</span></div>' + (c.lvl ? '<em class="' + (c.lvl === 'D1' ? 'd1' : '') + '">' + c.lvl + '</em>' : '') + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '<p class="fine fine--box">Names, colleges and levels exactly as posted on the club\'s Commits page. Where a player is listed with two schools, both are shown.</p>') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('In their words') + '<h2>What alumni say</h2></div><div class="g2">' + D.alumniQuotes.map(function (q) { return '<blockquote class="q"><div class="qa"><div class="pic"><img src="img/alumni/' + q[0] + '.webp" alt="' + esc(q[1]) + '" loading="lazy"></div><div><p>' + esc(q[3]) + '</p><footer><b>' + esc(q[1]) + '</b>' + esc(q[2]) + '</footer></div></div></blockquote>'; }).join('') + '</div>') +
      sec('', '<div class="split"><div>' + eyebrow('Recruiting') + '<h2>Guidance through the process</h2><p style="margin-top:12px">The Generals employ a full-time recruiting placement director. Each off-season starts with a recruiting seminar, then every family meets individually to build a plan, using software that matches college roster openings with a player\'s athletic and academic criteria.</p><a class="lnk" href="players.html">Players board for college coaches</a></div>' + quote(D.quotes[3]) + '</div>');
  };

  P.schedule = function () {
    return hero('Schedule and results', 'Where the Generals play, what is on the calendar, and what they have won.', '2027') +
      sec('', '<div class="split split--top"><div><div class="hd2">' + eyebrow('High school &middot; Generals 2028') + '<h2>Summer 2027</h2></div><ul class="dlist">' + D.summer2027.map(function (e) { return '<li>' + tile(e[0]) + '<div><b>' + esc(e[3]) + '</b><span>' + e[2] + ', 2027</span></div></li>'; }).join('') + '</ul><p class="fine" style="margin-top:12px">As posted on the club\'s 2028 roster page. The club lists the 2029 and 2030 summer schedules as TBD.</p></div><div>' + pic('pitch-mound', '4/3') + '<div class="row"><a class="btn btn--ink" href="team.html?t=2028-black">2028 roster</a><a class="btn btn--line" href="players.html">Players board</a></div></div></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Club calendar') + '<h2>Coming up</h2><p>Every dated camp and program start the club has posted for the months ahead.</p></div><ul class="dlist">' + D.calendar.map(calRow).join('') + '</ul>') +
      sec('', '<div class="hd2">' + eyebrow('How a year runs') + '<h2>Seasons</h2></div><div class="g2">' + D.seasons.map(function (s) { return '<div class="try"><span class="try__tag try__tag--red">' + s[1] + '</span><h3>' + s[0] + '</h3><p>' + s[2] + '</p></div>'; }).join('') + '</div><p class="fine" style="margin-top:18px">9U to 14U Generals travel to ' + D.circuits.slice(0, 6).join(', ') + ' events and compete locally at ' + D.circuits.slice(6).join(', ') + ' events. 9U to 14U weekend schedules list here by team once the club sets them.</p>') +
      sec('sec--ink', '<div class="split split--top"><div><div class="hd2">' + eyebrow('Results') + '<h2>On the national stage</h2></div>' + D.honors.map(function (h) { return '<div style="margin-bottom:22px"><h3 style="color:#ff6b74">' + h[0] + ' &middot; ' + h[1] + ' Generals</h3><p style="margin-top:8px;color:#e4dfd5">' + h[2] + '</p></div>'; }).join('') + '<p class="fine">From the club\'s About page and Coach Marlow\'s staff bio. Game by game results post here by team once the club shares them.</p></div><div>' + pic('champs-2016', '960/530') + '<p class="cap" style="color:#b9b3a8">2016 14U Generals, Perfect Game Mid-Atlantic Regional champions.</p></div></div>') + tryCta();
  };

  P.tryouts = function () {
    var ages = ['9U', '10U', '11U', '12U', '13U', '14U', '15U (2030 grad)', '16U (2029 grad)', '17U (2028 grad)'];
    return hero('Tryouts', 'Spring / Summer 2027 tryouts have been held in both towns. Roster spots can still open, so sign up and the club will be in touch.', 'Become a General') +
      sec('', '<div class="g2">' + D.tryouts.map(function (t) { return '<div class="try"><span class="try__tag try__tag--red">' + t.town + '</span><span class="try__tag">' + t.status + '</span><h3>' + t.title + '</h3><p>' + t.body + '</p></div>'; }).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Sign up') + '<h2>Ask about a roster spot</h2><p style="margin-top:12px">One form for both towns. The club reviews positional needs at your player\'s age and sets up a private tryout if a spot is open.</p>' + ticks(['Tell us the town and age group', 'The club sends instructions and directions before any tryout', 'A deposit is required at tryouts. If a player is not selected, the deposit check is shredded.']) + '<p class="fine" style="margin-top:14px">Questions: <a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
        '<form class="form" id="tryForm" novalidate><div class="fld"><span class="fld__l" style="display:block;font:800 12.5px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px">Town</span><div class="seg" id="townSeg"><button type="button" aria-pressed="true" data-v="Chalfont" style="background:transparent;border-color:#fff;color:#fff">Chalfont</button><button type="button" aria-pressed="false" data-v="Newtown" style="background:transparent;border-color:#6b6b6b;color:#fff">Newtown</button></div></div>' +
        '<div class="form__2">' + field('tPlayer', 'Player name', 'text', 'required autocomplete="off"') + field('tDob', 'Date of birth', 'date', 'required') + '</div><div class="form__2">' + select('tAge', '2027 age group', ages) + select('tPos', 'Primary position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility']) + '</div><div class="form__2">' + field('tParent', 'Parent or guardian', 'text', 'required autocomplete="off"') + field('tEmail', 'Parent email', 'email', 'required autocomplete="off"') + '</div>' + field('tTeam', 'Current team (optional)', 'text', 'autocomplete="off"') +
        '<button class="btn btn--red" type="submit">Send tryout sign-up</button>' + formNote() + '</form></div>') +
      sec('sec--bone', '<div class="split"><div>' + eyebrow('Which age group?') + '<h2>2027 age chart</h2><p style="margin-top:12px">Find the birth month down the side and the birth year across the top. Tap the chart to open it full size.</p><p class="fine">The club\'s Fall 2026 / 2027 Spring and Summer age chart.</p></div><div class="pic pic--white" style="aspect-ratio:1128/462;border:2px solid #121212;border-radius:6px" data-full="img/gfx/age-chart.webp" data-cap="2026 Fall / 2027 Spring and Summer age chart" tabindex="0" role="button" aria-label="Open the age chart"><img src="img/gfx/age-chart.webp" alt="2027 age chart by birth month and year" loading="lazy" style="object-fit:contain"></div></div>') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Before you try out') + '<h2>How the Generals operate</h2>' + ticks(D.constitution.slice(0, 4).map(function (c) { return '<b>' + c[0] + '.</b> ' + c[1]; })) + '<a class="lnk" href="about.html#constitution">The Generals Constitution</a></div><div>' + pic('kneel', '4/3', { pos: '50% 45%' }) + '</div></div>');
  };

  P.register = function () {
    var teams = D.youth.map(function (y) { return y.age + ' Generals, ' + loc(y.town).name; }).concat(D.hs.map(function (t) { return t.name; }));
    return hero('Register', 'Offered a roster spot? This is where a family would accept it. One page, about three minutes, on a phone.', 'Sample registration') +
      sec('', '<div class="split split--top"><form class="form" id="regForm" novalidate>' +
        '<p class="step"><b>1</b> Team</p>' + select('rTeam', 'Team offered', teams) +
        '<p class="step"><b>2</b> Player</p><div class="form__2">' + field('rFirst', 'First name', 'text', 'required autocomplete="off"') + field('rLast', 'Last name', 'text', 'required autocomplete="off"') + '</div><div class="form__2">' + field('rDob', 'Date of birth', 'date', 'required') + select('rBT', 'Bats / throws', ['R / R', 'L / L', 'L / R', 'R / L', 'S / R']) + '</div>' +
        '<p class="step"><b>3</b> Uniform ' + smp('Sample sizes') + '</p><div class="form__2">' + select('rShirt', 'Practice shirt size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('rPants', 'Pinstripe pants size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="form__2">' + select('rHat', 'Hat size', ['S / M', 'M / L', 'L / XL']) + field('rNum', 'Number requested', 'text', 'inputmode="numeric" maxlength="2" autocomplete="off"') + '</div>' +
        '<p class="step"><b>4</b> Parent or guardian</p><div class="form__2">' + field('rParent', 'Name', 'text', 'required autocomplete="off"') + field('rEmail', 'Email', 'email', 'required autocomplete="off"') + '</div>' + field('rPhone', 'Mobile phone', 'tel', 'autocomplete="off"') +
        '<p class="step"><b>5</b> Agreement</p><label class="chk"><input type="checkbox" id="rAgree" required><span>We have read the Generals Constitution, including the playing time, dugout and 36 hour rules.</span></label><label class="chk"><input type="checkbox" id="rTuition"><span>We understand tuition is not prorated or refunded once a player commits to a Generals team.</span></label>' +
        '<button class="btn btn--red" type="submit">Accept roster spot</button>' + formNote() + '</form>' +
        '<div><div class="try"><span class="try__tag">How payment works</span><h3>No card on this sample</h3><p>From the Generals Constitution: a deposit is required at tryouts. For the Fall team, 50% of tuition is due at tryouts. For the Spring / Summer team, tuition installments may be used, with a percentage due at tryouts. Checks are made out to BCBA.</p><p class="fine" style="margin-top:10px">The club\'s live registration runs on LeagueApps. On a finished site this page takes the deposit and sets the installments. Tuition amounts are not posted publicly, so none are shown.</p></div>' +
        '<div style="margin-top:18px">' + pic('dugout', '4/3', { pos: '50% 20%' }) + '</div><p class="fine" style="margin-top:14px">Looking for camps instead? <a href="camps.html"><b>Build a camp sign-up</b></a>. New to the club? <a href="tryouts.html"><b>Start with tryouts</b></a>.</p></div></div>');
  };

  P.camps = function () {
    var cats = D.camps.map(function (c) { return c.cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return hero('Camps', 'Hitting, pitching, catching, fielding and Little Generals, November through March, at two training centers. Pick sessions and see your total.', '2026 to 2027 indoor schedule') +
      sec('', '<div class="split split--top split--wide"><div><div class="hd2">' + eyebrow('Camp sign-up') + '<h2>Build your winter</h2><p>Three taps: where, how old, which sessions.</p></div>' +
        '<p class="step" style="margin-top:0"><b>1</b> Training center</p><div class="seg" id="locSeg"><button type="button" aria-pressed="true" data-v="chalfont">Chalfont<small>31 Oak Avenue</small></button><button type="button" aria-pressed="false" data-v="trevose">Trevose<small>535 Andrews Road</small></button></div>' +
        '<p class="step"><b>2</b> Player age</p><div class="fld"><label for="cAge">Age on the first day of camp</label><select id="cAge">' + [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(function (a) { return '<option value="' + a + '"' + (a === 11 ? ' selected' : '') + '>' + a + ' years old</option>'; }).join('') + '</select></div>' +
        '<p class="step"><b>3</b> Tap the sessions you want</p><div id="campList"></div>' +
        '<label class="chk" style="margin-top:6px"><input type="checkbox" id="cGen"><span>Current Generals player. The club gives its players a 10% camp discount.</span></label>' +
        '<div class="total" id="total"><b id="totAmt">$0</b><span id="totTxt">No sessions picked yet</span><a class="btn btn--red" href="#campForm">Next</a></div>' +
        '<p class="step"><b>4</b> Player and parent</p><form class="form" id="campForm" novalidate><div class="form__2">' + field('cPlayer', 'Player name', 'text', 'required autocomplete="off"') + field('cParent', 'Parent or guardian', 'text', 'required autocomplete="off"') + '</div><div class="form__2">' + field('cEmail', 'Parent email', 'email', 'required autocomplete="off"') + field('cPhone', 'Mobile phone', 'tel', 'autocomplete="off"') + '</div>' + field('cNote', 'Anything the coaches should know (optional)', 'text', 'autocomplete="off"') + '<button class="btn btn--red" type="submit">Reserve these sessions</button>' + formNote() + '</form></div>' +
        '<div><div class="pair">' + pic('cage-coach', '3/4', { small: true, pos: '40% 30%' }) + pic('accel-pitch', '3/4', { small: true, pos: '30% 50%' }) + '</div>' +
        '<div class="try" style="margin-top:16px"><span class="try__tag">Good to know</span><h3>How camps run</h3><p>Camps are run month by month, and pricing is based on the number of sessions scheduled that month. Dates, times, ages and prices here are copied from the club\'s 2026-27 camp pages.</p></div>' +
        '<div style="margin-top:22px">' + eyebrow('Results the club posts') + '<div class="nums" style="grid-template-columns:1fr 1fr">' + D.results.pitching.map(function (r) { return '<div class="num"><b>' + r[0] + '</b><span>of Explosive Pitchers Camp pitchers ' + r[1].replace('of pitchers ', '') + '</span></div>'; }).join('') + '</div><p class="fine" style="margin-top:14px">' + D.results.hitting + '</p></div></div></div>', 'signup') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Everything on the indoor schedule') + '<h2>Camp by camp</h2></div><div class="g3">' + cats.map(function (cat) { var cs = D.camps.filter(function (c) { return c.cat === cat; }), c = cs[0], lo = Math.min.apply(null, cs.map(function (x) { return x.min; })), hi = Math.max.apply(null, cs.map(function (x) { return x.max; })), from = Math.min.apply(null, cs.map(function (x) { return Math.min.apply(null, x.s.map(function (s) { return s[3]; })); })); return '<div class="card" id="' + c.id + '">' + (ph(c.img)[3] ? pic(c.img, '16/9', { small: true }) : '<div class="pic mono" style="aspect-ratio:16/9;font-size:44px"><span>' + esc(cat) + '</span></div>') + '<div class="card__b"><h3>' + cat + '</h3><p>' + cs.map(function (x) { return x.name; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') + '.</p><p class="fine" style="margin:0">Ages ' + lo + ' to ' + hi + ' &middot; from ' + money(from) + ' &middot; ' + cs.map(function (x) { return loc(x.loc).name; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(' and ') + '</p></div></div>'; }).join('') + '</div>') +
      sec('', '<div class="hd2">' + eyebrow('Summer') + '<h2>Summer camps</h2><p>The club has not posted 2027 summer dates yet. Here is what ran in 2026.</p></div><div class="g3">' + D.summer.map(function (s) { return '<div class="card">' + (s[3] === 'softball' ? '<div class="pic mono mono--red" style="aspect-ratio:16/9;font-size:40px"><span>Armada Softball</span></div>' : pic(s[3], '16/9', { small: true })) + '<div class="card__b"><span class="camp__k">' + s[1] + '</span><h3 style="margin-top:6px">' + s[0] + '</h3><p>' + s[2] + '</p></div></div>'; }).join('') + '</div>' +
        '<form class="form" id="summerForm" novalidate style="max-width:560px;margin-top:26px"><div class="fld"><label for="sEmail">Email me when 2027 summer dates post</label><input id="sEmail" type="email" required autocomplete="off"></div><button class="btn" type="submit">Put me on the list</button>' + formNote() + '</form>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('The mental game') + '<h2>Mental Performance Mastery series</h2><p style="margin-top:12px">An 8-week live virtual series for mature 9 to 18 year olds, run with D1 Mindset Coaching and led by Brian Weaver, the former CB West head coach who won the school\'s first PIAA District 1 title in 2023. Classes are limited to 20 athletes, with recordings for anyone who misses a night.</p><p class="fine">Registration for this series is handled by D1 Mindset. The last start date on the club\'s page is February 1, 2026.</p></div><div>' + eyebrow('Go further') + '<h2>Accelerator programs</h2><p style="margin-top:12px">Six-week hitting, pitching, catching and training programs built on an individual assessment, for 12U to 18U, college and pro players.</p><a class="btn btn--red" href="training.html" style="margin-top:8px">See the Accelerators</a></div></div>');
  };

  P.training = function () {
    return hero('Accelerator programs', 'Six weeks, built from your own assessment. For players from 12U to 18U, as well as college and pro players.', 'Private training &middot; Chalfont') +
      sec('', '<div class="g2">' + D.accel.map(function (a) { return '<div class="card" id="' + a.id + '">' + pic(a.img, '16/9', { small: true }) + '<div class="card__b"><span class="camp__k">' + a.cadence + '</span><h3 style="font-size:38px;margin-top:6px">' + a.name + '</h3>' + ticks(a.pts) + '<p style="margin-top:14px"><b style="font:800 44px/1 var(--disp)">' + money(a.price) + '</b> <span class="fine">' + a.per + '</span></p><p class="fine" style="margin:0">Staff: ' + a.staff + '</p></div></div>'; }).join('') + '</div><p class="fine fine--box">Tuition, session counts and program details are copied from the club\'s Accelerator pages.</p>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Start here') + '<h2>Request an Accelerator spot</h2><p style="margin-top:12px">Spaces are limited in each 6-week block. Tell the staff which program and when you want to start.</p>' + facts([['Where', 'Generals Training Center, Chalfont'], ['Who', '12U to 18U, college and pro players'], ['Private lessons', 'Hitting, pitching, fielding and catching, at Chalfont only. Ask on this form.'], ['Questions', '<a href="mailto:' + C.email + '">' + C.email + '</a>']]) + '</div>' +
        '<form class="form" id="accForm" novalidate>' + '<div class="fld"><span style="display:block;font:800 12.5px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px">Program</span><div id="accPick" style="display:grid;gap:8px">' + D.accel.map(function (a, i) { return '<button type="button" class="sess" aria-pressed="' + (i ? 'false' : 'true') + '" data-p="' + a.price + '" data-n="' + a.name + '" style="background:transparent;border-color:#6b6b6b;color:#fff"><div><b>' + a.name + '</b><span style="color:#b9b3a8">' + a.cadence + '</span></div><em>' + money(a.price) + '</em></button>'; }).join('') + '<button type="button" class="sess" aria-pressed="false" data-p="0" data-n="Private lessons" style="background:transparent;border-color:#6b6b6b;color:#fff"><div><b>Private lessons</b><span style="color:#b9b3a8">Rate set by the club</span></div><em></em></button></div></div>' +
        '<p style="font:800 30px/1 var(--disp);text-transform:uppercase;margin:4px 0 0">Tuition: <span id="accTot">' + money(D.accel[0].price) + '</span></p>' +
        '<div class="form__2">' + field('aPlayer', 'Player name', 'text', 'required autocomplete="off"') + select('aLevel', 'Level', ['12U', '13U', '14U', 'High school', 'College', 'Pro']) + '</div><div class="form__2">' + field('aEmail', 'Email', 'email', 'required autocomplete="off"') + select('aStart', 'Preferred start', ['January 2027', 'February 2027', 'March 2027', 'Spring 2027', 'Summer 2027']) + '</div><button class="btn btn--red" type="submit">Request my spot</button>' + formNote() + '</form></div>') +
      sec('sec--bone', '<div class="split"><div>' + eyebrow('The tools') + '<h2>Where development meets data</h2>' + ticks(['Rapsodo hitting and pitching units', 'Blast Motion swing analyzers', 'K-Vest motion capture', 'VALD force plates and a dynamometer', 'Uplift markerless biomechanics', 'Assessments by a Doctor of Physical Therapy']) + '</div><div>' + pic('weights', '1600/828') + '<p class="cap">Strength work in the 1,500 square foot Generals Training Center.</p><div style="margin-top:14px">' + pic('hiplock', '1208/728') + '</div></div></div>');
  };

  P.facility = function () {
    var ch = loc('chalfont'), tr = loc('trevose'), nt = loc('newtown');
    function block(l, imgs, i) { return sec(i % 2 ? 'sec--bone' : '', '<div class="split split--top"><div><div class="hd2">' + eyebrow(l.id === 'newtown' ? 'Lower Bucks teams' : l.id === 'chalfont' ? 'Home base' : 'Lower Bucks camps') + '<h2>' + l.title + '</h2><p>' + l.blurb + '</p></div>' + ticks(l.facts) + '<p style="margin-top:16px"><b>' + l.addr + '</b></p>' + (l.note ? '<p class="fine">' + l.note + '</p>' : '') + (l.map ? '<a class="btn btn--line" href="' + l.map + '" target="_blank" rel="noopener">Open in Maps</a>' : '') + '</div><div>' + imgs.map(function (im, k) { return '<div style="margin-bottom:12px">' + pic(im[0], im[1], { pos: im[2] }) + '</div>'; }).join('') + '<p class="cap">From the club\'s own training and game photos.</p></div></div>', l.id); }
    return hero('Facilities', 'Two Generals Training Centers, plus a Newtown base for the Lower Bucks teams.', 'Chalfont &middot; Trevose &middot; Newtown') +
      block(ch, [['weights', '1600/828'], ['accel-hit', '1398/645']], 0) + block(tr, [['accel-pitch', '1600/786'], ['hiplock', '1208/728']], 1) + block(nt, [['kneel', '4/3', '50% 45%']], 2) +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Team training') + '<h2>Rent the tunnels</h2><p style="margin-top:12px">Outside teams and organizations can rent either training center for a winter block.</p>' + facts([['Trevose', '$100 an hour. 3 tunnel minimum, 10 week minimum.'], ['Chalfont', '4 tunnel minimum, 10 week minimum. Rate on request.'], ['Booking', 'Courtney, <a href="mailto:' + C.email + '">' + C.email + '</a>'], ['Waiver', 'Every player and coach from a renting organization registers and signs the liability waiver before entering.']]) + '</div>' +
        '<form class="form" id="rentForm" novalidate><div class="fld"><span style="display:block;font:800 12.5px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px">Training center</span><div class="seg" id="rentSeg"><button type="button" aria-pressed="true" data-v="trevose" style="background:transparent;color:#fff;border-color:#fff">Trevose</button><button type="button" aria-pressed="false" data-v="chalfont" style="background:transparent;color:#fff;border-color:#6b6b6b">Chalfont</button></div></div>' +
        '<div class="form__2"><div class="fld"><label for="rHours">Hours per week</label><select id="rHours"><option>1</option><option>1.5</option><option selected>2</option><option>3</option></select></div><div class="fld"><label for="rWeeks">Weeks</label><select id="rWeeks"><option>10</option><option>12</option><option>14</option><option>16</option></select></div></div>' +
        '<p style="font:800 30px/1.05 var(--disp);text-transform:uppercase;margin:4px 0 0" id="rentTot"></p>' +
        '<div class="form__2">' + field('rOrg', 'Team or organization', 'text', 'required autocomplete="off"') + select('rDay', 'Preferred night', ['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday']) + '</div><div class="form__2">' + field('rName', 'Your name', 'text', 'required autocomplete="off"') + field('rMail', 'Email', 'email', 'required autocomplete="off"') + '</div><button class="btn btn--red" type="submit">Request this block</button>' + formNote() + '</form></div>', 'rentals');
  };

  P.coaches = function () {
    var own = D.staff.filter(function (s) { return s.group === 'Owners and Directors'; }), lead = D.staff.filter(function (s) { return s.group === 'Leadership'; }), co = D.staff.filter(function (s) { return s.group === 'Coaches'; });
    return hero('Coaches', 'Tenured, professional coaches. A large majority of the staff has been with the Generals for more than 10 years.', 'Staff') +
      sec('', '<div class="hd2">' + eyebrow('Owners and Directors') + '<h2>Dan Kusters and Steve Marlow</h2><p>They created Bucks County Baseball Academy in 2002. Both played locally in high school, at Archbishop Wood and Council Rock, and were scholarship athletes at Villanova and Penn State.</p></div><div class="own">' + own.map(staffCard).join('') + '</div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Leadership') + '<h2>Running the program</h2></div><div class="stfgrid">' + lead.map(staffCard).join('') + '</div>') +
      sec('', '<div class="hd2">' + eyebrow('Our coaches') + '<h2>On the field and in the tunnels</h2></div><div class="stfgrid">' + co.map(staffCard).join('') + '</div><p class="fine fine--box">Names, roles, bios and photos are from each person\'s own staff page on the club\'s site. Team assignments are worded as the bios word them.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('How coaches are chosen') + '<h2>Exceptional people first</h2><p style="margin-top:12px">"We\'re not looking for baseball lifers to coach in our program, we\'re looking for exceptional people who are successful professionals outside of baseball to learn our program and mentor our players."</p><p>Every coach goes through an annual update on the hitting and pitching curriculums and meets with the Directors on conduct and standards. The experience as a General is consistent from 9U through the high school teams.</p></div>' + quote(D.quotes[2]) + '</div>') + tryCta();
  };

  P.about = function () {
    return hero('Why the Generals', 'Bucks County Baseball Academy was created by Dan Kusters and Steve Marlow in 2002. The Generals are its teams.', 'About') +
      sec('', '<div class="split"><div>' + eyebrow('Since 2002') + '<h2>A better place to play</h2><p style="margin-top:12px">The Generals were created to provide a better place to play competitive baseball. The culture is built on mentorship, developmental instruction and guidance as players and their families move from the little diamond to the big diamond, prepare for high school, and reach the collegiate and professional levels.</p><p>Along the way, coaches and players talk often about character, integrity, respect (for the game, teammates, coaches, parents, umpires and the opposition), self-discipline, grit and resiliency.</p><div class="row"><a class="btn btn--red" href="coaches.html">Meet the coaches</a><a class="btn btn--line" href="commits.html">Commit list</a></div></div><div>' + pic('huddle', '3/2') + '</div></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Back to our roots') + '<h2>Founded in Lower Bucks</h2><p>Steve Marlow began his journey at Northampton Little League. Dan Kusters developed his foundation through Newtown and Holland Little League. The Newtown teams bring the Generals back to where it started.</p></div><div class="g2">' + townCard(loc('chalfont'), true) + townCard(loc('newtown'), true) + '</div>') +
      sec('', '<div class="hd2">' + eyebrow('The Generals culture') + '<h2>What families can count on</h2></div><div class="g3">' + ['Clear, non-negotiable standards', 'Transparent communication', 'Systemized instruction', 'Skills that scale and transfer', 'Accountable, leadership-driven coaches', 'Structured, high-energy training'].map(function (x, i) { return '<div class="try"><span class="try__tag try__tag--red">0' + (i + 1) + '</span><h3>' + x + '</h3></div>'; }).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div><div class="hd2">' + eyebrow('Read before tryouts') + '<h2>The Generals Constitution</h2><p>The tournament teams are designed to supplement a player\'s township and school teams, not replace them. The short version:</p></div>' + D.constitution.map(function (c) { return '<div style="margin-bottom:18px"><h3 style="color:#ff6b74">' + c[0] + '</h3><p style="margin-top:6px;color:#e4dfd5">' + c[1] + '</p></div>'; }).join('') + '</div><div>' + eyebrow('Pitch count guide') + '<h3 style="font-size:34px">USA Baseball and ASMI limits</h3><div class="tblw" style="margin-top:14px"><table class="tbl"><thead><tr><th>Age</th><th>Per game</th><th>Per week</th></tr></thead><tbody>' + D.pitchCounts.map(function (r) { return '<tr><td style="color:#121212"><b>' + r[0] + '</b></td><td style="color:#121212">' + r[1] + '</td><td style="color:#121212">' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine" style="margin-top:10px">1,000 pitches per season at each age. Coaches speak with parents before using a pitcher more than usual.</p><div style="margin-top:18px">' + pic('mound-visit', '4/3') + '</div></div></div>', 'constitution') +
      sec('', '<div class="hd2">' + eyebrow('Our community') + '<h2>From Generals families</h2></div><div class="g2">' + D.quotes.map(quote).join('') + '</div>') + tryCta();
  };

  P.photos = function () {
    return hero('Photos', D.photos.length + ' photos from the club\'s own camera. Tap any one to open it full size.', 'Game days') +
      sec('', '<div class="phgrid">' + D.photos.map(function (p) { return pic(p[0], p[1] + '/' + p[2], { small: true }); }).join('') + '</div><p class="fine fine--box">Every photo here is from the club\'s own website. On a finished site, coaches add team albums from a phone.</p>');
  };

  P.news = function () {
    var NI = { armory: 'pitch-wide', newtown: 'kneel', catch: 'catcher', hit: 'hit-swing', pitch: 'accel-pitch', team: 'huddle' }, a = D.news.filter(function (n) { return n.id === qs('a'); })[0];
    function when(n) { return +n.date.slice(0, 4) >= 2026 || n.id === 'catching' ? longDate(n.date) : 'Updated for 2026 to 2027'; }
    if (a) {
      document.title = a.title + ' | Bucks County Generals Baseball';
      return hero(esc(a.title), when(a), '<a href="news.html">News</a>') + sec('', '<div class="art">' + pic(NI[a.img], '3/2') + '<div style="margin-top:22px">' + a.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' + (a.link ? '<a class="btn btn--red" href="' + a.link[0] + '">' + a.link[1] + '</a>' : '') + '<p style="margin-top:26px"><a class="lnk" href="news.html">All news</a></p></div>');
    }
    return hero('News', 'Updates from the Generals.', 'Club news') +
      sec('', D.news.map(function (n) { return '<a class="nws" href="news.html?a=' + n.id + '">' + pic(NI[n.img], null, { small: true, zoom: false }) + '<div><time>' + when(n) + '</time><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p></div></a>'; }).join('') + '<p class="fine fine--box">All six posts are from the club\'s own News and Updates page, shortened.</p>');
  };

  P.contact = function () {
    var ppl = [['courtney-riscica', 'Courtney Riscica', 'Administrative Director', 'bcgeneralsinfo@gmail.com', ''], ['alex-jacobs', 'Alex Jacobs', 'Director of Operations and College Recruitment Coordinator', 'jacobs.bcgenerals@gmail.com', '973-879-4726'], ['steve-marlow', 'Steve Marlow', 'Owner, Director of BCBA', 'buckscountybaseball@gmail.com', ''], ['dan-kusters', 'Dan Kusters', 'Owner, Director of BCBA', 'buckscountybaseball@gmail.com', '']];
    return hero('Contact', 'Tryouts, camps, rentals or recruiting: here is who to reach.', 'Get in touch') +
      sec('', '<div class="stfgrid">' + ppl.map(function (p) { return '<article class="stf"><div class="pic"><img src="img/coaches/' + p[0] + '.webp" alt="' + esc(p[1]) + '" loading="lazy"></div><div><h3>' + p[1] + '</h3><p class="stf__r">' + p[2] + '</p><p style="margin:6px 0 0"><a href="mailto:' + p[3] + '"><b>' + p[3] + '</b></a>' + (p[4] ? '<br><a href="' + tel(p[4]) + '"><b>' + p[4] + '</b></a>' : '') + '</p></div></article>'; }).join('') + '</div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Send a note') + '<h2>Ask the Generals</h2><p style="margin-top:12px">Pick a topic so your note lands with the right person.</p><div class="row">' + C.social.map(function (s) { return '<a class="btn btn--line" href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a>'; }).join('') + '</div></div><form class="form" id="contactForm" novalidate>' + select('kTopic', 'Topic', ['Tryouts and teams', 'Camps', 'Accelerator programs and private lessons', 'Facility rental', 'College recruiting', 'Something else']) + '<div class="form__2">' + field('kName', 'First name', 'text', 'required autocomplete="off"') + field('kEmail', 'Email address', 'email', 'required autocomplete="off"') + '</div>' + field('kPhone', 'Phone number (optional)', 'tel', 'autocomplete="off"') + '<div class="fld"><label for="kMsg">Message</label><textarea id="kMsg" maxlength="180" placeholder="Up to 180 characters"></textarea></div><button class="btn btn--red" type="submit">Send message</button>' + formNote() + '</form></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Find us') + '<h2>Three places</h2></div><div class="g3">' + D.locations.map(function (l) { return townCard(l, false); }).join('') + '</div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.style.overflow = o && window.innerWidth < 1020 ? 'hidden' : ''; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!sheet.hidden) mb.click(); closeLb(); } });

  /* lightbox */
  var lb = null;
  function closeLb() { if (lb) { lb.remove(); lb = null; document.body.style.overflow = ''; } }
  function openLb(src, cap) {
    closeLb(); lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Photo');
    lb.innerHTML = '<button class="lb__x" type="button">Close</button><img src="' + src + '" alt="' + esc(cap || '') + '">' + (cap ? '<p class="lb__c">' + esc(cap) + '</p>' : '');
    lb.addEventListener('click', closeLb); document.body.appendChild(lb); document.body.style.overflow = 'hidden'; lb.querySelector('button').focus();
  }
  document.addEventListener('click', function (e) { var p = e.target.closest && e.target.closest('.pic[data-full]'); if (p) { e.preventDefault(); openLb(p.getAttribute('data-full'), p.getAttribute('data-cap')); } });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target.getAttribute('data-full'), e.target.getAttribute('data-cap')); } });

  /* sample forms: validate, then show a confirmation. Nothing is sent anywhere. */
  function sampleForm(id, title, lines) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Array.prototype.filter.call(f.querySelectorAll('[required]'), function (i) { return i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); });
      Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (i) { i.style.outline = ''; });
      if (bad.length) { bad.forEach(function (i) { i.style.outline = '3px solid #ff5a64'; }); bad[0].focus(); return; }
      var extra = typeof lines === 'function' ? lines() : (lines || []);
      if (extra === false) return;
      var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      d.innerHTML = '<h3>' + title + '</h3>' + (extra.length ? '<ul>' + extra.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '<p style="margin:0"><b>This is a sample site. Nothing was sent, nothing was saved and no payment was taken.</b> On the finished site this goes straight to the Generals office.</p>';
      f.replaceWith(d); d.focus(); d.scrollIntoView({ block: 'center' });
    });
  }
  function seg(id, cb) {
    var s = document.getElementById(id); if (!s) return;
    s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(s.querySelectorAll('button'), function (x) { var on = x === b; x.setAttribute('aria-pressed', String(on)); if (x.style.borderColor) x.style.borderColor = on ? '#fff' : '#6b6b6b'; }); if (cb) cb(b.getAttribute('data-v')); });
  }
  function val(id) { var e = document.getElementById(id); return e ? esc(e.value) : ''; }

  sampleForm('tryForm', 'Tryout sign-up ready', function () { return ['Town: ' + esc(document.querySelector('#townSeg [aria-pressed=true]').getAttribute('data-v')), 'Age group: ' + val('tAge'), 'Player: ' + val('tPlayer')]; });
  seg('townSeg');
  sampleForm('regForm', 'Roster spot accepted', function () { return ['Team: ' + val('rTeam'), 'Player: ' + val('rFirst') + ' ' + val('rLast')]; });
  sampleForm('contactForm', 'Message ready', function () { return ['Topic: ' + val('kTopic')]; });
  sampleForm('summerForm', 'You are on the summer list', []);

  /* chips: players board and commit list */
  var chips = document.getElementById('chips');
  if (chips && page === 'players') {
    var rows = document.querySelectorAll('#board tbody tr'), count = document.getElementById('count');
    var run = function (f) { var n = 0; Array.prototype.forEach.call(rows, function (r) { var on = !f || (' ' + r.getAttribute('data-t') + ' ').indexOf(' ' + f + ' ') > -1; r.hidden = !on; if (on) n++; }); count.textContent = n + ' shown, including the sample row.'; };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); run(b.getAttribute('data-f')); });
    run('');
  }
  if (chips && page === 'commits') {
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return; var f = b.getAttribute('data-f');
      Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); });
      Array.prototype.forEach.call(document.querySelectorAll('.cls'), function (c) { var n = 0; Array.prototype.forEach.call(c.querySelectorAll('li'), function (li) { var on = !f || li.getAttribute('data-l') === f; li.hidden = !on; li.style.display = on ? '' : 'none'; if (on) n++; }); c.hidden = !n; c.querySelector('.cls__n').textContent = n; });
    });
  }
  var cp = document.getElementById('copyLink');
  if (cp) cp.addEventListener('click', function () { var done = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done(); });

  /* camps: location, age, sessions, running total */
  if (page === 'camps') {
    var st = { loc: 'chalfont', age: 11, picks: {} }, list = document.getElementById('campList'), amt = document.getElementById('totAmt'), txt = document.getElementById('totTxt'), gen = document.getElementById('cGen');
    var picked = function () {
      var out = [];
      D.camps.forEach(function (c) { if (c.loc !== st.loc || st.age < c.min || st.age > c.max) return; c.s.forEach(function (s) { if (st.picks[c.id + ':' + s[0]] && !(s[4] && st.age < s[4])) out.push({ c: c, label: c.name + ', ' + s[1] + ' (' + s[2] + ')', price: s[3], disc: !c.noDiscount }); }); if (c.addon && st.picks[c.id + ':addon']) { var m = c.s.filter(function (s) { return st.picks[c.id + ':' + s[0]]; }).length; if (m) out.push({ c: c, label: c.addon[0] + ', ' + m + (m > 1 ? ' months' : ' month'), price: c.addon[2] * m, disc: true }); } });
      return out;
    };
    var total = function () {
      var p = picked(), sum = 0, off = 0; p.forEach(function (x) { sum += x.price; if (gen.checked && x.disc) off += x.price * 0.1; });
      off = Math.round(off); amt.textContent = money(sum - off);
      txt.innerHTML = p.length ? p.length + (p.length > 1 ? ' items' : ' item') + ' at ' + loc(st.loc).name + (off ? '<br>Includes ' + money(off) + ' Generals discount' : '') : 'No sessions picked yet';
      return { p: p, sum: sum, off: off };
    };
    var draw = function () {
      var cs = D.camps.filter(function (c) { return c.loc === st.loc && st.age >= c.min && st.age <= c.max; });
      list.innerHTML = cs.length ? cs.map(function (c) {
        return '<div class="camp"><div class="camp__h">' + (ph(c.img)[3] ? pic(c.img, '1/1', { small: true, zoom: false }) : '<div class="pic mono" style="aspect-ratio:1/1;font-size:30px"><span>' + inits(c.name) + '</span></div>') + '<div><span class="camp__k">' + c.cat + ' &middot; ages ' + c.min + ' to ' + c.max + '</span><h3>' + c.name + '</h3><p class="camp__w">' + c.when + '</p></div></div><p class="camp__d">' + c.blurb + '</p><div class="camp__s">' +
          c.s.map(function (s) { var k = c.id + ':' + s[0], no = s[4] && st.age < s[4]; return '<button type="button" class="sess" data-k="' + k + '" aria-pressed="' + (!!st.picks[k] && !no) + '"' + (no ? ' disabled' : '') + '><div><b>' + s[1] + '</b><span>' + s[2] + (no ? '. Ages ' + s[4] + ' and up' : '') + '</span></div><em>' + money(s[3]) + '</em></button>'; }).join('') +
          (c.addon ? '<button type="button" class="sess" data-k="' + c.id + ':addon" aria-pressed="' + !!st.picks[c.id + ':addon'] + '"><div><b>Add ' + c.addon[0] + '</b><span>' + c.addon[1] + '</span></div><em>' + money(c.addon[2]) + '<small style="font:600 12px/1 var(--body);display:block">a month</small></em></button>' : '') + '</div></div>';
      }).join('') : '<div class="empty">No ' + loc(st.loc).name + ' camps on the posted schedule for a ' + st.age + ' year old. ' + (st.loc === 'trevose' ? 'Try Chalfont, which runs more age groups.' : 'Try another age.') + '</div>';
      total();
    };
    seg('locSeg', function (v) { st.loc = v; draw(); });
    document.getElementById('cAge').addEventListener('change', function (e) { st.age = +e.target.value; draw(); });
    list.addEventListener('click', function (e) { var b = e.target.closest('.sess'); if (!b || b.disabled) return; var k = b.getAttribute('data-k'); st.picks[k] = !st.picks[k]; b.setAttribute('aria-pressed', String(st.picks[k])); total(); });
    gen.addEventListener('change', total);
    sampleForm('campForm', 'Camp sign-up ready', function () {
      var t = total(); if (!t.p.length) { txt.innerHTML = '<b style="color:#ff6b74">Pick at least one session above first.</b>'; document.getElementById('campList').scrollIntoView({ block: 'start' }); return false; }
      return t.p.map(function (x) { return esc(x.label) + ': ' + money(x.price); }).concat(t.off ? ['Generals player discount: minus ' + money(t.off)] : [], ['<b>Total: ' + money(t.sum - t.off) + '</b> for ' + val('cPlayer') + ', age ' + st.age + ', at ' + loc(st.loc).name]);
    });
    draw();
  }

  /* accelerator request */
  var ap = document.getElementById('accPick');
  if (ap) {
    ap.addEventListener('click', function (e) { var b = e.target.closest('.sess'); if (!b) return; Array.prototype.forEach.call(ap.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); c.style.borderColor = c === b ? '#c5202b' : '#6b6b6b'; }); var p = +b.getAttribute('data-p'); document.getElementById('accTot').textContent = p ? money(p) : 'set by the club'; });
    ap.children[0].style.borderColor = '#c5202b';
    sampleForm('accForm', 'Accelerator request ready', function () { var b = ap.querySelector('[aria-pressed=true]'); return ['Program: ' + esc(b.getAttribute('data-n')), 'Start: ' + val('aStart'), 'Player: ' + val('aPlayer') + ', ' + val('aLevel')]; });
  }

  /* rental estimate */
  if (document.getElementById('rentForm')) {
    var rs = { f: 'trevose' }, rt = document.getElementById('rentTot');
    var rcalc = function () { var h = +document.getElementById('rHours').value, w = +document.getElementById('rWeeks').value; rt.innerHTML = rs.f === 'trevose' ? 'Estimate: ' + money(100 * h * w) + ' <span class="fine" style="font:500 14px/1.3 var(--body);text-transform:none;display:block;margin-top:4px">' + h + ' hours a week for ' + w + ' weeks at $100 an hour, all 3 tunnels</span>' : 'Chalfont rate on request <span class="fine" style="font:500 14px/1.3 var(--body);text-transform:none;display:block;margin-top:4px">' + h + ' hours a week for ' + w + ' weeks, 4 tunnels or more</span>'; return rt.textContent; };
    seg('rentSeg', function (v) { rs.f = v; rcalc(); });
    document.getElementById('rHours').addEventListener('change', rcalc); document.getElementById('rWeeks').addEventListener('change', rcalc); rcalc();
    sampleForm('rentForm', 'Rental request ready', function () { return [esc(loc(rs.f).title), val('rHours') + ' hours a week for ' + val('rWeeks') + ' weeks, ' + val('rDay') + ' nights', 'For: ' + val('rOrg')]; });
  }

  if (location.hash) { var tg = document.getElementById(location.hash.slice(1)); if (tg) setTimeout(function () { tg.scrollIntoView(); }, 60); }
})();
