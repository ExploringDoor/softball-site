/* Dragon Army Basketball sample site. Plain JS, no build step. Content comes from js/data.js. */
(function () {
  'use strict';
  var D = window.DAB, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function nice(s) { var a = s.split('-'); return MON[+a[1] - 1] + ' ' + (+a[2]) + ', ' + a[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function pic(src, ratio, alt, o) { o = o || {}; return '<div class="pic ' + (o.cls || '') + '" style="aspect-ratio:' + ratio + '"' + (o.full ? ' data-full="' + src + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '"' + (o.eager ? '' : ' loading="lazy"') + (o.pos ? ' style="object-position:' + o.pos + '"' : '') + '></div>'; }
  function ph(name) { return 'img/photos/' + name + '.webp'; }
  /* half court lines: the club's motif on this site */
  function court(cls) { return '<svg class="court ' + (cls || '') + '" viewBox="0 0 500 470" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M30 0v140c0 130 99 235 220 235s220-105 220-235V0"/><path d="M170 0v190h160V0"/><path d="M190 190a60 60 0 0 0 120 0"/><path d="M190 190a60 60 0 0 1 120 0" stroke-dasharray="10 10"/><path d="M0 470h500"/><path d="M190 470a60 60 0 0 1 120 0"/><circle cx="250" cy="52" r="9"/><path d="M220 40h60"/></svg>'; }
  function tip() { return '<svg class="tip" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 12h19M12 2.5c-4 3-4 16 0 19M12 2.5c4 3 4 16 0 19" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'; }
  function kick(t) { return '<p class="kick">' + tip() + '<span>' + t + '</span></p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p) { return '<header class="shead">' + (k ? kick(k) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</header>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld fld--wide"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="3"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  var GRADES = ['2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th'];
  function allTeams() { return D.grades.concat(D.hs); }
  function findTeam(id) { return allTeams().filter(function (t) { return t.id === id; })[0]; }
  function players() {
    var m = {}, out = [];
    D.hs.forEach(function (t) { t.roster.forEach(function (r) { var id = slug(r[3]); if (!m[id]) { m[id] = { id: id, num: r[0], pos: r[1], ht: r[2], name: r[3], cls: r[4], teams: [] }; out.push(m[id]); } m[id].teams.push(t); }); });
    return out;
  }

  var NAV = [['teams.html', 'Teams', 'teams team'], ['players.html', 'Players', 'players player'], ['camps.html', 'Camps', 'camps'], ['schedule.html', 'Schedule', 'schedule'], ['coaches.html', 'Coaches', 'coaches'], ['alumni.html', 'Alumni', 'alumni'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['contact.html', 'Contact', 'contact']];
  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="top__in">' +
      '<a class="brand" href="index.html" aria-label="Dragon Army Basketball home"><img src="img/logo.png" alt="Dragon Army Basketball logo" width="416" height="518"><span><b>Dragon Army</b><i>Basketball</i></span></a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2].split(' ').indexOf(page) > -1 ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="nav__reg" href="register.html">Register</a></nav>' +
      '<a class="btn btn--sm top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button>' +
      '</div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in">' +
      '<a class="foot__logo" href="index.html"><img src="img/logo.png" alt="Dragon Army Basketball" width="416" height="518" loading="lazy"></a>' +
      '<p class="foot__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.ig + '" rel="noopener">' + C.igName + '</a></p>' +
      '<p class="foot__l"><a href="tryouts.html">Tryouts</a><a href="camps.html">Camps</a><a href="register.html">Register</a><a href="contact.html">Contact</a></p>' +
      '<p class="foot__s">Sample site built for Dragon Army Basketball by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function phead(k, title, sub, photo, pos) {
    return '<section class="phead' + (photo ? ' phead--pic' : '') + '"><div class="wrap phead__in"><div class="phead__t">' + kick(k) + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (photo ? pic(photo, '3/2', title, { eager: true, pos: pos, cls: 'phead__p' }) : '') + '</div>' + court('phead__court') + '</section>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Ready to get in the gym?</h2><p>Two practices a week, weekend tournaments, and coaches who teach the game.</p></div><div class="cta__b"><a class="btn" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div></div></section>';
  }

  /* ---------- cards ---------- */
  function gradeTile(g) { return '<a class="gtile" href="team.html?id=' + g.id + '" aria-label="' + g.name + '"><b>' + g.n + '<sup>' + g.name.slice(1, 3) + '</sup></b><span>Grade</span><i>' + (g.note ? 'Practices only' : '2 practices a week') + '</i></a>'; }
  function hsCard(t) { return '<a class="hcard" href="team.html?id=' + t.id + '"><div class="hcard__t"><b>' + t.name + '</b><span>' + t.roster.length + ' players listed</span></div><ul>' + t.roster.slice(0, 4).map(function (r) { return '<li><i>' + r[0] + '</i>' + esc(r[3]) + '<em>' + r[1] + '</em></li>'; }).join('') + '</ul><span class="more">Roster and schedule</span></a>'; }
  function newsCard(n, big) { return '<article class="ncard' + (big ? ' ncard--big' : '') + '">' + (n.flyer ? '<div class="ncard__date"><b>' + MON[+n.date.split('-')[1] - 1].slice(0, 3) + '</b><i>' + (+n.date.split('-')[2]) + '</i></div>' : pic(n.img, '3/2', n.title)) + '<div class="ncard__b"><time>' + nice(n.date) + '</time><h3>' + esc(n.title) + '</h3><p>' + esc(n.body) + '</p><p class="ncard__l"><a class="more" href="' + n.link + '">' + n.cta + '</a>' + (n.flyer ? '<button class="linkbtn" data-full="' + n.img + '">Open the club\'s flyer</button>' : '') + '</p></div></article>'; }
  function playerRow(p) { return '<a class="prow" href="player.html?id=' + p.id + '" data-cls="' + p.cls + '" data-pos="' + p.pos + '"><span class="prow__n">' + p.num + '</span><span class="prow__m"><b>' + esc(p.name) + '</b><i>' + p.teams.map(function (t) { return t.name; }).join(' and ') + '</i></span><span class="prow__d"><em>' + p.pos + '</em><em>' + esc(p.ht) + '</em><em>' + p.cls + '</em></span></a>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var al = D.alumni, hoop = al.filter(function (a) { return /Basketball/.test(a[1]) && !/Club/.test(a[1]); }).length, d1 = al.filter(function (a) { return /D1/.test(a[1]); }).length;
    var h = '<section class="hero"><div class="wrap hero__in"><div class="hero__t">' +
      '<img class="hero__logo" src="img/logo.png" alt="Dragon Army Basketball" width="416" height="518">' +
      '<p class="hero__k">' + esc(C.line) + '</p>' +
      '<h1>Learn the game.<br>Sharpen your skills.<br><em>Have fun.</em></h1>' +
      '<p class="hero__p">AAU teams for 2nd grade through high school, summer camps in Roseland, and skills training all year. Summit, Livingston and Morristown area, since 2014.</p>' +
      '<div class="hero__b"><a class="btn" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div></div>' +
      '<div class="hero__p2">' + pic(ph('act5'), '3/2', 'Dragon Army players in a huddle with their coach', { eager: true, cls: 'hero__pic' }) + '<div class="hero__mini">' + pic(ph('act2'), '3/2', 'Dragon Army guard on defense', { eager: true }) + pic(ph('act6'), '3/2', 'Dragon Army players on the break', { eager: true }) + '</div></div>' +
      '</div>' + court('hero__court') + '</section>';

    h += '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>2014</b><span>First season. David Newton started the program the year he graduated from Wake Forest.</span></div>' +
      '<div><b>3 to 26</b><span>"Our 3 teams have grown to 26... and counting!" The club\'s own count.</span></div>' +
      '<div><b>2x</b><span>Every team practices at least twice a week, fall, winter, spring and summer.</span></div>' +
      '<div><b>Man to man</b><span>All teams play it, so players learn to communicate and think on their feet.</span></div>' +
      '</div></section>';

    h += sec('', head('What we run', 'Three ways into the gym', esc(C.welcome)) +
      '<div class="progs">' +
      '<a class="prog" href="teams.html">' + pic(ph('hoopgroup-youth'), '4/3', 'Dragon Army team at a Hoop Group event', { pos: '50% 40%' }) + '<div><h3>AAU teams</h3><p>Teams by grade from 2nd through 8th, plus 15U, 16U and 17U on the MADE Hoops circuit. A and B teams at each age group.</p><span class="more">See the teams</span></div></a>' +
      '<a class="prog" href="camps.html">' + pic(ph('camp-b'), '4/3', 'Dragon Army summer campers in Roseland') + '<div><h3>Summer camps</h3><p>Full weeks and three day mini camps for boys and girls, grades 2 through 10. Five straight sold out summers.</p><span class="more">Camps and sign up</span></div></a>' +
      '<a class="prog" href="camps.html#clinics">' + pic(ph('act1'), '4/3', 'Dragon Army guard bringing the ball up') + '<div><h3>Skills training</h3><p>Three hour clinics on one area of the game, No School camps, shooting and footwork sessions. $70 per player.</p><span class="more">Clinics</span></div></a>' +
      '</div>');

    h += sec('wood', head('Teams by grade', 'Find your team', 'Winter 2026 to 27. Two teams per age group, with the top teams on the Hoop Group NextGen circuit.') +
      '<div class="gtiles">' + D.grades.map(gradeTile).join('') + '</div>' +
      '<div class="hsband">' + pic(ph('hs-team-a'), '16/9', 'Dragon Army high school team', { pos: '50% 30%' }) + '<div class="hsband__t">' + kick('High school') + '<h3>15U, 16U and 17U on the MADE Hoops circuit</h3><p>Live Period events in front of college coaches. Every player has a page with number, position, height and class, and room for stats and film.</p><div class="hsband__b"><a class="btn btn--dark" href="players.html">Players board</a><a class="more" href="teams.html#hs">High school teams</a></div></div></div>');

    h += '<section class="sec dark campband"><div class="wrap campband__in"><div>' + kick('Summer in Roseland') + '<h2>Six camps. Each one built around a different skill.</h2><p>' + esc(D.camps.intro) + '</p><a class="btn" href="camps.html">See camps and sign up</a></div>' +
      '<ol class="camplist">' + D.camps.list.map(function (c) { return '<li><span>' + c.when + '</span><b>' + esc(c.name) + '</b><i>' + c.kind + '</i></li>'; }).join('') + '<li class="camplist__n">2026 lineup as the club posted it. 2027 dates are not posted yet.</li></ol>' +
      '</div>' + court('campband__court') + '</section>';

    h += sec('', '<div class="alband"><div>' + head('Alumni', 'Where Dragon Army players go next', 'The club lists ' + al.length + ' alumni from the classes of 2020 through 2023. ' + hoop + ' went on to play college basketball, and ' + d1 + ' are Division 1 athletes across football, basketball, lacrosse and soccer.') + '<a class="btn btn--dark" href="alumni.html">All alumni</a></div>' +
      '<ul class="alpick">' + al.filter(function (a) { return /D1|D2/.test(a[1]); }).slice(0, 8).map(function (a) { return '<li><b>' + esc(a[0]) + '</b><span>' + esc(a[2]) + '</span><i>' + esc(a[1]) + '</i></li>'; }).join('') + '</ul></div>');

    h += sec('wood', head('News', 'Latest from the club') + '<div class="ngrid">' + D.news.slice(0, 3).map(function (n) { return newsCard(n); }).join('') + '</div><p class="center"><a class="more" href="news.html">All news</a></p>');

    h += '<section class="strip" aria-label="Photos">' + ['act4', 'youth-team', 'act7', 'hs-team-fsa', 'act3'].map(function (n) { return pic(ph(n), '3/2', 'Dragon Army Basketball', { full: true }); }).join('') + '</section>';

    h += '<section class="sec dark"><div class="wrap list"><div>' + kick('Email list') + '<h2>Stay up to date on all things Dragon Army Basketball</h2><p>Tryout dates, camp registration and No School camps, sent to your inbox.</p></div>' +
      '<form class="form form--sub" data-sample="You are on the list. (Sample site: nothing was sent or saved.)">' + field('l_first', 'First name', 'text', 'required autocomplete="given-name"') + field('l_last', 'Last name', 'text', 'autocomplete="family-name"') + field('l_email', 'Email', 'email', 'required autocomplete="email"') + '<button class="btn" type="submit">Subscribe</button>' + formNote() + '</form></div></section>';
    return h;
  };

  P.teams = function () {
    var h = phead('AAU teams', 'Teams', 'Boys teams for every level, from 2nd grade to 17U.', ph('hoopgroup-youth'), '50% 35%');
    h += sec('', '<div class="two"><div class="prose">' + C.aau.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<ul class="circ"><li><b>MADE Hoops</b><span>High school teams, Live Period events</span></li><li><b>Hoop Group NextGen</b><span>Top team at each middle school age group</span></li><li><b>NJ tournaments</b><span>B level teams at each age group</span></li><li class="circ__q"><span>"Our 3 teams have grown to 26... and counting!"</span><i>David Newton, on the club\'s coaching page</i></li></ul></div>');
    h += sec('wood', head('By grade', 'Winter 2026 to 27', 'The grades named on the club\'s winter tryout flyer and practice schedule. Tap a grade for practice nights and tryout times.') + '<div class="gtiles">' + D.grades.map(gradeTile).join('') + '</div>');
    h += sec('', head('High school', '15U through 17U', 'Spring 2026 rosters as the club posted them for the MADE Hoops circuit. Coaches: ' + D.hsCoaches + '.') + '<div class="hcards">' + D.hs.map(hsCard).join('') + '</div><p class="fine">The club\'s Instagram also lists girls teams for grades 3 through 7. They are not on its website yet, so they are left open here.</p>', 'hs');
    return h + cta();
  };

  P.team = function () {
    var t = findTeam(qs('id')) || D.grades[3], isHs = !!t.roster, h;
    if (isHs) {
      h = phead('High school', 'Dragon Army ' + t.name, 'MADE Hoops circuit. Coaches: ' + D.hsCoaches + '.');
      h += sec('', head('Roster', 'Spring 2026', 'As posted by the club for MADE Hoops events. Tap a player for his page.') +
        '<div class="tblwrap"><table class="tbl roster"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Ht</th><th>Class</th></tr></thead><tbody>' + t.roster.map(function (r) { return '<tr><td class="num">' + r[0] + '</td><td><a href="player.html?id=' + slug(r[3]) + '">' + esc(r[3]) + '</a></td><td>' + r[1] + '</td><td>' + esc(r[2]) + '</td><td>' + r[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="fine">Coach contact: David Newton, <a href="' + tel(C.phone) + '">' + C.phone + '</a>, <a href="mailto:' + C.email + '">' + C.email + '</a></p>');
      h += sec('wood', head('Schedule', 'Spring 2026 events', 'Game times as posted. Scores were not posted publicly, so none are shown.') + '<div class="evs">' + t.events.map(function (e) { return '<div class="ev"><h3>' + esc(e.name) + '</h3><p>' + esc(e.where) + '<br>' + e.when + '</p><ul>' + e.games.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>');
      h += sec('', '<div class="two two--mid">' + pic(ph(t.photo), '4/3', 'Dragon Army high school team', { full: true, pos: '50% 30%' }) + '<div class="prose"><h3>Team photo</h3><p class="fine">Club photo of a Dragon Army high school team. It may be from a different season than the roster above.</p><p><a class="btn btn--dark" href="players.html">Players board</a></p></div></div>');
    } else {
      h = phead('Winter 2026 to 27', 'Dragon Army ' + t.name, t.note || 'Two teams at this age group. The top team plays the Hoop Group NextGen circuit.');
      h += sec('', '<div class="two"><div>' + head('Practice', 'Two nights a week at Newark Academy') + '<ul class="plist">' + t.prac.map(function (p) { return '<li>' + p + '</li>'; }).join('') + (t.extra ? '<li>Extra Skills with Asante for 5th to 8th: Thursday 8:00 to 9:30 pm and Sunday 9:45 to 11:15 am</li>' : '') + '</ul>' + (t.tryout ? '<h3 class="mt">Winter tryouts</h3><p>' + t.tryout + ' at Newark Academy. $20 cash fee covers all tryout dates.</p><p><a class="more" href="tryouts.html">Tryout times and sign up</a></p>' : '') + '</div>' +
        '<div>' + head('Roster', 'Ready for names') + '<div class="tblwrap"><table class="tbl roster roster--open"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Ht</th></tr></thead><tbody>' + [1, 2, 3, 4, 5].map(function () { return '<tr><td class="num">&nbsp;</td><td><span class="blank"></span></td><td></td><td></td></tr>'; }).join('') + '</tbody></table></div><p class="fine">The club does not post rosters for this grade, so no names are shown. Once a roster is entered, each player gets a page like this <a href="player.html?id=sample">sample player page</a>.</p></div></div>');
      h += sec('wood', head('Game days', 'Weekend tournaments', 'This winter\'s tournament dates are not posted yet. When they are, each one shows here with gym, court and score.') + '<div class="evs"><div class="ev ev--smp"><h3>Tournament name ' + smp() + '</h3><p>Gym and town<br>Saturday and Sunday</p><ul><li>Saturday 9:00 am, Court 2 <b>W 41 to 33</b></li><li>Saturday 1:20 pm, Court 4 <b>L 28 to 36</b></li><li>Sunday 10:10 am, Court 1 <b>W 39 to 30</b></li></ul></div></div>');
    }
    h += sec('', '<div class="tnav">' + allTeams().map(function (x) { return '<a href="team.html?id=' + x.id + '"' + (x.id === t.id ? ' aria-current="page"' : '') + '>' + (x.roster ? x.name : x.name.replace(' Grade', '')) + '</a>'; }).join('') + '</div>');
    return h;
  };

  P.players = function () {
    var ps = players(), cls = [], h;
    ps.forEach(function (p) { if (cls.indexOf(p.cls) < 0) cls.push(p.cls); }); cls.sort();
    h = phead('For college coaches', 'Players board', ps.length + ' high school players from the 15U, 16U and 17U teams, as the club posted them in spring 2026.', ph('hs-team-a'), '50% 30%');
    h += sec('', '<div class="filt" role="group" aria-label="Filter players"><div><span>Class</span><button class="chip is-on" data-f="cls" data-v="">All</button>' + cls.map(function (c) { return '<button class="chip" data-f="cls" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div><div><span>Position</span><button class="chip is-on" data-f="pos" data-v="">All</button>' + ['PG', 'G', 'F', 'C'].map(function (c) { return '<button class="chip" data-f="pos" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div></div>' +
      '<p class="fine" id="pcount"></p><div class="prows" id="prows">' + ps.sort(function (a, b) { return a.cls - b.cls || a.name.localeCompare(b.name); }).map(playerRow).join('') + '</div>' +
      '<a class="prow prow--smp" href="player.html?id=sample"><span class="prow__n">00</span><span class="prow__m"><b>Sample Player ' + smp() + '</b><i>See what a full player page can hold: stats, game log, film link</i></span><span class="prow__d"><em>G</em><em>6\'2"</em><em>2028</em></span></a>' +
      '<p class="fine">Names, numbers, positions, heights and classes are from the club\'s own MADE Hoops roster graphics (April and May 2026). Coach contact for every player: David Newton, <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>');
    return h;
  };

  P.player = function () {
    var id = qs('id'), S = D.samplePlayer, p = players().filter(function (x) { return x.id === id; })[0], isS = !p, h;
    if (isS) p = { name: S.name, num: S.num, pos: S.pos, ht: S.ht, cls: S.cls, teams: [] };
    var ini = isS ? 'SP' : p.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);
    h = '<section class="pl"><div class="wrap pl__in"><div class="pl__av" aria-hidden="true"><span>' + ini + '</span><i>' + p.num + '</i></div><div class="pl__t">' + kick(isS ? 'Sample player page' : 'Dragon Army ' + p.teams.map(function (t) { return t.name; }).join(' and ')) +
      '<h1>' + esc(p.name) + (isS ? ' ' + smp('Sample, not a real player') : '') + '</h1>' +
      '<dl class="pl__d"><div><dt>Number</dt><dd>' + p.num + '</dd></div><div><dt>Position</dt><dd>' + p.pos + '</dd></div><div><dt>Height</dt><dd>' + esc(p.ht) + '</dd></div><div><dt>Class</dt><dd>' + p.cls + '</dd></div>' + (isS ? '<div><dt>Weight</dt><dd>' + S.wt + '</dd></div><div><dt>GPA</dt><dd>' + S.gpa + '</dd></div>' : '') + '</dl></div></div>' + court('pl__court') + '</section>';
    if (isS) {
      h += sec('', '<p class="banner">Everything on this page is made up to show the layout. ' + smp() + ' The club\'s real players are on the <a href="players.html">Players board</a>.</p>' +
        head('Season averages', 'Spring season ' + smp()) + '<div class="avg">' + S.avg.map(function (a) { return '<div><b>' + a[1] + '</b><span>' + a[0] + '</span></div>'; }).join('') + '</div>' +
        '<div class="two mt2"><div><h3>Game log ' + smp() + '</h3><div class="tblwrap"><table class="tbl"><thead><tr><th>Game</th><th>Pts</th><th>Reb</th><th>Ast</th></tr></thead><tbody>' + S.log.map(function (g) { return '<tr><td>' + g[0] + '</td><td>' + g[1] + '</td><td>' + g[2] + '</td><td>' + g[3] + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div><h3>Coach\'s notes ' + smp() + '</h3><p>' + esc(S.notes) + '</p><h3 class="mt">Highlights</h3><div class="slot">Highlight film link goes here (Hudl, YouTube or BallerTV). Opens in a new tab, nothing plays on its own.</div><h3 class="mt">School</h3><p>' + S.school + ' ' + smp() + '</p></div></div>');
    } else {
      h += sec('', '<div class="two"><div>' + head('Season averages', 'Not entered yet') + '<div class="avg avg--open">' + ['Points', 'Rebounds', 'Assists', 'Steals', '3PT %'].map(function (a) { return '<div><b>&nbsp;</b><span>' + a + '</span></div>'; }).join('') + '</div><p class="fine">The club has not published stats for this player, so none are shown. See the <a href="player.html?id=sample">sample player page</a> for what stats, a game log and a film link look like once entered.</p></div>' +
        '<div>' + head('Teams', p.teams.map(function (t) { return t.name; }).join(' and ')) + '<ul class="plist">' + p.teams.map(function (t) { return '<li><a href="team.html?id=' + t.id + '">Dragon Army ' + t.name + ': roster and schedule</a></li>'; }).join('') + '</ul><h3 class="mt">Highlights</h3><div class="slot">No film link added yet.</div></div></div>');
    }
    h += sec('dark', '<div class="coachc"><div>' + kick('College coaches') + '<h2>Talk to the coach</h2><p>David Newton, Owner and Director. He answers for every Dragon Army player.</p></div><div class="coachc__b"><a class="btn" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">' + C.email + '</a></div></div>');
    return h;
  };

  P.alumni = function () {
    var al = D.alumni, yrs = [2023, 2022, 2021, 2020], hoop = al.filter(function (a) { return /Basketball/.test(a[1]) && !/Club/.test(a[1]); }).length, d1 = al.filter(function (a) { return /D1/.test(a[1]); }).length, ath = al.filter(function (a) { return /D[123]/.test(a[1]); }).length;
    var h = phead('Dragon Army alumni', 'Alumni', 'We are proud of the players who have grown up in the DAB program and graduated to bigger, better things... on the court and off!');
    h += '<section class="facts facts--3"><div class="wrap facts__in"><div><b>' + al.length + '</b><span>Alumni on the club\'s list, classes of 2020 through 2023.</span></div><div><b>' + ath + '</b><span>College athletes: basketball, football, lacrosse, soccer, baseball and track.</span></div><div><b>' + hoop + '</b><span>Playing college basketball, D1, D2 and D3.</span></div><div><b>' + d1 + '</b><span>Division 1 athletes.</span></div></div></section>';
    h += sec('', '<div class="filt" role="group" aria-label="Filter alumni"><div><span>Class</span><button class="chip is-on" data-af="">All</button>' + yrs.map(function (y) { return '<button class="chip" data-af="' + y + '">' + y + '</button>'; }).join('') + '<button class="chip" data-af="ath">College athletes</button></div></div>' +
      '<div class="acards" id="als">' + al.map(function (a, i) { return { a: a, i: i, p: (D.alumniPhotos || []).indexOf(a[0]) > -1 }; }).sort(function (x, y) { return (y.p - x.p) || (x.i - y.i); }).map(function (o) { var a = o.a; return '<article class="ac" data-y="' + a[3] + '" data-a="' + (/D[123]/.test(a[1]) ? 1 : 0) + '">' + (o.p ? '<div class="pic ac__p" style="aspect-ratio:4/5"><img src="img/alumni/' + slug(a[0]) + '.webp" alt="' + esc(a[0]) + '" loading="lazy" width="400" height="500" style="object-position:50% 0"></div>' : '<div class="ac__i" aria-hidden="true"><span>' + a[0].split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2) + '</span></div>') + '<div class="ac__b"><b>' + esc(a[0]) + '</b><span>' + esc(a[2]) + '</span><em>Class of ' + a[3] + '</em>' + (a[1] ? '<i>' + esc(a[1]) + '</i>' : '') + '</div></article>'; }).join('') + '</div>' +
      '<p class="fine">This is the club\'s own alumni list, every name on it. It stops at the class of 2023, so newer classes are ready to add. Photos are official roster headshots from each player\'s college athletics site, shown only where the name and school match the club\'s list exactly. Everyone else shows initials.</p>');
    return h + cta();
  };

  P.camps = function () {
    var K = D.camps, h = phead('Camps and clinics', 'Summer camps and mini camps', 'Boys and girls, grades 2 through 10. Roseland, New Jersey.', ph('camp-b'), '50% 55%');
    h += sec('', '<div class="two"><div class="prose"><p>' + esc(K.intro) + '</p><p>' + esc(K.days) + '</p></div><ul class="circ"><li><b>Where</b><span>' + K.where + ', ' + K.addr + '</span></li><li><b>Full weeks</b><span>9 am to 3 pm, Monday to Friday. Early drop off at 8:45 am.</span></li><li><b>Mini camps</b><span>9 am to 1 pm, 3 days. Fast paced skills training with a sharper focus.</span></li><li><b>Who</b><span>Boys and girls, grades 2 through 10</span></li></ul></div>');
    h += sec('wood', head('Sign up', 'Pick your camps', 'This is the 2026 lineup exactly as the club posted it. 2027 dates are not posted yet, so use this to see how sign up would work.') +
      '<form class="cart" id="cart" data-sample="Thanks. Your camp spots are held. (Sample site: nothing was sent, saved or charged.)"><div class="cart__l">' +
      '<fieldset><legend><i>1</i>Camps</legend><div class="copts">' + K.list.map(function (c) { return '<label class="copt"><input type="checkbox" name="camp" value="' + c.id + '" data-price="' + c.price + '" data-name="' + esc(c.name + ', ' + c.when) + '"><span class="copt__b"><em>' + c.kind + '</em><b>' + esc(c.name) + '</b><span>' + c.when + ' · ' + c.hours + '</span><span class="copt__d">' + esc(c.blurb) + '</span></span><span class="copt__p">' + money(c.price) + smp('Sample price') + '</span></label>'; }).join('') + '</div>' +
      '<p class="fine">The club posts camp dates but not camp prices, so the camp prices here are samples. The club\'s flyer promises "major discounts for multiple weeks"; this sample takes 10% off when you pick two or more.</p></fieldset>' +
      '<fieldset id="clinics"><legend><i>2</i>Add a clinic</legend><label class="copt"><input type="checkbox" name="camp" value="clinic" data-price="' + K.clinic.price + '" data-clinic="1" data-name="Skills clinic, Kushner Academy"><span class="copt__b"><em>Clinic</em><b>Skills clinic at Kushner Academy</b><span>' + K.clinic.hours + '</span><span class="copt__d">' + esc(K.special) + '</span></span><span class="copt__p">' + money(K.clinic.price) + '<span class="smp">Per player, the club\'s posted price</span></span></label></fieldset>' +
      '<fieldset><legend><i>3</i>Campers</legend><div class="step"><span>How many campers?</span><button type="button" class="step__b" data-step="-1" aria-label="One fewer camper">&minus;</button><output id="qty">1</output><button type="button" class="step__b" data-step="1" aria-label="One more camper">+</button></div><div class="fgrid">' + field('c_name', 'Camper name', 'text', 'required') + select('c_grade', 'Grade this fall', GRADES.slice(0, 9)) + select('c_tee', 'Shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('c_med', 'Allergies or medical notes') + '</div></fieldset>' +
      '<fieldset><legend><i>4</i>Parent or guardian</legend><div class="fgrid">' + field('c_parent', 'Your name', 'text', 'required autocomplete="name"') + field('c_phone', 'Mobile phone', 'tel', 'required autocomplete="tel"') + field('c_email', 'Email', 'email', 'required autocomplete="email"') + field('c_emg', 'Emergency contact and phone') + '</div><label class="chk"><input type="checkbox" required><span>I agree to the camp waiver.</span></label></fieldset>' +
      '</div><aside class="cart__r" aria-live="polite"><h3>Your total</h3><ul id="lines"><li class="cart__e">Pick a camp to start.</li></ul><div class="cart__t"><span>Total</span><b id="total">$0</b></div><button class="btn" type="submit">Hold my spots</button><p class="form__note">Sample form. No card is asked for, and nothing is sent, saved or charged.</p></aside></form>');
    h += sec('', '<div class="two two--mid">' + pic(ph('camp-a'), '4/3', 'Dragon Army summer camp group photo', { full: true }) + '<div class="prose">' + kick('Single day camps') + '<h3>School is closed. The gym is open.</h3><p>' + esc(K.days) + '</p><p>Email <a href="mailto:' + C.email + '">' + C.email + '</a> to get on the mailing list and stay up to date on upcoming single day camps.</p><p><button class="linkbtn" data-full="img/flyers/camps.webp">Open the club\'s 2026 camp flyer</button></p></div></div>');
    return h;
  };

  P.schedule = function () {
    var h = phead('Winter 2026 to 27', 'Schedule', 'Practice nights by grade, plus this spring\'s high school events.');
    h += sec('', head('Weekly practices', 'Winter practice schedule', 'From the schedule the club posted with its winter tryouts.') + '<div class="days">' + D.practices.map(function (d) { return '<div class="day"><h3>' + d.day + '</h3><ul>' + d.rows.map(function (r) { return '<li><b>' + r[1] + '</b><span>' + esc(r[2]) + '</span><i>' + esc(r[0]) + '</i></li>'; }).join('') + '</ul></div>'; }).join('') + '</div>');
    h += sec('wood', head('High school', 'Spring 2026 on the MADE Hoops circuit', 'Game times as the club posted them. Scores were not posted publicly, so none are shown.') + '<div class="evs">' + D.hs.map(function (t) { return t.events.map(function (e) { return '<div class="ev"><h3><a href="team.html?id=' + t.id + '">' + t.name + '</a></h3><p>' + esc(e.name) + '<br>' + esc(e.where) + ', ' + e.when + '</p><ul>' + e.games.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div>'; }).join(''); }).join('') + '</div>');
    h += sec('', head('How scores would look', 'Game day, with results ' + smp()) + '<div class="tblwrap"><table class="tbl"><thead><tr><th>Team</th><th>Game</th><th>Court</th><th>Result</th></tr></thead><tbody><tr><td>6th Grade</td><td>Saturday 9:00 am</td><td>Court 2</td><td><b class="w">W</b> 41 to 33</td></tr><tr><td>6th Grade</td><td>Saturday 1:20 pm</td><td>Court 4</td><td><b class="l">L</b> 28 to 36</td></tr><tr><td>8th Grade</td><td>Sunday 10:10 am</td><td>Court 1</td><td><b class="w">W</b> 39 to 30</td></tr></tbody></table></div><p class="fine">These three rows are made up to show the feature. A coach enters a score from a phone and it shows here and on the team page.</p>');
    h += sec('wood', head('Gyms', 'Where we play and train') + '<ul class="gyms"><li><b>Newark Academy</b><span>Kirby Gym and Wrightson Gym. Winter practices and tryouts.</span></li><li><b>Ridgedale Middle School</b><span>Sunday Novus Training for high school players.</span></li><li><b>Kushner Academy</b><span>Three hour skills clinics.</span></li><li><b>Ss. Nicholas, Constantine and Helen Greek Orthodox Church</b><span>80 Laurel Ave, Roseland. Summer camps, in an air conditioned gym.</span></li></ul>');
    return h + cta();
  };

  P.tryouts = function () {
    var T = D.tryouts, h = phead('Tryouts', T.title, 'Boys, 2nd through 8th grade. A and B teams. ' + T.where + '.', ph('act2'), '50% 40%');
    h += sec('', '<p class="banner">Winter tryouts ran November 20, 23 and 24. Missed them? Fill in the form below and Coach David will set up a look.</p>' + head('Winter 2026', 'Tryout schedule at Newark Academy') + '<div class="days">' + T.days.map(function (d) { return '<div class="day"><h3>' + d.d + '</h3><ul>' + d.rows.map(function (r) { return '<li><b>' + r[1] + '</b><span>' + r[2] + ' grade</span><i>' + r[0] + '</i></li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' +
      '<div class="two mt2"><div><h3>What to know</h3><ul class="plist">' + T.info.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><p><button class="linkbtn" data-full="img/flyers/tryouts.webp">Open the club\'s tryout flyer</button></p></div><div><h3>Spring and high school</h3><p>' + esc(T.spring) + '</p><p>High school teams (15U, 16U, 17U) play the MADE Hoops circuit in spring and summer.</p></div></div>');
    h += '<section class="sec dark" id="signup"><div class="wrap list"><div>' + kick('Sign up') + '<h2>Tryout sign up</h2><p>Tell us who is coming. You get the times for your grade and a waiver to sign before the first night.</p><p class="fine">Today the club asks families to email David for the schedule. This form would replace that.</p></div>' +
      '<form class="form" data-sample="You are signed up. We will see you in the gym. (Sample site: nothing was sent or saved.)">' + field('t_player', 'Player name', 'text', 'required') + select('t_grade', 'Grade', GRADES) + field('t_school', 'School') + select('t_pos', 'Position', ['Not sure yet', 'Point guard', 'Guard', 'Forward', 'Center']) + field('t_parent', 'Parent or guardian', 'text', 'required autocomplete="name"') + field('t_phone', 'Mobile phone', 'tel', 'required autocomplete="tel"') + field('t_email', 'Email', 'email', 'required autocomplete="email"') + select('t_season', 'Season', ['Winter', 'Spring', 'Summer', 'Fall']) + area('t_note', 'Anything we should know') + '<button class="btn" type="submit">Sign up for tryouts</button>' + formNote() + '</form></div></section>';
    return h;
  };

  P.register = function () {
    var h = phead('Register', 'Player registration', 'For players who made a team. One form, from your phone.');
    h += sec('', '<p class="banner">' + smp('Sample') + ' This page shows how season registration could work. It asks for no card details, and nothing is sent or saved.</p>' +
      '<form class="cart cart--reg" data-sample="Registration received. Welcome to Dragon Army. (Sample site: nothing was sent, saved or charged.)"><div class="cart__l">' +
      '<fieldset><legend><i>1</i>Player</legend><div class="fgrid">' + field('r_player', 'Player name', 'text', 'required') + field('r_dob', 'Date of birth', 'date') + select('r_grade', 'Grade', GRADES) + select('r_team', 'Team', allTeams().map(function (t) { return t.name; })) + select('r_jersey', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number you would like', 'number', 'min="0" max="99"') + '</div></fieldset>' +
      '<fieldset><legend><i>2</i>Parent or guardian</legend><div class="fgrid">' + field('r_parent', 'Your name', 'text', 'required autocomplete="name"') + field('r_phone', 'Mobile phone', 'tel', 'required autocomplete="tel"') + field('r_email', 'Email', 'email', 'required autocomplete="email"') + field('r_emg', 'Emergency contact and phone') + '</div></fieldset>' +
      '<fieldset><legend><i>3</i>Health and waiver</legend><div class="fgrid">' + field('r_med', 'Allergies or medical notes') + field('r_ins', 'Insurance carrier') + '</div><label class="chk"><input type="checkbox" required><span>I have read and agree to the club waiver and code of conduct.</span></label><label class="chk"><input type="checkbox"><span>Photos of my player may be used on the club site and Instagram.</span></label></fieldset>' +
      '</div><aside class="cart__r"><h3>Season summary</h3><ul><li><span>Practices</span><b>2 a week</b></li><li><span>Games</span><b>Weekend tournaments</b></li><li><span>Season fee</span><b>Set by the club</b></li></ul><p class="fine">The club does not post season fees, so none is shown. Payment can be by card, check or Venmo once the club picks.</p><button class="btn" type="submit">Submit registration</button><p class="form__note">Sample form. No card fields. Nothing is sent or saved.</p></aside></form>');
    return h;
  };

  P.coaches = function () {
    var Q = D.coachQ, h = phead('About the program', 'Coaches', 'Since 2014. Summit, Livingston and Morristown area.', ph('youth-team'), '50% 30%');
    h += sec('', '<div class="two"><div class="prose">' + head('Who we are', 'About Dragon Army Basketball') + C.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' + pic(ph('camp-bw'), '1/1', 'Dragon Army players and coaches in DAB shirts', { full: true }) + '</div>');
    h += sec('wood', head('Coaching staff', 'The people in the gym') + '<div class="staff">' + D.staff.map(function (s) {
      return '<article class="sc">' + (s.photo ? '<div>' + pic(s.photo, '4/5', s.cap || s.name, { pos: s.pos, full: true }) + (s.cap ? '<p class="cap">' + esc(s.cap) + '</p>' : '') + '</div>' : '<div class="sc__ini" aria-hidden="true">' + s.name.split(' ').map(function (w) { return w[0]; }).join('') + '</div>') +
        '<div class="sc__b"><p class="sc__r">' + s.role + '</p><h3>' + esc(s.name) + '</h3>' + s.bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (s.acc ? s.acc.map(function (a) { return '<h4>' + a[0] + '</h4><ul class="plist">' + a[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }).join('') : '') + (s.id === 'david' ? '<p><a class="more" href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp; <a class="more" href="mailto:' + C.email + '">' + C.email + '</a></p>' : '') + '</div></article>';
    }).join('') + '</div>');
    h += sec('', head('Our friends', 'Special clinics', 'Guest coaches who have run clinics with Dragon Army.') + '<div class="friends">' + D.friends.map(function (f) { return '<figure>' + pic(f.photo, '4/5', f.name, { pos: f.pos, full: true }) + '<figcaption>' + esc(f.name) + '</figcaption></figure>'; }).join('') + '</div>');
    return h + cta();
  };

  P.photos = function () {
    var h = phead('Photos', 'Photos', 'Game days, team photos and summer camp. Every photo is the club\'s own.');
    h += sec('', '<div class="gal">' + D.gallery.map(function (g) { return '<figure class="gal__i' + (g[1] / g[2] > 1.7 ? ' gal__i--w' : '') + '">' + pic(ph(g[0]), g[1] + '/' + g[2], g[3], { full: true }) + '<figcaption>' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div><p class="fine">From the club\'s website and its Instagram, ' + C.igName + '. Tap a photo to open it.</p>');
    return h;
  };

  P.news = function () {
    var h = phead('News', 'News', 'Posts from the club, newest first.');
    h += sec('', '<div class="nlist">' + D.news.map(function (n) { return newsCard(n, true); }).join('') + '</div><p class="fine">Every item is from the club\'s own Instagram, with its words in quotes.</p>');
    return h;
  };

  P.contact = function () {
    var h = phead('Contact', 'Contact us', 'Coach David answers email within a couple of days.');
    h += sec('', '<div class="ccards"><a class="ccard" href="' + tel(C.phone) + '"><span>Call or text</span><b>' + C.phone + '</b><i>David Newton, Owner and Director</i></a><a class="ccard" href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b><i>Tryouts, camps, clinics</i></a><a class="ccard" href="' + C.ig + '" rel="noopener"><span>Instagram</span><b>' + C.igName + '</b><i>Schedules and highlights</i></a></div>');
    h += '<section class="sec dark"><div class="wrap list"><div>' + kick('Send a message') + '<h2>Ask us anything</h2><p>Teams, tryouts, camps or training. Pick a topic so it reaches the right coach.</p><ul class="plist"><li>Winter practices: Newark Academy</li><li>Summer camps: 80 Laurel Ave, Roseland, NJ</li><li>Area: Summit, Livingston and Morristown</li></ul></div>' +
      '<form class="form" data-sample="Thank you, your message is ready to go. (Sample site: nothing was sent or saved.)">' + field('m_first', 'First name', 'text', 'required autocomplete="given-name"') + field('m_last', 'Last name', 'text', 'autocomplete="family-name"') + field('m_email', 'Email', 'email', 'required autocomplete="email"') + select('m_topic', 'Topic', ['AAU teams', 'Tryouts', 'Summer camps', 'Clinics and training', 'College coach', 'Something else']) + area('m_msg', 'Message') + '<label class="chk"><input type="checkbox"><span>Sign me up for Dragon Army Basketball email updates</span></label><button class="btn" type="submit">Send</button>' + formNote() + '</form></div></section>';
    return h;
  };

  /* ---------- render ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><img alt="" id="lbi"></div>';

  /* menu */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.documentElement.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi');
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { e.preventDefault(); lbi.src = t.getAttribute('data-full'); lb.hidden = false; document.documentElement.classList.add('noscroll'); return; }
    if (e.target.closest('#lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); if (e.key === 'Enter' && e.target.matches && e.target.matches('.pic[data-full]')) e.target.click(); });

  /* sample forms: confirm on the page, send nothing */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.getAttribute('data-sample')) return; e.preventDefault();
    var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.innerHTML = '<b>Done</b><p>' + esc(f.getAttribute('data-sample')) + '</p>';
    f.parentNode.replaceChild(d, f); d.scrollIntoView({ block: 'center' });
  });

  /* players board filters */
  var rows = document.getElementById('prows');
  if (rows) {
    var st = { cls: '', pos: '' }, cnt = document.getElementById('pcount');
    var apply = function () { var n = 0; Array.prototype.forEach.call(rows.children, function (r) { var ok = (!st.cls || r.getAttribute('data-cls') === st.cls) && (!st.pos || r.getAttribute('data-pos') === st.pos); r.hidden = !ok; if (ok) n++; }); cnt.textContent = n + (n === 1 ? ' player' : ' players'); };
    document.addEventListener('click', function (e) { var b = e.target.closest('.chip[data-f]'); if (!b) return; st[b.getAttribute('data-f')] = b.getAttribute('data-v'); Array.prototype.forEach.call(b.parentNode.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-on', c === b); }); apply(); });
    apply();
  }
  /* alumni filter */
  var als = document.getElementById('als');
  if (als) document.addEventListener('click', function (e) { var b = e.target.closest('.chip[data-af]'); if (!b) return; var v = b.getAttribute('data-af'); Array.prototype.forEach.call(b.parentNode.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-on', c === b); }); Array.prototype.forEach.call(als.children, function (r) { r.hidden = !(!v || (v === 'ath' ? r.getAttribute('data-a') === '1' : r.getAttribute('data-y') === v)); }); });

  /* camp sign up: running total */
  var cart = document.getElementById('cart');
  if (cart) {
    var qty = 1, qEl = document.getElementById('qty'), lines = document.getElementById('lines'), total = document.getElementById('total');
    var calc = function () {
      var picks = Array.prototype.slice.call(cart.querySelectorAll('input[name=camp]:checked')), camps = picks.filter(function (p) { return !p.getAttribute('data-clinic'); }), sum = 0, campSum = 0, out = '';
      picks.forEach(function (p) { var pr = +p.getAttribute('data-price') * qty; sum += pr; if (!p.getAttribute('data-clinic')) campSum += pr; out += '<li><span>' + esc(p.getAttribute('data-name')) + (qty > 1 ? ' x ' + qty : '') + '</span><b>' + money(pr) + '</b></li>'; });
      if (camps.length > 1) { var off = campSum * 0.1; sum -= off; out += '<li class="cart__off"><span>Multiple camps, 10% off ' + smp() + '</span><b>minus ' + money(off) + '</b></li>'; }
      lines.innerHTML = out || '<li class="cart__e">Pick a camp to start.</li>'; total.textContent = money(sum);
    };
    cart.addEventListener('change', calc);
    cart.addEventListener('click', function (e) { var b = e.target.closest('[data-step]'); if (!b) return; qty = Math.max(1, Math.min(6, qty + (+b.getAttribute('data-step')))); qEl.textContent = qty; calc(); });
  }
})();
(function () { var on = false; function f() { var s = window.scrollY > 30; if (s !== on) { on = s; document.documentElement.classList.toggle('scrolled', s); } } window.addEventListener('scroll', f, { passive: true }); f(); })();
