/* All Net Shooting Lab: one hour, shot by shot (the 1,200 dots on the home page).
   Up to 1,200 shots in one hour is the lab's figure, and the same work takes 3 to 5 hours alone (js/data.js).
   1,200 / 60 = 20 dots a minute, half of one 40 dot row. Shots at minute M = 20 x M.
   The picture changes only when the slider moves or a chip is tapped. No timer, no canvas, nothing saved. */
(function () {
  'use strict';
  var KIT = window.KIT, LAB = window.LAB;
  var fig = KIT && LAB ? document.getElementById('hour') : null;
  if (!fig) return;

  var SVG = 'http://www.w3.org/2000/svg';
  var TOP = LAB.shotsPerHour, PER_MIN = TOP / 60;
  var ALONE_HI = TOP / LAB.gymHoursHi, ALONE_LO = TOP / LAB.gymHoursLo; /* 240 and 400 shots in an hour alone */
  var range = document.getElementById('hour-range');
  var dots = document.getElementById('hour-dots');
  var read = document.getElementById('hour-read');
  var cap = document.getElementById('hour-cap');
  var svg = document.getElementById('hour-svg');
  if (!range || !dots || !read || !cap || !svg) return;

  function rect(w, h, y, fill) {
    var r = document.createElementNS(SVG, 'rect');
    r.setAttribute('x', '0');
    r.setAttribute('y', String(y || 0));
    r.setAttribute('width', String(w));
    r.setAttribute('height', String(h));
    r.setAttribute('fill', fill);
    return r;
  }

  /* the dim layer of all 1,200 dots, then the lit area: whole rows of 40 and, on an odd minute, half a row */
  while (dots.firstChild) dots.removeChild(dots.firstChild);
  dots.appendChild(rect(400, 300, 0, 'url(#hD)'));
  var litBg = dots.appendChild(rect(400, 0, 0, '#262626'));
  var lit = dots.appendChild(rect(400, 0, 0, 'url(#hR)'));
  var halfBg = dots.appendChild(rect(200, 10, 0, '#262626'));
  var half = dots.appendChild(rect(200, 10, 0, 'url(#hR)'));

  /* the three line key gives way to one line; the readout carries the rest */
  cap.className = 'hour-cap';
  cap.textContent = 'Every dot is one shot. Up to ' + KIT.fmt(TOP) + ' in one hour is the lab\'s figure.';

  function line(m) {
    var shots = PER_MIN * m;
    if (shots === ALONE_HI) return 'Up to ' + KIT.fmt(shots) + ' shots in ' + m + ' minutes. Alone in a normal gym that is a full hour, if ' + KIT.fmt(TOP) + ' takes ' + LAB.gymHoursHi + ' hours.';
    if (shots === ALONE_LO) return 'Up to ' + KIT.fmt(shots) + ' shots in ' + m + ' minutes. Alone that is a full hour, if ' + KIT.fmt(TOP) + ' takes ' + LAB.gymHoursLo + ' hours.';
    if (m === 45) return 'Up to ' + KIT.fmt(shots) + ' shots in 45 minutes. A standard session ends here.';
    if (m === 60) return 'Up to ' + KIT.fmt(TOP) + ' shots. One hour at the lab\'s top figure.';
    return KIT.fmt(shots) + ' shots in ' + m + (m === 1 ? ' minute' : ' minutes') + ', at up to ' + KIT.fmt(TOP) + ' an hour.';
  }

  var chips;
  function draw(m) {
    m = Math.max(1, Math.min(60, Math.round(m) || 20));
    var rows = Math.floor(m / 2), odd = m % 2 === 1;
    litBg.setAttribute('height', String(rows * 10));
    lit.setAttribute('height', String(rows * 10));
    halfBg.setAttribute('y', String(rows * 10));
    half.setAttribute('y', String(rows * 10));
    halfBg.setAttribute('display', odd ? 'inline' : 'none');
    half.setAttribute('display', odd ? 'inline' : 'none');
    var shots = PER_MIN * m;
    read.textContent = line(m);
    range.setAttribute('aria-valuetext', 'Minute ' + m + ', ' + KIT.fmt(shots) + ' shots');
    svg.setAttribute('aria-label', KIT.fmt(shots) + ' of ' + KIT.fmt(TOP) + ' dots lit: the shots in ' + m +
      (m === 1 ? ' minute' : ' minutes') + ' at up to ' + KIT.fmt(TOP) + ' an hour. Every dot is one shot.');
    if (chips) chips.set(String(m), true);
  }

  chips = KIT.oneOf(document.getElementById('hour-jump'), function (v) {
    range.value = v;
    draw(parseInt(v, 10));
  });
  function fromRange() { draw(parseInt(range.value, 10)); }
  range.addEventListener('input', fromRange);
  range.addEventListener('change', fromRange);
  KIT.onReturn(fromRange);
  fromRange();
})();
