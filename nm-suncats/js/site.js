/* New Mexico Suncats sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.NMS, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function rays() { return '<span class="rays" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + rays() + '<span>' + t + '</span></p>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.name; }
  function gphoto(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0] || [id, 4, 3, '']; }
  function pic(id, w, h, alt, zoom, eager) {
    var src = 'img/photos/' + id + '.webp';
    return '<div class="pic" style="aspect-ratio:' + w + '/' + h + '"' + (zoom ? ' data-full="' + src + '" data-cap="' + esc(alt) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '"' + (eager ? '' : ' loading="lazy"') + '></div>';
  }
  function gpic(id, zoom) { var g = gphoto(id); return pic(g[0], g[1], g[2], g[3], zoom); }
  function initials(n) { var p = n.replace(/"[^"]*"/g, '').trim().split(/\s+/); return (p[0][0] + p[p.length - 1][0]).toUpperCase(); }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['camps.html', 'Camps'], ['facility.html', 'Facility'], ['about.html', 'About']];
  var MORE = [['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="New Mexico Suncats home"><img src="img/logo.png" alt="" width="224" height="224"><div><b>NM Suncats</b><span>Fastpitch Academy</span></div></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--gold btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Email the club: <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__in">' +
      '<img class="ft__logo" src="img/mark-gold.png" alt="" width="900" height="900" loading="lazy">' +
      '<div class="ft__links">' + [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['facility.html', 'Facility'], ['news.html', 'News'], ['contact.html', 'Contact']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<a href="mailto:' + C.email + '">' + C.email + '</a>' +
      '</div><p class="ft__note">Sample site built for New Mexico Suncats by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function phero(title, sub, crumb, eb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">' + crumb[1] + '</a></p>' : '') + eyebrow(eb || C.full) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function shd(eb, h2, p, right) { return '<div class="sec__hd"><div>' + eyebrow(eb) + '<h2>' + h2 + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (right || '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function teamOpts() { return D.teams.map(tname); }

  function tcard(t) {
    var has = t.roster ? 'Roster posted' : 'Team page';
    return '<a class="tcard' + (t.roster ? ' tcard--has' : '') + '" href="team.html?id=' + t.id + '" data-age="' + t.age + '"><b>' + t.age + '</b><div><span>' + esc(t.name) + '</span><small>' + has + '</small></div></a>';
  }
  function teamGrid() {
    var ages = ['All', '8U', '10U', '12U', '14U', '16U', '18U'];
    return '<div class="ages" role="group" aria-label="Filter teams by age">' + ages.map(function (a, i) { return '<button type="button" data-agef="' + a + '" aria-pressed="' + (i === 0) + '">' + a + '</button>'; }).join('') + '</div>' +
      '<div class="tgrid" id="tgrid">' + D.teams.map(tcard).join('') + '</div>';
  }
  function commitCard(c, compact) {
    var face = c.photo ? '<img src="' + c.photo + '" alt="' + esc(c.name) + '" width="640" height="800" loading="lazy">' : '<div class="ccard__ini" aria-hidden="true">' + initials(c.name) + '</div>';
    return '<div class="ccard' + (compact === true ? (c.photo ? ' ccard--feat' : ' ccard--ini') : '') + '"><div class="pic">' + face + '</div><div class="ccard__tx"><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span>' + (c.cls ? '<small>Class of ' + c.cls + '</small>' : '') + '</div></div>';
  }
  function playerCard(p, link) {
    var face = p.photo ? '<img src="img/players/' + p.photo + '.webp" alt="' + esc(p.name) + '" width="640" height="800" loading="lazy">' : '<div class="ccard__ini" aria-hidden="true">' + initials(p.name) + '</div>';
    var inner = '<div class="pic">' + face + (p.num ? '<span class="ccard__num">#' + p.num + '</span>' : '') + '</div><div class="ccard__tx"><b>' + esc(p.name) + (p.sample ? ' ' + smp() : '') + '</b><span>' + [p.pos, p.bt ? 'B/T ' + p.bt : ''].filter(Boolean).join(' · ') + '</span>' + (p.cls ? '<small>Class of ' + p.cls + '</small>' : '') + '</div>';
    return link ? '<a class="ccard" href="player.html?id=' + p.id + '" data-cls="' + (p.cls || '') + '">' + inner + '</a>' : '<div class="ccard">' + inner + '</div>';
  }
  function person(f) {
    return '<div class="person"><div class="pic"><img src="' + f.photo + '" alt="' + esc(f.name) + '" width="360" height="450" loading="lazy" style="object-position:50% 20%"></div><div><h3>' + f.name + '</h3><small>' + f.role + '</small><a href="' + tel(f.phone) + '">' + f.phone + '</a><a href="mailto:' + f.email + '">' + f.email + '</a></div></div>';
  }
  function factsBlock() {
    return '<div class="facts">' + D.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div><p class="facts__src">Numbers as the club prints them on nmsuncats.com.</p>';
  }
  function titleCards(list) {
    return '<div class="titles">' + list.map(function (t) { return '<div class="title' + (t.photo[1] / t.photo[2] > 1.15 ? ' title--wide' : '') + '">' + pic(t.photo[0], t.photo[1], t.photo[2], t.title + ', ' + t.year, true) + '<div class="title__tx"><small>' + t.year + '</small><h3>' + t.title + '</h3><p>' + t.note + '</p></div></div>'; }).join('') + '</div>';
  }
  function capPic(id) { return '<div>' + gpic(id, true) + '<p class="cap">' + gphoto(id)[3] + '</p></div>'; }
  function seasonRows() { return '<div class="rows">' + D.season.map(function (r) { return '<div class="row"><b>' + r[0] + '</b><span>' + r[1] + '<small>' + r[2] + '</small></span></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">From the club\'s Facebook page.</p>'; }
  var SAMPLE_PLAYER = { id: 'sample', name: 'Sample Player', num: '00', cls: '2028', pos: 'SS/2B', bt: 'R/R', team: '16u-gandert-gold', photo: '', sample: true };

  var P = {};

  P.home = function () {
    var commits = D.commits.slice(0, 4);
    return '<section class="hero"><img class="hero__mark" src="img/mark-gold.png" alt="" width="900" height="900"><div class="hero__in">' +
      '<div><div class="hero__top"><img src="img/mark-gold.png" alt="New Mexico Suncats SC logo" width="900" height="900"><p>Albuquerque, New Mexico<br>Girls fastpitch, 8U to 18U<br>Established 2018</p></div>' +
      '<h1>New Mexico Suncats<em>Fastpitch Academy</em></h1>' +
      '<p class="hero__sub">A nonprofit, college prep softball club. ' + C.tagline + '</p>' +
      '<div class="btns"><a class="btn btn--gold" href="teams.html">See the 13 teams</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div>' +
      '<div class="hero__photo">' + pic('champs3', 1080, 688, 'The 14U, 16U and 18U Suncats with their 2024 state championship plaques', false, true) +
      '<div class="hero__cap">' + rays() + '<span>2024 New Mexico state champions at 14U, 16U and 18U</span></div></div>' +
      '</div></section>' +

      sec('', shd('This season', 'Suncats, <em>right now</em>', '', '<a class="more" href="photos.html">All photos</a>') +
        '<div class="season">' + capPic('team-utep-915-flag') + capPic('team-14u-jaramillo-pacheco') + '</div>' + seasonRows()) +

      sec('sec--sand', factsBlock()) +

      sec('', shd('Teams', 'Thirteen teams, <em>one club</em>', 'Tap an age to find your team. Rosters, titles and photos live on each team page.', '<a class="more" href="teams.html">All teams</a>') + teamGrid()) +

      sec('navy', shd('Titles', 'Rings, banners and <em>berths</em>', 'Highlights from the club\'s own team pages. Tap a photo to see it full size.', '<a class="more" href="schedule.html">Schedule and results</a>') + titleCards(D.titles)) +

      sec('', '<div class="split split--wide"><div>' + eyebrow('College prep') + '<p class="quote">' + C.values + '</p><p>' + C.who + '</p><div class="btns" style="margin-top:18px"><a class="btn btn--navy" href="commits.html">College commitments</a><a class="btn btn--line" href="players.html">Players board</a></div></div>' +
        '<div class="cgrid" style="grid-template-columns:1fr 1fr">' + commits.map(function (c) { return commitCard(c); }).join('') + '</div></div>') +

      sec('ink', shd('Coming in 2027', 'The state\'s first softball <em>training center</em> built for girls', 'Announced ' + D.center.date + '.') +
        '<div class="points">' + D.center.points.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>' +
        '<div class="btns" style="margin-top:22px"><a class="btn btn--gold" href="facility.html">See the plan</a><a class="btn btn--line" href="facility.html#give">Support the build</a></div>') +

      sec('sec--sand', '<div class="split"><div>' + gpic('dugout', true) + '</div><div>' + eyebrow('Camps and cages') + '<h2 style="font-size:clamp(30px,8vw,44px);margin-bottom:14px">College coaches come <em>to us</em></h2><p>The Suncats line up camps and scrimmages with college programs. The most recent, the ENMU Camp on ' + D.camp.last.date + ', ran at Los Altos Field for a $40 donation per athlete.</p><p>Four batting cages are on the club\'s booking calendar too.</p><div class="btns" style="margin-top:16px"><a class="btn btn--navy" href="camps.html">Camps</a><a class="btn btn--line" href="facility.html#cages">Book a cage</a></div></div></div>') +

      sec('', shd('Talk to us', 'Run by the people <em>who started it</em>', 'Call or text a co-founder, or write to <a href="mailto:' + C.email + '">' + C.email + '</a>.') + '<div class="people">' + D.founders.map(person).join('') + '</div>');
  };

  P.teams = function () {
    return phero('Teams', 'Thirteen Suncats teams from 8U to 18U, all playing under one club and one standard.') +
      sec('sec--sand', teamGrid() + '<p class="note" style="margin-top:16px">Team names as the club lists them. A turquoise edge means the roster is posted.</p>') +
      sec('', '<div class="split"><div>' + gpic('two-teams', true) + '</div><div><p class="quote">' + C.quote + '</p><p>' + C.coachesLine + '</p><a class="more" href="about.html">About the club</a></div></div>');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], out = '', r = t.roster;
    out += phero(tname(t), t.alt ? 'Also listed by the club as ' + t.alt + '.' : 'New Mexico Suncats, ' + t.age + ' fastpitch.', ['teams.html', 'All teams'], 'Suncats ' + t.age);
    if (t.photo || t.honors) {
      out += sec('', '<div class="split">' + (t.photo ? '<div>' + pic(t.photo[0], t.photo[1], t.photo[2], t.photo[3], true, true) + '<p class="cap">' + t.photo[3] + '</p></div>' : '') +
        (t.honors ? '<div>' + eyebrow('Highlights') + '<ul class="hon">' + t.honors.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul><p class="note" style="margin-top:14px">Results shown are highlights from ' + (t.src || 'the club\'s team page') + '.</p></div>' : '<div><p class="quote">' + C.quote + '</p></div>') + '</div>');
    }
    if (r && t.cards) {
      out += sec('sec--sand', shd('Roster', 'The <em>' + t.name + '</em> roster', 'Photos, numbers and classes as posted on the club\'s team page. Tap a 2027 or 2028 player for her recruiting page.') +
        '<div class="cgrid">' + r.map(function (p) {
          var bp = D.players.filter(function (b) { return b.name === p[1]; })[0];
          return playerCard({ id: bp && bp.id, name: p[1], num: p[0], pos: p[2], cls: p[3], bt: p[4], photo: p[5] }, !!bp);
        }).join('') + '</div>');
    } else if (r) {
      var cc = t.commitCol;
      out += sec('sec--sand', shd('Roster', 'The <em>' + t.name + '</em> roster', 'As posted on the club\'s team page.') +
        '<table class="tbl"><thead><tr><th>#</th><th>Player</th>' + (cc ? '<th>Committed to</th>' : '<th>Pos</th><th>Class</th>') + '</tr></thead><tbody>' +
        r.map(function (p) {
          var bp = D.players.filter(function (b) { return b.name === p[1]; })[0];
          var nm = bp ? '<a href="player.html?id=' + bp.id + '">' + esc(p[1]) + '</a>' : esc(p[1]);
          return '<tr><td class="num">' + esc(p[0]) + '</td><td class="nm">' + nm + '</td>' + (cc ? '<td class="col">' + esc(p[2]) + '</td>' : '<td>' + esc(p[2]) + '</td><td>' + esc(p[3]) + '</td>') + '</tr>';
        }).join('') + '</tbody></table>');
    } else {
      out += sec('sec--sand', '<div class="empty">' + eyebrow('Roster') + '<h3>Ready for the ' + tname(t) + ' roster</h3><p>The club has not posted this roster yet. When it does, each player shows here with her number, name, position and grad year, and the coach can update it from a phone.</p><div class="btns"><a class="btn btn--navy btn--sm" href="tryouts.html">Tryouts</a><a class="btn btn--line btn--sm" href="contact.html">Ask about this team</a></div></div>');
    }
    if (t.shots) {
      out += sec('', shd('Photos', 'From the <em>season</em>', '') + '<div class="shots">' + t.shots.map(function (s) { var g = gphoto(s); return '<div>' + pic(g[0], g[1], g[2], g[3], true) + '<p class="cap">' + g[3] + '</p></div>'; }).join('') + '</div>');
    }
    var i = D.teams.indexOf(t), nx = D.teams[(i + 1) % D.teams.length];
    out += sec('navy', '<div class="sec__hd" style="margin:0"><div>' + eyebrow('Next team') + '<h2>' + tname(nx) + '</h2></div><div class="btns"><a class="btn btn--gold" href="team.html?id=' + nx.id + '">Open team page</a><a class="btn btn--line" href="teams.html">All teams</a></div></div>');
    document.title = tname(t) + ' | New Mexico Suncats';
    return out;
  };

  P.players = function () {
    var cls = ['All', '2027', '2028'];
    return phero('Players board', 'For college coaches: Suncats in the 2027 and 2028 classes, exactly as the club lists them. Every member meets the club\'s 3.6 GPA requirement.', null, 'Recruiting') +
      sec('sec--sand', '<div class="ages" role="group" aria-label="Filter by class">' + cls.map(function (c, i) { return '<button type="button" data-clsf="' + c + '" aria-pressed="' + (i === 0) + '">' + (c === 'All' ? 'All classes' : 'Class of ' + c) + '</button>'; }).join('') + '</div>' +
        '<div class="cgrid" id="pgrid">' + D.players.map(function (p) { return playerCard(p, true); }).join('') + playerCard(SAMPLE_PLAYER, true) + '</div>' +
        '<p class="note" style="margin-top:16px">Names, numbers, positions and classes come from the club\'s 16U and 18U roster pages. The card marked Sample shows what a full recruiting page can hold.</p>') +
      sec('navy', '<div class="split"><div>' + eyebrow('College coaches') + '<h2 style="font-size:clamp(28px,7.5vw,42px);margin-bottom:12px">Want to see a <em>Suncat</em> play?</h2><p>The club works with a college recruiting agent, Cheri Naudin of CSA, and streams games through Athletes Go Live. Reach a co-founder directly.</p></div><div class="people">' + D.founders.map(function (f) { return '<div class="person" style="grid-template-columns:1fr;background:#132170;border-color:#2a3a94"><div><h3 style="color:#fff">' + f.name + '</h3><small style="color:#ffd15a">' + f.role + '</small><a href="' + tel(f.phone) + '">' + f.phone + '</a><a href="mailto:' + f.email + '">' + f.email + '</a></div></div>'; }).join('') + '</div></div>');
  };

  P.player = function () {
    var id = qs('id'), p = id === 'sample' ? SAMPLE_PLAYER : (D.players.filter(function (x) { return x.id === id; })[0] || D.players[0]);
    var t = team(p.team), s = p.sample;
    var face = p.photo ? '<img src="img/players/' + p.photo + '.webp" alt="' + esc(p.name) + '" width="640" height="800">' : '<div class="ccard__ini" aria-hidden="true">' + initials(p.name) + '</div>';
    function fact(l, v) { return v ? '<div><small>' + l + '</small><b>' + v + '</b></div>' : ''; }
    var out = phero(esc(p.name) + (s ? ' ' + smp('Sample page') : ''), (p.pos ? p.pos + ', ' : '') + 'class of ' + p.cls + '. ' + tname(t) + '.', ['players.html', 'Players board'], 'Recruiting page');
    out += sec('sec--sand', '<div class="pl"><div class="pl__photo"><div class="pic">' + face + '</div>' + (p.photo ? '<p class="cap">Photo from the club\'s roster page.</p>' : '') + '</div><div>' +
      '<div class="pl__facts">' + fact('Number', '#' + p.num) + fact('Class', p.cls) + fact('Position', p.pos) + fact('Bats / Throws', p.bt) + fact('Team', '<a href="team.html?id=' + t.id + '">' + tname(t) + '</a>') + fact('Club', 'NM Suncats') + '</div>' +
      (s ? '<h3 style="font-size:24px;color:var(--navy);margin:26px 0 10px">Measurables ' + smp() + '</h3><div class="pl__facts">' + fact('Home to first', '2.9 sec') + fact('Overhand velocity', '58 mph') + fact('Exit velocity', '64 mph') + fact('Pop time', '1.9 sec') + '</div>' +
        '<h3 style="font-size:24px;color:var(--navy);margin:26px 0 10px">Where to see her ' + smp() + '</h3><div class="rows">' + D.sampleSchedule.slice(1, 4).map(function (r) { var d = dt(r[0]); return '<div class="row"><b>' + MON[d.getMonth()] + ' ' + d.getDate() + '</b><span>' + r[1] + '<small>' + r[3] + '</small></span></div>'; }).join('') + '</div>' +
        '<p class="note" style="margin-top:14px">This player is made up. Her numbers and dates only show what a family can add to a recruiting page: measurables, a schedule and a coach reference.</p>'
        : '<div class="empty" style="margin-top:18px"><h3>More to come</h3><p style="margin:0">Measurables and a game schedule can be added to this page by the player\'s family and coach. Only what the club already publishes is shown here.</p></div>') +
      '<h3 style="font-size:24px;color:var(--navy);margin:26px 0 10px">Contact her coaches</h3><div class="people">' + D.founders.map(function (f) { return '<div class="person" style="grid-template-columns:1fr"><div><h3>' + f.name + '</h3><small>' + f.role + '</small><a href="' + tel(f.phone) + '">' + f.phone + '</a><a href="mailto:' + f.email + '">' + f.email + '</a></div></div>'; }).join('') + '</div>' +
      '</div></div>');
    document.title = p.name + ' | New Mexico Suncats';
    return out;
  };

  P.commits = function () {
    return phero('College commitments', 'Suncats who are taking the game, and the classroom work behind it, to the next level.', null, 'Alumni') +
      sec('sec--sand', shd('From the 18U roster', 'Nine Suncats, <em>eight colleges</em>', 'Commitments as printed on the club\'s 18U Gold roster page.') +
        '<div class="cgrid cgrid--5">' + D.commits.map(function (c) { return commitCard(c, true); }).join('') + '</div>') +
      sec('navy', '<div class="split"><div>' + eyebrow('Alumni') + '<h2 style="font-size:clamp(30px,8vw,46px);margin-bottom:14px"><em>73 alumni</em> and counting</h2><p>The club counts 73 alumni since it was established in 2018. Its Alumni Commitments page shows these college programs.</p><ul class="chips">' + D.alumniColleges.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div><div>' + gpic('lineup', true) + '</div></div>') +
      sec('', '<div class="split"><div><p class="quote">' + C.values + '</p></div><div><p>' + C.who + '</p><p>Members get a college recruiting agent, Cheri Naudin of CSA, and player profiles in Athletes Go Live for colleges.</p><div class="btns"><a class="btn btn--navy" href="players.html">Players board</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div></div>');
  };

  P.schedule = function () {
    return phero('Schedule and results', 'College camps, scrimmages against college programs, league championships and showcases.') +
      sec('navy', shd('Results', 'Titles and <em>top finishes</em>', 'Results shown are highlights, taken from the club\'s own team pages.') + titleCards(D.titles)) +
      sec('', shd('This season', 'Results and <em>what is next</em>', '') + seasonRows()) +
      sec('sec--sand', shd('Fall 2024', 'What a Suncats <em>fall</em> looks like', 'The last full program the club posted: its Fall 2024 schedule.') +
        '<div class="rows">' + D.fall2024.map(function (r) { return '<div class="row"><b>' + r[0] + '</b><span><span class="tag">' + r[2] + '</span><br>' + r[1] + '</span></div>'; }).join('') + '</div>') +
      sec('', shd('Next up ' + smp(), 'A live <em>calendar</em>', 'These rows are made up. They show how the next season would read once the club enters real dates.') +
        '<div class="rows">' + D.sampleSchedule.map(function (r) { var d = dt(r[0]); return '<div class="row"><b>' + DAY[d.getDay()].slice(0, 3) + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + '</b><span>' + r[1] + ' ' + smp() + '<small>' + r[2] + ' · ' + r[3] + '</small></span></div>'; }).join('') + '</div>');
  };

  P.tryouts = function () {
    return phero('Tryouts', 'Girls from 8U to 18U who want to compete, and who take school as seriously as softball.') +
      sec('', '<div class="split"><div>' + eyebrow('What we look for') + '<p class="quote">' + C.quote + '</p><ul class="ticks"><li>A 3.6 GPA requirement for all members</li><li>College preparatory organization in the Alliance RMFL Fastpitch League</li><li>Over 28 coaches, licensed, insured and Alliance members</li><li>Thirteen teams from 8U to 18U</li></ul></div><div>' + gpic('huddle-teal', true) + '</div></div>') +
      sec('navy', '<div class="split" style="align-items:start"><div>' + eyebrow('Sign up') + '<h2 style="font-size:clamp(30px,8vw,46px);margin-bottom:12px">Ask for a <em>tryout</em></h2><p>The most recent tryout was at Bernalillo High School, 11 AM to 2 PM, for 2032 grad year and older. The next date has not been posted yet, so send a request and the club can follow up.</p><div class="total" style="margin-top:14px"><span>Most recent tryout</span><b style="font-size:19px;white-space:nowrap">Sat, Dec 19, 2026</b></div><p class="cap" style="margin-top:12px">Date from the club\'s Facebook page.</p><p class="cap" style="margin-top:12px">Questions first? Write to <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div>' +
        '<form class="form form--card sample-form" data-what="tryout request">' +
        '<div class="step"><b>1</b><span>Age group</span></div><div class="seg" style="grid-template-columns:repeat(3,1fr)" role="radiogroup" aria-label="Age group">' + ['8U', '10U', '12U', '14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 3 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Player</span></div><div class="two">' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + field('t_class', 'Grad year', 'text', 'inputmode="numeric" placeholder="2030"') + '</div>' + field('t_pos', 'Positions', 'text', 'placeholder="P, SS, OF"') +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div><div class="two">' + field('t_parent', 'Name', 'text', 'required') + field('t_phone', 'Mobile', 'tel', '') + '</div>' + field('t_email', 'Email', 'email', '') +
        '<button class="btn btn--gold" type="submit">Request a tryout</button>' + formNote() + '</form></div>');
  };

  P.register = function () {
    return phero('Register', 'For players who have been offered a spot on a Suncats team.') +
      sec('sec--sand', '<div class="split" style="align-items:start"><div>' + eyebrow('How it works') + '<h2 style="font-size:clamp(28px,7.5vw,40px);margin-bottom:14px;color:var(--navy)">Membership</h2><ul class="ticks"><li>Organizational fee: monthly, through Event Connect</li><li>Suncats uniforms: jerseys, plus pants, stirrups, socks, belt, and visors</li><li>A 3.6 GPA requirement for all members</li><li>Alliance registration and insurance handled by the club</li></ul><div style="margin-top:20px">' + gpic('uniforms', true) + '<p class="cap">NM Suncats uniforms, from the club\'s Team Shop page.</p></div></div>' +
        '<form class="form form--card sample-form" data-what="registration">' +
        '<div class="step"><b>1</b><span>Team</span></div>' + select('r_team', 'Team', teamOpts()) +
        '<div class="step"><b>2</b><span>Player</span></div><div class="two">' + field('r_player', 'Player name', 'text', 'required') + field('r_class', 'Grad year', 'text', 'inputmode="numeric"') + '</div><div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_pant', 'Pant size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' + field('r_num', 'Jersey number, first and second choice', 'text', 'placeholder="7, 21"') +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div><div class="two">' + field('r_parent', 'Name', 'text', 'required') + field('r_phone', 'Mobile', 'tel', '') + '</div>' + field('r_email', 'Email', 'email', '') +
        '<p class="form__note">No payment is taken on this sample. The club bills its monthly fee through Event Connect.</p>' +
        '<button class="btn btn--navy" type="submit">Send registration</button>' + formNote() + '</form></div>');
  };

  P.camps = function () {
    var L = D.camp.last;
    return phero('Camps', 'College coaches on a field in Albuquerque, working with Suncats and local players for a day.') +
      sec('', '<div class="split"><div>' + eyebrow('Most recent camp') + '<h2 style="font-size:clamp(34px,9vw,54px);color:var(--navy);margin-bottom:12px">' + L.name + '</h2><div class="rows">' +
        '<div class="row"><b>When</b><span>' + L.date + '</span></div><div class="row"><b>Where</b><span>' + L.where + '<small>' + L.weather + '</small></span></div><div class="row"><b>Cost</b><span>' + L.priceNote + '</span></div>' +
        D.camp.sessions.map(function (s, i) { return '<div class="row"><b>' + s.time.split(' to ')[0] + '</b><span>' + s.name + '<small>' + s.time + '</small></span></div>' + (i === 0 ? '<div class="row"><b>12:00 PM</b><span>Lunch break<small>12:00 PM to 1:00 PM</small></span></div>' : ''); }).join('') +
        '</div></div><div>' + gpic('lineup', true) + '<p class="cap">Camp details from the club\'s ENMU Camp flyer.</p></div></div>') +
      sec('navy', '<div class="split" style="align-items:start"><div>' + eyebrow('Sign up') + '<h2 style="font-size:clamp(30px,8vw,46px);margin-bottom:12px">Save a spot at the <em>next camp</em></h2><p>The next date has not been announced. This sign up uses the sessions and the $40 donation from the ' + L.date + ' ' + L.name + ' so you can see how it works.</p><p class="cap">Next camp date ' + smp('To be announced') + '</p></div>' +
        '<form class="form form--card sample-form" id="campForm" data-what="camp sign up">' +
        '<div class="step"><b>1</b><span>Player\'s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.camp.ages.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + a.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + a.label + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Tap the sessions she will attend</span></div><div class="sess" id="sess">' + D.camp.sessions.map(function (s) { return '<button type="button" data-sess="' + s.id + '" data-age="' + s.age + '" aria-pressed="false"><span><b>' + s.name + '</b><small>' + s.time + '</small></span><i></i></button>'; }).join('') + '</div>' +
        '<div class="step"><b>3</b><span>How many athletes</span></div><div class="qty"><button type="button" id="qMinus" aria-label="One fewer athlete">-</button><output id="qNum" aria-live="polite">1</output><button type="button" id="qPlus" aria-label="One more athlete">+</button></div>' +
        '<div class="total"><span id="totLine">1 athlete, no session picked yet</span><b id="totAmt">$0</b></div>' +
        '<div class="step"><b>4</b><span>Player and parent</span></div><div class="two">' + field('c_player', 'Player name', 'text', 'required') + select('c_team', 'Current team', ['Not a Suncat yet'].concat(teamOpts())) + '</div><div class="two">' + field('c_parent', 'Parent or guardian', 'text', 'required') + field('c_phone', 'Mobile', 'tel', '') + '</div>' + field('c_email', 'Email', 'email', '') +
        '<button class="btn btn--gold" type="submit">Save my spot</button><p class="form__note">Sample form. Nothing is sent and no donation is collected here.</p></form></div>') +
      sec('sec--sand', shd('Past camps', 'Who has <em>come to town</em>', 'From the club\'s camp flyer and its Fall 2024 schedule.') + '<div class="rows">' + D.camp.past.map(function (r) { return '<div class="row"><b>' + r[0] + '</b><span>' + r[1] + (r[2] ? '<small>' + r[2] + '</small>' : '') + '</span></div>'; }).join('') + '</div>');
  };

  P.facility = function () {
    var X = D.center, days = [], d = new Date(), i;
    for (i = 1; i <= 10; i++) { var n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); days.push(DAY[n.getDay()] + ', ' + MON[n.getMonth()] + ' ' + n.getDate()); }
    return phero('Facility', 'Four batting cages on the booking calendar today, and a training center of our own on the way.') +
      sec('ink', shd('Suncat Fastpitch Academy Training Center', 'New Mexico\'s first softball training facility <em>built for girls</em>', 'From the club\'s press release of ' + X.date + '.') +
        '<div class="points">' + X.points.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>' +
        '<p style="margin:24px 0 10px;font-weight:700;color:#fff">Training planned for the center</p><ul class="chips">' + X.offers.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul>') +
      sec('', '<div class="split" style="align-items:start"><div class="article">' + eyebrow('Press release, ' + X.date) + '<h2>' + X.headline + '</h2>' + X.release.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        '<div id="give"><div class="pic" style="aspect-ratio:1122/1122;max-width:460px" data-full="img/photos/helmets.webp" data-cap="Suncats gold on the fence" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/helmets.webp" alt="Suncats helmets lined up on the fence" width="1122" height="1122" loading="lazy"></div>' +
        '<h3 style="font-size:28px;color:var(--navy);margin:20px 0 10px">Land and Building Fundraiser</h3><p>' + D.news[2].body[0] + '</p><p>The club is a 501(c)(3) nonprofit. Giving runs through its own fundraiser page.</p><div class="btns"><a class="btn btn--gold" href="' + C.fundraiser + '" target="_blank" rel="noopener">Open the club\'s fundraiser page</a></div><p class="note" style="margin-top:10px">That button leaves this sample and opens the club\'s real page.</p></div></div>') +
      sec('sec--sand', '<div class="split" style="align-items:start"><div>' + eyebrow('Batting cages') + '<h2 style="font-size:clamp(30px,8vw,46px);color:var(--navy);margin-bottom:12px">Book a <em>cage</em></h2><p>The club keeps a calendar and a booking page for each of its four cages. Here they are in one place: pick a cage, a day and a time.</p><ul class="ticks"><li>Cage 1, Cage 2, Cage 3 and Cage 4</li><li>One calendar per cage, so teams never double book</li><li>Booked from a phone in under a minute</li></ul><p class="note" style="margin-top:14px">Times below are placeholders ' + smp() + '. The club\'s live hours come from its own calendars.</p></div>' +
        '<form class="form form--card sample-form" data-what="cage request">' +
        '<div class="lbl">Cage</div><div class="seg seg--4 seg--light" role="radiogroup" aria-label="Cage">' + D.cages.map(function (c, i) { return '<label><input type="radio" name="cage" value="' + c + '"' + (i === 0 ? ' checked' : '') + '><span>' + c.replace('Cage ', '') + '</span></label>'; }).join('') + '</div>' +
        '<div class="two">' + select('g_day', 'Day', days) + select('g_time', 'Time (sample hours)', ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']) + '</div>' + select('g_team', 'Team', teamOpts()) +
        '<div class="two">' + field('g_name', 'Your name', 'text', 'required') + field('g_phone', 'Mobile', 'tel', '') + '</div>' +
        '<button class="btn btn--navy" type="submit">Request this time</button>' + formNote() + '</form></div>', 'cages');
  };

  P.about = function () {
    return phero('About the club', 'A 501(c)(3) nonprofit, college preparatory softball organization, established in Albuquerque in 2018.') +
      sec('sec--top', capPic('program-group-photo')) +
      sec('', '<div class="split"><div>' + eyebrow('Who we are') + '<p class="lead">' + C.about + '</p><p>' + C.vision + '</p></div><div>' + gpic('huddle-turf', true) + '</div></div>') +
      sec('sec--sand', factsBlock()) +
      sec('', shd('Co-founders', 'The coaches who <em>started it</em>', C.coachesLine) + '<div class="people">' + D.founders.map(person).join('') + '</div>', 'coaches') +
      sec('navy', '<div class="split" style="align-items:start"><div>' + eyebrow('What members get') + '<h2 style="font-size:clamp(30px,8vw,46px);margin-bottom:14px">More than a <em>jersey</em></h2><p>' + C.who + '</p><p>The organization recently received its nonprofit 501(c)(3) status, so it can raise funds and take donations and sponsorships for its members.</p></div><ul class="ticks">' + D.benefits.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>') +
      sec('sec--sand', '<div class="split"><div>' + eyebrow('Where we play') + '<h2 style="font-size:clamp(28px,7.5vw,42px);color:var(--navy);margin-bottom:14px">Alliance Fastpitch, <em>RMFL</em></h2>' + D.alliance.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div>' + gpic('rmfl-rings', true) + '<p class="cap">2024 14U champions, Rocky Mountain Fastpitch League.</p></div></div>');
  };

  P.photos = function () {
    return phero('Photos', 'Game days, rings and dugouts. Every picture here comes from the club\'s own site or Facebook page.') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return pic(g[0], g[1], g[2], g[3], true); }).join('') + '</div><p class="note" style="margin-top:12px">Tap any photo to see it full size.</p>');
  };

  P.news = function () {
    return phero('News', 'What is happening around the Suncats.') +
      sec('sec--sand', '<div class="ngrid ngrid--4">' + D.news.map(function (n) { return '<a class="ncard" href="#' + n.id + '">' + pic(n.photo[0], 16, 9, n.title) + '<div class="ncard__tx"><span class="tag">' + n.tag + (n.date ? ' · ' + n.date : '') + '</span><h3>' + n.title + '</h3></div></a>'; }).join('') + '</div>') +
      sec('', D.news.map(function (n) {
        var body = n.release ? D.center.release : n.body;
        return '<article class="article" id="' + n.id + '" style="scroll-margin-top:90px"><span class="tag">' + n.tag + (n.date ? ' · ' + n.date : '') + '</span><h2>' + n.title + '</h2>' + pic(n.photo[0], n.photo[1], n.photo[2], n.title, true) + body.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a></article>';
      }).join(''));
  };

  P.contact = function () {
    return phero('Contact', 'Whatever your softball plans are and wherever they might take you, the Suncats have resources to help guide you.') +
      sec('', shd('Co-founders', 'Call, text or <em>write</em>', 'Club email: <a href="mailto:' + C.email + '">' + C.email + '</a>') + '<div class="people">' + D.founders.map(person).join('') + '</div>' +
        '<div class="btns" style="margin-top:20px"><a class="btn btn--line" href="' + C.facebook + '" target="_blank" rel="noopener">Suncats on Facebook</a><a class="btn btn--line" href="' + C.x + '" target="_blank" rel="noopener">Suncats on X</a></div>') +
      sec('navy', '<div class="split" style="align-items:start"><div>' + eyebrow('Send a note') + '<h2 style="font-size:clamp(30px,8vw,46px);margin-bottom:12px">Ask the <em>Suncats</em></h2><p>Tryouts, a team for your daughter, camps, cage time or sponsoring the new training center.</p></div>' +
        '<form class="form form--card sample-form" data-what="message"><div class="two">' + field('m_name', 'Your name', 'text', 'required') + field('m_phone', 'Mobile', 'tel', '') + '</div>' + field('m_email', 'Email', 'email', '') + select('m_about', 'About', ['Tryouts', 'A team for my daughter', 'Camps', 'Cage time', 'Sponsoring or donating', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" name="m_msg"></textarea></div><button class="btn btn--gold" type="submit">Send message</button>' + formNote() + '</form></div>');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><div class="lb__img"><img id="lbImg" alt=""></div><div class="lb__bar"><p id="lbCap"></p><button type="button" id="lbClose">Close</button></div></div>';

  /* Menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); mb.querySelector('span').textContent = open ? 'Close' : 'Menu'; document.body.style.overflow = open ? 'hidden' : ''; });

  /* Lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  function openLb(el) { lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbClose').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-full]'); if (el) { openLb(el); return; }
    if (!lb.hidden && (e.target.id === 'lbClose' || e.target === lb || e.target.classList.contains('lb__img'))) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); openLb(e.target); }
  });

  /* Filters */
  function wireFilter(attr, gridId, dataAttr) {
    var btns = document.querySelectorAll('[' + attr + ']'), grid = document.getElementById(gridId);
    if (!btns.length || !grid) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute(attr);
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        Array.prototype.forEach.call(grid.children, function (c) { c.hidden = v !== 'All' && c.getAttribute(dataAttr) !== v; });
      });
    });
  }
  wireFilter('data-agef', 'tgrid', 'data-age');
  wireFilter('data-clsf', 'pgrid', 'data-cls');

  /* Camp sign up: running total at $40 donation per athlete */
  var cf = document.getElementById('campForm'), campSummary = function () { return []; };
  if (cf) {
    var qty = 1, price = D.camp.last.price, sb = cf.querySelectorAll('[data-sess]'), qNum = document.getElementById('qNum'), totLine = document.getElementById('totLine'), totAmt = document.getElementById('totAmt');
    var picked = function () { return Array.prototype.filter.call(sb, function (b) { return !b.hidden && b.getAttribute('aria-pressed') === 'true'; }); };
    var draw = function () {
      var age = cf.querySelector('[name=c_age]:checked').value, n;
      sb.forEach(function (b) { var on = b.getAttribute('data-age') === age; b.hidden = !on; if (!on) b.setAttribute('aria-pressed', 'false'); });
      n = picked().length; qNum.textContent = qty;
      totLine.textContent = qty + (qty === 1 ? ' athlete' : ' athletes') + ', ' + (n ? n + (n === 1 ? ' session' : ' sessions') + ' at $' + price + ' per athlete' : 'no session picked yet');
      totAmt.textContent = '$' + (n ? qty * price : 0);
    };
    sb.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); draw(); }); });
    cf.querySelectorAll('[name=c_age]').forEach(function (r) { r.addEventListener('change', draw); });
    document.getElementById('qMinus').addEventListener('click', function () { qty = Math.max(1, qty - 1); draw(); });
    document.getElementById('qPlus').addEventListener('click', function () { qty = Math.min(6, qty + 1); draw(); });
    campSummary = function () {
      var p = picked(); if (!p.length) return null;
      return p.map(function (b) { return b.querySelector('b').textContent + ', ' + b.querySelector('small').textContent; }).concat([qty + (qty === 1 ? ' athlete' : ' athletes') + ', $' + qty * price + ' donation (not collected)']);
    };
    draw();
  }

  /* Every form is a sample: show a friendly confirmation, send nothing. */
  document.querySelectorAll('.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [];
      if (f.id === 'campForm') { lines = campSummary(); if (!lines) { totLine.textContent = 'Tap at least one session first'; document.getElementById('sess').scrollIntoView({ block: 'center' }); return; } }
      var what = f.getAttribute('data-what') || 'form', box = document.createElement('div');
      box.className = 'done'; box.setAttribute('role', 'status'); box.tabIndex = -1;
      box.innerHTML = '<h3>Thanks. This is a sample site.</h3><p>Your ' + esc(what) + ' was not sent or saved anywhere. On the live site it would go straight to the club and you would get a confirmation by text or email.</p>' + (lines.length ? '<ul>' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '');
      f.replaceWith(box); box.focus(); box.scrollIntoView({ block: 'center' });
    });
  });
})();
