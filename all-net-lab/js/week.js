/* All Net Shooting Lab: the planned week picture and the adult rule answer (hours-and-safety.html).
   Every hour comes from LABX.hours through KIT.hoursFor. This file never reads today's date, never guesses
   which kind of week it is, and saves nothing. */
(function () {
  'use strict';
  var KIT = window.KIT, LABX = window.LABX;
  if (!KIT || !LABX || !LABX.hours) return;

  var FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var WEEK = { school: 'a school week', free: 'a no school week' };
  var DAY = { school: 'school day', free: 'no school day' };

  /* Which hours a day of the week follows. Saturday and Sunday are weekends in both kinds of week. */
  function kindFor(week, i) { return i > 4 ? 'weekend' : week; }

  /* ---------- the week picture ---------- */
  var box = KIT.$('#week');
  if (box) {
    var svg = KIT.$('#week-svg', box), read = KIT.$('#week-read', box);
    var total = KIT.$('#week-total', box), link = KIT.$('#week-book', box);
    var cols = KIT.$all('.wk-day', svg);
    /* the column runs from the earliest opening to the latest closing of the three kinds of day */
    var kinds = ['school', 'free', 'weekend'].map(KIT.hoursFor);
    var first = Math.min.apply(null, kinds.map(function (k) { return k.open; }));
    var last = Math.max.apply(null, kinds.map(function (k) { return k.close; }));
    var track = KIT.$('.wk-track', cols[0]);
    var top = parseFloat(track.getAttribute('y')), tall = parseFloat(track.getAttribute('height'));
    var at = -1;

    var weekHours = function (week) {
      var n = 0;
      for (var i = 0; i < 7; i++) n += KIT.hoursFor(kindFor(week, i)).hours;
      return n;
    };
    var say = function (week, i) {
      var h = KIT.hoursFor(kindFor(week, i));
      return FULL[i] + ' in ' + WEEK[week] + '. Planned shooting hours ' + h.text + '. ' + h.hours + (h.hours === 1 ? ' hour.' : ' hours.');
    };
    var draw = function (week) {
      cols.forEach(function (g, i) {
        var h = KIT.hoursFor(kindFor(week, i)), bar = KIT.$('.wk-bar', g);
        var y = top + (h.open - first) / (last - first) * tall;
        var len = (h.close - h.open) / (last - first) * tall;
        bar.setAttribute('y', String(Math.round(y * 100) / 100));
        bar.setAttribute('height', String(Math.round(len * 100) / 100));
        g.setAttribute('aria-label', FULL[i] + ', ' + h.text + ', ' + h.hours + ' hours');
      });
      link.setAttribute('href', 'book.html?d=' + week);
      link.textContent = 'Try a sample booking for a ' + DAY[week];
      if (at > -1) read.textContent = say(week, at);
    };

    var kind = KIT.oneOf(KIT.$('#week-kind', box), function (week) { draw(week); });
    KIT.$('#week-kind', box).hidden = false;
    read.hidden = false;
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Planned shooting hours, Monday to Sunday. Tap a day.');
    cols.forEach(function (g, i) {
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      KIT.onPress(g, function () {
        at = i;
        cols.forEach(function (c, k) {
          if (k === i) { c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); }
          else { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); }
        });
        read.textContent = say(kind.get(), i);
      });
      g.setAttribute('aria-pressed', 'false');
    });
    total.textContent = weekHours('school') + ' planned hours in a school week. ' + weekHours('free') + ' in a no school week.';
    draw(kind.get() || 'school');
  }

  /* ---------- the adult rule answer ---------- */
  var age = KIT.$('#agecheck');
  if (age) {
    var out = KIT.$('#agecheck-read', age), n = LABX.adultAge;
    var chips = KIT.$all('.kchip', age);
    chips[0].textContent = n + ' or under';
    chips[1].textContent = (n + 1) + ' or older';
    var ANSWER = {
      under: 'An adult comes too. The lab\'s rule: athletes ' + n + ' and under must be accompanied by an adult. ' +
        'The lab has not said whether that adult must be a member or must stay inside.',
      over: 'The adult rule covers ' + n + ' and under. Every member still completes the one-time orientation and ' +
        'signs the liability waiver. The lab has not posted anything more for this age.'
    };
    KIT.oneOf(age, function (v) { out.textContent = ANSWER[v] || ''; });
    age.hidden = false;
  }
})();
