/* Scores and schedule. SAMPLE games built around the club's real fall 2026 teams, leagues and gyms.
   Dates are always relative to today (last, this, next weekend), so the demo never goes stale.
   The real site: a coach posts a final from his phone in about ten seconds. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var OPP = ['Harbor Hawks', 'North Shore Pride', 'Bayside Blaze', 'Riverhead Rush', 'Sound Shore Select', 'Metro Flight', 'Island Storm', 'Valley Heat', 'Gold Coast Knights', 'Bridge City Elite', 'East End Wave', 'Hudson Hoops'];
  var VENUES = [['Empire Gym', 'Huntington', 'Empire Gym, 423 Park Ave, Huntington, NY 11743'], ['Basketball City', 'New York', 'Basketball City, New York, NY'], ['House of Sports', 'Ardsley', 'House of Sports, Ardsley, NY']];
  var TEAMS = [
    { t: '4th Grade Boyd', s: '4th Boyd', ev: 'Hoopdreams/Hoops101 Winter League', lo: 22, hi: 40 },
    { t: '5th Grade Serrano', s: '5th Serrano', ev: 'Hoopdreams/Hoops101 Winter League', lo: 25, hi: 44 },
    { t: '11U Sosa', s: '11U Sosa', ev: 'Hoopdreams/Hoops101 Winter League', lo: 20, hi: 38 },
    { t: '7th Grade Greene', s: '7th Greene', ev: 'Zero Gravity Winter League', lo: 32, hi: 54 },
    { t: '8th Grade Altenord', s: '8th Altenord', ev: 'Zero Gravity Winter League', lo: 35, hi: 58 },
    { t: '16U Klein', s: '16U Klein', ev: 'High school winter showcase', lo: 46, hi: 72 },
    { t: '16U Serrano', s: '16U Serrano', ev: 'High school winter showcase', lo: 44, hi: 70 }
  ];
  function rng(seed) { var h = 1779033703 ^ seed.length; for (var i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function satOf(k) { var t = midnight(new Date()), d = t.getDay(), s = new Date(t); s.setDate(t.getDate() + (d === 0 ? -1 : 6 - d) + 7 * k); return s; }
  function key(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function photoOf(team) { var t = (D.teams || []).filter(function (x) { return x.name === team; })[0]; return t && t.p ? 'img/ig/t/' + t.p + '.webp' : ''; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }

  var cache = null;
  function games() {
    if (cache) return cache;
    var out = [], now = new Date();
    [-2, -1, 0, 1].forEach(function (k) {
      var sat = satOf(k);
      TEAMS.forEach(function (tm, ti) {
        [0, 1].forEach(function (dd) {
          var day = new Date(sat); day.setDate(sat.getDate() + dd);
          var r = rng(tm.t + key(day));
          var hour = 9 + Math.floor(r() * 8), min = r() < 0.5 ? 0 : 30;
          var start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, min);
          var v = VENUES[tm.ev.indexOf('Zero') === 0 ? (dd ? 2 : 1) : tm.ev.indexOf('High') === 0 ? 1 : 0];
          var us = tm.lo + Math.floor(r() * (tm.hi - tm.lo)), win = r() < 0.66, them = win ? us - 1 - Math.floor(r() * 12) : us + 1 + Math.floor(r() * 10);
          var g = { id: tm.t + key(day), team: tm.t, short: tm.s, ev: tm.ev, opp: OPP[(ti * 3 + k * 5 + dd * 7 + 40) % OPP.length], start: start, venue: v, court: 1 + Math.floor(r() * 4), us: us, them: Math.max(8, them) };
          var mins = (now - start) / 60000;
          g.status = mins > 75 ? 'final' : mins >= 0 ? 'live' : 'up';
          if (g.status === 'live') { var f = Math.max(0.15, mins / 75); g.us = Math.round(g.us * f); g.them = Math.round(g.them * f); g.clock = mins < 37 ? '1st half' : '2nd half'; }
          out.push(g);
        });
      });
    });
    try { (JSON.parse(localStorage.getItem('eh_games') || '[]')).forEach(function (p) { var g = out.filter(function (x) { return x.id === p.id; })[0]; if (g) { g.us = p.us; g.them = p.them; g.status = 'final'; g.posted = 1; } }); } catch (e) { }
    out.sort(function (a, b) { return a.start - b.start; });
    return (cache = out);
  }
  function when(g) { var h = g.start.getHours(), m = g.start.getMinutes(); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function dayLabel(d) { return DAYS[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function map(v) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v[2]); }
  function record(team) { var w = 0, l = 0; games().forEach(function (g) { if (g.team === team && g.status === 'final') { if (g.us > g.them) w++; else l++; } }); return [w, l]; }
  function streak(team) { var f = games().filter(function (g) { return g.team === team && g.status === 'final'; }).reverse(); if (!f.length) return ''; var w = f[0].us > f[0].them, n = 0; for (var i = 0; i < f.length && (f[i].us > f[i].them) === w; i++) n++; return (w ? 'W' : 'L') + n; }
  function myTeam() { try { return localStorage.getItem('eh_myteam') || ''; } catch (e) { return ''; } }
  function av(team) { var p = photoOf(team); return '<span class="av">' + (p ? '<img src="' + p + '" alt="" loading="lazy">' : '<img src="img/icon.png" alt="">') + '</span>'; }
  function avOpp(n) { return '<span class="av av--opp">' + initials(n) + '</span>'; }

  /* one scoreboard row */
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>'
  };
  function nm(full, short) { return '<span class="sb__n"><span class="sb__full">' + esc(full) + '</span><span class="sb__short">' + esc(short || full) + '</span></span>'; }
  function row(g, opts) {
    opts = opts || {};
    var fin = g.status === 'final', live = g.status === 'live', won = (fin || live) && g.us > g.them, lost = (fin || live) && g.us < g.them;
    var st = fin ? '<b>Final</b>' : live ? '<b class="sb__live">Live</b><span>' + g.clock + '</span>' : '<b>' + when(g).replace(' ', '</b><span>') + '</span>';
    var acts = fin || live ? '<a class="sb__act" href="https://www.ballertv.com" target="_blank" rel="noopener" aria-label="' + (live ? 'Watch live' : 'Watch the replay') + ' on BallerTV">' + ICON.play + '</a>'
      : '<a class="sb__act" href="' + map(g.venue) + '" target="_blank" rel="noopener" aria-label="Directions to ' + esc(g.venue[0]) + '">' + ICON.pin + '</a><button class="sb__act" type="button" data-gics="' + esc(g.id) + '" aria-label="Add to calendar">' + ICON.cal + '</button>';
    return '<div class="sb__r' + (g.team === myTeam() ? ' sb__r--mine' : '') + (fin ? ' sb__r--fin' : '') + '">' +
      '<div class="sb__st">' + (opts.day ? '<i>' + DAYS[g.start.getDay()].slice(0, 3) + '<br>' + MON[g.start.getMonth()] + ' ' + g.start.getDate() + '</i>' : '') + st + '</div>' +
      '<div class="sb__tm"><a class="sb__line' + (lost ? ' is-lose' : '') + '" href="team.html?t=' + encodeURIComponent(g.team) + '">' + av(g.team) + nm(g.team, g.short) + (fin || live ? '<b class="sb__sc' + (won ? ' is-win' : '') + '">' + g.us + '</b>' : '') + '</a>' +
      '<div class="sb__line' + (won ? ' is-lose' : '') + '">' + avOpp(g.opp) + nm(g.opp) + (fin || live ? '<b class="sb__sc' + (lost ? ' is-win' : '') + '">' + g.them + '</b>' : '') + '</div>' +
      '<div class="sb__meta"><div><span class="sb__where">' + esc(g.venue[0]) + ', Court ' + g.court + '</span><span class="sb__ev">' + esc(g.ev) + '</span></div><div class="sb__acts">' + acts + '</div></div></div></div>';
  }
  function board(list, opts) { return '<div class="sb">' + list.map(function (g) { return row(g, opts); }).join('') + '</div>'; }

  /* the big game day banner */
  function feature(g, label) {
    var fin = g.status === 'final', live = g.status === 'live', p = photoOf(g.team).replace('/t/', '/');
    return '<article class="feat"' + (p ? ' style="background-image:url(' + p + ')"' : '') + '><div class="feat__in">' +
      '<div class="feat__m"><span class="feat__k">' + label + '</span><a class="feat__us" href="team.html?t=' + encodeURIComponent(g.team) + '"><small>Empire</small>' + esc(g.team) + '</a><span class="feat__vs">vs</span><span class="feat__them">' + esc(g.opp) + '</span></div>' +
      '<div class="feat__t">' + (fin || live ? '<div class="feat__score"><b' + (g.us > g.them ? ' class="is-win"' : '') + '>' + g.us + '</b><i></i><b' + (g.them > g.us ? ' class="is-win"' : '') + '>' + g.them + '</b></div><span class="feat__day">' + (live ? '<em class="sb__live">Live</em> ' + g.clock : 'Final, ' + dayLabel(g.start)) + '</span>'
        : '<span class="feat__day">' + DAYS[g.start.getDay()] + '</span><b class="feat__date">' + MON[g.start.getMonth()] + ' ' + g.start.getDate() + '</b><b class="feat__time">' + when(g) + '</b>') +
      '<span class="feat__where">' + esc(g.venue[0]) + ', ' + esc(g.venue[1]) + ' &nbsp;/&nbsp; Court ' + g.court + '</span>' +
      '<div class="row">' + (fin || live ? '<a class="btn btn--sm" href="https://www.ballertv.com" target="_blank" rel="noopener">' + (live ? 'Watch live' : 'Watch the replay') + '</a>' : '<a class="btn btn--sm" href="' + map(g.venue) + '" target="_blank" rel="noopener">Directions</a><button class="btn btn--line btn--sm" type="button" data-gics="' + esc(g.id) + '">Add to calendar</button>') + '</div></div></div></article>';
  }
  function featured(team) {
    var all = games().filter(function (g) { return !team || g.team === team; });
    var live = all.filter(function (g) { return g.status === 'live'; })[0], next = all.filter(function (g) { return g.status === 'up'; })[0], last = all.filter(function (g) { return g.status === 'final'; }).slice(-1)[0];
    if (live) return feature(live, team ? 'Playing now' : 'Live now');
    if (next) return feature(next, team ? 'Next game' : 'Next Empire game');
    return last ? feature(last, 'Last game') : '';
  }
  function featuredGame(team) { var all = games().filter(function (g) { return !team || g.team === team; }); return all.filter(function (g) { return g.status === 'live'; })[0] || all.filter(function (g) { return g.status === 'up'; })[0] || all.filter(function (g) { return g.status === 'final'; }).slice(-1)[0]; }
  window.EYA_GAMES = { games: games, card: row, row: row, board: board, record: record, myTeam: myTeam, when: when, dayLabel: dayLabel, map: map, featured: featured };

  /* ----- home: this weekend ----- */
  X.home.gameday = function () {
    var h = window.EYA_H, sat = satOf(0), sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    var wk = games().filter(function (g) { return midnight(g.start) >= sat && midnight(g.start) <= sun; });
    var f = featuredGame(''), rest = wk.filter(function (g) { return g !== f && g.status !== 'final'; }).concat(wk.filter(function (g) { return g !== f && g.status === 'final'; }).reverse());
    return '<section class="sec gday"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Game day') + '<h2 class="h2">This <em>weekend</em></h2></div><p class="lede">' + wk.length + ' Empire games on ' + MON[sat.getMonth()] + ' ' + sat.getDate() + ' and ' + sun.getDate() + '. Pick your team on the scores page and it comes first.</p></div>' +
      featured('') + board(rest.slice(0, 3), { day: 1 }) + '<div class="row gday__cta"><a class="btn" href="scores.html">All scores and schedules ' + h.arrow() + '</a></div><p class="gday__note">Sample games for the demo.</p></div></section>';
  };

  /* ----- scores page ----- */
  X.pages.scores = function () {
    var h = window.EYA_H;
    return '<section class="schead"><div class="wrap">' + h.kicker('Scores and schedule') + '<h1>Game <em>day</em></h1></div></section>' +
      '<section class="scpick"><div class="wrap"><span class="scpick__l">Pick your team</span><div class="tpills" id="scPills" role="group">' +
      '<button type="button" class="tpill" data-t=""><span class="av"><img src="img/icon.png" alt=""></span><b>All teams</b></button>' +
      TEAMS.map(function (t) { return '<button type="button" class="tpill" data-t="' + esc(t.t) + '">' + av(t.t) + '<b>' + esc(t.s) + '</b></button>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div id="scFeat"></div>' +
      '<div class="seg" id="scTabs" role="group"><button type="button" data-w="-1">Last weekend</button><button type="button" data-w="0">This weekend</button><button type="button" data-w="1">Next weekend</button><button type="button" data-w="rec">Records</button></div>' +
      '<div id="scBody"></div><p class="gday__note">Sample games for the demo, built around Empire\'s real teams, leagues and gyms. Today these live on each tournament company\'s own site.</p></div></section>' +
      '<section class="sec sec--floor"><div class="wrap two" style="gap:40px;align-items:start"><div>' + h.kicker('For coaches') + '<h2 class="h2">Post a final in <em>ten seconds</em></h2><p class="lede" style="margin-top:14px">Game ends, coach picks the game and types two numbers. Families see it right away, and it counts toward the record and the trophy case.</p></div>' +
      '<form class="form" id="scPost"><div class="fld"><label for="scG">Game</label><select id="scG"></select></div><div class="f2"><div class="fld"><label for="scUs">Empire</label><input id="scUs" type="number" inputmode="numeric" min="0" max="150" required></div><div class="fld"><label for="scThem">Them</label><input id="scThem" type="number" inputmode="numeric" min="0" max="150" required></div></div><div class="fld"><label for="scCode">Coach code (demo: 2018)</label><input id="scCode" type="password" inputmode="numeric" autocomplete="off" required></div><div class="row"><button class="btn" type="submit">Post final</button></div><p class="form__note" id="scMsg">Saves on this device only in the demo.</p></form></div></section>' +
      h.band('Want your games on one page?', 'Find your team', 'teams.html#teams');
  };

  function drawBody(w) {
    var body = document.getElementById('scBody'); if (!body) return;
    var mine = myTeam();
    document.querySelectorAll('#scTabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-w') === w); });
    if (w === 'rec') {
      var rows = TEAMS.map(function (t) { var r = record(t.t), last = games().filter(function (g) { return g.team === t.t && g.status === 'final'; }).slice(-1)[0]; return { t: t, r: r, pct: r[0] / Math.max(1, r[0] + r[1]), last: last }; }).sort(function (a, b) { return b.pct - a.pct || b.r[0] - a.r[0]; });
      body.innerHTML = '<div class="recs">' + rows.map(function (x, i) {
        return '<a class="recs__r' + (x.t.t === mine ? ' recs__r--mine' : '') + '" href="team.html?t=' + encodeURIComponent(x.t.t) + '"><span class="recs__i">' + (i + 1) + '</span>' + av(x.t.t) + '<span class="recs__n"><b>' + esc(x.t.t) + '</b><small>' + esc(x.t.ev) + '</small></span><span class="recs__wl"><b>' + x.r[0] + '</b><i>and</i><b>' + x.r[1] + '</b></span><span class="recs__s">' + streak(x.t.t) + '</span>' + (x.last ? '<span class="recs__l ' + (x.last.us > x.last.them ? 'is-w' : 'is-l') + '">' + (x.last.us > x.last.them ? 'W ' : 'L ') + x.last.us + ' to ' + x.last.them + '</span>' : '') + '</a>';
      }).join('') + '</div>';
      return;
    }
    var sat = satOf(+w), sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    body.innerHTML = [sat, sun].map(function (d) {
      var list = games().filter(function (g) { return key(g.start) === key(d) && (!mine || g.team === mine); });
      if (!list.length) return '';
      return '<div class="scday"><h3>' + dayLabel(d) + '<span>' + list.length + (list.length === 1 ? ' game' : ' games') + '</span></h3>' + board(list) + '</div>';
    }).join('') || '<p class="mute">No games that weekend.</p>';
  }
  function paint() {
    var mine = myTeam();
    document.getElementById('scFeat').innerHTML = featured(mine);
    document.querySelectorAll('.tpill').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-t') === mine); });
  }
  function ics(id) {
    var g = games().filter(function (x) { return x.id === id; })[0]; if (!g) return;
    function f(d) { return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00'; }
    var end = new Date(g.start.getTime() + 75 * 60000);
    var s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Empire Basketball//Sample//EN', 'BEGIN:VEVENT', 'UID:' + g.id.replace(/\W/g, '') + '@empire', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(g.start), 'DTEND:' + f(end), 'SUMMARY:' + g.team + ' vs ' + g.opp, 'LOCATION:' + g.venue[2].replace(/,/g, '\\,'), 'DESCRIPTION:' + g.ev + '\\, Court ' + g.court, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = g.team.toLowerCase().replace(/\W+/g, '-') + '-game.ics'; document.body.appendChild(a); a.click(); a.remove();
  }

  X.init.push(function (page) {
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-gics]'); if (b) ics(b.getAttribute('data-gics')); });
    if (page !== 'scores') return;
    var w = '0';
    paint(); drawBody(w);
    var onp = document.querySelector('.tpill.on'); if (onp && onp.getAttribute('data-t')) { var row = document.getElementById('scPills'); row.scrollLeft = onp.offsetLeft - row.offsetLeft - 20; }
    document.getElementById('scPills').addEventListener('click', function (e) { var b = e.target.closest('.tpill'); if (!b) return; try { localStorage.setItem('eh_myteam', b.getAttribute('data-t')); } catch (er) { } paint(); drawBody(w); fillSel(); });
    document.getElementById('scTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; w = b.getAttribute('data-w'); drawBody(w); });
    var sel = document.getElementById('scG');
    function fillSel() { var mt = myTeam(), played = games().filter(function (g) { return g.status !== 'up' && (!mt || g.team === mt); }).reverse().slice(0, 14); sel.innerHTML = played.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.team) + ' vs ' + esc(g.opp) + ', ' + DAYS[g.start.getDay()].slice(0, 3) + ' ' + MON[g.start.getMonth()] + ' ' + g.start.getDate() + '</option>'; }).join(''); }
    fillSel();
    document.getElementById('scPost').addEventListener('submit', function (e) {
      e.preventDefault(); var msg = document.getElementById('scMsg');
      if (document.getElementById('scCode').value !== '2018') { msg.textContent = 'That code did not work. The demo code is 2018.'; return; }
      var us = +document.getElementById('scUs').value, them = +document.getElementById('scThem').value;
      if (us === them) { msg.textContent = 'Basketball has no ties. Check the score.'; return; }
      try { var l = JSON.parse(localStorage.getItem('eh_games') || '[]').filter(function (p) { return p.id !== sel.value; }); l.push({ id: sel.value, us: us, them: them }); localStorage.setItem('eh_games', JSON.stringify(l)); } catch (er) { }
      cache = null; msg.textContent = 'Posted. Families see it now.'; paint(); drawBody(w); fillSel(); ['scUs', 'scThem', 'scCode'].forEach(function (id) { document.getElementById(id).value = ''; });
    });
  });
})();
