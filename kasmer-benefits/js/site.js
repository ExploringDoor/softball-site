(function () {
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  // menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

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
    var draw = function (labels) {
      while (dial.firstChild) dial.removeChild(dial.firstChild);
      for (var i = 0; i < 12; i++) {
        var a0 = -105 + i * 30 + 2, a1 = a0 + 26, mid = (a0 + a1) / 2;
        var cls = i < 3 ? 'pre' : i === 3 ? 'bday' : i < 7 ? 'post' : 'm';
        dial.appendChild(el('path', { d: seg(a0, a1, 108, 80), 'class': cls }));
        dial.appendChild(el('path', { d: seg(a0, a1, 75, 66), 'class': (i >= 3 && i < 9) ? 'gap' : 'gap-off' }));
        var t = P(94, mid);
        dial.appendChild(el('text', { x: t[0], y: t[1], 'class': i < 7 ? 'on' : '' }, labels[i]));
      }
    };
    var rel = ['3 BEF', '2 BEF', '1 BEF', '65', '1 AFT', '2 AFT', '3 AFT', '', '', '', '', ''];
    draw(rel);

    var bm = document.getElementById('bm'), bd = document.getElementById('bd'), by = document.getElementById('by');
    var list = document.getElementById('dt-list'), mid = document.getElementById('dial-mid');
    var note = document.getElementById('dt-note'), send = document.getElementById('dt-send');
    var base = list.innerHTML, baseMid = mid.innerHTML, baseNote = note.innerHTML;
    var fmt = function (d) { return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
    var run = function () {
      [bd, by].forEach(function (x) { x.value = x.value.replace(/\D/g, ''); });
      var m = bm.value === '' ? -1 : +bm.value, d = +bd.value, y = +by.value;
      var ok = m >= 0 && d >= 1 && d <= 31 && y >= 1900 && y <= 2100 && by.value.length === 4;
      if (!ok) { list.innerHTML = base; list.classList.remove('filled'); mid.innerHTML = baseMid; note.innerHTML = baseNote; send.hidden = true; draw(rel); return; }
      // Medicare counts you as 65 the day before your birthday, so a birthday on the 1st moves everything up a month
      var em = m, ey = y + 65;
      if (d === 1) { em -= 1; if (em < 0) { em = 11; ey -= 1; } }
      var open = new Date(ey, em - 3, 1), cover = new Date(ey, em, 1);
      var close = new Date(ey, em + 4, 0), gapEnd = new Date(ey, em + 6, 0);
      var labels = [];
      for (var i = 0; i < 12; i++) labels.push(MON[(open.getMonth() + i) % 12].toUpperCase());
      draw(labels);
      mid.innerHTML = '<b>65</b><span>' + (d === 1 ? 'Medicare month: ' : '') + MONTH[em] + ' ' + ey + '</span>';
      list.classList.add('filled');
      list.innerHTML =
        '<li class="k1"><span>Sign up window opens</span><b>' + fmt(open) + '</b></li>' +
        '<li class="k2"><span>Coverage can start</span><b>' + fmt(cover) + '</b></li>' +
        '<li class="k3"><span>Supplement protection</span><b>' + MON[cover.getMonth()] + ' ' + cover.getFullYear() + ' to ' + MON[gapEnd.getMonth()] + ' ' + gapEnd.getFullYear() + '</b></li>' +
        '<li class="k4"><span>Sign up window closes</span><b>' + fmt(close) + '</b></li>';
      var today = new Date(), msg;
      if (close < today) msg = '<strong>Your first window has passed.</strong> You may still qualify for a Special Enrollment Period, and you can change plans every fall. Call us and we will sort out your options.';
      else if (open > new Date(today.getFullYear() + 3, today.getMonth(), 1)) msg = '<strong>You have time.</strong> Bookmark this page, or send your dates to Gary and we will reach out before your window opens.';
      else msg = '<strong>Your window is coming up.</strong> Supplement protection assumes your Part B starts ' + MON[cover.getMonth()] + ' ' + cover.getFullYear() + '. If you are still working, your dates may be different.';
      if (d === 1) msg += ' Born on the 1st? Medicare counts you as 65 a month early, so your dates move up a month.';
      note.innerHTML = msg;
      var body = 'Hi Gary,\n\nI used the Medicare dates tool on your website. My dates:\n\n' +
        'Sign up window opens: ' + fmt(open) + '\nCoverage can start: ' + fmt(cover) +
        '\nSupplement protection: ' + MON[cover.getMonth()] + ' ' + cover.getFullYear() + ' to ' + MON[gapEnd.getMonth()] + ' ' + gapEnd.getFullYear() +
        '\nSign up window closes: ' + fmt(close) + '\n\nCould you help me plan this out?\n\nName:\nPhone:\n';
      send.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('My Medicare dates') + '&body=' + encodeURIComponent(body);
      send.hidden = false;
    };
    [bm, bd, by].forEach(function (x) { x.addEventListener('input', run); x.addEventListener('change', run); });
  }

  // ---------------------------------------------------------------- reviews switcher
  var vts = document.querySelectorAll('.vt');
  vts.forEach(function (b) {
    b.addEventListener('click', function () {
      vts.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      document.querySelectorAll('.vp').forEach(function (p) { p.hidden = p.dataset.v !== b.dataset.v; });
    });
  });

  // ---------------------------------------------------------------- 2026 IRMAA calculator
  var calc = document.getElementById('irmaa');
  if (calc) {
    var B = [
      [109000, 218000, 202.90, 0, 0],
      [137000, 274000, 284.10, 81.20, 14.50],
      [171000, 342000, 405.80, 202.90, 37.50],
      [205000, 410000, 527.50, 324.60, 60.40],
      [499999.99, 749999.99, 649.20, 446.30, 83.30],
      [Infinity, Infinity, 689.90, 487.00, 91.00]
    ];
    var out = document.getElementById('calc-out'), magi = document.getElementById('magi');
    var rows = document.querySelectorAll('.irmaa-tbl tbody tr');
    var money = function (v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var go = function () {
      var raw = (magi.value || '').replace(/[^0-9]/g, '');
      rows.forEach(function (r) { r.classList.remove('hit'); });
      if (!raw) { out.innerHTML = '<p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p>'; return; }
      var inc = parseFloat(raw), joint = calc.querySelector('input[name=fs]:checked').value === 'joint';
      var i = 0; while (inc > B[i][joint ? 1 : 0]) i++;
      var r = B[i]; if (rows[i]) rows[i].classList.add('hit');
      var extra = (r[3] + r[4]) * 12;
      out.innerHTML = '<div class="res">' +
        '<div><b>' + money(r[2]) + '</b><span>Your Part B premium, per month</span></div>' +
        '<div><b>' + (r[4] ? '+' + money(r[4]) : '$0.00') + '</b><span>Part D surcharge, per month, on top of your plan</span></div>' +
        '<p class="res-note">' + (extra ? 'That is <strong>' + money(extra) + ' a year</strong> above the standard amounts, per person' + (joint ? ' (each spouse on Medicare pays it)' : '') + '. If your income has dropped since 2024 because of retirement or another life change, you may be able to lower it. <a href="contact.html">Ask us how.</a>'
          : 'You pay the standard 2026 Part B premium, with no income surcharge.') + '</p></div>';
    };
    magi.addEventListener('input', function () {
      var d = magi.value.replace(/[^0-9]/g, '');
      magi.value = d ? Number(d).toLocaleString('en-US') : '';
      go();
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
    location.href = 'mailto:Gary@kasmerbenefits.com?subject=' + encodeURIComponent('Question from the website: ' + v('topic')) + '&body=' + encodeURIComponent(body);
  });
})();
