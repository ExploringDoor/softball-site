/* Universal Bay Area sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.UBA, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AGES = ['18U', '16U', '14U', '12U', '10U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function g(id) { return D.gallery.filter(function (x) { return x[0] === id; })[0] || [id, 4, 3, '']; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function ini(name) { return name.replace(/"[^"]*"/g, '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function first(name) { return name.split(' ')[0]; }

  /* A picture box that holds its shape. The image fills it absolutely. */
  function pic(id, cls, opts) {
    opts = opts || {}; var p = g(id), w = opts.w || p[1], h = opts.h || p[2];
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (opts.open === false ? '' : ' data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo: ' + esc(p[3]) + '"') + '><img src="img/photos/' + (opts.big ? '' : 't/') + id + '.webp" alt="' + esc(p[3]) + '"' + (opts.eager ? '' : ' loading="lazy"') + (opts.pos ? ' style="object-position:' + opts.pos + '"' : '') + '></div>';
  }
  function avatar(name, face, cls, dir) {
    return '<div class="av ' + (cls || '') + '">' + (face ? '<img src="img/' + (dir || 'faces') + '/' + face + '.webp" alt="' + esc(name) + '" loading="lazy">' : '<span>' + ini(name) + '</span>') + '</div>';
  }
  /* The club's mark is a suspension bridge. This draws one as a thin line divider. */
  function bridge(cls) {
    var s = '', x, t, y;
    for (x = 30; x < 1200; x += 30) {
      if (x === 300 || x === 900) continue;
      if (x < 300) y = 78 - (x / 300) * 66; else if (x > 900) y = 78 - ((1200 - x) / 300) * 66;
      else { t = (x - 300) / 600; y = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 112 + t * t * 12; }
      s += '<line x1="' + x + '" y1="' + y.toFixed(1) + '" x2="' + x + '" y2="80"/>';
    }
    function tower(tx) { return '<rect x="' + (tx - 9) + '" y="5" width="18" height="75"/><path d="M' + (tx - 9) + ' 22L' + (tx + 9) + ' 40M' + (tx + 9) + ' 22L' + (tx - 9) + ' 40M' + (tx - 9) + ' 46L' + (tx + 9) + ' 64M' + (tx + 9) + ' 46L' + (tx - 9) + ' 64"/>'; }
    return '<div class="bridge ' + (cls || '') + '" aria-hidden="true"><svg viewBox="0 0 1200 86" preserveAspectRatio="xMidYMax slice"><g fill="none" stroke="currentColor" stroke-width="1.4">' + s + '</g><g fill="none" stroke="currentColor" stroke-width="2.6"><path d="M0 78L300 12Q600 112 900 12L1200 78"/>' + tower(300) + tower(900) + '<path d="M0 82H1200" stroke-width="4"/></g></svg></div>';
  }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['news.html', 'News'], ['photos.html', 'Photos'], ['partners.html', 'Partners'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Universal Bay Area home"><img src="img/logo.png" alt="Universal Bay Area" width="790" height="561"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.concat(MORE.slice(0, 2)).map(a).join('') + '</nav>' +
      '<a class="btn btn--sky hd__cta" href="tryouts.html">Join UBA</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Join UBA</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Coach Tatro <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft">' + bridge('bridge--ft') + '<div class="wrap ft__in">' +
      '<img class="ft__logo" src="img/logo.png" alt="Universal Bay Area" width="790" height="561" loading="lazy">' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE, [['tryouts.html', 'Join UBA']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach">Coach Tatro <a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> &middot; <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> &middot; <a href="' + C.x + '" target="_blank" rel="noopener">X</a></p>' +
      '</div><p class="ft__note">Sample site built for Universal Bay Area by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Universal Bay Area') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + bridge('bridge--ph') + '</section>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, link) { return '<div class="hd2">' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, text) { return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3><p>' + text + '</p><p class="done__s">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }

  /* Every high school age player, with her team. */
  function players() {
    var out = [];
    D.teams.forEach(function (t) { if (t.hs && t.roster) t.roster.forEach(function (p) { out.push({ p: p, t: t, id: t.id + '-' + slug(p.name) }); }); });
    return out;
  }
  function headCoach(t) { return t.staff ? t.staff[0][1] : ''; }
  function markTile(t) {
    var f = (t.roster || []).filter(function (p) { return p.face; }).slice(0, 2);
    if (f.length === 2) return '<div class="faces4" style="aspect-ratio:3/2">' + f.map(function (p) { return '<img src="img/faces/' + p.face + '.webp" alt="" loading="lazy">'; }).join('') + '</div>';
    return '<div class="mark" style="aspect-ratio:3/2"><img src="img/logo.png" alt="" loading="lazy"></div>';
  }
  function teamCard(t) {
    var img = t.photo ? pic(t.photo, '', { w: 3, h: 2, open: false, pos: '50% 30%' }) : markTile(t);
    var line = t.soon ? (t.age === '10U' ? 'See the Tatro 10U roster' : 'Roster coming soon') : t.roster.length + ' players' + (t.staff ? ' &middot; Coach ' + esc(headCoach(t).split(' ').slice(-1)[0]) : '');
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + img + '<div class="tcard__b"><span class="tcard__a">' + t.age + '</span><h3>' + esc(t.name) + '</h3><p>' + line + '</p></div></a>';
  }
  function names(r) { return '<ul class="names">' + r.map(function (p) { return '<li><span>' + esc(p.n) + '</span><b>' + esc(p.name) + '</b></li>'; }).join('') + '</ul>'; }
  function tenU() { return hd2(D.tenU.label, 'Tatro 10U roster') + names(D.tenU.roster) + '<p class="fine">From the Tatro 10U roster on the club\'s home page. First name and last initial only at this age.</p>'; }
  function commitCard(c) {
    return '<div class="cmt">' + avatar(c.name, c.f, 'av--cmt', 'alumni') + '<div class="cmt__b"><b>' + esc(c.name) + '</b><span>' + esc(c.college) + '</span>' + (c.cls || c.team ? '<i>' + (c.cls ? 'Class of ' + c.cls : '') + (c.cls && c.team ? ' &middot; ' : '') + (c.team ? esc(c.team) : '') + '</i>' : '') + '</div></div>';
  }
  function playerCard(x) {
    var p = x.p;
    return '<a class="pl" href="player.html?p=' + x.id + '" data-c="' + (p.cls || '') + '" data-t="' + x.t.id + '">' + avatar(p.name, p.face, 'av--pl') +
      '<div class="pl__b"><span class="pl__n">#' + esc(p.n) + '</span><b>' + esc(p.name) + '</b><span class="pl__m">' + (p.cls ? 'Class of ' + p.cls : 'Class to be added') + (p.pos ? ' &middot; ' + esc(p.pos) : '') + '</span>' + (p.commit ? '<span class="pl__c">Committed: ' + esc(p.commit) + '</span>' : '') + '</div></a>';
  }
  function schedList(rows) { return '<ul class="evs">' + rows.map(function (r) { return '<li><span class="evs__d">' + r[0] + '</span><b>' + esc(r[1]) + '</b><span class="evs__w">' + esc(r[2]) + '</span></li>'; }).join('') + '</ul>'; }
  function joinCta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + eyebrow('One org. One family.') + '<h2>Want to play for Universal Bay Area?</h2><p>' + C.join + ' He sets up private workouts for players who want a look.</p></div><div class="cta__btns"><a class="btn btn--sky" href="tryouts.html">Ask for a workout</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text Coach Tatro ' + C.phone + '</a></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var n = D.news;
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="hero__txt"><img class="hero__logo" src="img/logo.png" alt="Universal Bay Area" width="790" height="561">' +
      '<p class="hero__where">Girls fastpitch &middot; 10U to 18U &middot; ' + C.where + '</p>' +
      '<h1>One org.<br>One family.</h1>' +
      '<p class="hero__sub">Twelve Universal Bay Area teams, founded by Coach Jason Tatro. Rep the Bay. Built different.</p>' +
      '<div class="hero__btns"><a class="btn btn--sky" href="teams.html">All 12 teams</a><a class="btn btn--line" href="tryouts.html">Openings</a></div></div>' +
      '<div class="hero__pics">' + pic('9259', 'hero__main', { big: true, eager: true }) + '<div class="hero__two">' + pic('5012', '', { w: 4, h: 3 }) + pic('8869', '', { w: 4, h: 3, pos: '60% 50%' }) + '</div></div>' +
      '</div>' + bridge('bridge--hero') + '</section>' +

      '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>12</b><span>teams, 10U to 18U</span></div><div><b>' + D.commits.length + '</b><span>college commitments named</span></div><div><b>44</b><span>NCAA DI programs connected</span></div><div><b>10</b><span>years Coach Tatro has spent helping players reach the next level</span></div>' +
      '</div><p class="facts__src wrap">Team and commitment counts are from the club\'s own pages. College connections are from the club\'s public SportsRecruits page.</p></section>' +

      sec('', hd2('2027 rosters', 'Every team has its own page', 'Open any team to see who coaches it, who is on the roster and its fall schedule.', ['teams.html', 'All 12 teams']) + '<div class="tgrid">' + D.teams.slice(0, 8).map(teamCard).join('') + '</div><p class="center"><a class="btn btn--dark" href="teams.html">See 12U and 10U too</a></p>') +

      sec('sec--night', '<div class="split"><div>' + eyebrow('For college coaches') + '<h2>Find a UBA player in two taps</h2><p>A players board for all three rostered 16U and 18U teams, sorted by class, and a page for every player with her number, position, grad year and how to reach her coach.</p><div class="row"><a class="btn btn--sky" href="players.html">Open the players board</a><a class="btn btn--line" href="player.html">See a full sample page</a></div></div>' +
        '<div class="stack">' + players().filter(function (x) { return x.p.face; }).slice(0, 4).map(playerCard).join('') + '</div></div>') +

      sec('sec--paper', hd2('Next level', D.commits.length + ' of Coach Tatro\'s players are committed', 'Oregon State, Stanford, North Carolina, Cal Poly, Brown, Pacific and more.', ['commits.html', 'See all ' + D.commits.length]) + '<div class="ribbon" tabindex="0" aria-label="Committed players, swipe sideways">' + D.commits.slice(0, 10).map(commitCard).join('') + '</div>') +

      sec('', hd2('Results', 'Champions at Swing for the Rings', null, ['news.html', 'All club news']) +
        '<div class="split split--top"><div>' + pic('3074', '', { big: true }) + '</div><div class="nlist">' + n.slice(0, 3).map(function (x) { return '<a class="nrow" href="news.html#' + x.id + '"><span class="tag">' + x.tag + '</span><b>' + esc(x.title) + '</b></a>'; }).join('') + '<p class="fine">Results shown are highlights the club posts on its own site.</p></div></div>') +

      sec('sec--night', '<div class="split"><div>' + eyebrow('Current roster needs') + '<h2>' + D.needs[0].team + ' has room for one or two more</h2><p>' + D.needs[0].text + '</p><p class="dim">' + D.needs[0].more + '</p><div class="row"><a class="btn btn--sky" href="tryouts.html">Ask for a private workout</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div><div>' + pic('0199', '', { big: true }) + '<p class="cap cap--dark">The whole organization on one field.</p></div></div>') +

      sec('sec--paper', hd2('UBA family', 'From the club gallery', null, ['photos.html', 'All ' + D.gallery.length + ' photos']) + '<div class="ribbon ribbon--ph" tabindex="0" aria-label="Photos, swipe sideways">' + ['5019', '4666', '9134', '8887', '4977', '4654', '9146', '8899'].map(function (id) { return pic(id); }).join('') + '</div>') +

      sec('', hd2('Partners', 'Universal Bay Area proudly supports', null, ['partners.html', 'Meet the partners']) + '<div class="plogos">' + D.partners.map(function (p) { return '<a href="partners.html#' + p.id + '" aria-label="' + esc(p.name) + '"><img src="img/partners/' + p.id + '.webp" alt="' + esc(p.name) + '" loading="lazy"></a>'; }).join('') + '</div>') +
      joinCta();
  };

  P.teams = function () {
    return hero('Teams', 'Twelve teams from 10U to 18U, each with its own page. Open to everyone, no password.', '2027 rosters') +
      AGES.map(function (a, i) {
        var ts = D.teams.filter(function (t) { return t.age === a; });
        return sec(i % 2 ? 'sec--paper' : '', hd2(null, a, ts.length + (ts.length > 1 ? ' teams' : ' team')) + '<div class="tgrid">' + ts.map(teamCard).join('') + '</div>' + (a === '10U' ? '<div class="gap">' + tenU() + '</div>' : ''), a);
      }).join('') +
      sec('sec--night', '<p class="fine fine--box">Team names are the twelve team pages in the club\'s own menu. Rosters and coaches come from the roster graphics the club posts. Four of the twelve pages on the club\'s site have no roster yet, so those pages here are set up and waiting.</p>') + joinCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0];
    document.title = 'Universal Bay Area ' + t.name + ' | Universal Bay Area';
    var facts = [['Age group', t.age]];
    if (t.alt) facts.push(['Also known as', esc(t.alt)]);
    if (t.staff) t.staff.forEach(function (s) { facts.push([s[0], esc(s[1])]); });
    else facts.push(['Coaches', '<em class="open">Ready for the club to add</em>']);
    facts.push(['Roster', t.soon ? (t.age === '10U' ? '<a href="#roster">Tatro 10U, ' + D.tenU.roster.length + ' players</a>' : 'Coming soon') : t.roster.length + ' players, ' + t.rosterLabel.toLowerCase()]);
    if (t.honors) facts.push(['Results', t.honors.map(esc).join('<br>')]);
    var top = '<div class="split split--top"><div>' + (t.photo ? pic(t.photo, '', { big: true }) + '<p class="cap">From this team\'s gallery on the club\'s site.</p>' : '<div class="mark" style="aspect-ratio:3/2"><img src="img/logo.png" alt=""></div><p class="cap">The team photo goes here.</p>') + '</div><div><dl class="facts2">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><div class="row"><a class="btn btn--dark" href="tryouts.html?t=' + t.id + '">Ask about this team</a><a class="btn btn--line2" href="' + sms(C.phone) + '">Text Coach Tatro</a></div></div></div>';
    var roster;
    if (t.age === '10U') {
      roster = tenU();
    } else if (t.soon) {
      roster = hd2('Roster', 'Roster coming soon', 'The club has not posted a roster for this team yet, so no names are shown. The page is built and ready: add a roster and it fills in like the others.', ['team.html?t=16u-tatro-cook', 'See a finished team page']) +
        '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th>' + (t.hs ? '<th>Class</th><th>Pos</th>' : '') + '</tr></thead><tbody><tr><td>00</td><td><b>Sample Player</b> ' + smp() + '</td>' + (t.hs ? '<td>2029</td><td>SS / OF</td>' : '') + '</tr></tbody></table></div>';
    } else if (t.hs) {
      var ps = players().filter(function (x) { return x.t.id === t.id; });
      roster = hd2(t.rosterLabel, 'Meet the team', 'Tap a player for her own page.') + '<div class="pgrid">' + ps.map(playerCard).join('') + '</div>' +
        '<p class="fine">Names and numbers are from ' + t.rosterSrc + '.' + (ps.some(function (x) { return x.p.sr; }) ? ' Where the club\'s page has no grad year or position, they come from the club\'s public SportsRecruits team page.' : '') + (ps.some(function (x) { return x.p.face; }) ? ' Photos are the club\'s own roster photos.' : '') + '</p>';
    } else {
      roster = hd2(t.rosterLabel, 'Roster') + names(t.roster) +
        '<p class="fine">From ' + t.rosterSrc + '.' + (t.initials ? ' First name and last initial only at this age.' : '') + '</p>';
    }
    return hero(esc(t.name), 'Universal Bay Area &middot; ' + t.age + ' girls fastpitch', '<a href="teams.html">Teams</a>') +
      sec('', top) + sec('sec--paper', roster, 'roster') +
      (t.sched ? sec('', hd2('As posted by the club', t.schedLabel) + schedList(t.sched) + '<p class="fine">This fall is complete. Spring and summer 2027 events list here as soon as they are set. <a href="schedule.html">See the club schedule</a></p>') : '') +
      (t.gallery ? sec(t.sched ? 'sec--paper' : '', hd2('Photos', esc(t.name) + ' gallery') + '<div class="ribbon ribbon--ph" tabindex="0" aria-label="Team photos, swipe sideways">' + t.gallery.map(function (id) { return pic(id); }).join('') + '</div>') : '') +
      joinCta();
  };

  P.players = function () {
    var all = players(), yrs = all.map(function (x) { return x.p.cls; }).filter(function (y, i, a) { return y && a.indexOf(y) === i; }).sort(), ts = D.teams.filter(function (t) { return t.hs && t.roster; });
    all.sort(function (a, b) { return (a.p.cls || 9999) - (b.p.cls || 9999) || a.p.name.split(' ').slice(-1)[0].localeCompare(b.p.name.split(' ').slice(-1)[0]); });
    return hero('Players board', 'For college coaches. Every rostered 16U and 18U Universal Bay Area player, by class.', 'Recruiting') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter players"><button class="chip" aria-pressed="true" data-k="" data-v="">All ' + all.length + '</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-k="c" data-v="' + y + '">' + y + '</button>'; }).join('') + ts.map(function (t) { return '<button class="chip" aria-pressed="false" data-k="t" data-v="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
        '<div class="pgrid" id="board">' + all.map(playerCard).join('') + '</div><p class="fine" id="boardNone" hidden>No players match.</p>' +
        '<p class="fine fine--box">Names, numbers, grad years and positions are from the club\'s posted rosters. Where the club\'s own page has none, grad years and positions come from the club\'s public SportsRecruits team pages. High schools are shown only where the club\'s site lists them. No contact details for players are shown anywhere on this site.</p>') +
      sec('sec--night', '<div class="split"><div>' + eyebrow('College coaches') + '<h2>Talk to the staff</h2><p>Coach Jason Tatro founded Universal Bay Area and coaches Tatro 18U Gold. Nicole Cook is head coach and college liaison for 16U Tatro/Cook.</p><div class="row"><a class="btn btn--sky" href="' + tel(C.phone) + '">Call Coach Tatro ' + C.phone + '</a><a class="btn btn--line" href="contact.html">Send a note</a></div></div><div><a class="pl pl--big" href="player.html">' + avatar('Sample Player', null, 'av--pl') + '<div class="pl__b"><span class="pl__n">#00</span><b>Sample Player</b><span class="pl__m">Class of 2029 &middot; SS / OF</span>' + smp('Sample player page') + '</div></a><p class="cap cap--dark">What a full recruiting page can hold: measurables, schedule, a skills video link and a note to her coach.</p></div></div>');
  };

  P.player = function () {
    var id = qs('p'), x = players().filter(function (y) { return y.id === id; })[0];
    if (!x) return samplePlayer();
    var p = x.p, t = x.t, rows = [['Team', '<a href="team.html?t=' + t.id + '">Universal Bay Area ' + esc(t.name) + '</a>'], ['Number', '#' + esc(p.n)]];
    document.title = p.name + ' | Universal Bay Area';
    if (p.cls) rows.push(['Class', p.cls]);
    if (p.pos) rows.push(['Position', esc(p.pos)]);
    if (p.bt) rows.push(['Bats / Throws', esc(p.bt)]);
    if (p.school) rows.push(['High school', esc(p.school)]);
    if (p.commit) rows.push(['College', 'Committed to ' + esc(p.commit)]);
    if (p.note) rows.push(['Honors', esc(p.note)]);
    rows.push(['Head coach', esc(headCoach(t))]);
    var open = ['Skills video link', 'Measurables (home to first, overhand velocity, exit velocity)', 'Academic interests', 'Summer schedule'];
    return '<section class="pp"><div class="wrap pp__in">' + avatar(p.name, p.face, 'av--pp') + '<div class="pp__t">' + eyebrow('<a href="players.html">Players board</a> &middot; <a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>') + '<h1><span>#' + esc(p.n) + '</span> ' + esc(p.name) + '</h1><p class="pp__m">' + (p.cls ? 'Class of ' + p.cls : '') + (p.cls && p.pos ? ' &middot; ' : '') + (p.pos ? esc(p.pos) : '') + '</p>' + (p.commit ? '<p class="pp__c">Committed: ' + esc(p.commit) + '</p>' : '') + '</div></div>' + bridge('bridge--ph') + '</section>' +
      sec('', '<div class="split split--top"><div><dl class="facts2">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="fine">' + (p.sr ? 'Number and name from the club\'s roster. Grad year and position from the club\'s public SportsRecruits team page.' : 'Everything here is what the club already posts about ' + esc(first(p.name)) + ' on its own site.') + '</p></div>' +
        '<div><div class="card"><h3>College coaches</h3><p>To ask about ' + esc(first(p.name)) + ', reach her coaches. The club does not share player contact details here.</p><div class="row"><a class="btn btn--dark" href="' + tel(C.phone) + '">Coach Tatro ' + C.phone + '</a><a class="btn btn--line2" href="contact.html?about=' + encodeURIComponent(p.name) + '">Send a note</a></div></div>' +
        '<div class="card card--open"><h3>Ready for ' + esc(first(p.name)) + ' to add</h3><ul class="ticks">' + open.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul><a class="lnk" href="player.html">See a filled in sample page</a></div></div></div>') +
      (t.sched ? sec('sec--paper', hd2('Team schedule', esc(t.name) + ', ' + t.schedLabel.toLowerCase()) + schedList(t.sched)) : '') +
      sec(t.sched ? '' : 'sec--paper', hd2('Teammates', 'More from ' + esc(t.name), null, ['team.html?t=' + t.id, 'Full roster']) + '<div class="pgrid">' + players().filter(function (y) { return y.t.id === t.id && y.id !== x.id; }).slice(0, 6).map(playerCard).join('') + '</div>');
  };
  function samplePlayer() {
    document.title = 'Sample Player | Universal Bay Area';
    var m = [['Home to first', '2.9 sec'], ['Overhand velocity', '60 mph'], ['Exit velocity', '68 mph'], ['20 yard dash', '3.1 sec']];
    return '<section class="pp"><div class="wrap pp__in">' + avatar('Sample Player', null, 'av--pp') + '<div class="pp__t">' + eyebrow('<a href="players.html">Players board</a> &middot; Sample') + '<h1><span>#00</span> Sample Player</h1><p class="pp__m">Class of 2029 &middot; SS / OF</p><p class="pp__u">Uncommitted</p><p>' + smp('Sample player. Not a real person. Every detail on this page is made up to show the layout.') + '</p></div></div>' + bridge('bridge--ph') + '</section>' +
      sec('', '<div class="split split--top"><div><dl class="facts2">' + [['Team', 'Universal Bay Area Tatro 18U Gold'], ['Bats / Throws', 'L / R'], ['High school', 'Sample High School'], ['Academic interest', 'Kinesiology'], ['Head coach', 'Jason Tatro']].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + ' ' + (r[0] === 'Head coach' || r[0] === 'Team' ? '' : smp()) + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div><div class="card"><h3>Measurables ' + smp() + '</h3><dl class="meas">' + m.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>Skills video ' + smp() + '</h3><p>A link to her skills video opens in a new tab. Nothing plays on this page.</p><span class="btn btn--line2 is-off">Skills video link goes here</span></div></div></div>') +
      sec('sec--paper', hd2('Where to see her', 'Summer schedule ' + smp()) + '<ul class="evs">' + D.upcoming.map(function (u) { return '<li><span class="evs__d">' + MON[dt(u.date).getMonth()] + ' ' + dt(u.date).getDate() + ' to ' + dt(u.end).getDate() + '</span><b>' + u.name + '</b><span class="evs__w">' + u.where + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--night', '<div class="split"><div>' + eyebrow('College coaches') + '<h2>Ask her coach</h2><p>A note from this page goes to the club staff, never to the player.</p></div><form class="form" id="noteForm" novalidate><div class="form__grid">' + field('nName', 'Your name', 'text', 'autocomplete="name"') + field('nSchool', 'College or program') + '</div><div class="fld"><label for="nMsg">Message</label><textarea id="nMsg" rows="3"></textarea></div><button class="btn btn--sky" type="submit">Send to Coach Tatro</button>' + formNote() + '</form></div>');
  }

  P.commits = function () {
    var withPic = D.commits.filter(function (c) { return c.f; }).length;
    return hero('Committed players', 'Coach Tatro\'s players who are headed to play in college.', 'Next level') +
      sec('', '<div class="cgrid">' + D.commits.map(commitCard).join('') + '</div>' +
        '<p class="fine fine--box">All ' + D.commits.length + ' names and colleges are from the commitment graphics on the club\'s own commits page. ' + withPic + ' cards use a close crop of that graphic. The rest show initials. The club also posts ' + D.unnamedSignings.length + ' signing day photos without names (' + D.unnamedSignings.filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') + '), so those players are not listed until the club adds them.</p>') +
      sec('sec--night', '<div class="split"><div>' + eyebrow('Recruiting') + '<h2>53 college programs, 44 of them NCAA Division I</h2><p>That is how many programs the club staff has connected with on SportsRecruits, from UC Davis and San Jose State to Princeton, Columbia, Michigan State and Arizona State.</p><p class="dim">Counts are from the club\'s public SportsRecruits page, read Dec 24, 2026.</p><div class="row"><a class="btn btn--sky" href="players.html">Open the players board</a></div></div><div>' + pic('5019', '', { big: true }) + '</div></div>') + joinCta();
  };

  P.schedule = function () {
    var ts = D.teams.filter(function (t) { return t.sched; });
    return hero('Schedule and results', 'Where Universal Bay Area teams play, and how they finished.', 'Club calendar') +
      sec('', hd2('Results', 'Highlights') + '<div class="rgrid">' +
        '<div class="res"><span class="tag">Champions</span><b>12U Tatro/Donahue</b><p>A perfect 6-0 at PGF Swing for the Rings.</p></div>' +
        '<div class="res"><span class="tag">2nd place</span><b>Tatro/Garcia 2K11</b><p>Second place and $750 at PGF Pretty in Pink Bash For Cash.</p></div>' +
        '<div class="res"><span class="tag">National berth</span><b>14U Garcia 2K11</b><p>PGF National Berth Winner, 2026.</p></div>' +
        '</div><p class="fine">Results shown are highlights the club posts on its own site, not a full record.</p>') +
      sec('sec--paper', hd2('Coming up', 'Spring and summer 2027 ' + smp()) + '<div class="ugrid">' + D.upcoming.map(function (u) { return '<div class="up">' + tile(u.date) + '<div><b>' + u.name + '</b><span>' + u.where + ' &middot; ' + u.who + '</span>' + smp('Sample event') + '</div></div>'; }).join('') + '</div><p class="fine">The club has not posted 2027 events yet. These three are made up to show how upcoming events look: date, place, which teams, and a map link once a field is set.</p>') +
      sec('', hd2('As posted by the club', 'Fall 2026 by team') + '<div class="chips" id="schips" role="group" aria-label="Pick a team">' + ts.map(function (t, i) { return '<button class="chip" aria-pressed="' + (i === 0) + '" data-t="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
        ts.map(function (t, i) { return '<div class="spanel" data-t="' + t.id + '"' + (i ? ' hidden' : '') + '>' + schedList(t.sched) + '<a class="lnk" href="team.html?t=' + t.id + '">' + esc(t.name) + ' team page</a></div>'; }).join('') +
        '<p class="fine">Events and cities are copied from each team\'s fall schedule graphic on the club\'s site. Teams play PGF, Triple Crown, USA Softball and Alliance Fastpitch events.</p>') + joinCta();
  };

  P.tryouts = function () {
    var pre = team(qs('t')), need = D.needs[0];
    return hero('Join Universal Bay Area', C.join, 'Tryouts and roster openings') +
      sec('', '<div class="split split--top"><div>' + hd2('Current roster needs', need.team + ': one or two spots') + '<p>' + need.text + '</p><p>' + need.more + '</p><div class="row"><a class="btn btn--dark" href="' + tel(C.phone) + '">Call Coach Tatro ' + C.phone + '</a><a class="btn btn--line2" href="' + sms(C.phone) + '">Text him</a></div></div><div>' + pic('0200', '', { big: true }) + '<p class="cap">Org day warm ups.</p></div></div>') +
      sec('sec--paper', hd2('Open tryouts', 'Tryout dates ' + smp()) + '<div class="ugrid">' + D.tryouts.map(function (t) { return '<div class="up">' + tile(t.date) + '<div><b>' + t.title + '</b><span>' + t.time + ' &middot; ' + t.where + '</span>' + smp('Sample date') + '</div></div>'; }).join('') + '</div><p class="fine">The club does not post tryout dates on its site. These are made up to show how they would look. Private workouts with Coach Tatro are real: the club offers them on its home page.</p>') +
      sec('sec--night', '<div class="split split--top"><div>' + eyebrow('Sign up') + '<h2>Ask for a tryout or a private workout</h2><p>Tell the staff who your player is and which team she is interested in.</p><ul class="ticks ticks--dark"><li>Pick an age group or a team</li><li>Tap the tryout sessions she can make</li><li>The coach for that team follows up</li></ul></div>' +
        '<form class="form" id="tryForm" novalidate>' +
        '<div class="form__grid">' + field('tFirst', 'Player first name', 'text', 'required autocomplete="off"') + field('tLast', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="form__grid">' + select('tTeam', 'Team or age group', ['Not sure yet'].concat(AGES.map(function (a) { return a + ' (any team)'; }), D.teams.map(function (t) { return t.name; }))) + select('tGrad', 'Grad year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035']) + '</div>' +
        '<div class="form__grid">' + field('tPos', 'Primary position') + select('tBT', 'Bats / Throws', ['R / R', 'L / R', 'L / L', 'R / L', 'S / R']) + '</div>' +
        '<fieldset class="pick"><legend>Sessions ' + smp() + '</legend>' + D.tryouts.map(function (t, i) { var d = dt(t.date); return '<label class="pick__o"><input type="checkbox" name="tSess" value="' + i + '"><span><b>' + t.title + '</b>' + DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ' &middot; ' + t.time + '</span></label>'; }).join('') + '<label class="pick__o"><input type="checkbox" name="tPriv" value="1"><span><b>Private workout with Coach Tatro</b>He reaches out to set a time</span></label></fieldset>' +
        '<div class="form__grid">' + field('tParent', 'Parent name', 'text', 'required autocomplete="name"') + field('tPhone', 'Parent mobile', 'tel', 'required autocomplete="tel"') + '</div>' + field('tEmail', 'Parent email', 'email', 'autocomplete="email"') +
        '<p class="form__err" id="tErr" hidden>Please add the player\'s name and a parent name and mobile number.</p>' +
        '<button class="btn btn--sky" type="submit">Send sign-up</button>' + formNote() + '</form></div>', 'signup') +
      '<script type="application/json" id="pre">' + JSON.stringify(pre ? pre.name : '') + '</script>';
  };

  P.register = function () {
    return hero('Register', 'For players who have been offered a roster spot. One form, done on a phone.', 'Sample registration') +
      sec('sec--night', '<div class="split split--top"><div>' + eyebrow('How it works') + '<h2>Accept your spot in three steps</h2><ul class="ticks ticks--dark"><li>Pick your team</li><li>Add player and parent details</li><li>Choose how you will pay dues. No card is taken on this page</li></ul><p class="dim">' + smp() + ' The club does not post dues or a registration form. The plan names and amounts here are made up to show the flow.</p></div>' +
        '<form class="form" id="regForm" novalidate>' + select('rTeam', 'Team', D.teams.map(function (t) { return t.name; })) +
        '<div class="form__grid">' + field('rFirst', 'Player first name', 'text', 'required autocomplete="off"') + field('rLast', 'Player last name', 'text', 'required autocomplete="off"') + '</div>' +
        '<div class="form__grid">' + field('rDob', 'Date of birth', 'date') + field('rNum', 'Jersey number, first choice', 'text', 'inputmode="numeric" maxlength="2"') + '</div>' +
        '<div class="form__grid">' + field('rParent', 'Parent name', 'text', 'required autocomplete="name"') + field('rPhone', 'Parent mobile', 'tel', 'required autocomplete="tel"') + '</div>' + field('rEmail', 'Parent email', 'email', 'autocomplete="email"') +
        '<fieldset class="pick"><legend>Dues plan ' + smp() + '</legend><label class="pick__o"><input type="radio" name="rPlan" value="250" checked><span><b>Deposit now, rest monthly</b>Sample deposit $250</span></label><label class="pick__o"><input type="radio" name="rPlan" value="1200"><span><b>Pay the season in full</b>Sample total $1,200</span></label></fieldset>' +
        '<div class="total"><span>Due at sign-up ' + smp() + '</span><b id="rTotal">$250</b></div>' +
        '<label class="chk"><input type="checkbox" id="rOk"><span>I have read the club code of conduct and medical release ' + smp() + '</span></label>' +
        '<p class="form__err" id="rErr" hidden>Please add the player\'s name, a parent name and mobile number, and tick the box.</p>' +
        '<button class="btn btn--sky" type="submit">Finish registration</button><p class="form__note">Sample form. No card fields, nothing is charged, nothing is sent or saved.</p></form></div>');
  };

  P.coaches = function () {
    var ts = D.teams.filter(function (t) { return t.staff; });
    return hero('Coaches and club', 'Who runs Universal Bay Area and who coaches each team.', 'About') +
      sec('', '<div class="split split--top"><div>' + hd2('Who we are', 'Founded by Coach Jason Tatro') + '<p class="lead">' + C.about + '</p><p>Our organization is growing: twelve teams from 10U to 18U now wear the bridge. One org, one family. We are UBA.</p><p class="fine">' + C.notAffiliated + '</p><div class="row"><a class="btn btn--dark" href="' + tel(C.phone) + '">Call Coach Tatro ' + C.phone + '</a><a class="btn btn--line2" href="contact.html">Contact the club</a></div></div><div>' + pic('2123', '', { big: true }) + '<p class="cap">Universal Bay Area, fall 2025.</p>' + pic('9159', '', { big: true }) + '</div></div>') +
      sec('sec--paper', hd2('Staff', 'Coaches by team', 'Names and roles are from the roster graphics the club posts for each team.') + '<div class="stf">' + ts.map(function (t) {
        return '<div class="stf__t"><h3><a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></h3><ul>' + t.staff.map(function (s) { return '<li>' + avatar(s[1], s[2], 'av--stf') + '<div><b>' + esc(s[1]) + '</b><span>' + esc(s[0]) + '</span></div></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="fine">The other teams do not list coaches on the club\'s site yet. Coach photos appear only where the club\'s own graphic shows the coach by name.</p>') +
      sec('', hd2('Where we play', 'Circuits and events') + '<ul class="pills"><li>PGF Premier Girls Fastpitch</li><li>Triple Crown</li><li>USA Softball</li><li>Alliance Fastpitch</li></ul><p class="fine">From the event logos and schedules on the club\'s own team graphics.</p>') + joinCta();
  };

  P.partners = function () {
    return hero('Partners', 'Universal Bay Area proudly supports the businesses below.', 'Train, play, gear up') +
      sec('', '<div class="pgrid2">' + D.partners.map(function (p) {
        return '<article class="par" id="' + p.id + '"><div class="par__l"><img src="img/partners/' + p.id + '.webp" alt="' + esc(p.name) + ' logo" loading="lazy"></div><div class="par__b"><span class="tag">' + esc(p.kind) + '</span><h3>' + esc(p.name) + '</h3>' + (p.text ? '<p>' + esc(p.text) + '</p>' : '') + (p.url ? '<a class="lnk" href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.cta) + '</a>' : '') + '</div></article>';
      }).join('') + '</div><p class="fine fine--box">Descriptions are the club\'s own words from its partners page, lightly trimmed. Universal Bay Area does not run camps or a facility of its own on its site. These partners do the lessons, cages and clinics.</p>') + joinCta();
  };

  P.photos = function () {
    return hero('Photos', D.gallery.length + ' photos from the club\'s own galleries. Tap any photo to open it.', 'UBA family') +
      sec('', '<div class="masonry">' + D.gallery.map(function (x) { return pic(x[0]); }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'Results, honors and roster news from Universal Bay Area.', 'Club news') +
      sec('', '<div class="news">' + D.news.map(function (n) {
        var media = n.photo ? pic(n.photo, '', { big: true }) : (n.face ? '<div class="news__face">' + avatar(n.title, n.face.split('/')[1], 'av--news', n.face.split('/')[0]) + '</div>' : '');
        return '<article class="nw' + (media ? '' : ' nw--txt') + '" id="' + n.id + '">' + media + '<div class="nw__b"><span class="tag">' + n.tag + '</span><h2>' + esc(n.title) + '</h2><p>' + esc(n.body) + '</p>' + (n.link ? '<a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</div></article>';
      }).join('') + '</div><p class="fine fine--box">Every item is from the club\'s own home, commits and team pages. The club posts them without dates, so none are shown.</p>') + joinCta();
  };

  P.contact = function () {
    var about = qs('about');
    return hero('Contact', C.join, 'Get in touch') +
      sec('', '<div class="split split--top"><div><div class="card"><h3>Coach Jason Tatro</h3><p>Founder, Universal Bay Area. Head coach, Tatro 18U Gold.</p><div class="row"><a class="btn btn--dark" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line2" href="' + sms(C.phone) + '">Text</a></div></div>' +
        '<div class="card"><h3>Follow the club</h3><div class="row"><a class="btn btn--line2" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a class="btn btn--line2" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn btn--line2" href="' + C.x + '" target="_blank" rel="noopener">X</a></div></div>' +
        pic('9134', '', { big: true }) + '</div>' +
        '<form class="form form--light" id="conForm" novalidate><h3>Send the club a note</h3>' + field('cName', 'Name', 'text', 'required autocomplete="name"') + field('cEmail', 'Email', 'email', 'required autocomplete="email"') + select('cWhy', 'What is this about?', ['Joining a team', 'College recruiting', 'Sponsoring or partnering', 'Something else']) + '<div class="fld"><label for="cMsg">Message</label><textarea id="cMsg" rows="4">' + (about ? 'I would like to ask about ' + esc(about) + '.' : '') + '</textarea></div><p class="form__err" id="cErr" hidden>Please add your name and email.</p><button class="btn btn--dark" type="submit">Send message</button>' + formNote() + '</form></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] ? P[page]() : P.home()) + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbX" aria-label="Close photo">Close</button><button class="lb__n lb__n--p" id="lbP" aria-label="Previous photo">&lsaquo;</button><img id="lbI" alt=""><button class="lb__n lb__n--n" id="lbN" aria-label="Next photo">&rsaquo;</button></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbI = document.getElementById('lbI'), set = [], at = 0, last;
  function show(i) { at = (i + set.length) % set.length; lbI.src = set[at].getAttribute('data-full'); lbI.alt = (set[at].querySelector('img') || {}).alt || ''; }
  function openLb(el) { set = [].slice.call(document.querySelectorAll('[data-full]')); last = el; lb.hidden = false; document.body.classList.add('noscroll'); show(set.indexOf(el)); document.getElementById('lbX').focus(); }
  function closeLb() { lb.hidden = true; lbI.removeAttribute('src'); document.body.classList.remove('noscroll'); if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-full]') : null;
    if (el) { e.preventDefault(); openLb(el); return; }
    if (e.target === lb || e.target.id === 'lbX') closeLb();
    if (e.target.id === 'lbP') show(at - 1);
    if (e.target.id === 'lbN') show(at + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-full')) { e.preventDefault(); openLb(e.target); }
  });

  /* players board filter */
  var chips = document.getElementById('chips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    [].forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    var k = b.getAttribute('data-k'), v = b.getAttribute('data-v'), n = 0;
    [].forEach.call(document.getElementById('board').children, function (r) { var on = !k || r.getAttribute('data-' + k) === v; r.hidden = !on; if (on) n++; });
    document.getElementById('boardNone').hidden = n > 0;
  });
  /* schedule team switch */
  var sch = document.getElementById('schips');
  if (sch) sch.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    [].forEach.call(sch.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    [].forEach.call(document.querySelectorAll('.spanel'), function (p) { p.hidden = p.getAttribute('data-t') !== b.getAttribute('data-t'); });
  });

  /* sample forms: nothing is sent anywhere */
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function finish(form, title, text) { form.outerHTML = done(title, text); var d = document.querySelector('.done'); if (d) { d.focus(); d.scrollIntoView({ block: 'center' }); } }
  function wire(id, need, errId, title, textFn, extra) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = need.every(function (n) { return val(n); }) && (!extra || extra());
      var err = errId && document.getElementById(errId);
      if (!ok) { if (err) err.hidden = false; return; }
      finish(f, title, textFn());
    });
  }
  wire('tryForm', ['tFirst', 'tLast', 'tParent', 'tPhone'], 'tErr', 'You are on the list', function () {
    var n = document.querySelectorAll('[name=tSess]:checked').length, pv = document.querySelector('[name=tPriv]:checked');
    return esc(val('tFirst')) + ' is signed up' + (val('tTeam') === 'Not sure yet' ? '' : ' for ' + esc(val('tTeam'))) + (n ? ', ' + n + (n > 1 ? ' sessions' : ' session') : '') + (pv ? ', plus a private workout request' : '') + '. On the real site the coach gets this by text and email.';
  });
  wire('regForm', ['rFirst', 'rLast', 'rParent', 'rPhone'], 'rErr', 'Registration complete', function () { return esc(val('rFirst')) + ' is registered for ' + esc(val('rTeam')) + '. On the real site the family gets a receipt and the coach sees her on the roster.'; }, function () { return document.getElementById('rOk').checked; });
  wire('conForm', ['cName', 'cEmail'], 'cErr', 'Message ready', function () { return 'On the real site this note goes straight to the club.'; });
  wire('noteForm', [], null, 'Note ready', function () { return 'On the real site this goes to the club staff, never to the player.'; });
  var reg = document.getElementById('regForm');
  if (reg) reg.addEventListener('change', function (e) { if (e.target.name === 'rPlan') document.getElementById('rTotal').textContent = '$' + Number(e.target.value).toLocaleString('en-US'); });
  var pre = document.getElementById('pre');
  if (pre) { var want = JSON.parse(pre.textContent), sel = document.getElementById('tTeam'); if (want && sel) [].forEach.call(sel.options, function (o) { if (o.text === want) sel.value = o.value; }); }
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();
