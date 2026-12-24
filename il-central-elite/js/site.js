/* Illinois Central Elite sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.ICE, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function dtile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function dayDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function map(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); }
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  /* a gallery entry with a 6th value keeps its own path (photos from the club's Facebook page) */
  function psrc(id, small) { return (gp(id)[5] || 'img/photos/' + id) + (small ? '-s' : '') + '.webp'; }
  /* photo box. ratio "w/h" or null for the photo's own shape. small=true uses the 720px file. */
  function pic(id, ratio, pos, cls, small, eager) {
    var g = gp(id);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (g[1] + '/' + g[2])) + '" data-full="' + id + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(g[3]) + '">' +
      '<img src="' + psrc(id, small) + '" alt="' + esc(g[3]) + ' (' + g[4] + ')" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' width="' + g[1] + '" height="' + g[2] + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function face(c, cls) { return '<div class="pic ' + (cls || '') + '"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" style="object-position:' + (c.pos || '50% 30%') + '"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, link) { return '<div class="sec__head' + (link ? ' sec__head--row' : '') + '"><div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p class="lead">' + p + '</p>' : '') + '</div>' + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function ph(title, sub, crumb, extra) {
    return '<section class="ph dark facets"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">&larr; ' + crumb[1] + '</a></p>' : eyebrow('Illinois Central Elite')) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + (extra || '') + '</div></section>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function stepH(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere, and there are no card fields.</p>'; }
  function doneBox(h, p) { return '<div class="done" role="status" tabindex="-1"><h3>' + h + '</h3><p>' + p + '</p><p class="form__note" style="margin-top:10px">This is a sample site. Nothing was sent, saved or charged.</p></div>'; }
  function cta(h, p) { return '<section class="cta dark facets"><div class="wrap"><div><h2>' + h + '</h2><p>' + p + '</p></div><div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div></div></section>'; }
  function gradeBig(g) { return esc(g) + '<sup>TH</sup>'; }
  var GRADES = ['2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['training.html', 'Training'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['alumni.html', 'Alumni'], ['history.html', 'Trophy Case']];
  var MORE = [['players.html', 'HS Players'], ['photos.html', 'Photos'], ['news.html', 'News'], ['gyms.html', 'Gyms'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n, c) { return '<a' + (c ? ' class="' + c + '"' : '') + ' href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Illinois Central Elite home"><img src="img/logo.png" alt="Illinois Central Elite ICE logo" width="512" height="512"><span>Illinois Central Elite<b>ICE Nation</b></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return a(n); }).join('') + '</nav>' +
      '<a class="btn btn--ball btn--sm hd__cta" href="tryouts.html#signup">Tryout sign up</a>' +
      '<button class="hd__menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '</div></header>' +
      '<div class="drawer" id="drawer" aria-label="Menu"><div class="drawer__top"><img src="img/logo-ice.png" alt="ICE" width="300" height="235"><button class="drawer__x" type="button" aria-label="Close menu">&times;</button></div>' +
      NAV.map(function (n) { return a(n, 'dl'); }).join('') + '<div class="dl2">' + MORE.map(function (n) { return a(n); }).join('') + '</div>' +
      '<div class="btns" style="margin-top:20px"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="' + tel(C.octavius) + '">Call ' + C.octavius + '</a></div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap">' +
      '<div class="ft__top"><img src="img/logo-ice.png" alt="ICE" width="300" height="235" loading="lazy"><p>Illinois Central Elite<br><a href="' + tel(C.brian) + '">' + C.brian + '</a> / <a href="' + tel(C.octavius) + '">' + C.octavius + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<a href="' + C.fb + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.ig + '" rel="noopener" target="_blank">Instagram</a><a href="' + C.x + '" rel="noopener" target="_blank">X</a><a href="' + C.yt + '" rel="noopener" target="_blank">YouTube</a></div>' +
      '<p class="ft__fine">Sample site built for Illinois Central Elite by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" type="button" aria-label="Close">&times;</button><button class="lb__nav lb__nav--p" type="button" aria-label="Previous">&#8249;</button><img alt=""><button class="lb__nav lb__nav--n" type="button" aria-label="Next">&#8250;</button><p></p></div>';
  }

  /* ---------- shared blocks ---------- */
  function tile(t) {
    return '<a class="tile' + (t.color === 'Silver' ? ' tile--silver' : '') + '" href="team.html?id=' + t.id + '"><b>' + gradeBig(t.grade) + '</b><i>' + esc(t.title.replace(' Boys', '')) + '</i><small>' + t.roster.length + ' players listed</small></a>';
  }
  function teamGroups() {
    var n = D.teams.filter(function (t) { return t.group === 'North'; }), f = D.teams.filter(function (t) { return t.group === 'Far-North'; });
    return '<div class="grp"><div class="grp__h"><h3>North teams</h3><span>ICE Black. Niles area gyms.</span></div><div class="tiles">' + n.map(tile).join('') + '</div></div>' +
      '<div class="grp"><div class="grp__h"><h3>Far-North teams</h3><span>ICE Silver. Gurnee area gyms.</span></div><div class="tiles tiles--fn">' + f.map(tile).join('') + '</div></div>';
  }
  function alumCard(a) {
    return '<div class="person"><div class="pic pic--cut">' + (a.photo ? '<img src="img/alumni/' + a.id + '.webp" alt="' + esc(a.name) + '" loading="lazy" width="400" height="500">' : '<span class="ini" aria-hidden="true">' + ini(a.name) + '</span>') + '</div>' +
      '<h3>' + esc(a.name) + '</h3><p><b>' + esc(a.college) + '</b></p><p>' + esc(a.hs) + ', class of ' + a.cls + '</p><p>' + esc(a.ht) + ' ' + esc(a.pos) + '</p><span class="lvl">' + esc(a.level) + '</span></div>';
  }
  function flyBtn(id, label) { return '<button class="linkbtn" type="button" data-fly="' + id + '" data-cap="' + esc(label) + '">See the club\'s flyer</button>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var h = gp('fb7s'), champs = ['fb8s', 'fb8b', 'fb11s'];
    var rail = ['nat17', 'state19', 'nsc20', 'zg21', 's22i', 'jhe20', 'tipoff19', 'fin21'];
    return '<section class="hero">' +
      '<div class="pic hero__pic" data-full="fb7s" tabindex="0" role="button" aria-label="Open photo: ' + esc(h[3]) + '"><img src="' + psrc('fb7s') + '" alt="ICE 7th Grade Silver team in white and Carolina blue uniforms with their medals" fetchpriority="high" width="' + h[1] + '" height="' + h[2] + '"></div>' +
      '<div class="hero__txt"><div class="hero__where"><span>Gurnee</span><span>Niles</span><span>Boys 2nd to 12th grade</span></div>' +
      '<h1>Welcome to <em>ICE Nation</em></h1>' +
      '<p class="hero__sub">Illinois Central Elite AAU travel teams are for players who want to get better: skills and basketball IQ. Every ICE player trains with the Optimum Performance staff.</p>' +
      '<div class="btns"><a class="btn btn--ball" href="tryouts.html">Tryouts</a><a class="btn btn--ice" href="teams.html">Teams and rosters</a></div>' +
      '<p class="hero__cap">Photo: 7th Grade Silver, Culver\'s Shootout champions, September 2025.</p></div></section>' +

      sec('', '<div class="facts">' +
        '<div class="fact"><b>2017</b><p>10U AAU National Champions, Division II<small>4th Grade National Team</small></p></div>' +
        '<div class="fact"><b>3x</b><p>Central AAU state titles three years running<small>2017, 2018 and 2019</small></p></div>' +
        '<div class="fact"><b>' + D.titlePosts + '</b><p>Championship posts in the club trophy case<small>December 2015 to July 2022</small></p></div>' +
        '<div class="fact"><b>' + D.alumni.length + '</b><p>Alumni listed playing college basketball<small>NCAA D3, NAIA and NJCAA programs</small></p></div>' +
        '</div>') +

      sec('sec--champs', head('Recent champions', '2025 and 2026 titles', 'Team photos from the club\'s Facebook page.', ['photos.html', 'All photos']) +
        '<div class="champs">' + champs.map(function (id) { var g = gp(id); return '<figure style="--r:' + (g[1] / g[2]).toFixed(3) + '">' + pic(id, null, null, '', false) + '<figcaption class="cap">' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div>') +

      sec('sec--frost', head('What is next', 'Tryouts, camps, lessons', 'New for 2027: ICE has been accepted to the New Balance Circuit, with teams on P32, E32 and Jr. P32. <a href="news.html">Read the news</a>') + '<div class="next">' +
        '<div class="next__card"><h3>Spring 2027 tryouts</h3><p>Dates are coming. Last spring, tryouts ran from the last weekend of February into the first week of March in Niles, Highwood and Gurnee.</p><a class="more" href="tryouts.html#signup">Get on the tryout list</a></div>' +
        '<div class="next__card"><h3>OP camps and clinics</h3><p>Optimum Performance runs breakfast clubs, ball handling camps and holiday clinics for boys and girls all year. $25 to $40 a session.</p><a class="more" href="camps.html">See camps and sign up</a></div>' +
        '<div class="next__card"><h3>One on one lessons</h3><p>One hour lessons with OP and ICE coaches in Gurnee, Niles and Highwood. $100 an hour or five for $400.</p><a class="more" href="training.html">Book training</a></div>' +
        '</div>') +

      sec('', head('Fall 2026 teams', D.teams.length + ' travel teams', 'North teams play in black and practice in the Niles area. Far-North teams play in silver and practice in Gurnee. Tap a team for its roster and coaches.', ['teams.html', 'All teams']) + teamGroups()) +

      '<section class="sec dark facets slant"><div class="wrap">' + head('Trophy case', 'National, state and circuit titles', 'From the club\'s own trophy case posts, 2016 to 2022. Results shown are highlights.', ['history.html', 'Titles by year']) +
      '<div class="rail">' + rail.map(function (id) { var g = gp(id); return '<figure>' + pic(id, '4/3', id === 'nat17' ? '50% 30%' : '50% 35%', 'pic--cut', true) + '<figcaption><b>' + g[4] + '</b>' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div></div></section>' +

      sec('', '<div class="split"><div>' + pic('camp26', '16/10', '50% 50%', 'pic--cut', false) + '<p class="cap">Optimum Performance skills camp. Photo from the club\'s 2026 camp flyer.</p></div>' +
        '<div>' + eyebrow('Optimum Performance') + '<h2>Skill work is part of the deal</h2><p style="margin-top:14px">OP is Coach Octavius Parker\'s training company. It develops skills and teaches young players how to read the game so they can compete at the highest levels. All ICE players train with the OP staff.</p>' +
        '<ul class="ticks" style="margin:16px 0 20px"><li>Small group and private training</li><li>Clinics and holiday or day off school camps</li><li>Breakfast Club morning workouts</li><li>Open to boys and girls, 2nd to 12th grade</li></ul>' +
        '<div class="btns"><a class="btn" href="camps.html">Camps and clinics</a><a class="btn btn--ghost" href="training.html">Individual training</a></div></div></div>') +

      sec('sec--frost', head('Alumni', 'ICE players in college', null, ['alumni.html', 'All alumni']) + '<div class="people people--4">' + D.alumni.slice(0, 4).map(alumCard).join('') + '</div>') +

      sec('', head('Coaches', 'Run by coaches who have done it', 'Co-owners Brian Davis and Octavius Parker lead a staff with more than 25 years of experience coaching travel teams and training players.', ['coaches.html', 'Meet the staff']) +
        '<div class="people people--4 people--face">' + D.coaches.slice(0, 4).map(function (c) { return '<a class="person" href="coaches.html#' + c.id + '">' + face(c, 'pic--cut') + '<h3>' + esc(c.name) + '</h3><p>' + esc(c.role) + '</p></a>'; }).join('') + '</div>') +

      cta('Thinking about ICE?', 'Call Brian at ' + C.brian + ' or Octavius at ' + C.octavius + ', or get on the tryout list and the club will be in touch.');
  };

  P.teams = function () {
    return ph('Travel teams', 'Fall 2026 teams as the club lists them: four North teams and six Far-North teams. Each team is built on skill level and position, practices once a week and plays four shootouts or tournaments in the fall.') +
      sec('', teamGroups() + '<p class="note">Rosters are the ones published on the club\'s own team pages. Some players play on more than one ICE team.</p>') +
      sec('sec--frost', '<div class="split"><div>' + eyebrow('How the year runs') + '<h2>Four seasons</h2><p style="margin-top:14px">ICE runs spring, summer, fall and winter seasons. In spring and summer the high school teams play in the NY2LA Association and Grassroots Basketball Association, and the 6th, 7th and 8th grade elite teams play in the NY2LA GNBA Generation Next association.</p><p>Fall and winter are local: one practice a week with weekend shootouts and regional tournaments.</p><div class="btns" style="margin-top:18px"><a class="btn" href="tryouts.html">Tryouts and costs</a><a class="btn btn--ghost" href="history.html">Past teams</a></div></div>' +
        '<div>' + pic('uniforms', null, null, '', false) + '<p class="cap">ICE travel team white and Carolina blue uniforms, from the club\'s gear page.</p></div></div>') +
      cta('Want to play for ICE?', 'Tryouts run before every season in Niles and Gurnee. The $30 tryout fee applies to the season cost.');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0];
    document.title = t.title + ' | Illinois Central Elite';
    var cs = t.coaches.map(coach);
    var hist = t.group === 'North' ? ['fin21', 'b2s21'] : ['val21', 'phh21'];
    var others = D.teams.filter(function (x) { return x.group === t.group; });
    return '<section class="ph dark facets"><div class="wrap"><p class="crumb"><a href="teams.html">&larr; All teams</a></p><div class="teamhd"><div class="teamhd__n">' + gradeBig(t.grade) + '</div><div><h1>' + esc(t.title) + '</h1><div class="chips"><span class="chip">Fall 2026</span><span class="chip">' + t.group + '</span><span class="chip">ICE ' + t.color + '</span></div></div></div></div></section>' +
      (t.photo ? sec('sec--tphoto', '<div class="split"><div>' + pic(t.photo, null, null, '', false, true) + '</div><div>' + eyebrow('Champions') + '<h2>' + esc(t.photoH) + '</h2><p style="margin-top:14px">' + esc(t.photoP) + '</p><p class="cap">Photo from the club\'s Facebook page. The roster below is the fall 2026 team.</p></div></div>') : '') +
      sec(t.photo ? 'sec--frost' : '', '<div class="cols"><div>' + eyebrow('Roster') + '<h2>' + t.roster.length + ' players</h2><ul class="roster" style="margin-top:18px">' + t.roster.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '<p class="note" style="margin-top:12px">Roster as published on the club\'s team page. ' + (t.note ? esc(t.note) + ' ' : '') + 'Some players may play on other ICE teams.</p>' +
        (t.hs ? '<p style="margin-top:14px"><a class="more" href="players.html">High school players board</a></p>' : '') + '</div>' +
        '<div>' + eyebrow(cs.length > 1 ? 'Head coaches' : 'Coach') + cs.map(function (c) { return '<a class="mini" href="coaches.html#' + c.id + '">' + face(c) + '<div><b>' + esc(c.name) + '</b><span>' + esc(c.role === 'Coach' ? 'Coach bio' : c.role) + '</span></div></a>'; }).join('') +
        '<div class="kv" style="margin-top:18px"><div><p class="k">Practices</p><p class="v">' + esc(t.practice) + '</p></div><div><p class="k">Tournaments</p><p class="v">' + esc(t.tourn) + '</p></div><div><p class="k">Season cost</p><p class="v">' + esc(t.fee) + ' New players add the $250 uniform package.</p></div></div>' +
        '<div class="btns" style="margin-top:18px"><a class="btn btn--ball" href="register.html">Player confirmation</a></div></div></div>') +
      sec('sec--frost', head('Schedule and scores', 'Game days', 'The fall season has wrapped up. Next season\'s game days will show here with gym directions and same day scores.') +
        '<p style="margin-bottom:8px">' + smp('Sample schedule') + '</p><ul class="rows">' + D.sampleSched.map(function (g) { return '<li>' + dtile(g[0]) + '<div><h3>' + esc(g[1]) + '</h3><p>' + esc(g[2]) + '. Game times and scores post here.</p></div></li>'; }).join('') + '</ul>') +
      sec('', head('From the trophy case', 'ICE ' + t.color + ' teams in past seasons', 'These are earlier ' + t.group + ' teams, not this roster.') +
        '<div class="pair">' + hist.map(function (id) { var g = gp(id); return '<figure style="margin:0">' + pic(id, '4/3', '50% 35%', 'pic--cut', true) + '<figcaption class="cap">' + g[4] + '. ' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div>' +
        '<div style="margin-top:34px">' + eyebrow('All ' + t.group + ' teams') + '<div class="tiles' + (t.group === 'Far-North' ? ' tiles--fn' : '') + '">' + others.map(tile).join('') + '</div></div>');
  };

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; }), rows = [];
    hs.forEach(function (t) { t.roster.forEach(function (n) { rows.push([n, t]); }); });
    rows.sort(function (a, b) { return a[0].split(' ').slice(-1)[0].localeCompare(b[0].split(' ').slice(-1)[0]); });
    return ph('High school players', 'For college coaches: every player on the club\'s four high school age fall rosters. To talk about a player, call Brian Davis at ' + C.brian + ' or Octavius Parker at ' + C.octavius + '.') +
      sec('', '<div class="filter" role="group" aria-label="Filter by team"><button type="button" aria-pressed="true" data-f="all">All ' + rows.length + '</button>' + hs.map(function (t) { return '<button type="button" aria-pressed="false" data-f="' + t.id + '">' + esc(t.label) + '</button>'; }).join('') + '</div>' +
        '<table class="tbl" id="board"><thead><tr><th>Player</th><th>Team</th><th>Coach</th></tr></thead><tbody>' + rows.map(function (r) { var t = r[1]; return '<tr data-t="' + t.id + '"><td><b>' + esc(r[0]) + '</b></td><td><a href="team.html?id=' + t.id + '">' + esc(t.label) + '</a></td><td>' + t.coaches.map(function (c) { return esc(coach(c).name); }).join(', ') + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="note" style="margin-top:14px">Names and teams are from the club\'s published Fall 2026 rosters. Position, height and graduation year can be added for each player.</p>') +
      sec('sec--frost', '<div class="split"><div>' + eyebrow('Recruiting pages') + '<h2>A page for every player</h2><p style="margin-top:14px">Each high school player can have a page a college coach can open from a text: class, position, measurables, film, schedule and the right coach to call. Here is one filled in with sample details.</p><div class="btns" style="margin-top:18px"><a class="btn btn--ball" href="player.html">Open the sample player page</a></div></div>' +
        '<div>' + pic('fb11s', null, null, '', true) + '<p class="cap">11th Grade Silver, Go-Live Fall Shootout champions, September 2025. From the club\'s Facebook page.</p></div></div>');
  };

  P.player = function () {
    return '<section class="ph dark facets"><div class="wrap"><p class="crumb"><a href="players.html">&larr; High school players</a></p><p style="margin-bottom:10px">' + smp('Sample player. Not a real person.') + '</p><div class="teamhd"><div class="teamhd__n">23</div><div><h1>Sample Player</h1><div class="chips"><span class="chip">Class of 2028</span><span class="chip">Guard</span><span class="chip">10th North</span></div></div></div></div></section>' +
      sec('', '<div class="cols"><div>' + eyebrow('Profile') + '<h2>At a glance ' + smp() + '</h2>' +
        '<table class="tbl" style="margin-top:16px"><tbody><tr><td>Height</td><td><b>6\'1"</b></td></tr><tr><td>Position</td><td><b>Point guard</b></td></tr><tr><td>Class</td><td><b>2028</b></td></tr><tr><td>High school</td><td><b>Sample High School</b></td></tr><tr><td>ICE team</td><td><b>10th Grade Boys Black</b></td></tr></tbody></table>' +
        '<p class="note" style="margin-top:10px">Everything in this table is made up to show the layout.</p>' +
        '<div style="margin-top:30px">' + eyebrow('Film') + '<h3>Highlights and full games ' + smp() + '</h3><div class="slot" style="margin-top:12px">Links to the player\'s highlight reel and full game film go here. Nothing plays on its own.</div></div>' +
        '<div style="margin-top:30px">' + eyebrow('Where to watch') + '<h3>Spring schedule ' + smp() + '</h3><ul class="rows">' + D.sampleSched.map(function (g) { return '<li>' + dtile(g[0]) + '<div><h3>' + esc(g[1]) + '</h3><p>' + esc(g[2]) + '</p></div></li>'; }).join('') + '</ul></div></div>' +
        '<div>' + eyebrow('Coach contact') + '<a class="mini" href="coaches.html#skinner">' + face(coach('skinner')) + '<div><b>Mike Skinner</b><span>10th North coach</span></div></a><a class="mini" href="coaches.html#davis">' + face(coach('davis')) + '<div><b>Brian Davis</b><span>Co-Owner, ' + C.brian + '</span></div></a><a class="mini" href="coaches.html#parker">' + face(coach('parker')) + '<div><b>Octavius Parker</b><span>Co-Owner, ' + C.octavius + '</span></div></a>' +
        '<div class="kv" style="margin-top:18px"><div><p class="k">Coach\'s note ' + smp() + '</p><p class="v">A short scouting note from the ICE coach goes here: what the player does well and what level he projects to.</p></div><div><p class="k">Circuit</p><p class="v">ICE high school teams play spring and summer in the NY2LA Association and the Grassroots Basketball Association.</p></div></div>' +
        '<div class="btns" style="margin-top:18px"><a class="btn" href="' + tel(C.brian) + '">Call the club</a></div></div></div>');
  };

  P.alumni = function () {
    return ph('ICE alumni', 'Former ICE players who went on to play college basketball, as listed on the club\'s alumni page.') +
      sec('', '<div class="people">' + D.alumni.map(alumCard).join('') + '</div><p class="note" style="margin-top:18px">Photos are from the club\'s own alumni graphics. High school, class, height and position are as the club lists them.</p>') +
      sec('dark facets', '<div class="split"><div>' + eyebrow('Trained with OP') + '<h2>It starts in the gym</h2><p style="margin-top:14px">Coach Octavius Parker has trained players at the high school, college and professional levels. In January 2017 the club shared that OP trainees Nojel Eastern and Justin Smith were nominated for the McDonald\'s All American Games.</p><div class="btns" style="margin-top:18px"><a class="btn btn--ball" href="training.html">Train with OP</a><a class="btn btn--line" href="history.html">Trophy case</a></div></div><div>' + pic('opskills', null, null, 'pic--cut', false) + '<p class="cap">Optimum Performance skills session.</p></div></div>') +
      sec('', '<div class="narrow">' + eyebrow('Alumni') + '<h2>Played for ICE?</h2><p style="margin:14px 0 18px">Tell the club where you are playing now and it will add you to this page.</p><form class="form sample-form" data-done="Thanks. Your update is ready for the club."><div class="form__row">' + field('al_name', 'Your name', 'text', 'required autocomplete="name"') + field('al_year', 'High school class', 'text', 'inputmode="numeric" placeholder="2024"') + '</div><div class="form__row">' + field('al_college', 'College or team now') + field('al_email', 'Email', 'email', 'autocomplete="email"') + '</div><button class="btn btn--ball" type="submit">Send update</button>' + formNote() + '</form></div>');
  };

  P.history = function () {
    var max = 103, total = D.titlePosts;
    var bars = D.history.filter(function (y) { return y.n; }).map(function (y) { return '<div><span>' + y.y + '</span><i style="width:' + Math.max(6, Math.round(y.n / max * 100)) + '%"></i><span>' + y.n + '</span></div>'; }).join('');
    var seasons = D.seasons.map(function (s) {
      var teams = s[1], n = s[2];
      var right = teams.length ? teams.length + ' teams' : (n ? n + ' title posts' : 'To be added');
      var body = teams.length ? teams.map(function (t) { return '<span>' + esc(t.replace('5TH', '5th').replace('BLACK', 'Black')) + '</span>'; }).join('') : (n ? '<span>' + n + ' championship posts from this season. Team list not added yet.</span>' : '<span>Teams for this season have not been added yet.</span>');
      return '<details class="season"><summary><b>' + esc(s[0]) + '</b><span>' + right + '</span></summary><div class="tags">' + body + '</div></details>';
    }).join('');
    return ph('Trophy case and past teams', 'Every big win and every season since Winter 2016, on one page: titles by year first, then the teams from each season.') +
      '<section class="sec dark slant" style="background:var(--ink)"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('By the numbers') + '<h2>' + total + ' championship posts</h2><p style="margin-top:14px;color:#b9c8d6">Counted from the titles of the club\'s own trophy case posts, December 2015 to July 2022.</p></div><div><div class="bars">' + bars + '</div><p class="cap" style="margin-top:10px">Championship posts per year. 2016 includes one from December 2015.</p></div></div>' +
      '<div style="margin-top:20px">' + D.history.map(function (y) {
        return '<div class="yr"><div><div class="yr__y">' + y.y + '</div>' + (y.n ? '<p class="yr__n">' + y.n + ' championship posts</p>' : '') + '</div><ul>' + y.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><div>' + (y.photo ? pic(y.photo, '4/3', '50% 30%', 'pic--cut', true) + '<p class="cap">' + esc(gp(y.photo)[3]) + '</p>' : '') + '</div></div>';
      }).join('') + '<p class="cap" style="margin-top:16px">Results shown are highlights, taken from the club\'s own posts.</p></div></div></section>' +
      sec('', head('Every season', D.seasons.length + ' past seasons, one list', 'Tap a season to see the teams the club listed. Player names stay on the club\'s own archive.') + '<div class="seasons"><div>' + seasons.split('</details>').slice(0, 23).join('</details>') + '</details></div><div>' + seasons.split('</details>').slice(23).join('</details>') + '</div></div>') +
      sec('sec--frost', head('Photos', 'From the trophy case', null, ['photos.html', 'All photos']) + '<div class="gal">' + ['state17', 'jhe17', 'usa19', 'uc19', 'wn20', 'mini20', 'dream21', 'mw21'].map(function (id) { var g = gp(id); return '<figure>' + pic(id, null, null, '', true) + '<figcaption>' + g[4] + '. ' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div>');
  };

  var CAL = [
    ['2026-02-16', 'OP Presidents Day Breakfast Club', 'Joe LoVerde Sports and Rec, Niles. 9:00 to 10:30 am.'],
    ['2026-02-28', 'Spring tryouts begin', 'February 28 to March 8 at Grennan Heights, Highwood Rec Center, Woodland Middle School and Warren Township HS.'],
    ['2026-03-28', 'Spring tournament weekends', 'Possible dates: 3/28, 4/4, 4/11, 4/18, 4/25, 5/2, 5/9, 5/16.'],
    ['2026-03-30', 'OP Spring Break Camp', 'March 30 to April 1 at LoVerde, Niles. 9:30 to 10:30 am.'],
    ['2026-04-13', 'OP All-Around Spring Skills Camp', 'Mondays April 13, 20 and 27 at Golf View Recreation Center.'],
    ['2026-05-04', 'OP Ball Handling Camp', 'Mondays May 4, 11 and 18 at Golfview Rec Center.'],
    ['2026-07-06', 'OP Summer Breakfast Club, session 2', 'Three mornings a week through July at Golfview Rec Center. 7:30 to 9:00 am.'],
    ['2026-08-01', 'Fall tryouts', 'North and Northwest: August 1, 2 and 18 at Golfview. Far-North: August 11 and 13 at Warren Township HS, Almond Campus.'],
    ['2026-08-29', 'Fall tournament weekends', 'Possible dates from August 29-30 through October 24-25.'],
    ['2026-10-15', 'Winter tryouts', 'North and Northwest at LoVerde Rec Center, 8:00 to 9:00 pm.'],
    ['2026-10-18', 'Winter season', 'Eight weeks, October 18 to December 13. Five regional tournaments.'],
    ['2026-12-21', 'OP Holiday Skills Clinic', 'December 21 and 23 at Golf Maine Park District, Feldman Gym, Niles.']
  ];
  P.schedule = function () {
    var hi = [];
    D.history.slice().reverse().forEach(function (y) { y.items.slice(0, 2).forEach(function (i) { hi.push([y.y, i]); }); });
    return ph('Schedule and results', 'The winter season wrapped up December 13. 2027 dates go up here as they are set. Below: the 2026 club calendar, how team schedules will look, and results highlights.') +
      sec('', head('2026', 'The club year', 'Tryouts, seasons and OP camps as posted on the club\'s flyers and team pages.') + '<ul class="rows">' + CAL.map(function (c) { return '<li>' + dtile(c[0]) + '<div><h3>' + esc(c[1]) + '</h3><p>' + esc(c[2]) + '</p></div></li>'; }).join('') + '</ul>') +
      sec('sec--frost', head('Team schedules', 'Every game, every gym ' + smp(), 'Each team page can carry its own schedule with gym directions, and scores that post the same day. This list is a sample to show the layout.') +
        '<div class="filter" role="group" aria-label="Team">' + D.teams.slice(0, 4).map(function (t, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-sample>' + esc(t.label) + '</button>'; }).join('') + '</div>' +
        '<ul class="rows">' + D.sampleSched.map(function (g) { return '<li>' + dtile(g[0]) + '<div><h3>' + esc(g[1]) + '</h3><p>' + esc(g[2]) + '. <a href="' + map(g[2]) + '" target="_blank" rel="noopener">Directions</a></p></div></li>'; }).join('') + '</ul><p class="note" style="margin-top:12px">Sample events and dates. The gyms are real ones from the club\'s locations page.</p>') +
      '<section class="sec dark facets"><div class="wrap">' + head('Results', 'Highlights', 'Results shown are highlights from the club\'s own posts.', ['history.html', 'Full trophy case']) + '<table class="tbl" style="color:#e8eef4"><tbody>' + hi.map(function (h) { return '<tr><td style="border-color:#25323f;width:64px"><b style="font-family:var(--disp);font-size:1.3rem;color:var(--sky)">' + h[0] + '</b></td><td style="border-color:#25323f">' + esc(h[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  };

  var TRY = [
    { id: 'spring26', name: 'Spring 2026', lines: ['North and Northwest, 3rd to 8th grade: Saturday, February 28 and Sunday, March 1 at Grennan Heights, Niles', 'North and Northwest, 9th to 11th grade: Wednesday, March 4 and Thursday, March 5 at Highwood Rec Center', 'Far-North: Sunday, March 1 and Sunday, March 8 at Woodland Middle School, Wednesday, March 4 at Warren Township HS, O\'Plaine Campus'] },
    { id: 'fall26', name: 'Fall 2026', lines: ['North and Northwest: Saturday, August 1, Sunday, August 2 and Tuesday, August 18 at Golfview Rec Center, Niles', 'Far-North: Tuesday, August 11 and Thursday, August 13 at Warren Township HS, Almond Campus, Gurnee. 2nd to 7th grade at 7:00 pm, 8th to 12th grade at 8:00 pm'] },
    { id: 'winter26', name: 'Winter 2026', lines: ['North and Northwest: Thursday, October 15, 8:00 to 9:00 pm at LoVerde Rec Center, Niles', 'Eight week season, October 18 to December 13'] }
  ];
  P.tryouts = function () {
    return ph('Tryouts', 'ICE holds tryouts before every season in two areas: North and Northwest in the Niles area, and Far-North in the Gurnee area. Teams are built on skill level and position, with multiple teams at a grade.') +
      sec('', '<div class="cols"><div>' + eyebrow('Next up') + '<h2>Spring 2027</h2><p style="margin-top:14px">Spring 2027 tryout dates are coming. Sign up below and the club can send you the dates for your grade and area as soon as they are set.</p>' +
        '<ul class="ticks" style="margin-top:16px"><li>$30 covers both tryouts and applies to your season cost</li><li>An additional $5 is due at the tryout desk at each tryout</li><li>$250 uniform package for all new players</li><li>Payment plans are available upon request</li></ul></div>' +
        '<div>' + eyebrow('Season costs') + '<table class="tbl"><thead><tr><th>Season</th><th>Grades</th><th>Cost</th></tr></thead><tbody>' +
        '<tr><td>Spring 2026</td><td>2nd to 7th</td><td><b>$1,200</b></td></tr><tr><td></td><td>8th to 11th</td><td><b>$1,400</b></td></tr><tr><td></td><td>Flex, 2nd to 8th</td><td><b>$750</b></td></tr>' +
        '<tr><td>Fall 2026</td><td>2nd to 8th</td><td><b>$930</b></td></tr><tr><td></td><td>9th to 12th</td><td><b>$1,130</b></td></tr><tr><td></td><td>Flex, 2nd to 8th</td><td><b>$450</b></td></tr>' +
        '<tr><td>Winter 2026</td><td>3rd to 8th boys</td><td><b>$830</b></td></tr></tbody></table><p class="note" style="margin-top:10px">From the club\'s 2026 tryout flyers. 2027 costs to come. Flex players practice once a week and play fewer tournaments.</p></div></div>') +
      sec('sec--frost', head('How it ran in 2026', 'The last three tryouts', 'Real dates and gyms from the club\'s flyers, so you know what to expect.') + '<div class="cards cards--3">' + TRY.map(function (t) {
        return '<div class="card"><p class="meta">Tryouts</p><h3>' + t.name + '</h3><ul class="ticks">' + t.lines.map(function (l) { return '<li style="font-weight:500;font-size:.93rem">' + esc(l) + '</li>'; }).join('') + '</ul><div class="foot">' + flyBtn(t.id, 'ICE ' + t.name + ' tryouts flyer') + '</div></div>';
      }).join('') + '</div>') +
      '<section class="sec dark facets" id="signup"><div class="wrap narrow">' + eyebrow('Tryout sign up') + '<h2>Get on the list</h2><p style="margin:14px 0 6px;color:#c7d5e2">A few quick questions and your player is on the list.</p>' +
      '<form class="form sample-form" id="tryForm" data-done="You are on the Spring 2027 tryout list.">' +
      stepH(1, 'Player') + '<div class="form__row">' + field('t_first', 'Player first name', 'text', 'required autocomplete="off"') + field('t_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
      '<div><span class="lab">Grade</span><div class="seg" role="radiogroup" aria-label="Grade">' + GRADES.map(function (g, i) { return '<label><input type="radio" name="t_grade" value="' + g + '"' + (i === 4 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div></div>' +
      field('t_school', 'School name') +
      stepH(2, 'Location') + '<div class="seg" role="radiogroup" aria-label="Location">' + ['North (Niles area)', 'Far-North (Gurnee area)', 'Both'].map(function (g, i) { return '<label><input type="radio" name="t_loc" value="' + g + '"' + (i === 0 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>' +
      stepH(3, 'Parent or guardian') + '<div class="form__row">' + field('t_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + field('t_cell', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>' + field('t_email', 'Email', 'email', 'required autocomplete="email"') +
      '<button class="btn btn--ball" type="submit">Sign up for tryouts</button>' + formNote() + '</form></div></section>';
  };

  var REG = [
    { id: 'ms', name: 'Travel team, 2nd to 8th grade', sub: 'One practice a week, four shootouts or tournaments', fee: 930 },
    { id: 'flex', name: 'Flex, 2nd to 8th grade', sub: 'One practice a week, two tournaments', fee: 450 },
    { id: 'hs', name: 'High school, 9th to 12th grade', sub: 'One practice a week, four shootouts or tournaments', fee: 1130 }
  ];
  P.register = function () {
    return ph('Register', 'After tryouts, players commit to their team online. This sample shows the club\'s player confirmation as one short form with the season cost worked out as you go.') +
      sec('', '<div class="cols"><div><form class="form sample-form" id="regForm" data-done="Your spot is confirmed.">' +
        stepH(1, 'Player and team') + '<div class="form__row">' + field('r_first', 'Player first name', 'text', 'required autocomplete="off"') + field('r_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        select('r_team', 'Team', D.teams.map(function (t) { return t.label + ' (' + t.title + ')'; })) +
        stepH(2, 'Season option') + '<div class="opts">' + REG.map(function (r, i) { return '<label class="opt"><input type="radio" name="r_opt" value="' + r.fee + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + r.name + '</b><small>' + r.sub + '</small></span><i>' + money(r.fee) + '</i></label>'; }).join('') + '</div>' +
        stepH(3, 'Extras') + '<div class="opts"><label class="opt"><input type="checkbox" id="r_uni"><span><b>New player uniform package</b><small>Two uniforms, shooting shirt, practice jersey, backpack, sweatsuit and hoodie</small></span><i>' + money(250) + '</i></label><label class="opt"><input type="checkbox" id="r_try" checked><span><b>I paid the $30 tryout fee</b><small>The tryout fee applies to the season cost</small></span><i>minus $30</i></label></div>' +
        '<div class="total"><span>Season total<small>Due at the first team practice, payable to Illinois Central Elite</small></span><b id="r_total">$900</b></div>' +
        stepH(4, 'Parent or guardian') + '<div class="form__row">' + field('r_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + field('r_cell', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>' + field('r_email', 'Email', 'email', 'required autocomplete="email"') +
        '<button class="btn btn--ball" type="submit">Confirm my player</button>' + formNote() + '</form></div>' +
        '<div>' + eyebrow('Fall 2026 costs') + '<div class="kv"><div><p class="k">2nd to 8th grade</p><p class="v">$930. Flex option $450.</p></div><div><p class="k">9th to 12th grade</p><p class="v">$1,130.</p></div><div><p class="k">Uniform package</p><p class="v">$250 for all new players: two ICE uniforms, ICE shooting shirt, practice jersey, backpack, sweatsuit and hoodie.</p></div><div><p class="k">How to pay</p><p class="v">The club collects the team fee at the first team practice, payable to Illinois Central Elite. Payment plans are available upon request.</p></div></div>' +
        '<p class="note" style="margin-top:12px">Costs are from the club\'s Fall 2026 team pages and flyer. No card details are asked for on this sample.</p>' +
        '<div style="margin-top:22px">' + pic('uniforms', null, null, '', true) + '<p class="cap">ICE white and Carolina blue uniforms. <a href="' + C.gear + '" target="_blank" rel="noopener">ICE gear store</a></p></div></div></div>');
  };

  P.camps = function () {
    var maxG = 12;
    return ph('Camps and clinics', 'Optimum Performance runs skills camps, clinics and Breakfast Club workouts all year for boys and girls. You do not have to play for ICE to come.') +
      sec('', '<div class="split"><div>' + pic('camp26', '16/10', '50% 50%', 'pic--cut', false, true) + '<p class="cap">Photo from the club\'s 2026 All-Around Spring Skills Camp flyer.</p></div><div>' + eyebrow('About the trainer') + '<h2>Coach Octavius Parker</h2><p style="margin-top:14px">Octavius Parker has been an AAU coach and primary trainer for over 20 years and has worked with young athletes of all ages and skill levels, including elite players on the high school, college and professional circuit.</p><p>His company, Optimum Performance, builds skills and teaches players the right way to see different game situations so they can progress and compete at the highest levels.</p><div class="btns" style="margin-top:18px"><a class="btn btn--ball" href="#signup">Sign up for a camp</a><a class="btn btn--ghost" href="training.html">Individual training</a></div></div></div>') +
      '<section class="sec dark facets" id="signup"><div class="wrap narrow">' + eyebrow('Camp sign up') + '<h2>Pick your sessions</h2><p style="margin:14px 0 6px;color:#c7d5e2">The four spring camps below use the 2026 formats and prices. 2027 dates are not set yet, so the dates here are ' + smp('Sample dates') + '</p>' +
      '<form class="form" id="campForm">' +
      stepH(1, 'Player\'s grade') + '<div class="seg" role="radiogroup" aria-label="Grade">' + GRADES.map(function (g, i) { return '<label><input type="radio" name="c_grade" value="' + (i + 2) + '"' + (i === 4 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>' +
      stepH(2, 'Tap the sessions you want') + '<div id="campSessions"></div>' +
      '<div class="total"><span>Running total<small id="campNote">Pick at least one session</small></span><b id="campTotal">$0</b></div>' +
      stepH(3, 'Player and parent') + '<div class="form__row">' + field('c_first', 'Player first name', 'text', 'required autocomplete="off"') + field('c_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="form__row">' + field('c_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + field('c_cell', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>' + field('c_email', 'Email', 'email', 'required autocomplete="email"') +
      '<p class="err" id="campErr" hidden>Pick at least one session first.</p><button class="btn btn--ball" type="submit">Reserve my spot</button>' +
      '<p class="form__note">OP camps are pay at the first session, by cash or check payable to Optimum Performance. Bring your own basketball. Sample form on a sample site: nothing is sent or saved, and there are no card fields.</p></form></div></section>' +
      sec('sec--frost', head('2026', 'What OP ran this year', 'Real camps, dates and prices from the club\'s flyers. Tap a flyer to see the original.') + '<div class="cards cards--3">' + D.camps.map(function (c) {
        return '<div class="card"><p class="meta">' + esc(c.who) + '</p><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p><dl><div><dt>When</dt><dd>' + esc(c.when) + '</dd></div><div><dt>Where</dt><dd>' + esc(c.where) + '</dd></div><div><dt>Cost</dt><dd><b>' + esc(c.cost) + '</b></dd></div></dl><div class="foot">' + flyBtn(c.flyer, c.name + ' flyer') + '</div></div>';
      }).join('') + '</div>') +
      sec('', '<div class="split split--rev"><div>' + pic('opskills', null, null, 'pic--cut', false) + '<p class="cap">Optimum Performance skills session.</p></div><div>' + eyebrow('Questions') + '<h2>Talk to Coach Parker</h2><p style="margin-top:14px">For camp questions call <a href="' + tel(C.octavius) + '">' + C.octavius + '</a> or email <a href="mailto:' + C.opEmail + '">' + C.opEmail + '</a>.</p><div class="btns" style="margin-top:18px"><a class="btn" href="training.html">Individual training</a><a class="btn btn--ghost" href="gyms.html">Gyms</a></div></div></div>');
  };

  var LESS = [{ name: 'One hour lesson', sub: 'One on one with an OP or ICE coach', fee: 100 }, { name: 'Five lesson package', sub: 'Five one hour lessons, $80 a lesson', fee: 400 }];
  var LGYMS = ['Advocate Condell Centre Club, Gurnee', 'Golfview Recreation Center, Niles', 'Highwood Recreation Center, Highwood'];
  P.training = function () {
    return ph('Individual training', 'Private one on one lessons with Optimum Performance and ICE coaches, for boys and girls from 1st to 12th grade. Sessions are booked ahead, first come first served.') +
      sec('', '<div class="cols"><div>' + eyebrow('Book a lesson') + '<h2>Request training</h2><form class="form sample-form" id="lessonForm" data-done="Your training request is ready." style="margin-top:8px">' +
        stepH(1, 'Lesson package') + '<div class="opts">' + LESS.map(function (l, i) { return '<label class="opt"><input type="radio" name="l_opt" value="' + l.fee + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + l.name + '</b><small>' + l.sub + '</small></span><i>' + money(l.fee) + '</i></label>'; }).join('') + '</div>' +
        stepH(2, 'Where') + '<div class="seg" role="radiogroup" aria-label="Location">' + ['Gurnee', 'Niles', 'Highwood'].map(function (g, i) { return '<label><input type="radio" name="l_loc" value="' + g + '"' + (i === 0 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>' +
        '<div class="total"><span>Lesson total<small>Paid to your coach. Nothing is charged here.</small></span><b id="l_total">$100</b></div>' +
        stepH(3, 'Player and parent') + '<div class="form__row">' + field('l_first', 'Player first name', 'text', 'required autocomplete="off"') + field('l_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="form__row">' + select('l_grade', 'Grade', ['1st'].concat(GRADES)) + field('l_school', 'School name') + '</div>' +
        '<div class="form__row">' + field('l_parent', 'Parent or guardian name', 'text', 'required autocomplete="name"') + field('l_cell', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>' + field('l_email', 'Email', 'email', 'required autocomplete="email"') +
        '<button class="btn btn--ball" type="submit">Request training</button>' + formNote() + '</form></div>' +
        '<div>' + eyebrow('Lesson prices') + '<div class="kv"><div><p class="k">One hour lesson</p><p class="v"><b>$100</b></p></div><div><p class="k">Five one hour lessons</p><p class="v"><b>$400</b></p></div><div><p class="k">Where</p><p class="v">' + LGYMS.join('<br>') + '</p></div><div><p class="k">Schedule by phone</p><p class="v">Coach Parker: <a href="' + tel(C.octavius) + '">' + C.octavius + '</a><br>Coach Davis: <a href="' + tel(C.brian) + '">' + C.brian + '</a></p></div></div>' +
        '<p class="note" style="margin-top:12px">Prices and gyms are from the club\'s Individual-Group Training page.</p>' +
        '<div style="margin-top:22px"><a class="mini" href="coaches.html#parker">' + face(coach('parker')) + '<div><b>Octavius Parker</b><span>Owner, Optimum Performance</span></div></a><a class="mini" href="coaches.html#skinner">' + face(coach('skinner')) + '<div><b>Mike Skinner</b><span>Coach and personal trainer at ICE</span></div></a><a class="mini" href="coaches.html#evans">' + face(coach('evans')) + '<div><b>Dewayne Evans</b><span>Coach and skills trainer</span></div></a></div></div></div>') +
      sec('dark facets', '<div class="split"><div>' + eyebrow('Group work') + '<h2>Rather train in a group?</h2><p style="margin-top:14px;color:#c7d5e2">OP camps, clinics and Breakfast Club mornings run $25 to $40 a session.</p><div class="btns" style="margin-top:18px"><a class="btn btn--ball" href="camps.html">Camps and clinics</a></div></div><div>' + pic('camp26', '16/10', '50% 50%', 'pic--cut', true) + '</div></div>');
  };

  P.coaches = function () {
    var own = D.coaches.slice(0, 2), staff = D.coaches.slice(2);
    function teamsOf(c) { var ts = D.teams.filter(function (t) { return t.coaches.indexOf(c.id) > -1; }); return ts.length ? '<p class="tm">Fall 2026: ' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.label) + '</a>'; }).join('') + '</p>' : ''; }
    return ph('Coaches and about', 'Illinois Central Elite AAU travel teams are for players who want to improve their basketball skills and their basketball IQ. By the end of each season your player will show real strides in both.') +
      '<section class="sec dark" style="background:var(--ink)"><div class="wrap">' + head('Ownership', 'Brian Davis and Octavius Parker', 'ICE is co-owned by Brian Davis and Octavius Parker, back together in the gym coaching travel teams.') + '<div class="owners">' + own.map(function (c) {
        return '<div class="owner" id="' + c.id + '">' + face(c) + '<div><h3>' + esc(c.name) + '</h3><p class="role">' + esc(c.role) + '</p>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<a class="tel" href="' + tel(c.id === 'davis' ? C.brian : C.octavius) + '">' + (c.id === 'davis' ? C.brian : C.octavius) + '</a></div></div>';
      }).join('') + '</div></div></section>' +
      sec('', head('Coaching staff', staff.length + ' coaches', 'The staff has more than 25 years of experience coaching travel teams and training players. Skill training plus experienced coaching is the ICE formula.') + '<div class="coaches">' + staff.map(function (c) {
        return '<div class="coach" id="' + c.id + '">' + face(c, 'pic--cut') + '<div><h3>' + esc(c.name) + '</h3><p class="role">' + esc(c.role) + '</p>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + teamsOf(c) + '</div></div>';
      }).join('') + '</div>') +
      sec('sec--frost', head('Partners', 'Who ICE works with') + '<div class="partners">' + D.partners.map(function (p) { return '<img src="img/partners/' + p[0] + '.png" alt="' + esc(p[1]) + '" loading="lazy">'; }).join('') + '</div>') +
      cta('Come see a practice', 'Call Brian at ' + C.brian + ' or Octavius at ' + C.octavius + '.');
  };

  P.gyms = function () {
    var main = D.gyms.filter(function (g) { return g.use; }), rest = D.gyms.filter(function (g) { return !g.use; });
    function row(g) { var a = g.name + ', ' + g.addr + ', ' + g.city; return '<div class="gym"><div><b>' + esc(g.name) + '</b><span>' + esc(g.addr) + ', ' + esc(g.city) + '</span>' + (g.use ? '<em>' + esc(g.use) + '</em>' : '') + '</div><a href="' + map(a) + '" target="_blank" rel="noopener">Directions</a></div>'; }
    return ph('Gyms', 'ICE does not have one home gym. Teams practice and play across the north suburbs and Lake County. Tap any gym for directions.') +
      sec('', head('Home base', 'Practice and tryout gyms') + '<div class="gyms">' + main.map(row).join('') + '</div>') +
      sec('sec--frost', head('Game sites', 'More gyms on the club\'s list') + '<div class="gyms">' + rest.map(row).join('') + '</div><p class="note" style="margin-top:14px">Addresses are from the club\'s locations page and team pages.</p>');
  };

  P.photos = function () {
    var years = [], g = D.gallery.filter(function (x) { return x[0] !== 'uniforms'; });
    g.forEach(function (x) { if (years.indexOf(x[4]) < 0) years.push(x[4]); });
    years.sort(function (a, b) { return b - a; });
    function camp(x) { return x[0] === 'camp26' || x[0] === 'opskills' ? 1 : 0; }
    g = g.slice().sort(function (a, b) { return camp(a) - camp(b) || b[4] - a[4]; });
    return ph('Photos', 'Champion team photos from the club\'s own trophy case and Facebook page. Tap any photo to see it full size.') +
      sec('', '<div class="filter" role="group" aria-label="Filter by year"><button type="button" aria-pressed="true" data-y="all">All</button>' + years.map(function (y) { return '<button type="button" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="gal" id="gal">' + g.map(function (x, i) { return '<figure data-y="' + x[4] + '">' + pic(x[0], null, null, '', true, i < 4) + '<figcaption>' + x[4] + '. ' + esc(x[3]) + '</figcaption></figure>'; }).join('') + '</div>' +
        '<p class="note" style="margin-top:16px">More recent photos are on the club\'s <a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> and <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a>.</p>');
  };

  P.news = function () {
    return ph('News', 'Tryouts, camps and results from the club\'s own posts, newest first.') +
      sec('', D.news.map(function (n) {
        var media = n.flyer ? '<button class="fly" type="button" data-fly="' + n.flyer + '" data-cap="' + esc(n.t) + '" aria-label="Open flyer: ' + esc(n.t) + '"><div class="pic"><img src="img/flyers/' + n.flyer + '.webp" alt="' + esc(n.t) + ' flyer" loading="lazy"></div></button>' : n.logo ? '<div class="newslogo"><img src="img/logo.png" alt="Illinois Central Elite logo" width="512" height="512" loading="lazy"></div>' : pic(n.photo, '4/3', '50% 35%', '', true);
        return '<article class="newsitem"><div>' + media + '</div><div><time datetime="' + n.d + '">' + longDate(n.d) + '</time><h3>' + esc(n.t) + '</h3><p>' + esc(n.p) + '</p>' + (n.flyer ? '<p style="margin-top:10px">' + flyBtn(n.flyer, n.t) + '</p>' : '') + '</div></article>';
      }).join(''));
  };

  P.contact = function () {
    return ph('Contact', 'Call or email the owners directly, or send a note with the form.') +
      sec('', '<div class="contacts"><div class="cbox"><h3>Brian Davis</h3><p class="role">Co-Founder and Co-Owner</p><a class="big" href="' + tel(C.brian) + '">' + C.brian + '</a><p style="margin-top:8px"><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
        '<div class="cbox"><h3>Octavius Parker</h3><p class="role">Co-Founder and Co-Owner. Optimum Performance</p><a class="big" href="' + tel(C.octavius) + '">' + C.octavius + '</a><p style="margin-top:8px"><a href="mailto:' + C.opEmail + '">' + C.opEmail + '</a></p></div></div>' +
        '<p class="note" style="margin-top:12px">Fax: ' + C.fax + '. Follow the club on <a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a>, <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a>, <a href="' + C.x + '" target="_blank" rel="noopener">X</a> and <a href="' + C.yt + '" target="_blank" rel="noopener">YouTube</a>.</p>') +
      sec('sec--frost', '<div class="narrow">' + eyebrow('Send a note') + '<h2>Contact us</h2><form class="form sample-form" style="margin-top:16px" data-done="Thanks. Your message is ready for the club."><div class="form__row">' + field('m_name', 'Name', 'text', 'required autocomplete="name"') + field('m_email', 'Email address', 'email', 'required autocomplete="email"') + '</div><div class="fld"><label for="m_about">What is it about?</label><select id="m_about"><option>Tryouts</option><option>A team or roster</option><option>Camps and clinics</option><option>Individual training</option><option>Something else</option></select></div><div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" required></textarea></div><button class="btn btn--ball" type="submit">Send message</button>' + formNote() + '</form></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var drawer = document.getElementById('drawer'), mb = document.querySelector('.hd__menu');
  function setMenu(o) { drawer.classList.toggle('is-open', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) drawer.querySelector('.drawer__x').focus(); }
  mb.addEventListener('click', function () { setMenu(true); });
  drawer.querySelector('.drawer__x').addEventListener('click', function () { setMenu(false); mb.focus(); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p'), lbList = [], lbI = 0;
  function lbShow() { var it = lbList[lbI]; lbImg.src = it[0]; lbImg.alt = it[1]; lbCap.textContent = it[1]; lb.querySelector('.lb__nav--p').hidden = lb.querySelector('.lb__nav--n').hidden = lbList.length < 2; }
  function lbOpen(list, i) { lbList = list; lbI = i; lbShow(); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); }
  function lbClose() { lb.classList.remove('is-open'); document.body.style.overflow = ''; lbImg.removeAttribute('src'); }
  function photoList() { var ids = []; document.querySelectorAll('.pic[data-full]').forEach(function (p) { if (p.offsetParent !== null && ids.indexOf(p.getAttribute('data-full')) < 0) ids.push(p.getAttribute('data-full')); }); return ids; }
  function openPhoto(el) { var ids = photoList(), id = el.getAttribute('data-full'); lbOpen(ids.map(function (x) { var g = gp(x); return [psrc(x), g[4] + '. ' + g[3]]; }), Math.max(0, ids.indexOf(id))); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest('.pic[data-full]'); if (p) { openPhoto(p); return; }
    var f = e.target.closest('[data-fly]'); if (f) { lbOpen([['img/flyers/' + f.getAttribute('data-fly') + '.webp', f.getAttribute('data-cap') + ' (the club\'s own flyer)']], 0); return; }
    if (e.target === lb || e.target.closest('.lb__x')) lbClose();
    if (e.target.closest('.lb__nav--p')) { lbI = (lbI - 1 + lbList.length) % lbList.length; lbShow(); }
    if (e.target.closest('.lb__nav--n')) { lbI = (lbI + 1) % lbList.length; lbShow(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (lb.classList.contains('is-open')) lbClose(); else if (drawer.classList.contains('is-open')) setMenu(false); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openPhoto(e.target); }
    if (lb.classList.contains('is-open') && lbList.length > 1) { if (e.key === 'ArrowLeft') { lbI = (lbI - 1 + lbList.length) % lbList.length; lbShow(); } if (e.key === 'ArrowRight') { lbI = (lbI + 1) % lbList.length; lbShow(); } }
  });

  /* sample forms: show a confirmation, send nothing */
  function finish(form, h, p) { var box = document.createElement('div'); box.innerHTML = doneBox(h, p); form.replaceWith(box.firstChild); var d = document.querySelector('.done'); if (d) { d.focus(); d.scrollIntoView({ block: 'center' }); } }
  document.querySelectorAll('form.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); finish(f, f.getAttribute('data-done') || 'Thanks.', 'On the real site this would go straight to the club and you would get a confirmation by email.'); });
  });

  /* filters */
  var board = document.getElementById('board');
  document.querySelectorAll('.filter button').forEach(function (b) {
    b.addEventListener('click', function () {
      b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.getAttribute('data-f'), y = b.getAttribute('data-y');
      if (f && board) board.querySelectorAll('tbody tr').forEach(function (r) { r.hidden = f !== 'all' && r.getAttribute('data-t') !== f; });
      if (y) document.querySelectorAll('#gal figure').forEach(function (r) { r.hidden = y !== 'all' && r.getAttribute('data-y') !== y; });
    });
  });

  /* register total */
  var rf = document.getElementById('regForm');
  if (rf) {
    var rcalc = function () { var v = +rf.querySelector('input[name="r_opt"]:checked').value + (document.getElementById('r_uni').checked ? 250 : 0) - (document.getElementById('r_try').checked ? 30 : 0); document.getElementById('r_total').textContent = money(v); };
    rf.addEventListener('change', rcalc); rcalc();
  }
  var lf = document.getElementById('lessonForm');
  if (lf) lf.addEventListener('change', function () { document.getElementById('l_total').textContent = money(+lf.querySelector('input[name="l_opt"]:checked').value); });

  /* camp sign up: grade, sessions, running total */
  var cf = document.getElementById('campForm');
  if (cf) {
    var holder = document.getElementById('campSessions'), picked = {};
    var grade = function () { return +cf.querySelector('input[name="c_grade"]:checked').value; };
    var draw = function () {
      var g = grade();
      holder.innerHTML = D.signup.map(function (c) {
        var ok = g >= c.grades[0] && g <= c.grades[1];
        return '<div style="margin-top:14px"><p class="lab" style="margin-bottom:8px">' + esc(c.name) + ' <span style="font-weight:600;letter-spacing:0;text-transform:none;opacity:.8">' + GRADES[c.grades[0] - 2] + ' to ' + GRADES[c.grades[1] - 2] + ' grade. ' + (c.sessions.length > 1 ? money(c.full) + ' for all ' + c.sessions.length + ', or ' + money(c.per) + ' each' + (c.perSample ? ' (single session price is a sample)' : '') : money(c.full)) + '</span></p>' +
          (ok ? '<div class="opts">' + c.sessions.map(function (s, i) { var k = c.id + i; return '<label class="opt"><input type="checkbox" data-c="' + c.id + '" data-k="' + k + '"' + (picked[k] ? ' checked' : '') + '><span><b>' + dayDate(s[0]) + '</b><small>' + s[1] + '. ' + esc(c.where) + '</small></span><i>' + money(c.per) + '</i></label>'; }).join('') + '</div>' : '<p class="form__note">Not offered for this grade.</p>') + '</div>';
      }).join('');
      calc();
    };
    var calc = function () {
      var total = 0, n = 0, saved = 0, g = grade();
      D.signup.forEach(function (c) {
        if (g < c.grades[0] || g > c.grades[1]) return;
        var k = 0; c.sessions.forEach(function (s, i) { if (picked[c.id + i]) k++; });
        n += k; var cost = Math.min(k * c.per, c.full); saved += k * c.per - cost; total += cost;
      });
      document.getElementById('campTotal').textContent = money(total);
      document.getElementById('campNote').textContent = n ? n + (n === 1 ? ' session' : ' sessions') + (saved ? '. Full camp price saves ' + money(saved) : '') : 'Pick at least one session';
      return n;
    };
    cf.addEventListener('change', function (e) {
      if (e.target.name === 'c_grade') { draw(); return; }
      var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) { picked[k] = e.target.checked; calc(); document.getElementById('campErr').hidden = true; }
    });
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!calc()) { var er = document.getElementById('campErr'); er.hidden = false; er.scrollIntoView({ block: 'center' }); return; }
      finish(cf, 'Spot reserved: ' + document.getElementById('campTotal').textContent, 'On the real site Coach Parker would get your sessions and you would get a confirmation by email. You pay at the first session.');
    });
    draw();
  }

  /* sample team switcher on schedule page only changes the pressed button */
  if (location.hash) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 60); }
})();
