/* Scores and schedule. SAMPLE games built around the club's real fall 2026 teams, leagues and gyms.
   Dates are always relative to today (last weekend, this weekend, next weekend), so the demo never goes stale.
   The real site: a coach posts a final from his phone in about ten seconds. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var OPP = ['Harbor Hawks', 'North Shore Pride', 'Bayside Blaze', 'Riverhead Rush', 'Sound Shore Select', 'Metro Flight', 'Island Storm', 'Valley Heat', 'Gold Coast Knights', 'Bridge City Elite', 'East End Wave', 'Hudson Hoops'];
  var VENUES = [['Empire Gym', 'Huntington, NY', 'Empire Gym, 423 Park Ave, Huntington, NY 11743'], ['Basketball City', 'New York, NY', 'Basketball City, New York, NY'], ['House of Sports', 'Ardsley, NY', 'House of Sports, Ardsley, NY']];
  var TEAMS = [
    { t: '4th Grade Boyd', ev: 'Hoopdreams/Hoops101 Winter League', lo: 22, hi: 40 },
    { t: '5th Grade Serrano', ev: 'Hoopdreams/Hoops101 Winter League', lo: 25, hi: 44 },
    { t: '11U Sosa', ev: 'Hoopdreams/Hoops101 Winter League', lo: 20, hi: 38 },
    { t: '7th Grade Greene', ev: 'Zero Gravity Winter League', lo: 32, hi: 54 },
    { t: '8th Grade Altenord', ev: 'Zero Gravity Winter League', lo: 35, hi: 58 },
    { t: '16U Klein', ev: 'High school winter showcase', lo: 46, hi: 72 },
    { t: '16U Serrano', ev: 'High school winter showcase', lo: 44, hi: 70 }
  ];
  function rng(seed) { var h = 1779033703 ^ seed.length; for (var i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function satOf(k) { var t = midnight(new Date()), d = t.getDay(), s = new Date(t); s.setDate(t.getDate() + (d === 0 ? -1 : 6 - d) + 7 * k); return s; }
  function key(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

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
          var g = { id: tm.t + key(day), team: tm.t, ev: tm.ev, opp: OPP[(ti * 3 + k * 5 + dd * 7 + 40) % OPP.length], start: start, venue: v, court: 1 + Math.floor(r() * 4), us: us, them: Math.max(8, them) };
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
  function when(g) { var h = g.start.getHours(), m = g.start.getMinutes(); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' AM' : ' PM'); }
  function dayLabel(d) { return DAYS[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function map(v) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v[2]); }
  function record(team) { var w = 0, l = 0; games().forEach(function (g) { if (g.team === team && g.status === 'final') { if (g.us > g.them) w++; else l++; } }); return [w, l]; }
  function myTeam() { try { return localStorage.getItem('eh_myteam') || ''; } catch (e) { return ''; } }

  function card(g, opts) {
    opts = opts || {};
    var res = g.status === 'final' ? (g.us > g.them ? 'W' : 'L') : '';
    var head = g.status === 'final' ? '<span class="gm__st gm__st--' + res.toLowerCase() + '">Final</span>' : g.status === 'live' ? '<span class="gm__st gm__st--live">Live, ' + g.clock + '</span>' : '<span class="gm__st">' + when(g) + '</span>';
    return '<article class="gm gm--' + g.status + (res ? ' gm--' + res.toLowerCase() : '') + (g.team === myTeam() ? ' gm--mine' : '') + '" data-team="' + esc(g.team) + '">' +
      '<div class="gm__top">' + head + '<span class="gm__ev">' + esc(g.ev) + '</span></div>' +
      '<div class="gm__row gm__row--us"><a href="team.html?t=' + encodeURIComponent(g.team) + '"><i class="gm__logo"></i>' + esc(g.team) + '</a>' + (g.status !== 'up' ? '<b>' + g.us + '</b>' : '') + '</div>' +
      '<div class="gm__row"><span><i class="gm__dot">' + g.opp.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2) + '</i>' + esc(g.opp) + '</span>' + (g.status !== 'up' ? '<b>' + g.them + '</b>' : '') + '</div>' +
      '<div class="gm__foot"><span>' + (opts.noDay ? '' : DAYS[g.start.getDay()].slice(0, 3) + ' ' + MON[g.start.getMonth()] + ' ' + g.start.getDate() + ', ') + (g.status === 'up' ? '' : when(g) + ', ') + esc(g.venue[0]) + ', Court ' + g.court + '</span>' +
      (g.status === 'up' ? '<a href="' + map(g.venue) + '" target="_blank" rel="noopener">Directions</a><button type="button" data-gics="' + esc(g.id) + '">Add to calendar</button>' : '<a href="https://www.ballertv.com" target="_blank" rel="noopener">' + (g.status === 'live' ? 'Watch live' : 'Replay') + ' on BallerTV</a>') + '</div></article>';
  }
  window.EYA_GAMES = { games: games, card: card, record: record, myTeam: myTeam, when: when, dayLabel: dayLabel, map: map };

  /* ----- home: this weekend strip ----- */
  X.home.gameday = function () {
    var h = window.EYA_H, sat = satOf(0), sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    var wk = games().filter(function (g) { return midnight(g.start) >= sat && midnight(g.start) <= sun; });
    var live = wk.filter(function (g) { return g.status === 'live'; }), up = wk.filter(function (g) { return g.status === 'up'; }), fin = wk.filter(function (g) { return g.status === 'final'; });
    var show = live.concat(up).concat(fin.reverse()).slice(0, 3);
    return '<section class="sec sec--tight gday"><div class="wrap"><div class="gday__head"><div>' + h.kicker('Game day') + '<h2 class="h2">This <em>weekend</em></h2></div><div class="gday__sum"><b>' + wk.length + '</b><span>Empire games<br>' + MON[sat.getMonth()] + ' ' + sat.getDate() + ' and ' + sun.getDate() + '</span></div><a class="btn" href="scores.html">Scores and schedule ' + h.arrow() + '</a></div>' +
      '<div class="gmgrid gmgrid--swipe">' + show.map(function (g) { return card(g); }).join('') + '</div><p class="gday__note">Sample games for the demo. On the real site coaches post finals from their phone.</p></div></section>';
  };

  /* ----- scores page ----- */
  X.pages.scores = function () {
    var h = window.EYA_H, mine = myTeam();
    return '<section class="top sctop"><div class="top__court">' + h.COURT + '</div><div class="wrap" style="position:relative">' + h.kicker('Scores and schedule') + '<h1>Game <em>day</em></h1><p class="lede">Every Empire game in one place: times, courts, directions, live scores and finals. Pick your team and it comes first.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><p class="sc-sample">Sample games for the demo, built around Empire\'s real teams, leagues and gyms.</p>' +
      '<div class="sc-pick"><label for="scTeam">My team</label><select id="scTeam"><option value="">All Empire teams</option>' + TEAMS.map(function (t) { return '<option' + (t.t === mine ? ' selected' : '') + '>' + t.t + '</option>'; }).join('') + '</select><span class="sc-pick__hint">Saved on this phone</span></div>' +
      '<div id="scMine"></div>' +
      '<div class="chips chips--dark sc-tabs" id="scTabs" role="group"><button class="chip" type="button" data-w="0" aria-pressed="true">This weekend</button><button class="chip" type="button" data-w="1" aria-pressed="false">Next weekend</button><button class="chip" type="button" data-w="-1" aria-pressed="false">Last weekend</button><button class="chip" type="button" data-w="rec" aria-pressed="false">Records</button></div>' +
      '<div id="scBody"></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap two" style="gap:40px;align-items:start"><div>' + h.kicker('For coaches') + '<h2 class="h2">Post a final in <em>ten seconds</em></h2><p class="lede" style="margin-top:14px">Game ends, coach taps the game, types two numbers. Families see it right away, and it counts toward the team record and the trophy case.</p><p class="mute" style="font-size:15px">Today Empire\'s scores live on each tournament company\'s own site. This puts every team on one page.</p></div>' +
      '<form class="form" id="scPost"><div class="fld"><label for="scG">Game</label><select id="scG"></select></div><div class="f2"><div class="fld"><label for="scUs">Empire</label><input id="scUs" type="number" inputmode="numeric" min="0" max="150" required></div><div class="fld"><label for="scThem">Them</label><input id="scThem" type="number" inputmode="numeric" min="0" max="150" required></div></div><div class="fld"><label for="scCode">Coach code (demo: 2018)</label><input id="scCode" type="password" inputmode="numeric" autocomplete="off" required></div><div class="row"><button class="btn" type="submit">Post final</button></div><p class="form__note" id="scMsg">Sample: saves on this device only.</p></form></div></section>' +
      h.band('Want your games on one page?', 'Find your team', 'teams.html#teams');
  };

  function drawMine() {
    var box = document.getElementById('scMine'), t = myTeam(); if (!box) return;
    if (!t) { box.innerHTML = ''; return; }
    var all = games().filter(function (g) { return g.team === t; }), next = all.filter(function (g) { return g.status !== 'final'; })[0], last = all.filter(function (g) { return g.status === 'final'; }).slice(-1)[0], rec = record(t);
    box.innerHTML = '<div class="mine"><div class="mine__h"><span class="tcard__d">My team</span><h2>' + esc(t) + '</h2><span class="mine__rec">' + rec[0] + ' and ' + rec[1] + ' this winter</span></div>' +
      (next ? '<div class="mine__next"><span class="tcard__d">' + (next.status === 'live' ? 'Playing now' : 'Next game') + '</span><b>' + dayLabel(next.start) + ', ' + when(next) + '</b><span>vs ' + esc(next.opp) + ' &nbsp;/&nbsp; ' + esc(next.venue[0]) + ', Court ' + next.court + '</span><div class="row"><a class="btn btn--sm" href="' + map(next.venue) + '" target="_blank" rel="noopener">Directions</a><button class="btn btn--line btn--sm" type="button" data-gics="' + esc(next.id) + '">Add to calendar</button></div></div>' : '') +
      (last ? '<div class="mine__last"><span class="tcard__d">Last game</span><b>' + (last.us > last.them ? 'W ' : 'L ') + last.us + ' to ' + last.them + '</b><span>vs ' + esc(last.opp) + '</span></div>' : '') + '</div>';
  }
  function drawBody(w) {
    var body = document.getElementById('scBody'); if (!body) return;
    var mine = myTeam();
    if (w === 'rec') {
      body.innerHTML = '<div class="rec">' + TEAMS.map(function (t) { var r = record(t.t); return '<a class="rec__r' + (t.t === mine ? ' rec__r--mine' : '') + '" href="team.html?t=' + encodeURIComponent(t.t) + '"><b>' + t.t + '</b><span>' + esc(t.ev) + '</span><em>' + r[0] + '<i>W</i> ' + r[1] + '<i>L</i></em></a>'; }).join('') + '</div><p class="gday__note">Records from the sample games so far this winter.</p>';
      return;
    }
    var sat = satOf(+w), sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    body.innerHTML = [sat, sun].map(function (d) {
      var list = games().filter(function (g) { return key(g.start) === key(d); });
      list.sort(function (a, b) { return (b.team === mine) - (a.team === mine) || a.start - b.start; });
      return '<div class="scday"><h3>' + dayLabel(d) + ' <span>' + list.length + ' games</span></h3><div class="gmgrid">' + list.map(function (g) { return card(g, { noDay: 1 }); }).join('') + '</div></div>';
    }).join('');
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
    drawMine(); drawBody(w);
    document.getElementById('scTeam').addEventListener('change', function (e) { try { localStorage.setItem('eh_myteam', e.target.value); } catch (er) { } drawMine(); drawBody(w); });
    var tabs = document.getElementById('scTabs');
    tabs.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; tabs.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); w = b.getAttribute('data-w'); drawBody(w); });
    var sel = document.getElementById('scG');
    function fillSel() { var played = games().filter(function (g) { return g.status !== 'up'; }).reverse().slice(0, 14); sel.innerHTML = played.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.team) + ' vs ' + esc(g.opp) + ', ' + DAYS[g.start.getDay()].slice(0, 3) + ' ' + MON[g.start.getMonth()] + ' ' + g.start.getDate() + '</option>'; }).join(''); }
    fillSel();
    document.getElementById('scPost').addEventListener('submit', function (e) {
      e.preventDefault(); var msg = document.getElementById('scMsg');
      if (document.getElementById('scCode').value !== '2018') { msg.textContent = 'That code did not work. The demo code is 2018.'; return; }
      var us = +document.getElementById('scUs').value, them = +document.getElementById('scThem').value;
      if (us === them) { msg.textContent = 'Basketball has no ties. Check the score.'; return; }
      try { var l = JSON.parse(localStorage.getItem('eh_games') || '[]').filter(function (p) { return p.id !== sel.value; }); l.push({ id: sel.value, us: us, them: them }); localStorage.setItem('eh_games', JSON.stringify(l)); } catch (er) { }
      cache = null; msg.textContent = 'Posted. Families see it now. (Sample: saved on this device.)'; drawMine(); drawBody(w); fillSel();
    });
  });
})();
