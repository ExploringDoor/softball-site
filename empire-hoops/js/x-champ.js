/* Empire Basketball sample: champion post maker for coaches. Drawn on a canvas in the browser; an uploaded photo never leaves the device. */
(function () {
  var X = window.EYA_X; if (!X) return;
  var D = window.EYA, W = 1080;
  var C = { gold: '#c9ab5b', hi: '#e7d193', lo: '#8e7636', ink: '#0b0a08', text: '#f4eee0', soft: '#d9d1bf', mute: '#a59d8a' };
  var DISP = '"Big Shoulders Display","Arial Narrow",Impact,sans-serif', BODY = '"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif';
  var COURT_D = 'M1.5 1.5h497v467h-497z M170 1.5h160v190h-160z M310 191a60 60 0 1 0 -120 0a60 60 0 1 0 120 0 M30 1.5v140a220 220 0 0 0 440 0V1.5 M190 468a60 60 0 0 1 120 0 M259 52a9 9 0 1 0 -18 0a9 9 0 1 0 18 0 M215 38h70';
  var LAYOUTS = [['banner', 'Banner'], ['poster', 'Centered'], ['gold', 'Gold']];
  var SIZES = [['post', 'Post', 1350], ['story', 'Story', 1920]];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var st, cv, ctx, court, logo, ready = false, queued = false, el = {}, list = [], token = 0;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inp(id, label, type, attrs) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + type + '" autocomplete="off" ' + attrs + '></div>'; }
  function longDate(iso) { var p = (iso || '').split('-'); if (p.length !== 3 || !+p[1]) return ''; return MONTHS[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function shortDate(iso) { var p = iso.split('-'); return MONTHS[+p[1] - 1].slice(0, 3) + ' ' + (+p[2]) + ', ' + p[0]; }
  function chips(id, label, arr, on, key) {
    return '<div class="mk__grp"><span class="mk__l" id="' + id + 'L">' + label + '</span><div class="chips chips--dark" role="group" aria-labelledby="' + id + 'L" id="' + id + '">' +
      arr.map(function (a) { return '<button class="chip" type="button" data-' + key + '="' + a[0] + '" aria-pressed="' + (a[0] === on) + '">' + a[1] + '</button>'; }).join('') + '</div></div>';
  }

  /* ================= page ================= */
  X.pages.champ = function () {
    var h = window.EYA_H, t0 = D.titles[0];
    list = D.titles.slice(0, 12);
    return h.top('For coaches', 'Champion <em>post</em> maker', 'Won it this weekend? Pick the title or type it in, add the team photo, and save a post sized for Instagram.') +
      '<section class="sec"><div class="wrap"><div class="mk">' +
      '<div class="mk__view">' +
        '<div class="mk__stage mk__stage--drag" id="chStage"><canvas id="chCv" width="' + W + '" height="1350" role="img" aria-label="Preview of your champions post" tabindex="0"></canvas></div>' +
        '<p class="mk__hint" id="chHint" aria-live="polite">Drag the photo to move it. Pinch or use the zoom bar to size it. Keep faces clear of the words.</p>' +
        '<div class="mk__grp"><span class="mk__l">Team photo</span>' +
          '<div class="row"><label class="btn mk__file"><input class="mk__sr" type="file" accept="image/*" id="chFile">Use my photo</label></div>' +
          '<div class="mk__zoom"><label for="chZoom">Zoom</label><input type="range" id="chZoom" min="100" max="300" step="1" value="100"><button class="btn btn--line btn--sm" type="button" id="chCenter">Reset</button></div>' +
          '<p class="mk__safe">Your photo stays on your phone. Nothing is uploaded.</p></div>' +
        chips('chSizes', 'Size', SIZES, 'post', 'size') +
        chips('chLayouts', 'Layout', LAYOUTS, 'banner', 'layout') +
      '</div>' +
      '<div class="mk__ctl">' +
        '<div class="mk__grp"><span class="mk__l">The title</span><div class="form">' +
          '<div class="fld"><label for="chPick">Pick a recent title</label><select id="chPick"><option value="">Type it in myself</option>' +
            list.map(function (t, i) { return '<option value="' + i + '"' + (i === 0 ? ' selected' : '') + '>' + esc(t.team + ', ' + t.event + ', ' + shortDate(t.date)) + '</option>'; }).join('') + '</select></div>' +
          inp('chTeam', 'Team name', 'text', 'maxlength="34" autocapitalize="words" placeholder="8th Grade Altenord" data-k="team" value="' + esc(t0.team) + '"') +
          inp('chEvent', 'Tournament', 'text', 'maxlength="48" autocapitalize="words" placeholder="Xceed October Hoop Fest" data-k="event" value="' + esc(t0.event) + '"') +
          '<div class="mk__f2">' + inp('chDate', 'Date', 'date', 'data-k="date" value="' + t0.date + '"') + inp('chRecord', 'Record (optional)', 'text', 'maxlength="12" placeholder="4 and 0" data-k="record"') + '</div>' +
          inp('chLine', 'Short line (optional)', 'text', 'maxlength="44" placeholder="Back to back weekends" data-k="line"') +
        '</div><p class="mk__note">The recent titles come from the club\'s own posts. Change any word you like.</p></div>' +
        '<div class="mk__grp"><span class="mk__l">Save it</span><div class="row mk__save"><button class="btn" type="button" id="chShare" hidden>Save or share</button><button class="btn" type="button" id="chSave">Download PNG</button></div>' +
          '<p class="mk__note" id="chSaveNote">PNG picture. Post is 1080 by 1350, story is 1080 by 1920.</p></div>' +
      '</div>' +
      '</div></div></section>' +
      h.band('Every title, in one place', 'Open the trophy case', 'titles.html');
  };

  /* ================= drawing helpers ================= */
  function setF(w, px, fam) { ctx.font = w + ' ' + Math.round(px) + 'px ' + (fam || DISP); }
  function tw(t, sp) { if (!sp) return ctx.measureText(t).width; var w = 0; for (var i = 0; i < t.length; i++) w += ctx.measureText(t.charAt(i)).width; return w + sp * Math.max(0, t.length - 1); }
  function fit(t, w, max, min, maxW, fam, tr) { for (var px = max; px > min; px -= 2) { setF(w, px, fam); if (tw(t, tr ? px * tr : 0) <= maxW) return px; } setF(w, min, fam); return min; }
  function say(t, x, y, sp, align) {
    var w = tw(t, sp), sx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    ctx.textAlign = 'left';
    if (!sp) { ctx.fillText(t, sx, y); return w; }
    for (var i = 0; i < t.length; i++) { var ch = t.charAt(i); ctx.fillText(ch, sx, y); sx += ctx.measureText(ch).width + sp; }
    return w;
  }
  function lin(x0, y0, x1, y1, stops) { var g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function ticks(x, y, h, color, n) {
    var w = h * .42, g = h * .48, s = h * .47; n = n || 4; ctx.fillStyle = color;
    for (var i = 0; i < n; i++) { var x0 = x + i * (w + g); ctx.beginPath(); ctx.moveTo(x0 + s, y); ctx.lineTo(x0 + s + w, y); ctx.lineTo(x0 + w, y + h); ctx.lineTo(x0, y + h); ctx.closePath(); ctx.fill(); }
    return n * w + (n - 1) * g + s;
  }
  function tickW(h) { return h * (4 * .42 + 3 * .48 + .47); }
  function courtAt(x, y, w, flip, alpha, lw, color) {
    var s = w / 500; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, flip ? y + 470 * s : y); ctx.scale(s, flip ? -s : s);
    ctx.lineWidth = lw / s; ctx.strokeStyle = color || C.gold; ctx.stroke(court); ctx.restore();
  }
  function clipRect(x, y, w, h, fn) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); }
  function logoAt(x, y, w, shadow) {
    if (!logo || !logo.naturalWidth) return;
    ctx.save(); if (shadow) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 24; }
    ctx.drawImage(logo, x, y, w, w * 415 / 669); ctx.restore();
  }
  function shadeTop(h) { ctx.fillStyle = lin(0, 0, 0, h, [[0, 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(0, 0, W, h); }
  function goldFill(y0, y1) { return lin(0, y0, 0, y1, [[0, C.hi], [.55, C.gold], [1, '#a98c42']]); }
  function glow(on) { ctx.shadowColor = on ? 'rgba(0,0,0,.55)' : 'transparent'; ctx.shadowBlur = on ? 22 : 0; }
  function cover(src, x, y, w, h) {
    var iw = src.naturalWidth || src.width, ih = src.naturalHeight || src.height, s = Math.max(w / iw, h / ih) * st.z, dw = iw * s, dh = ih * s;
    var mx = (dw - w) / 2 / w, my = (dh - h) / 2 / h;
    st.px = Math.max(-mx, Math.min(mx, st.px)); st.py = Math.max(-my, Math.min(my, st.py));
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, x + (w - dw) / 2 + st.px * w, y + (h - dh) / 2 + st.py * h, dw, dh);
  }
  function photo(x, y, w, h) {
    st.win = { x: x, y: y, w: w, h: h };
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (st.img) cover(st.img, x, y, w, h);
    else { ctx.fillStyle = lin(0, y, 0, y + h, [[0, '#28231b'], [1, '#100e0b']]); ctx.fillRect(x, y, w, h); courtAt(x + w * .1, y + h * .06, w * .8, false, .14, 3); logoAt(x + w / 2 - w * .25, y + h / 2 - w * .155, w * .5, false); }
    ctx.restore();
  }
  function recordBox(t, xr, base) {
    setF(900, 52); var w = tw(t, 2) + 44;
    ctx.fillStyle = C.gold; ctx.fillRect(xr - w, base - 52, w, 70);
    ctx.fillStyle = C.ink; say(t, xr - w + 22, base + 2, 2);
  }

  /* ================= values ================= */
  function vals() {
    var f = st.f;
    return { team: (f.team.trim() || 'Your Team').toUpperCase(), event: f.event.trim().toUpperCase(), date: longDate(f.date).toUpperCase(), record: f.record.trim().toUpperCase(), line: f.line.trim() };
  }

  /* ================= the three layouts ================= */
  function lBanner(v, H) {
    var S = H > 1500, ph = S ? 1080 : 760, px;
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    clipRect(0, ph, W, H - ph, function () { courtAt(40, ph + 20, 1000, false, .1, 3); });
    photo(0, 0, W, ph);
    shadeTop(S ? 540 : 300);
    ctx.fillStyle = lin(0, ph - 280, 0, ph, [[0, 'rgba(11,10,8,0)'], [1, C.ink]]); ctx.fillRect(0, ph - 280, W, 280);
    logoAt(48, S ? 210 : 48, 270, true);
    var y = ph + 26, tk = ticks(60, y - 25, 26, C.gold);
    if (v.event) { ctx.fillStyle = C.hi; px = fit(v.event, 700, 30, 16, W - 120 - tk - 20, BODY, .14); say(v.event, 60 + tk + 20, y, px * .14); }
    y += 232; ctx.fillStyle = goldFill(y - 200, y); fit('CHAMPIONS', 900, 290, 120, 966); say('CHAMPIONS', 54, y, 0);
    y += 128; ctx.fillStyle = C.text; fit(v.team, 900, 120, 46, 960); say(v.team, 58, y, 0);
    if (v.line) { y += 62; ctx.fillStyle = C.soft; fit(v.line, 600, 36, 20, 960, BODY); say(v.line, 60, y, 0); }
    var by = S ? 1650 : 1296;
    if (v.date) { ctx.fillStyle = C.mute; px = fit(v.date, 700, 28, 16, v.record ? 560 : 960, BODY, .14); say(v.date, 60, by, px * .14); }
    if (v.record) recordBox(v.record, W - 60, by);
  }

  /* photo on the top two thirds so team faces stay clear of the words, type centered below */
  function lPoster(v, H) {
    var S = H > 1500, ph = Math.round(H * .66), px;
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    clipRect(0, ph, W, H - ph, function () { courtAt(40, ph, 1000, false, .1, 3); });
    photo(0, 0, W, ph);
    shadeTop(S ? 580 : 340);
    ctx.fillStyle = lin(0, ph - 380, 0, ph, [[0, 'rgba(11,10,8,0)'], [.7, 'rgba(11,10,8,.85)'], [1, C.ink]]); ctx.fillRect(0, ph - 380, W, 381);
    logoAt((W - 300) / 2, S ? 210 : 72, 300, true);
    var base = S ? H - 300 : H - 94, meta = [v.date, v.record].filter(Boolean).join('   /   '), y = base;
    if (meta) { ctx.fillStyle = C.hi; px = fit(meta, 700, 30, 16, 900, BODY, .14); say(meta, W / 2, y, px * .14, 'center'); y -= 66; }
    if (v.event) { ctx.fillStyle = C.soft; fit(v.event, 800, 62, 28, 920); say(v.event, W / 2, y, 0, 'center'); y -= 74; }
    ctx.fillStyle = C.text; fit(v.team, 900, 124, 46, 940); say(v.team, W / 2, y, 0, 'center');
    y -= 112;
    glow(true); ctx.fillStyle = goldFill(y - 210, y); fit('CHAMPIONS', 900, 300, 120, 970); say('CHAMPIONS', W / 2, y, 0, 'center'); glow(false);
    y -= 232;
    if (v.line) {
      px = fit(v.line, 600, 36, 20, 720, BODY); var lw = tw(v.line), th = px * .62, tkw = tickW(th);
      glow(true); ctx.fillStyle = C.text; say(v.line, W / 2, y, 0, 'center'); glow(false);
      ticks(W / 2 - lw / 2 - 22 - tkw, y - px * .7, th, C.gold); ticks(W / 2 + lw / 2 + 22, y - px * .7, th, C.gold);
    } else ticks(W / 2 - tickW(30) / 2, y - 30, 30, C.gold);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.strokeRect(30, 30, W - 60, H - 60);
  }

  function lGold(v, H) {
    var S = H > 1500, top = S ? 560 : 340, ph = S ? 900 : 660, by = top + ph + 30, px;
    ctx.fillStyle = lin(0, 0, W, by, [[0, C.hi], [.5, C.gold], [1, '#b0924a']]); ctx.fillRect(0, 0, W, by);
    ctx.fillStyle = 'rgba(11,10,8,.06)';
    for (var x = -by * .47 - 60; x < W; x += 58) { ctx.beginPath(); ctx.moveTo(x + by * .47, 0); ctx.lineTo(x + by * .47 + 22, 0); ctx.lineTo(x + 22, by); ctx.lineTo(x, by); ctx.closePath(); ctx.fill(); }
    var ky = S ? 300 : 70, tk = ticks(60, ky - 22, 22, C.ink);
    ctx.fillStyle = C.ink; setF(700, 26, BODY); say('EMPIRE BASKETBALL', 60 + tk + 18, ky, 4.5);
    if (v.date) { px = fit(v.date, 700, 26, 14, 420, BODY, .14); say(v.date, W - 60, ky, px * .14, 'right'); }
    ctx.fillStyle = C.ink; fit('CHAMPIONS', 900, 290, 120, 966); say('CHAMPIONS', 54, top - 32, 0);
    ctx.fillStyle = C.ink; ctx.fillRect(30, top - 10, W - 60, ph + 20);
    photo(40, top, W - 80, ph);
    ctx.fillStyle = C.ink; ctx.fillRect(0, by, W, H - by);
    clipRect(0, by, W, H - by, function () { courtAt(40, by + 10, 1000, false, .09, 3); });
    logoAt(54, by + 38, 250, false);
    var tx = 340, mw = 680, y = by + 100;
    ctx.fillStyle = C.text; fit(v.team, 900, 96, 40, mw); say(v.team, tx, y, 0);
    if (v.event) { y += 60; ctx.fillStyle = C.gold; fit(v.event, 800, 52, 22, mw); say(v.event, tx, y, 0); }
    if (v.record) { y += 54; var t2 = ticks(tx, y - 20, 20, C.gold, 2); ctx.fillStyle = C.soft; px = fit(v.record, 700, 28, 16, mw - t2 - 14, BODY, .14); say(v.record, tx + t2 + 14, y, px * .14); }
    if (v.line) { ctx.fillStyle = C.soft; fit(v.line, 600, 34, 18, W - 108, BODY); say(v.line, 54, by + (S ? 266 : 272), 0); }
  }

  var DRAW = { banner: lBanner, poster: lPoster, gold: lGold };
  function hgt() { return st.size === 'story' ? 1920 : 1350; }
  function draw() {
    if (!ready) return;
    var H = hgt(); if (cv.height !== H) cv.height = H;
    ctx.save(); ctx.clearRect(0, 0, W, H); ctx.textBaseline = 'alphabetic';
    DRAW[st.layout](vals(), H);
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
  var HINT = 'Drag the photo to move it. Pinch or use the zoom bar to size it. Keep faces clear of the words.';
  function hint(t) { el.hint.textContent = t; }
  function resetView() { st.z = 1; st.px = 0; st.py = 0; el.zoom.value = 100; }
  function useImage(im) { st.img = im; resetView(); hint(HINT); redraw(); }
  function loadSrc(src) {
    var my = ++token, im = new Image();
    im.onload = function () { if (my === token) useImage(im); };
    im.onerror = function () { if (my === token) { st.img = null; hint('That photo did not load. Use your own photo instead.'); redraw(); } };
    im.src = src;
  }
  function take(file) {
    if (!file) return;
    if (file.type && !/^image\//.test(file.type)) { hint('That file is not a photo. Try a JPG or PNG.'); return; }
    hint('Opening your photo.');
    var my = ++token, fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () { if (my === token) useImage(shrink(im)); };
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

  /* ================= pick a recent title ================= */
  function setField(k, val) { st.f[k] = val; var f = document.querySelector('.mk [data-k="' + k + '"]'); if (f) f.value = val; }
  function pick(i) {
    var t = list[i]; if (!t) return;
    setField('team', t.team); setField('event', t.event); setField('date', t.date); setField('record', '');
    hint('Loading the team photo.'); loadSrc('img/ig/' + t.p + '.webp'); redraw();
  }

  /* ================= save ================= */
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function fileName() { return 'empire-champions-' + (slug(st.f.team) || 'team') + (st.size === 'story' ? '-story' : '') + '.png'; }
  function download() {
    var btn = el.save, was = btn ? btn.innerHTML : '';
    if (btn) { if (btn.disabled) return; btn.disabled = true; btn.textContent = 'Saving...'; }
    function done() { if (btn) { btn.disabled = false; btn.innerHTML = was; } }
    cv.toBlob(function (b) {
      setTimeout(done, 400);
      if (!b) return;
      var a = document.createElement('a'), u = URL.createObjectURL(b);
      a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
    }, 'image/png');
  }
  function shareOk() { try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] })); } catch (e) { return false; } }
  /* built in one go (no waiting) so the phone still counts it as a tap when the share sheet opens */
  function share() {
    draw();
    var d = cv.toDataURL('image/png'), bin = atob(d.split(',')[1]), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var f = new File([u], fileName(), { type: 'image/png' });
    navigator.share({ files: [f], title: 'Empire champions' }).catch(function (e) { if (e && e.name !== 'AbortError') download(); });
  }

  /* ================= start ================= */
  function fontsReady(cb) {
    var done = false; function go() { if (!done) { done = true; cb(); } }
    setTimeout(go, 3000);
    if (!document.fonts || !document.fonts.load) return go();
    Promise.all(['900 80px "Big Shoulders Display"', '800 80px "Big Shoulders Display"', '700 30px "Hanken Grotesk"', '600 30px "Hanken Grotesk"'].map(function (f) { return document.fonts.load(f); })).then(go, go);
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', redraw);
  }
  function onChips(box, attr, cb) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-' + attr + ']'); if (!b) return;
      box.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      cb(b.getAttribute('data-' + attr));
    });
  }
  function start() {
    cv = document.getElementById('chCv'); if (!cv || !cv.getContext) return;
    ctx = cv.getContext('2d'); court = new Path2D(COURT_D);
    ['stage', 'hint', 'file', 'zoom', 'center', 'sizes', 'layouts', 'pick', 'share', 'save', 'saveNote'].forEach(function (k) { el[k] = document.getElementById('ch' + k.charAt(0).toUpperCase() + k.slice(1)); });
    var t0 = list[0] || D.titles[0];
    st = { size: 'post', layout: 'banner', img: null, z: 1, px: 0, py: 0, win: { x: 0, y: 0, w: W, h: 1350 }, f: { team: t0.team, event: t0.event, date: t0.date, record: '', line: '' } };
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, 1350);
    logo = new Image(); logo.onload = redraw; logo.src = 'img/logo.webp';
    loadSrc('img/ig/' + t0.p + '.webp');
    fontsReady(function () { ready = true; draw(); });

    document.querySelectorAll('.mk [data-k]').forEach(function (f) {
      f.addEventListener('input', function () {
        var k = f.getAttribute('data-k'); st.f[k] = f.value;
        if (k === 'team' || k === 'event' || k === 'date') el.pick.value = '';
        redraw();
      });
    });
    el.pick.addEventListener('change', function () { if (el.pick.value !== '') pick(+el.pick.value); });
    onChips(el.sizes, 'size', function (v) { st.size = v; draw(); });
    onChips(el.layouts, 'layout', function (v) { st.layout = v; redraw(); });
    el.file.addEventListener('change', function () { var f = el.file.files && el.file.files[0]; take(f); el.file.value = ''; el.pick.value = ''; });
    el.zoom.addEventListener('input', function () { st.z = +el.zoom.value / 100; redraw(); });
    el.center.addEventListener('click', function () { resetView(); redraw(); });
    wireDrag();
    el.save.addEventListener('click', download);
    if (shareOk()) {
      el.share.hidden = false; el.share.addEventListener('click', share);
      el.save.className = 'btn btn--line';
      el.saveNote.textContent = 'PNG picture. Post is 1080 by 1350, story is 1080 by 1920. On a phone, tap Save or share, then Save Image, then post it from Instagram.';
    }
  }
  X.init.push(function (page) { if (page === 'champ') start(); });
})();
