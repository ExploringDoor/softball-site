/* D-1 Elite Washington sample site. Draws every page from js/data.js. No libraries, no network calls. */
(function () {
  'use strict';
  var D = window.D1, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);

  /* ---------- helpers ---------- */
  /* js/live.js wraps words in unseen marks while someone is changing a page. raw() takes them off before a word is read for its meaning. */
  function raw(s) { return String(s).replace(/[\uE000-\uE01F]/g, ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:+1' + p.replace(/[^0-9]/g, ''); }
  function sms(p) { return 'sms:+1' + p.replace(/[^0-9]/g, ''); }
  function first(n) { return n.split(' ')[0]; }
  function initials(n) { var a = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function gword(t) { return t.g === 'G' ? 'Girls' : 'Boys'; }
  function coachNames(t) { return t.coaches.length ? t.coaches.map(function (id) { return coach(id).name; }).join(' and ') : 'Coach to be named'; }
  function teamsOf(cid) { return D.teams.filter(function (t) { return t.coaches.indexOf(cid) > -1; }); }
  function maps(g) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(raw(g.name + ', ' + (g.addr || g.town))); }
  var ARROW = '<svg class="arr" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* every rostered player, built once from the team rosters */
  var PLAYERS = [];
  D.teams.forEach(function (t) {
    t.roster.forEach(function (n) { PLAYERS.push({ id: t.id + '-' + slug(n), name: n, team: t.id }); });
  });
  function player(id) { return PLAYERS.filter(function (p) { return p.id === id; })[0]; }
  function rosterOf(tid) { return PLAYERS.filter(function (p) { return p.team === tid; }); }

  /* the quartered ball from the club logo, used as a mark and as an avatar */
  function qball(text, cls) { return '<span class="qb ' + (cls || '') + '" aria-hidden="true"><i></i>' + (text ? '<b>' + esc(text) + '</b>' : '') + '</span>'; }

  /* a 1 at the end keeps a page in the phone menu and the footer but out of the desktop row, which has room for nine */
  var NAV = [
    ['teams.html', 'Teams', 'teams team'],
    ['players.html', 'Players', 'players player'],
    ['alumni.html', 'Alumni', 'alumni'],
    ['coaches.html', 'Coaches', 'coaches'],
    ['super24.html', 'Super 24', 'super24', 1],
    ['training.html', 'Training', 'training'],
    ['tryouts.html', 'Tryouts', 'tryouts register'],
    ['about.html', 'About', 'about', 1],
    ['calendar.html', 'Calendar', 'calendar'],
    ['store.html', 'Store', 'store item bag checkout'],
    ['sample.html', 'Sample', 'sample']
  ];
  var MORE = [['gyms.html', 'Gyms and practice'], ['photos.html', 'Photos'], ['contact.html', 'Contact'], ['bag.html', 'Bag'], ['register.html', 'Tryout sign up']];

  function header() {
    var links = NAV.filter(function (n) { return !n[3]; }).map(function (n) {
      var on = n[2].split(' ').indexOf(page) > -1;
      return '<a href="' + n[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('');
    return '<div class="sample">Sample site built for D-1 Elite Washington. Not the club\'s live site. <a href="tour.html">Take the tour</a></div>' +
      '<header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="index.html" aria-label="D-1 Elite Washington, home"><img src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington"></a>' +
      '<nav class="nav" aria-label="Main">' + links + '</nav>' + bagLink() +
      '<a class="btn btn-light top-cta" href="register.html">Tryout sign up</a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div>' +
      '<div class="sheet" id="sheet" hidden><div class="wrap">' +
      '<a href="index.html">Home</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      MORE.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '</div></div></header>';
  }

  function footer() {
    return '<footer class="foot"><div class="wrap foot-in">' +
      '<div class="foot-brand"><img src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington"><p>' + esc(C.city) + '<br>"' + esc(C.motto) + '"</p></div>' +
      '<div><h4>Club</h4><a href="teams.html">Teams</a><a href="players.html">Players</a><a href="alumni.html">Alumni</a><a href="coaches.html">Coaches</a><a href="sample.html">Sample teams</a></div>' +
      '<div><h4>Join</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Tryout sign up</a><a href="calendar.html">Calendar</a><a href="training.html">Training</a><a href="gyms.html">Gyms and practice</a></div>' +
      '<div><h4>More</h4><a href="about.html">About</a><a href="super24.html">Super 24</a><a href="store.html">Team store</a><a href="photos.html">Photos</a><a href="contact.html">Contact</a><a href="tour.html">Take the tour</a></div>' +
      '</div><div class="wrap foot-base"><span>D-1 Elite Washington, 2026</span><span>Sample site. Club facts read from d1elite.com on ' + esc(C.asOf) + '.</span><a class="foot-admin" href="edit.html">Admin</a></div></footer>';
  }

  function pageHead(kicker, title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') +
      '<p class="kick">' + qball('', 'qb-xs') + esc(kicker) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph-sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function secHead(kicker, title) { return '<p class="kick">' + qball('', 'qb-xs') + esc(kicker) + '</p><h2>' + title + '</h2>'; }

  function teamRow(t, hit) {
    var n = t.roster.length;
    return '<a class="trow" href="team.html?id=' + t.id + '" data-g="' + t.g + '" data-level="' + t.level + '">' +
      '<span class="trow-mark">' + esc(t.mark) + '</span>' +
      '<span class="trow-main"><strong>' + esc(t.name) + '</strong><span>' + esc(coachNames(t)) + '</span>' + (hit ? '<span class="trow-hit">' + hit + '</span>' : '') + '</span>' +
      '<span class="trow-n">' + (n ? n + ' players' : 'Roster posts here') + '</span>' + ARROW + '</a>';
  }
  function playerRow(p, showTeam) {
    var t = team(p.team);
    return '<a class="prow" href="player.html?id=' + p.id + '">' + qball(initials(p.name), 'qb-sm') +
      '<span class="prow-main"><strong>' + esc(p.name) + '</strong>' + (showTeam ? '<span>' + esc(t.name) + '</span>' : '<span>Player page</span>') + '</span>' + ARROW + '</a>';
  }
  function cta(title, text) {
    return '<section class="cta"><div class="wrap cta-in"><div><h2>' + title + '</h2><p>' + text + '</p></div>' +
      '<div class="cta-btns"><a class="btn btn-light" href="register.html">Tryout sign up</a><a class="btn btn-ghost" href="' + sms(C.phone) + '">Text Jared</a></div></div></section>';
  }
  function ticks(list) { return '<ul class="ticks">' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function slot(label, text) { return '<div class="slot"><span>' + esc(label) + '</span><em>' + esc(text) + '</em></div>'; }

  /* ---------- sample teams (js/sample.js) ----------
     Invented teams, kept out of D.teams and PLAYERS so every count on the site stays the real club's.
     window.D1S is a list, one entry per sample team. Only box score lines are stored.
     Scores, the record, averages, percentages, leaders and shot chart zones are added up here. */
  var SS = [].concat(window.D1S || []);
  var LK = ['min', 'pm', 'pa', 'mm', 'ma', 'lm', 'la', 'rm', 'ra', 'am', 'aa', 'ftm', 'fta', 'or', 'dr', 'ast', 'stl', 'blk', 'to', 'pf'];
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function blank() { var o = { gp: 0 }; LK.forEach(function (k) { o[k] = 0; }); return o; }
  function plus(t, l) { LK.forEach(function (k) { t[k] += l[k]; }); t.gp++; return t; }
  /* what the stored columns add up to: field goals are the five zones, threes are the last three */
  function sums(o) {
    o.fgm = o.pm + o.mm + o.lm + o.rm + o.am; o.fga = o.pa + o.ma + o.la + o.ra + o.aa;
    o.tpm = o.lm + o.rm + o.am; o.tpa = o.la + o.ra + o.aa;
    o.pts = 2 * (o.pm + o.mm) + 3 * o.tpm + o.ftm; o.reb = o.or + o.dr;
    return o;
  }
  function f1(n) { return n.toFixed(1); }
  function per(t, k) { return t.gp ? f1(t[k] / t.gp) : '0.0'; }
  function pc(m, a) { return a ? f1(100 * m / a) : ''; }
  function p3(m, a) { return a ? (m / a).toFixed(3).replace(/^0/, '') : ''; }
  function commas(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function md(s) { var a = s.split('-'); return MON[a[1] - 1] + ' ' + (+a[2]); }
  function mdShort(s) { var a = s.split('-'); return MON[a[1] - 1].slice(0, 3) + ' ' + (+a[2]); }
  function dow(s) { var a = s.split('-'); return DOW[new Date(+a[0], a[1] - 1, +a[2]).getDay()]; }
  function days(e) { var a = e.start.split('-'); return MON[a[1] - 1] + ' ' + (+a[2]) + (e.days === 2 ? ' and ' : ' to ') + (+a[2] + e.days - 1); }
  function finish(v) {
    var g = v.games[v.games.length - 1];
    if (g.rd === 'Final') return g.win ? 'Champions' : 'Runner up';
    if (g.rd === 'Third place game') return g.win ? 'Third place' : 'Fourth place';
    if (g.rd === 'Semifinal' || g.rd === 'Quarterfinal') return (g.win ? 'Won the ' : 'Lost in the ') + g.rd.toLowerCase();
    if (g.rd === 'Round robin') return 'Round robin, no bracket';
    return g.rd === 'Showcase game' ? 'Showcase, no bracket' : 'Pool play';
  }

  /* Add one sample team up. Everything computed lands on S.x, and every player gets p.t, the team he or she is on. */
  SS.forEach(function (S) {
    var X = S.x = { by: {}, tot: {}, log: {}, games: [], evs: [], team: blank(), w: 0, l: 0, opp: 0 };
    S.players.forEach(function (p) { p.t = S; p.id = S.team.id + '-' + slug(p.name); X.by[p.i] = p; X.tot[p.i] = blank(); X.log[p.i] = []; });
    S.events.forEach(function (e) {
      var v = { e: e, games: [], w: 0, l: 0 };
      e.games.forEach(function (g) {
        var G = { S: S, v: v, d: g.d, rd: g.rd, opp: g.opp, them: g.them, n: X.games.length, team: blank(), lines: [] };
        g.box.forEach(function (a) {
          /* a[0] is the player's roster index. It is the only thing that ties a line to a player. */
          var l = { p: X.by[a[0]] };
          LK.forEach(function (k, n) { l[k] = a[n + 1]; });
          sums(l); G.lines.push(l); plus(G.team, l); plus(X.tot[a[0]], l); X.log[a[0]].push({ g: G, l: l });
        });
        G.lines.sort(function (a, b) { return b.min - a.min || a.p.i - b.p.i; });
        sums(G.team);
        G.us = G.team.pts; G.win = G.us > G.them;
        plus(X.team, G.team); X.opp += G.them;
        if (G.win) { v.w++; X.w++; } else { v.l++; X.l++; }
        v.games.push(G); X.games.push(G);
      });
      v.finish = finish(v);
      X.evs.push(v);
    });
    sums(X.team);
    S.players.forEach(function (p) { sums(X.tot[p.i]); });
    /* leaders. Per game leaders need rules.minGames games, the percentage board needs rules.min3 attempts. */
    var T = function (p) { return X.tot[p.i]; };
    var best = function (list, fn) { return list.slice().sort(function (a, b) { return fn(T(b)) - fn(T(a)); })[0]; };
    var reg = S.players.filter(function (p) { return T(p).gp >= S.rules.minGames; });
    X.shooters = S.players.filter(function (p) { return T(p).tpa >= S.rules.min3; }).sort(function (a, b) { return T(b).tpm / T(b).tpa - T(a).tpm / T(a).tpa || T(b).tpm - T(a).tpm; });
    X.short = S.players.filter(function (p) { return T(p).tpa > 0 && T(p).tpa < S.rules.min3; }).sort(function (a, b) { return T(b).tpa - T(a).tpa; });
    X.lead = {
      pts: best(reg, function (t) { return t.pts / t.gp; }), reb: best(reg, function (t) { return t.reb / t.gp; }),
      ast: best(reg, function (t) { return t.ast / t.gp; }), stl: best(reg, function (t) { return t.stl / t.gp; }),
      tpp: X.shooters[0], tpm: best(S.players, function (t) { return t.tpm; })
    };
    X.titles = X.evs.filter(function (v) { return v.finish === 'Champions'; });
  });

  function stag(t, cls) { return '<span class="stag' + (cls ? ' ' + cls : '') + '">' + (t || 'Sample data') + '</span>'; }
  function sHead(kicker, title) { return '<p class="kick">' + qball('', 'qb-xs') + esc(kicker) + stag() + '</p><h2>' + title + '</h2>'; }
  function st(id) { return SS.filter(function (S) { return S.team.id === id; })[0]; }
  function sp(id) { var hit = null; SS.forEach(function (S) { S.players.forEach(function (p) { if (p.id === id) hit = p; }); }); return hit; }
  function sCount() { var n = 0; SS.forEach(function (S) { n += S.players.length; }); return n; }
  function sNames() { return SS.map(function (S) { return esc(S.team.name); }).join(' and '); }
  function plink(p) { return 'player.html?id=' + p.id; }
  function pmeta(p) { return 'No. ' + p.num + ' · ' + esc(p.pos) + ' · ' + p.year; }
  /* his or her, by the team */
  function his(S, cap) { var w = S.team.g === 'G' ? 'her' : 'his'; return cap ? w.charAt(0).toUpperCase() + w.slice(1) : w; }
  /* full name on wide screens, first initial and last name on a phone, so a stat table keeps more columns in view */
  function nm(p) { return '<span class="nm-l">' + esc(p.name) + '</span><span class="nm-s">' + esc(p.name.charAt(0) + '. ' + p.name.split(' ').slice(1).join(' ')) + '</span>'; }

  /* A sample portrait: one cell of a square picture of 12 faces (4 across, 3 down), picked by the player's face number
     and never by the roster index. The picture is img/sample/headshots.jpg unless the team names its own sprite class.
     The jersey number tile underneath is what shows if the picture is not there. */
  function face(p, cls) {
    return '<span class="face ' + cls + (p.t.sprite ? ' ' + p.t.sprite : '') + '" aria-hidden="true"><b>' + p.num + '</b><i style="background-position:' + (p.face % 4 * 100 / 3).toFixed(2) + '% ' + (Math.floor(p.face / 4) * 50) + '%"></i></span>';
  }
  /* A sample photo, shown whole. The club color tile underneath is what shows if the file is not there. */
  function shot(src, alt, label, lazy) {
    return '<span class="shot"><span class="shot-0">' + qball('', 'qb-md') + '<em>' + esc(label) + '</em></span>' +
      '<img src="img/' + src + '" alt="' + esc(alt) + '"' + (lazy ? ' loading="lazy"' : '') +
      ' onload="this.parentNode.className=\'shot in\';this.parentNode.style.aspectRatio=this.naturalWidth+\' / \'+this.naturalHeight" onerror="this.parentNode.removeChild(this)"></span>';
  }

  /* the card on the home page and the teams page. It leads to the Sample page. */
  function sampleCard() {
    if (!SS.length) return '';
    return '<a class="scard" id="scard" href="sample.html"><span class="scard-mark">' + qball('', 'qb-md') + '</span>' +
      '<span class="scard-main">' + stag() + '<strong>See a full team page</strong><span>' + sNames() + ' are filled in with ' + sCount() +
      ' sample players and a full season each: box scores, team leaders, a three point board and a full page for every player.</span></span>' + ARROW + '</a>';
  }
  /* one sample team's group on the player board */
  function sampleBoard(S) {
    var T = S.team;
    return '<div class="tgroup" data-g="' + T.g + '" data-level="' + T.level + '"><h2 class="tgroup-h"><a href="team.html?id=' + T.id + '">' + esc(T.name) + '</a><span>Sample data. These ' + S.players.length + ' players are invented.</span></h2>' +
      '<div class="rgrid">' + S.players.map(function (p) {
        return '<a class="prow" href="' + plink(p) + '">' + face(p, 'face-sm') + '<span class="prow-main"><strong>' + esc(p.name) + '</strong><span>' + pmeta(p) + '</span></span>' + stag('Sample') + ARROW + '</a>';
      }).join('') + '</div></div>';
  }

  /* zone shot chart in plain SVG. z is any totals object: a player's season or the team's. Hoop at the top. */
  function court(z, who) {
    /* name, made, taken, shape, label x, label y, small label */
    var zones = [
      ['Paint', z.pm, z.pa, 'M150 6H250V120H150Z', 200, 78],
      ['Mid range', z.mm, z.ma, 'M72 6V96A139.7 139.7 0 0 0 328 96V6H250V120H150V6Z', 200, 145],
      ['Left corner three', z.lm, z.la, 'M6 6H72V96H6Z', 39, 47, 1],
      ['Right corner three', z.rm, z.ra, 'M328 6H394V96H328Z', 361, 47, 1],
      ['Above the break three', z.am, z.aa, 'M6 96H72A139.7 139.7 0 0 0 328 96H394V324H6Z', 200, 248]
    ];
    var most = Math.max.apply(null, zones.map(function (q) { return q[2]; })) || 1;
    return '<svg class="court" viewBox="0 0 400 330" role="img" aria-label="' + esc(who) + ' shot chart by zone: ' + zones.map(function (q) { return q[0] + ' ' + q[1] + ' of ' + q[2]; }).join(', ') + '">' +
      '<path d="M6 6H394V324H6Z" fill="#fff"/>' +
      zones.map(function (q) { return '<path d="' + q[3] + '" fill="#440087" fill-opacity="' + (q[2] ? (0.07 + 0.33 * q[2] / most).toFixed(2) : '0') + '"/>'; }).join('') +
      '<g fill="none" stroke="#55565a" stroke-width="2" stroke-linejoin="round"><path d="M6 6H394V324H6Z"/><path d="M150 6V120H250V6"/><path d="M150 120A50 50 0 0 0 250 120" stroke-width="1.5"/>' +
      '<path d="M72 6V96A139.7 139.7 0 0 0 328 96V6"/><path d="M6 96H72M328 96H394" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M178 30H222" stroke-width="3"/><circle cx="200" cy="40" r="7.5"/></g>' +
      zones.map(function (q) { return '<text class="cz' + (q[6] ? ' cs' : '') + '" x="' + q[4] + '" y="' + q[5] + '">' + q[1] + '/' + q[2] + '</text>' + (q[2] ? '<text class="cp" x="' + q[4] + '" y="' + (q[5] + 17) + '">' + Math.round(100 * q[1] / q[2]) + '%</text>' : ''); }).join('') +
      '</svg>';
  }
  function zoneTable(z) {
    return '<div class="tbl-scroll"><table class="tbl tbl-n"><thead><tr><th>Zone</th><th>Made</th><th>Att</th><th>Pct</th></tr></thead><tbody>' + [
      ['Paint', z.pm, z.pa], ['Mid range', z.mm, z.ma], ['Left corner three', z.lm, z.la], ['Right corner three', z.rm, z.ra], ['Above the break three', z.am, z.aa]
    ].map(function (q) { return '<tr><td>' + q[0] + '</td><td>' + q[1] + '</td><td>' + q[2] + '</td><td>' + pc(q[1], q[2]) + '</td></tr>'; }).join('') +
      '<tr class="tot"><td>All field goals</td><td>' + z.fgm + '</td><td>' + z.fga + '</td><td>' + pc(z.fgm, z.fga) + '</td></tr></tbody></table></div>';
  }
  function boxCells(l) {
    return '<td>' + l.min + '</td><td>' + l.pts + '</td><td>' + l.fgm + '/' + l.fga + '</td><td>' + l.tpm + '/' + l.tpa + '</td><td>' + l.ftm + '/' + l.fta + '</td><td>' + l.reb + '</td><td>' + l.ast + '</td><td>' + l.stl + '</td><td>' + l.blk + '</td><td>' + l.to + '</td><td>' + l.pf + '</td>';
  }
  /* one game: a row that opens to its box score */
  function gameBox(G) {
    var played = {};
    var rows = G.lines.map(function (l) { played[l.p.i] = 1; return '<tr><td class="who"><a href="' + plink(l.p) + '">' + nm(l.p) + '</a></td>' + boxCells(l) + '</tr>'; }).join('');
    var sat = G.S.players.filter(function (p) { return !played[p.i]; }).map(function (p) { return p.name; });
    return '<details class="gm"><summary><span class="gm-row"><span class="wl ' + (G.win ? 'wl-w' : 'wl-l') + '">' + (G.win ? 'W' : 'L') + '</span>' +
      '<span class="gm-main"><strong>' + esc(G.opp) + '</strong><span>' + esc(G.rd) + ' · ' + md(G.d) + '</span></span>' +
      '<span class="gm-sc">' + G.us + ' to ' + G.them + '</span>' + ARROW + '</span></summary>' +
      '<div class="gm-box"><div class="tbl-scroll"><table class="tbl tbl-n"><thead><tr><th>Player</th><th>MIN</th><th>PTS</th><th>FG</th><th>3PT</th><th>FT</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>TO</th><th>PF</th></tr></thead><tbody>' + rows +
      '<tr class="tot"><td>Team</td>' + boxCells(G.team) + '</tr></tbody></table></div>' +
      (sat.length ? '<p class="fine">Did not play: ' + esc(sat.join(', ')) + '.</p>' : '') + '</div></details>';
  }

  function sampleTeam(S) {
    var T = S.team, X = S.x, R = S.rules, A = X.team, n = X.games.length, L = X.lead;
    var tot = function (p) { return X.tot[p.i]; };
    var last = X.games[n - 1];
    var now = new Date(), iso = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    var nx = S.next.filter(function (e) { return e.start >= iso; })[0];
    /* the club's real tryout dates for this team's side of the club */
    var tryDates = D.tryouts.sessions.map(function (s) { return s.days.filter(function (d) { return d.who === gword(T); })[0].date; }).join(' and ');
    var least = Math.min.apply(null, S.players.map(function (p) { return tot(p).gp; }));
    var tok = {
      w: X.w, l: X.l, n: S.players.length, mingp: least,
      titles: X.titles.length ? X.titles.map(function (v) { return 'the ' + v.e.name; }).join(' and ') : 'no titles',
      scorer: L.pts.name, ppg: per(tot(L.pts), 'pts'), shooter: L.tpp.name, tpm: tot(L.tpp).tpm, tpp: pc(tot(L.tpp).tpm, tot(L.tpp).tpa),
      passer: L.ast.name, apg: per(tot(L.ast), 'ast')
    };
    var leaders = [
      ['Points a game', L.pts, per(tot(L.pts), 'pts')], ['Rebounds a game', L.reb, per(tot(L.reb), 'reb')],
      ['Assists a game', L.ast, per(tot(L.ast), 'ast')], ['Steals a game', L.stl, per(tot(L.stl), 'stl')],
      ['Three point percentage', L.tpp, p3(tot(L.tpp).tpm, tot(L.tpp).tpa)], ['Threes made', L.tpm, tot(L.tpm).tpm]
    ];
    var byPts = S.players.slice().sort(function (a, b) { return tot(b).pts / tot(b).gp - tot(a).pts / tot(a).gp; });
    document.title = T.name + ' | D-1 Elite Washington';
    return '<section class="th"><div class="wrap th-in">' +
      '<p class="crumb"><a href="sample.html">Sample</a> / ' + gword(T) + '</p>' +
      '<div class="th-row"><span class="th-mark">' + esc(T.mark) + '</span><div><h1>' + esc(T.name) + '</h1><p>' + esc(T.sub) + '. ' + T.season + ' season, ' + X.w + ' and ' + X.l + '.</p></div></div>' +
      '<p class="sline">' + stag('Sample data', 'stag-dark') + 'This team is filled in with sample players and scores so you can see a full team page. Your real rosters and results drop in the same way.</p>' +
      '<nav class="jump" aria-label="On this page"><a href="#leaders">Leaders</a><a href="#threes">Three point board</a><a href="#roster">Roster</a><a href="#stats">Stats</a><a href="#results">Results</a><a href="#next">2027</a></nav>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap split">' +
      '<figure class="frame">' + shot(S.photo, T.name + ' team photo', 'Team photo') + '<figcaption>Sample team photo. Your team\'s own photo goes here.</figcaption></figure>' +
      '<div>' + sHead(T.season + ' season', X.w + ' and ' + X.l + ', ' + X.titles.length + ' tournament ' + (X.titles.length === 1 ? 'title' : 'titles')) +
      '<div class="nums"><div><b>' + X.w + '</b><span>Wins</span></div><div><b>' + X.l + '</b><span>Losses</span></div><div><b>' + per(A, 'pts') + '</b><span>Points a game</span></div><div><b>' + f1(X.opp / n) + '</b><span>Allowed a game</span></div></div>' +
      '<dl class="rows"><div><dt>Last result</dt><dd>' + (last.win ? 'Won ' : 'Lost ') + last.us + ' to ' + last.them + ' against ' + esc(last.opp) + '<br>' + esc(last.rd) + ', ' + esc(last.v.e.name) + ', ' + md(last.d) + ', ' + last.d.slice(0, 4) + '</dd></div>' +
      '<div><dt>Next game</dt><dd>' + (nx ? dow(nx.start) + ', ' + md(nx.start) + ', ' + nx.start.slice(0, 4) + '<br>' + esc(nx.name) + '. The opponent and tip time post with the bracket.' : 'The next schedule posts here.') + '</dd></div>' +
      '<div><dt>Tournaments</dt><dd>' + X.evs.length + ' played, ' + n + ' games</dd></div></dl>' +
      '</div></div></section>' +

      '<section class="sec sec-tint" id="leaders"><div class="wrap">' + sHead('Leaders', 'Team leaders') +
      '<div class="ldrs">' + leaders.map(function (q) {
        return '<a class="ldr" href="' + plink(q[1]) + '">' + face(q[1], 'face-md') + '<span class="ldr-main"><span class="ldr-cat">' + q[0] + '</span><b>' + q[2] + '</b><strong>' + esc(q[1].name) + '</strong><em>' + pmeta(q[1]) + '</em></span></a>';
      }).join('') + '</div>' +
      '<p class="fine">Per game leaders have played in at least ' + R.minGames + ' of the ' + n + ' games. Three point percentage needs at least ' + R.min3 + ' attempts.</p></div></section>' +

      '<section class="sec" id="threes"><div class="wrap two">' +
      '<div>' + sHead('Shooting', 'The three point board') +
      '<p>Shooting is what this club teaches, so the team page keeps score of it. Every player with at least ' + R.min3 + ' attempts is ranked by percentage.</p>' +
      '<div class="tbl-scroll"><table class="tbl tbl-list"><thead><tr><th>No.</th><th>Player</th><th>3PM</th><th>3PA</th><th>Pct</th></tr></thead><tbody>' +
      X.shooters.map(function (p, k) { var t = tot(p); return '<tr' + (k ? '' : ' class="me"') + '><td>' + (k + 1) + '</td><td class="who"><a href="' + plink(p) + '">' + esc(p.name) + '</a></td><td>' + t.tpm + '</td><td>' + t.tpa + '</td><td>' + p3(t.tpm, t.tpa) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<p class="fine">Minimum ' + R.min3 + ' attempts to be ranked.' + (X.short.length ? ' Under the minimum: ' + X.short.map(function (p) { return esc(p.name) + ' ' + tot(p).tpm + '/' + tot(p).tpa; }).join(', ') + '.' : '') + '</p>' +
      '<div class="note"><strong>The mark to chase is .478</strong><p>That is Jared Stohl\'s 2009 to 10 season at Portland, the best three point percentage in NCAA Division I that year.</p></div></div>' +
      '<div>' + sHead('Team shot chart', 'Where the team shoots from') + court(A, T.name) +
      '<p class="fine">Team shots by zone, made and taken, with the percentage under it. Darker zones are where the team shoots most. From three the team shot ' + pc(A.tpm, A.tpa) + ' percent, ' + A.tpm + ' of ' + A.tpa + '. Every player page has the same chart for ' + his(S) + ' own shots.</p></div>' +
      '</div></section>' +

      '<section class="sec sec-tint" id="roster"><div class="wrap two">' +
      '<div>' + sHead('Roster', S.players.length + ' players') +
      '<div class="tbl-scroll"><table class="tbl tbl-ros"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Class</th><th>Ht</th></tr></thead><tbody>' +
      S.players.map(function (p) { return '<tr><td>' + p.num + '</td><td class="who"><a href="' + plink(p) + '">' + face(p, 'face-xs') + '<span>' + esc(p.name) + '</span></a></td><td>' + esc(p.p) + '</td><td>' + p.year + '</td><td>' + esc(p.ht) + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="fine">Tap a player to open ' + his(S) + ' page.</p></div>' +
      '<div>' + sHead('From the bench', 'Sample coach note') +
      '<div class="note"><p>' + S.note.replace(/\{(\w+)\}/g, function (m, k) { return esc(tok[k]); }) + '</p></div>' +
      '<p class="fine">Written for this sample. No D-1 Elite coach said it. A real coach\'s note and name go here.</p>' +
      '<h3 class="h3">Team totals</h3><dl class="rows"><div><dt>Field goals</dt><dd>' + pc(A.fgm, A.fga) + ' percent, ' + A.fgm + ' of ' + A.fga + '</dd></div>' +
      '<div><dt>Threes</dt><dd>' + pc(A.tpm, A.tpa) + ' percent, ' + A.tpm + ' of ' + A.tpa + '</dd></div>' +
      '<div><dt>Free throws</dt><dd>' + pc(A.ftm, A.fta) + ' percent, ' + A.ftm + ' of ' + A.fta + '</dd></div>' +
      '<div><dt>A game</dt><dd>' + per(A, 'reb') + ' rebounds, ' + per(A, 'ast') + ' assists, ' + per(A, 'stl') + ' steals</dd></div></dl></div>' +
      '</div></section>' +

      '<section class="sec" id="stats"><div class="wrap">' + sHead('Stats', 'Season averages') +
      '<div class="tbl-scroll"><table class="tbl tbl-n"><thead><tr><th>Player</th><th>GP</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>TO</th><th>FG%</th><th>3P%</th><th>FT%</th></tr></thead><tbody>' +
      byPts.map(function (p) {
        var t = tot(p);
        return '<tr><td class="who"><a href="' + plink(p) + '">' + nm(p) + '</a></td><td>' + t.gp + '</td><td>' + per(t, 'min') + '</td><td>' + per(t, 'pts') + '</td><td>' + per(t, 'reb') + '</td><td>' + per(t, 'ast') + '</td><td>' + per(t, 'stl') + '</td><td>' + per(t, 'blk') + '</td><td>' + per(t, 'to') + '</td><td>' + pc(t.fgm, t.fga) + '</td><td>' + pc(t.tpm, t.tpa) + '</td><td>' + pc(t.ftm, t.fta) + '</td></tr>';
      }).join('') +
      '<tr class="tot"><td>Team</td><td>' + n + '</td><td></td><td>' + per(A, 'pts') + '</td><td>' + per(A, 'reb') + '</td><td>' + per(A, 'ast') + '</td><td>' + per(A, 'stl') + '</td><td>' + per(A, 'blk') + '</td><td>' + per(A, 'to') + '</td><td>' + pc(A.fgm, A.fga) + '</td><td>' + pc(A.tpm, A.tpa) + '</td><td>' + pc(A.ftm, A.fta) + '</td></tr>' +
      '</tbody></table></div><p class="fine">Per game, sorted by points. Games are ' + (A.min / n / 5) + ' minutes. Every number is added up from the box scores below.</p></div></section>' +

      '<section class="sec sec-tint" id="results"><div class="wrap">' + sHead('Results', n + ' games in ' + X.evs.length + ' tournaments') +
      '<p class="lead">Tap a game to open its box score.</p>' +
      '<div class="evs">' + X.evs.map(function (v) {
        return '<div class="ev"><div class="ev-h"><span class="ev-d">' + days(v.e) + '</span><h3>' + esc(v.e.name) + '</h3><p><b>' + v.finish + '</b> · ' + v.w + ' and ' + v.l + '</p></div>' +
          '<div class="ev-g">' + v.games.map(gameBox).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="fine">Tournament and opponent names are made up. No real event or team is shown here.</p></div></section>' +

      '<section class="sec" id="next"><div class="wrap two">' +
      '<div>' + sHead('2027', 'Coming up') +
      '<dl class="rows rows-ev"><div><dt>Tryouts first</dt><dd><strong>' + esc(S.tryLabel) + '</strong><br>' + esc(tryDates) + '. These two dates are the club\'s real ones.<br><a href="tryouts.html">Tryout times</a></dd></div>' +
      S.next.map(function (e) { return '<div><dt>' + days(e) + '</dt><dd><strong>' + esc(e.name) + '</strong><br>' + esc(e.note) + '</dd></div>'; }).join('') + '</dl>' +
      '<p class="fine">From March on, the dates and event names are sample data. ' + esc(S.nextNote) + '</p></div>' +
      '<div>' + secHead('How it works', 'Nothing here is typed twice') +
      '<p>Each game is stored as one box score line per player. The record, the averages, the leaders, the three point board and every shot chart are added up from those lines when the page opens, so the numbers always agree.</p>' +
      '<div class="note"><strong>For your real teams</strong><p>A roster with numbers, positions and grad years fills the top of this page. Box scores fill the rest, and every player page updates with them.</p></div>' +
      '<a class="tlink" href="' + plink(L.tpp) + '">Open a full player page ' + ARROW + '</a></div>' +
      '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="teams.html"><span>Back to</span><strong>All teams</strong></a><a href="' + plink(S.players[0]) + '"><span>First player</span><strong>' + esc(S.players[0].name) + '</strong></a></div></nav>';
  }

  /* points in every game of the season, one bar a game, grouped by tournament */
  function pointStrip(p) {
    var X = p.t.x, t = X.tot[p.i], mine = {}, hi = 0;
    X.log[p.i].forEach(function (x) { mine[x.g.n] = x.l; hi = Math.max(hi, x.l.pts); });
    var top = Math.max(10, Math.ceil(hi / 5) * 5);
    return '<div class="pts" role="img" aria-label="Points in each of ' + t.gp + ' games. Season high ' + hi + ', average ' + per(t, 'pts') + '.">' +
      '<span class="pts-avg" style="bottom:' + f1(100 * t.pts / t.gp / top) + '%"></span>' +
      X.evs.map(function (v) {
        return '<span class="pts-ev" style="flex-grow:' + v.games.length + '">' + v.games.map(function (G) {
          var l = mine[G.n];
          return l ? '<i class="' + (G.win ? 'w' : 'l') + '" style="height:' + f1(100 * l.pts / top) + '%" title="' + l.pts + ' points against ' + esc(G.opp) + ', ' + md(G.d) + '"></i>' : '<i class="x" title="Did not play against ' + esc(G.opp) + ', ' + md(G.d) + '"></i>';
        }).join('') + '</span>';
      }).join('') + '</div>' +
      '<div class="pts-lab">' + X.evs.map(function (v) { return '<span style="flex-grow:' + v.games.length + '">' + MON[v.e.start.split('-')[1] - 1].slice(0, 3) + '</span>'; }).join('') + '</div>';
  }

  /* Only Makes tracker for the younger sample teams: four weeks of makes against the player's weekly target,
     and her Wednesday trainings. The weekly numbers are stored, the totals are added up here. */
  function makesTracker(p) {
    var S = p.t, m = p.makes, fn = esc(first(p.name)), total = 0, hit = 0, top = m.goal;
    m.weeks.forEach(function (w) { total += w; if (w >= m.goal) hit++; top = Math.max(top, w); });
    return sHead('Only Makes', 'Four week makes tracker') +
      '<div class="nums"><div><b>' + commas(total) + '</b><span>Makes in four weeks</span></div><div><b>' + commas(m.goal * m.weeks.length) + '</b><span>Four week target</span></div>' +
      '<div><b>' + hit + '</b><span>Weeks on target, out of ' + m.weeks.length + '</span></div><div><b>' + p.wed + '</b><span>Wednesday trainings, out of ' + S.wedHeld + '</span></div></div>' +
      '<div class="omt">' + m.weeks.map(function (w, k) {
        return '<div><span>Week ' + (k + 1) + '</span><em>' + w + ' of ' + m.goal + (w >= m.goal ? ', on target' : '') + '</em><i><u' + (w >= m.goal ? ' class="on"' : '') + ' style="width:' + f1(100 * w / top) + '%"></u><b style="left:' + f1(100 * m.goal / top) + '%"></b></i></div>';
      }).join('') + '</div>' +
      '<p class="fine">The line on each bar is ' + fn + '\'s weekly target of ' + m.goal + ' makes. ' + (S.team.g === 'G' ? 'She' : 'He') + ' came to ' + p.wed + ' of the season\'s ' + S.wedHeld + ' Wednesday trainings. These are sample numbers. In the club\'s real Only Makes Shooting Series every player has a number of makes to hit each week, and the count is tracked across the month.</p>' +
      '<a class="tlink" href="training.html">About the Only Makes series ' + ARROW + '</a>';
  }

  function samplePlayer(p) {
    var S = p.t, T = S.team, X = S.x, R = S.rules, t = X.tot[p.i], log = X.log[p.i], ros = S.players, at = ros.indexOf(p);
    var prev = ros[(at + ros.length - 1) % ros.length], next = ros[(at + 1) % ros.length];
    var fn = esc(first(p.name)), rank = X.shooters.indexOf(p), hs = T.level === 'hs';
    var m0 = S.events[0].start.split('-')[1] - 1, m1 = S.events[S.events.length - 1].start.split('-')[1] - 1;
    var high = function (k, word) {
      var b = log[0];
      log.forEach(function (x) { if (x.l[k] > b.l[k]) b = x; });
      return '<div><dt>' + word + '</dt><dd>' + (b.l[k] ? b.l[k] + ' against ' + esc(b.g.opp) + ', ' + md(b.g.d) : 'None this season') + '</dd></div>';
    };
    var split = function (word, m, a) { return '<div><span>' + word + '</span><b>' + (a ? pc(m, a) + '%' : 'None') + '</b><em>' + m + ' of ' + a + '</em><i><u style="width:' + (a ? f1(100 * m / a) : 0) + '%"></u></i></div>'; };
    var film = secHead('Film', 'Highlight video') +
      '<div class="vslot"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 16l13 8-13 8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
      '<strong>Video goes here</strong><span>The family or the club pastes a highlight link and it plays on this page.</span></div>';
    var reach = '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a><a class="btn btn-line" href="mailto:' + C.email + '">Email Jared</a></div>' +
      '<button class="copy" type="button" id="copy">Copy the link to this page</button>';
    document.title = p.name + ', ' + T.name + ' | D-1 Elite Washington';
    return '<section class="plh"><div class="wrap">' +
      '<p class="crumb"><a href="sample.html">Sample</a> / <a href="team.html?id=' + T.id + '">' + esc(T.name) + '</a></p>' +
      '<div class="plh-row">' + face(p, 'face-xl') + '<div><p class="kick kick-light">' + (hs ? 'Recruiting page' : 'Player page') + '</p><h1>' + esc(p.name) + '</h1>' +
      '<p class="plh-team">No. ' + p.num + ' · ' + esc(p.pos) + ' · Class of ' + p.year + ' · ' + esc(p.ht) + '</p></div></div>' +
      '<p class="sline">' + stag('Sample player', 'stag-dark') + esc(p.name) + ' is an invented player. ' + his(S, 1) + ' picture, ' + his(S) + ' numbers and ' + his(S) + ' bio are made up to show a full player page. No real D-1 Elite player is shown with stats.</p>' +
      '</div></section>' +

      '<section class="sec" id="profile"><div class="wrap two">' +
      '<div>' + sHead('Profile', 'The basics') + '<p>' + esc(p.bio) + '</p>' +
      '<dl class="rows"><div><dt>Team</dt><dd><a href="team.html?id=' + T.id + '">' + esc(T.name) + '</a></dd></div>' +
      '<div><dt>Number</dt><dd>' + p.num + '</dd></div><div><dt>Position</dt><dd>' + esc(p.pos) + '</dd></div>' +
      '<div><dt>Class</dt><dd>' + p.year + '</dd></div><div><dt>Height</dt><dd>' + esc(p.ht) + '</dd></div></dl></div>' +
      '<div>' + sHead(T.season + ' season', 'Season averages') +
      '<div class="nums"><div><b>' + per(t, 'pts') + '</b><span>Points</span></div><div><b>' + per(t, 'reb') + '</b><span>Rebounds</span></div><div><b>' + per(t, 'ast') + '</b><span>Assists</span></div><div><b>' + pc(t.fgm, t.fga) + '</b><span>Field goal percent</span></div></div>' +
      '<div class="tbl-scroll"><table class="tbl tbl-n"><thead><tr><th>' + T.season + '</th><th>GP</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>TO</th></tr></thead><tbody>' +
      '<tr><td>Per game</td><td>' + t.gp + '</td><td>' + per(t, 'min') + '</td><td>' + per(t, 'pts') + '</td><td>' + per(t, 'reb') + '</td><td>' + per(t, 'ast') + '</td><td>' + per(t, 'stl') + '</td><td>' + per(t, 'blk') + '</td><td>' + per(t, 'to') + '</td></tr>' +
      '<tr><td>Totals</td><td>' + t.gp + '</td><td>' + t.min + '</td><td>' + t.pts + '</td><td>' + t.reb + '</td><td>' + t.ast + '</td><td>' + t.stl + '</td><td>' + t.blk + '</td><td>' + t.to + '</td></tr>' +
      '</tbody></table></div><p class="fine">' + fn + ' played in ' + (t.gp === X.games.length ? 'all ' + t.gp : t.gp + ' of the team\'s ' + X.games.length) + ' games.</p></div>' +
      '</div></section>' +

      '<section class="sec sec-tint" id="shots"><div class="wrap two">' +
      '<div>' + sHead('Shooting', 'Shooting splits') +
      '<div class="spl">' + split('Field goals', t.fgm, t.fga) + split('Three pointers', t.tpm, t.tpa) + split('Free throws', t.ftm, t.fta) + '</div>' +
      '<p class="fine">' + (rank > -1 ? 'No. ' + (rank + 1) + ' of ' + X.shooters.length + ' on the team\'s three point board.' : (t.tpa ? R.min3 - t.tpa + ' attempts short of the ' + R.min3 + ' needed for the team\'s three point board.' : 'No three point attempts this season.')) + '</p>' +
      '<a class="tlink" href="team.html?id=' + T.id + '#threes">See the three point board ' + ARROW + '</a>' + zoneTable(t) + '</div>' +
      '<div>' + sHead('Shot chart', 'Where ' + his(S) + ' shots come from') + court(t, p.name) +
      '<p class="fine">Made and taken in each zone, with the percentage under it. Darker zones are where ' + fn + ' shoots most. Free throws are not on the chart.</p></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap">' + sHead('Game log', 'Last ' + Math.min(6, log.length) + ' games') +
      '<div class="tbl-scroll"><table class="tbl tbl-n"><thead><tr><th>Opponent</th><th>Date</th><th>Result</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>FG</th><th>3PT</th><th>FT</th></tr></thead><tbody>' +
      log.slice(-6).reverse().map(function (x) {
        var G = x.g, l = x.l;
        return '<tr><td>' + esc(G.opp) + '</td><td>' + mdShort(G.d) + '</td><td>' + (G.win ? 'W ' : 'L ') + G.us + ' to ' + G.them + '</td><td>' + l.min + '</td><td>' + l.pts + '</td><td>' + l.reb + '</td><td>' + l.ast + '</td><td>' + l.stl + '</td><td>' + l.fgm + '/' + l.fga + '</td><td>' + l.tpm + '/' + l.tpa + '</td><td>' + l.ftm + '/' + l.fta + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="two two-sub"><div><h3 class="h3">Points by game</h3>' + pointStrip(p) +
      '<p class="fine">One bar for each of the team\'s ' + X.games.length + ' games, ' + MON[m0] + ' to ' + MON[m1] + '. Purple is a win and gray is a loss. A dot is a game ' + fn + ' did not play. The dashed line is ' + his(S) + ' average, ' + per(t, 'pts') + '.</p></div>' +
      '<div><h3 class="h3">Season highs</h3><dl class="rows">' + high('pts', 'Points') + high('reb', 'Rebounds') + high('ast', 'Assists') + high('tpm', 'Threes made') + '</dl></div></div>' +
      '</div></section>' +

      (hs
        ? '<section class="sec sec-tint"><div class="wrap two">' +
          '<div>' + sHead('Recruiting', 'Measurables') +
          '<dl class="rows"><div><dt>Height</dt><dd>' + esc(p.ht) + '</dd></div><div><dt>Wingspan</dt><dd>' + esc(p.wing) + '</dd></div>' +
          '<div><dt>Standing reach</dt><dd>' + esc(p.reach) + '</dd></div><div><dt>Vertical</dt><dd>' + esc(p.vert) + '</dd></div>' +
          '<div><dt>Grad year</dt><dd>' + p.year + '</dd></div></dl>' +
          '<div class="slots slots-2">' + slot('GPA', 'Added by the family') + slot('High school', 'Added by the family') + '</div>' +
          '<p class="fine">On a real page the club measures and the family decides what is shown.</p></div>' +
          '<div>' + film +
          '<h3 class="h3">College coaches</h3><p>On a real player page this is where a college coach reaches the club. Director Jared Stohl answers recruiting questions for every D-1 Elite player.</p>' +
          reach + '</div>' +
          '</div></section>'
        : '<section class="sec sec-tint" id="makes"><div class="wrap two">' +
          '<div>' + makesTracker(p) + '</div>' +
          '<div>' + film +
          '<h3 class="h3">Questions about this team</h3><p>Players are never contacted through this page. Reach the club and the director will get back to you.</p>' +
          reach + '</div>' +
          '</div></section>') +

      '<section class="sec"><div class="wrap">' + sHead('Photos', 'Game photos') +
      '<div class="strip">' + S.action.map(function (a) { return '<figure>' + shot(a[0], a[1] + ', sample game photo', a[1], true) + '<figcaption>' + esc(a[1]) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<p class="fine">' + esc(S.photoNote || 'Sample pictures, the same three on every sample player page.') + ' On a real page they come from the family or the club.</p>' +
      '<h3 class="h3">Teammates</h3><div class="mates">' + ros.filter(function (x) { return x !== p; }).map(function (x) { return '<a href="' + plink(x) + '">' + esc(x.name) + '</a>'; }).join('') + '</div>' +
      '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="' + plink(prev) + '"><span>Previous player</span><strong>' + esc(prev.name) + '</strong></a><a href="' + plink(next) + '"><span>Next player</span><strong>' + esc(next.name) + '</strong></a></div></nav>';
  }

  /* ---------- team store (js/store.js) ----------
     A sample store with a bag and a sample checkout. Nothing here makes a network request of any kind.
     The bag lives in sessionStorage so it survives moving between pages. For each gear line it holds the item id, the size,
     the quantity, the jersey number and the last name, and nothing else. A line that is not gear (the tryout fee, a training
     plan) holds its id, a quantity of one and, for a plan, the month.
     The checkout fields (names, email, mobile, address) are read from the page when a step is checked. They are never stored. */
  var ST = window.D1STORE || null;
  var STORE_PAGES = ['store', 'item', 'bag', 'checkout'];
  var BAG_KEY = 'd1bag', BAG_MAX = 10, bagNow = null;
  var BAG_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.5h-11z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var LESS = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 10h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var MORE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 10h10M10 5v10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function sitem(id) { return ST ? ST.items.filter(function (i) { return i.id === id; })[0] : null; }
  /* a service is something that is not gear: the tryout fee or a training plan. Its price is the club's real price. */
  function svc(id) { return ST && ST.services ? ST.services.filter(function (i) { return i.id === id; })[0] : null; }
  function monthName(ym) { var a = String(ym).split('-'); return MON[a[1] - 1] + ' ' + a[0]; }
  function lineName(l) { var sv = svc(l.id); return sv ? sv.name + (l.when ? ', ' + monthName(l.when) : '') : sitem(l.id).name; }
  function sizesOf(it) { var a = []; it.sizes.forEach(function (k) { ST.sizes[k].forEach(function (s) { a.push(s[0]); }); }); return a; }
  function usd(n) { return '$' + commas(n); }
  function cleanLast(s) { return String(s == null ? '' : s).toUpperCase().replace(/[^A-Z' -]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14); }
  /* one clean bag line, or null. A gear line keeps five fields and nothing else: id, size, qty, num, last.
     A line that is not gear keeps three: id, a qty of one, and when (the month for a training plan, empty for the tryout fee). */
  function bagLine(o) {
    var sv = o && svc(o.id);
    if (sv) {
      var when = sv.month && /^\d{4}-(0[1-9]|1[0-2])$/.test(String(o.when)) ? String(o.when) : '';
      return sv.month && !when ? null : { id: sv.id, qty: 1, when: when };
    }
    var it = o && sitem(o.id);
    if (!it) return null;
    var sizes = sizesOf(it), size = sizes.indexOf(o.size) > -1 ? o.size : '';
    if (sizes.length && !size) return null;
    var num = it.num && /^\d{1,2}$/.test(String(o.num == null ? '' : o.num)) ? String(o.num) : '';
    return { id: it.id, size: size, qty: Math.max(1, Math.min(BAG_MAX, parseInt(o.qty, 10) || 1)), num: num, last: it.last ? cleanLast(o.last) : '' };
  }
  function bagGet() {
    if (bagNow) return bagNow;
    var a = [];
    try { a = JSON.parse(window.sessionStorage.getItem(BAG_KEY) || '[]'); } catch (e) { a = []; }
    var seen = {};
    bagNow = (Array.isArray(a) ? a : []).map(bagLine).filter(function (l) {
      if (!l) return false;
      if (!svc(l.id)) return true;
      /* the tryout fee, or one plan for one month, is in the bag once at most */
      if (seen[l.id + ' ' + l.when]) return false;
      seen[l.id + ' ' + l.when] = 1;
      return true;
    });
    return bagNow;
  }
  /* put the tryout fee or a training plan in the bag, once */
  function bagService(id, when) {
    var line = bagLine({ id: id, when: when });
    if (!line) return false;
    var bag = bagGet().slice();
    if (!bag.some(function (l) { return l.id === line.id && l.when === line.when; })) bag.push(line);
    bagSet(bag);
    return true;
  }
  function hasGear() { return bagGet().some(function (l) { return !!sitem(l.id); }); }
  function hasService() { return bagGet().some(function (l) { return !!svc(l.id); }); }
  function bagSet(a) {
    bagNow = a;
    /* if the browser will not keep it, the bag still works until the page is left */
    try { if (a.length) window.sessionStorage.setItem(BAG_KEY, JSON.stringify(a)); else window.sessionStorage.removeItem(BAG_KEY); } catch (e) { /* nothing to do */ }
    bagBadge();
  }
  function bagCount() { return ST ? bagGet().reduce(function (n, l) { return n + l.qty; }, 0) : 0; }
  function bagSub() { return bagGet().reduce(function (n, l) { return n + l.qty * (sitem(l.id) || svc(l.id)).price; }, 0); }
  function lineBits(l) { return [l.size || 'One size', l.num !== '' ? 'No. ' + l.num : '', l.last].filter(Boolean).join(' · '); }
  function items(n) { return n + (n === 1 ? ' item' : ' items'); }

  /* the bag link in the header. Hidden while the bag is empty, except on the store pages. */
  function bagLink() {
    if (!ST) return '';
    var n = bagCount(), show = n > 0 || STORE_PAGES.indexOf(page) > -1;
    return '<a class="bag-link" id="baglink" href="bag.html" aria-label="Bag, ' + items(n) + '"' + (show ? '' : ' hidden') + '>' + BAG_SVG + '<b id="bagn"' + (n ? '' : ' hidden') + '>' + n + '</b></a>';
  }
  function bagBadge() {
    var a = document.getElementById('baglink'), b = document.getElementById('bagn'), n = bagCount();
    if (!a || !b) return;
    a.setAttribute('aria-label', 'Bag, ' + items(n));
    a.hidden = !(n > 0 || STORE_PAGES.indexOf(page) > -1);
    b.textContent = n; b.hidden = !n;
  }

  /* A product picture, shown whole in a square. The tile underneath (ball mark and item name) is what shows if the file is not there. */
  function pic(it, cls, alt, lazy) {
    return '<span class="pic' + (cls ? ' ' + cls : '') + '"><span class="pic-0" aria-hidden="true">' + qball('', cls === 'pic-sm' ? 'qb-sm' : 'qb-md') + '<em>' + esc(it.name) + '</em></span>' +
      '<img src="img/store/' + it.id + '.jpg" alt="' + (alt ? esc(it.name) : '') + '" width="900" height="900"' + (lazy ? ' loading="lazy"' : '') +
      ' onload="this.parentNode.classList.add(\'in\')" onerror="this.parentNode.removeChild(this)"></span>';
  }
  function pcard(it) {
    return '<a class="pcard" href="item.html?id=' + it.id + '" data-g="' + it.group + '">' + pic(it, '', false, true) + '<strong>' + esc(it.name) + '</strong><span class="pcard-p">' + usd(it.price) + '</span></a>';
  }
  /* the sample line: in full at the top of the store, small on the item, bag and checkout pages */
  function storeLine(cls) { return '<p class="' + cls + '"><strong>' + esc(ST.line.split('. ')[0]) + '.</strong> ' + esc(ST.line.split('. ').slice(1).join('. ')) + '</p>'; }
  function storeHead(title, crumb, kick) {
    return '<section class="ph ph-s"><div class="wrap"><p class="crumb">' + crumb + '</p><p class="kick">' + qball('', 'qb-xs') + (kick || 'Team store') + '</p><h1>' + title + '</h1></div></section>';
  }
  function storeDown(title) {
    return pageHead('Store', title) + '<section class="sec"><div class="wrap"><div class="empty">The store did not load. Reload the page.</div></div></section>';
  }
  function qtyBox(n, k) {
    var d = k == null ? '' : ' data-k="' + k + '"';
    return '<span class="qty"><button type="button" data-q="-1"' + d + ' aria-label="One fewer">' + LESS + '</button><span class="qty-n" id="qty' + (k == null ? '' : k) + '">' + n + '</span><button type="button" data-q="1"' + d + ' aria-label="One more">' + MORE_SVG + '</button></span>';
  }
  function bagLines(edit) {
    return '<div class="bls' + (edit ? '' : ' bls-ro') + '">' + bagGet().map(function (l, k) {
      var it = sitem(l.id), sv = svc(l.id);
      if (sv) {
        return '<div class="bl"><span class="pic pic-sm"><span class="pic-0" aria-hidden="true">' + qball('', 'qb-sm') + '</span></span>' +
          '<div class="bl-main"><strong>' + esc(lineName(l)) + '</strong><span>The club\'s real price</span>' + (edit ? '' : '<span>Quantity 1</span>') + '</div>' +
          (edit ? '<div class="bl-row"><button type="button" class="rm" data-rm="' + k + '">Remove</button><b>' + usd(sv.price) + '</b></div>' : '<b class="bl-t">' + usd(sv.price) + '</b>') + '</div>';
      }
      return '<div class="bl">' + pic(it, 'pic-sm', false, false) +
        '<div class="bl-main">' + (edit ? '<a href="item.html?id=' + it.id + '">' + esc(it.name) + '</a>' : '<strong>' + esc(it.name) + '</strong>') + '<span>' + esc(lineBits(l)) + '</span><span>' + (edit ? usd(it.price) + ' each' : 'Quantity ' + l.qty) + '</span></div>' +
        (edit ? '<div class="bl-row">' + qtyBox(l.qty, k) + '<button type="button" class="rm" data-rm="' + k + '">Remove</button><b>' + usd(it.price * l.qty) + '</b></div>' : '<b class="bl-t">' + usd(it.price * l.qty) + '</b>') + '</div>';
    }).join('') + '</div>';
  }
  function totals(ship) {
    var gear = hasGear(), sub = bagSub(), fee = gear && ship ? ST.ship.fee : 0;
    return '<dl class="tots"><div><dt>Subtotal, ' + items(bagCount()) + '</dt><dd>' + usd(sub) + '</dd></div>' +
      (gear ? '<div><dt>' + (ship ? 'Shipping, flat sample fee' : 'Pick up at practice') + '</dt><dd>' + (ship ? usd(fee) : 'Free') + '</dd></div>' : '') +
      '<div class="tots-t"><dt>Total</dt><dd>' + usd(sub + fee) + '</dd></div></dl>';
  }
  /* shown with the sample line whenever the bag holds the tryout fee or a training plan */
  function realNote() {
    return hasService() ? '<p class="snote"><strong>Real prices.</strong> The tryout fee and the training plan prices are the club\'s own. Only the gear prices are sample prices.</p>' : '';
  }
  /* pickup or shipping: two big choices. The gym is the club's real home gym. */
  function delivery(ship) {
    var gym = D.gyms.mphs;
    return '<div class="picks" role="radiogroup" aria-label="Pick up or shipping">' +
      '<label class="pick' + (ship ? '' : ' on') + '"><input type="radio" name="del" value="pickup" id="del-pickup"' + (ship ? '' : ' checked') + '><span><strong>Pick up at practice</strong><em>Free. At ' + esc(gym.name) + ', ' + esc(gym.town) + '.</em></span></label>' +
      '<label class="pick' + (ship ? ' on' : '') + '"><input type="radio" name="del" value="ship" id="del-ship"' + (ship ? ' checked' : '') + '><span><strong>Ship to me</strong><em>' + usd(ST.ship.fee) + ' flat. A sample fee.</em></span></label></div>';
  }
  function bagBody(ship) {
    if (!bagGet().length) return '<div class="empty">Your bag is empty.</div><div class="btn-row"><a class="btn btn-solid" href="store.html">Back to the store</a></div>';
    var gear = hasGear();
    return '<div class="bag"><div>' + bagLines(true) + '<a class="tlink" href="store.html">Keep shopping ' + ARROW + '</a></div>' +
      '<div class="sum"><h2>Your order</h2>' + (gear ? delivery(ship) : '') + totals(ship) +
      '<a class="btn btn-solid btn-big" id="go" href="checkout.html' + (gear && ship ? '?ship=1' : '') + '">Check out</a>' + storeLine('snote') + realNote() + '</div></div>';
  }
  /* the home page strip */
  function storeStrip() {
    if (!ST) return '';
    return '<section class="sec sec-tint"><div class="wrap"><p class="kick">' + qball('', 'qb-xs') + 'Team store' + stag('Sample store') + '</p><h2>Gear for players, parents and fans</h2>' +
      '<div class="pgrid">' + ['uniform', 'hoodie-purple', 'tee-play', 'backpack'].map(sitem).filter(Boolean).map(pcard).join('') + '</div>' +
      '<a class="tlink pgrid-more" href="store.html">Open the team store ' + ARROW + '</a></div></section>';
  }

  /* ---------- calendar (js/data.js) ----------
     Every date and time here is one the club posts, read from js/data.js. Nothing below invents a date or a time.
     The club's tryout page gives weekdays and dates but no year. Those weekdays fit 2027, and the season that follows
     those tryouts is the 2027 season, so every date is in YEAR. A tryout day whose weekday does not fit YEAR gets no calendar file.
     The calendar files are built in the page as data links. Nothing is fetched. */
  var YEAR = 2027;
  var CAL_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 8.5h14M7 2.5v4M13 2.5v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  /* "Saturday, January 30" */
  function dayOf(s) { var a = /^(\w+), (\w+) (\d+)$/.exec(raw(s)); return { dow: a[1], m: MON.indexOf(a[2]) + 1, d: +a[3] }; }
  /* "7:20 to 8:30 PM" gives [[19, 20], [20, 30]] */
  function hours(s) {
    var a = /(\d+):(\d+) to (\d+):(\d+) (AM|PM)/.exec(s), half = a[5] === 'PM' ? 12 : 0;
    var h1 = +a[1] % 12 + half, h2 = +a[3] % 12 + half;
    if (h1 > h2) h1 -= 12;
    return [[h1, +a[2]], [h2, +a[4]]];
  }
  /* which weekdays a line names: "Tuesdays and Thursdays, 6:00 to 7:30 PM" gives [2, 4] */
  function daysIn(s) { var out = []; DOW.forEach(function (d, k) { if (s.indexOf(d) > -1) out.push(k); }); return out; }
  /* which grades a tryout group covers: "8th and 9th grade" gives [8, 9]. "High school" is 9th through 12th. */
  function gradesIn(label) { return /high school/i.test(label) ? [9, 10, 11, 12] : (label.match(/\d+/g) || []).map(Number); }

  /* every tryout slot the club posts, in date order */
  var TRY = [];
  D.tryouts.sessions.forEach(function (s) {
    s.days.forEach(function (d) {
      var day = dayOf(d.date), fits = DOW[new Date(YEAR, day.m - 1, day.d).getDay()] === day.dow;
      d.slots.forEach(function (x, k) {
        TRY.push({ key: 't' + s.n + '-' + d.who.toLowerCase() + '-' + k, n: s.n, who: d.who, g: d.who === 'Girls' ? 'G' : 'B', date: d.date, day: day, fits: fits, label: x[0], time: x[1], gym: D.gyms[s.gym], grades: gradesIn(x[0]) });
      });
    });
  });
  function trySlot(key) { return TRY.filter(function (s) { return s.key === key; })[0]; }
  /* the slots that fit one player: by boy or girl, and by grade */
  function slotsFor(g, grade) { return TRY.filter(function (s) { return s.g === g && s.grades.indexOf(grade) > -1; }); }
  /* a team's grade. Every high school team lands in the one high school slot. */
  function teamGrade(t) { return t.level === 'hs' ? 9 : parseInt(t.mark, 10); }

  /* --- .ics text: CRLF line ends, long lines folded, commas and semicolons escaped --- */
  function icsText(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function icsFold(line) { var out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function icsLocal(m, d, hm) { return YEAR + p2(m) + p2(d) + 'T' + p2(hm[0]) + p2(hm[1]) + '00'; }
  function ics(events) {
    var n = new Date(), stamp = n.getUTCFullYear() + p2(n.getUTCMonth() + 1) + p2(n.getUTCDate()) + 'T' + p2(n.getUTCHours()) + p2(n.getUTCMinutes()) + p2(n.getUTCSeconds()) + 'Z';
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//D-1 Elite Washington//Club calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', 'TZID:America/Los_Angeles',
      'BEGIN:DAYLIGHT', 'TZOFFSETFROM:-0800', 'TZOFFSETTO:-0700', 'TZNAME:PDT', 'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'END:DAYLIGHT',
      'BEGIN:STANDARD', 'TZOFFSETFROM:-0700', 'TZOFFSETTO:-0800', 'TZNAME:PST', 'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'END:STANDARD',
      'END:VTIMEZONE'];
    events.forEach(function (e) {
      L.push('BEGIN:VEVENT', 'UID:' + e.uid + '@d1-elite-washington.vercel.app', 'DTSTAMP:' + stamp,
        'DTSTART;TZID=America/Los_Angeles:' + e.start, 'DTEND;TZID=America/Los_Angeles:' + e.end);
      if (e.rrule) L.push('RRULE:' + e.rrule);
      L.push('SUMMARY:' + icsText(e.summary), 'LOCATION:' + icsText(e.where), 'DESCRIPTION:' + icsText(e.note), 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(icsFold).join('\r\n') + '\r\n';
  }
  /* a link that hands the phone a calendar file. The files are real .ics files in cal/, so an iPhone opens
     its own "Add to Calendar" sheet. They are written from ics() below by the make-cal tool: run it again
     whenever tryout dates, practice times or teams change. */
  function calLink(file, events, label, say, cls) {
    /* The club changed a date, a time, a gym or a team name on the site after the files in cal/ were written.
       A stale file would put the wrong night in a phone, so the link is left out until make-cal is run again. */
    if (window.D1E && window.D1E.calStale) return '';
    return '<a class="' + (cls || 'cal-add') + '" href="cal/' + file + '.ics" type="text/calendar" aria-label="' + esc(label + ': ' + say) + '">' +
      CAL_SVG + label + '</a>';
  }

  /* one tryout slot, with the real date, time and gym */
  function tryEvent(s) {
    var h = hours(s.time);
    return { uid: 'tryout-' + s.key + '-' + YEAR, start: icsLocal(s.day.m, s.day.d, h[0]), end: icsLocal(s.day.m, s.day.d, h[1]),
      summary: 'D-1 Elite tryout ' + s.n + ', ' + s.who.toLowerCase() + ', ' + s.label, where: s.gym.name + ', ' + s.gym.town,
      note: D.tryouts.know.slice(2, 5).map(function (k) { return k[0] + ': ' + k[1]; }).join(' ') };
  }
  function tryLink(s) {
    if (!s || !s.fits) return '';
    return calLink('d1-elite-tryout-' + s.who.toLowerCase() + '-' + MON[s.day.m - 1].slice(0, 3).toLowerCase() + '-' + s.day.d + '-' + slug(s.label), [tryEvent(s)], 'Add to my calendar',
      'Tryout ' + s.n + ', ' + s.who.toLowerCase() + ', ' + s.label + ', ' + s.date + ', ' + s.time);
  }

  /* A team's practice week, repeating. The club posts the nights and the times, not the first date, so the file starts
     the week of March 15 (the season is "mid March through June", and March 15 is the first dues date).
     4th to 8th grade teams run through June. High school teams take June off: through May, then July. */
  function firstOn(m, d, wds) { var x = new Date(YEAR, m - 1, d); while (wds.indexOf(x.getDay()) < 0) x.setDate(x.getDate() + 1); return [x.getMonth() + 1, x.getDate()]; }
  /* the last second of month m, Pacific daylight time, in UTC the way UNTIL wants it (seven hours on) */
  function untilEnd(m) { return YEAR + p2(m + 1) + '01T065959Z'; }
  function practiceEvents(t) {
    var b = D.blocks[t.block], gym = D.gyms.mphs, hs = t.level === 'hs', out = [];
    /* one team page says "No team practice in June, only Wednesday training": that team's training runs straight through */
    var june = /only Wednesday training/i.test(t.note || '');
    [['practice', b.practice, 'team practice'], ['training', b.training, 'Wednesday training']].forEach(function (p) {
      var wds = daysIn(p[1]), h = hours(p[1]);
      var spans = !hs ? [[3, 15, 6]] : (p[0] === 'training' && june ? [[3, 15, 7]] : [[3, 15, 5], [7, 1, 7]]);
      spans.forEach(function (sp, k) {
        var d0 = firstOn(sp[0], sp[1], wds);
        out.push({ uid: p[0] + '-' + t.id + '-' + YEAR + '-' + (k + 1), start: icsLocal(d0[0], d0[1], h[0]), end: icsLocal(d0[0], d0[1], h[1]),
          rrule: 'FREQ=WEEKLY;BYDAY=' + wds.map(function (w) { return BYDAY[w]; }).join(',') + ';UNTIL=' + untilEnd(sp[2]),
          summary: 'D-1 Elite ' + p[2] + ', ' + t.name, where: gym.name + ', ' + gym.town,
          note: 'Times as posted on the team\'s page at d1elite.com. The club posts the first practice after tryouts, so check with your coach. No practice during Marysville spring break.' });
      });
    });
    return out;
  }
  function practiceLink(t, cls) { return calLink('d1-elite-practice-' + slug(t.name), practiceEvents(t), 'Add practices to my calendar', t.name + ', every week', cls); }
  var PRACTICE_NOTE = 'The club posts the first practice after tryouts. This file starts the week of March 15, so check with your coach.';

  /* The club's two real training plans, each with a sample sign up. The prices come from js/store.js, where every price lives.
     The family picks one of the next three months. No "spots left" number is shown: the club has not published one. */
  function nextMonths() {
    var n = new Date(), out = [];
    for (var k = 1; k <= 3; k++) { var x = new Date(n.getFullYear(), n.getMonth() + k, 1); out.push(x.getFullYear() + '-' + p2(x.getMonth() + 1)); }
    return out;
  }
  function plans() {
    var ps = ST && ST.services ? ST.services.filter(function (x) { return x.month; }) : [];
    if (!ps.length) return '<div class="empty">The plans did not load. Reload the page.</div>';
    var months = nextMonths();
    return '<div class="plans">' + ps.map(function (pl) {
      return '<div class="plan" data-plan="' + pl.id + '"><div class="plan-h"><strong>' + esc(pl.plan) + '</strong><b>' + usd(pl.price) + '</b></div>' +
        '<p class="opt-h" id="' + pl.id + '-h">Which month</p><div class="sz-row"><div role="group" aria-labelledby="' + pl.id + '-h">' + months.map(function (m) {
          return '<button type="button" class="sz mo" aria-pressed="false" data-m="' + m + '">' + monthName(m) + '</button>';
        }).join('') + '</div></div><p class="err" id="' + pl.id + '-e" hidden>Pick a month.</p>' +
        '<div class="btn-row"><button type="button" class="btn btn-solid" data-sign="' + pl.id + '">Sign up</button></div>' +
        '<div class="ok" id="' + pl.id + '-ok" role="status" tabindex="-1" hidden><strong>In your bag</strong><p></p>' +
        '<div class="btn-row"><a class="btn btn-solid" href="checkout.html">Check out</a><a class="btn btn-line" href="bag.html">View bag</a></div></div></div>';
    }).join('') + '</div>';
  }

  /* one row of the calendar: a date block on the left, what it is on the right */
  function calRow(big, small, extra, title, body) {
    return '<div class="cal-row"><div class="cal-d' + (/^\d+$/.test(big) ? '' : ' cal-w') + '"><b>' + big + '</b><span>' + small + '</span>' + (extra ? '<em>' + extra + '</em>' : '') + '</div>' +
      '<div class="cal-m"><h3>' + title + '</h3>' + body + '</div></div>';
  }
  /* a practice week as seven days, Monday first */
  function weekStrip(b) {
    var pr = daysIn(b.practice), tr = daysIn(b.training);
    return '<ol class="wk">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) {
      var what = pr.indexOf(w) > -1 ? ['Team practice', b.practice] : (tr.indexOf(w) > -1 ? ['Training', b.training] : null);
      return '<li class="' + (what ? 'on' : 'off') + '"><b>' + DOW[w] + '</b>' + (what ? '<strong>' + what[0] + '</strong><span>' + esc(what[1].split(', ')[1]) + '</span>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  /* the calendar, for everyone or for one team */
  var calNow = null;
  function calBody(t) {
    calNow = t || null;
    var S = D.season, gym = D.gyms.mphs, hs = t && t.level === 'hs', circuit = t && t.super24;
    var rows = [], grade = t ? teamGrade(t) : 0;
    D.tryouts.sessions.forEach(function (s) {
      s.days.forEach(function (d) {
        var g = D.gyms[s.gym], day = dayOf(d.date);
        var mine = TRY.filter(function (x) { return x.n === s.n && x.who === d.who && (!t || (x.g === t.g && x.grades.indexOf(grade) > -1)); });
        if (!mine.length) return;
        rows.push(calRow(String(day.d), MON[day.m - 1], day.dow, 'Tryout ' + s.n + ', ' + d.who.toLowerCase(),
          '<p>' + esc(g.name) + ', ' + esc(g.town) + ' <a href="' + maps(g) + '" target="_blank" rel="noopener">Directions</a></p>' +
          '<ul class="cal-slots">' + mine.map(function (x) { return '<li><span><strong>' + esc(x.time) + '</strong>' + esc(x.label) + '</span>' + tryLink(x) + '</li>'; }).join('') + '</ul>'));
      });
    });
    rows.push(calRow('After', 'tryouts', '', 'When you hear', '<p>' + esc(D.tryouts.know[5][1]) + '</p>'));
    /* the two dues dates the club posts, for 4th through 8th grade */
    var due = /\((\w+) (\d+) and (\w+) (\d+)\)/.exec(S.duesYouth), dues = due ? [[due[1], +due[2]], [due[3], +due[4]]] : [];
    var dueRow = function (k) {
      var x = dues[k], w = DOW[new Date(YEAR, MON.indexOf(x[0]), x[1]).getDay()];
      return calRow(String(x[1]), x[0], w, 'Dues, ' + (k ? 'second' : 'first') + ' payment', '<p>' + esc(S.duesYouth) + '</p>');
    };
    if (!circuit && dues.length) rows.push(dueRow(0));
    rows.push(calRow('Mid', 'March', '', 'The season starts', '<p>' + esc(S.shape) + ' The club posts the first practice after tryouts.</p>'));
    if (!circuit && dues.length) rows.push(dueRow(1));
    if (!t || circuit) rows.push(calRow('Later', 'not posted yet', '', 'Dues, circuit travel teams', '<p>' + esc(S.duesTravel) + ' The club has not posted the payment dates.</p>'));
    rows.push(calRow('Later', 'not posted yet', '', 'Tournament dates',
      '<p>' + (circuit ? 'This team plays the Super 24 circuit. The ' + YEAR + ' stage dates post as soon as the circuit releases them.' : esc(S.tournaments) + ' The dates post once each coach sets them.' + (t ? '' : ' The high school teams play the Super 24 circuit, and its ' + YEAR + ' stage dates post when the circuit releases them.')) + '</p>'));

    /* a practice week: one strip for the chosen team, or one for each practice block with the teams that share it */
    var weeks;
    if (t) {
      weeks = '<div class="wk-box"><h3 class="h3">' + esc(t.name) + '</h3>' + weekStrip(D.blocks[t.block]) +
        (t.note ? '<p class="fine">From the team page: ' + esc(t.note) + '</p>' : '') +
        '<div class="btn-row">' + practiceLink(t) + '</div>' +
        '<p class="fine">' + PRACTICE_NOTE + ' ' + (hs ? 'High school teams take June off, so the file runs through May and starts again in July.' + (/only Wednesday training/i.test(t.note || '') ? ' Wednesday training keeps going in June, as the team page says.' : '') : 'The file runs through June, the end of the season the club posts for 4th to 8th grade.') + '</p></div>';
    } else {
      weeks = Object.keys(D.blocks).map(function (k) {
        var ts = D.teams.filter(function (x) { return x.block === k; });
        return ts.length ? '<div class="wk-box"><p class="wk-teams">' + ts.map(function (x) { return esc(x.name); }).join(' · ') + '</p>' + weekStrip(D.blocks[k]) + '</div>' : '';
      }).join('') + '<p class="fine">Pick a team at the top of the page to add its practices to your calendar.</p>';
    }
    return '<section class="sec" id="dates"><div class="wrap">' + secHead(t ? t.name : 'All teams', 'Dates to know') +
      '<p class="lead">In date order, for ' + YEAR + '. Dates and times as the club posts them.</p>' +
      '<div class="cal-list">' + rows.join('') + '</div></div></section>' +
      '<section class="sec sec-tint" id="week"><div class="wrap">' + secHead('Every week', 'A practice week') +
      '<p class="lead">Two team practices and a Wednesday training, all at ' + esc(gym.name) + ', ' + esc(gym.town) + '. <a href="' + maps(gym) + '" target="_blank" rel="noopener">Directions</a></p>' +
      weeks + '<p class="fine">Times as posted on each team\'s page. No practice during Marysville spring break.</p></div></section>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var boys = D.teams.filter(function (t) { return t.g === 'B'; }), girls = D.teams.filter(function (t) { return t.g === 'G'; });
    var chip = function (t) { return '<a class="tchip" href="team.html?id=' + t.id + '"><b>' + esc(t.mark) + '</b><span>' + esc(t.id === 'b17-dobler' ? 'Team Dobler' : t.id === 'b17-stohl' ? 'Team Stohl' : (t.super24 ? 'Super 24' : 'Grade')) + '</span></a>'; };
    var sample = rosterOf('b17-stohl').slice(0, 6);
    var colleges = [];
    D.alumni.forEach(function (a) { raw(a.college).split(' and ').forEach(function (c) { if (colleges.indexOf(c) < 0) colleges.push(c); }); });
    var s1 = D.tryouts.sessions[0], s2 = D.tryouts.sessions[1];
    return '<section class="hero"><div class="wrap hero-grid">' +
      '<div class="hero-copy"><img class="hero-logo" src="img/logo.png" width="568" height="308" alt="D-1 Elite Washington">' +
      '<h1>Elite is made, <em>not born.</em></h1>' +
      '<p>AAU basketball for boys and girls, 4th grade through high school, in Marysville, Washington. Founded and run by Jared Stohl, who led NCAA Division I in three point percentage in 2010.</p>' +
      '<div class="hero-btns"><a class="btn btn-light" href="teams.html">Find your team</a><a class="btn btn-ghost" href="tryouts.html">Tryout dates</a></div></div>' +
      '<figure class="hero-photo"><img src="img/champs-2026.jpg" width="1600" height="1200" alt="D-1 Elite players and coaches with the Super 24 trophy"><figcaption>2026 Super 24 champions</figcaption></figure>' +
      '</div></section>' +

      '<section class="a2hs" id="a2hs" hidden><div class="wrap"><div class="a2hs-in"><img src="img/icon-192.png" width="56" height="56" alt="">' +
      '<div><h2>Keep D-1 Elite on your home screen</h2>' +
      '<ol><li>On an iPhone, tap the Share button.</li><li>Then tap Add to Home Screen.</li></ol>' +
      '<p>On Android, open the browser menu, then tap Add to Home screen.</p>' +
      '<button type="button" class="a2hs-x" id="a2hs-x">Not now</button></div></div></div></section>' +

      '<section class="sec"><div class="wrap">' + secHead('Teams', 'Find your team') +
      '<p class="lead">' + D.teams.length + ' teams this year. Tap a team for its coach, practice times and roster.</p>' +
      '<div class="finder"><div><h3>Boys</h3><div class="tchips">' + boys.map(chip).join('') + '</div></div>' +
      '<div><h3>Girls</h3><div class="tchips">' + girls.map(chip).join('') + '</div></div></div>' + sampleCard() + '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap split">' +
      '<figure class="frame"><img src="img/stohl-portland.jpg" width="1013" height="804" alt="Jared Stohl, in purple for Portland, defending against Washington State"><figcaption>Jared Stohl, in purple for Portland, against Washington State. Photo from d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('The director', 'Taught by one of the best shooters college basketball has seen') +
      '<p>Jared Stohl grew up in Marysville, became Marysville Pilchuck\'s all time leading scorer, and went on to the University of Portland.</p>' +
      '<dl class="facts"><div><dt>.478</dt><dd>Three point percentage in 2009 to 10, the best in NCAA Division I that season</dd></div>' +
      '<div><dt>10</dt><dd>Threes in one game against Idaho, a Portland and Chiles Center record</dd></div>' +
      '<div><dt>336</dt><dd>Career threes at Portland, on 754 attempts</dd></div></dl>' +
      '<p>He oversees every practice and training, and coaches a high school team himself.</p>' +
      '<a class="tlink" href="coaches.html">Meet Jared and the coaches ' + ARROW + '</a></div></div></section>' +

      '<section class="sec"><div class="wrap split split-rev">' +
      '<div>' + secHead('Players', 'Every player gets a page') +
      '<p>Each team has a real roster, and each player on it has a page a college coach or a grandparent can open from one link. Video and measurables go on when the family and the club are ready.</p>' +
      '<a class="tlink" href="players.html">Open the player board ' + ARROW + '</a></div>' +
      '<div class="rlist">' + sample.map(function (p) { return playerRow(p, true); }).join('') + '</div></div></section>' +

      '<section class="sec sec-dark"><div class="wrap">' + secHead('Tryouts', 'Two tryouts, one hour each') +
      '<div class="tgrid">' + [s1, s2].map(function (s) {
        var g = D.gyms[s.gym];
        return '<a class="tcard" href="tryouts.html"><span class="tcard-n">Tryout ' + s.n + '</span><strong>' + esc(g.name) + '</strong>' +
          s.days.map(function (d) { return '<span>' + d.who + ': ' + esc(d.date) + '</span>'; }).join('') + '<em>Times by grade ' + ARROW + '</em></a>';
      }).join('') + '</div><p class="fine">Dates as posted by the club on ' + esc(C.asOf) + '. The fee is ' + D.tryouts.fee + '.</p></div></section>' +

      storeStrip() +

      '<section class="sec"><div class="wrap split">' +
      '<figure class="frame frame-tall"><img src="img/alumni-college.jpg" width="900" height="1200" alt="Two D-1 Elite alumni holding their college jerseys after a game"><figcaption>Two alumni after a college game. Photo from the club\'s alumni page.</figcaption></figure>' +
      '<div>' + secHead('Alumni', D.alumni.length + ' alumni on college rosters since 2022') +
      '<p class="colleges">' + colleges.map(esc).join(' <i></i> ') + '</p>' +
      '<div class="faces">' + D.alumni.filter(function (a) { return a.photo; }).map(function (a) { return '<a href="alumni.html" title="' + esc(a.name) + '"><img src="img/alumni/' + a.photo + '" width="60" height="75" loading="lazy" alt="' + esc(a.name) + ', ' + esc(a.rosterSchool) + '"><span>' + esc(first(a.name)) + '</span></a>'; }).join('') + '</div>' +
      '<a class="tlink" href="alumni.html">See every name ' + ARROW + '</a></div></div></section>' +

      cta('Want to play for D-1 Elite?', 'Tell the club you are interested and a coach will come watch you play before tryouts start.');
  };

  P.teams = function () {
    var groups = [
      ['Boys, high school', function (t) { return t.g === 'B' && t.level === 'hs'; }],
      ['Boys, 4th to 8th grade', function (t) { return t.g === 'B' && t.level === 'youth'; }],
      ['Girls, 4th to 8th grade', function (t) { return t.g === 'G'; }]
    ];
    return pageHead('Teams', 'Find your team', D.teams.length + ' teams and ' + PLAYERS.length + ' players on posted rosters. Tap a team to open it, or type a name.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="tools"><label class="search"><span class="sr">Search by player, coach or team</span><input id="q" type="search" placeholder="Player, coach or team" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Filter teams"><button type="button" class="chip on" data-f="all">All</button><button type="button" class="chip" data-f="B">Boys</button><button type="button" class="chip" data-f="G">Girls</button><button type="button" class="chip" data-f="hs">High school</button></div></div>' +
      '<p class="none" id="none" hidden>No team, coach or player matches that. Try a last name.</p>' + sampleCard() +
      groups.map(function (g) {
        return '<div class="tgroup"><h2 class="tgroup-h">' + g[0] + '</h2><div class="trows">' + D.teams.filter(g[1]).map(function (t) { return teamRow(t); }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Rosters and coaches are the ones on each team\'s page at d1elite.com on ' + esc(C.asOf) + '.</p>' +
      '</div></section>' + cta('Not on a team yet?', 'Tryouts come first. One is required, two is better.');
  };

  P.team = function () {
    var smt = st(qs.get('id'));
    if (smt) return sampleTeam(smt);
    var t = team(qs.get('id')) || D.teams[0];
    var b = D.blocks[t.block], gym = D.gyms.mphs, ros = rosterOf(t.id);
    document.title = t.name + ' | D-1 Elite Washington';
    var idx = D.teams.indexOf(t), prev = D.teams[(idx + D.teams.length - 1) % D.teams.length], next = D.teams[(idx + 1) % D.teams.length];
    var coachHtml = t.coaches.length ? t.coaches.map(function (id) {
      var c = coach(id);
      return '<a class="crow" href="coaches.html#' + c.id + '">' + qball(initials(c.name), 'qb-sm') + '<span class="prow-main"><strong>' + esc(c.name) + '</strong><span>' + esc(c.line) + '</span></span>' + ARROW + '</a>';
    }).join('') : '<p class="empty">' + esc(t.coachNote) + '</p>';
    var sched = t.super24
      ? '<p>This team plays the Super 24 NXT Wave circuit, run by Hoopsource. The circuit has three stages. In 2026 they were held in Beaverton, Auburn and Beaverton, from April into July.</p><div class="empty">The 2027 stage dates post here as soon as the circuit releases them.</div>'
      : '<p>' + esc(D.season.tournaments) + '</p><div class="empty">The tournament schedule posts here once the coach sets it.</div>';
    return '<section class="th"><div class="wrap th-in">' +
      '<p class="crumb"><a href="teams.html">Teams</a> / ' + gword(t) + '</p>' +
      '<div class="th-row"><span class="th-mark">' + esc(t.mark) + '</span><div><h1>' + esc(t.name) + '</h1><p>' + (t.sub ? esc(t.sub) + '. ' : '') + 'Coached by ' + esc(coachNames(t)) + '.</p></div></div>' +
      '<nav class="jump" aria-label="On this page"><a href="#roster">Roster</a><a href="#practice">Practice</a><a href="#schedule">Schedule</a></nav>' +
      '</div></section>' +

      (t.photo ? '<section class="sec sec-flush"><div class="wrap"><figure class="frame frame-wide"><img src="img/' + t.photo + '" width="1600" height="1200" alt="' + esc(t.name) + ' team photo"><figcaption>' + esc(t.photoCap) + '</figcaption></figure></div></section>' : '') +

      '<section class="sec" id="roster"><div class="wrap">' + secHead('Roster', ros.length ? ros.length + ' players' : 'Roster posts here') +
      (ros.length
        ? '<p class="lead">Tap a player to open their page.</p><div class="rgrid">' + ros.map(function (p) { return playerRow(p); }).join('') + '</div><p class="fine">Names as listed on this team\'s page at d1elite.com. Numbers, positions and grad years are added by the club.</p>'
        : '<div class="empty">This team is listed for the season but its roster is not posted yet. It appears here after tryouts.</div>') +
      '</div></section>' +

      '<section class="sec sec-tint" id="practice"><div class="wrap two">' +
      '<div>' + secHead('Practice', 'Three nights a week') +
      '<dl class="rows"><div><dt>Team practice</dt><dd>' + esc(b.practice) + '</dd></div><div><dt>Training</dt><dd>' + esc(b.training) + '</dd></div>' +
      '<div><dt>Gym</dt><dd>' + esc(gym.name) + ', ' + esc(gym.town) + '<br><a href="' + maps(gym) + '" target="_blank" rel="noopener">Directions</a></dd></div>' +
      (t.note ? '<div><dt>Note</dt><dd>' + esc(t.note) + '</dd></div>' : '') + '</dl>' +
      '<p class="fine">Times as posted on the team\'s page. No practice during Marysville spring break.</p>' +
      practiceLink(t, 'tlink') + '<p class="fine">' + PRACTICE_NOTE + '</p></div>' +
      '<div>' + secHead('Coaching', t.coaches.length > 1 ? 'Coaches' : 'Coach') + '<div class="rlist">' + coachHtml + '</div></div>' +
      '</div></section>' +

      '<section class="sec" id="schedule"><div class="wrap narrow">' + secHead('Schedule', 'Tournaments') + sched + '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="team.html?id=' + prev.id + '"><span>Previous team</span><strong>' + esc(prev.name) + '</strong></a><a href="team.html?id=' + next.id + '"><span>Next team</span><strong>' + esc(next.name) + '</strong></a></div></nav>';
  };

  P.players = function () {
    var withRoster = D.teams.filter(function (t) { return t.roster.length; });
    return pageHead('Players', 'The player board', PLAYERS.length + ' players from ' + withRoster.length + ' team rosters. College coaches: the high school teams come first. Tap a name to open the player\'s page.') +
      '<section class="sec"><div class="wrap">' +
      '<div class="tools"><label class="search"><span class="sr">Search players</span><input id="q" type="search" placeholder="Search a name" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Filter players"><button type="button" class="chip on" data-f="hs">High school</button><button type="button" class="chip" data-f="B">All boys</button><button type="button" class="chip" data-f="G">All girls</button><button type="button" class="chip" data-f="all">Everyone</button></div></div>' +
      '<p class="none" id="none" hidden>No player matches that name.</p>' +
      withRoster.map(function (t) {
        return '<div class="tgroup" data-g="' + t.g + '" data-level="' + t.level + '"><h2 class="tgroup-h"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a><span>' + esc(coachNames(t)) + '</span></h2>' +
          '<div class="rgrid">' + rosterOf(t.id).map(function (p) { return playerRow(p); }).join('') + '</div></div>' +
          SS.filter(function (S) { return S.after === t.id; }).map(sampleBoard).join('');
      }).join('') +
      SS.filter(function (S) { return !withRoster.some(function (t) { return t.id === S.after; }); }).map(sampleBoard).join('') +
      '<p class="fine">Names only, exactly as the club lists them on its own team pages. Nothing else about a player is shown unless the club posts it.' +
      (SS.length ? ' The ' + (SS.length > 1 ? 'exceptions are ' : 'one exception is ') + sNames() + ': ' + (SS.length > 1 ? 'their ' : 'its ') + sCount() + ' players are invented, to show a full player page.' : '') + '</p>' +
      '</div></section>';
  };

  P.player = function () {
    var smp = sp(qs.get('id'));
    if (smp) return samplePlayer(smp);
    var p = player(qs.get('id')) || PLAYERS[0];
    var t = team(p.team), ros = rosterOf(t.id), i = ros.indexOf(p);
    var prev = ros[(i + ros.length - 1) % ros.length], next = ros[(i + 1) % ros.length];
    var hs = t.level === 'hs';
    document.title = p.name + ', ' + t.name + ' | D-1 Elite Washington';
    return '<section class="plh"><div class="wrap">' +
      '<p class="crumb"><a href="teams.html">Teams</a> / <a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></p>' +
      '<div class="plh-row">' + qball(initials(p.name), 'qb-xl') + '<div><p class="kick kick-light">' + (hs ? 'Recruiting page' : 'Player page') + '</p><h1>' + esc(p.name) + '</h1>' +
      '<p class="plh-team"><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>' + (t.sub ? ', ' + esc(t.sub.toLowerCase()) : '') + '</p></div></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Profile', 'The basics') +
      '<dl class="rows"><div><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a></dd></div>' +
      '<div><dt>' + (t.coaches.length > 1 ? 'Coaches' : 'Coach') + '</dt><dd>' + esc(coachNames(t)) + '</dd></div>' +
      '<div><dt>Club</dt><dd>D-1 Elite Washington, Marysville</dd></div>' +
      (t.super24 ? '<div><dt>Circuit</dt><dd>Super 24 NXT Wave</dd></div>' : '') + '</dl>' +
      '<div class="slots">' + slot('Number', 'Added by the club') + slot('Position', 'Added by the club') + slot('Grad year', 'Added by the club') + '</div>' +
      '</div>' +
      '<div>' + secHead('Film', 'Highlight video') +
      '<div class="vslot"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 16l13 8-13 8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
      '<strong>Video goes here</strong><span>The family or the club pastes a highlight link and it plays on this page. Nothing is posted yet.</span></div>' +
      '<div class="mslot"><strong>Measurables and notes</strong><span>Left empty on purpose. Only what the family and the club choose to post appears here.</span></div>' +
      '</div></div></section>' +

      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Contact', hs ? 'College coaches' : 'Questions about this team') +
      '<p>' + (hs ? 'To ask about ' + esc(first(p.name)) + ', go through the club. Director Jared Stohl answers recruiting questions for every D-1 Elite player.' : 'Players are never contacted through this page. Reach the club and the director will get back to you.') + '</p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a><a class="btn btn-line" href="mailto:' + C.email + '">Email Jared</a></div>' +
      '<button class="copy" type="button" id="copy">Copy the link to this page</button></div>' +
      '<div>' + secHead('Teammates', esc(t.name)) + '<div class="mates">' + ros.filter(function (x) { return x !== p; }).map(function (x) { return '<a href="player.html?id=' + x.id + '">' + esc(x.name) + '</a>'; }).join('') + '</div></div>' +
      '</div></section>' +

      '<nav class="pn"><div class="wrap pn-in"><a href="player.html?id=' + prev.id + '"><span>Previous player</span><strong>' + esc(prev.name) + '</strong></a><a href="player.html?id=' + next.id + '"><span>Next player</span><strong>' + esc(next.name) + '</strong></a></div></nav>';
  };

  P.alumni = function () {
    var years = [];
    D.alumni.forEach(function (a) { if (years.indexOf(a.year) < 0) years.push(a.year); });
    return pageHead('Alumni', 'Where D-1 Elite players went next', D.alumni.length + ' alumni from the classes of 2022 through 2025, and the college each one went on to, as listed on the club\'s own alumni page. ' + D.alumni.filter(function (a) { return a.photo; }).length + ' of them are shown with their college roster photo.') +
      '<section class="sec" id="classes"><div class="wrap al">' +
      '<div class="al-list">' + years.map(function (y) {
        return '<div class="al-year"><h2><span>Class of</span>' + y + '</h2><ul>' + D.alumni.filter(function (a) { return a.year === y; }).map(function (a) {
          var meta = a.photo ? [a.num ? 'No. ' + a.num : '', a.pos, a.ht, a.season + ' roster'].filter(Boolean).join(' · ') : '';
          return '<li class="al-p">' + (a.photo ? '<img class="al-ph" src="img/alumni/' + a.photo + '" width="76" height="95" loading="lazy" alt="' + esc(a.name) + ', ' + esc(a.rosterSchool) + ' roster photo">' : '<span class="al-ph al-ph-0" aria-hidden="true">' + esc(initials(a.name)) + '</span>') +
            '<div><strong>' + esc(a.name) + '</strong><span>' + esc(a.college) + '</span>' + (meta ? '<span class="al-meta">' + esc(meta) + '</span>' : '') + (a.note ? '<span class="al-note">' + esc(a.note) + '</span>' : '') + (a.now ? '<em>' + esc(a.now) + '</em>' : '') +
            (a.url ? '<a class="al-link" href="' + a.url + '" target="_blank" rel="noopener">' + esc(a.linkLabel || 'College roster page') + ' ' + ARROW + '</a>' : '') + '</div></li>';
        }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      '<aside class="al-side"><figure class="frame frame-tall"><img src="img/alumni-college.jpg" width="900" height="1200" alt="Two D-1 Elite alumni holding their college jerseys after a game"><figcaption>Two alumni after a college game. Photo from the club\'s alumni page.</figcaption></figure>' +
      '<div class="note"><strong>Two of them came back to coach.</strong><p>Max Mayo (2024) coaches the Boys 6th Grade team and Luke Dobler (2022) coaches a 17U team.</p></div></aside>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap">' + secHead('From the club', 'Commitment days') +
      '<div class="posts">' + [
        ['commit-george-fox.jpg', 960, 960, 'Charlie Powers, committed to George Fox'],
        ['signing-dordt.jpg', 940, 788, 'Andrew Devries signing with Dordt'],
        ['commit-bates.jpg', 960, 960, 'Taras Fesiienko, committed to Bates'],
        ['alumni-argos.jpg', 1079, 1441, 'Three D-1 Elite alumni together at the University of Providence']
      ].map(function (p) { return '<figure><img src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" loading="lazy" alt="' + esc(p[3]) + '"><figcaption>' + esc(p[3]) + '</figcaption></figure>'; }).join('') + '</div>' +
      '<p class="fine">Graphics and photos from the club\'s own alumni page and gallery. Headshots above are each college\'s own roster photo, with a link to the roster page it came from. Number, position and height are as that roster lists them. Honors and season numbers under a name are from that school\'s own athletics site, or from the Northwest Athletic Conference statistics for the Everett and Bellevue players. Seasons still in progress are as of December 11, 2026.</p></div></section>' +
      cta('The next names on this page are on the player board', 'High school players each have a page a college coach can open.');
  };

  P.coaches = function () {
    var staff = D.coaches.filter(function (c) { return c.id !== 'jared-stohl'; });
    return pageHead('Coaches', 'Paid coaches. No parent coaches.', 'Each team has its own paid coach, and Jared Stohl oversees every team and every training.') +
      '<section class="sec" id="jared-stohl"><div class="wrap split">' +
      '<figure class="frame"><img src="img/stohl-portland.jpg" width="1013" height="804" alt="Jared Stohl, in purple for Portland, defending against Washington State"><figcaption>Jared Stohl, in purple for Portland, against Washington State. Photo from d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('Founder and Director', 'Jared Stohl') +
      '<p>Jared grew up in Marysville and played at Marysville Pilchuck High School, where he was a four year starter, a two time WesCo League Player of the Year and the school\'s all time leading scorer.</p>' +
      '<p>At the University of Portland he became the Pilots\' career leader in three pointers. He led all of NCAA Division I in three point percentage in 2009 to 10 at .478, was third in the nation the year before at .456, and was twice All WCC honorable mention.</p>' +
      '<p>After college he played one season as a professional in Germany. A back injury the next year ended his playing days, and he came home to Marysville to coach.</p></div></div>' +
      '<div class="wrap"><dl class="facts facts-4"><div><dt>.478</dt><dd>NCAA Division I leader in three point percentage, 2009 to 10</dd></div>' +
      '<div><dt>336</dt><dd>Career threes at Portland, on 754 attempts</dd></div>' +
      '<div><dt>10</dt><dd>Threes in one game against Idaho, a school and Chiles Center record</dd></div>' +
      '<div><dt>3rd</dt><dd>All time in the West Coast Conference for career threes</dd></div></dl>' +
      '<blockquote class="quote"><p>"I never had the size, strength or uncanny jumping ability. I had to make up for all of that with my ability to shoot the basketball. This was something that did not come naturally. I had to dedicate myself to it."</p><cite>Jared Stohl</cite></blockquote>' +
      '<div class="two jlist" id="ranking"><div>' + secHead('The list', 'One spot behind J.J. Redick') +
      '<p>The club\'s About page shows a top 25 ranking of college three point shooters. Jared is on it at number 11, with Kyle Korver and J.J. Redick above him and Stephen Curry four spots below.</p>' +
      '<div class="tbl-scroll"><table class="tbl tbl-list"><thead><tr><th>No.</th><th>Player</th><th>School</th><th>3PM</th><th>Pct</th></tr></thead><tbody>' + [
        [3, 'Kyle Korver', 'Creighton', 371, '.453'], [9, 'Fletcher Magee', 'Wofford', 351, '.4432'], [10, 'J.J. Redick', 'Duke', 457, '.4059'], [11, 'Jared Stohl', 'Portland', 336, '.4456'], [12, 'Ryan Wittman', 'Cornell', 377, '.4314'], [13, 'Jason Kapono', 'UCLA', 317, '.4465'], [15, 'Stephen Curry', 'Davidson', 414, '.4124']
      ].map(function (r) { return '<tr' + (r[0] === 11 ? ' class="me"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="fine">Seven of the 25 rows, copied from the ranking pictured on d1elite.com/about. The club\'s page does not say who published it.</p></div>' +
      '<div>' + secHead('At Portland', 'Four seasons, 126 games') +
      '<div class="jhead"><img src="img/alumni/jared-stohl.jpg" width="75" height="94" alt="Jared Stohl, University of Portland roster photo"><p>No. 20, guard, 6\'2". His senior year roster photo from portlandpilots.com.</p></div>' +
      '<div class="tbl-scroll"><table class="tbl"><thead><tr><th>Season</th><th>GP</th><th>Min</th><th>FG%</th><th>3P%</th><th>FT%</th><th>Pts</th></tr></thead><tbody>' + [
        ['2007 to 08', 30, '21.4', '44.2', '41.1', '69.2', '7.6'], ['2008 to 09', 32, '25.9', '47.7', '45.6', '84.4', '11.2'], ['2009 to 10', 32, '28.3', '46.3', '47.8', '91.7', '11.5'], ['2010 to 11', 32, '32.6', '43.3', '42.7', '89.2', '14.1']
      ].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="fine">Per game averages, from the career stats table pictured on d1elite.com/about.</p></div></div>' +
      '<p class="fine">Sources: the director\'s biography on d1elite.com (career total, WCC rank, Germany) and his University of Portland roster biography at portlandpilots.com (high school honors, .478 and .456 seasons, 10 threes against Idaho, All WCC honorable mention).</p></div></section>' +

      '<section class="sec sec-dark" id="story"><div class="wrap">' + secHead('His story', 'Elite is made, not born') +
      '<ol class="tl">' + [
        ['Second grade', 'Hours in the gym with his dad', 'His father Eric, who played at Peninsula College, starts him on shooting drills, often with a ball feeding machine.'],
        ['High school', 'Marysville Pilchuck', 'Four year starter, two time WesCo League Player of the Year, and the school\'s all time leading scorer.'],
        ['2007 to 08', 'A freshman record', 'Makes 58 threes in his first season at the University of Portland, a Pilots freshman record.'],
        ['January 2009', 'Nine threes, 33 points', 'Hits nine threes against San Francisco on the way to 89 for the season, third in the nation at .456.'],
        ['November 2009', '5 for 5 against UCLA', 'Makes all five of his threes in Portland\'s upset of UCLA at the 76 Classic.'],
        ['December 2009', 'Ten in one game', 'Ten threes against Idaho, a school and Chiles Center record at the time. He finishes the year at .478, the best in NCAA Division I.'],
        ['2011', '336 threes', 'Leaves Portland with 1,401 points and 336 threes in 126 games, then signs with the Crailsheim Merlins in Germany.'],
        ['Home', 'D-1 Elite', 'A back injury ends his playing days. He comes home to Marysville and starts a club for kids from 4th grade through high school.'],
        ['2019', 'The D-1 Shooter', 'Runs shooting clinics and small group workouts under that name. The summer clinic sells out.'],
        ['2026', 'Super 24 champions', 'D-1 Elite joins the NXT Wave Super 24 and wins a 2026 title.']
      ].map(function (r) { return '<li><span class="tl-when">' + r[0] + '</span><div><strong>' + r[1] + '</strong><p>' + r[2] + '</p></div></li>'; }).join('') +
      '<li class="tl-next"><span class="tl-when">Next</span><div><strong>All Net Shooting Lab</strong><p>Jared leads the training at a membership shooting gym planned for downtown Stanwood: five hoops, each with its own Dr Dish machine.</p><a class="tlink tlink-light" href="https://all-net-shooting-lab.vercel.app/" target="_blank" rel="noopener">See the sample site for the lab ' + ARROW + '</a></div></li></ol>' +
      '<p class="fine">Sources: The Herald of Everett, Athlete of the Week, December 4, 2009 (his father, the ball feeding machine, UCLA). His University of Portland roster biography (high school honors, records, the .456 and .478 seasons). Sports Reference (126 games, 1,401 points, 336 threes). Portland Pilots news, November 25, 2011 (Crailsheim). The club\'s own site and Jared\'s training page (the club, the clinics, the Super 24). allnetlab.com (the lab).</p></div></section>' +

      '<section class="sec sec-tint"><div class="wrap">' + secHead('Staff', 'The coaches') +
      '<div class="staff">' + staff.map(function (c) {
        var ts = teamsOf(c.id);
        return '<div class="st" id="' + c.id + '">' + (c.photo ? '<img class="st-ph" src="img/' + c.photo + '" width="64" height="80" loading="lazy" alt="' + esc(c.name) + '">' : qball(initials(c.name), 'qb-md')) + '<div><h3>' + esc(c.name) + '</h3><p class="st-role">' + esc(c.role) + '</p><p>' + esc(c.line) + '</p>' +
          (ts.length ? '<p class="st-teams">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</p>' : '<p class="st-teams"><span>Alternate coach</span></p>') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="fine">Coach notes are the club\'s own, from its 2026 coach list. Team assignments follow each team\'s page.</p></div></section>' +
      cta('Coached the way Jared was coached', 'The same concepts he was taught at Portland, at every grade.');
  };

  P.about = function () {
    var S = D.season;
    return pageHead('About', 'Play for each other', 'D-1 Elite teaches kids how to use basketball as a tool to further their education and become college athletes.') +
      '<section class="sec"><div class="wrap split">' +
      '<div>' + secHead('The program', 'What D-1 Elite is for') +
      '<p>Whether the goal is making varsity, playing in college, or being the best shooter on the team, D-1 Elite teaches the skills, character, work ethic and basketball IQ that get a player there.</p>' +
      '<p>Jared Stohl started the club for kids from 4th grade through high school after his own playing career. It is a registered nonprofit, and every class from 2022 through 2025 has players who went on to college programs.</p>' +
      '<a class="tlink" href="alumni.html">See the alumni ' + ARROW + '</a></div>' +
      '<figure class="frame"><img src="img/game-huddle.jpg" width="1400" height="946" alt="A D-1 Elite coach talking to his team during a timeout"><figcaption>Timeout. Photo from the club\'s gallery.</figcaption></figure>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Practice', 'What a practice looks like') +
      '<ol class="steps"><li><strong>Skill work, 20 to 30 minutes</strong><span>High level fundamentals that carry straight into games. College and pro players work on the same basics.</span></li>' +
      '<li><strong>Team work</strong><span>Plays, the motion offense, and defensive and offensive schemes.</span></li>' +
      '<li><strong>Live play, the last half</strong><span>Controlled scrimmage with coaching on the fly, the way a college practice runs. This is where players grow the most.</span></li></ol>' +
      '<p>The concepts are the ones Coach Jared was taught at Portland: the defensive principles taught at Virginia under Tony Bennett, and switching principles from Gonzaga under Mark Few.</p></div>' +
      '<div>' + secHead('The season', 'What families get') + ticks(S.covers) +
      '<dl class="rows"><div><dt>Season</dt><dd>' + esc(S.shape) + '</dd></div><div><dt>Tournaments</dt><dd>' + esc(S.tournaments) + '</dd></div>' +
      '<div><dt>Dues</dt><dd>' + esc(S.duesYouth) + ' ' + esc(S.duesTravel) + '</dd></div>' +
      '<div><dt>Not included</dt><dd>' + S.notCovered.map(esc).join('. ') + '.</dd></div>' +
      '<div><dt>Help with dues</dt><dd>' + esc(S.aid) + '</dd></div></dl>' +
      '<p class="fine">Costs and dates as posted by the club on ' + esc(C.asOf) + '. Tournament fees are not refunded for events a player misses.</p></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Players', 'What we expect from players') +
      ticks(['Play hard 100 percent of the time.', 'Do not complain to referees.', 'Be a great teammate. Encourage, communicate, and make your teammate better.', 'Show up on time, to practices and to tournaments. Multi sport athletes: tell your coach your schedule.', 'Learn the plays and the concepts. Be a student of the game.', 'Be coachable. Look the coach in the eye and do not talk back.']) +
      '<p class="fine">Attendance may affect playing time at the coach\'s discretion.</p></div>' +
      '<div>' + secHead('Parents', 'What we expect from parents') +
      ticks(['Do not coach your child from the sideline. Give the coach room to build a relationship with your player.', 'Do not yell at or talk down to referees. Let the coach work the officials.', 'Parents are welcome at practice. Save the coaching for the ride home.', 'Wait 24 hours after a game before raising a concern with a coach.']) +
      '<div class="note"><strong>Playing time</strong><p>It is earned, not guaranteed. A player who wants more should ask the coach first: "What do I need to work on to get more time?" If that does not settle it, come to Jared and he will look at film and go over strengths and weaknesses.</p></div></div>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap narrow">' + secHead('Gear', 'Team store') +
      '<p>The club runs a Nike team store for D-1 Elite apparel. The club collects jersey sizes and numbers at the start of the season.</p>' +
      '<a class="btn btn-line" href="store.html">Open the team store</a></div></section>' +
      cta('Ready to try out?', 'One tryout is required. Two is better.');
  };

  P.super24 = function () {
    var s24 = D.teams.filter(function (t) { return t.super24; });
    return pageHead('Super 24', '2026 Super 24 champions', 'D-1 Elite\'s high school boys play the Super 24 NXT Wave circuit, a high academic showcase series run by Hoopsource.') +
      '<section class="sec sec-flush"><div class="wrap"><figure class="frame frame-wide"><img src="img/champs-2026.jpg" width="1600" height="1200" alt="D-1 Elite players and coaches with the Super 24 trophy"><figcaption>2026 Super 24 champions. Photo from the club\'s home page.</figcaption></figure></div></section>' +
      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('The circuit', 'What the Super 24 is') +
      '<p>The Super 24 is a showcase series for high academic, high character players who can play college basketball and are often overlooked. Programs are invited by the circuit\'s board, and college coaches register to receive a coaches packet.</p>' +
      '<dl class="rows"><div><dt>Levels</dt><dd>Boys 17U, 16U and 15U</dd></div><div><dt>Format</dt><dd>Three stages. Teams that play all three are eligible for the circuit finals.</dd></div>' +
      '<div><dt>2026 stages</dt><dd>Beaverton, Oregon. Auburn, Washington. Beaverton, Oregon.</dd></div>' +
      '<div><dt>2027 stages</dt><dd>Dates post here when the circuit releases them.</dd></div></dl>' +
      '<p class="fine">Circuit facts from hoopsourcebasketball.com, where D-1 Elite is listed among the committed programs.</p>' +
      '<h3 class="h3">D-1 Elite\'s Super 24 teams</h3><div class="trows">' + s24.map(function (t) { return teamRow(t); }).join('') + '</div></div>' +
      '<div><figure class="flyer"><img src="img/super24-field.jpg" width="872" height="1114" alt="Circuit flyer announcing the 2025 to 2026 Super 24 NXT Wave field, with the D-1 Elite logo first"><figcaption>The circuit\'s own announcement of the 2025 to 2026 field. D-1 Elite is the first logo.</figcaption></figure></div>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap split">' +
      '<figure class="frame"><img src="img/champs-shirts.jpg" width="1400" height="1050" alt="D-1 Elite players holding up champions shirts at the Super 24"><figcaption>Champions shirts. Photo from the club\'s home page.</figcaption></figure>' +
      '<div>' + secHead('Girls', 'A circuit path for girls too') +
      '<p>The club\'s tryout sign up lists a 9th grade girls team on the Puma NXTPRO circuit alongside the 4th through 8th grade girls teams.</p>' +
      '<a class="tlink" href="tryouts.html">See tryout dates ' + ARROW + '</a></div></div></section>' +
      cta('College coaches', 'Every Super 24 player has a page on the player board.');
  };

  P.training = function () {
    var v = D.gyms.valley;
    return pageHead('Training', 'Learn to shoot from a shooter', 'Jared Stohl runs every training himself. Shooting is his specialty, and he also teaches drives, hesitations and footwork.') +
      '<section class="sec"><div class="wrap split">' +
      '<figure class="frame"><img src="img/training.jpg" width="1400" height="788" alt="Jared Stohl running a shooting workout with a player in a gym"><figcaption>Jared running a workout. Frame from the training video on d1elite.com.</figcaption></figure>' +
      '<div>' + secHead('Every week', 'Wednesday training') +
      '<p>Every D-1 Elite team trains on Wednesdays at Marysville Pilchuck High School, on top of its two team practices. It is part of the season, not an extra.</p>' +
      '<dl class="rows"><div><dt>4th to 7th grade</dt><dd>' + esc(D.blocks.early.training) + '</dd></div><div><dt>8th grade and up</dt><dd>' + esc(D.blocks.late.training) + '</dd></div></dl></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap split">' +
      '<div>' + secHead('Where it started', 'The D-1 Shooter clinics') +
      '<p>Before the Only Makes series, Jared ran his shooting clinics and small group workouts as The D-1 Shooter. The summer 2019 clinic sold out.</p>' +
      '<p>The promise on his training page then is the same one now: a quicker release, and a mind trained to only make shots.</p></div>' +
      '<figure class="frame"><img src="img/shooter-clinic.jpg" width="1440" height="1440" loading="lazy" alt="A gym full of players in red D-1 Shooter shirts, each holding a basketball, at a shooting clinic"><figcaption>A D-1 Shooter clinic, August 2019. Photo from Jared\'s training page on Instagram.</figcaption></figure>' +
      '</div></section>' +
      '<section class="sec sec-tint" id="plans"><div class="wrap two">' +
      '<div>' + secHead('Skills training', 'Monthly plans') +
      '<p>Skills training with Jared, sold by the month. Only 30 spots are offered.</p>' +
      plans() +
      '<p>Looking for small group training? Text Jared.</p>' +
      '<div class="btn-row"><a class="btn btn-line" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a></div>' +
      '<p class="fine">These are the club\'s real prices, as posted on its training page on ' + esc(C.asOf) + '. The sign up and the checkout are a sample, so nothing is charged.</p></div>' +
      '<div class="om"><img class="om-badge" src="img/only-makes-badge.png" width="520" height="520" alt="D1 Elite Only Makes Shooting Series badge">' +
      '<div><h3 class="h3">Only Makes Shooting Series</h3><p>A one month series built to transform a shot. Jared analyzes each player\'s form and gives feedback after day one. Every player has a number of makes to hit each week, and the count is tracked across the month. A performance shirt is included.</p></div></div>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Last series', 'August and September 2025') +
      '<dl class="rows"><div><dt>Who</dt><dd>5th grade and up, boys and girls</dd></div><div><dt>When</dt><dd>Wednesdays, 6:00 to 7:30 PM</dd></div>' +
      '<div><dt>Where</dt><dd>' + esc(v.name) + '<br>' + esc(v.addr) + '<br><a href="' + maps(v) + '" target="_blank" rel="noopener">Directions</a></dd></div>' +
      '<div><dt>Spots</dt><dd>18 per month. August sold out.</dd></div></dl>' +
      '<div class="empty">The next Only Makes series posts here when Jared sets the dates.</div>' +
      '<div class="notify" id="notify"><h3 class="h3">Tell me when the next series opens</h3>' +
      '<div class="fgrid"><div class="fld"><label for="n-name">Parent name</label><input id="n-name" type="text" autocomplete="name" aria-describedby="n-name-e"><p class="err" id="n-name-e" hidden></p></div>' +
      '<div class="fld"><label for="n-how">Email or mobile</label><input id="n-how" type="text" autocomplete="off" aria-describedby="n-how-e"><p class="err" id="n-how-e" hidden></p></div></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-solid" id="n-go">Tell me</button></div>' +
      '<div class="ok" id="n-ok" role="status" tabindex="-1" hidden><strong>This is a sample.</strong><p>On your real site this goes straight to the club, and Jared lets you know when the next series opens. Nothing was sent and nothing was saved.</p></div>' +
      '<p class="snote"><strong>Sample form.</strong> Nothing you type here is sent or saved.</p></div></div>' +
      '<figure class="flyer"><img src="img/only-makes-flyer.jpg" width="1400" height="788" alt="Only Makes Shooting Series flyer for August and September 2025"><figcaption>The club\'s flyer for the 2025 series.</figcaption></figure>' +
      '</div></section>' +
      '<section class="sec sec-dark" id="lab"><div class="wrap split">' +
      '<div>' + secHead('Coming to Stanwood', 'All Net Shooting Lab') +
      '<p>Jared also leads the training at All Net Shooting Lab, a membership shooting gym planned for downtown Stanwood. One half of the gym is five hoops that members reserve, each with its own Dr Dish machine and stat tracking. The other half is a half court for small group training and team rentals.</p>' +
      '<p>The lab has its own sample site, built to go with this one.</p>' +
      '<div class="btn-row"><a class="btn btn-light" href="https://all-net-shooting-lab.vercel.app/" target="_blank" rel="noopener">Open the lab sample site</a></div>' +
      '<p class="fine">As described on allnetlab.com.</p></div>' +
      '<dl class="facts facts-dark"><div><dt>5</dt><dd>Hoops members reserve, each with a Dr Dish machine</dd></div><div><dt>1,200</dt><dd>Shots an hour on a machine, the number the lab advertises</dd></div></dl>' +
      '</div></section>' +
      cta('Want in on the next series?', 'Text Jared and he will tell you when it opens.');
  };

  P.tryouts = function () {
    var T = D.tryouts, S = D.season;
    return pageHead('Tryouts', 'Tryouts for the next season', 'Two tryouts, a week apart. You need to make one. Tell the club you are coming and a coach will come watch you play for your school or feeder team first.') +
      '<section class="sec"><div class="wrap">' +
      T.sessions.map(function (s) {
        var g = D.gyms[s.gym];
        return '<div class="ts"><div class="ts-h"><span class="ts-n">' + s.n + '</span><div><h2>Tryout ' + s.n + '</h2><p>' + esc(g.name) + ', ' + esc(g.town) + ' <a href="' + maps(g) + '" target="_blank" rel="noopener">Directions</a></p></div></div>' +
          '<div class="ts-days">' + s.days.map(function (d) {
            return '<div class="ts-day"><h3>' + d.who + '<span>' + esc(d.date) + '</span></h3><dl class="rows rows-tight">' + d.slots.map(function (x, k) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '<br>' + tryLink(trySlot('t' + s.n + '-' + d.who.toLowerCase() + '-' + k)) + '</dd></div>'; }).join('') + '</dl></div>';
          }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Dates and times as posted on d1elite.com on ' + esc(C.asOf) + '. Check with the club before you travel.</p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="register.html">Sign up for tryouts</a><a class="btn btn-line" href="calendar.html">See the calendar</a><a class="btn btn-line" href="' + sms(C.phone) + '">Text a question</a></div>' +
      '</div></section>' +

      '<section class="sec sec-tint"><div class="wrap">' + secHead('Before you come', 'What to know') +
      '<div class="know">' + T.know.map(function (k) { return '<div><h3>' + esc(k[0]) + '</h3><p>' + esc(k[1]) + '</p></div>'; }).join('') + '</div>' +
      '<blockquote class="quote quote-sm"><p>"Please know this tryout has no bearing on your kid\'s success, and we do not always get it right."</p><cite>From the club\'s tryout notes</cite></blockquote>' +
      '</div></section>' +

      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('The season', 'If you make a team') +
      '<dl class="rows"><div><dt>Practice</dt><dd>Tuesdays and Thursdays in Marysville. 4th to 7th grade 6:00 to 7:30 PM, 8th to 11th grade 7:30 to 9:00 PM.</dd></div>' +
      '<div><dt>Training</dt><dd>Wednesdays, same times.</dd></div><div><dt>Season</dt><dd>' + esc(S.shape) + '</dd></div><div><dt>Tournaments</dt><dd>Seven.</dd></div></dl>' +
      '<a class="tlink" href="gyms.html">Gyms and practice times ' + ARROW + '</a></div>' +
      '<div>' + secHead('Cost', 'What it costs and covers') +
      '<dl class="rows"><div><dt>4th to 8th grade</dt><dd>' + esc(S.duesYouth) + '</dd></div><div><dt>Circuit travel teams</dt><dd>' + esc(S.duesTravel) + '</dd></div><div><dt>Tryout fee</dt><dd>' + T.fee + '</dd></div></dl>' +
      ticks(S.covers) + '<p class="fine">' + esc(S.aid) + ' Jerseys are not in the price, roughly $100 to $200. Costs as posted by the club.</p></div>' +
      '</div></section>' + cta('Let us know you are coming', 'It takes two minutes and it helps the coaches plan the groups.');
  };

  /* Tryout sign up: the player, then the tryouts that fit that player (from js/data.js), then a confirmation.
     A sample: nothing typed is sent or stored. There is no form element, so nothing can submit. */
  P.register = function () {
    var T = D.tryouts;
    var f = function (id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" aria-describedby="' + id + '-e"' + (extra || '') + '><p class="err" id="' + id + '-e" hidden></p></div>'; };
    var grades = [4, 5, 6, 7, 8, 9, 10, 11, 12];
    return pageHead('Tryout sign up', 'Let us know you want to try out', 'Tell the club you are coming and a coach will come watch you play on your high school or feeder team before tryouts start.') +
      '<section class="sec" id="signup"><div class="wrap form-wrap">' +
      '<div class="reg">' +
      '<ol class="stepper" id="stepper"><li class="on" aria-current="step"><b>1</b>The player</li><li><b>2</b>Your tryouts</li><li><b>3</b>Signed up</li></ol>' +

      '<div class="step" id="r1"><h2 tabindex="-1">The player</h2>' +
      '<div class="fgrid">' + f('r-first', 'Player first name', 'text', ' autocomplete="off"') + f('r-last', 'Player last name', 'text', ' autocomplete="off"') + '</div>' +
      '<h3 class="h3" id="who-h">Boy or girl</h3><div class="picks picks-2" role="radiogroup" aria-labelledby="who-h" aria-describedby="who-e">' +
      '<label class="pick"><input type="radio" name="who" value="B" id="r-boy"><span><strong>Boy</strong></span></label>' +
      '<label class="pick"><input type="radio" name="who" value="G" id="r-girl"><span><strong>Girl</strong></span></label></div>' +
      '<p class="err" id="who-e" hidden></p>' +
      '<div class="fgrid reg-more"><div class="fld"><label for="r-grade">Grade this year</label><select id="r-grade" aria-describedby="r-grade-e"><option value="">Choose</option>' +
      grades.map(function (g) { return '<option value="' + g + '">' + g + 'th grade</option>'; }).join('') + '</select><p class="err" id="r-grade-e" hidden></p></div>' +
      f('r-school', 'Current school or club team, if any', 'text', ' autocomplete="off"') + '</div>' +
      '<h3 class="h3">Parent or guardian</h3><div class="fgrid">' + f('r-parent', 'Parent or guardian name', 'text', ' autocomplete="name"') + f('r-email', 'Email', 'email', ' autocomplete="email"') + f('r-phone', 'Mobile', 'tel', ' autocomplete="tel"') + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-solid btn-big" id="r-to2">See my tryouts</button></div></div>' +

      '<div class="step" id="r2" hidden><h2 tabindex="-1">Your tryouts</h2><div id="r-slots"></div><p class="err" id="slots-e" hidden></p>' +
      '<div class="btn-row"><button type="button" class="btn btn-line" id="r-back">Back</button><button type="button" class="btn btn-solid btn-big" id="r-go">Sign up</button></div></div>' +

      '<div class="step" id="r3" hidden></div>' +
      '<p class="snote"><strong>Sample form.</strong> Nothing you type here is sent or saved.</p></div>' +

      '<aside class="form-side"><div class="note"><strong>What happens next</strong><p>Come to at least one tryout. Coaches call on Thursday and Friday, and teams are posted by Saturday morning.</p></div>' +
      '<div class="note"><strong>Bring</strong><p>A reversible jersey, a water bottle, your own ball, and ' + T.fee + ' if you have not paid ahead.</p></div>' +
      '<a class="tlink" href="tryouts.html">Tryout dates and times ' + ARROW + '</a></aside>' +
      '</div></section>';
  };

  P.gyms = function () {
    var order = ['mphs', 'mghs', 'valley'];
    return pageHead('Gyms and practice', 'Where and when we practice', 'Practices are in Marysville. Every team is in the gym three nights a week during the season.') +
      '<section class="sec"><div class="wrap">' + secHead('Practice times', 'By team') +
      '<div class="ptable" role="table" aria-label="Practice times by team"><div class="ptable-h" role="row"><span role="columnheader">Team</span><span role="columnheader">Team practice</span><span role="columnheader">Training</span></div>' +
      D.teams.map(function (t) {
        var b = D.blocks[t.block];
        return '<a class="ptable-r" role="row" href="team.html?id=' + t.id + '"><strong role="cell">' + esc(t.name) + '</strong><span role="cell"><i>Practice</i>' + esc(b.practice) + '</span><span role="cell"><i>Training</i>' + esc(b.training) + '</span></a>';
      }).join('') + '</div>' +
      '<p class="fine">All at Marysville Pilchuck High School, as posted on each team\'s page. No practice during Marysville spring break. The 16U team has no team practice in June, only Wednesday training.</p>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap">' + secHead('Gyms', 'Where to go') +
      '<div class="gyms">' + order.map(function (k) {
        var g = D.gyms[k];
        return '<div class="gym"><h3>' + esc(g.name) + '</h3><p class="gym-town">' + esc(g.addr || g.town) + '</p><p>' + esc(g.use) + '</p><a class="btn btn-line" href="' + maps(g) + '" target="_blank" rel="noopener">Directions</a></div>';
      }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap split"><figure class="frame"><img src="img/game-jumper.jpg" width="1400" height="933" alt="A D-1 Elite player shooting a jump shot in a game"><figcaption>Game day. Photo from the club\'s gallery.</figcaption></figure>' +
      '<div>' + secHead('Game days', 'Tournaments') + '<p>' + esc(D.season.tournaments) + '</p><p>Each team\'s tournament schedule posts on its own team page.</p><a class="tlink" href="teams.html">Find your team ' + ARROW + '</a></div></div></section>';
  };

  P.photos = function () {
    return pageHead('Photos', 'D-1 Elite in the gym', 'Photos from the club\'s own gallery, shown whole.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photos.map(function (p) {
        return '<figure><img src="img/' + p.f + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" alt="' + esc(p.cap) + '"><figcaption>' + esc(p.cap) + '</figcaption></figure>';
      }).join('') + '</div><p class="fine">On the real site, coaches add photos from their phone after each tournament.</p></div></section>';
  };

  P.contact = function () {
    return pageHead('Contact', 'Talk to Jared', 'Questions about joining a team, tryouts or training go straight to the director.') +
      '<section class="sec"><div class="wrap two">' +
      '<div>' + secHead('Director', 'Jared Stohl') +
      '<dl class="rows"><div><dt>Text or call</dt><dd><a href="' + sms(C.phone) + '">' + esc(C.phone) + '</a><br>' + esc(C.phoneNote) + '</dd></div>' +
      '<div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + esc(C.email) + '</a></dd></div>' +
      '<div><dt>Scheduling</dt><dd>Assistant Director Joe Fridrich oversees all scheduling.</dd></div>' +
      '<div><dt>Home gym</dt><dd>' + esc(D.gyms.mphs.name) + ', ' + esc(D.gyms.mphs.town) + '</dd></div></dl>' +
      '<div class="btn-row"><a class="btn btn-solid" href="' + sms(C.phone) + '">Text Jared</a><a class="btn btn-line" href="' + tel(C.phone) + '">Call</a><a class="btn btn-line" href="mailto:' + C.email + '">Email</a></div></div>' +
      '<div>' + secHead('Follow', 'Updates') + '<p>The club posts updates on Instagram and Facebook.</p>' +
      '<div class="rlist"><a class="crow" href="' + C.instagram + '" target="_blank" rel="noopener"><span class="prow-main"><strong>Instagram</strong><span>d1elitebasketball</span></span>' + ARROW + '</a>' +
      '<a class="crow" href="' + C.facebook + '" target="_blank" rel="noopener"><span class="prow-main"><strong>Facebook</strong><span>d1elitebasketball</span></span>' + ARROW + '</a>' +
      '<a class="crow" href="store.html"><span class="prow-main"><strong>Team store</strong><span>Uniforms, hoodies, tees and more</span></span>' + ARROW + '</a></div>' +
      '<div class="note"><strong>Help with dues</strong><p>' + esc(D.season.aid) + '</p></div></div>' +
      '</div></section>' + cta('Thinking about trying out?', 'Sign up and a coach will come watch you play first.');
  };

  /* the Sample page: both invented teams, every invented player, and what a full page holds */
  P.sample = function () {
    var title = 'A full team and player page, filled in';
    if (!SS.length) return pageHead('Sample', title) + '<section class="sec"><div class="wrap"><div class="empty">The sample teams did not load. Reload the page.</div></div></section>';
    var hsS = SS.filter(function (S) { return S.team.level === 'hs'; })[0] || SS[0];
    var omS = SS.filter(function (S) { return S.players[0].makes; })[0];
    var tm = 'team.html?id=' + hsS.team.id, pl = plink(hsS.x.lead.tpp);
    var gives = [
      ['A box score for every game', 'Tap any game on the team page and its box score opens.', tm + '#results'],
      ['Team leaders with faces', 'Points, rebounds, assists, steals and threes, each with a portrait.', tm + '#leaders'],
      ['A three point board', 'Every shooter ranked by percentage, with a minimum attempts rule.', tm + '#threes'],
      ['Shot charts by zone', 'Paint, mid range, both corners and above the break, for the team and for each player.', pl + '#shots'],
      ['A page for every player', 'Averages, shooting splits, a game log and photos, all on one link.', pl + '#profile']
    ];
    if (omS) gives.push(['An Only Makes tracker', 'Weekly makes against a weekly target, with Wednesday training attendance.', plink(omS.x.lead.tpp) + '#makes']);
    return pageHead('Sample', title, SS.length + ' invented teams and ' + sCount() + ' invented players. Every record, average and leader on their pages is added up from box scores.') +
      '<section class="sec"><div class="wrap">' +
      '<p class="hub-p">The club\'s real teams are on this site by name only, because names are all the club publishes. So the ' + (['', 'one team', 'two teams', 'three teams'][SS.length] || SS.length + ' teams') + ' below ' + (SS.length === 1 ? 'is' : 'are') + ' invented, to show what a full team page and a full player page look like. Your real rosters and results drop in the same way.</p>' +
      '<div class="hteams" id="teams">' + SS.map(function (S) {
        var T = S.team, X = S.x;
        return '<div class="hteam">' + shot(S.photo, T.name + ' team photo', 'Team photo') +
          '<div class="hteam-b"><p class="kick">' + qball('', 'qb-xs') + esc(T.sub) + stag() + '</p><h2>' + esc(T.name) + '</h2>' +
          '<p class="hteam-rec">' + X.w + ' and ' + X.l + '</p>' +
          '<p>' + T.season + ' record. ' + X.titles.length + ' tournament ' + (X.titles.length === 1 ? 'title' : 'titles') + ', ' + X.games.length + ' games, ' + S.players.length + ' players.</p>' +
          '<a class="btn btn-solid" href="team.html?id=' + T.id + '" aria-label="Open the ' + esc(T.name) + ' team page">Open the team page</a></div></div>';
      }).join('') + '</div></div></section>' +

      '<section class="sec sec-tint" id="faces"><div class="wrap">' + sHead('Players', sCount() + ' sample players') +
      '<p class="lead">Tap a face to open the player page.</p>' +
      SS.map(function (S) {
        return '<h3 class="h3">' + esc(S.team.name) + '</h3><div class="wall">' + S.players.map(function (p) {
          return '<a class="wf" href="' + plink(p) + '">' + face(p, 'face-w') + '<strong>' + esc(p.name) + '</strong><span>No. ' + p.num + ' · ' + esc(S.team.mark) + '</span></a>';
        }).join('') + '</div>';
      }).join('') +
      '<p class="fine">Every player here is invented, and the portraits are generated pictures of nobody.</p></div></section>' +

      '<section class="sec" id="gives"><div class="wrap">' + secHead('What you get', 'What a full page gives you') +
      '<div class="rgrid">' + gives.map(function (g) {
        return '<a class="crow" href="' + g[2] + '"><span class="prow-main"><strong>' + g[0] + '</strong><span>' + g[1] + '</span></span>' + ARROW + '</a>';
      }).join('') + '</div>' +
      '<p class="fine">Each line opens that part of a sample page.</p></div></section>';
  };

  P.store = function () {
    if (!ST) return storeDown('Team store');
    return '<section class="ph"><div class="wrap"><p class="kick">' + qball('', 'qb-xs') + 'Store</p><h1>Team store</h1>' +
      '<p class="ph-sub">Uniforms, practice gear and club apparel for players, parents and fans.</p>' + storeLine('sline') + '</div></section>' +
      '<section class="sec"><div class="wrap">' +
      '<div class="chips" role="group" aria-label="Filter the store"><button type="button" class="chip on" data-f="all">All</button>' +
      ST.groups.map(function (g) { return '<button type="button" class="chip" data-f="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div>' +
      '<div class="pgrid" id="pgrid">' + ST.items.map(pcard).join('') + '</div>' +
      '<p class="fine">' + ST.items.length + ' items. Every price here is a sample price.</p>' +
      '<div class="note"><strong>The club\'s real store</strong><p>D-1 Elite sells its gear today through a team store run by GearUp Sports.</p>' +
      '<a class="tlink" href="' + C.gearStore + '" target="_blank" rel="noopener">Open the club\'s GearUp store ' + ARROW + '</a></div>' +
      '</div></section>';
  };

  P.item = function () {
    if (!ST) return storeDown('Team store');
    var it = sitem(qs.get('id')) || ST.items[0];
    var group = ST.groups.filter(function (g) { return g[0] === it.group; })[0][1];
    var others = ST.items.filter(function (x) { return x !== it && x.group === it.group; }).concat(ST.items.filter(function (x) { return x.group !== it.group; })).slice(0, 4);
    document.title = it.name + ' | D-1 Elite Washington team store';
    var sizes = it.sizes.length
      ? '<div class="opt"><p class="opt-h" id="size-h">Size</p><div class="sizes" role="group" aria-labelledby="size-h">' + it.sizes.map(function (k) {
        return '<div class="sz-row"><span>' + (k === 'youth' ? 'Youth' : 'Adult') + '</span><div>' + ST.sizes[k].map(function (s) {
          return '<button type="button" class="sz" aria-pressed="false" data-size="' + s[0] + '" aria-label="' + s[0] + '">' + s[1] + '</button>';
        }).join('') + '</div></div>';
      }).join('') + '</div><p class="err" id="size-e" hidden>Pick a size.</p></div>'
      : '<div class="opt"><p class="opt-h">Size</p><p class="one">One size</p></div>';
    var fields = (it.num ? '<div class="fld"><label for="pnum">Jersey number' + (it.num === 'may' ? ', if you want one' : '') + '</label><input id="pnum" type="text" inputmode="numeric" maxlength="2" autocomplete="off" aria-describedby="pnum-e"><p class="err" id="pnum-e" hidden></p></div>' : '') +
      (it.last ? '<div class="fld"><label for="plast">Last name on the back</label><input id="plast" type="text" maxlength="14" autocomplete="off" autocapitalize="characters" aria-describedby="plast-e"><p class="err" id="plast-e" hidden></p></div>' : '');
    return storeHead(esc(it.name), '<a href="store.html">Store</a> / ' + group) +
      '<section class="sec"><div class="wrap two">' +
      '<div>' + pic(it, 'pic-big', true, false) + '</div>' +
      '<div class="item">' + '<p class="price">' + usd(it.price) + stag('Sample price') + '</p>' +
      '<p>' + esc(it.text) + '</p>' + sizes +
      (fields ? '<div class="opt"><div class="fgrid">' + fields + '</div></div>' : '') +
      '<div class="opt"><p class="opt-h">Quantity</p>' + qtyBox(1) + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-solid btn-big" id="add">Add to bag</button></div>' +
      '<div class="ok" id="added" role="status" tabindex="-1" hidden><strong>Added to your bag</strong><p id="added-t"></p>' +
      '<div class="btn-row"><a class="btn btn-solid" href="bag.html">View bag</a><a class="btn btn-line" href="store.html">Keep shopping</a></div></div>' +
      storeLine('snote') + '</div>' +
      '</div></section>' +
      '<section class="sec sec-tint"><div class="wrap">' + secHead('Team store', 'More from the store') +
      '<div class="pgrid">' + others.map(pcard).join('') + '</div></div></section>';
  };

  P.bag = function () {
    if (!ST) return storeDown('Your bag');
    return storeHead('Your bag', '<a href="store.html">Store</a> / Bag') +
      '<section class="sec"><div class="wrap" id="bag">' + bagBody(qs.get('ship') === '1') + '</div></section>';
  };

  P.checkout = function () {
    if (!ST) return storeDown('Check out');
    var gear = hasGear(), ship = gear && qs.get('ship') === '1';
    /* a bag with only the tryout fee or a training plan is not a store order, so the top of the page says so */
    var head = gear || !bagGet().length ? storeHead('Check out', '<a href="store.html">Store</a> / <a href="bag.html">Bag</a> / Check out')
      : storeHead('Check out', '<a href="bag.html">Bag</a> / Check out', 'Tryouts and training');
    if (!bagGet().length) return head + '<section class="sec"><div class="wrap"><div class="empty">Your bag is empty, so there is nothing to check out.</div><div class="btn-row"><a class="btn btn-solid" href="store.html">Back to the store</a></div></div></section>';
    var f = function (id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" aria-describedby="' + id + '-e"' + (extra || '') + '><p class="err" id="' + id + '-e" hidden></p></div>'; };
    return head +
      '<section class="sec"><div class="wrap co">' +
      '<div class="co-main">' +
      '<ol class="stepper" id="stepper"><li class="on" aria-current="step"><b>1</b>Who is this for</li><li><b>2</b>Payment</li><li><b>3</b>Review</li></ol>' +

      '<div class="step" id="s1"><h2 tabindex="-1">Who is this for</h2><div class="fgrid">' +
      f('c-parent', 'Parent or guardian name', 'text', ' autocomplete="name"') + f('c-email', 'Email', 'email', ' autocomplete="email"') +
      f('c-phone', 'Mobile', 'tel', ' autocomplete="tel"') + f('c-player', 'Player name', 'text', ' autocomplete="off"') +
      '<div class="fld"><label for="c-team">Player\'s team</label><select id="c-team" aria-describedby="c-team-e"><option value="">Choose</option><option value="none">Not on a team yet</option>' +
      D.teams.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select><p class="err" id="c-team-e" hidden></p></div></div>' +
      (gear ? '<h3 class="h3">Pick up or shipping</h3>' + delivery(ship) +
        '<div class="fgrid addr" id="addr"' + (ship ? '' : ' hidden') + '>' + f('c-street', 'Street address', 'text', ' autocomplete="street-address"') + f('c-city', 'City', 'text', ' autocomplete="address-level2"') +
        f('c-state', 'State', 'text', ' autocomplete="address-level1" maxlength="2" autocapitalize="characters"') + f('c-zip', 'ZIP code', 'text', ' autocomplete="postal-code" inputmode="numeric" maxlength="5"') + '</div>' : '') +
      '<div class="btn-row"><button type="button" class="btn btn-solid btn-big" id="to2">Continue to payment</button></div></div>' +

      '<div class="step" id="s2" hidden><h2 tabindex="-1">Payment</h2>' +
      '<div class="picks" role="radiogroup" aria-label="How to pay">' +
      '<label class="pick"><input type="radio" name="pay" value="card" id="pay-card"><span><strong>Card</strong><em>Pay now with a card.</em></span></label>' +
      '<label class="pick"><input type="radio" name="pay" value="venmo" id="pay-venmo"><span><strong>Venmo</strong><em>Pay the club at ' + esc(C.venmo) + '.</em></span></label></div>' +
      '<p class="err" id="pay-e" hidden></p>' +
      '<div class="cardslot" id="card-box" hidden><svg viewBox="0 0 48 34" width="56" height="40" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="31" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 10.5h45M8 23h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
      '<strong>The secure card form loads here</strong><span>On your real store this box is filled by the club\'s payment company, so card details go straight to them and never touch this site. This sample takes no card.</span></div>' +
      '<div class="note" id="venmo-box" hidden><strong>Venmo ' + esc(C.venmo) + '</strong><p>On your real store the family sends the total to ' + esc(C.venmo) + ' with the order number in the note, and the club marks the order paid when it arrives. This is a sample, so please do not send anything.</p></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-line" id="back1">Back</button><button type="button" class="btn btn-solid btn-big" id="to3">Continue to review</button></div></div>' +

      '<div class="step" id="s3" hidden><h2 tabindex="-1">Review</h2><div id="rev"></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-line" id="back2">Back</button><button type="button" class="btn btn-solid btn-big" id="place">Place sample order</button></div></div>' +

      '<div class="step" id="done" hidden></div>' + storeLine('snote') + realNote() + '</div>' +

      '<aside class="sum" id="side"><h2>Your order</h2><div id="side-in">' + bagLines(false) + totals(ship) + '</div></aside>' +
      '</div></section>';
  };

  /* the calendar: the club's posted dates, and a practice week, for everyone or for one team */
  P.calendar = function () {
    var t = team(qs.get('team'));
    return pageHead('Calendar', 'Tryouts, dues dates and practice nights', 'All of it as the club posts it. Pick a team to see only what applies to that player, then put it in your phone.') +
      '<section class="cal-top"><div class="wrap"><div class="fld"><label for="cal-team">Find my team</label><select id="cal-team"><option value="">All teams</option>' +
      D.teams.map(function (x) { return '<option value="' + x.id + '"' + (x === t ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></div></div></section>' +
      '<div id="cal">' + calBody(t) + '</div>';
  };

  /* A page for the club director only: where the best parts are, and what is real. It is not in the menu. */
  P.tour = function () {
    var hsS = SS.filter(function (S) { return S.team.level === 'hs'; })[0] || SS[0];
    var mine = team('b17-stohl') || D.teams[0];
    var stops = [
      ['Your story, from second grade to the Super 24', 'A timeline of your career on the Coaches page, with its sources underneath.', 'coaches.html#story'],
      ['Your row in the top 25 shooters list', 'Seven rows of the ranking picture from your About page, rebuilt as a real table, with your row in purple.', 'coaches.html#ranking'],
      [D.alumni.length + ' alumni, with college photos and results', 'Every name from your alumni page, ' + D.alumni.filter(function (a) { return a.photo; }).length + ' of them with a college roster photo, and results where the school posts them.', 'alumni.html#classes'],
      ['Your own 17U team, roster and practice times', 'Each of your ' + D.teams.length + ' teams has a page like this one, and every player on it has a page too.', 'team.html?id=' + mine.id + '#roster'],
      ['A calendar that goes straight into a phone', 'Tryout days, dues dates and practice nights, each with an Add to my calendar button.', 'calendar.html#dates'],
      ['A tryout sign up that knows the real slots', 'A family picks boy or girl and a grade, and sees only the tryout times that fit.', 'register.html#signup'],
      ['Training sign up at your real prices', 'Your two monthly plans, each with a Sign up button that leads into the checkout.', 'training.html#plans']
    ];
    if (ST) stops.push(['A team store with a bag and checkout', ST.items.length + ' sample items, a bag, and a three step checkout that takes no card.', 'store.html']);
    if (hsS) {
      stops.push(['Two sample teams, completely filled in', 'Box scores, leaders and a three point board, so you can see a full team page.', 'sample.html#teams']);
      stops.push(['A player page with a shot chart', 'Season averages, shooting splits and a zone shot chart for one sample player.', plink(hsS.x.lead.tpp) + '#shots']);
    }
    stops.push(['All Net Shooting Lab, linked from your site', 'The lab has its own sample site, and the Training page sends people to it.', 'training.html#lab']);
    var real = [
      'The ' + D.teams.length + ' teams, and which coach has each one',
      'The rosters, by name only: ' + PLAYERS.length + ' players',
      'The coaches, and the club\'s note on each',
      'The ' + D.alumni.length + ' alumni, their colleges and their college results',
      'Tryout days, times and gyms, and the ' + D.tryouts.fee + ' fee',
      'Practice and training times, and the home gym',
      'The two dues dates and the dues',
      'The two training plans and their prices',
      'Your story and your Portland numbers',
      'The photos: from your site, your training page on Instagram and each college\'s roster page'
    ];
    var fake = [];
    if (SS.length) fake.push('The ' + (SS.length === 2 ? 'two' : SS.length) + ' sample teams and their ' + sCount() + ' players: names, portraits, scores and every stat',
      'The tournaments, opponents and results on the sample team pages', 'The Only Makes tracker numbers on the girls sample pages');
    if (ST) fake.push('The ' + ST.items.length + ' store items, their pictures and the gear prices', 'The ' + usd(ST.ship.fee) + ' shipping fee');
    fake.push('Every checkout, sign up form and order number. Nothing is sent and no card is charged',
      'The week the practice calendar file starts. The club posts the nights and the times, not the first date');
    return pageHead('For the director', 'A two minute tour', 'This page is for the club director. It is not part of the public site.') +
      '<section class="sec"><div class="wrap">' + secHead('The tour', stops.length + ' stops') +
      '<p class="lead">Tap a stop. Each one opens the exact part of the site it describes.</p>' +
      '<ol class="tour">' + stops.map(function (x, k) {
        return '<li><a href="' + x[2] + '"><b>' + (k + 1) + '</b><span class="tour-m"><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1]) + '</span></span>' + ARROW + '</a></li>';
      }).join('') + '</ol></div></section>' +
      '<section class="sec sec-tint"><div class="wrap two">' +
      '<div>' + secHead('Your facts', 'Real, from your site and public pages') + ticks(real) + '</div>' +
      '<div>' + secHead('Made up', 'Sample, made up to show the page') + ticks(fake) +
      '<p class="fine">Every sample part carries a "Sample" tag on the page itself.</p></div>' +
      '</div></section>';
  };

  /* ---------- draw ---------- */
  var body = (P[page] || P.home)();
  app.innerHTML = header() + '<main id="main">' + body + '</main>' + footer();

  /* ---------- wiring ---------- */
  var menuBtn = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  menuBtn.addEventListener('click', function () {
    var open = sheet.hidden;
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  function norm(s) { return s.toLowerCase().replace(/[^a-z0-9 ]/g, ''); }

  if (page === 'teams') {
    var f = 'all', q = document.getElementById('q'), none = document.getElementById('none');
    var apply = function () {
      var term = norm(q.value.trim()), shown = 0;
      document.querySelectorAll('.tgroup').forEach(function (grp) {
        var any = 0;
        grp.querySelectorAll('.trow').forEach(function (row) {
          var t = team(row.getAttribute('href').split('id=')[1]);
          var okF = f === 'all' || (f === 'hs' ? t.level === 'hs' : t.g === f);
          var hit = '', okQ = !term;
          if (term) {
            if (norm(t.name + ' ' + coachNames(t)).indexOf(term) > -1) okQ = true;
            var m = t.roster.filter(function (n) { return norm(n).indexOf(term) > -1; });
            if (m.length) { okQ = true; hit = m.slice(0, 3).join(', ') + (m.length > 1 ? ' play here' : ' plays here'); }
          }
          var old = row.querySelector('.trow-hit');
          if (old) old.remove();
          if (hit) { var s = document.createElement('span'); s.className = 'trow-hit'; s.textContent = hit; row.querySelector('.trow-main').appendChild(s); }
          var on = okF && okQ;
          row.hidden = !on;
          if (on) { any++; shown++; }
        });
        grp.hidden = !any;
      });
      /* the sample card follows the same filter and search: it shows if any sample team matches */
      var card = document.getElementById('scard');
      if (card) {
        var okS = SS.some(function (S) {
          return (f === 'all' || f === S.team.g || f === S.team.level) && (!term || norm(S.team.name + ' ' + S.players.map(function (p) { return p.name; }).join(' ')).indexOf(term) > -1);
        });
        card.hidden = !okS;
        if (okS) shown++;
      }
      none.hidden = shown > 0;
    };
    q.addEventListener('input', apply);
    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on'); f = c.getAttribute('data-f'); apply();
      });
    });
  }

  if (page === 'players') {
    var pf = 'hs', pq = document.getElementById('q'), pnone = document.getElementById('none');
    var papply = function () {
      var term = norm(pq.value.trim()), shown = 0;
      document.querySelectorAll('.tgroup').forEach(function (grp) {
        var g = grp.getAttribute('data-g'), lv = grp.getAttribute('data-level');
        /* a typed name searches everyone, whatever chip is on */
        var okF = term ? true : (pf === 'all' || (pf === 'hs' ? lv === 'hs' : g === pf));
        var any = 0;
        grp.querySelectorAll('.prow').forEach(function (row) {
          var on = okF && (!term || norm(row.querySelector('strong').textContent).indexOf(term) > -1);
          row.hidden = !on;
          if (on) { any++; shown++; }
        });
        grp.hidden = !any;
      });
      pnone.hidden = shown > 0;
    };
    pq.addEventListener('input', papply);
    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on'); pf = c.getAttribute('data-f'); papply();
      });
    });
    papply();
  }

  if (page === 'player') {
    var cp = document.getElementById('copy');
    cp.addEventListener('click', function () {
      var done = function () { cp.textContent = 'Link copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, function () { cp.textContent = location.href; });
      else cp.textContent = location.href;
    });
  }

  /* the home screen card: phones only (css), not when the site already runs from the home screen, not after "Not now" */
  if (page === 'home') {
    (function () {
      var card = document.getElementById('a2hs'), no = false;
      if (!card) return;
      var alone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
      try { no = window.sessionStorage.getItem('d1home') === '1'; } catch (e) { no = false; }
      card.hidden = alone || no;
      document.getElementById('a2hs-x').addEventListener('click', function () {
        card.hidden = true;
        try { window.sessionStorage.setItem('d1home', '1'); } catch (e) { /* hidden for this page at least */ }
      });
    })();
  }

  if (page === 'calendar') {
    var calSel = document.getElementById('cal-team');
    var calDraw = function () { document.getElementById('cal').innerHTML = calBody(team(calSel.value)); };
    calSel.addEventListener('change', function () {
      calDraw();
      /* keep the choice in the address, so a reload or a shared link shows the same team. The page does not reload. */
      try { window.history.replaceState(null, '', 'calendar.html' + (team(calSel.value) ? '?team=' + calSel.value : '')); } catch (e) { /* the page still works */ }
    });
    /* a browser can bring the page back with the old choice still in the box: draw what the box says */
    if (window.addEventListener) window.addEventListener('pageshow', function () { if ((team(calSel.value) || null) !== (calNow || null)) calDraw(); });
  }

  /* Tryout sign up. What is typed is kept in one variable while the page is open, and forgotten at the end. Nothing is sent. */
  if (page === 'register') {
    (function () {
      var el = function (id) { return document.getElementById(id); };
      var kid = null;
      var show = function (n) {
        ['r1', 'r2', 'r3'].forEach(function (id, k) { el(id).hidden = k !== n - 1; });
        document.querySelectorAll('#stepper li').forEach(function (li, k) {
          li.className = k === n - 1 ? 'on' : (k < n - 1 ? 'done' : '');
          if (k === n - 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        });
        var h = el('r' + n).querySelector('h2');
        if (h) h.focus();
      };
      var picked = function (box) { box.parentNode.className = 'pick' + (box.checked ? ' on' : ''); };
      document.querySelectorAll('input[name="who"]').forEach(function (r) {
        r.addEventListener('change', function () { picked(el('r-boy')); picked(el('r-girl')); el('who-e').hidden = true; });
      });
      /* a browser can bring the page back with a choice still ticked: show it */
      if (window.addEventListener) window.addEventListener('pageshow', function () { picked(el('r-boy')); picked(el('r-girl')); });

      /* step 1: the player, then the slots that fit */
      el('r-to2').addEventListener('click', function () {
        var v = {}, bad = null;
        var chk = function (id, test, msg) {
          var x = el(id).value.trim();
          v[id] = x;
          if (!mark(id, test(x), msg) && !bad) bad = el(id);
        };
        chk('r-first', function (x) { return x.length > 0; }, 'Enter the player\'s first name.');
        chk('r-last', function (x) { return x.length > 1; }, 'Enter the player\'s last name.');
        v.g = el('r-boy').checked ? 'B' : (el('r-girl').checked ? 'G' : '');
        el('who-e').textContent = v.g ? '' : 'Choose boy or girl.'; el('who-e').hidden = !!v.g;
        if (!v.g && !bad) bad = el('r-boy');
        chk('r-grade', function (x) { return /^\d+$/.test(x); }, 'Choose the grade.');
        chk('r-parent', function (x) { return x.length > 1; }, 'Enter the parent or guardian\'s name.');
        chk('r-email', function (x) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x); }, 'Enter an email address, like name@example.com.');
        chk('r-phone', function (x) { var d = x.replace(/\D/g, ''); return d.length === 10 || (d.length === 11 && d.charAt(0) === '1'); }, 'Enter a 10 digit mobile number.');
        if (bad) { bad.focus(); return; }
        kid = v;
        var slots = slotsFor(v.g, +v['r-grade']), kids = v.g === 'G' ? 'girls' : 'boys';
        el('r-slots').innerHTML = slots.length
          ? '<p>' + esc(D.tryouts.know[0][1]) + '</p><p class="fine">From the club\'s tryout notes. These are the times for ' + kids + ' in ' + v['r-grade'] + 'th grade.</p>' +
            '<div class="picks" role="group" aria-label="Your tryouts">' + slots.map(function (x) {
              return '<label class="pick"><input type="checkbox" value="' + x.key + '" id="slot-' + x.key + '"><span><strong>Tryout ' + x.n + ': ' + esc(x.date) + '</strong>' +
                '<em>' + esc(x.time) + ', ' + esc(x.label) + '.<br>' + esc(x.gym.name) + ', ' + esc(x.gym.town) + '.</em></span></label>';
            }).join('') + '</div>'
          : '<div class="empty">The club has not posted a tryout time for ' + kids + ' in ' + v['r-grade'] + 'th grade. Text Jared and he will tell you where to go.</div>' +
            '<div class="btn-row"><a class="btn btn-line" href="' + sms(C.phone) + '">Text ' + esc(C.phone) + '</a></div>';
        el('r-go').hidden = !slots.length;
        el('slots-e').hidden = true;
        show(2);
      });
      el('r-slots').addEventListener('change', function (e) {
        if (e.target.type === 'checkbox') { picked(e.target); el('slots-e').hidden = true; }
      });
      el('r-back').addEventListener('click', function () { show(1); });

      /* step 2: at least one tryout, then the confirmation */
      el('r-go').addEventListener('click', function () {
        var mine = [], T = D.tryouts, fee = svc('tryout-fee');
        document.querySelectorAll('#r-slots input').forEach(function (c) { if (c.checked) mine.push(trySlot(c.value)); });
        if (!mine.length) {
          el('slots-e').textContent = 'Pick at least one tryout. The club requires one.'; el('slots-e').hidden = false;
          document.querySelector('#r-slots input').focus();
          return;
        }
        el('r3').innerHTML = '<p class="kick">' + qball('', 'qb-xs') + 'Signed up' + stag('Sample form') + '</p><h2 tabindex="-1">' + esc(kid['r-first']) + ' is on the list</h2>' +
          '<p class="done-p">This is a sample. On your real site this goes straight to the club, and the family gets a confirmation with their tryout time. Nothing was sent and nothing was saved.</p>' +
          '<h3 class="h3">' + (mine.length > 1 ? 'Your tryouts' : 'Your tryout') + '</h3><ul class="cal-slots">' + mine.map(function (x) {
            return '<li><span><strong>Tryout ' + x.n + ': ' + esc(x.date) + '</strong>' + esc(x.time) + ', ' + esc(x.gym.name) + ', ' + esc(x.gym.town) + '</span>' + tryLink(x) + '</li>';
          }).join('') + '</ul>' +
          '<dl class="rows"><div><dt>' + esc(T.know[2][0]) + '</dt><dd>' + esc(T.know[2][1]) + '</dd></div><div><dt>' + esc(T.know[3][0]) + '</dt><dd>' + esc(T.know[3][1]) + '</dd></div>' +
          '<div><dt>The fee</dt><dd>' + T.fee + ' at the door, or pay ahead.</dd></div></dl>' +
          /* the button only shows when the price in js/store.js is the club's posted fee */
          (fee && usd(fee.price) === T.fee ? '<div class="btn-row"><a class="btn btn-solid" id="payfee" href="checkout.html">Pay the ' + T.fee + ' fee ahead</a></div>' +
            '<p class="fine">The ' + T.fee + ' is the club\'s real tryout fee. The checkout it opens is a sample, so nothing is charged.</p>' : '');
        /* forget what was typed */
        ['r-first', 'r-last', 'r-grade', 'r-school', 'r-parent', 'r-email', 'r-phone'].forEach(function (id) { el(id).value = ''; });
        el('r-boy').checked = false; el('r-girl').checked = false; picked(el('r-boy')); picked(el('r-girl'));
        el('r-slots').innerHTML = '';
        kid = null;
        /* the fee goes in the bag as the link is followed. The bag keeps the line, never the player. */
        if (el('payfee')) el('payfee').addEventListener('click', function () { bagService('tryout-fee', ''); });
        show(3);
      });
      el('r1').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio') { e.preventDefault(); el('r-to2').click(); }
      });
    })();
  }

  /* Training page: sign up on a plan, and the "tell me" form. Both are samples. Nothing is sent. */
  if (page === 'training') {
    document.querySelectorAll('.plan').forEach(function (box) {
      var id = box.getAttribute('data-plan'), when = '';
      var err = document.getElementById(id + '-e'), ok = document.getElementById(id + '-ok');
      box.querySelectorAll('.mo').forEach(function (b) {
        b.addEventListener('click', function () {
          box.querySelectorAll('.mo').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true'); when = b.getAttribute('data-m');
          err.hidden = true;
        });
      });
      box.querySelector('[data-sign]').addEventListener('click', function () {
        if (!when) { err.hidden = false; ok.hidden = true; box.querySelector('.mo').focus(); return; }
        bagService(id, when);
        ok.querySelector('p').textContent = lineName({ id: id, when: when }) + ', ' + usd(svc(id).price) + '. Your bag now holds ' + items(bagCount()) + '.';
        ok.hidden = false; ok.focus();
      });
    });
    (function () {
      var go = document.getElementById('n-go'), name = document.getElementById('n-name'), how = document.getElementById('n-how'), done = document.getElementById('n-ok');
      if (!go) return;
      go.addEventListener('click', function () {
        var h = how.value.trim(), d = h.replace(/\D/g, '');
        var okN = mark('n-name', name.value.trim().length > 1, 'Enter your name.');
        var okH = mark('n-how', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(h) || (!/@/.test(h) && (d.length === 10 || (d.length === 11 && d.charAt(0) === '1'))), 'Enter an email address or a 10 digit mobile number.');
        if (!okN || !okH) { done.hidden = true; (okN ? how : name).focus(); return; }
        /* a sample: forget it straight away */
        name.value = ''; how.value = '';
        done.hidden = false; done.focus();
      });
    })();
  }

  /* ---------- store wiring ---------- */
  /* show or clear the plain message under one field */
  function mark(id, ok, msg) {
    var inp = document.getElementById(id), err = document.getElementById(id + '-e');
    inp.classList[ok ? 'remove' : 'add']('bad');
    inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
    err.textContent = ok ? '' : msg; err.hidden = ok;
    return ok;
  }

  /* The browser's Back button can bring a page back exactly as it was left. Read the bag again so the count is right. */
  function onReturn(fn) {
    if (window.addEventListener) window.addEventListener('pageshow', function (e) { if (e.persisted) { bagNow = null; fn(); } });
  }
  if (ST) onReturn(bagBadge);

  if (page === 'store' && ST) {
    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        var g = c.getAttribute('data-f');
        document.querySelectorAll('#pgrid .pcard').forEach(function (a) { a.hidden = g !== 'all' && a.getAttribute('data-g') !== g; });
      });
    });
  }

  if (page === 'item' && ST) {
    (function () {
      var it = sitem(qs.get('id')) || ST.items[0], size = '', n = 1;
      var el = function (id) { return document.getElementById(id); };
      document.querySelectorAll('.sz').forEach(function (b) {
        b.addEventListener('click', function () {
          document.querySelectorAll('.sz').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true'); size = b.getAttribute('data-size');
          el('size-e').hidden = true;
        });
      });
      document.querySelectorAll('.qty button').forEach(function (b) {
        b.addEventListener('click', function () {
          n = Math.max(1, Math.min(BAG_MAX, n + (+b.getAttribute('data-q'))));
          el('qty').textContent = n;
        });
      });
      el('add').addEventListener('click', function () {
        var bad = null, num = '', last = '';
        if (it.sizes.length && !size) { el('size-e').hidden = false; bad = document.querySelector('.sz'); }
        if (it.num) {
          num = el('pnum').value.trim();
          var okN = /^\d{1,2}$/.test(num) || (it.num === 'may' && num === '');
          mark('pnum', okN, it.num === 'may' ? 'Use a number from 0 to 99, or leave it empty.' : 'Enter the jersey number, 0 to 99.');
          if (!okN && !bad) bad = el('pnum');
          if (okN && num.length === 2 && num.charAt(0) === '0' && num !== '00') num = num.charAt(1);
        }
        if (it.last) {
          var typed = el('plast').value.trim();
          last = cleanLast(typed);
          var okL = last.length > 1 && /^[A-Za-z' -]+$/.test(typed);
          mark('plast', okL, 'Enter the last name for the back, letters only.');
          if (!okL && !bad) bad = el('plast');
        }
        if (bad) { el('added').hidden = true; bad.focus(); return; }
        /* the same item, size, number and name again adds to that line */
        var bag = bagGet().slice();
        var hit = bag.filter(function (l) { return l.id === it.id && l.size === size && l.num === num && l.last === last; })[0];
        if (hit) hit.qty = Math.min(BAG_MAX, hit.qty + n);
        else bag.push(bagLine({ id: it.id, size: size, qty: n, num: num, last: last }));
        bagSet(bag);
        el('added-t').textContent = it.name + '. ' + lineBits({ size: size, num: num, last: last }) + '. Quantity ' + n + '. Your bag now holds ' + items(bagCount()) + '.';
        el('added').hidden = false; el('added').focus();
      });
      /* Enter in the number or the name field adds to the bag. There is no form to submit. */
      ['pnum', 'plast'].forEach(function (id) {
        if (el(id)) el(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); el('add').click(); } });
      });
    })();
  }

  if (page === 'bag' && ST) {
    (function () {
      var box = document.getElementById('bag'), ship = qs.get('ship') === '1';
      box.addEventListener('click', function (e) {
        var t = e.target.closest ? (e.target.closest('[data-rm]') || e.target.closest('[data-q]')) : null;
        if (!t) return;
        var bag = bagGet().slice(), rm = t.getAttribute('data-rm'), k = t.getAttribute('data-k'), q = t.getAttribute('data-q');
        if (rm !== null) bag.splice(+rm, 1);
        else bag[+k].qty = Math.max(1, Math.min(BAG_MAX, bag[+k].qty + (+q)));
        bagSet(bag);
        box.innerHTML = bagBody(ship);
        /* keep the keyboard on the control that was pressed, if it is still there */
        var again = rm === null ? box.querySelector('[data-k="' + k + '"][data-q="' + q + '"]') : null;
        if (again) again.focus();
      });
      box.addEventListener('change', function (e) {
        if (e.target.name !== 'del') return;
        ship = e.target.value === 'ship';
        box.innerHTML = bagBody(ship);
        var r = document.getElementById(ship ? 'del-ship' : 'del-pickup');
        if (r) r.focus();
      });
      onReturn(function () { box.innerHTML = bagBody(ship); });
    })();
  }

  if (page === 'checkout' && ST && bagGet().length) {
    (function () {
      var el = function (id) { return document.getElementById(id); };
      var gym = D.gyms.mphs, gear = hasGear(), ship = gear && qs.get('ship') === '1', pay = '';
      /* what was typed, kept only in this variable while the page is open. It is never written anywhere. */
      var who = null;
      var FIELDS = ['c-parent', 'c-email', 'c-phone', 'c-player', 'c-team', 'c-street', 'c-city', 'c-state', 'c-zip'];
      var show = function (n) {
        ['s1', 's2', 's3', 'done'].forEach(function (id, k) { el(id).hidden = k !== n - 1; });
        document.querySelectorAll('#stepper li').forEach(function (li, k) {
          li.className = k === n - 1 ? 'on' : (k < n - 1 ? 'done' : '');
          if (k === n - 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        });
        el('stepper').hidden = n > 3;
        el('side').hidden = n > 2;
        var h = el(n > 3 ? 'done' : 's' + n).querySelector('h2');
        if (h) h.focus();
      };
      /* where the gear goes. Nothing is said about pickup when the bag holds no gear. */
      var where = function (t) {
        if (!gear) return '';
        if (ship) return '<div><dt>Ship to</dt><dd>' + esc(who['c-street']) + '<br>' + esc(who['c-city']) + ', ' + esc(who['c-state'].toUpperCase()) + ' ' + esc(who['c-zip']) + '</dd></div>';
        return '<div><dt>Pick up</dt><dd>' + (t
          ? 'At your team\'s next practice at ' + esc(gym.name) + ', ' + esc(gym.town) + '.<br>' + esc(t.name) + ' practices ' + esc(D.blocks[t.block].practice) + '.'
          : 'At practice at ' + esc(gym.name) + ', ' + esc(gym.town) + ', once the player is on a team.') + '</dd></div>';
      };
      /* a line for the tryout fee and for each training plan, in the club's own terms */
      var extras = function () {
        return bagGet().map(function (l) {
          var sv = svc(l.id);
          if (!sv) return '';
          return sv.month
            ? '<div><dt>Training</dt><dd>' + esc(sv.plan) + ', ' + monthName(l.when) + '.<br>Training days and times for the month post later.</dd></div>'
            : '<div><dt>Tryout fee</dt><dd>For one player. Paying ahead skips the line at the door.</dd></div>';
        }).join('');
      };
      var paid = function () {
        return '<div><dt>Payment</dt><dd>' + (pay === 'card' ? 'Card. This sample takes no card.' : 'Venmo to ' + esc(C.venmo) + '. This is a sample, so nothing is sent.') + '</dd></div>';
      };

      /* step 1 */
      document.querySelectorAll('input[name="del"]').forEach(function (r) {
        r.addEventListener('change', function () {
          ship = el('del-ship').checked;
          el('del-pickup').parentNode.className = 'pick' + (ship ? '' : ' on');
          el('del-ship').parentNode.className = 'pick' + (ship ? ' on' : '');
          el('addr').hidden = !ship;
          el('side-in').innerHTML = bagLines(false) + totals(ship);
        });
      });
      el('to2').addEventListener('click', function () {
        var v = {}, bad = null;
        var chk = function (id, test, msg) {
          var x = el(id).value.trim();
          v[id] = x;
          if (!mark(id, test(x), msg) && !bad) bad = el(id);
        };
        chk('c-parent', function (x) { return x.length > 1; }, 'Enter the parent or guardian\'s name.');
        chk('c-email', function (x) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x); }, 'Enter an email address, like name@example.com.');
        chk('c-phone', function (x) { var d = x.replace(/\D/g, ''); return d.length === 10 || (d.length === 11 && d.charAt(0) === '1'); }, 'Enter a 10 digit mobile number.');
        chk('c-player', function (x) { return x.length > 1; }, 'Enter the player\'s name.');
        chk('c-team', function (x) { return x === 'none' || !!team(x); }, 'Choose the player\'s team.');
        if (ship) {
          chk('c-street', function (x) { return x.length > 3; }, 'Enter the street address.');
          chk('c-city', function (x) { return x.length > 1; }, 'Enter the city.');
          chk('c-state', function (x) { return /^[A-Za-z]{2}$/.test(x); }, 'Enter the two letter state, like WA.');
          chk('c-zip', function (x) { return /^\d{5}$/.test(x); }, 'Enter the 5 digit ZIP code.');
        }
        if (bad) { bad.focus(); return; }
        who = v;
        show(2);
      });

      /* step 2 */
      document.querySelectorAll('input[name="pay"]').forEach(function (r) {
        r.addEventListener('change', function () {
          pay = el('pay-card').checked ? 'card' : 'venmo';
          el('pay-card').parentNode.className = 'pick' + (pay === 'card' ? ' on' : '');
          el('pay-venmo').parentNode.className = 'pick' + (pay === 'venmo' ? ' on' : '');
          el('card-box').hidden = pay !== 'card';
          el('venmo-box').hidden = pay !== 'venmo';
          el('pay-e').hidden = true;
        });
      });
      el('back1').addEventListener('click', function () { show(1); });
      el('to3').addEventListener('click', function () {
        if (!pay) { el('pay-e').textContent = 'Choose how you will pay.'; el('pay-e').hidden = false; el('pay-card').focus(); return; }
        var t = team(who['c-team']);
        el('rev').innerHTML = '<dl class="rows"><div><dt>Parent</dt><dd>' + esc(who['c-parent']) + '<br>' + esc(who['c-email']) + '<br>' + esc(who['c-phone']) + '</dd></div>' +
          '<div><dt>Player</dt><dd>' + esc(who['c-player']) + '<br>' + esc(t ? t.name : 'Not on a team yet') + '</dd></div>' + where(t) + extras() + paid() + '</dl>' +
          '<h3 class="h3">The order</h3>' + bagLines(false) + totals(ship);
        show(3);
      });

      /* step 3, then the confirmation */
      el('back2').addEventListener('click', function () { show(2); });
      el('place').addEventListener('click', function () {
        var t = team(who['c-team']), order = 'D1-' + String(Math.floor(10000 + Math.random() * 90000));
        el('done').innerHTML = '<p class="kick">' + qball('', 'qb-xs') + 'Sample order' + stag('Sample store') + '</p><h2 tabindex="-1">Order ' + order + '</h2>' +
          '<p class="done-p">Thanks, ' + esc(first(who['c-parent'])) + '. This was a sample. Nothing was ordered and nothing was charged.</p>' +
          '<dl class="rows">' + where(t) + extras() + paid() + '</dl>' +
          '<h3 class="h3">What was ordered</h3>' + bagLines(false) + totals(ship) +
          '<div class="btn-row"><a class="btn btn-solid" href="store.html">Back to the store</a></div>';
        /* the order is over: empty the bag, clear every field and forget what was typed */
        bagSet([]);
        FIELDS.forEach(function (id) { if (el(id)) el(id).value = ''; });
        el('rev').innerHTML = '';
        who = null;
        show(4);
      });

      onReturn(function () {
        if (!el('done').hidden) return;
        if (bagGet().length) { el('side-in').innerHTML = bagLines(false) + totals(ship); return; }
        document.querySelector('.co').innerHTML = '<div><div class="empty">Your bag is empty, so there is nothing to check out.</div><div class="btn-row"><a class="btn btn-solid" href="store.html">Back to the store</a></div></div>';
      });

      /* the Enter key moves on, the way a checkout on a phone does. There is no form to submit. */
      el('s1').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio') { e.preventDefault(); el('to2').click(); }
      });
    })();
  }
})();
