/* American Freedom sample: Family hub (family.html), the one page a parent bookmarks for her player.
   REAL: rosters, teams, coaches and contacts, the club's December events (X.NEXT, more.js), each team's posted schedule, the handbook club fees.
   SAMPLE: the family code, the paperwork checklist, the dues status, last weekend's results (x-scores.js).
   Saves on this device only: af_family (players this family signed in for) and af_family_docs (signatures, keyed by player id).
   Nothing is sent anywhere. No timers, nothing moves on its own. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var KEY = 'af_family', DKEY = 'af_family_docs', PKEY = 'af_prof', CODE = '1776', SHOW = 4;
  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /* key, title, what it is, link, verb */
  var DOCS = [
    ['conduct', 'Code of conduct', 'Player and parent expectations from the AF handbook.', 'doc.html?d=handbook', 'Sign'],
    ['medical', 'Medical release', 'Lets her coach get her care when you are not at the field.', '', 'Sign'],
    ['waiver', 'Liability waiver', 'The club and tournament waiver for this season.', '', 'Sign'],
    ['photo', 'Photo release', 'Lets the club post team photos that include her.', '', 'Sign'],
    ['birth', 'Birth certificate on file', 'Proof of age for tournament check in. Confirm her team has a copy.', '', 'Confirm']
  ];
  var IC = {
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke-linecap="round"/></svg>'
  };

  var H = null, S = { mode: 'find', pick: '', adding: false, q: '', signing: '' };
  function esc(s) { return H.esc(s); }
  function arrow() { return H.I.arrow; }

  /* ---------- storage ---------- */
  function fam() {
    var f = H.sget(KEY, null);
    if (!f || typeof f !== 'object' || !Array.isArray(f.ids)) return { ids: [], cur: '' };
    var ids = f.ids.filter(function (id, i, a) { return typeof id === 'string' && H.PBY[id] && a.indexOf(id) === i; });
    return { ids: ids, cur: ids.indexOf(f.cur) > -1 ? f.cur : (ids[0] || '') };
  }
  function saveFam(f) {
    if (f.ids.length) { H.sset(KEY, { ids: f.ids, cur: f.cur }); return; }
    try { localStorage.removeItem(KEY); } catch (e) { }
    H.sset(KEY, { ids: [], cur: '' });
    try { localStorage.removeItem(KEY); } catch (e) { }
  }
  function docsAll() { var d = H.sget(DKEY, {}); return d && typeof d === 'object' ? d : {}; }
  function docsOf(id) { var d = docsAll()[id]; return d && typeof d === 'object' ? d : {}; }
  function setDoc(id, k, v) {
    var all = docsAll(), mine = docsOf(id);
    if (v) mine[k] = v; else delete mine[k];
    if (Object.keys(mine).length) all[id] = mine; else delete all[id];
    H.sset(DKEY, all);
  }
  function lastSigner() {
    var all = docsAll(), best = null;
    Object.keys(all).forEach(function (id) { var m = all[id] || {}; Object.keys(m).forEach(function (k) { var s = m[k]; if (s && s.by && (!best || s.at > best.at)) best = s; }); });
    return best ? best.by : '';
  }

  /* ---------- small helpers ---------- */
  function pad(n) { return ('0' + n).slice(-2); }
  function first(p) { return p.f || String(p.name || '').split(' ')[0] || 'Her'; }
  function num(p) { var n = p.n == null ? '' : String(p.n).trim(); return n || H.ini(p.name || 'A F'); }
  function ageNum(t) { return parseInt(t.age, 10) || 0; }
  function dparts(s) { var p = String(s).split('-'); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function daysAway(s) { var p = dparts(s), t = new Date(); return Math.round((Date.UTC(p.y, p.m - 1, p.d) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); }
  function fmtDate(ts) { var d = new Date(ts); return isNaN(d) ? '' : MONS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function town(addr) { var a = String(addr || '').split(',').map(function (x) { return x.trim(); }); return a.length >= 3 ? a[a.length - 2] + ', ' + a[a.length - 1].replace(/\s*\d{5}$/, '') : String(addr || ''); }
  function everyone() { var a = []; H.TEAMS.forEach(function (t) { t.roster.forEach(function (p) { a.push(p); }); }); return a; }

  /* ---------- which part of a club event is hers ---------- */
  /* An age label like "10U and 12U" lists ages, "14U to 16U" is a range. Labels with no age ("Pitchers and catchers")
     belong to the age block just above them. */
  function labelAges(label) {
    var m = String(label).match(/\d+U/g); if (!m) return null;
    var n = m.map(function (x) { return parseInt(x, 10); });
    if (/\bto\b/i.test(label) && n.length > 1) { var out = []; for (var a = n[0]; a <= n[n.length - 1]; a++) out.push(a); return out; }
    return n;
  }
  function fitFor(e, p) {
    var age = ageNum(H.TBY[p.team]), mine = null, cur = null, extra = [];
    (e.blocks || []).forEach(function (b) {
      var ages = labelAges(b[0]);
      if (ages) { cur = ages.indexOf(age) > -1 ? b : null; if (cur && !mine) mine = cur; }
      else if (cur && cur === mine) extra.push(b);
    });
    return mine ? { blk: mine, extra: extra } : null;
  }
  function groupFits(label, p) {
    var g = p.groups || []; if (!g.length) return false;
    var pc = g.indexOf('P') > -1 || g.indexOf('C') > -1;
    if (/pitcher|catcher/i.test(label)) return pc;
    if (/other/i.test(label)) return g.some(function (x) { return x !== 'P' && x !== 'C'; });
    return false;
  }
  function times(s) { var r = [], re = /(\d{1,2}):(\d{2})\s*(AM|PM)/gi, m; while ((m = re.exec(s))) r.push((+m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0)) * 60 + +m[2]); return r; }
  function upcomingFor(p) { return (X.NEXT || []).filter(function (e) { return daysAway(e.date) >= 0 && fitFor(e, p); }); }

  /* ---------- .ics built in the browser, with her time block ---------- */
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(l) { var out = []; while (l.length > 74) { out.push(l.slice(0, 74)); l = ' ' + l.slice(74); } out.push(l); return out.join('\r\n'); }
  function hm(m) { return pad(Math.floor(m / 60)) + pad(m % 60) + '00'; }
  function icsFile(e, p) {
    var t = H.TBY[p.team], f = fitFor(e, p), d = e.date.replace(/-/g, ''), tm = f ? times(f.blk[1]) : [];
    var nx = new Date(Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8) + 1)), d2 = nx.getUTCFullYear() + pad(nx.getUTCMonth() + 1) + pad(nx.getUTCDate());
    var now = new Date(), stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + 'Z';
    var when = tm.length ? ['DTSTART:' + d + 'T' + hm(tm[0]), tm.length > 1 && tm[1] > tm[0] ? 'DTEND:' + d + 'T' + hm(tm[1]) : 'DURATION:PT2H'] : ['DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + d2];
    var desc = [p.name + ', ' + t.name + '.'];
    if (f) { desc.push('Her time (' + f.blk[0] + '): ' + f.blk[1] + '.'); f.extra.forEach(function (b) { desc.push(b[0] + ': ' + b[1] + '.'); }); }
    if (e.text) desc.push(e.text);
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//American Freedom Softball//Family hub//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:af-family-' + e.id + '-' + d + '-' + String(p.id).replace(/[^a-z0-9-]/gi, '') + '@americanfreedom', 'DTSTAMP:' + stamp].concat(when, [
      'SUMMARY:' + icsEsc('American Freedom ' + e.name + ' (' + t.age + ')'),
      'LOCATION:' + icsEsc(e.place + ', ' + e.addr),
      'DESCRIPTION:' + icsEsc(desc.join('\n')), 'END:VEVENT', 'END:VCALENDAR']);
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function download(name, body) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- her recruiting profile (same fields the profile builder counts) ---------- */
  function profOf(p) { var all = H.sget(PKEY, {}); var pr = all && typeof all === 'object' ? all[p.id] : null; return pr && typeof pr === 'object' ? pr : null; }
  function hasAny(pr) { return !!pr && Object.keys(pr).some(function (k) { return k !== 'sample' && k !== 'upd' && String(pr[k] || '').trim(); }); }
  function isYt(u) { u = String(u || '').trim(); return /^[\w-]{11}$/.test(u) || /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/|v\/))[\w-]{11}/i.test(u); }
  function profChecks(pr) {
    pr = pr || {};
    var pos = (pr.pos1 || '') + ' ' + (pr.pos2 || '');
    var L = [['photo', 'photo'], ['ht', 'height'], ['bats', 'bats'], ['thr', 'throws'], ['pos1', 'main position'], ['pos2', 'second position'], ['hs', 'high school'], ['gpa', 'GPA'], ['major', 'intended major'],
      ['ev', 'exit velocity'], ['bs', 'bat speed']];
    if (/Pitcher/.test(pos)) L.push(['ps', 'pitch speed']);
    if (/Catcher/.test(pos)) L.push(['pop', 'pop time']);
    L.push(['h1', 'home to first'], ['s60', '60 yard'], ['vid', 'highlight video'], ['honors', 'honors'], ['about', 'about her'], ['email', 'family email'], ['phone', 'family phone']);
    return L.map(function (x) {
      var v = String(pr[x[0]] || '').trim(), ok = x[0] === 'vid' ? isYt(v) : x[0] === 'email' ? /^\S+@\S+\.\S+$/.test(v) : x[0] === 'phone' ? v.replace(/\D/g, '').length >= 10 : !!v;
      return { k: x[0], label: x[1], ok: ok };
    });
  }

  /* ---------- club fee from the handbook ---------- */
  function feeFor(t) { var dfw = t.reg === 'dfw', young = ageNum(t) <= 10, amt = dfw ? (young ? 150 : 200) : (young ? 100 : 150); return { dfw: dfw, young: young, amt: amt, half: amt / 2 }; }

  /* ---------- her coaches: team staff, then the regional director (or the national director where a region has none) ---------- */
  function contacts(t, r) {
    var L = [], seen = {};
    function add(name, role, c) {
      var k = H.slug(name), pp = H.PEOPLE[k] || {};
      if (k in seen) { L[seen[k]].role += ', ' + role; return; }
      seen[k] = L.length;
      L.push({ name: name, role: role, id: H.PEOPLE[k] ? k : '', phone: (c && c.phone) || pp.phone || '', email: (c && c.email) || pp.email || '', photo: pp.photo || '' });
    }
    t.staff.forEach(function (s) { add(s[0], s[1] || 'Coach', H.A.coachContact[s[0]]); });
    if (r.director) add(r.director.name, 'Regional Director, ' + r.name, r.director);
    else { var l = H.A.leaders[0]; add(l.name, l.role, l); }
    return L;
  }
  function coachRow(c) {
    var tel = String(c.phone || '').replace(/\D/g, '');
    var nm = c.id ? '<a href="coach.html?c=' + esc(c.id) + '">' + esc(c.name) + '</a>' : esc(c.name);
    return '<div class="family-cc">' + (c.photo ? '<img src="' + esc(c.photo) + '" loading="lazy" alt="">' : '<span class="family-cc__ph" aria-hidden="true">' + esc(H.ini(c.name)) + '</span>') +
      '<div class="family-cc__t"><b>' + nm + '</b><span>' + esc(c.role) + '</span>' +
      (c.phone || c.email ? '<span class="family-cc__c">' + [c.phone, c.email].filter(Boolean).map(esc).join(' / ') + '</span>' : '<span>Phone and email not posted on the club site yet</span>') + '</div>' +
      (tel || c.email ? '<div class="family-cc__act">' + (tel ? '<a class="btn btn--sm btn--ink" href="tel:' + tel + '">Call</a><a class="btn btn--sm" href="sms:' + tel + '">Text</a>' : '') +
        (c.email ? '<a class="btn btn--sm" href="mailto:' + esc(c.email) + '">Email</a>' : '') + '</div>' : '') + '</div>';
  }

  /* ================= views ================= */
  function steps(n) {
    return '<ol class="family-steps" aria-label="Steps">' + ['Find her', 'Sign in', 'Her page'].map(function (s, i) {
      var k = i + 1, st = k < n ? ' class="is-done"' : k === n ? ' aria-current="step"' : '';
      return '<li' + st + '><b>' + (k < n ? IC.check : k) + '</b><span>' + s + '</span></li>';
    }).join('') + '</ol>';
  }
  function pickRow(p) {
    var t = H.TBY[p.team];
    return '<button type="button" class="family-pick" data-fampick="' + esc(p.id) + '"><span class="family-pick__n" aria-hidden="true">' + esc(num(p)) + '</span>' +
      '<span class="family-pick__t"><b>' + esc(p.name) + '</b><span>' + esc(t.name) + (p.grad ? ' / Class of ' + esc(p.grad) : '') + '</span></span><span class="family-pick__go" aria-hidden="true">' + arrow() + '</span></button>';
  }
  function results(q) {
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) return '<p class="family-hint">Type at least two letters of her first or last name, or her team, like <b>14U National</b>.</p>';
    var words = q.split(/\s+/), hits = everyone().filter(function (p) {
      var t = H.TBY[p.team], hay = (p.name + ' ' + t.name + ' #' + (p.n || '') + ' ' + (p.grad || '') + ' ' + H.REG[t.reg].name).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    }).sort(function (a, b) {
      var sa = (a.name.toLowerCase().indexOf(q) === 0 || (a.l || '').toLowerCase().indexOf(q) === 0) ? 0 : 1, sb = (b.name.toLowerCase().indexOf(q) === 0 || (b.l || '').toLowerCase().indexOf(q) === 0) ? 0 : 1;
      return sa - sb || (a.l || '').localeCompare(b.l || '') || (a.f || '').localeCompare(b.f || '');
    });
    if (!hits.length) return '<div class="empty"><h3>No player by that name</h3><p>Check the spelling, or type her team instead. Only players on a posted roster are listed.</p></div>';
    return '<p class="family-cnt" role="status">' + (hits.length > 30 ? 'First 30 of ' + hits.length + ' players. Keep typing to narrow it down.' : hits.length + (hits.length === 1 ? ' player' : ' players')) + '</p>' +
      '<div class="family-picks">' + hits.slice(0, 30).map(pickRow).join('') + '</div>';
  }
  function findView() {
    var n = everyone().length, f = fam();
    var head = S.adding && f.ids.length ? H.pageHead('Add a <span class="wm">player</span>', 'Two players in the family? Find your other one. She gets her own tab at the top of your page.', ['family.html', 'Back to your page']) :
      H.pageHead('Family <span class="wm">hub</span>', 'One page for your player: what is next for her age, her coach, paperwork, dues and her recruiting profile. Bookmark it.');
    return head + '<section class="sec sec--tight"><div class="wrap">' + (S.adding && f.ids.length ? '' : steps(1)) +
      '<div class="family-find"><div class="family-find__main"><div class="fld"><label for="famQ">Her name or her team</label><input id="famQ" type="search" autocomplete="off" placeholder="First name, last name or team" enterkeyhint="search" value="' + esc(S.q) + '"></div>' +
      '<div id="famRes" class="family-res">' + results(S.q) + '</div></div>' +
      '<aside class="blk blk--ink family-what"><p class="kicker">' + n + ' players on AF rosters</p><h2>What is on her page</h2><ul>' +
        '<li><b>Next up</b><span>Club events for her age, with her time and Add to calendar.</span></li>' +
        '<li><b>Her coach</b><span>Call, text or email in one tap.</span></li>' +
        '<li><b>Last weekend</b><span>Results from GameChanger after each game.</span></li>' +
        '<li><b>Paperwork</b><span>Sign the season forms from your phone.</span></li>' +
        '<li><b>Dues</b><span>Where she stands, and the AF app to pay.</span></li>' +
        '<li><b>Recruiting</b><span>How complete her college profile is.</span></li></ul>' +
        '<p class="family-what__f">Two players? Add both and switch with tabs.</p></aside></div></div></section>';
  }
  function whoCard(p, act) {
    var t = H.TBY[p.team];
    return '<div class="family-who"><span class="family-who__n" aria-hidden="true">' + esc(num(p)) + '</span><div class="family-who__t"><span>Signing in for</span><b>' + esc(p.name) + '</b><i>' + esc(t.name) + (p.grad ? ' / Class of ' + esc(p.grad) : '') + '</i></div>' + act + '</div>';
  }
  function codeView(p) {
    return H.pageHead('Family <span class="wm">hub</span>', 'One more step. Sign in to open ' + esc(first(p)) + '\'s page.') +
      '<section class="sec sec--tight"><div class="wrap">' + steps(2) + '<div class="family-sign">' + whoCard(p, '<button type="button" class="family-link" data-famback>Not her?</button>') +
      '<div class="blk"><div class="blk__top"><h2>Family sign in</h2>' + H.sample('Sample sign in') + '</div>' +
      '<p>Only her family sees this page. Enter your family code.</p>' +
      '<div class="family-demo"><div><span>Demo code</span><b>' + CODE + '</b></div><button type="button" class="btn btn--sm" data-famuse>Use it</button></div>' +
      '<form class="form" id="famSign" novalidate><div class="fld"><label for="famCode">Family code</label><input id="famCode" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></div>' +
      '<p class="family-err" id="famErr" role="alert"></p><div><button class="btn btn--red" type="submit">Open her page ' + arrow() + '</button></div></form>' +
      '<p class="fine">In the full build each family signs in with its own code from the club.</p></div></div></div></section>';
  }

  /* ---------- dashboard ---------- */
  function tabs(f) {
    return '<nav class="family-tabs" aria-label="Your players"><div class="wrap">' + f.ids.map(function (id) {
      var p = H.PBY[id];
      return '<button type="button" data-famkid="' + esc(id) + '"' + (id === f.cur ? ' aria-current="true"' : '') + '><span aria-hidden="true">' + esc(num(p)) + '</span>' + esc(first(p)) + '</button>';
    }).join('') + '<button type="button" class="family-tabs__add" data-famadd>' + IC.plus + (f.ids.length > 1 ? 'Add' : 'Add a player') + '</button></div></nav>';
  }
  function hero(p, t, r) {
    var photo = X.blocks.profilePhoto ? X.blocks.profilePhoto(H, p) : '';
    var dl = [['Team', '<a href="team.html?t=' + esc(t.id) + '">' + esc(t.name) + '</a>'], ['Region', esc(r.name)], ['Class', p.grad ? esc(p.grad) : ''], ['Position', esc(p.pos || '')]].filter(function (x) { return x[1]; });
    var cs = contacts(t, r);
    return '<section class="family-top"><div class="wrap">' +
      '<div class="family-top__bar"><p class="kicker">Family hub / ' + esc(fmtDate(Date.now())) + '</p><p class="family-out">Not your family? <button type="button" class="family-link" data-famout>Sign out</button></p></div>' +
      '<div class="family-hero"><div class="family-hero__main">' +
        '<div class="family-hero__id">' + (photo ? '<img class="family-hero__pic" src="' + esc(photo) + '" alt="' + esc(p.name) + '">' : '<div class="family-hero__pic family-hero__num"><small>Jersey</small><b>' + esc(num(p)) + '</b></div>') +
        '<div class="family-hero__name"><p class="kicker">' + (p.grad ? 'Class of ' + esc(p.grad) + ' / ' : '') + esc(r.name) + '</p>' +
        '<h1 class="disp">' + esc(p.f || p.name) + (p.l ? ' <span class="wm">' + esc(p.l) + '</span>' : '') + '</h1>' +
        '<div class="family-hero__tags">' + (p.n && photo ? '<span class="tag tag--ink">#' + esc(p.n) + '</span>' : '') + '<span class="tag">' + esc(t.age) + (t.lvl ? ' ' + esc(t.lvl) : '') + '</span>' + (p.commit ? '<span class="tag tag--red">Committed</span>' : '') + '</div></div></div>' +
        '<dl class="family-hero__dl">' + dl.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<div class="family-hero__links"><a class="btn btn--sm btn--ink" href="team.html?t=' + esc(t.id) + '">Team page</a><a class="btn btn--sm" href="player.html?p=' + encodeURIComponent(p.id) + '">Her player page</a></div></div>' +
      '<div class="family-coach"><h2 class="family-h">' + (!t.staff.length ? 'Who to call' : t.staff.length === 1 ? 'Her coach' : 'Her coaches') + '</h2>' + (t.staff.length ? '' : '<p class="family-mini">Her team has not posted its coach yet. Start with the director below.</p>') +
        '<div class="family-ccs">' + cs.map(coachRow).join('') + '</div></div>' +
      '</div></div></section>';
  }
  function evCard(e, p) {
    var t = H.TBY[p.team], f = fitFor(e, p), d = dparts(e.date), n = daysAway(e.date);
    var cnt = n === 0 ? '<b>Today</b>' : '<b>' + n + '</b><span>' + (n === 1 ? 'day' : 'days') + '</span>';
    return '<article class="family-ev">' +
      '<div class="family-ev__top"><div class="ev__date"><i>' + MONS[d.m - 1] + '</i><b>' + d.d + '</b></div>' +
      '<div class="family-ev__t"><p class="family-ev__when">' + esc(e.day) + ' / ' + esc(e.tag || 'Club event') + '</p><h3>' + esc(e.name) + '</h3><p class="family-ev__place">' + esc(e.place) + ', ' + esc(town(e.addr)) + '</p></div></div>' +
      '<div class="family-ev__her"><div><span>Her time / ' + esc(f.blk[0]) + '</span><b>' + esc(f.blk[1]) + '</b></div>' +
        '<div class="family-days" aria-label="' + (n === 0 ? 'Today' : 'In ' + n + (n === 1 ? ' day' : ' days')) + '">' + cnt + '</div></div>' +
      (f.extra.length ? '<div class="family-ev__ex">' + f.extra.map(function (b) {
        var mine = groupFits(b[0], p);
        return '<div' + (mine ? ' class="is-her"' : '') + '><b>' + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span>' + (mine ? '<em>Her group</em>' : '') + '</div>';
      }).join('') + '</div>' : '') +
      '<div class="family-ev__act"><button type="button" class="btn btn--sm btn--red" data-famics="' + esc(e.id) + '">' + IC.cal + 'Add to calendar</button>' +
        '<a class="btn btn--sm" href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(e.place + ' ' + e.addr) + '" target="_blank" rel="noopener">Directions</a>' +
        '<a class="btn btn--sm" href="tryouts.html#ev-' + esc(e.id) + '">Details</a></div></article>';
  }
  function nextUp(p, t, r) {
    var evs = upcomingFor(p);
    var club = evs.length ? '<div class="family-evs">' + evs.map(function (e) { return evCard(e, p); }).join('') + '</div>' +
        (r.st !== 'Texas' ? '<p class="family-mini" style="margin-top:12px">These are in North Texas. For events closer to home, call your regional director.</p>' : '') :
      '<div class="family-none"><b>No club events for ' + esc(t.age) + ' right now.</b><span>The club calendar has everything coming up.</span><a class="more" href="calendar.html">Club calendar ' + arrow() + '</a></div>';
    var ev = t.events, sched = ev.length ? '<div class="evs family-sched">' + ev.slice(0, SHOW).map(H.eventRow).join('') + '</div>' +
        (ev.length > SHOW ? '<div class="evs family-sched family-sched--more" id="famMore" hidden>' + ev.slice(SHOW).map(H.eventRow).join('') + '</div>' +
          '<button type="button" class="btn btn--sm family-all" data-famall aria-controls="famMore" aria-expanded="false">Show all ' + ev.length + ' events</button>' : '') :
      '<p class="family-mini">Her team has not posted its schedule yet.</p>';
    return '<div class="blk family-card" id="famNext"><div class="blk__top"><h2>Next up</h2><span class="tag tag--ink">For ' + esc(t.age) + '</span></div>' + club +
      '<h3 class="family-sub">' + esc(t.name) + ' schedule</h3><p class="family-mini">Exactly as her coach posted it. Some teams do not list the year, so check the team page if a date looks old.</p>' + sched + '</div>';
  }
  function lastWeekend(p, t) {
    var s = X.blocks.teamScores ? X.blocks.teamScores(H, t) : '';
    if (s) return '<div class="blk family-card family-scores">' + s + '</div>';
    return '<div class="blk family-card"><div class="blk__top"><h2>Last weekend</h2></div><p>Results show up here from GameChanger after each game.</p><p class="mt" style="margin-top:14px"><a class="more" href="scores.html">Weekend results ' + arrow() + '</a></p></div>';
  }
  function docRow(p, d, s) {
    var open = S.signing === d[0] && !s, did = d[4] === 'Confirm' ? 'Confirmed' : 'Signed';
    return '<li class="family-doc' + (s ? ' is-done' : '') + '" id="famDoc-' + d[0] + '"><span class="family-doc__ic" aria-hidden="true">' + (s ? IC.check : '') + '</span>' +
      '<div class="family-doc__t"><b>' + esc(d[1]) + '</b>' + (s ? '<span class="family-doc__ok">' + did + ' ' + esc(fmtDate(s.at)) + ' by ' + esc(s.by) + '</span>' : '<span>' + esc(d[2]) + '</span>') +
        (d[3] ? '<a href="' + d[3] + '">Read it</a>' : '') + '</div>' +
      (s ? '<button type="button" class="family-link" data-famundo="' + d[0] + '" aria-label="Undo ' + esc(d[1]) + '">Undo</button>' : open ? '<span></span>' : '<button type="button" class="btn btn--sm" data-famsign="' + d[0] + '" aria-label="' + d[4] + ' ' + esc(d[1]) + '">' + d[4] + '</button>') +
      (open ? '<form class="family-signf" data-famform="' + d[0] + '" novalidate><label for="famSig-' + d[0] + '">Type your full name to ' + d[4].toLowerCase() + '</label>' +
        '<div><input id="famSig-' + d[0] + '" autocomplete="name" maxlength="60" value="' + esc(lastSigner()) + '"><button class="btn btn--sm btn--red" type="submit">' + d[4] + '</button></div>' +
        '<p class="family-err" role="alert"></p><button type="button" class="family-link" data-famcancel>Cancel</button></form>' : '') + '</li>';
  }
  function docsBlk(p) {
    var mine = docsOf(p.id), n = DOCS.filter(function (d) { return mine[d[0]]; }).length, pc = Math.round(n / DOCS.length * 100);
    return '<div class="blk family-card" id="famDocs"><div class="blk__top"><h2>Paperwork</h2>' + H.sample() + '</div>' +
      '<div class="family-prog"><div class="family-prog__top"><b>' + n + ' of ' + DOCS.length + ' done</b><span>' + (n === DOCS.length ? 'All set for the season' : (DOCS.length - n) + ' left for ' + esc(first(p))) + '</span></div>' +
      '<div class="family-bar" role="progressbar" aria-label="Paperwork done" aria-valuemin="0" aria-valuemax="' + DOCS.length + '" aria-valuenow="' + n + '"><i style="width:' + pc + '%"></i></div></div>' +
      '<ul class="family-docs">' + DOCS.map(function (d) { return docRow(p, d, mine[d[0]]); }).join('') + '</ul></div>';
  }
  function dues(p, t) {
    var f = feeFor(t);
    return '<div class="blk blk--ink family-card family-dues"><div class="blk__top"><h2>Dues and registration</h2>' + H.sample() + '</div>' +
      '<p>Registration and payments run in the AF app.</p>' +
      '<div class="family-dues__st"><div><span>Fall</span><b>Paid</b><i>$' + f.half + ' club fee</i></div><div class="is-due"><span>Spring</span><b>Due Feb 1</b><i>$' + f.half + ' club fee</i></div></div>' +
      '<a class="btn btn--red" href="app.html">Open the AF app ' + arrow() + '</a></div>';
  }
  function recruiting(p, t) {
    var pr = profOf(p), c = profChecks(pr), done = c.filter(function (x) { return x.ok; }).length, pc = Math.round(done / c.length * 100), started = hasAny(pr);
    var miss = c.filter(function (x) { return !x.ok; }).slice(0, 3).map(function (x) { return x.label; });
    var board = ['14U', '16U', '18U'].indexOf(t.age) > -1;
    var label = !started ? 'Build her profile' : pc === 100 ? 'Open her profile' : 'Finish her profile';
    return '<div class="blk family-card"><div class="blk__top"><h2>Recruiting</h2>' + (pr && pr.sample ? H.sample('Sample answers') : '') + '</div>' +
      '<div class="family-rec"><div class="family-rec__pct"><b>' + pc + '<small>%</small></b><span>Profile</span></div>' +
      '<div class="family-rec__t"><b>' + (started ? done + ' of ' + c.length + ' filled in' : 'Not started yet') + '</b><div class="family-bar" role="progressbar" aria-label="Profile filled in" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '"><i style="width:' + pc + '%"></i></div>' +
      '<span>' + (miss.length ? 'Next to add: ' + esc(miss.join(', ')) + '.' : 'Every field is filled in.') + '</span></div></div>' +
      '<p class="family-mini" style="margin-top:14px">' + (board ? (p.board ? 'College coaches can find ' + esc(first(p)) + ' on the player board. Her profile is what they see when they open her page.' : 'Her profile is what college coaches see when they open her page.') :
        'College coaches use the player board from 14U up. Start her profile now and it is ready when she gets there.') + '</p>' +
      '<a class="btn btn--ink" href="my-profile.html?p=' + encodeURIComponent(p.id) + '">' + label + ' ' + arrow() + '</a>' +
      '<div class="family-links"><a class="more" href="showcases.html">Showcase finder</a><a class="more" href="' + (p.board ? 'player.html?p=' + encodeURIComponent(p.id) : 'players.html') + '">' + (p.board ? 'Her spot on the player board' : 'Player board') + '</a></div></div>';
  }
  function fees(p, t) {
    var f = feeFor(t), rows = [[true, true, 150], [true, false, 200], [false, true, 100], [false, false, 150]];
    return '<div class="blk family-card"><div class="blk__top"><h2>Club fee</h2><a class="more" href="parents.html#fees">All fees</a></div>' +
      '<p class="family-mini">From the AF handbook: one yearly fee per player, split between fall and spring. Each team also sets its own team fee.</p>' +
      '<div class="family-fees">' + rows.map(function (x) {
        var her = x[0] === f.dfw && x[1] === f.young;
        return '<div class="family-fee' + (her ? ' is-her' : '') + '"><span><b>' + (x[0] ? 'DFW teams' : 'Teams outside DFW') + '</b>' + (x[1] ? '10U and under' : '12U and older') + '</span><strong>$' + x[2] + '</strong>' +
          (her ? '<em><i class="tag tag--red">Her fee</i>$' + (x[2] / 2) + ' fall, $' + (x[2] / 2) + ' spring</em>' : '') + '</div>';
      }).join('') + '</div></div>';
  }
  function dashView(f) {
    var p = H.PBY[f.cur], t = H.TBY[p.team], r = H.REG[t.reg];
    return tabs(f) + hero(p, t, r) +
      '<section class="sec sec--tight family-dash"><div class="wrap"><div class="family-grid">' +
      '<div class="family-col">' + nextUp(p, t, r) + lastWeekend(p, t) + '</div>' +
      '<div class="family-col">' + docsBlk(p) + dues(p, t) + recruiting(p, t) + fees(p, t) + '</div></div>' +
      '<p class="note">Sample: the family code, paperwork, dues and results are made up to show how this works. Teams, coaches, schedules, events and fees are the club\'s own. In the full build every family signs in with its own code and the club\'s records fill this page.</p>' +
      (f.ids.length > 1 ? '<p><button type="button" class="family-link" data-famrm>Remove ' + esc(first(p)) + ' from this page</button></p>' : '') +
      '</div></section>';
  }
  function view() {
    var f = fam();
    if (S.mode === 'dash' && f.ids.length) return dashView(f);
    if (S.mode === 'code' && H.PBY[S.pick]) return codeView(H.PBY[S.pick]);
    S.mode = 'find'; return findView();
  }

  /* ================= page ================= */
  X.pages.family = function (h) {
    H = h;
    var f = fam(), q = H.qs.get('p');
    if (f.ids.length) { S.mode = 'dash'; if (q && f.ids.indexOf(q) > -1 && f.cur !== q) { f.cur = q; saveFam(f); } }
    else if (q && H.PBY[q]) { S.mode = 'code'; S.pick = q; }
    else S.mode = 'find';
    return '<div id="famRoot" class="family">' + view() + '</div>';
  };

  X.init.family = function (h) {
    H = h;
    var root = document.getElementById('famRoot'); if (!root) return;
    function draw(focus, keepScroll) {
      root.innerHTML = view();
      if (!keepScroll) window.scrollTo(0, 0);
      var el = focus && root.querySelector(focus); if (el) el.focus({ preventScroll: !!keepScroll });
    }
    function redrawDocs(focus) {
      var f = fam(), p = H.PBY[f.cur], box = document.getElementById('famDocs'); if (!p || !box) return;
      box.outerHTML = docsBlk(p);
      var el = focus && root.querySelector(focus); if (el) el.focus();
    }
    function signIn(id) {
      var f = fam(); if (f.ids.indexOf(id) < 0) f.ids.push(id); f.cur = id; saveFam(f);
      S.mode = 'dash'; S.adding = false; S.pick = ''; S.q = ''; S.signing = '';
      draw('.family-tabs [aria-current]');
    }

    root.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-fampick]'))) {
        var id = b.getAttribute('data-fampick'); if (!H.PBY[id]) return;
        if (S.adding && fam().ids.length) { signIn(id); return; }
        S.pick = id; S.mode = 'code'; draw('#famCode'); return;
      }
      if (e.target.closest('[data-famback]')) { S.mode = 'find'; S.pick = ''; draw('#famQ'); return; }
      if (e.target.closest('[data-famuse]')) { var c = document.getElementById('famCode'); if (c) { c.value = CODE; c.focus(); } return; }
      if ((b = e.target.closest('[data-famkid]'))) {
        var f = fam(), k = b.getAttribute('data-famkid'); if (f.ids.indexOf(k) < 0 || f.cur === k) return;
        f.cur = k; saveFam(f); S.signing = ''; draw('.family-tabs [aria-current]', true); return;
      }
      if (e.target.closest('[data-famadd]')) { S.adding = true; S.mode = 'find'; S.q = ''; draw('#famQ'); return; }
      if (e.target.closest('[data-famout]')) { saveFam({ ids: [], cur: '' }); S = { mode: 'find', pick: '', adding: false, q: '', signing: '' }; draw('#famQ'); return; }
      if (e.target.closest('[data-famrm]')) {
        var g = fam(), i = g.ids.indexOf(g.cur); if (i < 0) return;
        g.ids.splice(i, 1); g.cur = g.ids[0] || ''; saveFam(g); S.signing = '';
        if (!g.ids.length) S.mode = 'find';
        draw(g.ids.length ? '.family-tabs [aria-current]' : '#famQ'); return;
      }
      if ((b = e.target.closest('[data-famsign]'))) { S.signing = b.getAttribute('data-famsign'); redrawDocs('#famSig-' + S.signing); return; }
      if (e.target.closest('[data-famcancel]')) { var was = S.signing; S.signing = ''; redrawDocs('[data-famsign="' + was + '"]'); return; }
      if ((b = e.target.closest('[data-famundo]'))) { var fu = fam(), ku = b.getAttribute('data-famundo'); setDoc(fu.cur, ku, null); S.signing = ''; redrawDocs('[data-famsign="' + ku + '"]'); return; }
      if ((b = e.target.closest('[data-famics]'))) {
        var fe = fam(), p = H.PBY[fe.cur], ev = (X.NEXT || []).filter(function (x) { return x.id === b.getAttribute('data-famics'); })[0];
        if (p && ev && fitFor(ev, p)) download('american-freedom-' + ev.id + '-' + H.TBY[p.team].age.toLowerCase() + '.ics', icsFile(ev, p));
        return;
      }
      if ((b = e.target.closest('[data-famall]'))) {
        var more = document.getElementById('famMore'); if (!more) return;
        var open = more.hidden; more.hidden = !open; b.setAttribute('aria-expanded', String(open));
        b.textContent = open ? 'Show fewer' : 'Show all ' + (more.children.length + SHOW) + ' events';
        if (!open) document.getElementById('famNext').scrollIntoView({ block: 'start' });
      }
    });

    root.addEventListener('input', function (e) {
      if (e.target.id !== 'famQ') return;
      S.q = e.target.value; document.getElementById('famRes').innerHTML = results(S.q);
    });

    root.addEventListener('submit', function (e) {
      var form = e.target;
      if (form.id === 'famSign') {
        e.preventDefault();
        var c = document.getElementById('famCode'), err = document.getElementById('famErr');
        if (c.value.replace(/\D/g, '') === CODE) { signIn(S.pick); return; }
        err.textContent = c.value.trim() ? 'That code is not right. On this sample site the code is ' + CODE + '.' : 'Enter the family code. On this sample site it is ' + CODE + '.';
        c.classList.add('bad'); c.focus(); return;
      }
      var k = form.getAttribute('data-famform');
      if (k) {
        e.preventDefault();
        var inp = form.querySelector('input'), name = inp.value.replace(/\s+/g, ' ').trim(), er = form.querySelector('.family-err');
        if (name.length < 3 || !/[a-z]/i.test(name)) { er.textContent = 'Type your full name to sign.'; inp.classList.add('bad'); inp.focus(); return; }
        var f = fam(); if (!f.cur) return;
        setDoc(f.cur, k, { by: name, at: Date.now() }); S.signing = '';
        var nextBtn = null; DOCS.some(function (d) { if (!docsOf(f.cur)[d[0]]) { nextBtn = '[data-famsign="' + d[0] + '"]'; return true; } return false; });
        redrawDocs(nextBtn || '[data-famundo="' + k + '"]');
      }
    });
  };

  /* ================= home page teaser ================= */
  X.blocks.familyTeaser = function (h) {
    H = H || h;
    var f = fam(), p = f.cur ? H.PBY[f.cur] : null;
    var e = (X.NEXT || []).filter(function (x) { return daysAway(x.date) >= 0; })[0], n = e ? daysAway(e.date) : 0;
    var blk = e ? (e.blocks.filter(function (b) { var a = labelAges(b[0]); return a && a.indexOf(14) > -1; })[0] || e.blocks[0]) : null;
    var rows = (e ? '<div class="family-tz__row"><span>Next up</span><b>' + esc(e.name) + '</b><em>' + (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days') + '</em></div>' +
        '<div class="family-tz__row"><span>Her time</span><b>' + esc(blk[1]) + '</b></div>' : '<div class="family-tz__row"><span>Next up</span><b>Her team\'s schedule</b></div>') +
      '<div class="family-tz__row"><span>Paperwork</span><b>3 of 5 signed</b><i class="family-tz__bar"><i style="width:60%"></i></i></div>' +
      '<div class="family-tz__row"><span>Profile</span><b>70% filled in</b><i class="family-tz__bar"><i style="width:70%"></i></i></div>' +
      '<div class="family-tz__row"><span>Her coach</span><b class="family-tz__btns"><i>Call</i><i>Text</i><i>Email</i></b></div>';
    return '<section class="sec family-teaser"><div class="wrap family-tz"><div><p class="kicker">For families</p>' +
      '<h2 class="disp" style="font-size:clamp(28px,7.4vw,54px);margin:12px 0 16px">Everything for your player <span class="wm">in one place.</span></h2>' +
      '<p class="lead">Her next events with the time for her age, her coach\'s number, paperwork, dues and her recruiting profile. One page to bookmark.</p>' +
      '<div class="hero__cta"><a class="btn btn--ink" href="family.html">' + (p ? 'Open ' + esc(first(p)) + '\'s page' : 'Open the family hub') + ' ' + arrow() + '</a></div></div>' +
      '<a class="family-tz__card" href="family.html" aria-label="Open the family hub"><div class="family-tz__head"><span class="family-tz__n" aria-hidden="true">12</span><div><b>Demo player</b><span>14U / Class of 2030</span></div>' + H.sample() + '</div>' + rows + '</a>' +
      '</div></section>';
  };
})();
