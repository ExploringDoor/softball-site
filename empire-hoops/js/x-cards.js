/* Empire Basketball sample: player card maker. Everything is drawn on a canvas in the browser; the photo never leaves the device. */
(function () {
  var X = window.EYA_X; if (!X) return;
  var W = 1000, H = 1400;
  var C = { gold: '#c9ab5b', hi: '#e7d193', lo: '#8e7636', ink: '#0b0a08', bone: '#f2ede1', text: '#f4eee0', mute: '#a59d8a' };
  var DISP = '"Big Shoulders Display","Arial Narrow",Impact,sans-serif', BODY = '"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif';
  var COURT_D = 'M1.5 1.5h497v467h-497z M170 1.5h160v190h-160z M310 191a60 60 0 1 0 -120 0a60 60 0 1 0 120 0 M30 1.5v140a220 220 0 0 0 440 0V1.5 M190 468a60 60 0 0 1 120 0 M259 52a9 9 0 1 0 -18 0a9 9 0 1 0 18 0 M215 38h70';
  var STYLES = [['classic', 'Gold frame'], ['court', 'Full court'], ['bone', 'Bone'], ['gold', 'Gold']];
  var POS = ['Point guard', 'Guard', 'Shooting guard', 'Wing', 'Forward', 'Small forward', 'Power forward', 'Center'];
  var DEMO = { name: 'Player Name', num: '00', team: '7th Grade Tous', pos: 'Guard', grade: 'Class of 2031' };
  var st, cv, ctx, court, logo, ready = false, queued = false, el = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inp(id, label, attrs) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="text" autocomplete="off" autocapitalize="words" ' + attrs + '></div>'; }

  /* ================= page ================= */
  X.pages.cards = function () {
    var h = window.EYA_H;
    return h.top('For families', 'Player <em>card</em> maker', 'Add a photo, type in your player\'s info, pick a style and save it. Good for a lock screen, a birthday or the fridge at Grandma\'s.') +
      '<section class="sec"><div class="wrap"><div class="mk">' +
      '<div class="mk__view">' +
        '<div class="mk__stage" id="cdStage"><canvas id="cdCv" width="' + W + '" height="' + H + '" role="img" aria-label="Preview of your player card" tabindex="0"></canvas></div>' +
        '<p class="mk__hint" id="cdHint" aria-live="polite">Add a photo to put your player on the card.</p>' +
        '<div class="mk__grp"><span class="mk__l">Photo</span>' +
          '<div class="row"><label class="btn mk__file"><input class="mk__sr" type="file" accept="image/*" id="cdFile"><span id="cdFileT">Add a photo</span></label><button class="btn btn--line" type="button" id="cdDrop" hidden>Remove photo</button></div>' +
          '<div class="mk__zoom"><label for="cdZoom">Zoom</label><input type="range" id="cdZoom" min="100" max="300" step="1" value="100" disabled><button class="btn btn--line btn--sm" type="button" id="cdCenter" disabled>Reset</button></div>' +
          '<p class="mk__safe">Your photo stays on your phone. Nothing is uploaded.</p></div>' +
        '<div class="mk__grp"><span class="mk__l" id="cdStyleL">Card style</span><div class="chips chips--dark" role="group" aria-labelledby="cdStyleL" id="cdStyles">' +
          STYLES.map(function (s, i) { return '<button class="chip" type="button" data-style="' + s[0] + '" aria-pressed="' + (i === 0) + '">' + s[1] + '</button>'; }).join('') + '</div></div>' +
      '</div>' +
      '<div class="mk__ctl">' +
        '<div class="mk__grp"><span class="mk__l">Player</span><div class="form">' +
          inp('cdName', 'Player name', 'maxlength="30" placeholder="First and last name" data-k="name"') +
          '<div class="mk__f2">' + inp('cdNum', 'Jersey number', 'maxlength="2" inputmode="numeric" placeholder="23" data-k="num"') + inp('cdHt', 'Height (optional)', 'maxlength="7" placeholder="5\'8&quot;" data-k="ht"') + '</div>' +
          inp('cdTeam', 'Team', 'maxlength="28" placeholder="7th Grade Tous" data-k="team"') +
          '<div class="mk__f2">' + inp('cdPos', 'Position', 'maxlength="16" placeholder="Guard" list="cdPosList" data-k="pos"') + inp('cdGrade', 'Grade or class', 'maxlength="16" placeholder="Class of 2031" data-k="grade"') + '</div>' +
          '<datalist id="cdPosList">' + POS.map(function (p) { return '<option value="' + esc(p) + '">'; }).join('') + '</datalist>' +
        '</div><p class="mk__note" id="cdDemo">The card shows sample info until you type your own.</p></div>' +
        '<div class="mk__grp"><span class="mk__l">Save it</span><div class="row mk__save"><button class="btn" type="button" id="cdShare" hidden>Save or share</button><button class="btn" type="button" id="cdSave">Download PNG</button></div>' +
          '<p class="mk__note" id="cdSaveNote">PNG picture, 1000 by 1400.</p></div>' +
      '</div>' +
      '</div></div></section>' +
      h.band('Want the real jersey?', 'Tryout info', 'tryouts.html');
  };

  /* ================= drawing helpers ================= */
  function setF(w, px, fam) { ctx.font = w + ' ' + Math.round(px) + 'px ' + (fam || DISP); }
  function tw(t, sp) { if (!sp) return ctx.measureText(t).width; var w = 0; for (var i = 0; i < t.length; i++) w += ctx.measureText(t.charAt(i)).width; return w + sp * Math.max(0, t.length - 1); }
  /* biggest font size (max to min) that fits maxW; tr = tracking as a share of the size */
  function fit(t, w, max, min, maxW, fam, tr) { for (var px = max; px > min; px -= 2) { setF(w, px, fam); if (tw(t, tr ? px * tr : 0) <= maxW) return px; } setF(w, min, fam); return min; }
  function say(t, x, y, sp, align) {
    var w = tw(t, sp), sx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    ctx.textAlign = 'left';
    if (!sp) { ctx.fillText(t, sx, y); return w; }
    for (var i = 0; i < t.length; i++) { var ch = t.charAt(i); ctx.fillText(ch, sx, y); sx += ctx.measureText(ch).width + sp; }
    return w;
  }
  function lin(x0, y0, x1, y1, stops) { var g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  /* the four slashes from the club's flyers; y is the top edge */
  function ticks(x, y, h, color, n) {
    var w = h * .42, g = h * .48, s = h * .47; n = n || 4; ctx.fillStyle = color;
    for (var i = 0; i < n; i++) { var x0 = x + i * (w + g); ctx.beginPath(); ctx.moveTo(x0 + s, y); ctx.lineTo(x0 + s + w, y); ctx.lineTo(x0 + w, y + h); ctx.lineTo(x0, y + h); ctx.closePath(); ctx.fill(); }
    return n * w + (n - 1) * g + s;
  }
  function courtAt(x, y, w, flip, alpha, lw, color) {
    var s = w / 500; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, flip ? y + 470 * s : y); ctx.scale(s, flip ? -s : s);
    ctx.lineWidth = lw / s; ctx.strokeStyle = color || C.gold; ctx.stroke(court); ctx.restore();
  }
  function clipRect(x, y, w, h, fn) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); }
  function logoAt(x, y, w, shadow) {
    if (!logo || !logo.naturalWidth) return;
    ctx.save(); if (shadow) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 22; }
    ctx.drawImage(logo, x, y, w, w * 415 / 669); ctx.restore();
  }
  function cover(src, x, y, w, h) {
    var iw = src.naturalWidth || src.width, ih = src.naturalHeight || src.height, s = Math.max(w / iw, h / ih) * st.z, dw = iw * s, dh = ih * s;
    var mx = (dw - w) / 2 / w, my = (dh - h) / 2 / h;
    st.px = Math.max(-mx, Math.min(mx, st.px)); st.py = Math.max(-my, Math.min(my, st.py));
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, x + (w - dw) / 2 + st.px * w, y + (h - dh) / 2 + st.py * h, dw, dh);
  }
  /* no photo yet: a plain player shape with the jersey number on the chest */
  function silhouette(x, y, w, h, num) {
    ctx.fillStyle = lin(0, y, 0, y + h, [[0, '#28231b'], [1, '#100e0b']]); ctx.fillRect(x, y, w, h);
    courtAt(x + w * .08, y + h * .04, w * .84, false, .1, 3);
    var cx = x + w / 2, r = Math.min(w, h) * .14, hy = y + h * .34, ty = hy + r * 1.55, bw = Math.min(w * .72, r * 5.2);
    ctx.fillStyle = '#383126';
    ctx.beginPath(); ctx.arc(cx, hy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - r * .45, hy + r * .6, r * .9, r * 1.1);
    ctx.beginPath(); ctx.moveTo(cx - bw / 2, y + h); ctx.lineTo(cx - bw / 2, ty + r * .9); ctx.quadraticCurveTo(cx - bw / 2, ty, cx - bw / 2 + r, ty);
    ctx.lineTo(cx + bw / 2 - r, ty); ctx.quadraticCurveTo(cx + bw / 2, ty, cx + bw / 2, ty + r * .9); ctx.lineTo(cx + bw / 2, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1d1a14'; ctx.beginPath(); ctx.moveTo(cx - r * .75, ty - 1); ctx.lineTo(cx, ty + r * .95); ctx.lineTo(cx + r * .75, ty - 1); ctx.closePath(); ctx.fill();
    if (num) { ctx.fillStyle = 'rgba(201,171,91,.38)'; fit(num, 900, r * 1.9, 20, bw * .5); say(num, cx, ty + r * 2.6, 0, 'center'); }
  }
  function photo(v, x, y, w, h, clip) {
    st.win = { x: x, y: y, w: w, h: h };
    ctx.save(); ctx.beginPath(); if (clip) clip(); else ctx.rect(x, y, w, h); ctx.clip();
    if (st.img) cover(st.img, x, y, w, h); else silhouette(x, y, w, h, v.num);
    ctx.restore();
  }

  /* ================= values ================= */
  function vals() {
    var t = {}; Object.keys(st.f).forEach(function (k) { t[k] = st.f[k].trim(); });
    var demo = !(t.name || t.num || t.team || t.pos || t.grade || t.ht);
    var parts = (t.name || DEMO.name).toUpperCase().split(/\s+/), last = parts.pop();
    if (parts.length && /^(JR\.?|SR\.?|II|III|IV)$/.test(last)) last = parts.pop() + ' ' + last;
    return { demo: demo, first: parts.join(' '), last: last, num: t.num || (demo ? DEMO.num : ''), team: (t.team || (demo ? DEMO.team : '')).toUpperCase(), pos: (t.pos || (demo ? DEMO.pos : '')).toUpperCase(), grade: (t.grade || (demo ? DEMO.grade : '')).toUpperCase(), ht: t.ht.toUpperCase() };
  }
  function gradeText(g) { return /^\d+(ST|ND|RD|TH)$/.test(g) ? g + ' GRADE' : g; }
  function stats(v) {
    var a = [];
    if (v.team) a.push(['Team', v.team, 1.7]);
    if (v.pos) a.push(['Position', v.pos, 1]);
    if (v.grade) { var m = v.grade.match(/^CLASS\s*(OF)?\s*(.+)$/); a.push(m ? ['Class', m[2], .8] : ['Grade', v.grade.replace(/\s*GRADE$/, ''), .8]); }
    if (v.ht) a.push(['Height', v.ht, .8]);
    return a;
  }
  function statRow(items, x, y, w, lab, val, rule) {
    var tot = items.reduce(function (s, it) { return s + it[2]; }, 0), cx = x;
    items.forEach(function (it, i) {
      var cw = w * it[2] / tot, pad = i ? 18 : 0;
      if (i) { ctx.fillStyle = rule; ctx.fillRect(cx - 1, y - 22, 2, 74); }
      ctx.fillStyle = lab; setF(700, 18, BODY); say(it[0].toUpperCase(), cx + pad, y, 3.5);
      ctx.fillStyle = val; fit(it[1], 800, 46, 20, cw - pad - 12); say(it[1], cx + pad, y + 48, 0);
      cx += cw;
    });
  }
  function bandLine(items, cx, y, maxW, color, max) {
    var px = max, sp = 0, sepH = 0, sepW = 0, total = 0;
    for (; px >= 16; px -= 1) {
      setF(800, px); sp = px * .07; sepH = px * .55; sepW = sepH * 1.81 + 40;
      total = items.reduce(function (a, t) { return a + tw(t, sp); }, 0) + sepW * (items.length - 1);
      if (total <= maxW) break;
    }
    var x = cx - total / 2;
    items.forEach(function (t, i) {
      if (i) { ticks(x + 20, y - px * .63, sepH, color, 2); x += sepW; }
      setF(800, px); ctx.fillStyle = color; x += say(t, x, y, sp);
    });
  }
  /* first name line with the slashes in front */
  function firstLine(v, x, y, size, color, tickColor, maxW) {
    var tk = ticks(x, y - size * .66, size * .58, tickColor);
    if (!v.first) return;
    ctx.fillStyle = color; var px = fit(v.first, 800, size, 26, maxW - tk - 22, DISP, .08); say(v.first, x + tk + 22, y, px * .08);
  }

  /* ================= the four card styles ================= */
  function sClassic(v) {
    var foil = lin(0, 0, W, H, [[0, C.lo], [.28, C.hi], [.5, C.gold], [.78, C.hi], [1, C.lo]]);
    ctx.fillStyle = foil; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.ink; ctx.fillRect(26, 26, W - 52, H - 52);
    photo(v, 26, 26, W - 52, 1024);
    ctx.fillStyle = lin(0, 26, 0, 330, [[0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(26, 26, W - 52, 304);
    ctx.fillStyle = lin(0, 790, 0, 1050, [[0, 'rgba(11,10,8,0)'], [1, C.ink]]); ctx.fillRect(26, 790, W - 52, 260);
    clipRect(26, 1050, W - 52, 324, function () { courtAt(60, 1050, 880, false, .16, 3); });
    ctx.strokeStyle = 'rgba(201,171,91,.55)'; ctx.lineWidth = 2; ctx.strokeRect(41, 41, W - 82, H - 82);
    logoAt(W - 62 - 270, 56, 270, true);
    if (v.num) {
      ctx.fillStyle = foil; ctx.beginPath(); ctx.moveTo(26, 26); ctx.lineTo(306, 26); ctx.lineTo(266, 236); ctx.lineTo(26, 236); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.ink; fit(v.num, 900, 190, 80, 200); say(v.num, 150, 212, 0, 'center');
    }
    firstLine(v, 64, 1012, 64, C.gold, C.gold, 872);
    ctx.fillStyle = C.text; fit(v.last, 900, 196, 70, 876); say(v.last, 60, 1208, 0);
    ctx.fillStyle = C.gold; ctx.fillRect(64, 1236, 872, 3);
    statRow(stats(v), 64, 1284, 872, C.gold, C.text, 'rgba(201,171,91,.35)');
  }

  function sCourt(v) {
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    photo(v, 0, 0, W, H);
    ctx.fillStyle = lin(0, 0, 0, 340, [[0, 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(0, 0, W, 340);
    ctx.fillStyle = lin(0, 720, 0, 1200, [[0, 'rgba(11,10,8,0)'], [.55, 'rgba(11,10,8,.84)'], [1, C.ink]]); ctx.fillRect(0, 720, W, H - 720);
    clipRect(0, 1000, W, H - 1000, function () { courtAt(0, H - 940, W, true, .26, 2.5); });
    if (v.num) {
      fit(v.num, 900, 500, 200, 520); ctx.textAlign = 'right'; ctx.lineJoin = 'round';
      ctx.fillStyle = 'rgba(11,10,8,.22)'; ctx.fillText(v.num, W - 44, 500);
      ctx.lineWidth = 7; ctx.strokeStyle = C.gold; ctx.strokeText(v.num, W - 44, 500);
    }
    logoAt(40, 44, 290, true);
    firstLine(v, 56, 1096, 70, C.gold, C.gold, 888);
    ctx.fillStyle = '#fffaf0'; fit(v.last, 900, 236, 80, 900); say(v.last, 50, 1290, 0);
    ctx.fillStyle = C.gold; ctx.fillRect(0, 1322, W, 78);
    var items = [v.team, v.pos, gradeText(v.grade), v.ht].filter(Boolean);
    bandLine(items.length ? items : ['EMPIRE BASKETBALL'], W / 2, 1374, 900, C.ink, 36);
  }

  function sBone(v) {
    ctx.fillStyle = C.bone; ctx.fillRect(0, 0, W, H);
    clipRect(0, 1034, W, H - 1034, function () { courtAt(40, 1040, 920, false, .2, 3, C.lo); });
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, 214);
    logoAt(36, 18, 290, false);
    if (v.num) { ctx.fillStyle = C.gold; fit(v.num, 900, 186, 80, 300); say(v.num, W - 44, 190, 0, 'right'); }
    var cut = function () { ctx.moveTo(40, 236); ctx.lineTo(960, 236); ctx.lineTo(960, 950); ctx.lineTo(880, 1030); ctx.lineTo(40, 1030); ctx.closePath(); };
    photo(v, 40, 236, 920, 794, cut);
    ctx.beginPath(); cut(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    firstLine(v, 42, 1100, 60, C.lo, C.ink, 916);
    ctx.fillStyle = C.ink; fit(v.last, 900, 180, 70, 924); say(v.last, 36, 1254, 0);
    ctx.fillStyle = C.lo; ctx.fillRect(40, 1278, 920, 4);
    statRow(stats(v), 40, 1318, 920, '#6b6250', C.ink, 'rgba(21,19,15,.25)');
    ctx.lineWidth = 14; ctx.strokeStyle = C.ink; ctx.strokeRect(7, 7, W - 14, H - 14);
  }

  function sGold(v) {
    ctx.fillStyle = lin(0, 0, W, H, [[0, C.hi], [.45, C.gold], [1, '#a88b3e']]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(11,10,8,.06)';
    for (var x = -660; x < W; x += 56) { ctx.beginPath(); ctx.moveTo(x + 652, 0); ctx.lineTo(x + 674, 0); ctx.lineTo(x + 22, H); ctx.lineTo(x, H); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = C.ink; ctx.fillRect(182, 32, 786, 1068);
    photo(v, 192, 42, 766, 1048);
    if (v.num) { ctx.fillStyle = C.ink; ctx.fillRect(958 - 186, 42, 186, 186); ctx.fillStyle = C.gold; fit(v.num, 900, 160, 70, 160); say(v.num, 958 - 93, 196, 0, 'center'); }
    ctx.save(); ctx.translate(168, 1090); ctx.rotate(-Math.PI / 2);
    fit((v.first ? v.first + ' ' : '') + v.last, 900, 176, 60, 1048);
    if (v.first) { ctx.fillStyle = 'rgba(11,10,8,.5)'; var w1 = say(v.first + ' ', 0, 0, 0); ctx.fillStyle = C.ink; say(v.last, w1, 0, 0); }
    else { ctx.fillStyle = C.ink; say(v.last, 0, 0, 0); }
    ctx.restore();
    ctx.fillStyle = C.ink; ctx.fillRect(32, 1128, 936, 240);
    logoAt(56, 1158, 290, false);
    ctx.fillStyle = C.gold; ctx.fillRect(374, 1156, 3, 184);
    var tx = 402, mw = 540, y = 1218;
    ctx.fillStyle = C.text; fit(v.team || 'EMPIRE BASKETBALL', 900, 76, 30, mw); say(v.team || 'EMPIRE BASKETBALL', tx, y, 0);
    if (v.pos) { y += 58; ctx.fillStyle = C.gold; fit(v.pos, 800, 48, 22, mw); say(v.pos, tx, y, 0); }
    var line = [gradeText(v.grade), v.ht].filter(Boolean).join('   /   ');
    if (line) { y += 50; ctx.fillStyle = C.mute; var px = fit(line, 700, 24, 14, mw, BODY, .12); say(line, tx, y, px * .12); }
  }

  var DRAW = { classic: sClassic, court: sCourt, bone: sBone, gold: sGold };
  function draw() {
    if (!ready) return;
    var v = vals();
    ctx.save(); ctx.clearRect(0, 0, W, H); ctx.textBaseline = 'alphabetic';
    DRAW[st.style](v);
    ctx.restore();
  }
  function redraw() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; draw(); }); }

  /* ================= photo, drag, zoom ================= */
  function shrink(im) {
    var m = 2400, iw = im.naturalWidth, ih = im.naturalHeight, s = Math.min(1, m / Math.max(iw, ih));
    if (s === 1) return im;
    var c = document.createElement('canvas'); c.width = Math.round(iw * s); c.height = Math.round(ih * s);
    var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height); return c;
  }
  function hint(t) { el.hint.textContent = t; }
  function photoUI() {
    var has = !!st.img;
    el.fileT.textContent = has ? 'Change photo' : 'Add a photo';
    el.drop.hidden = !has; el.zoom.disabled = !has; el.center.disabled = !has;
    el.stage.classList.toggle('mk__stage--drag', has);
    hint(has ? 'Drag the photo to move it. Pinch or use the zoom bar so the face fits.' : 'Add a photo to put your player on the card.');
  }
  function resetView() { st.z = 1; st.px = 0; st.py = 0; el.zoom.value = 100; }
  function take(file) {
    if (!file) return;
    if (file.type && !/^image\//.test(file.type)) { hint('That file is not a photo. Try a JPG or PNG.'); return; }
    hint('Opening your photo.');
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () { st.img = shrink(im); resetView(); photoUI(); redraw(); };
      im.onerror = function () { hint('That photo did not open. Try a different one.'); };
      im.src = fr.result;
    };
    fr.onerror = function () { hint('That photo did not open. Try a different one.'); };
    fr.readAsDataURL(file);
  }
  function wireDrag() {
    var pts = {};
    function k() { var r = cv.getBoundingClientRect(); return cv.width / (r.width || 1); }
    cv.addEventListener('pointerdown', function (e) {
      if (!st.img) return;
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (err) { }
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    });
    cv.addEventListener('pointermove', function (e) {
      var p = pts[e.pointerId]; if (!p) return;
      var ids = Object.keys(pts), s = k();
      if (ids.length === 1) { st.px += (e.clientX - p.x) * s / st.win.w; st.py += (e.clientY - p.y) * s / st.win.h; }
      else if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d0 = Math.hypot(a.x - b.x, a.y - b.y);
        p.x = e.clientX; p.y = e.clientY;
        var d1 = Math.hypot(a.x - b.x, a.y - b.y);
        if (d0 > 10) { st.z = Math.max(1, Math.min(3, st.z * d1 / d0)); el.zoom.value = Math.round(st.z * 100); }
      }
      p.x = e.clientX; p.y = e.clientY; redraw();
    });
    function up(e) { delete pts[e.pointerId]; }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture', up);
    cv.addEventListener('keydown', function (e) {
      if (!st.img) return;
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
      e.preventDefault(); st.px += d[0] * .02; st.py += d[1] * .02; redraw();
    });
    el.stage.addEventListener('dragover', function (e) { e.preventDefault(); el.stage.classList.add('mk__stage--over'); });
    el.stage.addEventListener('dragleave', function () { el.stage.classList.remove('mk__stage--over'); });
    el.stage.addEventListener('drop', function (e) { e.preventDefault(); el.stage.classList.remove('mk__stage--over'); if (e.dataTransfer && e.dataTransfer.files[0]) take(e.dataTransfer.files[0]); });
  }

  /* ================= save ================= */
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function fileName() { var n = st.f.name.trim(), num = st.f.num.trim(); return 'empire-card-' + (slug(n) || 'player') + (num ? '-' + slug(num) : '') + '.png'; }
  function download() {
    cv.toBlob(function (b) {
      if (!b) return;
      var a = document.createElement('a'), u = URL.createObjectURL(b);
      a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
    }, 'image/png');
  }
  function shareOk() { try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] })); } catch (e) { return false; } }
  /* built in one go (no waiting) so the phone still counts it as a tap when the share sheet opens */
  function share() {
    var d = cv.toDataURL('image/png'), bin = atob(d.split(',')[1]), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var f = new File([u], fileName(), { type: 'image/png' });
    navigator.share({ files: [f], title: 'Empire player card' }).catch(function (e) { if (e && e.name !== 'AbortError') download(); });
  }

  /* ================= start ================= */
  function fontsReady(cb) {
    var done = false; function go() { if (!done) { done = true; cb(); } }
    setTimeout(go, 3000);
    if (!document.fonts || !document.fonts.load) return go();
    Promise.all(['900 80px "Big Shoulders Display"', '800 80px "Big Shoulders Display"', '700 30px "Hanken Grotesk"'].map(function (f) { return document.fonts.load(f); })).then(go, go);
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', redraw);
  }
  function start() {
    cv = document.getElementById('cdCv'); if (!cv || !cv.getContext) return;
    ctx = cv.getContext('2d'); court = new Path2D(COURT_D);
    ['stage', 'hint', 'file', 'fileT', 'drop', 'zoom', 'center', 'styles', 'demo', 'share', 'save', 'saveNote'].forEach(function (k) { el[k] = document.getElementById('cd' + k.charAt(0).toUpperCase() + k.slice(1)); });
    st = { style: 'classic', img: null, z: 1, px: 0, py: 0, win: { x: 0, y: 0, w: W, h: H }, f: { name: '', num: '', team: '', pos: '', grade: '', ht: '' } };
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    logo = new Image(); logo.onload = redraw; logo.src = 'img/logo.webp';
    fontsReady(function () { ready = true; draw(); });

    document.querySelectorAll('.mk [data-k]').forEach(function (f) {
      f.addEventListener('input', function () { st.f[f.getAttribute('data-k')] = f.value; el.demo.hidden = !vals().demo; redraw(); });
    });
    el.styles.addEventListener('click', function (e) {
      var b = e.target.closest('[data-style]'); if (!b) return;
      el.styles.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      st.style = b.getAttribute('data-style'); redraw();
    });
    el.file.addEventListener('change', function () { var f = el.file.files && el.file.files[0]; take(f); el.file.value = ''; });
    el.drop.addEventListener('click', function () { st.img = null; resetView(); photoUI(); redraw(); el.file.focus(); });
    el.zoom.addEventListener('input', function () { st.z = +el.zoom.value / 100; redraw(); });
    el.center.addEventListener('click', function () { resetView(); redraw(); });
    wireDrag();
    el.save.addEventListener('click', download);
    if (shareOk()) {
      el.share.hidden = false; el.share.addEventListener('click', share);
      el.save.className = 'btn btn--line';
      el.saveNote.textContent = 'PNG picture, 1000 by 1400. On a phone, tap Save or share, then Save Image to put it in your photos.';
    }
  }
  X.init.push(function (page) { if (page === 'cards') start(); });
})();
