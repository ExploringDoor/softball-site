/* Oakland Reds Baseball Club sample site. Plain JS, no build step. data.js and raw.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.REDS, RAW = window.REDS_RAW, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TEAMS = RAW.teams, HS = ['18U', '17U', '16U', '15U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { var a = n.replace(/\b(II|III|IV)\b/g, '').trim().split(/\s+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function g(id) { return D.gallery.filter(function (x) { return x[0] === id; })[0]; }
  function gpic(id, cls, noZoom) { var x = g(id); return pic('img/photos/' + x[0] + '.webp', x[1], x[2], x[3], cls, noZoom ? '' : 'img/photos/' + x[0] + '.webp'); }
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.coach; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function mono(n, cls) { return '<div class="mono ' + (cls || '') + '" aria-hidden="true">' + ini(n) + '</div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Next Level'], ['facility.html', 'Facility'], ['lessons.html', 'Lessons'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About the club'], ['schedule.html', 'Schedule'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Oakland Reds home"><img src="img/logo-r.png" alt="" width="487" height="638"><span><b>Oakland Reds</b><i>Baseball Club</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><em>Menu</em></button>' +
      '</div><div class="wall"></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call the club: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<div class="wall"></div><footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<img class="ft__logo" src="img/logo-slugger.png" alt="Oakland Reds" width="347" height="368" loading="lazy">' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="ft__c">' + C.addr1 + ', ' + C.addr2 + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp; <a href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '</div><p class="ft__note">Sample site built for Oakland Reds Baseball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Oakland Reds Baseball Club') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing is sent anywhere.</p>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function tryCta() {
    return sec('sec--red', '<div class="split"><div>' + eyebrow('2027 season') + '<h2>Want to wear the red and black?</h2></div><div><p class="lead">The club is taking players and full teams for 2027 at every age from 8U to 18U.</p><div class="btns"><a class="btn btn--white" href="tryouts.html">Tryout sign up</a><a class="btn btn--ghost" href="contact.html">Contact the club</a></div></div></div>');
  }
  function tcard(t) { return '<a class="tc" href="team.html?id=' + t.id + '"><b class="tc__age">' + t.age + '</b><span><span class="tc__c">' + esc(t.coach) + '</span><span class="tc__n">' + t.roster.length + ' players</span></span><i class="tc__go" aria-hidden="true"></i></a>'; }
  function ages() { var seen = []; TEAMS.forEach(function (t) { if (seen.indexOf(t.age) < 0) seen.push(t.age); }); return seen; }
  var ALUM = RAW.alumni.filter(function (a, i) { return !RAW.alumni.slice(0, i).some(function (b) { return b[0] === a[0] && b[1] === a[1]; }); });
  function alCard(a, big) {
    return '<div class="al' + (a[3] ? ' al--photo' : '') + '" data-y="' + a[2] + '" data-s="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '">' +
      (a[3] ? '<div class="pic"><img src="img/alumni/' + a[3] + '.webp" alt="' + esc(a[0]) + ', ' + esc(a[1]) + '" loading="lazy"></div>' : mono(a[0], big ? '' : 'mono--sm')) +
      '<div class="al__b"><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span><em>Class of ' + a[2] + '</em></div></div>';
  }

  function alRow(a) {
    return '<div class="al al--row" data-y="' + a[2] + '" data-s="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '">' +
      (a[3] ? '<div class="pic rnd"><img src="img/alumni/' + a[3] + '.webp" alt="' + esc(a[0]) + '" loading="lazy"></div>' : '<i aria-hidden="true">' + ini(a[0]) + '</i>') +
      '<div class="al__b"><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></div><em>' + a[2] + '</em></div>';
  }

  var P = {};

  P.home = function () {
    var withPhoto = D.coaches.filter(function (c) { return c.photo; });
    var feat = ALUM.filter(function (a) { return a[3]; });
    return '<section class="hero">' + pic('img/photos/trophy-team.webp', 1280, 986, g('trophy-team')[3], 'hero__photo') +
      '<div class="hero__txt"><div class="hero__top"><img src="img/logo-slugger.png" alt="Oakland Reds Baseball Club logo" width="347" height="368"><p class="eyebrow" style="margin:0 0 6px">Farmington Hills, Michigan</p></div>' +
      '<h1>Oakland <span>Reds</span> <em>Baseball Club</em></h1><p class="hero__sub">Travel baseball from 8U to 18U, with our own indoor training facility on Haggerty Road.</p>' +
      '<div class="btns"><a class="btn btn--red" href="tryouts.html">2027 Tryouts</a><a class="btn btn--ghost" href="teams.html">See the teams</a></div></div></section>' +
      '<div class="facts"><div class="facts__in"><div><b>' + TEAMS.length + '</b><span>teams, 8U to 18U</span></div><div><b>' + ALUM.length + '</b><span>college players since 2012</span></div><div><b>24/7</b><span>member access to the training facility</span></div><div><b>$' + D.lessonRate + '</b><span>half hour private lesson for Reds families</span></div></div></div>' +
      sec('', '<div class="split"><div>' + eyebrow('Tryouts') + '<h2>Taking players and full teams for 2027</h2><p class="lead" style="margin-top:14px">' + D.tryouts.status + '</p><p>Contact Mitchel Sykes or sign up below.</p><div class="btns"><a class="btn btn--red" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div><div>' + gpic('rings-team') + '</div></div>') +
      sec('sec--ink', '<div class="hd2 hd2--row"><div>' + eyebrow('Teams') + '<h2>' + TEAMS.length + ' teams. Pick an age.</h2></div><a class="more" href="teams.html">All teams and rosters</a></div><div class="ages">' + ages().map(function (a) { return '<a href="teams.html#' + a.toLowerCase() + '">' + a + '</a>'; }).join('') + '</div>' +
        '<div class="strip" style="margin-top:28px">' + gpic('young-reds') + gpic('huddle') + gpic('little-reds') + '</div>') +
      sec('sec--chalk', '<div class="split"><div>' + gpic('cage-wide') + '</div><div>' + eyebrow('Training facility') + '<h2>Hitting bays, pitching bays, weight training</h2><p style="margin-top:14px">Become a member and get into the facility with a digital key on your phone. Memberships run 3, 6 or 12 months with unlimited access.</p><div class="btns"><a class="btn btn--red" href="facility.html">Memberships from ' + money(D.plans[0].price) + '</a><a class="btn btn--line" href="lessons.html">Private lessons</a></div></div></div>') +
      sec('', '<div class="hd2 hd2--row"><div>' + eyebrow('Next level') + '<h2>' + ALUM.length + ' Reds have gone on to college baseball</h2><p>' + C.nextLevelLine + '</p></div><a class="more" href="alumni.html">See every name</a></div>' +
        '<div class="split"><div><div class="feat">' + feat.map(function (a) { return alCard(a, true); }).join('') + '</div><p class="cap">Three Reds on college rosters. Headshots from their official college roster pages.</p></div><div>' + gpic('reds-champs') + '</div></div>') +
      sec('sec--ink', '<div class="hd2 hd2--row"><div>' + eyebrow('Coaches') + '<h2>Coaches who played the game</h2><p>College and pro playing experience, and years in the dugout with the Reds.</p></div><a class="more" href="coaches.html">Meet the coaches</a></div><div class="crow">' + withPhoto.map(function (c) { return '<a href="coaches.html#' + c.id + '">' + pic('img/coaches/' + c.photo + '.webp', 1, 1, c.name) + '<b>' + c.name + '</b><span>' + c.role.replace(' of the Oakland Reds Baseball Club', '') + '</span></a>'; }).join('') + '</div>') +
      sec('', '<div class="hd2 hd2--row"><div>' + eyebrow('Photos') + '<h2>Around the club</h2></div><a class="more" href="photos.html">All photos</a></div><div class="mason">' + ['rings-hands', 'team-talk', 'turf-hitting', 'coaches-medal', 'cage-bp', 'winter-group'].map(function (i) { return gpic(i); }).join('') + '</div>') +
      sec('sec--chalk', '<div class="hd2">' + eyebrow('Sponsors and partners') + '<h2>Thank you to our partners</h2></div>' + sponsors()) +
      tryCta();
  };
  function sponsors() { return '<div class="spon">' + D.sponsors.map(function (s) { return '<div' + (s.dark ? ' class="is-dark"' : '') + '>' + (s.logo ? '<img src="img/sponsors/' + s.logo + '.png" alt="' + esc(s.name) + '" width="' + s.w + '" height="' + s.h + '" loading="lazy">' : esc(s.name)) + '</div>'; }).join('') + '</div>'; }

  P.teams = function () {
    var hs = TEAMS.filter(function (t) { return HS.indexOf(t.age) > -1; }), yo = TEAMS.filter(function (t) { return HS.indexOf(t.age) < 0; });
    function grp(list) { var out = '', last = ''; list.forEach(function (t) { out += '<span id="' + (t.age !== last ? t.age.toLowerCase() : '') + '" style="display:contents">' + tcard(t) + '</span>'; last = t.age; }); return out.replace(/ id=""/g, ''); }
    return hero('Teams', TEAMS.length + ' Oakland Reds teams from 8U to 18U. Tap a team for its coach and roster.', 'Club teams') +
      sec('', '<div class="tgroup">High school ages</div><div class="tgrid">' + grp(hs) + '</div><div class="tgroup">Youth</div><div class="tgrid">' + grp(yo) + '</div><p class="fine" style="margin-top:20px">Teams, coaches and rosters are the ones posted on the club\'s site today. The roster pages there are headed 2025.</p>') +
      sec('sec--chalk', '<div class="split"><div>' + gpic('trophy-team') + '</div><div>' + eyebrow('For players') + '<h2>High school players get a recruiting page</h2><p style="margin-top:14px">Every player on a 15U to 18U roster has a page a college coach can open from a phone.</p><div class="btns"><a class="btn" href="players.html">Open the players board</a></div></div></div>') + tryCta();
  };

  P.team = function () {
    var t = team(qs('id')) || TEAMS[0], isHS = HS.indexOf(t.age) > -1, c = t.coachId ? coach(t.coachId) : null;
    var same = TEAMS.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    document.title = tname(t) + ' | Oakland Reds Baseball Club';
    return '<section class="ph ph--age"><div class="wrap"><p class="crumb"><a href="teams.html">Teams</a> / ' + tname(t) + '</p><span class="ph__big" aria-hidden="true">' + t.age + '</span><h1>' + esc(t.coach) + '</h1><p class="ph__sub">' + t.staff.map(esc).join('. ') + '.</p></div></section>' +
      sec('', '<div class="split split--top split--main"><div>' +
        (c ? '<div class="card" style="margin-bottom:30px"><a class="cc" href="coaches.html#' + c.id + '">' + (c.photo ? pic('img/coaches/' + c.photo + '.webp', 1, 1, c.name) : mono(c.name, 'mono--sm')) + '<span><b>' + c.name + '</b><span>' + c.role.replace(' of the Oakland Reds Baseball Club', '') + '</span></span></a><ul class="ticks" style="margin-top:14px">' + c.facts.slice(0, 3).map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><a class="more" href="coaches.html#' + c.id + '">Full bio</a></div>' : '') +
        eyebrow('Roster') + '<h2>' + t.roster.length + ' players</h2><p class="fine" style="margin:10px 0 16px">The 2025 roster, as posted on the club\'s site. Jersey numbers, positions and grad years show here as soon as the club adds them.</p><ul class="ros">' +
        t.roster.map(function (n) { var inner = '<i aria-hidden="true">' + ini(n) + '</i>' + esc(n); return '<li>' + (isHS ? '<a href="player.html?id=' + t.id + '~' + slug(n) + '">' + inner + '</a>' : '<span class="r">' + inner + '</span>') + '</li>'; }).join('') + '</ul></div>' +
        '<div class="side"><div class="card card--ink"><h3>Train where the team trains</h3><p>Reds teams get first priority on the indoor turf, cages and pitching bays at ' + C.addr1 + '.</p><a class="more" href="facility.html">See the facility</a></div>' +
        '<div class="card"><h3>Private lessons</h3><p>$' + D.lessonRate + ' per half hour for Reds members and family members.</p><a class="more" href="lessons.html">Book a lesson</a></div>' +
        (same.length ? '<div class="card"><h3>Also at ' + t.age + '</h3>' + same.map(function (x) { return '<p style="margin:0 0 6px"><a href="team.html?id=' + x.id + '"><b>' + tname(x) + '</b></a></p>'; }).join('') + '</div>' : '') +
        '<div class="card"><h3>Want to play ' + t.age + ' for the Reds?</h3><p>The club is taking players and full teams for 2027.</p><a class="more" href="tryouts.html">Tryout sign up</a></div>' +
        '</div></div>') +
      sec('sec--chalk', '<div class="split"><div>' + eyebrow('Schedule') + '<h2>' + tname(t) + ' games</h2><p style="margin-top:14px">The club does not post schedules or scores yet. On the live site each team gets its own schedule, directions to the field and scores that update from a coach\'s phone.</p><a class="more" href="schedule.html">See the sample schedule</a></div><div>' + gpic(isHS ? 'reds-champs' : 'huddle') + '<p class="cap">Oakland Reds, from the club\'s photo gallery.</p></div></div>') + tryCta();
  };

  P.players = function () {
    var rows = [];
    TEAMS.filter(function (t) { return HS.indexOf(t.age) > -1; }).forEach(function (t) { t.roster.forEach(function (n) { rows.push([n, t]); }); });
    return hero('Players board', 'For college coaches. Every Oakland Reds player on a high school age roster, one tap from his page.', 'Recruiting') +
      sec('', '<div class="tools"><div class="chips" id="chips"><button class="chip" data-y="" aria-pressed="true">All</button>' + HS.map(function (a) { return '<button class="chip" data-y="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '<a class="chip" href="player.html" style="text-decoration:none">Sample player</a></div><input class="search" id="q" type="search" placeholder="Search a name" aria-label="Search players"></div>' +
        '<div class="blist">' + rows.map(function (r) { return '<a class="brow" href="player.html?id=' + r[1].id + '~' + slug(r[0]) + '" data-y="' + r[1].age + '" data-s="' + esc(r[0].toLowerCase()) + '"><i aria-hidden="true">' + ini(r[0]) + '</i><span><b>' + esc(r[0]) + '</b><span>' + tname(r[1]) + '</span></span><em>' + r[1].age + '</em></a>'; }).join('') + '</div><p class="none" id="none" hidden>No player matches that search.</p>' +
        '<p class="fine" style="margin-top:20px">Names and teams are from the 2025 rosters on the club\'s site. The club does not publish grad years, positions or measurables, so none are shown. <a href="player.html">Open the sample player</a> to see a filled in page.</p>') +
      sec('sec--chalk', '<div class="split"><div>' + eyebrow('Next level') + '<h2>' + ALUM.length + ' Reds have played college baseball since 2012</h2><div class="btns"><a class="btn" href="alumni.html">See where they went</a></div></div><div>' + gpic('signing') + '</div></div>');
  };

  P.player = function () {
    var id = qs('id') || '', parts = id.split('~'), t = team(parts[0]), name = null, S = D.samplePlayer;
    if (t) t.roster.forEach(function (n) { if (slug(n) === parts[1]) name = n; });
    if (!t || !name || HS.indexOf(t.age) < 0) {
      document.title = 'Sample Player | Oakland Reds Baseball Club';
      return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">Players board</a> / Sample</p>' + eyebrow('Class of ' + S.grad + ' ' + smp()) + '<h1>' + S.name + '</h1><p class="ph__sub">' + S.pos + '. Oakland Reds ' + S.team + '. ' + S.about + '</p></div></section>' +
        sec('', '<div class="split split--top"><div>' + eyebrow('Profile ' + smp()) + '<dl class="kv"><div><dt>Grad year</dt><dd>' + S.grad + '</dd></div><div><dt>Position</dt><dd>' + S.pos + '</dd></div><div><dt>Bats / Throws</dt><dd>' + S.bt + '</dd></div><div><dt>Height / Weight</dt><dd>' + S.ht + ' / ' + S.wt + '</dd></div></dl>' +
          '<div style="height:26px"></div>' + eyebrow('Measurables ' + smp()) + '<dl class="kv">' + S.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
          '<div style="height:26px"></div>' + eyebrow('Academics ' + smp()) + '<dl class="kv">' + S.academics.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl><p class="fine" style="margin-top:16px">Every number on this page is made up. It shows what the club or a family can fill in for a real player.</p></div>' +
          '<div class="side"><div class="mono" style="aspect-ratio:4/3">SP</div><p class="cap">The player\'s photo and video go here. No photo is shown for a made up player.</p>' + coachAsk('Sample Player') + '</div></div>');
    }
    document.title = name + ' | Oakland Reds Baseball Club';
    var c = t.coachId ? coach(t.coachId) : null;
    return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">Players board</a> / <a href="team.html?id=' + t.id + '">' + tname(t) + '</a></p>' + eyebrow('Oakland Reds ' + t.age) + '<h1>' + esc(name) + '</h1><p class="ph__sub">' + tname(t) + ', 2025 roster. ' + t.staff.map(esc).join('. ') + '.</p></div></section>' +
      sec('', '<div class="split split--top"><div>' + eyebrow('Profile') + '<dl class="kv"><div><dt>Team</dt><dd>' + tname(t) + '</dd></div><div><dt>Club</dt><dd>Oakland Reds</dd></div><div><dt>Grad year</dt><dd class="open">Added by the club</dd></div><div><dt>Position</dt><dd class="open">Added by the club</dd></div><div><dt>Bats / Throws</dt><dd class="open">Added by the club</dd></div><div><dt>Height / Weight</dt><dd class="open">Added by the club</dd></div></dl>' +
        '<p class="fine" style="margin-top:16px">The club\'s site lists this player by name only, so that is all that is shown. Measurables, video and a photo appear once the club or the family adds them. <a href="player.html">See a filled in sample page.</a></p>' +
        (c ? '<div class="card" style="margin-top:22px"><a class="cc" href="coaches.html#' + c.id + '">' + (c.photo ? pic('img/coaches/' + c.photo + '.webp', 1, 1, c.name) : mono(c.name, 'mono--sm')) + '<span><b>' + c.name + '</b><span>' + tname(t) + ' coach</span></span></a></div>' : '') + '</div>' +
        '<div class="side">' + coachAsk(name) + '</div></div>');
  };
  function coachAsk(name) {
    return '<form class="form form--card sample-form"><h3>College coaches: ask about ' + esc(name) + '</h3>' + field('k_name', 'Your name', 'text', 'required') + field('k_school', 'College', 'text', 'required') + field('k_email', 'Email', 'email', 'required') + area('k_msg', 'Message') + '<button class="btn btn--red" type="submit">Send to the club</button>' + formNote() + '<p class="fine" style="margin:0">On the live site this goes to the club office, not to the player.</p></form>';
  }

  P.alumni = function () {
    var years = []; ALUM.forEach(function (a) { if (years.indexOf(a[2]) < 0) years.push(a[2]); });
    var feat = ALUM.filter(function (a) { return a[3]; });
    return hero('Next Level', C.nextLevelLine + ' The Reds have trained and placed ' + ALUM.length + ' college baseball players since 2012.', 'Alumni and college players') +
      sec('', '<div class="split split--top"><div>' + eyebrow('In college ball') + '<h2>Reds on college rosters</h2><p style="margin:14px 0 18px">Three of the names below, in their college uniforms.</p><div class="feat">' + feat.map(function (a) { return alCard(a, true); }).join('') + '</div><p class="cap">Headshots from each player\'s official college roster page.</p></div><div>' + gpic('reds-champs') + '<div style="height:12px"></div>' + gpic('signing') + '</div></div>') +
      sec('sec--chalk', '<div class="hd2">' + eyebrow('Every name') + '<h2>' + ALUM.length + ' players, class of 2012 to 2024</h2></div><div class="tools"><div class="chips" id="chips"><button class="chip" data-y="" aria-pressed="true">All</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div><input class="search" id="q" type="search" placeholder="Search a name or college" aria-label="Search alumni"></div>' +
        '<div class="algrid">' + ALUM.map(alRow).join('') + '</div><p class="none" id="none" hidden>No one matches that search.</p><p class="fine" style="margin-top:20px">Names, colleges and classes are from the club\'s Next Level page.</p>') + tryCta();
  };

  P.schedule = function () {
    var T = D.tryouts;
    return hero('Schedule and results', 'One calendar for every team, and scores that post from the field.', 'Calendar') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Sample calendar ' + smp()) + '<h2>2027 season</h2><p class="fine" style="margin:10px 0 8px">The club does not post a schedule, so these events are made up to show the page.</p>' + D.sampleSchedule.map(function (e) { return '<div class="drow">' + tile(e.d) + '<div><h3>' + e.title + '</h3><p>' + e.who + '. ' + e.where + '. ' + smp() + '</p></div></div>'; }).join('') + '</div>' +
        '<div>' + eyebrow('Sample results ' + smp()) + '<h2>Scores</h2><p class="fine" style="margin:10px 0 8px">Made up scores. No real results are public for the Reds.</p>' + D.sampleResults.map(function (r) { return '<div class="score"><em>' + r.team + '</em><span><b style="font:600 17px/1.2 var(--b)">Reds ' + r.team + ' vs ' + r.opp + '</b><br><span class="fine">' + (r.us > r.them ? 'Win' : 'Loss') + ' ' + smp() + '</span></span><b>' + r.us + ' - ' + r.them + '</b></div>'; }).join('') +
        '<div style="height:26px"></div>' + gpic('rings-hands') + '<p class="cap">Championship rings, from the club\'s photo gallery.</p></div></div>') +
      sec('sec--chalk', '<div class="hd2">' + eyebrow('Real dates') + '<h2>2027 season tryouts</h2><p>These are the dates from the club\'s own tryout form. They were held in summer 2026.</p></div>' + T.dates.map(function (x) { var p = T.places[x.where]; return '<div class="drow">' + tile(x.d) + '<div><h3>' + x.kind + ' tryout, ' + x.t + '<span class="tag">Held</span></h3><p>' + p[0] + ', ' + p[1] + '</p></div></div>'; }).join('') + '<div class="btns"><a class="btn btn--red" href="tryouts.html">Ask about a spot</a></div>');
  };

  var AGES = ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'];
  P.tryouts = function () {
    var T = D.tryouts;
    return hero('2027 Tryouts', 'Open tryouts for all ages, 8U to 18U. Players only need to attend 1 date.', 'Join the Reds') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Where things stand') + '<h2>Full for 2026. Building 2027.</h2><p class="lead" style="margin-top:14px">' + T.status + '</p><p>' + T.note + '</p><p>Questions? Contact Club President Mitchel Sykes at <a href="' + tel(C.phone) + '">' + C.phone + '</a> or <a href="mailto:' + C.email + '">' + C.email + '</a>.</p>' + gpic('winter-group') + '</div>' +
        '<form class="form form--card sample-form">' + '<h3>Tryout sign up</h3>' + select('t_age', 'Team age for tryout', AGES) + '<div class="two">' + field('t_first', 'Player first name', 'text', 'required') + field('t_last', 'Player last name', 'text', 'required') + '</div><div class="two">' + select('t_pos', 'Primary position', ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield']) + select('t_pos2', 'Secondary position', ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield']) + '</div><div class="two">' + select('t_pitch', 'Pitching', ['Starter', 'Reliever', 'N/A']) + field('t_dob', 'Birth date', 'date', 'required') + '</div><div class="two">' + field('t_team', '2026 summer team') + field('t_grade', 'School grade') + '</div>' + field('t_parent', 'Main contact, full name', 'text', 'required') + '<div class="two">' + field('t_email', 'Main contact email', 'email', 'required') + field('t_phone', 'Main contact phone', 'tel', 'required') + '</div><button class="btn btn--red" type="submit">Sign up for a tryout</button>' + formNote() + '</form></div>') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('Tryout dates') + '<h2>How the 2027 tryouts ran</h2><p>From the club\'s 2026 to 2027 tryout form. All ages reported at the same time.</p></div><div class="split split--top"><div>' + T.dates.map(function (x) { var p = T.places[x.where]; return '<div class="drow">' + tile(x.d) + '<div><h3>' + x.kind + ', ' + x.t + '</h3><p>' + p[0] + '</p></div></div>'; }).join('') + '</div><div class="cl"><div><h3>Indoor</h3><p><b>' + T.places.home[0] + '</b><br>' + T.places.home[1] + '</p></div><div><h3>Outdoor</h3><p><b>' + T.places.dcc[0] + '</b><br>' + T.places.dcc[1] + '</p></div>' + gpic('kids-turf') + '</div></div>');
  };

  P.register = function () {
    return hero('Register', 'Made the team? Lock in the spot from a phone in a couple of minutes.', '2027 season') +
      sec('', '<div class="split split--top"><form class="form form--card sample-form">' + step(1, 'Player') + select('r_team', 'Team', TEAMS.map(tname)) + '<div class="two">' + field('r_first', 'Player first name', 'text', 'required') + field('r_last', 'Player last name', 'text', 'required') + '</div><div class="two">' + field('r_dob', 'Birth date', 'date', 'required') + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
        step(2, 'Parent or guardian') + field('r_parent', 'Full name', 'text', 'required') + '<div class="two">' + field('r_phone', 'Mobile', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div>' +
        step(3, 'Payment plan ' + smp()) + '<div class="opts opts--2"><label class="opt"><input type="radio" name="r_pay" checked><span class="opt__t"></span><span><b>Pay in full</b><small>One payment at sign up</small></span></label><label class="opt"><input type="radio" name="r_pay"><span class="opt__t"></span><span><b>Monthly</b><small>Split across the season</small></span></label></div><p class="fine" style="margin:0">The club does not post team fees, so no amount is shown. On the live site the fee for the chosen team shows here and parents pay by card on the next screen.</p>' +
        '<label class="chk"><input type="checkbox" required> <span>I agree to the club\'s player and parent code of conduct.</span></label><button class="btn btn--red" type="submit">Register</button>' + formNote() + '</form>' +
        '<div class="side">' + gpic('gear-day') + '<p class="cap">Gear day at the facility, from the club\'s photo gallery.</p><div class="card"><h3>What the club sees</h3><ul class="ticks"><li>Every registration in one list, by team</li><li>Who has paid and who still owes</li><li>Jersey sizes ready for the uniform order</li><li>One tap to text or email a whole team</li></ul></div></div></div>');
  };

  P.facility = function () {
    return hero('Training Facility', 'Hitting bays, pitching bays and weight training at ' + C.addr1 + ', ' + C.addr2.split(',')[0] + '. Open to members 24 hours a day.', 'Memberships') +
      sec('', '<div class="strip">' + D.facilityPhotos.slice(0, 5).map(function (p) { return pic('img/photos/' + p[0] + '.webp', p[1], p[2], p[3], '', 'img/photos/' + p[0] + '.webp'); }).join('') + '</div>') +
      sec('sec--chalk', '<div class="split split--top"><div>' + eyebrow('How it works') + '<h2>Your phone is the key</h2><ul class="ticks" style="margin-top:18px">' + D.facilityRules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div><div>' + pic('img/photos/medball.webp', 960, 1280, 'Player training with a medicine ball', '', 'img/photos/medball.webp') + '</div></div>') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('Become a member') + '<h2>Pick a membership</h2><p>Unlimited access for 3, 6 or 12 months. Prices are the club\'s posted prices.</p></div>' +
        '<form class="form form--card" id="memForm">' + step(1, 'Choose your membership') + '<div class="opts opts--3">' + D.plans.map(function (p, i) { return '<label class="opt"><input type="radio" name="m_plan" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span class="opt__t"></span><span><b>' + p.name + '</b><small>' + p.per + '. Valid for ' + p.months + ' months.</small></span><em>' + money(p.price) + '</em></label>'; }).join('') + '</div>' +
        step(2, 'Start date') + '<div class="two">' + field('m_start', 'Membership starts', 'date', 'required') + '<div class="fld"><span class="lbl">Runs through</span><p id="mEnd" style="margin:0;font:800 30px/1.6 var(--d);text-transform:uppercase">Pick a start date</p></div></div>' +
        step(3, 'Member and parent') + '<div class="two">' + field('m_name', 'Member name', 'text', 'required') + field('m_parent', 'Parent name (if under 18)') + '</div><div class="two">' + field('m_phone', 'Mobile', 'tel', 'required') + field('m_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I have read how the facility works and agree to book 1 session at a time.</span></label>' +
        '<div class="sum" aria-live="polite"><div class="sum__row"><span id="mLine"></span><span id="mPer"></span></div><div class="sum__tot"><span>Total</span><b id="mTot"></b></div></div><button class="btn btn--red" type="submit">Join and pay</button>' + formNote() + '<p class="fine" style="margin:0">On the live site, the member pays on the next screen and the digital key arrives by text.</p></form>', 'join') +
      sec('', '<div class="split"><div>' + eyebrow('One on one') + '<h2>Want a coach in the cage with you?</h2><p style="margin-top:14px">Private lessons are $' + D.lessonRate + ' per half hour for Reds members and family members.</p><div class="btns"><a class="btn" href="lessons.html">Book a lesson</a></div></div><div>' + gpic('net-drill') + '</div></div>');
  };

  P.lessons = function () {
    var ins = D.coaches.filter(function (c) { return c.skills.length; });
    return hero('Private Lessons', 'One on one work with the Reds training staff. $' + D.lessonRate + ' per half hour for Reds members and family members.', 'Training') +
      sec('', '<div class="split split--top"><div>' + eyebrow('A note from the President, Mitchel Sykes') + '<h2>Find your strengths. Fix your weaknesses.</h2><p class="lead" style="margin-top:14px">' + D.lessonNote + '</p><p>' + D.lessonNote2 + '</p><div class="btns"><a class="btn btn--red" href="#book">Book a lesson</a></div></div><div>' + gpic('mound') + '</div></div>') +
      sec('sec--ink', '<div class="hd2">' + eyebrow('Lesson sign up') + '<h2>Book in under a minute</h2><p>Pick what to work on, pick your instructor, and see the total before you send it.</p></div>' +
        '<form class="form form--card" id="lesForm">' + step(1, 'What do you want to work on?') + '<div class="seg" role="radiogroup" aria-label="Skill">' + D.lessonSkills.map(function (s, i) { return '<label><input type="radio" name="l_skill" value="' + s + '"' + (i === 0 ? ' checked' : '') + '><span>' + s + '</span></label>'; }).join('') + '</div>' +
        step(2, 'Pick your instructor') + '<div class="opts opts--2" id="lIns">' + ins.map(function (c) { return '<label class="opt" data-skills="' + c.skills.join(',') + '"><input type="radio" name="l_ins" value="' + c.name + '"><span class="opt__t"></span><span><b>' + c.name + '</b><small>' + c.role + '</small></span></label>'; }).join('') + '</div>' +
        step(3, 'How many half hour sessions?') + '<div class="seg" role="radiogroup" aria-label="Sessions">' + [1, 2, 4, 6, 8].map(function (n, i) { return '<label><input type="radio" name="l_n" value="' + n + '"' + (i === 0 ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div>' +
        step(4, 'Best days') + '<div class="seg" aria-label="Days">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (d) { return '<label><input type="checkbox" name="l_day" value="' + d + '"><span>' + d + '</span></label>'; }).join('') + '</div>' + select('l_time', 'Time of day', ['After school', 'Evening', 'Weekend morning', 'Weekend afternoon']) +
        step(5, 'Player and parent') + '<div class="two">' + field('l_player', 'Player name', 'text', 'required') + field('l_parent', 'Parent name', 'text', 'required') + '</div><div class="two">' + field('l_phone', 'Mobile', 'tel', 'required') + field('l_email', 'Email', 'email', 'required') + '</div>' +
        '<div class="sum" aria-live="polite"><div class="sum__row"><span id="lLine"></span><span id="lEach"></span></div><div class="sum__tot"><span>Total</span><b id="lTot"></b></div></div><p class="err" id="lErr" hidden>Pick an instructor.</p><button class="btn btn--red" type="submit">Request these lessons</button>' + formNote() + '<p class="fine" style="margin:0">$' + D.lessonRate + ' per half hour is the club\'s posted rate for Reds members and family members. Today the club asks families to contact their preferred instructor. On the live site the request goes straight to that instructor\'s phone.</p></form>', 'book') +
      sec('', '<div class="hd2 hd2--row"><div>' + eyebrow('Training staff') + '<h2>Who you can work with</h2></div><a class="more" href="coaches.html">Full coach bios</a></div><div class="tgrid">' + ins.map(function (c) { return '<a class="tc" style="grid-template-columns:64px 1fr auto" href="coaches.html#' + c.id + '">' + (c.photo ? pic('img/coaches/' + c.photo + '.webp', 1, 1, c.name, 'rnd') : '<div class="mono mono--sm" style="aspect-ratio:1/1;border-radius:50%;font-size:24px">' + ini(c.name) + '</div>') + '<span><span class="tc__c">' + c.name + '</span><span class="tc__n">' + c.skills.join(', ') + '</span></span><i class="tc__go" aria-hidden="true"></i></a>'; }).join('') + '</div>');
  };

  P.coaches = function () {
    return hero('Meet the Coaches', 'Our program is proud to have some of the best coaches in the area, all with the track record and experience to get the best out of our players.', 'Coaches') +
      sec('sec--chalk', '<div class="cgrid">' + D.coaches.map(function (c) {
        return '<article class="co" id="' + c.id + '">' + (c.photo ? '<div class="pic co__p" data-full="img/coaches/' + c.photo + '.webp" data-cap="' + esc(c.name) + '" tabindex="0" role="button" aria-label="Open photo of ' + esc(c.name) + '"><img src="img/coaches/' + c.photo + '.webp" alt="' + esc(c.name) + '" loading="lazy"></div>' : '<div class="mono co__p">' + ini(c.name) + '</div>') +
          '<div class="co__b"><h3>' + c.name + '</h3><p class="co__r">' + c.role + '</p><ul>' + c.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' + (c.quote ? '<blockquote>"' + c.quote + '"</blockquote>' : '') + (c.skills.length ? '<p style="margin:12px 0 0"><a class="more" href="lessons.html#book">Book a lesson</a></p>' : '') + '</div></article>';
      }).join('') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('Join the staff') + '<h2>Interested in joining as a coach?</h2></div><div><p class="lead">Please contact Club President Mitchel Sykes for more information.</p><p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>');
  };

  P.about = function () {
    return hero('The Organization', 'Travel baseball in Farmington Hills, Michigan, built on player development.', 'About the club') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Mission statement') + '<h2>Discipline, knowledge and respect for the game</h2><p class="lead" style="margin-top:16px">' + C.mission + '</p></div><div>' + gpic('team-talk') + '</div></div>') +
      sec('sec--chalk', '<div class="hd2">' + eyebrow('Staff') + '<h2>Who runs the club</h2></div><div class="tgrid">' + D.staff.map(function (s) { return '<div class="card"><div class="cc" style="grid-template-columns:72px 1fr">' + (s.photo ? pic('img/coaches/' + s.photo + '.webp', 1, 1, s.name) : '<div class="mono mono--sm" style="aspect-ratio:1/1">' + ini(s.name) + '</div>') + '<span><b>' + s.name + '</b><span>' + s.role + '</span></span></div>' + (s.email ? '<p style="margin:12px 0 0;font-size:15px;overflow-wrap:anywhere"><a href="mailto:' + s.email + '">' + s.email + '</a></p>' : '') + '</div>'; }).join('') + '</div>') +
      sec('', '<div class="split"><div>' + gpic('classroom') + '</div><div>' + eyebrow('The program') + '<h2>What a Reds player gets</h2><ul class="ticks" style="margin-top:18px"><li>' + TEAMS.length + ' teams from 8U to 18U</li><li>The club\'s own indoor training facility, with first priority for Reds team training</li><li>Private lessons with the training staff at $' + D.lessonRate + ' per half hour</li><li>A path to college baseball: ' + ALUM.length + ' players placed since 2012</li></ul><div class="btns"><a class="btn" href="teams.html">Teams</a><a class="btn btn--line" href="alumni.html">Next Level</a></div></div></div>') +
      sec('sec--chalk', '<div class="hd2">' + eyebrow('Sponsors and partners') + '<h2>Thank you to our partners</h2></div>' + sponsors()) + tryCta();
  };

  P.photos = function () {
    return hero('Team Photos', 'From the turf on Haggerty Road to trophy day.', 'Gallery') +
      sec('', '<div class="mason">' + D.gallery.map(function (x) { return gpic(x[0]); }).join('') + '</div><p class="fine" style="margin-top:16px">All photos are from the club\'s own site. Tap one to open it.</p>') + tryCta();
  };

  P.news = function () {
    var c24 = ALUM.filter(function (a) { return a[2] === 2024; });
    var items = [
      ['winter-group', 'From the club\'s home page', 'Open tryouts for 2027 at every age', D.tryouts.status, 'tryouts.html', 'Tryout sign up'],
      ['cage-wide', 'From the Training Facility page', 'Facility memberships: 3, 6 or 12 months', 'Become a member and gain access to our training facility. Members get an app with a digital key for the hitting bays, pitching bays and weight training, 7 days a week, 24 hours a day. Memberships are ' + D.plans.map(function (p) { return money(p.price) + ' for ' + p.months + ' months'; }).join(', ') + '.', 'facility.html', 'Pick a membership'],
      ['mound', 'From the Lessons page', 'Private lessons at $' + D.lessonRate + ' a half hour', D.lessonNote, 'lessons.html', 'Book a lesson'],
      ['reds-champs', 'From the Next Level page', 'Class of 2024: ' + c24.length + ' more Reds headed to college ball', c24.map(function (a) { return a[0] + ' (' + a[1] + ')'; }).join(', ') + '.', 'alumni.html', 'See every name']
    ];
    return hero('News', 'What is happening at the club.', 'Club news') +
      sec('sec--chalk', '<div class="ngrid">' + items.map(function (n) { var x = g(n[0]); return '<article class="nw">' + pic('img/photos/' + x[0] + '.webp', 16, 10, x[3]) + '<div class="nw__b"><span class="nw__src">' + n[1] + '</span><h3>' + n[2] + '</h3><p>' + n[3] + '</p><a class="more" href="' + n[4] + '">' + n[5] + '</a></div></article>'; }).join('') + '</div><p class="fine" style="margin-top:18px">These stories are written from what the club posts on its own pages. The club does not date its posts, so none are dated here.</p>');
  };

  P.contact = function () {
    var map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.addr1 + ', ' + C.addr2);
    return hero('Contact', 'Call, email or stop by the facility on Haggerty Road.', 'Get in touch') +
      sec('', '<div class="split split--top"><div class="cl"><div><h3>Call</h3><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a></div><div><h3>Email</h3><p style="font-size:19px;font-weight:700;overflow-wrap:anywhere"><a href="mailto:' + C.email + '">' + C.email + '</a></p></div><div><h3>Address</h3><p style="font-size:19px"><b>Oakland Reds Indoor Training Facility</b><br>' + C.addr1 + '<br>' + C.addr2 + '</p><a class="more" href="' + map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
        '<div class="card"><div class="cc" style="grid-template-columns:84px 1fr">' + pic('img/coaches/sykes.webp', 1, 1, 'Mitchel Sykes') + '<span><b>Mitchel Sykes</b><span>President and Director of Baseball Operations</span></span></div></div></div>' +
        '<form class="form form--card sample-form"><h3>Send the club a message</h3><div class="two">' + field('c_first', 'First name', 'text', 'required') + field('c_last', 'Last name', 'text', 'required') + '</div>' + field('c_email', 'Email', 'email', 'required') + select('c_about', 'About', ['Tryouts', 'Bringing a full team to the Reds', 'Facility membership', 'Private lessons', 'Coaching with the Reds', 'Sponsoring the club', 'Something else']) + area('c_msg', 'Message') + '<button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--chalk', gpic('banner') + '<p class="cap">The club banner inside the facility.</p>');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" type="button">Close</button><img alt=""><button class="lb__p" type="button">Prev</button><p class="lb__c"></p><button class="lb__n" type="button">Next</button></div>';

  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  function doneMsg(f, extra) { f.innerHTML = '<div class="done"><h2>Thanks, that worked.</h2>' + (extra || '') + '<p>This is a sample site, so nothing was sent and no one was charged. On the live site this goes straight to the club and you get a text back.</p></div>'; f.scrollIntoView({ block: 'center' }); }

  /* membership sign up: plan, start date, running total */
  var mf = document.getElementById('memForm');
  if (mf) {
    var mcalc = function () {
      var p = D.plans[+mf.querySelector('input[name=m_plan]:checked').value], s = mf.querySelector('#m_start').value;
      document.getElementById('mLine').textContent = p.name + ' membership, unlimited access';
      document.getElementById('mPer').textContent = p.per;
      document.getElementById('mTot').textContent = money(p.price);
      if (s) { var d = dt(s); d.setMonth(d.getMonth() + p.months); document.getElementById('mEnd').textContent = MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
      return p;
    };
    mf.addEventListener('change', mcalc); mcalc();
    mf.addEventListener('submit', function (e) { e.preventDefault(); var p = mcalc(); doneMsg(mf, '<p><b>' + p.name + ' membership, ' + money(p.price) + ', through ' + esc(document.getElementById('mEnd').textContent) + '.</b></p>'); });
  }

  /* lesson sign up: skill filters instructors, sessions drive the total */
  var lf = document.getElementById('lesForm');
  if (lf) {
    var lcalc = function () {
      var skill = lf.querySelector('input[name=l_skill]:checked').value, n = +lf.querySelector('input[name=l_n]:checked').value;
      Array.prototype.forEach.call(lf.querySelectorAll('#lIns .opt'), function (el) {
        var ok = el.getAttribute('data-skills').split(',').indexOf(skill) > -1, box = el.querySelector('input');
        el.classList.toggle('is-off', !ok); box.disabled = !ok; if (!ok) box.checked = false;
      });
      var who = lf.querySelector('input[name=l_ins]:checked');
      document.getElementById('lLine').textContent = n + ' half hour ' + skill.toLowerCase() + (n > 1 ? ' lessons' : ' lesson') + (who ? ' with ' + who.value : '');
      document.getElementById('lEach').textContent = n + ' x ' + money(D.lessonRate);
      document.getElementById('lTot').textContent = money(n * D.lessonRate);
      if (who) document.getElementById('lErr').hidden = true;
      return { who: who, n: n, skill: skill };
    };
    lf.addEventListener('change', lcalc); lcalc();
    lf.addEventListener('submit', function (e) {
      e.preventDefault(); var r = lcalc();
      if (!r.who) { document.getElementById('lErr').hidden = false; document.getElementById('lIns').scrollIntoView({ block: 'center' }); return; }
      doneMsg(lf, '<p><b>' + esc(document.getElementById('lLine').textContent) + ', ' + money(r.n * D.lessonRate) + '.</b></p>');
    });
  }

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); doneMsg(f); }); });

  /* chips + search */
  var chips = document.getElementById('chips');
  if (chips) {
    var q = document.getElementById('q'), y = '';
    var apply = function () {
      var s = q ? q.value.trim().toLowerCase() : '', n = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.algrid [data-y], .blist [data-y]'), function (el) {
        var ok = (!y || el.getAttribute('data-y') === y) && (!s || (el.getAttribute('data-s') || '').indexOf(s) > -1);
        el.hidden = !ok; if (ok) n++;
      });
      var none = document.getElementById('none'); if (none) none.hidden = n > 0;
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('button.chip'); if (!b) return; y = b.getAttribute('data-y'); Array.prototype.forEach.call(chips.querySelectorAll('button.chip'), function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    if (q) q.addEventListener('input', apply);
  }

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), lbc = lb.querySelector('.lb__c'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at].getAttribute('data-full'); lbi.alt = set[at].getAttribute('data-cap') || ''; lbc.textContent = lbi.alt; }
  function openLb(el) { set = Array.prototype.slice.call(document.querySelectorAll('[data-full]')); lb.hidden = false; document.documentElement.classList.add('noscroll'); lb.querySelector('.lb__p').hidden = lb.querySelector('.lb__n').hidden = set.length < 2; show(set.indexOf(el)); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) openLb(el); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); openLb(e.target); } return; }
    if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1);
  });
  lb.querySelector('.lb__x').addEventListener('click', closeLb);
  lb.querySelector('.lb__n').addEventListener('click', function () { show(at + 1); });
  lb.querySelector('.lb__p').addEventListener('click', function () { show(at - 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();
