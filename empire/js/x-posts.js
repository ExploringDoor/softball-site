/* Social post maker: game day, final score, tournament schedule, this weekend and champions posts in Empire's look.
   Prefilled from the real fall 2026 results in js/fall-2026.js (window.EMPIRE_FALL); every word can be changed.
   Drawn on a canvas only when something changes. A photo someone adds stays on their phone. Nothing is posted. */
(function () {
  'use strict';
  var X = window.EMPIRE_EXT = window.EMPIRE_EXT || {};
  X.pages = X.pages || {}; X.init = X.init || {};
  var W = 1080, INK = '#0b0b0b', GOLD = '#e9d5a1';
  var DISP = '"Unbounded","Arial Black",sans-serif', BODY = '"Instrument Sans",system-ui,sans-serif';
  var SITE = 'EMPIRESOFTBALL.ORG', PREF = 'emp_x_posts';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var SIZES = [['post', 'Post', 1350], ['square', 'Square', 1080], ['story', 'Story', 1920]];
  var KINDS = [
    { k: 'gameday', name: 'Game day', head: 'GAME DAY', f: ['team', 'event', 'when', 'where'], rows: { n: 5, cols: ['Time', 'Opponent', 'Field'], add: 'Add a game' } },
    { k: 'final', name: 'Final score', head: 'FINAL', f: ['team', 'them', 'us', 'b', 'event', 'line', 'when'] },
    { k: 'tsched', name: 'Tournament schedule', head: 'SCHEDULE', f: ['team', 'event', 'when', 'where'], rows: { n: 6, cols: ['Day and time', 'Opponent', 'Field'], add: 'Add a game' } },
    { k: 'weekend', name: 'This weekend', head: 'THIS WEEKEND', f: ['when'], rows: { n: 6, cols: ['Team', 'Tournament', 'Where and first pitch'], add: 'Add a team' } },
    { k: 'champs', name: 'Champions', head: 'CHAMPIONS', f: ['title', 'team', 'event', 'when', 'line'] }
  ];
  var LABEL = { team: 'Team', event: 'Tournament or league', when: 'Date', where: 'Where', us: 'Our score', them: 'Opponent', b: 'Their score', line: 'Short line (optional)', title: 'Big word' };
  var HOLD = { team: 'Empire White 18u', event: 'Toys for Tots Championship', when: 'Saturday, November 14', where: 'Martha Ave Park, Bellport', us: '10', them: 'L.I. Rebels Blue', b: '8', line: 'Bracket A championship', title: 'CHAMPIONS' };
  var MAX = { team: 30, event: 44, when: 34, where: 40, us: 3, them: 30, b: 3, line: 44, title: 18 };
  var PHOTOS = [
    ['img/photos/huddle.webp', 'img/photos/t/huddle.webp', 'Hands in', 0.3],
    ['img/photos/champions.webp', 'img/photos/t/champions.webp', 'Champions banner', 0.62],
    ['img/photos/white16-team.webp', 'img/photos/t/white16-team.webp', 'White 16u', 0.35],
    ['img/photos/gold14-team.webp', 'img/photos/t/gold14-team.webp', 'Gold 14u', 0.45],
    ['img/photos/gold12-team.webp', 'img/photos/t/gold12-team.webp', 'Gold 12u', 0.35],
    ['img/photos/white-unis.webp', 'img/photos/t/white-unis.webp', 'Whites', 0.4]
  ];
  var TEAMPHOTO = { 'white 16u': 2, 'white 16u elite': 2, 'gold 14u': 3, 'gold 12u': 4 };

  /* ---------- the real fall games, turned into ready made posts ---------- */
  var E = /empire express/i;
  function sn(t) { return String(t || '').replace(/\s+/g, ' ').trim().replace(/^Empire Express\s+/i, '').replace(/^(\d+u)\s+(\w+)$/i, '$2 $1'); }
  function full(t) { return 'Empire ' + sn(t); }
  function ymd(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function longDay(s) { var d = ymd(s); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function shortDay(s) { var d = ymd(s); return MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
  function span(a, b) {
    var x = ymd(a), y = ymd(b || a);
    if (a === b || !b) return MON[x.getMonth()] + ' ' + x.getDate();
    return x.getMonth() === y.getMonth() ? MON[x.getMonth()] + ' ' + x.getDate() + ' and ' + y.getDate() : MON[x.getMonth()] + ' ' + x.getDate() + ' and ' + MON[y.getMonth()] + ' ' + y.getDate();
  }
  /* "Martha Ave Park Bellport 2" under a where line of "Martha Ave Park Bellport" reads as "Field 2" */
  function fieldOf(f) { var p = park(f), r = String(f || '').slice(p.length).trim(); return /^\d+$/.test(r) ? 'Field ' + r : String(f || ''); }
  function park(f) { return String(f || '').replace(/\s+\d+$/, '').replace(/\s+Field$/i, '').trim(); }
  function tkey(d, t) { var m = /^(\d+):(\d+)\s*(AM|PM)/i.exec(t || ''); var h = m ? (+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0) : 99; return d + ' ' + (h < 10 ? '0' : '') + h + ':' + (m ? m[2] : '00'); }

  function build() {
    var F = window.EMPIRE_FALL, out = { gameday: [], final: [], tsched: [], weekend: [], champs: [] };
    if (!F || !F.events) return out;
    var weeks = {};
    F.events.forEach(function (e) {
      var byTeam = {};
      function add(team, g) { (byTeam[team] = byTeam[team] || []).push(g); }
      e.divs.forEach(function (d) {
        d.pools.forEach(function (p) {
          p.g.forEach(function (g) {
            [[g[3], g[4], g[5], g[6]], [g[5], g[6], g[3], g[4]]].forEach(function (s) {
              if (E.test(s[0])) add(s[0], { d: g[0], t: g[1], f: g[2], them: s[2], a: s[1], b: s[3], stage: 'Pool play', pool: true, div: d.label });
            });
          });
        });
        d.br.forEach(function (b) {
          var byN = {}, used = {};
          b.g.forEach(function (g) { byN[g[0]] = g; [g[1], g[2]].forEach(function (l) { var m = /^WG-(\d+)$/.exec(l || ''); if (m) used[m[1]] = 1; }); });
          function side(g, i) { var o = g[9 + i], l = g[1 + i]; if (o) return o; var m = /^([WL])G-(\d+)$/.exec(l || ''); return m ? res(byN[m[2]], m[1] === 'W') : l; }
          function res(g, win) {
            if (!g || !g[5] || g[3] == null || g[4] == null || g[3] === g[4]) return '';
            var aw = g[3] > g[4]; return side(g, (aw === win) ? 0 : 1);
          }
          var one = d.br.length === 1;
          b.g.forEach(function (g) {
            var A = side(g, 0), B = side(g, 1), fin = !used[g[0]], stage = (one ? 'Bracket' : b.n) + (fin ? ' championship' : '');
            [[A, g[3], B, g[4]], [B, g[4], A, g[3]]].forEach(function (s) {
              if (E.test(s[0] || '')) add(s[0], { d: g[6], t: g[7], f: g[8], them: s[2], a: g[5] ? s[1] : null, b: g[5] ? s[3] : null, stage: stage, div: d.label });
            });
            if (fin && g[5] && g[3] !== g[4]) {
              var won = g[3] > g[4] ? A : B, hi = Math.max(g[3], g[4]), lo = Math.min(g[3], g[4]);
              if (E.test(won || '') && !E.test(d.top[0] || '')) out.champs.push({ id: 'c' + out.champs.length, sort: g[6], label: e.name + ', ' + sn(won) + ', ' + (one ? 'bracket' : b.n) + ' champions',
                f: { title: 'CHAMPIONS', team: full(won), event: e.name, when: span(e.start, e.end), line: (one ? 'Bracket' : d.age + ' ' + b.n) + ' champions, won the final ' + hi + ' to ' + lo }, team: sn(won) });
            }
          });
        });
        if (E.test(d.top[0] || '')) out.champs.push({ id: 'c' + out.champs.length, sort: e.end, label: e.name + ', ' + sn(d.top[0]) + ', ' + d.label + ' champions',
          f: { title: 'CHAMPIONS', team: full(d.top[0]), event: e.name, when: span(e.start, e.end), line: d.label + ' champions' }, team: sn(d.top[0]) });
      });
      var wk = weeks[e.start] = weeks[e.start] || { start: e.start, end: e.end, rows: [] };
      Object.keys(byTeam).forEach(function (team) {
        var gs = byTeam[team].filter(function (g) { return g.d; }).sort(function (a, b) { return tkey(a.d, a.t) < tkey(b.d, b.t) ? -1 : 1; });
        if (!gs.length) return;
        var who = sn(team), days = [];
        gs.forEach(function (g) { if (days.indexOf(g.d) < 0) days.push(g.d); });
        days.forEach(function (day) {
          var list = gs.filter(function (g) { return g.d === day && g.them; });
          if (!list.length) return;
          out.gameday.push({ id: 'g' + out.gameday.length, sort: day, label: e.name + ', ' + who + ', ' + shortDay(day), team: who,
            f: { team: full(team), event: e.name, when: longDay(day), where: park(list[0].f) }, rows: list.slice(0, 5).map(function (g) { return [g.t, 'vs ' + sn(g.them), park(g.f) === park(list[0].f) ? fieldOf(g.f) : g.f]; }) });
        });
        gs.forEach(function (g) {
          if (g.a == null || g.b == null || !g.them) return;
          var r = g.a > g.b ? 'W' : g.a < g.b ? 'L' : 'T';
          out.final.push({ id: 'f' + out.final.length, sort: tkey(g.d, g.t), label: shortDay(g.d) + ', ' + who + ' ' + g.a + ', ' + sn(g.them) + ' ' + g.b + ' (' + r + ')', team: who, won: r === 'W',
            f: { team: full(team), us: String(g.a), them: sn(g.them), b: String(g.b), event: e.name, line: g.stage, when: longDay(g.d) } });
        });
        var pool = gs.filter(function (g) { return g.pool; });
        out.tsched.push({ id: 's' + out.tsched.length, sort: e.start, label: e.name + ', ' + who, team: who,
          f: { team: full(team), event: e.name, when: span(e.start, e.end), where: park(pool.length ? pool[0].f : gs[0].f) },
          rows: (pool.length ? pool : gs).slice(0, 6).map(function (g, i, a) { return [DOW[ymd(g.d).getDay()].slice(0, 3) + ' ' + g.t, 'vs ' + sn(g.them), park(g.f) === park(a[0].f) ? fieldOf(g.f) : g.f]; }) });
        wk.rows.push({ k: tkey(gs[0].d, gs[0].t), r: [who, e.name, (gs[0].t ? DOW[ymd(gs[0].d).getDay()].slice(0, 3) + ' ' + gs[0].t + ', ' : '') + park(gs[0].f)] });
      });
    });
    Object.keys(weeks).forEach(function (k) {
      var w = weeks[k]; if (!w.rows.length) return;
      w.rows.sort(function (a, b) { return a.k < b.k ? -1 : 1; });
      out.weekend.push({ id: 'w' + out.weekend.length, sort: w.start, label: span(w.start, w.end) + ', ' + w.rows.length + (w.rows.length === 1 ? ' team' : ' teams'),
        f: { when: span(w.start, w.end) }, rows: w.rows.slice(0, 6).map(function (x) { return x.r; }) });
    });
    Object.keys(out).forEach(function (k) {
      out[k].sort(function (a, b) { return a.sort < b.sort ? 1 : a.sort > b.sort ? -1 : (b.won ? 1 : 0) - (a.won ? 1 : 0); });
    });
    /* wins first among the finals, newest first inside that */
    out.final.sort(function (a, b) { return (b.won ? 1 : 0) - (a.won ? 1 : 0) || (a.sort < b.sort ? 1 : -1); });
    return out;
  }

  /* ---------- page ---------- */
  function chipRow(id, label, arr, on, key) {
    return '<div class="pm__grp"><span class="pm__l" id="' + id + 'L">' + label + '</span><div class="chips" role="group" aria-labelledby="' + id + 'L" id="' + id + '">' +
      arr.map(function (a) { return '<button class="chip" type="button" data-' + key + '="' + a[0] + '" aria-pressed="' + (a[0] === on) + '">' + a[1] + '</button>'; }).join('') + '</div></div>';
  }

  X.pages.posts = function (H) {
    var C = window.EmpireCards || { STYLES: {} };
    return H.pageHead('Social <span class="wm">posts</span>', 'Game day, final scores, the tournament schedule, this weekend and champions, all in Empire\'s look so Instagram matches the site.', null,
      '<div class="ph__act"><span class="tag tag--ink">Real fall games</span><span class="tag">Saves to your phone</span></div>') +
      '<section class="sec sec--tight"><div class="wrap"><div class="pm">' +
        '<div class="pm__top">' +
          chipRow('pmKinds', 'What are you posting?', KINDS.map(function (k) { return [k.k, k.name]; }), 'gameday', 'kind') +
          '<div class="pm__grp"><label class="pm__l" for="pmPick">Start from a real fall game</label><select id="pmPick"></select>' +
            '<p class="fine">Every Empire game from this fall\'s Island Fastpitch tournaments. Pick one, then change any word below.</p></div>' +
        '</div>' +
        '<div class="pm__view">' +
          '<div class="pm__stage" id="pmStage"><canvas id="pmCv" width="' + W + '" height="1350" role="img" aria-label="Preview of your post"></canvas><div class="pm__drag" id="pmDrag" hidden></div></div>' +
          '<p class="pm__hint" id="pmHint">Drag the photo to move it. Keep faces clear of the words.</p>' +
          '<div class="pm__opts">' + chipRow('pmSizes', 'Size', SIZES, 'post', 'size') +
          chipRow('pmStyles', 'Look', Object.keys(C.STYLES).map(function (k) { return [k, C.STYLES[k].name]; }), 'pin', 'style') + '</div>' +
          '<div class="pm__save"><button class="btn btn--ink" type="button" id="pmShare">Save or share ' + H.I.arrow + '</button><button class="btn" type="button" id="pmDown">Download picture</button></div>' +
          '<p class="fine" id="pmNote" aria-live="polite">Saves a PNG picture to your phone. Post 1080 by 1350, square 1080 by 1080, story 1080 by 1920.</p>' +
        '</div>' +
        '<div class="pm__ctl">' +
          '<div class="pm__grp"><span class="pm__l">The words</span><div class="form" id="pmFields"></div><div id="pmRows"></div></div>' +
          '<div class="pm__grp"><span class="pm__l" id="pmPhL">Photo</span><div class="pm__ph" role="group" aria-labelledby="pmPhL" id="pmPhotos">' +
            PHOTOS.map(function (p, i) { return '<button type="button" class="pm__pick" data-photo="' + i + '" aria-pressed="false"><img src="' + p[1] + '" alt="" loading="lazy"><span>' + p[2] + '</span></button>'; }).join('') +
            '<button type="button" class="pm__pick pm__pick--none" data-photo="none" aria-pressed="false"><span class="pm__logo"><img src="img/crest-sm.webp" alt=""></span><span>Logo only</span></button>' +
            '<label class="pm__pick pm__pick--mine"><input type="file" accept="image/*" id="pmFile" class="pm__sr"><span class="pm__plus" aria-hidden="true">+</span><span>My photo</span></label></div>' +
            '<div class="pm__zoom"><label for="pmZoom">Zoom</label><input type="range" id="pmZoom" min="100" max="260" step="1" value="100"><button class="btn btn--sm" type="button" id="pmReset">Reset</button></div>' +
            '<p class="fine">Your photo stays on your phone. Nothing is uploaded. Drag it on the preview to move it.</p></div>' +
        '</div>' +
      '</div>' +
      '<p class="note">The real site makes these from every game as the scores come in. Coaches pick one, tap Save or share, and post it.</p>' +
      '</div></section>';
  };

  /* ---------- drawing ---------- */
  var cv, x, st, crest, cache = {}, drawN = 0;
  function rr(X0, Y, w, h, r) { x.beginPath(); x.moveTo(X0 + r, Y); x.arcTo(X0 + w, Y, X0 + w, Y + h, r); x.arcTo(X0 + w, Y + h, X0, Y + h, r); x.arcTo(X0, Y + h, X0, Y, r); x.arcTo(X0, Y, X0 + w, Y, r); x.closePath(); }
  function font(w, px, fam) { x.font = w + ' ' + Math.round(px) + 'px ' + (fam || DISP); }
  function fit(t, w, max, min, maxW, fam) { var s = max; font(w, s, fam); while (x.measureText(t).width > maxW && s > min) { s -= 2; font(w, s, fam); } return s; }
  function clip(t, maxW) { if (x.measureText(t).width <= maxW) return t; while (t.length > 1 && x.measureText(t + '...').width > maxW) t = t.slice(0, -1); return t.replace(/\s+$/, '') + '...'; }
  function loadImg(src) { return new Promise(function (res) { if (!src) return res(null); if (cache[src]) return res(cache[src]); var i = new Image(); i.onload = function () { cache[src] = i; res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }

  function vals() {
    var f = st.f, o = {};
    Object.keys(LABEL).forEach(function (k) { o[k] = String(f[k] || '').trim(); });
    o.rows = (st.rows || []).filter(function (r) { return r.some(function (c) { return String(c || '').trim(); }); }).slice(0, 6);
    return o;
  }

  function draw() {
    var S = (window.EmpireCards.STYLES || {})[st.style] || window.EmpireCards.STYLES.pin, size = SIZES.filter(function (s) { return s[0] === st.size; })[0], Hh = size[2];
    var K = KINDS.filter(function (k) { return k.k === st.kind; })[0], v = vals(), story = st.size === 'story', sq = st.size === 'square';
    if (cv.height !== Hh) cv.height = Hh;
    x.setTransform(1, 0, 0, 1, 0, 0); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    var g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, S.bg[0]); g.addColorStop(1, S.bg[1]); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
    if (S.stripe) { x.fillStyle = S.stripe; for (var sx = 30; sx < W; sx += 38) x.fillRect(sx, 0, 3, Hh); }
    x.strokeStyle = S.border; x.lineWidth = 10; x.strokeRect(17, 17, W - 34, Hh - 34);

    var P = 56, top = story ? 150 : 52, bot = story ? 180 : 44, foot = 58, inner = W - P * 2;
    var won = st.kind === 'final' && +v.us > +v.b;
    var head = st.kind === 'champs' ? (v.title || 'CHAMPIONS').toUpperCase() : st.kind === 'final' && won ? 'WIN' : K.head;
    /* how tall each piece is */
    var headH = sq ? 124 : 144, teamPx = st.kind === 'weekend' ? 0 : (sq ? 66 : 78);
    var teamH = st.kind === 'weekend' ? 44 : teamPx + 16 + 40 + ((st.kind === 'gameday' || st.kind === 'tsched') && v.where ? 36 : 0);
    var n = v.rows.length, rowH = sq ? 84 : 96, body = 0;
    if (K.rows) body = n ? n * rowH : 0;
    if (st.kind === 'final') body = (sq ? 104 : 124) * 2 + 14 + (v.line ? 50 : 0);
    if (st.kind === 'champs') body = v.line ? 52 : 0;
    var gaps = 26 + 22 + (body ? 26 : 0) + 30;
    var room = Hh - top - bot - foot - headH - teamH - body - gaps;
    if (K.rows && room < 230 && n) { rowH = Math.max(64, rowH - Math.ceil((230 - room) / n)); body = n * rowH; room = Hh - top - bot - foot - headH - teamH - body - gaps; }
    var y = top;
    var photo = st.img && room >= 300;
    st.win = null;
    if (photo) {
      var ph = room, px = P, pw = inner;
      x.save(); rr(px, y, pw, ph, 22); x.clip();
      x.fillStyle = '#d9d4c6'; x.fillRect(px, y, pw, ph);
      var im = st.img, iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, s = Math.max(pw / iw, ph / ih) * st.z, dw = iw * s, dh = ih * s;
      x.imageSmoothingQuality = 'high';
      x.drawImage(im, px - (dw - pw) * st.fx, y - (dh - ph) * st.fy, dw, dh);
      st.cov = { dw: dw, dh: dh, w: pw, h: ph };
      var skH = Math.round(pw * 0.085); x.save(); x.translate(px, y + ph - skH + 1); x.scale(pw / 1200, skH / 70); x.fillStyle = S.sky; x.fill(new Path2D(window.EmpireCards.SKY)); x.restore();
      x.restore();
      rr(px, y, pw, ph, 22); x.strokeStyle = S.border; x.lineWidth = 5; x.stroke();
      st.win = { x: px, y: y, w: pw, h: ph };
      y += ph + 26;
    } else {
      var cr = Math.max(room, 0);
      if (crest && cr > 120) { var w2 = Math.min(inner * 0.86, (cr - 20) * crest.width / crest.height), h2 = w2 * crest.height / crest.width; x.drawImage(crest, (W - w2) / 2, y + (cr - h2) / 2, w2, h2); }
      y += cr + 26;
    }

    /* the big word on a gold slab */
    rr(P, y, inner, headH, 18); x.fillStyle = S.accent; x.fill();
    x.fillStyle = S.on; x.textBaseline = 'middle';
    /* with a photo the crest sits on the right end of this slab and rises into the bottom of the photo, away from faces */
    var cw = photo && crest ? (story ? 360 : sq ? 270 : 330) : 0;
    var hp = fit(head, '900', sq ? 92 : 108, 36, inner - 64 - (cw ? cw + 10 : 0));
    x.fillText(head, P + 32, y + headH / 2 + hp * 0.04);
    if (cw) { var chh = cw * crest.height / crest.width; x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 18; x.drawImage(crest, P + inner - cw - 14, y - Math.round(chh * 0.34), cw, chh); x.restore(); }
    x.textBaseline = 'alphabetic';
    y += headH + 22;

    /* team and the line under it */
    if (st.kind === 'weekend') {
      var wk = (v.when || '').toUpperCase(); x.fillStyle = S.text; fit(wk, '700', 36, 20, inner); x.fillText(clip(wk, inner), P, y + 34);
      y += teamH;
    } else {
      var team = (v.team || 'Empire').toUpperCase();
      x.fillStyle = S.text; var tp = fit(team, '900', teamPx, 34, inner); x.fillText(team, P - 2, y + tp * 0.86);
      y += teamPx + 16;
      var sub = [v.event, v.when].filter(Boolean).join('   •   ');
      x.fillStyle = S.accent === INK ? INK : S.accent; fit(sub.toUpperCase(), '700', 30, 16, inner, BODY); x.fillText(clip(sub.toUpperCase(), inner), P, y + 30);
      y += 40;
      if ((st.kind === 'gameday' || st.kind === 'tsched') && v.where) { x.fillStyle = S.dim; fit(v.where, '600', 27, 16, inner, BODY); x.fillText(clip(v.where, inner), P, y + 28); y += 36; }
    }
    if (body) y += 26;

    /* the body */
    if (K.rows) {
      var bw = st.kind === 'weekend' ? 300 : 236;
      v.rows.forEach(function (r, i) {
        var ry = y + i * rowH, rh = rowH - 12;
        rr(P, ry, inner, rh, 14); x.fillStyle = S.tile; x.fill(); x.strokeStyle = S.tileLine; x.lineWidth = 2.5; x.stroke();
        rr(P, ry, bw, rh, 14); x.fillStyle = S.accent; x.fill();
        x.fillStyle = S.on; x.textAlign = 'center'; x.textBaseline = 'middle';
        var c0 = String(r[0] || '').toUpperCase(); fit(c0, '900', Math.min(34, rh * 0.42), 16, bw - 28); x.fillText(clip(c0, bw - 20), P + bw / 2, ry + rh / 2 + 1);
        x.textAlign = 'left';
        var tx = P + bw + 24, tw = inner - bw - 44, two = r[2] && rh >= 70;
        x.fillStyle = S.text; var c1 = String(r[1] || '').toUpperCase(); fit(c1, '900', Math.min(32, rh * 0.36), 16, tw); x.fillText(clip(c1, tw), tx, ry + (two ? rh * 0.36 : rh / 2));
        if (two) { x.fillStyle = S.dim; fit(String(r[2]), '600', Math.min(24, rh * 0.28), 14, tw, BODY); x.fillText(clip(String(r[2]), tw), tx, ry + rh * 0.72); }
        x.textBaseline = 'alphabetic';
      });
      y += body;
    } else if (st.kind === 'final') {
      var sh = sq ? 104 : 124, nm = [[v.team || 'Empire', v.us], [v.them || 'Opponent', v.b]], a = +v.us, b = +v.b;
      nm.forEach(function (s, i) {
        var ry = y + i * (sh + 14), lead = i === 0 ? a > b : b > a;
        rr(P, ry, inner, sh, 16); x.fillStyle = lead ? S.accent : S.tile; x.fill(); if (!lead) { x.strokeStyle = S.tileLine; x.lineWidth = 2.5; x.stroke(); }
        x.textBaseline = 'middle'; x.fillStyle = lead ? S.on : S.text;
        var t = String(s[0]).toUpperCase(); fit(t, '900', sq ? 38 : 44, 18, inner - 230); x.fillText(clip(t, inner - 210), P + 30, ry + sh / 2 + 2);
        x.textAlign = 'right'; font('900', sq ? 78 : 92); x.fillText(String(s[1] || ''), P + inner - 30, ry + sh / 2 + 4); x.textAlign = 'left';
        x.textBaseline = 'alphabetic';
      });
      y += sh * 2 + 14;
      if (v.line) { x.fillStyle = S.dim; fit(v.line.toUpperCase(), '700', 28, 16, inner, BODY); x.fillText(clip(v.line.toUpperCase(), inner), P, y + 42); }
    } else if (st.kind === 'champs' && v.line) {
      x.fillStyle = S.text; fit(v.line, '600', 32, 18, inner, BODY); x.fillText(clip(v.line, inner), P, y + 36);
    }

    /* footer: club name left, web address right */
    var fy = Hh - bot - 14;
    font('900', 30); x.fillStyle = S.text; x.fillText('EMPIRE', P, fy);
    var ew = x.measureText('EMPIRE').width; font('700', 30); x.fillStyle = S.dim; x.fillText('SOFTBALL', P + ew + 12, fy);
    x.textAlign = 'right'; font('700', 24, BODY); x.fillStyle = S.dim; x.fillText(SITE, W - P, fy); x.textAlign = 'left';

    /* drag layer sits only over the photo, so a phone can still scroll past the preview */
    var dl = document.getElementById('pmDrag');
    if (st.win) { dl.hidden = false; dl.style.left = (st.win.x / W * 100) + '%'; dl.style.top = (st.win.y / Hh * 100) + '%'; dl.style.width = (st.win.w / W * 100) + '%'; dl.style.height = (st.win.h / Hh * 100) + '%'; }
    else dl.hidden = true;
    document.getElementById('pmHint').textContent = st.win ? 'Drag the photo to move it. Keep faces clear of the words.' : st.img ? 'Too many lines for a photo at this size. Try Post or Story, or remove a line.' : 'Logo only. Pick a photo below to add one.';
  }

  var queued = false;
  function redraw() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; try { draw(); } catch (e) { } }); }

  /* ---------- controls ---------- */
  X.init.posts = function (H) {
    var $ = function (id) { return document.getElementById(id); }, esc = H.esc, data = build(), pref = {};
    try { pref = H.sget(PREF) || {}; } catch (e) { pref = {}; }
    cv = $('pmCv'); if (!cv || !window.EmpireCards) return; x = cv.getContext('2d');
    st = { kind: 'gameday', style: window.EmpireCards.STYLES[pref.style] ? pref.style : 'pin', size: SIZES.some(function (s) { return s[0] === pref.size; }) ? pref.size : 'post', f: {}, rows: [], img: null, photo: 0, z: 1, fx: 0.5, fy: 0.3 };
    var q = H.qs, qk = q.get('k'), qe = q.get('e');
    if (KINDS.some(function (k) { return k.k === qk; })) st.kind = qk;

    function kind() { return KINDS.filter(function (k) { return k.k === st.kind; })[0]; }
    function press(id, attr, val) { [].forEach.call($(id).querySelectorAll('[data-' + attr + ']'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-' + attr) === String(val))); }); }
    function savePref() { try { H.sset(PREF, { style: st.style, size: st.size }); } catch (e) { } }

    function fieldsHtml() {
      var K = kind();
      return K.f.map(function (k) {
        var lab = k === 'when' && (st.kind === 'tsched' || st.kind === 'weekend') ? 'Dates' : k === 'title' ? 'Big word (Champions, League champions)' : LABEL[k];
        var num = k === 'us' || k === 'b';
        return '<div class="fld' + (num ? ' fld--num' : '') + '"><label for="pmF_' + k + '">' + lab + '</label><input id="pmF_' + k + '" data-k="' + k + '" type="text"' + (num ? ' inputmode="numeric"' : '') + ' maxlength="' + MAX[k] + '" autocomplete="off" placeholder="' + esc(HOLD[k]) + '" value="' + esc(st.f[k] || '') + '"></div>';
      }).join('');
    }
    function rowsHtml() {
      var K = kind(); if (!K.rows) return '';
      return '<div class="pm__rows"><p class="pm__rh"><span>' + K.rows.cols.join('</span><span>') + '</span></p>' +
        st.rows.map(function (r, i) {
          return '<div class="pm__row">' + K.rows.cols.map(function (c, j) { return '<input type="text" aria-label="' + esc(c) + ', line ' + (i + 1) + '" data-r="' + i + '" data-c="' + j + '" maxlength="44" autocomplete="off" value="' + esc(r[j] || '') + '">'; }).join('') +
            '<button type="button" class="pm__x" data-del="' + i + '" aria-label="Remove line ' + (i + 1) + '">&times;</button></div>';
        }).join('') +
        (st.rows.length < K.rows.n ? '<button type="button" class="btn btn--sm" id="pmAdd">' + K.rows.add + '</button>' : '') + '</div>';
    }
    function form() { $('pmFields').innerHTML = fieldsHtml(); $('pmRows').innerHTML = rowsHtml(); }

    function setPhoto(i) {
      st.photo = i; st.z = 1; st.fx = 0.5; st.fy = PHOTOS[i] ? PHOTOS[i][3] : 0.3; $('pmZoom').value = 100;
      press('pmPhotos', 'photo', i);
      if (i === 'none') { st.img = null; redraw(); return; }
      if (i === 'mine') { redraw(); return; }
      var n = ++drawN;
      loadImg(PHOTOS[i][0]).then(function (im) { if (n !== drawN) return; st.img = im; redraw(); });
    }
    function teamPhoto(team) { var k = String(team || '').toLowerCase(); return TEAMPHOTO[k] != null ? TEAMPHOTO[k] : null; }

    function pickList() {
      var list = data[st.kind] || [];
      $('pmPick').innerHTML = list.map(function (o) { return '<option value="' + o.id + '">' + esc(o.label) + '</option>'; }).join('') +
        (st.kind === 'champs' ? '<option value="league">League title, type it in</option>' : '') + '<option value="">Type it all in myself</option>';
    }
    function apply(id, keepPhoto) {
      var list = data[st.kind] || [], o = list.filter(function (v) { return v.id === id; })[0];
      if (id === 'league') { st.f = { title: 'LEAGUE CHAMPIONS', team: 'Empire White 16u Elite', event: '', when: '', line: '' }; st.rows = []; }
      else if (!o) { st.f = {}; st.rows = kind().rows ? [['', '', '']] : []; }
      else { st.f = JSON.parse(JSON.stringify(o.f)); st.rows = o.rows ? JSON.parse(JSON.stringify(o.rows)) : []; }
      $('pmPick').value = o ? o.id : id || '';
      form();
      var tp = o && teamPhoto(o.team);
      if (!keepPhoto && st.photo !== 'mine') setPhoto(tp != null ? tp : st.kind === 'champs' ? 1 : 0); else redraw();
    }
    function setKind(k, keepPhoto) {
      st.kind = k; press('pmKinds', 'kind', k); pickList();
      var list = data[k] || [], first = list[0] ? list[0].id : (k === 'champs' ? 'league' : '');
      if (qe) { var hit = list.filter(function (o) { return o.id && o.label.indexOf(qe) === 0; })[0]; if (hit) first = hit.id; }
      apply(first, keepPhoto);
    }

    /* tournament page link: posts.html?e=Event name opens that tournament's schedule, or its champions post if Empire won */
    if (qe && !qk) {
      var ev = (window.EMPIRE_FALL && window.EMPIRE_FALL.events || []).filter(function (e) { return e.id === qe || e.name === qe; })[0];
      if (ev) { qe = ev.name; st.kind = data.champs.some(function (o) { return o.label.indexOf(ev.name) === 0; }) ? 'champs' : 'tsched'; }
    } else if (qe) {
      var ev2 = (window.EMPIRE_FALL && window.EMPIRE_FALL.events || []).filter(function (e) { return e.id === qe; })[0]; if (ev2) qe = ev2.name;
    }

    press('pmSizes', 'size', st.size); press('pmStyles', 'style', st.style);
    loadImg('img/crest.webp').then(function (im) { crest = im; redraw(); });
    var fontsReady = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('900 80px "Unbounded"'), document.fonts.load('700 30px "Unbounded"'), document.fonts.load('700 26px "Instrument Sans"'), document.fonts.load('600 26px "Instrument Sans"')]).catch(function () { }) : Promise.resolve();
    fontsReady.then(redraw);
    setKind(st.kind);

    $('pmKinds').addEventListener('click', function (e) { var b = e.target.closest('[data-kind]'); if (b) setKind(b.getAttribute('data-kind')); });
    $('pmSizes').addEventListener('click', function (e) { var b = e.target.closest('[data-size]'); if (!b) return; st.size = b.getAttribute('data-size'); press('pmSizes', 'size', st.size); savePref(); redraw(); });
    $('pmStyles').addEventListener('click', function (e) { var b = e.target.closest('[data-style]'); if (!b) return; st.style = b.getAttribute('data-style'); press('pmStyles', 'style', st.style); savePref(); redraw(); });
    $('pmPick').addEventListener('change', function () { apply(this.value); });
    $('pmFields').addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (k) { st.f[k] = e.target.value; redraw(); } });
    $('pmRows').addEventListener('input', function (e) { var r = e.target.getAttribute('data-r'); if (r == null) return; st.rows[+r][+e.target.getAttribute('data-c')] = e.target.value; redraw(); });
    $('pmRows').addEventListener('click', function (e) {
      var d = e.target.closest('[data-del]');
      if (d) { st.rows.splice(+d.getAttribute('data-del'), 1); $('pmRows').innerHTML = rowsHtml(); redraw(); return; }
      if (e.target.closest('#pmAdd')) { st.rows.push(['', '', '']); $('pmRows').innerHTML = rowsHtml(); var ins = $('pmRows').querySelectorAll('.pm__row'); var last = ins[ins.length - 1]; if (last) last.querySelector('input').focus(); redraw(); }
    });
    $('pmPhotos').addEventListener('click', function (e) { var b = e.target.closest('button[data-photo]'); if (!b) return; var p = b.getAttribute('data-photo'); setPhoto(p === 'none' ? 'none' : +p); });
    $('pmFile').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var url = URL.createObjectURL(f), im = new Image();
      im.onload = function () { drawN++; st.img = im; st.photo = 'mine'; st.z = 1; st.fx = 0.5; st.fy = 0.3; $('pmZoom').value = 100; press('pmPhotos', 'photo', 'mine'); redraw(); };
      im.onerror = function () { $('pmNote').textContent = 'That picture would not open. Try a JPG or PNG.'; };
      im.src = url;
    });
    $('pmZoom').addEventListener('input', function () { st.z = +this.value / 100; redraw(); });
    $('pmReset').addEventListener('click', function () { st.z = 1; st.fx = 0.5; st.fy = PHOTOS[st.photo] ? PHOTOS[st.photo][3] : 0.3; $('pmZoom').value = 100; redraw(); });

    /* drag the photo */
    var drag = null, dl = $('pmDrag');
    dl.addEventListener('pointerdown', function (e) { if (!st.cov) return; drag = { x: e.clientX, y: e.clientY, fx: st.fx, fy: st.fy, k: W / cv.getBoundingClientRect().width }; try { dl.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
    dl.addEventListener('pointermove', function (e) {
      if (!drag || !st.cov) return;
      var ex = st.cov.dw - st.cov.w, ey = st.cov.dh - st.cov.h;
      st.fx = ex > 1 ? Math.max(0, Math.min(1, drag.fx - (e.clientX - drag.x) * drag.k / ex)) : 0.5;
      st.fy = ey > 1 ? Math.max(0, Math.min(1, drag.fy - (e.clientY - drag.y) * drag.k / ey)) : 0.5;
      redraw();
    });
    ['pointerup', 'pointercancel'].forEach(function (t) { dl.addEventListener(t, function () { drag = null; }); });

    /* save */
    function out(downloadOnly, btn) {
      var name = 'empire-' + st.kind + '-' + (String(st.f.team || st.f.when || 'post').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'post') + '.png';
      var label = btn.textContent; btn.disabled = true; btn.textContent = 'Saving';
      try { draw(); } catch (e) { }
      window.EmpireCards.share(cv, name, kind().name + ', Empire Softball', downloadOnly).then(function (r) {
        $('pmNote').textContent = r === 'shared' ? 'Shared. Pick Instagram, Save Image or Messages from the list.' : r === 'cancelled' ? 'Nothing saved.' : 'Saved ' + name + '. Find it in your downloads or photos.';
      }, function () { $('pmNote').textContent = 'That did not save. Try Download picture.'; }).then(function () { btn.disabled = false; btn.textContent = label; });
    }
    $('pmShare').addEventListener('click', function () { out(false, this); });
    $('pmDown').addEventListener('click', function () { out(true, this); });
    if (!(navigator.share && navigator.canShare)) $('pmShare').hidden = true;
  };
})();
