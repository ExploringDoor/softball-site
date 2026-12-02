/* American Freedom sample: INPOWERiQ metrics combine results.
   EVERY athlete and EVERY number on this page is made-up demo data. Names are a first name plus a last initial,
   checked so none of them matches a real player on any American Freedom roster. Numbers come from a fixed seed,
   so they are the same on every visit.
   Leaderboards by test and age, an athlete view with her combine days, and a sample coach entry panel that saves
   to this device under af_combine. Registers into window.AF_EXT; site.js passes its helpers in as H. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var DAYS = ['Aug 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026'], DSHORT = ['Aug', 'Oct', 'Nov', 'Dec'], BASE = 3;
  var CODE = '1313', KEY = 'af_combine', OKKEY = 'af_combine_coach';
  var AGES = ['12U', '14U', '16U', '18U'];
  var LONG = { mph: 'mph', sec: 'seconds', 'in': 'inches' };

  /* the tests. r = the made-up range for a first combine day, by age */
  var TESTS = [
    { k: 'ev', name: 'Exit velocity', chip: 'Exit velo', top: 'Top exit velocity', unit: 'mph', dp: 1, hi: true, who: '', f: 'pow', min: 25, max: 95,
      how: 'Ball speed off the bat, tracked by Rapsodo. Best of five swings.', r: { '12U': [47, 57], '14U': [52, 62], '16U': [57, 67], '18U': [60, 70] } },
    { k: 'bs', name: 'Bat speed', chip: 'Bat speed', top: 'Top bat speed', unit: 'mph', dp: 1, hi: true, who: '', f: 'pow', min: 25, max: 95,
      how: 'Barrel speed through the hitting zone, from a sensor on the bat.', r: { '12U': [45, 54], '14U': [49, 58], '16U': [53, 62], '18U': [56, 65] } },
    { k: 'ps', name: 'Pitch speed', chip: 'Pitch speed', top: 'Top pitch speed', unit: 'mph', dp: 1, hi: true, who: 'P', f: 'arm', min: 25, max: 80,
      how: 'Top pitch speed, tracked by Rapsodo.', r: { '12U': [44, 51], '14U': [49, 56], '16U': [53, 60], '18U': [56, 63] } },
    { k: 'pop', name: 'Pop time', chip: 'Pop time', top: 'Quickest pop time', unit: 'sec', dp: 2, hi: false, who: 'C', f: 'arm', min: 1.3, max: 3.2,
      how: 'Glove to glove on a throw down to second base.', r: { '12U': [2.12, 2.42], '14U': [1.98, 2.24], '16U': [1.86, 2.08], '18U': [1.78, 1.98] } },
    { k: 'h1', name: 'Home to first', chip: 'Home to first', top: 'Fastest home to first', unit: 'sec', dp: 2, hi: false, who: '', f: 'spd', min: 2.3, max: 4.5,
      how: 'From contact to the bag on a full swing.', r: { '12U': [3.14, 3.44], '14U': [3.02, 3.3], '16U': [2.92, 3.18], '18U': [2.85, 3.1] } },
    { k: 's60', name: '60 yard', chip: '60 yard', top: 'Fastest 60 yard', unit: 'sec', dp: 2, hi: false, who: '', f: 'spd', min: 6, max: 12,
      how: 'A straight sprint from a standing start.', r: { '12U': [8.55, 9.35], '14U': [8.2, 8.95], '16U': [7.95, 8.65], '18U': [7.75, 8.45] } },
    { k: 'bj', name: 'Broad jump', chip: 'Broad jump', top: 'Longest broad jump', unit: 'in', dp: 0, hi: true, who: '', f: 'pow', min: 30, max: 140,
      how: 'Both feet, standing start, jump forward. Best of three.', r: { '12U': [68, 82], '14U': [74, 88], '16U': [78, 93], '18U': [80, 96] } },
    { k: 'vj', name: 'Vertical', chip: 'Vertical', top: 'Highest vertical', unit: 'in', dp: 1, snap: 0.5, hi: true, who: '', f: 'pow', min: 5, max: 40,
      how: 'Standing reach to the top of the jump. Best of three.', r: { '12U': [13, 18], '14U': [14.5, 19.5], '16U': [16, 21.5], '18U': [17, 23] } }
  ];
  var TBYK = {}; TESTS.forEach(function (t) { TBYK[t.k] = t; });

  /* demo athletes: [name, age, position, grad class]. All made up. */
  var DEMO = [
    ['Ava H.', '12U', 'P', 2033], ['Kinsley M.', '12U', 'C', 2033], ['Harper J.', '12U', 'SS', 2032], ['Brooklyn T.', '12U', 'CF', 2033],
    ['Emery O.', '12U', '2B/P', 2032], ['Rylee D.', '12U', 'P/1B', 2032], ['Sloane B.', '12U', 'C/3B', 2033],
    ['Addison K.', '14U', 'P', 2031], ['Mila S.', '14U', 'C/3B', 2030], ['Reese H.', '14U', 'SS', 2030], ['Charlee V.', '14U', 'LF', 2031],
    ['Tatum Y.', '14U', '1B/P', 2030], ['Quinn A.', '14U', 'C', 2031], ['Hadley F.', '14U', 'P/OF', 2030],
    ['Kennedy U.', '16U', 'P', 2029], ['Paisley N.', '16U', 'C', 2028], ['Avery Z.', '16U', 'SS', 2029], ['Jordyn E.', '16U', 'CF', 2028],
    ['Lainey P.', '16U', '2B/C', 2029], ['Mckenna O.', '16U', 'P/1B', 2028], ['Raegan W.', '16U', 'RF/P', 2029],
    ['Delaney Q.', '18U', 'P', 2027], ['Ellie Y.', '18U', 'C', 2028], ['Macy U.', '18U', 'SS', 2027], ['Presley I.', '18U', 'CF', 2027],
    ['Sadie X.', '18U', 'C/3B', 2028], ['Gracie K.', '18U', '1B/P', 2027], ['Kaitlyn V.', '18U', 'P/OF', 2028]
  ];

  /* ---------- the made-up numbers: a fixed seed, so every visit shows the same marks ---------- */
  function rng(s) { return function () { s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function snap(t, v) { var s = t.snap || Math.pow(10, -t.dp); return Math.round(Math.round(v / s) * s * 100) / 100; }
  var R = rng(1313);
  var ATH = DEMO.map(function (d) {
    var pos = d[2], a = { id: d[0].toLowerCase().replace(/[^a-z]+/g, '-').replace(/-+$/, '') + '-' + d[1].toLowerCase(), name: d[0], age: d[1], pos: pos, grad: d[3],
      P: /(^|\/)P(\/|$)/.test(pos), C: /(^|\/)C(\/|$)/.test(pos), base: {} };
    var fac = { pow: R(), spd: clamp(R() + (/SS|CF/.test(pos) ? 0.15 : 0)), arm: R() };
    TESTS.forEach(function (t) {
      if (t.who && !a[t.who]) return;
      var lo = t.r[a.age][0], span = t.r[a.age][1] - lo;
      var q = clamp(0.75 * fac[t.f] + 0.25 * R() + (t.who && pos.charAt(0) === t.who ? 0.12 : 0));
      var v = t.hi ? lo + span * (0.04 + 0.8 * q) : lo + span * (0.96 - 0.8 * q), out = [];
      for (var i = 0; i < BASE; i++) {
        if (i) { var step = span * (R() < 0.3 ? -0.05 * R() : 0.035 + 0.07 * R()); v += t.hi ? step : -step; }
        out.push(snap(t, v));
      }
      a.base[t.k] = out;
    });
    return a;
  });

  /* ---------- data with this device's saved results laid on top ---------- */
  var H = null, S = null;
  var st = { t: 'ev', age: '', a: '', picked: false }, coach = { a: '', t: '', d: 3, ok: '' }, memOk = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function q(id) { return document.getElementById(id); }
  function saved() { var l = H.sget(KEY, []); return Array.isArray(l) ? l : []; }
  function build() {
    var map = {};
    var list = ATH.map(function (a) { var c = {}, m = {}, k; for (k in a) c[k] = a[k]; for (k in a.base) m[k] = a.base[k].slice(); c.marks = m; map[a.id] = c; return c; });
    saved().forEach(function (e) {
      var a = e && map[e.a], t = e && TBYK[e.t];
      if (!a || !t || (t.who && !a[t.who]) || e.d !== (e.d | 0) || e.d < 0 || e.d >= DAYS.length || typeof e.v !== 'number' || !isFinite(e.v)) return;
      (a.marks[t.k] = a.marks[t.k] || [])[e.d] = e.v;
    });
    list.map = map;
    return list;
  }
  function eligible(a) { return TESTS.filter(function (t) { return !t.who || a[t.who]; }).map(function (t) { return t.k; }); }
  function pts(a, k) { var m = a.marks[k], out = []; if (!m) return null; m.forEach(function (v, d) { if (v != null) out.push([d, v]); }); return out.length ? out : null; }
  function better(t, x, y) { return t.hi ? x > y : x < y; }
  function bestOf(t, p) { var b = p[0][1]; p.forEach(function (x) { if (better(t, x[1], b)) b = x[1]; }); return b; }
  function isPR(t, p) { if (p.length < 2) return false; var last = p[p.length - 1][1]; for (var i = 0; i < p.length - 1; i++) if (!better(t, last, p[i][1])) return false; return true; }
  function delta(t, p) { if (p.length < 2) return 0; var d = t.hi ? p[p.length - 1][1] - p[0][1] : p[0][1] - p[p.length - 1][1]; return Math.round(d * 100) / 100; }
  function fmt(t, v) { return (+v).toFixed(t.dp); }
  function changeTxt(t, p, short) {
    if (p.length < 2) return short ? 'first day' : 'First combine day';
    var d = delta(t, p), mag = Math.abs(d).toFixed(t.dp), s;
    if (+mag === 0) return short ? 'no change' : 'Same as ' + DSHORT[p[0][0]];
    s = t.unit === 'sec' ? mag + ' sec ' + (d > 0 ? 'faster' : 'slower') : (d > 0 ? 'Up ' : 'Down ') + mag + ' ' + t.unit;
    return short ? s.charAt(0).toLowerCase() + s.slice(1) : s + ' since ' + DSHORT[p[0][0]];
  }
  function board(k, age) {
    var t = TBYK[k], rows = [];
    S.forEach(function (a) { if (age && a.age !== age) return; var p = pts(a, k); if (p) rows.push({ a: a, p: p, best: bestOf(t, p), pr: isPR(t, p) }); });
    rows.sort(function (x, y) { return (t.hi ? y.best - x.best : x.best - y.best) || x.a.name.localeCompare(y.a.name); });
    rows.forEach(function (r) { r.rank = 1 + rows.filter(function (o) { return better(t, o.best, r.best); }).length; });
    return rows;
  }

  /* ---------- pieces ---------- */
  function fact(n, label) { return '<div class="fact"><b>' + n + '</b><span>' + label + '</span></div>'; }
  function factsHtml() {
    var days = {}, prs = 0;
    S.forEach(function (a) { TESTS.forEach(function (t) { var p = pts(a, t.k); if (!p) return; p.forEach(function (x) { days[x[0]] = 1; }); if (isPR(t, p)) prs++; }); });
    return fact(S.length, 'Demo athletes tested') + fact(TESTS.length, 'Tests on every combine day') + fact(Object.keys(days).length, 'Combine days since August') + fact(prs, 'Personal records on the latest day');
  }

  function boardHtml() {
    var t = TBYK[st.t], rows = board(st.t, st.age), top = rows.slice(0, 10);
    var me = st.picked && rows.filter(function (r) { return r.a.id === st.a; })[0], extra = me && top.indexOf(me) < 0 ? me : null;
    var head = '<div class="sheetbox__top"><div><h3>' + esc(t.name) + ' / ' + (st.age || 'All ages') + '</h3><p class="combine-sub">' +
      (rows.length > 10 ? 'Top 10 of ' + rows.length + ' athletes. ' : rows.length + (rows.length === 1 ? ' athlete. ' : ' athletes. ')) + 'Her best mark from every combine day. ' + (t.hi ? 'Higher' : 'Lower') + ' is better.' +
      (t.who === 'P' ? ' Pitchers only.' : t.who === 'C' ? ' Catchers only.' : '') + '</p></div>' + H.sample('Sample data') + '</div>';
    if (!rows.length) return '<div class="sheetbox combine-board">' + head + '<div class="combine-none"><b>No results yet</b><span>Try another age group.</span></div></div>';
    var shown = top.concat(extra ? [extra] : []).map(function (r) { return r.best; }), mn = Math.min.apply(null, shown), mx = Math.max.apply(null, shown);
    var w = function (v) { if (mx === mn) return 100; var f = t.hi ? (v - mn) / (mx - mn) : (mx - v) / (mx - mn); return Math.round(28 + 72 * f); };
    var row = function (r, isExtra) {
      return '<tr class="' + (r.rank === 1 ? 'is-first ' : r.rank <= 3 ? 'is-top ' : '') + (st.picked && r.a.id === st.a ? 'is-me ' : '') + (isExtra ? 'is-extra' : '') + '">' +
        '<td class="combine-rk"><b>' + r.rank + '</b></td>' +
        '<td class="combine-nm"><button type="button" data-cba="' + r.a.id + '" aria-controls="cbAth">' + esc(r.a.name) + '</button><span><i class="combine-m">' + r.a.age + ' / ' + esc(r.a.pos) + ' / </i>Class of ' + r.a.grad + '</span></td>' +
        '<td class="combine-ag">' + r.a.age + '</td><td class="combine-ps">' + esc(r.a.pos) + '</td>' +
        '<td class="combine-mk"><b>' + fmt(t, r.best) + '</b><small>' + t.unit + '</small>' + (r.pr ? '<span class="tag tag--red" title="Her latest mark is her best yet">PR</span>' : '') + '</td>' +
        '<td class="combine-br"><i style="width:' + w(r.best) + '%"></i></td></tr>';
    };
    var imp = rows.map(function (r) { return [r, delta(t, r.p)]; }).sort(function (x, y) { return y[1] - x[1]; })[0];
    return '<div class="sheetbox combine-board">' + head +
      '<table class="combine-tbl"><thead><tr><th>Rank</th><th>Athlete</th><th>Age</th><th>Position</th><th>Best</th><th><span class="combine-sr">Compared with the top mark</span></th></tr></thead><tbody>' +
      top.map(function (r) { return row(r); }).join('') + (extra ? row(extra, true) : '') + '</tbody></table>' +
      '<div class="combine-foot">' + (imp && imp[1] > 0 ? '<span>Most improved since ' + DSHORT[imp[0].p[0][0]] + ': <button type="button" data-cba="' + imp[0].a.id + '" aria-controls="cbAth">' + esc(imp[0].a.name) + '</button>, ' + changeTxt(t, imp[0].p, true) + '</span>' : '') +
      '<span><span class="tag tag--red">PR</span> Her latest mark is her best yet</span></div></div>';
  }

  function chart(t, p, age) {
    var W = 240, HT = 68, n = p.length, vals = p.map(function (x) { return x[1]; }), mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    /* a fixed minimum scale per age group, so a tiny change looks tiny */
    var mid = (mx + mn) / 2, half = Math.max(mx - mn, (t.r[age][1] - t.r[age][0]) * 0.4) * 0.6, best = bestOf(t, p), top = 11, bot = HT - 11;
    mn = mid - half; mx = mid + half;
    var xy = p.map(function (x, i) { var f = (x[1] - mn) / (mx - mn); if (!t.hi) f = 1 - f; return [Math.round((i + 0.5) * W / n * 10) / 10, Math.round((bot - f * (bot - top)) * 10) / 10]; });
    var line = xy.map(function (c) { return c.join(','); }).join(' ');
    return '<div class="combine-chw"><svg class="combine-ch" viewBox="0 0 ' + W + ' ' + HT + '" role="img" aria-label="' + esc(t.name + ': ' + p.map(function (x) { return DSHORT[x[0]] + ' ' + fmt(t, x[1]); }).join(', ') + ' ' + t.unit) + '">' +
      [top, (top + bot) / 2, bot].map(function (y) { return '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '"/>'; }).join('') +
      (n > 1 ? '<polygon points="' + xy[0][0] + ',' + HT + ' ' + line + ' ' + xy[n - 1][0] + ',' + HT + '"/><polyline points="' + line + '"/>' : '') +
      xy.map(function (c, i) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (p[i][1] === best ? 6 : 4.5) + '"' + (p[i][1] === best ? ' class="is-best"' : '') + '/>'; }).join('') + '</svg></div>';
  }

  function athHtml() {
    var a = S.map[st.a] || S[0], cards = [], nPR = 0, nClub = 0, nUp = 0, nT = 0, days = {}, first = 9;
    eligible(a).forEach(function (k) {
      var t = TBYK[k], p = pts(a, k); if (!p) return;
      var best = bestOf(t, p), pr = isPR(t, p), lead = board(k, a.age)[0], club = lead && lead.best === best, d = delta(t, p);
      nT++; if (pr) nPR++; if (club) nClub++; if (d > 0) nUp++;
      p.forEach(function (x) { days[x[0]] = 1; }); if (p[0][0] < first) first = p[0][0];
      cards.push('<article class="combine-card"><div><h4>' + esc(t.name) + '</h4><p class="combine-card__u">' + LONG[t.unit] + ', ' + (t.hi ? 'higher' : 'lower') + ' is better</p></div>' +
        (pr || club ? '<div class="combine-badges">' + (pr ? '<span class="tag tag--red">Personal record</span>' : '') + (club ? '<span class="tag tag--ink">Club best in her age group</span>' : '') + '</div>' : '') +
        chart(t, p, a.age) +
        '<div class="combine-days" style="grid-template-columns:repeat(' + p.length + ',minmax(0,1fr))">' + p.map(function (x) { return '<span' + (x[1] === best ? ' class="is-best"' : '') + '><i>' + DSHORT[x[0]] + '</i><b>' + fmt(t, x[1]) + '</b></span>'; }).join('') + '</div>' +
        '<p class="combine-chg' + (d > 0 ? ' is-up' : d < 0 ? ' is-down' : '') + '">' + changeTxt(t, p) + '</p></article>');
    });
    var nm = a.name.split(' ');
    return '<div class="combine-ath">' +
      '<div class="combine-ath__top"><span class="combine-av" aria-hidden="true">' + esc(H.ini(a.name)) + '</span><div><p class="kicker">' + a.age + ' / Class of ' + a.grad + '</p>' +
      '<h3 class="disp">' + esc(nm[0]) + ' <span class="wm">' + esc(nm.slice(1).join(' ')) + '</span></h3>' +
      '<div class="combine-ath__tags"><span class="tag tag--ink">' + esc(a.pos) + '</span><span class="tag">' + a.age + '</span>' + H.sample('Demo athlete') + '</div></div></div>' +
      '<div class="nums combine-nums"><div><b>' + nPR + '</b><span>Personal records right now</span></div><div><b>' + nClub + '</b><span>Club bests in ' + a.age + '</span></div>' +
      '<div><b>' + nUp + '<small> of ' + nT + '</small></b><span>Tests up since ' + DSHORT[first === 9 ? 0 : first] + '</span></div><div><b>' + Object.keys(days).length + '</b><span>Combine days</span></div></div>' +
      '<p class="combine-hint">Every chart climbs when she gets better, timed tests included. Her best mark is in red.</p>' +
      '<div class="combine-cards">' + cards.join('') + '</div></div>';
  }

  function athOptions(sel) {
    return AGES.map(function (g) {
      return '<optgroup label="' + g + '">' + S.filter(function (a) { return a.age === g; }).map(function (a) { return '<option value="' + a.id + '"' + (a.id === sel ? ' selected' : '') + '>' + esc(a.name) + ', ' + esc(a.pos) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
  }

  /* ---------- coach entry (sample) ---------- */
  function unlocked() { try { return memOk || sessionStorage.getItem(OKKEY) === '1'; } catch (e) { return memOk; } }
  function setUnlocked(v) { memOk = v; try { if (v) sessionStorage.setItem(OKKEY, '1'); else sessionStorage.removeItem(OKKEY); } catch (e) { } }
  function hintTxt(a, t, d) {
    var p = pts(a, t.k), cur = a.marks[t.k] && a.marks[t.k][d], lead = board(t.k, a.age)[0];
    return (p ? 'Her marks: ' + p.map(function (x) { return DSHORT[x[0]] + ' ' + fmt(t, x[1]); }).join(', ') + ' ' + t.unit + '. ' : 'No marks yet. ') +
      (lead ? 'Club best ' + a.age + ': ' + fmt(t, lead.best) + ' ' + t.unit + (lead.a.id === a.id ? ', hers.' : ' (' + lead.a.name + ').') : '') +
      (cur != null ? ' Saving replaces her ' + DSHORT[d] + ' mark.' : '');
  }
  function testOptions(a, sel) { return eligible(a).map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + TBYK[k].name + '</option>'; }).join(''); }
  function logHtml() {
    var list = saved();
    if (!list.length) return '<p class="combine-log__none">Results you save show up here. In this sample they stay on this device.</p>';
    var rows = list.map(function (e, i) { return [e, i]; }).reverse().filter(function (x) { return S.map[x[0].a] && TBYK[x[0].t]; });
    return '<div class="combine-log"><h3>Saved on this device <b>' + rows.length + '</b></h3><ul>' + rows.slice(0, 12).map(function (x) {
      var e = x[0], a = S.map[e.a], t = TBYK[e.t];
      return '<li><span><b>' + esc(a.name) + '</b> ' + esc(t.name) + ': ' + fmt(t, e.v) + ' ' + t.unit + '<i>' + (DAYS[e.d] || '') + '</i></span><button type="button" data-cbdel="' + x[1] + '" aria-label="Remove ' + esc(a.name + ' ' + t.name) + '">Remove</button></li>';
    }).join('') + '</ul>' + (rows.length > 12 ? '<p class="combine-log__none" style="margin:0 0 12px">And ' + (rows.length - 12) + ' more.</p>' : '') +
      '<button type="button" class="combine-lock" id="cbClear">Remove all</button></div>';
  }
  function coachHtml() {
    if (!unlocked()) {
      return '<div class="blk__top"><h2>Enter results</h2>' + H.sample() + '</div>' +
        '<p class="combine-lt">On combine day, INPOWERiQ staff and AF coaches type each result in from a phone. It lands on the leaderboards and on her page right away.</p>' +
        '<p class="combine-code">Sample site: the demo code is <b>' + CODE + '</b></p>' +
        '<form class="form" id="cbLock" novalidate>' + H.field('cbCode', 'Coach code', 'text', 1, ' inputmode="numeric" autocomplete="off"') +
        '<div><button class="btn btn--red" type="submit">Open results entry</button></div><p class="form__ok combine-bad" id="cbBad" role="alert">That code is not right. The demo code is ' + CODE + '.</p></form>';
    }
    var a = S.map[coach.a] || S.map[st.a] || S[0], el = eligible(a), t = TBYK[el.indexOf(coach.t) > -1 ? coach.t : el[0]], p = pts(a, t.k);
    coach.a = a.id; coach.t = t.k;
    return '<div class="blk__top"><h2>Enter results</h2><span class="combine-coach__act">' + H.sample() + '<button type="button" class="combine-lock" id="cbOut">Lock</button></span></div>' +
      '<form class="form" id="cbF" novalidate>' +
      '<div class="fld"><label for="cbWho">Athlete</label><select id="cbWho">' + athOptions(a.id) + '</select></div>' +
      '<div class="two"><div class="fld"><label for="cbTest">Test</label><select id="cbTest">' + testOptions(a, t.k) + '</select></div>' +
      '<div class="fld"><label for="cbDay">Combine day</label><select id="cbDay">' + DAYS.map(function (d, i) { return '<option value="' + i + '"' + (i === coach.d ? ' selected' : '') + '>' + d + (i === BASE ? ' (new)' : '') + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="fld"><label for="cbV" id="cbVl">Result in ' + LONG[t.unit] + '</label><input id="cbV" type="text" inputmode="decimal" autocomplete="off" placeholder="' + (p ? 'Last: ' + fmt(t, p[p.length - 1][1]) : '') + '"></div>' +
      '<p class="tsess" id="cbHint">' + esc(hintTxt(a, t, coach.d)) + '</p>' +
      '<p class="form__ok combine-bad" id="cbErr" role="alert"></p>' +
      '<div><button class="btn btn--red" type="submit">Save result</button></div>' +
      '<div class="form__ok combine-ok' + (coach.ok ? ' on' : '') + '" id="cbOk" role="status">' + coach.ok + '</div></form>' + logHtml();
  }
  function renderCoach() { q('cbCoach').innerHTML = coachHtml(); }
  function syncCoach() {
    var who = q('cbWho'), ts = q('cbTest'), dy = q('cbDay'); if (!who) return;
    var a = S.map[who.value], el = eligible(a), k = el.indexOf(ts.value) > -1 ? ts.value : el[0];
    ts.innerHTML = testOptions(a, k); ts.value = k;
    var t = TBYK[k], p = pts(a, k);
    coach.a = a.id; coach.t = k; coach.d = +dy.value;
    q('cbVl').textContent = 'Result in ' + LONG[t.unit];
    q('cbV').placeholder = p ? 'Last: ' + fmt(t, p[p.length - 1][1]) : '';
    q('cbHint').textContent = hintTxt(a, t, coach.d);
    q('cbErr').classList.remove('on');
  }
  function saveResult() {
    var a = S.map[coach.a], t = TBYK[coach.t], d = coach.d, inp = q('cbV'), err = q('cbErr');
    var raw = String(inp.value).replace(',', '.').replace(/[^0-9.]/g, ''), v = parseFloat(raw);
    if (!(v >= t.min && v <= t.max)) {
      err.textContent = raw ? 'Check that number. ' + t.name + ' is usually between ' + t.min + ' and ' + t.max + ' ' + LONG[t.unit] + '.' : 'Type her result first.';
      err.classList.add('on'); inp.focus(); return;
    }
    v = snap(t, v);
    var lead = board(t.k, a.age)[0];
    var list = saved(); list.push({ a: a.id, t: t.k, d: d, v: v, at: Date.now() }); H.sset(KEY, list);
    st.t = t.k; st.age = a.age; st.a = a.id; st.picked = true;
    S = build();
    var p = pts(S.map[a.id], t.k), pr = p[p.length - 1][0] === d && isPR(t, p), club = !lead || better(t, v, lead.best);
    coach.ok = 'Saved: <b>' + esc(a.name) + '</b>, ' + esc(t.name.toLowerCase()) + ' ' + fmt(t, v) + ' ' + t.unit + ', ' + DAYS[d] + '.' + (pr ? ' New personal record.' : '') + (club ? ' New club best for ' + a.age + '.' : '') +
      '<span class="combine-ok__go"><a href="#board">See the leaderboard</a><a href="#athlete">Open her results</a></span>';
    draw(); renderCoach();
  }

  /* ---------- page ---------- */
  function draw() {
    S = build();
    q('cbFacts').innerHTML = factsHtml();
    q('cbBoard').innerHTML = boardHtml();
    q('cbAth').innerHTML = athHtml();
    q('cbPick').value = st.a;
    document.querySelectorAll('[data-cbt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cbt === st.t)); });
    document.querySelectorAll('[data-cbg]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cbg === st.age)); });
    try { history.replaceState(null, '', location.pathname + '?t=' + st.t + (st.age ? '&age=' + st.age : '') + '&a=' + st.a + location.hash); } catch (e) { }
  }

  X.pages.combine = function (h) {
    H = h; S = build();
    var t = H.qs.get('t'), g = H.qs.get('age'), a = H.qs.get('a');
    st.t = TBYK[t] ? t : 'ev'; st.age = AGES.indexOf(g) > -1 ? g : '';
    st.picked = !!S.map[a]; st.a = st.picked ? a : (board(st.t, st.age)[0] || { a: S[0] }).a.id;
    var f = H.A.facility;
    return '<section class="bighero combine-hero"><img src="' + H.ph(6417) + '" alt="Players hitting in the indoor cages at ' + esc(f.name) + '" style="object-position:50% 74%"><div class="bighero__t">' +
      '<p class="kicker" style="color:var(--sky)">INPOWERiQ / McKinney, Texas</p><h1 class="disp">Combine</h1>' +
      '<p>Testing results from INPOWERiQ metrics combine days: Rapsodo hitting and pitching, speed and power. ' + H.sample('Sample data') + '</p></div></section>' +
      '<section class="facts"><div class="wrap facts__in" id="cbFacts">' + factsHtml() + '</div></section>' +

      '<section class="sec" id="board"><div class="wrap"><div class="sec__head"><p class="kicker">Leaderboards</p><h2 class="disp">Top 10, <span class="wm">by test.</span></h2>' +
      '<p>Pick a test and an age group. Tap a name to see all of her combine days. Every athlete and number here is made up to show how it would look.</p></div>' +
      '<div class="filters combine-filters"><div class="filters__row" role="group" aria-label="Test"><span class="filters__lab">Test</span>' +
      TESTS.map(function (x) { return '<button type="button" class="chip" data-cbt="' + x.k + '" aria-pressed="' + (x.k === st.t) + '">' + x.chip + '</button>'; }).join('') + '</div>' +
      '<div class="filters__row" role="group" aria-label="Age group"><span class="filters__lab">Age</span>' +
      [''].concat(AGES).map(function (x) { return '<button type="button" class="chip" data-cbg="' + x + '" aria-pressed="' + (x === st.age) + '">' + (x || 'All ages') + '</button>'; }).join('') + '</div></div>' +
      '<div id="cbBoard">' + boardHtml() + '</div>' +
      '<p class="combine-coachlink"><a class="more" href="#enter">Coaches: enter results ' + H.I.arrow + '</a></p></div></section>' +

      '<section class="sec sec--soft" id="athlete"><div class="wrap"><div class="sec__head"><p class="kicker">Athlete view</p><h2 class="disp">Her numbers, <span class="wm">day by day.</span></h2></div>' +
      '<div class="combine-pick"><div class="fld"><label for="cbPick">Pick an athlete</label><select id="cbPick">' + athOptions(st.a) + '</select></div><a class="more" href="#board">Back to the leaderboard</a></div>' +
      '<div id="cbAth">' + athHtml() + '</div></div></section>' +

      '<section class="sec sec--ink"><div class="wrap"><div class="sec__head"><p class="kicker">What gets tested</p><h2 class="disp">Eight tests. <span class="wm">Every combine day.</span></h2>' +
      '<p>Rapsodo hitting and pitching, plus speed and power. The same tests every time, so the only thing that changes is her.</p></div><div class="combine-tests">' +
      TESTS.map(function (x) { return '<div class="combine-test"><h3>' + x.name + '</h3><p class="combine-test__u">' + LONG[x.unit] + ', ' + (x.hi ? 'higher' : 'lower') + ' is better</p><p>' + x.how + '</p><span class="tag">' + (x.who === 'P' ? 'Pitchers' : x.who === 'C' ? 'Catchers' : 'Every player') + '</span></div>'; }).join('') +
      '</div></div></section>' +

      '<section class="sec" id="enter"><div class="wrap"><div class="sec__head"><p class="kicker">On combine day</p><h2 class="disp">Results in. <span class="wm">Right away.</span></h2>' +
      '<p>Staff type each result from a phone, and it shows up on the leaderboards and on her page at once. Families sign up for the next combine here too.</p></div>' +
      '<div class="pgrid"><div class="blk blk--ink combine-coach" id="cbCoach">' + coachHtml() + '</div>' +
      '<div class="blk"><div class="blk__top"><h2>Test at the next combine</h2>' + H.sample() + '</div><p>Tell us who is testing and we will confirm her time slot.</p>' +
      '<form class="form" data-sample data-kind="Combine sign up" novalidate style="margin-top:14px"><div class="two">' + H.field('csN', 'Player name', 'text', 1) + H.select('csA', 'Age group', ['10U', '12U', '14U', '16U', '18U']) + '</div>' +
      '<div class="two">' + H.field('csP', 'Positions', 'text') + H.field('csG', 'Graduation year', 'text', 0, ' inputmode="numeric"') + '</div>' +
      '<div class="two">' + H.field('csE', 'Parent email', 'email', 1) + H.field('csPh', 'Parent phone', 'tel') + '</div>' +
      '<div><button class="btn btn--ink" type="submit">Save my spot</button></div>' + H.okMsg() + '</form>' +
      '<p class="mt"><a class="more" href="facility.html">About ' + esc(f.name) + ' ' + H.I.arrow + '</a></p></div></div>' +
      '<p class="note">Every athlete and every number on this page is made-up demo data, shown to give an idea of the finished page. In the full build, INPOWERiQ staff enter real results on combine day and each family sees her progress here.</p></div></section>';
  };

  X.init.combine = function (h) {
    H = h;
    var main = document.getElementById('main'), box = q('cbCoach');
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cbt]');
      if (b) { st.t = b.dataset.cbt; draw(); return; }
      b = e.target.closest('[data-cbg]');
      if (b) { st.age = b.dataset.cbg; draw(); return; }
      b = e.target.closest('[data-cba]');
      if (b) { st.a = b.dataset.cba; st.picked = true; draw(); q('cbPick').scrollIntoView({ block: 'start' }); return; }
      b = e.target.closest('[data-cbdel]');
      if (b) { var l = saved(); l.splice(+b.dataset.cbdel, 1); H.sset(KEY, l); coach.ok = ''; draw(); renderCoach(); return; }
      if (e.target.closest('#cbClear')) { H.sset(KEY, []); coach.ok = ''; draw(); renderCoach(); return; }
      if (e.target.closest('#cbOut')) { setUnlocked(false); coach.ok = ''; renderCoach(); }
    });
    q('cbPick').addEventListener('change', function (e) { st.a = e.target.value; st.picked = true; draw(); });
    box.addEventListener('change', function (e) { if (e.target.closest('#cbF') && e.target.tagName === 'SELECT') syncCoach(); });
    box.addEventListener('submit', function (e) {
      e.preventDefault();
      if (e.target.id === 'cbLock') {
        if (q('cbCode').value.trim() === CODE) { setUnlocked(true); coach.a = st.a; coach.ok = ''; renderCoach(); q('cbWho').focus(); }
        else q('cbBad').classList.add('on');
      } else if (e.target.id === 'cbF') { saveResult(); }
    });
  };

  /* home page block: the top mark in three tests, with a link to the page */
  X.blocks.combineTeaser = function (h) {
    H = h; S = build();
    var tiles = ['ev', 'ps', 's60'].map(function (k) {
      var t = TBYK[k], r = board(k, '')[0];
      return r ? '<a class="combine-tile" href="combine.html?t=' + k + '&amp;a=' + r.a.id + '"><b>' + fmt(t, r.best) + '<small>' + t.unit + '</small></b><span>' + t.top + '</span><em>' + esc(r.a.name) + ' / ' + r.a.age + ' / ' + esc(r.a.pos) + '</em></a>' : '';
    }).join('');
    return '<section class="sec combine-teaser"><div class="wrap combine-tz"><div><p class="kicker">INPOWERiQ metrics combine</p><h2 class="disp">Measured, <span class="wm">not guessed.</span></h2>' +
      '<p class="lead">Rapsodo hitting and pitching, speed and power, tested on combine days at the club\'s home facility. Every athlete can see her numbers climb.</p>' +
      '<div class="hero__cta"><a class="btn btn--ink" href="combine.html">See the combine results ' + H.I.arrow + '</a></div></div>' +
      '<div class="combine-tz__tiles"><p class="combine-tz__lab">Club bests right now ' + H.sample('Sample data') + '</p>' + tiles + '</div></div></section>';
  };
})();
