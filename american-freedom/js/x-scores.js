/* American Freedom sample: "This weekend" scoreboard, coach score keeper and the home page score strip.
   The weekend is SAMPLE data: real AF teams at real events from their own posted schedules, made up opponents and scores.
   Built from a fixed plan (no randomness). Coach edits save to localStorage af_scores, follows to af_follow. No timers. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var KEY = 'af_scores', FKEY = 'af_follow', UKEY = 'af_keeper', CODE = '2006';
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
  function mins(t) { var m = /(\d+):(\d+)\s*(AM|PM)/.exec(t); if (!m) return 0; return (+m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + +m[2]; }
  function games() {
    if (GAMES) return GAMES;
    GAMES = [];
    PLAN.forEach(function (p) {
      var t = H0.TBY[p[0]]; if (!t) return;
      var e = t.events[p[1]] || t.events[0]; if (!e) return;
      var ev = String(e[1]).replace(/\s*\((registered|waitlisted)\)\s*/ig, ' ').replace(/\s+/g, ' ').trim();
      var place = (e[2] === 'Location' ? '' : String(e[2] || '')).replace(/[.\s]+$/, '');
      p[2].forEach(function (x, i) {
        var g = { id: t.id + '-g' + (i + 1), t: t, ev: ev, place: place, day: x[0], time: x[1], field: 'Field ' + x[2], color: x[3], s: { F: 'final', L: 'live', U: 'up' }[x[4]],
          a: x[5] || 0, o: x[6] || 0, h: 0, outs: 0, b: [0, 0, 0], fin: 0, at: 0 };
        g.opp = x[3] ? 'Demo ' + x[3] + ' ' + t.age : 'Opponent TBD';
        g.key = (x[0] === 'Sun' ? 1440 : 0) + mins(x[1]);
        if (x[4] === 'F' && x[7]) g.fin = x[7];
        if (x[4] === 'L') { g.h = x[7]; g.outs = x[8]; g.b = x[9].split('').map(Number); }
        GAMES.push(g);
      });
    });
    return GAMES;
  }
  function saved() { var s = H0.sget(KEY, {}); return s && typeof s === 'object' ? s : {}; }
  function num(v, lo, hi, d) { v = Math.round(+v); return isNaN(v) ? d : Math.max(lo, Math.min(hi, v)); }
  /* a game as it stands now: the sample, with the coach's saved changes on top */
  function cur(g, sv) {
    var s = (sv || saved())[g.id], o = {};
    for (var k in g) o[k] = g[k];
    if (!s) return o;
    if (s.s === 'final' || s.s === 'live' || s.s === 'up') o.s = s.s;
    o.a = num(s.a, 0, 99, g.a); o.o = num(s.o, 0, 99, g.o); o.h = num(s.h, 0, 23, g.h); o.outs = num(s.outs, 0, 2, g.outs);
    o.b = [0, 1, 2].map(function (i) { return s.b && s.b[i] ? 1 : 0; });
    o.fin = 0; o.at = +s.at || 0;
    return o;
  }
  function all() { var sv = saved(); return games().map(function (g) { return cur(g, sv); }); }
  function find(id) { var g = games().filter(function (x) { return x.id === id; })[0]; return g ? cur(g) : null; }
  function res(g) { return g.a > g.o ? 'W' : g.a < g.o ? 'L' : 'T'; }
  function tally(list) {
    var w = 0, l = 0, t = 0;
    list.forEach(function (g) { if (g.s !== 'final') return; var r = res(g); if (r === 'W') w++; else if (r === 'L') l++; else t++; });
    return { w: w, l: l, t: t, n: w + l + t, txt: w + '-' + l + (t ? '-' + t : '') };
  }
  function recs(list) { var m = {}; list.forEach(function (g) { (m[g.t.id] = m[g.t.id] || []).push(g); }); var out = {}; Object.keys(m).forEach(function (k) { var r = tally(m[k]); out[k] = r.n ? r.txt : ''; }); return out; }
  function fols() { var f = H0.sget(FKEY, []); return Array.isArray(f) ? f.filter(function (x) { return typeof x === 'string'; }) : []; }
  function half(h) { return (h % 2 ? 'Bot ' : 'Top ') + (Math.floor(h / 2) + 1); }
  function halfLong(h) { return (h % 2 ? 'Bottom of the ' : 'Top of the ') + ord(Math.floor(h / 2) + 1); }
  function ord(n) { return n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); }
  function clock(ts) { var d = new Date(ts), h = d.getHours(), m = d.getMinutes(); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' AM' : ' PM'); }
  function weekend() {
    var d = new Date(), w = d.getDay(), sat = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (w === 0 ? -1 : 6 - w)), sun = new Date(sat.getFullYear(), sat.getMonth(), sat.getDate() + 1);
    return 'Sat ' + H0.MON[sat.getMonth() + 1] + ' ' + sat.getDate() + ' and Sun ' + H0.MON[sun.getMonth() + 1] + ' ' + sun.getDate();
  }
  function regName(t) { var r = H0.REG[t.reg]; return r ? r.name.replace(' / North Texas', '') : ''; }
  function ageIx(t) { var i = H0.AGES.indexOf(t.age); return i < 0 ? 99 : i; }
  function byAge(a, b) { return ageIx(a.t) - ageIx(b.t) || a.t.name.localeCompare(b.t.name) || a.key - b.key; }
  function byTime(a, b) { return a.key - b.key || ageIx(a.t) - ageIx(b.t); }
  function byLatest(a, b) { return b.key - a.key || ageIx(a.t) - ageIx(b.t); }
  var RANK = { live: 0, up: 1, final: 2 };
  function byStatus(a, b) { return RANK[a.s] - RANK[b.s] || (a.s === 'final' ? byLatest(a, b) : a.s === 'live' ? byAge(a, b) : byTime(a, b)); }
  function say(g) {
    var s = g.t.name + ' ' + (g.s === 'up' ? 'versus ' + g.opp + ', ' + g.day + ' ' + g.time + ', ' + g.field : g.a + ', ' + g.opp + ' ' + g.o + ', ' + (g.s === 'live' ? 'live, ' + halfLong(g.h) : 'final, ' + { W: 'win', L: 'loss', T: 'tie' }[res(g)]));
    return s + '. ' + g.ev + '.';
  }

  /* ---------- the scorebug card ---------- */
  var SVG_PLUS = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var SVG_MINUS = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  function mark(t) {
    return t.photo ? '<span class="scores-mark"><img src="' + esc(t.photo.replace('.webp', '-sm.webp')) + '" loading="lazy" alt=""></span>' :
      '<span class="scores-mark scores-mark--logo"><img src="img/logo.webp" loading="lazy" alt=""></span>';
  }
  function omark(g) {
    if (!g.color) return '<span class="scores-mark scores-mark--tbd" aria-hidden="true">?</span>';
    return '<span class="scores-mark scores-mark--opp' + (LIGHT[g.color] ? ' is-light' : '') + '" style="background:' + COL[g.color] + '" aria-hidden="true">D</span>';
  }
  function bases(b) {
    var at = [[30, 17], [20, 7], [10, 17]]; /* first, second, third */
    return '<svg class="scores-bases" viewBox="0 0 40 28" aria-hidden="true">' + at.map(function (p, i) { return '<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" transform="rotate(45 ' + p[0] + ' ' + p[1] + ')"' + (b[i] ? ' class="on"' : '') + '/>'; }).join('') + '</svg>';
  }
  function outs(n) { return '<span class="scores-outs" role="img" aria-label="' + n + (n === 1 ? ' out' : ' outs') + '">' + [0, 1, 2].map(function (i) { return '<i' + (i < n ? ' class="on"' : '') + '></i>'; }).join('') + '</span>'; }
  function bar(g) {
    if (g.s === 'live') return '<div class="scores-bug__bar"><span class="scores-tag scores-tag--live">Live</span><b class="scores-bug__inn">' + half(g.h) + '</b>' + outs(g.outs) + bases(g.b) + '</div>';
    if (g.s === 'up') return '<div class="scores-bug__bar"><span class="scores-tag">' + g.day + '</span><b class="scores-bug__inn">' + g.time + '</b><span class="scores-bug__side">' + g.field + '</span></div>';
    var r = res(g);
    return '<div class="scores-bug__bar"><span class="scores-tag scores-tag--final">Final</span>' + (g.fin ? '<span class="scores-bug__fin">' + g.fin + ' inn</span>' : '') +
      '<span class="scores-res scores-res--' + r.toLowerCase() + '">' + { W: 'Win', L: 'Loss', T: 'Tie' }[r] + '</span></div>';
  }
  function card(g, rec, fol, mini) {
    var r = g.s === 'final' ? res(g) : '', show = g.s !== 'up', on = fol.indexOf(g.t.id) > -1;
    var tn = mini ? '<span class="scores-bug__tn">' + esc(g.t.name) + '</span>' : '<a class="scores-bug__tn" href="team.html?t=' + esc(g.t.id) + '">' + esc(g.t.name) + '</a>';
    var sub = regName(g.t) + (rec[g.t.id] ? ' / ' + rec[g.t.id] + ' this weekend' : '');
    var rows = '<div class="scores-bug__rows">' +
      '<div class="scores-bug__row' + (r === 'W' ? ' is-win' : r === 'L' ? ' is-lose' : '') + '">' + mark(g.t) + '<span class="scores-bug__nm">' + tn + '<small>' + esc(sub) + '</small></span>' + (show ? '<b class="scores-bug__r">' + g.a + '</b>' : '') + '</div>' +
      '<div class="scores-bug__row' + (r === 'L' ? ' is-win' : r === 'W' ? ' is-lose' : '') + '">' + omark(g) + '<span class="scores-bug__nm"><span class="scores-bug__tn">' + esc(g.opp) + '</span><small>' + (g.color ? 'Sample opponent' : 'Bracket play, seed to be set') + '</small></span>' + (show ? '<b class="scores-bug__r">' + g.o + '</b>' : '') + '</div></div>';
    var where = [g.place, g.s === 'up' ? '' : g.field].filter(Boolean).join(' / ');
    var foot = '<div class="scores-bug__foot"><p class="scores-bug__ev"><b>' + esc(g.ev) + '</b>' + (where ? '<span>' + esc(where) + '</span>' : '') + (g.at ? '<span class="scores-bug__upd">Updated by the coach at ' + clock(g.at) + '</span>' : '') + '</p>' +
      (mini ? '' : '<div class="scores-bug__act">' + (g.s !== 'final' ? '<button type="button" class="btn btn--sm btn--ink" data-keep="' + esc(g.id) + '">Keep score</button>' : '') +
        '<button type="button" class="btn btn--sm scores-fol" data-fol="' + esc(g.t.id) + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Stop following ' : 'Follow ') + esc(g.t.name) + '">' + H0.I.star + '<span>' + (on ? 'Following' : 'Follow team') + '</span></button></div>') + '</div>';
    var cls = 'scores-bug scores-bug--' + g.s + (mini ? ' scores-bug--mini' : '') + (on ? ' is-fol' : '');
    return mini ? '<a class="' + cls + '" href="scores.html#g-' + esc(g.id) + '" aria-label="' + esc(say(g)) + '">' + bar(g) + rows + foot + '</a>' :
      '<article class="' + cls + '" id="g-' + esc(g.id) + '" aria-label="' + esc(g.t.name + ' versus ' + g.opp) + '">' + bar(g) + rows + foot + '</article>';
  }
  function sumHtml(list) {
    var teams = {}, live = 0;
    list.forEach(function (g) { teams[g.t.id] = 1; if (g.s === 'live') live++; });
    return '<div><b>' + Object.keys(teams).length + '</b><span>AF teams playing</span></div><div><b>' + live + '</b><span>Live now</span></div><div><b>' + tally(list).txt + '</b><span>Record so far</span></div>';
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
    var live = rest.filter(function (g) { return g.s === 'live'; }).sort(byAge), up = rest.filter(function (g) { return g.s === 'up'; }).sort(byTime), fin = rest.filter(function (g) { return g.s === 'final'; }).sort(byLatest);
    var cap = F.allFin || F.age || F.reg || F.team ? 99 : 8, html = '';
    if (mine.length) html += group('Your teams', mine.length, mine, rec, fol, 'Pinned to the top because you follow them. Saved on this phone.');
    if (live.length) html += group('Live now', live.length, live, rec, fol);
    if (up.length) html += group('Upcoming', up.length, up, rec, fol);
    if (fin.length) html += group('Final', fin.length, fin.slice(0, cap), rec, fol, '', 'skFinal') + (fin.length > cap ? '<p class="scores-morep"><button type="button" class="btn" id="skAllFin">Show all ' + fin.length + ' finals</button></p>' : '');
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
    return H.pageHead('This <span class="wm">weekend</span>', 'Every American Freedom team in action, with scores from the dugout. Families follow along without texting the coach.', null,
      '<div class="scores-sum" id="skSum">' + sumHtml(L) + '</div>' +
      '<div class="scores-meta"><span class="scores-meta__wk">' + weekend() + '</span>' + H.sample('Sample weekend') + '<span class="scores-meta__r"><button type="button" class="btn btn--sm" id="skRefresh">Refresh</button><span id="skChecked" class="scores-meta__ck" aria-live="polite"></span></span></div>') +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="filters scores-filters">' + chipRow('Age', 'sa', F.age, [['', 'All ages']].concat(ages.map(function (a) { return [a, a]; }))) +
      chipRow('Region', 'sr', F.reg, [['', 'All regions']].concat(regs.map(function (r) { return [r, H.REG[r].name.replace(' / North Texas', '')]; }))) +
      '<div class="filters__row" id="skTeamRow"' + (F.team ? '' : ' hidden') + '><span class="filters__lab">Team</span><span class="chip" aria-current="true">' + (F.team ? esc(H.TBY[F.team].name) : '') + '</span><button type="button" class="chip" id="skAllTeams">Show every team</button></div></div>' +
      '<div class="scores-board" id="skList">' + listHtml() + '</div>' +
      '<p class="note">Sample weekend. The teams and tournaments are real, taken from each team\'s posted schedule. Opponents, times and scores are made up. In the full build each coach keeps score from the dugout on their phone and families see it within seconds.</p>' +
      '<p><button type="button" class="btn btn--sm" id="skReset">Reset the sample scores</button> <span class="scores-meta__ck" id="skResetMsg" aria-live="polite"></span></p>' +
      '</div></section>' +
      '<dialog class="scores-keep" id="skDlg" aria-label="Score keeper"><div id="skIn"></div></dialog>';
  };

  /* ---------- coach score keeper ---------- */
  var hist = {};
  function unlocked() { try { return sessionStorage.getItem(UKEY) === '1'; } catch (e) { return !!X._skOk; } }
  function unlock() { X._skOk = true; try { sessionStorage.setItem(UKEY, '1'); } catch (e) { } }
  function pick(g) { return { s: g.s, a: g.a, o: g.o, h: g.h, outs: g.outs, b: g.b.slice() }; }
  function save(id, fn) {
    var sv = saved(), base = games().filter(function (x) { return x.id === id; })[0]; if (!base) return;
    var before = sv[id] ? JSON.stringify(sv[id]) : null, now = pick(cur(base, sv));
    fn(now); now.at = Date.now();
    if (JSON.stringify(pick(now)) === JSON.stringify(pick(cur(base, sv)))) return;
    (hist[id] = hist[id] || []).push(before);
    sv[id] = now; H0.sset(KEY, sv);
  }
  function undo(id) {
    var h = hist[id]; if (!h || !h.length) return;
    var prev = h.pop(), sv = saved();
    if (prev) sv[id] = JSON.parse(prev); else delete sv[id];
    H0.sset(KEY, sv);
  }
  function kteam(g, side) {
    var nm = side === 'a' ? g.t.name : g.opp, v = side === 'a' ? g.a : g.o;
    return '<div class="scores-kt"><div class="scores-kt__nm">' + (side === 'a' ? mark(g.t) : omark(g)) + '<b>' + esc(nm) + '</b></div>' +
      '<div class="scores-kt__ctl"><button type="button" class="scores-kb" data-k="run" data-t="' + side + '" data-d="-1" aria-label="Take a run away from ' + esc(nm) + '"' + (v ? '' : ' disabled') + '>' + SVG_MINUS + '</button>' +
      '<output class="scores-kt__r" aria-label="' + esc(nm) + ' runs">' + v + '</output>' +
      '<button type="button" class="scores-kb scores-kb--plus" data-k="run" data-t="' + side + '" data-d="1" aria-label="Add a run for ' + esc(nm) + '">' + SVG_PLUS + '</button></div></div>';
  }
  function kHtml(id) {
    var g = find(id); if (!g) return '';
    var top = '<div class="scores-keep__top"><div class="scores-keep__ttl"><b>Score keeper</b>' + H0.sample() + '</div><button type="button" class="scores-keep__x" data-k="close">Close</button></div>';
    var ev = '<p class="scores-keep__ev"><b>' + esc(g.t.name) + ' vs ' + esc(g.opp) + '</b><span>' + esc(g.ev + (g.place ? ', ' + g.place : '')) + ' / ' + esc(g.field) + '</span></p>';
    var canUndo = hist[id] && hist[id].length;
    var foot = '<p class="scores-keep__saved" aria-live="polite">' + (g.at ? 'Saved on this phone at ' + clock(g.at) + '. The scoreboard is already updated.' : 'Every tap saves on this phone and updates the scoreboard.') + ' In the full build every family sees it within seconds.</p>';
    if (!unlocked()) {
      return top + '<div class="scores-keep__b">' + ev + '<form class="form scores-gate" id="skGate" novalidate><p>Coaches open the score keeper with a code. This is a sample site, so the demo code is <b>' + CODE + '</b>. In the full build each coach signs in with their own phone number.</p>' +
        H0.field('skCode', 'Coach code', 'text', 1, ' inputmode="numeric" autocomplete="off" maxlength="8"') + '<div><button class="btn btn--red" type="submit">Open the score keeper</button></div><p class="form__ok scores-gate__bad" id="skBad" role="alert">That code is not right. The demo code is ' + CODE + '.</p></form></div>';
    }
    if (g.s === 'up') {
      return top + '<div class="scores-keep__b">' + ev + '<div class="scores-keep__pre"><span class="scores-tag">' + g.day + '</span><b>' + g.time + '</b><span>' + g.field + '</span></div>' +
        '<div class="scores-keep__vs"><div>' + mark(g.t) + '<b>' + esc(g.t.name) + '</b></div><i>vs</i><div>' + omark(g) + '<b>' + esc(g.opp) + '</b></div></div>' +
        '<button type="button" class="btn btn--red scores-keep__big" data-k="start">Start the game</button>' +
        (canUndo ? '<button type="button" class="btn scores-keep__wide" data-k="undo">Undo last tap</button>' : '') + foot + '</div>';
    }
    if (g.s === 'final') {
      var r = res(g);
      return top + '<div class="scores-keep__b">' + ev + '<div class="scores-keep__done"><span class="scores-res scores-res--' + r.toLowerCase() + '">' + { W: 'Win', L: 'Loss', T: 'Tie' }[r] + '</span><b>' + g.a + ' to ' + g.o + '</b><p>' + esc(g.t.name) + ' ' + g.a + ', ' + esc(g.opp) + ' ' + g.o + '. Final saved, and the game moved to the Final list on the scoreboard.</p></div>' +
        '<div class="scores-keep__end"><button type="button" class="btn btn--ink" data-k="close">Done</button><button type="button" class="btn" data-k="reopen">Reopen the game</button></div>' + foot + '</div>';
    }
    return top + '<div class="scores-keep__b">' + ev +
      '<div class="scores-keep__now"><span class="scores-tag scores-tag--live">Live</span><b>' + halfLong(g.h) + '</b></div>' +
      kteam(g, 'a') + kteam(g, 'o') +
      '<div class="scores-keep__grid">' +
      '<div class="scores-keep__box"><span class="scores-keep__lab">Inning</span><div class="scores-keep__inn"><button type="button" class="scores-kb scores-kb--sm" data-k="half" data-d="-1" aria-label="Back a half inning"' + (g.h ? '' : ' disabled') + '>' + H0.I.back + '</button><b>' + half(g.h) + '</b><button type="button" class="scores-kb scores-kb--sm" data-k="half" data-d="1" aria-label="Next half inning"' + (g.h < 23 ? '' : ' disabled') + '>' + H0.I.arrow + '</button></div></div>' +
      '<div class="scores-keep__box"><span class="scores-keep__lab">Outs</span><div class="scores-keep__outs" role="group" aria-label="Outs">' + [1, 2, 3].map(function (n) { return '<button type="button" data-k="out" data-v="' + n + '" aria-pressed="' + (g.outs >= n) + '" aria-label="' + (n === 3 ? 'Third out, next half inning' : n === 1 ? '1 out' : n + ' outs') + '">' + n + '</button>'; }).join('') + '</div><small>The third out moves to the next half inning.</small></div>' +
      '<div class="scores-keep__box"><span class="scores-keep__lab">Runners</span><div class="scores-keep__dia" role="group" aria-label="Runners on base">' + [['2', 1, '2nd'], ['3', 2, '3rd'], ['1', 0, '1st']].map(function (x) { return '<button type="button" class="scores-keep__base scores-keep__base--' + x[0] + '" data-k="base" data-v="' + x[1] + '" aria-pressed="' + !!g.b[x[1]] + '" aria-label="Runner on ' + x[2] + '"><span>' + x[2] + '</span></button>'; }).join('') + '</div></div></div>' +
      '<div class="scores-keep__end"><button type="button" class="btn btn--red" data-k="final">End game: Final</button>' + (canUndo ? '<button type="button" class="btn" data-k="undo">Undo last tap</button>' : '') + '</div>' + foot + '</div>';
  }

  X.init.scores = function (H) {
    setH(H);
    var list = document.getElementById('skList'), sum = document.getElementById('skSum'), dlg = document.getElementById('skDlg'), kin = document.getElementById('skIn');
    if (!list || !dlg) return;
    var kid = null, back = null;
    function draw() {
      list.innerHTML = listHtml(); sum.innerHTML = sumHtml(all());
      document.querySelectorAll('[data-sa]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sa === F.age)); });
      document.querySelectorAll('[data-sr]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sr === F.reg)); });
      document.getElementById('skTeamRow').hidden = !F.team;
    }
    function kdraw(focusSel) {
      kin.innerHTML = kHtml(kid);
      var el = focusSel && kin.querySelector(focusSel);
      if (el && !el.disabled) el.focus({ preventScroll: true });
    }
    function kopen(id, from) {
      kid = id; back = from; kdraw();
      if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
      var f = kin.querySelector('#skCode') || kin.querySelector('[data-k="start"]') || kin.querySelector('[data-t="a"][data-d="1"]');
      if (f) f.focus({ preventScroll: true });
    }
    function kclose() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
    dlg.addEventListener('close', function () {
      var id = kid; kid = null; draw();
      var c = id && document.getElementById('g-' + id), b = c && (c.querySelector('[data-keep]') || c.querySelector('[data-fol]'));
      if (b) b.focus({ preventScroll: true });
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) { kclose(); return; }
      var b = e.target.closest('[data-k]'); if (!b || b.disabled || !kid) return;
      var k = b.dataset.k, d = +b.dataset.d || 0, v = +b.dataset.v || 0, sel = '[data-k="' + k + '"]' + (b.dataset.t ? '[data-t="' + b.dataset.t + '"]' : '') + (b.dataset.d ? '[data-d="' + b.dataset.d + '"]' : '') + (b.dataset.v ? '[data-v="' + b.dataset.v + '"]' : '');
      if (k === 'close') { kclose(); return; }
      if (k === 'undo') undo(kid);
      else save(kid, function (s) {
        if (k === 'start') { s.s = 'live'; s.a = 0; s.o = 0; s.h = 0; s.outs = 0; s.b = [0, 0, 0]; }
        else if (k === 'run') s[b.dataset.t] = Math.max(0, Math.min(99, s[b.dataset.t] + d));
        else if (k === 'half') { s.h = Math.max(0, Math.min(23, s.h + d)); s.outs = 0; s.b = [0, 0, 0]; }
        else if (k === 'out') { if (v === 3) { s.h = Math.min(23, s.h + 1); s.outs = 0; s.b = [0, 0, 0]; } else s.outs = s.outs === v ? v - 1 : v; }
        else if (k === 'base') s.b[v] = s.b[v] ? 0 : 1;
        else if (k === 'final') s.s = 'final';
        else if (k === 'reopen') s.s = 'live';
      });
      kdraw(k === 'start' ? '[data-t="a"][data-d="1"]' : k === 'final' ? '[data-k="close"]' : k === 'reopen' ? '[data-k="final"]' : k === 'undo' ? '[data-k="undo"]' : sel);
      if (!kin.contains(document.activeElement)) { var c = kin.querySelector('[data-k="close"]'); if (c) c.focus({ preventScroll: true }); }
      list.innerHTML = listHtml(); sum.innerHTML = sumHtml(all());
    });
    dlg.addEventListener('submit', function (e) {
      if (e.target.id !== 'skGate') return;
      e.preventDefault();
      var c = document.getElementById('skCode');
      if (c.value.trim() === CODE) { unlock(); kdraw(); var f = kin.querySelector('[data-k="start"]') || kin.querySelector('[data-t="a"][data-d="1"]'); if (f) f.focus({ preventScroll: true }); }
      else { c.classList.add('bad'); document.getElementById('skBad').classList.add('on'); c.focus(); }
    });
    document.getElementById('main').addEventListener('click', function (e) {
      if (e.target.closest('#skDlg')) return;
      var b;
      if ((b = e.target.closest('[data-keep]'))) { kopen(b.dataset.keep, b); return; }
      if ((b = e.target.closest('[data-fol]'))) {
        var id = b.dataset.fol, f = fols(), i = f.indexOf(id), gid = b.closest('.scores-bug') ? b.closest('.scores-bug').id : '';
        if (i > -1) f.splice(i, 1); else f.push(id);
        H.sset(FKEY, f); draw();
        /* the card moves (pinned to Your teams, or back to its group): keep focus on it and bring it into view */
        var nc = gid && document.getElementById(gid), nb = nc && nc.querySelector('[data-fol]'); if (nb) { nb.focus({ preventScroll: true }); nc.scrollIntoView({ block: 'center' }); }
        return;
      }
      if ((b = e.target.closest('[data-sa]'))) { F.age = b.dataset.sa; draw(); return; }
      if ((b = e.target.closest('[data-sr]'))) { F.reg = b.dataset.sr; draw(); return; }
      if (e.target.closest('#skAllTeams')) { F.team = ''; draw(); return; }
      if (e.target.closest('#skAllFin')) { F.allFin = true; draw(); var h = document.getElementById('skFinal'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } return; }
      if (e.target.closest('#skRefresh')) { draw(); document.getElementById('skChecked').textContent = 'Checked at ' + clock(Date.now()); return; }
      if (e.target.closest('#skReset')) { H.sset(KEY, {}); hist = {}; draw(); document.getElementById('skResetMsg').textContent = 'Back to the sample scores.'; }
    });
    /* arriving from the home strip: show the game the visitor tapped */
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
    var live = L.filter(function (g) { return g.s === 'live'; }).sort(function (a, b) { return f(a) - f(b) || byAge(a, b); });
    var up = L.filter(function (g) { return g.s === 'up'; }).sort(function (a, b) { return f(a) - f(b) || byTime(a, b); });
    var fin = L.filter(function (g) { return g.s === 'final'; }).sort(function (a, b) { return f(a) - f(b) || byLatest(a, b); });
    return live.concat(up, fin).slice(0, n);
  }
  /* home page: one scrollable row of up to 6 games */
  X.blocks.scoresStrip = function (H) {
    setH(H);
    var L = all(), rec = recs(L), fol = fols(), live = L.filter(function (g) { return g.s === 'live'; }).length, teams = {};
    L.forEach(function (g) { teams[g.t.id] = 1; });
    return '<section class="sec sec--tight scores-home" aria-label="Scores this weekend"><div class="wrap"><div class="scores-home__head"><div><p class="kicker">This weekend</p>' +
      '<h2 class="disp">AF <span class="wm">scores.</span> ' + H.sample('Sample weekend') + '</h2>' +
      '<p class="scores-home__sub"><b>' + Object.keys(teams).length + '</b> teams playing / <b>' + live + '</b> live now / <b>' + tally(L).txt + '</b> so far</p></div>' +
      '<a class="more" href="scores.html">All scores ' + H.I.arrow + '</a></div></div>' +
      '<div class="scores-row">' + pickForStrip(L, 6).map(function (g) { return card(g, rec, fol, true); }).join('') + '</div></section>';
  };
  /* team page: this team's games this weekend, or nothing when the team is not in the sample */
  X.blocks.teamScores = function (H, t) {
    setH(H);
    if (!t) return '';
    var L = all(), mine = L.filter(function (g) { return g.t.id === t.id; }).sort(byTime);
    if (!mine.length) return '';
    var rec = recs(L), fol = fols();
    return '<div class="scores-team"><div class="blk__top"><h2 class="agehead" style="margin:0">This weekend</h2>' + H.sample('Sample weekend') + '</div>' +
      '<div class="scores-team__list">' + mine.map(function (g) { return card(g, rec, fol, true); }).join('') + '</div>' +
      '<p class="mt"><a class="more" href="scores.html?t=' + esc(t.id) + '">Scores and score keeper ' + H.I.arrow + '</a></p></div>';
  };
})();
