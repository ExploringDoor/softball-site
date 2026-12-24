/* NWO Lady Irish sample site. Plain JS, no build step. data.js holds the content, alumni.js the college list, this file draws each page. */
(function () {
  'use strict';
  var D = window.IRISH, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  /* college list */
  var AL = [], yr = 0;
  window.IRISH_ALUMNI.trim().split('\n').forEach(function (l) {
    if (/^\d+$/.test(l)) { yr = +l; return; }
    var p = l.split('|'); AL.push({ y: yr, n: p[0], hs: p[1], c: p[2], ph: p[3] || '' });
  });
  var FACES = AL.filter(function (a) { return a.ph; }).sort(function (a, b) { return b.y - a.y; });
  var TITLES = D.results.filter(function (r) { return r[2] === 'C'; }).length + D.moreTitles;
  var FINALS = D.results.filter(function (r) { return r[2] === 'R'; }).length;
  var PLAYERS = D.teams.reduce(function (s, t) { return s + t.n; }, 0);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function range(e) { var a = dt(e.from), b = dt(e.to); return MON[a.getMonth()] + ' ' + a.getDate() + (b - a < 1.2e8 ? ' and ' : ' to ') + (a.getMonth() === b.getMonth() ? '' : MON[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear(); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function last(n) { return n.split(' ').slice(-1)[0]; }
  function initials(n) { var p = n.replace(/[^A-Za-z ]/g, '').trim().split(/\s+/); return p[0][0] + p[p.length - 1][0]; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  var picN = 0;
  function pic(src, alt, cls, open) {
    var d = D.dims[src] || [4, 3], f = 'img/' + src + '.webp';
    return '<div class="pic ' + (cls || '') + '" style="--r:' + d[0] + '/' + d[1] + '"' + (open === false ? '' : ' data-full="' + f + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"') + '><img src="' + f + '" alt="' + esc(alt) + '" width="' + d[0] + '" height="' + d[1] + '"' + (++picN > (page === 'photos' ? 14 : 2) ? ' loading="lazy"' : '') + '></div>';
  }
  function face(a, cls) {
    return a.ph ? '<div class="face ' + (cls || '') + '"><img src="img/alumni/' + a.ph + '.webp" alt="' + esc(a.n) + '" width="400" height="500" loading="lazy"></div>' : '<div class="face face--mono ' + (cls || '') + '" aria-hidden="true"><b>' + esc(initials(a.n)) + '</b></div>';
  }
  var ARROW = '<svg class="arw" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var LEAF = '<svg class="leaf" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 19C12 13 12 4 16.500 4c2 0 3 1.500 3.500 3 .5-1.500 1.500-3 3.500-3C28 4 28 13 20 19zM19 20.500c-6 7.500-15 7-15 2.500 0-2 1.500-3 3-3.500-1.500-.5-3-1.500-3-3.500 0-4.500 9-4 15 4.500zM21 20.500c6 7.500 15 7 15 2.500 0-2-1.500-3-3-3.500 1.500-.5 3-1.500 3-3.500 0-4.500-9-4-15 4.500zM19 20h2c0 6 1.500 11 5 15l-2.500 1.500C20 32 19 26 19 20z"/></svg>';

  var NAV = [['teams.html', 'Teams'], ['college.html', 'College'], ['schedule.html', 'Results'], ['tournaments.html', 'Tournaments'], ['training.html', 'Training'], ['tryouts.html', 'Tryouts'], ['photos.html', 'Photos'], ['about.html', 'About'], ['contact.html', 'Contact']];
  var MORE = [['players.html', 'For college coaches'], ['facility.html', 'TriplePlay facility'], ['register.html', 'Register'], ['news.html', 'News']];

  function link(n) { var cur = location.pathname.split('/').pop() || 'index.html'; return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
  function header() {
    return '<header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html"><img src="img/logo.png" alt="Lady Irish" width="700" height="662"><span>NWO Lady Irish<i>Toledo fastpitch</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(link).join('') + '</nav>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button></div><div class="sock" aria-hidden="true"></div></header>' +
      '<div class="sheet" id="sheet" hidden><nav class="sheet__in" aria-label="Menu">' + NAV.map(link).join('') + '<div class="sheet__more">' + MORE.map(link).join('') + '</div>' +
      '<p>Questions? <a href="' + tel(C.line) + '">' + C.line + '</a></p></nav></div>';
  }
  function footer() {
    return '<div class="sock" aria-hidden="true"></div><footer class="ft"><div class="wrap ft__in"><div class="ft__logo"><img src="img/logo.png" alt="Lady Irish" width="700" height="662" loading="lazy"></div>' +
      '<div class="ft__c"><nav aria-label="Footer">' + NAV.concat(MORE).map(link).join('') + '</nav>' +
      '<p><a href="' + tel(C.line) + '">' + C.line + '</a> <a href="mailto:' + C.email + '">' + C.email + '</a> <a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a> <a href="' + C.yt + '" target="_blank" rel="noopener">YouTube</a></p>' +
      '<p class="ft__n">Sample site built for NWO Lady Irish by Main Line Web Design. Not the club\'s official site.</p></div></div></footer>';
  }
  function head(t, sub, extra) { return '<section class="ph"><div class="wrap"><h1>' + t + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + (extra || '') + '</div></section>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function h2(t, sub) { return '<div class="h2"><h2>' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function btn(href, t, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '">' + t + '</a>'; }
  function field(id, label, type, x) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" autocomplete="off" ' + (x || '') + '></div>'; }
  function select(id, label, opts, val) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { var v = o instanceof Array ? o : [o, o]; return '<option value="' + esc(v[0]) + '"' + (v[0] === val ? ' selected' : '') + '>' + esc(v[1]) + '</option>'; }).join('') + '</select></div>'; }
  function note() { return '<p class="fine">Sample form. Nothing you type here is sent or saved.</p>'; }
  function done(t, lines) { return '<div class="done" role="status" tabindex="-1">' + LEAF + '<h3>' + t + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="fine">This is a sample site. Nothing was sent, saved or charged.</p></div>'; }
  function finish(form, html) { var box = document.createElement('div'); box.innerHTML = html; form.replaceWith(box); var d = box.querySelector('.done'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' }); }
  function missing(form, ids, err) {
    var bad = ids.filter(function (i) { return !form[i].value.trim(); });
    ids.forEach(function (i) { form[i].setAttribute('aria-invalid', bad.indexOf(i) >= 0 ? 'true' : 'false'); });
    if (bad.length) { err.hidden = false; err.textContent = 'Please fill in: ' + bad.map(function (i) { return form.querySelector('label[for="' + i + '"]').textContent.toLowerCase(); }).join(', ') + '.'; form[bad[0]].focus(); return true; }
    err.hidden = true; return false;
  }
  function cta(t, p, b) { return '<section class="cta"><div class="wrap"><div><h2>' + t + '</h2><p>' + p + '</p></div><div class="btns">' + b + '</div></div></section>'; }
  function tryCta() { return cta('Want to play for the Irish?', 'Tell us her age and position. The coach for that team gets back to you about a private tryout.', btn('tryouts.html', 'Ask about a tryout') + btn(tel(C.line), 'Call ' + C.line, 'btn--line')); }
  function upcoming() { var now = new Date(); now.setHours(0, 0, 0, 0); return D.events.filter(function (e) { return dt(e.to) >= now; }); }
  function ages(e) { var d = e.div; return d.length < 3 || /school/.test(d[0]) ? d.join(', ') : d.join(', '); }
  function evRow(e, past) {
    var a = dt(e.from);
    return '<article class="ev' + (past ? ' ev--past' : '') + '" id="' + e.id + '"><div class="ev__d"><b>' + a.getDate() + '</b><span>' + MON[a.getMonth()].slice(0, 3) + ' ' + a.getFullYear() + '</span></div><div class="ev__b"><h3>' + esc(e.name) + '</h3><p class="ev__w">' + range(e) + '. ' + esc(e.where) + ', ' + esc(e.city) + ', Ohio</p><p>' + ages(e) + '</p><ul>' + e.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>' +
      '<div class="ev__p"><b>' + money(e.fee) + '</b><span>' + (e.fee8 ? '8U is ' + money(e.fee8) : 'entry fee') + '</span>' + (past ? '' : btn('tournaments.html?e=' + e.id + '#enter', 'Enter', 'btn--s')) + '</div></article>';
  }
  function lineup() {
    return '<ol class="lc">' + D.teams.map(function (t) { return '<li><a href="team.html?id=' + t.id + '"><b>' + t.age + '</b><span>' + esc(t.coach) + '<i>' + t.n + ' players</i></span>' + ARROW + '</a></li>'; }).join('') + '</ol>';
  }
  function resCard(r) { return '<article class="rc">' + pic('r/' + r[5], r[4] + ', ' + r[3]) + '<div><p class="rc__k ' + (r[2] === 'C' ? 'is-c' : '') + '">' + r[1] + (r[2] === 'C' ? ' champions' : ' runners up') + '</p><h3>' + esc(r[3]) + '</h3><p>' + esc(r[4]) + ', ' + (r[0] === 'Before that' ? 'before 2021-22' : r[0]) + '</p></div></article>'; }
  function faceCard(a) { return '<article class="fc">' + face(a) + '<h3>' + esc(a.n) + '</h3><p>' + esc(a.c) + (a.y ? '<i>Class of ' + a.y + '</i>' : '') + '</p></article>'; }

  var P = {};

  P.home = function () {
    var up = upcoming(), nx = up[0], big = D.results.filter(function (r) { return r[5]; });
    return '<section class="hero"><div class="hero__t"><h1>Lady Irish<br>since 1989</h1><p>Eight girls fastpitch teams, 10U to 18U, playing out of Toledo, Ohio. ' + AL.length + ' former players have gone on to play in college.</p><div class="btns">' + btn('teams.html', 'See the teams') + btn('tryouts.html', 'Tryouts', 'btn--line') + '</div></div>' +
      '<div class="hero__p"><picture><source media="(max-width: 820px)" srcset="img/s/hero-m.webp"><img src="img/s/hero.webp" alt="Lady Irish players lift a championship trophy at dusk" width="1600" height="1085" fetchpriority="high"></picture></div></section>' +
      (nx ? '<a class="next" href="tournaments.html#' + nx.id + '"><div class="wrap"><span>Next Irish tournament</span><b>' + esc(nx.name) + '</b><span>' + range(nx) + '</span>' + ARROW + '</div></a>' : '') +
      sec('', '<div class="duo duo--top"><div>' + h2('This season\'s lineup', 'Eight teams and ' + PLAYERS + ' players for <span class="nb">2026-27</span>.') + lineup() + '</div><div class="stick">' + pic('s/lineup', '3P Lady Irish 09 picture day', '') + '<p class="cap">3P Lady Irish 09, 12U champions at the Luck of the Irish Summer Slam</p>' + pic('s/pitch-wide', 'Lady Irish 16U Black pitcher in her windup') + '<p class="cap">Perfect game for Lady Irish 16U Black: 12 batters, 9 strikeouts</p></div></div>') +
      '<section class="sec sec--pine"><div class="wrap">' + h2(TITLES + ' titles on the wall', 'Every banner and trophy the club has posted, from 10U to 18U, plus ' + FINALS + ' trips to a final. These are the latest.') + '<div class="rcs">' + big.slice(0, 6).map(resCard).join('') + '</div><p class="more">' + btn('schedule.html#results', 'All the results', 'btn--gold') + '</p></div></section>' +
      '<section class="leg"><div class="leg__p"><img src="img/s/legacy.webp" alt="Lady Irish players on the bleachers with bats and backpacks" width="1600" height="768" loading="lazy"></div><div class="wrap"><h2>What will be your legacy?</h2><p>The club started with one 14U team in a suburban league. Since 1993, ' + AL.length + ' Lady Irish players have gone on to more than 55 colleges.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="rail" tabindex="0" role="region" aria-label="Recent college players">' + FACES.map(faceCard).join('') + '</div><p class="more">' + btn('college.html', 'Find a name on the list') + '</p></div></section>' +
      sec('sec--pin', h2('Play in our tournaments', 'Outdoors in Toledo and Maumee, indoors at the Rossford domes. The Lady Irish are a 501(c)(3), so every entry fee supports student athletes.') + '<div class="evs">' + up.slice(0, 3).map(function (e) { return evRow(e); }).join('') + '</div><p class="more">' + btn('tournaments.html', 'All tournaments') + '</p>') +
      sec('', '<div class="duo"><div>' + pic('s/cages', 'Batting cages and turf at TriplePlay') + '</div><div>' + h2('Home is TriplePlay') + '<p>The Irish train at the TriplePlay Training Center on Holland Sylvania Road. Cages, turf, private hitting and pitching lessons, winter clinics and the Lil\' Leprechaun camp for ages 5 to 8.</p><div class="btns">' + btn('training.html', 'Clinics and lessons') + btn('facility.html', 'Rent the facility', 'btn--line') + '</div></div></div>') +
      sec('sec--spon', '<h2 class="sm">Thank you to our sponsors</h2><div class="spon">' + D.sponsors.map(function (s) { return '<img src="img/s/sp-' + s[0] + '.webp" alt="' + esc(s[1]) + '" loading="lazy">'; }).join('') + '</div>') + tryCta();
  };

  P.teams = function () {
    return head('Teams', 'Eight Lady Irish teams for <span class="nb">2026-27</span>, 10U to 18U. Tap a team for its coach and results.') +
      sec('', '<div class="tcs">' + D.teams.map(function (t) {
        return '<a class="tc" href="team.html?id=' + t.id + '">' + (t.photo ? pic('r/' + t.photo, t.cap, 'pic--169', false) : '<div class="tc__n" aria-hidden="true">' + LEAF + '</div>') + '<div class="tc__b"><b>' + t.age + '</b><span>Lady Irish ' + esc(last(t.coach)) + '<i>Coach ' + esc(t.coach) + ', ' + t.n + ' players</i></span>' + ARROW + '</div></a>';
      }).join('') + '</div>') +
      sec('sec--pin', h2('How Irish teams are named') + '<dl class="dl"><div><dt>3P</dt><dd>Elite teams, for example 3P Lady Irish 09</dd></div><div><dt>Graduation or birth year</dt><dd>Gold teams, for example Lady Irish 09</dd></div><div><dt>Age group</dt><dd>Standard teams, for example Lady Irish 12U</dd></div></dl>') + tryCta();
  };

  P.team = function () {
    var t = team(qs('id')) || team('16u'), res = t.key ? D.results.filter(function (r) { return r[4].indexOf(t.key) >= 0; }) : [];
    document.title = 'Lady Irish ' + t.age + ' ' + last(t.coach) + ' | NWO Lady Irish';
    return '<section class="ph ph--team"><div class="wrap"><b class="ph__age">' + t.age + '</b><div><h1>Lady Irish ' + esc(last(t.coach)) + '</h1><p>Head coach ' + esc(t.coach) + '. ' + t.n + ' players on the 2026-27 team.</p></div></div></section>' +
      (t.photo ? sec('', '<figure class="fig">' + pic('r/' + t.photo, t.cap) + '<figcaption>' + esc(t.cap) + '</figcaption></figure>') : '') +
      (res.length ? sec('sec--pin', h2('Results under Coach ' + esc(last(t.coach)), 'Titles and finals only. Teams are named as the club posted them at the time.') + '<ul class="rl">' + res.map(rl).join('') + '</ul>') : '') +
      sec('', '<div class="duo duo--top"><div>' + h2('Roster') + '<div class="open"><b>' + t.n + ' players</b><p>The club keeps player names private in its registration system, so none are shown here. When the coach is ready, names, numbers and positions go on this page' + (t.hs ? ', and every player gets her own recruiting page' : '') + '.</p>' + (t.hs ? btn('player.html', 'See a sample player page', 'btn--line') : '') + '</div></div>' +
        '<div>' + h2('Schedule') + '<div class="open"><b>Coming from the coach</b><p>Practices and tournaments land here once they are set. Until then, these are the next Irish events.</p><ul class="mini">' + upcoming().filter(function (e) { return e.div.indexOf(t.age) >= 0; }).slice(0, 3).map(function (e) { return '<li><b>' + esc(e.name) + '</b><span>' + range(e) + '</span></li>'; }).join('') + '</ul></div></div></div>') +
      cta('Interested in this team?', 'Coach ' + esc(last(t.coach)) + ' can set up a private tryout.', btn('tryouts.html?team=' + t.id, 'Ask about a tryout') + btn('teams.html', 'All teams', 'btn--line'));
  };
  function rl(r) { return '<li' + (r[5] ? ' class="has"' : '') + '><span class="tag ' + (r[2] === 'C' ? 'tag--c' : '') + '">' + (r[2] === 'C' ? 'Champions' : 'Runners up') + '</span><div><b>' + esc(r[3]) + '</b><i>' + r[1] + ', ' + esc(r[4]) + '</i></div><span class="rl__y">' + (r[0] === 'Before that' ? '' : r[0]) + '</span></li>'; }

  P.college = function () {
    var cs = {}; AL.forEach(function (a) { cs[a.c] = (cs[a.c] || 0) + 1; });
    var top = Object.keys(cs).sort(function (a, b) { return cs[b] - cs[a]; }).slice(0, 6);
    return '<section class="leg leg--top"><div class="leg__p"><img src="img/s/legacy.webp" alt="Lady Irish players on the bleachers" width="1600" height="768"></div><div class="wrap"><h1>The reason we are here</h1><p>' + AL.length + ' Lady Irish players who went on to play in college, back to the class of 1993.</p></div></section>' +
      sec('', h2('Signed and sent off', 'Signing days and send offs, from the club\'s own photos.') + '<div class="fcs">' + FACES.map(faceCard).join('') + '</div>') +
      '<section class="sec sec--pine" id="list"><div class="wrap">' + h2('The whole list', 'Search a player, a high school or a college.') +
      '<div class="find"><div class="fld"><label for="aq">Search</label><input id="aq" type="search" autocomplete="off" placeholder="Try Owens or Bedford"></div><div class="chips">' + top.map(function (c) { return '<button type="button" data-q="' + esc(c) + '">' + esc(c) + ' <b>' + cs[c] + '</b></button>'; }).join('') + '</div></div><p id="acount" aria-live="polite"></p><div class="yrs" id="ayrs"></div><p class="fine">Names, high schools and colleges come from the club\'s own college list.</p></div></section>' +
      cta('Next name on the list?', 'Recruiting help for Irish players: video, a profile page and a hand with the process.', btn('players.html', 'Recruiting help') + btn('tryouts.html', 'Tryouts', 'btn--line'));
  };
  function bindCollege() {
    var q = $('aq'), box = $('ayrs'), cnt = $('acount');
    function draw() {
      var s = q.value.trim().toLowerCase(), rows = AL.filter(function (a) { return !s || (a.n + '|' + a.hs + '|' + a.c + '|' + a.y).toLowerCase().indexOf(s) >= 0; }), by = {};
      rows.forEach(function (a) { (by[a.y] = by[a.y] || []).push(a); });
      cnt.textContent = rows.length + (rows.length === 1 ? ' player' : ' players');
      box.innerHTML = Object.keys(by).sort(function (a, b) { return b - a; }).map(function (y) { return '<section class="yr"><h3>' + (+y || 'Also') + '</h3><ul>' + by[y].map(function (a) { return '<li><b>' + esc(a.n) + '</b><span>' + esc(a.c) + (a.hs ? ' <i>from ' + esc(a.hs) + '</i>' : '') + '</span></li>'; }).join('') + '</ul></section>'; }).join('') || '<p>No match. Try part of a name.</p>';
      document.querySelectorAll('.chips button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.q.toLowerCase() === s)); });
    }
    q.addEventListener('input', draw);
    document.querySelector('.chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { q.value = q.value === b.dataset.q ? '' : b.dataset.q; draw(); } });
    draw();
  }

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; });
    return head('For college coaches', 'Three high school age teams, ' + hs.reduce(function (s, t) { return s + t.n; }, 0) + ' players. Reach any of them through her coach.') +
      sec('', h2('High school teams') + '<div class="hst">' + hs.map(function (t) { return '<a href="team.html?id=' + t.id + '"><b>' + t.age + '</b><span>Coach ' + esc(t.coach) + '<i>' + t.n + ' players</i></span>' + ARROW + '</a>'; }).join('') + '</div>' +
        '<div class="board"><div class="board__h"><h2 class="sm">Player board</h2>' + smp('Sample layout') + '</div><p>Player names are private until families say yes, so this board shows one made up player. Once profiles are live, coaches filter by class and position.</p><a class="pl" href="player.html"><span class="pl__m" aria-hidden="true">SP</span><span><b>Sample Player</b><i>16U, shortstop and outfield, class of 2029</i></span>' + ARROW + '</a></div>') +
      sec('sec--pin', h2('Recruiting help for Irish players', 'Three packages, priced by the club. We also help build a plan for contacting coaches.') + '<div class="pks">' + D.packages.map(function (p) { return '<article class="pk pk--' + p[0].toLowerCase() + '"><h3>' + p[0] + '</h3><p class="pk__p">' + money(p[1]) + '<span>' + p[2] + '</span></p><ul>' + p[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></article>'; }).join('') + '</div><p class="fine">Also available: video only $150, web hosting only $50 a year, recruiting support only $100 a year.</p>') +
      sec('', '<div class="duo"><div>' + h2('College Night') + '<p>Our annual College Night is open to Lady Irish players and to student athletes from other clubs. Meet college coaches, learn how recruiting works and hear what is expected of a college player.</p><div class="btns">' + btn('contact.html', 'Ask about College Night') + btn('college.html', 'Where Irish players have gone', 'btn--line') + '</div></div><div>' + pic('s/pitch', 'A Lady Irish 16U pitcher in her windup') + '</div></div>');
  };

  P.player = function () {
    var st = [['Class of', '2029'], ['Positions', 'SS, OF'], ['Bats and throws', 'Right, right'], ['Team', 'Lady Irish 16U'], ['Home to first', '3.0 seconds'], ['Overhand throw', '58 mph'], ['Exit velocity', '66 mph']];
    return '<section class="ph ph--team"><div class="wrap"><div class="face face--mono" aria-hidden="true"><b>SP</b></div><div>' + smp('Sample page, not a real player') + '<h1>Sample Player</h1><p>Shortstop and outfield, class of 2029</p><div class="btns">' + btn('mailto:' + C.email, 'Email her coach') + '</div></div></div></section>' +
      sec('', '<div class="duo duo--top"><div>' + h2('Numbers ' + smp()) + '<dl class="dl">' + st.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl></div><div>' + h2('Skills video') + '<div class="open"><b>Her video goes here</b><p>Filmed at TriplePlay as part of a recruiting package. It plays only when a coach taps it.</p></div>' + h2('Where to see her') + '<ul class="mini">' + upcoming().filter(function (e) { return e.div.indexOf('16U') >= 0; }).slice(0, 3).map(function (e) { return '<li><b>' + esc(e.name) + '</b><span>' + range(e) + ' ' + smp() + '</span></li>'; }).join('') + '</ul></div></div><p class="fine">No phone number, address or grades are ever shown on a player page.</p>') +
      cta('College coach?', 'Call and we will put you in touch with her coach.', btn(tel(C.cory), 'Call ' + C.cory) + btn('players.html', 'All high school teams', 'btn--line'));
  };

  P.schedule = function () {
    var ss = []; D.results.forEach(function (r) { if (ss.indexOf(r[0]) < 0) ss.push(r[0]); });
    return head('Schedule and results', 'What is coming up, and what the Irish have won.') +
      sec('', h2('Coming up', 'Irish events on the calendar.') + '<ul class="mini mini--w">' + upcoming().map(function (e) { return '<li><a href="tournaments.html#' + e.id + '"><b>' + esc(e.name) + '</b><span>' + range(e) + ', ' + esc(e.city) + '</span></a></li>'; }).join('') + '</ul><p class="fine">Each team\'s own schedule goes on its team page.</p>') +
      '<section class="sec sec--pin" id="results"><div class="wrap">' + h2(TITLES + ' titles, ' + FINALS + ' more finals', 'Highlights from the club\'s own results wall. Tap a photo to see it full size.') +
      '<div class="chips chips--l" id="rch">' + ss.map(function (s) { return '<button type="button" data-s="' + s + '" aria-pressed="' + (s === ss[0]) + '">' + (s === 'Before that' ? 'Earlier' : s) + '</button>'; }).join('') + '<button type="button" data-s="" aria-pressed="false">All</button></div><label class="tog"><input type="checkbox" id="rco"> <span>Titles only</span></label><div id="rout"></div></div></section>' + tryCta();
  };
  function bindResults() {
    var s = D.results[0][0], out = $('rout'), co = $('rco');
    function draw() {
      var rows = D.results.filter(function (r) { return (!s || r[0] === s) && (!co.checked || r[2] === 'C'); }), by = [];
      rows.forEach(function (r) { var g = by.filter(function (b) { return b.s === r[0]; })[0]; if (!g) by.push(g = { s: r[0], r: [] }); g.r.push(r); });
      out.innerHTML = by.map(function (g) {
        var w = g.r.filter(function (r) { return r[5]; }), n = g.r.filter(function (r) { return !r[5]; });
        return '<section class="ssn"><h3>' + (g.s === 'Before that' ? 'Before 2021-22' : g.s) + '</h3><div class="rcs">' + w.map(resCard).join('') + '</div>' + (n.length ? '<ul class="rl">' + n.map(rl).join('') + '</ul>' : '') + (g.s === 'Before that' ? '<p class="fine">The club also shows three earlier titles, two at 16U and one at 14U, without naming the event.</p>' : '') + '</section>';
      }).join('');
    }
    $('rch').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; s = b.dataset.s; this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); });
    co.addEventListener('change', draw); draw();
  }

  P.tournaments = function () {
    var up = upcoming(), past = D.events.filter(function (e) { return up.indexOf(e) < 0; });
    return head('Tournaments', 'Ten Lady Irish events a season, from 8U to high school, at Rolf Park, the Rossford domes, Oregon and North Ridgeville.', '<div class="btns">' + btn('#enter', 'Enter a team') + btn('mailto:' + C.tmail, 'Email us', 'btn--line') + '</div>') +
      sec('', h2('Coming up') + '<div class="evs">' + up.map(function (e) { return evRow(e); }).join('') + '</div>') +
      '<section class="sec sec--pine" id="enter"><div class="wrap duo duo--top"><div>' + h2('Enter a team', 'Pick your event and age. The fee updates as you go.') + pic('s/finals1', 'Finalists at a past December Winter Slam', '', true) + '<p class="cap">Finalists at a past December Winter Slam in Rossford</p>' +
      '<h3>Good to know</h3><ul class="tick"><li>Team trophies for first and second, plus individual awards</li><li>Schedules, standings and brackets online</li><li>Not stay to play. Hotel deals are there if you want them</li><li>Indoor gate: $10 a day or $20 a weekend. Kids 10 and under are free, 65 and over are half price, and military ID takes $5 off</li></ul></div>' +
      '<form class="form" id="entForm" novalidate>' + select('eEv', 'Tournament', up.map(function (e) { return [e.id, e.name]; }), qs('e')) + '<fieldset><legend>Age division</legend><div class="seg" id="eDiv"></div></fieldset>' + select('eLv', 'Level of play', ['A', 'B', 'C', 'Not sure']) + field('eTeam', 'Team name') + '<div class="two">' + field('eName', 'Coach name') + field('ePhone', 'Mobile phone', 'tel') + '</div>' + field('eMail', 'Email', 'email') + '<div class="tot"><span id="eSum"></span><b id="eTot"></b></div><p class="err" id="eErr" role="alert" hidden></p><button class="btn btn--gold btn--full" type="submit">Enter this team</button>' + note() + '</form></div></section>' +
      (past.length ? sec('sec--pin', h2('Already played this season', 'Next season\'s dates go here when they are set.') + '<div class="evs">' + past.map(function (e) { return evRow(e, 1); }).join('') + '</div>') : '');
  };
  function bindTournaments() {
    var f = $('entForm'), up = upcoming(); if (!up.length) return;
    function ev() { return up.filter(function (e) { return e.id === f.eEv.value; })[0] || up[0]; }
    function fee() { var e = ev(), d = f.querySelector('input[name=eD]:checked').value; return [e, d, d === '8U' && e.fee8 ? e.fee8 : e.fee]; }
    function tot() { var x = fee(); $('eSum').textContent = x[0].name + ', ' + x[1]; $('eTot').textContent = money(x[2]); }
    function divs() { $('eDiv').innerHTML = ev().div.map(function (d, i) { return '<label><input type="radio" name="eD" value="' + d + '"' + (i ? '' : ' checked') + '><span>' + d + '</span></label>'; }).join(''); tot(); }
    f.eEv.addEventListener('change', divs); $('eDiv').addEventListener('change', tot); divs();
    f.addEventListener('submit', function (e) { e.preventDefault(); if (missing(f, ['eTeam', 'eName', 'ePhone', 'eMail'], $('eErr'))) return; var x = fee(); finish(f, done(esc(f.eTeam.value) + ' is in', [esc(x[0].name) + ', ' + x[1] + ', ' + range(x[0]) + '.', 'Entry fee: ' + money(x[2]) + '. On the live site you would pay here and get a confirmation by email and text.'])); });
  }

  P.training = function () {
    return head('Training', 'Clinics, camps and private lessons at TriplePlay, open to Irish players and everyone else.', '<div class="btns">' + btn('#signup', 'Sign up for a clinic') + btn('#lessons', 'Book a lesson', 'btn--line') + '</div>') +
      sec('', h2('Clinics and camps', 'Prices are the last ones the club posted.') + '<div class="cls">' + D.clinics.map(function (c) { return '<article class="cl"><h3>' + c.name + '</h3><p>' + c.what + '</p><p class="cl__l">' + c.last + '</p><p class="cl__p">' + c.packs.map(function (p) { return '<span><b>' + money(p[1]) + '</b> ' + p[0].charAt(0).toLowerCase() + p[0].slice(1) + '</span>'; }).join('') + '</p></article>'; }).join('') + '</div>') +
      '<section class="sec sec--pine" id="signup"><div class="wrap duo duo--top"><div>' + h2('Sign up in a minute', 'Pick her age, tap what she wants, see the total.') + pic('s/camp', 'Lil\' Leprechaun campers in shamrock shirts at TriplePlay') + '<p class="cap">Lil\' Leprechaun camp at TriplePlay</p><p>' + smp() + ' The next clinic dates are not posted yet. On the live site each clinic shows its own dates and how many spots are left.</p></div>' +
      '<form class="form" id="cliForm" novalidate><fieldset><legend>Player\'s age group</legend><div class="seg" id="cAge">' + D.ages.map(function (a, i) { return '<label><input type="radio" name="cA" value="' + i + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div></fieldset><fieldset><legend>Tap what she wants</legend><div class="opts" id="cOpts"></div></fieldset><div class="two">' + field('cPlayer', 'Player name') + field('cParent', 'Parent name') + '</div><div class="two">' + field('cPhone', 'Mobile phone', 'tel') + field('cEmail', 'Email', 'email') + '</div><div class="tot"><span id="cSum"></span><b id="cTot"></b></div><p class="err" id="cErr" role="alert" hidden></p><button class="btn btn--gold btn--full" type="submit">Sign up</button>' + note() + '</form></div></section>' +
      '<section class="sec" id="lessons"><div class="wrap">' + h2('Private lessons', 'Available all year, with video analysis, measured skills and clear goals.') + '<div class="les"><article><h3>Hitting Academy</h3><p>Hitting, slapping and bunting with Cory Bryan. Bring your own bat and helmet.</p>' + btn(tel(C.cory), C.cory) + '</article><article><h3>Pitching</h3><p>Pitching lessons with Tami Summers. Bring your own catcher.</p>' + btn('tel:4193466361', '(419) 346-6361') + '</article><article><h3>More skills</h3><p>Lessons with Tony Hill, Director of Softball. Catchers, bring your own gear.</p>' + btn('tel:3302418481', '(330) 241-8481') + '</article></div></div></section>' +
      cta('Need the whole building?', 'Teams can rent TriplePlay by the hour, all year.', btn('facility.html', 'See rental rates'));
  };
  function bindTraining() {
    var f = $('cliForm'), pick = {};
    function age() { return +f.querySelector('input[name=cA]:checked').value; }
    function opts() {
      var a = age(); D.clinics.forEach(function (c) { if (c.ages.indexOf(a) < 0) delete pick[c.id]; });
      $('cOpts').innerHTML = D.clinics.filter(function (c) { return c.ages.indexOf(a) >= 0; }).map(function (c) {
        return '<div class="opt"><label><input type="checkbox" value="' + c.id + '"' + (pick[c.id] != null ? ' checked' : '') + '><span>' + c.name + '</span></label>' + (c.packs.length > 1 ? '<select data-c="' + c.id + '" aria-label="' + c.name + ' sessions">' + c.packs.map(function (p, i) { return '<option value="' + i + '"' + (pick[c.id] === i ? ' selected' : '') + '>' + p[0] + ', ' + money(p[1]) + '</option>'; }).join('') + '</select>' : '<em>' + money(c.packs[0][1]) + '</em>') + '</div>';
      }).join(''); tot();
    }
    function list() { return D.clinics.filter(function (c) { return pick[c.id] != null; }); }
    function tot() { var l = list(); $('cSum').textContent = l.length ? l.map(function (c) { return c.name; }).join(', ') : 'Nothing picked yet'; $('cTot').textContent = money(l.reduce(function (s, c) { return s + c.packs[pick[c.id]][1]; }, 0)); }
    $('cAge').addEventListener('change', opts);
    $('cOpts').addEventListener('change', function (e) {
      var id = e.target.dataset.c || e.target.value, box = this.querySelector('input[value="' + id + '"]'), sel = this.querySelector('[data-c="' + id + '"]');
      if (e.target === sel) box.checked = true;
      if (box.checked) pick[id] = sel ? +sel.value : 0; else delete pick[id]; tot();
    });
    opts();
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!list().length) { $('cErr').hidden = false; $('cErr').textContent = 'Pick at least one clinic first.'; return; } if (missing(f, ['cPlayer', 'cParent', 'cPhone', 'cEmail'], $('cErr'))) return; finish(f, done(esc(f.cPlayer.value.trim().split(' ')[0]) + ' is signed up', list().map(function (c) { return c.name + ': ' + c.packs[pick[c.id]][0].toLowerCase() + ', ' + money(c.packs[pick[c.id]][1]); }).concat('Total ' + $('cTot').textContent + '. On the live site you would pay here and get the dates by text.'))); });
  }

  P.facility = function () {
    return head('TriplePlay', 'The training home of the Lady Irish and the Fighting Irish.') +
      sec('', '<div class="duo"><div>' + pic('s/cages', 'Batting cages and turf at TriplePlay') + '</div><div><img class="tp" src="img/tripleplay.png" alt="TriplePlay" width="360" height="405" loading="lazy"><h2>Turf, cages and a pro shop</h2><p>3535 N. Holland Sylvania Road, Unit B, behind Brickhouse Commons. The entrance is in the back.</p><p>The retail store carries softball and baseball gear and apparel.</p><div class="btns">' + btn(tel(C.shop), 'Call ' + C.shop) + btn('https://maps.google.com/?q=' + encodeURIComponent('3535 N Holland Sylvania Road, Toledo, OH 43615'), 'Directions', 'btn--line') + '</div></div></div>') +
      sec('sec--pin', h2('Team rental rates', 'For teams outside the Irish program, as posted by TriplePlay.') + D.rentals.map(function (s) { return '<h3 class="rt__h">' + s[0] + '</h3><table class="rt"><thead><tr><th scope="col">When</th><th scope="col">1 hour</th><th scope="col">90 min</th><th scope="col">2 hours</th></tr></thead><tbody>' + s[1].map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>$' + r[1] + '</td><td>$' + r[2] + '</td><td>$' + r[3] + '</td></tr>'; }).join('') + '</tbody></table>'; }).join('')) +
      '<section class="sec sec--pine"><div class="wrap duo duo--top"><div>' + h2('Ask for a time', 'Tell us when you want in. You will hear back with what is open.') + '<p>Everyone who uses TriplePlay needs a signed waiver. Parents sign for one player, or a coach can sign for the whole team.</p></div><form class="form" id="simple" novalidate data-need="fTeam,fName,fPhone" data-ok="Request received">' + field('fTeam', 'Team name') + '<div class="two">' + field('fName', 'Your name') + field('fPhone', 'Mobile phone', 'tel') + '</div><div class="two">' + select('fLen', 'How long', ['1 hour', '90 minutes', '2 hours']) + field('fDay', 'Preferred date', 'date') + '</div><p class="err" id="sErr" role="alert" hidden></p><button class="btn btn--gold btn--full" type="submit">Ask for this time</button>' + note() + '</form></div></section>';
  };

  P.tryouts = function () {
    return head('Tryouts', 'Private tryouts are available, scheduled by each team\'s coach.') +
      '<section class="sec"><div class="wrap duo duo--top"><div><h2>Ask for a tryout</h2><p>Fill this in once and it goes straight to the right coach.</p>' + pic('r/006', 'Lady Irish 16U Huffman, 2026 Farley Memorial champions') + '<p class="cap">16U Huffman, 2026 Farley Memorial champions</p></div>' +
      '<form class="form form--lt" id="simple" novalidate data-need="tPlayer,tParent,tPhone" data-ok="You are on the list">' + select('tTeam', 'Team', D.teams.map(function (t) { return [t.id, t.age + ', Coach ' + t.coach]; }), qs('team')) + field('tPlayer', 'Player name') + '<div class="two">' + field('tBorn', 'Birth year', 'text', 'inputmode="numeric" maxlength="4"') + select('tPos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet']) + '</div><div class="two">' + field('tParent', 'Parent name') + field('tPhone', 'Mobile phone', 'tel') + '</div><p class="err" id="sErr" role="alert" hidden></p><button class="btn btn--full" type="submit">Send to the coach</button>' + note() + '</form></div></section>' +
      sec('sec--pin', h2('Open tryouts ' + smp('Sample dates'), 'This season\'s teams are set. Open tryouts were in late July in 2025, so this is how 2027 dates could look.') + '<table class="rt rt--t"><thead><tr><th scope="col">Ages</th><th scope="col">Day</th><th scope="col">Time</th></tr></thead><tbody><tr><th scope="row">8U, 10U, 12U</th><td>Mon, July 19</td><td>6 to 8 pm</td></tr><tr><th scope="row">14U, 16U, 18U</th><td>Tue, July 20</td><td>6 to 8 pm</td></tr><tr><th scope="row">8U to 14U</th><td>Wed, July 21</td><td>6 to 8 pm</td></tr><tr><th scope="row">16U, 18U</th><td>Thu, July 22</td><td>6 to 8 pm</td></tr></tbody></table><p><b>Where:</b> CYO Athletic Complex, 555 S. Holland Sylvania Road, Toledo, OH 43615</p>') +
      sec('', h2('What you get with the Irish') + '<ul class="tick tick--2"><li>Coaches who go through a coach development program</li><li>Payment plans, and fundraisers that lower the cost</li><li>Help reaching college coaches</li><li>Indoor training at TriplePlay all winter</li><li>A board of directors running a 501(c)(3)</li><li>Tournaments close to home, hosted by the club</li></ul>') +
      cta('Already have an offer?', 'Congratulations. Registration takes a few minutes.', btn('register.html', 'Register now'));
  };

  P.register = function () {
    return head('Register', 'For players who have been offered a spot on a 2026-27 team.') +
      '<section class="sec"><div class="wrap duo duo--top"><form class="form form--lt" id="regForm" novalidate>' + select('gTeam', 'Team', D.teams.map(function (t) { return [t.id, t.age + ', Coach ' + t.coach]; }), qs('team')) + '<div class="two">' + field('gFirst', 'Player first name') + field('gLast', 'Player last name') + '</div>' + select('gShirt', 'Practice shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '<div class="two">' + field('gParent', 'Parent name') + field('gPhone', 'Mobile phone', 'tel') + '</div>' + field('gEmail', 'Parent email', 'email') +
      '<fieldset><legend>How would you like to pay?</legend><div class="seg"><label><input type="radio" name="gPay" checked><span>Monthly plan</span></label><label><input type="radio" name="gPay"><span>Deposit now</span></label></div></fieldset><fieldset class="agr"><legend>Read and agree</legend>' + ['Commitment Agreement', 'Payment Agreement', 'Parent Code of Conduct', 'Player Code of Conduct', 'Anti-Bullying Pledge'].map(function (a) { return '<label><input type="checkbox" class="agree"> <span>' + a + '</span></label>'; }).join('') + '</fieldset><p class="err" id="gErr" role="alert" hidden></p><button class="btn btn--full" type="submit">Finish registration</button>' + note() + '</form>' +
      '<div><h2>How fees work</h2><dl class="dl"><div><dt>Base fee</dt><dd>Practice, insurance and sanctioning</dd></div><div><dt>Tournament fee</dt><dd>Your team\'s share of its tournaments</dd></div><div><dt>Payment plan</dt><dd>Billed around the 15th of each month until paid in full</dd></div><div><dt>Uniform</dt><dd>Ordered and paid for separately</dd></div></dl><p>Fees vary by team, so ask your coach for a close estimate before you start.</p>' + pic('r/007', '12U Lopez, 2026 Farley Memorial champions') + '</div></div></section>';
  };
  function bindRegister() {
    var f = $('regForm');
    f.addEventListener('submit', function (e) { e.preventDefault(); if (missing(f, ['gFirst', 'gLast', 'gParent', 'gPhone', 'gEmail'], $('gErr'))) return; if (f.querySelectorAll('.agree:not(:checked)').length) { $('gErr').hidden = false; $('gErr').textContent = 'Please check all five agreements.'; return; } var t = team(f.gTeam.value); finish(f, done(esc(f.gFirst.value) + ' is registered', ['Lady Irish ' + t.age + ', Coach ' + esc(t.coach) + '.', 'On the live site the deposit is paid here and you get a confirmation by email.'])); });
  }

  P.photos = function () {
    var g = D.extra.map(function (x) { return x; }).concat(D.results.filter(function (r) { return r[5] && ['098', '099', '061', '051', '104'].indexOf(r[5]) < 0 && r[5] !== '079'; }).map(function (r) { return ['r/' + r[5], r[4] + ', ' + r[3] + (r[2] === 'C' ? ' champions' : ' runners up')]; }));
    return head('Photos', g.length + ' photos from the club\'s own pages. Tap one to open it.') + sec('', '<div class="gal">' + g.map(function (x) { return '<figure>' + pic(x[0], x[1]) + '<figcaption>' + esc(x[1]) + '</figcaption></figure>'; }).join('') + '</div>');
  };
  P.news = function () {
    return head('News', 'What is going on around the Irish.') + sec('', '<div class="nws">' + D.news.map(function (n) { return '<article class="nw">' + pic(n.img, n.a, 'pic--169') + '<div><p class="nw__k">' + n.k + '</p><h2>' + n.t + '</h2><p>' + n.b + '</p><a class="lnk" href="' + n.l + '">' + n.lt + '</a></div></article>'; }).join('') + '</div>');
  };

  P.about = function () {
    return head('Our story', 'It started with one 14U team in a suburban league. Today there are eight.') +
      sec('', '<ol class="tl"><li><b>1989</b><p>Walter "Skeeter" and Shirley Severhof start the Northwest Ohio Lady Irish. The first team, a 14U, wins its league and takes third at its only tournament.</p></li><li><b>1993</b><p>The first Lady Irish players on the club\'s college list, Sandy Wise and Annette Bombrys, move on to college softball.</p></li><li><b>2015</b><p>After 26 years, the Severhofs retire and hand the club to Cory Bryan on May 15.</p></li><li><b>2020</b><p>Fighting Irish baseball joins the family, and both programs move into the TriplePlay Training Center.</p></li><li><b>Today</b><p>Players come from Ohio, Michigan and Indiana. The club is a 501(c)(3) non-profit run by a board of directors.</p></li></ol>') +
      '<section class="sec sec--pine"><div class="wrap duo"><div class="cory">' + pic('s/cory', 'Cory Bryan', '', false) + '</div><div><h2>Cory Bryan</h2><p class="role">CEO and Chairman of the Board, program director</p><p>Coach Bryan served in the US Army and retired as a Sergeant Major before settling in northwest Ohio. He has coached travel ball in Ohio, Oregon, Texas and Michigan, high school ball at Sylvania Northview and Toledo Central Catholic, and college ball at Owens Community College.</p><p>He holds a degree in health and physical education from Northeastern State University in Oklahoma, and he travels each year with America\'s Team.</p><div class="btns">' + btn(tel(C.cory), 'Call ' + C.cory, 'btn--gold') + '</div></div></div></section>' +
      sec('', '<div class="duo duo--top"><div>' + h2('Leadership') + '<ul class="ppl">' + D.board.map(function (p) { return '<li><span aria-hidden="true">' + initials(p[0]) + '</span><div><b>' + p[0] + '</b><i>' + p[1] + '</i></div></li>'; }).join('') + '</ul></div><div>' + h2('Head coaches') + '<ul class="ppl">' + D.teams.map(function (t) { return '<li><span aria-hidden="true">' + initials(t.coach) + '</span><div><b><a href="team.html?id=' + t.id + '">' + t.coach + '</a></b><i>' + t.age + '</i></div></li>'; }).join('') + '</ul></div></div>') +
      sec('sec--pin', '<div class="duo"><div>' + h2('Coaches go to class too') + '<p>Irish coaches attend four training sessions a year: hitting, infield, outfield, and pitchers and catchers. Each one ends with a check on game and rules knowledge, and coaches with advanced teams mentor the younger ones through the winter.</p></div><div>' + pic('s/trophy', 'Lady Irish players raise a trophy together') + '</div></div>') +
      sec('', h2('Support the Irish', 'Fundraisers and sponsors pay for facility improvements and lower tournament costs for families.') + '<div class="les"><article><h3>Reverse Raffle</h3><p>Dinner, horse races and a grand prize. Last held in February 2026.</p></article><article><h3>Golf Outing</h3><p>A four person scramble for the softball and baseball clubs. Last held in August 2025.</p></article><article><h3>The Perfect Game</h3><p>Bowling and dinner with Irish families.</p></article></div><div class="btns">' + btn('contact.html', 'Become a sponsor') + '</div><div class="spon">' + D.sponsors.map(function (s) { return '<img src="img/s/sp-' + s[0] + '.webp" alt="' + esc(s[1]) + '" loading="lazy">'; }).join('') + '</div>');
  };

  P.contact = function () {
    return head('Contact', 'Call, write or stop in.') +
      '<section class="sec"><div class="wrap duo duo--top"><div class="rch"><a href="' + tel(C.line) + '"><span>Lady Irish and tournaments</span><b>' + C.line + '</b></a><a href="' + tel(C.cory) + '"><span>Cory Bryan, director</span><b>' + C.cory + '</b></a><a href="' + tel(C.shop) + '"><span>TriplePlay facility and shop</span><b>' + C.shop + '</b></a><a href="mailto:' + C.email + '"><span>Email</span><b>' + C.email + '</b></a><a href="mailto:' + C.tmail + '"><span>Tournament email</span><b>' + C.tmail + '</b></a><a href="https://maps.google.com/?q=' + encodeURIComponent('3535 N Holland Sylvania Road, Toledo, OH 43615') + '" target="_blank" rel="noopener"><span>Visit or mail</span><b>' + C.addr + '</b></a></div>' +
      '<form class="form form--lt" id="simple" novalidate data-need="nName,nMail,nMsg" data-ok="Thanks for writing">' + field('nName', 'Your name') + field('nMail', 'Email', 'email') + select('nWhy', 'What is it about?', ['Joining a team', 'Tournaments', 'Lessons and clinics', 'College recruiting', 'Sponsoring the Irish', 'Something else']) + '<div class="fld"><label for="nMsg">Message</label><textarea id="nMsg" name="nMsg" rows="5"></textarea></div><p class="err" id="sErr" role="alert" hidden></p><button class="btn btn--full" type="submit">Send message</button>' + note() + '</form></div></section>';
  };
  function bindSimple() {
    var f = $('simple'); if (!f) return;
    f.addEventListener('submit', function (e) { e.preventDefault(); if (missing(f, f.dataset.need.split(','), $('sErr'))) return; finish(f, done(f.dataset.ok, ['On the live site this goes straight to the right person at the club, and you get a reply by text or email.'])); });
  }

  function lightbox() {
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo'); lb.innerHTML = '<button class="btn btn--gold">Close</button><img alt="">'; document.body.appendChild(lb);
    var img = lb.querySelector('img'), prev;
    function close() { lb.hidden = true; document.body.classList.remove('stop'); if (prev) prev.focus(); }
    function open(el) { prev = el; img.src = el.dataset.full; img.alt = el.querySelector('img').alt; lb.hidden = false; document.body.classList.add('stop'); lb.querySelector('button').focus(); }
    document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) open(el); else if (!lb.hidden && e.target.closest('.lb')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement.matches('[data-full]')) { e.preventDefault(); open(document.activeElement); } });
  }

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();
  $('menuBtn').addEventListener('click', function () { var s = $('sheet'), o = s.hidden; s.hidden = !o; this.setAttribute('aria-expanded', String(o)); this.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('stop', o); });
  lightbox(); bindSimple();
  ({ college: bindCollege, schedule: bindResults, tournaments: bindTournaments, training: bindTraining, register: bindRegister }[page] || function () {})();
  if (location.hash) { var h = $(location.hash.slice(1)); if (h) { var go = function () { h.scrollIntoView({ behavior: 'instant' }); }; go(); window.addEventListener('load', go); } }
})();
