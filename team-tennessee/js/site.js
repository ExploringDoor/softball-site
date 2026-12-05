/* Team Tennessee Softball sample: renders every page from js/data.js and js/rosters.js. No build step. */
(function () {
  var D = window.TT, R = window.TT_ROSTERS, C = D.club, T = D.tryout;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var GRADS = ['2027', '2028', '2029', '2030', '2031'];
  /* From Brett Ellison's bio on the club's Lessons page. */
  var HELPED = 'Founder Brett Ellison has helped over 30 players reach their goal of playing college softball through his 18u College Exposure teams.';
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function player(id) { return R.players.filter(function (p) { return p.id === id; })[0]; }
  function own(id) { return R.players.filter(function (p) { return p.team === id; }); }
  /* A team's list as the club posts it: its own players plus any the club's page also lists (shown with the number used there). */
  function roster(id) {
    var list = own(id).map(function (p) { return { p: p, num: p.num }; });
    (R.also[id] || []).forEach(function (a) { var p = player(a[0]); if (p) list.push({ p: p, num: a[1], also: 1 }); });
    return list.sort(function (a, b) { return (+a.num) - (+b.num) || (a.num.length - b.num.length); });
  }
  var hsTeams = D.teams.filter(function (t) { return t.hs; }), ythTeams = D.teams.filter(function (t) { return !t.hs; });
  function hsPlayers() { return R.players.filter(function (p) { return team(p.team).hs; }); }
  function gradMatch(p, g) { return p.grad ? p.grad === g : team(p.team).years.indexOf(+g) > -1; }
  function gradLabel(p) { return p.grad ? 'Class of ' + p.grad : team(p.team).big + ' team'; }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return MONTH[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function span(e) { var a = dt(e.start), b = dt(e.end); if (e.start === e.end) return DAY[a.getDay()] + ', ' + MONTH[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear(); return DAY[a.getDay()] + ' to ' + DAY[b.getDay()] + ', ' + MONTH[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTH[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear(); }
  function eventsFor(t) { return D.events.filter(function (e) { return e.sample && (e.who === 'all' || (e.who === 'hs') === !!t.hs); }); }
  function shortlist() { return sget('tt_list') || []; }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function first(n) { return n.split(' ')[0]; }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function pic(src, ratio, pos, alt, cls) { return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }
  function isCommit(p) { return p.commit && p.commit !== 'Uncommitted'; }

  /* The club motif: the three stars from the Tennessee flag, the same mark that sits on the T of the club's logo. */
  function starPath(cx, cy, r, rot) {
    var d = '';
    for (var i = 0; i < 10; i++) { var a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.42 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2); }
    return d + 'Z';
  }
  var STARS = starPath(17.5, 16, 8.4, -108) + starPath(33, 22.5, 8.4, -72) + starPath(20, 33.5, 8.4, -126);
  function tristar(cls) { return '<svg class="ts ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24"/><path d="' + STARS + '"/></svg>'; }
  function sock(cls) { return '<div class="sock ' + (cls || '') + '" aria-hidden="true"></div>'; }
  function kick(t) { return '<p class="kick">' + tristar() + '<span>' + t + '</span></p>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['commits.html', 'Next Level'], ['schedule.html', 'Schedule'], ['about.html', 'Coaches'], ['facility.html', 'Facility'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'players.html', register: 'tryouts.html' };
  function header() {
    var here = CUR[page] || (page === 'home' ? '' : page + '.html');
    return '<a class="bar" href="tryouts.html"><span class="wrap bar__in"><b>Tryouts</b><span>Sat, Dec 12 &middot; 1:00 PM<em> &middot; ' + T.team + '</em></span><i>Sign up</i></span></a>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Team Tennessee Softball home"><img src="img/logo.webp" width="900" height="472" alt="Team Tennessee"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta' + (page === 'tryouts' ? ' on' : '') + '" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo.webp" width="900" height="472" alt="Team Tennessee"><button id="menuClose" aria-label="Close menu">Close</button></div>' +
      '<nav aria-label="Menu"><a class="sheet__hot" href="tryouts.html">Tryouts<small>Sat, Dec 12 &middot; 1:00 PM</small></a><a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="register.html">Register</a></nav>' +
      '<a class="sheet__call" href="' + tel(C.phone) + '">Call ' + C.contact + '<b>' + C.phone + '</b></a></div>';
  }
  function footer() {
    return '<footer class="ft">' + sock() + '<div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/logo.webp" width="900" height="472" alt="Team Tennessee" loading="lazy"><p class="ft__motto">' + C.motto + '</p><p>' + esc(C.intro) + '</p></div>' +
      '<div class="ft__col"><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Recruiting</a><a href="commits.html">Next Level</a><a href="schedule.html">Schedule</a><a href="about.html">Coaches</a><a href="facility.html">Facility</a></div>' +
      '<div class="ft__col"><h4>Families</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="facility.html#lessons">Lessons</a><a href="facility.html#store">Team store</a><a href="news.html">News</a><a href="photos.html">Photos</a></div>' +
      '<div class="ft__col"><h4>Contact</h4><span>' + C.contact + ', Founder and Coach</span><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><span>' + C.address + '</span><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></div>' +
      '</div><div class="ft__fine"><div class="wrap">Sample site built for Team Tennessee Softball by Main Line Web Design. Not the club\'s official site.</div></div></footer>';
  }
  function pageHead(k, title, sub) {
    return '<section class="ph"><div class="wrap">' + kick(k) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + sock() + '</section>';
  }
  function coachLine(t) { var c = t.coaches.map(function (c) { return c.name; }); return c.length ? (c[0].indexOf('Coach') === 0 ? c[0] : 'Coach ' + c.join(', ')) : 'Coaches post here'; }
  function teamCard(t) {
    var n = roster(t.id).length;
    return '<a class="tc' + (t.hs ? ' tc--hs' : '') + '" href="team.html?t=' + t.id + '"><span class="tc__big jn">' + t.big + '</span><span class="tc__body"><b>' + esc(t.name) + '</b><span>' + esc(t.desc) + '</span><span>' + esc(coachLine(t)) + '</span></span><em>' + (n ? n + ' players posted' : 'Roster posts here') + '</em></a>';
  }
  function chip(p) { return p.commit ? '<span class="chip' + (isCommit(p) ? ' chip--c' : '') + '">' + esc(p.commit) + '</span>' : ''; }
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + esc(p.name) + (on ? ' from' : ' to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"/></svg></button>'; }
  function face(p, cls) { return p.photo ? '<span class="fc ' + (cls || '') + '"><img src="' + p.photo + '" alt="' + esc(p.name) + '" loading="lazy"></span>' : '<span class="fc fc--n ' + (cls || '') + '"><b class="jn">' + esc(p.num) + '</b></span>'; }
  /* roster tile: photo (or the jersey number), name, what the club posts */
  function tile(it, link) {
    var p = it.p, meta = [p.pos, p.grad ? p.grad : ''].filter(Boolean).join(' &middot; ');
    var inner = '<span class="rt__ph">' + (p.photo ? '<img src="' + p.photo + '" alt="' + esc(p.name) + '" loading="lazy">' : '<b class="jn">' + esc(it.num) + '</b>') + '</span>' +
      '<span class="rt__body"><span class="rt__n">#' + esc(it.num) + '</span><b>' + esc(p.name) + '</b>' + (meta ? '<span>' + meta + '</span>' : '') + (p.school && link ? '<span>' + esc(p.school) + '</span>' : '') + chip(p) + (it.also ? '<span class="rt__also">Also on Smith 29/30</span>' : '') + '</span>';
    return link ? '<a class="rt" href="player.html?p=' + p.id + '">' + inner + '</a>' : '<div class="rt">' + inner + '</div>';
  }
  function rowItem(it, link) {
    var p = it.p, meta = [p.pos, p.school, p.grad].filter(Boolean).map(esc).join(' &middot; ');
    var inner = '<span class="rr__num jn">' + esc(it.num) + '</span>' + (p.photo ? '<span class="fc fc--sm"><img src="' + p.photo + '" alt="" loading="lazy"></span>' : '') + '<span class="rr__who"><b>' + esc(p.name) + '</b>' + (meta ? '<span>' + meta + '</span>' : '') + '</span>' + (link ? '<span class="rr__go">Player page</span>' : '');
    return link ? '<a class="rr" href="player.html?p=' + p.id + '">' + inner + '</a>' : '<div class="rr">' + inner + '</div>';
  }
  function eventRow(e) {
    var a = dt(e.start);
    return '<div class="ev' + (e.real ? ' ev--real' : '') + '"><span class="ev__date"><b>' + MONTH[a.getMonth()].slice(0, 3) + '</b><i>' + a.getDate() + '</i></span><span class="ev__body"><b>' + esc(e.name) + '</b><span>' + span(e) + (e.time ? ', ' + e.time : '') + '</span><span>' + esc(e.place) + '</span></span><span class="ev__tag">' + (e.real ? '<a class="btn btn--sm" href="tryouts.html">Sign up</a>' : (e.who === 'hs' ? '<i>High school teams</i>' : e.who === 'yth' ? '<i>Younger teams</i>' : '<i>All teams</i>') + sample()) + '</span></div>';
  }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, rows) { return '<div class="fld"><label for="' + id + '">' + label + ' <small>optional</small></label><textarea id="' + id + '" name="' + id + '" rows="' + (rows || 4) + '"></textarea></div>'; }
  function contactCard(k) {
    return '<div class="cc"><img src="img/staff/brett.webp" width="720" height="900" alt="Brett Ellison" loading="lazy"><div>' + kick(k || 'Club contact') + '<h3>' + C.contact + '</h3><span>Founder and Coach</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>';
  }
  /* The tryout, exactly as the club's December 3 Facebook flyer gives it. */
  function tryCard(full) {
    return '<div class="try"><div class="try__date"><span>Sat</span><b class="jn jn--dk">12</b><span>December 2026</span></div>' +
      '<div class="try__body"><p class="try__k">' + tristar() + 'Next tryout</p><h2>' + T.team + ' tryouts</h2><p class="try__f">' + T.forming + '</p>' +
      '<dl><div><dt>When</dt><dd>' + T.day + '<br>' + T.time + '</dd></div><div><dt>Where</dt><dd>' + T.place + '<br>' + T.city + '</dd></div><div><dt>Questions</dt><dd>Call ' + T.call + '<br><a href="' + tel(T.phone) + '">' + T.phone + '</a></dd></div></dl>' +
      '<div class="row">' + (full ? '<a class="btn" href="#signup">Sign up below</a>' : '<a class="btn" href="tryouts.html#signup">Sign up</a>') + '<a class="btn btn--line" href="' + T.map + '" target="_blank" rel="noopener">Directions</a><button class="btn btn--line" data-lb="' + T.flyer + '" data-cap="The club\'s tryout flyer, posted on Facebook December 3, 2026">See the flyer</button></div></div></div>';
  }
  function tryoutCta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + kick('Tryouts') + '<h2>Saturday, December 12 at 1:00 PM</h2><p>' + T.team + ', ' + T.forming.toLowerCase() + '. ' + T.place + ', ' + T.city + '. Questions? Call ' + T.call + ' at ' + T.phone + '.</p></div><div class="row"><a class="btn btn--dk" href="tryouts.html#signup">Sign up for the tryout</a><a class="btn btn--line2" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></section>';
  }
  function commitCard(c) {
    return '<button class="cm" data-lb="' + c.card + '" data-cap="' + esc(c.name + ', ' + c.college) + '">' + pic(c.photo, '1/1', '50% 30%', c.name) + '<span class="cm__b"><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span>' + (c.st ? '<em>' + c.st + (c.tt ? ' &middot; Team TN ' + c.tt : '') + '</em>' : '') + '</span></button>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var faces = hsPlayers().filter(function (p) { return p.photo && p.commit === 'Uncommitted'; }).slice(0, 8);
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="tri3" aria-label="Team Tennessee players in action">' +
      '<span class="tri3__t"><img src="img/photos/runner.webp" alt="A Team Tennessee runner heads for home" style="object-position:48% 22%"></span>' +
      '<span class="tri3__t"><img src="img/photos/pitcher.webp" alt="A Team Tennessee pitcher winds up" style="object-position:46% 30%"></span>' +
      '<span class="tri3__t"><img src="img/photos/swing.webp" alt="A Team Tennessee batter makes contact" style="object-position:41% 0"></span></div>' +
      '<div class="hero__txt">' + kick(C.area) + '<h1><span>Faith<i>.</i></span> <span>Family<i>.</i></span> <span>Softball<i>.</i></span></h1><p class="hero__sub">' + esc(C.intro) + '</p>' +
      '<div class="row"><a class="btn" href="tryouts.html">Tryouts Dec 12</a><a class="btn btn--line" href="teams.html">See the 15 teams</a></div></div>' +
      '</div><div class="wrap hero__try">' + tryCard() + '</div>' + sock() + '</section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('2026 to 2027') + '<h2>Find your team</h2></div><a class="more" href="teams.html">All 15 teams</a></div>' +
      '<h3 class="grp">High school teams <span>2027 to 2031 grads</span></h3><div class="tcg">' + hsTeams.map(teamCard).join('') + '</div>' +
      '<h3 class="grp">Younger teams <span>2013 birth year to 2038 grads</span></h3><div class="tcg tcg--sm tcg--mini">' + ythTeams.map(teamCard).join('') + '</div></div></section>' +

      '<section class="band"><a class="band__pic" href="news.html#owl-city"><img src="img/photos/owl-city.webp" width="1440" height="640" alt="Team TN Ellison 27/28 players and coaches hold up their Owl City shirts" loading="lazy"></a>' +
      '<div class="wrap band__cap"><b>Ellison 27/28 at Owl City, November 2026.</b> 66 runs in six games and undefeated in pool play. <a href="news.html#owl-city">Read the post</a></div></section>' +

      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('For college coaches') + '<h2>Every posted high school player has her own page</h2></div><a class="more" href="players.html">Open the players board</a></div>' +
      '<p class="lead">Pick a grad year. Each player page shows her photo, number, positions, school and commitment status as the club posts them, with her coach\'s number one tap away.</p>' +
      '<div class="gy">' + GRADS.map(function (g) { var n = hsPlayers().filter(function (p) { return gradMatch(p, g); }).length; return '<a href="players.html?g=' + g + '"><b class="jn jn--w">' + g + '</b><span><i>' + n + '</i> posted</span></a>'; }).join('') + '</div>' +
      '<div class="fcrow">' + faces.map(function (p) { return '<a href="player.html?p=' + p.id + '">' + face(p) + '<b>' + esc(p.name) + '</b><span>' + esc(p.pos) + ' &middot; ' + p.grad + '</span><em>Uncommitted</em></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Next Level Players') + '<h2>From Team Tennessee to college softball</h2></div><a class="more" href="commits.html">All 24 players</a></div>' +
      '<div class="cmg cmg--home">' + D.commits.filter(function (c) { return ['hailey-brooks', 'gatlyn-greeson', 'grace-clemmer', 'emily-mcdonald', 'macee-shults', 'laney-barber'].indexOf(c.id) > -1; }).map(commitCard).join('') + '</div>' +
      '<p class="fine">Tap a player to see the club\'s own announcement.</p></div></section>' +

      '<section class="sec sec--ink"><div class="wrap two"><div>' + kick('Mission and purpose') + '<h2>' + esc(D.mission.title) + '</h2><ol class="mis">' + D.mission.points.slice(0, 3).map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol><a class="more more--lt" href="about.html">Read all six and meet the board</a></div>' +
      '<figure class="circ"><a href="photos.html">' + pic('img/photos/circle.webp', '4/5', '50% 50%', 'Team Tennessee players lie in a circle with their hands together') + '</a><figcaption>&ldquo;' + esc(D.quote.text) + '&rdquo;<span>' + esc(D.quote.by) + '</span></figcaption></figure></div></section>' +

      '<section class="sec"><div class="wrap two"><div>' + kick('The TT facility') + '<h2>Turf, cages and private lessons in Powell</h2><p>Two turf areas, four cages and tees at ' + C.address + '. ' + esc(D.lessonsIntro.split('. ')[0]) + '.</p>' +
      '<div class="sp">' + D.spaces.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div><div class="row"><a class="btn" href="facility.html">See the facility</a><a class="btn btn--line" href="facility.html#lessons">Private lessons</a></div></div>' +
      '<div class="ins">' + D.instructors.map(function (s) { return '<a href="facility.html#' + s.id + '"><img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy"><span><b>' + esc(s.name) + '</b><i>' + esc(s.teaches.join(', ')) + '</i></span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('From the club') + '<h2>News</h2></div><a class="more" href="news.html">All news</a></div>' +
      '<div class="nwg">' + D.news.filter(function (n) { return !n.face && !n.tall; }).map(function (n) { return '<a class="nwc" href="news.html#' + n.id + '">' + pic(n.photo, n.id === 'owl-city' ? '9/4' : '4/3', '50% 50%', '') + '<span class="nwc__d">' + longDate(n.date) + '</span><b>' + esc(n.title) + '</b></a>'; }).join('') + '</div></div></section>' +
      tryoutCta();
  };

  P.teams = function () {
    return pageHead('2026 to 2027', 'Teams', 'All 15 Team Tennessee teams. Pick one for its coaches and roster.') +
      '<section class="sec"><div class="wrap"><h2 class="grp grp--h2">High school teams <span>2027 to 2031 grads</span></h2><div class="tcg">' + hsTeams.map(teamCard).join('') + '</div>' +
      '<h2 class="grp grp--h2">Younger teams <span>2013 birth year to 2038 grads</span></h2><div class="tcg tcg--sm">' + ythTeams.map(teamCard).join('') + '</div>' +
      '<p class="fine">Team names are the ones in the club\'s own Teams menu.</p></div></section>' +
      '<section class="sec sec--sky"><div class="wrap two"><div>' + kick('For college coaches') + '<h2>Looking for a grad year?</h2><p>The players board lists every posted player on a high school team. Filter by grad year, team or commitment status.</p><a class="btn" href="players.html">Open the players board</a></div>' +
      '<div class="gy gy--side">' + GRADS.map(function (g) { return '<a href="players.html?g=' + g + '"><b class="jn jn--w">' + g + '</b></a>'; }).join('') + '</div></div></section>' + tryoutCta();
  };

  P.team = function () {
    var t = team(q.get('t')) || D.teams[0], ros = roster(t.id), ev = eventsFor(t), withPh = ros.filter(function (it) { return it.p.photo; }).length;
    document.title = 'TT ' + t.name + ' | Team Tennessee Softball';
    var tiles = ros.length && withPh / ros.length >= 0.4;
    var staff = t.coaches.length ? '<div class="stf">' + t.coaches.map(function (c) { return '<div class="stf__c">' + (c.photo ? '<img src="' + c.photo + '" alt="' + esc(c.name) + '" loading="lazy">' : '<span class="stf__i">' + tristar() + '</span>') + '<span><b>' + esc(c.name.indexOf('Coach') === 0 ? c.name : 'Coach ' + c.name) + '</b>' + (c.line ? '<i>' + esc(c.line) + '</i>' : '') + (c.phone ? '<a href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + '</span></div>'; }).join('') + '</div>' : '';
    var rosterHtml = ros.length ? (tiles ? '<div class="rtg">' + ros.map(function (it) { return tile(it, t.hs); }).join('') + '</div>' : '<div class="rrg">' + ros.map(function (it) { return rowItem(it, t.hs); }).join('') + '</div>') + (t.note ? '<p class="fine">' + esc(t.note) + '</p>' : '') :
      '<div class="empty">' + tristar() + '<div><b>Roster posts here</b><span>The club has not posted the TT ' + esc(t.name) + ' roster yet. When the coach adds the players, each one shows up on this page' + (t.hs ? ' with a page a college coach can open.' : '.') + '</span></div></div>';
    return '<section class="ph ph--team"><div class="wrap th"><span class="th__big jn jn--w">' + t.big + '</span><div><p class="crumb"><a href="teams.html">Teams</a> / ' + (t.hs ? 'High school' : 'Younger teams') + '</p><h1>TT ' + esc(t.name) + '</h1><p class="ph__sub">' + esc(t.desc) + (ros.length ? '. ' + ros.length + ' players posted.' : '') + '</p></div></div>' + sock() + '</section>' +
      (t.photo ? '<section class="tph"><div class="wrap"><button class="widepic" data-lb="' + t.photo.src + '" data-cap="' + esc(t.photo.cap) + '"><img src="' + t.photo.src + '" width="' + t.photo.w + '" height="' + t.photo.h + '" alt="' + esc(t.photo.cap) + '"></button><p class="fine">' + esc(t.photo.cap) + '</p></div></section>' : '') +
      '<section class="sec' + (t.photo ? ' sec--tight' : '') + '"><div class="wrap">' + (staff ? '<div class="sh"><div>' + kick('Coaches') + '<h2>Staff</h2></div></div>' + staff : '') +
      '<div class="sh' + (staff ? ' sh--gap' : '') + '"><div>' + kick(t.roster || 'Roster') + '<h2>Roster</h2></div>' + (t.hs && ros.length ? '<a class="more" href="players.html?t=' + t.id + '">Open on the players board</a>' : '') + '</div>' + rosterHtml + '</div></section>' +
      (t.verse ? '<section class="sec sec--ink sec--verse"><div class="wrap narrow"><p class="verse">' + esc(t.verse[1]) + '</p><p class="verse__r">' + esc(t.verse[0]) + '</p></div></section>' : '') +
      (t.sponsors ? '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Thank you') + '<h2>TT Perry sponsors</h2></div><button class="more" data-lb="img/misc/perry-sponsors.webp" data-cap="The team\'s sponsor graphic">See the team\'s graphic</button></div><ul class="spn">' + D.sponsors.map(function (s) { return '<li><b>' + esc(s[0]) + '</b>' + (s[1] ? '<span>' + esc(s[1]) + ', TN</span>' : '') + '</li>'; }).join('') + '</ul></div></section>' : '') +
      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('2027') + '<h2>Schedule</h2></div><a class="more" href="schedule.html">Full schedule</a></div><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. These weekends are made up to show how a team schedule reads here.</p><div class="evs">' + ev.slice(0, 4).map(eventRow).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two"><div>' + kick('Questions about this team') + '<h2>Talk to the club</h2><p>For tryouts, roster spots or anything about TT ' + esc(t.name) + ', contact Brett Ellison.</p><a class="more" href="tryouts.html">Tryout information</a></div>' + contactCard() + '</div></section>';
  };

  P.players = function () {
    return pageHead('For college coaches', 'Players board', 'Every posted Team Tennessee player on a high school team. Tap a player for a page you can save and share.') +
      '<section class="sec"><div class="wrap"><div class="gyf" role="group" aria-label="Grad year"><button data-g="" class="on">All</button>' + GRADS.map(function (g) { return '<button data-g="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
      '<div class="flt"><div class="fld"><label for="fq">Search name, school or position</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All high school teams</option>' + hsTeams.filter(function (t) { return own(t.id).length; }).map(function (t) { return '<option value="' + t.id + '">TT ' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<label class="chk"><input type="checkbox" id="fu"> Uncommitted only</label><label class="chk"><input type="checkbox" id="fs"> My list only</label></div>' +
      '<p class="fine" id="count" aria-live="polite"></p><div id="board" class="bdg"></div>' +
      '<p class="fine">The board shows only what the club has published for each player. Where the club lists a team by grad years and not each player, the team\'s years are shown.</p></div></section>' +
      '<section class="sec sec--sky"><div class="wrap two"><div>' + kick('Want to see a player?') + '<h2>One call reaches the club</h2><p>' + HELPED + ' He can connect you with any player\'s coach and family.</p></div>' + contactCard() + '</div></section>';
  };
  var gSel = '';
  function boardRender() {
    var s = (document.getElementById('fq').value || '').toLowerCase().trim(), tid = document.getElementById('ft').value, un = document.getElementById('fu').checked, mine = document.getElementById('fs').checked, list = shortlist();
    var ps = hsPlayers().filter(function (p) {
      if (tid && p.team !== tid) return false; if (gSel && !gradMatch(p, gSel)) return false;
      if (un && p.commit !== 'Uncommitted') return false; if (mine && list.indexOf(p.id) < 0) return false;
      return !s || [p.name, p.school, p.pos, p.num, p.commit].join(' ').toLowerCase().indexOf(s) > -1;
    });
    document.getElementById('board').innerHTML = ps.map(function (p) {
      var t = team(p.team);
      return '<div class="bc"><a class="bc__main" href="player.html?p=' + p.id + '">' + face(p) + '<span class="bc__who"><b>' + esc(p.name) + '</b><span>' + [p.pos, gradLabel(p)].filter(Boolean).map(esc).join(' &middot; ') + '</span><span>' + [p.school, 'TT ' + t.name].filter(Boolean).map(esc).join(' &middot; ') + '</span>' + chip(p) + '</span></a>' + starBtn(p) + '</div>';
    }).join('') || '<div class="empty">' + tristar() + '<div><b>No players match</b><span>Clear a filter to see more.</span></div></div>';
    document.getElementById('count').textContent = ps.length + (ps.length === 1 ? ' player' : ' players') + (gSel ? ', ' + gSel + ' grads' : '') + (un ? ', uncommitted' : '') + (mine ? ', on my list' : '');
  }

  P.player = function () {
    var p = player(q.get('p')); if (!p || !team(p.team).hs) p = hsPlayers()[0];
    var t = team(p.team), ev = eventsFor(t), c0 = t.coaches[0], fn = first(p.name);
    document.title = p.name + ', TT ' + t.name + ' | Team Tennessee Softball';
    var facts = [['Team', 'TT ' + t.name], ['Grad year', p.grad || (t.desc + ' (team)')], ['Positions', p.pos], ['Bats / throws', p.bt], ['School', p.school], ['Number', '#' + p.num], ['Commitment', p.commit], ['Coach', t.coaches.map(function (c) { return c.name; }).join(', ')]].filter(function (f) { return f[1]; });
    var missing = [['grad year', p.grad], ['positions', p.pos], ['bats and throws', p.bt], ['school', p.school]].filter(function (f) { return !f[1]; }).map(function (f) { return f[0]; });
    var coachBox = '<div class="cc cc--col">' + kick('To recruit ' + esc(fn)) + (c0 && c0.phone ? '<h3>Call her coach</h3><span>' + esc(c0.name) + ', TT ' + esc(t.name) + '</span><a class="cc__big" href="' + tel(c0.phone) + '">' + c0.phone + '</a>' + t.coaches.slice(1).filter(function (c) { return c.phone; }).map(function (c) { return '<span class="cc__sep">' + esc(c.name) + '</span><a href="' + tel(c.phone) + '">' + c.phone + '</a>'; }).join('') + '<span class="cc__sep">Club</span>' : '<h3>Contact the club</h3><span>' + C.contact + ', Founder and Coach</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a>') + '<a href="mailto:' + C.email + '?subject=' + encodeURIComponent(p.name + ', TT ' + t.name) + '">' + C.email + '</a></div>';
    return '<section class="ph ph--player"><div class="wrap pl">' + (p.photo ? '<span class="pl__ph"><img src="' + p.photo + '" alt="' + esc(p.name) + '"></span>' : '<span class="pl__ph pl__ph--n"><b class="jn jn--w">' + esc(p.num) + '</b></span>') +
      '<div class="pl__who"><p class="crumb"><a href="players.html">Players board</a> / <a href="team.html?t=' + t.id + '">TT ' + esc(t.name) + '</a></p><h1>' + esc(p.name) + '</h1>' +
      '<p class="pl__line"><b class="jn jn--w">#' + esc(p.num) + '</b><span>' + [p.pos, gradLabel(p), p.school].filter(Boolean).map(esc).join(' &middot; ') + '</span></p>' + chip(p) +
      '<div class="row">' + starBtn(p) + '<button class="btn btn--sm" id="share">Copy link to this page</button><button class="btn btn--line btn--sm" onclick="window.print()">Print</button></div></div></div>' + sock() + '</section>' +
      '<section class="sec"><div class="wrap two two--top"><div><div class="sh"><div>' + kick('Team Tennessee') + '<h2>Player details</h2></div></div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (missing.length ? '<p class="fine">Not posted by the club yet: ' + missing.join(', ') + '.</p>' : '') +
      '<div class="slots"><h3>Ready for the club to fill in</h3><ul><li><b>Measurables</b><span>Posts here after a testing day</span></li><li><b>Video</b><span>A link to game or skills video posts here</span></li><li><b>Academics</b><span>Shown only if her family chooses to share</span></li><li><b>Schedule</b><span>Where to watch her play this summer</span></li></ul></div></div>' +
      '<div>' + coachBox + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('Where to watch') + '<h2>TT ' + esc(t.name) + ' schedule</h2></div></div><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. These weekends are made up to show how it reads.</p><div class="evs">' + ev.slice(0, 4).map(eventRow).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap narrow">' + kick('Players and parents') + '<h2>Request an update</h2><p>See something that needs updated? Send a correction or new recruiting information and the club reviews it before it posts.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this request would go to the club for review."><div class="frm__g">' + field('u_name', 'Your name', 'text', 1) + field('u_email', 'Your email', 'email', 1) + field('u_pos', 'Positions') + field('u_bt', 'Bats / throws') + field('u_video', 'Video link', 'url') + field('u_commit', 'Commitment') + '</div>' + area('u_more', 'Anything else?', 3) + '<button class="btn" type="submit">Send update request</button></form></div></section>';
  };

  P.commits = function () {
    var cur = R.players.filter(isCommit);
    return pageHead('Next Level Players', 'From Team Tennessee to college softball', HELPED) +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('On the Ellison 27/28 roster now') + '<h2>Committed</h2></div><a class="more" href="team.html?t=ellison-2728">Full roster</a></div>' +
      '<div class="fcrow fcrow--c">' + cur.map(function (p) { return '<a href="player.html?p=' + p.id + '">' + face(p) + '<b>' + esc(p.name) + '</b><span>' + esc(p.pos) + ' &middot; ' + p.grad + '</span><em>' + esc(p.commit) + '</em></a>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('Signed and committed') + '<h2>Next Level Players</h2></div></div><div class="cmg">' + D.commits.map(commitCard).join('') + '</div>' +
      '<p class="fine">These are the 24 announcements on the club\'s Next Level Players page. Tap a player to see the club\'s own graphic with her words about her school.</p></div></section>' +
      '<section class="sec"><div class="wrap two two--top"><div>' + kick('Former TT Ellison coach') + '<h2>' + D.ashley.name + '</h2>' + D.ashley.text.map(function (p, i) { return '<p' + (i ? '' : ' class="lead"') + '>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="statbox"><h3>Five college seasons</h3><dl>' + D.ashley.stats.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl><p class="fine">Numbers as posted on the club\'s Next Level Players page.</p></div></div></section>' +
      '<section class="sec sec--ink"><div class="wrap two"><div>' + kick('Current players') + '<h2>See who is next</h2><p>The players board lists every posted player on a high school team, by grad year.</p><a class="btn" href="players.html">Open the players board</a></div><div class="gy gy--side gy--dk">' + GRADS.map(function (g) { return '<a href="players.html?g=' + g + '"><b class="jn jn--dk">' + g + '</b></a>'; }).join('') + '</div></div></section>' + tryoutCta();
  };

  P.schedule = function () {
    return pageHead('2026 to 2027', 'Schedule', 'Tryouts and tournament weekends, by team.') +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Coming up') + '<h2>On the calendar</h2></div></div><div class="evs">' + D.events.filter(function (e) { return e.real; }).map(eventRow).join('') + '</div>' +
      '<div class="sh sh--gap"><div>' + kick('2027 season') + '<h2>Tournament weekends</h2></div></div><p class="note">' + sample('Sample schedule') + ' The club has not posted 2027 dates yet. Every weekend below is made up to show how the schedule reads. Real events, fields and game times replace these.</p>' +
      '<div class="flt flt--one"><div class="fld"><label for="st">Team</label><select id="st"><option value="">All teams</option>' + D.teams.map(function (t) { return '<option value="' + t.id + '">TT ' + esc(t.name) + '</option>'; }).join('') + '</select></div></div><div class="evs" id="evs"></div></div></section>' + tryoutCta();
  };
  function schedRender() { var t = team(document.getElementById('st').value); document.getElementById('evs').innerHTML = (t ? eventsFor(t) : D.events.filter(function (e) { return e.sample; })).map(eventRow).join(''); }

  P.tryouts = function () {
    return pageHead('Become part of Team Tennessee', 'Tryouts', T.team + ' tryouts are Saturday, December 12. ' + T.forming + '.') +
      '<section class="sec sec--try2"><div class="wrap">' + tryCard(1) + '</div></section>' +
      '<section class="sec"><div class="wrap two two--top"><div>' + kick('How it works') + '<h2>Three steps</h2>' +
      '<ol class="steps"><li><b>Sign up</b><span>Fill out the form on this page so the coaches know who is coming.</span></li><li><b>Come to the tryout</b><span>' + T.day + ' at ' + T.time + '. ' + T.place + ', ' + T.city + '.</span></li><li><b>Questions?</b><span>Call ' + T.call + ' at <a href="' + tel(T.phone) + '">' + T.phone + '</a>.</span></li></ol>' +
      '<p class="fine">Date, time, place and phone number are from the club\'s tryout flyer, posted on Facebook December 3, 2026.</p></div>' +
      '<button class="flyer" data-lb="' + T.flyer + '" data-cap="The club\'s tryout flyer, posted on Facebook December 3, 2026"><img src="' + T.flyer + '" width="1080" height="1346" alt="Team Tennessee Ellison 29/30 tryouts flyer: Saturday, December 12, 2026, 1:00 PM, 1000 Francis Rd, Knoxville, TN" loading="lazy"><span>Tap to see the flyer full size</span></button></div></section>' +
      '<section class="sec sec--sky" id="signup"><div class="wrap narrow">' + kick('Tryout sign-up') + '<h2>Sign up for the tryout</h2><p>One form per player.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this sign-up would go straight to Coach Ellison."><h3>Player</h3><div class="frm__g">' + field('t_first', 'Player\'s first name', 'text', 1) + field('t_last', 'Player\'s last name', 'text', 1) + select('t_grad', 'Grad year', ['2029', '2030', 'Other'], 1) + field('t_pos', 'Primary positions', 'text', 1) + select('t_bt', 'Bats / throws', ['R/R', 'L/R', 'L/L', 'R/L', 'S/R']) + field('t_school', 'School') + field('t_team', 'Current or last travel team') + '</div>' +
      '<h3>Parent or guardian</h3><div class="frm__g">' + field('t_parent', 'Name', 'text', 1) + field('t_phone', 'Phone', 'tel', 1) + field('t_email', 'Email', 'email', 1) + '</div>' +
      select('t_which', 'Which tryout?', [T.team + ', Saturday, December 12 at 1:00 PM', 'Another Team Tennessee team (tell us which below)'], 1) + area('t_note', 'Anything the coaches should know?', 3) +
      '<label class="chk"><input type="checkbox" required> I am the parent or guardian and I give permission for my daughter to take part in the tryout.</label><button class="btn" type="submit">Send tryout sign-up</button><p class="fine">Sample form. It sends nothing.</p></form></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Other age groups') + '<h2>Ask about a spot on any team</h2></div><a class="more" href="teams.html">All 15 teams</a></div><p>Not a 2029 or 2030 grad? Pick a team to see its coaches, or call Brett Ellison at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p><div class="tlist">' + D.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">TT ' + esc(t.name) + '</a>'; }).join('') + '</div></div></section>';
  };

  P.register = function () {
    return pageHead('2026 to 2027', 'Player registration', 'For players who have been offered a spot on a Team Tennessee team.') +
      '<section class="sec"><div class="wrap two two--top"><div><p class="note">' + sample('Sample form') + ' This form shows how online registration would work here.</p><form class="frm" data-sample="Thanks. On the live site this registration would go to the club."><h3>Player</h3><div class="frm__g">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + field('r_dob', 'Date of birth', 'date', 1) + field('r_grad', 'Grad year', 'text', 1, ' inputmode="numeric"') + field('r_pos', 'Positions', 'text', 1) + field('r_num', 'Jersey number wanted') + '</div>' +
      select('r_team', 'Team', D.teams.map(function (t) { return 'TT ' + t.name; }), 1) +
      '<h3>Parent or guardian 1</h3><div class="frm__g">' + field('r_p1', 'Name', 'text', 1) + field('r_p1p', 'Phone', 'tel', 1) + field('r_p1e', 'Email', 'email', 1) + '</div>' +
      '<h3>Parent or guardian 2</h3><div class="frm__g">' + field('r_p2', 'Name') + field('r_p2p', 'Phone', 'tel') + field('r_p2e', 'Email', 'email') + '</div>' +
      '<label class="chk"><input type="checkbox" required> I am the parent or guardian and the information above is correct.</label><button class="btn" type="submit">Submit registration</button><p class="fine">Sample form. It asks for no card or payment details and sends nothing.</p></form></div>' +
      '<aside class="side" id="store">' + kick('Team store') + '<h3>' + D.store.shop + '</h3><p>' + esc(D.store.text) + '</p><a class="cc__big" href="' + tel(D.store.phone) + '">' + D.store.phone + '</a><a href="mailto:' + D.store.email + '">' + D.store.email + '</a><button class="side__pic" data-lb="' + D.store.sheet + '" data-cap="Team Tennessee order sheet from Tennessee Sporting Goods"><img src="' + D.store.sheet + '" width="612" height="960" alt="Team Tennessee order sheet from Tennessee Sporting Goods" loading="lazy"><span>Tap to see the order sheet</span></button></aside></div></section>';
  };

  P.about = function () {
    return pageHead('Who we are', 'Coaches and mission', esc(C.motto)) +
      '<section class="sec"><div class="wrap two two--top"><div>' + kick('Mission and purpose') + '<h2>' + esc(D.mission.title) + '</h2><ol class="mis mis--pg">' + D.mission.points.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol></div>' +
      '<figure class="circ circ--lt">' + pic('img/photos/huddle.webp', '8/7', '50% 30%', 'Team Tennessee infielders meet at the circle') + '<figcaption>&ldquo;' + esc(D.quote.text) + '&rdquo;<span>' + esc(D.quote.by) + '</span></figcaption></figure></div></section>' +
      '<section class="sec sec--sky"><div class="wrap"><div class="sh"><div>' + kick('Leadership') + '<h2>Board members</h2></div></div><div class="ldr">' + D.board.map(function (s) { return '<div class="ld" id="' + s.id + '">' + pic(s.photo, '4/5', '50% 12%', s.name) + '<b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('2026 to 2027') + '<h2>Coaches by team</h2></div><a class="more" href="teams.html">All teams</a></div><div class="cbt">' + D.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '"><span class="cbt__t">TT ' + esc(t.name) + '</span><span class="cbt__c">' + (t.coaches.length ? t.coaches.map(function (c) { return '<b>' + esc(c.name) + '</b>'; }).join('') : '<i>Coaches post here</i>') + '</span></a>'; }).join('') + '</div>' +
      '<p class="fine">Coaches are listed as each team\'s page on the club site names them. Kari Bunch is named in the club\'s November 15 Facebook post.</p></div></section>' +
      '<section class="sec sec--ink"><div class="wrap two"><div>' + kick('Private lessons') + '<h2>Three instructors work out of the TT facility</h2><p>' + esc(D.lessonsIntro) + '</p><a class="btn" href="facility.html#lessons">Meet the instructors</a></div><div class="ins ins--dk">' + D.instructors.map(function (s) { return '<a href="facility.html#' + s.id + '"><img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy"><span><b>' + esc(s.name) + '</b><i>' + esc(s.teaches.join(', ')) + '</i></span></a>'; }).join('') + '</div></div></section>' + tryoutCta();
  };

  P.facility = function () {
    return pageHead('Powell, Tennessee', 'The TT facility', 'Turf, cages and private lessons at ' + C.address + '.') +
      '<section class="sec"><div class="wrap two two--top"><div>' + kick('Team access') + '<h2>Seven spaces, booked 30 minutes at a time</h2><p class="lead">Team Tennessee teams book the turf, the cages and the tees through the club.</p><div class="sp sp--lg">' + D.spaces.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
      '<p class="fine">The seven spaces and the 30 minute blocks are from the club\'s Team Access booking page.</p></div>' +
      '<div class="cc cc--col">' + kick('Find us') + '<h3>7625 Camden Rd</h3><span>Powell, TN 37849</span><a class="btn btn--sm" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><span class="cc__sep">Facility questions</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div></div></section>' +
      '<section class="sec sec--sky" id="book"><div class="wrap narrow">' + kick('Team access') + '<h2>Request a time</h2><p class="note">' + sample('Sample form') + ' The club takes bookings through its own Team Access page for members. This shows how a request would read here.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this request would go to the club."><div class="frm__g">' + select('b_space', 'Space', D.spaces, 1) + select('b_team', 'Team', D.teams.map(function (t) { return 'TT ' + t.name; }), 1) + field('b_date', 'Date', 'date', 1) + field('b_time', 'Start time', 'time', 1) + field('b_name', 'Your name', 'text', 1) + field('b_phone', 'Phone', 'tel', 1) + '</div><button class="btn" type="submit">Request this time</button></form></div></section>' +
      '<section class="sec" id="lessons"><div class="wrap"><div class="sh"><div>' + kick('Private lessons') + '<h2>Available instructors</h2></div></div><p class="lead">' + esc(D.lessonsIntro) + '</p>' +
      D.instructors.map(function (s) {
        return '<article class="inst" id="' + s.id + '"><div class="inst__ph">' + pic(s.photo, s.id === 'mike-scully' ? '11/10' : '4/5', '50% 15%', s.name) + '</div><div class="inst__b"><h3>' + esc(s.name) + '</h3><p class="inst__t">' + s.teaches.map(esc).join(' &middot; ') + '</p>' +
          (s.resume.length ? '<dl class="res">' + s.resume.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + s.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
          '<div class="row">' + (s.phone ? '<a class="btn btn--sm" href="' + tel(s.phone) + '">Call ' + s.phone + '</a>' : '') + (s.email ? '<a class="btn btn--sm" href="mailto:' + s.email + '?subject=' + encodeURIComponent('Lessons with ' + s.name) + '">Email about lessons</a>' : '') + (s.link ? '<a class="btn btn--line btn--sm" href="' + s.link[0] + '" target="_blank" rel="noopener">' + esc(s.link[1]) + '</a>' : '') + '</div></div></article>';
      }).join('') + '</div></section>' +
      '<section class="sec sec--sky" id="services"><div class="wrap two two--top"><div>' + kick('Services') + '<h2>Glove repair and bat re-gripping</h2>' + D.services.map(function (s) { return '<div class="svc"><h3>' + s.name + '</h3>' + s.lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>'; }).join('') + '<a class="more" href="contact.html">Ask about a repair</a></div>' +
      '<div class="gl"><button data-lb="img/misc/glove-relace.webp" data-cap="A glove relaced by the club">' + pic('img/misc/glove-relace.webp', '3/4', '50% 50%', 'A relaced softball glove') + '</button><button data-lb="img/misc/glove-relace-2.webp" data-cap="A glove relaced by the club">' + pic('img/misc/glove-relace-2.webp', '3/4', '50% 50%', 'A relaced softball glove, open') + '</button></div></div></section>' +
      '<section class="sec" id="store"><div class="wrap two two--top"><div>' + kick('Team store') + '<h2>' + D.store.shop + '</h2><p class="lead">' + esc(D.store.text) + '</p><div class="row"><a class="btn" href="' + tel(D.store.phone) + '">Call ' + D.store.phone + '</a><a class="btn btn--line" href="mailto:' + D.store.email + '">' + D.store.email + '</a></div></div>' +
      '<button class="side__pic side__pic--solo" data-lb="' + D.store.sheet + '" data-cap="Team Tennessee order sheet from Tennessee Sporting Goods"><img src="' + D.store.sheet + '" width="612" height="960" alt="Team Tennessee order sheet from Tennessee Sporting Goods" loading="lazy"><span>Tap to see the order sheet</span></button></div></section>';
  };

  P.photos = function () {
    return pageHead('Team Tennessee', 'Photos', 'Tap any photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="phg">' + D.photos.map(function (p) { var r = p.w / p.h; return '<button class="phg__i' + (r > 2 ? ' phg__i--wide' : '') + '" data-lb="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"><span>' + esc(p.cap) + '</span></button>'; }).join('') + '</div>' +
      '<p class="fine">Every photo here comes from the club\'s own site or its Facebook page. More from the club on <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a>.</p></div></section>';
  };

  P.news = function () {
    return pageHead('From the club', 'News', 'The latest from Team Tennessee\'s Facebook page.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) { return '<article class="nw" id="' + n.id + '">' + (n.photo ? '<button class="nw__pic' + (n.tall ? ' nw__pic--tall' : '') + (n.face ? ' nw__pic--face' : '') + '" data-lb="' + n.photo + '" data-cap="' + esc(n.title) + '"><img src="' + n.photo + '" alt="" loading="lazy"></button>' : '') + '<div><p class="nw__d">' + longDate(n.date) + '</p><h2>' + esc(n.title) + '</h2>' + n.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="row">' + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '<a class="more more--q" href="' + C.facebook + '" target="_blank" rel="noopener">See it on Facebook</a></div></div></article>'; }).join('') + '</div></section>' + tryoutCta();
  };

  P.contact = function () {
    return pageHead('Get in touch', 'Contact us', 'Questions about tryouts, teams, lessons or the facility.') +
      '<section class="sec"><div class="wrap two two--top"><div>' + contactCard() + '<dl class="facts facts--one"><div><dt>Facility</dt><dd>' + C.address + '<br><a href="' + C.map + '" target="_blank" rel="noopener">Directions</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Facebook</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">facebook.com/teamtennesseesoftball</a></dd></div><div><dt>Team store</dt><dd>' + D.store.shop + ', <a href="' + tel(D.store.phone) + '">' + D.store.phone + '</a></dd></div></dl></div>' +
      '<div><h2>Send a message</h2><form class="frm" data-sample="Thanks. On the live site this message would go to the club."><div class="frm__g">' + field('c_name', 'Name', 'text', 1) + field('c_email', 'Email', 'email', 1) + field('c_phone', 'Phone', 'tel') + select('c_subj', 'Subject', ['Tryouts', 'A team or roster spot', 'Private lessons', 'Facility', 'Glove repair or bat re-gripping', 'College recruiting', 'Something else'], 1) + '</div><div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="5" required></textarea></div><button class="btn" type="submit">Submit</button></form></div></div></section>';
  };

  /* ---------- render + behavior ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close">Close</button><button class="lb__n lb__n--p" id="lbP" aria-label="Previous photo">&lsaquo;</button><figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure><button class="lb__n lb__n--n" id="lbN" aria-label="Next photo">&rsaquo;</button></div>';

  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });

  /* sample forms: nothing is sent anywhere */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches('form.frm')) return; e.preventDefault();
    var box = document.createElement('div'); box.className = 'sent'; box.setAttribute('role', 'status');
    box.innerHTML = '<b>' + esc(f.getAttribute('data-sample')) + '</b><span>This is a sample site, so nothing was sent or saved.</span>';
    f.parentNode.replaceChild(box, f); box.scrollIntoView({ block: 'center' });
  });

  /* my list stars */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault();
    var id = b.getAttribute('data-star'), l = shortlist(), i = l.indexOf(id);
    if (i > -1) l.splice(i, 1); else l.push(id); sset('tt_list', l);
    b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0);
    if (page === 'players' && document.getElementById('fs').checked) boardRender();
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbItems = [], lbAt = 0;
  function lbShow(i) { lbAt = (i + lbItems.length) % lbItems.length; var it = lbItems[lbAt]; document.getElementById('lbImg').src = it.getAttribute('data-lb'); document.getElementById('lbImg').alt = it.getAttribute('data-cap') || ''; document.getElementById('lbCap').textContent = it.getAttribute('data-cap') || ''; }
  function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    var seen = {}; lbItems = [].slice.call(document.querySelectorAll('[data-lb]')).filter(function (x) { var k = x.getAttribute('data-lb'); if (seen[k] && x !== b) return false; seen[k] = 1; return true; });
    lb.hidden = false; document.documentElement.style.overflow = 'hidden';
    lb.classList.toggle('lb--one', lbItems.length < 2); lbShow(Math.max(0, lbItems.indexOf(b)));
  });
  document.getElementById('lbX').addEventListener('click', lbClose);
  document.getElementById('lbP').addEventListener('click', function () { lbShow(lbAt - 1); });
  document.getElementById('lbN').addEventListener('click', function () { lbShow(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) lbClose(); if (!sheet.hidden) menu(false); } if (!lb.hidden && e.key === 'ArrowRight') lbShow(lbAt + 1); if (!lb.hidden && e.key === 'ArrowLeft') lbShow(lbAt - 1); });

  if (page === 'players') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('ft').value = q.get('t');
    if (GRADS.indexOf(q.get('g')) > -1) gSel = q.get('g');
    var gb = [].slice.call(document.querySelectorAll('.gyf button'));
    function gPaint() { gb.forEach(function (b) { var on = b.getAttribute('data-g') === gSel; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
    gb.forEach(function (b) { b.addEventListener('click', function () { gSel = b.getAttribute('data-g'); gPaint(); boardRender(); }); });
    ['fq', 'ft', 'fu', 'fs'].forEach(function (id) { document.getElementById(id).addEventListener('input', boardRender); });
    gPaint(); boardRender();
  }
  if (page === 'schedule') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('st').value = q.get('t');
    document.getElementById('st').addEventListener('change', schedRender); schedRender();
  }
  if (page === 'player') {
    document.getElementById('share').addEventListener('click', function () {
      var b = this, done = function () { b.textContent = 'Link copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
})();
