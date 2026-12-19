/* All Net Shooting Lab: reps and cost (reps.html).
   Every figure is the lab's own number or arithmetic on it: plans, prices and minutes from LAB.plans,
   up to 1,200 shots an hour and the 3 to 5 hours alone line from js/data.js. No price is typed here.
   900 and 600 an hour are paces a visitor may pick, not lab figures. Nothing is saved or sent. */
(function () {
  'use strict';
  var KIT = window.KIT, LAB = window.LAB, LABX = window.LABX;
  var box = KIT && LAB && LABX ? KIT.$('#reps') : null;
  if (!box) return;

  var TOP = LAB.shotsPerHour, WEEKS = LAB.weeksPerMonth;
  var range = KIT.$('#reps-range');
  var pace = TOP;

  function el(id) { return document.getElementById(id); }
  function set(id, text) { var e = el(id); if (e) e.textContent = text; }
  /* 4.5 -> '4.5', 6 -> '6' */
  function trim(n) { return String(Math.round(n * 10) / 10); }
  /* both ends of a cents range get the same decimals: two when either end is under 1 cent */
  function centsRange(lo, hi) {
    var a = KIT.cents(lo), b = KIT.cents(hi);
    if (Number(a) < 1 || Number(b) < 1) { a = (Math.round(lo * 100 + 1e-9) / 100).toFixed(2); b = (Math.round(hi * 100 + 1e-9) / 100).toFixed(2); }
    return a === b ? 'about ' + a : a + ' to ' + b;
  }
  /* an hour on the machine, as one figure when both ends round to the same dollar */
  function hourRange(lo, hi) {
    return lo === hi ? 'about ' + KIT.money(lo) : KIT.money(lo) + ' to ' + KIT.money(hi);
  }
  function sentenceTail(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* the sums, kept apart from the drawing so a test can read them */
  function work(n, p) {
    var id = KIT.planFor(n), plan = LAB.plans[id], mins = plan.mins;
    var week = n * mins / 60 * p, month = week * WEEKS, year = week * 52;
    var sessions = n * WEEKS, hours = n * WEEKS * mins / 60;
    return {
      id: id, plan: plan, mins: mins, week: week, month: month, year: year,
      sessions: sessions, hours: hours,
      sesLo: plan.lo / sessions, sesHi: plan.hi / sessions,
      shotLo: plan.lo * 100 / month, shotHi: plan.hi * 100 / month,
      hourLo: Math.round(plan.lo / hours), hourHi: Math.round(plan.hi / hours),
      labH: n * mins / 60,
      aloneLo: week / (TOP / LAB.gymHoursLo), aloneHi: week / (TOP / LAB.gymHoursHi)
    };
  }

  function draw() {
    var n = parseInt(range.value, 10);
    if (!(n >= 1 && n <= 7)) n = 2;
    var w = work(n, pace), top = pace === TOP, plan = w.plan;
    var paceWords = top ? 'up to ' + KIT.fmt(TOP) + ' shots an hour' : 'your pace of ' + KIT.fmt(pace) + ' shots an hour';

    set('reps-n', String(n));
    set('reps-n-word', (n === 1 ? 'session a week' : 'sessions a week') +
      (w.id === 'su' ? ', up to 1 hour each' : n === 1 ? ', 45 minutes' : ', 45 minutes each'));
    range.setAttribute('aria-valuetext', n + (n === 1 ? ' session' : ' sessions') + ' a week');

    set('reps-week-l', top ? 'Shots a week, up to' : 'Shots a week');
    set('reps-month-l', top ? 'Shots a month, up to' : 'Shots a month');
    set('reps-year-l', top ? 'Shots a year, up to' : 'Shots a year');
    set('reps-week', KIT.fmt(w.week));
    set('reps-month', KIT.fmt(w.month));
    set('reps-year', KIT.fmt(w.year));
    set('reps-session', KIT.moneyRange(w.sesLo, w.sesHi));
    set('reps-shot-l', top ? 'Cost a shot, as little as' : 'Cost a shot at your pace');
    set('reps-shot', centsRange(w.shotLo, w.shotHi) + ' cents');

    set('reps-work-shots', n + ' x ' + w.mins + ' min at ' + paceWords + ' = ' + KIT.fmt(w.week) + ' a week. x ' +
      WEEKS + ' weeks = ' + KIT.fmt(w.month) + ' a month. x 52 weeks = ' + KIT.fmt(w.year) + ' a year.');
    set('reps-work-money', KIT.priceRange(w.id) + ' / ' + w.sessions + ' sessions = ' + KIT.moneyRange(w.sesLo, w.sesHi) +
      ' a session. / ' + KIT.fmt(w.month) + ' shots = ' + centsRange(w.shotLo, w.shotHi) +
      ' cents a shot. / ' + trim(w.hours) + ' hours = ' + hourRange(w.hourLo, w.hourHi) + ' an hour on the machine.');

    el('reps-penny').hidden = !(Number(KIT.cents(w.shotHi)) < 1);
    el('reps-su').hidden = w.id !== 'su';

    var planEl = el('reps-plan');
    planEl.textContent = '';
    planEl.appendChild(document.createTextNode('That is the '));
    var b = document.createElement('b');
    b.textContent = plan.name;
    planEl.appendChild(b);
    planEl.appendChild(document.createTextNode(' membership: ' + sentenceTail(plan.detail) + '. '));
    var pr = document.createElement('span');
    pr.className = 'mono';
    pr.textContent = KIT.priceRange(w.id);
    planEl.appendChild(pr);
    planEl.appendChild(document.createTextNode(', prices subject to change.'));

    set('reps-lab-h', KIT.dur(w.labH * 60));
    set('reps-gym-h', trim(w.aloneLo) + ' to ' + trim(w.aloneHi) + ' hours');
    el('reps-bar-lab').style.width = Math.min(100, w.labH / w.aloneHi * 100) + '%';
    el('reps-bar-gym-lo').style.width = Math.min(100, w.aloneLo / w.aloneHi * 100) + '%';

    el('reps-pre').setAttribute('href', 'pre-sign-up.html?m=' + w.id);
    el('reps-book').setAttribute('href', 'book.html?m=' + w.id);
  }

  /* the not posted rows come from LABX, so this page and the others never drift apart */
  var ny = el('reps-notyet'), rows = KIT.notPosted('money');
  if (ny && rows.length) {
    ny.textContent = '';
    rows.forEach(function (r) { var li = document.createElement('li'); li.textContent = r.t; ny.appendChild(li); });
  }

  var n0 = KIT.q('n', /[1-7]/);
  if (n0) range.value = n0;
  KIT.oneOf(KIT.$('#reps-pace'), function (v) { pace = parseInt(v, 10) || TOP; draw(); });
  range.addEventListener('input', draw);
  range.addEventListener('change', draw);
  KIT.onReturn(draw);
  draw();
})();
