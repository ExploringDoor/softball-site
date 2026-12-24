/* Nebraska Reign Softball sample site. Plain JS: one render function per page, picked by <body data-page>. */
(function () {
  var D = window.NR, C = D.club, page = document.body.dataset.page, q = new URLSearchParams(location.search);
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tel = function (p) { return 'tel:+1' + p.replace(/\D/g, ''); }, sms = function (p) { return 'sms:+1' + p.replace(/\D/g, ''); };
  var S = '<span class="smp">Sample</span>';
  var list = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
  var team = function (id) { return D.teams.filter(function (t) { return t.id === id; })[0]; };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* ---------- jersey: the back of the Reign uniform, name and number ---------- */
  var defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<pattern id="pinB" width="15" height="10" patternUnits="userSpaceOnUse"><rect width="15" height="10" fill="#5292cd"/><rect x="7" width="1.5" height="10" fill="#fff" opacity=".72"/></pattern>' +
    '<pattern id="pinW" width="15" height="10" patternUnits="userSpaceOnUse"><rect width="15" height="10" fill="#fdfdfb"/><rect x="7" width="1.4" height="10" fill="#8fb6db" opacity=".8"/></pattern></defs></svg>';
  var uid = 0;
  function jersey(name, num, kit, label) {
    var id = 'arc' + (++uid), w = kit === 'white', fs = name.length > 11 ? 23 : name.length > 7 ? 31 : 37, ink = w ? '#c0902a' : '#fff', st = w ? '#17150f' : '#c08a1c';
    return '<svg class="jersey" viewBox="0 0 320 330" role="img" aria-label="' + esc(label || ('Nebraska Reign jersey, ' + name + ' ' + num)) + '">' +
      '<path d="M112 22 L62 42 Q48 48 41 62 L6 142 Q3 150 11 154 L58 172 Q65 174 68 167 L76 148 L74 306 Q74 314 82 315 Q160 325 238 315 Q246 314 246 306 L244 148 L252 167 Q255 174 262 172 L309 154 Q317 150 314 142 L279 62 Q272 48 258 42 L208 22 Q160 44 112 22Z" fill="url(#' + (w ? 'pinW' : 'pinB') + ')" stroke="' + (w ? '#a9bccd' : '#2c679f') + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M112 22 Q160 44 208 22 L203 15 Q160 33 117 15Z" fill="' + (w ? '#e9eef2' : '#3f7eb9') + '" stroke="' + (w ? '#a9bccd' : '#2c679f') + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M76 148 L70 84 M244 148 L250 84" stroke="' + (w ? '#a9bccd' : '#2c679f') + '" stroke-width="1.6" fill="none" opacity=".75"/>' +
      '<path id="' + id + '" d="M70 116 Q160 74 250 116" fill="none"/>' +
      '<g font-family="Grenze, Georgia, serif" font-weight="800" text-anchor="middle" fill="' + ink + '" stroke="' + st + '" paint-order="stroke" stroke-linejoin="round">' +
      '<text font-size="' + fs + '" stroke-width="' + (w ? 0 : 4) + '" letter-spacing="' + (fs < 25 ? 0 : 1) + '"><textPath href="#' + id + '" startOffset="50%">' + esc(name) + '</textPath></text>' +
      '<text x="160" y="262" font-size="176" stroke-width="' + (w ? 6 : 9) + '">' + esc(num) + '</text></g></svg>';
  }
  var teamJersey = function (t) { return jersey(t.back, t.age.replace('U', ''), t.kit, t.name + ' team jersey'); };
  var belt = '<div class="belt" aria-hidden="true"><i></i><i></i><b></b><i></i><i></i></div>';

  /* ---------- shell ---------- */
  var L = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['training.html', 'Training'], ['players.html', 'For Colleges'], ['schedule.html', 'Schedule'], ['about.html', 'Our Club']];
  var M = [['alumni.html', 'Commits and Alumni'], ['news.html', 'News'], ['photos.html', 'Photos'], ['gear.html', 'Team Gear'], ['sponsors.html', 'Sponsors'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  var here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html'); if (!/\.html$/.test(here)) here += '.html';
  if (here === 'team.html') here = 'teams.html'; if (here === 'player.html') here = 'players.html';
  var lk = function (a) { return '<a href="' + a[0] + '"' + (a[0] === here ? ' aria-current="page"' : '') + '>' + a[1] + '</a>'; };
  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="hdr"><div class="hdr__in"><nav class="hdr__side hdr__l" aria-label="Main">' + L.slice(0, 3).map(lk).join('') + '</nav>' +
      '<a class="hdr__logo" href="index.html"><img src="img/logo.webp" width="1100" height="952" alt="Nebraska Reign Softball, home"></a>' +
      '<nav class="hdr__side hdr__r" aria-label="More pages">' + L.slice(3).map(lk).join('') + '</nav>' +
      '<button class="hdr__btn" type="button" aria-expanded="false" aria-controls="menu"><span></span>Menu</button></div></header>' +
      '<div class="menu" id="menu" hidden><nav class="menu__in" aria-label="All pages"><div class="menu__big">' + [['index.html', 'Home']].concat(L).map(lk).join('') + '</div><div class="menu__sm">' + M.map(lk).join('') + '</div>' +
      '<a class="btn btn--gold" href="' + sms(C.phone) + '">Text ' + C.phone + '</a></nav></div>';
  }
  function footer() {
    return '<footer class="ftr"><div class="wrap ftr__in"><img src="img/logo.webp" width="1100" height="952" alt="" loading="lazy"><div><p><b>' + C.full + '</b><br>' + C.addr + ', ' + C.city + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '<p class="ftr__l">' + [['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact'], [C.facebook, 'Facebook'], [C.x, 'X']].map(lk).join('') + '</p></div></div>' +
      '<p class="ftr__s wrap">Sample site built for Nebraska Reign by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function head(t, p, extra) { return '<section class="ph"><div class="wrap ph__in"><div><h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + (extra || '') + '</div></div></section>' + belt; }

  /* ---------- shared pieces ---------- */
  var rail = function (ts) {
    return '<ul class="rail">' + ts.map(function (t) {
      return '<li><a href="team.html?t=' + t.id + '"><i class="hook" aria-hidden="true"></i>' + teamJersey(t) + '<b>' + t.name + '</b><span>' + list(t.head) + '</span></a></li>';
    }).join('') + '</ul>';
  };
  var chips = function (name, opts, sel) { return '<div class="chips" role="group" data-chips="' + name + '">' + opts.map(function (o) { return '<button type="button" aria-pressed="' + (o === sel) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '<input type="hidden" name="' + name + '" value="' + esc(sel || '') + '"></div>'; };
  var f = function (l, n, t, req, ac) { return '<label class="f"><span>' + l + (req ? '' : ' <em>optional</em>') + '</span><input name="' + n + '" type="' + (t || 'text') + '"' + (req ? ' required' : '') + ' autocomplete="' + (ac || 'off') + '"></label>'; };
  var ta = function (l, n) { return '<label class="f f--w"><span>' + l + ' <em>optional</em></span><textarea name="' + n + '" rows="3"></textarea></label>'; };
  var parent = function () { return '<div class="fg">' + f('Parent or guardian', 'parent', 'text', 1, 'name') + f('Cell phone', 'phone', 'tel', 1, 'tel') + f('Email', 'email', 'email', 1, 'email') + '</div>'; };
  function wire(form, done, check) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var er = $('.err', form), m = '';
      $$('[data-chips][data-req]', form).forEach(function (c) { if (!m && !$('input', c).value) m = c.dataset.req; });
      m = m || (check ? check() : '');
      if (m) { er.textContent = m; er.hidden = false; er.scrollIntoView({ block: 'center' }); return; }
      var d = {}; new FormData(form).forEach(function (v, k) { d[k] = v; });
      var o = document.createElement('div'); o.className = 'done'; o.tabIndex = -1;
      o.innerHTML = '<img src="img/logo.webp" width="1100" height="952" alt="">' + done(d) + '<p class="done__n">This is a sample site. Nothing was sent. To reach the club today, text <a href="' + sms(C.phone) + '">' + C.phone + '</a>.</p>';
      form.replaceWith(o); o.focus(); o.scrollIntoView({ block: 'center' });
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chips] button'); if (!b) return; var g = b.parentNode;
    $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('input', g).value = b.dataset.v;
    g.dispatchEvent(new CustomEvent('pick', { bubbles: true }));
  });
  var tile = function (s) { return '<li><img src="img/sp/' + s[1] + '.webp" width="' + s[2] + '" height="' + s[3] + '" alt="' + esc(s[0]) + '" loading="lazy"></li>'; };
  var posters = function () { return D.teams.filter(function (t) { return t.photo; }); };
  var last = function (n) { return n.split(' ').pop().toUpperCase(); };
  var commitOf = function (n) { return D.commits.filter(function (c) { return c[0] === n; })[0]; };
  var comCard = function (c) { return '<li>' + jersey(last(c[0]), c[1].slice(2), 'white', c[0] + ', class of ' + c[1]) + '<b>' + c[0] + '</b><span class="com__s">' + c[2] + '</span><span>' + c[3] + (c[4] ? ', ' + c[4].toLowerCase() : '') + '</span></li>'; };
  var face = function (n, h) { var c = D.coaches[n]; return '<li><img src="img/coaches/' + c.img + '.webp" width="650" height="650" alt="' + n + '" loading="lazy"><div><' + (h || 'h3') + '>' + n + '</' + (h || 'h3') + '><p class="fc__r">' + c.role + '</p>' + c.bio.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div></li>'; };
  var boardName = { '18u-national': '18U National', '18u-regional': '18U Regional', '16u-national': '16U National', '14u-flores-parsons': '16U Flores/Parsons', '14u-gentry': '16U Gentry' };
  var newsCard = function (n) { return '<article class="nw" id="' + n.id + '"><p class="nw__m">' + n.tag + '<span>' + n.d + '</span></p><h3>' + n.t + '</h3>' + n.p.map(function (x) { return '<p>' + x + '</p>'; }).join('') + (n.a ? '<a class="more" href="' + n.a[0] + '">' + n.a[1] + '</a>' : '') + '</article>'; };

  /* real photos, always shown whole; a pair sits side by side at equal height on wide screens */
  var fig = function (k) { var p = D.pics[k]; return '<figure style="--r:' + (p[1] / p[2]).toFixed(3) + '"><button type="button" data-lb="' + p[0] + '" data-alt="' + p[3] + '"><img src="' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[3] + '" loading="lazy"></button><figcaption>' + p[4] + '</figcaption></figure>'; };
  var duo = function (a, b) { return '<div class="duo">' + fig(a) + fig(b) + '</div>'; };

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    return '<section class="hero"><div class="hero__pl" aria-hidden="true"><i></i><i></i><i></i></div><div class="hero__in"><h1><span class="vh">Nebraska Reign Softball</span>' +
      '<svg class="hero__ne" viewBox="0 0 640 132" aria-hidden="true"><path id="heroarc" d="M24 122 Q320 62 616 122" fill="none"/><text font-family="Grenze, Georgia, serif" font-weight="800" font-size="108" text-anchor="middle" fill="#fff" stroke="#d6a22a" stroke-width="9" paint-order="stroke" stroke-linejoin="round" textLength="584" lengthAdjust="spacing"><textPath href="#heroarc" startOffset="50%">NEBRASKA</textPath></text></svg>' +
      '<img class="hero__re" src="img/script-jersey.webp" width="1422" height="984" alt="" fetchpriority="high"></h1></div></section>' + belt +
      '<section class="intro"><div class="wrap intro__in"><div><p class="tag">' + C.tag + '</p><p class="intro__p">Girls travel softball, 10U to 18U, based in Valley, just outside Omaha.</p></div><div class="btns"><a class="btn btn--gold" href="tryouts.html">2027 tryouts</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div></section>' +

      '<section class="sec wht"><div class="wrap"><h2>Meet the Reign</h2>' + duo('banner', 'uniform') + '<p class="note">From the club\'s Facebook page. <a href="photos.html">All photos</a></p></div></section>' +

      '<section class="sec"><div class="wrap"><h2>Eight teams under one crown</h2><p class="lede">From 10U Jonas to 18U National. Tap a jersey for the team page.</p></div><div class="wrap">' + rail(D.teams) + '</div></section>' +

      '<section class="sec try"><div class="wrap try__in"><div><h2>Want to play for the Reign in 2027?</h2><p>The club is taking open and private tryouts now. Pick her age group and we will start the form for you.</p><div class="ages">' + D.tryoutAges.map(function (a) { return '<a href="tryouts.html?age=' + a + '#form">' + a + '</a>'; }).join('') + '</div></div>' +
      '<div class="try__t"><p>Or text her name, date of birth and current age group to John Parsons.</p><a class="btn btn--gold" href="' + sms(C.phone) + '">Text ' + C.phone + '</a></div></div></section>' +

      '<section class="sec wht"><div class="wrap"><div class="two"><h2>Next stop, college</h2><a class="more" href="alumni.html">All 17 players</a></div><p class="lede">Five players in the class of 2027 are already headed to college programs. The number on the jersey is her class.</p><ul class="com com--h">' + D.commits.slice(0, 6).map(comCard).join('') + '</ul></div></section>' +

      '<section class="sec"><div class="wrap"><h2>The people coaching your daughter</h2><ul class="fc fc--2">' + face('John Parsons') + face('Samantha Hislop') + '</ul><a class="more" href="about.html">Meet the whole staff</a></div></section>' +

      '<section class="sec tun"><div class="wrap tun__in"><div><h2>Five tunnels in Valley. Book your half hour.</h2><p class="lede">The Reign training facility at ' + C.addr + ' has five tunnels, booked online in 30 minute blocks, with 24 hour access.</p><a class="btn btn--ink" href="training.html">Book a tunnel</a></div>' + lanes() + '</div></section>' +

      '<section class="shirt"><img src="img/shirt.webp" width="1496" height="1500" alt="Black dry fit shirt with the gold Reign script and crown" loading="lazy"><div class="shirt__t"><h2>Wear the crown</h2><p>The black and gold dry fit. $25, small to 2XL.</p><a class="btn btn--gold" href="gear.html">See team gear</a></div></section>' +

      '<section class="sec rec"><div class="wrap rec__in"><p class="rec__n"><b>700+</b><span>college programs with ties to Reign leadership</span></p><div><h2>Playing in college is the plan</h2><p>Every 14U and up team is equipped with an online recruiting platform, and players are coached through evaluations, skill video and talking with recruiters. The club promotes its athletes at no cost to families.</p><a class="btn btn--ink" href="players.html">For college coaches</a></div></div></section>' +

      '<section class="sec wht"><div class="wrap"><div class="two"><div><h2>The latest</h2></div><a class="more" href="news.html">All news</a></div><div class="nws">' + D.news.slice(0, 2).map(newsCard).join('') + '</div></div></section>' +

      '<section class="sec spn"><div class="wrap"><h2>Backed by local businesses</h2><ul class="sp sp--h">' + ['aamco', 'scooters', 'thrasher', 'mustang', 'woodhouse', 'supportworks', 'remax', 'ceresco', 'waterfall', 'citywide', 'jansen', 'capsan'].map(function (k) { return tile(D.sponsors.filter(function (s) { return s[1] === k; })[0]); }).join('') + '</ul><a class="more" href="sponsors.html">All 2026 sponsors</a></div></section>';
  };
  function lanes() { return '<div class="lanes" role="img" aria-label="Five training tunnels side by side">' + [1, 2, 3, 4, 5].map(function (n) { return '<div><b>' + n + '</b><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 8h24v14L20 33 8 22z" fill="#fff"/></svg></div>'; }).join('') + '</div>'; }

  P.teams = function () {
    return head('2026 teams', 'Eight teams from 10U to 18U. National and Regional levels at the older ages.') +
      '<section class="sec"><div class="wrap">' + rail(D.teams) + '</div></section>' +
      '<section class="sec wht"><div class="wrap"><h2>Coaching staff by team</h2><div class="card"><table><thead><tr><th>Team</th><th>Head coach</th><th>Assistants</th></tr></thead><tbody>' + D.teams.map(function (t) { return '<tr><td><a href="team.html?t=' + t.id + '">' + t.name + '</a></td><td data-l="Head">' + t.head.join('<br>') + '</td><td data-l="Assistants">' + (t.asst.join('<br>') || '<span class="dim">Not listed</span>') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="note">8U tryouts are held each year too. The club\'s 2026 list starts at 10U. For the new season the club\'s recruiting page also lists 16U Flores/Parsons and 16U Gentry. See them on the <a href="players.html">players board</a>.</p></div></section>' + cta();
  };
  P.team = function () {
    var t = team(q.get('t')) || D.teams[0], i = D.teams.indexOf(t), nx = D.teams[(i + 1) % D.teams.length], rec = /1[468]U/.test(t.age), bn = boardName[t.id], rs = D.players.filter(function (p) { return p[4] === bn; }), cs = t.head.concat(t.asst).filter(function (n) { return D.coaches[n]; });
    document.title = t.name + ' | Nebraska Reign Softball';
    return '<section class="tm"><div class="wrap tm__in"><div class="tm__j">' + teamJersey(t) + '</div><div><h1>' + t.name + '</h1><dl><div><dt>Head coach' + (t.head.length > 1 ? 'es' : '') + '</dt><dd>' + t.head.join('<br>') + '</dd></div>' + (t.asst.length ? '<div><dt>Assistants</dt><dd>' + t.asst.join('<br>') + '</dd></div>' : '') + '</dl><div class="btns"><a class="btn btn--gold" href="tryouts.html?age=' + t.age + '#form">Try out for ' + t.age + '</a><a class="btn btn--ink" href="schedule.html">Schedule</a></div></div></div></section>' + belt +
      (t.photo ? '<section class="tphoto"><img src="' + t.photo + '" width="1498" height="748" alt="Nebraska Reign ' + t.name + ', 2026 team photo"><p class="wrap note">2026 team photo.</p></section>' : '') +
      '<section class="sec"><div class="wrap"><h2>' + (bn && bn !== t.name ? 'Players' : 'Roster') + '</h2>' + (bn && bn !== t.name ?
        '<p class="lede">For the new season the club\'s recruiting page lists a ' + bn + ' team. ' + (rs.length > 1 ? 'These are its ' + rs.length + ' players.' : 'One player is on it so far.') + '</p>' + rosT(rs) :
        rs.length ? '<p class="lede">' + rs.length + ' players, as listed on the club\'s recruiting page. Tap a name for her page.</p>' + rosT(rs) :
        '<p class="lede">The club has not posted this roster online, so these lines show the layout only. ' + S + '</p><div class="card"><table class="ros"><thead><tr><th>No.</th><th>Player</th><th>Position</th></tr></thead><tbody>' + ['P', 'C', 'SS', 'OF'].map(function (p) { return '<tr><td>00</td><td>Sample Player</td><td>' + p + '</td></tr>'; }).join('') + '</tbody></table></div>') +
      (t.photo ? '' : '<p class="note">The ' + t.name + ' 2026 team photo by Casey Fritton Photography is on the <a href="' + C.site + '/about-1">club\'s teams page</a>.</p>') + '</div></section>' +
      (cs.length ? '<section class="sec wht"><div class="wrap"><h2>Coaching this team</h2><ul class="fc fc--2">' + cs.map(function (n) { return face(n); }).join('') + '</ul></div></section>' : '') +
      (rec ? '<section class="sec wht"><div class="wrap split"><div><h2>Recruiting at ' + t.age + '</h2><p>Every 14U and up team is equipped with an online recruiting platform, overseen by leadership with ties to over 700 college programs.</p></div><a class="btn btn--ink" href="players.html">For college coaches</a></div></section>' : '') +
      '<section class="next"><a class="wrap" href="team.html?t=' + nx.id + '"><span>Next team</span><b>' + nx.name + '</b></a></section>';
  };
  function rosT(rs) { return '<div class="card"><table class="ros ros--r"><thead><tr><th>Player</th><th>Position</th><th>Class</th></tr></thead><tbody>' + rs.map(function (p) { return '<tr><td><a href="player.html?p=' + p[0] + '">' + p[1] + '</a>' + (commitOf(p[1]) ? '<span>' + commitOf(p[1])[2] + '</span>' : '') + '</td><td>' + p[3] + '</td><td>' + p[2] + '</td></tr>'; }).join('') + '</tbody></table></div>'; }
  P.tryouts = function () {
    var a = D.tryoutAges.indexOf(q.get('age')) > -1 ? q.get('age') : '';
    return head('2027 tryouts', 'Now accepting opens and privates for every age group, 8U to 18U.', '<div class="btns"><a class="btn btn--ink" href="#form">Fill out the form</a><a class="btn btn--line2" href="' + sms(C.phone) + '">Text ' + C.phone + '</a></div>') +
      '<section class="sec"><div class="wrap why">' + D.why.map(function (w) { return '<div><h3>' + w[0] + '</h3><p>' + w[1] + '</p></div>'; }).join('') + '</div></section>' +
      '<section class="sec blk" id="form"><div class="wrap nar"><h2>Tell us about your player</h2><p>The club will reply with a date, a time and a field.</p><form class="form">' +
      '<fieldset><legend>Tryout type</legend>' + chips('type', ['Open tryout', 'Private tryout'], 'Open tryout') + '</fieldset>' +
      '<fieldset><legend>Current age group</legend>' + chips('age', D.tryoutAges, a).replace('data-chips', 'data-req="Pick an age group." data-chips') + '</fieldset>' +
      '<fieldset id="lvl"' + (/1[468]U/.test(a) ? '' : ' hidden') + '><legend>Level she is looking for</legend>' + chips('level', ['National', 'Regional', 'Not sure'], 'Not sure') + '</fieldset>' +
      '<div class="fg">' + f('Player name', 'player', 'text', 1) + f('Date of birth', 'dob', 'date', 1) + f('Current team', 'team') + f('Positions', 'pos') + '</div>' + parent() + ta('Anything we should know', 'note') +
      '<p class="err" role="alert" hidden></p><button class="btn btn--gold" type="submit">Send tryout request</button><p class="fine">' + S + ' This form is a demo and sends nothing.</p></form></div></section>' +
      '<section class="sec"><div class="wrap split2"><div><h2>How tryouts ran in 2026</h2><p>Six evenings at the ' + C.field + ', ' + C.fieldAddr + '. Younger teams went first, older teams after. National and Regional levels are offered at the older age groups, A and B for younger.</p><p class="note">2027 open dates have not been posted yet. Private tryouts are by request.</p></div><div class="card"><table><thead><tr><th>2026 dates</th><th>Ages</th><th>Time</th></tr></thead><tbody>' + D.tryouts2026.map(function (r) { return '<tr><td>' + r[0] + '</td><td data-l="Ages">' + r[1] + '</td><td data-l="Time">' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div></div></section>';
  };
  P.tryouts.after = function () {
    var fm = $('form'); $('[data-chips="age"]').addEventListener('pick', function () { $('#lvl').hidden = !/1[468]U/.test($('[name=age]').value); });
    wire(fm, function (d) { return '<h3>Thanks. ' + esc(d.player) + ' is on the ' + esc(d.age) + ' list.</h3><p>' + esc(d.type) + (/1[468]U/.test(d.age) ? ', level: ' + esc(d.level) : '') + '. The club would text ' + esc(d.phone) + ' with a date and a field.</p>'; });
  };

  /* ---------- training: tunnel booking ---------- */
  var RATE = 20;
  P.training = function () {
    return head('Training in Valley', 'Five tunnels, 30 minute blocks, 24 hour access.', '<div class="btns"><a class="btn btn--ink" href="#book">Book a tunnel</a><a class="btn btn--line2" href="https://www.google.com/maps/search/?api=1&query=26099+Fort+Circle+Valley+NE+68064">Directions</a></div>') +
      '<section class="sec blk" id="book"><div class="wrap nar"><h2>Book a tunnel</h2><form class="form">' +
      '<fieldset><legend>1. Tunnel</legend><div class="lanes lanes--p" role="group" aria-label="Tunnel">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-lane="' + n + '" aria-pressed="' + (n === 1) + '" aria-label="Tunnel ' + n + '"><b>' + n + '</b><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 8h24v14L20 33 8 22z" fill="#fff"/></svg></button>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>2. Day</legend><div class="days"></div></fieldset>' +
      '<fieldset><legend>3. Time</legend>' + chips('band', ['Morning', 'Afternoon', 'Evening', 'Overnight'], 'Evening') + '<div class="slots"></div></fieldset>' +
      '<div class="tot" aria-live="polite"></div>' +
      '<div class="fg">' + f('Player name', 'player', 'text', 1) + '<label class="f"><span>Team</span><select name="team">' + D.teams.map(function (t) { return '<option>' + t.name + '</option>'; }).join('') + '<option>Not on a Reign team</option></select></label></div>' + parent() +
      '<p class="err" role="alert" hidden></p><button class="btn btn--gold" type="submit">Request these times</button><p class="fine">' + S + ' The $' + RATE + ' rate and the open times are made up to show how booking works. This form sends nothing.</p></form></div></section>' +
      '<section class="sec"><div class="wrap"><div class="split2 mb"><div><h2>Instruction by position</h2><p class="lede">Taught by instructors with real-world experience at the collegiate and national levels. Ask the club about times.</p></div>' + fig('training') + '</div><ul class="pos">' + ['Pitching', 'Catching', 'Fielding', 'Hitting'].map(function (p) { return '<li><a href="contact.html?about=' + p + '+instruction"><b>' + p + '</b><span>Ask about ' + p.toLowerCase() + '</span></a></li>'; }).join('') + '</ul><ul class="fc fc--2 mt">' + face('John Parsons') + face('Samantha Hislop') + '</ul></div></section>' +
      '<section class="sec wht"><div class="wrap split2"><div><h2>What every player works on</h2></div><ul class="ticks">' + D.dev.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></section>';
  };
  P.training.after = function () {
    var st = { lane: 1, day: 0, pick: {} }, days = [], now = new Date(), i, d;
    for (i = 1; i < 8; i++) { d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); days.push(d); }
    var B = { Overnight: [0, 12], Morning: [12, 24], Afternoon: [24, 34], Evening: [34, 48] };
    var hm = function (n) { var h = Math.floor(n / 2), m = n % 2 ? '30' : '00'; return (h % 12 || 12) + ':' + m + (h < 12 ? ' AM' : ' PM'); };
    var dl = function (x) { return DAY[x.getDay()] + ' ' + MON[x.getMonth()] + ' ' + x.getDate(); };
    function draw() {
      $$('[data-lane]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.lane === st.lane); });
      $('.days').innerHTML = days.map(function (x, k) { return '<button type="button" data-day="' + k + '" aria-pressed="' + (k === st.day) + '"><span>' + DAY[x.getDay()] + '</span><b>' + x.getDate() + '</b><span>' + MON[x.getMonth()] + '</span></button>'; }).join('');
      var r = B[$('[name=band]').value], h = '';
      for (var n = r[0]; n < r[1]; n++) { var k = st.lane + '|' + st.day + '|' + n; h += '<button type="button" data-slot="' + k + '" aria-pressed="' + !!st.pick[k] + '">' + hm(n) + '</button>'; }
      $('.slots').innerHTML = h;
      var ks = Object.keys(st.pick).sort(function (a, b) { a = a.split('|'); b = b.split('|'); return a[1] - b[1] || a[2] - b[2] || a[0] - b[0]; });
      $('.tot').innerHTML = ks.length ? '<ul>' + ks.map(function (k) { var p = k.split('|'); return '<li><span>Tunnel ' + p[0] + ', ' + dl(days[p[1]]) + ', ' + hm(+p[2]) + '</span><button type="button" data-rm="' + k + '" aria-label="Remove Tunnel ' + p[0] + ', ' + dl(days[p[1]]) + ', ' + hm(+p[2]) + '">Remove</button></li>'; }).join('') + '</ul><p><b>' + ks.length * 30 + ' minutes</b><b>$' + ks.length * RATE + ' ' + S + '</b></p>' : '<p>Tap the times you want. You can mix tunnels and days.</p>';
    }
    $('form').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var s = b.dataset, was;
      if (s.lane) st.lane = +s.lane; else if (s.day) st.day = +s.day; else if (s.slot) { if (st.pick[s.slot]) delete st.pick[s.slot]; else st.pick[s.slot] = 1; } else if (s.rm) delete st.pick[s.rm]; else return;
      was = s.day ? '[data-day="' + s.day + '"]' : s.slot ? '[data-slot="' + s.slot + '"]' : ''; draw(); if (was && $(was)) $(was).focus({ preventScroll: true });
    });
    $('[data-chips="band"]').addEventListener('pick', draw); draw();
    wire($('form'), function (d) { var n = Object.keys(st.pick).length; return '<h3>' + n * 30 + ' minutes held for ' + esc(d.player) + '</h3><ul class="done__l">' + $$('.tot li span').map(function (x) { return '<li>' + x.textContent + '</li>'; }).join('') + '</ul>'; }, function () { return Object.keys(st.pick).length ? '' : 'Tap at least one time first.'; });
  };

  P.players = function () {
    return head('For college coaches', '50 players on five teams. Every contact goes through the club.', '<div class="btns"><a class="btn btn--ink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line2" href="' + C.fieldlevel + '">Reign on FieldLevel</a></div>') +
      '<section class="sec"><div class="wrap"><h2>Players board</h2><p class="lede">The number on each jersey is her graduation year.</p><div class="flt"><label class="f"><span>Team</span><select name="team"><option>All teams</option>' + D.boardTeams.map(function (t) { return '<option' + (q.get('team') === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></label>' + chips('pos', ['All', 'P', 'C', 'IF', 'OF'], 'All') + chips('cls', ['Any class', '2026', '2027', '2028', '2029', '2030', '2031'], 'Any class') + '</div><p class="cnt" aria-live="polite"></p><ul class="board"></ul><p class="note">Names, positions and classes are from the club\'s public FieldLevel page. See what a full page can hold on the <a href="player.html">sample player</a>.</p></div></section>' +
      '<section class="sec wht"><div class="wrap split2"><div><h2>How the Reign gets players seen</h2><p>Free for families. Run by the club.</p></div><ul class="ticks">' + D.college.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></section>';
  };
  var inPos = function (p, k) { return k === 'All' || p.split(', ').some(function (x) { return k === 'P' ? /HP$/.test(x) : k === 'C' ? x === 'C' : k === 'IF' ? /^(1B|2B|3B|SS)$/.test(x) : /^(LF|CF|RF)$/.test(x); }); };
  P.players.after = function () {
    function draw() {
      var t = $('[name=team]').value, k = $('[name=pos]').value, c = $('[name=cls]').value;
      var r = D.players.filter(function (p) { return (t === 'All teams' || p[4] === t) && inPos(p[3], k) && (c === 'Any class' || p[2] === c); });
      $('.cnt').textContent = r.length + (r.length === 1 ? ' player' : ' players');
      $('.board').innerHTML = r.map(function (p) { var m = commitOf(p[1]); return '<li><a href="player.html?p=' + p[0] + '">' + jersey(last(p[1]), p[2].slice(2), 'blue', p[1] + ', class of ' + p[2]) + '<b>' + p[1] + '</b><span>' + p[3] + '</span><span>' + p[4] + '</span>' + (m ? '<em>' + m[2] + '</em>' : '') + '</a></li>'; }).join('') || '<li class="empty">No players match. Try another position or class.</li>';
    }
    $$('.flt [data-chips]').forEach(function (c) { c.addEventListener('pick', draw); }); $('[name=team]').addEventListener('change', draw); draw();
  };
  P.player = function () {
    var p = D.players.filter(function (x) { return x[0] === q.get('p'); })[0];
    if (p) {
      var m = commitOf(p[1]), i = D.players.indexOf(p), nx = D.players[(i + 1) % D.players.length]; document.title = p[1] + ' | Nebraska Reign Softball';
      return '<section class="tm"><div class="wrap tm__in"><div class="tm__j">' + jersey(last(p[1]), p[2].slice(2), 'blue', p[1] + ', class of ' + p[2]) + '</div><div><h1>' + p[1] + '</h1><dl><div><dt>Class</dt><dd>' + p[2] + '</dd></div><div><dt>Position</dt><dd>' + p[3] + '</dd></div><div><dt>Team</dt><dd>' + p[4] + '</dd></div></dl>' + (m ? '<p class="big pl__c">' + m[2] + '<span>' + m[3] + ', ' + m[4].toLowerCase() + '</span></p>' : '') + '<div class="btns"><a class="btn btn--gold" href="' + tel(C.phone) + '">Call the club</a><a class="btn btn--ink" href="players.html">Players board</a></div></div></div></section>' + belt +
        '<section class="sec"><div class="wrap split2"><h2>Recruiting ' + esc(p[1].split(' ')[0]) + '</h2><div><p>College coaches reach her through John Parsons at <a href="' + tel(C.phone) + '">' + C.phone + '</a>. No player phone numbers, emails or addresses are shown.</p><p>Her measurables, coach\'s notes and schedule go on this page once the club adds them. The <a href="player.html">sample player</a> shows the full layout.</p><a class="more" href="schedule.html">Reign schedule</a></div></div></section>' +
        '<section class="next"><a class="wrap" href="player.html?p=' + nx[0] + '"><span>Next player</span><b>' + nx[1] + '</b></a></section>';
    }
    return '<section class="tm"><div class="wrap tm__in"><div class="tm__j">' + jersey('PLAYER', '00', 'blue', 'Sample player jersey') + '</div><div><h1>Sample Player</h1><p class="big">Shortstop, class of 20XX</p><p>' + S + ' Everything on this page is made up to show what a Reign recruiting page can hold.</p><div class="btns"><a class="btn btn--gold" href="' + tel(C.phone) + '">Call the club</a><a class="btn btn--ink" href="players.html">Players board</a></div></div></div></section>' + belt +
      '<section class="sec"><div class="wrap split2"><div><h2>Measurables ' + S + '</h2><div class="card"><table class="kv"><tbody>' + [['Home to first', '0.00 sec'], ['Overhand velocity', '00 mph'], ['Exit velocity', '00 mph'], ['Bats / throws', 'R / R'], ['Verified by', 'Club staff, date']].map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table></div></div><div><h2>From her coach ' + S + '</h2><p class="big">Two or three sentences from the head coach go here, in the coach\'s own words.</p><h3>Where to see her play</h3><p>Pulled straight from the team schedule, with fields and times once they are posted.</p><a class="more" href="schedule.html">Reign schedule</a></div></div></section>' +
      '<section class="sec wht"><div class="wrap split"><div><h2>Contact goes through the club</h2><p>No player phone numbers, emails or addresses are shown. College coaches reach John Parsons at ' + C.phone + '.</p></div></div></section>';
  };
  P.alumni = function () {
    var ys = ['2027', '2026', '2025', '2024', '2021'];
    return head('Commits and alumni', '17 players, from Bryant in Rhode Island to Fort Lauderdale.') +
      ys.map(function (y, i) { return '<section class="sec' + (i % 2 ? ' wht' : '') + ' yr"><div class="wrap"><h2>Class of ' + y + '</h2><ul class="com">' + D.commits.filter(function (c) { return c[1] === y; }).map(comCard).join('') + '</ul></div></section>'; }).join('') +
      '<section class="sec wht"><div class="wrap split"><div><h2>Played for the Reign?</h2><p>Tell us where you are playing now and the club can add you. This list is from the club\'s public FieldLevel page.</p></div><a class="btn btn--ink" href="contact.html?about=Alumni+update">Send an update</a></div></section>';
  };
  P.schedule = function () {
    return head('Schedule and results', 'Tournaments, showcases and training days for all eight teams.') +
      '<section class="sec"><div class="wrap"><h2>2027 season ' + S + '</h2><p class="lede">The club has not posted 2027 dates. These six lines are made up to show how the schedule reads on a phone.</p><div class="flt">' + chips('kind', ['Everything', 'Tournament', 'Showcase', 'Training'], 'Everything') + '</div><ol class="sch"></ol></div></section>' +
      '<section class="sec wht"><div class="wrap split2"><h2>From 2026</h2><div><h3>14U in Oklahoma City</h3><p>The Under-14 Reign played a tournament in Oklahoma City the same week the Huskers were in the Women\'s College World Series.</p><a class="more" href="news.html#okc">Read more</a><h3 class="mt">Results</h3><p>Scores, finishes and titles go here as teams play. None are posted publicly for 2026.</p></div></div></section>';
  };
  P.schedule.after = function () {
    function draw() { var k = $('[name=kind]').value; $('.sch').innerHTML = D.sampleSchedule.filter(function (r) { return k === 'Everything' || r[4] === k; }).map(function (r) { var p = r[0].split('-'); return '<li><time datetime="' + r[0] + '"><b>' + +p[2] + '</b>' + MON[p[1] - 1] + '</time><div><h3>' + r[1] + '</h3><p>' + r[2] + '</p></div><p class="sch__t">' + r[3] + '<span>' + r[4] + '</span></p></li>'; }).join(''); }
    $('[data-chips]').addEventListener('pick', draw); draw();
  };
  P.about = function () {
    return head('Our club', 'Elite athletes are built. Legacies are earned.') +
      '<section class="sec"><div class="wrap split2"><h2>Our mission</h2><p class="big">To empower young athletes through elite-level training, unwavering mentorship, and a championship-driven culture that transcends the game of softball.</p></div></section>' +
      '<section class="sec wht"><div class="wrap">' + fig('staff') + '<p class="note">From the club\'s Facebook page.</p></div></section>' +
      '<section class="sec blk"><div class="wrap"><h2>Who runs the Reign</h2><ul class="stf">' + D.staff.map(function (s) { return '<li><h3>' + s[0] + '</h3><p>' + s[1] + '</p>' + (s[3] ? '<p class="stf__c">' + s[3] + '</p>' : '') + '<a href="' + tel(s[2]) + '">' + s[2] + '</a></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec wht"><div class="wrap"><h2>On the field with your daughter</h2><ul class="fc">' + Object.keys(D.coaches).map(function (n) { return face(n); }).join('') + '</ul></div></section>' +
      '<section class="sec rec"><div class="wrap"><h2>John Parsons, by the numbers</h2><ul class="nums">' + D.coaches['John Parsons'].rec.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul><p class="nums__n">Highlights from his own coach page on FieldLevel. The record is listed there as Class A/USA-ES.</p></div></section>' +
      '<section class="sec"><div class="wrap split2"><div><h2>Development</h2><p>Talent alone isn\'t enough. Greatness is built on discipline, accountability and relentless effort.</p></div><ul class="ticks">' + D.dev.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec wht"><div class="wrap split2"><div><h2>We build women who lead</h2><p>Our goal is bigger than just wins. We mentor athletes to develop confidence, composure and grit under pressure, with an emphasis on communication, accountability and goal-setting.</p></div><ul class="ticks">' + D.lead.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap"><h2>Team coaches</h2><ul class="coa">' + D.teams.map(function (t) { return '<li><a href="team.html?t=' + t.id + '">' + t.name + '</a><p><b>' + t.head.join(', ') + '</b>' + (t.asst.length ? '<br>' + t.asst.join(', ') : '') + '</p></li>'; }).join('') + '</ul></div></section>' + cta();
  };
  P.photos = function () {
    var ps = posters();
    return head('Photos', '') + (ps.length ? '<section class="sec"><div class="wrap pst">' + ps.map(function (t) { return '<figure><button type="button" data-lb="' + t.photo + '" data-alt="' + t.name + ' 2026"><img src="' + t.photo + '" width="1498" height="748" alt="Nebraska Reign ' + t.name + ', 2026 team photo" loading="lazy"></button><figcaption>' + t.name + '</figcaption></figure>'; }).join('') + '</div></section>' : '') +
      '<section class="sec"><div class="wrap">' + duo('banner', 'uniform') + duo('training', 'staff') + '<p class="note mb">From the club\'s Facebook page. Tap a photo to see it larger.</p></div><div class="wrap gal"><figure><button type="button" data-lb="img/shirt.webp" data-alt="Reign black and gold dry fit shirt"><img src="img/shirt.webp" width="1496" height="1500" alt="Reign black and gold dry fit shirt"></button><figcaption>The black and gold dry fit</figcaption></figure><figure><button type="button" data-lb="img/tryout-flyer-2026.webp" data-alt="Open tryouts flyer, June 2026"><img src="img/tryout-flyer-2026.webp" width="1148" height="1370" alt="Open tryouts flyer, June 2026"></button><figcaption>Open tryouts, June 2026</figcaption></figure></div>' +
      (ps.length ? '' : '<div class="wrap"><div class="cred"><h2>2026 team photos</h2><p>All eight 2026 team photos were shot by Casey Fritton Photography. See them on the club\'s teams page.</p><a class="btn btn--ink" href="' + C.site + '/about-1">2026 team photos</a></div></div>') + '</section>' +
      '<section class="sec wht"><div class="wrap split"><div><h2>Got a good one?</h2><p>Parents can send game photos to the club to be added here, sorted by team.</p></div><a class="btn btn--ink" href="contact.html?about=Photos">Send photos</a></div></section>';
  };
  P.news = function () { return head('News', '') + '<section class="sec"><div class="wrap nws nws--l">' + D.news.map(function (n) { return n.img ? newsCard(n).replace('</article>', '<button class="nw__i" type="button" data-lb="' + n.img[0] + '" data-alt="' + n.img[1] + '"><img src="' + n.img[0] + '" width="1148" height="1370" alt="' + n.img[1] + '" loading="lazy"></button></article>') : newsCard(n); }).join('') + '</div></section>'; };
  P.gear = function () {
    return head('Team gear', 'Black, gold and a crown over the n.') +
      '<section class="sec"><div class="wrap gear"><button class="gear__i" type="button" data-lb="img/shirt.webp" data-alt="Reign black and gold dry fit shirt"><img src="img/shirt.webp" width="1496" height="1500" alt="Black dry fit shirt with the gold Reign script and crown"></button><div><h2>Dry fit T-shirt, black and gold</h2><p class="price">$25.00</p><form class="form form--l"><fieldset><legend>Size</legend>' + chips('size', ['Small', 'Medium', 'Large', 'XL', '2XL'], '').replace('data-chips', 'data-req="Pick a size." data-chips') + '</fieldset><fieldset><legend>How many</legend><div class="qty"><button type="button" data-q="-1" aria-label="One less">&minus;</button><output>1</output><button type="button" data-q="1" aria-label="One more">+</button><b class="qty__t">$25</b></div></fieldset><div class="fg">' + f('Your name', 'name', 'text', 1, 'name') + f('Cell phone', 'phone', 'tel', 1, 'tel') + '</div><p class="err" role="alert" hidden></p><button class="btn btn--ink" type="submit">Reserve it</button><p class="fine">' + S + ' This order form is a demo. No payment is taken and nothing is sent.</p></form></div></div></section>';
  };
  P.gear.after = function () {
    var n = 1; $('.qty').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; n = Math.max(1, Math.min(20, n + +b.dataset.q)); $('.qty output').textContent = n; $('.qty__t').textContent = '$' + n * 25; });
    wire($('form'), function (d) { return '<h3>' + n + ' ' + esc(d.size) + (n > 1 ? ' shirts' : ' shirt') + ' reserved</h3><p>$' + n * 25 + ', to be paid when you pick up.</p>'; });
  };
  P.sponsors = function () {
    return head('2026 sponsors', 'Supporting youth sports. Building the next generation.') + '<section class="sec wht"><div class="wrap"><ul class="sp">' + D.sponsors.map(tile).join('') + '</ul><h2 class="mt">And thank you to</h2><ul class="spn__n">' + D.sponsorNames.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap split"><div><h2>Put your name with the Reign</h2><p>Ask the club about sponsoring the 2027 season.</p></div><a class="btn btn--ink" href="contact.html?about=Sponsorship">Become a sponsor</a></div></section>';
  };
  P.register = function () {
    return head('Player registration', 'For players who have been offered a spot.') + '<section class="sec blk"><div class="wrap nar"><form class="form"><fieldset><legend>Team</legend>' + chips('team', D.teams.map(function (t) { return t.name; }), '').replace('data-chips', 'data-req="Pick a team." data-chips') + '</fieldset>' +
      '<fieldset><legend>Payment plan ' + S + '</legend>' + chips('plan', ['Pay in full', 'Two payments', 'Monthly'], 'Pay in full') + '</fieldset>' +
      '<div class="fg">' + f('Player name', 'player', 'text', 1) + f('Date of birth', 'dob', 'date', 1) + f('Jersey number, first choice', 'num', 'number') + f('Shirt size', 'size') + '</div>' + parent() + '<div class="fg">' + f('Emergency contact', 'em', 'text', 1) + f('Emergency phone', 'emp', 'tel', 1) + '</div>' + ta('Allergies or medical notes', 'med') +
      '<p class="err" role="alert" hidden></p><button class="btn btn--gold" type="submit">Submit registration</button><p class="fine">' + S + ' No fees are shown because the club does not post them. No card is asked for and nothing is sent.</p></form></div></section>';
  };
  P.register.after = function () { wire($('form'), function (d) { return '<h3>' + esc(d.player) + ' is registered for ' + esc(d.team) + '</h3><p>Plan: ' + esc(d.plan) + '.</p>'; }); };
  P.contact = function () {
    var T = ['Tryouts', 'Tunnel booking', 'College coach', 'Sponsorship', 'Something else'], a = (q.get('about') || '').slice(0, 40); if (a && T.indexOf(a) < 0) T.unshift(a);
    return head('Contact', '') + '<section class="sec"><div class="wrap split2"><div><ul class="ctc">' + D.staff.map(function (s) { return '<li><b>' + s[0] + '</b><span>' + s[1] + '</span><a href="' + tel(s[2]) + '">' + s[2] + '</a></li>'; }).join('') + '<li><b>Email</b><a href="mailto:' + C.email + '">' + C.email + '</a></li></ul></div><div><h2>Training facility</h2><p>' + C.addr + '<br>' + C.city + '<br>24 hour access</p><a class="more" href="https://www.google.com/maps/search/?api=1&query=26099+Fort+Circle+Valley+NE+68064">Directions</a><h2 class="mt">Tryout field</h2><p>' + C.field + '<br>' + C.fieldAddr + '</p><a class="more" href="https://www.google.com/maps/search/?api=1&query=8969+Park+Drive+Ralston+NE+68127">Directions</a></div></div></section>' +
      '<section class="sec blk"><div class="wrap nar"><h2>Send a message</h2><form class="form"><fieldset><legend>What is it about?</legend>' + chips('about', T, a || 'Tryouts') + '</fieldset>' + '<div class="fg">' + f('Your name', 'name', 'text', 1, 'name') + f('Cell phone', 'phone', 'tel', 1, 'tel') + f('Email', 'email', 'email', 1, 'email') + '</div>' + ta('Message', 'msg') + '<p class="err" role="alert" hidden></p><button class="btn btn--gold" type="submit">Send message</button><p class="fine">' + S + ' This form is a demo and sends nothing.</p></form></div></section>';
  };
  P.contact.after = function () { wire($('form'), function (d) { return '<h3>Thanks, ' + esc(d.name) + '</h3><p>Your note about ' + esc(d.about.toLowerCase()) + ' would go to the club inbox.</p>'; }); };
  function cta() { return '<section class="sec try"><div class="wrap split"><div><h2>Trying out for 2027?</h2><p>Open and private tryouts, 8U to 18U.</p></div><a class="btn btn--gold" href="tryouts.html">Start here</a></div></section>'; }

  /* ---------- mount ---------- */
  document.body.innerHTML = defs + header() + '<main id="main">' + P[page]() + '</main>' + footer() + '<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button">Close</button><img alt=""></div>';
  if (P[page].after) P[page].after();
  $$('a[href^="http"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
  var mb = $('.hdr__btn'), mn = $('#menu'), root = document.documentElement;
  function menu(o) { mn.hidden = !o; mb.setAttribute('aria-expanded', o); mb.lastChild.textContent = o ? 'Close' : 'Menu'; root.classList.toggle('noscroll', o); }
  mb.addEventListener('click', function () { menu(mn.hidden); });
  var lb = $('.lb'), from; function shut() { lb.hidden = true; root.classList.remove('noscroll'); if (from) from.focus(); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-lb]'); if (b) { from = b; $('img', lb).src = b.dataset.lb; $('img', lb).alt = b.dataset.alt; lb.hidden = false; root.classList.add('noscroll'); $('button', lb).focus(); } else if (e.target.closest('.lb')) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) shut(); else if (!mn.hidden) menu(false); } });
  if (location.hash.length > 1) { var go = document.getElementById(location.hash.slice(1)); if (go) { var j = function () { go.scrollIntoView(); }; j(); window.addEventListener('load', j); } }
})();
