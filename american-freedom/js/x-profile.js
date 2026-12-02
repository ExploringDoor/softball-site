/* American Freedom sample: family recruiting profile builder (my-profile.html) and the profile block for player pages.
   Families find their player, sign in with a sample code, and fill in photo, numbers, grades, video and contact.
   Everything saves as they type, on this device only (localStorage af_prof, keyed by player id). Nothing is uploaded. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var KEY = 'af_prof', INKEY = 'af_prof_in', DEMO_CODE = '2027';
  /* sample answers link to NCAA highlights (2026 Women's College World Series finals, game 1), never to a real player's own video */
  var SAMPLE_VID = 'https://www.youtube.com/watch?v=ZlAf_V4KSOQ';
  var POS = ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Middle infield', 'Infield', 'Left field', 'Center field', 'Right field', 'Outfield', 'Utility'];
  var HEIGHTS = []; (function () { for (var i = 54; i <= 75; i++) HEIGHTS.push(Math.floor(i / 12) + '\'' + (i % 12) + '"'); })();
  /* key, label, unit, hint, only for (P or C), short label for the stat tile */
  var MEAS = [
    ['ev', 'Exit velocity', 'mph', 'Off a tee or front toss', '', 'Exit velo'],
    ['bs', 'Bat speed', 'mph', 'From a bat sensor', '', 'Bat speed'],
    ['ps', 'Pitch speed', 'mph', 'Pitchers only', 'P', 'Pitch speed'],
    ['pop', 'Pop time', 'sec', 'Catchers only', 'C', 'Pop time'],
    ['h1', 'Home to first', 'sec', 'Contact to the bag', '', 'Home to 1st'],
    ['s60', '60 yard', 'sec', 'Timed sprint', '', '60 yard']
  ];
  var MAJORS = ['Nursing', 'Kinesiology', 'Business', 'Biology', 'Psychology', 'Exercise science', 'Education', 'Engineering', 'Communications', 'Sports management', 'Accounting', 'Pre-med'];
  var HONORS = ['Team captain', 'Academic honor roll', 'All-district team', 'Tournament all-star team', 'Scholar athlete award', 'Defensive player of the year, high school team'];
  var PLAY = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var CAM = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>';

  /* ---------- storage (one parsed copy per page load) ---------- */
  var cache = null;
  function all(H) { if (!cache) { cache = H.sget(KEY, {}); if (!cache || typeof cache !== 'object') cache = {}; } return cache; }
  function getProf(H, id) { return all(H)[id] || null; }
  function write(H) { try { localStorage.setItem(KEY, JSON.stringify(cache)); return true; } catch (e) { H.sset(KEY, cache); return false; } }
  function has(pr) { return !!pr && Object.keys(pr).some(function (k) { return k !== 'sample' && k !== 'upd' && String(pr[k] || '').trim(); }); }
  function signedIn(H, id) { return H.sget(INKEY, []).indexOf(id) > -1; }
  function setSigned(H, id, on) { var l = H.sget(INKEY, []).filter(function (x) { return x !== id; }); if (on) l.push(id); H.sset(INKEY, l); }

  /* ---------- small helpers ---------- */
  function ytId(u) {
    u = String(u || '').trim(); if (!u) return '';
    if (/^[\w-]{11}$/.test(u)) return u;
    var m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/|v\/))([\w-]{11})/i.exec(u);
    return m ? m[1] : '';
  }
  function lines(s) { return String(s || '').split(/\n+/).map(function (x) { return x.replace(/^[\s*•]+/, '').trim(); }).filter(Boolean); }
  function okEmail(v) { return /^\S+@\S+\.\S+$/.test(String(v || '').trim()); }
  function okPhone(v) { return String(v || '').replace(/\D/g, '').length >= 10; }
  function plays(pr, k) { var s = (pr.pos1 || '') + ' ' + (pr.pos2 || ''); return k === 'P' ? /Pitcher/.test(s) : /Catcher/.test(s); }
  function filled(pr, k) {
    var v = String(pr[k] || '').trim();
    if (k === 'vid') return !!ytId(v);
    if (k === 'email') return okEmail(v);
    if (k === 'phone') return okPhone(v);
    return !!v;
  }
  function checks(pr) {
    var L = [['photo', 'Photo'], ['ht', 'Height'], ['bats', 'Bats'], ['thr', 'Throws'], ['pos1', 'Main position'], ['pos2', 'Second position'], ['hs', 'High school'], ['gpa', 'GPA'], ['major', 'Intended major']];
    MEAS.forEach(function (m) { if (!m[4] || plays(pr, m[4])) L.push([m[0], m[1]]); });
    L.push(['vid', 'Highlight video'], ['honors', 'Honors'], ['about', 'About her'], ['email', 'Family email'], ['phone', 'Family phone']);
    return L.map(function (x) { return { k: x[0], label: x[1], ok: filled(pr, x[0]) }; });
  }
  function pct(pr) { var c = checks(pr || {}), n = c.filter(function (x) { return x.ok; }).length; return Math.round(n / c.length * 100); }
  function clock() { var d = new Date(), h = d.getHours(), m = d.getMinutes(); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' AM' : ' PM'); }
  function nm(p) { return p.name || ('Player #' + (p.n || '')); }
  function num(H, p) { return p.n || H.ini(nm(p)); }

  /* roster position text (P/1B, Catch, 3rd Base ...) to full position names */
  function posList(s) {
    var out = [];
    String(s || '').split(/[\/,]+/).forEach(function (raw) {
      var w = raw.trim().toLowerCase(), v = '';
      if (/^(p|rhp|lhp|pitch|pitcher)$/.test(w)) v = 'Pitcher';
      else if (/^(c|catch|catcher)$/.test(w)) v = 'Catcher';
      else if (/^(1b|1|1st|first|fb)\b|^1st base/.test(w)) v = 'First base';
      else if (/^(2b|2nd|second)\b/.test(w)) v = 'Second base';
      else if (/^(3b|3|3rd|third)\b/.test(w)) v = 'Third base';
      else if (/^(ss|shortstop)$/.test(w)) v = 'Shortstop';
      else if (/^(mi|mif|middle)/.test(w)) v = 'Middle infield';
      else if (/^(if|inf|cinf|infield)/.test(w)) v = 'Infield';
      else if (/^(lf|left)/.test(w)) v = 'Left field';
      else if (/^(cf|center)/.test(w)) v = 'Center field';
      else if (/^(rf|right)/.test(w)) v = 'Right field';
      else if (/^(of|outfield)/.test(w)) v = 'Outfield';
      else if (/^(u|ut|utl|util|utility)$/.test(w)) v = 'Utility';
      if (v && out.indexOf(v) < 0) out.push(v);
    });
    return out;
  }

  /* ---------- sample answers: same made-up numbers every time for the same player ---------- */
  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function sampleFor(H, p) {
    var t = H.TBY[p.team], age = parseInt(t.age, 10) || 16, r = rng(p.id);
    var f = age >= 18 ? 1 : age >= 16 ? 0.97 : age >= 14 ? 0.92 : age >= 12 ? 0.85 : age >= 10 ? 0.78 : 0.7;
    var pos = posList(p.pos); if (!pos.length) pos = [pick(r, ['Shortstop', 'Center field', 'Third base', 'Second base'])];
    var pos1 = pos[0], pos2 = pos[1] || pick(r, (pos1 === 'Pitcher' ? ['First base', 'Outfield', 'Utility'] : pos1 === 'Catcher' ? ['Third base', 'First base', 'Utility'] : ['Utility', 'Outfield', 'Second base', 'None']).filter(function (x) { return x !== pos1; }));
    var inches = Math.round((age >= 16 ? 63 : age >= 14 ? 61 : age >= 12 ? 58 : age >= 10 ? 54 : 49) + r() * 7);
    var br = r(), bats = br < 0.66 ? 'Right' : br < 0.92 ? 'Left' : 'Switch';
    var infield = /Catcher|Second|Third|Shortstop|Middle/.test(pos1), thr = infield ? 'Right' : (r() < 0.86 ? 'Right' : 'Left');
    var major = pick(r, MAJORS), hon = HONORS.slice().sort(function () { return r() - 0.5; }).slice(0, age >= 14 ? 3 : 2);
    var pr = {
      ht: Math.floor(inches / 12) + '\'' + (inches % 12) + '"', bats: bats, thr: thr, pos1: pos1, pos2: pos2,
      hs: p.hs || 'Demo High School', gpa: (3.3 + r() * 0.68).toFixed(2),
      test: age >= 16 ? (r() < 0.5 ? (1100 + 10 * Math.round(r() * 24)) + ' SAT' : (22 + Math.floor(r() * 10)) + ' ACT') : '',
      major: major, ev: String(Math.round((58 + r() * 12) * f)), bs: String(Math.round((55 + r() * 10) * f)), ps: '', pop: '',
      h1: (((bats === 'Right' ? 2.95 : 2.72) + r() * 0.25) / f).toFixed(2), s60: ((7.6 + r() * 0.8) / f).toFixed(2),
      vid: SAMPLE_VID, honors: hon.join('\n'),
      about: 'I am a ' + pos1.toLowerCase() + ' who loves the big moments. I put in extra work in the cage and the weight room, and I want to study ' + major.toLowerCase() + ' at a school where I can compete for a spot right away.',
      pname: 'Demo parent', email: 'family@example.com', phone: '214-555-01' + (10 + Math.floor(r() * 89)), sample: true
    };
    if (plays(pr, 'P')) pr.ps = String(Math.round((54 + r() * 10) * f));
    if (plays(pr, 'C')) pr.pop = ((1.78 + r() * 0.24) / f).toFixed(2);
    return pr;
  }

  /* ---------- photo: shrink in the browser to about 600px wide, JPEG data URL ---------- */
  function shrink(file, cb) {
    if (!file) return;
    if (file.type && !/^image\//.test(file.type)) { cb('That file is not a photo. Pick a JPG or PNG.'); return; }
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) { URL.revokeObjectURL(url); cb('Could not read that photo.'); return; }
      var s = Math.min(1, 600 / w, 1100 / h), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      var x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      var d; try { d = c.toDataURL('image/jpeg', 0.82); if (d.length > 380000) d = c.toDataURL('image/jpeg', 0.68); } catch (e) { cb('Could not read that photo.'); return; }
      cb(null, d);
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb('Could not open that photo. Try a JPG or PNG.'); };
    img.src = url;
  }

  /* ---------- the block for the player page ---------- */
  function jersey(H, p, cls) {
    return '<span class="' + cls + ' profile__none"><img src="img/logo.webp" width="300" height="348" alt=""><b>' + H.esc(num(H, p)) + '</b></span>';
  }
  function vidCard(H, pr) {
    var id = ytId(pr.vid); if (!id) return '';
    return '<a class="profile__vid" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener" aria-label="Watch the highlight video on YouTube (opens a new tab)">' +
      '<span class="profile__vidpic"><img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" loading="lazy" alt="" data-yt><span class="profile__play">' + PLAY + '</span></span>' +
      '<span class="profile__vidcap"><b>Highlight video</b><span>' + (pr.sample && pr.vid === SAMPLE_VID ? 'Sample link: NCAA highlights, not her video' : 'Watch on YouTube') + '</span><em class="profile__vidbad">We could not find that video. Check the link.</em></span></a>';
  }
  X.blocks.profilePhoto = function (H, p) { var pr = p && getProf(H, p.id); return pr && pr.photo ? pr.photo : ''; };
  X.blocks.profile = function (H, p, o) {
    if (!p) return '';
    o = o || {};
    var esc = H.esc, pr = getProf(H, p.id), t = H.TBY[p.team], link = 'my-profile.html?p=' + encodeURIComponent(p.id), her = esc(p.f || 'her');
    if (!has(pr) && o.preview) return '<div class="empty profile__wait"><h3>Her profile shows up here</h3><p>Fill in anything above, or tap Fill in sample answers, and you will see it the way college coaches do.</p></div>';
    if (!has(pr)) {
      return '<div class="profile profile--empty"' + (o.preview ? '' : ' id="profile"') + '><div class="profile__empty"><div>' +
        '<p class="kicker">Recruiting profile</p><h2 class="disp">Is this your <span class="wm">daughter?</span></h2>' +
        '<p>Build ' + her + '\'s recruiting profile: photo, measurables, grades and a highlight video, right where college coaches look.</p>' +
        '<a class="btn btn--red" href="' + link + '">Build her recruiting profile ' + H.I.arrow + '</a><p class="fine">For her family. Takes about five minutes and saves as you type.</p></div>' +
        '<div class="profile__ghost" aria-hidden="true"><div><b><i></i><small>mph</small></b><span>Exit velo</span></div><div><b><i></i></b><span>GPA</span></div><div><b><i></i><small>sec</small></b><span>60 yard</span></div><div class="profile__ghostv">' + PLAY + '<span>Highlight video</span></div></div></div></div>';
    }
    var pos = [pr.pos1, pr.pos2 !== 'None' ? pr.pos2 : ''].filter(Boolean);
    var facts = [['Height', pr.ht], ['Bats', pr.bats], ['Throws', pr.thr], ['Class', p.grad], ['High school', pr.hs], ['Intended major', pr.major]].filter(function (x) { return String(x[1] || '').trim(); });
    var tiles = MEAS.filter(function (m) { return String(pr[m[0]] || '').trim(); }).map(function (m) { return '<div class="profile__tile"><b>' + esc(pr[m[0]]) + '<small>' + m[2] + '</small></b><span>' + m[5] + '</span></div>'; }).join('');
    var hon = lines(pr.honors), vid = vidCard(H, pr), about = lines(pr.about);
    var em = okEmail(pr.email) ? String(pr.email).trim() : '', ph = okPhone(pr.phone) ? String(pr.phone).trim() : '';
    var subj = encodeURIComponent('Recruiting: ' + nm(p) + ', ' + t.name + (p.grad ? ', class of ' + p.grad : ''));
    /* the player page already shows her photo (or jersey card) at the top, so the block leaves it out there */
    var noPic = o.noPhoto != null ? o.noPhoto : H.page === 'player';
    var photo = noPic ? '' : pr.photo ? '<img class="profile__pic" src="' + pr.photo + '" alt="' + esc(nm(p)) + '">' : jersey(H, p, 'profile__pic');
    return '<div class="profile' + (noPic ? ' profile--nopic' : '') + '"' + (o.preview ? '' : ' id="profile"') + '>' +
      '<div class="blk__top"><h2>Recruiting profile</h2>' + (pr.sample ? H.sample('Sample: made-up numbers') : H.sample('Saved on this device')) + '</div>' +
      '<div class="profile__top">' + photo + '<div class="profile__id">' +
        (pos.length ? '<div class="profile__pos">' + pos.map(function (x, i) { return '<span class="tag' + (i ? '' : ' tag--ink') + '">' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
        (pr.gpa ? '<div class="profile__gpa"><b>' + esc(pr.gpa) + '</b><span>GPA' + (pr.test ? '<i>' + esc(pr.test) + '</i>' : '') + '</span></div>' : (pr.test ? '<div class="profile__gpa"><b>' + esc(pr.test) + '</b><span>Test score</span></div>' : '')) +
      '</div>' + (facts.length ? '<dl class="profile__dl">' + facts.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '</div>' +
      (tiles ? '<div class="profile__tiles">' + tiles + '</div>' : '') +
      (vid || hon.length || about.length ? '<div class="profile__more">' + vid + '<div>' +
        (hon.length ? '<h3 class="profile__h">Honors</h3><div class="profile__hon">' + hon.map(function (h) { return '<span>' + esc(h) + '</span>'; }).join('') + '</div>' : '') +
        (about.length ? '<h3 class="profile__h">About ' + her + '</h3><div class="profile__about">' + about.map(function (a) { return '<p>' + esc(a) + '</p>'; }).join('') + '</div>' : '') +
      '</div></div>' : '') +
      (em || ph ? '<div class="profile__call"><div><b>Contact her family</b><span>' + esc([pr.pname ? 'Parent: ' + String(pr.pname).trim() : '', ph, em].filter(Boolean).join(' / ')) + '</span></div><div class="profile__callb">' +
        (em ? '<a class="btn btn--red" href="mailto:' + esc(em) + '?subject=' + subj + '">Contact her family</a>' : '<a class="btn btn--red" href="tel:' + ph.replace(/\D/g, '') + '">Contact her family</a>') +
        (em && ph ? '<a class="btn btn--line" href="tel:' + ph.replace(/\D/g, '') + '">Call or text</a>' : '') + '</div></div>' :
        '<p class="profile__nocall">Her family has not added contact details yet. Use the form for college coaches to reach her coach.</p>') +
      (o.preview ? '' : '<p class="profile__edit"><a href="' + link + '">Her family? Edit this profile</a></p>') +
      '</div>';
  };

  /* ---------- builder page ---------- */
  var S = { step: 1, p: null, undo: null, undoMsg: '', note: '' };

  function stepsBar() {
    return '<ol class="profile-steps" id="pfSteps">' + [['Find her', 1], ['Sign in', 2], ['Build', 3]].map(function (s) {
      var st = s[1] < S.step ? ' class="is-done"' : s[1] === S.step ? ' aria-current="step"' : '';
      return '<li' + st + '><b>' + (s[1] < S.step ? CHECK : s[1]) + '</b><span>' + s[0] + '</span></li>';
    }).join('') + '</ol>';
  }
  function pickRow(H, p) {
    var t = H.TBY[p.team], pr = getProf(H, p.id), done = has(pr) ? pct(pr) : -1;
    return '<button type="button" class="profile-pick" data-pfpick="' + p.id + '"><span class="profile-pick__n" aria-hidden="true">' + H.esc(num(H, p)) + '</span>' +
      '<span class="profile-pick__t"><b>' + H.esc(nm(p)) + '</b><span>' + H.esc(t.name) + (p.grad ? ' / Class of ' + H.esc(p.grad) : '') + '</span></span>' +
      (done > -1 ? '<span class="tag tag--red">' + done + '%</span>' : '') + '<span class="profile-pick__go" aria-hidden="true">' + H.I.arrow + '</span></button>';
  }
  function everyone(H) { var a = []; H.TEAMS.forEach(function (t) { t.roster.forEach(function (p) { a.push(p); }); }); return a; }
  function search(H, q, team) {
    var esc = H.esc;
    if (team && H.TBY[team]) {
      var tm = H.TBY[team];
      return tm.roster.length ? '<p class="profile-count">' + esc(tm.name) + ': ' + tm.roster.length + ' players</p><div class="profile-picks">' + tm.roster.map(function (p) { return pickRow(H, p); }).join('') + '</div>' :
        '<div class="empty"><h3>No roster posted yet</h3><p>This team has not posted its roster. Try searching her name.</p></div>';
    }
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) {
      var mine = Object.keys(all(H)).filter(function (id) { return H.PBY[id] && has(all(H)[id]); });
      return (mine.length ? '<p class="profile-count">Profiles started on this device</p><div class="profile-picks">' + mine.map(function (id) { return pickRow(H, H.PBY[id]); }).join('') + '</div>' : '') +
        '<p class="profile-hint">Type at least two letters of her first or last name, or pick her team.</p>';
    }
    var words = q.split(/\s+/), hits = everyone(H).filter(function (p) {
      var t = H.TBY[p.team], hay = (nm(p) + ' ' + t.name + ' #' + (p.n || '') + ' ' + (p.grad || '')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    }).sort(function (a, b) {
      var as = (a.name.toLowerCase().indexOf(q) === 0 || (a.l || '').toLowerCase().indexOf(q) === 0) ? 0 : 1, bs = (b.name.toLowerCase().indexOf(q) === 0 || (b.l || '').toLowerCase().indexOf(q) === 0) ? 0 : 1;
      return as - bs || (a.l || '').localeCompare(b.l || '') || (a.f || '').localeCompare(b.f || '');
    });
    if (!hits.length) return '<div class="empty"><h3>No player by that name</h3><p>Check the spelling, or pick her team instead. Only players on a posted roster are listed.</p></div>';
    return '<p class="profile-count">' + (hits.length > 40 ? 'First 40 of ' + hits.length + ' players. Keep typing to narrow it down.' : hits.length + (hits.length === 1 ? ' player' : ' players')) + '</p>' +
      '<div class="profile-picks">' + hits.slice(0, 40).map(function (p) { return pickRow(H, p); }).join('') + '</div>';
  }
  function stepFind(H) {
    var esc = H.esc, ages = H.AGES.filter(function (a) { return H.TEAMS.some(function (t) { return t.age === a && t.roster.length; }); });
    var n = everyone(H).length;
    return '<div class="profile-find"><div>' +
      '<div class="profile-q"><div class="fld"><label for="pfQ">Her name</label><input id="pfQ" type="search" autocomplete="off" placeholder="First or last name" enterkeyhint="search"></div>' +
      '<div class="fld"><label for="pfT">Or pick her team</label><select id="pfT"><option value="">All ' + H.TEAMS.length + ' teams</option>' + ages.map(function (a) {
        return '<optgroup label="' + a + '">' + H.TEAMS.filter(function (t) { return t.age === a && t.roster.length; }).map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select></div></div>' +
      '<div id="pfRes" class="profile-res">' + search(H, '', '') + '</div></div>' +
      '<aside class="blk blk--ink profile-what"><p class="kicker" style="color:var(--sky)">' + n + ' players on AF rosters</p><h2>What goes on her profile</h2><ul>' +
        '<li><b>Photo</b><span>Shrunk on your phone so it loads fast.</span></li><li><b>Measurables</b><span>Exit velo, bat speed, pitch speed, pop time, speed.</span></li>' +
        '<li><b>Grades</b><span>GPA, SAT or ACT, what she wants to study.</span></li><li><b>Highlight video</b><span>Paste a YouTube link. Coaches tap to watch.</span></li>' +
        '<li><b>Honors and about her</b><span>In her own words.</span></li><li><b>How to reach you</b><span>Coaches contact her family directly.</span></li></ul>' +
        '<p class="profile-what__f">No publish button. It saves as you type.</p></aside></div>';
  }
  function who(H, p, actions) {
    var t = H.TBY[p.team], pr = getProf(H, p.id);
    return '<div class="profile-who">' + (pr && pr.photo ? '<img class="profile-who__pic" src="' + pr.photo + '" alt="">' : '<span class="profile-who__pic profile-who__n" aria-hidden="true">' + H.esc(num(H, p)) + '</span>') +
      '<div class="profile-who__t"><span>' + (S.step === 3 ? 'Her profile' : 'Signing in for') + '</span><b>' + H.esc(nm(p)) + '</b><i>' + H.esc(t.name) + (p.grad ? ' / Class of ' + H.esc(p.grad) : '') + '</i></div>' +
      '<div class="profile-who__act">' + actions + '</div></div>';
  }
  function stepSign(H, p) {
    return '<div class="profile-sign">' + who(H, p, '<button type="button" class="profile-link" data-pfstep="1">Not her?</button>') +
      '<div class="blk"><div class="blk__top"><h2>Family sign in</h2>' + H.sample('Sample sign in') + '</div>' +
      '<p>Only her family can change her profile. Enter the family code to start.</p>' +
      '<div class="profile-demo"><div><span>Demo code</span><b>' + DEMO_CODE + '</b></div><button type="button" class="btn btn--sm" id="pfUse">Use it</button></div>' +
      '<form id="pfSign" class="form" novalidate><div class="fld"><label for="pfCode">Family code</label><input id="pfCode" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></div>' +
      '<p class="profile-err" id="pfErr" role="alert"></p><div><button class="btn btn--red" type="submit">Sign in ' + H.I.arrow + '</button></div></form>' +
      '<p class="fine">In the full build each family gets its own code from the club, so no one else can change her page.</p></div></div>';
  }

  function sel(H, k, label, opts, v, first, hint) {
    v = v || '';
    return '<div class="fld"><label for="pf_' + k + '">' + label + '</label><select id="pf_' + k + '" data-k="' + k + '"><option value="">' + (first || 'Choose') + '</option>' +
      opts.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + H.esc(o) + '</option>'; }).join('') + '</select>' + (hint ? '<small>' + hint + '</small>' : '') + '</div>';
  }
  function inp(H, k, label, v, attrs, hint) {
    return '<div class="fld"><label for="pf_' + k + '">' + label + '</label><input id="pf_' + k + '" data-k="' + k + '" value="' + H.esc(v || '') + '"' + (attrs || ' type="text"') + '>' + (hint ? '<small' + (hint.id ? ' id="' + hint.id + '"' : '') + '>' + (hint.t || hint) + '</small>' : '') + '</div>';
  }
  function area(H, k, label, v, attrs, hint) {
    return '<div class="fld"><label for="pf_' + k + '">' + label + '</label><textarea id="pf_' + k + '" data-k="' + k + '"' + (attrs || '') + '>' + H.esc(v || '') + '</textarea>' + (hint ? '<small>' + hint + '</small>' : '') + '</div>';
  }
  function photoInner(H, p, pr) {
    return pr.photo ? '<img src="' + pr.photo + '" alt="Her profile photo">' : '<span class="profile-shot__none">' + CAM + '<span>Add photo</span></span>';
  }
  function vidPrev(H, pr) {
    var v = String(pr.vid || '').trim(); if (!v) return '';
    var id = ytId(v); if (!id) return '<p class="profile-err on">That does not look like a YouTube link. Copy it from the Share button on YouTube.</p>';
    return vidCard(H, pr);
  }
  function statusCard(H, p, pr) {
    return '<div class="profile-stat"><div class="profile-stat__top"><div class="profile-pct"><b id="pfPct">0%</b><span>complete</span></div>' +
      '<p class="profile-saved" id="pfSaved" role="status">' + CHECK + '<span>' + (S.note || (has(pr) ? 'Saved on this device' : 'Saves as you type')) + '</span></p></div>' +
      '<div class="profile-meter" id="pfMeter" role="progressbar" aria-label="Profile complete" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
      '<div class="profile-miss" id="pfMiss"></div>' +
      (S.undo ? '<p class="profile-undo"><span>' + S.undoMsg + '</span><button type="button" class="btn btn--sm" id="pfUndo">Undo</button></p>' : '') +
      (pr.sample ? '<p class="profile-smp">' + H.sample('Sample') + ' The sample answers are made up. Change any of them, or tap Clear.</p>' : '') +
      '<a class="btn btn--red profile-view" href="player.html?p=' + encodeURIComponent(p.id) + '">View her profile ' + H.I.arrow + '</a>' +
      '<div class="profile-tools"><button type="button" class="btn btn--sm" id="pfFill">Fill in sample answers</button><button type="button" class="btn btn--sm" id="pfClear">Clear</button></div></div>';
  }
  function stepBuild(H, p) {
    var pr = getProf(H, p.id) || {}, esc = H.esc;
    var meas = MEAS.map(function (m) {
      return '<div class="profile-m" data-only="' + m[4] + '"><label for="pf_' + m[0] + '">' + m[1] + '</label><span class="profile-m__in"><input id="pf_' + m[0] + '" data-k="' + m[0] + '" data-num inputmode="decimal" maxlength="5" autocomplete="off" value="' + esc(pr[m[0]] || '') + '" placeholder="' + { ev: '64', bs: '60', ps: '58', pop: '1.85', h1: '2.95', s60: '7.90' }[m[0]] + '"><i>' + m[2] + '</i></span><small>' + m[3] + '</small></div>';
    }).join('');
    var rosterPos = p.pos ? 'Her roster says: ' + esc(p.pos) : '';
    return '<div class="profile-wrap"><div class="profile-b">' +
      who(H, p, '<button type="button" class="profile-link" data-pfstep="1">Not her?</button><button type="button" class="profile-link" id="pfOut">Sign out</button>') +
      '<aside class="profile-side">' + statusCard(H, p, pr) + '</aside>' +
      '<form class="profile-form" id="pfForm" novalidate autocomplete="off">' +
      '<div class="blk profile-sec" id="pfs-photo"><h2 class="profile-h"><span>01</span>Her photo</h2><div class="profile-photo">' +
        '<label class="profile-shot" for="pfFile" id="pfShot">' + photoInner(H, p, pr) + '</label><div class="profile-photo__t">' +
        '<p>A clear, recent photo in uniform. Head and shoulders works best.</p><input type="file" id="pfFile" class="profile-file" accept="image/*">' +
        '<label class="btn btn--sm btn--ink profile-up" for="pfFile">' + (pr.photo ? 'Change photo' : 'Choose a photo') + '</label>' +
        '<button type="button" class="btn btn--sm" id="pfPhotoX"' + (pr.photo ? '' : ' hidden') + '>Remove</button>' +
        '<p class="profile-msg" id="pfPhotoMsg" role="status"></p></div></div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>02</span>The basics</h2><div class="form">' +
        sel(H, 'ht', 'Height', HEIGHTS, pr.ht) +
        '<div class="profile-2">' + sel(H, 'bats', 'Bats', ['Right', 'Left', 'Switch'], pr.bats) + sel(H, 'thr', 'Throws', ['Right', 'Left'], pr.thr) + '</div>' +
        '<div class="two">' + sel(H, 'pos1', 'Main position', POS, pr.pos1, 'Choose', rosterPos) + sel(H, 'pos2', 'Second position', POS.concat(['None']), pr.pos2) + '</div>' +
        inp(H, 'hs', 'High school', pr.hs, ' type="text" autocomplete="off"' + (p.hs ? ' placeholder="' + esc(p.hs) + '"' : '')) + '</div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>03</span>Grades</h2><div class="form">' +
        '<div class="profile-2">' + inp(H, 'gpa', 'GPA', pr.gpa, ' type="text" inputmode="decimal" maxlength="5" placeholder="3.85"') + inp(H, 'test', 'SAT or ACT <em>optional</em>', pr.test, ' type="text" maxlength="12" placeholder="1250 SAT"') + '</div>' +
        inp(H, 'major', 'Intended major', pr.major, ' type="text" maxlength="60" placeholder="Nursing, business, undecided"') + '</div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>04</span>Measurables</h2><p class="profile-lead">Her most recent numbers from a showcase, a lesson or a team test day. Leave out what she does not have yet.</p><div class="profile-ms" id="pfMs">' + meas + '</div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>05</span>Highlight video</h2><div class="form">' +
        inp(H, 'vid', 'YouTube link', pr.vid, ' type="url" inputmode="url" autocapitalize="off" spellcheck="false" placeholder="youtube.com/watch?v=..."', 'Paste the link from the Share button on YouTube. Coaches tap the picture to watch it there.') +
        '<div id="pfVid">' + vidPrev(H, pr) + '</div></div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>06</span>Honors and about her</h2><div class="form">' +
        area(H, 'honors', 'Honors', pr.honors, ' rows="4" placeholder="All-district team\nAcademic honor roll"', 'One per line.') +
        area(H, 'about', 'About her', pr.about, ' rows="5" maxlength="500" placeholder="A few lines in her own words: how she plays, what she works on, what she wants in a college."', '<span id="pfAboutN">' + String(pr.about || '').length + '</span> of 500 letters') + '</div></div>' +
      '<div class="blk profile-sec"><h2 class="profile-h"><span>07</span>How coaches reach her family</h2><div class="form">' +
        inp(H, 'pname', 'Parent name <em>optional</em>', pr.pname, ' type="text" autocomplete="name"') +
        '<div class="two">' + inp(H, 'email', 'Email', pr.email, ' type="email" inputmode="email" autocomplete="email"') + inp(H, 'phone', 'Phone', pr.phone, ' type="tel" autocomplete="tel"') + '</div>' +
        '<p class="fine">College coaches see these on her profile and tap to email or call you.</p></div></div>' +
      '</form></div>' +
      '<section class="profile-prev"><div class="profile-prev__h"><h2 class="disp">How college coaches <span class="wm">see it</span></h2><p>This is the block on her player page. It changes as you type.</p></div><div id="pfPrev">' + prevHtml(H, p) + '</div></section>' +
      '<div class="profile-dock"><div class="profile-dock__t"><b id="pfPct2">0%</b><span id="pfSaved2">' + (has(pr) ? 'Saved' : 'Saves as you type') + '</span></div><a class="btn btn--sm btn--red" href="player.html?p=' + encodeURIComponent(p.id) + '">View her profile</a></div>' +
      '</div>';
  }
  function prevHtml(H, p) {
    var b = X.blocks.profile(H, p, { preview: true, noPhoto: false });
    return has(getProf(H, p.id)) ? '<div class="blk blk--wide">' + b + '</div>' : b;
  }
  function stageHtml(H) {
    if (S.step === 3 && S.p) return stepBuild(H, S.p);
    if (S.step === 2 && S.p) return stepSign(H, S.p);
    return stepFind(H);
  }

  X.pages.profile = function (H) {
    var p = H.PBY[H.qs.get('p')] || null;
    S.p = p; S.step = p ? (signedIn(H, p.id) ? 3 : 2) : 1;
    return H.pageHead('Recruiting <span class="wm">profile</span>', 'For families: build your daughter\'s recruiting profile in a few minutes. Photo, numbers, grades and a highlight video, on her American Freedom player page where college coaches look.', null,
      '<div class="ph__act">' + H.sample('Sample: saves on this device only') + '</div>') +
      '<section class="sec sec--tight profile-page"><div class="wrap"><div id="pfStepsWrap">' + stepsBar() + '</div><div id="pfStage">' + stageHtml(H) + '</div></div></section>';
  };

  X.init.profile = function (H) {
    var stage = document.getElementById('pfStage'), stepsWrap = document.getElementById('pfStepsWrap');
    if (!stage) return;
    var prevT = null, io = null;

    function url() { try { history.replaceState(null, '', 'my-profile.html' + (S.p ? '?p=' + encodeURIComponent(S.p.id) : '')); } catch (e) { } }
    function go(step, keepScroll) {
      S.step = step; if (step === 1) S.p = null;
      if (step !== 3) { S.undo = null; S.note = ''; }
      stepsWrap.innerHTML = stepsBar(); stage.innerHTML = stageHtml(H); url(); after();
      if (!keepScroll) { var r = stepsWrap.getBoundingClientRect(); if (r.top < 0 || r.top > window.innerHeight * 0.6) stepsWrap.scrollIntoView({ block: 'start' }); }
      if (step === 1) { var q = document.getElementById('pfQ'); if (q && window.matchMedia('(min-width: 920px)').matches) q.focus(); }
    }
    function cur() { return S.p ? getProf(H, S.p.id) || {} : {}; }
    function save(pr, msg) {
      all(H);
      pr.upd = Date.now();
      if (has(pr)) cache[S.p.id] = pr; else delete cache[S.p.id];
      var ok = write(H);
      S.note = ok ? (msg || 'Saved ' + clock()) : 'Could not save on this device. Storage may be full: try a smaller photo.';
      var sv = document.getElementById('pfSaved'), sv2 = document.getElementById('pfSaved2');
      if (sv) { sv.classList.toggle('is-bad', !ok); sv.querySelector('span').textContent = S.note; }
      if (sv2) sv2.textContent = ok ? 'Saved' : 'Not saved';
      return ok;
    }
    function meter() {
      var pr = cur(), c = checks(pr), n = pct(pr), miss = c.filter(function (x) { return !x.ok; });
      var a = document.getElementById('pfPct'), b = document.getElementById('pfPct2'), m = document.getElementById('pfMeter'), l = document.getElementById('pfMiss');
      if (a) a.textContent = n + '%'; if (b) b.textContent = n + '%';
      if (m) { m.setAttribute('aria-valuenow', n); m.querySelector('i').style.width = n + '%'; m.classList.toggle('is-full', n === 100); }
      if (l) l.innerHTML = miss.length ? '<span class="profile-miss__lab">Still missing</span>' + miss.slice(0, 6).map(function (x) { return '<button type="button" class="profile-chip" data-pfjump="' + x.k + '">' + x.label + '</button>'; }).join('') + (miss.length > 6 ? '<span class="profile-miss__more">and ' + (miss.length - 6) + ' more</span>' : '') :
        '<p class="profile-done">' + CHECK + 'Complete. College coaches see her whole profile.</p>';
      /* only show pitch speed / pop time as counted when she plays there */
      document.querySelectorAll('.profile-m[data-only]').forEach(function (el) { var k = el.dataset.only; el.classList.toggle('is-off', !!k && !plays(pr, k)); });
    }
    function preview(now) {
      clearTimeout(prevT);
      var run = function () { var el = document.getElementById('pfPrev'); if (el && S.p) { el.innerHTML = prevHtml(H, S.p); ytCheck(el); } };
      if (now) run(); else prevT = setTimeout(run, 250);
    }
    function ytCheck(root) {
      /* YouTube sends a small grey 120px picture when a video id does not exist */
      (root || document).querySelectorAll('img[data-yt]').forEach(function (im) {
        var bad = function () { var a = im.closest('.profile__vid'); if (a) a.classList.add('is-missing'); };
        if (im.complete && im.naturalWidth && im.naturalWidth <= 120) bad();
        im.addEventListener('load', function () { if (im.naturalWidth <= 120) bad(); });
        im.addEventListener('error', bad);
      });
    }
    function readForm() {
      var pr = cur(), f = document.getElementById('pfForm'), out = {};
      Object.keys(pr).forEach(function (k) { out[k] = pr[k]; });
      if (f) f.querySelectorAll('[data-k]').forEach(function (el) { out[el.dataset.k] = el.value; });
      return out;
    }
    function dockWatch() {
      /* the phone bar only shows once the status card has scrolled away, so the two never sit on top of each other */
      if (io) { io.disconnect(); io = null; }
      var card = stage.querySelector('.profile-stat'), dock = stage.querySelector('.profile-dock');
      if (!card || !dock || !('IntersectionObserver' in window)) return;
      io = new IntersectionObserver(function (en) { dock.classList.toggle('is-away', en[0].isIntersecting); });
      io.observe(card);
    }
    function after() {
      if (S.step === 3) { meter(); ytCheck(stage); dockWatch(); }
      if (S.step === 1) {
        var q = document.getElementById('pfQ'), t = document.getElementById('pfT'), res = document.getElementById('pfRes');
        var run = function () { res.innerHTML = search(H, q.value, t.value); };
        q.addEventListener('input', function () { if (t.value && q.value.trim()) t.value = ''; run(); });
        t.addEventListener('change', function () { if (t.value) q.value = ''; run(); });
      }
    }

    stage.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-pfpick]'))) { S.p = H.PBY[b.dataset.pfpick]; S.undo = null; S.note = ''; if (!S.p) return; go(signedIn(H, S.p.id) ? 3 : 2); return; }
      if ((b = e.target.closest('[data-pfstep]'))) { go(+b.dataset.pfstep); return; }
      if (e.target.closest('#pfUse')) { var c = document.getElementById('pfCode'); c.value = DEMO_CODE; document.getElementById('pfErr').classList.remove('on'); c.classList.remove('bad'); return; }
      if (e.target.closest('#pfOut')) { setSigned(H, S.p.id, false); go(2); return; }
      if (e.target.closest('#pfFill')) {
        var before = cur(), s = sampleFor(H, S.p); if (before.photo) s.photo = before.photo;
        S.undo = has(before) ? JSON.parse(JSON.stringify(before)) : {}; S.undoMsg = 'Sample answers filled in.';
        S.p && save(s); go(3, true); return;
      }
      if (e.target.closest('#pfClear')) {
        var was = cur(); if (!has(was)) return;
        S.undo = JSON.parse(JSON.stringify(was)); S.undoMsg = 'Profile cleared.';
        save({}, 'Cleared ' + clock()); go(3, true); return;
      }
      if (e.target.closest('#pfUndo')) { var u = S.undo; S.undo = null; save(u || {}, 'Put back ' + clock()); go(3, true); return; }
      if (e.target.closest('#pfPhotoX')) { var pr = readForm(); delete pr.photo; save(pr); refreshPhoto(); meter(); preview(true); return; }
      if ((b = e.target.closest('[data-pfjump]'))) {
        var k = b.dataset.pfjump, el = k === 'photo' ? document.getElementById('pfs-photo') : document.getElementById('pf_' + k);
        if (!el) return;
        el.scrollIntoView({ block: 'center' });
        if (k !== 'photo') { try { el.focus({ preventScroll: true }); } catch (x) { el.focus(); } }
        return;
      }
    });
    stage.addEventListener('submit', function (e) {
      if (e.target.id === 'pfSign') {
        e.preventDefault();
        var c = document.getElementById('pfCode'), err = document.getElementById('pfErr'), v = c.value.trim();
        if (v === DEMO_CODE) { setSigned(H, S.p.id, true); go(3); return; }
        err.textContent = v ? 'That code does not match. For this sample, use ' + DEMO_CODE + '.' : 'Enter the family code. For this sample, use ' + DEMO_CODE + '.';
        err.classList.add('on'); c.classList.add('bad'); c.focus();
      } else if (e.target.id === 'pfForm') e.preventDefault();
    });
    function onEdit(e) {
      var el = e.target; if (!el.dataset || !el.dataset.k || S.step !== 3) return;
      if (el.hasAttribute('data-num')) { var v = el.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'); if (v !== el.value) el.value = v; }
      if (el.dataset.k === 'about') { var n = document.getElementById('pfAboutN'); if (n) n.textContent = el.value.length; }
      var pr = readForm();
      if (el.dataset.k === 'vid') { var vb = document.getElementById('pfVid'); if (vb) { vb.innerHTML = vidPrev(H, pr); ytCheck(vb); } }
      save(pr); meter(); preview();
    }
    stage.addEventListener('input', onEdit);
    stage.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') onEdit(e); });
    function refreshPhoto() {
      var pr = cur(), shot = document.getElementById('pfShot'), x = document.getElementById('pfPhotoX'), up = stage.querySelector('.profile-up'), w = stage.querySelector('.profile-who__pic');
      if (shot) shot.innerHTML = photoInner(H, S.p, pr);
      if (x) x.hidden = !pr.photo;
      if (up) up.textContent = pr.photo ? 'Change photo' : 'Choose a photo';
      if (w) w.outerHTML = pr.photo ? '<img class="profile-who__pic" src="' + pr.photo + '" alt="">' : '<span class="profile-who__pic profile-who__n" aria-hidden="true">' + H.esc(num(H, S.p)) + '</span>';
    }
    stage.addEventListener('change', function (e) {
      if (e.target.id !== 'pfFile') return;
      var file = e.target.files && e.target.files[0], msg = document.getElementById('pfPhotoMsg');
      if (!file) return;
      msg.className = 'profile-msg'; msg.textContent = 'Shrinking her photo...';
      shrink(file, function (err, data) {
        e.target.value = '';
        if (err) { msg.className = 'profile-msg is-bad'; msg.textContent = err; return; }
        var pr = readForm(); pr.photo = data;
        var ok = save(pr);
        if (!ok) { msg.className = 'profile-msg is-bad'; msg.textContent = 'That photo is too big to keep on this device. Try a smaller one.'; delete pr.photo; save(pr); return; }
        msg.textContent = 'Photo saved, ' + Math.round(data.length * 0.75 / 1024) + ' KB.';
        refreshPhoto(); meter(); preview(true);
      });
    });
    after();
  };
})();
