/* Clearwater Lady Bombers sample site: renderer. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  var L = window.LB, A = window.LB_ALUMNI, C = L.club;
  var page = document.body.getAttribute('data-page') || 'home';
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ini(n) { var p = n.replace(/[^A-Za-z' -]/g, '').split(/[ -]+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function teamById(id) { for (var i = 0; i < L.teams.length; i++) if (L.teams[i].id === id) return L.teams[i]; return null; }
  var AGES = ['18U', '16U', '14U', '12U', '10U'];
  function isHS(t) { return t.age === '18U' || t.age === '16U'; }
  /* board order: full profiles first, then teams with player photos */
  var BOARD = ['16u-king', '18u-garcia', '18u-delgado', '18u-bowling', '18u-santiago'].map(teamById);

  var NAV = [['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['alumni.html', 'Alumni', 'alumni'], ['schedule.html', 'Schedule', 'schedule'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos']];
  var ALL = [['index.html', 'Home', 'home'], ['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['alumni.html', 'Alumni', 'alumni'], ['schedule.html', 'Schedule', 'schedule'], ['tryouts.html', 'Tryouts', 'tryouts'], ['register.html', 'Register', 'register'], ['about.html', 'About', 'about'], ['field.html', 'Home field', 'field'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['contact.html', 'Contact', 'contact']];
  var navKey = { team: 'teams', player: 'players' }[page] || page;

  function header() {
    return '<header class="hd"><div class="wrap hd-in"><a class="hd-logo" href="index.html" aria-label="Clearwater Lady Bombers home"><img src="img/logo.png" alt="Lady Bombers" width="868" height="465"></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === navKey ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '<a class="cta" href="tryouts.html">Tryouts</a></nav>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer"><i></i>Menu</button></div>' +
      '<div class="drawer" id="drawer"><div class="wrap">' + ALL.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === navKey ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</div></div></header>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft-in"><img src="img/logo-white.png" alt="Lady Bombers" width="380" height="183">' +
      '<nav aria-label="Footer">' + [['teams.html', 'Teams'], ['alumni.html', 'Alumni'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['field.html', 'Home field'], ['news.html', 'News'], ['contact.html', 'Contact']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav></div>' +
      '<p>Sample site built for Clearwater Lady Bombers by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function pageHead(kick, title, lede, crumb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<div class="crumb">' + crumb + '</div>' : '') + '<span class="kick">' + esc(kick) + '</span><h1>' + esc(title) + '</h1>' + (lede ? '<p>' + lede + '</p>' : '') + '</div></section>';
  }
  function secHd(kick, title, lede, more) {
    return '<div class="sec-hd"><div><span class="kick">' + esc(kick) + '</span><h2 class="h2">' + esc(title) + '</h2>' + (lede ? '<p>' + lede + '</p>' : '') + '</div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>';
  }

  /* ---------- alumni helpers ---------- */
  function collegesOf(name) { var out = []; A.list.forEach(function (e) { if (e.n === name && out.indexOf(e.c) < 0) out.push(e.c); }); return out; }
  function aPhoto(name, big) {
    var i = A.info[name];
    return '<div class="ac-ph">' + (i && i.img ? '<img src="img/alumni/' + i.img + '.webp" alt="' + esc(name) + '" loading="lazy" width="400" height="500">' : '<span class="ini">' + ini(name) + '</span>') + '</div>';
  }
  function aCard(name, withHon) {
    var i = A.info[name] || {}, cols = collegesOf(name);
    var sub = [i.y, i.p].filter(Boolean).join(' · ');
    return '<div class="ac">' + aPhoto(name) + '<div class="ac-b"><b>' + esc(name) + '</b><span class="col">' + esc(cols.join(', ')) + '</span>' +
      (sub ? '<small>' + esc(sub) + '</small>' : '') + (i.h ? '<small>' + esc(i.h) + '</small>' : '') +
      (withHon && i.hon ? '<p class="hon">' + esc(i.hon.slice(0, 2).join('. ')) + '.</p>' : '') + '</div></div>';
  }

  /* ---------- player helpers ---------- */
  function pCard(p, t, link) {
    var hasImg = p.img !== false && isHS(t);
    var sub = [p.cls ? 'Class of ' + p.cls : '', p.pos || ''].filter(Boolean).join(' · ');
    var inner = '<span class="pc-num">#' + esc(p.num) + '</span><div class="pc-ph">' + (hasImg ? '<img src="img/players/' + p.slug + '.webp" alt="' + esc(p.name) + ', ' + esc(t.name) + '" loading="lazy" width="480" height="600">' : '<span class="big">' + esc(p.num) + '</span>') + '</div>' +
      '<div class="pc-b"><b>' + esc(p.name) + '</b><small>' + esc(sub || t.name) + '</small>' + (link ? '<span class="go">' + (p.h1 ? 'Recruiting profile' : 'Player page') + '</span>' : '') + '</div>';
    return link ? '<a class="pc" href="player.html?p=' + p.slug + '">' + inner + '</a>' : '<div class="pc">' + inner + '</div>';
  }
  function teamCard(t) {
    var n = t.roster.length;
    return '<a class="tc" href="team.html?t=' + t.id + '"><div class="tc-ph">' + (t.photo ? '<img src="img/photos/' + t.photo + '.webp" alt="' + esc(t.name) + ' team photo" loading="lazy">' : '<span class="jersey"><i>Lady Bombers</i><b>' + t.age + '</b></span>') + '</div>' +
      '<div class="tc-b"><div><b>' + esc(t.name) + '</b><small>' + esc(t.mgr) + (n ? ' · ' + n + ' players' : '') + '</small></div><em>Team page</em></div></a>';
  }
  function schedTable(rows) {
    return '<table class="tbl stack"><thead><tr><th>Date</th><th>Event</th><th>Where</th><th>Type</th></tr></thead><tbody>' + rows.map(function (r) {
      return '<tr><td class="d">' + esc(r.d) + '</td><td><b>' + esc(r.e) + '</b></td><td>' + esc(r.w) + '</td><td><span class="tag">' + esc(r.k) + '</span></td></tr>';
    }).join('') + '</tbody></table>';
  }
  function teamOptions(sel) { return L.teams.map(function (t) { return '<option' + (sel === t.id ? ' selected' : '') + ' value="' + t.id + '">' + esc(t.name) + ' (' + esc(t.mgr) + ')</option>'; }).join(''); }
  function field(label, name, type, req, ph) { return '<div><label for="f-' + name + '">' + label + '</label><input id="f-' + name + '" name="' + name + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (ph ? ' placeholder="' + ph + '"' : '') + ' autocomplete="off"></div>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var king = teamById('16u-king');
    var h = '<section class="hero"><div class="hero-photo"><img src="img/photos/16u-king.webp" alt="Clearwater Lady Bombers 16U King team photo" width="1600" height="1067"><span class="hero-cap">16U King, 2026</span></div>' +
      '<div class="hero-panel"><span class="kick">Since 1989</span><h1><span>Clearwater</span><span>Lady Bombers</span></h1>' +
      '<p>Girls fastpitch softball out of Eddie C. Moore, Fields 8 and 9. ' + L.teams.length + ' teams from 10U to 18U, and a list of college players that keeps growing.</p>' +
      '<div class="btns"><a class="btn white" href="teams.html">Our teams</a><a class="btn line-w" href="alumni.html">Bombers in college</a></div></div></section>';
    h += '<section><div class="wrap" style="padding:0"><div class="facts">' + L.facts.map(function (f) { return '<div class="fact"><b>' + f.n + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div></div></section>';
    /* alumni rail */
    h += '<section class="sec navy"><div class="wrap">' + secHd('Where Bombers go next', 'From Field 8 to college ball', 'Over 350 former Lady Bombers have played or are playing softball at the collegiate level. A few of them:', ['alumni.html', 'Full alumni list']) +
      '<div class="rail">' + L.spotlight.map(function (n) { return aCard(n); }).join('') + '</div></div></section>';
    /* teams */
    h += '<section class="sec"><div class="wrap">' + secHd('10U to 18U', L.teams.length + ' teams, five age groups', 'Each team is run by its own manager. Tap a team for the roster and to reach the manager.', ['teams.html', 'All teams']) +
      '<div class="tlist">' + L.teams.map(function (t) { return '<a class="tl" href="team.html?t=' + t.id + '"><span class="age">' + t.age + '</span><span><b>' + esc(t.name.replace(t.age + ' ', '')) + '</b><small>' + esc(t.mgr) + '</small></span><em aria-hidden="true">&rsaquo;</em></a>'; }).join('') + '</div></div></section>';
    /* panorama */
    h += '<section><div class="pano" tabindex="0" aria-label="Photo of the whole organization, scroll sideways"><img src="img/photos/all-teams.webp" alt="Every Clearwater Lady Bombers team lined up for one photo" width="1600" height="346" loading="lazy"></div><div class="pano-cap"><span>The whole organization in one picture.</span><span>Swipe to see everyone</span></div></section>';
    /* players */
    h += '<section class="sec soft"><div class="wrap">' + secHd('For college coaches', '16U King, classes of 2029 and 2030', 'Every player has a recruiting page with the measurables from her profile sheet.', ['players.html', 'Players board']) +
      '<div class="rail">' + king.roster.slice(0, 10).map(function (p) { return pCard(p, king, true); }).join('') + '</div></div></section>';
    /* principles */
    h += '<section class="sec blue"><div class="wrap">' + secHd('Our principles', 'How a Bomber plays', 'Provide the finest teaching, opportunities, recognition, and competition required to attain college scholarships.') +
      '<div class="prin">' + L.principles.map(function (p, i) { return '<div><i>0' + (i + 1) + '</i><h3>' + p.t + '</h3><p>' + p.d + '</p></div>'; }).join('') + '</div></div></section>';
    /* news */
    h += '<section class="sec"><div class="wrap">' + secHd('Around the club', 'Latest', '', ['news.html', 'All news']) + '<div class="ngrid">' + L.news.slice(0, 2).map(newsCard).join('') + '</div></div></section>';
    /* cta */
    h += '<section class="sec pin" style="border-top:1px solid var(--line)"><div class="wrap cta-band"><div><span class="kick">Want to be a Bomber?</span><h2>Tryouts and open roster spots</h2><p style="margin:10px 0 0;color:var(--mute);max-width:56ch">Tell us her age group and position and the right manager will get back to you.</p></div><div class="btns"><a class="btn red" href="tryouts.html">Tryout sign up</a><a class="btn ghost" href="contact.html">Contact a manager</a></div></div></section>';
    return h;
  };

  P.teams = function () {
    var h = pageHead('Lady Bombers', 'Teams', L.teams.length + ' Lady Bombers teams from 10U through 18U. Each one carries its manager\'s name.');
    h += '<section class="sec"><div class="wrap">' + AGES.map(function (a) {
      var ts = L.teams.filter(function (t) { return t.age === a; });
      return '<div class="age-row"><div class="age-hd"><h3>' + a + '</h3><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tgrid">' + ts.map(teamCard).join('') + '</div></div>';
    }).join('') + '</div></section>';
    return h;
  };

  P.team = function () {
    var t = teamById(qs.get('t')) || L.teams[0];
    document.title = t.name + ' | Clearwater Lady Bombers';
    var hs = isHS(t);
    var h = pageHead('Lady Bombers', t.name, '', '<a href="teams.html">Teams</a> / ' + esc(t.age));
    if (t.photo) h += '<div class="team-photo"><div class="box" style="max-width:900px;aspect-ratio:' + t.ratio + '"><img src="img/photos/' + t.photo + '.webp" alt="' + esc(t.name) + ' team photo"></div></div>';
    h += '<section class="sec"><div class="wrap">';
    h += '<div class="mgr"><div><small>' + esc(t.title) + '</small><b>' + esc(t.mgr) + '</b>' + (t.phone ? '<a class="tel" href="' + tel(t.phone) + '">' + t.phone + '</a>' : '') + '</div><div class="btns"><a class="btn" href="contact.html?t=' + t.id + '">Contact manager</a>' + (t.id === '16u-king' ? '<a class="btn ghost" href="schedule.html">Schedule</a>' : '') + '</div></div>';
    h += '<div class="sec-hd"><div><span class="kick">Roster</span><h2 class="h2">' + (t.roster.length ? t.roster.length + ' players' : 'Roster') + '</h2>' + (hs && t.roster.length ? '<p>Tap a player for her page.</p>' : '') + '</div></div>';
    if (t.roster.length) h += '<div class="pgrid">' + t.roster.map(function (p) { return pCard(p, t, hs); }).join('') + '</div>';
    else h += '<div class="ready"><h3>Roster goes here</h3><p>The club\'s page for ' + esc(t.name) + ' does not list players yet. When the manager sends names, numbers and photos, they show up here as cards like the other teams.</p><div class="btns" style="justify-content:center;margin-top:14px"><a class="btn sm" href="tryouts.html">Ask about a roster spot</a></div></div>';
    h += '</div></section>';
    if (t.id === '16u-king') h += '<section class="sec soft"><div class="wrap">' + secHd('Fall 2026', 'Schedule', 'From the team\'s player profile sheets.') + schedTable(L.kingFall) + '</div></section>';
    if (t.sponsors) {
      var s = '';
      for (var i = 1; i <= t.sponsors; i++) { var u = t.sponsorLinks && t.sponsorLinks[i - 1]; var im = '<img src="img/sponsors/' + t.sponsorKey + '-' + i + '.webp" alt="Team sponsor logo" loading="lazy">'; s += u ? '<a href="' + u + '" target="_blank" rel="noopener nofollow">' + im + '</a>' : '<span>' + im + '</span>'; }
      h += '<section class="sec' + (t.id === '16u-king' ? '' : ' soft') + '"><div class="wrap">' + secHd('Thank you', 'Team sponsors', 'Please support the businesses that support ' + esc(t.name) + '.') + '<div class="spons">' + s + '</div></div></section>';
    }
    return h;
  };

  P.players = function () {
    var hsTeams = BOARD;
    var h = pageHead('For college coaches', 'Players board', 'High school age Lady Bombers. 16U King players carry full profiles: grad year, positions, speed, velocity and academics, straight from the sheets the team hands to coaches.');
    h += '<section class="sec"><div class="wrap"><div class="filters"><div><label>Team</label><div class="chips" id="f-team"><button class="chip on" data-v="">All</button>' + hsTeams.map(function (t) { return '<button class="chip" data-v="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div></div>' +
      '<div><label>Class</label><div class="chips" id="f-cls"><button class="chip on" data-v="">All</button><button class="chip" data-v="2029">2029</button><button class="chip" data-v="2030">2030</button></div></div></div>' +
      '<p class="count" id="p-count"></p><div class="pgrid" id="p-grid"></div>' +
      '<p class="note" style="margin-top:26px">' + esc(C.rule) + ' College coaches: use the contact button on a player\'s page and the manager will answer. <a href="player.html?p=sample">See a fully filled sample profile</a>.</p></div></section>';
    return h;
  };
  function playersInit() {
    var team = '', cls = '';
    function draw() {
      var out = [], n = 0;
      BOARD.forEach(function (t) {
        if (team && t.id !== team) return;
        t.roster.forEach(function (p) { if (/-s$/.test(p.slug)) return; if (cls && String(p.cls) !== cls) return; out.push(pCard(p, t, true).replace('<small>', '<small>' + esc(t.name) + (p.cls ? ' · ' : '')).replace(esc(t.name) + '</small>', '</small>')); n++; });
      });
      document.getElementById('p-grid').innerHTML = out.join('') || '<p>No players match. Grad years are posted for 16U King only.</p>';
      document.getElementById('p-count').textContent = n + ' players';
    }
    function bind(id, set) { document.getElementById(id).addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); set(b.getAttribute('data-v')); draw(); }); }
    bind('f-team', function (v) { team = v; }); bind('f-cls', function (v) { cls = v; }); draw();
  }

  P.player = function () {
    var slug = qs.get('p') || 'piper-gill', p = null, t = null, sample = slug === 'sample';
    if (sample) { t = { id: '16u-king', name: 'Sample team', mgr: 'Team manager', age: '16U' }; p = { num: '00', name: 'Sample Player', slug: 'sample', img: false, cls: 2029, pos: 'SS / 2B', bt: 'R / R', ht: '5\'6"', h1: '2.85', hh: '12.4', ohv: '60', ev: '66', gpa: '3.8', major: 'Undecided', awards: ['Sample award one', 'Sample award two'] }; }
    else L.teams.forEach(function (tm) { tm.roster.forEach(function (x) { if (x.slug === slug && isHS(tm)) { p = x; t = tm; } }); });
    if (!p) { t = teamById('16u-king'); p = t.roster[0]; }
    document.title = p.name + ' | Clearwater Lady Bombers';
    var hasImg = p.img !== false;
    var h = '<section class="pl-top"><div class="pl-grid"><div class="pl-photo">' + (hasImg ? '<img src="img/players/' + p.slug + '.webp" alt="' + esc(p.name) + '" width="480" height="600">' : '<span class="big">' + esc(p.num) + '</span>') + '</div>' +
      '<div class="pl-id"><div class="crumb" style="font-size:14px;font-weight:600;margin-bottom:14px"><a style="color:#d5def5" href="players.html">Players board</a> / ' + (sample ? 'Sample' : '<a style="color:#d5def5" href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>') + '</div>' +
      (sample ? '<p class="sample on-dark"><b>Sample</b>This player is made up to show a filled profile. Nothing on this page is real.</p>' : '') +
      '<div class="num">#' + esc(p.num) + '</div><h1>' + esc(p.name) + '</h1>' +
      '<div class="pl-meta">' + (p.cls ? '<span><b>Class</b>' + p.cls + '</span>' : '') + (p.pos ? '<span><b>Position</b>' + esc(p.pos) + '</span>' : '') + (p.bt ? '<span><b>Bats / Throws</b>' + p.bt + '</span>' : '') + (p.ht ? '<span><b>Height</b>' + esc(p.ht) + '</span>' : '') + '<span><b>Team</b>' + esc(sample ? '16U' : t.name) + '</span></div>' +
      '<div class="btns"><a class="btn white" href="#coach">Contact her manager</a></div></div></div></section>';
    if (p.h1) {
      var m = [['Home to 1B', p.h1, 'sec'], ['Home to home', p.hh, 'sec']];
      if (p.pop) m.push(['Pop time', p.pop, 'sec']); if (p.pitch) m.push(['Pitch speed', p.pitch, 'mph']);
      if (p.ohv) m.push(['Overhand velo', p.ohv, 'mph']); if (p.ev) m.push(['Bat exit velo', p.ev, 'mph']);
      h += '<section class="sec soft"><div class="wrap">' + secHd('Measurables', 'By the numbers', sample ? '<span class="sample"><b>Sample</b>Made up numbers.</span>' : 'From her Lady Bombers profile sheet, fall 2026.') + '<div class="meas">' + m.map(function (x) { return '<div><b>' + x[1] + '<i>' + x[2] + '</i></b><span>' + x[0] + '</span></div>'; }).join('') + '</div></div></section>';
      h += '<section class="sec"><div class="wrap two">';
      h += '<div><h3 class="h3">Academics</h3><dl class="kv"><div><dt>Graduation year</dt><dd>' + p.cls + '</dd></div>' + (p.gpa ? '<div><dt>GPA' + (p.gpa.indexOf('/') > 0 ? ' (unweighted / weighted)' : '') + '</dt><dd>' + p.gpa + '</dd></div>' : '') + (p.major ? '<div><dt>Likely major</dt><dd>' + esc(p.major) + '</dd></div>' : '') + '</dl>' +
        (p.awards ? '<h3 class="h3" style="margin-top:28px">Awards</h3><ul class="ticks">' + p.awards.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      h += '<div><h3 class="h3">Where to see her</h3>' + (sample ? '<p class="sample"><b>Sample</b>A real page lists the team\'s events here.</p>' : '<p style="color:var(--mute)">16U King, fall 2026.</p><ul class="ticks">' + L.kingFall.map(function (r) { return '<li><b>' + esc(r.d) + '</b> ' + esc(r.e) + ', ' + esc(r.w) + '</li>'; }).join('') + '</ul>') + '</div>';
      h += '</div></section>';
    } else {
      h += '<section class="sec soft"><div class="wrap"><div class="ready"><h3>Profile ready to fill</h3><p>The club\'s page lists ' + esc(p.name.split(' ')[0]) + '\'s name and number. Grad year, positions, measurables and awards show here once her manager adds them, the same way the <a href="team.html?t=16u-king">16U King</a> pages work.</p></div></div></section>';
    }
    h += '<section class="sec navy" id="coach"><div class="wrap two"><div><span class="kick">College coaches</span><h2 class="h2">Ask about ' + esc(p.name.split(' ')[0]) + '</h2><p style="margin-top:14px;color:#d5def5">' + esc(C.rule) + ' Your note goes to the manager, not the player.</p>' +
      '<div class="leg" style="margin-top:18px;grid-template-columns:1fr"><div><span class="col">' + esc(sample ? 'Manager' : t.title) + '</span><b>' + esc(t.mgr) + '</b>' + (t.phone ? '<p><a href="' + tel(t.phone) + '">' + t.phone + '</a></p>' : '') + '</div></div></div>' +
      '<form class="form" data-sample="Your note about ' + esc(p.name) + ' would go to ' + esc(t.mgr) + '."><div class="row">' + field('Your name', 'name', 'text', 1) + field('College / program', 'school', 'text', 1) + '</div><div class="row">' + field('Email', 'email', 'email', 1) + field('Phone', 'phone', 'tel') + '</div><div><label for="f-msg">Message</label><textarea id="f-msg" name="msg"></textarea></div><div><button class="btn white" type="submit">Send to manager</button></div><p class="sample on-dark"><b>Sample</b>This form sends nothing.</p></form></div></section>';
    return h;
  };

  P.alumni = function () {
    var names = {}, cols = {}; A.list.forEach(function (e) { names[e.n] = 1; cols[e.c] = 1; });
    var nN = Object.keys(names).length, nC = Object.keys(cols).length;
    var withPhoto = Object.keys(A.info).filter(function (n) { return A.info[n].img; });
    var order = L.spotlight.filter(function (n) { return withPhoto.indexOf(n) >= 0; }).concat(withPhoto.filter(function (n) { return L.spotlight.indexOf(n) < 0; }));
    var h = pageHead('Bombers in college', 'Alumni', 'Over 350 former Lady Bombers have played or are playing softball at the collegiate level. This page holds the ' + nN + ' names on the club\'s list so far, across ' + nC + ' college programs, with playing years added from each player\'s college roster.');
    h += '<section class="sec navy"><div class="wrap">' + secHd('The names everybody knows', 'Bomber legends', '') + '<div class="legs">' + L.legends.map(function (g) {
      return '<div class="leg">' + aPhoto(g.name) + '<div><b>' + esc(g.name) + '</b><span class="col">' + esc(g.college) + (g.years ? ' · ' + g.years : '') + '</span><p>' + esc(g.line) + '</p></div></div>';
    }).join('') + '</div><p class="sample on-dark" style="margin-top:14px">Honors as listed on the club\'s About page and the players\' official college bios.</p></div></section>';
    h += '<section class="sec"><div class="wrap">' + secHd('Faces of the program', 'On college rosters', 'Photos are official college roster headshots. Years, positions and hometowns come from the same pages.') + '<div class="agrid">' + order.map(function (n) { return aCard(n, true); }).join('') + '</div></div></section>';
    h += '<section class="sec soft" id="list"><div class="wrap">' + secHd('Every name', 'The full list', 'Search a player or a college.') +
      '<input class="search" id="a-q" type="search" placeholder="Search ' + nN + ' alumni or ' + nC + ' colleges" aria-label="Search alumni">' +
      '<div class="chips" id="a-div" style="margin:14px 0 8px"><button class="chip on" data-v="">All</button><button class="chip" data-v="d1">NCAA D1</button><button class="chip" data-v="d2">NCAA D2</button><button class="chip" data-v="other">D3, NAIA, junior college</button></div>' +
      '<p class="count" id="a-count"></p><div class="cols" id="a-list"></div><div style="margin-top:16px"><button class="btn ghost" type="button" id="a-more"></button></div></div></section>';
    h += '<section class="sec navy"><div class="wrap two"><div><span class="kick">Were you a Lady Bomber?</span><h2 class="h2">Add your name</h2><p style="margin-top:14px;color:#d5def5">If you were a Lady Bomber in your travel ball days and played college ball, send your name, high school grad year, and what college you played for. A photo is welcome too.</p><div class="fig" style="aspect-ratio:1296/539;margin-top:18px"><img src="img/photos/alumni-game-2017.webp" alt="Lady Bombers alumni at the 2017 alumni game" loading="lazy"></div><p class="figcap" style="color:#c5d0ee">2017 alumni game.</p></div>' +
      '<form class="form" data-sample="Your alumni details would go to the club to be added to this page."><div class="row">' + field('Your name', 'name', 'text', 1) + field('High school grad year', 'grad', 'text', 1) + '</div><div class="row">' + field('College you played for', 'college', 'text', 1) + field('Years with the Bombers', 'years') + '</div><div class="row">' + field('Email', 'email', 'email', 1) + field('Phone', 'phone', 'tel') + '</div><div><button class="btn white" type="submit">Send it in</button></div><p class="sample on-dark"><b>Sample</b>This form sends nothing.</p></form></div></section>';
    return h;
  };
  function alumniInit() {
    var q = '', dv = '';
    var order = []; A.list.forEach(function (e) { if (order.indexOf(e.c) < 0) order.push(e.c); });
    var showAll = false;
    function draw() {
      var n = 0, seen = {}, html = '', shown = 0, groups = 0, LIMIT = 18;
      order.forEach(function (c) {
        var rows = A.list.filter(function (e) { return e.c === c && (!dv || e.d === dv) && (!q || (e.n + ' ' + e.c).toLowerCase().indexOf(q) >= 0); });
        if (!rows.length) return;
        groups++;
        rows.forEach(function (e) { if (!seen[e.n]) { seen[e.n] = 1; n++; } });
        if (!q && !showAll && groups > LIMIT) return;
        shown++;
        html += '<details class="cg"' + (q ? ' open' : '') + '><summary><b>' + esc(c) + '</b><span>' + rows.length + '</span></summary><ul>' + rows.map(function (e) { var i = A.info[e.n]; return '<li>' + esc(e.n) + (i && i.y && i.col && (i.col === e.c || collegesOf(e.n).length === 1) ? '<span>' + esc(i.y.replace(/ \(.*\)/, '').replace(/^on rosters? /, '')) + '</span>' : '') + '</li>'; }).join('') + '</ul></details>';
      });
      document.getElementById('a-list').innerHTML = html || '<p>No match. If someone is missing, use the form below.</p>';
      document.getElementById('a-count').textContent = n + (n === 1 ? ' player' : ' players') + ' at ' + groups + (groups === 1 ? ' college' : ' colleges') + '. Tap a college to see its Bombers.';
      var mb = document.getElementById('a-more'); mb.style.display = groups > shown ? '' : 'none'; mb.textContent = 'Show all ' + groups + ' colleges';
    }
    document.getElementById('a-more').addEventListener('click', function () { showAll = true; draw(); });
    document.getElementById('a-q').addEventListener('input', function () { q = this.value.trim().toLowerCase(); draw(); });
    document.getElementById('a-div').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); dv = b.getAttribute('data-v'); draw(); });
    draw();
  }

  P.schedule = function () {
    var h = pageHead('Where we play', 'Schedule and results', 'Each team posts its own tournament schedule. 16U King\'s fall 2026 slate is below.');
    h += '<section class="sec"><div class="wrap">' + secHd('16U King', 'Fall 2026', 'Tournaments, showcases and college team camps, from the team\'s profile sheets.', ['team.html?t=16u-king', 'Team page']) + schedTable(L.kingFall) + '</div></section>';
    h += '<section class="sec soft"><div class="wrap">' + secHd('How it works', 'Scores, the same day', '<span class="sample"><b>Sample</b>The games below are made up to show how results and upcoming dates would post for every team.</span>') +
      '<table class="tbl stack"><thead><tr><th>Date</th><th>Team</th><th>Game</th><th>Result</th></tr></thead><tbody>' + L.sampleSchedule.map(function (r) {
        return '<tr><td class="d">' + r.d + '</td><td><b>' + r.team + '</b></td><td>' + r.e + '<small>' + r.w + '</small></td><td>' + (r.r ? '<span class="tag ' + (r.r[0] === 'W' ? 'w' : 'l') + '">' + r.r + '</span>' : '<span class="tag">Upcoming</span>') + ' <span class="sample">Sample</span></td></tr>';
      }).join('') + '</tbody></table></div></section>';
    h += '<section class="sec"><div class="wrap cta-band"><div><span class="kick">Managers</span><h2>Send us your schedule</h2><p style="margin:10px 0 0;color:var(--mute);max-width:56ch">Every team page has a schedule slot. Send the tournament list once and it shows on the team page and here.</p></div><div class="btns"><a class="btn" href="teams.html">Team pages</a></div></div></section>';
    return h;
  };

  var TRY = { '10U': ['Sat, Aug 7 · 9:00 am', 'Tue, Aug 10 · 6:00 pm'], '12U': ['Sat, Aug 7 · 11:00 am', 'Tue, Aug 10 · 6:00 pm'], '14U': ['Sat, Aug 7 · 1:00 pm', 'Wed, Aug 11 · 6:00 pm'], '16U': ['Sun, Aug 8 · 9:00 am', 'Wed, Aug 11 · 7:30 pm'], '18U': ['Sun, Aug 8 · 11:00 am', 'Thu, Aug 12 · 7:30 pm'] };
  P.tryouts = function () {
    var h = pageHead('Want to be a Bomber?', 'Tryouts', 'Lady Bombers teams run from 10U through 18U. Pick her age group, choose a session and send the form. The manager for that age group follows up.');
    h += '<section class="sec"><div class="wrap two wide-l"><div><h3 class="h3">What to know</h3><ul class="ticks"><li>Home field: ' + esc(C.field) + ', ' + esc(C.fieldDetail) + ', Clearwater.</li><li>' + L.teams.length + ' teams: ' + AGES.map(function (a) { return L.teams.filter(function (t) { return t.age === a; }).length + ' at ' + a; }).join(', ') + '.</li><li>The mission: the finest teaching, opportunities, recognition, and competition required to attain college scholarships.</li><li>Each team is run by its manager. Questions about a specific team go straight to that manager.</li></ul>' +
      '<p class="sample" style="margin-top:16px"><b>Sample</b>Tryout dates and times on this page are placeholders. The club has not posted dates.</p></div>' +
      '<div class="fig" style="aspect-ratio:1600/959"><img src="img/photos/14u-grimes.webp" alt="14U Grimes team photo" loading="lazy"></div></div></section>';
    h += '<section class="sec navy"><div class="wrap">' + secHd('Sign up', 'Reserve a tryout spot', '') +
      '<form class="form" id="try-form" data-sample="Your tryout request would go to the manager for that age group."><div><label>1. Age group</label><div class="chips" id="try-age">' + AGES.slice().reverse().map(function (a) { return '<button type="button" class="chip" data-v="' + a + '">' + a + '</button>'; }).join('') + '</div></div>' +
      '<div><label>2. Session <span class="sample on-dark" style="text-transform:none;letter-spacing:0">Sample dates</span></label><div class="chips" id="try-ses"><span style="color:#c5d0ee;font-size:15px">Pick an age group first.</span></div><input type="hidden" name="age" id="try-age-v"><input type="hidden" name="session" id="try-ses-v"></div>' +
      '<div><label>3. Player</label><div class="row">' + field('Player name', 'player', 'text', 1) + field('Graduation year', 'grad') + '</div></div><div class="row">' + field('Positions', 'pos', 'text', 0, 'P, C, SS...') + field('Current team (if any)', 'team') + '</div>' +
      '<div><label>4. Parent or guardian</label><div class="row">' + field('Parent name', 'parent', 'text', 1) + field('Email', 'email', 'email', 1) + '</div></div><div class="row">' + field('Phone', 'phone', 'tel', 1) + '<div></div></div>' +
      '<div><button class="btn white" type="submit">Request my spot</button></div><p class="sample on-dark"><b>Sample</b>This form sends nothing.</p></form></div></section>';
    return h;
  };
  function tryoutsInit() {
    var age = document.getElementById('try-age'), ses = document.getElementById('try-ses');
    age.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; age.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); var a = b.getAttribute('data-v'); document.getElementById('try-age-v').value = a; document.getElementById('try-ses-v').value = '';
      ses.innerHTML = TRY[a].map(function (s) { return '<button type="button" class="chip" data-v="' + s + '">' + s + '</button>'; }).join(''); });
    ses.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; ses.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); document.getElementById('try-ses-v').value = b.getAttribute('data-v'); });
    document.getElementById('try-form').addEventListener('submit', function (e) { if (!document.getElementById('try-age-v').value || !document.getElementById('try-ses-v').value) { e.preventDefault(); e.stopImmediatePropagation(); age.scrollIntoView({ block: 'center' }); var n = document.getElementById('try-warn'); if (!n) { n = document.createElement('p'); n.id = 'try-warn'; n.className = 'note'; n.textContent = 'Pick an age group and a session first.'; age.parentNode.appendChild(n); } } }, true);
  }

  var FEES = [['Fall season team fee', 450], ['Uniform package', 185], ['Tournament fund', 120], ['Sponsorship or donation', 50]];
  P.register = function () {
    var h = pageHead('Players and parents', 'Register', 'Accepted a roster spot? Register her with her team and choose what you are paying toward. The club\'s current site takes player payments by coach; this page does the same job in one place.');
    h += '<section class="sec"><div class="wrap two wide-l"><form class="form" id="reg-form" data-sample="Your registration would be saved and you would move on to secure payment. No card was asked for and nothing was charged.">' +
      '<div><label for="f-team">1. Team</label><select id="f-team" name="team" required><option value="">Choose a team</option>' + teamOptions(qs.get('t')) + '</select></div>' +
      '<div><label>2. Paying toward <span class="sample" style="text-transform:none;letter-spacing:0">Sample amounts</span></label><div class="chips" id="reg-items">' + FEES.map(function (f, i) { return '<button type="button" class="chip" data-i="' + i + '">' + f[0] + ' · $' + f[1] + '</button>'; }).join('') + '</div></div>' +
      '<div><label>3. Player</label><div class="row">' + field('Player name', 'player', 'text', 1) + field('Jersey number', 'num') + '</div></div><div class="row">' + field('Date of birth', 'dob', 'text', 0, 'MM / DD / YYYY') + field('Graduation year', 'grad') + '</div>' +
      '<div><label>4. Parent or guardian</label><div class="row">' + field('Parent name', 'parent', 'text', 1) + field('Email', 'email', 'email', 1) + '</div></div><div class="row">' + field('Phone', 'phone', 'tel', 1) + '<div></div></div>' +
      '<div class="total"><span>Total today <span class="sample">Sample</span></span><b id="reg-total">$0</b></div>' +
      '<div><button class="btn red" type="submit">Continue</button></div><p class="sample"><b>Sample</b>No card fields here on purpose. This form sends nothing and charges nothing.</p></form>' +
      '<div><div class="fig" style="aspect-ratio:1600/967"><img src="img/photos/10u-williams.webp" alt="10U Williams team photo" loading="lazy"></div><p class="figcap">10U Williams.</p><h3 class="h3" style="margin-top:22px">Good to know</h3><ul class="ticks"><li>The Clearwater Lady Bombers are incorporated as a Florida non-profit corporation.</li><li>Fees are set by each team. Your manager confirms the amount.</li><li>Sponsorships and donations can be paid here too.</li></ul><p class="sample" style="margin-top:12px"><b>Sample</b>The dollar amounts are placeholders, not the club\'s fees.</p></div></div></section>';
    return h;
  };
  function registerInit() {
    var box = document.getElementById('reg-items'), tot = document.getElementById('reg-total');
    box.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; b.classList.toggle('on'); var s = 0; box.querySelectorAll('.chip.on').forEach(function (c) { s += FEES[+c.getAttribute('data-i')][1]; }); tot.textContent = '$' + s; });
  }

  P.about = function () {
    var h = pageHead('Since 1989', 'About the Bombers', esc(C.about));
    h += '<div class="team-photo"><div class="box" style="aspect-ratio:1600/565"><img src="img/photos/org-field8.webp" alt="Lady Bombers teams lined up in front of the Eddie C. Moore Field 8 scoreboard"></div></div>';
    h += '<section class="sec"><div class="wrap two wide-l"><div class="prose">' + '<span class="kick">Our history</span><h2 class="h2" style="margin-bottom:18px">Thirty seven years of Bombers softball</h2>' + C.history.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="btns"><a class="btn" href="alumni.html">See the alumni</a><a class="btn ghost" href="' + C.bylaws + '" target="_blank" rel="noopener">Lady Bombers by laws (PDF)</a></div></div>' +
      '<div><h3 class="h3">Firsts</h3><ul class="ticks"><li>First non-Californian team to win an ASA 18U Gold Division bronze medal.</li><li>Only team east of the Mississippi to win the Colorado Fireworks 18U tournament.</li><li>First team from Florida to qualify for the ASA Nationals, in 1998.</li><li>Top 5 finishes at ASA / NSA / USSSA / TCS national tournaments from 1992 through 2020.</li></ul><h3 class="h3" style="margin-top:28px">We have played under</h3><div class="orgs">' + C.orgs.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div></div></div></section>';
    h += '<section><div class="wrap" style="padding:0"><div class="facts" style="border-top:1px solid var(--line)">' + L.facts.map(function (f) { return '<div class="fact"><b>' + f.n + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div></div></section>';
    h += '<section class="sec soft"><div class="wrap">' + secHd('Who runs the club', 'Board', '') + '<div class="people">' + L.board.map(function (b) { return '<div class="person"><span class="ini">' + ini(b.name) + '</span><span><b>' + esc(b.name) + '</b><small>' + b.role + '</small>' + (b.phone ? '<a class="tel" href="' + tel(b.phone) + '">' + b.phone + '</a>' : '') + '</span></div>'; }).join('') + '</div></div></section>';
    h += '<section class="sec"><div class="wrap">' + secHd('Coaches', 'Team managers', 'Every team carries its manager\'s name. Tap one for the team page.') + '<div class="people">' + L.teams.map(function (t) { return '<a class="person" href="team.html?t=' + t.id + '"><span class="ini">' + ini(t.mgr) + '</span><span><b>' + esc(t.mgr) + '</b><small>' + esc(t.name) + ' · ' + esc(t.title) + '</small></span></a>'; }).join('') + '</div></div></section>';
    h += '<section class="sec blue"><div class="wrap">' + secHd('Our principles', 'How a Bomber plays', '') + '<div class="prin">' + L.principles.map(function (p, i) { return '<div><i>0' + (i + 1) + '</i><h3>' + p.t + '</h3><p>' + p.d + '</p></div>'; }).join('') + '</div></div></section>';
    h += '<section class="sec"><div class="wrap two"><div><span class="kick">Community partner</span><h2 class="h2">Clearwater For Youth</h2></div><div class="prose"><p>Clearwater For Youth is a locally founded 501C3 organization dedicated to ensuring that all children have access to youth sports in our community. By developing unique partnerships through grant funding, CFY is able to team up with outstanding organizations like the Clearwater Lady Bombers. Together we help our young leaders of tomorrow build character and life skills through quality athletics programs.</p><a class="btn ghost" href="https://clearwaterforyouth.org/" target="_blank" rel="noopener">clearwaterforyouth.org</a></div></div></section>';
    return h;
  };

  P.field = function () {
    var h = pageHead('Home field', 'Eddie C. Moore, Fields 8 and 9', 'Our home field is the beautiful Eddie C. Moore softball complex, Fields 8 and 9, located in Clearwater, FL.');
    h += '<div class="team-photo"><div class="box" style="aspect-ratio:1600/565"><img src="img/photos/org-field8.webp" alt="Lady Bombers teams in front of the Eddie C. Moore Field 8 scoreboard"></div></div>';
    h += '<section class="sec"><div class="wrap two"><div><span class="kick">Find us</span><h2 class="h2">Getting there</h2><dl class="kv" style="margin-top:18px"><div><dt>Complex</dt><dd>Eddie C. Moore Softball Complex</dd></div><div><dt>Our fields</dt><dd>Fields 8 and 9</dd></div><div><dt>City</dt><dd>Clearwater, Florida</dd></div></dl><div class="btns" style="margin-top:18px"><a class="btn" href="https://www.google.com/maps/search/?api=1&query=Eddie+C.+Moore+Softball+Complex+Clearwater+FL" target="_blank" rel="noopener">Open in Maps</a><a class="btn ghost" href="contact.html">Contact the club</a></div>' +
      '<p class="note" style="margin-top:22px">On the 16U King fall 2026 schedule: PGF Super 48, Sept 5 to 6, in Clearwater.</p></div>' +
      '<div><div class="fig" style="aspect-ratio:3/2"><img src="img/photos/18u-bowling.webp" alt="18U Bowling in front of the Eddie C. Moore Field 8 scoreboard" loading="lazy"></div><p class="figcap">18U Bowling under the Field 8 scoreboard.</p></div></div></section>';
    h += '<section class="sec soft"><div class="wrap">' + secHd('Under the lights', 'Alumni night at the field', '') + '<div class="gal">' + ['alumni-night-4127', 'alumni-night-4134'].map(function (f) { return '<div class="fig" style="aspect-ratio:4/3"><img src="img/photos/' + f + '.webp" alt="Alumni night at the Lady Bombers home field" loading="lazy"></div>'; }).join('') + '</div><div class="btns" style="margin-top:18px"><a class="btn ghost" href="photos.html">More photos</a></div></div></section>';
    return h;
  };

  P.photos = function () {
    var h = pageHead('Gallery', 'Photos', 'Team pictures and alumni nights. Tap any photo to open it full size.');
    h += '<section class="sec"><div class="wrap"><div class="gal">' + L.gallery.map(function (g, i) {
      var wide = g.f === 'all-teams' || g.f === 'org-field8' || g.f === 'alumni-game-2017';
      return '<button class="gi' + (wide ? ' full' : '') + '" type="button" data-i="' + i + '"><span class="box" style="aspect-ratio:' + g.r + '"><img src="img/photos/' + g.f + '.webp" alt="' + esc(g.c) + '" loading="lazy"></span><span class="cap">' + esc(g.c) + '</span></button>';
    }).join('') + '</div></div></section>';
    h += '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer"><div class="lb-bar"><span id="lb-cap"></span><button type="button" id="lb-x">Close</button></div><div class="lb-stage"><img id="lb-img" alt=""></div><div class="lb-nav"><button type="button" id="lb-p">Prev</button><button type="button" id="lb-n">Next</button></div></div>';
    return h;
  };
  function photosInit() {
    var lb = document.getElementById('lb'), im = document.getElementById('lb-img'), cap = document.getElementById('lb-cap'), cur = 0, G = L.gallery;
    function show(i) { cur = (i + G.length) % G.length; im.src = 'img/photos/' + G[cur].f + '.webp'; im.alt = G[cur].c; cap.textContent = G[cur].c + '  (' + (cur + 1) + ' of ' + G.length + ')'; }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    document.querySelector('.gal').addEventListener('click', function (e) { var b = e.target.closest('.gi'); if (!b) return; show(+b.getAttribute('data-i')); lb.classList.add('open'); document.body.style.overflow = 'hidden'; });
    document.getElementById('lb-x').addEventListener('click', close);
    document.getElementById('lb-p').addEventListener('click', function () { show(cur - 1); });
    document.getElementById('lb-n').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }

  function newsCard(n) {
    var cls = n.img ? (n.wide ? ' wide' : '') : ' noimg';
    return '<article class="nc' + cls + '">' + (n.img ? '<div class="im' + (n.img === 'photos/all-teams' ? ' pano' : '') + '"><img src="img/' + n.img + '.webp" alt=""></div>' : '') + '<div class="tx"><span class="tag">' + n.tag + '</span><h3>' + esc(n.t) + '</h3><p>' + esc(n.b) + '</p><small>Source: ' + esc(n.src) + '</small></div></article>';
  }
  P.news = function () {
    return pageHead('Around the club', 'News', 'Short updates on teams and on Bombers playing in college.') + '<section class="sec"><div class="wrap"><div class="ngrid">' + L.news.map(newsCard).join('') + '</div><p class="sample" style="margin-top:18px">Every item here is drawn from the club\'s own pages or an official college roster. The club\'s current site has no news section.</p></div></section>';
  };

  P.contact = function () {
    var h = pageHead('Get in touch', 'Contact', 'Use the form to contact a manager for any inquiries or comments.');
    h += '<section class="sec"><div class="wrap two wide-l"><form class="form" data-sample="Your message would go to the manager you picked."><div><label for="f-team">Who is this for?</label><select id="f-team" name="team"><option value="">The club (general question)</option>' + teamOptions(qs.get('t')) + '</select></div><div class="row">' + field('First name', 'first', 'text', 1) + field('Last name', 'last', 'text', 1) + '</div><div class="row">' + field('Email address', 'email', 'email', 1) + field('Phone', 'phone', 'tel') + '</div><div><label for="f-msg">How can we help you?</label><textarea id="f-msg" name="msg" required></textarea></div><div><button class="btn" type="submit">Send message</button></div><p class="sample"><b>Sample</b>This form sends nothing.</p></form>' +
      '<div><p class="note"><b>' + esc(C.rule) + '</b></p><h3 class="h3" style="margin-top:24px">Club president</h3><div class="person"><span class="ini">JK</span><span><b>Jerry King</b><small>President · 16U King manager</small><a class="tel" href="' + tel(C.phone) + '">' + C.phone + '</a></span></div>' +
      '<h3 class="h3" style="margin-top:24px">Home field</h3><p>' + esc(C.field) + ', ' + esc(C.fieldDetail) + '<br>Clearwater, Florida</p><div class="btns"><a class="btn ghost sm" href="field.html">Field info</a><a class="btn ghost sm" href="tryouts.html">Tryouts</a></div></div></div></section>';
    return h;
  };

  /* ---------- boot ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();
  var mb = document.querySelector('.menu-btn'), dr = document.getElementById('drawer');
  mb.addEventListener('click', function () { var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  ({ players: playersInit, alumni: alumniInit, tryouts: tryoutsInit, register: registerInit, photos: photosInit }[page] || function () {})();
  /* sample forms: validate, then show a plain confirmation. Nothing is sent anywhere. */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches('form[data-sample]')) return; e.preventDefault();
    var bad = null; f.querySelectorAll('[required]').forEach(function (i) { var ok = i.value.trim() && (i.type !== 'email' || /^\S+@\S+\.\S+$/.test(i.value.trim())); i.classList.toggle('err', !ok); if (!ok && !bad) bad = i; });
    if (bad) { bad.focus(); return; }
    var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status');
    d.innerHTML = '<h3>Thanks. This is a sample site.</h3><p>' + esc(f.getAttribute('data-sample')) + '</p><p><b>Nothing was sent and nothing was saved.</b></p>';
    f.parentNode.replaceChild(d, f); d.scrollIntoView({ block: 'center' });
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); }, true);
})();
