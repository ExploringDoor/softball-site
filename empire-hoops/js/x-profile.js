/* Empire Basketball sample: recruiting profile builder (page "profile").
   Edit mode is a form, View mode is a one page sheet for college coaches that prints on one letter page.
   Sample: the profile saves on this device only, in localStorage "eh_profile". */
(function () {
  var X = window.EYA_X; if (!X) return;
  var D = window.EYA;
  var KEY = 'eh_profile', PHOTO_MAX = 300 * 1024, ABOUT_MAX = 400, HONOR_MAX = 8, HONOR_LEN = 60;
  var POS = ['PG', 'SG', 'SF', 'PF', 'C'];
  var CLASSES = ['2027', '2028', '2029', '2030', '2031'];
  var STATS = [['ppg', 'PPG'], ['rpg', 'RPG'], ['apg', 'APG'], ['spg', 'SPG'], ['bpg', 'BPG'], ['tp', '3P%']];
  var FILM = [['filmBt', 'BallerTV', /(^|\.)ballertv\.com$/], ['filmYt', 'YouTube', /(^|\.)(youtube\.com|youtu\.be)$/], ['filmHudl', 'Hudl', /(^|\.)hudl\.com$/]];
  var TEXT = ['name', 'cls', 'school', 'team', 'ht', 'wt', 'ws', 'gpa', 'sat', 'act', 'ncaa', 'statsFrom', 'ppg', 'rpg', 'apg', 'spg', 'bpg', 'tp', 'filmBt', 'filmYt', 'filmHudl', 'coach', 'coachEmail', 'about'];
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  /* an obviously made up player, so a demo looks full */
  var SAMPLE = {
    name: 'Sample Player', cls: '2028', program: 'boys', pos: ['PG', 'SG'], school: 'Sample High School', team: '16U Sample',
    ht: '6\'1"', wt: '172', ws: '6\'4"', gpa: '3.7', sat: '1260', act: '', ncaa: '',
    statsFrom: '2025-26 varsity, sample numbers', ppg: '14.6', rpg: '4.2', apg: '5.8', spg: '2.1', bpg: '0.3', tp: '37',
    honors: ['All Conference second team', 'Team captain', 'Academic honor roll, 3 years'],
    filmBt: 'https://www.ballertv.com/', filmYt: 'https://www.youtube.com/', filmHudl: 'https://www.hudl.com/',
    coach: 'Coach Sample', coachEmail: 'coach@example.com',
    about: 'This is a made up player to show how the sheet looks. A pass first point guard who pushes the pace, guards the other team\'s best player, and wants to study engineering in college.'
  };
  var P = {}, timer = null, toastT = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function heights(lo, hi) { var o = []; for (var i = lo; i <= hi; i++) o.push(Math.floor(i / 12) + '\'' + (i % 12) + '"'); return o; }
  function blank() { return { program: 'boys', pos: [], honors: [], mode: 'edit' }; }
  function load() {
    var s = null, p = blank();
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (!s || typeof s !== 'object') return p;
    TEXT.forEach(function (k) { if (typeof s[k] === 'string') p[k] = s[k]; });
    if (Array.isArray(s.pos)) p.pos = s.pos.filter(function (x) { return POS.indexOf(x) >= 0; });
    if (Array.isArray(s.honors)) p.honors = s.honors.filter(function (x) { return typeof x === 'string'; }).map(function (x) { return x.slice(0, HONOR_LEN); }).slice(0, HONOR_MAX);
    if (s.program === 'girls') p.program = 'girls';
    if (typeof s.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(s.photo)) p.photo = s.photo;
    if (s.mode === 'view') p.mode = 'view';
    if (typeof s.at === 'string') p.at = s.at;
    return p;
  }
  function hasData() { return !!P.photo || P.pos.length > 0 || P.honors.length > 0 || TEXT.some(function (k) { return String(P[k] || '').trim(); }); }
  function isSample() { return String(P.name || '').trim().toLowerCase() === 'sample player'; }

  /* ---------- checks ---------- */
  function num(v, lo, hi) { return /^\d+(\.\d+)?$/.test(v) && +v >= lo && +v <= hi; }
  function normUrl(v) { v = String(v || '').trim(); if (v && !/^[a-z][a-z0-9+.\-]*:\/\//i.test(v)) v = 'https://' + v; return v; }
  function filmOk(v, re) { try { var u = new URL(normUrl(v)); return /^https?:$/.test(u.protocol) && re.test(u.hostname.toLowerCase()); } catch (e) { return false; } }
  function check(k) {
    var v = String(P[k] || '').trim(); if (!v) return '';
    if (k === 'wt') return num(v, 60, 400) ? '' : 'Pounds, like 175.';
    if (k === 'gpa') return /^\d(\.\d{1,2})?$/.test(v) && num(v, 0, 5) ? '' : 'A number like 3.6, up to 5.0.';
    if (k === 'sat') return /^\d{3,4}$/.test(v) && num(v, 400, 1600) ? '' : 'SAT scores run 400 to 1600.';
    if (k === 'act') return /^\d{1,2}$/.test(v) && num(v, 1, 36) ? '' : 'ACT scores run 1 to 36.';
    if (k === 'ncaa') return /^\d{10}$/.test(v.replace(/\s/g, '')) ? '' : 'NCAA Eligibility Center IDs are 10 digits.';
    if (k === 'coachEmail') return EMAIL.test(v) ? '' : 'Check the email address.';
    if (k === 'tp') return num(v.replace(/%$/, ''), 0, 100) ? '' : 'A percent from 0 to 100.';
    if (/^(ppg|rpg|apg|spg|bpg)$/.test(k)) return num(v, 0, 99) ? '' : 'A number like 12.5.';
    var f = FILM.filter(function (x) { return x[0] === k; })[0];
    if (f) return filmOk(v, f[2]) ? '' : 'That does not look like a ' + f[1] + ' link.';
    return '';
  }
  function good(k) { return !!String(P[k] || '').trim() && !check(k); }
  function val(k) { return good(k) ? esc(String(P[k]).trim()) : ''; }

  /* ---------- completeness ---------- */
  var NEED = [
    ['photo', 'Photo', function () { return !!P.photo; }, 'pfPhotoBtn'],
    ['name', 'Name'], ['cls', 'Grad class'], ['school', 'High school'], ['team', 'Empire team'],
    ['pos', 'Position', function () { return P.pos.length > 0; }, 'pfPos'],
    ['ht', 'Height'], ['wt', 'Weight'], ['ws', 'Wingspan'], ['gpa', 'GPA'],
    ['stats', 'Season stats', function () { return STATS.filter(function (s) { return good(s[0]); }).length >= 3; }, 'pf_ppg'],
    ['honors', 'An honor', function () { return P.honors.length > 0; }, 'pfHonor'],
    ['film', 'A film link', function () { return FILM.some(function (f) { return good(f[0]); }); }, 'pf_filmBt'],
    ['coach', 'HS coach'], ['coachEmail', 'Coach email'],
    ['about', 'About me', function () { return String(P.about || '').trim().length >= 40; }, 'pf_about']
  ];
  function missing() { return NEED.filter(function (n) { return !(n[2] ? n[2]() : good(n[0])); }); }
  function meter() {
    var m = missing(), pct = Math.round((NEED.length - m.length) / NEED.length * 100);
    $('pfPct').textContent = pct + '%'; $('pfFill').style.width = pct + '%'; $('pfMeterBar').setAttribute('aria-valuenow', pct);
    $('pfTodo').innerHTML = m.length
      ? '<p class="pf-todo__h">Still to add</p><div class="pf-todo__l">' + m.slice(0, 5).map(function (n) { return '<button type="button" class="pf-go" data-goto="' + n[0] + '">' + n[1] + '</button>'; }).join('') + (m.length > 5 ? '<span class="pf-more">and ' + (m.length - 5) + ' more</span>' : '') + '</div>'
      : '<p class="pf-todo__h">Complete</p><p class="pf-hint">Every box is filled. Flip to View sheet to print it or send the link.</p>';
    $('pfEmpty').hidden = hasData();
  }
  function goTo(key) {
    var n = NEED.filter(function (x) { return x[0] === key; })[0]; if (!n) return;
    setMode('edit');
    var el = $(n[3] || 'pf_' + n[0]); if (el && !/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)) el = el.querySelector('button');
    if (el) { scrollToEl(el); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  }
  function scrollToEl(el) { var hd = document.querySelector('.hd'), off = (hd ? hd.offsetHeight : 80) + 28; window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - off)); }

  /* ---------- saving ---------- */
  function clock() { try { return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } }
  function status(msg, bad) { var s = $('pfSaved'); s.textContent = msg; s.classList.toggle('bad', !!bad); }
  function save() {
    clearTimeout(timer); timer = null;
    P.at = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(P)); status('Saved on this device ' + clock()); }
    catch (e) { status('Could not save on this device. Try a smaller photo.', true); }
  }
  function changed() { meter(); clearTimeout(timer); timer = setTimeout(function () { save(); drawSheet(); }, 300); }
  function flush() { if (timer) { save(); drawSheet(); } }

  /* ---------- edit form ---------- */
  function f(label, key, o) {
    o = o || {};
    var id = 'pf_' + key, a = ' id="' + id + '" name="' + key + '"', tag;
    if (o.options) tag = '<select' + a + '><option value="">' + (o.ph || 'Choose one') + '</option>' + o.options.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + '</option>'; }).join('') + '</select>';
    else if (o.area) tag = '<textarea' + a + ' maxlength="' + o.max + '" rows="5"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '></textarea>';
    else tag = '<input' + a + ' type="' + (o.type || 'text') + '"' + (o.im ? ' inputmode="' + o.im + '"' : '') + ' autocomplete="' + (o.ac || 'off') + '"' + (o.max ? ' maxlength="' + o.max + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.type === 'url' || o.type === 'email' ? ' autocapitalize="off" spellcheck="false"' : '') + '>';
    return '<div class="fld"><label for="' + id + '">' + label + (o.opt ? ' <span class="pf-opt">optional</span>' : '') + '</label>' + (o.unit ? '<div class="pf-unit">' + tag + '<span>' + o.unit + '</span></div>' : tag) + (o.hint ? '<p class="pf-hint">' + o.hint + '</p>' : '') + '<p class="pf-err" id="pe_' + key + '" hidden></p></div>';
  }
  function chipField(label, id, list, attr, hint) {
    return '<div class="fld"><span class="pf-lbl" id="' + id + 'L">' + label + '</span><div class="chips chips--dark pf-chips" id="' + id + '" role="group" aria-labelledby="' + id + 'L">' + list.map(function (c) { return '<button type="button" class="chip" ' + attr + '="' + c[0] + '" aria-pressed="false">' + c[1] + '</button>'; }).join('') + '</div>' + (hint ? '<p class="pf-hint">' + hint + '</p>' : '') + '</div>';
  }
  function grp(n, title, body, sub) { return '<section class="pf-grp"><h3 class="pf-gh"><span>0' + n + '</span>' + title + '</h3>' + (sub ? '<p class="pf-hint pf-sub">' + sub + '</p>' : '') + body + '</section>'; }

  X.pages.profile = function () {
    var h = window.EYA_H, arrow = h.arrow();
    var edit =
      grp(1, 'The player',
        '<div class="pf-photo"><div class="pf-photo__pic" id="pfPic"></div><div class="pf-photo__b"><div class="row"><button type="button" class="btn btn--line btn--sm" id="pfPhotoBtn">Add a photo</button><button type="button" class="btn btn--line btn--sm" id="pfPicX" hidden>Remove</button></div>' +
        '<input type="file" id="pfFile" accept="image/*" class="pf-file" tabindex="-1" aria-hidden="true"><p class="pf-hint">A clear head and shoulders shot works best. It gets shrunk to save space.</p><p class="pf-err" id="pe_photo" role="alert" hidden></p></div></div>' +
        '<div class="pf-2">' + f('Full name', 'name', { max: 40, ac: 'name', ph: 'First and last name' }) + f('Grad class', 'cls', { options: CLASSES, ph: 'Choose a year' }) + '</div>' +
        '<div class="pf-2">' + chipField('Program', 'pfProg', [['boys', 'Boys'], ['girls', 'Girls']], 'data-prog') + chipField('Position', 'pfPos', POS.map(function (p) { return [p, p]; }), 'data-pos', 'Pick every spot you play.') + '</div>' +
        '<div class="pf-2">' + f('High school', 'school', { max: 60, ph: 'School name' }) + f('Empire team', 'team', { max: 30, ph: 'Like 17U Rivers' }) + '</div>') +
      grp(2, 'Size',
        '<div class="pf-3 pf-3--size">' + f('Height', 'ht', { options: heights(58, 86), ph: 'Choose' }) + f('Weight', 'wt', { im: 'numeric', max: 3, unit: 'lbs', ph: '175' }) + f('Wingspan', 'ws', { options: heights(58, 90), ph: 'Choose' }) + '</div>') +
      grp(3, 'In the classroom',
        '<div class="pf-2">' + f('GPA', 'gpa', { im: 'decimal', max: 4, ph: '3.6' }) + f('NCAA ID', 'ncaa', { opt: 1, im: 'numeric', max: 12, ph: '10 digits', hint: 'From the NCAA Eligibility Center.' }) + '</div>' +
        '<div class="pf-2">' + f('SAT', 'sat', { opt: 1, im: 'numeric', max: 4, ph: '1250' }) + f('ACT', 'act', { opt: 1, im: 'numeric', max: 2, ph: '27' }) + '</div>') +
      grp(4, 'This season',
        f('Stats from', 'statsFrom', { max: 40, ph: 'Like 2025-26 varsity' }) +
        '<div class="pf-3">' + STATS.map(function (s) { return f(s[1], s[0], { im: 'decimal', max: 5, ph: s[0] === 'tp' ? '35' : '0.0', unit: s[0] === 'tp' ? '%' : '' }); }).join('') + '</div>',
        'Per game averages. Leave a box empty and it stays off the sheet.') +
      grp(5, 'Honors',
        '<div class="pf-add"><div class="fld"><label for="pfHonor">Add an honor</label><input id="pfHonor" type="text" maxlength="' + HONOR_LEN + '" autocomplete="off" placeholder="Like All Conference first team"></div><button type="button" class="btn btn--sm" id="pfHonorAdd">Add</button></div>' +
        '<ul class="pf-honors" id="pfHonors"></ul><p class="pf-hint" id="pfHonorN"></p>') +
      grp(6, 'Film',
        FILM.map(function (x) { return f(x[1], x[0], { type: 'url', im: 'url', max: 300, ph: x[1] === 'YouTube' ? 'https://www.youtube.com/watch?v=...' : 'https://www.' + x[1].toLowerCase() + '.com/...' }); }).join(''),
        'Paste links to highlights or full games. Each one becomes a button on your sheet.') +
      grp(7, 'Contacts',
        '<div class="pf-2">' + f('High school coach', 'coach', { max: 50, ph: 'Coach first and last name' }) + f('Coach email', 'coachEmail', { type: 'email', im: 'email', max: 80, ph: 'coach@school.org' }) + '</div>' +
        '<p class="pf-emp" id="pfEmp"></p>') +
      grp(8, 'About me',
        f('A few lines in your own words', 'about', { area: 1, max: ABOUT_MAX, ph: 'How you play, what you want in a college, what you want to study.' }) + '<p class="pf-hint pf-count" id="pfAboutN"></p>') +
      '<div class="row pf-end"><button type="button" class="btn" data-mode="view">See my sheet ' + arrow + '</button></div>';

    return h.top('Recruiting profile', 'Your one page <em>sheet</em>', 'For high school players. Fill in your size, grades, stats and film, then flip to View for a clean sheet a college coach can read in a minute. Print it or send the link.') +
      '<section class="sec pf"><div class="wrap">' +
      '<p class="pf-note"><b>Sample:</b> your profile is saved only on this device. The real version saves to your family login.</p>' +
      '<div class="pf-bar" id="pfBar"><div class="pf-seg" role="group" aria-label="Profile mode"><button type="button" data-mode="edit" aria-pressed="true">Edit</button><button type="button" data-mode="view" aria-pressed="false">View sheet</button></div>' +
      '<div class="pf-meter"><div class="pf-meter__top"><b id="pfPct">0%</b><span>complete</span><em class="pf-saved" id="pfSaved" aria-live="polite"></em></div><div class="pf-meter__bar" id="pfMeterBar" role="progressbar" aria-label="Profile complete" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="pfFill"></i></div></div></div>' +
      '<div class="pf-edit" id="pfEdit"><aside class="pf-side"><div class="pf-todo" id="pfTodo"></div><div class="pf-tools"><button type="button" class="btn btn--sm" data-sample>Fill in a sample player</button><button type="button" class="btn btn--line btn--sm" id="pfClear">Start over</button></div><p class="pf-hint">Coaches skim. Fill the basics, add one film link, and keep About me short.</p></aside>' +
      '<form class="pf-form" id="pfForm" novalidate autocomplete="off">' + edit + '</form></div>' +
      '<div class="pf-view" id="pfView" hidden>' +
      '<div class="pf-empty" id="pfEmpty"><b>Nothing on your sheet yet</b><span>Tap Edit to start, or see a finished sheet first.</span><div class="row"><button type="button" class="btn btn--sm" data-sample>Fill in a sample player</button></div></div>' +
      '<div class="row pf-actions"><button type="button" class="btn btn--sm" id="pfPrint">Print or save PDF</button><button type="button" class="btn btn--line btn--sm" id="pfShare">Share</button><button type="button" class="btn btn--line btn--sm" data-mode="edit">Edit</button></div>' +
      '<p class="pf-toast" id="pfToast" role="status" hidden></p>' +
      '<article class="pfs" id="pfSheet" aria-label="Recruiting sheet"></article></div>' +
      '</div></section>' +
      h.band('See where Empire players went', 'Empire in college', 'college.html');
  };

  function initials() { var n = String(P.name || '').trim().split(/\s+/).filter(Boolean); return n.length ? esc((n[0].charAt(0) + (n.length > 1 ? n[n.length - 1].charAt(0) : '')).toUpperCase()) : 'EYA'; }
  function showErr(k, msg) {
    var e = $('pe_' + k), el = $('pf_' + k); if (!e) return;
    e.textContent = msg; e.hidden = !msg;
    if (el) { el.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (msg) el.setAttribute('aria-describedby', 'pe_' + k); else el.removeAttribute('aria-describedby'); }
  }
  function pressed(sel, test) { document.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-pressed', test(b) ? 'true' : 'false'); }); }
  function photo() {
    $('pfPic').innerHTML = P.photo ? '<img src="' + P.photo + '" alt="Player photo">' : '<span>' + initials() + '</span>';
    $('pfPicX').hidden = !P.photo; $('pfPhotoBtn').textContent = P.photo ? 'Change photo' : 'Add a photo';
  }
  function director() { var want = P.program === 'girls' ? 'Raiti' : 'Klein'; return D.directors.filter(function (d) { return d.name.indexOf(want) >= 0; })[0] || D.directors[0]; }
  function role(d) { return d.role.replace(/^Owner\s*\/\s*/, ''); }
  function emp() { var d = director(); $('pfEmp').innerHTML = 'Your sheet also lists <b>' + esc(d.name) + '</b>, ' + esc(role(d)) + ', as your Empire contact. It follows the Boys or Girls choice above.'; }
  function aboutCount() { $('pfAboutN').textContent = String(P.about || '').length + ' of ' + ABOUT_MAX + ' letters'; }
  function honors() {
    $('pfHonors').innerHTML = P.honors.length ? P.honors.map(function (x, i) { return '<li><span>' + esc(x) + '</span><button type="button" class="pf-x" data-honor-x="' + i + '" aria-label="Remove ' + esc(x) + '">X</button></li>'; }).join('') : '<li class="pf-none">No honors yet. Team awards, all league picks, captain, honor roll.</li>';
    var full = P.honors.length >= HONOR_MAX; $('pfHonorAdd').disabled = full; $('pfHonor').disabled = full;
    $('pfHonorN').textContent = full ? 'That is the most the sheet holds. Remove one to add another.' : '';
  }
  function addHonor() {
    var i = $('pfHonor'), v = i.value.replace(/\s+/g, ' ').trim();
    if (!v) { i.focus(); return; }
    if (P.honors.length >= HONOR_MAX) return;
    P.honors.push(v.slice(0, HONOR_LEN)); i.value = ''; honors(); changed(); if (!i.disabled) i.focus();
  }
  function fill() {
    var form = $('pfForm');
    TEXT.forEach(function (k) { var el = form.elements[k]; if (el) el.value = P[k] || ''; showErr(k, check(k)); });
    pressed('[data-pos]', function (b) { return P.pos.indexOf(b.getAttribute('data-pos')) >= 0; });
    pressed('[data-prog]', function (b) { return b.getAttribute('data-prog') === P.program; });
    showErr('photo', ''); honors(); photo(); emp(); aboutCount();
  }

  /* ---------- photo: shrink to a small JPEG data URL ---------- */
  function shrink(file, cb) {
    if (!file || !/^image\//.test(file.type || 'image/')) return cb('Pick a photo file, like a JPG or PNG.');
    var fr = new FileReader();
    fr.onerror = function () { cb('That photo did not open. Try another one.'); };
    fr.onload = function () {
      var im = new Image();
      im.onerror = function () { cb('That photo type did not open here. Try a JPG or PNG.'); };
      im.onload = function () {
        var max = 720, q = 0.85, out = '';
        for (var k = 0; k < 10; k++) {
          var s = Math.min(1, max / Math.max(im.naturalWidth || im.width, im.naturalHeight || im.height)), w = Math.max(1, Math.round((im.naturalWidth || im.width) * s)), h = Math.max(1, Math.round((im.naturalHeight || im.height) * s));
          var c = document.createElement('canvas'); c.width = w; c.height = h;
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
          out = c.toDataURL('image/jpeg', q);
          if (out.length < PHOTO_MAX) return cb(null, out);
          if (q > 0.6) q -= 0.1; else max = Math.round(max * 0.8);
        }
        cb('That photo is too big to keep on this device. Try another one.');
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  /* ---------- the sheet ---------- */
  function ct(name, what, mail) { return '<div class="pfs__ct"><b>' + name + '</b><span>' + what + '</span>' + (mail ? '<a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>' : '') + '</div>'; }
  function sheetHtml() {
    var h = window.EYA_H, d = director(), sample = isSample();
    var pos = POS.filter(function (p) { return P.pos.indexOf(p) >= 0; }).join(' / ');
    var meas = [['ht', 'Height'], ['wt', 'Weight', ' lbs'], ['ws', 'Wingspan'], ['gpa', 'GPA']].filter(function (m) { return good(m[0]); });
    var stats = STATS.filter(function (s) { return good(s[0]); });
    var acad = [['gpa', 'GPA'], ['sat', 'SAT'], ['act', 'ACT'], ['ncaa', 'NCAA ID']].filter(function (m) { return good(m[0]); });
    var film = FILM.filter(function (x) { return good(x[0]); });
    var about = String(P.about || '').trim(), team = val('team').replace(/^Empire\s+/i, '');
    var at = P.at ? new Date(P.at) : null;
    var name = String(P.name || '').trim() ? esc(String(P.name).trim()) : '<span class="pfs__ph">Your name</span>';
    var nl = String(P.name || '').trim().length, nameCls = nl > 26 ? ' pfs__name--xl' : nl > 16 ? ' pfs__name--l' : '';
    var hsCoach = good('coach') || good('coachEmail') ? ct(val('coach') || 'High school coach', 'High school coach' + (val('school') ? ', ' + val('school') : ''), good('coachEmail') ? String(P.coachEmail).trim() : '') : '';
    return '<header class="pfs__hd"><div class="pfs__pic">' + (P.photo ? '<img src="' + P.photo + '" alt="' + (String(P.name || '').trim() ? esc(P.name) : 'Player photo') + '">' : '<span class="pfs__ini">' + initials() + '</span>') + '</div>' +
      '<div class="pfs__id">' + (good('cls') || sample ? '<p class="pfs__k">' + (good('cls') ? '<span>Class of ' + val('cls') + '</span>' : '') + (sample ? '<span class="pfs__samp">Sample profile</span>' : '') + '</p>' : '') +
      '<h2 class="pfs__name' + nameCls + '">' + name + '</h2>' + (pos ? '<p class="pfs__pos">' + pos + '</p>' : '') +
      (val('school') || team ? '<p class="pfs__sch">' + (val('school') ? '<b>' + val('school') + '</b>' : '') + (team ? '<span>Empire ' + team + '</span>' : '') + '</p>' : '') + '</div>' +
      '<div class="pfs__org"><img src="img/logo.webp" alt="Empire Athletics" width="669" height="415"><span>Empire Youth Athletics<br>Huntington NY</span></div></header>' +
      (meas.length ? '<div class="pfs__meas">' + meas.map(function (m) { return '<div><b>' + val(m[0]) + (m[2] ? '<small>' + m[2] + '</small>' : '') + '</b><span>' + m[1] + '</span></div>'; }).join('') + '</div>' : '') +
      '<div class="pfs__body">' +
      (stats.length ? '<section><h3>Season stats' + (val('statsFrom') ? '<small>' + val('statsFrom') + '</small>' : '') + '</h3><div class="pfs__stats">' + stats.map(function (s) { return '<div class="pfs__stat"><b>' + val(s[0]).replace(/%$/, '') + (s[0] === 'tp' ? '<small>%</small>' : '') + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div></section>' : '') +
      (acad.length || P.honors.length ? '<div class="pfs__cols pfs__cols--ah">' +
        (acad.length ? '<section><h3>Academics</h3><dl class="pfs__dl">' + acad.map(function (m) { return '<div><dt>' + m[1] + '</dt><dd>' + val(m[0]) + '</dd></div>'; }).join('') + '</dl></section>' : '') +
        (P.honors.length ? '<section><h3>Honors</h3><ul class="pfs__list">' + P.honors.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' : '') + '</div>' : '') +
      (about ? '<section><h3>About me</h3><p class="pfs__about">' + esc(about) + '</p></section>' : '') +
      '<div class="pfs__cols">' +
      (film.length ? '<section><h3>Film</h3><div class="pfs__film">' + film.map(function (x) { var u = normUrl(P[x[0]]); return '<a class="pfs__fb" href="' + esc(u) + '" target="_blank" rel="noopener"><b>Watch on ' + x[1] + '</b><span class="pfs__url">' + esc(u.replace(/^https?:\/\/(www\.)?/i, '')) + '</span></a>'; }).join('') + '</div></section>' : '') +
      '<section><h3>Contacts</h3>' + hsCoach + ct(esc(d.name), esc(role(d)) + ', Empire', d.email) + '</section></div></div>' +
      '<footer class="pfs__ft"><span>Empire Youth Athletics, Huntington NY</span><span>' + esc(D.gym.street + ' ' + D.gym.city) + '</span>' + (at && !isNaN(at) ? '<span>Updated ' + h.MONTHS[at.getMonth()] + ' ' + at.getDate() + ', ' + at.getFullYear() + '</span>' : '') + '</footer>' +
      (sample ? '<p class="pfs__note">Sample profile: a made up player to show the layout. The school, stats, honors and links are not real.</p>' : '');
  }
  function drawSheet() { var s = $('pfSheet'); if (s) s.innerHTML = sheetHtml(); }

  /* ---------- modes, share, print ---------- */
  function setMode(m, quiet) {
    if (m !== 'view') m = 'edit';
    P.mode = m;
    $('pfEdit').hidden = m !== 'edit'; $('pfView').hidden = m !== 'view';
    pressed('.pf-seg [data-mode]', function (b) { return b.getAttribute('data-mode') === m; });
    if (m === 'view') drawSheet();
    if (quiet) return;
    if (hasData()) save();
    var bar = $('pfBar'), r = bar.getBoundingClientRect(); if (r.top < 0 || r.top > window.innerHeight * 0.6) scrollToEl(bar);
  }
  function toast(msg) { var t = $('pfToast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 9000); }
  function legacyCopy(text) {
    var t = document.createElement('textarea'), ok = false; t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.top = '-200px';
    document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) { } t.remove(); return ok;
  }
  function share() {
    var url = location.href.split('#')[0] + '#view', title = (String(P.name || '').trim() ? String(P.name).trim() + ', ' : '') + 'recruiting profile';
    var note = 'Sample: the link opens this page. On the real site it opens your saved sheet for coaches.';
    if (navigator.share) { navigator.share({ title: title, text: title + ' | Empire Basketball', url: url }).then(function () { toast(note); }, function () { }); return; }
    function done(ok) { toast(ok ? 'Link copied. ' + note : 'Copy this link: ' + url); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(legacyCopy(url)); });
    else done(legacyCopy(url));
  }
  /* buttons that wipe data ask for a second tap instead of a pop up */
  function disarm(b) { clearTimeout(b._armT); if (b.getAttribute('data-armed')) { b.textContent = b.getAttribute('data-label'); b.removeAttribute('data-armed'); } }
  function armed(b, msg) {
    if (b.getAttribute('data-armed')) { disarm(b); return true; }
    b.setAttribute('data-armed', '1'); b.setAttribute('data-label', b.textContent); b.textContent = msg;
    b._armT = setTimeout(function () { disarm(b); }, 4000);
    return false;
  }
  function useSample(b) {
    if (hasData() && !isSample() && !armed(b, 'Tap again to replace your profile')) return;
    var mode = P.mode; P = blank(); Object.keys(SAMPLE).forEach(function (k) { P[k] = Array.isArray(SAMPLE[k]) ? SAMPLE[k].slice() : SAMPLE[k]; }); P.mode = mode;
    fill(); meter(); save(); drawSheet(); status('Sample player filled in. Saved on this device ' + clock());
  }
  function clearAll(b) {
    if (!hasData()) { status('Nothing to clear yet.'); return; }
    if (!armed(b, 'Tap again to clear everything')) return;
    clearTimeout(timer); timer = null; P = blank();
    try { localStorage.removeItem(KEY); } catch (e) { }
    fill(); meter(); drawSheet(); status('Cleared. Nothing is saved on this device.');
    var n = $('pf_name'); if (n) { scrollToEl($('pfBar')); try { n.focus({ preventScroll: true }); } catch (e) { } }
  }

  /* ---------- wiring ---------- */
  X.init.push(function (page) {
    if (page !== 'profile') return;
    P = load();
    var form = $('pfForm');
    fill(); meter(); drawSheet();
    if (hasData()) status('Saved on this device');
    setMode(location.hash === '#view' ? 'view' : P.mode, true);

    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('input', function (e) {
      var t = e.target, k = t.name; if (!k || TEXT.indexOf(k) < 0) return;
      P[k] = t.value;
      if (!$('pe_' + k).hidden || t.tagName === 'SELECT') showErr(k, check(k));
      if (k === 'about') aboutCount();
      if (k === 'name') photo();
      changed();
    });
    form.addEventListener('focusout', function (e) {
      var t = e.target, k = t.name; if (!k || TEXT.indexOf(k) < 0) return;
      var v = t.tagName === 'TEXTAREA' ? t.value.replace(/\s+$/, '') : t.value.trim();
      if (/^film/.test(k) && v && !check(k)) v = normUrl(v);
      if (v !== t.value) { t.value = v; P[k] = v; changed(); }
      showErr(k, check(k));
    });
    $('pfHonor').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addHonor(); } });
    $('pfFile').addEventListener('change', function () {
      var file = this.files && this.files[0]; this.value = ''; if (!file) return;
      showErr('photo', ''); status('Shrinking the photo...');
      shrink(file, function (err, url) {
        if (err) { showErr('photo', err); status('Photo not added.', true); return; }
        P.photo = url; photo(); changed(); flush();
      });
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !document.body.contains(b)) return;
      if (b.hasAttribute('data-mode')) return setMode(b.getAttribute('data-mode'));
      if (b.hasAttribute('data-pos')) { var p = b.getAttribute('data-pos'), i = P.pos.indexOf(p); if (i >= 0) P.pos.splice(i, 1); else P.pos.push(p); b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false'); return changed(); }
      if (b.hasAttribute('data-prog')) { P.program = b.getAttribute('data-prog'); pressed('[data-prog]', function (x) { return x === b; }); emp(); return changed(); }
      if (b.hasAttribute('data-goto')) return goTo(b.getAttribute('data-goto'));
      if (b.hasAttribute('data-honor-x')) { P.honors.splice(+b.getAttribute('data-honor-x'), 1); honors(); changed(); $('pfHonor').focus(); return; }
      if (b.hasAttribute('data-sample')) return useSample(b);
      if (b.id === 'pfHonorAdd') return addHonor();
      if (b.id === 'pfClear') return clearAll(b);
      if (b.id === 'pfPhotoBtn') return $('pfFile').click();
      if (b.id === 'pfPicX') { delete P.photo; photo(); changed(); return; }
      if (b.id === 'pfPrint') { flush(); drawSheet(); return window.print(); }
      if (b.id === 'pfShare') return share();
    });
    window.addEventListener('beforeprint', function () { flush(); drawSheet(); });
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
  });
})();
