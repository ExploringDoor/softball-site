(function () {
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  // menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // header tightens after the first scroll (two thresholds so it never flickers)
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var onS = function () {
      var y = window.scrollY || 0;
      if (y > 60) hdr.classList.add('scrolled'); else if (y < 10) hdr.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  // ---------------------------------------------------------------- larger text, remembered on this device
  var bigs = document.querySelectorAll('[data-big]');
  var showBig = function () {
    var on = document.documentElement.classList.contains('big');
    bigs.forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); var em = b.querySelector('em'); if (em) em.textContent = on ? 'Normal text' : 'Larger text'; });
  };
  bigs.forEach(function (b) {
    b.addEventListener('click', function () {
      var on = document.documentElement.classList.toggle('big');
      try { localStorage.setItem('kasmer-big', on ? '1' : '0'); } catch (e) {}
      showBig();
    });
  });
  showBig();

  // ---------------------------------------------------------------- handouts: print one sheet
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.sheet').forEach(function (x) { x.classList.toggle('print-me', x.id === b.dataset.print); });
      window.print();
    });
  });

  // ---------------------------------------------------------------- good year, bad year (2027)
  var dol = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };
  var amt = function (id) { var x = document.getElementById(id); return x ? +x.value.replace(/[^0-9]/g, '') || 0 : 0; };
  var gb = document.getElementById('gb');
  if (gb) {
    var gout = document.getElementById('gb-out'), gIds = ['gb-s', 'gb-d', 'gb-a', 'gb-m'];
    var gbGo = function () {
      var s = amt('gb-s'), d = amt('gb-d'), a = amt('gb-a'), m = amt('gb-m');
      if (!gIds.some(function (i) { return document.getElementById(i).value; })) { gout.innerHTML = '<p class="calc-empty">Put in at least one price above to see the yearly totals.</p>'; return; }
      if (!s || !m) { gout.innerHTML = '<p class="calc-empty">' + (!s ? 'Add the supplement premium' : 'Add the Advantage plan&rsquo;s out of pocket limit') + ' to compare both paths.</p>'; return; }
      var B = 209.40, g1 = 12 * (B + s + d), b1 = g1 + 292 + 2400, g2 = 12 * (B + a), b2 = g2 + m + 2400, top = Math.max(b1, b2, g1, g2);
      var row = function (n, v, c) { return '<div class="gbr"><span>' + n + '</span><div class="gbt"><i class="' + c + '" style="width:' + Math.max(4, v / top * 100) + '%"></i></div><b>' + dol(v) + '</b></div>'; };
      var diffG = Math.abs(g1 - g2), diffB = Math.abs(b1 - b2);
      gout.innerHTML = '<div class="gbg"><h3>A good year</h3>' + row('Plan G', g1, 'c1') + row('Advantage', g2, 'c2') + '</div><div class="gbg"><h3>A bad year</h3>' + row('Plan G', b1, 'c1') + row('Advantage', b2, 'c2') + '</div>' +
        '<p class="res-note">In a good year, <strong>' + (g1 < g2 ? 'Plan G' : 'Advantage') + '</strong> costs about <strong>' + dol(diffG) + ' less</strong>. In a bad year, <strong>' + (b1 < b2 ? 'Plan G' : 'Advantage') + '</strong> costs about <strong>' + dol(diffB) + ' less</strong>. Cost is only part of it: doctors, travel and extras matter too. <a href="tel:+16102466768">Talk it through with Gary.</a></p>';
    };
    gIds.forEach(function (i) { document.getElementById(i).addEventListener('input', function () { setTimeout(gbGo, 0); }); });
    document.getElementById('gb-ex').addEventListener('click', function () { var v = ['150', '40', '0', '5,000']; gIds.forEach(function (i, k) { document.getElementById(i).value = v[k]; }); gbGo(); });
    document.getElementById('gb-clear').addEventListener('click', function () { gIds.forEach(function (i) { document.getElementById(i).value = ''; }); gbGo(); });
  }

  // ---------------------------------------------------------------- shared: timelines and calendar files
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var longD = function (d) { return MN[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
  var plus = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  var t0 = new Date(); t0 = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate());
  // items: [date or null, title, text, label when there is no date]
  var timeline = function (L) {
    return '<ol class="dtl">' + L.map(function (x) {
      var past = x[0] && x[0] < t0;
      return '<li class="' + (past ? 'past' : '') + '"><b>' + (x[0] ? longD(x[0]) + (past ? ' <i>passed</i>' : '') : x[3]) + '</b><h3>' + x[1] + '</h3><p>' + x[2] + '</p></li>';
    }).join('') + '</ol>';
  };
  var plain = function (h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
  var saveIcs = function (L, file) {
    var ymd = function (d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
    var safe = function (t) { return plain(t).replace(/([,;\\])/g, '\\$1'); };
    var o = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kasmer Benefits Consulting//Dates//EN', 'CALSCALE:GREGORIAN'];
    L.filter(function (x) { return x[0] && x[0] >= t0; }).forEach(function (x, i) {
      o.push('BEGIN:VEVENT', 'UID:kasmer-' + file + '-' + i + '-' + ymd(x[0]) + '@kasmerbenefits.com', 'DTSTAMP:' + ymd(t0) + 'T000000Z', 'DTSTART;VALUE=DATE:' + ymd(x[0]), 'DTEND;VALUE=DATE:' + ymd(plus(x[0], 1)), 'SUMMARY:' + safe(x[1]), 'DESCRIPTION:' + safe(x[2]) + ' Gary Kasmer (610) 246-6768', 'BEGIN:VALARM', 'TRIGGER:-P7D', 'ACTION:DISPLAY', 'DESCRIPTION:' + safe(x[1]), 'END:VALARM', 'END:VEVENT');
    });
    o.push('END:VCALENDAR');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o.join('\r\n')], { type: 'text/calendar;charset=utf-8' })); a.download = file + '.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  var mailTo = function (subj, body) { return 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body); };
  var asText = function (L) { return L.map(function (x) { return (x[0] ? longD(x[0]) : x[3]) + ': ' + plain(x[1]); }).join('\n'); };

  // ---------------------------------------------------------------- if the email app does not open, offer a copy of the message
  var helpMail = function (href) {
    var q = href.split('?')[1]; if (!q || q.indexOf('body=') < 0) return;
    var get = function (k) { var m = q.match(new RegExp('(?:^|&)' + k + '=([^&]*)')); return m ? decodeURIComponent(m[1]) : ''; };
    var msg = get('subject') + '\n\n' + get('body'), box = document.getElementById('mh');
    if (!box) { box = document.createElement('div'); box.id = 'mh'; box.className = 'mh'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
    box.innerHTML = '<button type="button" class="mh-x" aria-label="Close">&times;</button><p><b>Email did not open?</b> Copy your message, then paste it into any email to <span>Gary@kasmerbenefits.com</span>.</p><div><button type="button" class="btn btn-gold mh-c">Copy my message</button><a class="btn btn-ghost" href="tel:+16102466768">Call instead</a></div>';
    box.hidden = false;
    box.querySelector('.mh-x').onclick = function () { box.hidden = true; };
    box.querySelector('.mh-c').onclick = function () {
      var b = this, ok = function () { b.textContent = 'Copied'; };
      var old = function () { var t = document.createElement('textarea'); t.value = msg; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} t.remove(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(ok, old); else old();
    };
  };
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
    if (a) setTimeout(function () { helpMail(a.getAttribute('href')); }, 900);
  });

  // ---------------------------------------------------------------- first year on Medicare
  var fy = document.getElementById('fy');
  if (fy) {
    var fyL = [];
    var fyGo = function () {
      var m = document.getElementById('fy-m').value, y = +document.getElementById('fy-y').value.replace(/\D/g, ''), o = document.getElementById('fy-out'), b = document.getElementById('fy-btns');
      if (m === '' || y < 2000 || y > 2100) { o.innerHTML = '<p class="calc-empty">Your dates will show here.</p>'; b.hidden = true; return; }
      m = +m; var fall = new Date(m >= 11 ? y + 1 : y, 9, 15);
      if (new Date(fall.getFullYear(), 11, 7) < t0) fall = new Date(t0.getMonth() === 11 && t0.getDate() > 7 ? t0.getFullYear() + 1 : t0.getFullYear(), 9, 15);
      fyL = [[new Date(y, m + 6, 0), 'Last day of your supplement window', 'Until now no supplement company can turn you down for your health. This assumes you were 65 or older when Part B started.'],
        [new Date(y, m + 12, 0), 'Last day for your Welcome to Medicare visit', 'You only get one, in your first 12 months on Part B. Book it early.'],
        [new Date(y + 1, m, 1), 'Yearly wellness visits begin', 'Once you have had Part B for more than 12 months. If you had the Welcome visit, wait 12 months from that visit.'],
        [fall, 'Your next fall review', 'Annual Enrollment opens October 15 and runs to December 7. Check your drug or Advantage plan for next year.']];
      fyL.sort(function (a, c) { return a[0] - c[0]; });
      o.innerHTML = timeline(fyL); b.hidden = !fyL.some(function (x) { return x[0] >= t0; });
    };
    fy.addEventListener('input', fyGo); fy.addEventListener('change', fyGo);
    document.getElementById('fy-cal').addEventListener('click', function () { saveIcs(fyL, 'first-year-on-medicare'); });
  }

  // ---------------------------------------------------------------- HSA stop date
  var hs = document.getElementById('hs');
  if (hs) {
    var V = function (i) { return document.getElementById(i).value; };
    var my = function (d) { return MN[d.getMonth()] + ' ' + d.getFullYear(); };
    var hsGo = function () {
      var o = document.getElementById('hs-out'), by = +V('hs-by'), sy = +V('hs-sy');
      if (V('hs-bm') === '' || V('hs-sm') === '' || by < 2000 || sy < 2000 || by > 2100 || sy > 2100) { o.innerHTML = '<p class="calc-empty">Fill in both dates to see your last HSA month.</p>'; return; }
      var b = new Date(by, +V('hs-bm') - (document.getElementById('hs-1').checked ? 1 : 0), 1), sign = new Date(sy, +V('hs-sm'), 1), back = new Date(sy, +V('hs-sm') - 6, 1);
      var start = back > b ? back : b, last = new Date(start.getFullYear(), start.getMonth() - 1, 1), n = start.getMonth();
      var lim = { 2026: [4400, 8750], 2027: [4500, 9000] }[start.getFullYear()];
      var share = !n ? 'You have Medicare for all of ' + start.getFullYear() + ', so nothing can go in for that year.'
        : 'For ' + start.getFullYear() + ' you can put in <strong>' + n + ' of 12 months</strong> of the yearly limit' + (lim ? ', about ' + dol((lim[0] + 1000) * n / 12) + ' for coverage of just you or ' + dol((lim[1] + 1000) * n / 12) + ' for family coverage, with the age 55 extra included' : '') + '. Money from your employer counts toward it.';
      o.innerHTML = '<div class="res"><div><b>' + my(last) + '</b><span>Last month you can contribute for</span></div><div><b>' + my(start) + '</b><span>Part A would start</span></div><p class="res-note">' +
        (sign < b ? 'Signing up before 65 does not move it earlier. Part A starts the month you turn 65. ' : back > b ? 'Part A reaches back 6 months from when you sign up. ' : 'Part A reaches back to the month you turned 65. ') + share + '</p></div>';
    };
    hs.addEventListener('input', hsGo); hs.addEventListener('change', hsGo);
  }

  // ---------------------------------------------------------------- long term care planner
  var ltf = document.getElementById('ltcf');
  if (ltf) {
    var ltGo = function () {
      var c = amt('lt-c'), y = amt('lt-y'), n = amt('lt-n'), r = parseFloat(document.getElementById('lt-r').value), i = amt('lt-i'), sv = amt('lt-s'), o = document.getElementById('lt-out');
      if (!c || !n || document.getElementById('lt-y').value === '') { o.innerHTML = '<p class="calc-empty">Fill in the cost, the years until, and the years of care.</p>'; return; }
      r = isNaN(r) || r < 0 ? 0 : Math.min(r, 15);
      var m = c * Math.pow(1 + r / 100, y), tot = m * 12 * n, cov = i * 12 * n + sv, gap = Math.max(0, tot - cov);
      o.innerHTML = '<div class="res"><div><b>' + dol(m) + '</b><span>A month of care ' + (y ? 'in ' + y + ' year' + (y === 1 ? '' : 's') : 'today') + '</span></div><div><b>' + dol(tot) + '</b><span>For ' + n + ' year' + (n === 1 ? '' : 's') + ' of care</span></div><p class="res-note">' +
        (gap ? 'Your income and savings would cover about ' + dol(Math.min(cov, tot)) + '. That leaves about <strong>' + dol(gap) + '</strong>, or ' + dol(gap / (12 * n)) + ' a month, for a policy or family to carry.' : 'At these numbers your income and savings would cover it. A policy could still protect what you want to leave behind.') + ' <a href="tel:+16102466768">Talk it over with Gary.</a></p></div>';
    };
    ltf.addEventListener('input', function () { setTimeout(ltGo, 0); });
  }

  // ---------------------------------------------------------------- losing job coverage
  var lc = document.getElementById('lc');
  if (lc) {
    var lcL = [];
    var lcGo = function () {
      var v = document.getElementById('lc-d').value.split('-'), out = document.getElementById('lc-out'), btns = document.getElementById('lc-btns');
      if (v.length !== 3 || +v[0] < 2000) { out.innerHTML = '<p class="calc-empty">Pick your last day of coverage to see your deadlines.</p>'; btns.hidden = true; return; }
      var d = new Date(+v[0], +v[1] - 1, +v[2]), old = lc.querySelector('input[name=lc-a]:checked').value === 'o', size = lc.querySelector('input[name=lc-s]:checked').value;
      var next1 = new Date(d.getFullYear(), d.getMonth() + 1, 1), L = [];
      var endOfMonth = plus(d, 1).getDate() === 1;
      if (old) {
        L.push([d, 'Have Medicare Part B ready by this day', 'Sign up the month before, and ask for Part B to start the 1st of the month after your coverage ends, so there is no gap and no month paid twice.']);
        L.push([new Date(d.getFullYear(), d.getMonth() + 3, 0), 'Last day to join a drug plan or Advantage plan', 'Your window runs 2 full months after the month coverage ends. Advantage needs both Part A and Part B.']);
        L.push([plus(d, 63), 'Last day for certain supplement rights', 'If you already had Part B and the job plan paid second, you can buy certain supplements up to 63 days after it ends, whatever your health. New to Part B? You get 6 months from your Part B start instead.']);
        L.push([new Date(d.getFullYear(), d.getMonth() + 9, 0), 'Last day to sign up for Part B without a penalty', 'You get 8 months after the job or the coverage ends, whichever comes first. If you stopped working earlier, count from then. COBRA does not extend this.']);
      } else {
        L.push([d, 'Choose a Pennie plan by this day', 'Coverage can then start ' + longD(next1) + (endOfMonth ? ', with no gap.' : '. Your coverage ends mid month, so ask about the days in between.') + ' You can apply up to 60 days ahead. Pennie has to approve your proof that coverage is ending before you can pick a plan, so send it early.']);
        L.push([plus(d, 60), 'Last day to choose a Pennie plan', 'Losing job coverage gives you 60 days. After that you wait for open enrollment. Plans start the 1st of the month after you choose.']);
      }
      if (size !== 's') L.push([plus(d, 60), 'Last day to choose COBRA' + (size === 'x' ? ', if the employer has 20 or more' : ''), 'You get 60 days from the day coverage ends or the day you get the notice, whichever is later. After you choose, you have 45 days to make the first payment.' + (old ? ' At 65 or older, get Medicare in place first.' : '')]);
      L.sort(function (a, b) { return a[0] - b[0]; });
      if (size !== 'b' && old) L.push([null, 'Pennsylvania mini COBRA is not an option' + (size === 'x' ? ', if the employer has 2 to 19' : ''), 'It is not open to people who can get Medicare. Get Medicare in place now so you are not left without coverage.', 'Good to know']);
      if (size !== 'b' && !old) L.push([null, 'Last day to choose Pennsylvania mini COBRA' + (size === 'x' ? ', if the employer has 2 to 19' : ''), 'This one is short. You have 30 days from the day you get the notice, so open that letter right away. You need at least 3 months on the plan to qualify.', '30 days after your notice']);
      lcL = L; out.innerHTML = timeline(L); btns.hidden = false;
      document.getElementById('lc-cal').hidden = !L.some(function (x) { return x[0] && x[0] >= t0; });
      document.getElementById('lc-send').href = mailTo('I am losing my job coverage', 'Hi Gary,\n\nMy job coverage ends ' + longD(d) + '. I will be ' + (old ? '65 or older' : 'under 65') + '.\n\nMy dates from your website:\n' + asText(L) + '\n\nCould you help me compare my options?\n\nName:\nPhone:\n');
    };
    lc.addEventListener('input', lcGo); lc.addEventListener('change', lcGo);
    document.getElementById('lc-cal').addEventListener('click', function () { saveIcs(lcL, 'coverage-deadlines'); });
  }

  // ---------------------------------------------------------------- business renewal planner (suggested timeline)
  var rp = document.getElementById('rp-m');
  if (rp) {
    var rpL = [];
    rp.addEventListener('change', function () {
      var out = document.getElementById('rp-out'), btns = document.getElementById('rp-btns');
      if (rp.value === '') { out.innerHTML = '<p class="calc-empty">Choose your renewal month to see a suggested timeline.</p>'; btns.hidden = true; return; }
      var d = new Date(t0.getFullYear(), +rp.value, 1); if (d <= t0) d = new Date(t0.getFullYear() + 1, +rp.value, 1);
      rpL = [[plus(d, -120), 'Gather the basics', 'Employee ages and ZIP codes, who is enrolled, and what the business pays today.'],
        [plus(d, -90), 'Talk about what worked', 'Which doctors matter, what people complained about, and what you want to spend.'],
        [plus(d, -60), 'Compare the renewal', 'Put your renewal offer next to other plans and carriers.'],
        [plus(d, -45), 'Decide', 'Pick the plans and what the business will pay toward them.'],
        [plus(d, -30), 'Tell your team', 'Hold a meeting, answer questions and collect enrollment forms.'],
        [d, 'New plan year starts', 'New cards in hand, changes set up in payroll.']];
      out.innerHTML = timeline(rpL) + '<p class="small tl-n">A suggested pace, not carrier deadlines. Running late? Call anyway.</p>'; btns.hidden = false;
      document.getElementById('rp-send').href = mailTo('Our group plan renews ' + longD(d), 'Hi Gary,\n\nOur group plan renews ' + longD(d) + '. Could you review it with us?\n\nBusiness name:\nNumber of employees:\nCurrent carrier:\nName:\nPhone:\n');
    });
    document.getElementById('rp-cal').addEventListener('click', function () { saveIcs(rpL, 'renewal-timeline'); });
  }

  // ---------------------------------------------------------------- Plan G or Plan N
  var gnf = document.getElementById('gnf');
  if (gnf) {
    var gnGo = function () {
      var g = amt('gn-g'), n = amt('gn-n'), v = amt('gn-v'), er = amt('gn-e'), o = document.getElementById('gn-out');
      if (!g || !n) { o.innerHTML = '<p class="calc-empty">Put in both premiums to see which one costs less for you.</p>'; return; }
      var yg = g * 12, yn = n * 12 + v * 20 + er * 50, gap = (g - n) * 12, be = Math.floor((gap - er * 50) / 20);
      var tip = g <= n ? 'Plan G costs the same or less here and covers more, so it is the easy pick.'
        : yn < yg ? '<strong>Plan N</strong> comes out about <strong>' + dol(yg - yn) + ' a year</strong> lower at these numbers.'
        : yn > yg ? '<strong>Plan G</strong> comes out about <strong>' + dol(yn - yg) + ' a year</strong> lower at these numbers.' : 'They cost the same at these numbers.';
      o.innerHTML = '<div class="res"><div><b>' + dol(yg) + '</b><span>Plan G, per year</span></div><div><b>' + dol(yn) + '</b><span>Plan N, per year, with the full copay every time</span></div><p class="res-note">' + tip +
        (g > n && be > 0 ? ' Plan N stays ahead until about ' + be + ' office visit' + (be === 1 ? '' : 's') + ' a year' + (er ? ', counting your ER visits' : '') + '.' : '') + ' Either way you also pay the $292 Part B deductible. Switching later may mean health questions, so think past this year.</p></div>';
    };
    gnf.addEventListener('input', function () { setTimeout(gnGo, 0); });
  }

  // ---------------------------------------------------------------- yearly plan checkup
  var pc = document.getElementById('pc');
  if (pc) {
    var when = document.getElementById('pc-when'), md = (t0.getMonth() + 1) * 100 + t0.getDate();
    when.innerHTML = md >= 1015 && md <= 1207 ? '<b>You can switch now.</b> Annual Enrollment runs through December 7.'
      : md <= 331 ? '<b>On an Advantage plan?</b> You can make one change through March 31. Drug plans on their own can change starting October 15.'
      : md > 1207 ? '<b>Next chance:</b> Advantage plans can change once from January 1 to March 31. Everyone can switch starting October 15.'
      : '<b>Next chance:</b> Annual Enrollment, October 15 to December 7. Some life events open a window sooner.';
    when.innerHTML += ' You can apply to change a supplement any time, but health questions may apply.';
    pc.addEventListener('change', function () {
      var on = [];
      pc.querySelectorAll('li').forEach(function (li) {
        var c = li.querySelector('input'), p = li.querySelector('p'); p.hidden = !c.checked; li.classList.toggle('on', c.checked);
        if (c.checked) { on.push(c.dataset.t); if (c.dataset.h && !p.querySelector('a')) p.insertAdjacentHTML('beforeend', ' <a href="' + c.dataset.h + '">' + c.dataset.l + '</a>.'); }
      });
      document.getElementById('pc-c').textContent = on.length; document.getElementById('pc-w').textContent = on.length === 1 ? 'thing to look at' : 'things to look at';
      document.getElementById('pc-m').textContent = !on.length ? 'Tick what applies to you.' : on.length < 3 ? 'Worth a short call.' : 'Worth a full plan review.';
      var b = document.getElementById('pc-send'); b.hidden = !on.length;
      b.href = mailTo('Plan checkup', 'Hi Gary,\n\nI did the yearly plan checkup on your website. These are true for me:\n\n- ' + on.join('\n- ') + '\n\nCould we go over my plan?\n\nName:\nPhone:\n');
    });
  }

  // ---------------------------------------------------------------- Pennsylvania savings check
  var pah = document.getElementById('pah');
  if (pah) {
    var pahGo = function () {
      var inc = amt('pah-i'), two = pah.querySelector('input[name=ph]:checked').value === '2', o = document.getElementById('pah-out'), L = [];
      if (!document.getElementById('pah-i').value) { o.innerHTML = '<p class="calc-empty">Enter your income to see which programs to ask about.</p>'; return; }
      if (inc <= (two ? 17700 : 14500)) L.push(['PACE', 'Prescription help for people 65 and older. Call 1-800-225-7223.']);
      else if (inc <= (two ? 41500 : 33500)) L.push(['PACENET', 'Prescription help for people 65 and older. Call 1-800-225-7223.']);
      if (inc <= (two ? 2455 : 1816) * 12) L.push(['Medicare Savings Program', 'May pay your Part B premium. Savings limits apply.']);
      if (inc <= (two ? 32460 : 23940)) L.push(['Extra Help', 'Lowers Part D costs. Savings limits apply.']);
      o.innerHTML = L.length ? '<p class="pah-h">Worth asking about</p><ul class="pah-l">' + L.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>'
        : '<p class="pah-h">Above the usual limits</p><p class="res-note pah-n">These programs may not fit this year. A fall plan review is still the best way to cut drug costs. Under 65? <a href="individual-health.html">Ask us about Pennie.</a></p>';
    };
    pah.addEventListener('input', function () { setTimeout(pahGo, 0); });
    pah.addEventListener('change', pahGo);
  }

  // ---------------------------------------------------------------- site search
  var sb = document.querySelector('.srch-btn'), sp = document.getElementById('srch');
  if (sb && sp && window.KSEARCH) {
    var sq = document.getElementById('srch-q'), sr = document.getElementById('srch-r');
    var hay = window.KSEARCH.map(function (r) { return (r[0] + ' ' + r[3] + ' ' + r[2]).toLowerCase(); });
    var runS = function () {
      var words = sq.value.toLowerCase().split(/\s+/).filter(Boolean);
      sr.innerHTML = '';
      if (!words.length) return;
      var hits = [];
      window.KSEARCH.forEach(function (r, i) {
        if (!words.every(function (w) { return hay[i].indexOf(w) > -1; })) return;
        var t = r[0].toLowerCase(), score = 0;
        words.forEach(function (w) { if (t.indexOf(w) === 0) score += 3; else if (t.indexOf(w) > -1) score += 2; });
        hits.push([score, i]);
      });
      hits.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
      if (!hits.length) { var n = document.createElement('li'); n.className = 'none'; n.textContent = 'No match. Call Gary at (610) 246-6768 and ask.'; sr.appendChild(n); return; }
      hits.slice(0, 8).forEach(function (h) {
        var r = window.KSEARCH[h[1]], li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), sp2 = document.createElement('span');
        a.href = r[1]; b.textContent = r[0]; sp2.textContent = r[2]; a.appendChild(b); a.appendChild(sp2); li.appendChild(a); sr.appendChild(li);
      });
    };
    sb.addEventListener('click', function () {
      var open = sp.hidden; sp.hidden = !open; sb.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { if (nav) { nav.classList.remove('open'); if (btn) btn.setAttribute('aria-expanded', 'false'); } sq.focus(); }
    });
    sq.addEventListener('input', runS);
    var ns = document.querySelector('.nav-srch'); if (ns) ns.addEventListener('click', function () { sb.click(); });
    sq.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { sp.hidden = true; sb.setAttribute('aria-expanded', 'false'); sb.focus(); } });
    sr.addEventListener('click', function (ev) { if (ev.target.closest('a')) { sp.hidden = true; sb.setAttribute('aria-expanded', 'false'); } });
    if (btn) btn.addEventListener('click', function () { sp.hidden = true; sb.setAttribute('aria-expanded', 'false'); });
  }

  // open a letter or glossary card when the address points at it
  var openHash = function () {
    var id = location.hash.slice(1); if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') el.open = true;
  };
  openHash(); window.addEventListener('hashchange', openHash);

  // ---------------------------------------------------------------- text this page to a friend
  document.querySelectorAll('[data-share]').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var url = location.href.split('#')[0], title = document.title;
      if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
      if (/Android|iPhone|iPad/i.test(navigator.userAgent)) { location.href = 'sms:?&body=' + encodeURIComponent(title + ' ' + url); return; }
      var done = function () { b.textContent = 'Link copied. Paste it into a text.'; setTimeout(function () { b.textContent = label; }, 3500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link', url); });
      else window.prompt('Copy this link', url);
    });
  });

  // ---------------------------------------------------------------- the Medicare year wheel
  var yr = document.getElementById('yr');
  if (yr) {
    var ys = yr.querySelectorAll('.yr-s'), yp = yr.querySelectorAll('.yr-p'), ym = document.getElementById('yr-m'), yn = document.getElementById('yr-n');
    var nowM = new Date().getMonth();
    var pickM = function (i) {
      ys.forEach(function (g) { g.classList.toggle('on', +g.getAttribute('data-m') === i); });
      yp.forEach(function (d) { d.hidden = +d.getAttribute('data-m') !== i; });
      ym.textContent = ys[i].getAttribute('aria-label'); yn.textContent = i === nowM ? 'this month' : '';
    };
    ys.forEach(function (g) {
      var i = +g.getAttribute('data-m');
      g.addEventListener('click', function () { pickM(i); });
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pickM(i); } });
    });
    pickM(nowM);
  }

  var cp = document.getElementById('chk-print');
  if (cp) cp.addEventListener('click', function () { window.print(); });

  // ---------------------------------------------------------------- Medicare dates dial
  var dial = document.getElementById('dial');
  if (dial) {
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var NS = 'http://www.w3.org/2000/svg';
    var P = function (r, a) { a = a * Math.PI / 180; return [(110 + r * Math.cos(a)).toFixed(2), (110 + r * Math.sin(a)).toFixed(2)]; };
    var seg = function (a0, a1, ro, ri) {
      var p1 = P(ro, a0), p2 = P(ro, a1), p3 = P(ri, a1), p4 = P(ri, a0);
      return 'M' + p1 + 'A' + ro + ' ' + ro + ' 0 0 1 ' + p2 + 'L' + p3 + 'A' + ri + ' ' + ri + ' 0 0 0 ' + p4 + 'Z';
    };
    var el = function (tag, attrs, txt) {
      var n = document.createElementNS(NS, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (txt) n.textContent = txt;
      return n;
    };
    // labels: 12 months starting with the month the window opens, at the top
    var draw = function (labels, gs) {
      if (gs === undefined) gs = 3;
      while (dial.firstChild) dial.removeChild(dial.firstChild);
      for (var i = 0; i < 12; i++) {
        var a0 = -105 + i * 30 + 2, a1 = a0 + 26, mid = (a0 + a1) / 2;
        var cls = i < 3 ? 'pre' : i === 3 ? 'bday' : i < 7 ? 'post' : 'm';
        dial.appendChild(el('path', { d: seg(a0, a1, 108, 80), 'class': cls }));
        dial.appendChild(el('path', { d: seg(a0, a1, 75, 66), 'class': (i >= gs && i < gs + 6) ? 'gap' : 'gap-off' }));
        var t = P(94, mid);
        dial.appendChild(el('text', { x: t[0], y: t[1], 'class': i < 7 ? 'on' : '' }, labels[i]));
      }
    };
    var rel = ['3 BEF', '2 BEF', '1 BEF', '65', '1 AFT', '2 AFT', '3 AFT', '', '', '', '', ''];
    draw(rel);

    var bm = document.getElementById('bm'), bd = document.getElementById('bd'), by = document.getElementById('by');
    var list = document.getElementById('dt-list'), mid = document.getElementById('dial-mid');
    var note = document.getElementById('dt-note'), send = document.getElementById('dt-send');
    var btns = document.getElementById('dt-btns'), calBtn = document.getElementById('dt-cal'), calEvents = [];
    var base = list.innerHTML, baseMid = mid.innerHTML, baseNote = note.innerHTML;
    var fmt = function (d) { return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
    var run = function () {
      [bd, by].forEach(function (x) { x.value = x.value.replace(/\D/g, ''); });
      var m = bm.value === '' ? -1 : +bm.value, d = +bd.value, y = +by.value;
      var ok = m >= 0 && d >= 1 && d <= 31 && y >= 1900 && y <= 2100 && by.value.length === 4;
      if (!ok) { list.innerHTML = base; list.classList.remove('filled'); mid.innerHTML = baseMid; note.innerHTML = baseNote; btns.hidden = true; draw(rel); return; }
      // Medicare counts you as 65 the day before your birthday, so a birthday on the 1st moves everything up a month
      var em = m, ey = y + 65;
      if (d === 1) { em -= 1; if (em < 0) { em = 11; ey -= 1; } }
      var open = new Date(ey, em - 3, 1), cover = new Date(ey, em, 1);
      var close = new Date(ey, em + 4, 0), today = new Date(), late = false, over = false;
      // signing up in or after the birthday month means Part B starts the 1st of the next month
      if (today > new Date(close.getFullYear(), close.getMonth(), close.getDate(), 23, 59, 59)) over = true;
      else if (today >= cover) { late = true; cover = new Date(today.getFullYear(), today.getMonth() + 1, 1); }
      var gapEnd = new Date(cover.getFullYear(), cover.getMonth() + 6, 0);
      var labels = [];
      for (var i = 0; i < 12; i++) labels.push(MON[(open.getMonth() + i) % 12].toUpperCase());
      draw(labels, over ? 99 : (cover.getFullYear() - open.getFullYear()) * 12 + cover.getMonth() - open.getMonth());
      mid.innerHTML = '<b>65</b><span>' + (d === 1 ? 'Medicare month: ' : '') + MONTH[em] + ' ' + ey + '</span>';
      list.classList.add('filled');
      var coverT = over ? 'Depends on when you sign up' : fmt(cover), gapT = over ? '6 months from your Part B start' : MON[cover.getMonth()] + ' ' + cover.getFullYear() + ' to ' + MON[gapEnd.getMonth()] + ' ' + gapEnd.getFullYear();
      list.innerHTML =
        '<li class="k1"><span>Sign up window opens</span><b>' + fmt(open) + '</b></li>' +
        '<li class="k2"><span>' + (late ? 'Part B can start, if you sign up this month' : 'Coverage can start') + '</span><b>' + coverT + '</b></li>' +
        '<li class="k3"><span>Supplement protection</span><b>' + gapT + '</b></li>' +
        '<li class="k4"><span>Sign up window closes</span><b>' + fmt(close) + '</b></li>';
      var msg;
      if (over) msg = '<strong>Your first window has passed.</strong> You may still qualify for a Special Enrollment Period, and you can change plans every fall. Call us and we will sort out your options.';
      else if (late) msg = '<strong>Your window is open, so do not wait.</strong> Part B starts the month after you sign up, and your window closes ' + fmt(close) + '. Already signed up? Your start date is on your Medicare card, and your 6 supplement months run from there.';
      else if (open > new Date(today.getFullYear() + 3, today.getMonth(), 1)) msg = '<strong>You have time.</strong> Bookmark this page, or send your dates to Gary and we will reach out before your window opens.';
      else if (open <= today) msg = '<strong>Your window is open right now.</strong> Sign up with Social Security before ' + fmt(close) + ', and call us so your supplement or Advantage plan lines up.';
      else msg = '<strong>Your window is coming up.</strong> Supplement protection assumes your Part B starts ' + MON[cover.getMonth()] + ' ' + cover.getFullYear() + '. If you are still working, your dates may be different.';
      if (d === 1) msg += ' Born on the 1st? Medicare counts you as 65 a month early, so your dates move up a month.';
      note.innerHTML = msg;
      var body = 'Hi Gary,\n\nI used the Medicare dates tool on your website. My dates:\n\n' +
        'Sign up window opens: ' + fmt(open) + '\nCoverage can start: ' + coverT +
        '\nSupplement protection: ' + gapT +
        '\nSign up window closes: ' + fmt(close) + '\n\nCould you help me plan this out?\n\nName:\nPhone:\n';
      send.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('My Medicare dates') + '&body=' + encodeURIComponent(body);
      btns.hidden = false;
      calEvents = [['Medicare sign up window opens', open, 'Sign up for Parts A and B with Social Security. Questions: Gary Kasmer (610) 246-6768'],
        ['Medicare coverage can start', cover, 'Your Medicare and any new supplement or Advantage plan can start today if you signed up early.'],
        ['Medicare sign up window closes', close, 'Last day of your Initial Enrollment Period. Call Gary Kasmer (610) 246-6768 if you have not signed up.'],
        ['Medigap protection ends', gapEnd, 'Last day a supplement company cannot turn you down for your health (if your Part B started ' + MON[cover.getMonth()] + ' ' + cover.getFullYear() + ').']].filter(function (ev) { return !over && ev[1] >= new Date(today.getFullYear(), today.getMonth(), today.getDate()); });
      calBtn.hidden = !calEvents.length;
    };
    [bm, bd, by].forEach(function (x) { x.addEventListener('input', run); x.addEventListener('change', run); });
    // calendar file: all day events the person can add to their phone or computer calendar
    calBtn.addEventListener('click', function () {
      if (!calEvents.length) return;
      var ymd = function (d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
      var stamp = ymd(new Date()) + 'T000000Z';
      var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kasmer Benefits Consulting//Medicare dates//EN', 'CALSCALE:GREGORIAN'];
      calEvents.forEach(function (ev, i) {
        var next = new Date(ev[1].getFullYear(), ev[1].getMonth(), ev[1].getDate() + 1);
        lines.push('BEGIN:VEVENT', 'UID:kasmer-medicare-' + i + '-' + ymd(ev[1]) + '@kasmerbenefits.com', 'DTSTAMP:' + stamp,
          'DTSTART;VALUE=DATE:' + ymd(ev[1]), 'DTEND;VALUE=DATE:' + ymd(next), 'SUMMARY:' + ev[0], 'DESCRIPTION:' + ev[2],
          'BEGIN:VALARM', 'TRIGGER:-P7D', 'ACTION:DISPLAY', 'DESCRIPTION:' + ev[0] + ' in one week', 'END:VALARM', 'END:VEVENT');
      });
      lines.push('END:VCALENDAR');
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'my-medicare-dates.ics';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
  }

  // ---------------------------------------------------------------- which path finder
  var quiz = document.getElementById('quiz');
  if (quiz) {
    var segs = document.querySelectorAll('.qring .qs'), qout = document.getElementById('quiz-out');
    var qbtns = document.getElementById('qr-btns'), qsend = document.getElementById('qr-send'), qnext = document.getElementById('qr-next');
    var qcount = document.getElementById('q-count'), fsets = quiz.querySelectorAll('.q');
    var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
    var score = function () {
      var m = 0, a = 0, n = 0, reasons = [], timing = '', answers = [];
      fsets.forEach(function (fs, i) {
        var c = fs.querySelector('input:checked');
        fs.classList.toggle('done', !!c);
        segs[i].setAttribute('class', 'qs' + (c ? ' on' : ''));
        if (!c) return;
        n++; m += +c.dataset.m; a += +c.dataset.a;
        answers.push((i + 1) + '. ' + fs.querySelector('legend').textContent.replace(/^\d+/, '') + ' ' + c.nextElementSibling.textContent);
        if (c.dataset.s === 't') timing = c.dataset.r;
        else if (c.dataset.r) reasons.push([c.dataset.s, c.dataset.r]);
      });
      qcount.textContent = n;
      if (n < 3) {
        qout.innerHTML = '<p class="qr-k">Your result</p><h2 class="qr-t">' + (n ? 'Keep going. ' + (6 - n) + ' to go.' : 'Answer the questions to see which path fits.') + '</h2><p class="qr-s">Nothing you choose here is saved or sent anywhere.</p>';
        qbtns.hidden = true; return;
      }
      var lean = m - a >= 2 ? 'm' : a - m >= 2 ? 'a' : 'c';
      var title = lean === 'm' ? 'You are leaning toward Original Medicare with a Supplement.' : lean === 'a' ? 'You are leaning toward Medicare Advantage.' : 'It is a close call. Both paths could work for you.';
      segs.forEach(function (sg) { if (sg.getAttribute('class').indexOf('on') > -1 && lean !== 'c') sg.setAttribute('class', 'qs on-m'); });
      var li = reasons.map(function (r) { return '<li>' + esc(r[1]) + '</li>'; }).join('');
      if (timing) li += '<li class="t">' + esc(timing) + '</li>';
      qout.innerHTML = '<p class="qr-k">' + (n < 6 ? 'So far' : 'Your result') + '</p><h2 class="qr-t">' + title + '</h2>' + (li ? '<ul class="qr-list">' + li + '</ul>' : '') +
        '<p class="qr-s">A starting point, not a recommendation. Gary will check real plans for your county.</p>';
      qnext.href = lean === 'a' ? 'medicare.html#paths' : 'medicare-supplement-plans.html';
      qnext.innerHTML = (lean === 'a' ? 'Learn about Advantage plans' : 'Compare supplement plans') + ' <svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var body = 'Hi Gary,\n\nI used the Which path fits me? questions on your website.\n\nResult: ' + title + '\n\nMy answers:\n' + answers.join('\n') + '\n\nCould you help me look at real plans?\n\nName:\nPhone:\nZIP code:\n';
      qsend.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('Supplement or Advantage?') + '&body=' + encodeURIComponent(body);
      qbtns.hidden = false;
    };
    quiz.addEventListener('change', score);
  }

  // ---------------------------------------------------------------- glossary search
  var glq = document.getElementById('gl-q');
  if (glq) {
    var items = document.querySelectorAll('.gl'), none = document.getElementById('gl-none');
    glq.addEventListener('input', function () {
      var t = glq.value.trim().toLowerCase(), shown = 0;
      items.forEach(function (it) {
        var hit = !t || it.dataset.t.indexOf(t) > -1 || it.querySelector('dd').textContent.toLowerCase().indexOf(t) > -1;
        it.hidden = !hit; if (hit) shown++;
      });
      none.hidden = shown > 0;
    });
  }

  // ---------------------------------------------------------------- reviews switcher
  var vts = document.querySelectorAll('.vt');
  vts.forEach(function (b) {
    b.addEventListener('click', function () {
      vts.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      document.querySelectorAll('.vp').forEach(function (p) { p.hidden = p.dataset.v !== b.dataset.v; });
    });
  });

  // ---------------------------------------------------------------- IRMAA calculator, 2027 and 2026
  var calc = document.getElementById('irmaa');
  if (calc) {
    var BY = { 2027: [
      [112000, 224000, 209.40, 0, 0],
      [141000, 282000, 293.10, 83.70, 15.40],
      [177000, 354000, 418.80, 209.40, 39.70],
      [212000, 424000, 544.40, 335.00, 64.00],
      [499999.99, 749999.99, 670.00, 460.60, 88.30],
      [Infinity, Infinity, 711.80, 502.40, 96.40]
    ], 2026: [
      [109000, 218000, 202.90, 0, 0],
      [137000, 274000, 284.10, 81.20, 14.50],
      [171000, 342000, 405.80, 202.90, 37.50],
      [205000, 410000, 527.50, 324.60, 60.40],
      [499999.99, 749999.99, 649.20, 446.30, 83.30],
      [Infinity, Infinity, 689.90, 487.00, 91.00]
    ] }, Y = 2027;
    var out = document.getElementById('calc-out'), magi = document.getElementById('magi');
    var money = function (v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var go = function () {
      var raw = (magi.value || '').replace(/[^0-9]/g, '');
      var B = BY[Y], rows = document.querySelectorAll('.irmaa-tbl tbody.y' + (Y - 2000) + ' tr');
      document.querySelectorAll('.irmaa-tbl tr.hit').forEach(function (r) { r.classList.remove('hit'); });
      if (!raw) { out.innerHTML = '<p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p>'; return; }
      var inc = parseFloat(raw), joint = calc.querySelector('input[name=fs]:checked').value === 'joint';
      var i = 0; while (inc > B[i][joint ? 1 : 0]) i++;
      var r = B[i]; if (rows[i]) rows[i].classList.add('hit');
      var extra = (r[3] + r[4]) * 12;
      out.innerHTML = '<div class="res">' +
        '<div><b>' + money(r[2]) + '</b><span>Your Part B premium, per month</span></div>' +
        '<div><b>' + (r[4] ? '+' + money(r[4]) : '$0.00') + '</b><span>Part D surcharge, per month, on top of your plan</span></div>' +
        '<p class="res-note">' + (extra ? 'That is <strong>' + money(extra) + ' a year</strong> above the standard amounts, per person' + (joint ? ' (each spouse on Medicare pays it)' : '') + '. If your income has dropped since ' + (Y - 2) + ' because of retirement or another life change, you may be able to lower it. <a href="contact.html">Ask us how.</a>'
          : 'You pay the standard ' + Y + ' Part B premium, with no income surcharge.') + '</p></div>';
    };
    magi.addEventListener('input', function () {
      var d = magi.value.replace(/[^0-9]/g, '');
      magi.value = d ? Number(d).toLocaleString('en-US') : '';
      go();
    });
    document.querySelectorAll('.yrsw [data-y]').forEach(function (b) {
      b.addEventListener('click', function () {
        Y = +b.dataset.y; document.documentElement.setAttribute('data-y', Y);
        document.querySelectorAll('.yrsw [data-y]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        go();
      });
    });
    calc.querySelectorAll('input[name=fs]').forEach(function (r) { r.addEventListener('change', go); });
  }

  // ---------------------------------------------------------------- Medigap chart
  var gap = document.getElementById('gap');
  if (gap) {
    var pnote = document.getElementById('plan-note'), plist = document.getElementById('plan-list');
    var pick = function (p) {
      var same = gap.dataset.sel === p;
      gap.dataset.sel = same ? '' : p;
      gap.classList.toggle('has-sel', !same);
      gap.querySelectorAll('[data-p]').forEach(function (c) { c.classList.toggle('sel', !same && c.dataset.p === p); });
      document.querySelectorAll('.pchip').forEach(function (c) { c.setAttribute('aria-pressed', !same && c.dataset.plan === p ? 'true' : 'false'); });
      if (pnote && window.PLAN_NOTES) pnote.innerHTML = same ? 'Tap a plan to see what it covers.' : '<strong>Plan ' + p + ':</strong> ' + window.PLAN_NOTES[p];
      if (plist) {
        if (same) plist.innerHTML = '';
        else {
          var h = '<h3>What Plan ' + p + ' pays</h3><ul>';
          gap.querySelectorAll('tbody tr').forEach(function (tr) {
            var td = tr.querySelector('td[data-p="' + p + '"]'), t = td.textContent.trim();
            if (t === '·') return;
            var cls = td.classList.contains('y') ? 'y' : td.classList.contains('n') ? 'n' : 'p';
            h += '<li class="' + cls + '"><span>' + tr.querySelector('th').textContent + '</span><b>' + t.replace('***', '') + '</b></li>';
          });
          plist.innerHTML = h + '</ul>';
        }
      }
    };
    document.querySelectorAll('[data-plan]').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { pick(b.dataset.plan); });
    });
  }

  // ---------------------------------------------------------------- season strip: shows only during enrollment periods
  var season = document.getElementById('season');
  if (season) {
    var now = new Date(), yr = now.getFullYear(), day = new Date(yr, now.getMonth(), now.getDate());
    var daysTo = function (d) { return Math.round((d - day) / 864e5); };
    var left = function (d) { var n = daysTo(d); return n === 0 ? ', today.' : n === 1 ? ', tomorrow.' : '. ' + n + ' days left.'; };
    var callG = ' <a href="tel:+16102466768">Call Gary (610) 246-6768</a>', med = '', pen = '';
    var aepEnd = new Date(yr, 11, 7);
    if (day >= new Date(yr, 9, 15) && day <= aepEnd)
      med = '<b>Medicare Annual Enrollment ends December 7' + left(aepEnd) + '</b> <span>Last chance to change your Advantage or drug plan for January 1.</span>' + callG;
    else if (day >= new Date(yr, 9, 1) && day < new Date(yr, 9, 15))
      med = '<b>Medicare Annual Enrollment opens October 15.</b> <span>Next year&rsquo;s plans are out. Have us check yours against <a href="my-medicines.html">your medicine list</a>.</span>' + callG;
    else if (day <= new Date(yr, 2, 31))
      med = '<b>Medicare Advantage Open Enrollment runs through March 31.</b> <span>Not happy with your Advantage plan? You can switch once, or go back to Original Medicare.</span>' + callG;
    // Pennie (PA marketplace) dates for 2027 coverage: Nov 1 2026 to Jan 15 2027. January 1 start deadline was Dec 15, extended to Dec 22 after the Dec 10 outage
    var pJan = new Date(2026, 11, 22), pEnd = new Date(2027, 0, 15);
    if (day >= new Date(2026, 10, 1) && day <= pJan)
      pen = '<b>Pennie extended its deadline: sign up by December 22 for coverage on January 1' + left(pJan) + '</b> <span>We are a Pennie Certified Broker and can enroll you.</span>' + callG;
    else if (day > pJan && day <= pEnd)
      pen = '<b>Pennie open enrollment ends January 15' + left(pEnd) + '</b> <span>Sign up now for coverage starting February 1.</span>' + callG;
    var onMed = !!document.querySelector('.subnav');
    var txt = onMed ? (med || pen) : (pen || med);
    if (txt) { season.innerHTML = '<div class="wrap season-in">' + txt + '</div>'; season.hidden = false; }
  }

  // ---------------------------------------------------------------- late penalty calculator (2027)
  var pen = document.getElementById('pen');
  if (pen) {
    var pb = document.getElementById('pen-b'), pd = document.getElementById('pen-d'), pout = document.getElementById('pen-out');
    var dime = function (v) { return Math.round(v * 10) / 10; };
    var cash = function (v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var clean = function (x) { var n = parseInt(String(x.value).replace(/\D/g, ''), 10); n = isNaN(n) ? 0 : Math.min(n, 240); x.value = n; return n; };
    var calcPen = function () {
      var mb = clean(pb), md = clean(pd);
      if (!mb && !md) { pout.innerHTML = '<p class="calc-empty">Add months above to see what a late penalty would add to your premium.</p>'; return; }
      var yrs = Math.floor(mb / 12), b = dime(209.40 * 0.10 * yrs), d = md >= 3 ? dime(41.33 * 0.01 * md) : 0;
      var bNote = !mb ? 'No Part B penalty.' : yrs ? yrs * 10 + '% for ' + yrs + ' full year' + (yrs > 1 ? 's' : '') + ' late' : 'Under 12 months late, so no Part B penalty yet';
      var dNote = !md ? 'No Part D penalty.' : md < 3 ? 'A gap under 63 days in a row has no penalty' : md + '% of the base premium';
      var tot = (b + d) * 12;
      pout.innerHTML = '<div class="res">' +
        '<div><b>+' + cash(b) + '</b><span>Part B penalty, per month. ' + bNote + '</span></div>' +
        '<div><b>+' + cash(d) + '</b><span>Part D penalty, per month. ' + dNote + '</span></div>' +
        '<p class="res-note">' + (tot ? 'That is <strong>' + cash(tot) + ' a year</strong> on top of your normal premiums, every year you have the coverage. One call before your birthday avoids it. <a href="tel:+16102466768">Call Gary.</a>'
          : 'No penalty at these numbers. Keep it that way: call us before any coverage ends.') + '</p></div>';
    };
    pen.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () { var x = b.dataset.step === 'b' ? pb : pd; x.value = Math.max(0, clean(x) + +b.dataset.d); calcPen(); });
    });
    [pb, pd].forEach(function (x) { x.addEventListener('input', calcPen); x.addEventListener('focus', function () { if (x.value === '0') x.value = ''; }); x.addEventListener('blur', calcPen); });
  }

  // ---------------------------------------------------------------- my medicine list: kept on this device, sent only by the person
  var ml = document.getElementById('ml');
  if (ml) {
    var KEY = 'kasmer-medicine-list', state = { meds: [], docs: [], pharmacy: '', zip: '', name: '', phone: '' };
    try { var got = JSON.parse(localStorage.getItem(KEY) || 'null'); if (got && got.meds) state = got; } catch (er) { }
    var FIELDS = {
      meds: [['name', 'Medicine', 'For example: Lisinopril'], ['dose', 'Strength', '10 mg'], ['often', 'How often', 'Once a day']],
      docs: [['name', 'Doctor or practice', 'For example: Dr. Patel'], ['kind', 'What kind', 'Family doctor']]
    };
    var escA = function (t) { return String(t || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
    var filled = function (r) { return Object.keys(r).some(function (k) { return String(r[k]).trim(); }); };
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (er) { } };
    var drawRows = function (kind) {
      var box = document.getElementById('ml-' + kind), rows = state[kind];
      while (rows.length < (kind === 'meds' ? 3 : 2)) rows.push({});
      box.innerHTML = rows.map(function (r, i) {
        return '<div class="ml-row ml-' + kind + '" data-i="' + i + '"><span class="ml-i">' + (i + 1) + '</span>' + FIELDS[kind].map(function (f) {
          return '<label class="fld"><span>' + f[1] + '</span><input data-f="' + f[0] + '" value="' + escA(r[f[0]]) + '"' + (i ? '' : ' placeholder="' + f[2] + '"') + '></label>';
        }).join('') + '<button type="button" class="ml-x" aria-label="Remove row ' + (i + 1) + '">&times;</button></div>';
      }).join('');
    };
    var send = document.getElementById('ml-send');
    var summary = function () {
      var meds = state.meds.filter(filled), docs = state.docs.filter(filled);
      document.getElementById('ml-n-meds').textContent = meds.length;
      document.getElementById('ml-n-docs').textContent = docs.length;
      document.getElementById('ml-l-meds').textContent = meds.length === 1 ? 'medicine' : 'medicines';
      document.getElementById('ml-l-docs').textContent = docs.length === 1 ? 'doctor' : 'doctors';
      var t = function (s) { return String(s || '').trim(); };
      var body = 'Hi Gary,\n\nHere is my medicine list for a plan review.\n\nPRESCRIPTIONS\n' +
        (meds.length ? meds.map(function (m, i) { return (i + 1) + '. ' + [t(m.name), t(m.dose), t(m.often)].filter(Boolean).join(', '); }).join('\n') : 'None listed') +
        '\n\nDOCTORS\n' + (docs.length ? docs.map(function (d, i) { return (i + 1) + '. ' + [t(d.name), t(d.kind)].filter(Boolean).join(', '); }).join('\n') : 'None listed') +
        '\n\nPharmacy: ' + (t(state.pharmacy) || 'not given') + '\nZIP code: ' + (t(state.zip) || 'not given') +
        '\n\nName: ' + t(state.name) + '\nPhone: ' + t(state.phone) + '\n';
      send.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('My medicine list' + (t(state.name) ? ' from ' + t(state.name) : '')) + '&body=' + encodeURIComponent(body);
    };
    ml.querySelectorAll('[data-k]').forEach(function (x) { x.value = state[x.dataset.k] || ''; });
    drawRows('meds'); drawRows('docs'); summary();
    ml.addEventListener('input', function (ev) {
      var x = ev.target, row = x.closest('.ml-row');
      if (x.dataset.k) state[x.dataset.k] = x.value;
      else if (row) state[row.classList.contains('ml-meds') ? 'meds' : 'docs'][+row.dataset.i][x.dataset.f] = x.value;
      save(); summary();
    });
    ml.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.add) {
        state[b.dataset.add].push({}); drawRows(b.dataset.add); save();
        var ins = document.getElementById('ml-' + b.dataset.add).querySelectorAll('.ml-row:last-child input'); if (ins[0]) ins[0].focus();
      } else if (b.classList.contains('ml-x')) {
        var row = b.closest('.ml-row'), kind = row.classList.contains('ml-meds') ? 'meds' : 'docs';
        state[kind].splice(+row.dataset.i, 1); drawRows(kind); save(); summary();
      }
    });
    document.getElementById('ml-print').addEventListener('click', function () { window.print(); });
    document.getElementById('ml-clear').addEventListener('click', function () {
      if (!confirm('Clear your whole list from this device?')) return;
      state = { meds: [], docs: [], pharmacy: '', zip: '', name: '', phone: '' };
      ml.querySelectorAll('[data-k]').forEach(function (x) { x.value = ''; });
      drawRows('meds'); drawRows('docs'); save(); summary();
    });
  }

  // ---------------------------------------------------------------- money inputs: add commas as people type
  var num = function (x) { var v = parseFloat(String(x.value).replace(/[^0-9.]/g, '')); return isNaN(v) ? 0 : v; };
  document.querySelectorAll('[data-money]').forEach(function (x) {
    x.addEventListener('input', function () { var d = x.value.replace(/[^0-9]/g, ''); x.value = d ? Number(d).toLocaleString('en-US') : ''; });
  });
  var whole = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };

  // ---------------------------------------------------------------- life insurance need
  var nf = document.getElementById('need-f');
  if (nf) {
    var g = function (id) { return document.getElementById(id); };
    var nout = g('need-out'), nbtns = g('need-btns'), nsend = g('need-send');
    var needGo = function () {
      g('n-yrs').value = g('n-yrs').value.replace(/\D/g, '');
      var inc = num(g('n-inc')) * Math.min(num(g('n-yrs')), 60);
      var parts = [['Income', inc], ['Mortgage', num(g('n-mort'))], ['Other debts', num(g('n-debt'))], ['College', num(g('n-coll'))], ['Final expenses', num(g('n-fin'))]];
      var need = parts.reduce(function (a, p) { return a + p[1]; }, 0), have = num(g('n-have')) + num(g('n-save')), gap = Math.max(0, need - have);
      if (!need) { nout.innerHTML = '<p class="calc-empty">Fill in a few numbers to see a starting point.</p>'; nbtns.hidden = true; return; }
      var bar = parts.filter(function (p) { return p[1] > 0; }).map(function (p, i) {
        return '<i class="nb nb' + i + '" style="flex:' + p[1] + '" title="' + p[0] + '"></i>';
      }).join('');
      var key = parts.filter(function (p) { return p[1] > 0; }).map(function (p, i) { return '<li><i class="nb nb' + i + '"></i>' + p[0] + ' <b>' + whole(p[1]) + '</b></li>'; }).join('');
      nout.innerHTML = '<div class="need-res"><span>Your family would need about</span><b>' + whole(need) + '</b>' +
        '<div class="nbar">' + bar + '</div><ul class="nkey">' + key + '</ul>' +
        '<p class="res-note">' + (have ? 'Minus the ' + whole(have) + ' you already have, that leaves a gap of <strong>' + whole(gap) + '</strong>.' : 'You have not entered any coverage or savings yet, so the gap is the full amount.') +
        (gap ? ' This is a starting point. Gary can show you what a policy that size would cost, and for how long you need it.' : ' Your current coverage looks like it covers these numbers. Gary can double check the details.') + '</p></div>';
      var body = 'Hi Gary,\n\nI used the life insurance calculator on your website.\n\n' + parts.filter(function (p) { return p[1] > 0; }).map(function (p) { return p[0] + ': ' + whole(p[1]); }).join('\n') +
        '\nTotal need: ' + whole(need) + '\nCoverage and savings I have: ' + whole(have) + '\nGap: ' + whole(gap) + '\n\nCould you show me some options?\n\nName:\nPhone:\n';
      nsend.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('Life insurance question') + '&body=' + encodeURIComponent(body);
      nbtns.hidden = false;
    };
    nf.addEventListener('input', needGo);
  }

  // ---------------------------------------------------------------- business headcount rules
  var hc = document.getElementById('hc');
  if (hc) {
    var ft = document.getElementById('hc-ft'), pt = document.getElementById('hc-pt'), pn = document.getElementById('hc-pn'), hout = document.getElementById('hc-out');
    var hcGo = function () {
      var f = parseInt(ft.value.replace(/\D/g, ''), 10) || 0, h = parseInt(pt.value.replace(/\D/g, ''), 10) || 0;
      ft.value = f;
      var fte = f + Math.floor(h / 120), np = parseInt(pn.value.replace(/\D/g, ''), 10) || 0, heads = f + np;
      if (!f && !h && !np) { hout.innerHTML = '<p class="calc-empty">Add your team to see which rules apply.</p>'; return; }
      var row = function (on, t, d) { return '<li class="' + (on ? 'on' : '') + '"><b>' + t + '</b><span>' + d + '</span></li>'; };
      var cob = fte >= 20 ? row(1, 'Federal COBRA applies', 'Employees who leave can usually keep your group plan for up to 18 months, paying the cost themselves.')
        : fte >= 2 ? row(1, 'Pennsylvania mini COBRA applies', 'For an insured plan in PA with 2 to 19 employees, people who leave can usually keep coverage for up to 9 months.')
          : row(0, 'COBRA usually does not apply', 'Continuation rules generally start at 2 employees.');
      hout.innerHTML = '<div class="hc-res"><p class="hc-n"><b>' + fte + '</b><span>full time equivalent employee' + (fte === 1 ? '' : 's') + (h ? ' (' + f + ' full time, plus ' + Math.floor(h / 120) + ' from part time hours)' : '') + '</span></p><ul class="hc-list">' +
        (fte >= 50 ? row(1, 'You are an ACA large employer', 'With 50 or more, you must offer affordable coverage to full time employees or you may owe an IRS penalty, and you file yearly coverage forms with the IRS.')
          : row(0, 'Not an ACA large employer', 'Under 50, offering health coverage is your choice. Many small businesses still do, to hire and keep good people.')) +
        cob +
        (heads >= 20 ? row(1, 'Your plan pays first at 65', 'Medicare counts every person on the payroll, full or part time, and you have ' + heads + '. Employees over 65 on your plan can often delay Part B without a penalty.')
          : h && !np ? row(0, 'Who pays first at 65?', 'Add how many part time people you have. Medicare counts each person, not their hours.')
          : row(1, 'Medicare pays first at 65', 'Medicare counts every person on the payroll, full or part time, and you have ' + heads + '. Under 20, people over 65 usually need Part B, and your plan pays second.')) +
        '</ul><p class="res-note">Want to see what a plan would cost for a team your size? <a href="contact.html">Ask us for a quote.</a></p></div>';
    };
    hc.querySelectorAll('[data-hc]').forEach(function (b) { b.addEventListener('click', function () { ft.value = Math.max(0, (parseInt(ft.value, 10) || 0) + +b.dataset.hc); hcGo(); }); });
    ft.addEventListener('focus', function () { if (ft.value === '0') ft.value = ''; });
    [ft, pt, pn].forEach(function (x) { x.addEventListener('input', hcGo); });
  }

  // ---------------------------------------------------------------- contact form: writes the email, stores nothing
  var f = document.getElementById('cform');
  if (f) f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var v = function (n) { return (f.elements[n].value || '').trim(); };
    var err = document.getElementById('form-err');
    if (!v('name')) { err.textContent = 'Please add your name.'; f.elements.name.focus(); return; }
    if (!v('phone') && !v('email')) { err.textContent = 'Please add a phone number or email so we can reach you.'; f.elements.phone.focus(); return; }
    err.textContent = '';
    var body = 'Name: ' + v('name') + '\nPhone: ' + (v('phone') || 'not given') + '\nEmail: ' + (v('email') || 'not given') +
      '\nHelp with: ' + v('topic') + (v('msg') ? '\n\n' + v('msg') : '') + '\n';
    var mh = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('Question from the website: ' + v('topic')) + '&body=' + encodeURIComponent(body); location.href = mh; setTimeout(function () { helpMail(mh); }, 900);
  });
})();
