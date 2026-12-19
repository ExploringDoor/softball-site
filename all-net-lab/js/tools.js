/* All Net Shooting Lab: the Tools hub (tools.html).
   Only reads storage, never writes: the sample booking held in this tab (KIT.booking.get) and the last five spot
   test kept on this phone (KIT.phone.get('anl_tests'), written by js/test.js). Nothing is sent. */
(function () {
  'use strict';
  var K = window.KIT;
  if (!K) return;

  function whole(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }

  /* one stored test, or null: s is five makes of 0 to 10 each */
  function cleanTest(t) {
    if (!t || typeof t !== 'object' || !Array.isArray(t.s) || t.s.length !== 5) return null;
    for (var i = 0; i < 5; i++) if (!whole(t.s[i]) || t.s[i] < 0 || t.s[i] > 10) return null;
    return t;
  }
  function when(t) {
    if (typeof t.d === 'number' && isFinite(t.d)) return t.d;
    if (typeof t.d === 'string') { var n = Date.parse(t.d); if (isFinite(n)) return n; }
    return null;
  }
  /* the newest valid test: by its date when every test has one, otherwise the last one in the list */
  function lastTest() {
    var raw = K.phone.get(K.KEYS.tests), list, best = null, dated = true;
    list = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.list) ? raw.list : (raw ? [raw] : []));
    list = list.map(cleanTest).filter(Boolean);
    if (!list.length) return null;
    list.forEach(function (t) { if (when(t) === null) dated = false; });
    if (!dated) return list[list.length - 1];
    list.forEach(function (t) { if (!best || when(t) >= when(best)) best = t; });
    return best;
  }

  function draw() {
    var bookEl = K.$('#tl-book'), testEl = K.$('#tl-test'), held = K.booking.get(), t;
    if (bookEl) {
      if (held) {
        bookEl.textContent = 'Held in this tab: Bay ' + (held.b < 10 ? '0' : '') + held.b + ', ' + K.clock(held.t);
      } else {
        bookEl.innerHTML = '<span class="stag">Sample</span>';
      }
    }
    if (testEl) {
      t = lastTest();
      testEl.textContent = t ? 'Last test: ' + t.s.reduce(function (x, y) { return x + y; }, 0) + ' of 50' : '';
    }
  }

  draw();
  K.homeCard(K.$('#tl-home'));
  /* back from book.html or test.html with the Back button: read the tab and the phone again */
  K.onReturn(draw);
})();
