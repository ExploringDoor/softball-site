/* All Net Shooting Lab: where to set the cap (cap.html). For the lab's team.
   Bay time comes from the planned hours (LABX.hours through KIT.hoursFor) and the five bays (LABX.bays).
   Session lengths come from LAB.plans (45, 45 and 60 minutes). The slider positions are placeholders.
   Capacity only: no money on this page. Nothing is saved or sent. */
(function () {
  'use strict';
  var K = window.KIT, LAB = window.LAB, LABX = window.LABX;
  if (!K || !LAB || !LAB.plans || !LABX) return;
  var box = K.$('#cap');
  if (!box) return;

  var bays = LABX.bays || 5;
  var plans = LAB.plans;
  var school = K.hoursFor('school'), free = K.hoursFor('free'), weekend = K.hoursFor('weekend');
  if (!school || !free || !weekend) return;

  var a = K.$('#cap-a'), b = K.$('#cap-b'), c = K.$('#cap-c'), v = K.$('#cap-v');
  var week = 'school';

  function val(el, lo, hi) {
    var n = Math.round(Number(el.value));
    if (!isFinite(n)) n = lo;
    return Math.min(hi, Math.max(lo, n));
  }

  /* one week of bay minutes, and the 45 minute sessions it holds, built from the planned hours */
  function weekOf(kind) {
    var days = kind === 'school'
      ? [{ n: 5, h: school, k: 'school' }, { n: 2, h: weekend, k: 'weekend' }]
      : [{ n: 5, h: free, k: 'free' }, { n: 2, h: weekend, k: 'weekend' }];
    var mins = 0, sess = 0, text;
    days.forEach(function (d) {
      mins += bays * d.n * (d.h.close - d.h.open);
      sess += bays * d.n * K.starts(d.k, 45).length;
    });
    if (days[0].h.hours === days[1].h.hours) {
      text = bays + ' bays x 7 days x ' + days[0].h.hours + ' hours x 60';
    } else {
      text = bays + ' bays x (5 days x ' + days[0].h.hours + ' hours + 2 days x ' + days[1].h.hours + ' hours) x 60';
    }
    return { mins: mins, sess: sess, text: text };
  }

  function draw() {
    var na = val(a, 0, 200), nb = val(b, 0, 200), nc = val(c, 0, 200), nv = val(v, 1, 7);
    var m1 = plans.s1.mins, m2 = plans.s2.mins * 2, mu = plans.su.mins;
    var booked = na * m1 + nb * m2 + nc * nv * mu;
    var w = weekOf(week);
    var pct = Math.round(booked / w.mins * 100);
    var over = booked > w.mins;

    K.$('#cap-a-v').textContent = String(na);
    K.$('#cap-b-v').textContent = String(nb);
    K.$('#cap-c-v').textContent = String(nc);
    K.$('#cap-v-v').textContent = String(nv);

    K.$('#cap-pct').textContent = String(pct);
    K.$('#cap-out').classList.toggle('hot', over);
    K.$('#cap-bar').style.width = Math.min(100, Math.max(0, pct)) + '%';
    K.$('#cap-over').hidden = !over;

    K.$('#cap-work').textContent = na + ' x ' + m1 + ' min + ' + nb + ' x ' + m2 + ' min + ' + nc + ' x ' + nv +
      ' x ' + mu + ' min = ' + K.fmt(booked) + ' of ' + K.fmt(w.mins) + ' bay minutes.';
    K.$('#cap-total').textContent = (week === 'school' ? 'A school week' : 'A no school week') + ' holds ' +
      K.fmt(w.mins) + ' bay minutes: ' + w.text + '. That is ' + K.fmt(w.sess) + ' sessions of 45 minutes.';
  }

  [a, b, c, v].forEach(function (el) {
    el.addEventListener('input', draw);
    el.addEventListener('change', draw);
  });
  K.oneOf(K.$('#cap-week'), function (value) {
    week = value === 'free' ? 'free' : 'school';
    draw();
  });
  /* a page brought back by the Back button keeps its slider positions: redraw to match them */
  K.onReturn(draw);
  draw();
})();
