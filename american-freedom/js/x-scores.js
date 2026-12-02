/* American Freedom sample: weekend RESULTS pulled from GameChanger after each game ends (no live scoring on the site).
   The weekend is SAMPLE data: real AF teams at real events from their own posted schedules, made up opponents and scores.
   Built from a fixed plan (no randomness). Follows save to af_follow. No timers. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var FKEY = 'af_follow';
  var COL = { Blue: '#2f6db5', Gold: '#e0a91b', Gray: '#7d8995', Green: '#2f8a55', Orange: '#e2782a', Black: '#1d1d1f', Silver: '#c3cad2', Maroon: '#7a2234', Teal: '#23898a', Purple: '#6a4ca0', White: '#ffffff', Crimson: '#b3243a' };
  var LIGHT = { Gold: 1, Silver: 1, White: 1 };

  /* The sample weekend, one row per AF team: [team id, index into that team's own events list, games].
     Game: [day, start, field, opponent color ('' = bracket opponent not set yet), F/L/U, AF runs, opponent runs, ...]
     Final extra: innings when a run rule ended it early. Live extra: half inning (0 = top 1), outs, runners on 1st 2nd 3rd. */
  var PLAN = [
    ['18u-af-national', 2, [['Sat', '9:00 AM', 2, 'Gray', 'F', 6, 2], ['Sat', '1:30 PM', 2, 'Orange', 'L', 3, 3, 9, 1, '100'], ['Sun', '10:00 AM', 5, '', 'U']]],
    ['18u-af-wtx', 1, [['Sat', '10:00 AM', 1, 'Maroon', 'F', 1, 4], ['Sat', '12:15 PM', 3, 'Teal', 'F', 5, 0], ['Sat', '4:30 PM', 1, 'Black', 'U']]],
    ['16u-af-national', 6, [['Sat', '8:00 AM', 6, 'Blue', 'F', 8, 1, 5], ['Sat', '10:30 AM', 6, 'Green', 'F', 4, 3], ['Sat', '1:00 PM', 4, 'Silver', 'L', 2, 0, 6, 2, '010']]],
    ['16u-af-co-gold', 9, [['Sat', '9:00 AM', 3, 'Purple', 'F', 3, 3], ['Sat', '3:30 PM', 7, 'White', 'U'], ['Sun', '8:00 AM', 2, 'Gold', 'U']]],
    ['14u-af-national', 1, [['Sat', '8:00 AM', 8, 'Crimson', 'F', 9, 2, 5], ['Sat', '10:15 AM', 8, 'Gray', 'F', 7, 6], ['Sat', '2:00 PM', 8, 'Orange', 'L', 1, 4, 5, 0, '110']]],
    ['14u-af-htx-national', 6, [['Sat', '11:00 AM', 2, 'Blue', 'F', 2, 5], ['Sat', '4:00 PM', 4, 'Green', 'U'], ['Sun', '9:30 AM', 1, '', 'U']]],
    ['14u-af-stl-2k10', 1, [['Sat', '9:00 AM', 5, 'Black', 'F', 6, 3], ['Sat', '2:30 PM', 5, 'Teal', 'L', 0, 0, 2, 1, '000']]],
    ['14u-af-wtx-premier-2k12', 4, [['Sat', '9:30 AM', 2, 'Maroon', 'F', 3, 8], ['Sat', '11:45 AM', 2, 'Silver', 'F', 10, 2, 4], ['Sun', '11:00 AM', 3, 'Purple', 'U']]],
    ['12u-af-gold-2k14', 3, [['Sat', '8:30 AM', 11, 'Gold', 'F', 7, 5], ['Sat', '1:15 PM', 10, 'White', 'L', 6, 2, 10, 2, '101'], ['Sun', '9:00 AM', 10, '', 'U']]],
    ['12u-af-co-gippe-bowman', 7, [['Sat', '10:00 AM', 4, 'Crimson', 'F', 12, 4, 4], ['Sat', '4:45 PM', 2, 'Blue', 'U']]],
    ['12u-af-lv-mogan', 4, [['Sat', '9:00 AM', 3, 'Green', 'F', 4, 9], ['Sat', '3:00 PM', 1, 'Orange', 'U'], ['Sun', '10:30 AM', 3, 'Gray', 'U']]],
    ['10u-af-wtx-stars', 0, [['Sat', '9:00 AM', 1, 'Teal', 'F', 11, 3, 4], ['Sat', '11:30 AM', 1, 'Black', 'F', 5, 7], ['Sun', '8:30 AM', 2, 'Silver', 'U']]],
    ['10u-af-2k17', 5, [['Sat', '10:00 AM', 2, 'Purple', 'F', 8, 6], ['Sat', '1:45 PM', 3, 'Gold', 'L', 4, 4, 4, 0, '000']]],
    ['8u-af-etx-hale', 1, [['Sat', '9:00 AM', 1, 'Blue', 'F', 9, 8], ['Sat', '3:15 PM', 2, 'Maroon', 'U'], ['Sun', '9:00 AM', 1, '', 'U']]]
  ];

  var H0 = null, esc = function (s) { return String(s); }, GAMES = null;
  function setH(H) { if (!H0) { H0 = H; esc = H.esc; } }

  /* ---------- data ---------- */
  /* Mon to Fri: the weekend that just ended, every game final. Sat and Sun: this weekend, finals so far plus what is still to play. */
  function isWeekend() { var w = new Date().getDay(); return w === 0 || w === 6; }
  function mins(t) { var m = /(\d+):(\d+)\s*(AM|PM)/.exec(t); if (!m) return 0; return (+m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + +m[2]; }
  function hash(s) { var h = 11; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; }
  function games() {
    if (GAMES) return GAMES;
    GAMES = []; var wk = isWeekend();
    PLAN.forEach(function (p) {
      var t = H0.TBY[p[0]]; if (!t) return;
      var e = t.events[p[1]] || t.events[0]; if (!e) return;
      var ev = String(e[1]).replace(/\s*\((registered|waitlisted)\)\s*/ig, ' ').replace(/\s+/g, ' ').trim();
      var place = (e[2] === 'Location' ? '' : String(e[2] || '')).replace(/[.\s]+$/, '');
      p[2].forEach(function (x, i) {
        var id = t.id + '-g' + (i + 1), st = x[4] === 'U' && wk ? 'up' : 'final', a = x[5] || 0, o = x[6] || 0;
        if (x[4] === 'U' && !wk) { var h = hash(id); a = 1 + h % 9; o = (h >> 3) % 8; if (a === o) a++; }
        if (x[4] === 'L' && a === o) a++;
        var g = { id: id, t: t, ev: ev, place: place, day: x[0], time: x[1], field: 'Field ' + x[2], color: x[3], s: st, a: a, o: o, fin: x[4] === 'F' && x[7] ? x[7] : 0 };
        g.opp = x[3] ? 'Demo ' + x[3] + ' ' + t.age : 'Bracket opponent';
        g.key = (x[0] === 'Sun' ? 1440 : 0) + mins(x[1]);
        g.line = line(g);
        GAMES.push(g);
      });
    });
    return GAMES;
  }
  /* inning by inning runs, made up but adding up to the final score */
  function line(g) {
    var n = g.fin || 7, h = hash(g.id), split = function (runs, seed) { var r = []; for (var i = 0; i < n; i++) r.push(0); for (var k = 0; k < runs; k++) { seed = (seed * 37 + 11) % 997; r[seed % n]++; } return r; };
    return { n: n, a: split(g.a, h), o: split(g.o, h + 7) };
  }
  /* finals a coach texted in (photo or PDF of the GameChanger box score), from x-textin.js */
  function texted() {
    return (X.TEXTIN ? X.TEXTIN.list(H0) : []).map(function (r) {
      var t = H0.TBY[r.team]; if (!t) return null;
      return { id: 'tx-' + r.id, t: t, ev: 'Texted in by the coach', place: '', day: 'Sat', time: '', field: '', color: 'Gray', s: 'final', a: +r.a || 0, o: +r.o || 0, fin: 0, opp: r.opp || 'Opponent', key: 9000 + (+r.when % 997), line: r.line || null, txt: true, img: r.img || '', file: r.file || '', bat: r.bat || null, pit: r.pit || null };
    }).filter(Boolean);
  }
  function all() { return texted().concat(games()); }
  function res(g) { return g.a > g.o ? 'W' : g.a < g.o ? 'L' : 'T'; }
  function tally(list) {
    var w = 0, l = 0, t = 0;
    list.forEach(function (g) { if (g.s !== 'final') return; var r = res(g); if (r === 'W') w++; else if (r === 'L') l++; else t++; });
    return { w: w, l: l, t: t, n: w + l + t, txt: w + '-' + l + (t ? '-' + t : '') };
  }
  function recs(list) { var m = {}; list.forEach(function (g) { (m[g.t.id] = m[g.t.id] || []).push(g); }); var out = {}; Object.keys(m).forEach(function (k) { var r = tally(m[k]); out[k] = r.n ? r.txt : ''; }); return out; }
  function fols() { var f = H0.sget(FKEY, []); return Array.isArray(f) ? f.filter(function (x) { return typeof x === 'string'; }) : []; }
  function clock(ts) { var d = new Date(ts), h = d.getHours(), m = d.getMinutes(); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' AM' : ' PM'); }
  function weekend() {
    var d = new Date(), w = d.getDay(), back = w === 6 ? 0 : w === 0 ? 1 : w + 1, sat = new Date(d.getFullYear(), d.getMonth(), d.getDate() - back), sun = new Date(sat.getFullYear(), sat.getMonth(), sat.getDate() + 1);
    return 'Sat ' + H0.MON[sat.getMonth() + 1] + ' ' + sat.getDate() + ' and Sun ' + H0.MON[sun.getMonth() + 1] + ' ' + sun.getDate();
  }
  function wkName() { return isWeekend() ? 'This weekend' : 'Last weekend'; }
  function regName(t) { var r = H0.REG[t.reg]; return r ? r.name.replace(' / North Texas', '') : ''; }
  function ageIx(t) { var i = H0.AGES.indexOf(t.age); return i < 0 ? 99 : i; }
  function byAge(a, b) { return ageIx(a.t) - ageIx(b.t) || a.t.name.localeCompare(b.t.name) || a.key - b.key; }
  function byTime(a, b) { return a.key - b.key || ageIx(a.t) - ageIx(b.t); }
  function byLatest(a, b) { return b.key - a.key || ageIx(a.t) - ageIx(b.t); }
  var RANK = { up: 1, final: 0 };
  function byStatus(a, b) { return RANK[a.s] - RANK[b.s] || (a.s === 'final' ? byLatest(a, b) : byTime(a, b)); }
  function say(g) {
    var s = g.t.name + ' ' + (g.s === 'up' ? 'versus ' + g.opp + ', ' + g.day + ' ' + g.time + ', ' + g.field : g.a + ', ' + g.opp + ' ' + g.o + ', final, ' + { W: 'win', L: 'loss', T: 'tie' }[res(g)]);
    return s + '. ' + g.ev + '.';
  }

  /* ---------- the scorebug card ---------- */
  function mark(t) {
    return t.photo ? '<span class="scores-mark"><img src="' + esc(t.photo.replace('.webp', '-sm.webp')) + '" loading="lazy" alt=""></span>' :
      '<span class="scores-mark scores-mark--logo"><img src="img/logo.webp" loading="lazy" alt=""></span>';
  }
  function omark(g) {
    if (!g.color) return '<span class="scores-mark scores-mark--tbd" aria-hidden="true">?</span>';
    return '<span class="scores-mark scores-mark--opp' + (LIGHT[g.color] ? ' is-light' : '') + '" style="background:' + COL[g.color] + '" aria-hidden="true">D</span>';
  }
  function bar(g) {
    if (g.s === 'up') return '<div class="scores-bug__bar"><span class="scores-tag">' + g.day + '</span><b class="scores-bug__inn">' + g.time + '</b><span class="scores-bug__side">' + g.field + '</span></div>';
    var r = res(g);
    return '<div class="scores-bug__bar"><span class="scores-tag scores-tag--final">Final</span>' + (g.fin ? '<span class="scores-bug__fin">' + g.fin + ' inn</span>' : '') + (g.txt ? '<span class="scores-gc">Texted in</span>' : '<span class="scores-gc">' + GC + 'GameChanger</span>') +
      '<span class="scores-res scores-res--' + r.toLowerCase() + '">' + { W: 'Win', L: 'Loss', T: 'Tie' }[r] + '</span></div>';
  }
  function card(g, rec, fol, mini) {
    var r = g.s === 'final' ? res(g) : '', show = g.s !== 'up', on = fol.indexOf(g.t.id) > -1;
    var tn = mini ? '<span class="scores-bug__tn">' + esc(g.t.name) + '</span>' : '<a class="scores-bug__tn" href="team.html?t=' + esc(g.t.id) + '">' + esc(g.t.name) + '</a>';
    var sub = regName(g.t) + (rec[g.t.id] ? ' / ' + rec[g.t.id] + ' ' + wkName().toLowerCase() : '');
    var rows = '<div class="scores-bug__rows">' +
      '<div class="scores-bug__row' + (r === 'W' ? ' is-win' : r === 'L' ? ' is-lose' : '') + '">' + mark(g.t) + '<span class="scores-bug__nm">' + tn + '<small>' + esc(sub) + '</small></span>' + (show ? '<b class="scores-bug__r">' + g.a + '</b>' : '') + '</div>' +
      '<div class="scores-bug__row' + (r === 'L' ? ' is-win' : r === 'W' ? ' is-lose' : '') + '">' + omark(g) + '<span class="scores-bug__nm"><span class="scores-bug__tn">' + esc(g.opp) + '</span><small>' + (g.color ? 'Sample opponent' : 'Bracket play') + '</small></span>' + (show ? '<b class="scores-bug__r">' + g.o + '</b>' : '') + '</div></div>';
    var where = [g.place, g.s === 'up' ? '' : g.field].filter(Boolean).join(' / ');
    var foot = '<div class="scores-bug__foot"><p class="scores-bug__ev"><b>' + esc(g.ev) + '</b>' + (where ? '<span>' + esc(where) + '</span>' : '') + (g.s === 'up' ? '<span class="scores-bug__upd">Final score posts from GameChanger when the game ends</span>' : '') + '</p>' +
      (mini ? '' : (g.s === 'final' ? lineHtml(g) : '') + '<div class="scores-bug__act">' +
        '<button type="button" class="btn btn--sm scores-fol" data-fol="' + esc(g.t.id) + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Stop following ' : 'Follow ') + esc(g.t.name) + '">' + H0.I.star + '<span>' + (on ? 'Following' : 'Follow team') + '</span></button></div>') + '</div>';
    var cls = 'scores-bug scores-bug--' + g.s + (mini ? ' scores-bug--mini' : '') + (on ? ' is-fol' : '');
    return mini ? '<a class="' + cls + '" href="scores.html#g-' + esc(g.id) + '" aria-label="' + esc(say(g)) + '">' + bar(g) + rows + foot + '</a>' :
      '<article class="' + cls + '" id="g-' + esc(g.id) + '" aria-label="' + esc(g.t.name + ' versus ' + g.opp) + '">' + bar(g) + rows + foot + '</article>';
  }
  function sumHtml(list) {
    var teams = {}, fin = 0;
    list.forEach(function (g) { teams[g.t.id] = 1; if (g.s === 'final') fin++; });
    return '<div><b>' + Object.keys(teams).length + '</b><span>AF teams played</span></div><div><b>' + fin + '</b><span>Finals in</span></div><div><b>' + tally(list).txt + '</b><span>' + wkName() + ' record</span></div>';
  }
  var GC = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>';
  function lineHtml(g) {
    if (g.txt && !g.line) return '<details class="scores-ls"><summary>Box score</summary><div class="scores-ls__w">' + (g.img ? '<div class="scores-boxpic"><img src="' + g.img + '" alt="Box score the coach texted in"></div>' : '<p>PDF texted in: ' + esc(g.file) + '</p>') + '<p>Texted in by the coach.</p></div></details>';
    var L = g.line, cols = []; for (var i = 1; i <= L.n; i++) cols.push(i);
    var row = function (nm, r, tot) { return '<tr><th>' + esc(nm) + '</th>' + r.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '<td class="scores-ls__t">' + tot + '</td></tr>'; };
    return '<details class="scores-ls"><summary>Box score</summary><div class="scores-ls__w"><table><thead><tr><th></th>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '<th>R</th></tr></thead><tbody>' +
      row(g.t.name.replace(/^\d+U\s+/, ''), L.a, g.a) + row(g.opp.replace('Demo ', ''), L.o, g.o) + '</tbody></table>' + (g.bat ? '<table class="scores-ls__b"><thead><tr><th>Batting</th><th>AB</th><th>R</th><th>H</th><th>RBI</th></tr></thead><tbody>' + g.bat.map(function (b) { return '<tr><th>' + esc(b[0]) + '</th><td>' + b[1] + '</td><td>' + b[2] + '</td><td>' + b[3] + '</td><td>' + b[4] + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<table class="scores-ls__b"><thead><tr><th>Pitching</th><th>IP</th><th>H</th><th>ER</th><th>K</th></tr></thead><tbody>' + g.pit.map(function (p) { return '<tr><th>' + esc(p[0]) + '</th><td>' + p[1] + '</td><td>' + p[2] + '</td><td>' + p[3] + '</td><td>' + p[5] + '</td></tr>'; }).join('') + '</tbody></table><p><a href="stats.html?t=' + esc(g.t.id) + '">These lines are in the season stats</a></p>' : '') + (g.img ? '<div class="scores-boxpic"><img src="' + g.img + '" alt="Box score the coach texted in"></div>' : '') + '<p>' + (g.txt ? 'Texted in by the coach as a photo of the GameChanger box score. The score and every line were read from the picture.' : 'Pulled from GameChanger after the final out.') + '</p></div></details>';
  }

  /* ---------- the scoreboard page ---------- */
  var F = { age: '', reg: '', team: '', allFin: false };
  function pass(g) { return (!F.age || g.t.age === F.age) && (!F.reg || g.t.reg === F.reg) && (!F.team || g.t.id === F.team); }
  function group(title, count, list, rec, fol, note, id) {
    return '<h2 class="agehead scores-gh"' + (id ? ' id="' + id + '"' : '') + '>' + title + ' <span>' + count + (count === 1 ? ' game' : ' games') + '</span></h2>' + (note ? '<p class="scores-gnote">' + note + '</p>' : '') +
      '<div class="scores-list">' + list.map(function (g) { return card(g, rec, fol); }).join('') + '</div>';
  }
  function listHtml() {
    var L = all(), fol = fols(), rec = recs(L), vis = L.filter(pass);
    if (!vis.length) return '<div class="empty"><h3>No games for that pick</h3><p>Try another age group or region.</p></div>';
    var mine = vis.filter(function (g) { return fol.indexOf(g.t.id) > -1; }).sort(byStatus), rest = vis.filter(function (g) { return fol.indexOf(g.t.id) < 0; });
    var up = rest.filter(function (g) { return g.s === 'up'; }).sort(byTime), fin = rest.filter(function (g) { return g.s === 'final'; }).sort(byLatest);
    var cap = F.allFin || F.age || F.reg || F.team ? 99 : 10, html = '';
    if (mine.length) html += group('Your teams', mine.length, mine, rec, fol, 'Pinned to the top because you follow them. Saved on this phone.');
    if (fin.length) html += group('Finals', fin.length, fin.slice(0, cap), rec, fol, 'Newest first. Tap Box score for the inning by inning line.', 'skFinal') + (fin.length > cap ? '<p class="scores-morep"><button type="button" class="btn" id="skAllFin">Show all ' + fin.length + ' finals</button></p>' : '');
    if (up.length) html += group('Still to play', up.length, up, rec, fol, 'These post here as soon as each game goes final in GameChanger.');
    return html;
  }
  function chipRow(lab, attr, cur, opts) {
    return '<div class="filters__row" role="group" aria-label="' + lab + '"><span class="filters__lab">' + lab + '</span>' +
      opts.map(function (o) { return '<button type="button" class="chip" data-' + attr + '="' + esc(o[0]) + '" aria-pressed="' + (cur === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
  }

  X.pages.scores = function (H) {
    setH(H);
    var qs = H.qs, G = games(), ages = [], regs = [];
    G.forEach(function (g) { if (ages.indexOf(g.t.age) < 0) ages.push(g.t.age); if (regs.indexOf(g.t.reg) < 0) regs.push(g.t.reg); });
    ages.sort(function (a, b) { return H.AGES.indexOf(a) - H.AGES.indexOf(b); });
    regs.sort(function (a, b) { var ia = H.A.regions.map(function (r) { return r.id; }); return ia.indexOf(a) - ia.indexOf(b); });
    if (ages.indexOf(qs.get('age')) > -1) F.age = qs.get('age');
    if (regs.indexOf(qs.get('r')) > -1) F.reg = qs.get('r');
    var tq = qs.get('t'); if (G.some(function (g) { return g.t.id === tq; })) F.team = tq;
    var L = all();
    return H.pageHead('Weekend <span class="wm">results</span>', 'Every American Freedom final, pulled from GameChanger the moment each game ends. Coaches keep score in GameChanger like they already do. Families never have to text the coach.', null,
      '<div class="scores-sum" id="skSum">' + sumHtml(L) + '</div>' +
      '<div class="scores-meta"><span class="scores-meta__wk">' + wkName() + ': ' + weekend() + '</span>' + H.sample('Sample results') + '<span class="scores-meta__r"><button type="button" class="btn btn--sm" id="skRefresh">Check GameChanger</button><span id="skChecked" class="scores-meta__ck" aria-live="polite"></span></span></div>') +
      (X.blocks.textinCallout ? X.blocks.textinCallout(H) : '') +
      '<section class="sec sec--tight" style="padding-bottom:0"><div class="wrap"><ol class="scores-how"><li><b>1</b><span>The coach scores the game in GameChanger, same as now.</span></li><li><b>2</b><span>When the game goes final, the score pulls onto this site by itself.</span></li><li><b>3</b><span>This page, the team page and the home page all update. Nothing to type twice.</span></li></ol></div></section>' +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="filters scores-filters">' + chipRow('Age', 'sa', F.age, [['', 'All ages']].concat(ages.map(function (a) { return [a, a]; }))) +
      chipRow('Region', 'sr', F.reg, [['', 'All regions']].concat(regs.map(function (r) { return [r, H.REG[r].name.replace(' / North Texas', '')]; }))) +
      '<div class="filters__row" id="skTeamRow"' + (F.team ? '' : ' hidden') + '><span class="filters__lab">Team</span><span class="chip" aria-current="true">' + (F.team ? esc(H.TBY[F.team].name) : '') + '</span><button type="button" class="chip" id="skAllTeams">Show every team</button></div></div>' +
      '<div class="scores-board" id="skList">' + listHtml() + '</div>' +
      '<p class="note">Sample results. The teams and tournaments are real, taken from each team\'s posted schedule. Opponents and scores are made up. In the full build every final comes from the team\'s GameChanger account after the game, so there is never a live score to get wrong.</p>' +
      '</div></section>';
  };

  X.init.scores = function (H) {
    setH(H);
    var list = document.getElementById('skList'), sum = document.getElementById('skSum');
    if (!list) return;
    function draw() {
      list.innerHTML = listHtml(); sum.innerHTML = sumHtml(all());
      document.querySelectorAll('[data-sa]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sa === F.age)); });
      document.querySelectorAll('[data-sr]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sr === F.reg)); });
      document.getElementById('skTeamRow').hidden = !F.team;
    }
    document.getElementById('main').addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-fol]'))) {
        var id = b.dataset.fol, f = fols(), i = f.indexOf(id), gid = b.closest('.scores-bug') ? b.closest('.scores-bug').id : '';
        if (i > -1) f.splice(i, 1); else f.push(id);
        H.sset(FKEY, f); draw();
        var nc = gid && document.getElementById(gid), nb = nc && nc.querySelector('[data-fol]'); if (nb) { nb.focus({ preventScroll: true }); nc.scrollIntoView({ block: 'center' }); }
        return;
      }
      if ((b = e.target.closest('[data-sa]'))) { F.age = b.dataset.sa; draw(); return; }
      if ((b = e.target.closest('[data-sr]'))) { F.reg = b.dataset.sr; draw(); return; }
      if (e.target.closest('#skAllTeams')) { F.team = ''; draw(); return; }
      if (e.target.closest('#skAllFin')) { F.allFin = true; draw(); var h = document.getElementById('skFinal'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } return; }
      if (e.target.closest('#skRefresh')) { draw(); document.getElementById('skChecked').textContent = 'Checked GameChanger at ' + clock(Date.now()) + '. All finals are in.'; }
    });
    var hid = (location.hash || '').slice(1);
    if (/^g-/.test(hid)) {
      if (!document.getElementById(hid)) { F.allFin = true; draw(); }
      var el = document.getElementById(hid);
      if (el) { el.classList.add('is-hl'); el.scrollIntoView({ block: 'center' }); }
    }
  };

  /* ---------- blocks for other pages ---------- */
  function pickForStrip(L, n) {
    var fol = fols(), f = function (g) { return fol.indexOf(g.t.id) > -1 ? 0 : 1; };
    var up = L.filter(function (g) { return g.s === 'up'; }).sort(function (a, b) { return f(a) - f(b) || byTime(a, b); });
    var fin = L.filter(function (g) { return g.s === 'final'; }).sort(function (a, b) { return f(a) - f(b) || byLatest(a, b); });
    return fin.concat(up).slice(0, n);
  }
  /* home page: one scrollable row of up to 6 games */
  X.blocks.scoresStrip = function (H) {
    setH(H);
    var L = all(), rec = recs(L), fol = fols(), fin = L.filter(function (g) { return g.s === 'final'; }).length, teams = {};
    L.forEach(function (g) { teams[g.t.id] = 1; });
    return '<section class="sec sec--tight scores-home" aria-label="Weekend results"><div class="wrap"><div class="scores-home__head"><div><p class="kicker">' + wkName() + ', from GameChanger</p>' +
      '<h2 class="disp">AF <span class="wm">results.</span> ' + H.sample('Sample results') + '</h2>' +
      '<p class="scores-home__sub"><b>' + Object.keys(teams).length + '</b> teams / <b>' + fin + '</b> finals / <b>' + tally(L).txt + '</b> record</p></div>' +
      '<a class="more" href="scores.html">All results ' + H.I.arrow + '</a></div></div>' +
      '<div class="scores-row">' + pickForStrip(L, 6).map(function (g) { return card(g, rec, fol, true); }).join('') + '</div></section>';
  };
  /* team page: this team's games this weekend, or nothing when the team is not in the sample */
  X.blocks.teamScores = function (H, t) {
    setH(H);
    if (!t) return '';
    var L = all(), mine = L.filter(function (g) { return g.t.id === t.id; }).sort(byTime);
    if (!mine.length) return '';
    var rec = recs(L), fol = fols();
    return '<div class="scores-team"><div class="blk__top"><h2 class="agehead" style="margin:0">' + wkName() + '</h2>' + H.sample('Sample results') + '</div>' +
      '<div class="scores-team__list">' + mine.map(function (g) { return card(g, rec, fol, true); }).join('') + '</div>' +
      '<p class="mt"><a class="more" href="scores.html?t=' + esc(t.id) + '">All results ' + H.I.arrow + '</a></p></div>';
  };
})();
