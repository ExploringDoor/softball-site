/* USSSA New York Pride sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.PRIDE, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var AGES = ['8U', '10U', '12U', '14U', '16U', '18U', 'Open'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function span(e) { var a = dt(e.from), b = dt(e.to); return MON[a.getMonth()] + ' ' + a.getDate() + ' to ' + b.getDate() + ', ' + b.getFullYear(); }
  function slug(n) { return n.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-'); }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function g(id) { return D.gallery.filter(function (x) { return x[0] === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  function star() { return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.6l3.1 6.9 7.5.8-5.6 5 1.6 7.4L12 17.9l-6.6 3.8L7 14.3l-5.6-5 7.5-.8z"/></svg>'; }
  /* the red, white and red ribbon that runs under the word Pride in the club logo */
  function ribbon(flip) { return '<svg class="ribbon-x' + (flip ? ' is-flip' : '') + '" viewBox="0 0 1200 54" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C260 66 720 54 1200 16V34C720 72 260 84 0 48Z" fill="#d2202f"/><path d="M0 22C260 58 720 46 1200 8V16C720 54 260 66 0 30Z" fill="#fff"/><path d="M0 4C260 40 720 28 1200-10V8C720 46 260 58 0 22Z" fill="#d2202f"/></svg>'; }

  /* a photo that always shows whole: the box takes the photo's own shape */
  function shot(id, cls, cap) { var p = g(id); return '<figure class="shot ' + (cls || '') + '"><button class="pic" style="aspect-ratio:' + p[1] + '/' + p[2] + '" data-full="' + id + '" aria-label="Open photo: ' + esc(p[3]) + '"><img src="img/photos/' + (cls && cls.indexOf('is-t') > -1 ? 't/' : '') + id + '.webp" alt="' + esc(p[3]) + '" loading="lazy"></button>' + (cap === false ? '' : '<figcaption>' + (cap || esc(p[3])) + '</figcaption>') + '</figure>'; }

  var jn = 0;
  /* every Pride team is named for a color, so each one gets its own jersey */
  function jersey(t) {
    var id = 'pin' + (jn++), dark = t.ink !== '#ffffff', w = t.name.length > 6 ? 21 : 25;
    return '<svg class="jersey" viewBox="0 0 200 178" role="img" aria-label="' + t.age + ' ' + esc(t.name) + ' jersey"><defs><pattern id="' + id + '" width="11" height="10" patternUnits="userSpaceOnUse"><path d="M5.5 0V10" stroke="' + (dark ? '#16254e' : '#ffffff') + '" stroke-opacity="' + (dark ? .16 : .24) + '" stroke-width="1"/></pattern></defs>' +
      '<path d="M69 10 41 19 5 57 33 86 48 71V170Q100 180 152 170V71L167 86 195 57 159 19 131 10Q100 32 69 10Z" fill="' + t.c + '"/>' +
      '<path d="M69 10 41 19 5 57 33 86 48 71V170Q100 180 152 170V71L167 86 195 57 159 19 131 10Q100 32 69 10Z" fill="url(#' + id + ')"/>' +
      '<path d="M9 53 37 82 33 86 5 57ZM191 53 163 82 167 86 195 57Z" fill="#d2202f"/>' +
      '<path d="M69 10Q100 32 131 10L125 8Q100 22 75 8Z" fill="#fff" stroke="#16254e" stroke-opacity=".25"/>' +
      '<text x="100" y="67" text-anchor="middle" font-size="' + w + '" fill="' + t.ink + '" class="jersey__n">' + t.name.toUpperCase() + '</text>' +
      '<text x="100" y="137" text-anchor="middle" font-size="70" fill="' + t.ink + '" class="jersey__a">' + t.age + '</text></svg>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Alumni'], ['champions.html', 'Champions'], ['tournaments.html', 'Tournaments'], ['coaches.html', 'Coaches']];
  var MORE = [['schedule.html', 'Schedule'], ['college-prep.html', 'College prep'], ['facility.html', 'Facility'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] || cur + '.html' === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html" aria-label="USSSA New York Pride home"><img src="img/logo.png" alt="USSSA Pride logo" width="900" height="718"></a>' +
      '<span class="hd__name">New York<br>Pride</span><nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><em>Menu</em></button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in"><nav aria-label="Menu"><a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<div class="sheet__more">' + MORE.map(a).join('') + '</div></nav><p class="sheet__call">Scott Zak, Program Director<br><a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div></div>';
  }
  function footer() {
    function ls(a) { return a.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join(''); }
    return ribbon() + '<footer class="ft"><div class="wrap ft__in"><img class="ft__logo" src="img/logo.png" alt="USSSA Pride logo" width="900" height="718" loading="lazy"><div class="ft__links">' + ls(NAV) + ls([['tryouts.html', 'Tryouts']]) + ls(MORE) + '</div><p class="ft__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><span><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a></span></p></div>' +
      '<p class="ft__note">Sample site built for USSSA New York Pride by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb) { return '<section class="ph"><div class="wrap">' + kick(crumb || 'USSSA New York Pride') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + ribbon(); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(k, t, p, l) { return '<div class="hd2">' + (k ? kick(k) : '') + '<h2>' + t + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (l ? '<a class="lnk" href="' + l[0] + '">' + l[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="4" ' + (extra || '') + '></textarea></div>'; }
  function note() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved.</p>'; }

  function teamCard(t) { return '<a class="tcard" href="team.html?t=' + t.id + '">' + jersey(t) + '<span class="tcard__b"><b>' + t.age + ' ' + t.name + '</b><span>' + esc(t.coach) + '</span></span></a>'; }
  function plPhoto(p) { return p.sample || p.id === 'jessica-lindhurst' ? '<span class="mono">' + (p.sample ? 'SP' : initials(p.n)) + '</span>' : '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.n) + '" loading="lazy" width="640" height="800">'; }
  function plCard(p) {
    var top = p.pit ? p.pit.v[0][1] + ' ERA, ' + p.pit.v[1][1] + ' K' : p.bat ? p.bat.v[0][1] + ' AVG, ' + p.bat.v[1][1] + ' OBP' : '';
    return '<a class="pcard' + (p.sample ? ' is-sample' : '') + '" href="player.html?p=' + p.id + '" data-y="' + p.y + '" data-p="' + esc(p.pos) + '"><span class="pcard__p">' + plPhoto(p) + '<i>' + p.num + '</i></span><span class="pcard__b"><b>' + esc(p.n) + '</b><span>' + p.y + ' &middot; ' + esc(p.pos) + '</span>' + (p.sample ? smp() : top ? '<em>' + top + '</em>' : '') + '</span></a>';
  }
  function alCard(a) {
    var s = slug(a[0]);
    return '<article class="acard" data-y="' + a[3] + '" data-s="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '"><div class="acard__p">' + (a[4] === 'none' ? '<span class="mono">' + initials(a[0]) + '</span>' : '<img src="img/alumni/' + s + '.webp" alt="' + esc(a[0]) + '" loading="lazy" width="480" height="600">') + '</div><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span>' + (a[3] ? '<i>Class of ' + a[3] + '</i>' : '') + '</article>';
  }
  function callBand() { return '<section class="band"><div class="wrap band__in"><div><h2>Looking for a team, or a team to coach?</h2><p>Tryouts for this season are done, but Scott sets up individual tryouts at any age level.</p></div><div class="row"><a class="btn btn--white" href="tryouts.html">Ask for a tryout</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>'; }
  function evCard(e) {
    var a = dt(e.from), ages = Object.keys(e.reg);
    return '<a class="ev" href="tournaments.html?e=' + e.id + '#signup"><span class="ev__d"><i>' + MON[a.getMonth()] + '</i><b>' + a.getDate() + '</b><i>to ' + dt(e.to).getDate() + '</i></span><span class="ev__b"><b>' + e.name + '</b><span>' + ages[0] + ' to ' + ages[ages.length - 1] + ' &middot; ' + e.gg + ' game guarantee</span></span></a>';
  }

  var P = {};

  P.home = function () {
    var lead = ['molly-earsing', 'kendall-griffey', 'samantha-waiss', 'jenna-fryberger', 'elaina-stappenbeck'], real = lead.map(function (i) { return find(D.players, i); }).concat(D.players.filter(function (p) { return !p.sample && p.id !== 'jessica-lindhurst' && lead.indexOf(p.id) < 0; }));
    return '<section class="hero"><div class="hero__in"><div class="hero__pic"><img src="img/photos/studio.webp" alt="Twelve USSSA New York Pride 16U Black players in navy Pride jerseys" width="1600" height="1330" fetchpriority="high"></div>' +
      '<div class="hero__txt"><img class="hero__logo" src="img/logo.png" alt="" width="900" height="718"><h1>Join the Pride</h1><p>Western New York\'s largest and finest college softball preparatory organization. Teams from 8U to 18U.</p><div class="row"><a class="btn btn--red" href="teams.html">See the teams</a><a class="btn btn--line" href="players.html">College coaches</a></div></div></div></section>' + ribbon() +

      sec('sec--pin', hd('2020, 2021, 2022, 2023', 'National champions four years in a row', '', ['champions.html', 'All the titles']) +
        '<div class="nat">' + D.nationals.map(function (n) { var p = g(n.img); return '<a class="nat__c" href="champions.html#y' + n.yr + '"><span class="pic"><img style="object-position:50% ' + ({ 2021: 62, 2020: 45 }[n.yr] || 50) + '%" src="img/photos/' + n.img + '.webp" alt="' + esc(p[3]) + '" loading="lazy"></span><b>' + n.yr + '</b><span>' + n.title + '</span><i>' + n.team + (n.rec ? ', ' + n.rec : '') + '</i></a>'; }).join('') + '</div>') +

      '<section class="sec sec--dark"><div class="wrap">' + hd('For college coaches', 'The 2027s and 2028s', 'Photos, positions, stats and awards on one page each. Tap a player.', ['players.html', 'Open the players board']) + '</div><div class="rail" tabindex="0" aria-label="Pride players, swipe sideways">' + real.map(plCard).join('') + '</div></section>' +

      sec('', hd('Season 2026-27', 'Nine teams, nine colors', 'Every team has its own page with its coach, roster and schedule.', ['teams.html', 'All teams']) + '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div>') +

      '<section class="sec sec--pin"><div class="wrap">' + hd('College bound', D.alumni.length + ' Pride players on to college softball', 'Niagara, Canisius, St. Bonaventure, Mercyhurst, Gannon, RIT and more.', ['commits.html', 'See all ' + D.alumni.length]) + '</div><div class="rail rail--al" tabindex="0" aria-label="Pride alumni, swipe sideways">' + D.alumni.slice(0, 14).map(alCard).join('') + '</div></section>' +

      sec('sec--navy', '<div class="split"><div>' + hd('Hosted by the Pride', 'Bring your team in 2027', 'Three weekends, four game guarantee. Sign ups are open now.') + '<div class="evs">' + D.events.map(evCard).join('') + '</div></div>' + shot('smack23') + '</div>') +

      '<section class="sec"><div class="wrap">' + hd('', 'From the club photo book', '', ['photos.html', 'All ' + D.gallery.length + ' photos']) + '</div><div class="rail rail--ph" tabindex="0" aria-label="Photos, swipe sideways">' + ['huddle', 'black-gold', 'hr-tori', 'ct19', 'east20-rings', 'erie23', 'hug', 'thiel22', 'usa21', 'sterling18'].map(function (id) { return shot(id, 'is-t', false); }).join('') + '</div></section>' + callBand();
  };

  P.teams = function () {
    return hero('Teams', 'Nine teams for 2026-27. The Pride name every team for a color, so here they are in uniform.', 'Season 2026-27') +
      ['18U', '16U', '14U', '12U', '10U', '8U'].map(function (a, i) { var ts = D.teams.filter(function (t) { return t.age === a; }); return ts.length ? ts : []; }).reduce(function (h, ts) { return h + ts.map(teamCard).join(''); }, '<section class="sec sec--pin"><div class="wrap"><div class="tgrid tgrid--big">') + '</div></div></section>' +
      sec('', '<div class="split"><div>' + hd('Want on one?', 'Individual tryouts, any age level', 'The open tryouts for this season were in August. If your daughter is looking for a team now, call Scott and he will set up a time.') + '<div class="row"><a class="btn btn--red" href="tryouts.html">Ask for a tryout</a></div></div>' + shot('black-gold') + '</div>');
  };

  P.team = function () {
    var t = find(D.teams, qs('t')) || D.teams[2], hs = /16|18/.test(t.age), board = t.board ? D.players.filter(function (p) { return p.team === t.board; }).sort(function (a, b) { return a.num - b.num; }) : null;
    document.title = t.age + ' ' + t.name + ' | USSSA New York Pride';
    var tr = D.travel.filter(function (x) { return x.team === t.age + ' ' + t.name; })[0], ros;
    if (board) ros = hd('Roster', t.age + ' ' + t.name + ' roster', 'This is the 2025-26 roster the club posted for this team. The 2026-27 roster drops in here as soon as it is set.') + '<div class="pgrid">' + board.map(plCard).join('') + '</div>';
    else if (t.roster) ros = hd('Roster', t.age + ' ' + t.name + ', 2026-27', 'First names and last initials here, because these players are 12 and under.') + '<div class="rl">' + t.roster.map(function (r) { return '<div><i>' + r[0] + '</i><b>' + r[1] + '</b><span>' + r[2] + '</span></div>'; }).join('') + '</div>';
    else ros = hd('Roster', 'Roster', 'The club has not posted this roster yet. One sample row shows how each player will look.') + '<div class="rl"><div><i>10</i><b>Sample Player</b><span>' + (hs ? '2028, SS' : 'SS') + '</span>' + smp() + '</div></div>' + (hs ? '<p class="fine">Every ' + t.age + ' player gets her own page for college coaches. <a href="player.html?p=sample">Open the sample player page</a>.</p>' : '');
    return '<section class="ph ph--team"><div class="wrap ph__team"><div>' + kick('<a href="teams.html">Teams</a> &middot; 2026-27') + '<h1>' + t.age + ' ' + t.name + '</h1><dl class="facts"><div><dt>Head coach</dt><dd>' + esc(t.coach) + '</dd></div>' + (t.asst ? '<div><dt>Assistants</dt><dd>' + esc(t.asst) + '</dd></div>' : '') + (t.student ? '<div><dt>Student coach</dt><dd>' + esc(t.student) + '</dd></div>' : '') + '<div><dt>Trains at</dt><dd><a href="facility.html">Sports Performance Park</a></dd></div>' + (t.games ? '<div><dt>Watch</dt><dd>' + t.games + '</dd></div>' : '') + '</dl></div>' + jersey(t) + '</div></section>' + ribbon() +
      sec('sec--pin', ros) +
      (t.photo ? sec('', '<div class="mid">' + shot(t.photo, '', t.photoCap) + '</div>') : '') +
      sec(t.photo ? 'sec--pin' : '', tr ? hd(tr.yr, 'Where they played', 'The tournament schedule the club posted for ' + t.age + ' ' + t.name + ' last season.') + table(tr.rows) : hd('Schedule', 'Schedule', 'Games, practices and tournaments list here once the club posts them.') + '<div class="evs evs--row">' + D.events.filter(function (e) { return e.reg[t.age] != null; }).map(evCard).join('') + '</div>' + (t.age === '8U' ? '<p class="fine">See the <a href="schedule.html">club schedule</a> for the weekends the Pride hosts.</p>' : '<p class="fine">These are the 2027 weekends the Pride hosts with a ' + t.age + ' division.</p>')) + callBand();
  };
  function table(rows) { return '<div class="sch">' + rows.map(function (r) { return '<div><i>' + r[0] + '</i><b>' + r[1] + '</b><span>' + r[2] + '</span></div>'; }).join('') + '</div>'; }

  P.players = function () {
    return hero('Players board', 'Pride players in the classes of 2027 and 2028.', 'For college coaches') +
      sec('sec--pin', '<div class="chips" id="chips" role="group" aria-label="Filter players"><button class="chip" aria-pressed="true" data-k="">All</button><button class="chip" aria-pressed="false" data-k="2027">2027</button><button class="chip" aria-pressed="false" data-k="2028">2028</button><button class="chip" aria-pressed="false" data-k="p">Pitchers</button><button class="chip" aria-pressed="false" data-k="c">Catchers</button><button class="chip" aria-pressed="false" data-k="i">Infield</button><button class="chip" aria-pressed="false" data-k="o">Outfield</button></div><div class="pgrid" id="board">' + D.players.map(plCard).join('') + '</div><p class="fine">Players, positions, photos, stats and awards are from the club\'s own 2025-26 rosters and profile pages. Players still in high school this year are shown. No phone numbers, home addresses or emails: coaches reach players through the club.</p>') +
      sec('sec--navy', '<div class="split"><div>' + hd('Coaches', 'Ask about a player', 'Every request goes to the club, not to the player.') + '<p><a class="bigtel" href="' + tel(C.phone) + '">' + C.phone + '</a><br>Scott Zak, Program Director</p></div>' + coachForm() + '</div>');
  };
  function coachForm(who) { return '<form class="form sample-form">' + field('c_name', 'Your name', 'text', 'required') + '<div class="two">' + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '</div>' + field('c_who', 'Player', 'text', who ? 'value="' + esc(who) + '"' : 'placeholder="Name, class or position"') + area('c_msg', 'Message') + '<button class="btn btn--red" type="submit">Send to the club</button>' + note() + '</form>'; }

  P.player = function () {
    var p = find(D.players, qs('p')) || find(D.players, 'sample'), t = p.team === '16U Lime' ? '<a href="team.html?t=16u-lime">16U Lime</a>' : p.team, i = D.players.indexOf(p), nx = D.players[(i + 1) % D.players.length];
    document.title = p.n + ' | USSSA New York Pride';
    function st(b) { return '<div class="st' + (b.v.length === 4 ? ' is-4' : '') + '">' + b.v.map(function (v, k) { return '<div' + (k < 3 ? ' class="is-big"' : '') + '><b>' + v[1] + '</b><span>' + v[0] + '</span></div>'; }).join('') + '</div>'; }
    var f = [['Class', p.y], ['Position', p.pos], ['Bats / Throws', p.bt], ['Height', p.ht], ['High school', p.hs], ['Team', t + (p.sample ? '' : ', 2025-26')], ['Status', p.st], ['Intended major', p.major], ['Also', p.act]].filter(function (x) { return x[1]; });
    var blocks = '';
    if (p.pit) blocks += '<div class="blk"><h2>Pitching <small>' + p.pit.yr + '</small></h2>' + st(p.pit) + '<h3>Pitch speeds, mph</h3><div class="mph">' + p.pit.mph.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div></div>';
    if (p.bat) blocks += '<div class="blk"><h2>Batting <small>' + p.bat.yr + '</small></h2>' + st(p.bat) + '</div>';
    if (p.run) blocks += '<div class="blk"><h2>Speed <small>seconds</small></h2><div class="mph">' + p.run.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div></div>';
    if (p.aw) blocks += '<div class="blk"><h2>Awards</h2><ul class="aw">' + p.aw.map(function (a) { return '<li>' + star() + '<span>' + esc(a) + '</span></li>'; }).join('') + '</ul></div>';
    if (p.note) blocks += '<div class="blk"><p>' + p.note + '</p></div>';
    var tr = D.travel.filter(function (x) { return x.team === p.team; })[0];
    return '<section class="pl"><div class="wrap pl__in"><div class="pl__p">' + plPhoto(p) + '</div><div class="pl__t">' + kick('<a href="players.html">Players board</a>') + (p.sample ? smp('Sample player. Every detail on this page is made up to show the layout.') : '') + '<span class="pl__num">' + p.num + '</span><h1>' + esc(p.n) + '</h1><p class="ph__sub">' + p.y + ' &middot; ' + esc(p.pos) + ' &middot; ' + esc(p.hs) + '</p><div class="row"><a class="btn btn--red" href="#ask">Ask about ' + esc(p.sample ? 'this player' : p.n.split(' ')[0]) + '</a><button class="btn btn--line" id="copy" type="button">Copy link</button></div></div></div></section>' + ribbon() +
      sec('sec--pin', '<div class="split split--top"><div>' + (blocks || '<div class="blk"><h2>Stats</h2><p>The club has not posted stats for ' + esc(p.n.split(' ')[0]) + ' yet. Batting, pitching, speed and awards show up here the moment they are added.</p><a class="lnk" href="player.html?p=sample">See a filled in sample page</a></div>') + '</div><div><div class="blk"><h2>Profile</h2><dl class="facts facts--ink">' + f.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl></div></div></div>') +
      (tr ? sec('', hd(tr.yr, 'Where ' + tr.team + ' played') + table(tr.rows)) : '') +
      '<section class="sec sec--navy" id="ask"><div class="wrap"><div class="split"><div>' + hd('College coaches', 'Ask about ' + esc(p.sample ? 'this player' : p.n.split(' ')[0]), 'Your note goes to Scott Zak, Program Director, not to the player.') + '<p><a class="bigtel" href="' + tel(C.phone) + '">' + C.phone + '</a></p></div>' + coachForm(p.n + ', ' + p.y) + '</div></div></section>' +
      '<a class="next" href="player.html?p=' + nx.id + '"><span>Next player</span><b>' + esc(nx.n) + '</b><i>' + nx.y + ', ' + esc(nx.pos) + '</i></a>';
  };

  P.commits = function () {
    var yrs = [2026, 2022, 2021, 2020, 2019, 2018, 2017];
    return hero('Pride alumni', D.alumni.length + ' Pride players who went on to college softball, by high school class.', 'College bound') +
      sec('sec--pin', '<div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-k="">All</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-k="' + y + '">' + y + '</button>'; }).join('') + '</div><div class="fld fld--q"><label for="q">Find a player or college</label><input id="q" type="search" placeholder="Try Niagara"></div><div class="agrid" id="board">' + D.alumni.map(alCard).join('') + '</div><p class="fine" id="none" hidden>No match. Try another name.</p><p class="fine">Class of 2017 to 2022 is from the club\'s College Bound page and home page. Class of 2026 is from the players\' own profile pages on the club site.</p>') +
      sec('sec--navy', hd('They come back', 'Pride players who came back to coach') + '<div class="bgrid">' + D.back.map(function (b) { return '<div class="bk"><img src="img/' + b[1] + '.webp" alt="' + b[0] + '" loading="lazy" width="480" height="600"><div><b>' + b[0] + '</b><span>' + b[2] + '</span><p>' + b[3] + '</p></div></div>'; }).join('') + '</div>') +
      sec('', hd('2018 and 2019', 'High school honors', 'From the club\'s High School Honors page.') + '<div class="hon">' + D.hsHonors.map(function (h) { return '<div><h3>' + h[0] + '</h3><span>' + h[1] + '</span><ul>' + h[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') + callBand();
  };

  P.champions = function () {
    return hero('Champions', 'Four USSSA national titles in four years, and a lot of long weekends that ended with a trophy.', 'Titles') +
      D.nationals.map(function (n, i) { return '<section class="sec ' + (i % 2 ? '' : 'sec--pin') + '" id="y' + n.yr + '"><div class="wrap"><div class="champ"><div class="champ__t"><span class="champ__y">' + n.yr + '</span><h2>' + n.title + '</h2><dl class="facts facts--ink"><div><dt>Team</dt><dd>' + n.team + '</dd></div>' + (n.rec ? '<div><dt>Record</dt><dd>' + n.rec + '</dd></div>' : '') + (n.where ? '<div><dt>Where</dt><dd>' + n.where + '</dd></div>' : '') + '</dl>' + (n.note ? '<p>' + n.note + '</p>' : '') + '</div>' + shot(n.img, '', false) + '</div><div class="trio">' + n.extra.map(function (x) { return shot(x, 'is-t', false); }).join('') + '</div></div></section>'; }).join('') +
      sec('sec--navy', hd('The trophy case', 'More titles', 'Highlights from the club\'s home page, 2016 to 2023. Tap a row with a camera to see the team.') + '<div class="tt">' + D.titles.map(function (t) { var cam = t[4]; return '<' + (cam ? 'button type="button" data-full="' + cam + '"' : 'div') + ' class="tt__r"><i>' + t[0] + '</i><span><b>' + t[2] + '</b><em>' + t[1] + ', ' + t[3] + '</em></span>' + (cam ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-2h4l2 2h4v12H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"></svg>') + '</' + (cam ? 'button' : 'div') + '>'; }).join('') + '</div>') + callBand();
  };

  P.tournaments = function () {
    return hero('Pride tournaments', 'Three weekends in 2027. Four game guarantee, 12 teams to an age group.', 'Hosted by the Pride') +
      sec('sec--pin', '<div class="tev">' + D.events.map(function (e) { return '<div class="tev__c"><h2>' + e.name + '</h2><p class="tev__d">' + span(e) + '</p><div class="tev__g">' + Object.keys(e.reg).map(function (a) { return '<div><b>' + a + '</b><span class="bar"><i style="width:' + Math.round(e.reg[a] / e.cap * 100) + '%"></i></span><em>' + e.reg[a] + ' of ' + e.cap + '</em></div>'; }).join('') + '</div><a class="btn btn--navy" href="#signup" data-ev="' + e.id + '">Sign up a team</a></div>'; }).join('') + '</div><p class="fine">Teams registered on the club\'s tournament page on December 24, 2026. A spot is held once the entry fee is paid.</p>') +
      sec('sec--navy', hd('Team sign up', 'Sign up in about a minute', 'Pick your age group, tap the weekends you want, and see the total before you send it.') +
        '<form class="form form--wide sample-form" id="evForm"><p class="stp"><b>1</b>Age group</p><div class="seg" role="radiogroup" aria-label="Age group">' + ['10U', '12U', '14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="e_age" value="' + a + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<p class="stp"><b>2</b>Weekends</p><div class="opts">' + D.events.map(function (e) { return '<label class="opt" data-id="' + e.id + '"><input type="checkbox" name="e_ev" value="' + e.id + '"><i aria-hidden="true"></i><span><b>' + e.name + '</b><em>' + span(e) + '</em></span><u></u></label>'; }).join('') + '</div><p class="err" id="evErr" hidden>Tap at least one weekend.</p>' +
        '<p class="stp"><b>3</b>Your team</p><div class="two">' + field('e_team', 'Full team name', 'text', 'required') + field('e_coach', 'Coach', 'text', 'required') + '</div><div class="two">' + field('e_phone', 'Mobile', 'tel', 'required') + field('e_email', 'Email', 'email', 'required') + '</div><div class="two">' + field('e_city', 'City and state') + field('e_usssa', 'USSSA number') + '</div>' +
        '<div class="sum" aria-live="polite"><div id="evList"></div><p class="sum__t"><span>Total ' + smp('Sample fee') + '</span><b id="evTot">$0</b></p></div><button class="btn btn--red" type="submit">Sign up my team</button>' + note() + '<p class="fine">The club has not posted 2027 entry fees. $' + D.sampleFee + ' is the fee on its fall 2025 flyers, used here to show how the total works.</p></form>', 'signup') +
      sec('', '<div class="split"><div>' + hd('Who comes', 'Teams registered at past Pride weekends') + '<div class="sch">' + D.pastEvents.map(function (e) { return '<div><i>' + e[2] + ' teams</i><b>' + e[0] + '</b><span>' + e[1] + ', ' + e[3] + '</span></div>'; }).join('') + '</div><p class="fine">Past fall events had food trucks, a T-shirt and apparel vendor on site and a team costume contest at Halloween Havoc. Fields for 2027 post here once they are set.</p></div>' + shot('smack23') + '</div>');
  };

  P.schedule = function () {
    return hero('Schedule', 'What is coming up, and where Pride teams played last summer.', '2026-27') +
      sec('sec--pin', hd('Summer 2027', 'Pride tournament weekends') + '<div class="evs evs--row">' + D.events.map(evCard).join('') + '</div><p class="fine">Team games and practices for 2027 are not posted yet. Each team page has its own spot for them.</p>') +
      D.travel.map(function (t, i) { return sec(i % 2 ? 'sec--pin' : '', hd(t.yr, t.team + ' tournaments') + table(t.rows)); }).join('') +
      sec('sec--navy', '<div class="split"><div>' + hd('Results', 'Four national titles, 2020 to 2023', 'Titles and top finishes from 2016 on are on the champions page.', ['champions.html', 'See the titles']) + '</div>' + shot('erie23') + '</div>') + callBand();
  };

  P.tryouts = function () {
    var pre = qs('t');
    return hero('Tryouts', 'Open tryouts for 2026-27 are finished. Individual tryouts are open at any age level.', 'Join the Pride') +
      sec('sec--navy', '<div class="split split--top"><form class="form sample-form" id="tryForm"><h2>Ask for an individual tryout</h2><p class="stp"><b>1</b>Level</p><div class="seg" role="radiogroup" aria-label="Level">' + AGES.map(function (a, i) { return '<label><input type="radio" name="t_age" value="' + a + '"' + (a === (pre || '14U') ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div><p class="stp"><b>2</b>Player</p><div class="two">' + field('t_first', 'First name', 'text', 'required') + field('t_last', 'Last name', 'text', 'required') + '</div><div class="two">' + field('t_dob', 'Birth date', 'date', 'required') + field('t_team', 'Current travel team') + '</div><div class="two">' + select('t_thr', 'Throws', ['Right', 'Left']) + select('t_hit', 'Hits', ['Right', 'Left', 'Both']) + '</div><p class="lab">Positions</p><div class="seg seg--multi">' + ['P', 'C', '1B', '2B', '3B', 'SS', 'OF'].map(function (x) { return '<label><input type="checkbox" name="t_pos" value="' + x + '"><span>' + x + '</span></label>'; }).join('') + '</div><p class="stp"><b>3</b>Parent or guardian</p>' + field('t_par', 'Name', 'text', 'required') + '<div class="two">' + field('t_ph', 'Mobile', 'tel', 'required') + field('t_em', 'Email', 'email', 'required') + '</div><button class="btn btn--red" type="submit">Send to Scott</button>' + note() + '</form>' +
        '<div>' + hd('Or just call', 'Scott Zak, Program Director') + '<p><a class="bigtel" href="' + tel(C.phone) + '">' + C.phone + '</a></p><p>Coaching or team questions: Scott, or Ed Clark at <a href="' + tel(C.phone2) + '">' + C.phone2 + '</a>.</p>' + shot('huddle', '', false) + '</div></div>') +
      sec('sec--pin', '<div class="split split--top"><div>' + hd('How open tryouts run', 'Six dates, come to one or all', 'This is how the August 2026 tryouts ran. 2027 dates post here when they are set.') + '<div class="sch"><div><i>August 3 to 7</i><b>5:30 to 8:00 pm</b><span>Registration at 5:30 pm</span></div><div><i>August 8</i><b>Saturday morning, until noon</b><span>Registration at 9:30 am, tryouts right after</span></div></div><p>Levels 7/8U, 10U, 12U, 14U, 16U, 18U and Open. The club recommends coming to the first day. More than one date is optional.</p></div><div>' + hd('Where', 'Sports Performance Park') + '<p>4545 Transit Road, Williamsville, NY 14221, in the Eastern Hills Mall.</p><div class="row"><a class="btn btn--navy" href="' + C.maps + '" target="_blank" rel="noopener">Open in Maps</a><a class="btn btn--navyline" href="facility.html">See the facility</a></div></div></div>');
  };

  P.register = function () {
    return hero('Register', 'For players who have been offered a spot. Three short steps on your phone.', 'Season 2026-27') +
      sec('sec--navy', '<div class="split split--top"><form class="form sample-form"><p class="stp"><b>1</b>Player</p><div class="two">' + field('r_first', 'First name', 'text', 'required') + field('r_last', 'Last name', 'text', 'required') + '</div><div class="two">' + field('r_dob', 'Birth date', 'date', 'required') + select('r_team', 'Team', D.teams.map(function (t) { return t.age + ' ' + t.name; })) + '</div><p class="stp"><b>2</b>Uniform</p><div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number, first choice', 'text', 'inputmode="numeric" maxlength="2"') + '</div><p class="stp"><b>3</b>Parent or guardian</p>' + field('r_par', 'Name', 'text', 'required') + '<div class="two">' + field('r_ph', 'Mobile', 'tel', 'required') + field('r_em', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required><span>I agree to the player and parent code of conduct ' + smp() + '</span></label><button class="btn btn--red" type="submit">Finish registration</button>' + note() + '</form><div>' + hd('', 'Not on a team yet?', 'Start with a tryout. Scott sets up individual tryouts at any age level.', ['tryouts.html', 'Ask for a tryout']) + '<p class="fine">The club has not posted its season fee, so no price is shown and no card is asked for here.</p>' + shot('gl23-hands', '', false) + '</div></div>');
  };

  P.coaches = function () {
    function row(t) { return '<a class="co" href="team.html?t=' + t.id + '"><i style="background:' + t.c + ';color:' + t.ink + '">' + t.age + '</i><span><b>' + esc(t.coach) + '</b><em>' + t.age + ' ' + t.name + '</em>' + (t.asst ? '<small>With ' + esc(t.asst) + '</small>' : '') + '</span></a>'; }
    return hero('Coaches', 'The people running the Pride this season.', 'Season 2026-27') +
      sec('sec--pin', '<div class="lead"><div class="lead__c"><img src="img/coaches/scott-zak.webp" alt="Scott Zak" width="480" height="600"><div><h2>Scott Zak</h2><p class="role">Program Director</p><p>Coached 18U Red, with three of the original Pride girls on it, to an 8-0 run and the 2020 USSSA Eastern National title. His daughter Athena was one of the three. She went on to St. Thomas Aquinas College.</p><div class="row"><a class="btn btn--red" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></div><div class="lead__c"><span class="mono">EC</span><div><h2>Ed Clark</h2><p class="role">12U Blue head coach</p><p>Coached Pride Blue to the 2023 USSSA Great Lakes National title at 8-1. Call Ed or Scott about coaching a Pride team.</p><div class="row"><a class="btn btn--navy" href="' + tel(C.phone2) + '">' + C.phone2 + '</a></div></div></div></div>') +
      sec('', hd('', 'Head coaches by team') + '<div class="cos">' + D.teams.map(row).join('') + '</div>') +
      sec('sec--navy', '<div class="split"><div class="lead__c is-l"><img src="img/coaches/lilly-bromstead.webp" alt="Lilly Bromstead" loading="lazy" width="480" height="600"><div><h2>Lilly Bromstead</h2><p class="role">Assistant coach, 12U Blue</p><p>Played for Pride Blue, class of 2025. Now she helps coach the 12s.</p><a class="lnk" href="commits.html">More players who came back</a></div></div><div>' + hd('Coach with us', 'Have a team, or want one?', 'If you coach, or want to move a team to the Pride, call Scott at ' + C.phone + ' or Ed at ' + C.phone2 + '.', ['contact.html', 'Send a message']) + '</div></div>');
  };

  P['college-prep'] = function () {
    return hero('College prep', 'The goal is to take her game to the college level. Here is how the club helps her get there.', 'The plan') +
      sec('sec--pin', '<div class="split split--top"><div>' + hd('', 'What the Pride do') + '<ul class="ticks"><li>Play a USSSA national level tournament and travel to tournaments across the northeast</li><li>Take older teams to college showcases that fit their age</li><li>Post a page with stats and awards for each high school player</li><li>Train year round at Sports Performance Park with fields, cages, pitching lanes and conditioning</li></ul></div><div>' + hd('', 'Guides from the club') + '<div class="docs">' + D.docs.map(function (d) { return '<a href="' + C.site + '/documents/' + d[0] + '" target="_blank" rel="noopener"><b>' + d[1] + '</b><span>' + d[2] + '</span><i>PDF</i></a>'; }).join('') + '</div></div></div>') +
      sec('', hd('Showcase events', 'Where college coaches saw them in 2026') + table([D.travel[0].rows[3], D.travel[0].rows[4], D.travel[0].rows[7], D.travel[1].rows[1]].map(function (r) { return r; }))) +
      sec('sec--navy', '<div class="split"><div>' + hd('The result', D.alumni.length + ' Pride players on to college softball', 'From Niagara University and Canisius to St. Bonaventure and Mercyhurst.', ['commits.html', 'Meet them']) + '</div><div>' + hd('Useful links', 'Start here') + '<div class="docs docs--d"><a href="https://web3.ncaa.org/ecwr3/" target="_blank" rel="noopener"><b>NCAA Eligibility Center</b><span>Get your number</span></a><a href="https://www.collegeboard.org" target="_blank" rel="noopener"><b>College Board</b><span>SAT and AP</span></a></div></div></div>');
  };

  P.facility = function () {
    return hero('Sports Performance Park', 'The Pride train indoors, year round, at the Eastern Hills Mall.', 'Where we train') +
      sec('sec--pin', '<div class="split"><div><div class="spp">' + D.spp.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div><p>Also on site: HitTrax, a pro shop, a fitness gym and private softball instructors.</p></div>' + shot('camp18') + '</div>') +
      sec('sec--navy', '<div class="split"><blockquote><p>The facility is top notch and spacious.</p><cite>Scott Zak, on the Sports Performance Park website</cite></blockquote>' + shot('freeze') + '</div>') +
      sec('', '<div class="split split--top"><div>' + hd('Visit', '4545 Transit Road', 'Williamsville, NY 14221, in the Eastern Hills Mall.') + '<div class="row"><a class="btn btn--navy" href="' + C.maps + '" target="_blank" rel="noopener">Open in Maps</a><a class="btn btn--navyline" href="https://sportsperformancepark.com" target="_blank" rel="noopener">Facility website</a></div></div><div>' + hd('', 'Rent a cage or book a lesson', 'Sports Performance Park takes its own bookings at <a href="tel:7165652096">716-565-2096</a>.') + '</div></div><div class="duo">' + shot('camp18-cage') + shot('jump') + '</div>');
  };

  P.photos = function () { return hero('Photos', D.gallery.length + ' photos from the club\'s own pages. Tap one to open it.', 'Photo book') + sec('sec--pin', '<div class="mas">' + D.gallery.map(function (x) { return shot(x[0], 'is-t', false); }).join('') + '</div>'); };

  P.news = function () {
    return hero('News', 'What is going on with the Pride.', 'Club news') + sec('sec--pin', '<div class="news">' + D.news.map(function (n) { return '<article><div class="news__p">' + shot(n.img, 'is-t', false) + '</div><div><span>' + n.d + '</span><h2>' + n.t + '</h2><p>' + n.p + '</p><a class="lnk" href="' + n.l[0] + '">' + n.l[1] + '</a></div></article>'; }).join('') + '</div>') + callBand();
  };

  P.about = function () {
    return hero('About the Pride', 'Fast pitch softball in East Amherst and Clarence, New York since 2014.', 'Who we are') +
      sec('sec--pin', '<div class="split"><div>' + hd('', 'A clear plan to play in college') + '<p>The club started in 2014 with one idea: the goal of every travel player should be to someday take her game to the college level. What sets the Pride apart is a clear game plan and process to get her there.</p><p>We expect a lot from our players. We look for skill, and for the mindset to represent the team and put in the time.</p><div class="row"><a class="btn btn--navy" href="college-prep.html">How college prep works</a></div></div>' + shot('sterling18') + '</div>') +
      sec('', '<div class="split">' + shot('gl23') + '<div>' + hd('USSSA Pride', 'Why the name') + '<p>The club was selected to represent the USSSA Pride program, and its teams wear USSSA Pride pro fast pitch gear.</p><p>In November 2018 the club brought Pride player Alex Powers and Sierra Romero to Sports Performance Park for a two session camp.</p></div></div>') +
      sec('sec--navy', '<div class="spp spp--d"><div><b>4</b><span>USSSA national titles, 2020 to 2023</span></div><div><b>' + D.alumni.length + '</b><span>players on to college softball</span></div><div><b>' + D.teams.length + '</b><span>teams this season, 8U to 18U</span></div><div><b>3</b><span>tournament weekends hosted in summer 2027</span></div></div>') +
      sec('', '<div class="duo">' + shot('camp18') + shot('camp18-cage') + '</div>') + callBand();
  };

  P.contact = function () {
    return hero('Contact', 'Call, email or send a note.', 'Reach the Pride') +
      sec('sec--navy', '<div class="split split--top"><div class="who"><div><h2>Scott Zak</h2><p>Program Director. Tryouts, tournaments, coaching.</p><a class="bigtel" href="' + tel(C.phone) + '">' + C.phone + '</a><p><a href="mailto:' + C.email + '">' + C.email + '</a></p></div><div><h2>Ed Clark</h2><p>Coaching and team questions.</p><a class="bigtel" href="' + tel(C.phone2) + '">' + C.phone2 + '</a></div><div><h2>Where we train</h2><p>Sports Performance Park, 4545 Transit Road, Williamsville, NY 14221</p><a class="lnk" href="' + C.maps + '" target="_blank" rel="noopener">Open in Maps</a></div><p><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> &nbsp; <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a></p></div><form class="form sample-form">' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_ph', 'Mobile', 'tel') + field('m_em', 'Email', 'email', 'required') + '</div>' + select('m_ab', 'About', ['Tryouts', 'A tournament', 'A player (college coach)', 'Coaching with the Pride', 'Something else']) + area('m_msg', 'Message', 'required') + '<button class="btn btn--red" type="submit">Send</button>' + note() + '</form></div>');
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" type="button">Close</button><button class="lb__p" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></button><figure><img alt=""><figcaption></figcaption></figure><button class="lb__n" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></button></div>';

  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* tournament sign up */
  var ef = document.getElementById('evForm');
  if (ef) {
    var calc = function () {
      var age = ef.querySelector('input[name=e_age]:checked').value, rows = [];
      Array.prototype.forEach.call(ef.querySelectorAll('.opt'), function (el) {
        var e = find(D.events, el.getAttribute('data-id')), ok = e.reg[age] != null, box = el.querySelector('input');
        box.disabled = !ok; if (!ok) box.checked = false; el.classList.toggle('is-off', !ok);
        el.querySelector('u').textContent = ok ? (e.cap - e.reg[age]) + ' of ' + e.cap + ' spots open' : 'No ' + age + ' division';
        if (box.checked) rows.push(e);
      });
      document.getElementById('evList').innerHTML = rows.length ? rows.map(function (e) { return '<p><span>' + e.name + ', ' + age + '</span><b>$' + D.sampleFee + '</b></p>'; }).join('') : '<p><span>Tap a weekend to add it.</span></p>';
      document.getElementById('evTot').textContent = '$' + (rows.length * D.sampleFee).toLocaleString('en-US'); if (rows.length) document.getElementById('evErr').hidden = true;
    };
    var pick = function (id) { var b = ef.querySelector('.opt[data-id="' + id + '"] input'); if (b && !b.disabled) { b.checked = true; calc(); } };
    ef.addEventListener('change', calc);
    ef.addEventListener('submit', function (e) { if (!ef.querySelector('input[name=e_ev]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('evErr').hidden = false; ef.querySelector('.opts').scrollIntoView({ block: 'center' }); } });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ev]'), function (a) { a.addEventListener('click', function () { pick(a.getAttribute('data-ev')); }); });
    calc(); if (qs('e')) pick(qs('e'));
  }

  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.innerHTML = '<div class="done">' + star() + '<h2>That\'s all it takes</h2><p>This is a sample site, so nothing was sent. On the live site this goes straight to the club, and you get a confirmation.</p></div>'; f.scrollIntoView({ block: 'center' }); });
  });

  /* filters */
  var chips = document.getElementById('chips');
  if (chips) {
    var q = document.getElementById('q'), k = '', RX = { p: /(^|, )(P|RHP|LHP)(,|$)/, c: /(^|, )C(,|$)/, i: /1B|2B|3B|SS/, o: /OF/ };
    var apply = function () {
      var s = q ? q.value.trim().toLowerCase() : '', n = 0;
      Array.prototype.forEach.call(document.getElementById('board').children, function (el) { var ok = (!k || (RX[k] ? RX[k].test(el.getAttribute('data-p')) : el.getAttribute('data-y') === k)) && (!s || (el.getAttribute('data-s') || '').indexOf(s) > -1); el.hidden = !ok; if (ok) n++; });
      var no = document.getElementById('none'); if (no) no.hidden = n > 0;
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; k = b.getAttribute('data-k'); Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    if (q) q.addEventListener('input', apply);
  }

  /* lightbox */
  var lb = document.getElementById('lb'), li = lb.querySelector('img'), lc = lb.querySelector('figcaption'), set = [], at = 0, last = null;
  function show(i) { at = (i + set.length) % set.length; li.src = 'img/photos/' + set[at] + '.webp'; li.alt = lc.textContent = g(set[at])[3]; }
  function openLb(el) { last = el; set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); }
  function closeLb() { lb.hidden = true; li.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]'); if (t) { openLb(t); return; }
    if (e.target.closest('.lb__p')) return show(at - 1);
    if (e.target.closest('.lb__n')) return show(at + 1);
    if (e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });

  var cp = document.getElementById('copy');
  if (cp) cp.addEventListener('click', function () { var ok = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(ok, ok); else ok(); });
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
