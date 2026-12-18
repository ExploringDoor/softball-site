/* Fast Wizards Softball sample site. Every page is drawn here from js/data.js and js/rosters.js. */
(function () {
  'use strict';
  var D = window.FW, R = window.FW_ROSTERS, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var AGES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  var POS = { P: 'Pitcher', C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', OF: 'Outfield', LF: 'Left field', CF: 'Center field', RF: 'Right field', UTL: 'Utility', INF: 'Infield' };

  /* the shortlist keeps player ids only, on this device only */
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function shortlist() { return sget('fw_list') || []; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function team(id) { return R.teams.filter(function (t) { return t.id === id; })[0]; }
  function roster(id) { return R.players.filter(function (p) { return p.team === id; }).sort(function (a, b) { return a.name.split(' ').slice(-1)[0].localeCompare(b.name.split(' ').slice(-1)[0]); }); }
  function player(id) { return R.players.filter(function (p) { return p.id === id; })[0]; }
  function teamsAt(a) { return R.teams.filter(function (t) { return t.age === a; }); }
  function last(n) { return n.split(' ').slice(-1)[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function span(e) {
    var a = dt(e.start), b = dt(e.end);
    if (e.start === e.end) return DAY[a.getDay()] + ', ' + MONTH[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear();
    return MONTH[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTH[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear();
  }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function tierTag(t) { return t.tier ? '<span class="tag tag--' + t.tier.toLowerCase() + '">' + t.tier + '</span>' : ''; }
  function posLong(p) { return p.pos.map(function (x) { return POS[x] || x; }); }

  var SPK = 'M12 0C12.8 7.5 16.5 11.200 24 12 16.5 12.800 12.800 16.5 12 24 11.200 16.5 7.500 12.800 0 12 7.500 11.200 11.200 7.500 12 0Z';
  function spk() { return '<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="' + SPK + '"/></svg>'; }
  /* a few still sparkles, placed by hand like the ones around the logo */
  function sky(set) {
    var pts = set === 'hero' ? [[4, 12, 26], [11, 30, 12], [90, 10, 20], [95, 30, 11], [47, 6, 12], [6, 82, 14], [93, 84, 24], [84, 92, 11]] :
      set === 'night' ? [[5, 14, 18], [12, 34, 9], [92, 12, 22], [86, 30, 10], [96, 70, 14], [3, 78, 12], [60, 6, 9]] :
        [[88, 20, 22], [94, 50, 11], [80, 68, 13], [97, 82, 9]];
    return '<div class="sky" aria-hidden="true">' + pts.map(function (p) { return '<svg viewBox="0 0 24 24" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'px;height:' + p[2] + 'px"><path d="' + SPK + '"/></svg>'; }).join('') + '</div>';
  }
  function kick(t) { return '<p class="kick">' + spk() + '<span>' + t + '</span></p>'; }

  /* ---------- the sample team (js/sample.js) ----------
     One team is filled in with invented players and scores so the club can see a full page. Every piece of it is tagged
     "Sample data". Totals, averages, leaders and the record are added up here from the game lines, never typed in. */
  var S = window.FW_SAMPLE || null;
  if (S && team(S.team)) { team(S.team).sample = true; S.players.forEach(function (p) { p.team = S.team; p.sample = true; R.players.push(p); }); } else S = null;
  var BAT = ['ab', 'r', 'h', 'd', 't', 'hr', 'rbi', 'bb', 'so', 'sb'];
  function smp(t) { return '<span class="smp">' + (t || 'Sample data') + '</span>'; }
  /* one square of img/sample/headshots.jpg (4 across, 3 down). The jersey number sits underneath and shows if the file is missing. */
  function hs(p, cls) { return '<span class="hs' + (cls ? ' ' + cls : '') + '"><b aria-hidden="true">' + esc(p.num) + '</b><i role="img" aria-label="' + esc(p.name) + '" style="background-position:' + (p.cell % 4 * 100 / 3).toFixed(3) + '% ' + Math.floor(p.cell / 4) * 50 + '%"></i></span>'; }
  /* a 3:2 photo, shown whole. If the file is missing the picture is taken out and a club tile shows instead. */
  function shot(src, alt, label) { return '<figure class="shot"><span class="shot__no" aria-hidden="true"><img src="img/w-mark.webp" width="500" height="506" alt=""><b>' + label + '</b></span><img class="shot__img" src="' + src + '" width="1200" height="800" alt="' + esc(alt) + '"></figure>'; }
  function batTot(id) { var o = { g: 0 }; BAT.forEach(function (k) { o[k] = 0; }); S.games.forEach(function (g) { var b = g.bat[id]; if (!b) return; o.g++; BAT.forEach(function (k, i) { o[k] += b[i]; }); }); return o; }
  function pitTot(id) { var o = { g: 0, gs: 0, w: 0, l: 0, outs: 0, h: 0, r: 0, er: 0, bb: 0, so: 0 }; S.games.forEach(function (g) { var b = g.pit[id]; if (!b) return; o.g++; o.outs += b[0]; o.h += b[1]; o.r += b[2]; o.er += b[3]; o.bb += b[4]; o.so += b[5]; if (b[6] === 'W') o.w++; if (b[6] === 'L') o.l++; o.gs += b[7]; }); return o; }
  function f3(n, d) { return d ? (n / d).toFixed(3).replace(/^0/, '') : '.000'; }
  function avg(b) { return f3(b.h, b.ab); }
  function obp(b) { return f3(b.h + b.bb, b.ab + b.bb); }
  function slg(b) { return f3(b.h + b.d + 2 * b.t + 3 * b.hr, b.ab); }
  function ip(outs) { return Math.floor(outs / 3) + '.' + outs % 3; }
  function era(p) { return p.outs ? (p.er * 21 / p.outs).toFixed(2) : '0.00'; }
  function whip(p) { return p.outs ? ((p.h + p.bb) * 3 / p.outs).toFixed(2) : '0.00'; }
  function recText() { var w = 0, l = 0, t = 0; S.games.forEach(function (g) { if (g.res === 'W') w++; else if (g.res === 'L') l++; else t++; }); return w + '-' + l + (t ? '-' + t : ''); }
  function gday(s) { var d = dt(s); return DAY[d.getDay()].slice(0, 3) + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function gscore(g) { return g.res + ' ' + g.us + '-' + g.them + (g.inn !== 7 ? ' (' + g.inn + ' inn.)' : ''); }
  function sEvent(id) { return S.events.filter(function (e) { return e.id === id; })[0]; }
  function tbl(head, rows, foot, cls) {
    return '<div class="tw" tabindex="0" role="region" aria-label="Table, scrolls sideways on a small screen"><table class="st' + (cls ? ' ' + cls : '') + '"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>' +
      (foot ? '<tfoot><tr>' + foot.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr></tfoot>' : '') + '</table></div>';
  }
  function batRow(b) { return [b.g, b.ab, b.r, b.h, b.d, b.t, b.hr, b.rbi, b.bb, b.so, b.sb, avg(b), obp(b), slg(b)]; }
  function pitRow(x) { return [x.g, x.gs, x.w, x.l, ip(x.outs), x.h, x.r, x.er, x.bb, x.so, era(x), whip(x)]; }
  var BATH = ['G', 'AB', 'R', 'H', '2B', '3B', 'HR', 'RBI', 'BB', 'SO', 'SB', 'AVG', 'OBP', 'SLG'], PITH = ['G', 'GS', 'W', 'L', 'IP', 'H', 'R', 'ER', 'BB', 'SO', 'ERA', 'WHIP'];
  function plink(p) { return '<a href="player.html?id=' + p.id + '">' + esc(p.name) + '</a>'; }
  function sampleCard() {
    if (!S) return '';
    var t = team(S.team);
    return '<a class="sc" href="team.html?id=' + t.id + '">' + shot(S.photos.team, 'Sample team photo', 'Team photo') + '<span class="sc__txt">' + smp() + '<b>See a full team page</b><span>' + esc(t.name) + ' is filled in with sample players, photos, stats and a fall schedule, so you can see what any team page looks like once a season is under way.</span><em>Open the sample team</em></span></a>';
  }

  function sampleTeam(t) {
    var ros = roster(t.id).sort(function (a, b) { return +a.num - +b.num; });
    var bats = ros.map(function (p) { return { p: p, s: batTot(p.id) }; });
    var pits = ros.filter(function (p) { return p.pos.indexOf('P') > -1; }).map(function (p) { return { p: p, s: pitTot(p.id) }; });
    var MINAB = 40;
    function top(list, val, okf) { return list.filter(okf || function () { return true; }).slice().sort(function (a, b) { return val(b.s) - val(a.s); })[0]; }
    function ld(k, o, show) { return '<a class="ld" href="player.html?id=' + o.p.id + '">' + hs(o.p) + '<span class="ld__k">' + k + '</span><b>' + show + '</b><span class="ld__who">' + esc(o.p.name) + '</span></a>'; }
    var q40 = function (o) { return o.s.ab >= MINAB; };
    var leaders = ld('Average', top(bats, function (s) { return s.h / s.ab; }, q40), avg(top(bats, function (s) { return s.h / s.ab; }, q40).s)) +
      ld('Hits', top(bats, function (s) { return s.h; }), top(bats, function (s) { return s.h; }).s.h) +
      ld('RBI', top(bats, function (s) { return s.rbi; }), top(bats, function (s) { return s.rbi; }).s.rbi) +
      ld('Home runs', top(bats, function (s) { return s.hr; }), top(bats, function (s) { return s.hr; }).s.hr) +
      ld('Stolen bases', top(bats, function (s) { return s.sb; }), top(bats, function (s) { return s.sb; }).s.sb) +
      ld('Wins', top(pits, function (s) { return s.w; }), top(pits, function (s) { return s.w; }).s.w) +
      ld('ERA', top(pits, function (s) { return -s.er / s.outs; }), era(top(pits, function (s) { return -s.er / s.outs; }).s)) +
      ld('Strikeouts', top(pits, function (s) { return s.so; }), top(pits, function (s) { return s.so; }).s.so);
    var lastG = S.games[S.games.length - 1], lastE = sEvent(lastG.ev), nx = S.upcoming[0];
    var rf = 0, ra = 0; S.games.forEach(function (g) { rf += g.us; ra += g.them; });
    var tot = { g: S.games.length }; BAT.forEach(function (k) { tot[k] = 0; }); bats.forEach(function (o) { BAT.forEach(function (k) { tot[k] += o.s[k]; }); });
    var ptot = { g: S.games.length, gs: 0, w: 0, l: 0, outs: 0, h: 0, r: 0, er: 0, bb: 0, so: 0 }; pits.forEach(function (o) { ['gs', 'w', 'l', 'outs', 'h', 'r', 'er', 'bb', 'so'].forEach(function (k) { ptot[k] += o.s[k]; }); });
    var coach = '<div class="coach">' + (t.coachPhoto ? '<img src="' + t.coachPhoto + '" width="560" height="560" alt="' + esc(t.coach) + '">' : '<div class="coach__mono" aria-hidden="true">' + initials(t.coach) + '</div>') + '<div><span>Head coach</span><b>' + esc(t.coach) + '</b></div></div>';
    var results = S.events.slice().reverse().map(function (e) {
      var gs = S.games.filter(function (g) { return g.ev === e.id; }), w = 0, l = 0, ti = 0;
      gs.forEach(function (g) { if (g.res === 'W') w++; else if (g.res === 'L') l++; else ti++; });
      return '<div class="evh"><h3>' + esc(e.name) + '</h3><span>' + span(e) + '. ' + esc(e.finish) + ', ' + w + '-' + l + (ti ? '-' + ti : '') + '.</span></div>' +
        tbl(['Day', 'Round', 'Opponent', 'Result', 'Decision'], gs.map(function (g) {
          var dec = Object.keys(g.pit).filter(function (id) { return g.pit[id][6]; })[0];
          return [gday(g.date) + ', ' + g.time, g.round, 'vs ' + esc(g.opp), '<b class="res res--' + g.res.toLowerCase() + '">' + gscore(g) + '</b>', dec ? g.pit[dec][6] + ': ' + esc(last(player(dec).name)) : 'No decision'];
        }), null, 'st--txt');
    }).join('');
    return '<section class="ph">' + sky() + '<div class="wrap ph__in th"><span class="th__age">' + t.age + '<small>U</small></span><div>' + kick('<a href="teams.html#age' + t.age + '">Teams</a>&nbsp; ' + t.age + 'U, ' + C.season) + '<h1>' + esc(t.name) + '</h1><p class="ph__sub">Head coach ' + esc(t.coach) + '.</p></div></div></section>' +
      '<div class="snote"><div class="wrap">' + smp() + '<p>' + esc(S.line) + '</p></div></div>' +
      '<section class="sec"><div class="wrap two two--side"><div>' + shot(S.photos.team, 'Sample team photo of a 16U softball team', 'Team photo') +
      '<div class="kp kp--3"><div><span>Record</span><b>' + recText() + '</b><em>Fall 2026, ' + S.games.length + ' games. ' + rf + ' runs scored, ' + ra + ' allowed.</em></div>' +
      '<div><span>Last result</span><b>' + lastG.res + ' ' + lastG.us + '-' + lastG.them + '</b><em>' + esc(lastG.round) + ', ' + esc(lastE.name) + ', vs ' + esc(lastG.opp) + ', ' + gday(lastG.date) + '.</em></div>' +
      '<div><span>Next game</span><b>' + gday(nx.start) + '</b><em>' + nx.first.time + ' vs ' + esc(nx.first.opp) + ', ' + esc(nx.name) + ', ' + dt(nx.start).getFullYear() + '.</em></div></div></div>' +
      '<div class="side">' + coach + '<div class="card"><p style="margin:0 0 10px">' + smp('Sample coach note') + '</p><p style="margin:0">' + esc(S.note) + '</p><p class="fine" style="margin:12px 0 0">Written for this sample, not by Coach ' + esc(last(t.coach)) + '. On the real site the head coach types a note here after each weekend.</p></div></div></div></section>' +

      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('Fall 2026') + '<h2>Team leaders</h2></div>' + smp() + '</div><div class="lds">' + leaders + '</div>' +
      '<p class="fine" style="margin-top:14px">Average needs at least ' + MINAB + ' at bats. Leaders update on their own when a score is entered.</p></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick(C.season) + '<h2>Roster</h2></div><a class="more" href="players.html?team=' + t.id + '">Open on the recruiting board</a></div>' +
      '<p style="margin:-8px 0 14px">' + smp() + '</p>' +
      tbl(['', 'No.', 'Player', 'Positions', 'Class', 'Bats / Throws', 'Height'], ros.map(function (p) { return [hs(p, 'hs--sm'), '<b class="st__n">' + esc(p.num) + '</b>', plink(p), p.pos.join(', '), p.grad, p.bats + ' / ' + p.throws, esc(p.ht)]; }), null, 'st--txt st--ros') +
      '<p class="fine" style="margin-top:14px">Tap a name for her player page.</p></div></section>' +

      '<section class="sec sec--fog"><div class="wrap two two--side"><div><div class="sh"><div>' + kick('Fall 2026') + '<h2>Results</h2></div>' + smp() + '</div>' + results + '</div>' +
      '<div class="side"><div class="sh" style="margin-bottom:8px"><div>' + kick('Winter and spring 2027') + '<h2>Coming up</h2></div></div>' +
      S.upcoming.map(function (e) { var a = dt(e.start), b = dt(e.end); return '<div class="ev ev--t"><span class="ev__d"><b>' + a.getDate() + ' to ' + b.getDate() + '</b><span>' + MON[a.getMonth()] + '</span></span><span class="ev__t"><b>' + esc(e.name) + '</b><span>' + esc(e.where) + '.' + (e.first ? ' First game ' + e.first.time + ' Saturday vs ' + esc(e.first.opp) + ', ' + esc(e.first.field) + '.' : ' Game times post the week of the event.') + '</span></span></div>'; }).join('') +
      '<p class="fine">' + smp() + ' Opponents and tournament names are invented.</p></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Fall 2026') + '<h2>Team stats</h2></div>' + smp() + '</div>' +
      '<h3>Hitting</h3>' + tbl(['Player'].concat(BATH), bats.map(function (o) { return [plink(o.p)].concat(batRow(o.s)); }), ['Team'].concat(batRow(tot))) +
      '<h3 style="margin-top:30px">Pitching</h3>' + tbl(['Player'].concat(PITH), pits.map(function (o) { return [plink(o.p)].concat(pitRow(o.s)); }), ['Team'].concat(pitRow(ptot))) +
      '<div class="strip3">' + S.photos.action.map(function (a, i) { return shot(a, ['Sample photo of a pitcher', 'Sample photo of a hitter', 'Sample photo of a fielder'][i], 'Game photo'); }).join('') + '</div><p class="fine" style="margin-top:10px">' + smp('Sample photos') + '</p></div></section>' +

      '<section class="sec sec--fog"><div class="wrap two two--even"><div class="card"><h3>Where this team trains</h3>' + D.world.sites.map(function (s) { return '<div class="cl"><b>' + esc(s.name) + '</b><span>' + esc(s.tag) + '</span><a href="' + s.map + '" target="_blank" rel="noopener">' + esc(s.address) + '</a></div>'; }).join('') + '</div>' +
      contactCard('Questions about this team', ['martin-drain', 'amy-smith']) + '</div></section>' + joinCta();
  }

  function sprayChart(p) {
    var pts = S.spray[p.id] || [], cx = 160, cy = 222, k = 0.9, n = [0, 0, 0, 0, 0];
    function xy(a, d) { var r = a * Math.PI / 180; return (cx + d * k * Math.sin(r)).toFixed(1) + ' ' + (cy - d * k * Math.cos(r)).toFixed(1); }
    var dots = pts.map(function (h) { n[h[0]]++; return '<circle class="sp' + h[0] + '" cx="' + xy(h[1], h[2]).replace(' ', '" cy="') + '" r="' + (h[0] === 4 ? 5 : 4.2) + '"/>'; }).join('');
    var names = ['', 'Singles', 'Doubles', 'Triples', 'Home runs'];
    return '<div class="spray"><svg viewBox="0 0 320 236" role="img" aria-label="Spray chart of ' + pts.length + ' hits: ' + [1, 2, 3, 4].map(function (i) { return n[i] + ' ' + names[i].toLowerCase(); }).join(', ') + '">' +
      '<path class="sp__grass" d="M' + cx + ' ' + cy + ' L' + xy(-45, 200) + ' A180 180 0 0 1 ' + xy(45, 200) + ' Z"/>' +
      '<path class="sp__dirt" d="M' + cx + ' ' + cy + ' L' + xy(-45, 92) + ' A82.800 82.800 0 0 1 ' + xy(45, 92) + ' Z"/>' +
      '<path class="sp__line" d="M' + cx + ' ' + cy + ' L' + xy(-45, 60) + ' L' + xy(0, 84.85) + ' L' + xy(45, 60) + ' Z"/>' + dots + '</svg>' +
      '<ul class="key">' + [1, 2, 3, 4].map(function (i) { return '<li><i class="k' + i + '"></i>' + names[i] + ' <b>' + n[i] + '</b></li>'; }).join('') + '</ul></div>';
  }

  function samplePlayer(p, t) {
    var first = p.name.split(' ')[0], b = batTot(p.id), isP = p.pos.indexOf('P') > -1, x = isP ? pitTot(p.id) : null, M = p.meas;
    var mine = S.games.filter(function (g) { return g.bat[p.id]; }).slice(-6).reverse();
    var apps = isP ? S.games.filter(function (g) { return g.pit[p.id]; }).slice(-5).reverse() : [];
    var singles = b.h - b.d - b.t - b.hr;
    var reach = [['Singles', singles, 'k1'], ['Doubles', b.d, 'k2'], ['Triples', b.t, 'k3'], ['Home runs', b.hr, 'k4'], ['Walks', b.bb, 'k5']];
    var meas = [['Home to first', M.h2f + ' seconds'], ['Overhand throw velocity', M.ovr + ' mph'], ['Exit velocity', M.ev + ' mph']];
    if (M.pop) meas.unshift(['Pop time', M.pop + ' seconds']);
    var mates = roster(t.id).filter(function (o) { return o.id !== p.id; });
    var pics = isP ? [0, 1, 2] : p.pos[0] === 'C' || /B|SS/.test(p.pos[0]) ? [2, 1, 0] : [1, 2, 0];
    var alts = ['Sample photo of a pitcher', 'Sample photo of a hitter', 'Sample photo of a fielder'];
    return '<section class="pp pp--s">' + sky() + '<div class="wrap pp__in">' + hs(p, 'hs--xl') +
      '<div>' + kick('<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>') + '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pp__meta"><span>#' + esc(p.num) + '</span><span>Class of ' + p.grad + '</span>' + posLong(p).map(function (v) { return '<span class="lt">' + v + '</span>'; }).join('') + '<span class="lt">Bats ' + p.bats + ', throws ' + p.throws + '</span><span class="lt">' + esc(p.ht) + '</span></div></div></div></section>' +
      '<div class="snote"><div class="wrap">' + smp() + '<p>' + esc(first) + ' is an invented player. Her name, photo, stats and measurables are sample data, here to show what a full player page looks like.</p></div></div>' +
      '<section class="sec"><div class="wrap two two--side"><div>' +
      '<div class="sh"><div>' + kick('About ' + esc(first)) + '<h2>Player profile</h2></div></div><p class="lead">' + esc(p.bio) + '</p>' +

      '<div class="sh" style="margin-top:44px"><div>' + kick('Fall 2026, ' + recText() + ' team') + '<h2>Season at the plate</h2></div>' + smp() + '</div>' +
      '<div class="kp"><div><span>Average</span><b>' + avg(b) + '</b></div><div><span>On base</span><b>' + obp(b) + '</b></div><div><span>Hits</span><b>' + b.h + '</b></div><div><span>RBI</span><b>' + b.rbi + '</b></div></div>' +
      tbl(BATH, [batRow(b)]) +
      '<h3 style="margin-top:28px">How she gets on base</h3><div class="rb" aria-hidden="true">' + reach.map(function (r) { return r[1] ? '<i class="' + r[2] + '" style="flex-grow:' + r[1] + '"></i>' : ''; }).join('') + '</div>' +
      '<ul class="key">' + reach.map(function (r) { return '<li><i class="' + r[2] + '"></i>' + r[0] + ' <b>' + r[1] + '</b></li>'; }).join('') + '</ul>' +

      (isP ? '<div class="sh" style="margin-top:44px"><div>' + kick('Fall 2026') + '<h2>Season in the circle</h2></div>' + smp() + '</div>' +
        '<div class="kp"><div><span>Record</span><b>' + x.w + '-' + x.l + '</b></div><div><span>ERA</span><b>' + era(x) + '</b></div><div><span>Strikeouts</span><b>' + x.so + '</b></div><div><span>Innings</span><b>' + ip(x.outs) + '</b></div></div>' +
        tbl(PITH, [pitRow(x)]) : '') +

      '<div class="sh" style="margin-top:44px"><div>' + kick('Where her hits went') + '<h2>Spray chart</h2></div>' + smp() + '</div>' + sprayChart(p) +

      '<div class="sh" style="margin-top:44px"><div>' + kick('Most recent first') + '<h2>Game log</h2></div>' + smp() + '</div>' +
      tbl(['Day', 'Opponent', 'Result', 'AB', 'R', 'H', '2B', '3B', 'HR', 'RBI', 'BB', 'SO', 'SB'], mine.map(function (g) { var l = g.bat[p.id]; return [gday(g.date), 'vs ' + esc(g.opp), gscore(g)].concat(l); }), null, 'st--log') +
      (isP ? '<h3 style="margin-top:28px">Pitching, last ' + apps.length + ' outings</h3>' + tbl(['Day', 'Opponent', 'Result', 'Dec', 'IP', 'H', 'R', 'ER', 'BB', 'SO'], apps.map(function (g) { var l = g.pit[p.id]; return [gday(g.date), 'vs ' + esc(g.opp), gscore(g), l[6] || '', ip(l[0]), l[1], l[2], l[3], l[4], l[5]]; }), null, 'st--log') : '') +

      '<div class="sh" style="margin-top:44px"><div>' + kick('For college coaches') + '<h2>Recruiting</h2></div>' + smp() + '</div>' +
      '<div class="card"><h3>Measurables</h3><dl class="meas meas--on">' + meas.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
      (M.pitches ? '<h3 style="margin-top:22px">Pitches</h3><dl class="meas meas--on">' + M.pitches.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + m[1] + ' mph</dd></div>'; }).join('') + '</dl>' : '') +
      '<h3 style="margin-top:22px">School</h3><dl class="meas"><div><dt>GPA</dt><dd>Added by the family</dd></div><div><dt>Test scores</dt><dd>Added by the family</dd></div><div><dt>Skills video</dt><dd>Link added by the family</dd></div></dl>' +
      '<p class="fine" style="margin:14px 0 0">On the real site a coach enters the measurables after a testing day at Wizards World, and the family chooses what school information to show.</p></div>' +

      '<div class="sh" style="margin-top:44px"><div>' + kick('Fall 2026') + '<h2>Photos</h2></div>' + smp('Sample photos') + '</div>' +
      '<div class="strip3">' + pics.map(function (i) { return shot(S.photos.action[i], alts[i], 'Game photo'); }).join('') + '</div></div>' +

      '<div class="side"><div class="card"><h3>At a glance</h3>' + facts([['Number', p.num], ['Grad year', String(p.grad)], ['Positions', posLong(p).join(', ')], ['Bats / Throws', p.bats + ' / ' + p.throws], ['Height', p.ht], ['Team', t.name + ', ' + t.age + 'U'], ['Head coach', t.coach]]) + '</div>' +
      '<div class="acts"><button class="btn" type="button" data-save="' + p.id + '"></button><button class="btn btn--line" type="button" id="copyBtn">Copy link to this page</button><button class="btn btn--line" type="button" id="printBtn">Print</button></div>' +
      contactCard('Ask the club about a player', ['lizzie-smith', 'martin-drain'], true) + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('Teammates') + '<h2>More from ' + esc(t.name) + '</h2></div><a class="more" href="team.html?id=' + t.id + '">Team page</a></div><p style="margin:-8px 0 14px">' + smp() + '</p><div class="bgrid">' + mates.map(playerCard).join('') + '</div></div></section>';
  }

  /* ---------- frame ---------- */
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['tournaments.html', 'Tournaments'], ['leagues.html', 'Leagues'], ['facility.html', 'Wizards World'], ['about.html', 'About'], ['schedule.html', 'Calendar'], ['contact.html', 'Contact']];
  var MORE = [['tryouts.html', 'Tryouts'], ['camp.html', 'College Prospect Camp'], ['faq.html', 'Parent questions']];
  var CUR = { home: 'index.html', teams: 'teams.html', team: 'teams.html', players: 'players.html', player: 'players.html', tournaments: 'tournaments.html', leagues: 'leagues.html', facility: 'facility.html', about: 'about.html', schedule: 'schedule.html', contact: 'contact.html', tryouts: 'tryouts.html', register: 'tryouts.html', camp: 'camp.html', faq: 'faq.html' };
  function navLinks(list) { return list.map(function (n) { return '<a href="' + n[0] + '"' + (CUR[page] === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join(''); }
  function header() {
    return '<header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html" aria-label="Fast Wizards Softball, home"><img src="img/logo-color.webp" width="900" height="503" alt="Fast Wizards Softball"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + navLinks(NAV) + '</nav>' +
      '<a class="btn hd__cta" href="tryouts.html">Join the Wizards</a>' +
      '<button class="hd__menu" id="menuBtn" type="button" aria-expanded="false" aria-controls="sheet"><i></i>Menu</button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo-white.webp" width="1000" height="505" alt="Fast Wizards Softball"><button class="sheet__x" id="menuX" type="button">Close</button></div>' +
      '<nav aria-label="Menu">' + navLinks([['index.html', 'Home']].concat(NAV, MORE)) + '</nav><a class="btn" href="register.html">Player interest form</a></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="ft__in"><a class="ft__logo" href="index.html"><img src="img/logo-white.webp" width="1000" height="505" alt="Fast Wizards Softball" loading="lazy"></a>' +
      '<div class="ft__cols"><div><b>Club</b><a href="teams.html">Teams</a><a href="players.html">Recruiting</a><a href="tryouts.html">Tryouts</a><a href="about.html">About</a></div>' +
      '<div><b>Play</b><a href="tournaments.html">Tournaments</a><a href="leagues.html">Leagues</a><a href="camp.html">Prospect Camp</a><a href="schedule.html">Calendar</a></div>' +
      '<div><b>Wizards World</b><a href="' + C.map + '" target="_blank" rel="noopener">' + esc(C.address) + '</a><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="faq.html">Parent questions</a></div></div></div>' +
      '<div class="ft__base">' + esc(C.legal) + ' Sample site built to show the club what its website could be. Not the club\'s official site.</div></footer>';
  }
  function pageHead(k, title, sub) {
    return '<section class="ph">' + sky() + '<div class="wrap ph__in">' + kick(k) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function joinCta() {
    return '<section class="cta">' + sky() + '<div class="wrap cta__in"><div><h2>Want to wear the W?</h2><p>Tell us about your player and the age group she plays. The club gets back to you with tryout and team information.</p></div>' +
      '<div class="row"><a class="btn" href="register.html">Player interest form</a><a class="btn btn--line" href="tryouts.html">How tryouts work</a></div></div></section>';
  }
  function person(s, dark) {
    return '<div class="cl"><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span><a href="' + tel(s.phone) + '">' + s.phone + '</a><a href="mailto:' + s.email + '">' + s.email + '</a></div>';
  }
  function contactCard(title, ids, ink) {
    var ppl = D.staff.filter(function (s) { return ids.indexOf(s.id) > -1; });
    return '<div class="card' + (ink ? ' card--ink' : '') + '"><h3>' + title + '</h3>' + ppl.map(person).join('') + '</div>';
  }

  /* ---------- shared pieces ---------- */
  function teamCard(t) {
    var n = roster(t.id).length;
    return '<a class="tc' + (t.tier ? ' tc--' + t.tier.toLowerCase() : '') + '" href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b>' + tierTag(t) +
      '<span class="tc__coach">Head coach ' + esc(t.coach) + '</span><span class="tc__n">' + (n ? n + ' player pages' + (t.sample ? ', sample data' : '') : 'Team page') + '</span></a>';
  }
  function star(p) {
    var on = shortlist().indexOf(p.id) > -1;
    return '<button class="star' + (on ? ' on' : '') + '" type="button" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + esc(p.name) + (on ? ' from' : ' to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/></svg></button>';
  }
  function playerCard(p) {
    return '<div class="starwrap"><a class="pc' + (p.sample ? ' pc--s' : '') + '" href="player.html?id=' + p.id + '">' + (p.sample ? hs(p) : '<span class="pc__n">' + esc(p.num) + '</span>') + '<b>' + esc(p.name) + '</b><span>' + (p.sample ? '#' + esc(p.num) + ', ' : '') + 'Class of ' + p.grad + ', ' + p.pos.join(', ') + '</span></a>' + star(p) + '</div>';
  }
  function field(id, label, type, req, extra) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function facts(list) { return '<dl class="facts">' + list.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>'; }
  function tick() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + SPK + '"/></svg>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var elite = R.teams.filter(function (t) { return roster(t.id).length && !t.sample; });
    return '<section class="hero">' + sky('hero') + '<div class="wrap hero__in"><img class="hero__logo" src="img/logo-white.webp" width="1000" height="505" alt="Fast Wizards">' +
      '<div class="hero__txt">' + kick('Holland, Ohio. Since 2007') + '<h1>Home of Wizards World</h1>' +
      '<p class="hero__sub">' + R.teams.length + ' girls fastpitch teams from 8U through 17U, a 12,000 square foot training center of our own, and a place for every player who wants to get better.</p>' +
      '<div class="row"><a class="btn" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Join the Wizards</a></div></div></div></section>' +
      '<div class="strip"><div class="strip__in"><a href="teams.html"><b>' + R.teams.length + ' teams</b><span>8U through 17U</span></a><a href="about.html"><b>2007</b><span>Founded by Martin Drain</span></a><a href="facility.html"><b>12,000 sq. ft.</b><span>Wizards World, indoors</span></a><a href="tournaments.html"><b>3 tournaments</b><span>Hosted in summer 2027</span></a></div></div>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick(C.season + ' season') + '<h2>Find your team</h2></div><a class="more" href="teams.html">All ' + R.teams.length + ' teams</a></div>' +
      '<div class="ages">' + AGES.map(function (a) { var n = teamsAt(a).length; return '<a href="teams.html#age' + a + '"><b>' + a + '<small>U</small></b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div>' +
      '<p class="fine" style="margin-top:16px">Every team has its own page with its head coach, where it trains and its roster as soon as the coach posts it.</p>' + sampleCard() + '</div></section>' +

      '<section class="sec night">' + sky('night') + '<div class="wrap two"><div>' + kick('For college coaches') + '<h2>Every Elite Wizard, one page each</h2>' +
      '<p class="lead">Open a team, see the roster, tap a player. Each one has a page with her number, grad year and positions, a place for her video and measurables, and one call that reaches her coach.</p>' +
      '<div class="row"><a class="btn btn--blue" href="players.html">Open the recruiting board</a><a class="btn btn--white" href="camp.html">College Prospect Camp</a></div></div>' +
      '<div class="tcg" style="grid-template-columns:1fr">' + elite.map(teamCard).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap two"><div>' + kick('Our story') + '<h2>Elite and Gold teams, and room to grow for everyone else</h2><p class="lead">' + esc(D.story) + '</p><a class="more" href="about.html">Meet the staff and the board</a></div>' +
      '<div class="board" style="grid-template-columns:repeat(3,1fr);align-self:center">' + D.staff.map(function (s) { return '<a class="bd" href="about.html#' + s.id + '" style="text-decoration:none"><img src="' + s.photo + '" width="560" height="560" alt="' + esc(s.name) + '" loading="lazy"><b>' + esc(s.name) + '</b></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('Train year round') + '<h2>Wizards World</h2></div><a class="more" href="facility.html">See the facility</a></div>' +
      '<div class="fgrid"><a href="facility.html"><img src="img/facility/infield.webp" width="814" height="426" alt="The turf infield at Wizards World" loading="lazy"></a>' +
      '<div><p class="lead">' + esc(D.world.lead) + '</p><p>' + esc(D.world.more) + '</p><a class="btn btn--line" href="' + C.map + '" target="_blank" rel="noopener">Directions to 1045 S. McCord Rd.</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Summer 2027') + '<h2>Wizards tournaments</h2></div><a class="more" href="tournaments.html">Fees and formats</a></div>' +
      '<div class="t3">' + D.tournaments.map(function (t) { return '<a href="tournaments.html#' + t.id + '"><img src="' + t.logo + '" width="700" height="700" alt="' + esc(t.name) + ' tournament logo" loading="lazy"><b>' + esc(t.name) + '</b><span>' + span(t) + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec sec--fog"><div class="wrap two two--even"><div>' + kick('Spring') + '<h3>' + esc(D.leagues.spring.name) + '</h3><p>' + esc(D.leagues.spring.line) + ' League meeting Sunday, March 7, 2027.</p><a class="more" href="leagues.html#spring">Spring league details</a></div>' +
      '<div>' + kick('Fall') + '<h3>' + esc(D.leagues.fall.name) + '</h3><p>' + esc(D.leagues.fall.line) + '</p><a class="more" href="leagues.html#fall">Fall ball details</a></div></div></section>' +
      joinCta();
  };

  P.teams = function () {
    return pageHead(C.season + ' season', 'Our teams', R.teams.length + ' teams from 8U through 17U. Pick a team for its head coach, where it trains and its roster.') +
      '<section class="sec" style="padding-top:0"><div class="wrap">' + sampleCard() + '<nav class="jump" aria-label="Jump to an age group">' + AGES.map(function (a) { return '<a href="#age' + a + '">' + a + 'U</a>'; }).join('') + '</nav>' +
      AGES.map(function (a) { var ts = teamsAt(a); return '<div class="lane" id="age' + a + '"><div class="lane__age">' + a + '<small>U</small><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tcg">' + ts.map(teamCard).join('') + '</div></div>'; }).join('') +
      '<p class="fine" style="margin-top:20px">Elite and Gold are the club\'s own names for its top programs. Every other Wizards team works on developing players toward their own softball goals.</p></div></section>' + joinCta();
  };

  P.team = function () {
    var t = team(q.get('id')) || R.teams[0], ros = roster(t.id);
    document.title = t.name + ' | Fast Wizards Softball';
    if (t.sample) return sampleTeam(t);
    var coach = '<div class="coach">' + (t.coachPhoto ? '<img src="' + t.coachPhoto + '" width="560" height="560" alt="' + esc(t.coach) + '">' : '<div class="coach__mono" aria-hidden="true">' + initials(t.coach) + '</div>') +
      '<div><span>Head coach</span><b>' + esc(t.coach) + '</b>' + (t.coachNote ? '<em>' + esc(t.coachNote) + '</em>' : '') + '</div></div>';
    var rosterHtml = ros.length ?
      '<div class="lineup"><div class="lineup__hd"><span>No.</span><span>Player</span></div>' + ros.map(function (p) { return '<a class="pl" href="player.html?id=' + p.id + '"><span class="pl__n">' + esc(p.num) + '</span><span class="pl__who"><b>' + esc(p.name) + '</b><span>Class of ' + p.grad + ', ' + p.pos.join(', ') + '</span></span><span class="pl__go">Player page</span></a>'; }).join('') + '</div>' +
      '<p class="fine" style="margin-top:14px">Roster from ' + esc(R.rosterSource) + ', where the team is listed as "' + esc(t.listedAs) + '". The coach can update it here in a minute.</p>' :
      '<div class="empty"><img src="img/w-mark.webp" width="500" height="506" alt="" loading="lazy"><div><b>Roster posts here</b><span>The club has not posted the ' + C.season + ' ' + esc(t.name) + ' roster yet. When Coach ' + esc(last(t.coach)) + ' adds the players, each one shows here with her number, grad year and position' + (t.age >= 14 ? ', and gets a page a college coach can open.' : '.') + '</span></div></div>';
    var others = teamsAt(t.age).filter(function (o) { return o.id !== t.id; });
    return '<section class="ph">' + sky() + '<div class="wrap ph__in th"><span class="th__age">' + t.age + '<small>U</small></span><div>' + kick('<a href="teams.html#age' + t.age + '">Teams</a>&nbsp; ' + t.age + 'U, ' + C.season) + '<h1>' + esc(t.name) + '</h1>' + (t.tier ? '<p class="ph__sub">' + (t.tier === 'Elite' ? 'An Elite program team.' : 'A Gold program team.') + ' Head coach ' + esc(t.coach) + '.</p>' : '<p class="ph__sub">Head coach ' + esc(t.coach) + '.</p>') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two two--side"><div><div class="sh"><div>' + kick(C.season) + '<h2>Roster</h2></div>' + (ros.length ? '<a class="more" href="players.html?team=' + t.id + '">Open on the recruiting board</a>' : '') + '</div>' + rosterHtml + '</div>' +
      '<div class="side">' + coach +
      '<div class="card"><h3>Where this team trains</h3>' + D.world.sites.map(function (s) { return '<div class="cl"><b>' + esc(s.name) + '</b><span>' + esc(s.tag) + '</span><a href="' + s.map + '" target="_blank" rel="noopener">' + esc(s.address) + '</a></div>'; }).join('') + '<p class="fine" style="margin:12px 0 0">The club keeps a practice calendar for each site. This team\'s practice times and tournament schedule post here.</p></div>' +
      contactCard('Questions about this team', ['martin-drain', 'amy-smith']) + '</div></div></section>' +
      (others.length ? '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('Same age group') + '<h2>Other ' + t.age + 'U Wizards</h2></div><a class="more" href="teams.html">All teams</a></div><div class="tcg">' + others.map(teamCard).join('') + '</div></div></section>' : '') +
      joinCta();
  };

  P.players = function () {
    var ts = R.teams.filter(function (t) { return roster(t.id).length; });
    var grads = R.players.map(function (p) { return p.grad; }).filter(function (g, i, a) { return a.indexOf(g) === i; }).sort();
    var poss = Object.keys(POS).filter(function (k) { return R.players.some(function (p) { return p.pos.indexOf(k) > -1; }); });
    return pageHead('For college coaches', 'Recruiting board', 'Every posted Wizard on an Elite team' + (S ? ', plus one sample team that shows a full player page' : '') + '. Tap a player for a page you can save and share.') +
      '<section class="sec"><div class="wrap"><div class="flt"><div class="fld"><label for="fq">Search a name</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All posted teams</option>' + ts.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + (t.sample ? ' (sample)' : '') + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fg">Grad year</label><select id="fg"><option value="">Any</option>' + grads.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fp">Position</label><select id="fp"><option value="">Any</option>' + poss.map(function (k) { return '<option value="' + k + '">' + POS[k] + '</option>'; }).join('') + '</select></div>' +
      '<label class="chk"><input type="checkbox" id="fs"> My list only</label></div>' +
      '<p class="fine" id="count" aria-live="polite"></p><div id="board"></div>' +
      '<p class="fine" style="margin-top:22px">The board shows only what the club has published for each player: number, name, grad year and positions, from ' + esc(R.rosterSource) + '. ' + (S ? 'The ' + esc(team(S.team).name) + ' players are invented sample data. ' : '') + 'The star saves a player to a list kept on your own device.</p></div></section>' +
      '<section class="sec night">' + sky('night') + '<div class="wrap two"><div>' + kick('Where to watch') + '<h2>Showcases the club played in 2025</h2><p class="fine">From the event schedule on the club\'s SportsRecruits page. The 2027 summer schedule posts here when it is set.</p>' +
      '<ul class="list">' + D.showcases2025.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + ', ' + esc(s[2]) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="side">' + contactCard('One call reaches the club', ['lizzie-smith', 'martin-drain'], true) + '<a class="btn btn--blue" href="camp.html">College Prospect Camp</a></div></div></section>';
  };
  function boardRender() {
    var s = (document.getElementById('fq').value || '').trim().toLowerCase(), tm = document.getElementById('ft').value, g = document.getElementById('fg').value, po = document.getElementById('fp').value, mine = document.getElementById('fs').checked, list = shortlist();
    var hit = R.players.filter(function (p) { return (!s || p.name.toLowerCase().indexOf(s) > -1) && (!tm || p.team === tm) && (!g || String(p.grad) === g) && (!po || p.pos.indexOf(po) > -1) && (!mine || list.indexOf(p.id) > -1); });
    var ns = hit.filter(function (p) { return p.sample; }).length;
    document.getElementById('count').textContent = hit.length + (hit.length === 1 ? ' player' : ' players') + (mine ? ' on my list' : '') + (ns ? ', ' + ns + ' of them sample players' : '');
    var html = R.teams.slice().reverse().sort(function (a, b) { return (b.sample ? 1 : 0) - (a.sample ? 1 : 0); }).map(function (t) {
      var ps = hit.filter(function (p) { return p.team === t.id; }).sort(function (a, b) { return last(a.name).localeCompare(last(b.name)); });
      if (!ps.length) return '';
      return '<div class="bteam"><h3><a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>' + (t.sample ? ' ' + smp() : '') + '</h3><span class="fine">' + t.age + 'U, head coach ' + esc(t.coach) + '</span></div><div class="bgrid">' + ps.map(playerCard).join('') + '</div>';
    }).join('');
    document.getElementById('board').innerHTML = html || '<div class="empty"><div><b>No players match</b><span>' + (mine ? 'Tap the star on a player to start your list.' : 'Try a different team, grad year or position.') + '</span></div></div>';
  }

  P.player = function () {
    var p = player(q.get('id')) || R.players[0], t = team(p.team), first = p.name.split(' ')[0];
    document.title = p.name + ', Class of ' + p.grad + ' | Fast Wizards Softball';
    if (p.sample) return samplePlayer(p, t);
    var meas = [['Overhand throw velocity'], ['Exit velocity'], ['Home to first']];
    if (p.pos.indexOf('P') > -1) meas.unshift(['Pitch velocity'], ['Pitches thrown']);
    if (p.pos.indexOf('C') > -1) meas.unshift(['Pop time']);
    var mates = roster(t.id).filter(function (o) { return o.id !== p.id; });
    return '<section class="pp">' + sky() + '<div class="wrap pp__in"><div class="pp__num" aria-label="Number ' + esc(p.num) + '"><small>#</small>' + esc(p.num) + '</div>' +
      '<div>' + kick('<a href="team.html?id=' + t.id + '">' + esc(t.name) + '</a>') + '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pp__meta"><span>Class of ' + p.grad + '</span>' + posLong(p).map(function (x) { return '<span class="lt">' + x + '</span>'; }).join('') + '</div></div></div></section>' +
      '<section class="sec"><div class="wrap two two--side"><div>' +
      '<div class="sh"><div>' + kick('Skills video') + '<h2>Video</h2></div></div>' +
      '<div class="slot slot--video"><div><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.200v5.600l4.800-2.800z"/></svg><h3>' + esc(first) + '\'s video goes here</h3><p>Nothing has been posted yet. A link to her skills video or game film sits in this spot once her family or coach adds it.</p></div></div>' +
      '<div class="sh" style="margin-top:44px"><div>' + kick('Verified numbers') + '<h2>Measurables</h2></div></div>' +
      '<div class="slot"><p>Nothing has been posted yet. These lines fill in when her coach enters them.</p><dl class="meas">' + meas.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>Not posted</dd></div>'; }).join('') + '</dl></div>' +
      '<p class="fine" style="margin-top:18px">Number, grad year and positions are from ' + esc(R.rosterSource) + '. This page shows nothing else about a player unless her family and the club choose to add it.</p></div>' +
      '<div class="side"><div class="card"><h3>At a glance</h3>' + facts([['Number', p.num], ['Grad year', String(p.grad)], ['Positions', posLong(p).join(', ')], ['Team', t.name + ', ' + t.age + 'U'], ['Head coach', t.coach]]) + '</div>' +
      '<div class="acts"><button class="btn" type="button" data-save="' + p.id + '"></button><button class="btn btn--line" type="button" id="copyBtn">Copy link to this page</button><button class="btn btn--line" type="button" id="printBtn">Print</button></div>' +
      contactCard('Ask the club about ' + esc(first), ['lizzie-smith', 'martin-drain'], true) + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('Teammates') + '<h2>More from ' + esc(t.name) + '</h2></div><a class="more" href="team.html?id=' + t.id + '">Team page</a></div><div class="bgrid">' + mates.map(playerCard).join('') + '</div></div></section>';
  };
  function saveLabel() { var b = document.querySelector('[data-save]'); if (b) b.textContent = shortlist().indexOf(b.getAttribute('data-save')) > -1 ? 'On my list. Remove' : 'Save to my list'; }

  P.about = function () {
    return pageHead('Since 2007', 'About Fast Wizards', 'A softball program built to give players and coaches the chance to learn the game and keep getting better.') +
      '<section class="sec"><div class="wrap two"><div>' + kick('Our story') + '<h2>A place for every player with a softball goal</h2><p class="lead">' + esc(D.story) + '</p></div>' +
      '<div class="card"><h3>The short version</h3>' + facts([['Founded', '2007, by Martin Drain'], ['Teams', R.teams.length + ' teams, 8U through 17U, ' + C.season + ' season'], ['Programs', 'Elite, Gold and Wizards teams'], ['Home', 'Wizards World, 1045 S. McCord Rd., Holland, Ohio'], ['Also runs', 'The NWO Spring Softball League, Fall Ball and three summer tournaments']]) + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick('In the office') + '<h2>Meet our staff</h2></div></div><div class="staff">' +
      D.staff.map(function (s) { return '<article class="sf" id="' + s.id + '"><span class="pic"><img src="' + s.photo + '" width="560" height="560" alt="' + esc(s.name) + '" loading="lazy"></span><div><h3>' + esc(s.name) + '</h3><p class="sf__role">' + esc(s.role) + '</p><p>' + esc(s.bio) + '</p></div></article>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Volunteers who steer the club') + '<h2>Board of Directors</h2></div></div><div class="board">' +
      D.board.map(function (b) { return '<div class="bd"><img src="' + b.photo + '" width="560" height="560" alt="' + esc(b.name) + '" loading="lazy"><b>' + esc(b.name) + '</b></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec night">' + sky('night') + '<div class="wrap two"><div>' + kick('Head coaches') + '<h2>' + R.teams.length + ' teams, ' + R.teams.length + ' head coaches</h2><p class="lead">Every Wizards team is led by its own head coach, and every coach has a team page on this site.</p><a class="btn btn--blue" href="teams.html">See all teams</a></div>' +
      '<ul class="list">' + AGES.map(function (a) { return '<li><b>' + a + 'U</b><span>' + teamsAt(a).map(function (t) { return esc(t.coach); }).join(', ') + '</span></li>'; }).join('') + '</ul></div></section>' + joinCta();
  };

  P.facility = function () {
    var W = D.world;
    return pageHead('Train year round', 'Wizards World', 'A 12,000 square foot indoor softball training center at 1045 S. McCord Rd. in Holland, Ohio.') +
      '<section class="sec"><div class="wrap"><div class="two" style="margin-bottom:34px"><div><p class="lead">' + esc(W.lead) + '</p><p>' + esc(W.more) + '</p></div>' +
      '<div class="card"><h3>Find us</h3><div class="cl"><b>' + esc(C.address) + '</b><a href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div><div class="cl"><span>Call the Director</span><a href="' + tel(C.phone) + '">' + C.phone + '</a></div></div></div>' +
      '<div class="fgrid">' + W.photos.slice(0, 3).map(function (p, i) { return '<img' + (i === 0 ? ' class="w2"' : '') + ' src="' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[3]) + '" loading="lazy">'; }).join('') + '</div>' +
      '<p class="fine" style="margin-top:12px">Photos from the club\'s own site.</p></div></section>' +
      '<section class="sec night">' + sky('night') + '<div class="wrap"><div class="sh"><div>' + kick('Benefit from') + '<h2>What is inside</h2></div></div><ul class="has">' + W.has.map(function (h) { return '<li><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<p style="margin:26px 0 0;max-width:760px;color:#d5dbe3">' + esc(W.shop) + '</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sh"><div>' + kick('Practice sites') + '<h2>Where Wizards teams practice</h2></div><p class="sub">The club keeps a practice calendar for each site.</p></div><div class="sites">' +
      W.sites.map(function (s) { return '<a class="site" href="' + s.map + '" target="_blank" rel="noopener"><b>' + esc(s.name) + '</b><em>' + esc(s.tag) + '</em><span>' + esc(s.address) + '</span></a>'; }).join('') + '</div>' +
      '<div class="fgrid" style="margin-top:28px">' + W.photos.slice(3).map(function (p) { return '<img src="' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[3]) + '" loading="lazy">'; }).join('') + '</div></div></section>' + joinCta();
  };

  P.tournaments = function () {
    return pageHead('Summer 2027', 'Wizards tournaments', 'Three USA Softball sanctioned weekends hosted by Fast Wizards. Dates, fees and game guarantees in one place.') +
      '<section class="sec" style="padding-top:20px"><div class="wrap">' + D.tournaments.map(function (t) {
        return '<article class="tn" id="' + t.id + '"><img class="tn__logo" src="' + t.logo + '" width="700" height="700" alt="' + esc(t.name) + ' tournament logo" loading="lazy">' +
          '<div><p class="tn__date">' + span(t) + '</p><h2>' + esc(t.name) + '</h2>' + (t.note ? '<p class="fine" style="font-size:16px">' + esc(t.note) + '</p>' : '') +
          facts([['Games', t.games + '. ' + t.format + '.'], ['Entry fee', t.fee + ' (' + t.fee8 + ')'], ['Team gate fee', t.gate + (t.gate8 ? ' (' + t.gate8 + ')' : '')], ['Sanction', 'ASA/USA Softball sanctioned event']]) +
          '<div class="row"><a class="btn" href="' + t.reg + '" target="_blank" rel="noopener">Register on Tourney Machine</a></div></div></article>';
      }).join('') + '</div></section>' +
      '<section class="sec sec--fog"><div class="wrap two"><div>' + kick('Bringing a team?') + '<h2>Talk to the tournament office</h2><p>Questions about entries, payment or your schedule go to the club office at Wizards World.</p></div>' + contactCard('Tournament questions', ['martin-drain', 'amy-smith']) + '</div></section>';
  };

  P.leagues = function () {
    var S = D.leagues.spring, F = D.leagues.fall;
    return pageHead('Run by Fast Wizards', 'Spring and fall leagues', 'Martin Drain organizes the local fall ball and spring ball leagues, with umpires scheduled by the club.') +
      '<section class="sec lg" id="spring"><div class="wrap two"><div>' + kick('Spring ' + S.year) + '<h2>' + esc(S.name) + '</h2><p class="lead">' + esc(S.line) + '</p>' + facts(S.facts) +
      '<p class="quote">' + esc(S.quote) + '</p></div>' +
      '<div class="side"><div class="card"><h3>Key dates</h3>' + D.calendar.filter(function (e) { return e.kind === 'League'; }).map(function (e) { return '<div class="cl"><b>' + esc(e.title) + '</b><span>' + span(e) + '</span></div>'; }).join('') + '</div>' + contactCard('League questions', ['martin-drain']) + '</div></div></section>' +
      '<section class="sec sec--fog lg" id="fall"><div class="wrap two"><div>' + kick('Fall ' + F.year) + '<h2>' + esc(F.name) + '</h2><p class="lead">' + esc(F.line) + '</p>' + facts(F.facts) + '</div>' +
      '<div class="side"><div class="card"><h3>How to pay</h3><p style="margin:0">Check payable to Wizard Softball, 1045 S. McCord Road, Holland, OH 43528, or Venmo @FastWizardsSoftball.</p></div>' +
      '<div class="card"><h3>Next fall</h3><p style="margin:0">Dates for the next fall season post here when the club sets them.</p></div></div></div></section>';
  };

  P.camp = function () {
    var K = D.camp;
    return pageHead('For high school players', 'College Prospect Camp', 'A day in front of college coaches, hosted by Fast Wizards.') +
      '<section class="sec"><div class="wrap two two--even"><div><p class="lead">' + esc(K.text) + '</p>' +
      '<div class="card" style="margin:24px 0"><h3>Next camp</h3><p style="margin:0">The club has not posted a date for the next camp. When it does, the date, place and sign up go right here.</p></div>' +
      '<h3>The last camp the club posted</h3>' + facts([['Date', K.last.date], ['Time', K.last.time], ['Place', K.last.place]]) +
      '<h3 style="margin-top:28px">Schools on the 2024 flyer</h3><ul class="schools">' + K.schools.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<div class="row"><a class="btn" href="register.html?about=camp">Ask about the next camp</a><a class="btn btn--line" href="players.html">Recruiting board</a></div></div>' +
      '<figure style="margin:0"><img class="flyer" src="' + K.flyer + '" width="1080" height="1080" alt="Flyer for the Fast Wizards College Prospect Camp, Saturday, August 24, 2024, 9 AM to 5 PM at Rolf Park in Maumee" loading="lazy"><figcaption class="fine" style="margin-top:10px">The 2024 camp flyer, shown whole, from the club\'s own site.</figcaption></figure></div></section>';
  };

  P.schedule = function () {
    var mo = -1;
    return pageHead('2027', 'Club calendar', 'Every date the club has posted for 2027, in order. Tap one for the details.') +
      '<section class="sec" style="padding-top:26px"><div class="wrap two two--side"><div>' + D.calendar.map(function (e) {
        var a = dt(e.start), b = dt(e.end), h = '';
        if (a.getMonth() !== mo) { mo = a.getMonth(); h = '<h2 class="mo">' + MONTH[mo] + '</h2>'; }
        return h + '<a class="ev' + (e.kind === 'Tournament' ? ' ev--t' : '') + '" href="' + e.href + '"><span class="ev__d"><b>' + a.getDate() + (e.start === e.end ? '' : ' to ' + b.getDate()) + '</b><span>' + MON[a.getMonth()] + '</span></span><span class="ev__t"><b>' + esc(e.title) + '</b><span>' + esc(e.kind) + '. ' + esc(e.where) + '</span></span></a>';
      }).join('') + '</div>' +
      '<div class="side"><div class="card"><h3>Team schedules</h3><p style="margin:0">Each team\'s practices and tournaments post on its own team page as soon as its coach sets them.</p><a class="more" href="teams.html">Find a team</a>' + (S ? '<a class="more" href="team.html?id=' + S.team + '">See a sample team schedule</a>' : '') + '</div>' +
      '<div class="card"><h3>Practice sites</h3>' + D.world.sites.map(function (s) { return '<div class="cl"><b>' + esc(s.name) + '</b><span>' + esc(s.address) + '</span></div>'; }).join('') + '</div>' +
      '<div class="card"><h3>Tryouts</h3><p style="margin:0">No tryout dates are posted yet. Fill out the interest form and the club will reach you when they are.</p><a class="more" href="register.html">Player interest form</a></div></div></div></section>';
  };

  P.tryouts = function () {
    return pageHead('Join the Wizards', 'Tryouts', 'Teams from 8U through 17U, with a spot in the program for players at every level.') +
      '<section class="sec"><div class="wrap two"><div>' + kick('How it works') + '<h2>From first hello to the right team</h2>' +
      '<ol class="steps"><li><div><b>Tell us about your player</b><span>Fill out the interest form with her age group and positions.</span></div></li>' +
      '<li><div><b>The club reaches out</b><span>The office gets back to you with tryout information for her age group. No tryout dates are posted yet for the next season.</span></div></li>' +
      '<li><div><b>Find the right team</b><span>Elite and Gold teams are looking to be the best. Every other Wizards team works on building skills toward her own softball goals.</span></div></li></ol>' +
      '<div class="row"><a class="btn" href="register.html">Player interest form</a><a class="btn btn--line" href="faq.html">Parent questions</a></div></div>' +
      '<div class="side"><div class="card"><h3>What the Wizard fee covers</h3><ul class="ticks">' + D.feeCovers.map(function (f) { return '<li>' + tick() + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' +
      '<p class="fine" style="margin:14px 0 0">Fees vary by team level and the number of tournaments the team plays. Ask the club for this season\'s number.</p></div>' +
      contactCard('Talk to the club', ['martin-drain', 'lizzie-smith']) + '</div></div></section>' +
      '<section class="sec sec--fog"><div class="wrap"><div class="sh"><div>' + kick(C.season) + '<h2>Teams by age group</h2></div><a class="more" href="teams.html">All ' + R.teams.length + ' teams</a></div>' +
      '<div class="ages">' + AGES.map(function (a) { var n = teamsAt(a).length; return '<a href="teams.html#age' + a + '"><b>' + a + '<small>U</small></b><span>' + n + (n === 1 ? ' team' : ' teams') + '</span></a>'; }).join('') + '</div></div></section>';
  };

  P.register = function () {
    return pageHead('Join the Wizards', 'Player interest form', 'Tell the club about your player. This is how a family gets on the list for tryouts, lessons or the prospect camp.') +
      '<section class="sec"><div class="wrap two two--side"><div id="formBox"><form class="form" id="interest" novalidate>' +
      '<p style="margin:0"><span class="smp">Sample form</span></p>' +
      '<h3>The player</h3><div class="g2">' + field('pf', 'Player first name', 'text', true, ' autocomplete="off"') + field('pl', 'Player last name', 'text', true, ' autocomplete="off"') + '</div>' +
      '<div class="g2">' + select('pa', 'Age group for ' + C.season, AGES.map(function (a) { return a + 'U'; }), true) + select('pg', 'High school grad year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036', '2037'], false) + '</div>' +
      '<div class="g2">' + select('p1', 'Main position', Object.keys(POS).map(function (k) { return POS[k]; }), true) + select('p2', 'Second position', Object.keys(POS).map(function (k) { return POS[k]; }), false) + '</div>' +
      select('pi', 'What are you asking about?', ['A spot on a travel team', 'Lessons at Wizards World', 'College Prospect Camp', 'Something else'], true) +
      '<h3>The parent or guardian</h3><div class="g2">' + field('gn', 'Your name', 'text', true, ' autocomplete="name"') + field('gp', 'Mobile phone', 'tel', true, ' autocomplete="tel" inputmode="tel"') + '</div>' +
      field('ge', 'Email', 'email', true, ' autocomplete="email"') +
      '<div class="fld"><label for="gm">Anything the coaches should know <small>optional</small></label><textarea id="gm" name="gm"></textarea></div>' +
      '<p class="fine" id="formErr" role="alert" style="margin:0;color:#b00020;font-weight:700" hidden>Please fill in the boxes marked in red.</p>' +
      '<button class="btn" type="submit">Send to the club</button></form></div>' +
      '<div class="side"><div class="card"><h3>What happens next</h3><p style="margin:0">On the real site this form lands in the club office the moment it is sent, sorted by age group, so the right coach can call the family back.</p></div>' + contactCard('Rather call?', ['martin-drain', 'amy-smith']) + '</div></div></section>';
  };

  P.faq = function () {
    return pageHead('For parents', 'Parent questions', 'The questions families ask most, answered by the club.') +
      '<section class="sec"><div class="wrap two two--side"><div class="faq">' + D.faq.map(function (f, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>' +
      '<div class="side">' + contactCard('Still have a question?', ['martin-drain', 'amy-smith', 'lizzie-smith']) + '</div></div></section>' + joinCta();
  };

  P.contact = function () {
    return pageHead('Wizards World', 'Contact', 'Call, email or stop by the training facility in Holland.') +
      '<section class="sec"><div class="wrap two two--even"><div class="card"><h3>The office</h3>' + D.staff.map(person).join('') + '</div>' +
      '<div class="side"><div class="card card--ink"><h3>Fast Wizards Training Facility</h3><div class="cl"><b>Wizards World</b><span>' + esc(C.address) + '</span><a href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div></div>' +
      '<div class="card"><h3>Follow and shop</h3><div class="cl"><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook, Fast Wizards Softball</a><a href="' + C.x + '" target="_blank" rel="noopener">X, @FastWizards</a><a href="' + C.store + '" target="_blank" rel="noopener">Wizards Spirit Wear store</a></div></div>' +
      '<a class="btn" href="register.html">Player interest form</a></div></div></section>';
  };

  /* ---------- draw ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* a sample photo that is not there yet: take the picture out and let the club tile underneath show */
  Array.prototype.forEach.call(document.querySelectorAll('.shot__img'), function (im) {
    function gone() { var f = im.parentNode; if (!f) return; f.classList.add('shot--none'); f.removeChild(im); }
    im.addEventListener('error', gone);
    if (im.complete && !im.naturalWidth) gone();
  });

  /* menu */
  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) document.getElementById('menuX').focus(); else menuBtn.focus(); }
  menuBtn.addEventListener('click', function () { menu(true); });
  document.getElementById('menuX').addEventListener('click', function () { menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) menu(false); });

  /* shortlist stars */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-star],[data-save]') : null;
    if (!b) return;
    e.preventDefault();
    var id = b.getAttribute('data-star') || b.getAttribute('data-save'), list = shortlist(), i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    sset('fw_list', list);
    if (b.hasAttribute('data-star')) { var on = i === -1; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
    saveLabel();
    if (page === 'players' && document.getElementById('fs').checked) boardRender();
  });

  if (page === 'players') {
    var pre = q.get('team');
    if (pre && team(pre)) document.getElementById('ft').value = pre;
    ['fq', 'ft', 'fg', 'fp', 'fs'].forEach(function (id) { var el = document.getElementById(id); el.addEventListener('input', boardRender); el.addEventListener('change', boardRender); });
    boardRender();
  }

  if (page === 'player') {
    saveLabel();
    document.getElementById('printBtn').addEventListener('click', function () { window.print(); });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var btn = this, done = function () { btn.textContent = 'Link copied'; setTimeout(function () { btn.textContent = 'Copy link to this page'; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, function () { btn.textContent = 'Copy the address bar instead'; });
      else btn.textContent = 'Copy the address bar instead';
    });
  }

  /* the sample form: checks the boxes, then shows a message. It sends nothing and keeps nothing. */
  if (page === 'register') {
    var form = document.getElementById('interest');
    if (q.get('about') === 'camp') document.getElementById('pi').value = 'College Prospect Camp';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (el) {
        var ok = el.value.trim() !== '' && (el.type !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));
        el.style.borderColor = ok ? '' : '#b00020';
        if (!ok && !bad) bad = el;
      });
      document.getElementById('formErr').hidden = !bad;
      if (bad) { bad.focus(); return; }
      form.reset();
      document.getElementById('formBox').innerHTML = '<div class="done" role="status" tabindex="-1" id="doneBox"><p style="margin:0 0 10px"><span class="smp" style="background:#0a0c10;color:#fff">Sample form</span></p><h2>This is a sample.</h2><p>On your real site this goes straight to the club. Nothing you typed was sent or saved.</p><div class="row"><a class="btn" href="register.html">Start over</a><a class="btn btn--line" href="teams.html">Browse the teams</a></div></div>';
      var d = document.getElementById('doneBox'); d.focus(); d.scrollIntoView({ block: 'center' });
    });
  }
})();
