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
    var h = hash(t.id), a = 4 + h % 6, o = (h >> 2) % 4, n = 7, split = function (runs, seed) { var r = [0, 0, 0, 0, 0, 0, 0]; for (var k = 0; k < runs; k++) { seed = (seed * 37 + 11) % 997; r[seed % n]++; } return r; };
    var bat = DEMO.map(function (nm, i) { var ab = 3 + (h >> i) % 2, hh = ((h >> (i + 1)) % 3); hh = Math.min(hh, ab); return [nm, ab, Math.min(hh, 2), hh, (h >> (i + 2)) % 2 ? Math.min(2, hh) : 0]; });
    return { t: t, opp: 'Demo Gray ' + t.age, a: a, o: o, line: { n: n, a: split(a, h), o: split(o, h + 9) }, bat: bat, ev: (t.events[0] && t.events[0][1]) || 'Weekend tournament' };
  }
  function boxImage(g) {
    var W = 720, Hh = 1280, c = document.createElement('canvas'); c.width = W; c.height = Hh; var x = c.getContext('2d');
    var font = function (w, s) { x.font = w + ' ' + s + 'px system-ui, -apple-system, Segoe UI, sans-serif'; };
    x.fillStyle = '#f2f3f5'; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#111827'; x.fillRect(0, 0, W, 96); font('600', 24); x.fillStyle = '#fff'; x.fillText('9:41', 28, 40); font('700', 30); x.textAlign = 'center'; x.fillText('Box Score', W / 2, 76); x.textAlign = 'left';
    x.fillStyle = '#fff'; x.fillRect(24, 120, W - 48, 250);
    font('700', 22); x.fillStyle = '#16a34a'; x.fillText('FINAL', 48, 160); x.fillStyle = '#6b7280'; font('500', 22); x.fillText(g.ev.slice(0, 34), 140, 160);
    [[g.t.name, g.a], [g.opp, g.o]].forEach(function (r, i) { var y = 222 + i * 70; font('700', 32); x.fillStyle = '#111827'; x.fillText(r[0], 48, y); font('800', 46); x.textAlign = 'right'; x.fillText(String(r[1]), W - 52, y + 4); x.textAlign = 'left'; });
    x.fillStyle = '#fff'; x.fillRect(24, 390, W - 48, 190);
    var cols = ['', '1', '2', '3', '4', '5', '6', '7', 'R'], cx = function (i) { return i === 0 ? 48 : 300 + (i - 1) * 42; };
    font('700', 20); x.fillStyle = '#6b7280'; cols.forEach(function (cl, i) { x.fillText(cl, cx(i), 430); });
    [[g.t.name.replace(/^\d+U\s+/, ''), g.line.a, g.a], [g.opp.replace('Demo ', ''), g.line.o, g.o]].forEach(function (r, k) { var y = 486 + k * 56; font('600', 22); x.fillStyle = '#111827'; x.fillText(r[0].slice(0, 18), 48, y); r[1].forEach(function (v, i) { x.fillText(String(v), cx(i + 1), y); }); font('800', 22); x.fillText(String(r[2]), cx(8), y); });
    x.fillStyle = '#fff'; x.fillRect(24, 600, W - 48, 600);
    font('700', 24); x.fillStyle = '#111827'; x.fillText('Batting', 48, 644); font('700', 18); x.fillStyle = '#6b7280'; ['AB', 'R', 'H', 'RBI'].forEach(function (h, i) { x.fillText(h, 440 + i * 64, 644); });
    g.bat.forEach(function (b, i) { var y = 692 + i * 54; x.fillStyle = i % 2 ? '#fff' : '#f9fafb'; x.fillRect(32, y - 34, W - 64, 50); font('600', 22); x.fillStyle = '#111827'; x.fillText(b[0], 48, y); x.fillText(String(b[1]), 444, y); x.fillText(String(Math.min(b[2], 1)), 508, y); x.fillText(String(b[3]), 572, y); x.fillText(String(b[4]), 636, y); });
    font('600', 18); x.fillStyle = '#9ca3af'; x.textAlign = 'center'; x.fillText('Sample screenshot with demo names', W / 2, Hh - 40); x.textAlign = 'left';
    return c.toDataURL('image/jpeg', 0.82);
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
      '<div class="tin-step"><span class="tin-num">2</span><p>The club\'s number reads it and texts back</p>' + phone(H, [['out', '<img src="' + img + '" alt="">', ''], ['in', 'Got it. ' + esc(g.t.name) + ' ' + g.a + ', ' + esc(g.opp) + ' ' + g.o + ', final. Posted to the site. Reply FIX to change it.', '']], 'AF Scores') + '</div>' +
      '<div class="tin-arrow" aria-hidden="true">' + H.I.arrow + '</div>' +
      '<div class="tin-step"><span class="tin-num">3</span><p>The final is on the site, with the box score</p><div class="tin-card"><div class="tin-card__bar"><span class="scores-tag scores-tag--final">Final</span><span class="tin-tag">Texted in</span><span class="scores-res scores-res--w">Win</span></div>' +
      '<div class="tin-card__row is-win"><b>' + esc(g.t.name) + '</b><span>' + g.a + '</span></div><div class="tin-card__row"><b>' + esc(g.opp) + '</b><span>' + g.o + '</span></div>' +
      '<p class="tin-card__where">Weekend results, the team page and the home page</p></div></div></div>';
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
    return '<section class="bighero"><img src="' + H.ph('f1673562479330800') + '" alt="" style="object-position:50% 35%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">For coaches</p><h1 class="disp">Text in the <span class="wm wm--onink">box score.</span></h1><p>Snap the GameChanger box score, text it to the club\'s number, and the final is on the site. No logins, no typing.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="sec__head"><p class="kicker">How it works</p><h2 class="disp">One text. <span class="wm">That\'s it.</span> ' + H.sample('Sample picture') + '</h2></div>' +
      '<div id="tinPic"></div>' +
      '<div class="cards mt" style="margin-top:24px"><div class="card"><h3>Photo or PDF</h3><p>A screenshot, a photo of the screen, or the PDF GameChanger exports all work.</p></div><div class="card"><h3>It knows the team</h3><p>Each coach\'s phone number is tied to their team, so the final lands on the right team page.</p></div><div class="card"><h3>Easy to fix</h3><p>Reply FIX and the club\'s number asks what to change. Directors see every text in the office.</p></div></div></div></section>' +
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
      var ib = H.sget('af_inbox', []); ib.unshift({ kind: 'Box score texted in', when: Date.now(), fields: [['Team', H.TBY[rec.team].name], ['Final', rec.a + ' to ' + rec.o + ' vs ' + rec.opp], ['From', NUM]] }); H.sset('af_inbox', ib.slice(0, 200));
      var t = H.TBY[rec.team];
      add('in', 'Got it. ' + esc(t.name) + ' ' + rec.a + ', ' + esc(rec.opp) + ' ' + rec.o + ', final. Posted to the site. Reply FIX to change it.');
      document.getElementById('tinPosted').innerHTML = '<div class="tin-posted"><b>Posted.</b> See it on <a href="scores.html#g-tx-' + rec.id + '">Weekend results</a> and the <a href="team.html?t=' + rec.team + '">' + esc(t.name) + ' page</a>.</div>';
    };
    document.getElementById('tinSample').addEventListener('click', function () {
      var t = H.TBY[sel.value], g = sampleGame(H, t), img = boxImage(g);
      add('out', '<img src="' + img + '" alt="Box score screenshot">'); add('out', 'Final from today');
      post({ id: String(Date.now()), team: t.id, opp: g.opp, a: g.a, o: g.o, line: g.line, img: img, kind: 'image', when: Date.now() });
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
