/* American Freedom sample, round 7: Post Studio. Makes the graphics the club posts every week
   (game day, committed, MVP, new coach, event flyer, player card) in the club's colors, right in the browser.
   Nothing is uploaded: photos stay on the device, the finished picture downloads or opens the phone's share sheet. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var NAVY = '#0d283e', NAVY2 = '#173a59', RED = '#c4333e', SKY = '#9cc8f0', WHITE = '#ffffff';
  var DISP = '"Roboto Slab", Georgia, serif', BODY = '"Instrument Sans", system-ui, sans-serif';
  var DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'], MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

  /* ---------- drawing helpers ---------- */
  var cache = {};
  function load(src) { if (!src) return Promise.resolve(null); if (cache[src]) return cache[src]; cache[src] = new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = src; }); return cache[src]; }
  function fonts() { if (!document.fonts || !document.fonts.load) return Promise.resolve(); return Promise.all(['900 80px "Roboto Slab"', '700 40px "Roboto Slab"', '700 30px "Instrument Sans"', '600 30px "Instrument Sans"'].map(function (f) { return document.fonts.load(f); })).catch(function () { }); }
  function cover(x, img, X0, Y0, W, H, fy) {
    var r = Math.max(W / img.width, H / img.height), w = img.width * r, h = img.height * r;
    x.save(); x.beginPath(); x.rect(X0, Y0, W, H); x.clip(); x.drawImage(img, X0 + (W - w) / 2, Y0 + (H - h) * (fy == null ? 0.3 : fy), w, h); x.restore();
  }
  function rr(x, X0, Y0, w, h, r) { x.beginPath(); x.moveTo(X0 + r, Y0); x.arcTo(X0 + w, Y0, X0 + w, Y0 + h, r); x.arcTo(X0 + w, Y0 + h, X0, Y0 + h, r); x.arcTo(X0, Y0 + h, X0, Y0, r); x.arcTo(X0, Y0, X0 + w, Y0, r); x.closePath(); }
  function fit(x, t, wt, max, maxW, fam, min) { var s = max; x.font = wt + ' ' + s + 'px ' + (fam || DISP); while (x.measureText(t).width > maxW && s > (min || 20)) { s -= 2; x.font = wt + ' ' + s + 'px ' + (fam || DISP); } return s; }
  function text(x, t, X0, Y0, wt, size, maxW, color, fam, align) { x.textAlign = align || 'left'; x.textBaseline = 'alphabetic'; fit(x, t, wt, size, maxW, fam); x.fillStyle = color; x.fillText(t, X0, Y0); }
  function wrap(x, t, X0, Y0, maxW, lh, maxLines) { var w = String(t || '').split(/\s+/), line = '', n = 0; for (var i = 0; i < w.length; i++) { var test = line ? line + ' ' + w[i] : w[i]; if (x.measureText(test).width > maxW && line) { x.fillText(line, X0, Y0 + n * lh); n++; line = w[i]; if (n >= maxLines) return n; } else line = test; } if (line) { x.fillText(line, X0, Y0 + n * lh); n++; } return n; }
  function fade(x, Y0, Y1, W) { var g = x.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, 'rgba(13,40,62,0)'); g.addColorStop(1, NAVY); x.fillStyle = g; x.fillRect(0, Y0, W, Y1 - Y0 + 2); }
  function stripes(x, Y0, W) { x.fillStyle = RED; x.fillRect(0, Y0, W, 12); x.fillStyle = WHITE; x.fillRect(0, Y0 + 12, W, 12); x.fillStyle = RED; x.fillRect(0, Y0 + 24, W, 12); }
  function logo(x, img, X0, Y0, s) { rr(x, X0, Y0, s, s * 1.12, s * 0.16); x.fillStyle = WHITE; x.fill(); if (img) { var p = s * 0.1, w = s - 2 * p, h = w * img.height / img.width; x.drawImage(img, X0 + p, Y0 + (s * 1.12 - h) / 2, w, h); } }
  function pill(x, t, X0, Y0, size, bg, fg, padX) { x.font = '700 ' + size + 'px ' + BODY; var w = x.measureText(t).width + (padX || 24) * 2, h = size * 1.9; rr(x, X0, Y0, w, h, h / 2); x.fillStyle = bg; x.fill(); x.fillStyle = fg; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(t, X0 + (padX || 24), Y0 + h / 2 + 1); x.textBaseline = 'alphabetic'; return w; }
  function footer(x, W, H, line) { stripes(x, H - 64, W); x.fillStyle = NAVY; x.fillRect(0, H - 28, W, 28); x.font = '700 22px ' + BODY; x.fillStyle = WHITE; x.textAlign = 'center'; x.fillText(line || 'AMERICAN FREEDOM SOFTBALL', W / 2, H - 80); x.textAlign = 'left'; }
  function rows(v) { return String(v || '').split('\n').map(function (l) { return l.split('|').map(function (c) { return c.trim(); }); }).filter(function (r) { return r[0]; }); }
  function prettyDate(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); if (!m) return String(d || '').toUpperCase(); var dt = new Date(+m[1], +m[2] - 1, +m[3]); return DAYS[dt.getDay()] + ', ' + MONTHS[dt.getMonth()] + ' ' + dt.getDate(); }

  /* ---------- templates ---------- */
  var T = {};
  T.gameday = { name: 'Game day', size: [1080, 1350], draw: function (x, v, im) {
    var W = 1080, H = 1350; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    if (im.photo) { cover(x, im.photo, 0, 0, W, 760, 0.25); fade(x, 330, 760, W); }
    logo(x, im.logo, 54, 50, 112);
    if (v.team) { x.font = '700 30px ' + BODY; var tw = Math.min(x.measureText(v.team.toUpperCase()).width + 48, W - 260); pill(x, v.team.toUpperCase(), W - 54 - tw, 70, 30, RED, WHITE); }
    text(x, 'GAME DAY', 60, 690, '900', 190, W - 120, WHITE);
    var pw = pill(x, prettyDate(v.date), 60, 724, 30, RED, WHITE);
    text(x, (v.event || '').toUpperCase(), 60, 860, '900', 56, W - 120, WHITE);
    text(x, v.place || '', 60, 908, '600', 32, W - 120, SKY, BODY);
    rows(v.games).slice(0, 4).forEach(function (r, i) {
      var y = 950 + i * 76; rr(x, 60, y, W - 120, 64, 14); x.fillStyle = NAVY2; x.fill();
      rr(x, 60, y, 220, 64, 14); x.fillStyle = RED; x.fill();
      text(x, (r[0] || '').toUpperCase(), 170, y + 43, '700', 30, 196, WHITE, BODY, 'center');
      text(x, (/^(pool|bracket|game|semi|final|champ)/i.test(r[1] || '') ? '' : 'vs ') + (r[1] || 'TBA'), 304, y + 43, '700', 32, r[2] ? 520 : 690, WHITE, BODY);
      if (r[2]) text(x, r[2].toUpperCase(), W - 84, y + 42, '700', 24, 180, SKY, BODY, 'right');
    });
    footer(x, W, H, v.foot || 'FOLLOW ALONG / AMERICAN FREEDOM SOFTBALL');
  } };
  T.commit = { name: 'Committed', size: [1080, 1350], draw: function (x, v, im) {
    var W = 1080, H = 1350; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    if (im.photo) { cover(x, im.photo, 0, 0, W, 880, 0.2); fade(x, 440, 880, W); }
    logo(x, im.logo, 54, 50, 112);
    text(x, 'COMMITTED', W / 2, 900, '900', 176, W - 100, WHITE, DISP, 'center');
    x.fillStyle = RED; x.fillRect(W / 2 - 170, 928, 340, 12);
    text(x, (v.name || 'Player name').toUpperCase(), W / 2, 1026, '900', 76, W - 120, WHITE, DISP, 'center');
    text(x, v.college || 'College', W / 2, 1100, '700', 54, W - 120, SKY, DISP, 'center');
    text(x, v.details || '', W / 2, 1160, '600', 32, W - 120, WHITE, BODY, 'center');
    footer(x, W, H, 'CONGRATULATIONS FROM AMERICAN FREEDOM');
  } };
  T.mvp = { name: 'MVP / spotlight', size: [1080, 1350], draw: function (x, v, im) {
    var W = 1080, H = 1350; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    if (im.photo) { cover(x, im.photo, 0, 0, W, 800, 0.25); fade(x, 380, 800, W); }
    logo(x, im.logo, 54, 50, 112);
    if (v.number) { x.font = '900 220px ' + DISP; x.textAlign = 'right'; x.lineWidth = 6; x.strokeStyle = WHITE; x.globalAlpha = 0.9; x.strokeText(v.number, W - 50, 250); x.globalAlpha = 1; x.textAlign = 'left'; }
    pill(x, (v.title || 'Tournament MVP').toUpperCase(), 60, 640, 34, RED, WHITE, 28);
    text(x, (v.name || 'Player name').toUpperCase(), 60, 820, '900', 104, W - 120, WHITE);
    text(x, v.team || '', 60, 876, '600', 34, W - 120, SKY, BODY);
    var st = rows(v.stats).slice(0, 4), n = Math.max(st.length, 1), gap = 18, tw = (W - 120 - gap * (n - 1)) / n;
    st.forEach(function (r, i) {
      var X0 = 60 + i * (tw + gap), y = 930; rr(x, X0, y, tw, 190, 22); x.fillStyle = NAVY2; x.fill(); x.lineWidth = 3; x.strokeStyle = SKY; x.stroke();
      text(x, r[0] || '', X0 + tw / 2, y + 112, '900', 84, tw - 30, WHITE, DISP, 'center');
      text(x, (r[1] || '').toUpperCase(), X0 + tw / 2, y + 160, '700', 26, tw - 30, SKY, BODY, 'center');
    });
    footer(x, W, H);
  } };
  T.coach = { name: 'New coach', size: [1080, 1350], draw: function (x, v, im) {
    var W = 1080, H = 1350; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    x.save(); x.translate(W / 2, 470); x.rotate(-0.12); x.fillStyle = RED; x.fillRect(-900, -40, 1800, 300); x.restore();
    logo(x, im.logo, 54, 50, 112);
    var cx = W / 2, cy = 470, r = 270;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.closePath(); x.fillStyle = NAVY2; x.fill(); x.clip();
    if (im.photo) cover(x, im.photo, cx - r, cy - r, r * 2, r * 2, 0.2); x.restore();
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.lineWidth = 14; x.strokeStyle = WHITE; x.stroke();
    text(x, 'WELCOME', W / 2, 850, '700', 40, W - 120, SKY, BODY, 'center');
    text(x, 'NEW COACH', W / 2, 960, '900', 130, W - 100, WHITE, DISP, 'center');
    text(x, (v.name || 'Coach name').toUpperCase(), W / 2, 1060, '900', 70, W - 120, WHITE, DISP, 'center');
    x.fillStyle = RED; x.fillRect(W / 2 - 120, 1086, 240, 10);
    text(x, v.role || '', W / 2, 1150, '700', 38, W - 120, SKY, BODY, 'center');
    footer(x, W, H, 'WELCOME TO THE AMERICAN FREEDOM FAMILY');
  } };
  T.flyer = { name: 'Event flyer', size: [1080, 1350], draw: function (x, v, im) {
    var W = 1080, H = 1350; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    if (im.photo) { cover(x, im.photo, 0, 0, W, 600, 0.3); fade(x, 250, 600, W); }
    logo(x, im.logo, 54, 50, 112);
    var lines = String(v.title || 'Event').toUpperCase().split('|');
    lines.slice(0, 2).forEach(function (l, i) { text(x, l.trim(), 60, 560 + i * 120, '900', 124, W - 120, i ? RED : WHITE); });
    var y0 = 560 + Math.min(lines.length, 2) * 120 - 70;
    pill(x, prettyDate(v.date), 60, y0, 32, WHITE, NAVY);
    text(x, v.place || '', 60, y0 + 120, '700', 42, W - 120, WHITE, DISP);
    text(x, v.addr || '', 60, y0 + 166, '600', 30, W - 120, SKY, BODY);
    rows(v.rows).slice(0, 4).forEach(function (r, i) {
      var y = y0 + 196 + i * 70; rr(x, 60, y, W - 120, 58, 12); x.fillStyle = i % 2 ? NAVY2 : '#1d4466'; x.fill();
      text(x, (r[0] || '').toUpperCase(), 88, y + 39, '700', 28, 430, WHITE, BODY);
      text(x, r[1] || '', W - 88, y + 39, '700', 28, 440, SKY, BODY, 'right');
    });
    footer(x, W, H, (v.foot || 'AMERICAN FREEDOM SOFTBALL').toUpperCase());
  } };
  T.card = { name: 'Player card', size: [1000, 1400], draw: function (x, v, im) {
    var W = 1000, H = 1400; x.fillStyle = NAVY; x.fillRect(0, 0, W, H);
    rr(x, 30, 30, W - 60, H - 60, 44); x.fillStyle = WHITE; x.fill();
    rr(x, 56, 56, W - 112, 900, 30); x.save(); x.clip(); x.fillStyle = NAVY2; x.fillRect(56, 56, W - 112, 900); if (im.photo) cover(x, im.photo, 56, 56, W - 112, 900, 0.18); x.restore();
    rr(x, 56, 56, W - 112, 900, 30); x.lineWidth = 8; x.strokeStyle = NAVY; x.stroke();
    logo(x, im.logo, 84, 84, 120);
    if (v.number) { rr(x, W - 236, 84, 150, 150, 26); x.fillStyle = RED; x.fill(); text(x, v.number, W - 161, 198, '900', 96, 130, WHITE, DISP, 'center'); }
    if (im.badge) x.drawImage(im.badge, W - 250, 770, 170, 170);
    x.fillStyle = NAVY; x.fillRect(30, 980, W - 60, 150); x.fillStyle = RED; x.fillRect(30, 1130, W - 60, 14);
    text(x, (v.name || 'Player name').toUpperCase(), W / 2, 1082, '900', 84, W - 120, WHITE, DISP, 'center');
    var info = [[v.pos, 'POSITION'], [v.grad, 'CLASS'], [v.home, 'HOMETOWN']].filter(function (a) { return a[0]; }), cw = (W - 120) / Math.max(info.length, 1);
    info.forEach(function (a, i) { var cx = 60 + cw * i + cw / 2; text(x, a[0], cx, 1230, '900', 48, cw - 20, NAVY, DISP, 'center'); text(x, a[1], cx, 1272, '700', 22, cw - 20, '#4f5d6b', BODY, 'center'); });
    text(x, (v.team || 'AMERICAN FREEDOM').toUpperCase(), W / 2, 1336, '700', 26, W - 160, RED, BODY, 'center');
  } };

  /* ---------- the page ---------- */
  var FIELDS = {
    gameday: [['team', 'Team', 'team'], ['date', 'Date', 'date'], ['event', 'Tournament', 'text'], ['place', 'Field or city', 'text'], ['games', 'Games, one per line: time | opponent | field', 'area'], ['foot', 'Bottom line', 'text']],
    commit: [['player', 'Start from a player (optional)', 'player'], ['name', 'Player name', 'text'], ['college', 'College', 'text'], ['details', 'Line under the college', 'text']],
    mvp: [['player', 'Start from a player (optional)', 'player'], ['title', 'Title', 'choice', ['Tournament MVP', 'Player of the Game', 'Top Hitter', 'Pitcher of the Week', 'Defensive MVP', 'Offensive MVP']], ['name', 'Player name', 'text'], ['number', 'Jersey number', 'text'], ['team', 'Team', 'text'], ['stats', 'Numbers, one per line: number | label', 'area']],
    coach: [['name', 'Coach name', 'text'], ['role', 'Role and team', 'text']],
    flyer: [['preset', 'Start from a club event (optional)', 'event'], ['title', 'Title (use | for a second line)', 'text'], ['date', 'Date', 'date'], ['place', 'Place', 'text'], ['addr', 'Address', 'text'], ['rows', 'Times, one per line: group | time', 'area'], ['foot', 'Bottom line', 'text']],
    card: [['player', 'Start from a player (optional)', 'player'], ['name', 'Player name', 'text'], ['number', 'Number', 'text'], ['pos', 'Position', 'text'], ['grad', 'Class', 'text'], ['home', 'Hometown', 'text'], ['team', 'Team', 'text'], ['level', 'Badge', 'choice', ['None', 'National', 'Platinum', 'Premier']]]
  };
  var BADGE = { National: 'img/badge-national.webp', Platinum: 'img/badge-platinum.webp', Premier: 'img/badge-premier.webp' };
  var ACTION = ['f2634007719952933', 'f1673561539330894', 'f1673562479330800', 'f1673563192664062', 'f1673560462664335', 'f1673559425997772', 'f4996056650414683', 6299, 6308, 12764];

  X.pages.posts = function (H) {
    var esc = H.esc, t = T[H.qs.get('t')] ? H.qs.get('t') : 'gameday';
    var teamOpts = H.TEAMS.map(function (tm) { return '<option value="' + tm.id + '">' + esc(tm.name) + '</option>'; }).join('');
    var players = []; H.TEAMS.forEach(function (tm) { tm.roster.forEach(function (p) { players.push(p); }); });
    return H.pageHead('Post <span class="wm">studio</span>', 'Make the game day, committed, MVP, new coach and flyer posts the club puts out every week, in American Freedom colors, in under a minute. Nothing is uploaded; the picture saves to your phone.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="chips" role="tablist" aria-label="Template" style="margin:0 0 22px">' + Object.keys(T).map(function (k) { return '<a class="chip" href="posts.html?t=' + k + '"' + (k === t ? ' aria-current="true"' : '') + '>' + T[k].name + '</a>'; }).join('') + '</div>' +
      '<div class="stu"><div class="stu__prev"><canvas id="stuC" width="' + T[t].size[0] + '" height="' + T[t].size[1] + '" aria-label="Preview"></canvas>' +
      '<div class="stu__act"><button type="button" class="btn btn--red" id="stuSave">Save picture</button><button type="button" class="btn" id="stuShare">Share</button></div></div>' +
      '<form class="form stu__form" id="stuF" onsubmit="return false">' +
      FIELDS[t].map(function (f) {
        var id = 's_' + f[0];
        if (f[2] === 'team') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><select id="' + id + '" data-k="' + f[0] + '">' + teamOpts + '</select></div>';
        if (f[2] === 'choice') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><select id="' + id + '" data-k="' + f[0] + '">' + f[3].map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></div>';
        if (f[2] === 'player') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><input id="' + id + '" list="stuPl" placeholder="Type a name" autocomplete="off"><datalist id="stuPl">' + players.map(function (p) { return '<option value="' + esc(p.name + ' / ' + H.TBY[p.team].name) + '">'; }).join('') + '</datalist></div>';
        if (f[2] === 'event') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><select id="' + id + '"><option value="">Blank flyer</option>' + (X.NEXT || []).map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + '</option>'; }).join('') + '</select></div>';
        if (f[2] === 'area') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><textarea id="' + id + '" data-k="' + f[0] + '" rows="4"></textarea></div>';
        return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><input id="' + id + '" data-k="' + f[0] + '" type="' + (f[2] === 'date' ? 'date' : 'text') + '"></div>';
      }).join('') +
      '<div class="fld"><span class="stu__lab">Photo</span><div class="stu__pics" id="stuPics"><label class="stu__up"><input type="file" accept="image/*" id="stuUp"><span>Upload</span></label>' +
      '<button type="button" class="stu__pic" data-src="" aria-label="Team photo" id="stuTeamPic" hidden></button>' +
      ACTION.map(function (a, i) { return '<button type="button" class="stu__pic" data-src="' + H.ph(a) + '" aria-label="Club photo ' + (i + 1) + '"><img src="' + H.ph(a, 1) + '" alt=""></button>'; }).join('') + '</div><small>Upload your own, or pick one of the club\'s photos.</small></div>' +
      '</form></div><p class="note">Sample tool. In the full build, coaches find this in their team page, their team and schedule fill in by themselves, and posts can go straight to the club\'s Instagram and Facebook.</p></div></section>';
  };

  X.init.posts = function (H) {
    var t = T[H.qs.get('t')] ? H.qs.get('t') : 'gameday', tpl = T[t], c = document.getElementById('stuC'), x = c.getContext('2d');
    var photo = '', logoI = null, busy = false, again = false;
    var val = function () { var v = {}; document.querySelectorAll('#stuF [data-k]').forEach(function (el) { v[el.dataset.k] = el.tagName === 'SELECT' && el.dataset.k === 'team' ? el.options[el.selectedIndex].text : el.value; }); return v; };
    var set = function (k, v) { var el = document.querySelector('#stuF [data-k="' + k + '"]'); if (el && v != null) el.value = v; };
    function draw() {
      if (busy) { again = true; return; } busy = true;
      var v = val();
      Promise.all([fonts(), load('img/logo.webp'), load(photo), load(v.level ? BADGE[v.level] : '')]).then(function (g) {
        logoI = g[1]; x.clearRect(0, 0, c.width, c.height); tpl.draw(x, v, { logo: g[1], photo: g[2], badge: g[3] });
        busy = false; if (again) { again = false; draw(); }
      });
    }
    function pick(src) { photo = src; document.querySelectorAll('.stu__pic').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.src === src)); }); draw(); }
    function teamPic(tm) { var b = document.getElementById('stuTeamPic'); if (tm && tm.photo) { b.hidden = false; b.dataset.src = tm.photo; b.innerHTML = '<img src="' + tm.photo.replace('.webp', '-sm.webp') + '" alt="">'; } else b.hidden = true; }
    function fromPlayer(p) {
      var tm = H.TBY[p.team]; teamPic(tm);
      set('name', p.name); set('team', tm.name); set('number', p.n || ''); set('pos', p.pos || ''); set('grad', p.grad || ''); set('home', p.home || p.hs || '');
      set('college', p.commit || ''); set('details', [p.grad ? 'Class of ' + p.grad : '', p.pos || '', tm.name].filter(Boolean).join(' / '));
      set('level', tm.lvl && BADGE[tm.lvl] && { National: '18U', Platinum: '14U', Premier: '14U' }[tm.lvl] === tm.age ? tm.lvl : 'None');
      if (tm.photo) pick(tm.photo);
    }
    function fromTeam(tm) {
      teamPic(tm); var e = tm.events[0];
      set('team', tm.id); set('event', e ? e[1] : ''); set('place', e ? e[2] : '');
      set('games', '9:00 AM | Pool play game 1 | Field 1\n11:30 AM | Pool play game 2 | Field 3\n2:00 PM | Bracket play | TBA');
      set('foot', 'FOLLOW ' + tm.name.toUpperCase());
      if (tm.photo) pick(tm.photo); else pick(H.ph(ACTION[0]));
    }
    function fromEvent(id) { var e = (X.NEXT || []).filter(function (n) { return n.id === id; })[0]; if (!e) return; set('title', e.name.replace(' ', '|')); set('date', e.date); set('place', e.place); set('addr', e.addr); set('rows', e.blocks.map(function (b) { return b[0] + ' | ' + b[1]; }).join('\n')); set('foot', 'Questions? ' + (X.DAVID ? X.DAVID.name + ' ' + X.DAVID.phone : '')); pick(H.ph(e.photo)); }
    /* starting values */
    var qp = H.PBY[H.qs.get('p')], qt = H.TBY[H.qs.get('team')];
    if (t === 'gameday') { fromTeam(qt || H.TEAMS.filter(function (z) { return z.photo; })[0]); var d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); set('date', d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)); }
    else if (t === 'flyer') { var first = (X.NEXT || [])[1] || (X.NEXT || [])[0]; if (first) { document.getElementById('s_preset').value = first.id; fromEvent(first.id); } }
    else if (t === 'coach') { var cp = H.PEOPLE[H.qs.get('c')] || H.PEOPLE['sami-hood']; if (cp) { set('name', cp.name); set('role', cp.roles[0] || ((cp.teams[0] || [])[1] + ', ' + ((cp.teams[0] || [])[0] || {}).name)); pick(cp.photo || H.ph(ACTION[0])); } }
    else { var p0 = qp || H.PLAYERS.filter(function (p) { return p.commit && H.TBY[p.team].photo; })[0] || H.PLAYERS[0]; fromPlayer(p0); if (t === 'mvp') set('stats', '.583 | Average\n3 | Home runs\n9 | RBI'); if (!H.TBY[p0.team].photo) pick(H.ph(ACTION[1])); }
    if (!photo) pick(H.ph(ACTION[0]));
    /* events */
    document.getElementById('stuF').addEventListener('input', function (e) {
      if (e.target.id === 's_player') { var nm = e.target.value.split(' / ')[0], tn = e.target.value.split(' / ')[1]; var tm = H.TEAMS.filter(function (z) { return z.name === tn; })[0]; var p = tm && tm.roster.filter(function (q) { return q.name === nm; })[0]; if (p) fromPlayer(p); }
      if (e.target.id === 's_team') fromTeam(H.TBY[e.target.value]);
      if (e.target.id === 's_preset') fromEvent(e.target.value);
      draw();
    });
    document.getElementById('stuPics').addEventListener('click', function (e) { var b = e.target.closest('.stu__pic'); if (b) pick(b.dataset.src); });
    document.getElementById('stuUp').addEventListener('change', function (e) { var f = e.target.files[0]; if (f) pick(URL.createObjectURL(f)); });
    var fname = function () { var v = val(); return 'af-' + t + '-' + String(v.name || v.event || v.title || 'post').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) + '.png'; };
    var save = function (blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); };
    document.getElementById('stuSave').addEventListener('click', function () { c.toBlob(save, 'image/png'); });
    document.getElementById('stuShare').addEventListener('click', function () {
      c.toBlob(function (blob) {
        var file = new File([blob], fname(), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'American Freedom' }).catch(function () { });
        else save(blob);
      }, 'image/png');
    });
    draw();
  };
})();
