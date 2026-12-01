/* Testing numbers: testing.html. Coach tool built from the club's own testing spreadsheet (13U Gold, fall 2026):
   Pocket Radar, deadlift, 20 yard dash, 5-10-5, broad jump, box jump and pull down, with green = personal record
   and yellow = best this season. DEMO players and DEMO numbers only (no real player names or numbers).
   Sign in is a demo code. Saves on this device only (emp_x_testing). Static, nothing animates. */
(function () {
  'use strict';
  var X = window.EMPIRE_EXT = window.EMPIRE_EXT || {};
  X.pages = X.pages || {}; X.init = X.init || {};
  var KEY = 'emp_x_testing', CODE = '1313', SEASON = '2026-08-01';
  /* hi = bigger is better */
  var TESTS = [
    { k: 'evt', label: 'Exit velo, top', unit: 'mph', hi: true, dec: 0 },
    { k: 'eva', label: 'Exit velo, average', unit: 'mph', hi: true, dec: 1 },
    { k: 'spd', label: 'Top speed', unit: 'mph', hi: true, dec: 0 },
    { k: 'prc', label: 'Pitch recognition', unit: '%', hi: true, dec: 0 },
    { k: 'dl', label: 'Deadlift', unit: 'lbs', hi: true, dec: 0 },
    { k: 'd20', label: '20 yard dash', unit: 'sec', hi: false, dec: 2 },
    { k: 'pro', label: '5-10-5 shuttle', unit: 'sec', hi: false, dec: 2 },
    { k: 'bj', label: 'Broad jump', unit: 'in', hi: true, dec: 0 },
    { k: 'box', label: 'Box jump', unit: 'in', hi: true, dec: 0 },
    { k: 'pd', label: 'Pull down', unit: 'mph', hi: true, dec: 0 }
  ];
  /* made up demo names, first name and last initial only */
  var KIDS = [['ava', 'Ava R.'], ['chloe', 'Chloe D.'], ['emma', 'Emma S.'], ['grace', 'Grace L.'], ['harper', 'Harper K.'], ['isla', 'Isla P.'],
    ['lucy', 'Lucy W.'], ['maya', 'Maya F.'], ['nora', 'Nora B.'], ['olivia', 'Olivia C.'], ['quinn', 'Quinn H.'], ['sofia', 'Sofia G.']];
  var DAYS = ['2026-04-18', '2026-09-19', '2026-10-17', '2026-11-07'];
  var BASE = { evt: [46, 58], eva: [40, 50], spd: [44, 56], prc: [35, 70], dl: [150, 250], d20: [3.05, 3.6], pro: [4.9, 5.6], bj: [60, 84], box: [24, 36], pd: [40, 58] };
  var STEP = { evt: 1.2, eva: 1, spd: 1, prc: 4, dl: 8, d20: -0.04, pro: -0.06, bj: 1.5, box: 1, pd: 1.2 };
  var MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
  var S = null, view = 'enter', test = 'evt', sheetTest = 'evt', day = null, kid = KIDS[0][0];

  function r01(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; }
  function rnd(t, v) { var m = Math.pow(10, t.dec); return Math.round(v * m) / m; }
  function T(k) { return TESTS.filter(function (t) { return t.k === k; })[0] || TESTS[0]; }
  function seed() {
    var vals = {};
    TESTS.forEach(function (t) {
      var b = BASE[t.k], st = STEP[t.k]; vals[t.k] = {};
      DAYS.forEach(function (d, di) {
        vals[t.k][d] = {};
        if (t.k === 'prc' && di === 0) return; /* pitch recognition started this fall */
        KIDS.forEach(function (k) {
          var id = k[0];
          if (r01(id + t.k + d + 'x') < 0.08) return; /* missed that day */
          var v = b[0] + (b[1] - b[0]) * r01(id + t.k) + st * di * (0.6 + r01(id + t.k + 'g')) + st * 1.4 * (r01(id + t.k + d) - 0.5) * 2;
          if (di === 0 && r01(id + t.k + 's') < 0.4) v += st * 5; /* a big spring: her record still stands from last season */
          vals[t.k][d][id] = rnd(t, v);
        });
      });
    });
    return { vals: vals, signed: false };
  }
  function load(H) { var s = H.sget(KEY); S = s && typeof s === 'object' && s.vals ? s : seed(); TESTS.forEach(function (t) { S.vals[t.k] = S.vals[t.k] || {}; }); }
  function save(H) { H.sset(KEY, S); }
  function days(k) { return Object.keys(S.vals[k] || {}).sort(); }
  function better(t, a, b) { return t.hi ? a > b : a < b; }
  function stat(t, id) {
    var o = { pr: null, prD: null, sb: null, sbD: null, list: [] };
    days(t.k).forEach(function (d) {
      var v = (S.vals[t.k][d] || {})[id]; if (typeof v !== 'number') return;
      o.list.push([d, v]);
      if (o.pr === null || better(t, v, o.pr)) { o.pr = v; o.prD = d; }
      if (d >= SEASON && (o.sb === null || better(t, v, o.sb))) { o.sb = v; o.sbD = d; }
    });
    return o;
  }
  function mark(s, d) { if (d && d === s.prD) return 'pr'; if (d && d === s.sbD && s.sb !== s.pr) return 'sb'; return ''; }
  function fmt(t, v) { return typeof v === 'number' ? (t.dec ? v.toFixed(t.dec) : String(v)) : ''; }
  function dl(d) { var p = d.split('-'); return MO[+p[1] - 1] + ' ' + (+p[2]); }
  function dlY(d) { return dl(d) + ', ' + d.slice(0, 4); }
  function name(id) { return (KIDS.filter(function (k) { return k[0] === id; })[0] || ['', ''])[1]; }
  function tag(m) { return m === 'pr' ? '<span class="ts-tag ts-pr">Personal record</span>' : m === 'sb' ? '<span class="ts-tag ts-sb">Best this season</span>' : ''; }
  function opts(sel, list) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === sel ? ' selected' : '') + '>' + o[1] + '</option>'; }).join(''); }
  function testOpts(sel, all) { return opts(sel, (all ? [['all', 'Every test: personal records']] : []).concat(TESTS.map(function (t) { return [t.k, t.label + ' (' + t.unit + ')']; }))); }

  /* ---------- views ---------- */
  function signIn(H) {
    return '<div class="blk ts-in"><div class="blk__top"><h2>Coach sign in</h2>' + H.sample('Demo') + '</div>' +
      '<p>Each coach signs in to their own account and sees only their own teams. Families sign in and see only their own daughter.</p>' +
      '<form id="tsForm" class="mt" novalidate>' + H.field('tsCode', 'Team code', 'text', 'inputmode="numeric" autocomplete="off" maxlength="8"') +
      '<p class="fine">Demo code: 1313. On the real site each coach uses their own email and password.</p>' +
      '<p class="ts-err" id="tsErr" role="alert"></p><button class="btn btn--ink" type="submit">Sign in</button></form></div>';
  }
  function row(H, t, id) {
    var s = stat(t, id), v = (S.vals[t.k][day] || {})[id], m = mark(s, day);
    return '<li class="ts-row"><span class="ts-name"><b>' + H.esc(name(id)) + '</b><small id="tsH_' + id + '">' + hint(t, s, m) + '</small></span>' +
      '<label class="ts-inp"><input type="text" inputmode="decimal" autocomplete="off" data-kid="' + id + '" class="' + (m ? 'ts-' + m : '') + '" value="' + fmt(t, v) + '" aria-label="' + H.esc(name(id) + ', ' + t.label + ' in ' + t.unit) + '"><i>' + t.unit + '</i></label></li>';
  }
  function hint(t, s, m) {
    if (s.pr === null) return 'No numbers yet';
    return 'Record ' + fmt(t, s.pr) + (s.sb !== null && s.sb !== s.pr ? ', season best ' + fmt(t, s.sb) : '') + tag(m);
  }
  function enter(H) {
    var t = T(test), ds = days(t.k);
    if (!day || ds.indexOf(day) < 0) day = ds[ds.length - 1] || null;
    return '<div class="ts-pick"><div class="fld"><label for="tsTest">Test</label><select id="tsTest">' + testOpts(test) + '</select></div>' +
      '<div class="fld"><label for="tsDay">Testing day</label><select id="tsDay">' + (ds.length ? opts(day, ds.slice().reverse().map(function (d) { return [d, dlY(d)]; })) : '<option value="">Add a day first</option>') + '</select></div></div>' +
      '<details class="ts-add"><summary>Add a testing day</summary><div class="ts-addrow"><div class="fld"><label for="tsNew">Date</label><input type="date" id="tsNew"></div>' +
      '<button class="btn btn--sm" id="tsAddDay" type="button">Add day</button></div><p class="ts-err" id="tsAddErr" role="alert"></p></details>' +
      (day ? '<p class="fine" id="tsSaved" aria-live="polite">Type a number and it saves. Leave a box empty if she missed the day.</p><ol class="ts-list">' + KIDS.map(function (k) { return row(H, t, k[0]); }).join('') + '</ol>' : '');
  }
  function avg(arr) { return arr.length ? arr.reduce(function (a, b) { return a + b; }, 0) / arr.length : null; }
  function sheet(H) {
    var out = '<div class="ts-pick"><div class="fld"><label for="tsSheet">Show</label><select id="tsSheet">' + testOpts(sheetTest, true) + '</select></div></div>' +
      '<div class="ts-act noprint"><button type="button" class="btn btn--sm" data-print>Print</button><button type="button" class="btn btn--sm" id="tsCsv">Download spreadsheet</button><button type="button" class="btn btn--sm" id="tsReset">Reset demo numbers</button></div>';
    if (sheetTest === 'all') {
      out += '<div class="tblwrap ts-wrap"><table class="tbl ts-tbl"><thead><tr><th>Player</th>' + TESTS.map(function (t) { return '<th>' + H.esc(t.label) + '<small>' + t.unit + '</small></th>'; }).join('') + '</tr></thead><tbody>' +
        KIDS.map(function (k) {
          return '<tr><td>' + H.esc(k[1]) + '</td>' + TESTS.map(function (t) { var s = stat(t, k[0]); return '<td' + (s.prD && s.prD >= SEASON ? ' class="ts-pr"' : '') + '>' + fmt(t, s.pr) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody><tfoot><tr><td>Team average</td>' + TESTS.map(function (t) {
          var a = avg(KIDS.map(function (k) { return stat(t, k[0]).pr; }).filter(function (v) { return v !== null; }));
          return '<td>' + (a === null ? '' : rnd({ dec: t.dec ? 2 : 1 }, a)) + '</td>';
        }).join('') + '</tr></tfoot></table></div><p class="fine">Green: the record was set this season.</p>';
      return out;
    }
    var t = T(sheetTest), ds = days(t.k);
    out += '<div class="tblwrap ts-wrap"><table class="tbl ts-tbl"><thead><tr><th>Player</th><th>Record</th>' + ds.map(function (d) { return '<th>' + dl(d) + (d < SEASON ? '<small>last season</small>' : '') + '</th>'; }).join('') + '</tr></thead><tbody>' +
      KIDS.map(function (k) {
        var s = stat(t, k[0]);
        return '<tr><td>' + H.esc(k[1]) + '</td><td><b>' + fmt(t, s.pr) + '</b></td>' + ds.map(function (d) {
          var v = (S.vals[t.k][d] || {})[k[0]], m = mark(s, d);
          return '<td' + (m ? ' class="ts-' + m + '"' : '') + '>' + fmt(t, v) + (m ? '<span class="vh">' + (m === 'pr' ? ' personal record' : ' best this season') + '</span>' : '') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody><tfoot><tr><td>Team average</td><td></td>' + ds.map(function (d) {
        var a = avg(KIDS.map(function (k) { return (S.vals[t.k][d] || {})[k[0]]; }).filter(function (v) { return typeof v === 'number'; }));
        return '<td>' + (a === null ? '' : a.toFixed(t.dec ? 2 : 1)) + '</td>';
      }).join('') + '</tr></tfoot></table></div>';
    return out;
  }
  function spark(t, list) {
    if (list.length < 2) return '';
    var vs = list.map(function (x) { return x[1]; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), r = hi - lo || 1;
    var pts = list.map(function (x, i) { var y = (x[1] - lo) / r; if (!t.hi) y = 1 - y; return (6 + i * (228 / (list.length - 1))).toFixed(1) + ',' + (34 - y * 28).toFixed(1); });
    return '<svg viewBox="0 0 240 40" aria-hidden="true" focusable="false"><polyline points="' + pts.join(' ') + '" fill="none" stroke="#0b0b0b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      pts.map(function (p, i) { return '<circle cx="' + p.split(',')[0] + '" cy="' + p.split(',')[1] + '" r="' + (i === pts.length - 1 ? 4.5 : 3) + '" fill="' + (i === pts.length - 1 ? '#7d621b' : '#0b0b0b') + '"/>'; }).join('') + '</svg>';
  }
  function family(H) {
    return '<div class="ts-pick"><div class="fld"><label for="tsKid">Player</label><select id="tsKid">' + opts(kid, KIDS) + '</select></div></div>' +
      '<p class="fine">This is what a family sees after signing in: their own daughter and nobody else. Numbers for 13U and younger never show on public pages. Older players can choose to show theirs on their recruiting page.</p>' +
      '<div class="ts-cards">' + TESTS.map(function (t) {
        var s = stat(t, kid); if (!s.list.length) return '';
        var last = s.list[s.list.length - 1], inS = s.list.filter(function (x) { return x[0] >= SEASON; }), ch = '';
        if (inS.length > 1) {
          var dv = rnd(t, inS[inS.length - 1][1] - inS[0][1]);
          ch = dv === 0 ? 'Same as ' + dl(inS[0][0]) : t.hi ? (dv > 0 ? 'Up ' : 'Down ') + fmt(t, Math.abs(dv)) + ' ' + t.unit + ' since ' + dl(inS[0][0]) : fmt(t, Math.abs(dv)) + ' sec ' + (dv < 0 ? 'faster' : 'slower') + ' since ' + dl(inS[0][0]);
        }
        return '<div class="ts-card"><p class="kicker">' + H.esc(t.label) + '</p><p class="ts-big">' + fmt(t, last[1]) + ' <small>' + t.unit + '</small></p>' +
          '<p>Latest, ' + dl(last[0]) + tag(mark(s, last[0])) + '</p><p class="mute">Record ' + fmt(t, s.pr) + ', set ' + dlY(s.prD) + (ch ? '. ' + ch + '.' : '.') + '</p>' + spark(t, s.list) + '</div>';
      }).join('') + '</div>';
  }
  function draw(H) {
    var el = document.getElementById('ts'); if (!el) return;
    if (!S.signed) { el.innerHTML = signIn(H); return; }
    el.innerHTML = '<div class="ts-bar"><div><p class="kicker">Signed in as demo coach</p><h2 class="ts-team">13U Gold ' + H.sample('Demo players') + '</h2></div>' +
      '<button type="button" class="btn btn--sm noprint" id="tsOut">Sign out</button></div>' +
      '<div class="chips noprint" role="group" aria-label="View">' + [['enter', 'Enter numbers'], ['sheet', 'Team sheet'], ['family', 'Family view']].map(function (v) {
        return '<button type="button" class="chip" data-tsv="' + v[0] + '" aria-pressed="' + (view === v[0]) + '">' + v[1] + '</button>';
      }).join('') + '</div>' +
      (view === 'family' ? '' : '<div class="ts-legend"><span class="ts-key ts-pr">Personal record</span><span class="ts-key ts-sb">Best this season</span></div>') +
      (view === 'sheet' ? sheet(H) : view === 'family' ? family(H) : enter(H));
  }
  function csv() {
    var lines = [['Player', 'Test', 'Unit', 'Date', 'Number', 'Mark']];
    TESTS.forEach(function (t) {
      KIDS.forEach(function (k) {
        var s = stat(t, k[0]);
        s.list.forEach(function (x) { var m = mark(s, x[0]); lines.push([k[1], t.label, t.unit, x[0], fmt(t, x[1]), m === 'pr' ? 'Personal record' : m === 'sb' ? 'Best this season' : '']); });
      });
    });
    var txt = lines.map(function (l) { return l.map(function (c) { c = String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv' })); a.download = 'empire-testing-13u-gold.csv';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  X.pages.testing = function (H) {
    load(H);
    return H.pageHead('Test<span class="wm">ing</span>', 'Each coach enters testing numbers for their team. Personal records and season bests mark themselves in green and yellow, just like the club\'s testing spreadsheet.') +
      '<section class="sec sec--tight"><div class="wrap" id="ts"></div></section>';
  };
  X.init.testing = function (H) {
    var el = document.getElementById('ts'); if (!el) return;
    if (/family/.test(location.hash) && S.signed) view = 'family';
    draw(H);
    el.addEventListener('submit', function (e) {
      if (e.target.id !== 'tsForm') return; e.preventDefault();
      var c = document.getElementById('tsCode'), v = (c.value || '').replace(/\D/g, '');
      if (v !== CODE) { document.getElementById('tsErr').textContent = 'That code did not work. The demo code is 1313.'; c.classList.add('bad'); c.focus(); return; }
      S.signed = true; save(H); draw(H);
      var f = el.querySelector('[data-tsv][aria-pressed="true"]'); if (f) f.focus();
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tsv) { view = b.dataset.tsv; draw(H); var n = el.querySelector('[data-tsv="' + view + '"]'); if (n) n.focus(); return; }
      if (b.id === 'tsOut') { S.signed = false; save(H); view = 'enter'; draw(H); return; }
      if (b.id === 'tsCsv') { csv(); return; }
      if (b.id === 'tsReset') { S = seed(); S.signed = true; save(H); draw(H); return; }
      if (b.id === 'tsAddDay') {
        var d = (document.getElementById('tsNew').value || '').trim(), err = document.getElementById('tsAddErr');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { err.textContent = 'Pick a date first.'; return; }
        if (S.vals[test][d]) { err.textContent = 'That day is already in the list.'; return; }
        S.vals[test][d] = {}; day = d; save(H); draw(H);
        var first = el.querySelector('.ts-inp input'); if (first) first.focus();
      }
    });
    el.addEventListener('change', function (e) {
      var id = e.target.id;
      if (id === 'tsTest') { test = e.target.value; day = null; draw(H); document.getElementById('tsTest').focus(); }
      else if (id === 'tsDay') { day = e.target.value; draw(H); document.getElementById('tsDay').focus(); }
      else if (id === 'tsSheet') { sheetTest = e.target.value; draw(H); document.getElementById('tsSheet').focus(); }
      else if (id === 'tsKid') { kid = e.target.value; draw(H); document.getElementById('tsKid').focus(); }
    });
    el.addEventListener('input', function (e) {
      var inp = e.target; if (!inp.dataset || !inp.dataset.kid || !day) return;
      var t = T(test), id = inp.dataset.kid, raw = inp.value.trim().replace(',', '.'), box = S.vals[t.k][day] = S.vals[t.k][day] || {};
      var msg = document.getElementById('tsSaved');
      if (raw === '') { delete box[id]; inp.classList.remove('bad'); }
      else {
        var n = Number(raw);
        if (!isFinite(n) || n <= 0 || n > 999 || /\.$/.test(raw)) { inp.classList.add('bad'); if (msg) msg.textContent = 'Use numbers only for ' + name(id); return; }
        inp.classList.remove('bad'); box[id] = rnd(t, n);
      }
      save(H);
      var s = stat(t, id), m = mark(s, day);
      inp.classList.remove('ts-pr', 'ts-sb'); if (m) inp.classList.add('ts-' + m);
      var h = document.getElementById('tsH_' + id); if (h) h.innerHTML = hint(t, s, m);
      if (msg) msg.textContent = 'Saved ' + name(id) + ', ' + t.label.toLowerCase() + ', ' + dl(day) + (m === 'pr' ? '. New personal record.' : m === 'sb' ? '. Best this season.' : '.');
    });
  };
})();
