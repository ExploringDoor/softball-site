/* Scores and schedule (scores.html) and tournament pages with pools, standings and a bracket (tournament.html?e=EVENT&a=AGE).
   Two kinds of tournament live here:
   REAL: the fall 2026 Island Fastpitch tournaments in js/fall-2026.js (ids start with "u"). Every pool game, standing,
     bracket and score is Empire's actual result, read from the public USSSA tournament pages. No player stats.
   SAMPLE: the 2027 schedule in data.js and anything a coach adds. Opponents are "Demo" teams and the scores and player
     lines are made up from a fixed plan (no randomness), so every visit shows the same thing.
   In the full build finals also come from GameChanger after the last out. Nothing animates, no timers. */
(function () {
  'use strict';
  var X = window.EMPIRE_EXT = window.EMPIRE_EXT || {};
  X.pages = X.pages || {}; X.init = X.init || {}; X.blocks = X.blocks || {};

  var FALL = window.EMPIRE_FALL || { events: [] };
  FALL.events.forEach(function (e) { e.real = true; });
  var DEMO = [['Blue', '#2f6db5'], ['Gray', '#7d8995'], ['Green', '#2f8a55'], ['Orange', '#e2782a'], ['Maroon', '#7a2234'], ['Teal', '#23898a'], ['Purple', '#6a4ca0'], ['Crimson', '#b3243a'], ['Navy', '#1f3a68'], ['Silver', '#aeb6bf']];
  var EMP_STR = { 'white-16u-elite': 4 };
  var POOL_TIMES = ['8:00 AM', '10:15 AM', '12:30 PM'], SLOTS = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
  var ROUND = { qf: 'Quarterfinal', sf: 'Semifinal', f: 'Championship' };
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var H0 = null, esc = function (s) { return String(s); }, CACHE = {};
  function setH(H) { if (!H0) { H0 = H; esc = H.esc; } }

  /* ---------- data ---------- */
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; return h; }
  function today() { var n = new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }
  function events() { return FALL.events.concat(H0.EV()).slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; }); }
  function evById(id) { return events().filter(function (e) { return e.id === id; })[0]; }
  function isFinal(e) { return e.real || e.end < today(); }
  function dayName(s) { var a = H0.ymd(s), d = new Date(a.y, a.m, a.d); return DAYS[d.getDay()] + ', ' + H0.MON[a.m] + ' ' + a.d; }
  function dayShort(s) { var a = H0.ymd(s), d = new Date(a.y, a.m, a.d); return DAYS[d.getDay()]; }
  function dates(e) { var a = H0.ymd(e.start), b = H0.ymd(e.end); return H0.MONTH[a.m] + ' ' + a.d + (e.end === e.start ? '' : ' to ' + (a.m === b.m ? '' : H0.MONTH[b.m] + ' ') + b.d) + ', ' + a.y; }
  function ages(e) {
    if (e.real) return e.divs.map(function (d) { return d.age; }).sort(function (a, b) { return parseInt(b, 10) - parseInt(a, 10); });
    var out = []; e.teams.forEach(function (id) { var t = H0.team(id); if (t && out.indexOf(t.age) < 0) out.push(t.age); }); return out.sort(function (a, b) { return parseInt(b, 10) - parseInt(a, 10); }); }
  function short(n) { return String(n).replace(/^Empire /, ''); }

  function runs(seed, str) { return Math.max(0, (seed % 6) + str - 1); }
  function lineOf(g) {
    var n = g.inn, h = hash(g.key + 'line');
    function split(r, seed) { var a = []; for (var i = 0; i < n; i++) a.push(0); for (var k = 0; k < r; k++) { seed = (seed * 37 + 11) % 997; a[seed % n]++; } return a; }
    return { a: split(g.as, h), b: split(g.bs, h + 7) };
  }
  function play(g, d, bracket) {
    var A = g.a, B = g.b; if (!A || !B) return;
    var h = hash(d.key + '#' + g.n), a = runs(h, A.str), b = runs(Math.floor(h / 7), B.str);
    if (a === b && (bracket || h % 4)) { if (A.str >= B.str) a++; else b++; g.extra = bracket; }
    g.as = a; g.bs = b; g.inn = Math.abs(a - b) >= 8 ? 5 : g.extra ? 8 : 7; g.done = true;
    g.w = a > b ? A : b > a ? B : null; g.l = g.w ? (g.w === A ? B : A) : null;
    g.line = lineOf(g);
  }
  function rank(list, rec) {
    return list.slice().sort(function (x, y) {
      var a = rec[x.key], b = rec[y.key];
      return (b.w + b.t / 2) - (a.w + a.t / 2) || a.ra - b.ra || b.rd - a.rd || x.name.localeCompare(y.name);
    });
  }
  /* one age division at one tournament: 8 teams in two pools of 4, a round robin, then an 8 team bracket */
  function division(e, age) {
    var key = e.id + '-' + age; if (CACHE[key]) return CACHE[key];
    var emp = H0.D.teams.filter(function (t) { return t.age === age && e.teams.indexOf(t.id) > -1; });
    var off = hash(key) % DEMO.length, demos = [];
    for (var i = 0; demos.length < 8 - emp.length; i++) {
      var c = DEMO[(off + i) % DEMO.length];
      demos.push({ key: 'd' + c[0], name: 'Demo ' + c[0] + ' ' + age, color: c[1], emp: false, str: 1 + hash(key + c[0]) % 4 });
    }
    var A = [], Bp = [];
    emp.forEach(function (t, i) { (i % 2 ? Bp : A).push({ key: t.id, name: t.name, tid: t.id, emp: true, str: EMP_STR[t.id] || 3, sw: t.color }); });
    demos.forEach(function (t) { (A.length < 4 && (A.length <= Bp.length || Bp.length >= 4) ? A : Bp).push(t); });
    var d = { key: key, e: e, age: age, pools: { A: A, B: Bp }, games: [], fin: isFinal(e), emp: emp };
    var n = 1, day1 = e.start, day2 = e.end;
    SLOTS.forEach(function (pairs, s) {
      ['A', 'B'].forEach(function (p, pi) {
        pairs.forEach(function (pr, k) {
          d.games.push({ n: n++, key: key + '-' + p + s + k, kind: 'pool', pool: p, day: day1, time: POOL_TIMES[s], field: 1 + pi * 2 + k, a: d.pools[p][pr[0]], b: d.pools[p][pr[1]] });
        });
      });
    });
    d.rec = {};
    A.concat(Bp).forEach(function (t) { d.rec[t.key] = { w: 0, l: 0, t: 0, rs: 0, ra: 0, rd: 0 }; });
    if (d.fin) {
      d.games.forEach(function (g) {
        play(g, d, false);
        var ra = d.rec[g.a.key], rb = d.rec[g.b.key];
        ra.rs += g.as; ra.ra += g.bs; rb.rs += g.bs; rb.ra += g.as;
        ra.rd += Math.max(-7, Math.min(7, g.as - g.bs)); rb.rd += Math.max(-7, Math.min(7, g.bs - g.as));
        if (!g.w) { ra.t++; rb.t++; } else if (g.w === g.a) { ra.w++; rb.l++; } else { rb.w++; ra.l++; }
      });
      d.seeds = rank(A.concat(Bp), d.rec);
    }
    d.standings = { A: d.fin ? rank(A, d.rec) : A, B: d.fin ? rank(Bp, d.rec) : Bp };
    var S = d.seeds || [], seed = function (k) { return S[k - 1] || null; };
    var qf = [[1, 8, 1], [4, 5, 2], [2, 7, 3], [3, 6, 4]];
    var br = qf.map(function (q) { return { n: n++, key: key + '-qf' + q[0], kind: 'qf', day: day2, time: '8:00 AM', field: q[2], a: seed(q[0]), b: seed(q[1]), sa: q[0], sb: q[1] }; });
    br.push({ n: n++, key: key + '-sf1', kind: 'sf', day: day2, time: '10:30 AM', field: 1, from: [br[0], br[1]] });
    br.push({ n: n++, key: key + '-sf2', kind: 'sf', day: day2, time: '10:30 AM', field: 2, from: [br[2], br[3]] });
    br.push({ n: n++, key: key + '-f', kind: 'f', day: day2, time: '1:00 PM', field: 1, from: [br[4], br[5]] });
    br.forEach(function (g) {
      if (g.from) { g.a = g.from[0].w || null; g.b = g.from[1].w || null; }
      if (d.fin) { play(g, d, true); if (g.a) g.sa = S.indexOf(g.a) + 1; if (g.b) g.sb = S.indexOf(g.b) + 1; }
    });
    d.bracket = br; d.games = d.games.concat(br);
    var F = br[6]; d.champ = F.w || null; d.runner = F.l || null;
    return (CACHE[key] = d);
  }
  function finish(d, t) {
    if (!d.fin) return '';
    if (d.champ === t) return 'Champions';
    if (d.runner === t) return 'Runner up';
    if (d.bracket[4].l === t || d.bracket[5].l === t) return 'Semifinal';
    return 'Quarterfinal';
  }
  function recTxt(d, t) {
    var w = 0, l = 0, ti = 0;
    d.games.forEach(function (g) { if (!g.done || (g.a !== t && g.b !== t)) return; if (!g.w) ti++; else if (g.w === t) w++; else l++; });
    return w + '-' + l + (ti ? '-' + ti : '');
  }
  /* every Empire game at one tournament, seen from Empire's side */
  function empGames(e) {
    var out = [];
    if (e.real) {
      ages(e).forEach(function (age) {
        var d = rdiv(e, age);
        d.games.forEach(function (g) {
          if (!g.a || !g.b) return; /* a bracket game whose feeder was never scored: no opponent to show */
          [g.a, g.b].forEach(function (s, i) { if (s.emp) out.push({ g: g, d: d, us: s, them: i ? g.a : g.b, mine: i ? g.bs : g.as, theirs: i ? g.as : g.bs }); });
        });
      });
      return out.sort(function (x, y) { return x.g.day < y.g.day ? -1 : x.g.day > y.g.day ? 1 : mins(x.g.time) - mins(y.g.time) || x.g.n - y.g.n; });
    }
    ages(e).forEach(function (age) {
      var d = division(e, age);
      d.games.forEach(function (g) {
        [g.a, g.b].forEach(function (s, i) {
          if (s && s.emp) out.push({ g: g, d: d, us: s, them: i ? g.a : g.b, mine: i ? g.bs : g.as, theirs: i ? g.as : g.bs });
        });
      });
      if (!d.fin) d.emp.forEach(function (t) { out.push({ g: d.bracket[0], d: d, us: { key: t.id, name: t.name, tid: t.id, emp: true, sw: t.color }, them: null, bracketDay: true }); });
    });
    return out.sort(function (x, y) { return x.g.day < y.g.day ? -1 : x.g.day > y.g.day ? 1 : mins(x.g.time) - mins(y.g.time) || x.g.n - y.g.n; });
  }
  function mins(t) { var m = /(\d+):(\d+)\s*(AM|PM)/.exec(t || ''); return m ? (+m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + +m[2] : 0; }

  /* ---------- real fall results: one age division at one USSSA tournament ---------- */
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* "Empire Express White 18u" -> "white-18u", the same shape as the site's team ids, so Black 13u and Gold 12u link to their pages */
  function rkey(n) {
    var s = String(n || '').toLowerCase().replace(/^.*empire express\s*/, ''), c = (/(white|black|gold)/.exec(s) || [])[1], a = (/(\d+u|hs)\b/.exec(s) || [])[1];
    return c && a ? c + '-' + a : s.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function rshort(k) { var m = /^(white|black|gold)-(\d+u|hs)$/.exec(k); return m ? 'Empire ' + cap(m[1]) + ' ' + (m[2] === 'hs' ? 'HS' : m[2]) : 'Empire ' + k; }
  function mkSide(n) {
    var emp = /empire express/i.test(n), k = emp ? rkey(n) : '';
    return { key: n, name: n, emp: emp, rk: k, tid: emp && H0.team(k) ? k : '', sname: emp ? rshort(k) : n, color: DEMO[hash(n) % DEMO.length][1], letter: (n.replace(/[^A-Za-z0-9]/g, '').charAt(0) || '?').toUpperCase() };
  }
  function settle(g) {
    g.done = g.as != null && g.bs != null && !!g.a && !!g.b;
    g.w = g.done ? (g.as > g.bs ? g.a : g.bs > g.as ? g.b : null) : null;
    g.l = g.w ? (g.w === g.a ? g.b : g.a) : null;
  }
  function rdiv(e, age) {
    var key = e.id + '-' + age; if (CACHE[key]) return CACHE[key];
    var src = e.divs.filter(function (x) { return x.age === age; })[0]; if (!src) return null;
    var d = { key: key, e: e, age: age, label: src.label, real: true, fin: true, sides: {}, games: [], brs: [] }, n = 0;
    var S = function (nm) { return nm ? d.sides[nm] || (d.sides[nm] = mkSide(nm)) : null; };
    src.pools.forEach(function (p) {
      p.g.forEach(function (r) { n++; var g = { n: n, id: 'g' + n, key: key + '-p' + n, kind: 'pool', pool: p.p, day: r[0], time: r[1], field: r[2], a: S(r[3]), b: S(r[5]), as: r[4], bs: r[6], real: true }; settle(g); d.games.push(g); });
    });
    d.pools = src.pools.map(function (p) {
      return { p: p.p, st: p.st.map(function (r) { return { s: S(r[0]), w: r[1], l: r[2], t: r[3] }; }), games: d.games.filter(function (g) { return g.pool === p.p; }) };
    });
    var multi = src.br.length > 1;
    src.br.forEach(function (b, bi) {
      var by = {}, list = b.g.slice().sort(function (x, y) { return x[0] - y[0]; }).map(function (r) {
        var g = { num: r[0], kind: 'br', br: b.n, bi: bi, day: r[6], time: r[7], field: r[8], as: r[3], bs: r[4], real: true, refs: [null, null], from: [] };
        [r[1], r[2]].forEach(function (lab, i) { var m = /^WG-(\d+)$/.exec(lab || ''); if (m) g.refs[i] = +m[1]; else g[i ? 'b' : 'a'] = S(lab); });
        [r[9], r[10]].forEach(function (t, i) { if (t) g[i ? 'b' : 'a'] = S(t); });
        return (by[g.num] = g);
      });
      list.forEach(function (g) {
        g.refs.forEach(function (k, i) { var f = k && by[k]; if (!f) return; g.from.push(f); f.to = g; if (!g[i ? 'b' : 'a']) g[i ? 'b' : 'a'] = f.w || null; });
        g.round = 1 + Math.max.apply(null, [0].concat(g.from.map(function (f) { return f.round; })));
        settle(g);
      });
      var R = Math.max.apply(null, [1].concat(list.map(function (g) { return g.round; })));
      var rn = function (r) { return r === R ? 'Final' : r === R - 1 ? 'Semifinal' : r === R - 2 ? 'Quarterfinal' : 'Round ' + r; };
      list.forEach(function (g) {
        n++; g.n = n; g.id = 'b' + (bi + 1) + '-' + g.num; g.key = key + '-' + g.id; g.rname = rn(g.round); g.rlabel = (multi ? b.n + ' ' : '') + g.rname;
        g.isFinal = !g.to && g.round === R;
      });
      d.brs.push({ name: b.n, games: list, R: R, rn: rn, final: list.filter(function (g) { return g.isFinal; })[0] || null });
      d.games = d.games.concat(list);
    });
    /* the host's posted placings win: a tied final (Diamonds 18U, 7 to 7) or a host that crowns another bracket
       (Toys for Tots 18U) cannot be read off the drawing. Only with no placings posted does the Bracket A final decide. */
    var F0 = d.brs[0] && d.brs[0].final, known = function (nm) { return nm && d.sides[nm] ? d.sides[nm] : null; };
    d.champ = known(src.top[0]) || (F0 && F0.done ? F0.w : null);
    d.runner = known(src.top[1]) || (F0 && F0.done ? F0.l : null);
    d.third = known(src.top[2]);
    return (CACHE[key] = d);
  }
  /* how far one Empire team went, from the brackets themselves */
  function rfinish(d, s) {
    if (d.champ === s) return 'Champions';
    if (d.runner === s) return 'Runner up';
    if (d.third === s) return 'Third place';
    var mine = d.games.filter(function (g) { return g.kind === 'br' && (g.a === s || g.b === s); });
    if (!mine.length) return 'Pool play';
    var g = mine[mine.length - 1];
    if (!g.done) return g.br;
    if (g.isFinal) return g.w === s ? g.br + ' champions' : g.br + ' runner up';
    return g.w === s ? g.br : 'Out in ' + (/^Round/.test(g.rname) ? '' : 'the ') + g.rname.toLowerCase();
  }
  function divOf(e, age) { return e.real ? rdiv(e, age) : division(e, age); }
  function finOf(d, s) { return d.real ? rfinish(d, s) : finish(d, s); }
  function skey(s) { return s.rk || s.tid || s.key; }
  function empSides(d) {
    if (d.real) return Object.keys(d.sides).map(function (k) { return d.sides[k]; }).filter(function (s) { return s.emp; }).sort(function (a, b) { return a.sname.localeCompare(b.sname); });
    return d.pools.A.concat(d.pools.B).filter(function (s) { return s.emp; });
  }
  function hasTeam(e, tf) { return !tf || empGames(e).some(function (x) { return skey(x.us) === tf; }); }

  /* ---------- sample player lines for teams with a roster on the site ---------- */
  function initial(n) { var p = n.split(' '); return p[0] + ' ' + (p[1] || '').charAt(0) + '.'; }
  function spread(total, n, seed, cap) {
    var a = []; for (var i = 0; i < n; i++) a.push(0);
    var guard = 0; while (total > 0 && guard++ < 500) { seed = (seed * 37 + 11) % 997; var k = seed % n; if (!cap || a[k] < cap[k]) { a[k]++; total--; } }
    return a;
  }
  function box(x) {
    var r = H0.roster(x.us.tid); if (!r.length) return null;
    var h = hash(x.g.key + x.us.key), n = Math.min(10, r.length), off = h % r.length, lu = [];
    for (var i = 0; i < n; i++) lu.push(r[(off + i) % r.length]);
    var ab = lu.map(function (p, i) { return x.g.inn <= 5 ? 2 + (h + i) % 2 : 3 + ((h >> i) & 1) * (i < 4 ? 1 : 0); });
    var hits = spread(Math.min(x.mine + 1 + h % 4, ab.reduce(function (s, v) { return s + v; }, 0)), n, h + 3, ab);
    var rr = spread(x.mine, n, h + 5, lu.map(function () { return 3; }));
    var rbi = spread(Math.max(0, x.mine - h % 2), n, h + 9, lu.map(function () { return 4; }));
    var bb = lu.map(function (p, i) { return (h + i * 7) % 5 === 0 ? 1 : 0; });
    var so = lu.map(function (p, i) { return Math.min(ab[i] - hits[i], (h + i * 3) % 3 === 0 ? 1 : 0); });
    var bat = lu.map(function (p, i) { return [initial(p.name), ab[i], rr[i], hits[i], rbi[i], bb[i], so[i]]; });
    var ps = r.filter(function (p) { return p.pos.indexOf('P') > -1; }); if (!ps.length) ps = [r[0]];
    var p1 = ps[h % ps.length], p2 = ps.length > 1 ? ps[(h + 1) % ps.length] : null, inn = x.g.inn;
    var two = p2 && inn > 5, oh = x.theirs + 2 + h % 3, r2 = two && x.theirs ? 1 : 0, r1 = x.theirs - r2;
    var pit = [[initial(p1.name), two ? inn - 2 : inn, two ? oh - 1 : oh, r1, r1 - (h % 2 && r1 > 1 ? 1 : 0), h % 3, 3 + h % 6]];
    if (two) pit.push([initial(p2.name), 2, 1, r2, r2, 0, 1 + h % 2]);
    return { bat: bat, pit: pit };
  }

  /* ---------- pieces ---------- */
  var GC = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>';
  var CUP = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 8h28v10c0 9-6 16-14 16S18 27 18 18z" fill="currentColor"/><path d="M18 12H9v4c0 7 5 11 11 11M46 12h9v4c0 7-5 11-11 11" fill="none" stroke="currentColor" stroke-width="4"/><path d="M28 33h8v9h-8zM20 46h24v8H20z" fill="currentColor"/></svg>';
  function mark(s) {
    if (!s) return '<span class="sk-mk sk-mk--tbd" aria-hidden="true">?</span>';
    if (s.emp) return '<span class="sk-mk sk-mk--emp" aria-hidden="true"><img src="img/icon.png" alt="" loading="lazy"></span>';
    return '<span class="sk-mk" style="background:' + s.color + '" aria-hidden="true">' + esc(s.letter || 'D') + '</span>';
  }
  function tName(s, link, nm) { var t = esc(nm || s.name); return s.emp && link && s.tid ? '<a href="team.html?t=' + esc(s.tid) + '">' + t + '</a>' : t; }
  function round(g) { return g.kind === 'pool' ? 'Pool ' + g.pool : g.kind === 'br' ? g.rlabel : ROUND[g.kind]; }
  function fieldTxt(g) { return g.real ? g.field : 'Field ' + g.field; }
  function innTxt(g, sep) { return g.inn && g.inn !== 7 ? sep + g.inn + ' inn' : ''; }
  function anchor(g) { return g.id || 'g' + g.n; }
  function lineHtml(x) {
    var g = x.g, L = g.line, us = x.us === g.a ? L.a : L.b, them = x.us === g.a ? L.b : L.a, cols = '';
    for (var i = 1; i <= g.inn; i++) cols += '<th>' + i + '</th>';
    var row = function (nm, r, tot) { return '<tr><th>' + esc(nm) + '</th>' + r.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '<td class="sk-ls__t">' + tot + '</td></tr>'; };
    var b = box(x), out = '<div class="sk-ls__w"><table class="sk-ls"><thead><tr><th><span class="vh">Team</span></th>' + cols + '<th>R</th></tr></thead><tbody>' +
      row(short(x.us.name), us, x.mine) + row(x.them ? x.them.name.replace(/^Demo /, '') : 'Opponent', them, x.theirs) + '</tbody></table></div>';
    if (b) {
      out += '<div class="sk-ls__w"><table class="sk-ls sk-ls--b"><thead><tr><th>Batting</th><th>AB</th><th>R</th><th>H</th><th>RBI</th><th>BB</th><th>SO</th></tr></thead><tbody>' +
        b.bat.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + r.slice(1).join('</td><td>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="sk-ls__w"><table class="sk-ls sk-ls--b"><thead><tr><th>Pitching</th><th>IP</th><th>H</th><th>R</th><th>ER</th><th>BB</th><th>SO</th></tr></thead><tbody>' +
        b.pit.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + r.slice(1).join('</td><td>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="sk-ls__n">Player lines added from the coach\'s GameChanger box score after the game. ' + H0.sample('Sample stats') + '</p>';
    } else out += '<p class="sk-ls__n">Player stats show here once the coach\'s GameChanger box score is in.</p>';
    return '<details class="sk-box"><summary>Box score</summary>' + out + '</details>';
  }
  function say(x) {
    var g = x.g, us = x.us.sname || x.us.name;
    if (!g.done) return us + (x.them ? ' versus ' + x.them.name : '') + ', ' + (g.real ? 'score not posted' : dayShort(g.day) + ' ' + g.time) + ', ' + fieldTxt(g) + ', ' + round(g);
    return us + ' ' + x.mine + ', ' + x.them.name + ' ' + x.theirs + ', final, ' + round(g);
  }
  function card(x, mini) {
    var g = x.g, done = g.done, r = done ? (x.mine > x.theirs ? 'w' : x.mine < x.theirs ? 'l' : 't') : '';
    var src = g.real ? '<span class="sk-gc">USSSA</span>' : '<span class="sk-gc">' + GC + 'GameChanger</span>';
    var bar = '<div class="sk-bar">' + (done ? '<span class="sk-tag sk-tag--fin">Final' + innTxt(g, ', ') + '</span>' : '<span class="sk-tag">' + (g.real ? 'Score not posted' : dayShort(g.day) + ' ' + g.time) + '</span>') +
      '<span class="sk-rd">' + round(g) + (done ? '' : ' / ' + fieldTxt(g)) + '</span>' +
      (done ? src + '<span class="sk-res sk-res--' + r + '">' + { w: 'Win', l: 'Loss', t: 'Tie' }[r] + '</span>' : '') + '</div>';
    var rows = '<div class="sk-row' + (r === 'w' ? ' is-win' : '') + '">' + mark(x.us) + '<span class="sk-nm">' + tName(x.us, !mini, x.us.sname) + '</span>' + (done ? '<b class="sk-r">' + x.mine + '</b>' : '') + '</div>' +
      '<div class="sk-row' + (r === 'l' ? ' is-win' : '') + '">' + mark(x.them) + '<span class="sk-nm' + (x.them ? '' : ' sk-nm--tbd') + '">' + (x.them ? tName(x.them, !mini) : 'Set after pool play') + '</span>' + (done ? '<b class="sk-r">' + x.theirs + '</b>' : '') + '</div>';
    if (mini) return '<a class="sk sk--mini" href="tournament.html?e=' + esc(x.d.e.id) + '&a=' + esc(x.d.age) + '#' + anchor(g) + '" aria-label="' + esc(say(x)) + '">' + bar + rows + '</a>';
    return '<article class="sk" id="sk-' + esc(g.key + x.us.key).replace(/[^A-Za-z0-9_-]/g, '') + '" aria-label="' + esc(say(x)) + '">' + bar + rows + (done && !g.real ? lineHtml(x) : '') + '</article>';
  }
  function bracketDayCard(x) {
    return '<article class="sk sk--bd"><div class="sk-bar"><span class="sk-tag">' + dayShort(x.g.day) + ' from 8:00 AM</span><span class="sk-rd">Bracket play</span></div>' +
      '<div class="sk-row">' + mark(x.us) + '<span class="sk-nm">' + tName(x.us, true) + '</span></div><p class="sk-bd">Seeds, opponents and times are set after pool play ends. They post here and on the bracket that night.</p></article>';
  }

  /* ---------- the bracket, laid out like the STS brackets: cards placed by round, joined by elbow lines ---------- */
  var CW = 224, CH = 128, GAPX = 46, GAPY = 18, TOP = 34;
  function bside(s, seed, score, win, from) {
    var cls = 'bk-side' + (win ? ' is-win' : '') + (s && s.emp ? ' is-emp' : '') + (s ? '' : ' is-tbd');
    return '<div class="' + cls + '"><span class="bk-seed">' + (seed ? seed : '') + '</span><span class="bk-nm">' + (s ? esc(s.name) : esc(from)) + '</span><b class="bk-sc">' + (score == null ? '' : score) + '</b></div>';
  }
  function bcard(d, g, x, y) {
    var fa = g.from ? 'Winner of Game ' + g.from[0].n : 'Seed ' + g.sa, fb = g.from ? 'Winner of Game ' + g.from[1].n : 'Seed ' + g.sb;
    var foot = g.done ? '<span class="bk-fin">Final' + (g.inn !== 7 ? ' / ' + g.inn + ' inn' : '') + '</span> / Field ' + g.field : dayShort(g.day) + ' ' + g.time + ' / Field ' + g.field;
    var lab = 'Game ' + g.n + ', ' + ROUND[g.kind] + '. ' + (g.a ? g.a.name : fa) + (g.done ? ' ' + g.as : '') + ', ' + (g.b ? g.b.name : fb) + (g.done ? ' ' + g.bs : '') + '. ' + (g.done ? 'Final.' : foot + '.');
    return '<div class="bk-m' + (g.kind === 'f' ? ' bk-m--f' : '') + '" id="g' + g.n + '" role="group" aria-label="' + esc(lab) + '" style="left:' + x + 'px;top:' + y + 'px">' +
      '<div class="bk-top"><span>Game ' + g.n + '</span><span class="bk-kind">' + ROUND[g.kind] + '</span></div>' +
      bside(g.a, g.done || g.kind === 'qf' ? g.sa : 0, g.done ? g.as : null, g.done && g.w === g.a, fa) +
      bside(g.b, g.done || g.kind === 'qf' ? g.sb : 0, g.done ? g.bs : null, g.done && g.w === g.b, fb) +
      '<div class="bk-foot">' + foot + '</div></div>';
  }
  function bracketHtml(d) {
    var br = d.bracket, pos = {}, rowH = CH + GAPY;
    br.slice(0, 4).forEach(function (g, i) { pos[g.n] = { x: 0, y: TOP + i * rowH }; });
    [4, 5].forEach(function (k, i) { var a = pos[br[i * 2].n], b = pos[br[i * 2 + 1].n]; pos[br[k].n] = { x: CW + GAPX, y: (a.y + b.y) / 2 }; });
    pos[br[6].n] = { x: 2 * (CW + GAPX), y: (pos[br[4].n].y + pos[br[5].n].y) / 2 };
    var W = 3 * CW + 2 * GAPX, Ht = TOP + 4 * rowH, paths = '';
    br.forEach(function (g) {
      (g.from || []).forEach(function (f) {
        var p = pos[f.n], q = pos[g.n], x1 = p.x + CW, y1 = p.y + CH / 2, x2 = q.x, y2 = q.y + CH / 2, mx = x1 + GAPX / 2;
        var hot = d.fin && f.w && f.w.emp;
        paths += '<path class="bk-ln' + (hot ? ' bk-ln--emp' : '') + '" d="M' + x1 + ',' + y1 + ' H' + mx + ' V' + y2 + ' H' + x2 + '"/>';
      });
    });
    var heads = [['Quarterfinals', 0], ['Semifinals', 1], ['Championship', 2]].map(function (h) { return '<span class="bk-head" style="left:' + h[1] * (CW + GAPX) + 'px;width:' + CW + 'px">' + h[0] + '</span>'; }).join('');
    return '<div class="bk-scroll" tabindex="0" aria-label="' + esc(d.age + ' bracket') + '"><div class="bk-canvas" style="width:' + W + 'px;height:' + Ht + 'px"><svg width="' + W + '" height="' + Ht + '" aria-hidden="true">' + paths + '</svg>' + heads +
      br.map(function (g) { return bcard(d, g, pos[g.n].x, pos[g.n].y); }).join('') + '</div></div>';
  }

  /* a real USSSA bracket of any size: each game sits in its round's column, level with the games that feed it */
  function rbcard(b, g, x, y) {
    var lab = function (i) { var s = i ? g.b : g.a; return s ? (s.emp ? s.sname : s.name) : g.refs[i] ? 'Winner of Game ' + g.refs[i] : 'Bye'; };
    var side = function (i) {
      var s = i ? g.b : g.a, sc = i ? g.bs : g.as, win = g.done && g.w === s && !!s;
      return '<div class="bk-side' + (win ? ' is-win' : '') + (s && s.emp ? ' is-emp' : '') + (s ? '' : ' is-tbd') + '"><span class="bk-seed"></span><span class="bk-nm">' + esc(lab(i)) + '</span><b class="bk-sc">' + (g.done ? sc : '') + '</b></div>';
    };
    var foot = (g.done ? '<span class="bk-fin">Final</span>' : 'No score') + (g.field ? ' / ' + esc(g.field) : '');
    var aria = 'Game ' + g.num + ', ' + g.rlabel + '. ' + lab(0) + (g.done ? ' ' + g.as : '') + ', ' + lab(1) + (g.done ? ' ' + g.bs : '') + '. ' + (g.done ? 'Final.' : 'Score not posted.');
    return '<div class="bk-m' + (g.isFinal ? ' bk-m--f' : '') + '" id="' + g.id + '" role="group" aria-label="' + esc(aria) + '" style="left:' + x + 'px;top:' + y + 'px">' +
      '<div class="bk-top"><span>Game ' + g.num + '</span><span class="bk-kind">' + esc(g.rname) + '</span></div>' + side(0) + side(1) +
      '<div class="bk-foot"><span>' + (g.day ? dayShort(g.day) + ' ' + esc(g.time) + ' / ' : '') + foot + '</span></div></div>';
  }
  function rbracketHtml(d, b) {
    var rowH = CH + GAPY, pos = {}, slot = 0;
    var place = function (g) {
      if (pos[g.num]) return pos[g.num].y;
      var ys = g.from.map(place), y = ys.length ? ys.reduce(function (s, v) { return s + v; }, 0) / ys.length : TOP + (slot++) * rowH;
      pos[g.num] = { x: (g.round - 1) * (CW + GAPX), y: y };
      return y;
    };
    b.games.filter(function (g) { return !g.to; }).forEach(place);
    b.games.forEach(place);
    var W = b.R * CW + (b.R - 1) * GAPX, Ht = TOP + slot * rowH, paths = '';
    b.games.forEach(function (g) {
      g.from.forEach(function (f) {
        var p = pos[f.num], q = pos[g.num], x1 = p.x + CW, y1 = p.y + CH / 2, x2 = q.x, y2 = q.y + CH / 2, mx = x1 + GAPX / 2;
        paths += '<path class="bk-ln' + (f.w && f.w.emp ? ' bk-ln--emp' : '') + '" d="M' + x1 + ',' + y1 + ' H' + mx + ' V' + y2 + ' H' + x2 + '"/>';
      });
    });
    var heads = '';
    for (var r = 1; r <= b.R; r++) { var hn = b.rn(r); heads += '<span class="bk-head" style="left:' + (r - 1) * (CW + GAPX) + 'px;width:' + CW + 'px">' + (r < b.R && /final$/.test(hn) ? hn + 's' : hn) + '</span>'; }
    return '<div class="bk-scroll" tabindex="0" aria-label="' + esc(d.age + ' ' + b.name) + '"><div class="bk-canvas" style="width:' + W + 'px;height:' + Ht + 'px"><svg width="' + W + '" height="' + Ht + '" aria-hidden="true">' + paths + '</svg>' + heads +
      b.games.map(function (g) { return rbcard(b, g, pos[g.num].x, pos[g.num].y); }).join('') + '</div></div>';
  }
  function rpoolTable(d, p) {
    var rf = {}, ra = {};
    p.games.forEach(function (g) { if (!g.done) return; [[g.a, g.as, g.bs], [g.b, g.bs, g.as]].forEach(function (z) { rf[z[0].key] = (rf[z[0].key] || 0) + z[1]; ra[z[0].key] = (ra[z[0].key] || 0) + z[2]; }); });
    return '<div class="tn-pool"><h3>' + (d.pools.length > 1 ? 'Pool ' + esc(p.p) : esc(d.label)) + '</h3><div class="tblwrap"><table class="tbl tn-tbl"><thead><tr><th>Team</th><th>W</th><th>L</th><th>T</th><th title="Runs scored">RS</th><th title="Runs allowed">RA</th></tr></thead><tbody>' +
      p.st.map(function (r, i) {
        return '<tr' + (r.s.emp ? ' class="is-emp"' : '') + '><td><b class="tn-n">' + (i + 1) + '</b>' + mark(r.s) + '<span>' + tName(r.s, true) + '</span></td><td>' + r.w + '</td><td>' + r.l + '</td><td>' + r.t + '</td><td>' + (rf[r.s.key] || 0) + '</td><td>' + (ra[r.s.key] || 0) + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
  }
  function rpoolGame(g) {
    var side = function (s, sc, win) { return '<div class="tn-side' + (win ? ' is-win' : '') + (s.emp ? ' is-emp' : '') + '">' + mark(s) + '<span>' + esc(s.name) + '</span>' + (g.done ? '<b>' + sc + '</b>' : '') + '</div>'; };
    return '<div class="tn-g' + (g.a.emp || g.b.emp ? ' tn-g--emp' : '') + '" id="' + g.id + '"><div class="tn-g__top"><span>' + esc(g.field) + '</span><span>' + (g.done ? '<b class="bk-fin">Final</b>' : 'Score not posted') + '</span></div>' +
      side(g.a, g.as, g.done && g.w === g.a) + side(g.b, g.bs, g.done && g.w === g.b) + '</div>';
  }

  function poolTable(d, p) {
    var list = d.standings[p];
    return '<div class="tn-pool"><h3>Pool ' + p + '</h3><div class="tblwrap"><table class="tbl tn-tbl"><thead><tr><th>Team</th><th>W</th><th>L</th><th>T</th><th title="Runs allowed">RA</th><th title="Run difference, 7 per game at most">RD</th>' + (d.fin ? '<th>Seed</th>' : '') + '</tr></thead><tbody>' +
      list.map(function (t) {
        var r = d.rec[t.key];
        return '<tr' + (t.emp ? ' class="is-emp"' : '') + '><td>' + mark(t) + tName(t, true) + '</td><td>' + r.w + '</td><td>' + r.l + '</td><td>' + r.t + '</td><td>' + r.ra + '</td><td>' + (r.rd > 0 ? '+' : '') + r.rd + '</td>' + (d.fin ? '<td>' + (d.seeds.indexOf(t) + 1) + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div></div>';
  }
  function poolGame(g) {
    var A = g.a, B = g.b, done = g.done;
    var side = function (s, sc, win) { return '<div class="tn-side' + (win ? ' is-win' : '') + (s.emp ? ' is-emp' : '') + '">' + mark(s) + '<span>' + esc(s.name) + '</span>' + (done ? '<b>' + sc + '</b>' : '') + '</div>'; };
    return '<div class="tn-g' + (A.emp || B.emp ? ' tn-g--emp' : '') + '" id="g' + g.n + '"><div class="tn-g__top"><span>Game ' + g.n + ' / Pool ' + g.pool + '</span><span>' + (done ? '<b class="bk-fin">Final' + (g.inn !== 7 ? ' / ' + g.inn + ' inn' : '') + '</b>' : g.time) + ' / Field ' + g.field + '</span></div>' +
      side(A, g.as, done && g.w === A) + side(B, g.bs, done && g.w === B) + '</div>';
  }

  /* ---------- scores.html ---------- */
  /* one menu for both: real fall teams by their USSSA names, and the site's 2027 teams */
  function teamList() {
    var seen = {}, out = [];
    FALL.events.forEach(function (e) { e.divs.forEach(function (dv) { var d = rdiv(e, dv.age); empSides(d).forEach(function (s) { if (!seen[s.rk]) { seen[s.rk] = 1; out.push({ k: s.rk, n: H0.team(s.rk) ? H0.team(s.rk).name : s.sname, fall: true }); } }); }); });
    H0.D.teams.forEach(function (t) { if (!seen[t.id]) { seen[t.id] = 1; out.push({ k: t.id, n: t.name, fall: false }); } });
    var age = function (k) { var m = /(\d+)u/.exec(k); return m ? +m[1] : /hs/.test(k) ? 19 : 0; };
    return out.sort(function (a, b) { return age(b.k) - age(a.k) || a.n.localeCompare(b.n); });
  }
  function teamName(k) { var t = teamList().filter(function (x) { return x.k === k; })[0]; return t ? t.n : ''; }
  function teamOpts(cur) {
    var L = teamList(), o = function (t) { return '<option value="' + esc(t.k) + '"' + (t.k === cur ? ' selected' : '') + '>' + esc(t.n) + '</option>'; };
    return '<option value="">All Empire teams</option><optgroup label="Fall 2026, real results">' + L.filter(function (t) { return t.fall; }).map(o).join('') + '</optgroup>' +
      '<optgroup label="2027 teams">' + L.filter(function (t) { return !t.fall; }).map(o).join('') + '</optgroup>';
  }
  function evHead(e, list) {
    var ag = ages(e).filter(function (a) { return list.some(function (x) { return x.d.age === a; }); });
    return '<div class="sk-ev"><div><p class="kicker">' + dates(e) + '</p><h3>' + esc(e.name) + (e.showcase ? ' <span class="tag tag--ink">College showcase</span>' : '') + '</h3><p class="sk-ev__pl">' + esc(e.place) + (e.city ? ', ' + esc(e.city) : '') + '</p></div>' +
      '<div class="sk-ev__act">' + ag.map(function (a) { return '<a class="btn btn--sm" href="tournament.html?e=' + e.id + '&a=' + a + '">' + a + ' ' + (isFinal(e) ? 'bracket and results' : 'pools and bracket') + '</a>'; }).join('') + '</div></div>';
  }
  function finRow(e, tf) {
    var rows = [];
    ages(e).forEach(function (a) { var d = divOf(e, a); empSides(d).forEach(function (s) { if (tf && skey(s) !== tf) return; rows.push('<span class="sk-fn' + (d.champ === s ? ' sk-fn--1' : '') + '"><b>' + esc(finOf(d, s)) + '</b>' + esc(short(s.sname || s.name)) + ' / ' + recTxt(d, s) + '</span>'); }); });
    return rows.length ? '<div class="sk-fns">' + rows.join('') + '</div>' : '';
  }
  function swatch(s) { var c = (/^(white|black|gold)-/.exec(skey(s)) || [])[1]; return c ? '<i class="sw sw--' + cap(c) + '" aria-hidden="true"></i>' : '<i class="sw" aria-hidden="true"></i>'; }
  function byDay(list, fn) {
    var out = '', last = '';
    list.forEach(function (x) { if (x.g.day !== last) { out += (last ? '</div>' : '') + '<h4 class="sk-day">' + dayName(x.g.day) + '</h4><div class="sk-list">'; last = x.g.day; } out += fn(x); });
    return out + (last ? '</div>' : '');
  }
  function scoresHtml(tf) {
    var all = events(), t = today();
    var past = all.filter(function (e) { return isFinal(e) && hasTeam(e, tf); }).reverse();
    var next = all.filter(function (e) { return !isFinal(e) && hasTeam(e, tf); }).slice(0, 2);
    var filt = function (e) { return empGames(e).filter(function (x) { return !tf || skey(x.us) === tf; }); };
    var one = function (x) { return x.bracketDay ? bracketDayCard(x) : card(x); };
    /* one team: every game in full. All teams: one row per team that opens to its games */
    var body = function (e, L) {
      if (tf) return (isFinal(e) ? finRow(e, tf) : '') + byDay(L, one);
      var keys = [];
      L.forEach(function (x) { if (keys.indexOf(skey(x.us)) < 0) keys.push(skey(x.us)); });
      return '<div class="sk-teams">' + keys.map(function (k) {
        var mine = L.filter(function (x) { return skey(x.us) === k; }), d = mine[0].d, s = mine[0].us;
        var sub = isFinal(e) ? '<em' + (d.champ === s ? ' class="is-1"' : '') + '>' + esc(finOf(d, s)) + '</em><span>' + recTxt(d, s) + '</span>' : '<span>' + mine.filter(function (x) { return !x.bracketDay; }).length + ' pool games, first at ' + mine[0].g.time + '</span>';
        return '<details class="sk-team"><summary>' + swatch(s) + '<b>' + esc(short(s.sname || s.name)) + '</b>' + sub + '</summary><div class="sk-team__in">' + byDay(mine, one) + '</div></details>';
      }).join('') + '</div>';
    };
    var block = function (e) { var L = filt(e); return '<section class="sk-evb" aria-label="' + esc(e.name) + '">' + evHead(e, L) + body(e, L) + '</section>'; };
    var html = '<h2 class="disp sk-h">Latest <span class="wm">results</span></h2>';
    if (past.length) {
      html += '<p class="tn-sub">Real fall results, game by game. Pools, brackets and finals come from each tournament\'s USSSA page.</p>' + past.slice(0, 2).map(block).join('');
      var older = past.slice(2);
      if (older.length) html += '<h3 class="sk-h3">Earlier this fall</h3><div class="sk-older">' + older.map(function (e) {
        return '<div class="sk-old"><div class="sk-old__hd"><p class="kicker">' + dates(e) + '</p><h4>' + esc(e.name) + '</h4></div>' + finRow(e, tf) +
          '<div class="sk-old__act">' + ages(e).filter(function (a) { return filt(e).some(function (x) { return x.d.age === a; }); }).map(function (a) { return '<a href="tournament.html?e=' + e.id + '&a=' + a + '">' + a + ' bracket and results ' + H0.I.arrow + '</a>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    } else html += '<div class="empty"><h3>No results yet</h3><p>' + (tf ? esc(teamName(tf)) + ' has no finals on the site yet. They show here after the team\'s first tournament.' : 'Finals show here after the first tournament.') + '</p></div>';
    html += '<h2 class="disp sk-h">Coming <span class="wm">up</span> ' + H0.sample('Sample schedule') + '</h2>';
    html += next.length ? next.map(block).join('') : '<div class="empty"><h3>Nothing on the schedule yet</h3><p>New tournaments show here as soon as the coach adds them.</p></div>';
    return html;
  }
  X.pages.scores = function (H) {
    setH(H);
    var q = H.qs.get('t') || '', tf = teamList().some(function (x) { return x.k === q; }) ? q : '';
    return H.pageHead('Scores and <span class="wm">schedule</span>', 'Every Empire game in one place: pools, brackets and finals from each tournament, shown in Empire\'s look.', null,
      '<div class="ph__act"><span class="tag tag--ink">Real fall results</span><a class="btn btn--sm" href="posts.html?k=final">Make a social post</a></div>') +
      '<section class="sec sec--tight" style="padding-bottom:0"><div class="wrap"><ol class="sk-how"><li><b>1</b><span>Pools, times and brackets come from the tournament\'s own page the moment they post.</span></li><li><b>2</b><span>When a game ends, the final shows here in Empire\'s look.</span></li><li><b>3</b><span>After the game, player stats from the coach\'s GameChanger box score are added.</span></li></ol></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="schedbar"><div class="fld"><label for="skTeam">Show</label><select id="skTeam">' + teamOpts(tf) + '</select></div></div>' +
      '<div id="skBody">' + scoresHtml(tf) + '</div>' +
      '<p class="note">The fall results are real: every Empire Express game at this fall\'s Island Fastpitch tournaments, read from the USSSA tournament pages. The 2027 schedule under Coming up is a sample with made up opponents. In the full site both update on their own all weekend.</p></div></section>';
  };
  X.init.scores = function (H) {
    setH(H);
    var s = document.getElementById('skTeam'), body = document.getElementById('skBody'); if (!s) return;
    s.addEventListener('change', function () {
      body.innerHTML = scoresHtml(s.value);
      try { history.replaceState(null, '', s.value ? '?t=' + s.value : location.pathname); } catch (e) { }
    });
  };

  /* ---------- tournament.html for a real fall tournament ---------- */
  function realTourney(H, e, age) {
    var ag = ages(e), d = rdiv(e, age), mineAll = empGames(e).filter(function (x) { return x.d === d; });
    var chips = ag.length > 1 ? '<div class="chips tn-ages" role="group" aria-label="Age group">' + ag.map(function (a) { return '<a class="chip" href="tournament.html?e=' + e.id + '&a=' + a + '"' + (a === age ? ' aria-current="page"' : '') + '>' + a + '</a>'; }).join('') + '</div>' : '';
    var champ = d.champ ? '<div class="tn-champ' + (d.champ.emp ? ' tn-champ--emp' : '') + '"><span class="tn-champ__cup">' + CUP + '</span><div><p>' + esc(d.label) + ' Champion</p><h2>' + esc(d.champ.name) + '</h2>' +
      (d.runner ? '<span>Runner up: ' + esc(d.runner.name) + '</span>' : '') + '<span class="tn-champ__src">Final placings as posted by the tournament on USSSA</span></div></div>' : '';
    var us = empSides(d).map(function (s) {
      var inner = swatch(s) + '<b>' + esc(short(s.sname)) + '</b><span>' + recTxt(d, s) + ' for the weekend</span><em' + (d.champ === s ? ' class="is-1"' : '') + '>' + esc(rfinish(d, s)) + '</em>';
      return s.tid ? '<a class="tn-us" href="team.html?t=' + s.tid + '">' + inner + '</a>' : '<div class="tn-us">' + inner + '</div>';
    }).join('');
    var pg = d.games.filter(function (g) { return g.kind === 'pool'; }), slots = {}, order = [];
    pg.forEach(function (g) { var k = dayName(g.day) + ', ' + g.time; if (!slots[k]) { slots[k] = []; order.push(k); } slots[k].push(g); });
    var bg = d.games.filter(function (g) { return g.kind === 'br'; }), unscored = bg.filter(function (g) { return !g.done; }).length;
    var miss = !unscored ? '' : unscored === bg.length ? ' The host never posted bracket scores for this division, so the bracket shows the matchups only.' : ' The host never posted ' + (unscored === 1 ? 'one bracket score' : unscored + ' of the bracket scores') + ', so ' + (unscored === 1 ? 'that game shows' : 'those games show') + ' without a final.';
    return H.pageHead(esc(e.name) + ' <span class="wm">' + esc(age) + '</span>', esc(e.place) + '. ' + dates(e) + '. ' + esc(d.label) + '.', ['scores.html', 'Scores'],
      '<div class="ph__act"><span class="tag tag--ink">Final results</span><span class="tag">Real results</span><a class="btn btn--sm" href="posts.html?e=' + encodeURIComponent(e.id) + '">Make a social post</a></div>' + chips +
      '<nav class="tn-jump" aria-label="On this page"><a href="#empire">Empire games</a><a href="#pools">Pool standings</a><a href="#bracket">Bracket</a></nav>') +
      '<section class="sec sec--tight"><div class="wrap">' + champ +
      '<div class="tn-uss">' + us + '</div>' +
      '<h2 class="disp sk-h" id="empire">Empire <span class="wm">games</span></h2>' + byDay(mineAll, card) +
      '<h2 class="disp sk-h" id="pools">Pool <span class="wm">standings</span></h2><p class="tn-sub">Order as posted by the tournament. RS and RA are runs scored and allowed in pool play.</p>' +
      '<div class="tn-pools tn-pools--one">' + d.pools.map(function (p) { return rpoolTable(d, p); }).join('') + '</div>' +
      '<details class="tn-all"><summary>Every pool game (' + pg.length + ')</summary>' +
      order.map(function (k) { return '<h4 class="sk-day">' + k + '</h4><div class="tn-gs">' + slots[k].map(rpoolGame).join('') + '</div>'; }).join('') + '</details>' +
      '<h2 class="disp sk-h" id="bracket">The <span class="wm">bracket' + (d.brs.length > 1 ? 's' : '') + '</span></h2><p class="tn-sub">' + (d.brs[0] && d.brs[0].games[0] && d.brs[0].games[0].day ? dayName(d.brs[0].games[0].day) + '. ' : '') + 'Single elimination. Follow the gold line for Empire.' + miss + '</p>' +
      '<p class="tn-swipe">Swipe sideways to see the whole bracket.</p>' +
      d.brs.map(function (b) { return (d.brs.length > 1 ? '<h3 class="sk-h3">' + esc(b.name) + '</h3>' : '') + rbracketHtml(d, b); }).join('') +
      '<p class="note">Real results from the USSSA tournament page, shown in Empire\'s look. In the full site this page fills in on its own as games go final, all weekend.</p>' +
      '<p class="mt tn-act"><a class="btn" href="scores.html">All Empire scores ' + H.I.arrow + '</a></p></div></section>';
  }

  /* ---------- tournament.html ---------- */
  X.pages.tourney = function (H) {
    setH(H);
    var e = evById(H.qs.get('e')) || FALL.events.slice().sort(function (a, b) { return a.end < b.end ? -1 : 1; }).pop() || events()[0];
    var ag = ages(e), t = H.team(H.qs.get('t')), age = ag.indexOf(H.qs.get('a')) > -1 ? H.qs.get('a') : t && ag.indexOf(t.age) > -1 ? t.age : ag[0];
    if (e.real && age) return realTourney(H, e, age);
    if (!age) return H.pageHead(esc(e.name)) + '<section class="sec"><div class="wrap"><div class="empty"><h3>No Empire teams entered yet</h3><p>Pools and the bracket show here once a team is entered.</p></div></div></section>';
    var d = division(e, age), fin = d.fin;
    var chips = ag.length > 1 ? '<div class="chips tn-ages" role="group" aria-label="Age group">' + ag.map(function (a) { return '<a class="chip" href="tournament.html?e=' + e.id + '&a=' + a + '"' + (a === age ? ' aria-current="page"' : '') + '>' + a + '</a>'; }).join('') + '</div>' : '';
    var champ = fin && d.champ ? '<div class="tn-champ' + (d.champ.emp ? ' tn-champ--emp' : '') + '"><span class="tn-champ__cup">' + CUP + '</span><div><p>' + esc(age) + ' Champion</p><h2>' + esc(d.champ.name) + '</h2>' +
      (d.champ.emp ? '<span>' + recTxt(d, d.champ) + ' for the weekend</span>' : '') + '</div></div>' : '';
    var us = d.emp.map(function (tm) {
      var s = d.pools.A.concat(d.pools.B).filter(function (x) { return x.key === tm.id; })[0], pool = d.pools.A.indexOf(s) > -1 ? 'A' : 'B';
      return '<a class="tn-us" href="team.html?t=' + tm.id + '"><i class="sw sw--' + tm.color + '" aria-hidden="true"></i><b>' + esc(short(tm.name)) + '</b><span>Pool ' + pool + (fin ? ' / ' + recTxt(d, s) + ' / Seed ' + (d.seeds.indexOf(s) + 1) : '') + '</span>' + (fin ? '<em' + (d.champ === s ? ' class="is-1"' : '') + '>' + finish(d, s) + '</em>' : '') + '</a>';
    }).join('');
    var pg = d.games.filter(function (g) { return g.kind === 'pool'; }), slots = {};
    pg.forEach(function (g) { (slots[g.time] = slots[g.time] || []).push(g); });
    return H.pageHead(esc(e.name) + ' <span class="wm">' + esc(age) + '</span>', esc(e.place) + ', ' + esc(e.city) + '. ' + dates(e) + '.', ['scores.html', 'Scores'],
      '<div class="ph__act"><span class="tag' + (fin ? ' tag--ink' : '') + '">' + (fin ? 'Final results' : 'Schedule') + '</span>' + H.sample() + '</div>' + chips +
      '<nav class="tn-jump" aria-label="On this page"><a href="#pools">Pool standings</a><a href="#games">Pool games</a><a href="#bracket">Bracket</a></nav>') +
      '<section class="sec sec--tight"><div class="wrap">' + champ +
      '<div class="tn-uss">' + us + '</div>' +
      '<h2 class="disp sk-h" id="pools">Pool <span class="wm">standings</span></h2>' + (fin ? '' : '<p class="tn-sub">Pool play is ' + dayName(e.start) + '. Standings fill in as each game goes final.</p>') +
      '<div class="tn-pools">' + poolTable(d, 'A') + poolTable(d, 'B') + '</div>' +
      '<p class="fine">Seeds go by record, then fewest runs allowed, then run difference (7 a game at most).</p>' +
      '<h2 class="disp sk-h" id="games">Pool <span class="wm">games</span></h2><p class="tn-sub">' + dayName(e.start) + '. Empire games are marked in gold.</p>' +
      Object.keys(slots).map(function (k) { return '<h4 class="sk-day">' + k + '</h4><div class="tn-gs">' + slots[k].map(poolGame).join('') + '</div>'; }).join('') +
      '<h2 class="disp sk-h" id="bracket">The <span class="wm">bracket</span></h2><p class="tn-sub">' + dayName(e.end) + '. ' + (fin ? 'Single elimination, all 8 teams.' : 'Single elimination, all 8 teams. Seeds are set when pool play ends.') + '</p>' +
      '<p class="tn-swipe">Swipe sideways to see the whole bracket.</p>' + bracketHtml(d) +
      '<p class="note">Sample tournament. Empire teams are real, the Demo teams and every score are made up. In the full site the pools, times and bracket come from the tournament\'s own page, and the scores from GameChanger, shown here in Empire\'s look.</p>' +
      '<p class="mt tn-act"><a class="btn" href="scores.html">All Empire scores ' + H.I.arrow + '</a>' + (!fin && H.EV().some(function (x) { return x.id === e.id; }) ? '<a class="btn" href="weekend.html?e=' + e.id + '">Weekend sheet</a>' : '') + '</p></div></section>';
  };

  /* ---------- team page: latest results and what is next ---------- */
  (X.blocks.team = X.blocks.team || []).push(function (H, t) {
    setH(H);
    var last = events().filter(function (e) { return isFinal(e) && hasTeam(e, t.id); }).sort(function (a, b) { return a.end < b.end ? -1 : 1; }).pop();
    if (!last) return '';
    var L = empGames(last).filter(function (x) { return skey(x.us) === t.id; }), d = L[0].d, s = L[0].us;
    L = L.reverse().slice(0, 4);
    return '<section class="sec sec--tight"><div class="wrap"><div class="sec__head"><h2 class="disp">Latest <span class="wm">scores</span></h2><p>' + esc(last.name) + ', ' + dates(last) + '. ' + esc(finOf(d, s)) + ', ' + recTxt(d, s) + '. ' + (last.real ? '<span class="tag">Real results</span>' : H.sample('Sample scores')) + '</p></div>' +
      '<div class="sk-row4">' + L.map(function (x) { return card(x, true); }).join('') + '</div>' +
      '<p class="mt"><a class="btn btn--sm" href="tournament.html?e=' + last.id + '&a=' + d.age + '">Bracket and results</a> <a class="btn btn--sm" href="scores.html?t=' + t.id + '">All scores ' + H.I.arrow + '</a></p></div></section>';
  });
})();
