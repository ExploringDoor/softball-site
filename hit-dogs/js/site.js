/* Motor City Hit Dogs sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.HD, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var KEY = 'mchd_';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function sset(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(n) { return n.split(/[\s-]+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function collar(cls) { return '<div class="collar ' + (cls || '') + '" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  /* picture box: holds its shape with an absolute-fill image. full = path opened in the lightbox */
  function pic(src, w, h, alt, cls, full) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open picture: ' + esc(alt || '') + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>';
  }
  function img(p) { return 'img/' + p + '.webp'; }

  /* teams */
  var HS = ['15U', '16U', '16U/17U', '17U', '18U'];
  var TEAMS = D.teams.map(function (t) { return { age: t[0], coach: t[1], id: slug(t[0] + ' ' + t[1]), name: t[0] + ' Hit Dogs ' + t[1].replace(/^Coach /, ''), hs: HS.indexOf(t[0]) > -1, note: D.teamNotes[t[0] + '|' + t[1]] }; });
  var AGES = []; TEAMS.forEach(function (t) { if (AGES.indexOf(t.age) < 0) AGES.push(t.age); });
  function teamCard(t) {
    return '<a class="tcard" href="team.html?t=' + t.id + '"><span class="tcard__age">' + t.age + '</span><span class="tcard__b"><b>' + esc(t.coach) + '</b><i>Head coach' + (t.note ? ' · Champions' : '') + '</i></span><span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>';
  }

  var NAV = [['teams.html', 'Teams'], ['alumni.html', 'Pros and commits'], ['camps.html', 'Camps'], ['schedule.html', 'Schedule'], ['coaches.html', 'Staff'], ['facility.html', 'Facility']];
  var MORE = [['players.html', 'Players board'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Motor City Hit Dogs home"><img src="img/logo.webp" alt="" width="627" height="627"><span><b>Motor City</b><i>Hit Dogs</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--or hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--or" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.filter(function (n) { return n[0] !== 'tryouts.html'; }).map(a).join('') + '</div>' +
      '<p class="sheet__call">Scott: <a href="' + tel(C.scott.phone) + '">' + C.scott.phone + '</a><br>Tony: <a href="' + tel(C.tony.phone) + '">' + C.tony.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return collar('collar--up') + '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo.webp" alt="Motor City Hit Dogs" width="627" height="627" loading="lazy"></a>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__reach">' + C.addr1 + ', ' + C.addr2 + '<br>Scott <a href="' + tel(C.scott.phone) + '">' + C.scott.phone + '</a> · Tony <a href="' + tel(C.tony.phone) + '">' + C.tony.phone + '</a></p>' +
      '</div><p class="ft__note">Sample site built for Motor City Hit Dogs by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Motor City Hit Dogs') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + collar();
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, link) { return '<div class="hd2">' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function ticks(a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  function personCard(folder, slugv, name, line, has, full) {
    var face = has ? '<img src="img/' + folder + '/' + slugv + '.webp" alt="' + esc(name) + '" loading="lazy">' : '<span class="pc__in" aria-hidden="true">' + initials(name) + '</span>';
    var tag = full ? 'a' : 'div';
    return '<' + tag + ' class="pc"' + (full ? ' href="' + full + '" data-full="' + full + '" aria-label="' + esc(name) + ': open the club\'s original picture"' : '') + '><span class="pc__ph' + (has ? '' : ' pc__ph--in') + '">' + face + '</span><b>' + esc(name) + '</b><i>' + esc(line) + '</i></' + tag + '>';
  }
  function proCard(p) { return personCard('alumni', p[0], p[1], p[2], p[3], p[3] ? img('gfx/draft-' + p[0]) : ''); }
  function commitCard(c) { return personCard('alumni', c[0], c[1], c[2] + (c[3] ? ' · ' + c[3] : ''), c[4], img('gfx/commit-' + c[0])); }
  function staffCard(s) { return '<div class="st"><span class="pc__ph' + (s.img ? '' : ' pc__ph--in') + '">' + (s.img ? '<img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy">' : '<span class="pc__in" aria-hidden="true">' + initials(s.name) + '</span>') + '</span><div><b>' + esc(s.name) + '</b><i>' + esc(s.role) + '</i>' + (s.bio ? '<p>' + esc(s.bio) + '</p>' : '') + '</div></div>'; }
  function newsCard(n) {
    var ph = n.flyer ? '' : pic(img(n.photo[0]), n.photo[1], n.photo[2], n.title, 'pic--r', img(n.photo[0]));
    return '<article class="nw' + (ph ? ' nw--ph' : '') + '" id="' + n.id + '">' + ph + '<div class="nw__b"><p class="nw__t"><span>' + n.tag + '</span>' + n.when + '</p><h3>' + n.title + '</h3>' + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') +
      '<p class="nw__f">' + (n.link ? '<a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '<a class="lnk lnk--q" href="' + img(n.full || n.photo[0]) + '" data-full="' + img(n.full || n.photo[0]) + '">' + (n.flyer || n.full ? 'Open the club\'s post' : 'Open the photo') + '</a></p><p class="src">Source: ' + n.src + '</p></div></article>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Want to be a Hit Dog?</h2><p>Tryouts and private workouts run out of the Rochester Hills facility. Whole teams are welcome too.</p></div><div class="cta__btns"><a class="btn btn--or" href="tryouts.html">Sign up for a tryout</a><a class="btn btn--line" href="contact.html">Talk to Scott or Tony</a></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var latest = D.news.slice(0, 3);
    return '<section class="hero"><div class="hero__ph">' + pic(img('photos/toledo'), 1600, 1067, 'Motor City Hit Dogs team with a champions banner at Toledo', '', img('photos/toledo')) + '</div>' +
      '<div class="hero__tx"><img class="hero__logo" src="img/logo.webp" alt="Motor City Hit Dogs logo" width="627" height="627">' +
      '<div><p class="eyebrow">Rochester Hills, Michigan · Est. ' + C.est + '</p><h1>Hit Dog <em>Nation</em></h1><p class="hero__sub">Travel baseball from 7U to 18U. Thirty six teams, one building, and a long list of players who kept going.</p>' +
      '<div class="hero__btns"><a class="btn btn--or" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="teams.html">Find your team</a></div></div></div></section>' + collar() +
      sec('sec--tight', '<div class="proof">' + D.proof.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span><i>' + p[2] + '</i></div>'; }).join('') + '</div>') +
      sec('sec--mist', hd2('Latest', 'This winter with the Dogs', '', ['news.html', 'All news']) + '<div class="nws">' + latest.map(newsCard).join('') + '</div>') +
      sec('', hd2('2026 teams', 'Pick an age group', 'Every team the club lists for 2026, with its head coach.', ['teams.html', 'All 36 teams']) + '<div class="ages">' + AGES.map(function (a) { var n = TEAMS.filter(function (t) { return t.age === a; }).length; return '<a class="age" href="teams.html#a-' + slug(a) + '"><b>' + a + '</b><i>' + n + (n > 1 ? ' teams' : ' team') + '</i></a>'; }).join('') + '</div>') +
      '<section class="sec sec--ink"><div class="wrap">' + hd2('Next level', 'Drafted and signed', 'Sixteen Hit Dogs named on the club\'s MLB Draftees page.', ['alumni.html', 'Pros and college commits']) + '<div class="pcs pcs--row">' + D.pros.filter(function (p) { return p[3]; }).slice(0, 8).map(proCard).join('') + '</div></div></section>' +
      sec('', '<div class="split"><div>' + pic(img('gfx/camp-flyer'), 1148, 1370, 'High School and Youth Camps flyer from the club', 'pic--r pic--flyer', img('gfx/camp-flyer')) + '</div><div>' + eyebrow('Camps and training') + '<h2>Winter work, done in the building</h2><div class="rows">' +
        '<a class="row" href="camps.html"><b>High School and Youth Camps</b><span>November 4 to March 10 · ' + money(1850) + '</span></a>' +
        '<a class="row" href="camps.html#little"><b>Little Dogs Academy, ages 5 to 8</b><span>January 8 to March 14 · ' + money(925) + '</span></a>' +
        '<a class="row" href="camps.html"><b>Free Holiday Camp</b><span>December 28 and 29 · Free</span></a></div><a class="btn btn--blue" href="camps.html">See camps and sign up</a></div></div>') +
      sec('sec--mist', '<div class="split split--rev"><div>' + pic(img('photos/pg-champs'), 1600, 1200, 'Hit Dogs team holding a Perfect Game Tournament Champions banner', 'pic--r', img('photos/pg-champs')) + '</div><div>' + eyebrow('Train here, win there') + '<h2>24,000 square feet, open 24/7</h2><p>Each team trains three times a week. Past that, coaches and players can get into the building any time for extra reps.</p>' + ticks(['4 dedicated outdoor fields', 'Weight room and indoor infield', '2 HitTrax, 2 Rapsodo, 12 pitching machines']) + '<a class="btn btn--blue" href="facility.html">See the facility</a></div></div>') +
      sec('', hd2('From the field', 'Banners and hardware', '', ['photos.html', 'All photos']) + '<div class="mos">' + ['orange', 'pink', 'dome', 'trophy-little'].map(function (id) { var g = D.gallery.filter(function (x) { return x[0] === id; })[0]; return pic(img('photos/' + g[0]), g[1], g[2], g[3], 'pic--r', img('photos/' + g[0])); }).join('') + '</div>') +
      sec('sec--mist sec--tight', '<div class="spon"><h2>Thank you to our sponsors</h2><ul>' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>') +
      tryCta();
  };

  P.teams = function () {
    return hero('2026 Teams', 'All ' + TEAMS.length + ' teams on the club\'s 2026 list, from 7U to 18U. Tap a team for its page.', 'Teams') +
      sec('', '<nav class="chips" aria-label="Jump to an age group">' + AGES.map(function (a) { return '<a class="chip" href="#a-' + slug(a) + '">' + a + '</a>'; }).join('') + '</nav>' +
        AGES.map(function (a) { var ts = TEAMS.filter(function (t) { return t.age === a; }); return '<div class="ageblk" id="a-' + slug(a) + '"><h2>' + a + ' <span>' + ts.length + (ts.length > 1 ? ' teams' : ' team') + '</span></h2><div class="tcards">' + ts.map(teamCard).join('') + '</div></div>'; }).join('')) + tryCta();
  };

  P.team = function () {
    var t = TEAMS.filter(function (x) { return x.id === qs('t'); })[0] || TEAMS[0];
    document.title = t.name + ' | Motor City Hit Dogs';
    var sib = TEAMS.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    var note = t.note ? '<div class="card card--or"><p class="eyebrow">On the record</p>' + ticks(t.note.lines) + '<p class="nw__f"><a class="lnk lnk--q" href="' + img('gfx/' + t.note.gfx) + '" data-full="' + img('gfx/' + t.note.gfx) + '">Open the club\'s post</a></p><p class="src">Source: ' + t.note.src + '</p></div>' : '';
    return hero(t.age + ' <em>' + esc(t.coach.replace(/^Coach /, '')) + '</em>', 'Motor City Hit Dogs · 2026 · Head coach: ' + esc(t.coach), '<a href="teams.html">Teams</a> / ' + t.age) +
      sec('', '<div class="split split--top"><div>' + hd2('Roster', 'The ' + t.age + ' roster') +
        '<div class="tblw"><table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>B/T</th>' + (t.hs ? '<th>Class</th>' : '') + '</tr></thead><tbody><tr><td colspan="' + (t.hs ? 5 : 4) + '" class="tbl__empty">The club has not published a roster for this team, so none is shown here. On the live site the coach adds players from his phone' + (t.hs ? ' and every name opens a recruiting page.' : '. Players 14 and under show as first name and last initial.') + '</td></tr></tbody></table></div>' +
        (t.hs ? '<p><a class="lnk" href="player.html">See the sample recruiting page</a></p>' : '') + '</div>' +
        '<div>' + note + '<div class="card"><p class="eyebrow">Team details</p><dl class="dl"><dt>Age group</dt><dd>' + t.age + '</dd><dt>Head coach</dt><dd>' + esc(t.coach) + '</dd><dt>Trains at</dt><dd>' + C.addr1 + ', Rochester Hills</dd><dt>Practices</dt><dd>Three times a week, plus 24/7 building access</dd></dl></div>' +
        '<div class="card"><p class="eyebrow">A tournament weekend ' + smp() + '</p><ul class="wk">' + D.sampleWeekend.map(function (w) { return '<li><b>' + w[0] + '</b><span>' + w[1] + '</span><i>' + w[2] + '</i></li>'; }).join('') + '</ul><p class="src">Sample times to show the layout. The real schedule goes here with a map link for each field.</p></div></div></div>') +
      (sib.length ? sec('sec--mist', hd2('Same age', 'Other ' + t.age + ' teams') + '<div class="tcards">' + sib.map(teamCard).join('') + '</div>') : '') + tryCta();
  };

  P.players = function () {
    var s = D.samplePlayer, hs = TEAMS.filter(function (t) { return t.hs; });
    return hero('Players board', 'Built for college coaches: every high school age Hit Dog on one page, filtered by class and position, each with his own recruiting page.', 'Recruiting') +
      sec('', '<div class="split split--top"><div>' + hd2('How it works', 'One link to send a coach', 'The club lists 12 teams from 15U to 18U but does not publish rosters, so no real players are shown. This is one made up player to show the page.') +
        '<a class="bcard" href="player.html"><span class="bcard__n">' + s.num + '</span><span class="bcard__b"><b>' + s.name + ' ' + smp() + '</b><i>Class of ' + s.year + ' · ' + s.pos + ' · ' + s.bt + '</i></span><span class="tcard__go" aria-hidden="true">&rsaquo;</span></a>' +
        ticks(['Filter by graduation year and position', 'Measurables, video links and a summer schedule for each player', 'Coach contact on every page, never the player\'s']) + '</div>' +
        '<div><div class="card"><p class="eyebrow">High school age teams, 2026</p><div class="tcards tcards--1">' + hs.map(teamCard).join('') + '</div></div></div></div>') +
      sec('sec--mist', hd2('Summer 2027', 'Where to see the uncommitted group', 'From the club\'s 2026/2027 summer schedule release.') + '<div class="evs">' + D.summer.map(function (e) { return '<div class="ev"><b>' + e[1] + '</b><span>' + e[2] + '</span></div>'; }).join('') + '</div>');
  };

  P.player = function () {
    var s = D.samplePlayer;
    return '<section class="ph ph--pl"><div class="wrap pl"><span class="pl__n" aria-hidden="true">' + s.num + '</span><div>' + eyebrow('<a href="players.html">Players board</a> / Recruiting page') + '<h1>' + s.name + '</h1><p class="ph__sub">Class of ' + s.year + ' · ' + s.pos + ' · Bats/Throws ' + s.bt + ' · ' + s.team + ' Hit Dogs</p><p>' + smp('Sample player. Not a real person. Every detail on this page is made up to show the layout.') + '</p></div></div></section>' + collar() +
      sec('', '<div class="split split--top"><div>' + hd2('Measurables', 'The numbers ' + smp()) + '<div class="meas">' + s.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p class="src">Made up numbers. On the live site these come from the club\'s Blast Motion, Rapsodo and HitTrax sessions.</p>' +
        hd2('Summer 2027', 'Where to see him') + '<div class="evs">' + s.sched.map(function (e) { return '<div class="ev"><b>' + e[0] + '</b><span>' + e[1] + '</span></div>'; }).join('') + '</div><p class="src">These four events are real, from the club\'s summer schedule release.</p></div>' +
        '<div><div class="card card--or"><p class="eyebrow">College coaches</p><p>Recruiting goes through the club\'s college placement coordinators.</p><p><b>Scott Leonard</b><br><a href="' + tel(C.scott.phone) + '">' + C.scott.phone + '</a><br><a href="mailto:' + C.scott.email + '">' + C.scott.email + '</a></p><p><b>Tony Leonard</b><br><a href="' + tel(C.tony.phone) + '">' + C.tony.phone + '</a><br><a href="mailto:' + C.tony.email + '">' + C.tony.email + '</a></p></div>' +
        '<div class="card"><p class="eyebrow">Also on a real page</p>' + ticks(['Player photo and video links', 'High school and GPA, only if the family adds them', 'A share button that texts this page to a coach']) + '</div></div></div>');
  };

  P.alumni = function () {
    return hero('Pros and <em>college commits</em>', 'Players who came through Hit Dog Nation and kept going. Tap a card to open the picture the club posted.', 'Alumni') +
      '<section class="sec sec--ink"><div class="wrap">' + hd2('MLB', 'Drafted and signed', 'All 16 players on the club\'s MLB Draftees page, as the club lists them.') + '<div class="pcs">' + D.pros.map(proCard).join('') + '</div></div></section>' +
      sec('', hd2('College', 'Recent commitments', 'From the club\'s College Commitments page. Only players whose name and school read clearly on the club\'s graphic are listed here.') + '<div class="pcs pcs--lt">' + D.commits.map(commitCard).join('') + '</div>') +
      sec('sec--mist', hd2('Where Hit Dogs have played', 'Every college on the club\'s list') + '<div class="confs">' + D.colleges.map(function (c) { return '<div><b>' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div>') + tryCta();
  };

  P.schedule = function () {
    return hero('Schedule and <em>results</em>', 'What is coming up at the building and on the road, and what the Dogs have won lately.', 'Schedule') +
      sec('', '<div class="split split--top"><div>' + hd2('Coming up', 'Camps and training') + '<div class="evs">' + D.dates.map(function (e) { return '<a class="ev" href="' + e[4] + '"><b>' + e[1] + '</b><span>' + e[2] + '<i>' + e[3] + '</i></span></a>'; }).join('') + '</div></div>' +
        '<div>' + hd2('Summer 2027', 'High school showcase schedule', 'The uncommitted group, from the club\'s schedule release.') + '<div class="evs">' + D.summer.map(function (e) { return '<div class="ev"><b>' + e[1] + '</b><span>' + e[2] + '</span></div>'; }).join('') + '</div><p class="nw__f"><a class="lnk lnk--q" href="' + img('gfx/summer-schedule') + '" data-full="' + img('gfx/summer-schedule') + '">Open the club\'s graphic</a></p></div></div>') +
      sec('sec--mist', hd2('Results', 'Recent championships', 'Posted by the club in 2026.') + '<div class="tblw"><table class="tbl tbl--res"><thead><tr><th>Event</th><th>Team</th><th>Finish</th><th>Notes</th></tr></thead><tbody>' + D.results.map(function (r) { return '<tr><td data-l="Event">' + r[0] + '</td><td data-l="Team">' + r[1] + '</td><td data-l="Finish"><span class="win">' + r[2] + '</span></td><td data-l="Notes">' + (r[3] || '') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="src">Source: the club\'s public Facebook page. Full records by team are in About.</p>') +
      sec('', '<div class="split split--top"><div>' + hd2('Team schedules', 'How a team weekend looks ' + smp(), 'Each team page gets its own list like this, with game times, fields and a map link.') + '</div><div><div class="card"><ul class="wk">' + D.sampleWeekend.map(function (w) { return '<li><b>' + w[0] + '</b><span>' + w[1] + '</span><i>' + w[2] + '</i></li>'; }).join('') + '</ul><p class="src">Sample times, not a real schedule.</p></div></div></div>');
  };

  P.tryouts = function () {
    return hero('Tryouts', 'Team tryouts and private workouts at the Hit Dogs indoor facility, 2703 Product Drive, Rochester Hills.', 'Join') +
      sec('', '<div class="split split--top"><div>' + hd2('What you get', 'Why families come here') + ticks(['24/7 facility access', '2 HitTrax and 2 Rapsodo development tools', '12 pitching machines', 'Professional trainer provided in your practice', 'Teams train three times a week', 'College placement run by Scott and Tony Leonard']) +
        '<div class="card"><p class="eyebrow">Tryout nights ' + smp() + '</p><ul class="wk wk--2">' + D.sampleTryouts.map(function (w) { return '<li><b>' + w[0] + '</b><span>' + w[1] + '</span></li>'; }).join('') + '</ul><p class="src">Sample times. The club posts real dates by team on its Facebook page, and many teams hold private tryouts on request.</p></div>' +
        '<div class="card card--or"><p class="eyebrow">Bringing a whole team?</p><p>The club is accepting teams that want to join the organization in Rochester Hills. Call Scott at <a href="' + tel(C.scott.phone) + '">' + C.scott.phone + '</a> or Tony at <a href="' + tel(C.tony.phone) + '">' + C.tony.phone + '</a>.</p></div></div>' +
        '<form class="form sample-form" data-done="Thanks. On the live site this goes straight to the coach for that age group."><h2>Tryout sign up</h2>' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + select('t_age', '2027 age group', AGES) + field('t_dob', 'Date of birth', 'date') + '</div><div class="fld2">' + select('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility']) + select('t_bt', 'Bats / Throws', ['R/R', 'L/L', 'L/R', 'R/L', 'S/R']) + '</div>' + field('t_team', 'Current team', 'text', 'autocomplete="off"') + field('t_parent', 'Parent name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + field('t_phone', 'Parent cell', 'tel', 'required autocomplete="off"') + field('t_email', 'Parent email', 'email', 'autocomplete="off"') + '</div><button class="btn btn--or btn--full" type="submit">Sign up</button>' + formNote() + '</form></div>') +
      sec('sec--mist', hd2('Questions', 'Before you come') + '<div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>');
  };

  P.register = function () {
    return hero('Register', 'For players who have been offered a spot. One form, done on a phone, no paper.', 'Join') +
      sec('', '<div class="split split--top"><form class="form sample-form" data-done="On the live site the family gets a receipt and the coach sees the player on his roster."><h2>Player</h2>' + field('r_player', 'Player name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + select('r_team', 'Team', TEAMS.map(function (t) { return t.age + ' ' + t.coach; })) + field('r_dob', 'Date of birth', 'date') + '</div><div class="fld2">' + select('r_top', 'Jersey size', ['YM', 'YL', 'AS', 'AM', 'AL', 'AXL']) + field('r_num', 'Number wanted', 'text', 'inputmode="numeric" autocomplete="off"') + '</div><h2>Parent or guardian</h2>' + field('r_parent', 'Name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + field('r_phone', 'Cell', 'tel', 'required autocomplete="off"') + field('r_email', 'Email', 'email', 'autocomplete="off"') + '</div><label class="chk"><input type="checkbox" required> <span>I have read the club code of conduct ' + smp() + '</span></label><button class="btn btn--or btn--full" type="submit">Submit registration</button>' + formNote() + '</form>' +
        '<div><div class="card"><p class="eyebrow">Season fee ' + smp() + '</p><p class="big">' + money(2400) + '</p><p>Sample amount. The club does not post team fees, so this number is made up to show the layout. No card details are asked for anywhere on this sample.</p></div><div class="card card--or"><p class="eyebrow">What a season includes</p>' + ticks(['Three team practices a week', '24/7 access to the indoor facility', 'Weight room, HitTrax, Rapsodo and pitching machines', 'Guest instruction from former pro players']) + '</div></div></div>');
  };

  P.camps = function () {
    return hero('Camps and <em>training</em>', 'Long winter programs for high school and youth players, the Little Dogs Academy for ages 5 to 8, and free holiday sessions.', 'Camps') +
      sec('', '<div class="split split--top"><div>' + eyebrow('2026 / 2027') + '<h2>High School and Youth Camps</h2><p class="lead">November 4 to March 10. ' + money(1850) + ', with ' + money(400) + ' due at sign up.</p>' + ticks(D.campPoints) +
        '<h3 class="h3">Trainers</h3><div class="trs">' + D.campTrainers.map(function (t) { return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div>' +
        pic(img('gfx/camp-flyer'), 1148, 1370, 'The club\'s High School and Youth Camps flyer', 'pic--r pic--flyer pic--sm', img('gfx/camp-flyer')) + '<p class="src">Tap to open the club\'s flyer. Dates and prices from hitdogscamps.leagueapps.com.</p></div>' +
        '<form class="form csu sample-form" id="campForm" data-done="On the live site the family gets a confirmation and the deposit is taken at checkout."><h2>Sign up</h2><div class="csu__step"><b>1</b><span>Who is it for?</span></div><div class="seg" role="group" aria-label="Group">' + D.campGroups.map(function (g, i) { return '<button type="button" class="seg__b" data-g="' + esc(g) + '" aria-pressed="' + (i === 1) + '">' + g + '</button>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>2</b><span>Tap the sessions you want</span></div><div class="copts" id="copts"></div>' +
        '<div class="tot" aria-live="polite"><div><span>Total</span><b id="totAll">$0</b></div><div><span>Due at sign up</span><b id="totDep">$0</b></div></div>' +
        '<div class="csu__step"><b>3</b><span>Player and parent</span></div>' + field('c_player', 'Player name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + field('c_age', 'Player age', 'text', 'inputmode="numeric" autocomplete="off"') + field('c_team', 'Current team', 'text', 'autocomplete="off"') + '</div>' + field('c_parent', 'Parent name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + field('c_phone', 'Parent cell', 'tel', 'required autocomplete="off"') + field('c_email', 'Parent email', 'email', 'autocomplete="off"') + '</div><button class="btn btn--or btn--full" type="submit" id="campBtn">Reserve a spot</button>' + formNote() + '</form></div>') +
      '<section class="sec sec--ink" id="little"><div class="wrap"><div class="split"><div>' + eyebrow('Ages 5 to 8') + '<h2>Little Dogs Academy</h2><p class="lead">Two sessions: October 9 to December 20 and January 8 to March 14. ' + money(925) + ' total, ' + money(325) + ' deposit.</p>' + ticks(D.littleDogs) + '<p>Run by Tony Leonard, who founded the program, with Scott Leonard and Eddie Lara.</p></div><div>' + pic(img('photos/trophy-little'), 1179, 920, 'Young Hit Dogs players with a trophy', 'pic--r', img('photos/trophy-little')) + '</div></div></div></section>' +
      sec('', hd2('In the building', 'The tools we train with', 'A full assessment first. Then a plan, and numbers to show it is working.') + '<div class="tech">' + D.tech.map(function (t) { return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div>') +
      sec('sec--mist', '<div class="split"><div>' + pic(img('gfx/xmas-camp'), 874, 960, 'Free Holiday Camp flyer from the club', 'pic--r pic--flyer', img('gfx/xmas-camp')) + '</div><div>' + eyebrow('December 28 and 29') + '<h2>Free Holiday Camp</h2><p>Two free days at the Eastside facility with Scott Leonard, Ian Yetsko and Tony Leonard.</p><div class="evs"><div class="ev"><b>9:00 to 11:00 AM</b><span>Lil Dogs<i>Ages 4 to 7</i></span></div><div class="ev"><b>11:00 AM to 12:30 PM</b><span>Youth hitting<i>8U to 13U</i></span></div><div class="ev"><b>12:30 to 2:00 PM</b><span>Youth fielding<i>8U to 13U</i></span></div></div><p class="src">Registration closed December 15. Source: club flyer and hitdogscamps.leagueapps.com.</p></div></div>') +
      sec('', '<div class="card card--or card--wide"><p class="eyebrow">Private lessons</p><p>Catching and hitting lessons with former Detroit Tiger Tim Remes, plus hitting, pitching and catching instruction from the staff. Call Scott at <a href="' + tel(C.scott.phone) + '">' + C.scott.phone + '</a> or Tony at <a href="' + tel(C.tony.phone) + '">' + C.tony.phone + '</a>, or email <a href="mailto:' + C.campsEmail + '">' + C.campsEmail + '</a>.</p><a class="lnk" href="coaches.html">Meet the instructors</a></div>');
  };

  P.facility = function () {
    var F = D.facility;
    return hero('The <em>facility</em>', C.addr1 + ', ' + C.addr2 + '. A private indoor building and four outdoor fields.', 'Facility') +
      sec('', '<div class="fac">' + F.points.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>') +
      sec('sec--mist', '<div class="split"><div>' + pic(img('photos/facility'), 480, 640, 'Inside the Hit Dogs indoor facility, with the bulldog logo on the wall', 'pic--r pic--sm', img('photos/facility')) + '<p class="src">Inside the building, from the club\'s own gallery (a 2021 softball group).</p></div><div>' + eyebrow('Inside') + '<h2>Built for extra reps</h2>' + F.text.map(function (t) { return '<p>' + t + '</p>'; }).join('') + ticks(['Indoor infield for winter scrimmages', 'Fully stocked weight room', 'Guest coaching from former pro players and trainers']) + '<a class="btn btn--blue" href="https://www.google.com/maps/search/?api=1&query=2703+Product+Drive+Rochester+Hills+MI+48309" target="_blank" rel="noopener">Open in Maps</a></div></div>') +
      sec('', hd2('Technology', 'What is in the cages') + '<div class="tech">' + D.tech.map(function (t) { return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div>') + tryCta();
  };

  P.coaches = function () {
    var hc = {}; TEAMS.forEach(function (t) { (hc[t.age] = hc[t.age] || []).push(t); });
    return hero('Staff', 'Two owners who coach, a board, and a bench of instructors who played college and pro ball.', 'Staff') +
      sec('', hd2('Directors', 'Scott and Tony Leonard') + '<div class="dirs">' + D.directors.map(function (d) { return '<div class="dir"><span class="pc__ph pc__ph--in"><span class="pc__in" aria-hidden="true">' + initials(d.name) + '</span></span><div><h3>' + d.name + '</h3><i>' + d.role + '</i><p>' + d.bio + '</p><a class="lnk" href="' + tel(d.phone) + '">' + d.phone + '</a></div></div>'; }).join('') + '</div>') +
      sec('sec--mist', hd2('Instructors', 'Who works with your player') + '<div class="sts">' + D.instructors.map(staffCard).join('') + '</div><p class="src">Photos are shown only where the club\'s own graphic names the person.</p>') +
      sec('', hd2('Board', 'Board members') + '<div class="sts sts--2">' + D.board.map(staffCard).join('') + '</div>') +
      sec('sec--mist', hd2('2026', 'Head coaches by age group', 'From the club\'s 2026 Teams and Coaching Staff list.') + '<div class="hcs">' + AGES.map(function (a) { return '<div><b>' + a + '</b>' + hc[a].map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.coach) + '</a>'; }).join('') + '</div>'; }).join('') + '</div>') +
      sec('', '<div class="card card--or card--wide"><p class="eyebrow">Coaching opportunities</p><p>The club is expanding and looking for coaches at all age groups, experienced or just starting out. Coaches who want to bring a current team over are welcome, and each coach is compensated for his time.</p><a class="lnk" href="contact.html">Get in touch</a></div>');
  };

  P.about = function () {
    return hero('About the <em>Hit Dogs</em>', 'Owned and led by Scott Leonard and Tony Leonard. Built on coaching, competition and development.', 'About') +
      sec('', '<div class="split split--top"><div>' + eyebrow('The program') + '<h2>Train to develop</h2><p>Motor City Hit Dogs was founded on one mission: to build elite level baseball players through coaching, championship level competition and a commitment to development.</p><p>The approach blends tough love, fundamentals and a college prep mentality from the youngest age levels. The club says that has put over 128 players into college programs, with multiple national championships along the way.</p><p>Each team trains three times a week on skill development, baseball IQ, physical conditioning and mental sharpness. Former pro players and trainers come in through the year for guest coaching.</p></div><div>' + pic(img('photos/ncs'), 1047, 658, 'Hit Dogs team with an NCS National Championship Sports champions banner', 'pic--r', img('photos/ncs')) + '<blockquote class="qt">"Exactly what my son needed to help him achieve his dream."<cite>A Hit Dogs parent, on the High School Development Program</cite></blockquote></div></div>') +
      sec('sec--mist', hd2('On the record', 'Season by season', 'Program accomplishments as the club lists them, 2012 to 2023.') + '<div class="hist">' + D.history.map(function (h, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + h[0] + '</summary>' + ticks(h[1]) + '</details>'; }).join('') + '</div>') +
      sec('', hd2('2026', 'Still winning') + '<div class="tblw"><table class="tbl tbl--res"><thead><tr><th>Event</th><th>Team</th><th>Finish</th><th>Notes</th></tr></thead><tbody>' + D.results.map(function (r) { return '<tr><td data-l="Event">' + r[0] + '</td><td data-l="Team">' + r[1] + '</td><td data-l="Finish"><span class="win">' + r[2] + '</span></td><td data-l="Notes">' + (r[3] || '') + '</td></tr>'; }).join('') + '</tbody></table></div>') +
      sec('sec--mist sec--tight', '<div class="spon"><h2>Thank you to our sponsors</h2><ul>' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>') + tryCta();
  };

  P.photos = function () {
    return hero('Photos', 'Banners, trophies and the teams that earned them. Tap any picture to open it full size.', 'Photos') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return '<figure>' + pic(img('photos/' + g[0]), g[1], g[2], g[3], 'pic--r', img('photos/' + g[0])) + '<figcaption>' + g[3] + '</figcaption></figure>'; }).join('') + '</div><p class="src">All photos are from the club\'s own website and public Facebook page.</p>') +
      sec('sec--mist', hd2('From the club', 'Flyers and announcements', 'Tap a title to open the club\'s original graphic.') + '<div class="rows rows--2">' + D.flyers.map(function (f) { return '<a class="row" href="' + img('gfx/' + f[0]) + '" data-full="' + img('gfx/' + f[0]) + '"><b>' + f[3] + '</b><span>Open</span></a>'; }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'Championships, camps and new faces, from the club\'s own posts.', 'News') + sec('', '<div class="nws nws--all">' + D.news.map(newsCard).join('') + '</div>') + tryCta();
  };

  P.contact = function () {
    function who(p, role) { return '<div class="card"><p class="eyebrow">' + role + '</p><h3>' + p.name + '</h3><p><a class="big2" href="' + tel(p.phone) + '">' + p.phone + '</a></p><p><a href="mailto:' + p.email + '">' + p.email + '</a></p></div>'; }
    return hero('Contact', 'Call or text Scott or Tony, or send a note.', 'Contact') +
      sec('', '<div class="split split--top"><div>' + who(C.scott, 'Co-owner, Director of Player Development') + who(C.tony, 'Co-owner, Director of Player Development') +
        '<div class="card card--or"><p class="eyebrow">Visit</p><p><b>' + C.addr1 + '</b><br>' + C.addr2 + '</p><p>Camps: <a href="mailto:' + C.campsEmail + '">' + C.campsEmail + '</a></p><p class="soc"><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.store + '" target="_blank" rel="noopener">Team store</a></p></div></div>' +
        '<form class="form sample-form" data-done="On the live site this lands in the club inbox."><h2>Send a note</h2>' + field('m_name', 'Your name', 'text', 'required autocomplete="off"') + '<div class="fld2">' + field('m_phone', 'Cell', 'tel', 'autocomplete="off"') + field('m_email', 'Email', 'email', 'autocomplete="off"') + '</div>' + select('m_about', 'What is it about?', ['Tryouts', 'Camps and lessons', 'Bringing a team over', 'Coaching', 'College recruiting', 'Sponsorship', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="5"></textarea></div><button class="btn btn--or btn--full" type="submit">Send</button>' + formNote() + '</form></div>');
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Picture"><button class="lb__x" id="lbx" aria-label="Close picture">Close</button><img id="lbi" alt=""></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi');
  function openLb(src, alt) { lbi.src = src; lbi.alt = alt || ''; lb.hidden = false; document.body.classList.add('noscroll'); document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { e.preventDefault(); var im = t.querySelector('img'); openLb(t.getAttribute('data-full'), im ? im.alt : t.textContent); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* camp sign up: pick a group, tap sessions, running total */
  var cf = document.getElementById('campForm');
  if (cf) {
    var picked = {}, grp = 'Youth', box = document.getElementById('copts');
    var drawOpts = function () {
      box.innerHTML = D.camps.filter(function (c) { return c.group === grp; }).map(function (c) {
        return '<label class="copt' + (c.closed ? ' copt--off' : '') + '"><input type="checkbox" value="' + c.id + '"' + (picked[c.id] ? ' checked' : '') + (c.closed ? ' disabled' : '') + '><span class="copt__b"><b>' + c.name + '</b><i>' + c.dates + ' · ' + c.note + '</i>' + (c.closed ? '<em>' + c.closed + '</em>' : '') + '</span><span class="copt__p">' + (c.price ? money(c.price) : 'Free') + '</span></label>';
      }).join('');
    };
    var total = function () {
      var a = 0, d = 0, n = 0; D.camps.forEach(function (c) { if (picked[c.id]) { a += c.price; d += c.deposit; n++; } });
      document.getElementById('totAll').textContent = money(a); document.getElementById('totDep').textContent = money(d);
      document.getElementById('campBtn').textContent = n ? 'Reserve ' + n + (n > 1 ? ' spots' : ' spot') : 'Reserve a spot';
      return n;
    };
    cf.addEventListener('click', function (e) { var b = e.target.closest('.seg__b'); if (!b) return; grp = b.getAttribute('data-g'); picked = {}; cf.querySelectorAll('.seg__b').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); drawOpts(); total(); });
    box.addEventListener('change', function (e) { picked[e.target.value] = e.target.checked; total(); });
    cf.addEventListener('submit', function (e) { if (!total()) { e.preventDefault(); e.stopImmediatePropagation(); box.classList.add('copts--need'); box.scrollIntoView({ block: 'center' }); } }, true);
    drawOpts(); total();
  }

  /* every form is a sample: show a friendly note, send nothing */
  document.querySelectorAll('.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); sset('last_form', page);
      var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      d.innerHTML = '<h2>Got it. This is a sample site, so nothing was sent.</h2><p>' + (f.getAttribute('data-done') || '') + '</p><a class="btn btn--blue" href="' + (location.pathname.split('/').pop() || 'index.html') + '">Start over</a>';
      f.replaceWith(d); d.focus(); d.scrollIntoView({ block: 'center' });
    });
  });
})();
