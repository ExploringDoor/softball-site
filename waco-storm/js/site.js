/* Waco Storm Baseball Club sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.STORM, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  function rain() { return '<div class="rain" aria-hidden="true"></div>'; }
  function kicker(t) { return '<p class="kick"><i aria-hidden="true"></i>' + t + '</p>'; }
  function src(id) { return D.src[id] || 'img/photos/' + id; }
  function pic(id, ratio, cls, pos, zoom) {
    var d = D.dims[id], r = ratio || (d[0] + '/' + d[1]);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '"' + (zoom ? ' data-full="' + src(id) + '.webp" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src(id) + (zoom || cls === 'pic--big' ? (zoom ? '-s' : '') : '-s') + '.webp" alt="' + esc(D.alt[id] || 'Waco Storm baseball') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function big(id, ratio, pos) { var d = D.dims[id]; return '<div class="pic" style="aspect-ratio:' + (ratio || d[0] + '/' + d[1]) + '"><img src="' + src(id) + '.webp" alt="' + esc(D.alt[id]) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function face(st, cls) {
    var f = st.teaches ? st.photo : st.id;
    return f ? '<div class="face ' + (cls || '') + '"><img src="img/coaches/' + f + '.webp" alt="' + esc(st.name) + '" loading="lazy"></div>' : '<div class="face face--init ' + (cls || '') + '" aria-hidden="true"><span>' + initials(st.name) + '</span></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.hs ? 'High School ' + t.name : t.age + ' ' + t.name; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p) { return '<div class="shead">' + (k ? kicker(k) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="fnote">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, lines) { return '<div class="done" role="status" tabindex="-1"><img src="img/logo-circle.png" alt="" width="64" height="64"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__s">This is a sample site. Nothing was sent, saved or charged.</p></div>'; }
  function showDone(form, html) { var box = document.createElement('div'); box.innerHTML = html; form.replaceWith(box.firstChild); var d = document.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['high-school.html', 'High School'], ['training.html', 'Training'], ['coaches.html', 'Coaches'], ['schedule.html', 'Schedule']];
  var MORE = [['players.html', 'Players board'], ['alumni.html', 'College players'], ['about.html', 'About the Storm'], ['foundation.html', 'Storm Foundation'], ['photos.html', 'Photos'], ['news.html', 'News'], ['faq.html', 'Questions'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Waco Storm Baseball Club home"><img src="img/logo-ws-white.png" alt="" width="800" height="920"><span><b>Waco Storm</b><i>Baseball Club</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sky hd__cta" href="tryouts.html">Try out</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="index.html">Home</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Coach Brewer: <a href="' + tel(C.contacts[0].phone) + '">' + C.contacts[0].phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return rain() + '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo-ws-white.png" alt="Waco Storm" width="800" height="920" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach">' + C.address + ' &middot; <a href="' + tel(C.contacts[0].phone) + '">' + C.contacts[0].phone + '</a> &middot; <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> &middot; <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></p>' +
      '<p class="ft__note">Sample site built for Waco Storm Baseball Club by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function ph(title, sub, crumb, photo, pos) {
    return '<section class="ph' + (photo ? ' ph--pic' : '') + '"><div class="wrap ph__in"><div class="ph__txt">' + kicker(crumb || 'Waco Storm Baseball Club') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' +
      (photo ? '<div class="ph__pic">' + big(photo, '3/2', pos).replace(' loading="lazy"', '') + '</div>' : '') + '</div></section>' + rain();
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><img src="img/logo-badge.png" alt="Waco Storm Baseball" width="698" height="800" loading="lazy"><div><h2>Come be a part of the Storm family</h2><p>All players are required to try out to make a Waco Storm team.</p><div class="btns"><a class="btn btn--navy" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="contact.html">Contact the club</a></div></div></div></section>';
  }

  /* the whole 2026 champions photo, never cropped */
  function champs(cls) {
    return sec('champs ' + cls, head('2026 champions', 'Five Tool Baseball Champions') + pic('champs26', null, '', '', true).replace('-s.webp', '.webp') + '<p class="src">The Storm high school team with the Five Tool Baseball Champions 2026 banner. Photo from the club\'s Facebook page.</p>');
  }
  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var T = D.tryouts, ages = [];
    D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    return '<section class="hero"><picture><source media="(min-width:760px)" srcset="img/photos/p01.webp"><img src="img/photos/p02.webp" alt="Storm high school players throwing before a game" width="1067" height="1600" fetchpriority="high"></picture>' +
      '<div class="hero__shade"></div><div class="wrap hero__in"><p class="hero__k">Select baseball in Waco, Texas since 2004</p><h1>Where the best<br>players play</h1><p class="hero__sub">8U to 18U. The leading high school and collegiate development program in Central Texas.</p>' +
      '<div class="btns"><a class="btn btn--sky" href="tryouts.html">' + T.season + ' tryouts</a><a class="btn btn--ghost" href="teams.html">Teams</a></div></div></section>' +
      '<section class="proof"><div class="wrap proof__in">' + C.proof.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div></section>' + rain() +

      champs('sec--navy') +

      sec('sec--paper', '<div class="try"><div class="try__l">' + kicker(T.season + ' tryouts') + '<h2>High school tryouts</h2><p class="try__date">' + T.hs.label + '</p>' +
        '<ul class="blocks"><li><b>' + T.hs.time + '</b><span>High school players</span></li></ul>' +
        '<p class="try__where"><a href="' + T.hs.map + '" target="_blank" rel="noopener">' + T.hs.place + ', ' + T.hs.addr + '</a></p><p>All players must preregister before the tryout.</p>' +
        '<div class="btns"><a class="btn btn--navy" href="tryouts.html#signup">Register to try out</a><a class="btn btn--line" href="tryouts.html">Tryout details</a></div>' +
        '<p class="src">Date, time and place from the club\'s Facebook page. 8U to 14U tryouts were ' + T.youth.held + '.</p></div>' +
        '<div class="try__r">' + pic('p15', '4/3', '', '50% 60%') + '</div></div>') +

      sec('', head('Our teams', 'Find your team', 'Storm teams play at AA, AAA and Majors levels, with a high school program through 18U.') +
        '<div class="find"><div>' + big('p10', '16/9', '50% 40%') + '</div><div><div class="ages">' + D.teams.map(function (t) { return '<a class="age" href="team.html?id=' + t.id + '"><b>' + t.age + '</b><span>' + esc(t.hs ? 'High school' : t.name) + '</span></a>'; }).join('') + '</div>' +
        '<p class="more"><a href="teams.html">All teams and rosters</a></p></div></div>') +

      '<section class="sec sec--navy"><div class="wrap founder"><div class="founder__pic">' + face(D.staff[0], 'face--xl') + '</div><div>' + kicker('From the founder') + '<blockquote>Whether he is just starting select baseball or is a seasoned player, we have a place for him. Our mission is to support players at all levels with a strong, team first environment.</blockquote><p class="founder__by"><b>Billy Brewer</b> Retired MLB pitcher. Founder, Waco Storm Baseball Club. Lead college and MLB recruiting contact.</p><div class="btns"><a class="btn btn--sky" href="coaches.html">Meet the coaches</a><a class="btn btn--ghost" href="about.html">Why we exist</a></div></div></div></section>' +

      sec('', '<div class="split"><div>' + big('p08', '3/2') + '</div><div>' + kicker('High school program') + '<h2>Ready for varsity. Ready for the next level.</h2><p>The High School teams compete in tournaments and showcases through PG, VTool, PBR and Texas Premier to make sure our players get maximum exposure. Over 400 Central Texas players have reached their collegiate and professional baseball goals since 2004.</p><ol class="steps steps--mini">' + D.steps.map(function (s) { return '<li><b>' + s[0] + '</b></li>'; }).join('') + '</ol><div class="btns"><a class="btn btn--navy" href="high-school.html">The college development program</a><a class="btn btn--line" href="players.html">Players board</a></div></div></div>') +

      sec('sec--paper', '<div class="split split--rev"><div>' + big('p21', '3/2') + '</div><div>' + kicker('Training') + '<h2>Private lessons with approved instructors</h2><p>The Waco Storm has a fanatical dedication to training. Seven approved instructors teach proper MLB mechanics and fundamentals: pitching, hitting, catching, infield, and speed and agility.</p>' +
        '<div class="mini-faces">' + D.instructors.slice(0, 4).map(function (i) { return face(i, 'face--sm'); }).join('') + '<span>and 3 more</span></div>' +
        '<div class="btns"><a class="btn btn--navy" href="training.html">Book a lesson</a></div></div></div>') +

      sec('', head('Photos', 'Storm baseball, up close') + '<div class="strip">' + ['p05', 'p07', 'p09', 'p13', 'p03', 'p18'].map(function (p) { return pic(p, '3/2', '', '', true); }).join('') + '</div><p class="more"><a href="photos.html">All photos</a></p>') +

      sec('sec--paper', head('News', 'Around the Storm') + '<div class="news">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') +
      cta();
  };
  function newsCard(n) { return '<a class="ncard" href="news.html#' + n.id + '">' + pic(n.photo, '3/2', '', n.photo === 'p33' ? '50% 20%' : '') + '<div><p class="ncard__d">' + n.date + (n.real ? '' : ' ' + smp()) + '</p><h3>' + n.title + '</h3></div></a>'; }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    var youth = D.teams.filter(function (t) { return !t.hs; }), hs = team('high-school');
    return ph('Teams', 'Eleven youth teams from 8U to 14U are listed by the club, plus the high school program.', 'Storm Nation', 'p04', '50% 30%') +
      sec('', head('Youth', '8U to 14U') + '<div class="tgrid">' + youth.map(function (t) {
        return '<a class="tcard" href="team.html?id=' + t.id + '"><div class="tcard__age">' + t.age + '</div><div class="tcard__b"><h3>' + esc(t.name) + '</h3><p>' + [t.level, t.coach ? 'Coach ' + t.coach : '', t.players.length + ' players'].filter(Boolean).join(' &middot; ') + '</p></div><span class="tcard__go" aria-hidden="true">Roster</span></a>';
      }).join('') + '</div><p class="src">Teams and rosters as listed on the club\'s own Teams page.</p>') +
      sec('sec--navy', '<div class="split"><div>' + big('p01', '3/2') + '</div><div>' + kicker('High school') + '<h2>15U to 18U</h2><p>The high school summer season starts roughly the 3rd week of May and runs through July, with a fall season after. Head coach: Billy Brewer.</p><div class="btns"><a class="btn btn--sky" href="team.html?id=high-school">' + tname(hs) + ' roster</a><a class="btn btn--ghost" href="high-school.html">Program details</a></div></div></div>') +
      sec('sec--paper', head('How teams are built', 'Storm players') + '<p class="lede">Players are selected from numerous areas in Central Texas and meet the following criteria.</p><ul class="traits">' + D.traits.map(function (t) { return '<li><b>' + t[0] + '</b><span>' + t[1] + '</span></li>'; }).join('') + '</ul>' +
        '<div class="two"><div><h3>State / National teams</h3><p>Players who would like to play on the State / National team are selected based on complete skill level and baseball IQ. We look for the top 1% of players from Central Texas willing to train at a high level and compete at the highest levels in the State and Country.</p></div><div><h3>Majors / AAA / AA teams</h3><p>Storm teams play between 8 and 10 tournaments in the Spring Season depending on team level. All teams have multiple weekly practices that focus on skilled position work, hitting, pitching and overall baseball IQ in game time scenarios.</p></div></div>') + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], i = D.teams.indexOf(t), prev = D.teams[i - 1], next = D.teams[i + 1], body;
    document.title = 'Waco Storm ' + tname(t) + ' | Waco Storm Baseball Club';
    if (t.hs) {
      body = '<div class="tbl-w"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Class</th><th>Pos</th></tr></thead><tbody>' + D.hs.map(function (p) { return '<tr><td class="num">' + p[0] + '</td><td><a href="player.html?id=' + slug(p[1]) + '">' + esc(p[1]) + '</a></td><td>' + p[2] + '</td><td>' + p[3] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="src">2026 summer roster as listed on the team\'s public Five Tool page. Tap a player for his recruiting page.</p>';
    } else {
      body = '<ol class="names">' + t.players.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol><p class="src">Roster as listed on the club\'s own Teams page. Players 14U and under are shown by first name and last initial on this sample.</p>';
    }
    return ph(esc(tname(t)), [t.level, t.coach ? 'Coach ' + t.coach : ''].filter(Boolean).join(' &middot; '), 'Teams', t.photo, t.photo === 'p04' ? '50% 30%' : '') +
      sec('', '<div class="team"><div class="team__main">' + head('Roster', (t.hs ? D.hs.length : t.players.length) + ' players') + body + '</div>' +
        '<aside class="team__side"><div class="card"><h3>Season</h3><p>' + (t.hs ? 'Summer season starts roughly the 3rd week of May and runs through July. Tournaments and showcases through PG, VTool, PBR and Texas Premier.' : 'Spring starts the Tuesday after Valentines Day and runs until mid June. Fall runs September through October.') + '</p><a class="tlink" href="schedule.html">Schedule and results</a></div>' +
        '<div class="card"><h3>Practice</h3><p>2 to 3 practices a week, with individual offensive and defensive instruction.</p><a class="tlink" href="training.html">Private lessons</a></div>' +
        '<div class="card card--sky"><h3>Want a spot?</h3><p>All players are required to try out to make a Waco Storm team.</p><a class="btn btn--navy" href="tryouts.html#signup">Tryout sign up</a></div></aside></div>' +
        '<nav class="pager">' + (prev ? '<a href="team.html?id=' + prev.id + '"><i>Previous</i>' + esc(tname(prev)) + '</a>' : '<span></span>') + (next ? '<a class="pager__n" href="team.html?id=' + next.id + '"><i>Next</i>' + esc(tname(next)) + '</a>' : '<a class="pager__n" href="teams.html"><i>Back to</i>All teams</a>') + '</nav>');
  };

  /* ---------- PLAYERS ---------- */
  P.players = function () {
    var classes = [];
    D.hs.forEach(function (p) { if (classes.indexOf(p[2]) < 0) classes.push(p[2]); }); classes.sort();
    return ph('Players board', 'For college coaches. The Storm high school group, by graduating class.', 'High school program', 'p19') +
      sec('', '<div class="filters" role="group" aria-label="Filter by class"><button class="chip is-on" data-cls="">All</button>' + classes.map(function (c) { return '<button class="chip" data-cls="' + c + '">Class of ' + c + '</button>'; }).join('') + '</div>' +
        '<div class="pgrid" id="pgrid">' + D.hs.map(function (p) { return '<a class="pcard" data-cls="' + p[2] + '" href="player.html?id=' + slug(p[1]) + '"><span class="pcard__n">' + p[0] + '</span><div><h3>' + esc(p[1]) + '</h3><p>' + p[3] + ' &middot; Class of ' + p[2] + '</p></div></a>'; }).join('') + '</div>' +
        '<p class="src">Names, numbers, classes and positions as listed on the team\'s public Five Tool page (2026 summer). No photos are attached to player names on this sample.</p>' +
        '<div class="note"><h3>What a full recruiting page looks like</h3><p>Each player page can hold measurables, video links, a schedule and a coach contact. We built one with made up numbers so you can see it.</p><a class="btn btn--navy" href="player.html?id=sample">Open the Sample Player</a></div>') +
      sec('sec--paper', '<div class="split"><div>' + kicker('College coaches') + '<h2>Talk to Coach Brewer</h2><p>For direct communication regarding the high school program and collegiate guidance, contact Coach Brewer directly.</p><div class="btns"><a class="btn btn--navy" href="' + tel(C.contacts[0].phone) + '">' + C.contacts[0].phone + '</a><a class="btn btn--line" href="alumni.html">Storm players in college</a></div></div><div>' + big('p07', '3/2') + '</div></div>');
  };
  P.player = function () {
    var id = qs('id') || 'sample', p = D.hs.filter(function (x) { return slug(x[1]) === id; })[0], S = !p;
    if (S) p = [0, 'Sample Player', 2028, 'RHP / SS'];
    document.title = p[1] + ' | Waco Storm Baseball Club';
    var meas = [['Height', '6\'1"'], ['Bats / Throws', 'R / R'], ['Fastball', '86 mph'], ['60 yard', '6.9 sec'], ['Exit velocity', '91 mph'], ['Pop time', 'n/a']];
    return '<section class="ph ph--player"><div class="wrap pl"><div class="pl__num" aria-hidden="true">' + (S ? '00' : p[0]) + '</div><div>' + kicker(S ? 'Sample recruiting page' : 'Class of ' + p[2]) + '<h1>' + esc(p[1]) + '</h1><p class="ph__sub">' + p[3] + ' &middot; Class of ' + p[2] + ' &middot; Waco Storm 2027 / 2028</p>' + (S ? '<p class="pl__s">' + smp('Sample: this player is made up to show the page. Every number below is invented.') + '</p>' : '') + '</div></div></section>' + rain() +
      sec('', '<div class="team"><div class="team__main">' +
        (S ? head('', 'Measurables') + '<dl class="meas">' + meas.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl><p class="src">' + smp() + ' Made up numbers.</p>' +
          head('', 'Coach\'s note') + '<p class="lede">A short note from the Storm staff goes here: what kind of teammate he is, how he competes, and what level he projects to. ' + smp() + '</p>' +
          head('', 'Video') + '<div class="vids"><div class="vid"><b>Bullpen, side view</b><span>Link to the family\'s own video</span></div><div class="vid"><b>Game at bats</b><span>Link to the family\'s own video</span></div></div><p class="src">' + smp() + ' Links open the family\'s own video page. Nothing plays on this site.</p>'
          : head('', 'Player details') + '<dl class="meas"><div><dt>Number</dt><dd>' + p[0] + '</dd></div><div><dt>Position</dt><dd>' + p[3] + '</dd></div><div><dt>Class</dt><dd>' + p[2] + '</dd></div><div><dt>Team</dt><dd>Storm HS</dd></div></dl><p class="src">As listed on the team\'s public Five Tool page.</p>' +
          '<div class="note"><h3>Ready for the rest</h3><p>Measurables, video links and a coach\'s note are added by the club and the player\'s family. See a filled in example.</p><a class="btn btn--navy" href="player.html?id=sample">Open the Sample Player</a></div>') +
        '</div><aside class="team__side"><div class="card card--sky"><h3>College coaches</h3><p>For direct communication regarding the high school program and collegiate guidance, contact Coach Brewer directly.</p><a class="btn btn--navy" href="' + tel(C.contacts[0].phone) + '">' + C.contacts[0].phone + '</a></div><div class="card"><h3>Where to see him</h3><p>Storm high school teams play PG, VTool, PBR and Texas Premier tournaments and showcases.</p><a class="tlink" href="schedule.html">Schedule and results</a></div></aside></div>' +
        '<nav class="pager"><a href="players.html"><i>Back to</i>Players board</a><a class="pager__n" href="team.html?id=high-school"><i>Team</i>High school roster</a></nav>');
  };

  /* ---------- ALUMNI ---------- */
  P.alumni = function () {
    return ph('Storm players in college', 'Over 400 Storm players have gone on to play college and professional baseball since 2004. Here are some recent ones.', 'College and pro', 'p14') +
      '<section class="proof proof--3"><div class="wrap proof__in"><div><b>400+</b><span>Collegiate athletes</span></div><div><b>30+</b><span>Pro players</span></div><div><b>2004</b><span>First Storm season</span></div></div></section>' +
      sec('', head('Recent classes', 'Moving on') + '<div class="agrid">' + D.alumni.map(function (a) { return '<div class="acard"><div class="acard__i" aria-hidden="true">' + initials(a.name) + '</div><div><h3>' + esc(a.name) + '</h3><p class="acard__c">' + esc(a.college) + '</p><p class="acard__m">' + a.pos + ' &middot; Class of ' + a.cls + '</p></div></div>'; }).join('') + '</div>' +
        '<p class="src">Colleges as listed on public Five Tool rosters for Storm teams. This is a short list, not the full 400. The club can add every name and a photo for each.</p>') +
      sec('sec--navy', '<div class="founder"><div class="founder__pic">' + face(D.staff[0], 'face--xl') + '</div><div>' + kicker('It starts at the top') + '<h2>Founded by a big league pitcher</h2><p>Billy Brewer pitched in the major leagues for the Kansas City Royals, New York Yankees and Philadelphia Phillies. He founded the Storm in 2004 and is the lead college and MLB recruiting contact for every Storm player.</p><div class="btns"><a class="btn btn--sky" href="high-school.html">The college development program</a></div></div></div>') + cta();
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var years = [];
    D.results.forEach(function (r) { if (years.indexOf(r.y) < 0) years.push(r.y); });
    return ph('Schedule and results', 'Storm teams play Perfect Game, USSSA, NCS, VTool, Texas Premier and Small Town Select tournaments.', 'Spring 2027', 'p06') +
      sec('', head('Spring 2027', 'Schedule ' + smp('Sample schedule')) + '<p class="lede">The season window is the club\'s own: spring starts the Tuesday after Valentines Day and runs to mid June. The events below are made up to show how the page works.</p>' +
        '<div class="sched">' + D.schedule.map(function (s) {
          var d = dt(s.date), e = s.end ? dt(s.end) : null;
          return '<div class="srow"><div class="sdate"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + (e ? '<i> to ' + e.getDate() + '</i>' : '') + '</b><em>' + DAY[d.getDay()] + (e ? ' to ' + DAY[e.getDay()] : '') + '</em></div><div class="srow__b"><h3>' + s.what + '</h3><p>' + s.where + (s.who ? ' &middot; ' + s.who : '') + '</p></div>' + (s.sanction ? '<span class="tag">' + s.sanction + '</span>' : '<span class="tag tag--sky">Club</span>') + '</div>';
        }).join('') + '</div>') +
      sec('sec--paper', head('Results', 'High school highlights') + '<p class="lede">Real tournament lines for Storm high school teams. Results shown are highlights, not every event.</p>' +
        years.map(function (y) { return '<h3 class="yr">' + y + '</h3><div class="res">' + D.results.filter(function (r) { return r.y === y; }).map(function (r) { return '<div class="rrow"><b class="rrow__rec">' + r.rec + '</b><div><h4>' + esc(r.ev) + '</h4><p>' + r.div + ' &middot; ' + r.d + ', ' + r.y + '</p></div></div>'; }).join('') + '</div>'; }).join('') +
        '<p class="src">Records as listed on the teams\' public Five Tool pages.</p>') + cta();
  };

  /* ---------- TRYOUTS ---------- */
  P.tryouts = function () {
    var T = D.tryouts, ages = ['High school (15U to 18U)', '8U', '9U', '10U', '11U', '12U', '13U', '14U'];
    return ph(T.season + ' tryouts', 'All players are required to try out to make a Waco Storm team. All players must preregister before the tryout.', 'Join the Storm', 'p10') +
      sec('', '<div class="team"><div class="team__main">' + head('High school', T.hs.label) +
        '<ul class="blocks blocks--big"><li><b>' + T.hs.time + '</b><span>High school players</span></li></ul>' +
        '<p><a class="tlink" href="' + T.hs.map + '" target="_blank" rel="noopener">' + T.hs.place + ', ' + T.hs.addr + '</a></p>' +
        '<p class="src">Date, time and place from the club\'s Facebook page.</p>' +
        '<h3 class="sub">8U to 14U tryouts were ' + T.youth.held + '</h3><p>They were at the Storm Complex, ' + C.address + ', with a makeup date of ' + T.youth.makeup + '. As of December 20, the 12U team has 9 players and is looking for one or two more, and a 9U / 10U development team is forming. Sign up below or call the club.</p><p class="src">From the club\'s Facebook page.</p>' +
        '<h3 class="sub">How a youth tryout day runs</h3><ul class="blocks">' + T.blocks.map(function (b) { return '<li><b>' + b[1] + '</b><span>' + b[0] + '</span></li>'; }).join('') + '</ul>' +
        '<p class="src">Age blocks and times are from the club\'s June 28, 2025 tryout.</p>' +
        '<div class="two"><div><h3>State / National teams</h3><p>Players are selected based on complete skill level and baseball IQ. We look for the top 1% of players from Central Texas willing to train at a high level.</p></div><div><h3>Majors / AAA / AA teams</h3><p>The Waco Storm has filled teams of all skill sets since 2004. Teams play between 8 and 10 tournaments in the Spring Season depending on team level.</p></div></div>' +
        '</div><aside class="team__side"><div class="card"><h3>Where</h3><p><b>High school</b><br>' + T.hs.place + '<br>' + T.hs.addr + '</p><a class="tlink" href="' + T.hs.map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
        '<div class="card"><h3>Questions</h3>' + C.contacts.map(function (c) { return '<p><b>' + c.name + '</b><br>' + c.role + '<br><a href="' + tel(c.phone) + '">' + c.phone + '</a></p>'; }).join('') + '</div>' +
        '<div class="card card--sky"><h3>High school players</h3><p>For the high school program, contact Coach Brewer directly.</p><a class="tlink" href="high-school.html">High school program</a></div></aside></div>') +
      sec('sec--paper', '<div class="formwrap">' + head('Preregister', 'Tryout sign up') +
        '<form class="form" id="tryForm" novalidate><div class="frow">' + field('pf', 'Player first name', 'text', 'required autocomplete="off"') + field('pl', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="frow">' + select('age', 'Age group for ' + T.season, ages) + select('pos', 'Main position', ['Pitcher', 'Catcher', 'First base', 'Middle infield', 'Third base', 'Outfield', 'Utility']) + '</div>' +
        '<div class="slot" id="slot"></div>' +
        '<div class="frow">' + field('team', 'Current team (if any)', 'text', 'autocomplete="off"') + select('lvl', 'Level he played last season', ['Rec / league', 'AA', 'AAA', 'Majors', 'Not sure']) + '</div>' +
        '<div class="frow">' + field('gn', 'Parent or guardian name', 'text', 'required autocomplete="off"') + field('gp', 'Cell phone', 'tel', 'required autocomplete="off"') + '</div>' + field('ge', 'Email', 'email', 'required autocomplete="off"') +
        '<button class="btn btn--navy btn--wide" type="submit">Save my tryout spot</button>' + formNote() + '</form></div>', 'signup') + cta();
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    var teams = D.teams.map(tname);
    return ph('Register', 'Made a Storm team? Register your player for the season here.', 'Spring 2027') +
      sec('sec--paper', '<div class="formwrap">' + head('Season registration', 'Player registration ' + smp('Sample form')) +
        '<form class="form" id="regForm" novalidate><h3 class="fh"><span>1</span>Team</h3>' + select('rt', 'Team', teams) +
        '<h3 class="fh"><span>2</span>Player</h3><div class="frow">' + field('rpf', 'First name', 'text', 'required autocomplete="off"') + field('rpl', 'Last name', 'text', 'required autocomplete="off"') + '</div><div class="frow">' + select('rj', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('rn', 'Preferred number', 'text', 'inputmode="numeric" maxlength="2" autocomplete="off"') + '</div>' +
        '<h3 class="fh"><span>3</span>Parent or guardian</h3><div class="frow">' + field('rgn', 'Name', 'text', 'required autocomplete="off"') + field('rgp', 'Cell phone', 'tel', 'required autocomplete="off"') + '</div>' + field('rge', 'Email', 'email', 'required autocomplete="off"') +
        '<h3 class="fh"><span>4</span>Dues</h3><p class="fp">Dues vary from season to season and depend on the team\'s level of play. Your coach confirms the amount. No payment is taken on this page.</p>' +
        '<label class="check"><input type="checkbox" id="rfd"><span>I would like to sell Storm Foundation Dinner tickets to offset some or all of my player\'s seasonal dues.</span></label>' +
        '<label class="check"><input type="checkbox" id="rok" required><span>I have read the Storm parent expectations: support your player in a positive and professional manner at all times.</span></label>' +
        '<button class="btn btn--navy btn--wide" type="submit">Submit registration</button>' + formNote() + '</form></div>');
  };

  /* ---------- TRAINING ---------- */
  P.training = function () {
    return ph('Training', 'The Waco Storm has a fanatical dedication to training. Private lessons with passionate and experienced baseball professionals.', 'Private lessons', 'p21') +
      sec('', head('Approved instructors', 'Seven coaches the Storm trusts') + '<p class="lede">These instructors are approved by Waco Storm Baseball and teach proper MLB mechanics and fundamentals. Make sure your instructor is approved to ensure quality and correct instruction for your son.</p>' +
        '<div class="igrid">' + D.instructors.map(function (i) { return '<div class="icard">' + face(i, 'face--md') + '<div><h3>' + esc(i.name) + '</h3><p>' + esc(i.bio) + '</p><p class="chips">' + i.teaches.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</p><a class="tlink" href="' + tel(i.phone) + '">' + i.phone + '</a></div></div>'; }).join('') + '</div>') +
      sec('sec--paper', '<div class="formwrap formwrap--wide">' + head('Book a lesson', 'Request a lesson') +
        '<form class="form" id="lessonForm" novalidate>' +
        '<h3 class="fh"><span>1</span>Pick an instructor</h3><div class="opts" id="lInst">' + D.instructors.map(function (i, n) { return '<label class="opt"><input type="radio" name="inst" value="' + i.id + '"' + (n ? '' : ' checked') + '><span><b>' + esc(i.name) + '</b><i>' + i.teaches.join(', ') + '</i></span></label>'; }).join('') + '</div>' +
        '<h3 class="fh"><span>2</span>What to work on</h3><div class="taps" id="lFocus"></div>' +
        '<h3 class="fh"><span>3</span>How many lessons ' + smp('Sample prices') + '</h3><div class="opts opts--3" id="lPack">' + D.packs.map(function (p, n) { return '<label class="opt"><input type="radio" name="pack" value="' + p.id + '"' + (n ? '' : ' checked') + '><span><b>' + p.label + '</b><i>$' + p.price + (p.n > 1 ? ' ($' + Math.round(p.price / p.n) + ' each)' : '') + '</i></span></label>'; }).join('') + '</div>' +
        '<h3 class="fh"><span>4</span>Days that work</h3><div class="taps" id="lDays">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (d) { return '<button type="button" class="tap" aria-pressed="false">' + d + '</button>'; }).join('') + '</div>' +
        '<h3 class="fh"><span>5</span>Player and parent</h3><div class="frow">' + field('ln', 'Player name', 'text', 'required autocomplete="off"') + select('la', 'Age group', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', 'High school']) + '</div><div class="frow">' + field('lg', 'Parent or guardian name', 'text', 'required autocomplete="off"') + field('lp', 'Cell phone', 'tel', 'required autocomplete="off"') + '</div>' +
        '<div class="total" id="lTotal" aria-live="polite"></div>' +
        '<button class="btn btn--navy btn--wide" type="submit">Send lesson request</button>' + formNote() + '</form></div>', 'book') +
      sec('', head('At home', 'Storm approved drills') + '<p class="lede">The Storm keeps a library of drills it approves as at home training references. These open on the club\'s own site.</p><div class="drills">' + D.drills.map(function (d) { return '<a class="drill" href="https://wacostorm.com/skill-training/' + d[2] + '/" target="_blank" rel="noopener"><span>' + d[0] + '</span><b>' + d[1] + '</b></a>'; }).join('') + '</div>' +
        '<div class="note"><h3>Pitchers</h3><p>Pitching coordinator Billy Brewer has designed a weekly Pitcher Workout to improve velocity, command and strength. The supervised workouts include bullpen work, flat ground work, pick offs, medicine ball drills, speed and agility drills and a long toss program.</p></div>') + cta();
  };

  /* ---------- HIGH SCHOOL ---------- */
  P.highschool = function () {
    return ph('High school program', 'Our mission is to have our players ready to make their high school varsity team as early as possible once they enter their freshman year.', '15U to 18U', 'p01') +
      sec('', '<div class="split"><div>' + kicker('The next step') + '<h2>Built for exposure</h2><p>The Waco Storm was created to develop young players into top regional and national high school players. The high school program is the next step, and the focus shifts to achieving the player\'s goals during high school and after.</p><p>The high school teams compete in tournaments and showcases through PG, VTool, PBR and Texas Premier. The program also attends private showcases at times for direct interaction with a specific college program.</p><div class="btns"><a class="btn btn--navy" href="players.html">Players board</a><a class="btn btn--line" href="team.html?id=high-school">Roster</a></div></div><div>' + big('p13', '16/9') + '</div></div>') +
      champs('sec--paper') +
      sec('sec--navy', head('Storm College Development Program', 'Six steps to a college roster', 'Over 400 Central Texas players have reached their collegiate and professional baseball goals since 2004.') + '<ol class="steps">' + D.steps.map(function (s) { return '<li><b>' + s[0] + '</b><span>' + s[1] + '</span></li>'; }).join('') + '</ol>') +
      sec('', head('For players and parents', 'College scholarship actions') + '<div class="acts">' + D.actions.map(function (a, i) { return '<div class="act"><span>' + (i + 1) + '</span><div><h3>' + a[0] + '</h3><p>' + a[1] + '</p></div></div>'; }).join('') + '</div>') +
      sec('sec--paper', head('Know the numbers', 'College baseball scholarships') + '<div class="tbl-w"><table class="tbl tbl--lv"><thead><tr><th>Level</th><th>Programs</th><th>Scholarships</th></tr></thead><tbody>' + D.levels.map(function (l) { return '<tr><td><b>' + l[0] + '</b></td><td>' + l[1] + '</td><td>' + l[2] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="src">Figures as the club lists them on its High School Program page.</p>' +
        '<div class="note"><h3>Talk to Coach Brewer</h3><p>For direct communication regarding the high school program and collegiate guidance, contact Coach Brewer directly.</p><a class="btn btn--navy" href="' + tel(C.contacts[0].phone) + '">' + C.contacts[0].phone + '</a></div>') + cta();
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    var lead = D.staff.filter(function (s) { return s.lead; }), rest = D.staff.filter(function (s) { return !s.lead; });
    return ph('Our coaching staff', 'Experienced coaches who have played or coached at the collegiate level or higher.', 'Coaching') +
      sec('', '<div class="leads">' + lead.map(function (s) { return '<div class="lead">' + face(s, 'face--lg') + '<div><h2>' + s.name + '</h2><p class="lead__r">' + s.role + '</p><p>' + s.note + '</p></div></div>'; }).join('') + '</div>' +
        '<div class="cgrid">' + rest.map(function (s) { return '<div class="ccard">' + face(s) + '<h3>' + s.name + '</h3><p class="ccard__r">' + s.role + '</p>' + (s.note ? '<p>' + s.note + '</p>' : '') + '</div>'; }).join('') + '</div>') +
      sec('sec--navy', '<div class="split"><div>' + kicker('Instruction') + '<h2>Proven Major League techniques</h2><p>Waco Storm Baseball takes pride in our coaching staff of committed, passionate teachers of the game. Our philosophies are based on proven Major League Baseball techniques and fundamentals.</p><p>Pitch counts are strictly monitored to protect our young arms for future success in baseball. We will never adhere to the win at all cost mentality.</p><div class="btns"><a class="btn btn--sky" href="training.html">Private lessons</a></div></div><div>' + big('p32', '4/5', '50% 30%') + '</div></div>') + cta();
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return ph('Why we exist', 'Founded in 2004 to give passionate baseball players proper MLB instruction.', 'About the Storm', 'p03') +
      sec('', '<div class="split"><div><p class="lede lede--big">The Waco Storm was founded in 2004 to provide passionate baseball players with proper MLB instruction and assist each Storm player in reaching their high school, collegiate and professional baseball goals and dreams.</p><p>Since 2004, nearly every high school senior in the Storm program has played or has had the option to play college or professional baseball. Storm Baseball has collected hundreds of Local, State and National Championships along the way.</p></div><div>' + big('p33', '4/5', '50% 15%') + '</div></div>') +
      '<section class="proof proof--3"><div class="wrap proof__in"><div><b>2004</b><span>Founded</span></div><div><b>400+</b><span>Collegiate athletes</span></div><div><b>30+</b><span>Pro players</span></div></div></section>' +
      sec('sec--paper', head('Storm Nation', 'What we believe') + '<div class="two two--3"><div><h3>Winning tradition</h3><p>Storm teams have captured numerous local and state championships with a balanced approach to winning and development. We teach our players to prepare to win, play to win, and expect to win every game and every tournament.</p></div><div><h3>Players and parents</h3><p>We select our players based on strength of character, attitude and overall baseball talent. Our parents are held to the same high standards as our players.</p></div><div><h3>Play against the best</h3><p>Our goal is to play against the best in order to challenge our players to get the best from themselves. All players are provided an equal opportunity to be unequal.</p></div></div>') +
      sec('', '<div class="split split--rev"><div>' + big('p05', '3/2') + '</div><div>' + kicker('The seasons') + '<h2>Spring, summer and fall</h2><p><b>Spring and summer.</b> Structured practice repetition, game situations and continued teaching from our coaching staff, against elite level select teams.</p><p><b>Fall.</b> A great opportunity to focus on the individual skills, techniques and mechanics that set players up for spring and summer tournaments.</p><div class="btns"><a class="btn btn--navy" href="faq.html">Common questions</a><a class="btn btn--line" href="foundation.html">Storm Foundation</a></div></div></div>') + cta();
  };

  P.foundation = function () {
    return ph('Storm Foundation', 'A registered 501c3 charity built to support the facility, infrastructure and equipment needs of the Waco Storm and its players.', 'Giving back', 'p03') +
      sec('', '<div class="two two--3"><div><h3>Player scholarships</h3><p>The Storm Foundation has a player scholarship program for players who may need financial assistance to play select baseball.</p></div><div><h3>Foundation Dinner</h3><p>The Storm Foundation dinner is held annually to raise money for the foundation\'s needs each season. Players can sell tickets to offset some or all of their seasonal dues.</p></div><div><h3>Field banners</h3><p>The Foundation also raises funds by accepting donations in exchange for field banners and social media mentions.</p></div></div>') +
      sec('sec--paper', '<div class="formwrap">' + head('Get involved', 'Ask about the Foundation') + '<p class="lede">For the foundation dinner, field banners, donations, player sponsorship or how to offset your seasonal dues, contact Brian or Felissa Bosson directly: <a href="mailto:brian@wacostorm.com">brian@wacostorm.com</a></p>' +
        '<form class="form" id="fForm" novalidate>' + select('fi', 'I am interested in', ['Foundation Dinner tickets', 'A field banner', 'Making a donation', 'Sponsoring a player', 'Offsetting my dues']) + '<div class="frow">' + field('fn', 'Your name', 'text', 'required autocomplete="off"') + field('fp', 'Phone or email', 'text', 'required autocomplete="off"') + '</div><button class="btn btn--navy btn--wide" type="submit">Send</button>' + formNote() + '</form></div>') + cta();
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    return ph('Photos', 'Storm baseball, from the cage to the mound.', 'Gallery') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { var d = D.dims[g]; return pic(g, d[0] + '/' + d[1], d[0] > d[1] * 2 ? 'gal__wide' : '', '', true); }).join('') + '</div><p class="src">Photos from the club\'s own website and Facebook page.</p>');
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return ph('News', 'Notes from around the Storm.', 'Storm news') +
      sec('', '<div class="posts">' + D.news.map(function (n) {
        return '<article class="post" id="' + n.id + '">' + big(n.photo, '3/2', n.photo === 'p33' ? '50% 20%' : '') + '<div class="post__b"><p class="ncard__d">' + n.date + (n.real ? '' : ' ' + smp()) + '</p><h2>' + n.title + '</h2>' + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') + (n.sign ? '<p class="post__s">' + n.sign + '</p>' : '') + (n.link ? '<a class="tlink" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</div></article>';
      }).join('') + '</div>');
  };

  P.faq = function () {
    return ph('Frequently asked questions', 'Seasons, dues, travel and tournaments.', 'Questions') +
      sec('', '<div class="faq">' + D.faq.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + f[0] + '</summary><div>' + f[1] + '</div></details>'; }).join('') + '</div>') + cta();
  };

  P.contact = function () {
    return ph('Contact', 'Call or text a Storm director, or send a note.', 'Reach the Storm') +
      sec('', '<div class="team"><div class="team__main"><div class="people">' + C.contacts.map(function (c, i) { return '<div class="person">' + face(D.staff[i], 'face--md') + '<div><h3>' + c.name + '</h3><p>' + c.role + '</p><a class="btn btn--navy" href="' + tel(c.phone) + '">' + c.phone + '</a></div></div>'; }).join('') + '</div>' +
        '<div class="formwrap formwrap--in">' + head('', 'Send a note') + '<form class="form" id="cForm" novalidate>' + select('ct', 'About', ['Tryouts', 'High school program', 'Private lessons', 'Storm Foundation', 'Something else']) + '<div class="frow">' + field('cn', 'Your name', 'text', 'required autocomplete="off"') + field('cp', 'Phone or email', 'text', 'required autocomplete="off"') + '</div><div class="fld"><label for="cm">Message</label><textarea id="cm" rows="4"></textarea></div><button class="btn btn--navy btn--wide" type="submit">Send</button>' + formNote() + '</form></div></div>' +
        '<aside class="team__side"><div class="card"><h3>Tryouts and practice</h3><p>' + C.address + '</p><a class="tlink" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div><div class="card"><h3>Follow the Storm</h3><p><a class="tlink" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></p><p><a class="tlink" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></p></div><div class="card card--sky"><h3>Storm Foundation</h3><p>Dinner, banners, donations and player sponsorship.</p><a class="tlink" href="foundation.html">Foundation page</a></div></aside></div>');
  };

  /* ---------- DRAW ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><img alt=""></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img');
  function openLb(el) { lbi.src = el.getAttribute('data-full'); lbi.alt = el.querySelector('img').alt; lb.hidden = false; document.body.classList.add('lock'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('lock'); }
  document.addEventListener('click', function (e) { var z = e.target.closest('[data-full]'); if (z) openLb(z); else if (e.target.closest('#lb')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-full]')) openLb(e.target); });

  /* forms: every form is a sample */
  function valid(form) {
    var ok = true, first;
    form.querySelectorAll('[required]').forEach(function (i) { var bad = i.type === 'checkbox' ? !i.checked : !i.value.trim(); (i.closest('.fld') || i.closest('.check')).classList.toggle('bad', bad); if (bad) { ok = false; first = first || i; } });
    if (first) first.focus();
    return ok;
  }
  function v(id) { return esc(document.getElementById(id).value.trim()); }
  function on(id, fn) { var f = document.getElementById(id); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); if (valid(f)) showDone(f, fn()); }); }

  var ageSel = document.getElementById('age'), slot = document.getElementById('slot');
  function isYouth() { return !isNaN(parseInt(ageSel.value, 10)); }
  function drawSlot() { var T = D.tryouts; slot.innerHTML = isYouth() ? '<b>8U to 14U players</b><span>Tryouts were ' + T.youth.held + '. The club would contact you about open spots.</span>' : '<b>Your tryout time</b><span>' + T.hs.label + ' at ' + T.hs.time + ', ' + T.hs.place + '</span>'; }
  if (ageSel) { ageSel.addEventListener('change', drawSlot); drawSlot(); }
  on('tryForm', function () { var T = D.tryouts, n = v('pf') + ' ' + v('pl'); return done('You are on the list, ' + v('pf'), isYouth() ? ['The club would contact you about an open ' + esc(ageSel.value) + ' spot for ' + n + '.', C.address] : [n + ' is set for the high school tryout: ' + T.hs.label + ' at ' + T.hs.time + '.', T.hs.place + ', ' + T.hs.addr]); });
  on('regForm', function () { return done('Registration received', [v('rpf') + ' ' + v('rpl') + ' is registered for ' + v('rt') + '.', 'Your coach confirms dues for the season.']); });
  on('fForm', function () { return done('Thank you, ' + v('fn'), ['The Storm Foundation would follow up about: ' + v('fi') + '.']); });
  on('cForm', function () { return done('Thanks, ' + v('cn'), ['A Storm director would get back to you about: ' + v('ct') + '.']); });

  /* lessons */
  var lf = document.getElementById('lessonForm');
  if (lf) {
    var focusBox = document.getElementById('lFocus'), totalBox = document.getElementById('lTotal'), focus = '';
    var inst = function () { var id = lf.querySelector('[name=inst]:checked').value; return D.instructors.filter(function (i) { return i.id === id; })[0]; };
    var pack = function () { var id = lf.querySelector('[name=pack]:checked').value; return D.packs.filter(function (p) { return p.id === id; })[0]; };
    var drawFocus = function () { var i = inst(); if (i.teaches.indexOf(focus) < 0) focus = i.teaches[0]; focusBox.innerHTML = i.teaches.map(function (t) { return '<button type="button" class="tap" aria-pressed="' + (t === focus) + '">' + t + '</button>'; }).join(''); };
    var drawTotal = function () { var i = inst(), p = pack(); totalBox.innerHTML = '<div><b>' + esc(i.name) + '</b><span>' + focus + ' &middot; ' + p.label + '</span></div><div class="total__n"><i>Total ' + smp() + '</i><b>$' + p.price + '</b></div>'; };
    lf.addEventListener('change', function () { drawFocus(); drawTotal(); });
    focusBox.addEventListener('click', function (e) { var b = e.target.closest('.tap'); if (b) { focus = b.textContent; drawFocus(); drawTotal(); } });
    document.getElementById('lDays').addEventListener('click', function (e) { var b = e.target.closest('.tap'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
    drawFocus(); drawTotal();
    lf.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(lf)) return;
      var days = [].map.call(lf.querySelectorAll('#lDays [aria-pressed=true]'), function (b) { return b.textContent; }), i = inst(), p = pack();
      showDone(lf, done('Lesson request ready', [v('ln') + ': ' + focus + ' with ' + esc(i.name) + ', ' + p.label.toLowerCase() + '.', (days.length ? 'Days that work: ' + days.join(', ') + '. ' : '') + 'Sample total: $' + p.price + '.', 'On the live site this would go to ' + esc(i.name) + ' at ' + i.phone + '.']));
    });
  }

  /* players board filter */
  var fl = document.querySelector('.filters');
  if (fl) fl.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; fl.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('is-on', c === b); }); var c = b.getAttribute('data-cls'); document.querySelectorAll('.pcard').forEach(function (p) { p.hidden = !!c && p.getAttribute('data-cls') !== c; }); });

  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
