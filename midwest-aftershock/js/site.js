/* Midwest Aftershock Softball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MWA, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function initials(n) { return n.split(/[\s-]+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 3).toUpperCase(); }
  function wave() { return '<svg viewBox="0 0 46 14" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" points="0,7 10,7 13,2 17,13 21,0 25,11 28,5 31,7 46,7"/></svg>'; }
  function kick(t) { return '<p class="kick">' + wave() + '<span>' + t + '</span></p>'; }
  /* seismograph trace, the club's "aftershock" drawn as a section edge */
  function seis(cls) {
    var pts = [], x = 0, i, amp = [0, 0, 0, 2, -3, 8, -13, 15, -11, 9, -6, 3, -2, 0, 0, 0, 0, 1, -2, 4, -7, 6, -3, 1, 0, 0, 0, 0, 0, 3, -5, 12, -15, 13, -9, 5, -3, 1, 0, 0, 0, 0, 2, -3, 2, 0, 0, 0];
    for (i = 0; i < amp.length; i++) { pts.push(x + ',' + (17 + amp[i])); x += 25; }
    return '<svg class="seis ' + (cls || '') + '" viewBox="0 0 1175 34" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="' + pts.join(' ') + '"/></svg>';
  }
  function pic(src, ratio, alt, full, cap, cls) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function field(id) { return D.fields.filter(function (f) { return f.id === id; })[0]; }

  /* every rostered high school age player, from the four published rosters */
  var PLAYERS = [];
  D.teams.forEach(function (t) { (t.roster || []).forEach(function (r) { PLAYERS.push({ id: slug(r[1]), num: r[0], name: r[1], photo: t.hold ? '' : r[2], college: r[3] || '', team: t }); }); });
  function pcard(p, extra) {
    return '<a class="pcard" href="player.html?id=' + p.id + '"><span class="pcard__num">' + esc(p.num) + '</span>' +
      (p.photo ? pic('img/players/' + p.photo + '.webp', '4/5', p.name + ', ' + p.team.name) : '<div class="init">' + initials(p.name) + '</div>') +
      '<div class="pcard__body"><b>' + esc(p.name) + '</b><span>' + esc(p.team.name) + '</span>' + (p.college ? '<i>' + esc(p.college) + '</i>' : '') + (extra || '') + '</div></a>';
  }
  function staffCard(name, role, photo, sub) {
    return '<div class="staff">' + (photo ? pic('img/staff/' + photo + '.webp', '1/1', name) : '<div class="init init--sq">' + initials(name) + '</div>') +
      '<div class="staff__b"><b>' + esc(name) + '</b><span>' + esc(role) + (sub ? '<br>' + esc(sub) : '') + '</span></div></div>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'College'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['about.html', 'About']];
  var MORE = [['fields.html', 'Fields'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['player.html?id=sample', 'Sample player page'], ['contact.html', 'Contact']];

  function header() {
    var cur = (location.pathname.split('/').pop() || 'index.html');
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Midwest Aftershock Softball home"><img src="img/logo.png" alt="Midwest Aftershock Softball" width="1200" height="602"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--volt btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden>' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div></div>';
  }
  function footer() {
    return seis() + '<footer class="ft"><div class="wrap">' +
      '<div class="ft__in"><img class="ft__logo" src="img/logo.png" alt="Midwest Aftershock Softball" width="1200" height="602" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div></div>' +
      '<p class="ft__note">PO Box 93, Cherry Valley, IL 61016. Sample site built for Midwest Aftershock Softball by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function ph(k, h, p, crumb) { return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">' + crumb[1] + '</a></p>' : '') + kick(k) + '<h1>' + h + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>' + seis(); }
  function doneBox(h, p) { return '<div class="done" hidden tabindex="-1"><h3>' + h + '</h3><p>' + p + '</p><p class="note">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }
  function ttile(t, i) { return '<a class="ttile' + (t.roster ? '' : ' ttile--cy') + '" href="team.html?id=' + t.id + '"><b>' + t.age + '</b><div><span>' + esc(t.name.replace(/^\d+U /, '')) + '</span><i>' + (t.roster ? t.roster.length + ' players listed' : 'Team page') + '</i></div></a>'; }
  function honItem(h) { return '<li><b>' + esc(h[1]) + '</b><span><em>' + esc(h[2]) + '</em> &middot; ' + esc(h[3]) + '</span></li>'; }
  function titles() { return D.honors.filter(function (h) { return /Champion|1st/.test(h[2]) && !/Runner/.test(h[2]); }); }

  var P = {};

  P.home = function () {
    var strip = ['addison-gosnell', 'cadence-trevino', 'phelisity-lopez', 'isabelle-berg'].map(function (id) { return PLAYERS.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    var t25 = D.honors.filter(function (h) { return h[0] === 2025; }).slice(0, 6);
    var col = PLAYERS.filter(function (p) { return p.college; });
    return '<section class="hero"><div class="hero__grid">' +
      '<div class="hero__text">' +
      '<img class="hero__logo" src="img/logo.png" alt="Midwest Aftershock Softball" width="1200" height="602">' +
      kick('Girls travel softball &middot; Northern Illinois') +
      '<h1>Twelve teams.<br><em>One family.</em></h1>' +
      '<p class="hero__lead">' + esc(C.lead) + ' 8U through 18U, out of Belvidere, Cherry Valley and Rockford.</p>' +
      '<div class="btns"><a class="btn btn--volt" href="teams.html">See the teams</a><a class="btn btn--ghost" href="tryouts.html">Tryouts</a></div></div>' +
      '<div class="hero__photo">' + pic('img/photos/lineup-2024.webp', '1600/670', 'Aftershock players lined up in club blue, October 2024', 'img/photos/lineup-2024.webp', '16U Winters, October 2024. Club photo.') + '</div>' +
      '<div class="hero__more"><div class="hero__strip">' + strip.map(function (p) { return pcard(p); }).join('') + '</div>' +
      '<p class="hero__cap">16U Trevino media day photos. <a href="players.html" style="color:#c8f830">All ' + PLAYERS.length + ' players</a></p></div>' +
      '</div>' +
      '</section>' + seis() +

      '<section class="sec sec--dark" style="padding-top:26px"><div class="wrap">' +
      '<div class="facts">' +
      '<div class="fact"><b>120+</b><span>athletes in the club, in its own words</span></div>' +
      '<div class="fact"><b>12</b><span>teams in the club menu, 8U to 18U</span></div>' +
      '<div class="fact"><b>' + titles().length + '</b><span>tournament titles the club lists since 2020</span></div>' +
      '<div class="fact"><b>1</b><span>national title: 2025 NAFA 10U Open</span></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec__head">' + kick('2026 teams') + '<h2>Find your team</h2><p>Every team carries its head coach\'s name. Tap one for the roster and staff.</p></div>' +
      '<div class="tgrid">' + D.teams.map(ttile).join('') + '</div></div></section>' +

      '<section class="sec sec--white"><div class="wrap split">' +
      '<div>' + kick('Who we are') + '<p class="quote">We will challenge them to do better and <em>help them up when they fall.</em></p>' +
      '<p style="margin-top:16px">' + esc(C.pride) + '</p><a class="btn btn--ghost" href="about.html">About the club</a></div>' +
      '<div>' + pic('img/photos/podraza-11u.webp', '1280/960', 'Podraza 11U team with medals', 'img/photos/podraza-11u.webp', 'Podraza 11U. Posted by the club in October 2023.') + '<p class="cap">Podraza 11U. Posted by the club in October 2023.</p>' +
      '<div class="grid3" style="margin-top:18px;grid-template-columns:1fr">' + C.apart.map(function (a) { return '<div class="card card--volt"><h3>' + a[0] + '</h3><p>' + esc(a[1]) + '</p></div>'; }).join('') + '</div></div>' +
      '</div></section>' +

      '<section class="sec sec--dark"><div class="wrap split"><div><div class="sec__head">' + kick('2025 on the field') + '<h2>Titles, not talk</h2><p>Straight from the club\'s own honors list. Highlights only.</p></div>' +
      '<a class="btn btn--volt" href="about.html#honors">Every title since 2020</a></div>' +
      '<ul class="hon">' + t25.map(honItem).join('') + '</ul></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec__head">' + kick('Next level') + '<h2>College bound</h2><p>The club lists a college beside ' + col.length + ' of its 18U players.</p></div>' +
      '<div class="pgrid">' + col.slice(0, 4).map(function (p) { return pcard(p); }).join('') + '</div>' +
      '<div class="btns" style="margin-top:18px"><a class="btn" href="commits.html">All ' + col.length + ' players</a><a class="btn btn--ghost" href="players.html">College coaches: players board</a></div></div></section>' +

      '<section class="sec sec--dark"><div class="wrap split"><div>' + kick('2026/2027 season') + '<h2>Play for Aftershock</h2><p style="margin-top:14px;color:#cfd3c4">' + esc(D.tryoutNote) + '</p><div class="btns"><a class="btn btn--volt" href="tryouts.html">Tryout info</a><a class="btn btn--ghost" href="register.html">Register</a></div></div>' +
      '<div><h3 style="margin-bottom:12px">Where our teams play</h3><ul class="chips">' + D.circuits.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
      '<h3 style="margin:26px 0 12px">Thank you to our sponsors</h3><ul class="chips">' + D.sponsors.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div></div></section>';
  };

  P.teams = function () {
    return ph('2026 teams', 'Teams', 'Twelve teams in the club menu, 8U through 18U. Each one is named for its head coach.') +
      '<section class="sec"><div class="wrap"><div class="sec__head"><h2>High school age</h2></div><div class="tgrid">' + D.teams.filter(function (t) { return t.hs; }).map(ttile).join('') + '</div>' +
      '<div class="sec__head" style="margin-top:44px"><h2>8U to 14U</h2></div><div class="tgrid">' + D.teams.filter(function (t) { return !t.hs; }).map(ttile).join('') + '</div>' +
      '<p class="note" style="margin-top:22px">Rosters shown are the ones the club publishes on its own team pages. Teams without a published roster have a page ready for one.</p></div></section>' +
      '<section class="sec sec--dark"><div class="wrap split"><div>' + kick('Join us') + '<h2>Looking for a team?</h2></div><div><p style="color:#cfd3c4">' + esc(D.tryoutNote) + '</p><a class="btn btn--volt" href="tryouts.html">Tryouts</a></div></div></section>';
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], h, ros = t.roster, withPhoto;
    h = ph(t.age + ' &middot; 2026', esc(t.name), t.motto ? '&ldquo;' + esc(t.motto) + '&rdquo;' : '', ['teams.html', 'All teams']);
    if (ros) {
      var mine = PLAYERS.filter(function (p) { return p.team === t; });
      withPhoto = mine.filter(function (p) { return p.photo; }).length;
      h += '<section class="sec"><div class="wrap"><div class="sec__head">' + kick('Roster') + '<h2>The players</h2><p>' + ros.length + ' players, as listed on the club\'s team page.' + (withPhoto ? ' Photos are the club\'s own media day pictures.' : '') + '</p></div>' +
        '<div class="pgrid pgrid--5">' + mine.map(function (p) { return pcard(p); }).join('') + '</div>' +
        '<h3 style="margin:40px 0 12px">Roster list</h3><table class="ros"><thead><tr><th>No.</th><th>Player</th></tr></thead><tbody>' +
        mine.map(function (p) { return '<tr><td>' + esc(p.num) + '</td><td><a href="player.html?id=' + p.id + '">' + esc(p.name) + '</a>' + (p.college ? '<small>' + esc(p.college) + '</small>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
        '<section class="sec sec--white"><div class="wrap"><div class="sec__head">' + kick('Staff') + '<h2>Coaches</h2></div><div class="sgrid">' + t.coaches.map(function (c) { return staffCard(c[0], c[1], c[2]); }).join('') + '</div></div></section>';
    } else {
      h += '<section class="sec"><div class="wrap split"><div>' +
        (t.teamPhoto ? pic('img/photos/' + t.teamPhoto[0] + '.webp', t.teamPhoto[1] + '/' + t.teamPhoto[2], t.teamPhoto[3], 'img/photos/' + t.teamPhoto[0] + '.webp', t.teamPhoto[3]) + '<p class="cap">' + esc(t.teamPhoto[3]) + '</p>' : '<div class="card card--volt"><h3>Team photo goes here</h3><p>One wide team picture, shown whole so nobody is cut off.</p></div>') +
        '</div><div>' + kick('Roster') + '<h2>Roster on the way</h2><p style="margin-top:14px">The club has not published a current roster for ' + esc(t.name) + ', so none is shown here. This page is ready for one: numbers, names, a team photo and the coaching staff, the same layout as the <a href="team.html?id=16u-trevino">16U Trevino page</a>.</p>' +
        '<div class="kv" style="grid-template-columns:1fr 1fr;margin:18px 0"><div><span>Age group</span><b>' + t.age + '</b></div><div><span>Season</span><b>2026</b></div></div>' +
        '<div class="btns"><a class="btn" href="tryouts.html">Ask about this team</a><a class="btn btn--ghost" href="teams.html">All teams</a></div></div></div></section>';
    }
    h += '<section class="sec sec--dark"><div class="wrap"><div class="sec__head">' + kick('Schedule') + '<h2>Next up ' + smp('Sample schedule') + '</h2><p>The club does not post schedules on its site. These rows show how a team schedule would look here.</p></div><ul class="rows">' +
      D.sampleSchedule.slice(0, 3).map(function (s) { return '<li>' + tile(s[0]) + '<div><h4>' + esc(s[2]) + '</h4><p>' + esc(s[3]) + ' &middot; Sample</p></div></li>'; }).join('') + '</ul></div></section>';
    return h;
  };

  P.players = function () {
    var ts = D.teams.filter(function (t) { return t.roster; });
    return ph('For college coaches', 'Players', 'Every 16U and 18U player on a published Aftershock roster. Tap a player for her page.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="seg seg--light" role="radiogroup" aria-label="Team" id="pfilter" style="margin-bottom:20px"><label><input type="radio" name="pf" value="" checked><span>All ' + PLAYERS.length + '</span></label>' + ts.map(function (t) { return '<label><input type="radio" name="pf" value="' + t.id + '"><span>' + esc(t.name) + '</span></label>'; }).join('') + '</div>' +
      '<div class="pgrid pgrid--5" id="pboard">' + PLAYERS.filter(function (p) { return p.photo; }).concat(PLAYERS.filter(function (p) { return !p.photo; })).map(function (p) { return pcard(p).replace('<a class="pcard"', '<a class="pcard" data-team="' + p.team.id + '"'); }).join('') + '</div>' +
      '<p class="note" style="margin-top:22px">Names and numbers are the ones the club publishes on its team pages. Photos are 16U Trevino media day pictures from the club\'s own page. 16U Delmore and 15U Sanders have no published roster yet. No contact details for players are shown anywhere on this site.</p>' +
      '<div class="btns" style="margin-top:8px"><a class="btn" href="player.html?id=sample">See a full sample profile</a><a class="btn btn--ghost" href="contact.html#coach">Coaches: reach the club</a></div></div></section>';
  };

  P.player = function () {
    var id = qs('id'), p = PLAYERS.filter(function (x) { return x.id === id; })[0], S = D.samplePlayer;
    if (id === 'sample' || !p) {
      return ph('Sample profile', 'Sample Player', 'Everything on this page is made up. It shows what a full recruiting page can hold once a family and the club fill it in.', ['players.html', 'Players board']) +
        '<section class="sec"><div class="wrap pp"><div class="pp__pic"><div class="init">SP</div><p class="cap">Sample. No real player is shown.</p></div><div>' +
        '<div class="pp__num">' + S.num + '</div><h2 style="margin:8px 0 4px">Sample Player ' + smp() + '</h2><p>' + S.team + '</p>' +
        '<div class="kv"><div><span>Grad year</span><b>' + S.grad + '</b></div><div><span>Positions</span><b>' + S.pos + '</b></div><div><span>Bats / throws</span><b>' + S.bt + '</b></div><div><span>Jersey</span><b>' + S.num + '</b></div></div>' +
        '<h3 style="margin:28px 0 10px">Measurables ' + smp() + '</h3><div class="kv">' + S.measurables.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
        '<h3 style="margin:28px 0 10px">About ' + smp() + '</h3><p>' + S.about + '</p><p class="note">' + S.academics + '</p>' +
        '<h3 style="margin:28px 0 4px">Where to see her ' + smp() + '</h3><ul class="rows">' + S.schedule.map(function (s) { return '<li><div><h4>' + s[1] + '</h4><p>' + s[0] + ' &middot; ' + s[2] + '</p></div></li>'; }).join('') + '</ul>' +
        '<div class="btns" style="margin-top:22px"><a class="btn" href="contact.html#coach">Coaches: ask the club about a player</a></div></div></div></section>';
    }
    var t = p.team, mates = PLAYERS.filter(function (x) { return x.team === t && x !== p; }).slice(0, 4);
    return ph(t.name, esc(p.name), '', ['team.html?id=' + t.id, t.name]) +
      '<section class="sec"><div class="wrap pp"><div class="pp__pic">' +
      (p.photo ? pic('img/players/' + p.photo + '.webp', '4/5', p.name, 'img/players/' + p.photo + '-full.webp', p.name + ', ' + t.name + '. Club media day photo.') + '<p class="cap">Club media day photo. Tap to open the original.</p>' : '<div class="init">' + initials(p.name) + '</div><p class="cap">No photo published by the club.</p>') +
      '</div><div><div class="pp__num">' + esc(p.num) + '</div><h2 style="margin:8px 0 14px">' + esc(p.name) + '</h2>' +
      '<div class="kv"><div><span>Team</span><b>' + esc(t.name) + '</b></div><div><span>Jersey</span><b>' + esc(p.num) + '</b></div>' +
      '<div><span>Head coach</span><b>' + esc(t.coaches[0][0]) + '</b></div>' +
      (p.college ? '<div><span>College listed by the club</span><b>' + esc(p.college) + '</b></div>' : '<div class="empty"><span>College</span><b>Not listed</b></div>') + '</div>' +
      '<h3 style="margin:28px 0 10px">Recruiting details</h3><div class="kv"><div class="empty"><span>Grad year</span><b>Added by the family</b></div><div class="empty"><span>Positions</span><b>Added by the family</b></div><div class="empty"><span>Bats / throws</span><b>Added by the family</b></div><div class="empty"><span>Measurables</span><b>Added by the coach</b></div></div>' +
      '<p class="note" style="margin-top:10px">The club publishes name and number only, so that is all this page shows. <a href="player.html?id=sample">See a filled in sample profile.</a></p>' +
      '<div class="btns" style="margin-top:18px"><a class="btn" href="contact.html#coach">Coaches: ask the club about ' + esc(p.name.split(' ')[0]) + '</a><a class="btn btn--ghost" href="team.html?id=' + t.id + '">Team page</a></div></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap"><div class="sec__head"><h2>Teammates</h2></div><div class="pgrid">' + mates.map(function (m) { return pcard(m); }).join('') + '</div></div></section>';
  };

  P.commits = function () {
    var col = PLAYERS.filter(function (p) { return p.college; });
    return ph('Next level', 'College bound', 'The club lists a college beside these ' + col.length + ' players on its 18U rosters.') +
      '<section class="sec"><div class="wrap"><div class="pgrid">' + col.map(function (p) { return pcard(p); }).join('') + '</div>' +
      '<p class="note" style="margin-top:22px">Colleges are copied exactly as the club prints them next to each name. Initials stand in until the club clears a photo for each player.</p></div></section>' +
      '<section class="sec sec--white"><div class="wrap split"><div>' + kick('Alumni') + '<h2>Where are they now</h2></div><div><p>The club\'s site does not carry an alumni list yet. This section is ready for one: a photo, name, college and class for every Aftershock player who went on to play.</p><p>The mission says it plainly: ' + '&ldquo;While not every one of our athletes will go on to play high school, college or beyond we will empower them with skills in teamwork, overcoming adversity, a work ethic, accountability, grace under pressure, and how to cope with loss.&rdquo;</p><a class="btn" href="players.html">Players board</a></div></div></section>';
  };

  P.schedule = function () {
    var yrs = [2025, 2024, 2023];
    return ph('Schedule and results', 'Schedule', 'Where Aftershock teams play, and how they have finished.') +
      '<section class="sec"><div class="wrap"><div class="sec__head">' + kick('Coming up') + '<h2>2027 schedule ' + smp('Sample') + '</h2><p>The club does not post schedules on its site, so these six weekends are made up to show the page. Real events would list fields, game times and results.</p></div>' +
      '<ul class="rows">' + D.sampleSchedule.map(function (s) { var e = dt(s[1]); return '<li>' + tile(s[0]) + '<div><h4>' + esc(s[2]) + '</h4><p>Through ' + MON[e.getMonth()] + ' ' + e.getDate() + ' &middot; ' + esc(s[3]) + ' &middot; ' + esc(s[4]) + ' &middot; Sample</p></div></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec sec--dark"><div class="wrap"><div class="sec__head">' + kick('Results') + '<h2>Recent finishes</h2><p>From the club\'s own honors list. Results shown are highlights: titles and top finishes.</p></div>' +
      yrs.map(function (y) { return '<h3 style="color:#c8f830;margin:26px 0 2px;font-size:44px">' + y + '</h3><ul class="hon">' + D.honors.filter(function (h) { return h[0] === y; }).map(honItem).join('') + '</ul>'; }).join('') +
      '<a class="btn btn--volt" style="margin-top:24px" href="about.html#honors">Back to 2020</a></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head">' + kick('Circuits') + '<h2>Where we compete</h2><p>' + esc(C.apart[2][1]) + '</p></div><ul class="chips">' + D.circuits.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div></section>';
  };

  P.tryouts = function () {
    return ph('2026/2027 season', 'Tryouts', 'Four tryout nights were posted for the 2026/2027 season. Private tryouts may be available for each team and age.') +
      '<section class="sec"><div class="wrap split"><div><div class="sec__head">' + kick('Posted dates') + '<h2>July tryouts</h2><p>As posted on the club\'s registration page. These dates have passed.</p></div>' +
      '<ul class="rows">' + D.tryouts.map(function (t) { var f = field(t[2]); return '<li>' + tile(t[0]) + '<div><h4>' + esc(t[3]) + '</h4><p>' + esc(t[1]) + ' &middot; <a href="fields.html#' + f.id + '">' + esc(f.name) + '</a></p></div></li>'; }).join('') + '</ul>' +
      '<p class="note" style="margin-top:16px">' + esc(D.tryoutNote) + '</p></div>' +
      '<div><div class="card card--volt"><h3>What to bring</h3><p>' + smp('Sample text') + ' Glove, bat, helmet, cleats and water. Catchers bring their gear. Come 15 minutes early to check in.</p></div>' +
      '<div class="card" style="margin-top:14px"><h3>Three fields</h3><p>Belvidere North High School, Davis Junction Softball Fields and Riverdahl School Fields.</p><a class="btn btn--ghost btn--sm" href="fields.html">Addresses and maps</a></div></div></div></section>' +
      '<section class="sec sec--dark" id="signup"><div class="wrap split"><div>' + kick('Sign up') + '<h2>Ask for a tryout</h2><p style="color:#cfd3c4;margin-top:14px">Pick an age group, tell us about your player, and a club representative gets back to you.</p></div>' +
      '<div><form class="form sample-form" novalidate>' +
      '<div class="form__step"><b>1</b>Age group</div><div class="seg" role="radiogroup" aria-label="Age group">' + ['8U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="t_age" value="' + a + '"' + (i === 3 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="form__step"><b>2</b>Player</div><div class="two"><label>First name<input name="pf" autocomplete="off" required></label><label>Last name<input name="pl" autocomplete="off" required></label></div>' +
      '<div class="two"><label>Birth year<input name="by" inputmode="numeric" placeholder="2013"></label><label>Positions<input name="pos" placeholder="P, SS"></label></div>' +
      '<label>Current or last team<input name="lt"></label>' +
      '<div class="form__step"><b>3</b>Parent or guardian</div><label>Name<input name="pn" required></label><div class="two"><label>Email<input type="email" name="pe" required></label><label>Phone<input type="tel" name="pp"></label></div>' +
      '<div class="seg"><label><input type="checkbox" name="priv"><span>I would like a private tryout</span></label></div>' +
      '<button class="btn btn--volt" type="submit">Send tryout request</button></form>' +
      doneBox('Request ready', 'On the live site this would go to the club and you would get a confirmation email.') + '</div></div></section>';
  };

  P.register = function () {
    var fees = [['8U to 10U', 600], ['11U to 14U', 850], ['15U to 18U', 1050]];
    var adds = [['Uniform package', 180], ['Winter training block', 120], ['Fan gear bundle', 45]];
    return ph('2026/2027 season', 'Register', 'A sample of online registration: pick the age group, add what you need, see the total. No card details are taken on this page.') +
      '<section class="sec sec--dark"><div class="wrap split"><div>' + kick('How it works') + '<h2>Three steps</h2><ul class="rows" style="margin-top:10px"><li><div><h4>Pick an age group</h4><p>The fee updates as you go.</p></div></li><li><div><h4>Add extras</h4><p>Uniforms, training, fan gear.</p></div></li><li><div><h4>Player and parent details</h4><p>The club follows up with payment options.</p></div></li></ul><p class="note" style="margin-top:14px">Every fee on this page is a sample. The club does not post its fees.</p></div>' +
      '<div><form class="form sample-form" id="regForm" novalidate>' +
      '<div class="form__step"><b>1</b>Age group ' + smp('Sample fees') + '</div><div class="seg" role="radiogroup" aria-label="Age group">' + fees.map(function (f, i) { return '<label><input type="radio" name="r_age" value="' + f[1] + '"' + (i === 1 ? ' checked' : '') + '><span>' + f[0] + ' &middot; $' + f[1].toLocaleString() + '</span></label>'; }).join('') + '</div>' +
      '<div class="form__step"><b>2</b>Extras ' + smp('Sample') + '</div><div class="seg">' + adds.map(function (a) { return '<label><input type="checkbox" name="r_add" value="' + a[1] + '"><span>' + a[0] + ' &middot; $' + a[1] + '</span></label>'; }).join('') + '</div>' +
      '<div class="total"><span>Season total ' + smp() + '</span><b id="regTotal">$850</b></div>' +
      '<div class="form__step"><b>3</b>Player and parent</div><div class="two"><label>Player first name<input name="pf" required></label><label>Player last name<input name="pl" required></label></div>' +
      '<div class="two"><label>Birth date<input type="date" name="bd"></label><label>Jersey size<select name="js"><option>Youth M</option><option>Youth L</option><option>Adult S</option><option>Adult M</option><option>Adult L</option></select></label></div>' +
      '<label>Parent or guardian<input name="pn" required></label><div class="two"><label>Email<input type="email" name="pe" required></label><label>Phone<input type="tel" name="pp"></label></div>' +
      '<label>Anything the coach should know<textarea name="nt"></textarea></label>' +
      '<button class="btn btn--volt" type="submit">Finish registration</button><p class="note">No payment is taken here. On a live site this step can hand off to the club\'s payment provider.</p></form>' +
      doneBox('Registration ready', 'On the live site the club would get this registration and you would get a receipt by email.') + '</div></div></section>';
  };

  P.coaches = function () {
    var ts = D.teams.filter(function (t) { return t.coaches; });
    return ph('Staff', 'Coaches', esc(C.apart[0][1])) +
      ts.map(function (t, i) { return '<section class="sec' + (i % 2 ? ' sec--white' : '') + '"><div class="wrap"><div class="sec__head">' + kick(t.age) + '<h2>' + esc(t.name) + '</h2></div><div class="sgrid">' + t.coaches.map(function (c) { return staffCard(c[0], c[1], c[2]); }).join('') + '</div><a class="btn btn--ghost btn--sm" style="margin-top:18px" href="team.html?id=' + t.id + '">Team page</a></div></section>'; }).join('') +
      '<section class="sec sec--dark" id="board"><div class="wrap"><div class="sec__head">' + kick('Leadership') + '<h2>Board of directors</h2><p>The board can be reached by email at <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div><div class="sgrid">' + D.board.map(function (b) { return staffCard(b[0], b[1], b[3], b[2]); }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><p class="note">Coaches for 16U Delmore, 15U Sanders and the 8U to 14U teams appear here as soon as the club publishes current staff for them. A photo is shown only where the club\'s own page puts that photo with that name.</p></div></section>';
  };

  P.about = function () {
    var years = [], by = {};
    D.honors.forEach(function (h) { if (!by[h[0]]) { by[h[0]] = []; years.push(h[0]); } by[h[0]].push(h); });
    return ph('About the club', 'Aftershock family', esc(C.lead) + ' ' + esc(C.pride)) +
      '<section class="sec"><div class="wrap split"><div>' + kick('Our mission') + '<p class="quote">Life skills through the game of <em>softball.</em></p></div><div><p style="font-size:18.5px">' + esc(C.mission) + '</p></div></div></section>' +
      '<section class="sec sec--white"><div class="wrap"><div class="sec__head">' + kick('What sets us apart') + '<h2>Three commitments</h2></div><div class="grid3">' + C.apart.map(function (a) { return '<div class="card card--volt"><h3>' + a[0] + '</h3><p>' + esc(a[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div style="margin-top:30px">' + pic('img/photos/lineup-2024.webp', '1600/670', 'Aftershock players lined up in club blue, October 2024', 'img/photos/lineup-2024.webp', '16U Winters, October 2024. Club photo.') + '<p class="cap">16U Winters, October 2024. Club photo.</p></div></div></section>' +
      '<section class="sec" id="honors"><div class="wrap"><div class="sec__head">' + kick('Success on the field') + '<h2>' + D.honors.length + ' finishes since 2020</h2><p>' + titles().length + ' titles, including eight state championships and a national championship. The list is the club\'s own; team tags are written the way the club writes them.</p></div>' +
      years.map(function (y) { return '<div class="yr">' + y + '<small>' + by[y].length + ' listed</small></div><ul class="hon">' + by[y].map(honItem).join('') + '</ul>'; }).join('') + '</div></section>' +
      '<section class="sec sec--dark"><div class="wrap split"><div>' + kick('Success off the field') + '<h2>More than softball</h2><p style="color:#cfd3c4;margin-top:14px">The club lists these next to its tournament titles.</p></div><ul class="chips">' + C.offField.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec"><div class="wrap split"><div><h3 style="margin-bottom:12px">Where our teams play</h3><ul class="chips">' + D.circuits.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div><div><h3 style="margin-bottom:12px">Sponsors</h3><ul class="chips">' + D.sponsors.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div></div></section>';
  };

  P.fields = function () {
    return ph('Where we play', 'Fields', 'The three fields the club used for its 2026/2027 tryouts.') +
      '<section class="sec"><div class="wrap"><div class="grid3">' + D.fields.map(function (f) {
        var uses = D.tryouts.filter(function (t) { return t[2] === f.id; });
        return '<div class="card card--volt" id="' + f.id + '"><h3>' + esc(f.name) + '</h3>' + (f.sub ? '<p style="font-weight:700;margin-bottom:6px">' + esc(f.sub) + '</p>' : '') + '<p>' + esc(f.addr) + '<br>' + esc(f.city) + '</p><p class="note">Tryouts: ' + uses.map(function (u) { var d = dt(u[0]); return MON[d.getMonth()] + ' ' + d.getDate() + ' (' + u[3] + ')'; }).join(', ') + '</p><a class="btn btn--ghost btn--sm" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.name + ' ' + f.addr + ' ' + f.city) + '" target="_blank" rel="noopener">Open in Maps</a></div>';
      }).join('') + '</div><p class="note" style="margin-top:22px">Practice fields by team can be added here, each with an address and a map link.</p></div></section>';
  };

  P.photos = function () {
    var withP = PLAYERS.filter(function (p) { return p.photo; });
    return ph('Gallery', 'Photos', 'Team pictures and 16U media day portraits from the club\'s own site. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="gal">' +
      D.gallery.map(function (g) { return '<div class="wide">' + pic('img/photos/' + g[0] + '.webp', g[1] + '/' + g[2], g[3], 'img/photos/' + g[0] + '.webp', g[3]) + '<p class="cap">' + esc(g[3]) + '</p></div>'; }).join('') +
      withP.map(function (p) { return '<div>' + pic('img/players/' + p.photo + '.webp', '4/5', p.name + ', ' + p.team.name, 'img/players/' + p.photo + '-full.webp', p.name + ', ' + p.team.name + '. Club media day photo.') + '</div>'; }).join('') +
      '</div><p class="note" style="margin-top:22px">Individual photos are shown for 16U and 18U players only, and only the ones the club posts itself.</p></div></section>';
  };

  P.news = function () {
    return ph('News', 'Club news', 'Written for this sample from facts on the club\'s own pages.') +
      '<section class="sec"><div class="wrap"><div class="news">' + D.news.map(function (n) { return '<article class="card" id="' + n.id + '"><span class="tag">' + n.tag + '</span><h3>' + esc(n.title) + '</h3>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<a class="btn btn--ghost btn--sm" href="' + n.link[0] + '">' + n.link[1] + '</a></article>'; }).join('') + '</div></div></section>';
  };

  P.contact = function () {
    return ph('Get in touch', 'Contact', 'The fastest way to reach the club is the board email.') +
      '<section class="sec"><div class="wrap split"><div>' +
      '<div class="card card--volt"><h3>Board of directors</h3><p><a href="mailto:' + C.email + '">' + C.email + '</a></p><a class="btn btn--ghost btn--sm" href="coaches.html#board">Meet the board</a></div>' +
      '<div class="card" style="margin-top:14px"><h3>Mail</h3><p>' + C.mail.join('<br>') + '</p></div>' +
      '<div class="card" style="margin-top:14px"><h3>Follow</h3><div class="btns"><a class="btn btn--sm" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn btn--sm" href="' + C.x + '" target="_blank" rel="noopener">X</a><a class="btn btn--sm" href="' + C.youtube + '" target="_blank" rel="noopener">YouTube</a></div><p class="note" style="margin-top:12px">Official club site: <a href="' + C.official + '" target="_blank" rel="noopener">midwestaftershock.com</a></p></div></div>' +
      '<div><h2 style="margin-bottom:16px">Send a message</h2><form class="form sample-form" novalidate><label>Your name<input name="n" required></label><label>Your email<input type="email" name="e" required></label><label>Subject<input name="s"></label><label>Your message<textarea name="m" required></textarea></label><button class="btn" type="submit">Send</button></form>' +
      doneBox('Message ready', 'On the live site this would go to the board.') + '</div></div></section>' +
      '<section class="sec sec--dark" id="coach"><div class="wrap split"><div>' + kick('College coaches') + '<h2>Ask about a player</h2><p style="color:#cfd3c4;margin-top:14px">Player contact details are never shown on this site. Send a note here and the club passes it to the right head coach.</p></div>' +
      '<div><form class="form sample-form" novalidate><div class="two"><label>Your name<input name="n" required></label><label>College<input name="c" required></label></div><label>Email<input type="email" name="e" required></label><label>Player or team<input name="p" placeholder="Name or team"></label><label>Message<textarea name="m"></textarea></label><button class="btn btn--volt" type="submit">Send to the club</button></form>' +
      doneBox('Note ready', 'On the live site this would go to the club, which passes it to the head coach.') + '</div></div></section>';
  };

  app.innerHTML = header() + '<main>' + (P[page] ? P[page]() : P.home()) + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-label="Photo"><button type="button" id="lbClose">Close</button><img alt="" id="lbImg"><p id="lbCap"></p></div>';
  var tt = { team: (team(qs('id')) || {}).name, player: ((PLAYERS.filter(function (x) { return x.id === qs('id'); })[0]) || {}).name };
  if (tt[page]) document.title = tt[page] + ' | Midwest Aftershock Softball';

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', String(o)); mb.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; });

  /* sample forms: nothing is sent anywhere */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null; Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (i) { if (!i.value.trim() && !bad) bad = i; });
      if (bad) { bad.focus(); bad.style.borderColor = '#e2503a'; return; }
      var d = f.parentNode.querySelector('.done'); f.hidden = true; f.style.display = 'none'; d.hidden = false; d.focus();
    });
  });
  var rf = document.getElementById('regForm');
  if (rf) {
    var upd = function () { var t = 0; Array.prototype.forEach.call(rf.querySelectorAll('[name=r_age]:checked,[name=r_add]:checked'), function (i) { t += +i.value; }); document.getElementById('regTotal').textContent = '$' + t.toLocaleString(); };
    rf.addEventListener('change', upd); upd();
  }
  var pfl = document.getElementById('pfilter');
  if (pfl) pfl.addEventListener('change', function (e) { var v = e.target.value; Array.prototype.forEach.call(document.querySelectorAll('#pboard .pcard'), function (c) { c.style.display = (!v || c.getAttribute('data-team') === v) ? '' : 'none'; }); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  function openLb(el) { lbImg.src = el.getAttribute('data-full'); lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbClose').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) { var el = e.target.closest ? e.target.closest('[data-full]') : null; if (el) { e.preventDefault(); openLb(el); } else if (e.target === lb || e.target.id === 'lbClose') closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); } });
})();
