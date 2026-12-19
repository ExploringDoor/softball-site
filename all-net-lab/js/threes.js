/* All Net Shooting Lab: the 754 picture on the Coach Jared page (#threes). Plain JavaScript, no libraries.
   The four season blocks are hand written in the page, so they show with JavaScript off. This file only adds the
   season chips: a tap dims the other seasons (a plain style swap, nothing moves) and writes the readline.
   It also rewrites each label line from LABX.jared with KIT.pct3, so the page always matches the data file.
   No timers, no storage, no network calls. */
(function () {
  'use strict';
  var KIT = window.KIT, LABX = window.LABX || {};
  var J = LABX.jared;
  if (!KIT || !J || !J.seasons || !J.career) return;
  var box = KIT.$('#threes');
  if (!box) return;
  var read = KIT.$('#th-read', box), blocks = KIT.$all('.th-blk', box), src = KIT.$('#th-src', box);

  function season(y) {
    for (var i = 0; i < J.seasons.length; i++) if (J.seasons[i].y === y) return J.seasons[i];
    return null;
  }
  function line(y) {
    var s, c = J.career;
    if (y === 'career') return 'Four seasons. ' + c.m + ' makes on ' + c.a + ' attempts. ' + KIT.pct3(c.m, c.a) + '.';
    s = season(y);
    if (!s) return '';
    return s.y + '. ' + s.m + ' makes on ' + s.a + ' attempts. ' + KIT.pct3(s.m, s.a) + (s.led ? ', the best in Division I that season.' : '.');
  }

  /* label lines and the source link from the data file */
  blocks.forEach(function (b) {
    var s = season(b.getAttribute('data-y')), spans = KIT.$all('.th-lbl span', b);
    if (!s || spans.length < 3) return;
    spans[0].textContent = s.y;
    spans[1].textContent = s.m + ' OF ' + s.a;
    spans[2].textContent = KIT.pct3(s.m, s.a);
  });
  if (src && J.src) src.setAttribute('href', J.src);

  function show(y) {
    blocks.forEach(function (b) {
      b.classList.toggle('dim', y !== 'career' && b.getAttribute('data-y') !== y);
    });
    if (read) read.textContent = line(y);
  }
  KIT.oneOf(KIT.$('#th-chips', box), show);
  show('career');
})();
