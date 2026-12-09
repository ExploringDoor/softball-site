/* Scorpions Baseball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SCORP, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var KEY = 'scorp_';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function sget(k) { try { return JSON.parse(localStorage.getItem(KEY + k)); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function star() { return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.6l3.1 6.9 7.5.8-5.6 5 1.6 7.4L12 17.9l-6.6 3.8L7 14.3l-5.6-5 7.5-.8z"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + star() + '<span>' + t + '</span></p>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function loc(id) { return D.locations.filter(function (l) { return l.id === id; })[0]; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function gphoto(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0] || [id, 800, 600]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function slash() { return '<div class="slash" aria-hidden="true"><i></i><i></i><i></i></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['camps.html', 'Camps']];
  var MORE = [['about.html', 'About the club'], ['facility.html', 'Facilities'], ['photos.html', 'Photos'], ['news.html', 'News'], ['questions.html', 'Questions'], ['register.html', 'Register'], ['card.html', 'Player card maker'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Scorpions Baseball home"><img src="img/logo.png" alt="Scorpions Baseball" width="865" height="428"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Wade: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return slash() + '<footer class="ft"><div class="wrap ft__grid">' +
      '<div><img class="ft__logo" src="img/logo.png" alt="Scorpions Baseball" width="865" height="428" loading="lazy"><p>' + C.tagline + '</p></div>' +
      '<div><h3>Club</h3>' + NAV.concat([['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div><h3>More</h3>' + MORE.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div><h3>Reach us</h3><a href="' + tel(C.phone) + '">' + C.phone + ' (Wade)</a><a href="mailto:' + C.email + '">' + C.email + '</a><p>Spring, Katy and Bryan / College Station, Texas</p></div>' +
      '</div><p class="ft__note">Sample site built for Scorpions Baseball by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Scorpions Baseball') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + slash();
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }

  function teamCard(t) {
    var l = loc(t.loc), g = gphoto(t.photo);
    return '<a class="tcard" href="team.html?t=' + t.id + '"><div class="pic" style="aspect-ratio:3/2"><img src="img/photos/t/' + g[0] + '.webp" alt="" loading="lazy"></div><div class="tcard__b"><span class="tcard__g">' + t.group + '</span><h3>' + t.name + '</h3><p>' + l.name + '</p><span class="tcard__go">Team page</span></div></a>';
  }
  function tryoutBlock(t) {
    return '<div class="try"><div class="try__h">' + tile(t.date) + '<div><h3>' + t.title + '</h3><p>' + t.where + '</p></div></div><ul class="try__rows">' + t.rows.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul>' + (t.note ? '<p class="try__note">' + t.note + '</p>' : '') + '</div>';
  }
  function commitCard(c) { return '<a class="cmt" href="img/commits/' + c[0] + '.webp" data-full="img/commits/' + c[0] + '.webp" aria-label="' + esc(c[1] + ', ' + c[2] + '. Open the club\'s graphic') + '"><div class="pic cmt__f" style="aspect-ratio:1/1"><img src="img/faces/' + c[0] + '.webp" alt="' + esc(c[1]) + '" loading="lazy" width="360" height="360"></div><div class="cmt__b"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span><i>' + (c[3] ? esc(c[3]) + ', ' : '') + 'Class of ' + c[4] + '</i></div></a>'; }
  function staffCard(s) {
    var img = s.id ? '<img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 12%') + '">' : '<span class="mono">' + s.name.split(' ').map(function (w) { return w[0]; }).join('') + '</span>';
    return '<article class="stf" id="' + s.name.toLowerCase().replace(/[^a-z]+/g, '-') + '"><div class="pic stf__p" style="aspect-ratio:4/5">' + img + '</div><div class="stf__b"><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p>' + (s.spec ? '<p class="stf__s">' + esc(s.spec) + '</p>' : '') + '<p class="stf__bio">' + esc(s.bio) + '</p>' + (s.book ? '<a class="lnk" href="' + s.book + '" target="_blank" rel="noopener">Book a lesson with ' + esc(s.name.split(' ')[0]) + '</a>' : '') + '</div></article>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + eyebrow('2027 Spring / Summer') + '<h2>Open tryouts start December 5</h2><p>Or register for a priority evaluation and the club reaches out within 72 hours to set up a workout.</p></div><div class="cta__btns"><a class="btn btn--white" href="tryouts.html">Tryout times and sign-up</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text Wade ' + C.phone + '</a></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var top = D.commits.slice(0, 10);
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="hero__txt"><img class="hero__logo" src="img/logo.png" alt="Scorpions Baseball" width="865" height="428">' +
      '<p class="hero__where">Spring &middot; Katy &middot; Bryan / College Station</p>' +
      '<h1>Developing champions on and off the field</h1>' +
      '<p class="hero__sub">Select baseball for 6U through high school showcase. 2027 tryouts are open now.</p>' +
      '<div class="hero__btns"><a class="btn btn--red" href="tryouts.html">2027 tryouts</a><a class="btn btn--line" href="teams.html">See every team</a></div></div>' +
      pic('img/photos/7006867.webp', 800, 548, '15U PG South Fall World Series champions', 'hero__main') +
      '<div class="hero__two">' + pic('img/photos/7006946.webp', 800, 533, 'Scorpions celebrate at home plate') + pic('img/photos/7006948.webp', 800, 557, 'Scorpions families in Cooperstown') + '</div>' +
      '</div></section>' + slash() +

      sec('sec--tight', '<div class="hd2">' + eyebrow('2027 season') + '<h2>Open tryouts start Saturday</h2><a class="lnk" href="tryouts.html">All tryout details</a></div><div class="trygrid">' + D.tryouts.map(tryoutBlock).join('') + '</div><p class="fine">Private tryout or facility tour: text Wade at <a href="' + sms(C.phone) + '">' + C.phone + '</a>. Brazos Valley: text <a href="' + sms(C.bvPhone) + '">' + C.bvPhone + '</a>.</p>') +

      sec('sec--bone', '<div class="hd2">' + eyebrow('No password') + '<h2>Every team has its own page</h2><p>Parents and college coaches can open any Scorpions team, see who coaches it, where it trains and who is on the roster.</p></div><div class="tgrid tgrid--home">' + D.teams.slice(0, 10).map(teamCard).join('') + '</div><p class="center"><a class="btn btn--dark" href="teams.html">Every age group, three locations</a></p>') +

      sec('', '<div class="hd2">' + eyebrow('Recruiting') + '<h2>' + D.commits.length + ' college commitments on the board</h2><p>Stanford, Oregon, Arizona, Oklahoma State, Rice, Johns Hopkins and more, classes of 2023 to 2027.</p><a class="lnk" href="commits.html">See all ' + D.commits.length + '</a></div><div class="ribbon" tabindex="0" aria-label="Recent commits, swipe sideways">' + top.map(commitCard).join('') + '</div>') +

      sec('sec--coal', '<div class="split"><div>' + eyebrow('For college coaches') + '<h2>Find a Scorpion in two taps</h2><p>A players board sorted by class and position, and a recruiting page for every high school player: measurables, schedule, coach contact and a card he can post.</p><div class="row"><a class="btn btn--red" href="players.html">Open the players board</a><a class="btn btn--line" href="player.html">See a sample player page</a></div></div><a class="pcard" href="player.html"><div class="pcard__top"><span class="pcard__num">7</span><span class="pcard__yr">Class of 2028</span></div><div class="pcard__mono">SP</div><h3>Sample Player</h3><p>SS / RHP &middot; Showcase 2028</p>' + smp('Sample player') + '</a></div>') +

      sec('sec--bone', '<div class="hd2">' + eyebrow('Staff') + '<h2>Coached by people who played there</h2><p>Former pros, college players and coaches, with lessons you can book online.</p><a class="lnk" href="coaches.html">All ' + D.staff.length + ' coaches</a></div><div class="sgrid">' + D.staff.slice(0, 4).map(function (s) { return '<a class="smini" href="coaches.html#' + s.name.toLowerCase().replace(/[^a-z]+/g, '-') + '"><div class="pic" style="aspect-ratio:4/5"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 12%') + '"></div><b>' + s.name + '</b><span>' + s.role.split('.')[0] + '</span></a>'; }).join('') + '</div>') +

      sec('', '<div class="hd2">' + eyebrow('Three locations') + '<h2>Where we train</h2></div><div class="lgrid">' + D.locations.map(function (l) { return '<div class="lcard"><h3>' + l.name + '</h3><b>' + l.place + '</b><p>' + l.addr + '</p><p>' + l.note + '</p></div>'; }).join('') + '</div><div class="pair">' + pic('img/facility/6431483.webp', 900, 626, 'Scorpions Training Facility in Spring') + pic('img/facility/7006866.webp', 800, 571, 'Scorpions Ranch in Katy') + '</div><p class="center"><a class="btn btn--line" href="facility.html">See the facilities</a></p>') +

      sec('sec--bone', '<div class="hd2">' + eyebrow('Scorpions family') + '<h2>From the club gallery</h2><a class="lnk" href="photos.html">All ' + D.gallery.length + ' photos</a></div><div class="ribbon ribbon--ph" tabindex="0" aria-label="Photos, swipe sideways">' + ['7006964', '7006970', '7006865', '7006966', '7006967', '7006862', '7006917', '7006965'].map(function (id) { var g = gphoto(id); return '<div class="pic" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + id + '.webp" alt="Scorpions team photo" loading="lazy"></div>'; }).join('') + '</div>' +
        '<div class="spons"><p>Thank you to all of our Scholarship Foundation partners</p><img src="img/gfx/6214623.webp" alt="Scorpions Scholarship Foundation partners" loading="lazy" width="722" height="186"></div>') +
      tryCta();
  };

  P.teams = function () {
    return hero('Teams', 'A page for every age group at all three locations. Open to everyone, no password.', '2027 Spring / Summer') +
      D.locations.map(function (l, i) {
        var ts = D.teams.filter(function (t) { return t.loc === l.id; });
        return sec(i % 2 ? 'sec--bone' : '', '<div class="hd2">' + eyebrow(l.place) + '<h2>' + l.name + '</h2><p>' + l.note + '</p></div><div class="tgrid">' + ts.map(teamCard).join('') + '</div>', l.id);
      }).join('') +
      sec('sec--coal', '<p class="fine fine--box">' + smp('About this page') + ' The age groups and locations come from the club\'s posted 2027 tryout schedule. Team names, head coaches and rosters sit behind a password on the club\'s current site, so each team page here is set up and waiting for them. Photos are from the club\'s public gallery and may show a different age group.</p>') + tryCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], l = loc(t.loc), g = gphoto(t.photo), hs = /High School/.test(t.group), bv = t.loc === 'bv';
    document.title = 'Scorpions ' + t.name + ' | Scorpions Baseball';
    var facts = [['Age group', t.name], ['Program', t.group], ['Location', l.name], ['Training home', l.place + (l.addr ? ', ' + l.addr : '')], ['Head coach', '<em class="open">Ready for the club to add</em>'], ['2027 tryout', t.tryout]];
    return hero('Scorpions ' + t.name, t.group + ' &middot; ' + l.name, '<a href="teams.html">Teams</a>') +
      sec('', '<div class="split split--top"><div>' + pic('img/photos/' + g[0] + '.webp', g[1], g[2], 'Scorpions team photo from the club gallery', '', 'img/photos/' + g[0] + '.webp') + '<p class="cap">From the club gallery. The team\'s own photo goes here.</p></div><div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><div class="row"><a class="btn btn--red" href="tryouts.html?t=' + t.id + '">Sign up for the tryout</a><a class="btn btn--line" href="' + sms(bv ? C.bvPhone : C.phone) + '">Text ' + (bv ? C.bvPhone : 'Wade') + '</a></div></div></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Roster') + '<h2>Roster</h2><p>The current roster is behind a password on the club\'s site, so no player names were copied. One sample row shows the layout.</p></div>' +
        '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>' + (hs ? 'Class' : 'B/T') + '</th>' + (hs ? '<th>High school</th><th></th>' : '') + '</tr></thead><tbody><tr><td>7</td><td><b>Sample Player</b> ' + smp() + '</td><td>SS / RHP</td><td>' + (hs ? (t.grad || 2028) : 'R/R') + '</td>' + (hs ? '<td>Sample High School</td><td><a class="lnk" href="player.html">Recruiting page</a></td>' : '') + '</tr></tbody></table></div>' +
        (hs ? '<p class="fine">Every high school player gets a recruiting page and a player card a college coach can open from this table.</p>' : '')) +
      sec('', '<div class="split split--top"><div>' + eyebrow('Membership') + '<h2>What every ' + (bv ? 'Brazos Valley' : 'Scorpions') + ' player gets</h2><ul class="ticks">' + (bv ? D.bvGets : D.memberGets).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div>' +
        (hs ? eyebrow('2027 Showcase program') + '<h2>Events to look forward to</h2><ul class="ticks">' + D.hsEvents.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Plus: ' + D.hsPlus.join(', ').toLowerCase() + '.</p>' :
          eyebrow('Schedule') + '<h2>Games and tournaments</h2><p>Once the season is set, this team\'s tournaments list here with dates, fields and maps.</p><a class="lnk" href="schedule.html">See how the schedule looks</a>') + '</div></div>') + tryCta();
  };

  P.players = function () {
    var yrs = [2027, 2028, 2029];
    return hero('Players board', 'For college coaches. High school Scorpions by class.', 'Recruiting') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All classes</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="board" id="board">' + D.board.map(function (p) {
          var open = !p.status;
          return '<' + (p.sample ? 'a href="player.html"' : 'div') + ' class="brow" data-y="' + p.grad + '" data-open="' + open + '"><span class="brow__yr">' + p.grad + '</span><div class="brow__who"><b>' + esc(p.name) + '</b>' + (p.sample ? ' ' + smp() : '') + '<span>' + esc(p.pos || '') + (p.note ? (p.pos ? ' &middot; ' : '') + esc(p.note) : '') + '</span></div>' + (open ? (p.sample ? '<span class="brow__st">Uncommitted</span>' : '') : '<span class="brow__st is-c">Committed: ' + esc(p.status) + '</span>') + (p.sample ? '<span class="brow__go">Open recruiting page</span>' : '') + '</' + (p.sample ? 'a' : 'div') + '>';
        }).join('') + '</div>' +
        '<p class="fine fine--box">The nine named players are high school Scorpions shown on the club\'s public graphics (All-Texas Top 50, Perfect Game Texas Region teams and commitment posts). Class, position, ranking and college are quoted from those graphics and nothing else is added. On the finished site every high school player is listed, each with a recruiting page like the sample.</p>') +
      sec('sec--coal', '<div class="split"><div>' + eyebrow('Coaches') + '<h2>Talk to our recruiting staff</h2><p>Andrew Huskey, Recruiting Coordinator, and Jason Washburn, High School Recruiting Advisor, work with every player and family.</p><div class="row"><a class="btn btn--red" href="mailto:' + C.email + '">' + C.email + '</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div><div>' + pic('img/gfx/7167755.webp', 900, 691, 'All-Texas: six Scorpions in the 2025 Best of PG/PBR Top 50', '', 'img/gfx/7167755.webp') + '</div></div>');
  };

  P.player = function () {
    var p = D.samplePlayer;
    return '<section class="ph ph--pl"><div class="wrap pl"><div class="pl__mono"><span>' + p.num + '</span><em>SP</em></div><div>' + eyebrow('<a href="players.html">Players board</a>') + '<h1>' + p.name + '</h1><p class="ph__sub">Class of ' + p.grad + ' &middot; ' + p.pos + ' &middot; Scorpions ' + p.team + '</p><p>' + smp('Sample player: every detail on this page is made up to show the layout') + '</p><div class="row"><a class="btn btn--red" href="#interest">I coach college baseball</a><a class="btn btn--line" href="card.html">Make his player card</a><button class="btn btn--line" id="copy">Copy link</button></div></div></div></section>' + slash() +
      sec('', '<div class="split split--top"><div>' + eyebrow('Measurables') + '<h2>The numbers ' + smp() + '</h2><div class="meas">' + p.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><dl class="facts"><div><dt>Bats / Throws</dt><dd>' + p.bats + ' / ' + p.throws + '</dd></div><div><dt>Height / Weight</dt><dd>' + p.ht + ', ' + p.wt + ' lb</dd></div><div><dt>High school</dt><dd>' + p.school + '</dd></div><div><dt>Team</dt><dd><a href="team.html?t=hs-2028">Scorpions ' + p.team + '</a></dd></div></dl></div><div>' + eyebrow('About') + '<h2>In his words ' + smp() + '</h2><p>' + p.about + '</p><h3 class="h3">Where to watch him</h3><ul class="ticks">' + D.hsEvents.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">These are the events the club lists for its 2027 Showcase program. Dates and fields fill in as they are set.</p></div></div>') +
      sec('sec--coal', '<div class="split split--top"><div>' + eyebrow('Coach contact') + '<h2>Ask about this player</h2><p>Your note goes to the Scorpions recruiting staff, not to the player.</p><ul class="who"><li><b>Andrew Huskey</b><span>Recruiting Coordinator</span></li><li><b>Jason Washburn</b><span>High School Recruiting Advisor</span></li><li><b>Wade Martinez</b><span>Founder and Club Director, ' + C.phone + '</span></li></ul></div><form class="form sample-form" id="interest">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="3"></textarea></div><button class="btn btn--red" type="submit">Send to the Scorpions staff</button>' + formNote() + '</form></div>');
  };

  P.card = function () {
    return hero('Player card maker', 'Type a name, pick a class, save the picture. Players post it, parents text it to grandma.', 'Recruiting') +
      sec('', '<div class="split split--top"><form class="form" id="cardForm" onsubmit="return false">' + field('k_name', 'Player name', 'text', 'value="Sample Player" maxlength="26"') + '<div class="two">' + field('k_num', 'Number', 'text', 'value="7" maxlength="2" inputmode="numeric"') + field('k_grad', 'Class of', 'text', 'value="2028" maxlength="4" inputmode="numeric"') + '</div>' + field('k_pos', 'Position', 'text', 'value="SS / RHP" maxlength="14"') + field('k_team', 'Team', 'text', 'value="Scorpions Showcase 2028" maxlength="30"') + '<div class="fld"><label for="k_photo">Photo (optional, stays on this device)</label><input id="k_photo" type="file" accept="image/*"></div><div class="row"><button class="btn btn--red" id="k_save" type="button">Save the card</button></div><p class="form__note">The card is drawn on your own phone or computer. Nothing is uploaded.</p></form><div class="cardbox"><canvas id="card" width="1000" height="1400" aria-label="Player card preview"></canvas></div></div>');
  };

  P.commits = function () {
    var yrs = [2027, 2026, 2025, 2024, 2023];
    return hero('College commits', D.commits.length + ' Scorpions committed to play college baseball, classes of 2023 to 2027.', 'Recruiting') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All ' + D.commits.length + '</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + ' (' + D.commits.filter(function (c) { return c[4] === y; }).length + ')</button>'; }).join('') + '</div><div class="fld fld--search"><label for="q">Search a player, college or high school</label><input id="q" type="search" placeholder="Try Stanford or Grand Oaks"></div><div class="cgrid" id="cgrid">' + D.commits.map(function (c) { return commitCard(c).replace('class="cmt"', 'class="cmt" data-y="' + c[4] + '" data-s="' + esc((c[1] + ' ' + c[2] + ' ' + c[3]).toLowerCase()) + '"'); }).join('') + '</div><p class="fine" id="none" hidden>No match. Try a different name.</p>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Honors') + '<h2>Named among the best in Texas</h2></div><div class="hon">' + D.honors.map(function (h) { return '<article class="hon__c"><h3>' + h.title + '</h3><p>' + h.text + '</p><a class="lnk" href="img/gfx/' + h.img + '.webp" data-full="img/gfx/' + h.img + '.webp">See the club\'s graphic</a></article>'; }).join('') + '</div>') +
      sec('sec--coal', '<p class="fine fine--box">Names, colleges, high schools and class years are read from the commitment graphics on the club\'s own home page. Tap any graphic to see it full size.</p>');
  };

  P.schedule = function () {
    function row(e, s) { return '<div class="ev">' + tile(e.date) + '<div>' + (e.kind ? '<span class="ev__k">' + e.kind + '</span>' : '') + '<h3>' + e.title + (s ? ' ' + smp() : '') + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p></div></div>'; }
    var try2 = D.tryouts.map(function (t) { return { date: t.date, title: t.title, where: t.where, time: t.rows.map(function (r) { return r[0] + ' ' + r[1]; }).join(' &middot; '), kind: 'Tryout' }; });
    var all = try2.concat(D.dates).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return hero('Schedule', 'Tryouts, clinics and what is coming up.', 'December 2026') +
      sec('', '<div class="hd2">' + eyebrow('Coming up') + '<h2>This month</h2></div><div class="evs">' + all.map(function (e) { return row(e); }).join('') + '</div><p class="fine">Dates and times are as posted on the club\'s home page, including the December 3 weather update.</p>') +
      sec('sec--bone', '<div class="split split--top"><div>' + eyebrow('Summer 2027') + '<h2>High School Showcase program</h2><ul class="ticks">' + D.hsEvents.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Events the club lists for 2027. Dates post here as they are set.</p></div><div>' + eyebrow('Summer 2027') + '<h2>Summer camps</h2><p>Weekly camps in Spring and Katy for ages 6U to 13U. Registration opens March 2027.</p><a class="btn btn--dark" href="camps.html">Camps and clinics</a></div></div>') +
      sec('', '<div class="hd2">' + eyebrow('Team schedules') + '<h2>How a team weekend looks</h2><p>Each team page gets its own list like this, with a map link and an add to calendar button.</p></div><div class="evs">' + D.sampleGames.map(function (e) { return row(e, true); }).join('') + '</div><p class="fine">' + smp() + ' Made-up games, shown only for the layout.</p>') + tryCta();
  };

  P.tryouts = function () {
    var pre = team(qs('t')), ages = ['6U', '7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', 'High school, class of 2030', 'High school, class of 2029', 'High school, class of 2028'];
    return hero('2027 tryouts', 'Youth 6U to 14U and the High School Summer Showcase. Register for a priority evaluation or come to an open tryout.', '2027 Spring / Summer') +
      sec('', '<div class="split split--top"><div><div class="hd2">' + eyebrow('Scheduled open tryouts') + '<h2>Dates and times</h2></div><div class="trygrid trygrid--1">' + D.tryouts.map(tryoutBlock).join('') + '</div><div class="note"><h3>Priority evaluations</h3><p>New this year. Register and the club will reach out within 72 hours to set up a workout.</p></div><div class="note"><h3>Private tryout or facility tour</h3><p>By appointment. Text Wade at <a href="' + sms(C.phone) + '">' + C.phone + '</a>. For Scorpions Team Easton in the Brazos Valley, text <a href="' + sms(C.bvPhone) + '">' + C.bvPhone + '</a>.</p></div></div>' +
        '<div><form class="form form--card sample-form" id="tryForm"><h2>Sign up</h2>' + (pre ? '<p class="fine">For Scorpions ' + pre.name + ': ' + pre.tryout + '</p>' : '') + field('t_player', 'Player name', 'text', 'required') + '<div class="two">' + field('t_dob', 'Date of birth', 'date', 'required') + select('t_age', 'Age group', ages) + '</div>' + select('t_loc', 'Location', ['North Houston / Spring', 'West Houston / Katy', 'Bryan / College Station']) + select('t_kind', 'I want', ['An open tryout', 'A priority evaluation', 'A private tryout']) + field('t_parent', 'Parent or guardian', 'text', 'required') + '<div class="two">' + field('t_phone', 'Mobile', 'tel', 'required') + field('t_email', 'Email', 'email', 'required') + '</div>' + field('t_pos', 'Positions and current team (optional)') + '<button class="btn btn--red" type="submit">Send my sign-up</button>' + formNote() + '<p class="fine">The club takes real sign-ups on its <a href="' + C.tryoutReg + '" target="_blank" rel="noopener">LeagueApps tryout page</a>.</p></form></div></div>') +
      sec('sec--bone', '<div class="split"><div>' + pic('img/gfx/7162830.webp', 900, 559, '2027 Spring/Summer tryouts and High School Showcase tryouts', '', 'img/gfx/7162830.webp') + '</div><div>' + eyebrow('High School Showcase') + '<h2>2027 Scorpions HS Showcase program</h2><ul class="ticks">' + D.hsEvents.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Plus: ' + D.hsPlus.join(', ').toLowerCase() + '.</p></div></div>') +
      sec('', '<div class="hd2">' + eyebrow('Questions') + '<h2>Before you come</h2></div>' + faqList(D.faq.filter(function (f) { return f.group !== 'Members'; })) + '<p class="center"><a class="lnk" href="questions.html">All questions</a></p>');
  };

  P.register = function () {
    return hero('Register', 'For players who have been offered a spot. Three short steps, on a phone.', 'Membership') +
      sec('', '<div class="split split--top"><form class="form form--card sample-form" id="regForm"><h2>Player</h2>' + field('r_player', 'Player name', 'text', 'required') + '<div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', D.teams.map(function (t) { return 'Scorpions ' + t.name; })) + '</div><div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number wanted', 'text', 'maxlength="2" inputmode="numeric"') + '</div><h2>Parent or guardian</h2>' + field('r_parent', 'Name', 'text', 'required') + '<div class="two">' + field('r_phone', 'Mobile', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I have read the Scorpions parent agreement and waiver.</span></label><button class="btn btn--red" type="submit">Finish registration</button>' + formNote() + '<p class="fine">No payment is taken on this sample. The club sets fees and collects them through its own membership system.</p></form><div>' + eyebrow('Membership') + '<h2>All Scorpions team members get</h2><ul class="ticks">' + D.memberGets.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + pic('img/gfx/6981845.webp', 900, 892, '2025 equipment and uniform package', '', 'img/gfx/6981845.webp') + '<p class="cap">The club\'s 2025 equipment and uniform package.</p></div></div>');
  };

  P.coaches = function () {
    return hero('Coaches', D.staff.length + ' coaches and trainers. Former pros, college players and college coaches.', 'Staff and lessons') +
      sec('', '<div class="bar"><p>Private lessons with Scorpions coaches are booked online.</p><a class="btn btn--red" href="' + C.lessons + '" target="_blank" rel="noopener">View all coaches and lesson times</a></div><div class="stfs">' + D.staff.map(staffCard).join('') + '</div>') + tryCta();
  };

  P.about = function () {
    return hero('About the club', C.tagline, 'Scorpions Baseball') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Who we are') + '<h2>High standards, on the field and off</h2><p>' + C.mission + '</p><p>' + C.goal + '</p></div><div>' + pic('img/photos/7006948.webp', 800, 557, 'Scorpions families in Cooperstown', '', 'img/photos/7006948.webp') + '<p class="cap">Cooperstown. Coach Wade\'s 12U team won the Cooperstown World Series title in 2021.</p></div></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('On the record') + '<h2>What the club has done</h2></div><div class="proof">' + D.proof.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '<div><b>' + D.commits.length + '</b><span>college commitments posted, classes of 2023 to 2027</span></div></div><div class="pair">' + pic('img/photos/7006867.webp', 800, 548, '15U PG South Fall World Series champions', '', 'img/photos/7006867.webp') + pic('img/gfx/7006875.webp', 800, 506, 'Perfect Game 2021-2022 travel team rankings: 13U and 14U Scorpions top 25 in the nation', '', 'img/gfx/7006875.webp') + '</div>') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Founder') + '<h2>Wade Martinez</h2><p>' + D.staff[0].bio + '</p><a class="lnk" href="coaches.html">Meet all the coaches</a></div><div>' + eyebrow('Giving back') + '<h2>Scorpions Scholarship Foundation</h2><p>The club runs its own Scholarship Foundation, with a board, an annual Christmas party fundraiser and scholarship awards to players.</p><img class="sponsimg" src="img/gfx/6214623.webp" alt="Scholarship Foundation partners" loading="lazy" width="722" height="186"><p class="cap">Thank you to all of our Scholarship Foundation partners.</p></div></div>') +
      sec('sec--coal', '<div class="hd2">' + eyebrow('Partners') + '<h2>Proud partner of Perfect Game. Team Easton.</h2><p>Scorpions teams play Perfect Game events, wear Perfect Game gear and get team pricing with Rawlings and Easton.</p></div>') + tryCta();
  };

  P.facility = function () {
    var f = D.facilityPhotos;
    return hero('Facilities', 'Indoor and outdoor turf in Spring, Scorpions Ranch in Katy.', 'Where we train') +
      sec('', '<div class="lgrid">' + D.locations.map(function (l) { return '<div class="lcard"><h3>' + l.name + '</h3><b>' + l.place + '</b><p>' + l.addr + '</p><p>' + l.note + '</p><p class="lcard__c">' + l.contact + '</p></div>'; }).join('') + '</div><div class="fgrid">' + f.map(function (x) { return '<figure>' + pic('img/facility/' + x[0] + '.webp', x[1], x[2], x[3], '', 'img/facility/' + x[0] + '.webp') + '<figcaption>' + x[3] + '</figcaption></figure>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="split split--top"><div>' + eyebrow('Tours') + '<h2>Facility tour and Q&amp;A</h2><p>By appointment. Text Wade at <a href="' + sms(C.phone) + '">' + C.phone + '</a>.</p><form class="form form--card sample-form"><h3>Ask for a tour</h3>' + field('f_name', 'Your name', 'text', 'required') + field('f_phone', 'Mobile', 'tel', 'required') + select('f_loc', 'Which location', ['Spring training facility', 'Scorpions Ranch, Katy']) + '<button class="btn btn--red" type="submit">Request a tour</button>' + formNote() + '</form></div><div>' + eyebrow('Parties') + '<h2>The ultimate sports birthday party</h2><p>Available in Katy and Spring. ' + D.parties.text + '</p><dl class="facts">' + D.parties.prices.map(function (p) { return '<div><dt>' + p[0] + '</dt><dd>' + p[1] + '</dd></div>'; }).join('') + '</dl><p class="fine">Text ' + C.phone + ' or email ' + C.email + ' to schedule. Water slides, pool, arcade and extra hours cost more.</p></div></div>') + tryCta();
  };

  P.camps = function () {
    return hero('Camps and clinics', 'Winter clinics now. Nine weeks of summer camp in Spring and Katy.', 'Training') +
      sec('', '<div class="split split--top"><div>' + eyebrow('Winter clinics') + '<h2>Registration is open</h2><p>Built for serious players who want to work on mechanics, mental approach and measurable performance. Limited spots in all clinics.</p><div class="clin">' + D.clinics.map(function (c) { return '<div><h3>' + c.name + '</h3><p>' + c.note + '</p></div>'; }).join('') + '</div><a class="btn btn--red" href="#signup">Sign up for a clinic</a></div><div>' + pic('img/gfx/7294156.webp', 900, 563, 'Winter Infield Youth Clinic and Advanced Winter Infield Clinic flyers', '', 'img/gfx/7294156.webp') + pic('img/gfx/7238631.webp', 900, 557, 'Advanced Winter Hitting, Catching and Pitching Clinic flyers', '', 'img/gfx/7238631.webp') + '</div></div>') +
      sec('sec--coal2', '<div class="hd2">' + eyebrow('Clinic sign up') + '<h2>Sign up in under a minute</h2><p>Pick your player\'s age, tap the clinics you want and see the total before you check out.</p></div>' +
        '<form class="form form--card sample-form csu" id="clinicForm"><div class="csu__step"><b>1</b><span>Player\'s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.clinicAges.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>2</b><span>Tap the clinics you want</span></div><div class="copts">' + D.clinicPlans.map(function (c) { return '<label class="copt" data-id="' + c.id + '"><input type="checkbox" name="c_pick" value="' + c.id + '"><span class="copt__tick" aria-hidden="true"></span><span class="copt__b"><b>' + c.name + '</b><i class="copt__t"></i><span class="copt__w">' + c.when + '</span><span class="copt__l">Led by ' + c.led + '</span></span><span class="copt__p">' + (c.packs.length > 1 ? '<select name="c_pack_' + c.id + '" aria-label="' + c.name + ' sessions">' + c.packs.map(function (p, j) { return '<option value="' + j + '">' + p[0] + ', $' + p[1] + '</option>'; }).join('') + '</select>' : '<em>$' + c.packs[0][1] + '</em><small>' + c.packs[0][0] + '</small>') + '</span><span class="copt__no">For ' + D.clinicAges[c.ages[0]].split(' to ')[0] + ' to ' + D.clinicAges[c.ages[c.ages.length - 1]].split(' to ')[1] + ' only</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>3</b><span>Player and parent</span></div><div class="two">' + field('c_player', 'Player name', 'text', 'required') + field('c_parent', 'Parent name', 'text', 'required') + '</div><div class="two">' + field('c_phone', 'Mobile', 'tel', 'required') + field('c_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I agree to the Scorpions clinic waiver.</span></label>' +
        '<div class="csu__sum" aria-live="polite"><div id="csuList"><p class="fine">Tap a clinic above to add it.</p></div><div class="csu__tot"><span>Total</span><b id="csuTot">$0</b></div></div><p class="csu__err" id="csuErr" hidden>Pick at least one clinic.</p><button class="btn btn--red" type="submit">Sign up and pay</button>' + formNote() + '<p class="fine">Clinics, prices, dates and coaches are from the club\'s winter 2026 flyers. On the live site, parents pay right here and get a confirmation text, and the club sees every sign up in one list.</p></form>', 'signup') +
      sec('sec--bone', '<div class="split split--top"><div>' + eyebrow('Summer camps') + '<h2>Nine weeks of baseball and fun</h2><ul class="ticks">' + D.campFacts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><form class="form form--card sample-form"><h3>Get a text when summer camp opens</h3>' + field('s_name', 'Parent name', 'text', 'required') + field('s_phone', 'Mobile', 'tel', 'required') + '<div class="two">' + select('s_loc', 'Location', ['Spring', 'Katy (Scorpions Ranch)']) + select('s_day', 'Camp day', ['Baseball Only', 'Full Day']) + '</div><button class="btn btn--red" type="submit">Text me in March</button>' + formNote() + '</form></div><div>' + pic('img/gfx/7220192.webp', 900, 954, 'Summer Baseball Camp 2026 dates for Spring and Katy', '', 'img/gfx/7220192.webp') + '<p class="cap">Last summer\'s flyer. 2027 weeks post when registration opens in March.</p></div></div><div class="mason">' + D.campPhotos.map(function (g) { return pic('img/camps/' + g[0] + '.webp', g[1], g[2], 'Scorpions summer camp', '', 'img/camps/' + g[0] + '.webp'); }).join('') + '</div>') + tryCta();
  };

  P.photos = function () {
    return hero('Photos', D.gallery.length + ' photos from the club gallery. Tap any photo to open it.', 'Scorpions family') +
      sec('', '<div class="mason mason--4">' + D.gallery.map(function (g) { return '<div class="pic" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="img/photos/' + g[0] + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + g[0] + '.webp" alt="Scorpions Baseball photo" loading="lazy"></div>'; }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'What is posted on the club\'s home page right now, in one clean list.', 'Scorpions Baseball') +
      sec('', '<div class="news">' + D.news.map(function (n) { return '<article class="nw"><span class="nw__t">' + n.tag + '</span><h2>' + n.title + '</h2><p>' + n.text + '</p><div class="nw__l">' + (n.link ? '<a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + (n.img ? '<a class="lnk" href="img/gfx/' + n.img + '.webp" data-full="img/gfx/' + n.img + '.webp">See the club\'s flyer</a>' : '') + '</div></article>'; }).join('') + '</div>') + tryCta();
  };

  function faqList(list) { return '<div class="faq">' + list.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('') + '</div>'; }
  P.questions = function () {
    return hero('Questions', 'Answers for members and for families looking at the club.', 'Help') +
      sec('', '<div class="split split--top"><div><div class="hd2">' + eyebrow('Not a member yet') + '<h2>Tryouts</h2></div>' + faqList(D.faq.filter(function (f) { return f.group !== 'Members'; })) + '</div><div><div class="hd2">' + eyebrow('Members') + '<h2>Accounts, email and gear</h2></div>' + faqList(D.faq.filter(function (f) { return f.group === 'Members'; })) + '</div></div>') +
      sec('sec--coal', '<div class="split"><div>' + eyebrow('Still stuck') + '<h2>Ask the club</h2><p>Billing, uniforms and Pro Shop: <a href="mailto:' + C.shopEmail + '">' + C.shopEmail + '</a>. Everything else: <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div><div class="row"><a class="btn btn--red" href="contact.html">Contact page</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text Wade</a></div></div>');
  };

  P.contact = function () {
    return hero('Contact', 'One page with every number and email the club posts.', 'Reach us') +
      sec('', '<div class="split split--top"><div><ul class="who who--big"><li><b>Wade Martinez, Founder and Club Director</b><span>Tryouts, private workouts, facility tours, coaching or bringing a team to Scorpions</span><a href="' + tel(C.phone) + '">' + C.phone + '</a></li><li><b>Club office</b><span>General questions and concerns</span><a href="mailto:' + C.email + '">' + C.email + '</a></li><li><b>Pro Shop, Melissa</b><span>Billing, uniforms, gear and spirit wear</span><a href="mailto:' + C.shopEmail + '">' + C.shopEmail + '</a></li><li><b>Scorpions Team Easton, Brazos Valley</b><span>High school and youth teams in Bryan / College Station</span><a href="' + sms(C.bvPhone) + '">Text ' + C.bvPhone + '</a></li></ul></div><form class="form form--card sample-form"><h2>Send a message</h2>' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_phone', 'Mobile', 'tel') + field('m_email', 'Email', 'email', 'required') + '</div>' + select('m_about', 'About', ['Tryouts', 'A private workout', 'Lessons', 'Camps and clinics', 'Bringing a team to Scorpions', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="4" required></textarea></div><button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--bone', '<div class="hd2">' + eyebrow('Locations') + '<h2>Three places to find us</h2></div><div class="lgrid">' + D.locations.map(function (l) { return '<div class="lcard"><h3>' + l.name + '</h3><b>' + l.place + '</b><p>' + l.addr + '</p><p class="lcard__c">' + l.contact + '</p>' + (l.id === 'spring' ? '<a class="lnk" href="https://www.google.com/maps/search/?api=1&query=22202+Rothwood+Rd+Spring+TX+77389" target="_blank" rel="noopener">Open in Maps</a>' : '') + '</div>'; }).join('') + '</div>');
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><img alt=""><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* clinic sign up: age group, picks, packs, running total */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var money = function (n) { return '$' + n.toLocaleString('en-US'); };
    var plan = function (id) { return D.clinicPlans.filter(function (c) { return c.id === id; })[0]; };
    var calc = function () {
      var age = +cf.querySelector('input[name=c_age]:checked').value, picked = [], rows = [], total = 0;
      Array.prototype.forEach.call(cf.querySelectorAll('.copt'), function (el) {
        var c = plan(el.getAttribute('data-id')), ok = c.ages.indexOf(age) > -1, box = el.querySelector('input');
        el.classList.toggle('is-off', !ok); box.disabled = !ok; if (!ok) box.checked = false;
        el.querySelector('.copt__t').textContent = ok ? c.times[age] : '';
        if (box.checked) picked.push(c);
      });
      var ids = picked.map(function (c) { return c.id; }), combo = D.clinicCombo, pack = function (c) { var sl = cf.querySelector('select[name=c_pack_' + c.id + ']'); return sl ? +sl.value : 0; };
      var both = combo.ids.every(function (i) { return ids.indexOf(i) > -1; }) && pack(plan(combo.ids[0])) === pack(plan(combo.ids[1]));
      if (both) {
        var p = combo.packs[pack(plan(combo.ids[0]))];
        rows.push([combo.name, p[0], p[1]]); total += p[1];
        picked = picked.filter(function (c) { return combo.ids.indexOf(c.id) < 0; });
      }
      picked.forEach(function (c) { var p = c.packs[pack(c)]; rows.push([c.name, p[0], p[1]]); total += p[1]; });
      document.getElementById('csuList').innerHTML = rows.length ? rows.map(function (r) { return '<div class="csu__row"><span>' + r[0] + ' <small>' + r[1] + '</small></span><b>' + money(r[2]) + '</b></div>'; }).join('') + (both ? '<p class="fine">Hitting and Catching together is the club\'s bundle price.</p>' : '') : '<p class="fine">Tap a clinic above to add it.</p>';
      document.getElementById('csuTot').textContent = money(total);
      if (rows.length) document.getElementById('csuErr').hidden = true;
    };
    cf.addEventListener('change', calc);
    cf.addEventListener('submit', function (e) { if (!cf.querySelector('input[name=c_pick]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('csuErr').hidden = false; cf.querySelector('.copts').scrollIntoView({ block: 'center' }); } });
    calc();
  }

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.innerHTML = '<div class="done">' + star() + '<h2>Thanks, that worked.</h2><p>This is a sample site, so nothing was sent. On the live site this goes straight to the club and you get a text back.</p></div>'; f.scrollIntoView({ block: 'center' }); });
  });

  /* chips + search */
  var chips = document.getElementById('chips');
  if (chips) {
    var q = document.getElementById('q'), y = '';
    var apply = function () {
      var s = q ? q.value.trim().toLowerCase() : '', n = 0;
      Array.prototype.forEach.call(document.querySelectorAll('[data-y].cmt, [data-y].brow'), function (el) {
        var ok = (!y || el.getAttribute('data-y') === y || (y === 'open' && el.getAttribute('data-open') === 'true')) && (!s || (el.getAttribute('data-s') || '').indexOf(s) > -1);
        el.hidden = !ok; if (ok) n++;
      });
      var none = document.getElementById('none'); if (none) none.hidden = n > 0;
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; y = b.getAttribute('data-y'); Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    if (q) q.addEventListener('input', apply);
  }

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); return; }
    if (e.target.closest('.lb__p')) return show(at - 1);
    if (e.target.closest('.lb__n')) return show(at + 1);
    if (e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement);
  });

  /* copy link */
  var cp = document.getElementById('copy');
  if (cp) cp.addEventListener('click', function () { var done = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done(); });

  /* player card maker: one canvas, drawn when a field changes */
  var cv = document.getElementById('card');
  if (cv) {
    var x = cv.getContext('2d'), logo = new Image(), photo = null, RED = '#cf2030';
    var val = function (id) { return document.getElementById(id).value.trim(); };
    var fit = function (t, max, w, fam) { var s = max; do { x.font = s + 'px ' + fam; s -= 4; } while (x.measureText(t).width > w && s > 30); };
    var starPath = function (cx, cy, r) { x.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; x[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); };
    var draw = function () {
      var W = 1000, H = 1400, A = 'Anton, Impact, sans-serif', B = '"Public Sans", Arial, sans-serif';
      x.fillStyle = '#0d0d0f'; x.fillRect(0, 0, W, H);
      /* photo window */
      x.save(); x.beginPath(); x.moveTo(50, 50); x.lineTo(950, 50); x.lineTo(950, 800); x.lineTo(50, 900); x.closePath(); x.clip();
      x.fillStyle = '#1c1c20'; x.fillRect(50, 50, 900, 850);
      if (photo) { var s = Math.max(900 / photo.width, 850 / photo.height); x.drawImage(photo, 50 + (900 - photo.width * s) / 2, 50, photo.width * s, photo.height * s); }
      else { x.fillStyle = '#2a2a30'; x.textAlign = 'center'; x.font = '420px ' + A; x.fillText((val('k_name').split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2) || 'SP').toUpperCase(), 500, 640); }
      x.restore();
      /* angled stripes */
      x.fillStyle = RED; x.beginPath(); x.moveTo(50, 900); x.lineTo(950, 800); x.lineTo(950, 840); x.lineTo(50, 940); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(50, 952); x.lineTo(950, 852); x.lineTo(950, 860); x.lineTo(50, 960); x.fill();
      x.fillStyle = '#9cc9e8'; x.beginPath(); x.moveTo(50, 972); x.lineTo(950, 872); x.lineTo(950, 878); x.lineTo(50, 978); x.fill();
      /* number + class */
      x.fillStyle = RED; x.fillRect(50, 50, 190, 190); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '130px ' + A; x.fillText(val('k_num') || '0', 145, 195);
      x.fillStyle = '#0d0d0f'; x.fillRect(700, 50, 250, 110); x.fillStyle = '#fff'; x.font = '700 24px ' + B; x.fillText('CLASS OF', 825, 90); x.font = '56px ' + A; x.fillText(val('k_grad') || '', 825, 146);
      /* name */
      x.textAlign = 'left'; x.fillStyle = '#fff'; var nm = (val('k_name') || 'Player Name').toUpperCase(); fit(nm, 150, 900, A); x.fillText(nm, 50, 1130);
      x.fillStyle = RED; starPath(74, 1196, 24); x.fillStyle = '#fff'; x.font = '700 40px ' + B; x.fillText(val('k_pos').toUpperCase(), 112, 1210);
      x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '500 34px ' + B; x.fillText(val('k_team'), 50, 1268);
      if (logo.complete && logo.naturalWidth) { var lw = 300, lh = lw * logo.naturalHeight / logo.naturalWidth; x.drawImage(logo, 950 - lw, 1350 - lh, lw, lh); }
      x.fillStyle = 'rgba(255,255,255,.5)'; x.font = '500 24px ' + B; x.fillText('SCORPIONS BASEBALL', 50, 1340);
      x.strokeStyle = RED; x.lineWidth = 8; x.strokeRect(4, 4, W - 8, H - 8);
    };
    logo.onload = draw; logo.src = 'img/logo.png';
    document.getElementById('cardForm').addEventListener('input', draw);
    document.getElementById('k_photo').addEventListener('change', function (e) { var f = e.target.files[0]; if (!f) return; var im = new Image(); im.onload = function () { photo = im; draw(); }; im.src = URL.createObjectURL(f); });
    document.getElementById('k_save').addEventListener('click', function () { cv.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = (val('k_name') || 'player').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-scorpions-card.png'; document.body.appendChild(a); a.click(); a.remove(); }, 'image/png'); });
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('100px Anton'), document.fonts.load('700 40px "Public Sans"')]).then(draw, draw); else draw();
  }

  /* tryout form: pick the age group of the team the visitor came from */
  var ta = document.getElementById('t_age'), tt = team(qs('t'));
  if (ta && tt) {
    var want = tt.grad ? 'High school, class of ' + tt.grad : /High School/.test(tt.group) ? 'High school, class of 2030' : tt.id === '8u' ? '8U' : tt.name.toUpperCase();
    Array.prototype.forEach.call(ta.options, function (o, i) { if (o.text === want) ta.selectedIndex = i; });
    var tl = document.getElementById('t_loc'); if (tl) tl.selectedIndex = tt.loc === 'katy' ? 1 : tt.loc === 'bv' ? 2 : 0;
  }

  /* jump to #hash after the page is drawn */
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
