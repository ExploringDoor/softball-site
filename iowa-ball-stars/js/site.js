/* Iowa Ball Stars sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.IBS, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page'), P = {}, after = {};
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-'); }
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  function find(a, f) { return a.filter(f)[0]; }
  function team(id) { return find(D.teams, function (t) { return t.id === id; }); }
  function player(n) { return find(D.players, function (p) { return p[0] === n; }); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function map(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
  function pic(id, alt, cls, eager) { return '<img class="' + (cls || '') + '" src="img/p/' + id + '.webp" width="' + D.dim[id][0] + '" height="' + D.dim[id][1] + '" alt="' + esc(alt) + '"' + (eager ? '' : ' loading="lazy"') + '>'; }
  function face(id, n) { return '<img src="img/alumni/' + id + '.webp" alt="' + esc(n) + '" width="400" height="500" loading="lazy">'; }
  function btn(h, t, c) { return '<a class="btn ' + (c || '') + '" href="' + h + '">' + t + '</a>'; }
  function more(h, t) { return '<a class="more" href="' + h + '">' + t + '</a>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + cls + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(h, p, link) { return '<div class="shead"><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? more(link[0], link[1]) : '') + '</div>'; }
  var TEL = 'tel:' + C.phone.replace(/\D/g, '');

  /* The left half of the club's logo: half a ball, drawn with its seams */
  function half() { return '<svg class="half" viewBox="0 0 300 600" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="10"><path d="M300 5A295 295 0 0 0 300 595"/><path d="M0 300H300"/><path d="M96 86C250 190 250 410 96 514"/></g></svg>'; }
  function star() { return '<svg class="star" viewBox="0 0 190 350" aria-hidden="true"><path fill="currentColor" d="M2 0L51 124L188 131L83 218L118 349L2 277Z"/></svg>'; }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['coaches.html', 'Coaches']];
  var MORE = [['winter.html', 'Winter session'], ['register.html', 'Register'], ['about.html', 'About'], ['sponsors.html', 'Sponsors'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  function links(a) { var cur = location.pathname.split('/').pop() || 'index.html'; return a.map(function (n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join(''); }
  function header() {
    return '<header class="hd"><a class="hd__logo" href="index.html" aria-label="Iowa Ball Stars home"><img src="img/logo.png" alt="Iowa Ball Stars" width="637" height="619"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + links(NAV) + '</nav>' + btn('tryouts.html#signup', 'Tryout sign up', 'btn--sm hd__cta') +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button></header>' +
      '<div class="sheet" id="sheet" hidden><nav aria-label="All pages"><div class="sheet__big">' + links(NAV) + '</div><div class="sheet__more">' + links(MORE) + '</div></nav><p>Call ' + C.director + ' <a href="' + TEL + '">' + C.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in"><img src="img/logo-dark.png" alt="Iowa Ball Stars" width="637" height="619" loading="lazy"><div class="ft__links">' + links(NAV.concat(MORE)) + '</div>' +
      '<p><a href="' + TEL + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a><br><a href="' + C.fb + '" rel="noopener">Facebook</a>, <a href="' + C.ig + '" rel="noopener">Instagram</a>, <a href="' + C.x + '" rel="noopener">X</a></p></div>' +
      '<p class="wrap ft__note">Sample site built for Iowa Ball Stars by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function ph(t, sub, crumb, extra) {
    return '<section class="ph"><div class="ph__a">' + half() + '</div><div class="ph__b">' + (crumb ? '<a class="crumb" href="' + crumb[0] + '">Back to ' + crumb[1] + '</a>' : '') + '<h1>' + t + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + (extra || '') + '</div></section>';
  }

  /* ---------- shared blocks ---------- */
  function tnum(t) { return '<b class="num' + (t.big.length > 2 ? ' num--s' : '') + '">' + t.big + '</b>'; }
  function teamRow(t) {
    return '<a class="trow" href="team.html?id=' + t.id + '">' + tnum(t) + '<span><strong>' + t.name + '</strong><small>' + (t.cls ? 'Class of ' + t.cls : 'High school') + (t.roster.length ? ', ' + t.roster.length + ' players' : ', roster coming') + '</small></span></a>';
  }
  function teamLists() {
    return ['Girls', 'Boys'].map(function (s) { return '<div class="tside"><h3>' + s + '</h3><div class="trows">' + D.teams.filter(function (t) { return t.side === s; }).map(teamRow).join('') + '</div></div>'; }).join('');
  }
  function alumCard(a) { return '<article class="acard"><div class="acard__p">' + face(a[0], a[1]) + '</div><h3>' + a[1] + '</h3><p>' + a[2] + '</p><small>Class of ' + a[3] + (a[4] ? ', committed' : '') + '</small></article>'; }
  function evLabel(t) { return t === '17U' ? '17U' : t + (t === '3' ? 'rd' : 'th'); }
  function evRow(e) {
    var d = dt(e.d), ts = e.t.split(',');
    return '<li class="ev"><div class="ev__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div><div class="ev__m"><h3>' + (e.n || e.c) + '</h3>' + (e.n ? '<p>' + e.c + '</p>' : '') + '<p class="ev__t">' + ts.map(function (t) { return '<span>' + evLabel(t) + '</span>'; }).join('') + '</p></div><a class="ev__map" href="' + map(e.c) + '" rel="noopener">Map</a></li>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap">' + star() + '<div><h2>Want to be a Ball Star?</h2><p>Call ' + C.director + ' at <a href="' + TEL + '">' + C.phone + '</a>, or put your player on the tryout list.</p></div>' + btn('tryouts.html#signup', 'Tryout sign up') + '</div></section>';
  }
  function fld(id, l, type, x) { return '<div class="fld"><label for="' + id + '">' + l + '</label><input id="' + id + '" type="' + (type || 'text') + '" ' + (x == null ? 'required' : x) + '></div>'; }
  function sel(id, l, o) { return '<div class="fld"><label for="' + id + '">' + l + '</label><select id="' + id + '">' + o.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>'; }
  function area(id, l) { return '<div class="fld"><label for="' + id + '">' + l + '</label><textarea id="' + id + '" rows="3"></textarea></div>'; }
  function parent() { return '<div class="r2">' + fld('pn', 'Parent or guardian name', 'text', 'required autocomplete="name"') + fld('pp', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>' + fld('pe', 'Email', 'email', 'required autocomplete="email"'); }
  function radios(name, opts) { return '<div class="tapset">' + opts.map(function (o, i) { return '<label class="tap"><input type="radio" name="' + name + '" value="' + esc(o[0]) + '"' + (i ? '' : ' required') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div>'; }
  var NOTE = '<p class="fnote">Sample form. Nothing you type is sent or saved.</p>';
  function val(id) { var e = document.getElementById(id); return e ? e.value : ''; }
  function pick(n) { var e = document.querySelector('input[name=' + n + ']:checked'); return e ? e.value : ''; }
  function onForm(id, title, lines) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var l = lines();
      f.outerHTML = '<div class="done" id="done" tabindex="-1">' + star() + '<h3>' + title + '</h3><ul>' + l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p>This is a sample site. Nothing was sent, nothing was saved and nobody was charged.</p></div>';
      var d = document.getElementById('done'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
    });
  }

  /* ---------- pages ---------- */
  P.home = function () {
    var t = D.titles;
    return '<section class="hero"><div class="hero__a">' + half() + '<div><h1>Iowa<br>Ball Stars</h1><p>AAU basketball for girls and boys, 3rd grade through 17U. Cedar Rapids, Iowa.</p><div class="btns">' + btn('tryouts.html#signup', 'Tryout sign up', 'btn--sky') + btn('teams.html', 'See the teams', 'btn--line') + '</div></div></div>' +
      '<figure class="hero__b">' + pic('hero', 'Seven Iowa Ball Stars players with medals and a trophy at Gametime Tourneys', '', 1) + '</figure></section>' +
      '<a class="e40" href="news.html#elite40"><strong>Now part of the Elite 40</strong><span>With. Against. In front of the best.</span></a>' +
      sec('', head('Teams', 'Pick a team for its roster, coaches and schedule.', ['teams.html', 'All teams']) + teamLists()) +
      sec('ink', head('They bring things home', 'Highlights from the club\'s own photos.', ['photos.html', 'More photos']) +
        '<div class="wins"><figure class="wins__big">' + pic('baseline', 'Eight Ball Stars girls wearing medals at Beyond the Baseline') + '<figcaption><b>Beyond the Baseline</b>Medal winners</figcaption></figure><figure class="wins__big">' + pic('hoopfest', 'Ball Stars girls in Heartland Hoopfest champions shirts') + '<figcaption><b>Heartland Hoopfest</b>Champions, April 2026</figcaption></figure></div>' +
        '<ul class="wlist wlist--4">' + [t[1], t[2], t[3], t[4]].map(function (x) { return '<li><b>' + x.n + '</b><span>' + x.r + (x.y ? ', ' + x.y : '') + '</span></li>'; }).join('') + '</ul>') +
      '<section class="sess"><div class="sess__p">' + pic('eby', 'A full gym of players dribbling at Eby Fieldhouse') + '</div><div class="sess__t"><h2>Winter session</h2><p class="sess__d">' + D.winter.dates + '</p><p>Boys and girls, with tryouts at Eby Fieldhouse in Cedar Rapids. See the groups and sign up from your phone.</p>' + btn('winter.html', 'Winter session') + '</div></section>' +
      sec('', head('From here to college', 'Seven Ball Stars and the colleges they picked.', ['alumni.html', 'Alumni and commits']) + '<div class="agrid agrid--home">' + D.alumni.map(alumCard).join('') + '</div>') +
      sec('pale', '<div class="split"><div>' + head('On the road in 2026', 'Iowa, Illinois and Kentucky, from April through July.', ['schedule.html', 'Full schedule']) + '</div><ul class="evs">' + [1, 3, 7, 9].map(function (i) { return evRow(D.events[i]); }).join('') + '</ul></div>') +
      sec('', '<div class="split split--mid"><blockquote><p>He shows me that you don\'t have to be cold and mean to be a coach that demands the best from their players.</p><footer>Millie, 6th grade, on Coach Isaac</footer></blockquote><figure class="shot">' + pic('huddle-pink', 'Ball Stars huddle in pink uniforms while a second team watches from the rail above') + '</figure></div>') +
      sec('spon', '<div class="sprow"><h2>Thank you to our sponsors</h2><img src="img/sponsors/roto-rooter.webp" alt="Roto-Rooter" loading="lazy"><p><b>Lindsay Lange</b>State Farm</p>' + more('sponsors.html', 'Become a sponsor') + '</div>') + cta();
  };

  P.teams = function () {
    return ph('Teams', 'Seven girls teams and two boys teams, coached out of Cedar Rapids.') + sec('', teamLists()) +
      '<section class="wide">' + pic('lady-p32', 'Six Iowa Ball Stars players in pink uniforms') + '</section>' +
      sec('pale', head('What each age works on') + '<div class="lv">' + D.levels.map(function (l) { return '<div><h3>' + l[0] + '</h3><p>' + l[1] + '</p></div>'; }).join('') + '</div>') + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], ev = t.sk ? D.events.filter(function (e) { return e.t.split(',').indexOf(t.sk) > -1; }) : [];
    document.title = t.name + ' ' + t.side + ' | Iowa Ball Stars';
    var ros = t.roster.length ? '<ol class="ros">' + t.roster.map(function (n, i) {
      var p = t.hs && player(n), num = t.nums ? t.nums[i] : '';
      return '<li>' + (t.nums ? '<b>' + (num === '' ? '' : num) + '</b>' : '') + (p ? '<a href="player.html?id=' + slug(n) + '">' + n + '<small>' + p[2] + (p[3] ? ', ' + p[3] : '') + '</small></a>' : '<span>' + n + '</span>') + '</li>';
    }).join('') + '</ol>' : '<div class="empty"><p>The club has not posted this roster yet. When it does, names and numbers go right here.</p>' + btn('team.html?id=b8blue', 'See 8th Grade Blue', 'btn--sm') + '</div>';
    return ph(t.name, t.side + (t.cls ? ', class of ' + t.cls : ', high school') , ['teams.html', 'teams'], '') +
      sec('', '<div class="tm"><div>' + (t.img ? '<figure class="shot">' + pic(t.img, t.cap, '', 1) + '<figcaption>' + t.cap + '.</figcaption></figure>' : '<div class="tblock">' + tnum(t) + '<img src="img/logo-dark.png" alt="" width="637" height="619"></div>') +
        '<h2>Coaches</h2><ul class="cl">' + (t.coaches.length ? t.coaches.map(function (c) { return '<li>' + c + '</li>'; }).join('') : '<li>To be announced</li>') + '</ul></div><div><h2>Roster</h2>' + ros + '</div></div>') +
      sec('pale', head('2026 spring and summer') + (ev.length ? '<ul class="evs">' + ev.map(evRow).join('') + '</ul>' : '<p class="empty">The club\'s schedule page does not list events for this team yet.</p>')) + cta();
  };

  function pcard(p) {
    var t = team(p[1]), a = p[4] && find(D.alumni, function (x) { return x[0] === p[4]; });
    return '<a class="pc" href="player.html?id=' + slug(p[0]) + '"><div class="pc__p">' + (a ? face(p[4], p[0]) : '<i>' + ini(p[0]) + '</i>') + '</div><div><h3>' + p[0] + '</h3><p>' + p[2] + '</p><small>' + t.name + (p[3] ? ', class of ' + p[3] : '') + '</small>' + (a ? '<em>Committed: ' + a[2] + '</em>' : '') + '</div></a>';
  }
  P.players = function () {
    var f = [['all', 'All players'], ['g10', '10th Grade E40'], ['g17', '17U Elite'], ['2027', '2027'], ['2028', '2028'], ['2029', '2029']];
    return ph('Players board', 'High school Ball Stars, for college coaches. Tap a player for her page.') +
      sec('', '<div class="fil" role="group" aria-label="Filter players">' + f.map(function (x, i) { return '<button type="button" data-f="' + x[0] + '" aria-pressed="' + !i + '">' + x[1] + '</button>'; }).join('') + '</div><p id="pcount" class="count" aria-live="polite"></p><div class="pgrid" id="pg"></div>') +
      sec('pale', '<div class="split split--mid"><div><h2>What a full player page can hold</h2><p>Position, height, stats, schedule, film link and a contact button for coaches. Families fill in what they want shown.</p></div><div>' + btn('player.html?id=sample', 'See the sample player') + '</div></div>');
  };
  after.players = function () {
    function draw(k) { var l = D.players.filter(function (p) { return k === 'all' || p[1] === k || String(p[3]) === k; }); document.getElementById('pg').innerHTML = l.map(pcard).join(''); document.getElementById('pcount').textContent = l.length + (l.length === 1 ? ' player' : ' players'); }
    draw('all');
    document.querySelector('.fil').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(b.dataset.f); });
  };

  P.player = function () {
    var id = qs('id') || 'sample', S = id === 'sample', p = find(D.players, function (x) { return slug(x[0]) === id; });
    if (!p) { S = true; p = ['Sample Player', 'g17', 'Hometown High School', 2028]; }
    document.title = p[0] + ' | Iowa Ball Stars';
    var t = team(p[1]), a = p[4] && find(D.alumni, function (x) { return x[0] === p[4]; }), ev = D.events.filter(function (e) { return e.t.split(',').indexOf(t.sk) > -1; });
    var facts = [['Team', '<a href="team.html?id=' + t.id + '">' + t.name + '</a>'], ['School or hometown', p[2]], ['Class', p[3] || 'Not posted'], ['Coaches', t.coaches.join(', ')]];
    if (S) facts = facts.concat([['Position', 'Guard'], ['Height', '5 ft 9 in'], ['Jersey', '00']]);
    return '<section class="pp"><div class="pp__p">' + (a ? face(p[4], p[0]) : '<i>' + ini(p[0]) + '</i>' + half()) + '</div><div class="pp__t"><a class="crumb" href="players.html">Back to players</a><h1>' + p[0] + '</h1>' + (S ? '<p>' + smp('Sample player. Everything on this page is made up to show the layout.') + '</p>' : '') + (a ? '<p class="com">Committed to ' + a[2] + '</p>' : '') +
      '<dl>' + facts.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl></div></section>' +
      (S ? sec('', head('Season numbers', smp('Sample numbers')) + '<div class="tw"><table><thead><tr><th>Season</th><th>GP</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>3PT%</th></tr></thead><tbody><tr><td>2026</td><td>24</td><td>12.4</td><td>5.1</td><td>3.8</td><td>2.2</td><td>36</td></tr><tr><td>2025</td><td>22</td><td>9.7</td><td>4.4</td><td>2.9</td><td>1.8</td><td>33</td></tr></tbody></table></div><h3 class="mt">From her coach ' + smp() + '</h3><p class="lede">Two or three sentences from the coach go here: how she plays, what she is working on, what kind of teammate she is.</p>') : '') +
      sec(S ? 'pale' : '', '<div class="split"><div><h2>Where coaches could see her</h2><p class="lede">' + t.name + ' events from the 2026 spring and summer schedule.</p><ul class="evs">' + ev.map(evRow).join('') + '</ul></div><div class="card"><h2>College coaches</h2><p>Ask ' + C.director + ' about ' + (S ? 'a player' : p[0].split(' ')[0]) + '.</p><form id="f">' + fld('cn', 'Your name') + fld('cs', 'College') + fld('ce', 'Email', 'email') + area('cm', 'Message') + '<button class="btn">Send to Coach Isaac</button>' + NOTE + '</form></div></div>');
  };
  after.player = function () { onForm('f', 'Thanks, Coach', function () { return [val('cn') + ', ' + val('cs'), 'Coach Isaac would get this by email and text.']; }); };

  P.alumni = function () {
    return ph('Alumni and commits', 'Ball Stars who picked a college, class of 2025 through class of 2027.') + sec('', '<div class="agrid">' + D.alumni.map(alumCard).join('') + '</div>') +
      sec('ink', head('Before the college jerseys', 'Pictures from the club\'s alumni page.') + '<div class="duo"><figure>' + pic('alumni-team', 'Ball Stars team and coach at a USJN event') + '</figure><figure>' + pic('alumni-trip', 'Ball Stars players sitting together on a road trip') + '</figure><figure>' + pic('alumni-two', 'Two Ball Stars teammates in blue uniforms') + '</figure><figure>' + pic('kc', 'Ball Stars players on the Kansas City sign') + '</figure></div>') +
      sec('', '<div class="split split--mid"><div><h2>Played for the Ball Stars?</h2><p class="lede">Tell the club where you are now and get added to this page.</p></div><form id="f" class="card"><div class="r2">' + fld('an', 'Your name') + fld('ay', 'Graduation year', 'text', 'required inputmode="numeric"') + '</div>' + fld('ac', 'College and what you are up to') + '<button class="btn">Send update</button>' + NOTE + '</form></div>');
  };
  after.alumni = function () { onForm('f', 'Good to hear from you', function () { return [val('an') + ', class of ' + val('ay'), val('ac')]; }); };

  P.schedule = function () {
    var ks = ['All', '3', '4', '5', '6', '7', '8', '9', '10', '17U'];
    var s = [['Sat', '9:00 am', 'Gym name, Court 2', 'Opponent A'], ['Sat', '12:15 pm', 'Gym name, Court 4', 'Opponent B'], ['Sun', '10:30 am', 'Gym name, Court 1', 'Bracket play']];
    return ph('Schedule', 'Spring and summer 2026. Tap your player\'s team to see only its weekends.') +
      sec('', '<div class="fil" role="group" aria-label="Filter by team">' + ks.map(function (k, i) { return '<button type="button" data-f="' + k + '" aria-pressed="' + !i + '">' + (k === 'All' ? 'All teams' : evLabel(k)) + '</button>'; }).join('') + '</div><p id="ecount" class="count" aria-live="polite"></p><ul class="evs evs--2" id="evs"></ul><p class="fine">Dates and cities are the club\'s own. A June 27 event for 8th grade and up was listed with the location to be decided.</p>') +
      sec('pale', head('A game weekend, with everything on it', smp('Sample layout. Times, courts and opponents are made up.')) + '<div class="gw"><h3>8th Grade Elite E40</h3>' + s.map(function (g) { return '<div class="gw__r"><b>' + g[0] + ' ' + g[1] + '</b><span>' + g[3] + '</span><small>' + g[2] + '</small></div>'; }).join('') + '<p>Families would see the time, the gym, the court and a map, and get a text if a game moves.</p></div>') +
      sec('', head('Results worth keeping', 'Highlights only.') + '<ul class="wlist wlist--l">' + D.titles.map(function (x) { return '<li><b>' + x.n + '</b><span>' + x.r + (x.y ? ', ' + x.y : '') + '</span></li>'; }).join('') + '</ul>');
  };
  after.schedule = function () {
    function draw(k) { var l = D.events.filter(function (e) { return k === 'All' || e.t.split(',').indexOf(k) > -1; }); document.getElementById('evs').innerHTML = l.map(evRow).join(''); document.getElementById('ecount').textContent = l.length + ' events'; }
    draw('All');
    document.querySelector('.fil').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(b.dataset.f); });
  };

  var GR = ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th'];
  function groups() { return '<div class="grp">' + D.winter.groups.map(function (g) { return '<div><b>' + g[1] + '</b><span>' + g[0] + '</span></div>'; }).join('') + '</div>'; }
  P.tryouts = function () {
    return ph('Tryouts', 'Girls and boys, 3rd grade and up. Sign up here and Coach Isaac knows you are coming.') +
      sec('', '<div class="split"><div><h2>Winter tryouts</h2><p class="lede">' + D.winter.nights + ' at <a href="' + map('Eby Fieldhouse Cedar Rapids Iowa') + '" rel="noopener">' + D.winter.place + '</a>, for the session that runs ' + D.winter.dates + '.</p>' + groups() + '<p>Those nights have passed. Use the form to ask about an open spot or to hear about the next tryout first.</p><figure class="shot">' + pic('bench', 'A Ball Stars coach talking to players on the bench') + '</figure></div>' +
        '<form id="f" class="card card--sky"><h2 id="signup">Tryout sign up</h2><fieldset><legend>Who is playing?</legend>' + radios('side', [['Girls', 'Girls'], ['Boys', 'Boys']]) + '</fieldset><fieldset><legend>Current grade</legend>' + radios('gr', GR.map(function (g) { return [g, g]; })) + '</fieldset><p id="slot" class="slot" aria-live="polite" hidden></p>' +
        '<div class="r2">' + fld('kn', 'Player name') + fld('ks', 'School') + '</div>' + parent() + area('no', 'Anything we should know?') + '<button class="btn">Put us on the list</button>' + NOTE + '</form></div>') +
      sec('ink', head('Good to know') + '<div class="lv"><div><h3>What to bring</h3><p>Basketball shoes, water and a ball if you have one. ' + smp() + '</p></div><div><h3>Not sure on the grade?</h3><p>Sign up by the grade your player is in now. The coaches place teams.</p></div><div><h3>Questions</h3><p>Call ' + C.director + ' at <a href="' + TEL + '">' + C.phone + '</a>.</p></div></div>');
  };
  after.tryouts = function () {
    var f = document.getElementById('f'), s = document.getElementById('slot');
    f.addEventListener('change', function () {
      var a = pick('side'), g = parseInt(pick('gr'), 10); if (!a || !g) return; s.hidden = false;
      s.textContent = a === 'Girls' && g < 6 ? 'Winter group: 3rd, 4th and 5th grade girls, 6:00 to 7:00 pm' : g === 6 || g === 7 ? 'Winter group: 6th and 7th grade girls and boys, 7:00 to 8:00 pm' : 'No winter tryout group is posted for this grade. We will let you know about the next one.';
    });
    onForm('f', 'You are on the list', function () { return [val('kn') + ', ' + pick('gr') + ' grade ' + pick('side').toLowerCase(), s.textContent, 'Coach Isaac would text ' + val('pp') + '.']; });
  };

  P.winter = function () {
    var tap = [['Full session', D.winter.dates, 150], ['January only', 'First half', 80], ['February and March', 'Second half', 80]];
    return '<section class="sess sess--top"><div class="sess__p">' + pic('eby', 'A full gym of players dribbling at Eby Fieldhouse', '', 1) + '</div><div class="sess__t"><h1>Winter session</h1><p class="sess__d">' + D.winter.dates + '</p><p>Girls in 3rd through 7th grade, boys in 6th and 7th.</p>' + btn('#go', 'Pick a session') + '</div></section>' +
      sec('', '<div class="split"><div><h2>Tryout groups</h2><p class="lede">' + D.winter.nights + ', <a href="' + map('Eby Fieldhouse Cedar Rapids Iowa') + '" rel="noopener">' + D.winter.place + '</a>.</p>' + groups() + '<p class="fine">Dates, groups and place are from the club\'s tryouts page, which does not say which year.</p></div>' +
        '<form id="f" class="card"><h2 id="go">Sign up</h2><fieldset><legend>Group</legend>' + radios('grp', [['Girls, 3rd to 5th grade', 'Girls, 3rd to 5th'], ['Girls, 6th and 7th grade', 'Girls, 6th and 7th'], ['Boys, 6th and 7th grade', 'Boys, 6th and 7th']]) + '</fieldset><fieldset><legend>Session ' + smp('Sample options and prices') + '</legend><div class="opts">' +
        tap.map(function (o, i) { return '<label class="opt"><input type="radio" name="ses" value="' + o[0] + '" data-p="' + o[2] + '"' + (i ? '' : ' checked') + '><span><b>' + o[0] + '</b><small>' + o[1] + '</small></span><em>$' + o[2] + '</em></label>'; }).join('') +
        '<label class="opt"><input type="checkbox" id="shirt" data-p="25"><span><b>Shooting shirt</b><small>Add on</small></span><em>$25</em></label></div></fieldset><div class="r2">' + fld('kn', 'Player name') + fld('kg', 'Grade') + '</div>' + parent() + '<p class="tot"><span>Total ' + smp() + '</span><b id="tot">$150</b></p><button class="btn">Save our spot</button>' + NOTE + '</form></div>') + cta();
  };
  after.winter = function () {
    var f = document.getElementById('f'), t = document.getElementById('tot');
    f.addEventListener('change', function () { var n = 0; f.querySelectorAll('[data-p]:checked').forEach(function (x) { n += +x.dataset.p; }); t.textContent = '$' + n; });
    onForm('f', 'Spot saved', function () { return [val('kn') + ', ' + pick('grp'), pick('ses') + (document.getElementById('shirt').checked ? ' with a shooting shirt' : ''), 'Sample total ' + t.textContent]; });
  };

  P.register = function () {
    return ph('Register', 'Made a team? Do the paperwork once, from your phone.') +
      sec('', '<div class="split"><form id="f" class="card"><h2>Player registration</h2>' + smp('Sample form') + sel('tm', 'Team', D.teams.map(function (t) { return t.side + ', ' + t.name; })) + '<div class="r2">' + fld('kn', 'Player name') + fld('kb', 'Date of birth', 'date') + '</div><div class="r2">' + sel('js', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + sel('ss', 'Shorts size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' + parent() + fld('em', 'Emergency contact and phone') + '<label class="chk"><input type="checkbox" required><span>I agree to the club waiver and code of conduct.</span></label><button class="btn">Finish registration</button>' + NOTE + '</form>' +
        '<div><h2>How it works</h2><ol class="steps"><li><b>Pick the team</b>The one your coach placed you on.</li><li><b>Sizes and contacts</b>So uniforms fit and coaches can reach you.</li><li><b>Pay the club</b>On the real site, card payment or a plan would go here. There are no card fields on this sample.</li></ol><figure class="shot">' + pic('team-gym', 'Ball Stars players and coaches') + '</figure></div></div>');
  };
  after.register = function () { onForm('f', 'Registration received', function () { return [val('kn'), val('tm'), 'Jersey ' + val('js') + ', shorts ' + val('ss')]; }); };

  P.coaches = function () {
    return ph('Coaches', 'Who coaches which team.') + sec('', '<div class="cgrid">' + D.coaches.map(function (c, i) {
      var ts = D.teams.filter(function (t) { return t.coaches.indexOf(c.n) > -1; });
      return '<article class="co' + (i ? '' : ' co--lead') + '"><i>' + ini(c.n) + '</i><div><h2>' + c.n + '</h2><p>' + c.r + (c.aka ? ', known as ' + c.aka : '') + '</p>' + (i ? '' : '<p><a href="' + TEL + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p>') + '<div class="chips">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + (t.side === 'Boys' ? 'Boys ' : '') + t.name + '</a>'; }).join('') + '</div></div></article>';
    }).join('') + '</div>') + '<section class="wide">' + pic('huddle-pink', 'Coaches and players in a huddle') + '</section>' +
      sec('', '<div class="split split--mid"><h2>From a player</h2><blockquote><p>You can have compassion, empathy, consideration and care about your players and still push them for their best.</p><footer>Millie, 6th grade, on Coach Isaac</footer></blockquote></div>') + cta();
  };

  P.about = function () {
    return ph('About the club', 'More than a team, a family.') + sec('', '<div class="split split--mid"><p class="big">' + C.mission + '</p><figure class="shot">' + pic('baseline', 'Eight Ball Stars players with medals') + '</figure></div>') +
      sec('sky', '<div class="split split--mid"><h2>Part of the Elite 40</h2><p class="lede">The club joined the Elite 40 in July 2026, for more exposure and stronger competition. The 7th Grade, 8th Grade Elite and 10th Grade girls teams play under the E40 name.</p></div>') +
      sec('', head('What each age works on') + '<div class="lv">' + D.levels.map(function (l) { return '<div><h3>' + l[0] + '</h3><p>' + l[1] + '</p></div>'; }).join('') + '</div>') + cta();
  };

  P.sponsors = function () {
    return ph('Sponsors', 'The support helps cover tournament fees, equipment and organizational costs.') +
      sec('', head('Thank you') + '<div class="sp2"><div><img src="img/sponsors/roto-rooter.webp" alt="Roto-Rooter" width="766" height="367"></div><div><img src="img/sponsors/lindsay-lange.webp" alt="Lindsay Lange, State Farm, Marion" width="375" height="310"></div></div>') +
      sec('pale', head('Four ways to help', 'From the club\'s own sponsorship sheet for fall, winter, spring and summer 2026.') + '<div class="tiers">' + D.tiers.map(function (t) { return '<div><h3>' + t[0] + '</h3><ul>' + t[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') +
      sec('', '<div class="split"><div><h2>Put your name on the shirts</h2><p class="lede">Tell us about your business and Isaac will call you back.</p></div><form id="f" class="card">' + fld('bn', 'Business name') + '<div class="r2">' + fld('bc', 'Your name') + fld('bp', 'Phone', 'tel') + '</div>' + sel('bt', 'Level', D.tiers.map(function (t) { return t[0]; })) + '<button class="btn">Ask about sponsoring</button>' + NOTE + '</form></div>');
  };
  after.sponsors = function () { onForm('f', 'Thank you', function () { return [val('bn'), val('bt'), 'Isaac would call ' + val('bp') + '.']; }); };

  P.photos = function () {
    return ph('Photos', 'Tap any picture to see it full size.') + sec('', '<div class="gal">' + D.photos.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + pic(p[0], p[1], '', i < 4) + '<span>' + p[1] + '</span></button>'; }).join('') + '</div>') +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo" hidden><button type="button" class="lb__x" data-a="x">Close</button><img alt=""><div class="lb__n"><button type="button" data-a="-1">Previous</button><p></p><button type="button" data-a="1">Next</button></div></div>';
  };
  after.photos = function () {
    var lb = document.getElementById('lb'), im = lb.querySelector('img'), n = 0, last;
    function show(i) { n = (i + D.photos.length) % D.photos.length; im.src = 'img/p/' + D.photos[n][0] + '.webp'; im.alt = D.photos[n][1]; lb.querySelector('p').textContent = D.photos[n][1]; }
    function close() { lb.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
    document.querySelector('.gal').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; last = b; show(+b.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); });
    lb.addEventListener('click', function (e) { var a = e.target.dataset.a; if (a === 'x' || e.target === lb) close(); else if (a) show(n + +a); });
    document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(n + 1); if (e.key === 'ArrowLeft') show(n - 1); });
  };

  P.news = function () {
    return ph('News', 'What is new with the club.') + sec('', '<div class="news">' + D.news.map(function (n) {
      return '<article id="' + n.id + '"><div class="news__p' + (n.face ? ' news__p--f' : '') + '">' + (n.face ? face(n.face, n.t) : pic(n.img, n.t)) + '</div><div><small>' + n.tag + ', ' + n.d + '</small><h2>' + n.t + '</h2>' + n.b.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '</div></article>';
    }).join('') + '</div>') + cta();
  };

  P.contact = function () {
    return ph('Contact', 'One person to call for everything: ' + C.director + '.') +
      sec('', '<div class="split"><div class="reach"><h2>' + C.director + '</h2><p>' + C.role + '</p><a class="reach__p" href="' + TEL + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><p>' + C.city + '</p><p><a href="' + C.fb + '" rel="noopener">Facebook</a><br><a href="' + C.ig + '" rel="noopener">Instagram</a><br><a href="' + C.x + '" rel="noopener">X</a></p></div>' +
        '<form id="f" class="card"><h2>Send a message</h2>' + sel('to', 'What is it about?', ['Tryouts', 'A current team', 'Recruiting a player', 'Sponsoring', 'Something else']) + parent().replace('Parent or guardian name', 'Your name') + area('ms', 'Message') + '<button class="btn">Send message</button>' + NOTE + '</form></div>');
  };
  after.contact = function () { onForm('f', 'Message ready', function () { return ['About: ' + val('to'), 'Isaac would reply to ' + val('pe') + '.']; }); };

  /* ---------- draw ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  if (after[page]) after[page]();
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; });
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) window.addEventListener('load', function () { h.scrollIntoView(); }); }
})();
