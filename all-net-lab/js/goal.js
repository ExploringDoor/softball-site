/* All Net Shooting Lab: the road to 10,000 makes (goal.html). A planning tool.
   The goal, the make rate, the sessions and the pace are the visitor's own choices. The lab's numbers are
   up to 1,200 shots an hour, the 45 and 60 minute sessions and the 3 to 5 hours alone line (js/data.js).
   Jared's career mark is 336 of 754 in college games (LABX.jared.career); its percentage is worked out, never typed.
   The picture redraws only on input. Nothing moves by itself, nothing is saved or sent. */
(function () {
  'use strict';
  var KIT = window.KIT, LAB = window.LAB, LABX = window.LABX;
  var box = KIT && LAB && LABX ? KIT.$('#goal') : null;
  if (!box) return;

  var TOP = LAB.shotsPerHour;
  var GOALS = ['5000', '10000', '25000'];
  var PACES = LABX.paces.map(String);
  var R_MIN = 30, R_MAX = 60;
  var SVG = 'http://www.w3.org/2000/svg';

  function el(id) { return document.getElementById(id); }
  function set(id, text) { var e = el(id); if (e) e.textContent = text; }

  var rRange = el('goal-r'), sRange = el('goal-s');
  var state = { g: 10000, r: 40, s: 2, p: TOP };

  /* the address: goal.html?g=10000&r=40&s=2&p=1200. Each value is read only when it is on its list. */
  var qg = KIT.q('g', GOALS), qr = KIT.q('r', /3[0-9]|4[0-9]|5[0-9]|60/), qs = KIT.q('s', /[1-7]/), qp = KIT.q('p', PACES);
  if (qg) state.g = parseInt(qg, 10);
  if (qr) state.r = parseInt(qr, 10);
  if (qs) state.s = parseInt(qs, 10);
  if (qp) state.p = parseInt(qp, 10);
  rRange.value = String(state.r);
  sRange.value = String(state.s);

  /* 13.888 -> '13.9', 5 -> '5', 2.0033 -> '2.003': never a rounded figure that looks whole when it is not */
  function ratio(x) {
    if (Math.floor(x) === x) return KIT.fmt(x);
    for (var d = 1; d <= 6; d++) {
      var s = x.toFixed(d);
      if (!/\.0+$/.test(s)) return s;
    }
    return x.toFixed(6);
  }

  function work(g, r, s, p) {
    var id = KIT.planFor(s), mins = LAB.plans[id].mins;
    var shots = Math.ceil(g * 100 / r);
    var week = s * mins / 60 * p;
    var weeks = Math.ceil(shots / week);
    return {
      id: id, mins: mins, shots: shots, week: week, weeks: weeks, exact: shots / week,
      aloneLo: Math.round(shots / (TOP / LAB.gymHoursLo)), aloneHi: Math.round(shots / (TOP / LAB.gymHoursHi)),
      labH: Math.round(shots / p)
    };
  }

  /* 52 week squares, 4 rows of 13, 22 units with a 4 unit gap. Up to the finish week: red. The rest: dim. */
  var svg = el('goal-svg'), squares = [], ring;
  (function build() {
    for (var i = 0; i < 52; i++) {
      var r = document.createElementNS(SVG, 'rect');
      r.setAttribute('x', String((i % 13) * 26 + 2));
      r.setAttribute('y', String(Math.floor(i / 13) * 26 + 2));
      r.setAttribute('width', '22');
      r.setAttribute('height', '22');
      r.setAttribute('rx', '2');
      svg.appendChild(r);
      squares.push(r);
    }
    ring = document.createElementNS(SVG, 'circle');
    ring.setAttribute('r', '6');
    ring.setAttribute('class', 'goal-ring');
    svg.appendChild(ring);
  })();

  function drawGrid(weeks) {
    var lit = Math.min(52, weeks);
    squares.forEach(function (sq, i) { sq.setAttribute('class', i < lit ? 'wk on' : 'wk'); });
    if (weeks <= 52) {
      var f = weeks - 1;
      ring.setAttribute('cx', String((f % 13) * 26 + 13));
      ring.setAttribute('cy', String(Math.floor(f / 13) * 26 + 13));
      ring.removeAttribute('display');
    } else {
      ring.setAttribute('display', 'none');
    }
    svg.setAttribute('aria-label', weeks <= 52 ? lit + ' of 52 weeks filled in. The finish is week ' + weeks + '.' :
      'All 52 weeks filled in. The finish is past a year, at week ' + weeks + '.');
  }

  function draw() {
    var w = work(state.g, state.r, state.s, state.p), top = state.p === TOP;
    var goalT = KIT.fmt(state.g), paceT = top ? 'at up to ' + KIT.fmt(TOP) + ' an hour' : 'at your pace of ' + KIT.fmt(state.p) + ' an hour';

    set('goal-h1n', goalT);
    set('goal-fine-n', goalT);
    set('goal-r-n', String(state.r));
    rRange.setAttribute('aria-valuetext', state.r + ' in 100');
    set('goal-s-n', String(state.s));
    set('goal-s-word', (state.s === 1 ? 'session a week' : 'sessions a week') +
      (w.id === 'su' ? ', up to 1 hour each' : state.s === 1 ? ', 45 minutes' : ', 45 minutes each'));
    sRange.setAttribute('aria-valuetext', state.s + (state.s === 1 ? ' session' : ' sessions') + ' a week');

    set('goal-weeks', w.weeks + (w.weeks === 1 ? ' week' : ' weeks'));
    set('goal-weeks-l', 'Weeks to ' + goalT + ' makes' + (top ? ', fastest case' : ' at ' + KIT.fmt(state.p) + ' an hour'));
    set('goal-work', goalT + ' makes at ' + state.r + ' in 100 = ' + KIT.fmt(w.shots) + ' shots. ' +
      state.s + ' x ' + w.mins + ' min ' + paceT + ' = ' + KIT.fmt(w.week) + ' a week. ' +
      KIT.fmt(w.shots) + ' / ' + KIT.fmt(w.week) + ' = ' + ratio(w.exact) + ', so ' + w.weeks + (w.weeks === 1 ? ' week.' : ' weeks.'));

    drawGrid(w.weeks);
    var over = el('goal-over');
    over.hidden = w.weeks <= 52;
    over.textContent = w.weeks > 52 ? 'More than a year at this pace: ' + w.weeks + ' weeks.' : '';

    set('goal-hours', 'The same shots alone in a normal gym: about ' + KIT.fmt(w.aloneLo) + ' to ' + KIT.fmt(w.aloneHi) +
      ' hours. In the lab ' + paceT + ': about ' + KIT.fmt(w.labH) + '.');

    el('goal-pre').setAttribute('href', 'pre-sign-up.html?m=' + w.id);
    el('goal-reps').setAttribute('href', 'reps.html?n=' + state.s);
  }

  function link() { return 'goal.html?g=' + state.g + '&r=' + state.r + '&s=' + state.s + '&p=' + state.p; }

  /* Jared's mark under the make rate track: his career mark in college games, worked out from 336 of 754 */
  var c = LABX.jared.career, p3 = KIT.pct3(c.m, c.a), mark = el('goal-mark');
  if (p3 && mark) {
    var at = (c.m / c.a * 100 - R_MIN) / (R_MAX - R_MIN) * 100;
    if (at >= 0 && at <= 100) {
      mark.style.setProperty('--at', at.toFixed(1) + '%');
      set('goal-mark-t', 'Jared, ' + p3 + ' career, in college games');
      mark.hidden = false;
    }
  }

  var goalChips = KIT.oneOf(el('goal-g'), function (v) { state.g = parseInt(v, 10); draw(); });
  var paceChips = KIT.oneOf(el('goal-p'), function (v) { state.p = parseInt(v, 10); draw(); });
  goalChips.set(String(state.g), true);
  paceChips.set(String(state.p), true);
  function fromRanges() {
    var r = parseInt(rRange.value, 10), s = parseInt(sRange.value, 10);
    state.r = r >= R_MIN && r <= R_MAX ? r : 40;
    state.s = s >= 1 && s <= 7 ? s : 2;
    draw();
  }
  [rRange, sRange].forEach(function (x) { x.addEventListener('input', fromRanges); x.addEventListener('change', fromRanges); });
  KIT.onReturn(fromRanges);

  KIT.share(el('goal-send'), function () {
    var w = work(state.g, state.r, state.s, state.p);
    return {
      title: 'The road to ' + KIT.fmt(state.g) + ' makes',
      text: w.weeks + (w.weeks === 1 ? ' week' : ' weeks') + ' to ' + KIT.fmt(state.g) + ' makes at ' + state.r + ' in 100, ' +
        state.s + (state.s === 1 ? ' session' : ' sessions') + ' a week, ' +
        (state.p === TOP ? 'at up to ' + KIT.fmt(TOP) + ' shots an hour (the fastest case).' : 'at ' + KIT.fmt(state.p) + ' shots an hour.'),
      url: link()
    };
  });

  draw();
})();
