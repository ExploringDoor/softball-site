/* Empire Basketball sample: FRONT OFFICE (office.html, page id "office") for the directors.
   Demo sign in (code 2018). Six sections: Overview, Sign ups, Programs (spots, open or closed, waitlist),
   Tryout check in (numbers go to the Coach desk tryout sheet), Gyms (edit, close or move a day) and
   Practice times (weekly board with double booking checks). Everything saves in this browser only,
   through js/x-ops.js. Changes save as you go; removals can be undone from the bar at the bottom. */
(function () {
  var X = window.EYA_X; if (!X) return;
  var D = window.EYA;
  function H() { return window.EYA_H; }
  function O() { return window.EYA_OPS; }

  var CODE = '2018', SIGN = 'eh_office', TABK = 'eh_office_tab';
  var TABS = [['overview', 'Overview'], ['signups', 'Sign ups'], ['messages', 'Messages'], ['programs', 'Programs'], ['checkin', 'Tryout check in'], ['gyms', 'Gyms'], ['practices', 'Practice times']];
  var GROUPS = [['all', 'All'], ['team', 'Winter teams'], ['tryout', 'Tryouts'], ['dribblers', 'Little Dribblers'], ['bootcamp', 'Boot camps']];
  var STATUS = [['all', 'All'], ['unpaid', 'Owes money'], ['paid', 'Paid'], ['waitlist', 'Waitlist'], ['cancelled', 'Cancelled']];
  var AREAS = ['Nassau', 'Suffolk', 'Either'];
  var DIVS = ['2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(function (g) { return 'Boys ' + g + ' grade'; }).concat(['4th', '5th', '6th', '7th', '8th'].map(function (g) { return 'Girls ' + g + ' grade'; })).concat(['Girls high school']);
  var st = { tab: 'overview', grp: 'all', status: 'all', q: '', open: '', ck: 'tryout-spring', ckq: '', gymEdit: '', gymClose: '', pGym: 'empire', pEdit: '', pAdd: false, force: false, msg: { aud: 'all', ch: 'text', tpl: '', text: '', subj: 'Empire Basketball' } };
  var TPL = [['closed', 'Gym closed', 'Empire: {gym} is closed today. Practice is cancelled. Questions? Text {text}.'], ['moved', 'Practice moved', 'Empire: today\'s practice moves to another gym. Same time. Directions are on the Gyms page of the Empire site.'], ['tryout', 'Tryout reminder', 'Empire: Spring tryouts are coming up at Empire Gym, 423 Park Ave. Your time slot comes by email.'], ['pay', 'Payment reminder', 'Empire: you have a balance due. Pay in My family on the Empire site, or at the gym.'], ['spot', 'Spot opened', 'Empire: a spot opened up. Open My family on the Empire site to claim it in the next 24 hours.'], ['blank', 'Write my own', '']];
  var undo = null, toastT = null;

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function money(n) { return '$' + Math.round(+n || 0).toLocaleString('en-US'); }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { } }
  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function clean(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 200); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
  function name(r) { return clean((r.first || '') + ' ' + (r.last || ''), 80) || 'No name'; }
  function ago(at) {
    var t = Date.parse(at); if (isNaN(t)) return '';
    var s = Math.max(0, (Date.now() - t) / 1000), x;
    if (s < 3600) return 'Just now';
    if (s < 86400) { x = Math.floor(s / 3600); return plural(x, 'hour ago', 'hours ago'); }
    x = Math.floor(s / 86400); if (x < 7) return x === 1 ? 'Yesterday' : x + ' days ago';
    var d = new Date(t); return H().MONTHS[d.getMonth()] + ' ' + d.getDate();
  }
  function msg(id, text) { var el = $(id); if (!el) return; el.hidden = !text; el.textContent = text || ''; }
  function pill(k, t) { return '<span class="of-pill of-pill--' + k + '">' + t + '</span>'; }
  function sw(act, on, label, extra) { return '<button class="of-sw" type="button" role="switch" aria-checked="' + !!on + '" data-act="' + act + '"' + (extra || '') + '><i></i><span>' + label + '</span></button>'; }
  function chips(name, items, on) { return '<div class="chips chips--dark of-chips" role="group" data-chips="' + name + '">' + items.map(function (c) { return '<button class="chip" type="button" data-v="' + esc(c[0]) + '" aria-pressed="' + (c[0] === on) + '">' + esc(c[1]) + '</button>'; }).join('') + '</div>'; }
  function shortGrade(r) { var m = /(\d+(st|nd|rd|th))|Kindergarten|High school|high school/.exec(O().grade(r)); return m ? (m[1] || (/high/i.test(m[0]) ? 'High school' : m[0])) : ''; }

  /* save with an Undo bar: snapshot the keys, run the change, offer to put them back */
  function change(keys, fn, text) {
    var before = keys.map(function (k) { return [k, lget(k)]; });
    fn();
    if (text) { undo = before; toast(text, true); }
    redraw();
  }
  function toast(text, canUndo) {
    var t = $('of_toast'); if (!t) return;
    t.querySelector('span').textContent = text; t.querySelector('button').hidden = !canUndo; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; undo = null; }, 7000);
  }
  function doUndo() { if (!undo) return; undo.forEach(function (x) { lset(x[0], x[1]); }); undo = null; var t = $('of_toast'); if (t) t.hidden = true; redraw(); toast('Put back.', false); }

  /* ---------- page ---------- */
  X.pages.office = function () {
    return H().top('Directors only', 'Front <em>office</em>', 'Sign ups, program spots, tryout check in, gyms and practice times in one place. Every change shows on the public site right away.') +
      '<section class="sec of-sec"><div class="wrap"><div id="of" class="of"></div></div></section>';
  };
  function signin() {
    return '<div class="of-sign card">' + H().tag('Directors and office staff') + '<h2 class="of-h">Sign in</h2>' +
      '<form data-of="signin" novalidate><div class="fld"><label for="of_code">Office code</label><input id="of_code" name="code" type="text" inputmode="numeric" autocomplete="off" maxlength="12"></div>' +
      '<p class="of-bad" id="of_serr" role="alert" hidden></p><div class="row"><button class="btn" type="submit">Open the office ' + H().arrow() + '</button></div></form>' +
      '<p class="of-hint">Demo code: <b>2018</b></p><p class="form__note">Sample: the real office gives each director and staff member their own login.</p></div>';
  }
  function shell() {
    return '<div class="of-top"><p class="of-who">' + H().tag('Signed in') + '<span>Demo director</span></p><div class="row"><a class="btn btn--line btn--sm" href="coach.html">Coach desk</a><button class="btn btn--line btn--sm" type="button" data-act="signout">Sign out</button></div></div>' +
      '<div class="of-tabs" role="tablist" aria-label="Office sections" id="of_tabs"></div>' +
      '<div class="fld of-pick"><label for="of_tab">Section</label><select id="of_tab"></select></div>' +
      '<div id="of_panel" class="of-panel" role="tabpanel"></div>' +
      '<div class="of-toast" id="of_toast" role="status" hidden><span></span><button type="button" data-act="undo">Undo</button></div>';
  }
  function badge(k) {
    var o = O();
    if (k === 'signups') { var n = o.regs().filter(function (r) { return o.owed(r) > 0; }).length; return n ? n + ' owe' : ''; }
    if (k === 'programs') { var f = o.programs().filter(function (p) { return p.state !== 'open'; }).length; return f ? String(f) : ''; }
    if (k === 'gyms') { var c = o.closures().filter(function (c) { return c.date >= o.iso(o.today()); }).length; return c ? String(c) : ''; }
    if (k === 'practices') { var x = o.conflicts().length; return x ? '!' : ''; }
    return '';
  }
  function tabs() {
    var t = $('of_tabs'), s = $('of_tab'); if (!t) return;
    t.innerHTML = TABS.map(function (x) { var b = badge(x[0]); return '<button class="of-tab" type="button" role="tab" aria-selected="' + (x[0] === st.tab) + '" data-tab="' + x[0] + '">' + x[1] + (b ? '<i>' + esc(b) + '</i>' : '') + '</button>'; }).join('');
    s.innerHTML = TABS.map(function (x) { var b = badge(x[0]); return '<option value="' + x[0] + '"' + (x[0] === st.tab ? ' selected' : '') + '>' + x[1] + (b ? ' (' + esc(b) + ')' : '') + '</option>'; }).join('');
  }
  function panel() {
    var el = $('of_panel'); if (!el) return;
    el.innerHTML = ({ overview: vOverview, signups: vSignups, messages: vMessages, programs: vPrograms, checkin: vCheckin, gyms: vGyms, practices: vPractices }[st.tab] || vOverview)();
    if (st.tab === 'messages') msgPrev();
    if (st.tab === 'gyms' && st.gymClose) closePrev();
    if (st.tab === 'practices') pracCheck();
  }
  function draw() {
    var root = $('of'); if (!root) return;
    if (sget(SIGN) !== '1') { root.innerHTML = signin(); return; }
    var t = sget(TABK); if (TABS.some(function (x) { return x[0] === t; })) st.tab = t;
    root.innerHTML = shell(); tabs(); panel();
  }
  function redraw() { tabs(); panel(); }
  function go(tab) { st.tab = tab; st.open = ''; st.gymEdit = ''; st.gymClose = ''; st.pEdit = ''; st.pAdd = false; sset(TABK, tab); redraw(); var p = $('of_tabs'); if (p) p.scrollIntoView({ block: 'nearest' }); }
  function note() { return '<p class="of-note"><b>Sample.</b> The office saves on this device only. The real one runs on a database with director logins, online payments, and texts and emails to families.</p>'; }

  /* ================= Overview ================= */
  function vOverview() {
    var o = O(), R = o.regs(), live = R.filter(function (r) { return r.status !== 'cancelled'; });
    var paid = live.filter(function (r) { return r.status !== 'waitlist' && r.total && o.isPaid(r); }).reduce(function (s, r) { return s + r.total; }, 0);
    var owed = R.reduce(function (s, r) { return s + o.owed(r); }, 0), wait = R.filter(function (r) { return r.status === 'waitlist'; }).length;
    var P = o.programs(), conf = o.conflicts(), occ = o.upcoming(1);
    var old = R.filter(function (r) { return o.owed(r) > 0 && Date.now() - Date.parse(r.at) > 7 * 864e5; }).length;
    var promo = P.filter(function (p) { return p.left > 0 && p.waiting > 0; });
    var needs = [];
    if (promo.length) needs.push(['Spots opened up with families waiting: ' + promo.map(function (p) { return p.name; }).join(', ') + '.', 'programs', 'Fill from the waitlist']);
    if (old) needs.push([plural(old, 'family has', 'families have') + ' owed money for more than a week.', 'signups', 'See who owes']);
    if (conf.length) needs.push([plural(conf.length, 'double booked court', 'double booked courts') + ' on the practice board.', 'practices', 'Fix it']);
    P.filter(function (p) { return p.state === 'waitlist' || p.state === 'full'; }).forEach(function (p) { needs.push([p.name + ' is full' + (p.waiting ? ', ' + p.waiting + ' waiting' : '') + '.', 'programs', 'Add spots']); });
    return note() + (R.length ? '' : '<div class="of-empty card"><h3>No sign ups yet</h3><p>Sign ups from the Register page land here. Add a batch of sample families to see the office the way it looks in February.</p><div class="row"><button class="btn" type="button" data-act="seed">Add sample sign ups</button><a class="btn btn--line" href="register.html">Open the sign up page</a></div></div>') +
      '<div class="of-nums"><div><b>' + live.filter(function (r) { return r.status !== 'waitlist'; }).length + '</b><span>Signed up</span></div><div><b>' + money(paid) + '</b><span>Collected</span></div><div><b>' + money(owed) + '</b><span>Still owed</span></div><div><b>' + wait + '</b><span>On waitlists</span></div></div>' +
      (needs.length ? '<div class="of-box"><h3 class="of-h3">Needs a look</h3><ul class="of-needs">' + needs.map(function (n) { return '<li><span>' + esc(n[0]) + '</span><button class="btn btn--line btn--sm" type="button" data-tab="' + n[1] + '">' + n[2] + '</button></li>'; }).join('') + '</ul></div>' : '<div class="of-box of-box--ok"><h3 class="of-h3">All clear</h3><p class="mute" style="margin:0">Nobody waiting on an open spot, no double booked courts.</p></div>') +
      '<div class="of-two"><div class="of-box"><h3 class="of-h3">Programs</h3>' + P.map(progLine).join('') + '<button class="btn btn--line btn--sm" type="button" data-tab="programs" style="margin-top:14px">Manage spots</button></div>' +
      '<div class="of-box"><h3 class="of-h3">Today at the gyms</h3><div class="of-gst">' + o.locs().filter(function (l) { return l.kind === 'home' || l.kind === 'practice'; }).map(function (l) { var s = o.gymStatus(l.id); return '<div><b>' + esc(l.name) + '</b>' + pill(s.k === 'open' ? 'ok' : s.k === 'off' ? 'bad' : 'warn', s.label) + '</div>'; }).join('') + '</div>' +
      o.weekList(occ, { team: 1, none: 'No practices today.' }) + '<button class="btn btn--line btn--sm" type="button" data-tab="gyms" style="margin-top:14px">Close or move a gym</button></div></div>' + whereLive();
  }
  function whereLive() {
    var o = O(), live = o.regs().filter(function (r) { return r.status !== 'cancelled'; }), F = o.families(live); if (!F.length) return '';
    var c = {}, towns = {}, area = { Nassau: 0, Suffolk: 0, Either: 0 }, asked = 0;
    F.forEach(function (f) { var k = o.county({ city: f.city, zip: f.zip }) || 'Not given'; c[k] = (c[k] || 0) + 1; if (f.city) towns[f.city] = (towns[f.city] || 0) + 1; });
    live.forEach(function (r) { if (r.area && area[r.area] != null) { area[r.area]++; asked++; } });
    var n = F.length, na = c.Nassau || 0, su = c.Suffolk || 0, other = n - na - su, pn = Math.round(na / n * 100), ps = Math.round(su / n * 100);
    var top = Object.keys(towns).sort(function (a, b) { return towns[b] - towns[a]; }).slice(0, 6);
    var practices = {}; o.practice().forEach(function (p) { var L = o.loc(p.loc); var k = L && /nassau/i.test(L.name + ' ' + L.town) ? 'Nassau' : L && /suffolk|huntington/i.test(L.name + ' ' + L.town) ? 'Suffolk' : ''; if (k) practices[k] = (practices[k] || 0) + p.days.length; });
    return '<div class="of-box"><h3 class="of-h3">Where families live</h3>' +
      '<div class="of-split" role="img" aria-label="' + na + ' families in Nassau, ' + su + ' in Suffolk"><i style="width:' + pn + '%"><b>Nassau ' + pn + '%</b></i><i style="width:' + ps + '%"><b>Suffolk ' + ps + '%</b></i></div>' +
      '<p class="of-pl__s" style="margin-top:8px">' + plural(n, 'family', 'families') + ': ' + na + ' in Nassau, ' + su + ' in Suffolk' + (other > 0 ? ', ' + other + ' elsewhere or not given' : '') + '. Weekly practices: ' + (practices.Nassau || 0) + ' in Nassau gyms, ' + (practices.Suffolk || 0) + ' in Suffolk gyms (Empire Gym counts as Suffolk).</p>' +
      (top.length ? '<div class="of-towns">' + top.map(function (t) { return '<span><b>' + towns[t] + '</b>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      (asked ? '<p class="of-pl__s" style="margin-top:12px">Asked on the tryout sign up, practices work best in: <b>Nassau ' + area.Nassau + '</b>, <b>Suffolk ' + area.Suffolk + '</b>, <b>either ' + area.Either + '</b>.</p>' : '') + '</div>';
  }
  function progLine(p) {
    var pct = Math.min(100, Math.round(p.taken / p.cap * 100));
    return '<div class="of-pl"><div class="of-pl__hd"><b>' + esc(p.name) + '</b>' + statePill(p) + '</div><div class="of-bar"><i style="width:' + pct + '%"></i></div><span class="of-pl__s">' + p.taken + ' of ' + p.cap + ' spots' + (p.waiting ? ', ' + p.waiting + ' waiting' : '') + '</span></div>';
  }
  function statePill(p) { return p.state === 'closed' ? pill('mute', 'Closed') : p.state === 'waitlist' ? pill('warn', 'Waitlist') : p.state === 'full' ? pill('bad', 'Full') : pill('ok', p.left + ' left'); }

  /* ================= Sign ups ================= */
  function shown() {
    var o = O(), q = st.q.toLowerCase();
    return o.regs().filter(function (r) {
      if (st.grp !== 'all' && r.program !== st.grp) return false;
      if (st.status === 'unpaid' && !(o.owed(r) > 0)) return false;
      if (st.status === 'paid' && !(r.total && o.isPaid(r) && r.status !== 'cancelled')) return false;
      if (st.status === 'waitlist' && r.status !== 'waitlist') return false;
      if (st.status === 'cancelled' && r.status !== 'cancelled') return false;
      if (q && (name(r) + ' ' + (r.pname || '') + ' ' + (r.email || '') + ' ' + r.code + ' ' + o.grade(r)).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return a.at < b.at ? 1 : -1; });
  }
  function regPills(r) {
    var o = O(), out = [];
    if (r.status === 'cancelled') out.push(pill('mute', 'Cancelled'));
    else if (r.status === 'waitlist') out.push(pill('warn', 'Waitlist #' + o.waitPos(r)));
    if (r.status !== 'cancelled' && r.program !== 'team') out.push(!r.total ? pill('mute', 'No fee') : o.isPaid(r) ? pill('ok', 'Paid ' + money(r.total)) : r.status === 'waitlist' ? pill('mute', money(r.total) + ' when placed') : pill('warn', 'Owes ' + money(r.total)));
    if (r.checkIn) out.push(pill('gold', '#' + r.checkIn.num + ' checked in'));
    if (r.team) out.push(pill('gold', esc(r.team)));
    return out.join('');
  }
  function regRow(r) {
    var o = O(), open = st.open === r.code;
    return '<article class="of-reg' + (open ? ' is-open' : '') + (r.status === 'cancelled' ? ' is-off' : '') + '"><button class="of-reg__hd" type="button" data-act="regopen" data-code="' + esc(r.code) + '" aria-expanded="' + open + '">' +
      '<span class="of-reg__n">' + esc(name(r)) + '</span><span class="of-reg__s">' + esc(o.grade(r) || 'Grade not set') + ', ' + esc(r.programName || '') + (r.what ? ': ' + esc(r.what) : '') + (r.area ? ', prefers ' + esc(r.area) : '') + '</span>' +
      '<span class="of-pills">' + regPills(r) + '</span><span class="of-reg__t">' + esc(ago(r.at)) + '</span></button>' + (open ? regDetail(r) : '') + '</article>';
  }
  function regDetail(r) {
    var o = O(), rows = [];
    function add(k, v) { if (v) rows.push('<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'); }
    add('Confirmation', esc(r.code)); add('Parent', esc(r.pname));
    if (r.email) add('Email', '<a href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a>');
    if (r.phone) add('Phone', '<a href="tel:' + esc(String(r.phone).replace(/[^\d+]/g, '')) + '">' + esc(r.phone) + '</a>');
    add('Birthday', r.bday ? esc(H().fmt(r.bday)) : '');
    add('Home', esc([r.street, r.city, r.state, r.zip].filter(Boolean).join(', ')));
    add('Practice area', esc(r.area));
    add('Uniform', r.uni === 'have' ? 'Has one' + (r.uninum ? ', number ' + esc(r.uninum) : '') : esc([r.jersey && 'Jersey ' + r.jersey, r.shorts && 'Shorts ' + r.shorts, r.rev && 'Reversible ' + r.rev].filter(Boolean).join(', ')));
    add('Payment', r.total ? esc(r.payLabel || '') : 'No fee');
    add('Photo OK', r.media ? (r.media === 'yes' ? 'Yes' : 'No') : '');
    add('Signed', r.initials ? esc(r.initials) : '');
    add('Notes', esc(r.notes));
    var teams = O().CURRENT;
    return '<div class="of-reg__b"><dl class="of-kv">' + rows.join('') + '</dl><div class="of-acts">' +
      (r.status !== 'cancelled' && r.total && r.status !== 'waitlist' ? '<button class="btn btn--sm' + (o.isPaid(r) ? ' btn--line' : '') + '" type="button" data-act="paid" data-code="' + esc(r.code) + '">' + (o.isPaid(r) ? 'Mark unpaid' : 'Mark paid') + '</button>' : '') +
      (r.status === 'waitlist' ? '<button class="btn btn--sm" type="button" data-act="place" data-code="' + esc(r.code) + '">Give a spot</button>' : r.status !== 'cancelled' ? '<button class="btn btn--line btn--sm" type="button" data-act="towait" data-code="' + esc(r.code) + '">Move to waitlist</button>' : '') +
      '<button class="btn btn--line btn--sm" type="button" data-act="cancel" data-code="' + esc(r.code) + '">' + (r.status === 'cancelled' ? 'Restore' : 'Cancel sign up') + '</button>' +
      (r.program === 'tryout' && r.status !== 'cancelled' ? '<label class="of-team"><span>Placed on</span><select data-act="team" data-code="' + esc(r.code) + '"><option value="">Not placed yet</option>' + teams.map(function (t) { return '<option' + (r.team === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label>' : '') +
      '</div></div>';
  }
  function vSignups() {
    var o = O(), list = shown(), owe = list.reduce(function (s, r) { return s + o.owed(r); }, 0), all = o.regs().length;
    if (!all) return note() + '<div class="of-empty card"><h3>No sign ups yet</h3><p>Every sign up from the Register page shows up here with its payment, waitlist spot and team.</p><div class="row"><button class="btn" type="button" data-act="seed">Add sample sign ups</button></div></div>';
    return note() + '<div class="of-tools"><div class="fld of-q"><label for="of_q">Search</label><input id="of_q" type="search" placeholder="Athlete, parent, email or code" value="' + esc(st.q) + '" autocomplete="off"></div>' +
      chips('grp', GROUPS, st.grp) + chips('status', STATUS, st.status) + '</div>' +
      '<div class="of-sum"><b>' + plural(list.length, 'sign up', 'sign ups') + '</b>' + (owe ? '<span>' + money(owe) + ' owed</span>' : '') +
      '<div class="row"><button class="btn btn--line btn--sm" type="button" data-act="csv">Download list</button><button class="btn btn--line btn--sm" type="button" data-act="mail">Email these families</button><button class="btn btn--line btn--sm" type="button" data-act="sizes" aria-expanded="' + !!st.sizes + '">Uniform sizes</button></div></div>' +
      (st.sizes ? sizes(list) : '') +
      (list.length ? '<div class="of-regs">' + list.map(regRow).join('') + '</div>' : '<p class="mute">Nobody matches. Clear the search or pick All.</p>') +
      '<div class="of-foot"><button class="btn btn--line btn--sm" type="button" data-act="seed">Add more sample sign ups</button><button class="btn btn--line btn--sm" type="button" data-act="unseed">Remove the sample sign ups</button></div>';
  }
  function sizes(list) {
    var c = { Jersey: {}, Shorts: {}, Reversible: {} }, n = 0;
    list.filter(function (r) { return r.status !== 'cancelled'; }).forEach(function (r) {
      if (r.jersey && r.uni !== 'have') { c.Jersey[r.jersey] = (c.Jersey[r.jersey] || 0) + 1; n++; }
      if (r.shorts && r.uni !== 'have') c.Shorts[r.shorts] = (c.Shorts[r.shorts] || 0) + 1;
      if (r.rev) { c.Reversible[r.rev] = (c.Reversible[r.rev] || 0) + 1; n++; }
    });
    var ORDER = ['YXS', 'YS', 'YM', 'YL', 'AS', 'AM', 'AL', 'AXL'];
    var parts = Object.keys(c).filter(function (k) { return Object.keys(c[k]).length; }).map(function (k) {
      return '<div><h4>' + k + '</h4><div class="of-sz">' + ORDER.filter(function (s) { return c[k][s]; }).map(function (s) { return '<span><b>' + c[k][s] + '</b>' + s + '</span>'; }).join('') + '</div></div>';
    });
    return '<div class="of-box of-sizes">' + (parts.length ? parts.join('') + '<p class="mute" style="margin:0;font-size:14px">For the sign ups shown above. Players who already have a uniform are left out. Send this to the BSN store order.</p>' : '<p class="mute" style="margin:0">No uniform sizes in this list.</p>') + '</div>';
  }
  function csv(list) {
    var o = O(), rows = [['Code', 'Signed up', 'Program', 'Details', 'First', 'Last', 'Grade', 'Birthday', 'Practice area', 'Parent', 'Email', 'Phone', 'Street', 'City', 'State', 'Zip', 'Jersey', 'Shorts', 'Reversible', 'Status', 'Fee', 'Paid', 'Owed', 'Team', 'Tryout number', 'Notes']];
    list.forEach(function (r) { rows.push([r.code, (r.at || '').slice(0, 10), r.programName, r.what, r.first, r.last, o.grade(r), r.bday, r.area, r.pname, r.email, r.phone, r.street, r.city, r.state, r.zip, r.jersey, r.shorts, r.rev, r.status || 'confirmed', r.total || 0, o.isPaid(r) ? 'Yes' : 'No', o.owed(r), r.team, r.checkIn ? r.checkIn.num : '', r.notes]); });
    function cell(v) { v = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'empire-sign-ups-' + o.iso(new Date()) + '.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  function editReg(code, fn) { var R = O().regs(); R.forEach(function (r) { if (r.code === code) fn(r); }); O().saveRegs(R); }

  /* sample families: made up names, example.com emails, 555 numbers; flagged seed so they can be removed */
  function seed() { return O().seedDemo(); }

  /* ================= Messages ================= */
  function audOpts() {
    var o = O(), t = o.iso(o.today()), tm = o.iso(o.addDays(o.today(), 1)), G = o.locs().filter(function (l) { return l.kind === 'home' || l.kind === 'practice'; });
    var groups = [['Everyone', [['all', 'Every family signed up'], ['owes', 'Families who owe money'], ['wait', 'Families on a waitlist']]],
      ['Practicing today', G.map(function (l) { return ['gym:' + l.id + ':' + t, 'At ' + l.name + ' today']; })],
      ['Practicing tomorrow', G.map(function (l) { return ['gym:' + l.id + ':' + tm, 'At ' + l.name + ' tomorrow']; })],
      ['Teams', o.CURRENT.map(function (x) { return ['team:' + x, x]; })],
      ['Programs', o.programs().map(function (p) { return ['prog:' + p.id, p.name]; })]];
    return groups.map(function (g) { return '<optgroup label="' + esc(g[0]) + '">' + g[1].map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === st.msg.aud ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</optgroup>'; }).join('');
  }
  function vMessages() {
    var o = O(), M = o.msgs().slice().reverse();
    return note() + '<p class="of-lede">Text or email families in seconds. Pick who gets it from your sign ups, teams and practice gyms. Families see every message in My family.</p>' +
      '<div class="of-two"><form class="of-box of-form" data-of="msg" novalidate><h3 class="of-h3">New message</h3>' +
      '<div class="fld"><label for="of_ma">Send to</label><select id="of_ma" name="aud">' + audOpts() + '</select></div>' +
      '<fieldset class="fld"><legend>How</legend>' + chips('ch', [['text', 'Text'], ['email', 'Email'], ['both', 'Text and email']], st.msg.ch) + '</fieldset>' +
      '<fieldset class="fld"><legend>Start from</legend>' + chips('tpl', TPL.map(function (x) { return [x[0], x[1]]; }), st.msg.tpl) + '</fieldset>' +
      '<div class="fld" id="of_msubj"' + (st.msg.ch === 'text' ? ' hidden' : '') + '><label for="of_ms">Email subject</label><input id="of_ms" name="subj" maxlength="90" value="' + esc(st.msg.subj) + '" autocomplete="off"></div>' +
      '<div class="fld"><label for="of_mt">Message</label><textarea id="of_mt" name="text" maxlength="480">' + esc(st.msg.text) + '</textarea><span class="of-count" id="of_mc"></span></div>' +
      '<p class="of-bad" id="of_merr" role="alert" hidden></p><div class="row"><button class="btn" type="submit" id="of_msend">Send</button></div></form>' +
      '<div class="of-box"><h3 class="of-h3">Who gets it</h3><div id="of_mprev" aria-live="polite"></div></div></div>' +
      '<div class="of-box" style="margin-top:18px"><h3 class="of-h3">Sent</h3>' + (M.length ? '<ul class="of-sent">' + M.slice(0, 20).map(function (m) {
        return '<li><div class="of-pl__hd"><b>' + esc(m.label) + '</b><span class="of-pills">' + pill('gold', m.ch === 'both' ? 'Text and email' : m.ch === 'email' ? 'Email' : 'Text') + pill('mute', plural(m.n, 'family', 'families')) + '</span></div><p>' + esc(m.text) + '</p><span class="of-pl__s">' + esc(ago(m.at)) + (m.auto ? ', sent when the gym was closed' : '') + '</span></li>';
      }).join('') + '</ul>' : '<p class="mute" style="margin:0">Nothing sent yet.</p>') + '</div>';
  }
  function fillTpl(txt) {
    var o = O(), a = st.msg.aud.split(':'), g = a[0] === 'gym' ? o.loc(a[1]) : null;
    return txt.replace('{gym}', g ? g.name : 'the gym').replace('{text}', D.office.text);
  }
  function msgPrev() {
    var o = O(), el = $('of_mprev'); if (!el) return;
    var A = o.audience(st.msg.aud), F = A.fams, ch = st.msg.ch, reach = F.filter(function (f) { return ch === 'email' ? f.email : ch === 'text' ? f.phone : (f.email || f.phone); });
    var n = st.msg.text.length, seg = Math.max(1, Math.ceil(n / 160));
    var mc = $('of_mc'); if (mc) mc.textContent = n + ' letters' + (ch !== 'email' && n ? ', ' + plural(seg, 'text', 'texts') + ' each' : '');
    var sb = $('of_msend'); if (sb) sb.textContent = reach.length ? 'Send to ' + plural(reach.length, 'family', 'families') : 'Send';
    el.innerHTML = '<p class="of-mto"><b>' + plural(reach.length, 'family', 'families') + '</b><span>' + esc(A.label) + '</span></p>' +
      (reach.length ? '<ul class="of-mlist">' + reach.slice(0, 5).map(function (f) { return '<li><b>' + esc(f.pname || f.email) + '</b><span>' + esc(Object.keys(f.kids).map(function (k) { return k.split(' ')[0]; }).join(', ')) + (ch !== 'email' && f.phone ? ', ' + esc(f.phone) : '') + '</span></li>'; }).join('') + (reach.length > 5 ? '<li class="mute">and ' + (reach.length - 5) + ' more</li>' : '') + '</ul>'
        : '<p class="mute">Nobody in this group yet.' + (o.regs().length ? '' : ' Add sample sign ups on the Overview.') + '</p>') +
      (st.msg.text ? '<div class="of-phone"><span>Empire Basketball</span><p>' + esc(st.msg.text) + '</p></div>' : '');
  }

  /* ================= Programs ================= */
  function vPrograms() {
    var o = O(), P = o.programs(), groups = [];
    P.forEach(function (p) { if (groups.indexOf(p.group) < 0) groups.push(p.group); });
    return note() + '<p class="of-lede">These settings drive the sign up page. Parents see the spots left, join a waitlist when it is full, or see Closed.</p>' +
      groups.map(function (g) {
        return '<h3 class="of-h3 of-gh">' + esc(g) + '</h3><div class="of-progs">' + P.filter(function (p) { return p.group === g; }).map(function (p) {
          var pct = Math.min(100, Math.round(p.taken / p.cap * 100)), L = o.loc(p.loc);
          return '<div class="of-prog" data-pid="' + p.id + '"><div class="of-pl__hd"><h4>' + esc(p.name) + '</h4>' + statePill(p) + '</div>' +
            '<p class="of-prog__m">' + esc(p.when) + (p.fee ? ', ' + money(p.fee) : ', fee set per camp') + (L ? ', ' + esc(L.name) : '') + (p.now ? ', running now' : '') + '</p>' +
            '<div class="of-bar of-bar--big"><i style="width:' + pct + '%"></i></div><p class="of-pl__s"><b>' + p.taken + '</b> of ' + p.cap + ' spots filled' + (p.waiting ? ', <b>' + p.waiting + '</b> on the waitlist' : '') + '</p>' +
            '<div class="of-prog__c"><div class="of-step"><span>Spots</span><button type="button" data-act="cap" data-d="-1" aria-label="One fewer spot">-</button><input type="number" min="1" max="999" value="' + p.cap + '" data-act="capset" aria-label="Spots for ' + esc(p.name) + '"><button type="button" data-act="cap" data-d="1" aria-label="One more spot">+</button></div>' +
            sw('open', p.open, p.open ? 'Sign ups open' : 'Sign ups closed') + sw('wait', p.wait, p.wait ? 'Waitlist when full' : 'No waitlist') + '</div>' +
            (p.left > 0 && p.waiting > 0 ? '<button class="btn btn--sm" type="button" data-act="promote">Give the next ' + Math.min(p.left, p.waiting) + ' a spot</button>' : '') + '</div>';
        }).join('') + '</div>';
      }).join('') + '<p class="mute" style="font-size:14px;margin-top:18px">Spot counts start as samples. Set the real ones before sign ups open.</p>';
  }
  function setProg(pid, fn) { var o = O(), s = o.progSet(), p = o.program(pid); var cur = s[pid] || { cap: p.cap, open: p.open, wait: p.wait }; fn(cur); s[pid] = cur; o.saveProgSet(s); }
  function promote(pid) {
    var o = O(), p = o.program(pid); if (!p) return 0;
    var line = o.regs().filter(function (r) { return r.status === 'waitlist' && o.regIds(r)[0] === pid; }).sort(function (a, b) { return a.at < b.at ? -1 : 1; }).slice(0, p.left).map(function (r) { return r.code; });
    var R = o.regs(); R.forEach(function (r) { if (line.indexOf(r.code) >= 0) { r.status = 'confirmed'; r.placedAt = new Date().toISOString(); } }); o.saveRegs(R);
    return line.length;
  }

  /* ================= Tryout check in ================= */
  function vCheckin() {
    var o = O(), P = o.programs().filter(function (p) { return p.prog === 'tryout'; }), p = P.filter(function (x) { return x.id === st.ck; })[0] || P[0];
    if (!p) return note() + '<p class="mute">No tryouts set up.</p>';
    var all = o.regs().filter(function (r) { return o.regHas(r, p.id) && (r.status || 'confirmed') === 'confirmed'; }), q = st.ckq.toLowerCase();
    var list = all.filter(function (r) { return !q || name(r).toLowerCase().indexOf(q) >= 0 || (r.checkIn && String(r.checkIn.num) === q.replace('#', '')); });
    var inN = all.filter(function (r) { return r.checkIn; }).length, byDiv = {};
    list.forEach(function (r) { var k = o.grade(r) || 'Grade not set'; (byDiv[k] = byDiv[k] || []).push(r); });
    var order = DIVS.concat(['Grade not set']).filter(function (k) { return byDiv[k]; });
    return note() + '<div class="of-ck__hd"><div><h3 class="of-h3">' + esc(p.name) + '</h3><p class="mute" style="margin:0">' + esc(p.when) + ' at Empire Gym</p></div><div class="of-ck__n"><b>' + inN + '</b><span>of ' + all.length + ' checked in</span></div></div>' +
      '<p class="of-lede">Tap Check in as each player arrives. They get the next tryout number for their pinny, and families who still owe can pay at the table.</p>' +
      '<div class="of-tools"><div class="fld of-q"><label for="of_ckq">Find a player</label><input id="of_ckq" type="search" placeholder="Name or tryout number" value="' + esc(st.ckq) + '" autocomplete="off"></div></div>' +
      (all.length ? order.map(function (k) {
        return '<h4 class="of-ck__g">' + esc(k) + ' <span>' + byDiv[k].length + '</span></h4><div class="of-cks">' + byDiv[k].sort(function (a, b) { return name(a) < name(b) ? -1 : 1; }).map(function (r) {
          var owes = o.owed(r);
          return '<div class="of-ck' + (r.checkIn ? ' is-in' : '') + '"><div class="of-ck__who"><b>' + esc(name(r)) + '</b><span>' + (owes ? 'Owes ' + money(owes) : r.total ? 'Paid' : 'No fee') + (r.area ? ', ' + esc(r.area) : '') + '</span></div>' +
            (owes ? '<button class="btn btn--line btn--sm" type="button" data-act="paid" data-code="' + esc(r.code) + '">Paid at table</button>' : '') +
            (r.checkIn ? '<span class="of-ck__num">#' + r.checkIn.num + '</span><button class="of-link" type="button" data-act="unck" data-code="' + esc(r.code) + '">Undo</button>' : '<button class="btn btn--sm" type="button" data-act="ck" data-code="' + esc(r.code) + '">Check in</button>') + '</div>';
        }).join('') + '</div>';
      }).join('') : '<div class="of-empty card"><h3>Nobody signed up yet</h3><p>Sign ups for this tryout show up here by grade.</p><div class="row"><button class="btn" type="button" data-act="seed">Add sample sign ups</button></div></div>') +
      '<div class="of-two" style="margin-top:28px"><form class="of-box" data-of="walkup" novalidate><h3 class="of-h3">Walk up</h3><p class="mute" style="font-size:15px">Not signed up online? Add them here. They get a number and owe the tryout fee.</p>' +
      '<div class="f2"><div class="fld"><label for="of_wf">First name</label><input id="of_wf" name="first" autocomplete="off"></div><div class="fld"><label for="of_wl">Last name</label><input id="of_wl" name="last" autocomplete="off"></div></div>' +
      '<div class="fld"><label for="of_wd">Grade</label><select id="of_wd" name="div">' + DIVS.map(function (d) { return '<option>' + d + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="of_we">Parent email</label><input id="of_we" name="email" type="email" autocomplete="off"></div>' +
      '<p class="of-bad" id="of_werr" role="alert" hidden></p><div class="row"><button class="btn btn--sm" type="submit">Add and check in</button></div></form>' +
      '<div class="of-box"><h3 class="of-h3">Coaches rate by number</h3><p class="mute" style="font-size:15px">Send every checked in number and grade to the Tryout night sheet on the Coach desk. Names stay in the office.</p><div class="row"><button class="btn btn--sm" type="button" data-act="tosheet"' + (inN ? '' : ' disabled') + '>Send ' + plural(inN, 'number', 'numbers') + ' to the sheet</button><a class="btn btn--line btn--sm" href="coach.html">Open the Coach desk</a></div><p class="of-ok" id="of_sheetok" role="status" hidden></p></div></div>';
  }
  function nextNum(pid) { var o = O(), m = 0; o.regs().forEach(function (r) { if (r.checkIn && o.regIds(r)[0] === pid) m = Math.max(m, r.checkIn.num); }); return m + 1; }
  function toSheet() {
    var o = O(), pid = st.ck, ev = []; try { ev = JSON.parse(localStorage.getItem('eh_evals') || '[]') || []; } catch (e) { ev = []; }
    var have = {}, n = 0; ev.forEach(function (p) { if (p && p.num) have[p.num] = 1; });
    o.regs().forEach(function (r) { if (r.checkIn && o.regIds(r)[0] === pid && !have[r.checkIn.num]) { ev.push({ id: uid('p'), num: r.checkIn.num, grade: shortGrade(r), s: {}, notes: '', flag: '', office: true }); n++; } });
    try { localStorage.setItem('eh_evals', JSON.stringify(ev)); } catch (e) { }
    return n;
  }

  /* ================= Gyms ================= */
  function vGyms() {
    var o = O(), L = o.locs(), today = o.iso(o.today());
    var up = o.closures().filter(function (c) { return c.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return note() + '<p class="of-lede">Edit a gym and it updates the Gyms page, team pages and directions everywhere. Close or move a day and every team that practices there sees it.</p>' +
      (up.length ? '<div class="of-box"><h3 class="of-h3">Coming up: closed or moved</h3><ul class="of-clos">' + up.map(function (c) {
        var l = o.loc(c.loc) || { name: 'Gym' }, to = c.to ? o.loc(c.to) : null;
        return '<li><div><b>' + esc(o.niceDay(c.date)) + ', ' + esc(l.name) + '</b><span>' + (c.kind === 'moved' && to ? 'Practices move to ' + esc(to.name) + (c.toCourt ? ', ' + esc(c.toCourt) : '') : 'Closed, practices cancelled') + (c.reason ? '. ' + esc(c.reason) : '') + '</span></div><button class="btn btn--line btn--sm" type="button" data-act="reopen" data-id="' + c.id + '">Reopen</button></li>';
      }).join('') + '</ul></div>' : '') +
      '<div class="of-gyms">' + L.map(function (l) {
        var s = o.gymStatus(l.id), uses = o.practice().filter(function (p) { return p.loc === l.id; }).length, pr = l.kind === 'home' || l.kind === 'practice';
        if (st.gymEdit === l.id) return gymForm(l);
        return '<div class="of-gym" data-loc="' + l.id + '"><div class="of-pl__hd"><h4>' + esc(l.name) + '</h4>' + (pr ? pill(s.k === 'open' ? 'ok' : s.k === 'off' ? 'bad' : 'warn', s.label + ' today') : pill('mute', esc(o.KINDS[l.kind] || 'Gym'))) + '</div>' +
          '<p class="of-prog__m">' + esc(l.addr || l.town || 'No address yet') + (l.sample ? ', sample gym' : '') + '</p>' +
          (pr ? '<p class="of-prog__m">' + plural((l.courts || []).length, 'court', 'courts') + ': ' + esc((l.courts || []).join(', ')) + '. ' + plural(uses, 'weekly practice', 'weekly practices') + '.</p>' : '') +
          (l.notes ? '<p class="of-gym__notes">' + esc(l.notes) + '</p>' : '') +
          '<div class="row"><button class="btn btn--line btn--sm" type="button" data-act="gedit">Edit</button>' + (pr ? '<button class="btn btn--sm" type="button" data-act="gclose" aria-expanded="' + (st.gymClose === l.id) + '">Close or move a day</button>' : '') + '</div>' +
          (st.gymClose === l.id ? closeForm(l) : '') + '</div>';
      }).join('') + (st.gymEdit === 'new' ? gymForm(null) : '') + '</div>' +
      '<div class="of-foot"><button class="btn btn--line btn--sm" type="button" data-act="gnew">Add a gym</button><button class="btn btn--line btn--sm" type="button" data-act="greset" data-arm="Tap again to reset">Reset gyms to the sample</button></div>';
  }
  function gymForm(l) {
    var o = O(); l = l || { id: '', name: '', kind: 'practice', town: '', addr: '', courts: ['Court 1'], what: '', notes: '' };
    return '<form class="of-gym of-form" data-of="gym" data-loc="' + esc(l.id) + '" novalidate><h4>' + (l.id ? 'Edit ' + esc(l.name) : 'New gym') + '</h4>' +
      '<div class="f2"><div class="fld"><label for="of_gn">Name</label><input id="of_gn" name="name" value="' + esc(l.name) + '" autocomplete="off"></div><div class="fld"><label for="of_gk">Used for</label><select id="of_gk" name="kind">' + Object.keys(o.KINDS).map(function (k) { return '<option value="' + k + '"' + (k === l.kind ? ' selected' : '') + '>' + o.KINDS[k] + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="f2"><div class="fld"><label for="of_ga">Street address</label><input id="of_ga" name="addr" value="' + esc(l.addr) + '" placeholder="Number, street, town, zip" autocomplete="off"></div><div class="fld"><label for="of_gt">Town</label><input id="of_gt" name="town" value="' + esc(l.town) + '" autocomplete="off"></div></div>' +
      '<div class="fld"><label for="of_gc">Courts, separated by commas</label><input id="of_gc" name="courts" value="' + esc((l.courts || []).join(', ')) + '" autocomplete="off"></div>' +
      '<div class="fld"><label for="of_gw">What happens here (shows on the Gyms page)</label><input id="of_gw" name="what" value="' + esc(l.what) + '" maxlength="160" autocomplete="off"></div>' +
      '<div class="fld"><label for="of_go">Good to know: parking, which door, where parents wait</label><textarea id="of_go" name="notes" maxlength="300">' + esc(l.notes) + '</textarea></div>' +
      '<p class="of-bad" id="of_gerr" role="alert" hidden></p><div class="row"><button class="btn btn--sm" type="submit">Save gym</button><button class="btn btn--line btn--sm" type="button" data-act="gcancel">Cancel</button>' +
      (l.id ? '<button class="btn btn--line btn--sm" type="button" data-act="gdel" data-arm="Tap again to remove">Remove gym</button>' : '') + '</div></form>';
  }
  function closeForm(l) {
    var o = O(), others = o.locs().filter(function (x) { return x.id !== l.id && (x.kind === 'home' || x.kind === 'practice'); });
    return '<form class="of-close" data-of="close" data-loc="' + l.id + '" novalidate><div class="f2"><div class="fld"><label for="of_cd">Day</label><input id="of_cd" name="date" type="date" value="' + o.iso(o.today()) + '"></div>' +
      '<div class="fld"><label for="of_ck">What happens</label><select id="of_ck" name="kind"><option value="closed">Closed, cancel practices</option>' + (others.length ? '<option value="moved">Move practices to another gym</option>' : '') + '</select></div></div>' +
      '<div class="f2" id="of_cmove" hidden><div class="fld"><label for="of_ct">Move to</label><select id="of_ct" name="to">' + others.map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('') + '</select></div><div class="fld"><label for="of_cc">Court</label><select id="of_cc" name="toCourt"></select></div></div>' +
      '<div class="fld"><label for="of_cr">Reason families will see</label><input id="of_cr" name="reason" maxlength="120" placeholder="School event in the gym" autocomplete="off"></div>' +
      '<label class="of-check"><input type="checkbox" name="bar" checked> Also put it on the announcement bar across the site</label>' +
      '<label class="of-check"><input type="checkbox" name="txt" checked> Text the families who practice there that day</label>' +
      '<div id="of_cprev" class="of-cprev" aria-live="polite"></div>' +
      '<div class="row"><button class="btn btn--sm" type="submit">Save and tell families</button><button class="btn btn--line btn--sm" type="button" data-act="gclose">Cancel</button></div></form>';
  }
  function closePrev() {
    var o = O(), f = document.querySelector('form[data-of="close"]'); if (!f) return;
    var lid = f.getAttribute('data-loc'), ds = f.elements.date.value, kind = f.elements.kind.value, move = $('of_cmove');
    move.hidden = kind !== 'moved';
    if (kind === 'moved') { var to = o.loc(f.elements.to.value), keep = f.elements.toCourt.value; f.elements.toCourt.innerHTML = ((to && to.courts) || []).map(function (c) { return '<option' + (c === keep ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join(''); }
    var el = $('of_cprev'); if (!/^\d{4}-\d{2}-\d{2}$/.test(ds)) { el.innerHTML = ''; return; }
    var w = o.day(ds).getDay(), hit = o.practice().filter(function (p) { return p.loc === lid && p.days.indexOf(w) >= 0; });
    if (!hit.length) { el.innerHTML = '<p class="mute" style="margin:0">No practices at this gym on ' + esc(o.niceDay(ds)) + '.</p>'; return; }
    var clash = [];
    if (kind === 'moved') hit.forEach(function (p) { var m = { id: 'x', loc: f.elements.to.value, court: f.elements.toCourt.value, days: [w], start: p.start, end: p.end }; o.practice().forEach(function (q) { if (q.loc === m.loc && o.overlap(m, q)) clash.push(p.team + ' would land on ' + q.team + ' (' + o.span(q.start, q.end) + ')'); }); });
    var nf = o.audience('gym:' + lid + ':' + ds).fams.filter(function (fm) { return fm.phone; }).length;
    el.innerHTML = '<b>' + plural(hit.length, 'practice', 'practices') + ' on ' + esc(o.niceDay(ds)) + (kind === 'moved' ? ' will move' : ' will be cancelled') + (nf ? ', ' + plural(nf, 'family', 'families') + ' to text' : '') + ':</b><ul>' + hit.map(function (p) { return '<li>' + esc(p.team) + ', ' + o.span(p.start, p.end) + '</li>'; }).join('') + '</ul>' +
      (clash.length ? '<p class="of-bad" style="margin:8px 0 0">Heads up: ' + esc(clash.join('; ')) + '. Pick another court or save anyway.</p>' : '');
  }

  /* ================= Practice times ================= */
  function vPractices() {
    var o = O(), L = o.locs().filter(function (l) { return l.kind === 'home' || l.kind === 'practice'; }), P = o.practice(), conf = o.conflicts(P);
    if (!L.some(function (l) { return l.id === st.pGym; })) st.pGym = L[0] ? L[0].id : '';
    var g = o.loc(st.pGym), here = P.filter(function (p) { return p.loc === st.pGym; }), bad = {};
    conf.forEach(function (c) { bad[c[0].id] = 1; bad[c[1].id] = 1; });
    var order = [1, 2, 3, 4, 5, 6, 0];
    return note() + '<p class="of-lede">The weekly practice board. Team pages, the Gyms page and each family\'s "my team" week all read from here.</p>' +
      (conf.length ? '<div class="of-box of-box--bad"><h3 class="of-h3">Double booked</h3><ul class="of-needs">' + conf.map(function (c) { var l = o.loc(c[0].loc) || {}; return '<li><span>' + esc(c[0].team) + ' and ' + esc(c[1].team) + ' share ' + esc(l.name || '') + ', ' + esc(c[0].court) + '.</span><button class="btn btn--line btn--sm" type="button" data-act="pedit" data-id="' + c[1].id + '" data-gym="' + c[1].loc + '">Fix</button></li>'; }).join('') + '</ul></div>' : '<p class="of-okline">No double booked courts.</p>') +
      '<div class="chips chips--dark of-chips" role="group" data-chips="pgym">' + L.map(function (l) { return '<button class="chip" type="button" data-v="' + l.id + '" aria-pressed="' + (l.id === st.pGym) + '">' + esc(l.name) + '</button>'; }).join('') + '</div>' +
      '<div class="of-week">' + order.map(function (d) {
        var day = here.filter(function (p) { return p.days.indexOf(d) >= 0; }).sort(function (a, b) { return o.mins(a.start) - o.mins(b.start); });
        return '<div class="of-wd' + (day.length ? '' : ' is-empty') + '"><h4>' + o.WK[d] + '</h4>' + (day.length ? day.map(function (p) {
          return '<button class="of-slot' + (bad[p.id] ? ' is-bad' : '') + (st.pEdit === p.id ? ' is-on' : '') + '" type="button" data-act="pedit" data-id="' + p.id + '"><b>' + o.span(p.start, p.end) + '</b><span>' + esc(p.team) + '</span><i>' + esc(p.court) + '</i></button>';
        }).join('') : '<p>Open</p>') + '</div>';
      }).join('') + '</div>' +
      (st.pEdit ? pracForm(P.filter(function (p) { return p.id === st.pEdit; })[0]) : st.pAdd ? pracForm(null) : '<div class="of-foot"><button class="btn btn--sm" type="button" data-act="padd">Add a practice time</button><button class="btn btn--line btn--sm" type="button" data-act="preset" data-arm="Tap again to reset">Reset to the sample board</button></div>') +
      (g && g.sample ? '<p class="mute" style="font-size:14px;margin-top:16px">' + esc(g.name) + ' is a sample gym. Rename it on the Gyms tab.</p>' : '');
  }
  function pracForm(p) {
    var o = O(), L = o.locs().filter(function (l) { return l.kind === 'home' || l.kind === 'practice'; });
    p = p || { id: '', team: o.CURRENT[0], loc: st.pGym, court: ((o.loc(st.pGym) || {}).courts || [''])[0], days: [], start: '18:00', end: '19:30' };
    var teams = o.CURRENT.concat(o.PROGRAM_ROWS).concat(['Gym rental']); if (teams.indexOf(p.team) < 0) teams.unshift(p.team);
    var lc = (o.loc(p.loc) || {}).courts || [];
    return '<form class="of-box of-form" data-of="prac" data-id="' + esc(p.id) + '" novalidate><h3 class="of-h3">' + (p.id ? 'Edit practice' : 'New practice time') + '</h3>' +
      '<div class="f2"><div class="fld"><label for="of_pt">Team or program</label><select id="of_pt" name="team">' + teams.map(function (t) { return '<option' + (t === p.team ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="of_pg">Gym</label><select id="of_pg" name="loc">' + L.map(function (l) { return '<option value="' + l.id + '"' + (l.id === p.loc ? ' selected' : '') + '>' + esc(l.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="f2"><div class="fld"><label for="of_pc">Court</label><select id="of_pc" name="court">' + lc.map(function (c) { return '<option' + (c === p.court ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div class="f2"><div class="fld"><label for="of_ps">Starts</label><input id="of_ps" name="start" type="time" step="900" value="' + p.start + '"></div><div class="fld"><label for="of_pe">Ends</label><input id="of_pe" name="end" type="time" step="900" value="' + p.end + '"></div></div></div>' +
      '<fieldset class="fld of-days"><legend>Days</legend><div class="chips chips--dark">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<label class="chip of-dchip"><input type="checkbox" name="days" value="' + d + '"' + (p.days.indexOf(d) >= 0 ? ' checked' : '') + '>' + o.WS[d] + '</label>'; }).join('') + '</div></fieldset>' +
      '<div id="of_pchk" class="of-cprev" aria-live="polite"></div>' +
      '<div class="row"><button class="btn btn--sm" type="submit" id="of_psave">Save practice</button><button class="btn btn--line btn--sm" type="button" data-act="pcancel">Cancel</button>' + (p.id ? '<button class="btn btn--line btn--sm" type="button" data-act="pdel">Remove</button>' : '') + '</div></form>';
  }
  function readPrac(f) {
    var days = [].slice.call(f.querySelectorAll('input[name="days"]:checked')).map(function (i) { return +i.value; });
    return { id: f.getAttribute('data-id') || uid('p'), team: f.elements.team.value, loc: f.elements.loc.value, court: f.elements.court.value, days: days, start: f.elements.start.value, end: f.elements.end.value };
  }
  function pracCheck() {
    var o = O(), f = document.querySelector('form[data-of="prac"]'), el = $('of_pchk'); if (!f || !el) return '';
    var p = readPrac(f), err = !p.days.length ? 'Pick at least one day.' : !p.start || !p.end ? 'Set a start and end time.' : o.mins(p.end) <= o.mins(p.start) ? 'The end time has to be after the start.' : '';
    if (err) { el.innerHTML = '<p class="of-bad" style="margin:0">' + err + '</p>'; return err; }
    var others = o.practice().filter(function (q) { return q.id !== p.id; }), hit = others.filter(function (q) { return o.overlap(p, q); });
    var dup = others.filter(function (q) { return q.team === p.team && q.days.some(function (d) { return p.days.indexOf(d) >= 0; }) && o.mins(q.start) < o.mins(p.end) && o.mins(p.start) < o.mins(q.end); });
    el.innerHTML = hit.length ? '<p class="of-bad" style="margin:0">' + esc(p.court) + ' is taken: ' + hit.map(function (q) { return esc(q.team) + ', ' + q.days.filter(function (d) { return p.days.indexOf(d) >= 0; }).map(function (d) { return o.WS[d]; }).join(' and ') + ' ' + o.span(q.start, q.end); }).join('; ') + '. Pick another court or time, or save anyway.</p>'
      : dup.length ? '<p class="of-bad" style="margin:0">' + esc(p.team) + ' already practices then at ' + esc((o.loc(dup[0].loc) || {}).name || '') + '.</p>'
      : '<p class="of-okline" style="margin:0">' + esc(p.court) + ' is free ' + p.days.map(function (d) { return o.WS[d]; }).join(', ') + ', ' + o.span(p.start, p.end) + '.</p>';
    var b = $('of_psave'); if (b) b.textContent = hit.length ? 'Save anyway' : 'Save practice';
    return '';
  }

  /* ================= events ================= */
  function onClick(e) {
    var o = O(), t = e.target.closest('[data-tab]'); if (t && !t.closest('#of_panel select')) { go(t.getAttribute('data-tab')); return; }
    var c = e.target.closest('[data-chips] .chip'); if (c && !c.classList.contains('of-dchip')) {
      var grp = c.closest('[data-chips]').getAttribute('data-chips'), v = c.getAttribute('data-v');
      if (grp === 'grp') st.grp = v; else if (grp === 'status') st.status = v; else if (grp === 'pgym') { st.pGym = v; st.pEdit = ''; st.pAdd = false; }
      else if (grp === 'ch') st.msg.ch = v; else if (grp === 'tpl') { st.msg.tpl = v; st.msg.text = fillTpl((TPL.filter(function (x) { return x[0] === v; })[0] || ['', '', ''])[2]); }
      st.open = ''; panel(); return;
    }
    var b = e.target.closest('[data-act]'); if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT') return;
    var act = b.getAttribute('data-act'), code = b.getAttribute('data-code'), pid = (b.closest('[data-pid]') || {}).getAttribute ? b.closest('[data-pid]').getAttribute('data-pid') : '';
    if (b.hasAttribute('data-arm')) { if (b.getAttribute('data-armed') !== '1') { var old = b.textContent; b.setAttribute('data-armed', '1'); b.textContent = b.getAttribute('data-arm'); setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-armed'); b.textContent = old; } }, 4000); return; } }
    if (act === 'undo') return doUndo();
    if (act === 'signout') { sset(SIGN, null); draw(); return; }
    if (act === 'seed') { var n; change(['eh_regs', 'eh_progset'], function () { n = seed(); }, ''); toast(n + ' sample sign ups added.', false); return; }
    if (act === 'unseed') { change(['eh_regs'], function () { o.saveRegs(o.regs().filter(function (r) { return !r.seed; })); }, 'Sample sign ups removed.'); return; }
    if (act === 'regopen') { st.open = st.open === code ? '' : code; panel(); var a = document.querySelector('[data-code="' + code + '"].of-reg__hd'); if (a) a.focus({ preventScroll: true }); return; }
    if (act === 'paid') { change(['eh_regs'], function () { editReg(code, function (r) { r.paid = !o.isPaid(r); r.paidAt = r.paid ? new Date().toISOString() : null; if (r.paid && r.pay === 'later') r.payLabel = 'Paid at the gym'; }); }, ''); return; }
    if (act === 'towait') { change(['eh_regs'], function () { editReg(code, function (r) { r.status = 'waitlist'; }); }, 'Moved to the waitlist.'); return; }
    if (act === 'place') { change(['eh_regs'], function () { editReg(code, function (r) { r.status = 'confirmed'; r.placedAt = new Date().toISOString(); }); }, 'Spot given.'); return; }
    if (act === 'cancel') { var was = o.regs().some(function (r) { return r.code === code && r.status === 'cancelled'; }); change(['eh_regs'], function () { editReg(code, function (r) { r.status = was ? 'confirmed' : 'cancelled'; }); }, was ? '' : 'Sign up cancelled.'); if (was) toast('Sign up restored.', false); return; }
    if (act === 'csv') return csv(shown());
    if (act === 'mail') { var em = []; shown().forEach(function (r) { if (r.email && em.indexOf(r.email) < 0 && r.status !== 'cancelled') em.push(r.email); }); if (!em.length) return toast('Nobody in this list has an email.', false); location.href = 'mailto:' + D.office.email + '?bcc=' + em.map(encodeURIComponent).join(',') + '&subject=' + encodeURIComponent('Empire Basketball'); return; }
    if (act === 'sizes') { st.sizes = !st.sizes; panel(); return; }
    if (act === 'cap') { change(['eh_progset'], function () { setProg(pid, function (s) { s.cap = Math.max(1, Math.min(999, (+s.cap || 1) + +b.getAttribute('data-d'))); }); }, ''); return; }
    if (act === 'open') { change(['eh_progset'], function () { setProg(pid, function (s) { s.open = s.open === false; }); }, ''); return; }
    if (act === 'wait') { change(['eh_progset'], function () { setProg(pid, function (s) { s.wait = s.wait === false; }); }, ''); return; }
    if (act === 'promote') { var k; change(['eh_regs'], function () { k = promote(pid); }, ''); toast(plural(k, 'family', 'families') + ' moved off the waitlist. The real office emails them.', false); return; }
    if (act === 'ck') { change(['eh_regs'], function () { var n2 = nextNum(st.ck); editReg(code, function (r) { r.checkIn = { num: n2, at: new Date().toISOString() }; }); }, ''); return; }
    if (act === 'unck') { change(['eh_regs'], function () { editReg(code, function (r) { delete r.checkIn; }); }, 'Check in undone.'); return; }
    if (act === 'tosheet') { var s = toSheet(); msg('of_sheetok', s ? plural(s, 'number', 'numbers') + ' sent. Coaches rate them on the Coach desk.' : 'Every checked in number is already on the sheet.'); return; }
    if (act === 'gedit') { st.gymEdit = b.closest('[data-loc]').getAttribute('data-loc'); st.gymClose = ''; panel(); return; }
    if (act === 'gnew') { st.gymEdit = 'new'; st.gymClose = ''; panel(); var f0 = document.querySelector('form[data-of="gym"]'); if (f0) { f0.scrollIntoView({ block: 'center' }); f0.elements.name.focus({ preventScroll: true }); } return; }
    if (act === 'gcancel') { st.gymEdit = ''; panel(); return; }
    if (act === 'gclose') { var lid = b.closest('[data-loc]').getAttribute('data-loc'); st.gymClose = st.gymClose === lid ? '' : lid; st.gymEdit = ''; panel(); return; }
    if (act === 'gdel') { var gid = b.closest('[data-loc]').getAttribute('data-loc'); if (o.practice().some(function (p) { return p.loc === gid; })) { msg('of_gerr', 'Move or remove the practices at this gym first.'); return; } change(['eh_locs'], function () { o.saveLocs(o.locs().filter(function (l) { return l.id !== gid; })); st.gymEdit = ''; }, 'Gym removed.'); return; }
    if (act === 'greset') { change(['eh_locs', 'eh_closures'], function () { lset('eh_locs', null); lset('eh_closures', null); st.gymEdit = ''; st.gymClose = ''; }, 'Gyms reset to the sample.'); return; }
    if (act === 'reopen') { var cid = b.getAttribute('data-id'); change(['eh_closures'], function () { o.saveClosures(o.closures().filter(function (c) { return c.id !== cid; })); }, 'Gym reopened for that day.'); return; }
    if (act === 'pedit') { st.pEdit = b.getAttribute('data-id'); if (b.getAttribute('data-gym')) st.pGym = b.getAttribute('data-gym'); st.pAdd = false; panel(); var f1 = document.querySelector('form[data-of="prac"]'); if (f1) f1.scrollIntoView({ block: 'center' }); return; }
    if (act === 'padd') { st.pAdd = true; st.pEdit = ''; panel(); var f2 = document.querySelector('form[data-of="prac"]'); if (f2) f2.scrollIntoView({ block: 'center' }); return; }
    if (act === 'pcancel') { st.pAdd = false; st.pEdit = ''; panel(); return; }
    if (act === 'pdel') { var id = st.pEdit; change(['eh_practice'], function () { o.savePractice(o.practice().filter(function (p) { return p.id !== id; })); st.pEdit = ''; }, 'Practice removed.'); return; }
    if (act === 'preset') { change(['eh_practice'], function () { lset('eh_practice', null); st.pEdit = ''; st.pAdd = false; }, 'Practice board reset to the sample.'); return; }
  }
  function onSubmit(e) {
    var f = e.target.closest('form[data-of]'); if (!f) return; e.preventDefault();
    var o = O(), k = f.getAttribute('data-of');
    if (k === 'signin') { if (f.elements.code.value.trim() === CODE) { sset(SIGN, '1'); draw(); var p = $('of_tabs'); if (p) p.querySelector('[aria-selected="true"]').focus(); } else msg('of_serr', 'That code did not work. The demo code is 2018.'); return; }
    if (k === 'gym') {
      var id = f.getAttribute('data-loc'), nm = clean(f.elements.name.value, 80);
      if (!nm) return msg('of_gerr', 'Give the gym a name.');
      var courts = f.elements.courts.value.split(',').map(function (s) { return clean(s, 40); }).filter(Boolean);
      if ((f.elements.kind.value === 'home' || f.elements.kind.value === 'practice') && !courts.length) return msg('of_gerr', 'Add at least one court, like Court 1.');
      change(['eh_locs'], function () {
        var L = o.locs(), rec = L.filter(function (l) { return l.id === id; })[0];
        if (!rec) { rec = { id: nm.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) + '-' + Math.random().toString(36).slice(2, 5) }; L.push(rec); }
        rec.name = nm; rec.kind = f.elements.kind.value; rec.addr = clean(f.elements.addr.value, 140); rec.town = clean(f.elements.town.value, 60); rec.courts = courts;
        rec.what = clean(f.elements.what.value, 160); rec.notes = clean(f.elements.notes.value, 300); if (rec.addr) { delete rec.mapq; if (rec.id !== 'empire') delete rec.map; } rec.sample = rec.sample && nm === (o.seedLocs().filter(function (s) { return s.id === rec.id; })[0] || {}).name;
        o.saveLocs(L); st.gymEdit = '';
      }, 'Gym saved.');
      return;
    }
    if (k === 'close') {
      var lid = f.getAttribute('data-loc'), ds = f.elements.date.value, kind = f.elements.kind.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ds)) return;
      var l = o.loc(lid), to = kind === 'moved' ? o.loc(f.elements.to.value) : null, reason = clean(f.elements.reason.value, 120), sent = 0;
      change(['eh_closures', 'eh_banner'], function () {
        var C = o.closures().filter(function (c) { return !(c.loc === lid && c.date === ds); });
        C.push({ id: uid('c'), loc: lid, date: ds, kind: kind === 'moved' ? 'moved' : 'closed', to: to ? to.id : '', toCourt: to ? f.elements.toCourt.value : '', reason: reason, at: new Date().toISOString() });
        o.saveClosures(C);
        if (f.elements.bar.checked) {
          var txt = l.name + ' is closed ' + o.niceDay(ds) + (to ? '. Practices move to ' + to.name + '.' : '. Practices there are cancelled.') + (reason ? ' ' + reason + '.' : '');
          try { localStorage.setItem('eh_banner', JSON.stringify({ text: txt.replace(/\.\./g, '.').slice(0, 140), link: 'gyms.html', on: true })); sessionStorage.removeItem('eh_banner_hide'); } catch (er) { }
        }
        if (f.elements.txt && f.elements.txt.checked) {
          var A = o.audience('gym:' + lid + ':' + ds), fams = A.fams.filter(function (fm) { return fm.phone; });
          if (fams.length) { sent = fams.length; o.sendMsg({ label: 'Practicing at ' + l.name + ', ' + o.niceDay(ds), aud: A.id, ch: 'text', text: 'Empire: ' + l.name + ' is closed ' + o.niceDay(ds) + (to ? '. Practice moves to ' + to.name + (f.elements.toCourt.value ? ', ' + f.elements.toCourt.value : '') + ', same time.' : '. Practice is cancelled.') + (reason ? ' ' + reason + '.' : ''), n: sent, codes: A.codes, auto: true }); }
        }
        st.gymClose = '';
      }, l.name + (to ? ' moved for ' : ' closed for ') + o.niceDay(ds) + '.');
      if (sent) { var tt = $('of_toast'); if (tt) tt.querySelector('span').textContent += ' ' + plural(sent, 'family', 'families') + ' texted (sample).'; }
      return;
    }
    if (k === 'prac') {
      var err = pracCheck(); if (err) return;
      var p = readPrac(f);
      change(['eh_practice'], function () { var P = o.practice(), i = -1; P.forEach(function (q, j) { if (q.id === p.id) i = j; }); if (i >= 0) P[i] = p; else P.push(p); o.savePractice(P); st.pEdit = ''; st.pAdd = false; st.pGym = p.loc; }, 'Practice saved.');
      return;
    }
    if (k === 'msg') {
      var A = o.audience(st.msg.aud), ch = st.msg.ch, reach = A.fams.filter(function (fm) { return ch === 'email' ? fm.email : ch === 'text' ? fm.phone : (fm.email || fm.phone); });
      var txt = clean(st.msg.text, 480);
      if (!txt) return msg('of_merr', 'Write the message first, or start from one of the ready made ones.');
      if (!reach.length) return msg('of_merr', 'Nobody in that group yet. Pick another group.');
      o.sendMsg({ label: A.label, aud: A.id, ch: ch, subj: ch === 'text' ? '' : clean(st.msg.subj, 90), text: txt, n: reach.length, codes: A.codes });
      st.msg.text = ''; st.msg.tpl = ''; panel(); toast('Sent to ' + plural(reach.length, 'family', 'families') + '. Sample: nothing really went out.', false);
      return;
    }
    if (k === 'walkup') {
      var fn = clean(f.elements.first.value, 40), ln = clean(f.elements.last.value, 40), em = clean(f.elements.email.value, 120);
      if (!fn || !ln) return msg('of_werr', 'Add a first and last name.');
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return msg('of_werr', 'Check the email.');
      var P2 = o.program(st.ck) || o.programs().filter(function (x) { return x.prog === 'tryout'; })[0];
      change(['eh_regs'], function () {
        var R = o.regs(), A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', cd = 'EMP-'; for (var i = 0; i < 5; i++) cd += A.charAt(Math.floor(Math.random() * A.length));
        R.push({ code: cd, at: new Date().toISOString(), program: 'tryout', programName: 'Travel tryout', season: P2.key, what: P2.name + ', walk up', first: fn, last: ln, div: f.elements.div.value, email: em, total: P2.fee || 30, pay: 'later', payLabel: 'Pay at the table', paid: false, walkup: true, sample: true, checkIn: { num: nextNum(P2.id), at: new Date().toISOString() } });
        o.saveRegs(R);
      }, fn + ' added and checked in.');
    }
  }
  function onInput(e) {
    var t = e.target;
    if (t.id === 'of_q') { st.q = t.value; var pos = t.selectionStart; panel(); var q = $('of_q'); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (er) { } } return; }
    if (t.id === 'of_ckq') { st.ckq = t.value; var p2 = t.selectionStart; panel(); var q2 = $('of_ckq'); if (q2) { q2.focus(); try { q2.setSelectionRange(p2, p2); } catch (er) { } } return; }
    if (t.closest('form[data-of="msg"]')) {
      if (t.name === 'aud') { st.msg.aud = t.value; if (st.msg.tpl && st.msg.tpl !== 'blank') { st.msg.text = fillTpl((TPL.filter(function (x) { return x[0] === st.msg.tpl; })[0] || ['', '', ''])[2]); var ta = $('of_mt'); if (ta) ta.value = st.msg.text; } }
      if (t.name === 'text') st.msg.text = t.value; if (t.name === 'subj') st.msg.subj = t.value;
      msgPrev(); return;
    }
    if (t.closest('form[data-of="close"]')) closePrev();
    if (t.closest('form[data-of="prac"]')) {
      if (t.name === 'loc') { var o = O(), L = o.loc(t.value), cs = t.form.elements.court; cs.innerHTML = ((L && L.courts) || []).map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); }
      pracCheck();
    }
  }
  function onChange(e) {
    var t = e.target, o = O();
    if (t.id === 'of_tab') { go(t.value); return; }
    if (t.getAttribute('data-act') === 'team') { var code = t.getAttribute('data-code'), v = t.value; change(['eh_regs'], function () { editReg(code, function (r) { r.team = v; }); }, ''); toast(v ? 'Placed on ' + v + '.' : 'Team cleared.', false); return; }
    if (t.getAttribute('data-act') === 'capset') { var pid = t.closest('[data-pid]').getAttribute('data-pid'), n = Math.max(1, Math.min(999, Math.round(+t.value) || 1)); change(['eh_progset'], function () { setProg(pid, function (s) { s.cap = n; }); }, ''); return; }
    onInput(e);
  }

  X.init.push(function (page) {
    if (page !== 'office') return;
    var root = $('of'); if (!root) return;
    draw();
    root.addEventListener('click', onClick);
    root.addEventListener('submit', onSubmit);
    root.addEventListener('input', function (e) { if (e.target.id === 'of_q' || e.target.id === 'of_ckq' || e.target.closest('form[data-of="close"], form[data-of="prac"], form[data-of="msg"]')) onInput(e); });
    root.addEventListener('change', function (e) { if (e.target.id === 'of_q' || e.target.id === 'of_ckq') return; onChange(e); });
  });
})();
