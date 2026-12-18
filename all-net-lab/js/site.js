/* All Net Shooting Lab demo. Plain JavaScript, no libraries.
   Nothing on this site sends or stores anything a visitor types. */
(function () {
  'use strict';
  var LAB = window.LAB;
  document.documentElement.classList.add('js');

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(id) { var p = LAB.plans[id]; return '$' + p.lo + ' to $' + p.hi + ' ' + p.per; }
  function hoursText(h) {
    var m = Math.round(h * 60), H = Math.floor(m / 60), M = m % 60;
    if (!H) return M + ' min';
    return H + (H === 1 ? ' hour' : ' hours') + (M ? ' ' + M + ' min' : '');
  }
  function trimNum(n) { return (Math.round(n * 10) / 10).toString(); }

  /* menu */
  var btn = $('.menu-btn'), nav = $('#nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  /* reps calculator: every figure comes from the lab's own numbers in data.js */
  var calc = $('#calc');
  if (calc) {
    var range = $('#calc-range', calc);
    var drawCalc = function () {
      var n = parseInt(range.value, 10);
      var planId = n === 1 ? 's1' : n === 2 ? 's2' : 'su';
      var mins = LAB.plans[planId].mins;
      var per = LAB.shotsPerHour * mins / 60;
      var week = n * per, month = week * LAB.weeksPerMonth, year = week * 52;
      var labH = n * mins / 60;
      var gymLo = week / LAB.shotsPerHour * LAB.gymHoursLo, gymHi = week / LAB.shotsPerHour * LAB.gymHoursHi;
      $('#calc-n').textContent = n;
      $('#calc-n-word').textContent = (n === 1 ? 'session a week' : 'sessions a week') + (planId === 'su' ? ', up to 1 hour each' : ', 45 minutes each');
      $('#calc-week').textContent = fmt(week);
      $('#calc-month').textContent = fmt(month);
      $('#calc-year').textContent = fmt(year);
      $('#calc-math').textContent = n + ' x ' + mins + ' min at ' + fmt(LAB.shotsPerHour) + ' shots an hour = ' + fmt(week) +
        ' a week. x ' + LAB.weeksPerMonth + ' weeks = ' + fmt(month) + ' a month. x 52 weeks = ' + fmt(year) + ' a year.';
      $('#calc-lab-h').textContent = hoursText(labH);
      $('#calc-gym-h').textContent = trimNum(gymLo) + ' to ' + trimNum(gymHi) + ' hours';
      $('#bar-lab').style.width = (labH / gymHi * 100) + '%';
      $('#bar-gym-lo').style.width = (gymLo / gymHi * 100) + '%';
      $('#calc-plan').innerHTML = 'That is the <b>' + esc(LAB.plans[planId].name) + '</b> membership: ' +
        esc(LAB.plans[planId].detail) + '. <span class="mono">' + price(planId) + '</span>, prices subject to change.';
      range.setAttribute('aria-valuetext', n + (n === 1 ? ' session' : ' sessions') + ' a week');
    };
    range.addEventListener('input', drawCalc);
    drawCalc();
  }

  /* membership picker */
  var picker = $('#picker');
  if (picker) {
    var qShoot = $('#q-shoot'), qTrain = $('#q-train'), out = $('#pick-result');
    var val = function (name) { var c = $('input[name="' + name + '"]:checked', picker); return c ? c.value : ''; };
    var includes = function () {
      return '<p class="note" style="margin-top:16px"><b>Every shooting membership includes</b></p><ul class="inc">' +
        LAB.includes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    };
    var line = function (id, label) {
      var p = LAB.plans[id];
      return '<div class="line">' + (label ? '<span class="tag">' + esc(label) + '</span>' : '') +
        '<h3>' + esc(p.name) + '</h3><p class="what" style="margin:0">' + esc(p.detail) + '</p>' +
        '<p class="price">' + price(id) + '</p></div>';
    };
    var drawPick = function () {
      var want = val('want'), s = val('shoot'), t = val('train');
      qShoot.hidden = !(want === 'shoot' || want === 'both');
      qTrain.hidden = !(want === 'train' || want === 'both');
      if (!want) { out.hidden = true; return; }
      var needS = !qShoot.hidden && !s, needT = !qTrain.hidden && !t;
      if (needS || needT) {
        out.hidden = false;
        out.innerHTML = '<span class="tag">One more tap</span><p style="margin:0">Pick ' +
          (needS ? 'how often they would shoot' : 'how much training') + ' and the match shows here.</p>';
        return;
      }
      var html = '', q = [];
      if (want === 'shoot') {
        html = line(s, 'Your match') + includes();
        q.push('m=' + s);
      } else if (want === 'train') {
        html = line(t, 'Your match') +
          '<p class="note">Training is led by trainers and priced on its own. The lab says training is discounted for monthly shooting members. It has not posted the size of that discount.</p>';
        q.push('m=none', 't=' + t);
      } else if (s === 'su' && t !== 'ind') {
        var c = t === 'g1' ? 'c1' : 'c2';
        html = line(c, 'Your match, a combo package') +
          '<p class="note">The lab lists this package as "' + esc(LAB.plans[c].source) + '". It does not say whether the training is small group or individual.</p>' + includes();
        q.push('m=su', 't=' + t, 'c=' + c);
      } else {
        var cmp = t === 'g2' ? 'c2' : 'c1';
        html = line(s, 'Shooting') + line(t, 'Training') +
          '<p class="note">These are two separate prices today. The lab says training is discounted for monthly shooting members, and has not posted the size of that discount.</p>' +
          '<div class="line" style="margin-top:14px"><span class="tag">Worth comparing</span><p style="margin:0"><b>' + esc(LAB.plans[cmp].name) +
          '</b>, the lab\'s combo package: <span class="mono">' + price(cmp) + '</span></p></div>' + includes();
        q.push('m=' + s, 't=' + t);
      }
      html += '<p class="subject">Price ranges are the lab\'s own. All prices subject to change.</p>' +
        '<a class="btn" href="pre-sign-up.html?' + q.join('&') + '">Pre-sign up with this pick</a>';
      out.hidden = false;
      out.innerHTML = html;
    };
    picker.addEventListener('change', drawPick);
    drawPick();
  }

  /* floor plan */
  var plan = $('#plan');
  if (plan) {
    var info = $('#zone-info');
    var show = function (key, bay) {
      var z = LAB.zones[key];
      if (!z) return;
      $all('g[data-zone]', plan).forEach(function (g) {
        var on = g.getAttribute('data-zone') === key && (key !== 'bay' || !bay || g.getAttribute('data-bay') === bay);
        if (on) g.classList.add('on'); else g.classList.remove('on');
      });
      $all('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-zone') === key ? 'true' : 'false'); });
      var title = key === 'bay' && bay ? 'Bay 0' + bay : z.title;
      info.innerHTML = '<span class="tag">' + esc(z.tag) + '</span><h3>' + esc(title) + '</h3><p>' + esc(z.text) + '</p>' +
        '<ul class="ticklist">' + z.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    };
    $all('g[data-zone]', plan).forEach(function (g) {
      var go = function () { show(g.getAttribute('data-zone'), g.getAttribute('data-bay')); };
      g.addEventListener('click', go);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $all('.chip').forEach(function (c) { c.addEventListener('click', function () { show(c.getAttribute('data-zone'), ''); }); });
    show('bay', '3');
  }

  /* pre-sign up: a SAMPLE. No network request, nothing saved. */
  var form = $('#presign');
  if (form) {
    var steps = $all('fieldset.step', form), at = 0;
    var progT = $('#prog-t'), segs = $all('.prog i');
    var go = function (i, focus) {
      at = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach(function (s, k) { if (k === at) s.classList.add('active'); else s.classList.remove('active'); });
      segs.forEach(function (s, k) { if (k <= at) s.classList.add('done'); else s.classList.remove('done'); });
      progT.textContent = 'Step ' + (at + 1) + ' of ' + steps.length + ': ' + steps[at].getAttribute('data-name');
      if (focus) {
        var top = form.getBoundingClientRect().top + window.pageYOffset - 96;
        window.scrollTo(0, Math.max(0, top));
        var lg = $('legend', steps[at]);
        if (lg) { lg.setAttribute('tabindex', '-1'); lg.focus({ preventScroll: true }); }
      }
    };
    var check = function (step) {
      var ok = true, first = null;
      $all('input[required]', step).forEach(function (inp) {
        var v = inp.value.trim(), good = !!v;
        if (good && inp.type === 'email') good = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
        var f = inp.closest('.field');
        if (good) f.classList.remove('bad'); else { f.classList.add('bad'); ok = false; first = first || inp; }
      });
      if (first) first.focus();
      return ok;
    };
    form.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-go]');
      if (!b) return;
      var dir = b.getAttribute('data-go');
      if (dir === 'next') { if (check(steps[at])) go(at + 1, true); }
      else if (dir === 'back') go(at - 1, true);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (at < steps.length - 1) { if (check(steps[at])) go(at + 1, true); return; }
      form.reset();
      $('#form-shell').hidden = true;
      var done = $('#sample-done');
      done.classList.add('show');
      done.setAttribute('tabindex', '-1');
      window.scrollTo(0, Math.max(0, done.getBoundingClientRect().top + window.pageYOffset - 96));
      done.focus({ preventScroll: true });
    });
    /* carry a pick over from the membership picker (plan ids only, never anything personal) */
    try {
      var qs = new URLSearchParams(window.location.search);
      var setOne = function (name, v) { var el = $('input[name="' + name + '"][value="' + v + '"]', form); if (el) el.checked = true; };
      var m = qs.get('m'), t = qs.get('t'), c = qs.get('c');
      if (m && /^(s1|s2|su|none)$/.test(m)) setOne('membership', m);
      if (t && /^(g1|g2|ind)$/.test(t)) setOne('training', t);
      if (c && /^(c1|c2)$/.test(c)) { setOne('combo', c); setOne('trainer', 'combo'); }
      if (m || t || c) { var pn = $('#picked-note'); if (pn) pn.hidden = false; }
    } catch (err) { /* older browser: the form still works without the carry over */ }
    go(0, false);
  }
})();
