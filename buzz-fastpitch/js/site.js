/* Buzz Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.BUZZ, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var AGES = ['18U', '16U', '14U', '12U', '10U', '8U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tail() { return '<svg class="tail" viewBox="0 0 132 18" aria-hidden="true"><path fill="currentColor" d="M0 3c30-4 78-4 132 1-40 0-70 3-92 7-14 3-22 6-27 7 2-4 6-8 14-11C16 6 7 5 0 3z"/></svg>'; }
  function hd(eyebrow, title, lede) { return '<div class="sec__hd">' + (eyebrow ? '<p class="eyebrow">' + eyebrow + '</p>' : '') + '<h2>' + title + '</h2>' + tail() + (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>'; }
  function pic(src, w, h, alt, cls, full, cap) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function initials(n) { var p = n.replace(/"[^"]*"/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function ini(n, cls) { return '<div class="ini ' + (cls || '') + '" aria-hidden="true">' + initials(n) + '</div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function player(id) { return D.players.filter(function (p) { return p.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function fdate(s) { var a = s.split('-'); return MON[+a[1] - 1] + ' ' + (+a[2]) + ', ' + a[0]; }
  function last(n) { var p = n.split(' '); return p[p.length - 1]; }
  function bt(p) { return (p.bats ? p.bats[0] : '?') + '/' + (p.throws ? p.throws[0] : '?'); }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['camps.html', 'Events'], ['coaches.html', 'Coaches']];
  var MORE = [['recruiting.html', 'Recruiting guide'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Buzz Fastpitch home"><img src="img/logo.png" alt="Buzz Fastpitch logo" width="520" height="520"><span><b>Buzz Fastpitch</b><small>Waco, Texas</small></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<div class="hd__more"><button type="button" aria-haspopup="true">More</button><div class="hd__drop">' + MORE.map(a).join('') + '</div></div></nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span></span></button>' +
      '</div></header>' +
      '<div class="mnav" id="mnav"><a href="index.html"' + (cur === 'index.html' ? ' aria-current="page"' : '') + '>Home</a>' + NAV.map(a).join('') + a(['tryouts.html', 'Tryouts']) + '<div class="mnav__more">' + MORE.map(a).join('') + '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in"><div class="ft__top"><img src="img/logo.png" alt="" width="520" height="520"><div><b>Buzz Fastpitch</b>Waco, Texas. Est. ' + C.est + '. #BuzzWin</div></div>' +
      '<nav aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__s">Sample site built for Buzz Fastpitch by Main Line Web Design. Not the club\'s official site. Forms on this site are samples and send nothing.</p></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" type="button" aria-label="Close photo">&times;</button><img alt=""><p class="lb__cap"></p></div>';
  }
  function phd(title, lede, crumb) { return '<section class="phd"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<h1>' + title + '</h1>' + (lede ? '<p>' + lede + '</p>' : '') + '</div></section>'; }
  function band() { return '<section class="band"><div class="wrap"><h2>Earned. Not given.</h2><p>Organization tryouts are every August. Team managers hold individual tryouts all year.</p><div class="btns"><a class="btn btn--dark" href="tryouts.html">Ask about a tryout</a><a class="btn btn--light" href="contact.html">Contact the club</a></div></div></section>'; }

  /* cards */
  function pcard(p) {
    var t = team(p.team);
    return '<a class="pcard" href="player.html?id=' + p.id + '"><span class="pcard__n">' + esc(p.num) + '</span>' + pic('img/players/' + p.id + '.webp', 4, 5, p.name + ', Buzz ' + t.name) +
      '<span class="pcard__b"><b>' + esc(p.name) + '</b><span>' + esc(p.grad) + ' &middot; ' + esc(p.pos) + '</span><span>' + esc(t.name) + '</span>' + (p.commit ? '<span class="pcard__c">Committed: ' + esc(p.commit) + '</span>' : '') + '</span></a>';
  }
  function ccard(c, cls) {
    var p = c.id ? player(c.id) : null, name = p ? p.name : c.name;
    var img = p ? 'img/players/' + p.id + '.webp' : (c.img ? 'img/alumni/' + c.img + '.webp' : '');
    var sub = c.note || (p ? 'Class of ' + p.grad + ' &middot; ' + team(p.team).name : (cls || c.cls ? 'Class of ' + (c.cls || cls) : ''));
    var body = (img ? pic(img, 4, 5, name) : ini(name, 'ini--red')) + '<span class="ccard__b"><b>' + esc(name) + '</b>' + (c.college ? '<span>' + esc(c.college) + '</span>' : '') + (sub ? '<i>' + sub + '</i>' : '') + (c.orig ? '<span class="ccard__o">See the club\'s post</span>' : '') + '</span>';
    if (p) return '<a class="ccard" href="player.html?id=' + p.id + '">' + body + '</a>';
    if (c.orig) return '<button type="button" class="ccard" data-full="img/news/' + c.orig + '.webp" data-cap="' + esc(name + ': the club\'s own post') + '">' + body + '</button>';
    return '<div class="ccard">' + body + '</div>';
  }
  function ncard(n) {
    var img = n.p ? pic('img/players/' + n.p + '.webp', 4, 5, '') : n.a ? pic('img/alumni/' + n.a + '.webp', 4, 5, '') : n.photo ? pic(n.photo, 4, 5, '', '', n.full, n.t) : '<div class="ini ini--red">BZ</div>';
    return '<article class="ncard">' + img + '<div><time datetime="' + n.d + '">' + fdate(n.d) + '</time><h3>' + esc(n.t) + '</h3><p>' + esc(n.x) + '</p>' +
      (n.orig ? '<button type="button" class="ncard__o" data-full="' + n.orig + '" data-cap="' + esc(n.t) + '">See the club\'s post</button> ' : '') + (n.flyer ? '<button type="button" class="ncard__o" data-full="' + n.flyer + '" data-cap="' + esc(n.t) + '">Open the flyer</button> ' : '') +
      (n.link ? '<a class="ncard__o" href="' + n.link + '">Details</a>' : '') + (n.p ? ' <a class="ncard__o" href="player.html?id=' + n.p + '">Player page</a>' : '') + '</div></article>';
  }
  function gcard(t) { return '<a class="gcard" href="team.html?id=' + t.id + '">' + pic(t.photo[0], 2, 1, 'Buzz ' + t.name + ' team photo', 'pic--contain') + '<span class="gcard__b"><span><h3>' + esc(t.name) + '</h3><span>' + (t.gold ? 'Gold Program' : 'Coach ' + esc(t.coach)) + '</span></span><i>Roster</i></span></a>'; }
  function trow(t) {
    return '<a class="trow" href="team.html?id=' + t.id + '">' + (t.photo ? '<span class="trow__pic pic"><img src="' + t.photo[0] + '" alt="" loading="lazy"></span>' : '<span class="trow__pic pic ini" style="font-size:30px">' + t.age + '</span>') +
      '<span><b>' + esc(t.name) + '</b><span>' + (t.coach ? 'Coach ' + esc(t.coach) : 'Coach to be posted') + (t.gold ? ' &middot; Gold Program' : '') + '</span></span><em aria-hidden="true">&rsaquo;</em></a>';
  }
  function schedList(rows) { return '<ul class="sched">' + rows.map(function (r) { return '<li><time>' + esc(r[0]) + '</time><div><b>' + esc(r[1]) + '</b>' + (r[2] ? '<span>' + esc(r[2]) + '</span>' : '') + '</div></li>'; }).join('') + '</ul>'; }
  function staffList(st) { return '<ul class="staff">' + st.map(function (s) { return '<li>' + ini(s[0]) + '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1] || 'Coach') + '</span></div></li>'; }).join('') + '</ul>'; }
  function done(title, text) { return '<div class="done" role="status"><h3>' + title + '</h3><p>' + text + '</p><p class="note">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }
  function field(l, n, type, req, ph, cls) { return '<div class="' + (cls || '') + '"><label for="f_' + n + '">' + l + '</label><input id="f_' + n + '" name="' + n + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (ph ? ' placeholder="' + ph + '"' : '') + '></div>'; }
  function sel(l, n, opts, cls) { return '<div class="' + (cls || '') + '"><label for="f_' + n + '">' + l + '</label><select id="f_' + n + '" name="' + n + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }

  var P = {};

  P.home = function () {
    var T = D.title, gold = ['18u-waller', '16u-gold', '16u-premier'].map(team);
    var board = D.players.filter(function (p) { return !p.commit && (p.grad === '2027' || p.grad === '2028'); }).slice(0, 6);
    var counts = AGES.map(function (a) { return [a, D.teams.filter(function (t) { return t.age === a; }).length]; });
    return '<section class="hero"><div class="hero__in"><div class="hero__pic"><img src="img/hero.webp" alt="The whole Buzz Fastpitch organization on the field at spring training" width="1800" height="1109" fetchpriority="high"><span class="hero__cap">Buzz spring training, 2026. Every age group on one field.</span></div>' +
      '<div class="hero__txt"><p class="eyebrow">Central Texas Buzz Fastpitch</p><h1>Earned.<span>Not given.</span></h1><p>Girls fastpitch out of Waco since ' + C.est + '. ' + D.teams.length + ' teams from 8U to 18U, and a Gold program that won a national title.</p><div class="btns"><a class="btn btn--red" href="tryouts.html">Tryouts</a><a class="btn btn--light" href="teams.html">Our teams</a></div></div></div></section>' +
      '<section class="facts" aria-label="Club facts"><ul><li><b>' + C.est + '</b><span>The year the Buzz started in Central Texas</span></li><li><b>' + D.teams.length + '</b><span>Teams listed this season, 8U through 18U</span></li><li><b>2023</b><span>USA Softball 16U GOLD National Champions, Oklahoma City</span></li></ul></section>' +

      '<section class="sec sec--dark"><div class="wrap natty"><div>' + pic('img/natty.webp', 1242, 654, 'Buzz 16U Gold with the national champions banner in Oklahoma City, 2023', '', 'img/natty.webp') + '<p class="cap">Buzz 16U Gold, Oklahoma City, July 23, 2023.</p></div>' +
      '<div><p class="eyebrow">Oklahoma City, July 2023</p><h2>National champs</h2>' + tail() + '<p class="lede">' + T.story[0] + '</p><div class="natty__nums">' + T.nums.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div><p class="note">' + T.source + '</p><div class="btns"><a class="more" href="schedule.html#title">How the title was won</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap">' + hd('Gold Program', 'The teams', 'Three high school age teams have full rosters and player pages. Tap a team for its roster, schedule and staff.') +
      '<div class="gold">' + gold.map(gcard).join('') + '</div>' +
      '<div class="agechips">' + counts.map(function (c) { return '<a href="teams.html#age-' + c[0] + '">' + c[0] + '<small>' + c[1] + (c[1] === 1 ? ' team' : ' teams') + '</small></a>'; }).join('') + '</div>' +
      '<div class="sec__ft"><a class="more" href="teams.html">All ' + D.teams.length + ' teams</a></div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap">' + hd('For college coaches', 'The board', 'Every high school age Buzz player with her class, positions, height and school. Filter by class or position and open any player.') +
      '<div class="hscroll">' + board.map(pcard).join('') + '</div><div class="sec__ft"><a class="btn btn--dark" href="players.html">See all ' + D.players.length + ' players</a></div></div></section>' +

      '<section class="sec"><div class="wrap">' + hd('Current players', 'Committed', 'Nine current Buzz players have committed. Ten seniors signed in November 2025.') +
      '<div class="hscroll">' + D.commits27.slice(0, 6).map(function (c) { return ccard(c); }).join('') + '</div><div class="sec__ft"><a class="more" href="commits.html">Commits and alumni</a></div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap">' + hd('Latest', 'News') + '<div class="news news--3">' + D.news.slice(0, 3).map(ncard).join('') + '</div><div class="sec__ft"><a class="more" href="news.html">All news</a></div></div></section>' +

      '<section class="sec"><div class="wrap">' + hd('Camps, golf and the gala', 'Events') + '<div class="ev">' + ['showcase', 'golf', 'gala'].map(function (k) { var e = D.events[k]; return '<a class="evcard" href="camps.html#' + k + '"><span class="evcard__b"><span class="evcard__d">' + esc(e.when || 'Every September') + '</span><h3>' + esc(e.name) + '</h3><p>' + esc(e.where.split(',')[0]) + '</p><span class="more" style="margin-top:14px">Details and sign up</span></span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--dark"><div class="wrap split"><div><p class="eyebrow">Who we are</p><h2>Built different</h2>' + tail() + '<p class="lede">' + esc(C.mission) + '</p><div class="btns"><a class="btn btn--light" href="coaches.html">Coaches and leadership</a></div></div>' +
      '<div><blockquote class="quote"><b>John 3:16</b>' + esc(C.verse) + '</blockquote><p class="lede" style="margin-top:22px">' + esc(C.motto) + '</p><p class="note">#BuzzWin &middot; #DemariniDiamondSquad</p><div class="btns"><a class="btn btn--light btn--sm" href="' + C.gear + '" target="_blank" rel="noopener">Shop Buzz gear</a><a class="btn btn--light btn--sm" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></div></div></div></section>' + band();
  };

  P.teams = function () {
    return phd('Teams', D.teams.length + ' Buzz teams are listed for this season, from 8U to 18U.') +
      '<section class="sec"><div class="wrap">' + hd('Gold Program', 'High school age', 'Full rosters, schedules and a page for every player.') + '<div class="gold">' + ['18u-waller', '16u-gold', '16u-premier'].map(team).map(gcard).join('') + '</div>' +
      '<div class="ages">' + AGES.map(function (a) { var ts = D.teams.filter(function (t) { return t.age === a; }); return '<div class="age" id="age-' + a + '"><div class="age__hd"><h3>' + a + '</h3><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div>' + ts.map(trow).join('') + '</div>'; }).join('') + '</div></div></section>' + band();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], ps = D.players.filter(function (p) { return p.team === t.id; }).sort(function (a, b) { return (+a.num) - (+b.num); });
    document.title = 'Buzz ' + t.name + ' | Buzz Fastpitch';
    var roster;
    if (ps.length) roster = '<table class="rost"><thead><tr><th>No.</th><th>Player</th><th class="hide-s">Pos</th><th>Class</th><th class="hide-s">High school</th><th class="hide-s">College</th></tr></thead><tbody>' + ps.map(function (p) {
      return '<tr><td>' + esc(p.num) + '</td><td><a href="player.html?id=' + p.id + '">' + esc(p.name) + '</a><small class="only-s">' + esc(p.pos) + (p.commit ? ' &middot; ' + esc(p.commit) : '') + '</small></td><td class="hide-s">' + esc(p.pos) + '</td><td>' + esc(p.grad) + '</td><td class="hide-s">' + esc(p.school) + '</td><td class="hide-s">' + esc(p.commit) + '</td></tr>';
    }).join('') + '</tbody></table>';
    else if (t.roster) roster = '<table class="rost"><thead><tr><th>No.</th><th>Player</th><th>Class</th><th class="hide-s">Pos</th></tr></thead><tbody>' + t.roster.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td><b>' + esc(r[1]) + '</b>' + (r[3] ? '<small class="only-s">' + esc(r[3]) + '</small>' : '') + '</td><td>' + esc(r[2]) + '</td><td class="hide-s">' + esc(r[3]) + '</td></tr>'; }).join('') + '</tbody></table><p class="note">Players this age are listed by first name and last initial, with no individual photos.</p>';
    else roster = '<div class="box"><h3>Roster goes here</h3><p>This page is ready for the ' + esc(t.name) + ' roster: number, player, class and position, the same layout as the Gold Program teams. The coach can add it from a phone.</p></div>';
    return phd('Buzz ' + esc(t.name), (t.gold ? 'Gold Program team. ' : '') + (t.coach ? 'Coach ' + esc(t.coach) + '.' : ''), '<a href="teams.html">Teams</a> / ' + t.age) +
      (t.photo ? '<section class="sec" style="padding-bottom:0"><div class="wrap">' + pic(t.photo[0], t.photo[1], t.photo[2], 'Buzz ' + t.name + ' team photo', '', t.photo[0]) + '</div></section>' : '') +
      '<section class="sec"><div class="wrap">' + hd('', 'Roster') + roster + (ps.length ? '<div class="sec__ft"><a class="more" href="players.html?team=' + t.id + '">See this team on the players board</a></div>' : '') + '</div></section>' +
      '<section class="sec sec--mist"><div class="wrap two"><div>' + hd(t.season ? t.season + ', as posted by the team' : '', 'Schedule') + (t.sched.length ? schedList(t.sched) : '<div class="box"><p>No events are posted for this team yet. Tournaments, team camps and showcases will list here with dates and cities.</p></div>') + '</div>' +
      '<div>' + hd('', 'Staff') + (t.staff.length ? staffList(t.staff) : '<div class="box"><p>Staff for this team has not been posted yet.</p></div>') + '<div class="btns"><a class="btn btn--red" href="tryouts.html?team=' + t.id + '">Ask about a tryout</a></div></div></div></section>';
  };

  P.players = function () {
    var grads = [], poss = [['P', 'Pitchers', /pitcher|rhp|lhp|\bp\b/i], ['C', 'Catchers', /catcher/i], ['IF', 'Infield', /mif|1st|2nd|3rd|ss|corner|middle/i], ['OF', 'Outfield', /of|outfield/i], ['U', 'Utility', /utility/i]];
    D.players.forEach(function (p) { if (grads.indexOf(p.grad) < 0) grads.push(p.grad); }); grads.sort();
    function chips(key, items) { return '<div class="chips" data-key="' + key + '">' + items.map(function (i, n) { return '<button type="button" data-v="' + i[0] + '" aria-pressed="' + (n === 0) + '">' + i[1] + '</button>'; }).join('') + '</div>'; }
    return phd('Players', 'The recruiting board: ' + D.players.length + ' high school age Buzz players, each with her own page. Everything here is what the club publishes on its team pages.') +
      '<section class="sec"><div class="wrap">' +
      '<p class="chips--lbl">Team</p>' + chips('team', [['', 'All teams'], ['18u-waller', '18U Waller'], ['16u-gold', '16U Gold'], ['16u-premier', '16U Premier']]) +
      '<p class="chips--lbl">Class</p>' + chips('grad', [['', 'All']].concat(grads.map(function (g) { return [g, g]; }))) +
      '<p class="chips--lbl">Position</p>' + chips('pos', [['', 'All']].concat(poss.map(function (p) { return [p[0], p[1]]; }))) +
      '<p class="chips--lbl">Status</p>' + chips('st', [['', 'All'], ['open', 'Uncommitted'], ['com', 'Committed']]) +
      '<p class="count" id="pcount" aria-live="polite"></p><div class="pgrid" id="pgrid"></div></div></section>';
  };
  function playersInit() {
    var poss = { P: /pitcher|rhp|lhp|\bp\b/i, C: /catcher/i, IF: /mif|1st|2nd|3rd|ss|corner|middle/i, OF: /\bof\b|outfield/i, U: /utility/i };
    var f = { team: qs('team') || '', grad: '', pos: '', st: '' }, grid = document.getElementById('pgrid');
    function draw() {
      var ps = D.players.filter(function (p) { return (!f.team || p.team === f.team) && (!f.grad || p.grad === f.grad) && (!f.pos || poss[f.pos].test(p.pos)) && (!f.st || (f.st === 'com') === !!p.commit); })
        .sort(function (a, b) { return a.grad.localeCompare(b.grad) || last(a.name).localeCompare(last(b.name)); });
      grid.innerHTML = ps.map(pcard).join('') || '<p>No players match those filters.</p>';
      document.getElementById('pcount').textContent = ps.length + (ps.length === 1 ? ' player' : ' players');
      document.querySelectorAll('.chips').forEach(function (c) { c.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === f[c.getAttribute('data-key')])); }); });
    }
    document.querySelectorAll('.chips').forEach(function (c) { c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; f[c.getAttribute('data-key')] = b.getAttribute('data-v'); draw(); }); });
    draw();
  }

  P.player = function () {
    var p = player(qs('id')) || D.players[0], t = team(p.team);
    document.title = p.name + ', class of ' + p.grad + ' | Buzz Fastpitch';
    var kv = [['Class', p.grad], ['Height', p.ht], ['Bats / Throws', (p.bats || '') + ' / ' + (p.throws || '')], ['Team', 'Buzz ' + t.name]].filter(function (k) { return k[1]; });
    var extra = [];
    if (p.slap) extra.push('Slapper');
    if (p.school2) extra.push(p.school2);
    if (p.acts) extra.push('School sports: ' + p.acts);
    if (p.major) extra.push('Intended major: ' + p.major);
    var mates = D.players.filter(function (m) { return m.team === p.team && m.id !== p.id; }).slice(0, 6);
    var hc = t.staff[0] ? t.staff[0][0] : 'Trey Holdbrook';
    return '<section class="pp"><div class="pp__in"><div class="pp__pic">' + pic('img/players/' + p.id + '.webp', 4, 5, p.name + ', Buzz ' + t.name) + '</div><div class="pp__b"><p class="crumb"><a href="players.html">Players</a> / <a href="team.html?id=' + t.id + '">Buzz ' + esc(t.name) + '</a></p><div class="pp__num">' + esc(p.num) + '</div><h1>' + esc(p.name) + '</h1><p class="pp__pos">' + esc(p.pos) + ' &middot; Class of ' + esc(p.grad) + '</p>' + (p.commit ? '<span class="pp__commit">Committed to ' + esc(p.commit) + '</span>' : '') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><dl class="kv">' + kv.map(function (k) { return '<div><dt>' + k[0] + '</dt><dd>' + esc(k[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="two" style="margin-top:34px"><div><h3>School</h3><ul class="plist"><li>' + esc(p.school) + '</li>' + extra.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (p.honors ? '<h3 style="margin-top:28px">Honors and numbers</h3><ul class="plist">' + p.honors.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul><p class="note">As posted by the club on her profile.</p>' : '') +
      ((p.x || p.sr) ? '<h3 style="margin-top:28px">Follow her recruiting</h3><div class="links">' + (p.x ? '<a class="btn btn--sm" href="' + esc(p.x) + '" target="_blank" rel="noopener">X profile</a>' : '') + (p.sr ? '<a class="btn btn--sm" href="' + esc(p.sr) + '" target="_blank" rel="noopener">SportsRecruits</a>' : '') + '</div>' : '') +
      '<h3 style="margin-top:28px">Fall 2026 schedule</h3>' + (t.sched.length ? schedList(t.sched.slice(0, 5)) + '<p class="note"><a href="team.html?id=' + t.id + '">Full team schedule</a></p>' : '') + '</div>' +
      '<div><div class="box"><h3>College coaches</h3><p>Want video, a transcript or her summer schedule? Ask the club and ' + esc(hc) + ' will get back to you. Players are never contacted directly through this site.</p>' +
      '<form class="form sample-form" data-done="Request noted|On the live site this would go to the Buzz recruiting director for ' + esc(p.name) + '.">' + field('Your name', 'cn', 'text', 1) + field('College or program', 'cc', 'text', 1) + field('Email', 'ce', 'email', 1) + '<div><label for="f_cm">What would you like?</label><textarea id="f_cm" name="cm" placeholder="Video, schedule, transcript"></textarea></div><button class="btn btn--red" type="submit">Request info</button></form></div></div></div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + hd('', 'Teammates') + '<div class="hscroll">' + mates.map(pcard).join('') + '</div></div></section>';
  };

  P.commits = function () {
    var by = {}, order = [];
    D.alumniList.forEach(function (a) { a[1].forEach(function (s) { if (!by[s]) { by[s] = []; order.push(s); } by[s].push(a); }); });
    order.sort(function (a, b) { return by[b].length - by[a].length || a.localeCompare(b); });
    var nPhotos = D.commits27.length + D.signed26.filter(function (c) { return c.img; }).length + D.recent.filter(function (c) { return c.img; }).length;
    return phd('Commits and alumni', 'Buzz players who earned the chance to play in college. ' + D.alumniList.length + ' alumni on the club list, plus the classes still coming through.') +
      '<section class="sec"><div class="wrap">' + hd('Current players', 'Committed', 'Still playing for the Buzz this year. Tap a player for her page.') + '<div class="cgrid">' + D.commits27.map(function (c) { return ccard(c, '2027'); }).join('') + '</div></div></section>' +
      '<section class="sec sec--mist" id="c26"><div class="wrap">' + hd('Class of 2026', 'Signed', 'National Signing Day, November 2025. Tap a card to see the club\'s own post.') + '<div class="cgrid">' + D.signed26.map(function (c) { return ccard(c, '2026'); }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + hd('2018 to 2025', 'Recent classes') + '<div class="cgrid cgrid--6">' + D.recent.map(function (c) { return ccard(c); }).join('') + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + hd('The club list', 'Where they played', D.alumniList.length + ' Buzz alumni at ' + order.length + ' colleges, as listed on the club\'s alumni page.') +
      '<div class="colleges">' + order.map(function (s) { return '<div class="col"><div class="col__n">' + by[s].length + '</div><div><b>' + esc(s) + '</b><span>' + by[s].map(function (a) { return esc(a[0]) + (a[2] ? ' (' + a[2] + ')' : ''); }).join(', ') + '</span></div></div>'; }).join('') + '</div>' +
      '<h3 style="margin-top:40px">In college uniform</h3><p class="note" style="margin-top:4px">Roster photos from each college\'s official athletics site, plus photos from the club\'s own album.</p><div class="cgrid cgrid--6" style="margin-top:14px">' + D.alumniList.filter(function (a) { return D.alumniPhotos[a[0]] && !D.recent.some(function (r) { return r.name === a[0]; }); }).map(function (a) { return ccard({ name: a[0], college: a[1][0], img: D.alumniPhotos[a[0]][0], note: a[2] ? 'Class of ' + a[2] : '' }); }).join('') + '</div></div></section>' + band();
  };

  P.schedule = function () {
    var T = D.title, ts = D.teams.filter(function (t) { return t.sched.length; });
    return phd('Schedule and results', 'Each team posts its own schedule. Results shown here are highlights.') +
      '<section class="sec"><div class="wrap"><div class="chips" id="schips">' + ts.map(function (t, i) { return '<button type="button" data-v="' + t.id + '" aria-pressed="' + (i === 0) + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      ts.map(function (t, i) { return '<div class="box sbox" data-t="' + t.id + '"' + (i ? ' hidden' : '') + '><h3>Buzz ' + esc(t.name) + '</h3><p class="sub">' + esc(t.season) + ', as posted by the team</p>' + schedList(t.sched) + '<p class="note"><a href="team.html?id=' + t.id + '">Team page and roster</a></p></div>'; }).join('') +
      '<p class="note">Spring 2027 schedules will post here as each team confirms its events.</p></div></section>' +
      '<section class="sec sec--dark" id="title"><div class="wrap split split--73"><div><p class="eyebrow">Results highlight</p><h2>' + esc(T.head) + '</h2>' + tail() + '<p class="lede">' + esc(T.where) + '</p>' + T.story.map(function (s) { return '<p style="margin-top:14px">' + esc(s) + '</p>'; }).join('') + '<p style="margin-top:14px">' + esc(T.leaders) + '</p>' +
      '<div style="margin-top:22px">' + T.games.map(function (g) { return '<div class="score"><b>' + esc(g[1]) + '</b><em>' + g[2] + '</em><span>' + esc(g[0]) + '</span></div>'; }).join('') + '</div><p class="note">' + esc(T.source) + '</p></div>' +
      '<div>' + pic('img/natty.webp', 1242, 654, 'Buzz 16U Gold, 2023 national champions', '', 'img/natty.webp') + '<div class="natty__nums">' + T.nums.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div></div></div></section>' +
      '<section class="sec"><div class="wrap">' + hd('', 'More from the trophy case') + '<ul class="sched">' + D.otherTitles.map(function (o) { return '<li><time>' + o[0] + '</time><div><b>' + esc(o[1]) + '</b><span>' + esc(o[2]) + '</span></div></li>'; }).join('') + '</ul><p class="note">Results shown are highlights from the club\'s own news posts, not a full record.</p></div></section>';
  };

  P.tryouts = function () {
    var Y = D.tryouts, pre = team(qs('team'));
    return phd('Tryouts', esc(Y.intro)) +
      '<section class="sec"><div class="wrap split"><div>' + hd('How it works', 'Every August') + '<ul class="plist"><li>Organization wide tryouts are held each August for every age group, 8U through 18U.</li><li>Individual tryouts happen all year. Ask the team manager or coach for the age group you want.</li><li>Questions? Call or text Trey Holdbrook at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</li></ul>' +
      '<div class="box" style="margin-top:22px"><h3>' + esc(Y.last.when) + ', 2025</h3><p class="sub">' + esc(Y.last.label) + '</p><dl class="dl"><div><dt>What</dt><dd>' + esc(Y.last.what) + '</dd></div><div><dt>Where</dt><dd>' + esc(Y.last.where) + '</dd></div><div><dt>Times</dt><dd>' + esc(Y.last.times) + '</dd></div></dl><p class="note">The August 2027 dates will post here as soon as the club sets them.</p></div></div>' +
      '<div>' + pic('img/flyers/tryouts-2025.webp', 1600, 900, 'The club\'s 2025-2026 Gold team tryouts flyer', '', 'img/flyers/tryouts-2025.webp') + '<p class="cap">The club\'s flyer for the August 2025 Gold tryouts.</p></div></div></section>' +
      '<section class="sec sec--dark"><div class="wrap">' + hd('Two minutes', 'Ask for a tryout', 'Tell us about your player and the right coach will reach out.') +
      '<form class="form form--cols sample-form" data-done="You are on the list|On the live site this would go straight to the coach for that age group, and you would get a text with the next tryout date.">' +
      '<fieldset class="full"><legend>Age group</legend><div class="seg">' + Y.ages.map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + ((pre ? pre.age === a : i === 3) ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div></fieldset>' +
      field('Player name', 'pn', 'text', 1) + field('Grad year', 'gy', 'text', 0, '2030') + field('Primary position', 'pp') + field('Current team', 'ct') + field('Parent name', 'par', 'text', 1) + field('Parent phone', 'ph', 'tel', 1) + field('Parent email', 'em', 'email', 0, '', 'full') +
      '<div class="full"><label for="f_n">Anything the coach should know</label><textarea id="f_n" name="n"></textarea></div><div class="full"><button class="btn btn--red" type="submit">Send tryout request</button></div></form></div></section>';
  };

  P.register = function () {
    return phd('Register', 'For players who have been offered a roster spot. Fill this out once and your coach has everything.') +
      '<section class="sec"><div class="wrap split"><div>' + hd('Player registration', 'Season sign up') +
      '<form class="form sample-form" data-done="Registration received|On the live site your coach would see this right away and you would get a confirmation by email. Fees would be paid on a secure checkout page, not here.">' +
      sel('Team', 'team', D.teams.map(function (t) { return 'Buzz ' + t.name; })) + '<div class="row2">' + field('Player first name', 'fn', 'text', 1) + field('Player last name', 'ln', 'text', 1) + '</div><div class="row2">' + field('Grad year', 'gy') + field('Jersey size', 'js') + '</div><div class="row2">' + field('Bats', 'b') + field('Throws', 't') + '</div>' + field('Parent or guardian', 'par', 'text', 1) + '<div class="row2">' + field('Parent phone', 'ph', 'tel', 1) + field('Parent email', 'em', 'email', 1) + '</div>' +
      '<fieldset><legend>Payment plan ' + smp('Sample options') + '</legend><div class="seg"><label><input type="radio" name="plan" checked><span>Pay in full</span></label><label><input type="radio" name="plan"><span>Monthly</span></label></div></fieldset>' +
      '<label style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font-weight:400;font-size:15px"><input type="checkbox" required style="width:22px;height:22px;flex:none"> I have read the team commitment and the club code of conduct.</label><button class="btn btn--red" type="submit">Submit registration</button></form></div>' +
      '<div><div class="box"><h3>What happens next</h3><ul class="plist"><li>Your coach confirms the roster spot and uniform sizes.</li><li>Team fees are set by each team. The club does not post them publicly, so none are shown here.</li><li>No card details are taken on this sample page.</li></ul></div><div class="box"><h3>Buzz gear</h3><p>Team gear is ordered through the club\'s online store.</p><div class="btns"><a class="btn btn--sm" href="' + C.gear + '" target="_blank" rel="noopener">Shop Buzz gear</a></div></div></div></div></section>';
  };

  function signup(id, e, title, stepOne, priceNote) {
    var opts = e.sessions || e.opts;
    return '<form class="form csu" id="' + id + '" data-name="' + esc(e.name) + '">' +
      (e.groups ? '<div class="step"><b>1</b><span>' + stepOne + '</span></div><div class="seg" role="radiogroup">' + e.groups.map(function (g, i) { return '<label><input type="radio" name="grp" value="' + esc(g) + '"' + (i === 1 ? ' checked' : '') + '><span>' + esc(g) + '</span></label>'; }).join('') + '</div>' : '') +
      '<div class="step"><b>' + (e.groups ? 2 : 1) + '</b><span>' + title + '</span></div><div>' + opts.map(function (o, i) { return '<label class="opt"><input type="checkbox" name="o" value="' + i + '" data-price="' + o[2] + '"><span><b>' + esc(o[0]) + '</b><small>' + esc(o[1]) + '</small></span><em>$' + o[2].toLocaleString('en-US') + '</em></label>'; }).join('') + '</div>' + (priceNote ? '<p class="note" style="margin-top:0">' + priceNote + '</p>' : '') +
      '<div class="total"><span>Total</span><b class="csu__total">$0</b></div>' +
      '<div class="step"><b>' + (e.groups ? 3 : 2) + '</b><span>' + (e.groups ? 'Player and parent' : 'Your details') + '</span></div>' +
      (e.groups ? '<div class="row2">' + field('Player name', id + 'pn', 'text', 1) + field('Position', id + 'pos') + '</div>' + field('Current team', id + 'ct') : '') + field(e.groups ? 'Parent name' : 'Name or company', id + 'par', 'text', 1) + '<div class="row2">' + field('Phone', id + 'ph', 'tel', 1) + field('Email', id + 'em', 'email', 1) + '</div>' +
      '<p class="err" hidden>Pick at least one option above.</p><button class="btn btn--red" type="submit">Reserve</button></form>';
  }
  P.camps = function () {
    var E = D.events;
    function facts(e) { return '<dl class="dl">' + (e.when ? '<div><dt>When</dt><dd>' + esc(e.when) + '</dd></div>' : '') + '<div><dt>Where</dt><dd>' + esc(e.where) + '</dd></div>' + e.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>'; }
    function fly(e) { return '<div class="flyer">' + pic(e.flyer[0], e.flyer[1], e.flyer[2], e.name + ' flyer', '', e.flyer[0]) + '</div><p class="cap">The club\'s flyer. Tap to open it full size.</p>'; }
    return phd('Camps and events', 'A college showcase on turf, team camps on college campuses, a golf tournament every September and the gala every spring.') +
      '<section class="sec" id="showcase"><div class="wrap split"><div>' + hd(esc(E.showcase.when), 'College camp and showcase', esc(E.showcase.blurb)) + facts(E.showcase) + '<div style="margin-top:22px">' + fly(E.showcase) + '</div></div>' +
      '<div><div class="box"><h3>Hold a spot for 2027</h3><p class="sub">The 2026 showcase has been played. This is how sign up would work for the next one. ' + smp('Sample sessions and prices') + '</p>' + signup('su_show', E.showcase, 'Pick sessions', 'Player\'s class') + '</div></div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap split"><div>' + hd('Fall 2026', 'Team camps', 'Fall weekends on college fields. These team camps were on the 18U Waller and 16U Gold schedules.') + schedList(E.camps) + '<p class="note">From the 18U Waller and 16U Gold schedules.</p></div><div>' + pic('img/photos/2264.webp', 1600, 900, 'The 2025 Buzz Gold Camp group photo', '', 'img/photos/2264.webp') + '<p class="cap">2025 Buzz Gold Camp.</p></div></div></section>' +
      '<section class="sec sec--dark" id="golf"><div class="wrap split"><div>' + hd('Every September', 'Buzz golf tournament', esc(E.golf.blurb)) + facts(E.golf) + '<div style="margin-top:22px">' + fly(E.golf) + '</div></div><div><h3>Enter a team or sponsor a hole</h3><p class="note" style="margin-top:4px">Prices are the ones the club posted for the 2025 tournament.</p>' + signup('su_golf', E.golf, 'Pick what you want') + '</div></div></section>' +
      '<section class="sec" id="gala"><div class="wrap split"><div>' + hd(esc(E.gala.when), 'Buzz gala', esc(E.gala.blurb)) + facts(E.gala) + '<div style="margin-top:22px">' + fly(E.gala) + '</div></div><div><div class="box"><h3>Tickets and tables</h3><p class="sub">Prices from the club\'s 2026 gala flyer. The 2027 date has not been posted.</p>' + signup('su_gala', E.gala, 'Pick what you want') + '</div></div></div></section>';
  };
  function signupInit() {
    document.querySelectorAll('.csu').forEach(function (f) {
      function total() { var t = 0, n = 0; f.querySelectorAll('input[name=o]').forEach(function (c) { c.closest('.opt').classList.toggle('is-on', c.checked); if (c.checked) { t += +c.getAttribute('data-price'); n++; } }); f.querySelector('.csu__total').textContent = '$' + t.toLocaleString('en-US'); return n; }
      f.addEventListener('change', total);
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var n = total(), err = f.querySelector('.err'); err.hidden = n > 0; if (!n) return;
        var picks = []; f.querySelectorAll('input[name=o]:checked').forEach(function (c) { picks.push(c.closest('.opt').querySelector('b').textContent); });
        var box = document.createElement('div'); box.innerHTML = done('You are set', esc(f.getAttribute('data-name')) + ': ' + esc(picks.join(', ')) + '. Total ' + f.querySelector('.csu__total').textContent + '. On the live site you would get a confirmation email and the club would see your sign up.');
        f.replaceWith(box.firstChild);
      });
    });
  }

  P.coaches = function () {
    return phd('Coaches and leadership', 'Girls fastpitch in Central Texas since ' + C.est + '.') +
      '<section class="sec"><div class="wrap split"><div>' + hd('About the Buzz', 'Who we are') + '<p>' + esc(C.mission) + '</p><blockquote class="quote"><b>John 3:16</b>' + esc(C.verse) + '</blockquote><p style="margin-top:18px"><b>' + esc(C.motto) + '</b></p></div><div>' + pic('img/photos/2264.webp', 1600, 900, 'The 2025 Buzz Gold Camp group photo', '', 'img/photos/2264.webp') + '<p class="cap">2025 Buzz Gold Camp.</p></div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + hd('', 'Leadership') + '<div class="people">' + D.leaders.map(function (l) { return '<div class="person">' + ini(l.name, 'ini--red') + '<div><b>' + esc(l.name) + '</b><span>' + esc(l.role) + '</span>' + (l.phone ? '<a href="' + tel(l.phone) + '">' + l.phone + '</a>' : '') + '</div></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + hd('By team', 'Coaching staffs', 'As listed on each team\'s page.') + AGES.map(function (a) { return '<div class="age"><div class="age__hd"><h3>' + a + '</h3></div>' + D.teams.filter(function (t) { return t.age === a; }).map(function (t) { return '<div style="padding:14px 0;border-bottom:1px solid var(--line)"><p style="margin-bottom:10px"><a href="team.html?id=' + t.id + '" style="font-family:var(--disp);font-weight:800;font-size:26px;text-transform:uppercase;text-decoration:none">Buzz ' + esc(t.name) + '</a></p>' + (t.staff.length ? staffList(t.staff) : '<p class="note" style="margin:0">Staff not posted yet.</p>') + '</div>'; }).join('') + '</div>'; }).join('') + '</div></section>' + band();
  };

  P.recruiting = function () {
    return phd('Recruiting guide', 'Four steps the Buzz asks every player to take when she is serious about playing in college.') +
      '<section class="sec"><div class="wrap"><ol class="steps4">' + D.recruiting.map(function (r) { return '<li><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="box" style="margin-top:22px"><h3>Director of Recruiting</h3><p>Trey Holdbrook, <a href="' + tel(C.phone) + '">' + C.phone + '</a>. The club is always looking for qualified athletes to join the organization.</p><div class="btns"><a class="btn btn--red" href="players.html">The players board</a><a class="btn" href="commits.html">Commits and alumni</a></div></div></div></section>';
  };

  P.photos = function () {
    return phd('Photos', 'Team photos, trophies and the whole organization on one field. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.gallery.map(function (g) { return pic('img/photos/t/' + g[0] + '.webp', g[1], g[2], 'Buzz Fastpitch photo', '', 'img/photos/' + g[0] + '.webp', 'Buzz Fastpitch'); }).join('') + '</div></div></section>';
  };

  P.news = function () {
    return phd('News', 'Commitments, signings and club events.') +
      '<section class="sec"><div class="wrap"><div class="news">' + D.news.map(ncard).join('') + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap">' + hd('2022 and 2023', 'From the archive') + '<ul class="oldnews">' + D.oldNews.map(function (o) { return '<li><time>' + o[0] + '</time><b>' + esc(o[1]) + '</b></li>'; }).join('') + '</ul></div></section>';
  };

  P.contact = function () {
    return phd('Contact', 'Questions about the Buzz or about joining us? We look forward to hearing from you.') +
      '<section class="sec"><div class="wrap split"><div>' + hd('', 'The club') + '<div class="people" style="grid-template-columns:1fr">' + D.leaders.map(function (l) { return '<div class="person">' + ini(l.name, 'ini--red') + '<div><b>' + esc(l.name) + '</b><span>' + esc(l.role) + '</span>' + (l.phone ? '<a href="' + tel(l.phone) + '">' + l.phone + '</a>' : '') + '</div></div>'; }).join('') + '</div>' +
      '<dl class="dl" style="margin-top:20px"><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Based in</dt><dd>' + C.city + '</dd></div><div><dt>Facebook</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">Central Texas Buzz</a></dd></div><div><dt>Gear</dt><dd><a href="' + C.gear + '" target="_blank" rel="noopener">Buzz online store</a></dd></div></dl>' +
      '<h3 style="margin-top:34px">Team managers</h3><ul class="sched" style="margin-top:8px">' + D.managers.map(function (m) { return '<li><time>' + esc(m[0]) + '</time><div><b>' + esc(m[1]) + '</b></div></li>'; }).join('') + '</ul><p class="note">Use the form and your message goes to the right manager.</p></div>' +
      '<div><div class="box"><h3>Send a message</h3><form class="form sample-form" data-done="Message noted|On the live site this would go to the club and to the manager of the team you picked.">' + field('Your name', 'n', 'text', 1) + '<div class="row2">' + field('Phone', 'ph', 'tel') + field('Email', 'em', 'email', 1) + '</div>' + sel('About', 'ab', ['General question', 'Tryouts'].concat(D.teams.map(function (t) { return 'Buzz ' + t.name; }))) + '<div><label for="f_msg">Message</label><textarea id="f_msg" name="msg" required></textarea></div><button class="btn btn--red" type="submit">Send</button></form></div></div></div></section>';
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();
  if (page === 'players') playersInit();
  if (page === 'camps') signupInit();

  /* menu */
  var burger = document.querySelector('.hd__burger'), mnav = document.getElementById('mnav');
  burger.addEventListener('click', function () { var o = mnav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.body.style.overflow = o ? 'hidden' : ''; });
  /* schedule tabs */
  var sch = document.getElementById('schips');
  if (sch) sch.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; sch.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); document.querySelectorAll('.sbox').forEach(function (x) { x.hidden = x.getAttribute('data-t') !== b.getAttribute('data-v'); }); });
  /* sample forms */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.classList.contains('sample-form')) return; e.preventDefault();
    var d = (f.getAttribute('data-done') || 'Thanks|Got it.').split('|'), box = document.createElement('div'); box.innerHTML = done(esc(d[0]), esc(d[1])); f.replaceWith(box.firstChild);
  });
  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('.lb__cap'), lastFocus;
  function openLb(el) { lastFocus = el; lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; lbCap.textContent = el.getAttribute('data-cap') || ''; lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); }
  function closeLb() { lb.classList.remove('is-open'); document.body.style.overflow = ''; lbImg.removeAttribute('src'); if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (e.target === lb || e.target.closest('.lb__x')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); } });
})();
