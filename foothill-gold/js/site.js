/* Foothill Gold Softball sample site. Plain JS, no build step. data.js and roster-data.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.FG, C = D.club, TEAMS = window.FG_TEAMS, ALUMNI = window.FG_ALUMNI, SZ = window.FG_SIZES;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var FOOT = 'Sample site built for Foothill Gold Softball by Main Line Web Design. Not the club\'s official site.';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function initials(n) { var a = n.replace(/"[^"]*"/g, '').replace(/[^A-Za-z' -]/g, '').trim().split(/\s+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function gsize(id) { return SZ.G[id] || [4, 3]; }
  // photo box: absolute-fill image, shape held by the box. Wide team photos are shown whole (contain) on a navy mat.
  function pic(id, cls, alt, ratio) {
    var s = gsize(id), r = ratio || (s[0] + '/' + s[1]);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '" data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/' + id + '.webp" alt="' + esc(alt || 'Foothill Gold Softball team photo') + '" loading="lazy"></div>';
  }
  function face(src, name, cls) {
    return src ? '<div class="face ' + (cls || '') + '"><img src="img/' + src + '.webp" alt="' + esc(name) + '" loading="lazy"></div>' : '<div class="face face--ini ' + (cls || '') + '" aria-hidden="true"><span>' + initials(name) + '</span></div>';
  }
  function ridge(cls) {
    return '<div class="ridge ' + (cls || '') + '" aria-hidden="true"><svg viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0 60 L0 44 L90 30 L150 38 L250 14 L320 30 L380 22 L470 40 L560 18 L640 34 L700 26 L790 6 L860 28 L930 20 L1010 38 L1090 24 L1150 34 L1200 26 L1200 60 Z"/></svg></div>';
  }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(kicker, title, sub) { return '<div class="shead">' + (kicker ? eyebrow(kicker) : '') + '<h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, text) { return '<div class="done" role="status"><b>' + title + '</b><p>' + text + '</p><p class="done__s">This is a sample site. Nothing was sent to the club and nothing was saved.</p></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['lessons.html', 'Lessons'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About the club'], ['facility.html', 'Fields and training'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Foothill Gold Softball home"><img src="img/logo.png" alt="Foothill Gold" width="605" height="307"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--gold hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft">' + ridge('ridge--ft') + '<div class="wrap ft__grid">' +
      '<div class="ft__brand"><img src="img/logo.png" alt="Foothill Gold" width="605" height="307" loading="lazy"><p>' + C.mail + '</p></div>' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']]).concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '</div><p class="ft__note">' + FOOT + '</p></footer>';
  }
  function phead(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || C.name) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + ridge('ridge--ph') + '</section>';
  }

  /* ---------- cards ---------- */
  function teamCard(t) {
    var hc = t.coaches.filter(function (c) { return /Head Coach/.test(c.role); }).map(function (c) { return c.name; }).join(' and ');
    var top = t.photos.length ? '<div class="pic tcard__pic" style="aspect-ratio:3/2"><img src="img/photos/' + t.photos[0] + '.webp" alt="' + esc(t.name) + ' team photo" loading="lazy"></div>'
      : '<div class="tcard__blank" style="aspect-ratio:3/2"><b>' + esc(t.age) + '</b><span>' + esc(t.name.replace(/^\S+\s/, '')) + '</span></div>';
    return '<a class="tcard" href="team.html?id=' + t.id + '">' + top + '<div class="tcard__b"><p class="tcard__age">' + esc(t.tier) + '</p><h3>' + esc(t.name) + '</h3><p>' + (hc ? 'Head coach ' + esc(hc) : '') + '</p><span class="more">Roster, schedule, coaches</span></div></a>';
  }
  function commitCard(a) {
    return '<article class="ccard">' + face(a.img ? 'alumni/' + a.img : '', a.name) + '<div class="ccard__b"><h3>' + esc(a.name) + '</h3><p class="ccard__col">' + esc(a.college) + '</p><p class="ccard__m">Class of ' + a.yr + (a.div ? ' · ' + a.div : '') + (a.pos ? ' · ' + esc(a.pos) : '') + '</p></div></article>';
  }
  function playerCard(p, t) {
    return '<a class="pcard" href="player.html?id=' + p.id + '">' + face(p.img ? 'players/' + p.img : '', p.name) + '<div class="pcard__b"><span class="pcard__n">' + (p.num ? '#' + esc(p.num) : '') + '</span><h3>' + esc(p.name) + '</h3><p>' + (p.yr ? 'Class of ' + p.yr : '') + (p.pos ? ' · ' + esc(p.pos) : '') + '</p><p class="pcard__t">' + esc(t.name) + '</p>' + (p.college ? '<p class="pcard__c">Committed: ' + esc(p.college) + '</p>' : '') + '</div></a>';
  }
  function coachCard(c, t) {
    return '<article class="kcard">' + face(c.img ? 'staff/' + c.img : '', c.name) + '<div class="kcard__b"><h3>' + esc(c.name) + '</h3><p class="kcard__r">' + esc(c.role) + '</p>' + (t ? '<p class="kcard__t"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></p>' : '') + (c.phone ? '<a class="kcard__p" href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + '</div></article>';
  }
  function schedTable(s) {
    return '<div class="sched"><h3>' + esc(s[0]) + '</h3><ul>' + s[1].map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><i>' + esc(r[2]) + '</i></li>'; }).join('') + '</ul></div>';
  }
  function sponsors() {
    return sec('sec--spon', head('Thank you', 'Our sponsors') + '<div class="spon">' + D.sponsors.map(function (s) { return '<div class="spon__i"><img src="img/sponsors/' + s[0] + '.webp" alt="' + esc(s[1]) + '" loading="lazy"></div>'; }).join('') + '</div>');
  }
  function flyer(id, label) {
    var s = SZ.F[id]; if (!s) return '';
    return '<button class="flyer" type="button" data-full="img/flyers/' + id + '.webp"><span class="flyer__t"><img src="img/flyers/' + id + '.webp" alt="" loading="lazy"></span><span class="flyer__l">' + esc(label) + '<em>Tap to open the club\'s flyer</em></span></button>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var c27 = ALUMNI.filter(function (a) { return a.yr === '2027' || a.yr === '2026'; }).filter(function (a) { return a.img; }).slice(0, 8);
    var ages = ['18U', '16U', '14U', '12U', '10U'];
    return '<section class="hero"><div class="hero__pic"><div class="pic" style="aspect-ratio:4/3" data-full="img/photos/4233da.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/4233da.webp" alt="Foothill Gold 14U Montoya under the 2026 PGF National Championships banner" fetchpriority="high"></div><p class="hero__cap">14U Montoya at the 2026 PGF National Championships</p></div>' +
      '<div class="hero__txt"><div class="hero__in">' + eyebrow('Girls travel softball · El Dorado Hills, California') + '<h1>Join the <em>Gold</em> family.</h1><p class="hero__sub">Fourteen teams from 10U to 18 Gold, and a college commitment board that goes back to 2012.</p>' +
      '<div class="hero__cta"><a class="btn btn--gold" href="tryouts.html">Tryouts and workouts</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div></div>' + ridge('ridge--hero') + '</section>' +

      sec('sec--facts', '<ul class="facts"><li><b>' + TEAMS.length + '</b><span>teams listed, 10U to 18 Gold</span></li><li><b>' + window.FG_ALUMNI_CARDS + '</b><span>college commitments on the alumni board, 2012 to 2027</span></li><li><b>150+</b><span>athletes helped to college scholarships since 2012</span></li><li><b>100%</b><span>of 18G seniors with offers to play in college</span></li></ul><p class="facts__src">Figures as stated or listed by the club on its own site.</p>') +

      sec('', '<blockquote class="mission"><p>' + esc(C.mission) + '</p><footer>' + esc(C.missionBy) + ', President and 18G head coach</footer></blockquote>') +

      sec('sec--cream', head('Teams', 'Find your age group', 'Every team has its own page with the roster, coaches and schedule.') +
        '<div class="ages">' + ages.map(function (a) {
          var ts = TEAMS.filter(function (t) { return t.age === a; });
          return '<div class="ages__row"><h3>' + a + '</h3><div class="ages__list">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.name.replace(/^\S+\s/, '')) + '<span>' + (t.roster.length ? t.roster.length + ' players' : 'Roster coming') + '</span></a>'; }).join('') + '</div></div>';
        }).join('') + '</div><p class="center"><a class="btn btn--navy" href="teams.html">All ' + TEAMS.length + ' teams</a></p>') +

      sec('', head('College commitments', 'Where Gold players go next', esc(C.family)) + '<div class="cgrid cgrid--home">' + c27.map(commitCard).join('') + '</div><p class="center"><a class="btn btn--navy" href="commits.html">All commitments since 2012</a></p>') +

      sec('sec--navy', head('Why Foothill Gold', 'A pathway to 18 Gold and to college') + '<div class="why">' + D.why.map(function (w, i) { return '<div class="why__i"><span>0' + (i + 1) + '</span><h3>' + w[0] + '</h3><p>' + esc(w[1]) + '</p></div>'; }).join('') + '</div><p class="why__src">In the club\'s own words, from its 18U page.</p>') +

      sec('', '<div class="split"><div>' + pic('2acfc8', '', '12U Moyer team photo') + '</div><div>' + eyebrow('One club') + '<h2>The older teams coach the younger ones</h2><p>' + esc(C.mentoring) + '</p><p><a class="btn btn--navy" href="lessons.html">Private lessons and instructors</a></p></div></div>') +

      sec('sec--cream', head('Coming up', 'On the calendar') + '<div class="cal"><a class="cal__i" href="news.html#dinner"><b>Feb 27, 2027</b><h3>16th Annual Fundraiser Dinner</h3><p>Folsom, CA</p></a><a class="cal__i" href="team.html?id=18g#schedule"><b>Jan 16 to 17, 2027</b><h3>PGF Spotlight</h3><p>18G Stinson · Stockton / Modesto, CA</p></a><a class="cal__i" href="register.html"><b>Open now</b><h3>Spring 2027 registration</h3><p>Players and volunteer coaches</p></a></div>') +

      sec('', head('Photos', 'Around the club') + '<div class="strip">' + ['218b39', '45b752', '44910a', '283fa4', '27e4ac', '30ea88'].map(function (id) { return pic(id, 'strip__p', '', '3/2'); }).join('') + '</div><p class="center"><a class="btn btn--navy" href="photos.html">More photos</a></p>') +
      sponsors();
  };

  P.teams = function () {
    var ages = ['18U', '16U', '14U', '12U', '10U'];
    return phead('Teams', TEAMS.length + ' teams from 10U to 18 Gold. Tap a team for its roster, coaches and schedule.') +
      ages.map(function (a, i) { return sec(i % 2 ? 'sec--cream' : '', '<h2 class="agehd">' + a + '</h2><div class="tgrid">' + TEAMS.filter(function (t) { return t.age === a; }).map(teamCard).join('') + '</div>'); }).join('') +
      sec('sec--navy', '<div class="cta"><div><h2>Looking for a team?</h2><p>Most teams take private workouts on request. Tell us your age group and we will point you to the right coach.</p></div><a class="btn btn--gold" href="tryouts.html">Tryouts and workouts</a></div>');
  };

  P.team = function () {
    var t = team(qs('id')) || TEAMS[0];
    document.title = t.name + ' | Foothill Gold Softball';
    var hcs = t.coaches.filter(function (c) { return /Head Coach/.test(c.role); });
    var lead = t.photos.length ? '<div class="tlead">' + pic(t.photos[0], '', t.name + ' team photo') + '</div>' : '';
    var roster = t.roster.length ? '<p class="rnote">' + esc(t.rosterTitle || 'Roster') + ', as posted by the club.' + (t.hs ? ' Tap a player for her recruiting page.' : '') + '</p>' +
      (t.hs ? '<div class="pgrid">' + t.roster.map(function (p) { return playerCard(p, t); }).join('') + '</div>'
        : (function () { var full = t.roster.some(function (p) { return p.yr || p.pos; }); return '<div class="rtable' + (full ? '' : ' rtable--lite') + '"><div class="rtable__h"><span>No.</span><span>Player</span>' + (full ? '<span>Class</span><span>Position</span>' : '') + '</div>' + t.roster.map(function (p) { return '<div class="rtable__r"><span class="rtable__n">' + esc(p.num) + '</span><span class="rtable__nm">' + esc(p.name) + '</span>' + (full ? '<span>' + esc(p.yr || '') + '</span><span>' + esc(p.pos || '') + '</span>' : '') + '</div>'; }).join('') + '</div>'; })())
      : '<div class="empty"><h3>Roster coming soon</h3><p>The club has not posted this team\'s roster yet. This page is ready for it: names, numbers, grad years and positions drop straight in.</p></div>';
    var others = TEAMS.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    return '<section class="ph ph--team"><div class="wrap">' + eyebrow('<a href="teams.html">Teams</a> / ' + esc(t.tier)) + '<h1>' + esc(t.name) + '</h1><p class="ph__sub">' + esc(t.line) + '</p>' +
      '<div class="tjump"><a href="#roster">Roster</a><a href="#coaches">Coaches</a>' + (t.sched.length ? '<a href="#schedule">Schedule</a>' : '') + (t.photos.length > 1 ? '<a href="#photos">Photos</a>' : '') + '<a href="#tryouts">Tryouts</a></div></div>' + ridge('ridge--ph') + '</section>' +
      (lead ? sec('sec--lead', lead) : '') +
      (t.high.length ? sec('sec--cream', head('', 'Highlights', 'Titles and top finishes the club has posted. Not a full record.') + '<ul class="highs">' + t.high.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>') : '') +
      sec('', head('', 'Roster') + roster, 'roster') +
      sec('sec--cream', head('', 'Coaches') + '<div class="kgrid">' + t.coaches.map(function (c) { return coachCard(c); }).join('') + '</div>', 'coaches') +
      (t.sched.length ? sec('', head('', 'Schedule', 'As posted by the club. Subject to change.') + '<div class="scheds">' + t.sched.map(schedTable).join('') + '</div>', 'schedule') : '') +
      (t.photos.length > 1 ? sec('sec--cream', head('', 'Photos') + '<div class="gal">' + t.photos.slice(1).map(function (id) { return pic(id, 'gal__p'); }).join('') + '</div>', 'photos') : '') +
      sec('sec--navy', '<div class="tryb"><div><h2>Tryouts and workouts</h2><p>' + esc(t.tryout) + '</p>' + (t.flyNote ? '<p class="tryb__n">' + esc(t.flyNote) + '</p>' : '') +
        (hcs.length ? '<p class="tryb__c">' + hcs.map(function (c) { return esc(c.name) + (c.phone ? ', <a href="' + tel(c.phone) + '">' + c.phone + '</a>' : ''); }).join('<br>') + '</p>' : '') +
        '<p><a class="btn btn--gold" href="tryouts.html?team=' + t.id + '#signup">Sign up for a workout</a></p>' +
        (t.social.length ? '<p class="tryb__s">' + t.social.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">Team ' + s[0] + '</a>'; }).join('') + '</p>' : '') + '</div>' + flyer(t.id, t.name + ' flyer') + '</div>', 'tryouts') +
      (others.length ? sec('', '<h2 class="agehd">More ' + t.age + ' teams</h2><div class="tgrid">' + others.map(teamCard).join('') + '</div>') : '');
  };

  function hsPlayers() {
    var out = [];
    TEAMS.filter(function (t) { return t.hs; }).forEach(function (t) { t.roster.forEach(function (p) { out.push([p, t]); }); });
    return out;
  }
  P.players = function () {
    var all = hsPlayers(), yrs = {};
    all.forEach(function (x) { if (x[0].yr) yrs[x[0].yr] = 1; });
    return phead('Players', 'For college coaches: every 18U and 16U player the club lists, by graduation year. ' + all.length + ' players.', 'Recruiting board') +
      sec('', '<div class="filt" id="filt"><div class="filt__g" data-k="yr"><button class="on" data-v="">All classes</button>' + Object.keys(yrs).sort().map(function (y) { return '<button data-v="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="filt__g" data-k="team"><button class="on" data-v="">All teams</button>' + TEAMS.filter(function (t) { return t.hs; }).map(function (t) { return '<button data-v="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
        '<div class="filt__g" data-k="pos"><button class="on" data-v="">Any position</button><button data-v="P">Pitchers</button><button data-v="C">Catchers</button><button data-v="IF">Infield</button><button data-v="OF">Outfield</button><button data-v="UC">Uncommitted</button></div></div>' +
        '<p class="rnote" id="pcount"></p><div class="pgrid" id="pgrid"></div>' +
        '<div class="samplebar"><div><h3>What a full recruiting page looks like</h3><p>Measurables, bio and video on one page a coach can open from a text.</p></div><a class="btn btn--navy" href="player.html?id=sample">Open the Sample Player</a></div>');
  };

  P.player = function () {
    var id = qs('id'), found = null;
    if (id === 'sample' || !id) {
      var s = D.samplePlayer;
      document.title = 'Sample Player | Foothill Gold Softball';
      return '<section class="ph ph--pl"><div class="wrap prof"><div class="face face--ini face--xl" aria-hidden="true"><span>SP</span></div><div>' + eyebrow('<a href="players.html">Players</a> / Recruiting page') + '<h1>' + s.name + ' ' + smp() + '</h1><p class="ph__sub">#' + s.num + ' · Class of ' + s.yr + ' · ' + s.pos + '</p><p class="prof__t">' + s.team + '</p></div></div>' + ridge('ridge--ph') + '</section>' +
        sec('', '<p class="smpnote">' + esc(s.about) + '</p><div class="meas">' + s.meas.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b>' + smp() + '</div>'; }).join('') + '</div>' +
          '<div class="prof__cols"><div><h2>About ' + smp() + '</h2><p>Three sport athlete. Team captain. Wants to study nursing. A real bio is written by the player in her own words.</p><h2>Video ' + smp() + '</h2><div class="vidph">A link to the player\'s skills video goes here. Nothing plays on this page.</div></div>' +
          '<div><h2>Coach contact</h2><p>College coaches reach the head coach and JD Stinson, the club\'s college liaison, from this box.</p><form class="form sample-form" data-done="Thanks, coach."><div class="fgrid">' + field('c_name', 'Your name') + field('c_school', 'College') + field('c_email', 'Email', 'email') + '</div><button class="btn btn--navy" type="submit">Ask about this player</button>' + formNote() + '</form></div></div>');
    }
    TEAMS.forEach(function (t) { t.roster.forEach(function (p) { if (p.id === id) found = [p, t]; }); });
    if (!found || !found[1].hs) return phead('Player not found', 'Try the players board.') + sec('', '<p><a class="btn btn--navy" href="players.html">Players board</a></p>');
    var p = found[0], t = found[1];
    document.title = p.name + ' | Foothill Gold Softball';
    var hc = t.coaches.filter(function (c) { return /Head Coach/.test(c.role); })[0];
    var facts = [['Team', '<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'], ['Class', esc(p.yr || '')], ['Number', p.num ? '#' + esc(p.num) : 'Not posted'], ['Position', esc(p.pos || 'Not posted')]];
    if (p.college) facts.push(['Committed', esc(p.college)]);
    return '<section class="ph ph--pl"><div class="wrap prof">' + face(p.img ? 'players/' + p.img : '', p.name, 'face--xl') + '<div>' + eyebrow('<a href="players.html">Players</a> / <a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>') + '<h1>' + esc(p.name) + '</h1><p class="ph__sub">' + (p.num ? '#' + esc(p.num) + ' · ' : '') + 'Class of ' + esc(p.yr) + (p.pos ? ' · ' + esc(p.pos) : '') + '</p>' + (p.college ? '<p class="prof__c">Committed to ' + esc(p.college) + '</p>' : '') + '</div></div>' + ridge('ridge--ph') + '</section>' +
      sec('', '<div class="prof__cols"><div><h2>Player details</h2><dl class="dl">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><p class="rnote">Name, number, class and position are as the club posts them. Measurables, bio and video are added by the family; see the <a href="player.html?id=sample">Sample Player</a> for the full layout.</p>' +
        (p.sr ? '<p><a class="btn btn--line2" href="' + esc(p.sr) + '" target="_blank" rel="noopener">SportsRecruits profile</a></p>' : '') + '</div>' +
        '<div><h2>For college coaches</h2><p>' + (hc && hc.name !== 'JD Stinson' ? 'Head coach: ' + esc(hc.name) + (hc.phone ? ', <a href="' + tel(hc.phone) + '">' + hc.phone + '</a>' : '') + '<br>' : '') + (hc && hc.name === 'JD Stinson' ? 'Head coach and college liaison' : 'College liaison') + ': JD Stinson, <a href="tel:5307486933">530-748-6933</a></p>' +
        '<form class="form sample-form" data-done="Thanks, coach."><div class="fgrid">' + field('c_name', 'Your name') + field('c_school', 'College') + field('c_email', 'Email', 'email') + '</div><button class="btn btn--navy" type="submit">Ask about ' + esc(p.name.split(' ')[0]) + '</button>' + formNote() + '</form></div></div>') +
      (t.sched.length ? sec('sec--cream', head('', 'Where to see her play', esc(t.name) + ' schedule, as posted by the club.') + '<div class="scheds">' + schedTable(t.sched[0]) + '</div>') : '');
  };

  P.commits = function () {
    var yrs = {}, cols = {};
    ALUMNI.forEach(function (a) { yrs[a.yr] = (yrs[a.yr] || 0) + 1; cols[a.college] = (cols[a.college] || 0) + 1; });
    var top = Object.keys(cols).sort(function (a, b) { return cols[b] - cols[a] || (a < b ? -1 : 1); }).slice(0, 8);
    return phead('College commitments', esc(C.family), 'Alumni') +
      sec('sec--facts', '<ul class="facts facts--3"><li><b>' + ALUMNI.length + '</b><span>players on the club\'s alumni board</span></li><li><b>' + Object.keys(cols).length + '</b><span>different colleges</span></li><li><b>2012</b><span>first class listed</span></li></ul><p class="facts__src">Counted from the club\'s own commitment cards. A player listed more than once after a transfer is shown once, at her latest school.</p>') +
      sec('', '<div class="topcol"><h2>Most common destinations</h2><ul>' + top.map(function (c) { return '<li><b>' + cols[c] + '</b>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="filt" id="cfilt"><div class="filt__g"><button class="on" data-v="">All classes</button>' + Object.keys(yrs).sort().reverse().map(function (y) { return '<button data-v="' + y + '">' + y + '</button>'; }).join('') + '</div></div>' +
        '<div class="fld fld--search"><label for="csearch">Search a player or college</label><input id="csearch" type="search" placeholder="Chico State"></div>' +
        '<p class="rnote" id="ccount"></p><div class="cgrid" id="cgrid"></div>');
  };

  P.schedule = function () {
    var withS = TEAMS.filter(function (t) { return t.sched.length; }), highs = TEAMS.filter(function (t) { return t.high.length; });
    return phead('Schedule and results', 'Tournament schedules as each team posts them, plus titles and top finishes.') +
      sec('', '<div class="filt" id="sfilt"><div class="filt__g">' + withS.map(function (t, i) { return '<button' + (i === 0 ? ' class="on"' : '') + ' data-v="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div></div><div id="sbody"></div><p class="rnote">Schedules are transcribed from the club\'s own schedule images and are subject to change. Teams not listed have not posted a current schedule.</p>') +
      sec('sec--cream', head('Results', 'Titles and top finishes', 'Highlights the club has posted on its team pages. Not a full record of every event.') + '<div class="res">' + highs.map(function (t) { return '<div class="res__t"><h3><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></h3><ul class="highs">' + t.high.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') +
      sec('', head('Where we play', 'Tournament circuits', 'From the club\'s tournament links page.') + '<ul class="circ">' + D.circuits.map(function (c) { return '<li><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></li>'; }).join('') + '</ul>');
  };

  P.tryouts = function () {
    var pre = qs('team');
    return phead('Tryouts and workouts', 'Most fall tryout dates have passed. Many teams still take private workouts on request. Find your team below, then sign up.') +
      sec('', '<div class="trys">' + TEAMS.map(function (t) {
        var hc = t.coaches.filter(function (c) { return /Head Coach/.test(c.role); })[0];
        return '<article class="try"><div class="try__h"><span>' + esc(t.age) + '</span><h3><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></h3></div><p>' + esc(t.tryout) + '</p>' + (t.flyNote ? '<p class="try__n">' + esc(t.flyNote) + '</p>' : '') + '<p class="try__c">' + (hc ? esc(hc.name) + (hc.phone ? ' · <a href="' + tel(hc.phone) + '">' + hc.phone + '</a>' : '') : '') + '</p><div class="try__a"><a class="btn btn--navy btn--sm" href="#signup" data-pick="' + t.id + '">Sign up</a>' + (SZ.F[t.id] ? '<button class="btn btn--line2 btn--sm" type="button" data-full="img/flyers/' + t.id + '.webp">Club flyer</button>' : '') + '</div></article>';
      }).join('') + '</div>') +
      sec('sec--cream', head('Sign up', 'Request a tryout or private workout', 'The club asks every player to complete a tryout and guest player waiver before stepping on the field. This form does both in one step.') +
        '<form class="form form--card sample-form" id="tryForm" data-done="You are on the list."><div class="fgrid">' +
        '<div class="fld"><label for="t_team">Team</label><select id="t_team" name="t_team">' + TEAMS.map(function (t) { return '<option value="' + t.id + '"' + (pre === t.id ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
        field('t_player', 'Player name', 'text', 'required') + field('t_birth', 'Birth year or grad year') + field('t_pos', 'Positions') + field('t_current', 'Current team') +
        field('t_parent', 'Parent or guardian', 'text', 'required') + field('t_phone', 'Mobile phone', 'tel') + field('t_email', 'Email', 'email') + '</div>' +
        '<label class="chk"><input type="checkbox" required><span>I am the parent or guardian and I accept the tryout and guest player waiver.</span></label>' +
        '<button class="btn btn--navy" type="submit">Send request</button>' + formNote() + '</form>', 'signup');
  };

  P.register = function () {
    return phead('Register', 'Spring 2027 is the program open on the club\'s registration page. Parents enroll players; coaches, assistant coaches and managers register as volunteers.') +
      sec('', '<div class="regwrap"><form class="form form--card sample-form" id="regForm" data-done="Registration received.">' +
        '<div class="step"><b>1</b><span>Who is registering?</span></div><div class="seg" role="radiogroup" aria-label="Who is registering"><label><input type="radio" name="r_kind" value="player" checked><span>Player</span></label><label><input type="radio" name="r_kind" value="vol"><span>Coach or manager</span></label></div>' +
        '<div class="step"><b>2</b><span>Team</span></div><div class="fld"><label for="r_team">Team for Spring 2027</label><select id="r_team" name="r_team">' + TEAMS.map(function (t) { return '<option>' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="step"><b>3</b><span>Player and family</span></div><div class="fgrid">' + field('r_player', 'Player name (or volunteer name)', 'text', 'required') + field('r_dob', 'Date of birth', 'date') + field('r_jersey', 'Jersey number requested') + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_parent', 'Parent or guardian', 'text', 'required') + field('r_phone', 'Mobile phone', 'tel') + field('r_email', 'Email', 'email') + '</div>' +
        '<div class="step"><b>4</b><span>Agreements</span></div><label class="chk"><input type="checkbox" required><span>I have read the Gold team and coach waiver.</span></label><label class="chk"><input type="checkbox"><span>Text me schedule changes for this team.</span></label>' +
        '<div class="regtot"><span>Club fee ' + smp('Sample amount, the club does not post fees') + '</span><b>$150</b></div>' +
        '<button class="btn btn--navy" type="submit">Submit registration</button><p class="form__note">Sample form. No payment is taken on this page and nothing is sent or saved.</p></form>' +
        '<aside class="regside"><h3>Good to know</h3><ul><li>Registration on the club\'s current site runs through TeamSideline and lists one program: Spring 2027.</li><li>Team fees, uniforms and tournament costs are set by each team. Ask your head coach.</li><li>Uniforms and spirit wear come from the club store run by Robinson Custom Designs.</li></ul><p><a class="btn btn--line2" href="' + C.store + '" target="_blank" rel="noopener">Team store</a></p><h3>Younger or newer players</h3><p>Foothill Girls Softball League is the club\'s rec program.</p><p><a class="btn btn--line2" href="' + C.rec + '" target="_blank" rel="noopener">FGSL rec league</a></p></aside></div>');
  };

  P.lessons = function () {
    return phead('Private lessons', 'Seven instructors work with Foothill Gold players: pitching, hitting, slapping, defense and the mental side. Pick an instructor and request a time.', 'Training') +
      sec('', '<div class="ins">' + D.instructors.map(function (n) {
        return '<article class="ins__c" id="' + n.id + '">' + face(n.img, n.name) + '<div class="ins__b"><p class="ins__f">' + esc(n.focus) + '</p><h3>' + esc(n.name) + '</h3><p class="ins__t">' + esc(n.tag) + '</p>' + n.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
          (n.past && n.past.length ? '<ul class="ins__past">' + n.past.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
          (n.prices ? '<ul class="ins__pr">' + n.prices.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>$' + x[1] + ' ' + x[2] + '</b></li>'; }).join('') + '</ul>' : '') +
          '<div class="ins__a"><a class="btn btn--navy btn--sm" href="#book" data-ins="' + n.id + '">Request a lesson</a>' + (n.phone ? '<a class="btn btn--line2 btn--sm" href="' + tel(n.phone) + '">' + n.phone + '</a>' : '') + (n.link ? '<a class="btn btn--line2 btn--sm" href="' + n.link[1] + '" target="_blank" rel="noopener">' + n.link[0] + '</a>' : '') + '</div></div></article>';
      }).join('') + '</div>') +
      sec('sec--cream', head('Book', 'Request a lesson', 'Pick the instructor, the lesson and how many. You see the total before you send.') +
        '<form class="form form--card sample-form" id="lessonForm" data-done="Lesson request sent.">' +
        '<div class="step"><b>1</b><span>Instructor</span></div><div class="seg seg--wrap" role="radiogroup" aria-label="Instructor">' + D.instructors.map(function (n, i) { return '<label><input type="radio" name="l_ins" value="' + n.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(n.name.replace(/ "Curly"/, '')) + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Lesson</span></div><div class="opts" id="l_opts"></div>' +
        '<div class="step"><b>3</b><span>How many</span></div><div class="qty"><button type="button" id="l_minus" aria-label="Fewer">-</button><output id="l_qty">1</output><button type="button" id="l_plus" aria-label="More">+</button><span id="l_unit">lesson</span></div>' +
        '<div class="step"><b>4</b><span>Player and parent</span></div><div class="fgrid">' + field('l_player', 'Player name', 'text', 'required') + select('l_age', 'Age group', ['10U', '12U', '14U', '16U', '18U']) + field('l_parent', 'Parent or guardian', 'text', 'required') + field('l_phone', 'Mobile phone', 'tel') + field('l_email', 'Email', 'email') + field('l_when', 'Days and times that work') + '</div>' +
        '<div class="regtot"><span id="l_sum">Total</span><b id="l_total">$0</b></div><button class="btn btn--navy" type="submit">Send request</button><p class="form__note">Sample form. No payment is taken and nothing is sent. The instructor confirms the time and collects payment directly.</p></form>', 'book') +
      sec('sec--navy', '<div class="cta"><div><h2>Ron Engle K Club Academy</h2><p>"We are happy to announce our partnership with Ron Engle K Club Academy."</p></div><a class="btn btn--gold" href="facility.html">Fields and training</a></div>');
  };

  P.coaches = function () {
    return phead('Coaches', 'Head coaches, assistants and managers for all ' + TEAMS.length + ' teams, as listed on each team\'s contacts page.') +
      TEAMS.map(function (t, i) { return sec(i % 2 ? 'sec--cream' : '', '<div class="chead"><h2>' + esc(t.name) + '</h2><a href="team.html?id=' + t.id + '">Team page</a></div><div class="kgrid">' + t.coaches.map(function (c) { return coachCard(c); }).join('') + '</div>'); }).join('');
  };

  P.about = function () {
    return phead('About Foothill Gold', 'A competitive, family oriented travel softball club in the Sierra foothills east of Sacramento.') +
      sec('', '<blockquote class="mission"><p>' + esc(C.mission) + '</p><footer>' + esc(C.missionBy) + ', President</footer></blockquote>') +
      sec('sec--cream', '<div class="split"><div>' + pic('172c74', '', '18G Stinson team and coaches') + '</div><div>' + eyebrow('The Gold family') + '<h2>Fourteen teams, one club</h2><p>' + esc(C.mentoring) + '</p><p>Teams are based across the foothills and the Sacramento area: El Dorado Hills, Folsom, Rocklin, Orangevale and Citrus Heights.</p><p><a class="btn btn--navy" href="teams.html">See the teams</a></p></div></div>') +
      sec('sec--navy', head('Why Foothill Gold', 'A pathway to 18 Gold and to college') + '<div class="why">' + D.why.map(function (w, i) { return '<div class="why__i"><span>0' + (i + 1) + '</span><h3>' + w[0] + '</h3><p>' + esc(w[1]) + '</p></div>'; }).join('') + '</div><p class="why__src">In the club\'s own words, from its 18U page.</p>') +
      sec('', head('Board', 'League contacts') + '<div class="kgrid">' + D.board.map(function (b) { return coachCard({ name: b.name, role: b.role, phone: b.phone, img: b.img || '' }); }).join('') + '</div>') +
      sec('sec--cream', head('Honors', 'Gold Coach of the Year') + '<ol class="coy">' + D.coachOfYear.map(function (c) { return '<li><b>' + c[0] + '</b><span>' + esc(c[1]) + (c[2] ? '<em>' + esc(c[2]) + '</em>' : '') + '</span></li>'; }).join('') + '</ol>', 'coy') +
      sponsors();
  };

  P.facility = function () {
    return phead('Fields and training', 'Foothill Gold teams practice and hold workouts at parks and high school fields from El Dorado Hills to Folsom and Citrus Heights.') +
      sec('', head('Fields', 'Where teams practice and try out', 'Taken from the teams\' own workout and tryout flyers.') + '<ul class="flds">' + D.fields.map(function (f) { return '<li><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p><span>' + esc(f[2]) + '</span><a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f[0].replace(/ \(.*\)|, varsity field/g, '') + ' ' + f[1]) + '" target="_blank" rel="noopener">Map</a></li>'; }).join('') + '</ul>') +
      sec('sec--cream', '<div class="split"><div class="kc"><img src="img/sponsors/kclub.webp" alt="Ron Engle K Club Academy" loading="lazy"></div><div>' + eyebrow('Training partner') + '<h2>Ron Engle K Club Academy</h2><p>"We are happy to announce our partnership with Ron Engle K Club Academy."</p><p>Ron Engle has been a private pitching instructor since 2003 and has owned the K Club since 2010.</p><p><a class="btn btn--navy" href="lessons.html#engle">Lessons with Ron</a> <a class="btn btn--line2" href="https://kclubacademy.com/" target="_blank" rel="noopener">K Club Academy site</a></p></div></div>') +
      sec('', head('Lessons', 'Seven private instructors') + '<div class="mini">' + D.instructors.map(function (n) { return '<a href="lessons.html#' + n.id + '"><b>' + esc(n.name) + '</b><span>' + esc(n.focus) + '</span></a>'; }).join('') + '</div>');
  };

  P.photos = function () {
    var caps = { '4233da': '14U Montoya, PGF Nationals 2026', '2953b9': 'Legacy Freedom Rings, 12U champions', '27e4a8': '2025 Triple Crown 12U World Series', '1ba3b5': 'AST Battle for the Bats, 1st place', '1ba3b6': 'PGF Swing into Spring, 2nd place', '29dbd7': '16U Agcaoili, AST Silver Champs' };
    var groups = TEAMS.filter(function (t) { return t.photos.length; });
    return phead('Photos', 'Team photos from the club\'s own team pages. Tap any photo to open it full size.') +
      sec('', '<div class="filt" id="gfilt"><div class="filt__g"><button class="on" data-v="">All teams</button>' + groups.map(function (t) { return '<button data-v="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div></div>' +
        groups.map(function (t) { return '<div class="ggroup" data-team="' + t.id + '"><h2 class="agehd"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></h2><div class="gal">' + t.photos.map(function (id) { return '<figure>' + pic(id, 'gal__p', t.name + ' photo') + (caps[id] ? '<figcaption>' + caps[id] + '</figcaption>' : '') + '</figure>'; }).join('') + '</div></div>'; }).join(''));
  };

  P.news = function () {
    return phead('News', 'Club announcements, results and recruiting news.') +
      sec('', '<div class="news">' + D.news.map(function (n) {
        return '<article class="news__i" id="' + n.id + '">' + (n.img ? '<div class="pic news__p" style="aspect-ratio:' + n.w + '/' + n.h + '" data-full="img/' + n.img + '.webp" tabindex="0" role="button" aria-label="Open image"><img src="img/' + n.img + '.webp" alt="" loading="lazy"></div>' : '') + '<div class="news__b"><p class="news__tag">' + n.tag + '</p><h2>' + esc(n.title) + '</h2>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<p><a class="more" href="' + n.link[1] + '"' + (/^http/.test(n.link[1]) ? ' target="_blank" rel="noopener"' : '') + '>' + n.link[0] + '</a></p></div></article>';
      }).join('') + '</div>');
  };

  P.contact = function () {
    return phead('Contact', 'Questions about a team, tryouts or the club? Start here.') +
      sec('', '<div class="split split--top"><div><h2>Reach the club</h2><dl class="dl"><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Phone</dt><dd><a href="' + tel(C.contactPhone) + '">' + C.contactPhone + '</a><br>' + C.contactName + ', ' + C.contactRole + '</dd></div><div><dt>Mail</dt><dd>' + C.mail + '</dd></div><div><dt>Follow</dt><dd><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook (18G)</a> · <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram (18G)</a></dd></div></dl>' +
        '<h2>Board</h2><ul class="blist">' + D.board.map(function (b) { return '<li><b>' + esc(b.name) + '</b><span>' + esc(b.role) + '</span><a href="' + tel(b.phone) + '">' + b.phone + '</a></li>'; }).join('') + '</ul></div>' +
        '<form class="form form--card sample-form" data-done="Message received."><h2>Send a message</h2><div class="fgrid">' + field('m_name', 'Your name', 'text', 'required') + field('m_email', 'Email', 'email') + field('m_phone', 'Phone', 'tel') + select('m_about', 'About', ['A team or tryout', 'Registration', 'Private lessons', 'Sponsoring the club', 'Something else']) + '</div><div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="5"></textarea></div><button class="btn btn--navy" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--cream', head('Head coaches', 'Go straight to a team') + '<ul class="hcl">' + TEAMS.map(function (t) { var hc = t.coaches.filter(function (c) { return /Head Coach/.test(c.role); })[0]; return '<li><a href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b></a><span>' + (hc ? esc(hc.name) : '') + '</span>' + (hc && hc.phone ? '<a href="' + tel(hc.phone) + '">' + hc.phone + '</a>' : '<i></i>') + '</li>'; }).join('') + '</ul>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbx" aria-label="Close">Close</button><img id="lbimg" alt=""></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('noscroll', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg');
  function openLb(src) { lbimg.src = src; lb.hidden = false; document.body.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbimg.removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-full]');
    if (el && !el.closest('a')) { e.preventDefault(); openLb(el.getAttribute('data-full')); return; }
    if (e.target === lb || e.target.id === 'lbx' || e.target === lbimg) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('.pic[data-full]')) { e.preventDefault(); openLb(document.activeElement.getAttribute('data-full')); } });

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var extra = f.id === 'lessonForm' ? 'Request: ' + document.getElementById('l_sum').textContent + ', ' + document.getElementById('l_total').textContent + '.' : 'On the real site this would go to the club and you would get a text or email back.';
      f.innerHTML = done(f.getAttribute('data-done') || 'Thank you.', extra);
      f.scrollIntoView({ block: 'center' });
    });
  });

  /* filters helper */
  function segs(root, cb) {
    Array.prototype.forEach.call(root.querySelectorAll('.filt__g'), function (g) {
      g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(g.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); cb(); });
    });
  }
  function val(g) { var b = g.querySelector('button.on'); return b ? b.getAttribute('data-v') : ''; }

  if (page === 'players') {
    var filt = document.getElementById('filt'), grid = document.getElementById('pgrid'), all = hsPlayers();
    var drawP = function () {
      var f = {}; Array.prototype.forEach.call(filt.querySelectorAll('.filt__g'), function (g) { f[g.getAttribute('data-k')] = val(g); });
      var list = all.filter(function (x) {
        var p = x[0], pos = ' ' + (p.pos || '').replace(/\//g, ' ') + ' ';
        if (f.yr && p.yr !== f.yr) return false; if (f.team && x[1].id !== f.team) return false;
        if (f.pos === 'P') return /\b(P|RHP|LHP)\b/.test(pos); if (f.pos === 'C') return /\bC\b/.test(pos);
        if (f.pos === 'IF') return /\b(1B|2B|3B|SS|MI|IF)\b/.test(pos); if (f.pos === 'OF') return /\b(OF|CF)\b/.test(pos);
        if (f.pos === 'UC') return !p.college; return true;
      });
      grid.innerHTML = list.map(function (x) { return playerCard(x[0], x[1]); }).join('') || '<p class="rnote">No players match.</p>';
      document.getElementById('pcount').textContent = list.length + ' players shown';
    };
    segs(filt, drawP); drawP();
  }
  if (page === 'commits') {
    var cf = document.getElementById('cfilt'), cg = document.getElementById('cgrid'), cs = document.getElementById('csearch');
    var drawC = function () {
      var y = val(cf.querySelector('.filt__g')), q = cs.value.trim().toLowerCase();
      var list = ALUMNI.filter(function (a) { return (!y || a.yr === y) && (!q || (a.name + ' ' + a.college).toLowerCase().indexOf(q) > -1); });
      cg.innerHTML = list.map(commitCard).join('') || '<p class="rnote">No matches.</p>';
      document.getElementById('ccount').textContent = list.length + ' players shown';
    };
    segs(cf, drawC); cs.addEventListener('input', drawC); drawC();
  }
  if (page === 'schedule') {
    var sf = document.getElementById('sfilt'), sb = document.getElementById('sbody');
    var drawS = function () { var t = team(val(sf.querySelector('.filt__g'))); sb.innerHTML = '<div class="scheds">' + t.sched.map(schedTable).join('') + '</div><p><a class="more" href="team.html?id=' + t.id + '">' + esc(t.name) + ' team page</a></p>'; };
    segs(sf, drawS); drawS();
  }
  if (page === 'photos') {
    var gf = document.getElementById('gfilt');
    segs(gf, function () { var v = val(gf.querySelector('.filt__g')); Array.prototype.forEach.call(document.querySelectorAll('.ggroup'), function (g) { g.hidden = !!v && g.getAttribute('data-team') !== v; }); });
  }
  if (page === 'tryouts') {
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { var s = document.getElementById('t_team'); if (s) s.value = b.getAttribute('data-pick'); } });
  }
  if (page === 'lessons') {
    var lf = document.getElementById('lessonForm'), qty = 1;
    var drawL = function (keep) {
      var id = lf.querySelector('input[name=l_ins]:checked').value, n = D.instructors.filter(function (x) { return x.id === id; })[0];
      var pr = n.prices || D.samplePrices, box = document.getElementById('l_opts'), cur = keep ? +(lf.querySelector('input[name=l_opt]:checked') || { value: 0 }).value : 0;
      if (!keep) box.innerHTML = pr.map(function (p, i) { return '<label class="opt"><input type="radio" name="l_opt" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(p[0]) + '</b><i>$' + p[1] + ' ' + p[2] + (n.prices ? '' : ' ' + smp('Sample price')) + '</i></span></label>'; }).join('');
      var p = pr[cur] || pr[0], grp = /per athlete/.test(p[2]);
      document.getElementById('l_unit').textContent = grp ? (qty === 1 ? 'athlete' : 'athletes') : (qty === 1 ? 'lesson' : 'lessons');
      document.getElementById('l_qty').textContent = qty;
      document.getElementById('l_sum').innerHTML = esc(n.name.replace(/ "Curly"/, '')) + ', ' + esc(p[0].toLowerCase()) + ' x ' + qty + (n.prices ? '' : ' ' + smp('Sample price'));
      document.getElementById('l_total').textContent = '$' + (p[1] * qty);
    };
    lf.addEventListener('change', function (e) { if (e.target.name === 'l_ins') { qty = 1; drawL(false); } else if (e.target.name === 'l_opt') drawL(true); });
    document.getElementById('l_minus').addEventListener('click', function () { qty = Math.max(1, qty - 1); drawL(true); });
    document.getElementById('l_plus').addEventListener('click', function () { qty = Math.min(10, qty + 1); drawL(true); });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-ins]'); if (b) { var r = lf.querySelector('input[name=l_ins][value=' + b.getAttribute('data-ins') + ']'); if (r) { r.checked = true; qty = 1; drawL(false); } } });
    drawL(false);
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 60);
})();
