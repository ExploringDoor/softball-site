(function () {
  // year
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  // phone / tablet menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // 2026 IRMAA calculator (CMS 2026 brackets, per person per month)
  var calc = document.getElementById('irmaa');
  if (calc) {
    var B = [ // single max, joint max, part B total, part B surcharge, part D surcharge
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
    var run = function () {
      var raw = (magi.value || '').replace(/[^0-9.]/g, '');
      rows.forEach(function (r) { r.classList.remove('hit'); });
      if (!raw) { out.innerHTML = '<p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p>'; return; }
      var inc = parseFloat(raw), joint = calc.querySelector('input[name=fs]:checked').value === 'joint';
      var i = 0; while (inc > B[i][joint ? 1 : 0]) i++;
      var r = B[i]; if (rows[i]) rows[i].classList.add('hit');
      var extra = (r[3] + r[4]) * 12;
      out.innerHTML = '<div class="res">' +
        '<div><b>' + money(r[2]) + '</b><span>Your Part B premium per month</span></div>' +
        '<div><b>' + (r[4] ? '+' + money(r[4]) : '$0.00') + '</b><span>Part D surcharge per month, on top of your plan</span></div>' +
        '<p class="res-note">' + (extra ? 'That is <strong>' + money(extra) + ' a year</strong> above the standard amounts, per person' + (joint ? ' (each spouse on Medicare pays it)' : '') + '. If your income has dropped since 2024 because of retirement or another life change, you may be able to lower it. <a href="contact.html">Ask us how.</a>'
          : 'You pay the standard 2026 Part B premium with no income surcharge.') + '</p></div>';
    };
    magi.addEventListener('input', function () {
      var d = magi.value.replace(/[^0-9]/g, '');
      magi.value = d ? Number(d).toLocaleString('en-US') : '';
      run();
    });
    calc.querySelectorAll('input[name=fs]').forEach(function (r) { r.addEventListener('change', run); });
  }

  // Medigap chart: pick a plan to highlight its column
  var gap = document.getElementById('gap');
  if (gap) {
    var note = document.getElementById('plan-note');
    var pick = function (p) {
      var same = gap.dataset.sel === p;
      gap.dataset.sel = same ? '' : p;
      gap.classList.toggle('has-sel', !same);
      gap.querySelectorAll('[data-p]').forEach(function (c) { c.classList.toggle('sel', !same && c.dataset.p === p); });
      document.querySelectorAll('.pchip').forEach(function (c) { c.setAttribute('aria-pressed', !same && c.dataset.plan === p ? 'true' : 'false'); });
      if (note && window.PLAN_NOTES) note.innerHTML = same ? 'Tap a plan to see what it covers.' : '<strong>Plan ' + p + ':</strong> ' + window.PLAN_NOTES[p];
      var list = document.getElementById('plan-list');
      if (list) {
        if (same) { list.innerHTML = ''; }
        else {
          var html = '<h3>What Plan ' + p + ' pays</h3><ul>';
          gap.querySelectorAll('tbody tr').forEach(function (tr) {
            var td = tr.querySelector('td[data-p="' + p + '"]'), t = td.textContent.trim();
            if (t === '\u00b7') return;
            var cls = td.classList.contains('y') ? 'y' : td.classList.contains('n') ? 'n' : 'p';
            html += '<li class="' + cls + '"><span>' + tr.querySelector('th').textContent + '</span><b>' + t.replace('***', '') + '</b></li>';
          });
          list.innerHTML = html + '</ul>';
        }
      }
      if (!same) {
        var th = gap.querySelector('thead th[data-p="' + p + '"]'), wrap = gap.parentElement;
        if (th && wrap.scrollWidth > wrap.clientWidth) wrap.scrollTo({ left: Math.max(0, th.offsetLeft - wrap.clientWidth / 2 + th.offsetWidth / 2), behavior: 'smooth' });
      }
    };
    document.querySelectorAll('[data-plan]').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { pick(b.dataset.plan); });
    });
  }

  // contact form: write the email for the visitor (no data stored anywhere)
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
