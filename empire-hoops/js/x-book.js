/* Empire Basketball sample: training request scheduler (page "book").
   Rates and gym hours are the club's real ones (window.EYA). The open and taken times are SAMPLE,
   seeded by the date so they stay the same on every visit.
   On send, the request is saved on this device in localStorage "eh_inbox" with kind "training-request". */
(function () {
  var X = window.EYA_X; if (!X) return;
  var D = window.EYA;
  var FOCUS = [['shooting', 'Shooting', ''], ['handling', 'Ball handling', ''], ['finishing', 'Finishing', ''], ['defense', 'Defense', ''], ['iq', 'IQ and film', ''], ['strength', 'Strength and agility', 'With EYA Performance']];
  var STEPS = ['Session', 'Focus', 'Times', 'Contact', 'Review'];
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var ML = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MAX_PICKS = 3, DAYS = 14, TAKEN_PCT = 30;
  var GMIN = D.rates[1] ? D.rates[1].min : 2, GMAX = D.rates[D.rates.length - 1].max;
  var FIELDS = ['athlete', 'grade', 'parent', 'phone', 'email'];
  var S;

  function H() { return window.EYA_H; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function reset() { S = { step: 1, reached: 1, type: '', size: 1, focus: [], day: '', picks: [], note: '', sent: false }; }

  /* ---------- sample availability ---------- */
  function dayList() { var t = H().today(), out = []; for (var i = 1; i <= DAYS; i++) out.push(new Date(t.getFullYear(), t.getMonth(), t.getDate() + i)); return out; }
  function weekend(d) { return d.getDay() === 0 || d.getDay() === 6; }
  function hoursFor(d) { return weekend(d) ? [9, 10, 11, 12, 13, 14, 15, 16, 17] : [16, 17]; }
  function hhmm(h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM'); }
  function plain(s) { return String(s).replace(/ /g, ' '); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function taken(key) { return hash('empire-gym:' + key) % 100 < TAKEN_PCT; }
  function openCount(d) { var k = iso(d); return hoursFor(d).filter(function (h) { return !taken(k + '@' + h); }).length; }
  function slotDate(key) { var p = key.split('@'); return { d: H().day(p[0]), h: +p[1] }; }
  function label(key, long) { var x = slotDate(key); return (long ? WDL : WD)[x.d.getDay()] + ', ' + H().MONTHS[x.d.getMonth()] + ' ' + x.d.getDate() + ' at ' + hhmm(x.h); }

  /* ---------- prices ---------- */
  function rate() { var n = S.size; return D.rates.filter(function (r) { return n >= r.min && n <= r.max; })[0] || D.rates[0]; }
  function sessionText() { return S.type === 'ind' ? 'Individual' : 'Small group, ' + S.size + ' athletes'; }
  function focusNames() { return FOCUS.filter(function (f) { return S.focus.indexOf(f[0]) >= 0; }).map(function (f) { return f[1] + (f[0] === 'strength' ? ' (EYA Performance)' : ''); }); }
  function gradeText(g) { return /^\d/.test(g) ? g + ' grade' : g; }

  /* ---------- page ---------- */
  function head(n, h) { return '<div class="bk-head"><p class="bk-k">Step ' + n + ' of ' + STEPS.length + '</p><h2 class="bk-h" tabindex="-1">' + h + '</h2></div>'; }
  function nav(n) {
    var a = H().arrow();
    return '<p class="bk-msg" id="bkMsg' + n + '" role="alert" hidden></p><div class="row bk-nav">' + (n > 1 ? '<button type="button" class="btn btn--line" data-back>Back</button>' : '') +
      (n < STEPS.length ? '<button type="button" class="btn" data-next>Next: ' + STEPS[n] + ' ' + a + '</button>' : '<button type="button" class="btn" id="bkSend">Send request ' + a + '</button>') + '</div>';
  }
  X.pages.book = function () {
    var h = H(), ind = D.rates[0], grp = D.rates.slice(1);
    var grpText = grp.map(function (r) { return '$' + r.each + ' each for ' + r.min + ' to ' + r.max; }).join(', ');
    var p1 = head(1, 'What kind of <em>session</em>?') +
      '<div class="bk-types" role="group" aria-label="Session type">' +
      '<button type="button" class="bk-type" data-type="ind" aria-pressed="false"><span><b>' + ind.name + '</b><small>' + ind.sub + '</small></span><i>$' + ind.each + '</i></button>' +
      '<button type="button" class="bk-type" data-type="grp" aria-pressed="false"><span><b>Small group</b><small>' + GMIN + ' to ' + GMAX + ' athletes, priced per athlete</small></span><i>$' + grp[grp.length - 1].each + '<small>to $' + grp[0].each + '</small></i></button></div>' +
      '<div class="bk-size" id="bkSize" hidden><span class="bk-lbl">How many athletes?</span><div class="calc__n"><button class="step" type="button" data-sz="-1" aria-label="One fewer athlete">-</button><output id="bkN" aria-live="polite">' + GMIN + '</output><button class="step" type="button" data-sz="1" aria-label="One more athlete">+</button><span class="mute">athletes</span></div><p class="bk-hint">' + grpText + '. Group prices are per athlete.</p></div>' +
      '<div class="calc__out bk-price" id="bkPrice" hidden><div><b id="bkEach"></b><span>Each athlete</span></div><div><b id="bkTot"></b><span>Total per session</span></div></div>' + nav(1);
    var p2 = head(2, 'What do you want to <em>work on</em>?') + '<p class="bk-hint">Pick as many as you like.</p>' +
      '<div class="bk-focus" role="group" aria-label="What to work on">' + FOCUS.map(function (f) { return '<button type="button" class="bk-f" data-focus="' + f[0] + '" aria-pressed="false">' + f[1] + (f[2] ? '<small>' + f[2] + '</small>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="fld"><label for="bkNote">Anything the coach should know? <span class="bk-opt">optional</span></label><textarea id="bkNote" maxlength="400" placeholder="Goals, position, a recent injury"></textarea></div>' + nav(2);
    var p3 = head(3, 'Pick up to <em>3 times</em>') + '<p class="bk-hint">Tap times in order. Your first tap is your first choice.</p>' +
      '<div class="bk-avail">' + h.tag('Sample availability') + '<span>The open and taken times here are made up for this sample. The real calendar comes from the coaches\' schedules.</span></div>' +
      '<div class="bk-cal"><p class="bk-month" id="bkMonth"></p><div class="bk-days" id="bkDays" role="group" aria-label="Pick a day"></div></div>' +
      '<div><h3 class="bk-dayh" id="bkDayH"></h3><div class="bk-times" id="bkTimes" role="group" aria-labelledby="bkDayH"></div></div>' +
      '<div class="bk-picks"><h3 class="bk-sh">Your times <span id="bkPickN"></span></h3><ol id="bkPicks"></ol></div>' + nav(3);
    var p4 = head(4, 'Who is <em>training</em>?') +
      '<form class="form bk-form" id="bkForm" novalidate>' +
      '<div class="f2">' + h.field('Athlete name', 'athlete', 'text', { req: 1 }) + h.field('Grade', 'grade', 'select', { req: 1, options: h.GRADE_OPTS }) + '</div>' +
      '<div class="fld" id="bkOthers" hidden><label for="f_others">Others in the group <span class="bk-opt">optional</span></label><input id="f_others" name="others" type="text" maxlength="160" autocomplete="off" placeholder="Names, if you know them"></div>' +
      '<div class="f2">' + h.field('Parent or guardian name', 'parent', 'text', { req: 1, ac: 'name' }) + h.field('Cell phone', 'phone', 'tel', { req: 1, ac: 'tel' }) + '</div>' +
      h.field('Email', 'email', 'email', { req: 1, ac: 'email' }) + '<button type="submit" hidden tabindex="-1">Next</button></form>' + nav(4);
    var p5 = head(5, 'Check your <em>request</em>') + '<dl class="bk-rev" id="bkRev"></dl>' +
      '<div class="calc__out bk-price"><div><b id="bkEach2"></b><span>Each athlete</span></div><div><b id="bkTot2"></b><span>Total per session</span></div></div>' +
      '<p class="bk-hint">This is a request, not a booking. The office confirms one of your times and matches you with a coach.</p>' + nav(5) +
      '<p class="form__note">Sample site: this does not send anywhere yet.</p>';
    return h.top('Book training', 'Pick your <em>time</em>', 'Request an individual or small group session at Empire Gym. Choose what to work on and up to three times that work. The office confirms one and matches you with a coach.') +
      '<section class="sec bk"><div class="wrap">' +
      '<div class="bk-facts"><div><span>Where</span><b>' + D.gym.name + '</b><small>' + D.gym.street + ' ' + D.gym.city + '</small></div>' +
      '<div><span>Coaches in the gym</span><b>Weekdays 4 to 6 PM</b><small>All day Saturday and Sunday</small></div>' +
      '<div><span>Rates</span><b>$' + ind.each + ' individual</b><small>Small groups: ' + grpText + '</small></div></div>' +
      '<div class="bk-grid"><div class="bk-main" id="bkMain">' +
      '<ol class="bk-steps" id="bkSteps" aria-label="Steps">' + STEPS.map(function (s, i) { return '<li><button type="button" data-go="' + (i + 1) + '"><b>' + (i + 1) + '</b><span>' + s + '</span></button></li>'; }).join('') + '</ol>' +
      [p1, p2, p3, p4, p5].map(function (p, i) { return '<div class="bk-panel" data-panel="' + (i + 1) + '"' + (i ? ' hidden' : '') + '>' + p + '</div>'; }).join('') +
      '<div class="bk-done" id="bkDone" hidden></div>' +
      '</div><aside class="bk-sum" id="bkSum" aria-label="Your request so far"></aside></div>' +
      '</div></section>' +
      h.band('Questions about training?', 'Contact the office', 'contact.html');
  };

  /* ---------- drawing ---------- */
  function keepFocus(fn) {
    var a = document.activeElement, attr = null, v = null;
    if (a && a.closest && a.closest('#bkMain')) ['data-slot', 'data-day', 'data-up', 'data-rm'].some(function (n) { if (a.hasAttribute(n)) { attr = n; v = a.getAttribute(n); return true; } return false; });
    fn();
    if (attr) { var b = document.querySelector('#bkMain [' + attr + '="' + v + '"]'); if (b && !b.disabled) b.focus(); }
  }
  function drawType() {
    document.querySelectorAll('[data-type]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-type') === S.type ? 'true' : 'false'); });
    $('bkSize').hidden = S.type !== 'grp'; $('bkOthers').hidden = S.type !== 'grp';
    $('bkPrice').hidden = !S.type;
    var r = rate();
    $('bkN').textContent = S.size;
    $('bkEach').textContent = '$' + r.each; $('bkTot').textContent = '$' + r.each * S.size;
    document.querySelectorAll('[data-sz]').forEach(function (b) { var d = +b.getAttribute('data-sz'); b.disabled = d < 0 ? S.size <= GMIN : S.size >= GMAX; });
  }
  function drawFocus() { document.querySelectorAll('[data-focus]').forEach(function (b) { b.setAttribute('aria-pressed', S.focus.indexOf(b.getAttribute('data-focus')) >= 0 ? 'true' : 'false'); }); }
  function drawCal() {
    var days = dayList(), h = H(), months = [];
    days.forEach(function (d) { var m = ML[d.getMonth()] + ' ' + d.getFullYear(); if (months.indexOf(m) < 0) months.push(m); });
    $('bkMonth').textContent = months.join(' and ');
    $('bkDays').innerHTML = days.map(function (d) {
      var k = iso(d), open = openCount(d), has = S.picks.some(function (p) { return p.indexOf(k + '@') === 0; });
      return '<button type="button" class="bk-day' + (weekend(d) ? ' we' : '') + (has ? ' has' : '') + '" data-day="' + k + '" aria-pressed="' + (k === S.day) + '"' + (open ? '' : ' disabled') +
        ' aria-label="' + WDL[d.getDay()] + ', ' + ML[d.getMonth()] + ' ' + d.getDate() + ', ' + (open ? open + ' open' : 'full') + (has ? ', has one of your times' : '') + '"><small>' + WD[d.getDay()] + '</small><b>' + d.getDate() + '</b><i>' + (open ? open + ' open' : 'Full') + '</i></button>';
    }).join('');
    var sd = h.day(S.day);
    $('bkDayH').textContent = WDL[sd.getDay()] + ', ' + ML[sd.getMonth()] + ' ' + sd.getDate();
    $('bkTimes').innerHTML = hoursFor(sd).map(function (hr) {
      var k = S.day + '@' + hr, tk = taken(k), i = S.picks.indexOf(k);
      return '<button type="button" class="bk-time" data-slot="' + k + '" aria-pressed="' + (i >= 0) + '"' + (tk ? ' disabled' : '') + '><b>' + hhmm(hr) + '</b><small>' + (tk ? 'Taken' : i >= 0 ? h.ord(i + 1) + ' choice' : 'Open') + '</small></button>';
    }).join('');
  }
  function drawPicks() {
    var h = H();
    $('bkPickN').textContent = S.picks.length + ' of ' + MAX_PICKS;
    $('bkPicks').innerHTML = S.picks.length ? S.picks.map(function (k, i) {
      return '<li><span class="bk-rank">' + h.ord(i + 1) + '</span><b>' + label(k) + '</b>' +
        (i ? '<button type="button" class="bk-ico" data-up="' + i + '" aria-label="Move ' + label(k) + ' up">&uarr;</button>' : '<span class="bk-ico bk-ico--sp" aria-hidden="true"></span>') +
        '<button type="button" class="bk-ico" data-rm="' + i + '" aria-label="Remove ' + label(k) + '">X</button></li>';
    }).join('') : '<li class="bk-none">No times yet. Tap an open time above.</li>';
  }
  function formVals() { var f = $('bkForm').elements, o = {}; FIELDS.concat(['others']).forEach(function (n) { o[n] = String(f[n].value || '').trim(); }); return o; }
  function drawReview() {
    var h = H(), r = rate(), v = formVals();
    var rows = [
      ['Session', sessionText(), 1],
      ['Focus', esc(focusNames().join(', ')) + (S.note.trim() ? '<br><span class="mute">' + esc(S.note.trim()) + '</span>' : ''), 2],
      ['Times', '<ol>' + S.picks.map(function (k, i) { return '<li><b>' + h.ord(i + 1) + '</b>' + label(k, true) + '</li>'; }).join('') + '</ol>', 3],
      ['Athlete', esc(v.athlete) + ', ' + esc(gradeText(v.grade)) + (S.type === 'grp' && v.others ? '<br><span class="mute">With ' + esc(v.others) + '</span>' : ''), 4],
      ['Parent', esc(v.parent) + '<br>' + esc(v.phone) + '<br>' + esc(v.email), 4]
    ];
    $('bkRev').innerHTML = rows.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd><button type="button" class="btn btn--line btn--sm" data-go="' + x[2] + '" aria-label="Change ' + x[0].toLowerCase() + '">Change</button></div>'; }).join('');
    $('bkEach2').textContent = '$' + r.each; $('bkTot2').textContent = '$' + r.each * S.size;
  }
  function drawSum() {
    var r = rate(), h = H();
    function row(t, d) { return '<div><dt>' + t + '</dt><dd>' + d + '</dd></div>'; }
    $('bkSum').innerHTML = '<p class="bk-k">' + (S.sent ? 'Request saved' : 'Your request so far') + '</p><dl>' +
      row('Session', S.type ? sessionText() : '<span class="mute">Not picked yet</span>') +
      row('Focus', S.focus.length ? esc(focusNames().join(', ')) : '<span class="mute">Not picked yet</span>') +
      row('Times', S.picks.length ? '<ol>' + S.picks.map(function (k, i) { return '<li>' + h.ord(i + 1) + ': ' + label(k) + '</li>'; }).join('') + '</ol>' : '<span class="mute">None yet</span>') + '</dl>' +
      (S.type ? '<div class="bk-sum__p"><b>$' + r.each * S.size + '</b><span>' + (S.size > 1 ? '$' + r.each + ' each, ' + S.size + ' athletes' : 'Per session') + '</span></div>' : '<p class="bk-hint">Individual $' + D.rates[0].each + '. Small groups from $' + D.rates[D.rates.length - 1].each + ' each.</p>');
  }
  function draw() {
    document.querySelectorAll('.bk-panel').forEach(function (p) { p.hidden = S.sent || +p.getAttribute('data-panel') !== S.step; });
    $('bkSteps').hidden = S.sent;
    document.querySelectorAll('#bkSteps [data-go]').forEach(function (b) {
      var n = +b.getAttribute('data-go');
      if (n === S.step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('done', n < S.reached || (n < S.step));
      b.disabled = n > S.reached;
    });
    drawType(); drawFocus(); drawCal(); drawPicks();
    if (S.step === 5) drawReview();
    drawSum();
  }

  /* ---------- checks ---------- */
  function fieldErr(n, v) {
    if (n === 'athlete' || n === 'parent') return v.length >= 2 ? '' : 'Please add a name.';
    if (n === 'grade') return v ? '' : 'Pick a grade.';
    if (n === 'phone') { var d = v.replace(/\D/g, ''); return d.length === 10 || (d.length === 11 && d.charAt(0) === '1') ? '' : 'A 10 digit cell number, please.'; }
    if (n === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the email address.';
    return '';
  }
  function showField(n, msg) {
    var el = $('f_' + n), e = $('be_' + n); if (!el || !e) return;
    e.textContent = msg; e.hidden = !msg; el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) el.setAttribute('aria-describedby', 'be_' + n); else el.removeAttribute('aria-describedby');
  }
  function check(step, quiet) {
    if (step === 1) return S.type ? '' : 'Pick individual or small group.';
    if (step === 2) return S.focus.length ? '' : 'Pick at least one thing to work on.';
    if (step === 3) return S.picks.length ? '' : 'Pick at least one time.';
    if (step === 4) {
      var v = formVals(), bad = 0;
      FIELDS.forEach(function (n) { var m = fieldErr(n, v[n]); if (m) bad++; if (!quiet) showField(n, m); });
      return bad ? 'Check the fields marked above.' : '';
    }
    return '';
  }
  function msg(step, text) { var m = $('bkMsg' + step); if (m) { m.textContent = text || ''; m.hidden = !text; } }

  /* ---------- moving between steps ---------- */
  function scrollToMain() {
    var hd = document.querySelector('.hd'), el = $('bkMain'), y = el.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 80) - 14;
    if (Math.abs(window.pageYOffset - y) > 8) window.scrollTo(0, Math.max(0, y));
  }
  function go(n) {
    if (n < 1 || n > STEPS.length) return;
    for (var k = 1; k < n; k++) { if (check(k, true)) { n = k; break; } }
    S.step = n; S.reached = Math.max(S.reached, n);
    draw(); scrollToMain();
    var hh = document.querySelector('.bk-panel[data-panel="' + n + '"] .bk-h'); if (hh) { try { hh.focus({ preventScroll: true }); } catch (e) { hh.focus(); } }
  }
  function next() {
    var err = check(S.step, false); msg(S.step, err);
    if (err) {
      var bad = S.step === 4 ? document.querySelector('#bkForm [aria-invalid="true"]') : null;
      if (bad) bad.focus(); else $('bkMsg' + S.step).scrollIntoView({ block: 'center' });
      return;
    }
    go(S.step + 1);
  }
  function send() {
    for (var k = 1; k <= 4; k++) { var err = check(k, false); if (err) { go(k); msg(k, err); return; } }
    var r = rate(), v = formVals(), h = H();
    var o = { kind: 'training-request', at: new Date().toISOString(), session: S.type === 'ind' ? 'Individual' : 'Small group', athletes: S.size, perAthlete: '$' + r.each, total: '$' + (r.each * S.size), focus: focusNames(), note: S.note.trim(), times: S.picks.map(function (k) { return plain(label(k, true)); }), _slots: S.picks.slice(), athlete: v.athlete, grade: v.grade, others: S.type === 'grp' ? v.others : '', parent: v.parent, phone: v.phone, email: v.email };
    try { var box = JSON.parse(localStorage.getItem('eh_inbox') || '[]'); if (!Array.isArray(box)) box = []; box.push(o); localStorage.setItem('eh_inbox', JSON.stringify(box)); } catch (e) { }
    S.sent = true;
    var done = $('bkDone');
    done.innerHTML = '<div class="sent bk-sent" role="status" tabindex="-1"><b>Got it.</b><span>Your training request is in. Your times, in order:</span>' +
      '<ol class="bk-done__t">' + S.picks.map(function (k, i) { return '<li><em>' + h.ord(i + 1) + ' choice</em>' + label(k, true) + '</li>'; }).join('') + '</ol>' +
      '<span>' + sessionText() + ' for ' + esc(v.athlete) + ': $' + r.each + (S.size > 1 ? ' each, $' + r.each * S.size + ' total' : '') + ' per session.</span>' +
      '<span class="mute" style="font-size:14px">Sample site: nothing was sent. On the real site this lands with the Empire office, and they confirm one of these times.</span>' +
      '<div class="row" style="margin-top:8px"><button type="button" class="btn btn--line" data-again>Start another request</button></div></div>';
    done.hidden = false; draw(); scrollToMain();
    var sb = done.querySelector('.bk-sent'); try { sb.focus({ preventScroll: true }); } catch (e) { sb.focus(); }
  }
  function firstOpenDay() { var d = dayList().filter(function (x) { return openCount(x) > 0; })[0] || dayList()[0]; return iso(d); }

  /* ---------- wiring ---------- */
  X.init.push(function (page) {
    if (page !== 'book') return;
    reset(); S.day = firstOpenDay();
    FIELDS.forEach(function (n) { var el = $('f_' + n); if (el) { var p = document.createElement('p'); p.className = 'bk-err'; p.id = 'be_' + n; p.hidden = true; el.parentNode.appendChild(p); } });
    var form = $('bkForm');
    form.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    form.addEventListener('input', function (e) { var n = e.target.name; if (FIELDS.indexOf(n) >= 0 && !$('be_' + n).hidden) showField(n, fieldErr(n, String(e.target.value || '').trim())); });
    form.addEventListener('focusout', function (e) { var n = e.target.name; if (FIELDS.indexOf(n) >= 0 && String(e.target.value || '').trim()) showField(n, fieldErr(n, String(e.target.value).trim())); });
    $('bkNote').addEventListener('input', function (e) { S.note = e.target.value; });
    $('bkMain').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      var a;
      if ((a = b.getAttribute('data-type'))) { S.type = a; S.size = a === 'ind' ? 1 : Math.max(GMIN, S.size); msg(1, ''); draw(); return; }
      if ((a = b.getAttribute('data-sz'))) { S.size = Math.max(GMIN, Math.min(GMAX, S.size + +a)); draw(); return; }
      if ((a = b.getAttribute('data-focus'))) { var fi = S.focus.indexOf(a); if (fi >= 0) S.focus.splice(fi, 1); else S.focus.push(a); msg(2, ''); draw(); return; }
      if ((a = b.getAttribute('data-day'))) { S.day = a; keepFocus(drawCal); return; }
      if ((a = b.getAttribute('data-slot'))) {
        var si = S.picks.indexOf(a);
        if (si >= 0) { S.picks.splice(si, 1); msg(3, ''); }
        else if (S.picks.length >= MAX_PICKS) { msg(3, 'You have ' + MAX_PICKS + ' times. Remove one to pick a different time.'); return; }
        else { S.picks.push(a); msg(3, ''); }
        keepFocus(function () { drawCal(); drawPicks(); }); drawSum(); return;
      }
      if ((a = b.getAttribute('data-up'))) { var ui = +a, t = S.picks[ui - 1]; S.picks[ui - 1] = S.picks[ui]; S.picks[ui] = t; keepFocus(function () { drawCal(); drawPicks(); }); drawSum(); return; }
      if ((a = b.getAttribute('data-rm'))) { S.picks.splice(+a, 1); msg(3, ''); keepFocus(function () { drawCal(); drawPicks(); }); drawSum(); return; }
      if (b.hasAttribute('data-next')) return next();
      if (b.hasAttribute('data-back')) return go(S.step - 1);
      if ((a = b.getAttribute('data-go'))) return go(+a);
      if (b.id === 'bkSend') return send();
      if (b.hasAttribute('data-again')) {
        reset(); S.day = firstOpenDay(); form.reset(); $('bkNote').value = ''; FIELDS.forEach(function (n) { showField(n, ''); });
        [1, 2, 3, 4, 5].forEach(function (n) { msg(n, ''); }); $('bkDone').hidden = true; $('bkDone').innerHTML = ''; go(1);
      }
    });
    draw();
  });
})();
