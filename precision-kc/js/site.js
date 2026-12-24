/* Precision Baseball Kansas City sample site. Plain JS, no build step. */
(function () {
  'use strict';
  var D = window.PKC, R = window.PKC_ROSTERS, AL = window.PKC_ALUMNI, CL = window.PKC_CLASSES;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page'), P = {}, AFTER = {};
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var NOW = new Date(); NOW.setHours(0, 0, 0, 0);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function md(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function wd(s) { return DAY[dt(s).getDay()].slice(0, 3); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + (t.div ? ' ' + t.div : '') + ' ' + t.coach; }
  function tel(c, l) { return '<a class="' + (c || '') + '" href="tel:+18169142532">' + (l || D.phone) + '</a>'; }
  function pic(src, alt, cls, full, pos) {
    return '<div class="pic ' + (cls || '') + '"' + (full ? ' data-full="' + full + '" role="button" tabindex="0" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function ini(n) { var a = n.split(' '); return '<span class="ini" aria-hidden="true">' + a[0].charAt(0) + a[a.length - 1].charAt(0) + '</span>'; }
  function head(t, s, x) { return '<section class="ph"><div class="w"><h1>' + t + '</h1>' + (s ? '<p>' + s + '</p>' : '') + (x || '') + '</div></section>'; }
  function sec(cls, inner) { return '<section class="s ' + cls + '"><div class="w">' + inner + '</div></section>'; }
  function hd(t, l, u) { return '<div class="hd"><h2>' + t + '</h2>' + (l ? '<a class="go" href="' + u + '">' + l + '</a>' : '') + '</div>'; }

  /* ---- alumni and players ---- */
  var ALO = AL.map(function (a) { return { y: a[0], n: a[1], c: a[2], im: a[3] ? 'img/alumni/' + slug(a[1]) + '.webp' : '' }; });
  function commitOf(n) { return ALO.filter(function (a) { return a.y === 2027 && a.n === n; })[0]; }
  var HS = [];
  ['18U', '17U', '16U', '15U'].forEach(function (g) {
    R[g].forEach(function (p) {
      var n = p.f + ' ' + p.l, c = commitOf(n);
      HS.push({ id: slug(n), n: n, num: p.n, age: g, s: p.s, pos: p.pos, bt: p.bt, g: p.g || (c ? 2027 : ''), ft: !!p.pos, c: c ? c.c : '', im: c ? c.im : '' });
    });
  });
  HS.sort(function (a, b) { return (b.c ? 1 : 0) - (a.c ? 1 : 0); });
  function acard(a) { return '<div class="ac"><div class="ac__i">' + (a.im ? '<img src="' + a.im + '" alt="' + esc(a.n) + '" loading="lazy">' : ini(a.n)) + '</div><b>' + esc(a.n) + '</b><span>' + esc(a.c) + '</span></div>'; }
  function pcard(p) {
    return '<a class="pc" href="player.html?id=' + p.id + '" data-k="' + esc((p.n + ' ' + (p.s || '') + ' ' + (p.pos || '') + ' ' + p.c).toLowerCase()) + '" data-age="' + p.age + '" data-com="' + (p.c ? 1 : 0) + '"><span class="pc__n">' + (p.im ? '<img src="' + p.im + '" alt="" loading="lazy">' : p.num) + '</span><span class="pc__b"><b>' + esc(p.n) + '</b><i>' + [p.im ? '#' + p.num : '', p.age, p.g ? 'Class of ' + p.g : '', p.pos, p.s].filter(Boolean).map(esc).join(' &middot; ') + '</i>' + (p.c ? '<em>' + esc(p.c) + '</em>' : '') + '</span></a>';
  }

  /* ---- shell ---- */
  var NAV = [['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['commits.html', 'College', 'commits'], ['titles.html', 'Titles', 'titles'], ['classes.html', 'Classes', 'classes'], ['lessons.html', 'Lessons', 'lessons'], ['facility.html', 'Facility', 'facility'], ['schedule.html', 'Schedule', 'schedule']];
  var MORE = [['tryouts.html', 'Tryouts', 'tryouts'], ['college.html', 'Summer college team', 'college'], ['tournament.html', 'Memorial Day Classic', 'tournament'], ['coaches.html', 'Coaches', 'coaches'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['register.html', 'Register', 'register'], ['contact.html', 'Contact', 'contact']];
  function shell(inner) {
    var cur = { team: 'teams', player: 'players' }[page] || page;
    function li(n) { return '<a href="' + n[0] + '"' + (n[2] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="w top__in"><a class="top__logo" href="index.html"><img src="img/logo.png" width="566" height="319" alt="Precision Baseball Kansas City, home"></a>' +
      '<nav class="top__nav" aria-label="Main">' + NAV.map(li).join('') + '<details class="more"><summary>More</summary><div>' + MORE.slice(1).map(li).join('') + '</div></details></nav>' +
      '<a class="btn top__cta" href="tryouts.html">Tryouts</a><button class="burger" id="burger" aria-expanded="false" aria-controls="menu">Menu</button></div>' +
      '<div class="menu" id="menu" hidden><div class="w"><nav aria-label="All pages">' + NAV.concat(MORE).map(li).join('') + '</nav>' + tel('btn btn--k', 'Call ' + D.phone) + '</div></div></header>' +
      '<main id="main">' + inner + '</main>' +
      '<footer class="foot"><div class="w"><div class="foot__a"><img src="img/logo.png" width="566" height="319" alt=""><p>' + D.addr + ', ' + D.city + '<br>' + tel() + ' &middot; <a href="mailto:' + D.email + '">' + D.email + '</a><br><a href="' + D.fb + '" target="_blank" rel="noopener">Facebook</a> &middot; <a href="' + D.x + '" target="_blank" rel="noopener">X</a></p></div>' +
      '<p class="foot__n">Sample site built for Precision Baseball Kansas City by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" id="lb" hidden role="dialog" aria-label="Photo"><button id="lbx">Close</button><img id="lbi" alt=""></div>';
  }

  /* ---- forms ---- */
  function fld(l, n, o) {
    o = o || {};
    return '<label class="f' + (o.wide ? ' f--w' : '') + '"><span>' + l + (o.opt ? ' <i>optional</i>' : '') + '</span>' +
      (o.sel ? '<select name="' + n + '">' + o.sel.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select>' :
        o.area ? '<textarea name="' + n + '" rows="4" required></textarea>' :
          '<input name="' + n + '" type="' + (o.t || 'text') + '"' + (o.opt ? '' : ' required') + (o.ac ? ' autocomplete="' + o.ac + '"' : '') + (o.x ? ' ' + o.x : '') + '>') + '</label>';
  }
  function parent() { return fld('Parent name', 'parent', { ac: 'name' }) + fld('Phone', 'phone', { t: 'tel', ac: 'tel' }) + fld('Email', 'email', { t: 'email', ac: 'email', wide: 1 }); }
  function note() { return '<p class="fn">' + smp('Sample form') + ' Nothing you type here is sent anywhere.</p>'; }
  function form(id, inner, btn) { return '<form class="form" id="' + id + '"><div class="fg">' + inner + '</div><button class="btn" type="submit">' + btn + '</button>' + note() + '</form>'; }
  function radio(name, v, on, t, d, price) { return '<label><input type="radio" name="' + name + '" value="' + v + '"' + (on ? ' checked' : '') + '><span><b>' + t + '</b>' + (d || '') + '</span>' + (price ? '<strong>' + price + '</strong>' : '') + '</label>'; }
  function wire(id, title, lines, check) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return esc(f.elements[n].value); };
      var m = check && check();
      if (m) {
        var er = $('.err', f);
        if (!er) { er = document.createElement('p'); er.className = 'err'; er.setAttribute('role', 'alert'); f.insertBefore(er, $('.fn', f)); }
        er.textContent = m; return;
      }
      var d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; d.setAttribute('role', 'status');
      d.innerHTML = '<h3>' + title + '</h3>' + lines(g).map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="fn">This is a sample site. Nothing was sent, nothing was charged and nobody was contacted.</p>';
      f.replaceWith(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
      if ($('#bar')) $('#bar').hidden = true;
    });
  }

  /* ---- strike zone title picker ---- */
  function tcap(t) { return '<b>' + esc(t[1]) + '</b><span>' + esc(t[2]) + (t[3] ? ', ' + esc(t[3]) : '') + '</span>'; }
  function zone() {
    var z = D.titles.slice(0, 9);
    return '<div class="zone"><figure class="zone__big"><img id="zimg" src="img/titles/' + z[0][0] + '.webp" width="1200" height="960" alt="' + esc(z[0][1] + ' after winning ' + z[0][2]) + '"><figcaption id="zcap" aria-live="polite">' + tcap(z[0]) + '</figcaption></figure><div class="zone__g" role="group" aria-label="Pick a title">' +
      z.map(function (t, i) { return '<button type="button" data-z="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(t[1] + ', ' + t[2]) + '"><img src="img/titles/s/' + t[0] + '.webp" alt="" loading="lazy"></button>'; }).join('') + '</div></div>';
  }
  function press(list, on) { list.forEach(function (o) { o.setAttribute('aria-pressed', o === on); }); }
  function openClasses() {
    return CL.map(function (c, i) { return { i: i, d: c[0], t: c[1], a: c[2], s: c[3], p: c[4], o: c[5] }; }).filter(function (c) { return dt(c.d) >= NOW; });
  }
  function skillName(s) { return s === 'Agility' ? 'Speed and agility' : s; }
  function cname(c) { return (c.a === 'Y' ? 'Youth ' : 'High school ') + skillName(c.s).toLowerCase(); }

  /* ---- HOME ---- */
  function lineup() {
    var ages = {}; D.teams.forEach(function (t) { (ages[t.age] = ages[t.age] || []).push(t); });
    return '<ul class="lu">' + Object.keys(ages).map(function (a) { return '<li><b>' + a + '</b><span>' + ages[a].map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(t.coach) + (t.div ? ' <i>' + t.div + '</i>' : '') + '</a>'; }).join('') + '</span></li>'; }).join('') + '<li><b>College</b><span><a href="college.html">Summer team <i>KCCBL</i></a></span></li></ul>';
  }
  function quotes() { return '<div class="qs">' + D.quotes.map(function (q) { return '<blockquote><p>' + esc(q[0]) + '</p><footer><b>' + esc(q[1]) + '</b> ' + q[2] + '</footer></blockquote>'; }).join('') + '</div>'; }
  P.home = function () {
    var next = openClasses().filter(function (c) { return c.o > 0; }).slice(0, 5);
    var com = ALO.filter(function (a) { return a.im && a.y >= 2026; }).slice(0, 6);
    return '<section class="hero"><div class="hero__p"><img src="img/photos/circle.webp" width="962" height="1200" alt="A Precision team lies in a circle on the turf with every hand in the middle" fetchpriority="high"></div>' +
      '<div class="hero__t"><h1>Eight tournament titles this fall.</h1><p>Precision Baseball Kansas City. Travel teams from 9U to a summer college team, with our own indoor cages in Olathe.</p><div class="bt"><a class="btn btn--w" href="tryouts.html">Ask about a tryout</a><a class="btn btn--o" href="classes.html">Book a class</a></div></div></section>' +
      sec('s--k', hd('Pick a title', 'All ' + D.titles.filter(function (t) { return t[4] !== 'r'; }).length + ' titles', 'titles.html') + zone()) +
      sec('', hd('Find your team', 'All teams', 'teams.html') + lineup()) +
      sec('s--g', '<div class="two"><div><h2>Winter classes, six players each</h2><p class="ld">Hitting, pitching, catching, fielding, and speed and agility. $34 a class, $20 for speed and agility. Pick the nights that work and sign up once.</p><a class="btn" href="classes.html">See every class</a></div><ul class="rows">' +
        next.map(function (c) { return '<li><a href="classes.html?a=' + c.a + '&amp;s=' + c.s + '"><span class="rows__d">' + wd(c.d) + '<b>' + md(c.d) + '</b></span><span><b>' + cname(c) + '</b>' + c.t + '</span><i>' + c.o + ' left</i></a></li>'; }).join('') + '</ul></div>') +
      sec('', hd('Where they went to play', 'All ' + ALO.length + ' college players', 'commits.html') + '<div class="ag">' + com.map(acard).join('') + '</div>') +
      sec('s--k', '<div class="two two--m"><div class="ch"><img src="img/coaches/hovey.webp" width="200" height="211" alt="Charlie Hovey"><div><h2>Charlie Hovey</h2><p>Owner and instructor</p></div></div><div><p class="ld">Charlie played at Maple Woods and Missouri State, then pro ball with the Ozark Mountain Ducks. He has coached for 24 years and is an associate scout for the Seattle Mariners.</p><p class="ld">More than 50 of his players have gone on to college baseball and 15 to pro ball. One of them, Logan Morrison, made the major leagues.</p><a class="go" href="coaches.html">Meet the coaches</a></div></div>') +
      sec('', '<div class="two"><div>' + pic('img/photos/college.webp', 'The Precision summer college team with the KCCBL trophy', 'r-w', 'img/photos/college.webp') + '</div><div><h2>A college team, too</h2><p class="ld">Precision plays in the Kansas City Collegiate Baseball League, a wood bat summer league. The 2024 team went 26-6 and won it. The 2025 team went back to the playoffs.</p><a class="go" href="college.html">Summer college team</a></div></div>') +
      sec('s--g', hd('What families say') + quotes()) +
      '<section class="cta"><div class="w"><h2>Memorial Day Classic, May 28 to 30, 2027</h2><p>15U, 16U and 17U/18U. Three games guaranteed, $700 a team, no gate fee.</p><a class="btn btn--w" href="tournament.html">Enter a team</a></div></section>';
  };
  AFTER.home = function () {
    var all = $$('[data-z]');
    all.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = D.titles[+b.getAttribute('data-z')];
        $('#zimg').src = 'img/titles/' + t[0] + '.webp'; $('#zimg').alt = t[1] + ' after winning ' + t[2]; $('#zcap').innerHTML = tcap(t); press(all, b);
      });
    });
  };

  /* ---- TEAMS ---- */
  P.teams = function () {
    function card(t) { return '<a class="tc" href="team.html?id=' + t.id + '">' + (t.ph ? pic('img/titles/s/' + t.ph + '.webp', t.cap) : '<div class="tc__x"><span>' + t.age + '</span></div>') + '<div class="tc__b"><b>' + t.age + (t.div ? ' ' + t.div : '') + '</b><span>Coach ' + esc(t.coach) + '</span></div></a>'; }
    return head('Teams', 'The sixteen teams on the fall 2026 schedule, plus the summer college team.') +
      ['High school', 'Youth'].map(function (g) { return sec(g === 'Youth' ? 's--g' : '', hd(g === 'Youth' ? 'Youth, 9U to 14U' : 'High school, 15U to 18U') + '<div class="tg">' + D.teams.filter(function (t) { return t.grp === g; }).map(card).join('') + '</div>'); }).join('') +
      sec('', '<div class="two"><div><h2>Summer college team</h2><p class="ld">KCCBL champions in 2024.</p></div><p><a class="btn" href="college.html">College team page</a></p></div>');
  };
  function ccard(c) { return '<div class="cc"><div class="ac__i"><img src="img/coaches/' + c.im + '-h.webp" alt="' + esc(c.n) + '" loading="lazy"></div><div><b>' + c.n + '</b><span>' + c.role + '</span><ul>' + c.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div></div>'; }
  P.team = function () {
    var t = team(qs('id')) || team('15-gonzalez'), hs = t.grp === 'High school', same = D.teams.filter(function (o) { return o.age === t.age; }).length;
    document.title = tname(t) + ' | Precision Baseball Kansas City';
    var ros = t.rk.map(function (k) {
      var list = hs ? HS.filter(function (p) { return p.age === k; }).sort(function (a, b) { return a.num - b.num; }).map(pcard).join('') : R[k].map(function (p) { return '<div><b>' + p.n + '</b>' + esc(p.f + ' ' + p.l) + '</div>'; }).join('');
      return '<h2 class="rh">' + k + ' roster <i>' + R[k].length + ' players</i></h2><div class="' + (hs ? 'pg' : 'yg') + '">' + list + '</div>';
    }).join('');
    var won = D.titles.filter(function (x) { return x[0] && x[0] === t.ph; })[0], co = D.coaches.filter(function (c) { return c.team === t.id; })[0];
    var why = t.id === '10-mcmillian' ? 'Coach McMillian\'s group plays as 9s and 10s, so both of the club\'s lists are here.' : same > 1 ? 'The club posts one ' + t.age + ' roster for its ' + (same === 3 ? 'three' : 'two') + ' ' + t.age + ' teams, so all ' + t.age + ' players are listed here.' : '';
    return head(t.age + (t.div ? ' ' + t.div : '') + ' <span>Coach ' + esc(t.coach) + '</span>') +
      (t.ph ? sec('s--t', '<figure class="tp"><img src="img/titles/' + t.ph + '.webp" width="1200" height="960" alt="' + esc(t.cap) + '"><figcaption>' + esc(t.cap) + (won && won[3] ? '. Went ' + won[3] + '.' : '') + '</figcaption></figure>') : '') +
      sec('', (why ? '<p class="nt">' + why + '</p>' : '') + ros) +
      sec('s--g', '<div class="two two--t"><div><h2>Fall 2026 weekends</h2><ul class="wk">' + t.wk.map(function (w) { return '<li><b>' + md(w[0]) + '</b><span>' + esc(w[1]) + '</span></li>'; }).join('') + '</ul><p class="sm">Spring 2027 dates go here when the club posts them.</p></div><div>' + (co ? '<h2>Head coach</h2>' + ccard(co) + '<h2 class="mt">Play for this team</h2>' : '<h2>Play for this team</h2>') + '<p class="ld">Ask about an open spot or a private evaluation.</p><a class="btn" href="tryouts.html?t=' + t.age + '">Ask about a tryout</a></div></div>');
  };

  /* ---- PLAYERS ---- */
  P.players = function () {
    return head('Players', HS.length + ' high school players, 15U to 18U. Coaches, tap a name.') +
      sec('', '<div class="fl"><input id="pq" type="search" placeholder="Name, position or school" aria-label="Search players"><div class="ch-r" role="group" aria-label="Filter">' + ['All', '18U', '17U', '16U', '15U', 'Committed'].map(function (x, i) { return '<button type="button" class="chip" data-f="' + x + '" aria-pressed="' + (i === 0) + '">' + x + '</button>'; }).join('') + '</div></div><div class="pg" id="pg">' + HS.map(pcard).join('') + '</div><p id="pn" class="nt" hidden>No players match that.</p>' +
        '<p class="sm">Names, numbers and schools come from the club\'s roster page. Position and class year show where the club or a public Five Tool team page lists them.</p>') +
      sec('s--k', '<div class="two"><div><h2>What a full player page looks like</h2><p class="ld">Every one of these players can have a page with video, measurables and stats, ready to text to a college coach.</p></div><p><a class="btn" href="player.html?id=sample">See the sample player</a></p></div>');
  };
  AFTER.players = function () {
    var f = 'All', q = $('#pq'), chips = $$('[data-f]');
    function go() {
      var n = 0, v = q.value.toLowerCase().trim();
      $$('.pc').forEach(function (c) { var ok = (f === 'All' || (f === 'Committed' ? c.dataset.com === '1' : c.dataset.age === f)) && c.dataset.k.indexOf(v) > -1; c.hidden = !ok; if (ok) n++; });
      $('#pn').hidden = n > 0;
    }
    q.addEventListener('input', go);
    chips.forEach(function (b) { b.addEventListener('click', function () { f = b.dataset.f; press(chips, b); go(); }); });
  };
  function facts(a) { return '<dl class="fx">' + a.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd' + (x[1] ? '' : ' class="no"') + '>' + (x[1] ? esc(x[1]) : 'Not listed yet') + '</dd></div>'; }).join('') + '</dl>'; }
  P.player = function () {
    var id = qs('id') || 'sample';
    if (id === 'sample') {
      document.title = 'Sample Player | Precision Baseball Kansas City';
      return '<section class="pl"><div class="w pl__in"><div class="pl__f"><span class="ini">SP</span></div><div><p class="pl__k">' + smp('Sample player') + '</p><h1>Sample Player</h1><p>SS, RHP &middot; Class of 2028 &middot; 17U</p></div></div></section>' +
        sec('', '<p class="nt">This player is made up, to show what a finished page can hold. Every number below is a sample.</p><div class="two two--t"><div><h2>Measurables ' + smp() + '</h2>' + facts([['60 yard dash', '6.9 sec'], ['Exit velocity', '91 mph'], ['Infield velocity', '84 mph'], ['Fastball', '82 to 84 mph'], ['Bats / throws', 'R/R'], ['High school', 'Sample High School']]) + '</div><div><h2>This season ' + smp() + '</h2><div class="tw"><table><thead><tr><th>Event</th><th>AB</th><th>H</th><th>RBI</th><th>BB</th></tr></thead><tbody><tr><td>Sample weekend 1</td><td>11</td><td>4</td><td>3</td><td>2</td></tr><tr><td>Sample weekend 2</td><td>9</td><td>4</td><td>2</td><td>3</td></tr><tr><td>Sample weekend 3</td><td>12</td><td>5</td><td>6</td><td>1</td></tr></tbody></table></div><h2 class="mt">Video and coach\'s note</h2><p class="ld">Game and skills video links go here. The club already films college videos for $120 an hour.</p><p class="ld">Two or three lines from his coach go here.</p></div></div><p class="bt"><button class="btn" id="share">Copy link for a coach</button><a class="btn btn--k" href="lessons.html?p=v">Book a video session</a></p>');
    }
    var p = HS.filter(function (x) { return x.id === id; })[0];
    if (!p) return head('Player not found', 'That player is not on the roster.', '<p class="bt"><a class="btn" href="players.html">All players</a></p>');
    document.title = p.n + ' | Precision Baseball Kansas City';
    var ts = D.teams.filter(function (t) { return t.age === p.age; });
    return '<section class="pl"><div class="w pl__in"><div class="pl__f">' + (p.im ? '<img src="' + p.im + '" alt="' + esc(p.n) + '">' : '<span class="ini">' + p.num + '</span>') + '</div><div><h1>' + esc(p.n) + '</h1><p>#' + p.num + ' &middot; ' + p.age + (p.g ? ' &middot; Class of ' + p.g : '') + (p.pos ? ' &middot; ' + p.pos : '') + '</p>' + (p.c ? '<p class="pl__c">Committed to ' + esc(p.c) + '</p>' : '') + '</div></div></section>' +
      sec('', '<div class="two two--t"><div><h2>Player facts</h2>' + facts([['Class', p.g], ['Position', p.pos], ['Bats / throws', p.bt], ['High school', p.s], ['Video', ''], ['Measurables', '']]) + (p.ft ? '<p class="sm">Class, position and bats/throws are from his public Five Tool team page, summer 2024.</p>' : '') + '<p class="bt"><button class="btn" id="share">Copy link for a coach</button><a class="btn btn--k" href="player.html?id=sample">See a finished page</a></p></div>' +
        '<div><h2>' + (ts.length > 1 ? p.age + ' teams' : 'His team') + '</h2>' + ts.map(function (t) { return '<a class="tl" href="team.html?id=' + t.id + '"><b>' + tname(t) + '</b><span>' + t.wk.length + ' fall 2026 weekends</span></a>'; }).join('') + '<h2 class="mt">College coaches</h2><p class="ld">Call Charlie Hovey at ' + tel('go') + ' or write to <a class="go" href="mailto:' + D.email + '">' + D.email + '</a>.</p></div></div>');
  };
  AFTER.player = function () {
    var b = $('#share'); if (!b) return;
    function no() { b.textContent = 'Copy it from the address bar'; }
    b.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { b.textContent = 'Link copied'; }, no); else no(); });
  };

  /* ---- COLLEGE PLAYERS, TITLES ---- */
  P.commits = function () {
    var ys = {}; ALO.forEach(function (a) { (ys[a.y] = ys[a.y] || []).push(a); });
    var keys = Object.keys(ys).sort().reverse();
    return head('Playing in college', ALO.length + ' Precision players in nine graduating classes.', '<p class="yrs">' + keys.map(function (y) { return '<a href="#y' + y + '">' + y + '</a>'; }).join('') + '</p>') +
      keys.map(function (y, i) { return '<section class="s ' + (i % 2 ? 's--g' : '') + '" id="y' + y + '"><div class="w">' + hd('Class of ' + y) + '<div class="ag">' + ys[y].map(acard).join('') + '</div></div></section>'; }).join('') +
      sec('s--k', '<div class="two"><div>' + pic('img/photos/alumni-four.webp', 'Four Precision alumni in their college gear', 'r-t', 'img/photos/alumni-four.webp') + '</div><div><h2>And on to pro ball</h2><p class="ld">Charlie Hovey counts 15 players from his coaching career who reached pro ball, and one major leaguer, Logan Morrison.</p><a class="btn" href="players.html">Current high school players</a></div></div>');
  };
  P.titles = function () {
    function tc(t) { return '<figure class="ti">' + (t[0] ? pic('img/titles/s/' + t[0] + '.webp', t[1] + ', ' + t[2], '', 'img/titles/' + t[0] + '.webp') : '<div class="tc__x"><span>17U</span></div>') + '<figcaption>' + tcap(t) + '</figcaption></figure>'; }
    function by(k) { return '<div class="tig">' + D.titles.filter(function (t) { return t[4] === k; }).map(tc).join('') + '</div>'; }
    return head('Titles', 'Highlights from the club\'s own champions page. Tap a photo to see it full size.') + sec('', hd('Fall 2026') + by('f')) + sec('s--g', hd('Before that') + by('t')) + sec('', hd('Second place and finalists') + by('r'));
  };

  /* ---- CLASSES ---- */
  P.classes = function () {
    return head('Small group classes', 'Six players to a class. Youth is ages 8 to 13, high school is ages 14 to 18. Tap the ones you want and sign up once.') +
      sec('', '<div class="fl"><div class="ch-r" role="group" aria-label="Age"><button type="button" class="chip" data-a="Y">Ages 8 to 13</button><button type="button" class="chip" data-a="H">Ages 14 to 18</button></div><div class="ch-r" role="group" aria-label="Skill">' + ['All', 'Hitting', 'Pitching', 'Catching', 'Fielding', 'Agility'].map(function (s) { return '<button type="button" class="chip" data-s="' + s + '">' + (s === 'All' ? 'All skills' : skillName(s)) + '</button>'; }).join('') + '</div><div class="ch-r wkn" id="wks" role="group" aria-label="Week"></div></div><div id="cls"></div><p class="sm">Dates, times, prices and open spots are from the club\'s class page on December 24, 2026.</p>').replace('</section>', '') + '<div class="bar" id="bar" hidden><div class="w"><span id="bart"></span><a class="btn btn--w" href="#signup">Sign up</a></div></div>' + '</section>' +
      '<section class="s s--k" id="signup"><div class="w"><div class="two two--t"><div><h2>Your classes</h2><div id="cart"></div></div>' + form('cf', fld('Player name', 'player') + fld('Player age', 'age', { t: 'number', x: 'min="8" max="18" inputmode="numeric"' }) + parent(), 'Sign up') + '</div></div></section>' +
      '<section class="s" id="camps"><div class="w"><div class="two two--t"><div><h2>Camps</h2><p class="ld">Hitting and pitching camps, open to the public. The last ones were posted for November 23 and 24, ages 9 to 17. Hitting and pitching together is $175 for the same player.</p><p class="ld">No camp is open right now. Leave your name and hear first.</p></div>' + form('mf', fld('Player name', 'player') + fld('Player age', 'age', { t: 'number', x: 'min="9" max="17" inputmode="numeric"' }) + fld('Camp', 'camp', { sel: ['Hitting and pitching', 'Hitting', 'Pitching'], wide: 1 }) + fld('Parent email', 'email', { t: 'email', wide: 1 }), 'Tell me about the next camp') + '</div></div></section>';
  };
  AFTER.classes = function () {
    var all = openClasses(), a = qs('a') === 'H' ? 'H' : 'Y', s = qs('s') || 'All', w = 0, weeks = [], pick = {};
    function wkey(d) { var x = dt(d); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return iso(x); }
    function list() { return all.filter(function (c) { return c.a === a && (s === 'All' || c.s === s); }); }
    function first() {
      var l = list(); weeks = []; w = 0;
      l.forEach(function (c) { var k = wkey(c.d); if (weeks.indexOf(k) < 0) weeks.push(k); });
      for (var i = 0; i < weeks.length; i++) if (l.some(function (c) { return wkey(c.d) === weeks[i] && c.o > 0; })) { w = i; break; }
    }
    function btn(c) { return '<button type="button" class="cl" data-c="' + c.i + '"' + (c.o ? '' : ' disabled') + ' aria-pressed="' + !!pick[c.i] + '"><span class="cl__t">' + c.t + '</span><span><b>' + skillName(c.s) + '</b>$' + c.p + '</span><i>' + (!c.o ? 'Full' : pick[c.i] ? 'Added' : c.o + ' left') + '</i></button>'; }
    function draw(wk) {
      $$('[data-a]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a); });
      $$('[data-s]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.s === s); });
      if (wk) $('#wks').innerHTML = weeks.map(function (k, i) { return '<button type="button" class="chip" data-w="' + i + '" aria-pressed="' + (i === w) + '">Week of ' + md(k) + '</button>'; }).join('');
      else press($$('[data-w]'), $('[data-w="' + w + '"]'));
      var days = {}; list().filter(function (c) { return wkey(c.d) === weeks[w]; }).forEach(function (c) { (days[c.d] = days[c.d] || []).push(c); });
      $('#cls').innerHTML = Object.keys(days).sort().map(function (d) { return '<h3 class="rh">' + DAY[dt(d).getDay()] + ', ' + md(d) + '</h3><div class="cg">' + days[d].map(btn).join('') + '</div>'; }).join('') || '<p class="nt">No classes for that pick. Try another skill.</p>';
    }
    function cart() {
      var l = all.filter(function (c) { return pick[c.i]; }), t = l.reduce(function (x, c) { return x + c.p; }, 0);
      $('#cart').innerHTML = l.length ? '<ul class="ct">' + l.map(function (c) { return '<li><span><b>' + cname(c) + '</b>' + wd(c.d) + ', ' + md(c.d) + ', ' + c.t + '</span><span>$' + c.p + '</span><button type="button" data-x="' + c.i + '">Remove</button></li>'; }).join('') + '</ul><p class="tot"><span>Total</span><b>$' + t + '</b></p>' : '<p class="ld">Nothing picked yet. Tap a class above and it lands here with a running total.</p>';
      $('#bar').hidden = !l.length || !$('#cf'); $('#bart').innerHTML = '<b>' + l.length + (l.length === 1 ? ' class' : ' classes') + '</b>, $' + t;
      return [l.length, t];
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.dataset;
      if (k.a) { a = k.a; first(); draw(1); }
      else if (k.s) { s = k.s; first(); draw(1); }
      else if (k.w) { w = +k.w; draw(); }
      else if (k.c) { pick[k.c] = !pick[k.c]; draw(); cart(); $('[data-c="' + k.c + '"]').focus({ preventScroll: true }); }
      else if (k.x) { pick[k.x] = false; draw(); cart(); }
    });
    first(); draw(1); cart();
    wire('cf', 'Class sign up ready', function (g) { var c = cart(); return [g('player') + ': ' + c[0] + (c[0] === 1 ? ' class' : ' classes') + ', $' + c[1] + ' in all.', 'A confirmation would go to ' + g('email') + '.']; }, function () { return cart()[0] ? '' : 'Pick at least one class first.'; });
    wire('mf', 'Got it', function (g) { return ['We would write to ' + g('email') + ' when the next ' + g('camp').toLowerCase() + ' camp opens for ' + g('player') + '.']; });
  };

  /* ---- LESSONS ---- */
  P.lessons = function () {
    var sel = qs('p') || 'p1';
    return head('Private lessons', 'Hitting, pitching, fielding and catching for ages 8 to 18, at the Olathe facility.') +
      sec('', '<form id="lf" class="lsf"><fieldset><legend>1. Pick a lesson</legend><div class="opt">' + D.lessons.map(function (l) { return radio('les', l.id, l.id === sel, l.n + (l.tag ? ' <i>' + l.tag + '</i>' : ''), l.d, l.u); }).join('') + '</div></fieldset>' +
        '<fieldset><legend>2. What do you want to work on?</legend><div class="opt opt--4">' + ['Hitting', 'Pitching', 'Fielding', 'Catching'].map(function (s, i) { return radio('sk', s, !i, s); }).join('') + '</div></fieldset>' +
        '<fieldset><legend>3. Who is it for?</legend><div class="fg">' + fld('Player name', 'player') + fld('Player age', 'age', { t: 'number', x: 'min="8" max="18" inputmode="numeric"' }) + fld('How many players', 'num', { t: 'number', x: 'min="3" max="6" value="3" inputmode="numeric"' }) + fld('Best days', 'days', { sel: ['Weekday, 3pm to 6pm', 'Weekday, 6pm to 9pm', 'Saturday', 'Sunday'] }) + parent() + '</div></fieldset><p class="tot tot--l"><span>Total</span><b id="lt"></b></p><button class="btn" type="submit">Ask for this lesson</button>' + note() + '</form>') +
      sec('s--g', '<div class="two"><div>' + pic('img/photos/ready.webp', 'A Precision pitcher in the set position', 'r-w', 'img/photos/ready.webp') + '</div><div><h2>Rather train with a group?</h2><p class="ld">Small group classes are $34, six players at most, most nights of the week into mid March.</p><a class="btn" href="classes.html">See the classes</a></div></div>');
  };
  AFTER.lessons = function () {
    var f = $('#lf'), E = f.elements, nb = E.num.closest('label');
    if (!E.les.value) E.les.value = 'p1';
    function cur() { return D.lessons.filter(function (l) { return l.id === E.les.value; })[0]; }
    function tot() {
      var l = cur(), n = Math.min(6, Math.max(3, +E.num.value || 3)), t = l.per ? l.p * n : l.p;
      nb.hidden = !l.per; E.num.disabled = !l.per; $('#lt').textContent = '$' + t; return t;
    }
    f.addEventListener('input', tot); tot();
    wire('lf', 'Lesson request ready', function (g) { return [cur().n + ', ' + g('sk').toLowerCase() + ', for ' + g('player') + '. $' + tot() + '.', 'The club would call ' + g('phone') + ' to set a time.']; });
  };

  /* ---- FACILITY ---- */
  P.facility = function () {
    return head('The facility', 'Three indoor tunnels in Olathe, climate controlled, open every day.') +
      sec('', '<div class="two"><div>' + pic('img/coaches/andrew-brown.webp', 'Coach Andrew Brown in front of the Precision sign, next to a strike zone target', 'r-t', 'img/coaches/andrew-brown.webp', '50% 40%') + '</div><div><h2>What is inside</h2><ul class="big"><li><b>54 ft</b>Cage 1</li><li><b>70 ft</b>Cages 2 and 3</li></ul><p class="ld">Hack Attack pitching machines, plus mounds and tees in every cage.</p><h3>Hours</h3><p class="ld">' + D.hours.map(function (h) { return h[0] + ', ' + h[1]; }).join('<br>') + '</p><a class="go" href="' + D.map + '" target="_blank" rel="noopener">' + D.addr + ', ' + D.city + '</a></div></div>') +
      sec('s--g', hd('Reserve a tunnel') + '<form id="ff" class="lsf"><fieldset><legend>1. Who is it for?</legend><div class="opt">' + radio('who', 'team', 1, 'Outside team', '$40 an hour per tunnel, or $100 an hour for all three', '$40/hr') + radio('who', 'inst', 0, 'Instructor', 'For coaches giving private lessons, per tunnel', '$15/half hr') + radio('who', 'pass', 0, 'Daily guest pass', 'Comes with a Precision member. Full use of the cages.', '$20') + '</div></fieldset>' +
        '<fieldset id="tun"><legend>2. Which tunnels?</legend><div class="opt opt--3">' + [['1', '54 ft'], ['2', '70 ft'], ['3', '70 ft']].map(function (c, i) { return '<label><input type="checkbox" name="cage" value="' + c[0] + '"' + (i ? '' : ' checked') + '><span><b>Cage ' + c[0] + '</b>' + c[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>When?</legend><div class="fg">' + fld('Date', 'date', { t: 'date' }) + fld('Start time', 'time', { sel: ['3:00 PM'] }) + fld('How long', 'len', { sel: ['30 minutes', '1 hour', '1.5 hours', '2 hours', '3 hours'] }) + '</div></fieldset><fieldset><legend>Your details</legend><div class="fg">' + fld('Name', 'who2', { ac: 'name' }) + fld('Phone', 'phone', { t: 'tel', ac: 'tel' }) + fld('Email', 'email', { t: 'email', ac: 'email', wide: 1 }) + '</div></fieldset><p class="tot tot--l"><span id="fs"></span><b id="ft"></b></p><button class="btn" type="submit">Request this time</button>' + note() + '</form><p class="sm">Prices are the club\'s posted prices. Open times here are not live. Everyone using the cages signs the club waiver.</p>');
  };
  AFTER.facility = function () {
    var f = $('#ff'), E = f.elements, H = { '30 minutes': 0.5, '1 hour': 1, '1.5 hours': 1.5, '2 hours': 2, '3 hours': 3 };
    E.len.value = '1 hour'; E.date.min = iso(NOW);
    function cages() { return $$('[name=cage]:checked', f).length; }
    function times() {
      var wkend = E.date.value && dt(E.date.value).getDay() % 6 === 0, end = 21 - (E.who.value === 'pass' ? 0.5 : H[E.len.value]), v = E.time.value, o = '';
      for (var h = wkend ? 8 : 15; h <= end; h += 0.5) { var hr = Math.floor(h); o += '<option>' + ((hr + 11) % 12 + 1) + ':' + (h % 1 ? '30' : '00') + (hr < 12 ? ' AM' : ' PM') + '</option>'; }
      E.time.innerHTML = o; E.time.value = v; if (E.time.selectedIndex < 0) E.time.selectedIndex = 0;
    }
    function tot() {
      var w = E.who.value, n = cages(), h = H[E.len.value], t = w === 'pass' ? 20 : w === 'inst' ? 30 * h * n : (n === 3 ? 100 : 40 * n) * h;
      $('#tun').hidden = w === 'pass'; E.len.closest('label').hidden = w === 'pass';
      $('#fs').textContent = w === 'pass' ? 'One day pass' : n + (n === 1 ? ' tunnel, ' : ' tunnels, ') + E.len.value; $('#ft').textContent = '$' + t; return t;
    }
    f.addEventListener('input', function (e) { if (e.target !== E.time) times(); tot(); }); times(); tot();
    wire('ff', 'Request ready', function (g) { return [$('#fs').textContent + ' on ' + md(E.date.value) + ' at ' + g('time') + ', $' + tot() + '.', 'The club would confirm by phone at ' + g('phone') + '.']; }, function () { return E.who.value !== 'pass' && !cages() ? 'Pick at least one tunnel.' : ''; });
  };

  /* ---- TOURNAMENT, COLLEGE TEAM ---- */
  P.tournament = function () {
    return head('KCCBL HS Memorial Day Classic', 'May 28 to 30, 2027 at the JC 3/2 East Complex.') +
      sec('', '<div class="two two--t"><div>' + pic('img/photos/mound.webp', 'Precision players meet on the mound', 'r-w', 'img/photos/mound.webp') + '<ul class="ck"><li>Three games guaranteed</li><li>Top two teams in each age group play for the title</li><li>No gate fee</li><li>Teams supply the baseballs</li><li>Entry closes May 23, 2027</li></ul></div><form class="lsf" id="tf"><fieldset><legend>Pick a division</legend><div class="opt">' + [['15U', 10], ['16U', 9], ['17U/18U', 10]].map(function (d, i) { return radio('dv', d[0], !i, d[0], d[1] + ' of 10 spots open', '$700'); }).join('') + '</div></fieldset><div class="fg">' + fld('Team name', 'team') + fld('Coach name', 'coach', { ac: 'name' }) + fld('Coach phone', 'phone', { t: 'tel', ac: 'tel' }) + fld('Coach email', 'email', { t: 'email', ac: 'email' }) + '</div><p class="tot tot--l"><span>Team fee</span><b>$700</b></p><button class="btn" type="submit">Enter this team</button>' + note() + '<p class="sm">The club adds card processing at checkout. Open spots as posted December 24, 2026.</p></form></div>');
  };
  AFTER.tournament = function () { wire('tf', 'Team entry ready', function (g) { return [g('team') + ', ' + g('dv') + ' division, May 28 to 30.', 'The schedule would go to ' + g('email') + '.']; }); };
  P.college = function () {
    return head('Summer college team', 'Wood bat baseball in the Kansas City Collegiate Baseball League, May to July.') +
      sec('s--t', '<figure class="tp"><img src="img/photos/college.webp" width="1122" height="602" alt="The Precision summer college team with the KCCBL trophy"><figcaption>With the league trophy</figcaption></figure>') +
      sec('', '<ul class="big big--3"><li><b>26-6</b>2024, league champions</li><li><b>18-13</b>2025, made the playoffs</li><li><b>32</b>games in a summer</li></ul><p class="ld">Noah Steele was league MVP in 2024. Games are at Creekside in Parkville and Homefield in Kansas City, Kansas.</p>') +
      sec('s--g', '<div class="two two--t"><div><h2>Summer 2026 games</h2><ul class="wk">' + D.college.map(function (g) { return '<li><b>' + md(g[0]) + '</b><span>' + esc(g[1]) + '<i>' + g[2] + ', ' + g[3] + '</i></span></li>'; }).join('') + '</ul></div><div><h2 class="mb">Play next summer</h2>' + form('gf', fld('Player name', 'player', { ac: 'name' }) + fld('College', 'col') + fld('Position', 'pos') + fld('Year in school', 'yr', { sel: ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Incoming freshman'] }) + fld('Phone', 'phone', { t: 'tel' }) + fld('Email', 'email', { t: 'email' }), 'Ask for a spot') + '</div></div>');
  };
  AFTER.college = function () { wire('gf', 'Request ready', function (g) { return ['A coach would call ' + g('player') + ' at ' + g('phone') + ' about summer 2027.']; }); };

  /* ---- SCHEDULE ---- */
  P.schedule = function () {
    return head('Schedule', 'Weekends by team, as the club posts them.') +
      sec('', hd('Coming up') + '<ul class="rows"><li><a href="classes.html"><span class="rows__d">Weekly<b>Now</b></span><span><b>Small group classes</b>Most nights into mid March</span><i>Book</i></a></li><li><a href="tournament.html"><span class="rows__d">2027<b>May 28</b></span><span><b>KCCBL HS Memorial Day Classic</b>May 28 to 30, JC 3/2 East Complex</span><i>Enter</i></a></li></ul><p class="sm">Spring 2027 team dates go here when the club posts them.</p>') +
      sec('s--g', hd('Fall 2026') + '<label class="f f--s"><span>Show</span><select id="sf"><option value="">All teams</option>' + D.teams.map(function (t) { return '<option value="' + t.id + '">' + esc(tname(t)) + '</option>'; }).join('') + '</select></label><div id="sl"></div><p class="sm">PG is Perfect Game. PBR is Prep Baseball Report.</p>') +
      sec('', '<a class="btn" href="titles.html">See the titles they won</a>');
  };
  AFTER.schedule = function () {
    var s = $('#sf');
    function go() {
      var w = {};
      D.teams.forEach(function (t) { if (!s.value || s.value === t.id) t.wk.forEach(function (x) { w[x[0]] = w[x[0]] || {}; (w[x[0]][x[1]] = w[x[0]][x[1]] || []).push(t); }); });
      $('#sl').innerHTML = '<div class="sw">' + Object.keys(w).sort().map(function (d) { return '<div><h3>' + md(d) + '</h3>' + Object.keys(w[d]).map(function (e) { return '<p><b>' + esc(e) + '</b>' + w[d][e].map(function (t) { return '<a href="team.html?id=' + t.id + '">' + esc(tname(t)) + '</a>'; }).join('') + '</p>'; }).join('') + '</div>'; }).join('') + '</div>';
    }
    s.addEventListener('change', go); go();
  };

  /* ---- TRYOUTS, REGISTER ---- */
  var AGES = ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U', 'College'];
  P.tryouts = function () {
    return head('Tryouts', 'No open tryout is posted right now, but private evaluations are available. Send your player\'s details and a coach will be in touch.') +
      sec('', '<div class="two two--t"><div><ol class="st"><li><b>Tell us about your player</b>It takes a minute.</li><li><b>A coach calls or writes</b>Within two or three business days.</li><li><b>Come in for an evaluation</b>We find the team that fits.</li></ol>' + pic('img/photos/hands.webp', 'Precision players put their hands in', 'r-w') + '</div>' + form('yf', fld('Player name', 'player') + fld('Birthday', 'dob', { t: 'date' }) + fld('Age group', 'age', { sel: AGES }) + fld('Position', 'pos') + fld('Current or last team', 'last', { opt: 1 }) + fld('Highest level played', 'lvl', { sel: ['Travel', 'Recreational', 'Select', 'Elite', 'High school JV', 'High school varsity', 'College', 'First time playing'] }) + parent(), 'Send player details') + '</div>');
  };
  AFTER.tryouts = function () {
    var t = qs('t'); if (AGES.indexOf(t) > -1) $('#yf').elements.age.value = t;
    wire('yf', 'Player details ready', function (g) { return [g('player') + ', ' + g('age') + ', ' + g('pos') + '.', 'A coach would call ' + g('phone') + ' to set an evaluation.']; });
  };
  P.register = function () {
    var sz = ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult 2XL'];
    return head('Register', 'For players who have been offered a spot.') +
      sec('', '<div class="two two--t"><div><h2>What you need</h2><ul class="ck"><li>The team your coach told you</li><li>Jersey number choices</li><li>Shirt and pants size</li><li>A parent to sign</li></ul><p class="sm">' + smp() + ' This page shows how registration could work. The club does not post team fees, so no fee is shown.</p></div>' + form('rf', fld('Player name', 'player') + fld('Birthday', 'dob', { t: 'date' }) + fld('Team', 'team', { sel: D.teams.map(tname).concat('Summer college team'), wide: 1 }) + fld('First number choice', 'n1', { t: 'number', x: 'min="0" max="99" inputmode="numeric"' }) + fld('Second number choice', 'n2', { t: 'number', x: 'min="0" max="99" inputmode="numeric"' }) + fld('Shirt size', 'sh', { sel: sz }) + fld('Pants size', 'pa', { sel: sz }) + parent() + '<label class="f f--w f--c"><input type="checkbox" required><span>I am the parent or guardian and I agree to the club waiver.</span></label>', 'Register player') + '</div>');
  };
  AFTER.register = function () { wire('rf', 'Registration ready', function (g) { return [g('player') + ', ' + g('team') + '.', 'Number ' + g('n1') + ' if it is open, ' + g('n2') + ' if not.']; }); };

  /* ---- PEOPLE ---- */
  P.coaches = function () {
    return head('Coaches') +
      sec('s--k', '<div class="two two--t"><div><div class="ch"><img src="img/coaches/hovey.webp" width="200" height="211" alt="Charlie Hovey"><div><h2>Charlie Hovey</h2><p>Owner and baseball instructor<br>Associate Scout, Seattle Mariners</p></div></div><ul class="big"><li><b>24</b>years coaching</li><li><b>50+</b>players to college</li><li><b>15</b>players to pro ball</li><li><b>1</b>major leaguer, Logan Morrison</li></ul>' + tel('btn', 'Call Charlie, ' + D.phone) + '</div><ol class="tm">' + D.timeline.map(function (t) { return '<li><b>' + t[0] + '</b>' + esc(t[1]) + '</li>'; }).join('') + '</ol></div>') +
      sec('', hd('Head coaches') + '<div class="cg2">' + D.coaches.map(ccard).join('') + '</div><p class="sm">Bios are from the club\'s staff page. Coaches Benne, Feeney, Gonzalez, Gray, Longston, Lowry, McMillian, M. Brown, Owens and Wineingar also had teams this fall. Their photos and bios go here.</p>');
  };
  P.about = function () {
    return head('About Precision', 'Kansas City travel baseball since 2015.') +
      sec('', '<div class="two"><div>' + pic('img/photos/mound.webp', 'Precision players on the mound', 'r-w', 'img/photos/mound.webp') + '</div><div><h2>Eleven years in</h2><p class="ld">Charlie Hovey has run Precision since 2015. Today it goes from 9U to a summer college team, with an indoor facility in Olathe and outdoor practice at Johnson County 3&amp;2 and Blue Valley Recreation.</p><p class="ld">The club has been a Nike Baseball partner since 2021.</p><a class="go" href="coaches.html">Meet the coaches</a></div></div>') +
      sec('s--g', hd('What families say') + quotes()) +
      sec('', '<div class="two"><div><h2>More than games</h2><p class="ld">Halloween scrimmages in costume, a day at Harvesters, and a crowd of red shirts at the ballpark.</p><a class="go" href="photos.html">All photos</a></div><div>' + pic('img/photos/halloween.webp', '11s Halloween scrimmage', 'r-p', 'img/photos/halloween.webp') + '</div></div>');
  };
  P.photos = function () { return head('Photos', 'All from the club\'s own site. Tap one to open it.') + sec('', '<div class="phg">' + D.photos.map(function (p) { return '<figure data-full="img/photos/' + p[0] + '.webp" role="button" tabindex="0" aria-label="Open photo: ' + esc(p[1]) + '"><img src="img/photos/s/' + p[0] + '.webp" alt="' + esc(p[1]) + '"><figcaption>' + esc(p[1]) + '</figcaption></figure>'; }).join('') + '</div><p class="bt"><a class="btn" href="titles.html">More team photos on the titles page</a></p>'); };
  P.news = function () {
    return head('News') + D.news.map(function (n, i) { return '<section class="s ' + (i % 2 ? 's--g' : '') + '" id="' + n.id + '"><div class="w two"><div>' + pic(n.im, n.t, n.tall ? 'r-t' : 'r-p', '', n.tall ? '50% 20%' : '') + '</div><div><p class="nk">' + n.k + '</p><h2>' + esc(n.t) + '</h2>' + n.b.map(function (b) { return '<p class="ld">' + esc(b) + '</p>'; }).join('') + '<a class="go" href="' + n.go[0] + '">' + n.go[1] + '</a></div></div></section>'; }).join('');
  };
  P.contact = function () {
    return head('Contact') + sec('', '<div class="two two--t"><div><h2>Call Charlie Hovey</h2><p>' + tel('btn', D.phone) + '</p><a class="go" href="mailto:' + D.email + '">' + D.email + '</a><h3 class="mt">Facility</h3><p class="ld"><a class="go" href="' + D.map + '" target="_blank" rel="noopener">' + D.addr + ', ' + D.city + '</a></p><p class="ld">' + D.hours.map(function (h) { return h[0] + ', ' + h[1]; }).join('<br>') + '</p></div>' + form('kf', fld('Your name', 'who', { ac: 'name' }) + fld('Phone', 'phone', { t: 'tel', ac: 'tel' }) + fld('Email', 'email', { t: 'email', ac: 'email', wide: 1 }) + fld('What is it about?', 'about', { sel: ['Youth baseball, 9U to 14U', 'High school, 15U to 18U', 'Summer college team', 'Classes, lessons or camps', 'Facility rental', 'Something else'], wide: 1 }) + fld('Message', 'msg', { area: 1, wide: 1 }), 'Send message') + '</div>');
  };
  AFTER.contact = function () { wire('kf', 'Message ready', function (g) { return ['The club would reply to ' + g('email') + '.']; }); };

  /* ---- start ---- */
  app.innerHTML = shell(P[page]()); if (AFTER[page]) AFTER[page]();
  var bg = $('#burger'), mn = $('#menu'), lb = $('#lb'), back;
  function menu(o) { mn.hidden = !o; bg.setAttribute('aria-expanded', o); bg.textContent = o ? 'Close' : 'Menu'; }
  bg.addEventListener('click', function () { menu(mn.hidden); });
  function shut() { lb.hidden = true; document.body.style.overflow = ''; if (back) back.focus({ preventScroll: true }); }
  function open(el) { back = el; $('#lbi').src = el.getAttribute('data-full'); var i = $('img', el); $('#lbi').alt = i ? i.alt : ''; lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbx').focus(); }
  document.addEventListener('click', function (e) {
    var m = $('.more'), f = e.target.closest('[data-full]');
    if (m.open && !m.contains(e.target)) m.open = false;
    if (f) open(f); else if (e.target === lb || e.target.id === 'lbx') shut();
  });
  document.addEventListener('keydown', function (e) {
    var a = document.activeElement;
    if (e.key === 'Escape') { if (!lb.hidden) shut(); else if (!mn.hidden) menu(false); }
    else if ((e.key === 'Enter' || e.key === ' ') && a && a.hasAttribute('data-full')) { e.preventDefault(); open(a); }
  });
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) requestAnimationFrame(function () { h.scrollIntoView(); }); }
})();
