/* Wildcats Fastpitch sample site. Plain JS, no build step.
   data.js and roster.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.WCF, G = window.WCF_GEN, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var NOTE = 'Sample site built for Wildcats Fastpitch by Main Line Web Design. Not the club\'s official site.';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function initials(n) { return n.replace(/\(.*?\)/g, '').trim().split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function first(n) { return n.split(' ')[0]; }
  function stitch() { return '<div class="stitch" aria-hidden="true"></div>'; }
  function kicker(t) { return '<p class="kick"><i aria-hidden="true"></i>' + t + '</p>'; }
  function ph(id) { var s = G.photos[id]; return { src: 'img/photos/' + id + '.webp', w: s[0], h: s[1] }; }
  /* Picture box: holds its shape, image fills it absolutely. pos = object-position. */
  function pic(src, ratio, alt, opt) {
    opt = opt || {};
    return '<div class="pic ' + (opt.cls || '') + '" style="aspect-ratio:' + ratio + '"' + (opt.full ? ' data-full="' + opt.full + '" data-cap="' + esc(opt.cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '"' + (opt.eager ? '' : ' loading="lazy"') + (opt.pos ? ' style="object-position:' + opt.pos + '"' : '') + '></div>';
  }
  function face(dir, slug, name, has) {
    return '<div class="face">' + (has ? '<img src="img/' + dir + '/' + slug + '.webp" alt="' + esc(name) + '" loading="lazy" width="400" height="500">' : '<span class="face__mono" aria-hidden="true">' + initials(name) + '</span>') + '</div>';
  }
  function logoTile(r) { return '<div class="pic res__none" style="aspect-ratio:' + r + '"><img src="img/logo-w.png" alt="" loading="lazy"></div>'; }
  function team(id) { return G.teams.filter(function (t) { return t.id === id; })[0]; }
  function staff(slug) { return G.staff.filter(function (s) { return s.s === slug; })[0]; }
  function hsPlayers() { var a = []; G.teams.forEach(function (t) { if (t.hs) t.roster.forEach(function (r) { a.push({ r: r, t: t }); }); }); return a; }
  function findPlayer(slug) { var f = null; G.teams.forEach(function (t) { if (t.hs) t.roster.forEach(function (r) { if (r.s === slug) f = { r: r, t: t }; }); }); return f; }
  function commits() { return hsPlayers().filter(function (x) { return x.r.com; }); }
  function headCoach(t) { var h = t.coaches.filter(function (c) { return /head/i.test(c[1]); }).map(function (c) { return staff(c[0]).n; }); return h.join(' and '); }
  function posGroups(p) {
    var g = {}; (p || '').toUpperCase().split('/').forEach(function (k) {
      if (/^(P|RHP|LHP|PITCHER)$/.test(k)) g.P = 1; else if (k === 'C') g.C = 1; else if (/^(1B|2B|3B|SS|MI|CI|INF|IF)$/.test(k)) g.IF = 1; else if (/^(OF|CF|LF|RF)$/.test(k)) g.OF = 1; else if (/^UT/.test(k)) g.UT = 1;
    }); return g;
  }
  var totalPlayers = G.teams.reduce(function (n, t) { return n + t.roster.length; }, 0);

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['camps.html', 'Camp']];
  var MORE = [['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Wildcats Fastpitch home"><img src="img/logo.png" alt="Wildcats Fastpitch" width="1000" height="440"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<a href="about.html"' + (cur === 'about.html' ? ' aria-current="page"' : '') + '>About</a></nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span class="hd__bars" aria-hidden="true"><i></i><i></i><i></i></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--red" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + (n[1] === 'Camp' ? 'Winter camp' : n[1]) + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '<a href="' + C.shop + '" target="_blank" rel="noopener">Shop</a></div>' +
      '<p class="sheet__call">Call or text Coach Weil <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft">' + stitch() + '<div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo.png" alt="Wildcats Fastpitch" width="1000" height="440" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.shop + '" target="_blank" rel="noopener">Shop</a></nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> <span>|</span> <a href="mailto:' + C.email + '">' + C.email + '</a> <span>|</span> ' + C.place + '</p>' +
      '<p class="ft__note">' + NOTE + '</p></div></footer>';
  }
  function phead(title, sub, crumb, photoId, pos) {
    return '<section class="ph' + (photoId ? ' ph--pic' : '') + '"><div class="wrap ph__in"><div class="ph__t">' + kicker(crumb || 'Wildcats Fastpitch') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' +
      (photoId ? pic(ph(photoId).src, '16/10', '', { cls: 'ph__pic', eager: 1, pos: pos || '50% 30%' }) : '') + '</div></section>' + stitch();
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function h2(k, t, p, link) { return '<div class="h2">' + (k ? kicker(k) : '') + '<h2>' + t + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld fld--wide"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="3"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, body) { return '<div class="done" role="status"><b>' + title + '</b><p>' + body + '</p><p class="done__s">This is a sample site. Nothing was sent to the club.</p></div>'; }

  function teamCard(t) {
    var hc = headCoach(t);
    return '<a class="tcard" href="team.html?t=' + t.id + '">' +
      (t.photo ? pic('img/teams/' + t.photo[0] + '.webp', '3/2', 'Wildcats ' + t.name + ' team photo', { pos: '50% 40%' }) : '<div class="pic tcard__none" style="aspect-ratio:3/2"><img class="tcard__w" src="img/logo-w.png" alt="" loading="lazy"></div>') +
      '<div class="tcard__b"><span class="tcard__d">' + t.div + '</span><h3>' + esc(t.name) + '</h3><p>' + (hc ? esc(hc) : 'Coaches to be posted') + '</p><span class="tcard__n">' + (t.roster.length ? t.roster.length + ' players' : 'Roster coming') + '</span></div></a>';
  }
  function commitCard(x) {
    var r = x.r;
    return '<a class="cc" href="player.html?p=' + r.s + '">' + face('players', r.s, r.n, r.ph) + '<div class="cc__b"><b>' + esc(r.n) + '</b><span>' + esc(r.com) + '</span><i>Class of ' + r.c + ' &middot; ' + esc(r.pos) + '</i></div></a>';
  }
  function alumCard(a) {
    return '<div class="cc">' + face('alumni', a.s, a.n, a.ph) + '<div class="cc__b"><b>' + esc(a.n) + '</b><span>' + esc(a.col) + '</span><i>Class of ' + a.yr + (a.lv ? ' &middot; ' + esc(a.lv) : '') + '</i></div></div>';
  }
  function staffMini(slug, role) {
    var s = staff(slug);
    return '<a class="sm" href="coaches.html#' + slug + '">' + face('coaches', slug, s.n, s.ph) + '<div><b>' + esc(s.n) + '</b><span>' + esc(role) + '</span></div></a>';
  }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + kicker('Join the Wildcats') + '<h2>Want to play for the Wildcats?</h2><p>Summer tryouts are complete, but teams add players during the year. Fill in the tryout form or text Coach Weil.</p></div><div class="cta__btns"><a class="btn btn--white" href="tryouts.html">Tryout form</a><a class="btn btn--ghost" href="' + sms(C.phone) + '">Text ' + C.phone + '</a></div></div></section>';
  }
  function campStrip() {
    var c = D.camp;
    return '<a class="camp" href="camps.html"><div class="wrap camp__in"><div class="camp__date"><span>Dec</span><b>27</b><i>and 28</i></div><div class="camp__t"><b>' + c.name + '</b><span>' + c.ages + ' &middot; ' + C.field + ' &middot; $' + c.price + ' for both days</span></div><span class="camp__go">Sign up</span></div></a>';
  }

  var P = {};

  P.home = function () {
    var cm = commits(), hero = ph('highfive');
    var byDiv = D.divisions.map(function (d) { return { d: d, ts: G.teams.filter(function (t) { return t.div === d.id; }) }; });
    return '<section class="hero"><div class="hero__pic">' + pic(hero.src, '16/11', 'Wildcats players trade high fives in the infield', { eager: 1, pos: '50% 35%' }) + '</div>' +
      '<div class="hero__panel"><div class="wrap hero__in">' +
      '<p class="hero__where">Girls travel softball &middot; ' + C.place + '</p>' +
      '<h1><span>A college prep</span> softball program</h1>' +
      '<p class="hero__sub">' + G.teams.length + ' teams from 10U to 18U, led by Orange County Softball Hall of Fame coach Rob Weil.</p>' +
      '<div class="hero__btns"><a class="btn btn--red" href="tryouts.html">Try out</a><a class="btn btn--ghost" href="teams.html">See the teams</a></div>' +
      '</div></div></section>' +
      campStrip() +

      '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>' + G.teams.length + '</b><span>teams, 10U to 18U</span></div>' +
      '<div><b>' + totalPlayers + '</b><span>players on posted rosters</span></div>' +
      '<div><b>' + G.alumni.length + '</b><span>alumni placed in college</span></div>' +
      '<div><b>' + cm.length + '</b><span>current players committed</span></div>' +
      '</div></section>' +

      sec('', h2('2026 to 2027', 'Every team, every roster', 'Tap a team for its coaches, its photo and the full roster.', ['teams.html', 'All ' + G.teams.length + ' teams']) +
        '<div class="divs">' + byDiv.map(function (x) {
          return '<div class="divrow"><div class="divrow__h"><b>' + x.d.id + '</b><span>' + x.ts.length + (x.ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="divrow__l">' + x.ts.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name.replace(' ' + x.d.id, '')) + '</a>'; }).join('') + '</div></div>';
        }).join('') + '</div>' +
        '<div class="ribbon" tabindex="0" aria-label="Team photos, swipe sideways">' + G.teams.filter(function (t) { return t.photo; }).slice(0, 6).map(teamCard).join('') + '</div>') +

      sec('sec--navy', h2('Committed', 'Where current Wildcats are headed', cm.length + ' players on this year\'s 18U rosters have made their college choice.', ['commits.html', 'All commits and ' + G.alumni.length + ' alumni']) +
        '<div class="ribbon ribbon--cc" tabindex="0" aria-label="Committed players, swipe sideways">' + cm.map(commitCard).join('') + '</div>') +

      sec('', '<div class="split"><div>' + kicker('For college coaches') + '<h2>Find a Wildcat in two taps</h2><p>A players board for the 16U and 18U teams, sorted by class and position. Each player has a page with her photo, position, school and the testing numbers the club has posted.</p><div class="row"><a class="btn btn--navy" href="players.html">Open the players board</a><a class="btn btn--line" href="player.html">Sample player page</a></div></div>' +
        '<div class="split__pic">' + pic(ph('runner').src, '4/3', 'A Wildcats runner heads for first base', { pos: '60% 25%' }) + '</div></div>') +

      sec('sec--chalk', '<div class="weil"><div class="weil__p">' + face('coaches', 'rob-weil', 'Rob Weil', 1) + '</div><div class="weil__t">' + kicker('Head of the organization') + '<h2>Coach Rob Weil</h2><p>' + D.weil.intro + '</p>' +
        '<ul class="nums">' + D.weil.numbers.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul>' +
        '<a class="lnk" href="coaches.html">Full resume and all ' + G.staff.length + ' coaches</a></div></div>') +

      sec('', h2('Alumni', 'Wildcats playing in college', 'Stanford, Washington, Tennessee, Iowa, Cornell, San Diego State, Boise State, UC Santa Barbara and more.', ['commits.html#alumni', 'See all ' + G.alumni.length]) +
        '<div class="ribbon ribbon--cc" tabindex="0" aria-label="Alumni, swipe sideways">' + G.alumni.filter(function (a) { return a.ph; }).slice(0, 10).map(alumCard).join('') + '</div>') +

      sec('sec--chalk', h2('Photos', 'From the field', '', ['photos.html', 'All photos']) +
        '<div class="mosaic">' + [['line', '4/3', '50% 30%'], ['walk', '4/3', '50% 30%'], ['catcher', '4/3', '60% 50%'], ['dust', '4/3', '60% 40%']].map(function (g) { var p = ph(g[0]); return pic(p.src, g[1], '', { full: p.src, pos: g[2] }); }).join('') + '</div>') +
      tryCta();
  };

  P.teams = function () {
    return phead('Teams', G.teams.length + ' Wildcats teams from 10U to 18U. Every team has its own page with coaches and roster, open to everyone.', '2026 to 2027 season') +
      D.divisions.map(function (d, i) {
        var ts = G.teams.filter(function (t) { return t.div === d.id; });
        return sec(i % 2 ? 'sec--chalk' : '', '<div class="h2 h2--row"><h2>' + d.id + '</h2><p>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + (d.note ? ' &middot; ' + d.note : '') + '</p></div><div class="tgrid">' + ts.map(teamCard).join('') + '</div>', d.id);
      }).join('') + tryCta();
  };

  P.team = function () {
    var t = team(qs('t')) || G.teams[0];
    document.title = 'Wildcats ' + t.name + ' | Wildcats Fastpitch';
    var hc = headCoach(t), cm = t.roster.filter(function (r) { return r.com; });
    var hasPos = t.roster.some(function (r) { return r.pos; }), hasCl = t.roster.some(function (r) { return r.c; });
    var rows = t.roster.map(function (r) {
      var nm = t.hs ? '<a href="player.html?p=' + r.s + '">' + esc(r.n) + '</a>' : esc(r.n);
      return '<tr><td class="num">' + esc(r.no) + '</td><td class="nm">' + (t.hs ? '<span class="thumb">' + (r.ph ? '<img src="img/players/' + r.s + '.webp" alt="" loading="lazy">' : '<i>' + initials(r.n) + '</i>') + '</span>' : '') + '<span>' + nm + (r.com ? '<em>' + esc(r.com) + '</em>' : '') + '</span></td>' + (hasPos ? '<td>' + esc(r.pos || '') + '</td>' : '') + (hasCl ? '<td>' + esc(r.c || '') + '</td>' : '') + (t.hs ? '<td class="bt">' + esc((r.b || '') + (r.t ? '/' + r.t : '')) + '</td>' : '') + '</tr>';
    }).join('');
    var sib = G.teams.filter(function (x) { return x.div === t.div && x.id !== t.id; });
    return '<section class="th"><div class="wrap th__in"><div class="th__t">' + kicker('<a href="teams.html">Teams</a> / ' + t.div) + '<h1>Wildcats ' + esc(t.name) + '</h1>' +
      '<ul class="th__facts">' + (hc ? '<li><span>Head coach</span><b>' + esc(hc) + '</b></li>' : '') + '<li><span>Roster</span><b>' + (t.roster.length ? t.roster.length + ' players' : 'Coming soon') + '</b></li>' + (cm.length ? '<li><span>Committed</span><b>' + cm.length + '</b></li>' : '') + '<li><span>Home</span><b>' + C.field + '</b></li></ul></div>' +
      (t.photo ? pic('img/teams/' + t.photo[0] + '.webp', t.photo[1] + '/' + t.photo[2], 'Wildcats ' + t.name + ' team photo', { cls: 'th__pic', eager: 1, full: 'img/teams/' + t.photo[0] + '.webp', cap: 'Wildcats ' + t.name }) : '') +
      '</div></section>' + stitch() +
      (t.coaches.length ? sec('', h2('', 'Coaches') + '<div class="smgrid">' + t.coaches.map(function (c) { return staffMini(c[0], c[1]); }).join('') + '</div>') : '') +
      sec('sec--chalk', h2('', 'Roster', t.roster.length ? (t.hs ? 'Tap a player for her recruiting page.' : 'Names and numbers as the club posts them.') : '') +
        (t.roster.length ? '<div class="tbl"><table class="ros' + (t.hs ? ' ros--hs' : '') + '"><thead><tr><th>#</th><th>Player</th>' + (hasPos ? '<th>Pos</th>' : '') + (hasCl ? '<th>Class</th>' : '') + (t.hs ? '<th class="bt">B/T</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div>'
          : '<div class="empty"><img src="img/logo-w.png" alt="" width="197" height="137"><p>The club has not posted this team\'s coaches or roster yet. This page is set up and ready for them: add a team photo, coaches and players from the phone in a few minutes.</p></div>')) +
      (sib.length ? sec('', h2('', 'More ' + t.div + ' teams') + '<div class="tgrid">' + sib.map(teamCard).join('') + '</div>') : '') + tryCta();
  };

  P.players = function () {
    var all = hsPlayers().sort(function (a, b) { return a.r.n.localeCompare(b.r.n); });
    var years = {}; all.forEach(function (x) { if (x.r.c) years[x.r.c] = 1; });
    function chip(g, v, l, on) { return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-g="' + g + '" data-v="' + v + '">' + l + '</button>'; }
    return phead('Players', all.length + ' players on the 16U and 18U rosters. Filter by class, position or team.', 'For college coaches') +
      sec('', '<div class="board"><div class="board__f">' +
        '<div class="fld fld--search"><label for="q">Search by name</label><input id="q" type="search" placeholder="Player name" autocomplete="off"></div>' +
        '<div class="chips" role="group" aria-label="Class">' + chip('c', '', 'All classes', 1) + Object.keys(years).sort().map(function (y) { return chip('c', y, y); }).join('') + '</div>' +
        '<div class="chips" role="group" aria-label="Position">' + chip('p', '', 'All positions', 1) + [['P', 'Pitchers'], ['C', 'Catchers'], ['IF', 'Infield'], ['OF', 'Outfield'], ['UT', 'Utility']].map(function (p) { return chip('p', p[0], p[1]); }).join('') + '</div>' +
        '<div class="chips" role="group" aria-label="Team">' + chip('t', '', 'All teams', 1) + G.teams.filter(function (t) { return t.hs; }).map(function (t) { return chip('t', t.id, t.name); }).join('') + chip('k', '1', 'Committed') + '</div>' +
        '</div><p class="board__n" id="boardN" aria-live="polite"></p><div class="plist" id="plist">' +
        all.map(function (x) {
          var r = x.r, g = Object.keys(posGroups(r.pos)).join(' ');
          return '<a class="prow" href="player.html?p=' + r.s + '" data-n="' + esc(r.n.toLowerCase()) + '" data-c="' + r.c + '" data-p="' + g + '" data-t="' + x.t.id + '" data-k="' + (r.com ? 1 : '') + '">' + face('players', r.s, r.n, r.ph) + '<div class="prow__b"><b>' + esc(r.n) + '</b><span>' + esc(r.pos || 'Position to be posted') + (r.c ? ' &middot; ' + r.c : '') + '</span><i>' + esc(x.t.name) + (r.com ? ' &middot; <u>' + esc(r.com) + '</u>' : '') + '</i></div><span class="prow__no">' + esc(r.no) + '</span></a>';
        }).join('') + '</div></div>');
  };

  function metricTable(m) {
    return '<table class="met"><tbody>' + m.map(function (r) { var k = r[0].split(' - '); return '<tr><th><span>' + esc(k[0]) + '</span>' + esc(k.slice(1).join(' ')) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  P.player = function () {
    var f = findPlayer(qs('p')), sample = !f, r, t;
    if (sample) { r = D.samplePlayer; t = team(r.team); } else { r = f.r; t = f.t; }
    document.title = r.n + ' | Wildcats Fastpitch';
    var hc = headCoach(t);
    var facts = [['Position', r.pos || 'To be posted'], ['Bats / Throws', (r.b || '?') + ' / ' + (r.t || '?')], ['Class', r.c || 'To be posted'], ['Team', '<a href="team.html?t=' + t.id + '">Wildcats ' + esc(t.name) + '</a>']];
    if (r.sch) facts.push(['High school', esc(r.sch)]);
    if (r.com) facts.push(['Committed', '<b class="tagc">' + esc(r.com) + '</b>']);
    return '<section class="pp"><div class="wrap pp__in"><div class="pp__ph">' + (sample ? '<div class="face"><span class="face__mono" aria-hidden="true">SP</span></div>' : face('players', r.s, r.n, r.ph)) + '</div>' +
      '<div class="pp__t">' + kicker('<a href="players.html">Players</a> / Class of ' + (r.c || '')) + (sample ? smp('Sample player. Made up to show the page.') : '') +
      '<h1><span class="pp__no">#' + esc(r.no) + '</span>' + esc(r.n) + '</h1>' +
      (r.com ? '<p class="pp__com">Committed to ' + esc(r.com) + '</p>' : '') +
      '<dl class="pp__facts">' + facts.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="row"><a class="btn btn--red" href="mailto:' + C.email + '?subject=' + encodeURIComponent('Wildcats player: ' + r.n) + '">Email the club about ' + (sample ? 'this player' : esc(first(r.n))) + '</a><button class="btn btn--ghost" type="button" id="shareBtn">Copy page link</button></div>' +
      '</div></div></section>' + stitch() +
      sec('', '<div class="pp__cols"><div>' + h2('', 'Testing numbers', r.m ? (sample ? 'Sample numbers.' : 'Posted by the club' + (r.md ? ', tested ' + esc(r.md) : '') + '.') : '') +
        (r.m ? metricTable(r.m) : '<p class="quiet">The club has not posted testing numbers for ' + esc(first(r.n)) + ' yet. When it does, they show here.</p>') + '</div>' +
        '<div>' + h2('', 'Recruiting contact') + '<div class="box"><p><b>' + esc(hc || 'Wildcats coaching staff') + '</b><br>' + (hc ? 'Head coach, Wildcats ' + esc(t.name) : '') + '</p><p>College coaches can reach the club through Coach Rob Weil:<br><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
        (sample ? h2('', 'Video and schedule') + '<div class="box box--dash"><p>' + smp() + ' A full page can also hold a skills video link, a transcript request button and where she plays next, each filled in by the player or her coach from a phone.</p></div>' : '') +
        '<p class="quiet">Player details come from the club\'s own roster pages. Nothing here is a player\'s personal contact information.</p></div></div>') +
      sec('sec--chalk', h2('', 'Teammates on ' + esc(t.name), '', ['team.html?t=' + t.id, 'Full roster']) + '<div class="ribbon ribbon--cc" tabindex="0" aria-label="Teammates, swipe sideways">' + t.roster.filter(function (x) { return x.s !== r.s; }).slice(0, 10).map(function (x) { return '<a class="cc" href="player.html?p=' + x.s + '">' + face('players', x.s, x.n, x.ph) + '<div class="cc__b"><b>' + esc(x.n) + '</b><span>' + esc(x.pos || '') + '</span><i>Class of ' + x.c + '</i></div></a>'; }).join('') + '</div>');
  };

  P.commits = function () {
    var cm = commits(), yrs = []; G.alumni.forEach(function (a) { if (yrs.indexOf(a.yr) < 0) yrs.push(a.yr); });
    return phead('Commits and alumni', cm.length + ' current Wildcats are committed and ' + G.alumni.length + ' alumni from the classes of ' + yrs[yrs.length - 1] + ' to ' + yrs[0] + ' went on to college programs.', 'College placement') +
      sec('sec--navy', h2('Committed', 'Current players', 'Tap a player for her recruiting page.') + '<div class="ccgrid">' + cm.map(commitCard).join('') + '</div>') +
      '<div id="alumni"></div>' +
      yrs.map(function (y, i) {
        var as = G.alumni.filter(function (a) { return a.yr === y; });
        return sec(i % 2 ? 'sec--chalk' : '', '<div class="h2 h2--row"><h2>Class of ' + y + '</h2><p>' + as.length + ' alumni</p></div><div class="ccgrid">' + as.map(alumCard).join('') + '</div>');
      }).join('') +
      sec('', '<p class="quiet">Names, colleges and photos are from the club\'s own alumni page. Where the club has no photo, the card shows initials.</p>') + tryCta();
  };

  P.schedule = function () {
    return phead('Schedule and results', 'Titles and top finishes the club has posted, and what is coming up.', 'Wildcats Fastpitch') +
      sec('', h2('Results', 'Highlights', 'Results shown are highlights the club has posted, not a full record.') +
        '<div class="res">' + D.results.map(function (r) {
          return '<div class="res__i">' + (r.photo && r.photo !== 'mikesmith' ? pic(ph(r.photo).src, '4/3', r.team + ', ' + r.what, { full: ph(r.photo).src, pos: '50% 42%' }) : logoTile('4/3')) +
            '<div class="res__b"><span class="res__pl">' + r.place + '</span><h3>' + esc(r.what) + '</h3><p>Wildcats ' + esc(r.team) + '</p><i>' + (r.date ? r.date + ' &middot; ' : '') + r.src + '</i>' + (r.news ? '<a class="lnk" href="news.html?a=' + r.news + '">Read the post</a>' : '') + '</div></div>';
        }).join('') + '</div>') +
      sec('sec--chalk', h2('Next up', 'On the calendar') +
        '<a class="ev ev--real" href="camps.html"><div class="ev__d"><span>Dec</span><b>27</b></div><div class="ev__b"><b>' + D.camp.name + '</b><span>December 27 and 28 &middot; ' + C.field + ' &middot; ' + D.camp.ages + '</span></div><span class="ev__go">Sign up</span></a>' +
        D.schedule.map(function (e) {
          var d = dt(e.date), d2 = dt(e.end);
          return '<div class="ev"><div class="ev__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div><div class="ev__b"><b>' + esc(e.name) + ' ' + smp() + '</b><span>' + MON[d.getMonth()] + ' ' + d.getDate() + ' to ' + (d2.getMonth() !== d.getMonth() ? MON[d2.getMonth()] + ' ' : '') + d2.getDate() + ' &middot; ' + esc(e.where) + ' &middot; ' + esc(e.who) + '</span></div></div>';
        }).join('') +
        '<p class="quiet">The club does not post a tournament calendar, so the rows marked Sample only show how a schedule would look. Each team could keep its own from a phone.</p>') + tryCta();
  };

  P.tryouts = function () {
    var T = D.tryouts;
    return phead('Tryouts', 'Come show us what makes you stand out on the field.', '2026 to 2027 season', 'helmet', '40% 20%') +
      sec('', '<div class="two"><div>' + h2('Where things stand', 'Summer tryouts are complete') + '<p>' + T.status + '</p><p>' + T.cutoff + '</p>' +
        '<div class="box"><p><b>' + C.field + '</b><br>' + C.addr + '</p><p><a class="lnk" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></p></div>' +
        '<div class="box"><p><b>Talk to Coach Weil</b><br><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>' +
        '<form class="form form--navy" id="tryForm" novalidate><h3>Tryout form</h3><div class="form__g">' +
        field('pf', 'Player first name', 'text', 'required') + field('pl', 'Player last name', 'text', 'required') + field('par', 'Parent name', 'text', 'required') + field('cell', 'Cell phone', 'tel') + field('em', 'Email address', 'email', 'required') +
        select('gy', 'Grad year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034']) + select('ag', 'Age group', ['10U', '12U', '14U', '16U', '18U']) +
        select('p1', 'Primary position', ['Pitcher', 'Catcher', 'First base', 'Second base', 'Shortstop', 'Third base', 'Outfield']) + select('p2', 'Secondary position', ['Catcher', 'Pitcher', 'First base', 'Second base', 'Shortstop', 'Third base', 'Outfield']) +
        select('ba', 'Bats', ['Right', 'Left', 'Both']) + select('th', 'Throws', ['Right', 'Left']) + field('ft', 'Former teams') + area('info', 'Anything else we should know') +
        '</div><button class="btn btn--red btn--full" type="submit">Send tryout form</button>' + formNote() + '</form></div>') +
      sec('sec--chalk', h2('', 'Tryout questions') + '<div class="faq">' + T.faq.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div>');
  };

  P.register = function () {
    return phead('Register', 'Made a team? This is where a family would confirm a roster spot.', 'Sample registration') +
      sec('', '<div class="two"><div>' + h2('How it works', 'Three steps from a phone') + '<ol class="steps"><li><b>Pick the team</b><span>The coach sends the family this page after tryouts.</span></li><li><b>Player and parent details</b><span>One form, saved to the team\'s roster.</span></li><li><b>Fees</b><span>The club sets each team\'s fees and payment plan. Nothing is charged on this sample.</span></li></ol>' +
        '<div class="box box--dash"><p>' + smp('Sample fees') + '</p><p>The club lists player fees as to be determined, so no amounts are shown here.</p></div></div>' +
        '<form class="form form--navy" id="regForm" novalidate><h3>Player registration</h3><div class="form__g">' +
        select('rt', 'Team', G.teams.map(function (t) { return 'Wildcats ' + t.name; })) + field('rf', 'Player first name', 'text', 'required') + field('rl', 'Player last name', 'text', 'required') + field('rb', 'Player birth date', 'date') + select('rg', 'Grad year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036']) + field('rj', 'Jersey number wanted', 'text', 'inputmode="numeric"') + select('rs', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('rp', 'Parent or guardian name', 'text', 'required') + field('rc', 'Parent cell phone', 'tel') + field('re', 'Parent email', 'email', 'required') + area('rn', 'Medical notes the coach should know') +
        '</div><label class="chk"><input type="checkbox" id="rok"> <span>I have read the club\'s code of conduct ' + smp() + '</span></label><button class="btn btn--red btn--full" type="submit">Register player</button>' + formNote() + '</form></div>');
  };

  P.camps = function () {
    var c = D.camp;
    return phead(c.name, c.dates + ' at ' + C.field + '. ' + c.ages + '.', 'Camp', 'catcher', '60% 45%') +
      sec('', '<div class="two"><div>' +
        '<ul class="cfacts"><li><span>When</span><b>' + c.dates + '</b><i>' + c.time + '</i></li><li><span>Where</span><b>' + C.field + '</b><i>Varsity field</i></li><li><span>Who</span><b>' + c.ages + '</b><i>' + c.cap + '</i></li><li><span>Cost</span><b>$' + c.price + '</b><i>Both days</i></li></ul>' +
        '<p>' + c.blurb + '</p><ul class="ticks">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
        '<blockquote class="motto">"' + c.motto + '"<cite>Coach Rob Weil</cite></blockquote>' +
        '<p class="quiet">' + c.datesNote + '</p>' +
        '</div>' +
        '<form class="form form--navy" id="campForm" novalidate><h3>Camp sign up</h3>' +
        '<p class="form__step"><b>1</b> Camper age group</p><div class="chips chips--form" role="group" aria-label="Age group">' + c.groups.map(function (g, i) { return '<button type="button" class="chip' + (i === 1 ? ' is-on' : '') + '" data-grp="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
        '<p class="form__step"><b>2</b> Tap the days</p><div class="sess">' + c.sessions.map(function (s) { return '<button type="button" class="ses is-on" data-s="' + s.id + '" aria-pressed="true"><span class="ses__c" aria-hidden="true"></span><span class="ses__b"><b>' + s.day + ' &middot; ' + s.date + '</b><i>' + s.focus + '</i></span></button>'; }).join('') + '</div>' +
        '<p class="form__step"><b>3</b> Campers</p><div class="qty"><button type="button" id="qm" aria-label="One fewer camper">&minus;</button><output id="qn">1</output><button type="button" id="qp" aria-label="One more camper">+</button><span>sisters and friends welcome</span></div>' +
        '<div class="total"><div><span>Total</span><i id="totNote">Both days</i></div><b id="tot">$' + c.price + '</b></div>' +
        '<p class="form__step"><b>4</b> Player and parent</p><div class="form__g">' + field('cn', 'Camper name', 'text', 'required') + field('ca', 'Camper age', 'text', 'inputmode="numeric"') + select('cp', 'Main position', ['Not sure yet', 'Pitcher', 'Catcher', 'Infield', 'Outfield']) + field('cpn', 'Parent name', 'text', 'required') + field('cph', 'Parent cell phone', 'tel') + field('cem', 'Parent email', 'email', 'required') + '</div>' +
        '<button class="btn btn--red btn--full" type="submit">Reserve a spot</button><p class="form__note">Both days for $' + c.price + ' is the club\'s posted price. The one day price is a sample. Sample form: nothing is sent, saved or charged.</p></form></div>');
  };

  P.coaches = function () {
    var W = D.weil, used = {}, order = [];
    G.teams.forEach(function (t) { t.coaches.forEach(function (c) { if (!used[c[0]]) { used[c[0]] = []; order.push(c[0]); } used[c[0]].push([t, c[1]]); }); });
    order = order.filter(function (s) { return s !== 'rob-weil'; });
    return phead('Coaches', G.staff.length + ' coaches across ' + G.teams.length + ' teams.', 'Staff') +
      sec('', '<div class="weil weil--page" id="rob-weil"><div class="weil__p">' + face('coaches', 'rob-weil', 'Rob Weil', 1) + '</div><div class="weil__t">' + kicker('Head of the organization &middot; Head coach, Weil 18U') + '<h2>Rob Weil</h2><p>' + W.intro + '</p><blockquote class="motto">"' + C.quote + '"</blockquote>' +
        '<p><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>' +
        '<ul class="nums nums--wide">' + W.numbers.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span><i>' + n[2] + '</i></li>'; }).join('') + '</ul>' +
        '<div class="resume">' + W.resume.map(function (r) { return '<div class="resume__i"><span>' + r.when + '</span><h3>' + r.where + '</h3><p>' + r.role + '</p>' + (r.lines.length ? '<ul>' + r.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="honors"><h3>Honors</h3><ul>' + W.honors.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>') +
      sec('sec--chalk', h2('', 'The coaching staff', 'Photos and team assignments from the club\'s staff directory.') + '<div class="stgrid">' + order.map(function (slug) {
        var s = staff(slug), bio = D.bios[slug];
        return '<article class="st" id="' + slug + '">' + face('coaches', slug, s.n, s.ph) + '<div class="st__b"><h3>' + esc(s.n) + '</h3>' + used[slug].map(function (u) { return '<a href="team.html?t=' + u[0].id + '">' + esc(u[1]) + ', ' + esc(u[0].name) + '</a>'; }).join('') + (bio ? '<p>' + bio + '</p>' : '') + '</div></article>';
      }).join('') + '</div>') + tryCta();
  };

  P.about = function () {
    return phead('About the Wildcats', 'A college prep travel softball program in ' + C.place + '.', 'Since ' + C.since, 'stretch', '50% 40%') +
      sec('', '<div class="two two--text"><div>' + h2('Our mission', 'Elevating players to collegiate success') +
        '<p>Wildcats Fastpitch develops players at the club level and prepares them to succeed at the college level. The program launched in August ' + C.since + ' under Coach Rob Weil, whose teams have won CIF, state and national championships across more than three decades.</p>' +
        '<p>It is not just about building teams. It is about a winning culture where quality student athletes thrive, and about mentoring players from the ground up. Former players come back to coach and give back to the organization.</p>' +
        '<blockquote class="motto">"' + C.quote + '"<cite>Coach Rob Weil</cite></blockquote></div>' +
        '<div><ul class="cfacts cfacts--stack"><li><span>Teams</span><b>' + G.teams.length + '</b><i>10U, 12U, 14U, 16U and 18U</i></li><li><span>Home</span><b>' + C.field + '</b><i>' + C.addr + '</i></li><li><span>Alumni in college</span><b>' + G.alumni.length + '</b><i>Listed by the club, classes of 2022 to 2026</i></li><li><span>Coaches</span><b>' + G.staff.length + '</b><i>In the staff directory</i></li></ul>' +
        '<div class="row"><a class="btn btn--navy" href="coaches.html">Meet the coaches</a><a class="btn btn--line" href="' + C.shop + '" target="_blank" rel="noopener">Team shop</a></div></div></div>') +
      sec('sec--chalk', '<div class="mosaic mosaic--3">' + [['highfive', '4/3', '50% 35%'], ['walk', '4/3', '50% 30%'], ['catcher', '4/3', '60% 50%']].map(function (g) { var p = ph(g[0]); return pic(p.src, g[1], '', { full: p.src, pos: g[2] }); }).join('') + '</div>') + tryCta();
  };

  P.photos = function () {
    var POS = { highfive: '50% 35%', line: '50% 30%', walk: '50% 30%', runner: '60% 25%', catcher: '60% 50%', dust: '55% 35%', pitcher: '55% 22%', helmet: '35% 25%', stretch: '50% 40%', huddle: '50% 35%', elite16: '50% 42%', champs: '50% 50%' };
    return phead('Photos', 'From the club\'s own pages. Tap any photo to open it.', 'Gallery') +
      sec('', h2('', 'On the field') + '<div class="gal">' + D.gallery.map(function (g) { var p = ph(g[0]); return pic(p.src, '4/3', g[1], { full: p.src, cap: g[1], pos: POS[g[0]] }); }).join('') + '</div>') +
      sec('sec--chalk', h2('', 'Team photos', '2026 to 2027') + '<div class="gal gal--wide">' + G.teams.filter(function (t) { return t.photo; }).map(function (t) { var s = 'img/teams/' + t.photo[0] + '.webp'; return '<figure>' + pic(s, '3/2', 'Wildcats ' + t.name, { full: s, cap: 'Wildcats ' + t.name, pos: '50% 40%' }) + '<figcaption>' + esc(t.name) + '</figcaption></figure>'; }).join('') + '</div>');
  };

  P.news = function () {
    var a = D.news.filter(function (n) { return n.id === qs('a'); })[0];
    if (a) {
      document.title = a.title + ' | Wildcats Fastpitch';
      var p = ph(a.photo);
      return '<section class="ph"><div class="wrap ph__in"><div class="ph__t">' + kicker('<a href="news.html">News</a> / ' + a.date) + '<h1 class="h1--sm">' + esc(a.title) + '</h1></div></div></section>' + stitch() +
        sec('', '<article class="art">' + (a.flyer ? '<button type="button" class="flyer flyer--big" data-full="' + p.src + '" data-cap="' + esc(a.title) + '"><img src="' + p.src + '" alt="' + esc(a.title) + '"><span>Open full size</span></button>' : pic(p.src, a.photo === 'elite16' ? '4/5' : '16/10', a.title, { full: p.src, pos: a.photo === 'elite16' ? '50% 45%' : '50% 30%' })) +
          a.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (a.link ? '<p><a class="btn btn--navy" href="' + a.link[0] + '">' + a.link[1] + '</a></p>' : '') + '<p><a class="lnk" href="news.html">All news</a></p></article>');
    }
    return phead('News', 'Titles, camps and notes from the club.', 'Wildcats Fastpitch') +
      sec('', '<div class="ngrid">' + D.news.map(function (n) { var p = ph(n.photo); return '<a class="ncard" href="news.html?a=' + n.id + '">' + (n.photo === 'mikesmith' ? logoTile('16/10') : pic(p.src, '16/10', '', { pos: n.photo === 'elite16' ? '50% 42%' : '50% 30%' })) + '<div class="ncard__b"><span>' + n.date + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p></div></a>'; }).join('') + '</div>');
  };

  P.contact = function () {
    return phead('Contact', 'Players who want to join, coaches who want to bring a team, and college coaches: start here.', 'Wildcats Fastpitch') +
      sec('', '<div class="two"><div>' +
        '<div class="box"><p><b>Coach Rob Weil</b><br>Head of the Wildcats organization</p><p><a class="big" href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p><div class="row"><a class="btn btn--navy" href="' + tel(C.phone) + '">Call</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text</a></div></div>' +
        '<div class="box"><p><b>' + C.field + '</b><br>' + C.addr + '</p><p><a class="lnk" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></p></div>' +
        '<div class="box"><p><b>Follow the Wildcats</b></p><p class="soc"><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.shop + '" target="_blank" rel="noopener">Team shop</a></p></div></div>' +
        '<form class="form form--navy" id="conForm" novalidate><h3>Send a message</h3><div class="form__g">' + field('n', 'Name', 'text', 'required') + field('e', 'Email', 'email', 'required') + select('w', 'I am a', ['Parent or player', 'Coach with a team', 'College coach', 'Something else']) + area('m', 'Message') + '</div><button class="btn btn--red btn--full" type="submit">Send message</button>' + formNote() + '</form></div>');
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbX" aria-label="Close photo">Close</button><img id="lbImg" alt=""><p id="lbCap"></p></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sh.hidden; sh.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.classList.toggle('noscroll', open); mb.querySelector('em').textContent = open ? 'Close' : 'Menu'; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lastFocus = null;
  function openLb(el) { lastFocus = el; lbImg.src = el.getAttribute('data-full'); lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); document.getElementById('lbX').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('noscroll'); if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (!lb.hidden && (e.target === lb || e.target.id === 'lbX')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); } });

  /* sample forms */
  function wire(id, title, body) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      f.querySelectorAll('[required]').forEach(function (i) { var ok = i.value.trim() && (i.type !== 'email' || /.+@.+\..+/.test(i.value)); i.classList.toggle('is-bad', !ok); if (!ok && !bad) bad = i; });
      if (bad) { bad.focus(); return; }
      var t = typeof title === 'function' ? title(f) : title, b = typeof body === 'function' ? body(f) : body;
      f.innerHTML = done(t, b); f.scrollIntoView({ block: 'center' });
    });
  }
  wire('tryForm', 'Thanks. Your tryout form is ready.', 'On the real site this goes straight to the coach of the right age group.');
  wire('regForm', 'Player registered.', 'On the real site the family and the coach each get a confirmation.');
  wire('conForm', 'Message ready.', 'On the real site this lands in Coach Weil\'s inbox.');

  /* camp sign up */
  (function () {
    var f = document.getElementById('campForm'); if (!f) return;
    var c = D.camp, n = 1, grp = c.groups[1];
    function days() { return [].slice.call(f.querySelectorAll('.ses.is-on')); }
    function sum() { var d = days().length; return (d === 2 ? c.price : d * c.single) * n; }
    function draw() {
      var d = days().length;
      document.getElementById('qn').textContent = n;
      document.getElementById('tot').textContent = '$' + sum();
      document.getElementById('totNote').innerHTML = (d === 2 ? 'Both days' : d === 1 ? 'One day, $' + c.single + ' ' + smp() : 'Pick at least one day') + (n > 1 ? ' &middot; ' + n + ' campers' : '');
    }
    f.addEventListener('click', function (e) {
      var s = e.target.closest('.ses'), g = e.target.closest('[data-grp]');
      if (s) { s.classList.toggle('is-on'); s.setAttribute('aria-pressed', s.classList.contains('is-on')); draw(); }
      if (g) { f.querySelectorAll('[data-grp]').forEach(function (b) { b.classList.remove('is-on'); }); g.classList.add('is-on'); grp = g.getAttribute('data-grp'); }
      if (e.target.id === 'qp' && n < 6) { n++; draw(); }
      if (e.target.id === 'qm' && n > 1) { n--; draw(); }
    });
    f.addEventListener('submit', function (e) { if (!days().length) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('totNote').textContent = 'Pick at least one day'; f.querySelector('.sess').scrollIntoView({ block: 'center' }); } }, true);
    wire('campForm', function () { return 'Spot reserved for ' + (document.getElementById('cn').value.trim() || 'your camper') + '.'; }, function () { var d = days().map(function (b) { return b.querySelector('b').textContent; }).join(' and '); return grp + '. ' + d + '. ' + n + (n > 1 ? ' campers' : ' camper') + ', total $' + sum() + '.'; });
    draw();
  })();

  /* players board */
  (function () {
    var list = document.getElementById('plist'); if (!list) return;
    var st = { c: '', p: '', t: '', k: '' }, q = document.getElementById('q'), rows = [].slice.call(list.children), out = document.getElementById('boardN');
    function run() {
      var term = q.value.trim().toLowerCase(), n = 0;
      rows.forEach(function (r) {
        var ok = (!term || r.getAttribute('data-n').indexOf(term) >= 0) && (!st.c || r.getAttribute('data-c') === st.c) && (!st.p || (' ' + r.getAttribute('data-p') + ' ').indexOf(' ' + st.p + ' ') >= 0) && (!st.t || r.getAttribute('data-t') === st.t) && (!st.k || r.getAttribute('data-k') === '1');
        r.hidden = !ok; if (ok) n++;
      });
      out.textContent = n + (n === 1 ? ' player' : ' players');
    }
    document.querySelector('.board__f').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return; var g = b.getAttribute('data-g'), v = b.getAttribute('data-v');
      if (g === 'k') { st.k = st.k ? '' : '1'; b.classList.toggle('is-on', !!st.k); }
      else { st[g] = v; document.querySelectorAll('.chip[data-g="' + g + '"]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); }
      run();
    });
    q.addEventListener('input', run); run();
  })();

  /* copy link */
  var sb = document.getElementById('shareBtn');
  if (sb) sb.addEventListener('click', function () { var done2 = function () { sb.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done2, done2); else done2(); });

  if (location.hash) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 60); }
})();
