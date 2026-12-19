/* All Net Shooting Lab: the five spot test (test.html). Plain JavaScript, no libraries, no timers.
   Five spots at one range, 10 shots each. The visitor taps how many went in at each spot.
   A finished test is kept on this phone only, under the key anl_tests, through KIT.phone.
   Nothing is sent anywhere. Jared's rates are worked out from LABX.jared with KIT.pct3, never typed. */
(function () {
  'use strict';
  var KIT = window.KIT, LABX = window.LABX || {};
  if (!KIT) return;
  var $ = KIT.$, $all = KIT.$all;

  var IDS = {
    threes: ['lc3', 'lw3', 'top3', 'rw3', 'rc3'],
    twos: ['lc2', 'lw2', 'top2', 'rw2', 'rc2']
  };
  var RANGE_WORD = { threes: 'Threes', twos: 'Twos' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var KEEP = 30; /* tests kept on the phone; the page lists the last five */

  var court = $('#t-court'), prompt = $('#t-prompt'), nums = $('#t-nums');
  var outBox = $('#t-out'), totalEl = $('#t-total'), rateEl = $('#t-rate'), bestEl = $('#t-best'), workEl = $('#t-work'), savedEl = $('#t-saved');
  var ladderWrap = $('#t-ladder-wrap'), ladderEl = $('#t-ladder'), needEl = $('#t-need'), twosEl = $('#t-twos');
  var shareBtn = $('#t-share'), newBtn = $('#t-new'), clearBtn = $('#t-clear');
  var listEl = $('#t-list'), emptyEl = $('#t-empty');
  if (!court || !prompt || !nums) return;

  /* ---------- state ---------- */
  var range = 'threes';
  var scores = [null, null, null, null, null];
  var cur = 0;          /* the selected spot, 0 to 4, or -1 when none is selected */
  var savedIdx = -1;    /* where this test sits in the stored list once it is finished, or -1 */
  var savedLen = 0;     /* the stored list length right after this test was saved */

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function spotOf(i) { return KIT.spot(IDS[range][i]); }
  function done() { for (var i = 0; i < 5; i++) if (scores[i] === null) return false; return true; }
  function total(s) { var t = 0; for (var i = 0; i < s.length; i++) t += s[i]; return t; }

  /* ---------- stored tests ---------- */
  function validDate(d) {
    var m = typeof d === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(d) : null, mo, da;
    if (!m) return false;
    mo = parseInt(m[2], 10); da = parseInt(m[3], 10);
    return mo >= 1 && mo <= 12 && da >= 1 && da <= 31;
  }
  /* one stored test, or null: r threes or twos, s five whole numbers 0 to 10, d a YYYY-MM-DD date */
  function cleanOne(o) {
    if (!o || typeof o !== 'object') return null;
    if (o.r !== 'threes' && o.r !== 'twos') return null;
    if (!Array.isArray(o.s) || o.s.length !== 5) return null;
    for (var i = 0; i < 5; i++) {
      var v = o.s[i];
      if (typeof v !== 'number' || Math.floor(v) !== v || v < 0 || v > 10) return null;
    }
    if (!validDate(o.d)) return null;
    return { r: o.r, s: o.s.slice(), d: o.d };
  }
  function readTests() {
    var raw = KIT.phone.get(KIT.KEYS.tests), out = [];
    if (!Array.isArray(raw)) return out;
    raw.forEach(function (o) { var c = cleanOne(o); if (c) out.push(c); });
    return out.slice(-KEEP);
  }
  function today() {
    var t = new Date(), m = t.getMonth() + 1, d = t.getDate();
    return t.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
  }
  function showDate(d) {
    var p = d.split('-');
    return MONTHS[parseInt(p[1], 10) - 1] + ' ' + parseInt(p[2], 10);
  }

  /* saves the finished test, or updates it when a spot is changed after it was saved */
  function save() {
    var list = readTests(), entry = { r: range, s: scores.slice(), d: today() }, ok;
    if (savedIdx > -1 && list.length === savedLen && savedIdx < list.length && list[savedIdx].r === range) {
      entry.d = list[savedIdx].d;
      list[savedIdx] = entry;
    } else {
      list.push(entry);
      list = list.slice(-KEEP);
      savedIdx = list.length - 1;
    }
    savedLen = list.length;
    ok = KIT.phone.set(KIT.KEYS.tests, list);
    if (!ok) { savedIdx = -1; savedLen = 0; }
    savedEl.textContent = ok ? 'Saved on this phone.' : 'This browser would not keep it, so it is not in the list below.';
    drawList();
  }

  /* ---------- the court ---------- */
  function drawCourt() {
    court.innerHTML = KIT.courtSvg(IDS[range], null, { label: 'Half court with the five ' + (range === 'threes' ? 'three point' : 'two point') + ' spots' });
    $all('.spot', court).forEach(function (g, i) {
      KIT.onPress(g, function () { select(i); });
    });
    paintSpots();
  }
  function paintSpots() {
    $all('.spot', court).forEach(function (g, i) {
      var s = spotOf(i), v = scores[i], on = i === cur;
      g.classList.toggle('on', on);
      g.classList.toggle('scored', v !== null);
      g.setAttribute('aria-pressed', on ? 'true' : 'false');
      g.setAttribute('aria-label', s.name + (v !== null ? ', ' + v + ' of 10' : ', not scored yet'));
      $('text', g).textContent = v !== null ? String(v) : '';
    });
  }

  function select(i) {
    cur = i;
    resetClear();
    paintSpots();
    drawPrompt();
  }
  function drawPrompt() {
    var on = cur > -1;
    if (on) {
      prompt.textContent = spotOf(cur).short + '. How many of 10 went in?';
    } else if (done()) {
      prompt.textContent = 'Test done. Tap a spot to change its number.';
    } else {
      prompt.textContent = 'Tap a spot to score it.';
    }
    $all('button', nums).forEach(function (b) {
      b.disabled = !on;
      b.setAttribute('aria-pressed', on && scores[cur] !== null && String(scores[cur]) === b.getAttribute('data-n') ? 'true' : 'false');
    });
  }

  /* ---------- scoring ---------- */
  function score(n) {
    if (cur < 0) return;
    var wasDone = done(), i, next = -1;
    scores[cur] = n;
    resetClear();
    if (!wasDone) {
      for (i = 1; i <= 5; i++) {
        var j = (cur + i) % 5;
        if (scores[j] === null) { next = j; break; }
      }
    }
    cur = next;
    paintSpots();
    drawPrompt();
    if (done()) { drawResult(); save(); }
  }

  function drawResult() {
    var t = total(scores), best = 0, low = 0, i, s;
    for (i = 1; i < 5; i++) {
      if (scores[i] > scores[best]) best = i;
      if (scores[i] < scores[low]) low = i;
    }
    totalEl.textContent = t + ' OF 50';
    rateEl.textContent = KIT.pct3(t, 50);
    if (scores[best] === scores[low]) {
      bestEl.textContent = 'Every spot: ' + scores[best] + ' of 10.';
      workEl.textContent = '';
      workEl.hidden = true;
    } else {
      s = spotOf(best);
      bestEl.textContent = 'Best spot: ' + s.short.toLowerCase() + ', ' + scores[best] + ' of 10.';
      s = spotOf(low);
      workEl.textContent = 'Work on: ' + s.short.toLowerCase() + ', ' + scores[low] + ' of 10.';
      workEl.hidden = false;
    }
    outBox.hidden = false;
    shareBtn.hidden = false;
    if (range === 'threes') { drawLadder(t); ladderWrap.hidden = false; twosEl.hidden = true; }
    else { ladderWrap.hidden = true; twosEl.hidden = false; }
  }

  /* Jared's rows from LABX.jared, highest at the top, with the visitor's row placed by value */
  function ladderRows() {
    var J = LABX.jared, rows = [];
    if (!J || !J.seasons || !J.career) return rows;
    J.seasons.forEach(function (x) {
      rows.push({ v: x.m / x.a, rate: KIT.pct3(x.m, x.a), label: x.y + (x.led ? ', led the NCAA' : '') });
    });
    rows.push({ v: J.career.m / J.career.a, rate: KIT.pct3(J.career.m, J.career.a), label: 'career' });
    return rows;
  }
  function drawLadder(t) {
    var rows = ladderRows(), you = { v: t / 50, rate: KIT.pct3(t, 50), label: 'You, today', you: true }, html = '', i, led = null;
    rows.sort(function (a, b) { return b.v - a.v; });
    for (i = 0; i < rows.length && rows[i].v > you.v; i++) { /* find the first Jared row at or under the visitor */ }
    rows.splice(i, 0, you);
    rows.forEach(function (r) {
      html += '<li' + (r.you ? ' class="you"' : '') + '><b>' + KIT.esc(r.rate) + '</b><span>' + KIT.esc(r.label) + '</span></li>';
    });
    ladderEl.innerHTML = html;
    (LABX.jared && LABX.jared.seasons || []).forEach(function (x) { if (x.led) led = x; });
    if (led) {
      var need = Math.ceil(50 * led.m / led.a - 1e-9);
      needEl.textContent = 'To match ' + KIT.pct3(led.m, led.a) + ' on 50 threes you need ' + need + '.';
    }
  }

  /* ---------- the past tests ---------- */
  function drawList() {
    var list = readTests(), last = list.slice(-5), html = '';
    for (var k = last.length - 1; k >= 0; k--) {
      var idx = list.length - last.length + k, x = list[idx], t = total(x.s), prev = null, cmp;
      for (var j = idx - 1; j >= 0; j--) if (list[j].r === x.r) { prev = list[j]; break; }
      if (!prev) cmp = 'first';
      else {
        var diff = t - total(prev.s);
        cmp = diff > 0 ? 'up ' + diff : diff < 0 ? 'down ' + (-diff) : 'same';
      }
      html += '<li><span class="d">' + KIT.esc(showDate(x.d)) + '</span><span class="r">' + RANGE_WORD[x.r] +
        '</span><span class="s">' + t + ' of 50</span><span class="c">' + cmp + '</span></li>';
    }
    listEl.innerHTML = html;
    listEl.hidden = !last.length;
    emptyEl.hidden = !!last.length;
    clearBtn.hidden = !last.length;
  }

  /* ---------- buttons ---------- */
  function resetClear() { clearBtn.textContent = 'Clear my scores'; clearBtn.removeAttribute('data-armed'); }

  function newTest() {
    scores = [null, null, null, null, null];
    cur = 0;
    savedIdx = -1;
    savedLen = 0;
    outBox.hidden = true;
    ladderWrap.hidden = true;
    twosEl.hidden = true;
    shareBtn.hidden = true;
    savedEl.textContent = '';
    resetClear();
    drawCourt();
    drawPrompt();
  }

  $all('button', nums).forEach(function (b) {
    b.addEventListener('click', function () { score(parseInt(b.getAttribute('data-n'), 10)); });
  });
  KIT.oneOf($('#t-range'), function (v) {
    range = v === 'twos' ? 'twos' : 'threes';
    newTest();
  });
  newBtn.addEventListener('click', newTest);
  clearBtn.addEventListener('click', function () {
    if (clearBtn.getAttribute('data-armed') !== '1') {
      clearBtn.textContent = 'Tap again to clear';
      clearBtn.setAttribute('data-armed', '1');
      return;
    }
    KIT.phone.del(KIT.KEYS.tests);
    savedIdx = -1;
    savedLen = 0;
    if (savedEl.textContent) savedEl.textContent = 'Your scores were cleared from this phone.';
    resetClear();
    drawList();
  });
  KIT.share(shareBtn, function () {
    return { title: 'Five spot test', text: total(scores) + ' of 50 on the five spot test.', url: 'test.html' };
  });

  newTest();
  drawList();
  KIT.onReturn(drawList);
})();
