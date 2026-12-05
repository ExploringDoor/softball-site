/* Winn Baseball sample site. Plain JS, no build step. data.js holds content, this file draws the pages. */
(function () {
  var D = window.WINN, P = window.WINN_PHOTOS || [], C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + n; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel() { return 'sms:+1' + C.phone.replace(/\D/g, ''); }
  function photo(f) { return P.filter(function (p) { return p.f === f; })[0] || { f: f, w: 4, h: 3, cap: '' }; }
  /* Picture box: the box takes the photo's own shape, so nothing is cut off. */
  function pic(f, opts) {
    opts = opts || {}; var p = photo(f);
    var ratio = opts.ratio || (p.w + ' / ' + p.h);
    return '<figure class="ph ' + (opts.cls || '') + '"><div class="ph__box" style="aspect-ratio:' + ratio + '"><img src="img/' + (opts.thumb ? 't/' : '') + f + '" alt="' + esc(opts.alt || p.cap || 'Winn Baseball photo') + '"' + (opts.eager ? '' : ' loading="lazy"') + (opts.pos ? ' style="object-position:' + opts.pos + '"' : '') + '></div>' + (opts.cap ? '<figcaption>' + opts.cap + '</figcaption>' : '') + '</figure>';
  }

  /* ---------- teams ---------- */
  var TEAMS = [];
  D.winnAges.forEach(function (a) {
    ['Red', 'Navy'].forEach(function (c) {
      TEAMS.push({ id: a.toLowerCase() + '-' + c.toLowerCase(), prog: 'winn', age: a, color: c, name: 'Winn ' + a + ' ' + c });
    });
  });
  D.bearsAges.forEach(function (a) {
    TEAMS.push({ id: 'bears-' + a.toLowerCase().replace('/', '-'), prog: 'bears', age: a, color: 'Bears', name: 'CA Bears ' + a });
  });
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function roster(id) { return D.players.filter(function (p) { return p.team === id; }); }
  var TEAM_PHOTOS = { winn: ['team-079.webp', 'team-104.webp', 'team-127.webp', 'team-132.webp', 'team-100.webp', 'team-112.webp', 'team-116.webp', 'team-119.webp', 'team-108.webp', 'team-125.webp', 'team-130.webp', 'team-133.webp'], bears: ['bears-031.webp', 'bears-032.webp', 'bears-044.webp', 'bears-036.webp'] };

  /* ---------- motif: sun going down over the bay ---------- */
  function bay(cls) {
    return '<svg class="bay ' + (cls || '') + '" viewBox="0 0 240 120" aria-hidden="true"><path class="bay__sun" d="M40 84a80 80 0 0 1 160 0z"/><path class="bay__l1" d="M0 92h240"/><path class="bay__l2" d="M24 103h192"/><path class="bay__l3" d="M60 114h120"/></svg>';
  }
  function stripes() { return '<div class="stripes" aria-hidden="true"><i></i><i></i><i></i></div>'; }

  /* ---------- chrome ---------- */
  var NAV = [['teams.html', 'Teams'], ['bears.html', 'CA Bears'], ['players.html', 'Recruiting'], ['facility.html', 'Facility'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos']];
  var MORE = [['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['alumni.html', 'Bears alumni'], ['cooperstown.html', 'Cooperstown'], ['about.html', 'About'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var here = (location.pathname.split('/').pop() || 'index.html');
  function navLink(n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
  function header() {
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="brand" href="index.html" aria-label="Winn Baseball home"><img src="img/logo-w.png" alt="Winn Baseball W logo" width="900" height="836"><span class="brand__t"><b>Winn Baseball</b><i>x CA Bears</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(navLink).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="menu" type="button" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><b>Menu</b></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<div class="sheet__top"><img src="img/logo-w.png" alt="" width="900" height="836"><button class="sheet__x" type="button">Close</button></div>' +
      '<nav aria-label="All pages"><a href="index.html">Home</a>' + NAV.concat(MORE).map(navLink).join('') + '</nav>' +
      '<a class="btn btn--red btn--big" href="' + tel() + '">Text ' + C.phone + '</a>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft">' + stripes() + '<div class="wrap ft__in">' +
      '<div class="ft__brand"><div class="ft__logos"><img src="img/logo-w.png" alt="Winn Baseball" width="900" height="836"><img src="img/logo-ca.png" alt="CA Bears" width="804" height="900"></div>' +
      '<p><b>Winn Baseball x CA Bears</b><br>' + C.address.join('<br>') + '</p>' +
      '<p><a href="' + tel() + '">' + C.phone + '</a> (text is best)<br><a href="mailto:' + C.email + '">' + C.email + '</a><br><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram @winnbaseball</a></p></div>' +
      '<div class="ft__cols"><div><h3>Club</h3>' + [['teams.html', 'Teams'], ['bears.html', 'CA Bears'], ['coaches.html', 'Coaches'], ['about.html', 'About'], ['facility.html', 'Facility'], ['cooperstown.html', 'Cooperstown']].map(navLink).join('') + '</div>' +
      '<div><h3>Players</h3>' + [['players.html', 'Recruiting'], ['alumni.html', 'Bears alumni'], ['schedule.html', 'Schedule'], ['photos.html', 'Photos'], ['news.html', 'News']].map(navLink).join('') + '</div>' +
      '<div><h3>Join</h3>' + [['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['contact.html', 'Contact']].map(navLink).join('') + '</div></div>' +
      '</div><div class="wrap ft__note">Sample site built for Winn Baseball by Main Line Web Design. Not the club’s official site.</div></footer>';
  }
  function head(title, sub, crumb, cls) {
    return '<section class="pg ' + (cls || '') + '"><div class="wrap pg__in">' + bay('pg__bay') +
      (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="pg__sub">' + sub + '</p>' : '') + '</div>' + stripes() + '</section>';
  }
  function cta(title, text) {
    return '<section class="sec"><div class="wrap"><div class="cta">' + bay('cta__bay') + '<div><h2>' + (title || 'Want a spot on a team?') + '</h2><p>' + (text || 'Players are invited before they register. Tell us about your player and we will set up a look.') + '</p></div>' +
      '<div class="cta__b"><a class="btn btn--white" href="tryouts.html">Ask for a tryout</a><a class="btn btn--line-w" href="' + tel() + '">Text ' + C.phone + '</a></div></div></div></section>';
  }

  /* ---------- shared blocks ---------- */
  function teamChip(t) { return '<a class="tchip tchip--' + t.color.toLowerCase() + '" href="team.html?t=' + t.id + '"><b>' + t.age + '</b><span>' + t.color + '</span></a>'; }
  function ageGrid() {
    return '<div class="ages">' + D.winnAges.map(function (a) {
      var id = a.toLowerCase();
      return '<div class="age"><div class="age__n">' + a + '</div><div class="age__t"><a class="age__red" href="team.html?t=' + id + '-red">Red</a><a class="age__navy" href="team.html?t=' + id + '-navy">Navy</a></div></div>';
    }).join('') + '</div>';
  }
  function bearsGrid() {
    return '<div class="ages ages--bears">' + TEAMS.filter(function (t) { return t.prog === 'bears'; }).map(function (t) {
      return '<a class="age age--bears" href="team.html?t=' + t.id + '"><div class="age__n">' + t.age + '</div><div class="age__b">CA Bears</div></a>';
    }).join('') + '</div>';
  }
  function dateTile(e) {
    var a = e.start.split('-'), b = e.end.split('-');
    var days = +a[2] + (e.end !== e.start ? (a[1] === b[1] ? ' to ' + (+b[2]) : '') : '');
    return '<div class="dt"><b>' + MON[+a[1] - 1] + '</b><span>' + days + '</span><i>' + a[0] + '</i></div>';
  }
  function eventRow(e) {
    return '<li class="ev" data-prog="' + e.prog + '">' + dateTile(e) + '<div class="ev__b"><h3>' + esc(e.name) + ' ' + (e.sample ? smp() : '') + '</h3><p>' + esc(e.where) + '</p><p class="ev__who">' + esc(e.who) + '</p></div></li>';
  }
  function silhouette(p, cls) {
    var ini = p.name.split(' ').map(function (w) { return w[0]; }).join('');
    return '<div class="sil ' + (cls || '') + '" aria-hidden="true"><img src="img/logo-ca.png" alt=""><b>' + esc(ini) + '</b></div>';
  }
  function playerCard(p) {
    var t = team(p.team);
    return '<a class="pc" href="player.html?p=' + p.id + '">' + silhouette(p) + '<div class="pc__b"><h3>' + esc(p.name) + ' ' + (p.sample ? smp() : '') + '</h3><p>' + p.pos.join(' / ') + ' · Class of ' + p.grad + '</p><p class="pc__t">' + t.name + ' · #' + p.num + '</p><span class="pc__go">Open profile</span></div></a>';
  }
  function leaderCard(l) {
    return '<a class="ld" href="coaches.html#' + l.id + '"><div class="ld__ph"><img src="' + l.photo + '" alt="' + esc(l.photoNote || l.name) + '" loading="lazy"></div><div class="ld__b"><h3>' + esc(l.name) + '</h3><p class="ld__r">' + esc(l.role) + '</p><p>' + esc(l.short) + '</p></div></a>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '" ' + (extra || '') + '>' + opts.map(function (o) { return '<option' + (o === '' ? ' value=""' : '') + '>' + (o === '' ? 'Choose one' : o) + '</option>'; }).join('') + '</select></div>'; }
  function sent(what) { return '<div class="sent" role="status"><h3>Sample site, nothing was sent.</h3><p>' + what + '</p><p class="sent__s">To reach the real club today, text ' + C.phone + '.</p></div>'; }
  function ribbon(files) { return '<div class="rib" tabindex="0" aria-label="Club photos, swipe sideways">' + files.map(function (f) { var p = photo(f); return '<a class="rib__i" href="photos.html" style="aspect-ratio:' + p.w + ' / ' + p.h + '"><img src="img/t/' + f + '" alt="' + esc(p.cap || 'Winn Baseball team photo') + '" loading="lazy"></a>'; }).join('') + '</div>'; }
  function gallery(list) {
    return '<div class="gal">' + list.map(function (p) {
      return '<button type="button" class="gal__i" data-f="' + p.f + '"><span class="gal__box" style="aspect-ratio:' + p.w + ' / ' + p.h + '"><img src="img/t/' + p.f + '" alt="' + esc(p.cap || 'Club photo') + '" loading="lazy"></span>' + (p.cap ? '<span class="gal__c">' + esc(p.cap) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- pages ---------- */
  var PAGES = {};

  PAGES.home = function () {
    var sp = D.players[0];
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="hero__t">' + bay('hero__bay') +
      '<p class="kick">Chula Vista · San Diego’s South Bay</p>' +
      '<h1>Baseball from <em>7U</em> to <em>18U</em>, all in one program.</h1>' +
      '<p class="hero__p">Winn Baseball for 7U to 13U. CA Bears for 14U to 18U. Our own indoor facility on Bay Boulevard.</p>' +
      '<div class="hero__b"><a class="btn btn--red" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Ask for a tryout</a></div></div>' +
      '<div class="hero__ph">' + pic('team-079.webp', { eager: true, cls: 'hero__main', alt: 'A Winn Baseball team in powder blue jerseys showing their tournament rings' }) +
      '<div class="hero__row">' + pic('home-073.webp', { eager: true, thumb: true, alt: 'Winn players in a huddle holding up their rings' }) + pic('fac-142.webp', { eager: true, thumb: true, ratio: '1500 / 1143', alt: 'Inside the Winn Baseball Facility' }) + '</div></div>' +
      '</div>' + stripes() + '</section>' +

      '<section class="sec"><div class="wrap"><div class="two">' +
      '<a class="prog prog--winn" href="teams.html#winn"><img src="img/logo-w.png" alt="Winn Baseball" loading="lazy"><div><p class="kick">7U to 13U</p><h2>Winn Baseball</h2><p>Competitive and Developmental programs. At least two Competitive teams per age group: Red and Navy.</p><span class="more">See Red and Navy teams</span></div></a>' +
      '<a class="prog prog--bears" href="bears.html"><img src="img/logo-ca.png" alt="CA Bears" loading="lazy"><div><p class="kick">14U to 18U</p><h2>CA Bears</h2><p>High School Prep and High School teams, led by Dave Palet. ' + D.bears.titles + '.</p><span class="more">See the Bears program</span></div></a>' +
      '</div></div></section>' +

      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">Every team has its own page</p><h2>Pick an age. Pick Red or Navy.</h2></div>' + ageGrid() +
      '<h3 class="sub">CA Bears, 14U to 18U</h3>' + bearsGrid() +
      '<p class="fine">Age groups are the ones on the 2026-2027 registration list. Have a 7U player? <a href="' + tel() + '">Text us</a>.</p></div></section>' +

      '<section class="sec"><div class="wrap split"><div><p class="kick">For college coaches</p><h2>Every Bears player gets a page a coach can open.</h2><p>Position, grad year, measurables, where he plays next and how to reach the Bears staff. One link a player can text to any recruiter. Here is the layout with one sample player.</p>' +
      '<div class="btns"><a class="btn btn--navy" href="player.html?p=' + sp.id + '">Open the sample profile</a><a class="btn btn--line" href="players.html">Players board</a></div></div>' +
      '<div>' + playerCard(sp) + '<p class="fine">Sample player, not a real person. Real players are added by the club.</p></div></div></section>' +

      '<section class="sec sec--navy"><div class="wrap split split--ph"><div>' + pic('fac-142.webp', { alt: 'Batting cages and turf inside the Winn Baseball Facility' }) + '</div>' +
      '<div><p class="kick">Our own building</p><h2>Winn Baseball Facility</h2><p>Indoor batting cages, a strength and conditioning area and a pitching-only cage at ' + C.address[0] + ' in Chula Vista. Winn and Bears players rent cages at a discounted rate.</p>' +
      '<ul class="tags">' + D.facility.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn--white" href="facility.html">Tour the facility</a></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh sh--row"><div><p class="kick">Weekends</p><h2>Rings, banners and a lot of pink socks.</h2></div><a class="more" href="photos.html">All photos</a></div></div>' +
      ribbon(['team-104.webp', 'team-127.webp', 'team-100.webp', 'team-132.webp', 'team-116.webp', 'team-119.webp', 'team-112.webp', 'team-108.webp', 'team-130.webp', 'team-125.webp']) + '</section>' +

      '<section class="sec sec--sand"><div class="wrap split"><div><p class="kick">12U</p><h2>Cooperstown, every year.</h2><p>Every year we bring our 12U teams to Cooperstown Dreams Park in Cooperstown, New York.</p><a class="btn btn--navy" href="cooperstown.html">About the trip</a></div>' +
      '<div class="coop"><div class="coop__from"><b>Chula Vista</b><span>California</span></div><div class="coop__line" aria-hidden="true"><i></i></div><div class="coop__to"><b>Cooperstown</b><span>New York</span></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh sh--row"><div><p class="kick">Bears alumni</p><h2>Where Bears have gone.</h2></div><a class="more" href="alumni.html">Full alumni list</a></div>' +
      '<ul class="pros">' + D.alumniPro.slice(0, 6).map(function (a) { return '<li><b>' + esc(a.name) + '</b><span>' + esc(a.org) + '</span><i>' + esc(a.school) + '</i></li>'; }).join('') + '</ul>' +
      '<p class="fine">As listed on the club’s CA Bears page.</p></div></section>' +

      '<section class="sec sec--sky"><div class="wrap"><div class="sh sh--row"><div><p class="kick">Who runs it</p><h2>A family program.</h2></div><a class="more" href="coaches.html">All coaches</a></div>' +
      '<div class="lds">' + D.leaders.map(leaderCard).join('') + '</div>' +
      '<blockquote class="mission">' + esc(C.mission) + '</blockquote></div></section>' +
      cta();
  };

  PAGES.teams = function () {
    return head('Teams', 'Two programs, one path from 7U to 18U. Every team has its own page.', 'Winn Baseball x CA Bears') +
      '<section class="sec" id="winn"><div class="wrap"><div class="split split--top"><div><div class="plogo"><img src="img/logo-w.png" alt="Winn Baseball"><div><p class="kick">' + D.programs.winn.ages + '</p><h2>Winn Baseball</h2></div></div>' +
      '<ul class="ticks">' + D.programs.winn.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '<div>' + pic('team-104.webp', { alt: 'A Winn Baseball team with a champions banner and belts' }) + '</div></div>' +
      '<h3 class="sub">Competitive teams</h3>' + ageGrid() +
      '<p class="fine">Age groups are the ones on the club’s 2026-2027 registration list. Team Info also names 7U; <a href="' + tel() + '">text the club</a> about a 7U player.</p>' +
      '<div class="note"><h3>Developmental program</h3><p>Developmental players practice only, and practice separately from the Competitive teams. Monthly price is the same ' + money(D.fees.winnMonthly) + ' and the Developmental player package is ' + money(D.fees.packages[2].price) + '.</p><a class="more" href="register.html">Fees and packages</a></div>' +
      '</div></section>' +
      '<section class="sec sec--sand" id="bears"><div class="wrap"><div class="split split--top"><div><div class="plogo"><img src="img/logo-ca.png" alt="CA Bears"><div><p class="kick">' + D.programs.bears.ages + '</p><h2>CA Bears</h2></div></div>' +
      '<ul class="ticks">' + D.programs.bears.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '<li>Each player gets a recruiting profile college coaches can open.</li></ul>' +
      '<div class="btns"><a class="btn btn--navy" href="bears.html">About the Bears</a><a class="btn btn--line" href="players.html">Players board</a></div></div>' +
      '<div>' + pic('bears-031.webp', { alt: 'CA Bears team with a champions banner at home plate' }) + '</div></div>' +
      '<h3 class="sub">High School Prep and High School teams</h3>' + bearsGrid() + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><p class="kick">Tournaments</p><h2>Where we play.</h2></div><ul class="ticks ticks--2">' + D.tournaments.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><a class="btn btn--navy" href="schedule.html">See the schedule</a></div></section>' + cta();
  };

  PAGES.team = function () {
    var t = team(qs.get('t')) || TEAMS[8];
    var isB = t.prog === 'bears', prog = D.programs[t.prog];
    var idx = TEAMS.indexOf(t), prev = TEAMS[idx - 1], next = TEAMS[idx + 1];
    var photos = TEAM_PHOTOS[t.prog], ph = photos[TEAMS.filter(function (x) { return x.prog === t.prog; }).indexOf(t) % photos.length];
    var r = roster(t.id);
    var pkg = D.fees.packages[isB ? 1 : 0];
    var ev = D.events.filter(function (e) { return e.prog === t.prog && (!e.age || e.age === t.age); }).slice(0, 4);
    document.title = t.name + ' | Winn Baseball';
    var rosterHtml = r.length ?
      '<div class="tbl"><table><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody>' + r.map(function (p) { return '<tr><td>' + p.num + '</td><td><a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a> ' + smp() + '</td><td>' + p.pos.join(' / ') + '</td><td>' + p.grad + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">One sample row so you can see the layout. Each name opens that player’s recruiting profile.</p>' :
      '<div class="tbl"><table><thead><tr><th>#</th><th>Player</th><th>Pos</th>' + (isB ? '<th>Class</th>' : '') + '</tr></thead><tbody><tr class="tbl__empty"><td colspan="' + (isB ? 4 : 3) + '">Roster not posted yet. This page is ready for it.</td></tr></tbody></table></div>' +
      (isB ? '<p class="fine">When the roster goes in, each name opens that player’s recruiting profile. <a href="player.html?p=sample-player">See a sample profile</a>.</p>' : '<p class="fine">The club has not published rosters, so no names are shown here.</p>');
    return '<section class="th th--' + t.color.toLowerCase() + '"><div class="wrap th__in"><img class="th__logo" src="' + (isB ? 'img/logo-ca.png' : 'img/logo-w.png') + '" alt="' + prog.name + ' logo">' +
      '<div><p class="crumb"><a href="teams.html">Teams</a> / ' + prog.name + '</p><h1>' + (isB ? 'CA Bears <em>' + t.age + '</em>' : t.age + ' <em>' + t.color + '</em>') + '</h1><p class="th__sub">' + (isB ? (t.age === '14U' ? 'High School Prep' : 'High School team') : 'Competitive team') + ' · 2026-2027</p></div></div>' + stripes() + '</section>' +
      '<section class="sec"><div class="wrap tgrid"><div class="tmain">' +
      '<h2>Roster</h2>' + rosterHtml +
      '<h2>Coaches</h2><p class="empty">Coaches for this team are not posted yet. <a href="coaches.html">Meet the full staff</a>.</p>' +
      '<h2>Schedule ' + smp() + '</h2><ul class="evs">' + ev.map(eventRow).join('') + '</ul><p class="fine">Sample dates. The places are the ones the club says it plays. <a href="schedule.html">Full schedule</a></p>' +
      (t.age === '12U' ? '<div class="note note--coop"><h3>Cooperstown year</h3><p>Every year we bring our 12U teams to Cooperstown Dreams Park in Cooperstown, New York.</p><a class="more" href="cooperstown.html">About the trip</a></div>' : '') +
      '</div><aside class="tside">' +
      pic(ph, { cap: (isB ? 'Winn Baseball x CA Bears photo.' : 'Winn Baseball club photo.') + ' This team’s own picture goes here.' }) +
      '<dl class="facts"><div><dt>Program</dt><dd>' + prog.name + (isB ? '' : ' Competitive') + '</dd></div>' +
      '<div><dt>Plays</dt><dd>' + (isB ? 'High School prospect tournaments in the summer' : '1 to 2 tournaments a month') + '</dd></div>' +
      (isB ? '' : '<div><dt>Where</dt><dd>Mostly San Diego, Fallbrook and Temecula</dd></div>') +
      '<div><dt>Monthly</dt><dd>' + (isB && t.age === '14U' ? 'Ask the club' : money(isB ? D.fees.bearsMonthly : D.fees.winnMonthly)) + '</dd></div>' +
      '<div><dt>Player package</dt><dd>' + money(pkg.price) + '</dd></div>' +
      '<div><dt>Trains at</dt><dd><a href="facility.html">Winn Baseball Facility</a></dd></div></dl>' +
      '<a class="btn btn--red btn--block" href="tryouts.html?age=' + encodeURIComponent(t.age) + '">Ask about a spot</a>' +
      '</aside></div></section>' +
      '<section class="sec sec--sand"><div class="wrap pn">' + (prev ? '<a href="team.html?t=' + prev.id + '"><span>Previous</span><b>' + prev.name + '</b></a>' : '<span></span>') + (next ? '<a class="pn__n" href="team.html?t=' + next.id + '"><span>Next</span><b>' + next.name + '</b></a>' : '<span></span>') + '</div></section>';
  };

  PAGES.bears = function () {
    var D2 = D.leaders[2];
    var hist = P.filter(function (p) { return p.cat === 'bears' && !p.now && p.cap && !/Jake/i.test(p.cap); });
    var jake = ['bears-021.webp', 'bears-052.webp'];
    return '<section class="th th--bears"><div class="wrap th__in"><img class="th__logo" src="img/logo-ca.png" alt="CA Bears logo"><div><p class="crumb">' + D.bears.est + '</p><h1>CA <em>Bears</em></h1><p class="th__sub">14U to 18U · High School Prep and High School teams</p></div></div>' + stripes() + '</section>' +
      '<section class="sec"><div class="wrap split split--top"><div><h2>The Bears are now part of Winn.</h2>' + D.bears.merger.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div>' + pic('home-074.webp', { alt: 'CA Bears players walking off the field in orange jerseys' }) + '<div class="big"><b>137</b><span>championships since 2010</span></div></div></div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">2026-2027</p><h2>Bears teams</h2></div>' + bearsGrid() +
      '<div class="btns"><a class="btn btn--navy" href="players.html">Players board for college coaches</a><a class="btn btn--line" href="alumni.html">Bears alumni</a></div></div></section>' +
      '<section class="sec"><div class="wrap split"><div class="ld ld--wide"><div class="ld__ph"><img src="' + D2.photo + '" alt="Dave Palet" loading="lazy"></div></div><div><p class="kick">' + D2.role + '</p><h2>' + D2.name + '</h2>' + D2.bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--navy"><div class="wrap"><div class="sh"><p class="kick">Winn Baseball x CA Bears</p><h2>Est 2025</h2></div><div class="g4">' + ['bears-031.webp', 'bears-032.webp', 'bears-036.webp', 'bears-044.webp'].map(function (f) { return pic(f, { thumb: true, ratio: '4 / 3' }); }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh sh--row"><div><p class="kick">Bears in pro ball</p><h2>From the Bears to the pros.</h2></div><a class="more" href="alumni.html">Full alumni list</a></div>' +
      '<ul class="pros">' + D.alumniPro.map(function (a) { return '<li><b>' + esc(a.name) + '</b><span>' + esc(a.org) + '</span><i>' + esc(a.school) + '</i></li>'; }).join('') + '</ul><p class="fine">As listed on the club’s CA Bears page.</p></div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">Since 2010</p><h2>Bears history</h2></div>' + gallery(hist) + '</div></section>' +
      '<section class="sec"><div class="wrap split"><div><p class="kick">JP25</p><h2>Remembering Jake Palet, 1998 to 2018</h2><p>“Nobody loved the Bears’ players more than ‘Big’ Jake Palet.”</p><p class="fine">Photos and captions from the club’s CA Bears page.</p></div>' +
      '<div class="g2">' + jake.map(function (f) { var p = photo(f); return pic(f, { thumb: true, cap: esc(p.cap) }); }).join('') + '</div></div></section>' +
      cta('Bears tryouts', 'Tell us about your 14U to 18U player and the Bears staff will set up a look.');
  };

  PAGES.players = function () {
    var chips = function (lab, list) { return '<div class="chips"><span>' + lab + '</span>' + list.map(function (v, i) { return '<button type="button" class="chip' + (i === 0 ? ' on' : '') + '" data-k="' + lab + '" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>'; };
    return head('Players', 'For college coaches. Every CA Bears player gets a profile here: position, grad year, measurables, schedule and a direct line to the Bears staff.', 'CA Bears x Winn Baseball · Recruiting') +
      '<section class="sec"><div class="wrap">' +
      '<div class="notice"><b>This board holds one sample player.</b> The club has not published rosters, so no real players are shown. This is what the Bears 14U to 18U players would get.</div>' +
      chips('Class', ['All', '2027', '2028', '2029', '2030']) + chips('Position', ['All', 'P', 'C', 'IF', 'OF']) +
      '<div class="pcs" id="board">' + D.players.map(playerCard).join('') + '</div><p class="empty" id="none" hidden>No players in that group yet.</p>' +
      '</div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">What a coach gets</p><h2>One link per player.</h2></div><div class="g3 steps">' +
      '<div><b>1</b><h3>The basics, fast</h3><p>Grad year, positions, bats and throws, height and weight, and his Bears team.</p></div>' +
      '<div><b>2</b><h3>Numbers and a card</h3><p>Measurables the staff has checked, plus a player card he can post or text.</p></div>' +
      '<div><b>3</b><h3>A way to follow up</h3><p>Where he plays next, and a direct line to Dave Palet and the Bears staff.</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap split"><div><p class="kick">Track record</p><h2>Bears have been moving on since 2010.</h2><p>Nine Bears listed in pro ball and dozens on college rosters, from SDSU, USC and UCLA to Grossmont and Southwestern.</p><a class="btn btn--navy" href="alumni.html">See the alumni list</a></div><div>' + pic('bears-011.webp') + '</div></div></section>';
  };

  PAGES.player = function () {
    var p = D.players.filter(function (x) { return x.id === qs.get('p'); })[0] || D.players[0];
    var t = team(p.team), dave = D.leaders[2];
    var ev = D.events.filter(function (e) { return e.prog === 'bears'; });
    document.title = p.name + ' | CA Bears x Winn Baseball';
    var kv = function (rows) { return '<dl class="kv">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; };
    return '<section class="pl"><div class="wrap pl__in">' + silhouette(p, 'sil--big') +
      '<div class="pl__t"><p class="crumb"><a href="players.html">Players</a> / <a href="team.html?t=' + t.id + '">' + t.name + '</a></p>' +
      '<h1>' + esc(p.name) + '</h1><p class="pl__meta"><b>#' + p.num + '</b> ' + p.pos.join(' / ') + ' · Class of ' + p.grad + '</p>' +
      '<div class="notice notice--on-navy">Sample profile. This is not a real player, and every number on this page is made up to show the layout.</div>' +
      '<div class="btns"><button type="button" class="btn btn--white" id="copy">Copy profile link</button><button type="button" class="btn btn--line-w" id="print">Print one page</button></div></div></div>' + stripes() + '</section>' +
      '<section class="sec"><div class="wrap tgrid"><div class="tmain">' +
      '<h2>Basics ' + smp() + '</h2>' + kv([['Team', t.name], ['Class', p.grad], ['Positions', p.pos.join(', ')], ['Bats / Throws', p.bats + ' / ' + p.throws], ['Height', p.ht], ['Weight', p.wt]]) +
      '<h2>Measurables ' + smp() + '</h2>' + kv(p.measurables) + '<p class="fine">Sample numbers. On the live site the staff enters them after a testing day.</p>' +
      '<h2>Academics ' + smp() + '</h2>' + kv(p.academics) +
      '<h2>About ' + smp() + '</h2><p>' + esc(p.about) + '</p>' +
      '<h2>From the staff ' + smp() + '</h2><p>' + esc(p.coachNote) + '</p>' +
      '<h2>Game film</h2><p class="empty">A link to the player’s film goes here. Nothing plays on its own.</p>' +
      '<h2>Where to watch ' + smp() + '</h2><ul class="evs">' + ev.map(eventRow).join('') + '</ul>' +
      '</div><aside class="tside">' +
      '<div class="cardmk"><h2>Player card</h2><img id="cardimg" alt="Player card for ' + esc(p.name) + '" width="1080" height="1350"><div class="chips chips--card"><button type="button" class="chip on" data-style="navy">Navy</button><button type="button" class="chip" data-style="red">Red</button><button type="button" class="chip" data-style="white">White</button></div>' +
      '<button type="button" class="btn btn--navy btn--block" id="dl">Download card</button><p class="fine">Made on this page from the profile. Saves as a picture to post or text.</p></div>' +
      '<div class="ref"><h2>Coach reference</h2><div class="ref__r"><img src="' + dave.photo + '" alt="Dave Palet" loading="lazy"><div><b>' + dave.name + '</b><span>' + dave.role + '</span></div></div>' +
      '<p>Reach the Bears staff through the club:</p><a class="btn btn--red btn--block" href="' + tel() + '">Text ' + C.phone + '</a><a class="btn btn--line btn--block" href="mailto:' + C.email + '?subject=' + encodeURIComponent('CA Bears player: ' + p.name) + '">' + C.email + '</a></div>' +
      '</aside></div></section>';
  };

  PAGES.alumni = function () {
    return head('Bears alumni', 'Players who came through the CA Bears and kept playing. ' + D.bears.titles + '.', 'CA Bears · Since 2010') +
      '<section class="sec"><div class="wrap"><div class="sh"><p class="kick">Professional baseball</p><h2>Bears in pro ball</h2></div><ul class="pros pros--big">' + D.alumniPro.map(function (a) { return '<li><b>' + esc(a.name) + '</b><span>' + esc(a.org) + '</span><i>' + esc(a.school) + (a.note ? ' · ' + esc(a.note) : '') + '</i></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">College baseball</p><h2>Bears on college rosters</h2></div>' +
      '<div class="fld fld--search"><label for="aq">Find a player or school</label><input id="aq" type="search" placeholder="Try SDSU or Grossmont" autocomplete="off"></div>' +
      '<ul class="alum" id="alum">' + D.alumniCollege.map(function (a) { return '<li data-s="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '"><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span>' + (a[2] ? '<i>' + esc(a[2]) + '</i>' : '') + '</li>'; }).join('') + '</ul><p class="empty" id="anone" hidden>No match.</p>' +
      '<p class="fine">Names, schools and teams exactly as listed on the club’s CA Bears page.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="g3">' + ['bears-027.webp', 'bears-042.webp', 'bears-045.webp'].map(function (f) { return pic(f, { thumb: true }); }).join('') + '</div><p class="fine">Photos from the club’s CA Bears page.</p></div></section>' +
      cta('Next in line', 'Current Bears get a recruiting profile college coaches can open.');
  };

  PAGES.schedule = function () {
    var byMonth = {}, order = [];
    D.events.forEach(function (e) { var k = e.start.slice(0, 7); if (!byMonth[k]) { byMonth[k] = []; order.push(k); } byMonth[k].push(e); });
    return head('Schedule', 'Red and Navy teams play 1 to 2 tournaments a month. 14U to 18U play High School prospect tournaments in the summer.', 'Winn Baseball x CA Bears') +
      '<section class="sec"><div class="wrap">' +
      '<div class="notice"><b>Sample schedule.</b> The club does not post dates online. The places below are the ones the club says it plays; every date and event name is made up to show the page.</div>' +
      '<div class="chips"><span>Show</span><button type="button" class="chip on" data-prog="all">All</button><button type="button" class="chip" data-prog="winn">Winn 7U to 13U</button><button type="button" class="chip" data-prog="bears">CA Bears</button></div>' +
      order.map(function (k) { var a = k.split('-'); return '<div class="mo"><h2>' + MONTH[+a[1] - 1] + ' ' + a[0] + '</h2><ul class="evs">' + byMonth[k].map(eventRow).join('') + '</ul></div>'; }).join('') +
      '</div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">From Team Info</p><h2>Where we play</h2></div><ul class="ticks ticks--2">' + D.tournaments.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div></section>';
  };

  var AGES = D.winnAges.concat(D.bearsAges);
  PAGES.tryouts = function () {
    var age = qs.get('age');
    return head('Tryouts', 'Players are invited before they register. Tell us about your player and we will set up a look.', 'Join Winn Baseball x CA Bears') +
      '<section class="sec"><div class="wrap tgrid"><div class="tmain">' +
      '<ol class="how"><li><b>1</b><div><h3>Ask for a tryout</h3><p>Fill in the form or text ' + C.phone + '.</p></div></li><li><b>2</b><div><h3>Come in for a look ' + smp() + '</h3><p>The staff sees your player work and finds the right team or program.</p></div></li><li><b>3</b><div><h3>Get your invitation</h3><p>Players must receive an invitation before they register.</p></div></li></ol>' +
      '<form class="form" data-sample="Your tryout request would go straight to the club.">' +
      '<h2>Ask for a tryout</h2>' +
      '<div class="frow">' + field('pname', 'Player name', 'text', 'required autocomplete="off"') + select('page', 'Travel ball age, 2026-2027', [''].concat(AGES), 'required') + '</div>' +
      '<div class="frow">' + select('pprog', 'Program', ['Not sure yet', 'Winn Competitive (tournaments)', 'Winn Developmental (practice only)', 'CA Bears (14U to 18U)']) + field('ppos', 'Positions', 'text', 'placeholder="Example: SS, P" autocomplete="off"') + '</div>' +
      '<div class="frow">' + field('gname', 'Parent or guardian name', 'text', 'required autocomplete="off"') + field('gphone', 'Cell phone', 'tel', 'required autocomplete="off"') + '</div>' +
      '<div class="fld"><label for="pnote">Anything we should know</label><textarea id="pnote" name="pnote" rows="3"></textarea></div>' +
      '<button class="btn btn--red btn--big" type="submit">Send request</button><p class="fine">Sample form. Nothing is sent or saved.</p></form>' +
      '</div><aside class="tside">' + pic('team-127.webp') +
      '<div class="note"><h3>Not sure of the age group?</h3><p>Travel ball age is set by USSSA. Use the <a href="https://usssa.com/baseball/ageCalculator" target="_blank" rel="noopener">USSSA age calculator</a>.</p></div>' +
      '<div class="note"><h3>Two ways to play at 7U to 13U</h3><p>Competitive players play tournaments. Developmental players practice only.</p></div>' +
      '</aside></div></section>' +
      (age ? '<script type="text/plain" id="preage">' + esc(age) + '</script>' : '');
  };

  PAGES.register = function () {
    return head('Register', 'No registration fee and no yearly fee. One monthly price and one player package.', '2026-2027 season') +
      '<section class="sec"><div class="wrap"><div class="g2 prices">' +
      '<div class="price price--winn"><p class="kick">Winn Baseball · 7U to 13U</p><b>' + money(D.fees.winnMonthly) + '</b><span>a month</span><p>Sibling discounts available.</p></div>' +
      '<div class="price price--bears"><p class="kick">CA Bears · 15U to 18U</p><b>' + money(D.fees.bearsMonthly) + '</b><span>a month</span><p>Sibling discounts available.</p></div></div>' +
      '<p class="fine">Prices as posted on the club’s New Player Info page. There is no registration or yearly fee.</p>' +
      '<h2 class="mt">Player packages</h2><div class="g3 pkgs">' + D.fees.packages.map(function (k) { return '<div class="pkg"><img src="' + k.logo + '" alt="" loading="lazy"><h3>' + k.name + '</h3><b>' + money(k.price) + '</b><ul>' + k.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' +
      '</div></section>' +
      '<section class="sec sec--navy"><div class="wrap"><div class="sh"><p class="kick">Sample</p><h2>Register a player</h2><p>Players must receive an invitation before they register. No card is taken on this sample page.</p></div>' +
      '<form class="form form--dark" data-sample="Your registration would go to the club, and you would pay through the club’s own checkout.">' +
      '<div class="frow">' + select('rage', 'Age group, 2026-2027', [''].concat(AGES), 'required') + select('rprog', 'Program', ['Competitive', 'Developmental']) + '</div>' +
      '<div class="frow">' + field('rname', 'Player name', 'text', 'required autocomplete="off"') + field('rsize', 'Jersey size', 'text', 'placeholder="Example: Youth L" autocomplete="off"') + '</div>' +
      '<div class="frow">' + field('rg', 'Parent or guardian name', 'text', 'required autocomplete="off"') + field('rphone', 'Cell phone', 'tel', 'required autocomplete="off"') + '</div>' +
      '<label class="chk"><input type="checkbox" id="rsib"> This is a second or third child in the program</label>' +
      '<div class="sum" id="sum" aria-live="polite"><p>Choose an age group to see the price.</p></div>' +
      '<button class="btn btn--white btn--big" type="submit">Finish sample registration</button><p class="fine">Sample form. Nothing is sent, saved or charged.</p></form></div></section>' +
      '<section class="sec"><div class="wrap"><div class="note"><h3>Not invited yet?</h3><p>Start with a tryout request and the staff will be in touch.</p><a class="more" href="tryouts.html">Ask for a tryout</a></div></div></section>';
  };

  PAGES.coaches = function () {
    return head('Coaches', 'A family-run program. Meet the people your player will work with.', 'Meet our coaches') +
      '<section class="sec"><div class="wrap">' + D.leaders.map(function (l, i) {
        return '<article class="bio' + (i % 2 ? ' bio--flip' : '') + '" id="' + l.id + '"><div class="bio__ph"><img src="' + l.photo + '" alt="' + esc(l.photoNote || l.name) + '"' + (i ? ' loading="lazy"' : '') + '>' + (l.photoNote ? '<span>' + l.photoNote + '</span>' : '') + '</div><div><p class="kick">' + l.role + '</p><h2>' + l.name + '</h2>' + l.bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></article>';
      }).join('') + '</div></section>' +
      '<section class="sec sec--navy"><div class="wrap"><div class="sh"><p class="kick">On the field</p><h2>The staff</h2></div><div class="staff">' + D.coaches.map(function (c) { return '<figure class="st"><div class="st__ph"><img src="img/coaches/' + c[1] + '.webp" alt="' + c[0] + '" loading="lazy"></div><figcaption>' + c[0] + '</figcaption></figure>'; }).join('') + '</div></div></section>' + cta();
  };

  PAGES.about = function () {
    var early = P.filter(function (p) { return p.cat === 'early'; });
    return head('About Winn Baseball', 'Started in July 2023 by Steve and Krissy Winnick.', 'Est. July 2023') +
      '<section class="sec"><div class="wrap split split--top"><div><h2>A family-run program.</h2>' + C.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<blockquote class="mission">' + esc(C.mission) + ' ' + esc(C.mission2) + '</blockquote></div>' +
      '<div class="g2 g2--tight">' + early.map(function (p) { return pic(p.f, { thumb: true, cap: esc(p.cap) }); }).join('') + '</div></div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">Why join Winn Baseball?</p><h2>Four reasons.</h2></div><ol class="why">' + C.why.map(function (w, i) { return '<li><b>' + (i + 1) + '</b><span>' + w + '</span></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec"><div class="wrap"><div class="lds">' + D.leaders.map(leaderCard).join('') + '</div></div></section>' +
      '<section class="sec sec--sky"><div class="wrap g3 links"><a href="teams.html"><h3>Teams and tournaments</h3><p>Red and Navy teams, the Developmental program and the Bears.</p></a><a href="register.html"><h3>Monthly and package fees</h3><p>One monthly price. No registration or yearly fee.</p></a><a href="facility.html"><h3>Our facility</h3><p>Indoor cages and a strength area on Bay Boulevard.</p></a></div></section>' + cta();
  };

  PAGES.facility = function () {
    var F = D.facility, fac = P.filter(function (p) { return p.cat === 'facility'; });
    return '<section class="fh"><div class="fh__ph"><img src="img/fac-142.webp" alt="Turf and batting cages inside the Winn Baseball Facility"></div><div class="wrap fh__in"><p class="crumb">' + C.address.join(', ') + '</p><h1>Winn Baseball Facility</h1><p class="pg__sub">' + F.intro[0] + '</p></div>' + stripes() + '</section>' +
      '<section class="sec"><div class="wrap split split--top"><div><h2>Indoor cages, open to the public.</h2><p>' + F.intro[1] + '</p><p>' + esc(F.about) + '</p>' +
      '<div class="btns"><a class="btn btn--red" href="' + C.cages + '" target="_blank" rel="noopener">Reserve a cage at winncages.com</a><a class="btn btn--line" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div></div>' +
      '<div><ul class="big3">' + F.headline.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul><p class="fine">' + F.uses + '.</p><ul class="tags tags--light">' + F.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec sec--navy"><div class="wrap"><div class="sh"><p class="kick">Look around</p><h2>Inside the building</h2></div>' + gallery(fac) + '<p class="fine">Photos from the club’s Winn Facility page.</p></div></section>' +
      '<section class="sec"><div class="wrap g3 facts3">' +
      '<div><h3>Players save</h3><p>Winn Baseball x CA Bears players book cages at a discounted price. Current players get the code from the club.</p></div>' +
      '<div><h3>Just expanded</h3><p>' + F.news + '</p></div>' +
      '<div><h3>Find us</h3><p>' + C.address.join('<br>') + '</p><a class="more" href="' + C.map + '" target="_blank" rel="noopener">Directions</a></div></div></section>' + cta('Train where you play', 'Winn and Bears teams work out of this building. Ask about a spot.');
  };

  PAGES.cooperstown = function () {
    return head('Cooperstown', 'Every year we bring our 12U teams to Cooperstown Dreams Park in Cooperstown, New York.', 'Winn Baseball 12U') +
      '<section class="sec"><div class="wrap split"><div class="coop coop--big"><div class="coop__from"><b>Chula Vista</b><span>California</span></div><div class="coop__line" aria-hidden="true"><i></i></div><div class="coop__to"><b>Cooperstown</b><span>New York</span></div></div>' +
      '<div><h2>The 12U year ends in Cooperstown.</h2><p>Winn players can start young, play Red or Navy each year, and make the trip together as 12U.</p><div class="btns"><a class="btn btn--red" href="team.html?t=12u-red">12U Red</a><a class="btn btn--navy" href="team.html?t=12u-navy">12U Navy</a></div></div></div></section>' +
      '<section class="sec sec--sand"><div class="wrap"><div class="sh"><p class="kick">Ready for the club to fill in</p><h2>What this page can hold</h2></div><div class="g3 steps">' +
      '<div><b>1</b><h3>Trip dates and travel</h3><p>The week, flights, and where families stay. ' + smp('Not posted yet') + '</p></div>' +
      '<div><b>2</b><h3>Who is going</h3><p>The 12U Red and Navy rosters for the trip. ' + smp('Not posted yet') + '</p></div>' +
      '<div><b>3</b><h3>Photos from the week</h3><p>An album parents can open and share. ' + smp('Not posted yet') + '</p></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh sh--row"><div><p class="kick">Club photos</p><h2>Winn teams.</h2></div><a class="more" href="photos.html">All photos</a></div></div>' + ribbon(['team-132.webp', 'team-100.webp', 'team-088.webp', 'team-116.webp', 'team-079.webp', 'team-118.webp']) + '<div class="wrap"><p class="fine">Club photos from the Team Info page. They are not labelled by trip or team.</p></div></section>' + cta();
  };

  PAGES.photos = function () {
    var cats = [['all', 'All'], ['winn', 'Winn teams'], ['bears', 'CA Bears'], ['facility', 'Facility'], ['early', 'Early days']];
    return head('Photos', 'Rings, banners and the building we train in.', 'Winn Baseball x CA Bears') +
      '<section class="sec"><div class="wrap"><div class="chips">' + cats.map(function (c, i) { return '<button type="button" class="chip' + (i === 0 ? ' on' : '') + '" data-cat="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div id="galwrap">' + gallery(P) + '</div><p class="fine">All photos are from the club’s own site. Captions are the club’s where it wrote one.</p></div></section>';
  };

  PAGES.news = function () {
    return head('News', 'What is new around Winn Baseball and the Bears.', 'From the club') +
      '<section class="sec"><div class="wrap"><div class="nws">' + D.news.map(function (n) {
        return '<article class="nw" id="' + n.id + '">' + pic(n.photo, { thumb: true, ratio: '4 / 3' }) + '<div><p class="kick">' + n.tag + '</p><h2>' + n.title + '</h2><p>' + esc(n.text) + '</p><a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a></div></article>';
      }).join('') + '</div><p class="fine">Each item is taken from the club’s own pages. The club posts no dates for them, so none are shown.</p></div></section>';
  };

  PAGES.contact = function () {
    return head('Contact', 'The best way to reach us is a text message.', 'Winn Baseball x CA Bears') +
      '<section class="sec"><div class="wrap tgrid"><div class="tmain">' +
      '<div class="ways"><a class="way way--main" href="' + tel() + '"><span>Text</span><b>' + C.phone + '</b><i>Best way to contact is through text message</i></a>' +
      '<a class="way" href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b></a>' +
      '<a class="way" href="' + C.map + '" target="_blank" rel="noopener"><span>Facility</span><b>' + C.address[0] + '</b><i>' + C.address[1] + '</i></a>' +
      '<a class="way" href="' + C.instagram + '" target="_blank" rel="noopener"><span>Instagram</span><b>@winnbaseball</b></a></div>' +
      '<form class="form" data-sample="Your message would go straight to the club."><h2>Message us</h2>' +
      '<div class="frow">' + field('cname', 'Name', 'text', 'required autocomplete="off"') + field('cphone', 'Cell phone or email', 'text', 'required autocomplete="off"') + '</div>' +
      '<div class="fld"><label for="cmsg">Message</label><textarea id="cmsg" name="cmsg" rows="4" required></textarea></div>' +
      '<button class="btn btn--red btn--big" type="submit">Send message</button><p class="fine">Sample form. Nothing is sent or saved.</p></form>' +
      '</div><aside class="tside">' + pic('fac-138.webp', { cap: 'The lounge at the Winn Baseball Facility.' }) +
      '<div class="note"><h3>Looking for a team?</h3><p>Start with a tryout request.</p><a class="more" href="tryouts.html">Ask for a tryout</a></div></aside></div></section>';
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (PAGES[page] || PAGES.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button type="button" class="lb__x">Close</button><button type="button" class="lb__p" aria-label="Previous photo">&lsaquo;</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';

  /* ---------- menu ---------- */
  var sheet = document.getElementById('sheet'), menuBtn = document.querySelector('.menu');
  function setMenu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); document.documentElement.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { setMenu(sheet.hidden); });
  sheet.querySelector('.sheet__x').addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeLb(); } });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lb'), lbList = [], lbI = 0;
  function showLb() { var p = photo(lbList[lbI]); lb.querySelector('img').src = 'img/' + p.f; lb.querySelector('img').alt = p.cap || 'Club photo'; lb.querySelector('figcaption').textContent = p.cap || ''; }
  function closeLb() { if (lb.hidden) return; lb.hidden = true; document.documentElement.style.overflow = ''; }
  function stepLb(n) { lbI = (lbI + n + lbList.length) % lbList.length; showLb(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.gal__i'); if (!b) return;
    lbList = [].slice.call(b.parentNode.querySelectorAll('.gal__i')).filter(function (x) { return !x.hidden; }).map(function (x) { return x.getAttribute('data-f'); });
    lbI = lbList.indexOf(b.getAttribute('data-f')); showLb(); lb.hidden = false; document.documentElement.style.overflow = 'hidden';
  });
  lb.querySelector('.lb__x').addEventListener('click', closeLb);
  lb.querySelector('.lb__p').addEventListener('click', function () { stepLb(-1); });
  lb.querySelector('.lb__n').addEventListener('click', function () { stepLb(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });

  /* ---------- sample forms: nothing is sent anywhere ---------- */
  [].forEach.call(document.querySelectorAll('form[data-sample]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = document.createElement('div'); box.innerHTML = sent(esc(f.getAttribute('data-sample')));
      var dark = f.classList.contains('form--dark'); if (dark) box.firstChild.classList.add('sent--dark');
      var done = box.firstChild; f.parentNode.replaceChild(done, f); done.setAttribute('tabindex', '-1'); done.scrollIntoView({ block: 'center' }); done.focus({ preventScroll: true });
    });
  });

  /* ---------- page extras ---------- */
  if (page === 'photos') {
    document.querySelector('.chips').addEventListener('click', function (e) {
      var c = e.target.closest('.chip'); if (!c) return; var cat = c.getAttribute('data-cat');
      [].forEach.call(this.querySelectorAll('.chip'), function (x) { x.classList.toggle('on', x === c); });
      [].forEach.call(document.querySelectorAll('.gal__i'), function (g) { g.hidden = cat !== 'all' && photo(g.getAttribute('data-f')).cat !== cat; });
    });
  }
  if (page === 'schedule') {
    document.querySelector('.chips').addEventListener('click', function (e) {
      var c = e.target.closest('.chip'); if (!c) return; var pr = c.getAttribute('data-prog');
      [].forEach.call(this.querySelectorAll('.chip'), function (x) { x.classList.toggle('on', x === c); });
      [].forEach.call(document.querySelectorAll('.ev'), function (li) { li.hidden = pr !== 'all' && li.getAttribute('data-prog') !== pr; });
      [].forEach.call(document.querySelectorAll('.mo'), function (m) { m.hidden = !m.querySelector('.ev:not([hidden])'); });
    });
  }
  if (page === 'players') {
    var pick = { Class: 'All', Position: 'All' };
    var groups = { P: ['RHP', 'LHP', 'P'], C: ['C'], IF: ['1B', '2B', '3B', 'SS', 'IF'], OF: ['LF', 'CF', 'RF', 'OF'] };
    document.querySelector('main').addEventListener('click', function (e) {
      var c = e.target.closest('.chip'); if (!c) return; pick[c.getAttribute('data-k')] = c.getAttribute('data-v');
      [].forEach.call(c.parentNode.querySelectorAll('.chip'), function (x) { x.classList.toggle('on', x === c); });
      var list = D.players.filter(function (p) { return (pick.Class === 'All' || String(p.grad) === pick.Class) && (pick.Position === 'All' || p.pos.some(function (x) { return groups[pick.Position].indexOf(x) > -1; })); });
      document.getElementById('board').innerHTML = list.map(playerCard).join(''); document.getElementById('none').hidden = !!list.length;
    });
  }
  if (page === 'alumni') {
    document.getElementById('aq').addEventListener('input', function () {
      var q = this.value.trim().toLowerCase(), n = 0;
      [].forEach.call(document.querySelectorAll('#alum li'), function (li) { var ok = li.getAttribute('data-s').indexOf(q) > -1; li.hidden = !ok; if (ok) n++; });
      document.getElementById('anone').hidden = n > 0;
    });
  }
  if (page === 'tryouts') {
    var pre = document.getElementById('preage'); if (pre) { var s = document.getElementById('page'); [].forEach.call(s.options, function (o) { if (o.textContent === pre.textContent) s.value = o.value; }); }
  }
  if (page === 'register') {
    var rage = document.getElementById('rage'), rprog = document.getElementById('rprog'), rsib = document.getElementById('rsib'), sum = document.getElementById('sum');
    var upd = function () {
      var a = rage.value; if (!a) { sum.innerHTML = '<p>Choose an age group to see the price.</p>'; return; }
      var isB = D.bearsAges.indexOf(a) > -1; rprog.disabled = isB; if (isB) rprog.value = 'Competitive';
      var pk = isB ? D.fees.packages[1] : (rprog.value === 'Developmental' ? D.fees.packages[2] : D.fees.packages[0]);
      var monthly = isB ? (a === '14U' ? null : D.fees.bearsMonthly) : D.fees.winnMonthly;
      sum.innerHTML = '<dl><div><dt>Team</dt><dd>' + (isB ? 'CA Bears ' + a : 'Winn ' + a + ' ' + rprog.value) + '</dd></div><div><dt>Monthly</dt><dd>' + (monthly ? money(monthly) : 'Ask the club') + '</dd></div><div><dt>' + pk.name + '</dt><dd>' + money(pk.price) + '</dd></div><div><dt>Registration fee</dt><dd>$0</dd></div>' + (rsib.checked ? '<div><dt>Sibling discount</dt><dd>Applied by the club</dd></div>' : '') + '</dl>' +
        (a === '14U' ? '<p class="fine">The club posts a 15U to 18U Bears price and a 7U to 13U Winn price, but not one for 14U.</p>' : '');
    };
    [rage, rprog, rsib].forEach(function (el) { el.addEventListener('change', upd); });
  }
  if (page === 'player') {
    var p0 = D.players.filter(function (x) { return x.id === qs.get('p'); })[0] || D.players[0];
    var img = document.getElementById('cardimg'), style = 'navy', canvas = document.createElement('canvas');
    var logo = new Image(); logo.src = 'img/logo-ca.png';
    var draw = function () {
      var W = 1080, H = 1350, x = canvas.getContext('2d'); canvas.width = W; canvas.height = H;
      var th = { navy: ['#132447', '#ffffff', '#ae2722', '#9cc9e8'], red: ['#ae2722', '#ffffff', '#132447', '#ffd9a0'], white: ['#fffcf5', '#132447', '#ae2722', '#3a4781'] }[style];
      x.fillStyle = th[0]; x.fillRect(0, 0, W, H);
      x.fillStyle = th[2]; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 150, W, 150);
      x.globalAlpha = style === 'white' ? 0.12 : 0.16; if (logo.complete && logo.naturalWidth) x.drawImage(logo, W - 640, 120, 600, 600 * logo.naturalHeight / logo.naturalWidth); x.globalAlpha = 1;
      if (logo.complete && logo.naturalWidth) x.drawImage(logo, 70, 80, 150, 150 * logo.naturalHeight / logo.naturalWidth);
      x.fillStyle = th[3]; x.font = '700 34px "Instrument Sans", sans-serif'; x.fillText('CA BEARS x WINN BASEBALL', 250, 140); x.fillText(team(p0.team).name.toUpperCase() + '  ·  CLASS OF ' + p0.grad, 250, 190);
      x.fillStyle = th[1]; x.font = '800 300px "Bricolage Grotesque", sans-serif'; x.fillText('#' + p0.num, 60, 560);
      x.font = '800 118px "Bricolage Grotesque", sans-serif'; x.fillText(p0.name.toUpperCase(), 66, 720, W - 130);
      x.fillStyle = th[3]; x.font = '700 50px "Instrument Sans", sans-serif'; x.fillText(p0.pos.join(' / ') + '   B/T ' + p0.bats + '/' + p0.throws + '   ' + p0.ht + '  ' + p0.wt, 70, 800, W - 140);
      p0.measurables.forEach(function (m, i) {
        var cx = 70 + (i % 2) * 480, cy = 900 + Math.floor(i / 2) * 140;
        x.fillStyle = th[1]; x.font = '800 72px "Bricolage Grotesque", sans-serif'; x.fillText(m[1], cx, cy + 60);
        x.fillStyle = th[3]; x.font = '600 30px "Instrument Sans", sans-serif'; x.fillText(m[0].toUpperCase(), cx, cy + 100);
      });
      x.fillStyle = '#ffffff'; x.font = '700 40px "Instrument Sans", sans-serif'; x.fillText('SAMPLE CARD  ·  NOT A REAL PLAYER', 70, H - 62);
      img.src = canvas.toDataURL('image/png');
    };
    var go = function () { (document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 100px "Bricolage Grotesque"'), document.fonts.load('700 40px "Instrument Sans"')]) : Promise.resolve()).then(draw, draw); };
    if (logo.complete) go(); else { logo.onload = go; logo.onerror = go; }
    document.querySelector('.chips--card').addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (!c) return; style = c.getAttribute('data-style'); [].forEach.call(this.querySelectorAll('.chip'), function (x) { x.classList.toggle('on', x === c); }); draw(); });
    document.getElementById('dl').addEventListener('click', function () { var a = document.createElement('a'); a.download = 'sample-player-card.png'; a.href = canvas.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); });
    document.getElementById('print').addEventListener('click', function () { window.print(); });
    document.getElementById('copy').addEventListener('click', function () {
      var b = this, done = function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy profile link'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  }
})();
