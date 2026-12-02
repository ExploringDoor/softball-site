/* American Freedom sample: season stats pulled from GameChanger after every game.
   GameChanger team pages need a sign in, so every number here is SAMPLE. Player rows use DEMO names only:
   made up stats are never attached to a real player. Team records and totals are labeled sample. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var FIRST = ['Ava', 'Brooke', 'Callie', 'Delaney', 'Emery', 'Finley', 'Gracie', 'Harper', 'Ivy', 'Jordyn', 'Kenzie', 'Laney', 'Maci', 'Nora', 'Oakley', 'Presley', 'Quinn', 'Reagan', 'Sadie', 'Tatum', 'Lainey', 'Rory', 'Wren', 'Josie'];
  var LAST = 'BCDFGHJKLMNPRSTVWY';
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function hash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1000003; return h; }
  var AGE_POW = { '8U': 0.7, '9U': 0.75, '10U': 0.8, '12U': 0.9, '14U': 1, '16U': 1.08, '18U': 1.12 };
  var cache = {}, REAL = null;
  /* every real "First L." on any roster, so a demo name never matches a real girl */
  function real(H) { if (REAL) return REAL; REAL = {}; H.TEAMS.forEach(function (t) { t.roster.forEach(function (p) { if (p.f && p.l) REAL[p.f.trim().split(' ')[0] + ' ' + p.l.trim()[0].toUpperCase() + '.'] = 1; }); }); return REAL; }
  var HH = null;
  function base(t) {
    if (cache[t.id]) return cache[t.id];
    var r = rng(hash(t.id) + 99), pow = AGE_POW[t.age] || 1, n = Math.max(10, Math.min(13, t.roster.length || 11)), used = {}, P = [], pit = [];
    var g = 28 + Math.floor(r() * 18), w = Math.floor(g * (0.45 + r() * 0.35)), tie = Math.floor(r() * 3), l = g - w - tie;
    for (var i = 0; i < n; i++) {
      var nm; var RN = real(HH); do { nm = FIRST[Math.floor(r() * FIRST.length)] + ' ' + LAST[Math.floor(r() * LAST.length)] + '.'; } while (used[nm] || RN[nm]); used[nm] = 1;
      var pa = Math.floor(g * (2.2 + r() * 1.3)), bb = Math.floor(pa * (0.06 + r() * 0.1)), hbp = Math.floor(r() * 5), ab = pa - bb - hbp - Math.floor(r() * 4);
      var avg = Math.min(0.52, Math.max(0.18, (0.24 + r() * 0.2) * pow)), h = Math.round(ab * avg), hr = Math.floor(h * r() * 0.12 * pow), d3 = Math.floor(h * r() * 0.05), d2 = Math.floor(h * (0.12 + r() * 0.16));
      var p = { name: nm, g: g - Math.floor(r() * 4), pa: pa, ab: ab, h: h, d2: d2, d3: d3, hr: hr, bb: bb, hbp: hbp, k: Math.floor(ab * (0.08 + r() * 0.16)), r: Math.floor(h * (0.5 + r() * 0.5)), rbi: Math.floor(h * (0.45 + r() * 0.6)), sb: Math.floor(r() * r() * 22) };
      p.avg = p.h / p.ab; p.obp = (p.h + p.bb + p.hbp) / p.pa; p.slg = (p.h + p.d2 + 2 * p.d3 + 3 * p.hr) / p.ab; p.ops = p.obp + p.slg;
      P.push(p);
      if (i < 3) { var ip = g * (i === 0 ? 2.4 : i === 1 ? 1.7 : 0.9) * (0.8 + r() * 0.3), era = Math.max(0.8, (1.2 + r() * 3.2) / pow), er = Math.round(era * ip / 7); pit.push({ name: nm, app: Math.floor(g * (0.4 + r() * 0.3)), ip: Math.round(ip * 3) / 3, er: er, era: er * 7 / ip, k: Math.round(ip * (0.8 + r() * 0.9) * pow), bb: Math.round(ip * (0.2 + r() * 0.35)), ha: Math.round(ip * (0.7 + r() * 0.5)), w: 0 }); }
    }
    var wl = w; pit.forEach(function (x, i) { x.w = i === 2 ? wl : Math.floor(w * (i === 0 ? 0.5 : 0.35)); wl -= x.w; x.whip = (x.bb + x.ha) / x.ip; });
    var tot = P.reduce(function (a, p) { a.ab += p.ab; a.h += p.h; a.r += p.r; a.hr += p.hr; a.sb += p.sb; return a; }, { ab: 0, h: 0, r: 0, hr: 0, sb: 0 });
    var ip = pit.reduce(function (a, x) { return a + x.ip; }, 0), er = pit.reduce(function (a, x) { return a + x.er; }, 0);
    cache[t.id] = { g: g, w: w, l: l, t: tie, P: P, pit: pit, avg: tot.h / tot.ab, rs: tot.r, ra: Math.round(er * 1.25), hr: tot.hr, sb: tot.sb, era: er * 7 / ip };
    return cache[t.id];
  }
  /* season stats = the GameChanger season (sample) plus every box score a coach texted in (x-textin.js, af_textin) */
  function derive(p) { p.avg = p.ab ? p.h / p.ab : 0; p.obp = p.pa ? (p.h + p.bb + p.hbp) / p.pa : 0; p.slg = p.ab ? (p.h + p.d2 + 2 * p.d3 + 3 * p.hr) / p.ab : 0; p.ops = p.obp + p.slg; }
  function team(t) {
    var b = base(t), tx = (X.TEXTIN && HH ? X.TEXTIN.list(HH) : []).filter(function (r) { return r.team === t.id && (r.bat || r.pit); });
    if (!tx.length) return b;
    var s = JSON.parse(JSON.stringify(b)), byN = {}, byP = {};
    s.P.forEach(function (p) { byN[p.name] = p; }); s.pit.forEach(function (x) { byP[x.name] = x; });
    tx.forEach(function (r) {
      var res = r.a > r.o ? 'w' : r.a < r.o ? 'l' : 't'; s.g++; s[res]++;
      (r.bat || []).forEach(function (l) { var p = byN[l[0]]; if (!p) return; p.g++; p.ab += l[1]; p.r += l[2]; p.h += l[3]; p.rbi += l[4]; p.bb += l[5]; p.k += l[6]; p.hr += l[7] || 0; p.d2 += l[8] || 0; p.pa += l[1] + l[5]; p.txt = (p.txt || 0) + 1; derive(p); });
      (r.pit || []).forEach(function (l) { var x = byP[l[0]]; if (!x) return; x.app++; x.ip += l[1]; x.ha += l[2]; x.er += l[3]; x.bb += l[4]; x.k += l[5]; if (l[6]) x.w++; x.era = x.er * 7 / x.ip; x.whip = (x.bb + x.ha) / x.ip; x.txt = (x.txt || 0) + 1; });
    });
    var tot = s.P.reduce(function (a, p) { a.ab += p.ab; a.h += p.h; a.r += p.r; return a; }, { ab: 0, h: 0, r: 0 });
    s.avg = tot.h / tot.ab; s.rs = tot.r;
    var ip = s.pit.reduce(function (a, x) { return a + x.ip; }, 0), er = s.pit.reduce(function (a, x) { return a + x.er; }, 0); s.era = er * 7 / ip; s.texted = tx.length;
    return s;
  }
  /* for x-textin.js: the demo players a team's box score lists */
  X.STATS = { lineup: function (H, t) { HH = H; var b = base(t); return { bat: b.P.slice(0, 9).map(function (p) { return p.name; }), pit: b.pit.slice(0, 2).map(function (x) { return x.name; }) }; } };
  function f3(v) { var s = v.toFixed(3); return v < 1 ? s.slice(1) : s; }
  function f2(v) { return v.toFixed(2); }
  function ipTxt(v) { var w = Math.floor(v + 1e-6), f = Math.round((v - w) * 3); return w + (f ? '.' + f : ''); }
  function rec(s) { return s.w + '-' + s.l + (s.t ? '-' + s.t : ''); }

  X.blocks.teamStats = function (H, t) { HH = H;
    if (!t || !t.roster.length) return '';
    var s = team(t);
    return '<div class="stats-team"><div class="blk__top"><h2 class="agehead" style="margin:0">Season stats</h2><span class="stats-gc">' + GC + 'From GameChanger</span>' + H.sample('Sample numbers') + '</div>' +
      '<div class="nums" style="margin:10px 0 12px"><div><b>' + rec(s) + '</b><span>Record</span></div><div><b>' + f3(s.avg) + '</b><span>Team average</span></div><div><b>' + s.rs + '</b><span>Runs scored</span></div><div><b>' + f2(s.era) + '</b><span>Team ERA</span></div></div>' +
      '<a class="more" href="stats.html?t=' + t.id + '">Full batting and pitching stats ' + H.I.arrow + '</a></div>';
  };
  X.blocks.playerStats = function (H, p) {
    var cols = ['AVG', 'OBP', 'SLG', 'H', 'HR', 'RBI', 'SB'];
    return '<div class="stats-me"><div class="blk__top"><h2>Her season stats</h2><span class="stats-gc">' + GC + 'From GameChanger</span></div>' +
      '<div class="stats-me__row">' + cols.map(function (c) { return '<div><b>--</b><span>' + c + '</span></div>'; }).join('') + '</div>' +
      '<p class="mute" style="font-size:14px;margin-top:10px">Her real numbers fill in here by themselves once her team\'s GameChanger account is connected, and update after every game. Nothing for her coach to type twice.</p></div>';
  };
  var GC = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>';

  var CATS = [['avg', 'Batting average', f3, 1, 'bat'], ['hr', 'Home runs', String, 1, 'bat'], ['rbi', 'RBI', String, 1, 'bat'], ['ops', 'OPS', f3, 1, 'bat'], ['sb', 'Stolen bases', String, 1, 'bat'], ['era', 'ERA', f2, 0, 'pit'], ['k', 'Strikeouts', String, 1, 'pit'], ['whip', 'WHIP', f2, 0, 'pit']];
  X.pages.stats = function (H) { HH = H;
    var esc = H.esc, tq = H.TBY[H.qs.get('t')], withR = H.TEAMS.filter(function (t) { return t.roster.length; });
    var head = H.pageHead('Season <span class="wm">stats</span>', 'Batting and pitching stats for every American Freedom team, pulled from GameChanger after every game.', tq ? ['team.html?t=' + tq.id, tq.name] : null,
      '<div class="ph__act">' + H.sample('Sample numbers, demo player names') + '</div>') +
      '<section class="sec sec--tight" style="padding-bottom:0"><div class="wrap"><ol class="scores-how"><li><b>1</b><span>Coaches score games in GameChanger like they already do, or <a href="textin.html">text a photo of the box score</a>.</span></li><li><b>2</b><span>After each game every player\'s stats go onto the site by themselves.</span></li><li><b>3</b><span>Team pages, player pages and club leaders update. College coaches see real numbers.</span></li></ol></div></section>';
    if (tq) {
      var s = team(tq);
      return head + '<section class="sec sec--tight"><div class="wrap"><div class="stats-pick"><label for="stT">Team</label><select id="stT">' + withR.map(function (t) { return '<option value="' + t.id + '"' + (t === tq ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
        (s.texted ? '<p class="stats-txnote">' + s.texted + (s.texted === 1 ? ' box score' : ' box scores') + ' texted in by the coach ' + (s.texted === 1 ? 'is' : 'are') + ' already added to these numbers. <a href="textin.html">How it works</a></p>' : '') + '<div class="nums"><div><b>' + rec(s) + '</b><span>Record (' + s.g + ' games)</span></div><div><b>' + f3(s.avg) + '</b><span>Team average</span></div><div><b>' + s.rs + ' / ' + s.ra + '</b><span>Runs for / against</span></div><div><b>' + f2(s.era) + '</b><span>Team ERA</span></div></div>' +
        '<div class="sheetbox" style="margin-top:0"><div class="sheetbox__top"><h3>Batting</h3><span class="stats-gc stats-gc--ink">' + GC + 'GameChanger</span></div><div class="tblwrap"><table class="tbl stats-tbl"><thead><tr><th>Player</th><th>G</th><th>PA</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>R</th><th>BB</th><th>K</th><th>SB</th><th>AVG</th><th>OBP</th><th>SLG</th><th>OPS</th></tr></thead><tbody>' +
        s.P.slice().sort(function (a, b) { return b.avg - a.avg; }).map(function (p) { return '<tr' + (p.txt ? ' class="stats-new"' : '') + '><td>' + esc(p.name) + (p.txt ? ' <span class="stats-tx">+ texted</span>' : '') + '</td><td>' + p.g + '</td><td>' + p.pa + '</td><td>' + p.ab + '</td><td>' + p.h + '</td><td>' + p.d2 + '</td><td>' + p.d3 + '</td><td>' + p.hr + '</td><td>' + p.rbi + '</td><td>' + p.r + '</td><td>' + p.bb + '</td><td>' + p.k + '</td><td>' + p.sb + '</td><td><b>' + f3(p.avg) + '</b></td><td>' + f3(p.obp) + '</td><td>' + f3(p.slg) + '</td><td>' + f3(p.ops) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div class="sheetbox"><div class="sheetbox__top"><h3>Pitching</h3><span class="stats-gc stats-gc--ink">' + GC + 'GameChanger</span></div><div class="tblwrap"><table class="tbl stats-tbl"><thead><tr><th>Pitcher</th><th>APP</th><th>W</th><th>IP</th><th>H</th><th>ER</th><th>BB</th><th>K</th><th>ERA</th><th>WHIP</th></tr></thead><tbody>' +
        s.pit.map(function (x) { return '<tr' + (x.txt ? ' class="stats-new"' : '') + '><td>' + esc(x.name) + (x.txt ? ' <span class="stats-tx">+ texted</span>' : '') + '</td><td>' + x.app + '</td><td>' + x.w + '</td><td>' + ipTxt(x.ip) + '</td><td>' + x.ha + '</td><td>' + x.er + '</td><td>' + x.bb + '</td><td>' + x.k + '</td><td><b>' + f2(x.era) + '</b></td><td>' + f2(x.whip) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<p class="note">Sample. The team is real; every number and every player name in these tables is made up. In the full build this is the team\'s own GameChanger season, with each girl\'s real name and stats.</p></div></section>';
    }
    var ages = ['18U', '16U', '14U', '12U', '10U'], age = ages.indexOf(H.qs.get('age')) > -1 ? H.qs.get('age') : '16U';
    var pool = [], ppool = [];
    withR.filter(function (t) { return t.age === age; }).forEach(function (t) { var s = team(t); s.P.forEach(function (p) { if (p.pa >= 50) pool.push([p, t]); }); s.pit.forEach(function (x) { if (x.ip >= 25) ppool.push([x, t]); }); });
    var board = function (c) {
      var src = c[4] === 'pit' ? ppool : pool, top = src.slice().sort(function (a, b) { return c[3] ? b[0][c[0]] - a[0][c[0]] : a[0][c[0]] - b[0][c[0]]; }).slice(0, 5);
      return '<div class="stats-lb"><h3>' + c[1] + '</h3><ol>' + top.map(function (x, i) { return '<li' + (i === 0 ? ' class="is-1"' : '') + '><span class="stats-lb__n">' + (i + 1) + '</span><span class="stats-lb__p">' + esc(x[0].name) + '<a href="stats.html?t=' + x[1].id + '">' + esc(x[1].name) + '</a></span><b>' + c[2](x[0][c[0]]) + '</b></li>'; }).join('') + '</ol></div>';
    };
    return head + '<section class="sec sec--tight"><div class="wrap"><div class="sec__head"><h2 class="disp">Club <span class="wm">leaders</span></h2><p>The best numbers across every AF team in an age group. Minimum 50 plate appearances or 25 innings.</p></div>' +
      '<div class="chips" role="group" aria-label="Age group" style="margin:0 0 18px">' + ages.map(function (a) { return '<a class="chip" href="stats.html?age=' + a + '"' + (a === age ? ' aria-current="true"' : '') + '>' + a + '</a>'; }).join('') + '</div>' +
      '<div class="stats-lbs">' + CATS.map(board).join('') + '</div>' +
      '<div class="stats-pick" style="margin-top:34px"><label for="stT">See a team\'s full stats</label><select id="stT"><option value="">Pick a team</option>' + withR.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<p class="note">Sample. Team names are real; the player names are demo names and every number is made up. In the full build these leaders come straight from each team\'s GameChanger stats.</p></div></section>';
  };
  X.init.stats = function () { var s = document.getElementById('stT'); if (s) s.addEventListener('change', function () { if (s.value) location.href = 'stats.html?t=' + s.value; }); };
})();
