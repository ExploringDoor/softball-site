/* Prospex Softball sample site. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  var D = window.PX, R = window.PX_ROSTERS, AL = window.PX_ALUMNI;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function initials(n) { var p = n.replace(/"[^"]*"/g, '').replace(/[^A-Za-z' -]/g, '').trim().split(/\s+/); return ((p[0] || '')[0] || '') + ((p.length > 1 ? p[p.length - 1] : '')[0] || ''); }
  function tel(p) { return '<a class="tel" href="tel:+1' + p.replace(/\D/g, '') + '">' + esc(p) + '</a>'; }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function md(s) { var p = String(s).split('/'); return { m: +p[0], d: +p[1] }; }
  function range(a, b) {
    var x = md(a), y = md(b);
    if (!b || (x.m === y.m && x.d === y.d)) return MON[x.m - 1] + ' ' + x.d;
    if (x.m === y.m) return MON[x.m - 1] + ' ' + x.d + ' to ' + y.d;
    return MON[x.m - 1] + ' ' + x.d + ' to ' + MON[y.m - 1] + ' ' + y.d;
  }
  var allTeams = D.teams.concat(D.summerTeams);
  function teamById(id) { for (var i = 0; i < allTeams.length; i++) if (allTeams[i].id === id) return allTeams[i]; return null; }
  var alumMap = {}; AL.forEach(function (a) { alumMap[a[0]] = a[1]; });
  function college(s) { return s.replace(/\s*\/\s*/g, ' / '); }

  /* High school age players for the board: the two 16U rosters the club posts. */
  var board = [];
  ['premier-16u', 'weatherwax-16u'].forEach(function (k) { R[k].roster.forEach(function (p) { var o = Object.assign({ team: k }, p); board.push(o); }); });
  function playerById(id) { for (var i = 0; i < board.length; i++) if (board[i].id === id) return board[i]; return null; }
  var SAMPLE = { id: 'sample', n: 'Sample Player', no: '00', pos: 'SS / 2B', yr: '2028', hs: 'Sample High School', team: 'premier-16u', sample: true };

  function ph(src, alt, ratio, pos, cls) {
    return '<div class="ph ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt) + '"' + (cls === 'ph--eager' || cls === 'ph--hero' ? '' : ' loading="lazy"') + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function photo(f) { return 'img/photos/' + f + '.webp'; }
  function thumb(f) { return 'img/photos/t/' + f + '.webp'; }
  function avatar(name, src, pos) {
    return src ? '<div class="av av--ph"><img src="' + src + '" alt="' + esc(name) + '" loading="lazy" style="object-position:' + (pos || '50% 20%') + '"></div>' : '<div class="av" aria-hidden="true"><span>' + esc(initials(name)) + '</span></div>';
  }
  function head(kicker, title, sub) {
    return '<section class="phead"><div class="wrap"><p class="kick">' + esc(kicker) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="phead__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function sampleTag(t) { return '<span class="sample">' + esc(t || 'Sample') + '</span>'; }

  var NAV = [['teams', 'Teams', 'teams.html'], ['players', 'Players', 'players.html'], ['alumni', 'Alumni', 'alumni.html'], ['schedule', 'Schedule', 'schedule.html'], ['training', 'Training', 'training.html'], ['about', 'Coaches', 'about.html'], ['photos', 'Photos', 'photos.html'], ['news', 'News', 'news.html'], ['contact', 'Contact', 'contact.html']];
  var navKey = { team: 'teams', player: 'players', register: 'tryouts' }[page] || page;

  function header() {
    return '<header class="top"><div class="wrap top__in">' +
      '<a class="top__logo" href="index.html" aria-label="Prospex Softball home"><img src="img/logo.png" alt="Prospex" width="900" height="381"></a>' +
      '<nav class="top__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[2] + '"' + (navKey === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--white top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="top__menu" id="menuBtn" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span><b>Menu</b></button>' +
      '</div>' +
      '<div class="drawer" id="drawer" hidden><nav aria-label="Menu">' +
      '<a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[2] + '"' + (navKey === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '<a href="tryouts.html">Tryouts</a><a href="register.html">Register</a></nav>' +
      '<p class="drawer__contact">' + tel(D.contact.phone) + '</p></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in">' +
      '<img class="foot__logo" src="img/logo.png" alt="Prospex Softball" width="900" height="381" loading="lazy">' +
      '<div class="foot__links">' + [['Teams', 'teams.html'], ['Tryouts', 'tryouts.html'], ['Training', 'training.html'], ['Alumni', 'alumni.html'], ['Register', 'register.html'], ['Contact', 'contact.html']].map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + '</div>' +
      '<div class="foot__soc">' + D.social.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + s.n + '</a>'; }).join('') + '</div>' +
      '<p class="foot__note">Sample site built for Prospex Softball by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function lightbox() { return '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close">Close</button><img id="lbImg" alt=""><p id="lbCap"></p></div>'; }

  function teamCard(t) {
    var r = t.roster ? R[t.roster].roster.length : 0;
    var meta = t.grad ? [t.age, 'Class ' + t.grad].join(' · ') : '';
    return '<a class="tcard" href="team.html?t=' + t.id + '">' +
      '<span class="tcard__age">' + esc(t.age || t.name.replace(/Prospex\s*/, '').match(/\d{4}/) || 'P') + '</span>' +
      '<span class="tcard__body"><b>' + esc(t.name) + '</b>' +
      '<small>' + esc(meta || 'Team page') + (t.coaches ? ' · ' + esc(t.coaches.map(function (c) { return c.n; }).join(', ')) : '') + '</small>' +
      '<em>' + (r ? r + ' players posted' : 'Roster to come') + '</em></span>' +
      '<span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var bigs = ['Alabama', 'Florida State', 'Clemson', 'NC State', 'Jacksonville State', 'Troy', 'UAB', 'Samford', 'North Alabama', 'Marshall', 'Lipscomb', 'Austin Peay', 'Tennessee Tech', 'Florida International'];
    return '<section class="hero"><div class="hero__photo">' + ph(photo('team-plaque'), 'A Prospex team with the Elite 50 champions plaque', '1141/842', '50% 40%', 'ph--hero') +
      '<p class="hero__cap">Elite 50. The plaque reads 2025 Champions.</p></div>' +
      '<div class="hero__copy"><p class="kick kick--light">' + esc(D.region) + ' travel softball · 8U to 18U · Since ' + D.founded + '</p>' +
      '<h1>Empowering athletes to <span>rise to the<br>next level</span></h1>' +
      '<p class="hero__sub">' + esc(D.intro) + '</p>' +
      '<div class="hero__btns"><a class="btn btn--white" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="teams.html">View teams</a></div></div></section>' +

      '<section class="facts"><div class="wrap facts__in">' + D.facts.map(function (f) { return '<div class="fact"><b>' + esc(f.big) + '</b><span>' + esc(f.small) + '</span></div>'; }).join('') + '</div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec__head"><p class="kick">The Prospex path</p><h2>Three stages, one program</h2></div>' +
      '<div class="path"><div class="path__photo">' + ph(thumb('huddle'), 'Prospex players meet at the pitching circle', '3/2', '50% 35%') + '</div>' +
      '<ol class="path__list">' + D.stages.map(function (s) { return '<li><span class="path__age">' + esc(s.age) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol></div></div></section>' +

      '<section class="sec sec--chalk"><div class="wrap"><div class="sec__head sec__head--row"><div><p class="kick">2026 to 2027</p><h2>Our teams</h2></div><a class="more" href="teams.html">All ' + D.teams.length + ' teams</a></div>' +
      '<div class="tgrid">' + D.teams.slice(0, 6).map(teamCard).join('') + '</div></div></section>' +

      '<section class="sec sec--ink"><div class="wrap"><div class="alband"><div><p class="kick kick--light">Alumni</p><h2>' + AL.length + ' names on the alumni list</h2>' +
      '<p class="lead">Nearly 200 athletes have gone on to play in college. Thank you to all of the players who have let us be a part of their journeys.</p>' +
      '<a class="btn btn--blue" href="alumni.html">See every alumna</a></div>' +
      '<ul class="chips">' + bigs.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '<li class="chips__more">and more</li></ul></div></div></section>' +

      '<section class="sec"><div class="wrap split"><div class="split__photo">' + ph(thumb('gloves'), 'Gloves lined up along the foul line', '4/3', '50% 60%') + '</div>' +
      '<div class="split__copy"><p class="kick">Training</p><h2>' + esc(D.training.name) + '</h2><p class="lead">' + esc(D.training.line) + '</p>' +
      '<ul class="ticks">' + D.training.includes.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '<p class="when"><b>' + esc(D.training.days) + '</b> at ' + esc(D.training.place) + ', Arab</p>' +
      '<a class="btn btn--blue" href="training.html">Pick your sessions</a></div></div></section>' +

      '<section class="creed"><div class="wrap"><p class="kick kick--light">Our philosophy</p><div class="creed__words">' + D.philosophy.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div>' +
      '<p>We understand that many players, and their parents, dream of playing at the next level. We believe that success is within reach with these three elements.</p></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec__head sec__head--row"><div><p class="kick">Photos</p><h2>From the field</h2></div><a class="more" href="photos.html">All photos</a></div>' +
      '<div class="strip">' + ['program', 'pitcher-black', 'third-base', 'catcher'].map(function (f) { var p = D.photos.filter(function (x) { return x.f === f; })[0]; return '<button class="shot" data-lb="' + photo(f) + '" data-cap="' + esc(p.c) + '">' + ph(thumb(f), p.c, '4/3', f === 'catcher' ? '45% 25%' : '50% 40%') + '</button>'; }).join('') + '</div></div></section>' +

      '<section class="cta"><div class="wrap cta__in"><div><h2>Questions about a team or a tryout?</h2><p>' + esc(D.contact.name) + ', ' + esc(D.contact.role) + '</p></div>' +
      '<div class="cta__btns">' + '<a class="btn btn--white" href="tel:+1' + D.contact.phone.replace(/\D/g, '') + '">Call ' + D.contact.phone + '</a><a class="btn btn--line" href="contact.html">Send a message</a></div></div></section>';
  };

  P.teams = function () {
    return head('2026 to 2027', 'Our teams', 'The ' + D.teams.length + ' teams on the club\'s list, 8U to 18U. Tap a team for coaches, roster and schedule.') +
      '<section class="sec"><div class="wrap"><div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>' +
      '<div class="sec__head sec__head--sm"><p class="kick">Summer 2026</p><h2>Also on the club site</h2><p class="note">Two team pages from the summer 2026 season that are still posted.</p></div>' +
      '<div class="tgrid">' + D.summerTeams.map(teamCard).join('') + '</div></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap"><div class="sec__head"><p class="kick">How the ages work</p><h2>Where does my player fit?</h2></div>' +
      '<div class="cols3">' + D.stages.map(function (s) { return '<div class="card"><span class="path__age">' + esc(s.age) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>'; }).join('') + '</div></div></section>';
  };

  function rosterTable(t) {
    var ro = R[t.roster].roster, hs = ro.some(function (p) { return p.hs; });
    var hsAge = t.age === '16U';
    return '<div class="roster' + (hs ? ' roster--hs' : '') + '"><div class="roster__h"><span>No.</span><span>Player</span><span>Pos.</span><span>Class</span>' + (hs ? '<span>High school</span>' : '') + '</div>' +
      ro.map(function (p) {
        var col = alumMap[p.n];
        var name = hsAge ? '<a href="player.html?p=' + p.id + '">' + esc(p.n) + '</a>' : esc(p.n);
        return '<div class="roster__r"><span class="num">' + esc(p.no || '') + '</span><span class="nm">' + name + (col ? '<small>Alumni list: ' + esc(college(col)) + '</small>' : '') + '</span><span>' + esc(p.pos || '') + '</span><span>' + esc(p.yr || '') + '</span>' + (hs ? '<span>' + esc(p.hs || '') + '</span>' : '') + '</div>';
      }).join('') + '</div>';
  }
  function schedList(s) {
    return '<ul class="sched">' + s.filter(function (e) { return e.e !== 'TBA'; }).map(function (e) {
      var x = md(e.a);
      return '<li><span class="sched__d"><b>' + MON[x.m - 1] + '</b>' + x.d + '</span><span class="sched__b"><b>' + esc(e.e) + '</b><small>' + esc(range(e.a, e.b)) + (e.w && e.w !== 'TBD' ? ' · ' + esc(e.w) : '') + '</small></span></li>';
    }).join('') + '</ul>';
  }

  P.team = function () {
    var t = teamById(q.get('t')) || D.teams[1];
    document.title = t.name + ' | Prospex Softball';
    var meta = [t.age, t.grad ? 'Class of ' + t.grad : '', 'Alabama'].filter(Boolean).join(' · ');
    var hasR = !!t.roster, sc = hasR ? R[t.roster].sched : [];
    var coaches = t.coaches ? '<div class="coachrow">' + t.coaches.map(function (c) {
      var cc = D.coaches.concat(D.staff).filter(function (x) { return x.n === c.n; })[0] || {};
      return '<div class="coach">' + avatar(c.n, cc.photo, cc.pos) + '<div><b>' + esc(c.n) + '</b>' + (c.ph ? tel(c.ph) : '<small>Coach</small>') + '</div></div>';
    }).join('') + '</div>' : '<p class="note">Coaches for this team are not posted yet.</p>';
    return '<section class="phead phead--team"><div class="wrap"><a class="back" href="teams.html">&lsaquo; All teams</a><p class="kick">' + esc(meta) + '</p><h1>' + esc(t.name) + '</h1>' +
      (t.summer ? '<p class="phead__sub">Summer 2026 team page, as posted on the club site.</p>' : '') + '</div></section>' +
      '<section class="sec"><div class="wrap tlay"><div class="tlay__main">' +
      '<h2 class="h3">Roster</h2>' +
      (hasR ? '<p class="note">Posted by the club for summer 2026' + (t.page && t.page !== t.name ? ' as "' + esc(t.page) + '"' : '') + '.' + (t.age === '16U' ? ' Tap a player for her recruiting page.' : '') + '</p>' + rosterTable(t)
        : '<div class="empty"><img src="img/icon.png" alt="" width="64" height="64"><h3>Roster to come</h3><p>This page is ready for the ' + esc(t.name) + ' roster. On the live site a coach adds players from a phone and every player gets a page like the <a href="player.html?p=sample">Sample Player</a>.</p></div>') +
      '</div><aside class="tlay__side"><h2 class="h3">Coaches</h2>' + coaches +
      '<h2 class="h3">' + (sc.length ? '2026 schedule' : 'Schedule') + '</h2>' + (sc.length ? '<p class="note">Summer 2026, as the club posted it.</p>' + schedList(sc) : '<p class="note">No schedule posted for this team yet.</p>') +
      '<a class="btn btn--blue btn--full" href="tryouts.html">Try out for Prospex</a></aside></div></section>';
  };

  function pcard(p) {
    var t = teamById(p.team);
    return '<a class="pcard" href="player.html?p=' + p.id + '" data-yr="' + esc(p.yr || '') + '" data-team="' + p.team + '" data-q="' + esc((p.n + ' ' + (p.pos || '') + ' ' + (p.hs || '')).toLowerCase()) + '">' +
      '<span class="pcard__no">' + esc(p.no || initials(p.n)) + '</span>' +
      '<span class="pcard__b"><b>' + esc(p.n) + (p.sample ? ' ' + sampleTag() : '') + '</b><small>' + esc([p.pos, p.yr ? 'Class of ' + p.yr : ''].filter(Boolean).join(' · ') || 'Details to come') + '</small>' +
      '<em>' + esc(t.name + ' ' + t.age) + (p.hs ? ' · ' + esc(p.hs) : '') + '</em></span></a>';
  }
  P.players = function () {
    var yrs = ['2027', '2028', '2029'];
    return head('For college coaches', 'Players board', 'High school age players on the two 16U rosters the club posts. Tap a player for her page and her coach\'s number.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="filters"><input type="search" id="pq" placeholder="Search name, position or school" aria-label="Search players">' +
      '<div class="seg" id="pyr"><button class="on" data-v="">All classes</button>' + yrs.map(function (y) { return '<button data-v="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
      '<div class="seg" id="ptm"><button class="on" data-v="">Both teams</button><button data-v="premier-16u">Premier</button><button data-v="weatherwax-16u">Weatherwax</button></div></div>' +
      '<p class="note" id="pcount"></p>' +
      '<div class="pgrid" id="pgrid">' + board.map(pcard).join('') + pcard(SAMPLE) + '</div>' +
      '<p class="note">Names, numbers, positions and classes are as posted on the club\'s team pages. A high school shows only where the club\'s pages agree. Video and measurables are added by families.</p>' +
      '</div></section>';
  };

  P.player = function () {
    var id = q.get('p'), p = id === 'sample' || !id ? SAMPLE : (playerById(id) || SAMPLE);
    var t = teamById(p.team), sc = R[t.roster].sched;
    document.title = p.n + ' | Prospex Softball';
    var rows = [['Team', t.name + ' ' + t.age], ['Class', p.yr], ['Position', p.pos], ['High school', p.hs], ['Jersey', p.no ? '#' + p.no : '']].filter(function (r) { return r[1]; });
    var meas = p.sample ? '<div class="meas">' + [['Exit velocity', '68 mph'], ['Overhand velocity', '61 mph'], ['Home to first', '2.9 sec'], ['Pop time', '1.9 sec']].map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p class="note">' + sampleTag() + ' These numbers are made up to show the layout.</p>' +
      '<h2 class="h3">Skills video</h2><div class="slot"><b>Video link</b><span>A family pastes a link and college coaches open it from here. ' + sampleTag() + '</span></div>'
      : '<div class="slot"><b>Measurables</b><span>Not posted yet. Verified numbers go here.</span></div><div class="slot"><b>Skills video</b><span>Not posted yet. Families add a link from a phone.</span></div>';
    return '<section class="prof"><div class="wrap prof__in"><a class="back back--light" href="players.html">&lsaquo; Players board</a>' +
      '<div class="prof__row"><span class="prof__no">' + esc(p.no || initials(p.n)) + '</span><div><p class="kick kick--light">' + esc(t.name + ' ' + t.age) + (p.sample ? ' · Sample page' : '') + '</p><h1>' + esc(p.n) + '</h1>' +
      '<p class="prof__meta">' + esc([p.pos, p.yr ? 'Class of ' + p.yr : ''].filter(Boolean).join(' · ')) + '</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap tlay"><div class="tlay__main">' +
      (p.sample ? '<p class="banner">' + sampleTag('Sample Player') + ' This page shows what every Prospex player page can hold. No real player is shown here.</p>' : '') +
      '<h2 class="h3">Profile</h2><dl class="dl">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<h2 class="h3">Measurables</h2>' + meas +
      '</div><aside class="tlay__side"><h2 class="h3">Contact her coach</h2><div class="coachrow">' + t.coaches.map(function (c) {
        var cc = D.coaches.concat(D.staff).filter(function (x) { return x.n === c.n; })[0] || {};
        return '<div class="coach">' + avatar(c.n, cc.photo, cc.pos) + '<div><b>' + esc(c.n) + '</b>' + (c.ph ? tel(c.ph) : '<small>Coach</small>') + '</div></div>';
      }).join('') + '</div><p class="note">College coaches reach players through the Prospex staff.</p>' +
      '<h2 class="h3">Where she played, summer 2026</h2>' + schedList(sc) +
      '</aside></div></section>';
  };

  P.alumni = function () {
    var cards = AL.map(function (a) {
      var isAlex = a[0] === 'Alex Howard';
      return '<li class="acard" data-q="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '">' + avatar(a[0], isAlex ? 'img/staff/alex-howard.webp' : '', '50% 22%') + '<div><b>' + esc(a[0]) + '</b><span>' + esc(college(a[1])) + '</span></div></li>';
    }).join('');
    return head('Alumni', 'Prospex in college', 'Thank you to all of the players who have let us be a part of their journeys.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="backnow"><div class="backnow__ph">' + ph('img/staff/alex-howard.webp', 'Alex Howard', '1/1', '50% 20%') + '</div><div><p class="kick">From the roster to the dugout</p><h2>Alex Howard</h2>' +
      '<p>Seven years as a Prospex player, two teams ranked in the national Top 10, then a middle infielder at Jacksonville State. Today she is the club\'s Coordinator of Player & Coach Development.</p>' +
      '<p class="note">Coaches Jada Terry (Jacksonville State) and Morgan Weatherwax (Wallace State) are on the alumni list too.</p><a class="more" href="about.html">Meet the coaches</a></div></div>' +
      '<div class="filters"><input type="search" id="aq" placeholder="Search a name or a college" aria-label="Search alumni"><p class="note" id="acount">' + AL.length + ' alumni listed by the club</p></div>' +
      '<ul class="agrid" id="agrid">' + cards + '</ul>' +
      '<p class="note">Names and colleges exactly as the club lists them. A photo shows only where the club posts one with the name.</p></div></section>';
  };

  P.schedule = function () {
    var ts = allTeams.filter(function (t) { return t.roster && R[t.roster].sched.length; });
    return head('Schedule and results', 'Where Prospex plays', 'Showcases and tournaments by team, as the club posted them for summer 2026.') +
      '<section class="sec"><div class="wrap tlay"><div class="tlay__main">' +
      '<div class="seg seg--wrap" id="stm">' + ts.map(function (t, i) { return '<button' + (i === 0 ? ' class="on"' : '') + ' data-v="' + t.id + '">' + esc(t.name.replace('Prospex ', '') + (/\dU/.test(t.name) ? '' : ' ' + t.age)) + '</button>'; }).join('') + '</div>' +
      ts.map(function (t, i) { return '<div class="spanel" data-t="' + t.id + '"' + (i ? ' hidden' : '') + '><h2 class="h3">' + esc(t.name) + ' ' + (/\dU/.test(t.name) ? '' : esc(t.age)) + '</h2>' + schedList(R[t.roster].sched) + '<a class="more" href="team.html?t=' + t.id + '">Team page</a></div>'; }).join('') +
      '<p class="note">The 2027 schedule goes here as soon as the club sets it. Each coach can update a team\'s dates from a phone.</p>' +
      '</div><aside class="tlay__side"><h2 class="h3">Highlights</h2>' +
      '<div class="hl">' + ph(thumb('team-plaque'), 'Prospex team with the Elite 50 plaque', '1141/842', '50% 40%') + '<b>Elite 50 champions</b><span>The plaque reads 2025 Champions.</span></div>' +
      '<div class="hl hl--txt"><b>Top 10 national team finishes</b><span>2019 and 2020</span></div>' +
      '<div class="hl hl--txt"><b>Multiple Top 5 finishes</b><span>At national championship events such as PGF, Alliance, and USA Gold</span></div>' +
      '<p class="note">Results shown are highlights the club lists on its own site. The club does not post game scores.</p></aside></div></section>';
  };

  function field(l, n, type, req, extra) { return '<label class="f"><span>' + l + '</span><input name="' + n + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '></label>'; }
  function select(l, n, opts, req) { return '<label class="f"><span>' + l + '</span><select name="' + n + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; }
  function done(title) { return '<div class="done" role="status"><img src="img/icon.png" alt="" width="56" height="56"><h3>' + title + '</h3><p>This is a sample site, so nothing was sent and nothing was saved. On the live site this goes straight to the Prospex staff.</p></div>'; }

  P.tryouts = function () {
    return head('Tryouts', 'Earn your spot', 'Prospex tryouts are run with college coaches on the field. Here is how the fall 2026 dates looked, and how to get on the list for the next one.') +
      '<section class="sec"><div class="wrap"><div class="trys">' + D.tryouts.map(function (t) {
        return '<article class="try"><p class="try__date">' + esc(t.date) + '</p><h2>' + esc(t.place) + '</h2><p class="try__addr">' + esc(t.addr) + '</p>' +
          '<ul class="try__times">' + t.times.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>' +
          '<p class="try__fee">' + esc(t.fee) + '</p><button class="more" data-lb="' + t.flyer + '" data-cap="Club flyer, ' + esc(t.date) + '">See the club flyer</button></article>';
      }).join('') + '</div>' +
      '<p class="note">Both dates have passed. They are shown as the club posted them. Earlier tryout sites on club flyers: ' + D.pastSites.map(esc).join('; ') + '.</p>' +
      '<div class="cols2">' + D.tryoutNotes.map(function (n) { var p = n.split(': '); return '<div class="card"><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1].charAt(0).toUpperCase() + p[1].slice(1)) + '</p></div>'; }).join('') + '</div>' +
      '</div></section>' +
      '<section class="sec sec--blue"><div class="wrap narrow"><div class="sec__head"><p class="kick kick--light">Tryout sign up</p><h2>Get on the list for the next date</h2><p class="lead">Tell us about your player. A coach follows up with the next tryout or a private look.</p></div>' +
      '<form class="form form--dark sample-form" data-done="You are on the tryout list">' +
      '<fieldset><legend>Age group</legend><div class="pick">' + ['8U', '10U', '12U', '14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 3 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<div class="frow">' + field('Player name', 'player', 'text', 1) + field('Grad year', 'grad', 'text', 1, ' inputmode="numeric" maxlength="4"') + '</div>' +
      '<div class="frow">' + field('Positions', 'pos') + field('Current team', 'team') + '</div>' +
      '<div class="frow">' + field('Parent or guardian', 'parent', 'text', 1) + field('Phone', 'phone', 'tel', 1) + '</div>' +
      field('Email', 'email', 'email', 1) +
      '<button class="btn btn--white btn--full" type="submit">Sign up for tryouts</button><p class="form__note">Sample form. Nothing is sent.</p></form>' +
      '<p class="alt">Already offered a spot? <a href="register.html">Register your player</a></p></div></section>';
  };

  P.register = function () {
    return head('Register', 'Accept your spot', 'For players who have been offered a place on a Prospex team. One form, done from a phone.') +
      '<section class="sec"><div class="wrap narrow">' +
      '<form class="form sample-form" data-done="Registration received">' +
      '<fieldset><legend>1. Team</legend>' + select('Team offered', 'team', D.teams.map(function (t) { return t.name + (t.age && t.name.indexOf(t.age) < 0 ? ' ' + t.age : ''); }), 1) + '</fieldset>' +
      '<fieldset><legend>2. Player</legend><div class="frow">' + field('First name', 'first', 'text', 1) + field('Last name', 'last', 'text', 1) + '</div>' +
      '<div class="frow">' + field('Grad year', 'grad', 'text', 1, ' inputmode="numeric" maxlength="4"') + field('Positions', 'pos') + '</div>' +
      '<div class="frow">' + select('Jersey size', 'jersey', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 1) + field('Number wanted', 'num', 'text', 0, ' inputmode="numeric" maxlength="2"') + '</div></fieldset>' +
      '<fieldset><legend>3. Parent or guardian</legend><div class="frow">' + field('Name', 'parent', 'text', 1) + field('Phone', 'phone', 'tel', 1) + '</div>' + field('Email', 'email', 'email', 1) + '</fieldset>' +
      '<fieldset><legend>4. Club fees</legend><div class="fee"><div><b>Season fee</b><span>Set by the club for each team ' + sampleTag('Sample: not posted') + '</span></div><div><b>Payment</b><span>No card is taken on this sample. The live form can send families to the club\'s payment link.</span></div></div>' +
      '<label class="check"><input type="checkbox" required><span>I agree to the Prospex player and parent expectations.</span></label></fieldset>' +
      '<button class="btn btn--blue btn--full" type="submit">Submit registration</button><p class="form__note">Sample form. Nothing is sent and no payment is taken.</p></form></div></section>';
  };

  P.training = function () {
    var T = D.training;
    return '<section class="phead phead--train"><div class="wrap"><p class="kick">Training · ' + esc(T.place) + ', Arab, Alabama</p><h1>' + esc(T.name) + '</h1><p class="phead__sub">' + esc(T.line) + ' Small group work that builds the complete player.</p></div></section>' +
      '<section class="sec"><div class="wrap">' +
      '<div class="cols3">' + T.pillars.map(function (p, i) { return '<div class="card card--num"><span class="card__n">0' + (i + 1) + '</span><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="tinfo"><div><h3>Training days</h3><p><b>' + esc(T.days) + '</b></p><p>6:00 to 7:30 PM<br>7:30 to 9:00 PM</p><p class="note">' + esc(T.start) + '</p></div>' +
      '<div><h3>Location</h3><p><b>' + esc(T.place) + '</b></p><p>' + esc(T.addr) + '</p><a class="more" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(T.addr) + '">Directions</a></div>' +
      '<div><h3>Training includes</h3><ul class="ticks">' + T.includes.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><button class="more" data-lb="' + T.flyer + '" data-cap="Club flyer, Softball Explosion Training">See the club flyer</button></div></div>' +
      '</div></section>' +
      '<section class="sec sec--blue"><div class="wrap narrow"><div class="sec__head"><p class="kick kick--light">Training sign up</p><h2>Pick your sessions</h2></div>' +
      '<form class="form form--dark" id="trainForm">' +
      '<fieldset><legend><i>1</i> Player\'s age group</legend><div class="pick">' + T.ages.map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend><i>2</i> Tap your weekly sessions</legend><div class="slots">' + T.slots.map(function (s, i) { return '<label><input type="checkbox" name="slot" value="' + i + '"><span><b>' + s[0] + '</b>' + s[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend><i>3</i> How long</legend><div class="pick">' + T.blocks.map(function (b, i) { return '<label><input type="radio" name="weeks" value="' + b + '"' + (i === 0 ? ' checked' : '') + '><span>' + b + ' weeks</span></label>'; }).join('') + '</div></fieldset>' +
      '<div class="total" aria-live="polite"><div><span id="tLine">Pick at least one session</span><small>' + sampleTag('Sample price') + ' $' + T.samplePrice + ' a session. The club does not post a price.</small></div><b id="tSum">$0</b></div>' +
      '<fieldset><legend><i>4</i> Player and parent</legend><div class="frow">' + field('Player name', 'player', 'text', 1) + field('Grad year', 'grad', 'text', 1, ' inputmode="numeric" maxlength="4"') + '</div>' +
      '<div class="frow">' + field('Parent or guardian', 'parent', 'text', 1) + field('Phone', 'phone', 'tel', 1) + '</div>' + field('Email', 'email', 'email', 1) + '</fieldset>' +
      '<p class="form__err" id="tErr" hidden>Pick at least one session first.</p>' +
      '<button class="btn btn--white btn--full" type="submit">Reserve my sessions</button><p class="form__note">Sample form. Nothing is sent and no payment is taken.</p></form></div></section>';
  };

  P.about = function () {
    var staff = D.staff.map(function (s) {
      return '<article class="bio">' + (s.photo ? '<div class="bio__ph">' + ph(s.photo, s.n, '4/5', s.pos) + '</div>' : '<div class="bio__ph bio__ph--mono"><span>' + esc(initials(s.n)) + '</span></div>') +
        '<div class="bio__b"><h2>' + esc(s.n) + '</h2><p class="bio__role">' + esc(s.role) + '</p>' + s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div></article>';
    }).join('');
    var cs = D.coaches.map(function (c) {
      var t = teamById(c.team);
      return '<a class="ccard" href="team.html?t=' + t.id + '">' + avatar(c.n, c.photo, c.pos) + '<div><b>' + esc(c.n) + '</b><span>' + esc(t.name + (t.name.indexOf(t.age) < 0 ? ' ' + t.age : '')) + '</span>' + (c.alum ? '<small>Alumni list: ' + esc(c.alum) + '</small>' : '') + '</div></a>';
    }).join('');
    return head('About Prospex', 'Since 2014', esc(D.about[0])) +
      '<section class="sec"><div class="wrap split split--top"><div class="split__photo">' + ph(thumb('program'), 'Prospex teams together', '3/2', '50% 45%') + '</div>' +
      '<div class="split__copy">' + D.about.slice(1).map(function (p, i) { return '<p' + (i === 0 ? ' class="lead"' : '') + '>' + esc(p) + '</p>'; }).join('') + '</div></div></section>' +
      '<section class="facts facts--line"><div class="wrap facts__in">' + D.facts.map(function (f) { return '<div class="fact"><b>' + esc(f.big) + '</b><span>' + esc(f.small) + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><p class="kick">Our team</p><h2>Leadership</h2></div>' + staff + '</div></section>' +
      '<section class="sec sec--chalk"><div class="wrap"><div class="sec__head"><p class="kick">In the dugout</p><h2>Team coaches</h2></div><div class="cgrid">' + cs + '</div>' +
      '<p class="note">Coaches as listed on the club\'s team pages. A photo shows only where the club posts one with the name.</p></div></section>';
  };

  P.photos = function () {
    return head('Photos', 'From the field', 'Photos from the club\'s own site. Tap one to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) {
        return '<button class="shot' + (p.w / p.h > 1.45 ? ' shot--wide' : '') + '" data-lb="' + photo(p.f) + '" data-cap="' + esc(p.c) + '">' + ph(thumb(p.f), p.c, p.w + '/' + p.h, '', 'ph--eager') + '<span>' + esc(p.c) + '</span></button>';
      }).join('') + '</div></div></section>';
  };

  P.news = function () {
    return head('News', 'Club news', 'Announcements from the Prospex staff.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) {
        return '<article class="news">' + (n.photo ? ph(thumb(n.photo), n.title, '1141/842', '50% 40%') : '') + '<p class="news__d">' + esc(n.date) + '</p><h2>' + esc(n.title) + '</h2><p>' + esc(n.text) + '</p><a class="more" href="' + n.link + '">' + esc(n.cta) + '</a><p class="note">' + esc(n.src) + '</p></article>';
      }).join('') + '</div></section>';
  };

  P.contact = function () {
    return head('Contact', 'Talk to Prospex', 'Questions about a team, a tryout or training.') +
      '<section class="sec"><div class="wrap tlay"><div class="tlay__main">' +
      '<form class="form sample-form" data-done="Message ready">' + '<div class="frow">' + field('Name', 'name', 'text', 1) + field('Email address', 'email', 'email', 1) + '</div>' +
      select('What is this about', 'topic', ['Tryouts', 'A team', 'Training', 'College recruiting', 'Something else']) +
      '<label class="f"><span>Message</span><textarea name="msg" rows="5" required></textarea></label>' +
      '<button class="btn btn--blue btn--full" type="submit">Send</button><p class="form__note">Sample form. Nothing is sent.</p></form>' +
      '</div><aside class="tlay__side"><div class="coach coach--big">' + avatar(D.contact.name, 'img/staff/alex-howard.webp', '50% 22%') + '<div><b>' + esc(D.contact.name) + '</b><small>' + esc(D.contact.role) + '</small></div></div>' +
      '<p class="cline">' + tel(D.contact.phone) + '</p><p class="cline"><a href="mailto:' + D.contact.email + '">' + D.contact.email + '</a></p>' +
      '<h2 class="h3">Follow us for news and updates</h2><div class="soc">' + D.social.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + s.n + '</a>'; }).join('') + '</div>' +
      '<h2 class="h3">Team coaches</h2><p class="note">Each team page lists its coaches and their numbers.</p><a class="more" href="teams.html">Find a team</a></aside></div></section>';
  };

  /* ---------- render ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + lightbox();

  /* menu */
  var mb = document.getElementById('menuBtn'), dr = document.getElementById('drawer');
  mb.addEventListener('click', function () { var open = dr.hidden; dr.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]');
    if (b) { lbImg.src = b.getAttribute('data-lb'); lbImg.alt = b.getAttribute('data-cap') || ''; lbCap.textContent = b.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); return; }
    if (e.target === lb || e.target.id === 'lbX') closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* segmented buttons */
  function seg(id, cb) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; [].forEach.call(el.children, function (c) { c.classList.toggle('on', c === b); }); cb(b.getAttribute('data-v')); });
  }

  /* players board filters */
  var pg = document.getElementById('pgrid');
  if (pg) {
    var st = { yr: '', tm: '', q: '' }, cnt = document.getElementById('pcount');
    var apply = function () {
      var n = 0;
      [].forEach.call(pg.children, function (c) {
        var ok = (!st.yr || c.getAttribute('data-yr') === st.yr) && (!st.tm || c.getAttribute('data-team') === st.tm) && (!st.q || c.getAttribute('data-q').indexOf(st.q) >= 0);
        c.hidden = !ok; if (ok) n++;
      });
      cnt.textContent = n + (n === 1 ? ' player' : ' players') + ' shown';
    };
    seg('pyr', function (v) { st.yr = v; apply(); }); seg('ptm', function (v) { st.tm = v; apply(); });
    document.getElementById('pq').addEventListener('input', function (e) { st.q = e.target.value.trim().toLowerCase(); apply(); });
    apply();
  }
  /* alumni search */
  var ag = document.getElementById('agrid');
  if (ag) document.getElementById('aq').addEventListener('input', function (e) {
    var v = e.target.value.trim().toLowerCase(), n = 0;
    [].forEach.call(ag.children, function (c) { var ok = !v || c.getAttribute('data-q').indexOf(v) >= 0; c.hidden = !ok; if (ok) n++; });
    document.getElementById('acount').textContent = v ? n + ' of ' + AL.length + ' alumni' : AL.length + ' alumni listed by the club';
  });
  /* schedule team switch */
  seg('stm', function (v) { [].forEach.call(document.querySelectorAll('.spanel'), function (p) { p.hidden = p.getAttribute('data-t') !== v; }); });

  /* sample forms */
  [].forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.outerHTML = done(f.getAttribute('data-done')); });
  });
  var tf = document.getElementById('trainForm');
  if (tf) {
    var T = D.training, line = document.getElementById('tLine'), sum = document.getElementById('tSum'), err = document.getElementById('tErr');
    var calc = function () {
      var n = tf.querySelectorAll('input[name=slot]:checked').length, w = +tf.querySelector('input[name=weeks]:checked').value;
      line.textContent = n ? n + (n === 1 ? ' session' : ' sessions') + ' a week for ' + w + ' weeks' : 'Pick at least one session';
      sum.textContent = '$' + (n * w * T.samplePrice);
      if (n) err.hidden = true;
      return n;
    };
    tf.addEventListener('change', calc);
    tf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!calc()) { err.hidden = false; err.scrollIntoView({ block: 'center' }); return; }
      var txt = line.textContent + ', ' + sum.textContent + ' (sample price)';
      tf.outerHTML = done('Sessions reserved').replace('</h3>', '</h3><p class="done__sum">' + esc(txt) + '</p>');
    });
  }
})();
