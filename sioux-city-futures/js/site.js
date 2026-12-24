/* Sioux City Futures sample site. Plain JS, no build step. data.js and stats.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SCF, S = window.SCF_STATS, G = window.SCF_GALLERY, C = D.club;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var TODAY = '2026-12-23';
  var READ = 'December 23, 2026';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { return n.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function range(a, b, yr) {
    var x = dt(a), y = dt(b || a), s = MON[x.getMonth()] + ' ' + x.getDate();
    if (b && b !== a) s += ' to ' + (y.getMonth() !== x.getMonth() ? MON[y.getMonth()] + ' ' : '') + y.getDate();
    return s + (yr ? ', ' + x.getFullYear() : '');
  }
  function tile(a, b) {
    var x = dt(a), y = dt(b || a), multi = b && b !== a;
    return '<div class="dtile"><span>' + MON[x.getMonth()] + '</span><b>' + x.getDate() + (multi ? '<small>to ' + y.getDate() + '</small>' : '') + '</b><i>' + (multi ? DAY[x.getDay()] + ' to ' + DAY[y.getDay()] : DAY[x.getDay()]) + '</i></div>';
  }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function flag(t) { return '<p class="flag"><span>' + t + '</span></p>'; }
  function stripe() { return '<div class="stripe" aria-hidden="true"></div>'; }
  function gp(id) { return G.filter(function (g) { return g[0] === id; })[0] || [id, 1600, 1066, '']; }
  function pic(id, alt, cls, ratio, pos, noZoom) {
    var g = gp(id), r = ratio || (g[1] + '/' + g[2]);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '"' + (noZoom ? '' : ' data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"') + '><img src="img/photos/' + (ratio === 'big' ? '' : 't/') + id + '.webp" alt="' + esc(alt || 'Sioux City Futures') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function bigpic(id, alt, r, pos, eager) {
    var g = gp(id);
    return '<div class="pic" style="aspect-ratio:' + (r || (g[1] + '/' + g[2])) + '" data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/' + id + '.webp" alt="' + esc(alt) + '"' + (eager ? '' : ' loading="lazy"') + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(f, h, p, link) { return '<div class="hd2">' + (f ? flag(f) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function stat(t) { return S.res.filter(function (r) { return r.id === t.usssa; })[0]; }
  function prev(t) { return S.res.filter(function (r) { return r.season === 2026 && r.coach === t.coach && parseInt(r.age, 10) === parseInt(t.age, 10) - 1; })[0]; }
  function ordinal(p) { return p === '1' ? 'Champions' : p === '2' ? 'Runner up' : p === '3' ? '3rd' : p === '4' ? '4th' : p || 'n/a'; }
  var R26 = S.res.filter(function (r) { return r.season === 2026; }), A = S.agg;

  /* every real high school player, one entry per name */
  var PLAYERS = (function () {
    var m = {}, out = [];
    D.teams.forEach(function (t) {
      if (!t.roster) return;
      D.rosters[t.roster].forEach(function (p) {
        var id = slug(p[0]);
        if (!m[id]) { m[id] = { id: id, name: p[0], school: p[1], teams: [] }; out.push(m[id]); }
        m[id].teams.push(t.id);
      });
    });
    return out.sort(function (a, b) { return a.name.split(' ').pop().localeCompare(b.name.split(' ').pop()); });
  })();

  var NAV = [['teams.html', 'Teams'], ['tournaments.html', 'Tournaments'], ['swinglab.html', 'Swing Lab'], ['schedule.html', 'Schedule'], ['players.html', 'Players'], ['coaches.html', 'Coaches']];
  var MORE = [['results.html', 'Results and rankings'], ['commits.html', 'Alumni and commits'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Sioux City Futures home"><img src="img/logo.png" alt="Sioux City Futures" width="782" height="900"></a>' +
      '<a class="hd__name" href="index.html"><b>Sioux City</b><span>Futures</span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<a href="about.html"' + (cur === 'about.html' ? ' aria-current="page"' : '') + '>About</a></nav>' +
      '<a class="btn btn--orange hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div>' + stripe() + '</header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--hot" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Youth baseball: ' + C.phoneWho + ' <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return stripe() + '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo.png" alt="Sioux City Futures" width="782" height="900" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE).concat([['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach">Youth baseball: ' + C.phoneWho + ' <a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '</div><p class="ft__note">Sample site built for Sioux City Futures by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb, photo, pos) {
    return '<section class="ph' + (photo ? ' ph--pic' : '') + '">' + (photo ? '<div class="ph__img"><img src="img/photos/' + photo + '.webp" alt=""' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>' : '') +
      '<div class="wrap ph__in">' + flag(crumb || 'Sioux City Futures') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }

  function teamCard(t) {
    var s = t.usssa ? stat(t) : null, line = t.group === 'Youth' ? (s && s.cls ? s.cls.replace(' & Under ', 'U ') : 'Youth') : t.group;
    return '<a class="tcard" href="team.html?t=' + t.id + '"><div class="pic" style="aspect-ratio:3/2"><img src="img/photos/t/' + t.photo + '.webp" alt="" loading="lazy"></div><div class="tcard__b"><span class="tcard__a">' + t.age + '</span><div><h3>' + t.name.replace(/^\d+U /, '') + '</h3><p>' + line + '</p></div></div></a>';
  }
  function evCard(e) {
    var open = e.divs.filter(function (d) { return d[3] < d[2]; }).length, lo = Math.min.apply(null, e.divs.map(function (d) { return d[1]; })), hi = Math.max.apply(null, e.divs.map(function (d) { return d[1]; }));
    return '<a class="ev" href="tournaments.html#' + e.id + '">' + tile(e.a, e.b) + '<div class="ev__b"><h3>' + e.name + '</h3><p>' + e.sub + '</p><p class="ev__m"><b>' + money(lo) + (hi > lo ? ' to ' + money(hi) : '') + '</b> per team &middot; ' + (e.indoor ? 'Indoor, Expo Center' : 'Outdoor, Sioux City') + '</p><span class="ev__s">' + (open ? open + ' of ' + e.divs.length + ' divisions open' : 'Sold out') + '</span></div></a>';
  }
  function staffCard(s) {
    return '<article class="stf" id="' + s.id + '"><div class="pic stf__p" style="aspect-ratio:1/1"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 20%') + '"></div><div class="stf__b"><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p>' + (s.spec ? '<p class="stf__s">Lessons: ' + esc(s.spec) + '</p>' : '') +
      (s.points.length ? '<ul class="ticks">' + s.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + (s.bio ? '<p class="stf__bio">' + esc(s.bio) + '</p>' : '') +
      (s.phone ? '<div class="row"><a class="btn btn--navy btn--sm" href="' + tel(s.phone) + '">Call ' + s.phone + '</a><a class="btn btn--line btn--sm" href="' + sms(s.phone) + '">Text</a></div>' : '') + '</div></article>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + flag('2027 season') + '<h2>Want to be a Future?</h2><p>Sign up for a tryout in about a minute and get a text the moment dates are set. No need to keep checking Facebook.</p></div><div class="cta__btns"><a class="btn btn--orange" href="tryouts.html">Tryout sign up</a><a class="btn btn--ghost" href="' + sms(C.phone) + '">Text Robin ' + C.phone + '</a></div></div></section>';
  }
  function tourTable(list) {
    return '<ul class="trs">' + list.map(function (t) {
      var skip = t.rec === '0-0', top = /^[1-4]$/.test(t.place) && !skip;
      return '<li class="' + (t.place === '1' && !skip ? 'win' : top ? 'top' : '') + '"><span class="trs__d">' + range(t.a, t.b) + '</span><div><b>' + esc(t.n) + '</b><i>' + esc(t.city) + ' &middot; ' + esc(t.cls) + (skip ? '' : ' &middot; ' + t.rec) + '</i></div><em>' + (skip ? 'No games listed' : ordinal(t.place)) + '</em></li>';
    }).join('') + '</ul>';
  }
  function upcoming(id) { return S.up.filter(function (u) { return u.team === id; }); }

  var P = {};

  P.home = function () {
    var youth = D.teams.filter(function (t) { return t.group === 'Youth'; }), rest = D.teams.filter(function (t) { return t.group !== 'Youth'; });
    return '<section class="hero"><div class="hero__grid">' +
      '<div class="hero__main">' + bigpic('86f77aa', 'A Futures coach talks with his young team at the mound', '3/2', '50% 30%', true) + '</div>' +
      '<div class="hero__txt"><p class="hero__where">Siouxland travel baseball &middot; Since 2012</p><h1>We are the <em>future.</em></h1>' +
      '<p class="hero__sub">Competitive baseball for dedicated players from 8U through high school showcase, Legion and college. More than 20 teams from 35 Siouxland communities.</p>' +
      '<div class="hero__btns"><a class="btn btn--orange" href="tryouts.html">2027 tryout sign up</a><a class="btn btn--ghost" href="teams.html">See the teams</a></div></div>' +
      '<div class="hero__side">' + bigpic('ad54d8b', 'SC Futures Amateur Team players line up after a win', '1/1', '50% 20%', true) + bigpic('475b9a2', 'A Futures youth team with a tournament champion banner', '1/1', '50% 40%', true) + '</div>' +
      '</div></section>' +

      '<section class="facts"><div class="wrap facts__in">' + D.facts.map(function (f) { return '<div><b>' + f.n + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div></section>' +

      sec('', head('2027 teams', 'Find your team', 'Every Futures team has its own page with its coach, its results and what is next on the calendar.', ['teams.html', 'All teams']) +
        '<div class="tgrid">' + youth.map(teamCard).join('') + rest.slice(0, 1).map(teamCard).join('') + '</div>') +

      sec('sec--navy', head('Last season, in real numbers', 'The 2026 USSSA season', 'Twelve Futures youth teams, added up from each team\'s public USSSA page.', ['results.html', 'Every team, every tournament']) +
        '<div class="big4"><div><b>' + A.w + '</b><span>Wins</span></div><div><b>' + A.ev + '</b><span>Tournaments played</span></div><div><b>' + A.champ + '</b><span>Championships</span></div><div><b>' + A.top4 + '</b><span>Top four finishes</span></div></div>' +
        '<p class="fine">Source: usssa.com team pages, read ' + READ + '. Record across all twelve teams: ' + A.w + ' wins, ' + A.l + ' losses, ' + A.t + ' ties.</p>') +

      sec('sec--sky', head('Scheels tournament series', 'Bring your team to Sioux City', 'Four Futures baseball tournaments are open on USSSA for spring and summer 2027. See every division, the fee and how many spots are left.', ['tournaments.html', 'Tournament details']) +
        '<div class="evgrid">' + D.events.map(evCard).join('') + '</div>') +

      sec('', '<div class="split"><div>' + bigpic('63a734c', 'Inside the Swing Lab: three turfed batting cages', '16/10', '50% 60%') + '</div><div>' + flag('The Swing Lab') + '<h2>Three turfed cages in South Sioux City</h2><p>Opened in August 2024 for Futures teams, lessons and hitting leagues. Rent a cage for ' + money(D.lab.rate) + ' an hour, or buy ' + D.lab.pack.n + ' rentals for ' + money(D.lab.pack.price) + '.</p><div class="row"><a class="btn btn--orange" href="swinglab.html#book">Book a cage</a><a class="btn btn--line" href="swinglab.html#lessons">Lessons</a></div></div></div>') +

      sec('sec--navy', '<div class="split"><div>' + flag('For college coaches') + '<h2>' + PLAYERS.length + ' high school players, one board</h2><p>Every player on the 16U and 18U Showcase teams and the Legion team, searchable by name, team and high school, each with a page of his own.</p><div class="row"><a class="btn btn--orange" href="players.html">Open the players board</a><a class="btn btn--ghost" href="player.html?p=sample">See a full player page</a></div></div>' +
        '<a class="pcard" href="player.html?p=sample"><div class="pcard__top"><span class="pcard__num">' + D.samplePlayer.num + '</span><span class="pcard__yr">Class of ' + D.samplePlayer.grad + '</span></div><div class="pcard__mono">SP</div><h3>Sample Player</h3><p>' + D.samplePlayer.pos + ' &middot; ' + D.samplePlayer.team + '</p>' + smp('Sample player page') + '</a></div>') +

      sec('', head('Coaches and trainers', 'Taught by people who played here', 'Former professionals and college players, several of them Futures alumni.', ['coaches.html', 'All coaches']) +
        '<div class="sgrid">' + D.staff.slice(0, 4).map(function (s) { return '<a class="smini" href="coaches.html#' + s.id + '"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + s.pos + '"></div><b>' + s.name + '</b><span>' + (s.spec || s.role) + '</span></a>'; }).join('') + '</div>') +

      sec('sec--sky', head('Photos', 'From the club\'s own cameras', '', ['photos.html', 'All ' + G.length + ' photos']) +
        '<div class="ribbon" tabindex="0" aria-label="Photos, swipe sideways">' + ['00a45af', '3553269', 'f337cb1', 'c795ab8', '8782ba8', 'b0b02b8', 'e2c17b5', '36ff0e9', 'cb050cd'].map(function (id) { return pic(id, 'Sioux City Futures photo'); }).join('') + '</div>' +
        '<p class="spons">Tournament series presented by <b>Scheels</b>. Thank you to every Futures sponsor. <a href="about.html#sponsors">See them all</a></p>') +
      tryCta();
  };

  P.teams = function () {
    function grp(g) { return D.teams.filter(function (t) { return t.group === g; }); }
    return hero('Teams', 'From 8U to college. Tap a team for its coach, results and schedule.', '2027 season', '2e84053', '50% 35%') +
      sec('', head('Youth', 'Youth baseball', 'The seven teams registered with USSSA for 2027 so far. More age groups are added as tryouts fill them.') + '<div class="tgrid">' + grp('Youth').map(teamCard).join('') + '</div>') +
      sec('sec--sky', head('High school', 'Showcase teams', 'Built in 2020 for the top players in Siouxland to play in front of college coaches and scouts. Games in Omaha, Des Moines, Sioux Falls, Cedar Rapids, Kansas City and Sioux City.') + '<div class="tgrid">' + grp('High School Showcase').map(teamCard).join('') + '</div>') +
      sec('', head('Beyond high school', 'Legion and amateur') + '<div class="tgrid tgrid--2">' + grp('American Legion').concat(grp('Amateur')).map(teamCard).join('') + '</div>') +
      sec('sec--navy', '<div class="split split--top"><div>' + flag('Futures softball') + '<h2>Nine softball teams, too</h2><p>This sample covers the baseball side of the program. The same team pages, rosters and sign ups work for softball. Softball Director: Martez Van Buren, <a href="' + tel('972-365-9155') + '">972-365-9155</a>.</p></div><ul class="chips chips--static">' + D.softball.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>') +
      sec('', '<p class="fine fine--box"><b>About this page.</b> Youth teams are the ones on USSSA for the 2027 season on ' + READ + '. Showcase, Legion and amateur teams are from the club\'s own pages. The club\'s site does not say which team is in which photo, so the pictures here are club photos, not labelled team photos.</p>') + tryCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], s = t.usssa ? stat(t) : null, pv = t.usssa ? prev(t) : null, up = t.usssa ? upcoming(t.usssa) : [], roster = t.roster ? D.rosters[t.roster] : null;
    document.title = t.name + ' | Sioux City Futures';
    var facts = [['Program', t.group]];
    if (s && s.cls) facts.push(['USSSA class', s.cls]);
    if (t.coach) facts.push([t.group === 'Youth' ? 'Coach' : 'Coaching', t.group === 'Youth' ? 'Coach ' + t.coach : t.coach]);
    if (t.season) facts.push(['Roster season', t.season]);
    if (s && s.rec && s.rec !== '0-0') facts.push(['2027 record so far', s.rec]);
    if (s && s.pwState) facts.push(['USSSA power rating', s.power + ', Iowa rank ' + s.pwState]);
    (t.facts || []).forEach(function (f) { facts.push(f); });
    var out = hero(t.name, t.group + (s && s.cls ? ' &middot; ' + s.cls : ''), '<a href="teams.html">Teams</a>') +
      sec('', '<div class="split split--top"><div>' + bigpic(t.photo, 'Sioux City Futures photo', '', '') + '<p class="cap">A club photo from the Futures site. This team\'s own photo goes here.</p></div><div><dl class="facts2">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>' + (t.about ? '<p>' + t.about + '</p>' : '') +
        '<div class="row"><a class="btn btn--orange" href="tryouts.html?t=' + t.id + '">Tryout sign up</a><a class="btn btn--line" href="schedule.html?t=' + t.id + '">Schedule</a></div></div></div>');
    if (up.length) out += sec('sec--sky', head('Next up', 'On the 2027 calendar', 'The next events on this team\'s USSSA page.') + '<ul class="sched">' + up.map(schedRow).join('') + '</ul>');
    if (s && s.tours.length) out += sec('', head('2027 season', 'Fall results') + tourTable(s.tours) + '<p class="fine">Source: this team\'s USSSA page, read ' + READ + '.</p>');
    if (pv) out += sec(up.length ? '' : 'sec--sky', head('Last season', 'As the ' + pv.age + ' Futures (' + pv.coach + ') in 2026', pv.rec + ' overall, ' + pv.rs + ' runs scored and ' + pv.ra + ' allowed.') + tourTable(pv.tours) + '<p class="fine">Source: USSSA team page, read ' + READ + '.</p>');
    if (roster) {
      out += sec('sec--sky', head('Roster', roster.length + ' players', 'Names and high schools as the club posted them. Tap a player for his page.') +
        '<div class="rost">' + roster.map(function (p) { return '<a href="player.html?p=' + slug(p[0]) + '"><span class="mono">' + ini(p[0]) + '</span><b>' + esc(p[0]) + '</b><i>' + esc(p[1]) + '</i></a>'; }).join('') + '</div>' +
        (t.gfx ? '<p class="fine"><a class="lnk" href="img/gfx/' + t.gfx + '.webp" data-full="img/gfx/' + t.gfx + '.webp">See the club\'s roster graphic</a></p>' : ''));
    } else {
      out += sec('sec--navy', '<div class="split split--top"><div>' + flag('Roster') + '<h2>Ready for the coach to add</h2><p>The club does not post youth rosters, so none are shown here. On the live site a coach adds first name, last initial and number from a phone, and the page updates right away.</p></div><div class="rost rost--ghost">' + [1, 2, 3, 4, 5, 6].map(function () { return '<div><span class="mono"></span><b></b><i></i></div>'; }).join('') + '</div></div>');
    }
    return out + tryCta();
  };

  function schedRow(u) {
    var t = u.team ? D.teams.filter(function (x) { return x.usssa === u.team; })[0] : null, host = /Scheels|Futures/.test(u.n);
    return '<li class="sr" data-k="' + (t ? t.id : 'host') + (host ? ' host' : '') + '">' + tile(u.a, u.b) + '<div><h3>' + esc(u.n.replace(/Toura$/, 'Tournament').replace('Now"Indoor', 'Now Indoor')) + '</h3><p>' + esc(u.city) + ' &middot; ' + esc(u.kind) + '</p>' + (t ? '<a class="sr__t" href="team.html?t=' + t.id + '">' + t.name + '</a>' : '<span class="sr__t">' + (u.tag || 'Hosted by the Futures') + '</span>') + '</div></li>';
  }
  P.schedule = function () {
    var rows = S.up.slice();
    D.events.forEach(function (e) { rows.push({ n: 'Scheels ' + e.name + ' (' + e.sub.split(',')[0] + ')', a: e.a, b: e.b, city: e.indoor ? 'Expo Center, Sioux City, IA' : 'Sioux City, IA', kind: e.kind, tag: 'Futures tournament, open to all teams', hostOnly: true }); });
    D.slowpitch.forEach(function (e) { if (e.a > TODAY) rows.push({ n: e.name + ' slow pitch tournament', a: e.a, b: e.b, city: 'Expo Center, Sioux City, IA', kind: 'Adult slow pitch', tag: 'Futures tournament', hostOnly: true }); });
    rows.sort(function (x, y) { return x.a < y.a ? -1 : x.a > y.a ? 1 : 0; });
    var youth = D.teams.filter(function (t) { return t.usssa; });
    var byMonth = {}, order = [];
    rows.forEach(function (r) { var k = r.a.slice(0, 7); if (!byMonth[k]) { byMonth[k] = []; order.push(k); } byMonth[k].push(r); });
    return hero('Schedule', 'Every tournament on a Futures team\'s 2027 calendar, plus the events we host.', '2027 season') +
      sec('', '<div class="chips" id="schedChips" role="group" aria-label="Filter the schedule"><button aria-pressed="true" data-k="">Everything</button><button aria-pressed="false" data-k="host">Hosted in Sioux City</button>' + youth.map(function (t) { return '<button aria-pressed="false" data-k="' + t.id + '">' + t.name.replace(' Futures', '') + '</button>'; }).join('') + '</div>' +
        order.map(function (k) { return '<div class="mon"><h2 class="mon__h">' + MONL[+k.slice(5) - 1] + ' ' + k.slice(0, 4) + '</h2><ul class="sched">' + byMonth[k].map(function (r) { return r.hostOnly ? schedRow(r).replace('data-k="host host"', 'data-k="host"') : schedRow(r); }).join('') + '</ul></div>'; }).join('') +
        '<p class="fine" id="schedNone" hidden>Nothing on the calendar yet for this team.</p>' +
        '<p class="fine fine--box"><b>Where this comes from.</b> Team events are the next tournaments listed on each team\'s public USSSA page on ' + READ + '. USSSA shows the first three, so spring fills in as teams enter more. The club also rents the Expo Center on Sunday afternoons in January and part of February, with practice times assigned by age.</p>') + tryCta();
  };

  P.results = function () {
    var r27 = S.res.filter(function (r) { return r.season === 2027 && r.rec && r.rec !== '0-0'; });
    function row(r) {
      var wins = r.tours.filter(function (t) { return t.place === '1'; }).length, top = r.tours.filter(function (t) { return /^[1-4]$/.test(t.place) && t.rec !== '0-0'; }).length;
      return '<details class="rt"><summary><span class="rt__n"><b>' + r.age + '</b> ' + (r.coach ? 'Futures (' + r.coach + ')' : 'Futures') + '</span><span class="rt__r">' + r.rec + '</span><span class="rt__x">' + (wins ? wins + (wins > 1 ? ' titles' : ' title') : top ? top + ' top four' : '') + '</span></summary>' +
        '<dl class="mini"><div><dt>In class</dt><dd>' + r.inclass + '</dd></div><div><dt>Runs</dt><dd>' + r.rs + ' for, ' + r.ra + ' against</dd></div><div><dt>Pool / bracket</dt><dd>' + r.pool + ' / ' + r.bracket + '</dd></div>' + (r.power ? '<div><dt>Power rating</dt><dd>' + r.power + '</dd></div>' : '') + (r.played ? '<div><dt>Played in</dt><dd>' + r.played + '</dd></div>' : '') + '</dl>' + tourTable(r.tours) + '</details>';
    }
    var titles = [];
    R26.concat(r27).forEach(function (r) { r.tours.forEach(function (t) { if (t.place === '1') titles.push([t.a, r.age + ' Futures (' + r.coach + ')', t.n, t.cls, t.rec, t.city]); }); });
    titles.sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
    return hero('Results and rankings', 'Every Futures youth team, every tournament, straight from USSSA.', 'The numbers', 'e2c17b5', '50% 30%') +
      sec('sec--navy', head('2026 USSSA season', 'Twelve teams, one program') + '<div class="big4"><div><b>' + A.w + '</b><span>Wins</span></div><div><b>' + A.ev + '</b><span>Tournaments played</span></div><div><b>' + A.champ + '</b><span>Championships</span></div><div><b>' + A.final + '</b><span>Runner up finishes</span></div></div><p class="fine">' + A.w + ' wins, ' + A.l + ' losses and ' + A.t + ' ties. ' + A.top4 + ' top four finishes. ' + A.rs + ' runs scored. Added up from the twelve team pages on usssa.com, read ' + READ + '.</p>') +
      sec('', head('Banners', titles.length + ' tournament titles since August 2025') + '<ul class="titles">' + titles.map(function (t) { return '<li><span>' + range(t[0], t[0], true) + '</span><b>' + esc(t[1]) + '</b><i>' + esc(t[2]) + ', ' + esc(t[3]) + ' (' + t[4] + ')</i></li>'; }).join('') + '</ul>') +
      sec('sec--sky', head('2026 season', 'Team by team', 'Tap a team to see every tournament it played.') + '<div class="rts">' + R26.slice().sort(function (a, b) { return parseInt(b.age, 10) - parseInt(a.age, 10); }).map(row).join('') + '</div>') +
      (r27.length ? sec('', head('2027 season', 'Fall results so far') + '<div class="rts">' + r27.map(row).join('') + '</div>') : '') +
      sec('sec--navy', head('Club honors', 'State titles and big finishes', 'As listed on the club\'s own pages.') + '<ul class="honors">' + D.honors.map(function (h) { return '<li><b>' + h.year + '</b><div><h3>' + h.title + '</h3><p>' + h.who + '</p></div></li>'; }).join('') + '</ul>') +
      sec('', '<p class="fine fine--box"><b>How to read this.</b> USSSA counts a season from August through July, so the 2026 season includes fall 2025. Team names carry the head coach\'s last name, the way the club lists them. A team that entered a tournament but shows no games is listed as "No games listed".</p>') + tryCta();
  };

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.roster; });
    return hero('Players board', 'For college coaches: every Futures high school player in one place.', 'Recruiting') +
      sec('', '<div class="pbar"><div class="fld fld--search"><label for="pq">Search by name or high school</label><input id="pq" type="search" placeholder="Start typing" autocomplete="off"></div><div class="chips" id="pChips" role="group" aria-label="Filter by team"><button aria-pressed="true" data-k="">All ' + PLAYERS.length + '</button>' + hs.map(function (t) { return '<button aria-pressed="false" data-k="' + t.id + '">' + t.name.replace(' Showcase', '').replace('Moville Post 303 Futures', 'Legion') + '</button>'; }).join('') + '</div></div>' +
        '<div class="pgrid" id="pGrid"><a class="pl pl--smp" href="player.html?p=sample" data-k="" data-q="sample player"><span class="mono">SP</span><b>Sample Player</b><i>Sample High School</i><em>' + smp('Sample: a full page') + '</em></a>' +
        PLAYERS.map(function (p) { return '<a class="pl" href="player.html?p=' + p.id + '" data-k="' + p.teams.join(' ') + '" data-q="' + esc((p.name + ' ' + p.school).toLowerCase()) + '"><span class="mono">' + ini(p.name) + '</span><b>' + esc(p.name) + '</b><i>' + esc(p.school) + '</i><em>' + p.teams.map(function (id) { return team(id).name.replace(' Showcase', '').replace('Moville Post 303 Futures', 'Legion'); }).join(' &middot; ') + '</em></a>'; }).join('') + '</div><p class="fine" id="pNone" hidden>No player matches that search.</p>') +
      sec('sec--sky', '<p class="fine fine--box"><b>What is real here.</b> The ' + PLAYERS.length + ' names and high schools are exactly what the club shows on its 16U, 18U and Legion roster graphics. The club does not publish positions, grad years or numbers, so those wait for each player to add. The Sample Player card shows what a finished page looks like.</p>') +
      sec('sec--navy', '<div class="split"><div>' + flag('College coaches') + '<h2>Ask about a player</h2><p>High School Baseball Director Carter Bleil answers recruiting questions for the Showcase teams.</p></div><div class="row"><a class="btn btn--orange" href="' + tel('712-870-8484') + '">Call Carter 712-870-8484</a><a class="btn btn--ghost" href="contact.html">Send a note</a></div></div>');
  };

  function interestForm(who) {
    return '<form class="form sample-form" id="interest">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College or program', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" rows="3"></textarea></div><button class="btn btn--orange" type="submit">Send to the Futures staff</button>' + formNote() + '</form>';
  }
  P.player = function () {
    var id = qs('p'), p = PLAYERS.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      var s = D.samplePlayer;
      document.title = 'Sample Player | Sioux City Futures';
      return '<section class="ph ph--pl"><div class="wrap pl2"><div class="pl2__mono"><span>' + s.num + '</span><em>SP</em><small>Photo</small></div><div>' + flag('<a href="players.html">Players board</a>') + '<h1>' + s.name + '</h1><p class="ph__sub">Class of ' + s.grad + ' &middot; ' + s.pos + ' &middot; Futures ' + s.team + '</p><p>' + smp('Sample player. Every detail on this page is made up to show the layout.') + '</p><div class="row"><a class="btn btn--orange" href="#interest">I coach college baseball</a><button class="btn btn--ghost" id="copy" type="button">Copy link</button></div></div></div></section>' +
        sec('', '<div class="split split--top"><div>' + flag('Measurables') + '<h2>The numbers ' + smp() + '</h2><div class="meas">' + s.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><dl class="facts2"><div><dt>Bats / throws</dt><dd>' + s.bats + ' / ' + s.throws + '</dd></div><div><dt>Height / weight</dt><dd>' + esc(s.ht) + ', ' + s.wt + ' lb</dd></div><div><dt>High school</dt><dd>' + s.school + '</dd></div><div><dt>GPA</dt><dd>' + s.gpa + '</dd></div></dl></div>' +
          '<div>' + flag('About') + '<h2>In his words ' + smp() + '</h2><p>' + s.about + '</p><div class="vid"><span>Video</span><b>Game film and skills video link goes here</b><i>YouTube, Hudl or a phone clip. Nothing plays on its own.</i></div></div></div>') +
        sec('sec--sky', head('Stats', 'Season lines ' + smp()) + '<h3 class="h3">Hitting</h3>' + statTable(s.stat) + '<h3 class="h3">Pitching</h3>' + statTable(s.pitch)) +
        sec('sec--navy', '<div class="split split--top"><div>' + flag('Coach contact') + '<h2>Ask about this player</h2><p>Your note goes to the Futures staff, not to the player.</p><ul class="who"><li><b>Carter Bleil</b><span>High School Baseball Director, 712-870-8484</span></li><li><b>Robin Chute</b><span>Founder and 16U coach, ' + C.phone + '</span></li></ul></div>' + interestForm() + '</div>');
    }
    document.title = p.name + ' | Sioux City Futures';
    var ts = p.teams.map(team);
    return '<section class="ph ph--pl"><div class="wrap pl2"><div class="pl2__mono"><em>' + ini(p.name) + '</em><small>Photo</small></div><div>' + flag('<a href="players.html">Players board</a>') + '<h1>' + esc(p.name) + '</h1><p class="ph__sub">' + esc(p.school) + ' &middot; ' + ts.map(function (t) { return t.name; }).join(' and ') + '</p><div class="row"><a class="btn btn--orange" href="#interest">I coach college baseball</a><button class="btn btn--ghost" id="copy" type="button">Copy link</button></div></div></div></section>' +
      sec('', '<div class="split split--top"><div>' + flag('Profile') + '<h2>What the club lists</h2><dl class="facts2"><div><dt>High school</dt><dd>' + esc(p.school) + '</dd></div>' + ts.map(function (t) { return '<div><dt>' + (t.group === 'American Legion' ? 'Legion team' : 'Showcase team') + '</dt><dd><a href="team.html?t=' + t.id + '">' + t.name + '</a></dd></div>'; }).join('') + '<div><dt>Position</dt><dd><em class="open">Ready for the player to add</em></dd></div><div><dt>Class of</dt><dd><em class="open">Ready for the player to add</em></dd></div></dl></div>' +
        '<div>' + flag('Measurables and video') + '<h2>Ready for him to fill in</h2><p>The club has not published measurables, stats or video for its players, so none are shown. On the live site each player gets a private link to add his own.</p><div class="meas meas--open">' + ['60 yard', 'Exit velo', 'Fastball', 'Pop time'].map(function (m) { return '<div><b></b><span>' + m + '</span></div>'; }).join('') + '</div><p><a class="lnk" href="player.html?p=sample">See a finished sample page</a></p></div></div>') +
      sec('sec--navy', '<div class="split split--top"><div>' + flag('Coach contact') + '<h2>Ask about ' + esc(p.name.split(' ')[0]) + '</h2><p>Your note goes to the Futures staff, not to the player.</p><ul class="who"><li><b>Carter Bleil</b><span>High School Baseball Director, 712-870-8484</span></li><li><b>Robin Chute</b><span>Founder, ' + C.phone + '</span></li></ul></div>' + interestForm() + '</div>');
  };
  function statTable(t) { return '<div class="tblw"><table class="tbl tbl--num"><thead><tr>' + t.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + t.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }

  P.commits = function () {
    return hero('Alumni and commits', 'Where Futures players go next, and who comes back.', 'Recruiting', 'b0b02b8', '50% 35%') +
      sec('', head('Futures alumni', 'Played here, played in college', 'Former Futures players the club names on its own pages.') + '<div class="acards">' + D.alumni.map(function (a) { return '<a class="acard" href="coaches.html#' + a.staff + '"><div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + a.id + '.webp" alt="' + esc(a.name) + '" loading="lazy" width="400" height="500" style="object-position:50% 0"></div><div class="acard__b"><h3>' + a.name + '</h3><b>' + a.college + '</b><p>' + a.note + '</p></div></a>'; }).join('') + '<div class="acard acard--open"><div class="pic" style="aspect-ratio:4/5"><span>+</span></div><div class="acard__b"><h3>Next alumnus</h3><b>College</b><p>Photo, name, college and class. Added by the club in a minute.</p></div></div></div>') +
      sec('sec--sky', '<div class="split"><div>' + flag('Still playing') + '<h2>The amateur team is full of alumni</h2><p>' + team('amateur').about + '</p><p><b>2025 Pipestone Tournament champions.</b></p><a class="btn btn--navy" href="team.html?t=amateur">Amateur team page</a></div><div>' + bigpic('14b0b8e', 'SC Futures Amateur Team players meet at the mound', '3/2') + '</div></div>') +
      sec('', head('Commit board', 'Signed? Tell the club', 'The club has not posted a list of college commitments, so this board is set up and waiting. Here is how one card will look.') +
        '<div class="cmts"><div class="cmt"><span class="mono">SP</span><b>Sample Player</b><span>Sample University</span><i>SS / RHP, Class of 2027</i>' + smp() + '</div><div class="cmt cmt--open"><span class="mono">+</span><b>Your name here</b><span>College</span><i>Position, class</i></div><div class="cmt cmt--open"><span class="mono">+</span><b>Your name here</b><span>College</span><i>Position, class</i></div></div>' +
        '<form class="form form--card sample-form"><h3>Add a commitment</h3><div class="two">' + field('m_name', 'Player name', 'text', 'required') + field('m_col', 'College', 'text', 'required') + '</div><div class="two">' + field('m_yr', 'Class of', 'text', 'inputmode="numeric" maxlength="4"') + select('m_team', 'Last Futures team', D.teams.filter(function (t) { return t.group !== 'Youth'; }).map(function (t) { return t.name; })) + '</div><button class="btn btn--orange" type="submit">Send to the club</button>' + formNote() + '</form>') +
      sec('sec--navy', head('Club honors', 'What Futures teams have won') + '<ul class="honors">' + D.honors.map(function (h) { return '<li><b>' + h.year + '</b><div><h3>' + h.title + '</h3><p>' + h.who + '</p></div></li>'; }).join('') + '</ul>');
  };

  P.tryouts = function () {
    return hero('2027 tryouts', 'Sign up once. Get a text the moment your age group\'s date is set.', 'Join the Futures', '8782ba8', '50% 25%') +
      sec('', '<div class="split split--top"><div>' + flag('Step 1') + '<h2>Find your age group</h2><p>Baseball ages for 2027 run from May 1 to April 30. Type a birthday and we will tell you the group.</p>' +
        '<div class="agefind"><div class="fld"><label for="bday">Player\'s birthday</label><input id="bday" type="date" min="2005-01-01" max="2021-12-31"></div><p class="agefind__out" id="ageOut" aria-live="polite">Pick a date to see the age group.</p></div>' +
        '<div class="tblw"><table class="tbl"><thead><tr><th>Age group</th><th>Born</th></tr></thead><tbody>' + D.tryoutAges.map(function (a) { return '<tr data-age="' + a[0] + '"><td><b>' + a[0] + '</b></td><td>' + a[1] + '</td></tr>'; }).join('') + '<tr><td><b>16U and 18U</b></td><td>High school Showcase teams. Talk to Carter Bleil, <a href="' + tel('712-870-8484') + '">712-870-8484</a></td></tr></tbody></table></div>' +
        '<p class="fine">Age groups are from the club\'s 2027 Baseball Tryouts page. The club has not posted 2027 tryout dates on its site yet. When it does, they show here and every family on the list gets a text.</p></div>' +
        '<form class="form form--card sample-form" id="tryForm">' + flag('Step 2') + '<h3>Tryout sign up</h3><div class="two">' + field('t_first', 'Player first name', 'text', 'required') + field('t_last', 'Player last name', 'text', 'required') + '</div><div class="two">' + select('t_age', 'Age group', D.tryoutAges.map(function (a) { return a[0]; }).concat(['16U Showcase', '18U Showcase', 'Legion'])) + field('t_pos', 'Positions', 'text', 'placeholder="SS, P"') + '</div>' + field('t_town', 'Hometown or school district', 'text', '') + '<div class="two">' + field('t_parent', 'Parent name', 'text', 'required') + field('t_phone', 'Parent mobile', 'tel', 'required') + '</div>' + field('t_email', 'Parent email', 'email', 'required') +
        '<label class="chk"><input type="checkbox" checked> <span>Text me when the tryout date is set</span></label><button class="btn btn--orange" type="submit">Sign up for tryouts</button>' + formNote() + '</form></div>') +
      sec('sec--sky', head('What to expect', 'How Futures teams work') + '<div class="cols3"><div><h3>Teams by coach</h3><p>Each team carries its head coach\'s name, like 12U Futures (Posey). Teams in the program share cages, coaches and resources.</p></div><div><h3>Winter work indoors</h3><p>Teams train at the Swing Lab cages and practice at the Expo Center on Sunday afternoons in January and February.</p></div><div><h3>Tournaments close to home</h3><p>Most weekends are in Sioux City, Omaha, Des Moines and Sioux Falls, with state tournaments in July.</p></div></div>') +
      sec('sec--navy', '<div class="split"><div>' + flag('Questions') + '<h2>Talk to a director</h2><p>Youth baseball: Robin Chute. High school baseball: Carter Bleil.</p></div><div class="row"><a class="btn btn--orange" href="' + sms(C.phone) + '">Text Robin ' + C.phone + '</a><a class="btn btn--ghost" href="' + tel('712-870-8484') + '">Call Carter 712-870-8484</a></div></div>');
  };

  P.register = function () {
    return hero('Register', 'For players who have been told they made a Futures team.', '2027 spring and summer') +
      sec('', '<div class="split split--top"><div>' + flag('How it works') + '<h2>Three steps, one phone</h2><ol class="steps"><li><b>Find your team.</b> Pick the team and coach you were selected to.</li><li><b>Fill in the player and parent details.</b> The same fields the club asks for today.</li><li><b>Sign the waiver and code of conduct.</b> Your coach sees you on the roster right away.</li></ol>' +
        '<p>Players are not eligible for practices, cage time or games until they are registered.</p><h3 class="h3">Paying for the season</h3><p>Team fees are set by age group and confirmed by your coach. The club posts one fee today: the 14U Showcase team is $550 per player for 4 tournaments. Money a player raises through the Jolly Time popcorn and Country Meats fundraisers goes straight to that player\'s fees.</p>' +
        '<p class="fine">This sample has no card fields. On the live site families pay by card or keep paying by check, Venmo or Cash App, the way the club takes payment today.</p></div>' +
        '<form class="form form--card sample-form" id="regForm"><h3>Player registration</h3>' + select('r_team', 'Futures team (coach) selected to', D.teams.filter(function (t) { return t.group !== 'Amateur'; }).map(function (t) { return t.name; })) + '<div class="two">' + field('r_name', 'Player full name', 'text', 'required') + field('r_bday', 'Birthday', 'date', 'required') + '</div><div class="two">' + field('r_grad', 'Graduation year', 'text', 'inputmode="numeric" maxlength="4" required') + field('r_town', 'Hometown', 'text', 'required') + '</div>' + field('r_dist', 'School district', 'text', 'required') + '<div class="two">' + field('r_parent', 'Parent name', 'text', 'required') + field('r_phone', 'Parent phone', 'tel', 'required') + '</div>' + field('r_email', 'Parent email', 'email', 'required') + '<div class="two">' + field('r_p2', 'Second parent (optional)', 'text', '') + field('r_p2p', 'Second parent phone', 'tel', '') + '</div>' +
        '<label class="chk"><input type="checkbox" required> <span>I have read and agree to the parental waiver and the Futures Code of Conduct.</span></label><div class="regfee" id="regFee" aria-live="polite"></div><button class="btn btn--orange" type="submit">Register my player</button>' + formNote() + '</form></div>') + tryCta();
  };

  P.coaches = function () {
    return hero('Coaches and trainers', 'The Futures partner with instructors who use the Swing Lab at a reduced price for Futures families.', 'Staff') +
      sec('', '<div class="staff">' + D.staff.map(staffCard).join('') + '</div>') +
      sec('sec--sky', head('Also on staff', 'Softball and leagues') + '<ul class="who who--dark">' + D.moreStaff.map(function (s) { return '<li><b>' + s.name + '</b><span>' + s.role + (s.phone ? ', <a href="' + tel(s.phone) + '">' + s.phone + '</a>' : '') + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--navy', '<div class="split"><div>' + flag('Lessons') + '<h2>Need help with hitting, pitching or catching?</h2><p>Reach out to a trainer to set up a time and price, then meet at the Swing Lab.</p></div><div class="row"><a class="btn btn--orange" href="swinglab.html#lessons">Lessons at the Swing Lab</a><a class="btn btn--ghost" href="swinglab.html#book">Book a cage</a></div></div>');
  };

  P.about = function () {
    return hero('About the Futures', 'One team in 2012. A program for all of Siouxland today.', 'Our story', '3313942', '50% 30%') +
      sec('', '<div class="split split--top"><div>' + flag('Mission') + '<h2>Quality athletes and good citizens</h2><p class="lead">' + C.mission + '</p>' + C.story.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div>' + '<div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/robin-family.webp" alt="Robin Chute with two Futures players" loading="lazy"></div><p class="cap">Founder Robin Chute.</p><a class="btn btn--navy" href="coaches.html#robin">Meet Robin and the staff</a></div></div>') +
      '<section class="facts"><div class="wrap facts__in">' + D.facts.map(function (f) { return '<div><b>' + f.n + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div></section>' +
      sec('sec--sky', head('Honors', 'State titles and big finishes') + '<ul class="honors honors--light">' + D.honors.map(function (h) { return '<li><b>' + h.year + '</b><div><h3>' + h.title + '</h3><p>' + h.who + '</p></div></li>'; }).join('') + '</ul><p><a class="lnk" href="results.html">Every team\'s results and rankings</a></p>') +
      sec('', '<div class="split split--top"><div>' + flag('Siouxperior leagues') + '<h2>High school fall and spring leagues</h2><p>' + D.siouxperior.about + '</p><ul class="ticks">' + D.siouxperior.points.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p>' + D.siouxperior.champs + '</p><p>League contact: Mark Martindale, <a href="' + tel('712-202-3878') + '">712-202-3878</a>.</p></div><div>' + bigpic('8d7a6ff', 'A Siouxperior league team lined up on the field', '4/3') + '<table class="tbl tbl--fee"><tbody>' + D.siouxperior.fees.map(function (f) { return '<tr><td>' + f[0] + '</td><td><b>' + f[1] + '</b></td></tr>'; }).join('') + '</tbody></table><p class="fine">Fees from the club\'s fall league registration form.</p></div></div>') +
      sec('sec--navy', head('Thank you', 'Our sponsors', 'On behalf of the Sioux City Futures, thank you to the sponsors who make the program possible.') + '<p class="spz"><span>Tournament series presented by</span><b>Scheels</b></p>' + D.sponsors.named.map(function (g) { return '<h3 class="h3 h3--on">' + g[0] + '</h3><ul class="chips chips--static chips--on">' + g[1].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>'; }).join('') + '<h3 class="h3 h3--on">2026/2027 Futures sponsors</h3><ul class="chips chips--static chips--on">' + D.sponsors.logos.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul><div class="row"><a class="btn btn--orange" href="contact.html?about=sponsor">Become a sponsor</a></div>', 'sponsors') + tryCta();
  };

  P.swinglab = function () {
    var L = D.lab, tr = D.staff.filter(function (s) { return s.spec; });
    return '<section class="labhero"><div class="labhero__img"><img src="img/photos/63a734c.webp" alt="Inside the Swing Lab batting cages"></div><div class="wrap labhero__in">' + flag('Batting cages') + '<h1>The Swing Lab</h1><p>Three turfed cages, batting machines and portable mounds. ' + money(L.rate) + ' an hour.</p><div class="row"><a class="btn btn--orange" href="#book">Book a cage</a><a class="btn btn--ghost" href="#lessons">Lessons</a></div></div></section>' +
      sec('', '<div class="split split--top"><div>' + flag('The facility') + '<h2>Built for Futures players. Open to book.</h2><p class="lead">' + L.about + '</p><div class="big3"><div><b>3</b><span>Turfed cages</span></div><div><b>' + money(L.rate) + '</b><span>Per cage, per hour</span></div><div><b>' + money(L.pack.price) + '</b><span>' + L.pack.n + ' rental pack</span></div></div><p>' + L.team + '</p></div><div class="labpix">' + pic('5f5045e', 'Swing Lab cages, wide view', '', '', '') + pic('e468d3c', 'Hitting lane with a tee and plate') + pic('5414cd2', 'Cage with a pitching screen') + pic('64b4207', 'Helmets, bats and gear on the rack') + pic('d5c373e', 'Futures banners on the cage wall') + '</div></div>') +

      sec('sec--navy', head('Book a cage', 'Pick a cage, a day and your hours', 'See the total before you pay. One hour is ' + money(L.rate) + '. The ' + L.pack.n + ' rental pack is ' + money(L.pack.price) + ' and lasts 12 months.') +
        '<form class="form sample-form bk" id="bookForm">' +
        '<div class="bk__step"><b>1</b><span>Cage</span></div><div class="seg" role="radiogroup" aria-label="Cage">' + L.cages.map(function (c, i) { return '<label><input type="radio" name="b_cage" value="' + c.name + '"' + (i === 0 ? ' checked' : '') + '><span>' + c.name + '</span></label>'; }).join('') + '</div>' +
        '<div class="bk__step"><b>2</b><span>Day</span></div><div class="fld"><label for="b_date">Date</label><input id="b_date" type="date" min="' + TODAY + '" value="2027-01-05"></div>' +
        '<div class="bk__step"><b>3</b><span>Hours ' + smp('Sample times') + '</span></div><div class="seg seg--multi" role="group" aria-label="Start times">' + L.slots.map(function (s) { return '<label><input type="checkbox" name="b_slot" value="' + s + '"><span>' + s + '</span></label>'; }).join('') + '</div>' +
        '<div class="bk__step"><b>4</b><span>How to pay</span></div><div class="seg seg--stack" role="radiogroup" aria-label="Payment plan"><label><input type="radio" name="b_plan" value="hour" checked><span><b>Pay by the hour</b><i>' + money(L.rate) + ' per cage hour</i></span></label><label><input type="radio" name="b_plan" value="pack"><span><b>' + L.pack.n + ' rental pack, ' + money(L.pack.price) + '</b><i>' + L.pack.note + '</i></span></label></div>' +
        '<div class="two">' + field('b_name', 'Your name', 'text', 'required') + field('b_phone', 'Mobile', 'tel', 'required') + '</div>' +
        '<div class="sum" aria-live="polite"><div id="bkList"><p>Tap an hour above to add it.</p></div><div class="sum__tot"><span>Total</span><b id="bkTot">$0</b></div></div><p class="err" id="bkErr" hidden>Pick at least one hour.</p><button class="btn btn--orange" type="submit">Reserve and pay</button>' + formNote() +
        '<p class="fine">The three cages, the ' + money(L.rate) + ' hourly rate and the ' + money(L.pack.price) + ' pack are from the club\'s Book Online and Plans pages. Open times here are sample times: the live site reads the real cage calendar so nobody double books.</p></form>', 'book') +

      sec('', head('Lessons', 'Train with a pro', 'Trainers set their own times and prices. Tap to call or text.') + '<div class="lessons">' + tr.map(function (s) { return '<div class="les"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + s.pos + '"></div><div><h3>' + s.name + '</h3><p class="stf__s">' + s.spec + '</p><p>' + s.points[1] + '</p><div class="row"><a class="btn btn--navy btn--sm" href="' + tel(s.phone) + '">' + s.phone + '</a><a class="btn btn--line btn--sm" href="coaches.html#' + s.id + '">Bio</a></div></div></div>'; }).join('') + '</div>', 'lessons') +

      sec('sec--sky', head('Hitting leagues', 'Compete all winter') + '<div class="cols2">' + D.leagues.map(function (l) { return '<div class="card"><h3>' + l.name + '</h3><p>' + l.text + '</p></div>'; }).join('') + '</div><form class="form form--card sample-form"><h3>Hold a spot in the next session</h3><div class="two">' + field('l_team', 'Team name', 'text', 'required') + select('l_div', 'Division', ['Youth baseball 12U', 'Youth baseball 14U', 'Youth softball', 'High school baseball', 'High school softball', 'Adult slow pitch']) + '</div><div class="two">' + field('l_name', 'Coach or captain', 'text', 'required') + field('l_phone', 'Mobile', 'tel', 'required') + '</div><button class="btn btn--orange" type="submit">Hold our spot</button>' + formNote() + '</form>', 'leagues') +

      sec('', '<div class="split"><div>' + flag('Find us') + '<h2>South Sioux City, Nebraska</h2><p>' + L.addrA + '.</p><p class="fine">The club\'s home page gives this address. Its booking page gives ' + L.addrB + '. Call Robin at <a href="' + tel(C.phone) + '">' + C.phone + '</a> before your first visit.</p></div><div>' + pic('410a34f', 'Champion banners on the Swing Lab wall', '', '4/3', '50% 35%') + '</div></div>');
  };

  P.tournaments = function () {
    var slow = D.slowpitch;
    function evBlock(e) {
      return '<article class="evb" id="' + e.id + '"><div class="evb__h">' + tile(e.a, e.b) + '<div><h3>' + e.name + '</h3><p>' + e.sub + ' &middot; ' + e.kind + '</p><p class="ev__m">' + (e.indoor ? D.venue.name : 'Outdoor fields in Sioux City, posted with the schedule') + '</p></div><img class="evb__art" src="img/gfx/' + e.art + '.webp" alt="" loading="lazy" width="300" height="180"></div>' +
        '<div class="tblw"><table class="tbl tbl--div"><thead><tr><th>Division</th><th>Fee</th><th>Teams</th><th>Left</th></tr></thead><tbody>' + e.divs.map(function (d) { var left = d[2] - d[3]; return '<tr' + (left <= 0 ? ' class="out"' : '') + '><td><b>' + d[0] + '</b></td><td>' + money(d[1]) + '</td><td>' + d[3] + ' of ' + d[2] + '</td><td>' + (left <= 0 ? 'Sold out' : left) + '</td></tr>'; }).join('') + '</tbody></table></div><a class="btn btn--navy btn--sm" href="#enter" data-pick="' + e.id + '">Enter this tournament</a></article>';
    }
    return hero('Tournaments', 'The Scheels tournament series: indoor in March and April, outdoor in June.', 'Hosted by the Futures', 'cb050cd', '50% 60%') +
      sec('', '<div class="split split--top"><div>' + flag('Scheels tournament series') + '<h2>Eleven weekends a year in Sioux City</h2><p class="lead">' + D.seriesAbout + '</p><p>USSSA director: Robin Chute, <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p></div><div class="pair">' + pic('485a6df', 'Seaboard Triumph Foods Expo Center', '', '4/3') + pic('d681383', 'Game day at a Futures outdoor tournament', '', '4/3') + '</div></div>') +
      sec('sec--sky', head('2027 baseball', 'Open for entry now', 'Fees, divisions and team counts are from each event\'s USSSA page on ' + READ + '.') + '<div class="evbs">' + D.events.map(evBlock).join('') + '</div>') +
      sec('sec--navy', head('Team entry', 'Enter in one minute', 'Pick the tournament and your division. The total updates as you go.') +
        '<form class="form sample-form bk" id="entForm"><div class="bk__step"><b>1</b><span>Tournament</span></div><div class="seg seg--stack" role="radiogroup" aria-label="Tournament">' + D.events.map(function (e, i) { return '<label><input type="radio" name="e_ev" value="' + e.id + '"' + (i === 2 ? ' checked' : '') + '><span><b>' + range(e.a, e.b) + ': ' + e.name + '</b><i>' + e.sub + '</i></span></label>'; }).join('') + '</div>' +
        '<div class="bk__step"><b>2</b><span>Division</span></div><div class="seg seg--multi" id="entDivs" role="group" aria-label="Division"></div>' +
        '<div class="bk__step"><b>3</b><span>Team and coach</span></div><div class="two">' + field('e_team', 'Team name', 'text', 'required') + field('e_usssa', 'USSSA team number (optional)', 'text', '') + '</div><div class="two">' + field('e_coach', 'Head coach', 'text', 'required') + field('e_phone', 'Coach mobile', 'tel', 'required') + '</div>' + field('e_email', 'Coach email', 'email', 'required') +
        '<div class="sum" aria-live="polite"><div id="entList"><p>Pick a division above.</p></div><div class="sum__tot"><span>Total</span><b id="entTot">$0</b></div></div><p class="err" id="entErr" hidden>Pick at least one division.</p><button class="btn btn--orange" type="submit">Enter and pay</button>' + formNote() + '<p class="fine">On the live site the director sees every entry in one list, sold out divisions close on their own and a waiting list opens.</p></form>', 'enter') +
      sec('', '<div class="split split--top"><div>' + flag('Indoor venue') + '<h2>' + D.venue.name + '</h2><p>' + D.venue.addr + '</p>' + pic('8d94fa1', 'Seaboard Triumph Foods Expo Center from the air', '', '2/1') + '</div><div>' + flag('Good to know') + '<h2>Indoor tournament questions</h2><div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></div></div>') +
      sec('sec--sky', head('Adult slow pitch', '2026/2027 indoor slow pitch series', D.slowAbout) + '<div class="slow">' + slow.map(function (e) { var done = e.a < TODAY; return '<div class="slw' + (done ? ' slw--done' : '') + '">' + tile(e.a, e.b) + '<div><h3>' + e.name + '</h3><ul>' + e.divs.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>' + (done ? '<span class="ev__s">Played</span>' : '<a class="lnk" href="contact.html?about=slowpitch">Ask about a spot</a>') + '</div></div>'; }).join('') + '</div><p class="fine">The club also runs indoor and outdoor fastpitch tournaments, Future Dreams and Future Legends. Their 2027 dates are not posted yet.</p>', 'slowpitch') +
      sec('', head('Track record', 'Recent Futures baseball tournaments', 'Every indoor baseball division sold out in March 2026.') + '<div class="tblw"><table class="tbl"><thead><tr><th>Tournament</th><th>Dates</th><th>Divisions</th><th>Teams</th><th>Fee</th></tr></thead><tbody>' + D.pastEvents.map(function (p) { return '<tr><td><b>' + p[0] + '</b></td><td>' + p[1] + '</td><td>' + p[2] + '</td><td>' + p[3] + '</td><td>' + p[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<h3 class="h3">Champions</h3><p>Tap to open the club\'s champion graphics.</p><div class="row">' + [['champs-14u-ritz', 'Futures 14U (Ritz), The Future Is Now 2026'], ['champs-13u-twillman', 'Futures 13U (Twillman), The Future Is Now 2026'], ['champs-14u-cliff', 'Futures 14U, Battle @ The Cliff'], ['champs-12u-mside', 'Futures 12U Navy, M\'side Mayhem']].map(function (c) { return '<a class="btn btn--line btn--sm" href="img/gfx/' + c[0] + '.webp" data-full="img/gfx/' + c[0] + '.webp">' + c[1] + '</a>'; }).join('') + '</div>') + tryCta();
  };

  P.photos = function () {
    var groups = [['', 'All'], ['youth', 'Youth'], ['hs', 'High school and Legion'], ['amateur', 'Amateur team'], ['venue', 'Fields'], ['lab', 'Swing Lab']];
    return hero('Photos', G.length + ' photos from the club\'s own site. Tap any photo to open it.', 'Futures family') +
      sec('', '<div class="chips" id="phChips" role="group" aria-label="Filter photos">' + groups.map(function (g, i) { return '<button aria-pressed="' + (i === 0) + '" data-k="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div><div class="mason" id="phGrid">' + G.map(function (g) { return '<div class="pic" data-k="' + g[3] + '" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="img/photos/' + g[0] + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + g[0] + '.webp" alt="Sioux City Futures photo" loading="lazy"></div>'; }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'What is happening around the program.', 'Sioux City Futures') +
      sec('', '<div class="news">' + D.news.map(function (n) { return '<article class="nw"><span class="nw__t">' + n.tag + '</span><h2>' + n.title + '</h2><p>' + n.text + '</p><a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a></article>'; }).join('') + '</div><p class="fine fine--box"><b>Where these come from.</b> Every item is taken from the club\'s site, its Facebook page or USSSA as of ' + READ + '. On the live site a director posts news from a phone in under a minute.</p>') + tryCta();
  };

  P.contact = function () {
    return hero('Contact', 'Call or text the right person the first time.', 'Sioux City Futures') +
      sec('', '<div class="ctgrid">' + D.contacts.map(function (c) { return '<div class="ct"><span>' + c.area + '</span><h3>' + c.name + '</h3><div class="row"><a class="btn btn--navy btn--sm" href="' + tel(c.phone) + '">Call ' + c.phone + '</a><a class="btn btn--line btn--sm" href="' + sms(c.phone) + '">Text</a></div></div>'; }).join('') + '</div>') +
      sec('sec--navy', '<div class="split split--top"><div>' + flag('Write to us') + '<h2>Send the club a note</h2><p>Email: <a href="mailto:' + C.email + '">' + C.email + '</a></p><p>Mail: ' + C.mailAddr + '</p><p>Swing Lab: ' + D.lab.addrA + '</p><p>Indoor tournaments: ' + D.venue.name + ', ' + D.venue.addr + '</p><p class="soc"><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></p></div>' +
        '<form class="form sample-form" id="ctForm">' + select('q_about', 'What is this about?', ['Tryouts', 'My player\'s team', 'Tournament entry', 'Swing Lab cage rental', 'Lessons', 'Slow pitch tournaments', 'Sponsoring the Futures', 'Something else']) + '<div class="two">' + field('q_name', 'Your name', 'text', 'required') + field('q_phone', 'Mobile', 'tel', '') + '</div>' + field('q_email', 'Email', 'email', 'required') + '<div class="fld"><label for="q_msg">Message</label><textarea id="q_msg" rows="4" required></textarea></div><button class="btn btn--orange" type="submit">Send</button>' + formNote() + '</form></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><img alt=""><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>' +
    '<div class="toast" id="toast" role="status" hidden></div>';

  /* the big logo tucks into the bar once the page scrolls */
  var hdEl = document.querySelector('.hd'), onScroll = function () { hdEl.classList.toggle('hd--small', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('noscroll', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; });

  /* sample forms: friendly confirmation, nothing is sent */
  var toast = document.getElementById('toast'), tt;
  function say(msg) { toast.textContent = msg; toast.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toast.hidden = true; }, 6000); }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.id === 'bookForm' && !f.querySelector('[name=b_slot]:checked') && f.querySelector('[name=b_plan]:checked').value === 'hour') { document.getElementById('bkErr').hidden = false; return; }
      if (f.id === 'entForm' && !f.querySelector('[name=e_div]:checked')) { document.getElementById('entErr').hidden = false; return; }
      var ok = f.querySelector('.form__ok'); if (!ok) { ok = document.createElement('p'); ok.className = 'form__ok'; f.appendChild(ok); }
      ok.textContent = 'Thanks. This is a sample site, so nothing was sent or charged.'; say('Sample site: nothing was sent.');
    });
  });

  /* chips: filter anything with data-k */
  function chips(id, items, none, extra) {
    var box = document.getElementById(id); if (!box) return function () { };
    var k = '';
    function apply() {
      var n = 0;
      Array.prototype.forEach.call(document.querySelectorAll(items), function (el) { var show = (!k || (' ' + el.getAttribute('data-k') + ' ').indexOf(' ' + k + ' ') > -1) && (!extra || extra(el)); el.hidden = !show; if (show) n++; });
      Array.prototype.forEach.call(document.querySelectorAll('.mon'), function (m) { m.hidden = !m.querySelector('.sr:not([hidden])'); });
      if (none) document.getElementById(none).hidden = n > 0;
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; k = b.getAttribute('data-k'); Array.prototype.forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    return function (v) { if (v != null) { k = v; Array.prototype.forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-k') === v); }); } apply(); };
  }
  var sc = chips('schedChips', '.sr', 'schedNone'); if (qs('t') && page === 'schedule' && team(qs('t')) && team(qs('t')).usssa) sc(qs('t'));
  chips('phChips', '#phGrid .pic');
  var pq = document.getElementById('pq');
  var pc = chips('pChips', '#pGrid .pl', 'pNone', function (el) { return !pq || !pq.value.trim() || el.getAttribute('data-q').indexOf(pq.value.trim().toLowerCase()) > -1; });
  if (pq) pq.addEventListener('input', function () { pc(); });

  /* tryouts: birthday to age group (the club's own May 1 cutoffs) */
  var bd = document.getElementById('bday');
  if (bd) {
    bd.addEventListener('input', function () {
      var out = document.getElementById('ageOut'), v = bd.value, hit = '';
      Array.prototype.forEach.call(document.querySelectorAll('[data-age]'), function (r) { r.classList.remove('hit'); });
      if (!v) { out.textContent = 'Pick a date to see the age group.'; return; }
      D.tryoutAges.forEach(function (a) { var yr = 2027 - parseInt(a[0], 10); if (v >= (yr - 1) + '-05-01' && v <= yr + '-04-30') hit = a[0]; });
      if (hit) { out.innerHTML = 'That is <b>' + hit + '</b> for the 2027 season.'; var row = document.querySelector('[data-age="' + hit + '"]'); if (row) row.classList.add('hit'); var sel = document.getElementById('t_age'); Array.prototype.forEach.call(sel.options, function (o, i) { if (o.text === hit) sel.selectedIndex = i; }); }
      else if (v < '2012-05-01') out.innerHTML = 'That is high school age: <b>16U or 18U Showcase</b>. Carter Bleil runs those teams.';
      else out.innerHTML = 'Younger than 8U. Text Robin and ask about the youngest team.';
    });
    var qt = team(qs('t')), sel0 = document.getElementById('t_age');
    if (qt && sel0) Array.prototype.forEach.call(sel0.options, function (o, i) { if (o.text === qt.age || o.text.indexOf(qt.age + ' ') === 0 || (qt.id === 'legion' && o.text === 'Legion')) sel0.selectedIndex = i; });
  }

  /* register: show the one fee the club posts */
  var rt = document.getElementById('r_team');
  if (rt) { var rf = function () { document.getElementById('regFee').innerHTML = rt.value === '14U Showcase' ? '<b>$550</b> per player, 4 tournaments. Due after your coach confirms your spot.' : 'Season fee for <b>' + esc(rt.value) + '</b>: confirmed by your coach. Fundraiser credit is applied first.'; }; rt.addEventListener('change', rf); rf(); }

  /* swing lab booking: running total */
  var bf = document.getElementById('bookForm');
  if (bf) {
    var bk = function () {
      var slots = Array.prototype.map.call(bf.querySelectorAll('[name=b_slot]:checked'), function (x) { return x.value; }), plan = bf.querySelector('[name=b_plan]:checked').value, cage = bf.querySelector('[name=b_cage]:checked').value, d = document.getElementById('b_date').value;
      var when = d ? range(d, d) : 'your day', html = '', tot = 0;
      if (plan === 'pack') { html = '<p><b>' + D.lab.pack.n + ' rental pack</b><span>' + money(D.lab.pack.price) + '</span></p>' + (slots.length ? '<p>' + cage + ', ' + when + ': ' + slots.join(', ') + '<span>' + slots.length + ' of ' + D.lab.pack.n + ' used</span></p>' : ''); tot = D.lab.pack.price; }
      else { html = slots.length ? slots.map(function (s) { return '<p>' + cage + ', ' + when + ', ' + s + '<span>' + money(D.lab.rate) + '</span></p>'; }).join('') : '<p>Tap an hour above to add it.</p>'; tot = slots.length * D.lab.rate; }
      document.getElementById('bkList').innerHTML = html; document.getElementById('bkTot').textContent = money(tot); if (slots.length || plan === 'pack') document.getElementById('bkErr').hidden = true;
    };
    bf.addEventListener('change', bk); bf.addEventListener('input', bk); bk();
  }

  /* tournament entry: divisions follow the chosen event, running total */
  var ef = document.getElementById('entForm');
  if (ef) {
    var box = document.getElementById('entDivs');
    var drawDivs = function () {
      var e = D.events.filter(function (x) { return x.id === ef.querySelector('[name=e_ev]:checked').value; })[0];
      box.innerHTML = e.divs.map(function (d, i) { var full = d[3] >= d[2]; return '<label' + (full ? ' class="off"' : '') + '><input type="checkbox" name="e_div" value="' + i + '"' + (full ? ' disabled' : '') + '><span>' + d[0] + '<small>' + (full ? 'Sold out' : money(d[1])) + '</small></span></label>'; }).join('');
      tot();
    };
    var tot = function () {
      var e = D.events.filter(function (x) { return x.id === ef.querySelector('[name=e_ev]:checked').value; })[0], picks = Array.prototype.map.call(ef.querySelectorAll('[name=e_div]:checked'), function (x) { return e.divs[+x.value]; }), sum = 0;
      document.getElementById('entList').innerHTML = picks.length ? picks.map(function (d) { sum += d[1]; return '<p>' + e.name + ', ' + d[0] + '<span>' + money(d[1]) + '</span></p>'; }).join('') : '<p>Pick a division above.</p>';
      document.getElementById('entTot').textContent = money(sum); if (picks.length) document.getElementById('entErr').hidden = true;
    };
    ef.addEventListener('change', function (e) { if (e.target.name === 'e_ev') drawDivs(); else tot(); });
    drawDivs();
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (!b) return; var r = ef.querySelector('[name=e_ev][value="' + b.getAttribute('data-pick') + '"]'); if (r) { r.checked = true; drawDivs(); } });
  }

  /* contact: preselect the topic */
  var qa = document.getElementById('q_about'), ab = qs('about');
  if (qa && ab) qa.selectedIndex = ab === 'sponsor' ? 6 : ab === 'slowpitch' ? 5 : 0;

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.filter.call(document.querySelectorAll('[data-full]'), function (x) { return !x.hidden; }).map(function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(Math.max(0, set.indexOf(el.getAttribute('data-full')))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); return; }
    if (e.target.closest('.lb__p')) return show(at - 1);
    if (e.target.closest('.lb__n')) return show(at + 1);
    if (e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement);
  });

  /* copy link */
  var cp = document.getElementById('copy');
  if (cp) cp.addEventListener('click', function () { var done = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done(); });

  /* jump to #hash after the page is drawn */
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
