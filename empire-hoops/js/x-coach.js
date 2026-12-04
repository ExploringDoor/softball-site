/* Empire Basketball sample: Coach Desk (coach.html, page id "coach").
   Demo sign in (code 2018, remembered for the visit), then five sections: Inbox, Post a title, Post news,
   Announcement bar, Tryout night. Everything saves in this browser only (localStorage):
   eh_inbox, eh_titles, eh_news, eh_banner, eh_evals. js/x-local.js puts titles, news and the bar on the other pages. */
(function () {
  var X = window.EYA_X; if (!X) return;
  var D = window.EYA;
  function H() { return window.EYA_H; }

  var CODE = '2018', SIGN = 'eh_coach', TABK = 'eh_coach_tab';
  var KEYS = ['eh_inbox', 'eh_titles', 'eh_news', 'eh_banner', 'eh_evals', 'eh_regs', 'eh_reg_draft', 'eh_profile', 'eh_sat', 'eh_sat_pl', 'eh_games', 'eh_myteam'];
  var TABS = [['inbox', 'Inbox'], ['title', 'Post a title'], ['news', 'Post news'], ['bar', 'Announcement bar'], ['tryout', 'Tryout night']];
  var SK = [['sh', 'Shooting'], ['bh', 'Ball handling'], ['df', 'Defense'], ['iq', 'Basketball IQ'], ['ef', 'Effort', 1], ['co', 'Coachability', 1]];
  var FLAGS = [['make', 'Make the team'], ['maybe', 'Maybe'], ['not', 'Not this time']];
  var KIND = { contact: 'Contact message', 'spring-tryout': 'Spring tryout list', training: 'Training questionnaire', 'camp-list': 'Camp list', 'coach-request': 'College coach film request', register: 'Registration', registration: 'Registration', book: 'Training request', booking: 'Training request', 'training-request': 'Training request', faq: 'Parent question', profile: 'Recruiting profile', shootathon: 'Shoot-a-Thon' };
  var SHORT = { contact: 'Contact', 'spring-tryout': 'Spring list', training: 'Training form', 'camp-list': 'Camp list', 'coach-request': 'Film request', register: 'Registration', registration: 'Registration', book: 'Training request', booking: 'Training request', 'training-request': 'Training request', faq: 'Question', profile: 'Profile' };
  var FIELD = { email: 'Email', phone: 'Phone', grade: 'Grade', program: 'Program', topic: 'Interested in', level: 'Level', camp: 'Camp', college: 'College', player: 'Player', season: 'Season', team: 'Team', date: 'Date', time: 'Time', coach: 'Coach', parent: 'Parent', size: 'Size', school: 'School', age: 'Age', gender: 'Program', position: 'Position', 'class': 'Class', gpa: 'GPA', height: 'Height' };
  var BODY = ['message', 'focus', 'need', 'notes', 'note', 'question', 'comments', 'details'];
  var IMG = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/, ISO = /^\d{4}-\d{2}-\d{2}$/;
  var PAGES = ['tryouts.html', 'register.html', 'events.html', 'camps.html', 'clinics.html', 'training.html', 'news.html', 'titles.html', 'foundation.html', 'contact.html'];
  var st = { tab: 'inbox', kind: 'all', grade: 'all', flag: 'all', sort: 'num', view: 'cards', lastGrade: '', photo: { title: null, news: null } };
  var noteTimer = null;

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function read(k, fb) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? fb : v; } catch (e) { return fb; } }
  function list(k) { var v = read(k, []); return Array.isArray(v) ? v : []; }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { } }
  function $(id) { return document.getElementById(id); }
  function iso(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function niceDate(s) { return ISO.test(s || '') ? H().fmt(s) : ''; }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function clean(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 200); }
  function human(k) { k = String(k).replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase(); return k.charAt(0).toUpperCase() + k.slice(1); }
  function kindLabel(k) { k = String(k || 'message'); return KIND[k] || human(k); }
  function gradeLabel(g) { return !g ? 'Grade not set' : /^(Kindergarten|High school)$/.test(g) ? g : g + ' grade'; }
  function note() { return '<p class="cd-note"><b>Sample.</b> This desk saves on this device only. The real desk uses coach logins and a database.</p>'; }
  function chips(name, items, on, label) {
    return '<div class="chips chips--dark cd-chips" data-chips="' + name + '" role="group" aria-label="' + esc(label || name) + '">' + items.map(function (c) { return '<button class="chip" type="button" data-v="' + esc(c[0]) + '" aria-pressed="' + (String(c[0]) === String(on)) + '">' + esc(c[1]) + '</button>'; }).join('') + '</div>';
  }
  function pressed(name) { var b = document.querySelector('[data-chips="' + name + '"] [aria-pressed="true"]'); return b ? b.getAttribute('data-v') : ''; }
  function msg(id, text, html) { var el = $(id); if (!el) return; if (!text) { el.hidden = true; el.innerHTML = ''; return; } el.hidden = false; if (html) el.innerHTML = text; else el.textContent = text; }
  function csvCell(v) { v = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
  function download(name, rows) {
    var text = rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  /* two tap delete: the first tap asks, the second one does it */
  function armed(b) {
    if (b.getAttribute('data-armed') === '1') return true;
    var old = b.textContent; b.setAttribute('data-armed', '1'); b.textContent = b.getAttribute('data-arm'); b.classList.add('cd-armed');
    setTimeout(function () { if (b.isConnected && b.getAttribute('data-armed') === '1') { b.removeAttribute('data-armed'); b.textContent = old; b.classList.remove('cd-armed'); } }, 4000);
    return false;
  }
  function shrink(file, cb) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight, s = Math.min(1, 1200 / Math.max(w, h)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.82));
    };
    im.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    im.src = url;
  }

  /* ---------- page ---------- */
  X.pages.coach = function () {
    var h = H();
    return h.top('Staff tools', 'Coach <em>desk</em>', 'Messages from the site, new titles and news, the announcement bar and the tryout night sheet. Built for a phone in the gym.') +
      '<section class="sec cd-sec"><div class="wrap"><div id="cd" class="cd"></div></div></section>';
  };

  function signin() {
    return '<div class="cd-sign"><div class="card">' + H().tag('Coaches only') + '<h2 class="cd-h">Sign in</h2>' +
      '<form data-cd="signin" novalidate><div class="fld cd-code"><label for="cd_code">Coach code</label><input id="cd_code" name="code" type="text" inputmode="numeric" autocomplete="off" maxlength="12" required></div>' +
      '<p class="cd-bad" id="cd_serr" role="alert" hidden></p><div class="row"><button class="btn" type="submit">Open the desk ' + H().arrow() + '</button></div></form>' +
      '<p class="cd-hint">Demo code: <b>2018</b></p><p class="form__note">Sample: the real desk gives every coach their own login.</p></div></div>';
  }
  function desk() {
    return '<div class="cd-top"><p class="cd-who">' + H().tag('Signed in') + '<span>Demo coach</span></p><button class="btn btn--line btn--sm" type="button" data-act="signout">Sign out</button></div>' +
      '<div class="cd-tabs" role="tablist" aria-label="Coach desk sections" id="cd_tabs"></div>' +
      '<div class="fld cd-pick"><label for="cd_tab">Section</label><select id="cd_tab"></select></div>' +
      '<div class="cd-panel" id="cd_panel" role="tabpanel" aria-labelledby="cdt_' + st.tab + '"></div>' +
      '<div class="cd-clear"><div><b>Demo data</b><p class="mute">Everything on this desk lives in this browser only. Clearing removes the inbox, posted titles and news, the announcement bar and tryout sheets saved here.</p></div>' +
      '<div class="row" id="cd_clr1"><button class="btn btn--line btn--sm" type="button" data-act="clear-ask">Clear my demo data</button></div>' +
      '<div class="cd-confirm" id="cd_clr2" hidden><p>Clear all demo data on this device? This cannot be undone.</p><div class="row"><button class="btn btn--sm" type="button" data-act="clear-yes">Yes, clear it</button><button class="btn btn--line btn--sm" type="button" data-act="clear-no">Keep it</button></div></div>' +
      '<p class="cd-ok" id="cd_clrok" role="status" hidden></p></div>';
  }
  function badge(k) {
    if (k === 'inbox') { var n = list('eh_inbox').filter(function (m) { return m && !m.handled; }).length; return n ? String(n) : ''; }
    if (k === 'title') return list('eh_titles').length || '';
    if (k === 'news') return list('eh_news').length || '';
    if (k === 'bar') { var b = read('eh_banner', null); return b && b.on && b.text ? 'On' : ''; }
    if (k === 'tryout') return evals().length || '';
    return '';
  }
  function tabs() {
    var t = $('cd_tabs'), s = $('cd_tab'); if (!t) return;
    t.innerHTML = TABS.map(function (x) { var b = badge(x[0]); return '<button class="cd-tab" type="button" role="tab" id="cdt_' + x[0] + '" aria-controls="cd_panel" aria-selected="' + (x[0] === st.tab) + '" data-tab="' + x[0] + '">' + x[1] + (b !== '' ? '<i>' + esc(b) + '</i>' : '') + '</button>'; }).join('');
    s.innerHTML = TABS.map(function (x) { var b = badge(x[0]); return '<option value="' + x[0] + '"' + (x[0] === st.tab ? ' selected' : '') + '>' + x[1] + (b !== '' ? ' (' + esc(b) + ')' : '') + '</option>'; }).join('');
  }
  function panel() {
    var el = $('cd_panel'); if (!el) return;
    el.setAttribute('aria-labelledby', 'cdt_' + st.tab);
    el.innerHTML = st.tab === 'title' ? panelTitle() : st.tab === 'news' ? panelNews() : st.tab === 'bar' ? panelBar() : st.tab === 'tryout' ? panelTry() : panelInbox();
    if (st.tab === 'title') { titlePrev(); drawPosts('title'); }
    if (st.tab === 'news') { newsPrev(); drawPosts('news'); }
    if (st.tab === 'bar') barPrev();
    if (st.tab === 'tryout') drawPls();
  }
  function draw() {
    var root = $('cd'); if (!root) return;
    if (sget(SIGN) !== '1') { root.innerHTML = signin(); return; }
    var t = sget(TABK); if (TABS.some(function (x) { return x[0] === t; })) st.tab = t;
    root.innerHTML = desk(); tabs(); panel();
  }
  function go(tab) { st.tab = tab; st.photo = { title: null, news: null }; sset(TABK, tab); tabs(); panel(); }

  /* ================= 1. Inbox ================= */
  function val(v) { if (v == null) return ''; if (Array.isArray(v)) v = v.join(', '); else if (typeof v === 'object') v = JSON.stringify(v); v = String(v).trim(); if (/^data:/.test(v)) return 'File attached'; return v.length > 600 ? v.slice(0, 600) + '...' : v; }
  function skipKey(k) { return /^(kind|at|handled|sample|first|last|name|_.*)$/.test(k) || BODY.indexOf(k) >= 0 || /pass|card|cvc|ssn|token/i.test(k); }
  function nameOf(m) { var n = [m.first, m.last].filter(Boolean).join(' ') || m.name || m.parent || ''; return clean(n, 80) || 'No name given'; }
  function ago(at) {
    var t = Date.parse(at); if (isNaN(t)) return '';
    var s = Math.max(0, (Date.now() - t) / 1000), x;
    if (s < 60) return 'Just now';
    if (s < 3600) return Math.floor(s / 60) + ' min ago';
    if (s < 86400) { x = Math.floor(s / 3600); return x + (x === 1 ? ' hour ago' : ' hours ago'); }
    x = Math.floor(s / 86400); if (x < 7) return x === 1 ? 'Yesterday' : x + ' days ago';
    var d = new Date(t); return H().MONTHS[d.getMonth()] + ' ' + d.getDate() + (d.getFullYear() !== new Date().getFullYear() ? ', ' + d.getFullYear() : '');
  }
  function msgCard(m, i) {
    var kv = Object.keys(m).filter(function (k) { return !skipKey(k) && val(m[k]) !== ''; }).map(function (k) {
      var v = val(m[k]), inner = esc(v);
      if (/email/i.test(k) && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)) inner = '<a href="mailto:' + esc(v) + '">' + esc(v) + '</a>';
      else if (/phone|cell/i.test(k) && v.replace(/\D/g, '').length >= 7) inner = '<a href="tel:' + esc(v.replace(/[^\d+]/g, '')) + '">' + esc(v) + '</a>';
      return '<div><dt>' + esc(FIELD[k] || human(k)) + '</dt><dd>' + inner + '</dd></div>';
    }).join('');
    var body = BODY.filter(function (k) { return val(m[k]) !== ''; }).map(function (k) { return '<p class="cd-msg__body">' + esc(val(m[k])) + '</p>'; }).join('');
    return '<article class="cd-msg' + (m.handled ? ' is-done' : '') + '"><div class="cd-msg__hd">' + H().tag(esc(kindLabel(m.kind)), !!m.handled) + '<span class="cd-ago">' + esc(ago(m.at)) + '</span>' + (m.sample ? '<span class="cd-pill">Sample</span>' : '') + (m.handled ? '<span class="cd-pill cd-pill--done">Handled</span>' : '') + '</div>' +
      '<h3 class="cd-msg__name">' + esc(nameOf(m)) + '</h3>' + (kv ? '<dl class="cd-kv">' + kv + '</dl>' : '') + body +
      '<div class="row"><button class="btn ' + (m.handled ? 'btn--line ' : '') + 'btn--sm" type="button" data-act="handle" data-i="' + i + '" data-at="' + esc(m.at || '') + '">' + (m.handled ? 'Reopen' : 'Mark handled') + '</button>' +
      '<button class="btn btn--line btn--sm" type="button" data-act="msgdel" data-i="' + i + '" data-at="' + esc(m.at || '') + '" data-arm="Tap again to delete">Delete</button></div></article>';
  }
  function inboxShown(box) {
    return box.map(function (m, i) { return i; }).filter(function (i) { return box[i] && (st.kind === 'all' || String(box[i].kind || 'message') === st.kind); })
      .sort(function (a, b) { return (Date.parse(box[b].at) || 0) - (Date.parse(box[a].at) || 0); });
  }
  function panelInbox() {
    var box = list('eh_inbox'), kinds = {}, order = [];
    box.forEach(function (m) { if (!m) return; var k = String(m.kind || 'message'); if (!kinds[k]) { kinds[k] = 0; order.push(k); } kinds[k]++; });
    if (st.kind !== 'all' && !kinds[st.kind]) st.kind = 'all';
    var idx = inboxShown(box), open = box.filter(function (m) { return m && !m.handled; }).length;
    return note() +
      '<div class="cd-tools"><p class="count">' + box.length + (box.length === 1 ? ' message, ' : ' messages, ') + open + ' open</p><div class="row">' +
      '<button class="btn btn--line btn--sm" type="button" data-act="samples">Add sample messages</button>' + (box.length ? '<button class="btn btn--sm" type="button" data-act="csv-inbox">Export CSV</button>' : '') + '</div></div>' +
      (order.length > 1 ? '<div class="cd-filt">' + chips('kind', [['all', 'All (' + box.length + ')']].concat(order.map(function (k) { return [k, (SHORT[k] || kindLabel(k)) + ' (' + kinds[k] + ')']; })), st.kind, 'Show messages by type') + '</div>' : '') +
      (idx.length ? '<div class="cd-msgs">' + idx.map(function (i) { return msgCard(box[i], i); }).join('') + '</div>'
        : '<div class="cd-empty"><b>Inbox is empty</b><p>Contact messages, tryout lists, training questionnaires, camp lists and college coach requests from this site land here. Send one from another page, or add sample messages.</p></div>');
  }
  function findMsg(box, i, at) { if (box[i] && (box[i].at || '') === at) return i; for (var j = 0; j < box.length; j++) if (box[j] && (box[j].at || '') === at) return j; return -1; }
  function addSamples() {
    var now = Date.now(), MIN = 60000, HR = 3600000, DAY = 86400000;
    function at(ms) { return new Date(now - ms).toISOString(); }
    var S = [
      { kind: 'contact', at: at(12 * MIN), first: 'Sample', last: 'Family', email: 'sample.family@example.com', phone: '555-0100', topic: 'Travel teams', message: 'Sample message. Our son is in 4th grade and new to travel ball. Which team would fit him best?' },
      { kind: 'spring-tryout', at: at(2 * HR), first: 'Player 7', program: 'Girls', grade: '6th', email: 'family7@example.com', phone: '555-0107' },
      { kind: 'training', at: at(5 * HR), first: 'Player 12', email: 'family12@example.com', phone: '555-0112', grade: '8th', level: 'Travel or AAU', focus: 'Sample note. Wants to finish through contact and speed up the release on the jumper.' },
      { kind: 'camp-list', at: at(26 * HR), first: 'Player 3', grade: '3rd', email: 'family3@example.com', camp: 'Holiday boot camps' },
      { kind: 'coach-request', at: at(2 * DAY + 3 * HR), name: 'Coach Sample', college: 'Sample College', email: 'coach@example.edu', player: 'Someone else in the class', need: 'Sample request. Full game film from the fall and the best way to reach the family.' },
      { kind: 'registration', at: at(4 * DAY), first: 'Player 9', program: 'Boys', grade: '5th', email: 'family9@example.com', phone: '555-0109', season: 'Spring 2027 travel' }
    ];
    var box = list('eh_inbox').filter(function (x) { return x && !x.sample; });
    S.forEach(function (x) { x.sample = true; box.push(x); });
    write('eh_inbox', box);
  }
  function csvInbox() {
    var box = list('eh_inbox'), rows, cols = [], shown = inboxShown(box).map(function (i) { return box[i]; });
    shown.forEach(function (m) { Object.keys(m).forEach(function (k) { if (!/^(kind|at|handled|sample)$/.test(k) && !/pass|card|cvc|ssn|token/i.test(k) && cols.indexOf(k) < 0) cols.push(k); }); });
    rows = [['Type', 'Received', 'Handled'].concat(cols.map(function (k) { return k === 'first' ? 'First name' : k === 'last' ? 'Last name' : FIELD[k] || human(k); }))];
    shown.forEach(function (m) { var t = Date.parse(m.at); rows.push([kindLabel(m.kind), isNaN(t) ? '' : new Date(t).toLocaleString(), m.handled ? 'Yes' : 'No'].concat(cols.map(function (k) { return val(m[k]); }))); });
    download('empire-inbox-' + iso() + '.csv', rows);
  }

  /* ================= 2 + 3. Post a title, post news ================= */
  function photoField(w) { return '<div class="fld"><span class="cd-lbl">Photo, optional</span><div class="cd-photo" id="cd_ph_' + w + '">' + photoInner(w) + '</div></div>'; }
  function photoInner(w) {
    var p = st.photo[w];
    return p ? '<img class="cd-thumb" src="' + p + '" alt="Chosen photo"><button class="btn btn--line btn--sm" type="button" data-act="phdel" data-w="' + w + '">Remove photo</button>'
      : '<label class="btn btn--line btn--sm cd-file">Add a photo<input type="file" accept="image/*" data-photo="' + w + '"></label><span class="cd-photo__st">Big photos are shrunk to fit.</span>';
  }
  function opts(arr, on) { return arr.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<option value="' + esc(o[0]) + '"' + (o[0] === on ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
  function uniq(arr) { var s = {}, out = []; arr.forEach(function (x) { if (x && !s[x]) { s[x] = 1; out.push(x); } }); return out; }

  function panelTitle() {
    var all = D.titles.filter(function (t) { return !t.local; }).concat(list('eh_titles'));
    var teams = uniq(all.map(function (t) { return t && t.team; })).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
    var events = uniq(all.map(function (t) { return t && t.event; })).sort();
    return note() + '<div class="cd-two"><form class="cd-form" data-cd="title" novalidate>' +
      '<div class="fld"><label for="cd_team">Team</label><input id="cd_team" name="team" list="cd_teams" maxlength="60" autocomplete="off" placeholder="Start typing a team" required></div>' +
      '<datalist id="cd_teams">' + teams.map(function (t) { return '<option value="' + esc(t) + '">'; }).join('') + '</datalist>' +
      '<div class="fld"><label for="cd_event">Event</label><input id="cd_event" name="ev" list="cd_events" maxlength="120" autocomplete="off" placeholder="Tournament or league" required></div>' +
      '<datalist id="cd_events">' + events.map(function (t) { return '<option value="' + esc(t) + '">'; }).join('') + '</datalist>' +
      '<div class="f2"><div class="fld"><label for="cd_tdate">Date won</label><input id="cd_tdate" name="date" type="date" value="' + iso() + '" max="' + iso() + '" required></div>' +
      '<div class="fld"><span class="cd-lbl">Program</span>' + chips('tprog', [['0', 'Boys'], ['1', 'Girls']], '0', 'Program') + '</div></div>' +
      photoField('title') +
      '<p class="cd-bad" id="cd_terr" role="alert" hidden></p>' +
      '<div class="row"><button class="btn" type="submit">Post the title ' + H().arrow() + '</button></div>' +
      '<p class="cd-ok" id="cd_tok" role="status" hidden></p>' +
      '<p class="form__note">Shows in the trophy case on this device. Recent titles also lead the trophy case on the home page.</p></form>' +
      '<div class="cd-prev"><p class="pick__l">Preview</p><div id="cd_tprev"></div></div></div>' +
      '<h3 class="cd-h3">Posted from this device</h3><div id="cd_tlist"></div>';
  }
  function titlePrev() {
    var f = document.querySelector('form[data-cd="title"]'), el = $('cd_tprev'); if (!f || !el) return;
    var team = clean(f.elements.team.value, 60) || 'Your team', ev = clean(f.elements.ev.value, 120) || 'Event name', ph = st.photo.title;
    el.innerHTML = '<article class="tcard"><div class="tcard__pic' + (ph ? '' : ' tcard__pic--none') + '">' + (ph ? '<img src="' + ph + '" alt="Title photo preview">' : '<span>Champions</span>') + '</div>' +
      '<div class="tcard__b"><span class="tcard__d">' + esc(niceDate(f.elements.date.value) || 'Pick a date') + (pressed('tprog') === '1' ? ' &nbsp;/&nbsp; Girls' : '') + '</span><h3>' + esc(ev) + '</h3><ul><li>' + esc(team) + '</li></ul></div></article>';
  }
  function saveTitle(f) {
    var team = clean(f.elements.team.value, 60), ev = clean(f.elements.ev.value, 120), d = f.elements.date.value;
    var err = !team ? 'Add the team name.' : !ev ? 'Add the event.' : !ISO.test(d) ? 'Pick the date the title was won.' : '';
    msg('cd_tok', ''); msg('cd_terr', err); if (err) return;
    var item = { id: uid('t'), date: d, p: null, event: ev, team: team, girls: pressed('tprog') === '1' };
    if (st.photo.title) item.photo = st.photo.title;
    var all = list('eh_titles'); all.unshift(item);
    if (!write('eh_titles', all)) { msg('cd_terr', 'This device is out of room. Try a smaller photo, or delete an older post below.'); return; }
    f.elements.team.value = ''; f.elements.ev.value = ''; st.photo.title = null; $('cd_ph_title').innerHTML = photoInner('title');
    msg('cd_tok', 'Posted: ' + esc(team) + '. <a href="titles.html">Open the trophy case</a>', true);
    titlePrev(); drawPosts('title'); tabs();
  }

  function panelNews() {
    var kinds = Object.keys(D.newsKinds).map(function (k) { return [k, D.newsKinds[k]]; });
    return note() + '<div class="cd-two"><form class="cd-form" data-cd="news" novalidate>' +
      '<div class="fld"><label for="cd_nh">Headline</label><input id="cd_nh" name="h" maxlength="120" autocomplete="off" placeholder="Short and clear" required></div>' +
      '<div class="fld"><label for="cd_nt">Short text</label><textarea id="cd_nt" name="t" maxlength="600" placeholder="Two or three sentences" required></textarea></div>' +
      '<div class="f2"><div class="fld"><label for="cd_nk">Kind</label><select id="cd_nk" name="k">' + opts(kinds, 'teams') + '</select></div>' +
      '<div class="fld"><label for="cd_nd">Date</label><input id="cd_nd" name="d" type="date" value="' + iso() + '" required></div></div>' +
      photoField('news') +
      '<p class="cd-bad" id="cd_nerr" role="alert" hidden></p>' +
      '<div class="row"><button class="btn" type="submit">Post the news ' + H().arrow() + '</button></div>' +
      '<p class="cd-ok" id="cd_nok" role="status" hidden></p>' +
      '<p class="form__note">Shows on the news page on this device. Posts with a photo also show on the home page.</p></form>' +
      '<div class="cd-prev"><p class="pick__l">Preview</p><div id="cd_nprev"></div></div></div>' +
      '<h3 class="cd-h3">Posted from this device</h3><div id="cd_nlist"></div>';
  }
  function newsPrev() {
    var f = document.querySelector('form[data-cd="news"]'), el = $('cd_nprev'); if (!f || !el) return;
    var hd = clean(f.elements.h.value, 120) || 'Your headline', tx = clean(f.elements.t.value, 600) || 'Your short text shows here.', ph = st.photo.news;
    el.innerHTML = '<article class="ncard">' + (ph ? '<div class="ncard__pic"><img src="' + ph + '" alt="News photo preview"></div>' : '') +
      '<div class="ncard__b"><span class="tcard__d">' + esc(niceDate(f.elements.d.value) || 'Pick a date') + ' &nbsp;/&nbsp; ' + esc(D.newsKinds[f.elements.k.value] || '') + '</span><h3>' + esc(hd) + '</h3><p>' + esc(tx) + '</p></div></article>';
  }
  function saveNews(f) {
    var hd = clean(f.elements.h.value, 120), tx = clean(f.elements.t.value, 600), k = f.elements.k.value, d = f.elements.d.value;
    var err = !hd ? 'Add a headline.' : !tx ? 'Add the short text.' : !ISO.test(d) ? 'Pick the date.' : '';
    msg('cd_nok', ''); msg('cd_nerr', err); if (err) return;
    var item = { id: uid('n'), d: d, p: null, k: D.newsKinds[k] ? k : 'teams', h: hd, t: tx };
    if (st.photo.news) item.photo = st.photo.news;
    var all = list('eh_news'); all.unshift(item);
    if (!write('eh_news', all)) { msg('cd_nerr', 'This device is out of room. Try a smaller photo, or delete an older post below.'); return; }
    var had = !!st.photo.news;
    f.elements.h.value = ''; f.elements.t.value = ''; st.photo.news = null; $('cd_ph_news').innerHTML = photoInner('news');
    msg('cd_nok', 'Posted. <a href="news.html">Open the news page</a>' + (had ? ' or the <a href="index.html">home page</a>' : ''), true);
    newsPrev(); drawPosts('news'); tabs();
  }

  function drawPosts(w) {
    var key = w === 'title' ? 'eh_titles' : 'eh_news', el = $(w === 'title' ? 'cd_tlist' : 'cd_nlist'); if (!el) return;
    var all = list(key);
    el.innerHTML = all.length ? '<div class="cd-posts">' + all.map(function (x, i) {
      var t = w === 'title' ? x.team : x.h, sub = w === 'title' ? [x.girls ? 'Girls' : 'Boys', x.event, niceDate(x.date)] : [D.newsKinds[x.k] || '', niceDate(x.d)];
      return '<div class="cd-post"><div class="cd-post__pic">' + (IMG.test(x.photo || '') ? '<img src="' + x.photo + '" alt="">' : '<span>No photo</span>') + '</div>' +
        '<div class="cd-post__b"><b>' + esc(t) + '</b><small>' + esc(sub.filter(Boolean).join(', ')) + '</small></div>' +
        '<button class="btn btn--line btn--sm" type="button" data-act="postdel" data-w="' + w + '" data-id="' + esc(x.id || '#' + i) + '" data-arm="Tap again">Delete</button></div>';
    }).join('') + '</div>' : '<p class="mute">Nothing posted from this device yet.</p>';
  }
  function delPost(w, id) {
    var key = w === 'title' ? 'eh_titles' : 'eh_news', all = list(key);
    var i = id.charAt(0) === '#' ? +id.slice(1) : all.map(function (x) { return x && x.id; }).indexOf(id);
    if (i >= 0 && i < all.length) { all.splice(i, 1); write(key, all); }
    drawPosts(w); tabs();
  }

  /* ================= 4. Announcement bar ================= */
  function fixLink(u) {
    u = clean(u, 300); if (!u) return '';
    var L = window.EYA_LOCAL && window.EYA_LOCAL.safeLink;
    function ok(x) { return L ? L(x) : (/^https?:\/\/\S+$/i.test(x) || /^[a-z0-9][\w-]*\.html(#[\w-]*)?$/i.test(x)) ? x : ''; }
    return ok(u) || (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(u) && !/\.html$/i.test(u) ? ok('https://' + u) : '');
  }
  function panelBar() {
    var b = read('eh_banner', null) || {}, on = b.text ? !!b.on : true;
    return note() + '<div class="cd-two"><form class="cd-form" data-cd="bar" novalidate>' +
      '<div class="fld"><label for="cd_bt">Announcement</label><input id="cd_bt" name="text" maxlength="140" autocomplete="off" placeholder="Spring tryout dates are up. Pre-register now." value="' + esc(b.text || '') + '"><span class="cd-count" id="cd_bc"></span></div>' +
      '<div class="fld"><label for="cd_bl">Link, optional</label><input id="cd_bl" name="link" list="cd_pages" autocomplete="off" placeholder="tryouts.html or a full web address" value="' + esc(b.link || '') + '"></div>' +
      '<datalist id="cd_pages">' + PAGES.map(function (p) { return '<option value="' + p + '">'; }).join('') + '</datalist>' +
      '<button class="cd-switch" type="button" role="switch" aria-checked="' + on + '" data-act="bartoggle" id="cd_bsw"><i></i><span>' + (on ? 'Bar is on' : 'Bar is off') + '</span></button>' +
      '<p class="cd-bad" id="cd_berr" role="alert" hidden></p>' +
      '<div class="row"><button class="btn" type="submit">Save the bar ' + H().arrow() + '</button></div>' +
      '<p class="cd-ok" id="cd_bok" role="status" hidden></p>' +
      '<p class="form__note">Shows right under the header on every page on this device. Visitors can hide it for their visit.</p></form>' +
      '<div class="cd-prev"><p class="pick__l">Preview</p><div id="cd_bprev"></div></div></div>';
  }
  function barPrev() {
    var f = document.querySelector('form[data-cd="bar"]'), el = $('cd_bprev'); if (!f || !el) return;
    var text = clean(f.elements.text.value, 140), link = clean(f.elements.link.value, 300), on = $('cd_bsw').getAttribute('aria-checked') === 'true';
    $('cd_bc').textContent = f.elements.text.value.length + ' of 140 letters';
    el.innerHTML = '<div class="cd-barprev"><div class="cd-barprev__hd"><img src="img/logo.webp" alt=""></div>' +
      (on && text ? '<div class="cd-barprev__bar"><p>' + esc(text) + (link ? ' <u>See details</u>' : '') + '</p><span aria-hidden="true">X</span></div>'
        : '<p class="cd-barprev__off">' + (text ? 'The bar is off. Nothing shows on the site.' : 'Type an announcement to see it here.') + '</p>') +
      '<div class="cd-barprev__pg"><i></i><i></i><i></i></div></div>';
  }
  function saveBar(f) {
    var text = clean(f.elements.text.value, 140), raw = clean(f.elements.link.value, 300), on = $('cd_bsw').getAttribute('aria-checked') === 'true', link = fixLink(raw);
    var err = on && !text ? 'Type the announcement first, or turn the bar off.' : raw && !link ? 'Use a page on this site, like tryouts.html, or a full web address that starts with https://' : '';
    msg('cd_bok', ''); msg('cd_berr', err); if (err) return;
    var b = { text: text, link: link, on: on && !!text };
    if (!write('eh_banner', b)) { msg('cd_berr', 'This device would not save it. Try again.'); return; }
    f.elements.link.value = link; sset('eh_banner_hide', null);
    if (window.EYA_LOCAL) window.EYA_LOCAL.showBanner(b);
    msg('cd_bok', b.on ? 'Saved. The bar now shows under the header on every page on this device.' : 'Saved. The bar is off.');
    barPrev(); tabs();
  }

  /* ================= 5. Tryout night ================= */
  function evals() { return list('eh_evals').filter(function (p) { return p && p.id && p.num; }); }
  function tot(p) { var s = p.s || {}, t = 0, n = 0; SK.forEach(function (k) { var v = +s[k[0]] || 0; if (v) { t += v; n++; } }); return { t: t, n: n }; }
  function flagLabel(f) { for (var i = 0; i < FLAGS.length; i++) if (FLAGS[i][0] === f) return FLAGS[i][1]; return ''; }
  function shownPls() {
    var all = evals().filter(function (p) { return (st.grade === 'all' || p.grade === st.grade) && (st.flag === 'all' || (st.flag === 'none' ? !p.flag : p.flag === st.flag)); });
    return all.sort(st.sort === 'tot' ? function (a, b) { return tot(b).t - tot(a).t || a.num - b.num; } : function (a, b) { return a.num - b.num; });
  }
  function panelTry() {
    var all = evals(), G = H().GRADE_OPTS, grades = uniq(all.map(function (p) { return p.grade; })).sort(function (a, b) { return G.indexOf(a) - G.indexOf(b); });
    if (st.grade !== 'all' && grades.indexOf(st.grade) < 0) st.grade = 'all';
    var next = all.reduce(function (m, p) { return Math.max(m, p.num); }, 0) + 1;
    return note() +
      '<p class="cd-lede">Rate each player 1 to 5 as they go. Effort and coachability count as much as shooting: Empire wants hard working, coachable athletes.</p>' +
      '<form class="cd-add" data-cd="addpl" novalidate><div class="fld"><label for="cd_pn">Tryout number</label><input id="cd_pn" name="num" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" placeholder="' + next + '"></div>' +
      '<div class="fld"><label for="cd_pg">Grade</label><select id="cd_pg" name="grade"><option value="">Choose one</option>' + opts(G, st.lastGrade) + '</select></div>' +
      '<button class="btn" type="submit">Add player</button><button class="btn btn--line" type="button" data-act="pl12">Add 12 sample players</button></form>' +
      '<p class="cd-bad" id="cd_perr" role="alert" hidden></p><p class="cd-ok" id="cd_pok" role="status" hidden></p>' +
      (all.length ? '<div class="cd-filters">' +
        (grades.length > 1 ? '<div class="pick"><span class="pick__l">Grade</span>' + chips('pgrade', [['all', 'All grades']].concat(grades.map(function (g) { return [g, g || 'Not set']; })), st.grade, 'Grade') + '</div>' : '') +
        '<div class="pick"><span class="pick__l">Call</span>' + chips('pflag', [['all', 'All'], ['make', 'Make the team'], ['maybe', 'Maybe'], ['not', 'Not this time'], ['none', 'No call yet']], st.flag, 'Call') + '</div>' +
        '<div class="pick"><span class="pick__l">Sort by</span>' + chips('psort', [['num', 'Tryout number'], ['tot', 'Total']], st.sort, 'Sort') + '</div></div>' +
        '<div class="cd-tools"><p class="count" id="cd_pcount"></p><div class="row"><button class="btn btn--line btn--sm" type="button" data-act="pview">' + (st.view === 'table' ? 'Card view' : 'Table view') + '</button>' +
        '<button class="btn btn--line btn--sm" type="button" data-act="pprint">Print sheet</button><button class="btn btn--sm" type="button" data-act="csv-evals">Export CSV</button></div></div>' +
        '<div id="cd_pls"></div>'
        : '<div class="cd-empty"><b>No players yet</b><p>Add tryout numbers as players check in, or add 12 sample players to try it. Numbers only, no names, so the sheet is safe to leave on a table.</p></div>');
  }
  function plCard(p) {
    var t = tot(p), s = p.s || {}, id = esc(p.id);
    return '<article class="cd-pl" data-id="' + id + '" data-flag="' + esc(p.flag || '') + '">' +
      '<div class="cd-pl__hd"><b class="cd-pl__n">#' + p.num + '</b><span class="cd-pl__g">' + esc(gradeLabel(p.grade)) + (p.sample ? '<br>Sample player' : '') + '</span><span class="cd-pl__tot"><b data-tot>' + t.t + '</b><small data-rated>Total, ' + t.n + ' of 6 rated</small></span></div>' +
      '<div class="cd-sk">' + SK.map(function (k) {
        return '<div class="cd-sk__r' + (k[2] ? ' cd-sk__r--p' : '') + '"><span>' + k[1] + '</span><div class="cd-rates" role="group" aria-label="' + k[1] + ' for player ' + p.num + '">' +
          [1, 2, 3, 4, 5].map(function (v) { return '<button class="cd-rate" type="button" data-rk="' + k[0] + '" data-v="' + v + '" aria-pressed="' + (+s[k[0]] === v) + '">' + v + '</button>'; }).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<div class="cd-flags" role="group" aria-label="Call for player ' + p.num + '">' + FLAGS.map(function (f) { return '<button class="cd-flag" type="button" data-fl="' + f[0] + '" aria-pressed="' + (p.flag === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div>' +
      '<div class="fld"><label for="cdn_' + id + '">Notes</label><textarea id="cdn_' + id + '" data-notes maxlength="500" placeholder="What stood out">' + esc(p.notes || '') + '</textarea></div>' +
      '<div class="cd-pl__ft"><button class="btn btn--line btn--sm" type="button" data-act="pldel" data-arm="Tap again to remove">Remove #' + p.num + '</button></div></article>';
  }
  function plTable(rows, forPrint) {
    return (forPrint ? '' : '<div class="cd-tablewrap" tabindex="0" role="region" aria-label="Tryout sheet table">') + '<table class="cd-table"><thead><tr><th>#</th><th>Grade</th>' + SK.map(function (k) { return '<th>' + k[1] + '</th>'; }).join('') + '<th>Total</th><th>Call</th><th>Notes</th></tr></thead><tbody>' +
      rows.map(function (p) { var s = p.s || {}; return '<tr><td class="n">' + p.num + '</td><td>' + esc(p.grade || '') + '</td>' + SK.map(function (k) { return '<td class="num">' + (+s[k[0]] || '') + '</td>'; }).join('') + '<td class="tot">' + tot(p).t + '</td><td>' + esc(flagLabel(p.flag)) + '</td><td class="nt">' + esc(p.notes || '') + '</td></tr>'; }).join('') +
      '</tbody></table>' + (forPrint ? '' : '</div>');
  }
  function plCount() {
    var el = $('cd_pcount'); if (!el) return;
    var all = evals(), rows = shownPls(), mk = all.filter(function (p) { return p.flag === 'make'; }).length, mb = all.filter(function (p) { return p.flag === 'maybe'; }).length;
    el.textContent = (rows.length === all.length ? all.length + (all.length === 1 ? ' player' : ' players') : 'Showing ' + rows.length + ' of ' + all.length) + ', ' + mk + ' to make the team, ' + mb + ' maybe';
  }
  function drawPls() {
    var el = $('cd_pls'); if (!el) return;
    var rows = shownPls();
    el.innerHTML = !rows.length ? '<p class="mute">No players match.</p>' : st.view === 'table' ? plTable(rows) : '<div class="cd-pls">' + rows.map(plCard).join('') + '</div>';
    plCount();
  }
  function addPl(f) {
    var raw = f.elements.num.value.trim(), n = /^\d{1,3}$/.test(raw) ? +raw : 0, g = f.elements.grade.value, all = evals();
    var err = !(n >= 1) ? 'Type a tryout number from 1 to 999.' : all.some(function (p) { return p.num === n; }) ? '#' + n + ' is already on the sheet.' : '';
    msg('cd_pok', ''); msg('cd_perr', err); if (err) return;
    all.push({ id: uid('p'), num: n, grade: g, s: {}, notes: '', flag: '' }); write('eh_evals', all);
    st.lastGrade = g; panel(); tabs(); msg('cd_pok', 'Added #' + n + '.'); var i = $('cd_pn'); if (i) i.focus();
  }
  function add12() {
    var all = evals(), have = {}, added = 0;
    all.forEach(function (p) { have[p.num] = 1; });
    for (var n = 1; n <= 12; n++) if (!have[n]) { var sc = {}; SK.forEach(function (k, j) { sc[k[0]] = 1 + ((n * 7 + j * 3 + n * j) % 5); }); all.push({ id: uid('p') + n, num: n, grade: n <= 4 ? '4th' : n <= 8 ? '5th' : '6th', s: sc, notes: '', flag: n % 4 === 1 ? 'make' : '', sample: true }); added++; }
    write('eh_evals', all); panel(); tabs();
    msg('cd_pok', added ? 'Added ' + added + ' sample players. Tap a number to rate.' : 'Players #1 to #12 are already on the sheet.');
  }
  function onPlayer(card, fn) { var all = evals(), id = card.getAttribute('data-id'); for (var i = 0; i < all.length; i++) if (all[i].id === id) { fn(all[i], all, i); write('eh_evals', all); return all[i]; } return null; }
  function filterText() {
    var bits = [st.grade === 'all' ? 'All grades' : gradeLabel(st.grade), st.flag === 'all' ? 'every call' : st.flag === 'none' ? 'no call yet' : flagLabel(st.flag), st.sort === 'tot' ? 'sorted by total' : 'sorted by tryout number'];
    return bits.join(', ');
  }
  function printSheet() {
    var el = $('cdprint'); if (!el) { el = document.createElement('div'); el.id = 'cdprint'; document.body.appendChild(el); }
    el.innerHTML = '<h1>Empire Basketball tryout sheet</h1><p>Sample sheet. ' + esc(filterText()) + '. Printed ' + esc(H().fmt(iso())) + '. Ratings 1 to 5, total out of 30.</p>' + plTable(shownPls(), true);
    document.body.classList.add('cd-printing');
    function done() { document.body.classList.remove('cd-printing'); window.removeEventListener('afterprint', done); }
    window.addEventListener('afterprint', done);
    window.print();
  }
  function csvEvals() {
    var rows = [['Tryout number', 'Grade'].concat(SK.map(function (k) { return k[1]; }), ['Total', 'Call', 'Notes'])];
    shownPls().forEach(function (p) { var s = p.s || {}; rows.push([p.num, p.grade || ''].concat(SK.map(function (k) { return +s[k[0]] || ''; }), [tot(p).t, flagLabel(p.flag), p.notes || ''])); });
    download('empire-tryout-sheet-' + iso() + '.csv', rows);
  }

  /* ---------- wiring ---------- */
  function wire() {
    var root = $('cd'); if (!root) return;
    root.addEventListener('submit', function (e) {
      var f = e.target.closest('form[data-cd]'); if (!f) return; e.preventDefault();
      var k = f.getAttribute('data-cd');
      if (k === 'signin') {
        if (f.elements.code.value.replace(/\s/g, '') === CODE) { sset(SIGN, '1'); draw(); var t = root.querySelector('.cd-tab[aria-selected="true"]'); if (t && t.offsetParent) t.focus(); else if ($('cd_tab')) $('cd_tab').focus(); }
        else { msg('cd_serr', 'That code does not match. For this sample, use 2018.'); f.elements.code.select(); }
      }
      if (k === 'title') saveTitle(f);
      if (k === 'news') saveNews(f);
      if (k === 'bar') saveBar(f);
      if (k === 'addpl') addPl(f);
    });

    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]'); if (t) { go(t.getAttribute('data-tab')); var nt = $('cdt_' + st.tab); if (nt) nt.focus(); return; }

      var c = e.target.closest('[data-chips] .chip');
      if (c) {
        var g = c.parentNode, name = g.getAttribute('data-chips'), v = c.getAttribute('data-v');
        g.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        if (name === 'kind') { st.kind = v; panel(); var k2 = document.querySelector('[data-chips="kind"] [data-v="' + v + '"]'); if (k2) k2.focus(); }
        if (name === 'pgrade') { st.grade = v; drawPls(); }
        if (name === 'pflag') { st.flag = v; drawPls(); }
        if (name === 'psort') { st.sort = v; drawPls(); }
        if (name === 'tprog') titlePrev();
        return;
      }

      var r = e.target.closest('.cd-rate');
      if (r) {
        var card = r.closest('.cd-pl'), rk = r.getAttribute('data-rk'), rv = +r.getAttribute('data-v');
        var p = onPlayer(card, function (pl) { pl.s = pl.s || {}; pl.s[rk] = +pl.s[rk] === rv ? 0 : rv; }); if (!p) return;
        r.parentNode.querySelectorAll('.cd-rate').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-v') === p.s[rk])); });
        var tt = tot(p); card.querySelector('[data-tot]').textContent = tt.t; card.querySelector('[data-rated]').textContent = 'Total, ' + tt.n + ' of 6 rated';
        return;
      }
      var fl = e.target.closest('.cd-flag');
      if (fl) {
        var card2 = fl.closest('.cd-pl'), fv = fl.getAttribute('data-fl');
        var p2 = onPlayer(card2, function (pl) { pl.flag = pl.flag === fv ? '' : fv; }); if (!p2) return;
        fl.parentNode.querySelectorAll('.cd-flag').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-fl') === p2.flag)); });
        card2.setAttribute('data-flag', p2.flag); plCount();
        return;
      }

      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.getAttribute('data-act');
      if (b.hasAttribute('data-arm') && !armed(b)) return;
      if (act === 'signout') { sset(SIGN, null); draw(); var ci = $('cd_code'); if (ci) ci.focus(); }
      if (act === 'samples') { addSamples(); st.kind = 'all'; panel(); tabs(); }
      if (act === 'csv-inbox') csvInbox();
      if (act === 'handle' || act === 'msgdel') {
        var box = list('eh_inbox'), i = findMsg(box, +b.getAttribute('data-i'), b.getAttribute('data-at') || '');
        if (i >= 0) { if (act === 'handle') box[i].handled = !box[i].handled; else box.splice(i, 1); write('eh_inbox', box); }
        panel(); tabs();
      }
      if (act === 'phdel') { st.photo[b.getAttribute('data-w')] = null; $('cd_ph_' + b.getAttribute('data-w')).innerHTML = photoInner(b.getAttribute('data-w')); if (b.getAttribute('data-w') === 'title') titlePrev(); else newsPrev(); }
      if (act === 'postdel') delPost(b.getAttribute('data-w'), b.getAttribute('data-id'));
      if (act === 'bartoggle') { var on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(on)); b.querySelector('span').textContent = on ? 'Bar is on' : 'Bar is off'; msg('cd_bok', ''); var bf = b.closest('form'); if (bf && clean(bf.elements.text.value, 140)) saveBar(bf); else barPrev(); }
      if (act === 'pl12') add12();
      if (act === 'pview') { st.view = st.view === 'table' ? 'cards' : 'table'; b.textContent = st.view === 'table' ? 'Card view' : 'Table view'; drawPls(); }
      if (act === 'pprint') printSheet();
      if (act === 'csv-evals') csvEvals();
      if (act === 'pldel') { var pc = b.closest('.cd-pl'), all = evals(), id = pc.getAttribute('data-id'); write('eh_evals', all.filter(function (x) { return x.id !== id; })); panel(); tabs(); }
      if (act === 'clear-ask') { $('cd_clr1').hidden = true; $('cd_clr2').hidden = false; msg('cd_clrok', ''); $('cd_clr2').querySelector('button').focus(); }
      if (act === 'clear-no') { $('cd_clr1').hidden = false; $('cd_clr2').hidden = true; }
      if (act === 'clear-yes') {
        KEYS.forEach(function (k) { try { localStorage.removeItem(k); } catch (err) { } });
        if (window.EYA_LOCAL) window.EYA_LOCAL.showBanner(null);
        st.kind = 'all'; st.grade = 'all'; st.flag = 'all'; st.photo = { title: null, news: null };
        tabs(); panel(); $('cd_clr1').hidden = false; $('cd_clr2').hidden = true; msg('cd_clrok', 'Cleared. The demo data on this device is gone.');
      }
    });

    root.addEventListener('input', function (e) {
      var f = e.target.form;
      if (e.target.hasAttribute('data-notes')) {
        var card = e.target.closest('.cd-pl'), v = e.target.value.slice(0, 500);
        clearTimeout(noteTimer); noteTimer = setTimeout(function () { onPlayer(card, function (pl) { pl.notes = v; }); }, 300);
        return;
      }
      if (!f) return;
      var k = f.getAttribute('data-cd');
      if (k === 'title') titlePrev();
      if (k === 'news') newsPrev();
      if (k === 'bar') { msg('cd_bok', ''); barPrev(); }
    });

    root.addEventListener('change', function (e) {
      var el = e.target;
      if (el.id === 'cd_tab') { go(el.value); $('cd_tab').focus(); return; }
      if (el.hasAttribute('data-notes')) { clearTimeout(noteTimer); var v = el.value.slice(0, 500); onPlayer(el.closest('.cd-pl'), function (pl) { pl.notes = v; }); return; }
      if (el.matches('input[type=file][data-photo]')) {
        var w = el.getAttribute('data-photo'), file = el.files && el.files[0], box = $('cd_ph_' + w); if (!file) return;
        var stEl = box.querySelector('.cd-photo__st'); if (stEl) stEl.textContent = 'Getting the photo ready';
        shrink(file, function (data) {
          if (!data) { if (stEl) stEl.textContent = 'That file did not open as a photo. Try another.'; return; }
          st.photo[w] = data; if ($('cd_ph_' + w)) $('cd_ph_' + w).innerHTML = photoInner(w);
          if (w === 'title') titlePrev(); else newsPrev();
        });
        return;
      }
      var f = el.form; if (!f) return;
      if (f.getAttribute('data-cd') === 'title') titlePrev();
      if (f.getAttribute('data-cd') === 'news') newsPrev();
    });
  }

  X.init.push(function (page) { if (page !== 'coach') return; draw(); wire(); });
})();
