/* My family (family.html): a parent signs in with their email and any confirmation code and sees every kid,
   every sign up, what they owe, this week's practices and the office's messages, in one place.
   Reads the same sign ups and messages the Front Office uses (js/x-ops.js). Sample: saves on this device only. */
(function () {
  var X = window.EYA_X, D = window.EYA; if (!X) return;
  function O() { return window.EYA_OPS; }
  function H() { return window.EYA_H; }
  var SK = 'eh_family';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function money(n) { return '$' + Math.round(+n || 0).toLocaleString('en-US'); }
  function sget() { try { return sessionStorage.getItem(SK) || ''; } catch (e) { return ''; } }
  function sset(v) { try { if (v) sessionStorage.setItem(SK, v); else sessionStorage.removeItem(SK); } catch (e) { } }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
  function ago(at) { var t = Date.parse(at); if (isNaN(t)) return ''; var d = Math.floor((Date.now() - t) / 864e5); if (d < 1) return 'Today'; if (d === 1) return 'Yesterday'; if (d < 7) return d + ' days ago'; var x = new Date(t); return H().MONTHS[x.getMonth()] + ' ' + x.getDate(); }

  X.pages.family = function () {
    var h = H();
    return h.top('For families', 'My <em>family</em>', 'Every sign up, balance, practice and message for your kids, in one place.') +
      '<section class="sec fam-sec"><div class="wrap"><div id="fam" class="fam"></div></div></section>' +
      h.band('New to Empire?', 'Sign up', 'register.html');
  };

  function signin(err, v) {
    v = v || {};
    return '<div class="fam-in"><form class="card fam-sign" id="famf" novalidate>' + H().tag('Parents and guardians') + '<h2 class="fam-h">Sign in</h2>' +
      '<p class="mute" style="margin:0">Use the parent email from your sign up and any confirmation code from your emails.</p>' +
      '<div class="fld"><label for="fam_e">Parent email</label><input id="fam_e" name="email" type="email" inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="email" value="' + esc(v.email || '') + '"></div>' +
      '<div class="fld"><label for="fam_c">Confirmation code</label><input id="fam_c" name="code" placeholder="EMP-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(v.code || '') + '"></div>' +
      '<p class="fam-bad" id="fam_err" role="alert"' + (err ? '' : ' hidden') + '>' + esc(err || '') + '</p>' +
      '<div class="row"><button class="btn" type="submit">Open my family ' + H().arrow() + '</button></div></form>' +
      '<div class="fam-try"><h3>Just looking?</h3><p>Open a sample family to see what parents get: two kids, a team, a waitlist, a balance and messages from the office.</p><button class="btn btn--line" type="button" data-fam="sample">Open a sample family</button>' +
      '<p class="form__note">Sample site: families sign in with a code here. The real site gives each family its own login.</p></div></div>';
  }

  function statusPill(r) {
    var o = O();
    if (r.status === 'cancelled') return '<span class="fam-pill fam-pill--mute">Cancelled</span>';
    if (r.status === 'waitlist') return '<span class="fam-pill fam-pill--warn">Waitlist, number ' + o.waitPos(r) + ' in line</span>';
    return '<span class="fam-pill fam-pill--ok">' + (r.program === 'team' ? 'On the team' : r.program === 'bootcamp' ? 'Spot held' : 'Spot confirmed') + '</span>';
  }
  function payLine(r) {
    var o = O();
    if (r.status === 'cancelled' || r.program === 'team') return '';
    if (r.status === 'waitlist') return 'No charge until a spot opens';
    if (!r.total) return r.program === 'bootcamp' ? 'Fee set per camp, paid when the date is confirmed' : 'No fee';
    return o.isPaid(r) ? 'Paid ' + money(r.total) : 'Owes ' + money(o.owed(r));
  }
  function kidCard(name, list) {
    var o = O(), h = H(), team = list.filter(function (r) { return r.team && r.status !== 'cancelled'; }).map(function (r) { return r.team; })[0] || '';
    var grade = list.map(function (r) { return o.grade(r); }).filter(Boolean)[0] || '';
    var hasPrac = team && o.practice().some(function (p) { return p.team === team; });
    var dribbles = list.some(function (r) { return r.program === 'dribblers' && r.status === 'confirmed'; });
    var wk = hasPrac ? o.upcoming(7, function (p) { return p.team === team; }) : dribbles ? o.upcoming(7, function (p) { return p.team === 'Little Dribblers'; }) : [];
    var isTeam = (D.teams || []).some(function (x) { return x.name === team; });
    return '<article class="fam-kid"><div class="fam-kid__hd"><h3>' + esc(name) + '</h3><span>' + esc(grade) + (team ? ', ' + (isTeam ? '<a href="team.html?t=' + encodeURIComponent(team) + '">' + esc(team) + '</a>' : esc(team)) : '') + '</span></div>' +
      '<ul class="fam-regs">' + list.slice().sort(function (a, b) { return a.at < b.at ? 1 : -1; }).map(function (r) {
        var pl = payLine(r);
        return '<li><div><b>' + esc(r.program === 'team' ? 'Winter team: ' + (r.team || r.what) : r.programName + (r.what ? ', ' + r.what.replace(/, date to come$/, '') : '')) + '</b><span>' + [pl, r.checkIn ? 'Tryout number ' + r.checkIn.num : '', 'Code ' + esc(r.code)].filter(Boolean).join('. ') + '</span></div>' + statusPill(r) + '</li>';
      }).join('') + '</ul>' +
      (wk.length || hasPrac ? '<h4 class="fam-sub">' + (hasPrac ? 'Practices this week' : 'Little Dribblers this week') + '</h4>' + o.weekList(wk, { none: 'No practices in the next 7 days.' }) + '<div class="row" style="margin-top:12px"><button class="btn btn--line btn--sm" type="button" data-fam="ics" data-team="' + esc(hasPrac ? team : 'Little Dribblers') + '">Add to my calendar</button></div>' : '') +
      '</article>';
  }

  function view(f) {
    var o = O(), h = H(), codes = f.regs.map(function (r) { return r.code; }), owing = f.regs.filter(function (r) { return o.owed(r) > 0; }), total = owing.reduce(function (s, r) { return s + o.owed(r); }, 0);
    var M = o.msgs().filter(function (m) { return (m.codes || []).some(function (c) { return codes.indexOf(c) >= 0; }); }).reverse();
    var first = (f.pname || '').split(' ')[0] || 'there', kids = Object.keys(f.kids);
    var signed = kids.map(function (k) { var r = f.kids[k].filter(function (x) { return x.initials; }).sort(function (a, b) { return a.at < b.at ? 1 : -1; })[0]; return r ? [k, r] : null; }).filter(Boolean);
    return '<div class="fam-top"><div>' + h.tag('Signed in') + '<h2 class="fam-h">Hi, ' + esc(first) + '.</h2><p class="mute" style="margin:0">' + plural(kids.length, 'athlete', 'athletes') + ', ' + plural(f.regs.length, 'sign up', 'sign ups') + '.</p></div><button class="btn btn--line btn--sm" type="button" data-fam="out">Sign out</button></div>' +
      '<div class="fam-grid"><div class="fam-main">' +
      '<div class="fam-bal' + (total ? '' : ' is-clear') + '"><div><span class="tcard__d">Balance</span><b>' + (total ? money(total) : 'All paid up') + '</b>' +
      (total ? '<ul>' + owing.map(function (r) { return '<li>' + esc(r.first) + ', ' + esc(r.programName) + (r.what ? ' (' + esc(r.what.replace(/, date to come$/, '')) + ')' : '') + ': ' + money(o.owed(r)) + '</li>'; }).join('') + '</ul>' : '<p>Nothing due right now.</p>') + '</div>' +
      (total ? '<div class="fam-bal__go"><button class="btn" type="button" data-fam="pay">Pay ' + money(total) + '</button><p class="form__note">Sample: no card is taken, this just marks it paid. The real site opens a secure checkout.</p></div>' : '') + '</div>' +
      kids.map(function (k) { return kidCard(k, f.kids[k]); }).join('') +
      '<div class="row fam-more"><button class="btn" type="button" data-fam="sib">Sign up a brother or sister</button><a class="btn btn--line" href="gyms.html">Gyms and practices</a></div></div>' +
      '<aside class="fam-side"><div class="fam-box"><h3>Messages from Empire</h3>' + (M.length ? '<ul class="fam-msgs">' + M.slice(0, 12).map(function (m) { return '<li><span>' + esc(ago(m.at)) + ', ' + (m.ch === 'email' ? 'email' : m.ch === 'both' ? 'text and email' : 'text') + '</span><p>' + esc(m.text) + '</p></li>'; }).join('') + '</ul>' : '<p class="mute" style="margin:0">Texts and emails from the office show up here too, so nothing gets lost.</p>') + '</div>' +
      '<form class="fam-box" id="famd" novalidate><h3>Your details</h3><p class="mute" style="font-size:14px;margin:0 0 6px">Change it once, it updates every sign up.</p>' +
      '<div class="fld"><label for="famd_n">Parent name</label><input id="famd_n" name="pname" value="' + esc(f.pname) + '" autocomplete="name"></div>' +
      '<div class="fld"><label for="famd_p">Cell phone</label><input id="famd_p" name="phone" type="tel" value="' + esc(f.phone) + '" autocomplete="tel"></div>' +
      '<div class="fld"><label for="famd_e">Email</label><input id="famd_e" name="email" type="email" value="' + esc(f.email) + '" autocomplete="email"></div>' +
      '<p class="fam-bad" id="famd_err" role="alert" hidden></p><p class="fam-ok" id="famd_ok" role="status" hidden></p><div class="row"><button class="btn btn--line btn--sm" type="submit">Save my details</button></div></form>' +
      (signed.length ? '<div class="fam-box"><h3>Agreements on file</h3><ul class="fam-agree">' + signed.map(function (x) { var r = x[1]; return '<li><b>' + esc(x[0]) + '</b><span>Photos ' + (r.media === 'no' ? 'left out' : 'OK') + '. Risk agreed, initials ' + esc(r.initials) + ', ' + esc(ago(r.at)) + '.</span></li>'; }).join('') + '</ul></div>' : '') +
      '</aside></div>';
  }

  function draw(err, v) {
    var el = $('fam'); if (!el) return;
    var e = sget(), f = e ? O().familyOf(e) : null;
    if (e && !f) sset('');
    el.innerHTML = f ? view(f) : signin(err, v);
  }
  function editFamily(email, fn) { var o = O(), e = String(email).toLowerCase(), R = o.regs(); R.forEach(function (r) { if (String(r.email || '').toLowerCase() === e) fn(r); }); o.saveRegs(R); }

  X.init.push(function (page) {
    if (page !== 'family') return;
    var root = $('fam'); if (!root || !O()) return;
    draw();
    root.addEventListener('submit', function (ev) {
      ev.preventDefault(); var o = O();
      if (ev.target.id === 'famf') {
        var em = String(ev.target.elements.email.value || '').trim().toLowerCase(), c = String(ev.target.elements.code.value || '').trim().toUpperCase().replace(/\s+/g, '');
        if (c && c.indexOf('EMP-') !== 0 && /^EMP[A-Z0-9]{5}$/.test(c)) c = 'EMP-' + c.slice(3);
        var f = o.familyOf(em);
        if (!f || !f.regs.some(function (r) { return r.code === c; })) { draw('That email and code do not match a sign up on this device. Check the code in your confirmation email, or text the office at ' + D.office.text + '.', { email: ev.target.elements.email.value, code: ev.target.elements.code.value }); var ce = $('fam_c'); if (ce) ce.focus(); return; }
        sset(em); draw(); window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 90 }); return;
      }
      if (ev.target.id === 'famd') {
        var fm = ev.target, cur = sget(), nm = String(fm.elements.pname.value).trim(), ph = String(fm.elements.phone.value).trim(), ne = String(fm.elements.email.value).trim().toLowerCase(), bad = $('famd_err'), ok = $('famd_ok');
        bad.hidden = true; ok.hidden = true;
        if (!nm || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ne)) { bad.textContent = 'Add your name and a working email.'; bad.hidden = false; return; }
        if (ne !== cur && o.familyOf(ne)) { bad.textContent = 'Another family already uses that email.'; bad.hidden = false; return; }
        editFamily(cur, function (r) { r.pname = nm; r.phone = ph; r.email = ne; });
        sset(ne); draw(); var k = $('famd_ok'); if (k) { k.textContent = 'Saved. Every sign up has your new details.'; k.hidden = false; }
      }
    });
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-fam]'); if (!b) return; var a = b.getAttribute('data-fam'), o = O();
      if (a === 'out') { sset(''); draw(); return; }
      if (a === 'sample') {
        if (!o.regs().some(function (r) { return r.seed; })) o.seedDemo();
        var F = o.families().filter(function (f) { return f.regs.some(function (r) { return r.seed; }); });
        F.sort(function (x, y) { return (Object.keys(y.kids).length - Object.keys(x.kids).length) || (y.regs.filter(function (r) { return r.status === 'waitlist'; }).length - x.regs.filter(function (r) { return r.status === 'waitlist'; }).length) || (y.regs.reduce(function (s, r) { return s + o.owed(r); }, 0) - x.regs.reduce(function (s, r) { return s + o.owed(r); }, 0)); });
        if (F[0]) { sset(F[0].key); draw(); window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 90 }); }
        return;
      }
      if (a === 'pay') { editFamily(sget(), function (r) { if (o.owed(r) > 0) { r.paid = true; r.paidAt = new Date().toISOString(); r.payLabel = 'Paid in My family (sample, not charged)'; } }); draw(); return; }
      if (a === 'ics') { o.saveIcs(b.getAttribute('data-team')); return; }
      if (a === 'sib') {
        var f = o.familyOf(sget()); if (!f) return; var r0 = f.regs[0] || {};
        try { localStorage.setItem('eh_reg_draft', JSON.stringify({ p: '', step: 0, d: { pname: f.pname, email: f.email, phone: f.phone, street: r0.street || '', city: r0.city || '', state: r0.state || 'NY', zip: r0.zip || '', last: r0.last || '' }, at: new Date().toISOString() })); } catch (e) { }
        location.href = 'register.html'; return;
      }
    });
  });
})();
