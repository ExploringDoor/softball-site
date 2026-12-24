/* ShenVal Swarm sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SVS, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.street + ', ' + C.city);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function inits(n) { return n.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.name; }
  D.players.forEach(function (p) { p.id = slug(p.name); });
  function player(id) { return D.players.filter(function (p) { return p.id === id; })[0]; }
  function roster(id) { return D.players.filter(function (p) { return p.team === id; }); }
  function pimg(p) { return 'img/players/' + p.id + '.webp'; }
  function pos(p) { return p.pos.join(' / '); }

  /* a row of comb cells that sits on the edge between two sections. color = the section that pokes out */
  function edge(color, up) {
    var d = '', x; for (x = 0; x < 3000; x += 62) d += up ? 'M' + x + ' 20l10.4 -19h20.8l10.4 19z' : 'M' + x + ' -2l10.4 19h20.8l10.4 -19z';
    return '<svg class="edge' + (up ? ' edge--up' : '') + '" style="color:var(--' + color + ')" height="18" width="100%" aria-hidden="true"><path fill="currentColor" d="' + d + '"/></svg>';
  }
  function hex(inner, href, label, cls) { return '<' + (href ? 'a href="' + href + '"' : 'div') + ' class="hex ' + (cls || '') + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '><span class="hex__in">' + inner + '</span></' + (href ? 'a' : 'div') + '>'; }
  /* items are dealt into columns, every other column drops half a cell */
  function comb(items, cols, cls) {
    var c = [], i; for (i = 0; i < cols; i++) c.push('');
    items.forEach(function (h, n) { c[n % cols] += h; });
    return '<div class="comb ' + (cls || '') + '">' + c.map(function (x) { return '<div class="comb__c">' + x + '</div>'; }).join('') + '</div>';
  }
  function phex(p) { return hex('<img src="' + pimg(p) + '" alt="' + esc(p.name) + '" width="500" height="500">', 'player.html?id=' + p.id, p.name); }
  function thex(t) { return hex('<b>' + t.age + '</b><i>' + esc(t.name) + '</i>', 'team.html?id=' + t.id, tname(t), 'hex--t hex--' + t.age.toLowerCase()); }

  function pcard(p) {
    var t = team(p.team);
    return '<a class="pc" href="player.html?id=' + p.id + '" data-grad="' + (p.grad || '') + '" data-pos="' + p.pos.join(' ') + '"><div class="pc__pic">' + (p.photo ? '<img src="' + pimg(p) + '" alt="' + esc(p.name) + '" width="500" height="500" loading="lazy">' : '<span>' + (p.num ? '#' + p.num : inits(p.name)) + '</span>') + '</div>' +
      '<div class="pc__b"><b><small>' + esc(p.name.split(' ')[0]) + ' </small>' + esc(p.name.split(' ')[1]) + '</b><span>' + (pos(p) || 'Position not listed') + '</span><i>' + (p.grad ? 'Class of ' + p.grad : (t ? tname(t) : '')) + '</i></div></a>';
  }
  function resText(t) { return t[3] === 'champ' ? 'Champions' : t[3] === '2nd' ? '2nd place' : 'Champions and 2nd place'; }
  function tcard(t) {
    return '<button type="button" class="tr" data-season="' + t[0] + '" data-age="' + t[1].split(' ')[0] + '" data-res="' + t[3] + '" data-full="img/trophy/' + t[4] + '.webp" data-cap="' + esc(t[1] + ', ' + t[2] + '. ' + resText(t) + ', ' + t[0] + '.') + '"><img src="img/thumb/' + t[4] + '.webp" alt="' + esc(t[1] + ' with their awards') + '" width="' + t[5] + '" height="' + t[6] + '" loading="lazy">' +
      '<span class="tr__r' + (t[3] === '2nd' ? ' tr__r--2' : '') + '">' + resText(t) + '</span><b>' + esc(t[1]) + '</b><span class="tr__e">' + esc(t[2]) + '</span></button>';
  }
  function photo(name, w, h, cap) { return '<figure class="ph1"><button type="button" class="zoom" data-full="img/trophy/' + name + '.webp" data-cap="' + esc(cap) + '" aria-label="Open photo"><img src="img/trophy/' + name + '.webp" alt="' + esc(cap) + '" width="' + w + '" height="' + h + '" loading="lazy"></button><figcaption>' + esc(cap) + '</figcaption></figure>'; }
  function champs() { return D.trophies.filter(function (t) { return t[3] !== '2nd'; }).length; }
  function seconds() { return D.trophies.filter(function (t) { return t[3] !== 'champ'; }).length; }
  function srows(list) { return '<ul class="rows">' + list.map(function (s) { var a = dt(s[0]), b = dt(s[1]); return '<li><div class="date"><span>' + MON[a.getMonth()] + '</span><b>' + a.getDate() + '</b></div><div><h3>' + esc(s[2]) + '</h3><p>' + DAY[a.getDay()] + ' and ' + DAY[b.getDay()] + ' &middot; ' + esc(s[3]) + '</p></div></li>'; }).join('') + '</ul>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['trophies.html', 'Trophies'], ['schedule.html', 'Schedule'], ['hive.html', 'The Hive'], ['about.html', 'About']];
  var MORE = [['college.html', 'College'], ['coaches.html', 'Coaches and board'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact'], ['player.html?id=sample', 'Sample player']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html" aria-label="ShenVal Swarm home"><img src="img/logo.png" alt="ShenVal Swarm" width="500" height="421"><span>ShenVal<b>Swarm</b></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--y hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" type="button" aria-expanded="false" aria-controls="sheet">Menu</button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__big">' + [['index.html', 'Home']].concat(NAV, [['tryouts.html', 'Tryouts']]).map(a).join('') + '</div><div class="sheet__more">' + MORE.map(a).join('') + '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in"><img src="img/logo.png" alt="ShenVal Swarm" width="500" height="421" loading="lazy"><div><nav aria-label="Footer">' +
      [['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['players.html', 'Players'], ['coaches.html', 'Coaches and board'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></nav>' +
      '<p>Sample site built for ShenVal Swarm by Main Line Web Design. Not the club\'s official site.</p></div></div></footer>';
  }
  function top(h, p, crumb) { return '<section class="top"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">' + crumb[1] + '</a></p>' : '') + '<h1>' + h + '</h1>' + (p ? '<p class="lead">' + p + '</p>' : '') + '</div></section>' + edge('y'); }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(h, p) { return '<div class="head"><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function seg(name, opts, type, val) { return '<div class="seg" role="group">' + opts.map(function (o, i) { return '<label><input type="' + (type || 'radio') + '" name="' + name + '" value="' + esc(o[0]) + '"' + ((val == null ? i === 0 : o[0] === val) && type !== 'checkbox' ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div>'; }
  function done(h, p) { return '<div class="done" hidden tabindex="-1"><h3>' + h + '</h3><p>' + p + '</p><p class="fine">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }
  function people() {
    return '<div class="two"><label>Player first name<input name="pf" required autocomplete="off"></label><label>Player last name<input name="pl" required autocomplete="off"></label></div>' +
      '<div class="two"><label>Birth year<input name="by" inputmode="numeric" placeholder="2014"></label><label>Positions<input name="po" placeholder="P, 2B"></label></div>' +
      '<label>Parent or guardian<input name="pn" required autocomplete="off"></label><div class="two"><label>Email<input type="email" name="pe" required autocomplete="off"></label><label>Phone<input type="tel" name="pp" autocomplete="off"></label></div>';
  }
  var RING = ['16u-tirona-usa-softball-nit-potomac-river-clash-16u-open', 1024, 731, '16U Tirona show the rings. NIT Potomac River Clash 16U Open champions, September 2021.'];

  var P = {};

  P.home = function () {
    var hero = ['peyton-dehaven', 'madyson-thacker', 'reece-madagan', 'olivia-butler', 'carleigh-baugher', 'sophia-zimmerman'].map(player);
    var sr = D.players.filter(function (p) { return p.grad === 2027; });
    return '<section class="hero"><div class="hero__in"><div class="hero__t"><h1>Welcome to the Swarm</h1><p class="lead">Girls travel fastpitch in Winchester, Virginia. Nine teams, 12U through 18U.</p><div class="btns"><a class="btn btn--k" href="tryouts.html">Tryouts</a><a class="btn btn--o" href="players.html">College coaches</a></div></div>' +
      '<div class="hero__c">' + comb(hero.map(phex), 3, 'comb--hero') + '<p>18U Gerald. Tap a player for her page.</p></div></div></section>' + edge('y') +

      sec('sec--w', head('Find your team', 'The nine teams listed for 2026-27.') + comb(D.teams.map(thex), 3, 'comb--teams')) +

      edge('k', 1) + sec('sec--k', '<div class="split"><div><h2>41 titles.<br>Two seasons.</h2><p>Every championship and runner-up photo from 2020-21 and 2021-22 is on the trophy wall.</p>' +
        '<dl class="nums"><div><dt>Championships</dt><dd>' + champs() + '</dd></div><div><dt>Second places</dt><dd>' + seconds() + '</dd></div></dl><a class="btn btn--y" href="trophies.html">Open the trophy wall</a></div>' + photo.apply(null, RING) + '</div>') + edge('k') +

      sec('sec--w', head('Class of 2027', 'Six on the 18U Gerald roster. Each page has her positions and the scouting report the club wrote.') + '<div class="pgrid">' + sr.map(pcard).join('') + '</div><div class="btns"><a class="btn btn--k" href="players.html">All ' + D.players.length + ' players</a></div>') +

      edge('y', 1) + sec('sec--y', '<div class="split split--m"><div><h2>One roof for every team</h2><p class="lead">The Hive is on Independence Drive in Winchester. All Swarm teams have access to it.</p><div class="btns"><a class="btn btn--k" href="hive.html">See The Hive</a><a class="btn btn--o" href="' + MAP + '" target="_blank" rel="noopener">Directions</a></div></div>' +
        '<blockquote>&ldquo;Never overuse your daughter to the point of physical exhaustion or potential injury.&rdquo;<cite>From the promise every Swarm coach makes. <a href="coaches.html">Read all six</a></cite></blockquote></div>') + edge('y') +

      sec('sec--w', head('Coming up ' + smp('Sample dates'), 'The club has not posted games for these teams yet.') + srows(D.schedule.slice(0, 3)) + '<div class="btns"><a class="btn btn--k" href="schedule.html">Full schedule</a></div>') +

      edge('k', 1) + sec('sec--k', '<div class="split split--m"><div><h2>Play for the Swarm</h2><p>The season runs August through July. Tell us her age group and positions and the club gets back to you.</p><div class="btns"><a class="btn btn--y" href="tryouts.html">Ask about tryouts</a><a class="btn btn--ol" href="register.html">Register</a></div></div>' +
        '<div class="call"><span>Questions? Call or text ' + C.president + ', club president</span><a href="tel:+15404097633">' + C.phone + '</a></div></div>') + edge('k') +

      sec('sec--w', head('Our partners') + sponsors());
  };
  function sponsors() { return '<ul class="sp">' + D.sponsors.map(function (s) { var i = s[2] ? '<img src="img/sponsors/' + s[2] + '.webp" alt="' + esc(s[0]) + '" loading="lazy">' : '<b>' + esc(s[0]) + '</b>'; return '<li>' + (s[1] ? '<a href="' + s[1] + '" target="_blank" rel="noopener">' + i + '</a>' : '<span>' + i + '</span>') + '</li>'; }).join('') + '</ul>'; }

  P.teams = function () {
    return top('Teams', 'Nine teams for 2026-27: three at 12U, two at 14U, one at 16U and three at 18U.') +
      sec('sec--w', comb(D.teams.map(thex), 3, 'comb--teams') + '<div class="tl">' + ['18U', '16U', '14U', '12U'].map(function (a) {
        return '<div><h2>' + a + '</h2><ul>' + D.teams.filter(function (t) { return t.age === a; }).map(function (t) { var n = roster(t.id).length; return '<li><a href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + (n > 1 ? n + ' players listed' : n ? '1 player listed' : 'Roster to come') + '</span></a></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>') +
      edge('k', 1) + sec('sec--k', '<div class="split split--m"><div><h2>Not sure which team?</h2><p>Coaching Coordinator ' + C.coordinator + ' can point you to the right one.</p></div><div class="btns"><a class="btn btn--y" href="tryouts.html">Tryouts</a><a class="btn btn--ol" href="mailto:' + C.coordEmail + '">Email ' + C.coordinator.split(' ')[0] + '</a></div></div>');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], r = roster(t.id), won = t.past ? D.trophies.filter(function (x) { return x[1].indexOf(t.past) > -1; }) : [], h;
    h = top(esc(tname(t)), 'ShenVal Swarm, 2026-27 season.', ['teams.html', 'All teams']);
    if (r.length > 1) h += sec('sec--w', head('Roster', r.length + ' players on the club\'s roster page.') + '<div class="pgrid">' + r.map(pcard).join('') + '</div>');
    else h += sec('sec--w', '<div class="split split--m"><div>' + head(r.length ? 'Roster' : 'Roster to come', r.length ? 'The club lists one player on this roster so far.' : 'The club has not posted this roster yet. Names, numbers and positions drop in here, laid out like the <a href="team.html?id=18u-gerald">18U Gerald page</a>.') + (r.length ? '<div class="pgrid pgrid--1">' + r.map(pcard).join('') + '</div>' : '<div class="btns"><a class="btn btn--k" href="tryouts.html">Ask about this team</a></div>') + '</div>' +
      '<div class="bighex">' + hex('<b>' + t.age + '</b><i>' + esc(t.name) + '</i>', '', '', 'hex--t hex--' + t.age.toLowerCase()) + '</div></div>');
    if (won.length) h += edge('k', 1) + sec('sec--k', head('The ' + esc(t.past) + ' name on the trophy wall', 'Finishes the club posted for Swarm teams called ' + esc(t.past) + ' in 2020-21 and 2021-22.') + '<div class="wall">' + won.slice(0, 6).map(tcard).join('') + '</div>' + (won.length > 6 ? '<div class="btns"><a class="btn btn--y" href="trophies.html">See the whole wall</a></div>' : '')) + edge('k');
    var ages = D.schedule.filter(function (s) { return s[3] === 'All ages' || s[3].indexOf(t.age) > -1; }).slice(0, 3);
    return h + sec('sec--w', head('Next up ' + smp('Sample dates'), 'No games are posted for this team yet.') + srows(ages));
  };

  P.players = function () {
    var g = [['', 'All classes'], ['2027', '2027'], ['2028', '2028'], ['2029', '2029'], ['2030', '2030']], ps = [['', 'All positions'], ['P RHP', 'Pitchers'], ['C', 'Catchers'], ['1B 2B 3B SS IF', 'Infield'], ['OF', 'Outfield']];
    return top('Players', 'For college coaches. Filter by class and position, then tap a player.') +
      sec('sec--w', '<div class="filters" id="pf"><div><h2 class="lab">Class</h2>' + seg('g', g) + '</div><div><h2 class="lab">Position</h2>' + seg('p', ps) + '</div><p id="pcount" aria-live="polite"></p></div><div class="pgrid" id="pboard">' + D.players.map(pcard).join('') + '</div>' +
        '<p class="fine">Names, classes and positions come from the club\'s own roster and players pages. No player contact details are shown on this site.</p><div class="btns"><a class="btn btn--k" href="contact.html#coach">Ask about a player</a><a class="btn btn--ok" href="player.html?id=sample">See a full sample profile</a></div>');
  };

  P.player = function () {
    var p = player(qs('id')), S = D.samplePlayer;
    function kv(a) { return '<dl class="kv">' + a.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>'; }
    if (!p) return top('Sample Player', 'Everything on this page is made up. It shows what a full recruiting page can hold.', ['players.html', 'Players']) +
      sec('sec--w', '<div class="pp"><div class="pp__pic pp__pic--n"><span>#12</span></div><div>' + kv(S.kv) + '<h2>Measurables ' + smp() + '</h2>' + kv(S.meas) + '<h2>Scouting report ' + smp() + '</h2><p>A few lines from her head coach go here: how she plays, what she is working on and what a college staff should come see.</p><h2>Where to see her ' + smp() + '</h2><ul class="plain">' + S.where.map(function (w) { return '<li><b>' + w[0] + '</b> ' + w[1] + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--k" href="contact.html#coach">Ask about a player</a></div></div></div>');
    var t = team(p.team), k = [];
    if (p.grad) k.push(['Class', p.grad]);
    if (p.pos.length) k.push(['Position', pos(p)]);
    if (p.bt) k.push(['Bats / throws', p.bt]);
    if (p.num) k.push([p.bt ? 'Jersey' : 'Jersey in 2024-25', '#' + p.num]);
    if (t) k.push(['Team', tname(t)]);
    if (p.home) k.push(['Hometown', p.home]);
    var mates = D.players.filter(function (x) { return x !== p && x.team === p.team && (t || x.grad === p.grad); }).slice(0, 4);
    return top(esc(p.name), [pos(p), p.grad ? 'Class of ' + p.grad : ''].filter(Boolean).join(', ') || (t ? tname(t) : ''), ['players.html', 'Players']) +
      sec('sec--w', '<div class="pp"><div class="pp__pic' + (p.photo ? '' : ' pp__pic--n') + '">' + (p.photo ? '<img src="' + pimg(p) + '" alt="' + esc(p.name) + '" width="500" height="500">' : '<span>' + (p.num ? '#' + p.num : inits(p.name)) + '</span>') + '</div><div>' + kv(k) +
        (p.report ? '<h2>Scouting report</h2><p class="rep">' + esc(p.report) + '</p><p class="fine">Written by the club for its own player page.</p>' : '<h2>Scouting report</h2><p>The club has not posted one for ' + esc(p.name.split(' ')[0]) + ' yet. <a href="player.html?id=sample">See a filled in sample page.</a></p>') +
        '<div class="btns"><a class="btn btn--k" href="contact.html?player=' + p.id + '#coach">Ask about ' + esc(p.name.split(' ')[0]) + '</a>' + (t ? '<a class="btn btn--ok" href="team.html?id=' + t.id + '">Team page</a>' : '') + '</div></div></div>') +
      (mates.length ? edge('y', 1) + sec('sec--y', head(t ? 'Teammates' : 'Also in the class of ' + p.grad) + '<div class="pgrid pgrid--4">' + mates.map(pcard).join('') + '</div>') + edge('y') : '');
  };

  P.college = function () {
    return top('College', 'Who is next, and a home for every Swarm player who goes on to play.') +
      sec('sec--w', [2027, 2028].map(function (y) { var l = D.players.filter(function (p) { return p.grad === y; }); return head('Class of ' + y, l.length + ' players on 18U Gerald.') + '<div class="pgrid">' + l.map(pcard).join('') + '</div>'; }).join('<div class="gap"></div>')) +
      edge('k', 1) + sec('sec--k', '<div class="split split--m"><div><h2>Swarm alumni</h2><p>The club\'s site does not list its college players yet, so no names are shown. Each one gets a card like this: photo, college and class.</p><div class="btns"><a class="btn btn--y" href="contact.html">Send us an alum</a></div></div><div class="alum"><div class="pc__pic"><span>SW</span></div><div><b>Sample Alum</b><span>College name</span><i>Class of 2025, 18U ' + smp() + '</i></div></div></div>');
  };

  P.schedule = function () {
    return top('Schedule and results', 'Tournament weekends, with the best finishes below.') +
      sec('sec--w', head('Spring and summer 2027 ' + smp('Sample dates'), 'The club has not posted games for any 2026-27 team yet. These weekends are made up to show the page.') + '<div id="sf">' + seg('sa', [['', 'All teams'], ['12U', '12U'], ['14U', '14U'], ['16U', '16U'], ['18U', '18U']]) + '</div><div id="slist">' + srows(D.schedule) + '</div>') +
      edge('k', 1) + sec('sec--k', head('Results', 'Highlights from the 2021-22 trophy photos, the newest the club has posted.') + '<ul class="res">' + D.trophies.filter(function (t) { return t[0] === '2021-22' && t[3] === 'champ'; }).map(function (t) { return '<li><b>' + esc(t[1]) + '</b><span>' + esc(t[2]) + '</span><i>Champions</i></li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--y" href="trophies.html">Both seasons, with photos</a></div>');
  };

  P.trophies = function () {
    var ages = ['8U', '9U', '10U', '11U', '12U', '14U', '16U'];
    return top('Hive Hardware', champs() + ' championships and ' + seconds() + ' second places, from the club\'s 2020-21 and 2021-22 photos.') +
      sec('sec--w', '<div class="filters" id="tf">' + seg('ts', [['', 'Both seasons'], ['2021-22', '2021-22'], ['2020-21', '2020-21']]) + seg('tr', [['', 'All finishes'], ['champ', 'Champions'], ['2nd', '2nd place']]) + seg('ta', [['', 'All ages']].concat(ages.map(function (a) { return [a, a]; }))) + '<p id="tcount" aria-live="polite"></p></div><div class="wall" id="twall">' + D.trophies.map(tcard).join('') + '</div>');
  };

  P.photos = function () {
    var pick = ['16u-tirona-usssa-ice-cube-rumble-16u', '14u-smoot-usssa-crushers-smackdown', '16u-tirona-usa-softball-fall-opener-16-18u-open', '16u-tirona-usssa-virginia-state-b-tournament', '16u-tirona-usa-softball-frozen-finale-d2-d3-juco-showcase-16', '12u-mayhew-usssa-black-eyed-susan-12u-open', '10u-wiley-usssa-stingrays-spring-classic-open-10u-b', '16u-mills-usssa-winter-wonderland', '10u-wiley-usssa-xplosion-kaboom-spring-classic'];
    return top('Photos', 'Player portraits and team pictures from the club\'s own pages.') +
      sec('sec--w', head('18U Gerald portraits') + '<div class="gal">' + D.players.filter(function (p) { return p.photo && p.grad; }).map(function (p) { return '<button type="button" class="zoom" data-full="' + pimg(p) + '" data-cap="' + esc(p.name) + ', 18U Gerald" aria-label="Open photo of ' + esc(p.name) + '"><img src="' + pimg(p) + '" alt="' + esc(p.name) + '" width="500" height="500" loading="lazy"></button>'; }).join('') + '</div>') +
      edge('k', 1) + sec('sec--k', head('Team pictures') + '<div class="wall">' + pick.map(function (n) { return tcard(D.trophies.filter(function (t) { return t[4] === n; })[0]); }).join('') + '</div><div class="btns"><a class="btn btn--y" href="trophies.html">All ' + D.trophies.length + ' trophy photos</a></div>');
  };

  P.tryouts = function () {
    return top('Tryouts', 'The season runs August through July. Send her details and the club will be in touch about the next tryout.') +
      sec('sec--w', '<div class="split"><div>' + head('Next dates ' + smp('Sample dates'), 'The club has no tryout dates posted right now.') + '<ul class="rows">' + D.tryouts.map(function (t) { var a = dt(t[0]); return '<li><div class="date"><span>' + MON[a.getMonth()] + '</span><b>' + a.getDate() + '</b></div><div><h3>' + t[1] + '</h3><p>' + DAY[a.getDay()] + ' at ' + t[2] + '</p></div></li>'; }).join('') + '</ul></div>' +
        '<div>' + head('What to know') + '<ul class="ticks"><li>Teams typically practice two or three times a week.</li><li>Every team has access to The Hive in Winchester.</li><li>Uniforms are typically included in the player fees.</li><li>Fees vary by team and are typically spread out over the year.</li><li>Hotels and travel are typically not included.</li></ul></div></div>') +
      edge('k', 1) + sec('sec--k', '<div class="split"><div><h2>Ask about a tryout</h2><p>Takes about a minute. Prefer to talk? Call or text ' + C.president + ' at <a href="tel:+15404097633">' + C.phone + '</a>.</p></div><div><form class="form sf" novalidate><fieldset><legend>Her age group</legend>' + seg('age', ['8U', '10U', '12U', '14U', '16U', '18U'].map(function (a) { return [a, a]; }), 'radio', '12U') + '</fieldset>' + people() + '<button class="btn btn--y" type="submit">Send request</button></form>' + done('Request ready', 'On the live site this goes to the club and you get a confirmation email.') + '</div></div>', 'signup');
  };

  P.register = function () {
    return top('Register', 'Pick her team age, add what you need and see the total. No card details are taken here.') +
      sec('sec--k', '<div class="split"><div><h2>How fees work</h2><ul class="ticks"><li>The annual fee varies from team to team and with the travel schedule.</li><li>It is typically spread over the year. Full payment is not required at the start.</li><li>Uniforms are typically included. Hotels and travel typically are not.</li><li>Players can find sponsors and join fundraisers to bring the cost down.</li></ul><p class="fine">The dollar amounts here are samples. The club does not post its fees.</p></div>' +
        '<div><form class="form sf" id="reg" novalidate><fieldset><legend>Team age ' + smp('Sample fees') + '</legend>' + seg('fee', D.fees.map(function (f) { return [f[0], f[0] + ', $' + f[1].toLocaleString()]; })) + '</fieldset><fieldset><legend>Extras ' + smp('Sample prices') + '</legend>' + seg('add', D.adds.map(function (f) { return [String(f[1]), f[0] + ', $' + f[1]]; }), 'checkbox') + '</fieldset><fieldset><legend>Pay it</legend>' + seg('plan', [['1', 'All at once'], ['10', 'Over 10 months']]) + '</fieldset>' +
        '<div class="total"><span>Total ' + smp() + '</span><b id="tot"></b><i id="per"></i></div>' + people() + '<button class="btn btn--y" type="submit">Finish registration</button></form>' + done('Registration ready', 'On the live site the club gets this and you get a receipt by email.') + '</div></div>') + edge('k');
  };

  P.hive = function () {
    return top('The Hive', 'Home base for all nine teams.') +
      sec('sec--w', '<div class="split split--m"><div><h2>' + C.street + '</h2><p class="lead">' + C.city + '</p><ul class="ticks"><li>All teams in the organization have access to The Hive.</li><li>Teams typically practice two or three times a week. Team managers send out any outdoor fields.</li><li>The board generally meets here on Sunday evenings, as needed. Players and parents can bring something to the board before a meeting.</li></ul><div class="btns"><a class="btn btn--k" href="' + MAP + '" target="_blank" rel="noopener">Get directions</a></div></div><div class="hivelogo"><img src="img/logo.png" alt="ShenVal Swarm" width="500" height="421"></div></div>') +
      edge('k', 1) + sec('sec--k', '<div class="split"><div><h2>Hive board ' + smp('Sample week') + '</h2><p>Nine teams share one building. A board like this lets managers see what is open and claim it from a phone. Every booking here is made up.</p></div><div id="hb"><div id="hbd">' + seg('d', Object.keys(D.week).map(function (d) { return [d, d]; })) + '</div><ul class="slots" id="slots"></ul><form class="form sf" id="hbf" hidden novalidate><label>Team<select name="t">' + D.teams.map(function (t) { return '<option>' + esc(tname(t)) + '</option>'; }).join('') + '</select></label><button class="btn btn--y" type="submit" id="hbb">Claim</button></form>' + done('Slot claimed', 'On the live site the board would update for every manager.') + '</div></div>');
  };

  P.coaches = function () {
    return top('Coaches and board', 'What Swarm coaches promise, and who runs the club.') +
      sec('sec--w', head('As coaches, we promise to') + '<ol class="prom">' + D.promises.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>') +
      edge('y', 1) + sec('sec--y', head('Board of directors', 'All nine names on the club\'s board page.') + '<ul class="board">' + D.board.map(function (b) { return '<li><span class="bi">' + inits(b[0]) + '</span><div><b>' + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div></li>'; }).join('') + '</ul>') + edge('y') +
      sec('sec--w', head('Coaches by team', 'The club has not posted its coaching staffs yet. Head coaches, assistants and photos go on each team page.') + comb(D.teams.map(thex), 3, 'comb--teams') + '<div class="btns"><a class="btn btn--k" href="mailto:' + C.coordEmail + '">Email the coaching coordinator</a></div>');
  };

  P.about = function () {
    return top('About the Swarm', C.creed) +
      sec('sec--w', '<div class="split split--m"><div><p class="big">' + esc(C.mission) + '</p></div>' + photo('16u-tirona-usa-softball-fall-opener-16-18u-open', 1024, 732, '16U Tirona, 2nd place at the USA Softball Fall Opener, 2021-22 season.') + '</div>') +
      edge('y', 1) + sec('sec--y', head('What we ask of players') + '<ul class="ticks ticks--2">' + D.expects.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>') + edge('y') +
      sec('sec--w', head('Good to know') + '<div class="qa">' + [['How long is a season?', 'August through July.'], ['How often do teams practice?', 'Typically two or three times a week.'], ['How will we hear about games?', 'Managers and coaches use Crossbar, GameChanger, email and text. Schedules are fluid and can change.'], ['Is travel in the fee?', 'Typically no. Hotel stays and travel costs are separate. Uniforms are typically included.']].map(function (q) { return '<div><h3>' + q[0] + '</h3><p>' + q[1] + '</p></div>'; }).join('') + '</div><div class="btns"><a class="btn btn--k" href="coaches.html">Coaches and board</a></div>') +
      sec('sec--w sec--tight', head('Our partners') + sponsors(), 'partners');
  };

  P.news = function () {
    return top('News', 'Written for this sample from facts on the club\'s own pages.') +
      sec('sec--w', '<div class="news">' + D.news.map(function (n) { return '<article id="' + n[0] + '"><h2>' + esc(n[2]) + '</h2><p>' + esc(n[3]) + '</p><a href="' + n[4] + '">' + n[5] + '</a></article>'; }).join('') + '</div>');
  };

  P.contact = function () {
    var p = player(qs('player'));
    return top('Contact', 'Call, text or email.') +
      sec('sec--w', '<div class="split"><div><div class="ct"><h2>' + C.president + '</h2><p>President. Call or text.</p><a class="ct__n" href="tel:+15404097633">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div><div class="ct"><h2>' + C.coordinator + '</h2><p>Coaching Coordinator</p><a href="mailto:' + C.coordEmail + '">' + C.coordEmail + '</a></div><div class="ct"><h2>The Hive</h2><p>' + C.street + '<br>' + C.city + '</p><a href="' + MAP + '" target="_blank" rel="noopener">Get directions</a></div><div class="btns"><a class="btn btn--k" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn btn--ok" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></div></div>' +
        '<div><h2>Send a message</h2><form class="form form--l sf" novalidate><label>Your name<input name="n" required autocomplete="off"></label><label>Email<input type="email" name="e" required autocomplete="off"></label><label>Message<textarea name="m" required></textarea></label><button class="btn btn--k" type="submit">Send</button></form>' + done('Message ready', 'On the live site this goes to the club.') + '</div></div>') +
      edge('k', 1) + sec('sec--k', '<div class="split"><div><h2>College coaches</h2><p>Tell us who you want to see. The club passes your note to the right team. Player contact details are never shown on this site.</p></div><div><form class="form sf" novalidate><div class="two"><label>Your name<input name="n" required autocomplete="off"></label><label>College<input name="c" required autocomplete="off"></label></div><label>Email<input type="email" name="e" required autocomplete="off"></label><label>Player or team<input name="p" value="' + (p ? esc(p.name) : '') + '" autocomplete="off"></label><label>Message<textarea name="m"></textarea></label><button class="btn btn--y" type="submit">Send to the club</button></form>' + done('Note ready', 'On the live site this goes to the club.') + '</div></div>', 'coach');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" id="lbx">Close</button><img alt="" id="lbi"><p id="lbc"></p></div>';
  if (page === 'team') document.title = tname(team(qs('id')) || D.teams[0]) + ' | ShenVal Swarm Fastpitch';
  if (page === 'player') document.title = (player(qs('id')) || { name: 'Sample Player' }).name + ' | ShenVal Swarm Fastpitch';
  function $(id) { return document.getElementById(id); }
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function val(n) { var e = document.querySelector('[name="' + n + '"]:checked'); return e ? e.value : ''; }
  if (location.hash) { var ht = $(location.hash.slice(1)); if (ht) ht.scrollIntoView(); }

  var mb = $('menuBtn'), sh = $('sheet');
  mb.addEventListener('click', function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', String(o)); mb.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; });

  /* sample forms: nothing is sent anywhere */
  all('.sf').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); all('.bad', f).forEach(function (i) { i.classList.remove('bad'); });
      var bad = all('[required]', f).filter(function (i) { return !i.value.trim() || !i.checkValidity(); });
      if (bad.length) { bad.forEach(function (i) { i.classList.add('bad'); }); bad[0].focus(); return; }
      var d = f.parentNode.querySelector('.done'); f.hidden = true; d.hidden = false; d.focus();
    });
  });

  if ($('reg')) {
    var tot = function () { var t = D.fees.filter(function (f) { return f[0] === val('fee'); })[0][1], n = +val('plan'); all('[name=add]:checked').forEach(function (a) { t += +a.value; }); $('tot').textContent = '$' + t.toLocaleString(); $('per').textContent = n > 1 ? '$' + (t / n).toFixed(2) + ' a month' : ''; };
    $('reg').addEventListener('change', tot); tot();
  }
  if ($('pf')) {
    var pf = function () { var g = val('g'), p = val('p').split(' '), n = 0; all('#pboard .pc').forEach(function (c) { var ps = c.dataset.pos.split(' '), ok = (!g || c.dataset.grad === g) && (!p[0] || p.some(function (x) { return ps.indexOf(x) > -1; })); c.hidden = !ok; if (ok) n++; }); $('pcount').textContent = n === 1 ? '1 player' : n + ' players'; };
    $('pf').addEventListener('change', pf); pf();
  }
  if ($('tf')) {
    var tf = function () { var s = val('ts'), r = val('tr'), a = val('ta'), n = 0; all('#twall .tr').forEach(function (c) { var ok = (!s || c.dataset.season === s) && (!r || c.dataset.res === r || c.dataset.res === 'both') && (!a || c.dataset.age === a || (a === '11U' && c.dataset.res === 'both')); c.hidden = !ok; if (ok) n++; }); $('tcount').textContent = n === 1 ? '1 photo' : n + ' photos'; };
    $('tf').addEventListener('change', tf); tf();
  }
  if ($('sf')) $('sf').addEventListener('change', function () { var a = val('sa'); $('slist').innerHTML = srows(D.schedule.filter(function (s) { return !a || s[3] === 'All ages' || s[3].indexOf(a) > -1; })); });
  if ($('hb')) {
    var hb = function () { $('hbf').hidden = true; $('hb').querySelector('.done').hidden = true; $('slots').innerHTML = D.week[val('d')].map(function (t, i) { return '<li><b>' + D.slots[i] + '</b>' + (t ? '<span>' + esc(t) + '</span>' : '<button type="button" data-s="' + D.slots[i] + '">Open. Claim it</button>') + '</li>'; }).join(''); };
    $('hbd').addEventListener('change', hb); hb();
    $('slots').addEventListener('click', function (e) { var s = e.target.getAttribute('data-s'); if (!s) return; all('#slots button').forEach(function (b) { b.classList.toggle('on', b === e.target); }); $('hb').querySelector('.done').hidden = true; $('hbf').hidden = false; $('hbb').textContent = 'Claim ' + val('d') + ' ' + s; });
  }

  var lb = $('lb'), last;
  function shut() { lb.hidden = true; $('lbi').removeAttribute('src'); document.body.style.overflow = ''; if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-full]');
    if (z) { last = z; $('lbi').src = z.dataset.full; $('lbi').alt = z.dataset.cap; $('lbc').textContent = z.dataset.cap; lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbx').focus(); }
    else if (e.target === lb || e.target.id === 'lbx') shut();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) shut(); });
})();
