/* American Freedom sample: coaches TEXT a photo or PDF of the GameChanger box score to the club's number,
   and the final goes onto the site by itself (Weekend results, the team page, the home page).
   SAMPLE: the phone number is fake, nothing is sent, and the sample box score is drawn in the browser with demo names.
   Posted results save on this device in localStorage af_textin; x-scores.js shows them with the other finals. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var NUM = '(469) 555-0142', KEY = 'af_textin';
  var DEMO = ['Ava H.', 'Brooke T.', 'Callie M.', 'Emery S.', 'Finley P.', 'Harper D.', 'Ivy N.', 'Maci R.', 'Tatum G.'];

  function list(H) { var l = H.sget(KEY, []); return Array.isArray(l) ? l : []; }
  X.TEXTIN = { list: list };

  /* ---------- a sample box score picture, drawn like a phone screenshot ---------- */
  function hash(s) { var h = 5; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991; return h; }
  function sampleGame(H, t) {
    var h = hash(t.id + 'g'), r = function () { h = (h * 16807) % 2147483647; return (h % 1000) / 1000; };
    var lu = X.STATS ? X.STATS.lineup(H, t) : { bat: DEMO.slice(), pit: DEMO.slice(0, 2) };
    var a = 4 + Math.floor(r() * 6), o = Math.floor(r() * 4), n = 7;
    var split = function (runs, seed) { var q = [0, 0, 0, 0, 0, 0, 0]; for (var k = 0; k < runs; k++) { seed = (seed * 37 + 11) % 997; q[seed % n]++; } return q; };
    /* batting lines: [name, AB, R, H, RBI, BB, K, HR, 2B], runs add up to the final */
    var bat = lu.bat.map(function (nm) { var ab = 3 + (r() < 0.4 ? 1 : 0), hh = Math.min(ab, Math.floor(r() * 3)), bb = r() < 0.25 ? 1 : 0, k = hh < ab && r() < 0.3 ? 1 : 0; return [nm, ab, 0, hh, 0, bb, k, 0, hh && r() < 0.3 ? 1 : 0]; });
    var on = bat.filter(function (b) { return b[3] + b[5] > 0; }); if (!on.length) on = bat;
    for (var x = 0; x < a; x++) { on[x % on.length][2]++; bat[(x * 3 + 1) % bat.length][4]++; }
    if (a >= 6) { bat[3][7] = 1; if (!bat[3][3]) bat[3][3] = 1; }
    var hits = bat.reduce(function (z, b) { return z + b[3]; }, 0);
    /* pitching lines: [name, IP, H, ER, BB, K, win] */
    var p1 = 5, p2 = 2, oh = o + 2 + Math.floor(r() * 3);
    var pit = [[lu.pit[0], p1, Math.ceil(oh * 0.6), Math.min(o, Math.ceil(o * 0.7)), Math.floor(r() * 3), 4 + Math.floor(r() * 5), a > o ? 1 : 0], [lu.pit[1] || lu.pit[0], p2, Math.floor(oh * 0.4), o - Math.min(o, Math.ceil(o * 0.7)), Math.floor(r() * 2), 1 + Math.floor(r() * 3), 0]];
    return { t: t, opp: 'Demo Gray ' + t.age, a: a, o: o, hits: hits, oh: oh, line: { n: n, a: split(a, hash(t.id)), o: split(o, hash(t.id) + 9) }, bat: bat, pit: pit, ev: (t.events[0] && t.events[0][1]) || 'Weekend tournament' };
  }
  function boxImage(g) {
    var W = 720, Hh = 1560, c = document.createElement('canvas'); c.width = W; c.height = Hh; var x = c.getContext('2d');
    var font = function (w, s) { x.font = w + ' ' + s + 'px system-ui, -apple-system, Segoe UI, sans-serif'; };
    x.fillStyle = '#f2f3f5'; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#111827'; x.fillRect(0, 0, W, 96); font('600', 24); x.fillStyle = '#fff'; x.fillText('9:41', 28, 40); font('700', 30); x.textAlign = 'center'; x.fillText('Box Score', W / 2, 76); x.textAlign = 'left';
    x.fillStyle = '#fff'; x.fillRect(24, 116, W - 48, 236);
    font('700', 22); x.fillStyle = '#16a34a'; x.fillText('FINAL', 48, 154); x.fillStyle = '#6b7280'; font('500', 22); x.fillText(g.ev.slice(0, 36), 140, 154);
    [[g.t.name, g.a], [g.opp, g.o]].forEach(function (r, i) { var y = 214 + i * 68; font('700', 32); x.fillStyle = '#111827'; x.fillText(r[0], 48, y); font('800', 46); x.textAlign = 'right'; x.fillText(String(r[1]), W - 52, y + 4); x.textAlign = 'left'; });
    x.fillStyle = '#fff'; x.fillRect(24, 368, W - 48, 172);
    var cols = ['', '1', '2', '3', '4', '5', '6', '7', 'R', 'H'], cx = function (i) { return i === 0 ? 48 : 270 + (i - 1) * 42; };
    font('700', 20); x.fillStyle = '#6b7280'; cols.forEach(function (cl, i) { x.fillText(cl, cx(i), 404); });
    [[g.t.name.replace(/^\d+U\s+/, ''), g.line.a, g.a, g.hits], [g.opp.replace('Demo ', ''), g.line.o, g.o, g.oh]].forEach(function (r, k) { var y = 456 + k * 54; font('600', 22); x.fillStyle = '#111827'; x.fillText(r[0].slice(0, 16), 48, y); r[1].forEach(function (v, i) { x.fillText(String(v), cx(i + 1), y); }); font('800', 22); x.fillText(String(r[2]), cx(8), y); font('600', 22); x.fillText(String(r[3]), cx(9), y); });
    var head = function (y, title, hs, xs) { font('700', 24); x.fillStyle = '#111827'; x.fillText(title, 48, y); font('700', 18); x.fillStyle = '#6b7280'; hs.forEach(function (hh, i) { x.textAlign = 'center'; x.fillText(hh, xs[i], y); x.textAlign = 'left'; }); };
    var BX = [372, 430, 488, 546, 604, 662];
    x.fillStyle = '#fff'; x.fillRect(24, 556, W - 48, 640);
    head(598, 'Batting', ['AB', 'R', 'H', 'RBI', 'BB', 'K'], BX);
    g.bat.forEach(function (b, i) { var y = 646 + i * 58; x.fillStyle = i % 2 ? '#fff' : '#f9fafb'; x.fillRect(32, y - 36, W - 64, 54); font('600', 22); x.fillStyle = '#111827'; x.fillText(b[0] + (b[7] ? '  HR' : ''), 48, y); [b[1], b[2], b[3], b[4], b[5], b[6]].forEach(function (v, k) { x.textAlign = 'center'; x.fillText(String(v), BX[k], y); x.textAlign = 'left'; }); });
    x.fillStyle = '#fff'; x.fillRect(24, 1212, W - 48, 250);
    head(1254, 'Pitching', ['IP', 'H', 'ER', 'BB', 'K'], [430, 488, 546, 604, 662]);
    g.pit.forEach(function (p, i) { var y = 1304 + i * 58; font('600', 22); x.fillStyle = '#111827'; x.fillText(p[0] + (p[6] ? ' (W)' : ''), 48, y); [p[1], p[2], p[3], p[4], p[5]].forEach(function (v, k) { x.textAlign = 'center'; x.fillText(String(v), [430, 488, 546, 604, 662][k], y); x.textAlign = 'left'; }); });
    font('600', 18); x.fillStyle = '#9ca3af'; x.textAlign = 'center'; x.fillText('Sample screenshot with demo names', W / 2, Hh - 40); x.textAlign = 'left';
    return c.toDataURL('image/jpeg', 0.82);
  }
  /* what the club's number read from the picture */
  function readHtml(H, g, rec) {
    var esc = H.esc, t = H.TBY[rec.team];
    return '<div class="tin-read"><p class="tin-read__h"><b>What it read from the picture</b>' + H.sample() + '</p>' +
      '<p class="tin-read__f">Final: ' + esc(t.name) + ' ' + rec.a + ', ' + esc(rec.opp) + ' ' + rec.o + '</p>' +
      '<div class="tblwrap"><table class="tin-read__t"><thead><tr><th>Batting</th><th>AB</th><th>R</th><th>H</th><th>RBI</th><th>BB</th><th>K</th></tr></thead><tbody>' +
      rec.bat.map(function (b) { return '<tr><td>' + esc(b[0]) + (b[7] ? ' <i>HR</i>' : '') + '</td><td>' + b[1] + '</td><td>' + b[2] + '</td><td>' + b[3] + '</td><td>' + b[4] + '</td><td>' + b[5] + '</td><td>' + b[6] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="tblwrap"><table class="tin-read__t"><thead><tr><th>Pitching</th><th>IP</th><th>H</th><th>ER</th><th>BB</th><th>K</th></tr></thead><tbody>' +
      rec.pit.map(function (p) { return '<tr><td>' + esc(p[0]) + (p[6] ? ' <i>W</i>' : '') + '</td><td>' + p[1] + '</td><td>' + p[2] + '</td><td>' + p[3] + '</td><td>' + p[4] + '</td><td>' + p[5] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="tin-read__ok">Added to the final, the box score and each player\'s season stats. <a href="stats.html?t=' + rec.team + '">See ' + esc(t.name) + ' season stats</a></p></div>';
  }
  function shrink(file, cb) {
    var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { var w = Math.min(720, im.width), h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); cb(c.toDataURL('image/jpeg', 0.75)); }; im.onerror = function () { cb(''); }; im.src = r.result; }; r.readAsDataURL(file);
  }

  /* ---------- the "how it works" picture ---------- */
  function picture(H, g, img) {
    var esc = H.esc;
    return '<div class="tin-pic" aria-label="How texting in a box score works">' +
      '<div class="tin-step"><span class="tin-num">1</span><p>The coach texts a photo or PDF of the GameChanger box score</p>' + phone(H, [['out', '<img src="' + img + '" alt="Box score screenshot">', ''], ['out', 'Final from today', '']], 'Coach') + '</div>' +
      '<div class="tin-arrow" aria-hidden="true">' + H.I.arrow + '</div>' +
      '<div class="tin-step"><span class="tin-num">2</span><p>It reads the score and every stat, then texts back</p>' + phone(H, [['out', '<img src="' + img + '" alt="">', ''], ['in', 'Got it. ' + esc(g.t.name) + ' ' + g.a + ', ' + esc(g.opp) + ' ' + g.o + ', final. Read ' + g.bat.length + ' batting lines and ' + g.pit.length + ' pitching lines. Score and stats are posted. Reply FIX to change anything.', '']], 'AF Scores') + '</div>' +
      '<div class="tin-arrow" aria-hidden="true">' + H.I.arrow + '</div>' +
      '<div class="tin-step"><span class="tin-num">3</span><p>The score and every player\'s stats are on the site</p><div class="tin-card"><div class="tin-card__bar"><span class="scores-tag scores-tag--final">Final</span><span class="tin-tag">Texted in</span><span class="scores-res scores-res--w">Win</span></div>' +
      '<div class="tin-card__row is-win"><b>' + esc(g.t.name) + '</b><span>' + g.a + '</span></div><div class="tin-card__row"><b>' + esc(g.opp) + '</b><span>' + g.o + '</span></div>' +
      '<div class="tin-card__stats"><b>Season stats updated</b>' + g.bat.filter(function (b) { return b[3] >= 2 || b[7]; }).slice(0, 2).map(function (b) { return '<span>' + esc(b[0]) + ': ' + b[3] + ' for ' + b[1] + (b[7] ? ', HR' : '') + (b[4] ? ', ' + b[4] + ' RBI' : '') + '</span>'; }).join('') + '<span>' + esc(g.pit[0][0]) + ': ' + g.pit[0][1] + ' IP, ' + g.pit[0][5] + ' K' + (g.pit[0][6] ? ', W' : '') + '</span></div>' +
      '<p class="tin-card__where">Weekend results, the team page, season stats and the home page</p></div></div></div>';
  }
  function phone(H, msgs, who) {
    return '<div class="tin-phone"><div class="tin-phone__top"><span class="tin-phone__av">' + H.esc(who.split(' ').map(function (w) { return w[0]; }).join('')) + '</span><b>' + H.esc(who) + '</b><small>' + NUM + '</small></div><div class="tin-phone__msgs">' +
      msgs.map(function (m) { return '<div class="tin-b tin-b--' + m[0] + '">' + m[1] + '</div>'; }).join('') + '</div></div>';
  }

  X.blocks.textinCallout = function (H) {
    return '<section class="sec sec--tight"><div class="wrap"><a class="tin-call" href="textin.html"><span class="tin-call__i">' + TXT + '</span><span><b>Coaches can text it in, too</b><span>Text a photo or PDF of the GameChanger box score to ' + NUM + ' and the final posts here by itself.</span></span><em>See how ' + H.I.arrow + '</em></a></div></section>';
  };
  var TXT = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg>';

  X.pages.textin = function (H) {
    var esc = H.esc, teams = H.TEAMS.filter(function (t) { return t.roster.length; }), t0 = H.TBY['16u-af-national'] || teams[0];
    return '<section class="bighero"><img src="' + H.ph('f1673562479330800') + '" alt="" style="object-position:50% 35%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">For coaches</p><h1 class="disp">Text in the <span class="wm wm--onink">box score.</span></h1><p>Snap the GameChanger box score and text it to the club\'s number. The final score and every player\'s stats go on the site. No logins, no typing.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="sec__head"><p class="kicker">How it works</p><h2 class="disp">One text. <span class="wm">That\'s it.</span> ' + H.sample('Sample picture') + '</h2></div>' +
      '<div id="tinPic"></div>' +
      '<div class="cards mt" style="margin-top:24px"><div class="card"><h3>The stats, not just the score</h3><p>Every batter\'s at bats, runs, hits, RBI, walks and strikeouts and every pitcher\'s innings, hits, runs, walks and strikeouts are read from the picture and added to season stats.</p></div><div class="card"><h3>Photo or PDF</h3><p>A screenshot, a photo of the screen, or the PDF GameChanger exports all work.</p></div><div class="card"><h3>It knows the team</h3><p>Each coach\'s phone number is tied to their team, so the final lands on the right team page.</p></div><div class="card"><h3>Easy to fix</h3><p>Reply FIX and the club\'s number asks what to change. Directors see every text in the office.</p></div></div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap tin-try"><div><p class="kicker">Try it</p><h2 class="disp" style="font-size:clamp(28px,7vw,48px);margin:10px 0 14px">Send one <span class="wm">yourself.</span></h2>' +
      '<p class="lead">Pick a team, then send the sample box score or attach your own photo or PDF.</p>' +
      '<div class="form" style="margin-top:16px"><div class="fld"><label for="tinT">You coach</label><select id="tinT">' + teams.map(function (t) { return '<option value="' + t.id + '"' + (t === t0 ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="tin-btns"><button type="button" class="btn btn--red" id="tinSample">Send the sample box score</button><label class="btn" for="tinFile">Attach a photo or PDF</label><input type="file" id="tinFile" accept="image/*,application/pdf" hidden></div>' +
      '<form class="form tin-fix" id="tinFix" hidden novalidate><p class="tin-fix__note">Sample site: it can\'t read your picture here, so check the score below. In the full build this is filled in from the picture for you.</p><div class="two">' + H.field('tinA', 'Our runs', 'number', 1, ' min="0" max="40" inputmode="numeric"') + H.field('tinO', 'Their runs', 'number', 1, ' min="0" max="40" inputmode="numeric"') + '</div>' +
      H.field('tinOpp', 'Opponent', 'text', 1) + '<div><button class="btn btn--ink" type="submit">Post the final</button></div></form>' +
      '<p class="mute" style="font-size:14px">' + H.sample('Sample number') + ' ' + NUM + ' is not a real number. Nothing is sent; results save on this device only.</p></div></div>' +
      '<div>' + phone(H, [], 'AF Scores').replace('<div class="tin-phone__msgs">', '<div class="tin-phone__msgs" id="tinMsgs" aria-live="polite"><p class="tin-empty">Your text shows up here.</p>') + '<div id="tinPosted"></div></div></div></section>';
  };

  X.init.textin = function (H) {
    var esc = H.esc, sel = document.getElementById('tinT'), msgs = document.getElementById('tinMsgs'), fix = document.getElementById('tinFix'), pend = null;
    var g0 = sampleGame(H, H.TBY['16u-af-national'] || H.TEAMS[0]);
    document.getElementById('tinPic').innerHTML = picture(H, g0, boxImage(g0));
    var add = function (dir, html) { var e = msgs.querySelector('.tin-empty'); if (e) e.remove(); var d = document.createElement('div'); d.className = 'tin-b tin-b--' + dir; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; };
    var post = function (rec) {
      var l = list(H); l.unshift(rec); H.sset(KEY, l.slice(0, 20));
      var ib = H.sget('af_inbox', []); ib.unshift({ kind: 'Box score texted in', when: Date.now(), fields: [['Team', H.TBY[rec.team].name], ['Final', rec.a + ' to ' + rec.o + ' vs ' + rec.opp], ['Stats read', rec.bat ? rec.bat.length + ' batting lines, ' + rec.pit.length + ' pitching lines' : 'Score only'], ['From', NUM]] }); H.sset('af_inbox', ib.slice(0, 200));
      var t = H.TBY[rec.team];
      add('in', 'Got it. ' + esc(t.name) + ' ' + rec.a + ', ' + esc(rec.opp) + ' ' + rec.o + ', final. ' + (rec.bat ? 'Read ' + rec.bat.length + ' batting lines and ' + rec.pit.length + ' pitching lines. Score and stats are posted.' : 'Score posted.') + ' Reply FIX to change anything.');
      document.getElementById('tinPosted').innerHTML = (rec.bat ? readHtml(H, null, rec) : '<p class="tin-read__ok" style="max-width:300px">In the full build every player\'s line is read from your picture too and added to season stats.</p>') + '<div class="tin-posted"><b>Posted.</b> See it on <a href="scores.html#g-tx-' + rec.id + '">Weekend results</a> and the <a href="team.html?t=' + rec.team + '">' + esc(t.name) + ' page</a>.</div>';
    };
    document.getElementById('tinSample').addEventListener('click', function () {
      var t = H.TBY[sel.value], g = sampleGame(H, t), img = boxImage(g);
      add('out', '<img src="' + img + '" alt="Box score screenshot">'); add('out', 'Final from today');
      post({ id: String(Date.now()), team: t.id, opp: g.opp, a: g.a, o: g.o, line: g.line, bat: g.bat, pit: g.pit, img: img, kind: 'image', when: Date.now() });
    });
    document.getElementById('tinFile').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return; var t = H.TBY[sel.value];
      var go = function (img) { pend = { id: String(Date.now()), team: t.id, img: img, file: f.name, kind: img ? 'image' : 'pdf', when: Date.now() }; add('out', img ? '<img src="' + img + '" alt="Your box score">' : '<span class="tin-pdf">PDF</span> ' + esc(f.name)); fix.hidden = false; document.getElementById('tinOpp').value = 'Demo opponent ' + t.age; document.getElementById('tinA').focus(); };
      if (/pdf/i.test(f.type) || /\.pdf$/i.test(f.name)) go(''); else shrink(f, go);
      e.target.value = '';
    });
    fix.addEventListener('submit', function (e) {
      e.preventDefault(); if (!pend) return;
      var a = +document.getElementById('tinA').value, o = +document.getElementById('tinO').value, opp = document.getElementById('tinOpp').value.trim();
      if (isNaN(a) || isNaN(o) || document.getElementById('tinA').value === '' || document.getElementById('tinO').value === '' || !opp) { fix.querySelectorAll('input').forEach(function (i) { i.classList.toggle('bad', !i.value.trim()); }); return; }
      pend.a = a; pend.o = o; pend.opp = opp; post(pend); pend = null; fix.hidden = true; fix.reset();
    });
  };
})();
