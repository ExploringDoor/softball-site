/* Living Legends Baseball Club sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.LLBC, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function slug(n) { return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(n) { return n.split(' ').map(function (x) { return x.charAt(0); }).slice(0, 2).join(''); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function pic(src, w, h, alt, cls, full, longAlt) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(longAlt || alt || '') + '" loading="lazy"></div>'; }
  function medalsPic() { var m = D.medals; return pic(m.src, m.w, m.h, m.cap, '', m.src, m.alt); }
  function badge(cls) { return '<span class="badge ' + (cls || '') + '"><img src="img/badge.png" alt="Living Legends LL logo"></span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function head(title, sub, eb) { return '<section class="phead stripes"><div class="wrap">' + (eb ? eyebrow(eb) : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="phead__sub">' + sub + '</p>' : '') + '</div></section>'; }
  function arrow() { return '<svg class="arr" viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; }
  function coachFace(c, cls) { return c.nophoto ? '<div class="face face--init ' + (cls || '') + '"><span>' + initials(c.name) + '</span></div>' : '<div class="face ' + (cls || '') + '"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" width="200" height="200"></div>'; }
  function coachById(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function teamById(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function playerObj(a) { return { no: a[0], name: a[1], cls: a[2], pos: a[3], pos2: a[4], bt: a[5], id: slug(a[1]) }; }
  var PLAYERS = D.players.map(playerObj);
  function playerByName(n) { return PLAYERS.filter(function (p) { return p.name === n; })[0]; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['championships.html', 'Championships'], ['schedule.html', 'Schedule'], ['training.html', 'Training'], ['camps.html', 'Camps'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About'], ['commits.html', 'College commits'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  var CUR = { team: 'teams', player: 'players' }[page] || page;

  function header() {
    function a(l) { return '<a href="' + l[0] + '"' + (l[0] === CUR + '.html' ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Living Legends Baseball Club, home"><img src="img/logo.png" alt="Living Legends Baseball Club" width="250" height="184"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<div class="hd__more"><button type="button" aria-expanded="false" id="moreBtn">More</button><div class="hd__moremenu" id="moreMenu" hidden>' + MORE.map(a).join('') + '</div></div></nav>' +
      '<a class="btn btn--ink hd__cta" href="tryouts.html">Tryout form</a>' +
      '<button class="hd__menu" type="button" id="menuBtn" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span><b>Menu</b></button>' +
      '</div></header>' +
      '<div class="drawer" id="drawer" hidden><nav aria-label="All pages">' + [['index.html', 'Home']].concat(NAV, MORE).map(a).join('') + '</nav><a class="btn btn--paper" href="tryouts.html">Tryout form</a><p class="drawer__call">' + esc(C.director) + ', Program Director<br><a href="tel:' + C.tel + '">' + C.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__id">' + badge('badge--sm') + '<div><b>' + esc(C.name) + '</b><span>' + C.addr1 + ' ' + C.addr2 + '</span><span><a href="tel:' + C.tel + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.info + '">' + C.info + '</a></span></div></div>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE, [['tryouts.html', 'Tryouts']]).map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '<a href="' + C.instagram + '" rel="noopener" target="_blank">Instagram</a><a href="' + C.facebook + '" rel="noopener" target="_blank">Facebook</a></nav>' +
      '<p class="ft__note">Sample site built for Living Legends Baseball Club by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function cta() {
    return '<section class="cta stripes stripes--dark"><div class="wrap cta__in"><div><h2>Think you can play like a Legend?</h2><p>' + esc(C.invite) + '</p></div><div class="cta__act"><a class="btn btn--paper" href="tryouts.html">Fill out the tryout form ' + arrow() + '</a><p>Questions: ' + esc(C.director) + ', Program Director, <a href="tel:' + C.tel + '">' + C.phone + '</a></p></div></div></section>';
  }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var H = D.heroPhoto, pgn = D.numbers[2];
    var strip = D.wall.filter(function (w) { return w.f !== H.wall; }).slice(0, 9).map(function (w) { return '<figure class="wallcard">' + pic('img/wall/' + w.f + '.webp', w.w, w.h, w.cap || 'Wall of Legends', '', 'img/wall/' + w.f + '.webp') + '<figcaption>' + esc(w.cap || 'Wall of Legends') + '</figcaption></figure>'; }).join('');
    var nums = D.numbers.map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.label + '</span><i>' + n.src + '</i></div>'; }).join('');
    var news = D.news.slice(0, 3).map(newsCard).join('');
    var ages = {}; D.teams.forEach(function (t) { (ages[t.age] = ages[t.age] || []).push(t); });
    var order = ['18U', '17U', '16U', '15U', '14U', '13U', '12U', '11U', '10U'];
    var agechips = order.map(function (a) { var ts = ages[a] || []; return '<a class="agechip" href="teams.html#age-' + a + '"><b>' + a + '</b><span>' + ts.map(function (t) { return t.name.replace(a + ' ', '') === t.name ? '' : t.name.replace(a + ' ', ''); }).filter(function (x, i, arr) { return x && arr.indexOf(x) === i; }).join(', ') + '</span></a>'; }).join('');
    var stars = ['Preston Jetson', 'Shaurya Jain', 'Hayden Griep', 'Joseph Murai', 'Eliah Laureles', 'Julian Valadez'].map(function (n) { var p = playerByName(n); return '<a class="starrow" href="player.html?id=' + p.id + '"><b>' + esc(p.name) + '</b><span>' + p.pos + (p.pos2 ? ' / ' + p.pos2 : '') + ' &middot; Class of ' + p.cls + '</span><i>PG all-tournament' + (D.honors[n].length > 1 ? ' x' + D.honors[n].length : '') + '</i></a>'; }).join('');
    var staff = D.coaches.filter(function (c) { return !c.nophoto; }).slice(0, 6).map(function (c) { return '<a class="staffmini" href="coaches.html#' + c.id + '">' + coachFace(c) + '<b>' + esc(c.name) + '</b><span>' + esc(c.role) + '</span></a>'; }).join('');
    return '<section class="hero stripes"><div class="wrap hero__in">' +
      '<figure class="hero__photo">' + pic(H.src, H.w, H.h, H.cap, '', H.full, 'Living Legends players in champions shirts and medals with their trophy, holding up number one fingers').replace('loading="lazy"', 'fetchpriority="high"') + '<figcaption>' + esc(H.cap) + '</figcaption></figure>' +
      '<div class="hero__mark">' + badge('badge--xl') + '<a class="hero__num" href="championships.html"><b>' + pgn.n + '</b><span>' + pgn.label + '</span></a></div>' +
      '<div class="hero__txt">' + eyebrow('Santa Clara, California &middot; Travel baseball, 10U to 18U &middot; Since 2015') +
      '<h1>Play like a Legend.<br>Live like a Legend.</h1>' +
      '<p class="hero__lead">A tougher brand of baseball in a fun, positive, family-friendly program. Invite only.</p>' +
      '<div class="hero__btns"><a class="btn btn--ink" href="tryouts.html">Request a tryout ' + arrow() + '</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div>' +
      '</div></section>' +
      '<section class="sec feat"><div class="wrap feat__in"><figure class="feat__pic">' + medalsPic() + '</figure><div><h2>' + esc(D.medals.cap) + '</h2><p>Medals on, trophy up front.</p><a class="more" href="photos.html">More photos ' + arrow() + '</a><p class="note">Photo from the club\'s Facebook page.</p></div></div></section>' +
      '<section class="wallstrip"><div class="wrap wallstrip__hd"><h2>Wall of Legends</h2><a class="more" href="championships.html">Every title ' + arrow() + '</a></div><div class="wallstrip__row" tabindex="0" aria-label="Championship team photos, scroll sideways">' + strip + '</div></section>' +
      '<section class="nums stripes stripes--dark"><div class="wrap nums__in">' + nums + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__hd"><h2>Latest</h2><a class="more" href="news.html">All news ' + arrow() + '</a></div><div class="newsgrid">' + news + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>Teams, 10U to 18U</h2><a class="more" href="teams.html">Rosters and results ' + arrow() + '</a></div><div class="agegrid">' + agechips + '</div></div></section>' +
      '<section class="sec"><div class="wrap split"><div><h2>For college coaches</h2><p class="lede">Names, numbers, positions and graduating classes for every high school player, on one page you can filter by class.</p><p><a class="btn btn--ink" href="players.html">Open the players board ' + arrow() + '</a> <a class="btn btn--line" href="commits.html">College commits</a></p></div><div class="starlist">' + stars + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>Train with the staff</h2><a class="more" href="training.html">All training ' + arrow() + '</a></div><div class="progrid">' + D.training.slice(0, 3).map(function (t) { var c = coachById(t.coach); return '<a class="procard" href="training.html#' + t.id + '">' + coachFace(c) + '<div><h3>' + t.name + '</h3><p>With ' + esc(t.who) + '</p><span class="procard__price">' + esc(t.from) + '</span></div></a>'; }).join('') + '<a class="procard procard--ink" href="camps.html"><div><h3>Camps and clinics</h3><p>For any player, any age and skill level, with Inside Pitch and Shane Parsons.</p><span class="procard__price">Sign up ' + arrow() + '</span></div></a></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__hd"><h2>The coaching staff</h2><a class="more" href="coaches.html">All ' + D.coaches.length + ' coaches ' + arrow() + '</a></div><div class="staffrow">' + staff + '</div></div></section>' +
      cta();
  };
  function newsCard(n) {
    return '<a class="newscard" href="news.html?id=' + n.id + '"><span class="newscard__date">' + (n.date ? longDate(n.date) : esc(n.tag)) + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p><span class="more">Read ' + arrow() + '</span></a>';
  }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    var order = ['18U', '17U', '16U', '15U', '14U', '13U', '12U', '11U', '10U'];
    var seen = {};
    var out = D.seasons.map(function (s) {
      var ts = D.teams.filter(function (t) { return t.season === s.id; });
      var cards = order.map(function (a) {
        return ts.filter(function (t) { return t.age === a; }).map(function (t) {
          var anchor = seen[a] ? '' : ' id="age-' + a + '"'; seen[a] = 1;
          return '<a class="teamcard"' + anchor + ' href="team.html?id=' + t.id + '"><span class="teamcard__age">' + t.age + '</span><div><h3>' + esc(t.name) + '</h3><p>' + (t.level ? 'Perfect Game ' + t.level + ' &middot; ' : '') + (t.roster ? t.roster.length + ' on the roster' : 'Roster not yet posted') + (t.record ? ' &middot; ' + t.record : '') + '</p></div>' + arrow() + '</a>';
        }).join('');
      }).join('');
      return '<section class="sec' + (s.id === 's26' ? ' sec--fog' : '') + '"><div class="wrap"><div class="sec__hd"><h2>' + s.name + ' season</h2></div><p class="note">' + s.note + '</p><div class="teamgrid">' + cards + '</div></div></section>';
    }).join('');
    return head('Teams', 'Living Legends fields teams from 10U through 18U. Team names follow the club colors: White, Gray and Black.', 'Santa Clara, California') + out +
      '<section class="sec"><div class="wrap"><p class="note">Teams and rosters are as listed on the club\'s public Perfect Game and Five Tool pages. Players 14U and under are shown by first name and last initial. Records are shown for teams at .500 or better; results on this site are highlights.</p></div></section>' + cta();
  };

  P.team = function () {
    var t = teamById(qs('id')) || D.teams[0];
    var s = D.seasons.filter(function (x) { return x.id === t.season; })[0];
    document.title = t.name + ' | Living Legends Baseball Club';
    var facts = '<div class="facts"><div><span>Season</span><b>' + s.name + '</b></div>' + (t.level ? '<div><span>Perfect Game class</span><b>' + t.level + '</b></div>' : '') + (t.record ? '<div><span>Record</span><b>' + t.record + '</b><i>' + t.recordNote + '</i></div>' : '') + '<div><span>Head coach listed</span><b>Jim Greco</b></div></div>';
    var hl = t.highlights ? '<h2>Highlights</h2><ul class="ticks">' + t.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '';
    var nx = t.next ? '<div class="nextup"><span>Next up</span><b>' + esc(t.next) + '</b></div>' : '';
    var ro;
    if (t.roster) {
      ro = '<div class="tablewrap"><table class="tbl"><thead><tr><th class="num-c">No.</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody>' + t.roster.map(function (r) {
        var p = t.hs ? playerByName(r[1]) : null;
        return '<tr><td class="num-c">' + (r[0] || '') + '</td><td>' + (p ? '<a href="player.html?id=' + p.id + '">' + esc(r[1]) + '</a>' : esc(r[1])) + '</td><td>' + r[2] + '</td><td>' + (r[3] || '') + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="note">' + (t.rosterNote || 'Roster as listed on Perfect Game for ' + s.name + '.') + (t.hs ? '' : ' Players 14U and under are shown by first name and last initial.') + '</p>';
    } else {
      ro = '<div class="empty"><b>Roster goes here</b><p>This team\'s roster is not public yet. When the club posts it, each player shows here with number, position and graduating class.</p></div>';
    }
    var sibs = D.teams.filter(function (x) { return x.season === t.season && x.id !== t.id; }).map(function (x) { return '<a class="chip" href="team.html?id=' + x.id + '">' + x.name + '</a>'; }).join('');
    return head(esc(t.name), t.blurb ? esc(t.blurb) : 'Living Legends ' + esc(t.name) + ', ' + s.name + ' season.', '<a href="teams.html">Teams</a> / ' + s.name) +
      '<section class="sec"><div class="wrap teampage"><div class="teampage__main"><h2>Roster</h2>' + ro + '</div><aside class="teampage__side">' + facts + nx + hl + (t.id === '18u' ? '<p><a class="btn btn--line" href="schedule.html">18U results ' + arrow() + '</a></p>' : '') + '<div class="empty empty--sm"><b>Team photo goes here</b><p>A current team photo and action shots sit at the top of this page.</p></div></aside></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><h2 class="h3">More ' + s.name + ' teams</h2><div class="chips">' + sibs + '</div></div></section>' + cta();
  };

  /* ---------- PLAYERS ---------- */
  P.players = function () {
    var classes = [2027, 2028, 2029];
    var rows = PLAYERS.slice().sort(function (a, b) { return a.cls - b.cls || a.name.split(' ').pop().localeCompare(b.name.split(' ').pop()); }).map(function (p) {
      var h = D.honors[p.name];
      return '<a class="prow" data-cls="' + p.cls + '" data-pos="' + posGroup(p) + '" href="player.html?id=' + p.id + '"><span class="prow__no">' + (p.no || '') + '</span><span class="prow__name"><b>' + esc(p.name) + '</b>' + (h ? '<i>All-tournament' + (h.length > 1 ? ' x' + h.length : '') + '</i>' : '') + '</span><span class="prow__pos">' + p.pos + (p.pos2 ? ' / ' + p.pos2 : '') + '</span><span class="prow__bt">' + (p.bt || '') + '</span><span class="prow__cls">' + p.cls + '</span></a>';
    }).join('');
    return head('Players board', 'Every Living Legends high school player on the club\'s public tournament rosters. Built for college coaches: filter by class or position, tap a name for the player page.', 'For college coaches') +
      '<section class="sec"><div class="wrap">' +
      '<div class="filters"><div class="seg" role="group" aria-label="Graduating class"><button type="button" class="on" data-f="cls" data-v="">All classes</button>' + classes.map(function (c) { return '<button type="button" data-f="cls" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<div class="seg" role="group" aria-label="Position"><button type="button" class="on" data-f="pos" data-v="">All positions</button><button type="button" data-f="pos" data-v="P">Pitchers</button><button type="button" data-f="pos" data-v="C">Catchers</button><button type="button" data-f="pos" data-v="IF">Infield</button><button type="button" data-f="pos" data-v="OF">Outfield</button></div></div>' +
      '<div class="pboard"><div class="prow prow--hd"><span class="prow__no">No.</span><span class="prow__name">Player</span><span class="prow__pos">Position</span><span class="prow__bt">B/T</span><span class="prow__cls">Class</span></div>' + rows + '</div><p class="note" id="pcount"></p>' +
      '<p class="note">Names, numbers, positions, bats/throws and classes are as listed on the public Five Tool roster for Living Legends 18u and on Perfect Game rosters. All-tournament honors are Perfect Game selections. Nothing else about a player is shown.</p>' +
      '<div class="samplebar"><div><b>What a full recruiting page looks like</b><p>Measurables, stats, video and coach contact, filled in by the family and the club.</p></div><a class="btn btn--ink" href="player.html?id=sample">See the Sample Player ' + arrow() + '</a></div>' +
      '</div></section>' + cta();
  };
  function posGroup(p) {
    var g = [], all = [p.pos, p.pos2].join(' ');
    if (/HP/.test(all)) g.push('P'); if (/\bC\b/.test(all)) g.push('C'); if (/1B|2B|3B|SS|MIF/.test(all)) g.push('IF'); if (/OF|CF/.test(all)) g.push('OF');
    return g.join(' ');
  }

  P.player = function () {
    var id = qs('id'), sample = id === 'sample', p = sample ? D.samplePlayer : PLAYERS.filter(function (x) { return x.id === id; })[0];
    if (!p) { p = D.samplePlayer; sample = true; }
    document.title = p.name + ' | Living Legends Baseball Club';
    var teams = sample ? [p.team] : D.teams.filter(function (t) { return t.hs && t.roster && t.roster.some(function (r) { return r[1] === p.name; }); }).map(function (t) { return '<a href="team.html?id=' + t.id + '">' + t.name + ' (' + D.seasons.filter(function (s) { return s.id === t.season; })[0].name + ')</a>'; });
    var h = D.honors[p.name];
    var top = '<section class="pl stripes"><div class="wrap pl__in"><div class="pl__face"><span>' + (sample ? 'SP' : initials(p.name)) + '</span>' + (p.no ? '<i>#' + p.no + '</i>' : '') + '</div><div class="pl__txt">' + eyebrow('<a href="players.html">Players board</a> / Class of ' + p.cls) + '<h1>' + esc(p.name) + (sample ? ' ' + smp('Sample') : '') + '</h1><p class="pl__line">' + p.pos + (p.pos2 ? ' / ' + p.pos2 : '') + (p.bt ? ' &middot; Bats/Throws ' + p.bt : '') + ' &middot; Class of ' + p.cls + '</p></div></div></section>';
    var facts = '<div class="facts facts--row"><div><span>Class</span><b>' + p.cls + '</b></div><div><span>Primary</span><b>' + p.pos + '</b></div>' + (p.pos2 ? '<div><span>Secondary</span><b>' + p.pos2 + '</b></div>' : '') + (p.bt ? '<div><span>Bats / Throws</span><b>' + p.bt + '</b></div>' : '') + '</div>';
    var body;
    if (sample) {
      body = '<p class="lede">' + esc(p.bio) + '</p>' + facts +
        '<h2>Measurables ' + smp() + '</h2><div class="facts facts--row">' + p.measurables.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
        '<h2>Season stats ' + smp() + '</h2><div class="facts facts--row">' + p.stats.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
        '<h2>Video</h2><div class="empty empty--sm"><b>Video link goes here</b><p>A link out to the player\'s own video page. Nothing plays on this site.</p></div>';
    } else {
      body = facts + '<h2>Living Legends teams</h2><p class="lede">' + (teams.length ? teams.join(', ') : 'Listed on the Living Legends 18u Five Tool roster.') + '</p>' +
        (h ? '<h2>Honors</h2><ul class="ticks">' + h.map(function (x) { return '<li>All-tournament, ' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        '<h2>Measurables, stats and video</h2><div class="empty empty--sm"><b>Not published yet</b><p>The club has not published measurables, stats or video for this player. The <a href="player.html?id=sample">Sample Player</a> page shows how this section looks filled in.</p></div>';
    }
    var side = '<div class="card card--ink"><h3>College coaches</h3><p>To ask about ' + (sample ? 'a player' : esc(p.name.split(' ')[0])) + ', contact the program director.</p><p><b>' + esc(C.director) + '</b><br><a href="tel:' + C.tel + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>';
    return top + '<section class="sec"><div class="wrap teampage"><div class="teampage__main">' + body + '</div><aside class="teampage__side">' + side + '<p><a class="btn btn--line" href="players.html">Back to the board</a></p></aside></div></section>';
  };

  /* ---------- COMMITS / ALUMNI ---------- */
  P.commits = function () {
    var cards = D.alumni.map(function (a) { return '<article class="alum"><div class="alum__face"><span>' + initials(a.name) + '</span></div><div class="alum__txt"><h3>' + esc(a.name) + '</h3><b>' + esc(a.college) + '</b><span>' + a.level + '</span><span>' + a.pos + ' &middot; Class of ' + a.cls + '</span>' + (a.note ? '<p>' + esc(a.note) + '</p>' : '') + '</div></article>'; }).join('');
    var hof = D.hallOfFame.map(function (h) { return '<div class="hof"><i>#' + h.no + '</i><b>' + esc(h.name) + '</b></div>'; }).join('');
    return head('College commits', 'Living Legends players who have gone on to college baseball.', 'Legends at the next level') +
      '<section class="sec"><div class="wrap"><div class="alumgrid">' + cards + '</div><p class="note">Commitments are as listed for Living Legends players on the club\'s public Perfect Game organization page and Five Tool roster. Player photos are added as the club supplies them.</p></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>Living Legends Hall of Fame</h2></div><div class="hofrow">' + hof + '</div><p class="note">As named on the club\'s own site.</p></div></section>' + cta();
  };

  /* ---------- CHAMPIONSHIPS ---------- */
  P.championships = function () {
    var tabs = D.titles.map(function (y, i) { return '<button type="button" class="' + (i === 0 ? 'on' : '') + '" data-y="' + i + '">' + y.year + '</button>'; }).join('');
    var panes = D.titles.map(function (y, i) {
      return '<div class="ypane"' + (i === 0 ? '' : ' hidden') + ' data-pane="' + i + '">' + y.groups.map(function (g) {
        return '<div class="tgroup"><h3>' + g.age + '</h3><ul>' + g.rows.map(function (r) { var first = r[0] === '1st'; return '<li class="' + (first ? 'is-first' : '') + '"><span class="place">' + (first ? 'Champions' : 'Runner up') + '</span><b>' + esc(r[1]) + '</b>' + (r[2] ? '<i>MVP ' + esc(r[2]) + '</i>' : '') + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>';
    }).join('');
    var pg = D.pgFinishes.map(function (f) { return '<li><b>' + esc(f[0]) + '</b><i>' + f[1] + '</i></li>'; }).join('');
    var gal = D.wall.map(function (w) { return '<figure class="gitem">' + pic('img/wall/' + w.f + '.webp', w.w, w.h, w.cap || 'Wall of Legends', '', 'img/wall/' + w.f + '.webp') + (w.cap ? '<figcaption>' + esc(w.cap) + '</figcaption>' : '') + '</figure>'; }).join('');
    return head('Championships', 'The Wall of Legends: every title game the club has listed, and the teams that played in them.', 'Wall of Legends') +
      '<section class="nums stripes stripes--dark"><div class="wrap nums__in">' + D.numbers.slice(0, 3).map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.label + '</span><i>' + n.src + '</i></div>'; }).join('') + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__hd"><h2>Recent top three finishes</h2></div><ul class="pglist">' + pg + '</ul><p class="note">From the club\'s Perfect Game organization page, which lists 93 top three finishes in all: 15 titles, 27 runner up and 51 third place.</p></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>Title games by year</h2><div class="seg" id="ytabs" role="group" aria-label="Year">' + tabs + '</div></div>' + panes + '<p class="note">Lists and MVPs are the club\'s own, from its 2017, 2018 and Spring 2019 championship pages.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__hd"><h2>The Wall</h2></div><figure class="gitem gitem--lead">' + medalsPic() + '<figcaption>' + esc(D.medals.cap) + '. From the club\'s Facebook page.</figcaption></figure><div class="gal">' + gal + '</div><p class="note">All other team photos are from the club\'s Wall of Legends, 2017 to 2019. Tap a photo to open it.</p></div></section>' + cta();
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var up = D.upcoming.map(function (u) { return '<div class="ev"><div class="ev__d">' + tile(u.date) + '</div><div class="ev__b"><h3>' + esc(u.title) + (u.real ? '' : ' ' + smp()) + '</h3><p>' + (u.end ? longDate(u.date).replace(/, \d+$/, '') + ' to ' + longDate(u.end) : longDate(u.date)) + ' &middot; ' + esc(u.where) + '</p><span class="chip chip--static">' + esc(u.teams) + '</span></div></div>'; }).join('');
    var res = D.results.map(function (r) {
      return '<div class="res"><div class="res__hd">' + tile(r.date) + '<div><h3>' + esc(r.event) + '</h3><p>18U' + (r.line ? ' &middot; <b>' + r.line + '</b>' : '') + '</p></div></div>' + (r.note ? '<p class="res__note">' + esc(r.note) + '</p>' : '') + (r.games.length ? '<ul class="games">' + r.games.map(function (g) { return '<li><span class="wl wl--' + g[0] + '">' + g[0] + '</span><b>' + g[1] + '</b><span>vs ' + esc(g[2]) + '</span></li>'; }).join('') + '</ul>' : '') + '</div>';
    }).join('');
    return head('Schedule and results', 'What is next, and how the 18U team has done on the Five Tool and Perfect Game circuits.', '2026-27') +
      '<section class="sec"><div class="wrap"><div class="sec__hd"><h2>Coming up</h2></div><div class="evlist">' + up + '</div><p class="note">The PG West MLK Championship entry is real (Perfect Game team pages). Rows marked Sample are made up to show how practices and games would list here.</p></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>18U results</h2></div><div class="reslist">' + res + '</div><p class="note">Results shown are highlights: wins and ties from the team\'s public Five Tool page, plus its Perfect Game finish in San Diego. The 18U team\'s Five Tool record across all seasons is 14-13-1.</p></div></section>' + cta();
  };

  /* ---------- FORMS ---------- */
  function fld(label, name, type, opt) {
    opt = opt || {};
    var req = opt.optional ? '' : ' required', id = 'f_' + name, inp;
    if (type === 'select') inp = '<select id="' + id + '" name="' + name + '"' + req + '><option value="">Choose</option>' + opt.options.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>';
    else if (type === 'textarea') inp = '<textarea id="' + id + '" name="' + name + '" rows="3"' + req + '></textarea>';
    else inp = '<input id="' + id + '" name="' + name + '" type="' + type + '"' + req + (opt.ph ? ' placeholder="' + opt.ph + '"' : '') + (opt.ac ? ' autocomplete="' + opt.ac + '"' : '') + '>';
    return '<label class="fld' + (opt.wide ? ' fld--wide' : '') + '" for="' + id + '"><span>' + label + (opt.optional ? ' <i>optional</i>' : '') + '</span>' + inp + '</label>';
  }
  function segf(label, name, opts, checked) {
    return '<fieldset class="fld fld--wide segf"><legend>' + label + '</legend><div class="seg seg--form">' + opts.map(function (o, i) { return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (i === (checked || 0) ? ' checked' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div></fieldset>';
  }
  var POS = ['C', '1B', '2B', '3B', 'SS', 'OF'];
  function done(title, lines) { return '<div class="done" role="status" tabindex="-1"><span class="done__tag">Sample site</span><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__small">Nothing was sent or saved. On the live site this form would go straight to the club.</p><button type="button" class="btn btn--line" data-again>Start over</button></div>'; }
  function wireForm(id, makeDone) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var box = document.createElement('div'); box.innerHTML = makeDone(new FormData(f)); var d = box.firstChild;
      f.hidden = true; f.parentNode.insertBefore(d, f); d.focus(); d.scrollIntoView({ block: 'center' });
      d.querySelector('[data-again]').addEventListener('click', function () { d.remove(); f.reset(); f.hidden = false; f.dispatchEvent(new Event('change')); f.scrollIntoView({ block: 'start' }); });
    });
  }

  P.tryouts = function () {
    return head('Tryouts', 'We are currently holding tryouts for all age groups (10U to 18U). If you are interested in scheduling a tryout, please fill out the form below.', 'Join Living Legends') +
      '<section class="sec"><div class="wrap formpage"><div class="formpage__main">' +
      '<form class="form" id="tryForm" novalidate>' +
      '<h2>Tryout form</h2>' +
      segf('Team trying out for', 'team', ['18U', '16U', '14U', '13U', '12U', '11U', '10U'], 2) +
      '<div class="fgrid">' + fld('Player\'s name', 'player', 'text', { ac: 'off' }) + fld('Date of birth', 'dob', 'date') + fld('Current school', 'school', 'text') + fld('Current grade', 'grade', 'text') + fld('High school grad year', 'grad', 'number', { ph: '2031' }) + fld('Height', 'height', 'text', { ph: '5 ft 6' }) + fld('Weight', 'weight', 'text') + '</div>' +
      segf('Bats', 'bats', ['Right', 'Left', 'Switch']) + segf('Throws', 'throws', ['Right', 'Left']) +
      '<div class="fgrid">' + fld('Primary position', 'pos1', 'select', { options: POS }) + fld('Secondary position', 'pos2', 'select', { options: POS }) + '</div>' +
      segf('Pitcher', 'pitcher', ['Does not pitch', 'Starter', 'Reliever', 'Starter and reliever']) +
      '<h3 class="form__sub">Parent or guardian</h3><div class="fgrid">' + fld('Parent\'s name', 'parent', 'text', { ac: 'name' }) + fld('Parent\'s email', 'email', 'email', { ac: 'email' }) + fld('Parent\'s phone number', 'phone', 'tel', { ac: 'tel' }) + '</div>' +
      '<h3 class="form__sub">Baseball background</h3><div class="fgrid">' + fld('Previous travel ball experience', 'travel', 'textarea', { wide: true }) + fld('Players you know currently playing for Living Legends', 'know', 'textarea', { wide: true, optional: true }) + fld('Current or previous rec ball league', 'rec', 'text', { wide: true, ph: 'Briarwood Little League, Campbell Pony' }) + '</div>' +
      '<button class="btn btn--ink btn--big" type="submit">Send tryout form ' + arrow() + '</button><p class="form__fine">Sample site: this form sends nothing.</p></form></div>' +
      '<aside class="formpage__side"><div class="card card--ink"><h3>Invite only</h3><p>' + esc(C.invite) + '</p></div><div class="card"><h3>Questions</h3><p><b>' + esc(C.director) + '</b>, Program Director<br><a href="tel:' + C.tel + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div><div class="card"><h3>What we look for</h3><p>' + esc(C.welcome2) + '</p></div></aside></div></section>';
  };

  P.register = function () {
    var sizes = ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'];
    return head('Register', 'For players who have been offered a roster spot. Fill out the player profile and pick a payment plan.', 'Player profile') +
      '<section class="sec"><div class="wrap formpage"><div class="formpage__main"><form class="form" id="regForm" novalidate>' +
      '<h2>Player profile</h2>' + segf('Team', 'team', ['18U', '17U', '16U', '15U', '14U', '13U', '12U', '11U', '10U'], 4) +
      '<div class="fgrid">' + fld('Player\'s name', 'player', 'text', { ac: 'off' }) + fld('Date of birth', 'dob', 'date') + fld('High school grad year', 'grad', 'number') + fld('Shirt / jersey size', 'size', 'select', { options: sizes }) + fld('Jersey numbers', 'nums', 'text', { ph: 'Choose up to 3 numbers' }) + fld('Primary position', 'pos1', 'select', { options: POS }) + '</div>' +
      segf('Bats', 'bats', ['Right', 'Left', 'Switch']) + segf('Throws', 'throws', ['Right', 'Left']) + segf('Pitcher', 'pitcher', ['Yes', 'No'], 1) +
      '<h3 class="form__sub">Parents</h3><div class="fgrid">' + fld('Parent 1 name', 'p1', 'text', { ac: 'name' }) + fld('Parent 1 email', 'e1', 'email', { ac: 'email' }) + fld('Parent 1 phone number', 'ph1', 'tel', { ac: 'tel' }) + fld('Parent 2 name', 'p2', 'text', { optional: true }) + fld('Parent 2 email', 'e2', 'email', { optional: true }) + fld('Parent 2 phone number', 'ph2', 'tel', { optional: true }) + '</div>' +
      segf('Parent interested in coaching?', 'coach', ['No', 'Yes']) +
      '<h3 class="form__sub">Season fee ' + smp('Sample amounts') + '</h3><div class="plans">' +
      '<label class="plan"><input type="radio" name="plan" value="Pay in full" checked><span><b>Pay in full</b><i>One payment of $1,200</i></span></label>' +
      '<label class="plan"><input type="radio" name="plan" value="Three payments"><span><b>Three payments</b><i>$400 now, then two more of $400</i></span></label></div>' +
      '<p class="note">The club does not post its fees. These amounts are made up. No card details are taken on this sample page.</p>' +
      '<button class="btn btn--ink btn--big" type="submit">Submit registration ' + arrow() + '</button><p class="form__fine">Sample site: this form sends nothing and takes no payment.</p></form></div>' +
      '<aside class="formpage__side"><div class="card card--ink"><h3>Not on a team yet?</h3><p>Registration is for players who have already been invited. Start with the tryout form.</p><p><a class="btn btn--paper" href="tryouts.html">Tryout form</a></p></div><div class="card"><h3>Questions</h3><p><b>' + esc(C.director) + '</b><br><a href="tel:' + C.tel + '">' + C.phone + '</a></p></div></aside></div></section>';
  };

  /* ---------- TRAINING ---------- */
  P.training = function () {
    var progs = D.training.map(function (t) {
      var c = coachById(t.coach);
      return '<article class="prog" id="' + t.id + '"><div class="prog__hd">' + coachFace(c) + '<div><h2>' + t.name + '</h2><p>Instructor: <a href="coaches.html#' + c.id + '">' + esc(t.who) + '</a></p></div></div><p>' + esc(t.blurb) + '</p>' +
        (t.where ? '<p class="prog__where"><b>Where</b> ' + esc(t.where) + '</p>' : '') +
        (t.groups ? '<h3>Group programs</h3><ul class="ticks">' + t.groups.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul>' : '') +
        '<h3>' + (t.groups ? 'Private programs and add-ons' : 'Rates') + '</h3><ul class="rates">' + t.options.map(function (o) { return '<li><span><b>' + esc(o.name) + '</b><i>' + esc(o.sub) + '</i></span><em>' + (o.price ? money(o.price) : 'Ask') + '</em></li>'; }).join('') + '</ul>' +
        (t.groupNote ? '<p class="note">' + esc(t.groupNote) + '</p>' : '') +
        '<p class="prog__act"><a class="btn btn--ink" href="#book" data-pick="' + t.id + '">Book ' + t.name.toLowerCase() + ' ' + arrow() + '</a><span>' + esc(t.contact) + '</span></p></article>';
    }).join('');
    var form = '<form class="form form--book" id="bookForm" novalidate><h2 id="book">Book a session</h2>' +
      '<div class="step"><b>1</b><span>Pick a program</span></div><div class="seg seg--form seg--wrap" role="radiogroup" aria-label="Program">' + D.training.map(function (t, i) { return '<label><input type="radio" name="prog" value="' + t.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + t.name + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Tap what you want</span></div><div id="bookOpts" class="opts"></div>' +
      '<div class="total" aria-live="polite"><span>Total</span><b id="bookTotal">$0</b><i id="bookCount">Nothing picked yet</i></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div><div class="fgrid">' + fld('Player\'s name', 'player', 'text', { ac: 'off' }) + fld('Player\'s age', 'age', 'number') + fld('Parent\'s name', 'parent', 'text', { ac: 'name' }) + fld('Parent\'s phone number', 'phone', 'tel', { ac: 'tel' }) + fld('Parent\'s email', 'email', 'email', { ac: 'email' }) + fld('Good days and times', 'when', 'text', { optional: true, ph: 'Weekday evenings' }) + '</div>' +
      '<button class="btn btn--ink btn--big" type="submit">Request these sessions ' + arrow() + '</button><p class="form__fine">Sample site: this form sends nothing and takes no payment. Rates are the ones posted on the club\'s Programs page.</p></form>';
    return head('Training', 'Private lessons and group programs with the Living Legends instructors: throwing, hitting, catching, and strength and conditioning.', 'Programs') +
      '<section class="sec"><div class="wrap trainwrap"><div class="trainwrap__progs">' + progs + '</div><div class="trainwrap__form">' + form + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap samplebar"><div><b>Camps and clinics</b><p>For any player, any age and skill level.</p></div><a class="btn btn--ink" href="camps.html">See camps and sign up ' + arrow() + '</a></div></section>';
  };
  function wireTraining() {
    var f = document.getElementById('bookForm'); if (!f) return;
    var box = document.getElementById('bookOpts'), tot = document.getElementById('bookTotal'), cnt = document.getElementById('bookCount');
    function cur() { var v = f.querySelector('input[name=prog]:checked').value; return D.training.filter(function (t) { return t.id === v; })[0]; }
    function draw() {
      var t = cur();
      box.innerHTML = t.options.map(function (o) { return '<label class="opt"><input type="checkbox" name="opt" value="' + o.id + '"' + (t.options.length === 1 ? ' checked' : '') + '><span class="opt__box" aria-hidden="true"></span><span class="opt__txt"><b>' + esc(o.name) + '</b><i>' + esc(o.sub) + '</i></span><em>' + (o.price ? money(o.price) : 'Ask') + '</em></label>'; }).join('');
      sum();
    }
    function picked() { var t = cur(), ids = [].map.call(f.querySelectorAll('input[name=opt]:checked'), function (i) { return i.value; }); return t.options.filter(function (o) { return ids.indexOf(o.id) > -1; }); }
    function sum() { var p = picked(), s = p.reduce(function (a, o) { return a + o.price; }, 0); tot.textContent = money(s); cnt.textContent = p.length ? p.length + (p.length === 1 ? ' item' : ' items') + ' with ' + cur().who : 'Nothing picked yet'; }
    f.addEventListener('change', function (e) { if (e.target.name === 'prog' || e.type === 'change' && !e.target.name) draw(); else sum(); });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (!b) return; var r = f.querySelector('input[name=prog][value=' + b.getAttribute('data-pick') + ']'); r.checked = true; draw(); });
    draw();
    f.addEventListener('submit', function (e) { if (!picked().length) { e.preventDefault(); e.stopImmediatePropagation(); cnt.textContent = 'Pick at least one item above'; box.scrollIntoView({ block: 'center' }); } }, true);
    wireForm('bookForm', function (fd) { var p = picked(), s = p.reduce(function (a, o) { return a + o.price; }, 0); return done('Request ready for ' + esc(fd.get('player')), ['<b>' + cur().name + '</b> with ' + esc(cur().who), p.map(function (o) { return esc(o.name) + (o.price ? ', ' + money(o.price) : ''); }).join('<br>'), '<b>Total ' + money(s) + '</b>']); });
  }

  /* ---------- CAMPS ---------- */
  P.camps = function () {
    var K = D.camps;
    var sess = K.sessions.map(function (s) { var d = dt(s.date); return '<label class="opt opt--sess"><input type="checkbox" name="sess" value="' + s.id + '"><span class="opt__box" aria-hidden="true"></span><span class="opt__txt"><b>' + esc(s.name) + '</b><i>' + DAY[d.getDay()] + ', ' + longDate(s.date) + ' &middot; ' + s.time + '</i></span><em>' + money(s.price) + '</em></label>'; }).join('');
    return head('Camps and clinics', esc(K.lead), 'Programs') +
      '<section class="sec"><div class="wrap campwrap"><div class="campwrap__info">' + pic('img/photos/camp.webp', 600, 400, 'Living Legends players and coaches on the infield grass at a workout', '', 'img/photos/camp.webp') +
      '<h2>Who runs them</h2><div class="minis">' + ['hall', 'parsons'].map(function (id) { var c = coachById(id); return '<a class="staffmini staffmini--row" href="coaches.html#' + c.id + '">' + coachFace(c) + '<span><b>' + esc(c.name) + '</b><i>' + esc(c.role) + '</i></span></a>'; }).join('') + '</div>' +
      '<p>Cory Hall played three seasons at Santa Clara University and three years in the Kansas City Royals minor league organization. Shane Parsons is the lead hitting instructor for the entire Living Legends program.</p>' +
      '<div class="card"><h3>More information</h3><p>Contact ' + esc(C.director) + ' at <a href="mailto:' + C.email + '">' + C.email + '</a> or <a href="tel:' + C.tel + '">' + C.phone + '</a>.</p></div>' +
      '<p class="note">The partnership and wording above are from the club\'s Programs page. The club does not post camp dates or prices, so the sessions in the sign up are marked Sample.</p></div>' +
      '<div class="campwrap__form"><form class="form form--book" id="campForm" novalidate><h2>Sign up</h2>' +
      '<div class="step"><b>1</b><span>Player\'s age group</span></div><div class="seg seg--form seg--wrap" role="radiogroup" aria-label="Age group">' + K.ages.map(function (a, i) { return '<label><input type="radio" name="age" value="' + a + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Tap the sessions you want ' + smp('Sample dates and prices') + '</span></div><div class="opts">' + sess + '</div>' +
      '<div class="total" aria-live="polite"><span>Total</span><b id="campTotal">$0</b><i id="campCount">No sessions picked yet</i></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div><div class="fgrid">' + fld('Player\'s name', 'player', 'text', { ac: 'off' }) + fld('Current team or league', 'team', 'text', { optional: true }) + fld('Parent\'s name', 'parent', 'text', { ac: 'name' }) + fld('Parent\'s phone number', 'phone', 'tel', { ac: 'tel' }) + fld('Parent\'s email', 'email', 'email', { ac: 'email', wide: true }) + '</div>' +
      '<button class="btn btn--ink btn--big" type="submit">Save my spot ' + arrow() + '</button><p class="form__fine">Sample site: this form sends nothing and takes no payment.</p></form></div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap samplebar"><div><b>Want one on one work instead?</b><p>Private lessons with posted rates for throwing, hitting and fitness.</p></div><a class="btn btn--ink" href="training.html">See training ' + arrow() + '</a></div></section>';
  };
  function wireCamps() {
    var f = document.getElementById('campForm'); if (!f) return;
    var tot = document.getElementById('campTotal'), cnt = document.getElementById('campCount');
    function picked() { var ids = [].map.call(f.querySelectorAll('input[name=sess]:checked'), function (i) { return i.value; }); return D.camps.sessions.filter(function (s) { return ids.indexOf(s.id) > -1; }); }
    function sum() { var p = picked(), s = p.reduce(function (a, o) { return a + o.price; }, 0); tot.textContent = money(s); cnt.textContent = p.length ? p.length + (p.length === 1 ? ' session' : ' sessions') + ', ages ' + f.querySelector('input[name=age]:checked').value : 'No sessions picked yet'; }
    f.addEventListener('change', sum);
    f.addEventListener('submit', function (e) { if (!picked().length) { e.preventDefault(); e.stopImmediatePropagation(); cnt.textContent = 'Pick at least one session above'; tot.parentNode.scrollIntoView({ block: 'center' }); } }, true);
    wireForm('campForm', function (fd) { var p = picked(), s = p.reduce(function (a, o) { return a + o.price; }, 0); return done(esc(fd.get('player')) + ' is on the list', ['Age group: ' + esc(fd.get('age')), p.map(function (o) { return esc(o.name) + ', ' + longDate(o.date) + ', ' + money(o.price); }).join('<br>'), '<b>Total ' + money(s) + '</b> (sample prices)']); });
  }

  /* ---------- COACHES / ABOUT ---------- */
  P.coaches = function () {
    var cards = D.coaches.map(function (c) { return '<article class="coach" id="' + c.id + '">' + coachFace(c, 'face--lg') + '<div class="coach__txt"><h2>' + esc(c.name) + '</h2><b>' + esc(c.role) + '</b>' + c.lines.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '<p>' + esc(c.bio) + '</p></div></article>'; }).join('');
    return head('Coaching staff', 'Offer individual, team and group instruction by top local coaches and instructors. That is one of the program\'s goals, and this is the staff that does it.', D.coaches.length + ' coaches and instructors') +
      '<section class="sec"><div class="wrap"><div class="coachgrid">' + cards + '</div><p class="note">Names, titles, photos and bios are from the staff list on the club\'s About page. Bios are trimmed for length.</p></div></section>' + cta();
  };
  P.about = function () {
    var A = D.about;
    return head('About Living Legends', esc(A.lead), 'Program overview') +
      '<section class="sec"><div class="wrap split split--top"><div><p class="lede">' + esc(C.welcome) + '</p><p>' + esc(C.welcome2) + '</p><p class="motto">' + esc(C.tagline) + '</p></div><div>' + pic('img/wall/luau-2018-a.webp', 960, 737, 'The Luau champions, 2018', '', 'img/wall/luau-2018-a.webp') + '<p class="note">The Luau champions, 2018. From the club\'s Wall of Legends.</p></div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap split split--top"><div><h2>Our philosophy</h2><ul class="ticks ticks--big">' + A.philosophy.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><h2>Program goals</h2><ul class="ticks ticks--big">' + A.goals.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec"><div class="wrap prose"><h2>How we run it</h2>' + A.body.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '<p><a class="btn btn--ink" href="coaches.html">Meet the coaching staff ' + arrow() + '</a> <a class="btn btn--line" href="championships.html">Wall of Legends</a></p></div></section>' +
      '<section class="nums stripes stripes--dark"><div class="wrap nums__in">' + D.numbers.map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.label + '</span><i>' + n.src + '</i></div>'; }).join('') + '</div></section>' + cta();
  };

  /* ---------- PHOTOS / NEWS / CONTACT ---------- */
  P.photos = function () {
    var alb = D.albums.map(function (a) { return '<figure class="gitem">' + pic('img/photos/' + a.f + '.webp', 4, 3, a.cap, '', 'img/photos/' + a.f + '.webp') + '<figcaption>' + esc(a.cap) + '</figcaption></figure>'; }).join('');
    var fl = D.fields.map(function (a) { return '<figure class="gitem">' + pic('img/photos/' + a.f + '.webp', 16, 9, a.cap, '', 'img/photos/' + a.f + '.webp') + '<figcaption>' + esc(a.cap) + '</figcaption></figure>'; }).join('');
    var gal = D.wall.map(function (w) { return '<figure class="gitem">' + pic('img/wall/' + w.f + '.webp', w.w, w.h, w.cap || 'Wall of Legends', '', 'img/wall/' + w.f + '.webp') + (w.cap ? '<figcaption>' + esc(w.cap) + '</figcaption>' : '') + '</figure>'; }).join('');
    return head('Photos', 'Title teams, team albums and days at the field. Tap any photo to open it.', 'Gallery') +
      '<section class="sec"><div class="wrap"><figure class="gitem gitem--lead">' + medalsPic() + '<figcaption>' + esc(D.medals.cap) + '. From the club\'s Facebook page.</figcaption></figure><div class="sec__hd sec__hd--gap"><h2>Wall of Legends</h2></div><div class="gal">' + gal + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>Team albums</h2></div><div class="gal gal--even">' + alb + '</div><div class="sec__hd sec__hd--gap"><h2>At the field</h2></div><div class="gal gal--wide">' + fl + '</div><p class="note">All photos are from the club\'s own site, apart from the one at the top, which is from its Facebook page. Album names are the club\'s.</p></div></section>' + cta();
  };
  P.news = function () {
    var id = qs('id'), n = D.news.filter(function (x) { return x.id === id; })[0];
    if (n) {
      document.title = n.title + ' | Living Legends Baseball Club';
      return head(esc(n.title), '', '<a href="news.html">News</a> / ' + (n.date ? longDate(n.date) : esc(n.tag))) +
        '<section class="sec"><div class="wrap prose">' + n.body.map(function (b, i) { return '<p' + (i === 0 ? ' class="lede"' : '') + '>' + esc(b) + '</p>'; }).join('') + '<p><a class="btn btn--line" href="news.html">All news</a> <a class="btn btn--ink" href="schedule.html">Schedule and results ' + arrow() + '</a></p></div></section>' +
        '<section class="sec sec--fog"><div class="wrap"><div class="sec__hd"><h2>More news</h2></div><div class="newsgrid">' + D.news.filter(function (x) { return x.id !== n.id; }).slice(0, 3).map(newsCard).join('') + '</div></div></section>';
    }
    return head('News', 'Results and club updates.', 'Living Legends') + '<section class="sec"><div class="wrap"><div class="newsgrid">' + D.news.map(newsCard).join('') + '</div><p class="note">Stories are written from the team\'s public Five Tool and Perfect Game results and from the club\'s own site.</p></div></section>' + cta();
  };
  P.contact = function () {
    var map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.addr1 + ' ' + C.addr2);
    return head('Contact', 'Please contact us if you need any further information or are interested in the Living Legends program.', 'Get in touch') +
      '<section class="sec"><div class="wrap formpage"><div class="formpage__main"><form class="form" id="contactForm" novalidate><h2>Send a message</h2><div class="fgrid">' + fld('First name', 'first', 'text', { ac: 'given-name' }) + fld('Last name', 'last', 'text', { ac: 'family-name' }) + fld('Email', 'email', 'email', { ac: 'email', wide: true }) + fld('Comment', 'comment', 'textarea', { wide: true }) + '</div><button class="btn btn--ink btn--big" type="submit">Send ' + arrow() + '</button><p class="form__fine">Sample site: this form sends nothing.</p></form></div>' +
      '<aside class="formpage__side"><div class="card card--ink"><h3>' + esc(C.director) + '</h3><p>Program Director</p><p><a class="biglink" href="tel:' + C.tel + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<div class="card"><h3>Email</h3><p><a href="mailto:' + C.info + '">' + C.info + '</a></p><h3>Mailing address</h3><p>' + C.addr1 + '<br>' + C.addr2 + '</p></div>' +
      '<div class="card"><h3>Living Legends practice facility</h3><p>' + C.addr1.replace('.', '') + ', ' + C.addr2 + '</p><p><a class="btn btn--line" href="' + map + '" target="_blank" rel="noopener">Open in Maps</a></p></div>' +
      '<div class="card"><h3>Follow</h3><p><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> &middot; <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></p></div></aside></div></section>';
  };

  /* ---------- RENDER + WIRING ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" class="lb__x" aria-label="Close photo">Close</button><figure><img alt="" src="img/icon.png"><figcaption></figcaption></figure></div>';

  var mb = document.getElementById('menuBtn'), dr = document.getElementById('drawer');
  mb.addEventListener('click', function () { var o = dr.hidden; dr.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('noscroll', o); mb.querySelector('b').textContent = o ? 'Close' : 'Menu'; });
  var more = document.getElementById('moreBtn'), mm = document.getElementById('moreMenu');
  more.addEventListener('click', function (e) { e.stopPropagation(); mm.hidden = !mm.hidden; more.setAttribute('aria-expanded', String(!mm.hidden)); });
  document.addEventListener('click', function (e) { if (!mm.hidden && !e.target.closest('.hd__more')) { mm.hidden = true; more.setAttribute('aria-expanded', 'false'); } });

  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), lbc = lb.querySelector('figcaption'), lastFocus;
  function openLb(el) { lastFocus = el; lbi.src = el.getAttribute('data-full'); lbi.alt = el.getAttribute('data-cap') || ''; lbc.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); }
  function closeLb() { lb.hidden = true; lbi.src = 'img/icon.png'; document.body.classList.remove('noscroll'); if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) { var p = e.target.closest('[data-full]'); if (p) { openLb(p); return; } if (!lb.hidden && (e.target === lb || e.target.closest('.lb__x') || e.target === lbi)) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); } });

  if (page === 'players') {
    var state = { cls: '', pos: '' }, rows = [].slice.call(document.querySelectorAll('.pboard a.prow')), pc = document.getElementById('pcount');
    var apply = function () { var n = 0; rows.forEach(function (r) { var ok = (!state.cls || r.getAttribute('data-cls') === state.cls) && (!state.pos || r.getAttribute('data-pos').split(' ').indexOf(state.pos) > -1); r.hidden = !ok; if (ok) n++; }); pc.textContent = n + (n === 1 ? ' player' : ' players') + ' shown'; };
    document.querySelector('.filters').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; state[b.getAttribute('data-f')] = b.getAttribute('data-v'); [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); apply(); });
    apply();
  }
  if (page === 'championships') {
    document.getElementById('ytabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); [].forEach.call(document.querySelectorAll('.ypane'), function (p) { p.hidden = p.getAttribute('data-pane') !== b.getAttribute('data-y'); }); });
  }
  if (page === 'training') wireTraining();
  if (page === 'camps') wireCamps();
  wireForm('tryForm', function (fd) { return done('Tryout form ready for ' + esc(fd.get('player')), ['Trying out for: <b>' + esc(fd.get('team')) + '</b>', 'The club would reply to ' + esc(fd.get('parent')) + ' to schedule a tryout.']); });
  wireForm('regForm', function (fd) { return done(esc(fd.get('player')) + ' is registered', ['Team: <b>' + esc(fd.get('team')) + '</b>', 'Payment plan: ' + esc(fd.get('plan')) + ' (sample amounts)']); });
  wireForm('contactForm', function (fd) { return done('Thanks, ' + esc(fd.get('first')), ['Your message would go to the club.']); });
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 60);
})();
