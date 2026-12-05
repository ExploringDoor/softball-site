/* PA Playmakers sample: renders every page from js/data.js and js/rosters.js. No build step. */
(function () {
  var D = window.PM, R = window.PM_ROSTERS, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var GROUPS = ['9U', '10U', '11U', '12U', '13U', '14U', '16U', 'Varsity', 'Lady Playmakers'];
  D.events.sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function team(id) { return R.teams.filter(function (t) { return t.id === id; })[0]; }
  function roster(id) { return R.players.filter(function (p) { return p.team === id; }); }
  function player(id) { return id === 'sample' ? D.samplePlayer : R.players.filter(function (p) { return p.id === id; })[0]; }
  function staffer(id) { return D.staff.filter(function (s) { return s.id === id; })[0]; }
  function hsTeams() { return R.teams.filter(function (t) { return t.hs; }).sort(function (a, b) { return roster(b.id).length ? (roster(a.id).length ? b.age - a.age : 1) : -1; }); }
  function commitOf(p) { return D.newCommits.filter(function (c) { return c.player === p.id; })[0]; }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return MONTH[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function span(e) { var a = dt(e.start), b = dt(e.end); return DAY[a.getDay()] + ' to ' + DAY[b.getDay()] + ', ' + MONTH[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTH[b.getMonth()] + ' ') + b.getDate(); }
  function eventsFor(t) { return D.events.filter(function (e) { return (e.sport || 'Baseball') === t.sport && t.age >= e.ages[0] && t.age <= e.ages[1]; }); }
  function shortlist() { return sget('pm_list') || []; }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function first(n) { return n.split(' ')[0]; }
  function last(n) { return n.split(' ').slice(1).join(' ') || n; }
  function initials(n) { return n.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function pic(src, ratio, pos, alt, cls) { return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }
  function ageMark(t) { return t.group === 'Varsity' ? '<span class="age age--v">V</span>' : '<span class="age">' + t.age + '<small>U</small></span>'; }

  /* The club motif: the white, red, white cuff stripe from the sleeve of the blue Playmakers jersey. */
  function cuff(cls) { return '<div class="cuff ' + (cls || '') + '" aria-hidden="true"></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['facility.html', 'Facility'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams.html', player: 'players.html', register: 'tryouts.html' };
  function header() {
    var here = CUR[page] || (page === 'home' ? '' : page + '.html');
    return '<div class="top"><div class="wrap top__in"><span>New Castle, PA</span><a href="' + tel(C.phone) + '">Call or text Anthony: ' + C.phone + '</a></div></div>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="PA Playmakers home"><img src="img/logo.webp" width="370" height="415" alt=""><span class="hd__wm"><b>Playmakers</b><i>Baseball and softball</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><span class="bars" aria-hidden="true"></span>Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo.webp" width="370" height="415" alt="PA Playmakers"><button id="menuClose" aria-label="Close menu">Close</button></div>' +
      '<p class="sheet__lab">The lineup</p><nav aria-label="Menu">' + NAV.map(function (n, i) { return '<a href="' + n[0] + '"><i>' + (i + 1) + '</i>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="sheet__row"><a class="btn btn--red" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="register.html">Register</a></div>' +
      '<a class="sheet__call" href="' + tel(C.phone) + '">Call or text Anthony Oliva<b>' + C.phone + '</b></a></div>';
  }
  function footer() {
    return '<footer class="ft">' + cuff() + '<div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/logo.webp" width="370" height="415" alt="PA Playmakers" loading="lazy"><p>Elite travel baseball and Lady Playmakers softball, with players from all over Western Pennsylvania and Eastern Ohio.</p></div>' +
      '<div class="ft__col"><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Recruiting</a><a href="commits.html">Commits</a><a href="schedule.html">Schedule</a><a href="coaches.html">Coaches</a><a href="facility.html">Facility</a></div>' +
      '<div class="ft__col"><h4>Families</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="news.html">News</a><a href="photos.html">Photos</a><a href="' + C.booksy + '" target="_blank" rel="noopener">Book a lesson</a></div>' +
      '<div class="ft__col"><h4>Contact</h4><span>' + C.contact + ', owner</span><a href="' + tel(C.phone) + '">' + C.phone + ' (call or text)</a><a href="mailto:' + C.email + '">' + C.email + '</a><span>' + C.town + '</span>' +
      '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></div>' +
      '</div><div class="wrap ft__fine">Sample site built for PA Playmakers by Main Line Web Design. Not the club\'s official site.</div></footer>';
  }
  function pageHead(kicker, title, sub) {
    return '<section class="ph"><div class="wrap"><p class="kick kick--w">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + cuff();
  }
  function secHead(kicker, title, more) { return '<div class="sh"><div><p class="kick">' + kicker + '</p><h2>' + title + '</h2></div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>'; }
  function teamStatus(t) { var n = roster(t.id).length; return n ? n + ' players posted' : (t.status === 'soon' ? 'Coming soon' : 'Roster posts here'); }
  function teamRow(t) {
    return '<a class="tr" href="team.html?t=' + t.id + '">' + ageMark(t) + '<span class="tr__body"><b>' + esc(t.name) + '</b><span>' + (t.coach ? 'Coach ' + esc(t.coach) : 'Coach to be announced') + '</span></span><em>' + teamStatus(t) + '</em></a>';
  }
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from' : 'Add to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"/></svg></button>'; }
  function faceBox(c, cls) { return '<span class="face ' + (cls || '') + '">' + (c.face ? '<img src="' + c.face + '" alt="' + esc(c.name) + '" loading="lazy">' : '<i>' + initials(c.name) + '</i>') + '</span>'; }
  function rosterTile(p, link) {
    var c = commitOf(p), inner = '<span class="no">' + esc(p.num) + '</span><span class="rt__body"><b>' + esc(p.name) + '</b>' + (c ? '<span class="chip">Committed: ' + esc(c.college) + '</span>' : (link ? '<span>Player page</span>' : '')) + '</span>';
    return link ? '<a class="rt" href="player.html?p=' + p.id + '">' + inner + '<span class="rt__go" aria-hidden="true">&rsaquo;</span></a>' : '<div class="rt">' + inner + '</div>';
  }
  function eventRow(e) {
    var a = dt(e.start);
    return '<div class="ev"><span class="ev__date"><b>' + MONTH[a.getMonth()].slice(0, 3) + '</b><i>' + a.getDate() + '</i></span><span class="ev__body"><b>' + esc(e.name) + '</b><span>' + span(e) + '</span><span>' + esc(e.place) + (e.note ? '. ' + esc(e.note) : '') + '</span></span><span class="ev__ages">' + (e.sport === 'Softball' ? 'Softball' : (e.ages[1] >= 18 ? (e.ages[0] >= 15 ? '16U, Varsity' : e.ages[0] + 'U to Varsity') : e.ages[0] + 'U to ' + e.ages[1] + 'U')) + sample() + '</span></div>';
  }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function contactCard(lead) {
    return '<div class="cc"><img src="img/staff/anthony-oliva.webp" alt="Anthony Oliva" loading="lazy"><div><p class="kick kick--w">' + (lead || 'Club contact') + '</p><h3>' + C.contact + '</h3><span>Owner and head coach</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><span>Call or text</span><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>';
  }
  function tryoutCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><p class="kick kick--w">Tryouts</p><h2>Ready to become a Playmaker?</h2><p>To schedule a tryout, call or text Anthony Oliva at ' + C.phone + ' or email ' + C.email + '.</p></div><div class="row"><a class="btn btn--white" href="tryouts.html">Tryout sign-up</a><a class="btn btn--line" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></section>';
  }
  function commitRow(c) {
    return '<div class="nc"><button class="nc__face" data-lb="' + c.graphic + '" data-cap="' + esc(c.name + ', ' + c.college + '. Posted by the club on Facebook, ' + longDate(c.date)) + '" aria-label="See the announcement for ' + esc(c.name) + '">' + faceBox(c) + '</button>' +
      '<div class="nc__body"><span class="nc__d">' + longDate(c.date) + '</span><b>' + esc(c.name) + '</b><span class="nc__to">' + esc(c.college) + '</span>' +
      '<span class="nc__links">' + (c.player ? '<a href="player.html?p=' + c.player + '">Player page</a>' : '') + '<button data-lb="' + c.graphic + '" data-cap="' + esc(c.name + ', ' + c.college + '. Posted by the club on Facebook, ' + longDate(c.date)) + '">See the announcement</button></span></div></div>';
  }
  /* The back of a Playmakers jersey: name arched over the number, the cuff stripe on each sleeve. */
  function jersey(p) {
    var nm = last(p.name).toUpperCase(), fs = Math.max(20, Math.min(40, Math.round(330 / nm.length)));
    var body = 'M96 8C120 30 200 30 224 8L310 44 286 122 256 110V336H64V110L34 122 10 44Z';
    function band(d1, d2, cls) {
      var nx = .956, ny = -.294, ux = .294, uy = .956, e = 14;
      function pt(x, y, d, s) { return [x + nx * d + ux * s, y + ny * d + uy * s]; }
      var L = [pt(10, 44, d1, -e), pt(34, 122, d1, e), pt(34, 122, d2, e), pt(10, 44, d2, -e)];
      function poly(a) { return '<polygon class="' + cls + '" points="' + a.map(function (v) { return v[0].toFixed(1) + ',' + v[1].toFixed(1); }).join(' ') + '"/>'; }
      return poly(L) + poly(L.map(function (v) { return [320 - v[0], v[1]]; }));
    }
    function n(cls) { return '<text class="jsy__no ' + cls + '" x="160" y="292" text-anchor="middle">' + esc(p.num) + '</text>'; }
    return '<svg class="jsy" viewBox="0 0 320 344" role="img" aria-label="Number ' + esc(p.num) + ', ' + esc(p.name) + '">' +
      '<defs><clipPath id="jsyClip"><path d="' + body + '"/></clipPath></defs>' +
      '<path class="jsy__body" d="' + body + '"/>' +
      '<g clip-path="url(#jsyClip)">' + band(5, 19, 'jsy__w') + band(9.500, 14.500, 'jsy__r') +
      '<path class="jsy__cw" d="M96 8C120 30 200 30 224 8"/><path class="jsy__cr" d="M96 8C120 30 200 30 224 8"/></g>' +
      '<path id="jsyArc" d="M72 116Q160 72 248 116" fill="none"/>' +
      '<text class="jsy__nm" font-size="' + fs + '" text-anchor="middle"><textPath href="#jsyArc" startOffset="50%">' + esc(nm) + '</textPath></text>' +
      n('jsy__no--r') + n('') + '</svg>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var groups = GROUPS.map(function (g) { return { g: g, teams: R.teams.filter(function (t) { return t.group === g; }) }; });
    return '<section class="hero"><div class="hero__photo">' + pic('img/photos/celebrate.webp', '5/4', '50% 12%', 'A Playmakers player celebrates on second base', 'hero__pic') + '</div>' +
      '<div class="hero__panel"><div class="hero__in"><img class="hero__logo" src="img/logo.webp" width="370" height="415" alt="PA Playmakers">' +
      '<p class="kick">New Castle, PA</p><h1>Develop. Compete. <em>Become a Playmaker.</em></h1><p class="hero__sub">' + esc(D.intro) + '</p>' +
      '<div class="row"><a class="btn btn--red" href="tryouts.html">Become a Playmaker</a><a class="btn btn--ghost" href="teams.html">Find your team</a></div></div></div></section>' + cuff('cuff--blue') +

      '<section class="sec sec--blue"><div class="wrap"><div class="sh sh--w"><div><p class="kick kick--w">For college coaches</p><h2>Every 16U and Varsity Playmaker has a page</h2></div><a class="more more--w" href="players.html">Open the player board</a></div>' +
      '<div class="rec"><div class="rec__txt"><p class="lead">Open a player, save him to your list, share the link. Each page shows the player\'s team, number, coach and commitment, and who to call.</p>' +
      '<div class="rec__teams">' + hsTeams().map(function (t) { var n = roster(t.id).length; return '<a href="' + (n ? 'players.html?t=' + t.id : 'team.html?t=' + t.id) + '"><b>' + esc(t.short) + '</b><span>' + (n ? n + ' player pages' : 'Roster posts here') + '</span></a>'; }).join('') + '</div></div>' +
      '<div class="rec__new"><h3>New commitments</h3>' + D.newCommits.map(commitRow).join('') + '<a class="more" href="commits.html">All commitments</a></div></div></div></section>' + cuff() +

      '<section class="sec"><div class="wrap">' + secHead('Our teams', 'Find your Playmakers team', ['teams.html', 'All 18 teams']) +
      '<div class="lu">' + groups.map(function (x) {
        var t0 = x.teams[0], lady = x.g === 'Lady Playmakers';
        return '<div class="lu__row">' + (lady ? '<span class="age age--l">Lady</span>' : ageMark(t0)) + '<div class="lu__teams">' + x.teams.map(function (t) {
          var lab = lady ? t.age + 'U' : (x.teams.length > 1 ? t.name.replace(x.g + ' ', '') : t.name);
          return '<a href="team.html?t=' + t.id + '"><b>' + esc(lab) + '</b>' + (x.teams.length === 1 ? '<span>Coach ' + esc(t.coach) + '</span>' : '') + '</a>';
        }).join('') + '</div></div>';
      }).join('') + '</div></div></section>' +

      '<section class="sec sec--chalk"><div class="wrap two"><div class="tilt">' + pic('img/photos/about.webp', '1600/1375', '', 'A Playmakers coach talks with his players') + '</div>' +
      '<div><p class="kick">Who we are</p><h2>' + esc(D.who.title) + '</h2><p class="lead">' + esc(D.who.text[0]) + '</p><p>' + esc(D.who.text[1]) + '</p><p>' + esc(D.who.text[2]) + '</p><a class="more" href="coaches.html">Meet the coaches</a></div></div></section>' +

      '<section class="sec"><div class="wrap">' + secHead('Our programs', 'The Playmaker path') +
      '<ol class="path">' + D.path.map(function (s) { return '<li><i>' + s.n + '</i><div><b>' + s.word + '</b><span class="path__n">' + s.name + '</span><p>' + esc(s.text) + '</p></div></li>'; }).join('') + '</ol>' +
      '<div class="widepic">' + pic('img/photos/tag-wide.webp', '2048/728', '', 'A Playmakers catcher puts the tag on a runner at the plate') + '</div></div></section>' +

      '<section class="sec sec--chalk"><div class="wrap two two--flip"><div><p class="kick">How we train</p><h2>Sansone Baseball Academy</h2><p class="lead">' + esc(D.train[0]) + '</p><p>' + esc(D.train[1]) + '</p><p>' + esc(D.train[2]) + '</p>' +
      '<div class="row"><a class="btn" href="facility.html">Facility and lessons</a><a class="btn btn--ghost" href="coaches.html">Coaches</a></div></div>' +
      '<div class="ppl">' + ['anthony', 'johnny-sansone', 'richie-serignese', 'dante-delillo'].map(function (id) { var s = staffer(id); return '<a href="coaches.html#' + s.id + '"><span class="ppl__ph"><img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy"></span><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap">' + secHead('From the club', 'News', ['news.html', 'All news']) +
      '<div class="nwl">' + D.news.slice(0, 4).map(newsRow).join('') + '</div></div></section>' +

      '<section class="sec sec--chalk"><div class="wrap">' + secHead('Playmakers baseball', 'Champions', ['photos.html', 'All photos']) +
      '<div class="mos">' + D.photos.filter(function (p) { return p.home; }).map(function (p) { return '<a class="mos__i' + (p.w / p.h > 1.25 ? ' mos__i--w' : '') + '" href="photos.html"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--tight"><div class="wrap"><p class="kick kick--c">Our training and team partners</p><div class="prt">' + D.partners.map(function (p) { return '<span><img src="' + p.logo + '" alt="' + esc(p.name) + '" loading="lazy"></span>'; }).join('') + '</div></div></section>' +
      tryoutCta();
  };
  function newsRow(n) {
    var d = dt(n.date);
    return '<a class="nwr" href="news.html#' + n.id + '"><span class="nwr__d"><b>' + MONTH[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></span><span class="nwr__t"><b>' + esc(n.title) + '</b><span>' + esc(n.src) + '</span></span>' + (n.face ? '<span class="face face--sm"><img src="' + n.face + '" alt="" loading="lazy"></span>' : '') + '</a>';
  }

  P.teams = function () {
    return pageHead('Building champions together', 'Our teams', 'Eighteen teams this season: baseball from 9U through Varsity, and Lady Playmakers softball. Pick a team for its coach and roster.') +
      '<section class="sec"><div class="wrap"><nav class="jump" aria-label="Jump to age">' + GROUPS.map(function (g) { return '<a href="#g-' + g.replace(/ /g, '-').toLowerCase() + '">' + (g === 'Lady Playmakers' ? 'Lady Playmakers' : g) + '</a>'; }).join('') + '</nav>' +
      GROUPS.map(function (g) {
        var ts = R.teams.filter(function (t) { return t.group === g; });
        return '<div class="grp" id="g-' + g.replace(/ /g, '-').toLowerCase() + '"><h2>' + g + (g === 'Lady Playmakers' ? ' <small>Softball</small>' : '') + '</h2><div class="trs">' + ts.map(teamRow).join('') + '</div></div>';
      }).join('') + '</div></section>' + tryoutCta();
  };

  P.team = function () {
    var t = team(q.get('t')) || team('varsity'), ros = roster(t.id), ev = eventsFor(t), co = t.coachId ? staffer(t.coachId) : null;
    document.title = t.name + ' | PA Playmakers';
    var coach = co ? '<a class="coach" href="coaches.html#' + co.id + '">' + (co.photo ? '<span class="coach__ph"><img src="' + co.photo + '" alt="' + esc(co.name) + '" loading="lazy"></span>' : '<span class="coach__ph coach__ph--no"><img src="img/logo.webp" alt=""></span>') + '<span><i>' + esc(t.coachRole || 'Coach') + '</i><b>' + esc(co.name) + '</b><em>Coach profile</em></span></a>' : '<div class="coach"><span class="coach__ph coach__ph--no"><img src="img/logo.webp" alt=""></span><span><i>Coach</i><b>To be announced</b></span></div>';
    var rosterHtml = ros.length ? '<div class="rtg">' + ros.map(function (p) { return rosterTile(p, t.hs); }).join('') + '</div>' + (t.hs ? '<p class="fine">Tap a player for his page. The club posts a number and a name today. Grad year, position and school show on each page as soon as a coach adds them.</p>' : '') :
      '<div class="empty"><img src="img/logo.webp" alt="" loading="lazy"><div><b>Roster posts here</b><span>' + (t.status === 'soon' ? 'The club\'s page for ' + esc(t.name) + ' says the roster and coaching staff are coming soon.' : 'The club has posted ' + esc(t.coach) + ' as coach and no players yet for ' + esc(t.name) + '.') + ' When the coach adds players, each one shows up on this page' + (t.hs ? ' with a page a college coach can open.' : '.') + '</span>' + (t.hs ? '<a class="more" href="player.html?p=sample">See a finished player page</a>' : '') + '</div></div>';
    return '<section class="th"><div class="wrap th__in">' + ageMark(t) + '<div><p class="kick"><a href="teams.html">Teams</a> / ' + esc(t.group) + '</p><h1>' + esc(t.name) + '</h1><p class="th__sub">PA Playmakers ' + t.sport.toLowerCase() + ', 2027 season</p></div></div></section>' + cuff('cuff--blue') +
      '<section class="sec"><div class="wrap two two--side"><div>' + secHead('2027', 'Roster', t.hs && ros.length ? ['players.html?t=' + t.id, 'Open on the player board'] : null) + rosterHtml + '</div>' +
      '<aside><p class="kick">Coaching staff</p>' + coach + (t.status !== 'soon' ? '<p class="fine">Questions about ' + esc(t.name) + '? Call or text Anthony Oliva at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>' : '') + '</aside></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap">' + secHead('2027 season', 'Schedule', ['schedule.html?t=' + t.id, 'Full schedule']) + '<p class="note">' + sample('Sample schedule') + ' The club has not posted a schedule yet. These weekends are made up to show how a team schedule reads here.</p><div class="evs">' + ev.map(eventRow).join('') + '</div></div></section>' + tryoutCta();
  };

  P.players = function () {
    var hs = hsTeams();
    return pageHead('For college coaches', 'Player board', 'Every posted Playmaker on a 16U or Varsity roster. Tap a player for a page you can save and share.') +
      '<section class="sec"><div class="wrap"><div class="flt"><div class="fld"><label for="fq">Search name or number</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All teams</option>' + hs.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fc">Status</label><select id="fc"><option value="">Any</option><option value="c">Committed</option><option value="u">No commitment posted</option></select></div>' +
      '<label class="chk"><input type="checkbox" id="fs"> My list only</label></div>' +
      '<p class="fine" id="count" aria-live="polite"></p><div id="board"></div>' +
      '<div class="bt bt--smp"><div class="bt__h"><b>A finished row</b>' + sample() + '</div><div class="br"><a class="br__main" href="player.html?p=sample"><span class="no">00</span><span class="br__who"><b>Sample Player</b><span>Class of 2028 &middot; RHP / SS &middot; R / R &middot; Sample High School</span></span></a></div>' +
      '<p class="fine">The club posts a number and a name for each player today. When a coach adds grad year, position and school, every row reads like this one, and the board filters by them.</p></div>' +
      '</div></section>' +
      '<section class="sec sec--chalk"><div class="wrap two"><div><p class="kick">Want to see a player?</p><h2>One call reaches the club</h2><p>Anthony Oliva owns PA Playmakers and can connect you with any player\'s coach and family.</p></div>' + contactCard() + '</div></section>';
  };
  function boardRender() {
    var s = (document.getElementById('fq').value || '').toLowerCase().trim(), tid = document.getElementById('ft').value, st = document.getElementById('fc').value, mine = document.getElementById('fs').checked, list = shortlist();
    var total = 0, html = '', filtered = s || st || mine;
    hsTeams().filter(function (t) { return !tid || t.id === tid; }).forEach(function (t) {
      var all = roster(t.id), ros = all.filter(function (p) {
        var c = commitOf(p);
        if (st === 'c' && !c) return false; if (st === 'u' && c) return false; if (mine && list.indexOf(p.id) < 0) return false;
        return !s || (p.name + ' ' + p.num + ' #' + p.num + (c ? ' ' + c.college : '')).toLowerCase().indexOf(s) > -1;
      });
      total += ros.length;
      if (!ros.length && (filtered || all.length)) return;
      html += '<div class="bt"><div class="bt__h"><a href="team.html?t=' + t.id + '"><b>' + esc(t.name) + '</b></a><span>' + esc(t.coachRole || 'Coach') + ' ' + esc(t.coach) + '</span></div>' +
        (ros.length ? '<div class="bt__rows">' + ros.map(function (p) { var c = commitOf(p); return '<div class="br"><a class="br__main" href="player.html?p=' + p.id + '"><span class="no">' + esc(p.num) + '</span><span class="br__who"><b>' + esc(p.name) + '</b>' + (c ? '<span class="chip">Committed: ' + esc(c.college) + '</span>' : '<span>' + esc(t.short) + '</span>') + '</span></a>' + starBtn(p) + '</div>'; }).join('') + '</div>' : '<div class="br br--empty">Roster posts here. The club has posted a coach and no players yet.</div>') + '</div>';
    });
    document.getElementById('board').innerHTML = html || '<div class="empty"><div><b>No players match</b><span>Clear a filter to see more.</span></div></div>';
    document.getElementById('count').textContent = total + (total === 1 ? ' player' : ' players') + (mine ? ' on my list' : '');
  }

  P.player = function () {
    var p = player(q.get('p')) || player('ryder-jackson-varsity'), t = team(p.team), ev = eventsFor(t), c = commitOf(p), co = staffer(t.coachId), S = p.sample;
    document.title = p.name + ', ' + t.name + ' | PA Playmakers';
    var facts = [['Team', 'PA Playmakers ' + t.name], ['Number', '#' + p.num], ['Grad year', p.grad], ['Position', p.pos], ['Bats / throws', p.bt], ['Height, weight', p.ht], ['School', p.school], ['GPA', p.gpa], [t.coachRole.split(' /')[0], t.coach], ['College', c ? c.college : '']].filter(function (f) { return f[1]; });
    return (S ? '<div class="smpbar"><div class="wrap">' + sample() + ' Every detail about this player is made up. It shows what a finished Playmakers player page looks like.</div></div>' : '') +
      '<section class="plh"><div class="wrap plh__in"><div class="plh__jsy">' + jersey(p) + '</div><div class="plh__who"><p class="kick"><a href="players.html">Player board</a> / <a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></p><h1>' + esc(p.name) + '</h1>' +
      '<p class="plh__line">' + [S ? p.pos : '', S ? 'Class of ' + p.grad : '', 'PA Playmakers ' + t.name, '#' + p.num].filter(Boolean).map(esc).join(' &middot; ') + '</p>' +
      (c ? '<p class="plh__com"><span>Committed</span>' + esc(c.college) + '</p>' : '') +
      '<div class="row">' + (S ? '' : starBtn(p)) + '<button class="btn btn--sm" id="share">Copy link to this page</button><button class="btn btn--ghost btn--sm" onclick="window.print()">Print</button></div></div></div></section>' + cuff('cuff--blue') +
      '<section class="sec"><div class="wrap two two--side"><div>' + secHead('PA Playmakers, 2027', 'Player details') + '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + (S && f[0] !== 'Team' && f[0] !== 'Head Coach' ? ' ' + sample() : '') + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (c ? '<div class="com"><button class="com__pic" data-lb="' + c.graphic + '" data-cap="' + esc(c.name + ', ' + c.college + '. Posted by the club on Facebook, ' + longDate(c.date)) + '" aria-label="See the announcement">' + faceBox(c, 'face--lg') + '</button><div><p class="kick">Commitment</p><h3>' + esc(c.college) + '</h3><p>&ldquo;' + esc(c.quote) + '&rdquo;</p><span class="fine">PA Playmakers on Facebook, ' + longDate(c.date) + '</span></div></div>' : '') +
      (S ? '<div class="slots"><h3>Measurables ' + sample() + '</h3><ul>' + p.measurables.map(function (m) { return '<li><b>' + m[0] + '</b><span>' + m[1] + '</span></li>'; }).join('') + '</ul></div>' :
        '<p class="fine">Not posted by the club yet: grad year, position, bats and throws, height and weight, school.</p>' +
        '<div class="slots"><h3>Ready for the club to fill in</h3><ul><li><b>Grad year, position, school</b><span>One line for the coach to type, and the board filters by it</span></li><li><b>Measurables</b><span>Posts here after a testing day</span></li><li><b>Game or workout footage</b><span>A link to the family\'s own clips goes here</span></li><li><b>Academics</b><span>Shown only if the family chooses to share</span></li></ul><a class="more" href="player.html?p=sample">See a finished player page</a></div>') + '</div>' +
      '<aside><div class="cc cc--col"><p class="kick kick--w">To recruit ' + (S ? 'this player' : esc(first(p.name))) + '</p><h3>Contact the club</h3><span>' + C.contact + ', owner</span><a class="cc__big" href="' + tel(C.phone) + '">' + C.phone + '</a><span>Call or text</span><a href="mailto:' + C.email + '?subject=' + encodeURIComponent(p.name + ', ' + t.name) + '">' + C.email + '</a>' +
      (co ? '<a class="cc__coach" href="coaches.html#' + co.id + '">' + (co.photo ? '<img src="' + co.photo + '" alt="' + esc(co.name) + '" loading="lazy">' : '') + '<span><i>' + esc(t.name) + ' ' + esc(t.coachRole.split(' /')[0].toLowerCase()) + '</i><b>' + esc(co.name) + '</b></span></a>' : '') + '</div></aside></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap">' + secHead('Where to watch', esc(t.name) + ' schedule') + '<p class="note">' + sample('Sample schedule') + ' The club has not posted a schedule yet. These weekends are made up to show how it reads.</p><div class="evs">' + ev.slice(0, 4).map(eventRow).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap narrow"><p class="kick">Players and parents</p><h2>Request an update</h2><p>See something that needs updated? Send a correction or new recruiting information and the club reviews it before it posts.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this request would go to the club for review."><div class="frm__g">' + field('u_name', 'Your name', 'text', 1) + field('u_email', 'Your email', 'email', 1) + field('u_grad', 'Grad year') + field('u_pos', 'Position') + field('u_school', 'School') + field('u_link', 'Recruiting profile link', 'url') + '</div><div class="fld"><label for="u_more">Anything else? <small>optional</small></label><textarea id="u_more" rows="3"></textarea></div><button class="btn" type="submit">Send update request</button></form></div></section>';
  };

  P.commits = function () {
    return pageHead('Next level', 'Commitments', 'Each commitment represents countless hours of training, competition, sacrifice, and support from coaches, teammates, and families.') +
      '<section class="sec"><div class="wrap">' + secHead('November 2026', 'New commitments') +
      '<div class="ncg">' + D.newCommits.map(commitRow).join('') + '</div>' +
      '<p class="fine">These three were announced on the club\'s Facebook page in November 2026. Tap a face to see the announcement the club posted.</p></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap">' + secHead('Playmakers alumni', 'Where Playmakers have gone') +
      '<div class="alg">' + D.commits.map(function (c) { return '<div class="al"><span class="al__logo' + (c.photo ? ' al__logo--ph' : '') + '"><img src="' + c.logo + '" alt="' + (c.photo ? esc(c.name) : esc(c.college)) + '" loading="lazy"></span><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span>' + (c.note ? '<em>' + esc(c.note) + '</em>' : '') + '</div>'; }).join('') + '</div>' +
      '<p class="fine">These fifteen are the players on the club\'s Commitments and Alumni pages, in the club\'s order.</p></div></section>' +
      '<section class="sec sec--blue"><div class="wrap two"><div><p class="kick kick--w">Current Playmakers</p><h2>See who is next</h2><p class="lead">The player board lists every posted Playmaker on a 16U or Varsity roster, one page each.</p><a class="btn btn--white" href="players.html">Open the player board</a></div><div class="quote"><p>We are proud to recognize these athletes and the colleges, universities, and programs where they will continue their journey.</p></div></div></section>' + cuff() + tryoutCta();
  };

  P.schedule = function () {
    return pageHead('2027 season', 'Schedule', 'Pick a team to see only its weekends.') +
      '<section class="sec"><div class="wrap"><p class="note">' + sample('Sample schedule') + ' The club has not posted a schedule yet. Every weekend below is made up to show how the schedule reads. Real events, fields and game times replace these.</p>' +
      '<div class="flt flt--one"><div class="fld"><label for="st">Team</label><select id="st"><option value="">All teams</option>' + R.teams.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div></div><div class="evs" id="evs"></div></div></section>' + tryoutCta();
  };
  function schedRender() { var t = team(document.getElementById('st').value); document.getElementById('evs').innerHTML = (t ? eventsFor(t) : D.events).map(eventRow).join(''); }

  var TRY_AGES = ['8U to 14U youth teams', '15U showcase team', '16U showcase team', '17U showcase team', 'Lady Playmakers softball'];
  P.tryouts = function () {
    return pageHead('Ready to join the team?', 'Tryouts', 'Schedule a tryout and take the next step with PA Playmakers.') +
      '<section class="sec"><div class="wrap two two--side"><div><p class="lead">' + esc(D.tryout[0]) + '</p><p>' + esc(D.tryout[1]) + '</p><p>To schedule a tryout, call or text Anthony Oliva at <a href="' + tel(C.phone) + '">' + C.phone + '</a> or email <a href="mailto:' + C.email + '">' + C.email + '</a>.</p>' +
      '<ol class="steps"><li><b>Call, text or sign up</b><span>Text Anthony at ' + C.phone + ' or send the form below.</span></li><li><b>Private tryout</b><span>Tryouts are set up one player at a time at Sansone Baseball Academy.</span></li><li><b>Find your team</b><span>Youth teams and showcase teams, with players from Western Pennsylvania and Eastern Ohio.</span></li></ol></div>' +
      '<aside>' + contactCard('Schedule a tryout') + '<div class="tilt tilt--r">' + pic('img/photos/lineup.webp', '1920/1275', '', 'A Playmakers team lined up along the baseline') + '</div></aside></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap narrow"><p class="kick">Tryout sign-up</p><h2>Sign up for a tryout</h2>' +
      '<form class="frm" data-sample="Thanks. On the live site this sign-up would go straight to Anthony."><div class="frm__g">' + field('t_first', 'Player\'s first name', 'text', 1) + field('t_last', 'Player\'s last name', 'text', 1) + select('t_age', 'Tryout for', TRY_AGES, 1) + field('t_dob', 'Player\'s date of birth', 'date', 1) + field('t_pos', 'Primary positions', 'text', 1) + field('t_team', 'Team last season') + field('t_email', 'Parent\'s email address', 'email', 1) + field('t_phone', 'Parent\'s phone number', 'tel', 1) + '</div>' +
      '<div class="fld"><label for="t_more">Anything we should know? <small>optional</small></label><textarea id="t_more" rows="3"></textarea></div><button class="btn btn--red" type="submit">Send tryout sign-up</button></form></div></section>' +
      '<section class="sec"><div class="wrap narrow">' + secHead('Join the team', 'Frequently asked questions') + '<div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('') + '</div></div></section>';
  };

  P.register = function () {
    return pageHead('Join the action', 'Register', 'For players who have been offered a spot on a Playmakers team.') +
      '<section class="sec"><div class="wrap two two--side"><div><form class="frm" data-sample="Thanks. On the live site this registration would go to the club."><h3>Player</h3><div class="frm__g">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + field('r_dob', 'Player date of birth', 'date', 1) + field('r_num', 'Jersey number, first choice') + '</div>' +
      select('r_team', '2027 team', R.teams.map(function (t) { return t.name + (t.coach ? ' (' + t.coach + ')' : ''); }), 1) +
      '<h3>Parent or guardian</h3><div class="frm__g">' + field('r_p1', 'Name', 'text', 1) + field('r_p1p', 'Phone', 'tel', 1) + field('r_p1e', 'Email', 'email', 1) + field('r_p2', 'Second parent or guardian') + '</div>' +
      '<h3>Uniform</h3><div class="frm__g">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 1) + select('r_pant', 'Pant size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 1) + '</div>' +
      '<label class="chk"><input type="checkbox" required> I give permission for my child to play for PA Playmakers this season.</label><button class="btn btn--red" type="submit">Submit registration</button><p class="fine">Sample form. It asks for no card or payment details and sends nothing.</p></form></div>' +
      '<aside><div class="side"><h3>Not on a team yet?</h3><p>Start with a tryout. Call or text Anthony Oliva at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p><a class="btn btn--sm" href="tryouts.html">Tryout sign-up</a></div>' +
      '<div class="side"><h3>Uniforms and spirit wear</h3><p>3N2 Sports is our exclusive uniform and spirit wear partner.</p><a class="more" href="news.html#3n2">Read the announcement</a></div></aside></div></section>';
  };

  function staffCard(s) {
    return '<article class="stf" id="' + s.id + '">' + (s.photo ? '<button class="stf__ph" data-lb="' + s.photo + '" data-cap="' + esc(s.name + ', ' + s.role) + '"><img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy"></button>' : '<span class="stf__ph stf__ph--no"><img src="img/logo.webp" alt=""></span>') +
      '<div class="stf__body"><h3>' + esc(s.name) + '</h3><p class="stf__role">' + esc(s.role) + '</p>' + (s.trains ? '<p class="stf__tr">Trains: ' + esc(s.trains) + '</p>' : '') +
      (s.bio.length ? '<ul>' + s.bio.slice(0, 5).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' + (s.bio.length > 5 ? '<details><summary>Full bio</summary><ul>' + s.bio.slice(5).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></details>' : '') : '') +
      (function () { var ts = R.teams.filter(function (t) { return t.coachId === s.id; }); return ts.length ? '<p class="stf__teams">' + ts.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</p>' : ''; })() + '</div></article>';
  }
  P.coaches = function () {
    var a = D.staff[0];
    return pageHead('Our organization', 'Coaches', 'Elite travel baseball in Western PA.') +
      '<section class="sec"><div class="wrap two two--side"><div class="prose"><p class="lead">' + esc(D.about) + '</p>' +
      '<dl class="vals">' + D.values.map(function (v) { return '<div><dt>' + v.k + '</dt><dd><b>' + v.t + '</b>' + esc(v.d) + '</dd></div>'; }).join('') + '</dl></div>' +
      '<aside class="own" id="anthony"><button class="own__ph" data-lb="' + a.photo + '" data-cap="Anthony Oliva, owner and head coach"><img src="' + a.photo + '" alt="Anthony Oliva" loading="lazy"></button><p class="kick">Our director</p><h3>' + a.name + '</h3><p class="stf__role">' + a.role + '</p><ul>' + a.bio.slice(1).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></aside></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap">' + secHead('PA Playmakers', 'Coaches and trainers') + '<div class="stfg">' + D.staff.slice(1).filter(function (s) { return s.group !== 'softball'; }).map(staffCard).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + secHead('Softball', 'Lady Playmakers coaches') + '<div class="stfg">' + D.staff.filter(function (s) { return s.group === 'softball'; }).map(staffCard).join('') + '</div></div></section>' +
      '<section class="sec sec--blue"><div class="wrap narrow"><p class="kick kick--w">Our philosophy</p>' + D.philosophy.map(function (p, i) { return '<p' + (i ? '' : ' class="lead"') + '>' + esc(p) + '</p>'; }).join('') + '<div class="quote"><p>&ldquo;' + esc(D.quote.text) + '&rdquo;</p><span>' + D.quote.by + '</span></div></div></section>' + cuff() + tryoutCta();
  };

  P.facility = function () {
    var f = D.facilities;
    return pageHead('Sansone Baseball Academy', 'Facility and training', 'Private lessons for baseball and softball players with PA Playmakers trainers, plus cage rentals.') +
      '<section class="sec"><div class="wrap"><div class="facg">' + D.facPhotos.map(function (p) { return '<button data-lb="' + p.src + '" data-cap="' + esc(p.cap) + '">' + pic(p.src, p.ratio, p.pos, p.cap) + '</button>'; }).join('') + '</div>' +
      '<div class="two two--side facp"><div class="prose"><h2>Our locations</h2><p class="lead">Our facilities provide athletes with a safe, organized, and supportive environment to train, compete, and grow.</p><p>Designed to support player development at every level, our spaces give teams the room, equipment, and structure needed for quality practices, skill training, and program activities.</p>' +
      '<div class="row"><a class="btn btn--red" href="' + C.booksy + '" target="_blank" rel="noopener">Book a session</a><a class="btn btn--ghost" href="' + C.booksy + '" target="_blank" rel="noopener">Rent a cage</a></div><p class="fine">Every session and cage rental is booked through Booksy.</p></div>' +
      '<aside class="locs">' + f.map(function (x) { return '<div class="loc"><p class="kick">' + (x.note || 'Location') + '</p><h3>' + x.name + '</h3><span>' + x.line1 + '</span><span>' + x.line2 + '</span><a class="more" href="' + x.map + '" target="_blank" rel="noopener">Directions</a></div>'; }).join('') + '</aside></div></div></section>' +
      '<section class="sec sec--chalk"><div class="wrap">' + secHead('Lessons and rentals', 'What we train') + '<p class="note">Book a private lesson in the skill you want to work on, with the trainer who specializes in it.</p>' +
      '<ol class="path path--six">' + D.lessons.map(function (l) { return '<li><i>' + l.n + '</i><div><b>' + l.name + '</b><p>' + esc(l.text) + '</p>' + (l.who ? '<span class="path__n">' + esc(l.who) + '</span>' : '') + '</div></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec"><div class="wrap">' + secHead('PA Playmakers', 'Meet our trainers', ['coaches.html', 'All coaches']) + '<p class="note">Reach out directly by phone to set up a session.</p>' +
      '<div class="trn">' + D.staff.filter(function (s) { return s.phone; }).map(function (s) { return '<div class="trn__i"><a class="trn__ph" href="coaches.html#' + s.id + '"><img src="' + s.photo + '" alt="' + esc(s.name) + '" loading="lazy"></a><div><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span><span>' + esc(s.trains) + '</span><a href="' + tel(s.phone) + '">' + s.phone + '</a></div></div>'; }).join('') + '</div></div></section>' + tryoutCta();
  };

  P.photos = function () {
    return pageHead('Playmakers baseball', 'Photos', 'Tap any photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="phg">' + D.photos.map(function (p) { var r = p.w / p.h; return '<button class="phg__i' + (r > 2 ? ' phg__i--wide' : '') + '" data-lb="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"></button>'; }).join('') + '</div>' +
      '<p class="fine">Every photo here comes from the club\'s own site. More from the club on <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> and <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a>.</p></div></section>';
  };

  P.news = function () {
    return pageHead('From the club', 'News', 'Announcements, commitments and club updates.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) {
        return '<article class="nw" id="' + n.id + '"><div class="nw__top">' + (n.face ? '<span class="face">' + '<img src="' + n.face + '" alt="" loading="lazy"></span>' : '') + '<div><p class="nw__d">' + longDate(n.date) + ' &middot; ' + esc(n.src) + '</p><h2>' + esc(n.title) + '</h2></div></div>' +
          (n.photo ? '<button class="nw__pic" data-lb="' + n.photo + '" data-cap="' + esc(n.title) + '"><img src="' + n.photo + '" alt="" loading="lazy"></button>' : '') +
          n.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + (n.ext ? '<a class="more" href="' + n.ext[0] + '" target="_blank" rel="noopener">' + n.ext[1] + '</a>' : '') + '</article>';
      }).join('') + '</div></section>';
  };

  P.contact = function () {
    return pageHead('Drop a line', 'Contact', 'Have questions or need more information? Contact us today.') +
      '<section class="sec"><div class="wrap two two--side"><div><h2>Send a message</h2><p>Our team will be happy to help with programs, registration, schedules, events, and general inquiries.</p><form class="frm" data-sample="Thanks. On the live site this message would go to the club."><div class="frm__g">' + field('c_first', 'First name', 'text', 1) + field('c_email', 'Email address', 'email', 1) + field('c_phone', 'Phone number', 'tel') + select('c_int', 'I\'m asking about', ['A tryout', 'A lesson or cage rental', 'Recruiting a player', 'Sponsoring the club', 'Something else'], 1) + '</div><div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="5" required></textarea></div><button class="btn btn--red" type="submit">Send message</button></form></div>' +
      '<aside>' + contactCard() + '<dl class="facts facts--one"><div><dt>Home</dt><dd>' + C.town + '</dd></div><div><dt>Home facility</dt><dd>Sansone Baseball Academy, 2418 Wilmington Rd., New Castle, PA 16105</dd></div><div><dt>Facebook</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">facebook.com/paplaymakersbaseball</a></dd></div><div><dt>Instagram</dt><dd><a href="' + C.instagram + '" target="_blank" rel="noopener">@playmakers_baseball</a></dd></div></dl>' +
      '<div class="spn"><p class="kick">Our valued sponsors</p><div class="prt prt--sm">' + D.partners.map(function (p) { return '<span><img src="' + p.logo + '" alt="' + esc(p.name) + '" loading="lazy"></span>'; }).join('') + '</div><p class="fine">We are grateful for the businesses, organizations, families, and community partners who believe in our mission and help make our program stronger.</p></div></aside></div></section>';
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
    if (i > -1) l.splice(i, 1); else l.push(id); sset('pm_list', l);
    b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0); b.setAttribute('aria-label', (i < 0 ? 'Remove from' : 'Add to') + ' my list');
    if (page === 'players' && document.getElementById('fs').checked) boardRender();
  });

  /* lightbox: each picture opens once, even when two buttons point at it */
  var lb = document.getElementById('lb'), lbItems = [], lbAt = 0;
  function lbShow(i) { lbAt = (i + lbItems.length) % lbItems.length; var it = lbItems[lbAt]; document.getElementById('lbImg').src = it.src; document.getElementById('lbImg').alt = it.cap; document.getElementById('lbCap').textContent = it.cap; }
  function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    var seen = {}; lbItems = [];
    [].forEach.call(document.querySelectorAll('[data-lb]'), function (el) { var s = el.getAttribute('data-lb'); if (!seen[s]) { seen[s] = 1; lbItems.push({ src: s, cap: el.getAttribute('data-cap') || '' }); } });
    lb.hidden = false; document.documentElement.style.overflow = 'hidden';
    lb.classList.toggle('lb--one', lbItems.length < 2);
    lbShow(lbItems.map(function (x) { return x.src; }).indexOf(b.getAttribute('data-lb')));
  });
  document.getElementById('lbX').addEventListener('click', lbClose);
  document.getElementById('lbP').addEventListener('click', function () { lbShow(lbAt - 1); });
  document.getElementById('lbN').addEventListener('click', function () { lbShow(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) lbClose(); if (!sheet.hidden) menu(false); } if (!lb.hidden && e.key === 'ArrowRight') lbShow(lbAt + 1); if (!lb.hidden && e.key === 'ArrowLeft') lbShow(lbAt - 1); });

  if (page === 'players') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('ft').value = q.get('t');
    ['fq', 'ft', 'fc', 'fs'].forEach(function (id) { document.getElementById(id).addEventListener('input', boardRender); });
    boardRender();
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
