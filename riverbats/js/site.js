/* Cincinnati Riverbats sample site. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  var D = window.RB, C = D.club, app = document.getElementById('app'), page = document.body.dataset.page;
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + t.last; }
  function ini(n) { var p = n.replace(/"[^"]*"/g, '').replace(/\b(Jr\.?)\b/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  var RIVER = '<svg class="river" viewBox="0 0 132 12" aria-hidden="true"><path d="M2 8c11 0 11-5 22-5s11 5 22 5 11-5 22-5 11 5 22 5 11-5 22-5 11 5 18 5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
  var SAMPLE = '<span class="tag-sample">Sample</span>';
  function pic(src, alt, ratio, pos, cls) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt) + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function zoom(src, alt, ratio, cap, cls) { return '<button type="button" class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '" data-zoom="' + src + '" data-cap="' + esc(cap || alt) + '"><img src="' + src + '" alt="' + esc(alt) + '"></button>'; }

  var NAV = [['index.html', 'Home', 'home'], ['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['commits.html', 'College', 'commits'], ['schedule.html', 'Schedule', 'schedule'], ['coaches.html', 'Coaches', 'coaches'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['sponsors.html', 'Partners', 'sponsors'], ['contact.html', 'Contact', 'contact'], ['register.html', 'Register', 'register'], ['tryouts.html', 'Tryouts', 'tryouts']];
  var navOn = { team: 'teams', player: 'players' }[page] || page;
  function header() {
    var desk = NAV.filter(function (n) { return ['home', 'register', 'sponsors', 'about'].indexOf(n[2]) < 0; }).map(function (n) {
      return '<a href="' + n[0] + '" class="' + (n[2] === 'tryouts' ? 'cta ' : '') + (n[2] === navOn ? 'on' : '') + '">' + n[1] + '</a>';
    }).join('');
    var mob = NAV.map(function (n) { return '<a href="' + n[0] + '" class="' + (n[2] === navOn ? 'on' : '') + '">' + n[1] + '</a>'; }).join('');
    return '<header class="hdr"><div class="wrap"><a class="brand" href="index.html"><img src="img/logo.png" alt="Cincinnati Riverbats R logo" width="422" height="523"><b><span>Cincinnati</span>Riverbats</b></a>' +
      '<nav class="nav" aria-label="Main">' + desk + '</nav><button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div><nav class="menu" id="menu" aria-label="All pages">' + mob + '</nav></header>';
  }
  function footer() {
    return '<footer class="ftr"><div class="wrap"><div class="top"><img src="img/logo.png" alt="" width="422" height="523"><span>Cincinnati Riverbats Baseball. Est. 2002.</span></div>' +
      '<div><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="commits.html">College</a><a href="sponsors.html">Partners</a><a href="contact.html">Contact</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></div>' +
      '<div class="note">Sample site built for Cincinnati Riverbats by Main Line Web Design. Not the club\'s official site.</div></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-label="Photo"><button type="button">Close</button><img alt=""><p></p></div>';
  }
  function phead(title, sub, crumb) {
    return '<section class="phead"><div class="wrap">' + (crumb ? '<a class="crumb" href="' + crumb[0] + '">' + crumb[1] + '</a>' : '') + '<h1>' + title + '</h1>' + RIVER.replace('class="river"', 'class="river" style="color:#f7c81e"') + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }
  function teamTile(t) { return '<a class="team' + (t.hs ? ' hs' : '') + '" href="team.html?t=' + t.id + '"><b>' + t.age + '</b><span>' + esc(t.last) + '</span><i>Coach ' + esc(t.coach) + '</i></a>'; }
  function done(title, text) { return '<div class="done" role="status"><h3>' + title + '</h3><p>' + text + '</p><p class="small" style="margin:0">This is a sample site. Nothing was sent and nothing was saved.</p></div>'; }
  function uniq(list) { var s = {}; list.forEach(function (c) { s[c[1]] = 1; }); return Object.keys(s).length; }
  function ageOptions() { var seen = {}; return D.teams.filter(function (t) { if (seen[t.age]) return false; seen[t.age] = 1; return true; }).map(function (t) { return '<option value="' + t.age + '">' + t.age + '</option>'; }).join(''); }
  function coachesFor(age) { return D.teams.filter(function (t) { return t.age === age; }).map(function (t) { return 'Coach ' + t.last; }).join(' and '); }

  var P = {};

  P.home = function () {
    var d1 = uniq(D.commits.filter(function (c) { return c[3] === 'NCAA D1'; }));
    var titles = D.titles.map(function (t) {
      return '<div class="card title-card">' + zoom(t.img, t.team + ' ' + t.title + ' champions team photo', t.w + '/' + t.h, t.team + ', ' + t.title + ' champions') + '<div class="pad"><div class="place">' + t.team + ' ' + t.place + '</div><h3>' + esc(t.title) + '</h3></div></div>';
    }).join('');
    var strip = ['album-16', 'album-13', 'album-23', 'album-15'].map(function (f) { var a = D.album.filter(function (x) { return x.f === f; })[0]; return zoom('img/photos/' + f + '.webp', a.cap || 'Riverbats team photo', '3/2', a.cap); }).join('');
    return '<section class="hero"><div class="hero-in">' +
      '<div class="pic"><img src="img/photos/album-07.webp" alt="Riverbats players in white Cincinnati uniforms holding tournament champion plaques" fetchpriority="high"></div>' +
      '<div class="hero-txt"><img class="hero-logo" src="img/logo.png" alt="Riverbats R logo" width="422" height="523"><p class="eyebrow">Cincinnati, Ohio. Est. 2002.</p><h1>More than a team. <em>A baseball family.</em></h1>' +
      '<p>A proven tradition since 2002. We started with one team. Today the Riverbats field 13 teams from 9U to 17U, and we take your athlete through the journey from 8 to 18.</p>' +
      '<div class="btns"><a class="btn" href="tryouts.html">2027 Tryouts</a><a class="btn ghost" href="teams.html">Our Teams</a></div>' +
      '<p class="cap">Photo: 14U Warren County Showdown champions, from the club\'s Past Champions album.</p></div></div>' +
      '<div class="facts"><div><b>2002</b><span>Year the first Riverbats team took the field</span></div><div><b>13</b><span>Teams, 9U through 17U</span></div><div><b>130+</b><span>College commitments listed since 2013</span></div><div><b>' + d1 + '</b><span>Of them to NCAA Division I programs</span></div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="eyebrow">On the field</p><h2>Champions</h2>' + RIVER + '<div class="grid g3">' + titles + '</div><div class="btns"><a class="btn line" href="schedule.html">Titles and top finishes</a></div></div></section>' +

      '<section class="sec blk"><div class="wrap split"><div style="max-width:260px">' + zoom('img/photos/rust-giants.webp', 'Carter Rust in a San Francisco Giants jersey after signing', '443/590', 'Carter Rust after signing with the San Francisco Giants. Photo from the club.') + '</div>' +
      '<div><p class="eyebrow">Once a Riverbat, always a Riverbat</p><h2>Carter Rust signs with the Giants</h2>' + RIVER + '<p class="lede">Carter Rust, a member of the Riverbats\' 2020/2021 graduating team, signed with the San Francisco Giants organization after helping West Chester University reach the 2026 NCAA Division II National Championship Series.</p><div class="btns"><a class="btn" href="news.html#rust-giants">Read the story</a><a class="btn ghost" href="commits.html">College commitments</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="eyebrow">2027 season</p><h2>13 teams. 9U to 17U.</h2>' + RIVER + '<div class="teams">' + D.teams.map(teamTile).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap"><p class="eyebrow">Bigger than baseball</p><h2>The 8 C\'s</h2>' + RIVER + '<p class="lede">We teach our athletes not only the game of baseball, but life lessons. Every Riverbat is coached on the same eight things.</p><ol class="cs">' + D.eightCs.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ol></div></section>' +

      '<section class="sec"><div class="wrap split rev"><div><p class="eyebrow">Tryouts</p><h2>Be part of a proven tradition</h2>' + RIVER + '<p class="lede">The 2027 organizational tryout form is open through ' + C.tryoutDeadline + '. Tell us your player\'s age group and the right coach will reach out.</p><div class="btns"><a class="btn green" href="tryouts.html">Tryout interest form</a><a class="btn line" href="coaches.html">Meet the coaches</a></div></div>' +
      '<div class="flyers">' + zoom('img/flyers/tryout-15u-theiss.webp', 'Club flyer: 15U Theiss private tryouts for the 2027 season', '1/1', '15U Theiss tryout flyer, from the club') + zoom('img/flyers/tryout-11u-smith.webp', 'Club flyer: 11U Smith open tryouts for the 2027 season', '940/1002', '11U Smith tryout flyer, from the club') + '</div></div></section>' +

      '<section class="sec" style="padding-top:0"><div class="wrap"><p class="eyebrow">Past champions</p><h2>From the album</h2>' + RIVER + '<div class="strip">' + strip + '</div><div class="btns"><a class="btn line" href="photos.html">All photos</a></div></div></section>' +

      '<section class="sec" style="padding-top:0"><div class="wrap split"><div><p class="eyebrow">News</p><h2>Announcements</h2>' + RIVER + '</div><div>' + D.news.map(function (n) { return '<a class="newsrow" href="news.html#' + n.id + '"><time>' + n.date + '</time><b>' + esc(n.title) + '</b></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap split"><div><p class="eyebrow">Partner program</p><h2>Invest in youth. Build community.</h2>' + RIVER + '</div><div><p class="lede">Local businesses and families can back the whole organization or a single Riverbats team, starting at $500.</p><div class="btns"><a class="btn" href="sponsors.html">See the partner levels</a></div></div></div></section>';
  };

  P.teams = function () {
    return phead('Teams', 'Thirteen Riverbats teams for the 2027 season, each named for its head coach. Tap a team for its page.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Youth, 9U to 14U</p><div class="teams">' + D.teams.filter(function (t) { return !t.hs; }).map(teamTile).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:34px">High school, 15U to 17U</p><div class="teams">' + D.teams.filter(function (t) { return t.hs; }).map(teamTile).join('') + '</div>' +
      '<div class="btns"><a class="btn green" href="tryouts.html">Tryout interest form</a><a class="btn line" href="players.html">Players board</a></div></div></section>';
  };

  P.team = function () {
    var t = team(qs.get('t')) || D.teams[0];
    document.title = tname(t) + ' | Cincinnati Riverbats Baseball';
    var same = D.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    var sched = D.sampleSchedule.filter(function (s) { return s.team === t.id; });
    return phead(t.age + ' ' + esc(t.last), 'Cincinnati Riverbats ' + t.age + ', coached by ' + esc(t.coach) + '.', ['teams.html', 'All teams']) +
      '<section class="sec"><div class="wrap">' +
      '<div class="grid g2"><div><p class="eyebrow">Head coach</p><div class="who"><div class="av">' + ini(t.coach) + '</div><div><b>' + esc(t.coach) + '</b><span>' + t.age + ' head coach</span><a href="mailto:' + t.email + '">' + t.email + '</a></div></div>' +
      (t.note ? '<p style="margin-top:14px">' + esc(t.note) + '</p>' : '') +
      (t.flyer ? '<div style="max-width:220px;margin-top:10px">' + zoom(t.flyer, tname(t) + ' tryout flyer from the club', '1/1', tname(t) + ' tryout flyer, from the club') + '</div>' : '') +
      '<div class="btns"><a class="btn green" href="tryouts.html?age=' + t.age + '">Try out for ' + t.age + '</a></div></div>' +
      '<div><p class="eyebrow">2027 roster</p><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>' + (t.hs ? 'Class' : 'B/T') + '</th></tr></thead></table><div class="empty" style="border-top:0;border-radius:0 0 6px 6px"><b>Roster not posted yet.</b> The club has not published a ' + tname(t) + ' roster, so no players are shown here. On the finished site a coach adds or edits players from a phone in about a minute' + (t.hs ? ', and every player gets a recruiting page like <a href="player.html">this sample</a>.' : '.') + '</div></div></div>' +
      (t.photo ? '<p class="eyebrow" style="margin-top:34px">Titles</p><div class="card" style="max-width:760px">' + zoom(t.photo, t.photoCap, '1050/591', t.photoCap) + '<div class="pad small" style="padding:10px 14px">' + esc(t.photoCap) + ' Photo from the club.</div></div>' : '') +
      '<p class="eyebrow" style="margin-top:34px">Schedule ' + SAMPLE + '</p>' +
      (sched.length ? '<table class="tbl"><thead><tr><th>Date</th><th>Event</th><th>Where</th></tr></thead><tbody>' + sched.map(function (s) { return '<tr><td>' + s.date + '</td><td>' + s.what + '</td><td>' + s.where + '</td></tr>'; }).join('') + '</tbody></table><p class="small" style="margin-top:8px">Sample entry to show the layout. The club has not posted a 2027 schedule.</p>' : '<div class="empty">The club has not posted a 2027 schedule. Games and tournaments for ' + tname(t) + ' will list here, with scores after each weekend.</div>') +
      (same.length ? '<p class="eyebrow" style="margin-top:34px">Also at ' + t.age + '</p><div class="teams">' + same.map(teamTile).join('') + '</div>' : '') +
      '</div></section>';
  };

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; }), sp = D.samplePlayer, st = team(sp.team);
    return phead('Players', 'A board for college coaches: every high school age Riverbat by team and graduating class, each with a page of their own.') +
      '<section class="sec"><div class="wrap"><div class="chips" id="pchips"><button class="chip on" data-t="">All</button>' + hs.map(function (t) { return '<button class="chip" data-t="' + t.id + '">' + tname(t) + '</button>'; }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:26px">What a player page looks like ' + SAMPLE + '</p><a class="cmc" href="player.html" style="text-decoration:none;color:inherit;max-width:460px"><div class="av">SP</div><div><b>' + sp.name + '</b><span>' + tname(st) + '. Class of ' + sp.grad + '. ' + sp.pos + '</span></div><em>View</em></a>' +
      '<p class="small" style="margin-top:10px">Made up player, shown only to demonstrate the page. No real Riverbat is listed until the club posts its rosters.</p>' +
      '<p class="eyebrow" style="margin-top:30px">Rosters by team</p><div id="plist"></div></div></section>';
  };
  function playersList(id) {
    var hs = D.teams.filter(function (t) { return t.hs && (!id || t.id === id); });
    return '<div class="grid g2">' + hs.map(function (t) { return '<div class="empty"><b>' + tname(t) + '</b><br>Roster not posted by the club yet. Players appear here once Coach ' + esc(t.last) + ' adds them. <a href="team.html?t=' + t.id + '">Team page</a></div>'; }).join('') + '</div>';
  }

  P.player = function () {
    var p = D.samplePlayer, t = team(p.team);
    return '<section class="sec"><div class="wrap" style="max-width:820px"><p class="small" style="margin-bottom:10px">' + SAMPLE + ' This player is made up. The team and coach are real.</p>' +
      '<div class="pcard"><div class="top"><div class="num">' + p.num + '</div><div><p class="eyebrow" style="margin:0">Cincinnati Riverbats ' + tname(t) + '</p><h1>' + p.name + '</h1></div></div>' +
      '<div class="kv"><div><span>Class</span><b>' + p.grad + '</b></div><div><span>Position</span><b>' + p.pos + '</b></div><div><span>Bats / Throws</span><b>' + p.bt + '</b></div><div><span>Team</span><b>' + tname(t) + '</b></div>' +
      p.measurables.map(function (m) { return '<div><span>' + m[0] + ' (sample)</span><b>' + m[1] + '</b></div>'; }).join('') + '</div></div>' +
      '<p style="margin-top:18px">' + p.about + '</p>' +
      '<p class="eyebrow" style="margin-top:26px">Coach to contact</p><div class="who"><div class="av">' + ini(t.coach) + '</div><div><b>' + esc(t.coach) + '</b><span>' + t.age + ' head coach, Cincinnati Riverbats</span><a href="mailto:' + t.email + '">' + t.email + '</a></div></div>' +
      '<p class="eyebrow" style="margin-top:26px">Where to see him play ' + SAMPLE + '</p><table class="tbl"><thead><tr><th>Date</th><th>Event</th><th>Where</th></tr></thead><tbody>' + D.sampleSchedule.filter(function (s) { return s.team === t.id; }).map(function (s) { return '<tr><td>' + s.date + '</td><td>' + s.what + '</td><td>' + s.where + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="btns"><a class="btn line" href="players.html">Players board</a><a class="btn green" href="commits.html">Riverbats in college</a></div></div></section>';
  };

  var LV = [['', 'All'], ['D1', 'NCAA D1'], ['D2', 'NCAA D2'], ['D3', 'NCAA D3'], ['NAIA', 'NAIA'], ['JUCO', 'Junior college']];
  function lvKey(l) { return l === 'NCAA D1' ? 'D1' : l === 'NCAA D2' ? 'D2' : l === 'NCAA D3' ? 'D3' : /^NJCAA/.test(l) ? 'JUCO' : 'NAIA'; }
  P.commits = function () {
    var pros = D.pros.map(function (p) {
      return '<div class="pro">' + (p.img ? '<div class="pic"><img src="' + p.img + '" alt="' + esc(p.name) + '" style="object-position:50% 30%"></div>' : '<div class="av">' + ini(p.name) + '</div>') + '<div class="t"><h3>' + esc(p.name) + '</h3><p class="l">' + esc(p.line) + '</p><p>' + esc(p.sub) + '</p></div></div>';
    }).join('');
    return phead('Where are they now?', 'The Riverbats take pride in helping athletes continue their academic and athletic careers at the next level. These are the former Riverbats the club lists as college commitments, 2013 through 2024.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Professional baseball</p><div class="grid g2" style="margin-bottom:34px">' + pros + '</div>' +
      '<div class="tools"><div><label for="cq">Find a player or college</label><input id="cq" type="search" placeholder="Name or school" autocomplete="off"></div><div class="chips" id="cchips">' + LV.map(function (l, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div></div>' +
      '<p class="small" id="ccount" style="margin:8px 0 0"></p><div id="clist"></div>' +
      '<p class="small" style="margin-top:26px">Names, colleges and levels are shown as the club lists them. The club notes that some 2024 commitments are still in process.</p></div></section>';
  };
  function commitList(q, lv) {
    q = (q || '').toLowerCase();
    var rows = D.commits.filter(function (c) { return (!lv || lvKey(c[3]) === lv) && (!q || (c[1] + ' ' + c[2]).toLowerCase().indexOf(q) >= 0); });
    var years = {}; rows.forEach(function (c) { (years[c[0]] = years[c[0]] || []).push(c); });
    var html = Object.keys(years).sort().reverse().map(function (y) {
      return '<div class="yr"><h2>' + y + '</h2><span class="small">' + years[y].length + (years[y].length === 1 ? ' player' : ' players') + '</span></div><div class="cm">' + years[y].map(function (c) {
        return '<div class="cmc"><div class="av">' + ini(c[1]) + '</div><div><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span></div><em>' + esc(c[3]) + '</em></div>';
      }).join('') + '</div>';
    }).join('');
    return { html: html || '<div class="empty" style="margin-top:18px">No match. Try a different name or school.</div>', n: rows.length };
  }

  P.schedule = function () {
    var named = D.album.filter(function (a) { return a.cap && /champions|runner up/.test(a.cap); });
    return phead('Schedule and results', 'Titles and top finishes the club has posted, then the 2027 schedule. Results shown are highlights, not a full record.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Recent titles</p><h2>Champions</h2>' + RIVER + '<div class="grid g3">' + D.titles.map(function (t) {
        return '<div class="card title-card">' + zoom(t.img, t.team + ' ' + t.title + ' champions team photo', t.w + '/' + t.h, t.team + ', ' + t.title + ' champions') + '<div class="pad"><div class="place">' + t.team + ' ' + t.place + '</div><h3>' + esc(t.title) + '</h3></div></div>';
      }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:38px">From the Past Champions album</p><div class="grid g3">' + named.map(function (a) {
        var parts = a.cap.split(', ');
        return '<div class="card title-card">' + zoom('img/photos/' + a.f + '.webp', a.cap, a.w + '/' + a.h, a.cap) + '<div class="pad"><div class="place">' + esc(parts[parts.length - 1]) + '</div><h3>' + esc(parts.slice(0, -1).join(', ')) + '</h3></div></div>';
      }).join('') + '</div></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap"><p class="eyebrow">2027 schedule ' + SAMPLE + '</p><h2>Coming up</h2>' + RIVER + '<p class="small">The club has not posted 2027 events yet. The rows below are made up to show how the schedule reads on a phone.</p>' +
      '<div class="chips" id="schips" style="margin:12px 0"><button class="chip on" data-a="">All</button><button class="chip" data-a="y">9U to 14U</button><button class="chip" data-a="h">15U to 17U</button></div><div id="slist"></div></div></section>';
  };
  function schedList(f) {
    var rows = D.sampleSchedule.filter(function (s) { var t = team(s.team); return !f || (f === 'h') === !!t.hs; });
    return '<table class="tbl"><thead><tr><th>Date</th><th>Team</th><th>Event</th></tr></thead><tbody>' + rows.map(function (s) { var t = team(s.team); return '<tr><td>' + s.date + '</td><td><a href="team.html?t=' + t.id + '">' + tname(t) + '</a></td><td>' + s.what + '<br><span class="small">' + s.where + '</span></td></tr>'; }).join('') + '</tbody></table>';
  }

  P.tryouts = function () {
    return phead('Tryouts', 'Be part of a proven tradition. The 2027 organizational tryout form is open through ' + C.tryoutDeadline + '.') +
      '<section class="sec"><div class="wrap split rev" style="align-items:start"><div><p class="eyebrow">How it works</p><h2>From 8 to 18</h2>' + RIVER + '<p>' + esc(D.tradition) + '</p><p>If you are interested in being part of this journey with us, fill in the interest form or contact the coach for your player\'s age group.</p><div class="btns" style="margin:0 0 22px"><a class="btn green" href="#form">Go to the interest form</a></div>' +
      '<table class="tbl" style="margin-top:8px"><thead><tr><th>Age</th><th>Head coach</th></tr></thead><tbody>' + D.teams.map(function (t) { return '<tr><td><a href="team.html?t=' + t.id + '">' + t.age + '</a></td><td>' + esc(t.coach) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div><p class="eyebrow">From the club</p><div class="flyers" style="max-width:none">' + zoom('img/flyers/tryout-15u-theiss.webp', 'Club flyer: 15U Theiss private tryouts for the 2027 season, priority needs catchers and pitchers', '1/1', '15U Theiss: request a private tryout. Priority needs: catchers and pitchers.') + zoom('img/flyers/tryout-11u-smith.webp', 'Club flyer: 11U Smith open tryouts for the 2027 season at West Chester Baseball Complex', '940/1002', '11U Smith open tryouts were held June 24 and 25 at West Chester Baseball Complex.') + '</div>' +
      '<p class="small" style="margin-top:10px">15U Theiss is taking private tryout requests, with catchers and pitchers the priority. 11U Smith held open tryouts June 24 and 25 at West Chester Baseball Complex, 8650 Union Center Blvd, West Chester, OH. Tap a flyer to see it full size.</p></div></div></section>' +
      '<section class="sec dark" id="form"><div class="wrap" style="max-width:820px"><p class="eyebrow">2027 season</p><h2>Tryout interest form</h2>' + RIVER + '<form class="formbox" data-sample="tryout" novalidate>' +
      '<div class="row two"><div><label for="t1">Player first name</label><input id="t1" name="first" required autocomplete="off"></div><div><label for="t2">Player last name</label><input id="t2" name="last" required autocomplete="off"></div></div>' +
      '<div class="row two"><div><label for="t3">Age group for 2027</label><select id="t3" name="age" required><option value="">Choose</option>' + ageOptions() + '</select></div><div><label for="t4">Current team</label><input id="t4" name="team" autocomplete="off"></div></div>' +
      '<p class="small" id="tgoes" style="margin:-4px 0 12px"></p>' +
      '<div class="row"><div><label>Positions</label><div class="opt">' + ['Pitcher', 'Catcher', 'Infield', 'Outfield'].map(function (p) { return '<label><input type="checkbox" name="pos" value="' + p + '">' + p + '</label>'; }).join('') + '</div></div></div>' +
      '<div class="row two"><div><label for="t5">Parent or guardian</label><input id="t5" name="parent" required autocomplete="off"></div><div><label for="t6">Email</label><input id="t6" name="email" type="email" required autocomplete="off"></div></div>' +
      '<div class="row"><div><label for="t7">Anything the coach should know</label><textarea id="t7" name="note"></textarea></div></div>' +
      '<button class="btn" type="submit">Send interest form</button><p class="small" style="margin:12px 0 0">Sample form. On the finished site this goes straight to the coach for that age group.</p></form></div></section>';
  };

  P.register = function () {
    return phead('Register', 'Season registration for players who have been offered a roster spot. ' + 'This page is a sample of how it would work.') +
      '<section class="sec"><div class="wrap split rev" style="align-items:start"><form class="formbox" data-sample="register" novalidate>' +
      '<div class="row"><div><label for="r0">Team</label><select id="r0" name="team" required><option value="">Choose your team</option>' + D.teams.map(function (t) { return '<option value="' + t.id + '">' + tname(t) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="row two"><div><label for="r1">Player first name</label><input id="r1" name="first" required autocomplete="off"></div><div><label for="r2">Player last name</label><input id="r2" name="last" required autocomplete="off"></div></div>' +
      '<div class="row two"><div><label for="r3">Jersey number, first choice</label><input id="r3" name="num" inputmode="numeric" maxlength="2" autocomplete="off"></div><div><label for="r4">Jersey size</label><select id="r4" name="size"><option>Youth M</option><option>Youth L</option><option>Adult S</option><option>Adult M</option><option>Adult L</option><option>Adult XL</option></select></div></div>' +
      '<div class="row two"><div><label for="r5">Parent or guardian</label><input id="r5" name="parent" required autocomplete="off"></div><div><label for="r6">Email</label><input id="r6" name="email" type="email" required autocomplete="off"></div></div>' +
      '<div class="row"><div><label>Payment plan ' + SAMPLE + '</label><div class="opt"><label><input type="radio" name="plan" value="Pay in full" checked>Pay in full</label><label><input type="radio" name="plan" value="Monthly">Monthly</label></div></div></div>' +
      '<button class="btn green" type="submit">Submit registration</button><p class="small" style="margin:12px 0 0">Sample form. No card details are asked for and nothing is charged.</p></form>' +
      '<aside class="sum"><p class="eyebrow" style="margin:0">Your registration</p><dl><dt>Team</dt><dd id="s-team">Not chosen</dd><dt>Head coach</dt><dd id="s-coach">.</dd><dt>Player</dt><dd id="s-player">.</dd><dt>Jersey</dt><dd id="s-jersey">.</dd><dt>Plan</dt><dd id="s-plan">Pay in full</dd><dt>Season fee</dt><dd>Set by the club</dd></dl><p class="small" style="margin:12px 0 0">The club does not post season fees, so none is shown.</p></aside></div></section>';
  };

  P.coaches = function () {
    return phead('Coaches and board', 'Every Riverbats team is named for its head coach. Here is who to talk to at each age.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Board of directors</p><div class="grid g2">' + D.board.map(function (b) {
        return '<div class="who"><div class="av">' + ini(b.name) + '</div><div><b>' + esc(b.name) + '</b><span>' + b.role + '</span>' + (b.email ? '<a href="mailto:' + b.email + '">' + b.email + '</a>' : '') + (b.phone ? '<span><a href="tel:' + b.phone.replace(/\D/g, '') + '">' + b.phone + '</a></span>' : '') + '</div></div>';
      }).join('') + '</div><p class="eyebrow" style="margin-top:36px">Coaching staff</p><div class="grid g2">' + D.teams.map(function (t) {
        return '<div class="who"><div class="av">' + ini(t.coach) + '</div><div><b>' + esc(t.coach) + '</b><span><a href="team.html?t=' + t.id + '" style="font-size:inherit">' + tname(t) + '</a> head coach</span><a href="mailto:' + t.email + '">' + t.email + '</a></div></div>';
      }).join('') + '</div><p class="small" style="margin-top:16px">The club has not posted coach photos or bios. Each coach gets a photo and a short bio here.</p></div></section>';
  };

  P.about = function () {
    return phead('About the Riverbats', C.tagline) +
      '<section class="sec"><div class="wrap split" style="align-items:start"><div>' + zoom('img/photos/album-13.webp', '14U Nations Baseball Gem City Classic champions', '1024/683', '14U Nations Baseball Gem City Classic, champions') + '<p class="small" style="margin-top:8px">14U Nations Baseball Gem City Classic champions, from the club album.</p></div><div><p class="eyebrow">Since 2002</p><h2>A proven tradition</h2>' + RIVER + '<p class="lede">' + esc(D.tradition) + '</p></div></div></section>' +
      '<section class="sec dark"><div class="wrap"><p class="eyebrow">Mission statement</p><h2>Players and people</h2>' + RIVER + '<p class="lede">' + esc(D.mission) + '</p><p class="eyebrow" style="margin-top:30px">The 8 C\'s</p><ol class="cs">' + D.eightCs.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Our core values</p><h2>What we stand for</h2>' + RIVER + '<div class="grid g2">' + D.values.map(function (v) { return '<div class="card"><div class="pad"><h3 style="color:var(--green)">' + v[0] + '</h3><p style="margin:6px 0 0">' + esc(v[1]) + '</p></div></div>'; }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:36px">Why we do it</p><p class="lede">' + esc(D.why) + '</p><div class="btns"><a class="btn green" href="coaches.html">Coaches and board</a><a class="btn line" href="tryouts.html">Tryouts</a></div></div></section>';
  };

  P.photos = function () {
    var all = D.titles.map(function (t) { return { src: t.img, cap: t.team + ', ' + t.title + ' champions', w: t.w, h: t.h }; }).concat(D.album.map(function (a) { return { src: 'img/photos/' + a.f + '.webp', cap: a.cap || '', w: a.w, h: a.h }; }));
    return phead('Photos', 'Recent champions, then the club\'s Past Champions album. Tap any photo to see it full size.') +
      '<section class="sec blk"><div class="wrap"><div class="gal">' + all.map(function (p, k) { return '<button type="button" data-zoom="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap || 'Riverbats team photo from the Past Champions album') + '"' + (k > 7 ? ' loading="lazy"' : '') + '>' + (p.cap ? '<span>' + esc(p.cap) + '</span>' : '') + '</button>'; }).join('') + '</div></div></section>';
  };

  P.news = function () {
    return phead('News', 'Announcements from the Cincinnati Riverbats.') +
      '<section class="sec"><div class="wrap" style="max-width:820px">' + D.news.map(function (n) {
        return '<article id="' + n.id + '" style="margin-bottom:44px;scroll-margin-top:90px"><p class="small" style="margin:0">' + n.date + '</p><h2>' + esc(n.title) + '</h2>' + RIVER +
          (n.img ? '<div style="max-width:340px;margin-bottom:16px">' + zoom(n.img, n.title, n.w + '/' + n.h, n.title + '. Photo from the club.') + '</div>' : '') +
          n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (n.link ? '<div class="btns"><a class="btn green" href="' + n.link.href + '" target="_blank" rel="noopener">' + n.link.label + '</a></div>' : '') + '</article>';
      }).join('') + '</div></section>';
  };

  P.sponsors = function () {
    var S = D.partners;
    return phead('Partner program', 'Invest in youth. Build community. Change lives. Support the whole organization or pick a single Riverbats team.') +
      '<section class="sec"><div class="wrap"><div class="grid g3">' + S.tiers.map(function (t) { return '<div class="card"><div class="pad"><div class="place eyebrow" style="margin:0">' + t.name + '</div><h2 style="color:var(--green)">' + t.price + '</h2><p style="margin:8px 0 0">' + esc(t.blurb) + '</p></div></div>'; }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:36px">What each level includes</p><table class="tbl"><thead><tr><th>Benefit</th><th class="c">$500</th><th class="c">$1,000</th><th class="c">$2,500</th></tr></thead><tbody>' + S.benefits.map(function (b) { return '<tr><td>' + b[0] + '</td>' + [1, 2, 3].map(function (i) { return '<td class="c">' + (b[i] ? '<b style="color:var(--green)">Yes</b>' : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
      '<div class="split" style="margin-top:36px;align-items:start"><div style="max-width:300px">' + zoom('img/flyers/partner-program.webp', 'Riverbats Partner Program flyer from the club', '940/1410', 'Riverbats Partner Program flyer, from the club') + '</div><div><p class="eyebrow">Your partnership helps fund</p><ul style="margin:0 0 18px;padding-left:20px;columns:2">' + S.funds.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><p>Your partnership allows the Cincinnati Riverbats to provide outstanding coaching, quality facilities, competitive experiences and character-building opportunities for hundreds of young athletes each year.</p></div></div></div></section>' +
      '<section class="sec dark"><div class="wrap" style="max-width:820px"><p class="eyebrow">Ready to get involved?</p><h2>Become a partner</h2>' + RIVER + '<form class="formbox" data-sample="partner" novalidate>' +
      '<div class="row two"><div><label for="p1">Business or family name</label><input id="p1" name="biz" required autocomplete="off"></div><div><label for="p2">Contact name</label><input id="p2" name="name" required autocomplete="off"></div></div>' +
      '<div class="row"><div><label>Level</label><div class="opt">' + S.tiers.map(function (t, i) { return '<label><input type="radio" name="tier" value="' + t.name + '"' + (i ? '' : ' checked') + '>' + t.name + ' ' + t.price + '</label>'; }).join('') + '</div></div></div>' +
      '<div class="row two"><div><label for="p3">Support</label><select id="p3" name="scope"><option>The whole organization</option>' + D.teams.map(function (t) { return '<option>' + tname(t) + '</option>'; }).join('') + '</select></div><div><label for="p4">Email</label><input id="p4" name="email" type="email" required autocomplete="off"></div></div>' +
      '<button class="btn" type="submit">Send partner request</button><p class="small" style="margin:12px 0 0">Sample form. Nothing is sent.</p></form></div></section>';
  };

  P.contact = function () {
    return phead('Contact', 'Questions about tryouts, teams or sponsorship? Reach the board, or write to the coach for your age group.') +
      '<section class="sec"><div class="wrap split" style="align-items:start"><div><p class="eyebrow">Club email</p><p class="lede"><a href="mailto:' + C.email + '" style="word-break:break-all">' + C.email + '</a></p>' +
      '<p class="eyebrow" style="margin-top:24px">Board</p><div class="grid">' + D.board.filter(function (b) { return b.phone; }).map(function (b) { return '<div class="who"><div class="av">' + ini(b.name) + '</div><div><b>' + esc(b.name) + '</b><span>' + b.role + '</span><a href="tel:' + b.phone.replace(/\D/g, '') + '">' + b.phone + '</a></div></div>'; }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:24px">Follow</p><div class="btns" style="margin-top:6px"><a class="btn line" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn line" href="' + C.x + '" target="_blank" rel="noopener">X @cincyriverbats</a></div><p style="margin-top:18px"><a href="coaches.html">All coach emails</a></p></div>' +
      '<form class="formbox" data-sample="contact" novalidate><div class="row two"><div><label for="c1">Your name</label><input id="c1" name="name" required autocomplete="off"></div><div><label for="c2">Email</label><input id="c2" name="email" type="email" required autocomplete="off"></div></div>' +
      '<div class="row"><div><label for="c3">About</label><select id="c3" name="about"><option>Tryouts</option><option>A team</option><option>Partner program</option><option>Something else</option></select></div></div>' +
      '<div class="row"><div><label for="c4">Message</label><textarea id="c4" name="msg" required></textarea></div></div><button class="btn green" type="submit">Send message</button><p class="small" style="margin:12px 0 0">Sample form. Nothing is sent.</p></form></div></section>';
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), lbp = lb.querySelector('p');
  function closeLb() { lb.classList.remove('open'); lbi.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]');
    if (z) { lbi.src = z.dataset.zoom; lbi.alt = z.dataset.cap || ''; lbp.textContent = z.dataset.cap || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; return; }
    if (lb.classList.contains('open') && (e.target === lb || e.target.closest('.lb button') || e.target === lbi)) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  /* sample forms: validate, then show a confirmation. Nothing leaves the page. */
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-sample]'); if (!f) return; e.preventDefault();
    var bad = null; Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (el) { var ok = el.value.trim() && (el.type !== 'email' || /^\S+@\S+\.\S+$/.test(el.value.trim())); el.style.borderColor = ok ? '' : '#d9482b'; if (!ok && !bad) bad = el; });
    if (bad) { bad.focus(); return; }
    var v = function (n) { var el = f.elements[n]; return el ? esc(el.value || '') : ''; }, k = f.dataset.sample, msg;
    if (k === 'tryout') msg = done('Thanks, ' + v('parent') + '.', v('first') + ' ' + v('last') + ' is on the ' + v('age') + ' interest list. On the finished site ' + coachesFor(f.elements.age.value) + ' would get this right away.');
    else if (k === 'register') { var t = team(f.elements.team.value); msg = done('Registration received.', v('first') + ' ' + v('last') + ' is registered with ' + tname(t) + ' under Coach ' + esc(t.last) + '.'); }
    else if (k === 'partner') msg = done('Thank you, ' + v('biz') + '.', 'Your ' + v('tier') + ' request would go to the Riverbats board.');
    else msg = done('Thanks, ' + v('name') + '.', 'Your message would go to the Riverbats board.');
    f.outerHTML = msg;
  });

  /* page behaviours */
  if (page === 'commits') {
    var cq = document.getElementById('cq'), lv = '', draw = function () { var r = commitList(cq.value, lv); document.getElementById('clist').innerHTML = r.html; document.getElementById('ccount').textContent = r.n + ' of ' + D.commits.length + ' commitments shown'; };
    cq.addEventListener('input', draw);
    document.getElementById('cchips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; lv = b.dataset.l; this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); draw(); });
    draw();
  }
  if (page === 'players') {
    var pl = document.getElementById('plist'); pl.innerHTML = playersList('');
    document.getElementById('pchips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); pl.innerHTML = playersList(b.dataset.t); });
  }
  if (page === 'schedule') {
    var sl = document.getElementById('slist'); sl.innerHTML = schedList('');
    document.getElementById('schips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); sl.innerHTML = schedList(b.dataset.a); });
  }
  if (page === 'tryouts') {
    var ta = document.getElementById('t3'), tg = document.getElementById('tgoes'), upd = function () { tg.textContent = ta.value ? 'Goes to ' + coachesFor(ta.value) + '.' : ''; };
    if (qs.get('age')) { ta.value = qs.get('age'); }
    ta.addEventListener('change', upd); upd();
  }
  if (page === 'register') {
    var rf = document.querySelector('form[data-sample="register"]'), set = function (id, v) { document.getElementById(id).textContent = v; };
    var sync = function () { var t = team(rf.elements.team.value); set('s-team', t ? tname(t) : 'Not chosen'); set('s-coach', t ? t.coach : '.'); var n = (rf.elements.first.value + ' ' + rf.elements.last.value).trim(); set('s-player', n || '.'); set('s-jersey', (rf.elements.num.value ? '#' + rf.elements.num.value + ', ' : '') + rf.elements.size.value); set('s-plan', rf.elements.plan.value); };
    rf.addEventListener('input', sync); rf.addEventListener('change', sync); sync();
  }
})();
