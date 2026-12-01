/* Tournament roster sheet: roster-sheet.html?t=TEAM&e=EVENT. One letter size landscape page for college coaches,
   modeled on the club's own "Empire Express Select" handout: logo, team, tournament, the roster list, a photo tile
   per player (class, GPA, number, positions), the head coach and a code to scan. Drawn on a canvas only when
   something changes. Download, share or print. Nothing animates. Settings remembered on this device (emp_x_rsheet). */
(function () {
  'use strict';
  var X = window.EMPIRE_EXT = window.EMPIRE_EXT || {};
  X.pages = X.pages || {}; X.init = X.init || {};
  var KEY = 'emp_x_rsheet', W = 2000, Hh = 1545, GOLD = '#e9d5a1', INK = '#0b0b0b';
  var DISP = '"Unbounded"', BODY = '"Instrument Sans"';
  var st = null, imgs = {}, drawing = 0;

  function loadImg(src) {
    if (!src) return Promise.resolve(null);
    if (imgs[src] !== undefined) return Promise.resolve(imgs[src]);
    return new Promise(function (res) { var i = new Image(); i.onload = function () { imgs[src] = i; res(i); }; i.onerror = function () { imgs[src] = null; res(null); }; i.src = src; });
  }
  function fonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([document.fonts.load('900 60px ' + DISP), document.fonts.load('700 30px ' + BODY)]).catch(function () { });
  }
  function fit(x, text, weight, max, maxW, min, fam) { var s = max; x.font = weight + ' ' + s + 'px ' + (fam || DISP); while (x.measureText(text).width > maxW && s > (min || 10)) { s -= 1; x.font = weight + ' ' + s + 'px ' + (fam || DISP); } return s; }
  function outline(x, t, X, Y, lw) { x.lineJoin = 'round'; x.lineWidth = lw; x.strokeStyle = INK; x.strokeText(t, X, Y); x.fillStyle = '#fff'; x.fillText(t, X, Y); }
  function first(n) { return String(n || '').split(' ')[0]; }
  function shortUrl(u) { return String(u).replace(/^https?:\/\//, '').replace(/\/$/, ''); }

  function teamUrl(H, tid) { return location.origin + location.pathname.replace(/[^/]*$/, '') + 'team.html?t=' + tid; }
  function events(H) { var all = H.EV().slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; }), up = H.upcoming(all); return up.length ? up : all; }
  function evDates(H, e) {
    var a = H.ymd(e.start), b = H.ymd(e.end || e.start), M = H.MONTH;
    return a.m === b.m ? M[a.m] + ' ' + a.d + (b.d !== a.d ? ' to ' + b.d : '') + ', ' + a.y : M[a.m] + ' ' + a.d + ' to ' + M[b.m] + ' ' + b.d + ', ' + b.y;
  }
  function loadSt(H) {
    var s = H.sget(KEY); s = s && typeof s === 'object' ? s : {};
    var q = function (k) { return (H.qs && H.qs.get ? H.qs : new URLSearchParams(location.search)).get(k); };
    var withRoster = H.D.teams.filter(function (t) { return H.roster(t.id).length; });
    var t = q('t') || s.t || (withRoster[0] || H.D.teams[0]).id;
    if (!H.team(t)) t = H.D.teams[0].id;
    var evs = events(H), e = q('e') || s.e || '';
    if (e && !evs.concat(H.EV()).some(function (x) { return x.id === e; })) e = '';
    if (!q('e') && !s.e) { var mine = evs.filter(function (x) { return x.teams.indexOf(t) > -1; })[0]; e = mine ? mine.id : ''; }
    st = { t: t, e: e, title: (s.titles || {})[t] || H.team(t).name, gpa: s.gpa !== false, out: (s.outs || {})[t + '|' + e] || [], titles: s.titles || {}, outs: s.outs || {} };
  }
  function saveSt(H) {
    st.titles[st.t] = st.title; st.outs[st.t + '|' + st.e] = st.out;
    H.sset(KEY, { t: st.t, e: st.e, gpa: st.gpa, titles: st.titles, outs: st.outs });
  }
  function list(H) {
    return H.roster(st.t).slice().sort(function (a, b) { return a.name < b.name ? -1 : 1; });
  }
  function going(H) { return list(H).filter(function (p) { return st.out.indexOf(p.id) < 0; }); }

  /* ---------- the sheet ---------- */
  function tile(x, X, Y, s, img, top) {
    var b = Math.round(s * 0.035);
    x.fillStyle = GOLD; x.fillRect(X, Y, s, s);
    var ix = X + b, iy = Y + b, is = s - b * 2;
    x.save(); x.beginPath(); x.rect(ix, iy, is, is); x.clip();
    x.fillStyle = '#ffffff'; x.fillRect(ix, iy, is, is);
    if (img && !top) { var k = Math.max(is / img.width, is / img.height), dw = img.width * k, dh = img.height * k; x.drawImage(img, ix - (dw - is) / 2, iy - (dh - is) * 0.12, dw, dh); }
    else if (img) { var kw = is * 0.78, kh = kw * img.height / img.width; x.drawImage(img, ix + (is - kw) / 2, iy + is * 0.26, kw, kh); }
    var g = x.createLinearGradient(0, iy + is * 0.62, 0, iy + is); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)');
    x.fillStyle = g; x.fillRect(ix, iy + is * 0.62, is, is * 0.38);
    x.restore();
    return { ix: ix, iy: iy, is: is };
  }
  function playerTile(H, x, X, Y, s, p, img, logo) {
    var r = tile(x, X, Y, s, img || logo, !img), ix = r.ix, iy = r.iy, is = r.is, pad = is * 0.05;
    x.textBaseline = 'top'; x.textAlign = 'left';
    x.font = '900 ' + Math.round(is * 0.105) + 'px ' + DISP; outline(x, String(p.grad || ''), ix + pad, iy + pad * 0.8, is * 0.022);
    if (st.gpa && p.gpa) { x.font = '700 ' + Math.round(is * 0.078) + 'px ' + BODY; outline(x, 'GPA: ' + p.gpa, ix + pad, iy + pad + is * 0.118, is * 0.018); }
    if (p.num) { x.textAlign = 'right'; x.font = '900 ' + Math.round(is * 0.115) + 'px ' + DISP; outline(x, '#' + p.num, ix + is - pad, iy + is * 0.2, is * 0.022); }
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    var nm = p.name; fit(x, nm, '700', Math.round(is * 0.085), is - pad * 2, 12, BODY); outline(x, nm, ix + is / 2, iy + is * 0.84, is * 0.02);
    var ps = 'Position: ' + (p.pos || []).join('/'); fit(x, ps, '700', Math.round(is * 0.075), is - pad * 2, 12, BODY); outline(x, ps, ix + is / 2, iy + is * 0.95, is * 0.018);
  }
  function coachTile(x, X, Y, s, name, img, logo) {
    var r = tile(x, X, Y, s, img || logo, !img), ix = r.ix, iy = r.iy, is = r.is, pad = is * 0.05;
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    fit(x, name, '700', Math.round(is * 0.085), is - pad * 2, 12, BODY); outline(x, name, ix + is / 2, iy + is * 0.84, is * 0.02);
    x.font = '700 ' + Math.round(is * 0.08) + 'px ' + BODY; outline(x, 'Head Coach', ix + is / 2, iy + is * 0.95, is * 0.018);
  }
  function qrTile(x, X, Y, s, url) {
    x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect ? x.roundRect(X, Y, s, s, s * 0.06) : x.rect(X, Y, s, s); x.fill();
    if (!window.qrcode) return;
    try {
      var q = window.qrcode(0, 'M'); q.addData(url); q.make();
      var n = q.getModuleCount(), qs = s * 0.8, cell = qs / n, qx = X + (s - qs) / 2, qy = Y + s * 0.05;
      x.fillStyle = INK;
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(qx + c * cell, qy + r * cell, cell + 0.5, cell + 0.5);
      x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = INK; x.font = '700 ' + Math.round(s * 0.07) + 'px ' + BODY;
      x.fillText('Scan for every player', X + s / 2, Y + s * 0.95);
    } catch (e) { }
  }
  function draw(H) {
    var T = H.team(st.t), ps = going(H), ev = H.EV().filter(function (e) { return e.id === st.e; })[0], url = teamUrl(H, st.t);
    var staff = (T.staff || []).filter(function (s) { return /head/i.test(s.role); })[0] || { name: T.coach };
    var srcs = ps.map(function (p) { return H.pphoto(p); }).concat([staff.photo || '', 'img/logo-express.webp']);
    return Promise.all([fonts()].concat(srcs.map(loadImg))).then(function (got) {
      var pimg = got.slice(1, 1 + ps.length), cimg = got[1 + ps.length], logo = got[2 + ps.length];
      var c = document.createElement('canvas'); c.width = W; c.height = Hh;
      var x = c.getContext('2d');
      x.fillStyle = INK; x.fillRect(0, 0, W, Hh);
      /* left column */
      var LW = 600, cx = LW / 2 + 10, y = 36;
      if (logo) { var lw = 540, lh = lw * logo.height / logo.width; x.drawImage(logo, cx - lw / 2, y, lw, lh); y += lh + 44; }
      x.textAlign = 'center'; x.textBaseline = 'top';
      var title = String(st.title || T.name).toUpperCase(); x.fillStyle = '#ffffff'; var ts = fit(x, title, '900', 52, LW - 40, 22); x.fillText(title, cx, y); y += ts + 26;
      if (ev) {
        var en = ev.name.toUpperCase(); x.fillStyle = GOLD; var es = fit(x, en, '700', 34, LW - 40, 18, BODY); x.fillText(en, cx, y); y += es + 8;
        var ed = ev.place + ', ' + evDates(H, ev); x.fillStyle = 'rgba(255,255,255,.78)'; var ds = fit(x, ed, '600', 26, LW - 40, 14, BODY); x.fillText(ed, cx, y); y += ds + 30;
      }
      x.fillStyle = GOLD; x.font = '700 28px ' + BODY;
      x.fillText('MORE ON EVERY PLAYER, PLUS', cx, y); y += 36; x.fillText('VIDEO, AT:', cx, y); y += 44;
      var su = shortUrl(url); x.fillStyle = '#ffffff'; var us = fit(x, su, '700', 30, LW - 30, 13, BODY); x.fillText(su, cx, y); y += us + 34;
      var rows = ps.map(function (p) { return p.name.toUpperCase() + (p.num ? '  #' + p.num : ''); });
      var avail = Hh - 40 - y, lhh = Math.min(54, avail / Math.max(rows.length, 1)), fs = Math.min(40, Math.floor(lhh * 0.78));
      x.fillStyle = GOLD;
      rows.forEach(function (r, i) { fit(x, r, '700', fs, LW - 40, 12, BODY); x.fillText(r, cx, y + i * lhh); });
      /* tile grid: players, then the coach and the code in the last two places */
      var n = ps.length + 2, cols = n > 20 ? 5 : 4, rws = Math.ceil(n / cols);
      if (n > 25) { cols = 6; rws = Math.ceil(n / cols); }
      var gx0 = 650, gw = W - gx0 - 30, gap = 22, s = Math.floor(Math.min((gw - gap * (cols - 1)) / cols, (Hh - 60 - gap * (rws - 1)) / rws));
      var gridW = cols * s + (cols - 1) * gap, gridH = rws * s + (rws - 1) * gap, ox = gx0 + (gw - gridW) / 2, oy = (Hh - gridH) / 2;
      var at = function (i) { return [ox + (i % cols) * (s + gap), oy + Math.floor(i / cols) * (s + gap)]; };
      ps.forEach(function (p, i) { var q = at(i); playerTile(H, x, q[0], q[1], s, p, pimg[i], logo); });
      var last = rws * cols;
      var cq = at(last - 2); coachTile(x, cq[0], cq[1], s, staff.name || T.coach, cimg, logo);
      var qq = at(last - 1); qrTile(x, qq[0], qq[1], s, url);
      return c;
    });
  }

  /* ---------- page ---------- */
  X.pages.rsheet = function (H) {
    loadSt(H);
    return H.pageHead('Tournament <span class="wm">sheet</span>', 'One page for college coaches at every tournament: each player\'s class, GPA, number and positions, her photo, the head coach and a code to scan for every player page. Print it, or text and email it.') +
      '<section class="sec sec--tight"><div class="wrap rs">' +
      '<div class="rs__set noprint">' +
      '<div class="fld"><label for="rsTeam">Team</label><select id="rsTeam"></select></div>' +
      '<div class="fld"><label for="rsEv">Tournament</label><select id="rsEv"></select></div>' +
      '<div class="fld"><label for="rsTitle">Name at the top</label><input id="rsTitle" type="text" maxlength="40" autocomplete="off"><small>For example Empire Express Select.</small></div>' +
      '<label class="check"><input type="checkbox" id="rsGpa"> Show GPA</label>' +
      '<div class="rs__who"><p class="rs__lab">Who is playing this weekend</p><div id="rsWho" class="chips"></div><p class="fine">Tap a name to leave her off this sheet. Each tournament remembers its own list.</p></div>' +
      '</div>' +
      '<div class="rs__out"><div class="rs__act noprint"><button type="button" class="btn btn--ink btn--sm" id="rsShare">Download picture</button><button type="button" class="btn btn--sm" id="rsPrint">Print or save as PDF</button></div>' +
      '<p class="fine noprint" id="rsMsg" aria-live="polite"></p>' +
      '<div class="rs__prev"><img id="rsImg" alt="Tournament roster sheet preview"></div></div>' +
      '</div></section>';
  };
  X.init.rsheet = function (H) {
    var $ = function (id) { return document.getElementById(id); }, busy = 0, timer = null;
    function fill() {
      $('rsTeam').innerHTML = H.D.teams.map(function (t) { var n = H.roster(t.id).length; return '<option value="' + t.id + '"' + (t.id === st.t ? ' selected' : '') + '>' + H.esc(t.name) + (n ? ' (' + n + ' players)' : ' (no roster yet)') + '</option>'; }).join('');
      var evs = events(H);
      $('rsEv').innerHTML = '<option value="">No tournament named</option>' + evs.map(function (e) { return '<option value="' + e.id + '"' + (e.id === st.e ? ' selected' : '') + '>' + H.esc(e.name + ', ' + evDates(H, e)) + (e.teams.indexOf(st.t) > -1 ? '' : ' (team not entered)') + (e.sample ? ' (sample)' : '') + '</option>'; }).join('');
      $('rsTitle').value = st.title; $('rsGpa').checked = st.gpa;
      var ps = list(H);
      $('rsWho').innerHTML = ps.length ? ps.map(function (p) { return '<button type="button" class="chip" data-rs="' + p.id + '" aria-pressed="' + (st.out.indexOf(p.id) < 0) + '">' + H.esc(p.name) + (p.num ? ' #' + H.esc(p.num) : '') + '</button>'; }).join('') :
        '<p class="mute">No roster posted for this team yet. Once the coach adds players, the sheet fills in.</p>';
    }
    function render() {
      var my = ++busy;
      $('rsMsg').textContent = '';
      draw(H).then(function (c) {
        if (my !== busy) return;
        H._rsCanvas = c; $('rsImg').src = c.toDataURL('image/png');
      });
    }
    function changed() { saveSt(H); clearTimeout(timer); timer = setTimeout(render, 250); }
    fill(); render();
    $('rsTeam').addEventListener('change', function () {
      st.t = this.value; st.title = st.titles[st.t] || H.team(st.t).name;
      var mine = events(H).filter(function (x) { return x.teams.indexOf(st.t) > -1; })[0]; if (mine) st.e = mine.id;
      st.out = st.outs[st.t + '|' + st.e] || []; fill(); changed();
    });
    $('rsEv').addEventListener('change', function () { st.e = this.value; st.out = st.outs[st.t + '|' + st.e] || []; fill(); changed(); });
    $('rsTitle').addEventListener('input', function () { st.title = this.value.trim() || H.team(st.t).name; changed(); });
    $('rsGpa').addEventListener('change', function () { st.gpa = this.checked; changed(); });
    $('rsWho').addEventListener('click', function (e) {
      var b = e.target.closest('[data-rs]'); if (!b) return;
      var id = b.dataset.rs, i = st.out.indexOf(id);
      if (i > -1) st.out.splice(i, 1); else st.out.push(id);
      b.setAttribute('aria-pressed', String(i > -1)); changed();
    });
    $('rsShare').addEventListener('click', function () {
      var c = H._rsCanvas; if (!c) return;
      var ev = H.EV().filter(function (e) { return e.id === st.e; })[0];
      var file = 'empire-roster-' + st.t + (ev ? '-' + ev.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '') + '.png';
      H.C.share(c, file, (st.title || 'Empire Express') + (ev ? ', ' + ev.name : ''), true).then(function (r) { $('rsMsg').textContent = r === 'downloaded' ? 'Saved to your downloads.' : ''; });
    });
    $('rsPrint').addEventListener('click', function () { window.print(); });
  };
})();
