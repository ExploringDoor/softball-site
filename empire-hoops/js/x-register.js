/* Empire Basketball sample: register.html, a step by step sign up on one page.
   Saves a draft on this device as you go (eh_reg_draft). On finish it keeps the full record in eh_regs
   and a short one in eh_inbox for the coach desk. Sample only: nothing is sent and no payment is taken. */
(function () {
  var X = window.EYA_X; if (!X) return;
  var KEY = 'eh_reg_draft', REGS = 'eh_regs', INBOX = 'eh_inbox';
  var SIZES = ['YXS', 'YS', 'YM', 'YL', 'AS', 'AM', 'AL', 'AXL'];
  var EM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var FLOWS = {
    tryout: ['program', 'athlete', 'home', 'uniform', 'family', 'agree', 'review', 'pay'],
    dribblers: ['program', 'athlete', 'home', 'family', 'agree', 'review', 'pay'],
    bootcamp: ['program', 'athlete', 'family', 'review']
  };
  var NAMES = { program: 'Program', athlete: 'Athlete', home: 'Home', uniform: 'Uniform', family: 'Parent', agree: 'Agreements', review: 'Review', pay: 'Payment' };
  var FIELDS = {
    program: { tryout: ['season'], dribblers: ['sess'], bootcamp: ['days'] },
    athlete: { tryout: ['first', 'last', 'bday', 'div', 'area'], dribblers: ['first', 'last', 'bday', 'dgrade', 'rev'], bootcamp: ['first', 'last', 'bgrade'] },
    home: ['street', 'line2', 'city', 'state', 'zip'],
    uniform: ['uni', 'uninum', 'jersey', 'shorts'],
    family: ['pname', 'email', 'email2', 'phone'],
    agree: ['media', 'risk', 'initials', 'notes'],
    pay: ['pay']
  };
  var KEEP = ['pname', 'email', 'email2', 'phone', 'street', 'line2', 'city', 'state', 'zip', 'initials', 'season', 'sess', 'days', 'area'];
  var PAY = { card: 'Card', apple: 'Apple Pay', google: 'Google Pay', later: 'Pay later at the gym' };
  var WK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  var H, D, form, S = { p: '', step: 0, d: {} }, ret = false, resumed = false, jumped = false, lastRec = null, lastEv = null, savedAt = null, saveOk = true;

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(k, fb) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function longDay(s) { return WK[H.day(s).getDay()] + ', ' + H.fmt(s); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function str(v) { return String(v == null ? '' : v).trim(); }
  function digits(s) { var x = String(s || '').replace(/\D/g, ''); return x.length === 11 && x.charAt(0) === '1' ? x.slice(1) : x; }
  function $(id) { return document.getElementById(id); }
  function flow() { var f = FLOWS[S.p] || FLOWS.tryout; return H && waitlisted() ? f.filter(function (k) { return k !== 'pay'; }) : f; }
  function fieldsFor(step) { var f = FIELDS[step]; return !f ? [] : Array.isArray(f) ? f : (f[S.p] || []); }
  function age(b) { var d = /^\d{4}-\d{2}-\d{2}$/.test(b) ? H.day(b) : null, t = H.today(); if (!d || isNaN(d)) return null; var a = t.getFullYear() - d.getFullYear(); if (t.getMonth() < d.getMonth() || (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())) a--; return a; }

  /* ---------- program data, read from window.EYA ---------- */
  function progs() {
    var w = D.winterTryout, L = D.dribblers;
    return {
      tryout: { name: 'Travel tryout', line: 'Boys 2nd to 8th grade, girls 4th grade to high school.', price: money(w.fee), unit: w.feeNote, jump: money(w.fee), pic: 'defense' },
      dribblers: { name: 'Little Dribblers', line: L.grades + ' grade, ' + L.day + ' ' + L.time + '.', price: money(L.price), unit: 'Per session, reversible included', jump: money(L.price) + ' a session', pic: 'clinic-floor' },
      bootcamp: { name: 'Holiday boot camp', line: 'Grades 2 to 8 at Empire Gym on school holidays.', price: 'Hold a spot', unit: 'Fee set per camp, $85 for Columbus Day 2026. Pay when the date is confirmed.', jump: 'Hold a spot', pic: 'training' }
    };
  }
  function seasons() {
    var w = D.winterTryout, sp = D.springTryout, t = H.today(), y = t.getMonth() >= 6 ? t.getFullYear() + 1 : t.getFullYear();
    var out = [{ id: 'winter', name: 'Winter tryout', when: w.label, date: w.date, fee: w.fee, slots: w.slots, who: 'Boys 2nd to 8th grade.', boys: true }];
    out.push(sp && sp.date ? { id: 'spring', name: 'Spring ' + y + ' tryout', when: sp.label, date: sp.date, fee: sp.fee || w.fee, slots: sp.slots || null, who: 'Boys and girls.' }
      : { id: 'spring', name: 'Spring ' + y + ' tryout', when: 'Dates not posted yet', date: null, fee: w.fee, slots: null, who: 'Boys and girls.', sampleFee: true });
    out.forEach(function (s) { s.closed = !!s.date && t > H.day(s.date); });
    return out;
  }
  function season() { var id = S.d.season; return seasons().filter(function (s) { return s.id === id && !s.closed; })[0] || null; }
  function divisions(s) {
    var b = ['2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(function (g) { return 'Boys ' + g + ' grade'; });
    var g = ['4th', '5th', '6th', '7th', '8th'].map(function (x) { return 'Girls ' + x + ' grade'; }).concat(['Girls high school']);
    return s && s.boys ? b : b.concat(g);
  }
  function slotFor(s, div) {
    if (!s || !s.slots || !div) return null;
    var m = /(\d)(st|nd|rd|th)/.exec(div), n = m ? +m[1] : 9;
    return s.slots[n <= 3 ? 0 : n <= 5 ? 1 : 2] || null;
  }
  function sessState(s) { var t = H.today(); return t < H.day(s.start) ? 'next' : t > H.day(s.end) ? 'done' : 'now'; }
  function chosenSess() { var c = S.d.sess || []; return D.dribblers.sessions.filter(function (s) { return c.indexOf(s.n) >= 0 && sessState(s) !== 'done'; }); }
  function nthMonday(y, m, n) { var first = new Date(y, m, 1).getDay(); return new Date(y, m, 1 + ((8 - first) % 7) + (n - 1) * 7); }
  function holidays() {
    if (OPS()) return OPS().holidays();
    var t = H.today(), y = t.getFullYear(), out = [];
    [['mlk', 'MLK Day', function (yy) { return nthMonday(yy, 0, 3); }], ['pres', 'Presidents\' Day', function (yy) { return nthMonday(yy, 1, 3); }],
      ['col', 'Columbus Day', function (yy) { return nthMonday(yy, 9, 2); }], ['vet', 'Veterans Day', function (yy) { return new Date(yy, 10, 11); }]].forEach(function (x) {
      var d = x[2](y); if (d < t) d = x[2](y + 1);
      out.push({ id: x[0] + d.getFullYear(), name: x[1], iso: iso(d) });
    });
    return out.sort(function (a, b) { return a.iso < b.iso ? -1 : 1; });
  }
  function chosenDays() { var c = S.d.days || []; return holidays().filter(function (x) { return c.indexOf(x.id) >= 0; }); }
  /* spots, waitlists and closed programs come from the Front Office (js/x-ops.js) */
  function OPS() { return window.EYA_OPS; }
  function spot(pid) { var o = OPS(); return o ? o.program(pid) : null; }
  function spotTag(pid) { var p = spot(pid); if (!p) return H.tag('Open'); return p.state === 'closed' ? H.tag('Closed', true) : p.state === 'waitlist' ? H.tag('Full, join the waitlist') : p.state === 'full' ? H.tag('Full', true) : H.tag(p.left <= 10 ? 'Only ' + p.left + (p.left === 1 ? ' spot' : ' spots') + ' left' : p.left + ' spots left'); }
  function spotOff(pid) { var p = spot(pid); return !!p && (p.state === 'closed' || p.state === 'full'); }
  function chosenIds() { var s = S.p === 'tryout' ? season() : null; return S.p === 'tryout' ? (s ? ['tryout-' + s.id] : []) : S.p === 'dribblers' ? chosenSess().map(function (x) { return 'dribblers-' + x.n; }) : S.p === 'bootcamp' ? chosenDays().map(function (x) { return 'bootcamp-' + x.id; }) : []; }
  function waitIds() { return chosenIds().filter(function (id) { var p = spot(id); return p && p.state === 'waitlist'; }); }
  function waitlisted() { var c = chosenIds(), w = waitIds(); return c.length > 0 && w.length === c.length; }
  function total() {
    if (S.p === 'tryout') { var s = season(); return s ? s.fee : D.winterTryout.fee; }
    if (S.p === 'dribblers') return D.dribblers.price * chosenSess().length;
    return 0;
  }
  function totalText() { return waitlisted() ? '$0 now' : S.p === 'bootcamp' ? 'Pay later' : S.p === 'dribblers' && !chosenSess().length ? '' : money(total()); }
  function what() {
    if (S.p === 'tryout') { var s = season(); return s ? s.name + (s.date ? ', ' + s.when : ', date to come') : ''; }
    if (S.p === 'dribblers') return chosenSess().map(function (s) { return 'Session ' + s.n; }).join(', ');
    if (S.p === 'bootcamp') return chosenDays().map(function (x) { return x.name; }).join(', ');
    return '';
  }
  function defaults() {
    if (!S.d.state) S.d.state = 'NY';
    if (S.p === 'tryout' && !season()) { var open = seasons().filter(function (s) { return !s.closed; }); S.d.season = open.length === 1 ? open[0].id : ''; }
  }

  /* ---------- markup builders ---------- */
  function err(n) { return '<p class="reg__err" id="e_' + n + '" hidden></p>'; }
  function head(h2, sub) { return '<div class="reg__head"><h2 class="reg__h" id="regh" tabindex="-1">' + h2 + '</h2>' + (sub ? '<p class="reg__lede">' + sub + '</p>' : '') + '</div>'; }
  function fld(label, name, type, o) {
    o = o || {}; var id = 'r_' + name, v = S.d[name] == null ? '' : S.d[name], inner;
    var a = ' id="' + id + '" name="' + name + '" aria-describedby="' + (o.hint ? 'h_' + name + ' ' : '') + 'e_' + name + '"' + (o.req ? ' required' : '') + (o.ac ? ' autocomplete="' + o.ac + '"' : '') + (o.attrs || '');
    if (type === 'select') inner = '<select' + a + '><option value="">Choose one</option>' + o.options.map(function (x) { return '<option' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>';
    else if (type === 'textarea') inner = '<textarea' + a + '>' + esc(v) + '</textarea>';
    else inner = '<input' + a + ' type="' + type + '" value="' + esc(v) + '">';
    return '<div class="fld' + (o.cls ? ' ' + o.cls : '') + '"' + (o.when ? ' data-when="' + o.when + '"' : '') + '><label for="' + id + '">' + label + (o.req ? '' : ' <span class="reg__opt">Optional</span>') + '</label>' +
      (o.hint ? '<p class="reg__hint" id="h_' + name + '">' + o.hint + '</p>' : '') + inner + err(name) + '</div>';
  }
  function opts(name, type, list, o) {
    o = o || {}; var cur = o.cur !== undefined ? o.cur : S.d[name];
    return '<fieldset class="reg__set" id="g_' + name + '"' + (o.when ? ' data-when="' + o.when + '"' : '') + '><legend' + (o.hideLegend ? ' class="vh"' : '') + '>' + o.legend + '</legend>' + (o.hint ? '<p class="reg__hint">' + o.hint + '</p>' : '') +
      '<div class="opts' + (o.kind ? ' opts--' + o.kind : '') + '">' + list.map(function (x) {
        var on = !x.off && (type === 'radio' ? cur === x.v : (cur || []).indexOf(x.v) >= 0);
        return '<label class="opt' + (o.kind ? ' opt--' + o.kind : '') + '"><input class="opt__in" type="' + type + '" name="' + name + '" value="' + esc(x.v) + '"' + (on ? ' checked' : '') + (x.off ? ' disabled' : '') + ' aria-describedby="e_' + name + '"><span class="opt__b">' + x.html + '</span></label>';
      }).join('') + '</div>' + err(name) + '</fieldset>';
  }
  function ob(title, sub, tagH, right) { return '<span class="opt__k" aria-hidden="true"></span><span class="opt__t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + (tagH || '') + '</span>' + (right ? '<span class="opt__r">' + right + '</span>' : ''); }
  function fact(x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }

  /* ---------- the steps ---------- */
  var ST = {};
  ST.program = function () {
    var P = progs();
    return head('What are you <em>signing up</em> for?', 'Tap one. You can switch any time before you finish.') +
      opts('p', 'radio', ['tryout', 'dribblers', 'bootcamp'].map(function (k) {
        var x = P[k];
        return { v: k, html: '<span class="opt__pic">' + H.img(x.pic, '', true) + '</span><span class="opt__t"><b>' + x.name + '</b><small>' + x.line + '</small></span><span class="opt__r"><b>' + x.price + '</b><small>' + x.unit + '</small></span>' };
      }), { legend: 'Program', hideLegend: 1, kind: 'prog', cur: S.p }) +
      '<div id="regsub" class="reg__sub">' + subHtml() + '</div>';
  };
  function subHtml() {
    var L = D.dribblers;
    if (S.p === 'tryout') {
      var list = seasons(), w = list[0], sp = list[1];
      return opts('season', 'radio', list.map(function (s) {
        var pid = 'tryout-' + s.id, has = !s.closed && spot(pid), t = s.closed ? H.tag('Held', true) : has ? spotTag(pid) : s.date ? H.tag('Open') : H.tag('Taking sign ups');
        return { v: s.id, off: s.closed || spotOff(pid), html: ob(s.name, (s.closed ? 'Held ' : '') + s.when + '. ' + s.who, t, money(s.fee)) };
      }), { legend: 'Which tryout?' }) +
        (w.closed ? '<p class="reg__hint">Missed Winter? <a href="' + H.sms(D.office.text) + '">Text ' + D.office.text + '</a>. Players on a Fall roster do not need to try out for Winter.</p>' : '') +
        (!sp.date ? '<p class="reg__hint">Every athlete tries out for Spring. Dates usually go up in late January and we email them to you. The ' + money(sp.fee) + ' fee here is the Winter fee, shown as a sample.</p>' : '');
    }
    if (S.p === 'dribblers') {
      return opts('sess', 'checkbox', L.sessions.map(function (s) {
        var st = sessState(s), pid = 'dribblers-' + s.n, t = st === 'done' ? H.tag('Finished', true) : spotTag(pid);
        return { v: s.n, off: st === 'done' || spotOff(pid), html: ob('Session ' + s.n, H.fmt(s.start) + ' to ' + H.fmt(s.end) + (st === 'now' ? ', started ' + H.fmt(s.start).replace(/, \d{4}$/, '') : ''), t, money(L.price)) };
      }), { legend: 'Which sessions?', hint: 'Pick one or more. ' + money(L.price) + ' each, reversible included. ' + L.day + ', ' + L.time + ' at ' + D.gym.name + '.' }) +
        '<p class="reg__hint">Sessions include built in breaks and holidays. Exact dates are sent when you register.</p>';
    }
    if (S.p === 'bootcamp') {
      return opts('days', 'checkbox', holidays().map(function (x) { var pid = 'bootcamp-' + x.id; return { v: x.id, off: spotOff(pid), html: ob(x.name, longDay(x.iso), spotTag(pid)) }; }),
        { legend: 'Which days?', hint: 'Grades 2 to 8, split by age, at ' + D.gym.name + '. Times go up on Instagram a few weeks before each camp. Pick the days you want and the office will hold a spot.' });
    }
    return '';
  }
  ST.athlete = function () {
    var t = H.today(), mm = ' min="' + (t.getFullYear() - 20) + '-01-01" max="' + iso(t) + '"';
    var who = S.p === 'tryout' ? 'Who is <em>trying out?</em>' : S.p === 'dribblers' ? 'Who is <em>dribbling?</em>' : 'Who is <em>coming?</em>';
    var out = head(who, '') + '<div class="f2">' + fld('Athlete first name', 'first', 'text', { req: 1, attrs: ' autocapitalize="words" autocomplete="off"' }) + fld('Athlete last name', 'last', 'text', { req: 1, attrs: ' autocapitalize="words" autocomplete="off"' }) + '</div>';
    if (S.p === 'tryout') out += '<div class="f2">' + fld('Birthday', 'bday', 'date', { req: 1, attrs: mm }) + fld('Age division', 'div', 'select', { req: 1, options: divisions(season()), hint: 'The grade your athlete is in this school year.' }) + '</div><div id="regslot" aria-live="polite">' + slotHtml() + '</div>' +
      opts('area', 'radio', ['Nassau', 'Suffolk', 'Either'].map(function (a) { return { v: a, html: ob(a === 'Either' ? 'Either one works' : a + ' County') }; }), { legend: 'Where would practices work best? Optional', hint: 'Empire teams practice in Nassau and Suffolk. This helps the office place teams.', kind: 'area' });
    if (S.p === 'dribblers') out += '<div class="f2">' + fld('Birthday', 'bday', 'date', { req: 1, attrs: mm }) + fld('Grade', 'dgrade', 'select', { req: 1, options: ['Kindergarten', '1st grade', '2nd grade'] }) + '</div>' +
      opts('rev', 'radio', SIZES.map(function (z) { return { v: z, html: z }; }), { legend: 'Reversible size', kind: 'size' }) + '<p class="reg__hint">Y is youth, A is adult. YM is youth medium, AXL is adult extra large.</p>';
    if (S.p === 'bootcamp') out += fld('Grade this school year', 'bgrade', 'select', { req: 1, options: ['2nd grade', '3rd grade', '4th grade', '5th grade', '6th grade', '7th grade', '8th grade'] });
    return out;
  };
  function slotHtml() {
    var s = season(); if (!s) return '';
    var sl = slotFor(s, S.d.div);
    if (sl) return '<div class="slots"><div class="slot"><b>Your time</b><span class="t">' + sl.time + '</span><small>' + s.when + ' at ' + D.gym.name + '</small></div></div>';
    if (!s.slots) return '<p class="reg__hint">Your time slot comes by email with the ' + s.name.replace(' tryout', '') + ' date.</p>';
    return '';
  }
  ST.home = function () {
    return head('Where do you <em>live?</em>', 'The athlete\'s home address.') +
      fld('Street address', 'street', 'text', { req: 1, ac: 'address-line1' }) +
      fld('Apt, unit or line 2', 'line2', 'text', { ac: 'address-line2' }) +
      '<div class="f3">' + fld('City or town', 'city', 'text', { req: 1, ac: 'address-level2' }) + fld('State', 'state', 'text', { req: 1, ac: 'address-level1', attrs: ' maxlength="2" autocapitalize="characters"' }) + fld('Zip', 'zip', 'text', { req: 1, ac: 'postal-code', attrs: ' inputmode="numeric" maxlength="10"' }) + '</div>';
  };
  ST.uniform = function () {
    return head('Uniform and <em>sizes</em>', 'Every tryout includes a practice jersey.') +
      opts('uni', 'radio', [{ v: 'have', html: ob('I already have a new uniform', 'Played on an Empire team from Spring 2025 or after.') }, { v: 'need', html: ob('I will need a new uniform') }], { legend: 'Uniform' }) +
      fld('Current uniform number', 'uninum', 'text', { req: 1, when: 'uni=have', cls: 'fld--num', attrs: ' inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off"' }) +
      opts('jersey', 'radio', SIZES.map(function (z) { return { v: z, html: z }; }), { legend: 'Jersey size', kind: 'size' }) +
      opts('shorts', 'radio', SIZES.map(function (z) { return { v: z, html: z }; }), { legend: 'Short size', kind: 'size' }) +
      '<p class="reg__hint">Y is youth, A is adult. YM is youth medium, AXL is adult extra large.</p>';
  };
  ST.family = function () {
    var hint = S.p === 'tryout' ? 'Tryout results are emailed, so use one you check.' : S.p === 'dribblers' ? 'Exact session dates are emailed, so use one you check.' : 'Boot camp times are emailed when they go up.';
    return head('How do we <em>reach you?</em>', '') +
      fld('Parent or guardian name', 'pname', 'text', { req: 1, ac: 'name', attrs: ' autocapitalize="words"' }) +
      fld('Parent or guardian email', 'email', 'email', { req: 1, ac: 'email', hint: hint, attrs: ' inputmode="email" autocapitalize="off" spellcheck="false"' }) +
      fld('Second parent email', 'email2', 'email', { hint: 'We copy them on every email.', attrs: ' inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="off"' }) +
      fld('Parent cell phone', 'phone', 'tel', { req: 1, ac: 'tel', attrs: ' inputmode="tel"' });
  };
  ST.agree = function () {
    return head('Two quick <em>agreements</em>', 'The short version, in plain words. ' + H.tag('Sample wording', true)) +
      '<div class="reg__doc"><h3>Photos and video</h3><p>Empire takes photos and video at tryouts, practices and games, and may share them on its website and social media.</p></div>' +
      opts('media', 'radio', [{ v: 'yes', html: ob('Yes, that is fine') }, { v: 'no', html: ob('No, please leave my athlete out') }], { legend: 'OK to use photos of your athlete?' }) +
      '<div class="reg__doc"><h3>Playing basketball</h3><p>Basketball is a physical sport and injuries can happen. My athlete is healthy enough to play, I accept the normal risks, and my athlete will follow Empire staff and gym rules. If my athlete is hurt and I cannot be reached, Empire staff may get emergency care.</p></div>' +
      '<div class="reg__set" id="g_risk"><label class="opt"><input class="opt__in" type="checkbox" name="risk" value="yes"' + (S.d.risk ? ' checked' : '') + ' aria-describedby="e_risk"><span class="opt__b">' + ob('I have read this and agree') + '</span></label>' + err('risk') + '</div>' +
      fld('Parent or guardian initials', 'initials', 'text', { req: 1, cls: 'fld--init', hint: 'Your initials sign both of these.', attrs: ' maxlength="4" autocapitalize="characters" autocomplete="off"' }) +
      fld('Special notes', 'notes', 'textarea', { hint: 'Injuries, allergies, or anything the coaches should know.' });
  };
  ST.review = function () {
    var F = flow(), groups = [['program', 'Program'], ['athlete', 'Athlete'], ['home', 'Home'], ['uniform', 'Uniform'], ['family', 'Parent'], ['agree', 'Agreements']];
    return head('Check it <em>over</em>', 'Tap Edit to fix anything.') +
      groups.filter(function (g) { return F.indexOf(g[0]) >= 0; }).map(function (g) {
        return '<div class="rv"><div class="rv__h"><h3>' + g[1] + '</h3><button class="btn btn--line btn--sm" type="button" data-go="' + F.indexOf(g[0]) + '" aria-label="Edit ' + g[1] + '">Edit</button></div><ul class="facts">' + rvRows(g[0]).map(fact).join('') + '</ul></div>';
      }).join('') +
      (waitlisted() ? '<p class="reg__wl">This one is full, so you are joining the waitlist. No charge until a spot opens, and the office emails you when one does.</p>' : '') +
      '<div class="reg__total"><span>' + (S.p === 'bootcamp' ? 'Fee' : 'Total') + '</span><b>' + totalText() + '</b></div>';
  };
  function rvRows(k) {
    var d = S.d, r = [];
    if (k === 'program') {
      r.push(['Program', progs()[S.p].name]);
      if (S.p === 'tryout' && season()) r.push(['Tryout', esc(what())]);
      if (S.p === 'dribblers') chosenSess().forEach(function (s) { r.push(['Session ' + s.n, H.fmt(s.start) + ' to ' + H.fmt(s.end)]); });
      if (S.p === 'bootcamp') chosenDays().forEach(function (x) { r.push([x.name, longDay(x.iso)]); });
    }
    if (k === 'athlete') {
      r.push(['Name', esc(str(d.first) + ' ' + str(d.last))]);
      if (S.p !== 'bootcamp' && age(d.bday) !== null) r.push(['Birthday', H.fmt(d.bday)]);
      if (S.p === 'tryout') { r.push(['Division', esc(d.div)]); if (d.area) r.push(['Practice area', esc(d.area)]); }
      if (S.p === 'dribblers') r.push(['Grade', esc(d.dgrade)], ['Reversible', esc(d.rev)]);
      if (S.p === 'bootcamp') r.push(['Grade', esc(d.bgrade)]);
    }
    if (k === 'home') r.push(['Address', [str(d.street), str(d.line2), str(d.city) + ', ' + str(d.state).toUpperCase() + ' ' + str(d.zip)].filter(Boolean).map(esc).join('<br>')]);
    if (k === 'uniform') r.push(['Uniform', d.uni === 'have' ? 'Has a new uniform, number ' + esc(str(d.uninum)) : 'Needs a new uniform'], ['Sizes', 'Jersey ' + esc(d.jersey) + ', shorts ' + esc(d.shorts)]);
    if (k === 'family') { r.push(['Parent', esc(str(d.pname))], ['Email', esc(str(d.email))]); if (str(d.email2)) r.push(['2nd email', esc(str(d.email2))]); r.push(['Phone', esc(str(d.phone))]); }
    if (k === 'agree') { r.push(['Photos', d.media === 'yes' ? 'OK to use' : 'Leave my athlete out'], ['Risk', 'Agreed, initials ' + esc(str(d.initials).toUpperCase())]); if (str(d.notes)) r.push(['Notes', esc(str(d.notes)).replace(/\n/g, '<br>')]); }
    return r;
  }
  ST.pay = function () {
    var P = progs()[S.p];
    return head('Pay and <em>finish</em>', esc(P.name + ' for ' + str(S.d.first) + '. ' + what() + '.')) +
      '<div class="reg__pay">' + H.tag('Sample checkout') +
      '<div class="reg__total"><span>Total due</span><b>' + totalText() + '</b></div>' +
      opts('pay', 'radio', Object.keys(PAY).map(function (k) { return { v: k, html: ob(PAY[k], k === 'later' ? 'Pay at check in' : '') }; }), { legend: 'How do you want to pay?', kind: 'pay' }) +
      '<p class="reg__hint" data-when="pay=card">On the real site, a secure card form opens here.</p>' +
      '<p class="reg__hint" data-when="pay=apple">On the real site, Apple Pay opens on your phone.</p>' +
      '<p class="reg__hint" data-when="pay=google">On the real site, Google Pay opens here.</p>' +
      '<p class="reg__hint" data-when="pay=later">Your spot is held until then.</p>' +
      '<p class="reg__sample">Sample site: no payment is taken.</p></div>';
  };

  /* ---------- progress, nav, side ---------- */
  function progHtml() {
    var F = flow(), i = S.step;
    return '<div class="reg__prog" role="progressbar" aria-label="Sign up progress" aria-valuemin="1" aria-valuemax="' + F.length + '" aria-valuenow="' + (i + 1) + '" aria-valuetext="Step ' + (i + 1) + ' of ' + F.length + ', ' + NAMES[F[i]] + '">' +
      '<div class="reg__pt"><span>Step ' + (i + 1) + ' of ' + F.length + '</span><b>' + NAMES[F[i]] + '</b><em id="regtot">' + (S.p ? totalText() : '') + '</em></div>' +
      '<ol class="reg__seg">' + F.map(function (k, j) { return '<li class="' + (j < i ? 'is-done' : j === i ? 'is-on' : '') + '"></li>'; }).join('') + '</ol></div>';
  }
  function goLabel() {
    var F = flow(), k = F[S.step];
    if (k === 'pay') return S.d.pay === 'later' ? 'Finish sign up' : 'Pay ' + totalText() + ' and finish';
    if (k === 'review') return waitlisted() ? 'Join the waitlist' : S.p === 'bootcamp' ? 'Request my spot' : 'Go to payment';
    if (ret && S.step < F.indexOf('review')) return 'Back to review';
    return 'Next: ' + NAMES[F[S.step + 1]];
  }
  function navHtml() {
    return '<div class="reg__nav">' + (S.step > 0 ? '<button class="btn btn--line" type="button" data-back>Back</button>' : '') + '<button class="btn reg__go" type="submit" id="reggo">' + goLabel() + ' ' + H.arrow() + '</button></div>';
  }
  function side() {
    var el = $('regside'); if (!el) return;
    var P = S.p ? progs()[S.p] : null, rows = [];
    if (P && !lastRec) {
      if (str(S.d.first)) rows.push(['Athlete', esc(str(S.d.first) + ' ' + str(S.d.last))]);
      var w = what(); if (w) rows.push([S.p === 'tryout' ? 'Tryout' : S.p === 'dribblers' ? 'Sessions' : 'Days', esc(w)]);
      rows.push(['Price', P.price + ', ' + P.unit.toLowerCase()]);
    }
    el.innerHTML = (lastRec ? '' : '<div class="reg__card">' + H.tag('Your sign up') + (P ? '<h3>' + P.name + '</h3><ul class="facts">' + rows.map(fact).join('') + '</ul>' + (totalText() ? '<div class="reg__total"><span>' + (S.p === 'bootcamp' ? 'Fee' : 'Total') + '</span><b>' + totalText() + '</b></div>' : '') : '<h3>Nothing yet</h3><p class="mute">Pick a program to start.</p>') + '</div>') +
      '<div class="reg__help"><p><b>Stuck?</b> The office can help.</p><div class="row"><a class="btn btn--line btn--sm" href="' + H.sms(D.office.text) + '">Text ' + D.office.text + '</a><a class="btn btn--line btn--sm" href="' + H.tel(D.office.phone) + '">Call ' + D.office.phone + '</a></div></div>';
  }
  function stamp() {
    var el = $('regsaved'); if (!el) return;
    el.textContent = !saveOk ? 'Could not save on this device. Finish in one go.' : savedAt ? 'Saved on this device at ' + savedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + '.' : 'Saves on this device as you go.';
  }
  function save() { saveOk = put(KEY, { v: 1, p: S.p, step: S.step, d: S.d, at: new Date().toISOString() }); if (saveOk) savedAt = new Date(); stamp(); }
  function mark() { document.querySelectorAll('[data-jump]').forEach(function (a) { var on = a.getAttribute('data-jump') === S.p && !lastRec; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  function applyWhen() { form.querySelectorAll('[data-when]').forEach(function (el) { var p = el.getAttribute('data-when').split('='); el.hidden = S.d[p[0]] !== p[1]; }); }
  function noteHtml() {
    return '<div class="reg__note" role="status"><p><b>Welcome back.</b> ' + (str(S.d.first) ? 'Your sign up for ' + esc(str(S.d.first)) + ' was saved on this device.' : 'Your sign up was saved on this device.') + ' Pick up where you left off.</p><button class="btn btn--line btn--sm" type="button" data-reset>Start over</button></div>';
  }

  function render(focus) {
    var F = flow(); S.step = Math.max(0, Math.min(S.step | 0, F.length - 1));
    $('regprog').innerHTML = progHtml();
    form.innerHTML = ST[F[S.step]]() + '<p class="reg__alert" id="regalert" role="alert" hidden></p><div id="regnav">' + navHtml() + '</div>';
    applyWhen(); side(); mark(); stamp();
    if (focus) toTop(true);
  }
  function toTop(focusHead) {
    var m = $('regmain'); if (m.getBoundingClientRect().top < 90 || focusHead === 'always') m.scrollIntoView({ block: 'start' });
    var hd = lastRec ? $('regdonebox') : $('regh'); if (hd && focusHead) hd.focus({ preventScroll: true });
  }
  function showDone(on) {
    ['regnote', 'regprog', 'regf', 'regsaved'].forEach(function (id) { $(id).hidden = on; });
    $('regdone').hidden = !on;
  }

  /* ---------- reading input ---------- */
  function read(el) {
    var n = el.name;
    if (el.type === 'checkbox' && el.closest('.opts')) S.d[n] = [].map.call(form.querySelectorAll('input[name="' + n + '"]:checked'), function (x) { return x.value; });
    else if (el.type === 'checkbox') S.d[n] = el.checked;
    else if (el.type === 'radio') { if (el.checked) S.d[n] = el.value; }
    else S.d[n] = el.value;
  }
  function setProg(v) {
    if (!FLOWS[v]) return;
    S.p = v; defaults();
    try { history.replaceState(null, '', '?p=' + v); } catch (x) { }
    var sub = $('regsub'); if (sub) sub.innerHTML = subHtml();
    clearErr('p'); $('regprog').innerHTML = progHtml(); $('regnav').innerHTML = navHtml(); side(); mark(); save();
  }
  function clearErr(n) {
    var p = $('e_' + n); if (p) { p.hidden = true; p.textContent = ''; var box = p.closest('.fld, .reg__set'); if (box) box.classList.remove('is-bad'); }
    form.querySelectorAll('[name="' + n + '"]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
    var a = $('regalert'), left = form.querySelectorAll('.reg__err:not([hidden])').length;
    if (a) { if (!left) a.hidden = true; else a.textContent = left === 1 ? 'One thing to fix above.' : left + ' things to fix above.'; }
  }
  function live(n) {
    if ((n === 'div' || n === 'season') && $('regslot')) $('regslot').innerHTML = slotHtml();
    var t = $('regtot'); if (t) t.textContent = S.p ? totalText() : '';
    if (n === 'pay' || n === 'sess') $('regnav').innerHTML = navHtml();
  }
  function onEdit(e) {
    var el = e.target; if (!el.name) return;
    if (el.name === 'p') { if (el.checked && el.value !== S.p) setProg(el.value); return; }
    read(el); clearErr(el.name); applyWhen(); live(el.name); save(); side();
  }

  /* ---------- checking ---------- */
  function check(k) {
    var d = S.d, e = {};
    function need(n, m) { if (!str(d[n])) e[n] = m; }
    if (k === 'program') {
      if (!S.p) e.p = 'Pick a program to start.';
      else if (S.p === 'tryout') { if (!season()) e.season = 'Pick a tryout.'; }
      else if (S.p === 'dribblers') { if (!chosenSess().length) e.sess = 'Pick at least one session.'; }
      else if (!chosenDays().length) e.days = 'Pick at least one day.';
      if (!Object.keys(e).length && waitIds().length && !waitlisted()) e[S.p === 'dribblers' ? 'sess' : 'days'] = 'One of these is full. Sign up for the open ones now, then come back and join the waitlist for the full one on its own.';
    }
    if (k === 'athlete') {
      need('first', 'Add the athlete\'s first name.'); need('last', 'Add the athlete\'s last name.');
      if (S.p !== 'bootcamp') { if (!d.bday) e.bday = 'Add the athlete\'s birthday.'; else { var a = age(d.bday); if (a === null || a < 3 || a > 19) e.bday = 'That birthday looks off. Check the year.'; } }
      if (S.p === 'tryout' && divisions(season()).indexOf(d.div) < 0) e.div = 'Pick an age division.';
      if (S.p === 'dribblers') { need('dgrade', 'Pick a grade.'); if (SIZES.indexOf(d.rev) < 0) e.rev = 'Pick a reversible size.'; }
      if (S.p === 'bootcamp') need('bgrade', 'Pick a grade.');
    }
    if (k === 'home') {
      need('street', 'Add a street address.'); need('city', 'Add a city or town.');
      if (!/^[A-Za-z]{2}$/.test(str(d.state))) e.state = 'Use the two letter state, like NY.';
      if (!/^\d{5}(-?\d{4})?$/.test(str(d.zip))) e.zip = 'Add a 5 digit zip code.';
    }
    if (k === 'uniform') {
      if (!d.uni) e.uni = 'Pick one so we know about the uniform.';
      else if (d.uni === 'have' && !/^\d{1,2}$/.test(str(d.uninum))) e.uninum = 'Add the number on the current uniform.';
      if (SIZES.indexOf(d.jersey) < 0) e.jersey = 'Pick a jersey size.';
      if (SIZES.indexOf(d.shorts) < 0) e.shorts = 'Pick a short size.';
    }
    if (k === 'family') {
      need('pname', 'Add a parent or guardian name.');
      if (!str(d.email)) e.email = 'Add an email you check.'; else if (!EM.test(str(d.email))) e.email = 'That email looks off. Check for a typo.';
      if (str(d.email2) && !EM.test(str(d.email2))) e.email2 = 'That email looks off. Fix it or leave it blank.';
      var ph = digits(d.phone); if (!ph) e.phone = 'Add a cell number.'; else if (ph.length !== 10) e.phone = 'Use a 10 digit number, like 516-555-0123.';
    }
    if (k === 'agree') {
      if (!d.media) e.media = 'Pick yes or no for photos.';
      if (!d.risk) e.risk = 'Check the box to agree.';
      if (!/^[A-Za-z]{2,4}$/.test(str(d.initials).replace(/[\s.]/g, ''))) e.initials = 'Add your initials, like JS.';
    }
    if (k === 'pay' && !PAY[d.pay]) e.pay = 'Pick how you want to pay.';
    return e;
  }
  function showErrs(e) {
    var names = Object.keys(e);
    names.forEach(function (n) {
      var p = $('e_' + n); if (p) { p.textContent = e[n]; p.hidden = false; var box = p.closest('.fld, .reg__set'); if (box) box.classList.add('is-bad'); }
      form.querySelectorAll('[name="' + n + '"]').forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
    });
    var a = $('regalert'); if (a) { a.textContent = names.length === 1 ? 'One thing to fix above.' : names.length + ' things to fix above.'; a.hidden = false; }
    var bad = form.querySelector('[aria-invalid="true"]:not([disabled])');
    if (bad) { bad.scrollIntoView({ block: 'center' }); bad.focus({ preventScroll: true }); }
  }

  /* ---------- finish ---------- */
  function makeCode() {
    var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = null, s = '';
    try { r = crypto.getRandomValues(new Uint8Array(5)); } catch (e) { }
    for (var i = 0; i < 5; i++) s += A.charAt((r ? r[i] : Math.floor(Math.random() * 256)) % A.length);
    return 'EMP-' + s;
  }
  function times(t) {
    var p = String(t || '').split(' to '); if (p.length !== 2) return null;
    var a = /(\d{1,2}):(\d{2})\s*(AM|PM)?/i.exec(p[0]), b = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(p[1]); if (!a || !b) return null;
    function hh(m, mer) { var x = +m[1] % 12 + (/PM/i.test(mer) ? 12 : 0); return x; }
    var s = hh(a, a[3] || b[3]), e = hh(b, b[3]); if (!a[3] && s > e) s -= 12;
    return [pad(s) + a[2], pad(e) + b[2]];
  }
  function calEvent(rec) {
    if (rec.program === 'tryout') {
      var s = season(); if (!s || !s.date || H.day(s.date) < H.today()) return null;
      var sl = slotFor(s, rec.div);
      return { title: 'Empire ' + s.name + ': ' + rec.first, date: s.date, t: sl ? times(sl.time) : null, desc: 'Check in at ' + D.gym.name + '. Confirmation ' + rec.code + '. Sample site.', file: 'empire-tryout.ics', label: 'Add tryout to calendar' };
    }
    if (rec.program === 'dribblers') {
      var c = chosenSess()[0]; if (!c) return null;
      var d = H.day(c.start), t = H.today(); if (d < t) d = new Date(t.getTime());
      while (d.getDay() !== 6) d.setDate(d.getDate() + 1);
      if (d > H.day(c.end)) return null;
      return { title: 'Little Dribblers: ' + rec.first, date: iso(d), t: times(D.dribblers.time), desc: 'Session ' + c.n + ', first Saturday. Confirmation ' + rec.code + '. Sample site.', file: 'empire-little-dribblers.ics', label: 'Add first Saturday to calendar' };
    }
    return null;
  }
  function downloadIcs(ev, code) {
    function x(s) { return String(s).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'); }
    var s = ev.date.replace(/-/g, ''), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Empire Basketball//Sample//EN', 'BEGIN:VEVENT', 'UID:' + code + '-' + s + '@empire', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'];
    if (ev.t) L.push('DTSTART:' + s + 'T' + ev.t[0] + '00', 'DTEND:' + s + 'T' + ev.t[1] + '00');
    else { var n = H.day(ev.date); n.setDate(n.getDate() + 1); L.push('DTSTART;VALUE=DATE:' + s, 'DTEND;VALUE=DATE:' + iso(n).replace(/-/g, '')); }
    L.push('SUMMARY:' + x(ev.title), 'LOCATION:' + x(D.gym.name + ', ' + D.gym.street + ' ' + D.gym.city), 'DESCRIPTION:' + x(ev.desc), 'END:VEVENT', 'END:VCALENDAR');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.join('\r\n')], { type: 'text/calendar' })); a.download = ev.file; document.body.appendChild(a); a.click(); a.remove();
  }
  function finish() {
    var P = progs()[S.p], at = new Date().toISOString(), code = makeCode(), tot = total(), wl = waitlisted();
    var rec = { code: code, at: at, program: S.p, programName: P.name, what: what(), total: tot, pay: tot ? S.d.pay : 'none', payLabel: tot ? PAY[S.d.pay] + (S.d.pay === 'later' ? '' : ' (sample, not charged)') : 'No fee', sample: true };
    flow().forEach(function (k) { fieldsFor(k).forEach(function (n) { var v = S.d[n]; if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) rec[n] = typeof v === 'string' ? v.trim() : v; }); });
    if (rec.uni !== 'have') delete rec.uninum;
    if (rec.state) rec.state = rec.state.toUpperCase();
    if (rec.initials) rec.initials = rec.initials.toUpperCase();
    if (S.p === 'dribblers') rec.sess = chosenSess().map(function (s) { return s.n; });
    if (S.p === 'bootcamp') { rec.days = chosenDays().map(function (x) { return x.name + ' ' + x.iso; }); rec.dayIds = chosenDays().map(function (x) { return x.id; }); }
    rec.status = wl ? 'waitlist' : 'confirmed';
    if (wl) { rec.pay = 'none'; rec.payLabel = 'Waitlist: no charge until a spot opens'; rec.paid = false; } else rec.paid = !!tot && S.d.pay !== 'later';
    var regs = get(REGS, []); if (!Array.isArray(regs)) regs = []; regs.push(rec); put(REGS, regs);
    var box = get(INBOX, []); if (!Array.isArray(box)) box = [];
    var short = { kind: 'registration', at: at, first: rec.first, last: rec.last, program: P.name };
    short[S.p === 'tryout' ? 'season' : S.p === 'dribblers' ? 'session' : 'days'] = rec.what;
    short.grade = rec.div || rec.dgrade || rec.bgrade || ''; short.parent = rec.pname; short.email = rec.email; short.phone = rec.phone;
    short.total = wl ? 'Waitlist, no charge yet' : tot ? money(tot) : (S.p === 'bootcamp' ? 'Pay when the date is confirmed' : 'No fee'); if (tot) short.pay = rec.payLabel; short.code = code; if (rec.notes) short.notes = rec.notes;
    box.push(short); put(INBOX, box);
    del(KEY); savedAt = null;
    lastRec = rec; lastEv = calEvent(rec);
    $('regdone').innerHTML = doneHtml(rec, lastEv);
    var keep = {}; KEEP.forEach(function (n) { if (S.d[n] != null) keep[n] = S.d[n]; }); S.d = keep; S.step = 0; ret = false;
    showDone(true); side(); mark();
    toTop('always');
  }
  function doneHtml(rec, ev) {
    var camp = rec.program === 'bootcamp', wl = rec.status === 'waitlist', s = season(), sl = rec.program === 'tryout' ? slotFor(s, rec.div) : null, rows = [], next;
    rows.push(['Program', esc(rec.programName)]);
    if (rec.what) rows.push([rec.program === 'tryout' ? 'Tryout' : rec.program === 'dribblers' ? 'Sessions' : 'Days', esc(rec.what)]);
    rows.push(['Athlete', esc(rec.first + ' ' + rec.last)]);
    if (sl) rows.push(['Time', sl.time]);
    rows.push(['Where', D.gym.name + ', ' + D.gym.street + ' Huntington']);
    rows.push([camp ? 'Fee' : 'Total', wl ? 'No charge until a spot opens' : rec.total ? money(rec.total) + ', ' + esc(rec.payLabel) : (camp ? 'Set per camp, paid when the date is confirmed' : 'No fee')]);
    rows.push(['Email', esc(rec.email)]);
    if (rec.program === 'tryout') next = ev ? 'Check in at ' + D.gym.name + ' on ' + longDay(ev.date) + '. Tryout results come by email.' : 'Spring dates are not posted yet. We will email them to ' + esc(rec.email) + ' the day they go up.';
    else if (rec.program === 'dribblers') next = ev ? 'First Saturday: ' + longDay(ev.date) + ', ' + D.dribblers.time + '. Exact session dates come by email.' : 'Exact session dates come by email.';
    else next = 'The office will email times and details to ' + esc(rec.email) + ' when the dates go up.';
    if (wl) { var pos = OPS() ? OPS().waitPos(rec) : 0; next = (pos ? 'Number ' + pos + ' in line. ' : '') + 'We email ' + esc(rec.email) + ' the moment a spot opens. No charge until then.'; }
    return '<div class="reg__done" id="regdonebox" tabindex="-1">' + H.tag(wl ? 'On the waitlist' : camp ? 'Spot requested' : 'Signed up') +
      '<h2 class="reg__h">' + (wl ? 'You\'re on the <em>waitlist</em>' : camp ? 'Spot <em>requested</em>' : 'You\'re <em>signed up</em>') + ', ' + esc(rec.first) + '.</h2>' +
      '<div class="reg__code"><span>Confirmation code</span><b>' + rec.code + '</b></div>' +
      '<p class="reg__next">' + next + '</p>' +
      '<ul class="facts">' + rows.map(fact).join('') + '</ul>' +
      '<div class="row">' + (ev && !wl ? '<button class="btn" type="button" data-cal>' + ev.label + ' ' + H.arrow() + '</button>' : '') + '<button class="btn btn--line" type="button" data-again>Sign up another child</button></div>' +
      '<p class="form__note">Sample site: nothing was sent and no payment was taken. On the real site a confirmation email goes to ' + esc(rec.email) + '.</p></div>';
  }

  /* ---------- page ---------- */
  X.pages.register = function () {
    H = window.EYA_H; D = H.D;
    var P = progs();
    return H.top('Register', 'Sign <em>up</em>', 'Tryouts, Little Dribblers and holiday boot camps, one step at a time. It saves as you go on this device, so you can stop and finish later.') +
      '<nav class="rj" aria-label="Register for"><div class="wrap rj__in"><span class="rj__l">Register for</span>' +
      ['tryout', 'dribblers', 'bootcamp'].map(function (k) { return '<a class="rj__a" href="register.html?p=' + k + '" data-jump="' + k + '"><b>' + P[k].name + '</b><span>' + P[k].jump + '</span>' + H.arrow() + '</a>'; }).join('') + '</div></nav>' +
      '<section class="sec reg-sec"><div class="wrap reg"><div class="reg__main" id="regmain"><div id="regnote"></div><div id="regprog"></div>' +
      '<form class="form reg__form" id="regf" novalidate></form><div id="regdone" hidden></div><p class="reg__saved" id="regsaved"></p></div>' +
      '<aside class="reg__side" id="regside" aria-label="Your sign up"></aside></div></section>' +
      '<section class="sec sec--floor" id="lookup"><div class="wrap two" style="gap:40px;align-items:start"><div>' + H.kicker('Already signed up?') + '<h2 class="h2">Look up your <em>sign up</em></h2><p class="lede" style="margin-top:14px">Type the confirmation code and the parent email you used. See your spot or place on the waitlist, what you owe, and your team once it is posted.</p></div>' +
      '<form class="reglook" id="reglook" novalidate><div class="f2"><div class="fld"><label for="rl_code">Confirmation code</label><input id="rl_code" name="code" placeholder="EMP-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"></div>' +
      '<div class="fld"><label for="rl_email">Parent email</label><input id="rl_email" name="email" type="email" inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="email"></div></div>' +
      '<div class="row"><button class="btn" type="submit">Look it up ' + H.arrow() + '</button></div><div id="reglookout" aria-live="polite"></div></form></div></section>' +
      H.band('Questions before you sign up?', 'Contact the office', 'contact.html');
  };

  function lookupHtml(r) {
    var o = OPS(), wl = r.status === 'waitlist', off = r.status === 'cancelled', owe = o.owed(r), rows = [];
    rows.push(['Athlete', esc((r.first || '') + ' ' + (r.last || ''))], ['Program', esc(r.programName + (r.what ? ', ' + r.what : ''))]);
    rows.push(['Payment', off ? 'None' : wl ? 'No charge until a spot opens' : !r.total ? 'No fee' : o.isPaid(r) ? 'Paid ' + money(r.total) : 'Owes ' + money(owe) + ', pay at check in']);
    if (r.program === 'tryout' && !off) rows.push(['Team', r.team ? esc(r.team) : 'Teams go out by email after tryouts']);
    if (r.checkIn) rows.push(['Tryout number', '#' + r.checkIn.num]);
    if (r.area) rows.push(['Practice area', esc(r.area)]);
    return '<div class="reglook__card">' + H.tag(off ? 'Cancelled' : wl ? 'Waitlist, number ' + o.waitPos(r) + ' in line' : 'Spot confirmed', off) + '<ul class="facts">' + rows.map(fact).join('') + '</ul><p class="reg__sample">Sample: the real site keeps this in your family account and emails every change.</p></div>';
  }
  X.init.push(function (page) {
    if (page !== 'register') return;
    var f = $('reglook'); if (!f || !OPS()) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var c = str(f.elements.code.value).toUpperCase().replace(/\s+/g, ''), em = str(f.elements.email.value).toLowerCase(), out = $('reglookout');
      if (!/^EMP-?[A-Z0-9]{5}$/.test(c) || !EM.test(em)) { out.innerHTML = '<p class="reg__err">Type the code from your confirmation, like EMP-7KQ2D, and your email.</p>'; return; }
      if (c.indexOf('EMP-') !== 0) c = 'EMP-' + c.slice(3);
      var r = OPS().regs().filter(function (x) { return x.code === c && String(x.email || '').toLowerCase() === em; })[0];
      out.innerHTML = r ? lookupHtml(r) : '<p class="reg__err">No sign up matches that code and email on this device. Check the code in your confirmation, or text the office at ' + D.office.text + '.</p>';
    });
  });
  X.init.push(function (page) {
    if (page !== 'register') return;
    H = window.EYA_H; D = H.D; form = $('regf'); if (!form) return;
    var dr = get(KEY, null);
    if (dr && dr.d && typeof dr.d === 'object' && !Array.isArray(dr.d)) {
      S.p = FLOWS[dr.p] ? dr.p : ''; S.step = +dr.step || 0; S.d = dr.d;
      resumed = !!(S.p || str(S.d.first) || str(S.d.email));
      if (dr.at) { var t = new Date(dr.at); if (!isNaN(t)) savedAt = t; }
    }
    var q = (/[?&]p=(\w+)/.exec(location.search) || [])[1];
    if (q && FLOWS[q]) { jumped = true; if (q !== S.p) { S.p = q; S.step = 0; } }
    defaults();
    if (resumed) $('regnote').innerHTML = noteHtml();
    render(false);

    form.addEventListener('input', onEdit);
    form.addEventListener('change', onEdit);
    form.addEventListener('focusout', function (e) {
      var el = e.target;
      if (el.name === 'phone') { var p = digits(el.value); if (p.length === 10) { el.value = p.slice(0, 3) + '-' + p.slice(3, 6) + '-' + p.slice(6); S.d.phone = el.value; save(); } }
      if (el.name === 'state' || el.name === 'initials') { el.value = el.value.toUpperCase(); S.d[el.name] = el.value; save(); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var F = flow(), k = F[S.step], errs = check(k);
      if (Object.keys(errs).length) return showErrs(errs);
      if (k === 'review' || k === 'pay') {
        for (var j = 0; j < F.length && F[j] !== 'review'; j++) { var ee = check(F[j]); if (Object.keys(ee).length) { S.step = j; ret = true; render(true); showErrs(ee); return; } }
      }
      if (k === 'pay' || (k === 'review' && F.indexOf('pay') < 0)) return finish();
      if (ret && S.step < F.indexOf('review')) { S.step = F.indexOf('review'); ret = false; } else S.step++;
      $('regnote').innerHTML = ''; save(); render(true);
    });

    document.addEventListener('click', function (e) {
      var j = e.target.closest('[data-jump]');
      if (j) {
        e.preventDefault(); var v = j.getAttribute('data-jump');
        if (lastRec) { lastRec = null; showDone(false); }
        S.p = v; S.step = 0; ret = false; defaults(); save(); render(false);
        try { history.replaceState(null, '', '?p=' + v); } catch (x) { }
        toTop('always');
        return;
      }
      if (!e.target.closest('#regmain')) return;
      var b = e.target.closest('[data-back],[data-go],[data-reset],[data-cal],[data-again]'); if (!b) return;
      if (b.hasAttribute('data-back')) { S.step--; $('regnote').innerHTML = ''; save(); render(true); }
      else if (b.hasAttribute('data-go')) { S.step = +b.getAttribute('data-go'); ret = true; $('regnote').innerHTML = ''; save(); render(true); }
      else if (b.hasAttribute('data-reset')) {
        if (b.getAttribute('data-armed') !== '1') { b.setAttribute('data-armed', '1'); b.textContent = 'Tap again to clear'; setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-armed'); b.textContent = 'Start over'; } }, 4000); return; }
        del(KEY); S = { p: '', step: 0, d: {} }; ret = false; savedAt = null; defaults(); $('regnote').innerHTML = ''; render(true);
      }
      else if (b.hasAttribute('data-cal')) { if (lastEv && lastRec) downloadIcs(lastEv, lastRec.code); }
      else if (b.hasAttribute('data-again')) {
        var keep = {}; KEEP.forEach(function (n) { if (S.d[n] != null) keep[n] = S.d[n]; });
        S = { p: lastRec ? lastRec.program : S.p, step: 0, d: keep }; ret = false; lastRec = null; lastEv = null; defaults();
        $('regnote').innerHTML = '<div class="reg__note" role="status"><p><b>Next child.</b> We kept your contact info and address.</p></div>';
        showDone(false); save(); render(true);
      }
    });

    if (jumped) {
      var go = function () { setTimeout(function () { if (window.scrollY < 40) { $('regmain').scrollIntoView({ block: 'start', behavior: 'instant' }); var hd = $('regh'); if (hd) hd.focus({ preventScroll: true }); } }, 60); };
      if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
    }
  });
})();
