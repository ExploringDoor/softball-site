/* Georgia Fire Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.GAFIRE, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AGES = ['18U', '16U', '14U', '12U', '10U', '8U'];
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function stitch() { return '<div class="stitch stitch--short" aria-hidden="true"></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function player(id) { return D.players.filter(function (p) { return p.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.name; }
  function head(t) { var h = t.staff.filter(function (s) { return /Head/.test(s[1]); }).map(function (s) { return s[0]; }); return h.join(' and '); }
  function ini(n) { var a = n.replace(/[^A-Za-z' -]/g, '').split(/\s+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function pic(src, ratio, alt, full, cls) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function gph(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function hs(t) { return t.age === '18U' || t.age === '16U'; }
  function count(age) { return D.teams.filter(function (t) { return t.age === age; }).length; }
  function placeShort(p) { return p === 'Champions' ? '1st' : p === 'Runner up' ? '2nd' : '3rd'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Alumni'], ['schedule.html', 'Schedule'], ['combines.html', 'Combines'], ['about.html', 'About']];
  var MORE = [['tryouts.html', 'Find a Fire team'], ['join.html', 'Become a Fire team'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['resources.html', 'Recruiting resources'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n, cls) { return '<a href="' + n[0] + '"' + (cls ? ' class="' + cls + '"' : '') + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Georgia Fire Fastpitch home"><img src="img/logo.webp" alt="Georgia Fire Fastpitch" width="1000" height="726"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return a(n); }).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Find a team</a>' +
      '<button class="hd__btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span></button>' +
      '</div><nav class="menu" id="menu" aria-label="All pages">' + NAV.map(function (n) { return a(n, 'menu__main'); }).join('') +
      '<div class="menu__grid">' + MORE.map(function (n) { return a(n, 'menu__sm'); }).join('') + '</div></nav></header>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__top"><img src="img/logo.webp" alt="Georgia Fire Fastpitch" width="1000" height="726" loading="lazy"><div><b style="color:#fff">Georgia Fire Fastpitch</b><br>' + C.city + ' and teams across the state</div></div>' +
      '<div class="ft__links"><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="teams.html">Teams</a><a href="tryouts.html">Find a team</a><a href="contact.html">Contact</a></div>' +
      '<p class="ft__sample">Sample site built for Georgia Fire Fastpitch by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function top(eb, h1, p, crumb) {
    return '<section class="top"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + eyebrow(eb) + '<h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section><div class="stitch" aria-hidden="true"></div>';
  }
  function done(title, lines) {
    return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p><b>This is a sample site. Nothing was sent and nothing was saved.</b></p></div>';
  }
  function field(label, name, type, req, extra) { return '<div class="field"><label for="f_' + name + '">' + label + '</label><input id="f_' + name + '" name="' + name + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></div>'; }
  function sel(label, name, opts, req) { return '<div class="field"><label for="f_' + name + '">' + label + '</label><select id="f_' + name + '" name="' + name + '"' + (req ? ' required' : '') + '>' + opts.map(function (o) { return '<option' + (o === '' ? ' value=""' : '') + '>' + esc(o || 'Choose one') + '</option>'; }).join('') + '</select></div>'; }
  function ageSeg(name, pick) { return '<div class="seg" role="radiogroup" aria-label="Age group">' + AGES.slice().reverse().map(function (a) { return '<label><input type="radio" name="' + name + '" value="' + a + '"' + (a === pick ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>'; }

  function rcard(r) {
    var t = team(r.team);
    return '<a class="rcard" href="team.html?id=' + t.id + '"><div class="rcard__place">' + esc(r.place) + (r.rec ? '<small>' + r.rec + '</small>' : '') + '</div><b>' + esc(tname(t)) + '</b><span>' + esc(r.event) + '</span><i>' + longDate(r.date) + ' · ' + esc(r.where) + ' · ' + esc(r.div) + '</i></a>';
  }
  function pcard(p) {
    var t = team(p.team);
    return '<a class="pcard" href="player.html?id=' + p.id + '"><div class="pic">' +
      (p.photo ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.name) + '" loading="lazy">' : '<div class="pcard__ini"><b>' + ini(p.name) + '</b></div>') +
      (p.num ? '<span class="pcard__num">#' + esc(p.num) + '</span>' : '') + (p.yr ? '<span class="pcard__yr">' + p.yr + '</span>' : '') + '</div>' +
      '<div class="pcard__b"><b>' + esc(p.name) + '</b><span>' + esc(p.pos || 'Position to come') + '</span><span>' + esc(tname(t)) + '</span>' + (p.commit ? '<i>Committed: ' + esc(p.commit) + '</i>' : '') + '</div></a>';
  }
  function acard(a) {
    var ph = D.alumniPhotos[a[0]];
    return '<div class="acard"><div class="pic">' + (ph ? '<img src="img/alumni/' + ph[0] + '.webp" alt="' + esc(a[0]) + '" loading="lazy">' : '<div class="acard__ini">' + ini(a[0]) + '</div>') + '</div><div class="acard__b"><b>' + esc(a[0]) + '</b><span>' + esc(a[2]) + '</span><i>Class of ' + a[1] + (ph ? ' · ' + ph[1] : '') + '</i></div></div>';
  }
  function ncard(n) {
    var g = n.photo && n.photo !== 'org' ? gph(n.photo) : null;
    var src = n.photo === 'org' ? 'img/org.webp' : g ? 'img/photos/t/' + g[0] + '.webp' : '';
    return '<a class="ncard" href="news.html#' + n.id + '">' + (n.stat ? statPanel(n) : src ? pic(src, '16/10', '') : '') + '<div class="ncard__b">' + (n.date ? '<time>' + longDate(n.date) + '</time>' : '<time>Club news</time>') + '<h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p><span class="more">Read</span></div></a>';
  }
  function statPanel(n) { return '<div class="statp"><b>' + n.stat[0] + '</b><span>' + esc(n.stat[1]) + '</span></div>'; }
  function evRow(e) {
    var past = dt(e[5]) < TODAY, d2 = e[5] !== e[0] ? ' to ' + MON[dt(e[5]).getMonth()] + ' ' + dt(e[5]).getDate() : '';
    return '<div class="ev' + (past ? ' ev--past' : '') + '">' + tile(e[0]) + '<div><b>' + esc(e[1]) + '</b><span>' + DAY[dt(e[0]).getDay()] + d2 + ' · ' + esc(e[2]) + ' · ' + esc(e[3]) + (e[4] ? ' · ' + e[4] : '') + '</span></div></div>';
  }

  var P = {};

  P.home = function () {
    var champs = D.results.filter(function (r) { return r.place === 'Champions'; });
    var board = ['braelyn-mcginty-18u', 'zhari-barlow-18u', 'emily-stokes-18u', 'christina-benton-18u', 'emma-blanchard-18u', 'bella-banes-16u', 'katie-bolton-18u', 'jolee-bowlden-16u'].map(player).filter(Boolean);
    var feat = ['Braelyn McGinty', 'Jaime Ketter', 'Kelley Feigen', 'Emily Stokes'].map(function (n) { return D.alumni.filter(function (a) { return a[0] === n; })[0]; });
    var strip = ['g24', 'g02', 'g12', 'g34', 'g30'].map(gph);
    return '<section class="hero"><div class="hero__in">' +
      '<div class="hero__pic"><img src="img/hero.webp" alt="Georgia Fire 18U Gold McKenzie players in red Fire jerseys" width="1600" height="1111" fetchpriority="high"><span class="hero__cap">18U Gold McKenzie</span></div>' +
      '<div class="hero__txt">' + eyebrow('Girls fastpitch since 2001') + '<h1>Georgia plays <em>Fire</em></h1>' +
      '<p>' + D.teams.length + ' teams from 8U to 18U, in towns from Dahlonega to Statesboro. A volunteer organization that has sent more than 300 players on to college softball.</p>' +
      '<div class="btns"><a class="btn" href="tryouts.html">Find a Fire team</a><a class="btn btn--ghost" href="players.html">College coaches</a></div></div>' +
      '</div><div class="facts"><div><b>2001</b><span>Founded</span></div><div><b>' + D.teams.length + '</b><span>Teams this season</span></div><div><b>300+</b><span>Players on to college</span></div><div><b>8U to 18U</b><span>Six age groups</span></div></div></section>' +
      '<div class="stitch" aria-hidden="true"></div>' +

      '<section class="sec"><div class="wrap"><div class="head">' + eyebrow('Teams') + '<h2>Pick an age group</h2><p class="lead">Every Fire team has its own coach and home town. Tap an age to see who is near you.</p></div>' +
      '<div class="ages">' + AGES.slice().reverse().map(function (a) { return '<a class="age" href="teams.html?age=' + a + '"><b>' + a + '</b><span>' + count(a) + ' teams</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--dark"><div class="wrap"><div class="head head--row"><div>' + eyebrow('This fall') + '<h2>Three titles before Christmas</h2></div><a class="btn btn--ghost btn--sm" href="schedule.html">All results</a></div>' +
      '<div class="res">' + champs.map(rcard).join('') + '</div><p class="note" style="margin-top:14px">Highlights only, from public USSSA results.</p></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head head--row"><div>' + eyebrow('For college coaches') + '<h2>Every 16U and 18U player, one board</h2><p class="lead">Filter by class, position or team. Each player has her own page with her coach\'s contact.</p></div><a class="btn btn--sm" href="players.html">Open the board</a></div>' +
      '<div class="pgrid pgrid--4">' + board.map(pcard).join('') + '</div></div></section>' +

      '<section class="sec sec--soft"><div class="wrap split"><div>' + pic('img/org.webp', '1600/1033', 'The whole Georgia Fire organization on the field', 'img/org.webp') + '</div><div>' + eyebrow('Coaches and teams') + '<h2>Bring your team to Fire</h2>' + stitch() +
      '<p class="lead">We are growing across the Southeast and looking for competitive teams. A Fire team keeps its coach and its town, and gets the organization behind it.</p>' +
      '<ul class="bul">' + [D.benefits[1], D.benefits[4], D.benefits[11]].map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<div class="btns" style="margin-top:8px"><a class="btn" href="join.html">What a Fire team gets</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head head--row"><div>' + eyebrow('Alumni') + '<h2>More than 300 to college</h2><p class="lead">The club keeps a list going back to the class of 2001. Georgia Tech, Mississippi State, South Carolina, Brown, Mercer and a long run of Georgia schools are on it.</p></div><a class="btn btn--ghost btn--sm" href="commits.html">See the list</a></div>' +
      '<div class="agrid agrid--4">' + feat.map(acard).join('') + '</div></div></section>' +

      '<section class="sec sec--dark"><div class="wrap split split--t"><div>' + eyebrow('Combines') + '<h2>Numbers twice a year</h2>' + stitch() + '<p class="lead">Every Fire player is tested at two organization combines, spring and summer. Results go to her own profile for college coaches to see.</p><div class="btns"><a class="btn" href="combines.html">Combines and camps</a></div></div>' +
      '<div class="mgrid">' + D.metrics.slice(0, 6).map(function (m) { return '<div class="mt" style="background:#151516;border-color:#2c2c2c"><span style="color:#b9b4ac">' + (m[1] || 'Tested') + '</span><b style="font-size:27px;text-transform:uppercase">' + m[0] + '</b></div>'; }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="head head--row"><div>' + eyebrow('Photos') + '<h2>Rings, banners and red dirt</h2></div><a class="btn btn--ghost btn--sm" href="photos.html">All photos</a></div>' +
      '<div class="strip">' + strip.map(function (g) { return pic('img/photos/t/' + g[0] + '.webp', g[1] + '/' + g[2], 'Georgia Fire team photo', 'img/photos/' + g[0] + '.webp'); }).join('') + '</div></div></section>' +

      '<section class="sec sec--soft"><div class="wrap"><div class="head head--row"><div>' + eyebrow('News') + '<h2>From the Fire</h2></div><a class="btn btn--ghost btn--sm" href="news.html">All news</a></div><div class="ngrid">' + D.news.slice(0, 3).map(ncard).join('') + '</div>' +
      '<div style="margin-top:34px">' + eyebrow('We play in and work with') + '<div class="partners">' + D.partners.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div></div></div></section>';
  };

  P.teams = function () {
    var pick = qs('age');
    return top('2026-2027 season', D.teams.length + ' Fire teams', 'One organization, coaches in towns all over Georgia. Find the age group, then the team closest to home.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="chips" role="group" aria-label="Filter by age"><button class="chip' + (!pick ? ' is-on' : '') + '" data-age="">All</button>' + AGES.map(function (a) { return '<button class="chip' + (pick === a ? ' is-on' : '') + '" data-age="' + a + '">' + a + '</button>'; }).join('') + '</div>' +
      AGES.map(function (a) {
        var ts = D.teams.filter(function (t) { return t.age === a; });
        return '<div class="agroup" data-age="' + a + '"' + (pick && pick !== a ? ' hidden' : '') + '><div class="agehd"><h2>' + a + '</h2><span>' + ts.length + ' teams</span></div><div class="trows">' + ts.map(function (t) {
          var won = D.results.some(function (r) { return r.team === t.id && r.place === 'Champions'; });
          return '<a class="trow" href="team.html?id=' + t.id + '"><b>' + esc(t.name) + (won ? '<span class="tag">Fall champs</span>' : '') + '</b><span>' + esc(t.city) + (head(t) ? ' · Coach ' + esc(head(t)) : '') + '</span><em>View</em></a>';
        }).join('') + '</div></div>';
      }).join('') +
      '<p class="note" style="margin-top:22px">Team list as shown on the club\'s site menu, December 2026.</p></div></section>' +
      '<section class="sec sec--red"><div class="wrap split"><div><h2>Not sure which team?</h2><p class="lead" style="margin-top:12px">Tell us her age and where you live. The nearest Fire coach gets in touch.</p></div><div class="btns"><a class="btn" href="tryouts.html">Find a Fire team</a></div></div></section>';
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], isHs = hs(t), res = D.results.filter(function (r) { return r.team === t.id; }), notes = D.teamNotes[t.id] || [], ph = D.teamPhotos[t.id], cp = D.coachPhones[t.id];
    document.title = tname(t) + ' | Georgia Fire Fastpitch';
    var roster;
    if (t.roster.length < 3) roster = '<div class="empty"><b>Roster is being set.</b><br>It shows here as soon as the coach adds players. Nothing to print or upload.</div>';
    else if (isHs) roster = '<table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th><th class="hide-s">B/T</th></tr></thead><tbody>' + t.roster.map(player).map(function (p) {
      return '<tr><td class="n">' + esc(p.num) + '</td><td><div class="pcell"><span class="av">' + (p.photo ? '<img src="img/players/' + p.id + '.webp" alt="" loading="lazy">' : ini(p.name)) + '</span><div><a href="player.html?id=' + p.id + '">' + esc(p.name) + '</a>' + (p.commit ? '<div class="sm">' + esc(p.commit) + '</div>' : '') + '</div></div></td><td class="sm">' + esc(p.pos) + '</td><td>' + esc(p.yr) + '</td><td class="hide-s sm">' + esc(p.bt) + '</td></tr>';
    }).join('') + '</tbody></table><p class="note" style="margin-top:10px">Tap a name for her recruiting page.</p>';
    else roster = '<table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody>' + t.roster.map(function (r) {
      return '<tr><td class="n">' + esc(r[1]) + '</td><td><b>' + esc(r[0]) + '</b></td><td class="sm">' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>';
    }).join('') + '</tbody></table><p class="note" style="margin-top:10px">First name and last initial only for 14U and under.</p>';
    var sched = t.id === '12u-anderson' ? D.schedule.map(evRow).join('') + '<p class="note" style="margin-top:10px">As posted by the coach on the club\'s team page.</p>' : '<div class="empty">This team\'s schedule shows here when the coach posts it. <a class="more" href="schedule.html">See the club schedule page</a></div>';
    var idx = D.teams.indexOf(t), same = D.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    return top(t.age + ' · ' + esc(t.city), esc(tname(t)), head(t) ? 'Head coach ' + esc(head(t)) + '. ' + C.season + ' season.' : C.season + ' season.', '<a href="teams.html">Teams</a> / <a href="teams.html?age=' + t.age + '">' + t.age + '</a>') +
      (ph ? '<div style="background:#000"><div class="wrap" style="padding-bottom:28px">' + pic(ph[0], ph[1] + '/' + ph[2], ph[3], ph[0]) + '</div></div>' : '') +
      '<section class="sec"><div class="wrap tgrid"><div>' +
      (res.length || notes.length ? '<div style="margin-bottom:30px">' + eyebrow('Results') + '<h2 style="margin-bottom:14px">On the board</h2>' + (notes.length ? '<ul class="bul">' + notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') + '<div class="res" style="grid-template-columns:1fr">' + res.map(rcard).join('') + '</div><p class="note" style="margin-top:10px">Highlights only, from public USSSA results.</p></div>' : '') +
      eyebrow('Roster') + '<h2 style="margin-bottom:14px">' + (t.roster.length >= 3 ? t.roster.length + ' players' : 'Roster') + '</h2>' + roster +
      '<div style="margin-top:34px">' + eyebrow('Schedule') + '<h2 style="margin-bottom:8px">Where we play</h2>' + sched + '</div></div>' +
      '<aside><div class="card">' + eyebrow('Staff') + (t.staff.length ? '<div class="staff" style="grid-template-columns:1fr">' + t.staff.map(function (s) { var sp = D.staffPhotos[s[0]]; return '<div class="sperson"><span class="av">' + (sp ? '<img src="' + sp + '" alt="' + esc(s[0]) + '">' : ini(s[0])) + '</span><div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div></div>'; }).join('') + '</div>' : '<p class="muted">Staff shows here when the club lists it.</p>') +
      '<hr style="border:0;border-top:1px solid var(--line);margin:18px 0">' + (cp ? '<p style="margin-bottom:6px"><b>College coaches:</b> call ' + esc(cp[0]) + '</p><a class="big big--sm" href="' + tel(cp[1]) + '">' + cp[1] + '</a><p class="note" style="margin:8px 0 14px">Or write to the club and we will pass it on.</p>' : '<p style="margin-bottom:10px">Questions for this team go through the club.</p>') +
      '<a class="btn btn--wide" href="tryouts.html?age=' + t.age + '&team=' + t.id + '">Ask about this team</a><p style="margin:12px 0 0"><a class="more" href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      (same.length ? '<div style="margin-top:22px">' + eyebrow('Other ' + t.age + ' teams') + '<div class="linklist">' + same.map(function (x) { return '<a href="team.html?id=' + x.id + '">' + esc(x.name) + ' · ' + esc(x.city) + '</a>'; }).join('') + '</div></div>' : '') +
      '</aside></div></section>';
  };

  P.players = function () {
    var yrs = [], tms = D.teams.filter(hs).filter(function (t) { return t.roster.length; });
    D.players.forEach(function (p) { if (p.yr && yrs.indexOf(p.yr) < 0) yrs.push(p.yr); }); yrs.sort();
    return top('For college coaches', 'Fire players', D.players.length + ' players on our 16U and 18U teams. Filter the board, then open a player for her page and her coach\'s contact.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="filters">' +
      '<div><label for="fy">Class</label><select id="fy"><option value="">All classes</option>' + yrs.map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="fp">Position</label><select id="fp"><option value="">All positions</option>' + ['P', 'C', '1B', '2B', '3B', 'SS', 'OF', 'UT'].map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="ft">Team</label><select id="ft"><option value="">All teams</option>' + tms.map(function (t) { return '<option value="' + t.id + '">' + esc(tname(t)) + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="fq">Name</label><input id="fq" type="search" placeholder="Search a name" autocomplete="off"></div></div>' +
      '<p class="count" id="pcount" aria-live="polite"></p><div class="pgrid" id="pgrid"></div>' +
      '<p class="note" style="margin-top:22px">Names, numbers, positions and classes are from the club\'s own team pages. Photos are the club\'s roster photos. Where a player has no clear roster photo we show her initials. <a class="more" href="player.html?id=sample">See a full sample profile</a></p></div></section>';
  };

  P.player = function () {
    var id = qs('id'), p = id === 'sample' ? D.samplePlayer : (player(id) || D.players[0]), t = team(p.team), cp = D.coachPhones[t.id], sample = !!p.sample;
    document.title = p.name + ' | Georgia Fire Fastpitch';
    var list = D.players, i = list.indexOf(p), prev = !sample && list[(i - 1 + list.length) % list.length], next = !sample && list[(i + 1) % list.length];
    var facts = [['Class', p.yr || 'To come'], ['Position', p.pos || 'To come'], ['Bats / Throws', p.bt || 'To come'], ['Team', tname(t)]];
    var metrics = sample ? p.metrics.map(function (m) { return '<div class="mt"><span>' + m[0] + '</span><b>' + m[1] + '</b><i>Sample number</i></div>'; }).join('') :
      '<div class="linklist" style="grid-column:1/-1">' + D.metrics.map(function (m) { return '<div><span>' + m[0] + '</span><span class="muted" style="font-weight:500;font-size:13px;text-align:right">' + (m[1] || 'Fire combine') + '</span></div>'; }).join('') + '</div>';
    return '<section class="top" style="padding-bottom:0"><div class="wrap"><p class="crumb"><a href="players.html">Players</a> / <a href="team.html?id=' + t.id + '">' + esc(tname(t)) + '</a></p>' +
      '<div class="pl"><div class="pl__pic">' + (p.photo ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.name) + '">' : '<div class="pcard__ini" style="font-size:170px"><b>' + ini(p.name) + '</b></div>') + '</div>' +
      '<div style="padding:22px 0 30px">' + (sample ? '<p style="margin-bottom:10px">' + smp('Sample player. Not a real person.') + '</p>' : '') + '<div class="pl__num">' + (p.num ? '#' + esc(p.num) : '') + '</div><h1 class="pl__name">' + esc(p.name) + '</h1>' +
      (p.commit ? '<div class="commit">Committed to ' + esc(p.commit) + '</div>' : '') +
      '<div class="kv">' + facts.map(function (f) { return '<div><span>' + f[0] + '</span><b>' + esc(f[1]) + '</b></div>'; }).join('') + '</div>' +
      (p.school ? '<p style="margin-top:14px;color:#e3dfd7">' + esc(p.school) + (sample ? '' : ', as listed by the club') + '</p>' : '') +
      '<div class="btns" style="margin-top:18px"><button class="btn btn--sm" type="button" id="share">Copy link to this page</button><a class="btn btn--ghost btn--sm" href="team.html?id=' + t.id + '">Team page</a></div></div></div></div></section><div class="stitch" aria-hidden="true"></div>' +
      '<section class="sec"><div class="wrap tgrid"><div>' + eyebrow('Combine numbers') + '<h2 style="margin-bottom:8px">Measurables</h2>' +
      '<p class="muted" style="max-width:60ch">' + (sample ? 'This is what a filled in profile looks like. The numbers below are made up.' : 'Georgia Fire tests every player twice a year, spring and summer. Her numbers for each station below post here after the next organization combine, so a coach can read them without asking.') + '</p>' +
      '<div class="mgrid" style="margin-top:14px">' + metrics + '</div>' +
      (sample ? '<div style="margin-top:30px">' + eyebrow('Where to see her') + '<h2 style="margin-bottom:8px">Next events ' + smp() + '</h2>' + p.schedule.map(function (s) { return '<div class="ev"><div class="dtile"><span>' + s[0].split(' ')[0] + '</span><b>' + s[0].split(' ')[1] + '</b></div><div><b>' + s[1] + '</b><span>Sample entry</span></div></div>'; }).join('') + '</div>' : '') +
      '</div><aside><div class="card">' + eyebrow('Contact') + '<h3 style="margin-bottom:10px">Talk to her coach</h3>' +
      (head(t) ? '<div class="sperson" style="margin-bottom:14px"><span class="av">' + (D.staffPhotos[head(t)] ? '<img src="' + D.staffPhotos[head(t)] + '" alt="">' : ini(head(t))) + '</span><div><b>' + esc(head(t)) + '</b><span>Head coach, ' + esc(tname(t)) + '</span></div></div>' : '') +
      (cp ? '<a class="big big--sm" href="' + tel(cp[1]) + '">' + cp[1] + '</a>' : '') +
      '<p style="margin:10px 0 0"><a class="more" href="mailto:' + C.email + '?subject=' + encodeURIComponent('Recruiting: ' + p.name) + '">' + C.email + '</a></p><p class="note" style="margin:12px 0 0">We do not post player phone numbers, emails or grades. Coaches go through the team.</p></div></aside></div>' +
      (prev ? '<div class="wrap"><div class="pn"><a href="player.html?id=' + prev.id + '">Back: ' + esc(prev.name) + '</a><a href="player.html?id=' + next.id + '">Next: ' + esc(next.name) + '</a></div></div>' : '<div class="wrap"><div class="pn"><a href="players.html">Back to the board</a></div></div>') + '</section>';
  };

  P.commits = function () {
    var recent = D.alumni.filter(function (a) { return a[1] >= 2024; }), cols = ['Georgia Tech', 'Mississippi State', 'South Carolina', 'Brown', 'Mercer', 'Georgia State', 'Georgia Southern', 'Troy', 'Elon', 'Emory', 'Furman', 'Harvard', 'Auburn', 'Alabama', 'Tennessee Tech', 'Kennesaw State', 'North Georgia', 'Berry', 'Reinhardt', 'Young Harris'];
    var have = cols.filter(function (c) { return D.alumni.some(function (a) { return a[2].indexOf(c) >= 0; }); });
    var bands = [['All', 0, 9999], ['2024 to 2027', 2024, 2027], ['2015 to 2021', 2015, 2021], ['2008 to 2014', 2008, 2014], ['2001 to 2007', 2001, 2007]];
    return top('Since the class of 2001', 'Fire in college', 'The club\'s own list of players who went on to play college softball: ' + D.alumni.length + ' names on the sheet dated February 19, 2026, and more than 300 by the club\'s count.') +
      '<section class="sec"><div class="wrap"><div class="head">' + eyebrow('Recent classes') + '<h2>2024 through 2027</h2></div><div class="agrid">' + recent.filter(function (a) { return D.alumniPhotos[a[0]]; }).map(acard).join('') + '</div>' +
      '<div class="staff" style="margin-top:14px">' + recent.filter(function (a) { return !D.alumniPhotos[a[0]]; }).map(function (a) { return '<div class="sperson" style="background:var(--card);border:1px solid var(--line);padding:10px 12px"><span class="av">' + ini(a[0]) + '</span><div><b>' + esc(a[0]) + '</b><span>' + esc(a[2]) + ' · Class of ' + a[1] + '</span></div></div>'; }).join('') + '</div>' +
      '<p class="note" style="margin-top:14px">Photos are the club\'s own or the player\'s official college roster photo, used only where the name and school both match. Everyone else shows initials until the club adds a photo.</p></div></section>' +
      '<section class="sec sec--dark"><div class="wrap">' + eyebrow('Where they went') + '<h2>Schools on the list</h2><div class="colleges">' + have.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><p class="note" style="margin-top:16px">A few of the schools named on the club\'s list.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + eyebrow('The full list') + '<h2>Every name</h2></div>' +
      '<div class="filters" style="grid-template-columns:1fr"><div><label for="aq">Search a player or a college</label><input id="aq" type="search" placeholder="Try Georgia Tech, Berry or a last name" autocomplete="off"></div></div>' +
      '<div class="chips" role="group" aria-label="Filter by class">' + bands.map(function (b, i) { return '<button class="chip' + (i === 0 ? ' is-on' : '') + '" data-lo="' + b[1] + '" data-hi="' + b[2] + '">' + b[0] + '</button>'; }).join('') + '</div>' +
      '<p class="count" id="acount" aria-live="polite"></p><div class="alist" id="alist"></div></div></section>';
  };

  P.schedule = function () {
    var up = D.schedule.filter(function (e) { return dt(e[5]) >= TODAY; }), past = D.schedule.filter(function (e) { return dt(e[5]) < TODAY; });
    var res = D.results.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return top('Schedule and results', 'On the field', 'Top finishes from across the organization, and the team schedule the club has posted so far.') +
      '<section class="sec"><div class="wrap tgrid"><div>' + eyebrow('Results') + '<h2 style="margin-bottom:14px">Top finishes</h2><div class="res" style="grid-template-columns:1fr">' + res.map(rcard).join('') + '</div>' +
      '<p class="note" style="margin-top:12px">Highlights only: titles and top three finishes from public USSSA team pages, checked December 24, 2026. USFA and PGF results are not included.</p></div>' +
      '<aside><div class="card">' + eyebrow('Spring 2027') + '<h3 style="margin-bottom:4px">12U Anderson</h3><p class="muted" style="margin-bottom:6px">Marietta · Coach Mia Anderson</p>' + up.map(evRow).join('') +
      '<p class="note" style="margin:12px 0 0">As posted by the coach on the club\'s team page. Times are added closer to each event.</p><p style="margin:12px 0 0"><a class="more" href="team.html?id=12u-anderson">Team page</a></p></div>' +
      '<div class="card" style="margin-top:14px">' + eyebrow('Fall 2026') + '<h3 style="margin-bottom:6px">12U Anderson, played</h3>' + past.map(evRow).join('') + '</div>' +
      '<div class="empty" style="margin-top:14px"><b>Other teams</b><br>Each team page carries its own schedule as soon as the coach posts it. One list, kept by the coach, shown everywhere.</div></aside></div></section>';
  };

  P.tryouts = function () {
    var pick = qs('age') || '', tm = qs('team') || '';
    return top('Players and parents', 'Find a Fire team', 'Fire is not one tryout on one field. Pick her age group, tick the teams near you and the coach reaches out about open spots and workouts.') +
      '<section class="sec"><div class="wrap formcols"><form class="form card sample-form" id="tryForm" data-kind="try" data-team="' + esc(tm) + '">' +
      '<div class="step"><b>1</b><span>Her age group</span></div>' + ageSeg('age', pick) +
      '<div class="step"><b>2</b><span>Teams near you</span></div><div class="sess" id="tryTeams"><p class="muted" style="margin:0">Pick an age group to see the teams.</p></div>' +
      '<div class="step"><b>3</b><span>About the player</span></div><div class="two">' + field('Player first name', 'pf', 'text', true) + field('Player last name', 'pl', 'text', true) + '</div>' +
      '<div class="two">' + field('Graduation year', 'gy', 'number', true, 'min="2026" max="2040" inputmode="numeric"') + sel('Main position', 'pos', ['', 'Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility'], true) + '</div>' +
      field('Town you live in', 'town', 'text', true) +
      '<div class="step"><b>4</b><span>Parent or guardian</span></div><div class="two">' + field('Your name', 'pn', 'text', true, 'autocomplete="name"') + field('Phone', 'ph', 'tel', true, 'autocomplete="tel"') + '</div>' + field('Email', 'em', 'email', true, 'autocomplete="email"') +
      '<div class="field"><label for="f_msg">Anything the coach should know</label><textarea id="f_msg" name="msg"></textarea></div>' +
      '<button class="btn btn--wide" type="submit">Send to the coach</button><p class="note" style="margin:0">Sample form. Nothing is sent from this page.</p></form>' +
      '<aside>' + eyebrow('How it works') + '<h2 style="margin-bottom:12px">One form, the right coach</h2><ul class="bul"><li>Each Fire team is run by its own head coach in its own town.</li><li>Your form goes to the coaches you tick, not to a general inbox.</li><li>Registration with the organization is $' + C.fee + ' per athlete for the ' + C.season + ' year once she makes a team.</li></ul>' +
      '<div class="card" style="margin-top:18px">' + eyebrow('Rather write?') + '<a class="big big--sm" href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '<div class="card" style="margin-top:14px">' + eyebrow('Coaches') + '<p style="margin-bottom:10px">Have a whole team that wants to wear Fire?</p><a class="more" href="join.html">Become a Fire team</a></div></aside></div></section>';
  };

  P.register = function () {
    var tms = D.teams.map(tname);
    return top(C.season + ' season', 'Register', 'Organization registration is $' + C.fee + ' per athlete for the year, good through July 31. Check with your Fire coach or a board member for the link to the team store.') +
      '<section class="sec"><div class="wrap formcols"><form class="form card sample-form" data-kind="reg">' +
      '<div class="step"><b>1</b><span>Player</span></div><div class="two">' + field('First name', 'pf', 'text', true) + field('Last name', 'pl', 'text', true) + '</div><div class="two">' + field('Date of birth', 'dob', 'date', true) + field('Graduation year', 'gy', 'number', true, 'min="2026" max="2040" inputmode="numeric"') + '</div>' +
      sel('Fire team', 'team', [''].concat(tms), true) + '<div class="two">' + sel('Jersey size', 'size', ['', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], false) + field('Jersey number wanted', 'num', 'text', false, 'inputmode="numeric" maxlength="2"') + '</div>' +
      '<div class="step"><b>2</b><span>Parent or guardian</span></div><div class="two">' + field('Name', 'pn', 'text', true, 'autocomplete="name"') + field('Phone', 'ph', 'tel', true, 'autocomplete="tel"') + '</div>' + field('Email', 'em', 'email', true, 'autocomplete="email"') +
      '<div class="step"><b>3</b><span>Agree and finish</span></div><label style="display:flex;gap:10px;align-items:flex-start;font-size:15px"><input type="checkbox" required style="width:22px;min-height:22px;height:22px;flex:none;margin-top:2px"> <span>I have read the club code of conduct and medical release. ' + smp('Sample wording') + '</span></label>' +
      '<div class="total"><div><span>Due for ' + C.season + '</span><br><span>Per athlete, good through July 31</span></div><b>$' + C.fee + '</b></div>' +
      '<button class="btn btn--wide" type="submit">Continue to payment</button><p class="note" style="margin:0">Sample form. This page takes no card details and sends nothing.</p></form>' +
      '<aside>' + eyebrow('What it covers') + '<h2 style="margin-bottom:12px">Part of the organization</h2><ul class="bul">' + D.benefits.slice(0, 7).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><p class="note">From the club\'s own list of what a Fire team gets.</p></aside></div></section>';
  };

  P.combines = function () {
    return top('Combines and camps', 'Measured, then seen', 'Two organization combines a year for every age, spring training and fall camp for 8U through 12U, and closed college camps for high school age players.') +
      '<section class="sec"><div class="wrap split split--t"><div>' + eyebrow('What we test') + '<h2 style="margin-bottom:12px">The combine stations</h2><p class="lead">The same tests college programs ask about, run the same way every time so a player can see herself improve.</p><div class="mgrid" style="margin-top:16px">' +
      D.metrics.map(function (m) { return '<div class="mt"><span>' + (m[1] || 'Fire combine') + '</span><b style="font-size:26px;text-transform:uppercase">' + m[0] + '</b></div>'; }).join('') + '</div>' +
      '<p class="note" style="margin-top:12px">Station list from the club\'s own description and its posted metrics sheets.</p></div>' +
      '<div>' + pic('img/photos/huddle.webp', '4/5', 'Georgia Fire players in a huddle', 'img/photos/huddle.webp') + '</div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap formcols"><form class="form card sample-form" id="campForm" data-kind="camp">' + eyebrow('Sign up') + '<h2>Save her spot</h2>' +
      '<div class="step"><b>1</b><span>Her age group</span></div>' + ageSeg('age', '14U') +
      '<div class="step"><b>2</b><span>Tap the sessions</span></div><p class="note" style="margin:0">The club does not post dates for these yet. Dates and times below are samples.</p><div class="sess" id="campSess">' + D.camps.map(function (c) {
        return '<label data-ages="' + c.ages.join(',') + '"><input type="checkbox" name="sess" value="' + c.id + '"><span class="box" aria-hidden="true"></span><b>' + esc(c.name) + '</b><span>' + longDate(c.date) + ' · ' + c.time + ' ' + smp('Sample date') + '</span><span>' + esc(c.who) + '. ' + esc(c.what) + '</span></label>';
      }).join('') + '</div>' +
      '<div class="total"><div><span id="campCount">No sessions picked</span><br><span>The club lists these as part of Fire registration ($' + C.fee + ' a year). ' + smp('Sample total') + '</span></div><b id="campTotal">$0</b></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div><div class="two">' + field('Player first name', 'pf', 'text', true) + field('Player last name', 'pl', 'text', true) + '</div>' +
      sel('Fire team', 'team', [''].concat(D.teams.map(tname)), true) + '<div class="two">' + field('Parent name', 'pn', 'text', true, 'autocomplete="name"') + field('Parent phone', 'ph', 'tel', true, 'autocomplete="tel"') + '</div>' + field('Parent email', 'em', 'email', true, 'autocomplete="email"') +
      '<button class="btn btn--wide" type="submit">Save her spot</button><p class="note" style="margin:0">Sample form. Nothing is sent from this page.</p></form>' +
      '<aside>' + eyebrow('Good to know') + '<h2 style="margin-bottom:12px">Who it is for</h2><ul class="bul"><li>Combines and camps are on the club\'s list of what a Fire team gets with its registration.</li><li>Combine numbers load to each player\'s Virtual Combine profile and to her page on the players board.</li><li>High school age players also get a SportsRecruits profile and weekly recruiting webinars.</li></ul>' +
      '<div class="card" style="margin-top:18px">' + eyebrow('Not a Fire player yet?') + '<a class="more" href="tryouts.html">Find a Fire team</a></div></aside></div></section>';
  };

  P.join = function () {
    return top('For coaches', 'Become a Fire team', 'We are expanding across the Southeast and looking for competitive teams. You keep your team and your town. Fire adds the name, the tools and the college network.') +
      '<section class="sec"><div class="wrap split split--t"><div>' + eyebrow('What you get as a Fire team') + '<h2 style="margin-bottom:14px">Thirteen things, one fee</h2><ul class="bul">' + D.benefits.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><p class="note">From the club\'s post "How to Become a Fire Team". Registration is $' + C.fee + ' per athlete per year.</p></div>' +
      '<div>' + pic('img/org.webp', '1600/1033', 'The whole Georgia Fire organization on the field', 'img/org.webp') + '<p class="note" style="margin-top:8px">The whole organization in one place.</p>' +
      '<form class="form card sample-form" data-kind="join" style="margin-top:22px">' + eyebrow('Team interest') + '<h2>Tell us about your team</h2><div class="lab" style="margin-bottom:-6px">Age group</div>' + ageSeg('age', '12U') +
      '<div class="two">' + field('Head coach name', 'pn', 'text', true, 'autocomplete="name"') + field('Team name now', 'tn', 'text', true) + '</div><div class="two">' + field('Home town', 'town', 'text', true) + field('Players on the roster', 'rs', 'number', false, 'min="1" max="20" inputmode="numeric"') + '</div>' +
      '<div class="two">' + field('Phone', 'ph', 'tel', true, 'autocomplete="tel"') + field('Email', 'em', 'email', true, 'autocomplete="email"') + '</div>' +
      '<div class="field"><label for="f_msg">Where you played last season and how it went</label><textarea id="f_msg" name="msg"></textarea></div>' +
      '<button class="btn btn--wide" type="submit">Send to the board</button><p class="note" style="margin:0">Sample form. Nothing is sent from this page.</p></form></div></div></section>';
  };

  P.about = function () {
    var by = AGES.map(function (a) { return [a, D.teams.filter(function (t) { return t.age === a; })]; });
    return top('About Georgia Fire', 'Volunteer run since 2001', 'A non profit with a volunteer board, one of the first organizations to bring fastpitch softball to Georgia.') +
      '<section class="sec"><div class="wrap split"><div>' + pic('img/org.webp', '1600/1033', 'The whole Georgia Fire organization on the field', 'img/org.webp') + '</div><div>' + eyebrow('Mission') + '<h2 style="margin-bottom:12px">Student athlete first</h2>' +
      '<p>Georgia Fire Fastpitch is a nationally recognized girls fastpitch program based in the greater Atlanta area, with teams throughout the Southeast. For more than two decades Fire has stayed a volunteer organization that puts the student athlete first.</p>' +
      '<p>Each year the program fields competitive teams in pursuit of national championships. Fire alumni have played at NAIA schools and at NCAA Division I, II and III schools, and former Fire players have reached the Women\'s College World Series, pro softball and Team USA.</p>' +
      '<p>Every player on a Fire team wants to get better and to be ready for the next level. The organization is here to give her that chance.</p></div></div></section>' +
      '<section class="sec sec--dark"><div class="wrap">' + eyebrow('Board of directors') + '<h2 style="margin-bottom:18px">The volunteers</h2><div class="staff">' + D.board.map(function (b) { return '<div class="sperson"><span class="av">' + ini(b[0]) + '</span><div><b>' + b[0] + '</b><span>' + b[1] + '</span></div></div>'; }).join('') + '</div>' +
      '<p style="margin:22px 0 4px">Reach the president, Paul McGinty</p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a><p style="margin-top:8px"><a class="more" href="mailto:' + C.email + '">' + C.email + '</a></p></div></section>' +
      '<section class="sec"><div class="wrap">' + eyebrow('Coaches') + '<h2 style="margin-bottom:6px">Who runs each team</h2><p class="muted">As listed on each team page of the club\'s site.</p>' +
      by.map(function (g) {
        return '<div class="agehd"><h2 style="font-size:44px">' + g[0] + '</h2></div><div class="staff">' + g[1].map(function (t) {
          var hc = head(t), sp = D.staffPhotos[hc], rest = t.staff.filter(function (s) { return !/Head/.test(s[1]); }).map(function (s) { return s[0] + ', ' + s[1].toLowerCase(); }).join(' · ');
          return '<a class="sperson" href="team.html?id=' + t.id + '" style="text-decoration:none;background:var(--card);border:1px solid var(--line);padding:12px"><span class="av">' + (sp ? '<img src="' + sp + '" alt="">' : hc ? ini(hc) : t.age.replace('U', '')) + '</span><div><b>' + esc(hc || 'Coach to be listed') + '</b><span>' + esc(t.name) + ' · ' + esc(t.city) + (rest ? '<br>' + esc(rest) : '') + '</span></div></a>';
        }).join('') + '</div>';
      }).join('') + '</div></section>';
  };

  P.photos = function () {
    return top('Photos', 'Fire on the field', 'Team photos the club has posted from tournaments around Georgia. Tap one to open it.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="gal">' + D.gallery.map(function (g) { return pic('img/photos/t/' + g[0] + '.webp', g[1] + '/' + g[2], 'Georgia Fire team photo', 'img/photos/' + g[0] + '.webp'); }).join('') + '</div>' +
      '<p class="note" style="margin-top:14px">All photos are from the club\'s own site. Team photos only.</p></div></section>';
  };

  P.news = function () {
    return top('News', 'From the Fire', 'Club posts and results.') +
      '<section class="sec"><div class="wrap" style="max-width:820px">' + D.news.map(function (n) {
        var g = n.photo && n.photo !== 'org' ? gph(n.photo) : null, src = n.photo === 'org' ? 'img/org.webp' : g ? 'img/photos/' + g[0] + '.webp' : '';
        return '<article class="art" id="' + n.id + '">' + (n.stat ? statPanel(n) : '') + (src ? pic(src, g ? g[1] + '/' + g[2] : '1600/1033', '', src) : '') + '<div class="art__b">' + (n.date ? '<time class="eyebrow" style="letter-spacing:.2em">' + longDate(n.date) + '</time>' : '<span class="eyebrow" style="letter-spacing:.2em">Club news</span>') + '<h2>' + esc(n.title) + '</h2>' +
          n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') +
          (n.ours ? '<p class="note" style="margin:12px 0 0">Written for this sample from public USSSA results.</p>' : '') + '</div></article>';
      }).join('') + '</div></section>';
  };

  P.resources = function () {
    var R = D.resources;
    return top('For players and parents', 'Recruiting resources', 'The links and sheets the club keeps for families working toward college softball.') +
      '<section class="sec"><div class="wrap split split--t"><div>' + eyebrow('NCAA and recruiting') + '<h2 style="margin-bottom:14px">Know the rules</h2><div class="linklist">' + R.ncaa.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div></div>' +
      '<div>' + eyebrow('Metrics sheets') + '<h2 style="margin-bottom:14px">What the numbers mean</h2><div class="linklist">' + R.docs.map(function (d) { return '<a href="' + R.docsUrl + '" target="_blank" rel="noopener">' + d + '</a>'; }).join('') + '</div><p class="note" style="margin-top:10px">These open the club\'s own documents page.</p></div></div></section>' +
      '<section class="sec sec--dark"><div class="wrap split"><div>' + eyebrow('Player tools') + '<h2>Built into Fire</h2></div><ul class="bul"><li>Virtual Combine profile for every player, all ages</li><li>SportsRecruits profile for high school age players</li><li>Weekly recruiting webinars</li><li>Uniforms and fan gear through the official Georgia Fire store. Ask your coach or a board member for the link.</li></ul></div></section>';
  };

  P.contact = function () {
    return top('Contact', 'Get in touch', 'The board answers the club email. For a spot on a team, the fastest way is the team finder.') +
      '<section class="sec"><div class="wrap formcols"><div><div class="card">' + eyebrow('Email') + '<a class="big big--sm" href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '<div class="card" style="margin-top:14px">' + eyebrow('President') + '<p style="margin-bottom:4px"><b>Paul McGinty</b></p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a></div>' +
      '<div class="card" style="margin-top:14px">' + eyebrow('Follow') + '<div class="linklist" style="border:0"><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.official + '" target="_blank" rel="noopener">The club\'s official site</a></div></div>' +
      '<p class="note" style="margin-top:14px">Georgia Fire is based in ' + C.city + ', with teams across the state. Georgia Fire is a registered trademark of ' + C.legal + '.</p></div>' +
      '<form class="form card sample-form" data-kind="contact">' + eyebrow('Write to the board') + '<h2>Send a note</h2>' + sel('What is it about', 'topic', ['', 'A spot on a team', 'Bringing my team to Fire', 'College recruiting', 'Registration', 'Something else'], true) +
      '<div class="two">' + field('Your name', 'pn', 'text', true, 'autocomplete="name"') + field('Phone', 'ph', 'tel', false, 'autocomplete="tel"') + '</div>' + field('Email', 'em', 'email', true, 'autocomplete="email"') +
      '<div class="field"><label for="f_msg">Message</label><textarea id="f_msg" name="msg" required></textarea></div><button class="btn btn--wide" type="submit">Send</button><p class="note" style="margin:0">Sample form. Nothing is sent from this page.</p></form></div></section>';
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" type="button">Close</button><button class="lb__p" type="button">Back</button><button class="lb__n" type="button">Next</button><img alt="Photo"></div>';

  /* Menu */
  var mb = document.querySelector('.hd__btn'), menu = document.getElementById('menu');
  mb.addEventListener('click', function () { var o = menu.classList.toggle('is-open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });

  /* Lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), fulls = [].slice.call(document.querySelectorAll('.pic[data-full]')), cur = 0;
  function show(i) { cur = (i + fulls.length) % fulls.length; lbi.src = fulls[cur].getAttribute('data-full'); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function hide() { lb.classList.remove('is-open'); document.body.style.overflow = ''; }
  fulls.forEach(function (el, i) { el.addEventListener('click', function () { show(i); }); el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); } }); });
  lb.querySelector('.lb__x').addEventListener('click', hide); lb.querySelector('.lb__p').addEventListener('click', function () { show(cur - 1); }); lb.querySelector('.lb__n').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
  document.addEventListener('keydown', function (e) { if (!lb.classList.contains('is-open')) return; if (e.key === 'Escape') hide(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  if (fulls.length < 2) { lb.querySelector('.lb__p').hidden = true; lb.querySelector('.lb__n').hidden = true; }

  /* Teams filter */
  if (page === 'teams') {
    [].forEach.call(document.querySelectorAll('.chip'), function (c) {
      c.addEventListener('click', function () {
        var a = c.getAttribute('data-age');
        [].forEach.call(document.querySelectorAll('.chip'), function (x) { x.classList.toggle('is-on', x === c); });
        [].forEach.call(document.querySelectorAll('.agroup'), function (g) { g.hidden = !!a && g.getAttribute('data-age') !== a; });
      });
    });
  }

  /* Players board */
  if (page === 'players') {
    var fy = document.getElementById('fy'), fp = document.getElementById('fp'), ftm = document.getElementById('ft'), fq = document.getElementById('fq'), grid = document.getElementById('pgrid'), pc = document.getElementById('pcount');
    var draw = function () {
      var q = fq.value.trim().toLowerCase(), list = D.players.filter(function (p) {
        return (!fy.value || p.yr === fy.value) && (!ftm.value || p.team === ftm.value) && (!fp.value || (', ' + p.pos + ',').indexOf(', ' + fp.value + ',') >= 0) && (!q || p.name.toLowerCase().indexOf(q) >= 0);
      });
      list.sort(function (a, b) { return (b.photo ? 1 : 0) - (a.photo ? 1 : 0) || (a.yr || '9') .localeCompare(b.yr || '9') || a.name.localeCompare(b.name); });
      pc.textContent = list.length + (list.length === 1 ? ' player' : ' players');
      grid.innerHTML = list.map(pcard).join('') || '<div class="empty" style="grid-column:1/-1">No players match. Clear a filter.</div>';
    };
    [fy, fp, ftm].forEach(function (s) { s.addEventListener('change', draw); }); fq.addEventListener('input', draw); draw();
  }

  /* Player share */
  var sh = document.getElementById('share');
  if (sh) sh.addEventListener('click', function () {
    var ok = function () { sh.textContent = 'Link copied'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(ok, ok); else ok();
  });

  /* Alumni list */
  if (page === 'commits') {
    var aq = document.getElementById('aq'), al = document.getElementById('alist'), ac = document.getElementById('acount'), lo = 0, hi = 9999;
    var adraw = function () {
      var q = aq.value.trim().toLowerCase(), list = D.alumni.filter(function (a) { return a[1] >= lo && a[1] <= hi && (!q || (a[0] + ' ' + a[2]).toLowerCase().indexOf(q) >= 0); });
      list.sort(function (a, b) { return b[1] - a[1]; });
      ac.textContent = list.length + (list.length === 1 ? ' player' : ' players');
      al.innerHTML = list.map(function (a) { return '<div class="arow"><em>' + a[1] + '</em><b>' + esc(a[0]) + '</b><span>' + esc(a[2]) + '</span></div>'; }).join('') || '<div class="arow"><em></em><b>No match</b><span>Try a shorter search.</span></div>';
    };
    aq.addEventListener('input', adraw);
    [].forEach.call(document.querySelectorAll('.chip'), function (c) { c.addEventListener('click', function () { lo = +c.getAttribute('data-lo'); hi = +c.getAttribute('data-hi'); [].forEach.call(document.querySelectorAll('.chip'), function (x) { x.classList.toggle('is-on', x === c); }); adraw(); }); });
    adraw();
  }

  /* Session style checkboxes */
  function wireSess(box) { [].forEach.call(box.querySelectorAll('input[type=checkbox]'), function (i) { var f = function () { i.parentNode.classList.toggle('is-on', i.checked); }; i.addEventListener('change', f); f(); }); }

  /* Team finder */
  var tf = document.getElementById('tryForm');
  if (tf) {
    var tt = document.getElementById('tryTeams'), want = tf.getAttribute('data-team');
    var tdraw = function () {
      var a = (tf.querySelector('input[name=age]:checked') || {}).value;
      if (!a) return;
      tt.innerHTML = D.teams.filter(function (t) { return t.age === a; }).map(function (t) { return '<label><input type="checkbox" name="teams" value="' + t.id + '"' + (t.id === want ? ' checked' : '') + '><span class="box" aria-hidden="true"></span><b>' + esc(tname(t)) + '</b><span>' + esc(t.city) + (head(t) ? ' · Coach ' + esc(head(t)) : '') + '</span></label>'; }).join('');
      wireSess(tt);
    };
    [].forEach.call(tf.querySelectorAll('input[name=age]'), function (r) { r.addEventListener('change', tdraw); }); tdraw();
  }

  /* Combines and camps sign up */
  var cf = document.getElementById('campForm');
  if (cf) {
    var cs = document.getElementById('campSess'), cc = document.getElementById('campCount');
    var cdraw = function () {
      var a = (cf.querySelector('input[name=age]:checked') || {}).value, n = 0;
      [].forEach.call(cs.querySelectorAll('label'), function (l) { var on = l.getAttribute('data-ages').split(',').indexOf(a) >= 0, i = l.querySelector('input'); l.classList.toggle('is-off', !on); if (!on) i.checked = false; l.classList.toggle('is-on', i.checked); if (i.checked) n++; });
      cc.textContent = n ? n + (n === 1 ? ' session picked' : ' sessions picked') : 'No sessions picked';
    };
    cf.addEventListener('change', cdraw); cdraw();
  }

  /* Sample forms: nothing is sent anywhere */
  [].forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var k = f.getAttribute('data-kind'), v = function (n) { var el = f.querySelector('[name=' + n + ']'); return el ? esc(el.value) : ''; }, age = (f.querySelector('input[name=age]:checked') || {}).value, html;
      if (k === 'try') {
        var picked = [].map.call(f.querySelectorAll('input[name=teams]:checked'), function (i) { return tname(team(i.value)); });
        if (!age) { alert('Pick an age group first.'); return; }
        html = done('Thanks, ' + v('pn'), [v('pf') + ' ' + v('pl') + ', class of ' + v('gy') + ', ' + age + '.', picked.length ? 'On the live site this would go to: ' + esc(picked.join(', ')) + '.' : 'No team ticked, so on the live site this would go to the board to match her with a coach.']);
      } else if (k === 'reg') html = done('Registration started', [v('pf') + ' ' + v('pl') + ' · ' + v('team') + '.', 'Amount due: $' + C.fee + '. On the live site the next screen is the secure card payment.']);
      else if (k === 'camp') {
        var ss = [].map.call(f.querySelectorAll('input[name=sess]:checked'), function (i) { return D.camps.filter(function (c) { return c.id === i.value; })[0]; });
        if (!ss.length) { alert('Tap at least one session.'); return; }
        html = done('Spot saved for ' + v('pf'), ss.map(function (c) { return esc(c.name) + ' · ' + longDate(c.date) + ' (sample date)'; }).concat(['Total due: $0 (sample). The club lists these as part of Fire registration.']));
      } else if (k === 'join') html = done('Thanks, Coach ' + v('pn'), [v('tn') + ', ' + age + ', ' + v('town') + '.', 'On the live site this goes to the Georgia Fire board.']);
      else html = done('Thanks, ' + v('pn'), ['On the live site this goes to the club inbox.']);
      f.outerHTML = html; var d = document.querySelector('.done'); if (d) { d.focus(); d.scrollIntoView({ block: 'center' }); }
    });
  });

  if (location.hash && page === 'news') { var hEl = document.getElementById(location.hash.slice(1)); if (hEl) hEl.scrollIntoView(); }
})();
